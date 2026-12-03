// Banco de reactivos de práctica y micro-lecciones explicadas desde cero — EGEL Plus COMPU
// Formato: { id, area, tema, texto (opcional), q, opts:[3], a (índice correcto), why, leccion: { concepto, regla, pasos } }
// area: algoritmia | base | aplicacion | inteligente | lenguaje

const AREAS = {
  algoritmia:  { nombre: 'Algoritmia',                    corto: 'Algoritmia',         reactivosExamen: 40 },
  base:        { nombre: 'Desarrollo de software de base', corto: 'Software de base',   reactivosExamen: 30 },
  aplicacion:  { nombre: 'Desarrollo de software de aplicación', corto: 'Software de aplicación', reactivosExamen: 40 },
  inteligente: { nombre: 'Soluciones de cómputo inteligente', corto: 'Cómputo inteligente', reactivosExamen: 30 },
  lenguaje:    { nombre: 'Lenguaje y comunicación',        corto: 'Lenguaje',           reactivosExamen: 60 }
};

const BANCO = [
  {
    "id": "a01",
    "area": "algoritmia",
    "tema": "Búsqueda binaria y complejidad logarítmica",
    "q": "En un arreglo ordenado, ¿cuál es la complejidad temporal de la búsqueda binaria?",
    "opts": [
      "O(n)",
      "O(log n)",
      "O(n log n)"
    ],
    "a": 1,
    "why": "En cada paso descarta la mitad de los elementos, por lo que el número de comparaciones crece con el logaritmo del tamaño.",
    "leccion": {
      "concepto": "La búsqueda binaria busca un elemento partiendo a la mitad en cada paso, igual que buscar una palabra en un diccionario abriéndolo exactamente al centro.",
      "regla": "Requisito obligatorio: el arreglo DEBE estar ordenado. Complejidad temporal promedio y peor caso: O(log n).",
      "pasos": "1. Comparar con el centro. 2. Descartar la mitad donde seguro no está. 3. Repetir: partir sucesivamente a la mitad equivale al logaritmo en base 2."
    },
    "subarea": "1.1 Análisis y diseño de algoritmos"
  },
  {
    "id": "a02",
    "area": "algoritmia",
    "tema": "Estructuras lineales: Pila (LIFO) vs Cola (FIFO)",
    "q": "Una estructura en la que el último elemento en entrar es el primero en salir se denomina:",
    "opts": [
      "Cola",
      "Pila",
      "Árbol"
    ],
    "a": 1,
    "why": "La pila es LIFO (last in, first out). La cola es FIFO.",
    "leccion": {
      "concepto": "Imagina una pila de platos: el último plato que colocas encima es el primero que retiras. En cambio, una cola es la fila del banco: el primero que llega es el primero atendido.",
      "regla": "Pila = LIFO (Last In, First Out). Cola = FIFO (First In, First Out).",
      "pasos": "Identifica la regla de salida en el reactivo: \"último en entrar, primero en salir\" = Pila."
    },
    "subarea": "1.2 Estructuras de datos"
  },
  {
    "id": "a03",
    "area": "algoritmia",
    "tema": "Tablas Hash y funciones hash",
    "q": "La principal ventaja de una tabla hash es que permite:",
    "opts": [
      "Mantener los datos ordenados",
      "Localizar un elemento por su clave en tiempo promedio O(1)",
      "Recorrer los datos en orden alfabético"
    ],
    "a": 1,
    "why": "La función hash calcula la posición del elemento, evitando recorrer la estructura completa.",
    "leccion": {
      "concepto": "Una tabla hash usa una fórmula matemática que transforma la clave directamente en la casilla de memoria donde está guardado el dato, sin tener que buscar elemento por elemento.",
      "regla": "La búsqueda, inserción y borrado promedio en una tabla hash se hace en tiempo constante O(1).",
      "pasos": "La tabla hash no ordena datos; su superpoder es el acceso instantáneo O(1) mediante la clave."
    },
    "subarea": "1.2 Estructuras de datos"
  },
  {
    "id": "a04",
    "area": "algoritmia",
    "tema": "Recursión y caso base",
    "q": "En un algoritmo recursivo, ¿qué elemento impide que la recursión continúe indefinidamente?",
    "opts": [
      "El caso base, que detiene las llamadas",
      "La variable global que acumula el resultado",
      "La llamada a la función dentro de sí misma"
    ],
    "a": 0,
    "why": "Sin un caso base que corte la recursión, las llamadas se apilan hasta agotar la memoria.",
    "leccion": {
      "concepto": "Una función recursiva se llama a sí misma para resolver un problema más pequeño. El caso base es el freno de mano: la condición donde la función responde directamente sin volverse a llamar.",
      "regla": "Todo algoritmo recursivo necesita al menos un caso base. Sin él ocurre un Stack Overflow (desbordamiento de pila).",
      "pasos": "Busca siempre la condición if de parada (ej. if n <= 1 return 1); ese es el caso base."
    },
    "subarea": "1.1 Análisis y diseño de algoritmos"
  },
  {
    "id": "a05",
    "area": "algoritmia",
    "tema": "Algoritmos de ordenamiento: Quicksort",
    "q": "¿Qué algoritmo de ordenamiento tiene mejor complejidad en el caso promedio?",
    "opts": [
      "Ordenamiento burbuja, O(n²)",
      "Quicksort, O(n log n)",
      "Ordenamiento por inserción, O(n²)"
    ],
    "a": 1,
    "why": "Quicksort divide el problema y ordena por particiones; su costo promedio es O(n log n).",
    "leccion": {
      "concepto": "Quicksort elige un elemento pivote y acomoda los menores a la izquierda y los mayores a la derecha, repitiendo el proceso en cada mitad.",
      "regla": "Quicksort promedia O(n log n), superando ampliamente a los algoritmos cuadráticos elementales O(n²) como burbuja e inserción.",
      "pasos": "Para ordenar n elementos, O(n log n) es drásticamente más eficiente que O(n²)."
    },
    "subarea": "1.1 Análisis y diseño de algoritmos"
  },
  {
    "id": "a06",
    "area": "algoritmia",
    "tema": "Árboles binarios de búsqueda: Recorrido Inorden",
    "q": "En un árbol binario de búsqueda, ¿qué recorrido entrega los elementos en orden ascendente?",
    "opts": [
      "Preorden",
      "Inorden",
      "Postorden"
    ],
    "a": 1,
    "why": "El recorrido inorden visita izquierda, raíz y derecha, lo que produce la secuencia ordenada del ABB.",
    "leccion": {
      "concepto": "En un árbol binario de búsqueda, los menores están a la izquierda de la raíz y los mayores a la derecha. El recorrido Inorden visita: Izquierda -> Raíz -> Derecha.",
      "regla": "Regla de oro: En un ABB, el recorrido Inorden siempre produce los elementos ordenados de menor a mayor.",
      "pasos": "Asocia: \"Inorden\" = \"En orden ascendente\". Preorden empieza en raíz; Postorden termina en raíz."
    },
    "subarea": "1.2 Estructuras de datos"
  },
  {
    "id": "a07",
    "area": "algoritmia",
    "tema": "Recorridos en grafos: BFS con cola",
    "q": "Para implementar un recorrido en amplitud (BFS) sobre un grafo se utiliza:",
    "opts": [
      "Una pila",
      "Una cola",
      "Un montículo"
    ],
    "a": 1,
    "why": "BFS procesa los nodos por niveles y necesita una cola para respetar el orden de descubrimiento.",
    "leccion": {
      "concepto": "BFS (Breadth-First Search) explora un grafo nivel por nivel, como una onda que se expande: primero todos los vecinos inmediatos (distancia 1), luego los de distancia 2.",
      "regla": "BFS usa una COLA (FIFO) para visitar en orden de llegada. DFS (profundidad) usa una PILA (LIFO).",
      "pasos": "Amplitud/Nivel = Cola. Profundidad/Camino largo = Pila."
    },
    "subarea": "1.2 Estructuras de datos"
  },
  {
    "id": "a08",
    "area": "algoritmia",
    "tema": "Sistemas numéricos: Binario a decimal",
    "q": "El número binario 1011 equivale en decimal a:",
    "opts": [
      "9",
      "11",
      "13"
    ],
    "a": 1,
    "why": "1·8 + 0·4 + 1·2 + 1·1 = 11.",
    "leccion": {
      "concepto": "Cada posición en binario representa una potencia de 2, de derecha a izquierda: 1, 2, 4, 8, 16, 32...",
      "regla": "Para 1011: (1×8) + (0×4) + (1×2) + (1×1) = 8 + 0 + 2 + 1 = 11.",
      "pasos": "Multiplica cada bit por su potencia correspondiente (8, 4, 2, 1) y suma los resultados activos."
    },
    "subarea": "1.3 Matemáticas discretas"
  },
  {
    "id": "a09",
    "area": "algoritmia",
    "tema": "Leyes de De Morgan en lógica booleana",
    "q": "Aplicando la ley de De Morgan, la expresión ¬(p ∧ q) es equivalente a:",
    "opts": [
      "¬p ∧ ¬q",
      "¬p ∨ ¬q",
      "p ∨ q"
    ],
    "a": 1,
    "why": "La negación de una conjunción equivale a la disyunción de las negaciones.",
    "leccion": {
      "concepto": "Las leyes de De Morgan dicen qué pasa al negar una combinación lógica completa: la negación se reparte a cada término y el conector se voltea.",
      "regla": "¬(p ∧ q) ≡ ¬p ∨ ¬q. Asimismo, ¬(p ∨ q) ≡ ¬p ∧ ¬q.",
      "pasos": "Invierte el conector central (∧ se vuelve ∨) y niega cada variable individualmente."
    },
    "subarea": "1.4 Lógica computacional"
  },
  {
    "id": "a10",
    "area": "algoritmia",
    "tema": "Combinatoria: Combinaciones sin repetición",
    "q": "¿Cuántas combinaciones de 2 elementos se pueden formar con 5 elementos distintos?",
    "opts": [
      "10",
      "20",
      "5"
    ],
    "a": 0,
    "why": "C(5,2) = 5! / (2!·3!) = 10. El orden no importa, por eso no son 20.",
    "leccion": {
      "concepto": "Una combinación selecciona elementos donde el orden NO importa (ej. elegir 2 frutas para ensalada: manzana y pera es el mismo combo que pera y manzana).",
      "regla": "Fórmula: C(n, r) = n! / [r!(n-r)!]. Para n=5 y r=2: (5×4) / (2×1) = 20 / 2 = 10.",
      "pasos": "Si el orden importara sería permutación (5×4 = 20). Como no importa, divides entre 2! (= 2): 20 / 2 = 10."
    },
    "subarea": "1.3 Matemáticas discretas"
  },
  {
    "id": "a11",
    "area": "algoritmia",
    "tema": "Complejidad algorítmica: Ciclos anidados",
    "q": "Un algoritmo con dos ciclos anidados, cada uno de 0 a n−1, tiene complejidad:",
    "opts": [
      "O(n)",
      "O(n²)",
      "O(log n)"
    ],
    "a": 1,
    "why": "El ciclo interno se ejecuta n veces por cada una de las n iteraciones externas.",
    "leccion": {
      "concepto": "Si por cada vuelta de una rueda externa de n pasos, una rueda interna da otros n pasos, el total de pasos es n × n.",
      "regla": "Dos bucles anidados que recorren hasta n producen una complejidad cuadrática O(n²).",
      "pasos": "Multiplica las iteraciones: n × n = n² -> O(n²)."
    },
    "subarea": "1.1 Análisis y diseño de algoritmos"
  },
  {
    "id": "a12",
    "area": "algoritmia",
    "tema": "Modelado formal: Redes de Petri",
    "q": "Las redes de Petri se emplean principalmente para modelar:",
    "opts": [
      "Consultas a bases de datos",
      "Concurrencia y sincronización de procesos",
      "Diseño de interfaces gráficas"
    ],
    "a": 1,
    "why": "Sus lugares y transiciones representan estados y eventos concurrentes con recursos compartidos.",
    "leccion": {
      "concepto": "Una Red de Petri es una herramienta matemática y gráfica con lugares (círculos), transiciones (barras) y fichas (tokens) que fluyen simulando procesos simultáneos.",
      "regla": "Uso principal en sistemas computacionales: modelar concurrencia, sincronización, paralelismo y exclusión mutua.",
      "pasos": "Asocia inmediatamente: \"Redes de Petri\" = \"Sistemas concurrentes y sincronización\"."
    },
    "subarea": "1.3 Matemáticas discretas"
  },
  {
    "id": "a13",
    "area": "algoritmia",
    "tema": "Acceso directo en arreglos",
    "q": "Acceder a un elemento de un arreglo mediante su índice tiene complejidad:",
    "opts": [
      "O(1)",
      "O(n)",
      "O(log n)"
    ],
    "a": 0,
    "why": "El arreglo ocupa posiciones contiguas: la dirección se calcula con una operación aritmética, sin recorrer.",
    "leccion": {
      "concepto": "Los arreglos se guardan en memoria contigua. La computadora calcula la dirección exacta con una simple fórmula: dirección_base + (índice × tamaño).",
      "regla": "El acceso por índice en un arreglo es de tiempo constante O(1), sin importar el tamaño del arreglo.",
      "pasos": "No hay que buscar ni recorrer nada; es un salto directo de memoria en un solo paso de reloj."
    },
    "subarea": "1.2 Estructuras de datos"
  },
  {
    "id": "a14",
    "area": "algoritmia",
    "tema": "Peor caso de Quicksort",
    "q": "¿Cuál es el peor caso de Quicksort?",
    "opts": [
      "O(n log n)",
      "O(n²)",
      "O(n)"
    ],
    "a": 1,
    "why": "Con un pivote mal elegido (por ejemplo, el primero de un arreglo ya ordenado) las particiones quedan desbalanceadas y degenera en O(n²).",
    "leccion": {
      "concepto": "Quicksort es rápido cuando el pivote parte el arreglo a la mitad. Pero si el pivote elegido es el extremo (mínimo o máximo), una partición queda con 0 elementos y la otra con n-1.",
      "regla": "Quicksort tiene caso promedio O(n log n), pero su PEOR CASO es cuadrático O(n²).",
      "pasos": "Diferencia siempre caso promedio O(n log n) del peor caso O(n²) en Quicksort."
    },
    "subarea": "1.1 Análisis y diseño de algoritmos"
  },
  {
    "id": "a15",
    "area": "algoritmia",
    "tema": "Mergesort (Ordenamiento por mezcla)",
    "q": "Mergesort se caracteriza por:",
    "opts": [
      "Ser O(n log n) pero requerir memoria adicional O(n)",
      "Ser O(n²) y ordenar en el mismo arreglo",
      "Ser O(n) y no necesitar memoria extra"
    ],
    "a": 0,
    "why": "Divide y combina en tiempo O(n log n); la mezcla necesita un arreglo auxiliar, a diferencia de Quicksort.",
    "leccion": {
      "concepto": "Mergesort divide a la mitad hasta tener listas de 1 elemento y luego las va mezclando en orden. Para hacer la mezcla ordenada necesita un espacio auxiliar de memoria.",
      "regla": "Mergesort garantiza O(n log n) en todos los casos (mejor, promedio y peor), pero requiere memoria extra O(n).",
      "pasos": "Ventaja de Mergesort: tiempo predecible O(n log n). Desventaja: no es in-situ, usa memoria O(n)."
    },
    "subarea": "1.1 Análisis y diseño de algoritmos"
  },
  {
    "id": "a16",
    "area": "algoritmia",
    "tema": "Precondición de la búsqueda binaria",
    "q": "¿Qué requisito indispensable tiene la búsqueda binaria?",
    "opts": [
      "Que el arreglo esté ordenado",
      "Que no haya elementos duplicados",
      "Que el tamaño sea potencia de dos"
    ],
    "a": 0,
    "why": "Solo con el arreglo ordenado se puede descartar la mitad en cada comparación.",
    "leccion": {
      "concepto": "Al comparar con el valor del medio, solo puedes saber si tu elemento buscado está a la izquierda o derecha si todos los elementos siguen un orden estricto.",
      "regla": "La búsqueda binaria REQUIERE estrictamente que la colección esté ordenada.",
      "pasos": "Si los datos están desordenados, la búsqueda binaria no sirve y arrojará resultados incorrectos."
    },
    "subarea": "1.1 Análisis y diseño de algoritmos"
  },
  {
    "id": "a17",
    "area": "algoritmia",
    "tema": "Ordenamiento por selección (Selection sort)",
    "q": "El ordenamiento por selección realiza aproximadamente n(n−1)/2 comparaciones. Su complejidad es:",
    "opts": [
      "O(n)",
      "O(n²)",
      "O(n log n)"
    ],
    "a": 1,
    "why": "n(n−1)/2 es un polinomio de grado 2; en notación asintótica se queda el término dominante.",
    "leccion": {
      "concepto": "Selection sort busca el menor elemento y lo coloca al frente, luego el menor del resto, y así sucesivamente con dos ciclos anidados.",
      "regla": "n(n-1)/2 = (n² - n)/2. En notación Big-O se ignoran constantes y potencias menores, quedando O(n²).",
      "pasos": "El término de mayor exponente es n², por lo que la complejidad asintótica es O(n²)."
    },
    "subarea": "1.1 Análisis y diseño de algoritmos"
  },
  {
    "id": "a18",
    "area": "algoritmia",
    "tema": "Programación dinámica y Mochila 0/1",
    "q": "El problema de la mochila 0/1 se resuelve con programación dinámica porque:",
    "opts": [
      "Un algoritmo voraz siempre encuentra el óptimo",
      "Presenta subproblemas superpuestos y subestructura óptima",
      "Se puede resolver recorriendo una sola vez el arreglo"
    ],
    "a": 1,
    "why": "La decisión de incluir o no cada objeto se reutiliza en muchos subproblemas; el voraz falla en la versión 0/1.",
    "leccion": {
      "concepto": "En la mochila 0/1 cada objeto se toma entero o se deja. Probar todas las combinaciones es exponencial, pero muchos subproblemas se repiten una y otra vez.",
      "regla": "Los dos requisitos para aplicar Programación Dinámica son: 1) Subestructura óptima y 2) Subproblemas superpuestos.",
      "pasos": "El algoritmo voraz (greedy) falla en la mochila 0/1 porque no puede partir objetos; requiere programación dinámica."
    },
    "subarea": "1.1 Análisis y diseño de algoritmos"
  },
  {
    "id": "a19",
    "area": "algoritmia",
    "tema": "Montículo binario (Heap): Inserción",
    "q": "En un montículo binario mínimo (min-heap), obtener el elemento mínimo cuesta O(1) e insertar cuesta:",
    "opts": [
      "O(1)",
      "O(log n)",
      "O(n)"
    ],
    "a": 1,
    "why": "La inserción sube el elemento por el árbol comparando con su padre: a lo sumo la altura, que es logarítmica.",
    "leccion": {
      "concepto": "Un montículo binario mantiene la raíz como el elemento prioritario (mínimo o máximo). Al insertar un nuevo elemento, se coloca al final y \"flota\" comparándose con sus padres.",
      "regla": "La altura de un montículo de n nodos es log₂ n. Por eso la inserción y extracción toman O(log n).",
      "pasos": "Acceso al extremo = O(1). Reorganizar el árbol al insertar o eliminar = O(log n)."
    },
    "subarea": "1.2 Estructuras de datos"
  },
  {
    "id": "a20",
    "area": "algoritmia",
    "tema": "Lista enlazada vs Arreglo: Inserción al inicio",
    "q": "Respecto a un arreglo, una lista enlazada tiene como ventaja:",
    "opts": [
      "Insertar al inicio en O(1)",
      "Acceder a cualquier posición en O(1)",
      "Ocupar menos memoria por elemento"
    ],
    "a": 0,
    "why": "Solo se reajustan apuntadores; en cambio el acceso por índice exige recorrer O(n) nodos.",
    "leccion": {
      "concepto": "En una lista enlazada, para insertar al frente solo creas un nodo y apuntas su enlace a la antigua cabeza. En un arreglo tendrías que mover todos los demás elementos una casilla a la derecha.",
      "regla": "Lista enlazada: insertar al inicio = O(1), pero acceso por índice = O(n). Arreglo: acceso por índice = O(1), insertar al inicio = O(n).",
      "pasos": "Busca la fortaleza de la lista: cambios de apuntadores instantáneos O(1)."
    },
    "subarea": "1.2 Estructuras de datos"
  },
  {
    "id": "a21",
    "area": "algoritmia",
    "tema": "Árbol Binario de Búsqueda degenerado",
    "q": "Si se insertan en un árbol binario de búsqueda los valores 1, 2, 3, 4, 5 en ese orden, la búsqueda pasa a ser:",
    "opts": [
      "O(log n), porque el árbol queda balanceado",
      "O(n), porque el árbol degenera en una lista",
      "O(1), porque las claves son consecutivas"
    ],
    "a": 1,
    "why": "Las inserciones ordenadas producen un árbol sesgado; la altura es lineal (n − 1) y la búsqueda recorre todos los niveles.",
    "leccion": {
      "concepto": "Si insertas valores en orden creciente en un ABB tradicional, cada nuevo nodo se irá a la derecha del anterior, formando una cadena lineal idéntica a una lista.",
      "regla": "Un ABB no balanceado con datos ordenados degenera en una lista con altura lineal O(n), degradando la búsqueda a O(n).",
      "pasos": "Para garantizar O(log n) siempre, se crearon árboles auto-balanceados como los árboles AVL o Rojo-Negro."
    },
    "subarea": "1.2 Estructuras de datos"
  },
  {
    "id": "a22",
    "area": "algoritmia",
    "tema": "Grafos dispersos: Lista de adyacencia",
    "q": "Para representar un grafo con muchos vértices y pocas aristas (disperso), conviene usar:",
    "opts": [
      "Matriz de adyacencia, que ocupa O(V²)",
      "Lista de adyacencia, que ocupa O(V+E)",
      "Matriz de incidencia, que ocupa O(V·E)"
    ],
    "a": 1,
    "why": "La lista solo guarda las aristas existentes; la matriz desperdicia espacio en ceros.",
    "leccion": {
      "concepto": "Un grafo disperso tiene pocas conexiones entre nodos. Una matriz de adyacencia guardaría millones de ceros inútiles. La lista de adyacencia solo guarda los vecinos reales de cada nodo.",
      "regla": "Grafo disperso (pocas aristas) -> Lista de adyacencia O(V + E). Grafo denso (muchas aristas) -> Matriz de adyacencia O(V²).",
      "pasos": "Identifica \"disperso\" = ahorro de espacio = lista de adyacencia."
    },
    "subarea": "1.2 Estructuras de datos"
  },
  {
    "id": "a23",
    "area": "algoritmia",
    "tema": "Recorrido en Profundidad (DFS) con Pila",
    "q": "El recorrido en profundidad (DFS) se implementa con:",
    "opts": [
      "Una cola",
      "Una pila (explícita o por recursión)",
      "Un montículo"
    ],
    "a": 1,
    "why": "DFS necesita recordar el camino para retroceder: eso es exactamente el comportamiento LIFO de una pila.",
    "leccion": {
      "concepto": "DFS baja por un camino hasta el fondo. Cuando choca con pared, retrocede al cruce más reciente (backtracking). Esa memoria de \"último visitado, primero en retroceder\" es una pila.",
      "regla": "DFS = Pila (LIFO) o recursión. BFS = Cola (FIFO).",
      "pasos": "Profundidad = Pila (Stack). Amplitud = Cola (Queue)."
    },
    "subarea": "1.2 Estructuras de datos"
  },
  {
    "id": "a24",
    "area": "algoritmia",
    "tema": "Propiedades de árboles binarios: Capacidad máxima",
    "q": "El número máximo de nodos de un árbol binario de altura h (con la raíz en altura 0) es:",
    "opts": [
      "2^h",
      "2^(h+1) − 1",
      "2h"
    ],
    "a": 1,
    "why": "Cada nivel duplica los nodos: 1 + 2 + 4 + … + 2^h = 2^(h+1) − 1.",
    "leccion": {
      "concepto": "En un árbol binario, el nivel 0 tiene 1 nodo (2⁰), nivel 1 tiene 2 (2¹), nivel 2 tiene 4 (2²)... Sumar 1 + 2 + 4 + ... + 2ʰ da la serie geométrica 2ʰ⁺¹ - 1.",
      "regla": "Número máximo de nodos para altura h: 2^(h+1) - 1. Ejemplo: altura 2 tiene 1 + 2 + 4 = 7 nodos = 2³ - 1.",
      "pasos": "Haz una prueba mental con h=1 (raíz y dos hijos = 3 nodos): 2^(1+1) - 1 = 4 - 1 = 3."
    },
    "subarea": "1.2 Estructuras de datos"
  },
  {
    "id": "a25",
    "area": "algoritmia",
    "tema": "Sistemas numéricos: Binario 1101 a decimal",
    "q": "El número binario 1101 equivale en decimal a:",
    "opts": [
      "11",
      "13",
      "15"
    ],
    "a": 1,
    "why": "8 + 4 + 0 + 1 = 13.",
    "leccion": {
      "concepto": "Los pesos de los 4 bits son: 8, 4, 2, 1.",
      "regla": "1101 = (1×8) + (1×4) + (0×2) + (1×1) = 8 + 4 + 0 + 1 = 13.",
      "pasos": "Suma las posiciones que tienen 1: 8 + 4 + 1 = 13."
    },
    "subarea": "1.3 Matemáticas discretas"
  },
  {
    "id": "a26",
    "area": "algoritmia",
    "tema": "Permutaciones (el orden sí importa)",
    "q": "¿Cuántas formas hay de ordenar 3 elementos elegidos de un conjunto de 5, si el orden importa?",
    "opts": [
      "10",
      "60",
      "125"
    ],
    "a": 1,
    "why": "P(5,3) = 5 × 4 × 3 = 60. Si el orden no importara serían C(5,3) = 10.",
    "leccion": {
      "concepto": "Si vas a asignar primer, segundo y tercer lugar entre 5 corredores, el orden es determinante. Tienes 5 opciones para el oro, 4 para la plata y 3 para el bronce.",
      "regla": "Permutación P(n, r) = n! / (n-r)! = 5 × 4 × 3 = 60.",
      "pasos": "El orden importa -> Permutación: 5 × 4 × 3 = 60. Si no importara -> Combinación: 60 / 6 = 10."
    },
    "subarea": "1.3 Matemáticas discretas"
  },
  {
    "id": "a27",
    "area": "algoritmia",
    "tema": "Teoría de conjuntos: Conjunto potencia",
    "q": "Un conjunto de 4 elementos tiene cuántos subconjuntos en total:",
    "opts": [
      "8",
      "16",
      "4"
    ],
    "a": 1,
    "why": "Cada elemento se incluye o no: 2^4 = 16 subconjuntos, incluidos el vacío y el total.",
    "leccion": {
      "concepto": "Para formar cualquier subconjunto, a cada uno de los 4 elementos le preguntas: \"¿Entras o no entras?\" (2 posibilidades por elemento).",
      "regla": "El número de subconjuntos de un conjunto con n elementos es siempre 2ⁿ.",
      "pasos": "Para n=4: 2⁴ = 2 × 2 × 2 × 2 = 16 (incluye el conjunto vacío ∅ y el conjunto entero)."
    },
    "subarea": "1.3 Matemáticas discretas"
  },
  {
    "id": "a28",
    "area": "algoritmia",
    "tema": "Álgebra lineal: Multiplicación de matrices",
    "q": "Al multiplicar una matriz de 3×4 por otra de 4×2, la matriz resultante es de tamaño:",
    "opts": [
      "4×4",
      "3×2",
      "3×4"
    ],
    "a": 1,
    "why": "La dimensión resultante toma los extremos y exige que las dimensiones internas coincidan (4 = 4).",
    "leccion": {
      "concepto": "Para que dos matrices se puedan multiplicar, las columnas de la primera deben ser iguales a las filas de la segunda: (F₁ × C₁) × (F₂ × C₂), donde C₁ = F₂.",
      "regla": "El tamaño resultante se queda con las filas de la primera y columnas de la segunda: (3×4) × (4×2) = (3×2).",
      "pasos": "Elimina mentalmente los números del centro (4 y 4) y quédate con los extremos (3 y 2)."
    },
    "subarea": "1.3 Matemáticas discretas"
  },
  {
    "id": "a29",
    "area": "algoritmia",
    "tema": "Principio fundamental del conteo (Multiplicativo)",
    "q": "Un menú ofrece 3 entradas y 4 platos fuertes. ¿Cuántas combinaciones distintas de una entrada y un plato hay?",
    "opts": [
      "7",
      "12",
      "64"
    ],
    "a": 1,
    "why": "Principio multiplicativo: 3 × 4 = 12. Sumar (7) solo aplicaría si se eligiera una cosa u otra.",
    "leccion": {
      "concepto": "Si eliges una opción del grupo A (3 opciones) Y una del grupo B (4 opciones), cada entrada puede combinarse con cualquiera de los 4 platos.",
      "regla": "Principio multiplicativo: opciones_A × opciones_B = 3 × 4 = 12.",
      "pasos": "Usa multiplicación cuando las acciones se hacen juntas (Y). Usas suma cuando son mutuamente excluyentes (O)."
    },
    "subarea": "1.3 Matemáticas discretas"
  },
  {
    "id": "a30",
    "area": "algoritmia",
    "tema": "Redes de Petri: Habilitación de transiciones",
    "q": "En una red de Petri, una transición está habilitada cuando:",
    "opts": [
      "Hay fichas suficientes en todos sus lugares de entrada",
      "No tiene lugares de salida",
      "El número de lugares es mayor que el de transiciones"
    ],
    "a": 0,
    "why": "Al dispararse consume una ficha de cada lugar de entrada y produce fichas en los de salida.",
    "leccion": {
      "concepto": "Una transición en una red de Petri es como una puerta que solo se abre si todos los requisitos previos están listos (fichas presentes en los lugares de entrada).",
      "regla": "Condición de habilitación: debe existir al menos una ficha (o el peso del arco) en cada lugar de entrada conectado a la transición.",
      "pasos": "Solo cuando todos los lugares de entrada tienen fichas, la transición puede \"dispararse\"."
    },
    "subarea": "1.3 Matemáticas discretas"
  },
  {
    "id": "a31",
    "area": "algoritmia",
    "tema": "Equivalencia lógica de la implicación condicional",
    "q": "La implicación p → q es lógicamente equivalente a:",
    "opts": [
      "¬p ∧ q",
      "¬p ∨ q",
      "p ∧ ¬q"
    ],
    "a": 1,
    "why": "Una implicación solo es falsa cuando el antecedente es verdadero y el consecuente falso; eso corresponde a ¬p ∨ q.",
    "leccion": {
      "concepto": "La afirmación \"Si estudias (p), apruebas (q)\" solo es falsa si estudiaste y no aprobaste (p ∧ ¬q). Por tanto, negar ese único caso falso da ¬(p ∧ ¬q) ≡ ¬p ∨ q (\"o no estudiaste, o aprobaste\"), equivalente a p → q.",
      "regla": "Equivalencia fundamental: (p → q) ≡ (¬p ∨ q).",
      "pasos": "Memoriza esta regla de oro del EGEL: la flecha condicional p → q se convierte en ¬p ∨ q."
    },
    "subarea": "1.4 Lógica computacional"
  },
  {
    "id": "a32",
    "area": "algoritmia",
    "tema": "Lógica proposicional: Contradicción vs Tautología",
    "q": "La expresión p ∧ ¬p es una:",
    "opts": [
      "Tautología, siempre verdadera",
      "Contradicción, siempre falsa",
      "Contingencia, depende de los valores"
    ],
    "a": 1,
    "why": "No puede ser verdadera y falsa a la vez: su tabla de verdad da falso en todos los casos.",
    "leccion": {
      "concepto": "Algo no puede ser y no ser al mismo tiempo (ej. \"está lloviendo Y no está lloviendo\" es una imposibilidad lógica absoluta).",
      "regla": "p ∧ ¬p siempre da Falso (Contradicción). En cambio, p ∨ ¬p siempre da Verdadero (Tautología).",
      "pasos": "Conjunción con su propia negación = siempre falso = Contradicción."
    },
    "subarea": "1.4 Lógica computacional"
  },
  {
    "id": "a33",
    "area": "algoritmia",
    "tema": "Álgebra de Boole: Ley de absorción",
    "q": "Aplicando la ley de absorción del álgebra de Boole, A + A·B es igual a:",
    "opts": [
      "A",
      "A·B",
      "A + B"
    ],
    "a": 0,
    "why": "Si A es 1, la suma es 1; si A es 0, el producto es 0. El término A·B queda absorbido por A.",
    "leccion": {
      "concepto": "La ley de absorción elimina términos redundantes. Matemáticamente: A + A·B = A·(1 + B). Como (1 + cualquier cosa) es 1 en lógica booleana, queda A·1 = A.",
      "regla": "Leyes de absorción: A + A·B = A y A·(A + B) = A.",
      "pasos": "El término A absorbe a A·B porque cuando A es 1 todo es 1, y cuando A es 0 todo es 0."
    },
    "subarea": "1.4 Lógica computacional"
  },
  {
    "id": "a34",
    "area": "algoritmia",
    "tema": "Compuertas lógicas: XOR (O exclusiva)",
    "q": "La compuerta XOR (o exclusiva) produce salida 1 cuando:",
    "opts": [
      "Sus entradas son iguales",
      "Sus entradas son distintas",
      "Ambas entradas valen 1"
    ],
    "a": 1,
    "why": "XOR es la diferencia: 0 con entradas iguales y 1 cuando solo una es verdadera.",
    "leccion": {
      "concepto": "XOR evalúa exclusividad estricta: uno o el otro, pero NO ambos (ej. pedir sopa o ensalada).",
      "regla": "Entradas distintas (0 y 1, o 1 y 0) -> Salida 1. Entradas iguales (0 y 0, o 1 y 1) -> Salida 0.",
      "pasos": "XOR detecta diferencias: si las entradas difieren, el resultado es 1."
    },
    "subarea": "1.4 Lógica computacional"
  },
  {
    "id": "a35",
    "area": "algoritmia",
    "tema": "Lógica de predicados: Negación de cuantificadores",
    "q": "La negación de la proposición ∀x P(x) equivale a:",
    "opts": [
      "∀x ¬P(x)",
      "∃x ¬P(x)",
      "¬∃x P(x)"
    ],
    "a": 1,
    "why": "Negar un \"para todo\" produce un \"existe al menos uno\" que no cumple; se cambia el cuantificador y se niega el predicado.",
    "leccion": {
      "concepto": "Para negar la frase \"Todos los programas tienen errores\" (∀x P(x)), no necesitas afirmar que ninguno tiene errores; basta encontrar uno solo sin errores: \"Existe un programa que no tiene errores\".",
      "regla": "¬(∀x P(x)) ≡ ∃x ¬P(x). Y al revés: ¬(∃x P(x)) ≡ ∀x ¬P(x).",
      "pasos": "Cambia el símbolo (∀ pasa a ∃) e invierte la condición (P pasa a ¬P)."
    },
    "subarea": "1.4 Lógica computacional"
  },
  {
    "id": "a36",
    "area": "algoritmia",
    "tema": "Inducción matemática: Paso inductivo",
    "q": "En una demostración por inducción matemática, el paso inductivo consiste en:",
    "opts": [
      "Verificar el caso base n = 1",
      "Demostrar que si se cumple para k, entonces se cumple para k+1",
      "Comprobar la fórmula con varios valores numéricos"
    ],
    "a": 1,
    "why": "El caso base arranca la cadena y el paso inductivo la propaga a todos los naturales.",
    "leccion": {
      "concepto": "La inducción matemática es como tirar una hilera de fichas de dominó. El caso base verifica que cae la primera. El paso inductivo prueba que si cae una ficha k, empujará a la ficha k+1.",
      "regla": "Paso inductivo: asumir como verdadera la hipótesis P(k) y demostrar que se deduce P(k+1).",
      "pasos": "1) Caso base: probar n=1. 2) Paso inductivo: probar P(k) -> P(k+1)."
    },
    "subarea": "1.3 Matemáticas discretas"
  },
  {
    "id": "a37",
    "area": "algoritmia",
    "tema": "Estrategia de diseño: Algoritmos Voraces (Greedy)",
    "q": "¿Qué propiedad fundamental caracteriza a un algoritmo voraz (greedy)?",
    "opts": [
      "Toma la mejor decisión local en cada paso con la esperanza de alcanzar el óptimo global",
      "Prueba todas las combinaciones posibles mediante retroceso",
      "Almacena soluciones de subproblemas en una tabla para no recalcular"
    ],
    "a": 0,
    "why": "El algoritmo voraz elige la opción más prometedora en el momento actual sin reconsiderar decisiones pasadas.",
    "leccion": {
      "concepto": "Un algoritmo voraz es como alguien hambriento: en cada paso elige la mejor opción inmediata (óptimo local) sin mirar hacia el futuro ni reconsiderar el pasado.",
      "regla": "Greedy toma decisiones locales irrevocables. Funciona para árbol de expansión mínima (Kruskal/Prim) y Dijkstra, pero falla en problemas como Mochila 0/1.",
      "pasos": "Opción local inmediata = Greedy. Tabla de memoria = Programación dinámica. Retroceso exhaustivo = Backtracking."
    },
    "subarea": "1.1 Análisis y diseño de algoritmos"
  },
  {
    "id": "a38",
    "area": "algoritmia",
    "tema": "Caminos más cortos: Algoritmo de Dijkstra",
    "q": "El algoritmo de Dijkstra para encontrar el camino más corto entre nodos exige que:",
    "opts": [
      "El grafo no contenga aristas con pesos negativos",
      "El grafo sea completamente acíclico y bipartito",
      "Todas las aristas tengan exactamente el mismo peso unitario"
    ],
    "a": 0,
    "why": "Con pesos negativos, la suposición voraz de que una distancia ya alcanzada no puede reducirse deja de cumplirse.",
    "leccion": {
      "concepto": "Dijkstra halla el camino más corto desde un nodo origen a todos los demás usando una cola de prioridad. Supone que al extraer el nodo más cercano, ya tiene su distancia definitiva.",
      "regla": "Condición estricta de Dijkstra: NO admite pesos negativos (para pesos negativos se debe usar Bellman-Ford).",
      "pasos": "Si ves \"camino más corto\" y preguntan restricción de Dijkstra, busca \"pesos no negativos\"."
    },
    "subarea": "1.1 Análisis y diseño de algoritmos"
  },
  {
    "id": "a39",
    "area": "algoritmia",
    "tema": "Árboles balanceados AVL: Factor de balance",
    "q": "En un árbol AVL, ¿cuáles son los valores válidos del factor de balance para cada nodo?",
    "opts": [
      "-1, 0, +1",
      "-2, 0, +2",
      "Cualquier entero par"
    ],
    "a": 0,
    "why": "El factor de balance es la diferencia de alturas entre subárboles y solo tolera desbalance de a lo sumo 1.",
    "leccion": {
      "concepto": "Un árbol AVL es un árbol binario de búsqueda auto-balanceado. El factor de balance se calcula como: altura(subárbol derecho) - altura(subárbol izquierdo).",
      "regla": "Un nodo está equilibrado solo si su factor de balance es -1, 0 o +1. Si llega a ±2, el árbol ejecuta rotaciones (simples o dobles) para corregirse.",
      "pasos": "Factor de balance AVL = estrictamente en el rango {-1, 0, 1}."
    },
    "subarea": "1.2 Estructuras de datos"
  },
  {
    "id": "a40",
    "area": "algoritmia",
    "tema": "Colas de prioridad: Heapsort y complejidad",
    "q": "El algoritmo de ordenamiento Heapsort tiene una complejidad temporal en el peor caso de:",
    "opts": [
      "O(n log n)",
      "O(n²)",
      "O(n)"
    ],
    "a": 0,
    "why": "Construir el heap toma O(n) y extraer n veces el elemento raíz cuesta n × O(log n) = O(n log n).",
    "leccion": {
      "concepto": "Heapsort mete todos los elementos en un montículo binario (heap) y luego va extrayendo el elemento máximo uno por uno hacia el final del arreglo.",
      "regla": "Heapsort garantiza O(n log n) en TODOS los casos (mejor, promedio y peor) y ordena in-situ sin memoria extra O(1).",
      "pasos": "A diferencia de Quicksort, Heapsort NUNCA degenera a O(n²); siempre mantiene O(n log n)."
    },
    "subarea": "1.1 Análisis y diseño de algoritmos"
  },
  {
    "id": "a41",
    "area": "algoritmia",
    "tema": "Tablas Hash: Manejo de colisiones",
    "q": "En una tabla hash, la técnica de encadenamiento separado (chaining) resuelve colisiones mediante:",
    "opts": [
      "Listas enlazadas en cada posición de la tabla",
      "Buscar la siguiente casilla vacía mediante sondeo lineal",
      "Reordenar toda la tabla con una función hash secundaria"
    ],
    "a": 0,
    "why": "Cada celda de la tabla actúa como cabeza de una lista donde se agregan los elementos con el mismo índice/valor hash.",
    "leccion": {
      "concepto": "Una colisión ocurre cuando dos claves distintas generan la misma posición en la tabla hash. Encadenamiento separado (separate chaining) cuelga una lista enlazada en cada casilla.",
      "regla": "Encadenamiento separado = listas enlazadas en cada celda. Direccionamiento abierto = buscar otra celda vacía dentro de la misma tabla (sondeo lineal o cuadrático).",
      "pasos": "Asocia \"encadenamiento\" con listas de nodos enlazados que cuelgan del índice."
    },
    "subarea": "1.2 Estructuras de datos"
  },
  {
    "id": "a42",
    "area": "algoritmia",
    "tema": "Técnicas de diseño: Vuelta atrás (Backtracking)",
    "q": "¿Qué técnica algorítmica es la más adecuada para resolver el problema de las N-reinas?",
    "opts": [
      "Backtracking (Vuelta atrás)",
      "Algoritmo voraz (Greedy)",
      "Divide y vencerás"
    ],
    "a": 0,
    "why": "Explora el árbol de soluciones fila por fila y retrocede tan pronto como detecta un ataque entre reinas.",
    "leccion": {
      "concepto": "Backtracking explora sistemáticamente las posibles soluciones. Cuando se da cuenta de que una decisión no conduce a una solución válida, retrocede al paso anterior para probar otra alternativa (poda).",
      "regla": "Backtracking = Búsqueda exhaustiva con poda y retroceso. Se usa en N-reinas, Sudoku y laberintos.",
      "pasos": "Si el problema exige encontrar una configuración que cumpla restricciones complejas retrocediendo si falla: es Backtracking."
    },
    "subarea": "1.1 Análisis y diseño de algoritmos"
  },
  {
    "id": "a43",
    "area": "algoritmia",
    "tema": "Análisis de recurrencias: Teorema Maestro",
    "q": "El Teorema Maestro se utiliza en análisis de algoritmos para resolver:",
    "opts": [
      "Relaciones de recurrencia en algoritmos de Divide y Vencerás",
      "Ecuaciones diferenciales de sistemas en tiempo real",
      "La convergencia de redes neuronales convolucionales"
    ],
    "a": 0,
    "why": "Proporciona una solución directa en notación asintótica para recurrencias de la forma T(n) = aT(n/b) + f(n).",
    "leccion": {
      "concepto": "Cuando un algoritmo divide un problema de tamaño n en \"a\" subproblemas de tamaño \"n/b\" (como Mergesort que hace 2 subproblemas de tamaño n/2), el Teorema Maestro calcula la complejidad al instante.",
      "regla": "Fórmula: T(n) = aT(n/b) + O(n^d). Compara log_b(a) con d para determinar si domina la división o la combinación.",
      "pasos": "Asocia: \"Teorema Maestro\" = \"Resolver recurrencias Divide y Vencerás\"."
    },
    "subarea": "1.1 Análisis y diseño de algoritmos"
  },
  {
    "id": "a44",
    "area": "algoritmia",
    "tema": "Árbol de expansión mínima (MST): Kruskal",
    "q": "El algoritmo de Kruskal para encontrar el árbol de expansión mínima opera:",
    "opts": [
      "Ordenando todas las aristas de menor a mayor peso e insertándolas si no forman ciclos",
      "Creciendo un árbol desde un nodo inicial agregando el vecino más cercano",
      "Eliminando los nodos con mayor grado de adyacencia"
    ],
    "a": 0,
    "why": "Kruskal es voraz sobre aristas: toma la arista más barata globalmente que una dos componentes distintas (usando Union-Find).",
    "leccion": {
      "concepto": "Un Árbol de Expansión Mínima conecta todos los nodos de una red con el menor costo posible sin formar circuitos cerrados (ciclos).",
      "regla": "Kruskal = ordena TODAS las aristas y va agregando las más baratas evitando ciclos (Union-Find). Prim = crece el árbol desde un vértice inicial.",
      "pasos": "Kruskal se enfoca en aristas ordenadas; Prim se enfoca en vértices vecinos."
    },
    "subarea": "1.1 Análisis y diseño de algoritmos"
  },
  {
    "id": "a45",
    "area": "algoritmia",
    "tema": "Teoría de conjuntos: Diferencia simétrica",
    "q": "La diferencia simétrica entre dos conjuntos A y B, denotada A Δ B, contiene:",
    "opts": [
      "Los elementos que pertenecen a A o a B, pero no a ambos a la vez",
      "Únicamente los elementos que están presentes en la intersección de A y B",
      "Todos los elementos del universo que no pertenecen a A"
    ],
    "a": 0,
    "why": "A Δ B = (A ∪ B) − (A ∩ B). Equivale a la operación lógica XOR.",
    "leccion": {
      "concepto": "La diferencia simétrica es el equivalente al XOR de conjuntos: incluye lo que es exclusivo de A y lo que es exclusivo de B, pero expulsa lo que tienen en común.",
      "regla": "A Δ B = (A ∪ B) ∖ (A ∩ B) = (A ∖ B) ∪ (B ∖ A).",
      "pasos": "Junta ambos conjuntos y quita la zona donde se traslapan."
    },
    "subarea": "1.3 Matemáticas discretas"
  },
  {
    "id": "a46",
    "area": "algoritmia",
    "tema": "Reglas de inferencia lógica: Modus Tollens",
    "q": "Dadas las premisas \"p → q\" y \"¬q\", por la regla de inferencia Modus Tollens se concluye:",
    "opts": [
      "¬p",
      "p",
      "q"
    ],
    "a": 0,
    "why": "Si la causa produce el efecto y el efecto no ocurrió, la causa necesariamente no ocurrió.",
    "leccion": {
      "concepto": "Si \"si llueve (p), el piso se moja (q)\" y vemos que \"el piso NO está mojado (¬q)\", concluimos con total certeza que \"NO llovió (¬p)\".",
      "regla": "Modus Ponens: de p → q y p se deduce q. Modus Tollens: de p → q y ¬q se deduce ¬p.",
      "pasos": "Negar el consecuente obliga a negar el antecedente: Modus Tollens concluye ¬p."
    },
    "subarea": "1.4 Lógica computacional"
  },
  {
    "id": "a47",
    "area": "algoritmia",
    "tema": "Formas normales en lógica: FNC",
    "q": "Una expresión booleana en Forma Normal Conjuntiva (FNC) está estructurada como:",
    "opts": [
      "Una conjunción de cláusulas disyuntivas (un producto de sumas)",
      "Una disyunción de términos conjuntivos (una suma de productos)",
      "Una cadena de negaciones anidadas sin conectores binarios"
    ],
    "a": 0,
    "why": "FNC conecta con ∧ (Y) paréntesis que contienen literales conectados con ∨ (O): (A ∨ B) ∧ (¬B ∨ C).",
    "leccion": {
      "concepto": "En lógica booleana, la Forma Normal Conjuntiva agrupa cláusulas con \"O\" dentro de paréntesis y las une a todas con \"Y\" afuera.",
      "regla": "FNC = Conjunción de Disyunciones: (...) ∧ (...) ∧ (...). FND = Disyunción de Conjunciones: (...) ∨ (...) ∨ (...).",
      "pasos": "Conjuntiva significa que el operador principal externo es la conjunción (∧, producto lógico)."
    },
    "subarea": "1.4 Lógica computacional"
  },
  {
    "id": "a48",
    "area": "algoritmia",
    "tema": "Ordenamiento no comparativo: Counting Sort",
    "q": "¿Por qué Counting Sort puede ordenar números en tiempo O(n + k), superando la barrera O(n log n)?",
    "opts": [
      "Porque no realiza comparaciones entre elementos, sino que cuenta frecuencias en un rango acotado k",
      "Porque utiliza árboles binarios altamente balanceados en memoria caché",
      "Porque comprime los números mediante una función hash criptográfica"
    ],
    "a": 0,
    "why": "El límite teórico inferior O(n log n) solo aplica a algoritmos basados en comparaciones; Counting Sort indexa conteos.",
    "leccion": {
      "concepto": "Counting Sort crea un arreglo de conteo del tamaño del rango numérico (k) y cuenta cuántas veces aparece cada número, colocándolos directamente en su posición final sin compararlos entre sí.",
      "regla": "Los algoritmos de ordenamiento por comparación tienen un límite inferior de Ω(n log n) en el peor y promedio caso. Algoritmos no comparativos como Counting Sort alcanzan O(n + k) (y Radix Sort, O(d(n + k))).",
      "pasos": "Si no compara elementos entre sí, puede romper la barrera de O(n log n)."
    },
    "subarea": "1.1 Análisis y diseño de algoritmos"
  },
  {
    "id": "a49",
    "area": "algoritmia",
    "tema": "Operaciones en grafos: Consulta de adyacencia",
    "q": "En un grafo con vértices u y v, consultar si existe una arista directa (u, v) toma tiempo O(1) cuando se utiliza:",
    "opts": [
      "Matriz de adyacencia",
      "Lista de adyacencia",
      "Recorrido en profundidad DFS"
    ],
    "a": 0,
    "why": "Basta con verificar el valor de la casilla matriz[u][v] en una sola operación de indexación.",
    "leccion": {
      "concepto": "En una matriz de adyacencia, saber si u está conectado con v es solo mirar la celda matriz[u][v]. En una lista de adyacencia tendrías que buscar a v recorriendo los vecinos de u.",
      "regla": "Verificar existencia de arista (u,v): Matriz = O(1). Lista = O(grado de u).",
      "pasos": "Acceso instantáneo a la arista = indexación directa en matriz de adyacencia."
    },
    "subarea": "1.2 Estructuras de datos"
  },
  {
    "id": "a50",
    "area": "algoritmia",
    "tema": "Conversión numérica: Hexadecimal a binario y decimal",
    "q": "El número hexadecimal 2F equivale en binario y decimal respectivamente a:",
    "opts": [
      "0010 1111 en binario y 47 en decimal",
      "0010 1110 en binario y 46 en decimal",
      "0001 1111 en binario y 31 en decimal"
    ],
    "a": 0,
    "why": "2 en binario es 0010 y F (15) es 1111. En decimal: (2 × 16) + 15 = 47.",
    "leccion": {
      "concepto": "Cada dígito hexadecimal representa exactamente 4 bits (un nibble). En hexadecimal, F vale 15 (1111 en binario) y 2 vale 2 (0010 en binario).",
      "regla": "2F en binario = 0010 1111. En decimal = (2 × 16¹) + (15 × 16⁰) = 32 + 15 = 47.",
      "pasos": "Convierte dígito por dígito a 4 bits: 2 -> 0010, F -> 1111. Luego calcula 2×16 + 15 = 47."
    },
    "subarea": "1.3 Matemáticas discretas"
  },
  {
    "id": "a51",
    "area": "algoritmia",
    "tema": "Matemáticas discretas: Funciones inyectivas, sobreyectivas y biyectivas",
    "q": "Si una función f: A → B asigna elementos distintos de A a elementos distintos de B y además todo elemento de B tiene al menos una preimagen en A, entonces f es:",
    "opts": [
      "Solo inyectiva",
      "Biyectiva (y posee función inversa)",
      "Solo sobreyectiva"
    ],
    "a": 1,
    "why": "Cumplir inyectividad (uno a uno) y sobreyectividad (cubre todo B) define una función biyectiva, condición necesaria y suficiente para que exista f⁻¹.",
    "leccion": {
      "concepto": "Inyectiva significa que no hay colisiones (dos entradas distintas nunca van a la misma salida). Sobreyectiva significa que no sobra ningún elemento en el codominio B sin recibir flecha.",
      "regla": "Inyectiva + Sobreyectiva = Biyectiva. Solo las funciones biyectivas tienen función inversa exacta.",
      "pasos": "Verifica las dos propiedades en el enunciado: entradas distintas -> salidas distintas (inyectiva) + todo B cubierto (sobreyectiva) = biyectiva."
    },
    "subarea": "1.3 Matemáticas discretas"
  },
  {
    "id": "a52",
    "area": "algoritmia",
    "tema": "Lógica de predicados: Representación de conocimiento con cuantificadores",
    "q": "Sean E(x): \"x es estudiante\" y A(x): \"x estudia algoritmos\". ¿Cómo se formaliza en lógica de primer orden el enunciado \"Todos los estudiantes estudian algoritmos\"?",
    "opts": [
      "∀x (E(x) → A(x))",
      "∀x (E(x) ∧ A(x))",
      "∃x (E(x) → A(x))"
    ],
    "a": 0,
    "why": "El cuantificador universal \"todos los E son A\" siempre usa implicación (→); usar conjunción (∧) afirmaría erróneamente que todo objeto del universo es estudiante.",
    "leccion": {
      "concepto": "En lógica de primer orden, restringir un \"para todo\" a un subconjunto se escribe como condicional: si x pertenece al grupo E, entonces cumple A.",
      "regla": "Para expresar «todos los E son A» se usa ∀x (E(x) → A(x)). Para «algún E es A» se usa ∃x (E(x) ∧ A(x)). La conectiva depende de lo afirmado.",
      "pasos": "\"Todos los estudiantes...\" -> ∀x con implicación -> ∀x (E(x) → A(x))."
    },
    "subarea": "1.4 Lógica computacional"
  },
  {
    "id": "a53",
    "area": "algoritmia",
    "tema": "Reglas de deducción: Modus Ponens y Silogismo Hipotético",
    "q": "Dadas las premisas (1) p → q, (2) q → r y (3) p, ¿qué conclusión se deriva válidamente aplicando silogismo hipotético y Modus Ponens?",
    "opts": [
      "r",
      "¬r",
      "¬p"
    ],
    "a": 0,
    "why": "Por silogismo hipotético de p → q y q → r se obtiene p → r; aplicando Modus Ponens con la premisa p se concluye r.",
    "leccion": {
      "concepto": "El silogismo hipotético encadena implicaciones como fichas de dominó (si p lleva a q y q lleva a r, entonces p lleva a r). Modus Ponens dispara la conclusión cuando se afirma el antecedente.",
      "regla": "Silogismo hipotético: (p → q, q → r) ⊢ (p → r). Modus Ponens: (p → r, p) ⊢ r.",
      "pasos": "Encadena p → q → r y, como p es verdadero, se deduce r."
    },
    "subarea": "1.4 Lógica computacional"
  },
  {
    "id": "a54",
    "area": "algoritmia",
    "tema": "Circuitos lógicos: Simplificación con álgebra de Boole",
    "q": "Un circuito combinacional implementa la salida F = A·B + A·¬B. ¿A qué expresión mínima equivale este circuito?",
    "opts": [
      "A",
      "B",
      "A + B"
    ],
    "a": 0,
    "why": "Factorizando A se obtiene A·(B + ¬B) = A·1 = A; la variable B no influye en la salida.",
    "leccion": {
      "concepto": "Simplificar expresiones booleanas reduce el número de compuertas físicas en un circuito digital manteniendo idéntica su tabla de verdad.",
      "regla": "Identidad de complemento: B + ¬B = 1, y A·1 = A. Por tanto A·B + A·¬B = A.",
      "pasos": "Saca factor común A: A·(B + ¬B) = A·1 = A."
    },
    "subarea": "1.4 Lógica computacional"
  },
  {
    "id": "a55",
    "area": "algoritmia",
    "tipo": "choice2",
    "tema": "Reactivo de innovación (choice): Complejidad garantizada O(n log n)",
    "q": "Un sistema financiero requiere ordenar grandes volúmenes de transacciones garantizando que incluso en el peor caso la complejidad temporal no supere O(n log n). Seleccione los DOS algoritmos que cumplen este requisito.",
    "opts": [
      "Mergesort",
      "Quicksort estándar",
      "Heapsort",
      "Ordenamiento por inserción",
      "Ordenamiento burbuja"
    ],
    "a": 0,
    "correctas": [
      0,
      2
    ],
    "why": "Mergesort y Heapsort garantizan O(n log n) en el peor caso; Quicksort puede degradarse a O(n²), y burbuja/inserción son O(n²).",
    "leccion": {
      "concepto": "En los reactivos de innovación tipo choice del EGEL debes identificar exactamente dos respuestas correctas entre cinco opciones.",
      "regla": "Peor caso O(n log n) garantizado: Mergesort y Heapsort. Quicksort tiene peor caso O(n²).",
      "pasos": "Descarta los cuadráticos (burbuja, inserción) y Quicksort por su peor caso O(n²); quedan Mergesort y Heapsort."
    },
    "subarea": "1.1 Análisis y diseño de algoritmos"
  },
  {
    "id": "a56",
    "area": "algoritmia",
    "tipo": "order",
    "tema": "Reactivo de innovación (order): Jerarquía de crecimiento asintótico",
    "q": "Ordene las siguientes clases de complejidad temporal de la más eficiente (menor crecimiento) a la menos eficiente (mayor crecimiento) para valores grandes de n.",
    "opts": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n log n)",
      "O(n²)"
    ],
    "a": 0,
    "orden_correcto": [
      0,
      1,
      2,
      3,
      4
    ],
    "why": "El orden de crecimiento asintótico creciente es constante O(1), logarítmico O(log n), lineal O(n), lineal-logarítmico O(n log n) y cuadrático O(n²).",
    "leccion": {
      "concepto": "La notación Big-O clasifica cómo crece el tiempo de ejecución al crecer el tamaño de entrada n.",
      "regla": "Jerarquía estándar: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!).",
      "pasos": "Coloca primero constante, luego logarítmica, lineal, n log n y al final cuadrática."
    },
    "subarea": "1.1 Análisis y diseño de algoritmos"
  },
  {
    "id": "a57",
    "area": "algoritmia",
    "tipo": "inline_choice",
    "tema": "Reactivo de innovación (inline choice): Combinatoria con restricciones de adyacencia",
    "q": "En un esquema de codificación se permutan las 5 letras distintas {A, B, C, D, E}. Sin restricciones existen {{0}} permutaciones posibles, y si se prohíbe que A y E queden juntas, el número de permutaciones válidas es {{1}}.",
    "huecos": [
      {
        "opts": [
          "25",
          "60",
          "120",
          "240"
        ],
        "a": 2
      },
      {
        "opts": [
          "48",
          "72",
          "96",
          "100"
        ],
        "a": 1
      }
    ],
    "opts": [
      "120 y 72"
    ],
    "a": 0,
    "why": "El total sin restricciones es 5! = 120. Tratando {A,E} como un bloque de 2 órdenes posibles (AE o EA) junto con las otras 3 letras hay 4! × 2! = 48 arreglos donde quedan juntas; por complemento, 120 − 48 = 72.",
    "leccion": {
      "concepto": "Los problemas de permutaciones con restricción de \"no adyacencia\" se resuelven rápido por el principio del complemento: total menos casos prohibidos.",
      "regla": "No juntas = Total (n!) − Juntas ((n−1)! × 2!). Para n=5: 120 − (24 × 2) = 72.",
      "pasos": "Calcula 5! = 120. Luego agrupa A y E como un solo bloque (4 elementos en total -> 4! = 24) multiplicado por 2 formas (AE/EA) = 48. Resta: 120 − 48 = 72."
    },
    "subarea": "1.3 Matemáticas discretas"
  },
  {
    "id": "a58",
    "area": "algoritmia",
    "tipo": "inline_choice",
    "tema": "Reactivo de innovación (inline choice): Complejidad de ciclos logarítmicos y constantes",
    "q": "Un algoritmo ejecuta un ciclo externo de 1 a n; dentro de él, un ciclo interno divide una variable m entre 2 mientras m > 1 (iniciando en m = n). Su complejidad temporal es {{0}}; en cambio, si el ciclo interno siempre realizara exactamente 100 iteraciones fijas, la complejidad sería {{1}}.",
    "huecos": [
      {
        "opts": [
          "O(n)",
          "O(n log n)",
          "O(n²)",
          "O(log n)"
        ],
        "a": 1
      },
      {
        "opts": [
          "O(1)",
          "O(log n)",
          "O(n)",
          "O(100ⁿ)"
        ],
        "a": 2
      }
    ],
    "opts": [
      "O(n log n) y O(n)"
    ],
    "a": 0,
    "why": "Dividir m entre 2 sucesivamente ejecuta log₂(n) iteraciones por cada una de las n iteraciones externas -> O(n log n). Un número constante de 100 iteraciones se absorbe en Big-O -> O(100·n) = O(n).",
    "leccion": {
      "concepto": "En análisis asintótico, un ciclo que reduce el problema a la mitad en cada paso aporta un factor O(log n), mientras que factores constantes desaparecen en Big-O.",
      "regla": "Ciclo n × ciclo que divide entre 2 = O(n log n). Ciclo n × constante k = O(n).",
      "pasos": "Multiplica la cantidad de pasos del ciclo externo por el interno y elimina constantes multiplicativas."
    },
    "subarea": "1.1 Análisis y diseño de algoritmos"
  },
  {
    "id": "a59",
    "area": "algoritmia",
    "tipo": "choice2",
    "tema": "Reactivo de innovación (choice): Propiedades de árboles AVL",
    "q": "Un sistema indexa millones de claves dinámicas usando un árbol binario de búsqueda balanceado AVL. Seleccione las DOS propiedades garantizadas por esta estructura.",
    "opts": [
      "La búsqueda, inserción y eliminación mantienen complejidad O(log n) en el peor caso",
      "El recorrido inorden produce las claves en orden ascendente",
      "Todos los niveles del árbol deben estar completamente llenos excepto quizá el último cargado a la izquierda",
      "El acceso a cualquier elemento por posición numérica es O(1)",
      "Permite almacenar claves duplicadas sin alterar la definición estricta de BST"
    ],
    "a": 0,
    "correctas": [
      0,
      1
    ],
    "why": "Un AVL es un BST (por lo que su inorden está ordenado) cuya altura está acotada a O(log n) mediante rotaciones, garantizando O(log n) en el peor caso. La completitud izquierda estricta es propiedad de un Heap, no de un AVL.",
    "leccion": {
      "concepto": "El árbol AVL mantiene el factor de balance en {-1, 0, +1} en cada nodo para evitar la degeneración lineal de un BST.",
      "regla": "AVL = BST ordenado (inorden ascendente) + altura O(log n) garantizada.",
      "pasos": "Descarta propiedades de Heap (árbol completo a la izquierda) y de arreglos (acceso O(1) por índice)."
    },
    "subarea": "1.2 Estructuras de datos"
  },
  {
    "id": "a60",
    "area": "algoritmia",
    "tipo": "order",
    "tema": "Reactivo de innovación (order): Pasos del algoritmo de Kruskal (MST)",
    "q": "Ordene secuencialmente los pasos que ejecuta el algoritmo de Kruskal para obtener el Árbol de Expansión Mínima (MST) de un grafo conexo no dirigido con V vértices.",
    "opts": [
      "Ordenar todas las aristas del grafo por peso en orden ascendente",
      "Inicializar un bosque donde cada vértice es su propio conjunto disjunto (Union-Find)",
      "Tomar la siguiente arista de menor peso y verificar si sus extremos pertenecen a conjuntos distintos",
      "Si no forma ciclo, agregar la arista al MST y unir ambos conjuntos",
      "Detener el algoritmo al completar exactamente V − 1 aristas en el MST"
    ],
    "a": 0,
    "orden_correcto": [
      0,
      1,
      2,
      3,
      4
    ],
    "why": "Kruskal ordena las aristas por peso, inicializa Union-Find, evalúa cada arista mínima para evitar ciclos, agrega y une conjuntos válidos, y termina al reunir V − 1 aristas.",
    "leccion": {
      "concepto": "Kruskal es un algoritmo voraz centrado en aristas que usa estructuras de conjuntos disjuntos (Union-Find) para detectar ciclos en tiempo casi constante.",
      "regla": "Kruskal: Ordenar aristas -> Inicializar conjuntos -> Verificar ciclo -> Unir y añadir -> Parar en V − 1 aristas.",
      "pasos": "Ordena desde la preparación global (ordenar aristas y crear conjuntos) hasta el ciclo voraz y la condición de paro."
    },
    "subarea": "1.1 Análisis y diseño de algoritmos"
  },
  {
    "id": "a61",
    "area": "algoritmia",
    "tipo": "inline_choice",
    "tema": "Reactivo de innovación (inline choice): Relaciones de equivalencia y grado de grafos",
    "q": "En matemáticas discretas, una relación binaria R sobre un conjunto A es una relación de equivalencia cuando es reflexiva, simétrica y {{0}}. Por otro lado, en cualquier grafo no dirigido con |E| aristas, la suma de los grados de todos sus vértices siempre es igual a {{1}}.",
    "huecos": [
      {
        "opts": [
          "antisimétrica",
          "transitiva",
          "irreflexiva",
          "inyectiva"
        ],
        "a": 1
      },
      {
        "opts": [
          "|E|",
          "2|E|",
          "|V|²",
          "|V| − 1"
        ],
        "a": 1
      }
    ],
    "opts": [
      "transitiva y 2|E|"
    ],
    "a": 0,
    "why": "Una relación de equivalencia cumple reflexividad, simetría y transitividad (particionando A en clases). Por el lema del apretón de manos, cada arista incide en 2 extremos, por lo que la suma de grados es 2|E|.",
    "leccion": {
      "concepto": "Relaciones de equivalencia y el lema del apretón de manos son pilares clásicos de la subárea de Matemáticas Discretas en EGEL.",
      "regla": "Equivalencia = Reflexiva + Simétrica + Transitiva (Orden parcial cambia simétrica por antisimétrica). Suma de grados = 2|E|.",
      "pasos": "Distingue equivalencia (transitiva) de orden parcial (antisimétrica), y recuerda que cada arista aporta 2 al conteo total de grados."
    },
    "subarea": "1.3 Matemáticas discretas"
  },
  {
    "id": "a62",
    "area": "algoritmia",
    "tipo": "choice2",
    "tema": "Reactivo de innovación (choice): Casos ideales para Tablas Hash",
    "q": "Seleccione las DOS operaciones o escenarios donde una tabla hash bien dimensionada supera claramente a un árbol binario de búsqueda balanceado.",
    "opts": [
      "Verificar en O(1) promedio si un identificador de sesión ya existe en memoria",
      "Contar frecuencias exactas de palabras en un documento sin requerir salida ordenada",
      "Obtener todos los registros cuyas fechas caen dentro de un rango [t1, t2]",
      "Recuperar en O(log n) el elemento mínimo y el sucesor inmediato de una clave",
      "Garantizar estrictamente O(1) en el peor caso ante cualquier entrada adversarial sin rehashing"
    ],
    "a": 0,
    "correctas": [
      0,
      1
    ],
    "why": "Las tablas hash brillan en búsquedas exactas y conteo de frecuencias en O(1) promedio; en cambio, no preservan orden para rangos ni sucesores (territorio de BST/B-Tree) y su peor caso sin medidas especiales puede ser O(n).",
    "leccion": {
      "concepto": "Elegir entre Tabla Hash y BST depende de si necesitas ordenamiento/rangos o solo búsqueda exacta por clave.",
      "regla": "Búsqueda exacta y conteo de frecuencias -> Tabla Hash O(1) promedio. Rangos, mínimo/máximo y orden -> BST/AVL.",
      "pasos": "Selecciona las dos tareas de igualdad exacta y descarta consultas de rango, orden o garantías imposibles de peor caso."
    },
    "subarea": "1.2 Estructuras de datos"
  },
  {
    "id": "a63",
    "area": "algoritmia",
    "tipo": "order",
    "tema": "Reactivo de innovación (order): Evaluación de expresión postfija con Pila",
    "q": "Al evaluar la expresión en notación postfija (polaca inversa) \"5 3 + 2 *\" usando una pila, ordene cronológicamente los estados/acciones que ocurren.",
    "opts": [
      "Apilar el operando 5 y luego apilar el operando 3",
      "Al leer \"+\", desapilar 3 y 5, sumar (8) y apilar el resultado 8",
      "Apilar el operando 2 sobre el 8",
      "Al leer \"*\", desapilar 2 y 8, multiplicar (16) y apilar el resultado final 16"
    ],
    "a": 0,
    "orden_correcto": [
      0,
      1,
      2,
      3
    ],
    "why": "En notación postfija se leen los tokens de izquierda a derecha: los operandos se apilan y cada operador binario desapila los dos elementos superiores, aplica la operación y apila el resultado.",
    "leccion": {
      "concepto": "La notación postfija elimina la necesidad de paréntesis y se evalúa en una sola pasada lineal O(n) con una pila (LIFO).",
      "regla": "Operando -> push. Operador -> pop derecho, pop izquierdo, calcular y push resultado.",
      "pasos": "Sigue el orden de lectura de \"5 3 + 2 *\": primero apila 5 y 3, resuelve +, apila 2 y resuelve *."
    },
    "subarea": "1.2 Estructuras de datos"
  },
  {
    "id": "a64",
    "area": "algoritmia",
    "grupo_id": "caso_alg_grafo",
    "tema": "Multirreactivo (Algoritmia): Camino más corto en red logística (Dijkstra)",
    "texto": "CASO DE ESTUDIO (Red logística): Una empresa conecta cinco centros de distribución {A, B, C, D, E} mediante rutas bidireccionales con los siguientes costos positivos: (A-B: 2), (A-C: 5), (B-C: 1), (B-D: 6), (C-D: 2), (C-E: 7), (D-E: 1).",
    "q": "Con base en el caso anterior, ¿cuál es el costo mínimo total para enviar un paquete desde el centro A hasta el centro E?",
    "opts": [
      "6",
      "7",
      "9"
    ],
    "a": 0,
    "why": "La ruta óptima A -> B (2) -> C (1) -> D (2) -> E (1) suma 2 + 1 + 2 + 1 = 6, menor que A-C-D-E (8) o A-B-D-E (9).",
    "leccion": {
      "concepto": "Con pesos no negativos, el algoritmo de Dijkstra encuentra las distancias mínimas desde el nodo origen expandiendo siempre el vértice no visitado con menor distancia acumulada.",
      "regla": "Traza distancias paso a paso: dist(A)=0 -> B=2 -> C=min(5, 2+1)=3 -> D=min(2+6, 3+2)=5 -> E=min(3+7, 5+1)=6.",
      "pasos": "No te quedes con el primer camino directo: A->B->C cuesta 3 (menos que A->C=5), luego C->D cuesta 2 (acumulado 5) y D->E cuesta 1 (total 6)."
    },
    "subarea": "1.1 Análisis y diseño de algoritmos"
  },
  {
    "id": "a65",
    "area": "algoritmia",
    "grupo_id": "caso_alg_grafo",
    "tema": "Multirreactivo (Algoritmia): Árbol de expansión mínima en red logística",
    "texto": "CASO DE ESTUDIO (Red logística): Una empresa conecta cinco centros de distribución {A, B, C, D, E} mediante rutas bidireccionales con los siguientes costos positivos: (A-B: 2), (A-C: 5), (B-C: 1), (B-D: 6), (C-D: 2), (C-E: 7), (D-E: 1).",
    "q": "Si la empresa desea cablear fibra óptica conectando los cinco centros con el menor costo total posible (sin redundancias), ¿cuál es el costo del Árbol de Expansión Mínima?",
    "opts": [
      "6",
      "8",
      "10"
    ],
    "a": 0,
    "why": "Para 5 nodos se requieren 4 aristas sin ciclos. Ordenando por peso: (B-C: 1), (D-E: 1), (A-B: 2), (C-D: 2). Ninguna forma ciclo y conectan {A,B,C,D,E} con peso total 1 + 1 + 2 + 2 = 6.",
    "leccion": {
      "concepto": "Un Árbol de Expansión Mínima (MST) conecta todos los V vértices con exactamente V − 1 aristas minimizando la suma global de pesos.",
      "regla": "Aplica Kruskal: elige las V − 1 aristas más baratas que no cierren ciclos.",
      "pasos": "Toma (B-C)=1, (D-E)=1, (A-B)=2 y (C-D)=2. Ya tienes 4 aristas para 5 vértices sin ciclos -> suma = 6."
    },
    "subarea": "1.1 Análisis y diseño de algoritmos"
  },
  {
    "id": "a66",
    "area": "algoritmia",
    "tema": "Relación de elementos: Paradigmas de diseño de algoritmos",
    "q": "Relacione cada paradigma algorítmico con su característica distintiva:\n1. Divide y vencerás\n2. Programación dinámica\n3. Algoritmo voraz (Greedy)\n4. Vuelta atrás (Backtracking)\n\na) Toma la decisión localmente óptima en cada paso sin reconsiderarla\nb) Divide en subproblemas independientes y combina sus soluciones\nc) Almacena resultados de subproblemas superpuestos para evitar recalcularlos\nd) Explora candidatos de forma incremental y retrocede al violar restricciones",
    "opts": [
      "1b, 2c, 3a, 4d",
      "1c, 2b, 3a, 4d",
      "1b, 2a, 3d, 4c"
    ],
    "a": 0,
    "why": "Divide y vencerás resuelve subproblemas independientes (1b); Programación dinámica memoiza subproblemas superpuestos (2c); Voraz elige óptimo local (3a); Backtracking explora y poda al violar restricciones (4d).",
    "leccion": {
      "concepto": "Los reactivos de relación de elementos son uno de los tres formatos oficiales de opción múltiple del EGEL Plus COMPU.",
      "regla": "Subproblemas independientes = Divide y vencerás; superpuestos = Dinámica; óptimo local = Voraz; poda/retroceso = Backtracking.",
      "pasos": "Empareja primero los más inequívocos (3a y 4d) y descarta opciones incompatibles al instante."
    },
    "subarea": "1.1 Análisis y diseño de algoritmos"
  },
  {
    "id": "b01",
    "area": "base",
    "tema": "Arquitectura de computadoras: Von Neumann",
    "q": "¿Qué característica define a la arquitectura de Von Neumann?",
    "opts": [
      "Programa e instrucciones almacenados en la misma memoria que los datos",
      "Uso exclusivo de memoria caché para ejecutar programas",
      "Procesamiento paralelo con memoria distribuida por núcleo"
    ],
    "a": 0,
    "why": "El modelo de programa almacenado comparte el espacio de memoria entre instrucciones y datos.",
    "leccion": {
      "concepto": "La arquitectura Von Neumann unifica datos e instrucciones en el mismo espacio físico de memoria. Ambos viajan por el mismo bus hacia el procesador.",
      "regla": "Concepto clave: \"Programa almacenado\". Instrucciones del programa y datos del usuario comparten la misma memoria RAM.",
      "pasos": "Contrasta con la arquitectura Harvard (que tiene memorias y buses separados para datos e instrucciones)."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "b02",
    "area": "base",
    "tema": "Sistemas operativos: Hilos (Threads) vs Procesos",
    "q": "Los hilos de un mismo proceso comparten:",
    "opts": [
      "El espacio de memoria del proceso",
      "Su propia pila de ejecución",
      "El contador de programa"
    ],
    "a": 0,
    "why": "Cada hilo tiene su pila y su contador, pero comparten el espacio de direcciones del proceso.",
    "leccion": {
      "concepto": "Un proceso es un programa en ejecución con su propio espacio de memoria aislado. Los hilos son sub-tareas dentro de ese proceso que comparten sus variables globales y archivos abiertos.",
      "regla": "Los hilos comparten: código, datos globales y recursos. Cada hilo tiene propio: ID, contador de programa (PC), registros y pila (stack).",
      "pasos": "Memoria compartida entre hilos abarata la comunicación, pero exige sincronización (mutex) para no pisarse datos."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "b03",
    "area": "base",
    "tema": "Planificación de CPU: Algoritmos no apropiativos",
    "q": "¿Cuál de los siguientes algoritmos de planificación de CPU es no apropiativo?",
    "opts": [
      "FCFS (primero en llegar, primero en ser atendido)",
      "Round Robin",
      "SRTF (tiempo restante más corto)"
    ],
    "a": 0,
    "why": "FCFS deja correr al proceso hasta que termina o se bloquea; no lo interrumpe por tiempo.",
    "leccion": {
      "concepto": "En un algoritmo no apropiativo (cooperativo), una vez que un proceso toma el procesador, nadie se lo quita hasta que él mismo termina o pide E/S voluntariamente.",
      "regla": "FCFS y SJF no apropiativo no expulsan al proceso. Round Robin (por temporizador/cuanto) y SRTF (al llegar un proceso con menor tiempo restante) son apropiativos.",
      "pasos": "Asocia: FCFS = No apropiativo (como una fila en la que nadie te quita tu turno a mitad de atención)."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "b04",
    "area": "base",
    "tema": "Gestión de memoria: Memoria virtual",
    "q": "La memoria virtual permite:",
    "opts": [
      "Ejecutar programas más grandes que la memoria física disponible",
      "Eliminar por completo la fragmentación interna",
      "Duplicar la velocidad del disco duro"
    ],
    "a": 0,
    "why": "El sistema paginado combina RAM y disco para ampliar el espacio de direcciones visible al proceso.",
    "leccion": {
      "concepto": "La memoria virtual hace creer a cada programa que tiene toda la memoria para él solo. El sistema operativo mantiene en RAM solo las partes activas y guarda el resto en disco (swap).",
      "regla": "Beneficio principal de la memoria virtual: ejecutar procesos cuyo tamaño total supera la cantidad de memoria física (RAM) disponible.",
      "pasos": "Memoria virtual = ilusión de memoria ilimitada mediante combinación de RAM y almacenamiento secundario."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "b05",
    "area": "base",
    "tema": "Interbloqueos (Deadlocks): Condiciones de Coffman",
    "q": "¿Cuál de las siguientes es una condición necesaria para que ocurra un interbloqueo?",
    "opts": [
      "Espera circular entre procesos",
      "Fragmentación externa de memoria",
      "Reemplazo de páginas por LRU"
    ],
    "a": 0,
    "why": "El interbloqueo requiere exclusión mutua, retención y espera, no apropiación y espera circular.",
    "leccion": {
      "concepto": "Un interbloqueo ocurre cuando dos o más procesos están congelados para siempre esperando recursos que el otro retiene (ej. A tiene el archivo 1 y espera el 2; B tiene el 2 y espera el 1).",
      "regla": "Las 4 condiciones de Coffman: 1) Exclusión mutua, 2) Retención y espera, 3) No apropiación, 4) Espera circular. Si rompes una sola, no hay deadlock.",
      "pasos": "Busca una de las 4 condiciones de Coffman en las opciones: la espera circular es fundamental."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "b06",
    "area": "base",
    "tema": "Fases del compilador: Análisis sintáctico",
    "q": "En un compilador, la fase que verifica que la secuencia de tokens respete la gramática del lenguaje se denomina:",
    "opts": [
      "Análisis léxico",
      "Análisis sintáctico",
      "Análisis semántico"
    ],
    "a": 1,
    "why": "El analizador sintáctico construye el árbol de derivación y detecta errores de estructura.",
    "leccion": {
      "concepto": "El análisis léxico lee caracteres y crea tokens (palabras). El análisis sintáctico toma esos tokens y verifica que formen oraciones gramaticalmente válidas según las reglas del lenguaje (ej. que un if tenga sus paréntesis).",
      "regla": "Léxico = tokens válidos. Sintáctico = gramática y árbol sintáctico (AST). Semántico = tipos de datos y congruencia de variables.",
      "pasos": "\"Respetar la gramática del lenguaje\" = Análisis Sintáctico (Parser)."
    },
    "subarea": "2.2 Compiladores"
  },
  {
    "id": "b07",
    "area": "base",
    "tema": "Teoría de autómatas: Autómata Finito Determinista (AFD)",
    "q": "Un autómata finito determinista reconoce exactamente los lenguajes:",
    "opts": [
      "Regulares",
      "Libres de contexto",
      "Recursivamente enumerables"
    ],
    "a": 0,
    "why": "Los autómatas finitos equivalen a las expresiones regulares y a los lenguajes regulares.",
    "leccion": {
      "concepto": "Un autómata finito tiene una memoria fija (estados) y transiciones con símbolos de entrada. No tiene memoria auxiliar para apilar símbolos.",
      "regla": "Equivalencia de Chomsky Tipo 3: Expresiones Regulares ≡ Autómatas Finitos (AFD/AFND) ≡ Lenguajes Regulares.",
      "pasos": "Autómata finito = Lenguajes Regulares. Autómata de pila = Libres de contexto. Máquina de Turing = Recursivamente enumerables."
    },
    "subarea": "2.2 Compiladores"
  },
  {
    "id": "b08",
    "area": "base",
    "tema": "Expresiones regulares: Cerradura de Kleene (*)",
    "q": "En una expresión regular, el operador * (asterisco) significa:",
    "opts": [
      "Una o más repeticiones",
      "Cero o más repeticiones",
      "Exactamente una repetición"
    ],
    "a": 1,
    "why": "El cierre de Kleene admite cero ocurrencias; el signo + exige al menos una.",
    "leccion": {
      "concepto": "En expresiones regulares, el asterisco * (cerradura de Kleene) indica que el patrón anterior puede no aparecer nunca, aparecer una vez o repetirse infinitas veces.",
      "regla": "* (asterisco) = 0 o más veces. + (más) = 1 o más veces. ? (interrogación) = 0 o 1 vez (opcional).",
      "pasos": "Kleene * siempre incluye la cadena vacía (cero repeticiones)."
    },
    "subarea": "2.2 Compiladores"
  },
  {
    "id": "b09",
    "area": "base",
    "tema": "Jerarquía de Chomsky: Máquinas de Turing",
    "q": "¿Qué modelo de cómputo reconoce los lenguajes recursivamente enumerables?",
    "opts": [
      "Autómata finito determinista",
      "Autómata de pila",
      "Máquina de Turing"
    ],
    "a": 2,
    "why": "La máquina de Turing es el modelo más potente de la jerarquía de Chomsky.",
    "leccion": {
      "concepto": "La Máquina de Turing tiene una cinta infinita donde puede leer y escribir moviéndose a la izquierda o derecha. Modela todo lo que cualquier computadora moderna puede calcular.",
      "regla": "Lenguajes recursivamente enumerables (Tipo 0) son reconocidos exclusivamente por Máquinas de Turing.",
      "pasos": "Es el nivel más alto de la jerarquía de Chomsky; puede resolver cualquier algoritmo computable."
    },
    "subarea": "2.2 Compiladores"
  },
  {
    "id": "b10",
    "area": "base",
    "tema": "Modelo OSI: Capa de Red",
    "q": "El enrutamiento de paquetes entre redes distintas corresponde a la capa:",
    "opts": [
      "De enlace de datos",
      "De red",
      "De transporte"
    ],
    "a": 1,
    "why": "La capa de red (nivel 3 del modelo OSI) se encarga del direccionamiento lógico y el enrutamiento.",
    "leccion": {
      "concepto": "La capa de red (capa 3) se encarga de que los paquetes viajen desde el origen hasta el destino a través de routers intermedios en diferentes redes conectadas.",
      "regla": "Capa 2 (Enlace) = switches, tramas, direcciones MAC locales. Capa 3 (Red) = routers, paquetes, direcciones IP globales y enrutamiento.",
      "pasos": "\"Enrutamiento entre redes distintas e IP\" = siempre Capa de Red."
    },
    "subarea": "2.3 Redes de computadoras"
  },
  {
    "id": "b11",
    "area": "base",
    "tema": "Protocolos de transporte: TCP vs UDP",
    "q": "¿Qué protocolo de transporte es orientado a conexión y garantiza la entrega ordenada?",
    "opts": [
      "TCP",
      "UDP",
      "ICMP"
    ],
    "a": 0,
    "why": "TCP establece conexión, confirma recepción y reordena segmentos; UDP no garantiza entrega.",
    "leccion": {
      "concepto": "TCP (Transmission Control Protocol) es como una llamada telefónica formal: primero saluda y se conecta, verifica que cada mensaje se escuche bien y reenvía lo que se perdió. UDP es como mandar una postal: la lanzas sin saber si llegó.",
      "regla": "TCP = orientado a conexión, confiable, control de flujo y entrega ordenada. UDP = sin conexión, rápido, sin garantías (usado en streaming y videojuegos).",
      "pasos": "Garantía de entrega y orden = TCP."
    },
    "subarea": "2.3 Redes de computadoras"
  },
  {
    "id": "b12",
    "area": "base",
    "tema": "Servicios de red: Sistema de Nombres de Dominio (DNS)",
    "q": "La función principal del servicio DNS es:",
    "opts": [
      "Traducir nombres de dominio a direcciones IP",
      "Asignar direcciones MAC a cada equipo",
      "Cifrar el tráfico entre cliente y servidor"
    ],
    "a": 0,
    "why": "DNS es el sistema de nombres de dominio: resuelve nombres legibles a direcciones numéricas.",
    "leccion": {
      "concepto": "DNS funciona como la agenda telefónica de Internet: los humanos recuerdan nombres como \"google.com\", pero los routers necesitan direcciones IP numéricas como \"142.250.190.46\".",
      "regla": "DNS (Domain Name System) resuelve nombres de dominio legibles a direcciones IP numéricas.",
      "pasos": "La asignación de IPs automáticas la hace DHCP; la traducción de nombre a IP la hace DNS."
    },
    "subarea": "2.3 Redes de computadoras"
  },
  {
    "id": "b13",
    "area": "base",
    "tema": "Arquitectura de procesadores: Harvard vs Von Neumann",
    "q": "¿Qué ventaja principal ofrece la arquitectura Harvard sobre la arquitectura Von Neumann?",
    "opts": [
      "Permite acceder simultáneamente a instrucciones y datos mediante buses separados",
      "Utiliza un único bus compartido para reducir costos de fabricación",
      "Elimina la necesidad de memorias caché en el microprocesador"
    ],
    "a": 0,
    "why": "Al tener caminos independientes para código y datos, el procesador puede leer la siguiente instrucción mientras lee o escribe datos.",
    "leccion": {
      "concepto": "En Von Neumann hay un cuello de botella porque datos e instrucciones compiten por el mismo bus. La arquitectura Harvard separa físicamente la memoria y los buses de instrucciones y datos.",
      "regla": "Harvard = buses separados para instrucciones y datos (permite acceso simultáneo). Von Neumann = memoria y bus compartidos.",
      "pasos": "Ventaja de Harvard: elimina el cuello de botella de Von Neumann al procesar código y datos en paralelo."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "b14",
    "area": "base",
    "tema": "Ciclo de instrucción: Contador de Programa (PC)",
    "q": "En la arquitectura del CPU, la función del registro Contador de Programa (PC) es:",
    "opts": [
      "Almacenar la dirección de memoria de la siguiente instrucción a ejecutar",
      "Contar la cantidad total de ciclos de reloj consumidos por el proceso",
      "Guardar el resultado aritmético de la última operación de la ALU"
    ],
    "a": 0,
    "why": "El PC apunta a la instrucción que será buscada en la fase de Fetch y se incrementa automáticamente.",
    "leccion": {
      "concepto": "El procesador sigue un ciclo continuo: Buscar (Fetch), Decodificar (Decode) y Ejecutar (Execute). El Contador de Programa (PC) es el dedo que apunta a qué instrucción del código le toca el turno.",
      "regla": "PC (Program Counter) = guarda la dirección de memoria de la PRÓXIMA instrucción a ejecutar.",
      "pasos": "No cuenta ciclos ni instrucciones ejecutadas; es un puntero de memoria a la siguiente instrucción."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "b15",
    "area": "base",
    "tema": "Gestión de memoria: Paginación vs Segmentación",
    "q": "La diferencia fundamental entre la paginación y la segmentación en sistemas operativos es que:",
    "opts": [
      "La paginación divide la memoria en bloques de tamaño fijo; la segmentación la divide en bloques lógicos de tamaño variable",
      "La paginación genera fragmentación externa, mientras que la segmentación la elimina",
      "La segmentación es invisible para el compilador y programador, mientras que la paginación es explícita"
    ],
    "a": 0,
    "why": "La paginación divide la memoria lógica en páginas y la memoria física en marcos de tamaño fijo gestionados por el hardware; los segmentos reflejan la estructura lógica del programa (funciones, datos, pila).",
    "leccion": {
      "concepto": "Paginación divide la memoria en marcos iguales (ej. 4 KB) como hojas de un cuaderno. Segmentación divide según la lógica del código (código, variables, pila) en pedazos de tamaños distintos.",
      "regla": "Paginación = tamaño FIJO (produce fragmentación interna). Segmentación = tamaño VARIABLE lógico (produce fragmentación externa).",
      "pasos": "Páginas = tamaño fijo del hardware. Segmentos = tamaño variable lógico del programa."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "b16",
    "area": "base",
    "tema": "Memoria virtual: Hiperpaginación (Thrashing)",
    "q": "El fenómeno de hiperpaginación (thrashing) en un sistema operativo ocurre cuando:",
    "opts": [
      "El sistema pasa más tiempo intercambiando páginas entre RAM y disco que ejecutando instrucciones útiles",
      "La memoria RAM se llena de virus que corrompen la tabla de páginas",
      "Un proceso intenta escribir en una página de memoria de solo lectura"
    ],
    "a": 0,
    "why": "Ocurre cuando la suma de los conjuntos de trabajo de los procesos activos supera la memoria física disponible.",
    "leccion": {
      "concepto": "Imagina tener tantos programas abiertos que la RAM no puede mantener lo básico de ninguno. La computadora se congela porque el disco duro se la pasa metiendo y sacando páginas sin avanzar trabajo real.",
      "regla": "Hay hiperpaginación cuando atender fallos de página consume buena parte del tiempo que debería dedicarse a ejecutar el programa.",
      "pasos": "Causa: grado de multiprogramación demasiado alto. Solución: suspender algunos procesos temporalmente."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "b17",
    "area": "base",
    "tema": "Memoria virtual: Translation Lookaside Buffer (TLB)",
    "q": "La función principal del TLB (Translation Lookaside Buffer) es:",
    "opts": [
      "Actuar como una memoria caché rápida para la traducción de direcciones virtuales a físicas",
      "Almacenar las páginas de memoria de procesos terminados",
      "Cifrar los accesos a la memoria principal para evitar ataques de desbordamiento"
    ],
    "a": 0,
    "why": "Evita tener que consultar la tabla de páginas en memoria RAM en cada acceso, acelerando la traducción de direcciones.",
    "leccion": {
      "concepto": "Cada vez que el CPU busca una dirección virtual, debe consultar la tabla de páginas en RAM. Para no hacer dos viajes a RAM por cada dato, el TLB guarda en caché de hardware las últimas traducciones usadas.",
      "regla": "TLB = caché de alta velocidad dentro del CPU para la traducción de direcciones de memoria (página virtual -> marco físico).",
      "pasos": "Acierto en TLB (TLB Hit) = traducción instantánea en 1 ciclo de reloj."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "b18",
    "area": "base",
    "tema": "Reemplazo de páginas: Algoritmo óptimo de Belady",
    "q": "El algoritmo óptimo de reemplazo de páginas (OPT de Belady) selecciona para ser reemplazada la página que:",
    "opts": [
      "No será utilizada durante el período de tiempo más largo en el futuro",
      "Llegó primero a la memoria física (más antigua)",
      "Ha sido referenciada con menor frecuencia en el pasado"
    ],
    "a": 0,
    "why": "Garantiza el menor número posible de fallos de página, aunque es irrealizable en la práctica porque requiere conocer el futuro.",
    "leccion": {
      "concepto": "El algoritmo óptimo mira hacia el futuro y dice: \"de todas las páginas en RAM, ¿cuál es la que tardará más tiempo en volver a usarse?\". Esa es la que desaloja.",
      "regla": "El algoritmo óptimo de Belady tiene la tasa de fallos de página teórica más baja posible, pero sirve solo como punto de comparación porque un SO no puede predecir el futuro.",
      "pasos": "Óptimo = mira el futuro más lejano. LRU = mira el pasado reciente intentando imitar al óptimo."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "b19",
    "area": "base",
    "tema": "Planificación de CPU: Round Robin y tamaño del cuanto",
    "q": "En el algoritmo de planificación Round Robin, si el cuanto de tiempo (quantum) se define extremadamente grande:",
    "opts": [
      "El comportamiento degenera en el algoritmo FCFS (FIFO)",
      "El tiempo de respuesta para procesos cortos mejora significativamente",
      "El sistema operativo colapsa por sobrecarga en el cambio de contexto"
    ],
    "a": 0,
    "why": "Si el cuanto es más largo que la ráfaga de CPU de los procesos, ninguno es interrumpido y corren por orden de llegada.",
    "leccion": {
      "concepto": "Round Robin da a cada proceso un turno fijo (cuanto). Si el turno es de 10 segundos pero los procesos duran 2 segundos, cada proceso terminará completo sin interrupciones.",
      "regla": "Quantum muy grande -> degenera en FCFS. Quantum muy pequeño -> sobrecarga excesiva (overhead) por constantes cambios de contexto.",
      "pasos": "El tamaño del quantum debe equilibrar respuesta interactiva y costo del cambio de contexto."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "b20",
    "area": "base",
    "tema": "Planificación de CPU: SJF y riesgo de inanición",
    "q": "Una desventaja fundamental del algoritmo SJF (Shortest Job First) es que puede provocar:",
    "opts": [
      "Inanición (starvation) de los procesos con ráfagas de CPU largas",
      "Sobrecarga de cambios de contexto por división en cuantos fijos",
      "Fragmentación interna en la memoria caché del procesador"
    ],
    "a": 0,
    "why": "Si continúan llegando procesos cortos, los procesos largos nunca obtienen tiempo de procesador.",
    "leccion": {
      "concepto": "SJF siempre atiende primero al proceso más rápido. Si no paran de llegar procesos que duran 1 milisegundo, un proceso que dura 1 minuto se queda esperando eternamente sin ser atendido.",
      "regla": "Inanición (Starvation): situación donde un proceso listo nunca se ejecuta porque otros siempre tienen mayor prioridad. Se soluciona con \"envejecimiento\" (aging).",
      "pasos": "Asocia: SJF = óptimo en tiempo de espera promedio, pero sufre de inanición en procesos largos."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "b21",
    "area": "base",
    "tema": "Interbloqueo: Algoritmo del Banquero de Dijkstra",
    "q": "El algoritmo del Banquero de Dijkstra se utiliza en sistemas operativos para:",
    "opts": [
      "Evitar interbloqueos asegurando que el sistema permanezca en un estado seguro",
      "Detectar y eliminar malware bancario en memoria kernel",
      "Asignar automáticamente crédito de cuotas de disco a usuarios"
    ],
    "a": 0,
    "why": "Verifica si conceder una solicitud de recursos deja al sistema en un estado seguro capaz de evitar un interbloqueo.",
    "leccion": {
      "concepto": "Como un banquero prudente que no presta todo su efectivo si no puede garantizar que todos los clientes concluyan sus negocios, este algoritmo solo asigna un recurso si existe una secuencia segura para terminar todos los procesos.",
      "regla": "Algoritmo del Banquero = EVITACIÓN de Deadlocks mediante verificación de \"estado seguro\".",
      "pasos": "Busca: \"Banquero de Dijkstra\" = \"Evitación de interbloqueos / estado seguro\"."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "b22",
    "area": "base",
    "tema": "Sincronización: Semáforos contadores vs Mutex",
    "q": "A diferencia de un Mutex binario, un semáforo contador se utiliza principalmente para:",
    "opts": [
      "Controlar el acceso a un conjunto de N instancias idénticas de un recurso disponible",
      "Garantizar que solo un hilo a la vez acceda a la sección crítica",
      "Evitar la necesidad de operaciones atómicas en hardware"
    ],
    "a": 0,
    "why": "El valor entero del semáforo indica cuántos recursos libres quedan (wait decrementa, signal incrementa).",
    "leccion": {
      "concepto": "Un Mutex es una llave para un solo baño (solo 1 persona entra). Un semáforo contador es un despachador para un estacionamiento de N cajones: entra un auto y decrementa el contador; sale uno y lo incrementa.",
      "regla": "Mutex = valor 0 o 1 (exclusión mutua estricta). Semáforo contador = valor N entero (gestiona N unidades de un recurso).",
      "pasos": "Semáforo contador = N recursos disponibles."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "b23",
    "area": "base",
    "tema": "Sistemas de almacenamiento: RAID 5",
    "q": "¿Qué configuración caracteriza a un arreglo de discos RAID 5?",
    "opts": [
      "División de datos a nivel de bloques con paridad distribuida entre todos los discos",
      "Copia espejo exacta de un disco en otro sin cálculo de paridad",
      "División simple de datos sin ninguna redundancia ni tolerancia a fallos"
    ],
    "a": 0,
    "why": "RAID 5 tolera el fallo de 1 disco sin perder datos gracias a la paridad repartida; requiere mínimo 3 discos.",
    "leccion": {
      "concepto": "RAID 5 reparte los datos entre varios discos y calcula un bloque de paridad matemática (XOR). Si un disco se quema, los datos que estaban en él se reconstruyen matemáticamente a partir de los demás.",
      "regla": "RAID 0 = solo velocidad (sin paridad, 0 tolerancia). RAID 1 = espejo (50% desperdiciado). RAID 5 = paridad distribuida (tolera fallo de 1 disco, requiere min 3 discos).",
      "pasos": "Palabras clave: \"paridad distribuida\" y \"tolera fallo de 1 disco\" = RAID 5."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "b24",
    "area": "base",
    "tema": "Compiladores: Estructura de la Tabla de Símbolos",
    "q": "En la construcción de un compilador, la Tabla de Símbolos cumple la función de:",
    "opts": [
      "Almacenar información sobre identificadores: tipos, ámbitos y direcciones de memoria",
      "Generar el código binario final directamente a partir de caracteres fuente",
      "Contar la cantidad de líneas de código para optimizar el ejecutable"
    ],
    "a": 0,
    "why": "Se crea en el análisis léxico y es consultada y actualizada en todas las fases para verificar tipos y alcances.",
    "leccion": {
      "concepto": "La tabla de símbolos es el directorio telefónico del compilador: cada vez que ve una variable o función, anota su nombre, tipo de dato (int, float), si es local o global, y dónde se guardará.",
      "regla": "La Tabla de Símbolos acompaña a TODAS las fases del compilador para validación semántica y generación de código.",
      "pasos": "Identificadores + Tipos + Ámbito (scope) = Tabla de Símbolos."
    },
    "subarea": "2.2 Compiladores"
  },
  {
    "id": "b25",
    "area": "base",
    "tema": "Compiladores: Análisis sintáctico LL vs LR",
    "q": "Los analizadores sintácticos ascendentes tipo LR(k) se distinguen de los descendentes LL(k) porque:",
    "opts": [
      "Construyen el árbol sintáctico desde las hojas hacia la raíz mediante desplazamientos y reducciones",
      "Empiezan por el símbolo inicial de la gramática y derivan hacia las hojas",
      "Solo pueden reconocer lenguajes regulares definidos con expresiones regulares"
    ],
    "a": 0,
    "why": "LR recorre la entrada de izquierda a derecha (L) construyendo una derivación más a la derecha en orden inverso (R) de abajo hacia arriba.",
    "leccion": {
      "concepto": "Un parser descendente (LL) empieza en la raíz de la gramática y trata de predecir las hojas. Un parser ascendente (LR) empieza leyendo las hojas (código fuente) y va reduciendo grupos hacia la raíz.",
      "regla": "LL = Descendente (Top-down, desde la raíz). LR = Ascendente (Bottom-up, desde las hojas con shift-reduce; es más potente).",
      "pasos": "Ascendente = LR (Bottom-up). Descendente = LL (Top-down)."
    },
    "subarea": "2.2 Compiladores"
  },
  {
    "id": "b26",
    "area": "base",
    "tema": "Compiladores: Código de Tres Direcciones (TAC)",
    "q": "El Código de Tres Direcciones (TAC) se utiliza en los compiladores como:",
    "opts": [
      "Una representación intermedia donde cada instrucción tiene como máximo un operador y tres direcciones",
      "Un protocolo de red para enlazar librerías remotas durante la compilación",
      "Un sistema de direccionamiento exclusivo para microcontroladores de 8 bits"
    ],
    "a": 0,
    "why": "Facilita la optimización independiente de la máquina antes de generar el código ensamblador final (ej. x = y + z).",
    "leccion": {
      "concepto": "El compilador descompone expresiones complejas como x = a + b * c en pasos atómicos simples: t1 = b * c; t2 = a + t1; x = t2. Cada paso tiene a lo sumo 3 componentes (resultado y 2 operandos).",
      "regla": "Código de Tres Direcciones (TAC) = representación intermedia (IR) independiente de la arquitectura del procesador.",
      "pasos": "Busca: \"Representación intermedia con máximo un operador y tres direcciones\"."
    },
    "subarea": "2.2 Compiladores"
  },
  {
    "id": "b27",
    "area": "base",
    "tema": "Jerarquía de Chomsky: Gramáticas libres de contexto",
    "q": "En la jerarquía de Chomsky, los lenguajes libres de contexto (Tipo 2) son reconocidos por:",
    "opts": [
      "Autómatas de pila (Pushdown Automata)",
      "Autómatas finitos deterministas",
      "Compuertas lógicas combinacionales sin memoria"
    ],
    "a": 0,
    "why": "Necesitan una pila (LIFO) para recordar emparejamientos y anidamientos (como paréntesis balanceados).",
    "leccion": {
      "concepto": "Los lenguajes de programación necesitan verificar estructuras anidadas (ej. abrir y cerrar llaves {}). Un autómata finito no tiene memoria para contar; necesita una pila para recordar cuántas llaves ha abierto.",
      "regla": "Lenguajes Tipo 2 (Libres de contexto) ≡ Gramáticas Libres de Contexto ≡ Autómatas con Pila (PDA).",
      "pasos": "Tipo 3 (Regulares) = Autómata Finito. Tipo 2 (Libres de contexto) = Autómata con Pila. Tipo 0 = Máquina de Turing."
    },
    "subarea": "2.2 Compiladores"
  },
  {
    "id": "b28",
    "area": "base",
    "tema": "Modelo OSI: Capa de Enlace de Datos",
    "q": "La función principal de la Capa de Enlace de Datos (capa 2 del modelo OSI) es:",
    "opts": [
      "Garantizar la transmisión confiable de tramas entre dos nodos directamente conectados en el mismo medio físico",
      "Traducir nombres de dominio a direcciones IP públicas",
      "Establecer y sincronizar sesiones de usuario en la aplicación web"
    ],
    "a": 0,
    "why": "Empaqueta bits en tramas (framing), maneja direcciones MAC y controla el acceso al medio físico.",
    "leccion": {
      "concepto": "La capa de enlace toma los bits de la capa física y los agrupa en paquetes locales llamados \"tramas\" (frames), usando direcciones físicas MAC para comunicarse entre equipos conectados al mismo switch o cable.",
      "regla": "Capa 2 (Enlace de datos) = Tramas (Frames), switches, direcciones MAC y detección de errores locales con CRC.",
      "pasos": "PDU de capa 2 = Trama. Unidad de direccionamiento = MAC address."
    },
    "subarea": "2.3 Redes de computadoras"
  },
  {
    "id": "b29",
    "area": "base",
    "tema": "Redes de computadoras: Cálculo de subredes IPv4 (CIDR)",
    "q": "Dada la red IPv4 192.168.1.0/26, ¿cuántas direcciones IP utilizables para hosts ofrece cada subred?",
    "opts": [
      "62 direcciones",
      "64 direcciones",
      "30 direcciones"
    ],
    "a": 0,
    "why": "Una máscara /26 deja 32 - 26 = 6 bits para host: 2⁶ = 64 direcciones totales menos red y broadcast = 62 útiles.",
    "leccion": {
      "concepto": "Una dirección IPv4 tiene 32 bits. Si la máscara es /26, 26 bits son de red y quedan 6 bits para los equipos (hosts).",
      "regla": "Fórmula de hosts utilizables: 2^(32 - prefijo) - 2. Para /26: 2⁶ - 2 = 64 - 2 = 62 hosts.",
      "pasos": "Siempre se restan 2: la primera dirección es el identificador de la Red y la última es el Broadcast."
    },
    "subarea": "2.3 Redes de computadoras"
  },
  {
    "id": "b30",
    "area": "base",
    "tema": "Protocolos de transporte: Apretón de manos de 3 vías de TCP",
    "q": "El Three-Way Handshake para establecer una conexión TCP utiliza la secuencia de banderas:",
    "opts": [
      "SYN -> SYN-ACK -> ACK",
      "ACK -> SYN -> FIN",
      "CONNECT -> ACCEPT -> READY"
    ],
    "a": 0,
    "why": "El cliente envía SYN, el servidor responde con SYN y confirma con ACK, y el cliente finaliza con ACK.",
    "leccion": {
      "concepto": "Antes de mandar datos, TCP se asegura de que ambos extremos estén listos sincronizando números de secuencia: 1. Cliente: \"¿Nos conectamos? (SYN)\". 2. Servidor: \"Sí, de acuerdo (ACK), ¿tú listo? (SYN)\". 3. Cliente: \"Listo (ACK)\".",
      "regla": "Secuencia estricta de inicio TCP: SYN -> SYN-ACK -> ACK.",
      "pasos": "Memoriza el trío: SYN (sincronizar), SYN-ACK (sincronizar y confirmar), ACK (confirmar)."
    },
    "subarea": "2.3 Redes de computadoras"
  },
  {
    "id": "b31",
    "area": "base",
    "tema": "Protocolos de red: Protocolo ARP (Address Resolution Protocol)",
    "q": "¿Cuál es el propósito del protocolo ARP en una red de área local?",
    "opts": [
      "Obtener la dirección MAC física correspondiente a una dirección IP conocida",
      "Asignar automáticamente puertas de enlace predeterminadas mediante broadcast",
      "Traducir nombres de dominio a URLs de servidores web"
    ],
    "a": 0,
    "why": "Pregunta por broadcast \"¿Quién tiene esta IP?\" y el dueño responde con su dirección MAC física.",
    "leccion": {
      "concepto": "Para mandar un paquete por el cable Ethernet, tu computadora sabe la IP de destino pero necesita saber la dirección física MAC de la tarjeta de red del destinatario. ARP grita en la red: \"¿Quién tiene la IP 192.168.1.50? Dime tu MAC\".",
      "regla": "ARP = traduce IP lógica -> MAC física. RARP = traduce MAC física -> IP.",
      "pasos": "Si conoces la IP y necesitas la MAC en la LAN: la respuesta es ARP."
    },
    "subarea": "2.3 Redes de computadoras"
  },
  {
    "id": "b32",
    "area": "base",
    "tema": "Protocolos de configuración de red: DHCP (DORA)",
    "q": "Las cuatro fases sucesivas del protocolo DHCP para asignar una IP dinámica a un cliente son:",
    "opts": [
      "Discover, Offer, Request, Acknowledge (DORA)",
      "Detect, Open, Route, Allocate",
      "Download, Operate, Release, Assign"
    ],
    "a": 0,
    "why": "El cliente descubre servidores (Discover), recibe oferta (Offer), solicita la IP (Request) y el servidor confirma (Ack).",
    "leccion": {
      "concepto": "Cuando tu laptop se conecta a un Wi-Fi, no tiene IP. Aplica el ciclo DORA: 1) Discover: \"¿Hay algún DHCP?\", 2) Offer: \"Tengo la 192.168.1.15\", 3) Request: \"La quiero, resérvamela\", 4) Ack: \"Confirmado, es tuya por 24 horas\".",
      "regla": "Acrónimo nemotécnico del EGEL: D-O-R-A (Discover, Offer, Request, Acknowledge).",
      "pasos": "DHCP asigna configuración IP automática mediante las 4 fases DORA."
    },
    "subarea": "2.3 Redes de computadoras"
  },
  {
    "id": "b33",
    "area": "base",
    "tema": "Diagnóstico de redes: ICMP y traceroute",
    "q": "La herramienta traceroute determina los routers intermedios hacia un destino mediante:",
    "opts": [
      "El envío de paquetes con valores incrementales del campo TTL (Time to Live) esperando respuestas ICMP Time Exceeded",
      "Consultas SNMP directas a la base de datos de cada proveedor de telecomunicaciones",
      "El análisis de cabeceras TCP con la bandera URG activada"
    ],
    "a": 0,
    "why": "Cada router decrementa el TTL en 1; cuando llega a 0, descarta el paquete y devuelve un ICMP tipo 11 al emisor.",
    "leccion": {
      "concepto": "El campo TTL es un contador que evita que un paquete viaje en círculos por siempre. Traceroute manda un paquete con TTL=1 (muere en el 1er router), luego TTL=2 (muere en el 2do router), y así descubre cada salto.",
      "regla": "Traceroute = paquetes con TTL incremental + mensajes ICMP \"Time to Live exceeded\".",
      "pasos": "El router que descarta el paquete con TTL=0 se ve obligado a responder quién es con un mensaje ICMP."
    },
    "subarea": "2.3 Redes de computadoras"
  },
  {
    "id": "b34",
    "area": "base",
    "tema": "Protocolos de enrutamiento: OSPF vs BGP",
    "q": "El protocolo OSPF es clasificado como un protocolo de enrutamiento:",
    "opts": [
      "Interior (IGP) basado en el algoritmo de estado de enlace (Dijkstra)",
      "Exterior (EGP) basado en vector de distancias para interconectar países",
      "De difusión no enrutable exclusivo para redes locales token ring"
    ],
    "a": 0,
    "why": "OSPF opera dentro de un sistema autónomo (AS) compartiendo el mapa completo de la red para calcular caminos mínimos.",
    "leccion": {
      "concepto": "Dentro de una empresa o campus (Sistema Autónomo), OSPF comparte el estado de todos los enlaces y usa el algoritmo de Dijkstra para calcular la ruta más rápida.",
      "regla": "OSPF = IGP (Interior Gateway Protocol) de estado de enlace (Link-State). BGP = EGP (Exterior Gateway Protocol) entre diferentes sistemas autónomos en Internet.",
      "pasos": "Interior + Estado de enlace = OSPF. Exterior + Vector de caminos = BGP."
    },
    "subarea": "2.3 Redes de computadoras"
  },
  {
    "id": "b35",
    "area": "base",
    "tema": "Seguridad de red: Firewall con estado (Stateful)",
    "q": "La ventaja principal de un firewall con inspección de estado (stateful inspection) frente a uno sin estado es que:",
    "opts": [
      "Supervisa el ciclo de vida completo de cada conexión y permite automáticamente los paquetes de retorno legítimos",
      "Modifica el contenido de los paquetes HTTP para bloquear inyecciones SQL",
      "Cifra todo el tráfico de la red local mediante túneles IPsec obligatorios"
    ],
    "a": 0,
    "why": "Mantiene una tabla de conexiones activas; si tú solicitaste una web, sabe que la respuesta entrante es esperada y la deja pasar.",
    "leccion": {
      "concepto": "Un firewall sin estado revisa paquete por paquete de forma aislada. Un firewall con estado (Stateful) recuerda el contexto: si tu computadora inició una conexión hacia afuera, permite que las respuestas de ese servidor entren sin abrir puertos indiscriminadamente.",
      "regla": "Firewall Stateful = mantiene tabla de estados de conexión (SYN, ESTABLISHED) y valida paquetes dentro de sesiones activas.",
      "pasos": "Inspección de estado = recuerda quién inició la conversación y autoriza el tráfico de respuesta."
    },
    "subarea": "2.3 Redes de computadoras"
  },
  {
    "id": "b36",
    "area": "base",
    "tema": "Estructura de capas: Modelo OSI de 7 capas",
    "q": "¿Cuál es el orden descendente correcto de las 7 capas del modelo OSI desde el usuario hasta el cable?",
    "opts": [
      "Aplicación, Presentación, Sesión, Transporte, Red, Enlace de datos, Física",
      "Física, Enlace de datos, Red, Transporte, Sesión, Presentación, Aplicación",
      "Aplicación, Transporte, Red, Internet, Enlace, Hardware, Física"
    ],
    "a": 0,
    "why": "Las capas van de la 7 (Aplicación, interfaz con el usuario) a la 1 (Física, transmisión de bits por el medio).",
    "leccion": {
      "concepto": "El modelo OSI organiza la comunicación de datos en 7 capas jerárquicas estandarizadas por ISO.",
      "regla": "De arriba (7) a abajo (1): Aplicación -> Presentación -> Sesión -> Transporte -> Red -> Enlace de datos -> Física.",
      "pasos": "Mnemotecnia clásica (7 a 1): \"A Paso Seguro Tu Red Es Fácil\" (A-P-S-T-R-E-F)."
    },
    "subarea": "2.3 Redes de computadoras"
  },
  {
    "id": "b37",
    "area": "base",
    "tema": "Interfaces humano-computadora (HCI): Visibilidad y retroalimentación",
    "q": "En el diseño de interfaces humano-computadora (HCI), ¿qué principio garantiza que el usuario sepa en todo momento qué ocurre en el sistema tras ejecutar una acción prolongada?",
    "opts": [
      "Visibilidad del estado del sistema mediante retroalimentación oportuna",
      "Ofuscación de mensajes técnicos para ocultar retrasos",
      "Aumento de la densidad de controles en pantalla"
    ],
    "a": 0,
    "why": "La retroalimentación oportuna (barras de progreso, indicadores de carga, confirmaciones) reduce la incertidumbre y errores del usuario.",
    "leccion": {
      "concepto": "La interacción humano-computadora (HCI) estudia cómo diseñar interfaces claras, eficientes y centradas en las capacidades cognitivas del usuario.",
      "regla": "Principio fundamental de HCI: el sistema siempre debe informar al usuario qué está haciendo mediante retroalimentación visible en un tiempo razonable.",
      "pasos": "Busca la opción que proporcione visibilidad del estado y retroalimentación al usuario."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "b38",
    "area": "base",
    "tema": "Sistemas de archivos: Inodos y bitácora (Journaling)",
    "q": "¿Cuál es el propósito principal del registro por bitácora (journaling) en sistemas de archivos modernos como ext4 o NTFS?",
    "opts": [
      "Mantener la consistencia del sistema de archivos y acelerar la recuperación tras un fallo eléctrico",
      "Comprimir automáticamente todos los archivos del usuario",
      "Eliminar la necesidad de tablas de particiones en el disco"
    ],
    "a": 0,
    "why": "El journaling escribe los cambios de metadatos en una bitácora antes de aplicarlos al disco, evitando corrupción estructural ante apagones.",
    "leccion": {
      "concepto": "Un sistema de archivos con journaling anota primero en un diario (log) las operaciones que va a realizar antes de modificar la estructura final del disco.",
      "regla": "Journaling = recuperación rápida y consistencia tras fallos. Inodo = estructura que guarda metadatos y punteros a bloques (sin el nombre del archivo).",
      "pasos": "Asocia journaling con consistencia y recuperación ante fallos inesperados."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "b39",
    "area": "base",
    "tema": "Teoría de autómatas: Autómata de Pila (PDA)",
    "q": "¿Qué modelo de autómata es necesario para reconocer el lenguaje libre de contexto L = {aⁿbⁿ | n ≥ 1}, donde se debe comprobar que hay la misma cantidad de \"a\" que de \"b\"?",
    "opts": [
      "Autómata Finito Determinista (AFD)",
      "Autómata de Pila (PDA)",
      "Expresión regular estándar"
    ],
    "a": 1,
    "why": "Un AFD tiene memoria finita y no puede contar un número arbitrario n; el autómata de pila (PDA) agrega una pila LIFO ilimitada para apilar cada \"a\" y desapilar con cada \"b\".",
    "leccion": {
      "concepto": "Los autómatas finitos solo reconocen lenguajes regulares porque carecen de memoria auxiliar. Al añadir una pila, se obtiene un Autómata de Pila (PDA) capaz de verificar anidamientos y conteos balanceados.",
      "regla": "Lenguajes regulares -> Autómata Finito. Lenguajes libres de contexto (aⁿbⁿ, paréntesis balanceados) -> Autómata de Pila (PDA).",
      "pasos": "Contar n arbitrario de \"a\" seguido de n de \"b\" exige una pila -> Autómata de Pila (PDA)."
    },
    "subarea": "2.2 Compiladores"
  },
  {
    "id": "b40",
    "area": "base",
    "tema": "Equivalencia de autómatas finitos: Conversión AFN a AFD",
    "q": "Respecto al poder expresivo de los Autómatas Finitos No Deterministas (AFN) y los Autómatas Finitos Deterministas (AFD), ¿qué afirmación es correcta?",
    "opts": [
      "Los AFN reconocen estrictamente más lenguajes que los AFD",
      "Son equivalentes: todo AFN puede convertirse en un AFD que reconoce exactamente el mismo lenguaje",
      "Solo los AFN sin transiciones épsilon tienen equivalente determinista"
    ],
    "a": 1,
    "why": "Mediante la construcción de subconjuntos (powerset construction), cualquier AFN (con o sin transiciones ε) puede transformarse en un AFD equivalente.",
    "leccion": {
      "concepto": "Aunque un AFN puede estar en varios estados simultáneamente, cada estado del AFD equivalente representa un conjunto de estados posibles del AFN.",
      "regla": "Teorema de equivalencia: AFD ≡ AFN ≡ AFN-ε ≡ Expresiones Regulares (todos reconocen exactamente los lenguajes regulares).",
      "pasos": "Recuerda que el no determinismo en autómatas finitos simplifica el diseño, pero NO aumenta el poder expresivo."
    },
    "subarea": "2.2 Compiladores"
  },
  {
    "id": "b41",
    "area": "base",
    "tema": "Compiladores: Diseño de gramáticas y ambigüedad",
    "q": "¿Cuándo se dice que una gramática libre de contexto (GLC) es ambigua?",
    "opts": [
      "Cuando genera un lenguaje infinito",
      "Cuando existe al menos una cadena del lenguaje que tiene dos o más árboles de derivación distintos",
      "Cuando contiene producciones que derivan en la cadena vacía ε"
    ],
    "a": 1,
    "why": "La ambigüedad ocurre cuando una misma entrada puede interpretarse sintácticamente de más de una forma (por ejemplo, E → E + E | E * E sin precedencia).",
    "leccion": {
      "concepto": "En un compilador, una gramática ambigua es peligrosa porque la misma expresión (como 2 + 3 * 4) podría evaluarse con distintos resultados según el árbol elegido.",
      "regla": "Gramática ambigua = al menos una cadena tiene ≥ 2 árboles de derivación distintos (o dos derivaciones por la izquierda distintas).",
      "pasos": "Ambigüedad sintáctica siempre se define por múltiples árboles de derivación para la misma cadena."
    },
    "subarea": "2.2 Compiladores"
  },
  {
    "id": "b42",
    "area": "base",
    "tema": "Compiladores: Análisis semántico y comprobación de tipos",
    "q": "En un compilador, el error \"no se puede asignar un valor de tipo cadena (string) a una variable declarada como entero (int)\" se detecta durante la fase de:",
    "opts": [
      "Análisis léxico",
      "Análisis sintáctico",
      "Análisis semántico"
    ],
    "a": 2,
    "why": "La instrucción cumple las reglas léxicas y gramaticales, pero viola las reglas de tipos y alcance verificadas en el análisis semántico.",
    "leccion": {
      "concepto": "El analizador léxico verifica tokens, el sintáctico verifica la estructura gramatical y el semántico verifica el significado: tipos compatibles, variables declaradas y número de parámetros.",
      "regla": "Incompatibilidad de tipos o variables no declaradas = Análisis semántico.",
      "pasos": "Una asignación x = \"hola\" es sintácticamente válida (id = literal), pero semánticamente inválida si x es int."
    },
    "subarea": "2.2 Compiladores"
  },
  {
    "id": "b43",
    "area": "base",
    "tema": "Procesamiento paralelo: Taxonomía de Flynn y Ley de Amdahl",
    "q": "Según la ley de Amdahl en procesamiento paralelo, si el 20% de un programa es estrictamente secuencial y no puede paralelizarse, ¿cuál es la aceleración máxima teórica (speedup) aunque se agreguen infinitos procesadores?",
    "opts": [
      "5 veces",
      "20 veces",
      "Infinita"
    ],
    "a": 0,
    "why": "Speedup máximo = 1 / s = 1 / 0.20 = 5. La fracción secuencial acota el beneficio del paralelismo.",
    "leccion": {
      "concepto": "La ley de Amdahl demuestra que la parte secuencial de un programa actúa como un cuello de botella inevitable al escalar núcleos.",
      "regla": "Fórmula de Amdahl: S(N) = 1 / [s + (1 - s)/N]. Cuando N → ∞, S_max = 1 / s.",
      "pasos": "Con s = 0.20 (20% secuencial), el límite teórico es 1 / 0.20 = 5."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "b44",
    "area": "base",
    "tema": "Tipos de sistemas operativos: Tiempo real estricto (Hard Real-Time)",
    "q": "Un sistema embebido que controla el despliegue de bolsas de aire en un automóvil requiere un sistema operativo de:",
    "opts": [
      "Procesamiento por lotes (Batch)",
      "Tiempo real estricto (Hard Real-Time)",
      "Tiempo compartido general (Time-Sharing)"
    ],
    "a": 1,
    "why": "En un sistema de tiempo real estricto, incumplir un plazo (deadline) constituye un fallo crítico del sistema.",
    "leccion": {
      "concepto": "Los sistemas operativos de tiempo real (RTOS) no buscan solo ser rápidos en promedio, sino ser deterministas y garantizar tiempos máximos de respuesta.",
      "regla": "Hard Real-Time: perder un deadline es catastrófico (aviónica, bolsas de aire). Soft Real-Time: degrada calidad pero no falla (streaming de video).",
      "pasos": "Seguridad crítica con plazos innegociables = Tiempo real estricto."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "b45",
    "area": "base",
    "tema": "Redes de computadoras: Calidad de Servicio (QoS)",
    "q": "Una empresa experimenta cortes en sus llamadas VoIP cada vez que se realizan respaldos masivos en la nube. ¿Qué mecanismo de red permite priorizar los paquetes de voz sobre el tráfico de respaldo?",
    "opts": [
      "Calidad de Servicio (QoS) mediante clasificación y colas de prioridad",
      "Resolución de direcciones mediante ARP",
      "Desactivación del protocolo TCP en el router"
    ],
    "a": 0,
    "why": "QoS clasifica el tráfico (p. ej. con DSCP) y asigna ancho de banda y colas prioritarias a aplicaciones sensibles a la latencia y jitter como VoIP.",
    "leccion": {
      "concepto": "La Calidad de Servicio (QoS) gestiona recursos de red limitados para garantizar baja latencia, bajo jitter y mínima pérdida a flujos críticos como voz y video.",
      "regla": "Priorizar VoIP/video frente a descargas masivas = QoS (Quality of Service).",
      "pasos": "Identifica la necesidad de diferenciar y priorizar tráfico en la red -> QoS."
    },
    "subarea": "2.3 Redes de computadoras"
  },
  {
    "id": "b46",
    "area": "base",
    "tipo": "choice2",
    "tema": "Reactivo de innovación (choice): Protocolos de seguridad en redes",
    "q": "Un arquitecto de redes debe asegurar las comunicaciones entre sucursales y proteger el tráfico web contra intercepción. Seleccione los DOS protocolos diseñados para proporcionar cifrado y seguridad en la comunicación.",
    "opts": [
      "IPsec",
      "ARP",
      "TLS",
      "ICMP",
      "DHCP"
    ],
    "a": 0,
    "correctas": [
      0,
      2
    ],
    "why": "IPsec protege paquetes en la capa de red (base de muchas VPN) y TLS cifra las comunicaciones en la capa de transporte/aplicación (HTTPS); ARP, ICMP y DHCP no cifran tráfico.",
    "leccion": {
      "concepto": "La seguridad en interconexión de redes se implementa en distintas capas: IPsec actúa en capa 3 (Red) y TLS actúa sobre TCP (capa de transporte/aplicación).",
      "regla": "Protocolos de cifrado en red: IPsec (VPN/capa 3) y TLS (HTTPS/capa 4-7).",
      "pasos": "Descarta protocolos auxiliares sin cifrado (ARP, ICMP, DHCP); selecciona IPsec y TLS."
    },
    "subarea": "2.3 Redes de computadoras"
  },
  {
    "id": "b47",
    "area": "base",
    "tipo": "inline_choice",
    "tema": "Reactivo de innovación (inline choice): Subnetting IPv4 con prefijo CIDR",
    "q": "A un laboratorio se le asigna la subred IPv4 192.168.10.0/26. Esta máscara deja {{0}} bits disponibles para la porción de host, lo que permite asignar hasta {{1}} direcciones IP utilizables para equipos.",
    "huecos": [
      {
        "opts": [
          "4",
          "6",
          "8",
          "26"
        ],
        "a": 1
      },
      {
        "opts": [
          "30",
          "62",
          "64",
          "126"
        ],
        "a": 1
      }
    ],
    "opts": [
      "6 y 62"
    ],
    "a": 0,
    "why": "En IPv4 (32 bits), un prefijo /26 deja 32 − 26 = 6 bits de host. El total de direcciones es 2⁶ = 64, pero se reservan la dirección de red y la de broadcast, dejando 64 − 2 = 62 hosts útiles.",
    "leccion": {
      "concepto": "El direccionamiento CIDR determina cuántos hosts caben en una subred a partir de los bits restantes de los 32 totales de IPv4.",
      "regla": "Bits de host h = 32 − prefijo. Hosts utilizables = 2^h − 2.",
      "pasos": "Resta 32 − 26 = 6 bits. Calcula 2⁶ = 64 y resta 2 (red y broadcast) = 62."
    },
    "subarea": "2.3 Redes de computadoras"
  },
  {
    "id": "b48",
    "area": "base",
    "tipo": "order",
    "tema": "Reactivo de innovación (order): Fases secuenciales de un compilador",
    "q": "Ordene secuencialmente las fases por las que pasa un programa fuente dentro de un compilador tradicional hasta generar código objeto.",
    "opts": [
      "Análisis léxico (escaneo de caracteres en tokens)",
      "Análisis sintáctico (construcción del árbol de derivación / AST)",
      "Análisis semántico (comprobación de tipos y ámbitos)",
      "Generación de código intermedio (ej. código de tres direcciones)",
      "Optimización y generación de código objeto"
    ],
    "a": 0,
    "orden_correcto": [
      0,
      1,
      2,
      3,
      4
    ],
    "why": "Un compilador procesa el código fuente en pipeline: léxico -> sintáctico -> semántico -> código intermedio -> optimización y generación de código máquina.",
    "leccion": {
      "concepto": "El front-end comprende léxico, sintáctico y semántico; el middle-end genera/optimiza representación intermedia y el back-end produce el código de la arquitectura destino.",
      "regla": "Flujo canónico: Léxico (tokens) -> Sintáctico (árbol) -> Semántico (tipos) -> Intermedio -> Optimización/Objeto.",
      "pasos": "Recuerda el orden natural de comprensión: primero palabras (tokens), luego gramática (sintaxis), luego significado (semántica) y finalmente traducción."
    },
    "subarea": "2.2 Compiladores"
  },
  {
    "id": "b49",
    "area": "base",
    "tipo": "choice2",
    "tema": "Reactivo de innovación (choice): Paginación y TLB en memoria virtual",
    "q": "Respecto a la gestión de memoria virtual mediante paginación con TLB (Translation Lookaside Buffer), seleccione las DOS afirmaciones correctas.",
    "opts": [
      "La TLB es una caché rápida que almacena traducciones recientes de número de página virtual a marco físico",
      "Un fallo de página ocurre cuando la página solicitada no reside en RAM y debe traerse desde almacenamiento secundario",
      "La paginación sufre de fragmentación externa severa entre marcos de memoria física",
      "Todos los marcos de página de un proceso deben asignarse en direcciones físicas contiguas",
      "La TLB reemplaza completamente la necesidad de tener una tabla de páginas en memoria principal"
    ],
    "a": 0,
    "correctas": [
      0,
      1
    ],
    "why": "La TLB acelera la traducción virtual->física guardando entradas frecuentes y un page fault trae la página desde disco. La paginación elimina la fragmentación externa (solo puede tener fragmentación interna en la última página) y no requiere marcos contiguos.",
    "leccion": {
      "concepto": "La memoria virtual divide procesos en páginas de tamaño fijo y las mapea a marcos físicos arbitrarios usando tablas de páginas aceleradas por la TLB.",
      "regla": "Paginación = sin fragmentación externa, marcos no contiguos. TLB = caché de traducciones. Page fault = página en disco.",
      "pasos": "Descarta fragmentación externa, contigüidad obligatoria y eliminación de la tabla de páginas."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "b50",
    "area": "base",
    "tipo": "inline_choice",
    "tema": "Reactivo de innovación (inline choice): Jerarquía de Chomsky y autómatas",
    "q": "Según la Jerarquía de Chomsky, los lenguajes regulares (Tipo 3) son reconocidos por un {{0}}, mientras que los lenguajes libres de contexto (Tipo 2), base de la sintaxis de los lenguajes de programación, requieren un {{1}}.",
    "huecos": [
      {
        "opts": [
          "Autómata Finito (AFD/AFN)",
          "Autómata de Pila (PDA)",
          "Máquina de Turing",
          "Autómata Linealmente Acotado"
        ],
        "a": 0
      },
      {
        "opts": [
          "Autómata Finito (AFD/AFN)",
          "Autómata de Pila (PDA)",
          "Compuerta combinacional",
          "Registro de desplazamiento"
        ],
        "a": 1
      }
    ],
    "opts": [
      "Autómata Finito (AFD/AFN) y Autómata de Pila (PDA)"
    ],
    "a": 0,
    "why": "Tipo 3 (regulares) <-> Autómata Finito; Tipo 2 (libres de contexto) <-> Autómata de Pila; Tipo 1 <-> Autómata Linealmente Acotado; Tipo 0 <-> Máquina de Turing.",
    "leccion": {
      "concepto": "Cada nivel de la Jerarquía de Chomsky corresponde a un modelo abstracto de cómputo con mayor capacidad de memoria.",
      "regla": "Tipo 3 = AF (sin memoria extra) | Tipo 2 = PDA (con pila) | Tipo 1 = LBA | Tipo 0 = Máquina de Turing (cinta infinita).",
      "pasos": "Asocia regulares con AF (léxico) y libres de contexto con PDA (sintáctico, permite anidar paréntesis)."
    },
    "subarea": "2.2 Compiladores"
  },
  {
    "id": "b51",
    "area": "base",
    "tipo": "order",
    "tema": "Reactivo de innovación (order): Ciclo de instrucción en procesador segmentado",
    "q": "Ordene secuencialmente las etapas clásicas del ciclo de instrucción en un procesador RISC segmentado (pipeline de 5 etapas).",
    "opts": [
      "Búsqueda de instrucción (IF - Fetch desde memoria usando el PC)",
      "Decodificación de instrucción y lectura de registros (ID - Decode)",
      "Ejecución en la ALU o cálculo de dirección efectiva (EX - Execute)",
      "Acceso a memoria de datos para carga o almacenamiento (MEM)",
      "Escritura del resultado de vuelta al banco de registros (WB - Write-Back)"
    ],
    "a": 0,
    "orden_correcto": [
      0,
      1,
      2,
      3,
      4
    ],
    "why": "El pipeline clásico RISC sigue exactamente el orden IF -> ID -> EX -> MEM -> WB.",
    "leccion": {
      "concepto": "El pipelining divide el ciclo de instrucción en etapas independientes para ejecutar varias instrucciones solapadas y aumentar el rendimiento (throughput).",
      "regla": "Mnemotecnia clásica de arquitectura: IF -> ID -> EX -> MEM -> WB.",
      "pasos": "Primero se trae la instrucción, se decodifica, se opera en ALU, se accede a RAM si aplica y al final se escribe en el registro."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "b52",
    "area": "base",
    "tipo": "choice2",
    "tema": "Reactivo de innovación (choice): Hilos (Threads) vs Procesos",
    "q": "Un servidor concurrente evalúa usar múltiples hilos dentro de un mismo proceso en lugar de múltiples procesos independientes. Seleccione las DOS características verdaderas sobre los hilos del mismo proceso.",
    "opts": [
      "Comparten el mismo espacio de direcciones (código, datos globales y heap)",
      "El cambio de contexto entre hilos suele ser más ligero que entre procesos independientes",
      "Cada hilo tiene su propia tabla de páginas completamente aislada por hardware",
      "Un hilo nunca necesita sincronización al escribir en variables globales",
      "Todos los hilos comparten exactamente la misma pila de ejecución (stack) y registros del CPU"
    ],
    "a": 0,
    "correctas": [
      0,
      1
    ],
    "why": "Los hilos de un proceso comparten código, datos y heap (lo que hace más rápido el cambio de contexto porque no se cambia el espacio de direcciones), pero cada hilo conserva su propia pila (stack), contador de programa y registros.",
    "leccion": {
      "concepto": "Un hilo es la unidad básica de utilización de CPU dentro de un proceso: comparte memoria con sus hermanos, pero mantiene su propio flujo de ejecución.",
      "regla": "Compartido por hilos: código, heap, archivos abiertos. Privado por hilo: stack, registros y PC.",
      "pasos": "Elige espacio de direcciones compartido y cambio de contexto ligero; descarta pila compartida y ausencia de sincronización."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "b53",
    "area": "base",
    "grupo_id": "caso_base_so",
    "tema": "Multirreactivo (Software de base): Tiempo de espera en planificación SJF",
    "texto": "CASO DE ESTUDIO (Planificación de CPU): Tres procesos llegan a un sistema monoprocesador con los siguientes datos: P1 (llegada t=0, ráfaga=6 ms), P2 (llegada t=1, ráfaga=2 ms) y P3 (llegada t=2, ráfaga=4 ms).",
    "q": "Si el sistema utiliza planificación SJF (Shortest Job First) NO apropiativa, ¿cuál es el tiempo promedio de espera de los tres procesos?",
    "opts": [
      "3.0 ms",
      "3.67 ms",
      "4.33 ms"
    ],
    "a": 1,
    "why": "En t=0 solo está P1, que corre de 0 a 6 (espera=0). En t=6 ya llegaron P2 (ráfaga 2) y P3 (ráfaga 4); SJF elige P2 de 6 a 8 (espera=6−1=5) y luego P3 de 8 a 12 (espera=8−2=6). Promedio = (0 + 5 + 6) / 3 = 11 / 3 = 3.67 ms.",
    "leccion": {
      "concepto": "En SJF no apropiativo, el proceso que inicia en CPU no es desalojado hasta terminar su ráfaga; al quedar libre la CPU se elige el proceso disponible más corto.",
      "regla": "Tiempo de espera = tiempo de inicio − tiempo de llegada. No desalojes a P1 si el algoritmo es NO apropiativo.",
      "pasos": "P1: [0..6] espera 0. En t=6 elige el más corto (P2): [6..8] espera 6−1=5. Luego P3: [8..12] espera 8−2=6. Promedio: 11/3 = 3.67 ms."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "b54",
    "area": "base",
    "grupo_id": "caso_base_so",
    "tema": "Multirreactivo (Software de base): Orden de finalización con Round Robin",
    "texto": "CASO DE ESTUDIO (Planificación de CPU): Tres procesos llegan a un sistema monoprocesador con los siguientes datos: P1 (llegada t=0, ráfaga=6 ms), P2 (llegada t=1, ráfaga=2 ms) y P3 (llegada t=2, ráfaga=4 ms).",
    "q": "Si el mismo sistema cambia a planificación Round Robin con un cuanto (quantum) de 2 ms, ¿qué proceso termina primero su ejecución?",
    "opts": [
      "P1",
      "P2",
      "P3"
    ],
    "a": 1,
    "why": "P1 corre [0..2] (le quedan 4 ms). Mientras corría P1 llegaron P2 (t=1) y P3 (t=2). En t=2 entra P2 y corre [2..4], completando sus 2 ms totales y terminando primero.",
    "leccion": {
      "concepto": "Round Robin asigna turnos circulares de longitud fija (quantum) usando una cola FIFO de procesos listos.",
      "regla": "Traza la cola FIFO por intervalos del quantum: al terminar su turno, un proceso incompleto pasa al final de la cola.",
      "pasos": "t=0..2 ejecuta P1 (resta 4); t=2..4 ejecuta P2 (ráfaga 2 -> termina en t=4 antes que P3 y P1)."
    },
    "subarea": "2.1 Arquitectura y sistemas operativos"
  },
  {
    "id": "c01",
    "area": "aplicacion",
    "tema": "Modelo Entidad-Relación: Entidad Débil",
    "q": "En el modelo entidad-relación, una entidad débil se caracteriza porque:",
    "opts": [
      "No puede existir sin la entidad de la que depende y hereda su clave",
      "No tiene atributos propios",
      "Solo puede tener relaciones de uno a uno"
    ],
    "a": 0,
    "why": "Su identificación depende de la entidad fuerte mediante una relación identificadora.",
    "leccion": {
      "concepto": "Una entidad débil no tiene sentido por sí sola. Por ejemplo, \"Dependientes/Hijos\" de un \"Empleado\": si despiden al empleado, sus dependientes desaparecen del sistema, y para identificar al dependiente necesitas la clave del empleado.",
      "regla": "Entidad débil: depende de existencia y de identificación de una entidad fuerte. Se representa con rectángulo doble.",
      "pasos": "Busca: \"no puede existir sin la entidad fuerte y necesita su clave para identificarse\"."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c02",
    "area": "aplicacion",
    "tema": "Normalización de bases de datos: Tercera Forma Normal (3FN)",
    "q": "La tercera forma normal (3FN) exige eliminar:",
    "opts": [
      "Los atributos multivaluados",
      "Las dependencias parciales de la clave",
      "Las dependencias transitivas entre atributos no clave"
    ],
    "a": 2,
    "why": "La 2FN elimina dependencias parciales; la 3FN elimina las transitivas.",
    "leccion": {
      "concepto": "Una dependencia transitiva ocurre cuando un campo no clave determina a otro campo no clave (ej. en Empleados: CódigoDepartamento -> NombreDepartamento). Para llegar a 3FN, esa relación se saca a una tabla aparte.",
      "regla": "1FN: atributos atómicos (sin listas). 2FN: sin dependencias parciales de la clave compuesta. 3FN: sin dependencias transitivas.",
      "pasos": "Asocia directamente: 3FN = eliminar dependencias transitivas."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c03",
    "area": "aplicacion",
    "tema": "Lenguaje SQL: Recuperación de datos",
    "q": "¿Qué instrucción de SQL se utiliza para recuperar registros de una tabla?",
    "opts": [
      "SELECT",
      "UPDATE",
      "DELETE"
    ],
    "a": 0,
    "why": "SELECT consulta; UPDATE modifica y DELETE elimina registros.",
    "leccion": {
      "concepto": "SQL divide sus comandos en DDL (definición: CREATE, ALTER) y DML (manipulación de datos). SELECT es la sentencia para consultar y proyectar datos guardados.",
      "regla": "SELECT = leer/recuperar. INSERT = agregar nuevo. UPDATE = modificar existente. DELETE = borrar.",
      "pasos": "Recuperar/consultar datos = SELECT."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c04",
    "area": "aplicacion",
    "tema": "Propiedades ACID: Atomicidad",
    "q": "En las propiedades ACID, la atomicidad garantiza que una transacción:",
    "opts": [
      "Se aplica por completo o no se aplica en absoluto",
      "Se ejecuta en el menor tiempo posible",
      "Solo puede leer datos confirmados"
    ],
    "a": 0,
    "why": "Atomicidad significa todo o nada; el aislamiento se refiere a la visibilidad entre transacciones.",
    "leccion": {
      "concepto": "Imagina una transferencia bancaria: 1) restar $500 de tu cuenta, 2) sumar $500 a la cuenta de tu amigo. Si el sistema falla en el paso 2, la atomicidad hace rollback total: o se hacen ambos pasos o ninguno.",
      "regla": "ACID: A = Atomicidad (todo o nada). C = Consistencia (respeta reglas de integridad). I = Aislamiento (no interferencia). D = Durabilidad (persiste tras caídas).",
      "pasos": "Atomicidad = principio del \"todo o nada\" (commit o rollback total)."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c05",
    "area": "aplicacion",
    "tema": "Bases de datos: Disparadores (Triggers)",
    "q": "Un disparador (trigger) en una base de datos es:",
    "opts": [
      "Un procedimiento que se ejecuta automáticamente al ocurrir un evento sobre una tabla",
      "Una vista materializada que se actualiza cada hora",
      "Un índice que acelera las búsquedas por rango"
    ],
    "a": 0,
    "why": "Los triggers se disparan ante INSERT, UPDATE o DELETE y ejecutan lógica definida por el usuario.",
    "leccion": {
      "concepto": "Un trigger es una trampa automática programada en la base de datos: \"cada vez que alguien inserte una venta, descuenta automáticamente el inventario\". Nadie tiene que llamarlo; el motor lo dispara solo.",
      "regla": "Trigger = código que se ejecuta de forma automática ante eventos INSERT, UPDATE o DELETE en una tabla.",
      "pasos": "Palabras clave: \"ejecución automática\", \"evento de modificación\"."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c06",
    "area": "aplicacion",
    "tema": "Bases de datos: Procedimientos almacenados",
    "q": "Una ventaja de los procedimientos almacenados es que:",
    "opts": [
      "Se ejecutan en el servidor y reducen el tráfico hacia el cliente",
      "Sustituyen por completo a los respaldos de la base",
      "Evitan la necesidad de normalizar el esquema"
    ],
    "a": 0,
    "why": "Al residir en el servidor, la lógica viaja una sola vez y no se envía en cada ejecución.",
    "leccion": {
      "concepto": "Un procedimiento almacenado (Stored Procedure) es una rutina de código SQL compilada y guardada directamente dentro del motor de base de datos. En vez de mandar 20 consultas complejas por la red, mandas una sola llamada.",
      "regla": "Ventajas: reducción del tráfico de red, ejecución precompilada más rápida y centralización de la seguridad.",
      "pasos": "La lógica reside y corre en el servidor de base de datos, evitando ida y vuelta innecesaria de datos."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c07",
    "area": "aplicacion",
    "tema": "Almacenes de datos: Data Warehouse vs BD Transaccional",
    "q": "Un data warehouse se distingue de una base transaccional porque está orientado a:",
    "opts": [
      "El análisis histórico y la toma de decisiones",
      "El registro de operaciones diarias en tiempo real",
      "La validación de integridad referencial"
    ],
    "a": 0,
    "why": "El almacén de datos integra y conserva historia para consultas analíticas, no para transacciones.",
    "leccion": {
      "concepto": "Una base OLTP (transaccional) atiende la caja del supermercado cobrando rápido productos. Un Data Warehouse (OLAP) junta las ventas de los últimos 10 años de todas las sucursales para que los directores decidan qué promociones lanzar.",
      "regla": "OLTP (transaccional) = operaciones del día a día, alta concurrencia de escrituras. OLAP / Data Warehouse = análisis histórico, toma de decisiones, lectura masiva.",
      "pasos": "Data Warehouse = datos históricos consolidados para inteligencia de negocios y toma de decisiones."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c08",
    "area": "aplicacion",
    "tema": "Modelado de software: Diagramas de Casos de Uso en UML",
    "q": "En UML, los diagramas de casos de uso sirven principalmente para:",
    "opts": [
      "Modelar los requisitos funcionales desde la perspectiva de los actores",
      "Detallar la estructura de las tablas de la base",
      "Medir el rendimiento del sistema en producción"
    ],
    "a": 0,
    "why": "Muestran qué hace el sistema y quién lo usa, sin entrar en la implementación.",
    "leccion": {
      "concepto": "Un caso de uso dibuja al usuario (actor en forma de muñeco de palitos) y las acciones que puede realizar en el sistema (óvalos, ej. \"Consultar saldo\", \"Transferir dinero\"). No le importa el código ni la base de datos.",
      "regla": "Diagrama de Casos de Uso = captura requisitos funcionales y fronteras del sistema desde el punto de vista del usuario/actor.",
      "pasos": "¿Qué hace el sistema y quién interactúa con él? = Caso de uso."
    },
    "subarea": "3.1 Ingeniería de software"
  },
  {
    "id": "c09",
    "area": "aplicacion",
    "tema": "Programación Orientada a Objetos: Polimorfismo",
    "q": "La capacidad de que un mismo mensaje produzca comportamientos distintos según el objeto que lo recibe se denomina:",
    "opts": [
      "Herencia",
      "Polimorfismo",
      "Encapsulamiento"
    ],
    "a": 1,
    "why": "El polimorfismo permite tratar objetos distintos de forma uniforme con respuestas propias.",
    "leccion": {
      "concepto": "Si envías la orden \"hablar()\" a un Perro, ladra; si se la envías a un Gato, maúlla. Es la misma llamada al método, pero cada clase derivada responde con su propio comportamiento.",
      "regla": "Polimorfismo (\"muchas formas\"): un mismo método se comporta de manera distinta según el tipo concreto del objeto que lo ejecuta.",
      "pasos": "Mismo mensaje, diferente comportamiento = Polimorfismo."
    },
    "subarea": "3.2 Lenguajes de programación"
  },
  {
    "id": "c10",
    "area": "aplicacion",
    "tema": "Paradigmas de programación: Paradigma Funcional",
    "q": "Una característica central del paradigma funcional es:",
    "opts": [
      "El uso de funciones puras sin efectos secundarios",
      "La modificación del estado global en cada paso",
      "La jerarquía de clases como unidad de diseño"
    ],
    "a": 0,
    "why": "La programación funcional privilegia funciones sin estado mutable y composición de funciones.",
    "leccion": {
      "concepto": "En programación funcional, las funciones son como las de matemáticas: f(x) siempre devuelve el mismo resultado para el mismo x y no altera variables externas (no tiene efectos secundarios ni estado mutable).",
      "regla": "Pilares de la programación funcional: funciones puras, inmutabilidad de datos y funciones de orden superior (reciben o devuelven funciones).",
      "pasos": "Busca: \"funciones puras\", \"inmutabilidad\", \"ausencia de efectos secundarios\"."
    },
    "subarea": "3.2 Lenguajes de programación"
  },
  {
    "id": "c11",
    "area": "aplicacion",
    "tema": "Seguridad de la información: Cifrado Simétrico",
    "q": "El cifrado que utiliza una misma llave para cifrar y descifrar se llama:",
    "opts": [
      "Simétrico",
      "Asimétrico",
      "De un solo sentido"
    ],
    "a": 0,
    "why": "Simétrico comparte una llave secreta; el asimétrico usa un par de llaves pública y privada.",
    "leccion": {
      "concepto": "El cifrado simétrico es como un candado con una sola llave física: la misma llave que usas para cerrar el candado (cifrar) es la que se necesita para abrirlo (descifrar).",
      "regla": "Simétrico (AES, DES) = 1 llave secreta compartida (muy rápido). Asimétrico (RSA, ECC) = par de llaves (llave pública para cifrar, llave privada para descifrar).",
      "pasos": "Misma llave para ambas operaciones = Simétrico."
    },
    "subarea": "3.4 Seguridad informática"
  },
  {
    "id": "c12",
    "area": "aplicacion",
    "tema": "Pruebas de software: Pruebas unitarias",
    "q": "Una prueba unitaria verifica:",
    "opts": [
      "El comportamiento de un componente aislado del sistema",
      "La aceptación del sistema por parte del usuario final",
      "La integración de todos los módulos entre sí"
    ],
    "a": 0,
    "why": "La prueba unitaria aísla la unidad más pequeña verificable, normalmente una función o clase.",
    "leccion": {
      "concepto": "Una prueba unitaria prueba una sola tuerca o tornillo de la máquina en aislamiento total (ej. una sola función que calcula impuestos). Si falla, sabes exactamente en qué línea de código está el error.",
      "regla": "Pirámide de pruebas: 1) Pruebas unitarias (componentes aislados), 2) Pruebas de integración (interacción entre módulos), 3) Pruebas de sistema / aceptación (end-to-end con el usuario).",
      "pasos": "\"Componente o unidad más pequeña en aislamiento\" = Prueba Unitaria."
    },
    "subarea": "3.1 Ingeniería de software"
  },
  {
    "id": "c13",
    "area": "aplicacion",
    "tema": "Normalización de bases de datos: Primera Forma Normal (1FN)",
    "q": "Para que una tabla relacional cumpla con la Primera Forma Normal (1FN), se exige que:",
    "opts": [
      "Todos los atributos contengan valores atómicos e indivisibles, sin grupos repetitivos ni arreglos",
      "Cada columna no clave dependa funcionalmente de toda la clave primaria",
      "Se hayan eliminado todas las dependencias transitivas entre columnas"
    ],
    "a": 0,
    "why": "1FN prohíbe celdas que almacenen listas de valores (ej. varios teléfonos en un solo campo) o columnas repetidas (tel1, tel2).",
    "leccion": {
      "concepto": "La Primera Forma Normal prohíbe meter listas o arreglos dentro de una celda. Si un cliente tiene 3 teléfonos, no puedes poner \"555-1, 555-2\" en el mismo campo; cada celda debe tener un único valor indivisible (atómico).",
      "regla": "1FN = Atomicidad estricta de atributos + no grupos repetitivos.",
      "pasos": "Valores atómicos = 1FN."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c14",
    "area": "aplicacion",
    "tema": "Normalización de bases de datos: Segunda Forma Normal (2FN)",
    "q": "Una tabla en 1FN pasa a Segunda Forma Normal (2FN) cuando se elimina:",
    "opts": [
      "Las dependencias parciales de atributos no primos respecto de cualquier clave candidata",
      "Las columnas con valores nulos en más de la mitad de las filas",
      "Las claves foráneas que apuntan a otras tablas"
    ],
    "a": 0,
    "why": "Un atributo no primo no pertenece a ninguna clave candidata. La 2FN exige que dependa de cada clave candidata completa.",
    "leccion": {
      "concepto": "En una matrícula con clave (estudiante, curso), el nombre del estudiante depende solo de estudiante. Esa dependencia parcial infringe la 2FN.",
      "regla": "Para cada clave candidata compuesta, comprueba si un subconjunto propio determina un atributo no primo.",
      "pasos": "Eliminar dependencias parciales de la clave = 2FN."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c15",
    "area": "aplicacion",
    "tema": "Normalización avanzada: Forma Normal de Boyce-Codd (BCNF)",
    "q": "La Forma Normal de Boyce-Codd (BCNF) impone una regla más estricta que la 3FN exigiendo que:",
    "opts": [
      "Para toda dependencia funcional no trivial X -> Y, X debe ser una superclave",
      "No existan claves primarias compuestas por más de un atributo",
      "Todas las tablas tengan como máximo tres relaciones foráneas"
    ],
    "a": 0,
    "why": "BCNF elimina anomalías remanentes de la 3FN asegurando que en toda dependencia funcional no trivial (X -> Y), el determinante X sea una superclave.",
    "leccion": {
      "concepto": "BCNF es una versión más rigurosa de la 3FN. Dice: \"si una columna o grupo de columnas X decide el valor de Y (sin ser trivial), entonces X tiene que ser obligatoriamente una superclave (capaz de identificar de forma única toda la fila)\".",
      "regla": "Regla de oro BCNF: En toda dependencia funcional no trivial X -> Y, el determinante X DEBE ser superclave.",
      "pasos": "Si preguntan qué exige BCNF: \"todo determinante X debe ser superclave\"."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c16",
    "area": "aplicacion",
    "tema": "Álgebra relacional: Proyección (π) vs Selección (σ)",
    "q": "En álgebra relacional, el operador Proyección (π) se utiliza para:",
    "opts": [
      "Elegir un subconjunto de columnas (atributos) y eliminar tuplas duplicadas resultantes",
      "Filtrar las filas que satisfacen una condición booleana específica",
      "Combinar todas las filas de dos tablas mediante su producto cartesiano"
    ],
    "a": 0,
    "why": "Proyección (π) es un filtro vertical de columnas; Selección (σ) es un filtro horizontal de filas.",
    "leccion": {
      "concepto": "Imagina una tabla de Excel: la Selección (σ) corta rebanadas horizontales (filas que cumplen una condición, como WHERE edad > 18). La Proyección (π) corta rebanadas verticales (solo las columnas que te interesan, como nombre y correo).",
      "regla": "Proyección (π) = Columnas (vertical). Selección (σ) = Filas (horizontal).",
      "pasos": "Elegir columnas = Proyección (π)."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c17",
    "area": "aplicacion",
    "tema": "SQL: INNER JOIN vs LEFT JOIN",
    "q": "¿Cuál es el resultado de ejecutar una consulta con LEFT JOIN entre las tablas Clientes y Pedidos?",
    "opts": [
      "Devuelve todos los clientes, mostrando sus pedidos si existen o valores NULL si el cliente no tiene pedidos",
      "Devuelve únicamente los clientes que tienen al menos un pedido registrado",
      "Devuelve todos los pedidos descartando los clientes que no han comprado"
    ],
    "a": 0,
    "why": "LEFT JOIN conserva todas las filas de la tabla izquierda y rellena con NULL las columnas de la tabla derecha cuando no hay coincidencia.",
    "leccion": {
      "concepto": "En un INNER JOIN solo salen los clientes que tienen pedidos (intersección). En un LEFT JOIN salen ABSOLUTAMENTE TODOS los clientes de la izquierda, y si alguno nunca ha comprado, sus campos de pedido salen con NULL.",
      "regla": "LEFT JOIN = Todas las filas de la tabla izquierda aseguradas + coincidencias de la derecha (NULL si no hay).",
      "pasos": "Si necesitas una lista con TODOS los registros de la primera tabla aunque no tengan datos relacionados: LEFT JOIN."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c18",
    "area": "aplicacion",
    "tema": "SQL: Cláusula HAVING vs WHERE",
    "q": "En una consulta SQL que utiliza agregaciones, la cláusula HAVING se diferencia de WHERE en que:",
    "opts": [
      "HAVING filtra grupos de filas generados por GROUP BY basándose en funciones agregadas",
      "WHERE solo puede aplicarse sobre columnas que contengan texto",
      "HAVING se ejecuta antes de que se lean las filas de la tabla"
    ],
    "a": 0,
    "why": "WHERE filtra filas individuales antes de agrupar; HAVING filtra los grupos resultantes (ej. HAVING COUNT(*) > 5).",
    "leccion": {
      "concepto": "WHERE filtra fila por fila antes de armar grupos (ej. \"solo ventas de 2026\"). Luego GROUP BY agrupa esas ventas por vendedor. Finalmente HAVING filtra sobre los totales agrupados (ej. \"solo vendedores cuyo SUM(total) > 10,000\").",
      "regla": "WHERE = condición sobre filas individuales (no admite agregaciones como COUNT o SUM). HAVING = condición sobre grupos tras GROUP BY.",
      "pasos": "Filtrar resultados de funciones agregadas (COUNT, SUM, AVG) = HAVING."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c19",
    "area": "aplicacion",
    "tema": "Optimización de bases de datos: Índices B-Tree vs Hash",
    "q": "En un motor de base de datos relacional, ¿por qué los índices de tipo B-Tree son más utilizados que los índices Hash?",
    "opts": [
      "Porque soportan eficientemente consultas por rangos (ej. BETWEEN, >, <) y ordenamiento, además de búsquedas por igualdad",
      "Porque consumen cero espacio en disco y no requieren mantenimiento al insertar",
      "Porque permiten almacenar datos no relacionales sin definir tipos de datos"
    ],
    "a": 0,
    "why": "Los índices B-Tree (implementados habitualmente como árboles B+) mantienen las claves ordenadas en sus hojas enlazadas; los índices Hash solo admiten comparaciones de igualdad exacta (=).",
    "leccion": {
      "concepto": "Un índice Hash es súper rápido O(1) para buscar id = 45, pero es inútil para buscar precios entre $100 y $500. Los índices B-Tree en motores SQL (implementados como árboles B+) mantienen las claves ordenadas en hojas enlazadas, resolviendo búsquedas en O(log n) y rangos en O(log n + k).",
      "regla": "B-Tree / B+-Tree = búsquedas exactas en O(log n) y por rangos (<, >, BETWEEN) en O(log n + k). Hash = solo igualdad (=) en O(1).",
      "pasos": "La versatilidad para soportar rangos hace que B-Tree sea el índice por defecto en motores SQL."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c20",
    "area": "aplicacion",
    "tema": "Transacciones: Niveles de aislamiento ACID y Lectura Fantasma",
    "q": "¿Qué nivel de aislamiento del estándar SQL garantiza que una transacción no observe lecturas fantasma?",
    "opts": [
      "Serializable",
      "Read Committed",
      "Read Uncommitted"
    ],
    "a": 0,
    "why": "En una ejecución serializable, repetir una consulta dentro de la transacción no revela filas nuevas debidas a operaciones concurrentes. El motor puede usar bloqueo o detectar conflictos entre versiones.",
    "leccion": {
      "concepto": "Una lectura fantasma ocurre cuando ejecutas dos veces \"contar usuarios de México\" y en la segunda salen 11 en vez de 10 porque otra transacción insertó un nuevo registro en medio.",
      "regla": "Niveles de aislamiento: Read Uncommitted -> Read Committed (evita lecturas sucias) -> Repeatable Read (evita lecturas no repetibles) -> Serializable (evita lecturas fantasma).",
      "pasos": "Distingue la garantía del estándar de la técnica que emplea el motor para proporcionarla."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c21",
    "area": "aplicacion",
    "tema": "Bases de datos NoSQL: Clasificación y casos de uso",
    "q": "¿Qué base de datos NoSQL es la más adecuada para almacenar sesiones de usuario de alta velocidad en memoria?",
    "opts": [
      "Redis (base de datos Clave-Valor en memoria)",
      "Neo4j (base de datos basada en Grafos)",
      "MongoDB (base de datos orientada a Documentos persistentes)"
    ],
    "a": 0,
    "why": "Redis mantiene los pares clave-valor en memoria RAM ofreciendo tiempos de respuesta en submilisegundos.",
    "leccion": {
      "concepto": "NoSQL tiene 4 familias: 1) Clave-Valor (Redis: caché en RAM ultrarrápida), 2) Documental (MongoDB: JSON flexibles), 3) Grafos (Neo4j: redes sociales y relaciones complejas), 4) Columnar (Cassandra: Big Data masivo).",
      "regla": "Sesiones de usuario y caché volátil de alto rendimiento = Clave-Valor en memoria (Redis).",
      "pasos": "Asocia: \"sesiones en memoria a máxima velocidad\" = Redis / Clave-Valor."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c22",
    "area": "aplicacion",
    "tema": "Data Warehouse: Esquema en Estrella vs Copo de Nieve",
    "q": "En el diseño de un Data Warehouse, el Esquema en Estrella se diferencia del Esquema en Copo de Nieve porque:",
    "opts": [
      "Sus tablas de dimensiones están completamente desnormalizadas, reduciendo la cantidad de JOINs en las consultas analíticas",
      "Normaliza las dimensiones en subdimensiones para ahorrar almacenamiento en disco",
      "No utiliza una tabla central de hechos para registrar métricas numéricas"
    ],
    "a": 0,
    "why": "El esquema en estrella prioriza el rendimiento analítico y la simplicidad de consulta sobre la normalización.",
    "leccion": {
      "concepto": "En el Esquema en Estrella hay una tabla de hechos central (ventas) rodeada de dimensiones simples (tiempo, cliente, tienda) desnormalizadas (con datos repetidos pero consultas súper rápidas). El Copo de Nieve normaliza esas dimensiones complicando las uniones.",
      "regla": "Estrella = dimensiones DESNORMALIZADAS (menos JOINs, más veloz). Copo de nieve = dimensiones NORMALIZADAS (ahorra espacio pero más JOINs).",
      "pasos": "Estrella = Desnormalizado y optimizado para lecturas rápidas."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c23",
    "area": "aplicacion",
    "tema": "Metodologías de desarrollo: Cascada vs Ágiles",
    "q": "Una limitación crítica del modelo de desarrollo en Cascada tradicional frente a Scrum es que:",
    "opts": [
      "No entrega software funcional hasta etapas muy tardías y es muy rígido ante cambios en los requisitos",
      "No permite documentar la arquitectura del sistema durante el diseño",
      "Requiere reuniones diarias obligatorias de quince minutos"
    ],
    "a": 0,
    "why": "El modelo en cascada es secuencial; si los requisitos cambiaron durante los meses de desarrollo, el producto final resulta obsoleto.",
    "leccion": {
      "concepto": "En Cascada avanzas en fila india: Requisitos -> Diseño -> Código -> Pruebas -> Despliegue. Si en las pruebas descubres que el cliente quería otra cosa, rehacer todo cuesta una fortuna. Las metodologías ágiles entregan valor cada 2 semanas y se adaptan al cambio.",
      "regla": "Cascada = lineal, predictivo, rígido, entrega tardía. Ágiles (Scrum) = iterativo, incremental, adaptable, entregas continuas.",
      "pasos": "Defecto clásico de Cascada: poca tolerancia al cambio y entrega tardía del producto funcional."
    },
    "subarea": "3.1 Ingeniería de software"
  },
  {
    "id": "c24",
    "area": "aplicacion",
    "tema": "Marco Scrum: Roles y responsabilidades",
    "q": "En un equipo Scrum, la responsabilidad principal del Product Owner es:",
    "opts": [
      "Maximizar el valor del producto y gestionar las prioridades del Product Backlog",
      "Asignar las tareas diarias a los desarrolladores y medir sus horas",
      "Resolver conflictos técnicos de bajo nivel y administrar la base de datos"
    ],
    "a": 0,
    "why": "El Product Owner responde por el valor del producto y el orden del Product Backlog. Puede delegar trabajo de gestión y conserva la responsabilidad por el resultado.",
    "leccion": {
      "concepto": "El Product Owner (PO) es el dueño de la visión: habla con los clientes, decide qué funciones aportan más dinero o valor y ordena el Product Backlog. No da órdenes de programación; dice \"QUÉ\" hacer, no \"CÓMO\".",
      "regla": "Product Owner = maximizar valor del producto y priorizar el Product Backlog. Scrum Master = facilitar el marco y remover impedimentos. Developers = construir el incremento con calidad.",
      "pasos": "Priorizar el Backlog y representar el negocio = Product Owner."
    },
    "subarea": "3.1 Ingeniería de software"
  },
  {
    "id": "c25",
    "area": "aplicacion",
    "tema": "Modelado UML: Relación de Agregación vs Composición",
    "q": "En un diagrama de clases UML, la relación de Composición (rombo negro) se distingue de la Agregación (rombo blanco) porque:",
    "opts": [
      "La parte tiene un ciclo de vida dependiente del todo: si el contenedor se destruye, las partes también se destruyen",
      "Las partes pueden sobrevivir de forma independiente si el objeto contenedor desaparece",
      "Representa una relación de herencia pura entre una clase base y su derivada"
    ],
    "a": 0,
    "why": "Composición es pertenencia fuerte (ej. Casa y Habitaciones); Agregación es pertenencia débil (ej. Universidad y Profesores).",
    "leccion": {
      "concepto": "Composición (rombo relleno negro) = pertenencia vital fuerte: un \"Coche\" y su \"Carrocería\": si destruyes el coche, la carrocería como coche desaparece. Agregación (rombo hueco blanco) = pertenencia débil: una \"Empresa\" y sus \"Empleados\": si la empresa quiebra, los empleados siguen vivos.",
      "regla": "Composición (rombo negro) = ciclo de vida dependiente y exclusivo. Agregación (rombo blanco) = ciclo de vida independiente.",
      "pasos": "Si la muerte del padre destruye a los hijos = Composición."
    },
    "subarea": "3.1 Ingeniería de software"
  },
  {
    "id": "c26",
    "area": "aplicacion",
    "tema": "Modelado UML: Diagramas de Secuencia",
    "q": "Un Diagrama de Secuencia en UML se utiliza principalmente para:",
    "opts": [
      "Modelar la interacción temporal y el intercambio cronológico de mensajes entre objetos",
      "Describir los estados por los que atraviesa un objeto durante su ciclo de vida",
      "Mostrar la distribución física de nodos de hardware y servidores en una red"
    ],
    "a": 0,
    "why": "Muestra líneas de vida verticales y flechas de mensajes horizontales ordenados de arriba hacia abajo en el tiempo.",
    "leccion": {
      "concepto": "El diagrama de secuencia muestra cómo dialogan los objetos paso a paso a lo largo del tiempo. Arriba están los objetos con líneas de vida punteadas verticales, y se mandan mensajes con flechas horizontales que se leen de arriba a abajo.",
      "regla": "Diagrama de Secuencia = interacción dinámica, mensajes entre objetos y orden temporal cronológico.",
      "pasos": "Mensajes en el tiempo = Diagrama de Secuencia. Estados y transiciones = Diagrama de Estados."
    },
    "subarea": "3.1 Ingeniería de software"
  },
  {
    "id": "c27",
    "area": "aplicacion",
    "tema": "Patrones de diseño GoF: Patrón Singleton",
    "q": "El patrón de diseño creacional Singleton tiene como propósito fundamental:",
    "opts": [
      "Garantizar que una clase tenga una única instancia y proveer un punto de acceso global a ella",
      "Crear familias de objetos relacionados sin especificar sus clases concretas",
      "Añadir responsabilidades a un objeto de forma dinámica sin modificar su clase base"
    ],
    "a": 0,
    "why": "Se usa comúnmente en gestores de conexiones a bases de datos o configuraciones globales compartidas.",
    "leccion": {
      "concepto": "Imagina un registro civil o una conexión a la base de datos: no quieres que cada parte del código cree una conexión nueva desordenada; quieres una sola instancia central compartida para todos.",
      "regla": "Singleton: constructor privado + método estático getInstance() + única instancia global en memoria.",
      "pasos": "Una sola instancia en toda la aplicación = Singleton."
    },
    "subarea": "3.1 Ingeniería de software"
  },
  {
    "id": "c28",
    "area": "aplicacion",
    "tema": "Patrones de diseño GoF: Patrón Observer",
    "q": "El patrón de diseño Observer (Observador) se utiliza para:",
    "opts": [
      "Definir una dependencia uno-a-muchos donde el cambio de estado de un sujeto notifica automáticamente a sus observadores",
      "Separar la construcción de un objeto complejo de su representación final",
      "Convertir la interfaz de una clase en otra interfaz que el cliente espera"
    ],
    "a": 0,
    "why": "Es el fundamento del modelo Publish/Subscribe y de las interfaces de usuario dirigidas por eventos.",
    "leccion": {
      "concepto": "Como un canal de YouTube: el canal es el \"Sujeto\" y los usuarios son los \"Observadores\". Cuando el canal sube un video nuevo (cambio de estado), automáticamente manda una notificación a todos los suscriptores.",
      "regla": "Observer = desacoplamiento evento-suscriptor (1 a muchos). Cuando el sujeto cambia, todos los observadores registrados se enteran y actualizan.",
      "pasos": "Notificación automática de 1 a muchos = Observer."
    },
    "subarea": "3.1 Ingeniería de software"
  },
  {
    "id": "c29",
    "area": "aplicacion",
    "tema": "Principios SOLID: Principio de Responsabilidad Única (SRP)",
    "q": "El Principio de Responsabilidad Única (Single Responsibility Principle) establece que:",
    "opts": [
      "Una clase debe tener una sola razón para cambiar, ocupándose de una única responsabilidad",
      "Un método no debe aceptar más de un parámetro en su firma de llamada",
      "Todo el código de la capa de datos debe residir en una sola función central"
    ],
    "a": 0,
    "why": "Evita clases monolíticas \"dios\" que mezclan lógica de negocio, acceso a datos y presentación gráfica.",
    "leccion": {
      "concepto": "Una clase no debe ser una navaja suiza que cocine, lave y maneje. Si una clase procesa facturas y también genera el PDF y también envía el correo, tiene 3 motivos para cambiar. Cada responsabilidad debe ser una clase separada.",
      "regla": "SRP: \"Una clase debe tener una y solo una razón para cambiar\". Facilita el mantenimiento y los tests unitarios.",
      "pasos": "Una sola razón para cambiar = Responsabilidad Única (SRP)."
    },
    "subarea": "3.1 Ingeniería de software"
  },
  {
    "id": "c30",
    "area": "aplicacion",
    "tema": "Programación Orientada a Objetos: Modificadores de acceso",
    "q": "En lenguajes orientados a objetos, un atributo declarado como protected es accesible por:",
    "opts": [
      "La propia clase que lo define y todas sus clases derivadas (subclases heredadas)",
      "Únicamente el código que reside dentro de la misma función creadora",
      "Cualquier clase externa de cualquier paquete sin restricciones"
    ],
    "a": 0,
    "why": "Permite la reutilización en la jerarquía de herencia manteniendo el encapsulamiento frente al exterior público.",
    "leccion": {
      "concepto": "Modificadores de visibilidad: 1) private: secreto familiar íntimo, solo la propia clase lo ve. 2) protected: secreto de familia, lo ve la clase y sus hijos/herederos. 3) public: público en la calle, cualquiera lo puede ver y modificar.",
      "regla": "private = solo la clase. protected = la clase y sus subclases. public = todo el mundo.",
      "pasos": "Acceso para la clase y sus clases hijas = protected."
    },
    "subarea": "3.2 Lenguajes de programación"
  },
  {
    "id": "c31",
    "area": "aplicacion",
    "tema": "Programación funcional: Funciones de orden superior",
    "q": "En programación funcional, ¿qué define a una función de orden superior (higher-order function)?",
    "opts": [
      "Puede recibir otras funciones como argumentos o retornar una función como resultado",
      "Se ejecuta con privilegios de administrador en el sistema operativo",
      "Utiliza tipos de datos genéricos definidos en tiempo de compilación"
    ],
    "a": 0,
    "why": "Ejemplos clásicos son map, filter y reduce, que reciben funciones lambda como parámetros para transformar datos.",
    "leccion": {
      "concepto": "En lenguajes modernos las funciones son ciudadanos de primera clase. Una función de orden superior trata a otras funciones como valores: las recibe como parámetros (como map que recibe una función de transformación) o las devuelve.",
      "regla": "Función de orden superior = recibe funciones por parámetro o devuelve funciones (ej. map, filter, reduce).",
      "pasos": "Funciones que operan con otras funciones = Orden superior."
    },
    "subarea": "3.2 Lenguajes de programación"
  },
  {
    "id": "c32",
    "area": "aplicacion",
    "tema": "Pruebas de software: Análisis de Valores Límite",
    "q": "La técnica de prueba de caja negra \"Análisis de Valores Límite\" se fundamenta en que:",
    "opts": [
      "Un error en un límite puede asignar un valor a la partición equivocada",
      "Cada camino del código debe ejecutarse al menos una vez",
      "Basta una entrada elegida al azar de cada partición"
    ],
    "a": 0,
    "why": "Los programadores suelen cometer errores con operadores relacionales (usar < en vez de <= en los bordes).",
    "leccion": {
      "concepto": "Si un campo acepta edades de 18 a 65 inclusive, las entradas 17, 18, 65 y 66 permiten distinguir fallos en los dos extremos.",
      "regla": "Identifica las particiones y prueba las fronteras y sus valores vecinos.",
      "pasos": "Pruebas en los extremos de los rangos = Valores Límite."
    },
    "subarea": "3.1 Ingeniería de software"
  },
  {
    "id": "c33",
    "area": "aplicacion",
    "tema": "Pruebas de software: Pruebas de Regresión",
    "q": "El objetivo principal de ejecutar pruebas de regresión tras actualizar un sistema es:",
    "opts": [
      "Verificar que las modificaciones recientes no hayan introducido nuevos errores en partes que antes funcionaban bien",
      "Medir el tiempo máximo de respuesta del servidor bajo ataques de denegación de servicio",
      "Comprobar que el software funcione en versiones obsoletas de sistemas operativos"
    ],
    "a": 0,
    "why": "Asegura que arreglar un defecto no rompa inadvertidamente otras funcionalidades previamente validadas.",
    "leccion": {
      "concepto": "Arreglas un bug en el módulo de pagos y de repente deja de funcionar el carrito de compras. Para evitar esa \"regresión\" (dar pasos hacia atrás), se corre una suite automatizada de pruebas de regresión tras cada cambio.",
      "regla": "Pruebas de regresión = garantizar que lo que ya funcionaba sigue funcionando tras cambios o parches en el código.",
      "pasos": "Cambios nuevos no rompen lo viejo = Pruebas de Regresión."
    },
    "subarea": "3.1 Ingeniería de software"
  },
  {
    "id": "c34",
    "area": "aplicacion",
    "tema": "Criptografía y seguridad: verificación de firmas digitales",
    "q": "Un equipo recibe un informe firmado con Ed25519. ¿Qué combinación permite verificar si procede del titular de la clave y conserva su contenido?",
    "opts": [
      "El informe, la firma y la clave pública auténtica del firmante",
      "El informe, la firma y la clave privada del destinatario",
      "El informe, su resumen y la clave pública del destinatario"
    ],
    "a": 0,
    "why": "La verificación comprueba la firma sobre el mensaje con la clave pública correspondiente a la clave privada que firmó. Para atribuirla a una persona, hay que comprobar también a quién pertenece la clave.",
    "leccion": {
      "concepto": "Un algoritmo de firma recibe una clave privada y un mensaje. El algoritmo de verificación comprueba con la clave pública si la firma corresponde a ese mensaje.",
      "regla": "Firma con la clave privada del firmante. Verifica con su clave pública auténtica.",
      "pasos": "Identifica al firmante, comprueba su clave pública y proporciona al verificador el informe recibido y la firma."
    },
    "subarea": "3.4 Seguridad informática"
  },
  {
    "id": "c35",
    "area": "aplicacion",
    "tema": "Seguridad web: Prevención de Inyección SQL (SQLi)",
    "q": "La técnica más eficaz y recomendada para prevenir ataques de inyección SQL en aplicaciones web es:",
    "opts": [
      "Utilizar sentencias preparadas (Prepared Statements) con consultas parametrizadas",
      "Filtrar las comillas simples mediante expresiones regulares en el navegador del cliente",
      "Cambiar el puerto por defecto del motor de base de datos"
    ],
    "a": 0,
    "why": "Las consultas parametrizadas tratan las entradas del usuario estrictamente como datos literales y nunca como código ejecutable.",
    "leccion": {
      "concepto": "La inyección SQL ocurre cuando concatenas texto del usuario directamente en la consulta (ej. \"WHERE user = '\" + input + \"'\"). El atacante mete ' OR '1'='1 y hackea la base. Las consultas preparadas envían la estructura SQL primero y los datos después como parámetros limpios.",
      "regla": "Mitigación universal de SQL Injection: Sentencias preparadas y consultas parametrizadas (Prepared Statements / ORM).",
      "pasos": "Prevenir SQL Injection = Consultas parametrizadas / Prepared Statements."
    },
    "subarea": "3.4 Seguridad informática"
  },
  {
    "id": "c36",
    "area": "aplicacion",
    "tema": "Seguridad web: Cross-Site Request Forgery (CSRF)",
    "q": "El ataque de Cross-Site Request Forgery (CSRF) se mitiga principalmente mediante:",
    "opts": [
      "El uso de tokens anti-CSRF aleatorios, únicos por sesión y validados en el servidor en cada petición de cambio de estado",
      "El cifrado del tráfico con certificados SSL/TLS exclusivamente",
      "La desactivación de la consola de desarrollo en los navegadores de los clientes"
    ],
    "a": 0,
    "why": "El token secreto no puede ser leído ni adivinado por sitios web externos maliciosos, frustrando la petición falsificada.",
    "leccion": {
      "concepto": "En CSRF, entras a un sitio malicioso mientras tu banco sigue abierto. El sitio malicioso engaña a tu navegador para que mande una petición de transferencia a tu banco aprovechando tus cookies activas. El token anti-CSRF es una contraseña oculta única por sesión o petición que el sitio malicioso no puede adivinar.",
      "regla": "Defensa contra CSRF: Tokens anti-CSRF sincronizados (synchronizer tokens) y atributo SameSite en cookies.",
      "pasos": "Mitigar CSRF = Tokens anti-CSRF únicos por formulario/sesión."
    },
    "subarea": "3.4 Seguridad informática"
  },
  {
    "id": "c37",
    "area": "aplicacion",
    "tema": "Bases de datos distribuidas: Fragmentación horizontal vs vertical",
    "q": "Una cadena comercial almacena en cada sucursal únicamente los registros (filas) de los clientes de esa región, conservando todas las columnas de la tabla Clientes. ¿Qué tipo de fragmentación está aplicando?",
    "opts": [
      "Fragmentación horizontal",
      "Fragmentación vertical",
      "Replicación completa"
    ],
    "a": 0,
    "why": "La fragmentación horizontal divide una tabla por subconjuntos de tuplas (filas) según un predicado (como región), equivalente a la operación selección (σ).",
    "leccion": {
      "concepto": "En bases de datos distribuidas, fragmentar acerca los datos al sitio donde más se usan. Horizontal parte por filas; vertical parte por columnas (conservando la clave primaria).",
      "regla": "Horizontal = división por filas (selección σ). Vertical = división por columnas (proyección π).",
      "pasos": "Se separan filas por región manteniendo todas las columnas -> Fragmentación horizontal."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c38",
    "area": "aplicacion",
    "tema": "Concurrencia en BD distribuidas: Bloqueo en dos fases riguroso (2PL)",
    "q": "En una prueba de concurrencia, una transacción conserva tanto sus bloqueos compartidos como sus bloqueos exclusivos hasta que confirma o revierte sus cambios. ¿Qué variante del bloqueo en dos fases exige ese comportamiento?",
    "opts": [
      "Básico, con liberación de bloqueos durante la fase decreciente",
      "Riguroso, con todos los bloqueos retenidos hasta terminar",
      "Estricto, con solo los bloqueos exclusivos obligatoriamente retenidos"
    ],
    "a": 1,
    "why": "El protocolo riguroso retiene ambos tipos de bloqueo. En la variante estricta basta con retener los exclusivos hasta el fin de la transacción.",
    "leccion": {
      "concepto": "2PL tiene fase de crecimiento (adquiere candados) y fase de decrecimiento (libera). En 2PL estricto se retienen los de escritura hasta el final; en 2PL riguroso se retienen TODOS (lectura y escritura) hasta terminar.",
      "regla": "Retener candados de lectura y escritura hasta terminar la transacción = Bloqueo en dos fases riguroso (Rigorous 2PL).",
      "pasos": "Identifica la regla \"no liberar ningún candado hasta terminar la transacción\" -> Dos fases riguroso."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c39",
    "area": "aplicacion",
    "tema": "Concurrencia en BD: Estampas de tiempo y Multiversión (MVCC)",
    "q": "¿Qué ventaja principal ofrece el control de concurrencia multiversión (MVCC) frente al bloqueo tradicional en bases de datos con alta carga de lectura?",
    "opts": [
      "Permite que las lecturas no bloqueen a las escrituras ni las escrituras bloqueen a las lecturas, manteniendo instantáneas consistentes",
      "Elimina la necesidad de claves primarias",
      "Evita guardar registros de transacciones en disco"
    ],
    "a": 0,
    "why": "MVCC mantiene múltiples versiones de un mismo dato etiquetadas con marca de tiempo/transacción, de modo que cada lector ve una instantánea consistente sin esperar bloqueos.",
    "leccion": {
      "concepto": "En lugar de sobrescribir un registro y bloquear a quien lo lee, MVCC crea una nueva versión del registro para la transacción que escribe mientras los lectores consultan la versión anterior.",
      "regla": "MVCC: lectores no bloquean escritores y escritores no bloquean lectores.",
      "pasos": "Asocia multiversión (MVCC) con instantáneas consistentes y alta concurrencia sin bloqueos de lectura."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c40",
    "area": "aplicacion",
    "tema": "Transacciones distribuidas: Protocolo Two-Phase Commit (2PC)",
    "q": "En una base de datos distribuida, ¿cuál es el objetivo del protocolo de confirmación en dos fases (2PC)?",
    "opts": [
      "Garantizar que todos los nodos participantes confirmen (COMMIT) o todos aborten (ROLLBACK) una transacción de manera atómica",
      "Dividir automáticamente una consulta SQL en subconsultas",
      "Enrutar paquetes de red entre centros de datos"
    ],
    "a": 0,
    "why": "2PC usa una fase de votación (Prepare) y una fase de decisión (Commit/Abort) dirigidas por un coordinador para mantener atomicidad distribuida.",
    "leccion": {
      "concepto": "Cuando una transacción modifica dos servidores distintos, 2PC pregunta primero \"¿todos listos?\" (Fase 1) y solo si todos responden Sí, ordena confirmar (Fase 2).",
      "regla": "2PC = Atomicidad en transacciones distribuidas (o confirman todos los nodos o abortan todos).",
      "pasos": "Fase 1: Prepare/Vote. Fase 2: Commit/Abort global."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c41",
    "area": "aplicacion",
    "tema": "Normas internacionales: ISO/IEC 27001 y 27002 (Seguridad de la información)",
    "q": "Una organización desea certificar su Sistema de Gestión de Seguridad de la Información (SGSI) y consultar un catálogo detallado de controles de seguridad. ¿Qué par de normas ISO/IEC debe aplicar respectivamente?",
    "opts": [
      "ISO/IEC 27001 (requisitos del SGSI) e ISO/IEC 27002 (guía de controles de seguridad)",
      "ISO/IEC 25000 e ISO/IEC 15288",
      "ISO 9001 e IEEE 802.11"
    ],
    "a": 0,
    "why": "ISO/IEC 27001 establece los requisitos certificables de un SGSI, mientras que ISO/IEC 27002 detalla las buenas prácticas y controles para implementarlos.",
    "leccion": {
      "concepto": "La familia ISO/IEC 27000 es el estándar internacional de referencia para la seguridad de la información (citada explícitamente en la guía EGEL Plus COMPU).",
      "regla": "27001 = Requisitos certificables del SGSI. 27002 = Catálogo/guía de controles de seguridad.",
      "pasos": "Seguridad de la información = serie 27000 (27001 para gestión/certificación, 27002 para controles)."
    },
    "subarea": "3.4 Seguridad informática"
  },
  {
    "id": "c42",
    "area": "aplicacion",
    "tema": "Normas internacionales: ISO/IEC/IEEE 15288 (Ciclo de vida de sistemas)",
    "q": "¿Cuál es el alcance principal del estándar internacional ISO/IEC/IEEE 15288?",
    "opts": [
      "Definir un marco común de procesos para el ciclo de vida de los sistemas creados por el ser humano (desde concepción hasta retiro)",
      "Regular los voltajes de las fuentes de poder en centros de datos",
      "Estandarizar la sintaxis del lenguaje SQL"
    ],
    "a": 0,
    "why": "ISO/IEC/IEEE 15288 establece los procesos técnicos, de gestión, organizacionales y de acuerdo a lo largo de todo el ciclo de vida de un sistema.",
    "leccion": {
      "concepto": "Esta norma (incluida en las referencias normativas oficiales del EGEL Plus COMPU) organiza el ciclo de vida completo de ingeniería de sistemas.",
      "regla": "ISO/IEC/IEEE 15288 = Procesos del ciclo de vida de sistemas.",
      "pasos": "Asocia 15288 con procesos de ciclo de vida de sistemas (System Life Cycle Processes)."
    },
    "subarea": "3.1 Ingeniería de software"
  },
  {
    "id": "c43",
    "area": "aplicacion",
    "tema": "Calidad de software: Norma ISO/IEC 25000 (SQuaRE)",
    "q": "En ingeniería de software, ¿qué estándar define el modelo SQuaRE para especificar requisitos y evaluar la calidad del producto de software (adecuación funcional, fiabilidad, usabilidad, mantenibilidad, seguridad)?",
    "opts": [
      "ISO/IEC 25000 (SQuaRE)",
      "ISO/IEC 27002",
      "RFC 791"
    ],
    "a": 0,
    "why": "La familia ISO/IEC 25000 (SQuaRE, sucesora de ISO 9126) estandariza los requisitos y métricas de evaluación de calidad de productos de software.",
    "leccion": {
      "concepto": "SQuaRE significa Systems and software Quality Requirements and Evaluation. Permite medir objetivamente si un software tiene calidad.",
      "regla": "Calidad de producto de software = ISO/IEC 25000 (SQuaRE).",
      "pasos": "Busca siempre SQuaRE / 25000 cuando se hable de atributos de calidad de software."
    },
    "subarea": "3.1 Ingeniería de software"
  },
  {
    "id": "c44",
    "area": "aplicacion",
    "tema": "Usabilidad: Heurísticas de evaluación de Jakob Nielsen",
    "q": "Al rediseñar un formulario web, el equipo agrega confirmación antes de borrar registros críticos y permite deshacer cambios recientes. ¿Qué heurística de usabilidad de Nielsen se está aplicando?",
    "opts": [
      "Prevención de errores y control/libertad del usuario",
      "Minimalismo extremo sin mensajes",
      "Compilación anticipada de activos"
    ],
    "a": 0,
    "why": "Evitar acciones destructivas accidentales y ofrecer salidas de emergencia (Deshacer) corresponden directamente a las heurísticas de Nielsen.",
    "leccion": {
      "concepto": "Las 10 heurísticas de Jakob Nielsen son la guía estándar de usabilidad: visibilidad del estado, prevención de errores, control y libertad del usuario, consistencia y reconocimiento antes que recuerdo.",
      "regla": "Confirmar borrados = Prevención de errores. Botón Deshacer = Control y libertad del usuario.",
      "pasos": "Identifica que el diseño protege al usuario de equivocarse y le permite revertir acciones."
    },
    "subarea": "3.1 Ingeniería de software"
  },
  {
    "id": "c45",
    "area": "aplicacion",
    "tema": "Gestión de proyectos de software: Ruta crítica (CPM)",
    "q": "En la planificación de un proyecto de software mediante el método de la ruta crítica (CPM), ¿qué característica tienen las tareas pertenecientes a la ruta crítica?",
    "opts": [
      "Tienen holgura cero: cualquier retraso en ellas retrasa la fecha final del proyecto",
      "Son las tareas de menor costo económico",
      "Pueden posponerse indefinidamente sin afectar la entrega"
    ],
    "a": 0,
    "why": "La ruta crítica es la secuencia de actividades dependientes más larga del proyecto; su holgura es 0 y determina la duración mínima total.",
    "leccion": {
      "concepto": "Imagina cocinar una cena: si hornear el pavo tarda 3 horas y preparar la ensalada 15 minutos, el pavo está en la ruta crítica porque si se retrasa 10 minutos, toda la cena se retrasa 10 minutos.",
      "regla": "Ruta crítica (CPM) = camino más largo en tiempo, holgura = 0, define la duración mínima del proyecto.",
      "pasos": "Retraso en tarea crítica = retraso directo en la entrega total."
    },
    "subarea": "3.1 Ingeniería de software"
  },
  {
    "id": "c46",
    "area": "aplicacion",
    "tema": "Seguridad informática: Control de acceso basado en roles (RBAC)",
    "q": "En un sistema empresarial, cada empleado recibe permisos según su puesto (ej. \"Auditor\", \"Administrador\") en lugar de asignarlos individualmente usuario por usuario. ¿Qué modelo de control de acceso se utiliza?",
    "opts": [
      "Control de Acceso Basado en Roles (RBAC)",
      "Cifrado de flujo simétrico",
      "Autenticación sin estado por hash"
    ],
    "a": 0,
    "why": "RBAC (Role-Based Access Control) asigna permisos a roles organizacionales y vincula usuarios a esos roles, facilitando el principio de mínimo privilegio.",
    "leccion": {
      "concepto": "En lugar de configurar 500 permisos por empleado, creas el rol \"Contador\" con sus permisos y asignas ese rol a cada contador.",
      "regla": "Permisos asignados a puestos/funciones y luego a usuarios = RBAC (Role-Based Access Control).",
      "pasos": "Clave del enunciado: permisos asignados por puesto/rol -> RBAC."
    },
    "subarea": "3.4 Seguridad informática"
  },
  {
    "id": "c47",
    "area": "aplicacion",
    "tipo": "choice2",
    "tema": "Reactivo de innovación (choice): Protocolos de seguridad web y remoto",
    "q": "Para proteger el acceso administrativo a servidores Linux y garantizar confidencialidad al navegar en una aplicación web, seleccione los DOS protocolos de seguridad adecuados.",
    "opts": [
      "SSH",
      "HTTP",
      "HTTPS",
      "FTP",
      "Telnet"
    ],
    "a": 0,
    "correctas": [
      0,
      2
    ],
    "why": "SSH cifra el acceso remoto a servidores (reemplazando a Telnet) y HTTPS cifra la navegación web sobre TLS (reemplazando a HTTP); FTP y Telnet transmiten en texto plano.",
    "leccion": {
      "concepto": "Los protocolos heredados como HTTP, FTP y Telnet envían credenciales y datos sin cifrar, exponiéndolos a ataques de intercepción (sniffing/MITM).",
      "regla": "Acceso remoto seguro = SSH (puerto 22). Web segura = HTTPS (puerto 443).",
      "pasos": "Descarta los protocolos en texto plano (HTTP, FTP, Telnet) y selecciona SSH y HTTPS."
    },
    "subarea": "3.4 Seguridad informática"
  },
  {
    "id": "c48",
    "area": "aplicacion",
    "tipo": "order",
    "tema": "Reactivo de innovación (order): Secuencia para implementar un disparador en BD",
    "q": "Un administrador desea implementar un disparador (trigger) que actualice automáticamente la tabla de disponibilidad cada vez que se inserta un boleto para un viaje. Completando primero toda la definición estructural (DDL) y después la inserción de datos (DML), ordene secuencialmente las tareas necesarias.",
    "opts": [
      "Crear las tablas de viajes y boletos",
      "Crear la tabla de disponibilidad de boletos con llave foránea hacia la tabla viajes",
      "Crear el disparador (trigger) asociado a la tabla boletos",
      "Insertar un viaje en la tabla viajes",
      "Insertar un boleto para activar el disparador"
    ],
    "a": 0,
    "orden_correcto": [
      0,
      1,
      2,
      3,
      4
    ],
    "why": "Primero deben existir las tablas base y de disponibilidad; luego se define el trigger; después se inserta el viaje (clave foránea padre) y finalmente se inserta el boleto para que el trigger se dispare.",
    "leccion": {
      "concepto": "En bases de datos relacionales debes respetar las dependencias estructurales (DDL antes de DML) y la integridad referencial (registro padre antes de registro hijo).",
      "regla": "Orden lógico en SQL: 1) Tablas base -> 2) Tabla destino -> 3) Trigger -> 4) Registro padre (viaje) -> 5) Registro hijo que dispara el trigger (boleto).",
      "pasos": "Crea primero todas las tablas, después el disparador, luego el viaje y al final el boleto."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c49",
    "area": "aplicacion",
    "tipo": "inline_choice",
    "tema": "Reactivo de innovación (inline choice): Cláusulas SQL de agregación y ordenamiento",
    "q": "Complete la siguiente consulta SQL que obtiene los departamentos con más de 5 empleados cuyo salario supera 20,000, ordenados de mayor a menor cantidad:\nSELECT depto, COUNT(*) AS total FROM empleados WHERE salario > 20000 GROUP BY depto {{0}} COUNT(*) > 5 {{1}} total DESC;",
    "huecos": [
      {
        "opts": [
          "WHERE",
          "HAVING",
          "JOIN",
          "UNION"
        ],
        "a": 1
      },
      {
        "opts": [
          "GROUP BY",
          "SORT",
          "ORDER BY",
          "LIMIT"
        ],
        "a": 2
      }
    ],
    "opts": [
      "HAVING y ORDER BY"
    ],
    "a": 0,
    "why": "HAVING filtra grupos resultantes de GROUP BY usando funciones de agregación (COUNT(*)), y ORDER BY ordena el conjunto de resultados final.",
    "leccion": {
      "concepto": "En SQL el orden lógico de evaluación es FROM -> WHERE (filas) -> GROUP BY -> HAVING (grupos) -> SELECT -> ORDER BY.",
      "regla": "Filtrar filas individuales = WHERE. Filtrar grupos agregados (COUNT, SUM, AVG) = HAVING. Ordenar salida = ORDER BY.",
      "pasos": "Después de GROUP BY con COUNT(*) siempre va HAVING, y para ordenar descendentemente va ORDER BY."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c50",
    "area": "aplicacion",
    "tipo": "choice2",
    "tema": "Reactivo de innovación (choice): Principios de programación funcional",
    "q": "Un equipo adopta el paradigma de programación funcional para reducir errores de concurrencia en el procesamiento de datos. Seleccione las DOS características fundamentales de este paradigma.",
    "opts": [
      "Uso de funciones puras sin efectos secundarios que devuelven siempre el mismo resultado para las mismas entradas",
      "Inmutabilidad de las estructuras de datos para evitar modificaciones compartidas de estado",
      "Herencia múltiple de clases como mecanismo principal de reutilización",
      "Dependencia intensiva de variables globales mutables modificadas dentro de ciclos",
      "Uso obligatorio de instrucciones GOTO para el control de flujo"
    ],
    "a": 0,
    "correctas": [
      0,
      1
    ],
    "why": "La programación funcional se sustenta en funciones puras (transparencia referencial, sin efectos secundarios) e inmutabilidad, facilitando el razonamiento y la ejecución concurrente.",
    "leccion": {
      "concepto": "El paradigma funcional modela el cómputo como evaluación de funciones matemáticas evitando cambios de estado mutable.",
      "regla": "Pilares funcionales: funciones puras, inmutabilidad, funciones de orden superior y transparencia referencial.",
      "pasos": "Selecciona funciones puras e inmutabilidad; descarta herencia (POO) y estado global mutable (imperativo)."
    },
    "subarea": "3.2 Lenguajes de programación"
  },
  {
    "id": "c51",
    "area": "aplicacion",
    "tipo": "order",
    "tema": "Reactivo de innovación (order): Fases del protocolo Two-Phase Commit (2PC)",
    "q": "Ordene secuencialmente los pasos del protocolo de confirmación en dos fases (2PC) en una base de datos distribuida cuando todos los nodos pueden confirmar la transacción.",
    "opts": [
      "El coordinador envía un mensaje PREPARE a todos los participantes",
      "Cada participante escribe sus registros en bitácora y responde con voto YES (LISTO)",
      "Al recibir todos los votos YES, el coordinador registra la decisión global de COMMIT",
      "El coordinador envía el mensaje COMMIT a los participantes y estos liberan bloqueos confirmando la transacción"
    ],
    "a": 0,
    "orden_correcto": [
      0,
      1,
      2,
      3
    ],
    "why": "2PC separa la fase de votación (PREPARE -> votos YES/NO) de la fase de decisión (decisión global del coordinador -> envío de COMMIT/ABORT y confirmación local).",
    "leccion": {
      "concepto": "Two-Phase Commit garantiza la atomicidad distribuida (\"todos confirman o todos revierten\") entre múltiples nodos de base de datos.",
      "regla": "Fase 1 (Votación): PREPARE -> Votos. Fase 2 (Decisión): Registro global -> COMMIT/ABORT a participantes.",
      "pasos": "Primero el coordinador pregunta, luego los nodos votan, después el coordinador decide y finalmente notifica."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c52",
    "area": "aplicacion",
    "tipo": "inline_choice",
    "tema": "Reactivo de innovación (inline choice): Cifrado simétrico y firma digital",
    "q": "Para cifrar grandes volúmenes de archivos en disco con rapidez se prefiere el cifrado {{0}}. Para firmar un archivo con un algoritmo como Ed25519, el emisor usa su {{1}}.",
    "huecos": [
      {
        "opts": [
          "simétrico (ej. AES)",
          "asimétrico puro (ej. RSA sobre todo el archivo)",
          "en Base64",
          "hash irreversible (ej. SHA-256)"
        ],
        "a": 0
      },
      {
        "opts": [
          "clave pública",
          "clave privada",
          "contraseña del Wi-Fi",
          "dirección MAC"
        ],
        "a": 1
      }
    ],
    "opts": [
      "simétrico (ej. AES) y clave privada"
    ],
    "a": 0,
    "why": "El cifrado simétrico (AES) es órdenes de magnitud más rápido para datos masivos. La firma digital se crea con la clave privada del emisor para que cualquiera pueda verificarla con la clave pública del emisor.",
    "leccion": {
      "concepto": "El cifrado simétrico protege la confidencialidad de los datos. La firma digital vincula un mensaje con una clave y permite detectar alteraciones.",
      "regla": "Firma digital: Emisor firma con SU clave PRIVADA -> Receptor verifica con clave PÚBLICA del emisor.",
      "pasos": "Volumen grande = simétrico (AES). Firma digital = clave privada del firmante."
    },
    "subarea": "3.4 Seguridad informática"
  },
  {
    "id": "c53",
    "area": "aplicacion",
    "tipo": "choice2",
    "tema": "Reactivo de innovación (choice): Diagramas UML de comportamiento",
    "q": "En el modelado con UML 2, los diagramas se dividen en estructurales y de comportamiento. Seleccione los DOS diagramas que pertenecen a la categoría de comportamiento.",
    "opts": [
      "Diagrama de secuencia",
      "Diagrama de casos de uso",
      "Diagrama de clases",
      "Diagrama de componentes",
      "Diagrama de despliegue"
    ],
    "a": 0,
    "correctas": [
      0,
      1
    ],
    "why": "Los diagramas de secuencia y de casos de uso modelan interacciones y comportamiento dinámico del sistema; clases, componentes y despliegue son diagramas estructurales.",
    "leccion": {
      "concepto": "UML clasifica sus diagramas según muestren la arquitectura estática (estructura) o la dinámica/interacciones a lo largo del tiempo (comportamiento).",
      "regla": "Comportamiento: Casos de uso, Secuencia, Actividades, Estados. Estructura: Clases, Objetos, Componentes, Despliegue.",
      "pasos": "Descarta los tres estáticos (clases, componentes, despliegue) y elige secuencia y casos de uso."
    },
    "subarea": "3.1 Ingeniería de software"
  },
  {
    "id": "c54",
    "area": "aplicacion",
    "tipo": "order",
    "tema": "Reactivo de innovación (order): Niveles de pruebas de software",
    "q": "Ordene los cuatro niveles estándar de pruebas de software desde el alcance más granular (técnico) hasta la validación final con el cliente.",
    "opts": [
      "Pruebas unitarias (funciones, métodos o clases aisladas)",
      "Pruebas de integración (interacción entre módulos y servicios)",
      "Pruebas de sistema (aplicación completa contra requisitos funcionales y no funcionales)",
      "Pruebas de aceptación (validación final del usuario/cliente en entorno representativo)"
    ],
    "a": 0,
    "orden_correcto": [
      0,
      1,
      2,
      3
    ],
    "why": "El proceso de verificación y validación progresa de lo más pequeño a lo más global: unitarias -> integración -> sistema -> aceptación.",
    "leccion": {
      "concepto": "Cada nivel de prueba detecta un tipo distinto de defecto: lógica interna (unitarias), interfaces (integración), requisitos globales (sistema) y valor de negocio (aceptación).",
      "regla": "Pirámide/secuencia clásica de pruebas: Unitarias -> Integración -> Sistema -> Aceptación.",
      "pasos": "Avanza desde una función individual hacia el producto completo aprobado por el cliente."
    },
    "subarea": "3.1 Ingeniería de software"
  },
  {
    "id": "c55",
    "area": "aplicacion",
    "tipo": "inline_choice",
    "tema": "Reactivo de innovación (inline choice): Vulnerabilidades web XSS y CSRF",
    "q": "En seguridad de aplicaciones web, la vulnerabilidad que permite a un atacante inyectar código JavaScript malicioso que se ejecuta en el navegador de otros usuarios se denomina {{0}}, mientras que el ataque que engaña al navegador de una víctima autenticada para enviar una petición no autorizada aprovechando su cookie de sesión es {{1}}.",
    "huecos": [
      {
        "opts": [
          "XSS (Cross-Site Scripting)",
          "SQL Injection",
          "DDoS",
          "ARP Spoofing"
        ],
        "a": 0
      },
      {
        "opts": [
          "XSS",
          "CSRF (Cross-Site Request Forgery)",
          "Buffer Overflow",
          "Brute Force"
        ],
        "a": 1
      }
    ],
    "opts": [
      "XSS (Cross-Site Scripting) y CSRF (Cross-Site Request Forgery)"
    ],
    "a": 0,
    "why": "XSS inyecta scripts ejecutados en el cliente (se mitiga escapando salidas y con CSP); CSRF abusa de la confianza del servidor en la cookie de sesión del navegador (se mitiga con tokens anti-CSRF y SameSite).",
    "leccion": {
      "concepto": "XSS y CSRF son dos ataques web distintos que frecuentemente se confunden en el EGEL.",
      "regla": "Script inyectado en el navegador de la víctima = XSS. Petición forjada usando sesión/cookie activa = CSRF.",
      "pasos": "Identifica \"inyectar JavaScript\" -> XSS, y \"enviar petición aprovechando cookie de sesión\" -> CSRF."
    },
    "subarea": "3.4 Seguridad informática"
  },
  {
    "id": "c56",
    "area": "aplicacion",
    "grupo_id": "caso_app_bd",
    "tema": "Multirreactivo (Software de aplicación): Detección de violación de normalización",
    "texto": "CASO DE ESTUDIO (Diseño relacional): Una tienda registra ventas en una sola tabla: DetallePedido(id_pedido, id_producto, fecha_pedido, id_cliente, nombre_cliente, cantidad), cuya llave primaria compuesta es (id_pedido, id_producto). Se sabe que fecha_pedido e id_cliente dependen solo de id_pedido, y que nombre_cliente depende de id_cliente.",
    "q": "Con base en el caso anterior, ¿qué anomalía impide que la tabla DetallePedido se encuentre siquiera en Segunda Forma Normal (2FN)?",
    "opts": [
      "Existen atributos no clave (fecha_pedido, id_cliente) que dependen parcialmente solo de id_pedido y no de toda la llave compuesta",
      "La tabla contiene columnas multivaluadas con listas separadas por comas",
      "El atributo cantidad depende de toda la llave primaria compuesta (id_pedido, id_producto)"
    ],
    "a": 0,
    "why": "La 2FN exige que todo atributo no clave dependa funcionalmente de la totalidad de la llave primaria compuesta; como fecha_pedido e id_cliente dependen solo de id_pedido, hay dependencia parcial.",
    "leccion": {
      "concepto": "La 2FN elimina dependencias parciales en tablas con llave primaria compuesta; la 3FN elimina dependencias transitivas entre atributos no clave.",
      "regla": "Dependencia de solo una parte de la llave compuesta = viola 2FN. Dependencia no clave -> no clave (id_cliente -> nombre_cliente) = viola 3FN.",
      "pasos": "Observa que la PK es (id_pedido, id_producto), pero fecha_pedido solo depende de id_pedido -> dependencia parcial (viola 2FN)."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c57",
    "area": "aplicacion",
    "grupo_id": "caso_app_bd",
    "tema": "Multirreactivo (Software de aplicación): Descomposición a Tercera Forma Normal (3FN)",
    "texto": "CASO DE ESTUDIO (Diseño relacional): Una tienda registra ventas en una sola tabla: DetallePedido(id_pedido, id_producto, fecha_pedido, id_cliente, nombre_cliente, cantidad), cuya llave primaria compuesta es (id_pedido, id_producto). Se sabe que fecha_pedido e id_cliente dependen solo de id_pedido, y que nombre_cliente depende de id_cliente.",
    "q": "¿Cuál es la descomposición relacional que elimina todas las dependencias parciales y transitivas, llevando el esquema a Tercera Forma Normal (3FN)?",
    "opts": [
      "Clientes(id_cliente, nombre_cliente), Pedidos(id_pedido, fecha_pedido, id_cliente), DetallePedido(id_pedido, id_producto, cantidad)",
      "Pedidos(id_pedido, fecha_pedido, id_cliente, nombre_cliente) y DetallePedido(id_pedido, id_producto, cantidad)",
      "Clientes(id_cliente, nombre_cliente, id_producto) y Pedidos(id_pedido, fecha_pedido, cantidad)"
    ],
    "a": 0,
    "why": "Separar Clientes elimina la dependencia transitiva id_pedido -> id_cliente -> nombre_cliente; separar Pedidos elimina la dependencia parcial sobre id_pedido; y DetallePedido conserva solo cantidad dependiente de toda la PK compuesta.",
    "leccion": {
      "concepto": "Normalizar a 3FN separa cada entidad con sus propios atributos dependientes únicamente de su clave primaria.",
      "regla": "En 3FN cada atributo no clave depende de la clave, de toda la clave y nada más que de la clave.",
      "pasos": "Verifica que nombre_cliente quede en Clientes (sin transitividad) y fecha_pedido/id_cliente en Pedidos (sin parcialidad)."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c58",
    "area": "aplicacion",
    "tema": "Relación de elementos: Funciones de un Sistema Manejador de Bases de Datos (SGBD)",
    "q": "Relacione cada función de un SGBD con la responsabilidad que cumple:\n1. Administración de seguridad\n2. Administración de respaldo y recuperación\n3. Control de concurrencia\n4. Administración de la integridad de datos\n\na) Garantiza acceso simultáneo de múltiples usuarios preservando consistencia\nb) Restaura la base de datos a un estado válido tras fallas de hardware o energía\nc) Aplica reglas y restricciones para impedir valores inválidos y referencias sin correspondencia\nd) Controla autenticación, privilegios y privacidad de los usuarios",
    "opts": [
      "1d, 2b, 3a, 4c",
      "1b, 2d, 3a, 4c",
      "1d, 2a, 3c, 4b"
    ],
    "a": 0,
    "why": "Seguridad = autenticación/privilegios (1d); Respaldo y recuperación = restaurar ante fallas (2b); Concurrencia = acceso simultáneo consistente (3a); Integridad = reglas/restricciones de validez (4c).",
    "leccion": {
      "concepto": "La Guía oficial del EGEL Plus COMPU incluye reactivos de relación de columnas sobre las funciones esenciales de un SGBD.",
      "regla": "Seguridad (permisos) | Respaldo (fallas) | Concurrencia (múltiples usuarios) | Integridad (reglas y consistencia).",
      "pasos": "Asocia palabras clave directas: fallas -> recuperación (2b) y simultáneo -> concurrencia (3a)."
    },
    "subarea": "3.3 Bases de datos"
  },
  {
    "id": "c59",
    "area": "aplicacion",
    "subarea": "3.2 Lenguajes de programación",
    "tema": "Lenguajes de programación: Tipado estático vs dinámico",
    "q": "Un equipo desarrolla un sistema bancario crítico y busca detectar incompatibilidades de tipos de datos durante la compilación antes de desplegar a producción. ¿Qué sistema de tipos responde mejor a esta necesidad?",
    "opts": [
      "Tipado estático fuerte",
      "Tipado dinámico débil",
      "Evaluación exclusivamente interpretada sin verificación de tipos"
    ],
    "a": 0,
    "why": "El tipado estático verifica los tipos en tiempo de compilación y el tipado fuerte impide conversiones implícitas peligrosas, reduciendo fallos en tiempo de ejecución.",
    "leccion": {
      "concepto": "La dimensión estático/dinámico indica CUÁNDO se verifican los tipos (compilación vs ejecución); fuerte/débil indica qué tan estrictas son las conversiones implícitas.",
      "regla": "Detectar errores de tipo antes de ejecutar = Tipado estático (C++, Java, Rust, TypeScript).",
      "pasos": "Vincula \"durante la compilación\" con tipado estático."
    }
  },
  {
    "id": "c60",
    "area": "aplicacion",
    "subarea": "3.2 Lenguajes de programación",
    "tema": "Lenguajes de programación: Paso de parámetros por valor vs referencia",
    "q": "Si una función incrementa en 1 su parámetro x, y tras llamarla con una variable externa v = 10 el valor de v permanece en 10 fuera de la función, ¿qué mecanismo de paso de parámetros se utilizó?",
    "opts": [
      "Paso por valor",
      "Paso por referencia",
      "Paso por nombre con mutación directa"
    ],
    "a": 0,
    "why": "En el paso por valor la función recibe una copia independiente del dato, por lo que modificar el parámetro local no altera la variable original del llamador.",
    "leccion": {
      "concepto": "El paso por valor copia el argumento; el paso por referencia entrega la dirección/alias de la variable original permitiendo modificarla.",
      "regla": "La variable original NO cambia -> Paso por valor. SÍ cambia -> Paso por referencia.",
      "pasos": "Observa que v sigue valiendo 10 tras el incremento interno -> copia local -> Paso por valor."
    }
  },
  {
    "id": "c61",
    "area": "aplicacion",
    "subarea": "3.2 Lenguajes de programación",
    "tema": "Lenguajes de programación: Alcance léxico y clausuras (Closures)",
    "q": "En lenguajes con funciones de primera clase, una función interna que recuerda y accede a las variables del entorno donde fue definida, aun después de que la función externa haya terminado su ejecución, se denomina:",
    "opts": [
      "Clausura (Closure)",
      "Constructor abstracto",
      "Macro de preprocesador"
    ],
    "a": 0,
    "why": "Una clausura empaqueta una función junto con el entorno léxico de sus variables libres capturadas, permitiendo mantener estado encapsulado sin variables globales.",
    "leccion": {
      "concepto": "Las clausuras (closures) combinan código de función con el alcance léxico vigente al momento de su creación.",
      "regla": "Función interna + entorno léxico capturado que persiste tras retornar la función externa = Closure.",
      "pasos": "Identifica la captura persistente del entorno léxico -> Clausura (Closure)."
    }
  },
  {
    "id": "c62",
    "area": "aplicacion",
    "subarea": "3.2 Lenguajes de programación",
    "tema": "Lenguajes de programación: Polimorfismo paramétrico (Genéricos)",
    "q": "Una biblioteca define una clase Lista<T> que funciona de manera segura con enteros, cadenas u objetos sin duplicar el código fuente ni perder comprobación de tipos en compilación. ¿Qué mecanismo emplea?",
    "opts": [
      "Polimorfismo paramétrico (genéricos / templates)",
      "Conversión insegura mediante punteros void* sin tipos",
      "Herencia múltiple de clases concretas"
    ],
    "a": 0,
    "why": "El polimorfismo paramétrico (genéricos en Java/C#, templates en C++, generics en Rust) parametriza tipos manteniendo seguridad estática y evitando duplicación.",
    "leccion": {
      "concepto": "Existen distintos tipos de polimorfismo: de subtipo (herencia/interfaces), sobrecarga (ad-hoc) y paramétrico (genéricos).",
      "regla": "Contenedores parametrizados como Lista<T> o Mapa<K,V> = Polimorfismo paramétrico (genéricos).",
      "pasos": "La notación <T> con seguridad de tipos en compilación identifica directamente los genéricos."
    }
  },
  {
    "id": "c63",
    "area": "aplicacion",
    "subarea": "3.2 Lenguajes de programación",
    "tema": "Lenguajes de programación: Paradigma lógico (Declarativo)",
    "q": "En un sistema experto escrito en Prolog, el programador declara hechos y reglas de inferencia y el motor busca automáticamente los valores que satisfacen una consulta mediante unificación y backtracking. ¿A qué paradigma pertenece?",
    "opts": [
      "Paradigma lógico (declarativo)",
      "Paradigma imperativo estructurado",
      "Paradigma orientado a aspectos"
    ],
    "a": 0,
    "why": "En la programación lógica (Prolog) se especifica el \"qué\" (hechos y reglas basadas en cláusulas de Horn) en lugar del \"cómo\" paso a paso, y el motor aplica resolución/unificación.",
    "leccion": {
      "concepto": "Los paradigmas declarativos (funcional y lógico) describen propiedades de la solución en vez de secuencias de mutaciones de estado.",
      "regla": "Hechos + reglas + unificación + Prolog = Paradigma lógico.",
      "pasos": "Asocia Prolog, hechos, reglas y unificación con el paradigma lógico."
    }
  },
  {
    "id": "c64",
    "area": "aplicacion",
    "subarea": "3.2 Lenguajes de programación",
    "tema": "Lenguajes de programación: Gestión automática de memoria (Garbage Collection)",
    "q": "Un servicio desarrollado en Java o Go libera automáticamente objetos en el heap que ya no son alcanzables desde ninguna referencia raíz, evitando fugas por olvido de free(). ¿Qué componente realiza esta tarea?",
    "opts": [
      "Recolector de basura (Garbage Collector)",
      "Enlazador estático (Linker)",
      "Preprocesador léxico"
    ],
    "a": 0,
    "why": "El Garbage Collector rastrea el grafo de objetos alcanzables (p. ej. Mark-and-Sweep o generacional) y recupera la memoria del heap de objetos inalcanzables.",
    "leccion": {
      "concepto": "Los lenguajes gestionan el heap manualmente (C/C++), por propiedad en compilación (Rust) o automáticamente en ejecución mediante Garbage Collection (Java, C#, Go, Python).",
      "regla": "Liberación automática de objetos inalcanzables en el heap = Recolector de basura (GC).",
      "pasos": "Objetos sin referencias alcanzables liberados en tiempo de ejecución = Garbage Collector."
    }
  },
  {
    "id": "c65",
    "area": "aplicacion",
    "subarea": "3.4 Seguridad informática",
    "tema": "Control de acceso: principio de mínimo privilegio",
    "q": "Un servicio genera cada noche un informe de ventas. Solo tiene que consultar una vista con los importes por sucursal. ¿Qué permiso debe recibir su cuenta?",
    "opts": [
      "Lectura de todas las tablas del esquema de ventas",
      "Lectura y escritura sobre las tablas que alimentan la vista",
      "Lectura únicamente de la vista de importes por sucursal"
    ],
    "a": 2,
    "why": "Consultar la vista basta para generar el informe. Leer las tablas subyacentes o modificar datos amplía el acceso más allá de la tarea.",
    "leccion": {
      "concepto": "El principio de mínimo privilegio limita las operaciones y los recursos a los que puede acceder cada identidad.",
      "regla": "Concede la operación necesaria sobre el recurso más acotado que permita cumplir la tarea.",
      "pasos": "Identifica la operación de consulta y el recurso que contiene los importes. Comprueba que el permiso se limita a ambos."
    }
  },
  {
    "id": "d01",
    "area": "inteligente",
    "tema": "Algoritmo de búsqueda A*: Heurística admisible",
    "q": "A* busca en un árbol finito con aristas de costo positivo y se detiene al extraer una meta. Si la heurística vale cero en las metas, ¿qué propiedad es suficiente para garantizar una solución de costo mínimo?",
    "opts": [
      "Admisible, es decir, que nunca sobreestime el costo real",
      "Constante en todos los nodos",
      "Calculada con números enteros"
    ],
    "a": 0,
    "why": "Si la heurística no sobreestima, A* explora de forma que no descarta caminos óptimos.",
    "leccion": {
      "concepto": "A* combina el costo ya recorrido g(n) con una estimación de lo que falta h(n): f(n) = g(n) + h(n). Para garantizar que no tome un atajo mediocre y descarte el camino perfecto, la estimación del futuro nunca debe exagerar (sobreestimar) la distancia real.",
      "regla": "Una heurística es ADMISIBLE si h(n) <= h*(n) (el costo real al objetivo). Si es admisible en árboles o consistente en grafos, A* garantiza el camino óptimo.",
      "pasos": "En esta búsqueda en árbol, comprueba que la heurística sea una cota inferior del costo restante."
    },
    "subarea": "4.1 Inteligencia artificial"
  },
  {
    "id": "d02",
    "area": "inteligente",
    "tema": "Lógica difusa: Función de membresía",
    "q": "En lógica difusa, una función de membresía expresa:",
    "opts": [
      "El grado de pertenencia de un valor a un conjunto, entre 0 y 1",
      "La probabilidad de que ocurra un evento independiente",
      "La cantidad de reglas activas del sistema experto"
    ],
    "a": 0,
    "why": "A diferencia de la lógica clásica, un elemento puede pertenecer parcialmente a un conjunto.",
    "leccion": {
      "concepto": "En lógica booleana clásica algo es blanco o negro (1 o 0). En lógica difusa, una persona de 1.75m puede pertenecer al conjunto \"Alto\" con un grado de 0.65 y a \"Estatura media\" con 0.35.",
      "regla": "Función de membresía μ(x): mapea cada valor a un grado continuo en el intervalo real [0, 1].",
      "pasos": "Grado de pertenencia gradual entre 0 y 1 = Lógica difusa / Función de membresía."
    },
    "subarea": "4.1 Inteligencia artificial"
  },
  {
    "id": "d03",
    "area": "inteligente",
    "tema": "Sistemas basados en conocimiento: Encadenamiento hacia atrás",
    "q": "El encadenamiento hacia atrás en un sistema basado en conocimiento parte de:",
    "opts": [
      "La meta que se quiere demostrar y busca los hechos que la sustentan",
      "Los hechos conocidos y aplica reglas hasta agotarlas",
      "Una muestra aleatoria de reglas para explorar el espacio"
    ],
    "a": 0,
    "why": "Es una búsqueda dirigida por objetivos: se retrocede desde la conclusión hacia las premisas.",
    "leccion": {
      "concepto": "Como un detective que ya tiene la hipótesis (\"¿El sospechoso cometió el robo?\") y busca hacia atrás las pistas que la confirman. El encadenamiento hacia adelante, en cambio, junta pistas primero para ver a qué conclusión llega.",
      "regla": "Encadenamiento hacia atrás (Backward Chaining) = dirigido por METAS / objetivos (Goal-driven). Encadenamiento hacia adelante (Forward Chaining) = dirigido por DATOS / hechos (Data-driven).",
      "pasos": "Parte de la meta y retrocede a las premisas = Encadenamiento hacia atrás."
    },
    "subarea": "4.1 Inteligencia artificial"
  },
  {
    "id": "d04",
    "area": "inteligente",
    "tema": "Redes neuronales: Perceptrón multicapa y no linealidad",
    "q": "¿Qué aportan las capas ocultas en un perceptrón multicapa?",
    "opts": [
      "Permiten separar clases que no son linealmente separables",
      "Reducen el número de datos de entrenamiento necesarios",
      "Eliminan por completo el sobreajuste"
    ],
    "a": 0,
    "why": "Las capas ocultas introducen no linealidad y permiten fronteras de decisión complejas.",
    "leccion": {
      "concepto": "Un perceptrón simple solo puede trazar una línea recta (frontera lineal), por lo que falla en problemas sencillos como el XOR. Al meter capas ocultas con funciones de activación no lineales, la red puede curvar el espacio y trazar fronteras de decisión de cualquier forma.",
      "regla": "Capas ocultas + activación no lineal = capacidad de resolver problemas no linealmente separables (Aproximador Universal de Funciones).",
      "pasos": "Separar clases no lineales = Capas ocultas en MLP."
    },
    "subarea": "4.1 Inteligencia artificial"
  },
  {
    "id": "d05",
    "area": "inteligente",
    "tema": "Algoritmos de clasificación: K Vecinos Más Cercanos (KNN)",
    "q": "El algoritmo de los K vecinos más cercanos (KNN) clasifica un objeto nuevo:",
    "opts": [
      "Asignándole la clase más frecuente entre sus K vecinos más cercanos",
      "Ajustando una recta que separe las clases",
      "Construyendo un árbol de decisión con todos los atributos"
    ],
    "a": 0,
    "why": "KNN es un método perezoso basado en similitud: no entrena un modelo, compara distancias.",
    "leccion": {
      "concepto": "KNN es el principio de \"dime con quién andas y te diré quién eres\": para saber si un nuevo dato es manzana o naranja, busca los K puntos más cercanos en el espacio y vota por mayoría.",
      "regla": "KNN es un clasificador supervisado \"perezoso\" (lazy learner): no entrena modelo previo, calcula distancias (euclidianas) en el momento de clasificar y vota por mayoría.",
      "pasos": "Votación por mayoría entre los K puntos más cercanos = KNN."
    },
    "subarea": "4.2 Minería de datos"
  },
  {
    "id": "d06",
    "area": "inteligente",
    "tema": "Métricas de similitud: Distancia Euclidiana",
    "q": "La distancia euclidiana entre dos puntos se calcula como:",
    "opts": [
      "La suma de las diferencias entre sus coordenadas",
      "La raíz cuadrada de la suma de los cuadrados de las diferencias",
      "El producto de las coordenadas de ambos puntos"
    ],
    "a": 1,
    "why": "Es la norma euclidiana: raíz de la suma de cuadrados de las diferencias por dimensión.",
    "leccion": {
      "concepto": "Es el teorema de Pitágoras generalizado en n dimensiones: la longitud de la línea recta directa que une dos puntos en el plano o en el espacio.",
      "regla": "Fórmula: d(P, Q) = √[ ∑ (Pᵢ - Qᵢ)² ]. Raíz cuadrada de la suma de las diferencias al cuadrado.",
      "pasos": "Pitágoras = raíz de la suma de los cuadrados de las diferencias."
    },
    "subarea": "4.2 Minería de datos"
  },
  {
    "id": "d07",
    "area": "inteligente",
    "tema": "Minería de datos: Agrupamiento jerárquico y Dendrogramas",
    "q": "Un dendrograma representa el resultado de:",
    "opts": [
      "Un agrupamiento jerárquico",
      "Una regresión lineal múltiple",
      "Una red neuronal convolucional"
    ],
    "a": 0,
    "why": "El árbol muestra la secuencia de fusiones o divisiones entre grupos según su distancia.",
    "leccion": {
      "concepto": "Un dendrograma es un diagrama en forma de árbol genealógico. Muestra cómo los datos individuales se van uniendo poco a poco con sus pares más cercanos hasta formar un solo gran grupo.",
      "regla": "Dendrograma = visualización exclusiva del clustering / agrupamiento jerárquico (aglomerativo o divisivo). Cortar el árbol a una altura define los clusters.",
      "pasos": "Árbol que muestra fusiones de clusters = Dendrograma."
    },
    "subarea": "4.2 Minería de datos"
  },
  {
    "id": "d08",
    "area": "inteligente",
    "tema": "Proceso KDD: Fase de Preprocesamiento",
    "q": "En el proceso de descubrimiento de conocimiento (KDD), el preprocesamiento sirve para:",
    "opts": [
      "Limpiar, integrar y transformar los datos antes de aplicar minería",
      "Seleccionar el algoritmo de visualización final",
      "Publicar los resultados en un tablero"
    ],
    "a": 0,
    "why": "Los datos crudos tienen ruido y valores faltantes; el preprocesamiento los hace utilizables.",
    "leccion": {
      "concepto": "En el mundo real los datos vienen con errores, nulos, tipografías incorrectas o formatos incompatibles (\"basura entra, basura sale\"). El preprocesamiento limpia y acondiciona la materia prima.",
      "regla": "Fase de Preprocesamiento en KDD: limpieza de ruido, imputación de nulos, detección de atípicos e integración.",
      "pasos": "Limpiar y preparar datos antes del algoritmo = Preprocesamiento."
    },
    "subarea": "4.2 Minería de datos"
  },
  {
    "id": "d09",
    "area": "inteligente",
    "tema": "Aprendizaje automático: Aprendizaje no supervisado",
    "q": "El agrupamiento (clustering) es un ejemplo de aprendizaje:",
    "opts": [
      "No supervisado",
      "Supervisado",
      "Por refuerzo"
    ],
    "a": 0,
    "why": "No hay etiquetas de clase: el algoritmo descubre grupos a partir de la estructura de los datos.",
    "leccion": {
      "concepto": "En aprendizaje supervisado le das al algoritmo fotos con su etiqueta: \"perro\" o \"gato\". En no supervisado solo le das los datos sin etiquetas y el algoritmo encuentra por sí mismo grupos naturales por similitud.",
      "regla": "Aprendizaje supervisado = tiene etiquetas objetivo (Y). Aprendizaje no supervisado = no tiene etiquetas, busca patrones ocultos (clustering, PCA).",
      "pasos": "Clustering sin etiquetas previas = No supervisado."
    },
    "subarea": "4.2 Minería de datos"
  },
  {
    "id": "d10",
    "area": "inteligente",
    "tema": "Cómputo distribuido: Cómputo en Grid",
    "q": "El cómputo en grid se caracteriza por:",
    "opts": [
      "Integrar recursos heterogéneos y distribuidos para resolver una tarea común",
      "Ejecutar todos los procesos en un solo servidor de alta gama",
      "Sustituir la necesidad de sistemas operativos en red"
    ],
    "a": 0,
    "why": "Grid agrega cómputo de distintas organizaciones; la nube ofrece servicios bajo demanda.",
    "leccion": {
      "concepto": "El cómputo en Grid conecta computadoras de diferentes universidades y laboratorios del mundo para trabajar juntas en una megatarea científica (como buscar fármacos o analizar el bosón de Higgs).",
      "regla": "Grid computing = recursos computacionales heterogéneos, geográficamente dispersos y de múltiples dominios administrativos colaborando en una tarea.",
      "pasos": "Recursos heterogéneos y distribuidos para un fin común = Grid."
    },
    "subarea": "4.3 Cómputo distribuido"
  },
  {
    "id": "d11",
    "area": "inteligente",
    "tema": "Sistemas distribuidos: Tolerancia a fallas y redundancia",
    "q": "En un sistema distribuido, la tolerancia a fallas se logra principalmente mediante:",
    "opts": [
      "Redundancia de componentes y réplicas",
      "Aumentar la velocidad del procesador",
      "Centralizar todos los servicios en un nodo"
    ],
    "a": 0,
    "why": "La redundancia permite que un componente caiga sin detener el servicio.",
    "leccion": {
      "concepto": "Como los aviones que tienen dos motores y dos sistemas hidráulicos: si uno falla en pleno vuelo, el otro asume el control sin que el avión se caiga. En sistemas distribuidos se replican servidores y bases de datos.",
      "regla": "Tolerancia a fallos = Redundancia (hardware, datos y procesos replicados) para eliminar puntos únicos de falla (SPOF).",
      "pasos": "Sobrevivir a la caída de nodos = Redundancia y réplicas."
    },
    "subarea": "4.3 Cómputo distribuido"
  },
  {
    "id": "d12",
    "area": "inteligente",
    "tema": "Fundamentos de IA: Definición de Agente Inteligente",
    "q": "Un agente inteligente se define como un sistema que:",
    "opts": [
      "Percibe su entorno y actúa para alcanzar sus objetivos",
      "Ejecuta instrucciones sin sensores ni retroalimentación",
      "Almacena datos en la nube de forma automática"
    ],
    "a": 0,
    "why": "La noción de agente combina percepción, acción y racionalidad respecto a un objetivo.",
    "leccion": {
      "concepto": "Un agente inteligente (como un robot aspiradora o un auto autónomo) tiene sensores para percibir su entorno, un cerebro que razona y actuadores para ejecutar acciones que maximicen su éxito.",
      "regla": "Agente Inteligente: ciclo continuo de Percepción (sensores) -> Decisión (racionalidad) -> Acción (actuadores).",
      "pasos": "Percibe entorno y actúa racionalmente hacia una meta = Agente inteligente."
    },
    "subarea": "4.1 Inteligencia artificial"
  },
  {
    "id": "d13",
    "area": "inteligente",
    "tema": "Búsqueda en IA: Búsqueda en Anchura (BFS) vs Profundidad (DFS)",
    "q": "En problemas de búsqueda en inteligencia artificial, la búsqueda en anchura (BFS) se distingue de la búsqueda en profundidad (DFS) porque:",
    "opts": [
      "Garantiza encontrar la solución con el menor número de pasos en grafos no ponderados, pero requiere memoria exponencial O(b^d)",
      "Consume memoria lineal O(b·m) explorando siempre hasta la máxima profundidad antes de retroceder",
      "Utiliza una heurística numérica para estimar la distancia restante al nodo objetivo"
    ],
    "a": 0,
    "why": "BFS explora nivel por nivel garantizando camino más corto en pasos, pero almacena todo el frente de onda en memoria.",
    "leccion": {
      "concepto": "BFS revisa todos los caminos de longitud 1, luego todos los de longitud 2... Por eso, el primer objetivo que encuentre es forzosamente el de menos pasos. La desventaja es que debe recordar todos los nodos de cada nivel en una cola enorme.",
      "regla": "BFS = solución óptima en número de pasos + memoria exponencial O(b^d). DFS = no óptimo + memoria lineal O(b·m) muy económica.",
      "pasos": "Garantiza camino más corto en saltos pero gasta mucha memoria = BFS."
    },
    "subarea": "4.1 Inteligencia artificial"
  },
  {
    "id": "d14",
    "area": "inteligente",
    "tema": "Búsqueda informada A*: Heurística consistente (Monótona)",
    "q": "Una heurística h(n) en el algoritmo A* es considerada consistente (o monótona) cuando satisface:",
    "opts": [
      "h(n) <= c(n, a, n') + h(n') para todo nodo n y sucesor n' (desigualdad del triángulo)",
      "h(n) es estrictamente igual al doble del costo real restante al objetivo",
      "h(n) vale cero en la raíz y uno en el nodo objetivo"
    ],
    "a": 0,
    "why": "La consistencia garantiza que los valores f(n) nunca decrezcan a lo largo de un camino, evitando tener que reabrir nodos ya cerrados.",
    "leccion": {
      "concepto": "La consistencia es la regla del triángulo: la distancia estimada directa de tu casa al aeropuerto no puede ser mayor que la distancia de tu casa a la esquina más la distancia de la esquina al aeropuerto.",
      "regla": "Toda heurística consistente es automáticamente admisible. Con una heurística consistente, A* en grafos nunca tiene que reabrir un nodo ya visitado.",
      "pasos": "Desigualdad del triángulo en A* = Heurística Consistente / Monótona."
    },
    "subarea": "4.1 Inteligencia artificial"
  },
  {
    "id": "d15",
    "area": "inteligente",
    "tema": "Teoría de juegos: Algoritmo Minimax y Poda Alfa-Beta",
    "q": "En el algoritmo Minimax para juegos de dos jugadores con suma cero, la poda Alfa-Beta sirve para:",
    "opts": [
      "Reducir sustancialmente el número de nodos evaluados en el árbol sin alterar la decisión óptima final",
      "Aumentar la profundidad de búsqueda eliminando las jugadas de victoria del adversario",
      "Reemplazar las funciones de evaluación heurística por tablas de transposición aleatorias"
    ],
    "a": 0,
    "why": "Poda ramas que se comprueba que nunca serán elegidas por ninguno de los dos jugadores racionales.",
    "leccion": {
      "concepto": "Si en el ajedrez ves una jugada que permite al rival darte jaque mate inmediato, no necesitas calcular qué pasa en los siguientes 20 movimientos de esa rama: la descartas al instante. Eso hace la poda Alfa-Beta.",
      "regla": "Poda Alfa-Beta: corta ramas del árbol Minimax si se detecta que α >= β. El resultado final de la jugada es IDÉNTICO a Minimax sin podar.",
      "pasos": "Acelera la búsqueda sin cambiar el resultado óptimo = Poda Alfa-Beta."
    },
    "subarea": "4.1 Inteligencia artificial"
  },
  {
    "id": "d16",
    "area": "inteligente",
    "tema": "Sistemas basados en conocimiento: Encadenamiento hacia adelante",
    "q": "El encadenamiento hacia adelante (Forward Chaining) en sistemas expertos es adecuado para:",
    "opts": [
      "Problemas de síntesis, monitoreo y diagnóstico donde se parte de datos observados para inferir conclusiones",
      "Demostrar una única hipótesis preconcebida partiendo de la meta",
      "Clasificar datos continuos mediante funciones de activación sigmoideas"
    ],
    "a": 0,
    "why": "Es un motor de inferencia guiado por datos (Data-driven): acumula hechos y dispara reglas que producen nuevos hechos.",
    "leccion": {
      "concepto": "Entras al médico y le dices: \"tengo fiebre, tos y dolor de cabeza\" (datos). El médico toma esos hechos, activa sus reglas clínicas y concluye: \"tienes gripe\" (conclusión).",
      "regla": "Forward chaining = parte de HECHOS hacia las CONCLUSIONES (Data-driven / guiado por datos).",
      "pasos": "De hechos observados hacia conclusiones = Encadenamiento hacia adelante."
    },
    "subarea": "4.1 Inteligencia artificial"
  },
  {
    "id": "d17",
    "area": "inteligente",
    "tema": "Lógica difusa: Operadores difusos de Zadeh",
    "q": "En lógica difusa clásica de Zadeh, las operaciones de conjunción (AND difuso) y disyunción (OR difuso) entre dos conjuntos A y B se evalúan respectivamente como:",
    "opts": [
      "El mínimo (min) y el máximo (max) de sus grados de pertenencia",
      "El producto y el promedio aritmético de sus valores",
      "La suma algebraica y la diferencia absoluta de sus funciones"
    ],
    "a": 0,
    "why": "μ(A ∩ B) = min(μA, μB) y μ(A ∪ B) = max(μA, μB).",
    "leccion": {
      "concepto": "Si tu membresía en \"hambre\" es 0.8 y en \"tiempo libre\" es 0.3: la condición \"hambre Y tiempo\" se queda con lo más estricto: min(0.8, 0.3) = 0.3. La condición \"hambre O tiempo\" se queda con lo más amplio: max(0.8, 0.3) = 0.8.",
      "regla": "Operadores de Zadeh: AND difuso = MIN. OR difuso = MAX. NOT difuso = 1 - x.",
      "pasos": "AND = mínimo. OR = máximo."
    },
    "subarea": "4.1 Inteligencia artificial"
  },
  {
    "id": "d18",
    "area": "inteligente",
    "tema": "Control difuso: Defuzzificación por Centroide",
    "q": "En un controlador difuso, el método de defuzzificación del Centroide (Centro de Gravedad - COG) produce:",
    "opts": [
      "Un valor numérico nítido (crisp) calculando el centro de masa del área bajo la curva agregada",
      "Una regla lingüística difusa que resume el comportamiento del sistema",
      "Un porcentaje probabilístico de error en los sensores analógicos"
    ],
    "a": 0,
    "why": "Transforma la figura difusa de salida en un número exacto para accionar un actuador físico (ej. voltaje o aceleración).",
    "leccion": {
      "concepto": "El motor difuso razona con palabras (\"acelerar un poco\", \"frenar moderado\"). Pero el motor del carro necesita un número exacto (ej. 4.2 voltios). El método del centroide halla el centro de gravedad geométrico de esa zona borrosa y entrega el número final.",
      "regla": "Defuzzificación (desborrosificación) = convierte el conjunto difuso de salida en un valor numérico nítido (crisp). El método más popular es el Centroide (COG).",
      "pasos": "Área agregada -> Centro de gravedad -> Valor numérico nítido."
    },
    "subarea": "4.1 Inteligencia artificial"
  },
  {
    "id": "d19",
    "area": "inteligente",
    "tema": "Redes neuronales: Limitación del Perceptrón Simple (XOR)",
    "q": "Históricamente, el libro de Minsky y Papert demostró que el perceptrón simple de Rosenblatt era incapaz de resolver:",
    "opts": [
      "La función lógica XOR (O exclusiva), porque no es linealmente separable",
      "La compuerta lógica AND con dos entradas binarias",
      "La inversión lógica NOT sobre una variable continua"
    ],
    "a": 0,
    "why": "El perceptrón simple solo puede separar el espacio con un hiperplano (línea recta), y XOR requiere dos cortes.",
    "leccion": {
      "concepto": "Si dibujas las 4 salidas del XOR en un plano (0,0 es 0; 0,1 es 1; 1,0 es 1; 1,1 es 0), es geométricamente imposible separar los 1s de los 0s con una sola línea recta. Eso provocó el primer invierno de la IA.",
      "regla": "El perceptrón simple NO puede resolver el problema del XOR porque carece de separabilidad lineal. Se resuelve agregando capas ocultas (MLP).",
      "pasos": "Fallo del perceptrón simple = Función XOR / no linealmente separable."
    },
    "subarea": "4.1 Inteligencia artificial"
  },
  {
    "id": "d20",
    "area": "inteligente",
    "tema": "Deep Learning: Función de activación ReLU",
    "q": "En redes neuronales profundas, la función de activación ReLU (Rectified Linear Unit), f(x) = max(0, x), es preferida porque:",
    "opts": [
      "Mitiga el problema del desvanecimiento de gradiente (vanishing gradient) y es computacionalmente muy eficiente",
      "Comprime todas las salidas exactamente en el rango probabilístico cerrado [0, 1]",
      "Es simétrica respecto al origen y dos veces diferenciable en cero"
    ],
    "a": 0,
    "why": "Su derivada es 1 para todo x > 0, permitiendo que el gradiente fluya sin atenuarse en redes con decenas de capas.",
    "leccion": {
      "concepto": "Funciones como la Sigmoide aplastan los números grandes, haciendo que sus derivadas sean casi cero. Al multiplicar ceros en muchas capas, la red deja de aprender (gradiente desvanecido). ReLU deja pasar intactos los valores positivos (derivada = 1), aprendiendo mucho más rápido.",
      "regla": "ReLU: f(x) = max(0, x). Ventajas: combate el vanishing gradient y calcula en un solo ciclo de CPU.",
      "pasos": "Mitigar desvanecimiento de gradiente en capas ocultas = ReLU."
    },
    "subarea": "4.1 Inteligencia artificial"
  },
  {
    "id": "d21",
    "area": "inteligente",
    "tema": "Redes neuronales: Función de activación Softmax",
    "q": "En la capa de salida de una red neuronal para clasificación multiclase, se utiliza la función Softmax para:",
    "opts": [
      "Convertir un vector de números reales en una distribución de probabilidades que suman exactamente 1",
      "Eliminar los pesos sinápticos negativos durante la propagación hacia adelante",
      "Acelerar el cálculo matricial mediante aproximación polinomial de Taylor"
    ],
    "a": 0,
    "why": "Calcula e^(z_i) / ∑ e^(z_j), transformando las salidas en probabilidades normalizadas para cada clase.",
    "leccion": {
      "concepto": "Una red asigna puntuaciones a tres clases. Softmax toma la exponencial de cada puntuación y divide cada resultado por la suma de esas exponenciales. Con tres puntuaciones iguales asigna un tercio a cada clase.",
      "regla": "Softmax = capa de salida multiclase. Genera probabilidades entre 0 y 1 cuya suma es exactamente 1.",
      "pasos": "Salida multiclase que suma 1 = Softmax."
    },
    "subarea": "4.1 Inteligencia artificial"
  },
  {
    "id": "d22",
    "area": "inteligente",
    "tema": "Entrenamiento de redes: Algoritmo de Retropropagación",
    "q": "El algoritmo de retropropagación (Backpropagation) entrena una red neuronal calculando los gradientes mediante:",
    "opts": [
      "La regla de la cadena del cálculo diferencial, propagando el error desde la salida hacia las capas iniciales",
      "La inversión directa de la matriz de pesos sinápticos usando eliminación gaussiana",
      "La mutación estocástica de pesos inspirada en algoritmos genéticos"
    ],
    "a": 0,
    "why": "Determina la contribución de cada peso individual al error total cometido para ajustarlo con descenso de gradiente.",
    "leccion": {
      "concepto": "La red predice un resultado; se compara con el real y se calcula el error. Backpropagation usa la regla de la cadena matemática para viajar de atrás hacia adelante en la red, calculando cuánta culpa tuvo cada peso en ese error para corregirlo.",
      "regla": "Backpropagation = Regla de la cadena para calcular derivadas parciales del error respecto a cada peso.",
      "pasos": "Gradientes del error de atrás hacia adelante = Retropropagación (Regla de la cadena)."
    },
    "subarea": "4.1 Inteligencia artificial"
  },
  {
    "id": "d23",
    "area": "inteligente",
    "tema": "Machine Learning: Sobreajuste (Overfitting) y mitigación",
    "q": "Se detecta que un modelo de aprendizaje automático sufre de sobreajuste (overfitting) cuando:",
    "opts": [
      "Presenta un rendimiento casi perfecto en datos de entrenamiento pero un error elevado en datos de validación nuevos",
      "El error es muy alto tanto en el conjunto de entrenamiento como en el de prueba",
      "El tiempo de inferencia crece exponencialmente con el número de muestras"
    ],
    "a": 0,
    "why": "El modelo memorizó el ruido y detalles específicos del set de entrenamiento en vez de aprender patrones generales.",
    "leccion": {
      "concepto": "Como un estudiante que memoriza palabra por palabra las preguntas del examen del año pasado: saca 100 en ese examen viejo, pero si le cambian un número en el examen real, reprueba porque no aprendió el concepto.",
      "regla": "Overfitting (sobreajuste): bajo sesgo (bias) y alta varianza. Soluciones: Dropout, regularización L1/L2 (Lasso/Ridge), early stopping o más datos.",
      "pasos": "Excelente en entrenamiento pero pésimo en validación = Overfitting."
    },
    "subarea": "4.2 Minería de datos"
  },
  {
    "id": "d24",
    "area": "inteligente",
    "tema": "Minería de datos: Proceso KDD completo",
    "q": "¿Cuál es el orden secuencial correcto de las etapas principales del proceso KDD?",
    "opts": [
      "Selección -> Preprocesamiento -> Transformación -> Minería de Datos -> Evaluación/Interpretación",
      "Minería de Datos -> Selección -> Limpieza -> Transformación -> Despliegue",
      "Recolección -> Visualización -> Clasificación -> Normalización -> Almacenamiento"
    ],
    "a": 0,
    "why": "KDD es el proceso completo que abarca desde los datos crudos hasta el conocimiento útil final.",
    "leccion": {
      "concepto": "KDD (Knowledge Discovery in Databases) es el proceso completo de minería de datos: 1. Seleccionas los datos. 2. Los limpias de ruido. 3. Los transformas y normalizas. 4. Corres la minería de datos (algoritmo). 5. Evalúas e interpretas el conocimiento extraído.",
      "regla": "Secuencia KDD: Selección -> Preprocesamiento -> Transformación -> Minería -> Evaluación.",
      "pasos": "Recuerda que la minería de datos es solo una etapa central dentro del proceso KDD más amplio."
    },
    "subarea": "4.2 Minería de datos"
  },
  {
    "id": "d25",
    "area": "inteligente",
    "tema": "Preprocesamiento de datos: Manejo de valores faltantes",
    "q": "En la preparación de un dataset para minería de datos, si una columna numérica continua presenta valores faltantes en un 2% de registros no sesgados, la técnica estándar recomendada es:",
    "opts": [
      "Imputar los valores faltantes utilizando la media o la mediana de la columna",
      "Eliminar de inmediato todas las columnas del dataset para evitar ruido",
      "Reemplazar los nulos por ceros sin importar la distribución de la variable"
    ],
    "a": 0,
    "why": "La imputación por media (o mediana si hay asimetría) preserva el tamaño del dataset sin distorsionar gravemente la tendencia central.",
    "leccion": {
      "concepto": "Borrar filas con nulos puede quitarte datos valiosos. Rellenarlos con ceros puede alterar los promedios (ej. si la variable es edad, poner cero es absurdo). La mediana o la media son valores neutros que representan bien la muestra.",
      "regla": "Imputación de nulos: Numéricos continuos -> media o mediana. Categóricos -> moda (valor más frecuente).",
      "pasos": "Valores numéricos faltantes = imputar con media o mediana."
    },
    "subarea": "4.2 Minería de datos"
  },
  {
    "id": "d26",
    "area": "inteligente",
    "tema": "Escalamiento de características: Min-Max vs Z-Score",
    "q": "Al calcular el Z-score con la media y la desviación estándar de una variable no constante, ¿qué propiedades tienen los valores estandarizados de esa misma muestra?",
    "opts": [
      "Media igual a 0 y desviación estándar igual a 1",
      "Un rango cerrado estricto entre 0 y 1",
      "Valores exclusivamente enteros positivos mayores a cero"
    ],
    "a": 0,
    "why": "Restar la media centra la muestra en cero. Dividir por su desviación estándar da dispersión unitaria. Ambas estadísticas son sensibles a los valores atípicos.",
    "leccion": {
      "concepto": "Si mezclas salarios ($50,000) con edades (25 años), los algoritmos de distancia le darán todo el peso al salario. El Z-score resta la media y divide entre la desviación estándar, centrando todo en cero con dispersión 1.",
      "regla": "Z-score = Media = 0, Desviación Estándar = 1. Min-Max = comprime al rango [0, 1].",
      "pasos": "Media 0 y varianza/desviación 1 = Estandarización Z-score."
    },
    "subarea": "4.2 Minería de datos"
  },
  {
    "id": "d27",
    "area": "inteligente",
    "tema": "Árboles de decisión: Medida de Entropía y Ganancia de Información",
    "q": "En la construcción de un árbol de decisión (como el algoritmo ID3), el atributo seleccionado para dividir un nodo es aquel que:",
    "opts": [
      "Maximiza la ganancia de información (reduce en mayor medida la entropía)",
      "Tiene el menor número de valores únicos posibles",
      "Aparece primero en el archivo de datos original"
    ],
    "a": 0,
    "why": "En ID3, la ganancia de información mide la reducción en el desorden o impureza del conjunto de datos.",
    "leccion": {
      "concepto": "La entropía mide el desorden o incertidumbre (si una bolsa tiene 50% bolas rojas y 50% azules, la entropía es máxima = 1). Quieres hacer preguntas que dejen los grupos lo más puros y ordenados posible: esa reducción de desorden es la Ganancia de Información.",
      "regla": "ID3 maximiza la Ganancia de Información; C4.5 usa la Razón de Ganancia (Gain Ratio) y CART minimiza la impureza Gini.",
      "pasos": "Mejor división en árbol de decisión = mayor ganancia de información."
    },
    "subarea": "4.2 Minería de datos"
  },
  {
    "id": "d28",
    "area": "inteligente",
    "tema": "Clustering K-Means: Selección de K mediante el Método del Codo",
    "q": "En el algoritmo K-Means, el método del codo (Elbow Method) ayuda a elegir el número óptimo de clusters K analizando:",
    "opts": [
      "El punto donde la reducción en la inercia (suma de distancias al cuadrado WCSS) se desacelera drásticamente",
      "La cantidad máxima de iteraciones requeridas para alcanzar la convergencia",
      "El punto en el que los centroides se vuelven linealmente independientes"
    ],
    "a": 0,
    "why": "Grafica WCSS vs K; el \"codo\" señala el balance óptimo entre compacidad del cluster y complejidad del modelo.",
    "leccion": {
      "concepto": "Al subir K, los grupos son más compactos. Si K es igual al número de datos, el error es cero pero inútil. Al graficar error vs K, se ve una curva como un brazo doblado: el punto del codo es donde agregar más grupos ya no mejora sustancialmente el modelo.",
      "regla": "Método del codo: identifica el valor de K donde la ganancia de compacidad (WCSS) empieza a mostrar rendimientos decrecientes.",
      "pasos": "Determinar K óptimo en K-Means = Método del Codo (Elbow Method)."
    },
    "subarea": "4.2 Minería de datos"
  },
  {
    "id": "d29",
    "area": "inteligente",
    "tema": "Métricas de evaluación: Recall (Sensibilidad) vs Precisión",
    "q": "En un sistema de detección de fraudes bancarios donde es crítico no dejar escapar ningún caso fraudulento, la métrica prioritaria a optimizar es:",
    "opts": [
      "Recall (Sensibilidad o Tasa de Verdaderos Positivos)",
      "Precisión (Precision)",
      "Especificidad"
    ],
    "a": 0,
    "why": "Recall = TP / (TP + FN); maximizarlo minimiza los Falsos Negativos (fraudes no detectados que se escapan).",
    "leccion": {
      "concepto": "Un Falso Negativo en fraude significa que un ladrón robó y el sistema dijo \"todo normal\". Para no dejar escapar a ningún culpable, necesitas un Recall altísimo, aunque a veces des falsas alarmas que luego se aclaran.",
      "regla": "Recall (Sensibilidad) = evitar Falsos Negativos (crítico en medicina y fraude). Precisión = evitar Falsas Alarmas (Falsos Positivos, ej. en spam).",
      "pasos": "No dejar escapar ningún caso positivo real = Recall."
    },
    "subarea": "4.2 Minería de datos"
  },
  {
    "id": "d30",
    "area": "inteligente",
    "tema": "Evaluación de modelos: Métrica F1-Score",
    "q": "La métrica F1-Score se define matemáticamente como:",
    "opts": [
      "La media armónica entre la Precisión y el Recall",
      "El promedio aritmético simple entre Verdaderos Positivos y Falsos Positivos",
      "El producto de la exactitud (Accuracy) por la sensibilidad"
    ],
    "a": 0,
    "why": "F1 = 2 × (Precisión × Recall) / (Precisión + Recall); castiga los desbalances extremos entre ambas métricas.",
    "leccion": {
      "concepto": "Si tienes 100% de precisión pero 2% de recall, el promedio normal daría un 51% engañoso. La media armónica F1 castiga duramente si una de las dos métricas es mediocre, premiando solo a los modelos equilibrados.",
      "regla": "F1-Score = Media armónica de Precisión y Recall. Ideal para datasets desbalanceados.",
      "pasos": "Media armónica entre Precision y Recall = F1-Score."
    },
    "subarea": "4.2 Minería de datos"
  },
  {
    "id": "d31",
    "area": "inteligente",
    "tema": "Reducción de dimensionalidad: Análisis de Componentes Principales (PCA)",
    "q": "El objetivo fundamental del Análisis de Componentes Principales (PCA) es:",
    "opts": [
      "Proyectar los datos en nuevos ejes ortogonales que maximizan la varianza retenida con menos dimensiones",
      "Clasificar las muestras mediante una combinación lineal de hiperplanos de soporte",
      "Eliminar los atributos que presenten correlación nula con la variable objetivo"
    ],
    "a": 0,
    "why": "Transforma variables correlacionadas en un conjunto menor de variables no correlacionadas (componentes principales).",
    "leccion": {
      "concepto": "Si tienes una tabla con 100 columnas, muchas están repetidas o correlacionadas. PCA rota los ejes en el espacio para encontrar las direcciones donde los datos varían más, permitiendo pasar de 100 variables a 3 sin perder casi información.",
      "regla": "PCA: técnica no supervisada de reducción de dimensionalidad que busca componentes ortogonales con máxima varianza.",
      "pasos": "Menos dimensiones conservando la máxima varianza = PCA."
    },
    "subarea": "4.2 Minería de datos"
  },
  {
    "id": "d32",
    "area": "inteligente",
    "tema": "Sistemas distribuidos: Teorema CAP de Brewer",
    "q": "En un sistema distribuido con partición de red inevitable (P), el Teorema CAP demuestra que se debe elegir entre:",
    "opts": [
      "Consistencia (C) o Disponibilidad (A)",
      "Caché (C) o Autenticación (A)",
      "Concurrencia (C) o Aislamiento (A)"
    ],
    "a": 0,
    "why": "Si se corta la comunicación entre nodos (partición), o rechazas peticiones para no dar datos desactualizados (C) o respondes con lo que tengas arriesgando inconsistencia (A).",
    "leccion": {
      "concepto": "En una red de servidores, los cables a veces fallan (Partición de red). Si el servidor de México no puede hablar con el de España, ante una consulta: ¿Responde con datos viejos (Disponibilidad) o rechaza la consulta hasta que vuelva la conexión (Consistencia)? No puedes tener ambas.",
      "regla": "Teorema CAP: En presencia de Partición (P), solo puedes garantizar Consistencia (CP) o Disponibilidad (AP).",
      "pasos": "Teorema CAP = Consistencia, Disponibilidad, Tolerancia a particiones."
    },
    "subarea": "4.3 Cómputo distribuido"
  },
  {
    "id": "d33",
    "area": "inteligente",
    "tema": "Sistemas distribuidos: Remote Procedure Call (RPC)",
    "q": "La tecnología RPC (Remote Procedure Call) permite a un desarrollador:",
    "opts": [
      "Invocar una función o método en un servidor remoto como si fuera una llamada local",
      "Transferir archivos completos mediante el protocolo FTP de forma segura",
      "Compilar aplicaciones sin contar con un entorno de desarrollo integrado"
    ],
    "a": 0,
    "why": "Abstrae la serialización de datos (marshaling) y la comunicación por sockets en una simple llamada a función.",
    "leccion": {
      "concepto": "En vez de armar peticiones HTTP manuales, escribir sockets y parsear JSON, con RPC llamas a calcularSaldo(idUsuario) exactamente igual que si estuviera en tu propia computadora, y el framework se encarga de llamar al servidor en la nube.",
      "regla": "RPC (ej. gRPC) = abstracción de ejecución remota transparente con interfaz de función local.",
      "pasos": "Llamar funciones en otra máquina como si fueran locales = RPC."
    },
    "subarea": "4.3 Cómputo distribuido"
  },
  {
    "id": "d34",
    "area": "inteligente",
    "tema": "Modelos de servicio en la nube: IaaS vs PaaS vs SaaS",
    "q": "Un servicio en la nube como Heroku o Google App Engine, donde el desarrollador solo sube su código y la plataforma gestiona el sistema operativo y escalabilidad, es un ejemplo de:",
    "opts": [
      "PaaS (Platform as a Service)",
      "IaaS (Infrastructure as a Service)",
      "SaaS (Software as a Service)"
    ],
    "a": 0,
    "why": "IaaS entrega máquinas virtuales en crudo; PaaS entrega el entorno de ejecución de código; SaaS entrega el software final listo para usar.",
    "leccion": {
      "concepto": "La analogía de la pizza: 1) IaaS (AWS EC2): te dan la cocina y el horno vacíos; tú instalas todo. 2) PaaS (Heroku): te dan la masa y la cocina lista; tú solo pones tus ingredientes (tu código). 3) SaaS (Gmail, Google Docs): vas a la pizzería y te sirven la pizza lista para comer.",
      "regla": "IaaS = infraestructura bruta (VMs, storage). PaaS = plataforma de ejecución para desarrolladores (subir código). SaaS = aplicación lista para usuario final.",
      "pasos": "Desplegar solo el código sin tocar sistema operativo = PaaS."
    },
    "subarea": "4.3 Cómputo distribuido"
  },
  {
    "id": "d35",
    "area": "inteligente",
    "tema": "Sistemas distribuidos: Balanceo de carga (Least Connections)",
    "q": "En un clúster distribuido, el algoritmo de balanceo de carga \"Least Connections\" asigna cada nueva petición entrante a:",
    "opts": [
      "El servidor que tenga la menor cantidad de conexiones activas en ese momento",
      "Los servidores siguiendo una rotación estricta por turnos según su dirección IP",
      "El servidor que tenga la mayor cantidad de memoria física instalada"
    ],
    "a": 0,
    "why": "Es ideal cuando las peticiones tienen tiempos de procesamiento muy desiguales, evitando sobrecargar servidores con conexiones pesadas pendientes.",
    "leccion": {
      "concepto": "Round Robin asigna 1 a 1 por turnos como repartir cartas. Pero si al servidor 1 le tocó una petición que tarda 1 hora, Round Robin le seguirá mandando gente. Least Connections mira la carga real: \"este servidor tiene solo 2 personas activas; mándale la nueva a él\".",
      "regla": "Round Robin = turnos ciegos. Least Connections = servidor con menos conexiones activas en tiempo real.",
      "pasos": "Menos conexiones activas actuales = Least Connections."
    },
    "subarea": "4.3 Cómputo distribuido"
  },
  {
    "id": "d36",
    "area": "inteligente",
    "tema": "Procesamiento masivo distribuido: Modelo MapReduce",
    "q": "En el modelo de programación distribuida MapReduce, la fase Map se encarga de:",
    "opts": [
      "Filtrar y transformar los datos brutos generando pares clave-valor intermedios en paralelo",
      "Consolidar y sumarizar todos los resultados en un único nodo maestro",
      "Cifrar las comunicaciones entre los racks del centro de datos"
    ],
    "a": 0,
    "why": "Los nodos de trabajo ejecutan Map sobre su fragmento local de datos; luego Shuffle agrupa por clave y Reduce agrega los valores.",
    "leccion": {
      "concepto": "Imagina contar votos de 100 millones de ciudadanos. Fase Map: pones a 100 personas, cada una cuenta su urna local y genera papelitos (\"candidato A: 1 voto\"). Fase Shuffle: se juntan todos los papelitos del candidato A. Fase Reduce: una persona suma todos los papelitos de A y da el gran total.",
      "regla": "MapReduce: Map = transforma y emite pares (clave, valor) en paralelo. Reduce = combina y agrega valores para cada clave.",
      "pasos": "Fase Map = generar pares clave-valor intermedios en paralelo."
    },
    "subarea": "4.3 Cómputo distribuido"
  },
  {
    "id": "d37",
    "area": "inteligente",
    "tema": "Representación del conocimiento: Redes semánticas y Marcos (Frames)",
    "q": "En inteligencia artificial simbólica, ¿qué mecanismo representa conceptos mediante estructuras con atributos (slots) y valores por defecto que pueden heredarse jerárquicamente?",
    "opts": [
      "Marcos (Frames)",
      "Regresión lineal simple",
      "K-Means"
    ],
    "a": 0,
    "why": "Los marcos (frames), propuestos por Marvin Minsky, organizan el conocimiento en registros con ranuras (slots), valores por defecto y herencia entre clases.",
    "leccion": {
      "concepto": "Un marco (frame) es similar a una clase/objeto: describe una entidad estereotipada (ej. \"Automóvil\") con atributos (ruedas=4, combustible) y permite heredar propiedades.",
      "regla": "Estructuras con slots y valores por defecto = Marcos (Frames). Grafos de nodos y aristas etiquetadas (\"es_un\", \"tiene\") = Redes semánticas.",
      "pasos": "Identifica las palabras clave \"atributos/slots\" y \"valores por defecto\" -> Marcos (Frames)."
    },
    "subarea": "4.1 Inteligencia artificial"
  },
  {
    "id": "d38",
    "area": "inteligente",
    "tema": "Sistemas basados en conocimiento: Arquitectura y componentes",
    "q": "En la arquitectura clásica de un sistema experto (basado en conocimiento), ¿qué componente aplica las reglas lógicas sobre los hechos conocidos para derivar nuevas conclusiones?",
    "opts": [
      "El motor de inferencia",
      "El balanceador de carga",
      "El analizador léxico"
    ],
    "a": 0,
    "why": "El motor de inferencia separa el mecanismo de razonamiento de la base de conocimiento (hechos y reglas), permitiendo encadenamiento hacia adelante o hacia atrás.",
    "leccion": {
      "concepto": "Un sistema experto tiene cuatro piezas clave: Base de conocimiento (reglas y hechos), Motor de inferencia (el razonador), Módulo de explicación y Adquisición de conocimiento.",
      "regla": "Base de conocimiento = qué sabe. Motor de inferencia = cómo razona para deducir conclusiones.",
      "pasos": "El componente que aplica reglas sobre hechos = Motor de inferencia."
    },
    "subarea": "4.1 Inteligencia artificial"
  },
  {
    "id": "d39",
    "area": "inteligente",
    "tema": "Reconocimiento de patrones: Matrices de semejanza y aprendizaje",
    "q": "En reconocimiento de patrones, al construir una matriz de semejanza (o disimilitud) entre n objetos usando una métrica simétrica como la distancia euclidiana, ¿qué propiedad cumple siempre la diagonal principal?",
    "opts": [
      "Todos los elementos de la diagonal representan la máxima similitud (o distancia 0) porque comparan cada objeto consigo mismo",
      "Todos los elementos de la diagonal son infinitos",
      "La diagonal contiene los pesos sinápticos de una red neuronal"
    ],
    "a": 0,
    "why": "La distancia de un objeto consigo mismo siempre es d(x, x) = 0 (y la similitud consigo mismo es máxima), además de que la matriz es simétrica: d(x, y) = d(y, x).",
    "leccion": {
      "concepto": "Una matriz de semejanza/disimilitud de tamaño n×n compara cada par de objetos del conjunto de datos para tareas como agrupamiento (clustering) o KNN.",
      "regla": "En una matriz de distancias: diagonal = 0 y matriz simétrica (M[i][j] = M[j][i]).",
      "pasos": "Comparar un objeto consigo mismo produce distancia 0 (máxima semejanza)."
    },
    "subarea": "4.2 Minería de datos"
  },
  {
    "id": "d40",
    "area": "inteligente",
    "tema": "Optimización: Programación lineal (función objetivo y restricciones)",
    "q": "Una fábrica desea maximizar su ganancia Z = 30x + 50y sujeta a límites de materia prima y horas máquina expresados como desigualdades lineales. ¿Qué técnica matemática modela y resuelve exactamente este problema?",
    "opts": [
      "Programación lineal (ej. método Simplex)",
      "Agrupamiento jerárquico aglomerativo",
      "Análisis de componentes principales (PCA)"
    ],
    "a": 0,
    "why": "La programación lineal optimiza (maximiza o minimiza) una función objetivo lineal sujeta a un conjunto de restricciones lineales.",
    "leccion": {
      "concepto": "Los problemas de optimización buscan el mejor valor posible de una función objetivo dentro de una región factible definida por restricciones.",
      "regla": "Función objetivo lineal + restricciones lineales = Programación Lineal (resuelta con Simplex o puntos interiores).",
      "pasos": "Maximizar Z = 30x + 50y con desigualdades lineales es la definición exacta de Programación Lineal."
    },
    "subarea": "4.1 Inteligencia artificial"
  },
  {
    "id": "d41",
    "area": "inteligente",
    "tema": "Optimización combinatoria: Algoritmos genéticos (metaheurísticas)",
    "q": "En un algoritmo genético aplicado a optimización combinatoria, ¿cuál es el propósito del operador de mutación?",
    "opts": [
      "Introducir diversidad aleatoria en la población para evitar quedar atrapado en óptimos locales",
      "Eliminar las restricciones del problema",
      "Garantizar convergencia en exactamente una iteración"
    ],
    "a": 0,
    "why": "Mientras la selección y el cruce explotan buenas soluciones existentes, la mutación explora nuevas regiones del espacio de búsqueda evitando convergencia prematura.",
    "leccion": {
      "concepto": "Los algoritmos genéticos imitan la evolución natural: Selección (sobreviven los más aptos), Cruce (combinan genes de padres) y Mutación (pequeños cambios aleatorios).",
      "regla": "Mutación = diversidad y escape de óptimos locales.",
      "pasos": "Sin mutación la población se vuelve idéntica y se estanca en un óptimo local."
    },
    "subarea": "4.1 Inteligencia artificial"
  },
  {
    "id": "d42",
    "area": "inteligente",
    "tema": "Minería de datos: Métodos de selección de variables (Filter vs Wrapper)",
    "q": "¿Cuál es la diferencia principal entre un método de selección de variables tipo Filter y uno tipo Wrapper?",
    "opts": [
      "Filter evalúa atributos con medidas estadísticas independientes del modelo, mientras que Wrapper evalúa subconjuntos entrenando el algoritmo predictivo",
      "Filter siempre crea variables nuevas sintéticas como PCA",
      "Wrapper no requiere etiquetas ni datos de entrenamiento"
    ],
    "a": 0,
    "why": "Los métodos Filter (correlación, chi-cuadrada, ganancia de información) son rápidos e independientes del clasificador; los Wrapper (Forward/Backward Selection) son más costosos pero optimizan el desempeño del modelo específico.",
    "leccion": {
      "concepto": "A diferencia de PCA (que extrae variables combinadas), la selección de variables elige un subconjunto de las características originales, mejorando interpretabilidad y reduciendo ruido.",
      "regla": "Filter = estadística rápida, independiente del modelo. Wrapper = evalúa subconjuntos usando el propio modelo. Embedded = selecciona durante el entrenamiento (ej. Lasso, árboles).",
      "pasos": "Filter = independiente del algoritmo; Wrapper = envuelve y entrena el algoritmo para medir desempeño."
    },
    "subarea": "4.2 Minería de datos"
  },
  {
    "id": "d43",
    "area": "inteligente",
    "tema": "Cómputo distribuido: Comunicación por paso de mensajes (MPI) vs memoria compartida",
    "q": "En un clúster de cómputo distribuido donde cada nodo posee su propia memoria física independiente, ¿qué paradigma de comunicación se utiliza para intercambiar datos entre procesos de distintos nodos?",
    "opts": [
      "Paso de mensajes (como MPI)",
      "Variables globales en memoria compartida sin red",
      "Interrupciones locales del reloj de un solo núcleo"
    ],
    "a": 0,
    "why": "En sistemas de memoria distribuida no existe un espacio físico de direcciones común, por lo que los procesos se coordinan enviando y recibiendo mensajes explícitos (ej. MPI_Send / MPI_Recv).",
    "leccion": {
      "concepto": "En un servidor multinúcleo los hilos comparten RAM (OpenMP / hilos POSIX). En un clúster de varias computadoras en red, cada máquina tiene su propia RAM y deben comunicarse por mensajes.",
      "regla": "Memoria compartida = OpenMP / hilos. Memoria distribuida (clúster) = Paso de mensajes (MPI).",
      "pasos": "Nodos con memoria física independiente -> Paso de mensajes (MPI)."
    },
    "subarea": "4.3 Cómputo distribuido"
  },
  {
    "id": "d44",
    "area": "inteligente",
    "tema": "Cómputo paralelo: Procesos e hilos y condiciones de carrera",
    "q": "Cuando múltiples hilos de un programa paralelo leen y modifican simultáneamente un mismo contador en memoria compartida sin sincronización, produciendo resultados impredecibles, ocurre:",
    "opts": [
      "Una condición de carrera (race condition)",
      "Una fragmentación interna de disco",
      "Un error de sintaxis en tiempo de compilación"
    ],
    "a": 0,
    "why": "El resultado depende del entrelazado no determinista de ejecución de los hilos; se previene protegiendo la sección crítica con mutex, semáforos u operaciones atómicas.",
    "leccion": {
      "concepto": "Si dos hilos leen contador=5 al mismo tiempo, ambos suman 1 y escriben 6, se pierde un incremento. Eso es una condición de carrera.",
      "regla": "Acceso concurrente sin sincronización a recurso compartido mutable = Condición de carrera (Race Condition).",
      "pasos": "Resultados impredecibles por acceso simultáneo sin candado = Condición de carrera."
    },
    "subarea": "4.3 Cómputo distribuido"
  },
  {
    "id": "d45",
    "area": "inteligente",
    "tipo": "inline_choice",
    "tema": "Reactivo de innovación (inline choice): Distancia euclidiana y clasificación KNN",
    "q": "En un problema de reconocimiento de patrones, la distancia euclidiana entre los vectores A = (1, 2) y B = (4, 6) es {{0}}. Si al clasificar un nuevo objeto con KNN (K = 1) sus vecinos más cercanos están a distancia 2 (clase Roja) y distancia 5 (clase Azul), el algoritmo asignará la clase {{1}}.",
    "huecos": [
      {
        "opts": [
          "3",
          "5",
          "7",
          "25"
        ],
        "a": 1
      },
      {
        "opts": [
          "Roja",
          "Azul",
          "Indeterminada",
          "Un promedio de ambas"
        ],
        "a": 0
      }
    ],
    "opts": [
      "5 y Roja"
    ],
    "a": 0,
    "why": "d(A,B) = √[(4−1)² + (6−2)²] = √(9 + 16) = √25 = 5. Con K=1, KNN asigna la etiqueta del vecino más próximo (menor distancia = 2 -> clase Roja).",
    "leccion": {
      "concepto": "La distancia euclidiana mide la similitud geométrica entre vectores de características y es la métrica clásica de KNN.",
      "regla": "d = √(Σ (xᵢ − yᵢ)²). En KNN con K=1 gana la clase del vecino con menor distancia.",
      "pasos": "Diferencias: (4−1)=3 y (6−2)=4 -> triángulo 3-4-5 -> distancia = 5. Menor distancia = 2 -> clase Roja."
    },
    "subarea": "4.2 Minería de datos"
  },
  {
    "id": "d46",
    "area": "inteligente",
    "tipo": "order",
    "tema": "Reactivo de innovación (order): Secuencia del proceso KDD",
    "q": "Ordene cronológicamente las cinco etapas del proceso KDD (Knowledge Discovery in Databases) desde los datos crudos hasta el conocimiento útil.",
    "opts": [
      "Selección de datos relevantes desde las fuentes",
      "Preprocesamiento y limpieza (ruido, duplicados y valores faltantes)",
      "Transformación y reducción (normalización, ingeniería de características)",
      "Minería de datos (aplicación de algoritmos para extraer patrones)",
      "Interpretación y evaluación de los patrones obtenidos"
    ],
    "a": 0,
    "orden_correcto": [
      0,
      1,
      2,
      3,
      4
    ],
    "why": "El flujo estándar KDD definido por Fayyad sigue exactamente: Selección -> Preprocesamiento -> Transformación -> Minería de datos -> Interpretación/Evaluación.",
    "leccion": {
      "concepto": "La minería de datos es solo una etapa dentro del proceso integral KDD para convertir datos crudos en conocimiento accionable.",
      "regla": "Orden KDD: Selección -> Preprocesamiento -> Transformación -> Minería -> Evaluación/Interpretación.",
      "pasos": "Primero se eligen los datos, luego se limpian, se transforman al formato del modelo, se minan patrones y finalmente se evalúan."
    },
    "subarea": "4.2 Minería de datos"
  },
  {
    "id": "d47",
    "area": "inteligente",
    "tipo": "choice2",
    "tema": "Reactivo de innovación (choice): Mitigación del sobreajuste (Overfitting)",
    "q": "Una red neuronal profunda alcanza 99% de exactitud en entrenamiento pero solo 68% en validación. Seleccione las DOS técnicas adecuadas para reducir este sobreajuste (overfitting).",
    "opts": [
      "Aplicar regularización (L1/L2) y/o Dropout durante el entrenamiento",
      "Incrementar la cantidad y diversidad de datos de entrenamiento (o usar aumento de datos y validación cruzada)",
      "Aumentar drásticamente el número de capas y neuronas sin regularización",
      "Entrenar durante muchas más épocas sobre el mismo conjunto pequeño hasta lograr pérdida cero",
      "Eliminar el conjunto de validación para usar esos datos sin evaluar generalización"
    ],
    "a": 0,
    "correctas": [
      0,
      1
    ],
    "why": "La regularización/Dropout restringe la complejidad efectiva del modelo y más datos diversos mejoran la generalización. Aumentar capacidad o épocas sin control empeora el overfitting.",
    "leccion": {
      "concepto": "El sobreajuste ocurre cuando el modelo memoriza ruido del conjunto de entrenamiento y pierde capacidad de generalizar a datos nuevos.",
      "regla": "Combatir overfitting: regularización (L1/L2), Dropout, Early Stopping, más datos y poda/menor complejidad.",
      "pasos": "Descarta acciones que aumenten memorización (más capas/épocas sin control) y elige regularización y más datos."
    },
    "subarea": "4.2 Minería de datos"
  },
  {
    "id": "d48",
    "area": "inteligente",
    "tipo": "inline_choice",
    "tema": "Reactivo de innovación (inline choice): Etapas de un sistema de inferencia difusa",
    "q": "En un controlador de lógica difusa tipo Mamdani, el proceso que transforma una entrada numérica exacta (crisp) en grados de pertenencia mediante funciones de membresía se llama {{0}}, mientras que la etapa final que convierte el conjunto difuso agregado en un valor numérico concreto de salida (por ejemplo, usando el centroide) se llama {{1}}.",
    "huecos": [
      {
        "opts": [
          "fuzzificación",
          "defuzzificación",
          "backpropagation",
          "normalización Z-Score"
        ],
        "a": 0
      },
      {
        "opts": [
          "fuzzificación",
          "defuzzificación",
          "tokenización",
          "agrupamiento jerárquico"
        ],
        "a": 1
      }
    ],
    "opts": [
      "fuzzificación y defuzzificación"
    ],
    "a": 0,
    "why": "Un sistema difuso sigue el flujo: entrada crisp -> fuzzificación -> motor de inferencia (reglas SI-ENTONCES) -> defuzzificación -> salida crisp.",
    "leccion": {
      "concepto": "La lógica difusa permite razonar con conceptos graduales (ej. temperatura \"tibia\") mapeando valores reales al intervalo [0, 1].",
      "regla": "Crisp -> Difuso = Fuzzificación. Difuso -> Crisp (centroide) = Defuzzificación.",
      "pasos": "Asocia la entrada a funciones de membresía con fuzzificación y la salida numérica final con defuzzificación."
    },
    "subarea": "4.1 Inteligencia artificial"
  },
  {
    "id": "d49",
    "area": "inteligente",
    "tipo": "choice2",
    "tema": "Reactivo de innovación (choice): Propiedades de heurísticas en búsqueda A*",
    "q": "Respecto al algoritmo de búsqueda informada A* con función f(n) = g(n) + h(n), seleccione las DOS afirmaciones correctas.",
    "opts": [
      "Si la heurística h(n) es admisible (nunca sobreestima el costo real restante), A* en búsqueda en árbol garantiza encontrar la solución óptima",
      "Si h(n) es consistente (cumple h(n) ≤ c(n, n') + h(n')), entonces también es admisible y garantiza optimalidad en búsqueda en grafos",
      "Si h(n) sobreestima el costo real por un factor de 10, A* sigue garantizando siempre el camino óptimo",
      "A* ignora el costo acumulado g(n) y solo evalúa h(n)",
      "Cuando h(n) = 0 para todo nodo, A* se comporta exactamente igual que búsqueda en profundidad (DFS)"
    ],
    "a": 0,
    "correctas": [
      0,
      1
    ],
    "why": "Una heurística admisible asegura optimalidad en árboles y una consistente (que implica admisibilidad) asegura optimalidad en grafos sin reexpandir nodos. Si h(n)=0, A* equivale a búsqueda de costo uniforme/Dijkstra, no a DFS.",
    "leccion": {
      "concepto": "A* combina el costo ya recorrido g(n) con una estimación optimista h(n) hacia la meta.",
      "regla": "Admisible: h(n) ≤ h*(n). Consistente: h(n) ≤ c(n,n') + h(n'). Consistencia implica admisibilidad.",
      "pasos": "Descarta sobreestimación, ignorar g(n) (eso es Greedy Best-First) y confundir h=0 con DFS."
    },
    "subarea": "4.1 Inteligencia artificial"
  },
  {
    "id": "d50",
    "area": "inteligente",
    "tipo": "order",
    "tema": "Reactivo de innovación (order): Ciclo evolutivo de un Algoritmo Genético",
    "q": "Ordene secuencialmente las etapas principales de una iteración de un Algoritmo Genético para optimización combinatoria.",
    "opts": [
      "Generar la población inicial de individuos (cromosomas candidatos)",
      "Evaluar la aptitud (fitness) de cada individuo según la función objetivo",
      "Seleccionar los padres con mejor aptitud (ej. ruleta o torneo)",
      "Aplicar operadores de cruce (crossover) y mutación para crear descendencia",
      "Formar la nueva generación y repetir hasta cumplir el criterio de paro"
    ],
    "a": 0,
    "orden_correcto": [
      0,
      1,
      2,
      3,
      4
    ],
    "why": "Todo algoritmo genético sigue el ciclo evolutivo: población inicial -> evaluación de fitness -> selección -> cruce y mutación -> reemplazo generacional.",
    "leccion": {
      "concepto": "Los algoritmos genéticos son metaheurísticas inspiradas en la evolución natural para explorar espacios de búsqueda enormes.",
      "regla": "Ciclo genético: Inicializar -> Evaluar fitness -> Seleccionar -> Cruzar/Mutar -> Reemplazar.",
      "pasos": "No puedes seleccionar sin evaluar fitness primero, ni cruzar sin haber seleccionado padres."
    },
    "subarea": "4.1 Inteligencia artificial"
  },
  {
    "id": "d51",
    "area": "inteligente",
    "grupo_id": "caso_int_ml",
    "tema": "Multirreactivo (Cómputo inteligente): Cálculo de Precisión y Recall en matriz de confusión",
    "texto": "CASO DE ESTUDIO (Evaluación de clasificador de fraude): Un modelo de aprendizaje supervisado evalúa 1,000 transacciones bancarias (50 fraudulentas reales y 950 legítimas) y produce la siguiente matriz de confusión: Verdaderos Positivos (VP) = 40, Falsos Negativos (FN) = 10, Falsos Positivos (FP) = 10, Verdaderos Negativos (VN) = 940.",
    "q": "Con base en la matriz de confusión del caso, ¿cuál es el valor de Precisión (Precision) y Sensibilidad (Recall) para la clase fraude?",
    "opts": [
      "Precisión = 0.80 y Recall = 0.80",
      "Precisión = 0.98 y Recall = 0.80",
      "Precisión = 0.40 y Recall = 0.94"
    ],
    "a": 0,
    "why": "Precisión = VP / (VP + FP) = 40 / (40 + 10) = 0.80. Recall = VP / (VP + FN) = 40 / (40 + 10) = 0.80. (0.98 corresponde a la Exactitud global = 980/1000).",
    "leccion": {
      "concepto": "La matriz de confusión permite calcular métricas específicas para la clase positiva que revelan el desempeño real más allá de la exactitud global.",
      "regla": "Precisión = VP/(VP+FP) | Recall = VP/(VP+FN) | Exactitud = (VP+VN)/Total.",
      "pasos": "Sustituye VP=40, FP=10, FN=10: tanto Precisión como Recall dan 40/50 = 0.80."
    },
    "subarea": "4.2 Minería de datos"
  },
  {
    "id": "d52",
    "area": "inteligente",
    "grupo_id": "caso_int_ml",
    "tema": "Multirreactivo (Cómputo inteligente): Paradoja de la exactitud en clases desbalanceadas",
    "texto": "CASO DE ESTUDIO (Evaluación de clasificador de fraude): Un modelo de aprendizaje supervisado evalúa 1,000 transacciones bancarias (50 fraudulentas reales y 950 legítimas) y produce la siguiente matriz de confusión: Verdaderos Positivos (VP) = 40, Falsos Negativos (FN) = 10, Falsos Positivos (FP) = 10, Verdaderos Negativos (VN) = 940.",
    "q": "¿Por qué en este problema de detección de fraude (5% positivos, 95% negativos) la exactitud global (Accuracy) por sí sola es una métrica insuficiente?",
    "opts": [
      "Porque un modelo trivial que clasifique todas las transacciones como legítimas obtendría 95% de exactitud sin detectar ningún fraude (Recall = 0%)",
      "Porque la exactitud solo puede calcularse en algoritmos de agrupamiento no supervisado",
      "Porque la exactitud siempre devuelve valores mayores a 1 cuando hay muchos verdaderos negativos"
    ],
    "a": 0,
    "why": "Con clases desbalanceadas (95% negativos), predecir siempre la clase mayoritaria logra 95% de exactitud siendo completamente inútil; por ello se usan Precisión, Recall, F1-Score o AUC-PR.",
    "leccion": {
      "concepto": "En datasets desbalanceados (fraude, diagnóstico médico, intrusiones), la exactitud enmascara fallos graves sobre la clase minoritaria.",
      "regla": "Clases desbalanceadas -> priorizar Recall, Precisión y F1-Score (no confiar solo en Accuracy).",
      "pasos": "Calcula qué pasaría si el modelo dijera \"no fraude\" a todo: acertaría 950/1000 = 95%, pero fallaría 100% de los fraudes."
    },
    "subarea": "4.2 Minería de datos"
  },
  {
    "id": "d53",
    "area": "inteligente",
    "subarea": "4.3 Cómputo distribuido",
    "tema": "Replicación de datos: intersección de cuórums",
    "q": "Un registro se replica en cinco nodos. Una escritura se confirma cuando tres réplicas la almacenan. ¿Cuántas réplicas distintas como mínimo debe consultar una lectura para que al menos una pertenezca al conjunto que confirmó la escritura?",
    "opts": [
      "Dos réplicas",
      "Cuatro réplicas",
      "Tres réplicas"
    ],
    "a": 2,
    "why": "Fuera del grupo de tres réplicas que confirmó la escritura quedan dos. Una lectura de dos podría consultar solo esas dos. Toda selección de tres incluye al menos una del grupo de escritura.",
    "leccion": {
      "concepto": "Un cuórum es el conjunto de réplicas cuya participación exige una operación. Los conjuntos de lectura y escritura pueden solaparse aunque consulten nodos distintos.",
      "regla": "Si N es el número de réplicas, R el tamaño del cuórum de lectura y W el de escritura, R + W > N garantiza una intersección.",
      "pasos": "Con N = 5 y W = 3, resuelve R + 3 > 5. El menor entero que cumple la desigualdad es 3."
    }
  },
  {
    "id": "e01",
    "area": "lenguaje",
    "grupo_id": "lect_brecha",
    "tema": "Comprensión lectora: Identificación de la idea central",
    "texto": "La brecha digital no se reduce únicamente conectando escuelas. Un estudio reciente mostró que, aun con internet disponible, los estudiantes de comunidades rurales utilizaban la red principalmente para entretenimiento, mientras que sus pares urbanos la empleaban para buscar información académica y tomar cursos. La diferencia no estaba en el acceso, sino en las habilidades y en el acompañamiento con que contaban.",
    "q": "¿Cuál es la idea central del texto?",
    "opts": [
      "El acceso a internet es la única causa de la brecha digital",
      "La brecha digital también depende de habilidades y acompañamiento, no solo de conectividad",
      "Los estudiantes rurales usan menos internet que los urbanos"
    ],
    "a": 1,
    "why": "El texto contrasta acceso igual con usos distintos y atribuye la diferencia a habilidades y acompañamiento.",
    "leccion": {
      "concepto": "La idea central es la tesis principal que el autor defiende en todo el párrafo. No es un detalle secundario ni una frase aislada, sino la conclusión que engloba todo el mensaje.",
      "regla": "Estrategia EGEL para idea central: descarta opciones demasiado absolutistas (\"la única causa\"), falsas o que sean solo un dato secundario (ej. \"los rurales usan menos\").",
      "pasos": "El autor dice: conectar no basta; la brecha real son las habilidades y el acompañamiento."
    },
    "subarea": "5.1 Comprensión lectora"
  },
  {
    "id": "e02",
    "area": "lenguaje",
    "grupo_id": "lect_brecha",
    "tema": "Comprensión lectora: Inferencia lógica",
    "texto": "La brecha digital no se reduce únicamente conectando escuelas. Un estudio reciente mostró que, aun con internet disponible, los estudiantes de comunidades rurales utilizaban la red principalmente para entretenimiento, mientras que sus pares urbanos la empleaban para buscar información académica y tomar cursos. La diferencia no estaba en el acceso, sino en las habilidades y en el acompañamiento con que contaban.",
    "q": "Del texto se infiere que la solución más completa sería:",
    "opts": [
      "Instalar más antenas de internet en zonas rurales",
      "Acompañar la conectividad con formación en habilidades digitales",
      "Prohibir el uso de internet para entretenimiento"
    ],
    "a": 1,
    "why": "Si la diferencia está en habilidades y acompañamiento, la política debe cubrir ambos factores.",
    "leccion": {
      "concepto": "Una inferencia es una deducción lógica no dicha con palabras exactas, pero que se desprende inevitablemente de las premisas planteadas por el autor.",
      "regla": "Si el autor demostró que tener antena no resolvió el problema porque faltaban habilidades y acompañamiento, la solución lógica debe incluir esa capacitación.",
      "pasos": "Deducción directa de la causa raíz: Conectividad + Capacitación."
    },
    "subarea": "5.1 Comprensión lectora"
  },
  {
    "id": "e03",
    "area": "lenguaje",
    "grupo_id": "lect_brecha",
    "tema": "Estructura textual: Marcadores discursivos de contraste",
    "texto": "La brecha digital no se reduce únicamente conectando escuelas. Un estudio reciente mostró que, aun con internet disponible, los estudiantes de comunidades rurales utilizaban la red principalmente para entretenimiento, mientras que sus pares urbanos la empleaban para buscar información académica y tomar cursos. La diferencia no estaba en el acceso, sino en las habilidades y en el acompañamiento con que contaban.",
    "q": "La expresión \"no estaba en el acceso, sino en las habilidades\" cumple la función de:",
    "opts": [
      "Corregir una idea previa y precisar la causa real",
      "Resumir el objetivo del estudio",
      "Introducir un ejemplo que ilustra el acceso"
    ],
    "a": 0,
    "why": "La estructura \"no… sino…\" descarta la explicación esperada y propone la verdadera.",
    "leccion": {
      "concepto": "La fórmula retórica \"no X, sino Y\" se llama estructura adversativa excluyente: sirve para rechazar una creencia común equivocada (X) y sustituirla de inmediato por la causa verdadera (Y).",
      "regla": "\"No... sino...\" = refutar una suposición errónea y posicionar la afirmación correcta.",
      "pasos": "Rechaza el acceso como causa y precisa que la causa son las habilidades."
    },
    "subarea": "5.1 Comprensión lectora"
  },
  {
    "id": "e04",
    "area": "lenguaje",
    "tema": "Redacción indirecta: Dequeísmo",
    "q": "¿Cuál oración está redactada correctamente?",
    "opts": [
      "Pienso de que el examen será difícil.",
      "Pienso que el examen será difícil.",
      "Pienso de que el examen será difícil de aprobar."
    ],
    "a": 1,
    "why": "El verbo \"pensar\" no rige la preposición \"de\": se dice \"pienso que\".",
    "leccion": {
      "concepto": "El dequeísmo es el vicio de meter \"de\" antes de \"que\" cuando el verbo no lo pide (ej. decir *\"creo de que\"* o *\"pienso de que\"*).",
      "regla": "Truco infalible de Ceneval: sustituye todo lo que sigue al verbo por \"ESO\" y haz la pregunta: \"¿Qué pienso?\" -> \"Pienso ESO\" (correcto: pienso que). Si dijeras \"¿De qué pienso?\" sonaría disparatado.",
      "pasos": "Pensar algo (no pensar de algo) -> \"Pienso que\"."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e05",
    "area": "lenguaje",
    "tema": "Concordancia gramatical: Verbos impersonales (Haber)",
    "q": "¿Cuál oración presenta concordancia correcta?",
    "opts": [
      "Habían muchas personas en la sala.",
      "Había muchas personas en la sala.",
      "Hubieron muchas personas en la sala."
    ],
    "a": 1,
    "why": "Con el verbo haber impersonal, el verbo se mantiene en singular: \"había muchas personas\".",
    "leccion": {
      "concepto": "Cuando el verbo \"haber\" expresa existencia (\"hay gente\"), es impersonal: NO tiene sujeto. Lo que le sigue (\"muchas personas\") es objeto directo, no sujeto, por lo que el verbo JAMÁS se pluraliza.",
      "regla": "Regla de oro de Ceneval: \"Había\", \"hubo\" y \"habrá\" SIEMPRE van en singular. Decir *\"habían personas\"* o *\"hubieron problemas\"* es un error gramatical grave.",
      "pasos": "Haber impersonal siempre en singular: \"Había muchas personas\"."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e06",
    "area": "lenguaje",
    "tema": "Conectores lógicos: Conectores de contraste y concesión",
    "q": "Complete correctamente: \"Aprobó el examen, ___ no había estudiado lo suficiente.\"",
    "opts": [
      "aunque",
      "por lo tanto",
      "porque"
    ],
    "a": 0,
    "why": "La relación es de contraste, no de consecuencia ni de causa.",
    "leccion": {
      "concepto": "El conector lógico debe reflejar la relación semántica real entre las ideas: 1) \"aunque\" introduce una objeción que no impide el hecho (concesivo/contraste), 2) \"por lo tanto\" es consecuencia, 3) \"porque\" es causa.",
      "regla": "Aprobar sin estudiar es una contradicción o contraste superado -> conector concesivo \"aunque\".",
      "pasos": "No es consecuencia ni causa; es una relación de contraste = \"aunque\"."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e07",
    "area": "lenguaje",
    "tema": "Ortografía de grafías dudosas: \"A través\"",
    "q": "¿Cuál opción está escrita correctamente?",
    "opts": [
      "A travéz de la ventana",
      "A través de la ventana",
      "Atravez de la ventana"
    ],
    "a": 1,
    "why": "La forma correcta es \"a través\", con acento en la e y separada.",
    "leccion": {
      "concepto": "La locución preposicional \"a través\" siempre se escribe en dos palabras separadas, con \"s\" final y con tilde en la \"é\" por ser palabra aguda terminada en s.",
      "regla": "\"A través\": siempre separado, siempre con \"s\", siempre con tilde en la \"é\". (\"Travesía\" deriva de \"través\", de la misma familia léxica).",
      "pasos": "Descarta las opciones con \"z\" o pegadas: la única válida es \"A través\"."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e08",
    "area": "lenguaje",
    "tema": "Puntuación: Enumeraciones y conjunción copulativa",
    "q": "¿Qué oración está puntuada correctamente?",
    "opts": [
      "Compré pan, leche y café.",
      "Compré pan, leche, y café.",
      "Compré, pan, leche y café."
    ],
    "a": 0,
    "why": "En una enumeración, la conjunción \"y\" sustituye a la coma final del último elemento.",
    "leccion": {
      "concepto": "En español, los elementos de una lista se separan con comas, pero el último elemento se enlaza con la conjunción \"y\" (o \"e\"), la cual reemplaza a la coma. No se usa la coma oxford del inglés en enumeraciones simples.",
      "regla": "Estructura correcta: A, B y C. No se pone coma antes de la \"y\" en listas simples, ni se pone coma entre el verbo y el primer elemento.",
      "pasos": "Forma limpia: \"Compré pan, leche y café.\""
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e09",
    "area": "lenguaje",
    "tema": "Registro lingüístico: Registro formal en correo académico",
    "q": "En un correo a un profesor, ¿cuál opción usa el registro adecuado?",
    "opts": [
      "Oye, ¿me pasas el archivo?",
      "¿Podría compartirme el archivo, por favor?",
      "Pásame el archivo ya."
    ],
    "a": 1,
    "why": "El registro formal académico requiere cortesía y tratamiento de usted.",
    "leccion": {
      "concepto": "La comunicación profesional y académica exige adecuar el registro: respeto a la jerarquía, fórmulas de cortesía condicional (\"¿podría...?\"), fórmulas de agradecimiento y tratamiento formal.",
      "regla": "En el EGEL descarta siempre opciones con tuteo informal (\"oye\", \"pásame\"), imperativos agresivos o coloquialismos.",
      "pasos": "Tono respetuoso y formal con fórmula de cortesía: \"¿Podría compartirme el archivo, por favor?\"."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e10",
    "area": "lenguaje",
    "tema": "Ortografía: Los cuatro \"porqués\"",
    "q": "¿En cuál oración \"porqué\" está usado correctamente?",
    "opts": [
      "No entiendo el porqué de su decisión.",
      "No entiendo porqué tomó esa decisión.",
      "No entiendo el por qué de su decisión."
    ],
    "a": 0,
    "why": "\"Porqué\" es sustantivo y lleva artículo: \"el porqué\". Como interrogativo se escribe \"por qué\".",
    "leccion": {
      "concepto": "\"Porqué\" (junto y con tilde) es un sustantivo sinónimo de \"la razón\", \"el motivo\" o \"la causa\", y va precedido de un artículo (el porqué, un porqué).",
      "regla": "1) porqué = sustantivo (\"el motivo\"). 2) por qué = pregunta (\"¿Por qué viniste?\"). 3) porque = respuesta o causa (\"Vine porque quise\"). 4) por que = relativo (\"la razón por [la] que vino\").",
      "pasos": "Lleva artículo \"el\" y equivale a \"el motivo\" -> \"el porqué\"."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e11",
    "area": "lenguaje",
    "tema": "Tipología textual: Propósito comunicativo persuasivo",
    "q": "El propósito de un texto que busca convencer al lector de adoptar una postura es:",
    "opts": [
      "Narrar una secuencia de hechos",
      "Persuadir mediante argumentos",
      "Describir un objeto con detalle"
    ],
    "a": 1,
    "why": "La función persuasiva o apelativa busca influir en la opinión del receptor con razones.",
    "leccion": {
      "concepto": "Los textos argumentativos (como un ensayo, editorial o propuesta técnica) tienen como función principal convencer o persuadir al lector de que la postura defendida es la correcta.",
      "regla": "Narrativo = contar una historia en el tiempo. Descriptivo = decir cómo es algo. Argumentativo = persuadir o convencer con razones.",
      "pasos": "\"Convencer / adoptar una postura\" = Persuadir mediante argumentos."
    },
    "subarea": "5.1 Comprensión lectora"
  },
  {
    "id": "e12",
    "area": "lenguaje",
    "tema": "Sintaxis: Uso indebido del gerundio de posterioridad",
    "q": "Una técnica entregó un informe el lunes. El viernes se inscribió en un curso ajeno al informe. ¿Qué oración expresa con claridad esa cronología?",
    "opts": [
      "El lunes entregó el informe, inscribiéndose el viernes en el curso.",
      "El lunes entregó el informe y el viernes se inscribió en el curso.",
      "Habiéndose inscrito el viernes en el curso, entregó el informe el lunes anterior."
    ],
    "a": 1,
    "why": "Los verbos coordinados expresan dos acciones independientes en el orden indicado. El gerundio compuesto de la tercera opción invierte la relación temporal.",
    "leccion": {
      "concepto": "El gerundio puede expresar simultaneidad, sucesión inmediata o una consecuencia lógica. Aquí median varios días y ninguno de los dos hechos explica el otro.",
      "regla": "Cuando las acciones están separadas y carecen de vínculo lógico, usa verbos conjugados para expresar la secuencia.",
      "pasos": "Localiza qué ocurrió el lunes y qué ocurrió el viernes. Verifica que la redacción preserve ese orden."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e13",
    "area": "lenguaje",
    "tema": "Comprensión lectora técnica: Tesis en ciberseguridad",
    "texto": "La inminente llegada de computadoras cuánticas comercialmente viables amenaza con volver obsoleta la criptografía asimétrica moderna. Algoritmos como RSA y curvas elípticas, que protegen desde transacciones bancarias hasta secretos de Estado, se basan en la dificultad de factorizar números enteros gigantes, una tarea trivial para el algoritmo cuántico de Shor. Si bien las máquinas con tolerancia a fallas aún tardarán años, la transición a la criptografía poscuántica no puede postergarse: los adversarios ya almacenan hoy tráfico cifrado a la espera de descifrarlo mañana.",
    "q": "¿Cuál es la tesis central defendida por el autor?",
    "opts": [
      "La migración a estándares criptográficos poscuánticos debe iniciarse de inmediato para mitigar el almacenamiento preventivo de datos",
      "Las computadoras cuánticas actuales ya han descifrado todos los algoritmos de curvas elípticas",
      "El algoritmo de Shor es una amenaza teórica que no afectará a los bancos comerciales"
    ],
    "a": 0,
    "why": "El autor enfatiza que aunque las máquinas tarden, la transición es urgente hoy porque los atacantes ya capturan tráfico cifrado.",
    "leccion": {
      "concepto": "La tesis es la conclusión imperativa a la que llega el texto: el mensaje principal que el autor quiere que te lleves a casa.",
      "regla": "Fíjate en las oraciones conclusivas de cierre: \"la transición a la criptografía poscuántica no puede postergarse\".",
      "pasos": "La urgencia de migrar hoy ante la captura preventiva de datos = Tesis central."
    },
    "subarea": "5.1 Comprensión lectora"
  },
  {
    "id": "e14",
    "area": "lenguaje",
    "tema": "Comprensión lectora técnica: Inferencia en texto cuántico",
    "texto": "La inminente llegada de computadoras cuánticas comercialmente viables amenaza con volver obsoleta la criptografía asimétrica moderna. Algoritmos como RSA y curvas elípticas, que protegen desde transacciones bancarias hasta secretos de Estado, se basan en la dificultad de factorizar números enteros gigantes, una tarea trivial para el algoritmo cuántico de Shor. Si bien las máquinas con tolerancia a fallas aún tardarán años, la transición a la criptografía poscuántica no puede postergarse: los adversarios ya almacenan hoy tráfico cifrado a la espera de descifrarlo mañana.",
    "q": "A partir del texto, se infiere lógicamente que:",
    "opts": [
      "La información confidencial con valor a largo plazo capturada hoy perderá su secreto en el futuro si no se protege",
      "El algoritmo de Shor no funciona con números primos",
      "Las computadoras cuánticas sustituirán a los teléfonos móviles en el corto plazo"
    ],
    "a": 0,
    "why": "Si los atacantes almacenan tráfico hoy para descifrarlo mañana, los datos cuya vigencia supere ese lapso quedarán expuestos.",
    "leccion": {
      "concepto": "La técnica de ataque mencionada se llama \"Harvest Now, Decrypt Later\" (Cosecha hoy, descifra después). La deducción lógica es que cualquier secreto que deba durar 10 o 20 años está en riesgo hoy.",
      "regla": "Una inferencia no inventa datos extravagantes (como teléfonos cuánticos), sino que extiende la consecuencia lógica del texto.",
      "pasos": "Deducción válida: datos capturados hoy perderán confidencialidad futura."
    },
    "subarea": "5.1 Comprensión lectora"
  },
  {
    "id": "e15",
    "area": "lenguaje",
    "tema": "Comprensión lectora: Propósito comunicativo en Inteligencia Artificial",
    "texto": "El uso de sistemas automatizados de reclutamiento ha prometido neutralidad en los procesos de selección laboral. Sin embargo, al ser alimentados con diez años de contrataciones históricas donde predominaron varones en cargos directivos, los modelos aprendieron a penalizar currículos que incluían palabras asociadas a mujeres o universidades femeninas. La neutralidad matemática es una quimera si los algoritmos no son auditados activamente frente a los sesgos sociales inscritos en los datos de entrenamiento.",
    "q": "El propósito comunicativo del fragmento es:",
    "opts": [
      "Advertir sobre el riesgo de perpetuar sesgos históricos mediante modelos de IA no auditados",
      "Promover el despido de profesionales de recursos humanos para abaratar costos",
      "Demostrar que los algoritmos matemáticos son intrínsecamente infalibles y neutros"
    ],
    "a": 0,
    "why": "El autor expone un caso real de sesgo algorítmico para alertar sobre la necesidad de auditar los datos de entrenamiento.",
    "leccion": {
      "concepto": "Para identificar el propósito comunicativo, pregúntate: \"¿Para qué escribió esto el autor?\". En este caso, desmonta el mito de la neutralidad de la IA para encender una alarma ética sobre el sesgo.",
      "regla": "El autor critica la supuesta neutralidad (\"es una quimera\") y exige auditorías activas -> Propósito de advertencia.",
      "pasos": "Advertir sobre los sesgos inscritos en los datos de entrenamiento."
    },
    "subarea": "5.1 Comprensión lectora"
  },
  {
    "id": "e16",
    "area": "lenguaje",
    "tema": "Comprensión lectora: Significado en contexto",
    "texto": "El uso de sistemas automatizados de reclutamiento ha prometido neutralidad en los procesos de selección laboral. Sin embargo, al ser alimentados con diez años de contrataciones históricas donde predominaron varones en cargos directivos, los modelos aprendieron a penalizar currículos que incluían palabras asociadas a mujeres o universidades femeninas. La neutralidad matemática es una quimera si los algoritmos no son auditados activamente frente a los sesgos sociales inscritos en los datos de entrenamiento.",
    "q": "En el texto, la palabra \"quimera\" se utiliza en el sentido de:",
    "opts": [
      "Una ilusión o fantasía inalcanzable",
      "Un algoritmo matemático altamente optimizado",
      "Un monstruo mitológico que destruye servidores"
    ],
    "a": 0,
    "why": "\"Quimera\" se usa en sentido figurado para señalar que la neutralidad matemática absoluta es un mito irrealizable.",
    "leccion": {
      "concepto": "En el lenguaje culto y académico, \"quimera\" significa algo que se imagina o promete como posible pero que en realidad es una ilusión irrealizable.",
      "regla": "Sustituye la palabra por la opción: \"La neutralidad matemática es una ilusión inalcanzable si...\". Tiene perfecto sentido.",
      "pasos": "Quimera = ilusión o sueño imposible en este contexto."
    },
    "subarea": "5.1 Comprensión lectora"
  },
  {
    "id": "e17",
    "area": "lenguaje",
    "tema": "Redacción indirecta: Corrección de dequeísmo",
    "q": "Seleccione la oración que evita el vicio del dequeísmo:",
    "opts": [
      "El líder técnico señaló que el servidor superaba la capacidad de memoria.",
      "El líder técnico señaló de que el servidor superaba la capacidad de memoria.",
      "El líder técnico concluyó de que el código no era óptimo."
    ],
    "a": 0,
    "why": "El verbo \"señalar\" es transitivo y rige complemento directo sin la preposición \"de\" (\"señaló que...\").",
    "leccion": {
      "concepto": "Verbos transitivos como señalar, indicar, concluir, pensar, opinar o creer rigen complemento directo (¿Qué señaló? Señaló QUE...). Anteponerles \"de\" constituye dequeísmo.",
      "regla": "Aplica el truco de sustitución por \"eso\": \"¿Qué señaló el líder?\" -> \"Señaló eso\" (no *\"de eso\"*). La preposición \"de\" sobra.",
      "pasos": "La opción correcta sin dequeísmo es: \"Señaló que el servidor...\""
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e18",
    "area": "lenguaje",
    "tema": "Redacción indirecta: Corrección de queísmo",
    "q": "Seleccione la oración redactada correctamente que evita el queísmo:",
    "opts": [
      "El equipo se percató de que la base de datos estaba desincronizada.",
      "El equipo se percató que la base de datos estaba desincronizada.",
      "El equipo se percató en que la base de datos estaba desincronizada."
    ],
    "a": 0,
    "why": "El verbo pronominal \"percatarse\" exige obligatoriamente la preposición \"de\" (percatarse de algo); omitirla es queísmo.",
    "leccion": {
      "concepto": "El queísmo es el error contrario al dequeísmo: consiste en BORRAR la preposición \"de\" en verbos que sí la necesitan a la fuerza (como acordarse de, darse cuenta de, percatarse de, estar seguro de).",
      "regla": "Prueba infalible: ¿De qué se percató el equipo? -> Se percató DE que... Quitar el \"de\" es queísmo incorrecto.",
      "pasos": "Percatarse DE algo -> \"Se percató de que\"."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e19",
    "area": "lenguaje",
    "tema": "Concordancia gramatical: Sustantivos colectivos",
    "q": "¿Cuál oración presenta concordancia correcta entre sujeto y verbo?",
    "opts": [
      "El equipo técnico aprobó las pruebas de seguridad antes del despliegue.",
      "El equipo técnico aprobaron las pruebas de seguridad antes del despliegue.",
      "El equipo técnico han aprobado ayer las pruebas de seguridad."
    ],
    "a": 0,
    "why": "Un sustantivo colectivo singular sin complemento plural (\"El equipo técnico\") exige obligatoriamente el verbo en singular (\"aprobó\").",
    "leccion": {
      "concepto": "Según el DPD (§4.7), cuando el sujeto es un sustantivo colectivo en singular sin complemento \"de + plural\" (ej. \"el equipo\", \"el personal\", \"la plantilla\"), el verbo debe ir siempre en singular.",
      "regla": "Sustantivo colectivo singular sin complemento plural -> verbo estrictamente en singular: \"El equipo técnico aprobó\".",
      "pasos": "Aunque un equipo se componga de varias personas, gramaticalmente \"El equipo\" es singular -> \"aprobó\"."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e20",
    "area": "lenguaje",
    "tema": "Concordancia gramatical: Verbo impersonal \"Haber\"",
    "q": "Identifique la oración redactada correctamente:",
    "opts": [
      "Hubo varios intentos fallidos antes de desplegar el parche.",
      "Hubieron varios intentos fallidos antes de desplegar el parche.",
      "Habían habido varios intentos fallidos en el servidor."
    ],
    "a": 0,
    "why": "En el sentido de existir u ocurrir, haber es impersonal y se conjuga en tercera persona del singular, también en tiempos compuestos.",
    "leccion": {
      "concepto": "En «hubo varios intentos», la cantidad de intentos no cambia la forma del verbo impersonal.",
      "regla": "Para expresar existencia se escribe «había tres servidores», «ha habido averías» o «habrá dos convocatorias».",
      "pasos": "Descarta inmediatamente cualquier opción que use \"hubieron\" o \"habían\" de existencia."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e21",
    "area": "lenguaje",
    "tema": "Sintaxis: Corrección del gerundio de posterioridad",
    "q": "¿Qué opción narra, mediante dos verbos conjugados, la falla del servidor y su reparación dos días después?",
    "opts": [
      "El servidor falló durante la madrugada y fue reparado dos días después por el equipo.",
      "El servidor falló durante la madrugada, siendo reparado dos días después por el equipo.",
      "El servidor falló durante la madrugada, habiendo sido reparado dos días después."
    ],
    "a": 0,
    "why": "«Falló» y «fue reparado» sitúan cada hecho en su momento. Las otras versiones introducen la reparación con un gerundio.",
    "leccion": {
      "concepto": "Una coordinación permite asignar una fecha distinta a cada acción. El gerundio compuesto «habiendo sido reparado» normalmente indica una acción anterior al verbo principal.",
      "regla": "Si el informe pide dos predicados conjugados, identifica el verbo de cada predicado y verifica su orden temporal.",
      "pasos": "Comprueba que se narre primero la falla y después la reparación."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e22",
    "area": "lenguaje",
    "tema": "Sintaxis: oraciones de relativo y relaciones temporales",
    "q": "¿Qué redacción emplea una oración de relativo para especificar el contenido del manual?",
    "opts": [
      "Se publicó un manual que explica los protocolos de respaldo.",
      "El equipo explicó los protocolos mientras publicaba el manual.",
      "Se explicaron los protocolos después de publicar el manual."
    ],
    "a": 0,
    "why": "La subordinada «que explica los protocolos de respaldo» modifica directamente a «un manual». Las otras dos opciones expresan cuándo ocurrió una acción.",
    "leccion": {
      "concepto": "Una oración de relativo puede precisar el contenido de un documento. Un gerundio puede expresar una acción simultánea o aparecer en otras construcciones admitidas, como «una foto del equipo trabajando».",
      "regla": "Para precisar qué documento se publica, busca una subordinada que describa ese sustantivo.",
      "pasos": "Identifica «manual» y busca qué parte de la frase indica lo que el manual explica."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e23",
    "area": "lenguaje",
    "tema": "Conectores discursivos: Marcadores de contraste (Sin embargo)",
    "q": "Complete el enunciado con el conector de contraste adecuado: \"El algoritmo propuesto procesa los grafos en tiempo lineal; ___, requiere una cantidad considerable de memoria auxiliar.\"",
    "opts": [
      "sin embargo",
      "por consiguiente",
      "en consecuencia"
    ],
    "a": 0,
    "why": "\"Sin embargo\" introduce una limitación o contraste respecto a la ventaja previamente expuesta.",
    "leccion": {
      "concepto": "El párrafo contrapone una virtud (\"tiempo lineal\") con una desventaja (\"mucha memoria\"). Por tanto, el conector debe ser adversativo o de oposición.",
      "regla": "Contraste = \"sin embargo\", \"no obstante\", \"en cambio\". Consecuencia = \"por consiguiente\", \"por lo tanto\", \"en consecuencia\".",
      "pasos": "Relación de oposición entre velocidad y memoria = \"sin embargo\"."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e24",
    "area": "lenguaje",
    "tema": "Conectores discursivos: Causa vs Consecuencia",
    "q": "Complete correctamente con el conector de causa: \"El despliegue fue cancelado ___ se detectaron vulnerabilidades críticas en la librería de autenticación.\"",
    "opts": [
      "porque",
      "por lo tanto",
      "de modo que"
    ],
    "a": 0,
    "why": "\"Porque\" introduce la causa o motivo directo por el cual se canceló el despliegue.",
    "leccion": {
      "concepto": "La segunda oración explica el MOTIVO por el cual se tomó la decisión. Se necesita un conector causal (\"porque\", \"ya que\", \"puesto que\", \"dado que\").",
      "regla": "Efecto (cancelado) + CONECTOR CAUSAL (\"porque\") + Causa (vulnerabilidades). \"Por lo tanto\" y \"de modo que\" son consecutivos, no causales.",
      "pasos": "Introduce la causa del problema = \"porque\"."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e25",
    "area": "lenguaje",
    "tema": "Homófonos ortográficos: \"Sino\" vs \"Si no\"",
    "q": "¿Cuál oración utiliza correctamente la forma \"sino\"?",
    "opts": [
      "No eligió desarrollar en Java, sino en Kotlin.",
      "No podrás compilar sino instalas el compilador.",
      "Sino tienes credenciales, el sistema denegará el acceso."
    ],
    "a": 0,
    "why": "\"Sino\" es conjunción adversativa tras negación; \"si no\" expresa una condición negativa (si no instalas).",
    "leccion": {
      "concepto": "1) \"Sino\" (pegado): conjunción adversativa que sustituye una opción negada por otra (\"No A, sino B\"). 2) \"Si no\" (separado): condicional \"si\" seguido del adverbio de negación \"no\" (\"Si no estudias, repruebas\").",
      "regla": "Truco: Si puedes meter \"en caso de que no\", se escribe SEPARADO (\"Si no instalas\" = \"En caso de que no instales\"). Si contrapone alternativas tras \"no\", va PEGADO (\"No Java, sino Kotlin\").",
      "pasos": "Contraste entre dos lenguajes tras \"no\" = \"sino\" junto."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e26",
    "area": "lenguaje",
    "tema": "Ortografía: \"Por qué\" interrogativo indirecto",
    "q": "¿Cuál oración utiliza la grafía adecuada para una interrogación indirecta?",
    "opts": [
      "El auditor preguntó por qué no se habían aplicado los parches de seguridad.",
      "El auditor preguntó porque no se habían aplicado los parches de seguridad.",
      "El auditor preguntó porqué no se habían aplicado los parches de seguridad."
    ],
    "a": 0,
    "why": "En preguntas indirectas (sin signos de interrogación pero con sentido interrogativo), se escribe \"por qué\" separado y con tilde.",
    "leccion": {
      "concepto": "Aunque una pregunta no lleve signos ¿?, si el sentido de la oración indaga el motivo (pregunta indirecta), se escribe \"por qué\" en dos palabras y con tilde en la e.",
      "regla": "Interrogativa directa o indirecta = \"por qué\" (separado y con tilde). Causal = \"porque\" (junto sin tilde). Sustantivo = \"el porqué\" (junto con tilde).",
      "pasos": "Preguntó el motivo = interrogación indirecta = \"por qué\"."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e27",
    "area": "lenguaje",
    "tema": "Ortografía: \"Asimismo\" vs \"A sí mismo\"",
    "q": "¿En cuál oración está empleado correctamente \"a sí mismo\"?",
    "opts": [
      "El robot móvil se reconfigura a sí mismo tras detectar una colisión.",
      "El robot móvil a sí mismo puede volar en exteriores.",
      "A sí mismo, el sistema genera respaldos cada doce horas."
    ],
    "a": 0,
    "why": "\"A sí mismo\" es una construcción reflexiva que recae sobre el propio sujeto (a él mismo).",
    "leccion": {
      "concepto": "1) \"Asimismo\" (o \"así mismo\", pegado o en dos palabras): adverbio que significa \"también\" o \"además\". 2) \"A sí mismo\" (tres palabras): reflexivo referido a uno mismo (\"se engaña a sí mismo\", \"se evalúa a sí mismo\").",
      "regla": "Si equivale a \"a él mismo\", se escribe en tres palabras: \"a sí mismo\".",
      "pasos": "El robot se reconfigura a él mismo = \"a sí mismo\"."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e28",
    "area": "lenguaje",
    "tema": "Acentuación diacrítica: \"Dé\" vs \"De\"",
    "q": "¿Cuál oración utiliza correctamente la tilde diacrítica en la forma verbal \"dé\"?",
    "opts": [
      "Solicitamos al administrador que nos dé los permisos de lectura.",
      "El archivo dé configuración fue modificado sin autorización.",
      "El código dé fuente abierta fue revisado por la comunidad."
    ],
    "a": 0,
    "why": "\"Dé\" lleva tilde cuando proviene del verbo dar; \"de\" sin tilde es la preposición.",
    "leccion": {
      "concepto": "La tilde diacrítica distingue palabras idénticas con significados diferentes: \"dé\" con tilde es una conjugación del verbo DAR; \"de\" sin tilde es la preposición común.",
      "regla": "Verbo DAR = \"dé\" (con tilde). Preposición = \"de\" (sin tilde).",
      "pasos": "\"Que nos dé permisos\" = verbo dar = lleva tilde."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e29",
    "area": "lenguaje",
    "tema": "Acentuación diacrítica: \"Más\" vs \"Mas\"",
    "q": "Identifique la oración donde \"mas\" sin tilde está utilizado correctamente:",
    "opts": [
      "El equipo intentó recuperar el disco, mas los sectores estaban dañados.",
      "El servidor requiere mas memoria RAM para soportar la carga.",
      "No podemos aceptar mas solicitudes en esta convocatoria."
    ],
    "a": 0,
    "why": "\"Mas\" sin tilde equivale a la conjunción adversativa \"pero\"; \"más\" con tilde indica cantidad.",
    "leccion": {
      "concepto": "1) \"Más\" con tilde = adverbio de cantidad (\"quiero más café\", \"más memoria\"). 2) \"Mas\" sin tilde = conjunción adversativa equivalente a \"pero\" (\"quiso hacerlo, mas no pudo\").",
      "regla": "Si lo puedes sustituir por \"pero\", va SIN tilde (\"mas\"). Si indica aumento o suma, va CON tilde (\"más\").",
      "pasos": "\"intentó recuperar el disco, PERO los sectores estaban dañados\" = \"mas\" sin tilde."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e30",
    "area": "lenguaje",
    "tema": "Puntuación: Uso del punto y coma (;)",
    "q": "¿Cuál oración utiliza correctamente el punto y coma para separar elementos complejos?",
    "opts": [
      "La arquitectura incluye un balanceador, en la entrada; dos servidores web, en la capa media; y un clúster de base de datos, al fondo.",
      "La arquitectura incluye; un balanceador en la entrada, dos servidores web, y una base de datos.",
      "La arquitectura; incluye un balanceador, dos servidores, y un clúster."
    ],
    "a": 0,
    "why": "Se usa punto y coma para separar miembros de una enumeración que ya contienen comas internas explicativas.",
    "leccion": {
      "concepto": "Cuando los elementos de una lista ya son largos y tienen sus propias comas internas (ej. descripciones o ubicaciones), poner solo comas crearía una ensalada confusa. El punto y coma (;) actúa como un separador jerárquico mayor.",
      "regla": "Punto y coma en enumeraciones: Elemento 1 con comas; Elemento 2 con comas; y Elemento 3.",
      "pasos": "Separa elementos extensos que ya contienen comas internas."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e31",
    "area": "lenguaje",
    "tema": "Puntuación: Coma antes de conjunción adversativa",
    "q": "¿Cuál oración presenta puntuación correcta respecto a las conjunciones adversativas?",
    "opts": [
      "El prototipo cumplió todas las pruebas unitarias, pero falló en el despliegue con alta concurrencia.",
      "El prototipo, cumplió todas las pruebas unitarias pero falló en el despliegue.",
      "El prototipo cumplió todas las pruebas unitarias pero, falló en el despliegue."
    ],
    "a": 0,
    "why": "Se escribe coma antes de las conjunciones coordinantes adversativas (\"pero\", \"mas\" y \"aunque\" con valor adversativo), nunca después de ellas ni entre el sujeto y el verbo.",
    "leccion": {
      "concepto": "Regla básica de ortografía: ante conjunciones adversativas como \"pero\", \"mas\", \"aunque\" o \"sino\", se coloca una coma inmediatamente ANTES del conector (nunca después, y nunca entre el sujeto y el verbo).",
      "regla": "Estructura correcta: [Proposición 1], pero [Proposición 2].",
      "pasos": "Coma antes de \"pero\", nunca después."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e32",
    "area": "lenguaje",
    "tema": "Vicios del lenguaje: Pleonasmo y redundancia",
    "q": "Identifique la opción que elimina la redundancia viciosa (pleonasmo):",
    "opts": [
      "El sistema previó el incremento en el flujo de paquetes.",
      "El sistema previó con antelación el incremento en el flujo de paquetes.",
      "El sistema volvió a reiniciar de nuevo el servicio web."
    ],
    "a": 0,
    "why": "\"Prever\" ya significa ver o anticipar con antelación; agregar \"con antelación\" (o \"volver a reiniciar de nuevo\") es un pleonasmo vicioso.",
    "leccion": {
      "concepto": "El pleonasmo o redundancia viciosa repite innecesariamente ideas ya contenidas en el verbo: \"prever con antelación\" (prever ya implica antelación), \"volver a reiniciar de nuevo\", \"subir arriba\" o \"salir afuera\".",
      "regla": "En redacción formal elimina los modificadores redundantes: \"El sistema previó el incremento\" es claro y preciso.",
      "pasos": "Descarta \"previó con antelación\" y \"volvió a reiniciar de nuevo\"."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e33",
    "area": "lenguaje",
    "tema": "Vicios del lenguaje: Ambigüedad o anfibología",
    "q": "¿Cuál opción elimina la ambigüedad sintáctica (anfibología) de la frase \"El ingeniero vio al cliente cuando salía de su oficina\"?",
    "opts": [
      "Cuando el cliente salía de la oficina del ingeniero, este lo vio.",
      "El ingeniero vio al cliente saliendo de su oficina apresuradamente.",
      "El cliente fue visto saliendo por el ingeniero de su oficina."
    ],
    "a": 0,
    "why": "La frase original no aclara de quién era la oficina (¿del cliente o del ingeniero?); la opción correcta desambigua explícitamente.",
    "leccion": {
      "concepto": "La anfibología es la ambigüedad de una frase que permite dos o más interpretaciones distintas. Decir \"su oficina\" deja al lector con la duda de si la oficina pertenecía al cliente o al ingeniero.",
      "regla": "Una redacción técnica de calidad no debe admitir dobles lecturas: debe precisar los posesivos y sujetos.",
      "pasos": "Busca la opción que aclare de manera unívoca quién es el dueño de la oficina."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e34",
    "area": "lenguaje",
    "tema": "Registro formal: Cierre en reporte técnico institucional",
    "q": "En el cierre de un dictamen técnico de auditoría dirigido al Comité Directivo, ¿cuál fórmula refleja el registro adecuado?",
    "opts": [
      "Quedamos a su entera disposición para cualquier aclaración respecto a las recomendaciones emitidas.",
      "Cualquier duda que tengan ahí me mandan un mensajito por el chat.",
      "Espero que les haya gustado el reporte y nos vemos en la junta."
    ],
    "a": 0,
    "why": "Mantiene un registro formal institucional, profesional y respetuoso, sin familiaridades coloquiales.",
    "leccion": {
      "concepto": "Un reporte para un comité directivo o un cliente corporativo exige tratamiento formal de tercera persona o plural institucional (\"quedamos a su disposición\"), evitando diminutivos (\"mensajito\") o frases de café (\"espero que les haya gustado\").",
      "regla": "Registro formal = lenguaje institucional, objetivo, respetuoso y sobrio.",
      "pasos": "Fórmula institucional impecable: \"Quedamos a su entera disposición...\""
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e35",
    "area": "lenguaje",
    "tema": "Precisión léxica: Verbos técnicos vs palabras comodín",
    "q": "Seleccione la opción con mayor precisión léxica que sustituye adecuadamente al verbo comodín en \"El equipo va a hacer una auditoría de seguridad\":",
    "opts": [
      "El equipo ejecutará una auditoría de seguridad.",
      "El equipo pondrá una auditoría de seguridad.",
      "El equipo tendrá una auditoría de seguridad."
    ],
    "a": 0,
    "why": "\"Ejecutar\", \"practicar\" o \"realizar\" son verbos precisos para una auditoría técnica; \"hacer\" o \"poner\" son coloquiales y vagos.",
    "leccion": {
      "concepto": "Las palabras comodín (verbos como \"hacer\", \"poner\", \"tener\", o sustantivos como \"cosa\", \"algo\") denotan pobreza de vocabulario en ingeniería. La precisión léxica exige usar el verbo exacto que corresponde a la acción técnica.",
      "regla": "Sustituye \"hacer una auditoría\" por \"ejecutar\", \"practicar\" o \"realizar una auditoría\".",
      "pasos": "Verbo técnico formal y preciso = \"ejecutará\"."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e36",
    "area": "lenguaje",
    "tema": "Cohesión textual: Uso de anáfora y pronombres demostrativos",
    "q": "Identifique la opción que mantiene una adecuada cohesión textual evitando la repetición viciosa: \"El compilador detectó un error de sintaxis en la línea 40. ___ impidió la generación del código binario ejecutable.\"",
    "opts": [
      "Esta anomalía",
      "El compilador detectó que dicho compilador",
      "El error del error"
    ],
    "a": 0,
    "why": "El sintagma anafórico \"Esta anomalía\" sustituye con precisión y elegancia a \"un error de sintaxis\", garantizando fluidez sin redundancias.",
    "leccion": {
      "concepto": "La cohesión textual conecta oraciones sin repetir como loro las mismas palabras. Se usan mecanismos anafóricos (sinónimos conceptuales, hiperónimos o pronombres) para referirse a lo dicho antes con variedad léxica.",
      "regla": "Anáfora conceptual: sustituir \"un error de sintaxis\" por un hiperónimo preciso como \"Esta anomalía\" o \"Dicho fallo\".",
      "pasos": "Fluidez y variedad con sinónimo anafórico = \"Esta anomalía\"."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e37",
    "area": "lenguaje",
    "grupo_id": "lect_cuento",
    "tema": "Comprensión lectora (Literario - Cuento): Identificación de información",
    "texto": "El relojero del barrio llevaba cuarenta años reparando péndulos sin atrasarse un solo minuto en sus entregas. Sin embargo, el día que cerraron la estación de tren frente a su taller, dejó de dar cuerda al gran reloj de la vitrina. Cuando los vecinos le preguntaban la hora, respondía que el tiempo del pueblo ya no corría por rieles, sino por la memoria de quienes decidían quedarse.",
    "q": "Según el cuento, ¿qué acontecimiento provocó que el relojero dejara de dar cuerda al reloj de la vitrina?",
    "opts": [
      "La jubilación del relojero tras cuarenta años de oficio",
      "El cierre de la estación de tren frente a su taller",
      "Una avería irreparable en el péndulo principal"
    ],
    "a": 1,
    "why": "El texto señala explícitamente que dejó de dar cuerda al reloj de la vitrina \"el día que cerraron la estación de tren frente a su taller\".",
    "leccion": {
      "concepto": "En comprensión lectora literaria, las preguntas de identificación piden ubicar un dato explícito sin agregar suposiciones externas.",
      "regla": "Regresa al texto y verifica el hecho literal antes de descartar distractores plausibles.",
      "pasos": "Busca la causa explícita mencionada en la segunda oración: el cierre de la estación de tren."
    },
    "subarea": "5.1 Comprensión lectora"
  },
  {
    "id": "e38",
    "area": "lenguaje",
    "grupo_id": "lect_cuento",
    "tema": "Comprensión lectora (Literario - Cuento): Interpretación simbólica",
    "texto": "El relojero del barrio llevaba cuarenta años reparando péndulos sin atrasarse un solo minuto en sus entregas. Sin embargo, el día que cerraron la estación de tren frente a su taller, dejó de dar cuerda al gran reloj de la vitrina. Cuando los vecinos le preguntaban la hora, respondía que el tiempo del pueblo ya no corría por rieles, sino por la memoria de quienes decidían quedarse.",
    "q": "¿Qué significa la frase \"el tiempo del pueblo ya no corría por rieles, sino por la memoria de quienes decidían quedarse\"?",
    "opts": [
      "Que los habitantes habían olvidado cómo leer la hora",
      "Que la vida del lugar ya no estaba marcada por la prisa del tren, sino por el arraigo y los recuerdos de su comunidad",
      "Que el relojero planeaba mudarse a otra ciudad ferroviaria"
    ],
    "a": 1,
    "why": "El relojero usa una metáfora para contrastar el ritmo mecánico del ferrocarril con la permanencia afectiva y la memoria colectiva del pueblo.",
    "leccion": {
      "concepto": "La interpretación literaria requiere traducir metáforas y lenguaje figurado al sentido profundo que cobran dentro del relato.",
      "regla": "En cuentos y ensayos literarios, descarta lecturas literales absurdas y busca el significado simbólico coherente con todo el pasaje.",
      "pasos": "Contrasta \"rieles\" (ritmo externo del tren) con \"memoria de quienes se quedan\" (arraigo comunitario)."
    },
    "subarea": "5.1 Comprensión lectora"
  },
  {
    "id": "e39",
    "area": "lenguaje",
    "grupo_id": "lect_cuento",
    "tema": "Comprensión lectora (Literario - Cuento): Evaluación de la forma y el contenido",
    "texto": "El relojero del barrio llevaba cuarenta años reparando péndulos sin atrasarse un solo minuto en sus entregas. Sin embargo, el día que cerraron la estación de tren frente a su taller, dejó de dar cuerda al gran reloj de la vitrina. Cuando los vecinos le preguntaban la hora, respondía que el tiempo del pueblo ya no corría por rieles, sino por la memoria de quienes decidían quedarse.",
    "q": "¿Con qué propósito narrativo menciona el autor que el relojero llevaba \"cuarenta años sin atrasarse un solo minuto\"?",
    "opts": [
      "Para contrastar su puntualidad histórica con la decisión simbólica de detener el reloj tras el cierre de la estación",
      "Para demostrar que los relojes antiguos requerían mantenimiento diario",
      "Para criticar la impuntualidad de los ferrocarriles locales"
    ],
    "a": 0,
    "why": "Establecer primero su precisión obsesiva intensifica el contraste y el peso simbólico del gesto de detener el reloj de la vitrina.",
    "leccion": {
      "concepto": "Evaluar la forma y el contenido implica explicar por qué el autor incluyó un recurso, dato o contraste dentro de la estructura del texto.",
      "regla": "Pregúntate siempre: \"¿qué efecto pierde el texto si quito esa frase?\". Aquí se perdería el contraste central.",
      "pasos": "Puntualidad extrema + \"Sin embargo\" + detener el reloj = recurso de contraste narrativo."
    },
    "subarea": "5.1 Comprensión lectora"
  },
  {
    "id": "e40",
    "area": "lenguaje",
    "grupo_id": "lect_ensayo",
    "tema": "Comprensión lectora (Literario - Ensayo): Identificación de postura",
    "texto": "Leer con lentitud se ha convertido en un acto casi subversivo. En una época que premia la lectura diagonal y los resúmenes de tres líneas, detenerse en la cadencia de un párrafo parece una pérdida de productividad. No obstante, las ideas complejas no se dejan capturar al vuelo: exigen pausas, relecturas y ese silencio incómodo donde el lector discute con el autor antes de aceptar o refutar su argumento.",
    "q": "Según el ensayo, ¿qué exige la comprensión de las ideas complejas?",
    "opts": [
      "Lectura diagonal y resúmenes breves",
      "Pausas, relecturas y reflexión crítica frente al autor",
      "Aumentar la velocidad de lectura para ganar productividad"
    ],
    "a": 1,
    "why": "El autor afirma explícitamente que las ideas complejas \"exigen pausas, relecturas y ese silencio incómodo donde el lector discute con el autor\".",
    "leccion": {
      "concepto": "El ensayo literario combina reflexión personal, tono argumentativo y recursos estilísticos para defender una postura.",
      "regla": "En identificación, localiza el listado exacto de condiciones que el texto atribuye al fenómeno preguntado.",
      "pasos": "Revisa la última oración: pausas, relecturas y discusión crítica con el autor."
    },
    "subarea": "5.1 Comprensión lectora"
  },
  {
    "id": "e41",
    "area": "lenguaje",
    "grupo_id": "lect_ensayo",
    "tema": "Comprensión lectora (Literario - Ensayo): Interpretación global",
    "texto": "Leer con lentitud se ha convertido en un acto casi subversivo. En una época que premia la lectura diagonal y los resúmenes de tres líneas, detenerse en la cadencia de un párrafo parece una pérdida de productividad. No obstante, las ideas complejas no se dejan capturar al vuelo: exigen pausas, relecturas y ese silencio incómodo donde el lector discute con el autor antes de aceptar o refutar su argumento.",
    "q": "¿Cuál es la tesis central que defiende el ensayo?",
    "opts": [
      "La lectura pausada y crítica es indispensable para comprender ideas complejas, pese a la cultura actual de la inmediatez",
      "Los resúmenes breves deberían prohibirse en las universidades",
      "La lectura rápida es superior para analizar argumentos filosóficos"
    ],
    "a": 0,
    "why": "El ensayo reivindica la lectura lenta frente a la cultura de la inmediatez porque solo la pausa permite asimilar y debatir ideas complejas.",
    "leccion": {
      "concepto": "La tesis de un ensayo es la afirmación central que une la crítica inicial con la conclusión final.",
      "regla": "Descarta posturas extremas que el autor no propuso (como \"prohibir resúmenes\").",
      "pasos": "Une el contraste inicial (lentitud vs. inmediatez) con la conclusión (necesaria para ideas complejas)."
    },
    "subarea": "5.1 Comprensión lectora"
  },
  {
    "id": "e42",
    "area": "lenguaje",
    "grupo_id": "lect_ensayo",
    "tema": "Comprensión lectora (Literario - Ensayo): Evaluación mediante ejemplo plausible",
    "texto": "Leer con lentitud se ha convertido en un acto casi subversivo. En una época que premia la lectura diagonal y los resúmenes de tres líneas, detenerse en la cadencia de un párrafo parece una pérdida de productividad. No obstante, las ideas complejas no se dejan capturar al vuelo: exigen pausas, relecturas y ese silencio incómodo donde el lector discute con el autor antes de aceptar o refutar su argumento.",
    "q": "¿Cuál de las siguientes situaciones ejemplifica mejor la práctica que promueve el autor?",
    "opts": [
      "Un estudiante que lee solo las conclusiones de cinco artículos en diez minutos antes de clase",
      "Una lectora que subraya un capítulo, anota objeciones al margen y vuelve a leer los pasajes difíciles antes de formarse una postura",
      "Un lector que escucha audiolibros al doble de velocidad mientras responde mensajes"
    ],
    "a": 1,
    "why": "Subrayar, anotar objeciones y releer pasajes difíciles materializa la pausa, la relectura y el diálogo crítico con el autor.",
    "leccion": {
      "concepto": "En CENEVAL, las preguntas de evaluación piden conectar la idea del texto con una situación concreta fuera del texto.",
      "regla": "El ejemplo correcto debe cumplir TODOS los rasgos clave defendidos por el autor, no contradecirlos.",
      "pasos": "Busca la situación con relectura, pausa y discusión crítica (objeciones al margen)."
    },
    "subarea": "5.1 Comprensión lectora"
  },
  {
    "id": "e43",
    "area": "lenguaje",
    "grupo_id": "lect_convocatoria",
    "tema": "Comprensión lectora (Participación social - Convocatoria): Identificación de requisitos",
    "texto": "CONVOCATORIA — Beca Municipal de Innovación Tecnológica 2026. Dirigida a estudiantes de licenciatura con promedio mínimo de 8.5 y residencia comprobable en el municipio. Los aspirantes deberán cargar en el portal oficial, antes del 15 de octubre a las 18:00 h: constancia de estudios vigente, comprobante de domicilio y un protocolo de proyecto de máximo tres cuartillas orientado a resolver una problemática comunitaria. No se aceptarán expedientes incompletos ni envíos por correo electrónico. Los resultados se publicarán el 10 de noviembre y serán inapelables.",
    "q": "¿Cuál de los siguientes aspirantes cumple íntegramente con los requisitos y condiciones de la convocatoria?",
    "opts": [
      "Un estudiante con promedio de 8.7 que sube los tres documentos al portal oficial el 14 de octubre",
      "Una estudiante con promedio de 9.2 que envía su protocolo completo por correo electrónico el 10 de octubre",
      "Un egresado con promedio de 9.0 que sube su expediente al portal el 15 de octubre a las 19:00 h"
    ],
    "a": 0,
    "why": "Cumple el promedio mínimo (8.7 ≥ 8.5), el medio obligatorio (portal oficial), la documentación completa y el plazo (antes del 15 de octubre a las 18:00 h).",
    "leccion": {
      "concepto": "Las convocatorias son textos normativos de participación social donde cada requisito, fecha límite y medio de entrega actúa como filtro eliminatorio.",
      "regla": "Verifica SIEMPRE los cuatro filtros: quién participa, qué documentos entrega, por qué medio y hasta qué día/hora.",
      "pasos": "Descarta envío por correo (prohibido) y envío a las 19:00 h (fuera de hora); queda la primera opción."
    },
    "subarea": "5.1 Comprensión lectora"
  },
  {
    "id": "e44",
    "area": "lenguaje",
    "grupo_id": "lect_convocatoria",
    "tema": "Comprensión lectora (Participación social - Convocatoria): Interpretación de cláusula",
    "texto": "CONVOCATORIA — Beca Municipal de Innovación Tecnológica 2026. Dirigida a estudiantes de licenciatura con promedio mínimo de 8.5 y residencia comprobable en el municipio. Los aspirantes deberán cargar en el portal oficial, antes del 15 de octubre a las 18:00 h: constancia de estudios vigente, comprobante de domicilio y un protocolo de proyecto de máximo tres cuartillas orientado a resolver una problemática comunitaria. No se aceptarán expedientes incompletos ni envíos por correo electrónico. Los resultados se publicarán el 10 de noviembre y serán inapelables.",
    "q": "Que los resultados sean \"inapelables\" implica que:",
    "opts": [
      "Los aspirantes pueden solicitar una segunda revisión hasta el 15 de noviembre",
      "La decisión del comité evaluador es definitiva y no admite impugnación",
      "Solo se publicarán los nombres de quienes obtuvieron promedio de 10"
    ],
    "a": 1,
    "why": "\"Inapelable\" significa que no existe recurso o instancia para recurrir o modificar el fallo emitido.",
    "leccion": {
      "concepto": "En textos administrativos y convocatorias, el vocabulario jurídico-administrativo define derechos y límites precisos.",
      "regla": "Inapelable = fallo definitivo, sin posibilidad de apelación o revisión posterior.",
      "pasos": "Asocia \"in-\" (negación) + \"apelar\" (impugnar) = no admite impugnación."
    },
    "subarea": "5.1 Comprensión lectora"
  },
  {
    "id": "e45",
    "area": "lenguaje",
    "grupo_id": "lect_convocatoria",
    "tema": "Comprensión lectora (Participación social - Convocatoria): Evaluación de propósito",
    "texto": "CONVOCATORIA — Beca Municipal de Innovación Tecnológica 2026. Dirigida a estudiantes de licenciatura con promedio mínimo de 8.5 y residencia comprobable en el municipio. Los aspirantes deberán cargar en el portal oficial, antes del 15 de octubre a las 18:00 h: constancia de estudios vigente, comprobante de domicilio y un protocolo de proyecto de máximo tres cuartillas orientado a resolver una problemática comunitaria. No se aceptarán expedientes incompletos ni envíos por correo electrónico. Los resultados se publicarán el 10 de noviembre y serán inapelables.",
    "q": "¿Por qué la convocatoria exige que el protocolo esté orientado a \"resolver una problemática comunitaria\"?",
    "opts": [
      "Para asegurar que el financiamiento público municipal genere impacto social directo en la localidad",
      "Para limitar la participación únicamente a estudiantes de sociología",
      "Para sustituir la constancia de estudios vigente"
    ],
    "a": 0,
    "why": "Al tratarse de una beca municipal, vincular el proyecto tecnológico con una problemática comunitaria garantiza beneficio directo para los habitantes del municipio.",
    "leccion": {
      "concepto": "Evaluar el contenido de una convocatoria consiste en entender la lógica institucional detrás de cada requisito.",
      "regla": "Relaciona al emisor (municipio) con la condición (problemática comunitaria) para deducir la razón coherente.",
      "pasos": "Beca municipal + proyecto comunitario = retorno e impacto social en la localidad."
    },
    "subarea": "5.1 Comprensión lectora"
  },
  {
    "id": "e46",
    "area": "lenguaje",
    "grupo_id": "lect_nota",
    "tema": "Comprensión lectora (Participación social - Nota informativa): Identificación de datos",
    "texto": "Monterrey, 4 de abril. El sistema de transporte metropolitano inauguró ayer una red de sensores de conteo en 35 estaciones con el objetivo de reducir las aglomeraciones en horas pico. De acuerdo con la dirección de movilidad, el proyecto tuvo una inversión de 12 millones de pesos y publicará en tiempo real el nivel de ocupación de cada vagón mediante una aplicación gratuita. Organizaciones ciudadanas celebraron la transparencia de los datos, aunque advirtieron que la medida será insuficiente si no se incrementa la frecuencia de los trenes.",
    "q": "De acuerdo con la nota informativa, ¿qué reserva expresaron las organizaciones ciudadanas?",
    "opts": [
      "Que la aplicación debería tener un costo de suscripción",
      "Que publicar datos de ocupación no bastará si no aumenta la frecuencia de los trenes",
      "Que los sensores solo se instalaron en los autobuses urbanos"
    ],
    "a": 1,
    "why": "El último enunciado indica que las organizaciones advirtieron que la medida será insuficiente si no se incrementa la frecuencia de los trenes.",
    "leccion": {
      "concepto": "La nota informativa responde a qué, quién, cuándo, dónde, cómo y por qué, integrando frecuentemente posturas de distintos actores.",
      "regla": "Distingue con cuidado qué dijo la autoridad y qué dijo el sector ciudadano o crítico.",
      "pasos": "Ubica el sujeto \"Organizaciones ciudadanas\" y lee la cláusula introducida por \"aunque advirtieron...\"."
    },
    "subarea": "5.1 Comprensión lectora"
  },
  {
    "id": "e47",
    "area": "lenguaje",
    "grupo_id": "lect_nota",
    "tema": "Comprensión lectora (Participación social - Nota informativa): Interpretación",
    "texto": "Monterrey, 4 de abril. El sistema de transporte metropolitano inauguró ayer una red de sensores de conteo en 35 estaciones con el objetivo de reducir las aglomeraciones en horas pico. De acuerdo con la dirección de movilidad, el proyecto tuvo una inversión de 12 millones de pesos y publicará en tiempo real el nivel de ocupación de cada vagón mediante una aplicación gratuita. Organizaciones ciudadanas celebraron la transparencia de los datos, aunque advirtieron que la medida será insuficiente si no se incrementa la frecuencia de los trenes.",
    "q": "¿Cuál es el tono predominante del texto?",
    "opts": [
      "Informativo y equilibrado, al presentar tanto el anuncio oficial como una observación crítica",
      "Publicitario, enfocado en vender la aplicación móvil",
      "Satírico, orientado a ridiculizar el transporte público"
    ],
    "a": 0,
    "why": "La nota expone hechos verificables (fecha, número de estaciones, monto) y contrasta la versión institucional con la postura ciudadana sin emitir juicios personales del reportero.",
    "leccion": {
      "concepto": "Una nota informativa bien redactada mantiene objetividad periodística y presenta múltiples voces relevantes.",
      "regla": "Hechos concretos + atribución de fuentes (\"De acuerdo con...\") + contraste de posturas = tono informativo y equilibrado.",
      "pasos": "El texto informa datos y recoge dos puntos de vista sin adjetivos propagandísticos ni burla."
    },
    "subarea": "5.1 Comprensión lectora"
  },
  {
    "id": "e48",
    "area": "lenguaje",
    "grupo_id": "lect_nota",
    "tema": "Comprensión lectora (Participación social - Nota informativa): Evaluación de contenido",
    "texto": "Monterrey, 4 de abril. El sistema de transporte metropolitano inauguró ayer una red de sensores de conteo en 35 estaciones con el objetivo de reducir las aglomeraciones en horas pico. De acuerdo con la dirección de movilidad, el proyecto tuvo una inversión de 12 millones de pesos y publicará en tiempo real el nivel de ocupación de cada vagón mediante una aplicación gratuita. Organizaciones ciudadanas celebraron la transparencia de los datos, aunque advirtieron que la medida será insuficiente si no se incrementa la frecuencia de los trenes.",
    "q": "¿Por qué es pertinente incluir la postura de las organizaciones ciudadanas al cierre de la nota?",
    "opts": [
      "Porque aporta una perspectiva crítica que contextualiza el alcance real de la inversión pública",
      "Porque contradice el costo de 12 millones reportado por la dirección",
      "Porque demuestra que la aplicación móvil no funciona en horas pico"
    ],
    "a": 0,
    "why": "Incluir una voz externa evita que la nota sea un mero boletín oficial y muestra los límites prácticos de la solución tecnológica.",
    "leccion": {
      "concepto": "Evaluar la inclusión de una fuente en una nota periodística exige identificar su función en el equilibrio informativo.",
      "regla": "Las voces críticas en una nota contextualizan alcances y limitaciones sin desmentir datos que no cuestionaron.",
      "pasos": "Las organizaciones no niegan el costo ni la app; señalan el límite práctico (falta de más trenes)."
    },
    "subarea": "5.1 Comprensión lectora"
  },
  {
    "id": "e49",
    "area": "lenguaje",
    "grupo_id": "lect_resena",
    "tema": "Comprensión lectora (Estudio - Reseña académica): Identificación de metodología",
    "texto": "En su obra \"Algoritmos en la vida pública\" (2025), Laura Méndez examina cómo los modelos predictivos empleados en créditos bancarios y selección de personal reproducen sesgos históricos cuando se entrenan con registros desbalanceados. A partir del análisis comparado de doce casos en América Latina, la autora demuestra que la opacidad de las cajas negras impide a los afectados impugnar decisiones automatizadas. Aunque el libro sobresale por su rigor empírico y claridad expositiva, dedica poco espacio a las soluciones técnicas de explicabilidad algorítmica, lo que deja al lector técnico con ganas de mayor profundidad metodológica.",
    "q": "¿Qué base empírica utilizó la autora del libro reseñado para sustentar sus conclusiones?",
    "opts": [
      "Una encuesta telefónica a programadores europeos",
      "El análisis comparado de doce casos en América Latina",
      "Experimentos de laboratorio con redes neuronales cuánticas"
    ],
    "a": 1,
    "why": "La reseña indica literalmente que las conclusiones parten \"del análisis comparado de doce casos en América Latina\".",
    "leccion": {
      "concepto": "Una reseña académica resume el contenido, la metodología y ofrece una valoración crítica (fortalezas y limitaciones) de una obra.",
      "regla": "Ubica los marcadores metodológicos (\"A partir de...\", \"mediante...\") para responder preguntas de identificación.",
      "pasos": "Lee la segunda oración: análisis comparado de doce casos en América Latina."
    },
    "subarea": "5.1 Comprensión lectora"
  },
  {
    "id": "e50",
    "area": "lenguaje",
    "grupo_id": "lect_resena",
    "tema": "Comprensión lectora (Estudio - Reseña académica): Interpretación de valoración crítica",
    "texto": "En su obra \"Algoritmos en la vida pública\" (2025), Laura Méndez examina cómo los modelos predictivos empleados en créditos bancarios y selección de personal reproducen sesgos históricos cuando se entrenan con registros desbalanceados. A partir del análisis comparado de doce casos en América Latina, la autora demuestra que la opacidad de las cajas negras impide a los afectados impugnar decisiones automatizadas. Aunque el libro sobresale por su rigor empírico y claridad expositiva, dedica poco espacio a las soluciones técnicas de explicabilidad algorítmica, lo que deja al lector técnico con ganas de mayor profundidad metodológica.",
    "q": "¿Cuál es la valoración global del reseñador sobre la obra?",
    "opts": [
      "La descalifica por completo por carecer de casos reales",
      "Reconoce su solidez empírica y claridad, pero señala como limitación la escasa profundidad en soluciones técnicas de explicabilidad",
      "Afirma que es un manual exclusivamente dirigido a matemáticos puros"
    ],
    "a": 1,
    "why": "El cierre combina un elogio (\"sobresale por su rigor empírico y claridad expositiva\") con una crítica puntual (\"dedica poco espacio a las soluciones técnicas de explicabilidad\").",
    "leccion": {
      "concepto": "La estructura concesiva \"Aunque [fortaleza], [limitación]\" es clásica en reseñas académicas para expresar juicios matizados.",
      "regla": "Identifica ambos polos de la oración concesiva: el mérito reconocido y el área de oportunidad señalada.",
      "pasos": "Mérito: rigor y claridad. Limitación: poca profundidad en explicabilidad técnica."
    },
    "subarea": "5.1 Comprensión lectora"
  },
  {
    "id": "e51",
    "area": "lenguaje",
    "grupo_id": "lect_resena",
    "tema": "Comprensión lectora (Estudio - Reseña académica): Evaluación mediante caso análogo",
    "texto": "En su obra \"Algoritmos en la vida pública\" (2025), Laura Méndez examina cómo los modelos predictivos empleados en créditos bancarios y selección de personal reproducen sesgos históricos cuando se entrenan con registros desbalanceados. A partir del análisis comparado de doce casos en América Latina, la autora demuestra que la opacidad de las cajas negras impide a los afectados impugnar decisiones automatizadas. Aunque el libro sobresale por su rigor empírico y claridad expositiva, dedica poco espacio a las soluciones técnicas de explicabilidad algorítmica, lo que deja al lector técnico con ganas de mayor profundidad metodológica.",
    "q": "¿Cuál situación ilustra directamente la problemática central analizada en el libro?",
    "opts": [
      "Un sistema automático rechaza sistemáticamente solicitudes de crédito de ciertos códigos postales sin que el banco pueda explicar al cliente el criterio exacto del rechazo",
      "Un servidor web se cae durante una venta nocturna por falta de memoria RAM",
      "Una empresa actualiza su software contable para cumplir con nuevas facturas electrónicas"
    ],
    "a": 0,
    "why": "Combina los dos elementos centrales del libro: reproducción de sesgos históricos (por código postal) y opacidad que impide impugnar o conocer el criterio del rechazo.",
    "leccion": {
      "concepto": "Las preguntas de evaluación en el ámbito de estudio piden reconocer un caso del mundo real que encarne el fenómeno descrito en la lectura.",
      "regla": "Busca el ejemplo que refleje tanto la causa (sesgo en datos) como la consecuencia (opacidad ante el afectado).",
      "pasos": "Rechazo sesgado por código postal + imposibilidad de explicar el criterio = problema exacto del libro."
    },
    "subarea": "5.1 Comprensión lectora"
  },
  {
    "id": "e52",
    "area": "lenguaje",
    "tema": "Redacción indirecta (Comunicativa): Protocolo de proyecto de investigación",
    "q": "Un estudiante redacta el planteamiento del problema para su protocolo de proyecto de investigación de tesis. ¿Cuál fragmento utiliza el registro y estilo adecuados para este género?",
    "opts": [
      "Y bueno, la verdad es que casi nadie entiende por qué los alumnos reprueban cálculo, así que quiero investigar qué onda con eso.",
      "Considerando los índices de reprobación registrados en los últimos tres ciclos, la presente investigación busca determinar los factores académicos asociados al bajo rendimiento en cálculo diferencial.",
      "Oigan, sería padrísimo que entre todos averigüemos por qué tantos chavos truenan la materia de cálculo en primer semestre."
    ],
    "a": 1,
    "why": "Un protocolo de investigación exige registro formal, objetividad, precisión terminológica y estilo impersonal (\"la presente investigación busca determinar...\").",
    "leccion": {
      "concepto": "En la dimensión comunicativa de Redacción Indirecta debes elegir el texto cuyo registro (formal/impersonal) y estructura correspondan al género solicitado.",
      "regla": "Protocolo de investigación = tercera persona o modo impersonal, sin marcas de oralidad (\"bueno\", \"la verdad\", \"qué onda\", \"oigan\").",
      "pasos": "Descarta inmediatamente opciones con muletillas orales o tuteo."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e53",
    "area": "lenguaje",
    "tema": "Redacción indirecta (Comunicativa): Artículo de divulgación científica",
    "q": "Una revista dirigida al público general solicita un párrafo inicial para un artículo de divulgación científica sobre computación cuántica. ¿Cuál opción cumple mejor el propósito comunicativo?",
    "opts": [
      "Mientras una computadora tradicional procesa información en bits que valen 0 o 1, una computadora cuántica aprovecha propiedades de la física subatómica para explorar múltiples estados en paralelo, lo que abre nuevas posibilidades en medicina y materiales.",
      "Sea H un espacio de Hilbert complejo de dimensión 2ⁿ con operadores unitarios hermíticos sobre el producto tensorial de qubits entrelazados.",
      "Las compus cuánticas están súper locas porque hacen magia negra con los electrones y van a hackear todo mañana mismo."
    ],
    "a": 0,
    "why": "La divulgación científica busca rigor conceptual explicado con lenguaje accesible y claro para público no especialista, evitando tanto el tecnicismo impenetrable como el sensacionalismo coloquial.",
    "leccion": {
      "concepto": "El artículo de divulgación científica traduce conocimiento riguroso a un público amplio sin caer en vulgarismos ni en jerga exclusiva de especialistas.",
      "regla": "Divulgación científica = precisión + claridad accesible (ni excesivamente hermético ni coloquial/sensacionalista).",
      "pasos": "Descarta la fórmula ultraespecializada (espacio de Hilbert) y el tono sensacionalista (\"magia negra\")."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e54",
    "area": "lenguaje",
    "tema": "Redacción indirecta (Comunicativa): Carta de exposición de motivos",
    "q": "Un egresado redacta una carta de exposición de motivos para postularse a una maestría en Ciencias de la Computación. ¿Cuál fragmento es el más adecuado para este género?",
    "opts": [
      "Solicito mi ingreso al programa de maestría debido a que mi experiencia en análisis de datos y mi interés en el aprendizaje automático se alinean con las líneas de investigación del departamento.",
      "Me urge que me acepten en la maestría porque ahorita no tengo trabajo y mis papás dicen que debo seguir estudiando.",
      "Les mando este recado para ver si me dan chance de entrar a su posgrado, ya que me caen muy bien los profesores."
    ],
    "a": 0,
    "why": "Una carta de exposición de motivos debe presentar argumentos académicos y profesionales pertinentes con registro formal y respetuoso.",
    "leccion": {
      "concepto": "La carta de exposición de motivos pertenece al ámbito de participación social/académica y busca persuadir mediante méritos, objetivos claros y formalidad.",
      "regla": "Evita argumentos personales irrelevantes, urgencias informales o coloquialismos (\"me urge\", \"dar chance\").",
      "pasos": "Elige el fragmento que conecta trayectoria previa con objetivos académicos en tono formal."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e55",
    "area": "lenguaje",
    "tema": "Redacción indirecta (Comunicativa): Editorial de periódico",
    "q": "¿Cuál de los siguientes fragmentos corresponde a las características comunicativas de un editorial de periódico?",
    "opts": [
      "La reciente aprobación de la ley de protección de datos personales representa un avance necesario; sin embargo, sin un organismo autónomo con presupuesto suficiente, la norma corre el riesgo de convertirse en letra muerta.",
      "Ayer a las 14:00 horas se inauguró la feria estatal del libro con la asistencia de 400 personas y diez casas editoriales.",
      "Estimado comité: adjunto mi currículum vitae para participar en la vacante de editor junior publicada el lunes."
    ],
    "a": 0,
    "why": "El editorial periodístico expresa la postura institucional y argumentada de un medio sobre un tema de actualidad, combinando análisis y valoración crítica.",
    "leccion": {
      "concepto": "A diferencia de la nota informativa (solo hechos) o la carta formal, el editorial argumenta una opinión institucional sobre un asunto público (\"la editorial\" se refiere a una casa editora).",
      "regla": "Editorial de periódico = postura argumentada y crítica sobre un tema de interés público en tono formal.",
      "pasos": "Identifica el texto que emite una valoración argumentada sobre una ley reciente."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e56",
    "area": "lenguaje",
    "tema": "Redacción indirecta (Comunicativa): Convocatoria institucional",
    "q": "Una universidad necesita publicar el encabezado de una convocatoria para un concurso de programación. ¿Cuál redacción cumple mejor con la claridad y estructura de este género?",
    "opts": [
      "La Facultad de Ingeniería convoca a estudiantes inscritos en licenciatura a participar en el XII Concurso Anual de Programación, que se celebrará el 20 de noviembre conforme a las siguientes bases.",
      "Si te gusta programar y no tienes nada que hacer en noviembre, cáele al concurso que estamos armando en el auditorio.",
      "En este ensayo analizaremos por qué los concursos de programación han cobrado relevancia pedagógica en la última década."
    ],
    "a": 0,
    "why": "Identifica claramente al organismo convocante, a la población objetivo, el evento, la fecha y remite a las bases en tono institucional.",
    "leccion": {
      "concepto": "La convocatoria tiene una estructura convencional: emisor institucional + verbo performativo (\"convoca\") + destinatarios + objeto + bases.",
      "regla": "Busca el formato institucional completo y objetivo; descarta invitaciones informales o textos de otro género (como ensayo).",
      "pasos": "\"La Facultad... convoca a... conforme a las siguientes bases\" es la fórmula exacta del género."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e57",
    "area": "lenguaje",
    "tema": "Redacción indirecta (Comunicativa): Reseña académica",
    "q": "¿Cuál fragmento cumple adecuadamente con el propósito comunicativo de una reseña académica?",
    "opts": [
      "En esta obra, el autor sintetiza con claridad los fundamentos de la arquitectura de computadoras; no obstante, la ausencia de ejercicios resueltos dificulta su uso como guía de autoestudio.",
      "Por medio de la presente, hago constar que el alumno cursó satisfactoriamente la asignatura de Arquitectura de Computadoras.",
      "¡No te pierdas este increíble libro que cambiará tu vida informática para siempre! ¡Cómpralo hoy con descuento!"
    ],
    "a": 0,
    "why": "Una reseña académica describe brevemente el contenido de la obra y ofrece una evaluación crítica fundamentada de sus aciertos y limitaciones.",
    "leccion": {
      "concepto": "La reseña académica no es una constancia administrativa ni un anuncio publicitario: informa y evalúa críticamente una publicación.",
      "regla": "Síntesis del contenido + juicio crítico balanceado = Reseña académica.",
      "pasos": "Descarta la constancia y el anuncio comercial; elige la valoración balanceada de la obra."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e58",
    "area": "lenguaje",
    "tema": "Redacción indirecta: concordancia de género y número",
    "q": "El catálogo y la revista se enviaron al mismo taller. ¿Qué oración concuerda con ambos documentos?",
    "opts": [
      "El catálogo y la revista quedaron encuadernados.",
      "El catálogo y la revista quedaron encuadernadas.",
      "El catálogo y la revista quedó encuadernado."
    ],
    "a": 0,
    "why": "El sujeto coordinado exige un verbo plural. El participio se refiere a dos sustantivos de distinto género y toma el masculino plural.",
    "leccion": {
      "concepto": "En «el catálogo y la revista», los dos sustantivos forman conjuntamente el sujeto de «quedaron».",
      "regla": "Cuando un adjetivo predicativo se aplica a dos nombres coordinados de distinto género, usa el masculino plural.",
      "pasos": "Comprueba primero el número de «quedaron» y luego el género y el número de «encuadernados»."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e59",
    "area": "lenguaje",
    "tema": "Redacción indirecta (Ortográfica): Tilde diacrítica en monosílabos (mí/mi, tú/tu, él/el, sé/se)",
    "q": "Una editora quiere indicar que conoce la fecha de entrega del manuscrito. ¿Qué mensaje emplea correctamente las tildes?",
    "opts": [
      "Ya se que tú manuscrito llega el martes.",
      "Ya sé que tu manuscrito llega el martes.",
      "Ya sé que tú manuscrito llega el martes."
    ],
    "a": 1,
    "why": "«Sé» expresa lo que sabe la editora. El posesivo «tu» acompaña al sustantivo «manuscrito» y se escribe sin tilde.",
    "leccion": {
      "concepto": "La tilde diacrítica distingue «sé», forma de saber o ser, de «se», pronombre. También distingue «tú», pronombre, de «tu», posesivo.",
      "regla": "Reconoce la función de cada palabra antes de decidir si lleva tilde.",
      "pasos": "Sustituye «sé» por «conozco» y el grupo «tu manuscrito» por «el manuscrito tuyo» para identificar las funciones."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e60",
    "area": "lenguaje",
    "tema": "Redacción indirecta (Gramatical y semántica): Cohesión léxico-semántica",
    "q": "Seleccione la oración que presenta mayor coherencia y cohesión semántica:",
    "opts": [
      "El sistema de respaldo falló durante la tormenta; en consecuencia, el equipo activó el protocolo de recuperación de datos.",
      "El sistema de respaldo falló durante la tormenta; sin embargo, el equipo activó el protocolo de recuperación porque falló el sistema.",
      "El sistema de respaldo falló durante la tormenta; además, aunque por lo tanto el protocolo se activó."
    ],
    "a": 0,
    "why": "El conector consecutivo \"en consecuencia\" enlaza con lógica causa-efecto el fallo con la activación del protocolo, sin redundancias ni acumulación contradictoria de conectores.",
    "leccion": {
      "concepto": "La cohesión léxico-semántica garantiza que las ideas se conecten con marcadores lógicos adecuados y sin repetir información innecesariamente.",
      "regla": "Causa (falló el respaldo) -> Consecuencia lógica (en consecuencia, se activó recuperación). Nunca encadenes conectores contradictorios (\"además, aunque por lo tanto\").",
      "pasos": "Descarta la redundancia y la cadena rota de conectores; elige la relación causa-efecto limpia."
    },
    "subarea": "5.2 Redacción indirecta"
  },
  {
    "id": "e61",
    "area": "lenguaje",
    "grupo_id": "lectura_est_articulo",
    "subarea": "5.1 Comprensión lectora",
    "tema": "Comprensión lectora (Estudio - Artículo divulgativo): Identificación de causa principal",
    "texto": "LECTURA (Estudio — Artículo de divulgación): Durante la última década, las islas de calor urbanas han elevado la temperatura nocturna de diversas metrópolis hasta 4 °C por encima de sus zonas rurales vecinas. Este fenómeno responde principalmente a la sustitución de vegetación por asfalto y concreto, materiales que absorben radiación solar durante el día y la liberan lentamente por la noche. Aunque pintar azoteas de blanco ofrece un alivio inmediato y económico, los estudios longitudinales señalan que la combinación de corredores arbolados y pavimentos permeables produce una reducción térmica más estable y, adicionalmente, disminuye el escurrimiento pluvial que satura los drenajes.",
    "q": "De acuerdo con el texto, ¿cuál es la causa principal del aumento de temperatura nocturna en las ciudades?",
    "opts": [
      "El reemplazo de áreas verdes por superficies como asfalto y concreto que retienen y liberan calor lentamente",
      "La falta de pintura blanca en los edificios residenciales de las zonas rurales",
      "El exceso de lluvia que enfría rápidamente los drenajes subterráneos"
    ],
    "a": 0,
    "why": "El segundo enunciado señala explícitamente que el fenómeno \"responde principalmente a la sustitución de vegetación por asfalto y concreto, materiales que absorben radiación solar durante el día y la liberan lentamente por la noche\".",
    "leccion": {
      "concepto": "Los reactivos de identificación de información evalúan la localización precisa de datos explícitos en el texto.",
      "regla": "Busca el conector causal exacto en la lectura (\"responde principalmente a...\") y no agregues información externa.",
      "pasos": "Ubica la oración sobre la causa principal y contrasta literalmente con las tres opciones."
    }
  },
  {
    "id": "e62",
    "area": "lenguaje",
    "grupo_id": "lectura_est_articulo",
    "subarea": "5.1 Comprensión lectora",
    "tema": "Comprensión lectora (Estudio - Artículo divulgativo): Interpretación de ventaja comparativa",
    "texto": "LECTURA (Estudio — Artículo de divulgación): Durante la última década, las islas de calor urbanas han elevado la temperatura nocturna de diversas metrópolis hasta 4 °C por encima de sus zonas rurales vecinas. Este fenómeno responde principalmente a la sustitución de vegetación por asfalto y concreto, materiales que absorben radiación solar durante el día y la liberan lentamente por la noche. Aunque pintar azoteas de blanco ofrece un alivio inmediato y económico, los estudios longitudinales señalan que la combinación de corredores arbolados y pavimentos permeables produce una reducción térmica más estable y, adicionalmente, disminuye el escurrimiento pluvial que satura los drenajes.",
    "q": "¿Qué diferencia clave establece el autor entre pintar azoteas de blanco y crear corredores arbolados con pavimentos permeables?",
    "opts": [
      "Pintar azoteas da un efecto rápido y de bajo costo, mientras que los corredores y pavimentos permeables logran mayor estabilidad térmica y ayudan a mitigar inundaciones",
      "Pintar azoteas es completamente ineficaz y solo los pavimentos permeables reducen el calor",
      "Los corredores arbolados son más económicos a corto plazo que pintar azoteas"
    ],
    "a": 0,
    "why": "El texto reconoce el alivio inmediato y económico de las azoteas blancas, pero contrasta esa ventaja con la mayor estabilidad térmica y el beneficio hídrico adicional de corredores arbolados y pavimentos permeables.",
    "leccion": {
      "concepto": "En comprensión lectora, el conector concesivo \"Aunque...\" introduce una ventaja real antes de presentar una alternativa superior o más completa.",
      "regla": "Descarta opciones extremas (\"completamente ineficaz\") que contradigan concesiones explícitas del texto.",
      "pasos": "Observa el contraste \"Aunque... inmediato y económico\" vs \"más estable y disminuye el escurrimiento pluvial\"."
    }
  },
  {
    "id": "e63",
    "area": "lenguaje",
    "grupo_id": "lectura_est_articulo",
    "subarea": "5.1 Comprensión lectora",
    "tema": "Comprensión lectora (Estudio - Artículo divulgativo): Evaluación con caso análogo",
    "texto": "LECTURA (Estudio — Artículo de divulgación): Durante la última década, las islas de calor urbanas han elevado la temperatura nocturna de diversas metrópolis hasta 4 °C por encima de sus zonas rurales vecinas. Este fenómeno responde principalmente a la sustitución de vegetación por asfalto y concreto, materiales que absorben radiación solar durante el día y la liberan lentamente por la noche. Aunque pintar azoteas de blanco ofrece un alivio inmediato y económico, los estudios longitudinales señalan que la combinación de corredores arbolados y pavimentos permeables produce una reducción térmica más estable y, adicionalmente, disminuye el escurrimiento pluvial que satura los drenajes.",
    "q": "¿Cuál de las siguientes políticas municipales aplica de manera más fiel las conclusiones del texto?",
    "opts": [
      "Reemplazar estacionamientos de asfalto por adoquín permeable y plantar franjas continuas de árboles nativos en avenidas principales",
      "Sustituir los parques vecinales por techos de concreto pintados de gris oscuro",
      "Prohibir el uso de pintura clara en escuelas y hospitales públicos"
    ],
    "a": 0,
    "why": "Combinar superficies permeables con arbolado urbano traslada directamente la solución integral destacada por los estudios longitudinales citados en el texto.",
    "leccion": {
      "concepto": "Los reactivos de evaluación de contenido piden aplicar las ideas del texto a un escenario nuevo coherente con la evidencia presentada.",
      "regla": "Elige el escenario que reproduce los principios clave del texto sin contradecir ninguna premisa.",
      "pasos": "Conecta \"pavimentos permeables + corredores arbolados\" con \"adoquín permeable + franjas continuas de árboles\"."
    }
  },
  {
    "id": "e64",
    "area": "lenguaje",
    "grupo_id": "lectura_lit_cronica",
    "subarea": "5.1 Comprensión lectora",
    "tema": "Comprensión lectora (Literario - Crónica): Identificación de detalle narrativo",
    "texto": "LECTURA (Literario — Crónica breve): Cada domingo al amanecer, don Anselmo abría su pequeño taller de relojería no para atender clientes —el letrero de \"Cerrado\" permanecía colgado tras el vidrio—, sino para dar cuerda a treinta relojes antiguos que sus dueños jamás volvieron a recoger. \"Si se detienen demasiado tiempo, los aceites se endurecen y el tiempo se oxida\", solía decir mientras ajustaba un péndulo de latón. Los vecinos pensaban que guardaba aquellas piezas por nostalgia; en realidad, mantenía intacta la promesa de que, si algún nieto aparecía décadas después con un recibo amarillento, el reloj seguiría marcando la hora exacta.",
    "q": "Según la crónica, ¿por qué abría don Anselmo su taller los domingos al amanecer?",
    "opts": [
      "Para dar cuerda y mantener en funcionamiento los relojes antiguos que nadie volvió a recoger",
      "Para vender a coleccionistas los treinta relojes olvidados por sus clientes",
      "Para limpiar el letrero del escaparate antes de recibir al público general"
    ],
    "a": 0,
    "why": "El texto afirma literalmente que abría \"no para atender clientes..., sino para dar cuerda a treinta relojes antiguos que sus dueños jamás volvieron a recoger\".",
    "leccion": {
      "concepto": "Las crónicas literarias suelen incluir aclaraciones entre guiones largos (incisos) que descartan malentendidos.",
      "regla": "Presta atención a la estructura \"no para X, sino para Y\": la respuesta literal está en Y.",
      "pasos": "Ubica el \"sino para dar cuerda...\" en la primera oración."
    }
  },
  {
    "id": "e65",
    "area": "lenguaje",
    "grupo_id": "lectura_lit_cronica",
    "subarea": "5.1 Comprensión lectora",
    "tema": "Comprensión lectora (Literario - Crónica): Interpretación del motivo profundo",
    "texto": "LECTURA (Literario — Crónica breve): Cada domingo al amanecer, don Anselmo abría su pequeño taller de relojería no para atender clientes —el letrero de \"Cerrado\" permanecía colgado tras el vidrio—, sino para dar cuerda a treinta relojes antiguos que sus dueños jamás volvieron a recoger. \"Si se detienen demasiado tiempo, los aceites se endurecen y el tiempo se oxida\", solía decir mientras ajustaba un péndulo de latón. Los vecinos pensaban que guardaba aquellas piezas por nostalgia; en realidad, mantenía intacta la promesa de que, si algún nieto aparecía décadas después con un recibo amarillento, el reloj seguiría marcando la hora exacta.",
    "q": "¿Qué rasgo del protagonista se destaca al final del relato frente a lo que suponían los vecinos?",
    "opts": [
      "Su sentido de fidelidad y compromiso profesional más allá de la simple nostalgia",
      "Su desconfianza hacia las familias que perdían sus recibos",
      "Su incapacidad para reparar mecanismos modernos de cuarzo"
    ],
    "a": 0,
    "why": "El cierre contrapone la suposición de los vecinos (\"nostalgia\") con la realidad (\"mantenía intacta la promesa\" de entregar cada reloj funcionando si alguien regresaba).",
    "leccion": {
      "concepto": "La interpretación en textos literarios exige distinguir la apariencia (lo que otros creen) de la motivación real revelada por el narrador.",
      "regla": "Fíjate en marcadores de contraste como \"en realidad...\": ahí reside la tesis interpretativa del relato.",
      "pasos": "Contrasta \"nostalgia\" con \"mantenía intacta la promesa\" -> compromiso y fidelidad profesional."
    }
  },
  {
    "id": "e66",
    "area": "lenguaje",
    "grupo_id": "lectura_lit_cronica",
    "subarea": "5.1 Comprensión lectora",
    "tema": "Comprensión lectora (Literario - Crónica): Evaluación de recurso estilístico",
    "texto": "LECTURA (Literario — Crónica breve): Cada domingo al amanecer, don Anselmo abría su pequeño taller de relojería no para atender clientes —el letrero de \"Cerrado\" permanecía colgado tras el vidrio—, sino para dar cuerda a treinta relojes antiguos que sus dueños jamás volvieron a recoger. \"Si se detienen demasiado tiempo, los aceites se endurecen y el tiempo se oxida\", solía decir mientras ajustaba un péndulo de latón. Los vecinos pensaban que guardaba aquellas piezas por nostalgia; en realidad, mantenía intacta la promesa de que, si algún nieto aparecía décadas después con un recibo amarillento, el reloj seguiría marcando la hora exacta.",
    "q": "¿Con qué finalidad incluye el autor la frase \"el tiempo se oxida\" en boca del relojero?",
    "opts": [
      "Para expresar de forma metafórica que el descuido y el olvido deterioran tanto los mecanismos como la memoria que representan",
      "Para demostrar un principio químico sobre la corrosión del latón por la humedad atmosférica",
      "Para indicar que los relojes antiguos ya no tenían reparación posible"
    ],
    "a": 0,
    "why": "Es una metáfora que enlaza el deterioro físico del mecanismo detenido con el valor simbólico del paso del tiempo y la memoria preservada.",
    "leccion": {
      "concepto": "Evaluar la forma de un texto literario consiste en identificar el efecto expresivo de metáforas, diálogos o contrastes.",
      "regla": "Una expresión figurada (\"el tiempo se oxida\") cumple una función simbólica/estilística, no un reporte químico literal.",
      "pasos": "Descarta la lectura literal científica y elige el sentido metafórico coherente con el relato."
    }
  },
  {
    "id": "e67",
    "area": "lenguaje",
    "grupo_id": "lectura_soc_reglamento",
    "subarea": "5.1 Comprensión lectora",
    "tema": "Comprensión lectora (Participación social - Reglamento): Identificación de requisito",
    "texto": "LECTURA (Participación social — Lineamientos de préstamo bibliotecario): La biblioteca universitaria otorga préstamos a domicilio de hasta cuatro libros por un plazo de siete días naturales a estudiantes con credencial vigente. Los ejemplares marcados con etiqueta roja pertenecen a la colección de reserva y solo pueden consultarse en sala durante un máximo de tres horas. En caso de retraso en la devolución de material a domicilio, el sistema suspenderá automáticamente nuevos préstamos durante dos días por cada día de atraso, sin aplicar multas monetarias.",
    "q": "Según los lineamientos, ¿qué restricción aplica a los libros marcados con etiqueta roja?",
    "opts": [
      "Solo pueden consultarse dentro de la sala por un máximo de tres horas",
      "Pueden llevarse a domicilio hasta por siete días con credencial vigente",
      "Generan una multa económica diaria en caso de devolución tardía"
    ],
    "a": 0,
    "why": "El texto especifica que los ejemplares con etiqueta roja son de reserva y \"solo pueden consultarse en sala durante un máximo de tres horas\".",
    "leccion": {
      "concepto": "En textos normativos de participación social (reglamentos, convocatorias), las excepciones y condiciones están redactadas con límites exactos.",
      "regla": "Verifica sujeto exacto (\"etiqueta roja\") y condición (\"en sala\", \"máximo tres horas\").",
      "pasos": "No mezcles la regla general de préstamo a domicilio con la excepción de reserva (etiqueta roja)."
    }
  },
  {
    "id": "e68",
    "area": "lenguaje",
    "grupo_id": "lectura_soc_reglamento",
    "subarea": "5.1 Comprensión lectora",
    "tema": "Comprensión lectora (Participación social - Reglamento): Interpretación de sanción",
    "texto": "LECTURA (Participación social — Lineamientos de préstamo bibliotecario): La biblioteca universitaria otorga préstamos a domicilio de hasta cuatro libros por un plazo de siete días naturales a estudiantes con credencial vigente. Los ejemplares marcados con etiqueta roja pertenecen a la colección de reserva y solo pueden consultarse en sala durante un máximo de tres horas. En caso de retraso en la devolución de material a domicilio, el sistema suspenderá automáticamente nuevos préstamos durante dos días por cada día de atraso, sin aplicar multas monetarias.",
    "q": "Si un estudiante devuelve un libro de préstamo a domicilio 3 días después de la fecha límite, ¿qué consecuencia establece el reglamento?",
    "opts": [
      "No podrá solicitar nuevos préstamos durante 6 días, sin tener que pagar dinero",
      "Deberá pagar una multa equivalente a tres días de salario mínimo",
      "Perderá permanentemente su credencial universitaria"
    ],
    "a": 0,
    "why": "La regla indica suspensión automática de 2 días por cada día de atraso (3 × 2 = 6 días) y aclara \"sin aplicar multas monetarias\".",
    "leccion": {
      "concepto": "Interpretar cláusulas normativas implica aplicar correctamente la proporcionalidad o condición descrita al caso concreto.",
      "regla": "Aplica la regla exacta: 3 días de atraso × 2 días de suspensión = 6 días, sin costo económico.",
      "pasos": "Multiplica 3 × 2 = 6 y verifica la cláusula final \"sin aplicar multas monetarias\"."
    }
  },
  {
    "id": "e69",
    "area": "lenguaje",
    "grupo_id": "lectura_soc_reglamento",
    "subarea": "5.1 Comprensión lectora",
    "tema": "Comprensión lectora (Participación social - Reglamento): Evaluación de intención normativa",
    "texto": "LECTURA (Participación social — Lineamientos de préstamo bibliotecario): La biblioteca universitaria otorga préstamos a domicilio de hasta cuatro libros por un plazo de siete días naturales a estudiantes con credencial vigente. Los ejemplares marcados con etiqueta roja pertenecen a la colección de reserva y solo pueden consultarse en sala durante un máximo de tres horas. En caso de retraso en la devolución de material a domicilio, el sistema suspenderá automáticamente nuevos préstamos durante dos días por cada día de atraso, sin aplicar multas monetarias.",
    "q": "¿Cuál es el propósito principal de restringir la colección de reserva únicamente a consulta en sala por tres horas?",
    "opts": [
      "Garantizar que libros de alta demanda permanezcan disponibles para el mayor número posible de estudiantes el mismo día",
      "Evitar que los alumnos utilicen su credencial universitaria dentro de la biblioteca",
      "Aumentar la recaudación financiera por concepto de retrasos en devoluciones"
    ],
    "a": 0,
    "why": "Limitar a consulta breve en sala libros de reserva asegura rotación rápida y acceso equitativo; además, el reglamento descarta explícitamente cualquier multa monetaria.",
    "leccion": {
      "concepto": "Evaluar el propósito de una norma consiste en inferir el objetivo práctico y coherente detrás de la regla.",
      "regla": "Descarta cualquier opción que contradiga el texto (aquí no hay recaudación financiera).",
      "pasos": "Conecta \"colección de reserva\" + \"máximo tres horas en sala\" con disponibilidad compartida para múltiples estudiantes."
    }
  }
];

const BIBLIOTECA_TEMAS = [
  {
    "tema": "Búsqueda binaria y complejidad logarítmica",
    "area": "algoritmia",
    "concepto": "La búsqueda binaria busca un elemento partiendo a la mitad en cada paso, igual que buscar una palabra en un diccionario abriéndolo exactamente al centro.",
    "regla": "Requisito obligatorio: el arreglo DEBE estar ordenado. Complejidad temporal promedio y peor caso: O(log n).",
    "pasos": "1. Comparar con el centro. 2. Descartar la mitad donde seguro no está. 3. Repetir: partir sucesivamente a la mitad equivale al logaritmo en base 2.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En un arreglo ordenado, ¿cuál es la complejidad temporal de la búsqueda binaria?",
      "opts": [
        "O(n)",
        "O(log n)",
        "O(n log n)"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "En cada paso descarta la mitad de los elementos, por lo que el número de comparaciones crece con el logaritmo del tamaño."
    }
  },
  {
    "tema": "Estructuras lineales: Pila (LIFO) vs Cola (FIFO)",
    "area": "algoritmia",
    "concepto": "Imagina una pila de platos: el último plato que colocas encima es el primero que retiras. En cambio, una cola es la fila del banco: el primero que llega es el primero atendido.",
    "regla": "Pila = LIFO (Last In, First Out). Cola = FIFO (First In, First Out).",
    "pasos": "Identifica la regla de salida en el reactivo: \"último en entrar, primero en salir\" = Pila.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Una estructura en la que el último elemento en entrar es el primero en salir se denomina:",
      "opts": [
        "Cola",
        "Pila",
        "Árbol"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La pila es LIFO (last in, first out). La cola es FIFO."
    }
  },
  {
    "tema": "Tablas Hash y funciones hash",
    "area": "algoritmia",
    "concepto": "Una tabla hash usa una fórmula matemática que transforma la clave directamente en la casilla de memoria donde está guardado el dato, sin tener que buscar elemento por elemento.",
    "regla": "La búsqueda, inserción y borrado promedio en una tabla hash se hace en tiempo constante O(1).",
    "pasos": "La tabla hash no ordena datos; su superpoder es el acceso instantáneo O(1) mediante la clave.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "La principal ventaja de una tabla hash es que permite:",
      "opts": [
        "Mantener los datos ordenados",
        "Localizar un elemento por su clave en tiempo promedio O(1)",
        "Recorrer los datos en orden alfabético"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La función hash calcula la posición del elemento, evitando recorrer la estructura completa."
    }
  },
  {
    "tema": "Recursión y caso base",
    "area": "algoritmia",
    "concepto": "Una función recursiva se llama a sí misma para resolver un problema más pequeño. El caso base es el freno de mano: la condición donde la función responde directamente sin volverse a llamar.",
    "regla": "Todo algoritmo recursivo necesita al menos un caso base. Sin él ocurre un Stack Overflow (desbordamiento de pila).",
    "pasos": "Busca siempre la condición if de parada (ej. if n <= 1 return 1); ese es el caso base.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En un algoritmo recursivo, ¿qué elemento impide que la recursión continúe indefinidamente?",
      "opts": [
        "El caso base, que detiene las llamadas",
        "La variable global que acumula el resultado",
        "La llamada a la función dentro de sí misma"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Sin un caso base que corte la recursión, las llamadas se apilan hasta agotar la memoria."
    }
  },
  {
    "tema": "Algoritmos de ordenamiento: Quicksort",
    "area": "algoritmia",
    "concepto": "Quicksort elige un elemento pivote y acomoda los menores a la izquierda y los mayores a la derecha, repitiendo el proceso en cada mitad.",
    "regla": "Quicksort promedia O(n log n), superando ampliamente a los algoritmos cuadráticos elementales O(n²) como burbuja e inserción.",
    "pasos": "Para ordenar n elementos, O(n log n) es drásticamente más eficiente que O(n²).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Qué algoritmo de ordenamiento tiene mejor complejidad en el caso promedio?",
      "opts": [
        "Ordenamiento burbuja, O(n²)",
        "Quicksort, O(n log n)",
        "Ordenamiento por inserción, O(n²)"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Quicksort divide el problema y ordena por particiones; su costo promedio es O(n log n)."
    }
  },
  {
    "tema": "Árboles binarios de búsqueda: Recorrido Inorden",
    "area": "algoritmia",
    "concepto": "En un árbol binario de búsqueda, los menores están a la izquierda de la raíz y los mayores a la derecha. El recorrido Inorden visita: Izquierda -> Raíz -> Derecha.",
    "regla": "Regla de oro: En un ABB, el recorrido Inorden siempre produce los elementos ordenados de menor a mayor.",
    "pasos": "Asocia: \"Inorden\" = \"En orden ascendente\". Preorden empieza en raíz; Postorden termina en raíz.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En un árbol binario de búsqueda, ¿qué recorrido entrega los elementos en orden ascendente?",
      "opts": [
        "Preorden",
        "Inorden",
        "Postorden"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El recorrido inorden visita izquierda, raíz y derecha, lo que produce la secuencia ordenada del ABB."
    }
  },
  {
    "tema": "Recorridos en grafos: BFS con cola",
    "area": "algoritmia",
    "concepto": "BFS (Breadth-First Search) explora un grafo nivel por nivel, como una onda que se expande: primero todos los vecinos inmediatos (distancia 1), luego los de distancia 2.",
    "regla": "BFS usa una COLA (FIFO) para visitar en orden de llegada. DFS (profundidad) usa una PILA (LIFO).",
    "pasos": "Amplitud/Nivel = Cola. Profundidad/Camino largo = Pila.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Para implementar un recorrido en amplitud (BFS) sobre un grafo se utiliza:",
      "opts": [
        "Una pila",
        "Una cola",
        "Un montículo"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "BFS procesa los nodos por niveles y necesita una cola para respetar el orden de descubrimiento."
    }
  },
  {
    "tema": "Sistemas numéricos: Binario a decimal",
    "area": "algoritmia",
    "concepto": "Cada posición en binario representa una potencia de 2, de derecha a izquierda: 1, 2, 4, 8, 16, 32...",
    "regla": "Para 1011: (1×8) + (0×4) + (1×2) + (1×1) = 8 + 0 + 2 + 1 = 11.",
    "pasos": "Multiplica cada bit por su potencia correspondiente (8, 4, 2, 1) y suma los resultados activos.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El número binario 1011 equivale en decimal a:",
      "opts": [
        "9",
        "11",
        "13"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "1·8 + 0·4 + 1·2 + 1·1 = 11."
    }
  },
  {
    "tema": "Leyes de De Morgan en lógica booleana",
    "area": "algoritmia",
    "concepto": "Las leyes de De Morgan dicen qué pasa al negar una combinación lógica completa: la negación se reparte a cada término y el conector se voltea.",
    "regla": "¬(p ∧ q) ≡ ¬p ∨ ¬q. Asimismo, ¬(p ∨ q) ≡ ¬p ∧ ¬q.",
    "pasos": "Invierte el conector central (∧ se vuelve ∨) y niega cada variable individualmente.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Aplicando la ley de De Morgan, la expresión ¬(p ∧ q) es equivalente a:",
      "opts": [
        "¬p ∧ ¬q",
        "¬p ∨ ¬q",
        "p ∨ q"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La negación de una conjunción equivale a la disyunción de las negaciones."
    }
  },
  {
    "tema": "Combinatoria: Combinaciones sin repetición",
    "area": "algoritmia",
    "concepto": "Una combinación selecciona elementos donde el orden NO importa (ej. elegir 2 frutas para ensalada: manzana y pera es el mismo combo que pera y manzana).",
    "regla": "Fórmula: C(n, r) = n! / [r!(n-r)!]. Para n=5 y r=2: (5×4) / (2×1) = 20 / 2 = 10.",
    "pasos": "Si el orden importara sería permutación (5×4 = 20). Como no importa, divides entre 2! (= 2): 20 / 2 = 10.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuántas combinaciones de 2 elementos se pueden formar con 5 elementos distintos?",
      "opts": [
        "10",
        "20",
        "5"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "C(5,2) = 5! / (2!·3!) = 10. El orden no importa, por eso no son 20."
    }
  },
  {
    "tema": "Complejidad algorítmica: Ciclos anidados",
    "area": "algoritmia",
    "concepto": "Si por cada vuelta de una rueda externa de n pasos, una rueda interna da otros n pasos, el total de pasos es n × n.",
    "regla": "Dos bucles anidados que recorren hasta n producen una complejidad cuadrática O(n²).",
    "pasos": "Multiplica las iteraciones: n × n = n² -> O(n²).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Un algoritmo con dos ciclos anidados, cada uno de 0 a n−1, tiene complejidad:",
      "opts": [
        "O(n)",
        "O(n²)",
        "O(log n)"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El ciclo interno se ejecuta n veces por cada una de las n iteraciones externas."
    }
  },
  {
    "tema": "Modelado formal: Redes de Petri",
    "area": "algoritmia",
    "concepto": "Una Red de Petri es una herramienta matemática y gráfica con lugares (círculos), transiciones (barras) y fichas (tokens) que fluyen simulando procesos simultáneos.",
    "regla": "Uso principal en sistemas computacionales: modelar concurrencia, sincronización, paralelismo y exclusión mutua.",
    "pasos": "Asocia inmediatamente: \"Redes de Petri\" = \"Sistemas concurrentes y sincronización\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Las redes de Petri se emplean principalmente para modelar:",
      "opts": [
        "Consultas a bases de datos",
        "Concurrencia y sincronización de procesos",
        "Diseño de interfaces gráficas"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Sus lugares y transiciones representan estados y eventos concurrentes con recursos compartidos."
    }
  },
  {
    "tema": "Acceso directo en arreglos",
    "area": "algoritmia",
    "concepto": "Los arreglos se guardan en memoria contigua. La computadora calcula la dirección exacta con una simple fórmula: dirección_base + (índice × tamaño).",
    "regla": "El acceso por índice en un arreglo es de tiempo constante O(1), sin importar el tamaño del arreglo.",
    "pasos": "No hay que buscar ni recorrer nada; es un salto directo de memoria en un solo paso de reloj.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Acceder a un elemento de un arreglo mediante su índice tiene complejidad:",
      "opts": [
        "O(1)",
        "O(n)",
        "O(log n)"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El arreglo ocupa posiciones contiguas: la dirección se calcula con una operación aritmética, sin recorrer."
    }
  },
  {
    "tema": "Peor caso de Quicksort",
    "area": "algoritmia",
    "concepto": "Quicksort es rápido cuando el pivote parte el arreglo a la mitad. Pero si el pivote elegido es el extremo (mínimo o máximo), una partición queda con 0 elementos y la otra con n-1.",
    "regla": "Quicksort tiene caso promedio O(n log n), pero su PEOR CASO es cuadrático O(n²).",
    "pasos": "Diferencia siempre caso promedio O(n log n) del peor caso O(n²) en Quicksort.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál es el peor caso de Quicksort?",
      "opts": [
        "O(n log n)",
        "O(n²)",
        "O(n)"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Con un pivote mal elegido (por ejemplo, el primero de un arreglo ya ordenado) las particiones quedan desbalanceadas y degenera en O(n²)."
    }
  },
  {
    "tema": "Mergesort (Ordenamiento por mezcla)",
    "area": "algoritmia",
    "concepto": "Mergesort divide a la mitad hasta tener listas de 1 elemento y luego las va mezclando en orden. Para hacer la mezcla ordenada necesita un espacio auxiliar de memoria.",
    "regla": "Mergesort garantiza O(n log n) en todos los casos (mejor, promedio y peor), pero requiere memoria extra O(n).",
    "pasos": "Ventaja de Mergesort: tiempo predecible O(n log n). Desventaja: no es in-situ, usa memoria O(n).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Mergesort se caracteriza por:",
      "opts": [
        "Ser O(n log n) pero requerir memoria adicional O(n)",
        "Ser O(n²) y ordenar en el mismo arreglo",
        "Ser O(n) y no necesitar memoria extra"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Divide y combina en tiempo O(n log n); la mezcla necesita un arreglo auxiliar, a diferencia de Quicksort."
    }
  },
  {
    "tema": "Precondición de la búsqueda binaria",
    "area": "algoritmia",
    "concepto": "Al comparar con el valor del medio, solo puedes saber si tu elemento buscado está a la izquierda o derecha si todos los elementos siguen un orden estricto.",
    "regla": "La búsqueda binaria REQUIERE estrictamente que la colección esté ordenada.",
    "pasos": "Si los datos están desordenados, la búsqueda binaria no sirve y arrojará resultados incorrectos.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Qué requisito indispensable tiene la búsqueda binaria?",
      "opts": [
        "Que el arreglo esté ordenado",
        "Que no haya elementos duplicados",
        "Que el tamaño sea potencia de dos"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Solo con el arreglo ordenado se puede descartar la mitad en cada comparación."
    }
  },
  {
    "tema": "Ordenamiento por selección (Selection sort)",
    "area": "algoritmia",
    "concepto": "Selection sort busca el menor elemento y lo coloca al frente, luego el menor del resto, y así sucesivamente con dos ciclos anidados.",
    "regla": "n(n-1)/2 = (n² - n)/2. En notación Big-O se ignoran constantes y potencias menores, quedando O(n²).",
    "pasos": "El término de mayor exponente es n², por lo que la complejidad asintótica es O(n²).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El ordenamiento por selección realiza aproximadamente n(n−1)/2 comparaciones. Su complejidad es:",
      "opts": [
        "O(n)",
        "O(n²)",
        "O(n log n)"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "n(n−1)/2 es un polinomio de grado 2; en notación asintótica se queda el término dominante."
    }
  },
  {
    "tema": "Programación dinámica y Mochila 0/1",
    "area": "algoritmia",
    "concepto": "En la mochila 0/1 cada objeto se toma entero o se deja. Probar todas las combinaciones es exponencial, pero muchos subproblemas se repiten una y otra vez.",
    "regla": "Los dos requisitos para aplicar Programación Dinámica son: 1) Subestructura óptima y 2) Subproblemas superpuestos.",
    "pasos": "El algoritmo voraz (greedy) falla en la mochila 0/1 porque no puede partir objetos; requiere programación dinámica.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El problema de la mochila 0/1 se resuelve con programación dinámica porque:",
      "opts": [
        "Un algoritmo voraz siempre encuentra el óptimo",
        "Presenta subproblemas superpuestos y subestructura óptima",
        "Se puede resolver recorriendo una sola vez el arreglo"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La decisión de incluir o no cada objeto se reutiliza en muchos subproblemas; el voraz falla en la versión 0/1."
    }
  },
  {
    "tema": "Montículo binario (Heap): Inserción",
    "area": "algoritmia",
    "concepto": "Un montículo binario mantiene la raíz como el elemento prioritario (mínimo o máximo). Al insertar un nuevo elemento, se coloca al final y \"flota\" comparándose con sus padres.",
    "regla": "La altura de un montículo de n nodos es log₂ n. Por eso la inserción y extracción toman O(log n).",
    "pasos": "Acceso al extremo = O(1). Reorganizar el árbol al insertar o eliminar = O(log n).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En un montículo binario mínimo (min-heap), obtener el elemento mínimo cuesta O(1) e insertar cuesta:",
      "opts": [
        "O(1)",
        "O(log n)",
        "O(n)"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La inserción sube el elemento por el árbol comparando con su padre: a lo sumo la altura, que es logarítmica."
    }
  },
  {
    "tema": "Lista enlazada vs Arreglo: Inserción al inicio",
    "area": "algoritmia",
    "concepto": "En una lista enlazada, para insertar al frente solo creas un nodo y apuntas su enlace a la antigua cabeza. En un arreglo tendrías que mover todos los demás elementos una casilla a la derecha.",
    "regla": "Lista enlazada: insertar al inicio = O(1), pero acceso por índice = O(n). Arreglo: acceso por índice = O(1), insertar al inicio = O(n).",
    "pasos": "Busca la fortaleza de la lista: cambios de apuntadores instantáneos O(1).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Respecto a un arreglo, una lista enlazada tiene como ventaja:",
      "opts": [
        "Insertar al inicio en O(1)",
        "Acceder a cualquier posición en O(1)",
        "Ocupar menos memoria por elemento"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Solo se reajustan apuntadores; en cambio el acceso por índice exige recorrer O(n) nodos."
    }
  },
  {
    "tema": "Árbol Binario de Búsqueda degenerado",
    "area": "algoritmia",
    "concepto": "Si insertas valores en orden creciente en un ABB tradicional, cada nuevo nodo se irá a la derecha del anterior, formando una cadena lineal idéntica a una lista.",
    "regla": "Un ABB no balanceado con datos ordenados degenera en una lista con altura lineal O(n), degradando la búsqueda a O(n).",
    "pasos": "Para garantizar O(log n) siempre, se crearon árboles auto-balanceados como los árboles AVL o Rojo-Negro.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Si se insertan en un árbol binario de búsqueda los valores 1, 2, 3, 4, 5 en ese orden, la búsqueda pasa a ser:",
      "opts": [
        "O(log n), porque el árbol queda balanceado",
        "O(n), porque el árbol degenera en una lista",
        "O(1), porque las claves son consecutivas"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Las inserciones ordenadas producen un árbol sesgado; la altura es lineal (n − 1) y la búsqueda recorre todos los niveles."
    }
  },
  {
    "tema": "Grafos dispersos: Lista de adyacencia",
    "area": "algoritmia",
    "concepto": "Un grafo disperso tiene pocas conexiones entre nodos. Una matriz de adyacencia guardaría millones de ceros inútiles. La lista de adyacencia solo guarda los vecinos reales de cada nodo.",
    "regla": "Grafo disperso (pocas aristas) -> Lista de adyacencia O(V + E). Grafo denso (muchas aristas) -> Matriz de adyacencia O(V²).",
    "pasos": "Identifica \"disperso\" = ahorro de espacio = lista de adyacencia.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Para representar un grafo con muchos vértices y pocas aristas (disperso), conviene usar:",
      "opts": [
        "Matriz de adyacencia, que ocupa O(V²)",
        "Lista de adyacencia, que ocupa O(V+E)",
        "Matriz de incidencia, que ocupa O(V·E)"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La lista solo guarda las aristas existentes; la matriz desperdicia espacio en ceros."
    }
  },
  {
    "tema": "Recorrido en Profundidad (DFS) con Pila",
    "area": "algoritmia",
    "concepto": "DFS baja por un camino hasta el fondo. Cuando choca con pared, retrocede al cruce más reciente (backtracking). Esa memoria de \"último visitado, primero en retroceder\" es una pila.",
    "regla": "DFS = Pila (LIFO) o recursión. BFS = Cola (FIFO).",
    "pasos": "Profundidad = Pila (Stack). Amplitud = Cola (Queue).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El recorrido en profundidad (DFS) se implementa con:",
      "opts": [
        "Una cola",
        "Una pila (explícita o por recursión)",
        "Un montículo"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "DFS necesita recordar el camino para retroceder: eso es exactamente el comportamiento LIFO de una pila."
    }
  },
  {
    "tema": "Propiedades de árboles binarios: Capacidad máxima",
    "area": "algoritmia",
    "concepto": "En un árbol binario, el nivel 0 tiene 1 nodo (2⁰), nivel 1 tiene 2 (2¹), nivel 2 tiene 4 (2²)... Sumar 1 + 2 + 4 + ... + 2ʰ da la serie geométrica 2ʰ⁺¹ - 1.",
    "regla": "Número máximo de nodos para altura h: 2^(h+1) - 1. Ejemplo: altura 2 tiene 1 + 2 + 4 = 7 nodos = 2³ - 1.",
    "pasos": "Haz una prueba mental con h=1 (raíz y dos hijos = 3 nodos): 2^(1+1) - 1 = 4 - 1 = 3.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El número máximo de nodos de un árbol binario de altura h (con la raíz en altura 0) es:",
      "opts": [
        "2^h",
        "2^(h+1) − 1",
        "2h"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Cada nivel duplica los nodos: 1 + 2 + 4 + … + 2^h = 2^(h+1) − 1."
    }
  },
  {
    "tema": "Sistemas numéricos: Binario 1101 a decimal",
    "area": "algoritmia",
    "concepto": "Los pesos de los 4 bits son: 8, 4, 2, 1.",
    "regla": "1101 = (1×8) + (1×4) + (0×2) + (1×1) = 8 + 4 + 0 + 1 = 13.",
    "pasos": "Suma las posiciones que tienen 1: 8 + 4 + 1 = 13.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El número binario 1101 equivale en decimal a:",
      "opts": [
        "11",
        "13",
        "15"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "8 + 4 + 0 + 1 = 13."
    }
  },
  {
    "tema": "Permutaciones (el orden sí importa)",
    "area": "algoritmia",
    "concepto": "Si vas a asignar primer, segundo y tercer lugar entre 5 corredores, el orden es determinante. Tienes 5 opciones para el oro, 4 para la plata y 3 para el bronce.",
    "regla": "Permutación P(n, r) = n! / (n-r)! = 5 × 4 × 3 = 60.",
    "pasos": "El orden importa -> Permutación: 5 × 4 × 3 = 60. Si no importara -> Combinación: 60 / 6 = 10.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuántas formas hay de ordenar 3 elementos elegidos de un conjunto de 5, si el orden importa?",
      "opts": [
        "10",
        "60",
        "125"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "P(5,3) = 5 × 4 × 3 = 60. Si el orden no importara serían C(5,3) = 10."
    }
  },
  {
    "tema": "Teoría de conjuntos: Conjunto potencia",
    "area": "algoritmia",
    "concepto": "Para formar cualquier subconjunto, a cada uno de los 4 elementos le preguntas: \"¿Entras o no entras?\" (2 posibilidades por elemento).",
    "regla": "El número de subconjuntos de un conjunto con n elementos es siempre 2ⁿ.",
    "pasos": "Para n=4: 2⁴ = 2 × 2 × 2 × 2 = 16 (incluye el conjunto vacío ∅ y el conjunto entero).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Un conjunto de 4 elementos tiene cuántos subconjuntos en total:",
      "opts": [
        "8",
        "16",
        "4"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Cada elemento se incluye o no: 2^4 = 16 subconjuntos, incluidos el vacío y el total."
    }
  },
  {
    "tema": "Álgebra lineal: Multiplicación de matrices",
    "area": "algoritmia",
    "concepto": "Para que dos matrices se puedan multiplicar, las columnas de la primera deben ser iguales a las filas de la segunda: (F₁ × C₁) × (F₂ × C₂), donde C₁ = F₂.",
    "regla": "El tamaño resultante se queda con las filas de la primera y columnas de la segunda: (3×4) × (4×2) = (3×2).",
    "pasos": "Elimina mentalmente los números del centro (4 y 4) y quédate con los extremos (3 y 2).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Al multiplicar una matriz de 3×4 por otra de 4×2, la matriz resultante es de tamaño:",
      "opts": [
        "4×4",
        "3×2",
        "3×4"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La dimensión resultante toma los extremos y exige que las dimensiones internas coincidan (4 = 4)."
    }
  },
  {
    "tema": "Principio fundamental del conteo (Multiplicativo)",
    "area": "algoritmia",
    "concepto": "Si eliges una opción del grupo A (3 opciones) Y una del grupo B (4 opciones), cada entrada puede combinarse con cualquiera de los 4 platos.",
    "regla": "Principio multiplicativo: opciones_A × opciones_B = 3 × 4 = 12.",
    "pasos": "Usa multiplicación cuando las acciones se hacen juntas (Y). Usas suma cuando son mutuamente excluyentes (O).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Un menú ofrece 3 entradas y 4 platos fuertes. ¿Cuántas combinaciones distintas de una entrada y un plato hay?",
      "opts": [
        "7",
        "12",
        "64"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Principio multiplicativo: 3 × 4 = 12. Sumar (7) solo aplicaría si se eligiera una cosa u otra."
    }
  },
  {
    "tema": "Redes de Petri: Habilitación de transiciones",
    "area": "algoritmia",
    "concepto": "Una transición en una red de Petri es como una puerta que solo se abre si todos los requisitos previos están listos (fichas presentes en los lugares de entrada).",
    "regla": "Condición de habilitación: debe existir al menos una ficha (o el peso del arco) en cada lugar de entrada conectado a la transición.",
    "pasos": "Solo cuando todos los lugares de entrada tienen fichas, la transición puede \"dispararse\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En una red de Petri, una transición está habilitada cuando:",
      "opts": [
        "Hay fichas suficientes en todos sus lugares de entrada",
        "No tiene lugares de salida",
        "El número de lugares es mayor que el de transiciones"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Al dispararse consume una ficha de cada lugar de entrada y produce fichas en los de salida."
    }
  },
  {
    "tema": "Equivalencia lógica de la implicación condicional",
    "area": "algoritmia",
    "concepto": "La afirmación \"Si estudias (p), apruebas (q)\" solo es falsa si estudiaste y no aprobaste (p ∧ ¬q). Por tanto, negar ese único caso falso da ¬(p ∧ ¬q) ≡ ¬p ∨ q (\"o no estudiaste, o aprobaste\"), equivalente a p → q.",
    "regla": "Equivalencia fundamental: (p → q) ≡ (¬p ∨ q).",
    "pasos": "Memoriza esta regla de oro del EGEL: la flecha condicional p → q se convierte en ¬p ∨ q.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "La implicación p → q es lógicamente equivalente a:",
      "opts": [
        "¬p ∧ q",
        "¬p ∨ q",
        "p ∧ ¬q"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Una implicación solo es falsa cuando el antecedente es verdadero y el consecuente falso; eso corresponde a ¬p ∨ q."
    }
  },
  {
    "tema": "Lógica proposicional: Contradicción vs Tautología",
    "area": "algoritmia",
    "concepto": "Algo no puede ser y no ser al mismo tiempo (ej. \"está lloviendo Y no está lloviendo\" es una imposibilidad lógica absoluta).",
    "regla": "p ∧ ¬p siempre da Falso (Contradicción). En cambio, p ∨ ¬p siempre da Verdadero (Tautología).",
    "pasos": "Conjunción con su propia negación = siempre falso = Contradicción.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "La expresión p ∧ ¬p es una:",
      "opts": [
        "Tautología, siempre verdadera",
        "Contradicción, siempre falsa",
        "Contingencia, depende de los valores"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "No puede ser verdadera y falsa a la vez: su tabla de verdad da falso en todos los casos."
    }
  },
  {
    "tema": "Álgebra de Boole: Ley de absorción",
    "area": "algoritmia",
    "concepto": "La ley de absorción elimina términos redundantes. Matemáticamente: A + A·B = A·(1 + B). Como (1 + cualquier cosa) es 1 en lógica booleana, queda A·1 = A.",
    "regla": "Leyes de absorción: A + A·B = A y A·(A + B) = A.",
    "pasos": "El término A absorbe a A·B porque cuando A es 1 todo es 1, y cuando A es 0 todo es 0.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Aplicando la ley de absorción del álgebra de Boole, A + A·B es igual a:",
      "opts": [
        "A",
        "A·B",
        "A + B"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Si A es 1, la suma es 1; si A es 0, el producto es 0. El término A·B queda absorbido por A."
    }
  },
  {
    "tema": "Compuertas lógicas: XOR (O exclusiva)",
    "area": "algoritmia",
    "concepto": "XOR evalúa exclusividad estricta: uno o el otro, pero NO ambos (ej. pedir sopa o ensalada).",
    "regla": "Entradas distintas (0 y 1, o 1 y 0) -> Salida 1. Entradas iguales (0 y 0, o 1 y 1) -> Salida 0.",
    "pasos": "XOR detecta diferencias: si las entradas difieren, el resultado es 1.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "La compuerta XOR (o exclusiva) produce salida 1 cuando:",
      "opts": [
        "Sus entradas son iguales",
        "Sus entradas son distintas",
        "Ambas entradas valen 1"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "XOR es la diferencia: 0 con entradas iguales y 1 cuando solo una es verdadera."
    }
  },
  {
    "tema": "Lógica de predicados: Negación de cuantificadores",
    "area": "algoritmia",
    "concepto": "Para negar la frase \"Todos los programas tienen errores\" (∀x P(x)), no necesitas afirmar que ninguno tiene errores; basta encontrar uno solo sin errores: \"Existe un programa que no tiene errores\".",
    "regla": "¬(∀x P(x)) ≡ ∃x ¬P(x). Y al revés: ¬(∃x P(x)) ≡ ∀x ¬P(x).",
    "pasos": "Cambia el símbolo (∀ pasa a ∃) e invierte la condición (P pasa a ¬P).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "La negación de la proposición ∀x P(x) equivale a:",
      "opts": [
        "∀x ¬P(x)",
        "∃x ¬P(x)",
        "¬∃x P(x)"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Negar un \"para todo\" produce un \"existe al menos uno\" que no cumple; se cambia el cuantificador y se niega el predicado."
    }
  },
  {
    "tema": "Inducción matemática: Paso inductivo",
    "area": "algoritmia",
    "concepto": "La inducción matemática es como tirar una hilera de fichas de dominó. El caso base verifica que cae la primera. El paso inductivo prueba que si cae una ficha k, empujará a la ficha k+1.",
    "regla": "Paso inductivo: asumir como verdadera la hipótesis P(k) y demostrar que se deduce P(k+1).",
    "pasos": "1) Caso base: probar n=1. 2) Paso inductivo: probar P(k) -> P(k+1).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En una demostración por inducción matemática, el paso inductivo consiste en:",
      "opts": [
        "Verificar el caso base n = 1",
        "Demostrar que si se cumple para k, entonces se cumple para k+1",
        "Comprobar la fórmula con varios valores numéricos"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El caso base arranca la cadena y el paso inductivo la propaga a todos los naturales."
    }
  },
  {
    "tema": "Estrategia de diseño: Algoritmos Voraces (Greedy)",
    "area": "algoritmia",
    "concepto": "Un algoritmo voraz es como alguien hambriento: en cada paso elige la mejor opción inmediata (óptimo local) sin mirar hacia el futuro ni reconsiderar el pasado.",
    "regla": "Greedy toma decisiones locales irrevocables. Funciona para árbol de expansión mínima (Kruskal/Prim) y Dijkstra, pero falla en problemas como Mochila 0/1.",
    "pasos": "Opción local inmediata = Greedy. Tabla de memoria = Programación dinámica. Retroceso exhaustivo = Backtracking.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Qué propiedad fundamental caracteriza a un algoritmo voraz (greedy)?",
      "opts": [
        "Toma la mejor decisión local en cada paso con la esperanza de alcanzar el óptimo global",
        "Prueba todas las combinaciones posibles mediante retroceso",
        "Almacena soluciones de subproblemas en una tabla para no recalcular"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El algoritmo voraz elige la opción más prometedora en el momento actual sin reconsiderar decisiones pasadas."
    }
  },
  {
    "tema": "Caminos más cortos: Algoritmo de Dijkstra",
    "area": "algoritmia",
    "concepto": "Dijkstra halla el camino más corto desde un nodo origen a todos los demás usando una cola de prioridad. Supone que al extraer el nodo más cercano, ya tiene su distancia definitiva.",
    "regla": "Condición estricta de Dijkstra: NO admite pesos negativos (para pesos negativos se debe usar Bellman-Ford).",
    "pasos": "Si ves \"camino más corto\" y preguntan restricción de Dijkstra, busca \"pesos no negativos\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El algoritmo de Dijkstra para encontrar el camino más corto entre nodos exige que:",
      "opts": [
        "El grafo no contenga aristas con pesos negativos",
        "El grafo sea completamente acíclico y bipartito",
        "Todas las aristas tengan exactamente el mismo peso unitario"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Con pesos negativos, la suposición voraz de que una distancia ya alcanzada no puede reducirse deja de cumplirse."
    }
  },
  {
    "tema": "Árboles balanceados AVL: Factor de balance",
    "area": "algoritmia",
    "concepto": "Un árbol AVL es un árbol binario de búsqueda auto-balanceado. El factor de balance se calcula como: altura(subárbol derecho) - altura(subárbol izquierdo).",
    "regla": "Un nodo está equilibrado solo si su factor de balance es -1, 0 o +1. Si llega a ±2, el árbol ejecuta rotaciones (simples o dobles) para corregirse.",
    "pasos": "Factor de balance AVL = estrictamente en el rango {-1, 0, 1}.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En un árbol AVL, ¿cuáles son los valores válidos del factor de balance para cada nodo?",
      "opts": [
        "-1, 0, +1",
        "-2, 0, +2",
        "Cualquier entero par"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El factor de balance es la diferencia de alturas entre subárboles y solo tolera desbalance de a lo sumo 1."
    }
  },
  {
    "tema": "Colas de prioridad: Heapsort y complejidad",
    "area": "algoritmia",
    "concepto": "Heapsort mete todos los elementos en un montículo binario (heap) y luego va extrayendo el elemento máximo uno por uno hacia el final del arreglo.",
    "regla": "Heapsort garantiza O(n log n) en TODOS los casos (mejor, promedio y peor) y ordena in-situ sin memoria extra O(1).",
    "pasos": "A diferencia de Quicksort, Heapsort NUNCA degenera a O(n²); siempre mantiene O(n log n).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El algoritmo de ordenamiento Heapsort tiene una complejidad temporal en el peor caso de:",
      "opts": [
        "O(n log n)",
        "O(n²)",
        "O(n)"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Construir el heap toma O(n) y extraer n veces el elemento raíz cuesta n × O(log n) = O(n log n)."
    }
  },
  {
    "tema": "Tablas Hash: Manejo de colisiones",
    "area": "algoritmia",
    "concepto": "Una colisión ocurre cuando dos claves distintas generan la misma posición en la tabla hash. Encadenamiento separado (separate chaining) cuelga una lista enlazada en cada casilla.",
    "regla": "Encadenamiento separado = listas enlazadas en cada celda. Direccionamiento abierto = buscar otra celda vacía dentro de la misma tabla (sondeo lineal o cuadrático).",
    "pasos": "Asocia \"encadenamiento\" con listas de nodos enlazados que cuelgan del índice.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En una tabla hash, la técnica de encadenamiento separado (chaining) resuelve colisiones mediante:",
      "opts": [
        "Listas enlazadas en cada posición de la tabla",
        "Buscar la siguiente casilla vacía mediante sondeo lineal",
        "Reordenar toda la tabla con una función hash secundaria"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Cada celda de la tabla actúa como cabeza de una lista donde se agregan los elementos con el mismo índice/valor hash."
    }
  },
  {
    "tema": "Técnicas de diseño: Vuelta atrás (Backtracking)",
    "area": "algoritmia",
    "concepto": "Backtracking explora sistemáticamente las posibles soluciones. Cuando se da cuenta de que una decisión no conduce a una solución válida, retrocede al paso anterior para probar otra alternativa (poda).",
    "regla": "Backtracking = Búsqueda exhaustiva con poda y retroceso. Se usa en N-reinas, Sudoku y laberintos.",
    "pasos": "Si el problema exige encontrar una configuración que cumpla restricciones complejas retrocediendo si falla: es Backtracking.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Qué técnica algorítmica es la más adecuada para resolver el problema de las N-reinas?",
      "opts": [
        "Backtracking (Vuelta atrás)",
        "Algoritmo voraz (Greedy)",
        "Divide y vencerás"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Explora el árbol de soluciones fila por fila y retrocede tan pronto como detecta un ataque entre reinas."
    }
  },
  {
    "tema": "Análisis de recurrencias: Teorema Maestro",
    "area": "algoritmia",
    "concepto": "Cuando un algoritmo divide un problema de tamaño n en \"a\" subproblemas de tamaño \"n/b\" (como Mergesort que hace 2 subproblemas de tamaño n/2), el Teorema Maestro calcula la complejidad al instante.",
    "regla": "Fórmula: T(n) = aT(n/b) + O(n^d). Compara log_b(a) con d para determinar si domina la división o la combinación.",
    "pasos": "Asocia: \"Teorema Maestro\" = \"Resolver recurrencias Divide y Vencerás\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El Teorema Maestro se utiliza en análisis de algoritmos para resolver:",
      "opts": [
        "Relaciones de recurrencia en algoritmos de Divide y Vencerás",
        "Ecuaciones diferenciales de sistemas en tiempo real",
        "La convergencia de redes neuronales convolucionales"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Proporciona una solución directa en notación asintótica para recurrencias de la forma T(n) = aT(n/b) + f(n)."
    }
  },
  {
    "tema": "Árbol de expansión mínima (MST): Kruskal",
    "area": "algoritmia",
    "concepto": "Un Árbol de Expansión Mínima conecta todos los nodos de una red con el menor costo posible sin formar circuitos cerrados (ciclos).",
    "regla": "Kruskal = ordena TODAS las aristas y va agregando las más baratas evitando ciclos (Union-Find). Prim = crece el árbol desde un vértice inicial.",
    "pasos": "Kruskal se enfoca en aristas ordenadas; Prim se enfoca en vértices vecinos.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El algoritmo de Kruskal para encontrar el árbol de expansión mínima opera:",
      "opts": [
        "Ordenando todas las aristas de menor a mayor peso e insertándolas si no forman ciclos",
        "Creciendo un árbol desde un nodo inicial agregando el vecino más cercano",
        "Eliminando los nodos con mayor grado de adyacencia"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Kruskal es voraz sobre aristas: toma la arista más barata globalmente que una dos componentes distintas (usando Union-Find)."
    }
  },
  {
    "tema": "Teoría de conjuntos: Diferencia simétrica",
    "area": "algoritmia",
    "concepto": "La diferencia simétrica es el equivalente al XOR de conjuntos: incluye lo que es exclusivo de A y lo que es exclusivo de B, pero expulsa lo que tienen en común.",
    "regla": "A Δ B = (A ∪ B) ∖ (A ∩ B) = (A ∖ B) ∪ (B ∖ A).",
    "pasos": "Junta ambos conjuntos y quita la zona donde se traslapan.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "La diferencia simétrica entre dos conjuntos A y B, denotada A Δ B, contiene:",
      "opts": [
        "Los elementos que pertenecen a A o a B, pero no a ambos a la vez",
        "Únicamente los elementos que están presentes en la intersección de A y B",
        "Todos los elementos del universo que no pertenecen a A"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "A Δ B = (A ∪ B) − (A ∩ B). Equivale a la operación lógica XOR."
    }
  },
  {
    "tema": "Reglas de inferencia lógica: Modus Tollens",
    "area": "algoritmia",
    "concepto": "Si \"si llueve (p), el piso se moja (q)\" y vemos que \"el piso NO está mojado (¬q)\", concluimos con total certeza que \"NO llovió (¬p)\".",
    "regla": "Modus Ponens: de p → q y p se deduce q. Modus Tollens: de p → q y ¬q se deduce ¬p.",
    "pasos": "Negar el consecuente obliga a negar el antecedente: Modus Tollens concluye ¬p.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Dadas las premisas \"p → q\" y \"¬q\", por la regla de inferencia Modus Tollens se concluye:",
      "opts": [
        "¬p",
        "p",
        "q"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Si la causa produce el efecto y el efecto no ocurrió, la causa necesariamente no ocurrió."
    }
  },
  {
    "tema": "Formas normales en lógica: FNC",
    "area": "algoritmia",
    "concepto": "En lógica booleana, la Forma Normal Conjuntiva agrupa cláusulas con \"O\" dentro de paréntesis y las une a todas con \"Y\" afuera.",
    "regla": "FNC = Conjunción de Disyunciones: (...) ∧ (...) ∧ (...). FND = Disyunción de Conjunciones: (...) ∨ (...) ∨ (...).",
    "pasos": "Conjuntiva significa que el operador principal externo es la conjunción (∧, producto lógico).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Una expresión booleana en Forma Normal Conjuntiva (FNC) está estructurada como:",
      "opts": [
        "Una conjunción de cláusulas disyuntivas (un producto de sumas)",
        "Una disyunción de términos conjuntivos (una suma de productos)",
        "Una cadena de negaciones anidadas sin conectores binarios"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "FNC conecta con ∧ (Y) paréntesis que contienen literales conectados con ∨ (O): (A ∨ B) ∧ (¬B ∨ C)."
    }
  },
  {
    "tema": "Ordenamiento no comparativo: Counting Sort",
    "area": "algoritmia",
    "concepto": "Counting Sort crea un arreglo de conteo del tamaño del rango numérico (k) y cuenta cuántas veces aparece cada número, colocándolos directamente en su posición final sin compararlos entre sí.",
    "regla": "Los algoritmos de ordenamiento por comparación tienen un límite inferior de Ω(n log n) en el peor y promedio caso. Algoritmos no comparativos como Counting Sort alcanzan O(n + k) (y Radix Sort, O(d(n + k))).",
    "pasos": "Si no compara elementos entre sí, puede romper la barrera de O(n log n).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Por qué Counting Sort puede ordenar números en tiempo O(n + k), superando la barrera O(n log n)?",
      "opts": [
        "Porque no realiza comparaciones entre elementos, sino que cuenta frecuencias en un rango acotado k",
        "Porque utiliza árboles binarios altamente balanceados en memoria caché",
        "Porque comprime los números mediante una función hash criptográfica"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El límite teórico inferior O(n log n) solo aplica a algoritmos basados en comparaciones; Counting Sort indexa conteos."
    }
  },
  {
    "tema": "Operaciones en grafos: Consulta de adyacencia",
    "area": "algoritmia",
    "concepto": "En una matriz de adyacencia, saber si u está conectado con v es solo mirar la celda matriz[u][v]. En una lista de adyacencia tendrías que buscar a v recorriendo los vecinos de u.",
    "regla": "Verificar existencia de arista (u,v): Matriz = O(1). Lista = O(grado de u).",
    "pasos": "Acceso instantáneo a la arista = indexación directa en matriz de adyacencia.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En un grafo con vértices u y v, consultar si existe una arista directa (u, v) toma tiempo O(1) cuando se utiliza:",
      "opts": [
        "Matriz de adyacencia",
        "Lista de adyacencia",
        "Recorrido en profundidad DFS"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Basta con verificar el valor de la casilla matriz[u][v] en una sola operación de indexación."
    }
  },
  {
    "tema": "Conversión numérica: Hexadecimal a binario y decimal",
    "area": "algoritmia",
    "concepto": "Cada dígito hexadecimal representa exactamente 4 bits (un nibble). En hexadecimal, F vale 15 (1111 en binario) y 2 vale 2 (0010 en binario).",
    "regla": "2F en binario = 0010 1111. En decimal = (2 × 16¹) + (15 × 16⁰) = 32 + 15 = 47.",
    "pasos": "Convierte dígito por dígito a 4 bits: 2 -> 0010, F -> 1111. Luego calcula 2×16 + 15 = 47.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El número hexadecimal 2F equivale en binario y decimal respectivamente a:",
      "opts": [
        "0010 1111 en binario y 47 en decimal",
        "0010 1110 en binario y 46 en decimal",
        "0001 1111 en binario y 31 en decimal"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "2 en binario es 0010 y F (15) es 1111. En decimal: (2 × 16) + 15 = 47."
    }
  },
  {
    "tema": "Matemáticas discretas: Funciones inyectivas, sobreyectivas y biyectivas",
    "area": "algoritmia",
    "concepto": "Inyectiva significa que no hay colisiones (dos entradas distintas nunca van a la misma salida). Sobreyectiva significa que no sobra ningún elemento en el codominio B sin recibir flecha.",
    "regla": "Inyectiva + Sobreyectiva = Biyectiva. Solo las funciones biyectivas tienen función inversa exacta.",
    "pasos": "Verifica las dos propiedades en el enunciado: entradas distintas -> salidas distintas (inyectiva) + todo B cubierto (sobreyectiva) = biyectiva.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Si una función f: A → B asigna elementos distintos de A a elementos distintos de B y además todo elemento de B tiene al menos una preimagen en A, entonces f es:",
      "opts": [
        "Solo inyectiva",
        "Biyectiva (y posee función inversa)",
        "Solo sobreyectiva"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Cumplir inyectividad (uno a uno) y sobreyectividad (cubre todo B) define una función biyectiva, condición necesaria y suficiente para que exista f⁻¹."
    }
  },
  {
    "tema": "Lógica de predicados: Representación de conocimiento con cuantificadores",
    "area": "algoritmia",
    "concepto": "En lógica de primer orden, restringir un \"para todo\" a un subconjunto se escribe como condicional: si x pertenece al grupo E, entonces cumple A.",
    "regla": "Para expresar «todos los E son A» se usa ∀x (E(x) → A(x)). Para «algún E es A» se usa ∃x (E(x) ∧ A(x)). La conectiva depende de lo afirmado.",
    "pasos": "\"Todos los estudiantes...\" -> ∀x con implicación -> ∀x (E(x) → A(x)).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Sean E(x): \"x es estudiante\" y A(x): \"x estudia algoritmos\". ¿Cómo se formaliza en lógica de primer orden el enunciado \"Todos los estudiantes estudian algoritmos\"?",
      "opts": [
        "∀x (E(x) → A(x))",
        "∀x (E(x) ∧ A(x))",
        "∃x (E(x) → A(x))"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El cuantificador universal \"todos los E son A\" siempre usa implicación (→); usar conjunción (∧) afirmaría erróneamente que todo objeto del universo es estudiante."
    }
  },
  {
    "tema": "Reglas de deducción: Modus Ponens y Silogismo Hipotético",
    "area": "algoritmia",
    "concepto": "El silogismo hipotético encadena implicaciones como fichas de dominó (si p lleva a q y q lleva a r, entonces p lleva a r). Modus Ponens dispara la conclusión cuando se afirma el antecedente.",
    "regla": "Silogismo hipotético: (p → q, q → r) ⊢ (p → r). Modus Ponens: (p → r, p) ⊢ r.",
    "pasos": "Encadena p → q → r y, como p es verdadero, se deduce r.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Dadas las premisas (1) p → q, (2) q → r y (3) p, ¿qué conclusión se deriva válidamente aplicando silogismo hipotético y Modus Ponens?",
      "opts": [
        "r",
        "¬r",
        "¬p"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Por silogismo hipotético de p → q y q → r se obtiene p → r; aplicando Modus Ponens con la premisa p se concluye r."
    }
  },
  {
    "tema": "Circuitos lógicos: Simplificación con álgebra de Boole",
    "area": "algoritmia",
    "concepto": "Simplificar expresiones booleanas reduce el número de compuertas físicas en un circuito digital manteniendo idéntica su tabla de verdad.",
    "regla": "Identidad de complemento: B + ¬B = 1, y A·1 = A. Por tanto A·B + A·¬B = A.",
    "pasos": "Saca factor común A: A·(B + ¬B) = A·1 = A.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Un circuito combinacional implementa la salida F = A·B + A·¬B. ¿A qué expresión mínima equivale este circuito?",
      "opts": [
        "A",
        "B",
        "A + B"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Factorizando A se obtiene A·(B + ¬B) = A·1 = A; la variable B no influye en la salida."
    }
  },
  {
    "tema": "Reactivo de innovación (choice): Complejidad garantizada O(n log n)",
    "area": "algoritmia",
    "concepto": "En los reactivos de innovación tipo choice del EGEL debes identificar exactamente dos respuestas correctas entre cinco opciones.",
    "regla": "Peor caso O(n log n) garantizado: Mergesort y Heapsort. Quicksort tiene peor caso O(n²).",
    "pasos": "Descarta los cuadráticos (burbuja, inserción) y Quicksort por su peor caso O(n²); quedan Mergesort y Heapsort.",
    "reactivo_ejemplo": {
      "tipo": "choice2",
      "q": "Un sistema financiero requiere ordenar grandes volúmenes de transacciones garantizando que incluso en el peor caso la complejidad temporal no supere O(n log n). Seleccione los DOS algoritmos que cumplen este requisito.",
      "opts": [
        "Mergesort",
        "Quicksort estándar",
        "Heapsort",
        "Ordenamiento por inserción",
        "Ordenamiento burbuja"
      ],
      "a": 0,
      "correctas": [
        0,
        2
      ],
      "orden_correcto": null,
      "huecos": null,
      "why": "Mergesort y Heapsort garantizan O(n log n) en el peor caso; Quicksort puede degradarse a O(n²), y burbuja/inserción son O(n²)."
    }
  },
  {
    "tema": "Reactivo de innovación (order): Jerarquía de crecimiento asintótico",
    "area": "algoritmia",
    "concepto": "La notación Big-O clasifica cómo crece el tiempo de ejecución al crecer el tamaño de entrada n.",
    "regla": "Jerarquía estándar: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!).",
    "pasos": "Coloca primero constante, luego logarítmica, lineal, n log n y al final cuadrática.",
    "reactivo_ejemplo": {
      "tipo": "order",
      "q": "Ordene las siguientes clases de complejidad temporal de la más eficiente (menor crecimiento) a la menos eficiente (mayor crecimiento) para valores grandes de n.",
      "opts": [
        "O(1)",
        "O(log n)",
        "O(n)",
        "O(n log n)",
        "O(n²)"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": [
        0,
        1,
        2,
        3,
        4
      ],
      "huecos": null,
      "why": "El orden de crecimiento asintótico creciente es constante O(1), logarítmico O(log n), lineal O(n), lineal-logarítmico O(n log n) y cuadrático O(n²)."
    }
  },
  {
    "tema": "Reactivo de innovación (inline choice): Combinatoria con restricciones de adyacencia",
    "area": "algoritmia",
    "concepto": "Los problemas de permutaciones con restricción de \"no adyacencia\" se resuelven rápido por el principio del complemento: total menos casos prohibidos.",
    "regla": "No juntas = Total (n!) − Juntas ((n−1)! × 2!). Para n=5: 120 − (24 × 2) = 72.",
    "pasos": "Calcula 5! = 120. Luego agrupa A y E como un solo bloque (4 elementos en total -> 4! = 24) multiplicado por 2 formas (AE/EA) = 48. Resta: 120 − 48 = 72.",
    "reactivo_ejemplo": {
      "tipo": "inline_choice",
      "q": "En un esquema de codificación se permutan las 5 letras distintas {A, B, C, D, E}. Sin restricciones existen {{0}} permutaciones posibles, y si se prohíbe que A y E queden juntas, el número de permutaciones válidas es {{1}}.",
      "opts": [
        "120 y 72"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": [
        {
          "opts": [
            "25",
            "60",
            "120",
            "240"
          ],
          "a": 2
        },
        {
          "opts": [
            "48",
            "72",
            "96",
            "100"
          ],
          "a": 1
        }
      ],
      "why": "El total sin restricciones es 5! = 120. Tratando {A,E} como un bloque de 2 órdenes posibles (AE o EA) junto con las otras 3 letras hay 4! × 2! = 48 arreglos donde quedan juntas; por complemento, 120 − 48 = 72."
    }
  },
  {
    "tema": "Reactivo de innovación (inline choice): Complejidad de ciclos logarítmicos y constantes",
    "area": "algoritmia",
    "concepto": "En análisis asintótico, un ciclo que reduce el problema a la mitad en cada paso aporta un factor O(log n), mientras que factores constantes desaparecen en Big-O.",
    "regla": "Ciclo n × ciclo que divide entre 2 = O(n log n). Ciclo n × constante k = O(n).",
    "pasos": "Multiplica la cantidad de pasos del ciclo externo por el interno y elimina constantes multiplicativas.",
    "reactivo_ejemplo": {
      "tipo": "inline_choice",
      "q": "Un algoritmo ejecuta un ciclo externo de 1 a n; dentro de él, un ciclo interno divide una variable m entre 2 mientras m > 1 (iniciando en m = n). Su complejidad temporal es {{0}}; en cambio, si el ciclo interno siempre realizara exactamente 100 iteraciones fijas, la complejidad sería {{1}}.",
      "opts": [
        "O(n log n) y O(n)"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": [
        {
          "opts": [
            "O(n)",
            "O(n log n)",
            "O(n²)",
            "O(log n)"
          ],
          "a": 1
        },
        {
          "opts": [
            "O(1)",
            "O(log n)",
            "O(n)",
            "O(100ⁿ)"
          ],
          "a": 2
        }
      ],
      "why": "Dividir m entre 2 sucesivamente ejecuta log₂(n) iteraciones por cada una de las n iteraciones externas -> O(n log n). Un número constante de 100 iteraciones se absorbe en Big-O -> O(100·n) = O(n)."
    }
  },
  {
    "tema": "Reactivo de innovación (choice): Propiedades de árboles AVL",
    "area": "algoritmia",
    "concepto": "El árbol AVL mantiene el factor de balance en {-1, 0, +1} en cada nodo para evitar la degeneración lineal de un BST.",
    "regla": "AVL = BST ordenado (inorden ascendente) + altura O(log n) garantizada.",
    "pasos": "Descarta propiedades de Heap (árbol completo a la izquierda) y de arreglos (acceso O(1) por índice).",
    "reactivo_ejemplo": {
      "tipo": "choice2",
      "q": "Un sistema indexa millones de claves dinámicas usando un árbol binario de búsqueda balanceado AVL. Seleccione las DOS propiedades garantizadas por esta estructura.",
      "opts": [
        "La búsqueda, inserción y eliminación mantienen complejidad O(log n) en el peor caso",
        "El recorrido inorden produce las claves en orden ascendente",
        "Todos los niveles del árbol deben estar completamente llenos excepto quizá el último cargado a la izquierda",
        "El acceso a cualquier elemento por posición numérica es O(1)",
        "Permite almacenar claves duplicadas sin alterar la definición estricta de BST"
      ],
      "a": 0,
      "correctas": [
        0,
        1
      ],
      "orden_correcto": null,
      "huecos": null,
      "why": "Un AVL es un BST (por lo que su inorden está ordenado) cuya altura está acotada a O(log n) mediante rotaciones, garantizando O(log n) en el peor caso. La completitud izquierda estricta es propiedad de un Heap, no de un AVL."
    }
  },
  {
    "tema": "Reactivo de innovación (order): Pasos del algoritmo de Kruskal (MST)",
    "area": "algoritmia",
    "concepto": "Kruskal es un algoritmo voraz centrado en aristas que usa estructuras de conjuntos disjuntos (Union-Find) para detectar ciclos en tiempo casi constante.",
    "regla": "Kruskal: Ordenar aristas -> Inicializar conjuntos -> Verificar ciclo -> Unir y añadir -> Parar en V − 1 aristas.",
    "pasos": "Ordena desde la preparación global (ordenar aristas y crear conjuntos) hasta el ciclo voraz y la condición de paro.",
    "reactivo_ejemplo": {
      "tipo": "order",
      "q": "Ordene secuencialmente los pasos que ejecuta el algoritmo de Kruskal para obtener el Árbol de Expansión Mínima (MST) de un grafo conexo no dirigido con V vértices.",
      "opts": [
        "Ordenar todas las aristas del grafo por peso en orden ascendente",
        "Inicializar un bosque donde cada vértice es su propio conjunto disjunto (Union-Find)",
        "Tomar la siguiente arista de menor peso y verificar si sus extremos pertenecen a conjuntos distintos",
        "Si no forma ciclo, agregar la arista al MST y unir ambos conjuntos",
        "Detener el algoritmo al completar exactamente V − 1 aristas en el MST"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": [
        0,
        1,
        2,
        3,
        4
      ],
      "huecos": null,
      "why": "Kruskal ordena las aristas por peso, inicializa Union-Find, evalúa cada arista mínima para evitar ciclos, agrega y une conjuntos válidos, y termina al reunir V − 1 aristas."
    }
  },
  {
    "tema": "Reactivo de innovación (inline choice): Relaciones de equivalencia y grado de grafos",
    "area": "algoritmia",
    "concepto": "Relaciones de equivalencia y el lema del apretón de manos son pilares clásicos de la subárea de Matemáticas Discretas en EGEL.",
    "regla": "Equivalencia = Reflexiva + Simétrica + Transitiva (Orden parcial cambia simétrica por antisimétrica). Suma de grados = 2|E|.",
    "pasos": "Distingue equivalencia (transitiva) de orden parcial (antisimétrica), y recuerda que cada arista aporta 2 al conteo total de grados.",
    "reactivo_ejemplo": {
      "tipo": "inline_choice",
      "q": "En matemáticas discretas, una relación binaria R sobre un conjunto A es una relación de equivalencia cuando es reflexiva, simétrica y {{0}}. Por otro lado, en cualquier grafo no dirigido con |E| aristas, la suma de los grados de todos sus vértices siempre es igual a {{1}}.",
      "opts": [
        "transitiva y 2|E|"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": [
        {
          "opts": [
            "antisimétrica",
            "transitiva",
            "irreflexiva",
            "inyectiva"
          ],
          "a": 1
        },
        {
          "opts": [
            "|E|",
            "2|E|",
            "|V|²",
            "|V| − 1"
          ],
          "a": 1
        }
      ],
      "why": "Una relación de equivalencia cumple reflexividad, simetría y transitividad (particionando A en clases). Por el lema del apretón de manos, cada arista incide en 2 extremos, por lo que la suma de grados es 2|E|."
    }
  },
  {
    "tema": "Reactivo de innovación (choice): Casos ideales para Tablas Hash",
    "area": "algoritmia",
    "concepto": "Elegir entre Tabla Hash y BST depende de si necesitas ordenamiento/rangos o solo búsqueda exacta por clave.",
    "regla": "Búsqueda exacta y conteo de frecuencias -> Tabla Hash O(1) promedio. Rangos, mínimo/máximo y orden -> BST/AVL.",
    "pasos": "Selecciona las dos tareas de igualdad exacta y descarta consultas de rango, orden o garantías imposibles de peor caso.",
    "reactivo_ejemplo": {
      "tipo": "choice2",
      "q": "Seleccione las DOS operaciones o escenarios donde una tabla hash bien dimensionada supera claramente a un árbol binario de búsqueda balanceado.",
      "opts": [
        "Verificar en O(1) promedio si un identificador de sesión ya existe en memoria",
        "Contar frecuencias exactas de palabras en un documento sin requerir salida ordenada",
        "Obtener todos los registros cuyas fechas caen dentro de un rango [t1, t2]",
        "Recuperar en O(log n) el elemento mínimo y el sucesor inmediato de una clave",
        "Garantizar estrictamente O(1) en el peor caso ante cualquier entrada adversarial sin rehashing"
      ],
      "a": 0,
      "correctas": [
        0,
        1
      ],
      "orden_correcto": null,
      "huecos": null,
      "why": "Las tablas hash brillan en búsquedas exactas y conteo de frecuencias en O(1) promedio; en cambio, no preservan orden para rangos ni sucesores (territorio de BST/B-Tree) y su peor caso sin medidas especiales puede ser O(n)."
    }
  },
  {
    "tema": "Reactivo de innovación (order): Evaluación de expresión postfija con Pila",
    "area": "algoritmia",
    "concepto": "La notación postfija elimina la necesidad de paréntesis y se evalúa en una sola pasada lineal O(n) con una pila (LIFO).",
    "regla": "Operando -> push. Operador -> pop derecho, pop izquierdo, calcular y push resultado.",
    "pasos": "Sigue el orden de lectura de \"5 3 + 2 *\": primero apila 5 y 3, resuelve +, apila 2 y resuelve *.",
    "reactivo_ejemplo": {
      "tipo": "order",
      "q": "Al evaluar la expresión en notación postfija (polaca inversa) \"5 3 + 2 *\" usando una pila, ordene cronológicamente los estados/acciones que ocurren.",
      "opts": [
        "Apilar el operando 5 y luego apilar el operando 3",
        "Al leer \"+\", desapilar 3 y 5, sumar (8) y apilar el resultado 8",
        "Apilar el operando 2 sobre el 8",
        "Al leer \"*\", desapilar 2 y 8, multiplicar (16) y apilar el resultado final 16"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": [
        0,
        1,
        2,
        3
      ],
      "huecos": null,
      "why": "En notación postfija se leen los tokens de izquierda a derecha: los operandos se apilan y cada operador binario desapila los dos elementos superiores, aplica la operación y apila el resultado."
    }
  },
  {
    "tema": "Multirreactivo (Algoritmia): Camino más corto en red logística (Dijkstra)",
    "area": "algoritmia",
    "concepto": "Con pesos no negativos, el algoritmo de Dijkstra encuentra las distancias mínimas desde el nodo origen expandiendo siempre el vértice no visitado con menor distancia acumulada.",
    "regla": "Traza distancias paso a paso: dist(A)=0 -> B=2 -> C=min(5, 2+1)=3 -> D=min(2+6, 3+2)=5 -> E=min(3+7, 5+1)=6.",
    "pasos": "No te quedes con el primer camino directo: A->B->C cuesta 3 (menos que A->C=5), luego C->D cuesta 2 (acumulado 5) y D->E cuesta 1 (total 6).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Con base en el caso anterior, ¿cuál es el costo mínimo total para enviar un paquete desde el centro A hasta el centro E?",
      "opts": [
        "6",
        "7",
        "9"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La ruta óptima A -> B (2) -> C (1) -> D (2) -> E (1) suma 2 + 1 + 2 + 1 = 6, menor que A-C-D-E (8) o A-B-D-E (9)."
    }
  },
  {
    "tema": "Multirreactivo (Algoritmia): Árbol de expansión mínima en red logística",
    "area": "algoritmia",
    "concepto": "Un Árbol de Expansión Mínima (MST) conecta todos los V vértices con exactamente V − 1 aristas minimizando la suma global de pesos.",
    "regla": "Aplica Kruskal: elige las V − 1 aristas más baratas que no cierren ciclos.",
    "pasos": "Toma (B-C)=1, (D-E)=1, (A-B)=2 y (C-D)=2. Ya tienes 4 aristas para 5 vértices sin ciclos -> suma = 6.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Si la empresa desea cablear fibra óptica conectando los cinco centros con el menor costo total posible (sin redundancias), ¿cuál es el costo del Árbol de Expansión Mínima?",
      "opts": [
        "6",
        "8",
        "10"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Para 5 nodos se requieren 4 aristas sin ciclos. Ordenando por peso: (B-C: 1), (D-E: 1), (A-B: 2), (C-D: 2). Ninguna forma ciclo y conectan {A,B,C,D,E} con peso total 1 + 1 + 2 + 2 = 6."
    }
  },
  {
    "tema": "Relación de elementos: Paradigmas de diseño de algoritmos",
    "area": "algoritmia",
    "concepto": "Los reactivos de relación de elementos son uno de los tres formatos oficiales de opción múltiple del EGEL Plus COMPU.",
    "regla": "Subproblemas independientes = Divide y vencerás; superpuestos = Dinámica; óptimo local = Voraz; poda/retroceso = Backtracking.",
    "pasos": "Empareja primero los más inequívocos (3a y 4d) y descarta opciones incompatibles al instante.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Relacione cada paradigma algorítmico con su característica distintiva:\n1. Divide y vencerás\n2. Programación dinámica\n3. Algoritmo voraz (Greedy)\n4. Vuelta atrás (Backtracking)\n\na) Toma la decisión localmente óptima en cada paso sin reconsiderarla\nb) Divide en subproblemas independientes y combina sus soluciones\nc) Almacena resultados de subproblemas superpuestos para evitar recalcularlos\nd) Explora candidatos de forma incremental y retrocede al violar restricciones",
      "opts": [
        "1b, 2c, 3a, 4d",
        "1c, 2b, 3a, 4d",
        "1b, 2a, 3d, 4c"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Divide y vencerás resuelve subproblemas independientes (1b); Programación dinámica memoiza subproblemas superpuestos (2c); Voraz elige óptimo local (3a); Backtracking explora y poda al violar restricciones (4d)."
    }
  },
  {
    "tema": "Arquitectura de computadoras: Von Neumann",
    "area": "base",
    "concepto": "La arquitectura Von Neumann unifica datos e instrucciones en el mismo espacio físico de memoria. Ambos viajan por el mismo bus hacia el procesador.",
    "regla": "Concepto clave: \"Programa almacenado\". Instrucciones del programa y datos del usuario comparten la misma memoria RAM.",
    "pasos": "Contrasta con la arquitectura Harvard (que tiene memorias y buses separados para datos e instrucciones).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Qué característica define a la arquitectura de Von Neumann?",
      "opts": [
        "Programa e instrucciones almacenados en la misma memoria que los datos",
        "Uso exclusivo de memoria caché para ejecutar programas",
        "Procesamiento paralelo con memoria distribuida por núcleo"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El modelo de programa almacenado comparte el espacio de memoria entre instrucciones y datos."
    }
  },
  {
    "tema": "Sistemas operativos: Hilos (Threads) vs Procesos",
    "area": "base",
    "concepto": "Un proceso es un programa en ejecución con su propio espacio de memoria aislado. Los hilos son sub-tareas dentro de ese proceso que comparten sus variables globales y archivos abiertos.",
    "regla": "Los hilos comparten: código, datos globales y recursos. Cada hilo tiene propio: ID, contador de programa (PC), registros y pila (stack).",
    "pasos": "Memoria compartida entre hilos abarata la comunicación, pero exige sincronización (mutex) para no pisarse datos.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Los hilos de un mismo proceso comparten:",
      "opts": [
        "El espacio de memoria del proceso",
        "Su propia pila de ejecución",
        "El contador de programa"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Cada hilo tiene su pila y su contador, pero comparten el espacio de direcciones del proceso."
    }
  },
  {
    "tema": "Planificación de CPU: Algoritmos no apropiativos",
    "area": "base",
    "concepto": "En un algoritmo no apropiativo (cooperativo), una vez que un proceso toma el procesador, nadie se lo quita hasta que él mismo termina o pide E/S voluntariamente.",
    "regla": "FCFS y SJF no apropiativo no expulsan al proceso. Round Robin (por temporizador/cuanto) y SRTF (al llegar un proceso con menor tiempo restante) son apropiativos.",
    "pasos": "Asocia: FCFS = No apropiativo (como una fila en la que nadie te quita tu turno a mitad de atención).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál de los siguientes algoritmos de planificación de CPU es no apropiativo?",
      "opts": [
        "FCFS (primero en llegar, primero en ser atendido)",
        "Round Robin",
        "SRTF (tiempo restante más corto)"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "FCFS deja correr al proceso hasta que termina o se bloquea; no lo interrumpe por tiempo."
    }
  },
  {
    "tema": "Gestión de memoria: Memoria virtual",
    "area": "base",
    "concepto": "La memoria virtual hace creer a cada programa que tiene toda la memoria para él solo. El sistema operativo mantiene en RAM solo las partes activas y guarda el resto en disco (swap).",
    "regla": "Beneficio principal de la memoria virtual: ejecutar procesos cuyo tamaño total supera la cantidad de memoria física (RAM) disponible.",
    "pasos": "Memoria virtual = ilusión de memoria ilimitada mediante combinación de RAM y almacenamiento secundario.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "La memoria virtual permite:",
      "opts": [
        "Ejecutar programas más grandes que la memoria física disponible",
        "Eliminar por completo la fragmentación interna",
        "Duplicar la velocidad del disco duro"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El sistema paginado combina RAM y disco para ampliar el espacio de direcciones visible al proceso."
    }
  },
  {
    "tema": "Interbloqueos (Deadlocks): Condiciones de Coffman",
    "area": "base",
    "concepto": "Un interbloqueo ocurre cuando dos o más procesos están congelados para siempre esperando recursos que el otro retiene (ej. A tiene el archivo 1 y espera el 2; B tiene el 2 y espera el 1).",
    "regla": "Las 4 condiciones de Coffman: 1) Exclusión mutua, 2) Retención y espera, 3) No apropiación, 4) Espera circular. Si rompes una sola, no hay deadlock.",
    "pasos": "Busca una de las 4 condiciones de Coffman en las opciones: la espera circular es fundamental.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál de las siguientes es una condición necesaria para que ocurra un interbloqueo?",
      "opts": [
        "Espera circular entre procesos",
        "Fragmentación externa de memoria",
        "Reemplazo de páginas por LRU"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El interbloqueo requiere exclusión mutua, retención y espera, no apropiación y espera circular."
    }
  },
  {
    "tema": "Fases del compilador: Análisis sintáctico",
    "area": "base",
    "concepto": "El análisis léxico lee caracteres y crea tokens (palabras). El análisis sintáctico toma esos tokens y verifica que formen oraciones gramaticalmente válidas según las reglas del lenguaje (ej. que un if tenga sus paréntesis).",
    "regla": "Léxico = tokens válidos. Sintáctico = gramática y árbol sintáctico (AST). Semántico = tipos de datos y congruencia de variables.",
    "pasos": "\"Respetar la gramática del lenguaje\" = Análisis Sintáctico (Parser).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En un compilador, la fase que verifica que la secuencia de tokens respete la gramática del lenguaje se denomina:",
      "opts": [
        "Análisis léxico",
        "Análisis sintáctico",
        "Análisis semántico"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El analizador sintáctico construye el árbol de derivación y detecta errores de estructura."
    }
  },
  {
    "tema": "Teoría de autómatas: Autómata Finito Determinista (AFD)",
    "area": "base",
    "concepto": "Un autómata finito tiene una memoria fija (estados) y transiciones con símbolos de entrada. No tiene memoria auxiliar para apilar símbolos.",
    "regla": "Equivalencia de Chomsky Tipo 3: Expresiones Regulares ≡ Autómatas Finitos (AFD/AFND) ≡ Lenguajes Regulares.",
    "pasos": "Autómata finito = Lenguajes Regulares. Autómata de pila = Libres de contexto. Máquina de Turing = Recursivamente enumerables.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Un autómata finito determinista reconoce exactamente los lenguajes:",
      "opts": [
        "Regulares",
        "Libres de contexto",
        "Recursivamente enumerables"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Los autómatas finitos equivalen a las expresiones regulares y a los lenguajes regulares."
    }
  },
  {
    "tema": "Expresiones regulares: Cerradura de Kleene (*)",
    "area": "base",
    "concepto": "En expresiones regulares, el asterisco * (cerradura de Kleene) indica que el patrón anterior puede no aparecer nunca, aparecer una vez o repetirse infinitas veces.",
    "regla": "* (asterisco) = 0 o más veces. + (más) = 1 o más veces. ? (interrogación) = 0 o 1 vez (opcional).",
    "pasos": "Kleene * siempre incluye la cadena vacía (cero repeticiones).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En una expresión regular, el operador * (asterisco) significa:",
      "opts": [
        "Una o más repeticiones",
        "Cero o más repeticiones",
        "Exactamente una repetición"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El cierre de Kleene admite cero ocurrencias; el signo + exige al menos una."
    }
  },
  {
    "tema": "Jerarquía de Chomsky: Máquinas de Turing",
    "area": "base",
    "concepto": "La Máquina de Turing tiene una cinta infinita donde puede leer y escribir moviéndose a la izquierda o derecha. Modela todo lo que cualquier computadora moderna puede calcular.",
    "regla": "Lenguajes recursivamente enumerables (Tipo 0) son reconocidos exclusivamente por Máquinas de Turing.",
    "pasos": "Es el nivel más alto de la jerarquía de Chomsky; puede resolver cualquier algoritmo computable.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Qué modelo de cómputo reconoce los lenguajes recursivamente enumerables?",
      "opts": [
        "Autómata finito determinista",
        "Autómata de pila",
        "Máquina de Turing"
      ],
      "a": 2,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La máquina de Turing es el modelo más potente de la jerarquía de Chomsky."
    }
  },
  {
    "tema": "Modelo OSI: Capa de Red",
    "area": "base",
    "concepto": "La capa de red (capa 3) se encarga de que los paquetes viajen desde el origen hasta el destino a través de routers intermedios en diferentes redes conectadas.",
    "regla": "Capa 2 (Enlace) = switches, tramas, direcciones MAC locales. Capa 3 (Red) = routers, paquetes, direcciones IP globales y enrutamiento.",
    "pasos": "\"Enrutamiento entre redes distintas e IP\" = siempre Capa de Red.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El enrutamiento de paquetes entre redes distintas corresponde a la capa:",
      "opts": [
        "De enlace de datos",
        "De red",
        "De transporte"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La capa de red (nivel 3 del modelo OSI) se encarga del direccionamiento lógico y el enrutamiento."
    }
  },
  {
    "tema": "Protocolos de transporte: TCP vs UDP",
    "area": "base",
    "concepto": "TCP (Transmission Control Protocol) es como una llamada telefónica formal: primero saluda y se conecta, verifica que cada mensaje se escuche bien y reenvía lo que se perdió. UDP es como mandar una postal: la lanzas sin saber si llegó.",
    "regla": "TCP = orientado a conexión, confiable, control de flujo y entrega ordenada. UDP = sin conexión, rápido, sin garantías (usado en streaming y videojuegos).",
    "pasos": "Garantía de entrega y orden = TCP.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Qué protocolo de transporte es orientado a conexión y garantiza la entrega ordenada?",
      "opts": [
        "TCP",
        "UDP",
        "ICMP"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "TCP establece conexión, confirma recepción y reordena segmentos; UDP no garantiza entrega."
    }
  },
  {
    "tema": "Servicios de red: Sistema de Nombres de Dominio (DNS)",
    "area": "base",
    "concepto": "DNS funciona como la agenda telefónica de Internet: los humanos recuerdan nombres como \"google.com\", pero los routers necesitan direcciones IP numéricas como \"142.250.190.46\".",
    "regla": "DNS (Domain Name System) resuelve nombres de dominio legibles a direcciones IP numéricas.",
    "pasos": "La asignación de IPs automáticas la hace DHCP; la traducción de nombre a IP la hace DNS.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "La función principal del servicio DNS es:",
      "opts": [
        "Traducir nombres de dominio a direcciones IP",
        "Asignar direcciones MAC a cada equipo",
        "Cifrar el tráfico entre cliente y servidor"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "DNS es el sistema de nombres de dominio: resuelve nombres legibles a direcciones numéricas."
    }
  },
  {
    "tema": "Arquitectura de procesadores: Harvard vs Von Neumann",
    "area": "base",
    "concepto": "En Von Neumann hay un cuello de botella porque datos e instrucciones compiten por el mismo bus. La arquitectura Harvard separa físicamente la memoria y los buses de instrucciones y datos.",
    "regla": "Harvard = buses separados para instrucciones y datos (permite acceso simultáneo). Von Neumann = memoria y bus compartidos.",
    "pasos": "Ventaja de Harvard: elimina el cuello de botella de Von Neumann al procesar código y datos en paralelo.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Qué ventaja principal ofrece la arquitectura Harvard sobre la arquitectura Von Neumann?",
      "opts": [
        "Permite acceder simultáneamente a instrucciones y datos mediante buses separados",
        "Utiliza un único bus compartido para reducir costos de fabricación",
        "Elimina la necesidad de memorias caché en el microprocesador"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Al tener caminos independientes para código y datos, el procesador puede leer la siguiente instrucción mientras lee o escribe datos."
    }
  },
  {
    "tema": "Ciclo de instrucción: Contador de Programa (PC)",
    "area": "base",
    "concepto": "El procesador sigue un ciclo continuo: Buscar (Fetch), Decodificar (Decode) y Ejecutar (Execute). El Contador de Programa (PC) es el dedo que apunta a qué instrucción del código le toca el turno.",
    "regla": "PC (Program Counter) = guarda la dirección de memoria de la PRÓXIMA instrucción a ejecutar.",
    "pasos": "No cuenta ciclos ni instrucciones ejecutadas; es un puntero de memoria a la siguiente instrucción.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En la arquitectura del CPU, la función del registro Contador de Programa (PC) es:",
      "opts": [
        "Almacenar la dirección de memoria de la siguiente instrucción a ejecutar",
        "Contar la cantidad total de ciclos de reloj consumidos por el proceso",
        "Guardar el resultado aritmético de la última operación de la ALU"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El PC apunta a la instrucción que será buscada en la fase de Fetch y se incrementa automáticamente."
    }
  },
  {
    "tema": "Gestión de memoria: Paginación vs Segmentación",
    "area": "base",
    "concepto": "Paginación divide la memoria en marcos iguales (ej. 4 KB) como hojas de un cuaderno. Segmentación divide según la lógica del código (código, variables, pila) en pedazos de tamaños distintos.",
    "regla": "Paginación = tamaño FIJO (produce fragmentación interna). Segmentación = tamaño VARIABLE lógico (produce fragmentación externa).",
    "pasos": "Páginas = tamaño fijo del hardware. Segmentos = tamaño variable lógico del programa.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "La diferencia fundamental entre la paginación y la segmentación en sistemas operativos es que:",
      "opts": [
        "La paginación divide la memoria en bloques de tamaño fijo; la segmentación la divide en bloques lógicos de tamaño variable",
        "La paginación genera fragmentación externa, mientras que la segmentación la elimina",
        "La segmentación es invisible para el compilador y programador, mientras que la paginación es explícita"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La paginación divide la memoria lógica en páginas y la memoria física en marcos de tamaño fijo gestionados por el hardware; los segmentos reflejan la estructura lógica del programa (funciones, datos, pila)."
    }
  },
  {
    "tema": "Memoria virtual: Hiperpaginación (Thrashing)",
    "area": "base",
    "concepto": "Imagina tener tantos programas abiertos que la RAM no puede mantener lo básico de ninguno. La computadora se congela porque el disco duro se la pasa metiendo y sacando páginas sin avanzar trabajo real.",
    "regla": "Hay hiperpaginación cuando atender fallos de página consume buena parte del tiempo que debería dedicarse a ejecutar el programa.",
    "pasos": "Causa: grado de multiprogramación demasiado alto. Solución: suspender algunos procesos temporalmente.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El fenómeno de hiperpaginación (thrashing) en un sistema operativo ocurre cuando:",
      "opts": [
        "El sistema pasa más tiempo intercambiando páginas entre RAM y disco que ejecutando instrucciones útiles",
        "La memoria RAM se llena de virus que corrompen la tabla de páginas",
        "Un proceso intenta escribir en una página de memoria de solo lectura"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Ocurre cuando la suma de los conjuntos de trabajo de los procesos activos supera la memoria física disponible."
    }
  },
  {
    "tema": "Memoria virtual: Translation Lookaside Buffer (TLB)",
    "area": "base",
    "concepto": "Cada vez que el CPU busca una dirección virtual, debe consultar la tabla de páginas en RAM. Para no hacer dos viajes a RAM por cada dato, el TLB guarda en caché de hardware las últimas traducciones usadas.",
    "regla": "TLB = caché de alta velocidad dentro del CPU para la traducción de direcciones de memoria (página virtual -> marco físico).",
    "pasos": "Acierto en TLB (TLB Hit) = traducción instantánea en 1 ciclo de reloj.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "La función principal del TLB (Translation Lookaside Buffer) es:",
      "opts": [
        "Actuar como una memoria caché rápida para la traducción de direcciones virtuales a físicas",
        "Almacenar las páginas de memoria de procesos terminados",
        "Cifrar los accesos a la memoria principal para evitar ataques de desbordamiento"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Evita tener que consultar la tabla de páginas en memoria RAM en cada acceso, acelerando la traducción de direcciones."
    }
  },
  {
    "tema": "Reemplazo de páginas: Algoritmo óptimo de Belady",
    "area": "base",
    "concepto": "El algoritmo óptimo mira hacia el futuro y dice: \"de todas las páginas en RAM, ¿cuál es la que tardará más tiempo en volver a usarse?\". Esa es la que desaloja.",
    "regla": "El algoritmo óptimo de Belady tiene la tasa de fallos de página teórica más baja posible, pero sirve solo como punto de comparación porque un SO no puede predecir el futuro.",
    "pasos": "Óptimo = mira el futuro más lejano. LRU = mira el pasado reciente intentando imitar al óptimo.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El algoritmo óptimo de reemplazo de páginas (OPT de Belady) selecciona para ser reemplazada la página que:",
      "opts": [
        "No será utilizada durante el período de tiempo más largo en el futuro",
        "Llegó primero a la memoria física (más antigua)",
        "Ha sido referenciada con menor frecuencia en el pasado"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Garantiza el menor número posible de fallos de página, aunque es irrealizable en la práctica porque requiere conocer el futuro."
    }
  },
  {
    "tema": "Planificación de CPU: Round Robin y tamaño del cuanto",
    "area": "base",
    "concepto": "Round Robin da a cada proceso un turno fijo (cuanto). Si el turno es de 10 segundos pero los procesos duran 2 segundos, cada proceso terminará completo sin interrupciones.",
    "regla": "Quantum muy grande -> degenera en FCFS. Quantum muy pequeño -> sobrecarga excesiva (overhead) por constantes cambios de contexto.",
    "pasos": "El tamaño del quantum debe equilibrar respuesta interactiva y costo del cambio de contexto.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En el algoritmo de planificación Round Robin, si el cuanto de tiempo (quantum) se define extremadamente grande:",
      "opts": [
        "El comportamiento degenera en el algoritmo FCFS (FIFO)",
        "El tiempo de respuesta para procesos cortos mejora significativamente",
        "El sistema operativo colapsa por sobrecarga en el cambio de contexto"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Si el cuanto es más largo que la ráfaga de CPU de los procesos, ninguno es interrumpido y corren por orden de llegada."
    }
  },
  {
    "tema": "Planificación de CPU: SJF y riesgo de inanición",
    "area": "base",
    "concepto": "SJF siempre atiende primero al proceso más rápido. Si no paran de llegar procesos que duran 1 milisegundo, un proceso que dura 1 minuto se queda esperando eternamente sin ser atendido.",
    "regla": "Inanición (Starvation): situación donde un proceso listo nunca se ejecuta porque otros siempre tienen mayor prioridad. Se soluciona con \"envejecimiento\" (aging).",
    "pasos": "Asocia: SJF = óptimo en tiempo de espera promedio, pero sufre de inanición en procesos largos.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Una desventaja fundamental del algoritmo SJF (Shortest Job First) es que puede provocar:",
      "opts": [
        "Inanición (starvation) de los procesos con ráfagas de CPU largas",
        "Sobrecarga de cambios de contexto por división en cuantos fijos",
        "Fragmentación interna en la memoria caché del procesador"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Si continúan llegando procesos cortos, los procesos largos nunca obtienen tiempo de procesador."
    }
  },
  {
    "tema": "Interbloqueo: Algoritmo del Banquero de Dijkstra",
    "area": "base",
    "concepto": "Como un banquero prudente que no presta todo su efectivo si no puede garantizar que todos los clientes concluyan sus negocios, este algoritmo solo asigna un recurso si existe una secuencia segura para terminar todos los procesos.",
    "regla": "Algoritmo del Banquero = EVITACIÓN de Deadlocks mediante verificación de \"estado seguro\".",
    "pasos": "Busca: \"Banquero de Dijkstra\" = \"Evitación de interbloqueos / estado seguro\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El algoritmo del Banquero de Dijkstra se utiliza en sistemas operativos para:",
      "opts": [
        "Evitar interbloqueos asegurando que el sistema permanezca en un estado seguro",
        "Detectar y eliminar malware bancario en memoria kernel",
        "Asignar automáticamente crédito de cuotas de disco a usuarios"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Verifica si conceder una solicitud de recursos deja al sistema en un estado seguro capaz de evitar un interbloqueo."
    }
  },
  {
    "tema": "Sincronización: Semáforos contadores vs Mutex",
    "area": "base",
    "concepto": "Un Mutex es una llave para un solo baño (solo 1 persona entra). Un semáforo contador es un despachador para un estacionamiento de N cajones: entra un auto y decrementa el contador; sale uno y lo incrementa.",
    "regla": "Mutex = valor 0 o 1 (exclusión mutua estricta). Semáforo contador = valor N entero (gestiona N unidades de un recurso).",
    "pasos": "Semáforo contador = N recursos disponibles.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "A diferencia de un Mutex binario, un semáforo contador se utiliza principalmente para:",
      "opts": [
        "Controlar el acceso a un conjunto de N instancias idénticas de un recurso disponible",
        "Garantizar que solo un hilo a la vez acceda a la sección crítica",
        "Evitar la necesidad de operaciones atómicas en hardware"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El valor entero del semáforo indica cuántos recursos libres quedan (wait decrementa, signal incrementa)."
    }
  },
  {
    "tema": "Sistemas de almacenamiento: RAID 5",
    "area": "base",
    "concepto": "RAID 5 reparte los datos entre varios discos y calcula un bloque de paridad matemática (XOR). Si un disco se quema, los datos que estaban en él se reconstruyen matemáticamente a partir de los demás.",
    "regla": "RAID 0 = solo velocidad (sin paridad, 0 tolerancia). RAID 1 = espejo (50% desperdiciado). RAID 5 = paridad distribuida (tolera fallo de 1 disco, requiere min 3 discos).",
    "pasos": "Palabras clave: \"paridad distribuida\" y \"tolera fallo de 1 disco\" = RAID 5.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Qué configuración caracteriza a un arreglo de discos RAID 5?",
      "opts": [
        "División de datos a nivel de bloques con paridad distribuida entre todos los discos",
        "Copia espejo exacta de un disco en otro sin cálculo de paridad",
        "División simple de datos sin ninguna redundancia ni tolerancia a fallos"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "RAID 5 tolera el fallo de 1 disco sin perder datos gracias a la paridad repartida; requiere mínimo 3 discos."
    }
  },
  {
    "tema": "Compiladores: Estructura de la Tabla de Símbolos",
    "area": "base",
    "concepto": "La tabla de símbolos es el directorio telefónico del compilador: cada vez que ve una variable o función, anota su nombre, tipo de dato (int, float), si es local o global, y dónde se guardará.",
    "regla": "La Tabla de Símbolos acompaña a TODAS las fases del compilador para validación semántica y generación de código.",
    "pasos": "Identificadores + Tipos + Ámbito (scope) = Tabla de Símbolos.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En la construcción de un compilador, la Tabla de Símbolos cumple la función de:",
      "opts": [
        "Almacenar información sobre identificadores: tipos, ámbitos y direcciones de memoria",
        "Generar el código binario final directamente a partir de caracteres fuente",
        "Contar la cantidad de líneas de código para optimizar el ejecutable"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Se crea en el análisis léxico y es consultada y actualizada en todas las fases para verificar tipos y alcances."
    }
  },
  {
    "tema": "Compiladores: Análisis sintáctico LL vs LR",
    "area": "base",
    "concepto": "Un parser descendente (LL) empieza en la raíz de la gramática y trata de predecir las hojas. Un parser ascendente (LR) empieza leyendo las hojas (código fuente) y va reduciendo grupos hacia la raíz.",
    "regla": "LL = Descendente (Top-down, desde la raíz). LR = Ascendente (Bottom-up, desde las hojas con shift-reduce; es más potente).",
    "pasos": "Ascendente = LR (Bottom-up). Descendente = LL (Top-down).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Los analizadores sintácticos ascendentes tipo LR(k) se distinguen de los descendentes LL(k) porque:",
      "opts": [
        "Construyen el árbol sintáctico desde las hojas hacia la raíz mediante desplazamientos y reducciones",
        "Empiezan por el símbolo inicial de la gramática y derivan hacia las hojas",
        "Solo pueden reconocer lenguajes regulares definidos con expresiones regulares"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "LR recorre la entrada de izquierda a derecha (L) construyendo una derivación más a la derecha en orden inverso (R) de abajo hacia arriba."
    }
  },
  {
    "tema": "Compiladores: Código de Tres Direcciones (TAC)",
    "area": "base",
    "concepto": "El compilador descompone expresiones complejas como x = a + b * c en pasos atómicos simples: t1 = b * c; t2 = a + t1; x = t2. Cada paso tiene a lo sumo 3 componentes (resultado y 2 operandos).",
    "regla": "Código de Tres Direcciones (TAC) = representación intermedia (IR) independiente de la arquitectura del procesador.",
    "pasos": "Busca: \"Representación intermedia con máximo un operador y tres direcciones\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El Código de Tres Direcciones (TAC) se utiliza en los compiladores como:",
      "opts": [
        "Una representación intermedia donde cada instrucción tiene como máximo un operador y tres direcciones",
        "Un protocolo de red para enlazar librerías remotas durante la compilación",
        "Un sistema de direccionamiento exclusivo para microcontroladores de 8 bits"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Facilita la optimización independiente de la máquina antes de generar el código ensamblador final (ej. x = y + z)."
    }
  },
  {
    "tema": "Jerarquía de Chomsky: Gramáticas libres de contexto",
    "area": "base",
    "concepto": "Los lenguajes de programación necesitan verificar estructuras anidadas (ej. abrir y cerrar llaves {}). Un autómata finito no tiene memoria para contar; necesita una pila para recordar cuántas llaves ha abierto.",
    "regla": "Lenguajes Tipo 2 (Libres de contexto) ≡ Gramáticas Libres de Contexto ≡ Autómatas con Pila (PDA).",
    "pasos": "Tipo 3 (Regulares) = Autómata Finito. Tipo 2 (Libres de contexto) = Autómata con Pila. Tipo 0 = Máquina de Turing.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En la jerarquía de Chomsky, los lenguajes libres de contexto (Tipo 2) son reconocidos por:",
      "opts": [
        "Autómatas de pila (Pushdown Automata)",
        "Autómatas finitos deterministas",
        "Compuertas lógicas combinacionales sin memoria"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Necesitan una pila (LIFO) para recordar emparejamientos y anidamientos (como paréntesis balanceados)."
    }
  },
  {
    "tema": "Modelo OSI: Capa de Enlace de Datos",
    "area": "base",
    "concepto": "La capa de enlace toma los bits de la capa física y los agrupa en paquetes locales llamados \"tramas\" (frames), usando direcciones físicas MAC para comunicarse entre equipos conectados al mismo switch o cable.",
    "regla": "Capa 2 (Enlace de datos) = Tramas (Frames), switches, direcciones MAC y detección de errores locales con CRC.",
    "pasos": "PDU de capa 2 = Trama. Unidad de direccionamiento = MAC address.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "La función principal de la Capa de Enlace de Datos (capa 2 del modelo OSI) es:",
      "opts": [
        "Garantizar la transmisión confiable de tramas entre dos nodos directamente conectados en el mismo medio físico",
        "Traducir nombres de dominio a direcciones IP públicas",
        "Establecer y sincronizar sesiones de usuario en la aplicación web"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Empaqueta bits en tramas (framing), maneja direcciones MAC y controla el acceso al medio físico."
    }
  },
  {
    "tema": "Redes de computadoras: Cálculo de subredes IPv4 (CIDR)",
    "area": "base",
    "concepto": "Una dirección IPv4 tiene 32 bits. Si la máscara es /26, 26 bits son de red y quedan 6 bits para los equipos (hosts).",
    "regla": "Fórmula de hosts utilizables: 2^(32 - prefijo) - 2. Para /26: 2⁶ - 2 = 64 - 2 = 62 hosts.",
    "pasos": "Siempre se restan 2: la primera dirección es el identificador de la Red y la última es el Broadcast.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Dada la red IPv4 192.168.1.0/26, ¿cuántas direcciones IP utilizables para hosts ofrece cada subred?",
      "opts": [
        "62 direcciones",
        "64 direcciones",
        "30 direcciones"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Una máscara /26 deja 32 - 26 = 6 bits para host: 2⁶ = 64 direcciones totales menos red y broadcast = 62 útiles."
    }
  },
  {
    "tema": "Protocolos de transporte: Apretón de manos de 3 vías de TCP",
    "area": "base",
    "concepto": "Antes de mandar datos, TCP se asegura de que ambos extremos estén listos sincronizando números de secuencia: 1. Cliente: \"¿Nos conectamos? (SYN)\". 2. Servidor: \"Sí, de acuerdo (ACK), ¿tú listo? (SYN)\". 3. Cliente: \"Listo (ACK)\".",
    "regla": "Secuencia estricta de inicio TCP: SYN -> SYN-ACK -> ACK.",
    "pasos": "Memoriza el trío: SYN (sincronizar), SYN-ACK (sincronizar y confirmar), ACK (confirmar).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El Three-Way Handshake para establecer una conexión TCP utiliza la secuencia de banderas:",
      "opts": [
        "SYN -> SYN-ACK -> ACK",
        "ACK -> SYN -> FIN",
        "CONNECT -> ACCEPT -> READY"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El cliente envía SYN, el servidor responde con SYN y confirma con ACK, y el cliente finaliza con ACK."
    }
  },
  {
    "tema": "Protocolos de red: Protocolo ARP (Address Resolution Protocol)",
    "area": "base",
    "concepto": "Para mandar un paquete por el cable Ethernet, tu computadora sabe la IP de destino pero necesita saber la dirección física MAC de la tarjeta de red del destinatario. ARP grita en la red: \"¿Quién tiene la IP 192.168.1.50? Dime tu MAC\".",
    "regla": "ARP = traduce IP lógica -> MAC física. RARP = traduce MAC física -> IP.",
    "pasos": "Si conoces la IP y necesitas la MAC en la LAN: la respuesta es ARP.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál es el propósito del protocolo ARP en una red de área local?",
      "opts": [
        "Obtener la dirección MAC física correspondiente a una dirección IP conocida",
        "Asignar automáticamente puertas de enlace predeterminadas mediante broadcast",
        "Traducir nombres de dominio a URLs de servidores web"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Pregunta por broadcast \"¿Quién tiene esta IP?\" y el dueño responde con su dirección MAC física."
    }
  },
  {
    "tema": "Protocolos de configuración de red: DHCP (DORA)",
    "area": "base",
    "concepto": "Cuando tu laptop se conecta a un Wi-Fi, no tiene IP. Aplica el ciclo DORA: 1) Discover: \"¿Hay algún DHCP?\", 2) Offer: \"Tengo la 192.168.1.15\", 3) Request: \"La quiero, resérvamela\", 4) Ack: \"Confirmado, es tuya por 24 horas\".",
    "regla": "Acrónimo nemotécnico del EGEL: D-O-R-A (Discover, Offer, Request, Acknowledge).",
    "pasos": "DHCP asigna configuración IP automática mediante las 4 fases DORA.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Las cuatro fases sucesivas del protocolo DHCP para asignar una IP dinámica a un cliente son:",
      "opts": [
        "Discover, Offer, Request, Acknowledge (DORA)",
        "Detect, Open, Route, Allocate",
        "Download, Operate, Release, Assign"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El cliente descubre servidores (Discover), recibe oferta (Offer), solicita la IP (Request) y el servidor confirma (Ack)."
    }
  },
  {
    "tema": "Diagnóstico de redes: ICMP y traceroute",
    "area": "base",
    "concepto": "El campo TTL es un contador que evita que un paquete viaje en círculos por siempre. Traceroute manda un paquete con TTL=1 (muere en el 1er router), luego TTL=2 (muere en el 2do router), y así descubre cada salto.",
    "regla": "Traceroute = paquetes con TTL incremental + mensajes ICMP \"Time to Live exceeded\".",
    "pasos": "El router que descarta el paquete con TTL=0 se ve obligado a responder quién es con un mensaje ICMP.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "La herramienta traceroute determina los routers intermedios hacia un destino mediante:",
      "opts": [
        "El envío de paquetes con valores incrementales del campo TTL (Time to Live) esperando respuestas ICMP Time Exceeded",
        "Consultas SNMP directas a la base de datos de cada proveedor de telecomunicaciones",
        "El análisis de cabeceras TCP con la bandera URG activada"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Cada router decrementa el TTL en 1; cuando llega a 0, descarta el paquete y devuelve un ICMP tipo 11 al emisor."
    }
  },
  {
    "tema": "Protocolos de enrutamiento: OSPF vs BGP",
    "area": "base",
    "concepto": "Dentro de una empresa o campus (Sistema Autónomo), OSPF comparte el estado de todos los enlaces y usa el algoritmo de Dijkstra para calcular la ruta más rápida.",
    "regla": "OSPF = IGP (Interior Gateway Protocol) de estado de enlace (Link-State). BGP = EGP (Exterior Gateway Protocol) entre diferentes sistemas autónomos en Internet.",
    "pasos": "Interior + Estado de enlace = OSPF. Exterior + Vector de caminos = BGP.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El protocolo OSPF es clasificado como un protocolo de enrutamiento:",
      "opts": [
        "Interior (IGP) basado en el algoritmo de estado de enlace (Dijkstra)",
        "Exterior (EGP) basado en vector de distancias para interconectar países",
        "De difusión no enrutable exclusivo para redes locales token ring"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "OSPF opera dentro de un sistema autónomo (AS) compartiendo el mapa completo de la red para calcular caminos mínimos."
    }
  },
  {
    "tema": "Seguridad de red: Firewall con estado (Stateful)",
    "area": "base",
    "concepto": "Un firewall sin estado revisa paquete por paquete de forma aislada. Un firewall con estado (Stateful) recuerda el contexto: si tu computadora inició una conexión hacia afuera, permite que las respuestas de ese servidor entren sin abrir puertos indiscriminadamente.",
    "regla": "Firewall Stateful = mantiene tabla de estados de conexión (SYN, ESTABLISHED) y valida paquetes dentro de sesiones activas.",
    "pasos": "Inspección de estado = recuerda quién inició la conversación y autoriza el tráfico de respuesta.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "La ventaja principal de un firewall con inspección de estado (stateful inspection) frente a uno sin estado es que:",
      "opts": [
        "Supervisa el ciclo de vida completo de cada conexión y permite automáticamente los paquetes de retorno legítimos",
        "Modifica el contenido de los paquetes HTTP para bloquear inyecciones SQL",
        "Cifra todo el tráfico de la red local mediante túneles IPsec obligatorios"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Mantiene una tabla de conexiones activas; si tú solicitaste una web, sabe que la respuesta entrante es esperada y la deja pasar."
    }
  },
  {
    "tema": "Estructura de capas: Modelo OSI de 7 capas",
    "area": "base",
    "concepto": "El modelo OSI organiza la comunicación de datos en 7 capas jerárquicas estandarizadas por ISO.",
    "regla": "De arriba (7) a abajo (1): Aplicación -> Presentación -> Sesión -> Transporte -> Red -> Enlace de datos -> Física.",
    "pasos": "Mnemotecnia clásica (7 a 1): \"A Paso Seguro Tu Red Es Fácil\" (A-P-S-T-R-E-F).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál es el orden descendente correcto de las 7 capas del modelo OSI desde el usuario hasta el cable?",
      "opts": [
        "Aplicación, Presentación, Sesión, Transporte, Red, Enlace de datos, Física",
        "Física, Enlace de datos, Red, Transporte, Sesión, Presentación, Aplicación",
        "Aplicación, Transporte, Red, Internet, Enlace, Hardware, Física"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Las capas van de la 7 (Aplicación, interfaz con el usuario) a la 1 (Física, transmisión de bits por el medio)."
    }
  },
  {
    "tema": "Interfaces humano-computadora (HCI): Visibilidad y retroalimentación",
    "area": "base",
    "concepto": "La interacción humano-computadora (HCI) estudia cómo diseñar interfaces claras, eficientes y centradas en las capacidades cognitivas del usuario.",
    "regla": "Principio fundamental de HCI: el sistema siempre debe informar al usuario qué está haciendo mediante retroalimentación visible en un tiempo razonable.",
    "pasos": "Busca la opción que proporcione visibilidad del estado y retroalimentación al usuario.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En el diseño de interfaces humano-computadora (HCI), ¿qué principio garantiza que el usuario sepa en todo momento qué ocurre en el sistema tras ejecutar una acción prolongada?",
      "opts": [
        "Visibilidad del estado del sistema mediante retroalimentación oportuna",
        "Ofuscación de mensajes técnicos para ocultar retrasos",
        "Aumento de la densidad de controles en pantalla"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La retroalimentación oportuna (barras de progreso, indicadores de carga, confirmaciones) reduce la incertidumbre y errores del usuario."
    }
  },
  {
    "tema": "Sistemas de archivos: Inodos y bitácora (Journaling)",
    "area": "base",
    "concepto": "Un sistema de archivos con journaling anota primero en un diario (log) las operaciones que va a realizar antes de modificar la estructura final del disco.",
    "regla": "Journaling = recuperación rápida y consistencia tras fallos. Inodo = estructura que guarda metadatos y punteros a bloques (sin el nombre del archivo).",
    "pasos": "Asocia journaling con consistencia y recuperación ante fallos inesperados.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál es el propósito principal del registro por bitácora (journaling) en sistemas de archivos modernos como ext4 o NTFS?",
      "opts": [
        "Mantener la consistencia del sistema de archivos y acelerar la recuperación tras un fallo eléctrico",
        "Comprimir automáticamente todos los archivos del usuario",
        "Eliminar la necesidad de tablas de particiones en el disco"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El journaling escribe los cambios de metadatos en una bitácora antes de aplicarlos al disco, evitando corrupción estructural ante apagones."
    }
  },
  {
    "tema": "Teoría de autómatas: Autómata de Pila (PDA)",
    "area": "base",
    "concepto": "Los autómatas finitos solo reconocen lenguajes regulares porque carecen de memoria auxiliar. Al añadir una pila, se obtiene un Autómata de Pila (PDA) capaz de verificar anidamientos y conteos balanceados.",
    "regla": "Lenguajes regulares -> Autómata Finito. Lenguajes libres de contexto (aⁿbⁿ, paréntesis balanceados) -> Autómata de Pila (PDA).",
    "pasos": "Contar n arbitrario de \"a\" seguido de n de \"b\" exige una pila -> Autómata de Pila (PDA).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Qué modelo de autómata es necesario para reconocer el lenguaje libre de contexto L = {aⁿbⁿ | n ≥ 1}, donde se debe comprobar que hay la misma cantidad de \"a\" que de \"b\"?",
      "opts": [
        "Autómata Finito Determinista (AFD)",
        "Autómata de Pila (PDA)",
        "Expresión regular estándar"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Un AFD tiene memoria finita y no puede contar un número arbitrario n; el autómata de pila (PDA) agrega una pila LIFO ilimitada para apilar cada \"a\" y desapilar con cada \"b\"."
    }
  },
  {
    "tema": "Equivalencia de autómatas finitos: Conversión AFN a AFD",
    "area": "base",
    "concepto": "Aunque un AFN puede estar en varios estados simultáneamente, cada estado del AFD equivalente representa un conjunto de estados posibles del AFN.",
    "regla": "Teorema de equivalencia: AFD ≡ AFN ≡ AFN-ε ≡ Expresiones Regulares (todos reconocen exactamente los lenguajes regulares).",
    "pasos": "Recuerda que el no determinismo en autómatas finitos simplifica el diseño, pero NO aumenta el poder expresivo.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Respecto al poder expresivo de los Autómatas Finitos No Deterministas (AFN) y los Autómatas Finitos Deterministas (AFD), ¿qué afirmación es correcta?",
      "opts": [
        "Los AFN reconocen estrictamente más lenguajes que los AFD",
        "Son equivalentes: todo AFN puede convertirse en un AFD que reconoce exactamente el mismo lenguaje",
        "Solo los AFN sin transiciones épsilon tienen equivalente determinista"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Mediante la construcción de subconjuntos (powerset construction), cualquier AFN (con o sin transiciones ε) puede transformarse en un AFD equivalente."
    }
  },
  {
    "tema": "Compiladores: Diseño de gramáticas y ambigüedad",
    "area": "base",
    "concepto": "En un compilador, una gramática ambigua es peligrosa porque la misma expresión (como 2 + 3 * 4) podría evaluarse con distintos resultados según el árbol elegido.",
    "regla": "Gramática ambigua = al menos una cadena tiene ≥ 2 árboles de derivación distintos (o dos derivaciones por la izquierda distintas).",
    "pasos": "Ambigüedad sintáctica siempre se define por múltiples árboles de derivación para la misma cadena.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuándo se dice que una gramática libre de contexto (GLC) es ambigua?",
      "opts": [
        "Cuando genera un lenguaje infinito",
        "Cuando existe al menos una cadena del lenguaje que tiene dos o más árboles de derivación distintos",
        "Cuando contiene producciones que derivan en la cadena vacía ε"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La ambigüedad ocurre cuando una misma entrada puede interpretarse sintácticamente de más de una forma (por ejemplo, E → E + E | E * E sin precedencia)."
    }
  },
  {
    "tema": "Compiladores: Análisis semántico y comprobación de tipos",
    "area": "base",
    "concepto": "El analizador léxico verifica tokens, el sintáctico verifica la estructura gramatical y el semántico verifica el significado: tipos compatibles, variables declaradas y número de parámetros.",
    "regla": "Incompatibilidad de tipos o variables no declaradas = Análisis semántico.",
    "pasos": "Una asignación x = \"hola\" es sintácticamente válida (id = literal), pero semánticamente inválida si x es int.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En un compilador, el error \"no se puede asignar un valor de tipo cadena (string) a una variable declarada como entero (int)\" se detecta durante la fase de:",
      "opts": [
        "Análisis léxico",
        "Análisis sintáctico",
        "Análisis semántico"
      ],
      "a": 2,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La instrucción cumple las reglas léxicas y gramaticales, pero viola las reglas de tipos y alcance verificadas en el análisis semántico."
    }
  },
  {
    "tema": "Procesamiento paralelo: Taxonomía de Flynn y Ley de Amdahl",
    "area": "base",
    "concepto": "La ley de Amdahl demuestra que la parte secuencial de un programa actúa como un cuello de botella inevitable al escalar núcleos.",
    "regla": "Fórmula de Amdahl: S(N) = 1 / [s + (1 - s)/N]. Cuando N → ∞, S_max = 1 / s.",
    "pasos": "Con s = 0.20 (20% secuencial), el límite teórico es 1 / 0.20 = 5.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Según la ley de Amdahl en procesamiento paralelo, si el 20% de un programa es estrictamente secuencial y no puede paralelizarse, ¿cuál es la aceleración máxima teórica (speedup) aunque se agreguen infinitos procesadores?",
      "opts": [
        "5 veces",
        "20 veces",
        "Infinita"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Speedup máximo = 1 / s = 1 / 0.20 = 5. La fracción secuencial acota el beneficio del paralelismo."
    }
  },
  {
    "tema": "Tipos de sistemas operativos: Tiempo real estricto (Hard Real-Time)",
    "area": "base",
    "concepto": "Los sistemas operativos de tiempo real (RTOS) no buscan solo ser rápidos en promedio, sino ser deterministas y garantizar tiempos máximos de respuesta.",
    "regla": "Hard Real-Time: perder un deadline es catastrófico (aviónica, bolsas de aire). Soft Real-Time: degrada calidad pero no falla (streaming de video).",
    "pasos": "Seguridad crítica con plazos innegociables = Tiempo real estricto.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Un sistema embebido que controla el despliegue de bolsas de aire en un automóvil requiere un sistema operativo de:",
      "opts": [
        "Procesamiento por lotes (Batch)",
        "Tiempo real estricto (Hard Real-Time)",
        "Tiempo compartido general (Time-Sharing)"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "En un sistema de tiempo real estricto, incumplir un plazo (deadline) constituye un fallo crítico del sistema."
    }
  },
  {
    "tema": "Redes de computadoras: Calidad de Servicio (QoS)",
    "area": "base",
    "concepto": "La Calidad de Servicio (QoS) gestiona recursos de red limitados para garantizar baja latencia, bajo jitter y mínima pérdida a flujos críticos como voz y video.",
    "regla": "Priorizar VoIP/video frente a descargas masivas = QoS (Quality of Service).",
    "pasos": "Identifica la necesidad de diferenciar y priorizar tráfico en la red -> QoS.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Una empresa experimenta cortes en sus llamadas VoIP cada vez que se realizan respaldos masivos en la nube. ¿Qué mecanismo de red permite priorizar los paquetes de voz sobre el tráfico de respaldo?",
      "opts": [
        "Calidad de Servicio (QoS) mediante clasificación y colas de prioridad",
        "Resolución de direcciones mediante ARP",
        "Desactivación del protocolo TCP en el router"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "QoS clasifica el tráfico (p. ej. con DSCP) y asigna ancho de banda y colas prioritarias a aplicaciones sensibles a la latencia y jitter como VoIP."
    }
  },
  {
    "tema": "Reactivo de innovación (choice): Protocolos de seguridad en redes",
    "area": "base",
    "concepto": "La seguridad en interconexión de redes se implementa en distintas capas: IPsec actúa en capa 3 (Red) y TLS actúa sobre TCP (capa de transporte/aplicación).",
    "regla": "Protocolos de cifrado en red: IPsec (VPN/capa 3) y TLS (HTTPS/capa 4-7).",
    "pasos": "Descarta protocolos auxiliares sin cifrado (ARP, ICMP, DHCP); selecciona IPsec y TLS.",
    "reactivo_ejemplo": {
      "tipo": "choice2",
      "q": "Un arquitecto de redes debe asegurar las comunicaciones entre sucursales y proteger el tráfico web contra intercepción. Seleccione los DOS protocolos diseñados para proporcionar cifrado y seguridad en la comunicación.",
      "opts": [
        "IPsec",
        "ARP",
        "TLS",
        "ICMP",
        "DHCP"
      ],
      "a": 0,
      "correctas": [
        0,
        2
      ],
      "orden_correcto": null,
      "huecos": null,
      "why": "IPsec protege paquetes en la capa de red (base de muchas VPN) y TLS cifra las comunicaciones en la capa de transporte/aplicación (HTTPS); ARP, ICMP y DHCP no cifran tráfico."
    }
  },
  {
    "tema": "Reactivo de innovación (inline choice): Subnetting IPv4 con prefijo CIDR",
    "area": "base",
    "concepto": "El direccionamiento CIDR determina cuántos hosts caben en una subred a partir de los bits restantes de los 32 totales de IPv4.",
    "regla": "Bits de host h = 32 − prefijo. Hosts utilizables = 2^h − 2.",
    "pasos": "Resta 32 − 26 = 6 bits. Calcula 2⁶ = 64 y resta 2 (red y broadcast) = 62.",
    "reactivo_ejemplo": {
      "tipo": "inline_choice",
      "q": "A un laboratorio se le asigna la subred IPv4 192.168.10.0/26. Esta máscara deja {{0}} bits disponibles para la porción de host, lo que permite asignar hasta {{1}} direcciones IP utilizables para equipos.",
      "opts": [
        "6 y 62"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": [
        {
          "opts": [
            "4",
            "6",
            "8",
            "26"
          ],
          "a": 1
        },
        {
          "opts": [
            "30",
            "62",
            "64",
            "126"
          ],
          "a": 1
        }
      ],
      "why": "En IPv4 (32 bits), un prefijo /26 deja 32 − 26 = 6 bits de host. El total de direcciones es 2⁶ = 64, pero se reservan la dirección de red y la de broadcast, dejando 64 − 2 = 62 hosts útiles."
    }
  },
  {
    "tema": "Reactivo de innovación (order): Fases secuenciales de un compilador",
    "area": "base",
    "concepto": "El front-end comprende léxico, sintáctico y semántico; el middle-end genera/optimiza representación intermedia y el back-end produce el código de la arquitectura destino.",
    "regla": "Flujo canónico: Léxico (tokens) -> Sintáctico (árbol) -> Semántico (tipos) -> Intermedio -> Optimización/Objeto.",
    "pasos": "Recuerda el orden natural de comprensión: primero palabras (tokens), luego gramática (sintaxis), luego significado (semántica) y finalmente traducción.",
    "reactivo_ejemplo": {
      "tipo": "order",
      "q": "Ordene secuencialmente las fases por las que pasa un programa fuente dentro de un compilador tradicional hasta generar código objeto.",
      "opts": [
        "Análisis léxico (escaneo de caracteres en tokens)",
        "Análisis sintáctico (construcción del árbol de derivación / AST)",
        "Análisis semántico (comprobación de tipos y ámbitos)",
        "Generación de código intermedio (ej. código de tres direcciones)",
        "Optimización y generación de código objeto"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": [
        0,
        1,
        2,
        3,
        4
      ],
      "huecos": null,
      "why": "Un compilador procesa el código fuente en pipeline: léxico -> sintáctico -> semántico -> código intermedio -> optimización y generación de código máquina."
    }
  },
  {
    "tema": "Reactivo de innovación (choice): Paginación y TLB en memoria virtual",
    "area": "base",
    "concepto": "La memoria virtual divide procesos en páginas de tamaño fijo y las mapea a marcos físicos arbitrarios usando tablas de páginas aceleradas por la TLB.",
    "regla": "Paginación = sin fragmentación externa, marcos no contiguos. TLB = caché de traducciones. Page fault = página en disco.",
    "pasos": "Descarta fragmentación externa, contigüidad obligatoria y eliminación de la tabla de páginas.",
    "reactivo_ejemplo": {
      "tipo": "choice2",
      "q": "Respecto a la gestión de memoria virtual mediante paginación con TLB (Translation Lookaside Buffer), seleccione las DOS afirmaciones correctas.",
      "opts": [
        "La TLB es una caché rápida que almacena traducciones recientes de número de página virtual a marco físico",
        "Un fallo de página ocurre cuando la página solicitada no reside en RAM y debe traerse desde almacenamiento secundario",
        "La paginación sufre de fragmentación externa severa entre marcos de memoria física",
        "Todos los marcos de página de un proceso deben asignarse en direcciones físicas contiguas",
        "La TLB reemplaza completamente la necesidad de tener una tabla de páginas en memoria principal"
      ],
      "a": 0,
      "correctas": [
        0,
        1
      ],
      "orden_correcto": null,
      "huecos": null,
      "why": "La TLB acelera la traducción virtual->física guardando entradas frecuentes y un page fault trae la página desde disco. La paginación elimina la fragmentación externa (solo puede tener fragmentación interna en la última página) y no requiere marcos contiguos."
    }
  },
  {
    "tema": "Reactivo de innovación (inline choice): Jerarquía de Chomsky y autómatas",
    "area": "base",
    "concepto": "Cada nivel de la Jerarquía de Chomsky corresponde a un modelo abstracto de cómputo con mayor capacidad de memoria.",
    "regla": "Tipo 3 = AF (sin memoria extra) | Tipo 2 = PDA (con pila) | Tipo 1 = LBA | Tipo 0 = Máquina de Turing (cinta infinita).",
    "pasos": "Asocia regulares con AF (léxico) y libres de contexto con PDA (sintáctico, permite anidar paréntesis).",
    "reactivo_ejemplo": {
      "tipo": "inline_choice",
      "q": "Según la Jerarquía de Chomsky, los lenguajes regulares (Tipo 3) son reconocidos por un {{0}}, mientras que los lenguajes libres de contexto (Tipo 2), base de la sintaxis de los lenguajes de programación, requieren un {{1}}.",
      "opts": [
        "Autómata Finito (AFD/AFN) y Autómata de Pila (PDA)"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": [
        {
          "opts": [
            "Autómata Finito (AFD/AFN)",
            "Autómata de Pila (PDA)",
            "Máquina de Turing",
            "Autómata Linealmente Acotado"
          ],
          "a": 0
        },
        {
          "opts": [
            "Autómata Finito (AFD/AFN)",
            "Autómata de Pila (PDA)",
            "Compuerta combinacional",
            "Registro de desplazamiento"
          ],
          "a": 1
        }
      ],
      "why": "Tipo 3 (regulares) <-> Autómata Finito; Tipo 2 (libres de contexto) <-> Autómata de Pila; Tipo 1 <-> Autómata Linealmente Acotado; Tipo 0 <-> Máquina de Turing."
    }
  },
  {
    "tema": "Reactivo de innovación (order): Ciclo de instrucción en procesador segmentado",
    "area": "base",
    "concepto": "El pipelining divide el ciclo de instrucción en etapas independientes para ejecutar varias instrucciones solapadas y aumentar el rendimiento (throughput).",
    "regla": "Mnemotecnia clásica de arquitectura: IF -> ID -> EX -> MEM -> WB.",
    "pasos": "Primero se trae la instrucción, se decodifica, se opera en ALU, se accede a RAM si aplica y al final se escribe en el registro.",
    "reactivo_ejemplo": {
      "tipo": "order",
      "q": "Ordene secuencialmente las etapas clásicas del ciclo de instrucción en un procesador RISC segmentado (pipeline de 5 etapas).",
      "opts": [
        "Búsqueda de instrucción (IF - Fetch desde memoria usando el PC)",
        "Decodificación de instrucción y lectura de registros (ID - Decode)",
        "Ejecución en la ALU o cálculo de dirección efectiva (EX - Execute)",
        "Acceso a memoria de datos para carga o almacenamiento (MEM)",
        "Escritura del resultado de vuelta al banco de registros (WB - Write-Back)"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": [
        0,
        1,
        2,
        3,
        4
      ],
      "huecos": null,
      "why": "El pipeline clásico RISC sigue exactamente el orden IF -> ID -> EX -> MEM -> WB."
    }
  },
  {
    "tema": "Reactivo de innovación (choice): Hilos (Threads) vs Procesos",
    "area": "base",
    "concepto": "Un hilo es la unidad básica de utilización de CPU dentro de un proceso: comparte memoria con sus hermanos, pero mantiene su propio flujo de ejecución.",
    "regla": "Compartido por hilos: código, heap, archivos abiertos. Privado por hilo: stack, registros y PC.",
    "pasos": "Elige espacio de direcciones compartido y cambio de contexto ligero; descarta pila compartida y ausencia de sincronización.",
    "reactivo_ejemplo": {
      "tipo": "choice2",
      "q": "Un servidor concurrente evalúa usar múltiples hilos dentro de un mismo proceso en lugar de múltiples procesos independientes. Seleccione las DOS características verdaderas sobre los hilos del mismo proceso.",
      "opts": [
        "Comparten el mismo espacio de direcciones (código, datos globales y heap)",
        "El cambio de contexto entre hilos suele ser más ligero que entre procesos independientes",
        "Cada hilo tiene su propia tabla de páginas completamente aislada por hardware",
        "Un hilo nunca necesita sincronización al escribir en variables globales",
        "Todos los hilos comparten exactamente la misma pila de ejecución (stack) y registros del CPU"
      ],
      "a": 0,
      "correctas": [
        0,
        1
      ],
      "orden_correcto": null,
      "huecos": null,
      "why": "Los hilos de un proceso comparten código, datos y heap (lo que hace más rápido el cambio de contexto porque no se cambia el espacio de direcciones), pero cada hilo conserva su propia pila (stack), contador de programa y registros."
    }
  },
  {
    "tema": "Multirreactivo (Software de base): Tiempo de espera en planificación SJF",
    "area": "base",
    "concepto": "En SJF no apropiativo, el proceso que inicia en CPU no es desalojado hasta terminar su ráfaga; al quedar libre la CPU se elige el proceso disponible más corto.",
    "regla": "Tiempo de espera = tiempo de inicio − tiempo de llegada. No desalojes a P1 si el algoritmo es NO apropiativo.",
    "pasos": "P1: [0..6] espera 0. En t=6 elige el más corto (P2): [6..8] espera 6−1=5. Luego P3: [8..12] espera 8−2=6. Promedio: 11/3 = 3.67 ms.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Si el sistema utiliza planificación SJF (Shortest Job First) NO apropiativa, ¿cuál es el tiempo promedio de espera de los tres procesos?",
      "opts": [
        "3.0 ms",
        "3.67 ms",
        "4.33 ms"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "En t=0 solo está P1, que corre de 0 a 6 (espera=0). En t=6 ya llegaron P2 (ráfaga 2) y P3 (ráfaga 4); SJF elige P2 de 6 a 8 (espera=6−1=5) y luego P3 de 8 a 12 (espera=8−2=6). Promedio = (0 + 5 + 6) / 3 = 11 / 3 = 3.67 ms."
    }
  },
  {
    "tema": "Multirreactivo (Software de base): Orden de finalización con Round Robin",
    "area": "base",
    "concepto": "Round Robin asigna turnos circulares de longitud fija (quantum) usando una cola FIFO de procesos listos.",
    "regla": "Traza la cola FIFO por intervalos del quantum: al terminar su turno, un proceso incompleto pasa al final de la cola.",
    "pasos": "t=0..2 ejecuta P1 (resta 4); t=2..4 ejecuta P2 (ráfaga 2 -> termina en t=4 antes que P3 y P1).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Si el mismo sistema cambia a planificación Round Robin con un cuanto (quantum) de 2 ms, ¿qué proceso termina primero su ejecución?",
      "opts": [
        "P1",
        "P2",
        "P3"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "P1 corre [0..2] (le quedan 4 ms). Mientras corría P1 llegaron P2 (t=1) y P3 (t=2). En t=2 entra P2 y corre [2..4], completando sus 2 ms totales y terminando primero."
    }
  },
  {
    "tema": "Modelo Entidad-Relación: Entidad Débil",
    "area": "aplicacion",
    "concepto": "Una entidad débil no tiene sentido por sí sola. Por ejemplo, \"Dependientes/Hijos\" de un \"Empleado\": si despiden al empleado, sus dependientes desaparecen del sistema, y para identificar al dependiente necesitas la clave del empleado.",
    "regla": "Entidad débil: depende de existencia y de identificación de una entidad fuerte. Se representa con rectángulo doble.",
    "pasos": "Busca: \"no puede existir sin la entidad fuerte y necesita su clave para identificarse\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En el modelo entidad-relación, una entidad débil se caracteriza porque:",
      "opts": [
        "No puede existir sin la entidad de la que depende y hereda su clave",
        "No tiene atributos propios",
        "Solo puede tener relaciones de uno a uno"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Su identificación depende de la entidad fuerte mediante una relación identificadora."
    }
  },
  {
    "tema": "Normalización de bases de datos: Tercera Forma Normal (3FN)",
    "area": "aplicacion",
    "concepto": "Una dependencia transitiva ocurre cuando un campo no clave determina a otro campo no clave (ej. en Empleados: CódigoDepartamento -> NombreDepartamento). Para llegar a 3FN, esa relación se saca a una tabla aparte.",
    "regla": "1FN: atributos atómicos (sin listas). 2FN: sin dependencias parciales de la clave compuesta. 3FN: sin dependencias transitivas.",
    "pasos": "Asocia directamente: 3FN = eliminar dependencias transitivas.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "La tercera forma normal (3FN) exige eliminar:",
      "opts": [
        "Los atributos multivaluados",
        "Las dependencias parciales de la clave",
        "Las dependencias transitivas entre atributos no clave"
      ],
      "a": 2,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La 2FN elimina dependencias parciales; la 3FN elimina las transitivas."
    }
  },
  {
    "tema": "Lenguaje SQL: Recuperación de datos",
    "area": "aplicacion",
    "concepto": "SQL divide sus comandos en DDL (definición: CREATE, ALTER) y DML (manipulación de datos). SELECT es la sentencia para consultar y proyectar datos guardados.",
    "regla": "SELECT = leer/recuperar. INSERT = agregar nuevo. UPDATE = modificar existente. DELETE = borrar.",
    "pasos": "Recuperar/consultar datos = SELECT.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Qué instrucción de SQL se utiliza para recuperar registros de una tabla?",
      "opts": [
        "SELECT",
        "UPDATE",
        "DELETE"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "SELECT consulta; UPDATE modifica y DELETE elimina registros."
    }
  },
  {
    "tema": "Propiedades ACID: Atomicidad",
    "area": "aplicacion",
    "concepto": "Imagina una transferencia bancaria: 1) restar $500 de tu cuenta, 2) sumar $500 a la cuenta de tu amigo. Si el sistema falla en el paso 2, la atomicidad hace rollback total: o se hacen ambos pasos o ninguno.",
    "regla": "ACID: A = Atomicidad (todo o nada). C = Consistencia (respeta reglas de integridad). I = Aislamiento (no interferencia). D = Durabilidad (persiste tras caídas).",
    "pasos": "Atomicidad = principio del \"todo o nada\" (commit o rollback total).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En las propiedades ACID, la atomicidad garantiza que una transacción:",
      "opts": [
        "Se aplica por completo o no se aplica en absoluto",
        "Se ejecuta en el menor tiempo posible",
        "Solo puede leer datos confirmados"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Atomicidad significa todo o nada; el aislamiento se refiere a la visibilidad entre transacciones."
    }
  },
  {
    "tema": "Bases de datos: Disparadores (Triggers)",
    "area": "aplicacion",
    "concepto": "Un trigger es una trampa automática programada en la base de datos: \"cada vez que alguien inserte una venta, descuenta automáticamente el inventario\". Nadie tiene que llamarlo; el motor lo dispara solo.",
    "regla": "Trigger = código que se ejecuta de forma automática ante eventos INSERT, UPDATE o DELETE en una tabla.",
    "pasos": "Palabras clave: \"ejecución automática\", \"evento de modificación\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Un disparador (trigger) en una base de datos es:",
      "opts": [
        "Un procedimiento que se ejecuta automáticamente al ocurrir un evento sobre una tabla",
        "Una vista materializada que se actualiza cada hora",
        "Un índice que acelera las búsquedas por rango"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Los triggers se disparan ante INSERT, UPDATE o DELETE y ejecutan lógica definida por el usuario."
    }
  },
  {
    "tema": "Bases de datos: Procedimientos almacenados",
    "area": "aplicacion",
    "concepto": "Un procedimiento almacenado (Stored Procedure) es una rutina de código SQL compilada y guardada directamente dentro del motor de base de datos. En vez de mandar 20 consultas complejas por la red, mandas una sola llamada.",
    "regla": "Ventajas: reducción del tráfico de red, ejecución precompilada más rápida y centralización de la seguridad.",
    "pasos": "La lógica reside y corre en el servidor de base de datos, evitando ida y vuelta innecesaria de datos.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Una ventaja de los procedimientos almacenados es que:",
      "opts": [
        "Se ejecutan en el servidor y reducen el tráfico hacia el cliente",
        "Sustituyen por completo a los respaldos de la base",
        "Evitan la necesidad de normalizar el esquema"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Al residir en el servidor, la lógica viaja una sola vez y no se envía en cada ejecución."
    }
  },
  {
    "tema": "Almacenes de datos: Data Warehouse vs BD Transaccional",
    "area": "aplicacion",
    "concepto": "Una base OLTP (transaccional) atiende la caja del supermercado cobrando rápido productos. Un Data Warehouse (OLAP) junta las ventas de los últimos 10 años de todas las sucursales para que los directores decidan qué promociones lanzar.",
    "regla": "OLTP (transaccional) = operaciones del día a día, alta concurrencia de escrituras. OLAP / Data Warehouse = análisis histórico, toma de decisiones, lectura masiva.",
    "pasos": "Data Warehouse = datos históricos consolidados para inteligencia de negocios y toma de decisiones.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Un data warehouse se distingue de una base transaccional porque está orientado a:",
      "opts": [
        "El análisis histórico y la toma de decisiones",
        "El registro de operaciones diarias en tiempo real",
        "La validación de integridad referencial"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El almacén de datos integra y conserva historia para consultas analíticas, no para transacciones."
    }
  },
  {
    "tema": "Modelado de software: Diagramas de Casos de Uso en UML",
    "area": "aplicacion",
    "concepto": "Un caso de uso dibuja al usuario (actor en forma de muñeco de palitos) y las acciones que puede realizar en el sistema (óvalos, ej. \"Consultar saldo\", \"Transferir dinero\"). No le importa el código ni la base de datos.",
    "regla": "Diagrama de Casos de Uso = captura requisitos funcionales y fronteras del sistema desde el punto de vista del usuario/actor.",
    "pasos": "¿Qué hace el sistema y quién interactúa con él? = Caso de uso.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En UML, los diagramas de casos de uso sirven principalmente para:",
      "opts": [
        "Modelar los requisitos funcionales desde la perspectiva de los actores",
        "Detallar la estructura de las tablas de la base",
        "Medir el rendimiento del sistema en producción"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Muestran qué hace el sistema y quién lo usa, sin entrar en la implementación."
    }
  },
  {
    "tema": "Programación Orientada a Objetos: Polimorfismo",
    "area": "aplicacion",
    "concepto": "Si envías la orden \"hablar()\" a un Perro, ladra; si se la envías a un Gato, maúlla. Es la misma llamada al método, pero cada clase derivada responde con su propio comportamiento.",
    "regla": "Polimorfismo (\"muchas formas\"): un mismo método se comporta de manera distinta según el tipo concreto del objeto que lo ejecuta.",
    "pasos": "Mismo mensaje, diferente comportamiento = Polimorfismo.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "La capacidad de que un mismo mensaje produzca comportamientos distintos según el objeto que lo recibe se denomina:",
      "opts": [
        "Herencia",
        "Polimorfismo",
        "Encapsulamiento"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El polimorfismo permite tratar objetos distintos de forma uniforme con respuestas propias."
    }
  },
  {
    "tema": "Paradigmas de programación: Paradigma Funcional",
    "area": "aplicacion",
    "concepto": "En programación funcional, las funciones son como las de matemáticas: f(x) siempre devuelve el mismo resultado para el mismo x y no altera variables externas (no tiene efectos secundarios ni estado mutable).",
    "regla": "Pilares de la programación funcional: funciones puras, inmutabilidad de datos y funciones de orden superior (reciben o devuelven funciones).",
    "pasos": "Busca: \"funciones puras\", \"inmutabilidad\", \"ausencia de efectos secundarios\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Una característica central del paradigma funcional es:",
      "opts": [
        "El uso de funciones puras sin efectos secundarios",
        "La modificación del estado global en cada paso",
        "La jerarquía de clases como unidad de diseño"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La programación funcional privilegia funciones sin estado mutable y composición de funciones."
    }
  },
  {
    "tema": "Seguridad de la información: Cifrado Simétrico",
    "area": "aplicacion",
    "concepto": "El cifrado simétrico es como un candado con una sola llave física: la misma llave que usas para cerrar el candado (cifrar) es la que se necesita para abrirlo (descifrar).",
    "regla": "Simétrico (AES, DES) = 1 llave secreta compartida (muy rápido). Asimétrico (RSA, ECC) = par de llaves (llave pública para cifrar, llave privada para descifrar).",
    "pasos": "Misma llave para ambas operaciones = Simétrico.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El cifrado que utiliza una misma llave para cifrar y descifrar se llama:",
      "opts": [
        "Simétrico",
        "Asimétrico",
        "De un solo sentido"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Simétrico comparte una llave secreta; el asimétrico usa un par de llaves pública y privada."
    }
  },
  {
    "tema": "Pruebas de software: Pruebas unitarias",
    "area": "aplicacion",
    "concepto": "Una prueba unitaria prueba una sola tuerca o tornillo de la máquina en aislamiento total (ej. una sola función que calcula impuestos). Si falla, sabes exactamente en qué línea de código está el error.",
    "regla": "Pirámide de pruebas: 1) Pruebas unitarias (componentes aislados), 2) Pruebas de integración (interacción entre módulos), 3) Pruebas de sistema / aceptación (end-to-end con el usuario).",
    "pasos": "\"Componente o unidad más pequeña en aislamiento\" = Prueba Unitaria.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Una prueba unitaria verifica:",
      "opts": [
        "El comportamiento de un componente aislado del sistema",
        "La aceptación del sistema por parte del usuario final",
        "La integración de todos los módulos entre sí"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La prueba unitaria aísla la unidad más pequeña verificable, normalmente una función o clase."
    }
  },
  {
    "tema": "Normalización de bases de datos: Primera Forma Normal (1FN)",
    "area": "aplicacion",
    "concepto": "La Primera Forma Normal prohíbe meter listas o arreglos dentro de una celda. Si un cliente tiene 3 teléfonos, no puedes poner \"555-1, 555-2\" en el mismo campo; cada celda debe tener un único valor indivisible (atómico).",
    "regla": "1FN = Atomicidad estricta de atributos + no grupos repetitivos.",
    "pasos": "Valores atómicos = 1FN.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Para que una tabla relacional cumpla con la Primera Forma Normal (1FN), se exige que:",
      "opts": [
        "Todos los atributos contengan valores atómicos e indivisibles, sin grupos repetitivos ni arreglos",
        "Cada columna no clave dependa funcionalmente de toda la clave primaria",
        "Se hayan eliminado todas las dependencias transitivas entre columnas"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "1FN prohíbe celdas que almacenen listas de valores (ej. varios teléfonos en un solo campo) o columnas repetidas (tel1, tel2)."
    }
  },
  {
    "tema": "Normalización de bases de datos: Segunda Forma Normal (2FN)",
    "area": "aplicacion",
    "concepto": "En una matrícula con clave (estudiante, curso), el nombre del estudiante depende solo de estudiante. Esa dependencia parcial infringe la 2FN.",
    "regla": "Para cada clave candidata compuesta, comprueba si un subconjunto propio determina un atributo no primo.",
    "pasos": "Eliminar dependencias parciales de la clave = 2FN.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Una tabla en 1FN pasa a Segunda Forma Normal (2FN) cuando se elimina:",
      "opts": [
        "Las dependencias parciales de atributos no primos respecto de cualquier clave candidata",
        "Las columnas con valores nulos en más de la mitad de las filas",
        "Las claves foráneas que apuntan a otras tablas"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Un atributo no primo no pertenece a ninguna clave candidata. La 2FN exige que dependa de cada clave candidata completa."
    }
  },
  {
    "tema": "Normalización avanzada: Forma Normal de Boyce-Codd (BCNF)",
    "area": "aplicacion",
    "concepto": "BCNF es una versión más rigurosa de la 3FN. Dice: \"si una columna o grupo de columnas X decide el valor de Y (sin ser trivial), entonces X tiene que ser obligatoriamente una superclave (capaz de identificar de forma única toda la fila)\".",
    "regla": "Regla de oro BCNF: En toda dependencia funcional no trivial X -> Y, el determinante X DEBE ser superclave.",
    "pasos": "Si preguntan qué exige BCNF: \"todo determinante X debe ser superclave\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "La Forma Normal de Boyce-Codd (BCNF) impone una regla más estricta que la 3FN exigiendo que:",
      "opts": [
        "Para toda dependencia funcional no trivial X -> Y, X debe ser una superclave",
        "No existan claves primarias compuestas por más de un atributo",
        "Todas las tablas tengan como máximo tres relaciones foráneas"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "BCNF elimina anomalías remanentes de la 3FN asegurando que en toda dependencia funcional no trivial (X -> Y), el determinante X sea una superclave."
    }
  },
  {
    "tema": "Álgebra relacional: Proyección (π) vs Selección (σ)",
    "area": "aplicacion",
    "concepto": "Imagina una tabla de Excel: la Selección (σ) corta rebanadas horizontales (filas que cumplen una condición, como WHERE edad > 18). La Proyección (π) corta rebanadas verticales (solo las columnas que te interesan, como nombre y correo).",
    "regla": "Proyección (π) = Columnas (vertical). Selección (σ) = Filas (horizontal).",
    "pasos": "Elegir columnas = Proyección (π).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En álgebra relacional, el operador Proyección (π) se utiliza para:",
      "opts": [
        "Elegir un subconjunto de columnas (atributos) y eliminar tuplas duplicadas resultantes",
        "Filtrar las filas que satisfacen una condición booleana específica",
        "Combinar todas las filas de dos tablas mediante su producto cartesiano"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Proyección (π) es un filtro vertical de columnas; Selección (σ) es un filtro horizontal de filas."
    }
  },
  {
    "tema": "SQL: INNER JOIN vs LEFT JOIN",
    "area": "aplicacion",
    "concepto": "En un INNER JOIN solo salen los clientes que tienen pedidos (intersección). En un LEFT JOIN salen ABSOLUTAMENTE TODOS los clientes de la izquierda, y si alguno nunca ha comprado, sus campos de pedido salen con NULL.",
    "regla": "LEFT JOIN = Todas las filas de la tabla izquierda aseguradas + coincidencias de la derecha (NULL si no hay).",
    "pasos": "Si necesitas una lista con TODOS los registros de la primera tabla aunque no tengan datos relacionados: LEFT JOIN.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál es el resultado de ejecutar una consulta con LEFT JOIN entre las tablas Clientes y Pedidos?",
      "opts": [
        "Devuelve todos los clientes, mostrando sus pedidos si existen o valores NULL si el cliente no tiene pedidos",
        "Devuelve únicamente los clientes que tienen al menos un pedido registrado",
        "Devuelve todos los pedidos descartando los clientes que no han comprado"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "LEFT JOIN conserva todas las filas de la tabla izquierda y rellena con NULL las columnas de la tabla derecha cuando no hay coincidencia."
    }
  },
  {
    "tema": "SQL: Cláusula HAVING vs WHERE",
    "area": "aplicacion",
    "concepto": "WHERE filtra fila por fila antes de armar grupos (ej. \"solo ventas de 2026\"). Luego GROUP BY agrupa esas ventas por vendedor. Finalmente HAVING filtra sobre los totales agrupados (ej. \"solo vendedores cuyo SUM(total) > 10,000\").",
    "regla": "WHERE = condición sobre filas individuales (no admite agregaciones como COUNT o SUM). HAVING = condición sobre grupos tras GROUP BY.",
    "pasos": "Filtrar resultados de funciones agregadas (COUNT, SUM, AVG) = HAVING.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En una consulta SQL que utiliza agregaciones, la cláusula HAVING se diferencia de WHERE en que:",
      "opts": [
        "HAVING filtra grupos de filas generados por GROUP BY basándose en funciones agregadas",
        "WHERE solo puede aplicarse sobre columnas que contengan texto",
        "HAVING se ejecuta antes de que se lean las filas de la tabla"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "WHERE filtra filas individuales antes de agrupar; HAVING filtra los grupos resultantes (ej. HAVING COUNT(*) > 5)."
    }
  },
  {
    "tema": "Optimización de bases de datos: Índices B-Tree vs Hash",
    "area": "aplicacion",
    "concepto": "Un índice Hash es súper rápido O(1) para buscar id = 45, pero es inútil para buscar precios entre $100 y $500. Los índices B-Tree en motores SQL (implementados como árboles B+) mantienen las claves ordenadas en hojas enlazadas, resolviendo búsquedas en O(log n) y rangos en O(log n + k).",
    "regla": "B-Tree / B+-Tree = búsquedas exactas en O(log n) y por rangos (<, >, BETWEEN) en O(log n + k). Hash = solo igualdad (=) en O(1).",
    "pasos": "La versatilidad para soportar rangos hace que B-Tree sea el índice por defecto en motores SQL.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En un motor de base de datos relacional, ¿por qué los índices de tipo B-Tree son más utilizados que los índices Hash?",
      "opts": [
        "Porque soportan eficientemente consultas por rangos (ej. BETWEEN, >, <) y ordenamiento, además de búsquedas por igualdad",
        "Porque consumen cero espacio en disco y no requieren mantenimiento al insertar",
        "Porque permiten almacenar datos no relacionales sin definir tipos de datos"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Los índices B-Tree (implementados habitualmente como árboles B+) mantienen las claves ordenadas en sus hojas enlazadas; los índices Hash solo admiten comparaciones de igualdad exacta (=)."
    }
  },
  {
    "tema": "Transacciones: Niveles de aislamiento ACID y Lectura Fantasma",
    "area": "aplicacion",
    "concepto": "Una lectura fantasma ocurre cuando ejecutas dos veces \"contar usuarios de México\" y en la segunda salen 11 en vez de 10 porque otra transacción insertó un nuevo registro en medio.",
    "regla": "Niveles de aislamiento: Read Uncommitted -> Read Committed (evita lecturas sucias) -> Repeatable Read (evita lecturas no repetibles) -> Serializable (evita lecturas fantasma).",
    "pasos": "Distingue la garantía del estándar de la técnica que emplea el motor para proporcionarla.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Qué nivel de aislamiento del estándar SQL garantiza que una transacción no observe lecturas fantasma?",
      "opts": [
        "Serializable",
        "Read Committed",
        "Read Uncommitted"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "En una ejecución serializable, repetir una consulta dentro de la transacción no revela filas nuevas debidas a operaciones concurrentes. El motor puede usar bloqueo o detectar conflictos entre versiones."
    }
  },
  {
    "tema": "Bases de datos NoSQL: Clasificación y casos de uso",
    "area": "aplicacion",
    "concepto": "NoSQL tiene 4 familias: 1) Clave-Valor (Redis: caché en RAM ultrarrápida), 2) Documental (MongoDB: JSON flexibles), 3) Grafos (Neo4j: redes sociales y relaciones complejas), 4) Columnar (Cassandra: Big Data masivo).",
    "regla": "Sesiones de usuario y caché volátil de alto rendimiento = Clave-Valor en memoria (Redis).",
    "pasos": "Asocia: \"sesiones en memoria a máxima velocidad\" = Redis / Clave-Valor.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Qué base de datos NoSQL es la más adecuada para almacenar sesiones de usuario de alta velocidad en memoria?",
      "opts": [
        "Redis (base de datos Clave-Valor en memoria)",
        "Neo4j (base de datos basada en Grafos)",
        "MongoDB (base de datos orientada a Documentos persistentes)"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Redis mantiene los pares clave-valor en memoria RAM ofreciendo tiempos de respuesta en submilisegundos."
    }
  },
  {
    "tema": "Data Warehouse: Esquema en Estrella vs Copo de Nieve",
    "area": "aplicacion",
    "concepto": "En el Esquema en Estrella hay una tabla de hechos central (ventas) rodeada de dimensiones simples (tiempo, cliente, tienda) desnormalizadas (con datos repetidos pero consultas súper rápidas). El Copo de Nieve normaliza esas dimensiones complicando las uniones.",
    "regla": "Estrella = dimensiones DESNORMALIZADAS (menos JOINs, más veloz). Copo de nieve = dimensiones NORMALIZADAS (ahorra espacio pero más JOINs).",
    "pasos": "Estrella = Desnormalizado y optimizado para lecturas rápidas.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En el diseño de un Data Warehouse, el Esquema en Estrella se diferencia del Esquema en Copo de Nieve porque:",
      "opts": [
        "Sus tablas de dimensiones están completamente desnormalizadas, reduciendo la cantidad de JOINs en las consultas analíticas",
        "Normaliza las dimensiones en subdimensiones para ahorrar almacenamiento en disco",
        "No utiliza una tabla central de hechos para registrar métricas numéricas"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El esquema en estrella prioriza el rendimiento analítico y la simplicidad de consulta sobre la normalización."
    }
  },
  {
    "tema": "Metodologías de desarrollo: Cascada vs Ágiles",
    "area": "aplicacion",
    "concepto": "En Cascada avanzas en fila india: Requisitos -> Diseño -> Código -> Pruebas -> Despliegue. Si en las pruebas descubres que el cliente quería otra cosa, rehacer todo cuesta una fortuna. Las metodologías ágiles entregan valor cada 2 semanas y se adaptan al cambio.",
    "regla": "Cascada = lineal, predictivo, rígido, entrega tardía. Ágiles (Scrum) = iterativo, incremental, adaptable, entregas continuas.",
    "pasos": "Defecto clásico de Cascada: poca tolerancia al cambio y entrega tardía del producto funcional.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Una limitación crítica del modelo de desarrollo en Cascada tradicional frente a Scrum es que:",
      "opts": [
        "No entrega software funcional hasta etapas muy tardías y es muy rígido ante cambios en los requisitos",
        "No permite documentar la arquitectura del sistema durante el diseño",
        "Requiere reuniones diarias obligatorias de quince minutos"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El modelo en cascada es secuencial; si los requisitos cambiaron durante los meses de desarrollo, el producto final resulta obsoleto."
    }
  },
  {
    "tema": "Marco Scrum: Roles y responsabilidades",
    "area": "aplicacion",
    "concepto": "El Product Owner (PO) es el dueño de la visión: habla con los clientes, decide qué funciones aportan más dinero o valor y ordena el Product Backlog. No da órdenes de programación; dice \"QUÉ\" hacer, no \"CÓMO\".",
    "regla": "Product Owner = maximizar valor del producto y priorizar el Product Backlog. Scrum Master = facilitar el marco y remover impedimentos. Developers = construir el incremento con calidad.",
    "pasos": "Priorizar el Backlog y representar el negocio = Product Owner.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En un equipo Scrum, la responsabilidad principal del Product Owner es:",
      "opts": [
        "Maximizar el valor del producto y gestionar las prioridades del Product Backlog",
        "Asignar las tareas diarias a los desarrolladores y medir sus horas",
        "Resolver conflictos técnicos de bajo nivel y administrar la base de datos"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El Product Owner responde por el valor del producto y el orden del Product Backlog. Puede delegar trabajo de gestión y conserva la responsabilidad por el resultado."
    }
  },
  {
    "tema": "Modelado UML: Relación de Agregación vs Composición",
    "area": "aplicacion",
    "concepto": "Composición (rombo relleno negro) = pertenencia vital fuerte: un \"Coche\" y su \"Carrocería\": si destruyes el coche, la carrocería como coche desaparece. Agregación (rombo hueco blanco) = pertenencia débil: una \"Empresa\" y sus \"Empleados\": si la empresa quiebra, los empleados siguen vivos.",
    "regla": "Composición (rombo negro) = ciclo de vida dependiente y exclusivo. Agregación (rombo blanco) = ciclo de vida independiente.",
    "pasos": "Si la muerte del padre destruye a los hijos = Composición.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En un diagrama de clases UML, la relación de Composición (rombo negro) se distingue de la Agregación (rombo blanco) porque:",
      "opts": [
        "La parte tiene un ciclo de vida dependiente del todo: si el contenedor se destruye, las partes también se destruyen",
        "Las partes pueden sobrevivir de forma independiente si el objeto contenedor desaparece",
        "Representa una relación de herencia pura entre una clase base y su derivada"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Composición es pertenencia fuerte (ej. Casa y Habitaciones); Agregación es pertenencia débil (ej. Universidad y Profesores)."
    }
  },
  {
    "tema": "Modelado UML: Diagramas de Secuencia",
    "area": "aplicacion",
    "concepto": "El diagrama de secuencia muestra cómo dialogan los objetos paso a paso a lo largo del tiempo. Arriba están los objetos con líneas de vida punteadas verticales, y se mandan mensajes con flechas horizontales que se leen de arriba a abajo.",
    "regla": "Diagrama de Secuencia = interacción dinámica, mensajes entre objetos y orden temporal cronológico.",
    "pasos": "Mensajes en el tiempo = Diagrama de Secuencia. Estados y transiciones = Diagrama de Estados.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Un Diagrama de Secuencia en UML se utiliza principalmente para:",
      "opts": [
        "Modelar la interacción temporal y el intercambio cronológico de mensajes entre objetos",
        "Describir los estados por los que atraviesa un objeto durante su ciclo de vida",
        "Mostrar la distribución física de nodos de hardware y servidores en una red"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Muestra líneas de vida verticales y flechas de mensajes horizontales ordenados de arriba hacia abajo en el tiempo."
    }
  },
  {
    "tema": "Patrones de diseño GoF: Patrón Singleton",
    "area": "aplicacion",
    "concepto": "Imagina un registro civil o una conexión a la base de datos: no quieres que cada parte del código cree una conexión nueva desordenada; quieres una sola instancia central compartida para todos.",
    "regla": "Singleton: constructor privado + método estático getInstance() + única instancia global en memoria.",
    "pasos": "Una sola instancia en toda la aplicación = Singleton.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El patrón de diseño creacional Singleton tiene como propósito fundamental:",
      "opts": [
        "Garantizar que una clase tenga una única instancia y proveer un punto de acceso global a ella",
        "Crear familias de objetos relacionados sin especificar sus clases concretas",
        "Añadir responsabilidades a un objeto de forma dinámica sin modificar su clase base"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Se usa comúnmente en gestores de conexiones a bases de datos o configuraciones globales compartidas."
    }
  },
  {
    "tema": "Patrones de diseño GoF: Patrón Observer",
    "area": "aplicacion",
    "concepto": "Como un canal de YouTube: el canal es el \"Sujeto\" y los usuarios son los \"Observadores\". Cuando el canal sube un video nuevo (cambio de estado), automáticamente manda una notificación a todos los suscriptores.",
    "regla": "Observer = desacoplamiento evento-suscriptor (1 a muchos). Cuando el sujeto cambia, todos los observadores registrados se enteran y actualizan.",
    "pasos": "Notificación automática de 1 a muchos = Observer.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El patrón de diseño Observer (Observador) se utiliza para:",
      "opts": [
        "Definir una dependencia uno-a-muchos donde el cambio de estado de un sujeto notifica automáticamente a sus observadores",
        "Separar la construcción de un objeto complejo de su representación final",
        "Convertir la interfaz de una clase en otra interfaz que el cliente espera"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Es el fundamento del modelo Publish/Subscribe y de las interfaces de usuario dirigidas por eventos."
    }
  },
  {
    "tema": "Principios SOLID: Principio de Responsabilidad Única (SRP)",
    "area": "aplicacion",
    "concepto": "Una clase no debe ser una navaja suiza que cocine, lave y maneje. Si una clase procesa facturas y también genera el PDF y también envía el correo, tiene 3 motivos para cambiar. Cada responsabilidad debe ser una clase separada.",
    "regla": "SRP: \"Una clase debe tener una y solo una razón para cambiar\". Facilita el mantenimiento y los tests unitarios.",
    "pasos": "Una sola razón para cambiar = Responsabilidad Única (SRP).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El Principio de Responsabilidad Única (Single Responsibility Principle) establece que:",
      "opts": [
        "Una clase debe tener una sola razón para cambiar, ocupándose de una única responsabilidad",
        "Un método no debe aceptar más de un parámetro en su firma de llamada",
        "Todo el código de la capa de datos debe residir en una sola función central"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Evita clases monolíticas \"dios\" que mezclan lógica de negocio, acceso a datos y presentación gráfica."
    }
  },
  {
    "tema": "Programación Orientada a Objetos: Modificadores de acceso",
    "area": "aplicacion",
    "concepto": "Modificadores de visibilidad: 1) private: secreto familiar íntimo, solo la propia clase lo ve. 2) protected: secreto de familia, lo ve la clase y sus hijos/herederos. 3) public: público en la calle, cualquiera lo puede ver y modificar.",
    "regla": "private = solo la clase. protected = la clase y sus subclases. public = todo el mundo.",
    "pasos": "Acceso para la clase y sus clases hijas = protected.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En lenguajes orientados a objetos, un atributo declarado como protected es accesible por:",
      "opts": [
        "La propia clase que lo define y todas sus clases derivadas (subclases heredadas)",
        "Únicamente el código que reside dentro de la misma función creadora",
        "Cualquier clase externa de cualquier paquete sin restricciones"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Permite la reutilización en la jerarquía de herencia manteniendo el encapsulamiento frente al exterior público."
    }
  },
  {
    "tema": "Programación funcional: Funciones de orden superior",
    "area": "aplicacion",
    "concepto": "En lenguajes modernos las funciones son ciudadanos de primera clase. Una función de orden superior trata a otras funciones como valores: las recibe como parámetros (como map que recibe una función de transformación) o las devuelve.",
    "regla": "Función de orden superior = recibe funciones por parámetro o devuelve funciones (ej. map, filter, reduce).",
    "pasos": "Funciones que operan con otras funciones = Orden superior.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En programación funcional, ¿qué define a una función de orden superior (higher-order function)?",
      "opts": [
        "Puede recibir otras funciones como argumentos o retornar una función como resultado",
        "Se ejecuta con privilegios de administrador en el sistema operativo",
        "Utiliza tipos de datos genéricos definidos en tiempo de compilación"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Ejemplos clásicos son map, filter y reduce, que reciben funciones lambda como parámetros para transformar datos."
    }
  },
  {
    "tema": "Pruebas de software: Análisis de Valores Límite",
    "area": "aplicacion",
    "concepto": "Si un campo acepta edades de 18 a 65 inclusive, las entradas 17, 18, 65 y 66 permiten distinguir fallos en los dos extremos.",
    "regla": "Identifica las particiones y prueba las fronteras y sus valores vecinos.",
    "pasos": "Pruebas en los extremos de los rangos = Valores Límite.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "La técnica de prueba de caja negra \"Análisis de Valores Límite\" se fundamenta en que:",
      "opts": [
        "Un error en un límite puede asignar un valor a la partición equivocada",
        "Cada camino del código debe ejecutarse al menos una vez",
        "Basta una entrada elegida al azar de cada partición"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Los programadores suelen cometer errores con operadores relacionales (usar < en vez de <= en los bordes)."
    }
  },
  {
    "tema": "Pruebas de software: Pruebas de Regresión",
    "area": "aplicacion",
    "concepto": "Arreglas un bug en el módulo de pagos y de repente deja de funcionar el carrito de compras. Para evitar esa \"regresión\" (dar pasos hacia atrás), se corre una suite automatizada de pruebas de regresión tras cada cambio.",
    "regla": "Pruebas de regresión = garantizar que lo que ya funcionaba sigue funcionando tras cambios o parches en el código.",
    "pasos": "Cambios nuevos no rompen lo viejo = Pruebas de Regresión.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El objetivo principal de ejecutar pruebas de regresión tras actualizar un sistema es:",
      "opts": [
        "Verificar que las modificaciones recientes no hayan introducido nuevos errores en partes que antes funcionaban bien",
        "Medir el tiempo máximo de respuesta del servidor bajo ataques de denegación de servicio",
        "Comprobar que el software funcione en versiones obsoletas de sistemas operativos"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Asegura que arreglar un defecto no rompa inadvertidamente otras funcionalidades previamente validadas."
    }
  },
  {
    "tema": "Criptografía y seguridad: verificación de firmas digitales",
    "area": "aplicacion",
    "concepto": "Un algoritmo de firma recibe una clave privada y un mensaje. El algoritmo de verificación comprueba con la clave pública si la firma corresponde a ese mensaje.",
    "regla": "Firma con la clave privada del firmante. Verifica con su clave pública auténtica.",
    "pasos": "Identifica al firmante, comprueba su clave pública y proporciona al verificador el informe recibido y la firma.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Un equipo recibe un informe firmado con Ed25519. ¿Qué combinación permite verificar si procede del titular de la clave y conserva su contenido?",
      "opts": [
        "El informe, la firma y la clave pública auténtica del firmante",
        "El informe, la firma y la clave privada del destinatario",
        "El informe, su resumen y la clave pública del destinatario"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La verificación comprueba la firma sobre el mensaje con la clave pública correspondiente a la clave privada que firmó. Para atribuirla a una persona, hay que comprobar también a quién pertenece la clave."
    }
  },
  {
    "tema": "Seguridad web: Prevención de Inyección SQL (SQLi)",
    "area": "aplicacion",
    "concepto": "La inyección SQL ocurre cuando concatenas texto del usuario directamente en la consulta (ej. \"WHERE user = '\" + input + \"'\"). El atacante mete ' OR '1'='1 y hackea la base. Las consultas preparadas envían la estructura SQL primero y los datos después como parámetros limpios.",
    "regla": "Mitigación universal de SQL Injection: Sentencias preparadas y consultas parametrizadas (Prepared Statements / ORM).",
    "pasos": "Prevenir SQL Injection = Consultas parametrizadas / Prepared Statements.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "La técnica más eficaz y recomendada para prevenir ataques de inyección SQL en aplicaciones web es:",
      "opts": [
        "Utilizar sentencias preparadas (Prepared Statements) con consultas parametrizadas",
        "Filtrar las comillas simples mediante expresiones regulares en el navegador del cliente",
        "Cambiar el puerto por defecto del motor de base de datos"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Las consultas parametrizadas tratan las entradas del usuario estrictamente como datos literales y nunca como código ejecutable."
    }
  },
  {
    "tema": "Seguridad web: Cross-Site Request Forgery (CSRF)",
    "area": "aplicacion",
    "concepto": "En CSRF, entras a un sitio malicioso mientras tu banco sigue abierto. El sitio malicioso engaña a tu navegador para que mande una petición de transferencia a tu banco aprovechando tus cookies activas. El token anti-CSRF es una contraseña oculta única por sesión o petición que el sitio malicioso no puede adivinar.",
    "regla": "Defensa contra CSRF: Tokens anti-CSRF sincronizados (synchronizer tokens) y atributo SameSite en cookies.",
    "pasos": "Mitigar CSRF = Tokens anti-CSRF únicos por formulario/sesión.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El ataque de Cross-Site Request Forgery (CSRF) se mitiga principalmente mediante:",
      "opts": [
        "El uso de tokens anti-CSRF aleatorios, únicos por sesión y validados en el servidor en cada petición de cambio de estado",
        "El cifrado del tráfico con certificados SSL/TLS exclusivamente",
        "La desactivación de la consola de desarrollo en los navegadores de los clientes"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El token secreto no puede ser leído ni adivinado por sitios web externos maliciosos, frustrando la petición falsificada."
    }
  },
  {
    "tema": "Bases de datos distribuidas: Fragmentación horizontal vs vertical",
    "area": "aplicacion",
    "concepto": "En bases de datos distribuidas, fragmentar acerca los datos al sitio donde más se usan. Horizontal parte por filas; vertical parte por columnas (conservando la clave primaria).",
    "regla": "Horizontal = división por filas (selección σ). Vertical = división por columnas (proyección π).",
    "pasos": "Se separan filas por región manteniendo todas las columnas -> Fragmentación horizontal.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Una cadena comercial almacena en cada sucursal únicamente los registros (filas) de los clientes de esa región, conservando todas las columnas de la tabla Clientes. ¿Qué tipo de fragmentación está aplicando?",
      "opts": [
        "Fragmentación horizontal",
        "Fragmentación vertical",
        "Replicación completa"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La fragmentación horizontal divide una tabla por subconjuntos de tuplas (filas) según un predicado (como región), equivalente a la operación selección (σ)."
    }
  },
  {
    "tema": "Concurrencia en BD distribuidas: Bloqueo en dos fases riguroso (2PL)",
    "area": "aplicacion",
    "concepto": "2PL tiene fase de crecimiento (adquiere candados) y fase de decrecimiento (libera). En 2PL estricto se retienen los de escritura hasta el final; en 2PL riguroso se retienen TODOS (lectura y escritura) hasta terminar.",
    "regla": "Retener candados de lectura y escritura hasta terminar la transacción = Bloqueo en dos fases riguroso (Rigorous 2PL).",
    "pasos": "Identifica la regla \"no liberar ningún candado hasta terminar la transacción\" -> Dos fases riguroso.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En una prueba de concurrencia, una transacción conserva tanto sus bloqueos compartidos como sus bloqueos exclusivos hasta que confirma o revierte sus cambios. ¿Qué variante del bloqueo en dos fases exige ese comportamiento?",
      "opts": [
        "Básico, con liberación de bloqueos durante la fase decreciente",
        "Riguroso, con todos los bloqueos retenidos hasta terminar",
        "Estricto, con solo los bloqueos exclusivos obligatoriamente retenidos"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El protocolo riguroso retiene ambos tipos de bloqueo. En la variante estricta basta con retener los exclusivos hasta el fin de la transacción."
    }
  },
  {
    "tema": "Concurrencia en BD: Estampas de tiempo y Multiversión (MVCC)",
    "area": "aplicacion",
    "concepto": "En lugar de sobrescribir un registro y bloquear a quien lo lee, MVCC crea una nueva versión del registro para la transacción que escribe mientras los lectores consultan la versión anterior.",
    "regla": "MVCC: lectores no bloquean escritores y escritores no bloquean lectores.",
    "pasos": "Asocia multiversión (MVCC) con instantáneas consistentes y alta concurrencia sin bloqueos de lectura.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Qué ventaja principal ofrece el control de concurrencia multiversión (MVCC) frente al bloqueo tradicional en bases de datos con alta carga de lectura?",
      "opts": [
        "Permite que las lecturas no bloqueen a las escrituras ni las escrituras bloqueen a las lecturas, manteniendo instantáneas consistentes",
        "Elimina la necesidad de claves primarias",
        "Evita guardar registros de transacciones en disco"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "MVCC mantiene múltiples versiones de un mismo dato etiquetadas con marca de tiempo/transacción, de modo que cada lector ve una instantánea consistente sin esperar bloqueos."
    }
  },
  {
    "tema": "Transacciones distribuidas: Protocolo Two-Phase Commit (2PC)",
    "area": "aplicacion",
    "concepto": "Cuando una transacción modifica dos servidores distintos, 2PC pregunta primero \"¿todos listos?\" (Fase 1) y solo si todos responden Sí, ordena confirmar (Fase 2).",
    "regla": "2PC = Atomicidad en transacciones distribuidas (o confirman todos los nodos o abortan todos).",
    "pasos": "Fase 1: Prepare/Vote. Fase 2: Commit/Abort global.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En una base de datos distribuida, ¿cuál es el objetivo del protocolo de confirmación en dos fases (2PC)?",
      "opts": [
        "Garantizar que todos los nodos participantes confirmen (COMMIT) o todos aborten (ROLLBACK) una transacción de manera atómica",
        "Dividir automáticamente una consulta SQL en subconsultas",
        "Enrutar paquetes de red entre centros de datos"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "2PC usa una fase de votación (Prepare) y una fase de decisión (Commit/Abort) dirigidas por un coordinador para mantener atomicidad distribuida."
    }
  },
  {
    "tema": "Normas internacionales: ISO/IEC 27001 y 27002 (Seguridad de la información)",
    "area": "aplicacion",
    "concepto": "La familia ISO/IEC 27000 es el estándar internacional de referencia para la seguridad de la información (citada explícitamente en la guía EGEL Plus COMPU).",
    "regla": "27001 = Requisitos certificables del SGSI. 27002 = Catálogo/guía de controles de seguridad.",
    "pasos": "Seguridad de la información = serie 27000 (27001 para gestión/certificación, 27002 para controles).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Una organización desea certificar su Sistema de Gestión de Seguridad de la Información (SGSI) y consultar un catálogo detallado de controles de seguridad. ¿Qué par de normas ISO/IEC debe aplicar respectivamente?",
      "opts": [
        "ISO/IEC 27001 (requisitos del SGSI) e ISO/IEC 27002 (guía de controles de seguridad)",
        "ISO/IEC 25000 e ISO/IEC 15288",
        "ISO 9001 e IEEE 802.11"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "ISO/IEC 27001 establece los requisitos certificables de un SGSI, mientras que ISO/IEC 27002 detalla las buenas prácticas y controles para implementarlos."
    }
  },
  {
    "tema": "Normas internacionales: ISO/IEC/IEEE 15288 (Ciclo de vida de sistemas)",
    "area": "aplicacion",
    "concepto": "Esta norma (incluida en las referencias normativas oficiales del EGEL Plus COMPU) organiza el ciclo de vida completo de ingeniería de sistemas.",
    "regla": "ISO/IEC/IEEE 15288 = Procesos del ciclo de vida de sistemas.",
    "pasos": "Asocia 15288 con procesos de ciclo de vida de sistemas (System Life Cycle Processes).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál es el alcance principal del estándar internacional ISO/IEC/IEEE 15288?",
      "opts": [
        "Definir un marco común de procesos para el ciclo de vida de los sistemas creados por el ser humano (desde concepción hasta retiro)",
        "Regular los voltajes de las fuentes de poder en centros de datos",
        "Estandarizar la sintaxis del lenguaje SQL"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "ISO/IEC/IEEE 15288 establece los procesos técnicos, de gestión, organizacionales y de acuerdo a lo largo de todo el ciclo de vida de un sistema."
    }
  },
  {
    "tema": "Calidad de software: Norma ISO/IEC 25000 (SQuaRE)",
    "area": "aplicacion",
    "concepto": "SQuaRE significa Systems and software Quality Requirements and Evaluation. Permite medir objetivamente si un software tiene calidad.",
    "regla": "Calidad de producto de software = ISO/IEC 25000 (SQuaRE).",
    "pasos": "Busca siempre SQuaRE / 25000 cuando se hable de atributos de calidad de software.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En ingeniería de software, ¿qué estándar define el modelo SQuaRE para especificar requisitos y evaluar la calidad del producto de software (adecuación funcional, fiabilidad, usabilidad, mantenibilidad, seguridad)?",
      "opts": [
        "ISO/IEC 25000 (SQuaRE)",
        "ISO/IEC 27002",
        "RFC 791"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La familia ISO/IEC 25000 (SQuaRE, sucesora de ISO 9126) estandariza los requisitos y métricas de evaluación de calidad de productos de software."
    }
  },
  {
    "tema": "Usabilidad: Heurísticas de evaluación de Jakob Nielsen",
    "area": "aplicacion",
    "concepto": "Las 10 heurísticas de Jakob Nielsen son la guía estándar de usabilidad: visibilidad del estado, prevención de errores, control y libertad del usuario, consistencia y reconocimiento antes que recuerdo.",
    "regla": "Confirmar borrados = Prevención de errores. Botón Deshacer = Control y libertad del usuario.",
    "pasos": "Identifica que el diseño protege al usuario de equivocarse y le permite revertir acciones.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Al rediseñar un formulario web, el equipo agrega confirmación antes de borrar registros críticos y permite deshacer cambios recientes. ¿Qué heurística de usabilidad de Nielsen se está aplicando?",
      "opts": [
        "Prevención de errores y control/libertad del usuario",
        "Minimalismo extremo sin mensajes",
        "Compilación anticipada de activos"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Evitar acciones destructivas accidentales y ofrecer salidas de emergencia (Deshacer) corresponden directamente a las heurísticas de Nielsen."
    }
  },
  {
    "tema": "Gestión de proyectos de software: Ruta crítica (CPM)",
    "area": "aplicacion",
    "concepto": "Imagina cocinar una cena: si hornear el pavo tarda 3 horas y preparar la ensalada 15 minutos, el pavo está en la ruta crítica porque si se retrasa 10 minutos, toda la cena se retrasa 10 minutos.",
    "regla": "Ruta crítica (CPM) = camino más largo en tiempo, holgura = 0, define la duración mínima del proyecto.",
    "pasos": "Retraso en tarea crítica = retraso directo en la entrega total.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En la planificación de un proyecto de software mediante el método de la ruta crítica (CPM), ¿qué característica tienen las tareas pertenecientes a la ruta crítica?",
      "opts": [
        "Tienen holgura cero: cualquier retraso en ellas retrasa la fecha final del proyecto",
        "Son las tareas de menor costo económico",
        "Pueden posponerse indefinidamente sin afectar la entrega"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La ruta crítica es la secuencia de actividades dependientes más larga del proyecto; su holgura es 0 y determina la duración mínima total."
    }
  },
  {
    "tema": "Seguridad informática: Control de acceso basado en roles (RBAC)",
    "area": "aplicacion",
    "concepto": "En lugar de configurar 500 permisos por empleado, creas el rol \"Contador\" con sus permisos y asignas ese rol a cada contador.",
    "regla": "Permisos asignados a puestos/funciones y luego a usuarios = RBAC (Role-Based Access Control).",
    "pasos": "Clave del enunciado: permisos asignados por puesto/rol -> RBAC.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En un sistema empresarial, cada empleado recibe permisos según su puesto (ej. \"Auditor\", \"Administrador\") en lugar de asignarlos individualmente usuario por usuario. ¿Qué modelo de control de acceso se utiliza?",
      "opts": [
        "Control de Acceso Basado en Roles (RBAC)",
        "Cifrado de flujo simétrico",
        "Autenticación sin estado por hash"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "RBAC (Role-Based Access Control) asigna permisos a roles organizacionales y vincula usuarios a esos roles, facilitando el principio de mínimo privilegio."
    }
  },
  {
    "tema": "Reactivo de innovación (choice): Protocolos de seguridad web y remoto",
    "area": "aplicacion",
    "concepto": "Los protocolos heredados como HTTP, FTP y Telnet envían credenciales y datos sin cifrar, exponiéndolos a ataques de intercepción (sniffing/MITM).",
    "regla": "Acceso remoto seguro = SSH (puerto 22). Web segura = HTTPS (puerto 443).",
    "pasos": "Descarta los protocolos en texto plano (HTTP, FTP, Telnet) y selecciona SSH y HTTPS.",
    "reactivo_ejemplo": {
      "tipo": "choice2",
      "q": "Para proteger el acceso administrativo a servidores Linux y garantizar confidencialidad al navegar en una aplicación web, seleccione los DOS protocolos de seguridad adecuados.",
      "opts": [
        "SSH",
        "HTTP",
        "HTTPS",
        "FTP",
        "Telnet"
      ],
      "a": 0,
      "correctas": [
        0,
        2
      ],
      "orden_correcto": null,
      "huecos": null,
      "why": "SSH cifra el acceso remoto a servidores (reemplazando a Telnet) y HTTPS cifra la navegación web sobre TLS (reemplazando a HTTP); FTP y Telnet transmiten en texto plano."
    }
  },
  {
    "tema": "Reactivo de innovación (order): Secuencia para implementar un disparador en BD",
    "area": "aplicacion",
    "concepto": "En bases de datos relacionales debes respetar las dependencias estructurales (DDL antes de DML) y la integridad referencial (registro padre antes de registro hijo).",
    "regla": "Orden lógico en SQL: 1) Tablas base -> 2) Tabla destino -> 3) Trigger -> 4) Registro padre (viaje) -> 5) Registro hijo que dispara el trigger (boleto).",
    "pasos": "Crea primero todas las tablas, después el disparador, luego el viaje y al final el boleto.",
    "reactivo_ejemplo": {
      "tipo": "order",
      "q": "Un administrador desea implementar un disparador (trigger) que actualice automáticamente la tabla de disponibilidad cada vez que se inserta un boleto para un viaje. Completando primero toda la definición estructural (DDL) y después la inserción de datos (DML), ordene secuencialmente las tareas necesarias.",
      "opts": [
        "Crear las tablas de viajes y boletos",
        "Crear la tabla de disponibilidad de boletos con llave foránea hacia la tabla viajes",
        "Crear el disparador (trigger) asociado a la tabla boletos",
        "Insertar un viaje en la tabla viajes",
        "Insertar un boleto para activar el disparador"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": [
        0,
        1,
        2,
        3,
        4
      ],
      "huecos": null,
      "why": "Primero deben existir las tablas base y de disponibilidad; luego se define el trigger; después se inserta el viaje (clave foránea padre) y finalmente se inserta el boleto para que el trigger se dispare."
    }
  },
  {
    "tema": "Reactivo de innovación (inline choice): Cláusulas SQL de agregación y ordenamiento",
    "area": "aplicacion",
    "concepto": "En SQL el orden lógico de evaluación es FROM -> WHERE (filas) -> GROUP BY -> HAVING (grupos) -> SELECT -> ORDER BY.",
    "regla": "Filtrar filas individuales = WHERE. Filtrar grupos agregados (COUNT, SUM, AVG) = HAVING. Ordenar salida = ORDER BY.",
    "pasos": "Después de GROUP BY con COUNT(*) siempre va HAVING, y para ordenar descendentemente va ORDER BY.",
    "reactivo_ejemplo": {
      "tipo": "inline_choice",
      "q": "Complete la siguiente consulta SQL que obtiene los departamentos con más de 5 empleados cuyo salario supera 20,000, ordenados de mayor a menor cantidad:\nSELECT depto, COUNT(*) AS total FROM empleados WHERE salario > 20000 GROUP BY depto {{0}} COUNT(*) > 5 {{1}} total DESC;",
      "opts": [
        "HAVING y ORDER BY"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": [
        {
          "opts": [
            "WHERE",
            "HAVING",
            "JOIN",
            "UNION"
          ],
          "a": 1
        },
        {
          "opts": [
            "GROUP BY",
            "SORT",
            "ORDER BY",
            "LIMIT"
          ],
          "a": 2
        }
      ],
      "why": "HAVING filtra grupos resultantes de GROUP BY usando funciones de agregación (COUNT(*)), y ORDER BY ordena el conjunto de resultados final."
    }
  },
  {
    "tema": "Reactivo de innovación (choice): Principios de programación funcional",
    "area": "aplicacion",
    "concepto": "El paradigma funcional modela el cómputo como evaluación de funciones matemáticas evitando cambios de estado mutable.",
    "regla": "Pilares funcionales: funciones puras, inmutabilidad, funciones de orden superior y transparencia referencial.",
    "pasos": "Selecciona funciones puras e inmutabilidad; descarta herencia (POO) y estado global mutable (imperativo).",
    "reactivo_ejemplo": {
      "tipo": "choice2",
      "q": "Un equipo adopta el paradigma de programación funcional para reducir errores de concurrencia en el procesamiento de datos. Seleccione las DOS características fundamentales de este paradigma.",
      "opts": [
        "Uso de funciones puras sin efectos secundarios que devuelven siempre el mismo resultado para las mismas entradas",
        "Inmutabilidad de las estructuras de datos para evitar modificaciones compartidas de estado",
        "Herencia múltiple de clases como mecanismo principal de reutilización",
        "Dependencia intensiva de variables globales mutables modificadas dentro de ciclos",
        "Uso obligatorio de instrucciones GOTO para el control de flujo"
      ],
      "a": 0,
      "correctas": [
        0,
        1
      ],
      "orden_correcto": null,
      "huecos": null,
      "why": "La programación funcional se sustenta en funciones puras (transparencia referencial, sin efectos secundarios) e inmutabilidad, facilitando el razonamiento y la ejecución concurrente."
    }
  },
  {
    "tema": "Reactivo de innovación (order): Fases del protocolo Two-Phase Commit (2PC)",
    "area": "aplicacion",
    "concepto": "Two-Phase Commit garantiza la atomicidad distribuida (\"todos confirman o todos revierten\") entre múltiples nodos de base de datos.",
    "regla": "Fase 1 (Votación): PREPARE -> Votos. Fase 2 (Decisión): Registro global -> COMMIT/ABORT a participantes.",
    "pasos": "Primero el coordinador pregunta, luego los nodos votan, después el coordinador decide y finalmente notifica.",
    "reactivo_ejemplo": {
      "tipo": "order",
      "q": "Ordene secuencialmente los pasos del protocolo de confirmación en dos fases (2PC) en una base de datos distribuida cuando todos los nodos pueden confirmar la transacción.",
      "opts": [
        "El coordinador envía un mensaje PREPARE a todos los participantes",
        "Cada participante escribe sus registros en bitácora y responde con voto YES (LISTO)",
        "Al recibir todos los votos YES, el coordinador registra la decisión global de COMMIT",
        "El coordinador envía el mensaje COMMIT a los participantes y estos liberan bloqueos confirmando la transacción"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": [
        0,
        1,
        2,
        3
      ],
      "huecos": null,
      "why": "2PC separa la fase de votación (PREPARE -> votos YES/NO) de la fase de decisión (decisión global del coordinador -> envío de COMMIT/ABORT y confirmación local)."
    }
  },
  {
    "tema": "Reactivo de innovación (inline choice): Cifrado simétrico y firma digital",
    "area": "aplicacion",
    "concepto": "El cifrado simétrico protege la confidencialidad de los datos. La firma digital vincula un mensaje con una clave y permite detectar alteraciones.",
    "regla": "Firma digital: Emisor firma con SU clave PRIVADA -> Receptor verifica con clave PÚBLICA del emisor.",
    "pasos": "Volumen grande = simétrico (AES). Firma digital = clave privada del firmante.",
    "reactivo_ejemplo": {
      "tipo": "inline_choice",
      "q": "Para cifrar grandes volúmenes de archivos en disco con rapidez se prefiere el cifrado {{0}}. Para firmar un archivo con un algoritmo como Ed25519, el emisor usa su {{1}}.",
      "opts": [
        "simétrico (ej. AES) y clave privada"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": [
        {
          "opts": [
            "simétrico (ej. AES)",
            "asimétrico puro (ej. RSA sobre todo el archivo)",
            "en Base64",
            "hash irreversible (ej. SHA-256)"
          ],
          "a": 0
        },
        {
          "opts": [
            "clave pública",
            "clave privada",
            "contraseña del Wi-Fi",
            "dirección MAC"
          ],
          "a": 1
        }
      ],
      "why": "El cifrado simétrico (AES) es órdenes de magnitud más rápido para datos masivos. La firma digital se crea con la clave privada del emisor para que cualquiera pueda verificarla con la clave pública del emisor."
    }
  },
  {
    "tema": "Reactivo de innovación (choice): Diagramas UML de comportamiento",
    "area": "aplicacion",
    "concepto": "UML clasifica sus diagramas según muestren la arquitectura estática (estructura) o la dinámica/interacciones a lo largo del tiempo (comportamiento).",
    "regla": "Comportamiento: Casos de uso, Secuencia, Actividades, Estados. Estructura: Clases, Objetos, Componentes, Despliegue.",
    "pasos": "Descarta los tres estáticos (clases, componentes, despliegue) y elige secuencia y casos de uso.",
    "reactivo_ejemplo": {
      "tipo": "choice2",
      "q": "En el modelado con UML 2, los diagramas se dividen en estructurales y de comportamiento. Seleccione los DOS diagramas que pertenecen a la categoría de comportamiento.",
      "opts": [
        "Diagrama de secuencia",
        "Diagrama de casos de uso",
        "Diagrama de clases",
        "Diagrama de componentes",
        "Diagrama de despliegue"
      ],
      "a": 0,
      "correctas": [
        0,
        1
      ],
      "orden_correcto": null,
      "huecos": null,
      "why": "Los diagramas de secuencia y de casos de uso modelan interacciones y comportamiento dinámico del sistema; clases, componentes y despliegue son diagramas estructurales."
    }
  },
  {
    "tema": "Reactivo de innovación (order): Niveles de pruebas de software",
    "area": "aplicacion",
    "concepto": "Cada nivel de prueba detecta un tipo distinto de defecto: lógica interna (unitarias), interfaces (integración), requisitos globales (sistema) y valor de negocio (aceptación).",
    "regla": "Pirámide/secuencia clásica de pruebas: Unitarias -> Integración -> Sistema -> Aceptación.",
    "pasos": "Avanza desde una función individual hacia el producto completo aprobado por el cliente.",
    "reactivo_ejemplo": {
      "tipo": "order",
      "q": "Ordene los cuatro niveles estándar de pruebas de software desde el alcance más granular (técnico) hasta la validación final con el cliente.",
      "opts": [
        "Pruebas unitarias (funciones, métodos o clases aisladas)",
        "Pruebas de integración (interacción entre módulos y servicios)",
        "Pruebas de sistema (aplicación completa contra requisitos funcionales y no funcionales)",
        "Pruebas de aceptación (validación final del usuario/cliente en entorno representativo)"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": [
        0,
        1,
        2,
        3
      ],
      "huecos": null,
      "why": "El proceso de verificación y validación progresa de lo más pequeño a lo más global: unitarias -> integración -> sistema -> aceptación."
    }
  },
  {
    "tema": "Reactivo de innovación (inline choice): Vulnerabilidades web XSS y CSRF",
    "area": "aplicacion",
    "concepto": "XSS y CSRF son dos ataques web distintos que frecuentemente se confunden en el EGEL.",
    "regla": "Script inyectado en el navegador de la víctima = XSS. Petición forjada usando sesión/cookie activa = CSRF.",
    "pasos": "Identifica \"inyectar JavaScript\" -> XSS, y \"enviar petición aprovechando cookie de sesión\" -> CSRF.",
    "reactivo_ejemplo": {
      "tipo": "inline_choice",
      "q": "En seguridad de aplicaciones web, la vulnerabilidad que permite a un atacante inyectar código JavaScript malicioso que se ejecuta en el navegador de otros usuarios se denomina {{0}}, mientras que el ataque que engaña al navegador de una víctima autenticada para enviar una petición no autorizada aprovechando su cookie de sesión es {{1}}.",
      "opts": [
        "XSS (Cross-Site Scripting) y CSRF (Cross-Site Request Forgery)"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": [
        {
          "opts": [
            "XSS (Cross-Site Scripting)",
            "SQL Injection",
            "DDoS",
            "ARP Spoofing"
          ],
          "a": 0
        },
        {
          "opts": [
            "XSS",
            "CSRF (Cross-Site Request Forgery)",
            "Buffer Overflow",
            "Brute Force"
          ],
          "a": 1
        }
      ],
      "why": "XSS inyecta scripts ejecutados en el cliente (se mitiga escapando salidas y con CSP); CSRF abusa de la confianza del servidor en la cookie de sesión del navegador (se mitiga con tokens anti-CSRF y SameSite)."
    }
  },
  {
    "tema": "Multirreactivo (Software de aplicación): Detección de violación de normalización",
    "area": "aplicacion",
    "concepto": "La 2FN elimina dependencias parciales en tablas con llave primaria compuesta; la 3FN elimina dependencias transitivas entre atributos no clave.",
    "regla": "Dependencia de solo una parte de la llave compuesta = viola 2FN. Dependencia no clave -> no clave (id_cliente -> nombre_cliente) = viola 3FN.",
    "pasos": "Observa que la PK es (id_pedido, id_producto), pero fecha_pedido solo depende de id_pedido -> dependencia parcial (viola 2FN).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Con base en el caso anterior, ¿qué anomalía impide que la tabla DetallePedido se encuentre siquiera en Segunda Forma Normal (2FN)?",
      "opts": [
        "Existen atributos no clave (fecha_pedido, id_cliente) que dependen parcialmente solo de id_pedido y no de toda la llave compuesta",
        "La tabla contiene columnas multivaluadas con listas separadas por comas",
        "El atributo cantidad depende de toda la llave primaria compuesta (id_pedido, id_producto)"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La 2FN exige que todo atributo no clave dependa funcionalmente de la totalidad de la llave primaria compuesta; como fecha_pedido e id_cliente dependen solo de id_pedido, hay dependencia parcial."
    }
  },
  {
    "tema": "Multirreactivo (Software de aplicación): Descomposición a Tercera Forma Normal (3FN)",
    "area": "aplicacion",
    "concepto": "Normalizar a 3FN separa cada entidad con sus propios atributos dependientes únicamente de su clave primaria.",
    "regla": "En 3FN cada atributo no clave depende de la clave, de toda la clave y nada más que de la clave.",
    "pasos": "Verifica que nombre_cliente quede en Clientes (sin transitividad) y fecha_pedido/id_cliente en Pedidos (sin parcialidad).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál es la descomposición relacional que elimina todas las dependencias parciales y transitivas, llevando el esquema a Tercera Forma Normal (3FN)?",
      "opts": [
        "Clientes(id_cliente, nombre_cliente), Pedidos(id_pedido, fecha_pedido, id_cliente), DetallePedido(id_pedido, id_producto, cantidad)",
        "Pedidos(id_pedido, fecha_pedido, id_cliente, nombre_cliente) y DetallePedido(id_pedido, id_producto, cantidad)",
        "Clientes(id_cliente, nombre_cliente, id_producto) y Pedidos(id_pedido, fecha_pedido, cantidad)"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Separar Clientes elimina la dependencia transitiva id_pedido -> id_cliente -> nombre_cliente; separar Pedidos elimina la dependencia parcial sobre id_pedido; y DetallePedido conserva solo cantidad dependiente de toda la PK compuesta."
    }
  },
  {
    "tema": "Relación de elementos: Funciones de un Sistema Manejador de Bases de Datos (SGBD)",
    "area": "aplicacion",
    "concepto": "La Guía oficial del EGEL Plus COMPU incluye reactivos de relación de columnas sobre las funciones esenciales de un SGBD.",
    "regla": "Seguridad (permisos) | Respaldo (fallas) | Concurrencia (múltiples usuarios) | Integridad (reglas y consistencia).",
    "pasos": "Asocia palabras clave directas: fallas -> recuperación (2b) y simultáneo -> concurrencia (3a).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Relacione cada función de un SGBD con la responsabilidad que cumple:\n1. Administración de seguridad\n2. Administración de respaldo y recuperación\n3. Control de concurrencia\n4. Administración de la integridad de datos\n\na) Garantiza acceso simultáneo de múltiples usuarios preservando consistencia\nb) Restaura la base de datos a un estado válido tras fallas de hardware o energía\nc) Aplica reglas y restricciones para impedir valores inválidos y referencias sin correspondencia\nd) Controla autenticación, privilegios y privacidad de los usuarios",
      "opts": [
        "1d, 2b, 3a, 4c",
        "1b, 2d, 3a, 4c",
        "1d, 2a, 3c, 4b"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Seguridad = autenticación/privilegios (1d); Respaldo y recuperación = restaurar ante fallas (2b); Concurrencia = acceso simultáneo consistente (3a); Integridad = reglas/restricciones de validez (4c)."
    }
  },
  {
    "tema": "Lenguajes de programación: Tipado estático vs dinámico",
    "area": "aplicacion",
    "concepto": "La dimensión estático/dinámico indica CUÁNDO se verifican los tipos (compilación vs ejecución); fuerte/débil indica qué tan estrictas son las conversiones implícitas.",
    "regla": "Detectar errores de tipo antes de ejecutar = Tipado estático (C++, Java, Rust, TypeScript).",
    "pasos": "Vincula \"durante la compilación\" con tipado estático.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Un equipo desarrolla un sistema bancario crítico y busca detectar incompatibilidades de tipos de datos durante la compilación antes de desplegar a producción. ¿Qué sistema de tipos responde mejor a esta necesidad?",
      "opts": [
        "Tipado estático fuerte",
        "Tipado dinámico débil",
        "Evaluación exclusivamente interpretada sin verificación de tipos"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El tipado estático verifica los tipos en tiempo de compilación y el tipado fuerte impide conversiones implícitas peligrosas, reduciendo fallos en tiempo de ejecución."
    }
  },
  {
    "tema": "Lenguajes de programación: Paso de parámetros por valor vs referencia",
    "area": "aplicacion",
    "concepto": "El paso por valor copia el argumento; el paso por referencia entrega la dirección/alias de la variable original permitiendo modificarla.",
    "regla": "La variable original NO cambia -> Paso por valor. SÍ cambia -> Paso por referencia.",
    "pasos": "Observa que v sigue valiendo 10 tras el incremento interno -> copia local -> Paso por valor.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Si una función incrementa en 1 su parámetro x, y tras llamarla con una variable externa v = 10 el valor de v permanece en 10 fuera de la función, ¿qué mecanismo de paso de parámetros se utilizó?",
      "opts": [
        "Paso por valor",
        "Paso por referencia",
        "Paso por nombre con mutación directa"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "En el paso por valor la función recibe una copia independiente del dato, por lo que modificar el parámetro local no altera la variable original del llamador."
    }
  },
  {
    "tema": "Lenguajes de programación: Alcance léxico y clausuras (Closures)",
    "area": "aplicacion",
    "concepto": "Las clausuras (closures) combinan código de función con el alcance léxico vigente al momento de su creación.",
    "regla": "Función interna + entorno léxico capturado que persiste tras retornar la función externa = Closure.",
    "pasos": "Identifica la captura persistente del entorno léxico -> Clausura (Closure).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En lenguajes con funciones de primera clase, una función interna que recuerda y accede a las variables del entorno donde fue definida, aun después de que la función externa haya terminado su ejecución, se denomina:",
      "opts": [
        "Clausura (Closure)",
        "Constructor abstracto",
        "Macro de preprocesador"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Una clausura empaqueta una función junto con el entorno léxico de sus variables libres capturadas, permitiendo mantener estado encapsulado sin variables globales."
    }
  },
  {
    "tema": "Lenguajes de programación: Polimorfismo paramétrico (Genéricos)",
    "area": "aplicacion",
    "concepto": "Existen distintos tipos de polimorfismo: de subtipo (herencia/interfaces), sobrecarga (ad-hoc) y paramétrico (genéricos).",
    "regla": "Contenedores parametrizados como Lista<T> o Mapa<K,V> = Polimorfismo paramétrico (genéricos).",
    "pasos": "La notación <T> con seguridad de tipos en compilación identifica directamente los genéricos.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Una biblioteca define una clase Lista<T> que funciona de manera segura con enteros, cadenas u objetos sin duplicar el código fuente ni perder comprobación de tipos en compilación. ¿Qué mecanismo emplea?",
      "opts": [
        "Polimorfismo paramétrico (genéricos / templates)",
        "Conversión insegura mediante punteros void* sin tipos",
        "Herencia múltiple de clases concretas"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El polimorfismo paramétrico (genéricos en Java/C#, templates en C++, generics en Rust) parametriza tipos manteniendo seguridad estática y evitando duplicación."
    }
  },
  {
    "tema": "Lenguajes de programación: Paradigma lógico (Declarativo)",
    "area": "aplicacion",
    "concepto": "Los paradigmas declarativos (funcional y lógico) describen propiedades de la solución en vez de secuencias de mutaciones de estado.",
    "regla": "Hechos + reglas + unificación + Prolog = Paradigma lógico.",
    "pasos": "Asocia Prolog, hechos, reglas y unificación con el paradigma lógico.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En un sistema experto escrito en Prolog, el programador declara hechos y reglas de inferencia y el motor busca automáticamente los valores que satisfacen una consulta mediante unificación y backtracking. ¿A qué paradigma pertenece?",
      "opts": [
        "Paradigma lógico (declarativo)",
        "Paradigma imperativo estructurado",
        "Paradigma orientado a aspectos"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "En la programación lógica (Prolog) se especifica el \"qué\" (hechos y reglas basadas en cláusulas de Horn) en lugar del \"cómo\" paso a paso, y el motor aplica resolución/unificación."
    }
  },
  {
    "tema": "Lenguajes de programación: Gestión automática de memoria (Garbage Collection)",
    "area": "aplicacion",
    "concepto": "Los lenguajes gestionan el heap manualmente (C/C++), por propiedad en compilación (Rust) o automáticamente en ejecución mediante Garbage Collection (Java, C#, Go, Python).",
    "regla": "Liberación automática de objetos inalcanzables en el heap = Recolector de basura (GC).",
    "pasos": "Objetos sin referencias alcanzables liberados en tiempo de ejecución = Garbage Collector.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Un servicio desarrollado en Java o Go libera automáticamente objetos en el heap que ya no son alcanzables desde ninguna referencia raíz, evitando fugas por olvido de free(). ¿Qué componente realiza esta tarea?",
      "opts": [
        "Recolector de basura (Garbage Collector)",
        "Enlazador estático (Linker)",
        "Preprocesador léxico"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El Garbage Collector rastrea el grafo de objetos alcanzables (p. ej. Mark-and-Sweep o generacional) y recupera la memoria del heap de objetos inalcanzables."
    }
  },
  {
    "tema": "Control de acceso: principio de mínimo privilegio",
    "area": "aplicacion",
    "concepto": "El principio de mínimo privilegio limita las operaciones y los recursos a los que puede acceder cada identidad.",
    "regla": "Concede la operación necesaria sobre el recurso más acotado que permita cumplir la tarea.",
    "pasos": "Identifica la operación de consulta y el recurso que contiene los importes. Comprueba que el permiso se limita a ambos.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Un servicio genera cada noche un informe de ventas. Solo tiene que consultar una vista con los importes por sucursal. ¿Qué permiso debe recibir su cuenta?",
      "opts": [
        "Lectura de todas las tablas del esquema de ventas",
        "Lectura y escritura sobre las tablas que alimentan la vista",
        "Lectura únicamente de la vista de importes por sucursal"
      ],
      "a": 2,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Consultar la vista basta para generar el informe. Leer las tablas subyacentes o modificar datos amplía el acceso más allá de la tarea."
    }
  },
  {
    "tema": "Algoritmo de búsqueda A*: Heurística admisible",
    "area": "inteligente",
    "concepto": "A* combina el costo ya recorrido g(n) con una estimación de lo que falta h(n): f(n) = g(n) + h(n). Para garantizar que no tome un atajo mediocre y descarte el camino perfecto, la estimación del futuro nunca debe exagerar (sobreestimar) la distancia real.",
    "regla": "Una heurística es ADMISIBLE si h(n) <= h*(n) (el costo real al objetivo). Si es admisible en árboles o consistente en grafos, A* garantiza el camino óptimo.",
    "pasos": "En esta búsqueda en árbol, comprueba que la heurística sea una cota inferior del costo restante.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "A* busca en un árbol finito con aristas de costo positivo y se detiene al extraer una meta. Si la heurística vale cero en las metas, ¿qué propiedad es suficiente para garantizar una solución de costo mínimo?",
      "opts": [
        "Admisible, es decir, que nunca sobreestime el costo real",
        "Constante en todos los nodos",
        "Calculada con números enteros"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Si la heurística no sobreestima, A* explora de forma que no descarta caminos óptimos."
    }
  },
  {
    "tema": "Lógica difusa: Función de membresía",
    "area": "inteligente",
    "concepto": "En lógica booleana clásica algo es blanco o negro (1 o 0). En lógica difusa, una persona de 1.75m puede pertenecer al conjunto \"Alto\" con un grado de 0.65 y a \"Estatura media\" con 0.35.",
    "regla": "Función de membresía μ(x): mapea cada valor a un grado continuo en el intervalo real [0, 1].",
    "pasos": "Grado de pertenencia gradual entre 0 y 1 = Lógica difusa / Función de membresía.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En lógica difusa, una función de membresía expresa:",
      "opts": [
        "El grado de pertenencia de un valor a un conjunto, entre 0 y 1",
        "La probabilidad de que ocurra un evento independiente",
        "La cantidad de reglas activas del sistema experto"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "A diferencia de la lógica clásica, un elemento puede pertenecer parcialmente a un conjunto."
    }
  },
  {
    "tema": "Sistemas basados en conocimiento: Encadenamiento hacia atrás",
    "area": "inteligente",
    "concepto": "Como un detective que ya tiene la hipótesis (\"¿El sospechoso cometió el robo?\") y busca hacia atrás las pistas que la confirman. El encadenamiento hacia adelante, en cambio, junta pistas primero para ver a qué conclusión llega.",
    "regla": "Encadenamiento hacia atrás (Backward Chaining) = dirigido por METAS / objetivos (Goal-driven). Encadenamiento hacia adelante (Forward Chaining) = dirigido por DATOS / hechos (Data-driven).",
    "pasos": "Parte de la meta y retrocede a las premisas = Encadenamiento hacia atrás.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El encadenamiento hacia atrás en un sistema basado en conocimiento parte de:",
      "opts": [
        "La meta que se quiere demostrar y busca los hechos que la sustentan",
        "Los hechos conocidos y aplica reglas hasta agotarlas",
        "Una muestra aleatoria de reglas para explorar el espacio"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Es una búsqueda dirigida por objetivos: se retrocede desde la conclusión hacia las premisas."
    }
  },
  {
    "tema": "Redes neuronales: Perceptrón multicapa y no linealidad",
    "area": "inteligente",
    "concepto": "Un perceptrón simple solo puede trazar una línea recta (frontera lineal), por lo que falla en problemas sencillos como el XOR. Al meter capas ocultas con funciones de activación no lineales, la red puede curvar el espacio y trazar fronteras de decisión de cualquier forma.",
    "regla": "Capas ocultas + activación no lineal = capacidad de resolver problemas no linealmente separables (Aproximador Universal de Funciones).",
    "pasos": "Separar clases no lineales = Capas ocultas en MLP.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Qué aportan las capas ocultas en un perceptrón multicapa?",
      "opts": [
        "Permiten separar clases que no son linealmente separables",
        "Reducen el número de datos de entrenamiento necesarios",
        "Eliminan por completo el sobreajuste"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Las capas ocultas introducen no linealidad y permiten fronteras de decisión complejas."
    }
  },
  {
    "tema": "Algoritmos de clasificación: K Vecinos Más Cercanos (KNN)",
    "area": "inteligente",
    "concepto": "KNN es el principio de \"dime con quién andas y te diré quién eres\": para saber si un nuevo dato es manzana o naranja, busca los K puntos más cercanos en el espacio y vota por mayoría.",
    "regla": "KNN es un clasificador supervisado \"perezoso\" (lazy learner): no entrena modelo previo, calcula distancias (euclidianas) en el momento de clasificar y vota por mayoría.",
    "pasos": "Votación por mayoría entre los K puntos más cercanos = KNN.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El algoritmo de los K vecinos más cercanos (KNN) clasifica un objeto nuevo:",
      "opts": [
        "Asignándole la clase más frecuente entre sus K vecinos más cercanos",
        "Ajustando una recta que separe las clases",
        "Construyendo un árbol de decisión con todos los atributos"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "KNN es un método perezoso basado en similitud: no entrena un modelo, compara distancias."
    }
  },
  {
    "tema": "Métricas de similitud: Distancia Euclidiana",
    "area": "inteligente",
    "concepto": "Es el teorema de Pitágoras generalizado en n dimensiones: la longitud de la línea recta directa que une dos puntos en el plano o en el espacio.",
    "regla": "Fórmula: d(P, Q) = √[ ∑ (Pᵢ - Qᵢ)² ]. Raíz cuadrada de la suma de las diferencias al cuadrado.",
    "pasos": "Pitágoras = raíz de la suma de los cuadrados de las diferencias.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "La distancia euclidiana entre dos puntos se calcula como:",
      "opts": [
        "La suma de las diferencias entre sus coordenadas",
        "La raíz cuadrada de la suma de los cuadrados de las diferencias",
        "El producto de las coordenadas de ambos puntos"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Es la norma euclidiana: raíz de la suma de cuadrados de las diferencias por dimensión."
    }
  },
  {
    "tema": "Minería de datos: Agrupamiento jerárquico y Dendrogramas",
    "area": "inteligente",
    "concepto": "Un dendrograma es un diagrama en forma de árbol genealógico. Muestra cómo los datos individuales se van uniendo poco a poco con sus pares más cercanos hasta formar un solo gran grupo.",
    "regla": "Dendrograma = visualización exclusiva del clustering / agrupamiento jerárquico (aglomerativo o divisivo). Cortar el árbol a una altura define los clusters.",
    "pasos": "Árbol que muestra fusiones de clusters = Dendrograma.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Un dendrograma representa el resultado de:",
      "opts": [
        "Un agrupamiento jerárquico",
        "Una regresión lineal múltiple",
        "Una red neuronal convolucional"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El árbol muestra la secuencia de fusiones o divisiones entre grupos según su distancia."
    }
  },
  {
    "tema": "Proceso KDD: Fase de Preprocesamiento",
    "area": "inteligente",
    "concepto": "En el mundo real los datos vienen con errores, nulos, tipografías incorrectas o formatos incompatibles (\"basura entra, basura sale\"). El preprocesamiento limpia y acondiciona la materia prima.",
    "regla": "Fase de Preprocesamiento en KDD: limpieza de ruido, imputación de nulos, detección de atípicos e integración.",
    "pasos": "Limpiar y preparar datos antes del algoritmo = Preprocesamiento.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En el proceso de descubrimiento de conocimiento (KDD), el preprocesamiento sirve para:",
      "opts": [
        "Limpiar, integrar y transformar los datos antes de aplicar minería",
        "Seleccionar el algoritmo de visualización final",
        "Publicar los resultados en un tablero"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Los datos crudos tienen ruido y valores faltantes; el preprocesamiento los hace utilizables."
    }
  },
  {
    "tema": "Aprendizaje automático: Aprendizaje no supervisado",
    "area": "inteligente",
    "concepto": "En aprendizaje supervisado le das al algoritmo fotos con su etiqueta: \"perro\" o \"gato\". En no supervisado solo le das los datos sin etiquetas y el algoritmo encuentra por sí mismo grupos naturales por similitud.",
    "regla": "Aprendizaje supervisado = tiene etiquetas objetivo (Y). Aprendizaje no supervisado = no tiene etiquetas, busca patrones ocultos (clustering, PCA).",
    "pasos": "Clustering sin etiquetas previas = No supervisado.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El agrupamiento (clustering) es un ejemplo de aprendizaje:",
      "opts": [
        "No supervisado",
        "Supervisado",
        "Por refuerzo"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "No hay etiquetas de clase: el algoritmo descubre grupos a partir de la estructura de los datos."
    }
  },
  {
    "tema": "Cómputo distribuido: Cómputo en Grid",
    "area": "inteligente",
    "concepto": "El cómputo en Grid conecta computadoras de diferentes universidades y laboratorios del mundo para trabajar juntas en una megatarea científica (como buscar fármacos o analizar el bosón de Higgs).",
    "regla": "Grid computing = recursos computacionales heterogéneos, geográficamente dispersos y de múltiples dominios administrativos colaborando en una tarea.",
    "pasos": "Recursos heterogéneos y distribuidos para un fin común = Grid.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El cómputo en grid se caracteriza por:",
      "opts": [
        "Integrar recursos heterogéneos y distribuidos para resolver una tarea común",
        "Ejecutar todos los procesos en un solo servidor de alta gama",
        "Sustituir la necesidad de sistemas operativos en red"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Grid agrega cómputo de distintas organizaciones; la nube ofrece servicios bajo demanda."
    }
  },
  {
    "tema": "Sistemas distribuidos: Tolerancia a fallas y redundancia",
    "area": "inteligente",
    "concepto": "Como los aviones que tienen dos motores y dos sistemas hidráulicos: si uno falla en pleno vuelo, el otro asume el control sin que el avión se caiga. En sistemas distribuidos se replican servidores y bases de datos.",
    "regla": "Tolerancia a fallos = Redundancia (hardware, datos y procesos replicados) para eliminar puntos únicos de falla (SPOF).",
    "pasos": "Sobrevivir a la caída de nodos = Redundancia y réplicas.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En un sistema distribuido, la tolerancia a fallas se logra principalmente mediante:",
      "opts": [
        "Redundancia de componentes y réplicas",
        "Aumentar la velocidad del procesador",
        "Centralizar todos los servicios en un nodo"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La redundancia permite que un componente caiga sin detener el servicio."
    }
  },
  {
    "tema": "Fundamentos de IA: Definición de Agente Inteligente",
    "area": "inteligente",
    "concepto": "Un agente inteligente (como un robot aspiradora o un auto autónomo) tiene sensores para percibir su entorno, un cerebro que razona y actuadores para ejecutar acciones que maximicen su éxito.",
    "regla": "Agente Inteligente: ciclo continuo de Percepción (sensores) -> Decisión (racionalidad) -> Acción (actuadores).",
    "pasos": "Percibe entorno y actúa racionalmente hacia una meta = Agente inteligente.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Un agente inteligente se define como un sistema que:",
      "opts": [
        "Percibe su entorno y actúa para alcanzar sus objetivos",
        "Ejecuta instrucciones sin sensores ni retroalimentación",
        "Almacena datos en la nube de forma automática"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La noción de agente combina percepción, acción y racionalidad respecto a un objetivo."
    }
  },
  {
    "tema": "Búsqueda en IA: Búsqueda en Anchura (BFS) vs Profundidad (DFS)",
    "area": "inteligente",
    "concepto": "BFS revisa todos los caminos de longitud 1, luego todos los de longitud 2... Por eso, el primer objetivo que encuentre es forzosamente el de menos pasos. La desventaja es que debe recordar todos los nodos de cada nivel en una cola enorme.",
    "regla": "BFS = solución óptima en número de pasos + memoria exponencial O(b^d). DFS = no óptimo + memoria lineal O(b·m) muy económica.",
    "pasos": "Garantiza camino más corto en saltos pero gasta mucha memoria = BFS.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En problemas de búsqueda en inteligencia artificial, la búsqueda en anchura (BFS) se distingue de la búsqueda en profundidad (DFS) porque:",
      "opts": [
        "Garantiza encontrar la solución con el menor número de pasos en grafos no ponderados, pero requiere memoria exponencial O(b^d)",
        "Consume memoria lineal O(b·m) explorando siempre hasta la máxima profundidad antes de retroceder",
        "Utiliza una heurística numérica para estimar la distancia restante al nodo objetivo"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "BFS explora nivel por nivel garantizando camino más corto en pasos, pero almacena todo el frente de onda en memoria."
    }
  },
  {
    "tema": "Búsqueda informada A*: Heurística consistente (Monótona)",
    "area": "inteligente",
    "concepto": "La consistencia es la regla del triángulo: la distancia estimada directa de tu casa al aeropuerto no puede ser mayor que la distancia de tu casa a la esquina más la distancia de la esquina al aeropuerto.",
    "regla": "Toda heurística consistente es automáticamente admisible. Con una heurística consistente, A* en grafos nunca tiene que reabrir un nodo ya visitado.",
    "pasos": "Desigualdad del triángulo en A* = Heurística Consistente / Monótona.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Una heurística h(n) en el algoritmo A* es considerada consistente (o monótona) cuando satisface:",
      "opts": [
        "h(n) <= c(n, a, n') + h(n') para todo nodo n y sucesor n' (desigualdad del triángulo)",
        "h(n) es estrictamente igual al doble del costo real restante al objetivo",
        "h(n) vale cero en la raíz y uno en el nodo objetivo"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La consistencia garantiza que los valores f(n) nunca decrezcan a lo largo de un camino, evitando tener que reabrir nodos ya cerrados."
    }
  },
  {
    "tema": "Teoría de juegos: Algoritmo Minimax y Poda Alfa-Beta",
    "area": "inteligente",
    "concepto": "Si en el ajedrez ves una jugada que permite al rival darte jaque mate inmediato, no necesitas calcular qué pasa en los siguientes 20 movimientos de esa rama: la descartas al instante. Eso hace la poda Alfa-Beta.",
    "regla": "Poda Alfa-Beta: corta ramas del árbol Minimax si se detecta que α >= β. El resultado final de la jugada es IDÉNTICO a Minimax sin podar.",
    "pasos": "Acelera la búsqueda sin cambiar el resultado óptimo = Poda Alfa-Beta.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En el algoritmo Minimax para juegos de dos jugadores con suma cero, la poda Alfa-Beta sirve para:",
      "opts": [
        "Reducir sustancialmente el número de nodos evaluados en el árbol sin alterar la decisión óptima final",
        "Aumentar la profundidad de búsqueda eliminando las jugadas de victoria del adversario",
        "Reemplazar las funciones de evaluación heurística por tablas de transposición aleatorias"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Poda ramas que se comprueba que nunca serán elegidas por ninguno de los dos jugadores racionales."
    }
  },
  {
    "tema": "Sistemas basados en conocimiento: Encadenamiento hacia adelante",
    "area": "inteligente",
    "concepto": "Entras al médico y le dices: \"tengo fiebre, tos y dolor de cabeza\" (datos). El médico toma esos hechos, activa sus reglas clínicas y concluye: \"tienes gripe\" (conclusión).",
    "regla": "Forward chaining = parte de HECHOS hacia las CONCLUSIONES (Data-driven / guiado por datos).",
    "pasos": "De hechos observados hacia conclusiones = Encadenamiento hacia adelante.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El encadenamiento hacia adelante (Forward Chaining) en sistemas expertos es adecuado para:",
      "opts": [
        "Problemas de síntesis, monitoreo y diagnóstico donde se parte de datos observados para inferir conclusiones",
        "Demostrar una única hipótesis preconcebida partiendo de la meta",
        "Clasificar datos continuos mediante funciones de activación sigmoideas"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Es un motor de inferencia guiado por datos (Data-driven): acumula hechos y dispara reglas que producen nuevos hechos."
    }
  },
  {
    "tema": "Lógica difusa: Operadores difusos de Zadeh",
    "area": "inteligente",
    "concepto": "Si tu membresía en \"hambre\" es 0.8 y en \"tiempo libre\" es 0.3: la condición \"hambre Y tiempo\" se queda con lo más estricto: min(0.8, 0.3) = 0.3. La condición \"hambre O tiempo\" se queda con lo más amplio: max(0.8, 0.3) = 0.8.",
    "regla": "Operadores de Zadeh: AND difuso = MIN. OR difuso = MAX. NOT difuso = 1 - x.",
    "pasos": "AND = mínimo. OR = máximo.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En lógica difusa clásica de Zadeh, las operaciones de conjunción (AND difuso) y disyunción (OR difuso) entre dos conjuntos A y B se evalúan respectivamente como:",
      "opts": [
        "El mínimo (min) y el máximo (max) de sus grados de pertenencia",
        "El producto y el promedio aritmético de sus valores",
        "La suma algebraica y la diferencia absoluta de sus funciones"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "μ(A ∩ B) = min(μA, μB) y μ(A ∪ B) = max(μA, μB)."
    }
  },
  {
    "tema": "Control difuso: Defuzzificación por Centroide",
    "area": "inteligente",
    "concepto": "El motor difuso razona con palabras (\"acelerar un poco\", \"frenar moderado\"). Pero el motor del carro necesita un número exacto (ej. 4.2 voltios). El método del centroide halla el centro de gravedad geométrico de esa zona borrosa y entrega el número final.",
    "regla": "Defuzzificación (desborrosificación) = convierte el conjunto difuso de salida en un valor numérico nítido (crisp). El método más popular es el Centroide (COG).",
    "pasos": "Área agregada -> Centro de gravedad -> Valor numérico nítido.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En un controlador difuso, el método de defuzzificación del Centroide (Centro de Gravedad - COG) produce:",
      "opts": [
        "Un valor numérico nítido (crisp) calculando el centro de masa del área bajo la curva agregada",
        "Una regla lingüística difusa que resume el comportamiento del sistema",
        "Un porcentaje probabilístico de error en los sensores analógicos"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Transforma la figura difusa de salida en un número exacto para accionar un actuador físico (ej. voltaje o aceleración)."
    }
  },
  {
    "tema": "Redes neuronales: Limitación del Perceptrón Simple (XOR)",
    "area": "inteligente",
    "concepto": "Si dibujas las 4 salidas del XOR en un plano (0,0 es 0; 0,1 es 1; 1,0 es 1; 1,1 es 0), es geométricamente imposible separar los 1s de los 0s con una sola línea recta. Eso provocó el primer invierno de la IA.",
    "regla": "El perceptrón simple NO puede resolver el problema del XOR porque carece de separabilidad lineal. Se resuelve agregando capas ocultas (MLP).",
    "pasos": "Fallo del perceptrón simple = Función XOR / no linealmente separable.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Históricamente, el libro de Minsky y Papert demostró que el perceptrón simple de Rosenblatt era incapaz de resolver:",
      "opts": [
        "La función lógica XOR (O exclusiva), porque no es linealmente separable",
        "La compuerta lógica AND con dos entradas binarias",
        "La inversión lógica NOT sobre una variable continua"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El perceptrón simple solo puede separar el espacio con un hiperplano (línea recta), y XOR requiere dos cortes."
    }
  },
  {
    "tema": "Deep Learning: Función de activación ReLU",
    "area": "inteligente",
    "concepto": "Funciones como la Sigmoide aplastan los números grandes, haciendo que sus derivadas sean casi cero. Al multiplicar ceros en muchas capas, la red deja de aprender (gradiente desvanecido). ReLU deja pasar intactos los valores positivos (derivada = 1), aprendiendo mucho más rápido.",
    "regla": "ReLU: f(x) = max(0, x). Ventajas: combate el vanishing gradient y calcula en un solo ciclo de CPU.",
    "pasos": "Mitigar desvanecimiento de gradiente en capas ocultas = ReLU.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En redes neuronales profundas, la función de activación ReLU (Rectified Linear Unit), f(x) = max(0, x), es preferida porque:",
      "opts": [
        "Mitiga el problema del desvanecimiento de gradiente (vanishing gradient) y es computacionalmente muy eficiente",
        "Comprime todas las salidas exactamente en el rango probabilístico cerrado [0, 1]",
        "Es simétrica respecto al origen y dos veces diferenciable en cero"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Su derivada es 1 para todo x > 0, permitiendo que el gradiente fluya sin atenuarse en redes con decenas de capas."
    }
  },
  {
    "tema": "Redes neuronales: Función de activación Softmax",
    "area": "inteligente",
    "concepto": "Una red asigna puntuaciones a tres clases. Softmax toma la exponencial de cada puntuación y divide cada resultado por la suma de esas exponenciales. Con tres puntuaciones iguales asigna un tercio a cada clase.",
    "regla": "Softmax = capa de salida multiclase. Genera probabilidades entre 0 y 1 cuya suma es exactamente 1.",
    "pasos": "Salida multiclase que suma 1 = Softmax.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En la capa de salida de una red neuronal para clasificación multiclase, se utiliza la función Softmax para:",
      "opts": [
        "Convertir un vector de números reales en una distribución de probabilidades que suman exactamente 1",
        "Eliminar los pesos sinápticos negativos durante la propagación hacia adelante",
        "Acelerar el cálculo matricial mediante aproximación polinomial de Taylor"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Calcula e^(z_i) / ∑ e^(z_j), transformando las salidas en probabilidades normalizadas para cada clase."
    }
  },
  {
    "tema": "Entrenamiento de redes: Algoritmo de Retropropagación",
    "area": "inteligente",
    "concepto": "La red predice un resultado; se compara con el real y se calcula el error. Backpropagation usa la regla de la cadena matemática para viajar de atrás hacia adelante en la red, calculando cuánta culpa tuvo cada peso en ese error para corregirlo.",
    "regla": "Backpropagation = Regla de la cadena para calcular derivadas parciales del error respecto a cada peso.",
    "pasos": "Gradientes del error de atrás hacia adelante = Retropropagación (Regla de la cadena).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El algoritmo de retropropagación (Backpropagation) entrena una red neuronal calculando los gradientes mediante:",
      "opts": [
        "La regla de la cadena del cálculo diferencial, propagando el error desde la salida hacia las capas iniciales",
        "La inversión directa de la matriz de pesos sinápticos usando eliminación gaussiana",
        "La mutación estocástica de pesos inspirada en algoritmos genéticos"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Determina la contribución de cada peso individual al error total cometido para ajustarlo con descenso de gradiente."
    }
  },
  {
    "tema": "Machine Learning: Sobreajuste (Overfitting) y mitigación",
    "area": "inteligente",
    "concepto": "Como un estudiante que memoriza palabra por palabra las preguntas del examen del año pasado: saca 100 en ese examen viejo, pero si le cambian un número en el examen real, reprueba porque no aprendió el concepto.",
    "regla": "Overfitting (sobreajuste): bajo sesgo (bias) y alta varianza. Soluciones: Dropout, regularización L1/L2 (Lasso/Ridge), early stopping o más datos.",
    "pasos": "Excelente en entrenamiento pero pésimo en validación = Overfitting.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Se detecta que un modelo de aprendizaje automático sufre de sobreajuste (overfitting) cuando:",
      "opts": [
        "Presenta un rendimiento casi perfecto en datos de entrenamiento pero un error elevado en datos de validación nuevos",
        "El error es muy alto tanto en el conjunto de entrenamiento como en el de prueba",
        "El tiempo de inferencia crece exponencialmente con el número de muestras"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El modelo memorizó el ruido y detalles específicos del set de entrenamiento en vez de aprender patrones generales."
    }
  },
  {
    "tema": "Minería de datos: Proceso KDD completo",
    "area": "inteligente",
    "concepto": "KDD (Knowledge Discovery in Databases) es el proceso completo de minería de datos: 1. Seleccionas los datos. 2. Los limpias de ruido. 3. Los transformas y normalizas. 4. Corres la minería de datos (algoritmo). 5. Evalúas e interpretas el conocimiento extraído.",
    "regla": "Secuencia KDD: Selección -> Preprocesamiento -> Transformación -> Minería -> Evaluación.",
    "pasos": "Recuerda que la minería de datos es solo una etapa central dentro del proceso KDD más amplio.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál es el orden secuencial correcto de las etapas principales del proceso KDD?",
      "opts": [
        "Selección -> Preprocesamiento -> Transformación -> Minería de Datos -> Evaluación/Interpretación",
        "Minería de Datos -> Selección -> Limpieza -> Transformación -> Despliegue",
        "Recolección -> Visualización -> Clasificación -> Normalización -> Almacenamiento"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "KDD es el proceso completo que abarca desde los datos crudos hasta el conocimiento útil final."
    }
  },
  {
    "tema": "Preprocesamiento de datos: Manejo de valores faltantes",
    "area": "inteligente",
    "concepto": "Borrar filas con nulos puede quitarte datos valiosos. Rellenarlos con ceros puede alterar los promedios (ej. si la variable es edad, poner cero es absurdo). La mediana o la media son valores neutros que representan bien la muestra.",
    "regla": "Imputación de nulos: Numéricos continuos -> media o mediana. Categóricos -> moda (valor más frecuente).",
    "pasos": "Valores numéricos faltantes = imputar con media o mediana.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En la preparación de un dataset para minería de datos, si una columna numérica continua presenta valores faltantes en un 2% de registros no sesgados, la técnica estándar recomendada es:",
      "opts": [
        "Imputar los valores faltantes utilizando la media o la mediana de la columna",
        "Eliminar de inmediato todas las columnas del dataset para evitar ruido",
        "Reemplazar los nulos por ceros sin importar la distribución de la variable"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La imputación por media (o mediana si hay asimetría) preserva el tamaño del dataset sin distorsionar gravemente la tendencia central."
    }
  },
  {
    "tema": "Escalamiento de características: Min-Max vs Z-Score",
    "area": "inteligente",
    "concepto": "Si mezclas salarios ($50,000) con edades (25 años), los algoritmos de distancia le darán todo el peso al salario. El Z-score resta la media y divide entre la desviación estándar, centrando todo en cero con dispersión 1.",
    "regla": "Z-score = Media = 0, Desviación Estándar = 1. Min-Max = comprime al rango [0, 1].",
    "pasos": "Media 0 y varianza/desviación 1 = Estandarización Z-score.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Al calcular el Z-score con la media y la desviación estándar de una variable no constante, ¿qué propiedades tienen los valores estandarizados de esa misma muestra?",
      "opts": [
        "Media igual a 0 y desviación estándar igual a 1",
        "Un rango cerrado estricto entre 0 y 1",
        "Valores exclusivamente enteros positivos mayores a cero"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Restar la media centra la muestra en cero. Dividir por su desviación estándar da dispersión unitaria. Ambas estadísticas son sensibles a los valores atípicos."
    }
  },
  {
    "tema": "Árboles de decisión: Medida de Entropía y Ganancia de Información",
    "area": "inteligente",
    "concepto": "La entropía mide el desorden o incertidumbre (si una bolsa tiene 50% bolas rojas y 50% azules, la entropía es máxima = 1). Quieres hacer preguntas que dejen los grupos lo más puros y ordenados posible: esa reducción de desorden es la Ganancia de Información.",
    "regla": "ID3 maximiza la Ganancia de Información; C4.5 usa la Razón de Ganancia (Gain Ratio) y CART minimiza la impureza Gini.",
    "pasos": "Mejor división en árbol de decisión = mayor ganancia de información.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En la construcción de un árbol de decisión (como el algoritmo ID3), el atributo seleccionado para dividir un nodo es aquel que:",
      "opts": [
        "Maximiza la ganancia de información (reduce en mayor medida la entropía)",
        "Tiene el menor número de valores únicos posibles",
        "Aparece primero en el archivo de datos original"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "En ID3, la ganancia de información mide la reducción en el desorden o impureza del conjunto de datos."
    }
  },
  {
    "tema": "Clustering K-Means: Selección de K mediante el Método del Codo",
    "area": "inteligente",
    "concepto": "Al subir K, los grupos son más compactos. Si K es igual al número de datos, el error es cero pero inútil. Al graficar error vs K, se ve una curva como un brazo doblado: el punto del codo es donde agregar más grupos ya no mejora sustancialmente el modelo.",
    "regla": "Método del codo: identifica el valor de K donde la ganancia de compacidad (WCSS) empieza a mostrar rendimientos decrecientes.",
    "pasos": "Determinar K óptimo en K-Means = Método del Codo (Elbow Method).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En el algoritmo K-Means, el método del codo (Elbow Method) ayuda a elegir el número óptimo de clusters K analizando:",
      "opts": [
        "El punto donde la reducción en la inercia (suma de distancias al cuadrado WCSS) se desacelera drásticamente",
        "La cantidad máxima de iteraciones requeridas para alcanzar la convergencia",
        "El punto en el que los centroides se vuelven linealmente independientes"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Grafica WCSS vs K; el \"codo\" señala el balance óptimo entre compacidad del cluster y complejidad del modelo."
    }
  },
  {
    "tema": "Métricas de evaluación: Recall (Sensibilidad) vs Precisión",
    "area": "inteligente",
    "concepto": "Un Falso Negativo en fraude significa que un ladrón robó y el sistema dijo \"todo normal\". Para no dejar escapar a ningún culpable, necesitas un Recall altísimo, aunque a veces des falsas alarmas que luego se aclaran.",
    "regla": "Recall (Sensibilidad) = evitar Falsos Negativos (crítico en medicina y fraude). Precisión = evitar Falsas Alarmas (Falsos Positivos, ej. en spam).",
    "pasos": "No dejar escapar ningún caso positivo real = Recall.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En un sistema de detección de fraudes bancarios donde es crítico no dejar escapar ningún caso fraudulento, la métrica prioritaria a optimizar es:",
      "opts": [
        "Recall (Sensibilidad o Tasa de Verdaderos Positivos)",
        "Precisión (Precision)",
        "Especificidad"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Recall = TP / (TP + FN); maximizarlo minimiza los Falsos Negativos (fraudes no detectados que se escapan)."
    }
  },
  {
    "tema": "Evaluación de modelos: Métrica F1-Score",
    "area": "inteligente",
    "concepto": "Si tienes 100% de precisión pero 2% de recall, el promedio normal daría un 51% engañoso. La media armónica F1 castiga duramente si una de las dos métricas es mediocre, premiando solo a los modelos equilibrados.",
    "regla": "F1-Score = Media armónica de Precisión y Recall. Ideal para datasets desbalanceados.",
    "pasos": "Media armónica entre Precision y Recall = F1-Score.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "La métrica F1-Score se define matemáticamente como:",
      "opts": [
        "La media armónica entre la Precisión y el Recall",
        "El promedio aritmético simple entre Verdaderos Positivos y Falsos Positivos",
        "El producto de la exactitud (Accuracy) por la sensibilidad"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "F1 = 2 × (Precisión × Recall) / (Precisión + Recall); castiga los desbalances extremos entre ambas métricas."
    }
  },
  {
    "tema": "Reducción de dimensionalidad: Análisis de Componentes Principales (PCA)",
    "area": "inteligente",
    "concepto": "Si tienes una tabla con 100 columnas, muchas están repetidas o correlacionadas. PCA rota los ejes en el espacio para encontrar las direcciones donde los datos varían más, permitiendo pasar de 100 variables a 3 sin perder casi información.",
    "regla": "PCA: técnica no supervisada de reducción de dimensionalidad que busca componentes ortogonales con máxima varianza.",
    "pasos": "Menos dimensiones conservando la máxima varianza = PCA.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El objetivo fundamental del Análisis de Componentes Principales (PCA) es:",
      "opts": [
        "Proyectar los datos en nuevos ejes ortogonales que maximizan la varianza retenida con menos dimensiones",
        "Clasificar las muestras mediante una combinación lineal de hiperplanos de soporte",
        "Eliminar los atributos que presenten correlación nula con la variable objetivo"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Transforma variables correlacionadas en un conjunto menor de variables no correlacionadas (componentes principales)."
    }
  },
  {
    "tema": "Sistemas distribuidos: Teorema CAP de Brewer",
    "area": "inteligente",
    "concepto": "En una red de servidores, los cables a veces fallan (Partición de red). Si el servidor de México no puede hablar con el de España, ante una consulta: ¿Responde con datos viejos (Disponibilidad) o rechaza la consulta hasta que vuelva la conexión (Consistencia)? No puedes tener ambas.",
    "regla": "Teorema CAP: En presencia de Partición (P), solo puedes garantizar Consistencia (CP) o Disponibilidad (AP).",
    "pasos": "Teorema CAP = Consistencia, Disponibilidad, Tolerancia a particiones.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En un sistema distribuido con partición de red inevitable (P), el Teorema CAP demuestra que se debe elegir entre:",
      "opts": [
        "Consistencia (C) o Disponibilidad (A)",
        "Caché (C) o Autenticación (A)",
        "Concurrencia (C) o Aislamiento (A)"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Si se corta la comunicación entre nodos (partición), o rechazas peticiones para no dar datos desactualizados (C) o respondes con lo que tengas arriesgando inconsistencia (A)."
    }
  },
  {
    "tema": "Sistemas distribuidos: Remote Procedure Call (RPC)",
    "area": "inteligente",
    "concepto": "En vez de armar peticiones HTTP manuales, escribir sockets y parsear JSON, con RPC llamas a calcularSaldo(idUsuario) exactamente igual que si estuviera en tu propia computadora, y el framework se encarga de llamar al servidor en la nube.",
    "regla": "RPC (ej. gRPC) = abstracción de ejecución remota transparente con interfaz de función local.",
    "pasos": "Llamar funciones en otra máquina como si fueran locales = RPC.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "La tecnología RPC (Remote Procedure Call) permite a un desarrollador:",
      "opts": [
        "Invocar una función o método en un servidor remoto como si fuera una llamada local",
        "Transferir archivos completos mediante el protocolo FTP de forma segura",
        "Compilar aplicaciones sin contar con un entorno de desarrollo integrado"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Abstrae la serialización de datos (marshaling) y la comunicación por sockets en una simple llamada a función."
    }
  },
  {
    "tema": "Modelos de servicio en la nube: IaaS vs PaaS vs SaaS",
    "area": "inteligente",
    "concepto": "La analogía de la pizza: 1) IaaS (AWS EC2): te dan la cocina y el horno vacíos; tú instalas todo. 2) PaaS (Heroku): te dan la masa y la cocina lista; tú solo pones tus ingredientes (tu código). 3) SaaS (Gmail, Google Docs): vas a la pizzería y te sirven la pizza lista para comer.",
    "regla": "IaaS = infraestructura bruta (VMs, storage). PaaS = plataforma de ejecución para desarrolladores (subir código). SaaS = aplicación lista para usuario final.",
    "pasos": "Desplegar solo el código sin tocar sistema operativo = PaaS.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Un servicio en la nube como Heroku o Google App Engine, donde el desarrollador solo sube su código y la plataforma gestiona el sistema operativo y escalabilidad, es un ejemplo de:",
      "opts": [
        "PaaS (Platform as a Service)",
        "IaaS (Infrastructure as a Service)",
        "SaaS (Software as a Service)"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "IaaS entrega máquinas virtuales en crudo; PaaS entrega el entorno de ejecución de código; SaaS entrega el software final listo para usar."
    }
  },
  {
    "tema": "Sistemas distribuidos: Balanceo de carga (Least Connections)",
    "area": "inteligente",
    "concepto": "Round Robin asigna 1 a 1 por turnos como repartir cartas. Pero si al servidor 1 le tocó una petición que tarda 1 hora, Round Robin le seguirá mandando gente. Least Connections mira la carga real: \"este servidor tiene solo 2 personas activas; mándale la nueva a él\".",
    "regla": "Round Robin = turnos ciegos. Least Connections = servidor con menos conexiones activas en tiempo real.",
    "pasos": "Menos conexiones activas actuales = Least Connections.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En un clúster distribuido, el algoritmo de balanceo de carga \"Least Connections\" asigna cada nueva petición entrante a:",
      "opts": [
        "El servidor que tenga la menor cantidad de conexiones activas en ese momento",
        "Los servidores siguiendo una rotación estricta por turnos según su dirección IP",
        "El servidor que tenga la mayor cantidad de memoria física instalada"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Es ideal cuando las peticiones tienen tiempos de procesamiento muy desiguales, evitando sobrecargar servidores con conexiones pesadas pendientes."
    }
  },
  {
    "tema": "Procesamiento masivo distribuido: Modelo MapReduce",
    "area": "inteligente",
    "concepto": "Imagina contar votos de 100 millones de ciudadanos. Fase Map: pones a 100 personas, cada una cuenta su urna local y genera papelitos (\"candidato A: 1 voto\"). Fase Shuffle: se juntan todos los papelitos del candidato A. Fase Reduce: una persona suma todos los papelitos de A y da el gran total.",
    "regla": "MapReduce: Map = transforma y emite pares (clave, valor) en paralelo. Reduce = combina y agrega valores para cada clave.",
    "pasos": "Fase Map = generar pares clave-valor intermedios en paralelo.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En el modelo de programación distribuida MapReduce, la fase Map se encarga de:",
      "opts": [
        "Filtrar y transformar los datos brutos generando pares clave-valor intermedios en paralelo",
        "Consolidar y sumarizar todos los resultados en un único nodo maestro",
        "Cifrar las comunicaciones entre los racks del centro de datos"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Los nodos de trabajo ejecutan Map sobre su fragmento local de datos; luego Shuffle agrupa por clave y Reduce agrega los valores."
    }
  },
  {
    "tema": "Representación del conocimiento: Redes semánticas y Marcos (Frames)",
    "area": "inteligente",
    "concepto": "Un marco (frame) es similar a una clase/objeto: describe una entidad estereotipada (ej. \"Automóvil\") con atributos (ruedas=4, combustible) y permite heredar propiedades.",
    "regla": "Estructuras con slots y valores por defecto = Marcos (Frames). Grafos de nodos y aristas etiquetadas (\"es_un\", \"tiene\") = Redes semánticas.",
    "pasos": "Identifica las palabras clave \"atributos/slots\" y \"valores por defecto\" -> Marcos (Frames).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En inteligencia artificial simbólica, ¿qué mecanismo representa conceptos mediante estructuras con atributos (slots) y valores por defecto que pueden heredarse jerárquicamente?",
      "opts": [
        "Marcos (Frames)",
        "Regresión lineal simple",
        "K-Means"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Los marcos (frames), propuestos por Marvin Minsky, organizan el conocimiento en registros con ranuras (slots), valores por defecto y herencia entre clases."
    }
  },
  {
    "tema": "Sistemas basados en conocimiento: Arquitectura y componentes",
    "area": "inteligente",
    "concepto": "Un sistema experto tiene cuatro piezas clave: Base de conocimiento (reglas y hechos), Motor de inferencia (el razonador), Módulo de explicación y Adquisición de conocimiento.",
    "regla": "Base de conocimiento = qué sabe. Motor de inferencia = cómo razona para deducir conclusiones.",
    "pasos": "El componente que aplica reglas sobre hechos = Motor de inferencia.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En la arquitectura clásica de un sistema experto (basado en conocimiento), ¿qué componente aplica las reglas lógicas sobre los hechos conocidos para derivar nuevas conclusiones?",
      "opts": [
        "El motor de inferencia",
        "El balanceador de carga",
        "El analizador léxico"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El motor de inferencia separa el mecanismo de razonamiento de la base de conocimiento (hechos y reglas), permitiendo encadenamiento hacia adelante o hacia atrás."
    }
  },
  {
    "tema": "Reconocimiento de patrones: Matrices de semejanza y aprendizaje",
    "area": "inteligente",
    "concepto": "Una matriz de semejanza/disimilitud de tamaño n×n compara cada par de objetos del conjunto de datos para tareas como agrupamiento (clustering) o KNN.",
    "regla": "En una matriz de distancias: diagonal = 0 y matriz simétrica (M[i][j] = M[j][i]).",
    "pasos": "Comparar un objeto consigo mismo produce distancia 0 (máxima semejanza).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En reconocimiento de patrones, al construir una matriz de semejanza (o disimilitud) entre n objetos usando una métrica simétrica como la distancia euclidiana, ¿qué propiedad cumple siempre la diagonal principal?",
      "opts": [
        "Todos los elementos de la diagonal representan la máxima similitud (o distancia 0) porque comparan cada objeto consigo mismo",
        "Todos los elementos de la diagonal son infinitos",
        "La diagonal contiene los pesos sinápticos de una red neuronal"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La distancia de un objeto consigo mismo siempre es d(x, x) = 0 (y la similitud consigo mismo es máxima), además de que la matriz es simétrica: d(x, y) = d(y, x)."
    }
  },
  {
    "tema": "Optimización: Programación lineal (función objetivo y restricciones)",
    "area": "inteligente",
    "concepto": "Los problemas de optimización buscan el mejor valor posible de una función objetivo dentro de una región factible definida por restricciones.",
    "regla": "Función objetivo lineal + restricciones lineales = Programación Lineal (resuelta con Simplex o puntos interiores).",
    "pasos": "Maximizar Z = 30x + 50y con desigualdades lineales es la definición exacta de Programación Lineal.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Una fábrica desea maximizar su ganancia Z = 30x + 50y sujeta a límites de materia prima y horas máquina expresados como desigualdades lineales. ¿Qué técnica matemática modela y resuelve exactamente este problema?",
      "opts": [
        "Programación lineal (ej. método Simplex)",
        "Agrupamiento jerárquico aglomerativo",
        "Análisis de componentes principales (PCA)"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La programación lineal optimiza (maximiza o minimiza) una función objetivo lineal sujeta a un conjunto de restricciones lineales."
    }
  },
  {
    "tema": "Optimización combinatoria: Algoritmos genéticos (metaheurísticas)",
    "area": "inteligente",
    "concepto": "Los algoritmos genéticos imitan la evolución natural: Selección (sobreviven los más aptos), Cruce (combinan genes de padres) y Mutación (pequeños cambios aleatorios).",
    "regla": "Mutación = diversidad y escape de óptimos locales.",
    "pasos": "Sin mutación la población se vuelve idéntica y se estanca en un óptimo local.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En un algoritmo genético aplicado a optimización combinatoria, ¿cuál es el propósito del operador de mutación?",
      "opts": [
        "Introducir diversidad aleatoria en la población para evitar quedar atrapado en óptimos locales",
        "Eliminar las restricciones del problema",
        "Garantizar convergencia en exactamente una iteración"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Mientras la selección y el cruce explotan buenas soluciones existentes, la mutación explora nuevas regiones del espacio de búsqueda evitando convergencia prematura."
    }
  },
  {
    "tema": "Minería de datos: Métodos de selección de variables (Filter vs Wrapper)",
    "area": "inteligente",
    "concepto": "A diferencia de PCA (que extrae variables combinadas), la selección de variables elige un subconjunto de las características originales, mejorando interpretabilidad y reduciendo ruido.",
    "regla": "Filter = estadística rápida, independiente del modelo. Wrapper = evalúa subconjuntos usando el propio modelo. Embedded = selecciona durante el entrenamiento (ej. Lasso, árboles).",
    "pasos": "Filter = independiente del algoritmo; Wrapper = envuelve y entrena el algoritmo para medir desempeño.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál es la diferencia principal entre un método de selección de variables tipo Filter y uno tipo Wrapper?",
      "opts": [
        "Filter evalúa atributos con medidas estadísticas independientes del modelo, mientras que Wrapper evalúa subconjuntos entrenando el algoritmo predictivo",
        "Filter siempre crea variables nuevas sintéticas como PCA",
        "Wrapper no requiere etiquetas ni datos de entrenamiento"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Los métodos Filter (correlación, chi-cuadrada, ganancia de información) son rápidos e independientes del clasificador; los Wrapper (Forward/Backward Selection) son más costosos pero optimizan el desempeño del modelo específico."
    }
  },
  {
    "tema": "Cómputo distribuido: Comunicación por paso de mensajes (MPI) vs memoria compartida",
    "area": "inteligente",
    "concepto": "En un servidor multinúcleo los hilos comparten RAM (OpenMP / hilos POSIX). En un clúster de varias computadoras en red, cada máquina tiene su propia RAM y deben comunicarse por mensajes.",
    "regla": "Memoria compartida = OpenMP / hilos. Memoria distribuida (clúster) = Paso de mensajes (MPI).",
    "pasos": "Nodos con memoria física independiente -> Paso de mensajes (MPI).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En un clúster de cómputo distribuido donde cada nodo posee su propia memoria física independiente, ¿qué paradigma de comunicación se utiliza para intercambiar datos entre procesos de distintos nodos?",
      "opts": [
        "Paso de mensajes (como MPI)",
        "Variables globales en memoria compartida sin red",
        "Interrupciones locales del reloj de un solo núcleo"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "En sistemas de memoria distribuida no existe un espacio físico de direcciones común, por lo que los procesos se coordinan enviando y recibiendo mensajes explícitos (ej. MPI_Send / MPI_Recv)."
    }
  },
  {
    "tema": "Cómputo paralelo: Procesos e hilos y condiciones de carrera",
    "area": "inteligente",
    "concepto": "Si dos hilos leen contador=5 al mismo tiempo, ambos suman 1 y escriben 6, se pierde un incremento. Eso es una condición de carrera.",
    "regla": "Acceso concurrente sin sincronización a recurso compartido mutable = Condición de carrera (Race Condition).",
    "pasos": "Resultados impredecibles por acceso simultáneo sin candado = Condición de carrera.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Cuando múltiples hilos de un programa paralelo leen y modifican simultáneamente un mismo contador en memoria compartida sin sincronización, produciendo resultados impredecibles, ocurre:",
      "opts": [
        "Una condición de carrera (race condition)",
        "Una fragmentación interna de disco",
        "Un error de sintaxis en tiempo de compilación"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El resultado depende del entrelazado no determinista de ejecución de los hilos; se previene protegiendo la sección crítica con mutex, semáforos u operaciones atómicas."
    }
  },
  {
    "tema": "Reactivo de innovación (inline choice): Distancia euclidiana y clasificación KNN",
    "area": "inteligente",
    "concepto": "La distancia euclidiana mide la similitud geométrica entre vectores de características y es la métrica clásica de KNN.",
    "regla": "d = √(Σ (xᵢ − yᵢ)²). En KNN con K=1 gana la clase del vecino con menor distancia.",
    "pasos": "Diferencias: (4−1)=3 y (6−2)=4 -> triángulo 3-4-5 -> distancia = 5. Menor distancia = 2 -> clase Roja.",
    "reactivo_ejemplo": {
      "tipo": "inline_choice",
      "q": "En un problema de reconocimiento de patrones, la distancia euclidiana entre los vectores A = (1, 2) y B = (4, 6) es {{0}}. Si al clasificar un nuevo objeto con KNN (K = 1) sus vecinos más cercanos están a distancia 2 (clase Roja) y distancia 5 (clase Azul), el algoritmo asignará la clase {{1}}.",
      "opts": [
        "5 y Roja"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": [
        {
          "opts": [
            "3",
            "5",
            "7",
            "25"
          ],
          "a": 1
        },
        {
          "opts": [
            "Roja",
            "Azul",
            "Indeterminada",
            "Un promedio de ambas"
          ],
          "a": 0
        }
      ],
      "why": "d(A,B) = √[(4−1)² + (6−2)²] = √(9 + 16) = √25 = 5. Con K=1, KNN asigna la etiqueta del vecino más próximo (menor distancia = 2 -> clase Roja)."
    }
  },
  {
    "tema": "Reactivo de innovación (order): Secuencia del proceso KDD",
    "area": "inteligente",
    "concepto": "La minería de datos es solo una etapa dentro del proceso integral KDD para convertir datos crudos en conocimiento accionable.",
    "regla": "Orden KDD: Selección -> Preprocesamiento -> Transformación -> Minería -> Evaluación/Interpretación.",
    "pasos": "Primero se eligen los datos, luego se limpian, se transforman al formato del modelo, se minan patrones y finalmente se evalúan.",
    "reactivo_ejemplo": {
      "tipo": "order",
      "q": "Ordene cronológicamente las cinco etapas del proceso KDD (Knowledge Discovery in Databases) desde los datos crudos hasta el conocimiento útil.",
      "opts": [
        "Selección de datos relevantes desde las fuentes",
        "Preprocesamiento y limpieza (ruido, duplicados y valores faltantes)",
        "Transformación y reducción (normalización, ingeniería de características)",
        "Minería de datos (aplicación de algoritmos para extraer patrones)",
        "Interpretación y evaluación de los patrones obtenidos"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": [
        0,
        1,
        2,
        3,
        4
      ],
      "huecos": null,
      "why": "El flujo estándar KDD definido por Fayyad sigue exactamente: Selección -> Preprocesamiento -> Transformación -> Minería de datos -> Interpretación/Evaluación."
    }
  },
  {
    "tema": "Reactivo de innovación (choice): Mitigación del sobreajuste (Overfitting)",
    "area": "inteligente",
    "concepto": "El sobreajuste ocurre cuando el modelo memoriza ruido del conjunto de entrenamiento y pierde capacidad de generalizar a datos nuevos.",
    "regla": "Combatir overfitting: regularización (L1/L2), Dropout, Early Stopping, más datos y poda/menor complejidad.",
    "pasos": "Descarta acciones que aumenten memorización (más capas/épocas sin control) y elige regularización y más datos.",
    "reactivo_ejemplo": {
      "tipo": "choice2",
      "q": "Una red neuronal profunda alcanza 99% de exactitud en entrenamiento pero solo 68% en validación. Seleccione las DOS técnicas adecuadas para reducir este sobreajuste (overfitting).",
      "opts": [
        "Aplicar regularización (L1/L2) y/o Dropout durante el entrenamiento",
        "Incrementar la cantidad y diversidad de datos de entrenamiento (o usar aumento de datos y validación cruzada)",
        "Aumentar drásticamente el número de capas y neuronas sin regularización",
        "Entrenar durante muchas más épocas sobre el mismo conjunto pequeño hasta lograr pérdida cero",
        "Eliminar el conjunto de validación para usar esos datos sin evaluar generalización"
      ],
      "a": 0,
      "correctas": [
        0,
        1
      ],
      "orden_correcto": null,
      "huecos": null,
      "why": "La regularización/Dropout restringe la complejidad efectiva del modelo y más datos diversos mejoran la generalización. Aumentar capacidad o épocas sin control empeora el overfitting."
    }
  },
  {
    "tema": "Reactivo de innovación (inline choice): Etapas de un sistema de inferencia difusa",
    "area": "inteligente",
    "concepto": "La lógica difusa permite razonar con conceptos graduales (ej. temperatura \"tibia\") mapeando valores reales al intervalo [0, 1].",
    "regla": "Crisp -> Difuso = Fuzzificación. Difuso -> Crisp (centroide) = Defuzzificación.",
    "pasos": "Asocia la entrada a funciones de membresía con fuzzificación y la salida numérica final con defuzzificación.",
    "reactivo_ejemplo": {
      "tipo": "inline_choice",
      "q": "En un controlador de lógica difusa tipo Mamdani, el proceso que transforma una entrada numérica exacta (crisp) en grados de pertenencia mediante funciones de membresía se llama {{0}}, mientras que la etapa final que convierte el conjunto difuso agregado en un valor numérico concreto de salida (por ejemplo, usando el centroide) se llama {{1}}.",
      "opts": [
        "fuzzificación y defuzzificación"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": [
        {
          "opts": [
            "fuzzificación",
            "defuzzificación",
            "backpropagation",
            "normalización Z-Score"
          ],
          "a": 0
        },
        {
          "opts": [
            "fuzzificación",
            "defuzzificación",
            "tokenización",
            "agrupamiento jerárquico"
          ],
          "a": 1
        }
      ],
      "why": "Un sistema difuso sigue el flujo: entrada crisp -> fuzzificación -> motor de inferencia (reglas SI-ENTONCES) -> defuzzificación -> salida crisp."
    }
  },
  {
    "tema": "Reactivo de innovación (choice): Propiedades de heurísticas en búsqueda A*",
    "area": "inteligente",
    "concepto": "A* combina el costo ya recorrido g(n) con una estimación optimista h(n) hacia la meta.",
    "regla": "Admisible: h(n) ≤ h*(n). Consistente: h(n) ≤ c(n,n') + h(n'). Consistencia implica admisibilidad.",
    "pasos": "Descarta sobreestimación, ignorar g(n) (eso es Greedy Best-First) y confundir h=0 con DFS.",
    "reactivo_ejemplo": {
      "tipo": "choice2",
      "q": "Respecto al algoritmo de búsqueda informada A* con función f(n) = g(n) + h(n), seleccione las DOS afirmaciones correctas.",
      "opts": [
        "Si la heurística h(n) es admisible (nunca sobreestima el costo real restante), A* en búsqueda en árbol garantiza encontrar la solución óptima",
        "Si h(n) es consistente (cumple h(n) ≤ c(n, n') + h(n')), entonces también es admisible y garantiza optimalidad en búsqueda en grafos",
        "Si h(n) sobreestima el costo real por un factor de 10, A* sigue garantizando siempre el camino óptimo",
        "A* ignora el costo acumulado g(n) y solo evalúa h(n)",
        "Cuando h(n) = 0 para todo nodo, A* se comporta exactamente igual que búsqueda en profundidad (DFS)"
      ],
      "a": 0,
      "correctas": [
        0,
        1
      ],
      "orden_correcto": null,
      "huecos": null,
      "why": "Una heurística admisible asegura optimalidad en árboles y una consistente (que implica admisibilidad) asegura optimalidad en grafos sin reexpandir nodos. Si h(n)=0, A* equivale a búsqueda de costo uniforme/Dijkstra, no a DFS."
    }
  },
  {
    "tema": "Reactivo de innovación (order): Ciclo evolutivo de un Algoritmo Genético",
    "area": "inteligente",
    "concepto": "Los algoritmos genéticos son metaheurísticas inspiradas en la evolución natural para explorar espacios de búsqueda enormes.",
    "regla": "Ciclo genético: Inicializar -> Evaluar fitness -> Seleccionar -> Cruzar/Mutar -> Reemplazar.",
    "pasos": "No puedes seleccionar sin evaluar fitness primero, ni cruzar sin haber seleccionado padres.",
    "reactivo_ejemplo": {
      "tipo": "order",
      "q": "Ordene secuencialmente las etapas principales de una iteración de un Algoritmo Genético para optimización combinatoria.",
      "opts": [
        "Generar la población inicial de individuos (cromosomas candidatos)",
        "Evaluar la aptitud (fitness) de cada individuo según la función objetivo",
        "Seleccionar los padres con mejor aptitud (ej. ruleta o torneo)",
        "Aplicar operadores de cruce (crossover) y mutación para crear descendencia",
        "Formar la nueva generación y repetir hasta cumplir el criterio de paro"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": [
        0,
        1,
        2,
        3,
        4
      ],
      "huecos": null,
      "why": "Todo algoritmo genético sigue el ciclo evolutivo: población inicial -> evaluación de fitness -> selección -> cruce y mutación -> reemplazo generacional."
    }
  },
  {
    "tema": "Multirreactivo (Cómputo inteligente): Cálculo de Precisión y Recall en matriz de confusión",
    "area": "inteligente",
    "concepto": "La matriz de confusión permite calcular métricas específicas para la clase positiva que revelan el desempeño real más allá de la exactitud global.",
    "regla": "Precisión = VP/(VP+FP) | Recall = VP/(VP+FN) | Exactitud = (VP+VN)/Total.",
    "pasos": "Sustituye VP=40, FP=10, FN=10: tanto Precisión como Recall dan 40/50 = 0.80.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Con base en la matriz de confusión del caso, ¿cuál es el valor de Precisión (Precision) y Sensibilidad (Recall) para la clase fraude?",
      "opts": [
        "Precisión = 0.80 y Recall = 0.80",
        "Precisión = 0.98 y Recall = 0.80",
        "Precisión = 0.40 y Recall = 0.94"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Precisión = VP / (VP + FP) = 40 / (40 + 10) = 0.80. Recall = VP / (VP + FN) = 40 / (40 + 10) = 0.80. (0.98 corresponde a la Exactitud global = 980/1000)."
    }
  },
  {
    "tema": "Multirreactivo (Cómputo inteligente): Paradoja de la exactitud en clases desbalanceadas",
    "area": "inteligente",
    "concepto": "En datasets desbalanceados (fraude, diagnóstico médico, intrusiones), la exactitud enmascara fallos graves sobre la clase minoritaria.",
    "regla": "Clases desbalanceadas -> priorizar Recall, Precisión y F1-Score (no confiar solo en Accuracy).",
    "pasos": "Calcula qué pasaría si el modelo dijera \"no fraude\" a todo: acertaría 950/1000 = 95%, pero fallaría 100% de los fraudes.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Por qué en este problema de detección de fraude (5% positivos, 95% negativos) la exactitud global (Accuracy) por sí sola es una métrica insuficiente?",
      "opts": [
        "Porque un modelo trivial que clasifique todas las transacciones como legítimas obtendría 95% de exactitud sin detectar ningún fraude (Recall = 0%)",
        "Porque la exactitud solo puede calcularse en algoritmos de agrupamiento no supervisado",
        "Porque la exactitud siempre devuelve valores mayores a 1 cuando hay muchos verdaderos negativos"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Con clases desbalanceadas (95% negativos), predecir siempre la clase mayoritaria logra 95% de exactitud siendo completamente inútil; por ello se usan Precisión, Recall, F1-Score o AUC-PR."
    }
  },
  {
    "tema": "Replicación de datos: intersección de cuórums",
    "area": "inteligente",
    "concepto": "Un cuórum es el conjunto de réplicas cuya participación exige una operación. Los conjuntos de lectura y escritura pueden solaparse aunque consulten nodos distintos.",
    "regla": "Si N es el número de réplicas, R el tamaño del cuórum de lectura y W el de escritura, R + W > N garantiza una intersección.",
    "pasos": "Con N = 5 y W = 3, resuelve R + 3 > 5. El menor entero que cumple la desigualdad es 3.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Un registro se replica en cinco nodos. Una escritura se confirma cuando tres réplicas la almacenan. ¿Cuántas réplicas distintas como mínimo debe consultar una lectura para que al menos una pertenezca al conjunto que confirmó la escritura?",
      "opts": [
        "Dos réplicas",
        "Cuatro réplicas",
        "Tres réplicas"
      ],
      "a": 2,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Fuera del grupo de tres réplicas que confirmó la escritura quedan dos. Una lectura de dos podría consultar solo esas dos. Toda selección de tres incluye al menos una del grupo de escritura."
    }
  },
  {
    "tema": "Comprensión lectora: Identificación de la idea central",
    "area": "lenguaje",
    "concepto": "La idea central es la tesis principal que el autor defiende en todo el párrafo. No es un detalle secundario ni una frase aislada, sino la conclusión que engloba todo el mensaje.",
    "regla": "Estrategia EGEL para idea central: descarta opciones demasiado absolutistas (\"la única causa\"), falsas o que sean solo un dato secundario (ej. \"los rurales usan menos\").",
    "pasos": "El autor dice: conectar no basta; la brecha real son las habilidades y el acompañamiento.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál es la idea central del texto?",
      "opts": [
        "El acceso a internet es la única causa de la brecha digital",
        "La brecha digital también depende de habilidades y acompañamiento, no solo de conectividad",
        "Los estudiantes rurales usan menos internet que los urbanos"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El texto contrasta acceso igual con usos distintos y atribuye la diferencia a habilidades y acompañamiento."
    }
  },
  {
    "tema": "Comprensión lectora: Inferencia lógica",
    "area": "lenguaje",
    "concepto": "Una inferencia es una deducción lógica no dicha con palabras exactas, pero que se desprende inevitablemente de las premisas planteadas por el autor.",
    "regla": "Si el autor demostró que tener antena no resolvió el problema porque faltaban habilidades y acompañamiento, la solución lógica debe incluir esa capacitación.",
    "pasos": "Deducción directa de la causa raíz: Conectividad + Capacitación.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Del texto se infiere que la solución más completa sería:",
      "opts": [
        "Instalar más antenas de internet en zonas rurales",
        "Acompañar la conectividad con formación en habilidades digitales",
        "Prohibir el uso de internet para entretenimiento"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Si la diferencia está en habilidades y acompañamiento, la política debe cubrir ambos factores."
    }
  },
  {
    "tema": "Estructura textual: Marcadores discursivos de contraste",
    "area": "lenguaje",
    "concepto": "La fórmula retórica \"no X, sino Y\" se llama estructura adversativa excluyente: sirve para rechazar una creencia común equivocada (X) y sustituirla de inmediato por la causa verdadera (Y).",
    "regla": "\"No... sino...\" = refutar una suposición errónea y posicionar la afirmación correcta.",
    "pasos": "Rechaza el acceso como causa y precisa que la causa son las habilidades.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "La expresión \"no estaba en el acceso, sino en las habilidades\" cumple la función de:",
      "opts": [
        "Corregir una idea previa y precisar la causa real",
        "Resumir el objetivo del estudio",
        "Introducir un ejemplo que ilustra el acceso"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La estructura \"no… sino…\" descarta la explicación esperada y propone la verdadera."
    }
  },
  {
    "tema": "Redacción indirecta: Dequeísmo",
    "area": "lenguaje",
    "concepto": "El dequeísmo es el vicio de meter \"de\" antes de \"que\" cuando el verbo no lo pide (ej. decir *\"creo de que\"* o *\"pienso de que\"*).",
    "regla": "Truco infalible de Ceneval: sustituye todo lo que sigue al verbo por \"ESO\" y haz la pregunta: \"¿Qué pienso?\" -> \"Pienso ESO\" (correcto: pienso que). Si dijeras \"¿De qué pienso?\" sonaría disparatado.",
    "pasos": "Pensar algo (no pensar de algo) -> \"Pienso que\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál oración está redactada correctamente?",
      "opts": [
        "Pienso de que el examen será difícil.",
        "Pienso que el examen será difícil.",
        "Pienso de que el examen será difícil de aprobar."
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El verbo \"pensar\" no rige la preposición \"de\": se dice \"pienso que\"."
    }
  },
  {
    "tema": "Concordancia gramatical: Verbos impersonales (Haber)",
    "area": "lenguaje",
    "concepto": "Cuando el verbo \"haber\" expresa existencia (\"hay gente\"), es impersonal: NO tiene sujeto. Lo que le sigue (\"muchas personas\") es objeto directo, no sujeto, por lo que el verbo JAMÁS se pluraliza.",
    "regla": "Regla de oro de Ceneval: \"Había\", \"hubo\" y \"habrá\" SIEMPRE van en singular. Decir *\"habían personas\"* o *\"hubieron problemas\"* es un error gramatical grave.",
    "pasos": "Haber impersonal siempre en singular: \"Había muchas personas\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál oración presenta concordancia correcta?",
      "opts": [
        "Habían muchas personas en la sala.",
        "Había muchas personas en la sala.",
        "Hubieron muchas personas en la sala."
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Con el verbo haber impersonal, el verbo se mantiene en singular: \"había muchas personas\"."
    }
  },
  {
    "tema": "Conectores lógicos: Conectores de contraste y concesión",
    "area": "lenguaje",
    "concepto": "El conector lógico debe reflejar la relación semántica real entre las ideas: 1) \"aunque\" introduce una objeción que no impide el hecho (concesivo/contraste), 2) \"por lo tanto\" es consecuencia, 3) \"porque\" es causa.",
    "regla": "Aprobar sin estudiar es una contradicción o contraste superado -> conector concesivo \"aunque\".",
    "pasos": "No es consecuencia ni causa; es una relación de contraste = \"aunque\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Complete correctamente: \"Aprobó el examen, ___ no había estudiado lo suficiente.\"",
      "opts": [
        "aunque",
        "por lo tanto",
        "porque"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La relación es de contraste, no de consecuencia ni de causa."
    }
  },
  {
    "tema": "Ortografía de grafías dudosas: \"A través\"",
    "area": "lenguaje",
    "concepto": "La locución preposicional \"a través\" siempre se escribe en dos palabras separadas, con \"s\" final y con tilde en la \"é\" por ser palabra aguda terminada en s.",
    "regla": "\"A través\": siempre separado, siempre con \"s\", siempre con tilde en la \"é\". (\"Travesía\" deriva de \"través\", de la misma familia léxica).",
    "pasos": "Descarta las opciones con \"z\" o pegadas: la única válida es \"A través\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál opción está escrita correctamente?",
      "opts": [
        "A travéz de la ventana",
        "A través de la ventana",
        "Atravez de la ventana"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La forma correcta es \"a través\", con acento en la e y separada."
    }
  },
  {
    "tema": "Puntuación: Enumeraciones y conjunción copulativa",
    "area": "lenguaje",
    "concepto": "En español, los elementos de una lista se separan con comas, pero el último elemento se enlaza con la conjunción \"y\" (o \"e\"), la cual reemplaza a la coma. No se usa la coma oxford del inglés en enumeraciones simples.",
    "regla": "Estructura correcta: A, B y C. No se pone coma antes de la \"y\" en listas simples, ni se pone coma entre el verbo y el primer elemento.",
    "pasos": "Forma limpia: \"Compré pan, leche y café.\"",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Qué oración está puntuada correctamente?",
      "opts": [
        "Compré pan, leche y café.",
        "Compré pan, leche, y café.",
        "Compré, pan, leche y café."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "En una enumeración, la conjunción \"y\" sustituye a la coma final del último elemento."
    }
  },
  {
    "tema": "Registro lingüístico: Registro formal en correo académico",
    "area": "lenguaje",
    "concepto": "La comunicación profesional y académica exige adecuar el registro: respeto a la jerarquía, fórmulas de cortesía condicional (\"¿podría...?\"), fórmulas de agradecimiento y tratamiento formal.",
    "regla": "En el EGEL descarta siempre opciones con tuteo informal (\"oye\", \"pásame\"), imperativos agresivos o coloquialismos.",
    "pasos": "Tono respetuoso y formal con fórmula de cortesía: \"¿Podría compartirme el archivo, por favor?\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En un correo a un profesor, ¿cuál opción usa el registro adecuado?",
      "opts": [
        "Oye, ¿me pasas el archivo?",
        "¿Podría compartirme el archivo, por favor?",
        "Pásame el archivo ya."
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El registro formal académico requiere cortesía y tratamiento de usted."
    }
  },
  {
    "tema": "Ortografía: Los cuatro \"porqués\"",
    "area": "lenguaje",
    "concepto": "\"Porqué\" (junto y con tilde) es un sustantivo sinónimo de \"la razón\", \"el motivo\" o \"la causa\", y va precedido de un artículo (el porqué, un porqué).",
    "regla": "1) porqué = sustantivo (\"el motivo\"). 2) por qué = pregunta (\"¿Por qué viniste?\"). 3) porque = respuesta o causa (\"Vine porque quise\"). 4) por que = relativo (\"la razón por [la] que vino\").",
    "pasos": "Lleva artículo \"el\" y equivale a \"el motivo\" -> \"el porqué\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿En cuál oración \"porqué\" está usado correctamente?",
      "opts": [
        "No entiendo el porqué de su decisión.",
        "No entiendo porqué tomó esa decisión.",
        "No entiendo el por qué de su decisión."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "\"Porqué\" es sustantivo y lleva artículo: \"el porqué\". Como interrogativo se escribe \"por qué\"."
    }
  },
  {
    "tema": "Tipología textual: Propósito comunicativo persuasivo",
    "area": "lenguaje",
    "concepto": "Los textos argumentativos (como un ensayo, editorial o propuesta técnica) tienen como función principal convencer o persuadir al lector de que la postura defendida es la correcta.",
    "regla": "Narrativo = contar una historia en el tiempo. Descriptivo = decir cómo es algo. Argumentativo = persuadir o convencer con razones.",
    "pasos": "\"Convencer / adoptar una postura\" = Persuadir mediante argumentos.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El propósito de un texto que busca convencer al lector de adoptar una postura es:",
      "opts": [
        "Narrar una secuencia de hechos",
        "Persuadir mediante argumentos",
        "Describir un objeto con detalle"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La función persuasiva o apelativa busca influir en la opinión del receptor con razones."
    }
  },
  {
    "tema": "Sintaxis: Uso indebido del gerundio de posterioridad",
    "area": "lenguaje",
    "concepto": "El gerundio puede expresar simultaneidad, sucesión inmediata o una consecuencia lógica. Aquí median varios días y ninguno de los dos hechos explica el otro.",
    "regla": "Cuando las acciones están separadas y carecen de vínculo lógico, usa verbos conjugados para expresar la secuencia.",
    "pasos": "Localiza qué ocurrió el lunes y qué ocurrió el viernes. Verifica que la redacción preserve ese orden.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Una técnica entregó un informe el lunes. El viernes se inscribió en un curso ajeno al informe. ¿Qué oración expresa con claridad esa cronología?",
      "opts": [
        "El lunes entregó el informe, inscribiéndose el viernes en el curso.",
        "El lunes entregó el informe y el viernes se inscribió en el curso.",
        "Habiéndose inscrito el viernes en el curso, entregó el informe el lunes anterior."
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Los verbos coordinados expresan dos acciones independientes en el orden indicado. El gerundio compuesto de la tercera opción invierte la relación temporal."
    }
  },
  {
    "tema": "Comprensión lectora técnica: Tesis en ciberseguridad",
    "area": "lenguaje",
    "concepto": "La tesis es la conclusión imperativa a la que llega el texto: el mensaje principal que el autor quiere que te lleves a casa.",
    "regla": "Fíjate en las oraciones conclusivas de cierre: \"la transición a la criptografía poscuántica no puede postergarse\".",
    "pasos": "La urgencia de migrar hoy ante la captura preventiva de datos = Tesis central.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál es la tesis central defendida por el autor?",
      "opts": [
        "La migración a estándares criptográficos poscuánticos debe iniciarse de inmediato para mitigar el almacenamiento preventivo de datos",
        "Las computadoras cuánticas actuales ya han descifrado todos los algoritmos de curvas elípticas",
        "El algoritmo de Shor es una amenaza teórica que no afectará a los bancos comerciales"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El autor enfatiza que aunque las máquinas tarden, la transición es urgente hoy porque los atacantes ya capturan tráfico cifrado."
    }
  },
  {
    "tema": "Comprensión lectora técnica: Inferencia en texto cuántico",
    "area": "lenguaje",
    "concepto": "La técnica de ataque mencionada se llama \"Harvest Now, Decrypt Later\" (Cosecha hoy, descifra después). La deducción lógica es que cualquier secreto que deba durar 10 o 20 años está en riesgo hoy.",
    "regla": "Una inferencia no inventa datos extravagantes (como teléfonos cuánticos), sino que extiende la consecuencia lógica del texto.",
    "pasos": "Deducción válida: datos capturados hoy perderán confidencialidad futura.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "A partir del texto, se infiere lógicamente que:",
      "opts": [
        "La información confidencial con valor a largo plazo capturada hoy perderá su secreto en el futuro si no se protege",
        "El algoritmo de Shor no funciona con números primos",
        "Las computadoras cuánticas sustituirán a los teléfonos móviles en el corto plazo"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Si los atacantes almacenan tráfico hoy para descifrarlo mañana, los datos cuya vigencia supere ese lapso quedarán expuestos."
    }
  },
  {
    "tema": "Comprensión lectora: Propósito comunicativo en Inteligencia Artificial",
    "area": "lenguaje",
    "concepto": "Para identificar el propósito comunicativo, pregúntate: \"¿Para qué escribió esto el autor?\". En este caso, desmonta el mito de la neutralidad de la IA para encender una alarma ética sobre el sesgo.",
    "regla": "El autor critica la supuesta neutralidad (\"es una quimera\") y exige auditorías activas -> Propósito de advertencia.",
    "pasos": "Advertir sobre los sesgos inscritos en los datos de entrenamiento.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El propósito comunicativo del fragmento es:",
      "opts": [
        "Advertir sobre el riesgo de perpetuar sesgos históricos mediante modelos de IA no auditados",
        "Promover el despido de profesionales de recursos humanos para abaratar costos",
        "Demostrar que los algoritmos matemáticos son intrínsecamente infalibles y neutros"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El autor expone un caso real de sesgo algorítmico para alertar sobre la necesidad de auditar los datos de entrenamiento."
    }
  },
  {
    "tema": "Comprensión lectora: Significado en contexto",
    "area": "lenguaje",
    "concepto": "En el lenguaje culto y académico, \"quimera\" significa algo que se imagina o promete como posible pero que en realidad es una ilusión irrealizable.",
    "regla": "Sustituye la palabra por la opción: \"La neutralidad matemática es una ilusión inalcanzable si...\". Tiene perfecto sentido.",
    "pasos": "Quimera = ilusión o sueño imposible en este contexto.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En el texto, la palabra \"quimera\" se utiliza en el sentido de:",
      "opts": [
        "Una ilusión o fantasía inalcanzable",
        "Un algoritmo matemático altamente optimizado",
        "Un monstruo mitológico que destruye servidores"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "\"Quimera\" se usa en sentido figurado para señalar que la neutralidad matemática absoluta es un mito irrealizable."
    }
  },
  {
    "tema": "Redacción indirecta: Corrección de dequeísmo",
    "area": "lenguaje",
    "concepto": "Verbos transitivos como señalar, indicar, concluir, pensar, opinar o creer rigen complemento directo (¿Qué señaló? Señaló QUE...). Anteponerles \"de\" constituye dequeísmo.",
    "regla": "Aplica el truco de sustitución por \"eso\": \"¿Qué señaló el líder?\" -> \"Señaló eso\" (no *\"de eso\"*). La preposición \"de\" sobra.",
    "pasos": "La opción correcta sin dequeísmo es: \"Señaló que el servidor...\"",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Seleccione la oración que evita el vicio del dequeísmo:",
      "opts": [
        "El líder técnico señaló que el servidor superaba la capacidad de memoria.",
        "El líder técnico señaló de que el servidor superaba la capacidad de memoria.",
        "El líder técnico concluyó de que el código no era óptimo."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El verbo \"señalar\" es transitivo y rige complemento directo sin la preposición \"de\" (\"señaló que...\")."
    }
  },
  {
    "tema": "Redacción indirecta: Corrección de queísmo",
    "area": "lenguaje",
    "concepto": "El queísmo es el error contrario al dequeísmo: consiste en BORRAR la preposición \"de\" en verbos que sí la necesitan a la fuerza (como acordarse de, darse cuenta de, percatarse de, estar seguro de).",
    "regla": "Prueba infalible: ¿De qué se percató el equipo? -> Se percató DE que... Quitar el \"de\" es queísmo incorrecto.",
    "pasos": "Percatarse DE algo -> \"Se percató de que\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Seleccione la oración redactada correctamente que evita el queísmo:",
      "opts": [
        "El equipo se percató de que la base de datos estaba desincronizada.",
        "El equipo se percató que la base de datos estaba desincronizada.",
        "El equipo se percató en que la base de datos estaba desincronizada."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El verbo pronominal \"percatarse\" exige obligatoriamente la preposición \"de\" (percatarse de algo); omitirla es queísmo."
    }
  },
  {
    "tema": "Concordancia gramatical: Sustantivos colectivos",
    "area": "lenguaje",
    "concepto": "Según el DPD (§4.7), cuando el sujeto es un sustantivo colectivo en singular sin complemento \"de + plural\" (ej. \"el equipo\", \"el personal\", \"la plantilla\"), el verbo debe ir siempre en singular.",
    "regla": "Sustantivo colectivo singular sin complemento plural -> verbo estrictamente en singular: \"El equipo técnico aprobó\".",
    "pasos": "Aunque un equipo se componga de varias personas, gramaticalmente \"El equipo\" es singular -> \"aprobó\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál oración presenta concordancia correcta entre sujeto y verbo?",
      "opts": [
        "El equipo técnico aprobó las pruebas de seguridad antes del despliegue.",
        "El equipo técnico aprobaron las pruebas de seguridad antes del despliegue.",
        "El equipo técnico han aprobado ayer las pruebas de seguridad."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Un sustantivo colectivo singular sin complemento plural (\"El equipo técnico\") exige obligatoriamente el verbo en singular (\"aprobó\")."
    }
  },
  {
    "tema": "Concordancia gramatical: Verbo impersonal \"Haber\"",
    "area": "lenguaje",
    "concepto": "En «hubo varios intentos», la cantidad de intentos no cambia la forma del verbo impersonal.",
    "regla": "Para expresar existencia se escribe «había tres servidores», «ha habido averías» o «habrá dos convocatorias».",
    "pasos": "Descarta inmediatamente cualquier opción que use \"hubieron\" o \"habían\" de existencia.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Identifique la oración redactada correctamente:",
      "opts": [
        "Hubo varios intentos fallidos antes de desplegar el parche.",
        "Hubieron varios intentos fallidos antes de desplegar el parche.",
        "Habían habido varios intentos fallidos en el servidor."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "En el sentido de existir u ocurrir, haber es impersonal y se conjuga en tercera persona del singular, también en tiempos compuestos."
    }
  },
  {
    "tema": "Sintaxis: Corrección del gerundio de posterioridad",
    "area": "lenguaje",
    "concepto": "Una coordinación permite asignar una fecha distinta a cada acción. El gerundio compuesto «habiendo sido reparado» normalmente indica una acción anterior al verbo principal.",
    "regla": "Si el informe pide dos predicados conjugados, identifica el verbo de cada predicado y verifica su orden temporal.",
    "pasos": "Comprueba que se narre primero la falla y después la reparación.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Qué opción narra, mediante dos verbos conjugados, la falla del servidor y su reparación dos días después?",
      "opts": [
        "El servidor falló durante la madrugada y fue reparado dos días después por el equipo.",
        "El servidor falló durante la madrugada, siendo reparado dos días después por el equipo.",
        "El servidor falló durante la madrugada, habiendo sido reparado dos días después."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "«Falló» y «fue reparado» sitúan cada hecho en su momento. Las otras versiones introducen la reparación con un gerundio."
    }
  },
  {
    "tema": "Sintaxis: oraciones de relativo y relaciones temporales",
    "area": "lenguaje",
    "concepto": "Una oración de relativo puede precisar el contenido de un documento. Un gerundio puede expresar una acción simultánea o aparecer en otras construcciones admitidas, como «una foto del equipo trabajando».",
    "regla": "Para precisar qué documento se publica, busca una subordinada que describa ese sustantivo.",
    "pasos": "Identifica «manual» y busca qué parte de la frase indica lo que el manual explica.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Qué redacción emplea una oración de relativo para especificar el contenido del manual?",
      "opts": [
        "Se publicó un manual que explica los protocolos de respaldo.",
        "El equipo explicó los protocolos mientras publicaba el manual.",
        "Se explicaron los protocolos después de publicar el manual."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La subordinada «que explica los protocolos de respaldo» modifica directamente a «un manual». Las otras dos opciones expresan cuándo ocurrió una acción."
    }
  },
  {
    "tema": "Conectores discursivos: Marcadores de contraste (Sin embargo)",
    "area": "lenguaje",
    "concepto": "El párrafo contrapone una virtud (\"tiempo lineal\") con una desventaja (\"mucha memoria\"). Por tanto, el conector debe ser adversativo o de oposición.",
    "regla": "Contraste = \"sin embargo\", \"no obstante\", \"en cambio\". Consecuencia = \"por consiguiente\", \"por lo tanto\", \"en consecuencia\".",
    "pasos": "Relación de oposición entre velocidad y memoria = \"sin embargo\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Complete el enunciado con el conector de contraste adecuado: \"El algoritmo propuesto procesa los grafos en tiempo lineal; ___, requiere una cantidad considerable de memoria auxiliar.\"",
      "opts": [
        "sin embargo",
        "por consiguiente",
        "en consecuencia"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "\"Sin embargo\" introduce una limitación o contraste respecto a la ventaja previamente expuesta."
    }
  },
  {
    "tema": "Conectores discursivos: Causa vs Consecuencia",
    "area": "lenguaje",
    "concepto": "La segunda oración explica el MOTIVO por el cual se tomó la decisión. Se necesita un conector causal (\"porque\", \"ya que\", \"puesto que\", \"dado que\").",
    "regla": "Efecto (cancelado) + CONECTOR CAUSAL (\"porque\") + Causa (vulnerabilidades). \"Por lo tanto\" y \"de modo que\" son consecutivos, no causales.",
    "pasos": "Introduce la causa del problema = \"porque\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Complete correctamente con el conector de causa: \"El despliegue fue cancelado ___ se detectaron vulnerabilidades críticas en la librería de autenticación.\"",
      "opts": [
        "porque",
        "por lo tanto",
        "de modo que"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "\"Porque\" introduce la causa o motivo directo por el cual se canceló el despliegue."
    }
  },
  {
    "tema": "Homófonos ortográficos: \"Sino\" vs \"Si no\"",
    "area": "lenguaje",
    "concepto": "1) \"Sino\" (pegado): conjunción adversativa que sustituye una opción negada por otra (\"No A, sino B\"). 2) \"Si no\" (separado): condicional \"si\" seguido del adverbio de negación \"no\" (\"Si no estudias, repruebas\").",
    "regla": "Truco: Si puedes meter \"en caso de que no\", se escribe SEPARADO (\"Si no instalas\" = \"En caso de que no instales\"). Si contrapone alternativas tras \"no\", va PEGADO (\"No Java, sino Kotlin\").",
    "pasos": "Contraste entre dos lenguajes tras \"no\" = \"sino\" junto.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál oración utiliza correctamente la forma \"sino\"?",
      "opts": [
        "No eligió desarrollar en Java, sino en Kotlin.",
        "No podrás compilar sino instalas el compilador.",
        "Sino tienes credenciales, el sistema denegará el acceso."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "\"Sino\" es conjunción adversativa tras negación; \"si no\" expresa una condición negativa (si no instalas)."
    }
  },
  {
    "tema": "Ortografía: \"Por qué\" interrogativo indirecto",
    "area": "lenguaje",
    "concepto": "Aunque una pregunta no lleve signos ¿?, si el sentido de la oración indaga el motivo (pregunta indirecta), se escribe \"por qué\" en dos palabras y con tilde en la e.",
    "regla": "Interrogativa directa o indirecta = \"por qué\" (separado y con tilde). Causal = \"porque\" (junto sin tilde). Sustantivo = \"el porqué\" (junto con tilde).",
    "pasos": "Preguntó el motivo = interrogación indirecta = \"por qué\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál oración utiliza la grafía adecuada para una interrogación indirecta?",
      "opts": [
        "El auditor preguntó por qué no se habían aplicado los parches de seguridad.",
        "El auditor preguntó porque no se habían aplicado los parches de seguridad.",
        "El auditor preguntó porqué no se habían aplicado los parches de seguridad."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "En preguntas indirectas (sin signos de interrogación pero con sentido interrogativo), se escribe \"por qué\" separado y con tilde."
    }
  },
  {
    "tema": "Ortografía: \"Asimismo\" vs \"A sí mismo\"",
    "area": "lenguaje",
    "concepto": "1) \"Asimismo\" (o \"así mismo\", pegado o en dos palabras): adverbio que significa \"también\" o \"además\". 2) \"A sí mismo\" (tres palabras): reflexivo referido a uno mismo (\"se engaña a sí mismo\", \"se evalúa a sí mismo\").",
    "regla": "Si equivale a \"a él mismo\", se escribe en tres palabras: \"a sí mismo\".",
    "pasos": "El robot se reconfigura a él mismo = \"a sí mismo\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿En cuál oración está empleado correctamente \"a sí mismo\"?",
      "opts": [
        "El robot móvil se reconfigura a sí mismo tras detectar una colisión.",
        "El robot móvil a sí mismo puede volar en exteriores.",
        "A sí mismo, el sistema genera respaldos cada doce horas."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "\"A sí mismo\" es una construcción reflexiva que recae sobre el propio sujeto (a él mismo)."
    }
  },
  {
    "tema": "Acentuación diacrítica: \"Dé\" vs \"De\"",
    "area": "lenguaje",
    "concepto": "La tilde diacrítica distingue palabras idénticas con significados diferentes: \"dé\" con tilde es una conjugación del verbo DAR; \"de\" sin tilde es la preposición común.",
    "regla": "Verbo DAR = \"dé\" (con tilde). Preposición = \"de\" (sin tilde).",
    "pasos": "\"Que nos dé permisos\" = verbo dar = lleva tilde.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál oración utiliza correctamente la tilde diacrítica en la forma verbal \"dé\"?",
      "opts": [
        "Solicitamos al administrador que nos dé los permisos de lectura.",
        "El archivo dé configuración fue modificado sin autorización.",
        "El código dé fuente abierta fue revisado por la comunidad."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "\"Dé\" lleva tilde cuando proviene del verbo dar; \"de\" sin tilde es la preposición."
    }
  },
  {
    "tema": "Acentuación diacrítica: \"Más\" vs \"Mas\"",
    "area": "lenguaje",
    "concepto": "1) \"Más\" con tilde = adverbio de cantidad (\"quiero más café\", \"más memoria\"). 2) \"Mas\" sin tilde = conjunción adversativa equivalente a \"pero\" (\"quiso hacerlo, mas no pudo\").",
    "regla": "Si lo puedes sustituir por \"pero\", va SIN tilde (\"mas\"). Si indica aumento o suma, va CON tilde (\"más\").",
    "pasos": "\"intentó recuperar el disco, PERO los sectores estaban dañados\" = \"mas\" sin tilde.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Identifique la oración donde \"mas\" sin tilde está utilizado correctamente:",
      "opts": [
        "El equipo intentó recuperar el disco, mas los sectores estaban dañados.",
        "El servidor requiere mas memoria RAM para soportar la carga.",
        "No podemos aceptar mas solicitudes en esta convocatoria."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "\"Mas\" sin tilde equivale a la conjunción adversativa \"pero\"; \"más\" con tilde indica cantidad."
    }
  },
  {
    "tema": "Puntuación: Uso del punto y coma (;)",
    "area": "lenguaje",
    "concepto": "Cuando los elementos de una lista ya son largos y tienen sus propias comas internas (ej. descripciones o ubicaciones), poner solo comas crearía una ensalada confusa. El punto y coma (;) actúa como un separador jerárquico mayor.",
    "regla": "Punto y coma en enumeraciones: Elemento 1 con comas; Elemento 2 con comas; y Elemento 3.",
    "pasos": "Separa elementos extensos que ya contienen comas internas.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál oración utiliza correctamente el punto y coma para separar elementos complejos?",
      "opts": [
        "La arquitectura incluye un balanceador, en la entrada; dos servidores web, en la capa media; y un clúster de base de datos, al fondo.",
        "La arquitectura incluye; un balanceador en la entrada, dos servidores web, y una base de datos.",
        "La arquitectura; incluye un balanceador, dos servidores, y un clúster."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Se usa punto y coma para separar miembros de una enumeración que ya contienen comas internas explicativas."
    }
  },
  {
    "tema": "Puntuación: Coma antes de conjunción adversativa",
    "area": "lenguaje",
    "concepto": "Regla básica de ortografía: ante conjunciones adversativas como \"pero\", \"mas\", \"aunque\" o \"sino\", se coloca una coma inmediatamente ANTES del conector (nunca después, y nunca entre el sujeto y el verbo).",
    "regla": "Estructura correcta: [Proposición 1], pero [Proposición 2].",
    "pasos": "Coma antes de \"pero\", nunca después.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál oración presenta puntuación correcta respecto a las conjunciones adversativas?",
      "opts": [
        "El prototipo cumplió todas las pruebas unitarias, pero falló en el despliegue con alta concurrencia.",
        "El prototipo, cumplió todas las pruebas unitarias pero falló en el despliegue.",
        "El prototipo cumplió todas las pruebas unitarias pero, falló en el despliegue."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Se escribe coma antes de las conjunciones coordinantes adversativas (\"pero\", \"mas\" y \"aunque\" con valor adversativo), nunca después de ellas ni entre el sujeto y el verbo."
    }
  },
  {
    "tema": "Vicios del lenguaje: Pleonasmo y redundancia",
    "area": "lenguaje",
    "concepto": "El pleonasmo o redundancia viciosa repite innecesariamente ideas ya contenidas en el verbo: \"prever con antelación\" (prever ya implica antelación), \"volver a reiniciar de nuevo\", \"subir arriba\" o \"salir afuera\".",
    "regla": "En redacción formal elimina los modificadores redundantes: \"El sistema previó el incremento\" es claro y preciso.",
    "pasos": "Descarta \"previó con antelación\" y \"volvió a reiniciar de nuevo\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Identifique la opción que elimina la redundancia viciosa (pleonasmo):",
      "opts": [
        "El sistema previó el incremento en el flujo de paquetes.",
        "El sistema previó con antelación el incremento en el flujo de paquetes.",
        "El sistema volvió a reiniciar de nuevo el servicio web."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "\"Prever\" ya significa ver o anticipar con antelación; agregar \"con antelación\" (o \"volver a reiniciar de nuevo\") es un pleonasmo vicioso."
    }
  },
  {
    "tema": "Vicios del lenguaje: Ambigüedad o anfibología",
    "area": "lenguaje",
    "concepto": "La anfibología es la ambigüedad de una frase que permite dos o más interpretaciones distintas. Decir \"su oficina\" deja al lector con la duda de si la oficina pertenecía al cliente o al ingeniero.",
    "regla": "Una redacción técnica de calidad no debe admitir dobles lecturas: debe precisar los posesivos y sujetos.",
    "pasos": "Busca la opción que aclare de manera unívoca quién es el dueño de la oficina.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál opción elimina la ambigüedad sintáctica (anfibología) de la frase \"El ingeniero vio al cliente cuando salía de su oficina\"?",
      "opts": [
        "Cuando el cliente salía de la oficina del ingeniero, este lo vio.",
        "El ingeniero vio al cliente saliendo de su oficina apresuradamente.",
        "El cliente fue visto saliendo por el ingeniero de su oficina."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La frase original no aclara de quién era la oficina (¿del cliente o del ingeniero?); la opción correcta desambigua explícitamente."
    }
  },
  {
    "tema": "Registro formal: Cierre en reporte técnico institucional",
    "area": "lenguaje",
    "concepto": "Un reporte para un comité directivo o un cliente corporativo exige tratamiento formal de tercera persona o plural institucional (\"quedamos a su disposición\"), evitando diminutivos (\"mensajito\") o frases de café (\"espero que les haya gustado\").",
    "regla": "Registro formal = lenguaje institucional, objetivo, respetuoso y sobrio.",
    "pasos": "Fórmula institucional impecable: \"Quedamos a su entera disposición...\"",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "En el cierre de un dictamen técnico de auditoría dirigido al Comité Directivo, ¿cuál fórmula refleja el registro adecuado?",
      "opts": [
        "Quedamos a su entera disposición para cualquier aclaración respecto a las recomendaciones emitidas.",
        "Cualquier duda que tengan ahí me mandan un mensajito por el chat.",
        "Espero que les haya gustado el reporte y nos vemos en la junta."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Mantiene un registro formal institucional, profesional y respetuoso, sin familiaridades coloquiales."
    }
  },
  {
    "tema": "Precisión léxica: Verbos técnicos vs palabras comodín",
    "area": "lenguaje",
    "concepto": "Las palabras comodín (verbos como \"hacer\", \"poner\", \"tener\", o sustantivos como \"cosa\", \"algo\") denotan pobreza de vocabulario en ingeniería. La precisión léxica exige usar el verbo exacto que corresponde a la acción técnica.",
    "regla": "Sustituye \"hacer una auditoría\" por \"ejecutar\", \"practicar\" o \"realizar una auditoría\".",
    "pasos": "Verbo técnico formal y preciso = \"ejecutará\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Seleccione la opción con mayor precisión léxica que sustituye adecuadamente al verbo comodín en \"El equipo va a hacer una auditoría de seguridad\":",
      "opts": [
        "El equipo ejecutará una auditoría de seguridad.",
        "El equipo pondrá una auditoría de seguridad.",
        "El equipo tendrá una auditoría de seguridad."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "\"Ejecutar\", \"practicar\" o \"realizar\" son verbos precisos para una auditoría técnica; \"hacer\" o \"poner\" son coloquiales y vagos."
    }
  },
  {
    "tema": "Cohesión textual: Uso de anáfora y pronombres demostrativos",
    "area": "lenguaje",
    "concepto": "La cohesión textual conecta oraciones sin repetir como loro las mismas palabras. Se usan mecanismos anafóricos (sinónimos conceptuales, hiperónimos o pronombres) para referirse a lo dicho antes con variedad léxica.",
    "regla": "Anáfora conceptual: sustituir \"un error de sintaxis\" por un hiperónimo preciso como \"Esta anomalía\" o \"Dicho fallo\".",
    "pasos": "Fluidez y variedad con sinónimo anafórico = \"Esta anomalía\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Identifique la opción que mantiene una adecuada cohesión textual evitando la repetición viciosa: \"El compilador detectó un error de sintaxis en la línea 40. ___ impidió la generación del código binario ejecutable.\"",
      "opts": [
        "Esta anomalía",
        "El compilador detectó que dicho compilador",
        "El error del error"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El sintagma anafórico \"Esta anomalía\" sustituye con precisión y elegancia a \"un error de sintaxis\", garantizando fluidez sin redundancias."
    }
  },
  {
    "tema": "Comprensión lectora (Literario - Cuento): Identificación de información",
    "area": "lenguaje",
    "concepto": "En comprensión lectora literaria, las preguntas de identificación piden ubicar un dato explícito sin agregar suposiciones externas.",
    "regla": "Regresa al texto y verifica el hecho literal antes de descartar distractores plausibles.",
    "pasos": "Busca la causa explícita mencionada en la segunda oración: el cierre de la estación de tren.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Según el cuento, ¿qué acontecimiento provocó que el relojero dejara de dar cuerda al reloj de la vitrina?",
      "opts": [
        "La jubilación del relojero tras cuarenta años de oficio",
        "El cierre de la estación de tren frente a su taller",
        "Una avería irreparable en el péndulo principal"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El texto señala explícitamente que dejó de dar cuerda al reloj de la vitrina \"el día que cerraron la estación de tren frente a su taller\"."
    }
  },
  {
    "tema": "Comprensión lectora (Literario - Cuento): Interpretación simbólica",
    "area": "lenguaje",
    "concepto": "La interpretación literaria requiere traducir metáforas y lenguaje figurado al sentido profundo que cobran dentro del relato.",
    "regla": "En cuentos y ensayos literarios, descarta lecturas literales absurdas y busca el significado simbólico coherente con todo el pasaje.",
    "pasos": "Contrasta \"rieles\" (ritmo externo del tren) con \"memoria de quienes se quedan\" (arraigo comunitario).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Qué significa la frase \"el tiempo del pueblo ya no corría por rieles, sino por la memoria de quienes decidían quedarse\"?",
      "opts": [
        "Que los habitantes habían olvidado cómo leer la hora",
        "Que la vida del lugar ya no estaba marcada por la prisa del tren, sino por el arraigo y los recuerdos de su comunidad",
        "Que el relojero planeaba mudarse a otra ciudad ferroviaria"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El relojero usa una metáfora para contrastar el ritmo mecánico del ferrocarril con la permanencia afectiva y la memoria colectiva del pueblo."
    }
  },
  {
    "tema": "Comprensión lectora (Literario - Cuento): Evaluación de la forma y el contenido",
    "area": "lenguaje",
    "concepto": "Evaluar la forma y el contenido implica explicar por qué el autor incluyó un recurso, dato o contraste dentro de la estructura del texto.",
    "regla": "Pregúntate siempre: \"¿qué efecto pierde el texto si quito esa frase?\". Aquí se perdería el contraste central.",
    "pasos": "Puntualidad extrema + \"Sin embargo\" + detener el reloj = recurso de contraste narrativo.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Con qué propósito narrativo menciona el autor que el relojero llevaba \"cuarenta años sin atrasarse un solo minuto\"?",
      "opts": [
        "Para contrastar su puntualidad histórica con la decisión simbólica de detener el reloj tras el cierre de la estación",
        "Para demostrar que los relojes antiguos requerían mantenimiento diario",
        "Para criticar la impuntualidad de los ferrocarriles locales"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Establecer primero su precisión obsesiva intensifica el contraste y el peso simbólico del gesto de detener el reloj de la vitrina."
    }
  },
  {
    "tema": "Comprensión lectora (Literario - Ensayo): Identificación de postura",
    "area": "lenguaje",
    "concepto": "El ensayo literario combina reflexión personal, tono argumentativo y recursos estilísticos para defender una postura.",
    "regla": "En identificación, localiza el listado exacto de condiciones que el texto atribuye al fenómeno preguntado.",
    "pasos": "Revisa la última oración: pausas, relecturas y discusión crítica con el autor.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Según el ensayo, ¿qué exige la comprensión de las ideas complejas?",
      "opts": [
        "Lectura diagonal y resúmenes breves",
        "Pausas, relecturas y reflexión crítica frente al autor",
        "Aumentar la velocidad de lectura para ganar productividad"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El autor afirma explícitamente que las ideas complejas \"exigen pausas, relecturas y ese silencio incómodo donde el lector discute con el autor\"."
    }
  },
  {
    "tema": "Comprensión lectora (Literario - Ensayo): Interpretación global",
    "area": "lenguaje",
    "concepto": "La tesis de un ensayo es la afirmación central que une la crítica inicial con la conclusión final.",
    "regla": "Descarta posturas extremas que el autor no propuso (como \"prohibir resúmenes\").",
    "pasos": "Une el contraste inicial (lentitud vs. inmediatez) con la conclusión (necesaria para ideas complejas).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál es la tesis central que defiende el ensayo?",
      "opts": [
        "La lectura pausada y crítica es indispensable para comprender ideas complejas, pese a la cultura actual de la inmediatez",
        "Los resúmenes breves deberían prohibirse en las universidades",
        "La lectura rápida es superior para analizar argumentos filosóficos"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El ensayo reivindica la lectura lenta frente a la cultura de la inmediatez porque solo la pausa permite asimilar y debatir ideas complejas."
    }
  },
  {
    "tema": "Comprensión lectora (Literario - Ensayo): Evaluación mediante ejemplo plausible",
    "area": "lenguaje",
    "concepto": "En CENEVAL, las preguntas de evaluación piden conectar la idea del texto con una situación concreta fuera del texto.",
    "regla": "El ejemplo correcto debe cumplir TODOS los rasgos clave defendidos por el autor, no contradecirlos.",
    "pasos": "Busca la situación con relectura, pausa y discusión crítica (objeciones al margen).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál de las siguientes situaciones ejemplifica mejor la práctica que promueve el autor?",
      "opts": [
        "Un estudiante que lee solo las conclusiones de cinco artículos en diez minutos antes de clase",
        "Una lectora que subraya un capítulo, anota objeciones al margen y vuelve a leer los pasajes difíciles antes de formarse una postura",
        "Un lector que escucha audiolibros al doble de velocidad mientras responde mensajes"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Subrayar, anotar objeciones y releer pasajes difíciles materializa la pausa, la relectura y el diálogo crítico con el autor."
    }
  },
  {
    "tema": "Comprensión lectora (Participación social - Convocatoria): Identificación de requisitos",
    "area": "lenguaje",
    "concepto": "Las convocatorias son textos normativos de participación social donde cada requisito, fecha límite y medio de entrega actúa como filtro eliminatorio.",
    "regla": "Verifica SIEMPRE los cuatro filtros: quién participa, qué documentos entrega, por qué medio y hasta qué día/hora.",
    "pasos": "Descarta envío por correo (prohibido) y envío a las 19:00 h (fuera de hora); queda la primera opción.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál de los siguientes aspirantes cumple íntegramente con los requisitos y condiciones de la convocatoria?",
      "opts": [
        "Un estudiante con promedio de 8.7 que sube los tres documentos al portal oficial el 14 de octubre",
        "Una estudiante con promedio de 9.2 que envía su protocolo completo por correo electrónico el 10 de octubre",
        "Un egresado con promedio de 9.0 que sube su expediente al portal el 15 de octubre a las 19:00 h"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Cumple el promedio mínimo (8.7 ≥ 8.5), el medio obligatorio (portal oficial), la documentación completa y el plazo (antes del 15 de octubre a las 18:00 h)."
    }
  },
  {
    "tema": "Comprensión lectora (Participación social - Convocatoria): Interpretación de cláusula",
    "area": "lenguaje",
    "concepto": "En textos administrativos y convocatorias, el vocabulario jurídico-administrativo define derechos y límites precisos.",
    "regla": "Inapelable = fallo definitivo, sin posibilidad de apelación o revisión posterior.",
    "pasos": "Asocia \"in-\" (negación) + \"apelar\" (impugnar) = no admite impugnación.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Que los resultados sean \"inapelables\" implica que:",
      "opts": [
        "Los aspirantes pueden solicitar una segunda revisión hasta el 15 de noviembre",
        "La decisión del comité evaluador es definitiva y no admite impugnación",
        "Solo se publicarán los nombres de quienes obtuvieron promedio de 10"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "\"Inapelable\" significa que no existe recurso o instancia para recurrir o modificar el fallo emitido."
    }
  },
  {
    "tema": "Comprensión lectora (Participación social - Convocatoria): Evaluación de propósito",
    "area": "lenguaje",
    "concepto": "Evaluar el contenido de una convocatoria consiste en entender la lógica institucional detrás de cada requisito.",
    "regla": "Relaciona al emisor (municipio) con la condición (problemática comunitaria) para deducir la razón coherente.",
    "pasos": "Beca municipal + proyecto comunitario = retorno e impacto social en la localidad.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Por qué la convocatoria exige que el protocolo esté orientado a \"resolver una problemática comunitaria\"?",
      "opts": [
        "Para asegurar que el financiamiento público municipal genere impacto social directo en la localidad",
        "Para limitar la participación únicamente a estudiantes de sociología",
        "Para sustituir la constancia de estudios vigente"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Al tratarse de una beca municipal, vincular el proyecto tecnológico con una problemática comunitaria garantiza beneficio directo para los habitantes del municipio."
    }
  },
  {
    "tema": "Comprensión lectora (Participación social - Nota informativa): Identificación de datos",
    "area": "lenguaje",
    "concepto": "La nota informativa responde a qué, quién, cuándo, dónde, cómo y por qué, integrando frecuentemente posturas de distintos actores.",
    "regla": "Distingue con cuidado qué dijo la autoridad y qué dijo el sector ciudadano o crítico.",
    "pasos": "Ubica el sujeto \"Organizaciones ciudadanas\" y lee la cláusula introducida por \"aunque advirtieron...\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "De acuerdo con la nota informativa, ¿qué reserva expresaron las organizaciones ciudadanas?",
      "opts": [
        "Que la aplicación debería tener un costo de suscripción",
        "Que publicar datos de ocupación no bastará si no aumenta la frecuencia de los trenes",
        "Que los sensores solo se instalaron en los autobuses urbanos"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El último enunciado indica que las organizaciones advirtieron que la medida será insuficiente si no se incrementa la frecuencia de los trenes."
    }
  },
  {
    "tema": "Comprensión lectora (Participación social - Nota informativa): Interpretación",
    "area": "lenguaje",
    "concepto": "Una nota informativa bien redactada mantiene objetividad periodística y presenta múltiples voces relevantes.",
    "regla": "Hechos concretos + atribución de fuentes (\"De acuerdo con...\") + contraste de posturas = tono informativo y equilibrado.",
    "pasos": "El texto informa datos y recoge dos puntos de vista sin adjetivos propagandísticos ni burla.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál es el tono predominante del texto?",
      "opts": [
        "Informativo y equilibrado, al presentar tanto el anuncio oficial como una observación crítica",
        "Publicitario, enfocado en vender la aplicación móvil",
        "Satírico, orientado a ridiculizar el transporte público"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La nota expone hechos verificables (fecha, número de estaciones, monto) y contrasta la versión institucional con la postura ciudadana sin emitir juicios personales del reportero."
    }
  },
  {
    "tema": "Comprensión lectora (Participación social - Nota informativa): Evaluación de contenido",
    "area": "lenguaje",
    "concepto": "Evaluar la inclusión de una fuente en una nota periodística exige identificar su función en el equilibrio informativo.",
    "regla": "Las voces críticas en una nota contextualizan alcances y limitaciones sin desmentir datos que no cuestionaron.",
    "pasos": "Las organizaciones no niegan el costo ni la app; señalan el límite práctico (falta de más trenes).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Por qué es pertinente incluir la postura de las organizaciones ciudadanas al cierre de la nota?",
      "opts": [
        "Porque aporta una perspectiva crítica que contextualiza el alcance real de la inversión pública",
        "Porque contradice el costo de 12 millones reportado por la dirección",
        "Porque demuestra que la aplicación móvil no funciona en horas pico"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Incluir una voz externa evita que la nota sea un mero boletín oficial y muestra los límites prácticos de la solución tecnológica."
    }
  },
  {
    "tema": "Comprensión lectora (Estudio - Reseña académica): Identificación de metodología",
    "area": "lenguaje",
    "concepto": "Una reseña académica resume el contenido, la metodología y ofrece una valoración crítica (fortalezas y limitaciones) de una obra.",
    "regla": "Ubica los marcadores metodológicos (\"A partir de...\", \"mediante...\") para responder preguntas de identificación.",
    "pasos": "Lee la segunda oración: análisis comparado de doce casos en América Latina.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Qué base empírica utilizó la autora del libro reseñado para sustentar sus conclusiones?",
      "opts": [
        "Una encuesta telefónica a programadores europeos",
        "El análisis comparado de doce casos en América Latina",
        "Experimentos de laboratorio con redes neuronales cuánticas"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La reseña indica literalmente que las conclusiones parten \"del análisis comparado de doce casos en América Latina\"."
    }
  },
  {
    "tema": "Comprensión lectora (Estudio - Reseña académica): Interpretación de valoración crítica",
    "area": "lenguaje",
    "concepto": "La estructura concesiva \"Aunque [fortaleza], [limitación]\" es clásica en reseñas académicas para expresar juicios matizados.",
    "regla": "Identifica ambos polos de la oración concesiva: el mérito reconocido y el área de oportunidad señalada.",
    "pasos": "Mérito: rigor y claridad. Limitación: poca profundidad en explicabilidad técnica.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál es la valoración global del reseñador sobre la obra?",
      "opts": [
        "La descalifica por completo por carecer de casos reales",
        "Reconoce su solidez empírica y claridad, pero señala como limitación la escasa profundidad en soluciones técnicas de explicabilidad",
        "Afirma que es un manual exclusivamente dirigido a matemáticos puros"
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El cierre combina un elogio (\"sobresale por su rigor empírico y claridad expositiva\") con una crítica puntual (\"dedica poco espacio a las soluciones técnicas de explicabilidad\")."
    }
  },
  {
    "tema": "Comprensión lectora (Estudio - Reseña académica): Evaluación mediante caso análogo",
    "area": "lenguaje",
    "concepto": "Las preguntas de evaluación en el ámbito de estudio piden reconocer un caso del mundo real que encarne el fenómeno descrito en la lectura.",
    "regla": "Busca el ejemplo que refleje tanto la causa (sesgo en datos) como la consecuencia (opacidad ante el afectado).",
    "pasos": "Rechazo sesgado por código postal + imposibilidad de explicar el criterio = problema exacto del libro.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál situación ilustra directamente la problemática central analizada en el libro?",
      "opts": [
        "Un sistema automático rechaza sistemáticamente solicitudes de crédito de ciertos códigos postales sin que el banco pueda explicar al cliente el criterio exacto del rechazo",
        "Un servidor web se cae durante una venta nocturna por falta de memoria RAM",
        "Una empresa actualiza su software contable para cumplir con nuevas facturas electrónicas"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Combina los dos elementos centrales del libro: reproducción de sesgos históricos (por código postal) y opacidad que impide impugnar o conocer el criterio del rechazo."
    }
  },
  {
    "tema": "Redacción indirecta (Comunicativa): Protocolo de proyecto de investigación",
    "area": "lenguaje",
    "concepto": "En la dimensión comunicativa de Redacción Indirecta debes elegir el texto cuyo registro (formal/impersonal) y estructura correspondan al género solicitado.",
    "regla": "Protocolo de investigación = tercera persona o modo impersonal, sin marcas de oralidad (\"bueno\", \"la verdad\", \"qué onda\", \"oigan\").",
    "pasos": "Descarta inmediatamente opciones con muletillas orales o tuteo.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Un estudiante redacta el planteamiento del problema para su protocolo de proyecto de investigación de tesis. ¿Cuál fragmento utiliza el registro y estilo adecuados para este género?",
      "opts": [
        "Y bueno, la verdad es que casi nadie entiende por qué los alumnos reprueban cálculo, así que quiero investigar qué onda con eso.",
        "Considerando los índices de reprobación registrados en los últimos tres ciclos, la presente investigación busca determinar los factores académicos asociados al bajo rendimiento en cálculo diferencial.",
        "Oigan, sería padrísimo que entre todos averigüemos por qué tantos chavos truenan la materia de cálculo en primer semestre."
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Un protocolo de investigación exige registro formal, objetividad, precisión terminológica y estilo impersonal (\"la presente investigación busca determinar...\")."
    }
  },
  {
    "tema": "Redacción indirecta (Comunicativa): Artículo de divulgación científica",
    "area": "lenguaje",
    "concepto": "El artículo de divulgación científica traduce conocimiento riguroso a un público amplio sin caer en vulgarismos ni en jerga exclusiva de especialistas.",
    "regla": "Divulgación científica = precisión + claridad accesible (ni excesivamente hermético ni coloquial/sensacionalista).",
    "pasos": "Descarta la fórmula ultraespecializada (espacio de Hilbert) y el tono sensacionalista (\"magia negra\").",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Una revista dirigida al público general solicita un párrafo inicial para un artículo de divulgación científica sobre computación cuántica. ¿Cuál opción cumple mejor el propósito comunicativo?",
      "opts": [
        "Mientras una computadora tradicional procesa información en bits que valen 0 o 1, una computadora cuántica aprovecha propiedades de la física subatómica para explorar múltiples estados en paralelo, lo que abre nuevas posibilidades en medicina y materiales.",
        "Sea H un espacio de Hilbert complejo de dimensión 2ⁿ con operadores unitarios hermíticos sobre el producto tensorial de qubits entrelazados.",
        "Las compus cuánticas están súper locas porque hacen magia negra con los electrones y van a hackear todo mañana mismo."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La divulgación científica busca rigor conceptual explicado con lenguaje accesible y claro para público no especialista, evitando tanto el tecnicismo impenetrable como el sensacionalismo coloquial."
    }
  },
  {
    "tema": "Redacción indirecta (Comunicativa): Carta de exposición de motivos",
    "area": "lenguaje",
    "concepto": "La carta de exposición de motivos pertenece al ámbito de participación social/académica y busca persuadir mediante méritos, objetivos claros y formalidad.",
    "regla": "Evita argumentos personales irrelevantes, urgencias informales o coloquialismos (\"me urge\", \"dar chance\").",
    "pasos": "Elige el fragmento que conecta trayectoria previa con objetivos académicos en tono formal.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Un egresado redacta una carta de exposición de motivos para postularse a una maestría en Ciencias de la Computación. ¿Cuál fragmento es el más adecuado para este género?",
      "opts": [
        "Solicito mi ingreso al programa de maestría debido a que mi experiencia en análisis de datos y mi interés en el aprendizaje automático se alinean con las líneas de investigación del departamento.",
        "Me urge que me acepten en la maestría porque ahorita no tengo trabajo y mis papás dicen que debo seguir estudiando.",
        "Les mando este recado para ver si me dan chance de entrar a su posgrado, ya que me caen muy bien los profesores."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Una carta de exposición de motivos debe presentar argumentos académicos y profesionales pertinentes con registro formal y respetuoso."
    }
  },
  {
    "tema": "Redacción indirecta (Comunicativa): Editorial de periódico",
    "area": "lenguaje",
    "concepto": "A diferencia de la nota informativa (solo hechos) o la carta formal, el editorial argumenta una opinión institucional sobre un asunto público (\"la editorial\" se refiere a una casa editora).",
    "regla": "Editorial de periódico = postura argumentada y crítica sobre un tema de interés público en tono formal.",
    "pasos": "Identifica el texto que emite una valoración argumentada sobre una ley reciente.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál de los siguientes fragmentos corresponde a las características comunicativas de un editorial de periódico?",
      "opts": [
        "La reciente aprobación de la ley de protección de datos personales representa un avance necesario; sin embargo, sin un organismo autónomo con presupuesto suficiente, la norma corre el riesgo de convertirse en letra muerta.",
        "Ayer a las 14:00 horas se inauguró la feria estatal del libro con la asistencia de 400 personas y diez casas editoriales.",
        "Estimado comité: adjunto mi currículum vitae para participar en la vacante de editor junior publicada el lunes."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El editorial periodístico expresa la postura institucional y argumentada de un medio sobre un tema de actualidad, combinando análisis y valoración crítica."
    }
  },
  {
    "tema": "Redacción indirecta (Comunicativa): Convocatoria institucional",
    "area": "lenguaje",
    "concepto": "La convocatoria tiene una estructura convencional: emisor institucional + verbo performativo (\"convoca\") + destinatarios + objeto + bases.",
    "regla": "Busca el formato institucional completo y objetivo; descarta invitaciones informales o textos de otro género (como ensayo).",
    "pasos": "\"La Facultad... convoca a... conforme a las siguientes bases\" es la fórmula exacta del género.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Una universidad necesita publicar el encabezado de una convocatoria para un concurso de programación. ¿Cuál redacción cumple mejor con la claridad y estructura de este género?",
      "opts": [
        "La Facultad de Ingeniería convoca a estudiantes inscritos en licenciatura a participar en el XII Concurso Anual de Programación, que se celebrará el 20 de noviembre conforme a las siguientes bases.",
        "Si te gusta programar y no tienes nada que hacer en noviembre, cáele al concurso que estamos armando en el auditorio.",
        "En este ensayo analizaremos por qué los concursos de programación han cobrado relevancia pedagógica en la última década."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Identifica claramente al organismo convocante, a la población objetivo, el evento, la fecha y remite a las bases en tono institucional."
    }
  },
  {
    "tema": "Redacción indirecta (Comunicativa): Reseña académica",
    "area": "lenguaje",
    "concepto": "La reseña académica no es una constancia administrativa ni un anuncio publicitario: informa y evalúa críticamente una publicación.",
    "regla": "Síntesis del contenido + juicio crítico balanceado = Reseña académica.",
    "pasos": "Descarta la constancia y el anuncio comercial; elige la valoración balanceada de la obra.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál fragmento cumple adecuadamente con el propósito comunicativo de una reseña académica?",
      "opts": [
        "En esta obra, el autor sintetiza con claridad los fundamentos de la arquitectura de computadoras; no obstante, la ausencia de ejercicios resueltos dificulta su uso como guía de autoestudio.",
        "Por medio de la presente, hago constar que el alumno cursó satisfactoriamente la asignatura de Arquitectura de Computadoras.",
        "¡No te pierdas este increíble libro que cambiará tu vida informática para siempre! ¡Cómpralo hoy con descuento!"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Una reseña académica describe brevemente el contenido de la obra y ofrece una evaluación crítica fundamentada de sus aciertos y limitaciones."
    }
  },
  {
    "tema": "Redacción indirecta: concordancia de género y número",
    "area": "lenguaje",
    "concepto": "En «el catálogo y la revista», los dos sustantivos forman conjuntamente el sujeto de «quedaron».",
    "regla": "Cuando un adjetivo predicativo se aplica a dos nombres coordinados de distinto género, usa el masculino plural.",
    "pasos": "Comprueba primero el número de «quedaron» y luego el género y el número de «encuadernados».",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "El catálogo y la revista se enviaron al mismo taller. ¿Qué oración concuerda con ambos documentos?",
      "opts": [
        "El catálogo y la revista quedaron encuadernados.",
        "El catálogo y la revista quedaron encuadernadas.",
        "El catálogo y la revista quedó encuadernado."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El sujeto coordinado exige un verbo plural. El participio se refiere a dos sustantivos de distinto género y toma el masculino plural."
    }
  },
  {
    "tema": "Redacción indirecta (Ortográfica): Tilde diacrítica en monosílabos (mí/mi, tú/tu, él/el, sé/se)",
    "area": "lenguaje",
    "concepto": "La tilde diacrítica distingue «sé», forma de saber o ser, de «se», pronombre. También distingue «tú», pronombre, de «tu», posesivo.",
    "regla": "Reconoce la función de cada palabra antes de decidir si lleva tilde.",
    "pasos": "Sustituye «sé» por «conozco» y el grupo «tu manuscrito» por «el manuscrito tuyo» para identificar las funciones.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Una editora quiere indicar que conoce la fecha de entrega del manuscrito. ¿Qué mensaje emplea correctamente las tildes?",
      "opts": [
        "Ya se que tú manuscrito llega el martes.",
        "Ya sé que tu manuscrito llega el martes.",
        "Ya sé que tú manuscrito llega el martes."
      ],
      "a": 1,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "«Sé» expresa lo que sabe la editora. El posesivo «tu» acompaña al sustantivo «manuscrito» y se escribe sin tilde."
    }
  },
  {
    "tema": "Redacción indirecta (Gramatical y semántica): Cohesión léxico-semántica",
    "area": "lenguaje",
    "concepto": "La cohesión léxico-semántica garantiza que las ideas se conecten con marcadores lógicos adecuados y sin repetir información innecesariamente.",
    "regla": "Causa (falló el respaldo) -> Consecuencia lógica (en consecuencia, se activó recuperación). Nunca encadenes conectores contradictorios (\"además, aunque por lo tanto\").",
    "pasos": "Descarta la redundancia y la cadena rota de conectores; elige la relación causa-efecto limpia.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Seleccione la oración que presenta mayor coherencia y cohesión semántica:",
      "opts": [
        "El sistema de respaldo falló durante la tormenta; en consecuencia, el equipo activó el protocolo de recuperación de datos.",
        "El sistema de respaldo falló durante la tormenta; sin embargo, el equipo activó el protocolo de recuperación porque falló el sistema.",
        "El sistema de respaldo falló durante la tormenta; además, aunque por lo tanto el protocolo se activó."
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El conector consecutivo \"en consecuencia\" enlaza con lógica causa-efecto el fallo con la activación del protocolo, sin redundancias ni acumulación contradictoria de conectores."
    }
  },
  {
    "tema": "Comprensión lectora (Estudio - Artículo divulgativo): Identificación de causa principal",
    "area": "lenguaje",
    "concepto": "Los reactivos de identificación de información evalúan la localización precisa de datos explícitos en el texto.",
    "regla": "Busca el conector causal exacto en la lectura (\"responde principalmente a...\") y no agregues información externa.",
    "pasos": "Ubica la oración sobre la causa principal y contrasta literalmente con las tres opciones.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "De acuerdo con el texto, ¿cuál es la causa principal del aumento de temperatura nocturna en las ciudades?",
      "opts": [
        "El reemplazo de áreas verdes por superficies como asfalto y concreto que retienen y liberan calor lentamente",
        "La falta de pintura blanca en los edificios residenciales de las zonas rurales",
        "El exceso de lluvia que enfría rápidamente los drenajes subterráneos"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El segundo enunciado señala explícitamente que el fenómeno \"responde principalmente a la sustitución de vegetación por asfalto y concreto, materiales que absorben radiación solar durante el día y la liberan lentamente por la noche\"."
    }
  },
  {
    "tema": "Comprensión lectora (Estudio - Artículo divulgativo): Interpretación de ventaja comparativa",
    "area": "lenguaje",
    "concepto": "En comprensión lectora, el conector concesivo \"Aunque...\" introduce una ventaja real antes de presentar una alternativa superior o más completa.",
    "regla": "Descarta opciones extremas (\"completamente ineficaz\") que contradigan concesiones explícitas del texto.",
    "pasos": "Observa el contraste \"Aunque... inmediato y económico\" vs \"más estable y disminuye el escurrimiento pluvial\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Qué diferencia clave establece el autor entre pintar azoteas de blanco y crear corredores arbolados con pavimentos permeables?",
      "opts": [
        "Pintar azoteas da un efecto rápido y de bajo costo, mientras que los corredores y pavimentos permeables logran mayor estabilidad térmica y ayudan a mitigar inundaciones",
        "Pintar azoteas es completamente ineficaz y solo los pavimentos permeables reducen el calor",
        "Los corredores arbolados son más económicos a corto plazo que pintar azoteas"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El texto reconoce el alivio inmediato y económico de las azoteas blancas, pero contrasta esa ventaja con la mayor estabilidad térmica y el beneficio hídrico adicional de corredores arbolados y pavimentos permeables."
    }
  },
  {
    "tema": "Comprensión lectora (Estudio - Artículo divulgativo): Evaluación con caso análogo",
    "area": "lenguaje",
    "concepto": "Los reactivos de evaluación de contenido piden aplicar las ideas del texto a un escenario nuevo coherente con la evidencia presentada.",
    "regla": "Elige el escenario que reproduce los principios clave del texto sin contradecir ninguna premisa.",
    "pasos": "Conecta \"pavimentos permeables + corredores arbolados\" con \"adoquín permeable + franjas continuas de árboles\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál de las siguientes políticas municipales aplica de manera más fiel las conclusiones del texto?",
      "opts": [
        "Reemplazar estacionamientos de asfalto por adoquín permeable y plantar franjas continuas de árboles nativos en avenidas principales",
        "Sustituir los parques vecinales por techos de concreto pintados de gris oscuro",
        "Prohibir el uso de pintura clara en escuelas y hospitales públicos"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Combinar superficies permeables con arbolado urbano traslada directamente la solución integral destacada por los estudios longitudinales citados en el texto."
    }
  },
  {
    "tema": "Comprensión lectora (Literario - Crónica): Identificación de detalle narrativo",
    "area": "lenguaje",
    "concepto": "Las crónicas literarias suelen incluir aclaraciones entre guiones largos (incisos) que descartan malentendidos.",
    "regla": "Presta atención a la estructura \"no para X, sino para Y\": la respuesta literal está en Y.",
    "pasos": "Ubica el \"sino para dar cuerda...\" en la primera oración.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Según la crónica, ¿por qué abría don Anselmo su taller los domingos al amanecer?",
      "opts": [
        "Para dar cuerda y mantener en funcionamiento los relojes antiguos que nadie volvió a recoger",
        "Para vender a coleccionistas los treinta relojes olvidados por sus clientes",
        "Para limpiar el letrero del escaparate antes de recibir al público general"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El texto afirma literalmente que abría \"no para atender clientes..., sino para dar cuerda a treinta relojes antiguos que sus dueños jamás volvieron a recoger\"."
    }
  },
  {
    "tema": "Comprensión lectora (Literario - Crónica): Interpretación del motivo profundo",
    "area": "lenguaje",
    "concepto": "La interpretación en textos literarios exige distinguir la apariencia (lo que otros creen) de la motivación real revelada por el narrador.",
    "regla": "Fíjate en marcadores de contraste como \"en realidad...\": ahí reside la tesis interpretativa del relato.",
    "pasos": "Contrasta \"nostalgia\" con \"mantenía intacta la promesa\" -> compromiso y fidelidad profesional.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Qué rasgo del protagonista se destaca al final del relato frente a lo que suponían los vecinos?",
      "opts": [
        "Su sentido de fidelidad y compromiso profesional más allá de la simple nostalgia",
        "Su desconfianza hacia las familias que perdían sus recibos",
        "Su incapacidad para reparar mecanismos modernos de cuarzo"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El cierre contrapone la suposición de los vecinos (\"nostalgia\") con la realidad (\"mantenía intacta la promesa\" de entregar cada reloj funcionando si alguien regresaba)."
    }
  },
  {
    "tema": "Comprensión lectora (Literario - Crónica): Evaluación de recurso estilístico",
    "area": "lenguaje",
    "concepto": "Evaluar la forma de un texto literario consiste en identificar el efecto expresivo de metáforas, diálogos o contrastes.",
    "regla": "Una expresión figurada (\"el tiempo se oxida\") cumple una función simbólica/estilística, no un reporte químico literal.",
    "pasos": "Descarta la lectura literal científica y elige el sentido metafórico coherente con el relato.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Con qué finalidad incluye el autor la frase \"el tiempo se oxida\" en boca del relojero?",
      "opts": [
        "Para expresar de forma metafórica que el descuido y el olvido deterioran tanto los mecanismos como la memoria que representan",
        "Para demostrar un principio químico sobre la corrosión del latón por la humedad atmosférica",
        "Para indicar que los relojes antiguos ya no tenían reparación posible"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Es una metáfora que enlaza el deterioro físico del mecanismo detenido con el valor simbólico del paso del tiempo y la memoria preservada."
    }
  },
  {
    "tema": "Comprensión lectora (Participación social - Reglamento): Identificación de requisito",
    "area": "lenguaje",
    "concepto": "En textos normativos de participación social (reglamentos, convocatorias), las excepciones y condiciones están redactadas con límites exactos.",
    "regla": "Verifica sujeto exacto (\"etiqueta roja\") y condición (\"en sala\", \"máximo tres horas\").",
    "pasos": "No mezcles la regla general de préstamo a domicilio con la excepción de reserva (etiqueta roja).",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Según los lineamientos, ¿qué restricción aplica a los libros marcados con etiqueta roja?",
      "opts": [
        "Solo pueden consultarse dentro de la sala por un máximo de tres horas",
        "Pueden llevarse a domicilio hasta por siete días con credencial vigente",
        "Generan una multa económica diaria en caso de devolución tardía"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "El texto especifica que los ejemplares con etiqueta roja son de reserva y \"solo pueden consultarse en sala durante un máximo de tres horas\"."
    }
  },
  {
    "tema": "Comprensión lectora (Participación social - Reglamento): Interpretación de sanción",
    "area": "lenguaje",
    "concepto": "Interpretar cláusulas normativas implica aplicar correctamente la proporcionalidad o condición descrita al caso concreto.",
    "regla": "Aplica la regla exacta: 3 días de atraso × 2 días de suspensión = 6 días, sin costo económico.",
    "pasos": "Multiplica 3 × 2 = 6 y verifica la cláusula final \"sin aplicar multas monetarias\".",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "Si un estudiante devuelve un libro de préstamo a domicilio 3 días después de la fecha límite, ¿qué consecuencia establece el reglamento?",
      "opts": [
        "No podrá solicitar nuevos préstamos durante 6 días, sin tener que pagar dinero",
        "Deberá pagar una multa equivalente a tres días de salario mínimo",
        "Perderá permanentemente su credencial universitaria"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "La regla indica suspensión automática de 2 días por cada día de atraso (3 × 2 = 6 días) y aclara \"sin aplicar multas monetarias\"."
    }
  },
  {
    "tema": "Comprensión lectora (Participación social - Reglamento): Evaluación de intención normativa",
    "area": "lenguaje",
    "concepto": "Evaluar el propósito de una norma consiste en inferir el objetivo práctico y coherente detrás de la regla.",
    "regla": "Descarta cualquier opción que contradiga el texto (aquí no hay recaudación financiera).",
    "pasos": "Conecta \"colección de reserva\" + \"máximo tres horas en sala\" con disponibilidad compartida para múltiples estudiantes.",
    "reactivo_ejemplo": {
      "tipo": "single",
      "q": "¿Cuál es el propósito principal de restringir la colección de reserva únicamente a consulta en sala por tres horas?",
      "opts": [
        "Garantizar que libros de alta demanda permanezcan disponibles para el mayor número posible de estudiantes el mismo día",
        "Evitar que los alumnos utilicen su credencial universitaria dentro de la biblioteca",
        "Aumentar la recaudación financiera por concepto de retrasos en devoluciones"
      ],
      "a": 0,
      "correctas": null,
      "orden_correcto": null,
      "huecos": null,
      "why": "Limitar a consulta breve en sala libros de reserva asegura rotación rápida y acceso equitativo; además, el reglamento descarta explícitamente cualquier multa monetaria."
    }
  }
];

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
