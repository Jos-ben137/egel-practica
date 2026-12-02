# ⚙️ Área 2: Desarrollo de Software de Base
> **Peso en el EGEL Plus COMPU:** 30 reactivos (21.4% de la sección disciplinar / 15% del total del examen).

---

## 2.1 Arquitectura de Computadoras y Sistemas Operativos

### Arquitecturas Fundamentales
* **Von Neumann:** Modelo de "programa almacenado". Datos e instrucciones residen en la **misma memoria física** y compiten por el mismo bus (cuello de botella de Von Neumann).
* **Harvard:** Posee **memorias físicas y buses separados** para instrucciones y datos. Permite leer la siguiente instrucción mientras se opera sobre datos en memoria.

### Ciclo de Instrucción del CPU
1. **Fetch (Búsqueda):** El **Contador de Programa (PC)** tiene la dirección de la siguiente instrucción. La instrucción viaja al **Registro de Instrucción (IR)** y el PC se incrementa.
2. **Decode (Decodificación):** La Unidad de Control interpreta el código de operación (OpCode).
3. **Execute (Ejecución):** La ALU realiza operaciones aritmético-lógicas y almacena resultados en registros acumuladores o memoria.

### Procesos e Hilos (Threads)
* **Proceso:** Instancia de un programa en ejecución. Tiene su propio espacio de direcciones aislado en memoria.
* **Hilos:** Subtareas ligeras dentro del mismo proceso.
  * **Comparten:** Código, variables globales, memoria dinámica (heap) y archivos abiertos.
  * **Tienen propio:** ID de hilo, registros de CPU, Contador de Programa (PC) y **pila de llamadas (stack)**.

### Gestión de Memoria
* **Paginación:** La memoria física se divide en marcos de **tamaño fijo** y la memoria lógica en páginas del mismo tamaño. Elimina la fragmentación externa pero genera **fragmentación interna**.
* **Segmentación:** Divide la memoria en bloques lógicos de **tamaño variable** (código, datos, pila). Produce **fragmentación externa**.
* **Memoria Virtual:** Permite ejecutar procesos cuyo tamaño supera la memoria física disponible usando espacio en disco (swap).
* **TLB (Translation Lookaside Buffer):** Memoria caché de hardware ultrarrápida dentro del CPU que guarda las traducciones recientes de direcciones virtuales a físicas.
* **Hiperpaginación (Thrashing):** Ocurre cuando el sistema operativo pasa más tiempo intercambiando páginas entre RAM y disco que ejecutando instrucciones útiles.
* **Algoritmos de reemplazo de páginas:**
  * **FIFO:** Reemplaza la página más antigua (sufre de la Anomalía de Belady).
  * **Óptimo (OPT):** Reemplaza la página que no se usará por más tiempo en el futuro (cota teórica inalcanzable).
  * **LRU (Least Recently Used):** Reemplaza la página no usada recientemente mirando el pasado.

### Planificación de CPU
* **No Apropiativos (Cooperativos):** El proceso retiene el CPU hasta terminar o pedir E/S voluntariamente (ej. **FCFS**, SJF no apropiativo).
* **Apropiativos:** El SO desaloja al proceso cuando expira su tiempo o llega uno prioritario (ej. **Round Robin**, SRTF).
* **Round Robin (RR):** Asigna un cuanto de tiempo (*quantum*).
  * *Quantum muy grande:* Degenera en FCFS (FIFO).
  * *Quantum muy pequeño:* Sobrecarga excesiva (*overhead*) por continuos cambios de contexto.
* **SJF (Shortest Job First):** Minimiza el tiempo de espera promedio, pero puede provocar **inanición (starvation)** de procesos largos.

### Interbloqueos (Deadlocks)
Las **4 condiciones necesarias de Coffman** (deben ocurrir simultáneamente):
1. **Exclusión Mutua:** Los recursos no son compartibles.
2. **Retención y Espera:** Un proceso retiene recursos mientras espera otros.
3. **No Apropiación:** Los recursos no pueden ser quitados por la fuerza.
4. **Espera Circular:** Cadena cerrada de procesos donde cada uno espera un recurso del siguiente.
* **Algoritmo del Banquero de Dijkstra:** Técnica de **evitación** de deadlocks verificando si otorgar un recurso mantiene el sistema en un **estado seguro**.
* **Sincronización:** **Mutex** (bloqueo binario 0/1 para exclusión mutua de 1 hilo) vs **Semáforo Contador** (entero $N$ para gestionar $N$ unidades de recursos disponibles).

