# 🧠 Área 4: Soluciones de Cómputo Inteligente
> **Peso en el EGEL Plus COMPU:** 30 reactivos (21.4% de la sección disciplinar / 15% del total del examen).

---

## 4.1 Inteligencia Artificial y Búsqueda

### Algoritmos de Búsqueda
* **No Informada (Ciega):**
  * **BFS (Anchura):** Usa Cola. Garantiza la solución con el menor número de pasos en grafos no ponderados, pero consume **memoria exponencial** $O(b^d)$.
  * **DFS (Profundidad):** Usa Pila. Consume **memoria lineal** $O(b \cdot m)$, pero no garantiza encontrar la solución óptima.
* **Informada (Heurística):**
  * **Algoritmo A\*:** Función de evaluación $f(n) = g(n) + h(n)$ (costo real acumulado + costo estimado al objetivo).
  * **Heurística Admisible:** $h(n) \le h^*(n)$ (NUNCA sobreestima el costo real). Garantiza solución óptima en árboles.
  * **Heurística Consistente (Monótona):** Cumple la desigualdad del triángulo $h(n) \le c(n, a, n') + h(n')$. Toda heurística consistente es admisible y garantiza solución óptima en grafos sin reabrir nodos.
* **Juegos con Adversario (Suma Cero):**
  * **Algoritmo Minimax:** Alterna entre maximizar la ganancia propia y minimizar la del oponente.
  * **Poda Alfa-Beta:** Corta ramas si se cumple $\alpha \ge \beta$. **No altera en absoluto la decisión óptima final**, reduciendo exponencialmente los nodos evaluados.

### Sistemas Basados en Conocimiento
* **Encadenamiento hacia Adelante (Forward Chaining):** Guiado por **DATOS** (Data-driven). Parte de hechos observables en la memoria de trabajo y dispara reglas sucesivamente hasta alcanzar conclusiones. Usado en monitoreo y síntesis.
* **Encadenamiento hacia Atrás (Backward Chaining):** Guiado por **METAS** (Goal-driven). Parte de la hipótesis/meta que se quiere demostrar y busca hacia atrás las premisas que la sustentan. Usado en diagnóstico médico y deductivo.

### Lógica Difusa (Fuzzy Logic)
* **Función de Membresía ($\mu(x)$):** Asigna un grado continuo de pertenencia en el intervalo cerrado $[0, 1]$.
* **Operadores de Zadeh:**
  * Conjunción (AND difuso): $\mu_{A \cap B} = \min(\mu_A, \mu_B)$.
  * Disyunción (OR difuso): $\mu_{A \cup B} = \max(\mu_A, \mu_B)$.
  * Negación (NOT difuso): $\mu_{\neg A} = 1 - \mu_A$.
* **Defuzzificación:** Convierte el conjunto difuso agregado de salida en un **valor numérico nítido (crisp)** utilizable por actuadores físicos. El método más utilizado es el **Centroide (Centro de Gravedad - COG)**.

---

## Redes neuronales y aprendizaje profundo (4.1 Inteligencia artificial)

* **Limitación del Perceptrón Simple:** Solo clasifica problemas **linealmente separables**. No puede resolver la función lógica **XOR** (demostrado por Minsky y Papert).
* **Perceptrón Multicapa (MLP):** Agrega capas ocultas con funciones de activación no lineales, convirtiéndose en un aproximador universal de funciones capaz de modelar cualquier frontera de decisión.
* **Funciones de Activación:**
  * **Sigmoide:** Rango $(0, 1)$. Sufre de desvanecimiento de gradiente (*vanishing gradient*).
  * **ReLU (Rectified Linear Unit):** $f(x) = \max(0, x)$. Derivada = 1 para $x > 0$. **Mitiga el vanishing gradient** y es computacionalmente ultraeficiente en capas ocultas.
  * **Softmax:** Capa de salida multiclase. Transforma un vector en probabilidades que **suman exactamente 1**.
