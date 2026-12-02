# -*- coding: utf-8 -*-
"""
Área 5: Lenguaje y Comunicación (60 reactivos con lecciones desde cero)
"""

LENGUAJE_QS = [
  # --- e01 a e12 originales enriquecidos ---
  {
    'id': 'e01', 'area': 'lenguaje', 'grupo_id': 'lect_brecha', 'tema': 'Comprensión lectora: Identificación de la idea central',
    'texto': 'La brecha digital no se reduce únicamente conectando escuelas. Un estudio reciente mostró que, aun con internet disponible, los estudiantes de comunidades rurales utilizaban la red principalmente para entretenimiento, mientras que sus pares urbanos la empleaban para buscar información académica y tomar cursos. La diferencia no estaba en el acceso, sino en las habilidades y en el acompañamiento con que contaban.',
    'q': '¿Cuál es la idea central del texto?',
    'opts': ['El acceso a internet es la única causa de la brecha digital', 'La brecha digital también depende de habilidades y acompañamiento, no solo de conectividad', 'Los estudiantes rurales usan menos internet que los urbanos'], 'a': 1,
    'why': 'El texto contrasta acceso igual con usos distintos y atribuye la diferencia a habilidades y acompañamiento.',
    'leccion': {
      'concepto': 'La idea central es la tesis principal que el autor defiende en todo el párrafo. No es un detalle secundario ni una frase aislada, sino la conclusión que engloba todo el mensaje.',
      'regla': 'Estrategia EGEL para idea central: descarta opciones demasiado absolutistas ("la única causa"), falsas o que sean solo un dato secundario (ej. "los rurales usan menos").',
      'pasos': 'El autor dice: conectar no basta; la brecha real son las habilidades y el acompañamiento.'
    }
  },
  {
    'id': 'e02', 'area': 'lenguaje', 'grupo_id': 'lect_brecha', 'tema': 'Comprensión lectora: Inferencia lógica',
    'texto': 'La brecha digital no se reduce únicamente conectando escuelas. Un estudio reciente mostró que, aun con internet disponible, los estudiantes de comunidades rurales utilizaban la red principalmente para entretenimiento, mientras que sus pares urbanos la empleaban para buscar información académica y tomar cursos. La diferencia no estaba en el acceso, sino en las habilidades y en el acompañamiento con que contaban.',
    'q': 'Del texto se infiere que la solución más completa sería:',
    'opts': ['Instalar más antenas de internet en zonas rurales', 'Acompañar la conectividad con formación en habilidades digitales', 'Prohibir el uso de internet para entretenimiento'], 'a': 1,
    'why': 'Si la diferencia está en habilidades y acompañamiento, la política debe cubrir ambos factores.',
    'leccion': {
      'concepto': 'Una inferencia es una deducción lógica no dicha con palabras exactas, pero que se desprende inevitablemente de las premisas planteadas por el autor.',
      'regla': 'Si el autor demostró que tener antena no resolvió el problema porque faltaban habilidades y acompañamiento, la solución lógica debe incluir esa capacitación.',
      'pasos': 'Deducción directa de la causa raíz: Conectividad + Capacitación.'
    }
  },
  {
    'id': 'e03', 'area': 'lenguaje', 'grupo_id': 'lect_brecha', 'tema': 'Estructura textual: Marcadores discursivos de contraste',
    'texto': 'La brecha digital no se reduce únicamente conectando escuelas. Un estudio reciente mostró que, aun con internet disponible, los estudiantes de comunidades rurales utilizaban la red principalmente para entretenimiento, mientras que sus pares urbanos la empleaban para buscar información académica y tomar cursos. La diferencia no estaba en el acceso, sino en las habilidades y en el acompañamiento con que contaban.',
    'q': 'La expresión "no estaba en el acceso, sino en las habilidades" cumple la función de:',
    'opts': ['Corregir una idea previa y precisar la causa real', 'Resumir el objetivo del estudio', 'Introducir un ejemplo que ilustra el acceso'], 'a': 0,
    'why': 'La estructura "no… sino…" descarta la explicación esperada y propone la verdadera.',
    'leccion': {
      'concepto': 'La fórmula retórica "no X, sino Y" se llama estructura adversativa excluyente: sirve para rechazar una creencia común equivocada (X) y sustituirla de inmediato por la causa verdadera (Y).',
      'regla': '"No... sino..." = refutar una suposición errónea y posicionar la afirmación correcta.',
      'pasos': 'Rechaza el acceso como causa y precisa que la causa son las habilidades.'
    }
  },
  {
    'id': 'e04', 'area': 'lenguaje', 'tema': 'Redacción indirecta: Dequeísmo',
    'q': '¿Cuál oración está redactada correctamente?',
    'opts': ['Pienso de que el examen será difícil.', 'Pienso que el examen será difícil.', 'Pienso de que el examen será difícil de aprobar.'], 'a': 1,
    'why': 'El verbo "pensar" no rige la preposición "de": se dice "pienso que".',
    'leccion': {
      'concepto': 'El dequeísmo es el vicio de meter "de" antes de "que" cuando el verbo no lo pide (ej. decir *"creo de que"* o *"pienso de que"*).',
      'regla': 'Truco infalible de Ceneval: sustituye todo lo que sigue al verbo por "ESO" y haz la pregunta: "¿Qué pienso?" -> "Pienso ESO" (correcto: pienso que). Si dijeras "¿De qué pienso?" sonaría disparatado.',
      'pasos': 'Pensar algo (no pensar de algo) -> "Pienso que".'
    }
  },
  {
    'id': 'e05', 'area': 'lenguaje', 'tema': 'Concordancia gramatical: Verbos impersonales (Haber)',
    'q': '¿Cuál oración presenta concordancia correcta?',
    'opts': ['Habían muchas personas en la sala.', 'Había muchas personas en la sala.', 'Hubieron muchas personas en la sala.'], 'a': 1,
    'why': 'Con el verbo haber impersonal, el verbo se mantiene en singular: "había muchas personas".',
    'leccion': {
      'concepto': 'Cuando el verbo "haber" expresa existencia ("hay gente"), es impersonal: NO tiene sujeto. Lo que le sigue ("muchas personas") es objeto directo, no sujeto, por lo que el verbo JAMÁS se pluraliza.',
      'regla': 'Regla de oro de Ceneval: "Había", "hubo" y "habrá" SIEMPRE van en singular. Decir *"habían personas"* o *"hubieron problemas"* es un error gramatical grave.',
      'pasos': 'Haber impersonal siempre en singular: "Había muchas personas".'
    }
  },
  {
    'id': 'e06', 'area': 'lenguaje', 'tema': 'Conectores lógicos: Conectores de contraste y concesión',
    'q': 'Complete correctamente: "Aprobó el examen, ___ no había estudiado lo suficiente."',
    'opts': ['aunque', 'por lo tanto', 'porque'], 'a': 0,
    'why': 'La relación es de contraste, no de consecuencia ni de causa.',
    'leccion': {
      'concepto': 'El conector lógico debe reflejar la relación semántica real entre las ideas: 1) "aunque" introduce una objeción que no impide el hecho (concesivo/contraste), 2) "por lo tanto" es consecuencia, 3) "porque" es causa.',
      'regla': 'Aprobar sin estudiar es una contradicción o contraste superado -> conector concesivo "aunque".',
      'pasos': 'No es consecuencia ni causa; es una relación de contraste = "aunque".'
    }
  },
  {
    'id': 'e07', 'area': 'lenguaje', 'tema': 'Ortografía de grafías dudosas: "A través"',
    'q': '¿Cuál opción está escrita correctamente?',
    'opts': ['A travéz de la ventana', 'A través de la ventana', 'Atravez de la ventana'], 'a': 1,
    'why': 'La forma correcta es "a través", con acento en la e y separada.',
    'leccion': {
      'concepto': 'La locución preposicional "a través" siempre se escribe en dos palabras separadas, con "s" final y con tilde en la "é" por ser palabra aguda terminada en s.',
      'regla': '"A través": siempre separado, siempre con "s", siempre con tilde en la "é". ("Travesía" deriva de "través", de la misma familia léxica).',
      'pasos': 'Descarta las opciones con "z" o pegadas: la única válida es "A través".'
    }
  },
  {
    'id': 'e08', 'area': 'lenguaje', 'tema': 'Puntuación: Enumeraciones y conjunción copulativa',
    'q': '¿Qué oración está puntuada correctamente?',
    'opts': ['Compré pan, leche y café.', 'Compré pan, leche, y café.', 'Compré, pan, leche y café.'], 'a': 0,
    'why': 'En una enumeración, la conjunción "y" sustituye a la coma final del último elemento.',
    'leccion': {
      'concepto': 'En español, los elementos de una lista se separan con comas, pero el último elemento se enlaza con la conjunción "y" (o "e"), la cual reemplaza a la coma. No se usa la coma oxford del inglés en enumeraciones simples.',
      'regla': 'Estructura correcta: A, B y C. No se pone coma antes de la "y" en listas simples, ni se pone coma entre el verbo y el primer elemento.',
      'pasos': 'Forma limpia: "Compré pan, leche y café."'
    }
  },
  {
    'id': 'e09', 'area': 'lenguaje', 'tema': 'Registro lingüístico: Registro formal en correo académico',
    'q': 'En un correo a un profesor, ¿cuál opción usa el registro adecuado?',
    'opts': ['Oye, ¿me pasas el archivo?', '¿Podría compartirme el archivo, por favor?', 'Pásame el archivo ya.'], 'a': 1,
    'why': 'El registro formal académico requiere cortesía y tratamiento de usted.',
    'leccion': {
      'concepto': 'La comunicación profesional y académica exige adecuar el registro: respeto a la jerarquía, fórmulas de cortesía condicional ("¿podría...?"), fórmulas de agradecimiento y tratamiento formal.',
      'regla': 'En el EGEL descarta siempre opciones con tuteo informal ("oye", "pásame"), imperativos agresivos o coloquialismos.',
      'pasos': 'Tono respetuoso y formal con fórmula de cortesía: "¿Podría compartirme el archivo, por favor?".'
    }
  },
  {
    'id': 'e10', 'area': 'lenguaje', 'tema': 'Ortografía: Los cuatro "porqués"',
    'q': '¿En cuál oración "porqué" está usado correctamente?',
    'opts': ['No entiendo el porqué de su decisión.', 'No entiendo porqué tomó esa decisión.', 'No entiendo el por qué de su decisión.'], 'a': 0,
    'why': '"Porqué" es sustantivo y lleva artículo: "el porqué". Como interrogativo se escribe "por qué".',
    'leccion': {
      'concepto': '"Porqué" (junto y con tilde) es un sustantivo sinónimo de "la razón", "el motivo" o "la causa", y va precedido de un artículo (el porqué, un porqué).',
      'regla': '1) porqué = sustantivo ("el motivo"). 2) por qué = pregunta ("¿Por qué viniste?"). 3) porque = respuesta o causa ("Vine porque quise"). 4) por que = relativo ("la razón por [la] que vino").',
      'pasos': 'Lleva artículo "el" y equivale a "el motivo" -> "el porqué".'
    }
  },
  {
    'id': 'e11', 'area': 'lenguaje', 'tema': 'Tipología textual: Propósito comunicativo persuasivo',
    'q': 'El propósito de un texto que busca convencer al lector de adoptar una postura es:',
    'opts': ['Narrar una secuencia de hechos', 'Persuadir mediante argumentos', 'Describir un objeto con detalle'], 'a': 1,
    'why': 'La función persuasiva o apelativa busca influir en la opinión del receptor con razones.',
    'leccion': {
      'concepto': 'Los textos argumentativos (como un ensayo, editorial o propuesta técnica) tienen como función principal convencer o persuadir al lector de que la postura defendida es la correcta.',
      'regla': 'Narrativo = contar una historia en el tiempo. Descriptivo = decir cómo es algo. Argumentativo = persuadir o convencer con razones.',
      'pasos': '"Convencer / adoptar una postura" = Persuadir mediante argumentos.'
    }
  },
  {
    'id': 'e12', 'area': 'lenguaje', 'tema': 'Sintaxis: Uso indebido del gerundio de posterioridad',
    'q': '¿Cuál oración evita el gerundio incorrecto de posterioridad?',
    'opts': ['Salió de casa, llegando a la escuela a las ocho.', 'Salió de casa y llegó a la escuela a las ocho.', 'Estudió toda la noche, aprobando el examen una semana después.'], 'a': 1,
    'why': 'El gerundio no debe expresar una acción posterior; deben usarse dos verbos coordinados.',
    'leccion': {
      'concepto': 'En español, el gerundio (-ando, -iendo) solo puede expresar acciones simultáneas o inmediatamente anteriores. Si una acción ocurre DESPUÉS de la otra (primero salió y luego llegó), el gerundio es un error grave de posterioridad.',
      'regla': 'El gerundio NUNCA debe expresar una consecuencia o acción posterior. Se deben usar dos verbos conjugados unidos por "y".',
      'pasos': 'Incorrecto: *"chocó, muriendo después"*. Correcto: *"chocó y murió después"*.'
    }
  },

  # --- NUEVOS REACTIVOS LENGUAJE Y COMUNICACIÓN (e13 a e36) ---
  {
    'id': 'e13', 'area': 'lenguaje', 'tema': 'Comprensión lectora técnica: Tesis en ciberseguridad',
    'texto': 'La inminente llegada de computadoras cuánticas comercialmente viables amenaza con volver obsoleta la criptografía asimétrica moderna. Algoritmos como RSA y curvas elípticas, que protegen desde transacciones bancarias hasta secretos de Estado, se basan en la dificultad de factorizar números enteros gigantes, una tarea trivial para el algoritmo cuántico de Shor. Si bien las máquinas con tolerancia a fallas aún tardarán años, la transición a la criptografía poscuántica no puede postergarse: los adversarios ya almacenan hoy tráfico cifrado a la espera de descifrarlo mañana.',
    'q': '¿Cuál es la tesis central defendida por el autor?',
    'opts': ['La migración a estándares criptográficos poscuánticos debe iniciarse de inmediato para mitigar el almacenamiento preventivo de datos', 'Las computadoras cuánticas actuales ya han descifrado todos los algoritmos de curvas elípticas', 'El algoritmo de Shor es una amenaza teórica que no afectará a los bancos comerciales'], 'a': 0,
    'why': 'El autor enfatiza que aunque las máquinas tarden, la transición es urgente hoy porque los atacantes ya capturan tráfico cifrado.',
    'leccion': {
      'concepto': 'La tesis es la conclusión imperativa a la que llega el texto: el mensaje principal que el autor quiere que te lleves a casa.',
      'regla': 'Fíjate en las oraciones conclusivas de cierre: "la transición a la criptografía poscuántica no puede postergarse".',
      'pasos': 'La urgencia de migrar hoy ante la captura preventiva de datos = Tesis central.'
    }
  },
  {
    'id': 'e14', 'area': 'lenguaje', 'tema': 'Comprensión lectora técnica: Inferencia en texto cuántico',
    'texto': 'La inminente llegada de computadoras cuánticas comercialmente viables amenaza con volver obsoleta la criptografía asimétrica moderna. Algoritmos como RSA y curvas elípticas, que protegen desde transacciones bancarias hasta secretos de Estado, se basan en la dificultad de factorizar números enteros gigantes, una tarea trivial para el algoritmo cuántico de Shor. Si bien las máquinas con tolerancia a fallas aún tardarán años, la transición a la criptografía poscuántica no puede postergarse: los adversarios ya almacenan hoy tráfico cifrado a la espera de descifrarlo mañana.',
    'q': 'A partir del texto, se infiere lógicamente que:',
    'opts': ['La información confidencial con valor a largo plazo capturada hoy perderá su secreto en el futuro si no se protege', 'El algoritmo de Shor no funciona con números primos', 'Las computadoras cuánticas sustituirán a los teléfonos móviles en el corto plazo'], 'a': 0,
    'why': 'Si los atacantes almacenan tráfico hoy para descifrarlo mañana, los datos cuya vigencia supere ese lapso quedarán expuestos.',
    'leccion': {
      'concepto': 'La técnica de ataque mencionada se llama "Harvest Now, Decrypt Later" (Cosecha hoy, descifra después). La deducción lógica es que cualquier secreto que deba durar 10 o 20 años está en riesgo hoy.',
      'regla': 'Una inferencia no inventa datos extravagantes (como teléfonos cuánticos), sino que extiende la consecuencia lógica del texto.',
      'pasos': 'Deducción válida: datos capturados hoy perderán confidencialidad futura.'
    }
  },
  {
    'id': 'e15', 'area': 'lenguaje', 'tema': 'Comprensión lectora: Propósito comunicativo en Inteligencia Artificial',
    'texto': 'El uso de sistemas automatizados de reclutamiento ha prometido neutralidad en los procesos de selección laboral. Sin embargo, al ser alimentados con diez años de contrataciones históricas donde predominaron varones en cargos directivos, los modelos aprendieron a penalizar currículos que incluían palabras asociadas a mujeres o universidades femeninas. La neutralidad matemática es una quimera si los algoritmos no son auditados activamente frente a los sesgos sociales inscritos en los datos de entrenamiento.',
    'q': 'El propósito comunicativo del fragmento es:',
    'opts': ['Advertir sobre el riesgo de perpetuar sesgos históricos mediante modelos de IA no auditados', 'Promover el despido de profesionales de recursos humanos para abaratar costos', 'Demostrar que los algoritmos matemáticos son intrínsecamente infalibles y neutros'], 'a': 0,
    'why': 'El autor expone un caso real de sesgo algorítmico para alertar sobre la necesidad de auditar los datos de entrenamiento.',
    'leccion': {
      'concepto': 'Para identificar el propósito comunicativo, pregúntate: "¿Para qué escribió esto el autor?". En este caso, desmonta el mito de la neutralidad de la IA para encender una alarma ética sobre el sesgo.',
      'regla': 'El autor critica la supuesta neutralidad ("es una quimera") y exige auditorías activas -> Propósito de advertencia.',
      'pasos': 'Advertir sobre los sesgos inscritos en los datos de entrenamiento.'
    }
  },
  {
    'id': 'e16', 'area': 'lenguaje', 'tema': 'Comprensión lectora: Significado en contexto',
    'texto': 'El uso de sistemas automatizados de reclutamiento ha prometido neutralidad en los procesos de selección laboral. Sin embargo, al ser alimentados con diez años de contrataciones históricas donde predominaron varones en cargos directivos, los modelos aprendieron a penalizar currículos que incluían palabras asociadas a mujeres o universidades femeninas. La neutralidad matemática es una quimera si los algoritmos no son auditados activamente frente a los sesgos sociales inscritos en los datos de entrenamiento.',
    'q': 'En el texto, la palabra "quimera" se utiliza en el sentido de:',
    'opts': ['Una ilusión o fantasía inalcanzable', 'Un algoritmo matemático altamente optimizado', 'Un monstruo mitológico que destruye servidores'], 'a': 0,
    'why': '"Quimera" se usa en sentido figurado para señalar que la neutralidad matemática absoluta es un mito irrealizable.',
    'leccion': {
      'concepto': 'En el lenguaje culto y académico, "quimera" significa algo que se imagina o promete como posible pero que en realidad es una ilusión irrealizable.',
      'regla': 'Sustituye la palabra por la opción: "La neutralidad matemática es una ilusión inalcanzable si...". Tiene perfecto sentido.',
      'pasos': 'Quimera = ilusión o sueño imposible en este contexto.'
    }
  },
  {
    'id': 'e17', 'area': 'lenguaje', 'tema': 'Redacción indirecta: Corrección de dequeísmo',
    'q': 'Seleccione la oración que evita el vicio del dequeísmo:',
    'opts': ['El líder técnico señaló que el servidor superaba la capacidad de memoria.', 'El líder técnico señaló de que el servidor superaba la capacidad de memoria.', 'El líder técnico concluyó de que el código no era óptimo.'], 'a': 0,
    'why': 'El verbo "señalar" es transitivo y rige complemento directo sin la preposición "de" ("señaló que...").',
    'leccion': {
      'concepto': 'Verbos transitivos como señalar, indicar, concluir, pensar, opinar o creer rigen complemento directo (¿Qué señaló? Señaló QUE...). Anteponerles "de" constituye dequeísmo.',
      'regla': 'Aplica el truco de sustitución por "eso": "¿Qué señaló el líder?" -> "Señaló eso" (no *"de eso"*). La preposición "de" sobra.',
      'pasos': 'La opción correcta sin dequeísmo es: "Señaló que el servidor..."'
    }
  },
  {
    'id': 'e18', 'area': 'lenguaje', 'tema': 'Redacción indirecta: Corrección de queísmo',
    'q': 'Seleccione la oración redactada correctamente que evita el queísmo:',
    'opts': ['El equipo se percató de que la base de datos estaba desincronizada.', 'El equipo se percató que la base de datos estaba desincronizada.', 'El equipo se percató en que la base de datos estaba desincronizada.'], 'a': 0,
    'why': 'El verbo pronominal "percatarse" exige obligatoriamente la preposición "de" (percatarse de algo); omitirla es queísmo.',
    'leccion': {
      'concepto': 'El queísmo es el error contrario al dequeísmo: consiste en BORRAR la preposición "de" en verbos que sí la necesitan a la fuerza (como acordarse de, darse cuenta de, percatarse de, estar seguro de).',
      'regla': 'Prueba infalible: ¿De qué se percató el equipo? -> Se percató DE que... Quitar el "de" es queísmo incorrecto.',
      'pasos': 'Percatarse DE algo -> "Se percató de que".'
    }
  },
  {
    'id': 'e19', 'area': 'lenguaje', 'tema': 'Concordancia gramatical: Sustantivos colectivos',
    'q': '¿Cuál oración presenta concordancia correcta entre sujeto y verbo?',
    'opts': ['El equipo técnico aprobó las pruebas de seguridad antes del despliegue.', 'El equipo técnico aprobaron las pruebas de seguridad antes del despliegue.', 'El equipo técnico han aprobado ayer las pruebas de seguridad.'], 'a': 0,
    'why': 'Un sustantivo colectivo singular sin complemento plural ("El equipo técnico") exige obligatoriamente el verbo en singular ("aprobó").',
    'leccion': {
      'concepto': 'Según el DPD (§4.7), cuando el sujeto es un sustantivo colectivo en singular sin complemento "de + plural" (ej. "el equipo", "el personal", "la plantilla"), el verbo debe ir siempre en singular.',
      'regla': 'Sustantivo colectivo singular sin complemento plural -> verbo estrictamente en singular: "El equipo técnico aprobó".',
      'pasos': 'Aunque un equipo se componga de varias personas, gramaticalmente "El equipo" es singular -> "aprobó".'
    }
  },
  {
    'id': 'e20', 'area': 'lenguaje', 'tema': 'Concordancia gramatical: Verbo impersonal "Haber"',
    'q': 'Identifique la oración redactada correctamente:',
    'opts': ['Hubo varios intentos fallidos antes de desplegar el parche.', 'Hubieron varios intentos fallidos antes de desplegar el parche.', 'Habían habido varios intentos fallidos en el servidor.'], 'a': 0,
    'why': '"Hubo" es la forma correcta del verbo impersonal; "hubieron" solo es correcto como auxiliar en el pretérito anterior ("hubieron terminado"), nunca como impersonal.',
    'leccion': {
      'concepto': 'Esta es una de las preguntas fijas del CENEVAL. El verbo "haber" denotando existencia NUNCA se conjuga en plural.',
      'regla': 'Siempre se dice: "Hubo varios intentos", "Había tres servidores", "Habrá diez convocatorias". NUNCA *"Hubieron"* ni *"Habían"*.',
      'pasos': 'Descarta inmediatamente cualquier opción que use "hubieron" o "habían" de existencia.'
    }
  },
  {
    'id': 'e21', 'area': 'lenguaje', 'tema': 'Sintaxis: Corrección del gerundio de posterioridad',
    'q': '¿Cuál de las siguientes opciones corrige el uso incorrecto del gerundio de posterioridad?',
    'opts': ['El servidor falló durante la madrugada y fue reparado dos días después por el equipo.', 'El servidor falló durante la madrugada, siendo reparado dos días después por el equipo.', 'El servidor falló durante la madrugada, habiendo sido reparado dos días después.'], 'a': 0,
    'why': 'La reparación ocurrió dos días después de la falla; el gerundio no debe expresar acciones claramente posteriores, por lo que se coordinan dos verbos con "y".',
    'leccion': {
      'concepto': 'El gerundio ("-ando", "-iendo") solo puede expresar acciones simultáneas o inmediatamente anteriores (o consecuencia inmediata), pero nunca un hecho ocurrido mucho después ("dos días después").',
      'regla': 'Fórmula correcta para acciones sucesivas separadas en el tiempo: Verbo 1 + y + Verbo 2 ("falló y fue reparado").',
      'pasos': 'Evita el gerundio de posterioridad ("siendo reparado dos días después") y elige los verbos coordinados ("y fue reparado").'
    }
  },
  {
    'id': 'e22', 'area': 'lenguaje', 'tema': 'Sintaxis: Gerundio adjetival o especificativo (incorrecto)',
    'q': 'Identifique la opción que evita el uso incorrecto del gerundio con valor de adjetivo especificativo:',
    'opts': ['Se publicó un manual que explica los protocolos de respaldo.', 'Se publicó un manual explicando los protocolos de respaldo.', 'Se aprobó una normativa regulando el acceso remoto al servidor.'], 'a': 0,
    'why': 'La RAE condena el gerundio especificativo modificando a un sustantivo ("manual explicando"); debe sustituirse por una oración de relativo ("que explica").',
    'leccion': {
      'concepto': 'El llamado "gerundio del BOE" o adjetival ("ley regulando...", "manual explicando...") es un error sintáctico grave en español normativo (salvo excepciones fijadas como "agua hirviendo" o "clavo ardiendo").',
      'regla': 'Sustantivo + gerundio especificativo es incorrecto -> reemplázalo por "que + verbo conjugado" ("manual que explica").',
      'pasos': 'Descarta "manual explicando" y "normativa regulando"; elige la oración de relativo "que explica".'
    }
  },
  {
    'id': 'e23', 'area': 'lenguaje', 'tema': 'Conectores discursivos: Marcadores de contraste (Sin embargo)',
    'q': 'Complete el enunciado con el conector de contraste adecuado: "El algoritmo propuesto procesa los grafos en tiempo lineal; ___, requiere una cantidad considerable de memoria auxiliar."',
    'opts': ['sin embargo', 'por consiguiente', 'en consecuencia'], 'a': 0,
    'why': '"Sin embargo" introduce una limitación o contraste respecto a la ventaja previamente expuesta.',
    'leccion': {
      'concepto': 'El párrafo contrapone una virtud ("tiempo lineal") con una desventaja ("mucha memoria"). Por tanto, el conector debe ser adversativo o de oposición.',
      'regla': 'Contraste = "sin embargo", "no obstante", "en cambio". Consecuencia = "por consiguiente", "por lo tanto", "en consecuencia".',
      'pasos': 'Relación de oposición entre velocidad y memoria = "sin embargo".'
    }
  },
  {
    'id': 'e24', 'area': 'lenguaje', 'tema': 'Conectores discursivos: Causa vs Consecuencia',
    'q': 'Complete correctamente con el conector de causa: "El despliegue fue cancelado ___ se detectaron vulnerabilidades críticas en la librería de autenticación."',
    'opts': ['porque', 'por lo tanto', 'de modo que'], 'a': 0,
    'why': '"Porque" introduce la causa o motivo directo por el cual se canceló el despliegue.',
    'leccion': {
      'concepto': 'La segunda oración explica el MOTIVO por el cual se tomó la decisión. Se necesita un conector causal ("porque", "ya que", "puesto que", "dado que").',
      'regla': 'Efecto (cancelado) + CONECTOR CAUSAL ("porque") + Causa (vulnerabilidades). "Por lo tanto" y "de modo que" son consecutivos, no causales.',
      'pasos': 'Introduce la causa del problema = "porque".'
    }
  },
  {
    'id': 'e25', 'area': 'lenguaje', 'tema': 'Homófonos ortográficos: "Sino" vs "Si no"',
    'q': '¿Cuál oración utiliza correctamente la forma "sino"?',
    'opts': ['No eligió desarrollar en Java, sino en Kotlin.', 'No podrás compilar sino instalas el compilador.', 'Sino tienes credenciales, el sistema denegará el acceso.'], 'a': 0,
    'why': '"Sino" es conjunción adversativa tras negación; "si no" expresa una condición negativa (si no instalas).',
    'leccion': {
      'concepto': '1) "Sino" (pegado): conjunción adversativa que sustituye una opción negada por otra ("No A, sino B"). 2) "Si no" (separado): condicional "si" seguido del adverbio de negación "no" ("Si no estudias, repruebas").',
      'regla': 'Truco: Si puedes meter "en caso de que no", se escribe SEPARADO ("Si no instalas" = "En caso de que no instales"). Si contrapone alternativas tras "no", va PEGADO ("No Java, sino Kotlin").',
      'pasos': 'Contraste entre dos lenguajes tras "no" = "sino" junto.'
    }
  },
  {
    'id': 'e26', 'area': 'lenguaje', 'tema': 'Ortografía: "Por qué" interrogativo indirecto',
    'q': '¿Cuál oración utiliza la grafía adecuada para una interrogación indirecta?',
    'opts': ['El auditor preguntó por qué no se habían aplicado los parches de seguridad.', 'El auditor preguntó porque no se habían aplicado los parches de seguridad.', 'El auditor preguntó porqué no se habían aplicado los parches de seguridad.'], 'a': 0,
    'why': 'En preguntas indirectas (sin signos de interrogación pero con sentido interrogativo), se escribe "por qué" separado y con tilde.',
    'leccion': {
      'concepto': 'Aunque una pregunta no lleve signos ¿?, si el sentido de la oración indaga el motivo (pregunta indirecta), se escribe "por qué" en dos palabras y con tilde en la e.',
      'regla': 'Interrogativa directa o indirecta = "por qué" (separado y con tilde). Causal = "porque" (junto sin tilde). Sustantivo = "el porqué" (junto con tilde).',
      'pasos': 'Preguntó el motivo = interrogación indirecta = "por qué".'
    }
  },
  {
    'id': 'e27', 'area': 'lenguaje', 'tema': 'Ortografía: "Asimismo" vs "A sí mismo"',
    'q': '¿En cuál oración está empleado correctamente "a sí mismo"?',
    'opts': ['El robot móvil se reconfigura a sí mismo tras detectar una colisión.', 'El robot móvil a sí mismo puede volar en exteriores.', 'A sí mismo, el sistema genera respaldos cada doce horas.'], 'a': 0,
    'why': '"A sí mismo" es una construcción reflexiva que recae sobre el propio sujeto (a él mismo).',
    'leccion': {
      'concepto': '1) "Asimismo" (o "así mismo", pegado o en dos palabras): adverbio que significa "también" o "además". 2) "A sí mismo" (tres palabras): reflexivo referido a uno mismo ("se engaña a sí mismo", "se evalúa a sí mismo").',
      'regla': 'Si equivale a "a él mismo", se escribe en tres palabras: "a sí mismo".',
      'pasos': 'El robot se reconfigura a él mismo = "a sí mismo".'
    }
  },
  {
    'id': 'e28', 'area': 'lenguaje', 'tema': 'Acentuación diacrítica: "Dé" vs "De"',
    'q': '¿Cuál oración utiliza correctamente la tilde diacrítica en la forma verbal "dé"?',
    'opts': ['Solicitamos al administrador que nos dé los permisos de lectura.', 'El archivo dé configuración fue modificado sin autorización.', 'El código dé fuente abierta fue revisado por la comunidad.'], 'a': 0,
    'why': '"Dé" lleva tilde cuando proviene del verbo dar; "de" sin tilde es la preposición.',
    'leccion': {
      'concepto': 'La tilde diacrítica distingue palabras idénticas con significados diferentes: "dé" con tilde es una conjugación del verbo DAR; "de" sin tilde es la preposición común.',
      'regla': 'Verbo DAR = "dé" (con tilde). Preposición = "de" (sin tilde).',
      'pasos': '"Que nos dé permisos" = verbo dar = lleva tilde.'
    }
  },
  {
    'id': 'e29', 'area': 'lenguaje', 'tema': 'Acentuación diacrítica: "Más" vs "Mas"',
    'q': 'Identifique la oración donde "mas" sin tilde está utilizado correctamente:',
    'opts': ['El equipo intentó recuperar el disco, mas los sectores estaban dañados.', 'El servidor requiere mas memoria RAM para soportar la carga.', 'No podemos aceptar mas solicitudes en esta convocatoria.'], 'a': 0,
    'why': '"Mas" sin tilde equivale a la conjunción adversativa "pero"; "más" con tilde indica cantidad.',
    'leccion': {
      'concepto': '1) "Más" con tilde = adverbio de cantidad ("quiero más café", "más memoria"). 2) "Mas" sin tilde = conjunción adversativa equivalente a "pero" ("quiso hacerlo, mas no pudo").',
      'regla': 'Si lo puedes sustituir por "pero", va SIN tilde ("mas"). Si indica aumento o suma, va CON tilde ("más").',
      'pasos': '"intentó recuperar el disco, PERO los sectores estaban dañados" = "mas" sin tilde.'
    }
  },
  {
    'id': 'e30', 'area': 'lenguaje', 'tema': 'Puntuación: Uso del punto y coma (;)',
    'q': '¿Cuál oración utiliza correctamente el punto y coma para separar elementos complejos?',
    'opts': ['La arquitectura incluye un balanceador, en la entrada; dos servidores web, en la capa media; y un clúster de base de datos, al fondo.', 'La arquitectura incluye; un balanceador en la entrada, dos servidores web, y una base de datos.', 'La arquitectura; incluye un balanceador, dos servidores, y un clúster.'], 'a': 0,
    'why': 'Se usa punto y coma para separar miembros de una enumeración que ya contienen comas internas explicativas.',
    'leccion': {
      'concepto': 'Cuando los elementos de una lista ya son largos y tienen sus propias comas internas (ej. descripciones o ubicaciones), poner solo comas crearía una ensalada confusa. El punto y coma (;) actúa como un separador jerárquico mayor.',
      'regla': 'Punto y coma en enumeraciones: Elemento 1 con comas; Elemento 2 con comas; y Elemento 3.',
      'pasos': 'Separa elementos extensos que ya contienen comas internas.'
    }
  },
  {
    'id': 'e31', 'area': 'lenguaje', 'tema': 'Puntuación: Coma antes de conjunción adversativa',
    'q': '¿Cuál oración presenta puntuación correcta respecto a las conjunciones adversativas?',
    'opts': ['El prototipo cumplió todas las pruebas unitarias, pero falló en el despliegue con alta concurrencia.', 'El prototipo, cumplió todas las pruebas unitarias pero falló en el despliegue.', 'El prototipo cumplió todas las pruebas unitarias pero, falló en el despliegue.'], 'a': 0,
    'why': 'Se escribe coma antes de las conjunciones coordinantes adversativas ("pero", "mas" y "aunque" con valor adversativo), nunca después de ellas ni entre el sujeto y el verbo.',
    'leccion': {
      'concepto': 'Regla básica de ortografía: ante conjunciones adversativas como "pero", "mas", "aunque" o "sino", se coloca una coma inmediatamente ANTES del conector (nunca después, y nunca entre el sujeto y el verbo).',
      'regla': 'Estructura correcta: [Proposición 1], pero [Proposición 2].',
      'pasos': 'Coma antes de "pero", nunca después.'
    }
  },
  {
    'id': 'e32', 'area': 'lenguaje', 'tema': 'Vicios del lenguaje: Pleonasmo y redundancia',
    'q': 'Identifique la opción que elimina la redundancia viciosa (pleonasmo):',
    'opts': ['El sistema previó el incremento en el flujo de paquetes.', 'El sistema previó con antelación el incremento en el flujo de paquetes.', 'El sistema volvió a reiniciar de nuevo el servicio web.'], 'a': 0,
    'why': '"Prever" ya significa ver o anticipar con antelación; agregar "con antelación" (o "volver a reiniciar de nuevo") es un pleonasmo vicioso.',
    'leccion': {
      'concepto': 'El pleonasmo o redundancia viciosa repite innecesariamente ideas ya contenidas en el verbo: "prever con antelación" (prever ya implica antelación), "volver a reiniciar de nuevo", "subir arriba" o "salir afuera".',
      'regla': 'En redacción formal elimina los modificadores redundantes: "El sistema previó el incremento" es claro y preciso.',
      'pasos': 'Descarta "previó con antelación" y "volvió a reiniciar de nuevo".'
    }
  },
  {
    'id': 'e33', 'area': 'lenguaje', 'tema': 'Vicios del lenguaje: Ambigüedad o anfibología',
    'q': '¿Cuál opción elimina la ambigüedad sintáctica (anfibología) de la frase "El ingeniero vio al cliente cuando salía de su oficina"?',
    'opts': ['Cuando el cliente salía de la oficina del ingeniero, este lo vio.', 'El ingeniero vio al cliente saliendo de su oficina apresuradamente.', 'El cliente fue visto saliendo por el ingeniero de su oficina.'], 'a': 0,
    'why': 'La frase original no aclara de quién era la oficina (¿del cliente o del ingeniero?); la opción correcta desambigua explícitamente.',
    'leccion': {
      'concepto': 'La anfibología es la ambigüedad de una frase que permite dos o más interpretaciones distintas. Decir "su oficina" deja al lector con la duda de si la oficina pertenecía al cliente o al ingeniero.',
      'regla': 'Una redacción técnica de calidad no debe admitir dobles lecturas: debe precisar los posesivos y sujetos.',
      'pasos': 'Busca la opción que aclare de manera unívoca quién es el dueño de la oficina.'
    }
  },
  {
    'id': 'e34', 'area': 'lenguaje', 'tema': 'Registro formal: Cierre en reporte técnico institucional',
    'q': 'En el cierre de un dictamen técnico de auditoría dirigido al Comité Directivo, ¿cuál fórmula refleja el registro adecuado?',
    'opts': ['Quedamos a su entera disposición para cualquier aclaración respecto a las recomendaciones emitidas.', 'Cualquier duda que tengan ahí me mandan un mensajito por el chat.', 'Espero que les haya gustado el reporte y nos vemos en la junta.'], 'a': 0,
    'why': 'Mantiene un registro formal institucional, profesional y respetuoso, sin familiaridades coloquiales.',
    'leccion': {
      'concepto': 'Un reporte para un comité directivo o un cliente corporativo exige tratamiento formal de tercera persona o plural institucional ("quedamos a su disposición"), evitando diminutivos ("mensajito") o frases de café ("espero que les haya gustado").',
      'regla': 'Registro formal = lenguaje institucional, objetivo, respetuoso y sobrio.',
      'pasos': 'Fórmula institucional impecable: "Quedamos a su entera disposición..."'
    }
  },
  {
    'id': 'e35', 'area': 'lenguaje', 'tema': 'Precisión léxica: Verbos técnicos vs palabras comodín',
    'q': 'Seleccione la opción con mayor precisión léxica que sustituye adecuadamente al verbo comodín en "El equipo va a hacer una auditoría de seguridad":',
    'opts': ['El equipo ejecutará una auditoría de seguridad.', 'El equipo pondrá una auditoría de seguridad.', 'El equipo tendrá una auditoría de seguridad.'], 'a': 0,
    'why': '"Ejecutar", "practicar" o "realizar" son verbos precisos para una auditoría técnica; "hacer" o "poner" son coloquiales y vagos.',
    'leccion': {
      'concepto': 'Las palabras comodín (verbos como "hacer", "poner", "tener", o sustantivos como "cosa", "algo") denotan pobreza de vocabulario en ingeniería. La precisión léxica exige usar el verbo exacto que corresponde a la acción técnica.',
      'regla': 'Sustituye "hacer una auditoría" por "ejecutar", "practicar" o "realizar una auditoría".',
      'pasos': 'Verbo técnico formal y preciso = "ejecutará".'
    }
  },
  {
    'id': 'e36', 'area': 'lenguaje', 'tema': 'Cohesión textual: Uso de anáfora y pronombres demostrativos',
    'q': 'Identifique la opción que mantiene una adecuada cohesión textual evitando la repetición viciosa: "El compilador detectó un error de sintaxis en la línea 40. ___ impidió la generación del código binario ejecutable."',
    'opts': ['Esta anomalía', 'El compilador detectó que dicho compilador', 'El error del error'], 'a': 0,
    'why': 'El sintagma anafórico "Esta anomalía" sustituye con precisión y elegancia a "un error de sintaxis", garantizando fluidez sin redundancias.',
    'leccion': {
      'concepto': 'La cohesión textual conecta oraciones sin repetir como loro las mismas palabras. Se usan mecanismos anafóricos (sinónimos conceptuales, hiperónimos o pronombres) para referirse a lo dicho antes con variedad léxica.',
      'regla': 'Anáfora conceptual: sustituir "un error de sintaxis" por un hiperónimo preciso como "Esta anomalía" o "Dicho fallo".',
      'pasos': 'Fluidez y variedad con sinónimo anafórico = "Esta anomalía".'
    }
  },
  # --- e37 a e60: Cobertura completa Guía Dic 2026 (Literario, Participación Social, Estudio, Géneros Redacción y DPD 2005) ---
  {
    'id': 'e37', 'area': 'lenguaje', 'grupo_id': 'lect_cuento',
    'tema': 'Comprensión lectora (Literario - Cuento): Identificación de información',
    'texto': 'El relojero del barrio llevaba cuarenta años reparando péndulos sin atrasarse un solo minuto en sus entregas. Sin embargo, el día que cerraron la estación de tren frente a su taller, dejó de dar cuerda al gran reloj de la vitrina. Cuando los vecinos le preguntaban la hora, respondía que el tiempo del pueblo ya no corría por rieles, sino por la memoria de quienes decidían quedarse.',
    'q': 'Según el cuento, ¿qué acontecimiento provocó que el relojero dejara de dar cuerda al reloj de la vitrina?',
    'opts': ['La jubilación del relojero tras cuarenta años de oficio', 'El cierre de la estación de tren frente a su taller', 'Una avería irreparable en el péndulo principal'], 'a': 1,
    'why': 'El texto señala explícitamente que dejó de dar cuerda al reloj de la vitrina "el día que cerraron la estación de tren frente a su taller".',
    'leccion': {
      'concepto': 'En comprensión lectora literaria, las preguntas de identificación piden ubicar un dato explícito sin agregar suposiciones externas.',
      'regla': 'Regresa al texto y verifica el hecho literal antes de descartar distractores plausibles.',
      'pasos': 'Busca la causa explícita mencionada en la segunda oración: el cierre de la estación de tren.'
    }
  },
  {
    'id': 'e38', 'area': 'lenguaje', 'grupo_id': 'lect_cuento',
    'tema': 'Comprensión lectora (Literario - Cuento): Interpretación simbólica',
    'texto': 'El relojero del barrio llevaba cuarenta años reparando péndulos sin atrasarse un solo minuto en sus entregas. Sin embargo, el día que cerraron la estación de tren frente a su taller, dejó de dar cuerda al gran reloj de la vitrina. Cuando los vecinos le preguntaban la hora, respondía que el tiempo del pueblo ya no corría por rieles, sino por la memoria de quienes decidían quedarse.',
    'q': '¿Qué significa la frase "el tiempo del pueblo ya no corría por rieles, sino por la memoria de quienes decidían quedarse"?',
    'opts': ['Que los habitantes habían olvidado cómo leer la hora', 'Que la vida del lugar ya no estaba marcada por la prisa del tren, sino por el arraigo y los recuerdos de su comunidad', 'Que el relojero planeaba mudarse a otra ciudad ferroviaria'], 'a': 1,
    'why': 'El relojero usa una metáfora para contrastar el ritmo mecánico del ferrocarril con la permanencia afectiva y la memoria colectiva del pueblo.',
    'leccion': {
      'concepto': 'La interpretación literaria requiere traducir metáforas y lenguaje figurado al sentido profundo que cobran dentro del relato.',
      'regla': 'En cuentos y ensayos literarios, descarta lecturas literales absurdas y busca el significado simbólico coherente con todo el pasaje.',
      'pasos': 'Contrasta "rieles" (ritmo externo del tren) con "memoria de quienes se quedan" (arraigo comunitario).'
    }
  },
  {
    'id': 'e39', 'area': 'lenguaje', 'grupo_id': 'lect_cuento',
    'tema': 'Comprensión lectora (Literario - Cuento): Evaluación de la forma y el contenido',
    'texto': 'El relojero del barrio llevaba cuarenta años reparando péndulos sin atrasarse un solo minuto en sus entregas. Sin embargo, el día que cerraron la estación de tren frente a su taller, dejó de dar cuerda al gran reloj de la vitrina. Cuando los vecinos le preguntaban la hora, respondía que el tiempo del pueblo ya no corría por rieles, sino por la memoria de quienes decidían quedarse.',
    'q': '¿Con qué propósito narrativo menciona el autor que el relojero llevaba "cuarenta años sin atrasarse un solo minuto"?',
    'opts': ['Para contrastar su puntualidad histórica con la decisión simbólica de detener el reloj tras el cierre de la estación', 'Para demostrar que los relojes antiguos requerían mantenimiento diario', 'Para criticar la impuntualidad de los ferrocarriles locales'], 'a': 0,
    'why': 'Establecer primero su precisión obsesiva intensifica el contraste y el peso simbólico del gesto de detener el reloj de la vitrina.',
    'leccion': {
      'concepto': 'Evaluar la forma y el contenido implica explicar por qué el autor incluyó un recurso, dato o contraste dentro de la estructura del texto.',
      'regla': 'Pregúntate siempre: "¿qué efecto pierde el texto si quito esa frase?". Aquí se perdería el contraste central.',
      'pasos': 'Puntualidad extrema + "Sin embargo" + detener el reloj = recurso de contraste narrativo.'
    }
  },
  {
    'id': 'e40', 'area': 'lenguaje', 'grupo_id': 'lect_ensayo',
    'tema': 'Comprensión lectora (Literario - Ensayo): Identificación de postura',
    'texto': 'Leer con lentitud se ha convertido en un acto casi subversivo. En una época que premia la lectura diagonal y los resúmenes de tres líneas, detenerse en la cadencia de un párrafo parece una pérdida de productividad. No obstante, las ideas complejas no se dejan capturar al vuelo: exigen pausas, relecturas y ese silencio incómodo donde el lector discute con el autor antes de aceptar o refutar su argumento.',
    'q': 'Según el ensayo, ¿qué exige la comprensión de las ideas complejas?',
    'opts': ['Lectura diagonal y resúmenes breves', 'Pausas, relecturas y reflexión crítica frente al autor', 'Aumentar la velocidad de lectura para ganar productividad'], 'a': 1,
    'why': 'El autor afirma explícitamente que las ideas complejas "exigen pausas, relecturas y ese silencio incómodo donde el lector discute con el autor".',
    'leccion': {
      'concepto': 'El ensayo literario combina reflexión personal, tono argumentativo y recursos estilísticos para defender una postura.',
      'regla': 'En identificación, localiza el listado exacto de condiciones que el texto atribuye al fenómeno preguntado.',
      'pasos': 'Revisa la última oración: pausas, relecturas y discusión crítica con el autor.'
    }
  },
  {
    'id': 'e41', 'area': 'lenguaje', 'grupo_id': 'lect_ensayo',
    'tema': 'Comprensión lectora (Literario - Ensayo): Interpretación global',
    'texto': 'Leer con lentitud se ha convertido en un acto casi subversivo. En una época que premia la lectura diagonal y los resúmenes de tres líneas, detenerse en la cadencia de un párrafo parece una pérdida de productividad. No obstante, las ideas complejas no se dejan capturar al vuelo: exigen pausas, relecturas y ese silencio incómodo donde el lector discute con el autor antes de aceptar o refutar su argumento.',
    'q': '¿Cuál es la tesis central que defiende el ensayo?',
    'opts': ['La lectura pausada y crítica es indispensable para comprender ideas complejas, pese a la cultura actual de la inmediatez', 'Los resúmenes breves deberían prohibirse en las universidades', 'La lectura rápida es superior para analizar argumentos filosóficos'], 'a': 0,
    'why': 'El ensayo reivindica la lectura lenta frente a la cultura de la inmediatez porque solo la pausa permite asimilar y debatir ideas complejas.',
    'leccion': {
      'concepto': 'La tesis de un ensayo es la afirmación central que une la crítica inicial con la conclusión final.',
      'regla': 'Descarta posturas extremas que el autor no propuso (como "prohibir resúmenes").',
      'pasos': 'Une el contraste inicial (lentitud vs. inmediatez) con la conclusión (necesaria para ideas complejas).'
    }
  },
  {
    'id': 'e42', 'area': 'lenguaje', 'grupo_id': 'lect_ensayo',
    'tema': 'Comprensión lectora (Literario - Ensayo): Evaluación mediante ejemplo plausible',
    'texto': 'Leer con lentitud se ha convertido en un acto casi subversivo. En una época que premia la lectura diagonal y los resúmenes de tres líneas, detenerse en la cadencia de un párrafo parece una pérdida de productividad. No obstante, las ideas complejas no se dejan capturar al vuelo: exigen pausas, relecturas y ese silencio incómodo donde el lector discute con el autor antes de aceptar o refutar su argumento.',
    'q': '¿Cuál de las siguientes situaciones ejemplifica mejor la práctica que promueve el autor?',
    'opts': ['Un estudiante que lee solo las conclusiones de cinco artículos en diez minutos antes de clase', 'Una lectora que subraya un capítulo, anota objeciones al margen y vuelve a leer los pasajes difíciles antes de formarse una postura', 'Un lector que escucha audiolibros al doble de velocidad mientras responde mensajes'], 'a': 1,
    'why': 'Subrayar, anotar objeciones y releer pasajes difíciles materializa la pausa, la relectura y el diálogo crítico con el autor.',
    'leccion': {
      'concepto': 'En CENEVAL, las preguntas de evaluación piden conectar la idea del texto con una situación concreta fuera del texto.',
      'regla': 'El ejemplo correcto debe cumplir TODOS los rasgos clave defendidos por el autor, no contradecirlos.',
      'pasos': 'Busca la situación con relectura, pausa y discusión crítica (objeciones al margen).'
    }
  },
  {
    'id': 'e43', 'area': 'lenguaje', 'grupo_id': 'lect_convocatoria',
    'tema': 'Comprensión lectora (Participación social - Convocatoria): Identificación de requisitos',
    'texto': 'CONVOCATORIA — Beca Municipal de Innovación Tecnológica 2026. Dirigida a estudiantes de licenciatura con promedio mínimo de 8.5 y residencia comprobable en el municipio. Los aspirantes deberán cargar en el portal oficial, antes del 15 de octubre a las 18:00 h: constancia de estudios vigente, comprobante de domicilio y un protocolo de proyecto de máximo tres cuartillas orientado a resolver una problemática comunitaria. No se aceptarán expedientes incompletos ni envíos por correo electrónico. Los resultados se publicarán el 10 de noviembre y serán inapelables.',
    'q': '¿Cuál de los siguientes aspirantes cumple íntegramente con los requisitos y condiciones de la convocatoria?',
    'opts': ['Un estudiante con promedio de 8.7 que sube los tres documentos al portal oficial el 14 de octubre', 'Una estudiante con promedio de 9.2 que envía su protocolo completo por correo electrónico el 10 de octubre', 'Un egresado con promedio de 9.0 que sube su expediente al portal el 15 de octubre a las 19:00 h'], 'a': 0,
    'why': 'Cumple el promedio mínimo (8.7 ≥ 8.5), el medio obligatorio (portal oficial), la documentación completa y el plazo (antes del 15 de octubre a las 18:00 h).',
    'leccion': {
      'concepto': 'Las convocatorias son textos normativos de participación social donde cada requisito, fecha límite y medio de entrega actúa como filtro eliminatorio.',
      'regla': 'Verifica SIEMPRE los cuatro filtros: quién participa, qué documentos entrega, por qué medio y hasta qué día/hora.',
      'pasos': 'Descarta envío por correo (prohibido) y envío a las 19:00 h (fuera de hora); queda la primera opción.'
    }
  },
  {
    'id': 'e44', 'area': 'lenguaje', 'grupo_id': 'lect_convocatoria',
    'tema': 'Comprensión lectora (Participación social - Convocatoria): Interpretación de cláusula',
    'texto': 'CONVOCATORIA — Beca Municipal de Innovación Tecnológica 2026. Dirigida a estudiantes de licenciatura con promedio mínimo de 8.5 y residencia comprobable en el municipio. Los aspirantes deberán cargar en el portal oficial, antes del 15 de octubre a las 18:00 h: constancia de estudios vigente, comprobante de domicilio y un protocolo de proyecto de máximo tres cuartillas orientado a resolver una problemática comunitaria. No se aceptarán expedientes incompletos ni envíos por correo electrónico. Los resultados se publicarán el 10 de noviembre y serán inapelables.',
    'q': 'Que los resultados sean "inapelables" implica que:',
    'opts': ['Los aspirantes pueden solicitar una segunda revisión hasta el 15 de noviembre', 'La decisión del comité evaluador es definitiva y no admite impugnación', 'Solo se publicarán los nombres de quienes obtuvieron promedio de 10'], 'a': 1,
    'why': '"Inapelable" significa que no existe recurso o instancia para recurrir o modificar el fallo emitido.',
    'leccion': {
      'concepto': 'En textos administrativos y convocatorias, el vocabulario jurídico-administrativo define derechos y límites precisos.',
      'regla': 'Inapelable = fallo definitivo, sin posibilidad de apelación o revisión posterior.',
      'pasos': 'Asocia "in-" (negación) + "apelar" (impugnar) = no admite impugnación.'
    }
  },
  {
    'id': 'e45', 'area': 'lenguaje', 'grupo_id': 'lect_convocatoria',
    'tema': 'Comprensión lectora (Participación social - Convocatoria): Evaluación de propósito',
    'texto': 'CONVOCATORIA — Beca Municipal de Innovación Tecnológica 2026. Dirigida a estudiantes de licenciatura con promedio mínimo de 8.5 y residencia comprobable en el municipio. Los aspirantes deberán cargar en el portal oficial, antes del 15 de octubre a las 18:00 h: constancia de estudios vigente, comprobante de domicilio y un protocolo de proyecto de máximo tres cuartillas orientado a resolver una problemática comunitaria. No se aceptarán expedientes incompletos ni envíos por correo electrónico. Los resultados se publicarán el 10 de noviembre y serán inapelables.',
    'q': '¿Por qué la convocatoria exige que el protocolo esté orientado a "resolver una problemática comunitaria"?',
    'opts': ['Para asegurar que el financiamiento público municipal genere impacto social directo en la localidad', 'Para limitar la participación únicamente a estudiantes de sociología', 'Para sustituir la constancia de estudios vigente'], 'a': 0,
    'why': 'Al tratarse de una beca municipal, vincular el proyecto tecnológico con una problemática comunitaria garantiza beneficio directo para los habitantes del municipio.',
    'leccion': {
      'concepto': 'Evaluar el contenido de una convocatoria consiste en entender la lógica institucional detrás de cada requisito.',
      'regla': 'Relaciona al emisor (municipio) con la condición (problemática comunitaria) para deducir la razón coherente.',
      'pasos': 'Beca municipal + proyecto comunitario = retorno e impacto social en la localidad.'
    }
  },
  {
    'id': 'e46', 'area': 'lenguaje', 'grupo_id': 'lect_nota',
    'tema': 'Comprensión lectora (Participación social - Nota informativa): Identificación de datos',
    'texto': 'Monterrey, 4 de abril. El sistema de transporte metropolitano inauguró ayer una red de sensores de conteo en 35 estaciones con el objetivo de reducir las aglomeraciones en horas pico. De acuerdo con la dirección de movilidad, el proyecto tuvo una inversión de 12 millones de pesos y publicará en tiempo real el nivel de ocupación de cada vagón mediante una aplicación gratuita. Organizaciones ciudadanas celebraron la transparencia de los datos, aunque advirtieron que la medida será insuficiente si no se incrementa la frecuencia de los trenes.',
    'q': 'De acuerdo con la nota informativa, ¿qué reserva expresaron las organizaciones ciudadanas?',
    'opts': ['Que la aplicación debería tener un costo de suscripción', 'Que publicar datos de ocupación no bastará si no aumenta la frecuencia de los trenes', 'Que los sensores solo se instalaron en los autobuses urbanos'], 'a': 1,
    'why': 'El último enunciado indica que las organizaciones advirtieron que la medida será insuficiente si no se incrementa la frecuencia de los trenes.',
    'leccion': {
      'concepto': 'La nota informativa responde a qué, quién, cuándo, dónde, cómo y por qué, integrando frecuentemente posturas de distintos actores.',
      'regla': 'Distingue con cuidado qué dijo la autoridad y qué dijo el sector ciudadano o crítico.',
      'pasos': 'Ubica el sujeto "Organizaciones ciudadanas" y lee la cláusula introducida por "aunque advirtieron...".'
    }
  },
  {
    'id': 'e47', 'area': 'lenguaje', 'grupo_id': 'lect_nota',
    'tema': 'Comprensión lectora (Participación social - Nota informativa): Interpretación',
    'texto': 'Monterrey, 4 de abril. El sistema de transporte metropolitano inauguró ayer una red de sensores de conteo en 35 estaciones con el objetivo de reducir las aglomeraciones en horas pico. De acuerdo con la dirección de movilidad, el proyecto tuvo una inversión de 12 millones de pesos y publicará en tiempo real el nivel de ocupación de cada vagón mediante una aplicación gratuita. Organizaciones ciudadanas celebraron la transparencia de los datos, aunque advirtieron que la medida será insuficiente si no se incrementa la frecuencia de los trenes.',
    'q': '¿Cuál es el tono predominante del texto?',
    'opts': ['Informativo y equilibrado, al presentar tanto el anuncio oficial como una observación crítica', 'Publicitario, enfocado en vender la aplicación móvil', 'Satírico, orientado a ridiculizar el transporte público'], 'a': 0,
    'why': 'La nota expone hechos verificables (fecha, número de estaciones, monto) y contrasta la versión institucional con la postura ciudadana sin emitir juicios personales del reportero.',
    'leccion': {
      'concepto': 'Una nota informativa bien redactada mantiene objetividad periodística y presenta múltiples voces relevantes.',
      'regla': 'Hechos concretos + atribución de fuentes ("De acuerdo con...") + contraste de posturas = tono informativo y equilibrado.',
      'pasos': 'El texto informa datos y recoge dos puntos de vista sin adjetivos propagandísticos ni burla.'
    }
  },
  {
    'id': 'e48', 'area': 'lenguaje', 'grupo_id': 'lect_nota',
    'tema': 'Comprensión lectora (Participación social - Nota informativa): Evaluación de contenido',
    'texto': 'Monterrey, 4 de abril. El sistema de transporte metropolitano inauguró ayer una red de sensores de conteo en 35 estaciones con el objetivo de reducir las aglomeraciones en horas pico. De acuerdo con la dirección de movilidad, el proyecto tuvo una inversión de 12 millones de pesos y publicará en tiempo real el nivel de ocupación de cada vagón mediante una aplicación gratuita. Organizaciones ciudadanas celebraron la transparencia de los datos, aunque advirtieron que la medida será insuficiente si no se incrementa la frecuencia de los trenes.',
    'q': '¿Por qué es pertinente incluir la postura de las organizaciones ciudadanas al cierre de la nota?',
    'opts': ['Porque aporta una perspectiva crítica que contextualiza el alcance real de la inversión pública', 'Porque contradice el costo de 12 millones reportado por la dirección', 'Porque demuestra que la aplicación móvil no funciona en horas pico'], 'a': 0,
    'why': 'Incluir una voz externa evita que la nota sea un mero boletín oficial y muestra los límites prácticos de la solución tecnológica.',
    'leccion': {
      'concepto': 'Evaluar la inclusión de una fuente en una nota periodística exige identificar su función en el equilibrio informativo.',
      'regla': 'Las voces críticas en una nota contextualizan alcances y limitaciones sin desmentir datos que no cuestionaron.',
      'pasos': 'Las organizaciones no niegan el costo ni la app; señalan el límite práctico (falta de más trenes).'
    }
  },
  {
    'id': 'e49', 'area': 'lenguaje', 'grupo_id': 'lect_resena',
    'tema': 'Comprensión lectora (Estudio - Reseña académica): Identificación de metodología',
    'texto': 'En su obra "Algoritmos en la vida pública" (2025), Laura Méndez examina cómo los modelos predictivos empleados en créditos bancarios y selección de personal reproducen sesgos históricos cuando se entrenan con registros desbalanceados. A partir del análisis comparado de doce casos en América Latina, la autora demuestra que la opacidad de las cajas negras impide a los afectados impugnar decisiones automatizadas. Aunque el libro sobresale por su rigor empírico y claridad expositiva, dedica poco espacio a las soluciones técnicas de explicabilidad algorítmica, lo que deja al lector técnico con ganas de mayor profundidad metodológica.',
    'q': '¿Qué base empírica utilizó la autora del libro reseñado para sustentar sus conclusiones?',
    'opts': ['Una encuesta telefónica a programadores europeos', 'El análisis comparado de doce casos en América Latina', 'Experimentos de laboratorio con redes neuronales cuánticas'], 'a': 1,
    'why': 'La reseña indica literalmente que las conclusiones parten "del análisis comparado de doce casos en América Latina".',
    'leccion': {
      'concepto': 'Una reseña académica resume el contenido, la metodología y ofrece una valoración crítica (fortalezas y limitaciones) de una obra.',
      'regla': 'Ubica los marcadores metodológicos ("A partir de...", "mediante...") para responder preguntas de identificación.',
      'pasos': 'Lee la segunda oración: análisis comparado de doce casos en América Latina.'
    }
  },
  {
    'id': 'e50', 'area': 'lenguaje', 'grupo_id': 'lect_resena',
    'tema': 'Comprensión lectora (Estudio - Reseña académica): Interpretación de valoración crítica',
    'texto': 'En su obra "Algoritmos en la vida pública" (2025), Laura Méndez examina cómo los modelos predictivos empleados en créditos bancarios y selección de personal reproducen sesgos históricos cuando se entrenan con registros desbalanceados. A partir del análisis comparado de doce casos en América Latina, la autora demuestra que la opacidad de las cajas negras impide a los afectados impugnar decisiones automatizadas. Aunque el libro sobresale por su rigor empírico y claridad expositiva, dedica poco espacio a las soluciones técnicas de explicabilidad algorítmica, lo que deja al lector técnico con ganas de mayor profundidad metodológica.',
    'q': '¿Cuál es la valoración global del reseñador sobre la obra?',
    'opts': ['La descalifica por completo por carecer de casos reales', 'Reconoce su solidez empírica y claridad, pero señala como limitación la escasa profundidad en soluciones técnicas de explicabilidad', 'Afirma que es un manual exclusivamente dirigido a matemáticos puros'], 'a': 1,
    'why': 'El cierre combina un elogio ("sobresale por su rigor empírico y claridad expositiva") con una crítica puntual ("dedica poco espacio a las soluciones técnicas de explicabilidad").',
    'leccion': {
      'concepto': 'La estructura concesiva "Aunque [fortaleza], [limitación]" es clásica en reseñas académicas para expresar juicios matizados.',
      'regla': 'Identifica ambos polos de la oración concesiva: el mérito reconocido y el área de oportunidad señalada.',
      'pasos': 'Mérito: rigor y claridad. Limitación: poca profundidad en explicabilidad técnica.'
    }
  },
  {
    'id': 'e51', 'area': 'lenguaje', 'grupo_id': 'lect_resena',
    'tema': 'Comprensión lectora (Estudio - Reseña académica): Evaluación mediante caso análogo',
    'texto': 'En su obra "Algoritmos en la vida pública" (2025), Laura Méndez examina cómo los modelos predictivos empleados en créditos bancarios y selección de personal reproducen sesgos históricos cuando se entrenan con registros desbalanceados. A partir del análisis comparado de doce casos en América Latina, la autora demuestra que la opacidad de las cajas negras impide a los afectados impugnar decisiones automatizadas. Aunque el libro sobresale por su rigor empírico y claridad expositiva, dedica poco espacio a las soluciones técnicas de explicabilidad algorítmica, lo que deja al lector técnico con ganas de mayor profundidad metodológica.',
    'q': '¿Cuál situación ilustra directamente la problemática central analizada en el libro?',
    'opts': ['Un sistema automático rechaza sistemáticamente solicitudes de crédito de ciertos códigos postales sin que el banco pueda explicar al cliente el criterio exacto del rechazo', 'Un servidor web se cae durante una venta nocturna por falta de memoria RAM', 'Una empresa actualiza su software contable para cumplir con nuevas facturas electrónicas'], 'a': 0,
    'why': 'Combina los dos elementos centrales del libro: reproducción de sesgos históricos (por código postal) y opacidad que impide impugnar o conocer el criterio del rechazo.',
    'leccion': {
      'concepto': 'Las preguntas de evaluación en el ámbito de estudio piden reconocer un caso del mundo real que encarne el fenómeno descrito en la lectura.',
      'regla': 'Busca el ejemplo que refleje tanto la causa (sesgo en datos) como la consecuencia (opacidad ante el afectado).',
      'pasos': 'Rechazo sesgado por código postal + imposibilidad de explicar el criterio = problema exacto del libro.'
    }
  },
  {
    'id': 'e52', 'area': 'lenguaje', 'tema': 'Redacción indirecta (Comunicativa): Protocolo de proyecto de investigación',
    'q': 'Un estudiante redacta el planteamiento del problema para su protocolo de proyecto de investigación de tesis. ¿Cuál fragmento utiliza el registro y estilo adecuados para este género?',
    'opts': ['Y bueno, la verdad es que casi nadie entiende por qué los alumnos reprueban cálculo, así que quiero investigar qué onda con eso.', 'Considerando los índices de reprobación registrados en los últimos tres ciclos, la presente investigación busca determinar los factores académicos asociados al bajo rendimiento en cálculo diferencial.', 'Oigan, sería padrísimo que entre todos averigüemos por qué tantos chavos truenan la materia de cálculo en primer semestre.'], 'a': 1,
    'why': 'Un protocolo de investigación exige registro formal, objetividad, precisión terminológica y estilo impersonal ("la presente investigación busca determinar...").',
    'leccion': {
      'concepto': 'En la dimensión comunicativa de Redacción Indirecta debes elegir el texto cuyo registro (formal/impersonal) y estructura correspondan al género solicitado.',
      'regla': 'Protocolo de investigación = tercera persona o modo impersonal, sin marcas de oralidad ("bueno", "la verdad", "qué onda", "oigan").',
      'pasos': 'Descarta inmediatamente opciones con muletillas orales o tuteo.'
    }
  },
  {
    'id': 'e53', 'area': 'lenguaje', 'tema': 'Redacción indirecta (Comunicativa): Artículo de divulgación científica',
    'q': 'Una revista dirigida al público general solicita un párrafo inicial para un artículo de divulgación científica sobre computación cuántica. ¿Cuál opción cumple mejor el propósito comunicativo?',
    'opts': ['Mientras una computadora tradicional procesa información en bits que valen 0 o 1, una computadora cuántica aprovecha propiedades de la física subatómica para explorar múltiples estados en paralelo, lo que abre nuevas posibilidades en medicina y materiales.', 'Sea H un espacio de Hilbert complejo de dimensión 2ⁿ con operadores unitarios hermíticos sobre el producto tensorial de qubits entrelazados.', 'Las compus cuánticas están súper locas porque hacen magia negra con los electrones y van a hackear todo mañana mismo.'], 'a': 0,
    'why': 'La divulgación científica busca rigor conceptual explicado con lenguaje accesible y claro para público no especialista, evitando tanto el tecnicismo impenetrable como el sensacionalismo coloquial.',
    'leccion': {
      'concepto': 'El artículo de divulgación científica traduce conocimiento riguroso a un público amplio sin caer en vulgarismos ni en jerga exclusiva de especialistas.',
      'regla': 'Divulgación científica = precisión + claridad accesible (ni excesivamente hermético ni coloquial/sensacionalista).',
      'pasos': 'Descarta la fórmula ultraespecializada (espacio de Hilbert) y el tono sensacionalista ("magia negra").'
    }
  },
  {
    'id': 'e54', 'area': 'lenguaje', 'tema': 'Redacción indirecta (Comunicativa): Carta de exposición de motivos',
    'q': 'Un egresado redacta una carta de exposición de motivos para postularse a una maestría en Ciencias de la Computación. ¿Cuál fragmento es el más adecuado para este género?',
    'opts': ['Solicito mi ingreso al programa de maestría debido a que mi experiencia en análisis de datos y mi interés en el aprendizaje automático se alinean con las líneas de investigación del departamento.', 'Me urge que me acepten en la maestría porque ahorita no tengo trabajo y mis papás dicen que debo seguir estudiando.', 'Les mando este recado para ver si me dan chance de entrar a su posgrado, ya que me caen muy bien los profesores.'], 'a': 0,
    'why': 'Una carta de exposición de motivos debe presentar argumentos académicos y profesionales pertinentes con registro formal y respetuoso.',
    'leccion': {
      'concepto': 'La carta de exposición de motivos pertenece al ámbito de participación social/académica y busca persuadir mediante méritos, objetivos claros y formalidad.',
      'regla': 'Evita argumentos personales irrelevantes, urgencias informales o coloquialismos ("me urge", "dar chance").',
      'pasos': 'Elige el fragmento que conecta trayectoria previa con objetivos académicos en tono formal.'
    }
  },
  {
    'id': 'e55', 'area': 'lenguaje', 'tema': 'Redacción indirecta (Comunicativa): Editorial de periódico',
    'q': '¿Cuál de los siguientes fragmentos corresponde a las características comunicativas de un editorial de periódico?',
    'opts': ['La reciente aprobación de la ley de protección de datos personales representa un avance necesario; sin embargo, sin un organismo autónomo con presupuesto suficiente, la norma corre el riesgo de convertirse en letra muerta.', 'Ayer a las 14:00 horas se inauguró la feria estatal del libro con la asistencia de 400 personas y diez casas editoriales.', 'Estimado comité: adjunto mi currículum vitae para participar en la vacante de editor junior publicada el lunes.'], 'a': 0,
    'why': 'El editorial periodístico expresa la postura institucional y argumentada de un medio sobre un tema de actualidad, combinando análisis y valoración crítica.',
    'leccion': {
      'concepto': 'A diferencia de la nota informativa (solo hechos) o la carta formal, el editorial argumenta una opinión institucional sobre un asunto público ("la editorial" se refiere a una casa editora).',
      'regla': 'Editorial de periódico = postura argumentada y crítica sobre un tema de interés público en tono formal.',
      'pasos': 'Identifica el texto que emite una valoración argumentada sobre una ley reciente.'
    }
  },
  {
    'id': 'e56', 'area': 'lenguaje', 'tema': 'Redacción indirecta (Comunicativa): Convocatoria institucional',
    'q': 'Una universidad necesita publicar el encabezado de una convocatoria para un concurso de programación. ¿Cuál redacción cumple mejor con la claridad y estructura de este género?',
    'opts': ['La Facultad de Ingeniería convoca a estudiantes inscritos en licenciatura a participar en el XII Concurso Anual de Programación, que se celebrará el 20 de noviembre conforme a las siguientes bases.', 'Si te gusta programar y no tienes nada que hacer en noviembre, cáele al concurso que estamos armando en el auditorio.', 'En este ensayo analizaremos por qué los concursos de programación han cobrado relevancia pedagógica en la última década.'], 'a': 0,
    'why': 'Identifica claramente al organismo convocante, a la población objetivo, el evento, la fecha y remite a las bases en tono institucional.',
    'leccion': {
      'concepto': 'La convocatoria tiene una estructura convencional: emisor institucional + verbo performativo ("convoca") + destinatarios + objeto + bases.',
      'regla': 'Busca el formato institucional completo y objetivo; descarta invitaciones informales o textos de otro género (como ensayo).',
      'pasos': '"La Facultad... convoca a... conforme a las siguientes bases" es la fórmula exacta del género.'
    }
  },
  {
    'id': 'e57', 'area': 'lenguaje', 'tema': 'Redacción indirecta (Comunicativa): Reseña académica',
    'q': '¿Cuál fragmento cumple adecuadamente con el propósito comunicativo de una reseña académica?',
    'opts': ['En esta obra, el autor sintetiza con claridad los fundamentos de la arquitectura de computadoras; no obstante, la ausencia de ejercicios resueltos dificulta su uso como guía de autoestudio.', 'Por medio de la presente, hago constar que el alumno cursó satisfactoriamente la asignatura de Arquitectura de Computadoras.', '¡No te pierdas este increíble libro que cambiará tu vida informática para siempre! ¡Cómpralo hoy con descuento!'], 'a': 0,
    'why': 'Una reseña académica describe brevemente el contenido de la obra y ofrece una evaluación crítica fundamentada de sus aciertos y limitaciones.',
    'leccion': {
      'concepto': 'La reseña académica no es una constancia administrativa ni un anuncio publicitario: informa y evalúa críticamente una publicación.',
      'regla': 'Síntesis del contenido + juicio crítico balanceado = Reseña académica.',
      'pasos': 'Descarta la constancia y el anuncio comercial; elige la valoración balanceada de la obra.'
    }
  },
  {
    'id': 'e58', 'area': 'lenguaje', 'tema': 'Redacción indirecta (Gramatical - DPD 2005): Concordancia con distinto género',
    'q': 'Elija el enunciado que presenta concordancia gramatical correcta según la norma académica (DPD):',
    'opts': ['La chamarra y el pantalón los compraron en una tienda deportiva.', 'El zapato y la blusa blanca se dañaron y las tuvieron que reparar.', 'El vestido y las medias son negras; lucen elegantes.'], 'a': 0,
    'why': 'Cuando un pronombre o adjetivo se refiere a dos sustantivos coordinados de distinto género gramatical (femenino + masculino), debe concordar en plural masculino ("los", "negros").',
    'leccion': {
      'concepto': 'Según el Diccionario panhispánico de dudas (2005) —referencia oficial del EGEL Plus—, si se coordinan sustantivos de distinto género, el adjetivo o pronombre que los abarca a ambos adopta el plural masculino.',
      'regla': 'Sustantivo femenino + sustantivo masculino -> concordancia en masculino plural ("los compraron", "son negros").',
      'pasos': 'Verifica el pronombre/adjetivo: "las tuvieron" y "son negras" excluyen al sustantivo masculino; solo "los compraron" concuerda bien.'
    }
  },
  {
    'id': 'e59', 'area': 'lenguaje', 'tema': 'Redacción indirecta (Ortográfica): Tilde diacrítica en monosílabos (mí/mi, tú/tu, él/el, sé/se)',
    'q': 'Elija el enunciado con la acentuación correcta:',
    'opts': ['Traje mi computadora para trabajar en tú casa toda la tarde.', 'En mi humilde opinión, no sé si estás listo para dirigir el equipo.', 'Mí jefe se olvidó de el y no le entregó el reporte.'], 'a': 1,
    'why': '"Mi" sin tilde es posesivo ("mi opinión") y "sé" con tilde es del verbo saber. En las otras opciones "tú casa" y "Mí jefe" llevan tilde indebida en posesivos, y "de el" omitió la tilde del pronombre "él".',
    'leccion': {
      'concepto': 'La tilde diacrítica distingue monosílabos de igual escritura pero distinta categoría gramatical.',
      'regla': 'Posesivos NUNCA llevan tilde (mi casa, tu casa). Pronombres personales SÍ llevan tilde (para mí, tú, él). Verbo saber/ser: "sé" lleva tilde.',
      'pasos': '"mi opinión" (posesivo, sin tilde) + "no sé" (verbo saber, con tilde) = correcto.'
    }
  },
  {
    'id': 'e60', 'area': 'lenguaje', 'tema': 'Redacción indirecta (Gramatical y semántica): Cohesión léxico-semántica',
    'q': 'Seleccione la oración que presenta mayor coherencia y cohesión semántica:',
    'opts': ['El sistema de respaldo falló durante la tormenta; en consecuencia, el equipo activó el protocolo de recuperación de datos.', 'El sistema de respaldo falló durante la tormenta; sin embargo, el equipo activó el protocolo de recuperación porque falló el sistema.', 'El sistema de respaldo falló durante la tormenta; además, aunque por lo tanto el protocolo se activó.'], 'a': 0,
    'why': 'El conector consecutivo "en consecuencia" enlaza con lógica causa-efecto el fallo con la activación del protocolo, sin redundancias ni acumulación contradictoria de conectores.',
    'leccion': {
      'concepto': 'La cohesión léxico-semántica garantiza que las ideas se conecten con marcadores lógicos adecuados y sin repetir información innecesariamente.',
      'regla': 'Causa (falló el respaldo) -> Consecuencia lógica (en consecuencia, se activó recuperación). Nunca encadenes conectores contradictorios ("además, aunque por lo tanto").',
      'pasos': 'Descarta la redundancia y la cadena rota de conectores; elige la relación causa-efecto limpia.'
    }
  },
  {
    'id': 'e61', 'area': 'lenguaje', 'grupo_id': 'lectura_est_articulo', 'subarea': '5.1 Comprensión lectora',
    'tema': 'Comprensión lectora (Estudio - Artículo divulgativo): Identificación de causa principal',
    'texto': 'LECTURA (Estudio — Artículo de divulgación): Durante la última década, las islas de calor urbanas han elevado la temperatura nocturna de diversas metrópolis hasta 4 °C por encima de sus zonas rurales vecinas. Este fenómeno responde principalmente a la sustitución de vegetación por asfalto y concreto, materiales que absorben radiación solar durante el día y la liberan lentamente por la noche. Aunque pintar azoteas de blanco ofrece un alivio inmediato y económico, los estudios longitudinales señalan que la combinación de corredores arbolados y pavimentos permeables produce una reducción térmica más estable y, adicionalmente, disminuye el escurrimiento pluvial que satura los drenajes.',
    'q': 'De acuerdo con el texto, ¿cuál es la causa principal del aumento de temperatura nocturna en las ciudades?',
    'opts': [
      'El reemplazo de áreas verdes por superficies como asfalto y concreto que retienen y liberan calor lentamente',
      'La falta de pintura blanca en los edificios residenciales de las zonas rurales',
      'El exceso de lluvia que enfría rápidamente los drenajes subterráneos'
    ], 'a': 0,
    'why': 'El segundo enunciado señala explícitamente que el fenómeno "responde principalmente a la sustitución de vegetación por asfalto y concreto, materiales que absorben radiación solar durante el día y la liberan lentamente por la noche".',
    'leccion': {
      'concepto': 'Los reactivos de identificación de información evalúan la localización precisa de datos explícitos en el texto.',
      'regla': 'Busca el conector causal exacto en la lectura ("responde principalmente a...") y no agregues información externa.',
      'pasos': 'Ubica la oración sobre la causa principal y contrasta literalmente con las tres opciones.'
    }
  },
  {
    'id': 'e62', 'area': 'lenguaje', 'grupo_id': 'lectura_est_articulo', 'subarea': '5.1 Comprensión lectora',
    'tema': 'Comprensión lectora (Estudio - Artículo divulgativo): Interpretación de ventaja comparativa',
    'texto': 'LECTURA (Estudio — Artículo de divulgación): Durante la última década, las islas de calor urbanas han elevado la temperatura nocturna de diversas metrópolis hasta 4 °C por encima de sus zonas rurales vecinas. Este fenómeno responde principalmente a la sustitución de vegetación por asfalto y concreto, materiales que absorben radiación solar durante el día y la liberan lentamente por la noche. Aunque pintar azoteas de blanco ofrece un alivio inmediato y económico, los estudios longitudinales señalan que la combinación de corredores arbolados y pavimentos permeables produce una reducción térmica más estable y, adicionalmente, disminuye el escurrimiento pluvial que satura los drenajes.',
    'q': '¿Qué diferencia clave establece el autor entre pintar azoteas de blanco y crear corredores arbolados con pavimentos permeables?',
    'opts': [
      'Pintar azoteas da un efecto rápido y de bajo costo, mientras que los corredores y pavimentos permeables logran mayor estabilidad térmica y ayudan a mitigar inundaciones',
      'Pintar azoteas es completamente ineficaz y solo los pavimentos permeables reducen el calor',
      'Los corredores arbolados son más económicos a corto plazo que pintar azoteas'
    ], 'a': 0,
    'why': 'El texto reconoce el alivio inmediato y económico de las azoteas blancas, pero contrasta esa ventaja con la mayor estabilidad térmica y el beneficio hídrico adicional de corredores arbolados y pavimentos permeables.',
    'leccion': {
      'concepto': 'En comprensión lectora, el conector concesivo "Aunque..." introduce una ventaja real antes de presentar una alternativa superior o más completa.',
      'regla': 'Descarta opciones extremas ("completamente ineficaz") que contradigan concesiones explícitas del texto.',
      'pasos': 'Observa el contraste "Aunque... inmediato y económico" vs "más estable y disminuye el escurrimiento pluvial".'
    }
  },
  {
    'id': 'e63', 'area': 'lenguaje', 'grupo_id': 'lectura_est_articulo', 'subarea': '5.1 Comprensión lectora',
    'tema': 'Comprensión lectora (Estudio - Artículo divulgativo): Evaluación con caso análogo',
    'texto': 'LECTURA (Estudio — Artículo de divulgación): Durante la última década, las islas de calor urbanas han elevado la temperatura nocturna de diversas metrópolis hasta 4 °C por encima de sus zonas rurales vecinas. Este fenómeno responde principalmente a la sustitución de vegetación por asfalto y concreto, materiales que absorben radiación solar durante el día y la liberan lentamente por la noche. Aunque pintar azoteas de blanco ofrece un alivio inmediato y económico, los estudios longitudinales señalan que la combinación de corredores arbolados y pavimentos permeables produce una reducción térmica más estable y, adicionalmente, disminuye el escurrimiento pluvial que satura los drenajes.',
    'q': '¿Cuál de las siguientes políticas municipales aplica de manera más fiel las conclusiones del texto?',
    'opts': [
      'Reemplazar estacionamientos de asfalto por adoquín permeable y plantar franjas continuas de árboles nativos en avenidas principales',
      'Sustituir los parques vecinales por techos de concreto pintados de gris oscuro',
      'Prohibir el uso de pintura clara en escuelas y hospitales públicos'
    ], 'a': 0,
    'why': 'Combinar superficies permeables con arbolado urbano traslada directamente la solución integral destacada por los estudios longitudinales citados en el texto.',
    'leccion': {
      'concepto': 'Los reactivos de evaluación de contenido piden aplicar las ideas del texto a un escenario nuevo coherente con la evidencia presentada.',
      'regla': 'Elige el escenario que reproduce los principios clave del texto sin contradecir ninguna premisa.',
      'pasos': 'Conecta "pavimentos permeables + corredores arbolados" con "adoquín permeable + franjas continuas de árboles".'
    }
  },
  {
    'id': 'e64', 'area': 'lenguaje', 'grupo_id': 'lectura_lit_cronica', 'subarea': '5.1 Comprensión lectora',
    'tema': 'Comprensión lectora (Literario - Crónica): Identificación de detalle narrativo',
    'texto': 'LECTURA (Literario — Crónica breve): Cada domingo al amanecer, don Anselmo abría su pequeño taller de relojería no para atender clientes —el letrero de "Cerrado" permanecía colgado tras el vidrio—, sino para dar cuerda a treinta relojes antiguos que sus dueños jamás volvieron a recoger. "Si se detienen demasiado tiempo, los aceites se endurecen y el tiempo se oxida", solía decir mientras ajustaba un péndulo de latón. Los vecinos pensaban que guardaba aquellas piezas por nostalgia; en realidad, mantenía intacta la promesa de que, si algún nieto aparecía décadas después con un recibo amarillento, el reloj seguiría marcando la hora exacta.',
    'q': 'Según la crónica, ¿por qué abría don Anselmo su taller los domingos al amanecer?',
    'opts': [
      'Para dar cuerda y mantener en funcionamiento los relojes antiguos que nadie volvió a recoger',
      'Para vender a coleccionistas los treinta relojes olvidados por sus clientes',
      'Para limpiar el letrero del escaparate antes de recibir al público general'
    ], 'a': 0,
    'why': 'El texto afirma literalmente que abría "no para atender clientes..., sino para dar cuerda a treinta relojes antiguos que sus dueños jamás volvieron a recoger".',
    'leccion': {
      'concepto': 'Las crónicas literarias suelen incluir aclaraciones entre guiones largos (incisos) que descartan malentendidos.',
      'regla': 'Presta atención a la estructura "no para X, sino para Y": la respuesta literal está en Y.',
      'pasos': 'Ubica el "sino para dar cuerda..." en la primera oración.'
    }
  },
  {
    'id': 'e65', 'area': 'lenguaje', 'grupo_id': 'lectura_lit_cronica', 'subarea': '5.1 Comprensión lectora',
    'tema': 'Comprensión lectora (Literario - Crónica): Interpretación del motivo profundo',
    'texto': 'LECTURA (Literario — Crónica breve): Cada domingo al amanecer, don Anselmo abría su pequeño taller de relojería no para atender clientes —el letrero de "Cerrado" permanecía colgado tras el vidrio—, sino para dar cuerda a treinta relojes antiguos que sus dueños jamás volvieron a recoger. "Si se detienen demasiado tiempo, los aceites se endurecen y el tiempo se oxida", solía decir mientras ajustaba un péndulo de latón. Los vecinos pensaban que guardaba aquellas piezas por nostalgia; en realidad, mantenía intacta la promesa de que, si algún nieto aparecía décadas después con un recibo amarillento, el reloj seguiría marcando la hora exacta.',
    'q': '¿Qué rasgo del protagonista se destaca al final del relato frente a lo que suponían los vecinos?',
    'opts': [
      'Su sentido de fidelidad y compromiso profesional más allá de la simple nostalgia',
      'Su desconfianza hacia las familias que perdían sus recibos',
      'Su incapacidad para reparar mecanismos modernos de cuarzo'
    ], 'a': 0,
    'why': 'El cierre contrapone la suposición de los vecinos ("nostalgia") con la realidad ("mantenía intacta la promesa" de entregar cada reloj funcionando si alguien regresaba).',
    'leccion': {
      'concepto': 'La interpretación en textos literarios exige distinguir la apariencia (lo que otros creen) de la motivación real revelada por el narrador.',
      'regla': 'Fíjate en marcadores de contraste como "en realidad...": ahí reside la tesis interpretativa del relato.',
      'pasos': 'Contrasta "nostalgia" con "mantenía intacta la promesa" -> compromiso y fidelidad profesional.'
    }
  },
  {
    'id': 'e66', 'area': 'lenguaje', 'grupo_id': 'lectura_lit_cronica', 'subarea': '5.1 Comprensión lectora',
    'tema': 'Comprensión lectora (Literario - Crónica): Evaluación de recurso estilístico',
    'texto': 'LECTURA (Literario — Crónica breve): Cada domingo al amanecer, don Anselmo abría su pequeño taller de relojería no para atender clientes —el letrero de "Cerrado" permanecía colgado tras el vidrio—, sino para dar cuerda a treinta relojes antiguos que sus dueños jamás volvieron a recoger. "Si se detienen demasiado tiempo, los aceites se endurecen y el tiempo se oxida", solía decir mientras ajustaba un péndulo de latón. Los vecinos pensaban que guardaba aquellas piezas por nostalgia; en realidad, mantenía intacta la promesa de que, si algún nieto aparecía décadas después con un recibo amarillento, el reloj seguiría marcando la hora exacta.',
    'q': '¿Con qué finalidad incluye el autor la frase "el tiempo se oxida" en boca del relojero?',
    'opts': [
      'Para expresar de forma metafórica que el descuido y el olvido deterioran tanto los mecanismos como la memoria que representan',
      'Para demostrar un principio químico sobre la corrosión del latón por la humedad atmosférica',
      'Para indicar que los relojes antiguos ya no tenían reparación posible'
    ], 'a': 0,
    'why': 'Es una metáfora que enlaza el deterioro físico del mecanismo detenido con el valor simbólico del paso del tiempo y la memoria preservada.',
    'leccion': {
      'concepto': 'Evaluar la forma de un texto literario consiste en identificar el efecto expresivo de metáforas, diálogos o contrastes.',
      'regla': 'Una expresión figurada ("el tiempo se oxida") cumple una función simbólica/estilística, no un reporte químico literal.',
      'pasos': 'Descarta la lectura literal científica y elige el sentido metafórico coherente con el relato.'
    }
  },
  {
    'id': 'e67', 'area': 'lenguaje', 'grupo_id': 'lectura_soc_reglamento', 'subarea': '5.1 Comprensión lectora',
    'tema': 'Comprensión lectora (Participación social - Reglamento): Identificación de requisito',
    'texto': 'LECTURA (Participación social — Lineamientos de préstamo bibliotecario): La biblioteca universitaria otorga préstamos a domicilio de hasta cuatro libros por un plazo de siete días naturales a estudiantes con credencial vigente. Los ejemplares marcados con etiqueta roja pertenecen a la colección de reserva y solo pueden consultarse en sala durante un máximo de tres horas. En caso de retraso en la devolución de material a domicilio, el sistema suspenderá automáticamente nuevos préstamos durante dos días por cada día de atraso, sin aplicar multas monetarias.',
    'q': 'Según los lineamientos, ¿qué restricción aplica a los libros marcados con etiqueta roja?',
    'opts': [
      'Solo pueden consultarse dentro de la sala por un máximo de tres horas',
      'Pueden llevarse a domicilio hasta por siete días con credencial vigente',
      'Generan una multa económica diaria en caso de devolución tardía'
    ], 'a': 0,
    'why': 'El texto especifica que los ejemplares con etiqueta roja son de reserva y "solo pueden consultarse en sala durante un máximo de tres horas".',
    'leccion': {
      'concepto': 'En textos normativos de participación social (reglamentos, convocatorias), las excepciones y condiciones están redactadas con límites exactos.',
      'regla': 'Verifica sujeto exacto ("etiqueta roja") y condición ("en sala", "máximo tres horas").',
      'pasos': 'No mezcles la regla general de préstamo a domicilio con la excepción de reserva (etiqueta roja).'
    }
  },
  {
    'id': 'e68', 'area': 'lenguaje', 'grupo_id': 'lectura_soc_reglamento', 'subarea': '5.1 Comprensión lectora',
    'tema': 'Comprensión lectora (Participación social - Reglamento): Interpretación de sanción',
    'texto': 'LECTURA (Participación social — Lineamientos de préstamo bibliotecario): La biblioteca universitaria otorga préstamos a domicilio de hasta cuatro libros por un plazo de siete días naturales a estudiantes con credencial vigente. Los ejemplares marcados con etiqueta roja pertenecen a la colección de reserva y solo pueden consultarse en sala durante un máximo de tres horas. En caso de retraso en la devolución de material a domicilio, el sistema suspenderá automáticamente nuevos préstamos durante dos días por cada día de atraso, sin aplicar multas monetarias.',
    'q': 'Si un estudiante devuelve un libro de préstamo a domicilio 3 días después de la fecha límite, ¿qué consecuencia establece el reglamento?',
    'opts': [
      'No podrá solicitar nuevos préstamos durante 6 días, sin tener que pagar dinero',
      'Deberá pagar una multa equivalente a tres días de salario mínimo',
      'Perderá permanentemente su credencial universitaria'
    ], 'a': 0,
    'why': 'La regla indica suspensión automática de 2 días por cada día de atraso (3 × 2 = 6 días) y aclara "sin aplicar multas monetarias".',
    'leccion': {
      'concepto': 'Interpretar cláusulas normativas implica aplicar correctamente la proporcionalidad o condición descrita al caso concreto.',
      'regla': 'Aplica la regla exacta: 3 días de atraso × 2 días de suspensión = 6 días, sin costo económico.',
      'pasos': 'Multiplica 3 × 2 = 6 y verifica la cláusula final "sin aplicar multas monetarias".'
    }
  },
  {
    'id': 'e69', 'area': 'lenguaje', 'grupo_id': 'lectura_soc_reglamento', 'subarea': '5.1 Comprensión lectora',
    'tema': 'Comprensión lectora (Participación social - Reglamento): Evaluación de intención normativa',
    'texto': 'LECTURA (Participación social — Lineamientos de préstamo bibliotecario): La biblioteca universitaria otorga préstamos a domicilio de hasta cuatro libros por un plazo de siete días naturales a estudiantes con credencial vigente. Los ejemplares marcados con etiqueta roja pertenecen a la colección de reserva y solo pueden consultarse en sala durante un máximo de tres horas. En caso de retraso en la devolución de material a domicilio, el sistema suspenderá automáticamente nuevos préstamos durante dos días por cada día de atraso, sin aplicar multas monetarias.',
    'q': '¿Cuál es el propósito principal de restringir la colección de reserva únicamente a consulta en sala por tres horas?',
    'opts': [
      'Garantizar que libros de alta demanda permanezcan disponibles para el mayor número posible de estudiantes el mismo día',
      'Evitar que los alumnos utilicen su credencial universitaria dentro de la biblioteca',
      'Aumentar la recaudación financiera por concepto de retrasos en devoluciones'
    ], 'a': 0,
    'why': 'Limitar a consulta breve en sala libros de reserva asegura rotación rápida y acceso equitativo; además, el reglamento descarta explícitamente cualquier multa monetaria.',
    'leccion': {
      'concepto': 'Evaluar el propósito de una norma consiste en inferir el objetivo práctico y coherente detrás de la regla.',
      'regla': 'Descarta cualquier opción que contradiga el texto (aquí no hay recaudación financiera).',
      'pasos': 'Conecta "colección de reserva" + "máximo tres horas en sala" con disponibilidad compartida para múltiples estudiantes.'
    }
  }
]

print("Lenguaje questions count:", len(LENGUAJE_QS))
