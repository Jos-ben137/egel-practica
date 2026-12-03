# -*- coding: utf-8 -*-
"""
Assembles and generates the final preguntas.js
"""
import json
import re
from bank_algoritmia import ALGORITMIA_QS
from bank_base import BASE_QS
from bank_aplicacion import APLICACION_QS
from bank_inteligente import INTELIGENTE_QS
from bank_lenguaje import LENGUAJE_QS

all_questions = ALGORITMIA_QS + BASE_QS + APLICACION_QS + INTELIGENTE_QS + LENGUAJE_QS

print(f"Total reactivos combinados: {len(all_questions)}")

# Clasificación oficial en las 14 subáreas disciplinares + 2 áreas de Lenguaje (Guía EGEL Plus COMPU Dic 2026)
def inferir_subarea(q):
    if q.get('subarea'):
        return q['subarea']
    area = q['area']
    txt = f"{q.get('tema', '')} {q.get('q', '')}".lower()
    if area == 'algoritmia':
        if any(k in txt for k in ['boole', 'compuerta', 'lógica', 'logica', 'modus', 'morgan', 'tautolog', 'cuantificador', 'predicado', 'implicación', 'implicacion', 'fnc', 'deducción', 'deduccion', 'inferencia']):
            return '1.4 Lógica computacional'
        if any(k in txt for k in ['binario', 'hexadecimal', 'conjunto', 'permuta', 'combina', 'conteo', 'inducción', 'induccion', 'matriz', 'matrices', 'petri', 'función', 'funcion', 'inyectiv', 'equivalencia', 'grado']):
            return '1.3 Matemáticas discretas'
        if any(k in txt for k in ['pila', 'cola', 'lista', 'arreglo', 'árbol', 'arbol', 'avl', 'heap', 'montículo', 'monticulo', 'hash', 'grafo', 'adyacencia', 'postfija']):
            return '1.2 Estructuras de datos'
        return '1.1 Análisis y diseño de algoritmos'
    if area == 'base':
        if any(k in txt for k in ['compilador', 'sintáctic', 'sintactic', 'léxic', 'lexic', 'semántic', 'semantic', 'gramática', 'gramatica', 'autómata', 'automata', 'chomsky', 'turing', 'kleene', 'símbolos', 'simbolos', 'll vs lr']) or re.search(r'\btac\b', txt):
            return '2.2 Compiladores'
        if any(k in txt for k in ['subred', 'enrutamiento', 'enlace']) or re.search(r'\b(red|redes|osi|tcp|udp|ip|ipv4|ipv6|cidr|dns|dhcp|arp|icmp|ospf|bgp|qos|firewall|tls|ipsec)\b', txt):
            return '2.3 Redes de computadoras'
        return '2.1 Arquitectura y sistemas operativos'
    if area == 'aplicacion':
        if any(k in txt for k in ['seguridad', 'cifrado', 'firma digital', 'rbac', 'csrf', 'xss', 'sql injection', 'inyección sql', '27001', 'ssh', 'https', 'autenticación', 'autenticacion']):
            return '3.4 Seguridad informática'
        if any(k in txt for k in ['sql', 'base de datos', 'bases de datos', 'sgbd', 'normalización', 'normalizacion', '1fn', '2fn', '3fn', 'bcnf', 'acid', 'transacci', '2pl', '2pc', 'mvcc', 'disparador', 'trigger', 'procedimiento almacenado', 'data warehouse', 'nosql', 'entidad-relación', 'entidad débil', 'álgebra relacional', 'algebra relacional', 'fragmentación', 'fragmentacion', 'b-tree', 'estampas de tiempo']):
            return '3.3 Bases de datos'
        if any(k in txt for k in ['paradigma', 'funcional', 'orientada a objetos', 'polimorfismo', 'modificadores de acceso', 'orden superior', 'inmutabilidad']):
            return '3.2 Lenguajes de programación'
        return '3.1 Ingeniería de software'
    if area == 'inteligente':
        if any(k in txt for k in ['distribuid', 'nube', 'cloud', 'iaas', 'paas', 'saas', 'grid', 'mapreduce', 'rpc', 'balanceo', 'tolerancia a fallas', 'mpi', 'paralel', 'carrera']) or re.search(r'\bcap\b', txt):
            return '4.3 Cómputo distribuido'
        if any(k in txt for k in ['minería', 'mineria', 'kdd', 'preprocesamiento', 'faltantes', 'escalamiento', 'pca', 'selección de variables', 'seleccion de variables', 'k-means', 'dendrograma', 'agrupamiento', 'clustering', 'f1-score', 'recall', 'precisión', 'precision', 'matriz de confusión', 'overfitting', 'sobreajuste', 'knn', 'euclidiana', 'patrones', 'semejanza', 'árboles de decisión', 'entropía', 'entropia']):
            return '4.2 Minería de datos'
        return '4.1 Inteligencia artificial'
    # lenguaje
    if any(k in txt for k in ['comprensión lectora', 'comprension lectora']):
        return '5.1 Comprensión lectora'
    return '5.2 Redacción indirecta'

