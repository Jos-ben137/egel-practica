# -*- coding: utf-8 -*-
"""
Área 2: Desarrollo de Software de Base (46 reactivos con lecciones desde cero)
"""

BASE_QS = [
  # --- b01 a b12 originales enriquecidos ---
  {
    'id': 'b01', 'area': 'base', 'tema': 'Arquitectura de computadoras: Von Neumann',
    'q': '¿Qué característica define a la arquitectura de Von Neumann?',
    'opts': ['Programa e instrucciones almacenados en la misma memoria que los datos', 'Uso exclusivo de memoria caché para ejecutar programas', 'Procesamiento paralelo con memoria distribuida por núcleo'], 'a': 0,
    'why': 'El modelo de programa almacenado comparte el espacio de memoria entre instrucciones y datos.',
    'leccion': {
      'concepto': 'La arquitectura Von Neumann unifica datos e instrucciones en el mismo espacio físico de memoria. Ambos viajan por el mismo bus hacia el procesador.',
      'regla': 'Concepto clave: "Programa almacenado". Instrucciones del programa y datos del usuario comparten la misma memoria RAM.',
      'pasos': 'Contrasta con la arquitectura Harvard (que tiene memorias y buses separados para datos e instrucciones).'
    }
  },
  {
    'id': 'b02', 'area': 'base', 'tema': 'Sistemas operativos: Hilos (Threads) vs Procesos',
    'q': 'Los hilos de un mismo proceso comparten:',
    'opts': ['El espacio de memoria del proceso', 'Su propia pila de ejecución', 'El contador de programa'], 'a': 0,
    'why': 'Cada hilo tiene su pila y su contador, pero comparten el espacio de direcciones del proceso.',
    'leccion': {
      'concepto': 'Un proceso es un programa en ejecución con su propio espacio de memoria aislado. Los hilos son sub-tareas dentro de ese proceso que comparten sus variables globales y archivos abiertos.',
      'regla': 'Los hilos comparten: código, datos globales y recursos. Cada hilo tiene propio: ID, contador de programa (PC), registros y pila (stack).',
      'pasos': 'Memoria compartida entre hilos abarata la comunicación, pero exige sincronización (mutex) para no pisarse datos.'
    }
  },
  {
    'id': 'b03', 'area': 'base', 'tema': 'Planificación de CPU: Algoritmos no apropiativos',
    'q': '¿Cuál de los siguientes algoritmos de planificación de CPU es no apropiativo?',
    'opts': ['FCFS (primero en llegar, primero en ser atendido)', 'Round Robin', 'SRTF (tiempo restante más corto)'], 'a': 0,
    'why': 'FCFS deja correr al proceso hasta que termina o se bloquea; no lo interrumpe por tiempo.',
    'leccion': {
      'concepto': 'En un algoritmo no apropiativo (cooperativo), una vez que un proceso toma el procesador, nadie se lo quita hasta que él mismo termina o pide E/S voluntariamente.',
      'regla': 'FCFS y SJF no apropiativo no expulsan al proceso. Round Robin (por temporizador/cuanto) y SRTF (al llegar un proceso con menor tiempo restante) son apropiativos.',
      'pasos': 'Asocia: FCFS = No apropiativo (como una fila en la que nadie te quita tu turno a mitad de atención).'
    }
  },
  {
    'id': 'b04', 'area': 'base', 'tema': 'Gestión de memoria: Memoria virtual',
    'q': 'La memoria virtual permite:',
    'opts': ['Ejecutar programas más grandes que la memoria física disponible', 'Eliminar por completo la fragmentación interna', 'Duplicar la velocidad del disco duro'], 'a': 0,
    'why': 'El sistema paginado combina RAM y disco para ampliar el espacio de direcciones visible al proceso.',
    'leccion': {
      'concepto': 'La memoria virtual hace creer a cada programa que tiene toda la memoria para él solo. El sistema operativo mantiene en RAM solo las partes activas y guarda el resto en disco (swap).',
      'regla': 'Beneficio principal de la memoria virtual: ejecutar procesos cuyo tamaño total supera la cantidad de memoria física (RAM) disponible.',
      'pasos': 'Memoria virtual = ilusión de memoria ilimitada mediante combinación de RAM y almacenamiento secundario.'
    }
  },
  {
    'id': 'b05', 'area': 'base', 'tema': 'Interbloqueos (Deadlocks): Condiciones de Coffman',
    'q': '¿Cuál de las siguientes es una condición necesaria para que ocurra un interbloqueo?',
    'opts': ['Espera circular entre procesos', 'Fragmentación externa de memoria', 'Reemplazo de páginas por LRU'], 'a': 0,
    'why': 'El interbloqueo requiere exclusión mutua, retención y espera, no apropiación y espera circular.',
    'leccion': {
      'concepto': 'Un interbloqueo ocurre cuando dos o más procesos están congelados para siempre esperando recursos que el otro retiene (ej. A tiene el archivo 1 y espera el 2; B tiene el 2 y espera el 1).',
      'regla': 'Las 4 condiciones de Coffman: 1) Exclusión mutua, 2) Retención y espera, 3) No apropiación, 4) Espera circular. Si rompes una sola, no hay deadlock.',
      'pasos': 'Busca una de las 4 condiciones de Coffman en las opciones: la espera circular es fundamental.'
    }
  },
  {
    'id': 'b06', 'area': 'base', 'tema': 'Fases del compilador: Análisis sintáctico',
    'q': 'En un compilador, la fase que verifica que la secuencia de tokens respete la gramática del lenguaje se denomina:',
    'opts': ['Análisis léxico', 'Análisis sintáctico', 'Análisis semántico'], 'a': 1,
    'why': 'El analizador sintáctico construye el árbol de derivación y detecta errores de estructura.',
    'leccion': {
      'concepto': 'El análisis léxico lee caracteres y crea tokens (palabras). El análisis sintáctico toma esos tokens y verifica que formen oraciones gramaticalmente válidas según las reglas del lenguaje (ej. que un if tenga sus paréntesis).',
      'regla': 'Léxico = tokens válidos. Sintáctico = gramática y árbol sintáctico (AST). Semántico = tipos de datos y congruencia de variables.',
      'pasos': '"Respetar la gramática del lenguaje" = Análisis Sintáctico (Parser).'
    }
  },
  {
    'id': 'b07', 'area': 'base', 'tema': 'Teoría de autómatas: Autómata Finito Determinista (AFD)',
    'q': 'Un autómata finito determinista reconoce exactamente los lenguajes:',
    'opts': ['Regulares', 'Libres de contexto', 'Recursivamente enumerables'], 'a': 0,
    'why': 'Los autómatas finitos equivalen a las expresiones regulares y a los lenguajes regulares.',
    'leccion': {
      'concepto': 'Un autómata finito tiene una memoria fija (estados) y transiciones con símbolos de entrada. No tiene memoria auxiliar para apilar símbolos.',
      'regla': 'Equivalencia de Chomsky Tipo 3: Expresiones Regulares ≡ Autómatas Finitos (AFD/AFND) ≡ Lenguajes Regulares.',
      'pasos': 'Autómata finito = Lenguajes Regulares. Autómata de pila = Libres de contexto. Máquina de Turing = Recursivamente enumerables.'
    }
  },
  {
    'id': 'b08', 'area': 'base', 'tema': 'Expresiones regulares: Cerradura de Kleene (*)',
    'q': 'En una expresión regular, el operador * (asterisco) significa:',
    'opts': ['Una o más repeticiones', 'Cero o más repeticiones', 'Exactamente una repetición'], 'a': 1,
    'why': 'El cierre de Kleene admite cero ocurrencias; el signo + exige al menos una.',
    'leccion': {
      'concepto': 'En expresiones regulares, el asterisco * (cerradura de Kleene) indica que el patrón anterior puede no aparecer nunca, aparecer una vez o repetirse infinitas veces.',
      'regla': '* (asterisco) = 0 o más veces. + (más) = 1 o más veces. ? (interrogación) = 0 o 1 vez (opcional).',
      'pasos': 'Kleene * siempre incluye la cadena vacía (cero repeticiones).'
    }
  },
  {
    'id': 'b09', 'area': 'base', 'tema': 'Jerarquía de Chomsky: Máquinas de Turing',
    'q': '¿Qué modelo de cómputo reconoce los lenguajes recursivamente enumerables?',
    'opts': ['Autómata finito determinista', 'Autómata de pila', 'Máquina de Turing'], 'a': 2,
    'why': 'La máquina de Turing es el modelo más potente de la jerarquía de Chomsky.',
    'leccion': {
      'concepto': 'La Máquina de Turing tiene una cinta infinita donde puede leer y escribir moviéndose a la izquierda o derecha. Modela todo lo que cualquier computadora moderna puede calcular.',
      'regla': 'Lenguajes recursivamente enumerables (Tipo 0) son reconocidos exclusivamente por Máquinas de Turing.',
      'pasos': 'Es el nivel más alto de la jerarquía de Chomsky; puede resolver cualquier algoritmo computable.'
    }
  },
  {
    'id': 'b10', 'area': 'base', 'tema': 'Modelo OSI: Capa de Red',
    'q': 'El enrutamiento de paquetes entre redes distintas corresponde a la capa:',
    'opts': ['De enlace de datos', 'De red', 'De transporte'], 'a': 1,
    'why': 'La capa de red (nivel 3 del modelo OSI) se encarga del direccionamiento lógico y el enrutamiento.',
    'leccion': {
      'concepto': 'La capa de red (capa 3) se encarga de que los paquetes viajen desde el origen hasta el destino a través de routers intermedios en diferentes redes conectadas.',
      'regla': 'Capa 2 (Enlace) = switches, tramas, direcciones MAC locales. Capa 3 (Red) = routers, paquetes, direcciones IP globales y enrutamiento.',
      'pasos': '"Enrutamiento entre redes distintas e IP" = siempre Capa de Red.'
    }
  },
  {
    'id': 'b11', 'area': 'base', 'tema': 'Protocolos de transporte: TCP vs UDP',
    'q': '¿Qué protocolo de transporte es orientado a conexión y garantiza la entrega ordenada?',
    'opts': ['TCP', 'UDP', 'ICMP'], 'a': 0,
    'why': 'TCP establece conexión, confirma recepción y reordena segmentos; UDP no garantiza entrega.',
    'leccion': {
      'concepto': 'TCP (Transmission Control Protocol) es como una llamada telefónica formal: primero saluda y se conecta, verifica que cada mensaje se escuche bien y reenvía lo que se perdió. UDP es como mandar una postal: la lanzas sin saber si llegó.',
      'regla': 'TCP = orientado a conexión, confiable, control de flujo y entrega ordenada. UDP = sin conexión, rápido, sin garantías (usado en streaming y videojuegos).',
      'pasos': 'Garantía de entrega y orden = TCP.'
    }
  },
  {
    'id': 'b12', 'area': 'base', 'tema': 'Servicios de red: Sistema de Nombres de Dominio (DNS)',
    'q': 'La función principal del servicio DNS es:',
    'opts': ['Traducir nombres de dominio a direcciones IP', 'Asignar direcciones MAC a cada equipo', 'Cifrar el tráfico entre cliente y servidor'], 'a': 0,
    'why': 'DNS es el sistema de nombres de dominio: resuelve nombres legibles a direcciones numéricas.',
    'leccion': {
      'concepto': 'DNS funciona como la agenda telefónica de Internet: los humanos recuerdan nombres como "google.com", pero los routers necesitan direcciones IP numéricas como "142.250.190.46".',
      'regla': 'DNS (Domain Name System) resuelve nombres de dominio legibles a direcciones IP numéricas.',
      'pasos': 'La asignación de IPs automáticas la hace DHCP; la traducción de nombre a IP la hace DNS.'
    }
  },

  # --- NUEVOS REACTIVOS SOFTWARE DE BASE (b13 a b36) ---
  {
    'id': 'b13', 'area': 'base', 'tema': 'Arquitectura de procesadores: Harvard vs Von Neumann',
    'q': '¿Qué ventaja principal ofrece la arquitectura Harvard sobre la arquitectura Von Neumann?',
    'opts': ['Permite acceder simultáneamente a instrucciones y datos mediante buses separados', 'Utiliza un único bus compartido para reducir costos de fabricación', 'Elimina la necesidad de memorias caché en el microprocesador'], 'a': 0,
    'why': 'Al tener caminos independientes para código y datos, el procesador puede leer la siguiente instrucción mientras lee o escribe datos.',
    'leccion': {
      'concepto': 'En Von Neumann hay un cuello de botella porque datos e instrucciones compiten por el mismo bus. La arquitectura Harvard separa físicamente la memoria y los buses de instrucciones y datos.',
      'regla': 'Harvard = buses separados para instrucciones y datos (permite acceso simultáneo). Von Neumann = memoria y bus compartidos.',
      'pasos': 'Ventaja de Harvard: elimina el cuello de botella de Von Neumann al procesar código y datos en paralelo.'
    }
  },
  {
    'id': 'b14', 'area': 'base', 'tema': 'Ciclo de instrucción: Contador de Programa (PC)',
    'q': 'En la arquitectura del CPU, la función del registro Contador de Programa (PC) es:',
    'opts': ['Almacenar la dirección de memoria de la siguiente instrucción a ejecutar', 'Contar la cantidad total de ciclos de reloj consumidos por el proceso', 'Guardar el resultado aritmético de la última operación de la ALU'], 'a': 0,
    'why': 'El PC apunta a la instrucción que será buscada en la fase de Fetch y se incrementa automáticamente.',
    'leccion': {
      'concepto': 'El procesador sigue un ciclo continuo: Buscar (Fetch), Decodificar (Decode) y Ejecutar (Execute). El Contador de Programa (PC) es el dedo que apunta a qué instrucción del código le toca el turno.',
      'regla': 'PC (Program Counter) = guarda la dirección de memoria de la PRÓXIMA instrucción a ejecutar.',
      'pasos': 'No cuenta ciclos ni instrucciones ejecutadas; es un puntero de memoria a la siguiente instrucción.'
    }
  },
  {
    'id': 'b15', 'area': 'base', 'tema': 'Gestión de memoria: Paginación vs Segmentación',
    'q': 'La diferencia fundamental entre la paginación y la segmentación en sistemas operativos es que:',
    'opts': ['La paginación divide la memoria en bloques de tamaño fijo; la segmentación la divide en bloques lógicos de tamaño variable', 'La paginación genera fragmentación externa, mientras que la segmentación la elimina', 'La segmentación es invisible para el compilador y programador, mientras que la paginación es explícita'], 'a': 0,
    'why': 'La paginación divide la memoria lógica en páginas y la memoria física en marcos de tamaño fijo gestionados por el hardware; los segmentos reflejan la estructura lógica del programa (funciones, datos, pila).',
    'leccion': {
      'concepto': 'Paginación divide la memoria en marcos iguales (ej. 4 KB) como hojas de un cuaderno. Segmentación divide según la lógica del código (código, variables, pila) en pedazos de tamaños distintos.',
      'regla': 'Paginación = tamaño FIJO (produce fragmentación interna). Segmentación = tamaño VARIABLE lógico (produce fragmentación externa).',
      'pasos': 'Páginas = tamaño fijo del hardware. Segmentos = tamaño variable lógico del programa.'
    }
  },
  {
    'id': 'b16', 'area': 'base', 'tema': 'Memoria virtual: Hiperpaginación (Thrashing)',
    'q': 'El fenómeno de hiperpaginación (thrashing) en un sistema operativo ocurre cuando:',
    'opts': ['El sistema pasa más tiempo intercambiando páginas entre RAM y disco que ejecutando instrucciones útiles', 'La memoria RAM se llena de virus que corrompen la tabla de páginas', 'Un proceso intenta escribir en una página de memoria de solo lectura'], 'a': 0,
    'why': 'Ocurre cuando la suma de los conjuntos de trabajo de los procesos activos supera la memoria física disponible.',
    'leccion': {
      'concepto': 'Imagina tener tantos programas abiertos que la RAM no puede mantener lo básico de ninguno. La computadora se congela porque el disco duro se la pasa metiendo y sacando páginas sin avanzar trabajo real.',
      'regla': 'Thrashing (hiperpaginación) = el CPU cae a rendimiento casi cero porque pasa el 99% del tiempo esperando operaciones de E/S de paginación.',
      'pasos': 'Causa: grado de multiprogramación demasiado alto. Solución: suspender algunos procesos temporalmente.'
    }
  },
  {
    'id': 'b17', 'area': 'base', 'tema': 'Memoria virtual: Translation Lookaside Buffer (TLB)',
    'q': 'La función principal del TLB (Translation Lookaside Buffer) es:',
    'opts': ['Actuar como una memoria caché rápida para la traducción de direcciones virtuales a físicas', 'Almacenar las páginas de memoria de procesos terminados', 'Cifrar los accesos a la memoria principal para evitar ataques de desbordamiento'], 'a': 0,
    'why': 'Evita tener que consultar la tabla de páginas en memoria RAM en cada acceso, acelerando la traducción de direcciones.',
    'leccion': {
      'concepto': 'Cada vez que el CPU busca una dirección virtual, debe consultar la tabla de páginas en RAM. Para no hacer dos viajes a RAM por cada dato, el TLB guarda en caché de hardware las últimas traducciones usadas.',
      'regla': 'TLB = caché de alta velocidad dentro del CPU para la traducción de direcciones de memoria (página virtual -> marco físico).',
      'pasos': 'Acierto en TLB (TLB Hit) = traducción instantánea en 1 ciclo de reloj.'
    }
  },
  {
    'id': 'b18', 'area': 'base', 'tema': 'Reemplazo de páginas: Algoritmo óptimo de Belady',
    'q': 'El algoritmo óptimo de reemplazo de páginas (OPT de Belady) selecciona para ser reemplazada la página que:',
    'opts': ['No será utilizada durante el período de tiempo más largo en el futuro', 'Llegó primero a la memoria física (más antigua)', 'Ha sido referenciada con menor frecuencia en el pasado'], 'a': 0,
    'why': 'Garantiza el menor número posible de fallos de página, aunque es irrealizable en la práctica porque requiere conocer el futuro.',
    'leccion': {
      'concepto': 'El algoritmo óptimo mira hacia el futuro y dice: "de todas las páginas en RAM, ¿cuál es la que tardará más tiempo en volver a usarse?". Esa es la que desaloja.',
      'regla': 'El algoritmo óptimo de Belady tiene la tasa de fallos de página teórica más baja posible, pero sirve solo como punto de comparación porque un SO no puede predecir el futuro.',
      'pasos': 'Óptimo = mira el futuro más lejano. LRU = mira el pasado reciente intentando imitar al óptimo.'
    }
  },
  {
    'id': 'b19', 'area': 'base', 'tema': 'Planificación de CPU: Round Robin y tamaño del cuanto',
    'q': 'En el algoritmo de planificación Round Robin, si el cuanto de tiempo (quantum) se define extremadamente grande:',
    'opts': ['El comportamiento degenera en el algoritmo FCFS (FIFO)', 'El tiempo de respuesta para procesos cortos mejora significativamente', 'El sistema operativo colapsa por sobrecarga en el cambio de contexto'], 'a': 0,
    'why': 'Si el cuanto es más largo que la ráfaga de CPU de los procesos, ninguno es interrumpido y corren por orden de llegada.',
    'leccion': {
      'concepto': 'Round Robin da a cada proceso un turno fijo (cuanto). Si el turno es de 10 segundos pero los procesos duran 2 segundos, cada proceso terminará completo sin interrupciones.',
      'regla': 'Quantum muy grande -> degenera en FCFS. Quantum muy pequeño -> sobrecarga excesiva (overhead) por constantes cambios de contexto.',
      'pasos': 'El tamaño del quantum debe equilibrar respuesta interactiva y costo del cambio de contexto.'
    }
  },
  {
    'id': 'b20', 'area': 'base', 'tema': 'Planificación de CPU: SJF y riesgo de inanición',
    'q': 'Una desventaja fundamental del algoritmo SJF (Shortest Job First) es que puede provocar:',
    'opts': ['Inanición (starvation) de los procesos con ráfagas de CPU largas', 'Sobrecarga de cambios de contexto por división en cuantos fijos', 'Fragmentación interna en la memoria caché del procesador'], 'a': 0,
    'why': 'Si continúan llegando procesos cortos, los procesos largos nunca obtienen tiempo de procesador.',
    'leccion': {
      'concepto': 'SJF siempre atiende primero al proceso más rápido. Si no paran de llegar procesos que duran 1 milisegundo, un proceso que dura 1 minuto se queda esperando eternamente sin ser atendido.',
      'regla': 'Inanición (Starvation): situación donde un proceso listo nunca se ejecuta porque otros siempre tienen mayor prioridad. Se soluciona con "envejecimiento" (aging).',
      'pasos': 'Asocia: SJF = óptimo en tiempo de espera promedio, pero sufre de inanición en procesos largos.'
    }
  },
  {
    'id': 'b21', 'area': 'base', 'tema': 'Interbloqueo: Algoritmo del Banquero de Dijkstra',
    'q': 'El algoritmo del Banquero de Dijkstra se utiliza en sistemas operativos para:',
    'opts': ['Evitar interbloqueos asegurando que el sistema permanezca en un estado seguro', 'Detectar y eliminar malware bancario en memoria kernel', 'Asignar automáticamente crédito de cuotas de disco a usuarios'], 'a': 0,
    'why': 'Verifica si conceder una solicitud de recursos deja al sistema en un estado seguro capaz de evitar un interbloqueo.',
    'leccion': {
      'concepto': 'Como un banquero prudente que no presta todo su efectivo si no puede garantizar que todos los clientes concluyan sus negocios, este algoritmo solo asigna un recurso si existe una secuencia segura para terminar todos los procesos.',
      'regla': 'Algoritmo del Banquero = EVITACIÓN de Deadlocks mediante verificación de "estado seguro".',
      'pasos': 'Busca: "Banquero de Dijkstra" = "Evitación de interbloqueos / estado seguro".'
    }
  },
  {
    'id': 'b22', 'area': 'base', 'tema': 'Sincronización: Semáforos contadores vs Mutex',
    'q': 'A diferencia de un Mutex binario, un semáforo contador se utiliza principalmente para:',
    'opts': ['Controlar el acceso a un conjunto de N instancias idénticas de un recurso disponible', 'Garantizar que solo un hilo a la vez acceda a la sección crítica', 'Evitar la necesidad de operaciones atómicas en hardware'], 'a': 0,
    'why': 'El valor entero del semáforo indica cuántos recursos libres quedan (wait decrementa, signal incrementa).',
    'leccion': {
      'concepto': 'Un Mutex es una llave para un solo baño (solo 1 persona entra). Un semáforo contador es un despachador para un estacionamiento de N cajones: entra un auto y decrementa el contador; sale uno y lo incrementa.',
      'regla': 'Mutex = valor 0 o 1 (exclusión mutua estricta). Semáforo contador = valor N entero (gestiona N unidades de un recurso).',
      'pasos': 'Semáforo contador = N recursos disponibles.'
    }
  },
  {
    'id': 'b23', 'area': 'base', 'tema': 'Sistemas de almacenamiento: RAID 5',
    'q': '¿Qué configuración caracteriza a un arreglo de discos RAID 5?',
    'opts': ['División de datos a nivel de bloques con paridad distribuida entre todos los discos', 'Copia espejo exacta de un disco en otro sin cálculo de paridad', 'División simple de datos sin ninguna redundancia ni tolerancia a fallos'], 'a': 0,
    'why': 'RAID 5 tolera el fallo de 1 disco sin perder datos gracias a la paridad repartida; requiere mínimo 3 discos.',
    'leccion': {
      'concepto': 'RAID 5 reparte los datos entre varios discos y calcula un bloque de paridad matemática (XOR). Si un disco se quema, los datos que estaban en él se reconstruyen matemáticamente a partir de los demás.',
      'regla': 'RAID 0 = solo velocidad (sin paridad, 0 tolerancia). RAID 1 = espejo (50% desperdiciado). RAID 5 = paridad distribuida (tolera fallo de 1 disco, requiere min 3 discos).',
      'pasos': 'Palabras clave: "paridad distribuida" y "tolera fallo de 1 disco" = RAID 5.'
    }
  },
  {
    'id': 'b24', 'area': 'base', 'tema': 'Compiladores: Estructura de la Tabla de Símbolos',
    'q': 'En la construcción de un compilador, la Tabla de Símbolos cumple la función de:',
    'opts': ['Almacenar información sobre identificadores: tipos, ámbitos y direcciones de memoria', 'Generar el código binario final directamente a partir de caracteres fuente', 'Contar la cantidad de líneas de código para optimizar el ejecutable'], 'a': 0,
    'why': 'Se crea en el análisis léxico y es consultada y actualizada en todas las fases para verificar tipos y alcances.',
    'leccion': {
      'concepto': 'La tabla de símbolos es el directorio telefónico del compilador: cada vez que ve una variable o función, anota su nombre, tipo de dato (int, float), si es local o global, y dónde se guardará.',
      'regla': 'La Tabla de Símbolos acompaña a TODAS las fases del compilador para validación semántica y generación de código.',
      'pasos': 'Identificadores + Tipos + Ámbito (scope) = Tabla de Símbolos.'
    }
  },
  {
    'id': 'b25', 'area': 'base', 'tema': 'Compiladores: Análisis sintáctico LL vs LR',
    'q': 'Los analizadores sintácticos ascendentes tipo LR(k) se distinguen de los descendentes LL(k) porque:',
    'opts': ['Construyen el árbol sintáctico desde las hojas hacia la raíz mediante desplazamientos y reducciones', 'Empiezan por el símbolo inicial de la gramática y derivan hacia las hojas', 'Solo pueden reconocer lenguajes regulares definidos con expresiones regulares'], 'a': 0,
    'why': 'LR recorre la entrada de izquierda a derecha (L) construyendo una derivación más a la derecha en orden inverso (R) de abajo hacia arriba.',
    'leccion': {
      'concepto': 'Un parser descendente (LL) empieza en la raíz de la gramática y trata de predecir las hojas. Un parser ascendente (LR) empieza leyendo las hojas (código fuente) y va reduciendo grupos hacia la raíz.',
      'regla': 'LL = Descendente (Top-down, desde la raíz). LR = Ascendente (Bottom-up, desde las hojas con shift-reduce; es más potente).',
      'pasos': 'Ascendente = LR (Bottom-up). Descendente = LL (Top-down).'
    }
  },
  {
    'id': 'b26', 'area': 'base', 'tema': 'Compiladores: Código de Tres Direcciones (TAC)',
    'q': 'El Código de Tres Direcciones (TAC) se utiliza en los compiladores como:',
    'opts': ['Una representación intermedia donde cada instrucción tiene como máximo un operador y tres direcciones', 'Un protocolo de red para enlazar librerías remotas durante la compilación', 'Un sistema de direccionamiento exclusivo para microcontroladores de 8 bits'], 'a': 0,
    'why': 'Facilita la optimización independiente de la máquina antes de generar el código ensamblador final (ej. x = y + z).',
    'leccion': {
      'concepto': 'El compilador descompone expresiones complejas como x = a + b * c en pasos atómicos simples: t1 = b * c; t2 = a + t1; x = t2. Cada paso tiene a lo sumo 3 componentes (resultado y 2 operandos).',
      'regla': 'Código de Tres Direcciones (TAC) = representación intermedia (IR) independiente de la arquitectura del procesador.',
      'pasos': 'Busca: "Representación intermedia con máximo un operador y tres direcciones".'
    }
  },
  {
    'id': 'b27', 'area': 'base', 'tema': 'Jerarquía de Chomsky: Gramáticas libres de contexto',
    'q': 'En la jerarquía de Chomsky, los lenguajes libres de contexto (Tipo 2) son reconocidos por:',
    'opts': ['Autómatas de pila (Pushdown Automata)', 'Autómatas finitos deterministas', 'Compuertas lógicas combinacionales sin memoria'], 'a': 0,
    'why': 'Necesitan una pila (LIFO) para recordar emparejamientos y anidamientos (como paréntesis balanceados).',
    'leccion': {
      'concepto': 'Los lenguajes de programación necesitan verificar estructuras anidadas (ej. abrir y cerrar llaves {}). Un autómata finito no tiene memoria para contar; necesita una pila para recordar cuántas llaves ha abierto.',
      'regla': 'Lenguajes Tipo 2 (Libres de contexto) ≡ Gramáticas Libres de Contexto ≡ Autómatas con Pila (PDA).',
      'pasos': 'Tipo 3 (Regulares) = Autómata Finito. Tipo 2 (Libres de contexto) = Autómata con Pila. Tipo 0 = Máquina de Turing.'
    }
  },
  {
    'id': 'b28', 'area': 'base', 'tema': 'Modelo OSI: Capa de Enlace de Datos',
    'q': 'La función principal de la Capa de Enlace de Datos (capa 2 del modelo OSI) es:',
    'opts': ['Garantizar la transmisión confiable de tramas entre dos nodos directamente conectados en el mismo medio físico', 'Traducir nombres de dominio a direcciones IP públicas', 'Establecer y sincronizar sesiones de usuario en la aplicación web'], 'a': 0,
    'why': 'Empaqueta bits en tramas (framing), maneja direcciones MAC y controla el acceso al medio físico.',
    'leccion': {
      'concepto': 'La capa de enlace toma los bits de la capa física y los agrupa en paquetes locales llamados "tramas" (frames), usando direcciones físicas MAC para comunicarse entre equipos conectados al mismo switch o cable.',
      'regla': 'Capa 2 (Enlace de datos) = Tramas (Frames), switches, direcciones MAC y detección de errores locales con CRC.',
      'pasos': 'PDU de capa 2 = Trama. Unidad de direccionamiento = MAC address.'
    }
  },
  {
    'id': 'b29', 'area': 'base', 'tema': 'Redes de computadoras: Cálculo de subredes IPv4 (CIDR)',
    'q': 'Dada la red IPv4 192.168.1.0/26, ¿cuántas direcciones IP utilizables para hosts ofrece cada subred?',
    'opts': ['62 direcciones', '64 direcciones', '30 direcciones'], 'a': 0,
    'why': 'Una máscara /26 deja 32 - 26 = 6 bits para host: 2⁶ = 64 direcciones totales menos red y broadcast = 62 útiles.',
    'leccion': {
      'concepto': 'Una dirección IPv4 tiene 32 bits. Si la máscara es /26, 26 bits son de red y quedan 6 bits para los equipos (hosts).',
      'regla': 'Fórmula de hosts utilizables: 2^(32 - prefijo) - 2. Para /26: 2⁶ - 2 = 64 - 2 = 62 hosts.',
      'pasos': 'Siempre se restan 2: la primera dirección es el identificador de la Red y la última es el Broadcast.'
    }
  },
  {
    'id': 'b30', 'area': 'base', 'tema': 'Protocolos de transporte: Apretón de manos de 3 vías de TCP',
    'q': 'El Three-Way Handshake para establecer una conexión TCP utiliza la secuencia de banderas:',
    'opts': ['SYN -> SYN-ACK -> ACK', 'ACK -> SYN -> FIN', 'CONNECT -> ACCEPT -> READY'], 'a': 0,
    'why': 'El cliente envía SYN, el servidor responde con SYN y confirma con ACK, y el cliente finaliza con ACK.',
    'leccion': {
      'concepto': 'Antes de mandar datos, TCP se asegura de que ambos extremos estén listos sincronizando números de secuencia: 1. Cliente: "¿Nos conectamos? (SYN)". 2. Servidor: "Sí, de acuerdo (ACK), ¿tú listo? (SYN)". 3. Cliente: "Listo (ACK)".',
      'regla': 'Secuencia estricta de inicio TCP: SYN -> SYN-ACK -> ACK.',
      'pasos': 'Memoriza el trío: SYN (sincronizar), SYN-ACK (sincronizar y confirmar), ACK (confirmar).'
    }
  },
  {
    'id': 'b31', 'area': 'base', 'tema': 'Protocolos de red: Protocolo ARP (Address Resolution Protocol)',
    'q': '¿Cuál es el propósito del protocolo ARP en una red de área local?',
    'opts': ['Obtener la dirección MAC física correspondiente a una dirección IP conocida', 'Asignar automáticamente puertas de enlace predeterminadas mediante broadcast', 'Traducir nombres de dominio a URLs de servidores web'], 'a': 0,
    'why': 'Pregunta por broadcast "¿Quién tiene esta IP?" y el dueño responde con su dirección MAC física.',
    'leccion': {
      'concepto': 'Para mandar un paquete por el cable Ethernet, tu computadora sabe la IP de destino pero necesita saber la dirección física MAC de la tarjeta de red del destinatario. ARP grita en la red: "¿Quién tiene la IP 192.168.1.50? Dime tu MAC".',
      'regla': 'ARP = traduce IP lógica -> MAC física. RARP = traduce MAC física -> IP.',
      'pasos': 'Si conoces la IP y necesitas la MAC en la LAN: la respuesta es ARP.'
    }
  },
  {
    'id': 'b32', 'area': 'base', 'tema': 'Protocolos de configuración de red: DHCP (DORA)',
    'q': 'Las cuatro fases sucesivas del protocolo DHCP para asignar una IP dinámica a un cliente son:',
    'opts': ['Discover, Offer, Request, Acknowledge (DORA)', 'Detect, Open, Route, Allocate', 'Download, Operate, Release, Assign'], 'a': 0,
    'why': 'El cliente descubre servidores (Discover), recibe oferta (Offer), solicita la IP (Request) y el servidor confirma (Ack).',
    'leccion': {
      'concepto': 'Cuando tu laptop se conecta a un Wi-Fi, no tiene IP. Aplica el ciclo DORA: 1) Discover: "¿Hay algún DHCP?", 2) Offer: "Tengo la 192.168.1.15", 3) Request: "La quiero, resérvamela", 4) Ack: "Confirmado, es tuya por 24 horas".',
      'regla': 'Acrónimo nemotécnico del EGEL: D-O-R-A (Discover, Offer, Request, Acknowledge).',
      'pasos': 'DHCP asigna configuración IP automática mediante las 4 fases DORA.'
    }
  },
  {
    'id': 'b33', 'area': 'base', 'tema': 'Diagnóstico de redes: ICMP y traceroute',
    'q': 'La herramienta traceroute determina los routers intermedios hacia un destino mediante:',
    'opts': ['El envío de paquetes con valores incrementales del campo TTL (Time to Live) esperando respuestas ICMP Time Exceeded', 'Consultas SNMP directas a la base de datos de cada proveedor de telecomunicaciones', 'El análisis de cabeceras TCP con la bandera URG activada'], 'a': 0,
    'why': 'Cada router decrementa el TTL en 1; cuando llega a 0, descarta el paquete y devuelve un ICMP tipo 11 al emisor.',
    'leccion': {
      'concepto': 'El campo TTL es un contador que evita que un paquete viaje en círculos por siempre. Traceroute manda un paquete con TTL=1 (muere en el 1er router), luego TTL=2 (muere en el 2do router), y así descubre cada salto.',
      'regla': 'Traceroute = paquetes con TTL incremental + mensajes ICMP "Time to Live exceeded".',
      'pasos': 'El router que descarta el paquete con TTL=0 se ve obligado a responder quién es con un mensaje ICMP.'
    }
  },
  {
    'id': 'b34', 'area': 'base', 'tema': 'Protocolos de enrutamiento: OSPF vs BGP',
    'q': 'El protocolo OSPF es clasificado como un protocolo de enrutamiento:',
    'opts': ['Interior (IGP) basado en el algoritmo de estado de enlace (Dijkstra)', 'Exterior (EGP) basado en vector de distancias para interconectar países', 'De difusión no enrutable exclusivo para redes locales token ring'], 'a': 0,
    'why': 'OSPF opera dentro de un sistema autónomo (AS) compartiendo el mapa completo de la red para calcular caminos mínimos.',
    'leccion': {
      'concepto': 'Dentro de una empresa o campus (Sistema Autónomo), OSPF comparte el estado de todos los enlaces y usa el algoritmo de Dijkstra para calcular la ruta más rápida.',
      'regla': 'OSPF = IGP (Interior Gateway Protocol) de estado de enlace (Link-State). BGP = EGP (Exterior Gateway Protocol) entre diferentes sistemas autónomos en Internet.',
      'pasos': 'Interior + Estado de enlace = OSPF. Exterior + Vector de caminos = BGP.'
    }
  },
  {
    'id': 'b35', 'area': 'base', 'tema': 'Seguridad de red: Firewall con estado (Stateful)',
    'q': 'La ventaja principal de un firewall con inspección de estado (stateful inspection) frente a uno sin estado es que:',
    'opts': ['Supervisa el ciclo de vida completo de cada conexión y permite automáticamente los paquetes de retorno legítimos', 'Modifica el contenido de los paquetes HTTP para bloquear inyecciones SQL', 'Cifra todo el tráfico de la red local mediante túneles IPsec obligatorios'], 'a': 0,
    'why': 'Mantiene una tabla de conexiones activas; si tú solicitaste una web, sabe que la respuesta entrante es esperada y la deja pasar.',
    'leccion': {
      'concepto': 'Un firewall sin estado revisa paquete por paquete de forma aislada. Un firewall con estado (Stateful) recuerda el contexto: si tu computadora inició una conexión hacia afuera, permite que las respuestas de ese servidor entren sin abrir puertos indiscriminadamente.',
      'regla': 'Firewall Stateful = mantiene tabla de estados de conexión (SYN, ESTABLISHED) y valida paquetes dentro de sesiones activas.',
      'pasos': 'Inspección de estado = recuerda quién inició la conversación y autoriza el tráfico de respuesta.'
    }
  },
  {
    'id': 'b36', 'area': 'base', 'tema': 'Estructura de capas: Modelo OSI de 7 capas',
    'q': '¿Cuál es el orden descendente correcto de las 7 capas del modelo OSI desde el usuario hasta el cable?',
    'opts': ['Aplicación, Presentación, Sesión, Transporte, Red, Enlace de datos, Física', 'Física, Enlace de datos, Red, Transporte, Sesión, Presentación, Aplicación', 'Aplicación, Transporte, Red, Internet, Enlace, Hardware, Física'], 'a': 0,
    'why': 'Las capas van de la 7 (Aplicación, interfaz con el usuario) a la 1 (Física, transmisión de bits por el medio).',
    'leccion': {
      'concepto': 'El modelo OSI organiza la comunicación de datos en 7 capas jerárquicas estandarizadas por ISO.',
      'regla': 'De arriba (7) a abajo (1): Aplicación -> Presentación -> Sesión -> Transporte -> Red -> Enlace de datos -> Física.',
      'pasos': 'Mnemotecnia clásica (7 a 1): "A Paso Seguro Tu Red Es Fácil" (A-P-S-T-R-E-F).'
    }
  },
  {
    'id': 'b37', 'area': 'base', 'tema': 'Interfaces humano-computadora (HCI): Visibilidad y retroalimentación',
    'q': 'En el diseño de interfaces humano-computadora (HCI), ¿qué principio garantiza que el usuario sepa en todo momento qué ocurre en el sistema tras ejecutar una acción prolongada?',
    'opts': ['Visibilidad del estado del sistema mediante retroalimentación oportuna', 'Ofuscación de mensajes técnicos para ocultar retrasos', 'Aumento de la densidad de controles en pantalla'], 'a': 0,
    'why': 'La retroalimentación oportuna (barras de progreso, indicadores de carga, confirmaciones) reduce la incertidumbre y errores del usuario.',
    'leccion': {
      'concepto': 'La interacción humano-computadora (HCI) estudia cómo diseñar interfaces claras, eficientes y centradas en las capacidades cognitivas del usuario.',
      'regla': 'Principio fundamental de HCI: el sistema siempre debe informar al usuario qué está haciendo mediante retroalimentación visible en un tiempo razonable.',
      'pasos': 'Busca la opción que proporcione visibilidad del estado y retroalimentación al usuario.'
    }
  },
  {
    'id': 'b38', 'area': 'base', 'tema': 'Sistemas de archivos: Inodos y bitácora (Journaling)',
    'q': '¿Cuál es el propósito principal del registro por bitácora (journaling) en sistemas de archivos modernos como ext4 o NTFS?',
    'opts': ['Mantener la consistencia del sistema de archivos y acelerar la recuperación tras un fallo eléctrico', 'Comprimir automáticamente todos los archivos del usuario', 'Eliminar la necesidad de tablas de particiones en el disco'], 'a': 0,
    'why': 'El journaling escribe los cambios de metadatos en una bitácora antes de aplicarlos al disco, evitando corrupción estructural ante apagones.',
    'leccion': {
      'concepto': 'Un sistema de archivos con journaling anota primero en un diario (log) las operaciones que va a realizar antes de modificar la estructura final del disco.',
      'regla': 'Journaling = recuperación rápida y consistencia tras fallos. Inodo = estructura que guarda metadatos y punteros a bloques (sin el nombre del archivo).',
      'pasos': 'Asocia journaling con consistencia y recuperación ante fallos inesperados.'
    }
  },
  {
    'id': 'b39', 'area': 'base', 'tema': 'Teoría de autómatas: Autómata de Pila (PDA)',
    'q': '¿Qué modelo de autómata es necesario para reconocer el lenguaje libre de contexto L = {aⁿbⁿ | n ≥ 1}, donde se debe comprobar que hay la misma cantidad de "a" que de "b"?',
    'opts': ['Autómata Finito Determinista (AFD)', 'Autómata de Pila (PDA)', 'Expresión regular estándar'], 'a': 1,
    'why': 'Un AFD tiene memoria finita y no puede contar un número arbitrario n; el autómata de pila (PDA) agrega una pila LIFO ilimitada para apilar cada "a" y desapilar con cada "b".',
    'leccion': {
      'concepto': 'Los autómatas finitos solo reconocen lenguajes regulares porque carecen de memoria auxiliar. Al añadir una pila, se obtiene un Autómata de Pila (PDA) capaz de verificar anidamientos y conteos balanceados.',
      'regla': 'Lenguajes regulares -> Autómata Finito. Lenguajes libres de contexto (aⁿbⁿ, paréntesis balanceados) -> Autómata de Pila (PDA).',
      'pasos': 'Contar n arbitrario de "a" seguido de n de "b" exige una pila -> Autómata de Pila (PDA).'
    }
  },
  {
    'id': 'b40', 'area': 'base', 'tema': 'Equivalencia de autómatas finitos: Conversión AFN a AFD',
    'q': 'Respecto al poder expresivo de los Autómatas Finitos No Deterministas (AFN) y los Autómatas Finitos Deterministas (AFD), ¿qué afirmación es correcta?',
    'opts': ['Los AFN reconocen estrictamente más lenguajes que los AFD', 'Son equivalentes: todo AFN puede convertirse en un AFD que reconoce exactamente el mismo lenguaje', 'Solo los AFN sin transiciones épsilon tienen equivalente determinista'], 'a': 1,
    'why': 'Mediante la construcción de subconjuntos (powerset construction), cualquier AFN (con o sin transiciones ε) puede transformarse en un AFD equivalente.',
    'leccion': {
      'concepto': 'Aunque un AFN puede estar en varios estados simultáneamente, cada estado del AFD equivalente representa un conjunto de estados posibles del AFN.',
      'regla': 'Teorema de equivalencia: AFD ≡ AFN ≡ AFN-ε ≡ Expresiones Regulares (todos reconocen exactamente los lenguajes regulares).',
      'pasos': 'Recuerda que el no determinismo en autómatas finitos simplifica el diseño, pero NO aumenta el poder expresivo.'
    }
  },
  {
    'id': 'b41', 'area': 'base', 'tema': 'Compiladores: Diseño de gramáticas y ambigüedad',
    'q': '¿Cuándo se dice que una gramática libre de contexto (GLC) es ambigua?',
    'opts': ['Cuando genera un lenguaje infinito', 'Cuando existe al menos una cadena del lenguaje que tiene dos o más árboles de derivación distintos', 'Cuando contiene producciones que derivan en la cadena vacía ε'], 'a': 1,
    'why': 'La ambigüedad ocurre cuando una misma entrada puede interpretarse sintácticamente de más de una forma (por ejemplo, E → E + E | E * E sin precedencia).',
    'leccion': {
      'concepto': 'En un compilador, una gramática ambigua es peligrosa porque la misma expresión (como 2 + 3 * 4) podría evaluarse con distintos resultados según el árbol elegido.',
      'regla': 'Gramática ambigua = al menos una cadena tiene ≥ 2 árboles de derivación distintos (o dos derivaciones por la izquierda distintas).',
      'pasos': 'Ambigüedad sintáctica siempre se define por múltiples árboles de derivación para la misma cadena.'
    }
  },
  {
    'id': 'b42', 'area': 'base', 'tema': 'Compiladores: Análisis semántico y comprobación de tipos',
    'q': 'En un compilador, el error "no se puede asignar un valor de tipo cadena (string) a una variable declarada como entero (int)" se detecta durante la fase de:',
    'opts': ['Análisis léxico', 'Análisis sintáctico', 'Análisis semántico'], 'a': 2,
    'why': 'La instrucción cumple las reglas léxicas y gramaticales, pero viola las reglas de tipos y alcance verificadas en el análisis semántico.',
    'leccion': {
      'concepto': 'El analizador léxico verifica tokens, el sintáctico verifica la estructura gramatical y el semántico verifica el significado: tipos compatibles, variables declaradas y número de parámetros.',
      'regla': 'Incompatibilidad de tipos o variables no declaradas = Análisis semántico.',
      'pasos': 'Una asignación x = "hola" es sintácticamente válida (id = literal), pero semánticamente inválida si x es int.'
    }
  },
  {
    'id': 'b43', 'area': 'base', 'tema': 'Procesamiento paralelo: Taxonomía de Flynn y Ley de Amdahl',
    'q': 'Según la ley de Amdahl en procesamiento paralelo, si el 20% de un programa es estrictamente secuencial y no puede paralelizarse, ¿cuál es la aceleración máxima teórica (speedup) aunque se agreguen infinitos procesadores?',
    'opts': ['5 veces', '20 veces', 'Infinita'], 'a': 0,
    'why': 'Speedup máximo = 1 / s = 1 / 0.20 = 5. La fracción secuencial acota el beneficio del paralelismo.',
    'leccion': {
      'concepto': 'La ley de Amdahl demuestra que la parte secuencial de un programa actúa como un cuello de botella inevitable al escalar núcleos.',
      'regla': 'Fórmula de Amdahl: S(N) = 1 / [s + (1 - s)/N]. Cuando N → ∞, S_max = 1 / s.',
      'pasos': 'Con s = 0.20 (20% secuencial), el límite teórico es 1 / 0.20 = 5.'
    }
  },
  {
    'id': 'b44', 'area': 'base', 'tema': 'Tipos de sistemas operativos: Tiempo real estricto (Hard Real-Time)',
    'q': 'Un sistema embebido que controla el despliegue de bolsas de aire en un automóvil requiere un sistema operativo de:',
    'opts': ['Procesamiento por lotes (Batch)', 'Tiempo real estricto (Hard Real-Time)', 'Tiempo compartido general (Time-Sharing)'], 'a': 1,
    'why': 'En un sistema de tiempo real estricto, incumplir un plazo (deadline) constituye un fallo crítico del sistema.',
    'leccion': {
      'concepto': 'Los sistemas operativos de tiempo real (RTOS) no buscan solo ser rápidos en promedio, sino ser deterministas y garantizar tiempos máximos de respuesta.',
      'regla': 'Hard Real-Time: perder un deadline es catastrófico (aviónica, bolsas de aire). Soft Real-Time: degrada calidad pero no falla (streaming de video).',
      'pasos': 'Seguridad crítica con plazos innegociables = Tiempo real estricto.'
    }
  },
  {
    'id': 'b45', 'area': 'base', 'tema': 'Redes de computadoras: Calidad de Servicio (QoS)',
    'q': 'Una empresa experimenta cortes en sus llamadas VoIP cada vez que se realizan respaldos masivos en la nube. ¿Qué mecanismo de red permite priorizar los paquetes de voz sobre el tráfico de respaldo?',
    'opts': ['Calidad de Servicio (QoS) mediante clasificación y colas de prioridad', 'Resolución de direcciones mediante ARP', 'Desactivación del protocolo TCP en el router'], 'a': 0,
    'why': 'QoS clasifica el tráfico (p. ej. con DSCP) y asigna ancho de banda y colas prioritarias a aplicaciones sensibles a la latencia y jitter como VoIP.',
    'leccion': {
      'concepto': 'La Calidad de Servicio (QoS) gestiona recursos de red limitados para garantizar baja latencia, bajo jitter y mínima pérdida a flujos críticos como voz y video.',
      'regla': 'Priorizar VoIP/video frente a descargas masivas = QoS (Quality of Service).',
      'pasos': 'Identifica la necesidad de diferenciar y priorizar tráfico en la red -> QoS.'
    }
  },
  {
    'id': 'b46', 'area': 'base', 'tipo': 'choice2',
    'tema': 'Reactivo de innovación (choice): Protocolos de seguridad en redes',
    'q': 'Un arquitecto de redes debe asegurar las comunicaciones entre sucursales y proteger el tráfico web contra intercepción. Seleccione los DOS protocolos diseñados para proporcionar cifrado y seguridad en la comunicación.',
    'opts': ['IPsec', 'ARP', 'TLS', 'ICMP', 'DHCP'],
    'a': 0, 'correctas': [0, 2],
    'why': 'IPsec protege paquetes en la capa de red (base de muchas VPN) y TLS cifra las comunicaciones en la capa de transporte/aplicación (HTTPS); ARP, ICMP y DHCP no cifran tráfico.',
    'leccion': {
      'concepto': 'La seguridad en interconexión de redes se implementa en distintas capas: IPsec actúa en capa 3 (Red) y TLS actúa sobre TCP (capa de transporte/aplicación).',
      'regla': 'Protocolos de cifrado en red: IPsec (VPN/capa 3) y TLS (HTTPS/capa 4-7).',
      'pasos': 'Descarta protocolos auxiliares sin cifrado (ARP, ICMP, DHCP); selecciona IPsec y TLS.'
    }
  },
  {
    'id': 'b47', 'area': 'base', 'tipo': 'inline_choice',
    'tema': 'Reactivo de innovación (inline choice): Subnetting IPv4 con prefijo CIDR',
    'q': 'A un laboratorio se le asigna la subred IPv4 192.168.10.0/26. Esta máscara deja {{0}} bits disponibles para la porción de host, lo que permite asignar hasta {{1}} direcciones IP utilizables para equipos.',
    'huecos': [
      {'opts': ['4', '6', '8', '26'], 'a': 1},
      {'opts': ['30', '62', '64', '126'], 'a': 1}
    ],
    'opts': ['6 y 62'], 'a': 0,
    'why': 'En IPv4 (32 bits), un prefijo /26 deja 32 − 26 = 6 bits de host. El total de direcciones es 2⁶ = 64, pero se reservan la dirección de red y la de broadcast, dejando 64 − 2 = 62 hosts útiles.',
    'leccion': {
      'concepto': 'El direccionamiento CIDR determina cuántos hosts caben en una subred a partir de los bits restantes de los 32 totales de IPv4.',
      'regla': 'Bits de host h = 32 − prefijo. Hosts utilizables = 2^h − 2.',
      'pasos': 'Resta 32 − 26 = 6 bits. Calcula 2⁶ = 64 y resta 2 (red y broadcast) = 62.'
    }
  },
  {
    'id': 'b48', 'area': 'base', 'tipo': 'order',
    'tema': 'Reactivo de innovación (order): Fases secuenciales de un compilador',
    'q': 'Ordene secuencialmente las fases por las que pasa un programa fuente dentro de un compilador tradicional hasta generar código objeto.',
    'opts': [
      'Análisis léxico (escaneo de caracteres en tokens)',
      'Análisis sintáctico (construcción del árbol de derivación / AST)',
      'Análisis semántico (comprobación de tipos y ámbitos)',
      'Generación de código intermedio (ej. código de tres direcciones)',
      'Optimización y generación de código objeto'
    ],
    'a': 0, 'orden_correcto': [0, 1, 2, 3, 4],
    'why': 'Un compilador procesa el código fuente en pipeline: léxico -> sintáctico -> semántico -> código intermedio -> optimización y generación de código máquina.',
    'leccion': {
      'concepto': 'El front-end comprende léxico, sintáctico y semántico; el middle-end genera/optimiza representación intermedia y el back-end produce el código de la arquitectura destino.',
      'regla': 'Flujo canónico: Léxico (tokens) -> Sintáctico (árbol) -> Semántico (tipos) -> Intermedio -> Optimización/Objeto.',
      'pasos': 'Recuerda el orden natural de comprensión: primero palabras (tokens), luego gramática (sintaxis), luego significado (semántica) y finalmente traducción.'
    }
  },
  {
    'id': 'b49', 'area': 'base', 'tipo': 'choice2',
    'tema': 'Reactivo de innovación (choice): Paginación y TLB en memoria virtual',
    'q': 'Respecto a la gestión de memoria virtual mediante paginación con TLB (Translation Lookaside Buffer), seleccione las DOS afirmaciones correctas.',
    'opts': [
      'La TLB es una caché rápida que almacena traducciones recientes de número de página virtual a marco físico',
      'Un fallo de página ocurre cuando la página solicitada no reside en RAM y debe traerse desde almacenamiento secundario',
      'La paginación sufre de fragmentación externa severa entre marcos de memoria física',
      'Todos los marcos de página de un proceso deben asignarse en direcciones físicas contiguas',
      'La TLB reemplaza completamente la necesidad de tener una tabla de páginas en memoria principal'
    ],
    'a': 0, 'correctas': [0, 1],
    'why': 'La TLB acelera la traducción virtual->física guardando entradas frecuentes y un page fault trae la página desde disco. La paginación elimina la fragmentación externa (solo puede tener fragmentación interna en la última página) y no requiere marcos contiguos.',
    'leccion': {
      'concepto': 'La memoria virtual divide procesos en páginas de tamaño fijo y las mapea a marcos físicos arbitrarios usando tablas de páginas aceleradas por la TLB.',
      'regla': 'Paginación = sin fragmentación externa, marcos no contiguos. TLB = caché de traducciones. Page fault = página en disco.',
      'pasos': 'Descarta fragmentación externa, contigüidad obligatoria y eliminación de la tabla de páginas.'
    }
  },
  {
    'id': 'b50', 'area': 'base', 'tipo': 'inline_choice',
    'tema': 'Reactivo de innovación (inline choice): Jerarquía de Chomsky y autómatas',
    'q': 'Según la Jerarquía de Chomsky, los lenguajes regulares (Tipo 3) son reconocidos por un {{0}}, mientras que los lenguajes libres de contexto (Tipo 2), base de la sintaxis de los lenguajes de programación, requieren un {{1}}.',
    'huecos': [
      {'opts': ['Autómata Finito (AFD/AFN)', 'Autómata de Pila (PDA)', 'Máquina de Turing', 'Autómata Linealmente Acotado'], 'a': 0},
      {'opts': ['Autómata Finito (AFD/AFN)', 'Autómata de Pila (PDA)', 'Compuerta combinacional', 'Registro de desplazamiento'], 'a': 1}
    ],
    'opts': ['Autómata Finito (AFD/AFN) y Autómata de Pila (PDA)'], 'a': 0,
    'why': 'Tipo 3 (regulares) <-> Autómata Finito; Tipo 2 (libres de contexto) <-> Autómata de Pila; Tipo 1 <-> Autómata Linealmente Acotado; Tipo 0 <-> Máquina de Turing.',
    'leccion': {
      'concepto': 'Cada nivel de la Jerarquía de Chomsky corresponde a un modelo abstracto de cómputo con mayor capacidad de memoria.',
      'regla': 'Tipo 3 = AF (sin memoria extra) | Tipo 2 = PDA (con pila) | Tipo 1 = LBA | Tipo 0 = Máquina de Turing (cinta infinita).',
      'pasos': 'Asocia regulares con AF (léxico) y libres de contexto con PDA (sintáctico, permite anidar paréntesis).'
    }
  },
  {
    'id': 'b51', 'area': 'base', 'tipo': 'order',
    'tema': 'Reactivo de innovación (order): Ciclo de instrucción en procesador segmentado',
    'q': 'Ordene secuencialmente las etapas clásicas del ciclo de instrucción en un procesador RISC segmentado (pipeline de 5 etapas).',
    'opts': [
      'Búsqueda de instrucción (IF - Fetch desde memoria usando el PC)',
      'Decodificación de instrucción y lectura de registros (ID - Decode)',
      'Ejecución en la ALU o cálculo de dirección efectiva (EX - Execute)',
      'Acceso a memoria de datos para carga o almacenamiento (MEM)',
      'Escritura del resultado de vuelta al banco de registros (WB - Write-Back)'
    ],
    'a': 0, 'orden_correcto': [0, 1, 2, 3, 4],
    'why': 'El pipeline clásico RISC sigue exactamente el orden IF -> ID -> EX -> MEM -> WB.',
    'leccion': {
      'concepto': 'El pipelining divide el ciclo de instrucción en etapas independientes para ejecutar varias instrucciones solapadas y aumentar el rendimiento (throughput).',
      'regla': 'Mnemotecnia clásica de arquitectura: IF -> ID -> EX -> MEM -> WB.',
      'pasos': 'Primero se trae la instrucción, se decodifica, se opera en ALU, se accede a RAM si aplica y al final se escribe en el registro.'
    }
  },
  {
    'id': 'b52', 'area': 'base', 'tipo': 'choice2',
    'tema': 'Reactivo de innovación (choice): Hilos (Threads) vs Procesos',
    'q': 'Un servidor concurrente evalúa usar múltiples hilos dentro de un mismo proceso en lugar de múltiples procesos independientes. Seleccione las DOS características verdaderas sobre los hilos del mismo proceso.',
    'opts': [
      'Comparten el mismo espacio de direcciones (código, datos globales y heap)',
      'El cambio de contexto entre hilos suele ser más ligero que entre procesos independientes',
      'Cada hilo tiene su propia tabla de páginas completamente aislada por hardware',
      'Un hilo nunca necesita sincronización al escribir en variables globales',
      'Todos los hilos comparten exactamente la misma pila de ejecución (stack) y registros del CPU'
    ],
    'a': 0, 'correctas': [0, 1],
    'why': 'Los hilos de un proceso comparten código, datos y heap (lo que hace más rápido el cambio de contexto porque no se cambia el espacio de direcciones), pero cada hilo conserva su propia pila (stack), contador de programa y registros.',
    'leccion': {
      'concepto': 'Un hilo es la unidad básica de utilización de CPU dentro de un proceso: comparte memoria con sus hermanos, pero mantiene su propio flujo de ejecución.',
      'regla': 'Compartido por hilos: código, heap, archivos abiertos. Privado por hilo: stack, registros y PC.',
      'pasos': 'Elige espacio de direcciones compartido y cambio de contexto ligero; descarta pila compartida y ausencia de sincronización.'
    }
  },
  {
    'id': 'b53', 'area': 'base', 'grupo_id': 'caso_base_so',
    'tema': 'Multirreactivo (Software de base): Tiempo de espera en planificación SJF',
    'texto': 'CASO DE ESTUDIO (Planificación de CPU): Tres procesos llegan a un sistema monoprocesador con los siguientes datos: P1 (llegada t=0, ráfaga=6 ms), P2 (llegada t=1, ráfaga=2 ms) y P3 (llegada t=2, ráfaga=4 ms).',
    'q': 'Si el sistema utiliza planificación SJF (Shortest Job First) NO apropiativa, ¿cuál es el tiempo promedio de espera de los tres procesos?',
    'opts': ['3.0 ms', '3.67 ms', '4.33 ms'], 'a': 1,
    'why': 'En t=0 solo está P1, que corre de 0 a 6 (espera=0). En t=6 ya llegaron P2 (ráfaga 2) y P3 (ráfaga 4); SJF elige P2 de 6 a 8 (espera=6−1=5) y luego P3 de 8 a 12 (espera=8−2=6). Promedio = (0 + 5 + 6) / 3 = 11 / 3 = 3.67 ms.',
    'leccion': {
      'concepto': 'En SJF no apropiativo, el proceso que inicia en CPU no es desalojado hasta terminar su ráfaga; al quedar libre la CPU se elige el proceso disponible más corto.',
      'regla': 'Tiempo de espera = tiempo de inicio − tiempo de llegada. No desalojes a P1 si el algoritmo es NO apropiativo.',
      'pasos': 'P1: [0..6] espera 0. En t=6 elige el más corto (P2): [6..8] espera 6−1=5. Luego P3: [8..12] espera 8−2=6. Promedio: 11/3 = 3.67 ms.'
    }
  },
  {
    'id': 'b54', 'area': 'base', 'grupo_id': 'caso_base_so',
    'tema': 'Multirreactivo (Software de base): Orden de finalización con Round Robin',
    'texto': 'CASO DE ESTUDIO (Planificación de CPU): Tres procesos llegan a un sistema monoprocesador con los siguientes datos: P1 (llegada t=0, ráfaga=6 ms), P2 (llegada t=1, ráfaga=2 ms) y P3 (llegada t=2, ráfaga=4 ms).',
    'q': 'Si el mismo sistema cambia a planificación Round Robin con un cuanto (quantum) de 2 ms, ¿qué proceso termina primero su ejecución?',
    'opts': ['P1', 'P2', 'P3'], 'a': 1,
    'why': 'P1 corre [0..2] (le quedan 4 ms). Mientras corría P1 llegaron P2 (t=1) y P3 (t=2). En t=2 entra P2 y corre [2..4], completando sus 2 ms totales y terminando primero.',
    'leccion': {
      'concepto': 'Round Robin asigna turnos circulares de longitud fija (quantum) usando una cola FIFO de procesos listos.',
      'regla': 'Traza la cola FIFO por intervalos del quantum: al terminar su turno, un proceso incompleto pasa al final de la cola.',
      'pasos': 't=0..2 ejecuta P1 (resta 4); t=2..4 ejecuta P2 (ráfaga 2 -> termina en t=4 antes que P3 y P1).'
    }
  }
]

print("Base questions count:", len(BASE_QS))
