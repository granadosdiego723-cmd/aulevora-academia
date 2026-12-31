import type { CollectionCourseCode } from './collectionBridge';

export type VisualDiagramId =
  | 'ai_pipeline'
  | 'spaced_repetition'
  | 'design_hierarchy'
  | 'video_storyboard'
  | 'marketing_funnel'
  | 'business_canvas'
  | 'novel_arc'
  | 'ai_video_workflow';

export interface FlashcardItem {
  front: string;
  back: string;
  hint: string;
}

export interface OrderStepItem {
  id: string;
  text: string;
}

export interface ClassifyOption {
  id: string;
  item: string;
  correctCategory: string;
  explanation: string;
}

export interface SpotErrorOption {
  id: string;
  label: string;
  isError: boolean;
  explanation: string;
}

export interface CoursePedagogicalKit {
  courseCode: CollectionCourseCode;
  diagramId: VisualDiagramId;
  diagramTitle: string;
  diagramSubtitle: string;
  diagramTakeaways: string[];
  analogy: {
    title: string;
    concept: string;
    everydayImage: string;
    explanation: string;
    limitNote: string;
  };
  comparison: {
    title: string;
    scenario: string;
    wrongLabel: string;
    wrongExample: string;
    wrongWhy: string;
    rightLabel: string;
    rightExample: string;
    rightWhy: string;
  };
  flashcards: FlashcardItem[];
  orderActivity: {
    title: string;
    instruction: string;
    correctOrder: OrderStepItem[];
    successExplanation: string;
  };
  classifyActivity: {
    title: string;
    instruction: string;
    categories: [string, string];
    items: ClassifyOption[];
  };
  spotErrorActivity: {
    title: string;
    scenario: string;
    options: SpotErrorOption[];
  };
}

