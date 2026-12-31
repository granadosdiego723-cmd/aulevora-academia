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
 * 13 programas × 10 preguntas aplicadas y basadas en el contenido real de cada programa.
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
  // 2. AU-NV-101 — Producción de Micro-Novelas y Series Virales con IA
  // =========================================================================
  'NX-NV-101': [
    {
      id: 'nv101-q01',
      moduleRef: 'Módulo 1',
      scenario: 'Quieres crear una micro-novela viral que retenga audiencia capítulo tras capítulo sin parecer un clip suelto.',
      question: '¿Qué combinación narrativa construye mejor el universo de una novela costumbrista/surrealista?',
      options: [
        { key: 'A', text: '2 a 3 arquetipos opuestos en 1 a 2 locaciones fijas cotidianas viviendo un conflicto absurdo.' },
        { key: 'B', text: 'Cambiar de protagonistas y país cada 5 segundos.' },
        { key: 'C', text: 'Evitar conflictos y usar únicamente paisajes vacíos.' },
        { key: 'D', text: 'Mostrar solo un logotipo girando 30 segundos.' },
      ],
      correctKey: 'A',
      explanation: 'Pocas locaciones y arquetipos contrastados generan reconocimiento instantáneo y hábito episódico.',
    },
    {
      id: 'nv101-q02',
      moduleRef: 'Módulo 1',
      scenario: 'El episodio piloto empieza con 6 segundos de saludo lento y el público abandona antes de entender la historia.',
      question: '¿Qué fórmula corrige los primeros 3 segundos?',
      options: [
        { key: 'A', text: 'Premisa clara en 3 s + conflicto inmediato + corte en suspenso (cliffhanger) al cierre.' },
        { key: 'B', text: 'Créditos iniciales más largos con música suave.' },
        { key: 'C', text: 'Explicar la biografía de los personajes desde su infancia.' },
        { key: 'D', text: 'Dejar la pantalla en negro los primeros 4 segundos.' },
      ],
      correctKey: 'A',
      explanation: 'Entrar directo al conflicto detiene el scroll y da sentido a la Parte 2.',
    },
    {
      id: 'nv101-q03',
      moduleRef: 'Módulo 2',
      scenario: 'En el Plano 2 tu protagonista cambia de rostro y su mandil azul se vuelve rojo brillante.',
      question: '¿Qué herramienta de continuidad faltó antes de generar las escenas?',
      options: [
        { key: 'A', text: 'Hoja de personaje (Character Sheet) con vestuario ancla y referencias de personaje/estilo bloqueadas.' },
        { key: 'B', text: 'Subir el volumen de los subtítulos.' },
        { key: 'C', text: 'Cambiar la orientación de vertical a cuadrada.' },
        { key: 'D', text: 'Quitar toda descripción de iluminación.' },
      ],
      correctKey: 'A',
      explanation: 'Las referencias fijas y el vestuario ancla mantienen identidad constante entre tomas y capítulos.',
    },
    {
      id: 'nv101-q04',
      moduleRef: 'Módulo 2',
      scenario: 'Tus imágenes de una cocina rústica parecen de plástico perfecto en lugar de grabadas con cámara real.',
      question: '¿Qué ajuste en el prompt devuelve fotorrealismo 9:16?',
      options: [
        { key: 'A', text: 'Describir luz natural o doméstica lateral, textura real de piel/paredes y encuadre de cámara cotidiana.' },
        { key: 'B', text: 'Pedir simetría perfecta y piel ultra lisa brillante.' },
        { key: 'C', text: 'Eliminar el contexto de la habitación.' },
        { key: 'D', text: 'Usar únicamente colores neón saturados.' },
      ],
      correctKey: 'A',
      explanation: 'Las imperfecciones cotidianas y la luz coherente eliminan el aspecto artificial.',
    },
    {
      id: 'nv101-q05',
      moduleRef: 'Módulo 3',
      scenario: 'Un diálogo escrito con IA suena rígido y como traducción literal del inglés.',
      question: '¿Cómo lo vuelves natural para una audiencia hispanohablante?',
      options: [
        { key: 'A', text: 'Acortando frases y usando modismos cotidianos coherentes con la edad y región del personaje.' },
        { key: 'B', text: 'Agregando tecnicismos formales en cada oración.' },
        { key: 'C', text: 'Multiplicando el texto al triple de extensión.' },
        { key: 'D', text: 'Dejando el texto en inglés sin subtítulos.' },
      ],
      correctKey: 'A',
      explanation: 'El habla breve y con giro local auténtico vende el humor y la cercanía emocional.',
    },
    {
      id: 'nv101-q06',
      moduleRef: 'Módulo 3',
      scenario: 'Necesitas detonar el conflicto en pocos segundos sin narrador explicativo.',
      question: '¿Qué disparador visual funciona de inmediato en una micro-novela costumbrista?',
      options: [
        { key: 'A', text: 'Una tele vieja anunciando una «Noticia de Última Hora» disparatada o una visita sobrenatural en plena cena.' },
        { key: 'B', text: 'Una diapositiva llena de texto pequeño.' },
        { key: 'C', text: 'Un silencio visual de 25 segundos.' },
        { key: 'D', text: 'Un párrafo de advertencia técnica al inicio.' },
      ],
      correctKey: 'A',
      explanation: 'El contraste absurdo dentro de un entorno cotidiano dispara curiosidad instantánea.',
    },
    {
      id: 'nv101-q07',
      moduleRef: 'Módulo 4',
      scenario: 'En un clip Image-to-Video de 4 segundos, un personaje tiene una mano extra en el último segundo.',
      question: '¿Cómo rescatas la toma sin gastar créditos innecesarios?',
      options: [
        { key: 'A', text: 'Recortando el tramo defectuoso en edición y cubriendo con un plano de reacción.' },
        { key: 'B', text: 'Publicándola así y ocultando los comentarios.' },
        { key: 'C', text: 'Repitiendo el mismo prompt caótico diez veces.' },
        { key: 'D', text: 'Borrando todo el proyecto.' },
      ],
      correctKey: 'A',
      explanation: 'Cortar en el mejor fotograma y pasar a reacción es técnica profesional y ahorra presupuesto.',
    },
    {
      id: 'nv101-q08',
      moduleRef: 'Módulo 5',
      scenario: 'Necesitas que Doña Martha conserve exactamente el sarcasmo y la pausa cómica que grabaste con tu celular.',
      question: '¿Qué técnica de voz es la más adecuada?',
      options: [
        { key: 'A', text: 'Speech-to-Speech (STS), transformando tu grabación en el timbre fijo del personaje.' },
        { key: 'B', text: 'Text-to-Speech plano sin dirección.' },
        { key: 'C', text: 'Eliminar el audio y dejar solo música alta.' },
        { key: 'D', text: 'Acelerar la voz al doble.' },
      ],
      correctKey: 'A',
      explanation: 'STS preserva ritmo, acento e intención actoral humana.',
    },
    {
      id: 'nv101-q09',
      moduleRef: 'Módulo 5',
      scenario: 'Al sincronizar labios en una discusión, dos personajes hablan en el mismo encuadre y el lip-sync falla.',
      question: '¿Qué decisión resuelve el problema?',
      options: [
        { key: 'A', text: 'Dividir en plano-contraplano con un solo hablante visible por clip.' },
        { key: 'B', text: 'Subir la música para ocultar los errores.' },
        { key: 'C', text: 'Reducir la resolución a 360p.' },
        { key: 'D', text: 'Añadir un tercer hablante al fondo.' },
      ],
      correctKey: 'A',
      explanation: 'Un solo hablante por plano evita que el modelo confunda rostros y bocas.',
    },
    {
      id: 'nv101-q10',
      moduleRef: 'Módulo 6',
      scenario: 'Publicas la Parte 1 de una micro-novela fotorrealista generada con IA en TikTok y Reels.',
      question: '¿Qué paquete de publicación respeta retención, interfaz y transparencia?',
      options: [
        { key: 'A', text: 'Cortes J/L, subtítulos en zona segura 9:16, Playlist «Parte 1 / Parte 2» y etiqueta de contenido IA/C2PA.' },
        { key: 'B', text: 'Subtítulos tapados por botones, sin numeración y ocultando el uso de IA.' },
        { key: 'C', text: 'Pausas muertas largas entre diálogos y música comercial sin licencia.' },
        { key: 'D', text: 'Subir 10 episodios de golpe y desaparecer meses.' },
      ],
      correctKey: 'A',
      explanation: 'Fluidez J/L, zona segura, playlists y transparencia C2PA consolidan audiencias fieles y sostenibles.',
    },
  ],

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
  // 4. AU-EV-101 — Fotografía Digital: Técnica, Composición y Revelado Profesional
  // =========================================================================
  'NX-EV-101': [
    {
      id: 'ev101-q01',
      moduleRef: 'Módulo 1',
      scenario: 'Fotografías a un ciclista en movimiento en un día soleado, pero en la toma de prueba aparece barrido aunque el cielo está bien expuesto.',
      question: '¿Qué ajuste principal del Triángulo de Exposición congela al ciclista con nitidez?',
      options: [
        { key: 'A', text: 'Subir la velocidad de obturación (ej. 1/1000 s) con enfoque continuo AF-C y compensar abriendo el diafragma o subiendo ligeramente el ISO.' },
        { key: 'B', text: 'Bajar la velocidad de obturación a 1/15 s y activar AF-S.' },
        { key: 'C', text: 'Cerrar el diafragma a f/22 sin tocar la velocidad.' },
        { key: 'D', text: 'Cambiar el archivo de RAW a JPEG pequeño.' },
      ],
      correctKey: 'A',
      explanation: 'La velocidad de obturación controla el movimiento (1/1000 s congela acción rápida) y AF-C actualiza el foco mientras el sujeto avanza.',
    },
    {
      id: 'ev101-q02',
      moduleRef: 'Módulo 1',
      scenario: 'En una toma exterior con ropa blanca, la gráfica del histograma choca contra el borde derecho formando un pico cortado.',
      question: '¿Qué indica ese histograma y cómo debes responder antes del siguiente disparo?',
      options: [
        { key: 'A', text: 'Hay altas luces quemadas sin detalle recuperable; debes reducir la exposición (subiendo velocidad, cerrando apertura o bajando ISO) hasta despegar la curva del borde derecho.' },
        { key: 'B', text: 'La foto está demasiado oscura y debes subir el ISO al doble.' },
        { key: 'C', text: 'El lente está sucio y debes cambiar a blanco y negro.' },
        { key: 'D', text: 'El enfoque manual está desactivado.' },
      ],
      correctKey: 'A',
      explanation: 'El borde derecho representa blanco puro sin información; proteger las altas luces al exponer preserva texturas irrecuperables.',
    },
    {
      id: 'ev101-q03',
      moduleRef: 'Módulo 2',
      scenario: 'Al hacer un retrato de busto a 35 cm con el lente gran angular (24 mm), el rostro se deforma y los rasgos centrales parecen agrandados.',
      question: '¿Qué cambio óptico y de posición produce proporciones naturales y mejor separación de fondo?',
      options: [
        { key: 'A', text: 'Alejarte del sujeto y cambiar a una distancia focal normal o teleobjetivo corto (50–85 mm en cámara o 2x/3x en celular).' },
        { key: 'B', text: 'Acercarte aún más con un lente ultra gran angular de 14 mm.' },
        { key: 'C', text: 'Subir el balance de blancos a 9000K.' },
        { key: 'D', text: 'Activar el flash frontal del equipo.' },
      ],
      correctKey: 'A',
      explanation: 'Alejarte y usar 50–85 mm reduce la distorsión de perspectiva, comprime el fondo y respeta las proporciones faciales.',
    },
    {
      id: 'ev101-q04',
      moduleRef: 'Módulo 2',
      scenario: 'Revisas una serie de retratos de cuerpo medio y notas que las fotos se sienten incómodas porque el borde inferior corta justo en las muñecas y rodillas, además de un horizonte caído.',
      question: '¿Qué regla de encuadre corrige ambos errores desde el visor?',
      options: [
        { key: 'A', text: 'Nivelar el horizonte con la cuadrícula de cámara y reencuadrar evitando cortes sobre articulaciones (cortando a mitad de antebrazo, cintura o muslo).' },
        { key: 'B', text: 'Desenfocar toda la foto con obturación lenta.' },
        { key: 'C', text: 'Disparar exclusivamente en formato cuadrado sin revisar bordes.' },
        { key: 'D', text: 'Subir el contraste al 100 % en revelado.' },
      ],
      correctKey: 'A',
      explanation: 'Evitar amputaciones visuales en articulaciones y nivelar el horizonte en cámara eleva de inmediato la armonía del encuadre.',
    },
    {
      id: 'ev101-q05',
      moduleRef: 'Módulo 3',
      scenario: 'Fotografías a una artesana en interior con una sola ventana grande sin sol directo, pero el lado opuesto de su rostro queda demasiado oscuro.',
      question: '¿Qué solución económica y efectiva suaviza las sombras manteniendo volumen tridimensional?',
      options: [
        { key: 'A', text: 'Ubicar a la artesana a 45° de la ventana y colocar un rebotador blanco (o cartulina blanca) del lado de sombra para rellenar con luz suave.' },
        { key: 'B', text: 'Colocarla de espaldas a la ventana y disparar el flash directo integrado.' },
        { key: 'C', text: 'Alejarla al rincón más oscuro y subir el ISO a 25600.' },
        { key: 'D', text: 'Mezclar un foco amarillo del techo con luz fría sin ajustar balance de blancos.' },
      ],
      correctKey: 'A',
      explanation: 'La ventana lateral a 45° ofrece luz suave y direccional; el rebotador blanco levanta las sombras sin perder el volumen natural.',
    },
    {
      id: 'ev101-q06',
      moduleRef: 'Módulo 3',
      scenario: 'En una sesión nocturna dentro de un restaurante con lámparas cálidas (~3000K), tus fotos en balance de blancos automático salen con tonos distintos entre sí y piel demasiado naranja.',
      question: '¿Cuál es el ajuste correcto de color en cámara?',
      options: [
        { key: 'A', text: 'Fijar un Balance de Blancos manual en Kelvin acorde a la luz (aprox. 3000–3400K) y capturar en RAW para mantener uniformidad en toda la sesión.' },
        { key: 'B', text: 'Cambiar el Balance de Blancos a Sombra (7500K) para añadir más naranja.' },
        { key: 'C', text: 'Desactivar el enfoque automático.' },
        { key: 'D', text: 'Bajar la calidad a JPEG básico.' },
      ],
      correctKey: 'A',
      explanation: 'Bajar el valor Kelvin compensa la calidez del tungsteno y fijarlo evita saltos cromáticos entre fotos consecutivas.',
    },
    {
      id: 'ev101-q07',
      moduleRef: 'Módulo 4',
      scenario: 'Debes fotografiar una taza de cerámica artesanal para tienda online, pero a f/1.8 el asa delantera queda nítida y el logotipo central sale borroso.',
      question: '¿Qué configuración de género de producto resuelve la nitidez sin introducir ruido?',
      options: [
        { key: 'A', text: 'Cerrar el diafragma a f/8–f/11, usar trípode o apoyo estable, temporizador de 2 s e ISO 100 con luz lateral difusa.' },
        { key: 'B', text: 'Abrir más el diafragma a f/1.2 y disparar a mano alzada.' },
        { key: 'C', text: 'Subir el ISO a 12800 para compensar la falta de trípode.' },
        { key: 'D', text: 'Activar enfoque continuo AF-C aunque la taza esté inmóvil.' },
      ],
      correctKey: 'A',
      explanation: 'En producto, f/8–f/11 garantiza profundidad de campo en todo el objeto y el trípode permite ISO base con máxima nitidez.',
    },
    {
      id: 'ev101-q08',
      moduleRef: 'Módulo 5',
      scenario: 'Disparaste un paisaje al atardecer con cielo brillante y rocas en sombra y quieres rescatar detalle en ambas zonas sin degradar la imagen.',
      question: '¿Qué formato de captura y flujo de revelado no destructivo te dan mayor margen?',
      options: [
        { key: 'A', text: 'Captura en RAW/DNG y revelado ordenado en Lightroom, Darktable o Snapseed: balance de blancos, exposición, altas luces/sombras, curva suave y HSL.' },
        { key: 'B', text: 'Captura en JPEG comprimido y aplicar tres filtros automáticos seguidos.' },
        { key: 'C', text: 'Sobrescribir el archivo original con capturas de pantalla.' },
        { key: 'D', text: 'Subir saturación y claridad al +100 % antes de revisar exposición.' },
      ],
      correctKey: 'A',
      explanation: 'El archivo RAW de 12–14 bits conserva rango dinámico real para recuperar cielo y sombras sin romper degradados.',
    },
    {
      id: 'ev101-q09',
      moduleRef: 'Módulo 5',
      scenario: 'Entregas la misma serie fotográfica para dos destinos: publicación en Instagram/web y ampliación impresa en papel fino.',
      question: '¿Qué configuración de exportación corresponde a cada destino?',
      options: [
        { key: 'A', text: 'Para web/Instagram: JPEG en perfil sRGB (1080–2048 px lado largo, nitidez de pantalla); para impresión: máxima resolución a 300 PPI sin compresión agresiva.' },
        { key: 'B', text: 'Para web: TIFF en ProPhoto RGB de 80 MB; para impresión: 72 PPI comprimido por WhatsApp.' },
        { key: 'C', text: 'Enviar directamente el archivo RAW sin revelar a redes sociales.' },
        { key: 'D', text: 'Exportar ambos en GIF de 256 colores.' },
      ],
      correctKey: 'A',
      explanation: 'sRGB evita desplazamientos de color en pantallas y navegadores, mientras que 300 PPI a resolución completa asegura nitidez en papel.',
    },
    {
      id: 'ev101-q10',
      moduleRef: 'Módulo 6',
      scenario: 'Acabas de concluir tu proyecto final con 160 archivos RAW y deseas armar tu portafolio profesional protegiendo tu trabajo a largo plazo.',
      question: '¿Qué combinación de curaduría, respaldo y autoría sigue el estándar profesional?',
      options: [
        { key: 'A', text: 'Respaldar con la regla 3-2-1, incrustar metadatos IPTC de autoría y hacer culling en 2 pasadas para presentar una serie coherente de 5 a 8 fotografías fuertes.' },
        { key: 'B', text: 'Formatear la tarjeta SD antes de respaldar y publicar las 160 fotos sin selección.' },
        { key: 'C', text: 'Mezclar 5 estilos de color opuestos y cubrir el centro de cada foto con una marca de agua gigante.' },
        { key: 'D', text: 'Guardar únicamente una copia comprimida en la galería del teléfono.' },
      ],
      correctKey: 'A',
      explanation: 'La regla 3-2-1 previene pérdidas, los metadatos IPTC documentan autoría limpia y el culling riguroso garantiza un portafolio memorable.',
    },
  ],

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
  // 7. AU-WR-101 — Escritura de Novelas de Ficción con Inteligencia Artificial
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
      moduleRef: 'Módulo 6',
      scenario:
        'Al preparar la publicación de tu novela asistida con herramientas de IA, consideras copiar el estilo y los personajes reconocibles de un autor vivo muy famoso y ocultar cualquier uso de herramientas si una plataforma pide declararlo.',
      question:
        '¿Qué principio de ética de autoría del Módulo 6 debes respetar?',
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
      moduleRef: 'Módulo 6',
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

  // =========================================================================
  // 8. AU-LR-101 — Literatura y Redacción Creativa con Inteligencia Artificial
  // =========================================================================
  'NX-LR-101': [
    {
      id: 'lr101-q01',
      moduleRef: 'Módulo 2',
      scenario:
        'Al leer un fragmento literario para un taller de análisis, un compañero afirma que «interpretar una obra significa adivinar literalmente qué desayunó el autor ese día».',
      question:
        'Según los fundamentos de lectura crítica y análisis literario del Módulo 2, ¿qué enfoque profesional corresponde aplicar?',
      options: [
        {
          key: 'A',
          text: 'Analizar la obra a partir de evidencia textual: género, voz narrativa o poética, estructura, lenguaje figurado, contexto histórico e intención comunicativa.',
        },
        {
          key: 'B',
          text: 'Ignorar por completo el texto y repetir únicamente una biografía breve del autor.',
        },
        {
          key: 'C',
          text: 'Reducir la lectura crítica a decir si la obra gustó o no gustó en una sola palabra.',
        },
        {
          key: 'D',
          text: 'Sustituir la lectura directa de la obra por un resumen genérico sin citar pasajes.',
        },
      ],
      correctKey: 'A',
      explanation:
        'El análisis literario riguroso se sostiene en evidencia verificable dentro del texto y en su diálogo con el género y el contexto cultural.',
    },
    {
      id: 'lr101-q02',
      moduleRef: 'Módulo 1',
      scenario:
        'Debes clasificar tres textos distintos para una antología escolar: un soneto de tono elegíaco, un cuento breve con conflicto y desenlace, y un ensayo argumentativo sobre lectura digital.',
      question:
        '¿Qué clasificación por género literario y función dominante del lenguaje es la correcta?',
      options: [
        {
          key: 'A',
          text: 'El soneto pertenece al género lírico, el cuento al género narrativo y el ensayo al género ensayístico o didáctico-argumentativo.',
        },
        {
          key: 'B',
          text: 'Los tres pertenecen obligatoriamente al género dramático porque utilizan signos de puntuación.',
        },
        {
          key: 'C',
          text: 'El ensayo pertenece al género lírico porque expresa ideas del autor.',
        },
        {
          key: 'D',
          text: 'El cuento breve y el soneto son idénticos porque ambos pueden ocupar una sola página.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Distinguir los grandes géneros (lírico, narrativo, dramático y ensayístico) permite reconocer sus convenciones, recursos expresivos y expectativas de lectura.',
    },
    {
      id: 'lr101-q03',
      moduleRef: 'Módulo 3',
      scenario:
        'Estás redactando un cuento breve de 900 palabras, pero en los primeros tres párrafos explicas durante media página el árbol genealógico de la protagonista antes de que ocurra ningún conflicto.',
      question:
        'De acuerdo con las técnicas de escritura creativa y cuento breve del Módulo 3, ¿qué ajuste fortalece de inmediato el relato?',
      options: [
        {
          key: 'A',
          text: 'Entrar en escena cerca del detonante o tensión inicial y dosificar los datos del pasado solo cuando influyan directamente en la acción presente.',
        },
        {
          key: 'B',
          text: 'Agregar dos páginas más de antecedentes familiares para demorar aún más el conflicto.',
        },
        {
          key: 'C',
          text: 'Eliminar toda acción y describir únicamente objetos inmóviles.',
        },
        {
          key: 'D',
          text: 'Explicar en el primer renglón la moraleja exacta que el lector debe aprender.',
        },
      ],
      correctKey: 'A',
      explanation:
        'El cuento breve exige economía narrativa y tensión temprana: abrir en situación concreta y dosificar la información sostiene el interés del lector.',
    },
    {
      id: 'lr101-q04',
      moduleRef: 'Módulo 3',
      scenario:
        'Escribes una microficción de 65 palabras sobre un relojero que repara relojes detenidos, y dudas entre explicar paso a paso el giro final o confiar en una imagen sugerente.',
      question:
        '¿Qué principio esencial de la microficción estudiado en el Módulo 3 debes priorizar?',
      options: [
        {
          key: 'A',
          text: 'Aprovechar la elipsis, la precisión verbal y un título activo para que el lector complete el sentido sin sobreexplicaciones.',
        },
        {
          key: 'B',
          text: 'Repetir el significado del final en tres oraciones aclaratorias adicionales.',
        },
        {
          key: 'C',
          text: 'Convertir la microficción en una lista de diez personajes secundarios sin vínculo entre sí.',
        },
        {
          key: 'D',
          text: 'Usar un título genérico como «Texto 1» que no dialogue con el relato.',
        },
      ],
      correctKey: 'A',
      explanation:
        'La eficacia de la microficción depende de su condensación, del peso significativo del título y de la elipsis que invita a la participación activa del lector.',
    },
    {
      id: 'lr101-q05',
      moduleRef: 'Módulo 3',
      scenario:
        'En un taller de poesía te entregan un poema en verso libre donde cada línea es una frase cotidiana cortada al azar y repleta de adjetivos abstractos como «triste», «hermoso» e «infinito».',
      question:
        '¿Qué intervención técnica del Módulo 3 elevará la calidad poética del texto?',
      options: [
        {
          key: 'A',
          text: 'Sustituir abstracciones desgastadas por imágenes sensoriales concretas, cuidar la cadencia acentual y colocar cortes de verso con intención rítmica y de sentido.',
        },
        {
          key: 'B',
          text: 'Forzar rimas consonantes artificiales invirtiendo el orden de las palabras sin sentido.',
        },
        {
          key: 'C',
          text: 'Añadir todavía más adjetivos abstractos al final de cada verso.',
        },
        {
          key: 'D',
          text: 'Eliminar todas las pausas y escribir el poema como un formulario técnico.',
        },
      ],
      correctKey: 'A',
      explanation:
        'El verso libre no carece de técnica: se sostiene en ritmo interno, precisión imaginativa, densidad metafórica y cortes de verso significativos.',
    },
    {
      id: 'lr101-q06',
      moduleRef: 'Módulo 4',
      scenario:
        'Te encargan un ensayo argumentativo de 1,000 palabras sobre el impacto de la lectura en voz alta en jóvenes, pero tu primer esquema solo reúne anécdotas personales sin tesis clara ni contraargumento.',
      question:
        '¿Qué estructura del Módulo 4 convierte el borrador en un ensayo sólido y convincente?',
      options: [
        {
          key: 'A',
          text: 'Formular una tesis debatible, respaldar cada argumento con evidencia verificable, dialogar honestamente con una objeción razonable y cerrar con una conclusión de síntesis.',
        },
        {
          key: 'B',
          text: 'Descalificar a quienes opinan distinto sin presentar ninguna fuente ni argumento.',
        },
        {
          key: 'C',
          text: 'Omitir la tesis para que el lector adivine cuál es la postura del texto.',
        },
        {
          key: 'D',
          text: 'Copiar definiciones de diccionario sin hilarlas mediante transiciones lógicas.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Un ensayo riguroso articula tesis clara, argumentos sustentados, consideración crítica de contraargumentos y cohesión lógica entre párrafos.',
    },
    {
      id: 'lr101-q07',
      moduleRef: 'Módulo 4',
      scenario:
        'Debes escribir una crónica periodística sobre una feria de libros usados y, además, redactar un informe breve para el equipo organizador con hallazgos clave.',
      question:
        '¿Cómo debes diferenciar el registro y enfoque de ambos textos según el Módulo 4?',
      options: [
        {
          key: 'A',
          text: 'La crónica combina veracidad fáctica con escenas, voces y ritmo narrativo; el informe profesional prioriza claridad ejecutiva, estructura jerárquica y datos accionables sin adornos innecesarios.',
        },
        {
          key: 'B',
          text: 'Ambos textos deben redactarse con idéntica estructura de poema lírico.',
        },
        {
          key: 'C',
          text: 'La crónica permite inventar entrevistas y datos falsos mientras suenen entretenidos.',
        },
        {
          key: 'D',
          text: 'El informe profesional debe redactarse en un solo bloque sin subtítulos ni conclusiones.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Adecuar tono, estructura y nivel de síntesis al género y al destinatario es una competencia central de la redacción profesional y periodística.',
    },
    {
      id: 'lr101-q08',
      moduleRef: 'Módulo 5',
      scenario:
        'Al utilizar un asistente de inteligencia artificial para investigar antecedentes de una reseña literaria, el modelo te entrega dos citas textuales atribuidas a una autora clásica junto con páginas exactas.',
      question:
        '¿Qué protocolo de verificación del Módulo 5 debes ejecutar antes de incorporar esas citas a tu texto?',
      options: [
        {
          key: 'A',
          text: 'Comprobar cada cita, edición y número de página directamente en la obra original o en un catálogo académico confiable, pues los modelos pueden fabricar citas verosímiles.',
        },
        {
          key: 'B',
          text: 'Confiar automáticamente en la respuesta porque el modelo citó un número de página específico.',
        },
        {
          key: 'C',
          text: 'Cambiar el nombre de la autora para evitar revisar la fuente.',
        },
        {
          key: 'D',
          text: 'Publicar las citas sin comillas ni atribución para hacerlas pasar como propias.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Las alucinaciones bibliográficas son frecuentes en modelos de lenguaje; toda cita textual o dato histórico requiere validación en fuentes primarias.',
    },
    {
      id: 'lr101-q09',
      moduleRef: 'Módulo 5',
      scenario:
        'Quieres aprovechar la inteligencia artificial durante la escritura de un cuento sin que tu prosa termine sonando uniforme, genérica o plagada de clichés.',
      question:
        '¿Qué estrategia de interacción con IA enseñada en el Módulo 5 protege mejor tu voz autoral?',
      options: [
        {
          key: 'A',
          text: 'Escribir tú mismo el borrador base y usar prompts acotados para explorar alternativas, recibir diagnóstico de claridad o ritmo y decidir críticamente qué cambios aceptar o rechazar.',
        },
        {
          key: 'B',
          text: 'Pedir «escribe un cuento perfecto» y entregar el resultado sin leerlo ni editarlo.',
        },
        {
          key: 'C',
          text: 'Solicitar que imite literalmente el estilo de una autora viva para publicarlo como obra original.',
        },
        {
          key: 'D',
          text: 'Evitar cualquier revisión humana tras la generación inicial.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Mantener la autoría en el borrador y utilizar la IA como interlocutor editorial bajo criterios explícitos preserva la originalidad y el estilo propio.',
    },
    {
      id: 'lr101-q10',
      moduleRef: 'Módulo 6',
      scenario:
        'Has reunido cinco textos propios (dos cuentos, un poema, una crónica y un ensayo) para publicarlos en una antología digital descargable en EPUB y PDF.',
      question:
        '¿Qué secuencia editorial del Módulo 6 asegura una publicación cuidada, ética y profesional?',
      options: [
        {
          key: 'A',
          text: 'Aplicar corrección por capas (estructura, estilo y ortotipografía con lectura en voz alta), verificar derechos de citas e imágenes, maquetar con jerarquía limpia y declarar con transparencia cualquier apoyo editorial cuando corresponda.',
        },
        {
          key: 'B',
          text: 'Exportar directamente el primer borrador sin índice, sin revisión ortográfica y con imágenes tomadas al azar de internet.',
        },
        {
          key: 'C',
          text: 'Corregir únicamente tildes antes de decidir si los textos tienen coherencia interna.',
        },
        {
          key: 'D',
          text: 'Omitir los créditos de autoría y las referencias de obras citadas.',
        },
      ],
      correctKey: 'A',
      explanation:
        'La calidad editorial integra revisión por capas, respeto riguroso a los derechos de autor, maquetación legible y transparencia con los lectores.',
    },
  ],

  // =========================================================================
  // 9. AU-TK-101 — Creación de Contenido para TikTok con Inteligencia Artificial
  // =========================================================================
  'NX-TK-101': [
    {
      id: 'tk101-q01',
      moduleRef: 'Módulo 1',
      scenario:
        'Un emprendedor en México tiene 4 horas semanales para redes sociales y quiere comenzar a promocionar sus asesorías con humor y explicaciones breves.',
      question:
        '¿Cuál estrategia de plataforma y calendario resulta más sostenible según el Módulo 1?',
      options: [
        {
          key: 'A',
          text: 'Elegir TikTok como plataforma principal de descubrimiento con 3 videos semanales trabajados por lotes (batching) y adaptar después los mejores a Reels y Shorts.',
        },
        {
          key: 'B',
          text: 'Crear desde el día uno contenido totalmente distinto tres veces al día para cuatro redes sociales.',
        },
        {
          key: 'C',
          text: 'Descargar videos de otros creadores y resubirlos con marca de agua.',
        },
        {
          key: 'D',
          text: 'Esperar a comprar un estudio de cine antes de grabar el primer video.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Dominar una red principal con una cadencia sostenible y trabajo por lotes protege la constancia, la calidad y el aprendizaje.',
    },
    {
      id: 'tk101-q02',
      moduleRef: 'Módulo 2',
      scenario:
        'Escribes un episodio de 45 segundos sobre un error común en pequeños negocios y deseas sostener la atención hasta la recompensa final.',
      question:
        '¿Qué combinación estructural produce mejor progresión narrativa en ese guion?',
      options: [
        {
          key: 'A',
          text: 'Saludo de 8 segundos seguido de una lista plana de definiciones sin ejemplo.',
        },
        {
          key: 'B',
          text: 'Apertura in media res (~100–115 palabras totales), causalidad con «pero / por lo tanto», un re-hook alrededor del segundo 15 y una resolución útil.',
        },
        {
          key: 'C',
          text: 'Un cliffhanger vacío que corta el video sin entregar valor ni respuesta alguna.',
        },
        {
          key: 'D',
          text: 'Un texto de 400 palabras leído a velocidad doble sin pausas.',
        },
      ],
      correctKey: 'B',
      explanation:
        'El ritmo natural en español ronda ~100–115 palabras para 45 s; iniciar en el conflicto y sostener causalidad con un re-hook eleva la retención.',
    },
    {
      id: 'tk101-q03',
      moduleRef: 'Módulo 3',
      scenario:
        'Creas un presentador digital original para una serie educativa en TikTok y notas que en cada escena generada con IA cambia de ropa, peinado y estilo artístico.',
      question:
        '¿Qué práctica resuelve esa deriva visual entre episodios?',
      options: [
        {
          key: 'A',
          text: 'Escribir «hazlo increíble y épico en 16k» cambiando el estilo en cada escena.',
        },
        {
          key: 'B',
          text: 'Usar una ficha visual con paleta 60-30-10, repetir exactamente el mismo bloque ancla dentro de prompts en 6 capas y apoyarse en una imagen de referencia.',
        },
        {
          key: 'C',
          text: 'Generar las escenas en formato horizontal 16:9 y recortar el rostro al azar.',
        },
        {
          key: 'D',
          text: 'Publicar sin revisar manos, rostros ni texto fantasma.',
        },
      ],
      correctKey: 'B',
      explanation:
        'El bloque ancla invariable, la paleta 60-30-10 y las imágenes de referencia mantienen reconocible al personaje a través de múltiples episodios.',
    },
    {
      id: 'tk101-q04',
      moduleRef: 'Módulo 3',
      scenario:
        'Producirás un cortometraje de ficción realista con personajes completamente sintéticos generados con IA.',
      question:
        '¿Qué acción de transparencia exige el criterio ético y las políticas de TikTok?',
      options: [
        {
          key: 'A',
          text: 'Ocultar que se usó IA para fingir que es un testimonio documental real.',
        },
        {
          key: 'B',
          text: 'Activar la etiqueta oficial de contenido generado por IA (AIGC) y aclarar con honestidad que es ficción.',
        },
        {
          key: 'C',
          text: 'Clonar la voz de una persona famosa sin consentimiento.',
        },
        {
          key: 'D',
          text: 'Eliminar la descripción del video para evitar contexto.',
        },
      ],
      correctKey: 'B',
      explanation:
        'Divulgar contenido sintético realista protege la confianza de la audiencia y mantiene la cuenta en regla frente a las normas de TikTok.',
    },
    {
      id: 'tk101-q05',
      moduleRef: 'Módulo 4',
      scenario:
        'Terminas de editar un tutorial patrocinado sobre accesorios de oficina y vas a exportar el archivo maestro para subirlo a TikTok, Reels y Shorts.',
      question:
        '¿Qué decisiones técnicas y de licencias son las correctas?',
      options: [
        {
          key: 'A',
          text: 'Exportar en 1080 × 1920 (MP4 / H.264 / 30 fps / AAC 48 kHz) sin marca de agua, priorizar la voz sobre la música y usar únicamente pistas con licencia comercial.',
        },
        {
          key: 'B',
          text: 'Descargar el video ya subido a TikTok con marca de agua y añadir cualquier canción pop protegida.',
        },
        {
          key: 'C',
          text: 'Colocar subtítulos automáticos sin revisar pegados al borde inferior.',
        },
        {
          key: 'D',
          text: 'Poner la música al mismo volumen máximo que la voz principal.',
        },
      ],
      correctKey: 'A',
      explanation:
        'El maestro limpio garantiza calidad multiplataforma, la jerarquía sonora asegura claridad y los usos comerciales requieren licencias válidas.',
    },
    {
      id: 'tk101-q06',
      moduleRef: 'Módulo 5',
      scenario:
        'En las estadísticas de TikTok Studio observas dos videos de 35 segundos con vistas parecidas: el Video A pierde al 62 % de la audiencia en el segundo 2 y tiene 4 guardados; el Video B tiene caída gradual suave, 21 s de tiempo medio y 84 guardados.',
      question:
        '¿Qué decisión basada en datos corresponde tomar?',
      options: [
        {
          key: 'A',
          text: 'Descartar el Video B porque tuvo unos cientos de vistas menos al inicio.',
        },
        {
          key: 'B',
          text: 'Concluir que el Video B aporta mayor retención y valor, y repetir una prueba mejorando únicamente el hook inicial del formato del Video A.',
        },
        {
          key: 'C',
          text: 'Cambiar al mismo tiempo tema, duración, voz, horario y estilo visual.',
        },
        {
          key: 'D',
          text: 'Borrar ambos videos en los primeros 10 minutos.',
        },
      ],
      correctKey: 'B',
      explanation:
        'La curva de retención, tiempo medio y guardados explican la calidad real; aislar una sola variable (el hook) permite mejorar con precisión.',
    },
    {
      id: 'tk101-q07',
      moduleRef: 'Módulo 5',
      scenario:
        'Quieres planificar los próximos 12 temas educativos de tu cuenta en México basándote en dudas reales que las personas escriben en el buscador.',
      question:
        '¿Qué par de herramientas oficiales gratuitas de TikTok conviene consultar antes de redactar guiones?',
      options: [
        {
          key: 'A',
          text: 'TikTok Creative Center (tendencias por país y audio comercial) y Creator Search Insights (consultas y brechas de contenido).',
        },
        {
          key: 'B',
          text: 'Sitios externos no oficiales que piden tu contraseña de TikTok.',
        },
        {
          key: 'C',
          text: 'Foros anónimos que venden paquetes de seguidores artificiales.',
        },
        {
          key: 'D',
          text: 'Capturas de pantalla antiguas de hace cuatro años sin fuente.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Creative Center y Creator Search Insights ofrecen información oficial de tendencias y búsquedas reales sin exponer las credenciales de tu cuenta.',
    },
    {
      id: 'tk101-q08',
      moduleRef: 'Módulo 6',
      scenario:
        'Un creador mexicano alcanza 10,000 seguidores y 100,000 vistas auténticas recientes, es mayor de 18 años y evalúa entrar al Programa de Recompensas para Creadores.',
      question:
        '¿Qué condición adicional es correcta respecto al tipo de cuenta y al cálculo de pagos?',
      options: [
        {
          key: 'A',
          text: 'Debe usar una cuenta personal en buen estado (no Business), crear videos originales mayores de 1 minuto y considerar que los pagos dependen de vistas calificadas sin tarifa fija garantizada.',
        },
        {
          key: 'B',
          text: 'Debe cambiar a cuenta de empresa y subir clips de 15 segundos de películas ajenas.',
        },
        {
          key: 'C',
          text: 'Recibirá automáticamente un sueldo fijo garantizado independientemente de la retención.',
        },
        {
          key: 'D',
          text: 'El programa no existe en México bajo ninguna modalidad.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Al 2026-12-29 el Creator Rewards Program opera en México para cuentas personales elegibles con piezas originales > 60 s pagadas por vistas calificadas variables.',
    },
    {
      id: 'tk101-q09',
      moduleRef: 'Módulo 6',
      scenario:
        'Como creador afiliado en TikTok Shop México vendes con confirmación de entrega y sin reembolsos una lámpara cuyo precio efectivamente pagado fue de $400 MXN y cuya tasa definida por el vendedor es del 12 %.',
      question:
        '¿Cuál es la comisión bruta estimada (antes de impuestos aplicables)?',
      options: [
        {
          key: 'A',
          text: '$48 MXN (resultado de 400 × 0.12).',
        },
        {
          key: 'B',
          text: '$12 MXN.',
        },
        {
          key: 'C',
          text: '$400 MXN.',
        },
        {
          key: 'D',
          text: '$120 MXN.',
        },
      ],
      correctKey: 'A',
      explanation:
        'La fórmula base de afiliados en TikTok Shop es (Precio efectivamente pagado − Reembolsos) × Tasa definida por el vendedor.',
    },
    {
      id: 'tk101-q10',
      moduleRef: 'Módulo 6',
      scenario:
        'Empiezas a percibir ingresos regulares por colaboraciones pagadas, comisiones de afiliado y un producto de cortesía en México.',
      question:
        '¿Cuál conjunto de acciones cumple con las buenas prácticas fiscales y de transparencia?',
      options: [
        {
          key: 'A',
          text: 'Ocultar la relación comercial porque no fue en efectivo y no llevar registro financiero.',
        },
        {
          key: 'B',
          text: 'Activar la divulgación comercial en TikTok, registrar ingresos monetarios y en especie en $MXN y validar con un contador certificado el régimen fiscal aplicable ante el SAT (sat.gob.mx).',
        },
        {
          key: 'C',
          text: 'Asumir que los ingresos de internet están siempre exentos de impuestos.',
        },
        {
          key: 'D',
          text: 'Usar testimonios falsos creados con IA para aumentar ventas.',
        },
      ],
      correctKey: 'B',
      explanation:
        'Tanto los ingresos monetarios como los canjes en especie deben organizarse y declararse conforme al régimen fiscal aplicable en México, manteniendo total transparencia comercial.',
    },
  ],

  // =========================================================================
  // 11. AU-AC-101 — Cine Stop Motion e Inteligencia Artificial: De la Artesanía Táctil al Flujo Híbrido
  // =========================================================================
  'NX-SA-101': [
    {
      id: 'sa101-q01',
      moduleRef: 'Módulo 1',
      scenario:
        'Quieres lanzar una frutinovela vertical de 45 segundos y piensas presentar 10 personajes nuevos con sus historias de infancia desde el episodio piloto.',
      question:
        '¿Qué decisión narrativa favorece mejor la retención en el primer capítulo?',
      options: [
        { key: 'A', text: 'Presentar entre 2 y 4 personajes con personalidades opuestas y conflicto claro desde el segundo 1.' },
        { key: 'B', text: 'Agregar 12 personajes secundarios sin relación entre sí.' },
        { key: 'C', text: 'Eliminar el conflicto para dedicarse solo a créditos iniciales.' },
        { key: 'D', text: 'Cambiar de universo visual en cada toma.' },
      ],
      correctKey: 'A',
      explanation: 'La economía visual de un elenco corto facilita recordar nombres, rasgos y conflictos en menos de un minuto.',
    },
    {
      id: 'sa101-q02',
      moduleRef: 'Módulo 1',
      scenario:
        'Tu episodio 1 tuvo buena respuesta, pero el episodio 2 cambia completamente de escenario, tono y elenco sin conexión con el anterior.',
      question:
        '¿Qué elemento esencial de una micro-serie animada se rompió?',
      options: [
        { key: 'A', text: 'La compresión del archivo MP4.' },
        { key: 'B', text: 'La continuidad y promesa episódica que convierte espectadores en audiencia recurrente.' },
        { key: 'C', text: 'La duración mínima de 3 horas.' },
        { key: 'D', text: 'El contraste del logotipo en PDF.' },
      ],
      correctKey: 'B',
      explanation: 'Una micro-serie retiene público porque mantiene personajes, universo y arcos conectados entre capítulos.',
    },
    {
      id: 'sa101-q03',
      moduleRef: 'Módulo 2',
      scenario:
        'En el episodio 3, tu protagonista Fresa luce otro color, perdió su moño característico y habla con frases formales que no corresponden a su personalidad.',
      question:
        '¿Qué herramienta de preproducción evita este problema durante toda la temporada?',
      options: [
        { key: 'A', text: 'Improvisar todo el día de publicación.' },
        { key: 'B', text: 'Una biblia de serie con ficha visual, ancla visual (accesorio fijo) y firma verbal por personaje.' },
        { key: 'C', text: 'Usar siempre el mismo diálogo para todos los personajes.' },
        { key: 'D', text: 'Quitar los subtítulos del episodio.' },
      ],
      correctKey: 'B',
      explanation: 'La biblia de temporada preserva consistencia visual y verbal capítulo tras capítulo.',
    },
    {
      id: 'sa101-q04',
      moduleRef: 'Módulo 2',
      scenario:
        'Necesitas producir 6 episodios semanales sin invertir horas creando 18 fondos diferentes desde cero.',
      question:
        '¿Cuál es la estrategia más eficiente y coherente para una temporada inicial?',
      options: [
        { key: 'A', text: 'Definir de 2 a 3 escenarios fijos reutilizables con iluminación consistente.' },
        { key: 'B', text: 'Diseñar 5 locaciones distintas para cada minuto de video.' },
        { key: 'C', text: 'Dejar siempre fondo negro vacío.' },
        { key: 'D', text: 'Cambiar de hora del día cada dos segundos sin motivo.' },
      ],
      correctKey: 'A',
      explanation: 'Pocas locaciones bien definidas refuerzan la identidad de la serie y aceleran la producción por lotes.',
    },
    {
      id: 'sa101-q05',
      moduleRef: 'Módulo 3',
      scenario:
        'El borrador del episodio 2 abre con 12 segundos de saludos cordiales y explicación del clima antes de que ocurra el malentendido principal.',
      question:
        '¿Cómo mejorar el arranque siguiendo la estructura vertical de 4 tiempos?',
      options: [
        { key: 'A', text: 'Iniciar in medias res en los primeros 3 segundos con la acusación, reacción o frase detonante.' },
        { key: 'B', text: 'Añadir 15 segundos extra de música de espera.' },
        { key: 'C', text: 'Poner el conflicto únicamente al final de los créditos.' },
        { key: 'D', text: 'Duplicar los saludos iniciales.' },
      ],
      correctKey: 'A',
      explanation: 'Abrir directamente en la tensión detiene el deslizamiento rápido y sostiene la atención.',
    },
    {
      id: 'sa101-q06',
      moduleRef: 'Módulo 3',
      scenario:
        'Quieres que los espectadores regresen por la Parte 3 sin sentir que fueron engañados con un corte abrupto sin sentido.',
      question:
        '¿Qué cierre funciona mejor como cliffhanger limpio?',
      options: [
        { key: 'A', text: 'Cortar el audio a mitad de una sílaba aleatoria.' },
        { key: 'B', text: 'Resolver el micro-chiste de la escena pero abrir una pregunta o revelación concreta para el siguiente capítulo.' },
        { key: 'C', text: 'No mostrar ningún personaje en los últimos 20 segundos.' },
        { key: 'D', text: 'Publicar un cuadro en blanco sin texto.' },
      ],
      correctKey: 'B',
      explanation: 'Un cliffhanger limpio recompensa al espectador y genera curiosidad genuina por continuar la serie.',
    },
    {
      id: 'sa101-q07',
      moduleRef: 'Módulo 4',
      scenario:
        'Al generar los planos del episodio 4, cambias los sinónimos que describen a tu protagonista y ahora su estilo varía drásticamente entre escenas.',
      question:
        '¿Qué técnica de prompting corrige esta pérdida de consistencia?',
      options: [
        { key: 'A', text: 'Inventar una descripción poética distinta en cada imagen.' },
        { key: 'B', text: 'Usar un prompt maestro modular con Bloque Fijo (estilo/identidad) y Bloque Variable (acción/emoción/plano).' },
        { key: 'C', text: 'Quitar el nombre del objeto o personaje del prompt.' },
        { key: 'D', text: 'Mezclar estilos 2D, óleo y fotorrealismo en un mismo diálogo.' },
      ],
      correctKey: 'B',
      explanation: 'Repetir textualmente el bloque fijo reduce variaciones aleatorias entre escenas y capítulos.',
    },
    {
      id: 'sa101-q08',
      moduleRef: 'Módulo 4',
      scenario:
        'En un diálogo en plano y contraplano, ambos personajes miran hacia la derecha de la pantalla y el espectador siente que hablan a la pared.',
      question:
        '¿Qué ajuste de continuidad espacial soluciona la escena?',
      options: [
        { key: 'A', text: 'Cuidar el eje de mirada: si A mira a la derecha, B debe mirar hacia la izquierda.' },
        { key: 'B', text: 'Oscurecer ambos planos hasta no distinguir los rostros.' },
        { key: 'C', text: 'Acelerar el video al triple.' },
        { key: 'D', text: 'Poner música más alta.' },
      ],
      correctKey: 'A',
      explanation: 'Las miradas cruzadas construyen la sensación de conversación real frente a frente.',
    },
    {
      id: 'sa101-q09',
      moduleRef: 'Módulo 5',
      scenario:
        'Intentas animar un clip de 4 segundos pidiendo que el personaje corra, gire, llore, cambie de ropa y hable al mismo tiempo, pero su rostro se deforma.',
      question:
        '¿Qué regla práctica de animación imagen-a-video evita esas deformaciones?',
      options: [
        { key: 'A', text: 'Pedir un solo gesto claro por clip y alternar con planos de reacción y zoom dramático en edición.' },
        { key: 'B', text: 'Agregar 8 acciones adicionales en el mismo prompt.' },
        { key: 'C', text: 'Publicar el rostro deformado sin revisarlo.' },
        { key: 'D', text: 'Eliminar toda la voz del capítulo.' },
      ],
      correctKey: 'A',
      explanation: 'La regla de un solo gesto protege la estabilidad visual y entrega un mejor ritmo cómico/dramático.',
    },
    {
      id: 'sa101-q10',
      moduleRef: 'Módulo 6',
      scenario:
        'Estás listo para publicar el capítulo 1 de tu serie animada generada con apoyo de IA en una red social vertical.',
      question:
        '¿Cuál es la combinación correcta de montaje y publicación responsable?',
      options: [
        { key: 'A', text: 'Música alta sobre la voz, subtítulos pegados al borde inferior y ocultar el uso de IA.' },
        { key: 'B', text: 'Voz clara al frente, subtítulos por personaje en zona segura, música libre de derechos y etiqueta de contenido IA.' },
        { key: 'C', text: 'Exportar sin revisar el audio ni los subtítulos.' },
        { key: 'D', text: 'Usar canciones comerciales sin permiso y clonar voces ajenas.' },
      ],
      correctKey: 'B',
      explanation: 'La jerarquía sonora, la legibilidad en zona segura y la transparencia de IA consolidan una serie sostenible.',
    },
  ],

  // =========================================================================
  // 4. AU-MP-101 — Creación de Videos Digitales desde Cero
  // =========================================================================

  // =========================================================================
  // 5. AU-BI-103 — Marketing Digital para Principiantes
  // =========================================================================

  // =========================================================================
  // 6. AU-BI-102 — Emprendimiento Digital desde Cero
  // =========================================================================

  // =========================================================================
  // 7. AU-WR-101 — Escritura de Novelas de Ficción con Inteligencia Artificial
  // =========================================================================

  // =========================================================================
  // 8. AU-AV-101 — Creación de Videos con Inteligencia Artificial
  // =========================================================================

  // =========================================================================
  // 8. AU-LR-101 — Literatura y Redacción Creativa con Inteligencia Artificial
  // =========================================================================

  // =========================================================================
  // 9. AU-TK-101 — Creación de Contenido para TikTok con Inteligencia Artificial
  // =========================================================================

  // =========================================================================
  // 11. AU-AC-101 — Cine Stop Motion e Inteligencia Artificial: De la Artesanía Táctil al Flujo Híbrido
  // =========================================================================
  'NX-AC-101': [
    {
      id: 'ac101-q01',
      moduleRef: 'Módulo 1',
      scenario:
        'Tras concluir tu microcorto de 40 segundos animado a 12 fps (on twos) con marionetas de fieltro y plastilina, un amigo te recomienda pasarlo completo por un interpolador neuronal (RIFE) a 60 fps para que luzca «más suave y moderno».',
      question:
        'Según el enfoque estético de estudios como LAIKA (Wildwood) y Aardman estudiado en el Módulo 1, ¿qué debes hacer?',
      options: [
        {
          key: 'A',
          text: 'Rechazar la interpolación ciega a 60 fps porque destruye la cadencia táctil on twos e introduce deformaciones gelatinosas (morphing) que borran la autenticidad física.',
        },
        {
          key: 'B',
          text: 'Aplicar interpolación a 120 fps sobre todas las caras y manos de la marioneta.',
        },
        {
          key: 'C',
          text: 'Eliminar la textura de plastilina con un filtro de desenfoque gaussiano extremo.',
        },
        {
          key: 'D',
          text: 'Regrabar todo a 2 fps para que parezca una presentación de diapositivas.',
        },
      ],
      correctKey: 'A',
      explanation:
        'La cadencia on twos (12 poses por segundo dentro de 24 fps) y el boil táctil son la firma visual del stop motion; la interpolación global de IA arruina esa estética.',
    },
    {
      id: 'ac101-q02',
      moduleRef: 'Módulo 1',
      scenario:
        'Quieres diseñar un microcorto de fantasía boscosa inspirado en Wildwood (LAIKA, 2026), pero trabajas solo en una mesa de 1 metro de ancho con presupuesto indie.',
      question:
        '¿Qué decisión de alcance y flujo híbrido maximiza la calidad sin abandonar el proyecto a mitad de camino?',
      options: [
        {
          key: 'A',
          text: 'Escribir un guion de 15 minutos con ocho personajes y cuatro castillos distintos.',
        },
        {
          key: 'B',
          text: 'Planificar un microcorto de 30–45 segundos (360–540 poses a 12 fps) con 1 protagonista físico, 1 mini-set profundo y apoyo de IA solo para previs, limpieza de rigs y extensión de fondo.',
        },
        {
          key: 'C',
          text: 'Abandonar las marionetas físicas y generar un video aleatorio sin dirección artística.',
        },
        {
          key: 'D',
          text: 'Animar únicamente en 2D plano sin iluminación ni profundidad.',
        },
      ],
      correctKey: 'B',
      explanation:
        'A 12 fps, 30–45 segundos concentran el esfuerzo en dirección de arte, iluminación y actuación real mientras el flujo híbrido resuelve escalas imposibles en mesa.',
    },
    {
      id: 'ac101-q03',
      moduleRef: 'Módulo 2',
      scenario:
        'Al construir tu primera marioneta de 18 cm, notas dos fallos graves: el brazo hecho con alambre de acero galvanizado rebota varios milímetros al soltarlo (spring-back) y la cara pintada con barniz brillante refleja las lámparas LED como plástico barato.',
      question:
        '¿Qué corrección técnica del Módulo 2 resuelve ambos problemas?',
      options: [
        {
          key: 'A',
          text: 'Sustituir el esqueleto por alambre de aluminio recocido trenzado (1.5–2 mm), añadir anclajes (tie-downs/imanes) en los pies y aplicar acabado mate reservando el brillo solo para los ojos.',
        },
        {
          key: 'B',
          text: 'Añadir tres capas más de barniz brillante y pegar los pies con cinta transparente débil.',
        },
        {
          key: 'C',
          text: 'Quitar el esqueleto interno para que la plastilina se sostenga sola.',
        },
        {
          key: 'D',
          text: 'Iluminar con flash frontal directo para ocultar el reflejo.',
        },
      ],
      correctKey: 'A',
      explanation:
        'El aluminio recocido trenzado elimina el spring-back y los acabados mate conservan la credibilidad de escala miniatura (dejando el catchlight brillante solo en los ojos).',
    },
    {
      id: 'ac101-q04',
      moduleRef: 'Módulo 2',
      scenario:
        'Quieres replicar a escala independiente la técnica de caras de reemplazo (Rapid Prototyping) con la que LAIKA imprimió ~142,000 rostros en Wildwood, partiendo de una hoja de personaje creada con IA.',
      question:
        '¿Cuál es la secuencia técnica correcta antes de imprimir o moldear tu set de expresiones?',
      options: [
        {
          key: 'A',
          text: 'Enviar la imagen 2D directamente a una impresora de papel y pegarla con pegamento escolar.',
        },
        {
          key: 'B',
          text: 'Generar un turnaround ortográfico mate, crear la malla base en Meshy/Tripo3D, limpiarla en Blender para separar boca/cejas en 6–12 visemas con cavidades para imanes de neodimio y verificar medidas reales.',
        },
        {
          key: 'C',
          text: 'Imprimir la malla cruda sin revisar escala, grosor ni polaridad de imanes.',
        },
        {
          key: 'D',
          text: 'Usar únicamente un rostro fijo sin boca ni ojos para evitar cambios.',
        },
      ],
      correctKey: 'B',
      explanation:
        'El prototipado rápido indie exige limpiar la malla generada por IA en Blender, separar las placas de visemas y preparar encajes magnéticos precisos.',
    },
    {
      id: 'ac101-q05',
      moduleRef: 'Módulo 3',
      scenario:
        'Tu mini-bosque de madera balsa y espuma XPS luce plano y «recién salido de papelería»; además, al revisar tus primeras 20 fotografías descubres un parpadeo molesto de brillo y color (flicker) entre cuadros.',
      question:
        '¿Qué combinación de acciones en set del Módulo 3 transforma la escena y erradica el flicker?',
      options: [
        {
          key: 'A',
          text: 'Activar ISO automático, abrir la ventana para aprovechar la luz del sol y pintar todo con un solo tono brillante.',
        },
        {
          key: 'B',
          text: 'Aplicar weathering (base oscura, wash en grietas y dry brush en bordes), construir 3 capas con perspectiva forzada, bloquear luz solar con blackout, vestir ropa oscura y fijar cámara 100 % en Manual (f/5.6–f/11).',
        },
        {
          key: 'C',
          text: 'Poner la luz principal pegada de frente a la cámara y abrir el lente a f/1.4.',
        },
        {
          key: 'D',
          text: 'Disparar tocando el botón físico de la cámara con el dedo en cada foto.',
        },
      ],
      correctKey: 'B',
      explanation:
        'El weathering y las 3 capas con perspectiva forzada crean escala cinematográfica, mientras el bloqueo 100 % manual sin luz solar ni reflejos de ropa clara elimina el flicker de raíz.',
    },
    {
      id: 'ac101-q06',
      moduleRef: 'Módulo 4',
      scenario:
        'Vas a filmar una secuencia de 5 segundos inspirada en el vuelo del águila de Wildwood donde tu marioneta salta sostenida por un brazo metálico articulado (rig).',
      question:
        '¿Qué protocolo obligatorio en set te asegura una actuación fluida y un borrado limpio del rig en posproducción?',
      options: [
        {
          key: 'A',
          text: 'Cruzar el rig frente al rostro del personaje y omitir la fotografía del set vacío para ahorrar tiempo.',
        },
        {
          key: 'B',
          text: 'Capturar primero 3–5 fotos de Clean Plate con el escenario vacío, sujetar el rig por la espalda evitando sombras sobre la cara, y animar anticipación + arco con ease-in/out verificado con onion skinning.',
        },
        {
          key: 'C',
          text: 'Mover el trípode a pulso siguiendo el salto mientras la marioneta permanece fija.',
        },
        {
          key: 'D',
          text: 'Mover el muñeco en saltos iguales de 4 cm por cuadro sin anticipación ni pausas.',
        },
      ],
      correctKey: 'B',
      explanation:
        'La Regla de Oro del Clean Plate, la sujeción trasera del rig y el espaciado físico en milímetros con anticipación y arcos garantizan un plano profesional.',
    },
    {
      id: 'ac101-q07',
      moduleRef: 'Módulo 4',
      scenario:
        'En mitad de la foto número 58 golpeas accidentalmente una farola del mini-set y notas además que tu personaje parece «robotizado» cuando se detiene a mirar un mapa.',
      question:
        '¿Qué dos recursos de Dragonframe y actuación física resuelven ambos detalles en set?',
      options: [
        {
          key: 'A',
          text: 'Reiniciar el cortometraje completo desde el cuadro 1 y eliminar todas las pausas del guion.',
        },
        {
          key: 'B',
          text: 'Ignorar la farola movida y acelerar la secuencia al 250 %.',
        },
        {
          key: 'C',
          text: 'Usar conmutación rápida (toggle) contra la foto 57 para realinear la farola al milímetro exacto, y añadir micro-acting durante la pausa (parpadeo de 2–3 poses y respiración de 1 mm).',
        },
        {
          key: 'D',
          text: 'Apagar la luz principal para que la farola desaparezca en la oscuridad.',
        },
      ],
      correctKey: 'C',
      explanation:
        'El toggle reubica decorados golpeados con precisión milimétrica, y el micro-acting (parpadeos breves y respiración sutil) da vida psicológica durante los holds.',
    },
    {
      id: 'ac101-q08',
      moduleRef: 'Módulo 5',
      scenario:
        'En posproducción necesitas borrar el brazo metálico de un plano de cámara fija e integrar una extensión de bosque con neblina asistida por IA detrás de tu marioneta animada a 12 fps.',
      question:
        '¿Qué técnica de composición híbrida logra una integración invisible estilo LAIKA?',
      options: [
        {
          key: 'A',
          text: 'Colocar el Clean Plate debajo y perforar el rig con Magic Mask / SAM 2, igualar dirección de luz y bokeh en el fondo extendido, cuantizar la neblina a 12 fps (Posterize Time) y aplicar una capa uniforme de grano fílmico.',
        },
        {
          key: 'B',
          text: 'Dejar la neblina a 60 fps ultra-suaves sin grano encima de la marioneta a 12 fps.',
        },
        {
          key: 'C',
          text: 'Cubrir el brazo metálico con un rectángulo negro opaco y subir la saturación al 250 %.',
        },
        {
          key: 'D',
          text: 'Activar Optical Flow global para convertir toda la escena a 60 fps.',
        },
      ],
      correctKey: 'A',
      explanation:
        'Clean Plate + máscara neuronal, coherencia lumínica/óptica, Posterize Time a 12 fps y grano compartido unifican el mundo físico con los VFX/IA.',
    },
    {
      id: 'ac101-q09',
      moduleRef: 'Módulo 5',
      scenario:
        'Quieres complementar tu microcorto con un plano breve de 4 segundos generado con un modelo Imagen-a-Video (I2V) mostrando viento sobre un bosque lejano en miniatura, evitando que las texturas se «derritan» (morphing).',
      question:
        '¿Qué práctica de dirección controlada con IA debes aplicar?',
      options: [
        {
          key: 'A',
          text: 'Usar texto puro sin foto de referencia pidiendo diez personajes luchando durante 30 segundos.',
        },
        {
          key: 'B',
          text: 'Anclar el modelo subiendo una fotografía real de tu mini-set o Biblia Material, pedir una acción física simple y breve con luz bloqueada, y cuantizar el resultado a 12 fps en edición.',
        },
        {
          key: 'C',
          text: 'Solicitar estética CGI plástica brillante para que contraste con la marioneta.',
        },
        {
          key: 'D',
          text: 'Desactivar cualquier corrección de color y dejar el clip a 60 fps nativos.',
        },
      ],
      correctKey: 'B',
      explanation:
        'Partir de un fotograma real de tu estética, limitar la complejidad del movimiento y aplicar Posterize Time a 12 fps preserva la cohesión artesanal sin morphing.',
    },
    {
      id: 'ac101-q10',
      moduleRef: 'Módulo 6',
      scenario:
        'Tu microcorto híbrido (marionetas reales + borrado de rig con IA + SFX complementario) está listo para mezclarse, enviarse a StopTrik/Pixelatl y estrenarse en Reels y TikTok.',
      question:
        '¿Qué cierre técnico y ético del Módulo 6 asegura el mejor resultado profesional?',
      options: [
        {
          key: 'A',
          text: 'Exportar a 1 Mbps sin cama de ambiente para ahorrar peso y negar cualquier herramienta digital en el formulario del festival.',
        },
        {
          key: 'B',
          text: 'Dejar silencio digital absoluto entre cortes y omitir los créditos finales.',
        },
        {
          key: 'C',
          text: 'Combinar foley casero con cama continua de ambiente (-28 dB) masterizada a -16/-14 LUFS, exportar máster 16:9 de alto bitrate (20–35 Mbps / ProRes) + versión 9:16 tras la auditoría de 10 puntos, declarar con transparencia el apoyo técnico de IA y publicar un making-of de 20 s.',
        },
        {
          key: 'D',
          text: 'Publicar únicamente una captura fija sin sonido porque el audio no influye en stop motion.',
        },
      ],
      correctKey: 'C',
      explanation:
        'El foley orgánico, una mezcla equilibrada (-16/-14 LUFS), alto bitrate para conservar grano/texturas, transparencia ética en festivales y un making-of breve maximizan prestigio y alcance.',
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
