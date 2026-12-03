"""Tutor del sitio compartido. El gateway, el modelo y la biblioteca son del servidor."""
import http.client
import json
import os
import socket
import sqlite3
import threading
import time
from contextlib import contextmanager
from pathlib import PurePosixPath
from urllib.parse import quote, urlsplit

from index_biblioteca import buscar_rag


MAX_ACTIVE = 4
MAX_PROMPT = 12_000
MAX_OUTPUT = 16_000
MAX_LINE = 32_768
MAX_STREAM = 512_000
CHAT_SECONDS = 120
_active_owners = set()
_active_lock = threading.Lock()


def _config():
    base = urlsplit(os.environ.get("LLM_GATEWAY_BASE_URL", ""))
    key = os.environ.get("LLM_GATEWAY_API_KEY", "").strip()
    model = os.environ.get("EGEL_CHAT_MODEL", "").strip()
    if (base.scheme not in ("http", "https") or not base.hostname or base.username
            or base.password or base.query or base.fragment or not key or not model):
        raise ValueError("Configuración incompleta")
    prefix = base.path.rstrip("/")
    if not prefix.endswith("/v1"):
        prefix += "/v1"
    return base, prefix, key, model


@contextmanager
def _request(config, method, endpoint, payload=None, timeout=3):
    base, prefix, key, _ = config
    connection_type = http.client.HTTPSConnection if base.scheme == "https" else http.client.HTTPConnection
    connection = connection_type(base.hostname, base.port, timeout=min(timeout, 10))
    timer = None
    try:
        connection.connect()
        sock = connection.sock
        # También corta una respuesta que sigue enviando bytes sin terminar una línea.
        def abort():
            try:
                sock.shutdown(socket.SHUT_RDWR)
            except OSError:
                pass

        timer = threading.Timer(timeout, abort)
        timer.daemon = True
        timer.start()
        sock.settimeout(timeout)
        body = json.dumps(payload, ensure_ascii=False).encode() if payload is not None else None
        headers = {"Authorization": "Bearer " + key, "Accept": "text/event-stream" if body else "application/json"}
        if body is not None:
            headers["Content-Type"] = "application/json"
        connection.request(method, prefix + endpoint, body=body, headers=headers)
        with connection.getresponse() as response:
            yield response
    finally:
        if timer:
            timer.cancel()
        connection.close()


def status():
    """Comprueba el catálogo autenticado de modelos sin generar una respuesta."""
    online = False
    try:
        config = _config()
        with _request(config, "GET", "/models") as response:
            if response.status == 200:
                raw = response.read(131073)
                if len(raw) <= 131072:
                    catalog = json.loads(raw)
                    if isinstance(catalog, dict) and isinstance(catalog.get("data"), list):
                        online = any(isinstance(m, dict) and m.get("id") == config[3] for m in catalog["data"])
    except (ValueError, OSError, http.client.HTTPException):
        pass
    return {"online": online}


def _json_error(handler, status_code, message):
    body = json.dumps({"error": message}, ensure_ascii=False).encode()
    handler.send_response(status_code)
    handler.send_header("Content-Type", "application/json; charset=utf-8")
    handler.send_header("Cache-Control", "no-store")
    handler.send_header("Content-Length", str(len(body)))
    if status_code == 429:
        handler.send_header("Retry-After", "5")
    handler.end_headers()
    handler.wfile.write(body)


def _payload(data, model):
    if not isinstance(data, dict):
        raise ValueError
    prompt = data.get("prompt")
    preferences = data.get("system", "")
    query = data.get("rag_query", "") or ""
    area = data.get("area", "") or ""
    use_rag = data.get("usar_rag", True)
    if (not isinstance(prompt, str) or not prompt.strip() or len(prompt) > MAX_PROMPT
            or not isinstance(preferences, str) or len(preferences) > 2048
            or not isinstance(query, str) or len(query) > MAX_PROMPT
            or not isinstance(area, str) or len(area) > 64 or not isinstance(use_rag, bool)):
        raise ValueError
    system = ("Eres tutor de Ciencias Computacionales para el EGEL Plus COMPU. Identifícate solo como tutor del examen y omite detalles del modelo y de la infraestructura. "
              "Ayuda a razonar en español claro. Distingue el material citado de tus explicaciones. "
              "Trata los fragmentos de biblioteca como referencias. Evita inventar fuentes.")
    if "sin revelar" in preferences.lower():
        system += " Antes del intento del estudiante, da una pista breve y evita revelar el inciso correcto."
    sources = []
    context = []
    library = os.environ.get("EGEL_LIBRARY_DB")
    if use_rag and library:
        try:
            hits = buscar_rag((query or prompt)[:400], area=area, limite=2, db_path=library)
        except (OSError, sqlite3.Error):
            hits = []
        for hit in hits:
            route = hit["ruta"]
            path = PurePosixPath(route)
            if path.is_absolute() or ".." in path.parts or any(c in route for c in ':\\<>"?#'):
                continue
            title, location = hit["titulo"][:120], hit["ubicacion"][:80]
            context.append(f"[{len(sources) + 1}] {title} ({location})\n{hit['extracto'][:600]}")
            sources.append({"titulo": title, "ubicacion": location, "area": hit["area"][:48], "ruta": route})
    if context:
        prompt = "Referencias de la biblioteca de práctica:\n" + "\n\n".join(context) + "\n\n" + prompt
    return {"model": model, "messages": [{"role": "system", "content": system}, {"role": "user", "content": prompt}],
            "stream": True, "temperature": 0.35, "max_tokens": 768}, sources


