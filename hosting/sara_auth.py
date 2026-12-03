"""Backend de SARA ID para una única instancia de ThreadingHTTPServer.

Las credenciales viven exclusivamente en memoria del proceso. Reiniciar el
servidor requiere volver a entrar. El identificador duradero del alumno es el
UUID de SARA, independiente de los identificadores opacos de sesión.
"""
from __future__ import annotations

import base64
import hashlib
import http.client
import json
import os
import re
import secrets
import threading
import time
import uuid
from dataclasses import dataclass, field
from functools import lru_cache
from http.cookies import CookieError, SimpleCookie
from urllib.error import HTTPError, URLError
from urllib.parse import parse_qsl, urlencode, urlsplit
from urllib.request import HTTPRedirectHandler, ProxyHandler, Request, build_opener


SESSION_COOKIE = "__Host-egel-session"
FLOW_COOKIE = "__Host-egel-flow"
DEVICE_COOKIE = "__Host-egel-device"
OPAQUE = re.compile(r"[A-Za-z0-9_-]{43}")
CODE = re.compile(r"[A-Za-z0-9_-]{20,256}")
FLOW_TTL = 600
SESSION_TTL = 86400
MAX_FLOWS = 2048


class IdentityUnavailable(Exception):
    """El servidor de la app debe responder 503, sin autorizar la petición."""


class Rejected(Exception):
    """Identity rechazó el canje o la sesión."""


class InvalidFlow(Exception):
    """El navegador ya no tiene un intento de acceso válido."""


@dataclass(frozen=True)
class Config:
    origin: str
    portal: str
    api: str
    client: str
    audience: str

    @property
    def callback(self):
        return self.origin + "/auth/callback"


@lru_cache(maxsize=1)
def config():
    cfg = Config(os.environ["EGEL_ORIGIN"].rstrip("/"),
                 os.getenv("SARA_PORTAL_URL", "https://auth.ici-labs.com").rstrip("/"),
                 os.getenv("SARA_IDENTITY_URL", "http://127.0.0.1:8005").rstrip("/"),
                 os.getenv("SARA_CLIENT_ID", "egel-web"), os.getenv("SARA_AUDIENCE", "egel"))
    for origin, schemes in ((cfg.origin, {"https"}), (cfg.portal, {"https"}), (cfg.api, {"https", "http"})):
        url = urlsplit(origin)
        if not url.hostname or url.scheme not in schemes or url.username or url.password or url.path or url.query or url.fragment:
            raise ValueError("Configura un origen válido para EGEL y SARA ID.")
    return cfg


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def identity_request(path, *, headers=None, form=None, payload=None):
    headers = dict(headers or {})
    data = None
    if form is not None:
        headers["Content-Type"] = "application/x-www-form-urlencoded"
        data = urlencode(form).encode()
    if payload is not None:
        headers["Content-Type"] = "application/json"
        data = json.dumps(payload).encode()
    req = Request(config().api + path, data=data, headers=headers)
    try:
        with build_opener(ProxyHandler({}), NoRedirect()).open(req, timeout=8) as response:
            if path == "/auth/logout/refresh" and response.status == 204:
                return {}
            if response.status != 200:
                raise IdentityUnavailable
            raw = response.read(131073)
            if len(raw) > 131072:
                raise IdentityUnavailable
            value = json.loads(raw)
            if not isinstance(value, dict):
                raise IdentityUnavailable
            return value
    except HTTPError as exc:
        exc.close()
        if exc.code in (400, 401, 403):
            raise Rejected from None
        raise IdentityUnavailable from None
    except (ValueError, OSError, URLError, http.client.HTTPException):
        raise IdentityUnavailable from None


@dataclass
class Grant:
    access: str
    refresh: str
    sid: str
    device: str
    access_until: float
    refresh_until: float

    @classmethod
    def from_response(cls, raw):
        try:
            if raw["client_id"] != config().client or raw["token_type"].lower() != "bearer":
                raise ValueError
            access, refresh = raw["access_token"], raw["refresh_token"]
            if not isinstance(access, str) or not (0 < len(access) <= 16384):
                raise ValueError
            if not isinstance(refresh, str) or not (40 <= len(refresh) <= 256):
                raise ValueError
            lifetimes = [raw["expires_in"], raw["refresh_expires_in"]]
            if any(type(ttl) is not int or not (0 < ttl <= 31536000) for ttl in lifetimes):
                raise ValueError
            now = time.monotonic()
            return cls(access, refresh, str(uuid.UUID(raw["session_id"])), str(uuid.UUID(raw["device_id"])),
                       now + lifetimes[0], now + lifetimes[1])
        except (AttributeError, KeyError, TypeError, ValueError):
            raise IdentityUnavailable from None


