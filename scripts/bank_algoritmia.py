# -*- coding: utf-8 -*-
"""
Área 1: Algoritmia (56 reactivos con lecciones desde cero)
"""

ALGORITMIA_QS = [
  # --- a01 a a36 originales enriquecidos ---
  {
    'id': 'a01', 'area': 'algoritmia', 'tema': 'Búsqueda binaria y complejidad logarítmica',
    'q': 'En un arreglo ordenado, ¿cuál es la complejidad temporal de la búsqueda binaria?',
    'opts': ['O(n)', 'O(log n)', 'O(n log n)'], 'a': 1,
    'why': 'En cada paso descarta la mitad de los elementos, por lo que el número de comparaciones crece con el logaritmo del tamaño.',
    'leccion': {
      'concepto': 'La búsqueda binaria busca un elemento partiendo a la mitad en cada paso, igual que buscar una palabra en un diccionario abriéndolo exactamente al centro.',
      'regla': 'Requisito obligatorio: el arreglo DEBE estar ordenado. Complejidad temporal promedio y peor caso: O(log n).',
      'pasos': '1. Comparar con el centro. 2. Descartar la mitad donde seguro no está. 3. Repetir: partir sucesivamente a la mitad equivale al logaritmo en base 2.'
    },
    'subarea': '1.1 Análisis y diseño de algoritmos',
  },
  {
    'id': 'a02', 'area': 'algoritmia', 'tema': 'Estructuras lineales: Pila (LIFO) vs Cola (FIFO)',
    'q': 'Una estructura en la que el último elemento en entrar es el primero en salir se denomina:',
    'opts': ['Cola', 'Pila', 'Árbol'], 'a': 1,
    'why': 'La pila es LIFO (last in, first out). La cola es FIFO.',
    'leccion': {
      'concepto': 'Imagina una pila de platos: el último plato que colocas encima es el primero que retiras. En cambio, una cola es la fila del banco: el primero que llega es el primero atendido.',
      'regla': 'Pila = LIFO (Last In, First Out). Cola = FIFO (First In, First Out).',
      'pasos': 'Identifica la regla de salida en el reactivo: "último en entrar, primero en salir" = Pila.'
    }
  },
  {
    'id': 'a03', 'area': 'algoritmia', 'tema': 'Tablas Hash y funciones hash',
    'q': 'La principal ventaja de una tabla hash es que permite:',
    'opts': ['Mantener los datos ordenados', 'Localizar un elemento por su clave en tiempo promedio O(1)', 'Recorrer los datos en orden alfabético'], 'a': 1,
    'why': 'La función hash calcula la posición del elemento, evitando recorrer la estructura completa.',
    'leccion': {
      'concepto': 'Una tabla hash usa una fórmula matemática que transforma la clave directamente en la casilla de memoria donde está guardado el dato, sin tener que buscar elemento por elemento.',
      'regla': 'La búsqueda, inserción y borrado promedio en una tabla hash se hace en tiempo constante O(1).',
      'pasos': 'La tabla hash no ordena datos; su superpoder es el acceso instantáneo O(1) mediante la clave.'
    },
    'subarea': '1.2 Estructuras de datos',
  },
  {
    'id': 'a04', 'area': 'algoritmia', 'tema': 'Recursión y caso base',
    'q': 'En un algoritmo recursivo, ¿qué elemento impide que la recursión continúe indefinidamente?',
    'opts': ['El caso base, que detiene las llamadas', 'La variable global que acumula el resultado', 'La llamada a la función dentro de sí misma'], 'a': 0,
    'why': 'Sin un caso base que corte la recursión, las llamadas se apilan hasta agotar la memoria.',
    'leccion': {
      'concepto': 'Una función recursiva se llama a sí misma para resolver un problema más pequeño. El caso base es el freno de mano: la condición donde la función responde directamente sin volverse a llamar.',
      'regla': 'Todo algoritmo recursivo necesita al menos un caso base. Sin él ocurre un Stack Overflow (desbordamiento de pila).',
      'pasos': 'Busca siempre la condición if de parada (ej. if n <= 1 return 1); ese es el caso base.'
    }
  },
  {
    'id': 'a05', 'area': 'algoritmia', 'tema': 'Algoritmos de ordenamiento: Quicksort',
    'q': '¿Qué algoritmo de ordenamiento tiene mejor complejidad en el caso promedio?',
    'opts': ['Ordenamiento burbuja, O(n²)', 'Quicksort, O(n log n)', 'Ordenamiento por inserción, O(n²)'], 'a': 1,
    'why': 'Quicksort divide el problema y ordena por particiones; su costo promedio es O(n log n).',
    'leccion': {
      'concepto': 'Quicksort elige un elemento pivote y acomoda los menores a la izquierda y los mayores a la derecha, repitiendo el proceso en cada mitad.',
      'regla': 'Quicksort promedia O(n log n), superando ampliamente a los algoritmos cuadráticos elementales O(n²) como burbuja e inserción.',
      'pasos': 'Para ordenar n elementos, O(n log n) es drásticamente más eficiente que O(n²).'
    }
  },
  {
    'id': 'a06', 'area': 'algoritmia', 'tema': 'Árboles binarios de búsqueda: Recorrido Inorden',
    'q': 'En un árbol binario de búsqueda, ¿qué recorrido entrega los elementos en orden ascendente?',
    'opts': ['Preorden', 'Inorden', 'Postorden'], 'a': 1,
    'why': 'El recorrido inorden visita izquierda, raíz y derecha, lo que produce la secuencia ordenada del ABB.',
    'leccion': {
      'concepto': 'En un árbol binario de búsqueda, los menores están a la izquierda de la raíz y los mayores a la derecha. El recorrido Inorden visita: Izquierda -> Raíz -> Derecha.',
      'regla': 'Regla de oro: En un ABB, el recorrido Inorden siempre produce los elementos ordenados de menor a mayor.',
      'pasos': 'Asocia: "Inorden" = "En orden ascendente". Preorden empieza en raíz; Postorden termina en raíz.'
    },
    'subarea': '1.2 Estructuras de datos',
  },
  {
    'id': 'a07', 'area': 'algoritmia', 'tema': 'Recorridos en grafos: BFS con cola',
    'q': 'Para implementar un recorrido en amplitud (BFS) sobre un grafo se utiliza:',
    'opts': ['Una pila', 'Una cola', 'Un montículo'], 'a': 1,
    'why': 'BFS procesa los nodos por niveles y necesita una cola para respetar el orden de descubrimiento.',
    'leccion': {
      'concepto': 'BFS (Breadth-First Search) explora un grafo nivel por nivel, como una onda que se expande: primero todos los vecinos inmediatos (distancia 1), luego los de distancia 2.',
      'regla': 'BFS usa una COLA (FIFO) para visitar en orden de llegada. DFS (profundidad) usa una PILA (LIFO).',
      'pasos': 'Amplitud/Nivel = Cola. Profundidad/Camino largo = Pila.'
    }
  },
  {
    'id': 'a08', 'area': 'algoritmia', 'tema': 'Sistemas numéricos: Binario a decimal',
    'q': 'El número binario 1011 equivale en decimal a:',
    'opts': ['9', '11', '13'], 'a': 1,
    'why': '1·8 + 0·4 + 1·2 + 1·1 = 11.',
    'leccion': {
      'concepto': 'Cada posición en binario representa una potencia de 2, de derecha a izquierda: 1, 2, 4, 8, 16, 32...',
      'regla': 'Para 1011: (1×8) + (0×4) + (1×2) + (1×1) = 8 + 0 + 2 + 1 = 11.',
      'pasos': 'Multiplica cada bit por su potencia correspondiente (8, 4, 2, 1) y suma los resultados activos.'
    }
  },
  {
    'id': 'a09', 'area': 'algoritmia', 'tema': 'Leyes de De Morgan en lógica booleana',
    'q': 'Aplicando la ley de De Morgan, la expresión ¬(p ∧ q) es equivalente a:',
    'opts': ['¬p ∧ ¬q', '¬p ∨ ¬q', 'p ∨ q'], 'a': 1,
    'why': 'La negación de una conjunción equivale a la disyunción de las negaciones.',
    'leccion': {
      'concepto': 'Las leyes de De Morgan dicen qué pasa al negar una combinación lógica completa: la negación se reparte a cada término y el conector se voltea.',
      'regla': '¬(p ∧ q) ≡ ¬p ∨ ¬q. Asimismo, ¬(p ∨ q) ≡ ¬p ∧ ¬q.',
      'pasos': 'Invierte el conector central (∧ se vuelve ∨) y niega cada variable individualmente.'
    }
  },
  {
    'id': 'a10', 'area': 'algoritmia', 'tema': 'Combinatoria: Combinaciones sin repetición',
    'q': '¿Cuántas combinaciones de 2 elementos se pueden formar con 5 elementos distintos?',
    'opts': ['10', '20', '5'], 'a': 0,
    'why': 'C(5,2) = 5! / (2!·3!) = 10. El orden no importa, por eso no son 20.',
    'leccion': {
      'concepto': 'Una combinación selecciona elementos donde el orden NO importa (ej. elegir 2 frutas para ensalada: manzana y pera es el mismo combo que pera y manzana).',
      'regla': 'Fórmula: C(n, r) = n! / [r!(n-r)!]. Para n=5 y r=2: (5×4) / (2×1) = 20 / 2 = 10.',
      'pasos': 'Si el orden importara sería permutación (5×4 = 20). Como no importa, divides entre 2! (= 2): 20 / 2 = 10.'
    }
  },
  {
    'id': 'a11', 'area': 'algoritmia', 'tema': 'Complejidad algorítmica: Ciclos anidados',
    'q': 'Un algoritmo con dos ciclos anidados, cada uno de 0 a n−1, tiene complejidad:',
    'opts': ['O(n)', 'O(n²)', 'O(log n)'], 'a': 1,
    'why': 'El ciclo interno se ejecuta n veces por cada una de las n iteraciones externas.',
    'leccion': {
      'concepto': 'Si por cada vuelta de una rueda externa de n pasos, una rueda interna da otros n pasos, el total de pasos es n × n.',
      'regla': 'Dos bucles anidados que recorren hasta n producen una complejidad cuadrática O(n²).',
      'pasos': 'Multiplica las iteraciones: n × n = n² -> O(n²).'
    }
  },
  {
    'id': 'a12', 'area': 'algoritmia', 'tema': 'Modelado formal: Redes de Petri',
    'q': 'Las redes de Petri se emplean principalmente para modelar:',
    'opts': ['Consultas a bases de datos', 'Concurrencia y sincronización de procesos', 'Diseño de interfaces gráficas'], 'a': 1,
    'why': 'Sus lugares y transiciones representan estados y eventos concurrentes con recursos compartidos.',
    'leccion': {
      'concepto': 'Una Red de Petri es una herramienta matemática y gráfica con lugares (círculos), transiciones (barras) y fichas (tokens) que fluyen simulando procesos simultáneos.',
      'regla': 'Uso principal en sistemas computacionales: modelar concurrencia, sincronización, paralelismo y exclusión mutua.',
      'pasos': 'Asocia inmediatamente: "Redes de Petri" = "Sistemas concurrentes y sincronización".'
    }
  },
  {
    'id': 'a13', 'area': 'algoritmia', 'tema': 'Acceso directo en arreglos',
    'q': 'Acceder a un elemento de un arreglo mediante su índice tiene complejidad:',
    'opts': ['O(1)', 'O(n)', 'O(log n)'], 'a': 0,
    'why': 'El arreglo ocupa posiciones contiguas: la dirección se calcula con una operación aritmética, sin recorrer.',
    'leccion': {
      'concepto': 'Los arreglos se guardan en memoria contigua. La computadora calcula la dirección exacta con una simple fórmula: dirección_base + (índice × tamaño).',
      'regla': 'El acceso por índice en un arreglo es de tiempo constante O(1), sin importar el tamaño del arreglo.',
      'pasos': 'No hay que buscar ni recorrer nada; es un salto directo de memoria en un solo paso de reloj.'
    }
  },
  {
    'id': 'a14', 'area': 'algoritmia', 'tema': 'Peor caso de Quicksort',
    'q': '¿Cuál es el peor caso de Quicksort?',
    'opts': ['O(n log n)', 'O(n²)', 'O(n)'], 'a': 1,
    'why': 'Con un pivote mal elegido (por ejemplo, el primero de un arreglo ya ordenado) las particiones quedan desbalanceadas y degenera en O(n²).',
    'leccion': {
      'concepto': 'Quicksort es rápido cuando el pivote parte el arreglo a la mitad. Pero si el pivote elegido es el extremo (mínimo o máximo), una partición queda con 0 elementos y la otra con n-1.',
      'regla': 'Quicksort tiene caso promedio O(n log n), pero su PEOR CASO es cuadrático O(n²).',
      'pasos': 'Diferencia siempre caso promedio O(n log n) del peor caso O(n²) en Quicksort.'
    }
  },
  {
    'id': 'a15', 'area': 'algoritmia', 'tema': 'Mergesort (Ordenamiento por mezcla)',
    'q': 'Mergesort se caracteriza por:',
    'opts': ['Ser O(n log n) pero requerir memoria adicional O(n)', 'Ser O(n²) y ordenar en el mismo arreglo', 'Ser O(n) y no necesitar memoria extra'], 'a': 0,
    'why': 'Divide y combina en tiempo O(n log n); la mezcla necesita un arreglo auxiliar, a diferencia de Quicksort.',
    'leccion': {
      'concepto': 'Mergesort divide a la mitad hasta tener listas de 1 elemento y luego las va mezclando en orden. Para hacer la mezcla ordenada necesita un espacio auxiliar de memoria.',
      'regla': 'Mergesort garantiza O(n log n) en todos los casos (mejor, promedio y peor), pero requiere memoria extra O(n).',
      'pasos': 'Ventaja de Mergesort: tiempo predecible O(n log n). Desventaja: no es in-situ, usa memoria O(n).'
    }
  },
  {
    'id': 'a16', 'area': 'algoritmia', 'tema': 'Precondición de la búsqueda binaria',
    'q': '¿Qué requisito indispensable tiene la búsqueda binaria?',
    'opts': ['Que el arreglo esté ordenado', 'Que no haya elementos duplicados', 'Que el tamaño sea potencia de dos'], 'a': 0,
    'why': 'Solo con el arreglo ordenado se puede descartar la mitad en cada comparación.',
    'leccion': {
      'concepto': 'Al comparar con el valor del medio, solo puedes saber si tu elemento buscado está a la izquierda o derecha si todos los elementos siguen un orden estricto.',
      'regla': 'La búsqueda binaria REQUIERE estrictamente que la colección esté ordenada.',
      'pasos': 'Si los datos están desordenados, la búsqueda binaria no sirve y arrojará resultados incorrectos.'
    }
  },
  {
    'id': 'a17', 'area': 'algoritmia', 'tema': 'Ordenamiento por selección (Selection sort)',
    'q': 'El ordenamiento por selección realiza aproximadamente n(n−1)/2 comparaciones. Su complejidad es:',
    'opts': ['O(n)', 'O(n²)', 'O(n log n)'], 'a': 1,
    'why': 'n(n−1)/2 es un polinomio de grado 2; en notación asintótica se queda el término dominante.',
    'leccion': {
      'concepto': 'Selection sort busca el menor elemento y lo coloca al frente, luego el menor del resto, y así sucesivamente con dos ciclos anidados.',
      'regla': 'n(n-1)/2 = (n² - n)/2. En notación Big-O se ignoran constantes y potencias menores, quedando O(n²).',
      'pasos': 'El término de mayor exponente es n², por lo que la complejidad asintótica es O(n²).'
    }
  },
  {
    'id': 'a18', 'area': 'algoritmia', 'tema': 'Programación dinámica y Mochila 0/1',
    'q': 'El problema de la mochila 0/1 se resuelve con programación dinámica porque:',
    'opts': ['Un algoritmo voraz siempre encuentra el óptimo', 'Presenta subproblemas superpuestos y subestructura óptima', 'Se puede resolver recorriendo una sola vez el arreglo'], 'a': 1,
    'why': 'La decisión de incluir o no cada objeto se reutiliza en muchos subproblemas; el voraz falla en la versión 0/1.',
    'leccion': {
      'concepto': 'En la mochila 0/1 cada objeto se toma entero o se deja. Probar todas las combinaciones es exponencial, pero muchos subproblemas se repiten una y otra vez.',
      'regla': 'Los dos requisitos para aplicar Programación Dinámica son: 1) Subestructura óptima y 2) Subproblemas superpuestos.',
      'pasos': 'El algoritmo voraz (greedy) falla en la mochila 0/1 porque no puede partir objetos; requiere programación dinámica.'
    }
  },
  {
    'id': 'a19', 'area': 'algoritmia', 'tema': 'Montículo binario (Heap): Inserción',
    'q': 'En un montículo binario mínimo (min-heap), obtener el elemento mínimo cuesta O(1) e insertar cuesta:',
    'opts': ['O(1)', 'O(log n)', 'O(n)'], 'a': 1,
    'why': 'La inserción sube el elemento por el árbol comparando con su padre: a lo sumo la altura, que es logarítmica.',
    'leccion': {
      'concepto': 'Un montículo binario mantiene la raíz como el elemento prioritario (mínimo o máximo). Al insertar un nuevo elemento, se coloca al final y "flota" comparándose con sus padres.',
      'regla': 'La altura de un montículo de n nodos es log₂ n. Por eso la inserción y extracción toman O(log n).',
      'pasos': 'Acceso al extremo = O(1). Reorganizar el árbol al insertar o eliminar = O(log n).'
    },
    'subarea': '1.2 Estructuras de datos',
  },
  {
    'id': 'a20', 'area': 'algoritmia', 'tema': 'Lista enlazada vs Arreglo: Inserción al inicio',
    'q': 'Respecto a un arreglo, una lista enlazada tiene como ventaja:',
    'opts': ['Insertar al inicio en O(1)', 'Acceder a cualquier posición en O(1)', 'Ocupar menos memoria por elemento'], 'a': 0,
    'why': 'Solo se reajustan apuntadores; en cambio el acceso por índice exige recorrer O(n) nodos.',
    'leccion': {
      'concepto': 'En una lista enlazada, para insertar al frente solo creas un nodo y apuntas su enlace a la antigua cabeza. En un arreglo tendrías que mover todos los demás elementos una casilla a la derecha.',
      'regla': 'Lista enlazada: insertar al inicio = O(1), pero acceso por índice = O(n). Arreglo: acceso por índice = O(1), insertar al inicio = O(n).',
      'pasos': 'Busca la fortaleza de la lista: cambios de apuntadores instantáneos O(1).'
    }
  },
  {
    'id': 'a21', 'area': 'algoritmia', 'tema': 'Árbol Binario de Búsqueda degenerado',
    'q': 'Si se insertan en un árbol binario de búsqueda los valores 1, 2, 3, 4, 5 en ese orden, la búsqueda pasa a ser:',
    'opts': ['O(log n), porque el árbol queda balanceado', 'O(n), porque el árbol degenera en una lista', 'O(1), porque las claves son consecutivas'], 'a': 1,
    'why': 'Las inserciones ordenadas producen un árbol sesgado; la altura es lineal (n − 1) y la búsqueda recorre todos los niveles.',
    'leccion': {
      'concepto': 'Si insertas valores en orden creciente en un ABB tradicional, cada nuevo nodo se irá a la derecha del anterior, formando una cadena lineal idéntica a una lista.',
      'regla': 'Un ABB no balanceado con datos ordenados degenera en una lista con altura lineal O(n), degradando la búsqueda a O(n).',
      'pasos': 'Para garantizar O(log n) siempre, se crearon árboles auto-balanceados como los árboles AVL o Rojo-Negro.'
    },
    'subarea': '1.2 Estructuras de datos',
  },
  {
    'id': 'a22', 'area': 'algoritmia', 'tema': 'Grafos dispersos: Lista de adyacencia',
    'q': 'Para representar un grafo con muchos vértices y pocas aristas (disperso), conviene usar:',
    'opts': ['Matriz de adyacencia, que ocupa O(V²)', 'Lista de adyacencia, que ocupa O(V+E)', 'Matriz de incidencia, que ocupa O(V·E)'], 'a': 1,
    'why': 'La lista solo guarda las aristas existentes; la matriz desperdicia espacio en ceros.',
    'leccion': {
      'concepto': 'Un grafo disperso tiene pocas conexiones entre nodos. Una matriz de adyacencia guardaría millones de ceros inútiles. La lista de adyacencia solo guarda los vecinos reales de cada nodo.',
      'regla': 'Grafo disperso (pocas aristas) -> Lista de adyacencia O(V + E). Grafo denso (muchas aristas) -> Matriz de adyacencia O(V²).',
      'pasos': 'Identifica "disperso" = ahorro de espacio = lista de adyacencia.'
    }
  },
  {
    'id': 'a23', 'area': 'algoritmia', 'tema': 'Recorrido en Profundidad (DFS) con Pila',
    'q': 'El recorrido en profundidad (DFS) se implementa con:',
    'opts': ['Una cola', 'Una pila (explícita o por recursión)', 'Un montículo'], 'a': 1,
    'why': 'DFS necesita recordar el camino para retroceder: eso es exactamente el comportamiento LIFO de una pila.',
    'leccion': {
      'concepto': 'DFS baja por un camino hasta el fondo. Cuando choca con pared, retrocede al cruce más reciente (backtracking). Esa memoria de "último visitado, primero en retroceder" es una pila.',
      'regla': 'DFS = Pila (LIFO) o recursión. BFS = Cola (FIFO).',
      'pasos': 'Profundidad = Pila (Stack). Amplitud = Cola (Queue).'
    }
  },
  {
    'id': 'a24', 'area': 'algoritmia', 'tema': 'Propiedades de árboles binarios: Capacidad máxima',
    'q': 'El número máximo de nodos de un árbol binario de altura h (con la raíz en altura 0) es:',
    'opts': ['2^h', '2^(h+1) − 1', '2h'], 'a': 1,
    'why': 'Cada nivel duplica los nodos: 1 + 2 + 4 + … + 2^h = 2^(h+1) − 1.',
    'leccion': {
      'concepto': 'En un árbol binario, el nivel 0 tiene 1 nodo (2⁰), nivel 1 tiene 2 (2¹), nivel 2 tiene 4 (2²)... Sumar 1 + 2 + 4 + ... + 2ʰ da la serie geométrica 2ʰ⁺¹ - 1.',
      'regla': 'Número máximo de nodos para altura h: 2^(h+1) - 1. Ejemplo: altura 2 tiene 1 + 2 + 4 = 7 nodos = 2³ - 1.',
      'pasos': 'Haz una prueba mental con h=1 (raíz y dos hijos = 3 nodos): 2^(1+1) - 1 = 4 - 1 = 3.'
    },
    'subarea': '1.2 Estructuras de datos',
  },
  {
    'id': 'a25', 'area': 'algoritmia', 'tema': 'Sistemas numéricos: Binario 1101 a decimal',
    'q': 'El número binario 1101 equivale en decimal a:',
    'opts': ['11', '13', '15'], 'a': 1,
    'why': '8 + 4 + 0 + 1 = 13.',
    'leccion': {
      'concepto': 'Los pesos de los 4 bits son: 8, 4, 2, 1.',
      'regla': '1101 = (1×8) + (1×4) + (0×2) + (1×1) = 8 + 4 + 0 + 1 = 13.',
      'pasos': 'Suma las posiciones que tienen 1: 8 + 4 + 1 = 13.'
    }
  },
  {
    'id': 'a26', 'area': 'algoritmia', 'tema': 'Permutaciones (el orden sí importa)',
    'q': '¿Cuántas formas hay de ordenar 3 elementos elegidos de un conjunto de 5, si el orden importa?',
    'opts': ['10', '60', '125'], 'a': 1,
    'why': 'P(5,3) = 5 × 4 × 3 = 60. Si el orden no importara serían C(5,3) = 10.',
    'leccion': {
      'concepto': 'Si vas a asignar primer, segundo y tercer lugar entre 5 corredores, el orden es determinante. Tienes 5 opciones para el oro, 4 para la plata y 3 para el bronce.',
      'regla': 'Permutación P(n, r) = n! / (n-r)! = 5 × 4 × 3 = 60.',
      'pasos': 'El orden importa -> Permutación: 5 × 4 × 3 = 60. Si no importara -> Combinación: 60 / 6 = 10.'
    }
  },
  {
    'id': 'a27', 'area': 'algoritmia', 'tema': 'Teoría de conjuntos: Conjunto potencia',
    'q': 'Un conjunto de 4 elementos tiene cuántos subconjuntos en total:',
    'opts': ['8', '16', '4'], 'a': 1,
    'why': 'Cada elemento se incluye o no: 2^4 = 16 subconjuntos, incluidos el vacío y el total.',
    'leccion': {
      'concepto': 'Para formar cualquier subconjunto, a cada uno de los 4 elementos le preguntas: "¿Entras o no entras?" (2 posibilidades por elemento).',
      'regla': 'El número de subconjuntos de un conjunto con n elementos es siempre 2ⁿ.',
      'pasos': 'Para n=4: 2⁴ = 2 × 2 × 2 × 2 = 16 (incluye el conjunto vacío ∅ y el conjunto entero).'
    }
  },
  {
    'id': 'a28', 'area': 'algoritmia', 'tema': 'Álgebra lineal: Multiplicación de matrices',
    'q': 'Al multiplicar una matriz de 3×4 por otra de 4×2, la matriz resultante es de tamaño:',
    'opts': ['4×4', '3×2', '3×4'], 'a': 1,
    'why': 'La dimensión resultante toma los extremos y exige que las dimensiones internas coincidan (4 = 4).',
    'leccion': {
      'concepto': 'Para que dos matrices se puedan multiplicar, las columnas de la primera deben ser iguales a las filas de la segunda: (F₁ × C₁) × (F₂ × C₂), donde C₁ = F₂.',
      'regla': 'El tamaño resultante se queda con las filas de la primera y columnas de la segunda: (3×4) × (4×2) = (3×2).',
      'pasos': 'Elimina mentalmente los números del centro (4 y 4) y quédate con los extremos (3 y 2).'
    }
  },
  {
    'id': 'a29', 'area': 'algoritmia', 'tema': 'Principio fundamental del conteo (Multiplicativo)',
    'q': 'Un menú ofrece 3 entradas y 4 platos fuertes. ¿Cuántas combinaciones distintas de una entrada y un plato hay?',
    'opts': ['7', '12', '64'], 'a': 1,
    'why': 'Principio multiplicativo: 3 × 4 = 12. Sumar (7) solo aplicaría si se eligiera una cosa u otra.',
    'leccion': {
      'concepto': 'Si eliges una opción del grupo A (3 opciones) Y una del grupo B (4 opciones), cada entrada puede combinarse con cualquiera de los 4 platos.',
      'regla': 'Principio multiplicativo: opciones_A × opciones_B = 3 × 4 = 12.',
      'pasos': 'Usa multiplicación cuando las acciones se hacen juntas (Y). Usas suma cuando son mutuamente excluyentes (O).'
    }
  },
  {
    'id': 'a30', 'area': 'algoritmia', 'tema': 'Redes de Petri: Habilitación de transiciones',
    'q': 'En una red de Petri, una transición está habilitada cuando:',
    'opts': ['Hay fichas suficientes en todos sus lugares de entrada', 'No tiene lugares de salida', 'El número de lugares es mayor que el de transiciones'], 'a': 0,
    'why': 'Al dispararse consume una ficha de cada lugar de entrada y produce fichas en los de salida.',
    'leccion': {
      'concepto': 'Una transición en una red de Petri es como una puerta que solo se abre si todos los requisitos previos están listos (fichas presentes en los lugares de entrada).',
      'regla': 'Condición de habilitación: debe existir al menos una ficha (o el peso del arco) en cada lugar de entrada conectado a la transición.',
      'pasos': 'Solo cuando todos los lugares de entrada tienen fichas, la transición puede "dispararse".'
    }
  },
  {
    'id': 'a31', 'area': 'algoritmia', 'tema': 'Equivalencia lógica de la implicación condicional',
    'q': 'La implicación p → q es lógicamente equivalente a:',
    'opts': ['¬p ∧ q', '¬p ∨ q', 'p ∧ ¬q'], 'a': 1,
    'why': 'Una implicación solo es falsa cuando el antecedente es verdadero y el consecuente falso; eso corresponde a ¬p ∨ q.',
    'leccion': {
      'concepto': 'La afirmación "Si estudias (p), apruebas (q)" solo es falsa si estudiaste y no aprobaste (p ∧ ¬q). Por tanto, negar ese único caso falso da ¬(p ∧ ¬q) ≡ ¬p ∨ q ("o no estudiaste, o aprobaste"), equivalente a p → q.',
      'regla': 'Equivalencia fundamental: (p → q) ≡ (¬p ∨ q).',
      'pasos': 'Memoriza esta regla de oro del EGEL: la flecha condicional p → q se convierte en ¬p ∨ q.'
    }
  },
  {
    'id': 'a32', 'area': 'algoritmia', 'tema': 'Lógica proposicional: Contradicción vs Tautología',
    'q': 'La expresión p ∧ ¬p es una:',
    'opts': ['Tautología, siempre verdadera', 'Contradicción, siempre falsa', 'Contingencia, depende de los valores'], 'a': 1,
    'why': 'No puede ser verdadera y falsa a la vez: su tabla de verdad da falso en todos los casos.',
    'leccion': {
      'concepto': 'Algo no puede ser y no ser al mismo tiempo (ej. "está lloviendo Y no está lloviendo" es una imposibilidad lógica absoluta).',
      'regla': 'p ∧ ¬p siempre da Falso (Contradicción). En cambio, p ∨ ¬p siempre da Verdadero (Tautología).',
      'pasos': 'Conjunción con su propia negación = siempre falso = Contradicción.'
    }
  },
  {
    'id': 'a33', 'area': 'algoritmia', 'tema': 'Álgebra de Boole: Ley de absorción',
    'q': 'Aplicando la ley de absorción del álgebra de Boole, A + A·B es igual a:',
    'opts': ['A', 'A·B', 'A + B'], 'a': 0,
    'why': 'Si A es 1, la suma es 1; si A es 0, el producto es 0. El término A·B queda absorbido por A.',
    'leccion': {
      'concepto': 'La ley de absorción elimina términos redundantes. Matemáticamente: A + A·B = A·(1 + B). Como (1 + cualquier cosa) es 1 en lógica booleana, queda A·1 = A.',
      'regla': 'Leyes de absorción: A + A·B = A y A·(A + B) = A.',
      'pasos': 'El término A absorbe a A·B porque cuando A es 1 todo es 1, y cuando A es 0 todo es 0.'
    }
  },
  {
    'id': 'a34', 'area': 'algoritmia', 'tema': 'Compuertas lógicas: XOR (O exclusiva)',
    'q': 'La compuerta XOR (o exclusiva) produce salida 1 cuando:',
    'opts': ['Sus entradas son iguales', 'Sus entradas son distintas', 'Ambas entradas valen 1'], 'a': 1,
    'why': 'XOR es la diferencia: 0 con entradas iguales y 1 cuando solo una es verdadera.',
    'leccion': {
      'concepto': 'XOR evalúa exclusividad estricta: uno o el otro, pero NO ambos (ej. pedir sopa o ensalada).',
      'regla': 'Entradas distintas (0 y 1, o 1 y 0) -> Salida 1. Entradas iguales (0 y 0, o 1 y 1) -> Salida 0.',
      'pasos': 'XOR detecta diferencias: si las entradas difieren, el resultado es 1.'
    }
  },
  {
    'id': 'a35', 'area': 'algoritmia', 'tema': 'Lógica de predicados: Negación de cuantificadores',
    'q': 'La negación de la proposición ∀x P(x) equivale a:',
    'opts': ['∀x ¬P(x)', '∃x ¬P(x)', '¬∃x P(x)'], 'a': 1,
    'why': 'Negar un "para todo" produce un "existe al menos uno" que no cumple; se cambia el cuantificador y se niega el predicado.',
    'leccion': {
      'concepto': 'Para negar la frase "Todos los programas tienen errores" (∀x P(x)), no necesitas afirmar que ninguno tiene errores; basta encontrar uno solo sin errores: "Existe un programa que no tiene errores".',
      'regla': '¬(∀x P(x)) ≡ ∃x ¬P(x). Y al revés: ¬(∃x P(x)) ≡ ∀x ¬P(x).',
      'pasos': 'Cambia el símbolo (∀ pasa a ∃) e invierte la condición (P pasa a ¬P).'
    }
  },
  {
    'id': 'a36', 'area': 'algoritmia', 'tema': 'Inducción matemática: Paso inductivo',
    'q': 'En una demostración por inducción matemática, el paso inductivo consiste en:',
    'opts': ['Verificar el caso base n = 1', 'Demostrar que si se cumple para k, entonces se cumple para k+1', 'Comprobar la fórmula con varios valores numéricos'], 'a': 1,
    'why': 'El caso base arranca la cadena y el paso inductivo la propaga a todos los naturales.',
    'leccion': {
      'concepto': 'La inducción matemática es como tirar una hilera de fichas de dominó. El caso base verifica que cae la primera. El paso inductivo prueba que si cae una ficha k, empujará a la ficha k+1.',
      'regla': 'Paso inductivo: asumir como verdadera la hipótesis P(k) y demostrar que se deduce P(k+1).',
      'pasos': '1) Caso base: probar n=1. 2) Paso inductivo: probar P(k) -> P(k+1).'
    }
  },

  # --- NUEVOS REACTIVOS ALGORITMIA (a37 a a50) ---
  {
    'id': 'a37', 'area': 'algoritmia', 'tema': 'Estrategia de diseño: Algoritmos Voraces (Greedy)',
    'q': '¿Qué propiedad fundamental caracteriza a un algoritmo voraz (greedy)?',
    'opts': ['Toma la mejor decisión local en cada paso con la esperanza de alcanzar el óptimo global', 'Prueba todas las combinaciones posibles mediante retroceso', 'Almacena soluciones de subproblemas en una tabla para no recalcular'], 'a': 0,
    'why': 'El algoritmo voraz elige la opción más prometedora en el momento actual sin reconsiderar decisiones pasadas.',
    'leccion': {
      'concepto': 'Un algoritmo voraz es como alguien hambriento: en cada paso elige la mejor opción inmediata (óptimo local) sin mirar hacia el futuro ni reconsiderar el pasado.',
      'regla': 'Greedy toma decisiones locales irrevocables. Funciona para árbol de expansión mínima (Kruskal/Prim) y Dijkstra, pero falla en problemas como Mochila 0/1.',
      'pasos': 'Opción local inmediata = Greedy. Tabla de memoria = Programación dinámica. Retroceso exhaustivo = Backtracking.'
    }
  },
  {
    'id': 'a38', 'area': 'algoritmia', 'tema': 'Caminos más cortos: Algoritmo de Dijkstra',
    'q': 'El algoritmo de Dijkstra para encontrar el camino más corto entre nodos exige que:',
    'opts': ['El grafo no contenga aristas con pesos negativos', 'El grafo sea completamente acíclico y bipartito', 'Todas las aristas tengan exactamente el mismo peso unitario'], 'a': 0,
    'why': 'Con pesos negativos, la suposición voraz de que una distancia ya alcanzada no puede reducirse deja de cumplirse.',
    'leccion': {
      'concepto': 'Dijkstra halla el camino más corto desde un nodo origen a todos los demás usando una cola de prioridad. Supone que al extraer el nodo más cercano, ya tiene su distancia definitiva.',
      'regla': 'Condición estricta de Dijkstra: NO admite pesos negativos (para pesos negativos se debe usar Bellman-Ford).',
      'pasos': 'Si ves "camino más corto" y preguntan restricción de Dijkstra, busca "pesos no negativos".'
    }
  },
  {
    'id': 'a39', 'area': 'algoritmia', 'tema': 'Árboles balanceados AVL: Factor de balance',
    'q': 'En un árbol AVL, ¿cuáles son los valores válidos del factor de balance para cada nodo?',
    'opts': ['-1, 0, +1', '-2, 0, +2', 'Cualquier entero par'], 'a': 0,
    'why': 'El factor de balance es la diferencia de alturas entre subárboles y solo tolera desbalance de a lo sumo 1.',
    'leccion': {
      'concepto': 'Un árbol AVL es un árbol binario de búsqueda auto-balanceado. El factor de balance se calcula como: altura(subárbol derecho) - altura(subárbol izquierdo).',
      'regla': 'Un nodo está equilibrado solo si su factor de balance es -1, 0 o +1. Si llega a ±2, el árbol ejecuta rotaciones (simples o dobles) para corregirse.',
      'pasos': 'Factor de balance AVL = estrictamente en el rango {-1, 0, 1}.'
    }
  },
  {
    'id': 'a40', 'area': 'algoritmia', 'tema': 'Colas de prioridad: Heapsort y complejidad',
    'q': 'El algoritmo de ordenamiento Heapsort tiene una complejidad temporal en el peor caso de:',
    'opts': ['O(n log n)', 'O(n²)', 'O(n)'], 'a': 0,
    'why': 'Construir el heap toma O(n) y extraer n veces el elemento raíz cuesta n × O(log n) = O(n log n).',
    'leccion': {
      'concepto': 'Heapsort mete todos los elementos en un montículo binario (heap) y luego va extrayendo el elemento máximo uno por uno hacia el final del arreglo.',
      'regla': 'Heapsort garantiza O(n log n) en TODOS los casos (mejor, promedio y peor) y ordena in-situ sin memoria extra O(1).',
      'pasos': 'A diferencia de Quicksort, Heapsort NUNCA degenera a O(n²); siempre mantiene O(n log n).'
    },
    'subarea': '1.1 Análisis y diseño de algoritmos',
  },
  {
    'id': 'a41', 'area': 'algoritmia', 'tema': 'Tablas Hash: Manejo de colisiones',
    'q': 'En una tabla hash, la técnica de encadenamiento separado (chaining) resuelve colisiones mediante:',
    'opts': ['Listas enlazadas en cada posición de la tabla', 'Buscar la siguiente casilla vacía mediante sondeo lineal', 'Reordenar toda la tabla con una función hash secundaria'], 'a': 0,
    'why': 'Cada celda de la tabla actúa como cabeza de una lista donde se agregan los elementos con el mismo índice/valor hash.',
    'leccion': {
      'concepto': 'Una colisión ocurre cuando dos claves distintas generan la misma posición en la tabla hash. Encadenamiento separado (separate chaining) cuelga una lista enlazada en cada casilla.',
      'regla': 'Encadenamiento separado = listas enlazadas en cada celda. Direccionamiento abierto = buscar otra celda vacía dentro de la misma tabla (sondeo lineal o cuadrático).',
      'pasos': 'Asocia "encadenamiento" con listas de nodos enlazados que cuelgan del índice.'
    }
  },
  {
    'id': 'a42', 'area': 'algoritmia', 'tema': 'Técnicas de diseño: Vuelta atrás (Backtracking)',
    'q': '¿Qué técnica algorítmica es la más adecuada para resolver el problema de las N-reinas?',
    'opts': ['Backtracking (Vuelta atrás)', 'Algoritmo voraz (Greedy)', 'Divide y vencerás'], 'a': 0,
    'why': 'Explora el árbol de soluciones fila por fila y retrocede tan pronto como detecta un ataque entre reinas.',
    'leccion': {
      'concepto': 'Backtracking explora sistemáticamente las posibles soluciones. Cuando se da cuenta de que una decisión no conduce a una solución válida, retrocede al paso anterior para probar otra alternativa (poda).',
      'regla': 'Backtracking = Búsqueda exhaustiva con poda y retroceso. Se usa en N-reinas, Sudoku y laberintos.',
      'pasos': 'Si el problema exige encontrar una configuración que cumpla restricciones complejas retrocediendo si falla: es Backtracking.'
    }
  },
  {
    'id': 'a43', 'area': 'algoritmia', 'tema': 'Análisis de recurrencias: Teorema Maestro',
    'q': 'El Teorema Maestro se utiliza en análisis de algoritmos para resolver:',
    'opts': ['Relaciones de recurrencia en algoritmos de Divide y Vencerás', 'Ecuaciones diferenciales de sistemas en tiempo real', 'La convergencia de redes neuronales convolucionales'], 'a': 0,
    'why': 'Proporciona una solución directa en notación asintótica para recurrencias de la forma T(n) = aT(n/b) + f(n).',
    'leccion': {
      'concepto': 'Cuando un algoritmo divide un problema de tamaño n en "a" subproblemas de tamaño "n/b" (como Mergesort que hace 2 subproblemas de tamaño n/2), el Teorema Maestro calcula la complejidad al instante.',
      'regla': 'Fórmula: T(n) = aT(n/b) + O(n^d). Compara log_b(a) con d para determinar si domina la división o la combinación.',
      'pasos': 'Asocia: "Teorema Maestro" = "Resolver recurrencias Divide y Vencerás".'
    }
  },
  {
    'id': 'a44', 'area': 'algoritmia', 'tema': 'Árbol de expansión mínima (MST): Kruskal',
    'q': 'El algoritmo de Kruskal para encontrar el árbol de expansión mínima opera:',
    'opts': ['Ordenando todas las aristas de menor a mayor peso e insertándolas si no forman ciclos', 'Creciendo un árbol desde un nodo inicial agregando el vecino más cercano', 'Eliminando los nodos con mayor grado de adyacencia'], 'a': 0,
    'why': 'Kruskal es voraz sobre aristas: toma la arista más barata globalmente que una dos componentes distintas (usando Union-Find).',
    'leccion': {
      'concepto': 'Un Árbol de Expansión Mínima conecta todos los nodos de una red con el menor costo posible sin formar circuitos cerrados (ciclos).',
      'regla': 'Kruskal = ordena TODAS las aristas y va agregando las más baratas evitando ciclos (Union-Find). Prim = crece el árbol desde un vértice inicial.',
      'pasos': 'Kruskal se enfoca en aristas ordenadas; Prim se enfoca en vértices vecinos.'
    },
    'subarea': '1.1 Análisis y diseño de algoritmos',
  },
  {
    'id': 'a45', 'area': 'algoritmia', 'tema': 'Teoría de conjuntos: Diferencia simétrica',
    'q': 'La diferencia simétrica entre dos conjuntos A y B, denotada A Δ B, contiene:',
    'opts': ['Los elementos que pertenecen a A o a B, pero no a ambos a la vez', 'Únicamente los elementos que están presentes en la intersección de A y B', 'Todos los elementos del universo que no pertenecen a A'], 'a': 0,
    'why': 'A Δ B = (A ∪ B) − (A ∩ B). Equivale a la operación lógica XOR.',
    'leccion': {
      'concepto': 'La diferencia simétrica es el equivalente al XOR de conjuntos: incluye lo que es exclusivo de A y lo que es exclusivo de B, pero expulsa lo que tienen en común.',
      'regla': 'A Δ B = (A ∪ B) ∖ (A ∩ B) = (A ∖ B) ∪ (B ∖ A).',
      'pasos': 'Junta ambos conjuntos y quita la zona donde se traslapan.'
    }
  },
  {
    'id': 'a46', 'area': 'algoritmia', 'tema': 'Reglas de inferencia lógica: Modus Tollens',
    'q': 'Dadas las premisas "p → q" y "¬q", por la regla de inferencia Modus Tollens se concluye:',
    'opts': ['¬p', 'p', 'q'], 'a': 0,
    'why': 'Si la causa produce el efecto y el efecto no ocurrió, la causa necesariamente no ocurrió.',
    'leccion': {
      'concepto': 'Si "si llueve (p), el piso se moja (q)" y vemos que "el piso NO está mojado (¬q)", concluimos con total certeza que "NO llovió (¬p)".',
      'regla': 'Modus Ponens: de p → q y p se deduce q. Modus Tollens: de p → q y ¬q se deduce ¬p.',
      'pasos': 'Negar el consecuente obliga a negar el antecedente: Modus Tollens concluye ¬p.'
    }
  },
  {
    'id': 'a47', 'area': 'algoritmia', 'tema': 'Formas normales en lógica: FNC',
    'q': 'Una expresión booleana en Forma Normal Conjuntiva (FNC) está estructurada como:',
    'opts': ['Una conjunción de cláusulas disyuntivas (un producto de sumas)', 'Una disyunción de términos conjuntivos (una suma de productos)', 'Una cadena de negaciones anidadas sin conectores binarios'], 'a': 0,
    'why': 'FNC conecta con ∧ (Y) paréntesis que contienen literales conectados con ∨ (O): (A ∨ B) ∧ (¬B ∨ C).',
    'leccion': {
      'concepto': 'En lógica booleana, la Forma Normal Conjuntiva agrupa cláusulas con "O" dentro de paréntesis y las une a todas con "Y" afuera.',
      'regla': 'FNC = Conjunción de Disyunciones: (...) ∧ (...) ∧ (...). FND = Disyunción de Conjunciones: (...) ∨ (...) ∨ (...).',
      'pasos': 'Conjuntiva significa que el operador principal externo es la conjunción (∧, producto lógico).'
    }
  },
  {
    'id': 'a48', 'area': 'algoritmia', 'tema': 'Ordenamiento no comparativo: Counting Sort',
    'q': '¿Por qué Counting Sort puede ordenar números en tiempo O(n + k), superando la barrera O(n log n)?',
    'opts': ['Porque no realiza comparaciones entre elementos, sino que cuenta frecuencias en un rango acotado k', 'Porque utiliza árboles binarios altamente balanceados en memoria caché', 'Porque comprime los números mediante una función hash criptográfica'], 'a': 0,
    'why': 'El límite teórico inferior O(n log n) solo aplica a algoritmos basados en comparaciones; Counting Sort indexa conteos.',
    'leccion': {
      'concepto': 'Counting Sort crea un arreglo de conteo del tamaño del rango numérico (k) y cuenta cuántas veces aparece cada número, colocándolos directamente en su posición final sin compararlos entre sí.',
      'regla': 'Los algoritmos de ordenamiento por comparación tienen un límite inferior de Ω(n log n) en el peor y promedio caso. Algoritmos no comparativos como Counting Sort alcanzan O(n + k) (y Radix Sort, O(d(n + k))).',
      'pasos': 'Si no compara elementos entre sí, puede romper la barrera de O(n log n).'
    }
  },
  {
    'id': 'a49', 'area': 'algoritmia', 'tema': 'Operaciones en grafos: Consulta de adyacencia',
    'q': 'En un grafo con vértices u y v, consultar si existe una arista directa (u, v) toma tiempo O(1) cuando se utiliza:',
    'opts': ['Matriz de adyacencia', 'Lista de adyacencia', 'Recorrido en profundidad DFS'], 'a': 0,
    'why': 'Basta con verificar el valor de la casilla matriz[u][v] en una sola operación de indexación.',
    'leccion': {
      'concepto': 'En una matriz de adyacencia, saber si u está conectado con v es solo mirar la celda matriz[u][v]. En una lista de adyacencia tendrías que buscar a v recorriendo los vecinos de u.',
      'regla': 'Verificar existencia de arista (u,v): Matriz = O(1). Lista = O(grado de u).',
      'pasos': 'Acceso instantáneo a la arista = indexación directa en matriz de adyacencia.'
    }
  },
  {
    'id': 'a50', 'area': 'algoritmia', 'tema': 'Conversión numérica: Hexadecimal a binario y decimal',
    'q': 'El número hexadecimal 2F equivale en binario y decimal respectivamente a:',
    'opts': ['0010 1111 en binario y 47 en decimal', '0010 1110 en binario y 46 en decimal', '0001 1111 en binario y 31 en decimal'], 'a': 0,
    'why': '2 en binario es 0010 y F (15) es 1111. En decimal: (2 × 16) + 15 = 47.',
    'leccion': {
      'concepto': 'Cada dígito hexadecimal representa exactamente 4 bits (un nibble). En hexadecimal, F vale 15 (1111 en binario) y 2 vale 2 (0010 en binario).',
      'regla': '2F en binario = 0010 1111. En decimal = (2 × 16¹) + (15 × 16⁰) = 32 + 15 = 47.',
      'pasos': 'Convierte dígito por dígito a 4 bits: 2 -> 0010, F -> 1111. Luego calcula 2×16 + 15 = 47.'
    }
  },
  {
    'id': 'a51', 'area': 'algoritmia', 'tema': 'Matemáticas discretas: Funciones inyectivas, sobreyectivas y biyectivas',
    'q': 'Si una función f: A → B asigna elementos distintos de A a elementos distintos de B y además todo elemento de B tiene al menos una preimagen en A, entonces f es:',
    'opts': ['Solo inyectiva', 'Biyectiva (y posee función inversa)', 'Solo sobreyectiva'], 'a': 1,
    'why': 'Cumplir inyectividad (uno a uno) y sobreyectividad (cubre todo B) define una función biyectiva, condición necesaria y suficiente para que exista f⁻¹.',
    'leccion': {
      'concepto': 'Inyectiva significa que no hay colisiones (dos entradas distintas nunca van a la misma salida). Sobreyectiva significa que no sobra ningún elemento en el codominio B sin recibir flecha.',
      'regla': 'Inyectiva + Sobreyectiva = Biyectiva. Solo las funciones biyectivas tienen función inversa exacta.',
      'pasos': 'Verifica las dos propiedades en el enunciado: entradas distintas -> salidas distintas (inyectiva) + todo B cubierto (sobreyectiva) = biyectiva.'
    }
  },
  {
    'id': 'a52', 'area': 'algoritmia', 'tema': 'Lógica de predicados: Representación de conocimiento con cuantificadores',
    'q': 'Sean E(x): "x es estudiante" y A(x): "x estudia algoritmos". ¿Cómo se formaliza en lógica de primer orden el enunciado "Todos los estudiantes estudian algoritmos"?',
    'opts': ['∀x (E(x) → A(x))', '∀x (E(x) ∧ A(x))', '∃x (E(x) → A(x))'], 'a': 0,
    'why': 'El cuantificador universal "todos los E son A" siempre usa implicación (→); usar conjunción (∧) afirmaría erróneamente que todo objeto del universo es estudiante.',
    'leccion': {
      'concepto': 'En lógica de primer orden, restringir un "para todo" a un subconjunto se escribe como condicional: si x pertenece al grupo E, entonces cumple A.',
      'regla': 'Para expresar «todos los E son A» se usa ∀x (E(x) → A(x)). Para «algún E es A» se usa ∃x (E(x) ∧ A(x)). La conectiva depende de lo afirmado.',
      'pasos': '"Todos los estudiantes..." -> ∀x con implicación -> ∀x (E(x) → A(x)).'
    }
  },
  {
    'id': 'a53', 'area': 'algoritmia', 'tema': 'Reglas de deducción: Modus Ponens y Silogismo Hipotético',
    'q': 'Dadas las premisas (1) p → q, (2) q → r y (3) p, ¿qué conclusión se deriva válidamente aplicando silogismo hipotético y Modus Ponens?',
    'opts': ['r', '¬r', '¬p'], 'a': 0,
    'why': 'Por silogismo hipotético de p → q y q → r se obtiene p → r; aplicando Modus Ponens con la premisa p se concluye r.',
    'leccion': {
      'concepto': 'El silogismo hipotético encadena implicaciones como fichas de dominó (si p lleva a q y q lleva a r, entonces p lleva a r). Modus Ponens dispara la conclusión cuando se afirma el antecedente.',
      'regla': 'Silogismo hipotético: (p → q, q → r) ⊢ (p → r). Modus Ponens: (p → r, p) ⊢ r.',
      'pasos': 'Encadena p → q → r y, como p es verdadero, se deduce r.'
    }
  },
  {
    'id': 'a54', 'area': 'algoritmia', 'tema': 'Circuitos lógicos: Simplificación con álgebra de Boole',
    'q': 'Un circuito combinacional implementa la salida F = A·B + A·¬B. ¿A qué expresión mínima equivale este circuito?',
    'opts': ['A', 'B', 'A + B'], 'a': 0,
    'why': 'Factorizando A se obtiene A·(B + ¬B) = A·1 = A; la variable B no influye en la salida.',
    'leccion': {
      'concepto': 'Simplificar expresiones booleanas reduce el número de compuertas físicas en un circuito digital manteniendo idéntica su tabla de verdad.',
      'regla': 'Identidad de complemento: B + ¬B = 1, y A·1 = A. Por tanto A·B + A·¬B = A.',
      'pasos': 'Saca factor común A: A·(B + ¬B) = A·1 = A.'
    }
  },
  {
    'id': 'a55', 'area': 'algoritmia', 'tipo': 'choice2',
    'tema': 'Reactivo de innovación (choice): Complejidad garantizada O(n log n)',
    'q': 'Un sistema financiero requiere ordenar grandes volúmenes de transacciones garantizando que incluso en el peor caso la complejidad temporal no supere O(n log n). Seleccione los DOS algoritmos que cumplen este requisito.',
    'opts': ['Mergesort', 'Quicksort estándar', 'Heapsort', 'Ordenamiento por inserción', 'Ordenamiento burbuja'],
    'a': 0, 'correctas': [0, 2],
    'why': 'Mergesort y Heapsort garantizan O(n log n) en el peor caso; Quicksort puede degradarse a O(n²), y burbuja/inserción son O(n²).',
    'leccion': {
      'concepto': 'En los reactivos de innovación tipo choice del EGEL debes identificar exactamente dos respuestas correctas entre cinco opciones.',
      'regla': 'Peor caso O(n log n) garantizado: Mergesort y Heapsort. Quicksort tiene peor caso O(n²).',
      'pasos': 'Descarta los cuadráticos (burbuja, inserción) y Quicksort por su peor caso O(n²); quedan Mergesort y Heapsort.'
    }
  },
  {
    'id': 'a56', 'area': 'algoritmia', 'tipo': 'order',
    'tema': 'Reactivo de innovación (order): Jerarquía de crecimiento asintótico',
    'q': 'Ordene las siguientes clases de complejidad temporal de la más eficiente (menor crecimiento) a la menos eficiente (mayor crecimiento) para valores grandes de n.',
    'opts': ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)'],
    'a': 0, 'orden_correcto': [0, 1, 2, 3, 4],
    'why': 'El orden de crecimiento asintótico creciente es constante O(1), logarítmico O(log n), lineal O(n), lineal-logarítmico O(n log n) y cuadrático O(n²).',
    'leccion': {
      'concepto': 'La notación Big-O clasifica cómo crece el tiempo de ejecución al crecer el tamaño de entrada n.',
      'regla': 'Jerarquía estándar: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!).',
      'pasos': 'Coloca primero constante, luego logarítmica, lineal, n log n y al final cuadrática.'
    }
  },
  {
    'id': 'a57', 'area': 'algoritmia', 'tipo': 'inline_choice',
    'tema': 'Reactivo de innovación (inline choice): Combinatoria con restricciones de adyacencia',
    'q': 'En un esquema de codificación se permutan las 5 letras distintas {A, B, C, D, E}. Sin restricciones existen {{0}} permutaciones posibles, y si se prohíbe que A y E queden juntas, el número de permutaciones válidas es {{1}}.',
    'huecos': [
      {'opts': ['25', '60', '120', '240'], 'a': 2},
      {'opts': ['48', '72', '96', '100'], 'a': 1}
    ],
    'opts': ['120 y 72'], 'a': 0,
    'why': 'El total sin restricciones es 5! = 120. Tratando {A,E} como un bloque de 2 órdenes posibles (AE o EA) junto con las otras 3 letras hay 4! × 2! = 48 arreglos donde quedan juntas; por complemento, 120 − 48 = 72.',
    'leccion': {
      'concepto': 'Los problemas de permutaciones con restricción de "no adyacencia" se resuelven rápido por el principio del complemento: total menos casos prohibidos.',
      'regla': 'No juntas = Total (n!) − Juntas ((n−1)! × 2!). Para n=5: 120 − (24 × 2) = 72.',
      'pasos': 'Calcula 5! = 120. Luego agrupa A y E como un solo bloque (4 elementos en total -> 4! = 24) multiplicado por 2 formas (AE/EA) = 48. Resta: 120 − 48 = 72.'
    }
  },
  {
    'id': 'a58', 'area': 'algoritmia', 'tipo': 'inline_choice',
    'tema': 'Reactivo de innovación (inline choice): Complejidad de ciclos logarítmicos y constantes',
    'q': 'Un algoritmo ejecuta un ciclo externo de 1 a n; dentro de él, un ciclo interno divide una variable m entre 2 mientras m > 1 (iniciando en m = n). Su complejidad temporal es {{0}}; en cambio, si el ciclo interno siempre realizara exactamente 100 iteraciones fijas, la complejidad sería {{1}}.',
    'huecos': [
      {'opts': ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], 'a': 1},
      {'opts': ['O(1)', 'O(log n)', 'O(n)', 'O(100ⁿ)'], 'a': 2}
    ],
    'opts': ['O(n log n) y O(n)'], 'a': 0,
    'why': 'Dividir m entre 2 sucesivamente ejecuta log₂(n) iteraciones por cada una de las n iteraciones externas -> O(n log n). Un número constante de 100 iteraciones se absorbe en Big-O -> O(100·n) = O(n).',
    'leccion': {
      'concepto': 'En análisis asintótico, un ciclo que reduce el problema a la mitad en cada paso aporta un factor O(log n), mientras que factores constantes desaparecen en Big-O.',
      'regla': 'Ciclo n × ciclo que divide entre 2 = O(n log n). Ciclo n × constante k = O(n).',
      'pasos': 'Multiplica la cantidad de pasos del ciclo externo por el interno y elimina constantes multiplicativas.'
    }
  },
  {
    'id': 'a59', 'area': 'algoritmia', 'tipo': 'choice2',
    'tema': 'Reactivo de innovación (choice): Propiedades de árboles AVL',
    'q': 'Un sistema indexa millones de claves dinámicas usando un árbol binario de búsqueda balanceado AVL. Seleccione las DOS propiedades garantizadas por esta estructura.',
    'opts': [
      'La búsqueda, inserción y eliminación mantienen complejidad O(log n) en el peor caso',
      'El recorrido inorden produce las claves en orden ascendente',
      'Todos los niveles del árbol deben estar completamente llenos excepto quizá el último cargado a la izquierda',
      'El acceso a cualquier elemento por posición numérica es O(1)',
      'Permite almacenar claves duplicadas sin alterar la definición estricta de BST'
    ],
    'a': 0, 'correctas': [0, 1],
    'why': 'Un AVL es un BST (por lo que su inorden está ordenado) cuya altura está acotada a O(log n) mediante rotaciones, garantizando O(log n) en el peor caso. La completitud izquierda estricta es propiedad de un Heap, no de un AVL.',
    'leccion': {
      'concepto': 'El árbol AVL mantiene el factor de balance en {-1, 0, +1} en cada nodo para evitar la degeneración lineal de un BST.',
      'regla': 'AVL = BST ordenado (inorden ascendente) + altura O(log n) garantizada.',
      'pasos': 'Descarta propiedades de Heap (árbol completo a la izquierda) y de arreglos (acceso O(1) por índice).'
    },
    'subarea': '1.2 Estructuras de datos',
  },
  {
    'id': 'a60', 'area': 'algoritmia', 'tipo': 'order',
    'tema': 'Reactivo de innovación (order): Pasos del algoritmo de Kruskal (MST)',
    'q': 'Ordene secuencialmente los pasos que ejecuta el algoritmo de Kruskal para obtener el Árbol de Expansión Mínima (MST) de un grafo conexo no dirigido con V vértices.',
    'opts': [
      'Ordenar todas las aristas del grafo por peso en orden ascendente',
      'Inicializar un bosque donde cada vértice es su propio conjunto disjunto (Union-Find)',
      'Tomar la siguiente arista de menor peso y verificar si sus extremos pertenecen a conjuntos distintos',
      'Si no forma ciclo, agregar la arista al MST y unir ambos conjuntos',
      'Detener el algoritmo al completar exactamente V − 1 aristas en el MST'
    ],
    'a': 0, 'orden_correcto': [0, 1, 2, 3, 4],
    'why': 'Kruskal ordena las aristas por peso, inicializa Union-Find, evalúa cada arista mínima para evitar ciclos, agrega y une conjuntos válidos, y termina al reunir V − 1 aristas.',
    'leccion': {
      'concepto': 'Kruskal es un algoritmo voraz centrado en aristas que usa estructuras de conjuntos disjuntos (Union-Find) para detectar ciclos en tiempo casi constante.',
      'regla': 'Kruskal: Ordenar aristas -> Inicializar conjuntos -> Verificar ciclo -> Unir y añadir -> Parar en V − 1 aristas.',
      'pasos': 'Ordena desde la preparación global (ordenar aristas y crear conjuntos) hasta el ciclo voraz y la condición de paro.'
    },
    'subarea': '1.1 Análisis y diseño de algoritmos',
  },
  {
    'id': 'a61', 'area': 'algoritmia', 'tipo': 'inline_choice',
    'tema': 'Reactivo de innovación (inline choice): Relaciones de equivalencia y grado de grafos',
    'q': 'En matemáticas discretas, una relación binaria R sobre un conjunto A es una relación de equivalencia cuando es reflexiva, simétrica y {{0}}. Por otro lado, en cualquier grafo no dirigido con |E| aristas, la suma de los grados de todos sus vértices siempre es igual a {{1}}.',
    'huecos': [
      {'opts': ['antisimétrica', 'transitiva', 'irreflexiva', 'inyectiva'], 'a': 1},
      {'opts': ['|E|', '2|E|', '|V|²', '|V| − 1'], 'a': 1}
    ],
    'opts': ['transitiva y 2|E|'], 'a': 0,
    'why': 'Una relación de equivalencia cumple reflexividad, simetría y transitividad (particionando A en clases). Por el lema del apretón de manos, cada arista incide en 2 extremos, por lo que la suma de grados es 2|E|.',
    'leccion': {
      'concepto': 'Relaciones de equivalencia y el lema del apretón de manos son pilares clásicos de la subárea de Matemáticas Discretas en EGEL.',
      'regla': 'Equivalencia = Reflexiva + Simétrica + Transitiva (Orden parcial cambia simétrica por antisimétrica). Suma de grados = 2|E|.',
      'pasos': 'Distingue equivalencia (transitiva) de orden parcial (antisimétrica), y recuerda que cada arista aporta 2 al conteo total de grados.'
    }
  },
  {
    'id': 'a62', 'area': 'algoritmia', 'tipo': 'choice2',
    'tema': 'Reactivo de innovación (choice): Casos ideales para Tablas Hash',
    'q': 'Seleccione las DOS operaciones o escenarios donde una tabla hash bien dimensionada supera claramente a un árbol binario de búsqueda balanceado.',
    'opts': [
      'Verificar en O(1) promedio si un identificador de sesión ya existe en memoria',
      'Contar frecuencias exactas de palabras en un documento sin requerir salida ordenada',
      'Obtener todos los registros cuyas fechas caen dentro de un rango [t1, t2]',
      'Recuperar en O(log n) el elemento mínimo y el sucesor inmediato de una clave',
      'Garantizar estrictamente O(1) en el peor caso ante cualquier entrada adversarial sin rehashing'
    ],
    'a': 0, 'correctas': [0, 1],
    'why': 'Las tablas hash brillan en búsquedas exactas y conteo de frecuencias en O(1) promedio; en cambio, no preservan orden para rangos ni sucesores (territorio de BST/B-Tree) y su peor caso sin medidas especiales puede ser O(n).',
    'leccion': {
      'concepto': 'Elegir entre Tabla Hash y BST depende de si necesitas ordenamiento/rangos o solo búsqueda exacta por clave.',
      'regla': 'Búsqueda exacta y conteo de frecuencias -> Tabla Hash O(1) promedio. Rangos, mínimo/máximo y orden -> BST/AVL.',
      'pasos': 'Selecciona las dos tareas de igualdad exacta y descarta consultas de rango, orden o garantías imposibles de peor caso.'
    },
    'subarea': '1.2 Estructuras de datos',
  },
  {
    'id': 'a63', 'area': 'algoritmia', 'tipo': 'order',
    'tema': 'Reactivo de innovación (order): Evaluación de expresión postfija con Pila',
    'q': 'Al evaluar la expresión en notación postfija (polaca inversa) "5 3 + 2 *" usando una pila, ordene cronológicamente los estados/acciones que ocurren.',
    'opts': [
      'Apilar el operando 5 y luego apilar el operando 3',
      'Al leer "+", desapilar 3 y 5, sumar (8) y apilar el resultado 8',
      'Apilar el operando 2 sobre el 8',
      'Al leer "*", desapilar 2 y 8, multiplicar (16) y apilar el resultado final 16'
    ],
    'a': 0, 'orden_correcto': [0, 1, 2, 3],
    'why': 'En notación postfija se leen los tokens de izquierda a derecha: los operandos se apilan y cada operador binario desapila los dos elementos superiores, aplica la operación y apila el resultado.',
    'leccion': {
      'concepto': 'La notación postfija elimina la necesidad de paréntesis y se evalúa en una sola pasada lineal O(n) con una pila (LIFO).',
      'regla': 'Operando -> push. Operador -> pop derecho, pop izquierdo, calcular y push resultado.',
      'pasos': 'Sigue el orden de lectura de "5 3 + 2 *": primero apila 5 y 3, resuelve +, apila 2 y resuelve *.'
    },
    'subarea': '1.2 Estructuras de datos',
  },
  {
    'id': 'a64', 'area': 'algoritmia', 'grupo_id': 'caso_alg_grafo',
    'tema': 'Multirreactivo (Algoritmia): Camino más corto en red logística (Dijkstra)',
    'texto': 'CASO DE ESTUDIO (Red logística): Una empresa conecta cinco centros de distribución {A, B, C, D, E} mediante rutas bidireccionales con los siguientes costos positivos: (A-B: 2), (A-C: 5), (B-C: 1), (B-D: 6), (C-D: 2), (C-E: 7), (D-E: 1).',
    'q': 'Con base en el caso anterior, ¿cuál es el costo mínimo total para enviar un paquete desde el centro A hasta el centro E?',
    'opts': ['6', '7', '9'], 'a': 0,
    'why': 'La ruta óptima A -> B (2) -> C (1) -> D (2) -> E (1) suma 2 + 1 + 2 + 1 = 6, menor que A-C-D-E (8) o A-B-D-E (9).',
    'leccion': {
      'concepto': 'Con pesos no negativos, el algoritmo de Dijkstra encuentra las distancias mínimas desde el nodo origen expandiendo siempre el vértice no visitado con menor distancia acumulada.',
      'regla': 'Traza distancias paso a paso: dist(A)=0 -> B=2 -> C=min(5, 2+1)=3 -> D=min(2+6, 3+2)=5 -> E=min(3+7, 5+1)=6.',
      'pasos': 'No te quedes con el primer camino directo: A->B->C cuesta 3 (menos que A->C=5), luego C->D cuesta 2 (acumulado 5) y D->E cuesta 1 (total 6).'
    }
  },
  {
    'id': 'a65', 'area': 'algoritmia', 'grupo_id': 'caso_alg_grafo',
    'tema': 'Multirreactivo (Algoritmia): Árbol de expansión mínima en red logística',
    'texto': 'CASO DE ESTUDIO (Red logística): Una empresa conecta cinco centros de distribución {A, B, C, D, E} mediante rutas bidireccionales con los siguientes costos positivos: (A-B: 2), (A-C: 5), (B-C: 1), (B-D: 6), (C-D: 2), (C-E: 7), (D-E: 1).',
    'q': 'Si la empresa desea cablear fibra óptica conectando los cinco centros con el menor costo total posible (sin redundancias), ¿cuál es el costo del Árbol de Expansión Mínima?',
    'opts': ['6', '8', '10'], 'a': 0,
    'why': 'Para 5 nodos se requieren 4 aristas sin ciclos. Ordenando por peso: (B-C: 1), (D-E: 1), (A-B: 2), (C-D: 2). Ninguna forma ciclo y conectan {A,B,C,D,E} con peso total 1 + 1 + 2 + 2 = 6.',
    'leccion': {
      'concepto': 'Un Árbol de Expansión Mínima (MST) conecta todos los V vértices con exactamente V − 1 aristas minimizando la suma global de pesos.',
      'regla': 'Aplica Kruskal: elige las V − 1 aristas más baratas que no cierren ciclos.',
      'pasos': 'Toma (B-C)=1, (D-E)=1, (A-B)=2 y (C-D)=2. Ya tienes 4 aristas para 5 vértices sin ciclos -> suma = 6.'
    },
    'subarea': '1.1 Análisis y diseño de algoritmos',
  },
  {
    'id': 'a66', 'area': 'algoritmia',
    'tema': 'Relación de elementos: Paradigmas de diseño de algoritmos',
    'q': 'Relacione cada paradigma algorítmico con su característica distintiva:\n1. Divide y vencerás\n2. Programación dinámica\n3. Algoritmo voraz (Greedy)\n4. Vuelta atrás (Backtracking)\n\na) Toma la decisión localmente óptima en cada paso sin reconsiderarla\nb) Divide en subproblemas independientes y combina sus soluciones\nc) Almacena resultados de subproblemas superpuestos para evitar recalcularlos\nd) Explora candidatos de forma incremental y retrocede al violar restricciones',
    'opts': ['1b, 2c, 3a, 4d', '1c, 2b, 3a, 4d', '1b, 2a, 3d, 4c'], 'a': 0,
    'why': 'Divide y vencerás resuelve subproblemas independientes (1b); Programación dinámica memoiza subproblemas superpuestos (2c); Voraz elige óptimo local (3a); Backtracking explora y poda al violar restricciones (4d).',
    'leccion': {
      'concepto': 'Los reactivos de relación de elementos son uno de los tres formatos oficiales de opción múltiple del EGEL Plus COMPU.',
      'regla': 'Subproblemas independientes = Divide y vencerás; superpuestos = Dinámica; óptimo local = Voraz; poda/retroceso = Backtracking.',
      'pasos': 'Empareja primero los más inequívocos (3a y 4d) y descarta opciones incompatibles al instante.'
    },
    'subarea': '1.1 Análisis y diseño de algoritmos',
  }
]

print("Algoritmia questions count:", len(ALGORITMIA_QS))
