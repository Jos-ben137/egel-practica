# -*- coding: utf-8 -*-
"""
index_biblioteca.py - Indexador offline de guías Markdown y PDFs para RAG local (SQLite FTS5).
Indexa:
  1. conocimientos/*.md (guías de estudio EGEL en español)
  2. PDFs oficiales en la raíz (Guía CENEVAL, Plan de estudio)
  3. Todos los PDFs en biblioteca_pdfs/ (libros abiertos y apuntes)

Sin dependencias externas de Python: usa únicamente stdlib + pdftotext/pdfinfo (poppler-utils).
"""
import datetime
import os
import re
import sqlite3
import subprocess
from pathlib import Path

PROJECT_DIR = Path(__file__).resolve().parent
DB_PATH = PROJECT_DIR / "egel_estudio.db"
CONOCIMIENTOS_DIR = PROJECT_DIR / "conocimientos"
BIBLIOTECA_DIR = PROJECT_DIR / "biblioteca_pdfs"

STOPWORDS = {
    "el", "la", "los", "las", "un", "una", "unos", "unas", "de", "del", "al",
    "a", "en", "y", "o", "u", "que", "es", "son", "ser", "esta", "estan",
    "por", "para", "con", "sin", "sobre", "entre", "como", "cuando", "donde",
    "cual", "cuales", "quien", "quienes", "me", "te", "se", "nos", "le", "les",
    "lo", "su", "sus", "mi", "mis", "tu", "tus", "mas", "muy", "ya", "no", "si",
    "hay", "puede", "pueden", "explica", "explicame", "dame", "dime", "ayuda",
    "ejemplo", "ejemplos", "pregunta", "reactivo", "opcion", "opciones", "respuesta",
    "the", "and", "for", "with", "that", "this", "from", "what", "how", "why",
    "are", "was", "were", "have", "has", "can", "into", "about", "does", "use",
}

AREA_PREFIXES = {
    "01_": "algoritmia",
    "02_": "base",
    "03_": "aplicacion",
    "04_": "inteligente",
    "05_": "lenguaje",
    "06_": "general",
    "07_": "general",
}


def detectar_area(nombre_archivo):
    low = nombre_archivo.lower()
    for pref, area in AREA_PREFIXES.items():
        if low.startswith(pref):
            return area
    if any(k in low for k in ("algoritm", "data_struct", "discret", "estructur")):
        return "algoritmia"
    if any(k in low for k in ("base", "os", "network", "red", "compil", "arquitect", "operativ")):
        return "base"
    if any(k in low for k in ("aplicacion", "database", "sql", "datos", "software", "owasp", "seguridad", "python")):
        return "aplicacion"
    if any(k in low for k in ("inteligente", "mining", "machine", "ml", "distrib", "ia")):
        return "inteligente"
    if any(k in low for k in ("lenguaje", "ortograf", "gramat", "redacc", "lect")):
        return "lenguaje"
    return "general"


def limpiar_titulo(path_obj):
    stem = path_obj.stem
    if path_obj.suffix.lower() == ".md":
        stem = re.sub(r"^\d{2}_", "", stem)
    else:
        stem = re.sub(r"^\d{2}_(algoritmia|base|aplicacion|inteligente|lenguaje)_?", "", stem, flags=re.I)
    stem = stem.replace("_", " ").strip()
    return stem or path_obj.name


def pdf_info_paginas(pdf_path):
    try:
        res = subprocess.run(["pdfinfo", str(pdf_path)], capture_output=True, text=True, timeout=15)
        for line in res.stdout.splitlines():
            if line.startswith("Pages:"):
                return int(line.split(":", 1)[1].strip())
    except Exception:
        pass
    return 0


def extraer_chunks_md(md_path):
    text = md_path.read_text(encoding="utf-8", errors="ignore")
    chunks = []
    seccion = md_path.stem
    buf = []
    buf_len = 0

    def flush():
        nonlocal buf, buf_len
        body = "\n".join(buf).strip()
        if len(body) >= 40:
            chunks.append((f"Sección: {seccion}", body))
        buf = []
        buf_len = 0

    for line in text.splitlines():
        m = re.match(r"^\s{0,3}#{1,3}\s+(.+)$", line)
        if m:
            flush()
            seccion = m.group(1).strip()
            buf.append(line)
            buf_len = len(line)
            continue
        buf.append(line)
        buf_len += len(line) + 1
        if buf_len >= 1100 and not line.strip():
            flush()
    flush()
    return chunks


