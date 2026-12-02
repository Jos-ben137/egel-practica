# Resumen Estratégico: Criterios Clave para el EGEL Plus COMPU

---

## Criterios Frecuentes y Errores Comunes en CENEVAL

1. **Haber Impersonal NUNCA se pluraliza:** Busca siempre "hubo", "había", "habrá". Descarta de inmediato opciones con *"hubieron"* o *"habían"*.
2. **Gerundio de Posterioridad es Ilegal:** Si una acción pasa después de otra, busca verbos coordinados con "y" (ej. *"chocó y murió"*, nunca *"chocó, muriendo después"*).
3. **Quicksort en el Peor Caso es Cuadrático:** En el caso promedio es $O(n \log n)$, pero si el pivote es el mínimo/máximo degenera en $O(n^2)$.
4. **Mergesort vs Quicksort en Memoria:** Mergesort garantiza $O(n \log n)$ siempre, pero necesita memoria auxiliar $O(n)$. Quicksort ordena in-situ $O(1)$ espacio auxiliar.
5. **En un ABB el recorrido Inorden SIEMPRE está Ordenado:** Izquierda $\to$ Raíz $\to$ Derecha entrega los datos de menor a mayor ascendente.
6. **BFS usa Cola; DFS usa Pila:** BFS recorre por niveles concéntricos (camino más corto en saltos); DFS se hunde por ramas hasta topar con pared.
7. **Dijkstra NO soporta Pesos Negativos:** Si hay aristas negativas, la opción correcta es Bellman-Ford.
8. **Mochila 0/1 exige Programación Dinámica:** El algoritmo voraz (greedy) falla en la mochila 0/1; solo funciona en la mochila fraccionaria.
9. **Formas Normales en 3 Segundos:**
   * **1FN:** Valores atómicos, cero listas o arreglos en una celda.
   * **2FN:** En 1FN + sin dependencias parciales de clave compuesta.
   * **3FN:** En 2FN + sin dependencias transitivas entre no claves.
   * **BCNF:** Todo determinante funcional $X \to Y$ debe ser superclave.
10. **HAVING va con GROUP BY; WHERE va con Filas:** No se pueden poner funciones agregadas (`SUM`, `COUNT`) dentro de un `WHERE`.
11. **Heurística Admisible en A\*:** NUNCA debe sobreestimar el costo real al objetivo ($h(n) \le h^*(n)$).
12. **Perceptrón Simple no puede resolver XOR:** Solo clasifica problemas linealmente separables; necesita capas ocultas (MLP).
13. **Firma Digital usa la Llave PRIVADA:** Se firma cifrando el hash con la llave privada del autor y se verifica con la llave pública.
14. **Prevenir Inyecciones SQL:** La única respuesta válida son **Sentencias Preparadas con Consultas Parametrizadas** (Prepared Statements).
15. **Teorema CAP:** En presencia de partición de red ($P$), eliges entre Consistencia ($C$) o Disponibilidad ($A$).

---

## Referencia de Calculadora Científica: Casio fx-991EX (ClassWiz)

*(Calculadora científica no programable permitida por la Guía para el sustentante, pág. 48.)*

### Comandos básicos de navegación
- **`MENU` → `1` (`Calculate`):** regresa siempre al modo normal de cálculo.
- **`S⇔D`** (arriba de `DEL`): alterna resultado entre fracción y decimal.
- **`SHIFT` → `9` → `1` → `=` → `AC`:** reinicia únicamente la configuración si cambiaste radianes/grados o formato sin querer.

### 1. Conversiones de bases y operadores bit a bit (`MENU` → `3` `BASE-N`)
*Útil en Algoritmia 1.3 (sistemas numéricos, compuertas) y Redes 2.3 (máscaras IPv4/CIDR).*
1. Entra con **`MENU` → `3`**.
2. Elige la base de entrada con la tecla correspondiente (etiqueta azul arriba de la tecla):
   - **`x²`** = `DEC` (decimal)
   - **`x^■`** = `HEX` (hexadecimal; letras `A–F` con las teclas `(-)`, `° ' "`, `hyp`, `sin`, `cos`, `tan`)
   - **`log`** = `BIN` (binario)
   - **`ln`** = `OCT` (octal)
3. Teclea el número y presiona **`=`**.
4. Presiona cualquiera de las otras teclas (`DEC`, `HEX`, `BIN`, `OCT`) para convertir al instante.
5. **Operadores lógicos bit a bit:** presiona **`OPTN`** → flecha abajo → `and`, `or`, `xor`, `xnor`, `Not`, `Neg`.
6. Vuelve al modo normal con **`MENU` → `1`**.

### 2. Combinatoria, factoriales, logaritmos y sumatorias (`MENU` → `1`)
*Útil en Algoritmia 1.1/1.3, Redes y Minería de datos 4.2 (Entropía).*
- **Factorial ($n!$):** número → **`SHIFT`** → **`x⁻¹`** (ej. `5! = 120`).
- **Permutaciones ($P(n,r)$):** `n` → **`SHIFT`** → **`×`** → `r` → **`=`** (el orden sí importa).
- **Combinaciones ($\binom{n}{r}$):** `n` → **`SHIFT`** → **`÷`** → `r` → **`=`** (el orden no importa).
- **Logaritmo en base 2 ($\log_2 x$):** tecla **`log■□`** → `2` → **`▶`** → `x` → **`=`** (ideal para árboles, búsqueda binaria, bits de subred y entropía $-\sum p_i \log_2 p_i$).
- **Sumatoria ($\sum$):** **`SHIFT`** → **`x`** (verifica el total de iteraciones de ciclos anidados).

### 3. Multiplicación de matrices hasta 4×4 (`MENU` → `4` `Matrix`)
*Útil en Algoritmia 1.3 (álgebra lineal y matrices de adyacencia).*
1. **`MENU` → `4`** → **`1`** (`MatA`) → elige filas y columnas → llena valores con **`=`**.
2. **`OPTN`** → **`1`** (`Define Matrix`) → **`2`** (`MatB`) → elige dimensiones y llena valores.
3. Presiona **`AC`**.
4. **`OPTN`** → **`3`** (`MatA`) → **`×`** → **`OPTN`** → **`4`** (`MatB`) → **`=`**.
5. Para determinante o inversa: **`OPTN`** → flecha abajo → `Determinant` (`2`), o `MatA` seguido de **`x⁻¹`**.

### 4. Estadística y Z-Score (`MENU` → `6` `Statistics`)
*Útil en Minería de datos 4.2 (media, desviación estándar y escalamiento Z-Score).*
1. **`MENU` → `6`** → **`1`** (`1-Variable`).
2. Captura los datos en la columna `x` dando **`=`** tras cada uno.
3. Presiona **`AC`**, luego **`OPTN`** → **`2`** (`1-Variable Calc`) para ver $\bar{x}$ (media), $\sigma_x$ (desv. estándar poblacional) y $s_x$ (muestral).

### 5. Tabla de valores (`MENU` → `9` `Table`)
*Útil para comparar crecimiento asintótico $f(n)$ vs $g(n)$ o comprobar recurrencias.*
1. **`MENU` → `9`** → escribe `f(x)` (usa tecla **`x`**), presiona **`=`**, opcionalmente escribe `g(x)`, presiona **`=`**.
2. Define `Start`, `End` y `Step` y compara los valores lado a lado.
