# EGEL Plus COMPU — Plataforma Offline de Evaluación y Estudio

[![License: MIT](https://img.shields.io/badge/License-MIT-374151?style=flat-square)](LICENSE)
[![Python 3.10+](https://img.shields.io/badge/Python-3.10%2B-1f2937?style=flat-square)](#requisitos-e-instalación)
[![Frontend](https://img.shields.io/badge/Frontend-Vanilla%20HTML%2FCSS%2FJS-1f2937?style=flat-square)](#arquitectura)
[![Storage](https://img.shields.io/badge/RAG%20%26%20Storage-SQLite%20FTS5-1f2937?style=flat-square)](#api-local)
[![Inference](https://img.shields.io/badge/Local%20LLM-llama.cpp%20%7C%20Ollama-1f2937?style=flat-square)](#inferencia-local)

Aplicación web **100% offline** para la preparación y evaluación formativa del **Examen General para el Egreso de la Licenciatura en Ciencias Computacionales (EGEL Plus COMPU)** del CENEVAL.

El banco contiene **307 ejercicios de práctica** con explicaciones y repaso espaciado. Puedes concentrarte en las 14 subáreas de Computación (EGEL+D-COMPU) o añadir las dos áreas transversales de Lenguaje y Comunicación que integran el EGEL Plus COMPU. El tutor opcional consulta las guías locales mediante SQLite FTS5 y admite llama.cpp u Ollama.

En el [modo multiusuario opcional](hosting/README.md), cada estudiante puede recuperar su avance desde otros dispositivos.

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

### Estructura y resultados

- **Disciplinar (140 ejercicios).** Diez por cada una de las 14 subáreas. El temporizador de práctica es de siete horas, equivalentes al tiempo disciplinar de las dos sesiones del examen completo.
- **Completo (200 ejercicios).** Añade 30 de comprensión lectora y 30 de redacción indirecta. La aplicación usa un reloj de nueve horas. En la aplicación nacional que describe la guía, la primera sesión dedica 4 h 30 min a Computación. Después del receso, la segunda dedica 2 h 30 min a Computación y 2 h a Lenguaje. [Guía del sustentante, pp. 10–11 y 48](https://www.uv.mx/escolar/egelnacional-2026-III/pdf/pe/GUIA-EGEL-COMPU.pdf#page=48)
- **Breve (50 ejercicios).** Combina 35 disciplinares y 15 transversales en 2 h 15 min.
- **Resultados de práctica.** La aplicación muestra aciertos, porcentajes y desglose por área. El Índice Ceneval se obtiene a partir del instrumento oficial y sus puntos de corte. [Sistema de interpretación de Ceneval](https://www.uv.mx/escolar/egelnacional-2026-III/pdf/pe/GUIA-EGEL-COMPU.pdf#page=49)
- **Formatos.** Además de preguntas de opción única y casos compartidos, hay 11 ejercicios de dos respuestas, 10 de ordenamiento y 10 con listas desplegables. En los simulacros se pueden marcar preguntas, consultar pendientes y revisar las respuestas antes de entregar.

### Cómo hacer un examen

Pulsa **Iniciar examen** para empezar con 50 preguntas o elige 140 o 200 en la portada. Cada respuesta completa te lleva a la siguiente pregunta. En los ejercicios de ordenamiento, confirma la secuencia cuando esté lista. Puedes pulsar **Atrás** para cambiar una respuesta o **Inicio** para pausar y retomar después con las mismas opciones en el mismo orden.

**Revisar y entregar** muestra cuántas preguntas faltan y cuáles marcaste. Puedes resolver las pendientes, abrir el mapa o entregar. El reloj entrega automáticamente al agotarse. Las omisiones cuentan como errores en el porcentaje del simulacro y quedan fuera del registro de confianza. En la práctica con explicaciones, **Atrás** permite consultar una respuesta ya calificada sin contabilizar un segundo intento.

### Instrumentación pedagógica

- **12 modos.** Cinco prácticas por área, repaso corto de Algoritmia, sesión mixta rápida, banco completo, repaso espaciado y tres simulacros.
- **Repetición espaciada y metacognición:** algoritmo de cajas de Leitner, descarte visual de distractores (clic derecho / `✕`) y registro de confianza (`Lo sé` / `Dudo`) para identificar errores de sobreconfianza.
- **Utilidades integradas:** calculadora científica no programable (`log2`, `log10`, `ln`, `sqrt`, `x^y`, `fact`, `nCr`, `nPr`), conversor numérico (Decimal, Binario, Hexadecimal, Octal), calculador de subredes IPv4 CIDR, borrador de trabajo, tarjetas de repaso (*flashcards*), tema claro/oscuro y exportación/importación JSON.
- **Tutor de estudio con RAG local:** pestañas de lección conceptual, búsqueda full-text BM25 en PDFs y chat en streaming con inyección automática de referencias locales (`X-RAG-Sources`).

---

## Distribución del banco de reactivos

| Área | Clave | Ejercicios | Distribución del banco |
| :--- | :--- | ---: | :--- |
| Algoritmia | `algoritmia` | 66 | Análisis y diseño 23 · Estructuras de datos 17 · Matemáticas discretas 15 · Lógica computacional 11 |
| Software de base | `base` | 54 | Arquitectura y SO 25 · Compiladores 14 · Redes 15 |
| Software de aplicación | `aplicacion` | 65 | Ingeniería de software 17 · Lenguajes 11 · Bases de datos 27 · Seguridad 10 |
| Cómputo inteligente | `inteligente` | 53 | Inteligencia artificial 22 · Minería de datos 21 · Cómputo distribuido 10 |
| Lenguaje y comunicación | `lenguaje` | 69 | Comprensión lectora 32 · Redacción indirecta 37 |
| **Total** | | **307** | **238 disciplinares y 69 transversales** |

La muestra revisada, las correcciones y los límites para interpretar tus aciertos se detallan en la [revisión académica del banco](docs/revision-academica.md).

La biblioteca del tutor contiene las notas del proyecto en `conocimientos/` y los PDF que el usuario añada a `biblioteca_pdfs/`. Para incorporar una guía descargada legalmente, colócala en esa carpeta y ejecuta `python3 index_biblioteca.py`. Los planes de estudio personales en la raíz quedan fuera de la búsqueda.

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
├── index.html                      # Aplicación SPA (interfaz, resultados de práctica, SRS, calculadora)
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
    ├── bank_aplicacion.py          # Fuente de reactivos: Software de aplicación (65)
    ├── bank_inteligente.py         # Fuente de reactivos: Cómputo inteligente (53)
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

El banco es material de práctica independiente. Para el temario, las modalidades y los materiales permitidos, consulta la guía de Ceneval correspondiente a tu aplicación. [Guías por periodo](https://ceneval.edu.mx/examenes-egreso-egel/)

Distribuido bajo licencia [MIT](LICENSE).