def extraer_chunks_pdf(pdf_path, max_chunk_chars=1100):
    try:
        res = subprocess.run(
            ["pdftotext", "-enc", "UTF-8", str(pdf_path), "-"],
            capture_output=True,
            text=True,
            timeout=90,
        )
        if res.returncode != 0:
            return []
    except Exception:
        return []

    raw_pages = res.stdout.split("\x0c")
    chunks = []
    for page_num, page_text in enumerate(raw_pages, start=1):
        # Limpiar espacios y saltos de línea excesivos
        cleaned = re.sub(r"[ \t]+", " ", page_text)
        cleaned = re.sub(r"\n{3,}", "\n\n", cleaned).strip()
        if len(cleaned) < 90:
            continue

        # Dividir la página en bloques manejables (~1100 chars)
        if len(cleaned) <= max_chunk_chars:
            chunks.append((f"Pág. {page_num}", cleaned))
        else:
            start = 0
            while start < len(cleaned):
                end = min(len(cleaned), start + max_chunk_chars)
                if end < len(cleaned):
                    cut = cleaned.rfind("\n", start + 600, end)
                    if cut == -1:
                        cut = cleaned.rfind(" ", start + 600, end)
                    if cut > start:
                        end = cut
                frag = cleaned[start:end].strip()
                if len(frag) >= 80:
                    chunks.append((f"Pág. {page_num}", frag))
                if end >= len(cleaned):
                    break
                start = max(end - 120, start + 400)
    return chunks


def asegurar_tablas(conn):
    cur = conn.cursor()
    cur.execute("""
        CREATE TABLE IF NOT EXISTS biblioteca_docs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            ruta TEXT UNIQUE,
            titulo TEXT,
            area TEXT,
            tipo TEXT,
            paginas INTEGER,
            tamano_kb INTEGER,
            fragmentos INTEGER,
            fuente TEXT,
            fecha_indexado TEXT
        )
    """)
    cur.execute("""
        CREATE VIRTUAL TABLE IF NOT EXISTS rag_chunks USING fts5(
            doc_ruta UNINDEXED,
            doc_titulo,
            area UNINDEXED,
            ubicacion UNINDEXED,
            contenido,
            prioridad UNINDEXED,
            tokenize='unicode61 remove_diacritics 2'
        )
    """)
    conn.commit()


def recolectar_documentos():
    docs = []
    if CONOCIMIENTOS_DIR.exists():
        for p in sorted(CONOCIMIENTOS_DIR.glob("*.md")):
            docs.append({
                "path": p,
                "rel": p.relative_to(PROJECT_DIR).as_posix(),
                "titulo": limpiar_titulo(p),
                "area": detectar_area(p.name),
                "tipo": "md",
                "prioridad": 3,
                "fuente": "Guía local EGEL",
            })

    for p in sorted(PROJECT_DIR.glob("*.pdf")):
        docs.append({
            "path": p,
            "rel": p.relative_to(PROJECT_DIR).as_posix(),
            "titulo": limpiar_titulo(p),
            "area": "general",
            "tipo": "pdf_oficial",
            "prioridad": 2,
            "fuente": "Documento oficial / Plan EGEL",
        })

    if BIBLIOTECA_DIR.exists():
        for p in sorted(BIBLIOTECA_DIR.glob("*.pdf")):
            docs.append({
                "path": p,
                "rel": p.relative_to(PROJECT_DIR).as_posix(),
                "titulo": limpiar_titulo(p),
                "area": detectar_area(p.name),
                "tipo": "pdf",
                "prioridad": 1,
                "fuente": "Biblioteca abierta (PDF)",
            })
    return docs


