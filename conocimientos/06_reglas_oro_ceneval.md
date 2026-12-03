# Criterios de repaso para EGEL Plus COMPU

## Cómo interpretar la práctica

La aplicación calcula aciertos y porcentajes sobre su propio banco. Ceneval establece puntos de corte por área mediante un procedimiento de calificación independiente. La guía de diciembre de 2026 distribuye el examen completo en 140 reactivos disciplinares y 60 de Lenguaje y Comunicación. Incluye un 15 % de reactivos piloto que quedan fuera de la calificación. [Guía para el sustentante, pp. 10 y 49–51](https://www.uv.mx/escolar/egelnacional-2026-III/pdf/pe/GUIA-EGEL-COMPU.pdf#page=49)

## Conceptos para comprobar durante el repaso

- **Haber existencial.** «Hubo fallas» y «había tres informes» llevan el verbo en singular. Como auxiliar, concuerda con el sujeto, como en «los equipos habían terminado».
- **Gerundio.** Puede expresar simultaneidad, sucesión inmediata o una consecuencia que se infiere de la acción principal. Para narrar hechos separados sin ese vínculo, usa verbos conjugados. [Diccionario panhispánico de dudas, apartado 5](https://www.rae.es/dpd/gerundio)
- **Ordenamiento.** Quicksort tiene tiempo esperado O(n log n) con elección aleatoria del pivote. Particiones reiteradamente desequilibradas pueden llevarlo a O(n²). La versión recursiva usa espacio para la pila. Mergesort clásico sobre arreglos emplea O(n) espacio auxiliar y O(n log n) tiempo en el peor caso.
- **Árboles y grafos.** Inorden entrega las claves ordenadas de un árbol binario de búsqueda. En grafos sin ponderar, BFS usa una cola y encuentra caminos con el menor número de aristas. DFS puede usar una pila o recursión.
- **Caminos mínimos.** Con pesos no negativos se puede aplicar Dijkstra. Bellman-Ford admite aristas negativas y permite detectar ciclos negativos alcanzables.
- **Mochila.** Ordenar por valor/peso resuelve la mochila fraccionaria. Si cada objeto es indivisible, esa regla puede fallar. Para pesos y capacidad enteros, la programación dinámica por capacidad es un método exacto.
- **Normalización.** En 2FN cada atributo no primo depende de cada clave candidata completa. En 3FN, para cada dependencia no trivial X → A, X es superclave o A pertenece a una clave candidata. BCNF exige que el determinante de toda dependencia no trivial sea una superclave.
- **SQL.** WHERE filtra filas antes de agrupar. HAVING filtra los grupos y se admite incluso cuando toda la consulta constituye un único grupo.
- **Búsqueda A\*.** Una heurística admisible acota por debajo el costo restante. En búsqueda en grafo sin reapertura de nodos se usa una heurística consistente con valor cero en la meta para garantizar optimalidad.
- **Clasificación.** Un perceptrón de una capa con frontera lineal no separa XOR en sus dos variables originales. Una red con capa oculta y activación no lineal puede hacerlo.
- **Firma digital.** El firmante usa su clave privada. El verificador comprueba la firma y el mensaje con la clave pública auténtica del firmante. El cálculo concreto depende del esquema, como ECDSA o EdDSA. [Estándar de firmas digitales del NIST](https://csrc.nist.gov/pubs/fips/186-5/final)
- **Consultas parametrizadas.** Vincular los valores a parámetros mantiene separados los datos y la estructura SQL. Si la aplicación admite nombres de columnas u órdenes de clasificación elegidos por el usuario, puede seleccionarlos de una lista permitida.
- **Teorema CAP.** Durante una partición de red, un sistema distribuido no puede garantizar simultáneamente consistencia linealizable y disponibilidad para toda solicitud a un nodo operativo.

## Calculadora científica Casio fx-991EX (ClassWiz)

La guía de diciembre de 2026 permite calculadora científica no programable. Los nombres de menú siguientes corresponden a la fx-991EX. [Guía de Ceneval, p. 48](https://www.uv.mx/escolar/egelnacional-2026-III/pdf/pe/GUIA-EGEL-COMPU.pdf#page=48) · [Manual de Casio](https://education.casio.co.uk/resources/manuals/fx-991EX-User-Guide/)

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
