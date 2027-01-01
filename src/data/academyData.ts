import type {
  AdvancedPathway,
  Course,
  MethodologyStage,
  ModalityInfo,
  PublicationStatus,
  School,
  SchoolId,
  WorkshopEvent,
} from '../types/academy';

export const ACADEMIC_TRANSPARENCY_NOTICE =
  'Programa de formación continua 100 % autogestiva de AULEVORA — Academia Digital. Contenidos digitales estructurados para aprender a tu propio ritmo, sin horarios obligatorios y con clases en vivo opcionales. Precio individual: $250 MXN por programa. No cuenta con RVOE ni acreditación universitaria oficial.';

export const SCHOOLS: School[] = [
  {
    id: 'ai-technology',
    index: '01',
    name: 'AULEVORA AI & Technology',
    shortName: 'AI & Technology',
    tagline: 'Inteligencia artificial práctica, herramientas cotidianas, prompts y primeros pasos en programación.',
    description:
      'Acerca la inteligencia artificial y la tecnología digital a cualquier persona, sin requerir formación técnica previa. Enfocada en uso práctico, productividad cotidiana, automatización accesible y fundamentos guiados.',
    editorialFocus: 'Tecnología explicada con claridad, ejercicios paso a paso y aplicación inmediata en estudio y trabajo.',
    accentHex: '#7653D6',
    accentLabel: 'Violeta',
    imageUrl: '/src/assets/images/school_ai_tech_1798320293818.jpg',
    imageAlt: 'Prisma óptico computacional en obsidiana y titanio cepillado representando AULEVORA AI & Technology',
    competencies: [
      'Uso práctico de herramientas de IA desde cero',
      'Comunicación efectiva mediante prompts estructurados',
      'Automatización cotidiana e introducción a la programación asistida',
    ],
    layoutVariant: 'wide-left',
  },
  {
    id: 'media-production',
    index: '02',
    name: 'AULEVORA Media & Production',
    shortName: 'Media & Production',
    tagline: 'Creación audiovisual, imágenes con IA, video corto, fotografía digital y animación desde cero.',
    description:
      'Formación práctica para creadores, estudiantes y principiantes que desean producir videos, fotografías, guiones, personajes y piezas animadas con herramientas accesibles y criterio visual.',
    editorialFocus: 'Aprender haciendo: desde la idea y el guion hasta piezas listas para compartir en plataformas digitales.',
    accentHex: '#C83DFF',
    accentLabel: 'Magenta neón',
    imageUrl: '/src/assets/images/school_media_production_1798320294784.jpg',
    imageAlt: 'Lente anamórfica de cine y rig de control de movimiento en estudio oscuro representando AULEVORA Media & Production',
    competencies: [
      'Creación de video, imagen y personajes con herramientas IA',
      'Edición audiovisual y guion para formatos cortos',
      'Bases de fotografía digital y animación',
    ],
    layoutVariant: 'cinematic-full',
  },
  {
    id: 'design-creative',
    index: '03',
    name: 'AULEVORA Design & Creative',
    shortName: 'Design & Creative',
    tagline: 'Diseño gráfico inicial, Canva, redes sociales, identidad visual, UX/UI e ilustración digital.',
    description:
      'Desarrolla el ojo visual y la capacidad de comunicar ideas con claridad mediante herramientas accesibles, principios fundamentales de diseño, presentaciones efectivas y flujos asistidos por IA.',
    editorialFocus: 'Principios visuales claros aplicados a piezas reales de comunicación, marca y experiencia digital.',
    accentHex: '#00E5FF',
    accentLabel: 'Cian eléctrico',
    imageUrl: '/src/assets/images/school_design_creative_1798320293359.jpg',
    imageAlt: 'Composición escultórica de aluminio anodizado, vidrio ahumado y lentes cian representando AULEVORA Design & Creative',
    competencies: [
      'Fundamentos de diseño gráfico, identidad y presentaciones',
      'Creación práctica en Canva, ilustración y redes sociales',
      'Primeros pasos en UX/UI y diseño asistido por IA',
    ],
    layoutVariant: 'editorial-right',
  },
  {
    id: 'education-human',
    index: '04',
    name: 'AULEVORA Education & Human Development',
    shortName: 'Education & Human Dev',
    tagline: 'Humanidades, literatura, redacción creativa, expresión escrita, pensamiento crítico y creatividad digital.',
    description:
      'Fortalece las competencias de lectura crítica, análisis literario, redacción profesional y escritura creativa asistida por inteligencia artificial. Combina tradición humanística, rigor editorial y herramientas digitales para formar autores, comunicadores y lectores críticos.',
    editorialFocus: 'Expresión escrita, interpretación literaria y creación textual ética con apoyo de inteligencia artificial.',
    accentHex: '#8FA7FF',
    accentLabel: 'Índigo claro',
    imageUrl: '/src/assets/images/school_education_human_1798320292869.jpg',
    imageAlt: 'Pabellón arquitectónico contemporáneo en pizarra oscura al atardecer representando AULEVORA Education & Human Development',
    competencies: [
      'Literatura universal, análisis de textos y géneros narrativos, líricos y ensayísticos',
      'Redacción creativa, académica, periodística y corrección de estilo',
      'Escritura asistida por IA con voz propia, verificación documental y ética autoral',
    ],
    layoutVariant: 'split-balanced',
  },
  {
    id: 'business-innovation',
    index: '05',
    name: 'AULEVORA Business & Innovation',
    shortName: 'Business & Innovation',
    tagline: 'Emprendimiento digital, negocios con IA, marketing inicial, marca personal y productividad.',
    description:
      'Entrega herramientas prácticas y comprensibles para iniciar proyectos digitales, comunicar propuestas en redes sociales, organizar el trabajo diario y dar los primeros pasos en comercio electrónico.',
    editorialFocus: 'Claridad estratégica y herramientas concretas para emprendedores, independientes y nuevos negocios.',
    accentHex: '#A78BFA',
    accentLabel: 'Lavanda',
    imageUrl: '/src/assets/images/school_business_innovation_1798320294820.jpg',
    imageAlt: 'Sede arquitectónica monolítica de vidrio oscuro y concreto al crepúsculo representando AULEVORA Business & Innovation',
    competencies: [
      'Emprendimiento digital, comercio electrónico y marca personal',
      'Marketing digital y redes sociales para negocios desde cero',
      'Productividad y negocios potenciados con IA',
    ],
    layoutVariant: 'architectural-grid',
  },
];

interface StarterCourseSeed {
  id: string;
  code: string;
  title: string;
  schoolId: SchoolId;
  category: string;
  durationWeeks: number;
  totalHours: number;
  modality: Course['modality'];
  publicationStatus: PublicationStatus;
  summary: string;
  description: string;
  objectives: string[];
  prerequisites?: string[];
  modules: Array<{ title: string; topics: string[] }>;
}

const DEFAULT_STARTER_PREREQUISITES = [
  'No se requieren conocimientos previos.',
  'Computadora, tablet o smartphone con acceso a internet y disposición para realizar ejercicios prácticos.',
];

function buildStarterCourse(seed: StarterCourseSeed): Course {
  return {
    id: seed.id,
    code: seed.code,
    title: seed.title,
    schoolId: seed.schoolId,
    category: seed.category,
    level: 'AULEVORA 01 — STARTER',
    durationWeeks: seed.durationWeeks,
    durationLabel: `${seed.totalHours} horas · ${seed.modules.length} módulos`,
    totalHours: seed.totalHours,
    modality: seed.modality,
    publicationStatus: seed.publicationStatus,
    summary: seed.summary,
    description: seed.description,
    objectives: seed.objectives,
    prerequisites: seed.prerequisites ?? DEFAULT_STARTER_PREREQUISITES,
    modules: seed.modules.map((mod, idx) => ({
      code: `M${idx + 1}`,
      title: mod.title,
      topics: mod.topics,
    })),
    academicNotice: ACADEMIC_TRANSPARENCY_NOTICE,
  };
}

