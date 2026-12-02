# AGENTS.md — Guía del repositorio para agentes

Este archivo define la arquitectura, fuentes de verdad, invariantes y comandos de verificación del proyecto **EGEL Plus COMPU** para cualquier agente que trabaje en este repositorio.

---

## 1. Resumen de arquitectura

Aplicación web **100% offline** de práctica para el examen CENEVAL EGEL Plus en Ciencias Computacionales, con soporte opcional de tutoría local mediante **Ollama**.

- **Frontend (`index.html`)**: SPA en HTML/CSS/JS vanilla sin bundler ni `package.json`. Consume `preguntas.js` y persiste progreso en `localStorage` (`egel_practica_v1`, `cache_ia`). Si `app_server.py` y Ollama están activos, habilita chat en streaming y sincronización con SQLite; si no, degrada de forma elegante usando las micro-lecciones locales.
- **Banco de reactivos (`preguntas.js`)**: Archivo **generado**. Expone `AREAS`, `BANCO`, `BIBLIOTECA_TEMAS` y `buscarTemasEnBiblioteca(termino)`.
- **Backend local (`app_server.py`)**: Servidor HTTP estándar de Python (`http.server` en el puerto `8000`). Sirve archivos estáticos, expone endpoints JSON para SQLite y actúa como proxy streaming hacia Ollama (`http://localhost:11434`).
- **Base de datos (`egel_estudio.db`)**: SQLite inicializada y poblada por `init_database.py`.
- **Conocimiento estático (`conocimientos/*.md`)**: Guías de estudio en Markdown por área y reglas de examen.

---

## 2. Fuente de verdad y archivos generados

| Qué quieres cambiar | Edita esto | Luego ejecuta | NO edites a mano |
| :--- | :--- | :--- | :--- |
| Reactivos o micro-lecciones | `scripts/bank_*.py` | `python scripts\build_preguntas_js.py` y `python init_database.py` | `preguntas.js`, `egel_estudio.db` |
| Esquema o precarga de DB | `init_database.py` | `python init_database.py` | `egel_estudio.db` |
| UI, modos, chat o atajos | `index.html` | `node _test.js` | — |
| Proxy Ollama o API REST | `app_server.py` | Reiniciar servidor (`.\iniciar.ps1`) | — |
| Prompt del tutor Ollama | `Modelfile.egel` | `ollama create tutor-egel -f Modelfile.egel` | — |

---

## 3. Contratos e invariantes obligatorios

### Contrato de reactivos (`scripts/bank_*.py` -> `preguntas.js`)
Cada elemento de `ALGORITMIA_QS`, `BASE_QS`, `APLICACION_QS`, `INTELIGENTE_QS`, `LENGUAJE_QS` debe cumplir las aserciones de `scripts/build_preguntas_js.py`:
- `id`: `str` único en todo el banco.
- `area`: uno de `'algoritmia' | 'base' | 'aplicacion' | 'inteligente' | 'lenguaje'`.
- `tipo`: opcional (`'single'` por defecto, `'choice2'` para 5 opciones con 2 correctas, `'order'` para ordenamiento secuencial, `'inline_choice'` para completamiento con listas desplegables en línea vía `huecos`).
- `subarea`: `str` con una de las 14 subáreas disciplinares oficiales o 2 áreas de Lenguaje (inferida automáticamente por `scripts/build_preguntas_js.py`).
- `grupo_id`: `str` opcional para agrupar multirreactivos que comparten lectura/caso.
- `tema`: `str` no vacío (el primer reactivo de cada `tema` único alimenta `BIBLIOTECA_TEMAS`).
- `texto`: `str` opcional (contexto o caso).
- `q`: `str` con la pregunta (en `'inline_choice'` incluye placeholders `{{0}}`, `{{1}}`, ...).
- `opts`: lista de **3** opciones en `'single'`, **5** en `'choice2'`, o **≥3** en `'order'` (en `'inline_choice'` se define `huecos: [{ opts, a }, ...]`).
- `a`: entero en `[0, 1, 2]` para `'single'` (en `'choice2'` usar `correctas: [i, j]` y en `'order'` usar `orden_correcto: [...]`).
- `why`: `str` con la justificación.
- `leccion`: dict obligatorio con llaves no vacías `concepto`, `regla` y `pasos`.

### Conteos actuales esperados por `_test.js`
`_test.js` valida explícitamente:
- `BANCO.length === 305` (`algoritmia`: 66, `base`: 54, `aplicacion`: 64, `inteligente`: 52, `lenguaje`: 69; incluye 31 reactivos de innovación: 11 `choice2`, 10 `order`, 10 `inline_choice`, cubriendo las 14 subáreas disciplinares con ≥10 reactivos cada una + 30 Comprensión lectora y 39 Redacción indirecta).
- `modes` con **11** modos de práctica en `index.html` (incluyendo `repaso_srs`, `simulacro` de 50 y `simulacro200` oficial de 200 reactivos en 2 bloques).
- Si agregas o quitas reactivos o modos, actualiza las aserciones en `_test.js` en el mismo cambio.

