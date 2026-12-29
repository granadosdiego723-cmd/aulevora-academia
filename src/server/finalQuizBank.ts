import crypto from 'node:crypto';
import type { CollectionCourseCode, QuizOptionLetter } from './collectionQuizEngine.ts';
import { OFFICIAL_AU_CODES } from './collectionQuizEngine.ts';

export const FINAL_QUIZ_VERSION = 'v1.0-autogestivo';
export const FINAL_QUIZ_TOTAL_QUESTIONS = 10;
export const FINAL_QUIZ_MIN_PASSING_CORRECT = 7;
export const FINAL_QUIZ_MIN_PASSING_PERCENT = 70;

export interface FinalQuizOption {
  key: QuizOptionLetter;
  text: string;
}

export interface ServerFinalQuizQuestion {
  id: string;
  moduleRef: string;
  scenario: string;
  question: string;
  options: [FinalQuizOption, FinalQuizOption, FinalQuizOption, FinalQuizOption];
  correctKey: QuizOptionLetter;
  explanation: string;
}

export interface PublicFinalQuizQuestion {
  id: string;
  moduleRef: string;
  scenario: string;
  question: string;
  options: FinalQuizOption[];
}

export interface GradedFinalQuizItem {
  questionId: string;
  moduleRef: string;
  scenario: string;
  question: string;
  selectedKey: QuizOptionLetter;
  selectedText: string;
  correctKey: QuizOptionLetter;
  correctText: string;
  isCorrect: boolean;
  explanation: string;
}

export interface FinalQuizGradingResult {
  courseCode: CollectionCourseCode;
  officialCode: string;
  quizVersion: string;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  scorePercent: number;
  passingScorePercent: number;
  passingMinCorrect: number;
  passed: boolean;
  items: GradedFinalQuizItem[];
}

/**
 * Banco autoritativo de cuestionarios finales (exclusivo del servidor).
 * 8 programas × 10 preguntas aplicadas y basadas en el contenido real de cada programa.
 * NUNCA importar este módulo desde código del navegador.
 */