def reindexar_biblioteca(db_path=DB_PATH, verbose=True):
    conn = sqlite3.connect(str(db_path))
    cur = conn.cursor()
    cur.execute("DROP TABLE IF EXISTS rag_chunks")
    cur.execute("DROP TABLE IF EXISTS biblioteca_docs")
    asegurar_tablas(conn)

    docs = recolectar_documentos()
    now_iso = datetime.datetime.now().isoformat()
    total_chunks = 0
    resumen = []

    for d in docs:
        p = d["path"]
        tam_kb = max(1, p.stat().st_size // 1024)
        if d["tipo"] == "md":
            chunks = extraer_chunks_md(p)
            paginas = 0
        else:
            paginas = pdf_info_paginas(p)
            chunks = extraer_chunks_pdf(p)

        cur.execute("""
            INSERT OR REPLACE INTO biblioteca_docs
            (ruta, titulo, area, tipo, paginas, tamano_kb, fragmentos, fuente, fecha_indexado)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (d["rel"], d["titulo"], d["area"], d["tipo"], paginas, tam_kb, len(chunks), d["fuente"], now_iso))

        if chunks:
            cur.executemany(
                "INSERT INTO rag_chunks (doc_ruta, doc_titulo, area, ubicacion, contenido, prioridad) VALUES (?, ?, ?, ?, ?, ?)",
                [(d["rel"], d["titulo"], d["area"], ubic, body, d["prioridad"]) for ubic, body in chunks],
            )
        total_chunks += len(chunks)
        info = {
            "ruta": d["rel"],
            "titulo": d["titulo"],
            "area": d["area"],
            "tipo": d["tipo"],
            "paginas": paginas,
            "tamano_kb": tam_kb,
            "fragmentos": len(chunks),
        }
        resumen.append(info)
        if verbose:
            print(f"  [{d['area']:11s}] {d['titulo']} -> {len(chunks)} fragmentos ({tam_kb} KB)")

    conn.commit()
    conn.close()
    if verbose:
        print(f"Total indexado: {len(resumen)} documentos, {total_chunks} fragmentos.")
    return {"documentos": len(resumen), "fragmentos": total_chunks, "lista": resumen}


def construir_consulta_fts(texto):
    tokens = re.findall(r"[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]{2,}", texto.lower())
    limpios = []
    vistos = set()
    for t in tokens:
        if t in STOPWORDS or t in vistos:
            continue
        vistos.add(t)
        limpios.append(f'"{t}"')
        if len(limpios) >= 10:
            break
    return " OR ".join(limpios)


def buscar_rag(query, area=None, limite=5, db_path=DB_PATH):
    fts_q = construir_consulta_fts(query)
    if not fts_q or not Path(db_path).exists():
        return []

    conn = sqlite3.connect(str(db_path))
    cur = conn.cursor()
    try:
        # Verificar si la tabla existe
        cur.execute("SELECT name FROM sqlite_master WHERE type='table' AND name='rag_chunks'")
        if not cur.fetchone():
            conn.close()
            return []

        # BM25 devuelve valores negativos (más negativo = más relevante).
        # Damos un ligero impulso a guías EGEL en español (prioridad) y coincidencia de área.
        sql = """
            SELECT doc_ruta, doc_titulo, area, ubicacion,
                   substr(contenido, 1, 750) AS extracto,
                   prioridad,
                   bm25(rag_chunks, 2.0, 1.0) - (prioridad * 1.6) - (CASE WHEN ? != '' AND area = ? THEN 2.0 ELSE 0 END) AS score
            FROM rag_chunks
            WHERE rag_chunks MATCH ?
            ORDER BY score ASC
            LIMIT ?
        """
        area_val = (area or "").strip().lower()
        cur.execute(sql, (area_val, area_val, fts_q, limite * 3))
        rows = cur.fetchall()
    except Exception:
        rows = []
    finally:
        conn.close()

    # Evitar devolver múltiples fragmentos idénticos del mismo documento si hay variedad
    resultados = []
    conteo_doc = {}
    for ruta, titulo, a, ubic, extracto, prio, score in rows:
        if conteo_doc.get(ruta, 0) >= 2:
            continue
        conteo_doc[ruta] = conteo_doc.get(ruta, 0) + 1
        resultados.append({
            "ruta": ruta,
            "titulo": titulo,
            "area": a,
            "ubicacion": ubic,
            "extracto": extracto.strip(),
            "prioridad": prio,
        })
        if len(resultados) >= limite:
            break
    return resultados


def listar_biblioteca(db_path=DB_PATH):
    if not Path(db_path).exists():
        return []
    conn = sqlite3.connect(str(db_path))
    cur = conn.cursor()
    try:
        cur.execute("SELECT name FROM sqlite_master WHERE type='table' AND name='biblioteca_docs'")
        if not cur.fetchone():
            conn.close()
            return []
        cur.execute("""
            SELECT ruta, titulo, area, tipo, paginas, tamano_kb, fragmentos, fuente
            FROM biblioteca_docs
            ORDER BY
                CASE tipo WHEN 'pdf_oficial' THEN 0 WHEN 'md' THEN 1 ELSE 2 END,
                area, titulo
        """)
        rows = [
            {
                "ruta": r[0],
                "titulo": r[1],
                "area": r[2],
                "tipo": r[3],
                "paginas": r[4],
                "tamano_kb": r[5],
                "fragmentos": r[6],
                "fuente": r[7],
            }
            for r in cur.fetchall()
        ]
    except Exception:
        rows = []
    finally:
        conn.close()
    return rows


if __name__ == "__main__":
    print("Indexando biblioteca local EGEL Plus COMPU...")
    reindexar_biblioteca(verbose=True)