const STARTER_SEEDS: StarterCourseSeed[] = [
  // =========================================================================
  // 01. NEXUS AI & TECHNOLOGY (8 programas)
  // =========================================================================
  {
    id: 'ai-intro-ia-cero',
    code: 'NX-AI-0101',
    title: 'Introducción a la Inteligencia Artificial desde Cero',
    schoolId: 'ai-technology',
    category: 'Fundamentos de IA',
    durationWeeks: 4,
    totalHours: 24,
    modality: 'Híbrido interactivo',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Comprende qué es la inteligencia artificial, cómo funciona en lenguaje cotidiano y cómo aprovecharla con criterio desde el primer día.',
    description:
      'Un recorrido accesible y libre de tecnicismos innecesarios para entender el ecosistema actual de inteligencia artificial, sus capacidades reales, sus límites y sus aplicaciones prácticas en la vida cotidiana, el estudio y el trabajo.',
    objectives: [
      'Entender los conceptos esenciales de la IA generativa y predictiva en lenguaje claro.',
      'Identificar casos de uso útiles, riesgos frecuentes y buenas prácticas de privacidad.',
      'Completar un primer kit práctico de tareas reales asistidas por IA.',
    ],
    modules: [
      {
        title: '¿Qué es y cómo funciona la IA hoy?',
        topics: [
          'Mapa claro de herramientas de texto, imagen, audio y video',
          'Mitos, límites reales y verificación de información',
        ],
      },
      {
        title: 'Primeras aplicaciones prácticas sin experiencia previa',
        topics: [
          'Asistencia en lectura, síntesis, planeación y organización',
          'Criterios de privacidad y uso responsable',
        ],
      },
      {
        title: 'Proyecto inicial aplicado',
        topics: [
          'Selección de un caso cotidiano o laboral',
          'Diseño de flujo práctico personal con herramientas de IA',
        ],
      },
    ],
  },
  {
    id: 'ai-chatgpt-principiantes',
    code: 'NX-AI-0102',
    title: 'ChatGPT para Principiantes',
    schoolId: 'ai-technology',
    category: 'Asistentes Conversacionales',
    durationWeeks: 4,
    totalHours: 20,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Aprende a conversar, redactar, resumir, investigar y organizar tareas cotidianas usando ChatGPT paso a paso.',
    description:
      'Programa práctico pensado para quienes abren ChatGPT por primera vez o desean pasar de preguntas sueltas a conversaciones estructuradas que ahorran tiempo y mejoran la calidad de sus textos y decisiones.',
    objectives: [
      'Configurar y navegar con soltura las funciones principales de ChatGPT.',
      'Formular instrucciones claras para redactar, resumir, traducir y planificar.',
      'Revisar y mejorar resultados iterando sobre cada respuesta.',
    ],
    modules: [
      {
        title: 'Primeros pasos y anatomía de una buena conversación',
        topics: [
          'Interfaz, historial, contextos y ajustes esenciales',
          'Cómo dar contexto, tono y formato sin complicarse',
        ],
      },
      {
        title: 'Usos prácticos en escritura, estudio y organización',
        topics: [
          'Correos, resúmenes, listas de tareas y lluvia de ideas',
          'Análisis de documentos y tablas sencillas',
        ],
      },
      {
        title: 'Aplicación con plantillas reutilizables',
        topics: [
          'Construcción de una biblioteca personal de instrucciones',
          'Verificación de datos y control de estilo propio',
        ],
      },
    ],
  },
  {
    id: 'ai-ingenieria-prompts',
    code: 'NX-AI-0103',
    title: 'Ingeniería de Prompts',
    schoolId: 'ai-technology',
    category: 'Prompting Práctico',
    durationWeeks: 5,
    totalHours: 30,
    modality: 'En vivo síncrono',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Domina estructuras claras para escribir instrucciones precisas que generen respuestas consistentes, útiles y confiables.',
    description:
      'Aprende a diseñar prompts como una habilidad transversal aplicable a cualquier asistente de IA. Trabajarás con patrones paso a paso, ejemplos de entrada/salida, roles y criterios de revisión.',
    objectives: [
      'Aplicar una estructura reproducible de rol, contexto, tarea, formato y límites.',
      'Reducir ambigüedad y mejorar la precisión mediante iteración guiada.',
      'Crear una colección de prompts reutilizables para proyectos propios.',
    ],
    modules: [
      {
        title: 'Estructura base de un prompt efectivo',
        topics: [
          'Componentes esenciales: rol, objetivo, audiencia y formato',
          'Errores comunes que generan respuestas genéricas',
        ],
      },
      {
        title: 'Técnicas prácticas paso a paso',
        topics: [
          'Uso de ejemplos (few-shot), restricciones y listas de verificación',
          'Descomposición de tareas complejas en pasos manejables',
        ],
      },
      {
        title: 'Laboratorio de prompts reutilizables',
        topics: [
          'Evaluación y mejora de resultados reales',
          'Entrega de manual personal de prompts probados',
        ],
      },
    ],
  },
  {
    id: 'ai-vida-diaria',
    code: 'NX-AI-0104',
    title: 'Herramientas de IA para la Vida Diaria',
    schoolId: 'ai-technology',
    category: 'Productividad Personal',
    durationWeeks: 4,
    totalHours: 20,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Integra asistentes y aplicaciones de IA en tu rutina personal: finanzas básicas, viajes, lectura, organización y bienestar práctico.',
    description:
      'Enfocado en simplificar actividades diarias con herramientas accesibles desde computadora o teléfono. Ideal para cualquier persona curiosa que quiera beneficios tangibles sin curvas técnicas complejas.',
    objectives: [
      'Seleccionar herramientas seguras y sencillas para tareas cotidianas.',
      'Organizar horarios, compras, viajes y metas personales con apoyo digital.',
      'Mantener el control humano y proteger datos personales sensibles.',
    ],
    modules: [
      {
        title: 'Organización personal y manejo del tiempo',
        topics: [
          'Planificación semanal, recordatorios y listas inteligentes',
          'Síntesis de artículos, audios y notas de voz',
        ],
      },
      {
        title: 'Vida práctica: hogar, viajes y presupuesto personal',
        topics: [
          'Itinerarios, menús semanales y comparativas claras',
          'Organización básica de gastos personales',
        ],
      },
      {
        title: 'Rutina digital segura y equilibrada',
        topics: [
          'Qué información no compartir en herramientas públicas',
          'Plan personal de adopción práctica',
        ],
      },
    ],
  },
  {
    id: 'ai-estudiantes-profesionales',
    code: 'NX-AI-0105',
    title: 'IA para Estudiantes y Profesionales',
    schoolId: 'ai-technology',
    category: 'Estudio y Trabajo',
    durationWeeks: 5,
    totalHours: 30,
    modality: 'Híbrido interactivo',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Acelera tu estudio, síntesis de lecturas, preparación de informes y presentaciones manteniendo integridad y pensamiento propio.',
    description:
      'Diseñado para estudiantes universitarios, técnicos y profesionales de cualquier sector que buscan trabajar y estudiar con mayor claridad utilizando asistentes de IA como apoyo crítico y ético.',
    objectives: [
      'Usar IA para comprender textos complejos, preparar exámenes y estructurar proyectos.',
      'Agilizar redacción de informes, minutas y comunicaciones profesionales.',
      'Aplicar criterios de integridad académica, citas y verificación de fuentes.',
    ],
    modules: [
      {
        title: 'IA como tutor personal y apoyo al estudio',
        topics: [
          'Mapas conceptuales, autoevaluaciones y explicación por niveles',
          'Uso ético y prevención de dependencia pasiva',
        ],
      },
      {
        title: 'Flujos de trabajo profesional cotidiano',
        topics: [
          'Síntesis de reuniones, borradores de documentos y hojas de cálculo',
          'Preparación de entrevistas y actualización de perfil',
        ],
      },
      {
        title: 'Caso aplicado a tu área de estudio o empleo',
        topics: [
          'Diseño de rutina semanal asistida con verificación humana',
        ],
      },
    ],
  },
  {
    id: 'ai-automatizacion',
    code: 'NX-AI-0106',
    title: 'Automatización con IA',
    schoolId: 'ai-technology',
    category: 'Automatización No-Code',
    durationWeeks: 6,
    totalHours: 36,
    modality: 'Laboratorio intensivo',
    publicationStatus: 'Próxima apertura',
    summary:
      'Conecta formularios, correos, hojas de cálculo y asistentes de IA sin escribir código para eliminar tareas repetitivas.',
    description:
      'Introducción paso a paso a la automatización visual (no-code) combinada con IA. Aprenderás a identificar procesos repetitivos y construir flujos automáticos simples, comprensibles y fáciles de mantener.',
    objectives: [
      'Mapear tareas repetitivas que pueden automatizarse de forma segura.',
      'Crear flujos visuales con disparadores, acciones y resúmenes con IA.',
      'Probar, supervisar y corregir automatizaciones básicas sin programar.',
    ],
    modules: [
      {
        title: 'Pensamiento de procesos y lógica visual',
        topics: [
          'Eventos, condiciones y acciones explicados desde cero',
          'Qué conviene automatizar y qué requiere revisión humana',
        ],
      },
      {
        title: 'Construcción de flujos no-code con IA',
        topics: [
          'Clasificación automática de mensajes y formularios',
          'Conexión entre correos, notas y hojas de cálculo',
        ],
      },
      {
        title: 'Pruebas y mini-sistema operativo personal',
        topics: [
          'Control de errores y buenas prácticas de orden',
          'Entrega de 2 automatizaciones funcionales de demostración',
        ],
      },
    ],
  },
  {
    id: 'ai-creacion-contenido',
    code: 'NX-AI-0107',
    title: 'Creación de Contenido con IA',
    schoolId: 'ai-technology',
    category: 'Contenido Digital',
    durationWeeks: 5,
    totalHours: 30,
    modality: 'Híbrido interactivo',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Planifica, redacta y produce piezas digitales coherentes combinando tu voz propia con herramientas generativas.',
    description:
      'Aprende un método práctico para crear artículos, publicaciones, guiones, boletines y recursos visuales asistidos por IA sin perder autenticidad ni caer en textos genéricos.',
    objectives: [
      'Definir tu tono editorial y pilares temáticos antes de generar borradores.',
      'Combinar herramientas de texto, imagen y audio en un flujo ordenado.',
      'Editar y humanizar cada pieza antes de publicarla.',
    ],
    modules: [
      {
        title: 'Estrategia de contenido e identidad de voz',
        topics: [
          'Calendario editorial simple e investigación de temas',
          'Cómo entrenar instrucciones con tu estilo propio',
        ],
      },
      {
        title: 'Producción multiformato asistida',
        topics: [
          'Posts, boletines, guiones breves y apoyos visuales',
          'Reutilización inteligente de una idea en distintos formatos',
        ],
      },
      {
        title: 'Curaduría, edición y publicación',
        topics: [
          'Revisión de calidad, veracidad y coherencia visual',
          'Portafolio inicial de piezas creadas',
        ],
      },
    ],
  },
  {
    id: 'ai-intro-programacion',
    code: 'NX-AI-0108',
    title: 'Introducción a la Programación con IA',
    schoolId: 'ai-technology',
    category: 'Programación Inicial',
    durationWeeks: 6,
    totalHours: 36,
    modality: 'En vivo síncrono',
    publicationStatus: 'Próxima apertura',
    summary:
      'Da tus primeros pasos en lógica de programación y crea pequeñas herramientas web guiándote con asistentes de IA.',
    description:
      'Pensado para personas que nunca han programado. Aprenderás los fundamentos de lógica, variables, decisiones y estructura web utilizando la IA como tutor paciente para comprender y probar cada línea de código.',
    objectives: [
      'Comprender los bloques fundamentales de la programación sin miedo al código.',
      'Usar asistentes de IA para explicar errores, practicar ejercicios y prototipar.',
      'Construir y entender una mini aplicación interactiva propia.',
    ],
    modules: [
      {
        title: 'Lógica básica y primeros pasos',
        topics: [
          'Cómo piensa un programa: entradas, pasos y resultados',
          'Variables, condiciones y repeticiones con ejemplos cotidianos',
        ],
      },
      {
        title: 'La web desde cero con apoyo de IA',
        topics: [
          'Estructura HTML, estilos básicos e interactividad sencilla',
          'Cómo pedir explicaciones y depurar errores paso a paso',
        ],
      },
      {
        title: 'Tu primera mini herramienta interactiva',
        topics: [
          'Planificación, construcción guiada y pruebas',
          'Presentación del proyecto inicial',
        ],
      },
    ],
  },

  // =========================================================================
  // 02. NEXUS MEDIA & PRODUCTION (8 programas)
  // =========================================================================
  {
    id: 'med-videos-ia-cero',
    code: 'NX-MD-0101',
    title: 'Creación de Videos con IA desde Cero',
    schoolId: 'media-production',
    category: 'Video con IA',
    durationWeeks: 5,
    totalHours: 30,
    modality: 'Híbrido interactivo',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Aprende a transformar ideas y guiones breves en videos completos utilizando herramientas actuales de generación y montaje.',
    description:
      'Introducción práctica a la producción de video asistida por inteligencia artificial. Desde el concepto y las escenas clave hasta la narración, música de ambiente y ensamblado final.',
    objectives: [
      'Planificar secuencias cortas coherentes antes de generar clips.',
      'Combinar generación de escenas, voz y subtítulos con criterio estético.',
      'Exportar una pieza audiovisual breve lista para compartir.',
    ],
    modules: [
      {
        title: 'Del concepto al storyboard visual',
        topics: [
          'Estructura narrativa breve y descripción de planos',
          'Coherencia visual entre escenas generadas',
        ],
      },
      {
        title: 'Generación de clips, voz y ritmo',
        topics: [
          'Prompts de cámara, luz y movimiento controlado',
          'Narración, música de fondo y subtitulado legible',
        ],
      },
      {
        title: 'Ensamblado y pieza audiovisual inicial',
        topics: [
          'Edición final, formato vertical/horizontal y exportación',
        ],
      },
    ],
  },
  {
    id: 'ai-contenido-viral-ia',
    code: 'AU-VC-101',
    title: 'Creación de Contenido Viral con Inteligencia Artificial',
    schoolId: 'ai-technology',
    category: 'Inteligencia Artificial y Creatividad Digital',
    durationWeeks: 6,
    totalHours: 12,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Crea formatos digitales originales con IA, narrativa serializada (frutinovelas y miniseries), personajes antropomórficos y programación creativa en HTML, CSS y JavaScript.',
    description:
      'Curso práctico y creativo enfocado en desarrollar formatos originales para TikTok, Instagram Reels y otras plataformas verticales: anatomía de la atención, storytelling serializado, personajes consistentes, minijuegos y retos en HTML/CSS/JS grabables, producción vertical y estrategia ética.',
    objectives: [
      'Comprender la anatomía del contenido digital con potencial de retención e interacción.',
      'Crear miniseries serializadas, frutinovelas y personajes antropomórficos consistentes.',
      'Construir animaciones, cuestionarios y minijuegos en HTML, CSS y JavaScript.',
      'Producir piezas verticales 9:16 y planificar estrategia, analítica y transparencia ética.',
    ],
    modules: [
      { title: 'Anatomía del Contenido Viral', topics: ['Hooks, algoritmos y retención'] },
      { title: 'Narrativa y Creación de Historias con IA', topics: ['Frutinovelas, guiones y cliffhangers'] },
      { title: 'Diseño de Personajes y Universos Digitales', topics: ['Antropomorfismo y consistencia'] },
      { title: 'Programación Creativa: HTML, CSS y JavaScript', topics: ['Animaciones, retos y minijuegos'] },
      { title: 'Producción, Edición y Presentación de Contenido', topics: ['Grabación de navegador y 9:16'] },
      { title: 'Estrategia, Publicación y Crecimiento Digital', topics: ['Calendario, métricas y ética IA'] },
    ],
  },
  {
    id: 'ai-tiktok-ia',
    code: 'AU-TK-101',
    title: 'Creación de Contenido para TikTok con Inteligencia Artificial',
    schoolId: 'ai-technology',
    category: 'Creatividad Digital, Inteligencia Artificial y Economía de Creadores',
    durationWeeks: 6,
    totalHours: 12,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'De la creatividad al crecimiento y la monetización digital: formatos virales, personajes IA consistentes, TikTok Studio y monetización 2027 verificada en México.',
    description:
      'Programa profesional de 6 módulos (40 unidades desarrolladas) enfocado en estrategia digital, storytelling y formatos seriados, creatividad visual con IA, producción y SEO nativo, dominio profundo de TikTok Studio y economía de creadores 2027 en México (Creator Rewards, LIVE, Series, TikTok One, TikTok Shop, modelos externos y cultura fiscal SAT). Sin programación web ni minijuegos.',
    objectives: [
      'Diseñar nicho, pilares editoriales y calendario sostenible comprendiendo algoritmos y tendencias.',
      'Escribir guiones ágiles y formatos seriados con hooks, re-hooks y cliffhangers honestos.',
      'Producir personajes y escenarios consistentes con IA y divulgación transparente AIGC.',
      'Dominar TikTok Studio (web y móvil), analítica de retención, demografía y monetización 2027 para México.',
    ],
    modules: [
      { title: 'Estrategia Digital y Fundamentos del Contenido Viral', topics: ['Ecosistema, nicho y Creative Center'] },
      { title: 'Storytelling, Guiones y Formatos de Contenido Viral', topics: ['Guion en tabla, series y formatos'] },
      { title: 'Creatividad Visual con Inteligencia Artificial', topics: ['Personajes consistentes y prompts'] },
      { title: 'Producción, Edición y Publicación de Contenido para Redes Sociales', topics: ['9:16, audio, SEO y accesibilidad'] },
      { title: 'TikTok Studio, Analítica y Crecimiento de Audiencias', topics: ['Retención, audiencias y optimización'] },
      { title: 'Monetización, Economía de Creadores y Negocios Digitales en 2027', topics: ['Programas México, Shop y SAT'] },
    ],
  },
  {
    id: 'lit-literatura-redaccion-ia',
    code: 'AU-LR-101',
    title: 'Literatura y Redacción Creativa con Inteligencia Artificial',
    schoolId: 'education-human',
    category: 'Humanidades, Literatura y Creatividad Digital',
    durationWeeks: 6,
    totalHours: 12,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Aprende a leer con mirada crítica, analizar obras literarias y escribir cuentos, poesía, ensayos, crónicas y textos profesionales con voz propia y apoyo ético de IA.',
    description:
      'Programa oficial de 6 módulos (48 unidades desarrolladas) en Humanidades, Literatura y Creatividad Digital. Recorre géneros literarios, literatura universal, técnicas narrativas, poesía, ensayo, crónica, redacción académica y profesional, escritura asistida por IA con verificación documental, corrección de estilo, edición y publicación digital en EPUB y PDF.',
    objectives: [
      'Analizar obras literarias distinguiendo géneros, movimientos históricos, lenguaje figurado e intención comunicativa.',
      'Redactar cuento breve, microficción, poesía, ensayo, crónica, reseña y textos profesionales con claridad y coherencia.',
      'Utilizar la inteligencia artificial como caja de resonancia editorial sin perder voz autoral ni rigor fáctico.',
      'Corregir, maquetar y publicar colecciones textuales digitales cumpliendo principios de ética y derechos de autor.',
    ],
    modules: [
      { title: 'Fundamentos de la Literatura, el Lenguaje y la Expresión Escrita', topics: ['Historia literaria, géneros, gramática y ortografía'] },
      { title: 'Análisis Literario, Interpretación y Cultura Escrita', topics: ['Narrativa, poesía, figuras retóricas y reseña'] },
      { title: 'Escritura Creativa y Desarrollo de la Voz Propia', topics: ['Poesía, microficción, cuento, ensayo y crónica'] },
      { title: 'Redacción Académica, Profesional y Comunicación Escrita', topics: ['Ensayo universitario, normas APA e informes'] },
      { title: 'Inteligencia Artificial Aplicada a la Literatura y la Redacción', topics: ['Prompts editoriales, verificación y ética autoral'] },
      { title: 'Edición, Producción Editorial y Publicación Digital', topics: ['Corrección ortotipográfica, PDF, publicación y portafolio'] },
    ],
  },
  {
    id: 'med-micro-novelas-ia',
    code: 'AU-NV-101',
    title: 'Producción de Micro-Novelas y Series Virales con IA (Formato Episódico)',
    schoolId: 'media-production',
    category: 'Micro-Novelas y Series Virales',
    durationWeeks: 6,
    totalHours: 12,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Diseña, produce y publica miniseries verticales fotorrealistas con personajes de distintos países y complexiones reales, expresiones de alto impacto, voces internacionales y estructura Parte 1 / Parte 2.',
    description:
      'Domina el formato de micro-novela costumbrista y surrealista con IA en vertical (9:16): biblia de serie, Character Sheets para personajes de distintos países, complexiones físicas (somatotipos) y kit de 5 expresiones fotorrealistas, guion de 4 tiempos adaptado por país con contraste de escala absurda, animación Image-to-Video en humor seco y comedia física, voces y acentos de otros países (Voice Design + STS nativo), lip-sync limpio, foley y montaje con cortes J/L.',
    objectives: [
      'Construir universos costumbristas/surrealistas con 2–3 arquetipos opuestos, contraste físico y 1–2 locaciones fijas.',
      'Mantener rostro, procedencia cultural, complexión física (somatotipo), kit de expresiones y luz 9:16 sin textura plástica.',
      'Escribir guiones de 45–60 s adaptados por país/región con disparadores de contraste de escala y cliffhangers.',
      'Dirigir expresiones intensas en Image-to-Video, producir voces de distintos países (Voice Design/STS), lip-sync limpio y publicar con transparencia IA.',
    ],
    modules: [
      { title: 'Anatomía del Formato «Novela Viral con IA» y Creación del Universo', topics: ['Costumbrismo surrealista', 'Fórmula de 3 s y cliffhanger', 'Arquetipos y locaciones fijas'] },
      { title: 'Consistencia de Personajes y Escenarios (Sin que Cambien de Cara)', topics: ['Casting por país y complexión física', 'Kit de 5 expresiones y vestuario ancla', 'Referencias, semillas y luz 9:16'] },
      { title: 'Guionismo Episódico, Humor Local y Disparadores Narrativos', topics: ['4 tiempos (45–60 s)', 'Diálogos y modismos por país', 'Contraste de escala, TV absurda y comment-bait'] },
      { title: 'Animación de Escenas (Image-to-Video) y Continuidad Cinematográfica', topics: ['Sujeto vs. cámara y comedia física', 'Expresiones intensas y peso corporal', 'Escalas TV y rescate de fallos'] },
      { title: 'Voces Regionales, Sincronización Labial (Lip-Sync) y Diseño Sonoro', topics: ['Voces y acentos de distintos países', 'Coherencia complexión-voz y STS nativo', 'Lip-sync individual, ambiente y foley'] },
      { title: 'Montaje, Subtítulos de Retención y Estrategia de Serie Viral', topics: ['Cortes J/L', 'Subtítulos en zona segura', 'Playlists, transparencia IA y calendario'] },
    ],
  },
  {
    id: 'med-fotografia-digital',
    code: 'AU-EV-101',
    title: 'Fotografía Digital: Técnica, Composición y Revelado Profesional',
    schoolId: 'media-production',
    category: 'Fotografía Digital y Revelado',
    durationWeeks: 6,
    totalHours: 12,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Domina el modo manual, la luz, la composición, el revelado RAW y la curaduría de portafolio con cámara (mirrorless/DSLR) o celular en modo Pro para lograr fotografías profesionales consistentes.',
    description:
      'Curso práctico actualizado a 2026 diseñado para quienes usan cámara mirrorless/DSLR o empiezan con celular en modo Pro/RAW. Aprenderás a controlar el Triángulo de Exposición y el histograma, componer con intención y óptica adecuada, modelar luz natural y LED económica, resolver 4 géneros reales (retrato, street, producto y nocturna), revelar archivos RAW de forma no destructiva (Lightroom, Darktable gratuito o Snapseed) y curar tu portafolio con respaldo 3-2-1.',
    objectives: [
      'Controlar el Triángulo de Exposición (apertura, obturación e ISO), el histograma y los modos de enfoque sin depender del modo automático.',
      'Aplicar composición avanzada, capas de profundidad y distancia focal para construir narrativas visuales limpias sin errores de encuadre.',
      'Modelar luz natural (hora dorada, ventana, nublado) y esquemas accesibles con LED y rebotadores controlando balance de blancos en Kelvin.',
      'Ejecutar capturas seguras por género, revelar archivos RAW sin destruir detalle, exportar en sRGB/impresión y curar una serie fotográfica coherente de 5 a 8 imágenes.',
    ],
    modules: [
      { title: 'Control Total y Triángulo de Exposición', topics: ['Apertura, obturación e ISO', 'Histograma y medición de luz', 'Enfoque AF-S, AF-C y manual'] },
      { title: 'Composición, Óptica y Narrativa Visual', topics: ['Tercios, líneas guía y capas', 'Gran angular, normal y teleobjetivo', 'Errores de encuadre antes del disparo'] },
      { title: 'Dominio de la Luz Natural y Artificial', topics: ['Dirección, calidad y Kelvin', 'Hora dorada, ventana y nublado', 'Luz LED continua y rebotadores'] },
      { title: 'Práctica por Géneros y Flujo de Toma', topics: ['Retrato y fotografía urbana', 'Producto y baja luz/nocturna', 'Checklist rápido previo al disparo'] },
      { title: 'Revelado Digital, Color y Exportación', topics: ['RAW vs. JPEG y rango dinámico', 'Flujo en Lightroom, Darktable y Snapseed', 'Exportación sRGB web vs. impresión'] },
      { title: 'Curaduría, Portafolio y Proyecto Final', topics: ['Culling y serie de 5–8 fotos', 'Respaldo 3-2-1 y metadatos', 'Proyecto final y rúbrica profesional'] },
    ],
  },
  {
    id: 'med-stop-motion-ia',
    code: 'AU-AC-101',
    title: 'Cine Stop Motion e Inteligencia Artificial: De la Artesanía Táctil al Flujo Híbrido',
    schoolId: 'media-production',
    category: 'Cine Stop Motion e Inteligencia Artificial',
    durationWeeks: 6,
    totalHours: 12,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Crea cine stop motion con estética táctil al estilo de Wildwood (LAIKA), Pinocchio y Wallace & Gromit combinando captura física cuadro a cuadro (12 fps) con IA para previsualización, prototipado 3D, borrado de rigs, VFX híbridos y foley.',
    description:
      'Programa completo diseñado para dominar el stop motion contemporáneo integrando la artesanía física con herramientas de IA 2027 sin perder textura real. Estudiarás casos reales como Wildwood (LAIKA, 132 minutos, ~142,000 caras impresas en 3D), Guillermo del Toro’s Pinocchio y Aardman; construirás personajes y mini-sets con perspectiva forzada y cero flicker, animarás en Dragonframe 5 o móvil con Clean Plates, borrarás rigs con SAM 2 e inpainting temporal, cuantizarás efectos a 12 fps y estrenarás tu microcorto con mezcla -16/-14 LUFS.',
    objectives: [
      'Analizar el flujo híbrido práctico-digital de largometrajes modernos como Wildwood (LAIKA) y proteger la cadencia táctil on twos (12 fps) evitando la interpolación artificial a 60 fps.',
      'Diseñar personajes con identidad material real, turnarounds asistidos por IA sin aspecto plástico, rostros de reemplazo 3D y esqueletos articulados sin spring-back.',
      'Construir mini-sets con perspectiva forzada y weathering, controlar exposición manual anti-flicker y preparar fondos para set extension con IA.',
      'Animar cuadro a cuadro en Dragonframe 5 o móvil, borrar rigs con Clean Plate e inpainting neuronal, diseñar foley táctil (-16/-14 LUFS) y preparar el estreno en festivales y redes.',
    ],
    modules: [
      { title: 'Anatomía del Stop Motion Moderno y la Revolución Híbrida (El Caso Wildwood)', topics: ['Caso real Wildwood (LAIKA)', 'Cadencia on twos (12 fps) vs RIFE 60 fps', '3 ecosistemas Stop Motion + IA 2027'] },
      { title: 'Dirección de Arte Táctil, Personajes y Prototipado 3D con IA', topics: ['Plastilina, fieltro, madera y silicona', 'Turnarounds IA y Caras de Reemplazo 3D', 'Armatures, imanes de neodimio y visemas'] },
      { title: 'Escenografía en Miniatura, Óptica Macro e Iluminación Cinematográfica', topics: ['Perspectiva forzada y weathering', 'Bloqueo manual anti-flicker y lentes macro', 'Iluminación narrativa y Set Extension IA'] },
      { title: 'Animación Cuadro a Cuadro, Captura en Dragonframe y Actuación Física', topics: ['Arcos y ease-in/out en milímetros', 'Dragonframe 5 y Stop Motion Studio', 'Rigs de vuelo, Clean Plate y micro-acting'] },
      { title: 'Posproducción Híbrida con IA: Borrado de Rigs, Composición y Efectos Táctiles', topics: ['Clean Plate + SAM 2 e inpainting temporal', 'Cielos, niebla y agua estilo Wildwood', 'Posterize Time 12 fps, deflicker y grano fílmico'] },
      { title: 'Diseño Sonoro Táctil, Montaje Final y Estreno Profesional', topics: ['Foley físico casero + SFX de IA', 'Mezcla profesional -16 / -14 LUFS', 'Auditoría de 10 puntos, Making-Of y festivales'] },
    ],
  },
  {
    id: 'med-series-animadas-ia',
    code: 'AU-SA-101',
    title: 'Creación de Series Animadas con IA para Redes Sociales',
    schoolId: 'media-production',
    category: 'Series Animadas y Narrativa Episódica',
    durationWeeks: 6,
    totalHours: 12,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Crea micro-series animadas verticales por capítulos (tipo frutinovelas): biblia de temporada, cliffhangers, hojas de personaje, voces expresivas, lip-sync y montaje seriado.',
    description:
      'Aprende a diseñar y producir micro-series animadas episódicas para redes sociales verticales sin repetir contenidos de video tradicional ni novela literaria. Construirás elencos antropomórficos memorables, biblias de temporada, guiones de 4 tiempos con cliffhangers, consistencia visual entre capítulos, casting vocal con lip-sync focal y montaje seriado responsable.',
    objectives: [
      'Comprender la anatomía de una micro-serie animada vertical (tipo frutinovelas) frente a videos aislados.',
      'Construir biblias de temporada con elenco contrastado, mapa de relaciones y 2–3 escenarios fijos.',
      'Redactar guiones cortos de 40–60 s con ganchos inmediatos, diálogos ágiles y cliffhangers.',
      'Mantener consistencia visual entre capítulos mediante prompts modulares, expresiones, voces distintas y montaje seriado transparente.',
    ],
    modules: [
      { title: 'Anatomía de las Micro-Series Animadas (Tipo Frutinovelas)', topics: ['Economía visual', 'Arquetipos contrastados', 'Ritmo vertical de 30–75 s'] },
      { title: 'Biblia de Temporada, Elenco Antropomórfico y Escenarios Fijos', topics: ['Ficha visual y firma verbal', 'Mapa de relaciones', 'Locaciones reutilizables'] },
      { title: 'Guion Episódico, Ganchos de Drama y Cliffhangers', topics: ['Estructura de 4 tiempos', 'Réplicas económicas', 'Escaleta de 6 capítulos'] },
      { title: 'Hojas de Personaje, Expresiones y Continuidad Entre Capítulos', topics: ['Prompt maestro modular', 'Kit de reacciones', 'Eje de mirada'] },
      { title: 'Voces Expresivas, Lip-Sync y Animación de Reacciones', topics: ['Contraste tímbrico', 'Plano de reacción', 'Regla de un gesto y zoom dramático'] },
      { title: 'Montaje Seriado, Subtítulos de Personaje y Temporadas', topics: ['Jerarquía sonora', 'Subtítulos en zona segura', 'Archivo y transparencia IA'] },
    ],
  },
  {
    id: 'med-imagenes-ia',
    code: 'NX-MD-0102',
    title: 'Creación de Imágenes con IA',
    schoolId: 'media-production',
    category: 'Imagen Generativa',
    durationWeeks: 4,
    totalHours: 24,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Domina encuadre, iluminación, estilos y composición para generar imágenes expresivas y consistentes con IA.',
    description:
      'Aprende el vocabulario visual que marca la diferencia entre una imagen aleatoria y una pieza con dirección estética. Ideal para creadores, emprendedores y entusiastas visuales sin experiencia previa.',
    objectives: [
      'Describir sujeto, entorno, luz, encuadre y atmósfera con precisión.',
      'Mantener coherencia de estilo en series de imágenes para proyectos.',
      'Retocar, ajustar proporciones y preparar archivos para web o redes.',
    ],
    modules: [
      {
        title: 'Vocabulario visual para prompts de imagen',
        topics: [
          'Composición, luz natural/estudio, texturas y ángulos de cámara',
          'Relaciones de aspecto y propósito de cada formato',
        ],
      },
      {
        title: 'Dirección de estilo y consistencia',
        topics: [
          'Series visuales coherentes y control de paleta cromática',
          'Iteración, variaciones y correcciones básicas',
        ],
      },
      {
        title: 'Colección visual aplicada',
        topics: [
          'Creación de una serie de 6 imágenes con unidad estética',
        ],
      },
    ],
  },
  {
    id: 'med-edicion-principiantes',
    code: 'NX-MD-0103',
    title: 'Edición de Video para Principiantes',
    schoolId: 'media-production',
    category: 'Edición Audiovisual',
    durationWeeks: 5,
    totalHours: 30,
    modality: 'En vivo síncrono',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Aprende corte, ritmo, audio limpio, títulos y exportación usando editores accesibles desde computadora o móvil.',
    description:
      'Curso práctico diseñado para quitar el miedo a la línea de tiempo. Dominarás los fundamentos universales del montaje para contar historias claras, dinámicas y agradables de ver.',
    objectives: [
      'Organizar material grabado y montar secuencias limpias en línea de tiempo.',
      'Mejorar claridad de voz, balancear música y añadir subtítulos legibles.',
      'Exportar videos optimizados sin pérdida innecesaria de calidad.',
    ],
    modules: [
      {
        title: 'Fundamentos del montaje y la línea de tiempo',
        topics: [
          'Importación, orden de clips y cortes con intención',
          'Ritmo visual, planos de apoyo (B-roll) y transiciones sobrias',
        ],
      },
      {
        title: 'Audio, títulos y color inicial',
        topics: [
          'Limpieza básica de voz y niveles de música',
          'Títulos limpios, subtítulos y corrección básica de luz',
        ],
      },
      {
        title: 'Proyecto de video editado completo',
        topics: [
          'Revisión de ritmo, exportación y evaluación final',
        ],
      },
    ],
  },
  {
    id: 'med-tiktok-reels-youtube',
    code: 'NX-MD-0104',
    title: 'Videos para TikTok, Reels y YouTube',
    schoolId: 'media-production',
    category: 'Formatos Digitales',
    durationWeeks: 4,
    totalHours: 24,
    modality: 'Híbrido interactivo',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Planifica, graba y edita videos atractivos adaptados a las dinámicas de formato vertical y YouTube desde cero.',
    description:
      'Aprende a captar la atención de forma honesta, estructurar videos claros con equipo sencillo (como tu teléfono) y adaptar una misma idea a Reels, TikTok y YouTube.',
    objectives: [
      'Aplicar ganchos claros, desarrollo ágil y cierres con propósito.',
      'Grabar con buena luz y sonido claro usando un smartphone.',
      'Adaptar encuadres, portadas y ritmos a cada plataforma.',
    ],
    modules: [
      {
        title: 'Anatomía del video corto y largo actual',
        topics: [
          'Diferencias entre TikTok, Reels, Shorts y YouTube',
          'Cómo estructurar ideas claras en 30–60 segundos',
        ],
      },
      {
        title: 'Grabación práctica con equipo accesible',
        topics: [
          'Encuadre, luz natural, estabilidad y sonido limpio',
          'Presencia frente a cámara con naturalidad',
        ],
      },
      {
        title: 'Serie piloto multiplataforma',
        topics: [
          'Edición, portadas legibles y evaluación de 3 piezas',
        ],
      },
    ],
  },
  {
    id: 'med-fotografia-digital-legacy',
    code: 'NX-MD-0105',
    title: 'Introducción a la Fotografía Digital',
    schoolId: 'media-production',
    category: 'Fotografía',
    durationWeeks: 5,
    totalHours: 30,
    modality: 'Híbrido interactivo',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Desarrolla tu mirada fotográfica aprendiendo luz, composición, encuadre y revelado básico con cámara o smartphone.',
    description:
      'No necesitas equipo costoso para tomar fotografías memorables. Este programa te enseña a observar la luz, componer con intención y realizar ajustes básicos de color y contraste.',
    objectives: [
      'Comprender exposición, luz natural, enfoque y perspectiva.',
      'Aplicar reglas de composición y narrativa visual en retrato y entorno.',
      'Editar fotografías con naturalidad preservando detalle y atmósfera.',
    ],
    modules: [
      {
        title: 'Mirada, encuadre y composición',
        topics: [
          'Líneas, equilibrio, espacio negativo y punto de interés',
          'Control práctico con smartphone o cámara inicial',
        ],
      },
      {
        title: 'La luz como herramienta narrativa',
        topics: [
          'Luz suave, contraluz, sombras y horarios favorables',
          'Retrato cotidiano, objetos y espacios',
        ],
      },
      {
        title: 'Edición básica y serie fotográfica',
        topics: [
          'Ajustes de exposición, contraste y temperatura de color',
          'Curaduría de una serie fotográfica coherente',
        ],
      },
    ],
  },
  {
    id: 'med-guion-videos-cortos',
    code: 'NX-MD-0106',
    title: 'Guion para Videos Cortos',
    schoolId: 'media-production',
    category: 'Narrativa Audiovisual',
    durationWeeks: 4,
    totalHours: 20,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Escribe guiones claros, memorables y fáciles de grabar para videos educativos, creativos o de emprendimiento.',
    description:
      'Todo gran video comienza en una página clara. Aprenderás estructuras narrativas breves para transformar temas complejos o ideas cotidianas en guiones con ritmo visual y verbal.',
    objectives: [
      'Definir un mensaje central único para cada video corto.',
      'Redactar inicios atractivos, desarrollos ordenados y cierres claros.',
      'Construir guiones técnicos sencillos con indicaciones de imagen y voz.',
    ],
    modules: [
      {
        title: 'Idea central y estructura en 3 actos breves',
        topics: [
          'Claridad de mensaje, conflicto simple y promesa al espectador',
          'Tipos de apertura según intención (educativa, historia, demostración)',
        ],
      },
      {
        title: 'Escritura para ser hablada y vista',
        topics: [
          'Lenguaje natural, pausas y economía de palabras',
          'Guion a dos columnas: lo que se escucha y lo que se ve',
        ],
      },
      {
        title: 'Carpeta de guiones listos para producir',
        topics: [
          'Revisión en voz alta y entrega de 5 guiones breves',
        ],
      },
    ],
  },
  {
    id: 'med-personajes-ia',
    code: 'NX-MD-0107',
    title: 'Creación de Personajes con IA',
    schoolId: 'media-production',
    category: 'Diseño de Personajes',
    durationWeeks: 5,
    totalHours: 28,
    modality: 'Laboratorio intensivo',
    publicationStatus: 'Próxima apertura',
    summary:
      'Diseña personajes originales con rasgos, vestuario, expresiones y coherencia visual para historias y proyectos digitales.',
    description:
      'Aprende a conceptualizar personajes memorables desde su personalidad y silueta hasta hojas de referencia consistentes generadas y refinadas con herramientas accesibles de IA.',
    objectives: [
      'Definir ficha de personalidad, estilo visual y paleta de un personaje.',
      'Lograr consistencia de rostro, vestuario y poses en distintas escenas.',
      'Integrar personajes en relatos ilustrados o videos cortos.',
    ],
    modules: [
      {
        title: 'Concepto, personalidad y silueta',
        topics: [
          'Creación de ficha creativa y referencias visuales',
          'Elección de estilo (ilustrado, 3D estilizado, editorial)',
        ],
      },
      {
        title: 'Consistencia visual y expresiones',
        topics: [
          'Hojas de vistas, gestos y control de vestuario',
          'Técnicas prácticas para mantener rasgos estables',
        ],
      },
      {
        title: 'Escenas narrativas con tu personaje',
        topics: [
          'Presentación de un universo visual breve con 4 escenas',
        ],
      },
    ],
  },
  {
    id: 'med-animacion-digital',
    code: 'NX-MD-0108',
    title: 'Introducción a la Animación Digital',
    schoolId: 'media-production',
    category: 'Animación',
    durationWeeks: 6,
    totalHours: 36,
    modality: 'Híbrido interactivo',
    publicationStatus: 'En preparación académica',
    summary:
      'Descubre los principios esenciales del movimiento y crea tus primeras animaciones digitales cortas desde cero.',
    description:
      'Acercamiento práctico y disfrutable a la animación 2D y gráfica inicial. Aprenderás ritmo, fotogramas clave y fluidez con herramientas amigables para principiantes.',
    objectives: [
      'Aplicar principios básicos de movimiento: tiempo, anticipación y suavizado.',
      'Animar textos, elementos gráficos y escenas simples en 2D.',
      'Exportar micro-animaciones limpias para video o redes.',
    ],
    modules: [
      {
        title: 'Principios del movimiento comprensibles',
        topics: [
          'Fotogramas clave, velocidad y sensación de peso',
          'Bucle de animación simple y ritmo visual',
        ],
      },
      {
        title: 'Animación gráfica y narrativa breve',
        topics: [
          'Movimiento de textos, íconos y capas ilustradas',
          'Sincronización sencilla con sonido',
        ],
      },
      {
        title: 'Micro-pieza animada final',
        topics: [
          'Pulido de transiciones y exportación',
        ],
      },
    ],
  },

  // =========================================================================
  // 03. NEXUS DESIGN & CREATIVE (8 programas)
  // =========================================================================
  {
    id: 'des-intro-diseno-grafico',
    code: 'NX-DS-0101',
    title: 'Introducción al Diseño Gráfico',
    schoolId: 'design-creative',
    category: 'Fundamentos Visuales',
    durationWeeks: 5,
    totalHours: 30,
    modality: 'Híbrido interactivo',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Aprende composición, jerarquía, color y tipografía para crear piezas visuales claras, ordenadas y atractivas desde cero.',
    description:
      'La puerta de entrada al pensamiento visual. Sin exigir software complejo previo, entrenarás los principios que hacen que un afiche, una presentación o un post se vean profesionales.',
    objectives: [
      'Organizar información visual mediante jerarquía, alineación y contraste.',
      'Combinar tipografías y paletas de color con legibilidad.',
      'Diseñar un conjunto inicial de piezas gráficas coherentes.',
    ],
    modules: [
      {
        title: 'Composición, retícula y jerarquía visual',
        topics: [
          'Proximidad, alineación, espacio en blanco y foco',
          'Cómo guiar la lectura sin recargar el diseño',
        ],
      },
      {
        title: 'Color y tipografía para principiantes',
        topics: [
          'Contraste accesible y paletas equilibradas',
          'Combinación práctica de fuentes para títulos y lectura',
        ],
      },
      {
        title: 'Taller de piezas aplicadas',
        topics: [
          'Diseño de cartel digital, tarjeta y publicación editorial',
        ],
      },
    ],
  },
  {
    id: 'des-canva-cero',
    code: 'NX-DS-0102',
    title: 'Canva desde Cero',
    schoolId: 'design-creative',
    category: 'Herramientas de Diseño',
    durationWeeks: 4,
    totalHours: 20,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Domina Canva de forma ordenada para crear gráficos, documentos, presentaciones y recursos visuales sin depender de plantillas genéricas.',
    description:
      'Aprende a usar Canva con criterio de diseño: desde el manejo fluido de capas, cuadrículas y kits de marca hasta la creación de plantillas propias listas para reutilizar.',
    objectives: [
      'Manejar herramientas de maquetación, capas, guías y estilos en Canva.',
      'Adaptar y personalizar diseños para lograr un acabado original y limpio.',
      'Exportar archivos correctamente para pantalla e impresión básica.',
    ],
    modules: [
      {
        title: 'Espacio de trabajo y diseño limpio',
        topics: [
          'Formatos, márgenes, alineación y gestión de elementos',
          'Cómo evitar diseños saturados al usar plantillas',
        ],
      },
      {
        title: 'Sistemas reutilizables y formatos cotidianos',
        topics: [
          'Kits visuales, carruseles, documentos y presentaciones',
          'Funciones asistidas y organización de carpetas',
        ],
      },
      {
        title: 'Kit visual práctico personal',
        topics: [
          'Entrega de 5 plantillas editables coherentes',
        ],
      },
    ],
  },
  {
    id: 'des-redes-sociales',
    code: 'NX-DS-0103',
    title: 'Diseño para Redes Sociales',
    schoolId: 'design-creative',
    category: 'Comunicación Visual',
    durationWeeks: 4,
    totalHours: 24,
    modality: 'Híbrido interactivo',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Crea carruseles, portadas, historias y sistemas gráficos coherentes pensados para leerse bien en pantalla móvil.',
    description:
      'Programa orientado a emprendedores, creadores y principiantes que quieren darle orden, legibilidad y personalidad a sus canales digitales mediante piezas diseñadas con intención.',
    objectives: [
      'Diseñar carruseles y publicaciones legibles en pantallas pequeñas.',
      'Construir una línea visual reconocible entre distintos formatos.',
      'Agilizar la producción semanal mediante plantillas modulares.',
    ],
    modules: [
      {
        title: 'Lectura móvil y arquitectura de carruseles',
        topics: [
          'Formatos actuales, márgenes seguros y tamaños de texto',
          'Portadas claras y ritmo visual diapositiva por diapositiva',
        ],
      },
      {
        title: 'Coherencia de perfil y variedad visual',
        topics: [
          'Equilibrio entre fotografía, tipografía y gráficos simples',
          'Sistema de 4 tipos de publicación reutilizables',
        ],
      },
      {
        title: 'Pack visual de muestra',
        topics: [
          'Creación y revisión de un set completo para un proyecto editorial',
        ],
      },
    ],
  },
  {
    id: 'des-identidad-visual',
    code: 'NX-DS-0104',
    title: 'Identidad Visual',
    schoolId: 'design-creative',
    category: 'Branding Inicial',
    durationWeeks: 6,
    totalHours: 36,
    modality: 'En vivo síncrono',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Aprende a construir la identidad gráfica de un proyecto: concepto, paleta, tipografía, marca básica y guía de uso.',
    description:
      'Introduce paso a paso el proceso creativo detrás de una identidad visual sólida. Ideal para quienes inician en branding o desean estructurar la imagen de su propio emprendimiento.',
    objectives: [
      'Traducir valores y personalidad de un proyecto en un tablero visual.',
      'Definir paleta de colores, sistema tipográfico y estilo fotográfico.',
      'Documentar una mini guía de identidad clara y aplicable.',
    ],
    modules: [
      {
        title: 'Concepto y territorio visual',
        topics: [
          'Brief básico, personalidad y referentes visuales (moodboard)',
          'Diferenciación y coherencia de mensaje',
        ],
      },
      {
        title: 'Elementos de identidad gráfica',
        topics: [
          'Logotipo/wordmark sencillo, colores y tipografía funcional',
          'Aplicaciones digitales cotidianas',
        ],
      },
      {
        title: 'Mini manual de identidad visual',
        topics: [
          'Presentación clara de usos correctos e incorrectos',
        ],
      },
    ],
  },
  {
    id: 'des-intro-ux-ui',
    code: 'NX-DS-0105',
    title: 'Introducción al UX/UI',
    schoolId: 'design-creative',
    category: 'Experiencia e Interfaces',
    durationWeeks: 6,
    totalHours: 36,
    modality: 'En vivo síncrono',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Da tus primeros pasos en el diseño de apps y sitios web entendiendo a las personas usuarias y creando prototipos claros.',
    description:
      'Explora desde cero qué hace que una aplicación o página web sea fácil, clara y agradable de usar. Aprenderás flujo de pantallas, bocetos iniciales (wireframes) y prototipado visual.',
    objectives: [
      'Diferenciar experiencia de usuario (UX) y diseño de interfaz (UI) en la práctica.',
      'Mapear recorridos sencillos y diseñar bocetos de pantallas centrados en el usuario.',
      'Construir un primer prototipo interactivo de 4 a 6 pantallas.',
    ],
    modules: [
      {
        title: 'Pensar desde la persona usuaria (UX)',
        topics: [
          'Empatía, arquitectura de información y flujos simples',
          'Principios de usabilidad y accesibilidad básica',
        ],
      },
      {
        title: 'Diseño de pantallas claras (UI)',
        topics: [
          'Bocetos rápidos, espaciado, botones y jerarquía visual',
          'Primer contacto con componentes y diseño responsivo',
        ],
      },
      {
        title: 'Prototipo inicial navegable',
        topics: [
          'Prueba sencilla con usuarios y mejoras basadas en hallazgos',
        ],
      },
    ],
  },
  {
    id: 'des-presentaciones-pro',
    code: 'NX-DS-0106',
    title: 'Presentaciones Profesionales',
    schoolId: 'design-creative',
    category: 'Comunicación Ejecutiva',
    durationWeeks: 4,
    totalHours: 20,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Transforma diapositivas saturadas de texto en presentaciones claras, visuales y persuasivas para estudio o trabajo.',
    description:
      'Aprende a sintetizar ideas complejas, estructurar una narrativa clara y diseñar diapositivas limpias que acompañen tu exposición sin distraer a la audiencia.',
    objectives: [
      'Estructurar una presentación con hilo narrativo comprensible.',
      'Reducir texto excesivo usando gráficos simples, jerarquía y espacio.',
      'Crear una plantilla base profesional y una presentación final completa.',
    ],
    modules: [
      {
        title: 'Guion y síntesis antes de diseñar',
        topics: [
          'Una idea por diapositiva y secuencia lógica de argumentos',
          'Selección de datos clave y titulares que resumen',
        ],
      },
      {
        title: 'Diseño visual limpio de diapositivas',
        topics: [
          'Retículas, contraste, gráficos claros e imágenes bien integradas',
          'Ritmo visual y transiciones sobrias',
        ],
      },
      {
        title: 'Rediseño práctico de presentación real',
        topics: [
          'Antes y después de una presentación académica o laboral',
        ],
      },
    ],
  },
  {
    id: 'des-ilustracion-digital',
    code: 'NX-DS-0107',
    title: 'Ilustración Digital',
    schoolId: 'design-creative',
    category: 'Ilustración',
    durationWeeks: 6,
    totalHours: 36,
    modality: 'Híbrido interactivo',
    publicationStatus: 'Próxima apertura',
    summary:
      'Iníciate en el dibujo y la ilustración digital aprendiendo formas básicas, capas, color, luz y estilo propio.',
    description:
      'Un espacio práctico para empezar a ilustrar en digital sin presión académica previa. Trabajarás desde el boceto de formas simples hasta una ilustración terminada con color y textura.',
    objectives: [
      'Manejar pinceles, capas, trazos y paletas en entorno digital.',
      'Construir ilustraciones a partir de formas geométricas y bocetos claros.',
      'Aplicar luz, sombra básica y textura para dar profundidad.',
    ],
    modules: [
      {
        title: 'Primeros trazos, formas y boceto digital',
        topics: [
          'Configuración de lienzo, pinceles esenciales y control de capas',
          'Síntesis de objetos y escenas con formas básicas',
        ],
      },
      {
        title: 'Color, luz y atmósfera',
        topics: [
          'Paletas armónicas, sombras simples y texturas sutiles',
          'Exploración inicial de estilo personal',
        ],
      },
      {
        title: 'Ilustración editorial terminada',
        topics: [
          'Proceso completo del boceto al archivo final',
        ],
      },
    ],
  },
  {
    id: 'des-diseno-con-ia',
    code: 'NX-DS-0108',
    title: 'Diseño con Herramientas de IA',
    schoolId: 'design-creative',
    category: 'Diseño Asistido por IA',
    durationWeeks: 5,
    totalHours: 30,
    modality: 'Laboratorio intensivo',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Combina criterio de diseño con herramientas generativas para idear, crear recursos gráficos y acelerar proyectos visuales.',
    description:
      'Aprende a usar la IA como aliada creativa —no como sustituto de tu criterio— para explorar conceptos, generar fondos, mockups e ilustraciones y finalizar piezas con acabado profesional.',
    objectives: [
      'Usar herramientas de IA en la fase de ideación y exploración visual.',
      'Integrar recursos generados dentro de composiciones limpias y tipografía real.',
      'Mantener coherencia estética y ética creativa en tus proyectos.',
    ],
    modules: [
      {
        title: 'Ideación creativa y dirección asistida',
        topics: [
          'Moodboards rápidos, exploración de estilos y referencias',
          'Criterio estético para seleccionar y descartar salidas',
        ],
      },
      {
        title: 'Producción híbrida: IA + edición manual',
        topics: [
          'Generación de fondos, texturas, íconos y escenas',
          'Maquetación final con tipografía nítida y jerarquía real',
        ],
      },
      {
        title: 'Proyecto visual integrado',
        topics: [
          'Campaña o serie gráfica creada con flujo híbrido',
        ],
      },
    ],
  },

  // =========================================================================
  // 04. NEXUS EDUCATION & HUMAN DEVELOPMENT (8 programas)
  // =========================================================================
  {
    id: 'edu-tecnicas-estudio',
    code: 'NX-ED-0101',
    title: 'Técnicas de Estudio',
    schoolId: 'education-human',
    category: 'Aprendizaje Efectivo',
    durationWeeks: 4,
    totalHours: 20,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Aprende métodos probados para comprender mejor, retener lo importante, vencer la procrastinación y organizar tus sesiones de estudio.',
    description:
      'Programa práctico para estudiantes, autodidactas y profesionales que desean estudiar con menos desgaste y mejores resultados utilizando recuperación activa, resúmenes efectivos y gestión de atención.',
    objectives: [
      'Sustituir la relectura pasiva por estrategias activas de comprensión y memoria.',
      'Organizar bloques de estudio sostenibles sin saturación.',
      'Tomar apuntes claros que faciliten repasar y aplicar lo aprendido.',
    ],
    modules: [
      {
        title: 'Cómo aprende la memoria y el foco',
        topics: [
          'Atención profunda, manejo de distracciones y bloques de estudio',
          'Planificación realista de metas semanales',
        ],
      },
      {
        title: 'Métodos activos de estudio y síntesis',
        topics: [
          'Recuerdo activo, repetición espaciada y mapas conceptuales',
          'Método Cornell y explicación con palabras propias',
        ],
      },
      {
        title: 'Tu sistema personal de aprendizaje',
        topics: [
          'Aplicación en una materia o tema real del participante',
        ],
      },
    ],
  },
  {
    id: 'edu-intro-psicologia',
    code: 'NX-ED-0102',
    title: 'Introducción a la Psicología',
    schoolId: 'education-human',
    category: 'Ciencias Humanas',
    durationWeeks: 6,
    totalHours: 32,
    modality: 'Híbrido interactivo',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Explora los fundamentos de la mente, la conducta, la percepción, la motivación y los vínculos humanos en lenguaje claro.',
    description:
      'Acercamiento riguroso y accesible a las bases de la psicología general para público curioso, estudiantes y personas interesadas en comprender mejor los procesos cognitivos, emocionales y sociales.',
    objectives: [
      'Conocer las principales áreas de estudio y enfoques de la psicología.',
      'Comprender procesos básicos como atención, memoria, emoción y aprendizaje.',
      'Reflexionar con criterio sobre conducta cotidiana y bienestar (con enfoque educativo, no clínico).',
    ],
    modules: [
      {
        title: 'Fundamentos y áreas de la psicología',
        topics: [
          'Qué estudia la psicología y cómo observa la conducta humana',
          'Percepción, atención y memoria cotidiana',
        ],
      },
      {
        title: 'Emoción, motivación y hábitos',
        topics: [
          'Cómo se forman los hábitos y qué impulsa la motivación',
          'Estrés cotidiano y mecanismos básicos de regulación',
        ],
      },
      {
        title: 'Psicología social y relaciones cotidianas',
        topics: [
          'Empatía, influencia social y toma de decisiones',
        ],
      },
    ],
  },
  {
    id: 'edu-inteligencia-emocional',
    code: 'NX-ED-0103',
    title: 'Inteligencia Emocional',
    schoolId: 'education-human',
    category: 'Desarrollo Humano',
    durationWeeks: 5,
    totalHours: 25,
    modality: 'En vivo síncrono',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Desarrolla autoconocimiento, regulación emocional y empatía práctica para mejorar tus decisiones y relaciones.',
    description:
      'Programa vivencial y claro orientado a reconocer emociones sin juzgarlas, responder con serenidad ante la presión y construir vínculos más sanos en el entorno personal y laboral.',
    objectives: [
      'Identificar emociones, detonantes y patrones habituales de respuesta.',
      'Aplicar herramientas cotidianas de pausa y autorregulación.',
      'Practicar escucha empática y límites saludables.',
    ],
    modules: [
      {
        title: 'Autoconocimiento y mapa emocional',
        topics: [
          'Vocabulario emocional y señalización corporal',
          'Diferencia entre sentir, interpretar y reaccionar',
        ],
      },
      {
        title: 'Autorregulación y manejo de presión',
        topics: [
          'Pausas conscientes, reencuadre cognitivo y gestión de frustración',
          'Hábitos de claridad mental',
        ],
      },
      {
        title: 'Empatía y vínculos constructivos',
        topics: [
          'Escucha activa y acuerdos en contextos de tensión',
        ],
      },
    ],
  },
  {
    id: 'edu-comunicacion-asertiva',
    code: 'NX-ED-0104',
    title: 'Comunicación Asertiva',
    schoolId: 'education-human',
    category: 'Comunicación',
    durationWeeks: 4,
    totalHours: 20,
    modality: 'En vivo síncrono',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Expresa tus ideas, necesidades y desacuerdos con claridad, firmeza y respeto en conversaciones diarias y laborales.',
    description:
      'Entrenamiento práctico para salir de la pasividad o la reactividad en conversaciones difíciles. Aprenderás estructuras verbales concretas para pedir, decir que no y dar retroalimentación constructiva.',
    objectives: [
      'Distinguir estilos de comunicación pasivo, agresivo y asertivo.',
      'Formular mensajes claros en primera persona sin ambigüedad.',
      'Conducir conversaciones difíciles y dar feedback respetuoso.',
    ],
    modules: [
      {
        title: 'Bases de la asertividad y escucha real',
        topics: [
          'Claridad de intención, tono y lenguaje no verbal',
          'Cómo escuchar antes de responder',
        ],
      },
      {
        title: 'Herramientas para conversaciones reales',
        topics: [
          'Cómo decir que no, poner límites y hacer solicitudes concretas',
          'Retroalimentación enfocada en hechos y acuerdos',
        ],
      },
      {
        title: 'Práctica de escenarios cotidianos',
        topics: [
          'Guiones prácticos para entorno familiar, académico y laboral',
        ],
      },
    ],
  },
  {
    id: 'edu-intro-psicopedagogia',
    code: 'NX-ED-0105',
    title: 'Introducción a la Psicopedagogía',
    schoolId: 'education-human',
    category: 'Educación y Aprendizaje',
    durationWeeks: 6,
    totalHours: 32,
    modality: 'Híbrido interactivo',
    publicationStatus: 'Próxima apertura',
    summary:
      'Comprende cómo aprenden las personas a lo largo de la vida y qué factores influyen en la motivación y el acompañamiento educativo.',
    description:
      'Panorama introductorio dirigido a personas interesadas en educación, acompañamiento escolar y formación. Presenta bases comprensibles sobre estilos de aprendizaje, contextos y estrategias de apoyo.',
    objectives: [
      'Comprender el objeto de estudio y alcance educativo de la psicopedagogía.',
      'Reconocer factores cognitivos, emocionales y contextuales del aprendizaje.',
      'Diseñar estrategias básicas de acompañamiento respetuoso (enfoque introductorio, no habilitante clínico).',
    ],
    modules: [
      {
        title: '¿Cómo ocurre el aprendizaje humano?',
        topics: [
          'Relación entre desarrollo cognitivo, emoción y entorno',
          'Diversidad de ritmos y formas de aprender',
        ],
      },
      {
        title: 'Observación de barreras y apoyos cotidianos',
        topics: [
          'Atención, comprensión lectora y organización del estudio',
          'El papel de la familia y el entorno educativo',
        ],
      },
      {
        title: 'Diseño de actividades de acompañamiento',
        topics: [
          'Propuesta práctica de guía didáctica accesible',
        ],
      },
    ],
  },
  {
    id: 'edu-herramientas-digitales',
    code: 'NX-ED-0106',
    title: 'Herramientas Digitales para la Educación',
    schoolId: 'education-human',
    category: 'Tecnología Educativa',
    durationWeeks: 5,
    totalHours: 28,
    modality: 'Híbrido interactivo',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Integra pizarras colaborativas, cuestionarios interactivos, recursos visuales y organización digital para clases más dinámicas.',
    description:
      'Pensado para docentes, tutores, talleristas y estudiantes de educación que buscan usar recursos digitales sencillos y efectivos para mejorar la participación y la claridad de sus clases.',
    objectives: [
      'Seleccionar herramientas digitales según el objetivo pedagógico y no por moda.',
      'Crear actividades interactivas, materiales visuales y evaluaciones formativas.',
      'Organizar aulas virtuales claras y accesibles para todo tipo de estudiante.',
    ],
    modules: [
      {
        title: 'Ecosistema práctico del aula digital',
        topics: [
          'Organización de materiales, calendarios y entregas',
          'Accesibilidad y claridad en entornos virtuales',
        ],
      },
      {
        title: 'Dinámicas interactivas y recursos visuales',
        topics: [
          'Pizarras colaborativas, encuestas y actividades participativas',
          'Creación de guías visuales y micro-cápsulas explicativas',
        ],
      },
      {
        title: 'Diseño de una sesión educativa digital',
        topics: [
          'Armado y prueba de una clase completa con recursos integrados',
        ],
      },
    ],
  },
  {
    id: 'edu-ia-aprendizaje',
    code: 'NX-ED-0107',
    title: 'IA Aplicada al Aprendizaje',
    schoolId: 'education-human',
    category: 'Innovación Educativa',
    durationWeeks: 5,
    totalHours: 28,
    modality: 'En vivo síncrono',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Aprende a usar la inteligencia artificial para personalizar el estudio, explicar conceptos difíciles y diseñar prácticas formativas éticas.',
    description:
      'Dirigido tanto a personas que aprenden como a quienes enseñan. Explora cómo convertir los asistentes de IA en compañeros de práctica, generación de ejemplos y retroalimentación sin reemplazar el esfuerzo comprensivo.',
    objectives: [
      'Usar IA para adaptar explicaciones, ejemplos y ejercicios a distintos niveles.',
      'Diseñar actividades que promuevan pensamiento crítico y verificación.',
      'Establecer acuerdos transparentes sobre el uso responsable de IA al aprender.',
    ],
    modules: [
      {
        title: 'Aprendizaje activo asistido por IA',
        topics: [
          'Diálogo socrático, analogías y estudio activo',
          'Cómo evitar respuestas superficiales o memorización vacía',
        ],
      },
      {
        title: 'Creación de recursos y autoevaluaciones',
        topics: [
          'Guías de estudio, casos prácticos y actividades guiadas',
          'Revisión crítica de información y fuentes',
        ],
      },
      {
        title: 'Experiencia de aprendizaje personalizada',
        topics: [
          'Diseño de una ruta práctica asistida por IA',
        ],
      },
    ],
  },
  {
    id: 'edu-liderazgo',
    code: 'NX-ED-0108',
    title: 'Habilidades de Liderazgo',
    schoolId: 'education-human',
    category: 'Liderazgo y Equipos',
    durationWeeks: 5,
    totalHours: 25,
    modality: 'Híbrido interactivo',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Desarrolla criterio, delegación clara, coordinación de equipos y liderazgo cercano basado en confianza y resultados.',
    description:
      'Pensado para quienes coordinan proyectos, lideran por primera vez o desean fortalecer su capacidad de influir positivamente en grupos de estudio, comunidad o trabajo.',
    objectives: [
      'Alinear objetivos, roles y expectativas con claridad.',
      'Conducir reuniones útiles, delegar con confianza y dar seguimiento sano.',
      'Resolver desacuerdos cotidianos fortaleciendo la colaboración.',
    ],
    modules: [
      {
        title: 'Liderazgo personal y credibilidad',
        topics: [
          'Autoliderazgo, claridad de propósito y toma de decisiones',
          'Construcción de confianza en grupos diversos',
        ],
      },
      {
        title: 'Coordinación de personas y proyectos',
        topics: [
          'Delegación clara, reuniones breves y acuerdos visibles',
          'Acompañamiento y reconocimiento efectivo',
        ],
      },
      {
        title: 'Plan personal de liderazgo práctico',
        topics: [
          'Aplicación a un equipo o iniciativa real',
        ],
      },
    ],
  },

  // =========================================================================
  // 05. NEXUS BUSINESS & INNOVATION (8 programas)
  // =========================================================================
  {
    id: 'biz-emprendimiento-digital',
    code: 'NX-BI-0101',
    title: 'Emprendimiento Digital',
    schoolId: 'business-innovation',
    category: 'Emprendimiento',
    durationWeeks: 6,
    totalHours: 36,
    modality: 'Híbrido interactivo',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Convierte una idea en una oferta digital concreta: validación temprana, propuesta de valor y primeros pasos sostenibles.',
    description:
      'Guía paso a paso para personas que desean emprender en internet sin experiencia empresarial previa. Aprenderás a detectar problemas reales, estructurar una oferta sencilla y probarla con baja inversión.',
    objectives: [
      'Identificar una necesidad concreta y definir a quién ayudas.',
      'Diseñar una propuesta de valor comprensible y un producto o servicio mínimo.',
      'Trazar un plan inicial realista de validación y primeros clientes.',
    ],
    modules: [
      {
        title: 'De la idea al problema real',
        topics: [
          'Cómo elegir un nicho claro y escuchar a clientes potenciales',
          'Propuesta de valor explicada en una frase',
        ],
      },
      {
        title: 'Diseño de oferta y validación temprana',
        topics: [
          'Servicios digitales, productos y pruebas rápidas de interés',
          'Estructura básica de costos y sostenibilidad',
        ],
      },
      {
        title: 'Hoja de ruta de lanzamiento inicial',
        topics: [
          'Presentación del plan de proyecto digital',
        ],
      },
    ],
  },
  {
    id: 'biz-negocios-con-ia',
    code: 'NX-BI-0102',
    title: 'Negocios con IA',
    schoolId: 'business-innovation',
    category: 'Innovación y Negocios',
    durationWeeks: 5,
    totalHours: 30,
    modality: 'En vivo síncrono',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Aplica herramientas de IA en pequeños negocios e iniciativas independientes para ahorrar tiempo, atender mejor y crear ofertas nuevas.',
    description:
      'Enfocado en casos prácticos y realistas para emprendedores, freelancers y pequeños negocios. Sin promesas exageradas, verás cómo usar la IA en atención al cliente, análisis básico, contenido y operación.',
    objectives: [
      'Detectar procesos concretos donde la IA aporta valor real a un negocio.',
      'Crear materiales comerciales, respuestas frecuentes y propuestas con agilidad.',
      'Evaluar costos, privacidad y límites antes de adoptar nuevas herramientas.',
    ],
    modules: [
      {
        title: 'Mapa práctico de IA para pequeños negocios',
        topics: [
          'Operación diaria, atención a clientes y comunicación comercial',
          'Cómo separar utilidad real de ruido tecnológico',
        ],
      },
      {
        title: 'Casos aplicados en ventas, servicio y operación',
        topics: [
          'Catálogos, propuestas, guías de atención y análisis simple',
          'Diseño de servicios asistidos por IA',
        ],
      },
      {
        title: 'Plan de implementación gradual',
        topics: [
          'Selección de 3 mejoras concretas para tu negocio o proyecto',
        ],
      },
    ],
  },
  {
    id: 'biz-marketing-principiantes',
    code: 'NX-BI-0103',
    title: 'Marketing Digital para Principiantes',
    schoolId: 'business-innovation',
    category: 'Marketing Digital',
    durationWeeks: 5,
    totalHours: 30,
    modality: 'Híbrido interactivo',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Comprende los fundamentos del marketing digital: audiencia, mensaje, canales, contenido y medición básica desde cero.',
    description:
      'Un recorrido claro por las bases del marketing actual para quienes desean dar a conocer un proyecto, servicio o marca sin perderse en jerga técnica ni métricas vacías.',
    objectives: [
      'Definir cliente ideal, mensaje claro y propuesta diferenciada.',
      'Elegir los canales digitales adecuados según tu proyecto.',
      'Leer indicadores básicos para saber qué acciones realmente funcionan.',
    ],
    modules: [
      {
        title: 'Fundamentos: audiencia, valor y recorrido del cliente',
        topics: [
          'Cómo descubren y eligen las personas en entornos digitales',
          'Claridad de oferta y confianza antes de vender',
        ],
      },
      {
        title: 'Canales y contenidos con propósito',
        topics: [
          'Redes sociales, buscadores, correo y páginas de aterrizaje',
          'Plan de contenidos simple y constante',
        ],
      },
      {
        title: 'Medición inicial y mini plan de marketing',
        topics: [
          'Indicadores esenciales y plan práctico de 30 días',
        ],
      },
    ],
  },
  {
    id: 'biz-redes-negocios',
    code: 'NX-BI-0104',
    title: 'Redes Sociales para Negocios',
    schoolId: 'business-innovation',
    category: 'Social Media',
    durationWeeks: 4,
    totalHours: 24,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Convierte las redes sociales de tu negocio en un canal ordenado de visibilidad, confianza y conversación con clientes.',
    description:
      'Aprende a gestionar redes sociales con enfoque comercial práctico: optimización de perfil, pilares de contenido, atención de mensajes y constancia realista para equipos pequeños.',
    objectives: [
      'Optimizar biografía, enlaces y presentación visual de un negocio.',
      'Planificar un calendario semanal sostenible de publicaciones.',
      'Atender consultas y convertir conversaciones en oportunidades.',
    ],
    modules: [
      {
        title: 'Perfil profesional y posicionamiento claro',
        topics: [
          'Elección de plataformas prioritarias y mensaje de perfil',
          'Catálogo visual y destacados útiles',
        ],
      },
      {
        title: 'Contenido que educa, muestra y genera confianza',
        topics: [
          'Pilares de publicación y formatos de mayor claridad',
          'Rutina semanal de producción sin agotamiento',
        ],
      },
      {
        title: 'Comunidad, mensajes y revisión mensual',
        topics: [
          'Respuestas claras, seguimiento y lectura de resultados básicos',
        ],
      },
    ],
  },
  {
    id: 'biz-marca-personal',
    code: 'NX-BI-0105',
    title: 'Marca Personal',
    schoolId: 'business-innovation',
    category: 'Posicionamiento',
    durationWeeks: 4,
    totalHours: 22,
    modality: 'Híbrido interactivo',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Define tu propuesta profesional, comunica tu experiencia con autenticidad y construye una presencia digital coherente.',
    description:
      'Para profesionales, estudiantes y creadores que desean visibilizar su trabajo con honestidad y claridad, construyendo reputación alrededor de lo que saben hacer y aportar.',
    objectives: [
      'Articular tu historia profesional, fortalezas y temas de valor.',
      'Alinear perfiles digitales, portafolio y estilo de comunicación.',
      'Diseñar una rutina ligera para compartir aprendizajes y proyectos.',
    ],
    modules: [
      {
        title: 'Identidad profesional y claridad de mensaje',
        topics: [
          'Propuesta personal, audiencia y diferenciación auténtica',
          'Bio profesional y presentación en 30 segundos',
        ],
      },
      {
        title: 'Presencia digital y portafolio',
        topics: [
          'Optimización de perfiles y muestra clara de proyectos',
          'Consistencia visual y tono propio',
        ],
      },
      {
        title: 'Estrategia sostenible de visibilidad',
        topics: [
          'Plan de publicaciones y relaciones profesionales genuinas',
        ],
      },
    ],
  },
  {
    id: 'biz-productividad-digital',
    code: 'NX-BI-0106',
    title: 'Productividad Digital',
    schoolId: 'business-innovation',
    category: 'Organización y Trabajo',
    durationWeeks: 4,
    totalHours: 20,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Ordena tareas, proyectos, archivos y calendario usando sistemas digitales simples para trabajar con foco y menos estrés.',
    description:
      'Más que trabajar más rápido, se trata de trabajar con claridad. Aprenderás a construir un sistema ligero de prioridades, gestión de notas, correo ordenado y bloques de enfoque.',
    objectives: [
      'Implementar un flujo sencillo de captura, priorización y revisión semanal.',
      'Organizar documentos digitales, notas y calendario sin caos.',
      'Proteger bloques de concentración frente a interrupciones constantes.',
    ],
    modules: [
      {
        title: 'Prioridades claras y gestión de atención',
        topics: [
          'Diferencia entre urgente e importante',
          'Diseño de agenda realista por bloques de energía',
        ],
      },
      {
        title: 'Herramientas simples de tareas y notas',
        topics: [
          'Tableros sencillos, listas accionables y archivo ordenado',
          'Control del correo y notificaciones',
        ],
      },
      {
        title: 'Revisión semanal sostenible',
        topics: [
          'Armado de tu sistema personal de productividad digital',
        ],
      },
    ],
  },
  {
    id: 'biz-comercio-electronico',
    code: 'NX-BI-0107',
    title: 'Comercio Electrónico',
    schoolId: 'business-innovation',
    category: 'E-Commerce Inicial',
    durationWeeks: 6,
    totalHours: 34,
    modality: 'Híbrido interactivo',
    publicationStatus: 'Próxima apertura',
    summary:
      'Aprende los fundamentos para planificar, estructurar y operar una tienda online clara desde el catálogo hasta la entrega.',
    description:
      'Introducción completa y accesible al comercio electrónico para nuevos emprendedores. Cubre ficha de productos, experiencia de compra, logística básica, atención posventa y confianza digital.',
    objectives: [
      'Comprender los modelos y plataformas accesibles para vender en línea.',
      'Estructurar fichas de producto claras con fotografías y descripciones honestas.',
      'Planificar logística, políticas claras de envío y atención al cliente.',
    ],
    modules: [
      {
        title: 'Bases del comercio electrónico',
        topics: [
          'Modelos de venta online, tiendas propias y marketplaces',
          'Definición de catálogo inicial y propuesta de experiencia',
        ],
      },
      {
        title: 'Experiencia de tienda y confianza',
        topics: [
          'Fichas claras, fotografía sencilla y navegación intuitiva',
          'Políticas transparentes de envío, cambios y soporte',
        ],
      },
      {
        title: 'Operación y lanzamiento piloto',
        topics: [
          'Checklist de apertura y primeros indicadores de venta',
        ],
      },
    ],
  },
  {
    id: 'biz-herramientas-emprendedores',
    code: 'NX-BI-0108',
    title: 'Herramientas Digitales para Emprendedores',
    schoolId: 'business-innovation',
    category: 'Gestión Digital',
    durationWeeks: 4,
    totalHours: 24,
    modality: 'Laboratorio intensivo',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Integra un kit práctico de herramientas accesibles para organizar clientes, presupuestos, diseños, formularios y presencia web.',
    description:
      'Pensado para emprendedores que necesitan resolver la operación digital de su proyecto de forma simple y económica. Construirás tu caja de herramientas conectada paso a paso.',
    objectives: [
      'Configurar un entorno ordenado de documentos, formularios y seguimiento de clientes.',
      'Crear páginas informativas sencillas y presupuestos profesionales.',
      'Integrar herramientas accesibles sin sobredimensionar costos ni complejidad.',
    ],
    modules: [
      {
        title: 'Base operativa en la nube',
        topics: [
          'Carpetas compartidas, formularios de contacto y registro de clientes',
          'Hojas simples de control de ingresos y gastos',
        ],
      },
      {
        title: 'Presencia digital y materiales comerciales',
        topics: [
          'Páginas de presentación sencillas, enlaces y propuestas visuales',
          'Agenda digital para citas y reuniones',
        ],
      },
      {
        title: 'Tu kit emprendedor listo para usar',
        topics: [
          'Integración práctica de todas las herramientas en tu proyecto',
        ],
      },
    ],
  },
  {
    id: 'med-novelas-con-ia',
    code: 'NX-WR-101',
    title: 'Escritura de Novelas de Ficción con Inteligencia Artificial',
    schoolId: 'media-production',
    category: 'Escritura Creativa con IA',
    durationWeeks: 6,
    totalHours: 12,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Aprende a desarrollar una historia desde la idea inicial hasta un manuscrito estructurado por capítulos, utilizando la IA como herramienta de apoyo creativo.',
    description:
      'Aprende a desarrollar una historia desde la idea inicial hasta la construcción y publicación de una novela, utilizando herramientas de inteligencia artificial como apoyo creativo. Diseña personajes, universos, conflictos y tramas, y desarrolla un manuscrito con identidad narrativa propia. La IA se utiliza como apoyo, nunca como sustituta de tu creatividad, criterio ni revisión literaria.',
    objectives: [
      'Definir una premisa narrativa clara, género literario y lector objetivo para tu obra.',
      'Construir protagonistas, antagonistas, personajes secundarios y universos narrativos coherentes.',
      'Organizar la estructura de una novela en actos y capítulos manteniendo ritmo, tensión y continuidad.',
      'Utilizar instrucciones precisas de IA para explorar escenas y revisar borradores conservando una voz literaria propia.',
      'Proteger derechos de autor, maquetar en formatos EPUB/PDF y planificar la publicación y difusión ética de la obra.',
    ],
    modules: [
      {
        title: 'Módulo 1 · El nacimiento de una historia',
        topics: [
          'Ideas y conceptos narrativos',
          'Géneros literarios',
          'Cómo encontrar una premisa',
          'Definir el lector al que se dirige la historia',
        ],
      },
      {
        title: 'Módulo 2 · Creación de personajes y mundos',
        topics: [
          'Construcción de protagonistas',
          'Antagonistas y personajes secundarios',
          'Personalidad, motivaciones y conflictos',
          'Creación de escenarios y universos narrativos',
        ],
      },
      {
        title: 'Módulo 3 · Construcción de la novela',
        topics: [
          'Estructuras narrativas (inicio, desarrollo y desenlace)',
          'Organización de capítulos',
          'Ritmo, tensión y continuidad',
        ],
      },
      {
        title: 'Módulo 4 · Inteligencia artificial como herramienta creativa',
        topics: [
          'Cómo formular instrucciones útiles',
          'Desarrollo de escenas y búsqueda de alternativas narrativas',
          'Corrección, revisión y conservación de una voz literaria propia',
        ],
      },
      {
        title: 'Módulo 5 · Edición y cierre editorial',
        topics: [
          'Revisión integral del manuscrito y coherencia entre capítulos',
          'Sinopsis y descripción de la obra',
          'Organización del primer manuscrito en capítulos',
        ],
      },
      {
        title: 'Módulo 6 · Publicación, derechos de autor, distribución y presencia literaria digital',
        topics: [
          'Derechos de autor, autoría humana y transparencia editorial con IA',
          'Maquetación profesional en formatos EPUB y PDF, metadatos e ISBN',
          'Rutas de publicación y construcción ética de comunidad lectora',
        ],
      },
    ],
  },
];