def principal(grant):
    info = identity_request("/auth/introspect", headers={"Authorization": "Bearer " + grant.access,
                                                         "X-Resource-Audience": config().audience})
    if info.get("is_active") is not True:
        raise Rejected
    try:
        return str(uuid.UUID(info["id"]))
    except (AttributeError, KeyError, ValueError, TypeError):
        raise IdentityUnavailable from None


def revoke(grant):
    identity_request("/auth/logout/refresh", payload={"refresh_token": grant.refresh})


@dataclass
class Flow:
    state: str
    verifier: str
    device: str
    expires: float
    consumed: bool = False
    session_key: str | None = None


@dataclass
class Session:
    owner: str
    grant: Grant
    expires: float
    active: bool = True
    lock: threading.Lock = field(default_factory=threading.Lock)


# El lock global protege índices y callbacks. Cada sesión serializa sólo sus
# propias renovaciones, introspecciones y cierres mientras contacta a Identity.
_store_lock = threading.Lock()
_flows: dict[str, Flow] = {}
_sessions: dict[str, Session] = {}


def cookies(handler):
    jar = SimpleCookie()
    try:
        jar.load(handler.headers.get("Cookie", ""))
    except CookieError:
        return {}
    return {key: item.value for key, item in jar.items()}


def cookie(name, value, age):
    same_site = "Lax" if name == FLOW_COOKIE else "Strict"
    return f"{name}={value}; Path=/; Secure; HttpOnly; SameSite={same_site}; Max-Age={age}"


def reply(handler, status, *, location=None, message="", set_cookies=()):
    body = message.encode()
    handler.send_response(status)
    handler.send_header("Cache-Control", "no-store")
    handler.send_header("Referrer-Policy", "no-referrer")
    handler.send_header("X-Content-Type-Options", "nosniff")
    handler.send_header("Content-Type", "text/plain; charset=utf-8")
    handler.send_header("Content-Length", str(len(body)))
    if location:
        handler.send_header("Location", location)
    for value in set_cookies:
        handler.send_header("Set-Cookie", value)
    handler.end_headers()
    if handler.command != "HEAD" and body:
        handler.wfile.write(body)


def new_login(handler):
    if user(handler):
        reply(handler, 303, location="/")
        return
    jar = cookies(handler)
    try:
        device = str(uuid.UUID(jar.get(DEVICE_COOKIE, "")))
    except ValueError:
        device = str(uuid.uuid4())
    browser, state, verifier = (secrets.token_urlsafe(32) for _ in range(3))
    now = time.monotonic()
    with _store_lock:
        for table in (_flows, _sessions):
            for key in [key for key, row in table.items() if row.expires <= now]:
                del table[key]
        _flows.pop(jar.get(FLOW_COOKIE), None)
        if len(_flows) >= MAX_FLOWS:
            raise IdentityUnavailable
        _flows[browser] = Flow(state, verifier, device, now + FLOW_TTL)
    challenge = base64.urlsafe_b64encode(hashlib.sha256(verifier.encode()).digest()).rstrip(b"=").decode()
    cfg = config()
    query = urlencode({"client_id": cfg.client, "response_type": "code", "redirect_uri": cfg.callback,
                       "state": state, "code_challenge": challenge, "code_challenge_method": "S256"})
    reply(handler, 303, location=cfg.portal + "/authorize?" + query,
          set_cookies=(cookie(FLOW_COOKIE, browser, FLOW_TTL), cookie(DEVICE_COOKIE, device, 31536000)))


