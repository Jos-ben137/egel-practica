# -*- coding: utf-8 -*-
"""
Área 3: Desarrollo de Software de Aplicación (48 reactivos con lecciones desde cero)
"""

APLICACION_QS = [
  # --- c01 a c12 originales enriquecidos ---
  {
    'id': 'c01', 'area': 'aplicacion', 'tema': 'Modelo Entidad-Relación: Entidad Débil',
    'q': 'En el modelo entidad-relación, una entidad débil se caracteriza porque:',
    'opts': ['No puede existir sin la entidad de la que depende y hereda su clave', 'No tiene atributos propios', 'Solo puede tener relaciones de uno a uno'], 'a': 0,
    'why': 'Su identificación depende de la entidad fuerte mediante una relación identificadora.',
    'leccion': {
      'concepto': 'Una entidad débil no tiene sentido por sí sola. Por ejemplo, "Dependientes/Hijos" de un "Empleado": si despiden al empleado, sus dependientes desaparecen del sistema, y para identificar al dependiente necesitas la clave del empleado.',
      'regla': 'Entidad débil: depende de existencia y de identificación de una entidad fuerte. Se representa con rectángulo doble.',
      'pasos': 'Busca: "no puede existir sin la entidad fuerte y necesita su clave para identificarse".'
    }
  },
  {
    'id': 'c02', 'area': 'aplicacion', 'tema': 'Normalización de bases de datos: Tercera Forma Normal (3FN)',
    'q': 'La tercera forma normal (3FN) exige eliminar:',
    'opts': ['Los atributos multivaluados', 'Las dependencias parciales de la clave', 'Las dependencias transitivas entre atributos no clave'], 'a': 2,
    'why': 'La 2FN elimina dependencias parciales; la 3FN elimina las transitivas.',
    'leccion': {
      'concepto': 'Una dependencia transitiva ocurre cuando un campo no clave determina a otro campo no clave (ej. en Empleados: CódigoDepartamento -> NombreDepartamento). Para llegar a 3FN, esa relación se saca a una tabla aparte.',
      'regla': '1FN: atributos atómicos (sin listas). 2FN: sin dependencias parciales de la clave compuesta. 3FN: sin dependencias transitivas.',
      'pasos': 'Asocia directamente: 3FN = eliminar dependencias transitivas.'
    }
  },
  {
    'id': 'c03', 'area': 'aplicacion', 'tema': 'Lenguaje SQL: Recuperación de datos',
    'q': '¿Qué instrucción de SQL se utiliza para recuperar registros de una tabla?',
    'opts': ['SELECT', 'UPDATE', 'DELETE'], 'a': 0,
    'why': 'SELECT consulta; UPDATE modifica y DELETE elimina registros.',
    'leccion': {
      'concepto': 'SQL divide sus comandos en DDL (definición: CREATE, ALTER) y DML (manipulación de datos). SELECT es la sentencia para consultar y proyectar datos guardados.',
      'regla': 'SELECT = leer/recuperar. INSERT = agregar nuevo. UPDATE = modificar existente. DELETE = borrar.',
      'pasos': 'Recuperar/consultar datos = SELECT.'
    }
  },
  {
    'id': 'c04', 'area': 'aplicacion', 'tema': 'Propiedades ACID: Atomicidad',
    'q': 'En las propiedades ACID, la atomicidad garantiza que una transacción:',
    'opts': ['Se aplica por completo o no se aplica en absoluto', 'Se ejecuta en el menor tiempo posible', 'Solo puede leer datos confirmados'], 'a': 0,
    'why': 'Atomicidad significa todo o nada; el aislamiento se refiere a la visibilidad entre transacciones.',
    'leccion': {
      'concepto': 'Imagina una transferencia bancaria: 1) restar $500 de tu cuenta, 2) sumar $500 a la cuenta de tu amigo. Si el sistema falla en el paso 2, la atomicidad hace rollback total: o se hacen ambos pasos o ninguno.',
      'regla': 'ACID: A = Atomicidad (todo o nada). C = Consistencia (respeta reglas de integridad). I = Aislamiento (no interferencia). D = Durabilidad (persiste tras caídas).',
      'pasos': 'Atomicidad = principio del "todo o nada" (commit o rollback total).'
    }
  },
  {
    'id': 'c05', 'area': 'aplicacion', 'tema': 'Bases de datos: Disparadores (Triggers)',
    'q': 'Un disparador (trigger) en una base de datos es:',
    'opts': ['Un procedimiento que se ejecuta automáticamente al ocurrir un evento sobre una tabla', 'Una vista materializada que se actualiza cada hora', 'Un índice que acelera las búsquedas por rango'], 'a': 0,
    'why': 'Los triggers se disparan ante INSERT, UPDATE o DELETE y ejecutan lógica definida por el usuario.',
    'leccion': {
      'concepto': 'Un trigger es una trampa automática programada en la base de datos: "cada vez que alguien inserte una venta, descuenta automáticamente el inventario". Nadie tiene que llamarlo; el motor lo dispara solo.',
      'regla': 'Trigger = código que se ejecuta de forma automática ante eventos INSERT, UPDATE o DELETE en una tabla.',
      'pasos': 'Palabras clave: "ejecución automática", "evento de modificación".'
    }
  },
  {
    'id': 'c06', 'area': 'aplicacion', 'tema': 'Bases de datos: Procedimientos almacenados',
    'q': 'Una ventaja de los procedimientos almacenados es que:',
    'opts': ['Se ejecutan en el servidor y reducen el tráfico hacia el cliente', 'Sustituyen por completo a los respaldos de la base', 'Evitan la necesidad de normalizar el esquema'], 'a': 0,
    'why': 'Al residir en el servidor, la lógica viaja una sola vez y no se envía en cada ejecución.',
    'leccion': {
      'concepto': 'Un procedimiento almacenado (Stored Procedure) es una rutina de código SQL compilada y guardada directamente dentro del motor de base de datos. En vez de mandar 20 consultas complejas por la red, mandas una sola llamada.',
      'regla': 'Ventajas: reducción del tráfico de red, ejecución precompilada más rápida y centralización de la seguridad.',
      'pasos': 'La lógica reside y corre en el servidor de base de datos, evitando ida y vuelta innecesaria de datos.'
    }
  },
  {
    'id': 'c07', 'area': 'aplicacion', 'tema': 'Almacenes de datos: Data Warehouse vs BD Transaccional',
    'q': 'Un data warehouse se distingue de una base transaccional porque está orientado a:',
    'opts': ['El análisis histórico y la toma de decisiones', 'El registro de operaciones diarias en tiempo real', 'La validación de integridad referencial'], 'a': 0,
    'why': 'El almacén de datos integra y conserva historia para consultas analíticas, no para transacciones.',
    'leccion': {
      'concepto': 'Una base OLTP (transaccional) atiende la caja del supermercado cobrando rápido productos. Un Data Warehouse (OLAP) junta las ventas de los últimos 10 años de todas las sucursales para que los directores decidan qué promociones lanzar.',
      'regla': 'OLTP (transaccional) = operaciones del día a día, alta concurrencia de escrituras. OLAP / Data Warehouse = análisis histórico, toma de decisiones, lectura masiva.',
      'pasos': 'Data Warehouse = datos históricos consolidados para inteligencia de negocios y toma de decisiones.'
    }
  },
  {
    'id': 'c08', 'area': 'aplicacion', 'tema': 'Modelado de software: Diagramas de Casos de Uso en UML',
    'q': 'En UML, los diagramas de casos de uso sirven principalmente para:',
    'opts': ['Modelar los requisitos funcionales desde la perspectiva de los actores', 'Detallar la estructura de las tablas de la base', 'Medir el rendimiento del sistema en producción'], 'a': 0,
    'why': 'Muestran qué hace el sistema y quién lo usa, sin entrar en la implementación.',
    'leccion': {
      'concepto': 'Un caso de uso dibuja al usuario (actor en forma de muñeco de palitos) y las acciones que puede realizar en el sistema (óvalos, ej. "Consultar saldo", "Transferir dinero"). No le importa el código ni la base de datos.',
      'regla': 'Diagrama de Casos de Uso = captura requisitos funcionales y fronteras del sistema desde el punto de vista del usuario/actor.',
      'pasos': '¿Qué hace el sistema y quién interactúa con él? = Caso de uso.'
    }
  },
  {
    'id': 'c09', 'area': 'aplicacion', 'tema': 'Programación Orientada a Objetos: Polimorfismo',
    'q': 'La capacidad de que un mismo mensaje produzca comportamientos distintos según el objeto que lo recibe se denomina:',
    'opts': ['Herencia', 'Polimorfismo', 'Encapsulamiento'], 'a': 1,
    'why': 'El polimorfismo permite tratar objetos distintos de forma uniforme con respuestas propias.',
    'leccion': {
      'concepto': 'Si envías la orden "hablar()" a un Perro, ladra; si se la envías a un Gato, maúlla. Es la misma llamada al método, pero cada clase derivada responde con su propio comportamiento.',
      'regla': 'Polimorfismo ("muchas formas"): un mismo método se comporta de manera distinta según el tipo concreto del objeto que lo ejecuta.',
      'pasos': 'Mismo mensaje, diferente comportamiento = Polimorfismo.'
    },
    'subarea': '3.2 Lenguajes de programación',
  },
  {
    'id': 'c10', 'area': 'aplicacion', 'tema': 'Paradigmas de programación: Paradigma Funcional',
    'q': 'Una característica central del paradigma funcional es:',
    'opts': ['El uso de funciones puras sin efectos secundarios', 'La modificación del estado global en cada paso', 'La jerarquía de clases como unidad de diseño'], 'a': 0,
    'why': 'La programación funcional privilegia funciones sin estado mutable y composición de funciones.',
    'leccion': {
      'concepto': 'En programación funcional, las funciones son como las de matemáticas: f(x) siempre devuelve el mismo resultado para el mismo x y no altera variables externas (no tiene efectos secundarios ni estado mutable).',
      'regla': 'Pilares de la programación funcional: funciones puras, inmutabilidad de datos y funciones de orden superior (reciben o devuelven funciones).',
      'pasos': 'Busca: "funciones puras", "inmutabilidad", "ausencia de efectos secundarios".'
    }
  },
  {
    'id': 'c11', 'area': 'aplicacion', 'tema': 'Seguridad de la información: Cifrado Simétrico',
    'q': 'El cifrado que utiliza una misma llave para cifrar y descifrar se llama:',
    'opts': ['Simétrico', 'Asimétrico', 'De un solo sentido'], 'a': 0,
    'why': 'Simétrico comparte una llave secreta; el asimétrico usa un par de llaves pública y privada.',
    'leccion': {
      'concepto': 'El cifrado simétrico es como un candado con una sola llave física: la misma llave que usas para cerrar el candado (cifrar) es la que se necesita para abrirlo (descifrar).',
      'regla': 'Simétrico (AES, DES) = 1 llave secreta compartida (muy rápido). Asimétrico (RSA, ECC) = par de llaves (llave pública para cifrar, llave privada para descifrar).',
      'pasos': 'Misma llave para ambas operaciones = Simétrico.'
    }
  },
  {
    'id': 'c12', 'area': 'aplicacion', 'tema': 'Pruebas de software: Pruebas unitarias',
    'q': 'Una prueba unitaria verifica:',
    'opts': ['El comportamiento de un componente aislado del sistema', 'La aceptación del sistema por parte del usuario final', 'La integración de todos los módulos entre sí'], 'a': 0,
    'why': 'La prueba unitaria aísla la unidad más pequeña verificable, normalmente una función o clase.',
    'leccion': {
      'concepto': 'Una prueba unitaria prueba una sola tuerca o tornillo de la máquina en aislamiento total (ej. una sola función que calcula impuestos). Si falla, sabes exactamente en qué línea de código está el error.',
      'regla': 'Pirámide de pruebas: 1) Pruebas unitarias (componentes aislados), 2) Pruebas de integración (interacción entre módulos), 3) Pruebas de sistema / aceptación (end-to-end con el usuario).',
      'pasos': '"Componente o unidad más pequeña en aislamiento" = Prueba Unitaria.'
    }
  },

  # --- NUEVOS REACTIVOS SOFTWARE DE APLICACIÓN (c13 a c36) ---
  {
    'id': 'c13', 'area': 'aplicacion', 'tema': 'Normalización de bases de datos: Primera Forma Normal (1FN)',
    'q': 'Para que una tabla relacional cumpla con la Primera Forma Normal (1FN), se exige que:',
    'opts': ['Todos los atributos contengan valores atómicos e indivisibles, sin grupos repetitivos ni arreglos', 'Cada columna no clave dependa funcionalmente de toda la clave primaria', 'Se hayan eliminado todas las dependencias transitivas entre columnas'], 'a': 0,
    'why': '1FN prohíbe celdas que almacenen listas de valores (ej. varios teléfonos en un solo campo) o columnas repetidas (tel1, tel2).',
    'leccion': {
      'concepto': 'La Primera Forma Normal prohíbe meter listas o arreglos dentro de una celda. Si un cliente tiene 3 teléfonos, no puedes poner "555-1, 555-2" en el mismo campo; cada celda debe tener un único valor indivisible (atómico).',
      'regla': '1FN = Atomicidad estricta de atributos + no grupos repetitivos.',
      'pasos': 'Valores atómicos = 1FN.'
    }
  },
  {
    'id': 'c14', 'area': 'aplicacion', 'tema': 'Normalización de bases de datos: Segunda Forma Normal (2FN)',
    'q': 'Una tabla en 1FN pasa a Segunda Forma Normal (2FN) cuando se elimina:',
    'opts': ['Las dependencias parciales de atributos no primos respecto de cualquier clave candidata', 'Las columnas con valores nulos en más de la mitad de las filas', 'Las claves foráneas que apuntan a otras tablas'], 'a': 0,
    'why': 'Un atributo no primo no pertenece a ninguna clave candidata. La 2FN exige que dependa de cada clave candidata completa.',
    'leccion': {
      'concepto': 'En una matrícula con clave (estudiante, curso), el nombre del estudiante depende solo de estudiante. Esa dependencia parcial infringe la 2FN.',
      'regla': 'Para cada clave candidata compuesta, comprueba si un subconjunto propio determina un atributo no primo.',
      'pasos': 'Eliminar dependencias parciales de la clave = 2FN.'
    }
  },
  {
    'id': 'c15', 'area': 'aplicacion', 'tema': 'Normalización avanzada: Forma Normal de Boyce-Codd (BCNF)',
    'q': 'La Forma Normal de Boyce-Codd (BCNF) impone una regla más estricta que la 3FN exigiendo que:',
    'opts': ['Para toda dependencia funcional no trivial X -> Y, X debe ser una superclave', 'No existan claves primarias compuestas por más de un atributo', 'Todas las tablas tengan como máximo tres relaciones foráneas'], 'a': 0,
    'why': 'BCNF elimina anomalías remanentes de la 3FN asegurando que en toda dependencia funcional no trivial (X -> Y), el determinante X sea una superclave.',
    'leccion': {
      'concepto': 'BCNF es una versión más rigurosa de la 3FN. Dice: "si una columna o grupo de columnas X decide el valor de Y (sin ser trivial), entonces X tiene que ser obligatoriamente una superclave (capaz de identificar de forma única toda la fila)".',
      'regla': 'Regla de oro BCNF: En toda dependencia funcional no trivial X -> Y, el determinante X DEBE ser superclave.',
      'pasos': 'Si preguntan qué exige BCNF: "todo determinante X debe ser superclave".'
    }
  },
  {
    'id': 'c16', 'area': 'aplicacion', 'tema': 'Álgebra relacional: Proyección (π) vs Selección (σ)',
    'q': 'En álgebra relacional, el operador Proyección (π) se utiliza para:',
    'opts': ['Elegir un subconjunto de columnas (atributos) y eliminar tuplas duplicadas resultantes', 'Filtrar las filas que satisfacen una condición booleana específica', 'Combinar todas las filas de dos tablas mediante su producto cartesiano'], 'a': 0,
    'why': 'Proyección (π) es un filtro vertical de columnas; Selección (σ) es un filtro horizontal de filas.',
    'leccion': {
      'concepto': 'Imagina una tabla de Excel: la Selección (σ) corta rebanadas horizontales (filas que cumplen una condición, como WHERE edad > 18). La Proyección (π) corta rebanadas verticales (solo las columnas que te interesan, como nombre y correo).',
      'regla': 'Proyección (π) = Columnas (vertical). Selección (σ) = Filas (horizontal).',
      'pasos': 'Elegir columnas = Proyección (π).'
    }
  },
  {
    'id': 'c17', 'area': 'aplicacion', 'tema': 'SQL: INNER JOIN vs LEFT JOIN',
    'q': '¿Cuál es el resultado de ejecutar una consulta con LEFT JOIN entre las tablas Clientes y Pedidos?',
    'opts': ['Devuelve todos los clientes, mostrando sus pedidos si existen o valores NULL si el cliente no tiene pedidos', 'Devuelve únicamente los clientes que tienen al menos un pedido registrado', 'Devuelve todos los pedidos descartando los clientes que no han comprado'], 'a': 0,
    'why': 'LEFT JOIN conserva todas las filas de la tabla izquierda y rellena con NULL las columnas de la tabla derecha cuando no hay coincidencia.',
    'leccion': {
      'concepto': 'En un INNER JOIN solo salen los clientes que tienen pedidos (intersección). En un LEFT JOIN salen ABSOLUTAMENTE TODOS los clientes de la izquierda, y si alguno nunca ha comprado, sus campos de pedido salen con NULL.',
      'regla': 'LEFT JOIN = Todas las filas de la tabla izquierda aseguradas + coincidencias de la derecha (NULL si no hay).',
      'pasos': 'Si necesitas una lista con TODOS los registros de la primera tabla aunque no tengan datos relacionados: LEFT JOIN.'
    }
  },
  {
    'id': 'c18', 'area': 'aplicacion', 'tema': 'SQL: Cláusula HAVING vs WHERE',
    'q': 'En una consulta SQL que utiliza agregaciones, la cláusula HAVING se diferencia de WHERE en que:',
    'opts': ['HAVING filtra grupos de filas generados por GROUP BY basándose en funciones agregadas', 'WHERE solo puede aplicarse sobre columnas que contengan texto', 'HAVING se ejecuta antes de que se lean las filas de la tabla'], 'a': 0,
    'why': 'WHERE filtra filas individuales antes de agrupar; HAVING filtra los grupos resultantes (ej. HAVING COUNT(*) > 5).',
    'leccion': {
      'concepto': 'WHERE filtra fila por fila antes de armar grupos (ej. "solo ventas de 2026"). Luego GROUP BY agrupa esas ventas por vendedor. Finalmente HAVING filtra sobre los totales agrupados (ej. "solo vendedores cuyo SUM(total) > 10,000").',
      'regla': 'WHERE = condición sobre filas individuales (no admite agregaciones como COUNT o SUM). HAVING = condición sobre grupos tras GROUP BY.',
      'pasos': 'Filtrar resultados de funciones agregadas (COUNT, SUM, AVG) = HAVING.'
    }
  },
  {
    'id': 'c19', 'area': 'aplicacion', 'tema': 'Optimización de bases de datos: Índices B-Tree vs Hash',
    'q': 'En un motor de base de datos relacional, ¿por qué los índices de tipo B-Tree son más utilizados que los índices Hash?',
    'opts': ['Porque soportan eficientemente consultas por rangos (ej. BETWEEN, >, <) y ordenamiento, además de búsquedas por igualdad', 'Porque consumen cero espacio en disco y no requieren mantenimiento al insertar', 'Porque permiten almacenar datos no relacionales sin definir tipos de datos'], 'a': 0,
    'why': 'Los índices B-Tree (implementados habitualmente como árboles B+) mantienen las claves ordenadas en sus hojas enlazadas; los índices Hash solo admiten comparaciones de igualdad exacta (=).',
    'leccion': {
      'concepto': 'Un índice Hash es súper rápido O(1) para buscar id = 45, pero es inútil para buscar precios entre $100 y $500. Los índices B-Tree en motores SQL (implementados como árboles B+) mantienen las claves ordenadas en hojas enlazadas, resolviendo búsquedas en O(log n) y rangos en O(log n + k).',
      'regla': 'B-Tree / B+-Tree = búsquedas exactas en O(log n) y por rangos (<, >, BETWEEN) en O(log n + k). Hash = solo igualdad (=) en O(1).',
      'pasos': 'La versatilidad para soportar rangos hace que B-Tree sea el índice por defecto en motores SQL.'
    }
  },
  {
    'id': 'c20', 'area': 'aplicacion', 'tema': 'Transacciones: Niveles de aislamiento ACID y Lectura Fantasma',
    'q': '¿Qué nivel de aislamiento del estándar SQL garantiza que una transacción no observe lecturas fantasma?',
    'opts': ['Serializable', 'Read Committed', 'Read Uncommitted'], 'a': 0,
    'why': 'En una ejecución serializable, repetir una consulta dentro de la transacción no revela filas nuevas debidas a operaciones concurrentes. El motor puede usar bloqueo o detectar conflictos entre versiones.',
    'leccion': {
      'concepto': 'Una lectura fantasma ocurre cuando ejecutas dos veces "contar usuarios de México" y en la segunda salen 11 en vez de 10 porque otra transacción insertó un nuevo registro en medio.',
      'regla': 'Niveles de aislamiento: Read Uncommitted -> Read Committed (evita lecturas sucias) -> Repeatable Read (evita lecturas no repetibles) -> Serializable (evita lecturas fantasma).',
      'pasos': 'Distingue la garantía del estándar de la técnica que emplea el motor para proporcionarla.'
    }
  },
  {
    'id': 'c21', 'area': 'aplicacion', 'tema': 'Bases de datos NoSQL: Clasificación y casos de uso',
    'q': '¿Qué base de datos NoSQL es la más adecuada para almacenar sesiones de usuario de alta velocidad en memoria?',
    'opts': ['Redis (base de datos Clave-Valor en memoria)', 'Neo4j (base de datos basada en Grafos)', 'MongoDB (base de datos orientada a Documentos persistentes)'], 'a': 0,
    'why': 'Redis mantiene los pares clave-valor en memoria RAM ofreciendo tiempos de respuesta en submilisegundos.',
    'leccion': {
      'concepto': 'NoSQL tiene 4 familias: 1) Clave-Valor (Redis: caché en RAM ultrarrápida), 2) Documental (MongoDB: JSON flexibles), 3) Grafos (Neo4j: redes sociales y relaciones complejas), 4) Columnar (Cassandra: Big Data masivo).',
      'regla': 'Sesiones de usuario y caché volátil de alto rendimiento = Clave-Valor en memoria (Redis).',
      'pasos': 'Asocia: "sesiones en memoria a máxima velocidad" = Redis / Clave-Valor.'
    }
  },
  {
    'id': 'c22', 'area': 'aplicacion', 'tema': 'Data Warehouse: Esquema en Estrella vs Copo de Nieve',
    'q': 'En el diseño de un Data Warehouse, el Esquema en Estrella se diferencia del Esquema en Copo de Nieve porque:',
    'opts': ['Sus tablas de dimensiones están completamente desnormalizadas, reduciendo la cantidad de JOINs en las consultas analíticas', 'Normaliza las dimensiones en subdimensiones para ahorrar almacenamiento en disco', 'No utiliza una tabla central de hechos para registrar métricas numéricas'], 'a': 0,
    'why': 'El esquema en estrella prioriza el rendimiento analítico y la simplicidad de consulta sobre la normalización.',
    'leccion': {
      'concepto': 'En el Esquema en Estrella hay una tabla de hechos central (ventas) rodeada de dimensiones simples (tiempo, cliente, tienda) desnormalizadas (con datos repetidos pero consultas súper rápidas). El Copo de Nieve normaliza esas dimensiones complicando las uniones.',
      'regla': 'Estrella = dimensiones DESNORMALIZADAS (menos JOINs, más veloz). Copo de nieve = dimensiones NORMALIZADAS (ahorra espacio pero más JOINs).',
      'pasos': 'Estrella = Desnormalizado y optimizado para lecturas rápidas.'
    }
  },
  {
    'id': 'c23', 'area': 'aplicacion', 'tema': 'Metodologías de desarrollo: Cascada vs Ágiles',
    'q': 'Una limitación crítica del modelo de desarrollo en Cascada tradicional frente a Scrum es que:',
    'opts': ['No entrega software funcional hasta etapas muy tardías y es muy rígido ante cambios en los requisitos', 'No permite documentar la arquitectura del sistema durante el diseño', 'Requiere reuniones diarias obligatorias de quince minutos'], 'a': 0,
    'why': 'El modelo en cascada es secuencial; si los requisitos cambiaron durante los meses de desarrollo, el producto final resulta obsoleto.',
    'leccion': {
      'concepto': 'En Cascada avanzas en fila india: Requisitos -> Diseño -> Código -> Pruebas -> Despliegue. Si en las pruebas descubres que el cliente quería otra cosa, rehacer todo cuesta una fortuna. Las metodologías ágiles entregan valor cada 2 semanas y se adaptan al cambio.',
      'regla': 'Cascada = lineal, predictivo, rígido, entrega tardía. Ágiles (Scrum) = iterativo, incremental, adaptable, entregas continuas.',
      'pasos': 'Defecto clásico de Cascada: poca tolerancia al cambio y entrega tardía del producto funcional.'
    }
  },
  {
    'id': 'c24', 'area': 'aplicacion', 'tema': 'Marco Scrum: Roles y responsabilidades',
    'q': 'En un equipo Scrum, la responsabilidad principal del Product Owner es:',
    'opts': ['Maximizar el valor del producto y gestionar las prioridades del Product Backlog', 'Asignar las tareas diarias a los desarrolladores y medir sus horas', 'Resolver conflictos técnicos de bajo nivel y administrar la base de datos'], 'a': 0,
    'why': 'El Product Owner responde por el valor del producto y el orden del Product Backlog. Puede delegar trabajo de gestión y conserva la responsabilidad por el resultado.',
    'leccion': {
      'concepto': 'El Product Owner (PO) es el dueño de la visión: habla con los clientes, decide qué funciones aportan más dinero o valor y ordena el Product Backlog. No da órdenes de programación; dice "QUÉ" hacer, no "CÓMO".',
      'regla': 'Product Owner = maximizar valor del producto y priorizar el Product Backlog. Scrum Master = facilitar el marco y remover impedimentos. Developers = construir el incremento con calidad.',
      'pasos': 'Priorizar el Backlog y representar el negocio = Product Owner.'
    }
  },
  {
    'id': 'c25', 'area': 'aplicacion', 'tema': 'Modelado UML: Relación de Agregación vs Composición',
    'q': 'En un diagrama de clases UML, la relación de Composición (rombo negro) se distingue de la Agregación (rombo blanco) porque:',
    'opts': ['La parte tiene un ciclo de vida dependiente del todo: si el contenedor se destruye, las partes también se destruyen', 'Las partes pueden sobrevivir de forma independiente si el objeto contenedor desaparece', 'Representa una relación de herencia pura entre una clase base y su derivada'], 'a': 0,
    'why': 'Composición es pertenencia fuerte (ej. Casa y Habitaciones); Agregación es pertenencia débil (ej. Universidad y Profesores).',
    'leccion': {
      'concepto': 'Composición (rombo relleno negro) = pertenencia vital fuerte: un "Coche" y su "Carrocería": si destruyes el coche, la carrocería como coche desaparece. Agregación (rombo hueco blanco) = pertenencia débil: una "Empresa" y sus "Empleados": si la empresa quiebra, los empleados siguen vivos.',
      'regla': 'Composición (rombo negro) = ciclo de vida dependiente y exclusivo. Agregación (rombo blanco) = ciclo de vida independiente.',
      'pasos': 'Si la muerte del padre destruye a los hijos = Composición.'
    }
  },
  {
    'id': 'c26', 'area': 'aplicacion', 'tema': 'Modelado UML: Diagramas de Secuencia',
    'q': 'Un Diagrama de Secuencia en UML se utiliza principalmente para:',
    'opts': ['Modelar la interacción temporal y el intercambio cronológico de mensajes entre objetos', 'Describir los estados por los que atraviesa un objeto durante su ciclo de vida', 'Mostrar la distribución física de nodos de hardware y servidores en una red'], 'a': 0,
    'why': 'Muestra líneas de vida verticales y flechas de mensajes horizontales ordenados de arriba hacia abajo en el tiempo.',
    'leccion': {
      'concepto': 'El diagrama de secuencia muestra cómo dialogan los objetos paso a paso a lo largo del tiempo. Arriba están los objetos con líneas de vida punteadas verticales, y se mandan mensajes con flechas horizontales que se leen de arriba a abajo.',
      'regla': 'Diagrama de Secuencia = interacción dinámica, mensajes entre objetos y orden temporal cronológico.',
      'pasos': 'Mensajes en el tiempo = Diagrama de Secuencia. Estados y transiciones = Diagrama de Estados.'
    }
  },
  {
    'id': 'c27', 'area': 'aplicacion', 'tema': 'Patrones de diseño GoF: Patrón Singleton',
    'q': 'El patrón de diseño creacional Singleton tiene como propósito fundamental:',
    'opts': ['Garantizar que una clase tenga una única instancia y proveer un punto de acceso global a ella', 'Crear familias de objetos relacionados sin especificar sus clases concretas', 'Añadir responsabilidades a un objeto de forma dinámica sin modificar su clase base'], 'a': 0,
    'why': 'Se usa comúnmente en gestores de conexiones a bases de datos o configuraciones globales compartidas.',
    'leccion': {
      'concepto': 'Imagina un registro civil o una conexión a la base de datos: no quieres que cada parte del código cree una conexión nueva desordenada; quieres una sola instancia central compartida para todos.',
      'regla': 'Singleton: constructor privado + método estático getInstance() + única instancia global en memoria.',
      'pasos': 'Una sola instancia en toda la aplicación = Singleton.'
    }
  },
  {
    'id': 'c28', 'area': 'aplicacion', 'tema': 'Patrones de diseño GoF: Patrón Observer',
    'q': 'El patrón de diseño Observer (Observador) se utiliza para:',
    'opts': ['Definir una dependencia uno-a-muchos donde el cambio de estado de un sujeto notifica automáticamente a sus observadores', 'Separar la construcción de un objeto complejo de su representación final', 'Convertir la interfaz de una clase en otra interfaz que el cliente espera'], 'a': 0,
    'why': 'Es el fundamento del modelo Publish/Subscribe y de las interfaces de usuario dirigidas por eventos.',
    'leccion': {
      'concepto': 'Como un canal de YouTube: el canal es el "Sujeto" y los usuarios son los "Observadores". Cuando el canal sube un video nuevo (cambio de estado), automáticamente manda una notificación a todos los suscriptores.',
      'regla': 'Observer = desacoplamiento evento-suscriptor (1 a muchos). Cuando el sujeto cambia, todos los observadores registrados se enteran y actualizan.',
      'pasos': 'Notificación automática de 1 a muchos = Observer.'
    }
  },
  {
    'id': 'c29', 'area': 'aplicacion', 'tema': 'Principios SOLID: Principio de Responsabilidad Única (SRP)',
    'q': 'El Principio de Responsabilidad Única (Single Responsibility Principle) establece que:',
    'opts': ['Una clase debe tener una sola razón para cambiar, ocupándose de una única responsabilidad', 'Un método no debe aceptar más de un parámetro en su firma de llamada', 'Todo el código de la capa de datos debe residir en una sola función central'], 'a': 0,
    'why': 'Evita clases monolíticas "dios" que mezclan lógica de negocio, acceso a datos y presentación gráfica.',
    'leccion': {
      'concepto': 'Una clase no debe ser una navaja suiza que cocine, lave y maneje. Si una clase procesa facturas y también genera el PDF y también envía el correo, tiene 3 motivos para cambiar. Cada responsabilidad debe ser una clase separada.',
      'regla': 'SRP: "Una clase debe tener una y solo una razón para cambiar". Facilita el mantenimiento y los tests unitarios.',
      'pasos': 'Una sola razón para cambiar = Responsabilidad Única (SRP).'
    }
  },
  {
    'id': 'c30', 'area': 'aplicacion', 'tema': 'Programación Orientada a Objetos: Modificadores de acceso',
    'q': 'En lenguajes orientados a objetos, un atributo declarado como protected es accesible por:',
    'opts': ['La propia clase que lo define y todas sus clases derivadas (subclases heredadas)', 'Únicamente el código que reside dentro de la misma función creadora', 'Cualquier clase externa de cualquier paquete sin restricciones'], 'a': 0,
    'why': 'Permite la reutilización en la jerarquía de herencia manteniendo el encapsulamiento frente al exterior público.',
    'leccion': {
      'concepto': 'Modificadores de visibilidad: 1) private: secreto familiar íntimo, solo la propia clase lo ve. 2) protected: secreto de familia, lo ve la clase y sus hijos/herederos. 3) public: público en la calle, cualquiera lo puede ver y modificar.',
      'regla': 'private = solo la clase. protected = la clase y sus subclases. public = todo el mundo.',
      'pasos': 'Acceso para la clase y sus clases hijas = protected.'
    }
  },
  {
    'id': 'c31', 'area': 'aplicacion', 'tema': 'Programación funcional: Funciones de orden superior',
    'q': 'En programación funcional, ¿qué define a una función de orden superior (higher-order function)?',
    'opts': ['Puede recibir otras funciones como argumentos o retornar una función como resultado', 'Se ejecuta con privilegios de administrador en el sistema operativo', 'Utiliza tipos de datos genéricos definidos en tiempo de compilación'], 'a': 0,
    'why': 'Ejemplos clásicos son map, filter y reduce, que reciben funciones lambda como parámetros para transformar datos.',
    'leccion': {
      'concepto': 'En lenguajes modernos las funciones son ciudadanos de primera clase. Una función de orden superior trata a otras funciones como valores: las recibe como parámetros (como map que recibe una función de transformación) o las devuelve.',
      'regla': 'Función de orden superior = recibe funciones por parámetro o devuelve funciones (ej. map, filter, reduce).',
      'pasos': 'Funciones que operan con otras funciones = Orden superior.'
    }
  },
  {
    'id': 'c32', 'area': 'aplicacion', 'tema': 'Pruebas de software: Análisis de Valores Límite',
    'q': 'La técnica de prueba de caja negra "Análisis de Valores Límite" se fundamenta en que:',
    'opts': ['Un error en un límite puede asignar un valor a la partición equivocada', 'Cada camino del código debe ejecutarse al menos una vez', 'Basta una entrada elegida al azar de cada partición'], 'a': 0,
    'why': 'Los programadores suelen cometer errores con operadores relacionales (usar < en vez de <= en los bordes).',
    'leccion': {
      'concepto': 'Si un campo acepta edades de 18 a 65 inclusive, las entradas 17, 18, 65 y 66 permiten distinguir fallos en los dos extremos.',
      'regla': 'Identifica las particiones y prueba las fronteras y sus valores vecinos.',
      'pasos': 'Pruebas en los extremos de los rangos = Valores Límite.'
    }
  },
  {
    'id': 'c33', 'area': 'aplicacion', 'tema': 'Pruebas de software: Pruebas de Regresión',
    'q': 'El objetivo principal de ejecutar pruebas de regresión tras actualizar un sistema es:',
    'opts': ['Verificar que las modificaciones recientes no hayan introducido nuevos errores en partes que antes funcionaban bien', 'Medir el tiempo máximo de respuesta del servidor bajo ataques de denegación de servicio', 'Comprobar que el software funcione en versiones obsoletas de sistemas operativos'], 'a': 0,
    'why': 'Asegura que arreglar un defecto no rompa inadvertidamente otras funcionalidades previamente validadas.',
    'leccion': {
      'concepto': 'Arreglas un bug en el módulo de pagos y de repente deja de funcionar el carrito de compras. Para evitar esa "regresión" (dar pasos hacia atrás), se corre una suite automatizada de pruebas de regresión tras cada cambio.',
      'regla': 'Pruebas de regresión = garantizar que lo que ya funcionaba sigue funcionando tras cambios o parches en el código.',
      'pasos': 'Cambios nuevos no rompen lo viejo = Pruebas de Regresión.'
    }
  },
  {
    'id': 'c34', 'area': 'aplicacion', 'tema': 'Criptografía y seguridad: verificación de firmas digitales',
    'q': 'Un equipo recibe un informe firmado con Ed25519. ¿Qué combinación permite verificar si procede del titular de la clave y conserva su contenido?',
    'opts': ['El informe, la firma y la clave pública auténtica del firmante', 'El informe, la firma y la clave privada del destinatario', 'El informe, su resumen y la clave pública del destinatario'], 'a': 0,
    'why': 'La verificación comprueba la firma sobre el mensaje con la clave pública correspondiente a la clave privada que firmó. Para atribuirla a una persona, hay que comprobar también a quién pertenece la clave.',
    'leccion': {
      'concepto': 'Un algoritmo de firma recibe una clave privada y un mensaje. El algoritmo de verificación comprueba con la clave pública si la firma corresponde a ese mensaje.',
      'regla': 'Firma con la clave privada del firmante. Verifica con su clave pública auténtica.',
      'pasos': 'Identifica al firmante, comprueba su clave pública y proporciona al verificador el informe recibido y la firma.'
    }
  },
  {
    'id': 'c35', 'area': 'aplicacion', 'tema': 'Seguridad web: Prevención de Inyección SQL (SQLi)',
    'q': 'La técnica más eficaz y recomendada para prevenir ataques de inyección SQL en aplicaciones web es:',
    'opts': ['Utilizar sentencias preparadas (Prepared Statements) con consultas parametrizadas', 'Filtrar las comillas simples mediante expresiones regulares en el navegador del cliente', 'Cambiar el puerto por defecto del motor de base de datos'], 'a': 0,
    'why': 'Las consultas parametrizadas tratan las entradas del usuario estrictamente como datos literales y nunca como código ejecutable.',
    'leccion': {
      'concepto': 'La inyección SQL ocurre cuando concatenas texto del usuario directamente en la consulta (ej. "WHERE user = \'" + input + "\'"). El atacante mete \' OR \'1\'=\'1 y hackea la base. Las consultas preparadas envían la estructura SQL primero y los datos después como parámetros limpios.',
      'regla': 'Mitigación universal de SQL Injection: Sentencias preparadas y consultas parametrizadas (Prepared Statements / ORM).',
      'pasos': 'Prevenir SQL Injection = Consultas parametrizadas / Prepared Statements.'
    }
  },
  {
    'id': 'c36', 'area': 'aplicacion', 'tema': 'Seguridad web: Cross-Site Request Forgery (CSRF)',
    'q': 'El ataque de Cross-Site Request Forgery (CSRF) se mitiga principalmente mediante:',
    'opts': ['El uso de tokens anti-CSRF aleatorios, únicos por sesión y validados en el servidor en cada petición de cambio de estado', 'El cifrado del tráfico con certificados SSL/TLS exclusivamente', 'La desactivación de la consola de desarrollo en los navegadores de los clientes'], 'a': 0,
    'why': 'El token secreto no puede ser leído ni adivinado por sitios web externos maliciosos, frustrando la petición falsificada.',
    'leccion': {
      'concepto': 'En CSRF, entras a un sitio malicioso mientras tu banco sigue abierto. El sitio malicioso engaña a tu navegador para que mande una petición de transferencia a tu banco aprovechando tus cookies activas. El token anti-CSRF es una contraseña oculta única por sesión o petición que el sitio malicioso no puede adivinar.',
      'regla': 'Defensa contra CSRF: Tokens anti-CSRF sincronizados (synchronizer tokens) y atributo SameSite en cookies.',
      'pasos': 'Mitigar CSRF = Tokens anti-CSRF únicos por formulario/sesión.'
    }
  },
  {
    'id': 'c37', 'area': 'aplicacion', 'tema': 'Bases de datos distribuidas: Fragmentación horizontal vs vertical',
    'q': 'Una cadena comercial almacena en cada sucursal únicamente los registros (filas) de los clientes de esa región, conservando todas las columnas de la tabla Clientes. ¿Qué tipo de fragmentación está aplicando?',
    'opts': ['Fragmentación horizontal', 'Fragmentación vertical', 'Replicación completa'], 'a': 0,
    'why': 'La fragmentación horizontal divide una tabla por subconjuntos de tuplas (filas) según un predicado (como región), equivalente a la operación selección (σ).',
    'leccion': {
      'concepto': 'En bases de datos distribuidas, fragmentar acerca los datos al sitio donde más se usan. Horizontal parte por filas; vertical parte por columnas (conservando la clave primaria).',
      'regla': 'Horizontal = división por filas (selección σ). Vertical = división por columnas (proyección π).',
      'pasos': 'Se separan filas por región manteniendo todas las columnas -> Fragmentación horizontal.'
    }
  },
  {
    'id': 'c38', 'area': 'aplicacion', 'tema': 'Concurrencia en BD distribuidas: Bloqueo en dos fases riguroso (2PL)',
    'q': 'En una prueba de concurrencia, una transacción conserva tanto sus bloqueos compartidos como sus bloqueos exclusivos hasta que confirma o revierte sus cambios. ¿Qué variante del bloqueo en dos fases exige ese comportamiento?',
    'opts': ['Básico, con liberación de bloqueos durante la fase decreciente', 'Riguroso, con todos los bloqueos retenidos hasta terminar', 'Estricto, con solo los bloqueos exclusivos obligatoriamente retenidos'], 'a': 1,
    'why': 'El protocolo riguroso retiene ambos tipos de bloqueo. En la variante estricta basta con retener los exclusivos hasta el fin de la transacción.',
    'leccion': {
      'concepto': '2PL tiene fase de crecimiento (adquiere candados) y fase de decrecimiento (libera). En 2PL estricto se retienen los de escritura hasta el final; en 2PL riguroso se retienen TODOS (lectura y escritura) hasta terminar.',
      'regla': 'Retener candados de lectura y escritura hasta terminar la transacción = Bloqueo en dos fases riguroso (Rigorous 2PL).',
      'pasos': 'Identifica la regla "no liberar ningún candado hasta terminar la transacción" -> Dos fases riguroso.'
    }
  },
  {
    'id': 'c39', 'area': 'aplicacion', 'tema': 'Concurrencia en BD: Estampas de tiempo y Multiversión (MVCC)',
    'q': '¿Qué ventaja principal ofrece el control de concurrencia multiversión (MVCC) frente al bloqueo tradicional en bases de datos con alta carga de lectura?',
    'opts': ['Permite que las lecturas no bloqueen a las escrituras ni las escrituras bloqueen a las lecturas, manteniendo instantáneas consistentes', 'Elimina la necesidad de claves primarias', 'Evita guardar registros de transacciones en disco'], 'a': 0,
    'why': 'MVCC mantiene múltiples versiones de un mismo dato etiquetadas con marca de tiempo/transacción, de modo que cada lector ve una instantánea consistente sin esperar bloqueos.',
    'leccion': {
      'concepto': 'En lugar de sobrescribir un registro y bloquear a quien lo lee, MVCC crea una nueva versión del registro para la transacción que escribe mientras los lectores consultan la versión anterior.',
      'regla': 'MVCC: lectores no bloquean escritores y escritores no bloquean lectores.',
      'pasos': 'Asocia multiversión (MVCC) con instantáneas consistentes y alta concurrencia sin bloqueos de lectura.'
    }
  },
  {
    'id': 'c40', 'area': 'aplicacion', 'tema': 'Transacciones distribuidas: Protocolo Two-Phase Commit (2PC)',
    'q': 'En una base de datos distribuida, ¿cuál es el objetivo del protocolo de confirmación en dos fases (2PC)?',
    'opts': ['Garantizar que todos los nodos participantes confirmen (COMMIT) o todos aborten (ROLLBACK) una transacción de manera atómica', 'Dividir automáticamente una consulta SQL en subconsultas', 'Enrutar paquetes de red entre centros de datos'], 'a': 0,
    'why': '2PC usa una fase de votación (Prepare) y una fase de decisión (Commit/Abort) dirigidas por un coordinador para mantener atomicidad distribuida.',
    'leccion': {
      'concepto': 'Cuando una transacción modifica dos servidores distintos, 2PC pregunta primero "¿todos listos?" (Fase 1) y solo si todos responden Sí, ordena confirmar (Fase 2).',
      'regla': '2PC = Atomicidad en transacciones distribuidas (o confirman todos los nodos o abortan todos).',
      'pasos': 'Fase 1: Prepare/Vote. Fase 2: Commit/Abort global.'
    }
  },
  {
    'id': 'c41', 'area': 'aplicacion', 'tema': 'Normas internacionales: ISO/IEC 27001 y 27002 (Seguridad de la información)',
    'q': 'Una organización desea certificar su Sistema de Gestión de Seguridad de la Información (SGSI) y consultar un catálogo detallado de controles de seguridad. ¿Qué par de normas ISO/IEC debe aplicar respectivamente?',
    'opts': ['ISO/IEC 27001 (requisitos del SGSI) e ISO/IEC 27002 (guía de controles de seguridad)', 'ISO/IEC 25000 e ISO/IEC 15288', 'ISO 9001 e IEEE 802.11'], 'a': 0,
    'why': 'ISO/IEC 27001 establece los requisitos certificables de un SGSI, mientras que ISO/IEC 27002 detalla las buenas prácticas y controles para implementarlos.',
    'leccion': {
      'concepto': 'La familia ISO/IEC 27000 es el estándar internacional de referencia para la seguridad de la información (citada explícitamente en la guía EGEL Plus COMPU).',
      'regla': '27001 = Requisitos certificables del SGSI. 27002 = Catálogo/guía de controles de seguridad.',
      'pasos': 'Seguridad de la información = serie 27000 (27001 para gestión/certificación, 27002 para controles).'
    }
  },
  {
    'id': 'c42', 'area': 'aplicacion', 'tema': 'Normas internacionales: ISO/IEC/IEEE 15288 (Ciclo de vida de sistemas)',
    'q': '¿Cuál es el alcance principal del estándar internacional ISO/IEC/IEEE 15288?',
    'opts': ['Definir un marco común de procesos para el ciclo de vida de los sistemas creados por el ser humano (desde concepción hasta retiro)', 'Regular los voltajes de las fuentes de poder en centros de datos', 'Estandarizar la sintaxis del lenguaje SQL'], 'a': 0,
    'why': 'ISO/IEC/IEEE 15288 establece los procesos técnicos, de gestión, organizacionales y de acuerdo a lo largo de todo el ciclo de vida de un sistema.',
    'leccion': {
      'concepto': 'Esta norma (incluida en las referencias normativas oficiales del EGEL Plus COMPU) organiza el ciclo de vida completo de ingeniería de sistemas.',
      'regla': 'ISO/IEC/IEEE 15288 = Procesos del ciclo de vida de sistemas.',
      'pasos': 'Asocia 15288 con procesos de ciclo de vida de sistemas (System Life Cycle Processes).'
    }
  },
  {
    'id': 'c43', 'area': 'aplicacion', 'tema': 'Calidad de software: Norma ISO/IEC 25000 (SQuaRE)',
    'q': 'En ingeniería de software, ¿qué estándar define el modelo SQuaRE para especificar requisitos y evaluar la calidad del producto de software (adecuación funcional, fiabilidad, usabilidad, mantenibilidad, seguridad)?',
    'opts': ['ISO/IEC 25000 (SQuaRE)', 'ISO/IEC 27002', 'RFC 791'], 'a': 0,
    'why': 'La familia ISO/IEC 25000 (SQuaRE, sucesora de ISO 9126) estandariza los requisitos y métricas de evaluación de calidad de productos de software.',
    'leccion': {
      'concepto': 'SQuaRE significa Systems and software Quality Requirements and Evaluation. Permite medir objetivamente si un software tiene calidad.',
      'regla': 'Calidad de producto de software = ISO/IEC 25000 (SQuaRE).',
      'pasos': 'Busca siempre SQuaRE / 25000 cuando se hable de atributos de calidad de software.'
    },
    'subarea': '3.1 Ingeniería de software',
  },
  {
    'id': 'c44', 'area': 'aplicacion', 'tema': 'Usabilidad: Heurísticas de evaluación de Jakob Nielsen',
    'q': 'Al rediseñar un formulario web, el equipo agrega confirmación antes de borrar registros críticos y permite deshacer cambios recientes. ¿Qué heurística de usabilidad de Nielsen se está aplicando?',
    'opts': ['Prevención de errores y control/libertad del usuario', 'Minimalismo extremo sin mensajes', 'Compilación anticipada de activos'], 'a': 0,
    'why': 'Evitar acciones destructivas accidentales y ofrecer salidas de emergencia (Deshacer) corresponden directamente a las heurísticas de Nielsen.',
    'leccion': {
      'concepto': 'Las 10 heurísticas de Jakob Nielsen son la guía estándar de usabilidad: visibilidad del estado, prevención de errores, control y libertad del usuario, consistencia y reconocimiento antes que recuerdo.',
      'regla': 'Confirmar borrados = Prevención de errores. Botón Deshacer = Control y libertad del usuario.',
      'pasos': 'Identifica que el diseño protege al usuario de equivocarse y le permite revertir acciones.'
    }
  },
  {
    'id': 'c45', 'area': 'aplicacion', 'tema': 'Gestión de proyectos de software: Ruta crítica (CPM)',
    'q': 'En la planificación de un proyecto de software mediante el método de la ruta crítica (CPM), ¿qué característica tienen las tareas pertenecientes a la ruta crítica?',
    'opts': ['Tienen holgura cero: cualquier retraso en ellas retrasa la fecha final del proyecto', 'Son las tareas de menor costo económico', 'Pueden posponerse indefinidamente sin afectar la entrega'], 'a': 0,
    'why': 'La ruta crítica es la secuencia de actividades dependientes más larga del proyecto; su holgura es 0 y determina la duración mínima total.',
    'leccion': {
      'concepto': 'Imagina cocinar una cena: si hornear el pavo tarda 3 horas y preparar la ensalada 15 minutos, el pavo está en la ruta crítica porque si se retrasa 10 minutos, toda la cena se retrasa 10 minutos.',
      'regla': 'Ruta crítica (CPM) = camino más largo en tiempo, holgura = 0, define la duración mínima del proyecto.',
      'pasos': 'Retraso en tarea crítica = retraso directo en la entrega total.'
    }
  },
  {
    'id': 'c46', 'area': 'aplicacion', 'tema': 'Seguridad informática: Control de acceso basado en roles (RBAC)',
    'q': 'En un sistema empresarial, cada empleado recibe permisos según su puesto (ej. "Auditor", "Administrador") en lugar de asignarlos individualmente usuario por usuario. ¿Qué modelo de control de acceso se utiliza?',
    'opts': ['Control de Acceso Basado en Roles (RBAC)', 'Cifrado de flujo simétrico', 'Autenticación sin estado por hash'], 'a': 0,
    'why': 'RBAC (Role-Based Access Control) asigna permisos a roles organizacionales y vincula usuarios a esos roles, facilitando el principio de mínimo privilegio.',
    'leccion': {
      'concepto': 'En lugar de configurar 500 permisos por empleado, creas el rol "Contador" con sus permisos y asignas ese rol a cada contador.',
      'regla': 'Permisos asignados a puestos/funciones y luego a usuarios = RBAC (Role-Based Access Control).',
      'pasos': 'Clave del enunciado: permisos asignados por puesto/rol -> RBAC.'
    }
  },
  {
    'id': 'c47', 'area': 'aplicacion', 'tipo': 'choice2',
    'tema': 'Reactivo de innovación (choice): Protocolos de seguridad web y remoto',
    'q': 'Para proteger el acceso administrativo a servidores Linux y garantizar confidencialidad al navegar en una aplicación web, seleccione los DOS protocolos de seguridad adecuados.',
    'opts': ['SSH', 'HTTP', 'HTTPS', 'FTP', 'Telnet'],
    'a': 0, 'correctas': [0, 2],
    'why': 'SSH cifra el acceso remoto a servidores (reemplazando a Telnet) y HTTPS cifra la navegación web sobre TLS (reemplazando a HTTP); FTP y Telnet transmiten en texto plano.',
    'leccion': {
      'concepto': 'Los protocolos heredados como HTTP, FTP y Telnet envían credenciales y datos sin cifrar, exponiéndolos a ataques de intercepción (sniffing/MITM).',
      'regla': 'Acceso remoto seguro = SSH (puerto 22). Web segura = HTTPS (puerto 443).',
      'pasos': 'Descarta los protocolos en texto plano (HTTP, FTP, Telnet) y selecciona SSH y HTTPS.'
    }
  },
  {
    'id': 'c48', 'area': 'aplicacion', 'tipo': 'order',
    'tema': 'Reactivo de innovación (order): Secuencia para implementar un disparador en BD',
    'q': 'Un administrador desea implementar un disparador (trigger) que actualice automáticamente la tabla de disponibilidad cada vez que se inserta un boleto para un viaje. Completando primero toda la definición estructural (DDL) y después la inserción de datos (DML), ordene secuencialmente las tareas necesarias.',
    'opts': [
      'Crear las tablas de viajes y boletos',
      'Crear la tabla de disponibilidad de boletos con llave foránea hacia la tabla viajes',
      'Crear el disparador (trigger) asociado a la tabla boletos',
      'Insertar un viaje en la tabla viajes',
      'Insertar un boleto para activar el disparador'
    ],
    'a': 0, 'orden_correcto': [0, 1, 2, 3, 4],
    'why': 'Primero deben existir las tablas base y de disponibilidad; luego se define el trigger; después se inserta el viaje (clave foránea padre) y finalmente se inserta el boleto para que el trigger se dispare.',
    'leccion': {
      'concepto': 'En bases de datos relacionales debes respetar las dependencias estructurales (DDL antes de DML) y la integridad referencial (registro padre antes de registro hijo).',
      'regla': 'Orden lógico en SQL: 1) Tablas base -> 2) Tabla destino -> 3) Trigger -> 4) Registro padre (viaje) -> 5) Registro hijo que dispara el trigger (boleto).',
      'pasos': 'Crea primero todas las tablas, después el disparador, luego el viaje y al final el boleto.'
    }
  },
  {
    'id': 'c49', 'area': 'aplicacion', 'tipo': 'inline_choice',
    'tema': 'Reactivo de innovación (inline choice): Cláusulas SQL de agregación y ordenamiento',
    'q': 'Complete la siguiente consulta SQL que obtiene los departamentos con más de 5 empleados cuyo salario supera 20,000, ordenados de mayor a menor cantidad:\nSELECT depto, COUNT(*) AS total FROM empleados WHERE salario > 20000 GROUP BY depto {{0}} COUNT(*) > 5 {{1}} total DESC;',
    'huecos': [
      {'opts': ['WHERE', 'HAVING', 'JOIN', 'UNION'], 'a': 1},
      {'opts': ['GROUP BY', 'SORT', 'ORDER BY', 'LIMIT'], 'a': 2}
    ],
    'opts': ['HAVING y ORDER BY'], 'a': 0,
    'why': 'HAVING filtra grupos resultantes de GROUP BY usando funciones de agregación (COUNT(*)), y ORDER BY ordena el conjunto de resultados final.',
    'leccion': {
      'concepto': 'En SQL el orden lógico de evaluación es FROM -> WHERE (filas) -> GROUP BY -> HAVING (grupos) -> SELECT -> ORDER BY.',
      'regla': 'Filtrar filas individuales = WHERE. Filtrar grupos agregados (COUNT, SUM, AVG) = HAVING. Ordenar salida = ORDER BY.',
      'pasos': 'Después de GROUP BY con COUNT(*) siempre va HAVING, y para ordenar descendentemente va ORDER BY.'
    }
  },
  {
    'id': 'c50', 'area': 'aplicacion', 'tipo': 'choice2',
    'tema': 'Reactivo de innovación (choice): Principios de programación funcional',
    'q': 'Un equipo adopta el paradigma de programación funcional para reducir errores de concurrencia en el procesamiento de datos. Seleccione las DOS características fundamentales de este paradigma.',
    'opts': [
      'Uso de funciones puras sin efectos secundarios que devuelven siempre el mismo resultado para las mismas entradas',
      'Inmutabilidad de las estructuras de datos para evitar modificaciones compartidas de estado',
      'Herencia múltiple de clases como mecanismo principal de reutilización',
      'Dependencia intensiva de variables globales mutables modificadas dentro de ciclos',
      'Uso obligatorio de instrucciones GOTO para el control de flujo'
    ],
    'a': 0, 'correctas': [0, 1],
    'why': 'La programación funcional se sustenta en funciones puras (transparencia referencial, sin efectos secundarios) e inmutabilidad, facilitando el razonamiento y la ejecución concurrente.',
    'leccion': {
      'concepto': 'El paradigma funcional modela el cómputo como evaluación de funciones matemáticas evitando cambios de estado mutable.',
      'regla': 'Pilares funcionales: funciones puras, inmutabilidad, funciones de orden superior y transparencia referencial.',
      'pasos': 'Selecciona funciones puras e inmutabilidad; descarta herencia (POO) y estado global mutable (imperativo).'
    }
  },
  {
    'id': 'c51', 'area': 'aplicacion', 'tipo': 'order',
    'tema': 'Reactivo de innovación (order): Fases del protocolo Two-Phase Commit (2PC)',
    'q': 'Ordene secuencialmente los pasos del protocolo de confirmación en dos fases (2PC) en una base de datos distribuida cuando todos los nodos pueden confirmar la transacción.',
    'opts': [
      'El coordinador envía un mensaje PREPARE a todos los participantes',
      'Cada participante escribe sus registros en bitácora y responde con voto YES (LISTO)',
      'Al recibir todos los votos YES, el coordinador registra la decisión global de COMMIT',
      'El coordinador envía el mensaje COMMIT a los participantes y estos liberan bloqueos confirmando la transacción'
    ],
    'a': 0, 'orden_correcto': [0, 1, 2, 3],
    'why': '2PC separa la fase de votación (PREPARE -> votos YES/NO) de la fase de decisión (decisión global del coordinador -> envío de COMMIT/ABORT y confirmación local).',
    'leccion': {
      'concepto': 'Two-Phase Commit garantiza la atomicidad distribuida ("todos confirman o todos revierten") entre múltiples nodos de base de datos.',
      'regla': 'Fase 1 (Votación): PREPARE -> Votos. Fase 2 (Decisión): Registro global -> COMMIT/ABORT a participantes.',
      'pasos': 'Primero el coordinador pregunta, luego los nodos votan, después el coordinador decide y finalmente notifica.'
    }
  },
  {
    'id': 'c52', 'area': 'aplicacion', 'tipo': 'inline_choice',
    'tema': 'Reactivo de innovación (inline choice): Cifrado simétrico y firma digital',
    'q': 'Para cifrar grandes volúmenes de archivos en disco con rapidez se prefiere el cifrado {{0}}. Para firmar un archivo con un algoritmo como Ed25519, el emisor usa su {{1}}.',
    'huecos': [
      {'opts': ['simétrico (ej. AES)', 'asimétrico puro (ej. RSA sobre todo el archivo)', 'en Base64', 'hash irreversible (ej. SHA-256)'], 'a': 0},
      {'opts': ['clave pública', 'clave privada', 'contraseña del Wi-Fi', 'dirección MAC'], 'a': 1}
    ],
    'opts': ['simétrico (ej. AES) y clave privada'], 'a': 0,
    'why': 'El cifrado simétrico (AES) es órdenes de magnitud más rápido para datos masivos. La firma digital se crea con la clave privada del emisor para que cualquiera pueda verificarla con la clave pública del emisor.',
    'leccion': {
      'concepto': 'El cifrado simétrico protege la confidencialidad de los datos. La firma digital vincula un mensaje con una clave y permite detectar alteraciones.',
      'regla': 'Firma digital: Emisor firma con SU clave PRIVADA -> Receptor verifica con clave PÚBLICA del emisor.',
      'pasos': 'Volumen grande = simétrico (AES). Firma digital = clave privada del firmante.'
    }
  },
  {
    'id': 'c53', 'area': 'aplicacion', 'tipo': 'choice2',
    'tema': 'Reactivo de innovación (choice): Diagramas UML de comportamiento',
    'q': 'En el modelado con UML 2, los diagramas se dividen en estructurales y de comportamiento. Seleccione los DOS diagramas que pertenecen a la categoría de comportamiento.',
    'opts': [
      'Diagrama de secuencia',
      'Diagrama de casos de uso',
      'Diagrama de clases',
      'Diagrama de componentes',
      'Diagrama de despliegue'
    ],
    'a': 0, 'correctas': [0, 1],
    'why': 'Los diagramas de secuencia y de casos de uso modelan interacciones y comportamiento dinámico del sistema; clases, componentes y despliegue son diagramas estructurales.',
    'leccion': {
      'concepto': 'UML clasifica sus diagramas según muestren la arquitectura estática (estructura) o la dinámica/interacciones a lo largo del tiempo (comportamiento).',
      'regla': 'Comportamiento: Casos de uso, Secuencia, Actividades, Estados. Estructura: Clases, Objetos, Componentes, Despliegue.',
      'pasos': 'Descarta los tres estáticos (clases, componentes, despliegue) y elige secuencia y casos de uso.'
    }
  },
  {
    'id': 'c54', 'area': 'aplicacion', 'tipo': 'order',
    'tema': 'Reactivo de innovación (order): Niveles de pruebas de software',
    'q': 'Ordene los cuatro niveles estándar de pruebas de software desde el alcance más granular (técnico) hasta la validación final con el cliente.',
    'opts': [
      'Pruebas unitarias (funciones, métodos o clases aisladas)',
      'Pruebas de integración (interacción entre módulos y servicios)',
      'Pruebas de sistema (aplicación completa contra requisitos funcionales y no funcionales)',
      'Pruebas de aceptación (validación final del usuario/cliente en entorno representativo)'
    ],
    'a': 0, 'orden_correcto': [0, 1, 2, 3],
    'why': 'El proceso de verificación y validación progresa de lo más pequeño a lo más global: unitarias -> integración -> sistema -> aceptación.',
    'leccion': {
      'concepto': 'Cada nivel de prueba detecta un tipo distinto de defecto: lógica interna (unitarias), interfaces (integración), requisitos globales (sistema) y valor de negocio (aceptación).',
      'regla': 'Pirámide/secuencia clásica de pruebas: Unitarias -> Integración -> Sistema -> Aceptación.',
      'pasos': 'Avanza desde una función individual hacia el producto completo aprobado por el cliente.'
    }
  },
  {
    'id': 'c55', 'area': 'aplicacion', 'tipo': 'inline_choice',
    'tema': 'Reactivo de innovación (inline choice): Vulnerabilidades web XSS y CSRF',
    'q': 'En seguridad de aplicaciones web, la vulnerabilidad que permite a un atacante inyectar código JavaScript malicioso que se ejecuta en el navegador de otros usuarios se denomina {{0}}, mientras que el ataque que engaña al navegador de una víctima autenticada para enviar una petición no autorizada aprovechando su cookie de sesión es {{1}}.',
    'huecos': [
      {'opts': ['XSS (Cross-Site Scripting)', 'SQL Injection', 'DDoS', 'ARP Spoofing'], 'a': 0},
      {'opts': ['XSS', 'CSRF (Cross-Site Request Forgery)', 'Buffer Overflow', 'Brute Force'], 'a': 1}
    ],
    'opts': ['XSS (Cross-Site Scripting) y CSRF (Cross-Site Request Forgery)'], 'a': 0,
    'why': 'XSS inyecta scripts ejecutados en el cliente (se mitiga escapando salidas y con CSP); CSRF abusa de la confianza del servidor en la cookie de sesión del navegador (se mitiga con tokens anti-CSRF y SameSite).',
    'leccion': {
      'concepto': 'XSS y CSRF son dos ataques web distintos que frecuentemente se confunden en el EGEL.',
      'regla': 'Script inyectado en el navegador de la víctima = XSS. Petición forjada usando sesión/cookie activa = CSRF.',
      'pasos': 'Identifica "inyectar JavaScript" -> XSS, y "enviar petición aprovechando cookie de sesión" -> CSRF.'
    }
  },
  {
    'id': 'c56', 'area': 'aplicacion', 'grupo_id': 'caso_app_bd',
    'tema': 'Multirreactivo (Software de aplicación): Detección de violación de normalización',
    'texto': 'CASO DE ESTUDIO (Diseño relacional): Una tienda registra ventas en una sola tabla: DetallePedido(id_pedido, id_producto, fecha_pedido, id_cliente, nombre_cliente, cantidad), cuya llave primaria compuesta es (id_pedido, id_producto). Se sabe que fecha_pedido e id_cliente dependen solo de id_pedido, y que nombre_cliente depende de id_cliente.',
    'q': 'Con base en el caso anterior, ¿qué anomalía impide que la tabla DetallePedido se encuentre siquiera en Segunda Forma Normal (2FN)?',
    'opts': [
      'Existen atributos no clave (fecha_pedido, id_cliente) que dependen parcialmente solo de id_pedido y no de toda la llave compuesta',
      'La tabla contiene columnas multivaluadas con listas separadas por comas',
      'El atributo cantidad depende de toda la llave primaria compuesta (id_pedido, id_producto)'
    ], 'a': 0,
    'why': 'La 2FN exige que todo atributo no clave dependa funcionalmente de la totalidad de la llave primaria compuesta; como fecha_pedido e id_cliente dependen solo de id_pedido, hay dependencia parcial.',
    'leccion': {
      'concepto': 'La 2FN elimina dependencias parciales en tablas con llave primaria compuesta; la 3FN elimina dependencias transitivas entre atributos no clave.',
      'regla': 'Dependencia de solo una parte de la llave compuesta = viola 2FN. Dependencia no clave -> no clave (id_cliente -> nombre_cliente) = viola 3FN.',
      'pasos': 'Observa que la PK es (id_pedido, id_producto), pero fecha_pedido solo depende de id_pedido -> dependencia parcial (viola 2FN).'
    }
  },
  {
    'id': 'c57', 'area': 'aplicacion', 'grupo_id': 'caso_app_bd',
    'tema': 'Multirreactivo (Software de aplicación): Descomposición a Tercera Forma Normal (3FN)',
    'texto': 'CASO DE ESTUDIO (Diseño relacional): Una tienda registra ventas en una sola tabla: DetallePedido(id_pedido, id_producto, fecha_pedido, id_cliente, nombre_cliente, cantidad), cuya llave primaria compuesta es (id_pedido, id_producto). Se sabe que fecha_pedido e id_cliente dependen solo de id_pedido, y que nombre_cliente depende de id_cliente.',
    'q': '¿Cuál es la descomposición relacional que elimina todas las dependencias parciales y transitivas, llevando el esquema a Tercera Forma Normal (3FN)?',
    'opts': [
      'Clientes(id_cliente, nombre_cliente), Pedidos(id_pedido, fecha_pedido, id_cliente), DetallePedido(id_pedido, id_producto, cantidad)',
      'Pedidos(id_pedido, fecha_pedido, id_cliente, nombre_cliente) y DetallePedido(id_pedido, id_producto, cantidad)',
      'Clientes(id_cliente, nombre_cliente, id_producto) y Pedidos(id_pedido, fecha_pedido, cantidad)'
    ], 'a': 0,
    'why': 'Separar Clientes elimina la dependencia transitiva id_pedido -> id_cliente -> nombre_cliente; separar Pedidos elimina la dependencia parcial sobre id_pedido; y DetallePedido conserva solo cantidad dependiente de toda la PK compuesta.',
    'leccion': {
      'concepto': 'Normalizar a 3FN separa cada entidad con sus propios atributos dependientes únicamente de su clave primaria.',
      'regla': 'En 3FN cada atributo no clave depende de la clave, de toda la clave y nada más que de la clave.',
      'pasos': 'Verifica que nombre_cliente quede en Clientes (sin transitividad) y fecha_pedido/id_cliente en Pedidos (sin parcialidad).'
    }
  },
  {
    'id': 'c58', 'area': 'aplicacion',
    'tema': 'Relación de elementos: Funciones de un Sistema Manejador de Bases de Datos (SGBD)',
    'q': 'Relacione cada función de un SGBD con la responsabilidad que cumple:\n1. Administración de seguridad\n2. Administración de respaldo y recuperación\n3. Control de concurrencia\n4. Administración de la integridad de datos\n\na) Garantiza acceso simultáneo de múltiples usuarios preservando consistencia\nb) Restaura la base de datos a un estado válido tras fallas de hardware o energía\nc) Aplica reglas y restricciones para impedir valores inválidos y referencias sin correspondencia\nd) Controla autenticación, privilegios y privacidad de los usuarios',
    'opts': ['1d, 2b, 3a, 4c', '1b, 2d, 3a, 4c', '1d, 2a, 3c, 4b'], 'a': 0,
    'why': 'Seguridad = autenticación/privilegios (1d); Respaldo y recuperación = restaurar ante fallas (2b); Concurrencia = acceso simultáneo consistente (3a); Integridad = reglas/restricciones de validez (4c).',
    'leccion': {
      'concepto': 'La Guía oficial del EGEL Plus COMPU incluye reactivos de relación de columnas sobre las funciones esenciales de un SGBD.',
      'regla': 'Seguridad (permisos) | Respaldo (fallas) | Concurrencia (múltiples usuarios) | Integridad (reglas y consistencia).',
      'pasos': 'Asocia palabras clave directas: fallas -> recuperación (2b) y simultáneo -> concurrencia (3a).'
    },
    'subarea': '3.3 Bases de datos',
  },
  {
    'id': 'c59', 'area': 'aplicacion', 'subarea': '3.2 Lenguajes de programación',
    'tema': 'Lenguajes de programación: Tipado estático vs dinámico',
    'q': 'Un equipo desarrolla un sistema bancario crítico y busca detectar incompatibilidades de tipos de datos durante la compilación antes de desplegar a producción. ¿Qué sistema de tipos responde mejor a esta necesidad?',
    'opts': ['Tipado estático fuerte', 'Tipado dinámico débil', 'Evaluación exclusivamente interpretada sin verificación de tipos'], 'a': 0,
    'why': 'El tipado estático verifica los tipos en tiempo de compilación y el tipado fuerte impide conversiones implícitas peligrosas, reduciendo fallos en tiempo de ejecución.',
    'leccion': {
      'concepto': 'La dimensión estático/dinámico indica CUÁNDO se verifican los tipos (compilación vs ejecución); fuerte/débil indica qué tan estrictas son las conversiones implícitas.',
      'regla': 'Detectar errores de tipo antes de ejecutar = Tipado estático (C++, Java, Rust, TypeScript).',
      'pasos': 'Vincula "durante la compilación" con tipado estático.'
    }
  },
  {
    'id': 'c60', 'area': 'aplicacion', 'subarea': '3.2 Lenguajes de programación',
    'tema': 'Lenguajes de programación: Paso de parámetros por valor vs referencia',
    'q': 'Si una función incrementa en 1 su parámetro x, y tras llamarla con una variable externa v = 10 el valor de v permanece en 10 fuera de la función, ¿qué mecanismo de paso de parámetros se utilizó?',
    'opts': ['Paso por valor', 'Paso por referencia', 'Paso por nombre con mutación directa'], 'a': 0,
    'why': 'En el paso por valor la función recibe una copia independiente del dato, por lo que modificar el parámetro local no altera la variable original del llamador.',
    'leccion': {
      'concepto': 'El paso por valor copia el argumento; el paso por referencia entrega la dirección/alias de la variable original permitiendo modificarla.',
      'regla': 'La variable original NO cambia -> Paso por valor. SÍ cambia -> Paso por referencia.',
      'pasos': 'Observa que v sigue valiendo 10 tras el incremento interno -> copia local -> Paso por valor.'
    }
  },
  {
    'id': 'c61', 'area': 'aplicacion', 'subarea': '3.2 Lenguajes de programación',
    'tema': 'Lenguajes de programación: Alcance léxico y clausuras (Closures)',
    'q': 'En lenguajes con funciones de primera clase, una función interna que recuerda y accede a las variables del entorno donde fue definida, aun después de que la función externa haya terminado su ejecución, se denomina:',
    'opts': ['Clausura (Closure)', 'Constructor abstracto', 'Macro de preprocesador'], 'a': 0,
    'why': 'Una clausura empaqueta una función junto con el entorno léxico de sus variables libres capturadas, permitiendo mantener estado encapsulado sin variables globales.',
    'leccion': {
      'concepto': 'Las clausuras (closures) combinan código de función con el alcance léxico vigente al momento de su creación.',
      'regla': 'Función interna + entorno léxico capturado que persiste tras retornar la función externa = Closure.',
      'pasos': 'Identifica la captura persistente del entorno léxico -> Clausura (Closure).'
    }
  },
  {
    'id': 'c62', 'area': 'aplicacion', 'subarea': '3.2 Lenguajes de programación',
    'tema': 'Lenguajes de programación: Polimorfismo paramétrico (Genéricos)',
    'q': 'Una biblioteca define una clase Lista<T> que funciona de manera segura con enteros, cadenas u objetos sin duplicar el código fuente ni perder comprobación de tipos en compilación. ¿Qué mecanismo emplea?',
    'opts': ['Polimorfismo paramétrico (genéricos / templates)', 'Conversión insegura mediante punteros void* sin tipos', 'Herencia múltiple de clases concretas'], 'a': 0,
    'why': 'El polimorfismo paramétrico (genéricos en Java/C#, templates en C++, generics en Rust) parametriza tipos manteniendo seguridad estática y evitando duplicación.',
    'leccion': {
      'concepto': 'Existen distintos tipos de polimorfismo: de subtipo (herencia/interfaces), sobrecarga (ad-hoc) y paramétrico (genéricos).',
      'regla': 'Contenedores parametrizados como Lista<T> o Mapa<K,V> = Polimorfismo paramétrico (genéricos).',
      'pasos': 'La notación <T> con seguridad de tipos en compilación identifica directamente los genéricos.'
    }
  },
  {
    'id': 'c63', 'area': 'aplicacion', 'subarea': '3.2 Lenguajes de programación',
    'tema': 'Lenguajes de programación: Paradigma lógico (Declarativo)',
    'q': 'En un sistema experto escrito en Prolog, el programador declara hechos y reglas de inferencia y el motor busca automáticamente los valores que satisfacen una consulta mediante unificación y backtracking. ¿A qué paradigma pertenece?',
    'opts': ['Paradigma lógico (declarativo)', 'Paradigma imperativo estructurado', 'Paradigma orientado a aspectos'], 'a': 0,
    'why': 'En la programación lógica (Prolog) se especifica el "qué" (hechos y reglas basadas en cláusulas de Horn) en lugar del "cómo" paso a paso, y el motor aplica resolución/unificación.',
    'leccion': {
      'concepto': 'Los paradigmas declarativos (funcional y lógico) describen propiedades de la solución en vez de secuencias de mutaciones de estado.',
      'regla': 'Hechos + reglas + unificación + Prolog = Paradigma lógico.',
      'pasos': 'Asocia Prolog, hechos, reglas y unificación con el paradigma lógico.'
    }
  },
  {
    'id': 'c64', 'area': 'aplicacion', 'subarea': '3.2 Lenguajes de programación',
    'tema': 'Lenguajes de programación: Gestión automática de memoria (Garbage Collection)',
    'q': 'Un servicio desarrollado en Java o Go libera automáticamente objetos en el heap que ya no son alcanzables desde ninguna referencia raíz, evitando fugas por olvido de free(). ¿Qué componente realiza esta tarea?',
    'opts': ['Recolector de basura (Garbage Collector)', 'Enlazador estático (Linker)', 'Preprocesador léxico'], 'a': 0,
    'why': 'El Garbage Collector rastrea el grafo de objetos alcanzables (p. ej. Mark-and-Sweep o generacional) y recupera la memoria del heap de objetos inalcanzables.',
    'leccion': {
      'concepto': 'Los lenguajes gestionan el heap manualmente (C/C++), por propiedad en compilación (Rust) o automáticamente en ejecución mediante Garbage Collection (Java, C#, Go, Python).',
      'regla': 'Liberación automática de objetos inalcanzables en el heap = Recolector de basura (GC).',
      'pasos': 'Objetos sin referencias alcanzables liberados en tiempo de ejecución = Garbage Collector.'
    }
  },
  {
    'id': 'c65', 'area': 'aplicacion', 'subarea': '3.4 Seguridad informática',
    'tema': 'Control de acceso: principio de mínimo privilegio',
    'q': 'Un servicio genera cada noche un informe de ventas. Solo tiene que consultar una vista con los importes por sucursal. ¿Qué permiso debe recibir su cuenta?',
    'opts': ['Lectura de todas las tablas del esquema de ventas', 'Lectura y escritura sobre las tablas que alimentan la vista', 'Lectura únicamente de la vista de importes por sucursal'],
    'a': 2,
    'why': 'Consultar la vista basta para generar el informe. Leer las tablas subyacentes o modificar datos amplía el acceso más allá de la tarea.',
    'leccion': {
      'concepto': 'El principio de mínimo privilegio limita las operaciones y los recursos a los que puede acceder cada identidad.',
      'regla': 'Concede la operación necesaria sobre el recurso más acotado que permita cumplir la tarea.',
      'pasos': 'Identifica la operación de consulta y el recurso que contiene los importes. Comprueba que el permiso se limita a ambos.'
    }
  }
]

print("Aplicacion questions count:", len(APLICACION_QS))
