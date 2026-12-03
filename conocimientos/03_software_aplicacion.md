# 💻 Área 3: Desarrollo de Software de Aplicación
> **Peso en el EGEL Plus COMPU:** 40 reactivos (28.6% de la sección disciplinar / 20% del total del examen).

---

## 3.3 Bases de Datos Relacionales y Normalización

### Formas Normales
* **1FN (Primera Forma Normal):**
  * Todos los atributos deben contener **valores atómicos** (indivisibles).
  * No se admiten grupos repetitivos (columnas tel1, tel2) ni listas/arreglos dentro de una misma celda.
* **2FN (Segunda Forma Normal):**
  * Debe cumplir 1FN.
  * **Sin dependencias parciales:** Ningún atributo no clave puede depender funcionalmente de una *parte* de una clave primaria compuesta (dependencia funcional completa).
* **3FN (Tercera Forma Normal):**
  * Debe cumplir 2FN.
  * **Sin dependencias transitivas:** Ningún atributo no clave puede determinar a otro atributo no clave ($X \to Y \to Z$). Si existe, se extrae a una tabla independiente.
* **BCNF (Forma Normal de Boyce-Codd):**
  * Versión más estricta de 3FN: En toda dependencia funcional no trivial $X \to Y$, el determinante **$X$ DEBE ser una superclave**.

### Álgebra Relacional y SQL
* **Operadores Básicos:**
  * **Selección ($\sigma$):** Filtro horizontal de tuplas que cumplen una condición booleana (equivale a `WHERE`).
  * **Proyección ($\pi$):** Filtro vertical que selecciona columnas y descarta duplicados (equivale a `SELECT columnas`).
  * **Join / Reunión Natural ($\bowtie$):** Combina tuplas de dos relaciones que coinciden en atributos comunes.
* **SQL:**
  * `INNER JOIN`: Solo registros coincidentes en ambas tablas.
  * `LEFT JOIN`: Todos los registros de la tabla izquierda, rellenando con `NULL` si no hay coincidencia en la derecha.
  * `HAVING` vs `WHERE`: `WHERE` filtra filas individuales *antes* de agrupar; `HAVING` filtra los grupos resultantes generados por `GROUP BY` basándose en funciones agregadas (`COUNT`, `SUM`, `AVG`).
* **Índices en BD:**
  * **B-Tree:** Óptimos para búsquedas exactas, **consultas por rango** (`BETWEEN`, `>`, `<`) y ordenamiento en $O(\log n)$.
  * **Hash:** Óptimos exclusivamente para igualdad exacta (`=`) en tiempo $O(1)$, **no soportan rangos**.

### Transacciones ACID
* **Atomicidad (Atomicity):** "Todo o nada". Si una operación de la transacción falla, se hace rollback y el estado queda intacto.
* **Consistencia (Consistency):** La transacción lleva a la base de un estado válido a otro, respetando restricciones de integridad.
* **Aislamiento (Isolation):** Transacciones concurrentes no interfieren entre sí.
  * *Niveles de aislamiento:* Read Uncommitted $\to$ Read Committed (evita lecturas sucias) $\to$ Repeatable Read (evita lecturas no repetibles) $\to$ **Serializable** (nivel máximo, previene **lecturas fantasma**).
* **Durabilidad (Durability):** Los cambios confirmados (`COMMIT`) persisten en disco incluso tras un corte de energía.

### Data Warehouse vs Bases Transaccionales
* **OLTP (Online Transaction Processing):** Bases operacionales diarias, normalizadas, alta concurrencia de escrituras/lecturas puntuales.
* **OLAP / Data Warehouse (Online Analytical Processing):** Almacenes de datos históricos consolidados para inteligencia de negocios y toma de decisiones estratégicas.
  * **Esquema en Estrella:** Tabla de hechos central rodeada de dimensiones **desnormalizadas** (optimiza consultas con menos JOINs).
  * **Esquema en Copo de Nieve:** Dimensiones normalizadas en subdimensiones (ahorra almacenamiento, pero requiere más JOINs).

---

## 3.1 Ingeniería de Software y Metodologías

### Modelos de Ciclo de Vida
* **Modelo en Cascada (Waterfall):** Secuencial y lineal (Requisitos $\to$ Diseño $\to$ Implementación $\to$ Pruebas $\to$ Mantenimiento). Rígido ante cambios y entrega software funcional en etapas muy tardías.
* **Metodologías Ágiles (Scrum, Kanban):** Iterativas e incrementales. Entregas continuas de valor en ciclos cortos (*sprints* de 1 a 4 semanas) y adaptación continua al cambio.

