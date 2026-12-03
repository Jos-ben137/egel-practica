# 📚 Biblioteca de Referencia, Normativas ISO y Recursos EGEL Plus COMPU

Esta guía resume las normativas clave citadas en la **Guía Oficial EGEL Plus COMPU (Diciembre 2026)** y una selección de lecturas para ampliar el estudio. Puedes incorporar ejemplares locales a la biblioteca del tutor.

---

## 1. Normativas Internacionales Oficiales (Referencia CENEVAL)

### ISO/IEC 27001:2022 e ISO/IEC 27002:2022 (Seguridad de la Información)
- **ISO/IEC 27001:2022**: Especifica los **requisitos** para establecer, implementar, mantener y mejorar continuamente un **Sistema de Gestión de Seguridad de la Información (SGSI / ISMS)** basado en análisis de riesgos y el ciclo PHVA (Planificar-Hacer-Verificar-Actuar). Es la norma **certificable**.
- **ISO/IEC 27002:2022**: Proporciona el catálogo de **controles de seguridad** (93 controles agrupados en 4 temas: Organizacionales, Personas, Físicos y Tecnológicos) como guía de implementación para respaldar ISO 27001. No es certificable por sí sola.
- **Tríada CIA**: Confidencialidad (solo autorizados acceden), Integridad (datos sin alteración indebida), Disponibilidad (acceso oportuno cuando se requiere).