const ACTIVE_CATALOG_OVERRIDES: Record<
  string,
  Partial<Course> & { activeOrder: number; collectionCode: string }
> = {
  'ai-intro-ia-cero': {
    activeOrder: 1,
    collectionCode: 'NX-AI-101',
    code: 'AU-AI-101',
    title: 'Introducción a la Inteligencia Artificial desde Cero',
    schoolId: 'ai-technology',
    category: 'Inteligencia Artificial',
    durationWeeks: 6,
    durationLabel: '12 horas · 6 módulos',
    totalHours: 12,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Comprende los fundamentos de la IA, los modelos generativos, el diseño de prompts y el uso ético en proyectos reales desde cero.',
    modules: [
      { code: 'M1', title: 'Fundamentos de la Inteligencia Artificial', topics: ['Qué es la IA', 'IA vs automatización y programación tradicional', 'Aplicaciones cotidianas'] },
      { code: 'M2', title: 'Datos, algoritmos y modelos', topics: ['Cómo aprenden los modelos', 'Aprendizaje automático y profundo', 'Calidad de datos y sesgos'] },
      { code: 'M3', title: 'IA generativa y modelos de lenguaje', topics: ['Cómo funcionan los LLM', 'Herramientas actuales gratuitas y de pago', 'Casos de uso prácticos'] },
      { code: 'M4', title: 'Ingeniería de instrucciones (Prompts)', topics: ['Estructura de un buen prompt', 'Iteración y verificación', 'Comparativas de resultados'] },
      { code: 'M5', title: 'Privacidad, ética y uso responsable', topics: ['Alucinaciones y errores', 'Protección de datos', 'Criterios éticos de verificación'] },
      { code: 'M6', title: 'Integración práctica y uso responsable de IA', topics: ['Diseño de un flujo práctico con IA', 'Documentación y validación del resultado'] },
    ],
  },
  'med-micro-novelas-ia': {
    activeOrder: 2,
    collectionCode: 'NX-NV-101',
    code: 'AU-NV-101',
    title: 'Producción de Micro-Novelas y Series Virales con IA (Formato Episódico)',
    schoolId: 'media-production',
    category: 'Micro-Novelas y Series Virales',
    durationWeeks: 6,
    durationLabel: '12 horas · 6 módulos',
    totalHours: 12,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Diseña, produce y publica miniseries verticales fotorrealistas con personajes de distintos países y complexiones reales, expresiones de alto impacto, voces internacionales y estructura Parte 1 / Parte 2.',
    modules: [
      { code: 'M1', title: 'Anatomía del Formato «Novela Viral con IA» y Creación del Universo', topics: ['Costumbrismo surrealista', 'Fórmula de 3 s y cliffhanger', 'Arquetipos y locaciones fijas'] },
      { code: 'M2', title: 'Consistencia de Personajes y Escenarios (Sin que Cambien de Cara)', topics: ['Casting por país y complexión física', 'Kit de 5 expresiones y vestuario ancla', 'Referencias, semillas y luz 9:16'] },
      { code: 'M3', title: 'Guionismo Episódico, Humor Local y Disparadores Narrativos', topics: ['4 tiempos (45–60 s)', 'Diálogos y modismos por país', 'Contraste de escala, TV absurda y comment-bait'] },
      { code: 'M4', title: 'Animación de Escenas (Image-to-Video) y Continuidad Cinematográfica', topics: ['Sujeto vs. cámara y comedia física', 'Expresiones intensas y peso corporal', 'Escalas TV y rescate de fallos'] },
      { code: 'M5', title: 'Voces Regionales, Sincronización Labial (Lip-Sync) y Diseño Sonoro', topics: ['Voces y acentos de distintos países', 'Coherencia complexión-voz y STS nativo', 'Lip-sync individual, ambiente y foley'] },
      { code: 'M6', title: 'Montaje, Subtítulos de Retención y Estrategia de Serie Viral', topics: ['Cortes J/L', 'Subtítulos en zona segura', 'Playlists, transparencia IA y calendario'] },
    ],
  },
  'des-intro-diseno-grafico': {
    activeOrder: 3,
    collectionCode: 'NX-DS-101',
    code: 'AU-DS-101',
    title: 'Fundamentos del Diseño Gráfico desde Cero',
    schoolId: 'design-creative',
    category: 'Diseño Gráfico',
    durationWeeks: 6,
    durationLabel: '12 horas · 6 módulos',
    totalHours: 12,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Domina composición, jerarquía visual, tipografía, color y exportación para crear piezas gráficas claras con fundamentos transferibles.',
    modules: [
      { code: 'M1', title: 'Qué es el diseño gráfico y la comunicación visual', topics: ['Función comunicativa', 'Elementos básicos del diseño', 'Análisis visual'] },
      { code: 'M2', title: 'Composición, alineación y jerarquía visual', topics: ['Equilibrio y contraste', 'Retículas simples', 'Lectura visual'] },
      { code: 'M3', title: 'Tipografía legible y combinaciones', topics: ['Familias tipográficas', 'Escala y espaciado', 'Errores comunes'] },
      { code: 'M4', title: 'Teoría y uso práctico del color', topics: ['Rueda cromática y armonías', 'Contraste accesible', 'Psicología y propósito del color'] },
      { code: 'M5', title: 'Imágenes, formatos y exportación', topics: ['Composición fotográfica', 'PNG, JPG, SVG y PDF', 'Buenas prácticas en Canva y otras herramientas'] },
      { code: 'M6', title: 'Creación de piezas gráficas e identidad visual básica', topics: ['Paleta, tipografía y piezas aplicadas', 'Control de calidad y exportación profesional'] },
    ],
  },
  'med-fotografia-digital': {
    activeOrder: 11,
    collectionCode: 'NX-EV-101',
    code: 'AU-EV-101',
    title: 'Fotografía Digital: Técnica, Composición y Revelado Profesional',
    schoolId: 'media-production',
    category: 'Fotografía Digital y Revelado',
    durationWeeks: 6,
    durationLabel: '12 horas · 6 módulos',
    totalHours: 12,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Domina el modo manual, la luz, la composición, el revelado RAW y la curaduría de portafolio con cámara (mirrorless/DSLR) o celular en modo Pro para lograr fotografías profesionales consistentes.',
    modules: [
      { code: 'M1', title: 'Control Total y Triángulo de Exposición', topics: ['Apertura, obturación e ISO', 'Histograma y medición de luz', 'Enfoque AF-S, AF-C y manual'] },
      { code: 'M2', title: 'Composición, Óptica y Narrativa Visual', topics: ['Tercios, líneas guía y capas', 'Gran angular, normal y teleobjetivo', 'Errores de encuadre antes del disparo'] },
      { code: 'M3', title: 'Dominio de la Luz Natural y Artificial', topics: ['Dirección, calidad y Kelvin', 'Hora dorada, ventana y nublado', 'Luz LED continua y rebotadores'] },
      { code: 'M4', title: 'Práctica por Géneros y Flujo de Toma', topics: ['Retrato y fotografía urbana', 'Producto y baja luz/nocturna', 'Checklist rápido previo al disparo'] },
      { code: 'M5', title: 'Revelado Digital, Color y Exportación', topics: ['RAW vs. JPEG y rango dinámico', 'Lightroom, Darktable y Snapseed', 'Exportación sRGB web vs. impresión'] },
      { code: 'M6', title: 'Curaduría, Portafolio y Proyecto Final', topics: ['Culling y serie de 5–8 fotos', 'Respaldo 3-2-1 y metadatos', 'Proyecto final y rúbrica profesional'] },
    ],
  },
  'med-series-animadas-ia': {
    activeOrder: 10,
    collectionCode: 'NX-SA-101',
    code: 'AU-SA-101',
    title: 'Creación de Series Animadas con IA para Redes Sociales',
    schoolId: 'media-production',
    category: 'Series Animadas y Narrativa Episódica',
    durationWeeks: 6,
    durationLabel: '12 horas · 6 módulos',
    totalHours: 12,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Crea micro-series animadas verticales por capítulos (tipo frutinovelas): biblia de temporada, cliffhangers, hojas de personaje, voces expresivas, lip-sync y montaje seriado.',
    modules: [
      { code: 'M1', title: 'Anatomía de las Micro-Series Animadas (Tipo Frutinovelas)', topics: ['Economía visual', 'Arquetipos contrastados', 'Ritmo vertical de 30–75 s'] },
      { code: 'M2', title: 'Biblia de Temporada, Elenco Antropomórfico y Escenarios Fijos', topics: ['Ficha visual y firma verbal', 'Mapa de relaciones', 'Locaciones reutilizables'] },
      { code: 'M3', title: 'Guion Episódico, Ganchos de Drama y Cliffhangers', topics: ['Estructura de 4 tiempos', 'Réplicas económicas', 'Escaleta de 6 capítulos'] },
      { code: 'M4', title: 'Hojas de Personaje, Expresiones y Continuidad Entre Capítulos', topics: ['Prompt maestro modular', 'Kit de reacciones', 'Eje de mirada'] },
      { code: 'M5', title: 'Voces Expresivas, Lip-Sync y Animación de Reacciones', topics: ['Contraste tímbrico', 'Plano de reacción', 'Regla de un gesto y zoom dramático'] },
      { code: 'M6', title: 'Montaje Seriado, Subtítulos de Personaje y Temporadas', topics: ['Jerarquía sonora', 'Subtítulos en zona segura', 'Archivo y transparencia IA'] },
    ],
  },
  'med-stop-motion-ia': {
    activeOrder: 11,
    collectionCode: 'NX-AC-101',
    code: 'AU-AC-101',
    title: 'Cine Stop Motion e Inteligencia Artificial: De la Artesanía Táctil al Flujo Híbrido',
    schoolId: 'media-production',
    category: 'Cine Stop Motion e Inteligencia Artificial',
    durationWeeks: 6,
    durationLabel: '12 horas · 6 módulos',
    totalHours: 12,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Crea cine stop motion con estética táctil al estilo de Wildwood (LAIKA), Pinocchio y Wallace & Gromit combinando captura física cuadro a cuadro (12 fps) con IA para previsualización, prototipado 3D, borrado de rigs, VFX híbridos y foley.',
    modules: [
      { code: 'M1', title: 'Anatomía del Stop Motion Moderno y la Revolución Híbrida (El Caso Wildwood)', topics: ['Caso real Wildwood (LAIKA)', 'Cadencia on twos (12 fps)', 'Ecosistemas Stop Motion + IA'] },
      { code: 'M2', title: 'Dirección de Arte Táctil, Personajes y Prototipado 3D con IA', topics: ['Materiales táctiles reales', 'Turnarounds IA y rostros 3D', 'Armatures y visemas'] },
      { code: 'M3', title: 'Escenografía en Miniatura, Óptica Macro e Iluminación Cinematográfica', topics: ['Perspectiva forzada y weathering', 'Bloqueo manual anti-flicker', 'Iluminación y Set Extension IA'] },
      { code: 'M4', title: 'Animación Cuadro a Cuadro, Captura en Dragonframe y Actuación Física', topics: ['Arcos y ease-in/out físicos', 'Dragonframe 5 y móvil', 'Rigs de vuelo, Clean Plate y holds'] },
      { code: 'M5', title: 'Posproducción Híbrida con IA: Borrado de Rigs, Composición y Efectos Táctiles', topics: ['Clean Plate + SAM 2 / inpainting', 'VFX prácticos estilo Wildwood', 'Cuantización 12 fps y grano fílmico'] },
      { code: 'M6', title: 'Diseño Sonoro Táctil, Montaje Final y Estreno Profesional', topics: ['Foley físico + SFX de IA', 'Mezcla -16 / -14 LUFS', 'Auditoría 10 puntos y festivales'] },
    ],
  },
  'med-edicion-principiantes': {
    activeOrder: 3,
    collectionCode: 'NX-MP-101',
    code: 'AU-MP-101',
    title: 'Creación de Videos Digitales desde Cero',
    schoolId: 'media-production',
    category: 'Producción Audiovisual',
    durationWeeks: 6,
    durationLabel: '12 horas · 6 módulos',
    totalHours: 12,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Planifica, graba, edita y exporta videos digitales claros usando el equipo que ya tienes, aplicando lenguaje audiovisual y montaje profesional.',
    modules: [
      { code: 'M1', title: 'Fundamentos y lenguaje audiovisual', topics: ['Comunicación audiovisual', 'Narrativa visual', 'Estructura de un video'] },
      { code: 'M2', title: 'Idea, concepto, guion y planificación', topics: ['Guion de dos columnas', 'Escaleta y storyboard', 'Preparación del rodaje'] },
      { code: 'M3', title: 'Encuadres, composición y grabación', topics: ['Tipos de planos', 'Regla de tercios', 'Grabación estable con celular o cámara'] },
      { code: 'M4', title: 'Iluminación y sonido básicos', topics: ['Luz natural y luz de tres puntos', 'Audio claro sin eco', 'Organización de archivos'] },
      { code: 'M5', title: 'Edición, montaje, música y exportación', topics: ['Cortes y ritmo', 'Música y transiciones', 'Adaptación a plataformas digitales'] },
      { code: 'M6', title: 'Sonorización, exportación y adaptación multiplataforma', topics: ['Mezcla de voz, música y ritmo', 'Exportación técnica y adaptación a plataformas'] },
    ],
  },
  'biz-marketing-principiantes': {
    activeOrder: 4,
    collectionCode: 'NX-BI-103',
    code: 'AU-BI-103',
    title: 'Marketing Digital para Principiantes',
    schoolId: 'business-innovation',
    category: 'Marketing Digital',
    durationWeeks: 6,
    durationLabel: '12 horas · 6 módulos',
    totalHours: 12,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Diseña una estrategia digital clara para proyectos y negocios pequeños: propuesta de valor, contenidos, redes sociales, SEO y métricas.',
    modules: [
      { code: 'M1', title: 'Fundamentos del marketing tradicional y digital', topics: ['Intercambio de valor', 'Ecosistema digital', 'Recorrido del cliente'] },
      { code: 'M2', title: 'Público objetivo, propuesta de valor y marca', topics: ['Perfil de cliente real', 'Presencia digital coherente', 'Mensajes honestos'] },
      { code: 'M3', title: 'Estrategia de contenidos y redes sociales', topics: ['Calendario editorial', 'Formatos de valor', 'Gestión orgánica'] },
      { code: 'M4', title: 'Fundamentos de SEO y email marketing', topics: ['Búsquedas orgánicas', 'Lista de contactos con permiso', 'Comunicación útil'] },
      { code: 'M5', title: 'Publicidad digital y métricas clave', topics: ['Conceptos base de pauta', 'Indicadores de desempeño', 'Lectura de resultados'] },
      { code: 'M6', title: 'Estrategia integral y plan básico de marketing digital', topics: ['Estrategia integral para un emprendimiento', 'Plan de acción medible'] },
    ],
  },
  'biz-emprendimiento-digital': {
    activeOrder: 5,
    collectionCode: 'NX-BI-102',
    code: 'AU-BI-102',
    title: 'Emprendimiento Digital desde Cero',
    schoolId: 'business-innovation',
    category: 'Emprendimiento Digital',
    durationWeeks: 6,
    durationLabel: '12 horas · 6 módulos',
    totalHours: 12,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Convierte una idea en un proyecto digital viable paso a paso: validación de problemas, modelo Canvas, costos, lanzamiento y escalamiento sostenible.',
    description:
      'Guía práctica diseñada para personas que desean emprender un proyecto digital con bases realistas y sin inversión excesiva. Aprenderás a detectar necesidades concretas, diseñar una propuesta de valor clara, calcular costos y márgenes, construir tu presencia digital mínima viable, validar tus primeras ventas y consolidar una operación sostenible.',
    objectives: [
      'Identificar oportunidades reales y validar hipótesis con clientes potenciales antes de invertir.',
      'Estructurar un modelo de negocio digital claro utilizando el Lienzo Canvas y el Mapa de Propuesta de Valor.',
      'Calcular costos fijos, costos variables, punto de equilibrio y precios sostenibles.',
      'Lanzar una versión mínima viable y organizar un plan de acción para las primeras ventas.',
      'Consolidar retención ética de clientes, procesos estandarizados y escalamiento financiero responsable.',
    ],
    modules: [
      { code: 'M1', title: 'Idea, problema real y validación inicial', topics: ['Detección de necesidades cotidianas', 'Entrevistas de descubrimiento', 'Errores comunes al emprender'] },
      { code: 'M2', title: 'Propuesta de valor y Modelo Canvas', topics: ['Los 9 bloques del Canvas', 'Diferenciación clara', 'Segmentos de clientes'] },
      { code: 'M3', title: 'Costos, precios y viabilidad financiera', topics: ['Costos fijos y variables', 'Cálculo de margen y punto de equilibrio', 'Precios transparentes'] },
      { code: 'M4', title: 'Producto mínimo viable y canales digitales', topics: ['Diseño de MVP accesible', 'Presencia digital profesional', 'Atención al cliente y confianza'] },
      { code: 'M5', title: 'Lanzamiento y estrategia de primeros 90 días', topics: ['Plan de 30 días para primeras ventas', 'Métricas de aprendizaje', 'Integración del dossier estratégico de emprendimiento'] },
      { code: 'M6', title: 'Operación sostenible, retención de clientes y escalamiento digital', topics: ['Retención, recompra y seguimiento posventa ético', 'Estandarización operativa y automatización básica gratuita', 'Escalamiento responsable y gestión de riesgos'] },
    ],
  },
  'med-novelas-con-ia': {
    activeOrder: 6,
    collectionCode: 'NX-WR-101',
    code: 'AU-WR-101',
    title: 'Escritura de Novelas de Ficción con Inteligencia Artificial',
    schoolId: 'media-production',
    category: 'Escritura Creativa con IA',
    durationWeeks: 6,
    durationLabel: '12 horas · 6 módulos',
    totalHours: 12,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
  },
  'med-videos-ia-cero': {
    activeOrder: 7,
    collectionCode: 'NX-AV-101',
    code: 'AU-AV-101',
    title: 'Creación de Videos con Inteligencia Artificial',
    schoolId: 'media-production',
    category: 'Video con Inteligencia Artificial',
    durationWeeks: 6,
    durationLabel: '12 horas · 6 módulos',
    totalHours: 12,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Aprende a crear videos digitales utilizando herramientas de inteligencia artificial: guiones, storyboards, personajes consistentes, clips, montaje y distribución profesional.',
    description:
      'Aprende a crear videos digitales utilizando herramientas de inteligencia artificial. Desarrolla ideas, guiones, escenas, imágenes, secuencias audiovisuales y piezas terminadas para redes sociales y otros formatos digitales, trabajando con expectativas realistas, analítica de retención y estándares éticos.',
    objectives: [
      'Comprender qué es la generación audiovisual con IA, sus tipos de herramientas, formatos y límites actuales.',
      'Desarrollar guiones, storyboards y planes de escenas con continuidad visual.',
      'Diseñar personajes, ambientes y referencias visuales consistentes entre escenas.',
      'Generar secuencias de video con dirección de cámara e iluminación, y editar un video corto listo para publicar.',
      'Optimizar la distribución multiplataforma, analizar retención de audiencia y cumplir licencias y transparencia en medios sintéticos.',
    ],
    modules: [
      {
        code: 'M1',
        title: 'Fundamentos del video con IA',
        topics: [
          'Qué es la generación audiovisual con IA',
          'Tipos de herramientas (texto a imagen, imagen a video, audio y edición)',
          'Formatos y resoluciones (9:16 y 16:9)',
          'Concepto y planificación realista',
        ],
      },
      {
        code: 'M2',
        title: 'Guion y dirección creativa',
        topics: [
          'Desarrollo de ideas y objetivo del video',
          'Escritura de guiones claros',
          'Creación de escenas y storyboards',
          'Continuidad visual y narrativa',
        ],
      },
      {
        code: 'M3',
        title: 'Creación de imágenes y personajes',
        topics: [
          'Diseño de personajes y fichas visuales',
          'Ambientes y escenarios coherentes',
          'Referencias visuales y consistencia entre escenas',
          'Dirección artística y paleta cromática',
        ],
      },
      {
        code: 'M4',
        title: 'Generación de video',
        topics: [
          'Instrucciones claras para generar secuencias',
          'Movimiento de cámara y movimiento de personajes',
          'Iluminación y composición visual',
          'Organización y selección de clips',
        ],
      },
      {
        code: 'M5',
        title: 'Edición y publicación',
        topics: [
          'Montaje audiovisual y ritmo',
          'Música, sonido, narración y subtítulos',
          'Adaptación a formatos verticales y horizontales',
          'Exportación técnica estándar en MP4',
        ],
      },
      {
        code: 'M6',
        title: 'Distribución multiplataforma, analítica de retención y flujo profesional con IA',
        topics: [
          'Empaquetado audiovisual y derivación 9:16 / 16:9',
          'Lectura de curvas de retención e iteración creativa',
          'Licencias Creative Commons, transparencia en medios sintéticos y portafolio',
        ],
      },
    ],
  },
  'ai-tiktok-ia': {
    activeOrder: 8,
    collectionCode: 'NX-TK-101',
    code: 'AU-TK-101',
    title: 'Creación de Contenido para TikTok con Inteligencia Artificial',
    schoolId: 'ai-technology',
    category: 'Creatividad Digital, Inteligencia Artificial y Economía de Creadores',
    durationWeeks: 6,
    durationLabel: '12 horas · 6 módulos',
    totalHours: 12,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'De la creatividad al crecimiento y la monetización digital: estrategia, storytelling, creatividad visual IA, TikTok Studio y monetización 2027 verificada en México.',
    description:
      'Especialización en Creatividad Digital, Inteligencia Artificial y Economía de Creadores (6 módulos, 40 unidades desarrolladas, 60 preguntas modulares y 10 de acreditación final). Enfocado en creación de formatos sociales, consistencia visual con IA, dominio integral de TikTok Studio y vías reales de monetización 2027 en México con cultura fiscal general ante el SAT. No incluye programación web ni minijuegos.',
    objectives: [
      'Definir nicho, pilares editoriales y calendario sostenible comprendiendo algoritmos y tendencias.',
      'Escribir guiones ágiles y formatos seriados variados con hooks honestos y apoyo crítico de IA.',
      'Diseñar personajes digitales y escenarios consistentes mediante prompts en 6 capas y divulgación AIGC.',
      'Editar, sonorizar, subtitular y publicar piezas verticales 9:16 con licencias claras y TikTok SEO.',
      'Operar TikTok Studio web y móvil para interpretar retención, tráfico de búsqueda, demografía y experimentos.',
      'Planificar monetización 2027 para México distinguiendo programas oficiales, marcas, TikTok Shop/afiliados y modelos externos.',
    ],
    modules: [
      {
        code: 'M1',
        title: 'Estrategia Digital y Fundamentos del Contenido Viral',
        topics: [
          'Ecosistema de redes, psicología de audiencias y distribución algorítmica',
          'Identidad digital, nichos y pilares editoriales',
          'Tendencias con TikTok Creative Center y calendario por lotes',
        ],
      },
      {
        code: 'M2',
        title: 'Storytelling, Guiones y Formatos de Contenido Viral',
        topics: [
          'Storytelling comprimido y catálogo diverso de formatos',
          'Guionización en tabla, hooks, re-hooks y cliffhangers éticos',
          'Contenido seriado e IA aplicada a escritura con verificación humana',
        ],
      },
      {
        code: 'M3',
        title: 'Creatividad Visual con Inteligencia Artificial',
        topics: [
          'Flujo modular de IA generativa, personajes y escenarios 9:16',
          'Ingeniería de prompts en 6 capas, animación, lip-sync y voces',
          'Control de calidad visual y divulgación transparente AIGC',
        ],
      },
      {
        code: 'M4',
        title: 'Producción, Edición y Publicación de Contenido para Redes Sociales',
        topics: [
          'Estándar vertical 1080×1920, cortes limpios y subtítulos seguros',
          'Mezcla de voz, licencias musicales comerciales y accesibilidad',
          'Portadas, TikTok SEO, adaptación a Reels/Shorts y normas comunitarias',
        ],
      },
      {
        code: 'M5',
        title: 'TikTok Studio, Analítica y Crecimiento de Audiencias',
        topics: [
          'TikTok Studio web vs. móvil, borradores, programación y comunidad',
          'Curvas de retención, fuentes de tráfico, búsqueda y demografía real',
          'Experimentación controlada y herramientas oficiales complementarias',
        ],
      },
      {
        code: 'M6',
        title: 'Monetización, Economía de Creadores y Negocios Digitales en 2027',
        topics: [
          'Las 4 vías reales, Creator Rewards, LIVE, Series y TikTok One en México',
          'TikTok Shop México, programa de afiliados y modelos externos',
          'Administración financiera, cultura fiscal SAT, publicidad y plan 2027',
        ],
      },
    ],
  },
  'lit-literatura-redaccion-ia': {
    activeOrder: 9,
    collectionCode: 'NX-LR-101',
    code: 'AU-LR-101',
    title: 'Literatura y Redacción Creativa con Inteligencia Artificial',
    schoolId: 'education-human',
    category: 'Humanidades, Literatura y Creatividad Digital',
    durationWeeks: 6,
    durationLabel: '12 horas · 6 módulos',
    totalHours: 12,
    modality: 'A tu ritmo guiado',
    publicationStatus: 'Publicado — Catálogo Inicial',
    summary:
      'Aprende a leer con mirada crítica, analizar obras literarias y escribir poesía, cuento breve, microficción, ensayos, crónicas y textos profesionales con voz propia y apoyo ético de IA.',
    description:
      'Programa oficial en Humanidades, Literatura y Creatividad Digital (6 módulos, 48 unidades desarrolladas, 60 preguntas modulares y 10 de acreditación final). Desarrolla competencias de lectura crítica, análisis literario, escritura creativa multigenérica, redacción académica con normas APA, comunicación profesional, integración ética y verificable de IA, corrección de estilo y publicación digital.',
    objectives: [
      'Comprender los fundamentos de la literatura, la historia literaria, los géneros y las reglas de gramática, ortografía, puntuación y redacción clara.',
      'Analizar obras narrativas, poéticas y argumentativas identificando figuras retóricas, corrientes literarias y redactando reseñas fundamentadas.',
      'Crear textos originales en poesía, microficción, cuento breve, memoria reflexiva, ensayo, crónica y columna de opinión desarrollando una voz propia.',
      'Redactar documentos académicos, profesionales y digitales con argumentación lógica, normas APA y prevención del plagio.',
      'Integrar herramientas de inteligencia artificial de manera crítica, verificable y ética en ideación, corrección, análisis e investigación documental.',
      'Ejecutar el ciclo editorial completo: corrección ortotipográfica y de estilo, diseño de PDF, publicación digital y portafolio de escritura.',
    ],
    modules: [
      {
        code: 'M1',
        title: 'Fundamentos de la Literatura, el Lenguaje y la Expresión Escrita',
        topics: [
          'Literatura, evolución histórica universal y latinoamericana y géneros literarios',
          'Fundamentos de redacción, gramática, ortografía y puntuación normativa',
          'Lectura comprensiva, organización lógica del pensamiento y claridad escrita',
        ],
      },
      {
        code: 'M2',
        title: 'Análisis Literario, Interpretación y Cultura Escrita',
        topics: [
          'Métodos de interpretación textual, análisis narrativo y análisis poético',
          'Recursos literarios, figuras retóricas, corrientes y movimientos literarios',
          'Literatura universal y latinoamericana, lectura crítica y reseña literaria',
        ],
      },
      {
        code: 'M3',
        title: 'Escritura Creativa y Desarrollo de la Voz Propia',
        topics: [
          'Fundamentos de escritura creativa, poesía, microficción y cuento breve',
          'Escritura personal, ensayo reflexivo, crónica y columna de opinión',
          'Desarrollo de estilo propio, ritmo, tono y lectura en voz alta',
        ],
      },
      {
        code: 'M4',
        title: 'Redacción Académica, Profesional y Comunicación Escrita',
        topics: [
          'Escritura académica, ensayos universitarios, resúmenes y síntesis',
          'Investigación documental con normas APA 7.ª edición y prevención del plagio',
          'Redacción profesional, comunicación digital, argumentación y control de versiones',
        ],
      },
      {
        code: 'M5',
        title: 'Inteligencia Artificial Aplicada a la Literatura y la Redacción',
        topics: [
          'Modelos de lenguaje, ingeniería de prompts e ideación preservando voz propia',
          'IA para corrección de estilo, análisis literario e investigación verificada',
          'Ética, derechos de autor, detección de citas fantasma y ecosistema de herramientas',
        ],
      },
      {
        code: 'M6',
        title: 'Edición, Producción Editorial y Publicación Digital',
        topics: [
          'Proceso editorial completo, corrección ortotipográfica y revisión por capas',
          'Diseño tipográfico de documentos, preparación de PDF y publicación digital',
          'Proyectos editoriales, sinopsis, difusión cultural y portafolio de escritura',
        ],
      },
    ],
  },
};

