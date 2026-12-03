# -*- coding: utf-8 -*-
"""
Área 4: Soluciones de Cómputo Inteligente (44 reactivos con lecciones desde cero)
"""

INTELIGENTE_QS = [
  # --- d01 a d12 originales enriquecidos ---
  {
    'id': 'd01', 'area': 'inteligente', 'tema': 'Algoritmo de búsqueda A*: Heurística admisible',
    'q': 'A* busca en un árbol finito con aristas de costo positivo y se detiene al extraer una meta. Si la heurística vale cero en las metas, ¿qué propiedad es suficiente para garantizar una solución de costo mínimo?',
    'opts': ['Admisible, es decir, que nunca sobreestime el costo real', 'Constante en todos los nodos', 'Calculada con números enteros'], 'a': 0,
    'why': 'Si la heurística no sobreestima, A* explora de forma que no descarta caminos óptimos.',
    'leccion': {
      'concepto': 'A* combina el costo ya recorrido g(n) con una estimación de lo que falta h(n): f(n) = g(n) + h(n). Para garantizar que no tome un atajo mediocre y descarte el camino perfecto, la estimación del futuro nunca debe exagerar (sobreestimar) la distancia real.',
      'regla': 'Una heurística es ADMISIBLE si h(n) <= h*(n) (el costo real al objetivo). Si es admisible en árboles o consistente en grafos, A* garantiza el camino óptimo.',
      'pasos': 'En esta búsqueda en árbol, comprueba que la heurística sea una cota inferior del costo restante.'
    }
  },
  {
    'id': 'd02', 'area': 'inteligente', 'tema': 'Lógica difusa: Función de membresía',
    'q': 'En lógica difusa, una función de membresía expresa:',
    'opts': ['El grado de pertenencia de un valor a un conjunto, entre 0 y 1', 'La probabilidad de que ocurra un evento independiente', 'La cantidad de reglas activas del sistema experto'], 'a': 0,
    'why': 'A diferencia de la lógica clásica, un elemento puede pertenecer parcialmente a un conjunto.',
    'leccion': {
      'concepto': 'En lógica booleana clásica algo es blanco o negro (1 o 0). En lógica difusa, una persona de 1.75m puede pertenecer al conjunto "Alto" con un grado de 0.65 y a "Estatura media" con 0.35.',
      'regla': 'Función de membresía μ(x): mapea cada valor a un grado continuo en el intervalo real [0, 1].',
      'pasos': 'Grado de pertenencia gradual entre 0 y 1 = Lógica difusa / Función de membresía.'
    }
  },
  {
    'id': 'd03', 'area': 'inteligente', 'tema': 'Sistemas basados en conocimiento: Encadenamiento hacia atrás',
    'q': 'El encadenamiento hacia atrás en un sistema basado en conocimiento parte de:',
    'opts': ['La meta que se quiere demostrar y busca los hechos que la sustentan', 'Los hechos conocidos y aplica reglas hasta agotarlas', 'Una muestra aleatoria de reglas para explorar el espacio'], 'a': 0,
    'why': 'Es una búsqueda dirigida por objetivos: se retrocede desde la conclusión hacia las premisas.',
    'leccion': {
      'concepto': 'Como un detective que ya tiene la hipótesis ("¿El sospechoso cometió el robo?") y busca hacia atrás las pistas que la confirman. El encadenamiento hacia adelante, en cambio, junta pistas primero para ver a qué conclusión llega.',
      'regla': 'Encadenamiento hacia atrás (Backward Chaining) = dirigido por METAS / objetivos (Goal-driven). Encadenamiento hacia adelante (Forward Chaining) = dirigido por DATOS / hechos (Data-driven).',
      'pasos': 'Parte de la meta y retrocede a las premisas = Encadenamiento hacia atrás.'
    }
  },
  {
    'id': 'd04', 'area': 'inteligente', 'tema': 'Redes neuronales: Perceptrón multicapa y no linealidad',
    'q': '¿Qué aportan las capas ocultas en un perceptrón multicapa?',
    'opts': ['Permiten separar clases que no son linealmente separables', 'Reducen el número de datos de entrenamiento necesarios', 'Eliminan por completo el sobreajuste'], 'a': 0,
    'why': 'Las capas ocultas introducen no linealidad y permiten fronteras de decisión complejas.',
    'leccion': {
      'concepto': 'Un perceptrón simple solo puede trazar una línea recta (frontera lineal), por lo que falla en problemas sencillos como el XOR. Al meter capas ocultas con funciones de activación no lineales, la red puede curvar el espacio y trazar fronteras de decisión de cualquier forma.',
      'regla': 'Capas ocultas + activación no lineal = capacidad de resolver problemas no linealmente separables (Aproximador Universal de Funciones).',
      'pasos': 'Separar clases no lineales = Capas ocultas en MLP.'
    }
  },
  {
    'id': 'd05', 'area': 'inteligente', 'tema': 'Algoritmos de clasificación: K Vecinos Más Cercanos (KNN)',
    'q': 'El algoritmo de los K vecinos más cercanos (KNN) clasifica un objeto nuevo:',
    'opts': ['Asignándole la clase más frecuente entre sus K vecinos más cercanos', 'Ajustando una recta que separe las clases', 'Construyendo un árbol de decisión con todos los atributos'], 'a': 0,
    'why': 'KNN es un método perezoso basado en similitud: no entrena un modelo, compara distancias.',
    'leccion': {
      'concepto': 'KNN es el principio de "dime con quién andas y te diré quién eres": para saber si un nuevo dato es manzana o naranja, busca los K puntos más cercanos en el espacio y vota por mayoría.',
      'regla': 'KNN es un clasificador supervisado "perezoso" (lazy learner): no entrena modelo previo, calcula distancias (euclidianas) en el momento de clasificar y vota por mayoría.',
      'pasos': 'Votación por mayoría entre los K puntos más cercanos = KNN.'
    }
  },
  {
    'id': 'd06', 'area': 'inteligente', 'tema': 'Métricas de similitud: Distancia Euclidiana',
    'q': 'La distancia euclidiana entre dos puntos se calcula como:',
    'opts': ['La suma de las diferencias entre sus coordenadas', 'La raíz cuadrada de la suma de los cuadrados de las diferencias', 'El producto de las coordenadas de ambos puntos'], 'a': 1,
    'why': 'Es la norma euclidiana: raíz de la suma de cuadrados de las diferencias por dimensión.',
    'leccion': {
      'concepto': 'Es el teorema de Pitágoras generalizado en n dimensiones: la longitud de la línea recta directa que une dos puntos en el plano o en el espacio.',
      'regla': 'Fórmula: d(P, Q) = √[ ∑ (Pᵢ - Qᵢ)² ]. Raíz cuadrada de la suma de las diferencias al cuadrado.',
      'pasos': 'Pitágoras = raíz de la suma de los cuadrados de las diferencias.'
    }
  },
  {
    'id': 'd07', 'area': 'inteligente', 'tema': 'Minería de datos: Agrupamiento jerárquico y Dendrogramas',
    'q': 'Un dendrograma representa el resultado de:',
    'opts': ['Un agrupamiento jerárquico', 'Una regresión lineal múltiple', 'Una red neuronal convolucional'], 'a': 0,
    'why': 'El árbol muestra la secuencia de fusiones o divisiones entre grupos según su distancia.',
    'leccion': {
      'concepto': 'Un dendrograma es un diagrama en forma de árbol genealógico. Muestra cómo los datos individuales se van uniendo poco a poco con sus pares más cercanos hasta formar un solo gran grupo.',
      'regla': 'Dendrograma = visualización exclusiva del clustering / agrupamiento jerárquico (aglomerativo o divisivo). Cortar el árbol a una altura define los clusters.',
      'pasos': 'Árbol que muestra fusiones de clusters = Dendrograma.'
    }
  },
  {
    'id': 'd08', 'area': 'inteligente', 'tema': 'Proceso KDD: Fase de Preprocesamiento',
    'q': 'En el proceso de descubrimiento de conocimiento (KDD), el preprocesamiento sirve para:',
    'opts': ['Limpiar, integrar y transformar los datos antes de aplicar minería', 'Seleccionar el algoritmo de visualización final', 'Publicar los resultados en un tablero'], 'a': 0,
    'why': 'Los datos crudos tienen ruido y valores faltantes; el preprocesamiento los hace utilizables.',
    'leccion': {
      'concepto': 'En el mundo real los datos vienen con errores, nulos, tipografías incorrectas o formatos incompatibles ("basura entra, basura sale"). El preprocesamiento limpia y acondiciona la materia prima.',
      'regla': 'Fase de Preprocesamiento en KDD: limpieza de ruido, imputación de nulos, detección de atípicos e integración.',
      'pasos': 'Limpiar y preparar datos antes del algoritmo = Preprocesamiento.'
    }
  },
  {
    'id': 'd09', 'area': 'inteligente', 'tema': 'Aprendizaje automático: Aprendizaje no supervisado',
    'q': 'El agrupamiento (clustering) es un ejemplo de aprendizaje:',
    'opts': ['No supervisado', 'Supervisado', 'Por refuerzo'], 'a': 0,
    'why': 'No hay etiquetas de clase: el algoritmo descubre grupos a partir de la estructura de los datos.',
    'leccion': {
      'concepto': 'En aprendizaje supervisado le das al algoritmo fotos con su etiqueta: "perro" o "gato". En no supervisado solo le das los datos sin etiquetas y el algoritmo encuentra por sí mismo grupos naturales por similitud.',
      'regla': 'Aprendizaje supervisado = tiene etiquetas objetivo (Y). Aprendizaje no supervisado = no tiene etiquetas, busca patrones ocultos (clustering, PCA).',
      'pasos': 'Clustering sin etiquetas previas = No supervisado.'
    }
  },
  {
    'id': 'd10', 'area': 'inteligente', 'tema': 'Cómputo distribuido: Cómputo en Grid',
    'q': 'El cómputo en grid se caracteriza por:',
    'opts': ['Integrar recursos heterogéneos y distribuidos para resolver una tarea común', 'Ejecutar todos los procesos en un solo servidor de alta gama', 'Sustituir la necesidad de sistemas operativos en red'], 'a': 0,
    'why': 'Grid agrega cómputo de distintas organizaciones; la nube ofrece servicios bajo demanda.',
    'leccion': {
      'concepto': 'El cómputo en Grid conecta computadoras de diferentes universidades y laboratorios del mundo para trabajar juntas en una megatarea científica (como buscar fármacos o analizar el bosón de Higgs).',
      'regla': 'Grid computing = recursos computacionales heterogéneos, geográficamente dispersos y de múltiples dominios administrativos colaborando en una tarea.',
      'pasos': 'Recursos heterogéneos y distribuidos para un fin común = Grid.'
    }
  },
  {
    'id': 'd11', 'area': 'inteligente', 'tema': 'Sistemas distribuidos: Tolerancia a fallas y redundancia',
    'q': 'En un sistema distribuido, la tolerancia a fallas se logra principalmente mediante:',
    'opts': ['Redundancia de componentes y réplicas', 'Aumentar la velocidad del procesador', 'Centralizar todos los servicios en un nodo'], 'a': 0,
    'why': 'La redundancia permite que un componente caiga sin detener el servicio.',
    'leccion': {
      'concepto': 'Como los aviones que tienen dos motores y dos sistemas hidráulicos: si uno falla en pleno vuelo, el otro asume el control sin que el avión se caiga. En sistemas distribuidos se replican servidores y bases de datos.',
      'regla': 'Tolerancia a fallos = Redundancia (hardware, datos y procesos replicados) para eliminar puntos únicos de falla (SPOF).',
      'pasos': 'Sobrevivir a la caída de nodos = Redundancia y réplicas.'
    }
  },
  {
    'id': 'd12', 'area': 'inteligente', 'tema': 'Fundamentos de IA: Definición de Agente Inteligente',
    'q': 'Un agente inteligente se define como un sistema que:',
    'opts': ['Percibe su entorno y actúa para alcanzar sus objetivos', 'Ejecuta instrucciones sin sensores ni retroalimentación', 'Almacena datos en la nube de forma automática'], 'a': 0,
    'why': 'La noción de agente combina percepción, acción y racionalidad respecto a un objetivo.',
    'leccion': {
      'concepto': 'Un agente inteligente (como un robot aspiradora o un auto autónomo) tiene sensores para percibir su entorno, un cerebro que razona y actuadores para ejecutar acciones que maximicen su éxito.',
      'regla': 'Agente Inteligente: ciclo continuo de Percepción (sensores) -> Decisión (racionalidad) -> Acción (actuadores).',
      'pasos': 'Percibe entorno y actúa racionalmente hacia una meta = Agente inteligente.'
    }
  },

  # --- NUEVOS REACTIVOS CÓMPUTO INTELIGENTE (d13 a d36) ---
  {
    'id': 'd13', 'area': 'inteligente', 'tema': 'Búsqueda en IA: Búsqueda en Anchura (BFS) vs Profundidad (DFS)',
    'q': 'En problemas de búsqueda en inteligencia artificial, la búsqueda en anchura (BFS) se distingue de la búsqueda en profundidad (DFS) porque:',
    'opts': ['Garantiza encontrar la solución con el menor número de pasos en grafos no ponderados, pero requiere memoria exponencial O(b^d)', 'Consume memoria lineal O(b·m) explorando siempre hasta la máxima profundidad antes de retroceder', 'Utiliza una heurística numérica para estimar la distancia restante al nodo objetivo'], 'a': 0,
    'why': 'BFS explora nivel por nivel garantizando camino más corto en pasos, pero almacena todo el frente de onda en memoria.',
    'leccion': {
      'concepto': 'BFS revisa todos los caminos de longitud 1, luego todos los de longitud 2... Por eso, el primer objetivo que encuentre es forzosamente el de menos pasos. La desventaja es que debe recordar todos los nodos de cada nivel en una cola enorme.',
      'regla': 'BFS = solución óptima en número de pasos + memoria exponencial O(b^d). DFS = no óptimo + memoria lineal O(b·m) muy económica.',
      'pasos': 'Garantiza camino más corto en saltos pero gasta mucha memoria = BFS.'
    }
  },
  {
    'id': 'd14', 'area': 'inteligente', 'tema': 'Búsqueda informada A*: Heurística consistente (Monótona)',
    'q': 'Una heurística h(n) en el algoritmo A* es considerada consistente (o monótona) cuando satisface:',
    'opts': ['h(n) <= c(n, a, n\') + h(n\') para todo nodo n y sucesor n\' (desigualdad del triángulo)', 'h(n) es estrictamente igual al doble del costo real restante al objetivo', 'h(n) vale cero en la raíz y uno en el nodo objetivo'], 'a': 0,
    'why': 'La consistencia garantiza que los valores f(n) nunca decrezcan a lo largo de un camino, evitando tener que reabrir nodos ya cerrados.',
    'leccion': {
      'concepto': 'La consistencia es la regla del triángulo: la distancia estimada directa de tu casa al aeropuerto no puede ser mayor que la distancia de tu casa a la esquina más la distancia de la esquina al aeropuerto.',
      'regla': 'Toda heurística consistente es automáticamente admisible. Con una heurística consistente, A* en grafos nunca tiene que reabrir un nodo ya visitado.',
      'pasos': 'Desigualdad del triángulo en A* = Heurística Consistente / Monótona.'
    }
  },
  {
    'id': 'd15', 'area': 'inteligente', 'tema': 'Teoría de juegos: Algoritmo Minimax y Poda Alfa-Beta',
    'q': 'En el algoritmo Minimax para juegos de dos jugadores con suma cero, la poda Alfa-Beta sirve para:',
    'opts': ['Reducir sustancialmente el número de nodos evaluados en el árbol sin alterar la decisión óptima final', 'Aumentar la profundidad de búsqueda eliminando las jugadas de victoria del adversario', 'Reemplazar las funciones de evaluación heurística por tablas de transposición aleatorias'], 'a': 0,
    'why': 'Poda ramas que se comprueba que nunca serán elegidas por ninguno de los dos jugadores racionales.',
    'leccion': {
      'concepto': 'Si en el ajedrez ves una jugada que permite al rival darte jaque mate inmediato, no necesitas calcular qué pasa en los siguientes 20 movimientos de esa rama: la descartas al instante. Eso hace la poda Alfa-Beta.',
      'regla': 'Poda Alfa-Beta: corta ramas del árbol Minimax si se detecta que α >= β. El resultado final de la jugada es IDÉNTICO a Minimax sin podar.',
      'pasos': 'Acelera la búsqueda sin cambiar el resultado óptimo = Poda Alfa-Beta.'
    }
  },
  {
    'id': 'd16', 'area': 'inteligente', 'tema': 'Sistemas basados en conocimiento: Encadenamiento hacia adelante',
    'q': 'El encadenamiento hacia adelante (Forward Chaining) en sistemas expertos es adecuado para:',
    'opts': ['Problemas de síntesis, monitoreo y diagnóstico donde se parte de datos observados para inferir conclusiones', 'Demostrar una única hipótesis preconcebida partiendo de la meta', 'Clasificar datos continuos mediante funciones de activación sigmoideas'], 'a': 0,
    'why': 'Es un motor de inferencia guiado por datos (Data-driven): acumula hechos y dispara reglas que producen nuevos hechos.',
    'leccion': {
      'concepto': 'Entras al médico y le dices: "tengo fiebre, tos y dolor de cabeza" (datos). El médico toma esos hechos, activa sus reglas clínicas y concluye: "tienes gripe" (conclusión).',
      'regla': 'Forward chaining = parte de HECHOS hacia las CONCLUSIONES (Data-driven / guiado por datos).',
      'pasos': 'De hechos observados hacia conclusiones = Encadenamiento hacia adelante.'
    }
  },
  {
    'id': 'd17', 'area': 'inteligente', 'tema': 'Lógica difusa: Operadores difusos de Zadeh',
    'q': 'En lógica difusa clásica de Zadeh, las operaciones de conjunción (AND difuso) y disyunción (OR difuso) entre dos conjuntos A y B se evalúan respectivamente como:',
    'opts': ['El mínimo (min) y el máximo (max) de sus grados de pertenencia', 'El producto y el promedio aritmético de sus valores', 'La suma algebraica y la diferencia absoluta de sus funciones'], 'a': 0,
    'why': 'μ(A ∩ B) = min(μA, μB) y μ(A ∪ B) = max(μA, μB).',
    'leccion': {
      'concepto': 'Si tu membresía en "hambre" es 0.8 y en "tiempo libre" es 0.3: la condición "hambre Y tiempo" se queda con lo más estricto: min(0.8, 0.3) = 0.3. La condición "hambre O tiempo" se queda con lo más amplio: max(0.8, 0.3) = 0.8.',
      'regla': 'Operadores de Zadeh: AND difuso = MIN. OR difuso = MAX. NOT difuso = 1 - x.',
      'pasos': 'AND = mínimo. OR = máximo.'
    }
  },
  {
    'id': 'd18', 'area': 'inteligente', 'tema': 'Control difuso: Defuzzificación por Centroide',
    'q': 'En un controlador difuso, el método de defuzzificación del Centroide (Centro de Gravedad - COG) produce:',
    'opts': ['Un valor numérico nítido (crisp) calculando el centro de masa del área bajo la curva agregada', 'Una regla lingüística difusa que resume el comportamiento del sistema', 'Un porcentaje probabilístico de error en los sensores analógicos'], 'a': 0,
    'why': 'Transforma la figura difusa de salida en un número exacto para accionar un actuador físico (ej. voltaje o aceleración).',
    'leccion': {
      'concepto': 'El motor difuso razona con palabras ("acelerar un poco", "frenar moderado"). Pero el motor del carro necesita un número exacto (ej. 4.2 voltios). El método del centroide halla el centro de gravedad geométrico de esa zona borrosa y entrega el número final.',
      'regla': 'Defuzzificación (desborrosificación) = convierte el conjunto difuso de salida en un valor numérico nítido (crisp). El método más popular es el Centroide (COG).',
      'pasos': 'Área agregada -> Centro de gravedad -> Valor numérico nítido.'
    }
  },
  {
    'id': 'd19', 'area': 'inteligente', 'tema': 'Redes neuronales: Limitación del Perceptrón Simple (XOR)',
    'q': 'Históricamente, el libro de Minsky y Papert demostró que el perceptrón simple de Rosenblatt era incapaz de resolver:',
    'opts': ['La función lógica XOR (O exclusiva), porque no es linealmente separable', 'La compuerta lógica AND con dos entradas binarias', 'La inversión lógica NOT sobre una variable continua'], 'a': 0,
    'why': 'El perceptrón simple solo puede separar el espacio con un hiperplano (línea recta), y XOR requiere dos cortes.',
    'leccion': {
      'concepto': 'Si dibujas las 4 salidas del XOR en un plano (0,0 es 0; 0,1 es 1; 1,0 es 1; 1,1 es 0), es geométricamente imposible separar los 1s de los 0s con una sola línea recta. Eso provocó el primer invierno de la IA.',
      'regla': 'El perceptrón simple NO puede resolver el problema del XOR porque carece de separabilidad lineal. Se resuelve agregando capas ocultas (MLP).',
      'pasos': 'Fallo del perceptrón simple = Función XOR / no linealmente separable.'
    }
  },
  {
    'id': 'd20', 'area': 'inteligente', 'tema': 'Deep Learning: Función de activación ReLU',
    'q': 'En redes neuronales profundas, la función de activación ReLU (Rectified Linear Unit), f(x) = max(0, x), es preferida porque:',
    'opts': ['Mitiga el problema del desvanecimiento de gradiente (vanishing gradient) y es computacionalmente muy eficiente', 'Comprime todas las salidas exactamente en el rango probabilístico cerrado [0, 1]', 'Es simétrica respecto al origen y dos veces diferenciable en cero'], 'a': 0,
    'why': 'Su derivada es 1 para todo x > 0, permitiendo que el gradiente fluya sin atenuarse en redes con decenas de capas.',
    'leccion': {
      'concepto': 'Funciones como la Sigmoide aplastan los números grandes, haciendo que sus derivadas sean casi cero. Al multiplicar ceros en muchas capas, la red deja de aprender (gradiente desvanecido). ReLU deja pasar intactos los valores positivos (derivada = 1), aprendiendo mucho más rápido.',
      'regla': 'ReLU: f(x) = max(0, x). Ventajas: combate el vanishing gradient y calcula en un solo ciclo de CPU.',
      'pasos': 'Mitigar desvanecimiento de gradiente en capas ocultas = ReLU.'
    }
  },
  {
    'id': 'd21', 'area': 'inteligente', 'tema': 'Redes neuronales: Función de activación Softmax',
    'q': 'En la capa de salida de una red neuronal para clasificación multiclase, se utiliza la función Softmax para:',
    'opts': ['Convertir un vector de números reales en una distribución de probabilidades que suman exactamente 1', 'Eliminar los pesos sinápticos negativos durante la propagación hacia adelante', 'Acelerar el cálculo matricial mediante aproximación polinomial de Taylor'], 'a': 0,
    'why': 'Calcula e^(z_i) / ∑ e^(z_j), transformando las salidas en probabilidades normalizadas para cada clase.',
    'leccion': {
      'concepto': 'Una red asigna puntuaciones a tres clases. Softmax toma la exponencial de cada puntuación y divide cada resultado por la suma de esas exponenciales. Con tres puntuaciones iguales asigna un tercio a cada clase.',
      'regla': 'Softmax = capa de salida multiclase. Genera probabilidades entre 0 y 1 cuya suma es exactamente 1.',
      'pasos': 'Salida multiclase que suma 1 = Softmax.'
    }
  },
  {
    'id': 'd22', 'area': 'inteligente', 'tema': 'Entrenamiento de redes: Algoritmo de Retropropagación',
    'q': 'El algoritmo de retropropagación (Backpropagation) entrena una red neuronal calculando los gradientes mediante:',
    'opts': ['La regla de la cadena del cálculo diferencial, propagando el error desde la salida hacia las capas iniciales', 'La inversión directa de la matriz de pesos sinápticos usando eliminación gaussiana', 'La mutación estocástica de pesos inspirada en algoritmos genéticos'], 'a': 0,
    'why': 'Determina la contribución de cada peso individual al error total cometido para ajustarlo con descenso de gradiente.',
    'leccion': {
      'concepto': 'La red predice un resultado; se compara con el real y se calcula el error. Backpropagation usa la regla de la cadena matemática para viajar de atrás hacia adelante en la red, calculando cuánta culpa tuvo cada peso en ese error para corregirlo.',
      'regla': 'Backpropagation = Regla de la cadena para calcular derivadas parciales del error respecto a cada peso.',
      'pasos': 'Gradientes del error de atrás hacia adelante = Retropropagación (Regla de la cadena).'
    }
  },
  {
    'id': 'd23', 'area': 'inteligente', 'tema': 'Machine Learning: Sobreajuste (Overfitting) y mitigación',
    'q': 'Se detecta que un modelo de aprendizaje automático sufre de sobreajuste (overfitting) cuando:',
    'opts': ['Presenta un rendimiento casi perfecto en datos de entrenamiento pero un error elevado en datos de validación nuevos', 'El error es muy alto tanto en el conjunto de entrenamiento como en el de prueba', 'El tiempo de inferencia crece exponencialmente con el número de muestras'], 'a': 0,
    'why': 'El modelo memorizó el ruido y detalles específicos del set de entrenamiento en vez de aprender patrones generales.',
    'leccion': {
      'concepto': 'Como un estudiante que memoriza palabra por palabra las preguntas del examen del año pasado: saca 100 en ese examen viejo, pero si le cambian un número en el examen real, reprueba porque no aprendió el concepto.',
      'regla': 'Overfitting (sobreajuste): bajo sesgo (bias) y alta varianza. Soluciones: Dropout, regularización L1/L2 (Lasso/Ridge), early stopping o más datos.',
      'pasos': 'Excelente en entrenamiento pero pésimo en validación = Overfitting.'
    }
  },
  {
    'id': 'd24', 'area': 'inteligente', 'tema': 'Minería de datos: Proceso KDD completo',
    'q': '¿Cuál es el orden secuencial correcto de las etapas principales del proceso KDD?',
    'opts': ['Selección -> Preprocesamiento -> Transformación -> Minería de Datos -> Evaluación/Interpretación', 'Minería de Datos -> Selección -> Limpieza -> Transformación -> Despliegue', 'Recolección -> Visualización -> Clasificación -> Normalización -> Almacenamiento'], 'a': 0,
    'why': 'KDD es el proceso completo que abarca desde los datos crudos hasta el conocimiento útil final.',
    'leccion': {
      'concepto': 'KDD (Knowledge Discovery in Databases) es el proceso completo de minería de datos: 1. Seleccionas los datos. 2. Los limpias de ruido. 3. Los transformas y normalizas. 4. Corres la minería de datos (algoritmo). 5. Evalúas e interpretas el conocimiento extraído.',
      'regla': 'Secuencia KDD: Selección -> Preprocesamiento -> Transformación -> Minería -> Evaluación.',
      'pasos': 'Recuerda que la minería de datos es solo una etapa central dentro del proceso KDD más amplio.'
    }
  },
  {
    'id': 'd25', 'area': 'inteligente', 'tema': 'Preprocesamiento de datos: Manejo de valores faltantes',
    'q': 'En la preparación de un dataset para minería de datos, si una columna numérica continua presenta valores faltantes en un 2% de registros no sesgados, la técnica estándar recomendada es:',
    'opts': ['Imputar los valores faltantes utilizando la media o la mediana de la columna', 'Eliminar de inmediato todas las columnas del dataset para evitar ruido', 'Reemplazar los nulos por ceros sin importar la distribución de la variable'], 'a': 0,
    'why': 'La imputación por media (o mediana si hay asimetría) preserva el tamaño del dataset sin distorsionar gravemente la tendencia central.',
    'leccion': {
      'concepto': 'Borrar filas con nulos puede quitarte datos valiosos. Rellenarlos con ceros puede alterar los promedios (ej. si la variable es edad, poner cero es absurdo). La mediana o la media son valores neutros que representan bien la muestra.',
      'regla': 'Imputación de nulos: Numéricos continuos -> media o mediana. Categóricos -> moda (valor más frecuente).',
      'pasos': 'Valores numéricos faltantes = imputar con media o mediana.'
    }
  },
  {
    'id': 'd26', 'area': 'inteligente', 'tema': 'Escalamiento de características: Min-Max vs Z-Score',
    'q': 'Al calcular el Z-score con la media y la desviación estándar de una variable no constante, ¿qué propiedades tienen los valores estandarizados de esa misma muestra?',
    'opts': ['Media igual a 0 y desviación estándar igual a 1', 'Un rango cerrado estricto entre 0 y 1', 'Valores exclusivamente enteros positivos mayores a cero'], 'a': 0,
    'why': 'Restar la media centra la muestra en cero. Dividir por su desviación estándar da dispersión unitaria. Ambas estadísticas son sensibles a los valores atípicos.',
    'leccion': {
      'concepto': 'Si mezclas salarios ($50,000) con edades (25 años), los algoritmos de distancia le darán todo el peso al salario. El Z-score resta la media y divide entre la desviación estándar, centrando todo en cero con dispersión 1.',
      'regla': 'Z-score = Media = 0, Desviación Estándar = 1. Min-Max = comprime al rango [0, 1].',
      'pasos': 'Media 0 y varianza/desviación 1 = Estandarización Z-score.'
    }
  },
  {
    'id': 'd27', 'area': 'inteligente', 'tema': 'Árboles de decisión: Medida de Entropía y Ganancia de Información',
    'q': 'En la construcción de un árbol de decisión (como el algoritmo ID3), el atributo seleccionado para dividir un nodo es aquel que:',
    'opts': ['Maximiza la ganancia de información (reduce en mayor medida la entropía)', 'Tiene el menor número de valores únicos posibles', 'Aparece primero en el archivo de datos original'], 'a': 0,
    'why': 'En ID3, la ganancia de información mide la reducción en el desorden o impureza del conjunto de datos.',
    'leccion': {
      'concepto': 'La entropía mide el desorden o incertidumbre (si una bolsa tiene 50% bolas rojas y 50% azules, la entropía es máxima = 1). Quieres hacer preguntas que dejen los grupos lo más puros y ordenados posible: esa reducción de desorden es la Ganancia de Información.',
      'regla': 'ID3 maximiza la Ganancia de Información; C4.5 usa la Razón de Ganancia (Gain Ratio) y CART minimiza la impureza Gini.',
      'pasos': 'Mejor división en árbol de decisión = mayor ganancia de información.'
    }
  },
  {
    'id': 'd28', 'area': 'inteligente', 'tema': 'Clustering K-Means: Selección de K mediante el Método del Codo',
    'q': 'En el algoritmo K-Means, el método del codo (Elbow Method) ayuda a elegir el número óptimo de clusters K analizando:',
    'opts': ['El punto donde la reducción en la inercia (suma de distancias al cuadrado WCSS) se desacelera drásticamente', 'La cantidad máxima de iteraciones requeridas para alcanzar la convergencia', 'El punto en el que los centroides se vuelven linealmente independientes'], 'a': 0,
    'why': 'Grafica WCSS vs K; el "codo" señala el balance óptimo entre compacidad del cluster y complejidad del modelo.',
    'leccion': {
      'concepto': 'Al subir K, los grupos son más compactos. Si K es igual al número de datos, el error es cero pero inútil. Al graficar error vs K, se ve una curva como un brazo doblado: el punto del codo es donde agregar más grupos ya no mejora sustancialmente el modelo.',
      'regla': 'Método del codo: identifica el valor de K donde la ganancia de compacidad (WCSS) empieza a mostrar rendimientos decrecientes.',
      'pasos': 'Determinar K óptimo en K-Means = Método del Codo (Elbow Method).'
    }
  },
  {
    'id': 'd29', 'area': 'inteligente', 'tema': 'Métricas de evaluación: Recall (Sensibilidad) vs Precisión',
    'q': 'En un sistema de detección de fraudes bancarios donde es crítico no dejar escapar ningún caso fraudulento, la métrica prioritaria a optimizar es:',
    'opts': ['Recall (Sensibilidad o Tasa de Verdaderos Positivos)', 'Precisión (Precision)', 'Especificidad'], 'a': 0,
    'why': 'Recall = TP / (TP + FN); maximizarlo minimiza los Falsos Negativos (fraudes no detectados que se escapan).',
    'leccion': {
      'concepto': 'Un Falso Negativo en fraude significa que un ladrón robó y el sistema dijo "todo normal". Para no dejar escapar a ningún culpable, necesitas un Recall altísimo, aunque a veces des falsas alarmas que luego se aclaran.',
      'regla': 'Recall (Sensibilidad) = evitar Falsos Negativos (crítico en medicina y fraude). Precisión = evitar Falsas Alarmas (Falsos Positivos, ej. en spam).',
      'pasos': 'No dejar escapar ningún caso positivo real = Recall.'
    }
  },
  {
    'id': 'd30', 'area': 'inteligente', 'tema': 'Evaluación de modelos: Métrica F1-Score',
    'q': 'La métrica F1-Score se define matemáticamente como:',
    'opts': ['La media armónica entre la Precisión y el Recall', 'El promedio aritmético simple entre Verdaderos Positivos y Falsos Positivos', 'El producto de la exactitud (Accuracy) por la sensibilidad'], 'a': 0,
    'why': 'F1 = 2 × (Precisión × Recall) / (Precisión + Recall); castiga los desbalances extremos entre ambas métricas.',
    'leccion': {
      'concepto': 'Si tienes 100% de precisión pero 2% de recall, el promedio normal daría un 51% engañoso. La media armónica F1 castiga duramente si una de las dos métricas es mediocre, premiando solo a los modelos equilibrados.',
      'regla': 'F1-Score = Media armónica de Precisión y Recall. Ideal para datasets desbalanceados.',
      'pasos': 'Media armónica entre Precision y Recall = F1-Score.'
    }
  },
  {
    'id': 'd31', 'area': 'inteligente', 'tema': 'Reducción de dimensionalidad: Análisis de Componentes Principales (PCA)',
    'q': 'El objetivo fundamental del Análisis de Componentes Principales (PCA) es:',
    'opts': ['Proyectar los datos en nuevos ejes ortogonales que maximizan la varianza retenida con menos dimensiones', 'Clasificar las muestras mediante una combinación lineal de hiperplanos de soporte', 'Eliminar los atributos que presenten correlación nula con la variable objetivo'], 'a': 0,
    'why': 'Transforma variables correlacionadas en un conjunto menor de variables no correlacionadas (componentes principales).',
    'leccion': {
      'concepto': 'Si tienes una tabla con 100 columnas, muchas están repetidas o correlacionadas. PCA rota los ejes en el espacio para encontrar las direcciones donde los datos varían más, permitiendo pasar de 100 variables a 3 sin perder casi información.',
      'regla': 'PCA: técnica no supervisada de reducción de dimensionalidad que busca componentes ortogonales con máxima varianza.',
      'pasos': 'Menos dimensiones conservando la máxima varianza = PCA.'
    }
  },
  {
    'id': 'd32', 'area': 'inteligente', 'tema': 'Sistemas distribuidos: Teorema CAP de Brewer',
    'q': 'En un sistema distribuido con partición de red inevitable (P), el Teorema CAP demuestra que se debe elegir entre:',
    'opts': ['Consistencia (C) o Disponibilidad (A)', 'Caché (C) o Autenticación (A)', 'Concurrencia (C) o Aislamiento (A)'], 'a': 0,
    'why': 'Si se corta la comunicación entre nodos (partición), o rechazas peticiones para no dar datos desactualizados (C) o respondes con lo que tengas arriesgando inconsistencia (A).',
    'leccion': {
      'concepto': 'En una red de servidores, los cables a veces fallan (Partición de red). Si el servidor de México no puede hablar con el de España, ante una consulta: ¿Responde con datos viejos (Disponibilidad) o rechaza la consulta hasta que vuelva la conexión (Consistencia)? No puedes tener ambas.',
      'regla': 'Teorema CAP: En presencia de Partición (P), solo puedes garantizar Consistencia (CP) o Disponibilidad (AP).',
      'pasos': 'Teorema CAP = Consistencia, Disponibilidad, Tolerancia a particiones.'
    }
  },
  {
    'id': 'd33', 'area': 'inteligente', 'tema': 'Sistemas distribuidos: Remote Procedure Call (RPC)',
    'q': 'La tecnología RPC (Remote Procedure Call) permite a un desarrollador:',
    'opts': ['Invocar una función o método en un servidor remoto como si fuera una llamada local', 'Transferir archivos completos mediante el protocolo FTP de forma segura', 'Compilar aplicaciones sin contar con un entorno de desarrollo integrado'], 'a': 0,
    'why': 'Abstrae la serialización de datos (marshaling) y la comunicación por sockets en una simple llamada a función.',
    'leccion': {
      'concepto': 'En vez de armar peticiones HTTP manuales, escribir sockets y parsear JSON, con RPC llamas a calcularSaldo(idUsuario) exactamente igual que si estuviera en tu propia computadora, y el framework se encarga de llamar al servidor en la nube.',
      'regla': 'RPC (ej. gRPC) = abstracción de ejecución remota transparente con interfaz de función local.',
      'pasos': 'Llamar funciones en otra máquina como si fueran locales = RPC.'
    }
  },
  {
    'id': 'd34', 'area': 'inteligente', 'tema': 'Modelos de servicio en la nube: IaaS vs PaaS vs SaaS',
    'q': 'Un servicio en la nube como Heroku o Google App Engine, donde el desarrollador solo sube su código y la plataforma gestiona el sistema operativo y escalabilidad, es un ejemplo de:',
    'opts': ['PaaS (Platform as a Service)', 'IaaS (Infrastructure as a Service)', 'SaaS (Software as a Service)'], 'a': 0,
    'why': 'IaaS entrega máquinas virtuales en crudo; PaaS entrega el entorno de ejecución de código; SaaS entrega el software final listo para usar.',
    'leccion': {
      'concepto': 'La analogía de la pizza: 1) IaaS (AWS EC2): te dan la cocina y el horno vacíos; tú instalas todo. 2) PaaS (Heroku): te dan la masa y la cocina lista; tú solo pones tus ingredientes (tu código). 3) SaaS (Gmail, Google Docs): vas a la pizzería y te sirven la pizza lista para comer.',
      'regla': 'IaaS = infraestructura bruta (VMs, storage). PaaS = plataforma de ejecución para desarrolladores (subir código). SaaS = aplicación lista para usuario final.',
      'pasos': 'Desplegar solo el código sin tocar sistema operativo = PaaS.'
    }
  },
  {
    'id': 'd35', 'area': 'inteligente', 'tema': 'Sistemas distribuidos: Balanceo de carga (Least Connections)',
    'q': 'En un clúster distribuido, el algoritmo de balanceo de carga "Least Connections" asigna cada nueva petición entrante a:',
    'opts': ['El servidor que tenga la menor cantidad de conexiones activas en ese momento', 'Los servidores siguiendo una rotación estricta por turnos según su dirección IP', 'El servidor que tenga la mayor cantidad de memoria física instalada'], 'a': 0,
    'why': 'Es ideal cuando las peticiones tienen tiempos de procesamiento muy desiguales, evitando sobrecargar servidores con conexiones pesadas pendientes.',
    'leccion': {
      'concepto': 'Round Robin asigna 1 a 1 por turnos como repartir cartas. Pero si al servidor 1 le tocó una petición que tarda 1 hora, Round Robin le seguirá mandando gente. Least Connections mira la carga real: "este servidor tiene solo 2 personas activas; mándale la nueva a él".',
      'regla': 'Round Robin = turnos ciegos. Least Connections = servidor con menos conexiones activas en tiempo real.',
      'pasos': 'Menos conexiones activas actuales = Least Connections.'
    }
  },
  {
    'id': 'd36', 'area': 'inteligente', 'tema': 'Procesamiento masivo distribuido: Modelo MapReduce',
    'q': 'En el modelo de programación distribuida MapReduce, la fase Map se encarga de:',
    'opts': ['Filtrar y transformar los datos brutos generando pares clave-valor intermedios en paralelo', 'Consolidar y sumarizar todos los resultados en un único nodo maestro', 'Cifrar las comunicaciones entre los racks del centro de datos'], 'a': 0,
    'why': 'Los nodos de trabajo ejecutan Map sobre su fragmento local de datos; luego Shuffle agrupa por clave y Reduce agrega los valores.',
    'leccion': {
      'concepto': 'Imagina contar votos de 100 millones de ciudadanos. Fase Map: pones a 100 personas, cada una cuenta su urna local y genera papelitos ("candidato A: 1 voto"). Fase Shuffle: se juntan todos los papelitos del candidato A. Fase Reduce: una persona suma todos los papelitos de A y da el gran total.',
      'regla': 'MapReduce: Map = transforma y emite pares (clave, valor) en paralelo. Reduce = combina y agrega valores para cada clave.',
      'pasos': 'Fase Map = generar pares clave-valor intermedios en paralelo.'
    }
  },
  {
    'id': 'd37', 'area': 'inteligente', 'tema': 'Representación del conocimiento: Redes semánticas y Marcos (Frames)',
    'q': 'En inteligencia artificial simbólica, ¿qué mecanismo representa conceptos mediante estructuras con atributos (slots) y valores por defecto que pueden heredarse jerárquicamente?',
    'opts': ['Marcos (Frames)', 'Regresión lineal simple', 'K-Means'], 'a': 0,
    'why': 'Los marcos (frames), propuestos por Marvin Minsky, organizan el conocimiento en registros con ranuras (slots), valores por defecto y herencia entre clases.',
    'leccion': {
      'concepto': 'Un marco (frame) es similar a una clase/objeto: describe una entidad estereotipada (ej. "Automóvil") con atributos (ruedas=4, combustible) y permite heredar propiedades.',
      'regla': 'Estructuras con slots y valores por defecto = Marcos (Frames). Grafos de nodos y aristas etiquetadas ("es_un", "tiene") = Redes semánticas.',
      'pasos': 'Identifica las palabras clave "atributos/slots" y "valores por defecto" -> Marcos (Frames).'
    }
  },
  {
    'id': 'd38', 'area': 'inteligente', 'tema': 'Sistemas basados en conocimiento: Arquitectura y componentes',
    'q': 'En la arquitectura clásica de un sistema experto (basado en conocimiento), ¿qué componente aplica las reglas lógicas sobre los hechos conocidos para derivar nuevas conclusiones?',
    'opts': ['El motor de inferencia', 'El balanceador de carga', 'El analizador léxico'], 'a': 0,
    'why': 'El motor de inferencia separa el mecanismo de razonamiento de la base de conocimiento (hechos y reglas), permitiendo encadenamiento hacia adelante o hacia atrás.',
    'leccion': {
      'concepto': 'Un sistema experto tiene cuatro piezas clave: Base de conocimiento (reglas y hechos), Motor de inferencia (el razonador), Módulo de explicación y Adquisición de conocimiento.',
      'regla': 'Base de conocimiento = qué sabe. Motor de inferencia = cómo razona para deducir conclusiones.',
      'pasos': 'El componente que aplica reglas sobre hechos = Motor de inferencia.'
    }
  },
  {
    'id': 'd39', 'area': 'inteligente', 'tema': 'Reconocimiento de patrones: Matrices de semejanza y aprendizaje',
    'q': 'En reconocimiento de patrones, al construir una matriz de semejanza (o disimilitud) entre n objetos usando una métrica simétrica como la distancia euclidiana, ¿qué propiedad cumple siempre la diagonal principal?',
    'opts': ['Todos los elementos de la diagonal representan la máxima similitud (o distancia 0) porque comparan cada objeto consigo mismo', 'Todos los elementos de la diagonal son infinitos', 'La diagonal contiene los pesos sinápticos de una red neuronal'], 'a': 0,
    'why': 'La distancia de un objeto consigo mismo siempre es d(x, x) = 0 (y la similitud consigo mismo es máxima), además de que la matriz es simétrica: d(x, y) = d(y, x).',
    'leccion': {
      'concepto': 'Una matriz de semejanza/disimilitud de tamaño n×n compara cada par de objetos del conjunto de datos para tareas como agrupamiento (clustering) o KNN.',
      'regla': 'En una matriz de distancias: diagonal = 0 y matriz simétrica (M[i][j] = M[j][i]).',
      'pasos': 'Comparar un objeto consigo mismo produce distancia 0 (máxima semejanza).'
    }
  },
  {
    'id': 'd40', 'area': 'inteligente', 'tema': 'Optimización: Programación lineal (función objetivo y restricciones)',
    'q': 'Una fábrica desea maximizar su ganancia Z = 30x + 50y sujeta a límites de materia prima y horas máquina expresados como desigualdades lineales. ¿Qué técnica matemática modela y resuelve exactamente este problema?',
    'opts': ['Programación lineal (ej. método Simplex)', 'Agrupamiento jerárquico aglomerativo', 'Análisis de componentes principales (PCA)'], 'a': 0,
    'why': 'La programación lineal optimiza (maximiza o minimiza) una función objetivo lineal sujeta a un conjunto de restricciones lineales.',
    'leccion': {
      'concepto': 'Los problemas de optimización buscan el mejor valor posible de una función objetivo dentro de una región factible definida por restricciones.',
      'regla': 'Función objetivo lineal + restricciones lineales = Programación Lineal (resuelta con Simplex o puntos interiores).',
      'pasos': 'Maximizar Z = 30x + 50y con desigualdades lineales es la definición exacta de Programación Lineal.'
    }
  },
  {
    'id': 'd41', 'area': 'inteligente', 'tema': 'Optimización combinatoria: Algoritmos genéticos (metaheurísticas)',
    'q': 'En un algoritmo genético aplicado a optimización combinatoria, ¿cuál es el propósito del operador de mutación?',
    'opts': ['Introducir diversidad aleatoria en la población para evitar quedar atrapado en óptimos locales', 'Eliminar las restricciones del problema', 'Garantizar convergencia en exactamente una iteración'], 'a': 0,
    'why': 'Mientras la selección y el cruce explotan buenas soluciones existentes, la mutación explora nuevas regiones del espacio de búsqueda evitando convergencia prematura.',
    'leccion': {
      'concepto': 'Los algoritmos genéticos imitan la evolución natural: Selección (sobreviven los más aptos), Cruce (combinan genes de padres) y Mutación (pequeños cambios aleatorios).',
      'regla': 'Mutación = diversidad y escape de óptimos locales.',
      'pasos': 'Sin mutación la población se vuelve idéntica y se estanca en un óptimo local.'
    }
  },
  {
    'id': 'd42', 'area': 'inteligente', 'tema': 'Minería de datos: Métodos de selección de variables (Filter vs Wrapper)',
    'q': '¿Cuál es la diferencia principal entre un método de selección de variables tipo Filter y uno tipo Wrapper?',
    'opts': ['Filter evalúa atributos con medidas estadísticas independientes del modelo, mientras que Wrapper evalúa subconjuntos entrenando el algoritmo predictivo', 'Filter siempre crea variables nuevas sintéticas como PCA', 'Wrapper no requiere etiquetas ni datos de entrenamiento'], 'a': 0,
    'why': 'Los métodos Filter (correlación, chi-cuadrada, ganancia de información) son rápidos e independientes del clasificador; los Wrapper (Forward/Backward Selection) son más costosos pero optimizan el desempeño del modelo específico.',
    'leccion': {
      'concepto': 'A diferencia de PCA (que extrae variables combinadas), la selección de variables elige un subconjunto de las características originales, mejorando interpretabilidad y reduciendo ruido.',
      'regla': 'Filter = estadística rápida, independiente del modelo. Wrapper = evalúa subconjuntos usando el propio modelo. Embedded = selecciona durante el entrenamiento (ej. Lasso, árboles).',
      'pasos': 'Filter = independiente del algoritmo; Wrapper = envuelve y entrena el algoritmo para medir desempeño.'
    }
  },
  {
    'id': 'd43', 'area': 'inteligente', 'tema': 'Cómputo distribuido: Comunicación por paso de mensajes (MPI) vs memoria compartida',
    'q': 'En un clúster de cómputo distribuido donde cada nodo posee su propia memoria física independiente, ¿qué paradigma de comunicación se utiliza para intercambiar datos entre procesos de distintos nodos?',
    'opts': ['Paso de mensajes (como MPI)', 'Variables globales en memoria compartida sin red', 'Interrupciones locales del reloj de un solo núcleo'], 'a': 0,
    'why': 'En sistemas de memoria distribuida no existe un espacio físico de direcciones común, por lo que los procesos se coordinan enviando y recibiendo mensajes explícitos (ej. MPI_Send / MPI_Recv).',
    'leccion': {
      'concepto': 'En un servidor multinúcleo los hilos comparten RAM (OpenMP / hilos POSIX). En un clúster de varias computadoras en red, cada máquina tiene su propia RAM y deben comunicarse por mensajes.',
      'regla': 'Memoria compartida = OpenMP / hilos. Memoria distribuida (clúster) = Paso de mensajes (MPI).',
      'pasos': 'Nodos con memoria física independiente -> Paso de mensajes (MPI).'
    }
  },
  {
    'id': 'd44', 'area': 'inteligente', 'tema': 'Cómputo paralelo: Procesos e hilos y condiciones de carrera',
    'q': 'Cuando múltiples hilos de un programa paralelo leen y modifican simultáneamente un mismo contador en memoria compartida sin sincronización, produciendo resultados impredecibles, ocurre:',
    'opts': ['Una condición de carrera (race condition)', 'Una fragmentación interna de disco', 'Un error de sintaxis en tiempo de compilación'], 'a': 0,
    'why': 'El resultado depende del entrelazado no determinista de ejecución de los hilos; se previene protegiendo la sección crítica con mutex, semáforos u operaciones atómicas.',
    'leccion': {
      'concepto': 'Si dos hilos leen contador=5 al mismo tiempo, ambos suman 1 y escriben 6, se pierde un incremento. Eso es una condición de carrera.',
      'regla': 'Acceso concurrente sin sincronización a recurso compartido mutable = Condición de carrera (Race Condition).',
      'pasos': 'Resultados impredecibles por acceso simultáneo sin candado = Condición de carrera.'
    }
  },
  {
    'id': 'd45', 'area': 'inteligente', 'tipo': 'inline_choice',
    'tema': 'Reactivo de innovación (inline choice): Distancia euclidiana y clasificación KNN',
    'q': 'En un problema de reconocimiento de patrones, la distancia euclidiana entre los vectores A = (1, 2) y B = (4, 6) es {{0}}. Si al clasificar un nuevo objeto con KNN (K = 1) sus vecinos más cercanos están a distancia 2 (clase Roja) y distancia 5 (clase Azul), el algoritmo asignará la clase {{1}}.',
    'huecos': [
      {'opts': ['3', '5', '7', '25'], 'a': 1},
      {'opts': ['Roja', 'Azul', 'Indeterminada', 'Un promedio de ambas'], 'a': 0}
    ],
    'opts': ['5 y Roja'], 'a': 0,
    'why': 'd(A,B) = √[(4−1)² + (6−2)²] = √(9 + 16) = √25 = 5. Con K=1, KNN asigna la etiqueta del vecino más próximo (menor distancia = 2 -> clase Roja).',
    'leccion': {
      'concepto': 'La distancia euclidiana mide la similitud geométrica entre vectores de características y es la métrica clásica de KNN.',
      'regla': 'd = √(Σ (xᵢ − yᵢ)²). En KNN con K=1 gana la clase del vecino con menor distancia.',
      'pasos': 'Diferencias: (4−1)=3 y (6−2)=4 -> triángulo 3-4-5 -> distancia = 5. Menor distancia = 2 -> clase Roja.'
    }
  },
  {
    'id': 'd46', 'area': 'inteligente', 'tipo': 'order',
    'tema': 'Reactivo de innovación (order): Secuencia del proceso KDD',
    'q': 'Ordene cronológicamente las cinco etapas del proceso KDD (Knowledge Discovery in Databases) desde los datos crudos hasta el conocimiento útil.',
    'opts': [
      'Selección de datos relevantes desde las fuentes',
      'Preprocesamiento y limpieza (ruido, duplicados y valores faltantes)',
      'Transformación y reducción (normalización, ingeniería de características)',
      'Minería de datos (aplicación de algoritmos para extraer patrones)',
      'Interpretación y evaluación de los patrones obtenidos'
    ],
    'a': 0, 'orden_correcto': [0, 1, 2, 3, 4],
    'why': 'El flujo estándar KDD definido por Fayyad sigue exactamente: Selección -> Preprocesamiento -> Transformación -> Minería de datos -> Interpretación/Evaluación.',
    'leccion': {
      'concepto': 'La minería de datos es solo una etapa dentro del proceso integral KDD para convertir datos crudos en conocimiento accionable.',
      'regla': 'Orden KDD: Selección -> Preprocesamiento -> Transformación -> Minería -> Evaluación/Interpretación.',
      'pasos': 'Primero se eligen los datos, luego se limpian, se transforman al formato del modelo, se minan patrones y finalmente se evalúan.'
    }
  },
  {
    'id': 'd47', 'area': 'inteligente', 'tipo': 'choice2',
    'tema': 'Reactivo de innovación (choice): Mitigación del sobreajuste (Overfitting)',
    'q': 'Una red neuronal profunda alcanza 99% de exactitud en entrenamiento pero solo 68% en validación. Seleccione las DOS técnicas adecuadas para reducir este sobreajuste (overfitting).',
    'opts': [
      'Aplicar regularización (L1/L2) y/o Dropout durante el entrenamiento',
      'Incrementar la cantidad y diversidad de datos de entrenamiento (o usar aumento de datos y validación cruzada)',
      'Aumentar drásticamente el número de capas y neuronas sin regularización',
      'Entrenar durante muchas más épocas sobre el mismo conjunto pequeño hasta lograr pérdida cero',
      'Eliminar el conjunto de validación para usar esos datos sin evaluar generalización'
    ],
    'a': 0, 'correctas': [0, 1],
    'why': 'La regularización/Dropout restringe la complejidad efectiva del modelo y más datos diversos mejoran la generalización. Aumentar capacidad o épocas sin control empeora el overfitting.',
    'leccion': {
      'concepto': 'El sobreajuste ocurre cuando el modelo memoriza ruido del conjunto de entrenamiento y pierde capacidad de generalizar a datos nuevos.',
      'regla': 'Combatir overfitting: regularización (L1/L2), Dropout, Early Stopping, más datos y poda/menor complejidad.',
      'pasos': 'Descarta acciones que aumenten memorización (más capas/épocas sin control) y elige regularización y más datos.'
    }
  },
  {
    'id': 'd48', 'area': 'inteligente', 'tipo': 'inline_choice',
    'tema': 'Reactivo de innovación (inline choice): Etapas de un sistema de inferencia difusa',
    'q': 'En un controlador de lógica difusa tipo Mamdani, el proceso que transforma una entrada numérica exacta (crisp) en grados de pertenencia mediante funciones de membresía se llama {{0}}, mientras que la etapa final que convierte el conjunto difuso agregado en un valor numérico concreto de salida (por ejemplo, usando el centroide) se llama {{1}}.',
    'huecos': [
      {'opts': ['fuzzificación', 'defuzzificación', 'backpropagation', 'normalización Z-Score'], 'a': 0},
      {'opts': ['fuzzificación', 'defuzzificación', 'tokenización', 'agrupamiento jerárquico'], 'a': 1}
    ],
    'opts': ['fuzzificación y defuzzificación'], 'a': 0,
    'why': 'Un sistema difuso sigue el flujo: entrada crisp -> fuzzificación -> motor de inferencia (reglas SI-ENTONCES) -> defuzzificación -> salida crisp.',
    'leccion': {
      'concepto': 'La lógica difusa permite razonar con conceptos graduales (ej. temperatura "tibia") mapeando valores reales al intervalo [0, 1].',
      'regla': 'Crisp -> Difuso = Fuzzificación. Difuso -> Crisp (centroide) = Defuzzificación.',
      'pasos': 'Asocia la entrada a funciones de membresía con fuzzificación y la salida numérica final con defuzzificación.'
    }
  },
  {
    'id': 'd49', 'area': 'inteligente', 'tipo': 'choice2',
    'tema': 'Reactivo de innovación (choice): Propiedades de heurísticas en búsqueda A*',
    'q': 'Respecto al algoritmo de búsqueda informada A* con función f(n) = g(n) + h(n), seleccione las DOS afirmaciones correctas.',
    'opts': [
      'Si la heurística h(n) es admisible (nunca sobreestima el costo real restante), A* en búsqueda en árbol garantiza encontrar la solución óptima',
      'Si h(n) es consistente (cumple h(n) ≤ c(n, n\') + h(n\')), entonces también es admisible y garantiza optimalidad en búsqueda en grafos',
      'Si h(n) sobreestima el costo real por un factor de 10, A* sigue garantizando siempre el camino óptimo',
      'A* ignora el costo acumulado g(n) y solo evalúa h(n)',
      'Cuando h(n) = 0 para todo nodo, A* se comporta exactamente igual que búsqueda en profundidad (DFS)'
    ],
    'a': 0, 'correctas': [0, 1],
    'why': 'Una heurística admisible asegura optimalidad en árboles y una consistente (que implica admisibilidad) asegura optimalidad en grafos sin reexpandir nodos. Si h(n)=0, A* equivale a búsqueda de costo uniforme/Dijkstra, no a DFS.',
    'leccion': {
      'concepto': 'A* combina el costo ya recorrido g(n) con una estimación optimista h(n) hacia la meta.',
      'regla': 'Admisible: h(n) ≤ h*(n). Consistente: h(n) ≤ c(n,n\') + h(n\'). Consistencia implica admisibilidad.',
      'pasos': 'Descarta sobreestimación, ignorar g(n) (eso es Greedy Best-First) y confundir h=0 con DFS.'
    }
  },
  {
    'id': 'd50', 'area': 'inteligente', 'tipo': 'order',
    'tema': 'Reactivo de innovación (order): Ciclo evolutivo de un Algoritmo Genético',
    'q': 'Ordene secuencialmente las etapas principales de una iteración de un Algoritmo Genético para optimización combinatoria.',
    'opts': [
      'Generar la población inicial de individuos (cromosomas candidatos)',
      'Evaluar la aptitud (fitness) de cada individuo según la función objetivo',
      'Seleccionar los padres con mejor aptitud (ej. ruleta o torneo)',
      'Aplicar operadores de cruce (crossover) y mutación para crear descendencia',
      'Formar la nueva generación y repetir hasta cumplir el criterio de paro'
    ],
    'a': 0, 'orden_correcto': [0, 1, 2, 3, 4],
    'why': 'Todo algoritmo genético sigue el ciclo evolutivo: población inicial -> evaluación de fitness -> selección -> cruce y mutación -> reemplazo generacional.',
    'leccion': {
      'concepto': 'Los algoritmos genéticos son metaheurísticas inspiradas en la evolución natural para explorar espacios de búsqueda enormes.',
      'regla': 'Ciclo genético: Inicializar -> Evaluar fitness -> Seleccionar -> Cruzar/Mutar -> Reemplazar.',
      'pasos': 'No puedes seleccionar sin evaluar fitness primero, ni cruzar sin haber seleccionado padres.'
    }
  },
  {
    'id': 'd51', 'area': 'inteligente', 'grupo_id': 'caso_int_ml',
    'tema': 'Multirreactivo (Cómputo inteligente): Cálculo de Precisión y Recall en matriz de confusión',
    'texto': 'CASO DE ESTUDIO (Evaluación de clasificador de fraude): Un modelo de aprendizaje supervisado evalúa 1,000 transacciones bancarias (50 fraudulentas reales y 950 legítimas) y produce la siguiente matriz de confusión: Verdaderos Positivos (VP) = 40, Falsos Negativos (FN) = 10, Falsos Positivos (FP) = 10, Verdaderos Negativos (VN) = 940.',
    'q': 'Con base en la matriz de confusión del caso, ¿cuál es el valor de Precisión (Precision) y Sensibilidad (Recall) para la clase fraude?',
    'opts': ['Precisión = 0.80 y Recall = 0.80', 'Precisión = 0.98 y Recall = 0.80', 'Precisión = 0.40 y Recall = 0.94'], 'a': 0,
    'why': 'Precisión = VP / (VP + FP) = 40 / (40 + 10) = 0.80. Recall = VP / (VP + FN) = 40 / (40 + 10) = 0.80. (0.98 corresponde a la Exactitud global = 980/1000).',
    'leccion': {
      'concepto': 'La matriz de confusión permite calcular métricas específicas para la clase positiva que revelan el desempeño real más allá de la exactitud global.',
      'regla': 'Precisión = VP/(VP+FP) | Recall = VP/(VP+FN) | Exactitud = (VP+VN)/Total.',
      'pasos': 'Sustituye VP=40, FP=10, FN=10: tanto Precisión como Recall dan 40/50 = 0.80.'
    }
  },
  {
    'id': 'd52', 'area': 'inteligente', 'grupo_id': 'caso_int_ml',
    'tema': 'Multirreactivo (Cómputo inteligente): Paradoja de la exactitud en clases desbalanceadas',
    'texto': 'CASO DE ESTUDIO (Evaluación de clasificador de fraude): Un modelo de aprendizaje supervisado evalúa 1,000 transacciones bancarias (50 fraudulentas reales y 950 legítimas) y produce la siguiente matriz de confusión: Verdaderos Positivos (VP) = 40, Falsos Negativos (FN) = 10, Falsos Positivos (FP) = 10, Verdaderos Negativos (VN) = 940.',
    'q': '¿Por qué en este problema de detección de fraude (5% positivos, 95% negativos) la exactitud global (Accuracy) por sí sola es una métrica insuficiente?',
    'opts': [
      'Porque un modelo trivial que clasifique todas las transacciones como legítimas obtendría 95% de exactitud sin detectar ningún fraude (Recall = 0%)',
      'Porque la exactitud solo puede calcularse en algoritmos de agrupamiento no supervisado',
      'Porque la exactitud siempre devuelve valores mayores a 1 cuando hay muchos verdaderos negativos'
    ], 'a': 0,
    'why': 'Con clases desbalanceadas (95% negativos), predecir siempre la clase mayoritaria logra 95% de exactitud siendo completamente inútil; por ello se usan Precisión, Recall, F1-Score o AUC-PR.',
    'leccion': {
      'concepto': 'En datasets desbalanceados (fraude, diagnóstico médico, intrusiones), la exactitud enmascara fallos graves sobre la clase minoritaria.',
      'regla': 'Clases desbalanceadas -> priorizar Recall, Precisión y F1-Score (no confiar solo en Accuracy).',
      'pasos': 'Calcula qué pasaría si el modelo dijera "no fraude" a todo: acertaría 950/1000 = 95%, pero fallaría 100% de los fraudes.'
    },
    'subarea': '4.2 Minería de datos',
  },
  {
    'id': 'd53', 'area': 'inteligente', 'subarea': '4.3 Cómputo distribuido',
    'tema': 'Replicación de datos: intersección de cuórums',
    'q': 'Un registro se replica en cinco nodos. Una escritura se confirma cuando tres réplicas la almacenan. ¿Cuántas réplicas distintas como mínimo debe consultar una lectura para que al menos una pertenezca al conjunto que confirmó la escritura?',
    'opts': ['Dos réplicas', 'Cuatro réplicas', 'Tres réplicas'],
    'a': 2,
    'why': 'Fuera del grupo de tres réplicas que confirmó la escritura quedan dos. Una lectura de dos podría consultar solo esas dos. Toda selección de tres incluye al menos una del grupo de escritura.',
    'leccion': {
      'concepto': 'Un cuórum es el conjunto de réplicas cuya participación exige una operación. Los conjuntos de lectura y escritura pueden solaparse aunque consulten nodos distintos.',
      'regla': 'Si N es el número de réplicas, R el tamaño del cuórum de lectura y W el de escritura, R + W > N garantiza una intersección.',
      'pasos': 'Con N = 5 y W = 3, resuelve R + 3 > 5. El menor entero que cumple la desigualdad es 3.'
    }
  }
]

print("Inteligente questions count:", len(INTELIGENTE_QS))
