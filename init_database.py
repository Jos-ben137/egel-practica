# -*- coding: utf-8 -*-
"""
init_database.py - Inicializa y puebla egel_estudio.db
con temas, reactivos, bitácora y tabla de caché de inferencia.
"""
import sqlite3
import json
import os

DB_PATH = 'egel_estudio.db'

# Conectar y crear esquema
conn = sqlite3.connect(DB_PATH)
cursor = conn.cursor()

cursor.executescript("""
CREATE TABLE IF NOT EXISTS temas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    area TEXT NOT NULL,
    tema TEXT UNIQUE NOT NULL,
    concepto TEXT NOT NULL,
    regla TEXT NOT NULL,
    pasos TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS reactivos (
    id TEXT PRIMARY KEY,
    area TEXT NOT NULL,
    tema TEXT NOT NULL,
    texto TEXT,
    q TEXT NOT NULL,
    opts_json TEXT NOT NULL,
    a INTEGER NOT NULL,
    why TEXT NOT NULL,
    FOREIGN KEY(tema) REFERENCES temas(tema)
);

CREATE TABLE IF NOT EXISTS sesiones (
    id TEXT PRIMARY KEY,
    fecha TEXT NOT NULL,
    modo TEXT NOT NULL,
    total INTEGER NOT NULL,
    aciertos INTEGER NOT NULL,
    pct INTEGER NOT NULL,
    duracion INTEGER NOT NULL,
    por_area_json TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS bitacora_errores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    sesion_id TEXT,
    reactivo_id TEXT NOT NULL,
    seleccion INTEGER,
    correcta INTEGER NOT NULL,
    fecha TEXT NOT NULL,
    notas_estudio TEXT,
    FOREIGN KEY(reactivo_id) REFERENCES reactivos(id)
);

CREATE TABLE IF NOT EXISTS cache_inferencia (
    clave TEXT PRIMARY KEY,
    modelo TEXT NOT NULL,
    prompt TEXT NOT NULL,
    respuesta TEXT NOT NULL,
    fecha TEXT NOT NULL,
    tokens_usados INTEGER DEFAULT 0
);
""")

# Cargar preguntas.js
with open('preguntas.js', 'r', encoding='utf-8') as f:
    text = f.read()

import re
banco_match = re.search(r"const BANCO =\s*(\[[\s\S]*?\]);\s*const BIBLIOTECA_TEMAS", text)
bib_match = re.search(r"const BIBLIOTECA_TEMAS =\s*(\[[\s\S]*?\]);\s*// Buscador", text)

banco = json.loads(banco_match.group(1))
biblioteca = json.loads(bib_match.group(1))

# Insertar temas
for t in biblioteca:
    cursor.execute("""
        INSERT OR REPLACE INTO temas (area, tema, concepto, regla, pasos)
        VALUES (?, ?, ?, ?, ?)
    """, (t['area'], t['tema'], t['concepto'], t['regla'], t['pasos']))

# Insertar reactivos
for q in banco:
    opts_str = json.dumps(q['opts'], ensure_ascii=False)
    texto = q.get('texto', None)
    cursor.execute("""
        INSERT OR REPLACE INTO reactivos (id, area, tema, texto, q, opts_json, a, why)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    """, (q['id'], q['area'], q['tema'], texto, q['q'], opts_str, q['a'], q['why']))

# Pre-poblar caché de inferencia con las 194 explicaciones pedagógicas
# para que las consultas estándar sobre reactivos no gasten ni 1 ciclo de GPU!
import datetime
now_iso = datetime.datetime.now().isoformat()

for q in banco:
    clave = f"explicacion_{q['id']}"
    lec = q['leccion']
    tipo = q.get('tipo', 'single')
    if tipo == 'choice2':
        correcta_txt = " y ".join(q['opts'][idx] for idx in q['correctas'])
    elif tipo == 'order':
        correcta_txt = " → ".join(q['opts'][idx] for idx in q['orden_correcto'])
    elif tipo == 'inline_choice':
        correcta_txt = " | ".join(h['opts'][h['a']] for h in q['huecos'])
    else:
        correcta_txt = q['opts'][q['a']]
    respuesta_precalculada = f"**Tema:** {q['tema']}\n\n" \
                            f"**🌱 Concepto:** {lec['concepto']}\n\n" \
                            f"**⚡ Regla de Oro EGEL:** {lec['regla']}\n\n" \
                            f"**🎯 Razonamiento:** {lec['pasos']}\n\n" \
                            f"**Respuesta correcta:** {correcta_txt}. {q['why']}"
    
    cursor.execute("""
        INSERT OR REPLACE INTO cache_inferencia (clave, modelo, prompt, respuesta, fecha, tokens_usados)
        VALUES (?, ?, ?, ?, ?, ?)
    """, (clave, "knowledge_base_cache", f"Explica el reactivo {q['id']}", respuesta_precalculada, now_iso, 0))

conn.commit()

# Estadísticas
cursor.execute("SELECT COUNT(*) FROM temas")
n_temas = cursor.fetchone()[0]
cursor.execute("SELECT COUNT(*) FROM reactivos")
n_reactivos = cursor.fetchone()[0]
cursor.execute("SELECT COUNT(*) FROM cache_inferencia")
n_cache = cursor.fetchone()[0]

print(f"Base de datos {DB_PATH} inicializada exitosamente:")
print(f"  - Temas registrados: {n_temas}")
print(f"  - Reactivos registrados: {n_reactivos}")
print(f"  - Registros de caché de inferencia pre-cargados: {n_cache}")

conn.close()
