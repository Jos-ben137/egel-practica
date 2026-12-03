"""Servicio de práctica compartida. El modo personal continúa en app_server.py."""
import hashlib
import json
import os
import secrets
import sqlite3
from contextlib import closing
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlsplit

import index_biblioteca
from hosting import sara_auth as auth, tutor

ROOT = Path(__file__).resolve().parent.parent
DATA = Path(os.environ.get("EGEL_PROGRESS_DB", "/data/progreso.sqlite3"))
LIBRARY = Path(os.environ.get("EGEL_LIBRARY_DB", "/app/biblioteca.sqlite3"))
MAX_STATE = 6 * 1024 * 1024
SESSION_PANEL = """<div class="account-panel"><span id="account-save-status" role="status" aria-live="polite">Guardado automático</span>
<button id="account-logout" type="button" class="btn ghost small">Cerrar sesión</button></div>"""


def connect():
    return sqlite3.connect(DATA, timeout=10)


def initialize():
    with closing(connect()) as db, db:
        db.execute("PRAGMA journal_mode=WAL")
        db.execute("CREATE TABLE IF NOT EXISTS progreso (cuenta TEXT PRIMARY KEY, revision INTEGER NOT NULL, estado TEXT NOT NULL)")


def client_state(state):
    """Los respaldos antiguos incluían el nombre del modelo en la clave de caché v2."""
    if not state.get("store"):
        return state
    history = json.loads(state["store"])
    cache = history.get("cache_ia")
    if not isinstance(cache, dict):
        return state
    changed = False
    for key in list(cache):
        parts = key.split("|", 5)
        if len(parts) != 6 or parts[0] != "v2" or parts[4] == "tutor":
            continue
        parts[4] = "tutor"
        neutral = "|".join(parts)
        # Una misma pregunta puede venir de varios modelos en un respaldo personal.
        if neutral in cache:
            neutral = "anterior|" + hashlib.sha256(key.encode()).hexdigest()
        cache[neutral] = cache.pop(key)
        changed = True
    if changed:
        state["store"] = json.dumps(history, ensure_ascii=False, separators=(",", ":"))
    return state


def read_state(owner):
    with closing(connect()) as db:
        row = db.execute("SELECT revision, estado FROM progreso WHERE cuenta=?", (owner,)).fetchone()
    return (row[0], client_state(json.loads(row[1]))) if row else (0, {"store": None, "active": None})


def write_state(owner, expected, state):
    if type(expected) is not int or not 0 <= expected < 2**63 - 1 or not isinstance(state, dict) or set(state) != {"store", "active"}:
        raise ValueError
    for key, value in state.items():
        if value is None:
            continue
        if not isinstance(value, str):
            raise ValueError
        doc = json.loads(value)
        if not isinstance(doc, dict):
            raise ValueError
        if key == "store" and not isinstance(doc.get("sesiones"), list):
            raise ValueError
        if key == "active" and not isinstance(doc.get("ids"), list):
            raise ValueError
    packed = json.dumps(state, sort_keys=True, separators=(",", ":"), ensure_ascii=False)
    with closing(connect()) as db, db:
        db.execute("BEGIN IMMEDIATE")
        row = db.execute("SELECT revision, estado FROM progreso WHERE cuenta=?", (owner,)).fetchone()
        revision = row[0] if row else 0
        if row and packed == row[1]:
            return revision
        if expected != revision:
            return None
        db.execute("INSERT INTO progreso VALUES (?,?,?) ON CONFLICT(cuenta) DO UPDATE SET revision=excluded.revision, estado=excluded.estado",
                   (owner, revision + 1, packed))
        return revision + 1


