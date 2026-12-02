# EGEL Plus COMPU — Plataforma Offline de Evaluación y Estudio

[![License: MIT](https://img.shields.io/badge/License-MIT-374151?style=flat-square)](LICENSE)
[![Python 3.10+](https://img.shields.io/badge/Python-3.10%2B-1f2937?style=flat-square)](#requisitos-e-instalación)
[![Frontend](https://img.shields.io/badge/Frontend-Vanilla%20HTML%2FCSS%2FJS-1f2937?style=flat-square)](#arquitectura)
[![Storage](https://img.shields.io/badge/RAG%20%26%20Storage-SQLite%20FTS5-1f2937?style=flat-square)](#api-local)
[![Inference](https://img.shields.io/badge/Local%20LLM-llama.cpp%20%7C%20Ollama-1f2937?style=flat-square)](#inferencia-local)

Aplicación web **100% offline** para la preparación y evaluación formativa del **Examen General para el Egreso de la Licenciatura en Ciencias Computacionales (EGEL Plus COMPU)** del CENEVAL.

El sistema opera sin dependencias de terceros en tiempo de ejecución ni servicios en la nube. Integra un banco estructurado de **305 reactivos originales** distribuidos en las **16 subáreas oficiales**, un simulador completo de **200 reactivos en dos bloques**, estimación en escala **ICNE (700–1300)** bajo el modelo compensatorio/conjuntivo, repetición espaciada (**Leitner SRS**), herramientas de cálculo permitidas en el examen y un **asistente de estudio local con recuperación aumentada (RAG vía SQLite FTS5)** compatible con `llama.cpp` y Ollama.

---

## Arquitectura

```mermaid
flowchart LR
    UI["Frontend SPA (index.html + preguntas.js)"]
    LS["localStorage (sesiones, SRS, caché)"]
    SRV["Servidor HTTP (app_server.py :8000)"]
    DB["SQLite + FTS5 (egel_estudio.db)"]
    DOCS["conocimientos/*.md + biblioteca_pdfs/*.pdf"]
    LLM["Motor LLM Local (llama-server :8080 / Ollama :11434)"]

    UI <--> LS
    UI <-->|REST / NDJSON Stream| SRV
    SRV <--> DB
    DOCS -->|index_biblioteca.py| DB
    SRV <-->|RAG Context + Streaming| LLM
```

- **Degradación sin servidor:** `index.html` funciona de manera autónoma directamente desde el sistema de archivos utilizando `preguntas.js` y `localStorage`.
- **Modo integrado:** `app_server.py` añade persistencia en SQLite, búsqueda BM25 sobre guías y PDFs locales, caché de inferencia y proxy en streaming hacia `llama-server` u Ollama.

---

## Capacidades técnicas

### Alineación al instrumento EGEL Plus COMPU (Dic 2026)
- **Cobertura curricular completa:** 305 reactivos validados automáticamente con micro-lecciones (`concepto`, `regla`, `pasos`) que cubren las **14 subáreas disciplinares** (≥10 reactivos por subárea) y las **2 áreas transversales de Lenguaje y Comunicación** (30 Comprensión lectora y 39 Redacción indirecta).
- **Formatos de reactivo implementados:**
  - Opción múltiple de tres incisos (cuestionamiento directo, completamiento y relación de elementos).
  - Multirreactivos agrupados por caso o lectura (`grupo_id`) en las áreas disciplinares y de comprensión lectora.
  - **31 reactivos de innovación** en los tres formatos interactivos oficiales: selección múltiple de dos respuestas (`choice2`), ordenamiento secuencial (`order`) y completamiento con listas desplegables en línea (`inline_choice`).
- **Simulación de examen oficial:**
  - **Simulacro Oficial (200 reactivos):** 140 reactivos disciplinares (10 por cada una de las 14 subáreas) en el Bloque 1 y 60 de Lenguaje y Comunicación en el Bloque 2, con temporizador regresivo oficial (9 h).
  - **Simulacro Ponderado (50 reactivos):** muestra proporcional en 2 h 15 m.
  - Navegación no lineal (`Anterior`/`Siguiente`), marcado de reactivos para revisión (`F`), mapa interactivo con filtro de pendientes (`M`) y recuperación de sesión ante recargas.
- **Modelo de calificación estimado (ICNE 700–1300):**
  - Cálculo compensatorio ponderado por sección (`40/140` Algoritmia, `30/140` Software de base, `40/140` Software de aplicación, `30/140` Cómputo inteligente; `30/60` Comprensión lectora + `30/60` Redacción indirecta).
  - Evaluación conjuntiva global (Aún no satisfactorio, Satisfactorio, Sobresaliente y perfil candidato a Premio Ceneval) y desglose granular por las 16 subáreas.

### Instrumentación pedagógica
- **11 modos de evaluación:** práctica por área, repaso acotado de Algoritmia (15), sesión mixta rápida (20), banco completo (305), Repaso Inteligente SRS (20), Simulacro (50) y Simulacro Oficial (200).
- **Repetición espaciada y metacognición:** algoritmo de cajas de Leitner, descarte visual de distractores (clic derecho / `✕`) y registro de confianza (`Lo sé` / `Dudo`) para identificar errores de sobreconfianza.
- **Utilidades integradas:** calculadora científica no programable (`log2`, `log10`, `ln`, `sqrt`, `x^y`, `fact`, `nCr`, `nPr`), conversor numérico (Decimal, Binario, Hexadecimal, Octal), calculador de subredes IPv4 CIDR, borrador de trabajo, tarjetas de repaso (*flashcards*), tema claro/oscuro y exportación/importación JSON.
- **Tutor de estudio con RAG local:** pestañas de lección conceptual, búsqueda full-text BM25 en PDFs y chat en streaming con inyección automática de referencias locales (`X-RAG-Sources`).

---

## Distribución del banco de reactivos

| Área | Clave | Reactivos | Desglose por subárea oficial |
| :--- | :--- | :---: | :--- |
| **1. Algoritmia** | `algoritmia` | 66 | 1.1 Análisis y diseño (17) · 1.2 Estructuras de datos (14) · 1.3 Matemáticas discretas (23) · 1.4 Lógica computacional (12) |
| **2. Software de base** | `base` | 54 | 2.1 Arquitectura y SO (15) · 2.2 Compiladores (16) · 2.3 Redes de computadoras (23) |
| **3. Software de aplicación** | `aplicacion` | 64 | 3.1 Ingeniería de software (16) · 3.2 Lenguajes (10) · 3.3 Bases de datos (27) · 3.4 Seguridad informática (11) |
| **4. Cómputo inteligente** | `inteligente` | 52 | 4.1 Inteligencia artificial (20) · 4.2 Minería de datos (19) · 4.3 Cómputo distribuido (13) |
| **5. Lenguaje y comunicación** | `lenguaje` | 69 | 5.1 Comprensión lectora (30) · 5.2 Redacción indirecta (39) |
| **Total** | — | **305** | **16/16 subáreas** · 31 reactivos de innovación (`11 choice2`, `10 order`, `10 inline_choice`) |

---

## Requisitos e instalación

### Requisitos
- **Python 3.10+** (biblioteca estándar; sin dependencias `pip` obligatorias).
- **Motor LLM local** *(opcional)*: [`llama.cpp`](https://github.com/ggml-org/llama.cpp) (`llama-server`) u [Ollama](https://ollama.com/).
- **Node.js** *(opcional)*: requerido únicamente para ejecutar la suite `_test.js`.

### Ejecución

#### Modo estático (sin servidor)
Abrir `index.html` directamente en cualquier navegador moderno.

#### Modo completo en Linux / macOS
```bash
./iniciar.sh
```
Inicializa `egel_estudio.db` y el índice FTS5 si no existen, inicia `llama-server` (si está disponible) y expone la aplicación en `http://localhost:8000`. Para seleccionar Ollama explícitamente:
```bash
LLM_BACKEND=ollama ./iniciar.sh
```

#### Modo completo en Windows
Ejecutar `Iniciar EGEL.bat` o mediante PowerShell:
```powershell
.\iniciar.ps1
```

---

## Inferencia local

`app_server.py` detecta y enruta automáticamente entre `llama-server` (API compatible con OpenAI en `:8080`) y Ollama (`:11434`) mediante la variable `LLM_BACKEND` (`auto`, `llamacpp`, `ollama`).

### Configuración de referencia para `llama-server` (GPU Vulkan / CPU)
```bash
llama-server -m ~/.local/share/llama-models/Qwen3-4B-Instruct-2507-Q4_K_M.gguf \
  --alias Qwen3-4B-Instruct-2507-Q4_K_M --port 8080 -c 2048 -np 1 -ngl 99 -t 6 -fa on --cache-reuse 256 \
  -md ~/.local/share/llama-models/Qwen3-0.6B-Q4_K_M.gguf -ngld 99 --spec-draft-n-max 8 --spec-draft-p-min 0.75
```

### Configuración de referencia para Ollama
```bash
ollama pull qwen3:4b-instruct
ollama create tutor-egel -f Modelfile.egel
```

---

## Atajos de teclado

| Tecla | Función |
| :---: | :--- |
| `1` – `5` | Seleccionar opción de respuesta |
| Clic derecho / `✕` | Descartar visualmente una opción |
| `D` | Alternar nivel de confianza (`Lo sé` / `Dudo`) |
| `E` | Abrir panel de estudio (Lección / Agente IA / Biblioteca PDF) |
| `C` | Abrir calculadora científica, conversor de bases/CIDR y borrador |
| `F` / `M` / `←` `→` | Marcar reactivo (`⚑`), mostrar mapa de reactivos y navegar *(modo Simulacro)* |
| `Enter` / `Esc` | Confirmar o avanzar / Cerrar ventanas modales |

---

## Estructura del repositorio

```text
egel-practica/
├── index.html                      # Aplicación SPA (interfaz, motor de evaluación, ICNE, SRS, calculadora)
├── preguntas.js                    # Banco compilado y catálogo BIBLIOTECA_TEMAS (archivo generado)
├── app_server.py                   # Servidor HTTP local, endpoints SQLite/RAG y proxy LLM streaming
├── init_database.py                # Inicialización del esquema SQLite y caché base
├── index_biblioteca.py             # Indexación full-text SQLite FTS5 (BM25) para Markdown y PDFs
├── harness_eval.py                 # Harness de evaluación estratificada para modelos locales
├── Modelfile.egel                  # Perfil de sistema para Ollama
├── iniciar.sh                      # Script de arranque para Linux/macOS
├── iniciar.ps1 / Iniciar EGEL.bat  # Scripts de arranque para Windows
├── _test.js                        # Pruebas automatizadas de integridad y flujo de interfaz
├── AGENTS.md                       # Especificación de contratos e invariantes del repositorio
├── LICENSE                         # Licencia MIT
├── conocimientos/                  # Guías de estudio por área y referencia técnica en Markdown
├── biblioteca_pdfs/                # Directorio local para bibliografía PDF (ver biblioteca_pdfs/README.md)
└── scripts/
    ├── bank_algoritmia.py          # Fuente de reactivos: Algoritmia (66)
    ├── bank_base.py                # Fuente de reactivos: Software de base (54)
    ├── bank_aplicacion.py          # Fuente de reactivos: Software de aplicación (64)
    ├── bank_inteligente.py         # Fuente de reactivos: Cómputo inteligente (52)
    ├── bank_lenguaje.py            # Fuente de reactivos: Lenguaje y comunicación (69)
    └── build_preguntas_js.py       # Validador de contratos, asignador de subáreas y compilador
```

---

## API local

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/status` | Estado del servidor, disponibilidad de SQLite y backend LLM activo |
| `GET` | `/api/ollama/models` | Lista de modelos expuestos por el backend activo |
| `POST` | `/api/chat` | Proxy streaming (`application/x-ndjson`) con inyección RAG (`X-RAG-Sources`) |
| `GET` / `POST` | `/api/cache` | Lectura y escritura en `cache_inferencia` |
| `POST` | `/api/guardar-sesion` | Registro de resultados de sesión en `sesiones` |
| `GET` / `POST` | `/api/bitacora` (`/resumen`) | Registro y agregación de incidencias en `bitacora_errores` |
| `GET` | `/api/biblioteca` | Catálogo de documentos indexados en FTS5 |
| `GET` | `/api/rag/buscar?q=...` | Búsqueda BM25 sobre guías Markdown y PDFs locales |
| `POST` | `/api/biblioteca/reindexar` | Reindexación de `conocimientos/` y `biblioteca_pdfs/` |

---

## Compilación, pruebas y evaluación

```bash
# 1. Validar contratos y regenerar preguntas.js tras modificar scripts/bank_*.py
python3 scripts/build_preguntas_js.py

# 2. Reconstruir la base de datos SQLite y el índice RAG FTS5
python3 init_database.py
python3 index_biblioteca.py

# 3. Ejecutar verificación automatizada de banco, modos y flujo UI
node _test.js

# 4. Evaluar desempeño y latencia de un modelo local (semilla reproducible)
python3 harness_eval.py qwen3:4b-instruct 3 2026
LLM_BACKEND=llamacpp python3 harness_eval.py Qwen3-4B-Instruct-2507-Q4_K_M.gguf 3 2026
```

---

## Aviso académico y licencia

Los reactivos y micro-lecciones incluidos en este repositorio constituyen **material original de estudio formativo** elaborado con base en los descriptores públicos de la Guía para el sustentante EGEL Plus COMPU. No reproducen instrumentos oficiales ni representan calificaciones válidas ante el CENEVAL.

Distribuido bajo licencia [MIT](LICENSE).