export const ALL_COURSES: Course[] = STARTER_SEEDS.map((seed) => {
  const base = buildStarterCourse(seed);
  const override = ACTIVE_CATALOG_OVERRIDES[seed.id];
  if (override) {
    const { activeOrder: _order, ...fields } = override;
    return {
      ...base,
      ...fields,
      priceMxn: 250,
      priceLabel: '$250 MXN',
      catalogStatus: 'active' as const,
      academicNotice: ACADEMIC_TRANSPARENCY_NOTICE,
    };
  }
  return {
    ...base,
    priceMxn: 250,
    priceLabel: '$250 MXN',
    catalogStatus: 'archived' as const,
  };
});

/**
 * Definitive public catalog: EXACTLY 9 active commercial programs ($250 MXN each).
 */
export const COURSES: Course[] = ALL_COURSES.filter(
  (c) => c.catalogStatus === 'active'
).sort(
  (a, b) =>
    (ACTIVE_CATALOG_OVERRIDES[a.id]?.activeOrder ?? 99) -
    (ACTIVE_CATALOG_OVERRIDES[b.id]?.activeOrder ?? 99)
);

/**
 * Archived legacy programs (preserved for historical student enrollments and data integrity,
 * hidden from the public catalog and disabled for new enrollments).
 */
export const ARCHIVED_COURSES: Course[] = ALL_COURSES.filter(
  (c) => c.catalogStatus === 'archived'
);