### Marco Scrum
* **Roles:**
  * **Product Owner (PO):** Maximiza el valor del producto, responde por el orden del **Product Backlog**. Puede delegar este trabajo y conserva la responsabilidad por el resultado. [Scrum Guide](https://scrumguides.org/scrum-guide.html#product-owner)
  * **Scrum Master (SM):** Facilita el marco de trabajo, remueve impedimentos y protege al equipo de interferencias externas.
  * **Developers:** Equipo multidisciplinario autoorganizado que construye el incremento de software.
* **Artefactos:** Product Backlog (requisitos priorizados), Sprint Backlog (compromiso del sprint), Incremento (software potencialmente desplegable que cumple la Definición de Terminado DoD).

### Diagramas UML
* **Casos de Uso:** Capturan requisitos funcionales desde la perspectiva de los actores externos (qué hace el sistema sin detallar implementación).
* **Clases:**
  * **Asociación:** Relación estructural simple ("conoce a").
  * **Agregación (Rombo blanco):** Pertenencia débil ("tiene un"). El ciclo de vida de la parte es independiente del contenedor.
  * **Composición (Rombo negro):** Pertenencia fuerte y exclusiva ("forma parte vital de"). Si el contenedor se destruye, las partes también se destruyen.
  * **Generalización/Herencia (Triángulo hueco):** Relación "es un".
* **Secuencia:** Modela la interacción temporal y cronológica de mensajes entre objetos a lo largo de líneas de vida verticales.

---

## Diseño de software y programación orientada a objetos

### Principios SOLID
* **S - Single Responsibility Principle (SRP):** Una clase debe tener una sola razón para cambiar (una única responsabilidad bien definida).
* **O - Open/Closed Principle (OCP):** Abierto a extensión, pero cerrado a modificación (mediante polimorfismo e interfaces).
* **L - Liskov Substitution Principle (LSP):** Una subclase debe poder sustituir a su clase base sin romper el comportamiento del programa.
* **I - Interface Segregation Principle (ISP):** Muchas interfaces específicas son mejores que una interfaz general monolítica.
* **D - Dependency Inversion Principle (DIP):** Módulos de alto nivel no deben depender de los de bajo nivel; ambos deben depender de abstracciones.

### Patrones de Diseño GoF Clave
* **Singleton (Creacional):** Garantiza que una clase tenga una **única instancia** en toda la aplicación y provee un punto de acceso global a ella.
* **Observer (Comportamiento):** Define una dependencia uno-a-muchos: cuando el sujeto cambia de estado, notifica automáticamente a todos sus observadores (modelo pub/sub).
* **Factory Method (Creacional):** Delega la instanciación de clases concretas a subclases.

### Pruebas de Software (Testing)
* **Pruebas Unitarias:** Verifican componentes aislados (funciones/clases) en el nivel más granular.
* **Pruebas de Integración:** Verifican la interacción entre módulos integrados.
* **Pruebas de Regresión:** Verifican que modificaciones recientes no hayan roto funcionalidades que antes servían.
* **Caja Negra (Funcional):** Sin mirar el código. **Análisis de Valores Límite (BVA)** prueba en los extremos (min-1, min, max, max+1) para detectar errores al incluir o excluir valores en el borde de una partición.
* **Caja Blanca (Estructural):** Evalúa caminos lógicos internos y complejidad ciclomática de McCabe ($V(G) = E - N + 2P$).

---

## 3.4 Seguridad en Aplicaciones

* **Criptografía Simétrica vs Asimétrica:**
  * **Simétrica (AES, DES):** 1 sola llave secreta compartida para cifrar y descifrar. Muy rápida.
  * **Asimétrica (RSA, ECC):** Par de llaves (Llave Pública para cifrar / Llave Privada secreta para descifrar).
* **Firma digital.** El algoritmo firma el mensaje con la clave privada del emisor. Con la clave pública auténtica se verifica que la firma corresponde al mensaje recibido. [NIST FIPS 186-5](https://csrc.nist.gov/pubs/fips/186-5/final)
* **Inyección SQL (SQLi):** Se mitiga obligatoriamente usando **Sentencias Preparadas (Prepared Statements con consultas parametrizadas)** que tratan la entrada del usuario como dato puro y no código ejecutable.
* **Cross-Site Request Forgery (CSRF):** Se mitiga usando **Tokens anti-CSRF** aleatorios y únicos validados por petición en el servidor.
