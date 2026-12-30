import type { CourseLearningActivitiesMap } from './types';

export const NX_AI_101_ACTIVITIES: CourseLearningActivitiesMap = {
  '01_MODULO_1': [
    {
      id: 'nx-ai-101-m1-a1',
      kind: 'classify_concepts',
      title: 'Programación tradicional, automatización e IA',
      objective:
        'Diferenciar sistemas basados en reglas explícitas, automatización determinista y sistemas de inteligencia artificial que aprenden patrones.',
      difficulty: 'Inicial',
      instructions:
        'Clasifica cada ejemplo cotidiano según el enfoque tecnológico que mejor describe su funcionamiento.',
      categories: [
        { id: 'trad', label: 'Programación tradicional / automatización fija' },
        { id: 'ia', label: 'Inteligencia artificial basada en patrones' },
      ],
      items: [
        {
          id: 'i1',
          text: 'Una hoja de cálculo que suma el IVA del 16 % siempre que se ingresa un subtotal.',
          correctCategoryId: 'trad',
        },
        {
          id: 'i2',
          text: 'Un filtro de correo que detecta nuevos tipos de spam a partir de millones de mensajes previos.',
          correctCategoryId: 'ia',
        },
        {
          id: 'i3',
          text: 'Un temporizador que enciende el riego del jardín todos los días a las 06:00 sin variar.',
          correctCategoryId: 'trad',
        },
        {
          id: 'i4',
          text: 'Un traductor automático que ajusta el sentido de una frase según el contexto completo del párrafo.',
          correctCategoryId: 'ia',
        },
      ],
      conceptExplanation:
        'La programación tradicional ejecuta reglas escritas explícitamente por una persona (si ocurre A, haz B), mientras que los sistemas de IA ajustan parámetros a partir de datos para inferir patrones ante entradas nuevas.',
      pedagogicalJustification:
        'Distinguir entre automatización fija e IA evita atribuir capacidades de aprendizaje a fórmulas simples y construye el criterio técnico que exige la alfabetización en IA.',
    },
    {
      id: 'nx-ai-101-m1-a2',
      kind: 'identify_error',
      title: 'Lenguaje técnico frente a antropomorfismo en IA',
      objective:
        'Detectar afirmaciones antropomórficas que confunden el cálculo estadístico de un sistema de IA con conciencia o intención humana.',
      difficulty: 'Intermedia',
      contextLabel: 'Nota divulgativa bajo revisión',
      statement:
        '«El asistente de IA comprendió con empatía la tristeza del usuario, reflexionó sobre sus propias convicciones éticas y decidió libremente ofrecerle un consejo sincero».',
      options: [
        {
          id: 'o1',
          text: 'El error está en atribuir conciencia, empatía y voluntad propia a un sistema que en realidad genera texto probable según patrones lingüísticos.',
        },
        {
          id: 'o2',
          text: 'El error está en mencionar que la IA puede generar respuestas relacionadas con emociones, ya que ningún modelo procesa palabras afectivas.',
        },
        {
          id: 'o3',
          text: 'El error está en usar un asistente digital en español, pues los modelos solo operan con precisión en código binario.',
        },
        {
          id: 'o4',
          text: 'No existe ningún error conceptual, porque los modelos contemporáneos ya poseen intencionalidad equivalente a la humana.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'El lenguaje no antropomórfico describe lo que el sistema hace realmente: procesar entradas, estimar probabilidades y producir salidas útiles, sin conciencia, sentimientos ni libre albedrío.',
      pedagogicalJustification:
        'Evitar explicaciones antropomórficas previene la sobreconfianza en respuestas automatizadas y promueve una evaluación crítica de sus alcances reales.',
    },
  ],

  '02_MODULO_2': [
    {
      id: 'nx-ai-101-m2-a1',
      kind: 'match_columns',
      title: 'Anatomía del entrenamiento de un modelo',
      objective:
        'Relacionar conceptos esenciales del ciclo de datos y entrenamiento con su significado técnico preciso.',
      difficulty: 'Inicial',
      instructions:
        'Selecciona un concepto de la columna izquierda y emparéjalo con la definición que le corresponde en la derecha.',
      leftHeader: 'Concepto clave',
      rightHeader: 'Definición operativa',
      pairs: [
        {
          id: 'p1',
          left: 'Generalización',
          right: 'Capacidad de un modelo para responder bien ante datos nuevos que no vio durante el entrenamiento.',
        },
        {
          id: 'p2',
          left: 'Sobreajuste (overfitting)',
          right: 'Memorización excesiva de ejemplos específicos del entrenamiento que empeora el desempeño en casos reales.',
        },
        {
          id: 'p3',
          left: 'Sesgo en los datos',
          right: 'Desequilibrio o prejuicio histórico en las muestras que produce resultados sistemáticamente injustos.',
        },
        {
          id: 'p4',
          left: 'Limpieza de datos',
          right: 'Depuración de duplicados, valores vacíos o errores de captura antes de entrenar un algoritmo.',
        },
      ],
      conceptExplanation:
        'Un modelo útil no busca memorizar su conjunto de entrenamiento, sino generalizar patrones limpios y representativos sin amplificar sesgos históricos.',
      pedagogicalJustification:
        'Vincular cada fenómeno con su efecto concreto permite diagnosticar por qué un modelo falla incluso cuando obtuvo resultados altos en pruebas internas.',
    },
    {
      id: 'nx-ai-101-m2-a2',
      kind: 'order_sequence',
      title: 'Ruta básica de preparación y validación de datos',
      objective:
        'Organizar en orden lógico las etapas fundamentales para construir un modelo confiable a partir de datos reales.',
      difficulty: 'Aplicación',
      instructions:
        'Ordena los pasos del 1 al 4 usando los botones de subir o bajar para reflejar el flujo técnico correcto.',
      steps: [
        {
          id: 's1',
          text: 'Recopilar datos representativos del problema respetando su origen y contexto.',
        },
        {
          id: 's2',
          text: 'Limpiar registros duplicados, corregir inconsistencias y revisar posibles sesgos.',
        },
        {
          id: 's3',
          text: 'Entrenar el modelo ajustando sus parámetros sobre el conjunto de entrenamiento.',
        },
        {
          id: 's4',
          text: 'Evaluar la capacidad de generalización con datos de prueba nunca vistos.',
        },
      ],
      conceptExplanation:
        'La calidad del modelo depende de la disciplina previa al entrenamiento y de medir su desempeño siempre sobre datos separados del aprendizaje inicial.',
      pedagogicalJustification:
        'Secuenciar el flujo técnico refuerza que evaluar con los mismos datos del entrenamiento oculta el sobreajuste y genera falsas garantías de precisión.',
    },
  ],

  '03_MODULO_3': [
    {
      id: 'nx-ai-101-m3-a1',
      kind: 'fill_blanks',
      title: 'Paradigmas de aprendizaje automático y redes',
      objective:
        'Aplicar la terminología exacta que distingue los paradigmas del Machine Learning y las representaciones semánticas.',
      difficulty: 'Inicial',
      instructions:
        'Completa cada frase seleccionando un término del banco de palabras o escribiéndolo directamente.',
      wordBank: [
        'supervisado',
        'no supervisado',
        'refuerzo',
        'embeddings',
        'compilación',
      ],
      sentences: [
        {
          id: 'f1',
          before: 'En el aprendizaje',
          after: 'el algoritmo entrena con ejemplos previamente etiquetados para predecir una categoría o valor.',
          correctAnswer: 'supervisado',
        },
        {
          id: 'f2',
          before: 'Cuando un agente aprende mediante ensayo, error y recompensas acumuladas, se utiliza aprendizaje por',
          after: '.',
          correctAnswer: 'refuerzo',
        },
        {
          id: 'f3',
          before: 'Las representaciones numéricas que capturan cercanía de significado entre textos se denominan',
          after: '.',
          correctAnswer: 'embeddings',
        },
      ],
      conceptExplanation:
        'El aprendizaje supervisado requiere etiquetas, el no supervisado descubre agrupaciones sin etiquetas, el aprendizaje por refuerzo optimiza recompensas y los embeddings convierten significado en cercanía geométrica.',
      pedagogicalJustification:
        'Dominar estos términos en contexto facilita leer documentación técnica y elegir el paradigma adecuado según los datos disponibles.',
    },
    {
      id: 'nx-ai-101-m3-a2',
      kind: 'application_case',
      title: 'Selección de enfoque para segmentar lectores sin etiquetas',
      objective:
        'Elegir el paradigma de aprendizaje automático adecuado frente a un escenario real con datos no etiquetados.',
      difficulty: 'Aplicación',
      scenario:
        'Una biblioteca universitaria posee el historial anónimo de préstamos de 18 000 usuarios, pero no tiene categorías previas que definan perfiles de lectura. Quiere descubrir grupos naturales de lectores con intereses afines para organizar talleres.',
      question: '¿Qué paradigma de aprendizaje automático corresponde aplicar en esta etapa?',
      options: [
        {
          id: 'o1',
          text: 'Aprendizaje no supervisado (agrupamiento o clustering), porque permite descubrir patrones y grupos sin etiquetas previas.',
        },
        {
          id: 'o2',
          text: 'Aprendizaje supervisado de clasificación binaria, aunque no exista ninguna etiqueta histórica.',
        },
        {
          id: 'o3',
          text: 'Aprendizaje por refuerzo con penalizaciones en tiempo real sobre cada libro prestado.',
        },
        {
          id: 'o4',
          text: 'Una regla fija que ordene a todos los usuarios alfabéticamente por apellido.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'El aprendizaje no supervisado explora la estructura interna de los datos para formar clústeres de comportamiento similar cuando nadie ha definido etiquetas de antemano.',
      pedagogicalJustification:
        'Resolver casos sin etiquetas entrena el criterio para no forzar modelos supervisados cuando el objetivo real es exploratorio.',
    },
  ],

  '04_MODULO_4': [
    {
      id: 'nx-ai-101-m4-a1',
      kind: 'match_columns',
      title: 'Piezas internas de un Modelo Grande de Lenguaje (LLM)',
      objective:
        'Asociar los mecanismos centrales de la IA generativa moderna con el papel que desempeñan durante la generación.',
      difficulty: 'Inicial',
      instructions:
        'Empareja cada concepto técnico de los LLM con su explicación correspondiente.',
      leftHeader: 'Componente / concepto',
      rightHeader: 'Función en el sistema',
      pairs: [
        {
          id: 'p1',
          left: 'Token',
          right: 'Unidad mínima de texto (palabra, subpalabra o signo) en la que el modelo fragmenta el lenguaje.',
        },
        {
          id: 'p2',
          left: 'Ventana de contexto',
          right: 'Límite máximo de información simultánea que el modelo puede considerar en una misma interacción.',
        },
        {
          id: 'p3',
          left: 'Generación probabilística',
          right: 'Cálculo sucesivo del siguiente fragmento más verosímil a partir del contexto previo.',
        },
        {
          id: 'p4',
          left: 'Multimodalidad',
          right: 'Capacidad de integrar y procesar distintos formatos como texto, imagen o audio en un mismo flujo.',
        },
      ],
      conceptExplanation:
        'Los LLM no buscan respuestas guardadas en una base de datos fija: fragmentan la entrada en tokens dentro de su ventana de contexto y estiman probabilísticamente la continuación más coherente.',
      pedagogicalJustification:
        'Comprender estos cuatro pilares explica por qué un modelo puede perder detalles en conversaciones extensas o variar su redacción ante la misma pregunta.',
    },
    {
      id: 'nx-ai-101-m4-a2',
      kind: 'identify_error',
      title: 'Confusión entre IA discriminativa e IA generativa',
      objective:
        'Identificar un error conceptual frecuente sobre el propósito y la salida de los sistemas generativos frente a los discriminativos.',
      difficulty: 'Intermedia',
      contextLabel: 'Resumen de un estudiante',
      statement:
        '«La IA discriminativa sirve exclusivamente para redactar artículos originales y componer música nueva, mientras que la IA generativa se limita a clasificar correos en spam o no spam».',
      options: [
        {
          id: 'o1',
          text: 'Las definiciones están invertidas: la IA discriminativa clasifica o predice etiquetas, mientras que la generativa produce contenido nuevo a partir de distribuciones aprendidas.',
        },
        {
          id: 'o2',
          text: 'El error es mencionar correos electrónicos, ya que ningún sistema discriminativo puede analizar texto.',
        },
        {
          id: 'o3',
          text: 'El error es creer que la IA generativa puede producir música, cuando solo procesa hojas de cálculo.',
        },
        {
          id: 'o4',
          text: 'La afirmación es correcta porque ambos términos significan exactamente lo mismo en ingeniería de datos.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Los modelos discriminativos aprenden fronteras de decisión entre clases existentes (clasificar, detectar fraude), mientras que los modelos generativos aprenden a sintetizar nuevas instancias (texto, imagen, audio).',
      pedagogicalJustification:
        'Corregir esta inversión terminológica fortalece la selección de herramientas según se busque clasificar información o crear material nuevo.',
    },
  ],

  '05_MODULO_5': [
    {
      id: 'nx-ai-101-m5-a1',
      kind: 'classify_concepts',
      title: 'Anatomía práctica de un prompt bien estructurado',
      objective:
        'Reconocer los cinco componentes clave de un prompt efectivo dentro de una instrucción real.',
      difficulty: 'Inicial',
      instructions:
        'Clasifica cada fragmento de instrucción según el componente del prompt que representa.',
      categories: [
        { id: 'rol', label: 'Rol o contexto' },
        { id: 'rest', label: 'Restricción o criterio' },
        { id: 'fmt', label: 'Formato de salida' },
      ],
      items: [
        {
          id: 'i1',
          text: '«Actúa como tutor de física de primer semestre en una universidad pública».',
          correctCategoryId: 'rol',
        },
        {
          id: 'i2',
          text: '«No utilices fórmulas de cálculo diferencial ni superes las 180 palabras».',
          correctCategoryId: 'rest',
        },
        {
          id: 'i3',
          text: '«Entrega el resultado en una tabla comparativa de tres columnas».',
          correctCategoryId: 'fmt',
        },
        {
          id: 'i4',
          text: '«Evita ejemplos médicos y enfócate únicamente en transporte urbano».',
          correctCategoryId: 'rest',
        },
      ],
      conceptExplanation:
        'Un prompt claro separa el rol/contexto (desde dónde responde), la tarea, las restricciones (qué límites respetar) y el formato de salida (cómo presentar el resultado).',
      pedagogicalJustification:
        'Descomponer una instrucción en piezas verificables reduce respuestas genéricas y enseña a iterar con precisión sobre el componente que falló.',
    },
    {
      id: 'nx-ai-101-m5-a2',
      kind: 'application_case',
      title: 'De instrucción vaga a técnica few-shot con texto de referencia',
      objective:
        'Seleccionar la técnica de prompting más eficaz cuando se requiere mantener un estilo homogéneo y fidelidad documental.',
      difficulty: 'Aplicación',
      scenario:
        'Debes resumir 15 actas internas de reuniones comunitarias usando exactamente el mismo formato de tres rubros (Acuerdo, Responsable, Fecha límite) sin inventar datos que no figuren en cada acta.',
      question: '¿Qué combinación de técnicas de prompting resuelve mejor esta necesidad?',
      options: [
        {
          id: 'o1',
          text: 'Proporcionar el texto exacto de cada acta como referencia, incluir 2 ejemplos resueltos (few-shot) y exigir que marque «No especificado» si falta un dato.',
        },
        {
          id: 'o2',
          text: 'Escribir un prompt zero-shot de cinco palabras («Resume esta junta rápido») para dar mayor libertad creativa al modelo.',
        },
        {
          id: 'o3',
          text: 'Pedir al modelo que complete con fechas probables cualquier acuerdo que no tenga plazo en el acta original.',
        },
        {
          id: 'o4',
          text: 'Enviar únicamente el título de la reunión y solicitar que reconstruya los acuerdos habituales.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Combinar texto de referencia (grounding), ejemplos few-shot y una regla explícita ante datos faltantes estandariza el formato y reduce drásticamente las invenciones.',
      pedagogicalJustification:
        'En tareas documentales reales, la claridad del patrón y el anclaje en fuentes concretas pesan mucho más que prompts breves o abiertos.',
    },
  ],

  '06_MODULO_6': [
    {
      id: 'nx-ai-101-m6-a1',
      kind: 'fill_blanks',
      title: 'Riesgos técnicos y supervisión humana responsable',
      objective:
        'Consolidar el vocabulario preciso para identificar fallas técnicas y deberes éticos al usar IA generativa.',
      difficulty: 'Inicial',
      instructions:
        'Completa los enunciados con el concepto correcto del banco de palabras.',
      wordBank: [
        'alucinaciones',
        'privacidad',
        'supervisión humana',
        'sesgos',
        'latencia',
      ],
      sentences: [
        {
          id: 'f1',
          before: 'Cuando un modelo redacta una cita bibliográfica inexistente con tono seguro, ocurre un fenómeno conocido como',
          after: 'o confabulaciones.',
          correctAnswer: 'alucinaciones',
          acceptedAnswers: ['confabulaciones'],
        },
        {
          id: 'f2',
          before: 'Pegar expedientes médicos o datos bancarios de clientes en herramientas públicas compromete la',
          after: 'y protección de datos.',
          correctAnswer: 'privacidad',
        },
        {
          id: 'f3',
          before: 'Antes de publicar o tomar decisiones con salidas de IA, resulta indispensable aplicar verificación y',
          after: '.',
          correctAnswer: 'supervisión humana',
        },
      ],
      conceptExplanation:
        'Los modelos generativos pueden fabricar datos verosímiles (alucinaciones), exponer información confidencial si se carga sin cuidado y reproducir sesgos; por eso requieren siempre revisión humana.',
      pedagogicalJustification:
        'Reconocer estos riesgos técnicos y normativos protege tanto la calidad del trabajo académico como los derechos de las personas involucradas.',
    },
    {
      id: 'nx-ai-101-m6-a2',
      kind: 'order_sequence',
      title: 'Protocolo de verificación responsable antes de entregar un informe',
      objective:
        'Secuenciar un flujo ético y seguro para usar IA como apoyo en un documento profesional sin exponer datos sensibles.',
      difficulty: 'Aplicación',
      instructions:
        'Ordena los pasos del 1 al 4 para garantizar privacidad, rigor factual y autoría responsable.',
      steps: [
        {
          id: 's1',
          text: 'Anonimizar o retirar nombres reales, teléfonos y datos confidenciales antes de escribir el prompt.',
        },
        {
          id: 's2',
          text: 'Generar un primer borrador estructural con instrucciones claras y delimitadas.',
        },
        {
          id: 's3',
          text: 'Contrastar cada cifra, norma y referencia bibliográfica en fuentes primarias confiables.',
        },
        {
          id: 's4',
          text: 'Editar el texto con criterio propio y declarar transparentemente el uso de apoyo asistido cuando corresponda.',
        },
      ],
      conceptExplanation:
        'El uso profesional de IA combina prevención de fugas de datos al inicio, contraste documental independiente y responsabilidad editorial humana al cierre.',
      pedagogicalJustification:
        'Interiorizar este orden transforma la ética de la IA de un principio abstracto en un hábito operativo verificable en cada entrega.',
    },
  ],
};

export const NX_DS_101_ACTIVITIES: CourseLearningActivitiesMap = {
  '01_MODULO_1': [
    {
      id: 'nx-ds-101-m1-a1',
      kind: 'classify_concepts',
      title: 'Arte expresivo, decoración y diseño gráfico funcional',
      objective:
        'Distinguir proyectos de diseño gráfico orientados a resolver un problema comunicativo frente a la expresión artística libre o el adorno superficial.',
      difficulty: 'Inicial',
      instructions:
        'Clasifica cada caso según su intención principal: comunicación funcional (diseño gráfico) o expresión/ornamento sin objetivo comunicativo medible.',
      categories: [
        { id: 'dg', label: 'Diseño gráfico funcional' },
        { id: 'art', label: 'Arte libre o decoración' },
      ],
      items: [
        {
          id: 'i1',
          text: 'Un sistema de señalética para que pacientes encuentren urgencias y laboratorio en menos de 20 segundos.',
          correctCategoryId: 'dg',
        },
        {
          id: 'i2',
          text: 'Una pintura abstracta creada para explorar emociones personales en una galería sin encargo comunicativo.',
          correctCategoryId: 'art',
        },
        {
          id: 'i3',
          text: 'Un empaque de medicamento que jerarquiza dosis, advertencias y principio activo para evitar errores.',
          correctCategoryId: 'dg',
        },
        {
          id: 'i4',
          text: 'Añadir bordes dorados y destellos a un cartel solo para llenar el espacio vacío sin mejorar la lectura.',
          correctCategoryId: 'art',
        },
      ],
      conceptExplanation:
        'El diseño gráfico existe para resolver una necesidad comunicativa específica dirigida a una audiencia concreta; su eficacia se evalúa por comprensión y utilidad, no solo por gusto subjetivo.',
      pedagogicalJustification:
        'Separar intención comunicativa de ornamento ayuda al principiante a justificar cada decisión visual con argumentos objetivos.',
    },
    {
      id: 'nx-ds-101-m1-a2',
      kind: 'match_columns',
      title: 'Elementos básicos del lenguaje visual',
      objective:
        'Relacionar los elementos visuales primarios con la función comunicativa que cumplen en una composición.',
      difficulty: 'Intermedia',
      instructions:
        'Une cada elemento visual de la columna izquierda con su función compositiva en la derecha.',
      leftHeader: 'Elemento básico',
      rightHeader: 'Función comunicativa',
      pairs: [
        {
          id: 'p1',
          left: 'Punto',
          right: 'Actúa como ancla focal mínima capaz de atraer la mirada hacia un detalle preciso.',
        },
        {
          id: 'p2',
          left: 'Línea',
          right: 'Dirige el recorrido ocular, divide secciones y transmite dirección o dinamismo.',
        },
        {
          id: 'p3',
          left: 'Textura',
          right: 'Aporta sensación táctil visual (orgánica o digital) que refuerza el carácter de la pieza.',
        },
        {
          id: 'p4',
          left: 'Espacio',
          right: 'Otorga respiro, separa jerarquías y evita que los elementos compitan entre sí.',
        },
      ],
      conceptExplanation:
        'Incluso las composiciones más complejas se construyen combinando conscientemente punto, línea, forma, textura y espacio vacío.',
      pedagogicalJustification:
        'Comprender el papel funcional de cada elemento permite diagnosticar piezas saturadas y simplificar diseños sin perder fuerza expresiva.',
    },
  ],

  '02_MODULO_2': [
    {
      id: 'nx-ds-101-m2-a1',
      kind: 'match_columns',
      title: 'Los cuatro principios de composición (CRAP)',
      objective:
        'Vincular cada principio compositivo (Contraste, Repetición, Alineación y Proximidad) con el problema visual que corrige.',
      difficulty: 'Inicial',
      instructions:
        'Empareja cada principio de composición con la mejora concreta que produce en una pieza gráfica.',
      leftHeader: 'Principio CRAP',
      rightHeader: 'Problema visual que resuelve',
      pairs: [
        {
          id: 'p1',
          left: 'Contraste',
          right: 'Elimina la monotonía diferenciando claramente títulos, subtítulos y llamadas a la acción.',
        },
        {
          id: 'p2',
          left: 'Proximidad',
          right: 'Agrupa datos relacionados entre sí para que el ojo perciba bloques lógicos y no elementos sueltos.',
        },
        {
          id: 'p3',
          left: 'Alineación',
          right: 'Crea ejes invisibles ordenados que conectan textos e imágenes con sensación profesional.',
        },
        {
          id: 'p4',
          left: 'Repetición',
          right: 'Mantiene coherencia visual repitiendo estilos de iconos, colores y estilos tipográficos.',
        },
      ],
      conceptExplanation:
        'Los cuatro principios compositivos trabajan juntos: proximidad organiza grupos, alineación crea orden, repetición unifica y contraste establece jerarquía.',
      pedagogicalJustification:
        'Convertir cada principio en un criterio correctivo permite auditar cualquier volante, presentación o tarjeta en cuestión de minutos.',
    },
    {
      id: 'nx-ds-101-m2-a2',
      kind: 'application_case',
      title: 'Rescate compositivo de un cartel cultural saturado',
      objective:
        'Aplicar espacio negativo, proximidad y jerarquía visual para corregir una pieza con problemas de lectura.',
      difficulty: 'Aplicación',
      scenario:
        'Recibes un volante para un ciclo de cine donde el título, la fecha, la dirección, el precio y la sinopsis tienen el mismo tamaño de letra, todo está centrado de forma irregular y no quedan márgenes en los bordes.',
      question: '¿Qué intervención produce la mejora estructural más efectiva?',
      options: [
        {
          id: 'o1',
          text: 'Establecer tres niveles claros de jerarquía tipográfica, agrupar fecha-hora-sede por proximidad, alinear a un eje consistente y abrir márgenes generosos.',
        },
        {
          id: 'o2',
          text: 'Usar seis tipografías decorativas distintas y un color diferente por línea para que todo llame la atención por igual.',
        },
        {
          id: 'o3',
          text: 'Agrandar todos los textos hasta tocar los bordes para aprovechar el 100 % del papel.',
        },
        {
          id: 'o4',
          text: 'Insertar cajas con sombra alrededor de cada palabra suelta para separarlas visualmente.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Cuando todos los elementos tienen el mismo peso visual, ninguno destaca; la jerarquía, la proximidad y el espacio negativo guían al lector en segundos.',
      pedagogicalJustification:
        'Practicar el rescate de piezas defectuosas consolida el paso de la teoría de Gestalt y CRAP hacia decisiones concretas de maquetación.',
    },
  ],

  '03_MODULO_3': [
    {
      id: 'nx-ds-101-m3-a1',
      kind: 'fill_blanks',
      title: 'Microtipografía, legibilidad y lecturabilidad',
      objective:
        'Diferenciar los ajustes tipográficos esenciales que determinan la comodidad de lectura en textos impresos y digitales.',
      difficulty: 'Inicial',
      instructions:
        'Completa cada afirmación usando el término técnico correcto del banco de palabras.',
      wordBank: [
        'interlineado',
        'kerning',
        'legibilidad',
        'lecturabilidad',
        'saturación',
      ],
      sentences: [
        {
          id: 'f1',
          before: 'La',
          after: 'evalúa qué tan fácilmente el ojo distingue un carácter individual de otro (por ejemplo, I, l y 1).',
          correctAnswer: 'legibilidad',
        },
        {
          id: 'f2',
          before: 'El espacio vertical entre líneas consecutivas de un párrafo se conoce como',
          after: '.',
          correctAnswer: 'interlineado',
        },
        {
          id: 'f3',
          before: 'El ajuste óptico puntual del espacio entre un par específico de letras (como A y V) se llama',
          after: '.',
          correctAnswer: 'kerning',
        },
      ],
      conceptExplanation:
        'La legibilidad depende del diseño de cada glifo, mientras que la lecturabilidad y la microtipografía (interlineado, medida de línea y kerning) determinan qué tan cómodo resulta leer bloques completos.',
      pedagogicalJustification:
        'Precisiones pequeñas en el interlineado y el espaciado distinguen inmediatamente una maquetación amateur de un diseño editorial limpio.',
    },
    {
      id: 'nx-ds-101-m3-a2',
      kind: 'identify_error',
      title: 'Diagnóstico de emparejamiento tipográfico',
      objective:
        'Identificar malas prácticas frecuentes al combinar familias tipográficas en un proyecto profesional.',
      difficulty: 'Intermedia',
      contextLabel: 'Propuesta tipográfica para un boletín de salud',
      statement:
        '«Para que el boletín luzca dinámico, combinaremos dos fuentes palo seco casi idénticas para títulos y subtítulos, y redactaremos todos los párrafos informativos en una fuente caligráfica manuscrita en mayúsculas sostenidas».',
      options: [
        {
          id: 'o1',
          text: 'Presenta doble error: combinar dos fuentes demasiado parecidas genera ruido sin contraste y usar una fuente manuscrita en mayúsculas destruye la lecturabilidad de párrafos largos.',
        },
        {
          id: 'o2',
          text: 'El único problema es usar mayúsculas en títulos; las fuentes manuscritas siempre son ideales para párrafos técnicos extensos.',
        },
        {
          id: 'o3',
          text: 'El error está en usar menos de cinco fuentes distintas en el mismo boletín informativo.',
        },
        {
          id: 'o4',
          text: 'No hay ningún error, porque la similitud casi exacta entre dos familias distintas siempre refuerza la jerarquía.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Un buen emparejamiento busca contraste intencional entre dos familias complementarias (o distintas variantes de una superfamilia) y reserva fuentes limpias en altas y bajas para el cuerpo de texto.',
      pedagogicalJustification:
        'Detectar conflictos de similitud y baja lecturabilidad evita errores costosos en informes, interfaces y materiales impresos.',
    },
  ],

  '04_MODULO_4': [
    {
      id: 'nx-ds-101-m4-a1',
      kind: 'match_columns',
      title: 'Propiedades del color y armonías cromáticas',
      objective:
        'Asociar las dimensiones técnicas del color y los esquemas armónicos con su efecto visual.',
      difficulty: 'Inicial',
      instructions:
        'Relaciona cada concepto cromático con la descripción técnica que le corresponde.',
      leftHeader: 'Concepto cromático',
      rightHeader: 'Significado y efecto',
      pairs: [
        {
          id: 'p1',
          left: 'Tono o matiz (Hue)',
          right: 'Identidad base del color dentro del círculo cromático (azul, rojo, verde, amarillo).',
        },
        {
          id: 'p2',
          left: 'Saturación',
          right: 'Grado de pureza o intensidad cromática frente a un gris neutro.',
        },
        {
          id: 'p3',
          left: 'Luminosidad (Valor)',
          right: 'Nivel de claridad u oscuridad de un color, clave para asegurar contraste legible.',
        },
        {
          id: 'p4',
          left: 'Esquema análogo',
          right: 'Combinación de tonos vecinos en el círculo cromático que transmite armonía serena.',
        },
      ],
      conceptExplanation:
        'Controlar tono, saturación y luminosidad por separado permite construir paletas equilibradas y garantizar contraste accesible sin depender únicamente de colores puros.',
      pedagogicalJustification:
        'Muchos problemas de contraste no se resuelven cambiando el matiz, sino ajustando la luminosidad y dosificando la saturación.',
    },
    {
      id: 'nx-ds-101-m4-a2',
      kind: 'application_case',
      title: 'Contraste accesible WCAG 2.2 en un aviso digital',
      objective:
        'Aplicar los criterios de contraste accesible W3C WCAG 2.2 para garantizar inclusión visual.',
      difficulty: 'Aplicación',
      scenario:
        'Diseñas una campaña preventiva para una clínica comunitaria. El borrador actual coloca texto normal gris claro (#9CA3AF) sobre fondo blanco (#FFFFFF) y señala los errores de un formulario únicamente cambiando el borde a rojo sin icono ni mensaje.',
      question: '¿Qué ajuste corrige ambos problemas conforme a WCAG 2.2 nivel AA?',
      options: [
        {
          id: 'o1',
          text: 'Oscurecer el texto hasta superar una relación de contraste mínima de 4.5:1 y añadir texto explícito más un icono al estado de error.',
        },
        {
          id: 'o2',
          text: 'Mantener el gris claro para conservar un estilo minimalista y aumentar ligeramente el tamaño del borde rojo.',
        },
        {
          id: 'o3',
          text: 'Cambiar el fondo blanco a amarillo brillante y dejar el texto gris claro para crear más luminosidad.',
        },
        {
          id: 'o4',
          text: 'Reemplazar el color rojo por verde pastel sin agregar etiquetas textuales.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'WCAG 2.2 nivel AA exige al menos 4.5:1 de contraste para texto normal y prohíbe usar el color como único medio para transmitir información crítica o estados de error.',
      pedagogicalJustification:
        'Integrar accesibilidad desde el diseño cromático beneficia a personas con baja visión o daltonismo y mejora la legibilidad en pantallas bajo luz solar.',
    },
  ],

  '05_MODULO_5': [
    {
      id: 'nx-ds-101-m5-a1',
      kind: 'classify_concepts',
      title: 'Mapa de bits (ráster) frente a gráficos vectoriales y formatos',
      objective:
        'Elegir el modelo gráfico, perfil de color y formato de archivo correcto según el destino impreso o digital.',
      difficulty: 'Inicial',
      instructions:
        'Clasifica cada caso según requiera flujo digital/pantalla (RGB, 72–150 PPI, PNG/JPG/SVG) o flujo de impresión profesional (CMYK, 300 DPI, PDF/vector).',
      categories: [
        { id: 'dig', label: 'Entorno digital / pantalla (RGB)' },
        { id: 'imp', label: 'Impresión profesional (CMYK / 300 DPI)' },
      ],
      items: [
        {
          id: 'i1',
          text: 'Un ícono de logotipo que debe escalar con nitidez perfecta en una app móvil y un sitio web (SVG).',
          correctCategoryId: 'dig',
        },
        {
          id: 'i2',
          text: 'Un folleto tríptico en offset que se enviará a imprenta con sangrado y marcas de corte (PDF/X en CMYK).',
          correctCategoryId: 'imp',
        },
        {
          id: 'i3',
          text: 'Una fotografía de producto optimizada para cargar rápido en una tienda en línea (JPG/WebP en sRGB).',
          correctCategoryId: 'dig',
        },
        {
          id: 'i4',
          text: 'Un cartel fotográfico tamaño tabloide preparado a 300 DPI para evitar pixelación al imprimirse.',
          correctCategoryId: 'imp',
        },
      ],
      conceptExplanation:
        'Las pantallas emiten luz (modelo RGB) y priorizan peso ligero o vectores SVG; las imprentas aplican tintas (modelo CMYK) y exigen alta resolución (300 DPI) o trazos vectoriales en PDF.',
      pedagogicalJustification:
        'Dominar la salida técnica evita los dos fallos más comunes al entregar proyectos: imágenes pixeladas al imprimir y colores apagados por conversiones tardías.',
    },
    {
      id: 'nx-ds-101-m5-a2',
      kind: 'identify_error',
      title: 'Relación texto-imagen y legibilidad sobre fotografía',
      objective:
        'Detectar errores técnicos al superponer titulares sobre fotografías con alto detalle.',
      difficulty: 'Intermedia',
      contextLabel: 'Pieza promocional de turismo local',
      statement:
        '«Colocamos un titular blanco delgado directamente sobre una fotografía de un mercado lleno de lonas blancas, frutas brillantes y sombras fuertes, porque añadir un velo oscuro o buscar espacio negativo arruinaría la naturalidad de la foto».',
      options: [
        {
          id: 'o1',
          text: 'El error es sacrificar la lectura del mensaje: sobre zonas con alto contraste y textura, el texto necesita un velo/gradiente sutil, una caja limpia o ubicarse en un área con espacio negativo estable.',
        },
        {
          id: 'o2',
          text: 'El error es usar fotografías en color; el texto solo puede convivir con ilustraciones en blanco y negro.',
        },
        {
          id: 'o3',
          text: 'El error es usar letras blancas; el texto amarillo neón sin fondo siempre se lee bien sobre cualquier fotografía.',
        },
        {
          id: 'o4',
          text: 'No hay error alguno porque la fotografía siempre tiene prioridad absoluta sobre la legibilidad del titular.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Integrar texto e imagen exige gestionar el contraste local mediante encuadres con aire (espacio negativo), degradados sutiles de oscurecimiento o bandas sólidas bien proporcionadas.',
      pedagogicalJustification:
        'Una pieza promocional cuyo titular no se lee en un segundo falla en su objetivo comunicativo aunque la fotografía original sea excelente.',
    },
  ],

  '06_MODULO_6': [
    {
      id: 'nx-ds-101-m6-a1',
      kind: 'order_sequence',
      title: 'Armado de un sistema básico de identidad visual',
      objective:
        'Ordenar las fases de construcción y control de calidad de una identidad visual coherente para múltiples canales.',
      difficulty: 'Inicial',
      instructions:
        'Ordena los pasos del 1 al 4 para estructurar una identidad visual consistente desde el diagnóstico hasta la entrega.',
      steps: [
        {
          id: 's1',
          text: 'Definir el propósito de la marca, su audiencia y la personalidad comunicativa que debe proyectar.',
        },
        {
          id: 's2',
          text: 'Establecer el sistema base: logotipo con variantes, paleta cromática (RGB/HEX y CMYK) y jerarquía tipográfica.',
        },
        {
          id: 's3',
          text: 'Aplicar las reglas en plantillas coherentes para distintos canales (redes, papelería, portada digital).',
        },
        {
          id: 's4',
          text: 'Ejecutar una lista de control de calidad visual (contraste, márgenes, exportación y consistencia) y documentar una miniguía.',
        },
      ],
      conceptExplanation:
        'Una identidad visual no es un logotipo aislado, sino un sistema coordinado de reglas reproducibles que mantiene reconocible a la marca en cualquier formato.',
      pedagogicalJustification:
        'Seguir una secuencia ordenada evita rediseñar desde cero cada publicación y permite transferir el sistema a distintas herramientas sin perder coherencia.',
    },
    {
      id: 'nx-ds-101-m6-a2',
      kind: 'fill_blanks',
      title: 'Control de calidad en un manual mínimo de identidad',
      objective:
        'Afianzar los elementos indispensables que garantizan la replicabilidad de una marca en distintos soportes.',
      difficulty: 'Intermedia',
      instructions:
        'Completa las frases con el componente técnico que asegura coherencia en una identidad visual.',
      wordBank: [
        'área de respeto',
        'paleta cromática',
        'sistema de identidad',
        'versión monocromática',
        'filtro artístico',
      ],
      sentences: [
        {
          id: 'f1',
          before: 'Un logotipo acompañado de tipografía, colores, retículas y estilo fotográfico conforma un',
          after: '.',
          correctAnswer: 'sistema de identidad',
        },
        {
          id: 'f2',
          before: 'El espacio libre mínimo alrededor del logotipo que impide que otros elementos lo invadan se denomina',
          after: '.',
          correctAnswer: 'área de respeto',
        },
        {
          id: 'f3',
          before: 'Para sellos, bordados o impresiones a una sola tinta, el manual debe incluir siempre una',
          after: 'del logotipo.',
          correctAnswer: 'versión monocromática',
        },
      ],
      conceptExplanation:
        'El área de respeto y las variantes cromáticas (incluyendo versión a una tinta) protegen la legibilidad del logotipo en contextos reales imprevistos.',
      pedagogicalJustification:
        'Prever restricciones técnicas reales eleva un ejercicio gráfico escolar a un entregable listo para imprenta y medios digitales.',
    },
  ],
};

export const NX_MP_101_ACTIVITIES: CourseLearningActivitiesMap = {
  '01_MODULO_1': [
    {
      id: 'nx-mp-101-m1-a1',
      kind: 'order_sequence',
      title: 'Unidades del lenguaje audiovisual de menor a mayor',
      objective:
        'Comprender la jerarquía estructural del lenguaje audiovisual desde la unidad mínima de grabación hasta la unidad narrativa completa.',
      difficulty: 'Inicial',
      instructions:
        'Ordena las unidades del lenguaje audiovisual desde la más pequeña (1) hasta la unidad narrativa más amplia (4).',
      steps: [
        {
          id: 's1',
          text: 'Fotograma: imagen fija individual dentro de una grabación en movimiento.',
        },
        {
          id: 's2',
          text: 'Plano: fragmento continuo grabado entre el inicio y el corte de cámara.',
        },
        {
          id: 's3',
          text: 'Escena: conjunto de planos unidos por una misma unidad de tiempo y espacio.',
        },
        {
          id: 's4',
          text: 'Secuencia: bloque narrativo con principio, desarrollo y cierre que puede abarcar varias escenas.',
        },
      ],
      conceptExplanation:
        'El lenguaje audiovisual construye sentido combinando planos dentro de escenas y escenas dentro de secuencias con continuidad y ritmo.',
      pedagogicalJustification:
        'Distinguir estas cuatro escalas evita confundir un simple corte de cámara con un cambio de escena al planificar y editar un video.',
    },
    {
      id: 'nx-mp-101-m1-a2',
      kind: 'identify_error',
      title: 'Continuidad audiovisual y construcción de sentido',
      objective:
        'Reconocer fallas de continuidad (raccord) que rompen la inmersión del espectador.',
      difficulty: 'Intermedia',
      contextLabel: 'Revisión de una cápsula educativa',
      statement:
        '«En el primer plano la presentadora sostiene un cuaderno azul en la mano derecha mirando hacia la derecha; en el plano siguiente, del mismo segundo, aparece sin cuaderno mirando bruscamente hacia la izquierda, pero el editor dice que la continuidad no importa si la imagen está en 4K».',
      options: [
        {
          id: 'o1',
          text: 'La resolución 4K no compensa un salto de continuidad (raccord de utilería y dirección de mirada), que distrae y confunde al espectador.',
        },
        {
          id: 'o2',
          text: 'El error está en grabar en 4K; si el video estuviera en 720p nadie notaría la desaparición del cuaderno.',
        },
        {
          id: 'o3',
          text: 'No existe fallo alguno porque en narrativa audiovisual los objetos pueden aparecer y desaparecer entre planos contiguos.',
        },
        {
          id: 'o4',
          text: 'El problema es únicamente el color azul del cuaderno y no la dirección de la mirada.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'La continuidad (raccord) de utilería, luz, vestuario y mirada sostiene la ilusión de tiempo y espacio coherentes entre cortes.',
      pedagogicalJustification:
        'Comprender que el sentido audiovisual depende más de la coherencia narrativa que de la resolución técnica guía mejores decisiones en rodaje.',
    },
  ],

  '02_MODULO_2': [
    {
      id: 'nx-mp-101-m2-a1',
      kind: 'match_columns',
      title: 'Documentos clave de la preproducción audiovisual',
      objective:
        'Asociar cada documento de planificación con su propósito específico antes de encender la cámara.',
      difficulty: 'Inicial',
      instructions:
        'Relaciona cada documento de preproducción con la función práctica que desempeña.',
      leftHeader: 'Documento',
      rightHeader: 'Función principal',
      pairs: [
        {
          id: 'p1',
          left: 'Guion de dos columnas',
          right: 'Sincroniza en paralelo lo que se ve en pantalla (video) con lo que se escucha (voz, música y efectos).',
        },
        {
          id: 'p2',
          left: 'Escaleta',
          right: 'Ordena bloque por bloque la estructura general del video y la duración aproximada de cada segmento.',
        },
        {
          id: 'p3',
          left: 'Lista de planos (shot list)',
          right: 'Detalla cada encuadre necesario durante la grabación para no olvidar tomas clave en locación.',
        },
        {
          id: 'p4',
          left: 'Plan de rodaje',
          right: 'Organiza horarios, locaciones, equipo técnico y orden logístico de grabación para ahorrar tiempo.',
        },
      ],
      conceptExplanation:
        'Preproducir correctamente transforma una idea abstracta en una guía concreta de qué decir, qué grabar y en qué orden logístico hacerlo.',
      pedagogicalJustification:
        'Cada documento resuelve un tipo de improvisación distinto; usar el formato adecuado evita jornadas caóticas y faltantes en edición.',
    },
    {
      id: 'nx-mp-101-m2-a2',
      kind: 'application_case',
      title: 'Planificación logística de un video instructivo en dos locaciones',
      objective:
        'Aplicar el criterio de agrupación por locación al diseñar un plan de rodaje eficiente.',
      difficulty: 'Aplicación',
      scenario:
        'Grabas un video de 3 minutos con escenas en un taller (escenas 1, 3 y 5) y en un escritorio exterior (escenas 2 y 4). Dispones solo de 2 horas de luz natural estable y una sola persona de apoyo.',
      question: '¿Cómo conviene organizar el plan de rodaje?',
      options: [
        {
          id: 'o1',
          text: 'Agrupar las tomas por locación y condición de luz (grabar primero todas las escenas exteriores aprovechando la luz estable y luego todas las del taller), aunque no siga el orden narrativo final.',
        },
        {
          id: 'o2',
          text: 'Grabar estrictamente en orden 1-2-3-4-5 trasladando luces, trípode y micrófono cuatro veces entre ambos lugares.',
        },
        {
          id: 'o3',
          text: 'Prescindir del guion y de la lista de planos para improvisar directamente en el taller.',
        },
        {
          id: 'o4',
          text: 'Dejar las escenas exteriores para la última media hora cuando el sol cambie drásticamente de ángulo.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'El plan de rodaje agrupa escenas por locación, iluminación y recursos técnicos; el orden narrativo definitivo se reconstruye después en el montaje.',
      pedagogicalJustification:
        'Optimizar traslados y luz natural es una de las habilidades más rentables en producciones pequeñas con recursos limitados.',
    },
  ],

  '03_MODULO_3': [
    {
      id: 'nx-mp-101-m3-a1',
      kind: 'match_columns',
      title: 'Escala de planos y carga expresiva',
      objective:
        'Vincular los tipos fundamentales de plano con la función narrativa que cumplen en pantalla.',
      difficulty: 'Inicial',
      instructions:
        'Empareja cada plano con su propósito comunicativo principal.',
      leftHeader: 'Tipo de plano',
      rightHeader: 'Propósito narrativo',
      pairs: [
        {
          id: 'p1',
          left: 'Plano general',
          right: 'Ubica al espectador en el entorno, el espacio físico y la escala del lugar.',
        },
        {
          id: 'p2',
          left: 'Plano medio',
          right: 'Equilibra la expresión facial con el lenguaje corporal de manos y torso en entrevistas o explicaciones.',
        },
        {
          id: 'p3',
          left: 'Primer plano',
          right: 'Concentra la atención en la emoción del rostro y crea cercanía psicológica.',
        },
        {
          id: 'p4',
          left: 'Plano detalle',
          right: 'Resalta un objeto, gesto o mecanismo específico indispensable para entender la acción.',
        },
      ],
      conceptExplanation:
        'Cambiar el tamaño del plano no es un capricho estético: regula la distancia emocional e informativa entre el espectador y el sujeto.',
      pedagogicalJustification:
        'Elegir conscientemente cada plano aporta variedad visual y evita videos monótonos grabados en un único encuadre fijo.',
    },
    {
      id: 'nx-mp-101-m3-a2',
      kind: 'fill_blanks',
      title: 'Reglas esenciales de composición y cámara',
      objective:
        'Aplicar con precisión los conceptos de encuadre, aire y ángulos de cámara.',
      difficulty: 'Intermedia',
      instructions:
        'Completa las frases eligiendo el concepto audiovisual correcto.',
      wordBank: [
        'regla de tercios',
        'aire de mirada',
        'contrapicado',
        'picado',
        'bitrate',
      ],
      sentences: [
        {
          id: 'f1',
          before: 'Dividir el encuadre en nueve secciones iguales para ubicar los puntos de interés sobre sus intersecciones corresponde a la',
          after: '.',
          correctAnswer: 'regla de tercios',
        },
        {
          id: 'f2',
          before: 'El espacio libre que se deja hacia el lado al que dirige la vista un entrevistado se llama',
          after: '.',
          correctAnswer: 'aire de mirada',
        },
        {
          id: 'f3',
          before: 'Un ángulo de cámara colocado por debajo de la línea de los ojos, apuntando hacia arriba para dar presencia o imponencia, es un',
          after: '.',
          correctAnswer: 'contrapicado',
        },
      ],
      conceptExplanation:
        'La composición equilibrada (tercios y aire de mirada) y la altura de cámara (normal, picado, contrapicado) comunican jerarquía y comodidad visual sin necesidad de palabras.',
      pedagogicalJustification:
        'Corregir encuadres desde la cámara evita recortes forzados y pérdida de nitidez durante la edición.',
    },
  ],

  '04_MODULO_4': [
    {
      id: 'nx-mp-101-m4-a1',
      kind: 'classify_concepts',
      title: 'Iluminación de tres puntos y captura de sonido limpio',
      objective:
        'Distinguir las funciones de las fuentes de iluminación básica y las buenas prácticas para registrar audio claro.',
      difficulty: 'Inicial',
      instructions:
        'Clasifica cada acción según corresponda a mejorar la iluminación o a proteger la calidad del sonido en grabación.',
      categories: [
        { id: 'luz', label: 'Control de iluminación' },
        { id: 'aud', label: 'Captura de sonido limpio' },
      ],
      items: [
        {
          id: 'i1',
          text: 'Ubicar al hablante a 45° frente a una ventana con cortina traslúcida para suavizar sombras.',
          correctCategoryId: 'luz',
        },
        {
          id: 'i2',
          text: 'Acercar un micrófono solapa al pecho y apagar ventiladores o aires acondicionados durante la toma.',
          correctCategoryId: 'aud',
        },
        {
          id: 'i3',
          text: 'Añadir una luz trasera suave (contraluz) para separar los hombros del fondo oscuro.',
          correctCategoryId: 'luz',
        },
        {
          id: 'i4',
          text: 'Grabar en una habitación con cortinas o alfombra para reducir el eco (reverberación) y vigilar que el nivel no sature.',
          correctCategoryId: 'aud',
        },
      ],
      conceptExplanation:
        'Una luz principal suave con separación de fondo aporta volumen, mientras que acercar el micrófono y controlar el ruido ambiental asegura un sonido comprensible.',
      pedagogicalJustification:
        'En video digital, los espectadores toleran una cámara modesta mucho mejor que un audio con eco, ruido constante o saturación.',
    },
    {
      id: 'nx-mp-101-m4-a2',
      kind: 'application_case',
      title: 'Grabación técnica con teléfono inteligente en interiores',
      objective:
        'Seleccionar ajustes de grabación estables que eviten saltos de exposición, enfoque errático y vibración.',
      difficulty: 'Aplicación',
      scenario:
        'Vas a grabar una explicación de 5 minutos con tu teléfono sobre un escritorio cerca de una ventana por donde pasan nubes intermitentes. Al probar, notas que el brillo cambia solo cada vez que mueves las manos y la imagen tiembla.',
      question: '¿Qué combinación técnica corrige ambos problemas antes de grabar la toma definitiva?',
      options: [
        {
          id: 'o1',
          text: 'Colocar el teléfono en un trípode o soporte firme, bloquear enfoque y exposición (AE/AF Lock) y mantener orientación y tasa de cuadros (24 o 30 fps) constantes.',
        },
        {
          id: 'o2',
          text: 'Activar el zoom digital al máximo sosteniendo el teléfono con una mano para llenar el encuadre.',
        },
        {
          id: 'o3',
          text: 'Grabar de espaldas a la ventana abierta sin bloquear exposición para que el sensor oscurezca el rostro.',
        },
        {
          id: 'o4',
          text: 'Cambiar de vertical a horizontal a mitad de la explicación para ofrecer dos encuadres.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Fijar la cámara en soporte estable y bloquear exposición/enfoque (AE/AF Lock) impide bombeos de brillo y garantiza una imagen estable durante toda la toma.',
      pedagogicalJustification:
        'El salto de calidad con un teléfono no proviene de filtros posteriores, sino de controlar estabilidad, luz frontal/lateral y exposición bloqueada en el rodaje.',
    },
  ],

  '05_MODULO_5': [
    {
      id: 'nx-mp-101-m5-a1',
      kind: 'order_sequence',
      title: 'Flujo transferible en un editor no lineal (NLE)',
      objective:
        'Secuenciar correctamente las etapas de organización y montaje para editar sin perder archivos ni retrabajar.',
      difficulty: 'Inicial',
      instructions:
        'Ordena del 1 al 4 las etapas de un flujo de edición ordenado en cualquier editor no lineal.',
      steps: [
        {
          id: 's1',
          text: 'Respaldar el material bruto y organizar carpetas con nomenclatura clara (video, audio, gráficos, proyectos).',
        },
        {
          id: 's2',
          text: 'Realizar el montaje base o corte grueso (A-roll) eliminando silencios largos, errores y repeticiones.',
        },
        {
          id: 's3',
          text: 'Incorporar tomas de apoyo (B-roll), ajustar el ritmo de cortes y nivelar diálogos con música.',
        },
        {
          id: 's4',
          text: 'Aplicar corrección básica de color, títulos/subtítulos y revisar el video completo antes de exportar.',
        },
      ],
      conceptExplanation:
        'La edición no lineal conserva intactos los archivos originales y avanza de la estructura narrativa general hacia los detalles finos de imagen y sonido.',
      pedagogicalJustification:
        'Aplicar color o música antes de cerrar la estructura narrativa desperdicia horas cuando se recortan o reordenan escenas.',
    },
    {
      id: 'nx-mp-101-m5-a2',
      kind: 'identify_error',
      title: 'Gestión de archivos y enlaces rotos en edición',
      objective:
        'Identificar la causa habitual de los avisos de «archivo sin conexión» (Media Offline) en editores de video.',
      difficulty: 'Intermedia',
      contextLabel: 'Incidente antes de exportar',
      statement:
        '«A mitad del proyecto, el estudiante movió y renombró los clips originales desde el escritorio hacia una memoria USB externa porque pensó que el editor no lineal ya había incrustado una copia completa de todos los videos dentro del archivo de proyecto».',
      options: [
        {
          id: 'o1',
          text: 'El error es creer que el archivo de proyecto guarda los videos dentro: un editor no lineal solo almacena referencias a la ruta original, por lo que mover o renombrar clips rompe los enlaces.',
        },
        {
          id: 'o2',
          text: 'El error es usar un editor no lineal; si se usaran carpetas con fecha, el editor borraría automáticamente el audio.',
        },
        {
          id: 'o3',
          text: 'No hay error conceptual porque los archivos de proyecto siempre pesan lo mismo que todos los clips grabados.',
        },
        {
          id: 'o4',
          text: 'El único problema es usar una memoria USB en lugar de comprimir los clips en formato GIF.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Los editores no lineales trabajan mediante punteros a los archivos fuente; mantener una carpeta raíz estable y respaldada desde el inicio previene proyectos rotos.',
      pedagogicalJustification:
        'La disciplina de nomenclatura y carpetas es transferible a cualquier programa (DaVinci Resolve, CapCut, Premiere o Kdenlive) y evita pérdidas críticas.',
    },
  ],

  '06_MODULO_6': [
    {
      id: 'nx-mp-101-m6-a1',
      kind: 'fill_blanks',
      title: 'Exportación, derechos musicales y accesibilidad',
      objective:
        'Consolidar parámetros técnicos de exportación y criterios legales y de accesibilidad al publicar videos.',
      difficulty: 'Inicial',
      instructions:
        'Completa las oraciones con el término técnico o legal correcto.',
      wordBank: [
        'H.264',
        'subtítulos',
        'licencia',
        'MP4',
        'CMYK',
      ],
      sentences: [
        {
          id: 'f1',
          before: 'Para lograr máxima compatibilidad en web y redes sociales, suele exportarse un contenedor',
          after: 'codificado con el códec de video H.264.',
          correctAnswer: 'MP4',
        },
        {
          id: 'f2',
          before: 'Antes de incluir música de terceros en un video público, es obligatorio verificar su',
          after: 'de uso o emplear bibliotecas libres de derechos autorizadas.',
          correctAnswer: 'licencia',
        },
        {
          id: 'f3',
          before: 'Incluir',
          after: 'precisos y legibles mejora la accesibilidad para personas con discapacidad auditiva y para quienes ven videos sin sonido.',
          correctAnswer: 'subtítulos',
        },
      ],
      conceptExplanation:
        'Publicar profesionalmente implica elegir contenedores/códecs compatibles (MP4 + H.264), respetar derechos de autor en música y añadir subtítulos claros.',
      pedagogicalJustification:
        'Un video bien grabado y editado puede fracasar al distribuirse si sufre bloqueos por derechos musicales o resulta incomprensible sin audio.',
    },
    {
      id: 'nx-mp-101-m6-a2',
      kind: 'application_case',
      title: 'Adaptación de un video horizontal para consumo móvil vertical',
      objective:
        'Aplicar criterios de reencuadre y zonas seguras al adaptar un mismo material a distintas plataformas digitales.',
      difficulty: 'Aplicación',
      scenario:
        'Tu video principal se exportó en 16:9 (1920×1080) para YouTube y ahora deseas publicar un fragmento de 45 segundos en formato vertical 9:16 (1080×1920) con subtítulos en pantalla.',
      question: '¿Cuál es el procedimiento técnico adecuado para adaptarlo sin perder legibilidad?',
      options: [
        {
          id: 'o1',
          text: 'Crear una secuencia vertical 9:16, reencuadrar manualmente al sujeto en cada corte y ubicar los subtítulos dentro de la zona segura central evitando los bordes donde van los botones de la plataforma.',
        },
        {
          id: 'o2',
          text: 'Estirar verticalmente el archivo 16:9 hasta llenar 1080×1920 aunque el rostro del presentador quede deformado.',
        },
        {
          id: 'o3',
          text: 'Colocar los subtítulos en el extremo inferior de la pantalla a 8 píxeles de altura para no tapar el fondo.',
        },
        {
          id: 'o4',
          text: 'Subir el archivo horizontal sin cambios confiando en que la plataforma recortará bien al hablante.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Cada plataforma posee proporciones y superposiciones de interfaz propias; reencuadrar conscientemente y respetar zonas seguras protege tanto el rostro como los textos.',
      pedagogicalJustification:
        'Adaptar con criterio multiplataforma multiplica el alcance de una producción sin sacrificar calidad visual ni accesibilidad.',
    },
  ],
};
