# 📘 Área 1: Algoritmia y Estructuras de Datos
> **Peso en el EGEL Plus COMPU:** 40 reactivos (28.6% de la sección disciplinar / 20% del total del examen).

---

## 1.1 Análisis y Diseño de Algoritmos

### Notación Asintótica (Big-O)
La notación asintótica describe el comportamiento del tiempo de ejecución o espacio de memoria cuando el tamaño de entrada $n$ tiende a infinito.

| Complejidad | Nombre | Ejemplo Típico | Comportamiento |
| :--- | :--- | :--- | :--- |
| **$O(1)$** | Constante | Acceso por índice en un arreglo, push/pop en pila | Instantáneo, no depende de $n$ |
| **$O(\log n)$** | Logarítmica | Búsqueda binaria, operaciones en montículo binario (heap) | Divide el problema a la mitad en cada paso |
| **$O(n)$** | Lineal | Búsqueda lineal, recorrido de lista enlazada | Una operación por elemento |
| **$O(n \log n)$** | Lineal-logarítmica | Quicksort (promedio), Mergesort, Heapsort | Límite teórico inferior de ordenamiento por comparación |
| **$O(n^2)$** | Cuadrática | Ordenamiento burbuja, selección, inserción, ciclos anidados | Dos ciclos de $0$ a $n-1$ |
| **$O(2^n)$** | Exponencial | Subconjuntos (conjunto potencia), Torres de Hanói | Inviable para $n > 40$ |

### Técnicas de Diseño Algorítmico
1. **Divide y Vencerás (Divide and Conquer):**
   * Divide el problema en subproblemas disjuntos más pequeños del mismo tipo, los resuelve recursivamente y combina sus soluciones.
   * *Ejemplos:* Búsqueda binaria, Mergesort, Quicksort, multiplicación de matrices de Strassen.
   * *Resolución de recurrencias:* **Teorema Maestro** para $T(n) = aT(n/b) + O(n^d)$.
2. **Programación Dinámica (Dynamic Programming):**
   * Se aplica cuando el problema posee:
     1. **Subestructura óptima:** La solución global óptima se compone de soluciones óptimas de subproblemas.
     2. **Subproblemas superpuestos:** Los mismos subproblemas se resuelven repetidamente.
   * Guarda los resultados intermedios en una tabla (memoización o tabulación) para no recalcularlos.
   * *Ejemplos:* Mochila 0/1 (Knapsack), Subsecuencia Común más Larga (LCS), Floyd-Warshall.
3. **Algoritmos Voraces (Greedy):**
   * Eligen la mejor opción local inmediata en cada paso esperando alcanzar el óptimo global. No reconsideran decisiones pasadas.
   * *Ejemplos:* Dijkstra (caminos más cortos sin pesos negativos), Kruskal y Prim (Árbol de Expansión Mínima MST), Codificación de Huffman.
   * *Trampa Ceneval:* Falla en problemas como la Mochila 0/1 (donde no se pueden fraccionar objetos).
4. **Vuelta Atrás (Backtracking):**
   * Búsqueda exhaustiva sistemática en profundidad en un árbol de decisiones con poda de ramas inviables.
   * *Ejemplos:* N-Reinas, Sudoku, problema del viajero (fuerza bruta podada).

---

## 1.2 Estructuras de Datos

### Lineales
* **Arreglos (Arrays):** Memoria contigua. Acceso por índice en $O(1)$. Inserción/borrado al inicio en $O(n)$ por desplazamiento.
* **Listas Enlazadas (Linked Lists):** Nodos con apuntadores. Inserción al inicio en $O(1)$. Acceso por índice en $O(n)$.
* **Pilas (Stacks):** Política **LIFO** (Last In, First Out). Operaciones `push` y `pop` en $O(1)$. Se usan en evaluación de expresiones postfijas, llamadas a funciones y DFS.
* **Colas (Queues):** Política **FIFO** (First In, First Out). Operaciones `enqueue` y `dequeue` en $O(1)$. Se usan en colas de impresión, buffers y BFS.
* **Colas de Prioridad (Priority Queues):** Implementadas eficientemente con **Montículos Binarios (Heaps)**. Consulta del elemento prioritario en $O(1)$, inserción y extracción en $O(\log n)$.

### No Lineales
* **Árboles Binarios de Búsqueda (ABB):** Menores a la izquierda, mayores a la derecha.
  * Búsqueda promedio: $O(\log n)$.
  * Peor caso (árbol degenerado en lista): $O(n)$.
  * **Recorrido Inorden:** Izquierda $\to$ Raíz $\to$ Derecha. **SIEMPRE produce los elementos en orden ascendente**.
* **Árboles Balanceados (AVL):**
  * Factor de balance $FB = \text{altura}(derecha) - \text{altura}(izquierda) \in \{-1, 0, +1\}$.
  * Corrige desbalances de $\pm 2$ mediante rotaciones simples (LL, RR) o dobles (LR, RL).
* **Tablas Hash:**
  * Acceso, inserción y borrado promedio en $O(1)$.
  * Colisiones: **Encadenamiento separado** (listas enlazadas en cada celda) vs **Direccionamiento abierto** (sondeo lineal, cuadrático, doble hash).
* **Grafos:**
  * Representación: **Matriz de adyacencia** ($O(V^2)$, óptima para grafos densos y consulta de arista $(u,v)$ en $O(1)$) vs **Lista de adyacencia** ($O(V + E)$, óptima para grafos dispersos).
  * Recorridos: **BFS** usa Cola (por niveles, camino más corto en saltos); **DFS** usa Pila o recursión (profundidad con retroceso).

---

## 1.3 Matemáticas Discretas y Lógica Computacional

* **Sistemas Numéricos:**
  * Binario $\to$ Decimal: Sumar potencias de 2 activas ($1011_2 = 8 + 0 + 2 + 1 = 11$).
  * Hexadecimal $\to$ Binario: Cada dígito hex equivale a 4 bits ($2F_{16} = 0010\ 1111_2 = 47_{10}$).
* **Combinatoria:**
  * Permutaciones ($P(n,r) = \frac{n!}{(n-r)!}$): **El orden SÍ importa** (ej. puestos 1°, 2°, 3°).
  * Combinaciones ($C(n,r) = \frac{n!}{r!(n-r)!}$): **El orden NO importa** (ej. elegir 2 frutas de 5).
  * Principio multiplicativo: Etapa A ($m$) y Etapa B ($n$) $\to m \times n$.
* **Conjuntos:**
  * Conjunto potencia: Un conjunto de $n$ elementos tiene exactamente $2^n$ subconjuntos.
  * Diferencia simétrica ($A \Delta B$): Elementos en $A$ o en $B$, pero no en ambos ($(A \cup B) \setminus (A \cap B)$). Equivale al operador XOR.
* **Lógica Booleana:**
  * Implicación condicional: $(p \to q) \equiv (\neg p \lor q)$.
  * Leyes de De Morgan: $\neg(p \land q) \equiv \neg p \lor \neg q$ y $\neg(p \lor q) \equiv \neg p \land \neg q$.
  * Absorción: $A + A \cdot B = A$ y $A \cdot (A + B) = A$.
  * Reglas de deducción: **Modus Ponens** ($p \to q, p \vdash q$), **Modus Tollens** ($p \to q, \neg q \vdash \neg p$).
  * Redes de Petri: Modelan sistemas concurrentes y asíncronos mediante lugares, transiciones y fichas (*tokens*).