export function isActiveCourseId(courseId: string): boolean {
  return COURSES.some((c) => c.id === courseId);
}

// Future advanced / specialized pathways — clearly separated & NOT open for enrollment
export const ADVANCED_PATHWAYS: AdvancedPathway[] = [
  {
    id: 'adv-ai-systems',
    code: 'AU-ADV-AI',
    title: 'Ingeniería de Sistemas con IA Aplicada y Arquitecturas Agénticas',
    schoolId: 'ai-technology',
    targetLevel: 'AULEVORA 03 — SPECIALIZATION',
    summary:
      'Diseño de servicios backend con modelos fundacionales, recuperación de contexto (RAG), evaluación sistemática y observabilidad en producción.',
    focusAreas: ['APIs seguras', 'Evaluación de modelos', 'Orquestación de agentes'],
    statusLabel: 'Ruta futura — No disponible para inscripción',
  },
  {
    id: 'adv-fullstack-web',
    code: 'AU-ADV-FS',
    title: 'Arquitectura Web Full-Stack Moderna y Seguridad Cloud',
    schoolId: 'ai-technology',
    targetLevel: 'AULEVORA 02 — INTERMEDIATE',
    summary:
      'Ingeniería de aplicaciones escalables en TypeScript, modelado de datos en la nube, reglas de seguridad y despliegue continuo.',
    focusAreas: ['TypeScript avanzado', 'Arquitectura cloud', 'Seguridad de datos'],
    statusLabel: 'Ruta futura — No disponible para inscripción',
  },
  {
    id: 'adv-webgl-3d',
    code: 'AU-ADV-3D',
    title: 'Creative Coding, WebGL y Gráficos 3D Interactivos',
    schoolId: 'ai-technology',
    targetLevel: 'AULEVORA 03 — SPECIALIZATION',
    summary:
      'Creación de escenas 3D procedurales, iluminación física PBR, shaders y optimización gráfica en tiempo real para la web.',
    focusAreas: ['Three.js / WebGL', 'Materiales PBR', 'Optimización GPU'],
    statusLabel: 'Ruta futura — No disponible para inscripción',
  },
  {
    id: 'adv-realtime-vfx',
    code: 'AU-ADV-MD',
    title: 'Postproducción Avanzada, VFX y Entornos en Tiempo Real',
    schoolId: 'media-production',
    targetLevel: 'AULEVORA 03 — SPECIALIZATION',
    summary:
      'Pipelines profesionales de composición multicapa, dirección cinematográfica digital, diseño sonoro espacial y motores en tiempo real.',
    focusAreas: ['Composición VFX', 'Color cinematográfico', 'Motores en tiempo real'],
    statusLabel: 'Ruta futura — No disponible para inscripción',
  },
  {
    id: 'adv-design-systems',
    code: 'AU-ADV-DS',
    title: 'Sistemas de Diseño Digital y Motion Design Avanzado',
    schoolId: 'design-creative',
    targetLevel: 'AULEVORA 02 — INTERMEDIATE',
    summary:
      'Arquitectura de design systems con tokens semánticos, accesibilidad WCAG avanzada y coreografía de interacción web.',
    focusAreas: ['Design Systems', 'Tokens y escalas', 'Motion interactivo'],
    statusLabel: 'Ruta futura — No disponible para inscripción',
  },
  {
    id: 'adv-lxd-pedagogy',
    code: 'AU-ADV-ED',
    title: 'Arquitectura Curricular Digital y Diseño de Experiencias de Aprendizaje (LXD)',
    schoolId: 'education-human',
    targetLevel: 'AULEVORA 02 — INTERMEDIATE',
    summary:
      'Diseño instruccional sistémico para instituciones educativas y equipos de formación que integran tecnología con criterio pedagógico.',
    focusAreas: ['Diseño LXD', 'Evaluación auténtica', 'Estrategia educativa'],
    statusLabel: 'Ruta futura — No disponible para inscripción',
  },
  {
    id: 'adv-product-transformation',
    code: 'AU-ADV-BI',
    title: 'Dirección de Productos Digitales y Transformación Organizacional con IA',
    schoolId: 'business-innovation',
    targetLevel: 'AULEVORA 03 — SPECIALIZATION',
    summary:
      'Estrategia avanzada de producto, gobernanza de datos, modelos operativos escalables y adopción tecnológica organizacional.',
    focusAreas: ['Product Strategy', 'Gobernanza IA', 'Escalabilidad operativa'],
    statusLabel: 'Ruta futura — No disponible para inscripción',
  },
];