export const COURSE_PEDAGOGICAL_KITS: Record<CollectionCourseCode, CoursePedagogicalKit> = {
  'NX-AI-101': {
    courseCode: 'NX-AI-101',
    diagramId: 'ai_pipeline',
    diagramTitle: 'Cómo procesa y responde un sistema de IA generativa',
    diagramSubtitle: 'De los datos de entrenamiento hasta una respuesta útil verificada por el usuario',
    diagramTakeaways: [
      'La IA predice patrones estadísticos; no piensa ni verifica hechos por sí misma.',
      'La claridad de tu instrucción (contexto + objetivo + formato) mejora drásticamente la salida.',
      'La revisión humana es siempre el paso final obligatorio.',
    ],
    analogy: {
      title: 'Analogía visual: El aprendiz que observa miles de recetas',
      concept: 'Entrenamiento de un modelo de IA',
      everydayImage: 'Un aprendiz de cocina que lee miles de recetas para reconocer qué ingredientes suelen combinar bien.',
      explanation:
        'Un modelo de IA no memoriza una sola respuesta fija; aprende patrones frecuentes a partir de enormes cantidades de ejemplos para proponer combinaciones coherentes ante una petición nueva.',
      limitNote:
        'Límite de la analogía: a diferencia de un cocinero humano, el modelo no prueba el resultado ni comprende la realidad física; puede mezclar datos plausibles pero incorrectos (alucinación).',
    },
    comparison: {
      title: 'Comparativa práctica: Instrucción vaga vs. Prompt estructurado',
      scenario: 'Necesitas estudiar la fotosíntesis para un examen de nivel preparatoria.',
      wrongLabel: 'Instrucción poco clara',
      wrongExample: '«Explícame la fotosíntesis.»',
      wrongWhy:
        'Sin nivel, formato ni enfoque, la IA devuelve un texto genérico demasiado extenso o técnico.',
      rightLabel: 'Instrucción estructurada',
      rightExample:
        '«Actúa como tutor de biología. Explica la fotosíntesis en 4 pasos breves para un estudiante de 16 años usando una analogía cotidiana y termina con 3 preguntas de repaso.»',
      rightWhy:
        'Define rol, público, extensión, recurso didáctico y producto final medible.',
    },
    flashcards: [
      {
        front: '¿En qué se diferencia la IA de la automatización tradicional?',
        back: 'La automatización ejecuta reglas fijas («si pasa X, haz Y»); la IA infiere patrones a partir de datos para generar predicciones o contenido ante casos nuevos.',
        hint: 'Piensa en reglas fijas vs. reconocimiento de patrones.',
      },
      {
        front: '¿Qué es una «alucinación» en un modelo de lenguaje?',
        back: 'Una respuesta redactada con tono seguro pero que contiene datos, citas o hechos falsos o inventados.',
        hint: 'Suena convincente, pero no es verificable.',
      },
      {
        front: '¿Qué información nunca debes pegar en un chat público de IA?',
        back: 'Contraseñas, datos bancarios, CURP/RFC, expedientes médicos o datos personales de terceros sin consentimiento.',
        hint: 'Regla básica de privacidad digital.',
      },
    ],
    orderActivity: {
      title: 'Ordena el flujo responsable de trabajo con IA',
      instruction: 'Ordena los 4 pasos desde la preparación hasta la entrega verificada.',
      correctOrder: [
        { id: 'ai-1', text: 'Definir el objetivo y retirar cualquier dato personal sensible.' },
        { id: 'ai-2', text: 'Escribir un prompt claro con contexto, público y formato deseado.' },
        { id: 'ai-3', text: 'Revisar la respuesta contrastando hechos y fuentes reales.' },
        { id: 'ai-4', text: 'Editar con criterio propio antes de publicar o entregar.' },
      ],
      successExplanation:
        'Exacto: primero proteges la privacidad y aclaras el objetivo, luego instruyes, verificas contra fuentes y finalmente aplicas criterio humano.',
    },
    classifyActivity: {
      title: 'Clasifica: ¿Es IA o automatización tradicional?',
      instruction: 'Asigna cada situación cotidiana a la categoría que mejor la describe.',
      categories: ['Automatización fija', 'Inteligencia Artificial'],
      items: [
        {
          id: 'c1',
          item: 'Enviar un correo automático cada lunes a las 9:00 AM con una plantilla fija.',
          correctCategory: 'Automatización fija',
          explanation: 'Sigue una regla programada de calendario sin inferencia ni aprendizaje.',
        },
        {
          id: 'c2',
          item: 'Transcribir un audio de voz a texto distinguiendo acentos distintos.',
          correctCategory: 'Inteligencia Artificial',
          explanation: 'Requiere un modelo entrenado para reconocer patrones acústicos y lingüísticos.',
        },
        {
          id: 'c3',
          item: 'Resumir un artículo nuevo en 5 puntos clave según el nivel del lector.',
          correctCategory: 'Inteligencia Artificial',
          explanation: 'Genera texto nuevo adaptado a un contexto mediante un modelo de lenguaje.',
        },
      ],
    },
    spotErrorActivity: {
      title: 'Identifica el error crítico en este caso',
      scenario:
        'Un estudiante usa un asistente de IA para preparar una exposición sobre nutrición y decide copiar directamente las 3 estadísticas y citas académicas que el chat le dio sin abrir ninguna fuente.',
      options: [
        {
          id: 'e1',
          label: 'Usar la IA para organizar el índice inicial de su exposición.',
          isError: false,
          explanation: 'Usarla para lluvia de ideas o estructura es un uso válido de apoyo.',
        },
        {
          id: 'e2',
          label: 'Copiar estadísticas y citas generadas sin verificar si las fuentes existen.',
          isError: true,
          explanation:
            '¡Correcto! Ese es el error crítico: los modelos de lenguaje pueden fabricar cifras y referencias inexistentes; siempre deben verificarse en fuentes primarias.',
        },
        {
          id: 'e3',
          label: 'Pedir explicaciones en lenguaje sencillo para comprender mejor un término.',
          isError: false,
          explanation: 'Solicitar explicaciones paso a paso apoya la comprensión inicial.',
        },
      ],
    },
  },

  'NX-NV-101': {
    courseCode: 'NX-NV-101',
    diagramId: 'video_storyboard',
    diagramTitle: 'Arquitectura de una micro-novela fotorrealista con IA',
    diagramSubtitle: 'Del casting por país, complexión y expresiones fotorrealistas al doblaje internacional y corte J/L en 9:16',
    diagramTakeaways: [
      'Contrasta 1–2 locaciones reales con un disparador absurdo (escala extrema, TV vieja o visita insólita) tratado con lógica cotidiana.',
      'Bloquea Character Sheet por país, complexión física (somatotipo), kit de 5 expresiones e iluminación antes de animar en Image-to-Video.',
      'Usa voces nativas de cada país o STS con colaborador nativo, separa hablantes en plano-contraplano y cierra con cortes J/L + foley.',
    ],
    analogy: {
      title: 'Analogía visual: Una vecindad o palapa en una sola cámara',
      concept: 'Locaciones fijas y continuidad episódica',
      everydayImage: 'En las telenovelas clásicas, casi toda la tensión ocurre en la misma cocina, patio o playa pesquera con vestuario y siluetas reconocibles.',
      explanation: 'Mantener 1–2 escenarios cotidianos fijos ahorra créditos, estabiliza la luz y hace que la audiencia identifique la serie en el primer segundo.',
      limitNote: 'Límite: la locación se repite, pero el conflicto, el disparador y la reacción deben escalar en cada capítulo.',
    },
    comparison: {
      title: 'Clip aislado «plástico» vs. Micro-novela costumbrista consistente',
      scenario: 'Quieres enganchar espectadores que pidan «Parte 2» en comentarios.',
      wrongLabel: 'Escenas inconexas con estética artificial',
      wrongExample: 'Piel ultra lisa, cambia de ropa y complexión en cada toma, español neutro robótico y dos personas hablando en el mismo lip-sync.',
      wrongWhy: 'Rompe la verosimilitud, confunde al modelo de labios y provoca abandono inmediato.',
      rightLabel: 'Episodio continuo y realista',
      rightExample: 'Elenco con país y somatotipo bloqueados, expresiones intensas creíbles, voces auténticas por país y corte J/L en cliffhanger.',
      rightWhy: 'Sostiene identidad inmediata, naturalidad vocal y hábito de seguimiento por listas de reproducción.',
    },
    flashcards: [
      { front: '¿Qué es el vestuario ancla y el somatotipo bloqueado?', back: 'Combinar prendas fijas sencillas con una complexión corporal documentada en cuerpo entero para que la IA no cambie de ropa ni adelgace al personaje entre tomas.', hint: 'Identidad facial y corporal que no muta.' },
      { front: '¿Cómo lograr que una voz suene realmente de otro país?', back: 'Combina guion con la sintaxis real de ese país (tuteo/voseo/ustedeo) + voz nativa verificada o Voice Design geográfico, o aplica STS con un colaborador nativo.', hint: 'Sintaxis real + voz nativa o STS nativo.' },
      { front: '¿Qué es un corte J-cut?', back: 'El audio de la siguiente escena entra un instante antes que su imagen para agilizar el diálogo.', hint: 'Audio primero, imagen después.' },
    ],
    orderActivity: {
      title: 'Ordena el flujo de producción de una micro-novela con IA',
      instruction: 'Secuencia las etapas desde la idea hasta la publicación episódica.',
      correctOrder: [
        { id: 'nv-1', text: 'Crear Biblia de Serie, arquetipos opuestos (con contraste físico) y 1–2 locaciones fijas.' },
        { id: 'nv-2', text: 'Generar Character Sheets por país con somatotipo, 5 expresiones fotorrealistas y luz 9:16.' },
        { id: 'nv-3', text: 'Escribir guion de 4 tiempos adaptado al país y animar Image-to-Video separando sujeto y cámara.' },
        { id: 'nv-4', text: 'Aplicar voces de cada país (Voice Design/STS), lip-sync individual, foley, cortes J/L y etiqueta IA.' },
      ],
      successExplanation: 'Correcto: bloquear universo, complexión y referencias antes de animar ahorra créditos y sostiene continuidad real.',
    },
    classifyActivity: {
      title: 'Clasifica cada elemento técnico de la micro-novela',
      instruction: 'Distingue qué pertenece al control visual y qué al audio/montaje.',
      categories: ['Continuidad visual', 'Audio y montaje'],
      items: [
        { id: 'nvc1', item: 'Vestuario ancla (mandil azul fijo) y referencia de iluminación cálida.', correctCategory: 'Continuidad visual', explanation: 'Garantiza que el personaje y la cocina no cambien entre planos ni episodios.' },
        { id: 'nvc2', item: 'Corte J-cut y mezcla de diálogo hacia -14 LUFS con foley doméstico.', correctCategory: 'Audio y montaje', explanation: 'Vende realismo físico y acelera la transición entre réplicas.' },
      ],
    },
    spotErrorActivity: {
      title: 'Detecta el fallo de consistencia',
      scenario: 'En el Plano 1 la protagonista lleva mandil azul bajo luz cálida; en el Plano 2 aparece con suéter morado bajo luz blanca de estudio y dos bocas moviéndose mal.',
      options: [
        { id: 'nv-e1', label: 'Falta música electrónica más fuerte.', isError: false, explanation: 'La música no corrige cambios de vestuario, iluminación ni errores de lip-sync.' },
        { id: 'nv-e2', label: 'No se fijó vestuario ancla/iluminación ni se usó plano-contraplano (1 hablante por clip).', isError: true, explanation: '¡Exacto! Referencias bloqueadas + un solo hablante visible resuelven ambos fallos.' },
      ],
    },
  },

  'NX-DS-101': {
    courseCode: 'NX-DS-101',
    diagramId: 'design_hierarchy',
    diagramTitle: 'Jerarquía visual, contraste y armonía cromática',
    diagramSubtitle: 'Cómo guiar el ojo del espectador en menos de tres segundos',
    diagramTakeaways: [
      'Un solo elemento debe mandar primero (título o foco visual), luego el subtítulo y al final los detalles.',
      'Limita tu pieza a 1–2 familias tipográficas y una regla 60-30-10 de color.',
      'El espacio vacío no es espacio desperdiciado: da aire y hace legible el mensaje.',
    ],
    analogy: {
      title: 'Analogía visual: La señalización de un aeropuerto',
      concept: 'Jerarquía y comunicación visual',
      everydayImage: 'En un aeropuerto, las puertas de embarque destacan por tamaño, contraste alto y flechas claras.',
      explanation:
        'Un buen diseño gráfico no busca presumir adornos: permite que cualquier persona encuentre la información clave al instante sin esfuerzo.',
      limitNote:
        'Límite de la analogía: en diseño editorial o artístico también interviene la expresión emocional de marca, siempre sin sacrificar la legibilidad esencial.',
    },
    comparison: {
      title: 'Comparativa práctica: Cartel saturado vs. Composición con jerarquía',
      scenario: 'Anuncio para un taller comunitario de fotografía.',
      wrongLabel: 'Pieza saturada sin jerarquía',
      wrongExample: '5 tipografías distintas, texto amarillo sobre fondo blanco, todo centrado del mismo tamaño y sin márgenes.',
      wrongWhy:
        'Todos los elementos compiten por atención al mismo tiempo y el contraste insuficiente dificulta la lectura.',
      rightLabel: 'Pieza ordenada y legible',
      rightExample: 'Título grande de alto contraste, fecha/lugar en segundo nivel, máximo 2 fuentes, alineación izquierda y márgenes generosos.',
      rightWhy:
        'El ojo sigue un recorrido natural (1° título, 2° dato clave, 3° acción) con lectura cómoda en móvil y papel.',
    },
    flashcards: [
      {
        front: '¿Para qué sirve la regla cromática 60-30-10?',
        back: 'Equilibra el color usando 60% de color dominante/fondo, 30% secundario y 10% de acento para llamadas a la acción.',
        hint: 'Proporción de equilibrio visual.',
      },
      {
        front: '¿Cuándo conviene exportar en PNG o SVG en lugar de JPG?',
        back: 'PNG para gráficos con transparencia o texto nítido; SVG para logotipos e iconos vectoriales que no se pixelan al escalar.',
        hint: 'Piensa en transparencia y escalado.',
      },
      {
        front: '¿Qué es la alineación en composición?',
        back: 'Organizar los elementos sobre ejes invisibles coherentes para dar orden visual y evitar que los bloques parezcan flotar sin conexión.',
        hint: 'Piensa en retículas y márgenes.',
      },
    ],
    orderActivity: {
      title: 'Ordena el proceso de creación de una pieza gráfica',
      instruction: 'Secuencia los pasos desde el objetivo hasta la exportación final.',
      correctOrder: [
        { id: 'ds-1', text: 'Definir el objetivo comunicativo, el público y el formato de salida.' },
        { id: 'ds-2', text: 'Establecer la jerarquía de información (qué se lee primero, segundo y tercero).' },
        { id: 'ds-3', text: 'Elegir una paleta con buen contraste y máximo dos tipografías.' },
        { id: 'ds-4', text: 'Revisar márgenes, legibilidad en móvil y exportar en el formato adecuado.' },
      ],
      successExplanation:
        'Correcto: el diseño empieza siempre por el mensaje y la estructura antes de decorar o exportar.',
    },
    classifyActivity: {
      title: 'Clasifica el formato de archivo correcto',
      instruction: 'Relaciona cada necesidad con el formato más adecuado.',
      categories: ['Vectorial (SVG / PDF)', 'Mapa de bits (JPG / PNG)'],
      items: [
        {
          id: 'dc1',
          item: 'Logotipo institucional que se imprimirá tanto en tarjeta como en lona.',
          correctCategory: 'Vectorial (SVG / PDF)',
          explanation: 'Los vectores escalan a cualquier tamaño sin perder nitidez.',
        },
        {
          id: 'dc2',
          item: 'Fotografía de un producto para publicar en una tienda en línea.',
          correctCategory: 'Mapa de bits (JPG / PNG)',
          explanation: 'Las fotografías se componen de píxeles y se optimizan mejor en JPG/WebP/PNG.',
        },
        {
          id: 'dc3',
          item: 'Icono minimalista para la barra de navegación de un sitio web.',
          correctCategory: 'Vectorial (SVG / PDF)',
          explanation: 'SVG pesa muy poco y se ve nítido en pantallas de alta densidad.',
        },
      ],
    },
    spotErrorActivity: {
      title: 'Detecta el fallo de accesibilidad y legibilidad',
      scenario:
        'Un volante digital usa letras gris claro de 9 px sobre una fotografía brillante llena de detalles, sin ningún recuadro ni sombreado detrás del texto.',
      options: [
        {
          id: 'de1',
          label: 'Usar una fotografía real relacionada con el evento.',
          isError: false,
          explanation: 'Las fotografías relevantes aportan contexto cuando se integran bien.',
        },
        {
          id: 'de2',
          label: 'Texto diminuto con bajo contraste directamente sobre un fondo fotográfico complejo.',
          isError: true,
          explanation:
            '¡Correcto! Sin contraste suficiente ni tamaño legible, el mensaje se vuelve ilegible; se resuelve con un velo oscuro/sólido detrás del texto y mayor tamaño.',
        },
        {
          id: 'de3',
          label: 'Incluir fecha y enlace de registro.',
          isError: false,
          explanation: 'Son datos esenciales del mensaje.',
        },
      ],
    },
  },

  'NX-EV-101': {
    courseCode: 'NX-EV-101',
    diagramId: 'design_hierarchy',
    diagramTitle: 'Sistema completo de Fotografía Digital (Exposición · Luz · Revelado)',
    diagramSubtitle: 'Del control manual del Triángulo de Exposición al revelado RAW y curaduría de portafolio',
    diagramTakeaways: [
      'Equilibra apertura (f-stop), velocidad de obturación e ISO leyendo el histograma antes de disparar.',
      'Modela luz natural (hora dorada, ventana) o LED + rebotador controlando temperatura en Kelvin.',
      'Captura en RAW/DNG, revela de forma no destructiva (Lightroom, Darktable o Snapseed) y exporta en sRGB.',
    ],
    analogy: {
      title: 'Analogía visual: Llenar un vaso de agua sin derramarlo',
      concept: 'Triángulo de Exposición (Apertura, Obturación e ISO)',
      everydayImage: 'La apertura es el grosor del grifo, la velocidad es el tiempo que lo dejas abierto y el ISO es el tamaño del vaso.',
      explanation: 'Puedes llenar el mismo nivel de luz con distintas combinaciones, pero cada variable cambia la estética: desenfoque de fondo, congelación de movimiento o limpieza sin ruido.',
      limitNote: 'Límite: si el vaso se desborda (altas luces quemadas al borde derecho del histograma), el blanco puro pierde textura de forma irreversible.',
    },
    comparison: {
      title: 'Disparo en Automático JPEG vs. Flujo Manual RAW Profesional',
      scenario: 'Fotografías un retrato junto a una ventana con exterior muy soleado.',
      wrongLabel: 'Modo Automático en JPEG sin lectura de luz',
      wrongExample: 'La cámara promedia la escena, quema el rostro o el cielo, dispara a 1/20 s trepidado y comprime en JPEG 8-bit sin margen de recuperación.',
      wrongWhy: 'Las zonas quemadas quedan en blanco plano y cualquier intento de edición rompe los tonos de piel.',
      rightLabel: 'Modo Manual/Pro en RAW con histograma controlado',
      rightExample: 'Sujeto a 45° de la ventana, f/2.2, 1/250 s, ISO 100, foco al ojo y RAW expuesto protegiendo altas luces para revelar en Darktable/Lightroom.',
      rightWhy: 'Conserva nitidez en ojos, transiciones suaves en piel y rango dinámico completo para web o impresión.',
    },
    flashcards: [
      { front: '¿Qué cambia al pasar de f/1.8 a f/8?', back: 'Entra menos luz al sensor, pero aumenta drásticamente la profundidad de campo manteniendo nítidos sujeto y fondo.', hint: 'Apertura y nitidez.' },
      { front: '¿Por qué leer el histograma y no solo la pantalla LCD?', back: 'El brillo de la pantalla engaña bajo el sol; el histograma muestra objetivamente si hay sombras empastadas o altas luces quemadas.', hint: 'Exposición real.' },
      { front: '¿Qué perfil de color debes usar al exportar para Instagram o web?', back: 'sRGB, porque es el estándar universal de navegadores y celulares y evita que los colores se vean apagados.', hint: 'Exportación web.' },
    ],
    orderActivity: {
      title: 'Ordena el flujo profesional de una sesión fotográfica',
      instruction: 'Secuencia desde la preparación de toma hasta la entrega del portafolio.',
      correctOrder: [
        { id: 'ev-1', text: 'Activar captura RAW/DNG, ajustar balance de blancos y calibrar Triángulo de Exposición + histograma.' },
        { id: 'ev-2', text: 'Componer con capas, óptica adecuada y luz dirigida verificando foco al ojo y bordes limpios.' },
        { id: 'ev-3', text: 'Realizar culling en 2 pasadas y revelar en Lightroom, Darktable o Snapseed de forma no destructiva.' },
        { id: 'ev-4', text: 'Exportar en sRGB (web) o 300 PPI (impresión) y respaldar originales bajo la regla 3-2-1.' },
      ],
      successExplanation: 'Exacto: este orden protege la calidad óptica desde la captura y agiliza la entrega final.',
    },
    classifyActivity: {
      title: 'Clasifica cada parámetro fotográfico según su efecto',
      instruction: 'Asigna cada ajuste técnico a la etapa correcta.',
      categories: ['Captura y exposición', 'Revelado y entrega'],
      items: [
        { id: 'evc1', item: 'Velocidad 1/500 s, enfoque AF-C y lectura del histograma para congelar acción.', correctCategory: 'Captura y exposición', explanation: 'Define nitidez real y protección de luces en el instante del disparo.' },
        { id: 'evc2', item: 'Curva tonal en S suave, ajuste HSL de piel, exportación sRGB y respaldo 3-2-1.', correctCategory: 'Revelado y entrega', explanation: 'Da acabado consistente y preserva tus archivos originales sin deterioro.' },
      ],
    },
    spotErrorActivity: {
      title: 'Detecta el error técnico en el retrato',
      scenario: 'Fotografiaste a una persona corriendo en el parque usando AF-S, velocidad 1/30 s y JPEG bajo sol duro del mediodía.',
      options: [
        { id: 'ev-e1', label: 'Faltó subir el ISO a 12800 para oscurecer el sol.', isError: false, explanation: 'Subir ISO a pleno sol sobreexpone la imagen y genera ruido digital innecesario.' },
        { id: 'ev-e2', label: 'Velocidad demasiado lenta (1/30 s), enfoque AF-S inadecuado para movimiento y falta de RAW o sombra suave.', isError: true, explanation: '¡Correcto! Para sujetos en movimiento usa AF-C, mínimo 1/500 s, sombra abierta o hora dorada y archivo RAW.' },
      ],
    },
  },

  'NX-SA-101': {
    courseCode: 'NX-SA-101',
    diagramId: 'design_hierarchy',
    diagramTitle: 'Estructura de una micro-serie animada (Frutinovela)',
    diagramSubtitle: 'Del elenco fijo y el cliffhanger al montaje vertical seriado',
    diagramTakeaways: [
      'Usa 2 a 4 personajes opuestos con ancla visual y firma verbal reconocible.',
      'Mantén 2 o 3 escenarios fijos y separa Bloque Fijo / Bloque Variable en tus prompts.',
      'Combina lip-sync focal con planos de reacción y subtítulos en zona segura.',
    ],
    analogy: {
      title: 'Analogía visual: Un set de comedia clásica',
      concept: 'Biblia de serie y escenarios fijos',
      everydayImage: 'En una sitcom, casi todo ocurre en el mismo café o sala con 3 o 4 personajes inolvidables.',
      explanation: 'Mantener pocas locaciones y rasgos fijos permite reconocer la serie al instante y ahorra horas de producción.',
      limitNote: 'Límite: no repitas el mismo conflicto plano; haz evolucionar secretos y relaciones.',
    },
    comparison: {
      title: 'Video suelto vs. Micro-serie episódica',
      scenario: 'Quieres construir una audiencia que regrese cada semana por tus personajes.',
      wrongLabel: 'Clips aislados sin conexión',
      wrongExample: 'Cambiar personajes, voces y estilo visual en cada publicación.',
      wrongWhy: 'El público no recuerda quién es quién ni tiene motivos para seguir la historia.',
      rightLabel: 'Mini-temporada con continuidad',
      rightExample: 'Elenco fijo, 3 escenarios constantes, gancho en 0–3 s y cierre con «Continuará...».',
      rightWhy: 'Crea reconocimiento inmediato y hábito de retorno capítulo tras capítulo.',
    },
    flashcards: [
      { front: '¿Qué es un ancla visual?', back: 'Un accesorio o color fijo que ayuda a reconocer al personaje entre capítulos.', hint: 'Continuidad de elenco.' },
      { front: '¿Qué es la regla de un gesto?', back: 'Pedir una sola micro-acción por clip imagen-a-video para evitar deformaciones.', hint: 'Animación limpia.' },
      { front: '¿Qué es un cliffhanger limpio?', back: 'Cerrar resolviendo el micro-momento pero abriendo una pregunta concreta hacia la Parte siguiente.', hint: 'Retención seriada.' },
    ],
    orderActivity: {
      title: 'Ordena el flujo de un episodio de serie animada',
      instruction: 'Organiza las etapas de producción por lotes.',
      correctOrder: [
        { id: 'sa-1', text: 'Escribir guion corto de 4 tiempos con acotaciones de emoción.' },
        { id: 'sa-2', text: 'Generar imágenes con Bloque Fijo y revisar continuidad de miradas.' },
        { id: 'sa-3', text: 'Grabar/generar voces contrastantes y animar gestos puntuales.' },
        { id: 'sa-4', text: 'Montar con subtítulos por personaje, acentos sonoros y etiqueta de IA.' },
      ],
      successExplanation: 'Correcto: producir por lotes mantiene la continuidad visual y vocal entre capítulos.',
    },
    classifyActivity: {
      title: 'Clasifica: Bloque Fijo vs. Bloque Variable',
      instruction: 'Ubica cada dato del prompt maestro donde corresponde.',
      categories: ['Bloque Fijo (toda la temporada)', 'Bloque Variable (cambia por plano)'],
      items: [
        { id: 'sa-c1', item: 'Accesorio insignia y color dominante del protagonista.', correctCategory: 'Bloque Fijo (toda la temporada)', explanation: 'Mantiene reconocible al personaje en cada capítulo.' },
        { id: 'sa-c2', item: 'Emoción facial y dirección de mirada de la escena actual.', correctCategory: 'Bloque Variable (cambia por plano)', explanation: 'Varía según el diálogo y el plano/contraplano.' },
        { id: 'sa-c3', item: 'Estética 3D estilizada y paleta global de iluminación.', correctCategory: 'Bloque Fijo (toda la temporada)', explanation: 'Unifica visualmente todos los episodios.' },
      ],
    },
    spotErrorActivity: {
      title: 'Detecta el error de continuidad',
      scenario: 'Escena 1: Fresa mira a la derecha. Escena 2 (contraplano): Aguacate también mira a la derecha.',
      options: [
        { id: 'sa-e1', label: 'El eje de mirada no se cruza: parece que ambos miran a la pared.', isError: true, explanation: 'En plano y contraplano, las miradas deben oponerse (derecha vs. izquierda).' },
        { id: 'sa-e2', label: 'Usar subtítulos con buen contraste en zona segura.', isError: false, explanation: 'Eso mejora la legibilidad en móvil.' },
      ],
    },
  },

  'NX-AC-101': {
    courseCode: 'NX-AC-101',
    diagramId: 'video_storyboard',
    diagramTitle: 'Flujo híbrido Stop Motion + IA (Del taller físico a la pantalla)',
    diagramSubtitle: 'De la biblia táctil y el mini-set anti-flicker al borrado de rigs con Clean Plate y mezcla -16 LUFS',
    diagramTakeaways: [
      'Protege siempre la cadencia on twos (12 poses por segundo dentro de 24 fps): evita interpolar a 60 fps con IA.',
      'Bloquea exposición, foco, balance de blancos y luz antes del cuadro 1, y captura siempre un Clean Plate del set vacío.',
      'Cuantiza cualquier efecto digital o de IA a 12 fps (Posterize Time) y aplica grano fílmico unificador al final.',
    ],
    analogy: {
      title: 'Analogía visual: Un taller de relojería iluminado como cine clásico',
      concept: 'Stop Motion híbrido práctico-digital',
      everydayImage: 'Tallar una escultura en madera real a mano y usar un microscopio digital solo para retirar el polvo y los alambres invisibles.',
      explanation: 'Igual que LAIKA en Wildwood, la emoción nace de materiales físicos y micro-movimientos reales; la IA solo acelera el prototipado, el borrado de soportes y la extensión de fondos.',
      limitNote: 'Límite: delegar el movimiento completo del personaje a video generativo sin control de cuadros produce derretimiento plástico y rompe la magia táctil.',
    },
    comparison: {
      title: 'Interpolación ciega a 60 fps vs. Cadencia artesanal on twos (12 fps)',
      scenario: 'Terminaste una escena en plastilina de 8 segundos a 12 fps y quieres que luzca con calidad de largometraje.',
      wrongLabel: 'Aplicar interpolación IA (RIFE) a 60 fps',
      wrongExample: 'Forzar fotogramas sintéticos intermedios para suavizar todo el movimiento al estilo videojuego.',
      wrongWhy: 'Genera artefactos fantasma, derrite las texturas y destruye la estética artesanal que distingue al stop motion.',
      rightLabel: 'Mantener 12 fps on twos + Clean Plate + grano fílmico',
      rightExample: 'Retirar el rig metálico usando el Clean Plate, igualar cualquier VFX a 12 fps y añadir foley físico real.',
      rightWhy: 'Conserva la huella táctil, el peso físico y el ritmo cinematográfico de obras como Wildwood y Pinocchio.',
    },
    flashcards: [
      { front: '¿Qué es un Clean Plate (Placa Limpia)?', back: 'Una fotografía del set vacío con la misma luz y encuadre que permite borrar rigs y soportes en segundos sin reconstruir píxeles a ciegas.', hint: 'Regla de oro antes de animar.' },
      { front: '¿Por qué los estudios como LAIKA usan Caras de Reemplazo 3D?', back: 'Para intercambiar expresiones y visemas precisos con imanes de neodimio manteniendo volumen táctil y continuidad perfecta.', hint: 'Rapid Prototyping en Wildwood.' },
      { front: '¿Cómo evitar el flicker (parpadeo) en rodaje?', back: 'Bloqueando exposición manual, ISO fijo, balance de blancos, foco manual, tapando ventanas exteriores y usando disparador remoto.', hint: 'Estabilidad cuadro a cuadro.' },
    ],
    orderActivity: {
      title: 'Ordena el flujo de producción Stop Motion + IA',
      instruction: 'Organiza las etapas desde la dirección de arte hasta el estreno.',
      correctOrder: [
        { id: 'ac-1', text: 'Diseñar biblia táctil, prototipos 3D con IA y esqueleto articulado sin spring-back.' },
        { id: 'ac-2', text: 'Montar mini-set con perspectiva forzada, bloquear cámara en manual y capturar Clean Plate.' },
        { id: 'ac-3', text: 'Animar cuadro a cuadro on twos (12 fps) en Dragonframe o móvil cuidando arcos y pausas.' },
        { id: 'ac-4', text: 'Borrar rigs con Clean Plate + SAM 2, cuantizar VFX a 12 fps y mezclar foley a -16/-14 LUFS.' },
      ],
      successExplanation: 'Exacto: la disciplina física en set hace que la posproducción con IA sea limpia, rápida y fiel al cine artesanal.',
    },
    classifyActivity: {
      title: 'Clasifica cada práctica en Artesanía Física o Posproducción Híbrida IA',
      instruction: 'Asigna cada acción a su departamento correspondiente.',
      categories: ['Artesanía física en set', 'Posproducción híbrida con IA'],
      items: [
        { id: 'ac-c1', item: 'Envejecimiento (weathering) con acrílicos mate, alambre trenzado e imanes de neodimio.', correctCategory: 'Artesanía física en set', explanation: 'Aporta peso, textura real y estabilidad mecánica antes de fotografiar.' },
        { id: 'ac-c2', item: 'Segmentación con SAM 2 + Clean Plate para borrar el rig de vuelo y las costuras faciales.', correctCategory: 'Posproducción híbrida con IA', explanation: 'Limpia soportes invisibles sin alterar la luz ni la textura real del muñeco.' },
        { id: 'ac-c3', item: 'Cuantizar niebla y extensión de cielo a 12 fps (Posterize Time) más grano fílmico unificador.', correctCategory: 'Posproducción híbrida con IA', explanation: 'Integra el elemento digital con la cadencia y textura del set físico.' },
      ],
    },
    spotErrorActivity: {
      title: 'Detecta el error que arruina la toma en set y posproducción',
      scenario: 'Un realizador deja la ventana abierta con sol cambiante, activa el balance de blancos automático y luego pasa su corto por un interpolador IA a 60 fps.',
      options: [
        { id: 'ac-e1', label: 'La luz solar cambiante + AWB generan flicker severo y la interpolación a 60 fps destruye la cadencia táctil on twos.', isError: true, explanation: 'Siempre bloquea luz y cámara en manual, usa luz artificial estable y preserva los 12 fps.' },
        { id: 'ac-e2', label: 'Capturar un Clean Plate del escenario vacío antes de colocar el muñeco.', isError: false, explanation: 'El Clean Plate es la práctica profesional indispensable para borrar rigs limpiamente.' },
      ],
    },
  },

  'NX-MP-101': {
    courseCode: 'NX-MP-101',
    diagramId: 'video_storyboard',
    diagramTitle: 'Lenguaje audiovisual: Planos y línea de tiempo',
    diagramSubtitle: 'De la idea en storyboard al montaje con ritmo, imagen y sonido claros',
    diagramTakeaways: [
      'Cada plano cumple una función: Plano General ubica, Plano Medio conversa, Primer Plano transmite emoción.',
      'El audio limpio importa tanto como la imagen: reduce eco y acércate al micrófono.',
      'Ordenar carpetas de clips antes de editar ahorra horas en el montaje.',
    ],
    analogy: {
      title: 'Analogía visual: Armar las piezas de un relato en orden',
      concept: 'Edición y montaje audiovisual',
      everydayImage: 'Ordenar fotografías de un viaje sobre una mesa eliminando las borrosas para contar la mejor historia en 60 segundos.',
      explanation:
        'Editar no es solo pegar clips; es elegir qué momento entra, cuánto dura y qué sonido lo acompaña para sostener el interés del espectador.',
      limitNote:
        'Límite de la analogía: el video integra movimiento y audio simultáneo; la continuidad de mirada, luz y volumen requiere atención técnica adicional.',
    },
    comparison: {
      title: 'Comparativa práctica: Grabación improvisada vs. Toma planificada',
      scenario: 'Video educativo de 90 segundos grabado con celular en casa.',
      wrongLabel: 'Grabación sin preparación',
      wrongExample: 'Ventana detrás de ti (contraluz fuerte), celular lejos captando eco del cuarto y sin guion previo.',
      wrongWhy:
        'Tu rostro queda oscuro, el audio suena lejano y las pausas largas obligan a repetir tomas.',
      rightLabel: 'Grabación planificada con equipo básico',
      rightExample: 'Luz natural frente a ti (a 45°), celular estable a la altura de los ojos, cuarto con cortinas/cojines para reducir eco y guion de 3 bloques.',
      rightWhy:
        'Con el mismo celular obtienes imagen nítida, rostro iluminado y voz clara lista para editar.',
    },
    flashcards: [
      {
        front: '¿Para qué sirve un guion de dos columnas?',
        back: 'Separa a la izquierda lo que se ve en pantalla (VIDEO/planos) y a la derecha lo que se escucha (AUDIO/voz y música).',
        hint: 'Coordina imagen y sonido antes de grabar.',
      },
      {
        front: '¿Qué es la regla de los tercios al encuadrar?',
        back: 'Dividir el encuadre en una cuadrícula de 3×3 y ubicar los ojos o punto de interés cerca de las intersecciones superiores.',
        hint: 'Evita dejar demasiado aire vacío arriba de la cabeza.',
      },
      {
        front: '¿Qué relación de aspecto se usa para Reels/TikTok vs. YouTube horizontal?',
        back: '9:16 (vertical, 1080×1920) para formatos cortos verticales; 16:9 (horizontal, 1920×1080) para YouTube y escritorio.',
        hint: 'Piensa en la orientación del teléfono.',
      },
    ],
    orderActivity: {
      title: 'Ordena las etapas de una producción audiovisual',
      instruction: 'Organiza el flujo desde la planeación hasta la publicación.',
      correctOrder: [
        { id: 'mp-1', text: 'Preproducción: definir idea, audiencia, guion y lista de tomas.' },
        { id: 'mp-2', text: 'Producción: revisar luz, audio, encuadre y grabar las escenas.' },
        { id: 'mp-3', text: 'Organización: respaldar archivos y clasificar clips por carpetas.' },
        { id: 'mp-4', text: 'Postproducción: editar ritmo, mezclar audio, subtitular y exportar.' },
      ],
      successExplanation:
        'Perfecto: planificar antes de grabar y organizar el material antes de editar evita rehacer trabajo.',
    },
    classifyActivity: {
      title: 'Clasifica: ¿Preproducción o Postproducción?',
      instruction: 'Ubica cada tarea en la fase correcta del proyecto audiovisual.',
      categories: ['Preproducción', 'Postproducción'],
      items: [
        {
          id: 'mc1',
          item: 'Escribir el guion de dos columnas y dibujar el storyboard.',
          correctCategory: 'Preproducción',
          explanation: 'Se realiza antes de encender la cámara para guiar el rodaje.',
        },
        {
          id: 'mc2',
          item: 'Nivelar el volumen de la música debajo de la voz y añadir subtítulos.',
          correctCategory: 'Postproducción',
          explanation: 'Son ajustes de montaje y mezcla durante la edición.',
        },
        {
          id: 'mc3',
          item: 'Verificar batería, espacio de almacenamiento y limpieza del lente.',
          correctCategory: 'Preproducción',
          explanation: 'Es parte de la lista de verificación previa al rodaje.',
        },
      ],
    },
    spotErrorActivity: {
      title: 'Detecta el error técnico más común en edición',
      scenario:
        'Al exportar un tutorial, la música de fondo tiene el mismo volumen que la narración y el video usa 6 transiciones giratorias distintas cada 3 segundos.',
      options: [
        {
          id: 'me1',
          label: 'Usar música de fondo instrumental libre de derechos.',
          isError: false,
          explanation: 'La música instrumental con licencia adecuada enriquece el ritmo.',
        },
        {
          id: 'me2',
          label: 'Dejar la música al mismo volumen que la voz y abusar de transiciones llamativas.',
          isError: true,
          explanation:
            '¡Correcto! La voz debe destacar claramente por encima de la música y los cortes limpios mantienen profesionalismo sin distraer.',
        },
        {
          id: 'me3',
          label: 'Exportar en MP4 (H.264) a 1080p.',
          isError: false,
          explanation: 'Es el estándar más compatible para plataformas digitales.',
        },
      ],
    },
  },

  'NX-BI-103': {
    courseCode: 'NX-BI-103',
    diagramId: 'marketing_funnel',
    diagramTitle: 'Embudo de conversión y recorrido del cliente',
    diagramSubtitle: 'Acompañar desde el primer contacto hasta la confianza y recompra',
    diagramTakeaways: [
      'No todas las personas están listas para comprar hoy: primero descubren y confían.',
      'Combina medios propios (sitio web, lista de correo) con redes sociales para no depender de un solo algoritmo.',
      'Mide acciones reales (consultas, clics, retención), no solo «me gusta».',
    ],
    analogy: {
      title: 'Analogía visual: Una conversación honesta en una cafetería local',
      concept: 'Marketing de contenidos y propuesta de valor',
      everydayImage: 'Un barista que explica el origen del café y ofrece una muestra antes de pedirte comprar una bolsa completa.',
      explanation:
        'El marketing efectivo construye confianza aportando información útil y cumpliendo lo que promete, en lugar de gritar descuentos sin contexto.',
      limitNote:
        'Límite de la analogía: en entornos digitales la conversación ocurre de forma masiva y asincrónica, por lo que requiere medir datos reales y respetar normas de privacidad.',
    },
    comparison: {
      title: 'Comparativa práctica: Promesa vacía vs. Propuesta de valor clara',
      scenario: 'Panadería artesanal local en México que busca pedidos por WhatsApp.',
      wrongLabel: 'Mensaje genérico e incomprobable',
      wrongExample: '«¡El mejor pan del mundo garantizado 1000%! Compra ya.»',
      wrongWhy:
        'No explica qué hace especial al producto, no da datos prácticos y usa superlativos exagerados poco creíbles.',
      rightLabel: 'Mensaje claro y útil',
      rightExample:
        '«Pan de masa madre horneado cada mañana en Col. Narvarte. Menú del día y pedidos por WhatsApp con entrega en tu zona.»',
      rightWhy:
        'Especifica producto, diferencial real, ubicación y siguiente paso claro para el cliente.',
    },
    flashcards: [
      {
        front: '¿Qué significa SEO (Search Engine Optimization)?',
        back: 'Optimizar la estructura, títulos y contenido útil de un sitio para aparecer de forma orgánica cuando alguien busca en Google.',
        hint: 'Visibilidad orgánica en buscadores.',
      },
      {
        front: '¿Qué es un medio propio frente a un medio prestado?',
        back: 'Tu sitio web o lista de email son medios propios bajo tu control; las redes sociales son plataformas externas sujetas a cambios de algoritmo.',
        hint: 'Control directo vs. plataforma de terceros.',
      },
      {
        front: '¿Qué diferencia a una métrica de vanidad de un indicador accionable?',
        back: 'Las métricas de vanidad (vistas aisladas) no muestran impacto; los indicadores accionables (clics, registros, ventas) guían decisiones reales.',
        hint: 'Número bonito vs. decisión de negocio.',
      },
    ],
    orderActivity: {
      title: 'Ordena las etapas del recorrido del cliente',
      instruction: 'Acomoda las 4 fases desde el primer contacto hasta la recomendación.',
      correctOrder: [
        { id: 'bi-1', text: 'Descubrimiento: la persona identifica una necesidad y conoce tu proyecto.' },
        { id: 'bi-2', text: 'Consideración: compara opciones y consume contenido útil que genera confianza.' },
        { id: 'bi-3', text: 'Decisión: consulta precios claros y realiza su compra o registro.' },
        { id: 'bi-4', text: 'Fidelización: recibe buena atención posventa y recomienda la marca.' },
      ],
      successExplanation:
        'Exacto: cada etapa necesita un tipo distinto de contenido y mensaje.',
    },
    classifyActivity: {
      title: 'Clasifica: Tráfico orgánico vs. Publicidad pagada',
      instruction: 'Identifica a qué canal pertenece cada acción.',
      categories: ['Canal orgánico', 'Publicidad pagada'],
      items: [
        {
          id: 'bc1',
          item: 'Publicar una guía útil que responde una pregunta frecuente en Google.',
          correctCategory: 'Canal orgánico',
          explanation: 'Atrae visitas mediante relevancia y SEO sin pagar por cada clic.',
        },
        {
          id: 'bc2',
          item: 'Pagar una campaña segmentada por ciudad para promocionar una apertura.',
          correctCategory: 'Publicidad pagada',
          explanation: 'Implica presupuesto directo para ampliar alcance segmentado.',
        },
        {
          id: 'bc3',
          item: 'Enviar un boletín mensual a clientes que dieron su permiso explícito.',
          correctCategory: 'Canal orgánico',
          explanation: 'Aprovecha una base propia con consentimiento previo.',
        },
      ],
    },
    spotErrorActivity: {
      title: 'Detecta el error en esta estrategia de email marketing',
      scenario:
        'Un negocio compra una lista de 5,000 correos desconocidos en internet y les envía promociones diarias sin botón para darse de baja.',
      options: [
        {
          id: 'be1',
          label: 'Usar correo electrónico para comunicarse con clientes.',
          isError: false,
          explanation: 'El email marketing con permiso es uno de los canales propios más efectivos.',
        },
        {
          id: 'be2',
          label: 'Enviar correos sin consentimiento previo y sin opción clara de baja.',
          isError: true,
          explanation:
            '¡Correcto! Viola buenas prácticas y privacidad, daña la reputación del dominio y envía los mensajes directo a spam.',
        },
        {
          id: 'be3',
          label: 'Medir tasas de apertura y clics.',
          isError: false,
          explanation: 'Analizar métricas ayuda a mejorar la utilidad de los envíos.',
        },
      ],
    },
  },

  'NX-BI-102': {
    courseCode: 'NX-BI-102',
    diagramId: 'business_canvas',
    diagramTitle: 'Lienzo Canvas de Modelo de Negocio (9 bloques)',
    diagramSubtitle: 'Visualiza en una sola hoja cómo creas, entregas y capturas valor de forma sostenible',
    diagramTakeaways: [
      'Un emprendimiento viable empieza validando un problema real antes de construir o invertir de más.',
      'Conocer costos fijos, costos variables y punto de equilibrio evita vender a pérdida.',
      'Un Producto Mínimo Viable (MVP) te permite probar en el mercado real con riesgo controlado.',
    ],
    analogy: {
      title: 'Analogía visual: Probar una receta antes de abrir un restaurante',
      concept: 'Producto Mínimo Viable (MVP) y validación',
      everydayImage: 'Preparar 15 porciones de prueba para vecinos y escuchar si pagarían por ellas antes de rentar un local grande.',
      explanation:
        'Validar en pequeño te da retroalimentación real de personas dispuestas a pagar, evitando gastar ahorros en supuestos no comprobados.',
      limitNote:
        'Límite de la analogía: un MVP debe resolver realmente el problema con calidad digna; «mínimo» significa enfocado, nunca descuidado.',
    },
    comparison: {
      title: 'Comparativa práctica: Emprender por corazonada vs. Validación paso a paso',
      scenario: 'Quieres lanzar un servicio digital de asesorías personalizadas.',
      wrongLabel: 'Invertir sin validar',
      wrongExample: 'Pagar 6 meses de software caro, logotipo costoso y anuncios antes de hablar con un solo cliente potencial.',
      wrongWhy:
        'Asumes gastos fijos sin comprobar si tu oferta resuelve un problema por el que alguien pagará.',
      rightLabel: 'Validación estructurada (MVP)',
      rightExample:
        'Entrevistar a 10 personas del perfil objetivo, definir paquete inicial claro, probar con 3 primeros clientes y ajustar precio según costos reales.',
      rightWhy:
        'Aprendes con datos reales, mantienes costos bajos y perfeccionas tu propuesta desde el primer mes.',
    },
    flashcards: [
      {
        front: '¿Qué diferencia hay entre costo fijo y costo variable?',
        back: 'El costo fijo se paga vendas o no (ej. internet o renta); el costo variable crece con cada unidad vendida (ej. empaque o comisión).',
        hint: '¿Cambia si vendes 1 o 100 unidades?',
      },
      {
        front: '¿Qué es el punto de equilibrio?',
        back: 'El número mínimo de ventas necesarias para cubrir todos tus costos sin perder ni ganar dinero.',
        hint: 'Ingresos totales = Costos totales.',
      },
      {
        front: '¿Qué problema resuelve el Lienzo Canvas?',
        back: 'Resume en 9 bloques visuales quién es tu cliente, qué valor entregas, por qué canales, qué recursos necesitas y cómo se sostiene financieramente.',
        hint: 'Mapa de una sola página.',
      },
    ],
    orderActivity: {
      title: 'Ordena los pasos para validar un emprendimiento digital',
      instruction: 'Coloca la secuencia lógica antes de escalar gastos.',
      correctOrder: [
        { id: 'em-1', text: 'Identificar un problema concreto y conversar con potenciales clientes.' },
        { id: 'em-2', text: 'Diseñar propuesta de valor y completar el Lienzo Canvas inicial.' },
        { id: 'em-3', text: 'Calcular costos, margen y precio sostenible (punto de equilibrio).' },
        { id: 'em-4', text: 'Lanzar un MVP sencillo, lograr las primeras ventas y ajustar con métricas.' },
      ],
      successExplanation:
        'Excelente: primero validas el problema y los números, y luego lanzas en pequeño para aprender con clientes reales.',
    },
    classifyActivity: {
      title: 'Clasifica: ¿Costo fijo o costo variable?',
      instruction: 'Identifica cómo se comporta cada gasto en un emprendimiento digital.',
      categories: ['Costo fijo', 'Costo variable'],
      items: [
        {
          id: 'emc1',
          item: 'Pago mensual de internet y electricidad del espacio de trabajo.',
          correctCategory: 'Costo fijo',
          explanation: 'Se mantiene estable mes a mes independientemente del número de pedidos.',
        },
        {
          id: 'emc2',
          item: 'Comisión por transacción que cobra una pasarela por cada venta.',
          correctCategory: 'Costo variable',
          explanation: 'Solo ocurre cuando se concreta una venta y escala con el volumen.',
        },
        {
          id: 'emc3',
          item: 'Caja de empaque y guía de envío de cada paquete vendido.',
          correctCategory: 'Costo variable',
          explanation: 'Depende directamente de cuántas unidades entregas.',
        },
      ],
    },
    spotErrorActivity: {
      title: 'Detecta el error financiero en este cálculo de precio',
      scenario:
        'Un emprendedor vende kits artesanales a $200 MXN porque los materiales le cuestan $150 MXN, pero olvidó incluir $45 MXN de empaque y $35 MXN de envío por pedido.',
      options: [
        {
          id: 'eme1',
          label: 'Calcular el costo de los materiales principales.',
          isError: false,
          explanation: 'Es el primer paso correcto del costeo.',
        },
        {
          id: 'eme2',
          label: 'Omitir costos variables ocultos (empaque y envío), lo que genera una pérdida de $30 MXN por venta.',
          isError: true,
          explanation:
            '¡Exacto! El costo real por unidad es $150 + $45 + $35 = $230 MXN; vender a $200 MXN significa perder dinero en cada pedido.',
        },
        {
          id: 'eme3',
          label: 'Publicar un precio claro en pesos mexicanos.',
          isError: false,
          explanation: 'La transparencia de precios es una buena práctica.',
        },
      ],
    },
  },

  'NX-WR-101': {
    courseCode: 'NX-WR-101',
    diagramId: 'novel_arc',
    diagramTitle: 'Estructura narrativa y pirámide de tensión',
    diagramSubtitle: 'Organiza premisa, personajes, conflictos y capítulos conservando tu voz literaria',
    diagramTakeaways: [
      'Toda novela memorable gira en torno a un protagonista con un deseo claro y un obstáculo real.',
      'La tensión sube mediante decisiones con consecuencias, no solo acumulando eventos sueltos.',
      'La IA ayuda a explorar alternativas y detectar inconsistencias; la voz y el criterio siempre son del autor.',
    ],
    analogy: {
      title: 'Analogía visual: Trazar el mapa de un viaje antes de caminar',
      concept: 'Estructura narrativa y escaleta de capítulos',
      everydayImage: 'Planear el punto de partida, las paradas clave, el puerto de montaña más difícil y el destino final de una expedición.',
      explanation:
        'Conocer los puntos de giro de tu novela evita bloqueos a mitad del manuscrito y te da libertad para improvisar paisajes y diálogos sin perder el rumbo.',
      limitNote:
        'Límite de la analogía: una historia viva cambia al escribirse; el mapa es una guía flexible que puedes ajustar cuando tus personajes evolucionan.',
    },
    comparison: {
      title: 'Comparativa práctica: Petición genérica a IA vs. Dirección autoral de escena',
      scenario: 'Escribes el capítulo 2 donde Elena descubre una carta oculta de su abuelo.',
      wrongLabel: 'Delegar la escritura sin voz propia',
      wrongExample: '«Escribe el capítulo 2 de mi novela donde Elena encuentra una carta misteriosa.»',
      wrongWhy:
        'Produce prosa genérica llena de clichés y desalineada con el tono y pasado de tus personajes.',
      rightLabel: 'Usar la IA como asistente editorial bajo tu dirección',
      rightExample:
        '«Lee este borrador de 300 palabras que escribí. Señala dónde decae el ritmo, propón 3 reacciones coherentes con una protagonista desconfiada y sugiere un cierre de capítulo con intriga sin cambiar mi tono sobrio.»',
      rightWhy:
        'El autor dirige la voz y la emoción; la IA funciona como caja de resonancia y apoyo de revisión.',
    },
    flashcards: [
      {
        front: '¿Qué es la premisa o «logline» de una novela?',
        back: 'Una o dos frases claras que sintetizan quién es el protagonista, qué objetivo persigue, qué obstáculo enfrenta y qué está en juego.',
        hint: 'La brújula de toda la historia.',
      },
      {
        front: '¿Qué diferencia a una trama externa de un arco interno del personaje?',
        back: 'La trama externa son los hechos visibles (resolver un misterio); el arco interno es la transformación emocional o de valores del protagonista.',
        hint: 'Lo que pasa afuera vs. cómo cambia por dentro.',
      },
      {
        front: '¿Por qué es clave revisar la continuidad entre capítulos?',
        back: 'Evita contradicciones en nombres, tiempos, objetos, motivaciones o reglas del mundo narrativo creadas en capítulos previos.',
        hint: 'Coherencia de principio a fin.',
      },
    ],
    orderActivity: {
      title: 'Ordena la estructura clásica de una novela',
      instruction: 'Coloca las 4 grandes etapas en secuencia narrativa.',
      correctOrder: [
        { id: 'wr-1', text: 'Planteamiento e incidente incitador que rompe la rutina del protagonista.' },
        { id: 'wr-2', text: 'Desarrollo con obstáculos crecientes, decisiones difíciles y giro intermedio.' },
        { id: 'wr-3', text: 'Clímax: enfrentamiento decisivo donde todo lo que está en juego se define.' },
        { id: 'wr-4', text: 'Desenlace: resolución coherente que muestra la transformación lograda.' },
      ],
      successExplanation:
        'Exacto: esta progresión sostiene el ritmo, eleva la tensión y entrega un cierre satisfactorio.',
    },
    classifyActivity: {
      title: 'Clasifica: Decisión del autor vs. Apoyo útil de la IA',
      instruction: 'Distingue qué corresponde al criterio creativo humano y dónde apoya bien la IA.',
      categories: ['Criterio insustituible del autor', 'Apoyo válido de la IA'],
      items: [
        {
          id: 'wrc1',
          item: 'Definir el tema central, la sensibilidad emocional y la voz final del manuscrito.',
          correctCategory: 'Criterio insustituible del autor',
          explanation: 'La identidad literaria y el sentido de la obra nacen del autor.',
        },
        {
          id: 'wrc2',
          item: 'Detectar repeticiones de muletillas o revisar coherencia temporal entre capítulos.',
          correctCategory: 'Apoyo válido de la IA',
          explanation: 'La revisión de patrones y consistencia es un apoyo práctico excelente.',
        },
        {
          id: 'wrc3',
          item: 'Explorar 5 nombres posibles para una aldea o lluvia de ideas de obstáculos secundarios.',
          correctCategory: 'Apoyo válido de la IA',
          explanation: 'Sirve como disparador creativo sobre el cual el autor elige y transforma.',
        },
      ],
    },
    spotErrorActivity: {
      title: 'Detecta el fallo narrativo en esta ficha de personaje',
      scenario:
        'Un escritor diseña a un protagonista que nunca comete errores, sabe resolver todo desde la página 1, no tiene miedos ni debilidades y logra su meta sin sacrificar nada.',
      options: [
        {
          id: 'wre1',
          label: 'Crear una ficha de personaje antes de redactar los capítulos.',
          isError: false,
          explanation: 'Preparar fichas de personaje fortalece la coherencia narrativa.',
        },
        {
          id: 'wre2',
          label: 'Diseñar un protagonista invencible sin defectos, conflicto real ni evolución posible.',
          isError: true,
          explanation:
            '¡Correcto! Sin vulnerabilidades, conflicto ni decisiones con costo, desaparece la tensión narrativa y el lector pierde interés.',
        },
        {
          id: 'wre3',
          label: 'Definir el género y el lector objetivo de la novela.',
          isError: false,
          explanation: 'Ayuda a calibrar el tono y las expectativas del lector.',
        },
      ],
    },
  },

  'NX-AV-101': {
    courseCode: 'NX-AV-101',
    diagramId: 'ai_video_workflow',
    diagramTitle: 'Flujo de producción de video con Inteligencia Artificial',
    diagramSubtitle: 'Guion → Storyboard → Personaje consistente → Generación de clips → Montaje final',
    diagramTakeaways: [
      'La consistencia visual nace antes de generar video: define una ficha fija de personaje, paleta y estilo.',
      'Los generadores actuales producen clips breves; el montaje humano une la historia con ritmo y audio.',
      'Describe plano, sujeto, acción, movimiento de cámara e iluminación de forma concreta.',
    ],
    analogy: {
      title: 'Analogía visual: Dirigir una escena con un guion técnico claro',
      concept: 'Prompts visuales y continuidad entre escenas',
      everydayImage: 'Dar a un equipo de arte y cámara la misma hoja de vestuario, paleta de colores y plano antes de filmar cada toma.',
      explanation:
        'Si cada escena describe al personaje con palabras distintas, parecerá una persona diferente. Mantener descriptores fijos y referencias visuales conserva la coherencia.',
      limitNote:
        'Límite de la analogía: los modelos generativos actuales todavía presentan variaciones en manos, texto en pantalla o rostro entre tomas; por eso se requieren pruebas, selección de clips y edición humana.',
    },
    comparison: {
      title: 'Comparativa práctica: Prompt genérico vs. Dirección audiovisual precisa',
      scenario: 'Escena de apertura para un micro-corto educativo sobre arquitectura sustentable.',
      wrongLabel: 'Instrucción ambigua',
      wrongExample: '«Haz un video futurista bonito de una ciudad verde.»',
      wrongWhy:
        'Falta encuadre, luz, movimiento de cámara y estilo; el resultado suele ser genérico e incoherente con el resto del video.',
      rightLabel: 'Instrucción con dirección visual',
      rightExample:
        '«Plano general aéreo lento (paneo suave hacia adelante), atardecer cálido dorado, azoteas con jardines comunitarios y paneles solares, estilo cinematográfico realista, paleta verde salvia y terracota, relación 16:9.»',
      rightWhy:
        'Define plano, movimiento de cámara, luz, ambiente, estilo y relación de aspecto coherente con el storyboard.',
    },
    flashcards: [
      {
        front: '¿Por qué conviene generar primero imágenes clave (keyframes) antes de animar a video?',
        back: 'Permite fijar el diseño del personaje, vestuario, encuadre y estilo visual con mayor control antes de generar movimiento.',
        hint: 'Flujo imagen → video.',
      },
      {
        front: '¿Qué elementos debe incluir una ficha de consistencia de personaje?',
        back: 'Rasgos fijos (edad aproximada, peinado, vestuario exacto, paleta de colores y estilo artístico) que se repiten en cada escena.',
        hint: 'Evita que el personaje cambie de ropa o rostro.',
      },
      {
        front: '¿Por qué el montaje final humano sigue siendo indispensable en video con IA?',
        back: 'Para recortar artefactos visuales, sincronizar narración, música y subtítulos, y adaptar correctamente el encuadre a 9:16 o 16:9.',
        hint: 'Un clip generado no es todavía una historia editada.',
      },
    ],
    orderActivity: {
      title: 'Ordena el flujo profesional de video con IA',
      instruction: 'Organiza los 4 pasos para lograr continuidad visual y narrativa.',
      correctOrder: [
        { id: 'av-1', text: 'Escribir guion breve y dividirlo en escenas numeradas (storyboard).' },
        { id: 'av-2', text: 'Generar referencias visuales fijas de personajes y escenarios.' },
        { id: 'av-3', text: 'Generar clips cortos indicando plano, luz y movimiento de cámara.' },
        { id: 'av-4', text: 'Editar secuencia completa con narración, música, subtítulos y exportación.' },
      ],
      successExplanation:
        'Correcto: planificar en guion e imágenes clave antes de generar clips garantiza coherencia visual.',
    },
    classifyActivity: {
      title: 'Clasifica: Dirección de escena vs. Edición final',
      instruction: 'Ubica cada acción en la etapa correspondiente del flujo.',
      categories: ['Dirección y generación visual', 'Edición y publicación'],
      items: [
        {
          id: 'avc1',
          item: 'Definir movimiento de cámara lento y paleta de iluminación cálida.',
          correctCategory: 'Dirección y generación visual',
          explanation: 'Guía cómo se construye visualmente la escena antes o durante la generación.',
        },
        {
          id: 'avc2',
          item: 'Sincronizar subtítulos legibles y balancear el volumen entre voz y música.',
          correctCategory: 'Edición y publicación',
          explanation: 'Se realiza en el editor de video al armar la pieza final.',
        },
        {
          id: 'avc3',
          item: 'Reencuadrar y exportar versiones en 9:16 vertical y 16:9 horizontal.',
          correctCategory: 'Edición y publicación',
          explanation: 'Adapta el proyecto terminado a los formatos de cada plataforma.',
        },
      ],
    },
    spotErrorActivity: {
      title: 'Detecta el error más común al crear videos con IA',
      scenario:
        'Un creador intenta generar un video completo de 3 minutos en un solo prompt largo sin storyboard, sin definir vestuario fijo del personaje y sin revisar artefactos antes de publicar.',
      options: [
        {
          id: 'ave1',
          label: 'Planear el proyecto para publicarse en redes sociales.',
          isError: false,
          explanation: 'Definir el canal destino ayuda a elegir duración y formato.',
        },
        {
          id: 'ave2',
          label: 'Intentar generar todo en una sola toma larga sin storyboard ni control de continuidad ni revisión.',
          isError: true,
          explanation:
            '¡Exacto! Los videos con IA se construyen escena por escena con referencias consistentes y luego se ensamblan y depuran en edición.',
        },
        {
          id: 'ave3',
          label: 'Agregar narración y subtítulos en el montaje.',
          isError: false,
          explanation: 'Mejora la comprensión y accesibilidad del video.',
        },
      ],
    },
  },
  'NX-LR-101': {
    courseCode: 'NX-LR-101',
    diagramId: 'novel_arc',
    diagramTitle: 'Ciclo editorial de lectura, escritura y revisión asistida por IA',
    diagramSubtitle: 'Lectura crítica → Intención y género → Borrador con voz propia → Crítica con IA → Edición y publicación',
    diagramTakeaways: [
      'Escribir con solvencia nace de leer con atención crítica: estructura, ritmo, subtexto e intención comunicativa.',
      'Cada género (cuento, microficción, poesía, ensayo, crónica o informe) exige un pacto propio con el lector.',
      'La IA apoya la lluvia de ideas y el diagnóstico editorial, pero la voz, la verificación documental y la autoría son humanas.',
    ],
    analogy: {
      title: 'Analogía visual: Un taller de lutería donde el instrumento es el lenguaje',
      concept: 'Voz autoral humana vs. Inteligencia artificial como asistente editorial',
      everydayImage: 'Un artesano diseña y afina cada cuerda de la guitarra; el afinador electrónico le señala desajustes, pero no compone la melodía.',
      explanation:
        'Cuando delegas la redacción completa a un modelo generativo, el texto suena genérico y pierde singularidad. Cuando escribes tu borrador y usas la IA para detectar ambigüedades, repeticiones o huecos argumentativos, el texto conserva tu voz con mayor precisión.',
      limitNote:
        'Límite importante: los modelos de lenguaje pueden inventar citas, fechas o fuentes (alucinaciones); toda referencia bibliográfica y dato real debe verificarse en fuentes primarias.',
    },
    comparison: {
      title: 'Comparativa práctica: Prosa genérica sin foco vs. Escritura precisa con voz propia',
      scenario: 'Apertura de una crónica urbana o cuento breve sobre una biblioteca nocturna.',
      wrongLabel: 'Texto genérico e impersonal',
      wrongExample: '«En el vibrante tapiz de la ciudad moderna, la biblioteca es un faro mágico que nos recuerda la importancia de leer libros cada día.»',
      wrongWhy:
        'Abusa de clichés predecibles, abstracciones vacías y un tono artificial típico de generaciones sin dirección autoral.',
      rightLabel: 'Escritura concreta y sensorial',
      rightExample:
        '«A las diez de la noche, cuando el resto de la avenida bajaba las cortinas metálicas, solo quedaban encendidas las lámparas verdes de la sala de lectura y el rumor lento de las páginas.»',
      rightWhy:
        'Muestra detalles concretos, ritmo respirable e imagen visual precisa sin dictarle al lector qué emoción debe sentir.',
    },
    flashcards: [
      {
        front: '¿Qué diferencia a la microficción de un simple resumen?',
        back: 'La microficción concentra tensión narrativa, elipsis y un giro o resonancia en pocas líneas; un resumen solo enumera hechos sin efecto estético.',
        hint: 'Lo que se omite importa tanto como lo que se nombra.',
      },
      {
        front: '¿Cuál es el orden correcto de la corrección por capas?',
        back: 'Primero estructura e intención (macroedición), luego claridad y ritmo de párrafos (estilo) y por último ortografía, puntuación y tipografía (ortotipografía).',
        hint: 'No tiene sentido pulir comas de un párrafo que luego eliminarás.',
      },
      {
        front: '¿Qué debes hacer siempre antes de citar una fuente sugerida por IA?',
        back: 'Verificar en la fuente primaria o catálogo editorial oficial que el autor, título, año y cita textual existan realmente.',
        hint: 'Los modelos generativos predicen palabras; no garantizan veracidad bibliográfica.',
      },
    ],
    orderActivity: {
      title: 'Ordena el proceso editorial de un texto original en AU-LR-101',
      instruction: 'Organiza las 4 fases desde la planeación hasta la publicación ética.',
      correctOrder: [
        { id: 'lr-1', text: 'Definir género, lector destinatario, intención comunicativa y esquema inicial.' },
        { id: 'lr-2', text: 'Redactar un primer borrador con voz propia y verificar todos los datos y fuentes.' },
        { id: 'lr-3', text: 'Aplicar revisión por capas (estructura, estilo y ortotipografía) usando IA solo como lector crítico.' },
        { id: 'lr-4', text: 'Maquetar en formato limpio (EPUB/PDF o web) respetando licencias, citas y derechos de autor.' },
      ],
      successExplanation:
        'Excelente: planear con intención, escribir con voz humana, corregir por capas y verificar fuentes garantiza textos memorables y rigurosos.',
    },
    classifyActivity: {
      title: 'Clasifica cada práctica: Uso ético de IA vs. Mala práctica editorial',
      instruction: 'Asigna cada situación a la categoría que corresponde.',
      categories: ['Uso editorial ético', 'Mala práctica'],
      items: [
        {
          id: 'lrc1',
          item: 'Pedir a la IA que señale repeticiones léxicas y párrafos confusos en un ensayo escrito por ti.',
          correctCategory: 'Uso editorial ético',
          explanation: 'Actúa como herramienta de diagnóstico estilístico mientras mantienes la autoría y el criterio final.',
        },
        {
          id: 'lrc2',
          item: 'Copiar en una reseña académica tres citas bibliográficas que la IA generó sin comprobar si existen.',
          correctCategory: 'Mala práctica',
          explanation: 'Incorporar fuentes inventadas compromete la integridad académica y la credibilidad del autor.',
        },
        {
          id: 'lrc3',
          item: 'Leer tu cuento en voz alta para ajustar la cadencia de los diálogos y eliminar muletillas.',
          correctCategory: 'Uso editorial ético',
          explanation: 'La lectura en voz alta es una técnica clásica e insustituible de corrección de ritmo.',
        },
      ],
    },
    spotErrorActivity: {
      title: 'Detecta el error editorial al preparar un ensayo literario con apoyo de IA',
      scenario:
        'Una estudiante investiga sobre el cuento hispanoamericano, genera el borrador completo con un solo prompt sin leer las obras originales, conserva citas sin verificar y publica el texto sin revisar coherencia ni estilo.',
      options: [
        {
          id: 'lre1',
          label: 'Leer primero el cuento original y tomar notas propias sobre su estructura.',
          isError: false,
          explanation: 'La lectura directa de la obra primaria es la base de todo análisis literario serio.',
        },
        {
          id: 'lre2',
          label: 'Generar el ensayo completo sin leer las obras, conservar citas sin verificar y omitir la revisión autoral.',
          isError: true,
          explanation:
            '¡Correcto! Sustituir la lectura crítica y aceptar fuentes sin verificar conduce a plagio accidental, alucinaciones y pérdida de voz propia.',
        },
        {
          id: 'lre3',
          label: 'Solicitar retroalimentación de claridad argumentativa sobre un borrador propio.',
          isError: false,
          explanation: 'Usar la IA como lector crítico sobre un texto propio fortalece la argumentación sin suplantar al autor.',
        },
      ],
    },
  },
  'NX-TK-101': {
    courseCode: 'NX-TK-101',
    diagramId: 'ai_video_workflow',
    diagramTitle: 'Sistema integral de creador en TikTok: Estrategia → IA → Studio → Monetización 2027',
    diagramSubtitle: 'Nicho y tendencia → Guion en tabla → Consistencia IA + 9:16 → TikTok Studio → 4 vías de ingreso',
    diagramTakeaways: [
      'Combina narrativa variada, consistencia visual con IA y dominio operativo de TikTok Studio.',
      'Evalúa tendencias por lotes (curva de retención, búsqueda, guardados y demografía real en México).',
      'Diversifica entre programas oficiales, colaboraciones, TikTok Shop/afiliados y modelos externos con cultura fiscal SAT.',
    ],
    analogy: {
      title: 'Analogía visual: De un video suelto a un estudio editorial con tablero de vuelo',
      concept: 'Producción creativa + TikTok Studio + Economía de creadores',
      everydayImage: 'Una revista digital que combina redacción clara, dirección de arte consistente y un tablero de lectura real para decidir qué publicar y cómo sostenerse.',
      explanation:
        'Crear clips atractivos sin leer métricas ni ordenar ingresos limita el proyecto; unir creatividad con IA, analítica en TikTok Studio y modelo financiero realista profesionaliza la cuenta.',
      limitNote:
        'Límite importante: ningún curso ni herramienta garantiza viralidad ni ingresos fijos; los requisitos oficiales de monetización en México deben verificarse en TikTok Studio (revisión base: 2026-12-29).',
    },
    comparison: {
      title: 'Comparativa práctica: Crecimiento improvisado vs. Gestión profesional en TikTok',
      scenario: 'Creador en México que busca construir comunidad y monetizar de forma sostenible en 2027.',
      wrongLabel: 'Publicación sin estrategia ni transparencia',
      wrongExample: 'Cambiar de nicho cada día, mirar solo «me gusta», ocultar patrocinios/IA y depender de una sola promesa de pago por vistas.',
      wrongWhy:
        'Confunde a la audiencia, expone la cuenta a sanciones y vuelve frágiles los ingresos ante cualquier cambio de algoritmo.',
      rightLabel: 'Operación editorial y comercial diversificada',
      rightExample:
        'Calendario por lotes, bloque ancla IA, revisión semanal en TikTok Studio (retención/búsqueda) y combinación de vías (Creator Rewards, Shop afiliados, marcas y activos propios) con etiquetas AIGC/comerciales.',
      rightWhy:
        'Genera retención medible, confianza con audiencia y marcas, y mayor estabilidad financiera en el largo plazo.',
    },
    flashcards: [
      {
        front: '¿Qué diferencia a TikTok Studio de Creator Search Insights?',
        back: 'TikTok Studio analiza el rendimiento de tu propia cuenta; Creator Search Insights muestra qué buscan los usuarios para detectar nuevos temas.',
        hint: 'Uno mira hacia adentro y el otro hacia la demanda real.',
      },
      {
        front: '¿Qué requisitos base se verificaron en México (2026-12-29) para Creator Rewards?',
        back: '18+ años, 10,000 seguidores, 100,000 vistas auténticas/30 días, cuenta personal en buen estado y videos originales mayores de 1 minuto.',
        hint: 'Los pagos dependen de vistas calificadas, sin tarifa fija garantizada.',
      },
      {
        front: '¿Cómo se calcula una comisión estimada de afiliado en TikTok Shop México?',
        back: '(Precio efectivamente pagado − Reembolsos) × Tasa de comisión definida por cada vendedor.',
        hint: 'Verifica siempre identidad, cuenta bancaria y devoluciones.',
      },
    ],
    orderActivity: {
      title: 'Ordena el ciclo profesional de AU-TK-101',
      instruction: 'Organiza las 4 etapas desde la estrategia hasta la monetización sostenible.',
      correctOrder: [
        { id: 'tk-1', text: 'Definir nicho, pilares editoriales y guion en tabla con hook honesto y formato adecuado.' },
        { id: 'tk-2', text: 'Producir personajes/escenas consistentes con IA y editar en 9:16 con voz limpia y subtítulos seguros.' },
        { id: 'tk-3', text: 'Publicar con SEO nativo y etiquetas AIGC/comerciales, y analizar retención en TikTok Studio.' },
        { id: 'tk-4', text: 'Diversificar ingresos entre programas oficiales, marcas, Shop/afiliados y modelos externos con orden SAT.' },
      ],
      successExplanation:
        'Excelente: estrategia, consistencia creativa, analítica en TikTok Studio y diversificación ética consolidan una carrera sostenible en 2027.',
    },
    classifyActivity: {
      title: 'Clasifica: Programa oficial de TikTok vs. Negocio/modelo externo',
      instruction: 'Asigna cada fuente de ingreso a su categoría correcta.',
      categories: ['Programa oficial TikTok', 'Modelo externo / propio'],
      items: [
        {
          id: 'tkc1',
          item: 'Creator Rewards Program (videos originales > 1 min en cuenta personal elegible).',
          correctCategory: 'Programa oficial TikTok',
          explanation: 'Es un programa nativo regulado y liquidado directamente por TikTok.',
        },
        {
          id: 'tkc2',
          item: 'Taller digital, consultoría o tienda propia dirigida desde el enlace de tu biografía.',
          correctCategory: 'Modelo externo / propio',
          explanation: 'Es un activo propio con mayor control frente a cambios de algoritmo.',
        },
        {
          id: 'tkc3',
          item: 'TikTok Series (colecciones premium de pago dentro de la app).',
          correctCategory: 'Programa oficial TikTok',
          explanation: 'Se comercializa dentro de las herramientas nativas de monetización de TikTok.',
        },
      ],
    },
    spotErrorActivity: {
      title: 'Detecta el error crítico al monetizar una cuenta en México',
      scenario:
        'Un creador cambia a cuenta Business para buscar más vistas, promete un sueldo fijo mensual garantizado por Creator Rewards, oculta enlaces de afiliado y no registra canjes en especie para el SAT.',
      options: [
        {
          id: 'tke1',
          label: 'Separar sus ingresos del proyecto y llevar registro mensual en $MXN.',
          isError: false,
          explanation: 'El orden financiero básico desde el inicio es una buena práctica indispensable.',
        },
        {
          id: 'tke2',
          label: 'Usar cuenta Business esperando cobrar Creator Rewards, prometer pagos fijos, ocultar afiliación y omitir registro fiscal de canjes.',
          isError: true,
          explanation:
            '¡Correcto! Creator Rewards requiere cuenta personal, no existen pagos fijos garantizados y tanto la afiliación como los ingresos en especie requieren transparencia y control fiscal.',
        },
        {
          id: 'tke3',
          label: 'Verificar periódicamente los requisitos oficiales en TikTok Studio y sat.gob.mx.',
          isError: false,
          explanation: 'Consultar fuentes oficiales evita decisiones basadas en rumores.',
        },
      ],
    },
  },
};