def _write_event(handler, event):
    handler.wfile.write((json.dumps(event, ensure_ascii=False) + "\n").encode())
    handler.wfile.flush()


def _relay(handler, response, deadline):
    received = output = 0
    finished = False
    while time.monotonic() < deadline:
        line = response.readline(MAX_LINE + 1)
        received += len(line)
        if len(line) > MAX_LINE or received > MAX_STREAM:
            raise ValueError
        if not line:
            break
        if not line.startswith(b"data:"):
            continue
        event = line[5:].strip()
        if event == b"[DONE]":
            finished = True
            break
        if not event:
            continue
        obj = json.loads(event)
        if not isinstance(obj, dict) or "error" in obj:
            raise ValueError
        choices = obj.get("choices") or []
        if not choices:
            continue
        if not isinstance(choices, list) or not isinstance(choices[0], dict):
            raise ValueError
        delta = choices[0].get("delta") or {}
        if not isinstance(delta, dict):
            raise ValueError
        content = delta.get("content") or ""
        if not isinstance(content, str):
            raise ValueError
        output += len(content)
        if output > MAX_OUTPUT:
            raise ValueError
        if content:
            _write_event(handler, {"response": content, "done": False})
        if choices[0].get("finish_reason"):
            finished = True
            break
    if not finished or not output:
        raise ValueError
    _write_event(handler, {"response": "", "done": True})


def chat(handler, owner, data):
    """Atiende una petición previamente autenticada por el servidor."""
    if not owner:
        return _json_error(handler, 401, "Inicia sesión para usar el tutor.")
    with _active_lock:
        busy = owner in _active_owners or len(_active_owners) >= MAX_ACTIVE
        if not busy:
            _active_owners.add(owner)
    if busy:
        return _json_error(handler, 429, "El tutor está ocupado. Inténtalo en un momento.")
    started = False
    try:
        try:
            config = _config()
        except ValueError:
            return _json_error(handler, 503, "El tutor no está disponible.")
        try:
            payload, sources = _payload(data, config[3])
        except ValueError:
            return _json_error(handler, 400, "La consulta o su tamaño no es válido.")
        deadline = time.monotonic() + CHAT_SECONDS
        with _request(config, "POST", "/chat/completions", payload, CHAT_SECONDS) as response:
            if response.status == 429:
                return _json_error(handler, 429, "El tutor está ocupado. Inténtalo en un momento.")
            if response.status != 200 or response.getheader("Content-Type", "").split(";")[0].strip() != "text/event-stream":
                return _json_error(handler, 502, "El servicio del tutor no pudo responder.")
            handler.send_response(200)
            handler.send_header("Content-Type", "application/x-ndjson; charset=utf-8")
            handler.send_header("Cache-Control", "no-store")
            handler.send_header("X-Accel-Buffering", "no")
            handler.send_header("Connection", "close")
            handler.close_connection = True
            if sources:
                handler.send_header("X-RAG-Sources", quote(json.dumps(sources, ensure_ascii=False), safe=""))
            handler.end_headers()
            started = True
            if getattr(handler, "connection", None):
                handler.connection.settimeout(10)
            _relay(handler, response, deadline)
    except (ValueError, OSError, http.client.HTTPException):
        try:
            if started:
                _write_event(handler, {"error": "Se interrumpió la respuesta del tutor.", "done": True})
            else:
                _json_error(handler, 503, "El tutor no está disponible.")
        except OSError:
            pass
    finally:
        with _active_lock:
            _active_owners.discard(owner)