# Validaciones
ids = set()
for q in all_questions:
    assert q['id'] not in ids, f"ID duplicado: {q['id']}"
    ids.add(q['id'])
    q['subarea'] = inferir_subarea(q)
    tipo = q.get('tipo', 'single')
    if tipo == 'choice2':
        assert len(q['opts']) == 5, f"Pregunta choice2 {q['id']} debe tener 5 opciones"
        assert 'correctas' in q and len(q['correctas']) == 2, f"Pregunta choice2 {q['id']} debe tener 2 correctas"
        assert all(idx in range(5) for idx in q['correctas']) and len(set(q['correctas'])) == 2, f"Índices inválidos en {q['id']}"
    elif tipo == 'order':
        assert len(q['opts']) >= 3, f"Pregunta order {q['id']} debe tener al menos 3 elementos"
        assert 'orden_correcto' in q and sorted(q['orden_correcto']) == list(range(len(q['opts']))), f"orden_correcto inválido en {q['id']}"
    elif tipo == 'inline_choice':
        assert 'huecos' in q and len(q['huecos']) >= 1, f"Pregunta inline_choice {q['id']} debe tener al menos 1 hueco"
        for hi, h in enumerate(q['huecos']):
            assert f"{{{{{hi}}}}}" in q['q'], f"Placeholder {{{{{hi}}}}} faltante en {q['id']}"
            assert 'opts' in h and len(h['opts']) >= 3, f"Hueco {hi} de {q['id']} debe tener al menos 3 opciones"
            assert h.get('a') in range(len(h['opts'])), f"Respuesta inválida en hueco {hi} de {q['id']}"
    else:
        assert len(q['opts']) == 3, f"Pregunta {q['id']} no tiene 3 opciones"
        assert q['a'] in [0, 1, 2], f"Pregunta {q['id']} tiene respuesta inválida: {q['a']}"
    assert 'tema' in q and q['tema'], f"Pregunta {q['id']} no tiene tema"
    assert 'leccion' in q, f"Pregunta {q['id']} no tiene leccion"
    assert 'concepto' in q['leccion'] and q['leccion']['concepto'], f"Pregunta {q['id']} leccion sin concepto"
    assert 'regla' in q['leccion'] and q['leccion']['regla'], f"Pregunta {q['id']} leccion sin regla"
    assert 'pasos' in q['leccion'] and q['leccion']['pasos'], f"Pregunta {q['id']} leccion sin pasos"

print("Todas las validaciones pasaron exitosamente!")

# Construir biblioteca de temas únicos
temas_dict = {}
for q in all_questions:
    t = q['tema']
    if t not in temas_dict:
        temas_dict[t] = {
            'tema': t,
            'area': q['area'],
            'concepto': q['leccion']['concepto'],
            'regla': q['leccion']['regla'],
            'pasos': q['leccion']['pasos'],
            'reactivo_ejemplo': {
                'tipo': q.get('tipo', 'single'),
                'q': q['q'],
                'opts': q['opts'],
                'a': q['a'],
                'correctas': q.get('correctas'),
                'orden_correcto': q.get('orden_correcto'),
                'huecos': q.get('huecos'),
                'why': q['why']
            }
        }

print(f"Total de temas únicos en la biblioteca: {len(temas_dict)}")

# Generar archivo preguntas.js
js_content = """// Banco de reactivos de práctica y micro-lecciones explicadas desde cero — EGEL Plus COMPU
// Formato: { id, area, tema, texto (opcional), q, opts:[3], a (índice correcto), why, leccion: { concepto, regla, pasos } }
// area: algoritmia | base | aplicacion | inteligente | lenguaje

const AREAS = {
  algoritmia:  { nombre: 'Algoritmia',                    corto: 'Algoritmia',         reactivosExamen: 40 },
  base:        { nombre: 'Desarrollo de software de base', corto: 'Software de base',   reactivosExamen: 30 },
  aplicacion:  { nombre: 'Desarrollo de software de aplicación', corto: 'Software de aplicación', reactivosExamen: 40 },
  inteligente: { nombre: 'Soluciones de cómputo inteligente', corto: 'Cómputo inteligente', reactivosExamen: 30 },
  lenguaje:    { nombre: 'Lenguaje y comunicación',        corto: 'Lenguaje',           reactivosExamen: 60 }
};

const BANCO = """ + json.dumps(all_questions, ensure_ascii=False, indent=2) + """;

const BIBLIOTECA_TEMAS = """ + json.dumps(list(temas_dict.values()), ensure_ascii=False, indent=2) + """;

// Buscador de temas desde cero por palabra clave
function buscarTemasEnBiblioteca(termino) {
  if (!termino || typeof termino !== 'string') return [];
  const term = termino.toLowerCase().trim();
  if (term.length < 2) return [];
  return BIBLIOTECA_TEMAS.filter(function(t) {
    return t.tema.toLowerCase().includes(term) ||
           t.concepto.toLowerCase().includes(term) ||
           t.regla.toLowerCase().includes(term) ||
           t.area.toLowerCase().includes(term);
  });
}

// Utilidades expuestas para la app y tests
if (typeof window !== 'undefined') {
  window.AREAS = AREAS;
  window.BANCO = BANCO;
  window.BIBLIOTECA_TEMAS = BIBLIOTECA_TEMAS;
  window.buscarTemasEnBiblioteca = buscarTemasEnBiblioteca;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    AREAS: AREAS,
    BANCO: BANCO,
    BIBLIOTECA_TEMAS: BIBLIOTECA_TEMAS,
    buscarTemasEnBiblioteca: buscarTemasEnBiblioteca
  };
}
"""

import os
output_path = os.path.join(os.path.dirname(__file__), '..', 'preguntas.js')
with open(output_path, 'w', encoding='utf-8') as f:
    f.write(js_content)

print(f"preguntas.js generado exitosamente! Longitud: {len(js_content)} caracteres.")