class Handler(BaseHTTPRequestHandler):
    timeout = 20

    def log_message(self, fmt, *args):
        # Los parámetros del callback y las consultas de estudio son privados.
        pass

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "DENY")
        super().end_headers()

    def reply(self, status, payload=b"", kind="application/json; charset=utf-8"):
        if not isinstance(payload, bytes):
            payload = json.dumps(payload, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header("Content-Type", kind)
        self.send_header("Content-Length", str(len(payload)))
        if kind.startswith("text/html"):
            self.send_header("Content-Security-Policy", "default-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'; "
                             f"script-src 'self' 'nonce-{self.nonce}'; style-src 'self' 'unsafe-inline'; "
                             "connect-src 'self'; img-src 'self' data:; font-src 'self'; object-src 'none'")
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(payload)

    def page(self, owner):
        version, state = read_state(owner)
        bootstrap = json.dumps({"account": owner, "revision": version, "state": state}, ensure_ascii=True).replace("<", "\\u003c")
        self.nonce = secrets.token_urlsafe(24)
        html = (ROOT / "index.html").read_text(encoding="utf8")
        # Los controles de inferencia personal sólo se incluyen al abrir el archivo local.
        before, personal = html.split("<!-- inicio-configuracion-personal -->", 1)
        _, after = personal.split("<!-- fin-configuracion-personal -->", 1)
        html = before + after
        html = html.replace('<header class="top">', '<header class="top">' + SESSION_PANEL, 1)
        html = html.replace("</style>", ".account-panel{display:flex;align-items:center;justify-content:flex-end;gap:.8rem;flex-wrap:wrap;margin-bottom:.6rem;font-size:.85rem}#btn-bib-reindex{display:none}</style>", 1)
        html = html.replace('<script>', f'<script nonce="{self.nonce}">')
        scripts = f'<script nonce="{self.nonce}" id="account-data" type="application/json">{bootstrap}</script><script src="/account.js"></script>'
        html = html.replace('<script src="preguntas.js">', scripts + '<script src="preguntas.js">', 1)
        self.reply(200, html.encode(), "text/html; charset=utf-8")

    def read_json(self, limit):
        if self.headers.get_content_type() != "application/json" or self.headers.get("Transfer-Encoding"):
            raise ValueError
        length = int(self.headers.get("Content-Length", "-1"))
        if length < 0:
            raise ValueError
        if length > limit:
            raise OverflowError
        body = json.loads(self.rfile.read(length))
        if not isinstance(body, dict):
            raise ValueError
        return body

    def dispatch(self):
        url = urlsplit(self.path)
        path = unquote(url.path)
        method = self.command
        read = method in {"GET", "HEAD"}
        if path == "/salud" and read:
            self.reply(200, {"ok": True})
            return
        if auth.route(self, self.path):
            return
        owner = auth.user(self)
        if not owner:
            if read and path in {"/", "/index.html"}:
                self.send_response(303)
                self.send_header("Location", "/auth/login")
                self.end_headers()
            else:
                self.reply(401, {"error": "Inicia sesión con SARA."})
            return
        if not read and self.headers.get("Origin") != auth.config().origin:
            self.reply(403, {"error": "Origen inválido."})
            return
        if not read and path in {"/api/progreso", "/api/chat"} and self.headers.get("X-Egel-Account") != owner:
            self.reply(403, {"error": "La cuenta del navegador cambió."})
            return
        if method == "PUT" and path == "/api/progreso":
            body = self.read_json(MAX_STATE)
            revision = write_state(owner, body.get("revision"), body.get("state"))
            self.reply(409 if revision is None else 200, {"revision": revision})
        elif method == "POST" and path == "/api/chat":
            tutor.chat(self, owner, self.read_json(64 * 1024))
        elif read and path in {"/", "/index.html"}:
            self.page(owner)
        elif read and path == "/api/cuenta":
            self.reply(200, {"account": owner})
        elif read and path == "/api/status":
            self.reply(200, tutor.status())
        elif read and path == "/api/biblioteca":
            docs = index_biblioteca.listar_biblioteca(LIBRARY)
            self.reply(200, {"documentos": docs, "total": len(docs)})
        elif read and path == "/api/rag/buscar":
            query = parse_qs(url.query)
            term = query.get("q", [""])[0][:400]
            hits = index_biblioteca.buscar_rag(term, area=query.get("area", [None])[0], limite=6, db_path=LIBRARY)
            self.reply(200, {"query": term, "resultados": hits})
        elif read and path in {"/preguntas.js", "/account.js"}:
            file = ROOT / ("preguntas.js" if path == "/preguntas.js" else "hosting/account.js")
            self.reply(200, file.read_bytes(), "application/javascript; charset=utf-8")
        elif read and path in self.server.documents:
            file = self.server.documents[path]
            kind = "application/pdf" if file.suffix == ".pdf" else "text/plain; charset=utf-8"
            self.reply(200, file.read_bytes(), kind)
        else:
            self.reply(404, {"error": "Ruta no disponible."})

    def do_GET(self):
        try:
            self.dispatch()
        except auth.IdentityUnavailable:
            self.reply(503, {"error": "No se pudo comprobar la sesión."})
        except OverflowError:
            self.reply(413, {"error": "El respaldo excede el tamaño permitido."})
        except (ValueError, RecursionError):
            self.reply(400, {"error": "Solicitud no válida."})
        except sqlite3.Error:
            self.reply(503, {"error": "No se pudo consultar o guardar el avance."})
        except (BrokenPipeError, ConnectionResetError, TimeoutError):
            pass

    do_HEAD = do_GET
    do_POST = do_GET
    do_PUT = do_GET


def main():
    auth.config()
    os.umask(0o077)
    initialize()
    with ThreadingHTTPServer((os.getenv("EGEL_BIND", "127.0.0.1"), int(os.getenv("PORT", "8000"))), Handler) as server:
        server.documents = {"/" + doc["rel"]: doc["path"] for doc in index_biblioteca.recolectar_documentos()}
        server.serve_forever()


if __name__ == "__main__":
    main()
