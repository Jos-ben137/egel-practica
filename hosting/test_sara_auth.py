"""Contrato del BFF con un doble de SARA ID, sin cuentas ni tokens reales."""
import base64
import hashlib
import io
import json
import os
import threading
import unittest
import uuid
from email.message import Message
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from unittest.mock import patch
from urllib.parse import parse_qs, urlencode, urlsplit

from hosting import sara_auth as auth


class BrowserRequest:
    def __init__(self, path, *, jar=None, method="GET", origin=None):
        self.path, self.command = path, method
        self.headers = Message()
        if jar:
            self.headers["Cookie"] = "; ".join(f"{k}={v}" for k, v in jar.items())
        if origin:
            self.headers["Origin"] = origin
        self.output = Message()
        self.wfile = io.BytesIO()

    def send_response(self, status):
        self.status = status

    def send_header(self, name, value):
        self.output[name] = value

    def end_headers(self):
        pass

    def update_jar(self, jar):
        for value in self.output.get_all("Set-Cookie", []):
            name, token = value.split(";", 1)[0].split("=", 1)
            if token:
                jar[name] = token
            else:
                jar.pop(name, None)


class TestSaraAuth(unittest.TestCase):
    def setUp(self):
        self.active = True
        self.rotations = 0
        self.timeout = False
        self.owner = str(uuid.uuid4())
        self.sid = str(uuid.uuid4())
        self.code = "C" * 43
        self.jar = {}
        case = self

        class MockIdentity(BaseHTTPRequestHandler):
            def log_message(self, *args):
                pass

            def send_data(self, status, value=None):
                content = json.dumps(value).encode() if value is not None else b""
                self.send_response(status)
                self.send_header("Content-Length", str(len(content)))
                self.end_headers()
                self.wfile.write(content)

            def do_GET(self):
                if case.timeout:
                    self.send_data(503)
                elif (case.active and self.path == "/auth/introspect"
                      and self.headers.get("Authorization") == f"Bearer access-{case.rotations}"
                      and self.headers.get("X-Resource-Audience") == "egel"):
                    self.send_data(200, {"id": case.owner, "is_active": True})
                else:
                    self.send_data(401)

            def do_POST(self):
                body = self.rfile.read(int(self.headers["Content-Length"]))
                if self.path == "/oauth/token":
                    form = parse_qs(body.decode())
                    case.assertEqual(form["code"], [case.code])
                    case.assertEqual(form["client_id"], ["egel-web"])
                    case.assertEqual(form["redirect_uri"], [case.origin + "/auth/callback"])
                    challenge = base64.urlsafe_b64encode(hashlib.sha256(form["code_verifier"][0].encode()).digest())
                    case.assertEqual(challenge.decode().rstrip("="), case.challenge)
                    case.device = self.headers["X-Device-ID"]
                elif self.path == "/auth/refresh":
                    case.assertEqual(json.loads(body)["refresh_token"], "R" * 45 + str(case.rotations))
                    case.rotations += 1
                elif self.path == "/auth/logout/refresh":
                    case.assertEqual(json.loads(body)["refresh_token"], "R" * 45 + str(case.rotations))
                    case.active = False
                    return self.send_data(204)
                else:
                    return self.send_data(404)
                self.send_data(200, {"access_token": f"access-{case.rotations}", "refresh_token": "R" * 45 + str(case.rotations),
                                     "expires_in": 900, "refresh_expires_in": 6000, "token_type": "bearer",
                                     "session_id": case.sid, "client_id": "egel-web", "device_id": case.device})

        upstream = ThreadingHTTPServer(("127.0.0.1", 0), MockIdentity)
        self.origin = "https://egel.example"
        self.enterContext(patch.dict(os.environ, {"EGEL_ORIGIN": self.origin,
                          "SARA_IDENTITY_URL": "http://127.0.0.1:" + str(upstream.server_port),
                          "SARA_PORTAL_URL": "https://sara.example", "SARA_CLIENT_ID": "egel-web",
                          "SARA_AUDIENCE": "egel"}))
        auth.config.cache_clear()
        self.addCleanup(auth.config.cache_clear)
        self.addCleanup(auth._flows.clear)
        self.addCleanup(auth._sessions.clear)
        thread = threading.Thread(target=upstream.serve_forever, daemon=True)
        thread.start()
        self.addCleanup(upstream.server_close)
        self.addCleanup(upstream.shutdown)

    def start(self):
        req = BrowserRequest("/auth/login", jar=self.jar)
        self.assertTrue(auth.route(req, req.path))
        self.assertEqual(req.status, 303)
        req.update_jar(self.jar)
        address = urlsplit(req.output["Location"])
        self.assertEqual((address.netloc, address.path), ("sara.example", "/authorize"))
        params = parse_qs(address.query)
        self.assertEqual(params["code_challenge_method"], ["S256"])
        self.challenge = params["code_challenge"][0]
        return "/auth/callback?" + urlencode({"state": params["state"][0], "code": self.code})

    def finish(self, callback):
        req = BrowserRequest(callback, jar=self.jar)
        self.assertTrue(auth.route(req, "/auth/callback"))
        return req

    def test_login_progress_owner_refresh_logout(self):
        callback = self.start()
        req = self.finish(callback)
        self.assertEqual(req.status, 303)
        self.assertEqual(req.output["Location"], "/")
        self.assertTrue(all("Secure" in c and "HttpOnly" in c for c in req.output.get_all("Set-Cookie")))
        req.update_jar(self.jar)
        self.assertNotIn("access-", str(self.jar))
        req = BrowserRequest("/", jar=self.jar)
        self.assertEqual(auth.user(req), self.owner)
        session = auth._sessions[self.jar[auth.SESSION_COOKIE]]
        session.grant.access_until = 0
        self.assertEqual(auth.user(req), self.owner)
        self.assertEqual(self.rotations, 1)
        logout = BrowserRequest("/auth/logout", jar=self.jar, method="POST", origin=self.origin)
        logout.headers["X-Egel-Account"] = self.owner
        self.assertTrue(auth.route(logout, logout.path))
        self.assertEqual(logout.status, 204)
        self.assertIsNone(auth.user(req))
        self.assertFalse(self.active)

    def test_expired_or_unavailable_central_session(self):
        req = self.finish(self.start())
        req.update_jar(self.jar)
        req = BrowserRequest("/", jar=self.jar)
        self.timeout = True
        with self.assertRaises(auth.IdentityUnavailable):
            auth.user(req)
        self.timeout = False
        self.active = False
        self.assertIsNone(auth.user(req))

    def test_flow_is_browser_bound_and_consumed(self):
        callback = self.start()
        saved_jar = self.jar.copy()
        self.jar.clear()
        self.assertEqual(self.finish(callback).status, 400)
        self.jar = saved_jar
        self.assertEqual(self.finish(callback).status, 303)
        self.assertEqual(self.finish(callback).status, 400)


if __name__ == "__main__":
    unittest.main()