### ISO/IEC 25000 (SQuaRE — Calidad de Software)
- Familia de estándares que sustituye a ISO/IEC 9126 para evaluar la calidad del producto de software.
- La edición **ISO/IEC 25010:2011** describía las ocho características siguientes. La edición de 2023 organiza el modelo de calidad en nueve características. [ISO/IEC 25010:2023](https://www.iso.org/standard/78176.html)
  1. Adecuación funcional
  2. Eficiencia de desempeño
  3. Compatibilidad
  4. Usabilidad
  5. Fiabilidad (disponibilidad, tolerancia a fallos, recuperabilidad)
  6. Seguridad (confidencialidad, integridad, no repudio, autenticidad)
  7. Mantenibilidad (modularidad, reusabilidad, analizabilidad, modificabilidad, capacidad de ser probado)
  8. Portabilidad (adaptabilidad, instalabilidad, reemplazabilidad)

### ISO/IEC/IEEE 15288:2023 (Procesos del Ciclo de Vida de Sistemas)
- Define un marco común de procesos para describir el ciclo de vida de sistemas creados por humanos, desde la concepción hasta el retiro.
- Grupos de procesos: **Acuerdo** (adquisición/suministro), **Habilitadores de la organización**, **Gestión técnica** (planificación, riesgo, configuración, calidad) y **Procesos técnicos** (requisitos, arquitectura, diseño, implementación, integración, verificación, validación, operación, mantenimiento y retiro).
- **Verificación vs. Validación**:
  - *Verificación*: "¿Construimos el producto correctamente?" (cumple especificaciones técnicas, revisiones, pruebas unitarias).
  - *Validación*: "¿Construimos el producto correcto?" (satisface las necesidades reales del usuario/cliente).

---

## 2. Resumen Rápido de Compiladores y Lenguajes Formales (Área 2)

- **Fases del compilador (Front-end y Back-end)**:
  1. **Análisis léxico (Scanner)**: convierte flujo de caracteres en *tokens* usando **expresiones regulares** y **autómatas finitos (AFD/AFN)**.
  2. **Análisis sintáctico (Parser)**: construye el árbol sintáctico (AST) a partir de tokens usando **gramáticas libres de contexto (GLC)** y **autómatas de pila (AP)**. Estrategias: descendente (LL(k), recursivo) y ascendente (LR, LALR, SLR).
  3. **Análisis semántico**: verifica tipos, ámbitos, declaraciones y tabla de símbolos (gramáticas atribuidas).
  4. **Generación de código intermedio**: código de tres direcciones (TAC), cuádruplos, AST anotado.
  5. **Optimización de código**: eliminación de código muerto, propagación de constantes, invariantes de bucle.
  6. **Generación de código objeto**: selección de instrucciones y asignación de registros.
- **Jerarquía de Chomsky**:
  - **Tipo 3 (Regular)** $\to$ Autómata Finito (AFD/AFN). Ej.: $a^*b^+$.
  - **Tipo 2 (Libre de contexto)** $\to$ Autómata de Pila (AP). Ej.: $a^n b^n$, paréntesis balanceados.
  - **Tipo 1 (Sensible al contexto)** $\to$ Autómata Linealmente Acotado (LBA). Ej.: $a^n b^n c^n$.
  - **Tipo 0 (Recursivamente enumerable)** $\to$ Máquina de Turing.

---

## 3. Resumen Rápido de Cómputo Distribuido y Seguridad (Áreas 3 y 4)

- **Consistencia y Replicación**:
  - **Teorema CAP**: Ante una partición de red (P), un sistema distribuido debe sacrificar Consistencia fuerte (C) o Disponibilidad (A).
  - **Relojes lógicos de Lamport** y **relojes vectoriales**: ordenan eventos causales sin depender de relojes físicos sincronizados.
  - **Consenso distribuido**: Paxos, Raft (elección de líder y replicación de log) y tolerancia a fallos bizantinos (PBFT).
  - **MapReduce**: `Map` transforma pares `(k1, v1)` en listas intermedias `(k2, v2)`; `Shuffle/Sort` agrupa por clave; `Reduce` agrega todos los valores de una misma clave.
- **OWASP Top 10 (Riesgos críticos en aplicaciones web)**:
  - Control de acceso roto (Broken Access Control), fallas criptográficas, inyección (SQLi/XSS/Command Injection), diseño inseguro, configuración de seguridad incorrecta, componentes vulnerables y desactualizados, fallas de identificación y autenticación.
  - **Defensas clave**: sentencias preparadas (SQLi), escape contextual y CSP (XSS), tokens CSRF, hashing con sal y factor de costo (`bcrypt`/`Argon2`), TLS/HTTPS para transporte, principio de mínimo privilegio.

---

## 4. Resumen Rápido de Lenguaje y Comunicación (Sección Transversal)

- **Comprensión Lectora (30 reactivos)**:
  - **Ámbitos**: Estudio, Literario, Participación social.
  - **Identificación**: localizar datos explícitos y secuencia de hechos.
  - **Interpretación**: inferir tesis central, propósito comunicativo, tono del autor y sentido figurado.
  - **Evaluación**: distinguir hechos de opiniones, validez de argumentos, coherencia entre forma y contenido.
- **Redacción Indirecta (30 reactivos)**:
  - **Concordancia**: sujeto-verbo, sustantivo-adjetivo; `haber` impersonal siempre en singular (*hubo problemas*, *había personas*).
  - **Dequeísmo vs. Queísmo**: prueba sustituyendo por *"eso"* (*Me alegro de eso* $\to$ *Me alegro de que vengas*; *Pienso eso* $\to$ *Pienso que vendrás*).
  - **Acentuación diacrítica**: *tú/tu, él/el, mí/mi, sí/si, sé/se, té/te, dé/de, más/mas*; interrogativos y exclamativos (*qué, cuál, quién, cómo, cuándo, dónde, cuánto*) siempre llevan tilde; *solo* y demostrativos (*este, ese, aquel*) no requieren tilde según la Ortografía RAE 2010.
  - **Puntuación crítica**: nunca separar sujeto y verbo con coma única; usar punto y coma antes de conectores (*sin embargo, no obstante, por lo tanto*) en oraciones extensas; dos puntos antes de enumeraciones anunciadas o citas textuales.

---

## 5. Catálogo de Libros Abiertos y Fuentes Oficiales Recomendadas

### Lecturas que puedes añadir a `biblioteca_pdfs/`
- **Área 1 · Algoritmia**:
  - *Algorithms* — Jeff Erickson (UIUC, CC BY 4.0)
  - *Open Data Structures (Python)* — Pat Morin (CC BY 2.5)
  - *Discrete Mathematics: An Open Introduction (4th Ed.)* — Oscar Levin (CC BY-SA)
  - *Elementos de Matemática Discreta* — J. J. Moyano (UJI Sapientia, Español, CC BY-NC-SA)
- **Área 2 · Software de Base**:
  - *Think OS: A Brief Introduction to Operating Systems* — Allen B. Downey (CC BY-NC-SA)
  - *An Introduction to Computer Networks* — Peter L. Dordal (Loyola Univ., CC BY-NC-ND)
  - *Introduction to Compilers and Language Design* — Douglas Thain (Univ. of Notre Dame)
- **Área 3 · Software de Aplicación**:
  - *Bases de datos* — Mercedes Marqués (UJI Sapientia 18, Español, CC BY-NC-SA)
  - *Database Design (2nd Ed.)* — Adrienne Watt & Nelson Eng (BCcampus, CC BY 4.0)
  - *Introducción a la programación con Python 3* — Marzal, Gracia & García (UJI Sapientia 93, Español, CC BY-NC-SA)
- **Área 4 · Cómputo Inteligente**:
  - *Understanding Machine Learning: From Theory to Algorithms* — Shalev-Shwartz & Ben-David (Cambridge Univ. Press, libre)
  - *Think Stats (2nd Ed.)* — Allen B. Downey (probabilidad y análisis de datos)

### Enlaces web oficiales de alta calidad (consulta complementaria)
- **Guía Oficial CENEVAL EGEL Plus**: [Catálogo por periodo de aplicación](https://ceneval.edu.mx/examenes-egreso-egel/)
- **Operating Systems: Three Easy Pieces (OSTEP)**: https://pages.cs.wisc.edu/~remzi/OSTEP/
- **Computer Networks: A Systems Approach (CC BY 4.0)**: https://book.systemsapproach.org/
- **Crafting Interpreters (Robert Nystrom)**: https://craftinginterpreters.com/
- **Artificial Intelligence: Foundations of Computational Agents (Poole & Mackworth)**: https://artint.info/
- **Distributed Systems 4th Ed. (van Steen & Tanenbaum, descarga gratuita oficial)**: https://www.distributed-systems.net/
- **Deep Learning (Goodfellow, Bengio & Courville)**: https://www.deeplearningbook.org/
- **OWASP Top 10**: https://owasp.org/www-project-top-ten/
- **Diccionario Panhispánico de Dudas (RAE — clave para Redacción Indirecta)**: https://www.rae.es/dpd/