def finish_login(handler):
    try:
        pairs = parse_qsl(urlsplit(handler.path).query, strict_parsing=True, max_num_fields=2)
    except ValueError:
        raise InvalidFlow from None
    params = dict(pairs)
    if not CODE.fullmatch(params.get("code", "")) or not OPAQUE.fullmatch(params.get("state", "")):
        raise InvalidFlow
    browser = cookies(handler).get(FLOW_COOKIE)
    with _store_lock:
        flow = _flows.get(browser)
        if not flow or flow.consumed or flow.expires <= time.monotonic() or not secrets.compare_digest(flow.state, params["state"]):
            raise InvalidFlow
        flow.consumed = True
    cfg = config()
    raw = identity_request("/oauth/token", form={"client_id": cfg.client, "redirect_uri": cfg.callback,
                           "code": params["code"], "code_verifier": flow.verifier, "grant_type": "authorization_code"},
                           headers={"X-Device-ID": flow.device, "X-Device-Name": "Practica EGEL"})
    grant = Grant.from_response(raw)
    try:
        owner = principal(grant)
        session_key = secrets.token_urlsafe(32)
        with _store_lock:
            if _flows.get(browser) is not flow or flow.expires <= time.monotonic():
                raise InvalidFlow
            expires = min(grant.refresh_until, time.monotonic() + SESSION_TTL)
            _sessions[session_key] = Session(owner, grant, expires)
            flow.session_key = session_key
    except (Rejected, IdentityUnavailable, InvalidFlow):
        try:
            revoke(grant)
        except (Rejected, IdentityUnavailable):
            pass
        raise
    reply(handler, 303, location="/", set_cookies=(cookie(SESSION_COOKIE, session_key, int(expires - time.monotonic())),
                                                   cookie(FLOW_COOKIE, "", 0)))


def user(handler):
    """UUID canónico activo, None sin sesión válida, IdentityUnavailable si falla SARA."""
    with _store_lock:
        session = _sessions.get(cookies(handler).get(SESSION_COOKIE))
    if not session:
        return None
    with session.lock:
        if not session.active or session.expires <= time.monotonic():
            return None
        try:
            grant = session.grant
            if grant.access_until <= time.monotonic() + 30:
                # Si se pierde el resultado, el refresh pudo rotar. Pedir otro
                # acceso evita repetir el refresh antiguo o restaurar la sesión.
                session.active = False
                refreshed = Grant.from_response(identity_request("/auth/refresh", payload={"refresh_token": grant.refresh}))
                if refreshed.sid != grant.sid or refreshed.device != grant.device:
                    raise IdentityUnavailable
                session.grant = grant = refreshed
                session.expires = min(session.expires, refreshed.refresh_until)
                session.active = True
            if principal(grant) != session.owner:
                raise Rejected
        except Rejected:
            session.active = False
            return None
        return session.owner


def logout(handler):
    if handler.headers.get("Origin") != config().origin:
        reply(handler, 403, message="Abre la aplicación para cerrar la sesión.")
        return
    jar = cookies(handler)
    session_key = jar.get(SESSION_COOKIE)
    with _store_lock:
        current = _sessions.get(session_key)
        if current is None:
            reply(handler, 401, message="La sesión ya terminó.")
            return
        if handler.headers.get("X-Egel-Account") != current.owner:
            reply(handler, 403, message="La cuenta del navegador cambió.")
            return
        flow = _flows.get(jar.get(FLOW_COOKIE))
        if flow and flow.session_key in (None, session_key):
            _flows.pop(jar[FLOW_COOKIE], None)
    with current.lock:
        current.active = False
        try:
            revoke(current.grant)
        except Rejected:
            raise IdentityUnavailable from None
        with _store_lock:
            _sessions.pop(session_key, None)
    reply(handler, 204, set_cookies=(cookie(SESSION_COOKIE, "", 0), cookie(FLOW_COOKIE, "", 0)))


def route(handler, path):
    """Atiende las tres rutas de autenticación. Devuelve False en cualquier otra."""
    endpoint = urlsplit(path).path
    routes = {"/auth/login": ("GET", new_login), "/auth/callback": ("GET", finish_login), "/auth/logout": ("POST", logout)}
    if endpoint not in routes:
        return False
    method, action = routes[endpoint]
    if handler.command != method:
        reply(handler, 405, message="Método no permitido.")
        return True
    try:
        action(handler)
    except (InvalidFlow, Rejected):
        reply(handler, 400, message="Este acceso caducó o fue rechazado. Vuelve a la práctica e inicia sesión otra vez.")
    except IdentityUnavailable:
        reply(handler, 503, message="SARA ID no está disponible. Vuelve a intentarlo en unos instantes.")
    return True
