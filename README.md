# EGEL Plus COMPU — Plataforma de Práctica y Tutor IA Offline

[![Offline First](https://img.shields.io/badge/Modo-100%25%20Offline-2e7d32?style=flat-square)](#inicio-rápido)
[![Reactivos](https://img.shields.io/badge/Reactivos-305%20(16%20sub%C3%A1reas)-1565c0?style=flat-square)](#cobertura-del-banco-de-reactivos)
[![Guía CENEVAL](https://img.shields.io/badge/Alineado%20a-Gu%C3%ADa%20EGEL%20Plus%20Dic%202026-0d47a1?style=flat-square)](#cobertura-del-banco-de-reactivos)
[![IA Local](https://img.shields.io/badge/IA%20Local-llama.cpp%20Vulkan%20%7C%20Ollama-6a1b9a?style=flat-square)](#tutor-ia-local-llamacpp--ollama)
[![Zero Dependencies](https://img.shields.io/badge/Frontend-Vanilla%20HTML%2FCSS%2FJS-f57c00?style=flat-square)](#arquitectura-del-proyecto)

Plataforma web **100% offline** para preparar el examen **CENEVAL EGEL Plus en Ciencias Computacionales (COMPU)** sin dependencias externas ni servicios en la nube.

Combina un banco de **305 reactivos originales** cubriendo las **14 subáreas disciplinares + 2 áreas de Lenguaje y Comunicación**, **Simulacro Oficial de 200 reactivos en 2 bloques**, calificación estimada en escala **ICNE (700–1300)**, **3 formatos oficiales de reactivos de innovación**, repetición espaciada (**SRS Leitner**), **calculadora científica no programable** integrada y un **Tutor IA local opcional** con búsqueda **RAG offline (SQLite FTS5)** sobre guías Markdown y PDFs locales.

---

## Características principales

### Fidelidad al examen EGEL Plus COMPU (Dic 2026)
- **305 reactivos validados** con micro-lecciones integradas (`concepto`, `regla` y `pasos`) y cobertura completa de las **16 subáreas oficiales** (todas las subáreas disciplinares con ≥10 reactivos + 30 Comprensión lectora y 39 Redacción indirecta).
- **Todos los formatos del examen:**
  - Opción múltiple de 3 incisos (cuestionamiento directo, completamiento y relación de elementos).
  - **Multirreactivos** con casos/lecturas compartidas (`grupo_id`) tanto en Lenguaje como en las 4 áreas disciplinares.
  - **31 reactivos de innovación** en los 3 formatos interactivos oficiales: `choice2` (5 opciones, 2 correctas), `order` (ordenamiento secuencial) e `inline_choice` (listas desplegables en línea).
- **Simulacro Oficial (200 reactivos) y Simulacro Rápido (50):**
  - Distribución exacta en **2 bloques** (`Bloque 1: 140 Disciplinar` + `Bloque 2: 60 Lenguaje`), cuenta regresiva oficial (**9 h** / **2 h 15 m**), navegación libre `Anterior`/`Siguiente`, **banderas de revisión (`⚑`, tecla `F`)**, **mapa interactivo de reactivos (`M`)** y persistencia automática ante recargas.
- **Calificación oficial ICNE (700–1300):**
  - Estimación compensatoria ponderada por sección (`40/140` Algoritmia, `30/140` Base, `40/140` Aplicación, `30/140` Inteligente; `30/60` Comprensión lectora + `30/60` Redacción indirecta), **regla conjuntiva global** (Testimonio Satisfactorio / Sobresaliente y perfil Premio Ceneval) y **desglose por las 16 subáreas**.

### Herramientas de estudio activo y examen
- **11 modos de práctica:** práctica por área, repaso corto de Algoritmia (15), sesión rápida (20), banco completo (305), **Repaso inteligente SRS (Leitner)**, Simulacro EGEL (50) y Simulacro Oficial (200).
- **Metacognición y tachado:** descarte visual de opciones (clic derecho / `✕`) y marcador de confianza (`Lo sé` vs `Dudo / Adivino`) para detectar trampas de confianza.
- **Calculadora científica no programable + Borrador (tecla `C`):** funciones científicas (`log2`, `log10`, `ln`, `sqrt`, `x^y`, `fact`, `nCr`, `nPr`), conversor en vivo **Decimal / Binario / Hex / Octal**, calculador **CIDR IPv4** y bloc de notas temporal. Incluye acordeón rápido para **Casio fx-991EX** en `conocimientos/06_reglas_oro_ceneval.md`.
- **Flashcards 100% offline** y **Modo oscuro/claro** con respaldo/importación JSON de progreso.
- **Tutor de 3 pestañas (tecla `E`):**
  1. **Lección:** explicación desde cero y buscador instantáneo en los 305 temas.
  2. **Agente IA (RAG):** chat en streaming con **`llama-server` (llama.cpp)** u **Ollama**, contexto RAG automático, botón **`Explícame desde cero`**, modo socrático sin spoilers, **Modo Feynman** y caché en `localStorage` + SQLite.
  3. **Biblioteca PDF:** búsqueda full-text BM25 (SQLite FTS5) sobre tus guías Markdown y libros PDF locales.

---

## Cobertura del banco de reactivos

| Sección / Área | Clave | Reactivos | Subáreas oficiales cubiertas |
| :--- | :--- | :---: | :--- |
| **1. Algoritmia** | `algoritmia` | **66** | 1.1 Análisis y diseño (17) · 1.2 Estructuras de datos (14) · 1.3 Matemáticas discretas (23) · 1.4 Lógica computacional (12) |
| **2. Software de base** | `base` | **54** | 2.1 Arquitectura y SO (15) · 2.2 Compiladores (16) · 2.3 Redes de computadoras (23) |
| **3. Software de aplicación** | `aplicacion` | **64** | 3.1 Ingeniería de software (16) · 3.2 Lenguajes (10) · 3.3 Bases de datos (27) · 3.4 Seguridad informática (11) |
| **4. Cómputo inteligente** | `inteligente` | **52** | 4.1 Inteligencia artificial (20) · 4.2 Minería de datos (19) · 4.3 Cómputo distribuido (13) |
| **5. Lenguaje y comunicación** | `lenguaje` | **69** | 5.1 Comprensión lectora (30) · 5.2 Redacción indirecta (39) |
| **Total** | — | **305** | **16/16 subáreas** · incluye **31 reactivos de innovación** (`11 choice2`, `10 order`, `10 inline_choice`) |

---

## Inicio rápido

### Opción 1 — Modo 100% estático (sin servidor)
Abre directamente `index.html` en cualquier navegador moderno. Funcionan los 305 reactivos, simulacros, ICNE, flashcards, calculadora, SRS y todas las lecciones locales.

### Opción 2 — Modo completo con SQLite, RAG FTS5 y Tutor IA local

**Requisitos:** Python 3.10+ (solo biblioteca estándar). Opcional: [`llama.cpp`](https://github.com/ggml-org/llama.cpp) (`llama-server`) u [Ollama](https://ollama.com/).

#### Linux / macOS
```bash
./iniciar.sh
```
Por defecto arranca `llama-server` (Vulkan, si está instalado junto al modelo GGUF), inicializa `egel_estudio.db` + índice RAG si no existen y levanta el servidor en **`http://localhost:8000`**. Para usar Ollama en su lugar:
```bash
LLM_BACKEND=ollama ./iniciar.sh
```

#### Windows
Haz doble clic en **`Iniciar EGEL.bat`** o ejecuta en PowerShell:
```powershell
.\iniciar.ps1
```

---

## Tutor IA local (`llama.cpp` + Ollama)

`app_server.py` soporta ambos motores de forma transparente (`LLM_BACKEND=auto|llamacpp|ollama`) traduciendo el streaming SSE de `llama-server` al mismo NDJSON que consume el navegador:

| Motor | Endpoint por defecto | Modelo recomendado (equipos 8–16 GB RAM) |
| :--- | :--- | :--- |
| **`llama-server` (Vulkan / CPU)** | `http://localhost:8080` | `Qwen3-4B-Instruct-2507-Q4_K_M.gguf` (+ draft `Qwen3-0.6B-Q4_K_M.gguf` para *Speculative Decoding*) |
| **Ollama** | `http://localhost:11434` | `qwen3:4b-instruct` o `tutor-egel` (`ollama create tutor-egel -f Modelfile.egel`) |

> **Ejemplo de arranque optimizado con `llama-server` (GPU AMD/Intel Vulkan + Speculative Decoding, 0% pérdida de calidad):**
> ```bash
> llama-server -m ~/.local/share/llama-models/Qwen3-4B-Instruct-2507-Q4_K_M.gguf \
>   --alias Qwen3-4B-Instruct-2507-Q4_K_M --port 8080 -c 2048 -np 1 -ngl 99 -t 6 -fa on --cache-reuse 256 \
>   -md ~/.local/share/llama-models/Qwen3-0.6B-Q4_K_M.gguf -ngld 99 --spec-draft-n-max 8 --spec-draft-p-min 0.75
> ```

---

## Atajos de teclado

| Tecla | Acción |
| :---: | :--- |
| `1` – `5` | Seleccionar opción de respuesta |
| Clic derecho / `✕` | Tachar / descartar una opción |
| `D` | Alternar confianza (`Lo sé` / `Dudo`) |
| `E` | Abrir modal del Tutor (Lección / Agente IA / Biblioteca PDF) |
| `C` | Abrir Calculadora científica, Conversor de bases/CIDR y Borrador |
| `F` / `M` / `←` `→` | *(Simulacro)* Marcar con bandera (`⚑`), abrir Mapa y navegar libremente |
| `Enter` / `Esc` | Confirmar o avanzar / Cerrar modales |

---

## Arquitectura del proyecto

```text
egel-practica/
├── index.html                    # SPA principal (UI, simulacro 200, ICNE, SRS, calculadora, chat RAG)
├── preguntas.js                  # Banco compilado (AREAS, BANCO, BIBLIOTECA_TEMAS, buscador)
├── app_server.py                 # Servidor HTTP local (puerto 8000), API SQLite/RAG y proxy LLM dual
├── init_database.py              # Crea y puebla egel_estudio.db desde preguntas.js
├── index_biblioteca.py           # Indexador full-text SQLite FTS5 (BM25) para conocimientos/ y PDFs
├── harness_eval.py               # Benchmark estratificado por área para evaluar Ollama y llama-server
├── Modelfile.egel                # Definición del modelo tutor-egel para Ollama
├── iniciar.sh                    # Lanzador Linux (DB + RAG + llama-server/Ollama + app_server.py)
├── iniciar.ps1 / Iniciar EGEL.bat# Lanzadores Windows
├── _test.js                      # Suite de pruebas automatizadas de banco, modos y flujo UI
├── AGENTS.md                     # Contratos técnicos e invariantes para agentes de IA
├── conocimientos/                # Guías Markdown por área, reglas de oro CENEVAL y acordeón fx-991EX
├── biblioteca_pdfs/              # Carpeta para PDFs locales (ver biblioteca_pdfs/README.md)
└── scripts/
    ├── bank_algoritmia.py        # 66 reactivos (1.1–1.4)
    ├── bank_base.py              # 54 reactivos (2.1–2.3)
    ├── bank_aplicacion.py        # 64 reactivos (3.1–3.4)
    ├── bank_inteligente.py       # 52 reactivos (4.1–4.3)
    ├── bank_lenguaje.py          # 69 reactivos (5.1–5.2)
    └── build_preguntas_js.py     # Valida contratos, infiere subáreas oficiales y genera preguntas.js
```

---

## API local (`app_server.py`)

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/status` | Estado del servidor, SQLite y backend activo (`llamacpp` u `ollama`) |
| `GET` | `/api/ollama/models` | Modelos disponibles en el backend LLM activo |
| `POST` | `/api/chat` | Proxy streaming NDJSON con inyección automática de contexto RAG (`X-RAG-Sources`) |
| `GET` / `POST` | `/api/cache` | Consulta y guarda respuestas en `cache_inferencia` |
| `POST` | `/api/guardar-sesion` | Persiste sesiones completadas en `sesiones` |
| `GET` / `POST` | `/api/bitacora` (`/resumen`) | Registra y consulta incidencias en `bitacora_errores` |
| `GET` | `/api/biblioteca` | Lista los documentos indexados en FTS5 |
| `GET` | `/api/rag/buscar?q=...` | Búsqueda full-text BM25 offline en guías y PDFs |
| `POST` | `/api/biblioteca/reindexar` | Reescanea y reindexa `conocimientos/` y `biblioteca_pdfs/` |

---

## Mantenimiento y verificación

Si agregas o editas reactivos en `scripts/bank_*.py`:

```bash
# 1. Validar integridad y regenerar preguntas.js
python3 scripts/build_preguntas_js.py

# 2. Regenerar egel_estudio.db e índice RAG FTS5
python3 init_database.py
python3 index_biblioteca.py

# 3. Ejecutar pruebas de UI y conteos (Node.js)
node _test.js

# 4. Evaluar precisión y latencia de tu modelo local
python3 harness_eval.py qwen3:4b-instruct 3 2026
# O contra llama-server:
LLM_BACKEND=llamacpp python3 harness_eval.py Qwen3-4B-Instruct-2507-Q4_K_M.gguf 3 2026
```

---

> **Aviso académico:** Los reactivos y micro-lecciones de este repositorio son **material original de práctica formativa** elaborado a partir de los descriptores públicos de la Guía para el sustentante EGEL Plus COMPU. No reproducen exámenes oficiales ni sustituyen los criterios de evaluación del CENEVAL.