### Contrato de UI y funcionamiento offline
- Todo el texto visible y prompts deben estar en **español**.
- Nunca introduzcas dependencias externas en runtime (CDNs, npm, APIs en la nube) para las funciones principales de práctica o lecciones.
- `_test.js` ejecuta el `<script>` inline de `index.html` con un stub mínimo de DOM (`document.getElementById`). Si agregas nuevos IDs obligatorios al arranque en `index.html`, regístralos también en el arreglo de IDs de `_test.js`.

---

## 4. Base de datos (`egel_estudio.db`) y API (`app_server.py`)

### Tablas SQLite (`init_database.py`)
- `temas (id, area, tema UNIQUE, concepto, regla, pasos)`
- `reactivos (id PRIMARY KEY, area, tema, texto, q, opts_json, a, why)`
- `sesiones (id PRIMARY KEY, fecha, modo, total, aciertos, pct, duracion, por_area_json)`
- `bitacora_errores (id, sesion_id, reactivo_id, seleccion, correcta, fecha, notas_estudio)` *(conectada vía `POST /api/bitacora` y `GET /api/bitacora/resumen`)*
- `cache_inferencia (clave PRIMARY KEY, modelo, prompt, respuesta, fecha, tokens_usados)` *(precargada con las 254 claves `explicacion_<id>`)*

### Endpoints de `app_server.py` (puerto `8000`)
- `GET /api/status` — Estado del servidor, existencia de `egel_estudio.db`, modelos instalados (`/api/tags`) y modelos cargados (`/api/ps`) en Ollama.
- `GET /api/ollama/models` — Proxy directo a `GET /api/tags` de Ollama.
- `GET /api/cache?clave=...` — Busca respuesta en `cache_inferencia`.
- `POST /api/cache` — Inserta/reemplaza en `cache_inferencia` (`clave`, `modelo`, `prompt`, `respuesta`).
- `POST /api/guardar-sesion` — Inserta/reemplaza sesión en `sesiones` (`id`, `fecha`, `modo`, `total`, `aciertos`, `pct`, `duracion`, `porArea`).
- `POST /api/bitacora` — Registra errores, dudas o reactivos resueltos con guía en `bitacora_errores`.
- `GET /api/bitacora/resumen` — Devuelve los 30 reactivos con más incidencias en `bitacora_errores`.
- `GET /api/biblioteca` — Lista los documentos indexados (`conocimientos/*.md`, PDFs oficiales y `biblioteca_pdfs/*.pdf`).
- `GET /api/rag/buscar?q=...&area=...&limit=5` — Búsqueda full-text BM25 offline (SQLite FTS5) sobre guías y PDFs locales.
- `POST /api/biblioteca/reindexar` — Reescanea y reindexa `conocimientos/`, PDFs en raíz y `biblioteca_pdfs/` usando `index_biblioteca.py`.
- `POST /api/chat` — Proxy streaming (`application/x-ndjson`) hacia Ollama con inyección automática de contexto RAG local (`X-RAG-Sources`) y soporte `think: false` para Qwen3.

---

## 5. Comandos de verificación y ejecución

```powershell
# 1. Recompilar preguntas.js y validar integridad de los 194 reactivos
python scripts\build_preguntas_js.py

# 2. Inicializar o regenerar egel_estudio.db y la caché de 194 explicaciones
python init_database.py

# 3. Ejecutar pruebas unitarias y de flujo de UI (requiere Node.js)
node _test.js

# 4. Evaluar un modelo Ollama por línea de comandos (requiere Ollama activo)
# Uso: python harness_eval.py [modelo] [limite_por_area] [semilla]
python harness_eval.py qwen3:8b 3 2026

# 5. Levantar entorno completo (DB + Ollama/CUDA + app_server.py + navegador)
.\iniciar.ps1
```

---

## 6. Notas operativas y trampas conocidas

- **Modelos con razonamiento (`think`)**: `app_server.py` y `harness_eval.py` envían `"think": False` por defecto a Ollama porque el chat de `index.html` solo renderiza el campo `response` y el harness espera JSON estricto.
- **Ollama en Windows (`iniciar.ps1`)**: El script revisa `%LOCALAPPDATA%\Ollama\server.log` para confirmar `library=CUDA` tras el último arranque; si Ollama estaba corriendo sin CUDA, lo reinicia automáticamente.
- **Estado de `bitacora_errores`**: La tabla existe en SQLite, pero `app_server.py` e `index.html` todavía no implementan escritura/lectura sobre ella.
- **Documentación para humanos**: Ver [README.md](README.md).
