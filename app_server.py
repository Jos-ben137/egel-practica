# -*- coding: utf-8 -*-
"""
app_server.py - Servidor local para la app EGEL Plus COMPU
- Sirve la interfaz web en http://localhost:8000
- Conecta con Ollama (http://localhost:11434) con streaming
- Gestiona la base de datos SQLite egel_estudio.db
- Reduce la inferencia mediante caché inteligente de respuestas y grounding RAG
"""
import http.server
import socketserver
import urllib.request
import urllib.error
import urllib.parse
import sqlite3
import json
import os
import sys

import index_biblioteca

PORT = 8000
OLLAMA_URL = os.environ.get("OLLAMA_URL", "http://localhost:11434").rstrip("/")
LLAMACPP_URL = os.environ.get("LLAMACPP_URL", "http://localhost:8080").rstrip("/")
LLM_BACKEND = os.environ.get("LLM_BACKEND", "auto").strip().lower()
DB_PATH = os.path.join(os.path.dirname(__file__), "egel_estudio.db")

class ThreadingHTTPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    daemon_threads = True
    allow_reuse_address = True

class EgelHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Habilitar CORS
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.send_header('Access-Control-Expose-Headers', 'X-RAG-Sources')
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(200)
        self.end_headers()

    def do_GET(self):
        if self.path == '/api/status':
            self.handle_status()
        elif self.path.startswith('/api/cache'):
            self.handle_get_cache()
        elif self.path == '/api/ollama/models':
            self.handle_ollama_models()
        elif self.path == '/api/bitacora/resumen':
            self.handle_get_bitacora()
        elif self.path == '/api/biblioteca':
            self.handle_get_biblioteca()
        elif self.path.startswith('/api/rag/buscar'):
            self.handle_rag_search()
        else:
            # Servir archivos estáticos (index.html, preguntas.js, PDFs, conocimientos, etc.)
            super().do_GET()

    def do_POST(self):
        if self.path == '/api/chat':
            self.handle_chat_proxy()
        elif self.path == '/api/guardar-sesion':
            self.handle_save_session()
        elif self.path == '/api/cache':
            self.handle_save_cache()
        elif self.path == '/api/bitacora':
            self.handle_save_bitacora()
        elif self.path == '/api/biblioteca/reindexar':
            self.handle_reindex_biblioteca()
        else:
            self.send_error(404, "Endpoint no encontrado")

    def _consultar_ollama_tags(self):
        try:
            req = urllib.request.Request(f"{OLLAMA_URL}/api/tags")
            with urllib.request.urlopen(req, timeout=1.5) as resp:
                if resp.status == 200:
                    data = json.loads(resp.read().decode('utf-8'))
                    return True, [m['name'] for m in data.get('models', [])]
        except Exception:
            pass
        return False, []

    def _consultar_llamacpp_models(self):
        try:
            req = urllib.request.Request(f"{LLAMACPP_URL}/v1/models")
            with urllib.request.urlopen(req, timeout=1.0) as resp:
                if resp.status == 200:
                    data = json.loads(resp.read().decode('utf-8'))
                    models = [m.get('id', 'modelo-local') for m in data.get('data', []) if m.get('id')]
                    return True, (models or ['llama-server'])
        except Exception:
            pass
        return False, []

    def _seleccionar_backend(self):
        """Selecciona el backend activo ('llamacpp' u 'ollama') según LLM_BACKEND y disponibilidad."""
        llamacpp_ok, llamacpp_models = (False, [])
        ollama_ok, ollama_models = (False, [])

        if LLM_BACKEND in ("auto", "llamacpp"):
            llamacpp_ok, llamacpp_models = self._consultar_llamacpp_models()
        if LLM_BACKEND in ("auto", "ollama"):
            ollama_ok, ollama_models = self._consultar_ollama_tags()

        if LLM_BACKEND == "llamacpp":
            return "llamacpp", llamacpp_ok, llamacpp_models, ollama_ok, ollama_models
        if LLM_BACKEND == "ollama":
            return "ollama", ollama_ok, ollama_models, llamacpp_ok, llamacpp_models
        if llamacpp_ok:
            return "llamacpp", True, llamacpp_models, ollama_ok, ollama_models
        return "ollama", ollama_ok, ollama_models, llamacpp_ok, llamacpp_models

    def handle_status(self):
        # Verifica conexión con SQLite, llama-server y Ollama
        backend, activo_ok, activo_models, otro_ok, otro_models = self._seleccionar_backend()
        ollama_running = []

        # Ollama solo informa carga de CPU/GPU para modelos que están cargados.
        if backend == "ollama" and activo_ok:
            try:
                req = urllib.request.Request(f"{OLLAMA_URL}/api/ps")
                with urllib.request.urlopen(req, timeout=1.5) as resp:
                    data = json.loads(resp.read().decode('utf-8'))
                    ollama_running = data.get('models', [])
            except Exception:
                ollama_running = []

        db_ok = os.path.exists(DB_PATH)

        response_data = {
            "status": "ok",
            "server_port": PORT,
            "llm_backend": backend,
            "database": {
                "active": db_ok,
                "path": DB_PATH
            },
            "ollama": {
                "online": activo_ok,
                "backend": backend,
                "url": LLAMACPP_URL if backend == "llamacpp" else OLLAMA_URL,
                "models": activo_models,
                "running": ollama_running
            },
            "llamacpp": {
                "online": activo_ok if backend == "llamacpp" else otro_ok,
                "url": LLAMACPP_URL,
                "models": activo_models if backend == "llamacpp" else otro_models
            }
        }
        self.send_json(response_data)

    def handle_ollama_models(self):
        backend, activo_ok, activo_models, _, _ = self._seleccionar_backend()
        if activo_ok:
            self.send_json({"backend": backend, "models": [{"name": m} for m in activo_models]})
        else:
            self.send_json({"backend": backend, "models": [], "error": "Ningún servidor LLM local activo"}, status=503)

    def handle_get_cache(self):
        # /api/cache?clave=...
        from urllib.parse import urlparse, parse_qs
        parsed = urlparse(self.path)
        qs = parse_qs(parsed.query)
        clave = qs.get('clave', [''])[0]
        if not clave:
            self.send_json({"error": "Parámetro 'clave' requerido"}, status=400)
            return

        try:
            conn = sqlite3.connect(DB_PATH)
            cur = conn.cursor()
            cur.execute("SELECT clave, modelo, respuesta, fecha FROM cache_inferencia WHERE clave = ?", (clave,))
            row = cur.fetchone()
            conn.close()
            if row:
                self.send_json({
                    "encontrado": True,
                    "clave": row[0],
                    "modelo": row[1],
                    "respuesta": row[2],
                    "fecha": row[3]
                })
            else:
                self.send_json({"encontrado": False})
        except Exception as e:
            self.send_json({"error": str(e)}, status=500)

    def handle_save_cache(self):
        content_len = int(self.headers.get('Content-Length', 0))
        post_body = self.rfile.read(content_len)
        try:
            data = json.loads(post_body.decode('utf-8'))
            clave = data['clave']
            modelo = data.get('modelo', 'ollama')
            prompt = data.get('prompt', '')
            respuesta = data['respuesta']
            
            import datetime
            now_iso = datetime.datetime.now().isoformat()

            conn = sqlite3.connect(DB_PATH)
            cur = conn.cursor()
            cur.execute("""
                INSERT OR REPLACE INTO cache_inferencia (clave, modelo, prompt, respuesta, fecha, tokens_usados)
                VALUES (?, ?, ?, ?, ?, 0)
            """, (clave, modelo, prompt, respuesta, now_iso))
            conn.commit()
            conn.close()
            self.send_json({"guardado": True, "clave": clave})
        except Exception as e:
            self.send_json({"error": str(e)}, status=400)

    def handle_save_session(self):
        content_len = int(self.headers.get('Content-Length', 0))
        post_body = self.rfile.read(content_len)
        try:
            s = json.loads(post_body.decode('utf-8'))
            conn = sqlite3.connect(DB_PATH)
            cur = conn.cursor()
            cur.execute("""
                INSERT OR REPLACE INTO sesiones (id, fecha, modo, total, aciertos, pct, duracion, por_area_json)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """, (s['id'], s['fecha'], s['modo'], s['total'], s['aciertos'], s['pct'], s['duracion'], json.dumps(s.get('porArea', {}))))
            conn.commit()
            conn.close()
            self.send_json({"guardado": True, "id": s['id']})
        except Exception as e:
            self.send_json({"error": str(e)}, status=400)

    def handle_save_bitacora(self):
        content_len = int(self.headers.get('Content-Length', 0))
        post_body = self.rfile.read(content_len)
        try:
            d = json.loads(post_body.decode('utf-8'))
            import datetime
            now_iso = d.get('fecha') or datetime.datetime.now().isoformat()
            conn = sqlite3.connect(DB_PATH)
            cur = conn.cursor()
            cur.execute("""
                INSERT INTO bitacora_errores (sesion_id, reactivo_id, seleccion, correcta, fecha, notas_estudio)
                VALUES (?, ?, ?, ?, ?, ?)
            """, (
                d.get('sesion_id'),
                d['reactivo_id'],
                d.get('seleccion'),
                d.get('correcta', 0),
                now_iso,
                d.get('notas_estudio', '')
            ))
            conn.commit()
            conn.close()
            self.send_json({"guardado": True, "reactivo_id": d['reactivo_id']})
        except Exception as e:
            self.send_json({"error": str(e)}, status=400)

    def handle_get_bitacora(self):
        try:
            conn = sqlite3.connect(DB_PATH)
            cur = conn.cursor()
            cur.execute("""
                SELECT b.reactivo_id, r.area, r.tema, COUNT(*) as fallos, MAX(b.fecha) as ultima_fecha
                FROM bitacora_errores b
                LEFT JOIN reactivos r ON r.id = b.reactivo_id
                GROUP BY b.reactivo_id
                ORDER BY fallos DESC, ultima_fecha DESC
                LIMIT 30
            """)
            rows = [
                {"reactivo_id": row[0], "area": row[1], "tema": row[2], "fallos": row[3], "ultima_fecha": row[4]}
                for row in cur.fetchall()
            ]
            conn.close()
            self.send_json({"errores": rows})
        except Exception as e:
            self.send_json({"error": str(e)}, status=500)

    def handle_get_biblioteca(self):
        try:
            docs = index_biblioteca.listar_biblioteca(DB_PATH)
            self.send_json({"documentos": docs, "total": len(docs)})
        except Exception as e:
            self.send_json({"documentos": [], "total": 0, "error": str(e)}, status=500)

    def handle_rag_search(self):
        parsed = urllib.parse.urlparse(self.path)
        qs = urllib.parse.parse_qs(parsed.query)
        q = qs.get('q', [''])[0].strip()
        area = qs.get('area', [''])[0].strip()
        try:
            limite = max(1, min(10, int(qs.get('limit', ['5'])[0])))
        except ValueError:
            limite = 5
        if not q:
            self.send_json({"query": "", "resultados": []})
            return
        try:
            resultados = index_biblioteca.buscar_rag(q, area=area or None, limite=limite, db_path=DB_PATH)
            self.send_json({"query": q, "resultados": resultados})
        except Exception as e:
            self.send_json({"query": q, "resultados": [], "error": str(e)}, status=500)

    def handle_reindex_biblioteca(self):
        try:
            info = index_biblioteca.reindexar_biblioteca(db_path=DB_PATH, verbose=False)
            self.send_json({"ok": True, "documentos": info["documentos"], "fragmentos": info["fragmentos"]})
        except Exception as e:
            self.send_json({"ok": False, "error": str(e)}, status=500)

    def _resolver_modelo(self, solicitado, backend="ollama", instalados=None):
        if instalados:
            if solicitado in instalados:
                return solicitado
            if backend == "ollama" and 'qwen3:4b-instruct' in instalados:
                return 'qwen3:4b-instruct'
            return instalados[0]
        return solicitado or 'qwen3:4b-instruct'

    def _stream_llamacpp_a_ndjson(self, upstream):
        done_sent = False
        for raw_line in upstream:
            line = raw_line.decode('utf-8', errors='replace').strip()
            if not line or not line.startswith('data:'):
                continue
            payload_str = line[5:].strip()
            if payload_str == '[DONE]':
                self.wfile.write((json.dumps({"response": "", "done": True}) + "\n").encode('utf-8'))
                self.wfile.flush()
                done_sent = True
                break
            try:
                chunk = json.loads(payload_str)
                choices = chunk.get('choices') or []
                delta = choices[0].get('delta', {}) if choices else {}
                content = delta.get('content', '')
                if content:
                    out = json.dumps({"response": content, "done": False}, ensure_ascii=False) + "\n"
                    self.wfile.write(out.encode('utf-8'))
                    self.wfile.flush()
            except Exception:
                continue
        if not done_sent:
            self.wfile.write((json.dumps({"response": "", "done": True}) + "\n").encode('utf-8'))
            self.wfile.flush()

    def handle_chat_proxy(self):
        # Proxy streaming a llama-server u Ollama con RAG local (conocimientos/*.md + biblioteca_pdfs/*.pdf)
        content_len = int(self.headers.get('Content-Length', 0))
        post_body = self.rfile.read(content_len)

        upstream = None
        response_started = False
        try:
            req_data = json.loads(post_body.decode('utf-8'))
            backend, _, activos, _, _ = self._seleccionar_backend()
            modelo = self._resolver_modelo(req_data.get('model', 'qwen3:4b-instruct'), backend=backend, instalados=activos)
            prompt = req_data.get('prompt', '')
            system = req_data.get('system', '')
            stream = req_data.get('stream', True)
            usar_rag = req_data.get('usar_rag', True)
            rag_query = (req_data.get('rag_query') or prompt or '')[:400]
            rag_area = req_data.get('area') or None

            rag_sources = []
            prompt_final = prompt
            if usar_rag and rag_query.strip():
                try:
                    hits = index_biblioteca.buscar_rag(rag_query, area=rag_area, limite=2, db_path=DB_PATH)
                    if hits:
                        bloques = []
                        for idx, h in enumerate(hits, start=1):
                            bloques.append(f"[{idx}] {h['titulo']} ({h['ubicacion']}):\n{h['extracto'][:280]}")
                            rag_sources.append({
                                "titulo": h["titulo"],
                                "ubicacion": h["ubicacion"],
                                "ruta": h["ruta"],
                                "area": h["area"],
                            })
                        contexto_local = (
                            "\nMATERIAL DE REFERENCIA LOCAL (guías EGEL y libros PDF de tu biblioteca; "
                            "úsalos como apoyo sin inventar datos):\n"
                            + "\n\n".join(bloques)
                            + "\n---\n"
                        )
                        marcador = "Pregunta del estudiante:\n"
                        if marcador in prompt:
                            antes, despues = prompt.split(marcador, 1)
                            prompt_final = antes + contexto_local + marcador + despues
                        else:
                            prompt_final = prompt + "\n" + contexto_local
                except Exception:
                    rag_sources = []

            if backend == "llamacpp":
                messages = []
                if system:
                    messages.append({"role": "system", "content": system})
                messages.append({"role": "user", "content": prompt_final})
                upstream_payload = {
                    "model": modelo,
                    "messages": messages,
                    "stream": stream,
                    "temperature": 0.35,
                    "top_p": 0.9,
                    "max_tokens": req_data.get('num_predict', 700),
                }
                upstream_url = f"{LLAMACPP_URL}/v1/chat/completions"
            else:
                upstream_payload = {
                    "model": modelo,
                    "prompt": prompt_final,
                    "system": system,
                    "stream": stream,
                    # Qwen3 piensa por defecto; el chat de la app solo muestra
                    # el campo response, así que pedimos la respuesta final.
                    "think": req_data.get('think', False),
                    "options": {
                        "temperature": 0.35,
                        "top_p": 0.9,
                        "num_ctx": 4096,
                        "num_predict": req_data.get('num_predict', 700)
                    }
                }
                upstream_url = f"{OLLAMA_URL}/api/generate"

            upstream_req = urllib.request.Request(
                upstream_url,
                data=json.dumps(upstream_payload).encode('utf-8'),
                headers={'Content-Type': 'application/json'}
            )

            # Abrir primero el backend para poder devolver un error HTTP limpio
            # antes de iniciar la respuesta de streaming al navegador.
            upstream = urllib.request.urlopen(upstream_req, timeout=180)
            self.send_response(upstream.status)
            self.send_header('Content-Type', 'application/x-ndjson' if backend == "llamacpp" else upstream.headers.get('Content-Type', 'application/x-ndjson'))
            self.send_header('Cache-Control', 'no-cache')
            if rag_sources:
                self.send_header('X-RAG-Sources', urllib.parse.quote(json.dumps(rag_sources, ensure_ascii=False)))
            self.end_headers()
            response_started = True

            if backend == "llamacpp":
                if stream:
                    self._stream_llamacpp_a_ndjson(upstream)
                else:
                    raw = json.loads(upstream.read().decode('utf-8'))
                    choices = raw.get('choices') or []
                    msg = choices[0].get('message', {}) if choices else {}
                    out = json.dumps({"response": msg.get('content', ''), "done": True}, ensure_ascii=False)
                    self.wfile.write(out.encode('utf-8'))
                    self.wfile.flush()
            else:
                if stream:
                    for line in upstream:
                        if not line:
                            break
                        self.wfile.write(line)
                        self.wfile.flush()
                else:
                    body = upstream.read()
                    self.wfile.write(body)
                    self.wfile.flush()

        except urllib.error.URLError as e:
            if not response_started and not self.wfile.closed:
                self.send_json({"error": "No se pudo conectar con el servidor LLM local.", "detalle": str(e)}, status=503)
        except Exception as e:
            if not response_started and not self.wfile.closed:
                self.send_json({"error": "Error al procesar la solicitud del tutor.", "detalle": str(e)}, status=500)
        finally:
            if upstream is not None:
                upstream.close()

    def send_json(self, data, status=200):
        body = json.dumps(data, ensure_ascii=False).encode('utf-8')
        self.send_response(status)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

def run():
    with ThreadingHTTPServer(("", PORT), EgelHandler) as httpd:
        print(f"\n=======================================================")
        print(f"🚀 Servidor EGEL Plus COMPU activo en: http://localhost:{PORT}")
        print(f"📦 Base de datos SQLite: egel_estudio.db (con RAG FTS5)")
        print(f"Proxy Ollama: {OLLAMA_URL}")
        print(f"=======================================================\n")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nDeteniendo servidor...")

if __name__ == "__main__":
    run()
