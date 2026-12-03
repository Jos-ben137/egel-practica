# -*- coding: utf-8 -*-
"""
harness_eval.py - Test & Evaluation Harness para Modelos LLM Locales
Evalúa el desempeño de modelos de Ollama frente al banco EGEL Plus COMPU
y genera un reporte de evaluación en Markdown.
"""
import os
import urllib.request
import urllib.error
import json
import time
import sys
import re
import random
from pathlib import Path

OLLAMA_URL = os.environ.get("OLLAMA_URL", "http://localhost:11434").rstrip("/")
LLAMACPP_URL = os.environ.get("LLAMACPP_URL", "http://localhost:8080").rstrip("/")
LLM_BACKEND = os.environ.get("LLM_BACKEND", "auto").strip().lower()
DEFAULT_MODEL = "qwen3:4b-instruct"
PROJECT_DIR = Path(__file__).resolve().parent

def extraer_opcion(respuesta):
    """Lee la opción declarada; no confunde números de la justificación."""
    try:
        data = json.loads(respuesta)
        opcion = data.get("opcion_elegida") if isinstance(data, dict) else None
        if type(opcion) is int and opcion in (1, 2, 3):
            return opcion - 1
    except (json.JSONDecodeError, TypeError):
        pass
    match = re.search(r"\"?opcion_elegida\"?\s*[:=]\s*[\"']?([1-3])\b", respuesta, re.IGNORECASE)
    return int(match.group(1)) - 1 if match else -1

def resolver_backend(model_name):
    if LLM_BACKEND in ("ollama", "llamacpp"):
        return LLM_BACKEND
    if model_name.lower().endswith(".gguf") or model_name.lower() == "llamacpp":
        return "llamacpp"
    return "ollama"