// Independent NEXUS WORKSHOPS section (no invented calendar dates or prices)
export const WORKSHOPS: WorkshopEvent[] = [
  {
    id: 'ws-primeros-pasos-ia',
    code: 'NX-WS-01',
    title: 'Primeros Pasos Prácticos con IA en tu Día a Día',
    format: 'Taller',
    schoolId: 'ai-technology',
    scheduleLabel: 'Fecha por definir — Próxima convocatoria',
    durationLabel: '2 horas prácticas',
    modality: 'Online en vivo',
    description:
      'Sesión guiada paso a paso para personas sin experiencia previa que quieren probar prompts útiles en tareas cotidianas y de estudio.',
    publicationStatus: 'Pre-registro de interés',
    audienceNote: 'Abierto al público general · Sin requisitos previos',
  },
  {
    id: 'ws-prompts-claros',
    code: 'NX-WS-02',
    title: 'Cómo Escribir Mejores Prompts en 60 Minutos',
    format: 'Masterclass',
    schoolId: 'ai-technology',
    scheduleLabel: 'Fecha por definir — Próxima convocatoria',
    durationLabel: '90 minutos',
    modality: 'Streaming interactivo',
    description:
      'Demostración en vivo comparando instrucciones genéricas frente a prompts claros y estructurados para obtener mejores resultados.',
    publicationStatus: 'Pre-registro de interés',
    audienceNote: 'Nivel inicial · Demostración interactiva',
  },
  {
    id: 'ws-video-corto-ia',
    code: 'NX-WS-03',
    title: 'Del Guion al Video Corto con Herramientas Accesibles',
    format: 'Taller',
    schoolId: 'media-production',
    scheduleLabel: 'Fecha por definir — Próxima convocatoria',
    durationLabel: '2.5 horas prácticas',
    modality: 'Online en vivo',
    description:
      'Taller práctico para estructurar un guion breve, generar recursos visuales y editar una pieza corta para redes sociales.',
    publicationStatus: 'Pre-registro de interés',
    audienceNote: 'Ideal para creadores iniciales y emprendedores',
  },
  {
    id: 'ws-canva-diseno-limpio',
    code: 'NX-WS-04',
    title: 'Diseño Limpio para Redes y Presentaciones en Canva',
    format: 'Taller',
    schoolId: 'design-creative',
    scheduleLabel: 'Fecha por definir — Próxima convocatoria',
    durationLabel: '2 horas prácticas',
    modality: 'Online en vivo',
    description:
      'Aprende a transformar una diapositiva o publicación saturada en una pieza clara, legible y visualmente ordenada en pocos minutos.',
    publicationStatus: 'Pre-registro de interés',
    audienceNote: 'Sin conocimientos previos de diseño',
  },
  {
    id: 'ws-estudio-y-foco',
    code: 'NX-WS-05',
    title: 'Técnicas de Estudio y Enfoque en la Era Digital',
    format: 'Seminario',
    schoolId: 'education-human',
    scheduleLabel: 'Fecha por definir — Próxima convocatoria',
    durationLabel: '2 horas',
    modality: 'Híbrido',
    description:
      'Encuentro práctico sobre atención, memoria activa, hábitos de estudio y uso equilibrado de herramientas digitales e IA para aprender mejor.',
    publicationStatus: 'Pre-registro de interés',
    audienceNote: 'Estudiantes, docentes y aprendices autodidactas',
  },
  {
    id: 'ws-comunicacion-asertiva',
    code: 'NX-WS-06',
    title: 'Conversaciones Claras: Claves de Comunicación Asertiva',
    format: 'Seminario',
    schoolId: 'education-human',
    scheduleLabel: 'Fecha por definir — Próxima convocatoria',
    durationLabel: '2 horas',
    modality: 'Online en vivo',
    description:
      'Espacio participativo con ejemplos cotidianos para expresar ideas con claridad, escuchar con empatía y establecer acuerdos sanos.',
    publicationStatus: 'Convocatoria por definir',
    audienceNote: 'Abierto a todo público',
  },
  {
    id: 'ws-emprender-digital',
    code: 'NX-WS-07',
    title: 'Conferencia Abierta: Emprender y Organizar un Proyecto Digital',
    format: 'Conferencia',
    schoolId: 'business-innovation',
    scheduleLabel: 'Fecha por definir — Próxima convocatoria',
    durationLabel: '2 horas',
    modality: 'Streaming interactivo',
    description:
      'Panorama claro sobre cómo validar una idea digital, construir marca personal y aprovechar herramientas accesibles sin sobredimensionar costos.',
    publicationStatus: 'Pre-registro de interés',
    audienceNote: 'Emprendedores e independientes',
  },
  {
    id: 'ws-nexus-open-day',
    code: 'AU-WS-08',
    title: 'AULEVORA Open Session: Conoce las Cinco Áreas y los 13 Programas Oficiales',
    format: 'Evento online',
    schoolId: 'business-innovation',
    scheduleLabel: 'Fecha por definir — Próxima convocatoria',
    durationLabel: '90 minutos',
    modality: 'Streaming interactivo',
    description:
      'Presentación abierta del ecosistema AULEVORA — Academia Digital, recorrido por los 13 programas oficiales 100 % asíncronos ($250 MXN), muestra de AULEVORA Free Lab y espacio de preguntas.',
    publicationStatus: 'Pre-registro de interés',
    audienceNote: 'Evento abierto de orientación académica',
  },
];

