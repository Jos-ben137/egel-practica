# Revisión académica del banco EGEL Plus COMPU

Actualizado el 2 de diciembre de 2026. Se revisó el banco público de 305 preguntas de la revisión `b7e2115` y se verificaron los cambios en la versión de 307 preguntas. [Versión de partida](https://github.com/Jos-ben137/egel-practica/tree/b7e21153f427756c626d5e28415d1e1426540187)

## Dictamen

El banco sirve para repasar fundamentos y detectar temas que conviene volver a trabajar. Los casos de caminos mínimos, planificación de CPU, normalización y evaluación de clasificadores permiten resolver un problema y contrastar el procedimiento con una explicación. Los porcentajes indican qué proporción de **estos ejercicios** se respondió correctamente. Para convertirlos en una predicción del Índice Ceneval harían falta datos de calibración y validación con sustentantes. [Modelo de calificación de Ceneval, pp. 49–51](https://www.uv.mx/escolar/egelnacional-2026-III/pdf/pe/GUIA-EGEL-COMPU.pdf#page=49)

## Alcance y método

Se eligieron intencionalmente 41 reactivos de las cinco categorías de la aplicación. La selección incluyó cálculos, definiciones, interpretación de lecturas, preguntas con varias respuestas, ordenamientos, listas desplegables y casos compartidos. En cada uno se contrastaron enunciado, opciones, clave y explicación. Se recalcularon las respuestas numéricas y se consultaron fuentes primarias para los puntos discutibles. La revisión se amplió a otros reactivos cuando se encontró un error relacionado o un posible problema de clasificación.

| Categoría | Cantidad | Identificadores de la muestra principal |
| --- | ---: | --- |
| Algoritmia | 9 | a20, a24, a38, a43, a51, a57, a61, a64, a65 |
| Software de base | 8 | b07, b18, b22, b29, b47, b51, b53, b54 |
| Software de aplicación | 7 | c14, c15, c20, c38, c48, c56, c57 |
| Cómputo inteligente | 8 | d01, d26, d32, d40, d45, d49, d51, d52 |
| Lenguaje y comunicación | 9 | e08, e12, e19, e21, e27, e38, e44, e58, e65 |

Además se contaron todos los reactivos por área, subárea y formato. Se compararon la posición y la longitud de las opciones en todas las preguntas de respuesta única. Los resultados de la muestra intencional no permiten calcular una tasa de error para todo el banco.

## Cambios verificados

- **19 reactivos recibieron correcciones de contenido.** Por ejemplo, c34 y c52 distinguen la firma con clave privada de la verificación con clave pública. El procedimiento matemático depende del esquema. ECDSA y EdDSA ilustran por qué «cifrar el hash» induce a error como definición general. [NIST FIPS 186-5](https://csrc.nist.gov/pubs/fips/186-5/final)
- **Se corrigieron reglas con excepciones relevantes.** Los reactivos e12 y e21 distinguen una cronología de una relación de consecuencia al usar el gerundio. El reactivo c20 distingue la garantía del aislamiento serializable de su implementación mediante bloqueos o detección de conflictos. [RAE y ASALE, apartado 5 de «gerundio»](https://www.rae.es/dpd/gerundio) · [PostgreSQL, aislamiento de transacciones](https://www.postgresql.org/docs/18/transaction-iso.html)
- **Se sustituyeron ejemplos de redacción con coincidencias textuales.** En la versión de partida, las tres alternativas de e58 y dos de e59 coincidían con ejemplos públicos de Ceneval, salvo puntuación. Los ejercicios actuales emplean frases nuevas para evaluar concordancia y tilde diacrítica. [Ejemplos de Ceneval, pp. 35–36](https://www.uv.mx/escolar/egelnacional-2026-III/pdf/pe/GUIA-EGEL-COMPU.pdf#page=35)
- **34 reactivos cambiaron de subárea.** La hiperpaginación y la TLB estaban clasificadas como redes, y la función softmax como cómputo distribuido. Se conservaron los 305 identificadores anteriores. Se añadieron c65, sobre mínimo privilegio, y d53, sobre cuórums de replicación, para disponer de diez ejercicios en cada una de esas subáreas.
- **La versión revisada tiene 238 reactivos disciplinares y 69 transversales.** Hay 276 preguntas de opción única y 31 de formatos interactivos. El simulacro disciplinar selecciona diez de cada una de las 14 subáreas. El completo añade 30 de comprensión lectora y 30 de redacción indirecta. Se verificaron la regeneración reproducible del banco y los modos de 50, 140 y 200 desde la interfaz de prueba. [Estructura del EGEL Plus COMPU, pp. 10–11 y 20](https://www.uv.mx/escolar/egelnacional-2026-III/pdf/pe/GUIA-EGEL-COMPU.pdf#page=10)

## Límites para interpretar un resultado

La interfaz mezcla el orden de las opciones. Aun así, la alternativa correcta es estrictamente la más larga en **161 de las 276** preguntas de respuesta única (58.3 %). Esa señal de redacción puede facilitar respuestas sin dominio del contenido. Asimismo, Seguridad informática y Cómputo distribuido tienen diez ejercicios cada una, justo la cuota del simulacro completo. Quien lo repita volverá a encontrar esos ejercicios.

El examen oficial incluye reactivos piloto que quedan fuera de la calificación y aplica sus propios puntos de corte. La revisión comprobó correspondencia temática y funcionamiento del banco. La dificultad relativa, la capacidad de los reactivos para distinguir grados de dominio y la relación entre los aciertos locales y el resultado oficial siguen sin medirse. [Guía del sustentante, pp. 10 y 49–51](https://www.uv.mx/escolar/egelnacional-2026-III/pdf/pe/GUIA-EGEL-COMPU.pdf#page=49)