def consultar_llm(prompt, model=DEFAULT_MODEL, system="", backend="ollama"):
    if backend == "llamacpp":
        messages = []
        if system:
            messages.append({"role": "system", "content": system})
        messages.append({"role": "user", "content": prompt})
        payload = {
            "model": model,
            "messages": messages,
            "stream": False,
            "temperature": 0.1,
            "top_p": 0.9,
            "max_tokens": 512,
        }
        data = json.dumps(payload).encode('utf-8')
        req = urllib.request.Request(f"{LLAMACPP_URL}/v1/chat/completions", data=data, headers={'Content-Type': 'application/json'})
        with urllib.request.urlopen(req, timeout=90) as resp:
            res = json.loads(resp.read().decode('utf-8'))
            choices = res.get('choices') or []
            return choices[0].get('message', {}).get('content', '') if choices else ''

    payload = {
        "model": model,
        "prompt": prompt,
        "system": system,
        "stream": False,
        "think": False,
        "options": {
            "temperature": 0.1,
            "top_p": 0.9
        }
    }
    data = json.dumps(payload).encode('utf-8')
    req = urllib.request.Request(f"{OLLAMA_URL}/api/generate", data=data, headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(req, timeout=90) as resp:
        res = json.loads(resp.read().decode('utf-8'))
        return res.get('response', '')

def preparar_muestra(banco, limite_por_area, semilla):
    por_area = {}
    for q in banco:
        if q.get('tipo', 'single') == 'single':
            por_area.setdefault(q['area'], []).append(q)

    # Mantener la selección reproducible aunque se modifique la presentación.
    muestreo = random.Random(semilla)
    orden = random.Random(f"opciones:{semilla}")
    muestra = []
    for qs in por_area.values():
        elegidas = muestreo.sample(qs, min(limite_por_area, len(qs)))
        muestra.extend(elegidas)

    ciclo = orden.sample(range(3), 3)
    posiciones = [ciclo[i % 3] for i in range(len(muestra))]
    orden.shuffle(posiciones)
    preparadas = []
    for q, posicion in zip(muestra, posiciones):
        opciones = [opcion for i, opcion in enumerate(q["opts"]) if i != q["a"]]
        orden.shuffle(opciones)
        opciones.insert(posicion, q["opts"][q["a"]])
        preparadas.append({**q, "opts": opciones, "a": posicion})
    return preparadas


def evaluar_modelo(model_name=DEFAULT_MODEL, limite_por_area=3, semilla=2026):
    backend = resolver_backend(model_name)
    print(f"\n===========================================================")
    print(f"🧪 INICIANDO EVALUATION HARNESS: Modelo '{model_name}' [{backend}]")
    print(f"===========================================================")

    # Cargar banco
    with open(PROJECT_DIR / 'preguntas.js', 'r', encoding='utf-8') as f:
        text = f.read()

    banco_match = re.search(r"const BANCO =\s*(\[[\s\S]*?\]);\s*const BIBLIOTECA_TEMAS", text)
    banco = json.loads(banco_match.group(1))

    muestra = preparar_muestra(banco, limite_por_area, semilla)

    print(f"Total reactivos a evaluar en este benchmark: {len(muestra)} ({limite_por_area} por área)\n")

    system_prompt = (
        "Eres un estudiante de Ciencias Computacionales resolviendo el examen CENEVAL EGEL Plus COMPU. "
        "Analiza el problema y responde estrictamente con un objeto JSON en este formato:\n"
        '{"opcion_elegida": 1, "justificacion": "breve explicación"}\n'
        "Donde opcion_elegida debe ser 1, 2 o 3."
    )

    resultados = []
    aciertos_por_area = {}
    total_por_area = {}

    inicio_t = time.time()

    for idx, item in enumerate(muestra):
        area = item['area']
        opts_formatted = "\n".join([f"{i+1}) {opt}" for i, opt in enumerate(item['opts'])])
        prompt = f"Reactivo ({item['tema']}):\n{item.get('texto', '')}\n{item['q']}\n\nOpciones:\n{opts_formatted}\n\nResponde solo en JSON."

        print(f"[{idx+1}/{len(muestra)}] Evaluando {item['id']} ({area}): {item['tema'][:35]}...", end="", flush=True)

        try:
            t0 = time.time()
            resp = consultar_llm(prompt, model=model_name, system=system_prompt, backend=backend)
            dur = time.time() - t0

            # Extraer número de opción elegida
            eleccion = extraer_opcion(resp)
            correcta = item['a']
            es_correcta = (eleccion == correcta)

            total_por_area[area] = total_por_area.get(area, 0) + 1
            if es_correcta:
                aciertos_por_area[area] = aciertos_por_area.get(area, 0) + 1
                print(f" ✔️ Correcto ({dur:.1f}s)")
            else:
                print(f" ❌ Falló (Eligió {eleccion+1}, era {correcta+1}) ({dur:.1f}s)")

            resultados.append({
                "id": item['id'],
                "area": area,
                "tema": item['tema'],
                "correcta": correcta + 1,
                "eleccion": eleccion + 1,
                "acierto": es_correcta,
                "duracion_seg": round(dur, 2)
            })

        except Exception as e:
            print(f" ⚠️ Error: {e}")
            resultados.append({
                "id": item['id'],
                "area": area,
                "tema": item['tema'],
                "error": str(e)
            })

    total_tiempo = time.time() - inicio_t
    total_aciertos = sum(aciertos_por_area.values())
    evaluables = sum(1 for r in resultados if 'error' not in r)
    pct_global = round(total_aciertos / evaluables * 100, 1) if evaluables else 0

    # Generar reporte Markdown
    reporte_md = f"""# 📊 Reporte de Evaluación: Harness EGEL Plus COMPU
* **Modelo evaluado:** `{model_name}`
* **Fecha:** {time.strftime('%Y-%m-%d %H:%M:%S')}
* **Reactivos intentados:** {len(muestra)}
* **Respuestas recibidas:** {evaluables}
* **Respuestas sin opción reconocida:** {sum(r.get("eleccion") == 0 for r in resultados)} (cuentan como errores)
* **Cobertura:** muestra de opción única estratificada por área de práctica. La posición del acierto se balancea entre las tres opciones.
* **Semilla de muestreo:** {semilla}
* **Tiempo total invertido:** {round(total_tiempo, 1)} segundos ({round(total_tiempo/len(muestra), 2)} seg/reactivo)
* **Precisión global:** **{pct_global}%** ({total_aciertos}/{evaluables} respuestas recibidas)

---

## 📈 Desglose por Área del Examen

| Área | Respuestas recibidas | Aciertos | % Precisión |
| :--- | :---: | :---: | :---: |
"""
    for area, tot in total_por_area.items():
        ac = aciertos_por_area.get(area, 0)
        p = round(ac / tot * 100, 1) if tot else 0
        reporte_md += f"| **{area.capitalize()}** | {tot} | {ac} | {p}% |\n"

    reporte_md += """
---

## 📋 Detalle Reactivo por Reactivo

| ID | Área | Tema | Respuesta Modelo | Correcta | Resultado | Tiempo |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: |
"""
    for r in resultados:
        if 'error' in r:
            reporte_md += f"| {r['id']} | {r['area']} | {r['tema']} | Error | - | ⚠️ Error | - |\n"
        else:
            ico = "✔️" if r['acierto'] else "❌"
            reporte_md += f"| {r['id']} | {r['area']} | {r['tema']} | Opción {r['eleccion']} | Opción {r['correcta']} | {ico} | {r['duracion_seg']}s |\n"

    with open(PROJECT_DIR / 'reporte_evaluacion_harness.md', 'w', encoding='utf-8') as f:
        f.write(reporte_md)

    print(f"\nBenchmark completado! Precisión global: {pct_global}%")
    print(f"Reporte generado en: reporte_evaluacion_harness.md\n")

if __name__ == "__main__":
    modelo = sys.argv[1] if len(sys.argv) > 1 else DEFAULT_MODEL
    limite = int(sys.argv[2]) if len(sys.argv) > 2 else 3
    semilla = int(sys.argv[3]) if len(sys.argv) > 3 else 2026
    if limite < 1:
        raise SystemExit("El límite por área debe ser al menos 1.")
    evaluar_modelo(modelo, limite, semilla)
