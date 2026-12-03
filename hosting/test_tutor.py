"""Gateway de prueba en loopback. Las solicitudes sólo contienen datos sintéticos."""
import io
import json
import os
import sqlite3
import tempfile
import threading
import unittest
from email.message import Message
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from unittest.mock import patch
from urllib.parse import unquote

from hosting import tutor


class Browser:
    def __init__(self):
        self.codes = []
        self.headers = Message()
        self.wfile = io.BytesIO()

    def send_response(self, code):
        self.codes.append(code)

    def send_header(self, key, value):
        self.headers[key] = value

    def end_headers(self):
        pass

    def events(self):
        return [json.loads(line) for line in self.wfile.getvalue().splitlines()]


class Gateway(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_GET(self):
        self.server.calls.append((self.path, self.headers, None))
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(b'{"data":[{"id":"tutor-ficticio"},{"id":"otro"}]}')

    def do_POST(self):
        payload = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        self.server.calls.append((self.path, self.headers, payload))
        self.server.entered.set()
        self.server.release.wait(timeout=4)
        self.send_response(self.server.upstream_status)
        self.send_header("Content-Type", "text/event-stream")
        self.end_headers()
        self.wfile.write(self.server.events)
        self.wfile.flush()
        self.server.finish.wait(timeout=4)


class TutorTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), Gateway)
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        cls.thread.join(timeout=2)

    def setUp(self):
        self.server.calls = []
        self.server.entered = threading.Event()
        self.server.finish = threading.Event()
        self.server.finish.set()
        self.server.release = threading.Event()
        self.server.release.set()
        self.server.upstream_status = 200
        self.server.events = b'data: {"choices":[{"delta":{"content":"Resultado"}}]}\n\ndata: [DONE]\n\n'
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        path = Path(tmp.name) / "publica.db"
        with sqlite3.connect(path) as db:
            db.execute("CREATE VIRTUAL TABLE rag_chunks USING fts5(doc_ruta UNINDEXED, doc_titulo, area, ubicacion, contenido, prioridad UNINDEXED)")
            db.execute("INSERT INTO rag_chunks VALUES (?,?,?,?,?,?)", ("conocimientos/grafos.md", "Grafos", "algoritmia", "p. 1", "Una arista conecta dos vértices.", 1))
        url = f"http://127.0.0.1:{self.server.server_port}/v1"
        env = patch.dict(os.environ, {"LLM_GATEWAY_BASE_URL": url, "LLM_GATEWAY_API_KEY": "prueba-local",
                                      "EGEL_CHAT_MODEL": "tutor-ficticio", "EGEL_LIBRARY_DB": str(path)})
        env.start()
        self.addCleanup(env.stop)

    def test_estado_sin_inferencia_y_modelo_fijado(self):
        self.assertEqual(tutor.status(), {"ollama": {"online": True, "models": ["tutor-ficticio"], "running": []}})
        self.assertEqual([call[0] for call in self.server.calls], ["/v1/models"])
        with patch.dict(os.environ, {"EGEL_CHAT_MODEL": "ausente"}):
            self.assertFalse(tutor.status()["ollama"]["online"])
        with patch.dict(os.environ, {"LLM_GATEWAY_API_KEY": ""}):
            self.assertFalse(tutor.status()["ollama"]["online"])
        self.assertEqual(len(self.server.calls), 2)

    def test_stream_fuentes_y_modelo(self):
        handler = Browser()
        tutor.chat(handler, "a", {"prompt": "¿Qué es una arista?", "system": "Una pista sin revelar el inciso.",
                                  "model": "otro", "max_tokens": 100000})
        endpoint, headers, payload = self.server.calls[0]
        self.assertEqual(endpoint, "/v1/chat/completions")
        self.assertEqual(headers["Authorization"], "Bearer prueba-local")
        self.assertEqual(payload["model"], "tutor-ficticio")
        self.assertLess(payload["max_tokens"], 100000)
        self.assertIn("pista", payload["messages"][0]["content"])
        self.assertIn("conecta dos vértices", payload["messages"][1]["content"])
        self.assertEqual(handler.codes, [200])
        self.assertEqual(json.loads(unquote(handler.headers["X-RAG-Sources"]))[0]["ruta"], "conocimientos/grafos.md")
        self.assertEqual(handler.events(), [{"response": "Resultado", "done": False}, {"response": "", "done": True}])

    def test_validacion_y_errores_acotados(self):
        for data in ({}, [], {"prompt": "x" * (tutor.MAX_PROMPT + 1)}, {"prompt": "x", "usar_rag": []}):
            handler = Browser()
            tutor.chat(handler, "a", data)
            self.assertEqual(handler.codes, [400])
        self.assertEqual(self.server.calls, [])
        handler = Browser()
        tutor.chat(handler, "", {"prompt": "Prueba"})
        self.assertEqual(handler.codes, [401])
        self.server.upstream_status = 429
        handler = Browser()
        tutor.chat(handler, "a", {"prompt": "Prueba ocupada"})
        self.assertEqual(handler.codes, [429])
        self.assertTrue(handler.headers["Retry-After"])
        self.server.upstream_status = 200
        for events in (b'data: {"error":"detalle-interno"}\n', b'data: {\n',
                       b'data: {"choices":[{"delta":{"content":"parcial"}}]}\n',
                       b':' + b'x' * tutor.MAX_LINE + b'\n', b'data: [DONE]\n'):
            self.server.events = events
            handler = Browser()
            tutor.chat(handler, "a", {"prompt": "Texto privado sintético", "usar_rag": False})
            self.assertEqual(handler.codes, [200])
            self.assertIsNone(handler.headers.get("X-RAG-Sources"))
            self.assertEqual(handler.events()[-1], {"error": "Se interrumpió la respuesta del tutor.", "done": True})
            self.assertNotIn(b"detalle-interno", handler.wfile.getvalue())
            self.assertNotIn(b"Texto privado", handler.wfile.getvalue())

    def test_timeout_durante_el_stream(self):
        self.server.events = b'data: {"choices":[{"delta":{"content":"parcial"}}]}\n'
        self.server.finish.clear()
        handler = Browser()
        try:
            with patch.object(tutor, "CHAT_SECONDS", .3):
                tutor.chat(handler, "a", {"prompt": "Consulta"})
        finally:
            self.server.finish.set()
        self.assertEqual(handler.codes, [200])
        self.assertEqual(handler.events()[0]["response"], "parcial")
        self.assertTrue(handler.events()[-1].get("error"))
        self.assertNotIn("a", tutor._active_owners)

    def test_limites_simultaneos_y_liberacion(self):
        self.server.release.clear()
        first = Browser()
        thread = threading.Thread(target=tutor.chat, args=(first, "a", {"prompt": "En curso"}))
        thread.start()
        try:
            self.assertTrue(self.server.entered.wait(timeout=2))
            same = Browser()
            tutor.chat(same, "a", {"prompt": "Segunda"})
            self.assertEqual(same.codes, [429])
            with patch.object(tutor, "MAX_ACTIVE", 1):
                other = Browser()
                tutor.chat(other, "b", {"prompt": "Otro"})
                self.assertEqual(other.codes, [429])
        finally:
            self.server.release.set()
            thread.join(timeout=3)
        self.assertEqual(first.codes, [200])
        next_request = Browser()
        tutor.chat(next_request, "a", {"prompt": "Siguiente"})
        self.assertEqual(next_request.codes, [200])


if __name__ == "__main__":
    unittest.main()