export const FINAL_QUIZ_BANK: Record<CollectionCourseCode, ServerFinalQuizQuestion[]> = {
  // =========================================================================
  // 1. AU-AI-101 — Introducción a la Inteligencia Artificial desde Cero
  // =========================================================================
  'NX-AI-101': [
    {
      id: 'ai101-q01',
      moduleRef: 'Módulo 1',
      scenario:
        'En una junta escolar, un colega afirma que un asistente de IA «piensa, siente empatía y entiende realmente a las personas» porque redactó un mensaje amable.',
      question:
        'Según el enfoque técnico y no antropomórfico del Módulo 1, ¿cuál es la explicación más precisa sobre ese comportamiento?',
      options: [
        {
          key: 'A',
          text: 'El sistema calcula respuestas probables a partir de patrones estadísticos aprendidos en datos, sin conciencia ni emociones propias.',
        },
        {
          key: 'B',
          text: 'El sistema desarrolla emociones básicas cada vez que procesa conversaciones extensas con usuarios reales.',
        },
        {
          key: 'C',
          text: 'Toda aplicación con reglas fijas programadas manualmente posee un nivel inicial de comprensión emocional.',
        },
        {
          key: 'D',
          text: 'La IA solo puede generar texto amable si un operador humano escribe cada respuesta en tiempo real.',
        },
      ],
      correctKey: 'A',
      explanation:
        'El lenguaje no antropomórfico evita atribuir conciencia o sentimientos a la IA: un modelo produce texto fluido modelando probabilidades de lenguaje, no porque sienta o comprenda como un ser humano.',
    },
    {
      id: 'ai101-q02',
      moduleRef: 'Módulo 1',
      scenario:
        'Una pequeña oficina utiliza una hoja de cálculo con una fórmula fija que envía un recordatorio automático cada lunes a las 9:00 cuando una factura supera 15 días de vencida.',
      question:
        '¿Por qué este flujo corresponde a automatización basada en reglas explícitas y no a aprendizaje automático?',
      options: [
        {
          key: 'A',
          text: 'Porque solo funciona en computadoras antiguas sin conexión a servicios en la nube.',
        },
        {
          key: 'B',
          text: 'Porque sigue condiciones deterministas definidas por una persona sin ajustar su criterio a partir de nuevos datos.',
        },
        {
          key: 'C',
          text: 'Porque utiliza demasiados ejemplos históricos para calcular una probabilidad de pago.',
        },
        {
          key: 'D',
          text: 'Porque únicamente las aplicaciones que generan imágenes pueden considerarse automatización.',
        },
      ],
      correctKey: 'B',
      explanation:
        'La programación tradicional y la automatización por reglas ejecutan instrucciones exactas («si pasa X, haz Y»), mientras que el aprendizaje automático infiere patrones a partir de datos de entrenamiento.',
    },
    {
      id: 'ai101-q03',
      moduleRef: 'Módulo 2',
      scenario:
        'Un equipo entrena un modelo para clasificar mensajes de soporte, pero su archivo de entrenamiento tiene miles de filas duplicadas, etiquetas contradictorias y fechas corruptas.',
      question:
        '¿Qué principio fundamental de los datos explica el mal desempeño posterior del modelo?',
      options: [
        {
          key: 'A',
          text: 'La calidad de un modelo depende directamente de la limpieza, coherencia y representatividad de los datos de entrada.',
        },
        {
          key: 'B',
          text: 'Cuantos más registros duplicados existan, mayor será la capacidad del modelo para generalizar casos nuevos.',
        },
        {
          key: 'C',
          text: 'Los algoritmos modernos corrigen automáticamente cualquier etiqueta contradictoria sin preparación previa.',
        },
        {
          key: 'D',
          text: 'La preparación de datos solo es necesaria cuando se trabaja con audio o video, no con texto.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Los datos son la materia prima del aprendizaje automático; datos sucios, duplicados o mal etiquetados degradan la capacidad de aprendizaje y producen predicciones poco confiables.',
    },
    {
      id: 'ai101-q04',
      moduleRef: 'Módulo 2',
      scenario:
        'Un modelo de predicción logra 99 % de aciertos sobre los ejemplos con los que fue entrenado, pero falla gravemente cuando evalúa casos nuevos de clientes reales.',
      question:
        '¿Qué fenómeno técnico está ocurriendo en este modelo?',
      options: [
        {
          key: 'A',
          text: 'Generalización óptima en producción.',
        },
        {
          key: 'B',
          text: 'Sobreajuste (overfitting): memorizó particularidades del conjunto de entrenamiento en lugar de aprender patrones generales.',
        },
        {
          key: 'C',
          text: 'Compresión semántica mediante embeddings.',
        },
        {
          key: 'D',
          text: 'Normalización correcta de la ventana de contexto.',
        },
      ],
      correctKey: 'B',
      explanation:
        'El sobreajuste ocurre cuando un modelo se adapta en exceso a los datos de entrenamiento —incluyendo ruido— y pierde capacidad de generalizar ante datos nunca vistos.',
    },
    {
      id: 'ai101-q05',
      moduleRef: 'Módulo 3',
      scenario:
        'Una tienda en línea tiene un historial de 10 000 clientes sin etiquetas previas y quiere descubrir grupos naturales según sus hábitos de compra para diseñar campañas distintas.',
      question:
        '¿Qué paradigma de aprendizaje automático corresponde a esta tarea?',
      options: [
        {
          key: 'A',
          text: 'Aprendizaje supervisado con etiquetas binarias obligatorias.',
        },
        {
          key: 'B',
          text: 'Aprendizaje no supervisado, orientado a encontrar agrupamientos o estructuras ocultas en datos sin etiquetar.',
        },
        {
          key: 'C',
          text: 'Programación por reglas fijas sin análisis de datos.',
        },
        {
          key: 'D',
          text: 'Alucinación controlada de un modelo de lenguaje.',
        },
      ],
      correctKey: 'B',
      explanation:
        'El aprendizaje no supervisado analiza datos sin etiquetas predefinidas para detectar patrones, segmentos o similitudes, a diferencia del supervisado que aprende de ejemplos etiquetados.',
    },
    {
      id: 'ai101-q06',
      moduleRef: 'Módulo 3',
      scenario:
        'Un buscador interno de documentos logra encontrar guías sobre «gastos de viaje» aunque el empleado escriba «viáticos de traslado», sin coincidir exactamente las palabras.',
      question:
        '¿Qué concepto técnico del Módulo 3 hace posible medir esa cercanía de significado?',
      options: [
        {
          key: 'A',
          text: 'Representaciones semánticas (embeddings) que ubican textos con significado parecido cerca en un espacio numérico.',
        },
        {
          key: 'B',
          text: 'Búsqueda alfabética exacta carácter por carácter.',
        },
        {
          key: 'C',
          text: 'Reducción manual del tamaño de fuente del documento.',
        },
        {
          key: 'D',
          text: 'Reinicio aleatorio de los parámetros del modelo en cada consulta.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Los embeddings convierten palabras o fragmentos de texto en vectores numéricos donde conceptos semánticamente cercanos quedan próximos entre sí, permitiendo búsquedas por significado.',
    },
    {
      id: 'ai101-q07',
      moduleRef: 'Módulo 4',
      scenario:
        'Al pegar un manual extenso de 120 páginas en una sola conversación con un Modelo Grande de Lenguaje (LLM), notas que al final el sistema olvida instrucciones dadas al principio.',
      question:
        '¿Qué característica técnica de los LLM explica esta limitación?',
      options: [
        {
          key: 'A',
          text: 'La ventana de contexto tiene un límite de tokens que el modelo puede procesar y atender simultáneamente.',
        },
        {
          key: 'B',
          text: 'Los LLM solo pueden leer documentos escritos en formato de imagen y no en texto plano.',
        },
        {
          key: 'C',
          text: 'El modelo borra su entrenamiento base cada vez que recibe más de cinco párrafos.',
        },
        {
          key: 'D',
          text: 'Un LLM únicamente funciona si todas las palabras tienen exactamente la misma longitud.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Los LLM procesan texto dividido en tokens dentro de una ventana de contexto finita; cuando el volumen supera o satura ese límite, se degrada la atención a instrucciones previas.',
    },
    {
      id: 'ai101-q08',
      moduleRef: 'Módulo 5',
      scenario:
        'Necesitas que un modelo de lenguaje redacte un correo breve para clientes explicando un cambio de horario, con tono cordial, sin tecnicismos y en máximo 90 palabras.',
      question:
        '¿Cuál de las siguientes instrucciones aplica mejor la anatomía de un prompt efectivo?',
      options: [
        {
          key: 'A',
          text: '«Escribe un correo sobre un horario nuevo, hazlo bien.»',
        },
        {
          key: 'B',
          text: '«Actúa como coordinador de atención al cliente. Redacta un correo cordial de máximo 90 palabras para clientes frecuentes anunciando que nuestro horario cambia a lunes a viernes de 9:00 a 18:00, sin tecnicismos y en 2 párrafos cortos.»',
        },
        {
          key: 'C',
          text: '«Horario 9 a 18 clientes correo urgente.»',
        },
        {
          key: 'D',
          text: '«Inventa una excusa larga y detallada para cambiar el horario sin mencionar las horas nuevas.»',
        },
      ],
      correctKey: 'B',
      explanation:
        'Un prompt estructurado define con claridad rol, contexto, tarea concreta, restricciones (sin tecnicismos, máximo 90 palabras) y formato de salida (2 párrafos cortos).',
    },
    {
      id: 'ai101-q09',
      moduleRef: 'Módulo 5',
      scenario:
        'Quieres que un modelo clasifique reseñas de productos usando exactamente tres categorías y un formato de tabla muy específico que no respetó en el primer intento.',
      question:
        '¿Qué técnica de prompting del Módulo 5 es más eficaz para mostrarle el patrón exacto esperado?',
      options: [
        {
          key: 'A',
          text: 'Prompting few-shot: incluir 2 o 3 ejemplos concretos de entrada y salida con el formato exacto deseado antes del caso real.',
        },
        {
          key: 'B',
          text: 'Escribir el mismo mensaje en mayúsculas sostenidas sin agregar ejemplos ni formato.',
        },
        {
          key: 'C',
          text: 'Eliminar las categorías permitidas para darle libertad absoluta al modelo.',
        },
        {
          key: 'D',
          text: 'Pedirle que mezcle cuatro idiomas distintos en cada fila.',
        },
      ],
      correctKey: 'A',
      explanation:
        'La técnica few-shot proporciona ejemplos demostrativos de entrada y salida, reduciendo ambigüedad y alineando la estructura de respuesta del modelo.',
    },
    {
      id: 'ai101-q10',
      moduleRef: 'Módulo 6',
      scenario:
        'Un modelo generativo cita tres artículos académicos con títulos muy convincentes y años recientes para respaldar un informe, y además un compañero propone pegar la base de clientes con teléfonos y direcciones en una herramienta pública gratuita.',
      question:
        '¿Cuál es la actuación responsable y segura ante ambos hechos?',
      options: [
        {
          key: 'A',
          text: 'Confiar en las citas porque suenan formales y subir la base completa para ahorrar tiempo.',
        },
        {
          key: 'B',
          text: 'Verificar todas las referencias en fuentes primarias por riesgo de alucinaciones (confabulaciones) y evitar introducir datos personales o confidenciales en herramientas públicas.',
        },
        {
          key: 'C',
          text: 'Publicar las citas sin revisarlas siempre que se incluyan solo los teléfonos y no los nombres.',
        },
        {
          key: 'D',
          text: 'Pedir al propio modelo que jure que las citas son reales y usarlo como única validación.',
        },
      ],
      correctKey: 'B',
      explanation:
        'Los modelos pueden confabular citas inexistentes con tono seguro; la supervisión humana exige verificar hechos en fuentes confiables y proteger la privacidad evitando cargar datos sensibles en servicios públicos.',
    },
  ],

  // =========================================================================
  // 2. AU-ED-101 — Técnicas de Estudio y Aprendizaje Efectivo
  // =========================================================================
  'NX-ED-101': [
    {
      id: 'ed101-q01',
      moduleRef: 'Módulo 1',
      scenario:
        'Laura relee tres veces sus apuntes subrayados con marcador amarillo la noche anterior al examen. Siente que «ya se lo sabe todo» porque las frases le resultan familiares, pero al ver las preguntas abiertas no logra explicar los conceptos.',
      question:
        '¿Qué fenómeno cognitivo del Módulo 1 explica lo que le ocurrió a Laura?',
      options: [
        {
          key: 'A',
          text: 'Ilusión de competencia: confundir la familiaridad al releer con la capacidad real de recuperar y aplicar la información.',
        },
        {
          key: 'B',
          text: 'Consolidación profunda por exceso de práctica de recuperación.',
        },
        {
          key: 'C',
          text: 'Efecto positivo de la codificación dual.',
        },
        {
          key: 'D',
          text: 'Sobrecarga motora por uso del método Cornell.',
        },
      ],
      correctKey: 'A',
      explanation:
        'La relectura pasiva y el subrayado excesivo generan familiaridad superficial (ilusión de competencia), pero no entrenan a la memoria para recuperar el conocimiento sin el texto delante.',
    },
    {
      id: 'ed101-q02',
      moduleRef: 'Módulo 1',
      scenario:
        'Mientras estudia un tema complejo de biología, Carlos mantiene abiertas notificaciones de redes sociales, responde mensajes cada tres minutos y escucha un pódcast con diálogo de fondo.',
      question:
        '¿Cómo afecta esta situación a su memoria de trabajo según la teoría de la carga cognitiva?',
      options: [
        {
          key: 'A',
          text: 'Amplía la memoria de trabajo al estimular varios canales verbales a la vez.',
        },
        {
          key: 'B',
          text: 'Incrementa la carga cognitiva ajena, consumiendo los recursos limitados de atención que necesita para procesar y consolidar el contenido.',
        },
        {
          key: 'C',
          text: 'No produce ningún efecto porque el cerebro realiza multitarea verbal perfecta.',
        },
        {
          key: 'D',
          text: 'Reemplaza la necesidad de dormir después de la sesión de estudio.',
        },
      ],
      correctKey: 'B',
      explanation:
        'La memoria de trabajo tiene capacidad limitada; las interrupciones y el audio verbal compiten directamente por esos recursos (carga cognitiva ajena), reduciendo la retención y la comprensión.',
    },
    {
      id: 'ed101-q03',
      moduleRef: 'Módulo 2',
      scenario:
        'Después de leer un capítulo de historia, Sofía cierra el libro y escribe en una hoja en blanco las ideas principales, causas y consecuencias que recuerda, y luego compara con el texto para detectar lagunas.',
      question:
        '¿Qué estrategia de alto impacto está aplicando Sofía?',
      options: [
        {
          key: 'A',
          text: 'Relectura masiva continua.',
        },
        {
          key: 'B',
          text: 'Práctica de recuperación (retrieval practice) con verificación posterior.',
        },
        {
          key: 'C',
          text: 'Estudio intensivo de última hora sin autoevaluación.',
        },
        {
          key: 'D',
          text: 'Memorización mecánica por repetición visual pasiva.',
        },
      ],
      correctKey: 'B',
      explanation:
        'Esforzarse por evocar la información sin mirar el material (práctica de recuperación) fortalece las rutas de memoria a largo plazo y revela con precisión qué falta por reforzar.',
    },
    {
      id: 'ed101-q04',
      moduleRef: 'Módulo 2',
      scenario:
        'Tienes un examen en tres semanas y dispones de 6 horas totales para preparar la asignatura.',
      question:
        'Según el principio de repetición espaciada, ¿cuál distribución produce mejor retención duradera?',
      options: [
        {
          key: 'A',
          text: 'Estudiar las 6 horas seguidas la noche previa al examen sin dormir.',
        },
        {
          key: 'B',
          text: 'Distribuir el estudio en sesiones cortas separadas a lo largo de las tres semanas, retomando cada tema cuando empieza un ligero olvido.',
        },
        {
          key: 'C',
          text: 'Leer todo el temario en un solo día al inicio y no volver a repasarlo hasta el examen.',
        },
        {
          key: 'D',
          text: 'Estudiar únicamente los subtítulos en negritas 30 minutos antes de entrar.',
        },
      ],
      correctKey: 'B',
      explanation:
        'La práctica espaciada aprovecha los intervalos de tiempo y el sueño para consolidar recuerdos en la memoria a largo plazo, superando ampliamente al estudio concentrado en una sola sesión.',
    },
    {
      id: 'ed101-q05',
      moduleRef: 'Módulo 2',
      scenario:
        'Un estudiante de matemáticas resuelve primero 20 ejercicios idénticos de un solo tipo y acierta todos por inercia, pero en el examen real mezcla problemas de tres temas y no sabe qué procedimiento elegir.',
      question:
        '¿Qué técnica del Módulo 2 resuelve específicamente esta dificultad para discriminar estrategias?',
      options: [
        {
          key: 'A',
          text: 'Intercalado (interleaving): alternar distintos tipos de problemas dentro de la misma sesión de práctica.',
        },
        {
          key: 'B',
          text: 'Aumentar a 60 ejercicios idénticos del mismo tipo antes de cambiar de tema.',
        },
        {
          key: 'C',
          text: 'Evitar resolver ejercicios y únicamente leer ejemplos resueltos.',
        },
        {
          key: 'D',
          text: 'Copiar las fórmulas diez veces seguidas en el mismo cuaderno.',
        },
      ],
      correctKey: 'A',
      explanation:
        'El intercalado obliga al cerebro a identificar qué concepto o estrategia corresponde a cada problema, entrenando la discriminación que requieren las evaluaciones reales.',
    },
    {
      id: 'ed101-q06',
      moduleRef: 'Módulo 3',
      scenario:
        'Al estudiar cómo funciona el ciclo del agua, Diego redacta explicaciones breves con sus propias palabras preguntándose «¿por qué ocurre cada fase?» y además dibuja un diagrama de flujo que conecta las etapas.',
      question:
        '¿Qué combinación de técnicas de aprendizaje profundo está utilizando Diego?',
      options: [
        {
          key: 'A',
          text: 'Interrogación elaborativa / autoexplicación combinada con codificación dual (texto y esquema visual).',
        },
        {
          key: 'B',
          text: 'Copiado literal palabra por palabra sin organización.',
        },
        {
          key: 'C',
          text: 'Subrayado decorativo con múltiples colores sin relación conceptual.',
        },
        {
          key: 'D',
          text: 'Lectura rápida superficial sin pausas de reflexión.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Formular preguntas de «por qué» y explicar con palabras propias promueve la elaboración profunda, mientras que combinar explicaciones verbales con diagramas aprovecha la codificación dual.',
    },
    {
      id: 'ed101-q07',
      moduleRef: 'Módulo 4',
      scenario:
        'Elena aplica el método Cornell al tomar apuntes de una lectura académica.',
      question:
        '¿Cuál es la función práctica de la columna izquierda de palabras clave/preguntas y del bloque inferior de resumen en el método Cornell?',
      options: [
        {
          key: 'A',
          text: 'Decorar la página para que ocupe más espacio visual.',
        },
        {
          key: 'B',
          text: 'Transformar los apuntes en una herramienta de autoevaluación activa (cubriendo las notas principales para responder desde las preguntas clave) y sintetizar la esencia del tema.',
        },
        {
          key: 'C',
          text: 'Transcribir textualmente todo el libro sin omitir ninguna palabra.',
        },
        {
          key: 'D',
          text: 'Evitar cualquier repaso posterior porque basta con escribir la página una vez.',
        },
      ],
      correctKey: 'B',
      explanation:
        'El método Cornell divide la hoja para estudiar activamente: las preguntas de la columna izquierda permiten practicar recuperación y el resumen inferior exige síntesis comprensiva.',
    },
    {
      id: 'ed101-q08',
      moduleRef: 'Módulo 5',
      scenario:
        'Una semana antes de una prueba importante, Mateo realiza un simulacro cronometrado sin consultar apuntes y después revisa únicamente su calificación total sin analizar en qué falló.',
      question:
        '¿Qué paso clave del Módulo 5 omitió Mateo para convertir el simulacro en aprendizaje real?',
      options: [
        {
          key: 'A',
          text: 'El análisis de errores: clasificar si falló por falta de conocimiento, lectura precipitada o confusión entre conceptos, y planificar repasos dirigidos.',
        },
        {
          key: 'B',
          text: 'Hacer el simulacro con el libro abierto para sentirse más tranquilo.',
        },
        {
          key: 'C',
          text: 'Repetir exactamente las preguntas que ya acertó e ignorar las incorrectas.',
        },
        {
          key: 'D',
          text: 'Suspender todo estudio el resto de la semana sin importar el resultado.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Un simulacro rinde su máximo valor cuando va seguido de un análisis honesto de errores que identifica causas concretas y guía el repaso final.',
    },
    {
      id: 'ed101-q09',
      moduleRef: 'Módulo 1',
      scenario:
        'Para rendir más, un estudiante decide dormir solo 4 horas durante cinco noches seguidas y estudiar en bloques continuos de 4 horas sin pausas.',
      question:
        '¿Por qué esta estrategia perjudica el aprendizaje según la evidencia revisada en el curso?',
      options: [
        {
          key: 'A',
          text: 'Porque el sueño es indispensable para la consolidación de la memoria y los descansos breves previenen la fatiga atencional.',
        },
        {
          key: 'B',
          text: 'Porque estudiar menos de 5 horas seguidas impide activar la memoria de trabajo.',
        },
        {
          key: 'C',
          text: 'Porque dormir menos de 5 horas acelera la recuperación de datos pero daña únicamente la ortografía.',
        },
        {
          key: 'D',
          text: 'Porque los descansos borran lo aprendido durante los 30 minutos previos.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Durante el sueño el cerebro consolida las conexiones formadas al estudiar; la privación de sueño y la ausencia de pausas deterioran atención, razonamiento y retención.',
    },
    {
      id: 'ed101-q10',
      moduleRef: 'Módulo 6',
      scenario:
        'Al final de cada semana, Valeria revisa su Plan Personal de Estudio, evalúa qué técnicas le ayudaron a recordar mejor, identifica en qué horario se distrajo más y ajusta su calendario de la semana siguiente.',
      question:
        '¿Qué competencia clave del Módulo 6 está ejerciendo Valeria?',
      options: [
        {
          key: 'A',
          text: 'Metacognición y autorregulación: monitorear el propio proceso de aprendizaje y adaptar las estrategias con base en resultados reales.',
        },
        {
          key: 'B',
          text: 'Dependencia pasiva de horarios impuestos por terceros.',
        },
        {
          key: 'C',
          text: 'Improvisación aleatoria sin registro de avances.',
        },
        {
          key: 'D',
          text: 'Memorización mecánica sin reflexión sobre el método.',
        },
      ],
      correctKey: 'A',
      explanation:
        'La metacognición consiste en observar y evaluar cómo aprendemos para ajustar hábitos, técnicas y tiempos de manera autónoma y sostenible.',
    },
  ],

  // =========================================================================
  // 3. AU-DS-101 — Fundamentos del Diseño Gráfico desde Cero
  // =========================================================================
  'NX-DS-101': [
    {
      id: 'ds101-q01',
      moduleRef: 'Módulo 1',
      scenario:
        'Un cliente te pide diseñar un cartel informativo para una campaña de vacunación comunitaria, pero sugiere llenarlo de adornos complejos aunque la fecha y el lugar queden casi invisibles.',
      question:
        'De acuerdo con el Módulo 1 sobre diseño gráfico y comunicación visual, ¿cuál debe ser el criterio rector?',
      options: [
        {
          key: 'A',
          text: 'Priorizar la claridad del mensaje, el público objetivo y la función comunicativa por encima de la ornamentación innecesaria.',
        },
        {
          key: 'B',
          text: 'Agregar todos los elementos decorativos posibles para demostrar dominio técnico.',
        },
        {
          key: 'C',
          text: 'Usar el mismo tamaño visual para todos los textos para no restar importancia a ningún dato.',
        },
        {
          key: 'D',
          text: 'Ocultar el lugar del evento hasta el pie de página en letra mínima.',
        },
      ],
      correctKey: 'A',
      explanation:
        'El diseño gráfico es comunicación visual con propósito: resolver un problema comunicativo de forma clara y efectiva para su audiencia siempre prevalece sobre el adorno vacío.',
    },
    {
      id: 'ds101-q02',
      moduleRef: 'Módulo 2',
      scenario:
        'En un volante con tres talleres distintos, el título del taller 2 está más cerca de la descripción del taller 1 que de su propia descripción, confundiendo a los lectores.',
      question:
        '¿Qué principio de la Gestalt se está infringiendo en esa composición?',
      options: [
        {
          key: 'A',
          text: 'Principio de proximidad: los elementos cercanos se perciben como parte de un mismo grupo lógico.',
        },
        {
          key: 'B',
          text: 'Principio de saturación cromática.',
        },
        {
          key: 'C',
          text: 'Compresión vectorial con pérdida.',
        },
        {
          key: 'D',
          text: 'Conversión automática de RGB a CMYK.',
        },
      ],
      correctKey: 'A',
      explanation:
        'El principio de proximidad indica que agrupamos mentalmente lo que está físicamente cerca; mantener cada título más próximo a su propia descripción evita lecturas equivocadas.',
    },
    {
      id: 'ds101-q03',
      moduleRef: 'Módulo 2',
      scenario:
        'Observas una pieza para redes sociales donde no existe espacio libre alrededor de los textos, los márgenes tocan el borde de la imagen y cinco cajas compiten con el mismo peso visual.',
      question:
        '¿Qué dos ajustes mejoran de inmediato la jerarquía visual y la legibilidad de la composición?',
      options: [
        {
          key: 'A',
          text: 'Reducir aún más los márgenes e incorporar dos tipografías decorativas adicionales.',
        },
        {
          key: 'B',
          text: 'Establecer un punto focal claro mediante escala/contraste y respetar espacio en blanco (espacio negativo) con alineación en retícula.',
        },
        {
          key: 'C',
          text: 'Colocar todo el texto en mayúsculas centradas del mismo tamaño.',
        },
        {
          key: 'D',
          text: 'Aumentar el grosor de todos los bordes al máximo.',
        },
      ],
      correctKey: 'B',
      explanation:
        'Una jerarquía clara guía el ojo desde el elemento principal hacia los secundarios, mientras que el espacio negativo y una retícula ordenada dan respiro y estructura profesional.',
    },
    {
      id: 'ds101-q04',
      moduleRef: 'Módulo 3',
      scenario:
        'Estás diseñando un folleto educativo con tres párrafos explicativos de lectura continua en pantalla y formato impreso.',
      question:
        'Según los principios de tipografía funcional del Módulo 3, ¿qué decisión tipográfica es la más adecuada?',
      options: [
        {
          key: 'A',
          text: 'Emplear una fuente manuscrita muy ornamentada en todo el cuerpo de texto.',
        },
        {
          key: 'B',
          text: 'Utilizar una familia legible para el cuerpo de texto, limitar la pieza a un máximo de 2 familias armónicas y cuidar el interlineado para facilitar la lectura.',
        },
        {
          key: 'C',
          text: 'Combinar cinco familias tipográficas diferentes en cada párrafo para hacer el diseño más dinámico.',
        },
        {
          key: 'D',
          text: 'Apretar el interlineado al mínimo para que las líneas casi se toquen.',
        },
      ],
      correctKey: 'B',
      explanation:
        'La tipografía funcional prioriza la legibilidad: máximo 1 o 2 familias bien emparejadas, cuerpo de lectura limpio y un interlineado cómodo que guíe la vista sin fatiga.',
    },
    {
      id: 'ds101-q05',
      moduleRef: 'Módulo 3',
      scenario:
        'Un anuncio digital tiene un párrafo largo de seis líneas escrito completamente en MAYÚSCULAS y con letras muy pegadas entre sí.',
      question:
        '¿Por qué esta elección perjudica la experiencia de lectura?',
      options: [
        {
          key: 'A',
          text: 'Porque las mayúsculas sostenidas uniforman la silueta de las palabras y reducen la velocidad y comodidad de lectura en bloques largos.',
        },
        {
          key: 'B',
          text: 'Porque los navegadores modernos no pueden renderizar letras mayúsculas en formato PNG.',
        },
        {
          key: 'C',
          text: 'Porque las mayúsculas consumen el doble de tintas CMYK en pantallas digitales.',
        },
        {
          key: 'D',
          text: 'Porque solo se permiten mayúsculas en logotipos de colores cálidos.',
        },
      ],
      correctKey: 'A',
      explanation:
        'En textos continuos, las minúsculas ofrecen ascendentes y descendentes que facilitan el reconocimiento rápido de palabras; las mayúsculas sostenidas deben reservarse para titulares breves o etiquetas.',
    },
    {
      id: 'ds101-q06',
      moduleRef: 'Módulo 4',
      scenario:
        'En una tarjeta informativa, alguien coloca texto amarillo pastel muy claro sobre un fondo blanco puro y comenta que «se ve delicado y minimalista».',
      question:
        'Desde la teoría del color y la accesibilidad visual (Módulo 4), ¿cuál es el problema principal?',
      options: [
        {
          key: 'A',
          text: 'El contraste de luminancia es insuficiente, lo que impide leer el texto cómodamente, especialmente en móviles o para personas con baja visión.',
        },
        {
          key: 'B',
          text: 'El amarillo nunca puede combinarse con colores neutros en ninguna proporción.',
        },
        {
          key: 'C',
          text: 'El fondo blanco solo admite tipografías con serifas.',
        },
        {
          key: 'D',
          text: 'Las pantallas digitales no muestran tonos pastel correctamente.',
        },
      ],
      correctKey: 'A',
      explanation:
        'La accesibilidad visual exige contraste suficiente entre texto y fondo (por ejemplo, estándares WCAG); el color nunca debe sacrificar la legibilidad.',
    },
    {
      id: 'ds101-q07',
      moduleRef: 'Módulo 4',
      scenario:
        'Debes definir una paleta equilibrada para una marca nueva usando tres colores: un color base neutro, uno secundario y un acento llamativo para botones o llamados a la acción.',
      question:
        '¿Cómo ayuda la regla orientativa 60-30-10 en la composición cromática?',
      options: [
        {
          key: 'A',
          text: 'Indica repartir exactamente los tres colores en partes iguales del 33 % cada uno.',
        },
        {
          key: 'B',
          text: 'Asigna ~60 % al color dominante (generalmente neutro o fondo), ~30 % al secundario y ~10 % al acento para dirigir la atención sin saturar.',
        },
        {
          key: 'C',
          text: 'Obliga a usar 60 % de color rojo neón en cualquier diseño editorial.',
        },
        {
          key: 'D',
          text: 'Se refiere exclusivamente a las dimensiones en milímetros de una tarjeta de presentación.',
        },
      ],
      correctKey: 'B',
      explanation:
        'La proporción 60-30-10 crea equilibrio visual: un dominante estable, un secundario de apoyo y un acento puntual que destaca los elementos clave.',
    },
    {
      id: 'ds101-q08',
      moduleRef: 'Módulo 5',
      scenario:
        'Una cafetería te pide entregar su logotipo principal para usarlo tanto en un pequeño ícono web como en una lona exterior de 3 metros de ancho sin que se pixele.',
      question:
        '¿Qué tipo de gráfico y formato corresponde entregar como archivo maestro escalable?',
      options: [
        {
          key: 'A',
          text: 'Un gráfico vectorial (como SVG o PDF vectorial), ya que se construye con trazados matemáticos escalables a cualquier tamaño sin pérdida de nitidez.',
        },
        {
          key: 'B',
          text: 'Una imagen JPG de 300 × 300 píxeles comprimida al máximo.',
        },
        {
          key: 'C',
          text: 'Una captura de pantalla tomada desde el teléfono móvil.',
        },
        {
          key: 'D',
          text: 'Un archivo GIF animado de baja resolución.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Los gráficos vectoriales conservan bordes perfectamente nítidos en cualquier escala, mientras que las imágenes de mapa de bits (JPG/PNG) se pixelan al ampliarse más allá de su resolución original.',
    },
    {
      id: 'ds101-q09',
      moduleRef: 'Módulo 5',
      scenario:
        'Terminas un diseño y debes preparar dos exportaciones: una para publicar en Instagram y otra para enviar a una imprenta comercial.',
      question:
        '¿Qué combinación de modo de color y formato de exportación es la correcta para cada destino?',
      options: [
        {
          key: 'A',
          text: 'CMYK a 72 ppp para Instagram y RGB en archivo GIF para la imprenta.',
        },
        {
          key: 'B',
          text: 'RGB en PNG/JPG optimizado para pantalla digital, y CMYK en PDF de alta resolución (300 ppp con sangrado si aplica) para imprenta.',
        },
        {
          key: 'C',
          text: 'El mismo archivo de baja resolución en RGB sirve sin ajustes para ambos casos.',
        },
        {
          key: 'D',
          text: 'Exportar todo en escala de grises sin importar los colores del diseño.',
        },
      ],
      correctKey: 'B',
      explanation:
        'Las pantallas emiten luz en RGB y requieren archivos ligeros (PNG/JPG), mientras que la impresión trabaja con tintas en CMYK y exige alta resolución (300 ppp) en PDF preparado para imprenta.',
    },
    {
      id: 'ds101-q10',
      moduleRef: 'Módulo 6',
      scenario:
        'Una emprendedora publica cada día en sus redes usando fuentes diferentes, colores al azar y versiones estiradas de su logotipo.',
      question:
        '¿Qué documento y práctica básica del Módulo 6 solucionan esta falta de coherencia visual?',
      options: [
        {
          key: 'A',
          text: 'Crear una guía básica de identidad visual con paleta definida, tipografías fijas, usos correctos del logotipo (respetando proporción y área de respeto) y plantillas consistentes.',
        },
        {
          key: 'B',
          text: 'Cambiar el logotipo cada semana para que los clientes no se aburran.',
        },
        {
          key: 'C',
          text: 'Estirar el logotipo horizontalmente para llenar cualquier espacio vacío.',
        },
        {
          key: 'D',
          text: 'Eliminar el nombre de la marca de todas las piezas gráficas.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Una identidad visual básica coherente —paleta, tipografías, retículas y reglas de uso del logotipo— construye reconocimiento inmediato y profesionalismo en todas las piezas.',
    },
  ],

  // =========================================================================
  // 4. AU-MP-101 — Creación de Videos Digitales desde Cero
  // =========================================================================
  'NX-MP-101': [
    {
      id: 'mp101-q01',
      moduleRef: 'Módulo 1',
      scenario:
        'En un video tutorial de cocina, el plano 1 muestra a la presentadora sosteniendo una cuchara con la mano derecha y en el corte inmediato (plano 2) aparece sosteniéndola con la izquierda sin transición ni explicación.',
      question:
        '¿Qué principio del lenguaje audiovisual del Módulo 1 se vio afectado?',
      options: [
        {
          key: 'A',
          text: 'La continuidad visual (raccord), que mantiene coherencia espacial y de acción entre planos consecutivos.',
        },
        {
          key: 'B',
          text: 'La compresión del códec H.264.',
        },
        {
          key: 'C',
          text: 'La licencia Creative Commons de la música de fondo.',
        },
        {
          key: 'D',
          text: 'La relación de aspecto vertical 9:16.',
        },
      ],
      correctKey: 'A',
      explanation:
        'La continuidad (raccord) asegura que posiciones, objetos, miradas y movimientos sean coherentes entre cortes para que el espectador no se distraiga ni pierda inmersión.',
    },
    {
      id: 'mp101-q02',
      moduleRef: 'Módulo 2',
      scenario:
        'Antes de grabar un video educativo de 2 minutos, decides preparar un documento con una columna para lo que se ve en pantalla (planos, textos, B-roll) y otra paralela para lo que se escucha (voz en off, música, efectos).',
      question:
        '¿Cómo se llama esta herramienta de preproducción y cuál es su principal ventaja?',
      options: [
        {
          key: 'A',
          text: 'Guion técnico / guion a dos columnas, que alinea imagen y sonido antes de grabar y evita improvisar tomas innecesarias.',
        },
        {
          key: 'B',
          text: 'Línea de tiempo de exportación final.',
        },
        {
          key: 'C',
          text: 'Filtro de corrección de color LUT.',
        },
        {
          key: 'D',
          text: 'Reporte de métricas de retención posterior a la publicación.',
        },
      ],
      correctKey: 'A',
      explanation:
        'El guion a dos columnas sincroniza lo visual y lo sonoro desde la preproducción, agilizando el rodaje y el montaje posterior.',
    },
    {
      id: 'mp101-q03',
      moduleRef: 'Módulo 3',
      scenario:
        'Estás grabando una entrevista con tu teléfono y notas que el sujeto tiene un enorme espacio vacío sobre la cabeza y el mentón queda cortado en el borde inferior.',
      question:
        '¿Qué ajuste de encuadre corrige directamente este error según el Módulo 3?',
      options: [
        {
          key: 'A',
          text: 'Ajustar el aire superior (headroom) y ubicar los ojos cerca de la línea superior de la regla de los tercios.',
        },
        {
          key: 'B',
          text: 'Aumentar el volumen del micrófono al máximo.',
        },
        {
          key: 'C',
          text: 'Girar el teléfono a 45 grados durante toda la entrevista.',
        },
        {
          key: 'D',
          text: 'Acercar el zoom digital al 800 % hasta pixelar la imagen.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Controlar el aire superior (headroom) y situar los ojos sobre el tercio superior del encuadre produce una composición equilibrada y profesional.',
    },
    {
      id: 'mp101-q04',
      moduleRef: 'Módulo 3',
      scenario:
        'Para un tutorial de manualidades quieres mostrar primero el taller completo para ubicar al espectador y luego acercarte a las manos doblando el papel con precisión.',
      question:
        '¿Qué combinación de planos cumple mejor esa intención narrativa?',
      options: [
        {
          key: 'A',
          text: 'Iniciar con un plano general (o de situación) para dar contexto y cortar a un plano detalle de las manos para mostrar la acción específica.',
        },
        {
          key: 'B',
          text: 'Grabar todo el video desde un plano general muy lejano sin acercarse nunca.',
        },
        {
          key: 'C',
          text: 'Usar únicamente un plano contrapicado del techo.',
        },
        {
          key: 'D',
          text: 'Mover la cámara en círculos rápidos sin detenerla.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Variar la escala de planos con propósito narrativo —plano general para ubicar y plano detalle para mostrar precisión— aporta claridad y dinamismo visual.',
    },
    {
      id: 'mp101-q05',
      moduleRef: 'Módulo 4',
      scenario:
        'Vas a grabar un video hablando a cámara en tu casa usando solo luz natural de una ventana, sin focos profesionales.',
      question:
        '¿Dónde debes ubicarte respecto a la ventana para obtener un rostro bien iluminado y sin contraluz excesivo?',
      options: [
        {
          key: 'A',
          text: 'De espaldas a la ventana para que el sol entre directo al lente de la cámara.',
        },
        {
          key: 'B',
          text: 'De frente o ligeramente en ángulo (tres cuartos) hacia la ventana, colocando la cámara entre la ventana y tu rostro.',
        },
        {
          key: 'C',
          text: 'En un cuarto totalmente oscuro iluminado únicamente por la pantalla del celular en azul.',
        },
        {
          key: 'D',
          text: 'Directamente debajo de una lámpara cenital fuerte sin nada de luz frontal.',
        },
      ],
      correctKey: 'B',
      explanation:
        'Ubicar la fuente de luz natural frente o a 45° del sujeto ilumina el rostro de forma suave y favorecedora, evitando que el sujeto quede en silueta oscura por contraluz.',
    },
    {
      id: 'mp101-q06',
      moduleRef: 'Módulo 4',
      scenario:
        'Un video tiene excelente imagen en 4K, pero se grabó en una habitación vacía con eco fuerte y un ventilador encendido cerca del micrófono, haciendo difícil entender la explicación.',
      question:
        '¿Qué principio de producción del Módulo 4 explica por qué la audiencia abandona este tipo de videos y cómo prevenirlo?',
      options: [
        {
          key: 'A',
          text: 'El audio limpio es igual o más decisivo que la resolución de imagen: conviene reducir ruidos ambientales, grabar en espacios con superficies absorbentes y acercar el micrófono a la voz.',
        },
        {
          key: 'B',
          text: 'El audio no importa si el video está grabado en 4K y tiene muchas transiciones.',
        },
        {
          key: 'C',
          text: 'Subir la música de fondo al 100 % tapa el eco y mejora la comprensión de la voz.',
        },
        {
          key: 'D',
          text: 'Alejar el micrófono tres metros reduce siempre la reverberación de la habitación.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Los espectadores toleran mejor una imagen sencilla que un audio deficiente; controlar ruido de fondo, reverberación y distancia del micrófono garantiza claridad en el mensaje.',
    },
    {
      id: 'mp101-q07',
      moduleRef: 'Módulo 5',
      scenario:
        'Al terminar una grabación tienes 45 archivos de video, 12 audios, música y gráficos mezclados en la carpeta de Descargas, y al mover algunos el editor muestra «archivo desconectado».',
      question:
        '¿Qué hábito profesional de postproducción evita este problema desde el inicio?',
      options: [
        {
          key: 'A',
          text: 'Organizar una carpeta raíz del proyecto con subcarpetas limpias (Video, Audio, Música, Gráficos, Exportaciones) antes de importar los clips al editor no lineal (NLE).',
        },
        {
          key: 'B',
          text: 'Renombrar y mover los archivos originales a distintas carpetas mientras se edita.',
        },
        {
          key: 'C',
          text: 'Borrar los clips originales inmediatamente después de arrastrarlos a la línea de tiempo.',
        },
        {
          key: 'D',
          text: 'Guardar todos los proyectos distintos mezclados en el escritorio sin nombres claros.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Los editores no lineales enlazan los archivos por ruta; una estructura ordenada de carpetas desde el principio evita enlaces rotos y ahorra horas en edición.',
    },
    {
      id: 'mp101-q08',
      moduleRef: 'Módulo 5',
      scenario:
        'Estás editando un video explicativo donde el presentador hace pausas largas, muletillas repetitivas y respiraciones incómodas entre frases.',
      question:
        '¿Qué recurso de edición mejora el ritmo narrativo sin desconcertar al espectador?',
      options: [
        {
          key: 'A',
          text: 'Recortar silencios y muletillas innecesarias, y cubrir algunos cortes (jump cuts) con tomas de apoyo (B-roll) o ligeros cambios de encuadre.',
        },
        {
          key: 'B',
          text: 'Insertar una transición giratoria en 3D con sonido de explosión en cada corte.',
        },
        {
          key: 'C',
          text: 'Acelerar toda la voz al 200 % para acortar la duración.',
        },
        {
          key: 'D',
          text: 'Dejar todas las pausas y errores sin cortar para no tocar la línea de tiempo.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Limpiar pausas muertas y apoyar los cortes con B-roll pertinente mantiene un ritmo ágil, claro y profesional sin abusar de efectos distractores.',
    },
    {
      id: 'mp101-q09',
      moduleRef: 'Módulo 6',
      scenario:
        'Antes de publicar un video en YouTube y redes sociales, quieres añadir una canción comercial muy popular que descargaste de internet sin licencia.',
      question:
        '¿Cuál es la práctica ética y legal correcta enseñada en el Módulo 6?',
      options: [
        {
          key: 'A',
          text: 'Utilizar bibliotecas de música libre de derechos o con licencias autorizadas (respetando sus términos de atribución) y equilibrar el volumen para que no tape la voz.',
        },
        {
          key: 'B',
          text: 'Usar la canción comercial escribiendo «sin intención de infringir derechos» en la descripción, lo cual otorga permiso legal automático.',
        },
        {
          key: 'C',
          text: 'Subirla al máximo volumen para que el algoritmo no la reconozca.',
        },
        {
          key: 'D',
          text: 'Copiar pistas de otros creadores sin revisar su licencia si el video dura menos de 3 minutos.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Usar música comercial sin permiso expone el video a bloqueos o reclamaciones; se deben utilizar bibliotecas autorizadas o licencias compatibles y mezclar la música por debajo de la voz.',
    },
    {
      id: 'mp101-q10',
      moduleRef: 'Módulo 6',
      scenario:
        'Tu video será visto principalmente en teléfonos móviles en transporte público, donde muchas personas reproducen contenido en silencio, y se publicará tanto en YouTube horizontal como en formato vertical.',
      question:
        '¿Qué decisión de exportación y accesibilidad responde mejor a este escenario?',
      options: [
        {
          key: 'A',
          text: 'Exportar versiones adaptadas a cada relación de aspecto (16:9 horizontal y 9:16 vertical respetando márgenes seguros) e incorporar subtítulos claros y sincronizados.',
        },
        {
          key: 'B',
          text: 'Publicar el video horizontal sin adaptar ni subtitular porque las personas siempre usan audífonos.',
        },
        {
          key: 'C',
          text: 'Colocar subtítulos diminutos pegados al borde inferior donde los tapan los botones de la plataforma.',
        },
        {
          key: 'D',
          text: 'Exportar sin audio para ahorrar tamaño de archivo.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Adaptar el encuadre a cada plataforma respetando zonas seguras y sumar subtítulos legibles multiplica la accesibilidad y la retención en reproducción sin sonido.',
    },
  ],

  // =========================================================================
  // 5. AU-BI-103 — Marketing Digital para Principiantes
  // =========================================================================
  'NX-BI-103': [
    {
      id: 'bi103-q01',
      moduleRef: 'Módulo 1',
      scenario:
        'Un negocio local publica anuncios todos los días diciendo únicamente «¡Cómpranos ahora!» a personas que nunca han oído hablar de la marca ni entienden qué problema resuelve su producto.',
      question:
        'Según el recorrido del comprador (buyer’s journey) del Módulo 1, ¿qué etapa están ignorando?',
      options: [
        {
          key: 'A',
          text: 'Las etapas iniciales de descubrimiento y consideración, donde la audiencia primero reconoce su necesidad y evalúa soluciones con contenido de valor antes de decidir comprar.',
        },
        {
          key: 'B',
          text: 'La etapa de impresión de tarjetas físicas exclusivamente.',
        },
        {
          key: 'C',
          text: 'El cierre contable anual de impuestos.',
        },
        {
          key: 'D',
          text: 'Ninguna, porque todo usuario compra inmediatamente en el primer contacto.',
        },
      ],
      correctKey: 'A',
      explanation:
        'El buyer’s journey comprende descubrimiento, consideración y decisión; educar y generar confianza en las primeras etapas mejora sustancialmente la conversión posterior.',
    },
    {
      id: 'bi103-q02',
      moduleRef: 'Módulo 2',
      scenario:
        'Una tienda de calzado deportivo afirma que su público objetivo es «todas las personas de 15 a 75 años que usen zapatos».',
      question:
        '¿Por qué definir un buyer persona específico es mucho más efectivo para sus campañas digitales?',
      options: [
        {
          key: 'A',
          text: 'Porque permite comprender necesidades concretas, objeciones, lenguaje y canales reales de un segmento específico, logrando mensajes relevantes y mejor uso del presupuesto.',
        },
        {
          key: 'B',
          text: 'Porque impide legalmente venderle a cualquier persona fuera de ese perfil.',
        },
        {
          key: 'C',
          text: 'Porque garantiza ventas inmediatas sin necesidad de propuesta de valor.',
        },
        {
          key: 'D',
          text: 'Porque elimina la necesidad de analizar métricas de campaña.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Intentar hablarle a «todo el mundo» diluye el mensaje; un buyer persona basado en datos reales enfoca la propuesta de valor, el tono y los canales.',
    },
    {
      id: 'bi103-q03',
      moduleRef: 'Módulo 2',
      scenario:
        'Dos consultorios dentales compiten en la misma colonia. Uno solo dice «Servicios dentales en general» y el otro comunica «Limpieza y atención dental sin esperas, citas en línea y horarios extendidos para familias».',
      question:
        '¿Qué elemento estratégico marca la diferencia en el segundo mensaje?',
      options: [
        {
          key: 'A',
          text: 'Una propuesta de valor clara que comunica beneficios concretos y diferenciadores para un público definido.',
        },
        {
          key: 'B',
          text: 'Un uso intensivo de palabras clave ocultas en texto blanco.',
        },
        {
          key: 'C',
          text: 'Un aumento artificial de seguidores comprados.',
        },
        {
          key: 'D',
          text: 'El cambio frecuente del nombre del negocio cada mes.',
        },
      ],
      correctKey: 'A',
      explanation:
        'La propuesta de valor explica con claridad por qué un cliente elegiría tu oferta frente a otras alternativas, destacando beneficios concretos y relevantes.',
    },
    {
      id: 'bi103-q04',
      moduleRef: 'Módulo 3',
      scenario:
        'Un emprendedor quiere estar presente en seis redes sociales a la vez, pero termina publicando de forma irregular cada dos semanas contenido improvisado que no genera conversación.',
      question:
        '¿Qué recomendación del Módulo 3 sobre selección de canales y calendario editorial debe seguir?',
      options: [
        {
          key: 'A',
          text: 'Enfocarse en 1 o 2 canales donde realmente está su audiencia y sostener un calendario editorial realista con pilares de contenido (educativo, confianza, oferta).',
        },
        {
          key: 'B',
          text: 'Abrir cuentas en tres redes más y publicar exactamente el mismo texto sin adaptar formato.',
        },
        {
          key: 'C',
          text: 'Publicar únicamente promociones de descuento todos los días sin contenido útil.',
        },
        {
          key: 'D',
          text: 'Dejar de responder comentarios para ahorrar tiempo.',
        },
      ],
      correctKey: 'A',
      explanation:
        'La constancia con propósito en los canales adecuados supera a la dispersión; un calendario editorial equilibra contenido útil, construcción de confianza y oferta comercial.',
    },
    {
      id: 'bi103-q05',
      moduleRef: 'Módulo 4',
      scenario:
        'Una veterinaria quiere aparecer cuando vecinos de su ciudad buscan «veterinaria abierta cerca de mí» en Google.',
      question:
        '¿Qué acción de SEO local del Módulo 4 tiene mayor impacto inicial y gratuito?',
      options: [
        {
          key: 'A',
          text: 'Optimizar su ficha de negocio local (nombre, dirección, horarios, categorías, fotos reales y gestión de reseñas) y cuidar títulos claros en su sitio web.',
        },
        {
          key: 'B',
          text: 'Repetir la palabra «veterinaria» 200 veces seguidas al final de la página principal.',
        },
        {
          key: 'C',
          text: 'Bloquear el rastreo de buscadores para proteger la página.',
        },
        {
          key: 'D',
          text: 'Enviar correos masivos a direcciones compradas sin permiso.',
        },
      ],
      correctKey: 'A',
      explanation:
        'El SEO local se apoya en datos consistentes de ubicación, ficha optimizada, reseñas genuinas y contenido web claro que responda a la intención de búsqueda local.',
    },
    {
      id: 'bi103-q06',
      moduleRef: 'Módulo 4',
      scenario:
        'Un conocido te ofrece venderte una base de 5 000 correos electrónicos recolectados de directorios públicos para enviar tu boletín comercial de inmediato.',
      question:
        'Según las buenas prácticas de email marketing y el marco legal de protección de datos revisado en el Módulo 4, ¿qué debes hacer?',
      options: [
        {
          key: 'A',
          text: 'Rechazar la compra y construir una lista propia basada en consentimiento expreso (opt-in) con opción clara para darse de baja en cada correo.',
        },
        {
          key: 'B',
          text: 'Comprar la lista y ocultar el botón de cancelación para no perder suscriptores.',
        },
        {
          key: 'C',
          text: 'Enviar cinco correos diarios hasta que los destinatarios respondan.',
        },
        {
          key: 'D',
          text: 'Usar asuntos engañosos como «Factura vencida» para aumentar la tasa de apertura.',
        },
      ],
      correctKey: 'A',
      explanation:
        'El email marketing responsable requiere consentimiento previo, aviso de privacidad y baja sencilla; usar listas compradas daña la entregabilidad, la reputación y vulnera normas de protección de datos.',
    },
    {
      id: 'bi103-q07',
      moduleRef: 'Módulo 5',
      scenario:
        'Tienes un negocio nuevo con presupuesto limitado y dudas entre invertir todo en anuncios pagados o depender solo de contenido orgánico.',
      question:
        '¿Cómo se complementan el tráfico orgánico y el tráfico pagado según el Módulo 5?',
      options: [
        {
          key: 'A',
          text: 'El orgánico construye confianza y activos duraderos a mediano plazo, mientras que el pagado permite pruebas piloto controladas y alcance rápido hacia segmentos concretos.',
        },
        {
          key: 'B',
          text: 'El tráfico pagado sustituye por completo la necesidad de tener una oferta clara o una buena página de destino.',
        },
        {
          key: 'C',
          text: 'El tráfico orgánico garantiza resultados instantáneos el mismo día en que se crea la cuenta.',
        },
        {
          key: 'D',
          text: 'Nunca deben utilizarse ambos en el mismo negocio porque se anulan entre sí.',
        },
      ],
      correctKey: 'A',
      explanation:
        'El tráfico orgánico y el pagado cumplen funciones complementarias: el contenido orgánico genera autoridad sostenible y las campañas piloto pagadas validan mensajes y aceleran el alcance.',
    },
    {
      id: 'bi103-q08',
      moduleRef: 'Módulo 6',
      scenario:
        'Una publicación alcanzó a 15 000 personas y obtuvo 400 «me gusta», pero solo 3 personas hicieron clic en el enlace y ninguna completó el formulario de contacto.',
      question:
        '¿Qué conclusión analítica es más acertada al distinguir métricas de vanidad y KPIs de negocio?',
      options: [
        {
          key: 'A',
          text: 'La campaña fue un éxito rotundo porque el alcance y los «me gusta» son los únicos indicadores relevantes.',
        },
        {
          key: 'B',
          text: 'Hubo visibilidad inicial, pero un CTR y una conversión muy bajos indican revisar el llamado a la acción, la segmentación o la página de destino.',
        },
        {
          key: 'C',
          text: 'Conviene eliminar el formulario de contacto para que nadie pueda fallar.',
        },
        {
          key: 'D',
          text: 'El CTR mide cuántas veces se imprimió un volante físico.',
        },
      ],
      correctKey: 'B',
      explanation:
        'El alcance o los «me gusta» por sí solos pueden ser métricas de vanidad; evaluar CTR (clics sobre impresiones) y tasa de conversión revela dónde está el cuello de botella real.',
    },
    {
      id: 'bi103-q09',
      moduleRef: 'Módulo 6',
      scenario:
        'Compartes el mismo enlace de tu página de inscripción en Instagram, en un correo electrónico y en un mensaje de WhatsApp, y quieres saber en Google Analytics 4 qué canal trajo más registros.',
      question:
        '¿Qué herramienta sencilla del Módulo 6 permite atribuir cada visita al canal exacto?',
      options: [
        {
          key: 'A',
          text: 'Añadir parámetros UTM (como utm_source, utm_medium y utm_campaign) a cada enlace según el canal donde se publica.',
        },
        {
          key: 'B',
          text: 'Cambiar el dominio principal del sitio web para cada red social.',
        },
        {
          key: 'C',
          text: 'Preguntar manualmente por teléfono a cada visitante cómo llegó.',
        },
        {
          key: 'D',
          text: 'Desactivar las estadísticas del sitio para no sobrecargarlo.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Los parámetros UTM etiquetan los enlaces para que herramientas como GA4 identifiquen con precisión qué fuente, medio y campaña generaron tráfico y conversiones.',
    },
    {
      id: 'bi103-q10',
      moduleRef: 'Módulo 6',
      scenario:
        'Estás cerrando tu Plan Básico de Marketing Digital para el próximo trimestre.',
      question:
        '¿Qué secuencia lógica asegura coherencia de principio a fin en el plan?',
      options: [
        {
          key: 'A',
          text: 'Definir objetivo medible y buyer persona -> construir propuesta de valor y canales prioritarios -> ejecutar calendario y campañas piloto -> medir KPIs e iterar mejoras.',
        },
        {
          key: 'B',
          text: 'Invertir primero todo el presupuesto en anuncios -> elegir después qué producto vender -> no medir resultados.',
        },
        {
          key: 'C',
          text: 'Copiar literalmente las publicaciones de un competidor internacional sin analizar al cliente local.',
        },
        {
          key: 'D',
          text: 'Crear únicamente un logotipo y esperar a que los clientes lleguen solos.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Un plan de marketing efectivo conecta objetivos claros, conocimiento del cliente, propuesta de valor, ejecución enfocada y medición continua para optimizar decisiones.',
    },
  ],

  // =========================================================================
  // 6. AU-BI-102 — Emprendimiento Digital desde Cero
  // =========================================================================
  'NX-BI-102': [
    {
      id: 'bi102-q01',
      moduleRef: 'Módulo 1',
      scenario:
        'Antes de invertir ahorros en desarrollar una aplicación completa, Mariana entrevista a 15 posibles clientes preguntándoles cómo resolvieron ese problema la última vez y cuánto tiempo o dinero les costó.',
      question:
        '¿Por qué este enfoque de entrevista de descubrimiento es más confiable que preguntar «¿comprarías mi idea?»?',
      options: [
        {
          key: 'A',
          text: 'Porque indaga hechos y comportamientos pasados reales en lugar de opiniones amables o promesas hipotéticas.',
        },
        {
          key: 'B',
          text: 'Porque obliga a los entrevistados a firmar un contrato de compra ese mismo día.',
        },
        {
          key: 'C',
          text: 'Porque evita por completo tener que diseñar una propuesta de valor.',
        },
        {
          key: 'D',
          text: 'Porque únicamente funciona para empresas tecnológicas con millones de usuarios.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Las personas suelen responder por cortesía que «sí comprarían»; preguntar por experiencias pasadas reales revela si el problema duele de verdad y cómo intentan resolverlo hoy.',
    },
    {
      id: 'bi102-q02',
      moduleRef: 'Módulo 1',
      scenario:
        'Un emprendedor quiere validar si hay demanda real para un servicio de asesoría de menús semanales saludables sin gastar dinero en desarrollo web.',
      question:
        '¿Cuál experimento de validación temprana se ajusta mejor al Módulo 1?',
      options: [
        {
          key: 'A',
          text: 'Pedir un préstamo bancario para rentar un local físico y contratar tres diseñadores antes de hablar con clientes.',
        },
        {
          key: 'B',
          text: 'Publicar una oferta clara en una página sencilla o WhatsApp Business, ofrecer 5 lugares piloto y medir cuántas personas realmente reservan o pagan.',
        },
        {
          key: 'C',
          text: 'Encuestar únicamente a tres familiares cercanos y asumir que el mercado nacional reaccionará igual.',
        },
        {
          key: 'D',
          text: 'Esperar doce meses a que la oferta sea perfecta antes de mostrársela a alguien.',
        },
      ],
      correctKey: 'B',
      explanation:
        'La validación temprana busca evidencia real de interés o pago con costo mínimo antes de comprometer capital elevado.',
    },
    {
      id: 'bi102-q03',
      moduleRef: 'Módulo 2',
      scenario:
        'Al completar el Lienzo de Propuesta de Valor, notas que tus clientes sienten frustración porque pierden dos horas cada semana organizando comprobantes fiscales, pero tu solución solo ofrece frases motivacionales.',
      question:
        '¿Qué falla en el encaje problema-solución de este proyecto?',
      options: [
        {
          key: 'A',
          text: 'Los aliviadores de frustraciones no resuelven el dolor concreto detectado en el perfil del cliente.',
        },
        {
          key: 'B',
          text: 'El nombre comercial tiene demasiadas vocales.',
        },
        {
          key: 'C',
          text: 'El Business Model Canvas solo debe llenarse cuando el negocio cumple cinco años.',
        },
        {
          key: 'D',
          text: 'No hace falta que la solución tenga relación con las tareas o frustraciones del cliente.',
        },
      ],
      correctKey: 'A',
      explanation:
        'El encaje real ocurre cuando los productos, aliviadores de frustraciones y creadores de alegrías responden directamente a tareas y dolores reales del segmento de clientes.',
    },
    {
      id: 'bi102-q04',
      moduleRef: 'Módulo 2',
      scenario:
        'Estás estructurando tu negocio con el Business Model Canvas de 9 bloques.',
      question:
        '¿Cuál es la relación correcta entre los bloques del lado derecho y los del lado izquierdo del lienzo?',
      options: [
        {
          key: 'A',
          text: 'El lado derecho refleja cómo entregas valor y generas ingresos (segmentos, relación, canales, fuentes de ingresos), y el izquierdo detalla lo necesario para operar y sus costos (actividades, recursos, socios y estructura de costos).',
        },
        {
          key: 'B',
          text: 'Los 9 bloques son únicamente para registrar cuentas bancarias e impuestos.',
        },
        {
          key: 'C',
          text: 'El bloque de propuesta de valor es opcional si ya tienes redes sociales.',
        },
        {
          key: 'D',
          text: 'Una vez escrito el lienzo, nunca debe modificarse aunque cambien los aprendizajes con clientes.',
        },
      ],
      correctKey: 'A',
      explanation:
        'El Business Model Canvas ofrece una vista integral y dinámica de cómo un emprendimiento crea, entrega y captura valor de forma sostenible.',
    },
    {
      id: 'bi102-q05',
      moduleRef: 'Módulo 3',
      scenario:
        'Un negocio digital vende un paquete de diseño a $400 MXN. Cada paquete tiene $150 MXN de costos variables y el negocio tiene $5 000 MXN de costos fijos mensuales (herramientas, internet y difusión básica).',
      question:
        '¿Cuál es el margen de contribución unitario y cuántas ventas mensuales necesita para alcanzar su punto de equilibrio?',
      options: [
        {
          key: 'A',
          text: 'Margen de contribución de $250 MXN por paquete y punto de equilibrio de 20 paquetes al mes.',
        },
        {
          key: 'B',
          text: 'Margen de contribución de $550 MXN por paquete y punto de equilibrio de 5 paquetes al mes.',
        },
        {
          key: 'C',
          text: 'Margen de contribución de $150 MXN por paquete y punto de equilibrio de 10 paquetes al mes.',
        },
        {
          key: 'D',
          text: 'No se puede calcular porque los negocios digitales no tienen costos fijos.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Margen de contribución = Precio ($400) - Costo variable ($150) = $250 MXN. Punto de equilibrio = Costos fijos ($5 000) / $250 = 20 ventas mensuales.',
    },
    {
      id: 'bi102-q06',
      moduleRef: 'Módulo 3',
      scenario:
        'Un emprendimiento registra buenas ventas en papel, pero cobra a 60 días mientras debe pagar a sus proveedores cada semana, quedándose sin efectivo disponible para operar.',
      question:
        '¿Qué herramienta financiera básica del Módulo 3 ayuda a anticipar y evitar esta crisis de liquidez?',
      options: [
        {
          key: 'A',
          text: 'El control de flujo de efectivo (entradas y salidas reales de dinero por fecha) y mantener separadas las finanzas personales de las del negocio.',
        },
        {
          key: 'B',
          text: 'Mezclar el dinero del negocio con la cuenta personal para no llevar registros.',
        },
        {
          key: 'C',
          text: 'Bajar los precios por debajo del costo variable para vender más unidades.',
        },
        {
          key: 'D',
          text: 'Ignorar las fechas de cobro mientras el número de seguidores crezca.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Vender no equivale a tener liquidez: monitorear el flujo de efectivo y separar cuentas personales de las del negocio previene quedarse sin capital operativo.',
    },
    {
      id: 'bi102-q07',
      moduleRef: 'Módulo 4',
      scenario:
        'Quieres lanzar tu primera versión de un servicio de talleres digitales para padres de familia con el menor riesgo posible.',
      question:
        '¿Qué define correctamente a un Producto Mínimo Viable (PMV) según el Módulo 4?',
      options: [
        {
          key: 'A',
          text: 'Un producto incompleto y descuidado que no resuelve nada, solo para cobrar rápido.',
        },
        {
          key: 'B',
          text: 'La versión más simple pero funcional y cuidada que entrega el valor central prometido y permite aprender de usuarios reales.',
        },
        {
          key: 'C',
          text: 'La versión final con todas las funciones avanzadas posibles tras dos años de desarrollo cerrado.',
        },
        {
          key: 'D',
          text: 'Un documento teórico que nunca se presenta a clientes reales.',
        },
      ],
      correctKey: 'B',
      explanation:
        'Un PMV combina «mínimo» (sin sobreingeniería) y «viable» (realmente útil y digno) para validar hipótesis en el mercado real con rapidez y bajo costo.',
    },
    {
      id: 'bi102-q08',
      moduleRef: 'Módulo 4',
      scenario:
        'Acabas de conseguir tus primeros clientes utilizando WhatsApp Business y una ficha local gratuita. Uno de ellos escribe con una duda sobre la entrega y otro señala un pequeño fallo.',
      question:
        '¿Cuál es la mejor respuesta en esta etapa temprana del emprendimiento?',
      options: [
        {
          key: 'A',
          text: 'Atender con rapidez, claridad y empatía, resolver el fallo de inmediato y documentar la retroalimentación para mejorar el servicio.',
        },
        {
          key: 'B',
          text: 'Ignorar la queja porque es solo un cliente entre varios.',
        },
        {
          key: 'C',
          text: 'Discutir con el cliente en público para demostrar autoridad.',
        },
        {
          key: 'D',
          text: 'Desactivar WhatsApp Business hasta automatizar todo con robots.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Los primeros clientes son fuente directa de aprendizaje y recomendación boca a boca; una atención cercana y resolutiva construye confianza y mejora el producto.',
    },
    {
      id: 'bi102-q09',
      moduleRef: 'Módulo 3',
      scenario:
        'Tu emprendimiento comienza a recibir ingresos recurrentes en México y clientes corporativos te solicitan factura fiscal.',
      question:
        '¿Cuál es la postura responsable frente a la formalidad inicial revisada en el Módulo 3?',
      options: [
        {
          key: 'A',
          text: 'Informarse sobre los esquemas fiscales vigentes (como el registro ante el SAT y regímenes para personas físicas), llevar registro ordenado de ingresos/gastos y consultar a un contador cuando el volumen lo requiera.',
        },
        {
          key: 'B',
          text: 'Emitir recibos inventados sin registro fiscal.',
        },
        {
          key: 'C',
          text: 'Posponer indefinidamente cualquier orden administrativo aunque el negocio ya facture de forma constante.',
        },
        {
          key: 'D',
          text: 'Asumir que los negocios digitales están exentos de toda obligación legal y fiscal.',
        },
      ],
      correctKey: 'A',
      explanation:
        'La formalidad progresiva y el orden contable protegen al emprendedor, abren acceso a clientes más grandes y permiten crecer de manera legal y sostenible.',
    },
    {
      id: 'bi102-q10',
      moduleRef: 'Módulo 5',
      scenario:
        'Al concluir tu plan de lanzamiento de 30 días, compruebas que las personas valoran mucho tu diagnóstico inicial gratuito, pero casi nadie compra el paquete anual costoso; en cambio, varios piden sesiones mensuales accesibles.',
      question:
        'Con base en el aprendizaje validado del Módulo 5, ¿qué decisión estratégica corresponde?',
      options: [
        {
          key: 'A',
          text: 'Iterar o pivotar el modelo de oferta/precio hacia el formato mensual validado por la demanda real y medir su retención.',
        },
        {
          key: 'B',
          text: 'Insistir exactamente en el mismo paquete anual sin cambios durante un año más.',
        },
        {
          key: 'C',
          text: 'Abandonar el proyecto de inmediato sin analizar qué sí funcionó.',
        },
        {
          key: 'D',
          text: 'Dejar de registrar datos para no desanimarse.',
        },
      ],
      correctKey: 'A',
      explanation:
        'El aprendizaje validado usa evidencia del mercado para decidir si perseverar, iterar ajustes o pivotar un componente del modelo (como el formato o precio) manteniendo lo que sí aporta valor.',
    },
  ],

  // =========================================================================
  // 7. AU-WR-101 — Creación de Novelas con Inteligencia Artificial
  // =========================================================================
  'NX-WR-101': [
    {
      id: 'wr101-q01',
      moduleRef: 'Módulo 1',
      scenario:
        'Un escritor novato tiene la idea vaga «una historia sobre una chica en una ciudad futurista», pero no sabe qué conflicto desencadena la trama ni qué está en juego.',
      question:
        'Según el Módulo 1, ¿qué necesita definir para convertir esa semilla narrativa en una premisa sólida?',
      options: [
        {
          key: 'A',
          text: 'Un protagonista concreto, un incidente detonante, un objetivo claro, un obstáculo central y las consecuencias si fracasa, junto con el género y tono prometidos al lector.',
        },
        {
          key: 'B',
          text: 'Un título de al menos quince palabras y una portada llamativa antes de pensar la historia.',
        },
        {
          key: 'C',
          text: 'Pedirle a la IA que genere 300 páginas de golpe sin darle dirección alguna.',
        },
        {
          key: 'D',
          text: 'Evitar cualquier conflicto para que todos los personajes vivan tranquilos.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Una premisa narrativa sólida articula personaje, conflicto, objetivo y riesgo, marcando la promesa de género y tono que sostendrá toda la novela.',
    },
    {
      id: 'wr101-q02',
      moduleRef: 'Módulo 2',
      scenario:
        'En el borrador de una novela, el protagonista siempre acierta, no tiene defectos ni contradicciones y resuelve cada problema sin esfuerzo.',
      question:
        '¿Qué elemento esencial del diseño de personajes del Módulo 2 falta para generar empatía y arco narrativo?',
      options: [
        {
          key: 'A',
          text: 'Tensión interna entre su deseo consciente, su necesidad profunda y una herida o vulnerabilidad que lo obligue a cambiar ante los obstáculos.',
        },
        {
          key: 'B',
          text: 'Describir el color exacto de toda su ropa al inicio de cada capítulo.',
        },
        {
          key: 'C',
          text: 'Darle poderes ilimitados para eliminar al antagonista en el capítulo 1.',
        },
        {
          key: 'D',
          text: 'Eliminar a todos los personajes secundarios de la trama.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Los personajes memorables tienen humanidad: un deseo externo, una necesidad interna, limitaciones y un arco de transformación impulsado por decisiones difíciles.',
    },
    {
      id: 'wr101-q03',
      moduleRef: 'Módulo 2',
      scenario:
        'En una novela de misterio realista ambientada en 1995, un personaje consulta repentinamente un teléfono inteligente moderno con redes sociales sin justificación en el mundo de la historia.',
      question:
        '¿Qué principio de construcción de escenarios del Módulo 2 se rompe?',
      options: [
        {
          key: 'A',
          text: 'La verosimilitud y coherencia interna del mundo narrativo (respetar las reglas, época y límites pactados con el lector).',
        },
        {
          key: 'B',
          text: 'La extensión mínima obligatoria de los diálogos.',
        },
        {
          key: 'C',
          text: 'El uso de la primera persona del plural.',
        },
        {
          key: 'D',
          text: 'La numeración romana de los capítulos.',
        },
      ],
      correctKey: 'A',
      explanation:
        'La verosimilitud depende de respetar las reglas internas y el contexto histórico o fantástico establecido; las incoherencias rompen el pacto de lectura.',
    },
    {
      id: 'wr101-q04',
      moduleRef: 'Módulo 3',
      scenario:
        'Al llegar al capítulo 8 de tu novela, te bloqueas y notas que la historia dio vueltas en círculo sin acercarse al clímax.',
      question:
        '¿Qué herramienta estructural del Módulo 3 ayuda a planificar el avance dramático y prevenir el estancamiento?',
      options: [
        {
          key: 'A',
          text: 'Una escaleta por capítulos y escenas que defina el propósito dramático, el conflicto y el cambio de estado de cada capítulo dentro del arco general.',
        },
        {
          key: 'B',
          text: 'Añadir diez páginas de descripciones del clima para alargar el texto.',
        },
        {
          key: 'C',
          text: 'Cambiar de género literario en cada capítulo sin avisar al lector.',
        },
        {
          key: 'D',
          text: 'Eliminar el conflicto principal para terminar más rápido.',
        },
      ],
      correctKey: 'A',
      explanation:
        'La escaleta ordena capítulos y escenas asegurando que cada tramo haga avanzar la trama o el arco del personaje con ritmo y tensión sostenida.',
    },
    {
      id: 'wr101-q05',
      moduleRef: 'Módulo 3',
      scenario:
        'Una escena está narrada desde un punto de vista en tercera persona limitada enfocada en Ana, pero de pronto el narrador revela pensamientos secretos de otros tres personajes presentes sin transición.',
      question:
        '¿Qué aspecto técnico de la narración necesita corregirse?',
      options: [
        {
          key: 'A',
          text: 'La consistencia del punto de vista (evitar saltos de cabeza injustificados dentro de la misma escena).',
        },
        {
          key: 'B',
          text: 'La eliminación total de verbos en pasado.',
        },
        {
          key: 'C',
          text: 'La sustitución de diálogos por listas numeradas.',
        },
        {
          key: 'D',
          text: 'El cambio de nombre de la protagonista en cada párrafo.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Mantener disciplina en el punto de vista elegido evita desorientar al lector y conserva la intimidad emocional de la escena.',
    },
    {
      id: 'wr101-q06',
      moduleRef: 'Módulo 4',
      scenario:
        'Estás utilizando una herramienta de IA como apoyo creativo para redactar tu novela.',
      question:
        '¿Cuál es la relación correcta entre el autor y la IA según el principio de criterio autoral del Módulo 4?',
      options: [
        {
          key: 'A',
          text: 'El autor mantiene el control creativo, la visión, la estructura y la voz propia, usando la IA como asistente para lluvia de ideas, exploración de alternativas o revisión guiada.',
        },
        {
          key: 'B',
          text: 'El autor delega todas las decisiones de trama y estilo a la IA y publica el primer borrador sin leerlo.',
        },
        {
          key: 'C',
          text: 'La IA debe reescribir toda la novela con un estilo neutro y genérico para borrar cualquier rasgo personal del autor.',
        },
        {
          key: 'D',
          text: 'Solo se puede usar la IA para contar el número de páginas.',
        },
      ],
      correctKey: 'A',
      explanation:
        'La IA es una herramienta de apoyo, nunca el sustituto de la mirada literaria: el criterio autoral dirige cada escena y preserva una voz genuina y reconocible.',
    },
    {
      id: 'wr101-q07',
      moduleRef: 'Módulo 4',
      scenario:
        'Quieres pedirle ayuda a un modelo de lenguaje para destrabar una escena tensa entre dos hermanos sin que produzca clichés ni cambie la personalidad de tus personajes.',
      question:
        '¿Qué elementos debe incluir un prompt narrativo efectivo?',
      options: [
        {
          key: 'A',
          text: 'Ficha breve de los personajes (objetivo y herida), contexto de la escena, tono, punto de vista, restricción de evitar clichés y solicitud de 3 opciones de giro para que tú elijas y reescribas.',
        },
        {
          key: 'B',
          text: '«Escribe una pelea dramática de hermanos que haga llorar a todos.»',
        },
        {
          key: 'C',
          text: '«Continúa mi novela desde donde creas conveniente, sorpréndeme.»',
        },
        {
          key: 'D',
          text: '«Usa todos los adjetivos posibles aunque contradigan los capítulos anteriores.»',
        },
      ],
      correctKey: 'A',
      explanation:
        'Aportar contexto narrativo, rasgos de personaje, tono y restricciones claras evita prosa genérica y mantiene al autor decidiendo la dirección dramática.',
    },
    {
      id: 'wr101-q08',
      moduleRef: 'Módulo 4',
      scenario:
        'Pides a la IA sugerencias de edición para un capítulo que ya escribiste, pero el resultado que devuelve suena frío, repetitivo y lleno de frases hechas que no se parecen a tu estilo.',
      question:
        '¿Cómo debes gestionar la revisión asistida para conservar tu voz propia?',
      options: [
        {
          key: 'A',
          text: 'Solicitar retroalimentación diagnóstica puntual (ritmo, repeticiones, claridad) en lugar de reescritura total, y aplicar manualmente los cambios con tu propio lenguaje.',
        },
        {
          key: 'B',
          text: 'Reemplazar tu texto original por la versión genérica sin revisarla.',
        },
        {
          key: 'C',
          text: 'Pedir que reescriba el capítulo cinco veces seguidas hasta borrar todo lo que escribiste.',
        },
        {
          key: 'D',
          text: 'Eliminar la fase de revisión para no alterar el primer borrador.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Usar la IA para detectar fallos de ritmo o incoherencias —mientras tú reescribes con tu cadencia y vocabulario— mejora la calidad técnica sin aplanar tu voz literaria.',
    },
    {
      id: 'wr101-q09',
      moduleRef: 'Módulo 5',
      scenario:
        'Has terminado el primer borrador completo de tu manuscrito y te preparas para la fase de edición.',
      question:
        '¿Qué orden de revisión integral recomienda el Módulo 5 para trabajar con mayor eficacia?',
      options: [
        {
          key: 'A',
          text: 'Primero revisión estructural (coherencia de trama, arcos, continuidad y ritmo), después corrección de estilo y diálogos, y por último corrección ortotipográfica fina.',
        },
        {
          key: 'B',
          text: 'Corregir únicamente comas en el capítulo 1 y publicar el manuscrito sin verificar si el final resuelve la trama.',
        },
        {
          key: 'C',
          text: 'Cambiar el orden de los capítulos al azar antes de leer el borrador completo.',
        },
        {
          key: 'D',
          text: 'Evitar releer el borrador porque la primera versión siempre es definitiva.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Revisar de lo macro (estructura y coherencia) a lo micro (estilo y ortografía) evita pulir frases en escenas que luego deberán reescribirse o eliminarse.',
    },
    {
      id: 'wr101-q10',
      moduleRef: 'Módulo 5',
      scenario:
        'Al preparar la publicación de tu novela asistida con herramientas de IA, consideras copiar el estilo y los personajes reconocibles de un autor vivo muy famoso y ocultar cualquier uso de herramientas si una plataforma pide declararlo.',
      question:
        '¿Qué principio de ética de autoría del Módulo 5 debes respetar?',
      options: [
        {
          key: 'A',
          text: 'Crear obra original sin plagiar personajes ni textos protegidos, asumir responsabilidad editorial íntegra sobre el manuscrito y respetar las políticas de transparencia de cada plataforma o convocatoria.',
        },
        {
          key: 'B',
          text: 'Imitar literalmente pasajes de autores famosos siempre que se cambien dos palabras por párrafo.',
        },
        {
          key: 'C',
          text: 'Omitir cualquier verificación de originalidad porque la IA nunca reproduce fragmentos similares.',
        },
        {
          key: 'D',
          text: 'Deslindarse de errores del libro argumentando que los escribió la herramienta.',
        },
      ],
      correctKey: 'A',
      explanation:
        'La ética autoral exige originalidad real, respeto a los derechos de autor, revisión humana responsable y cumplimiento transparente de las normas donde publiques tu obra.',
    },
  ],

  // =========================================================================
  // 8. AU-AV-101 — Creación de Videos con Inteligencia Artificial
  // =========================================================================
  'NX-AV-101': [
    {
      id: 'av101-q01',
      moduleRef: 'Módulo 1',
      scenario:
        'Un cliente cree que con una sola frase corta una herramienta de video con IA generará automáticamente un comercial perfecto de 3 minutos sin cortes, con texto exacto en pantalla y continuidad impecable.',
      question:
        'Según las capacidades reales y límites del video con IA estudiados en el Módulo 1, ¿qué expectativa realista debes plantearle?',
      options: [
        {
          key: 'A',
          text: 'El video con IA destaca en clips breves (de pocos segundos) que luego se dirigen, seleccionan y montan por planos en un editor, supervisando artefactos y texto en postproducción.',
        },
        {
          key: 'B',
          text: 'Un solo prompt siempre produce 3 minutos continuos sin errores anatómicos ni cambios de vestuario.',
        },
        {
          key: 'C',
          text: 'La IA hace innecesarios el guion, la edición y el diseño de sonido.',
        },
        {
          key: 'D',
          text: 'El video con IA solo sirve para grabar entrevistas en vivo en tiempo real.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Los generadores actuales operan mejor por clips cortos y controlados; el resultado profesional nace de combinar dirección creativa, generación iterativa y montaje tradicional.',
    },
    {
      id: 'av101-q02',
      moduleRef: 'Módulo 2',
      scenario:
        'Vas a producir un video corto con IA de 40 segundos para redes sociales explicando una historia visual.',
      question:
        '¿Por qué diseñar primero un guion breve y una escaleta plano por plano antes de abrir el generador ahorra créditos y mejora el resultado?',
      options: [
        {
          key: 'A',
          text: 'Porque define el gancho inicial, la duración estimada de cada toma y exactamente qué planos necesitas generar, evitando pruebas desordenadas sin hilo narrativo.',
        },
        {
          key: 'B',
          text: 'Porque las herramientas de video con IA rechazan prompts si no adjuntas un documento Word de 20 páginas.',
        },
        {
          key: 'C',
          text: 'Porque la escaleta genera la música automáticamente sin necesidad de montaje.',
        },
        {
          key: 'D',
          text: 'Porque elimina la necesidad de revisar la coherencia entre planos.',
        },
      ],
      correctKey: 'A',
      explanation:
        'La dirección creativa y la escaleta convierten la generación en un proceso intencional: cada clip cumple una función narrativa clara desde el gancho hasta el cierre.',
    },
    {
      id: 'av101-q03',
      moduleRef: 'Módulo 3',
      scenario:
        'En tu historia aparece una protagonista en cinco escenas distintas, pero al generarla solo con el texto «una mujer joven», en cada clip cambia por completo de rostro, edad, peinado y ropa.',
      question:
        '¿Qué estrategia del Módulo 3 resuelve eficazmente la consistencia visual del personaje?',
      options: [
        {
          key: 'A',
          text: 'Definir una ficha con rasgos visuales repetibles y concretos (edad, peinado, vestuario distintivo, paleta) y apoyarse en imágenes de referencia o keyframes coherentes (imagen a video).',
        },
        {
          key: 'B',
          text: 'Cambiar la descripción del personaje en cada plano para que el modelo sea más creativo.',
        },
        {
          key: 'C',
          text: 'Evitar usar imágenes de referencia y escribir prompts de máximo tres palabras.',
        },
        {
          key: 'D',
          text: 'Acelerar los clips al triple de velocidad para que el público no note el cambio de rostro.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Combinar descriptores visuales fijos con imágenes de referencia o fotogramas clave (image-to-video) mantiene reconocible al personaje y el entorno a lo largo de la secuencia.',
    },
    {
      id: 'av101-q04',
      moduleRef: 'Módulo 3',
      scenario:
        'Generas una secuencia donde el plano 1 tiene estética cinematográfica realista con luz cálida de atardecer, el plano 2 parece caricatura 2D y el plano 3 es neón nocturno sin motivo narrativo.',
      question:
        '¿Qué elemento de dirección artística del Módulo 3 faltó fijar antes de generar los clips?',
      options: [
        {
          key: 'A',
          text: 'Una guía coherente de estilo visual, paleta cromática e iluminación compartida en todos los prompts y referencias de la escena.',
        },
        {
          key: 'B',
          text: 'El nombre del archivo MP4 final.',
        },
        {
          key: 'C',
          text: 'El número de hashtags en la publicación.',
        },
        {
          key: 'D',
          text: 'Subir la resolución de exportación a 8K sin cambiar los clips.',
        },
      ],
      correctKey: 'A',
      explanation:
        'La coherencia de ambiente, paleta, textura e iluminación une los clips individuales en una sola obra audiovisual creíble.',
    },
    {
      id: 'av101-q05',
      moduleRef: 'Módulo 4',
      scenario:
        'Al escribir un prompt de movimiento para un clip de 5 segundos, pides simultáneamente: «cámara dando giro de 360 grados, personaje corriendo, explotando un edificio, cambiando de día a noche y leyendo una carta con texto legible».',
      question:
        '¿Por qué ese prompt suele generar deformaciones y caos visual, y cómo debe mejorarse?',
      options: [
        {
          key: 'A',
          text: 'Satura al modelo con demasiadas acciones simultáneas; conviene describir una acción principal clara, un movimiento de cámara sencillo y la atmósfera lumínica por clip.',
        },
        {
          key: 'B',
          text: 'Porque le faltaron al menos tres acciones adicionales para llenar los 5 segundos.',
        },
        {
          key: 'C',
          text: 'Porque los modelos de video con IA no admiten indicaciones de movimiento de cámara.',
        },
        {
          key: 'D',
          text: 'Porque el texto debe escribirse únicamente con signos de exclamación.',
        },
      ],
      correctKey: 'A',
      explanation:
        'En video generativo, menos es más por plano: una acción principal definida + un movimiento de cámara controlado + iluminación clara producen resultados mucho más estables.',
    },
    {
      id: 'av101-q06',
      moduleRef: 'Módulo 4',
      scenario:
        'Revisando los clips generados notas que en uno las manos tienen dedos deformados al final del segundo 4 y en otro un objeto del fondo se derrite brevemente.',
      question:
        '¿Cuál es la práctica correcta de control de calidad y curaduría de clips del Módulo 4?',
      options: [
        {
          key: 'A',
          text: 'Descartar la parte defectuosa recortando los segundos limpios si sirven, o regenerar el plano con un prompt/keyframe ajustado, organizando solo las tomas aprobadas.',
        },
        {
          key: 'B',
          text: 'Dejar todos los artefactos en el video final porque la audiencia nunca observa los detalles.',
        },
        {
          key: 'C',
          text: 'Difuminar todo el video por completo para esconder los fallos.',
        },
        {
          key: 'D',
          text: 'Publicar la primera generación siempre sin revisarla en pantalla grande.',
        },
      ],
      correctKey: 'A',
      explanation:
        'El control de calidad revisa manos, rostros, física y coherencia: se recortan los tramos utilizables o se regeneran las tomas con artefactos antes del montaje final.',
    },
    {
      id: 'av101-q07',
      moduleRef: 'Módulo 5',
      scenario:
        'Tienes 12 clips aprobados de 4 segundos cada uno, pero al pegarlos uno tras otro sin edición, el video se siente lento, mudo y sin emoción.',
      question:
        '¿Qué elementos de postproducción del Módulo 5 transforman esos clips aislados en una pieza audiovisual envolvente?',
      options: [
        {
          key: 'A',
          text: 'Ajustar el ritmo de corte al relato, añadir narración clara, música con licencia y diseño sonoro sutil (ambientes y efectos) más textos o subtítulos limpios añadidos en el editor.',
        },
        {
          key: 'B',
          text: 'Dejar los clips sin sonido ni ritmo porque el video con IA se entiende solo.',
        },
        {
          key: 'C',
          text: 'Pedir al generador de IA que incruste párrafos largos de texto dentro de la imagen generada.',
        },
        {
          key: 'D',
          text: 'Aplicar diez filtros de color distintos en cada clip para que ninguno coincida.',
        },
      ],
      correctKey: 'A',
      explanation:
        'El montaje rítmico, el diseño sonoro (voz, música, ambientes) y los textos/subtítulos agregados en el editor son los que dan cohesión emocional y acabado profesional.',
    },
    {
      id: 'av101-q08',
      moduleRef: 'Módulo 5',
      scenario:
        'Debes entregar el mismo proyecto audiovisual con IA en dos versiones: una para Shorts/Reels/TikTok y otra para YouTube o pantalla de escritorio.',
      question:
        '¿Qué formatos de relación de aspecto y precaución visual debes aplicar al exportar?',
      options: [
        {
          key: 'A',
          text: 'Vertical 9:16 para plataformas móviles cortas y horizontal 16:9 para YouTube, cuidando reencuadre del sujeto y zonas seguras para que la interfaz no tape subtítulos.',
        },
        {
          key: 'B',
          text: 'Estirar el video 16:9 verticalmente hasta llenar 9:16 aunque los personajes se deformen.',
        },
        {
          key: 'C',
          text: 'Usar únicamente formato cuadrado 1:1 para todas las plataformas sin revisar márgenes.',
        },
        {
          key: 'D',
          text: 'Omitir los subtítulos en la versión vertical para ahorrar tiempo.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Cada formato (9:16 vertical y 16:9 horizontal) exige composición pensada y respeto por las zonas seguras de botones y subtítulos accesibles.',
    },
    {
      id: 'av101-q09',
      moduleRef: 'Módulo 4',
      scenario:
        'Has generado 30 variaciones de 6 escenas durante dos tardes y ahora no sabes cuál archivo corresponde a qué toma del guion.',
      question:
        '¿Qué práctica operativa del Módulo 4 previene esta pérdida de control?',
      options: [
        {
          key: 'A',
          text: 'Nombrar y clasificar los clips por escena, plano y versión (ej. E02_P01_v2_ok.mp4) junto con un registro breve de los prompts y semillas que funcionaron.',
        },
        {
          key: 'B',
          text: 'Conservar los nombres automáticos aleatorios y mezclar borradores con tomas aprobadas.',
        },
        {
          key: 'C',
          text: 'Borrar todos los prompts usados para no poder replicar el estilo.',
        },
        {
          key: 'D',
          text: 'Importar las 30 variaciones juntas a la línea de tiempo sin revisarlas.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Una nomenclatura clara por escena/plano y un registro de prompts efectivos agilizan el montaje y permiten regenerar tomas coherentes si se necesitan ajustes.',
    },
    {
      id: 'av101-q10',
      moduleRef: 'Módulo 1',
      scenario:
        'Alguien te propone crear con IA un video hiperrealista usando el rostro y la voz de una persona real sin su consentimiento para simular que recomienda un producto.',
      question:
        'Según los criterios éticos y de uso responsable del video con IA, ¿cómo debes proceder?',
      options: [
        {
          key: 'A',
          text: 'Rechazarlo: no se debe suplantar identidad, imagen ni voz de personas reales sin consentimiento expreso, y conviene ser transparente cuando el contenido audiovisual es sintético.',
        },
        {
          key: 'B',
          text: 'Producirlo igualmente si el video dura menos de 15 segundos.',
        },
        {
          key: 'C',
          text: 'Hacerlo sin permiso siempre que se cambie el color de la camisa.',
        },
        {
          key: 'D',
          text: 'Publicarlo afirmando que fue una grabación real para generar más ventas.',
        },
      ],
      correctKey: 'A',
      explanation:
        'El uso ético del video con IA protege los derechos de imagen y voz, rechaza la suplantación engañosa (deepfakes sin consentimiento) y promueve la transparencia con la audiencia.',
    },
  ],
};

function shuffleArrayCrypto<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = crypto.randomInt(0, i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

/**
 * Construye una instancia mezclada (preguntas y opciones aleatorizadas por intento)
 * SIN incluir claves de respuesta ni explicaciones.
 */
export function buildShuffledFinalQuizForClient(
  courseCode: CollectionCourseCode
): PublicFinalQuizQuestion[] {
  const bank = FINAL_QUIZ_BANK[courseCode];
  const shuffledQuestions = shuffleArrayCrypto(bank);
  return shuffledQuestions.map((q) => ({
    id: q.id,
    moduleRef: q.moduleRef,
    scenario: q.scenario,
    question: q.question,
    options: shuffleArrayCrypto(q.options).map((opt) => ({
      key: opt.key,
      text: opt.text,
    })),
  }));
}

/**
 * Califica en el servidor el envío de las 10 respuestas del cuestionario final.
 * Exige las 10 respuestas completas con claves válidas (A/B/C/D) y calcula
 * aprobación estrictamente con >= 7/10 (70 %).
 */
export function gradeFinalQuizAnswers(
  courseCode: CollectionCourseCode,
  rawAnswers: unknown
): { ok: true; result: FinalQuizGradingResult } | { ok: false; code: string; error: string } {
  const bank = FINAL_QUIZ_BANK[courseCode];
  if (!bank || bank.length !== FINAL_QUIZ_TOTAL_QUESTIONS) {
    return {
      ok: false,
      code: 'QUIZ_UNAVAILABLE',
      error: 'El cuestionario final de este programa no está disponible en este momento.',
    };
  }

  if (!rawAnswers || typeof rawAnswers !== 'object' || Array.isArray(rawAnswers)) {
    return {
      ok: false,
      code: 'INCOMPLETE_QUIZ',
      error: `Debes responder las ${FINAL_QUIZ_TOTAL_QUESTIONS} preguntas del cuestionario final antes de enviarlo.`,
    };
  }

  const answerMap = rawAnswers as Record<string, unknown>;
  const items: GradedFinalQuizItem[] = [];
  let correctCount = 0;

  for (const q of bank) {
    const rawVal = answerMap[q.id];
    const selected =
      typeof rawVal === 'string' ? rawVal.trim().toUpperCase() : '';
    if (selected !== 'A' && selected !== 'B' && selected !== 'C' && selected !== 'D') {
      return {
        ok: false,
        code: 'INCOMPLETE_QUIZ',
        error: `Te falta responder una o más preguntas. Completa las ${FINAL_QUIZ_TOTAL_QUESTIONS} preguntas antes de enviar.`,
      };
    }

    const selectedOpt = q.options.find((o) => o.key === selected);
    const correctOpt = q.options.find((o) => o.key === q.correctKey);
    const isCorrect = selected === q.correctKey;
    if (isCorrect) correctCount += 1;

    items.push({
      questionId: q.id,
      moduleRef: q.moduleRef,
      scenario: q.scenario,
      question: q.question,
      selectedKey: selected,
      selectedText: selectedOpt?.text ?? '',
      correctKey: q.correctKey,
      correctText: correctOpt?.text ?? '',
      isCorrect,
      explanation: q.explanation,
    });
  }

  const scorePercent = Math.round((correctCount / FINAL_QUIZ_TOTAL_QUESTIONS) * 100);
  const passed = correctCount >= FINAL_QUIZ_MIN_PASSING_CORRECT;

  return {
    ok: true,
    result: {
      courseCode,
      officialCode: OFFICIAL_AU_CODES[courseCode],
      quizVersion: FINAL_QUIZ_VERSION,
      totalQuestions: FINAL_QUIZ_TOTAL_QUESTIONS,
      correctCount,
      incorrectCount: FINAL_QUIZ_TOTAL_QUESTIONS - correctCount,
      scorePercent,
      passingScorePercent: FINAL_QUIZ_MIN_PASSING_PERCENT,
      passingMinCorrect: FINAL_QUIZ_MIN_PASSING_CORRECT,
      passed,
      items,
    },
  };
}
