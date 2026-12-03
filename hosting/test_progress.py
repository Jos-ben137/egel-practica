"""Pruebas HTTP de persistencia por cuenta con SQLite y dos identidades ficticias."""
import json
import re
import secrets
import tempfile
import threading
import unittest
import uuid
from http.client import HTTPConnection
from http.cookies import SimpleCookie
from http.server import ThreadingHTTPServer
from pathlib import Path
from unittest.mock import patch
from urllib.parse import parse_qs, urlencode, urlsplit

from hosting import sara_auth as auth, server


def sample_state(label):
    history = {"sesiones": [{"id": label, "modo": "rapido", "aciertos": 4, "total": 20}]}
    active = {"modo": "algoritmia", "ids": ["a01", "a02"], "idx": 1}
    return {"store": json.dumps(history), "active": json.dumps(active)}


class ProgressHTTPTest(unittest.TestCase):
    def setUp(self):
        directory = self.enterContext(tempfile.TemporaryDirectory())
        self.enterContext(patch.object(server, "DATA", Path(directory) / "progreso.sqlite3"))
        self.enterContext(patch.object(server, "LIBRARY", Path(directory) / "biblioteca.sqlite3"))
        self.enterContext(patch.object(auth, "_sessions", {}))
        self.enterContext(patch.object(auth, "_flows", {}))
        self.enterContext(patch.object(server.tutor, "status", return_value={"online": True}))
        server.initialize()
        self.http = ThreadingHTTPServer(("127.0.0.1", 0), server.Handler)
        self.origin = f"http://127.0.0.1:{self.http.server_port}"
        self.http.documents = {"/" + d["rel"]: d["path"] for d in server.index_biblioteca.recolectar_documentos()}
        self.config = auth.Config(self.origin, "https://sara.example", "https://identity.example", "egel-web", "egel")
        self.enterContext(patch.object(auth, "config", return_value=self.config))
        self.enterContext(patch.object(auth, "identity_request", side_effect=self.identity))
        self.owners = {secrets.token_urlsafe(24): str(uuid.uuid4()) for _ in range(2)}
        self.tokens = {}
        self.addCleanup(self.http.server_close)
        self.addCleanup(self.http.shutdown)
        threading.Thread(target=self.http.serve_forever, daemon=True).start()

    def identity(self, path, *, headers=None, form=None, payload=None):
        if path == "/oauth/token" and form["code"] in self.owners:
            access = secrets.token_urlsafe(32)
            self.tokens[access] = self.owners[form["code"]]
            return {"client_id": self.config.client, "token_type": "bearer", "access_token": access,
                    "refresh_token": secrets.token_urlsafe(48), "expires_in": 900, "refresh_expires_in": 3600,
                    "session_id": str(uuid.uuid4()), "device_id": headers["X-Device-ID"]}
        if path == "/auth/introspect":
            owner = self.tokens.get(headers["Authorization"].removeprefix("Bearer "))
            if owner:
                return {"id": owner, "is_active": True}
        if path == "/auth/logout/refresh":
            return {}
        raise auth.Rejected

    def request(self, method, path, jar=None, headers=None, payload=None):
        headers = dict(headers or {})
        if jar:
            headers["Cookie"] = "; ".join(f"{name}={m.value}" for name, m in jar.items())
        data = json.dumps(payload).encode() if payload is not None else None
        if data is not None:
            headers["Content-Type"] = "application/json"
        connection = HTTPConnection("127.0.0.1", self.http.server_port, timeout=5)
        try:
            connection.request(method, path, data, headers)
            response = connection.getresponse()
            body = response.read().decode()
            if jar is not None:
                for cookie in response.headers.get_all("Set-Cookie", []):
                    jar.load(cookie)
            return response.status, response.headers, body
        finally:
            connection.close()

    def login(self, code):
        jar = SimpleCookie()
        status, headers, _ = self.request("GET", "/auth/login", jar)
        self.assertEqual(status, 303)
        params = parse_qs(urlsplit(headers["Location"]).query)
        callback = "/auth/callback?" + urlencode({"code": code, "state": params["state"][0]})
        status, headers, _ = self.request("GET", callback, jar)
        self.assertEqual((status, headers["Location"]), (303, "/"))
        return jar

    def bootstrap(self, jar):
        status, _, body = self.request("GET", "/", jar)
        self.assertEqual(status, 200)
        match = re.search(r'<script\b[^>]*\bid="account-data"[^>]*>(.*?)</script>', body)
        self.assertIsNotNone(match)
        return json.loads(match[1])

    def put(self, jar, owner, revision, state, *, origin=True):
        headers = {"X-Egel-Account": owner}
        if origin:
            headers["Origin"] = self.origin
        status, _, body = self.request("PUT", "/api/progreso", jar, headers, {"revision": revision, "state": state})
        return status, json.loads(body)

    def test_accounts_resume_independently_and_detect_stale_writes(self):
        first, second = self.owners
        user_a, user_b = self.owners[first], self.owners[second]
        jar_a, jar_b = self.login(first), self.login(second)
        empty = {"store": None, "active": None}
        self.assertEqual(self.bootstrap(jar_b), {"account": user_b, "revision": 0, "state": empty})
        a, b = sample_state("sesion-a"), sample_state("sesion-b")
        b["active"] = None
        self.assertEqual(self.put(jar_a, user_a, 0, a), (200, {"revision": 1}))
        self.assertEqual(self.bootstrap(jar_b)["state"], empty)
        self.assertEqual(self.put(jar_b, user_b, 0, b), (200, {"revision": 1}))
        # Repetir una solicitud cuyo acuse se perdió conserva la revisión.
        self.assertEqual(self.put(jar_a, user_a, 0, a), (200, {"revision": 1}))
        self.assertEqual(self.put(jar_a, user_a, 0, b)[0], 409)
        self.assertEqual(self.bootstrap(jar_a), {"account": user_a, "revision": 1, "state": a})
        self.assertEqual(self.bootstrap(jar_b), {"account": user_b, "revision": 1, "state": b})

    def test_hosted_tutor_hides_catalog_and_legacy_model_names(self):
        first = next(iter(self.owners))
        jar = self.login(first)
        state = sample_state("repaso")
        history = json.loads(state["store"])
        history["cache_ia"] = {"v2|libre|full|rag|modelo-anterior||árboles": {"text": "Ejemplo"}}
        state["store"] = json.dumps(history)
        self.assertEqual(self.put(jar, self.owners[first], 0, state)[0], 200)
        _, _, page = self.request("GET", "/", jar)
        self.assertNotIn('id="ollama-model-select"', page)
        self.assertNotIn('id="ollama-status-text"', page)
        self.assertNotIn("qwen3", page.lower())
        self.assertNotIn("modelo-anterior", page)
        stored = json.loads(self.bootstrap(jar)["state"]["store"])
        self.assertEqual(stored["cache_ia"]["v2|libre|full|rag|tutor||árboles"]["text"], "Ejemplo")
        self.assertEqual(json.loads(self.request("GET", "/api/status", jar)[2]), {"online": True})

    def test_logout_keeps_the_account_from_another_tab_signed_in(self):
        first, second = self.owners
        jar_a, jar_b = self.login(first), self.login(second)
        headers = {"Origin": self.origin, "X-Egel-Account": self.owners[first]}
        self.assertEqual(self.request("POST", "/auth/logout", jar_b, headers)[0], 403)
        self.assertEqual(self.bootstrap(jar_b)["account"], self.owners[second])
        self.assertEqual(self.request("POST", "/auth/logout", jar_a,
                                      {"X-Egel-Account": self.owners[first]})[0], 403)
        self.assertEqual(self.request("POST", "/auth/logout", jar_a, headers)[0], 204)
        self.assertEqual(self.request("GET", "/", jar_a)[0], 303)
        self.assertEqual(self.bootstrap(jar_b)["account"], self.owners[second])

    def test_guest_changed_account_origin_and_private_paths(self):
        first, second = self.owners
        jar = self.login(first)
        owner = self.owners[first]
        state = sample_state("sesion")
        status, headers, _ = self.request("GET", "/")
        self.assertEqual((status, headers["Location"]), (303, "/auth/login"))
        self.assertEqual(self.put(None, owner, 0, state)[0], 401)
        self.assertEqual(self.put(jar, self.owners[second], 0, state)[0], 403)
        self.assertEqual(self.put(jar, owner, 0, state, origin=False)[0], 403)
        status, _, _ = self.request("PUT", "/api/progreso", jar,
                                    {"Origin": "https://otro.example", "X-Egel-Account": owner},
                                    {"revision": 0, "state": state})
        self.assertEqual(status, 403)
        self.assertEqual(self.bootstrap(jar)["revision"], 0)
        for path in ("/progreso.sqlite3", "/hosting/server.py", "/Plan_EGEL_COMPU_Dic2026.pdf"):
            with self.subTest(path=path):
                self.assertEqual(self.request("GET", path, jar)[0], 404)


if __name__ == "__main__":
    unittest.main()