export const MODALITIES: ModalityInfo[] = [
  {
    id: 'live',
    name: 'En vivo síncrono',
    cadence: 'Sesiones semanales en directo · grupos guiados',
    description:
      'Acompañamiento en tiempo real con demostraciones paso a paso, práctica asistida y resolución inmediata de dudas.',
    idealFor: 'Quienes valoran ritmo compartido, diálogo directo y práctica acompañada.',
    features: ['Clases prácticas en vivo', 'Resolución de dudas en directo', 'Grabaciones disponibles'],
  },
  {
    id: 'hybrid',
    name: 'Híbrido interactivo',
    cadence: 'Lecciones claras + encuentros prácticos semanales',
    description:
      'Combina guías breves y claras a tu ritmo con sesiones prácticas en vivo para aplicar lo aprendido en ejercicios concretos.',
    idealFor: 'Personas que estudian o trabajan y buscan flexibilidad sin perder acompañamiento.',
    features: ['Material paso a paso', 'Sesiones prácticas en vivo', 'Actividades aplicadas'],
  },
  {
    id: 'guided',
    name: 'A tu ritmo guiado',
    cadence: 'Avance flexible · ejercicios verificables',
    description:
      'Rutas ordenadas módulo por módulo con ejercicios guiados y listas de verificación para avanzar según tu disponibilidad.',
    idealFor: 'Quienes prefieren aprender desde cero en sus propios horarios.',
    features: ['Acceso flexible al temario', 'Ejercicios prácticos guiados', 'Progreso por módulos'],
  },
  {
    id: 'intensive',
    name: 'Laboratorio intensivo',
    cadence: 'Enfoque 100% práctico · creación de proyecto',
    description:
      'Formato orientado a construir resultados tangibles semana a semana con herramientas accesibles y ejercicios aplicados.',
    idealFor: 'Quienes quieren aprender directamente construyendo piezas o flujos reales.',
    features: ['Retos prácticos guiados', 'Ejemplos claros paso a paso', 'Evaluación final con constancia'],
  },
];