### Almacenamiento RAID
* **RAID 0 (Stripping):** Divide datos por bloques. Máxima velocidad, pero **cero tolerancia a fallos** (si un disco muere, se pierde todo).
* **RAID 1 (Mirroring):** Espejo exacto. Duplica el costo, tolera fallo de 1 disco.
* **RAID 5 (Paridad distribuida):** Divide datos y distribuye bloques de paridad en todos los discos. Tolera el fallo de **1 disco**. Requiere mínimo **3 discos**.

---

## 2.2 Compiladores y Teoría de Autómatas

### Fases del Compilador
1. **Análisis Léxico (Scanner):** Lee caracteres y agrupa en **tokens** válidos (palabras clave, identificadores, operadores).
2. **Análisis Sintáctico (Parser):** Verifica que los tokens respeten la **gramática del lenguaje** y construye el Árbol Sintáctico (AST).
   * *Descendente LL(k):* Top-down (desde la raíz predice hojas).
   * *Ascendente LR(k):* Bottom-up (reduce desde las hojas con shift-reduce; más potente).
3. **Análisis Semántico:** Verifica tipos de datos, compatibilidad y declaraciones previas.
4. **Tabla de Símbolos:** Estructura de datos central que almacena identificadores, tipos, ámbitos (*scopes*) y direcciones a lo largo de **todas** las fases.
5. **Generación de Código Intermedio:** Produce representaciones independientes de la máquina como el **Código de Tres Direcciones (TAC)** (máximo 1 operador y 3 direcciones por instrucción).

### Jerarquía de Chomsky
| Tipo | Gramática / Lenguaje | Modelo de Cómputo que lo Reconoce | Aplicación Típica |
| :--- | :--- | :--- | :--- |
| **Tipo 3** | **Regulares** | **Autómata Finito (AFD / AFND)** | Expresiones regulares, tokens léxicos |
| **Tipo 2** | **Libres de Contexto** | **Autómata con Pila (PDA)** | Sintaxis de lenguajes de programación, balanceo de llaves `{}` |
| **Tipo 1** | **Sensibles al Contexto** | Autómata Linealmente Acotado | Análisis semántico contextual |
| **Tipo 0** | **Recursivamente Enumerables** | **Máquina de Turing** | Cómputo universal, algoritmos generales |

* Operadores Regulares: `*` (Kleene, 0 o más), `+` (1 o más), `?` (0 o 1 vez).

---

## 2.3 Redes de Computadoras

### Modelo OSI (7 Capas) vs TCP/IP (4 Capas)
1. **Capa 7 - Aplicación:** HTTP, HTTPS, DNS, DHCP, SSH, FTP (interfaz directa con programas).
2. **Capa 6 - Presentación:** Cifrado, compresión, serialización (TLS/SSL, JSON).
3. **Capa 5 - Sesión:** Control de diálogos y sesiones activas.
4. **Capa 4 - Transporte:** Segmentos. **TCP** (orientado a conexión, confiable, 3-way handshake SYN-SYNACK-ACK) vs **UDP** (sin conexión, rápido, streaming).
5. **Capa 3 - Red:** Paquetes. Direccionamiento lógico y enrutamiento con **IP (IPv4/IPv6)**. Routers.
6. **Capa 2 - Enlace de Datos:** Tramas (*Frames*). Direcciones físicas **MAC**, delimitación de tramas y detección de errores locales. Switches.
7. **Capa 1 - Física:** Bits. Señales eléctricas, cables, fibra óptica.

### Protocolos Clave
* **DNS (Domain Name System):** Traduce nombres de dominio legibles a direcciones IP numéricas.
* **ARP (Address Resolution Protocol):** Obtiene la dirección física MAC a partir de una dirección IP conocida en la red local.
* **DHCP (Dynamic Host Configuration Protocol):** Asigna parámetros IP dinámicamente mediante las 4 fases **DORA** (Discover, Offer, Request, Acknowledge).
* **ICMP:** Diagnóstico de red. `ping` (Echo Request/Reply) y `traceroute` (paquetes con TTL incremental que reciben mensajes ICMP *Time to Live exceeded*).
* **Enrutamiento:** **OSPF** (IGP interior basado en estado de enlace y Dijkstra) vs **BGP** (EGP exterior basado en vector de caminos entre sistemas autónomos).
* **Cálculo de Subredes CIDR:** Una red `/26` deja $32 - 26 = 6$ bits para host $\\to 2^6 - 2 = 62$ hosts utilizables (se restan 2 por red y broadcast).