export interface DecisionSimChoice {
  id: string;
  label: string;
  isOptimal: boolean;
  feedback: string;
}

export interface DecisionSimulation {
  title: string;
  purpose: string;
  scenario: string;
  choices: DecisionSimChoice[];
}

export const COURSE_DECISION_SIMULATIONS: Record<CollectionCourseCode, DecisionSimulation> = {
  'NX-AI-101': {
    title: 'Simulador de Prompt: Mejora un resultado con IA',
    purpose: 'Practicar cómo estructurar instrucciones claras y verificables sin delegar el criterio humano.',
    scenario:
      'Necesitas un resumen comparativo de 3 herramientas gratuitas de productividad para estudiantes, en una tabla breve y sin inventar precios.',
    choices: [
      {
        id: 'ai-s1',
        label: 'Escribir: «Dime las mejores apps de productividad y sus precios exactos de hoy.»',
        isOptimal: false,
        feedback:
          'Riesgo alto de alucinación: pedir precios actuales sin fuente suele generar cifras desactualizadas y una respuesta demasiado vaga.',
      },
      {
        id: 'ai-s2',
        label:
          'Escribir rol, público, formato de tabla de 3 columnas (herramienta, uso escolar, límite gratuito) e indicar que si no tiene certeza de un dato lo señale para verificarlo.',
        isOptimal: true,
        feedback:
          '¡Excelente decisión! Defines estructura, público y control anti-alucinación, manteniendo la verificación humana al final.',
      },
      {
        id: 'ai-s3',
        label: 'Copiar la primera respuesta larga que entregue la IA sin revisarla.',
        isOptimal: false,
        feedback:
          'Nunca publiques ni estudies contenido de IA sin verificar hechos, vigencia y pertinencia.',
      },
    ],
  },
  'NX-NV-101': {
    title: 'Rescate de capítulo: Consistencia y Lip-Sync',
    purpose: 'Elegir el flujo correcto para evitar deriva visual y errores de boca sin quemar créditos.',
    scenario: 'Una escena de cocina sale perfecta salvo los últimos 0.8 s donde se deforma una mano, y en la toma siguiente hablan dos personajes a la vez en el mismo cuadro.',
    choices: [
      { id: 'nv-s1', label: 'Publicar el defecto y pedir que el mismo lip-sync mueva dos bocas simultáneas.', isOptimal: false, feedback: 'Dos hablantes confunden al modelo y la mano deformada rompe el realismo costumbrista.' },
      { id: 'nv-s2', label: 'Recortar los 0.8 s defectuosos, cubrir con reacción y usar plano-contraplano con un solo hablante por clip.', isOptimal: true, feedback: 'Exacto: ahorra créditos, preserva continuidad y entrega lip-sync limpio y ritmo televisivo.' },
    ],
  },

  'NX-DS-101': {
    title: 'Auditoría visual: Corrige un cartel saturado',
    purpose: 'Aplicar jerarquía visual, contraste y regla 60-30-10 en una pieza real.',
    scenario:
      'Diseñas un anuncio para redes sociales y notas que el título, la fecha y 5 párrafos tienen el mismo tamaño sobre un fondo con textura muy cargada.',
    choices: [
      {
        id: 'ds-s1',
        label: 'Agregar 3 colores neón más y cambiar cada línea a una tipografía distinta.',
        isOptimal: false,
        feedback:
          'Más colores y fuentes rompen la unidad visual y dificultan la lectura rápida en celular.',
      },
      {
        id: 'ds-s2',
        label:
          'Limpiar el fondo con espacio en blanco (60%), definir 1 título protagonista, 1 dato clave destacado y máximo 2 familias tipográficas con alto contraste.',
        isOptimal: true,
        feedback:
          '¡Decisión de diseño acertada! La jerarquía clara y el espacio negativo guían la mirada al mensaje principal en segundos.',
      },
      {
        id: 'ds-s3',
        label: 'Reducir los márgenes al mínimo para que quepa todo el texto.',
        isOptimal: false,
        feedback:
          'Eliminar márgenes genera saturación visual; sintetizar el mensaje es siempre mejor que apretar texto.',
      },
    ],
  },
  'NX-EV-101': {
    title: 'Rescate en sesión: Retrato en interior con contraluz y sombras duras',
    purpose: 'Aplicar luz de ventana, control del Triángulo de Exposición y archivo RAW en condiciones reales.',
    scenario: 'Fotografías a un emprendedor en su taller junto a una ventana luminosa: en modo automático el rostro sale oscuro, la ventana completamente quemada y la imagen ligeramente movida.',
    choices: [
      { id: 'ev-s1', label: 'Mantener modo automático en JPEG, usar flash frontal del celular y aclarar todo luego con filtro.', isOptimal: false, feedback: 'El flash frontal aplana el rostro y crea brillos duros; además un JPEG quemado ya perdió detalle recuperable.' },
      { id: 'ev-s2', label: 'Colocar al sujeto a 45° de la ventana con un rebotador blanco opuesto, disparar en RAW a f/2.8, 1/160 s, ISO moderado y enfocar al ojo cercano.', isOptimal: true, feedback: 'Exacto: la luz lateral de ventana modela el rostro con suavidad, el rebotador suaviza sombras y el RAW conserva rango dinámico limpio.' },
    ],
  },
  'NX-SA-101': {
    title: 'Auditoría de episodio: Corrige una escena de frutinovela',
    purpose: 'Aplicar continuidad de mirada, regla de un gesto y subtítulos en zona segura.',
    scenario:
      'En el capítulo 2 de tu serie animada, ambos personajes miran al mismo lado al discutir y los subtítulos quedan tapados por la descripción de la app.',
    choices: [
      {
        id: 'sa-s1',
        label: 'Agregar 3 colores neón más y acelerar el audio al doble.',
        isOptimal: false,
        feedback: 'Empeora la lectura y rompe la continuidad visual del episodio.',
      },
      {
        id: 'sa-s2',
        label:
          'Corregir el eje de mirada (180°) para que se miren frente a frente, aplicar un gesto claro por toma y subir los subtítulos a la zona segura 9:16.',
        isOptimal: true,
        feedback:
          '¡Decisión de dirección acertada! Respetar el eje de 180° y la zona segura mantiene clara la discusión y legibles los subtítulos en móvil.',
      },
      {
        id: 'sa-s3',
        label: 'Bajar los subtítulos aún más al borde inferior y dejar las miradas igual.',
        isOptimal: false,
        feedback:
          'El texto quedará oculto tras la descripción de TikTok/Reels y el cruce de eje desorientará al espectador.',
      },
    ],
  },
  'NX-AC-101': {
    title: 'Auditoría de estudio: Rescata una toma de salto con rig antes de posproducción',
    purpose: 'Aplicar control anti-flicker, Clean Plate y cadencia táctil on twos (12 fps) estilo Wildwood.',
    scenario:
      'Vas a animar a tu marioneta saltando entre dos ramas en miniatura sujetada por un brazo metálico (rig). La habitación tiene una ventana lateral y luego añadirás niebla generada con IA.',
    choices: [
      {
        id: 'ac-s1',
        label: 'Grabar con luz natural de ventana, cámara en automático y suavizar el salto con interpolación IA a 60 fps.',
        isOptimal: false,
        feedback: 'La luz cambiante producirá flicker severo y la interpolación a 60 fps derretirá la estética táctil del stop motion.',
      },
      {
        id: 'ac-s2',
        label:
          'Bloquear la ventana, fijar exposición/foco/WB en manual, capturar primero un Clean Plate del set vacío, animar a 12 fps y cuantizar la niebla IA también a 12 fps con grano fílmico.',
        isOptimal: true,
        feedback:
          '¡Decisión de estudio profesional! El bloqueo manual elimina el flicker, el Clean Plate borra el rig sin costuras y cuantizar el VFX a 12 fps integra el efecto con total naturalidad.',
      },
      {
        id: 'ac-s3',
        label: 'Reemplazar al muñeco físico por un video 100 % generado con IA sin usar cámara ni set.',
        isOptimal: false,
        feedback: 'Pierde la autenticidad táctil, la continuidad de personajes y el propósito artesanal del flujo híbrido.',
      },
    ],
  },
  'NX-MP-101': {
    title: 'Decisión de rodaje: Audio e iluminación con celular',
    purpose: 'Priorizar lo que más impacta la calidad percibida en un video digital.',
    scenario:
      'Grabarás un tutorial de 2 minutos en casa con tu celular. Tienes una ventana grande con luz natural y un cuarto vacío con mucho eco.',
    choices: [
      {
        id: 'mp-s1',
        label: 'Grabarte de espaldas a la ventana en el cuarto con eco y arreglar todo con filtros en edición.',
        isOptimal: false,
        feedback:
          'El contraluz oscurece tu rostro y el eco severo rara vez se corrige por completo en postproducción.',
      },
      {
        id: 'mp-s2',
        label:
          'Colocarte frente a la luz natural de la ventana, grabar en una habitación con muebles/cortinas que absorban eco y acercar el micrófono o celular en soporte estable.',
        isOptimal: true,
        feedback:
          '¡Excelente criterio audiovisual! Luz suave frontal, encuadre estable y audio limpio elevan cualquier producción sin equipo costoso.',
      },
      {
        id: 'mp-s3',
        label: 'Poner música de fondo a volumen alto para tapar el eco de la voz.',
        isOptimal: false,
        feedback:
          'La música alta compite con la voz y hace que el espectador abandone el video.',
      },
    ],
  },
  'NX-BI-103': {
    title: 'Simulador de campaña: Diagnóstico de métricas',
    purpose: 'Interpretar métricas reales y ajustar una estrategia de marketing sin gastar a ciegas.',
    scenario:
      'Una cafetería local publica videos con muchas vistas, pero casi nadie pregunta por pedidos ni visita su enlace de menú.',
    choices: [
      {
        id: 'bi3-s1',
        label: 'Invertir más presupuesto en la misma publicación sin cambiar el mensaje.',
        isOptimal: false,
        feedback:
          'Escalar un anuncio que no convierte solo multiplica el gasto sin resolver la falta de propuesta de valor o llamada a la acción.',
      },
      {
        id: 'bi3-s2',
        label:
          'Revisar la propuesta de valor, añadir una llamada a la acción clara (ubicación, horario y pedido) y medir clics/mensajes reales en lugar de solo vistas.',
        isOptimal: true,
        feedback:
          '¡Muy bien! Las vistas son métricas de alcance; las decisiones comerciales deben guiarse por clics, consultas y ventas reales.',
      },
      {
        id: 'bi3-s3',
        label: 'Borrar la cuenta y empezar desde cero en otra red social.',
        isOptimal: false,
        feedback:
          'El problema no es la plataforma sino la claridad del mensaje y la conexión entre el contenido y la acción esperada.',
      },
    ],
  },
  'NX-BI-102': {
    title: 'Simulador de costos y validación de emprendimiento',
    purpose: 'Calcular viabilidad real antes de invertir recursos en un negocio digital.',
    scenario:
      'Quieres lanzar un servicio digital de plantillas personalizadas. Tus costos mensuales fijos son $600 MXN y cada venta tiene un costo variable de $50 MXN. Piensas vender a $250 MXN.',
    choices: [
      {
        id: 'bi2-s1',
        label: 'Con un margen de $200 MXN por venta, necesitas 3 ventas al mes para cubrir costos fijos; primero valida con 5 clientes potenciales antes de pagar herramientas extra.',
        isOptimal: true,
        feedback:
          '¡Cálculo y estrategia exactos! $250 − $50 = $200 de margen de contribución; $600 / $200 = 3 ventas de punto de equilibrio.',
      },
      {
        id: 'bi2-s2',
        label: 'Bajar el precio a $40 MXN para conseguir muchos clientes rápido.',
        isOptimal: false,
        feedback:
          'Vender por debajo del costo variable ($50 MXN) genera pérdida en cada operación: entre más vendes, más pierdes.',
      },
      {
        id: 'bi2-s3',
        label: 'Contratar software caro y publicidad masiva antes de hablar con un solo cliente.',
        isOptimal: false,
        feedback:
          'Primero se valida el problema y la disposición de pago con un MVP ligero.',
      },
    ],
  },
  'NX-WR-101': {
    title: 'Taller narrativo: Conserva tu voz literaria con IA',
    purpose: 'Usar la IA como apoyo creativo sin perder conflicto, subtexto ni identidad de autor.',
    scenario:
      'Pides a la IA un borrador del diálogo donde tu protagonista descubre una traición, pero el resultado suena melodramático y lleno de clichés.',
    choices: [
      {
        id: 'wr-s1',
        label: 'Dejar el diálogo genérico tal cual para terminar el capítulo más rápido.',
        isOptimal: false,
        feedback:
          'Los diálogos genéricos desconectan al lector y borran la personalidad única de tus personajes.',
      },
      {
        id: 'wr-s2',
        label:
          'Indicar el temperamento reservado del personaje, el subtexto de lo que oculta y pedir 3 variaciones breves para reescribir tú la escena final con tu propia voz.',
        isOptimal: true,
        feedback:
          '¡Excelente oficio narrativo! La IA propone alternativas controladas, pero el criterio dramático y el estilo final siempre son del autor.',
      },
      {
        id: 'wr-s3',
        label: 'Pedirle a la IA que escriba toda la novela en un solo mensaje sin escaleta.',
        isOptimal: false,
        feedback:
          'Sin estructura por capítulos ni fichas de personajes, la trama pierde coherencia y continuidad rápidamente.',
      },
    ],
  },
  'NX-AV-101': {
    title: 'Taller audiovisual IA: Continuidad entre escenas',
    purpose: 'Planificar secuencias cortas coherentes con prompts audiovisuales precisos.',
    scenario:
      'Tu personaje cambia de ropa, edad e iluminación entre el plano 1 y el plano 2 de tu video corto generado con IA.',
    choices: [
      {
        id: 'av-s1',
        label: 'Publicar el video así y esperar que el público no note los saltos visuales.',
        isOptimal: false,
        feedback:
          'Los saltos bruscos de vestuario e iluminación rompen la inmersión narrativa del espectador.',
      },
      {
        id: 'av-s2',
        label:
          'Definir una ficha fija de personaje (rasgos, vestuario, paleta e iluminación), reutilizar imagen de referencia y generar planos cortos (3–5 s) organizados en storyboard.',
        isOptimal: true,
        feedback:
          '¡Directiva profesional! Controlar la hoja de referencia visual y trabajar por planos cortos maximiza la continuidad en montaje.',
      },
      {
        id: 'av-s3',
        label: 'Escribir prompts totalmente distintos para cada escena sin mencionar el estilo visual.',
        isOptimal: false,
        feedback:
          'Sin anclas visuales repetidas (estilo, luz, paleta y vestuario), el modelo reinventa la estética en cada generación.',
      },
    ],
  },
  'NX-LR-101': {
    title: 'Simulador editorial: Preserva tu voz y el rigor documental con IA',
    purpose: 'Elegir decisiones éticas y de calidad literaria al combinar redacción propia con asistencia de inteligencia artificial.',
    scenario:
      'Debes entregar una crónica cultural de 1,200 palabras para una revista digital. Escribiste tu borrador tras entrevistar a dos libreros, pero sientes que el tercer bloque pierde ritmo y te falta confirmar el año de publicación de un poemario citado.',
    choices: [
      {
        id: 'lr-s1',
        label: 'Pedir a la IA que reescriba toda la crónica desde cero en tono poético y aceptar el año que sugiera sin comprobarlo.',
        isOptimal: false,
        feedback:
          'Perderías la autenticidad de tus entrevistas, introducirías clichés y te expondrías a publicar una fecha inventada (alucinación).',
      },
      {
        id: 'lr-s2',
        label: 'Pedir a la IA un diagnóstico de ritmo y redundancias sobre el tercer bloque manteniendo tu borrador, leer los ajustes en voz alta y verificar el año del poemario en un catálogo editorial oficial.',
        isOptimal: true,
        feedback:
          '¡Decisión impecable! Conservas tu voz y reporteo original, aprovechas la IA como editor crítico y garantizas rigor bibliográfico.',
      },
      {
        id: 'lr-s3',
        label: 'Publicar el primer borrador sin revisar para evitar cualquier cambio en el texto.',
        isOptimal: false,
        feedback:
          'La primera versión casi siempre necesita revisión por capas (estructura, ritmo y ortotipografía) antes de llegar al lector.',
      },
    ],
  },
  'NX-TK-101': {
    title: 'Simulador TikTok Studio y Monetización 2027 (México)',
    purpose: 'Elegir decisiones basadas en datos reales de retención, transparencia y sostenibilidad financiera.',
    scenario:
      'Tu cuenta educativa en México tiene 11,500 seguidores, pero tu último video de 68 segundos perdió al 60 % en el segundo 2 y recibes oferta de reseñar un producto con pago en especie y comisión de afiliado.',
    choices: [
      {
        id: 'tk-s1',
        label: 'Cambiar a cuenta Business, ocultar el pago en especie para que parezca reseña natural y estirar el video a 90 segundos sin cambiar el inicio.',
        isOptimal: false,
        feedback:
          'Cambiar a cuenta Business deshabilita Creator Rewards, ocultar la relación comercial infringe transparencia y alargar el video empeora la caída inicial.',
      },
      {
        id: 'tk-s2',
        label: 'Mantener cuenta personal, diagnosticar el hook en TikTok Studio para probar una apertura directa (una sola variable), activar divulgación comercial y registrar el ingreso en especie para consulta fiscal con contador.',
        isOptimal: true,
        feedback:
          '¡Decisión sólida! Combina lectura precisa en TikTok Studio, elegibilidad preservada, transparencia ante la audiencia y orden fiscal en México.',
      },
      {
        id: 'tk-s3',
        label: 'Usar música comercial sin licencia muy fuerte y comprar seguidores para compensar.',
        isOptimal: false,
        feedback:
          'Infringir licencias y usar seguidores artificiales daña las señales algorítmicas y pone en riesgo la monetización.',
      },
    ],
  },
};

export function getPedagogicalKit(code: string): CoursePedagogicalKit | null {
  const upper = code.trim().toUpperCase();
  const normalized = (upper.startsWith('AU-') ? `NX-${upper.slice(3)}` : upper) as CollectionCourseCode;
  return COURSE_PEDAGOGICAL_KITS[normalized] ?? null;
}

export function getDecisionSimulation(code: string): DecisionSimulation | null {
  const upper = code.trim().toUpperCase();
  const normalized = (upper.startsWith('AU-') ? `NX-${upper.slice(3)}` : upper) as CollectionCourseCode;
  return COURSE_DECISION_SIMULATIONS[normalized] ?? null;
}

export {
  ALL_MODULE_LABS,
  auditModuleLabsUniqueness,
  getLabsForCourse,
  getModuleLab,
  type ModuleLabConfig,
  type ModuleLabAuditReport,
} from './moduleLabs';