export const METHODOLOGY_STAGES: MethodologyStage[] = [
  {
    step: '01',
    title: 'Claridad desde cero',
    summary:
      'Explicamos cada tema en lenguaje cotidiano, sin dar por sabidos conceptos previos ni saturar con jerga innecesaria.',
    deliverable: 'Guía base comprensible',
  },
  {
    step: '02',
    title: 'Síntesis académica descargable',
    summary:
      'Cada módulo incluye una presentación académica resumida en PDF para repasar definiciones, esquemas, ejemplos y fuentes verificadas.',
    deliverable: 'Presentación PDF por módulo',
  },
  {
    step: '03',
    title: 'Aplicación a tu vida o proyecto',
    summary:
      'Llevas lo aprendido a un caso concreto de estudio, trabajo, creación de contenido o emprendimiento personal.',
    deliverable: 'Pieza o flujo aplicado',
  },
  {
    step: '04',
    title: 'Progresión continua',
    summary:
      'Consolidas bases sólidas en los programas oficiales de AULEVORA para luego avanzar hacia rutas más profundas cuando lo decidas.',
    deliverable: 'Portafolio inicial y siguiente ruta',
  },
];

export const INSTITUTIONAL_FAQ = [
  {
    question: '¿Necesito conocimientos previos para empezar en AULEVORA — Academia Digital?',
    answer:
      'No. Nuestros 13 programas oficiales están diseñados específicamente para público general sin experiencia previa, en modalidad 100 % asíncrona, priorizando explicaciones claras y práctica paso a paso.',
  },
  {
    question: '¿Cuál es el precio de los programas y cómo se realiza la compra?',
    answer:
      'Cada uno de los 13 programas oficiales tiene un precio individual único de $250 MXN y se cursa 100 % a tu propio ritmo. Puedes adquirir tu programa mediante enlace de pago autorizado o coordinar atención directa por WhatsApp al +52 220 469 8077; una vez confirmado tu pago, el programa queda habilitado en tu AULEVORA CAMPUS.',
  },
  {
    question: '¿Los programas cuentan con RVOE o acreditación universitaria oficial?',
    answer:
      'No. Los programas de AULEVORA — Academia Digital corresponden a formación continua práctica en habilidades digitales y tecnológicas, y no cuentan con RVOE ni reconocimiento oficial externo.',
  },
  {
    question: '¿Cómo funciona el guardado de progreso al estudiar?',
    answer:
      'Al iniciar sesión con tu cuenta de Google, tu avance en módulos, lecciones consultadas, Flashcards de Repaso Activo y resultado de evaluación final se sincroniza automáticamente en Cloud Firestore para que puedas continuar desde cualquier dispositivo.',
  },
];

export function getSchoolById(schoolId: School['id']): School {
  return SCHOOLS.find((s) => s.id === schoolId) ?? SCHOOLS[0];
}

export function getCourseById(courseId: string): Course | undefined {
  return ALL_COURSES.find((c) => c.id === courseId);
}
