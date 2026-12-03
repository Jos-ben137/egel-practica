# Biblioteca PDF Local (RAG Offline)

Esta carpeta permite indexar libros técnicos y guías en PDF dentro de la base de datos SQLite FTS5 (`egel_estudio.db`) para consultarlos desde la pestaña **Biblioteca PDF** y enriquecer automáticamente las respuestas del **Agente IA (RAG)** 100% offline.

> **Nota:** Los archivos `.pdf` de esta carpeta están listados en `.gitignore` para mantener el repositorio ligero y respetar derechos de distribución de terceros.

## Cómo usar tu propia biblioteca PDF

1. Coloca tus archivos `.pdf` en esta carpeta. Opcionalmente usa prefijos numéricos para asociarlos a un área específica del examen:
   - `01_algoritmia_*.pdf` — Algoritmia, estructuras de datos y matemáticas discretas
   - `02_base_*.pdf` — Arquitectura, sistemas operativos, compiladores y redes
   - `03_aplicacion_*.pdf` — Ingeniería de software, lenguajes, bases de datos y seguridad
   - `04_inteligente_*.pdf` — Inteligencia artificial, minería de datos y cómputo distribuido
   - `05_lenguaje_*.pdf` — Comprensión lectora y redacción indirecta
2. Descarga la **Guía oficial para el sustentante EGEL Plus COMPU** desde el [catálogo de Ceneval](https://ceneval.edu.mx/examenes-egreso-egel/) y colócala en esta carpeta si deseas consultarla con la aplicación. Los PDF de la raíz quedan fuera del catálogo del tutor.
3. Ejecuta el indexador (o pulsa **Reindexar PDFs** dentro de la aplicación):
   ```bash
   python3 index_biblioteca.py
   ```

## Bibliografía abierta recomendada

- **Algoritmia:** *Algorithms* (Jeff Erickson), *Discrete Mathematics: An Open Introduction* (Oscar Levin), *Open Data Structures* (Pat Morin)
- **Software de base:** *An Introduction to Computer Networks* (Peter Dordal), *Think OS* (Allen Downey)
- **Software de aplicación:** *Bases de Datos* (Mercedes Marqués, UJI), *Database Design* (Adrienne Watt & Nelson Eng)
- **Cómputo inteligente:** *Think Stats 2* (Allen Downey), *Understanding Machine Learning* (Shalev-Shwartz & Ben-David)