* **Entrenamiento y Retropropagación (Backpropagation):** Aplica la **regla de la cadena** del cálculo diferencial para propagar el error de salida hacia las capas iniciales, actualizando pesos sinápticos mediante descenso de gradiente.
* **Sobreajuste (Overfitting):**
  * *Síntoma:* Rendimiento casi perfecto en entrenamiento, pero error muy alto en validación/prueba (alta varianza, bajo sesgo).
  * *Mitigación:* **Dropout** (apagar neuronas aleatoriamente durante el entrenamiento), regularización L1/L2 (Lasso/Ridge), Early Stopping y aumento de datos (*data augmentation*).

---

## 4.2 Minería de Datos y Machine Learning

### Proceso KDD (Knowledge Discovery in Databases)
1. **Selección de Datos:** Identificar subconjuntos y fuentes de interés.
2. **Preprocesamiento:** Limpieza de ruido, manejo de valores atípicos (*outliers*) e imputación de nulos (media/mediana para continuas, moda para categóricas).
3. **Transformación:** Estandarización **Z-score** (media 0 y desviación estándar 1 en una variable no constante de la muestra usada para ajustarla; sensible a valores atípicos) o normalización **Min-Max** (rango $[0, 1]$).
4. **Minería de Datos:** Aplicación del algoritmo de aprendizaje (clasificación, regresión, clustering).
5. **Evaluación / Interpretación:** Validación de patrones útiles extraídos.

### Algoritmos de Machine Learning
* **Supervisado (Tiene etiquetas $Y$):**
  * **Árboles de decisión.** ID3 evalúa la ganancia de información. C4.5 incorpora la razón de ganancia para ajustar el efecto del número de particiones. CART puede emplear impureza de Gini para clasificar.
  * **KNN (K Vecinos Más Cercanos):** Clasificador perezoso basado en distancia euclidiana. Asigna la clase mayoritaria entre los $K$ vecinos más próximos.
* **No Supervisado (Sin etiquetas):**
  * **K-Means:** Agrupa en $K$ clusters asignando puntos al centroide más cercano. El número óptimo de $K$ se determina con el **Método del Codo (Elbow Method)** analizando la inercia (WCSS).
  * **Clustering Jerárquico:** Genera **dendrogramas** con fusiones sucesivas. Enlace simple (mínima distancia) vs enlace completo (máxima distancia).
  * **PCA (Análisis de Componentes Principales):** Técnica de reducción de dimensionalidad que proyecta en nuevos ejes ortogonales reteniendo la máxima varianza de los datos.

### Métricas de Evaluación (Matriz de Confusión)
* **Exactitud (Accuracy):** $\frac{TP + TN}{Total}$. Engañosa en datasets desbalanceados.
* **Precisión (Precision):** $\frac{TP}{TP + FP}$. Mide la exactitud de las predicciones positivas (minimiza falsas alarmas).
* **Sensibilidad / Recall:** $\frac{TP}{TP + FN}$. Mide la proporción de positivos reales identificados (crítica en detección de fraudes o enfermedades).
* **F1-Score:** Media armónica entre Precisión y Recall ($2 \cdot \frac{P \cdot R}{P + R}$).

---

## 4.3 Cómputo Distribuido y Nube

* **Teorema CAP (Brewer):** En un sistema distribuido con partición de red ($P$), solo se puede garantizar **Consistencia ($C$) o Disponibilidad ($A$)**, pero no ambas simultáneamente.
* **Modelos de Nube:**
  * **IaaS (Infraestructura):** Servidores y máquinas virtuales en crudo (AWS EC2).
  * **PaaS (Plataforma):** Entorno de ejecución listo para desplegar código sin gestionar SO (Heroku, App Engine).
  * **SaaS (Software):** Aplicación final completa (Gmail, Office 365).
* **MapReduce:** Paradigma distribuido donde la fase **Map** filtra y emite pares clave-valor en paralelo, y la fase **Reduce** agrega y consolida los resultados por clave.
