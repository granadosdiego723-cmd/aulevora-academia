import type { ModuleLabConfig } from './types';

export const MARKETING_AND_BUSINESS_LABS: ModuleLabConfig[] = [
  // =========================================================================
  // AU-BI-103 — Marketing Digital para Principiantes (6 módulos)
  // =========================================================================
  {
    id: 'AU-BI-103::01_MODULO_1',
    courseCode: 'NX-BI-103',
    officialAuCode: 'AU-BI-103',
    moduleDocKey: '01_MODULO_1',
    moduleNumber: 1,
    moduleTitle: 'Fundamentos del Marketing y Transición al Entorno Digital',
    pedagogicalType: 'Práctica guiada',
    moduleFocus:
      'Entiende el marketing como creación e intercambio real de valor (4P + medios propios/ganados/pagados) y ordena las fases del recorrido del cliente digital.',
    visualSchema: {
      archetype: 'funnel_pyramid',
      title: 'Recorrido del cliente digital (Buyer’s Journey)',
      subtitle: 'Toca cada etapa para ver qué necesita el cliente antes de comprar',
      caption: 'Pedir la compra a quien apenas te descubre suele fallar: primero se genera claridad y confianza.',
      nodes: [
        {
          id: 'bi3-1-n1',
          tag: 'Etapa 1',
          title: 'Descubrimiento',
          shortDesc: 'Identifica necesidad',
          detail: 'La persona nota un problema y encuentra tu guía, video útil o búsqueda local en Google.',
        },
        {
          id: 'bi3-1-n2',
          tag: 'Etapa 2',
          title: 'Consideración',
          shortDesc: 'Compara opciones',
          detail: 'Evalúa tu propuesta de valor, casos reales, claridad de precios y seriedad de tus canales.',
          highlight: true,
        },
        {
          id: 'bi3-1-n3',
          tag: 'Etapa 3',
          title: 'Decisión',
          shortDesc: 'Acción de compra',
          detail: 'Necesita proceso de pago o contacto sin fricción, garantías claras y respuesta oportuna.',
        },
        {
          id: 'bi3-1-n4',
          tag: 'Etapa 4',
          title: 'Fidelización',
          shortDesc: 'Recompra y recomendación',
          detail: 'Cumplir lo prometido y dar buen seguimiento convierte clientes en recomendadores orgánicos.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'Conversar con un vecino nuevo antes de pedirle un favor grande',
      concept: 'Recorrido progresivo de confianza en marketing',
      everydayImage:
        'Primero te presentas, aportas algo útil y cumples tu palabra; solo entonces nace confianza genuina para colaborar.',
      explanation:
        'El marketing digital sano no acosa con anuncios insistentes a desconocidos: acompaña cada etapa con el mensaje adecuado.',
      limitNote:
        'Límite de la analogía: en digital el recorrido no siempre es lineal; una persona puede entrar por recomendación directa a la etapa de decisión.',
    },
    guidedCase: {
      title: 'Taller local de reparación de bicicletas',
      scenario: 'Quiere atraer clientes constantes de su colonia durante todo el año.',
      wrongLabel: 'Publicar únicamente «¡Ven a comprar ya!» en una sola red',
      wrongExample: 'Subir solo fotos de precios sin dirección, horarios ni consejos útiles, dependiendo 100 % de una cuenta de red social.',
      wrongWhy:
        'No resuelve dudas previas, no aparece en búsquedas locales y pierde todo si la red limita el alcance.',
      rightLabel: 'Combinar medios propios y recorrido completo',
      rightExample:
        'Ficha de negocio en Google (descubrimiento), videos cortos de mantenimiento básico (consideración), WhatsApp con lista de servicios clara (decisión) y recordatorio semestral de afinación (fidelización).',
      rightWhy:
        'Construye presencia útil, diversificada y sostenible.',
    },
    activity: {
      kind: 'sequence',
      activityId: 'lab-au-bi-103-m1',
      title: 'Ordena el recorrido del cliente digital desde el primer contacto',
      instruction:
        'Acomoda las 4 acciones de un negocio digital según la etapa lógica del buyer’s journey.',
      steps: [
        { id: 'bi3-1-s1', text: 'Descubrimiento: publicar una guía breve que responde una duda frecuente del cliente.' },
        { id: 'bi3-1-s2', text: 'Consideración: mostrar casos reales, comparativa clara y cómo funciona tu servicio.' },
        { id: 'bi3-1-s3', text: 'Decisión: ofrecer precio transparente, condiciones claras y enlace sencillo de compra o WhatsApp.' },
        { id: 'bi3-1-s4', text: 'Fidelización: dar seguimiento posventa y compartir consejos útiles para que recomiende tu marca.' },
      ],
      successExplanation:
        'Correcto: cada etapa reduce una duda distinta hasta que comprar y volver a elegirte resultan naturales.',
      retryHint:
        'Piensa en el orden real de una persona desconocida: primero descubre que existes, luego compara, decide y al final regresa.',
    },
    visualSummary: [
      'Marketing no es engañar para vender: es conectar soluciones reales con personas que las necesitan.',
      'Combina medios propios (web, lista de correo), ganados (recomendaciones) y pagados (anuncios).',
      'Cada fase del recorrido del cliente requiere un mensaje y llamado a la acción distinto.',
    ],
    miniGlossary: [
      {
        term: 'Mezcla de marketing (4P)',
        definition: 'Producto, Precio, Plaza (distribución) y Promoción como base coherente de toda oferta.',
      },
      {
        term: 'Medio propio',
        definition: 'Canal bajo control directo de tu negocio (sitio web, catálogo propio, lista de suscriptores).',
      },
      {
        term: 'Buyer’s Journey',
        definition: 'Proceso de etapas que recorre una persona desde detectar una necesidad hasta comprar y recomendar.',
      },
    ],
    reflectionChallenge: {
      title: 'Mapea tus últimos 3 pasos como comprador digital',
      prompt:
        'Recuerda la última compra o suscripción que hiciste por internet y anota qué te hizo descubrirla, qué revisaste antes de confiar y qué te animó a pagar.',
      checklist: [
        'Identifiqué el canal exacto de descubrimiento.',
        'Reconocí qué prueba de confianza redujo mis dudas.',
        'Detecté si la experiencia posventa me haría recomendarla.',
      ],
    },
  },

  {
    id: 'AU-BI-103::02_MODULO_2',
    courseCode: 'NX-BI-103',
    officialAuCode: 'AU-BI-103',
    moduleDocKey: '02_MODULO_2',
    moduleNumber: 2,
    moduleTitle: 'Público Objetivo, Propuesta de Valor e Identidad Digital',
    pedagogicalType: 'Taller de construcción',
    moduleFocus:
      'Segmenta un buyer persona realista con necesidades verificables y redacta una propuesta de valor concreta que te diferencie sin exageraciones.',
    visualSchema: {
      archetype: 'canvas_grid',
      title: 'Anatomía de un Buyer Persona + Propuesta de Valor honesta',
      subtitle: 'Toca cada bloque para ver qué datos sí importan al segmentar',
      caption: '«Venderle a todo el mundo» equivale a hablarle con un mensaje genérico que no convence a nadie.',
      nodes: [
        {
          id: 'bi3-2-n1',
          tag: 'Segmento',
          title: 'Quién es y qué contexto vive',
          shortDesc: 'Más allá de edad/ciudad',
          detail: 'Importan sus hábitos, restricciones de tiempo/presupuesto y canales reales que consulta.',
        },
        {
          id: 'bi3-2-n2',
          tag: 'Dolor real',
          title: 'Problema u objetivo concreto',
          shortDesc: 'Por qué busca ayuda',
          detail: 'Identifica qué frustración concreta quiere resolver o qué meta quiere lograr esta semana.',
          highlight: true,
        },
        {
          id: 'bi3-2-n3',
          tag: 'Propuesta de valor',
          title: 'Qué ofreces + diferencial real',
          shortDesc: 'Claro y comprobable',
          detail: 'Explica en 1 frase qué entregas, para quién, cómo lo haces distinto y qué evidencia lo respalda.',
          highlight: true,
        },
        {
          id: 'bi3-2-n4',
          tag: 'Puntos de contacto',
          title: 'Coherencia en bio y web',
          shortDesc: 'Misma promesa en todo canal',
          detail: 'Biografía, catálogo, WhatsApp y atención deben comunicar exactamente la misma oferta clara.',
        },
      ],
    },
    analogy: {
      title: 'Una receta médica personalizada vs. un folleto genérico que promete curar «todo»',
      concept: 'Segmentación y propuesta de valor específica',
      everydayImage:
        'Confías en quien entiende exactamente tu síntoma y explica un tratamiento concreto, no en quien grita promesas milagrosas para cualquier mal.',
      explanation:
        'Definir un público concreto permite hablar su idioma, mostrar beneficios tangibles y evitar competir solo bajando precios.',
      limitNote:
        'Límite de la analogía: un buyer persona inicial es una hipótesis que debe ajustarse con preguntas y datos reales de tus primeros clientes.',
    },
    guidedCase: {
      title: 'Definir la propuesta de valor de una librería independiente con envíos locales',
      scenario: 'Quiere diferenciarse de grandes tiendas masivas en su ciudad.',
      wrongLabel: 'Público «todos» y frase vacía',
      wrongExample: '«Los mejores libros del mundo para todas las edades al mejor precio. ¡Compra hoy!»',
      wrongWhy:
        'Es idéntico a mil tiendas más y hace una promesa de precio que no puede sostener frente a gigantes.',
      rightLabel: 'Propuesta específica y verificable',
      rightExample:
        '«Recomendaciones curadas de narrativa latinoamericana para lectores ocupados, con entrega en bicicleta el mismo día en zona centro.»',
      rightWhy:
        'Aclara quién es el cliente, qué obtiene y cuál es el diferencial real que sí puede cumplir.',
    },
    activity: {
      kind: 'builder',
      activityId: 'lab-au-bi-103-m2',
      title: 'Constructor de Buyer Persona y Propuesta de Valor verificable',
      instruction:
        'Combina los 3 bloques clave para diseñar una propuesta clara para un servicio de asesoría de currículum y portafolio.',
      outputLabel: 'Declaración de propuesta de valor',
      slots: [
        {
          id: 'bi3-2-slot-aud',
          label: '1. Público objetivo concreto',
          options: [
            {
              id: 'bi3-2-a-weak',
              label: '«Cualquier persona con internet en todo el mundo»',
              snippet: 'Para todas las personas que alguna vez busquen empleo.',
              quality: 'weak',
              feedback: 'Demasiado amplio: no permite elegir tono, ejemplos ni canales de difusión efectivos.',
            },
            {
              id: 'bi3-2-a-strong',
              label: 'Segmento con necesidad concreta',
              snippet: 'Para recién egresados y técnicos jóvenes que postulan a su primer empleo formal en México.',
              quality: 'strong',
              feedback: 'Excelente: define etapa vital, contexto geográfico y reto específico.',
            },
          ],
        },
        {
          id: 'bi3-2-slot-val',
          label: '2. Solución y diferencial comprobable',
          options: [
            {
              id: 'bi3-2-v-weak',
              label: 'Promesa exagerada imposible de garantizar',
              snippet: 'Te garantizamos 100 % conseguir trabajo de sueldo alto en 48 horas.',
              quality: 'weak',
              feedback: 'Engañoso e irresponsable: daña la reputación y puede violar normas de publicidad veraz.',
            },
            {
              id: 'bi3-2-v-strong',
              label: 'Entregable tangible y honesto',
              snippet:
                'Revisión 1 a 1 de CV y portafolio en 48 h con plantilla legible por filtros ATS y guía práctica de entrevista.',
              quality: 'strong',
              feedback: 'Excelente: claro, cumplible y fácil de entender para el cliente.',
            },
          ],
        },
        {
          id: 'bi3-2-slot-cta',
          label: '3. Siguiente paso sin fricción',
          options: [
            {
              id: 'bi3-2-c-weak',
              label: 'Sin llamado a la acción ni precio visible',
              snippet: '«Síguenos para más información algún día.»',
              quality: 'weak',
              feedback: 'El interesado no sabe cuánto cuesta ni cómo contratar.',
            },
            {
              id: 'bi3-2-c-strong',
              label: 'Precio claro y canal directo',
              snippet: 'Paquete inicial transparente con ejemplos de antes/después y agenda directa por WhatsApp.',
              quality: 'strong',
              feedback: 'Excelente: elimina incertidumbre y facilita iniciar la conversación de compra.',
            },
          ],
        },
      ],
      strongSynthesisNote:
        'Tu propuesta enfoca a una audiencia real, promete un entregable verificable y elimina fricciones en el contacto.',
      rubricCriteria: [
        'Describe a un segmento específico con un problema concreto.',
        'Evita promesas milagrosas o superlativos incomprobables.',
        'Deja claro el entregable y cómo dar el siguiente paso.',
      ],
    },
    visualSummary: [
      'Un buyer persona útil se basa en necesidades y hábitos reales, no solo en edad y género.',
      'La mejor propuesta de valor se entiende en 10 segundos y se puede cumplir con evidencia.',
      'Alinea tu promesa en biografía, catálogo y mensajes de atención.',
    ],
    miniGlossary: [
      {
        term: 'Buyer Persona',
        definition: 'Representación semificticia de tu cliente ideal construida con datos, objetivos y objeciones reales.',
      },
      {
        term: 'Propuesta de valor',
        definition: 'Razón concreta y verificable por la cual un cliente elige tu solución frente a otras alternativas.',
      },
      {
        term: 'Identidad digital',
        definition: 'Conjunto coherente de voz, diseño y experiencia que proyecta tu marca en todos sus puntos de contacto.',
      },
    ],
    reflectionChallenge: {
      title: 'Reescribe una biografía en 150 caracteres',
      prompt:
        'Redacta una bio de 3 líneas para tu proyecto o perfil profesional: Línea 1 (qué resuelves y para quién), Línea 2 (diferencial/evidencia), Línea 3 (acción clara).',
      checklist: [
        'Cabe en ~150 caracteres sin relleno vacío.',
        'Cualquier visitante entiende qué ofreces al leerla una vez.',
        'Incluye un único llamado a la acción claro.',
      ],
    },
  },

  {
    id: 'AU-BI-103::03_MODULO_3',
    courseCode: 'NX-BI-103',
    officialAuCode: 'AU-BI-103',
    moduleDocKey: '03_MODULO_3',
    moduleNumber: 3,
    moduleTitle: 'Estrategia de Contenidos y Gestión de Redes Sociales',
    pedagogicalType: 'Actividad formativa',
    moduleFocus:
      'Organiza un calendario editorial equilibrado por pilares de contenido (educar, generar confianza, conversar y convertir) adaptado a canales sostenibles.',
    visualSchema: {
      archetype: 'canvas_grid',
      title: 'Equilibrio de 4 pilares en un calendario editorial sano',
      subtitle: 'Explora cada pilar para no saturar tus redes solo con anuncios de venta',
      caption: 'Mejor publicar 2 piezas muy útiles por semana en 1–2 canales que abandonar 6 redes al mes.',
      nodes: [
        {
          id: 'bi3-3-n1',
          tag: 'Pilar 1 · Educativo',
          title: 'Enseña y resuelve dudas',
          shortDesc: 'Atrae y se guarda',
          detail: 'Guías paso a paso, listas de errores comunes y tutoriales breves vinculados con tu tema.',
          highlight: true,
        },
        {
          id: 'bi3-3-n2',
          tag: 'Pilar 2 · Confianza',
          title: 'Proceso y evidencia real',
          shortDesc: 'Detrás de cámaras',
          detail: 'Muestra cómo trabajas, estándares de calidad y testimonios reales con permiso.',
        },
        {
          id: 'bi3-3-n3',
          tag: 'Pilar 3 · Comunidad',
          title: 'Conversación honesta',
          shortDesc: 'Escucha activa',
          detail: 'Encuestas útiles, preguntas abiertas y respuestas rápidas que revelan qué necesita tu audiencia.',
        },
        {
          id: 'bi3-3-n4',
          tag: 'Pilar 4 · Conversión',
          title: 'Oferta clara y directa',
          shortDesc: 'Invitación transparente',
          detail: 'Explica qué incluye tu producto/servicio, precio, modalidad y cómo adquirirlo sin rodeos.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'Una revista especializada con artículos útiles y algunos anuncios vs. un folleto que solo grita «¡OFERTA!»',
      concept: 'Marketing de contenidos y pilares editoriales',
      everydayImage:
        'Las personas conservan y comparten una revista que les enseña algo práctico; tiran a la basura un volante repetitivo sin valor.',
      explanation:
        'Alternar pilares de educación, proceso y oferta hace que la audiencia quiera seguirte y llegue con confianza cuando presentas tu producto.',
      limitNote:
        'Límite de la analogía: el contenido gratuito debe conectar naturalmente con lo que vendes; entretener por entretener atrae seguidores que nunca serán clientes.',
    },
    guidedCase: {
      title: 'Calendario semanal para un nutriólogo o entrenador independiente',
      scenario: 'Dispone de 3 horas a la semana para crear contenido.',
      wrongLabel: 'Abrir 6 redes y copiar bailes virales sin relación',
      wrongExample: 'Subir tendencias aleatorias que nada tienen que ver con salud y olvidar explicar qué servicios ofrece.',
      wrongWhy:
        'Atrae vistas pasajeras de audiencia irrelevante y agota al creador en dos semanas.',
      rightLabel: 'Enfocarse en 2 canales con 3 publicaciones estructuradas',
      rightExample:
        'Lunes: carrusel educativo (3 errores al desayunar); Miércoles: detrás de cámaras de cómo se arma un plan; Viernes: invitación clara a valoración inicial.',
      rightWhy:
        'Es sostenible en 3 horas semanales y convierte seguidores interesados en consultas reales.',
    },
    activity: {
      kind: 'classify',
      activityId: 'lab-au-bi-103-m3',
      title: 'Clasifica cada publicación en su pilar editorial correcto',
      instruction:
        'Asigna cada idea de contenido de una academia digital al pilar que mejor describe su objetivo.',
      categories: ['Educativo (Valor)', 'Confianza / Proceso', 'Conversión (Oferta)'],
      items: [
        {
          id: 'bi3-3-c1',
          statement: 'Carrusel: «4 reglas rápidas para elegir tipografías legibles en presentaciones».',
          correctCategory: 'Educativo (Valor)',
          explanation: 'Aporta conocimiento aplicable de inmediato que la audiencia guarda y comparte.',
        },
        {
          id: 'bi3-3-c2',
          statement: 'Video breve mostrando por dentro cómo se navegan los módulos, ejercicios y avance del curso.',
          correctCategory: 'Confianza / Proceso',
          explanation: 'Reduce incertidumbre mostrando evidencia transparente de cómo funciona realmente la experiencia.',
        },
        {
          id: 'bi3-3-c3',
          statement: 'Publicación con temario del curso de Marketing, precio de $250 MXN, modalidad asíncrona y enlace de inscripción.',
          correctCategory: 'Conversión (Oferta)',
          explanation: 'Presenta condiciones claras y guía directamente al paso de compra.',
        },
        {
          id: 'bi3-3-c4',
          statement: 'Mini-guía descargable gratuita con 5 preguntas para validar una idea antes de invertir dinero.',
          correctCategory: 'Educativo (Valor)',
          explanation: 'Resuelve un problema temprano del cliente y posiciona autoridad útil.',
        },
      ],
    },
    visualSummary: [
      'Elige 1 o 2 canales donde realmente esté tu audiencia en vez de dispersarte en todos.',
      'Equilibra contenido educativo, pruebas reales de proceso, comunidad y ofertas claras.',
      'La constancia sostenible supera a publicar diario una semana y desaparecer un mes.',
    ],
    miniGlossary: [
      {
        term: 'Pilar de contenido',
        definition: 'Categoría temática recurrente alineada con los intereses del cliente y los objetivos del negocio.',
      },
      {
        term: 'Calendario editorial',
        definition: 'Plan sencillo con fecha, canal, pilar, formato y llamado a la acción de cada publicación.',
      },
      {
        term: 'Reutilización inteligente',
        definition: 'Adaptar una misma idea útil a distintos formatos (ej. guía escrita → carrusel → video corto).',
      },
    ],
    reflectionChallenge: {
      title: 'Diseña 1 semana realista de 3 publicaciones',
      prompt:
        'Anota en una mini tabla 3 publicaciones para la próxima semana (1 educativa, 1 de proceso/confianza y 1 de oferta) indicando formato y llamado a la acción.',
      checklist: [
        'Elegí máximo 2 canales manejables para mi tiempo actual.',
        'Cada publicación responde a una duda real de mi público.',
        'Incluí una acción concreta en la pieza de oferta.',
      ],
    },
  },

  {
    id: 'AU-BI-103::04_MODULO_4',
    courseCode: 'NX-BI-103',
    officialAuCode: 'AU-BI-103',
    moduleDocKey: '04_MODULO_4',
    moduleNumber: 4,
    moduleTitle: 'Fundamentos de SEO e Introducción al Email Marketing',
    pedagogicalType: 'Laboratorio de análisis',
    moduleFocus:
      'Construye visibilidad orgánica duradera en buscadores (SEO útil y local) y comunicación por correo electrónico basada en permiso expreso.',
    visualSchema: {
      archetype: 'comparison_matrix',
      title: 'Dos activos propios de largo plazo: SEO + Email con permiso',
      subtitle: 'Inspecciona qué sostiene el tráfico orgánico sin pagar por cada clic',
      caption: 'Las redes sociales son terreno rentado; tu sitio optimizado y tu lista de correo consentida son activos propios.',
      nodes: [
        {
          id: 'bi3-4-n1',
          tag: 'SEO · Intención',
          title: 'Responder búsquedas reales',
          shortDesc: 'Contenido útil primero',
          detail: 'Escribe títulos claros (H1/Title) y respuestas directas a cómo buscan tus clientes, no listas forzadas de palabras.',
          highlight: true,
        },
        {
          id: 'bi3-4-n2',
          tag: 'SEO Local',
          title: 'Presencia en tu ciudad',
          shortDesc: 'Nombre, dirección y horarios',
          detail: 'Mantén datos coherentes, categoría exacta, fotos reales y respuestas cordiales a reseñas.',
        },
        {
          id: 'bi3-4-n3',
          tag: 'Email · Permiso',
          title: 'Suscripción voluntaria (Opt-in)',
          shortDesc: 'Nunca comprar listas',
          detail: 'Envía únicamente a personas que aceptaron recibir tus correos e incluye siempre enlace visible de baja.',
          highlight: true,
        },
        {
          id: 'bi3-4-n4',
          tag: 'Email · Estructura',
          title: 'Asunto honesto + 1 objetivo',
          shortDesc: 'Claridad y respeto',
          detail: 'Asunto directo sin clickbait, texto escaneable, valor útil y un solo llamado a la acción principal.',
        },
      ],
    },
    analogy: {
      title: 'Tener un letrero claro en la avenida principal y una agenda de clientes que pidieron aviso vs. tirar volantes bajo puertas ajenas',
      concept: 'SEO orgánico y Email Marketing con permiso',
      everydayImage:
        'Quien busca tu servicio te encuentra por el letrero claro (SEO); quien te dio su correo espera noticias útiles (Email con permiso).',
      explanation:
        'Forzar palabras clave sin sentido o mandar spam a desconocidos destruye tanto el posicionamiento como la reputación de tu dominio.',
      limitNote:
        'Límite de la analogía: el SEO toma semanas o meses de trabajo constante para consolidarse; no da resultados instantáneos al día siguiente.',
    },
    guidedCase: {
      title: 'Mejorar visibilidad y boletín de una tienda de plantas de interior',
      scenario: 'Quiere aparecer cuando alguien busca «plantas fáciles con poca luz» y mantener contacto mensual.',
      wrongLabel: 'Relleno artificial de palabras y correos no solicitados',
      wrongExample: 'Repetir «plantas baratas plantas México plantas» 40 veces en la página y enviar spam a correos extraídos de directorios públicos.',
      wrongWhy:
        'Google penaliza la manipulación y los proveedores de correo marcan el dominio como spam.',
      rightLabel: 'Guía clara optimizada + boletín mensual con opt-in',
      rightExample:
        'Artículo bien estructurado con H1/H2 respondiendo cuidados reales + caja voluntaria «Recibe 1 guía mensual de cuidados (baja en 1 clic)».',
      rightWhy:
        'Atrae búsquedas con intención real y construye una audiencia leal y legalmente cuidada.',
    },
    activity: {
      kind: 'spot_error',
      activityId: 'lab-au-bi-103-m4',
      title: 'Auditoría de SEO y Email Marketing: Detecta la práctica dañina',
      instruction:
        'Revisa el plan de lanzamiento de un comercio electrónico y señala la acción que dañará su entregabilidad y cumplimiento.',
      artifactTitle: 'Plan de tráfico orgánico y correo electrónico',
      artifactExcerpt:
        '«1) Redactar títulos claros y descriptivos en cada página de producto con fotos ligeras que carguen rápido en móvil. 2) Descargar 3,500 correos de perfiles públicos en internet sin autorización para enviarles promociones diarias ocultando el enlace para darse de baja. 3) Crear una sección de preguntas frecuentes respondiendo dudas reales de envío y talla.»',
      options: [
        {
          id: 'bi3-4-e1',
          label: 'Escribir títulos descriptivos y optimizar el peso de las fotos para carga rápida en móvil.',
          isError: false,
          explanation: 'Mejora la experiencia de usuario y ayuda al posicionamiento orgánico (SEO).',
        },
        {
          id: 'bi3-4-e2',
          label: 'Enviar promociones diarias a 3,500 correos recolectados sin consentimiento y ocultar la baja.',
          isError: true,
          explanation:
            '¡Exacto! Constituye spam, incumple principios de protección de datos, provoca reportes masivos y arruina la reputación del dominio remitente.',
        },
        {
          id: 'bi3-4-e3',
          label: 'Publicar preguntas frecuentes respondiendo dudas reales de envío y tallas.',
          isError: false,
          explanation: 'Responde búsquedas reales de clientes y reduce fricción antes de comprar.',
        },
      ],
    },
    visualSummary: [
      'El SEO moderno premia claridad estructural, carga rápida en móvil y utilidad genuina.',
      'El email marketing funciona solo con consentimiento previo (opt-in) y opción clara de baja.',
      'Un correo efectivo tiene asunto honesto, mensaje breve y un único objetivo claro.',
    ],
    miniGlossary: [
      {
        term: 'Intención de búsqueda',
        definition: 'Objetivo real detrás de lo que una persona escribe en Google (aprender, comparar o comprar).',
      },
      {
        term: 'Opt-in (Consentimiento expreso)',
        definition: 'Autorización voluntaria y verificable de una persona para recibir tus comunicaciones.',
      },
      {
        term: 'Entregabilidad',
        definition: 'Capacidad de tus correos de llegar a la bandeja principal sin ser filtrados como spam.',
      },
    ],
    reflectionChallenge: {
      title: 'Redacta un título SEO y un asunto de correo honesto',
      prompt:
        'Para un artículo o producto de tu proyecto, escribe: (1) un título SEO claro de ~55 caracteres y (2) un asunto de boletín de ~45 caracteres sin falsas urgencias.',
      checklist: [
        'El título incluye cómo busca realmente el cliente el tema.',
        'El asunto refleja exactamente el contenido del correo.',
        'Preví un enlace visible para darse de baja en el pie del correo.',
      ],
    },
  },

  {
    id: 'AU-BI-103::05_MODULO_5',
    courseCode: 'NX-BI-103',
    officialAuCode: 'AU-BI-103',
    moduleDocKey: '05_MODULO_5',
    moduleNumber: 5,
    moduleTitle: 'Publicidad Digital: Conceptos Básicos y Ecosistema de Pauta',
    pedagogicalType: 'Simulación aplicada',
    moduleFocus:
      'Entiende la lógica de subasta publicitaria (SEM y redes sociales), elige objetivos reales y diseña presupuestos piloto controlados con publicidad veraz.',
    visualSchema: {
      archetype: 'explorable_flow',
      title: 'Estructura limpia de una campaña piloto pagada',
      subtitle: 'Toca cada paso para no quemar presupuesto en anuncios improvisados',
      caption: 'La pauta pagada amplifica lo que ya funciona: si tu oferta o página son confusas, solo perderás dinero más rápido.',
      nodes: [
        {
          id: 'bi3-5-n1',
          tag: '1. Objetivo',
          title: 'Una meta medible',
          shortDesc: 'Clics, mensajes o leads',
          detail: 'Elige el objetivo de campaña alineado al negocio, no «me gusta» si lo que buscas son cotizaciones.',
          highlight: true,
        },
        {
          id: 'bi3-5-n2',
          tag: '2. Segmentación',
          title: 'Geografía e intención',
          shortDesc: 'Alcance pertinente',
          detail: 'En buscadores (SEM) capturas intención activa; en redes segmentas por zona, intereses o audiencias similares.',
        },
        {
          id: 'bi3-5-n3',
          tag: '3. Creativo + Destino',
          title: 'Coherencia de promesa',
          shortDesc: 'Anuncio = página destino',
          detail: 'Lo que promete el anuncio debe aparecer inmediatamente al abrir la página o conversación de destino.',
        },
        {
          id: 'bi3-5-n4',
          tag: '4. Presupuesto piloto',
          title: 'Probar en pequeño y medir',
          shortDesc: 'Tope diario + prueba A/B',
          detail: 'Define un tope pequeño de prueba, compara 2 versiones de mensaje y escala solo lo que rinde.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'Probar primero con 200 volantes en dos calles distintas antes de imprimir 20,000',
      concept: 'Presupuesto piloto y prueba comparativa (A/B)',
      everydayImage:
        'Si pruebas dos textos distintos en escala pequeña, descubres cuál genera llamadas reales antes de comprometer todo tu presupuesto.',
      explanation:
        'Las plataformas de anuncios permiten controlar gasto diario y medir qué mensaje convierte mejor con datos concretos.',
      limitNote:
        'Límite de la analogía: los algoritmos publicitarios necesitan unos días mínimos de aprendizaje y suficientes impresiones para arrojar comparaciones confiables.',
    },
    guidedCase: {
      title: 'Primera campaña pagada de un taller local de repostería',
      scenario: 'Cuenta con $1,000 MXN para promocionar pasteles personalizados en su municipio.',
      wrongLabel: 'Pulsar «Promocionar publicación» a todo el país',
      wrongExample: 'Invertir los $1,000 MXN en 2 días con objetivo de «likes» para todo México cuando solo entrega en su ciudad.',
      wrongWhy:
        'Paga por vistas de personas a 800 km que jamás podrán comprar un pastel local.',
      rightLabel: 'Campaña piloto local orientada a conversaciones',
      rightExample:
        'Delimitar radio de 10 km en su municipio, probar 2 creativos claros con precio base y horario durante 7 días con tope diario y botón directo a WhatsApp.',
      rightWhy:
        'Cada peso se invierte únicamente en clientes geográficamente atendibles y mide consultas reales.',
    },
    activity: {
      kind: 'decision_sim',
      activityId: 'lab-au-bi-103-m5',
      title: 'Simulador de presupuesto piloto: ¿Cómo lanzar tu primera pauta?',
      purpose: 'Tomar una decisión responsable de segmentación, objetivo y control de gasto.',
      scenario:
        'Un estudio de fotografía local tiene $1,500 MXN para anunciar sesiones familiares este mes. Nunca ha pautado antes y todavía no sabe qué mensaje resuena mejor. ¿Qué estrategia eliges?',
      choices: [
        {
          id: 'bi3-5-c1',
          label: 'Gastar los $1,500 MXN en un solo fin de semana con un anuncio genérico para todo el país buscando el mayor número de «me gusta».',
          isOptimal: false,
          consequence: 'Muchas reacciones de personas fuera de la ciudad y cero reservas confirmadas.',
          feedback:
            'Mezcla tres fallos: sin filtro geográfico local, objetivo de vanidad y cero margen para aprender y corregir.',
        },
        {
          id: 'bi3-5-c2',
          label: 'Invertir primero $500 MXN en una prueba de 5 días filtrada solo a su ciudad, comparando 2 anuncios claros con enlace a catálogo/WhatsApp, y asignar el resto al ganador.',
          isOptimal: true,
          consequence: 'Aprendizaje controlado con bajo riesgo, consultas locales reales y mejor retorno sobre el presupuesto restante.',
          feedback:
            '¡Excelente decisión! Acota geografía, elige un objetivo útil, ejecuta una prueba piloto medible y reserva presupuesto para escalar con evidencia.',
        },
        {
          id: 'bi3-5-c3',
          label: 'Anunciar «sesión gratis» en el anuncio y cobrarles el paquete completo cuando pregunten por mensaje.',
          isOptimal: false,
          consequence: 'Desconfianza inmediata, quejas públicas y pérdida de credibilidad de marca.',
          feedback:
            'La publicidad engañosa destruye reputación y puede acarrear bloqueos de cuenta y sanciones legales.',
        },
      ],
    },
    visualSummary: [
      'Alinea siempre objetivo de campaña, geografía atendible y página de destino coherente.',
      'Empieza con presupuesto piloto con tope diario y compara dos mensajes claros.',
      'La veracidad publicitaria protege tu marca y la cuenta publicitaria.',
    ],
    miniGlossary: [
      {
        term: 'SEM (Search Engine Marketing)',
        definition: 'Anuncios pagados en buscadores que aparecen ante búsquedas específicas con intención activa.',
      },
      {
        term: 'CPC / CPM',
        definition: 'Costo por cada clic recibido (CPC) o costo por cada mil impresiones mostradas (CPM).',
      },
      {
        term: 'Prueba A/B',
        definition: 'Experimento controlado que compara dos variantes cambiando un elemento clave para medir cuál funciona mejor.',
      },
    ],
    reflectionChallenge: {
      title: 'Diseña tu ficha de campaña piloto en 4 líneas',
      prompt:
        'Para tu negocio o proyecto, define: (1) Objetivo medible, (2) Zona geográfica, (3) Tope de prueba de 5 días y (4) Qué única variable compararías entre Anuncio A y Anuncio B.',
      checklist: [
        'Elegí un objetivo vinculado a negocio (no solo likes).',
        'Definí un límite máximo de gasto controlable.',
        'Aseguré que la promesa del anuncio coincida con la página o mensaje de destino.',
      ],
    },
  },

  {
    id: 'AU-BI-103::06_MODULO_6',
    courseCode: 'NX-BI-103',
    officialAuCode: 'AU-BI-103',
    moduleDocKey: '06_MODULO_6',
    moduleNumber: 6,
    moduleTitle: 'Métricas, Análisis de Resultados y Diseño de Estrategia Básica',
    pedagogicalType: 'Laboratorio de análisis',
    moduleFocus:
      'Interpreta KPIs accionables (CTR, conversión, tasa de apertura, parámetros UTM) para diagnosticar dónde falla el embudo y tomar decisiones basadas en datos.',
    visualSchema: {
      archetype: 'comparison_matrix',
      title: 'Tablero esencial de KPIs accionables vs. diagnóstico',
      subtitle: 'Toca cada métrica para saber qué síntoma revela y qué ajustar',
      caption: 'Un número aislado no dice nada: cada KPI se interpreta junto a su etapa del embudo.',
      nodes: [
        {
          id: 'bi3-6-n1',
          tag: 'CTR (Clics / Impresiones)',
          title: '¿Atrae tu mensaje?',
          shortDesc: 'Salud del anuncio/título',
          detail: 'Si muchas personas ven el anuncio pero casi nadie hace clic, el problema está en el gancho, imagen o segmentación.',
          highlight: true,
        },
        {
          id: 'bi3-6-n2',
          tag: 'Tasa de conversión',
          title: '¿Convence tu página/oferta?',
          shortDesc: 'Acciones / Visitas',
          detail: 'Si llegan muchos clics pero nadie compra o pregunta, revisa claridad de precio, confianza y velocidad de carga.',
          highlight: true,
        },
        {
          id: 'bi3-6-n3',
          tag: 'Parámetros UTM',
          title: '¿Qué canal trajo la visita?',
          shortDesc: 'Atribución limpia',
          detail: 'Etiquetas al final del enlace (?utm_source=...&utm_campaign=...) para medir exactamente qué publicación funcionó.',
        },
        {
          id: 'bi3-6-n4',
          tag: 'Retención / Recompra',
          title: '¿Vuelven los clientes?',
          shortDesc: 'Salud a largo plazo',
          detail: 'Mide si la experiencia cumplió la promesa; retener clientes cuesta menos que conseguir nuevos desde cero.',
        },
      ],
    },
    analogy: {
      title: 'El tablero de un automóvil (velocidad, temperatura, gasolina) vs. adivinar cuándo parar',
      concept: 'KPIs accionables frente a métricas de vanidad',
      everydayImage:
        'Un tablero útil muestra los 4 indicadores que te dicen si debes cargar gasolina o bajar velocidad; no te distrae con 50 luces decorativas.',
      explanation:
        'Elegir 3 o 4 KPIs vinculados a tu meta permite diagnosticar con precisión qué pieza del plan necesita mejora.',
      limitNote:
        'Límite de la analogía: las métricas muestran «qué» ocurrió, pero a menudo necesitas hablar con clientes o leer mensajes para entender el «por qué».',
    },
    guidedCase: {
      title: 'Diagnosticar una campaña con muchos clics pero cero ventas',
      scenario: 'Un anuncio obtuvo CTR alto (4.2 %) y 500 visitas a la web, pero 0 solicitudes enviadas.',
      wrongLabel: 'Cambiar el anuncio y subir el presupuesto',
      wrongExample: 'Asumir que «faltan más clics» y duplicar la inversión publicitaria sin revisar la página de destino.',
      wrongWhy:
        'El anuncio sí estaba atrayendo interés (CTR alto); el cuello de botella estaba después del clic.',
      rightLabel: 'Auditar la página de destino donde ocurre la caída',
      rightExample:
        'Descubrir que en móvil el formulario tardaba 8 segundos en cargar y no mostraba el precio; corregirlo eleva las conversiones con el mismo tráfico.',
      rightWhy:
        'Leer correctamente el par (CTR alto + Conversión 0 %) apunta directo a la causa raíz.',
    },
    activity: {
      kind: 'match_pairs',
      activityId: 'lab-au-bi-103-m6',
      title: 'Conecta cada indicador con la decisión práctica que te permite tomar',
      instruction:
        'Selecciona una métrica o herramienta a la izquierda y emparéjala con el diagnóstico correcto a la derecha.',
      leftHeading: 'KPI / Herramienta analítica',
      rightHeading: 'Decisión práctica basada en evidencia',
      pairs: [
        {
          id: 'bi3-6-p1',
          left: 'CTR muy bajo (muchas impresiones, pocos clics)',
          right: 'Replantear el titular, la imagen o el público objetivo porque el anuncio no despierta interés.',
          explanation: 'El CTR mide la capacidad de atraer clics frente a quienes vieron la pieza.',
        },
        {
          id: 'bi3-6-p2',
          left: 'CTR alto pero tasa de conversión cercana a 0 %',
          right: 'Revisar la página de destino, claridad del precio, confianza y facilidad de compra en móvil.',
          explanation: 'El anuncio cumple su trabajo, pero algo bloquea la decisión al aterrizar.',
        },
        {
          id: 'bi3-6-p3',
          left: 'Parámetros UTM en enlaces',
          right: 'Identificar en Google Analytics qué canal específico (Instagram, boletín o WhatsApp) generó cada visita.',
          explanation: 'Evita atribuir resultados al azar y muestra dónde conviene enfocar esfuerzos.',
        },
        {
          id: 'bi3-6-p4',
          left: 'Tasa de apertura baja en email marketing',
          right: 'Mejorar la claridad del asunto, depurar contactos inactivos y probar otro horario de envío.',
          explanation: 'La apertura depende principalmente del remitente confiable y la pertinencia del asunto.',
        },
      ],
    },
    visualSummary: [
      'Distingue métricas de vanidad (vistas aisladas) de KPIs accionables (CTR, conversión, retención).',
      'Interpreta las métricas por pares para ubicar exactamente en qué paso cae el cliente.',
      'Usa enlaces con parámetros UTM para saber qué canal realmente produce resultados.',
    ],
    miniGlossary: [
      {
        term: 'CTR (Click-Through Rate)',
        definition: 'Porcentaje de personas que hicieron clic respecto al total de impresiones mostradas.',
      },
      {
        term: 'Tasa de conversión',
        definition: 'Porcentaje de visitantes que completan la acción deseada (compra, registro o consulta).',
      },
      {
        term: 'Parámetro UTM',
        definition: 'Etiqueta añadida a una URL para rastrear fuente, medio y campaña en analítica web.',
      },
    ],
    reflectionChallenge: {
      title: 'Define tu tablero de 3 KPIs mensuales',
      prompt:
        'Para tu plan de marketing, selecciona exactamente 3 indicadores (uno de atracción, uno de interés y uno de conversión) y anota qué harías si alguno bajara.',
      checklist: [
        'Elegí máximo 3 KPIs medibles sin herramientas costosas.',
        'Cada indicador tiene una acción correctiva clara asociada.',
        'Evité basar mis decisiones únicamente en «me gusta» o seguidores.',
      ],
    },
  },

  // =========================================================================
  // AU-BI-102 — Emprendimiento Digital desde Cero (5 módulos)
  // =========================================================================
  {
    id: 'AU-BI-102::01_MODULO_1',
    courseCode: 'NX-BI-102',
    officialAuCode: 'AU-BI-102',
    moduleDocKey: '01_MODULO_1',
    moduleNumber: 1,
    moduleTitle: 'Idea, problema real y validación inicial',
    pedagogicalType: 'Simulación aplicada',
    moduleFocus:
      'Evalúa oportunidades de negocio partiendo de dolores verificables del mercado y entrevistas sin sesgo antes de gastar ahorros.',
    visualSchema: {
      archetype: 'explorable_flow',
      title: 'Embudo de validación temprana: Problema → Evidencia → Hipótesis',
      subtitle: 'Toca cada etapa para separar corazonadas de oportunidades reales',
      caption: 'Las opiniones amables de amigos («¡qué buena idea!») no validan un negocio; los hechos y comportamientos pasados sí.',
      nodes: [
        {
          id: 'bi2-1-n1',
          tag: '1. Observar dolor',
          title: 'Problema frecuente y real',
          shortDesc: 'Algo que cuesta tiempo o dinero',
          detail: 'Busca problemas recurrentes por los que las personas ya buscan parches o alternativas hoy.',
          highlight: true,
        },
        {
          id: 'bi2-1-n2',
          tag: '2. Entrevistar bien',
          title: 'Preguntar por hechos pasados',
          shortDesc: 'Evitar preguntas sesgadas',
          detail: 'Pregunta «¿cómo lo resolviste la última vez y cuánto te costó?» en lugar de «¿comprarías mi app?».',
          highlight: true,
        },
        {
          id: 'bi2-1-n3',
          tag: '3. Detectar patrón',
          title: 'Contrastar con 8–12 personas',
          shortDesc: 'Mismo dolor repetido',
          detail: 'Verifica si el problema aparece de forma consistente en un segmento concreto, no solo en una persona.',
        },
        {
          id: 'bi2-1-n4',
          tag: '4. Decidir',
          title: 'Avanzar, ajustar o descartar',
          shortDesc: 'Proteger tu capital',
          detail: 'Descartar temprano una idea débil ahorra meses de esfuerzo y dinero para enfocar en una viable.',
        },
      ],
    },
    analogy: {
      title: 'Preguntar qué desayunó la gente esta semana vs. preguntar «¿te gustaría comer más sano algún día?»',
      concept: 'Entrevistas de descubrimiento sin sesgo',
      everydayImage:
        'Casi todos responden «sí» a deseos futuros hipotéticos por cortesía, pero sus acciones reales de la última semana revelan sus verdaderas prioridades.',
      explanation:
        'Validar con hechos pasados evita construir un producto que todos elogian pero nadie compra.',
      limitNote:
        'Límite de la analogía: la validación definitiva ocurre cuando alguien entrega un compromiso real (tiempo, reserva o primer pago), no solo palabras.',
    },
    guidedCase: {
      title: 'Validar un servicio digital de organización de agendas para dentistas independientes',
      scenario: 'Antes de programar una app, hablas con 10 consultorios pequeños.',
      wrongLabel: 'Vender tu idea buscando elogios',
      wrongExample: '«Estoy haciendo una súper app de citas, ¿verdad que está buenísima y la pagarías?»',
      wrongWhy:
        'Induce cortesía y oculta si el dentista realmente tiene un problema grave o ya lo resuelve fácil por WhatsApp.',
      rightLabel: 'Explorar pérdidas reales del último mes',
      rightExample:
        '«¿Cuántos pacientes faltaron sin avisar el mes pasado? ¿Qué haces hoy para confirmar citas y cuánto tiempo te toma al día?»',
      rightWhy:
        'Revela el tamaño real del dolor, el costo actual y si existe disposición genuina a pagar por resolverlo.',
    },
    activity: {
      kind: 'decision_sim',
      activityId: 'lab-au-bi-102-m1',
      title: 'Simulador de entrevista de validación: ¿Cómo comprobar si tu idea tiene mercado?',
      purpose: 'Evitar el sesgo de confirmación al investigar una oportunidad de emprendimiento.',
      scenario:
        'Quieres lanzar un servicio digital de plantillas financieras para trabajadores independientes. Ya tienes una idea clara en mente, pero solo cuentas con $2,000 MXN iniciales. ¿Qué paso tomas primero?',
      choices: [
        {
          id: 'bi2-1-c1',
          label: 'Gastar los $2,000 MXN en logotipo, dominio premium y publicidad antes de entrevistar a nadie.',
          isOptimal: false,
          consequence: 'Capital agotado sin saber qué problema financiero duele realmente a tu público.',
          feedback:
            'Invertir en imagen antes de validar demanda es una de las causas más frecuentes de fracaso temprano.',
        },
        {
          id: 'bi2-1-c2',
          label: 'Preguntar en tu grupo familiar si «les gusta la idea» y asumir que 10 «sí» confirman ventas seguras.',
          isOptimal: false,
          consequence: 'Falsa confianza basada en cortesía de personas que no representan a tu cliente comprador.',
          feedback:
            'Los elogios de conocidos casi nunca predicen disposición real a pagar.',
        },
        {
          id: 'bi2-1-c3',
          label: 'Entrevistar a 10 trabajadores independientes sobre cómo llevaron sus gastos e impuestos el último trimestre y qué error les costó dinero.',
          isOptimal: true,
          consequence: 'Evidencia directa de problemas reales, lenguaje exacto del cliente y pistas claras para tu primera oferta.',
          feedback:
            '¡Decisión óptima! Investigar comportamientos pasados protege tu capital y te dice exactamente qué construir.',
        },
      ],
    },
    visualSummary: [
      'Un emprendimiento nace de un problema real frecuente, no de enamorarse de una solución.',
      'En entrevistas, pregunta por hechos pasados concretos y evita buscar halagos.',
      'Validar barato y rápido protege tu tiempo, motivación y ahorros.',
    ],
    miniGlossary: [
      {
        term: 'Validación temprana',
        definition: 'Proceso de reunir evidencia real de necesidad y disposición de pago antes de invertir en grande.',
      },
      {
        term: 'Sesgo de confirmación',
        definition: 'Tendencia a escuchar solo comentarios que confirman nuestra idea e ignorar señales de alerta.',
      },
      {
        term: 'Dolor del cliente (Pain point)',
        definition: 'Problema concreto, frecuente y costoso que motiva a una persona a buscar solución.',
      },
    ],
    reflectionChallenge: {
      title: 'Guion de 3 preguntas neutrales de validación',
      prompt:
        'Piensa en una idea de emprendimiento y escribe 3 preguntas sobre hechos pasados que harías a un cliente potencial sin mencionar todavía tu producto.',
      checklist: [
        'Ninguna pregunta comienza con «¿Comprarías...?» ni «¿Te gustaría...?».',
        'Indagan cómo resuelve el problema hoy y qué le frustra.',
        'Permiten descubrir si el problema ocurre con frecuencia real.',
      ],
    },
  },

  {
    id: 'AU-BI-102::02_MODULO_2',
    courseCode: 'NX-BI-102',
    officialAuCode: 'AU-BI-102',
    moduleDocKey: '02_MODULO_2',
    moduleNumber: 2,
    moduleTitle: 'Propuesta de valor y Modelo Canvas',
    pedagogicalType: 'Laboratorio de análisis',
    moduleFocus:
      'Estructura tu modelo de negocio en una sola hoja usando los 9 bloques del Lienzo Canvas para asegurar coherencia entre cliente, entrega e ingresos.',
    visualSchema: {
      archetype: 'canvas_grid',
      title: 'Arquitectura del Modelo de Negocio (Bloques clave del Canvas)',
      subtitle: 'Toca cada bloque para entender qué pregunta estratégica responde',
      caption: 'El Canvas conecta el «qué entregas» con «a quién», «cómo operas» y «cómo se sostiene financieramente».',
      nodes: [
        {
          id: 'bi2-2-n1',
          tag: 'Centro',
          title: 'Propuesta de valor',
          shortDesc: 'Problema resuelto',
          detail: 'Beneficio concreto que hace que tu segmento te elija frente a alternativas existentes.',
          highlight: true,
        },
        {
          id: 'bi2-2-n2',
          tag: 'Derecha · Mercado',
          title: 'Segmento + Canales + Relación',
          shortDesc: 'Cómo llegas y atiendes',
          detail: 'Define cliente específico, ruta de entrega/venta (web, WhatsApp) y soporte posventa.',
        },
        {
          id: 'bi2-2-n3',
          tag: 'Izquierda · Operación',
          title: 'Actividades, Recursos y Aliados',
          shortDesc: 'Qué necesitas para cumplir',
          detail: 'Habilidades clave, herramientas, proveedores o aliados indispensables para producir sin fallar.',
        },
        {
          id: 'bi2-2-n4',
          tag: 'Base · Viabilidad',
          title: 'Costos vs. Ingresos',
          shortDesc: 'Sostenibilidad real',
          detail: 'Asegura que la forma de cobro y el volumen cubran con margen los costos operativos.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'El plano arquitectónico de una casa en una sola lámina vs. levantar muros sin ver cómo conectan',
      concept: 'Business Model Canvas (visión sistémica)',
      everydayImage:
        'En un plano ves de golpe si la puerta de la cocina conecta bien con el comedor y dónde pasan las tuberías.',
      explanation:
        'El Canvas revela contradicciones rápidas: por ejemplo, prometer atención personalizada 24/7 en un producto de $50 MXN sin equipo ni presupuesto.',
      limitNote:
        'Límite de la analogía: el Canvas es un documento vivo de hipótesis que se actualiza conforme obtienes datos del mercado real.',
    },
    guidedCase: {
      title: 'Coherencia de Canvas en una tienda de kits educativos imprimibles',
      scenario: 'Venta digital de cuadernillos descargables para docentes de primaria.',
      wrongLabel: 'Bloques desconectados entre sí',
      wrongExample: 'Prometer «envío físico en 2 horas a todo el país» cuando el recurso clave es una sola persona trabajando desde casa sin mensajería.',
      wrongWhy:
        'La operación (izquierda) no puede sostener la promesa de valor (centro).',
      rightLabel: 'Canvas coherente y liviano',
      rightExample:
        'Producto 100 % descargable en PDF (entrega inmediata sin logística física), canal web + WhatsApp, aliados en comunidades docentes y costo variable casi nulo.',
      rightWhy:
        'Todos los bloques se refuerzan entre sí y permiten operar con costos controlados.',
    },
    activity: {
      kind: 'match_pairs',
      activityId: 'lab-au-bi-102-m2',
      title: 'Ubica cada decisión empresarial en su bloque exacto del Lienzo Canvas',
      instruction:
        'Selecciona un bloque del Canvas a la izquierda y conéctalo con el ejemplo concreto de un emprendimiento digital a la derecha.',
      leftHeading: 'Bloque del Lienzo Canvas',
      rightHeading: 'Decisión real del negocio',
      pairs: [
        {
          id: 'bi2-2-p1',
          left: 'Canales',
          right: 'Vender a través de catálogo web propio con pago en línea y atención rápida por WhatsApp.',
          explanation: 'Define los medios por los cuales el cliente conoce, compra y recibe tu oferta.',
        },
        {
          id: 'bi2-2-p2',
          left: 'Recursos clave',
          right: 'Biblioteca de plantillas propias, computadora confiable y dominio web profesional.',
          explanation: 'Son los activos físicos, intelectuales o humanos indispensables para operar.',
        },
        {
          id: 'bi2-2-p3',
          left: 'Fuentes de ingresos',
          right: 'Cobro único de $250 MXN por curso individual o paquete trimestral con renovación voluntaria.',
          explanation: 'Establece el mecanismo y precio mediante el cual el negocio genera liquidez.',
        },
        {
          id: 'bi2-2-p4',
          left: 'Aliados clave',
          right: 'Pasarela de pagos verificada y diseñador externo por proyecto para campañas puntuales.',
          explanation: 'Socios o proveedores que cubren funciones críticas sin obligarte a construir todo desde cero.',
        },
      ],
    },
    visualSummary: [
      'El Lienzo Canvas resume en 9 bloques cómo creas, entregas y capturas valor.',
      'Revisa siempre coherencia entre tu promesa, tus recursos reales y tu estructura de costos.',
      'Empieza por el lado derecho (Cliente + Propuesta de valor) antes de diseñar la operación.',
    ],
    miniGlossary: [
      {
        term: 'Lienzo Canvas',
        definition: 'Herramienta visual de 9 bloques creada por Osterwalder y Pigneur para diseñar modelos de negocio.',
      },
      {
        term: 'Escalabilidad',
        definition: 'Capacidad de aumentar ingresos y clientes sin multiplicar costos operativos en la misma proporción.',
      },
      {
        term: 'Propuesta de valor encajada',
        definition: 'Alineación comprobada entre los beneficios de tu oferta y los problemas prioritarios del cliente.',
      },
    ],
    reflectionChallenge: {
      title: 'Prueba de coherencia de 3 bloques',
      prompt:
        'Escribe en 3 líneas para tu idea: (1) Segmento exacto, (2) Propuesta de valor y (3) Recurso clave indispensable. Comprueba si puedes cumplirlo hoy.',
      checklist: [
        'Mi segmento es concreto y alcanzable.',
        'La propuesta de valor resuelve un problema verificable.',
        'Cuento con los recursos reales para entregarla sin prometer de más.',
      ],
    },
  },

  {
    id: 'AU-BI-102::03_MODULO_3',
    courseCode: 'NX-BI-102',
    officialAuCode: 'AU-BI-102',
    moduleDocKey: '03_MODULO_3',
    moduleNumber: 3,
    moduleTitle: 'Costos, precios y viabilidad financiera',
    pedagogicalType: 'Laboratorio de análisis',
    moduleFocus:
      'Calcula costos fijos, costos variables, margen de contribución y punto de equilibrio para fijar precios sostenibles sin vender a pérdida.',
    visualSchema: {
      archetype: 'comparison_matrix',
      title: 'Ecuación de viabilidad financiera en emprendimiento',
      subtitle: 'Inspecciona las 4 variables que determinan si tu negocio gana o pierde dinero',
      caption: 'Vender mucho con margen negativo solo acelera las pérdidas: primero cuadra tus números unitarios.',
      nodes: [
        {
          id: 'bi2-3-n1',
          tag: 'Costos Fijos (CF)',
          title: 'Se pagan vendas o no',
          shortDesc: 'Internet, software, renta',
          detail: 'Permanecen constantes cada mes independientemente de si vendiste 0 o 100 pedidos.',
        },
        {
          id: 'bi2-3-n2',
          tag: 'Costos Variables (CV)',
          title: 'Crecen con cada venta',
          shortDesc: 'Insumos, empaque, comisión',
          detail: 'Incluye materiales, comisiones de pasarela/banco, envío subsidiado y horas directas si aplica.',
          highlight: true,
        },
        {
          id: 'bi2-3-n3',
          tag: 'Margen Unitario',
          title: 'Precio − Costo Variable',
          shortDesc: 'Lo que aporta cada venta',
          detail: 'Debe ser positivo y suficiente para ir pagando tus costos fijos y dejar utilidad neta.',
          highlight: true,
        },
        {
          id: 'bi2-3-n4',
          tag: 'Punto de Equilibrio',
          title: 'CF ÷ Margen Unitario',
          shortDesc: 'Ventas mínimas al mes',
          detail: 'Te indica exactamente cuántas unidades necesitas vender al mes para no perder dinero.',
        },
      ],
    },
    analogy: {
      title: 'Llenar un tinaco con una fuga oculta en el fondo',
      concept: 'Costos variables ocultos y punto de equilibrio',
      everydayImage:
        'Si solo miras el agua que entra (ventas) pero ignoras los hoyos por donde sale (comisiones, envíos, mermas), el tanque nunca sube de nivel.',
      explanation:
        'Facturar mucho dinero no significa tener ganancias; solo tras restar costos variables y fijos sabes si tu precio es sano.',
      limitNote:
        'Límite de la analogía: además del costo, el precio también debe considerar el valor percibido por el cliente y obligaciones fiscales aplicables.',
    },
    guidedCase: {
      title: 'Cálculo real de precio para cajas de regalo artesanales',
      scenario: 'Costos fijos mensuales: $2,400 MXN (internet, herramientas, publicidad base).',
      wrongLabel: 'Fijar precio mirando solo la materia prima',
      wrongExample: '«Me cuesta $140 en ingredientes, la vendo en $180 y gano $40». (Omite caja $35 + comisión $10 + envío $40).',
      wrongWhy:
        'El costo variable real es $225 MXN; cada venta de $180 genera una pérdida directa de -$45 MXN.',
      rightLabel: 'Incluir todos los costos variables y calcular punto de equilibrio',
      rightExample:
        'Costo variable completo $225 MXN; precio $345 MXN → margen unitario $120 MXN → punto de equilibrio = $2,400 ÷ $120 = 20 cajas al mes.',
      rightWhy:
        'Da una meta mensual concreta y garantiza que cada venta extra aporte ganancia real.',
    },
    activity: {
      kind: 'spot_error',
      activityId: 'lab-au-bi-102-m3',
      title: 'Auditoría financiera rápida: Detecta la fuga que genera pérdidas',
      instruction:
        'Revisa el presupuesto de una emprendedora que vende agendas personalizadas en línea e identifica el error de costeo.',
      artifactTitle: 'Hoja de costos y precio de venta (Agenda personalizada)',
      artifactExcerpt:
        '«Costos fijos del mes: $1,800 MXN (internet + diseño). Costo de impresión de cada agenda: $130 MXN. Precio fijado al público con envío incluido: $180 MXN. Costos no contemplados en la hoja: empaque protector $25 MXN + comisión de cobro $12 MXN + paquetería nacional $75 MXN.»',
      options: [
        {
          id: 'bi2-3-e1',
          label: 'Separar los $1,800 MXN de internet y diseño como costos fijos mensuales.',
          isError: false,
          explanation: 'Clasificar esos gastos mensuales como costos fijos es correcto.',
        },
        {
          id: 'bi2-3-e2',
          label: 'Omitir empaque, comisión y paquetería ($112 MXN extra), haciendo que el costo variable real ($242 MXN) supere el precio de $180 MXN.',
          isError: true,
          explanation:
            '¡Exacto! Con un costo variable real de $130 + $25 + $12 + $75 = $242 MXN, vender a $180 MXN con envío incluido hace perder $62 MXN en cada pedido.',
        },
        {
          id: 'bi2-3-e3',
          label: 'Expresar todos los precios y costos en una misma moneda (MXN).',
          isError: false,
          explanation: 'Mantener consistencia monetaria es una buena práctica contable básica.',
        },
      ],
    },
    visualSummary: [
      'Suma TODOS los costos variables (insumos, empaque, comisiones, envíos y mermas) antes de fijar precio.',
      'Margen de contribución = Precio − Costo variable unitario.',
      'Punto de equilibrio = Costos fijos mensuales ÷ Margen de contribución.',
    ],
    miniGlossary: [
      {
        term: 'Margen de contribución',
        definition: 'Dinero que queda de cada venta tras cubrir sus costos variables para pagar costos fijos y utilidad.',
      },
      {
        term: 'Punto de equilibrio',
        definition: 'Volumen mínimo de ventas donde ingresos totales igualan costos totales (ganancia = 0).',
      },
      {
        term: 'Flujo de efectivo (Cash flow)',
        definition: 'Registro real del dinero que entra y sale de tu caja en un periodo determinado.',
      },
    ],
    reflectionChallenge: {
      title: 'Calcula tu punto de equilibrio en 5 minutos',
      prompt:
        'Toma un producto o servicio que te gustaría vender, lista tus costos fijos mensuales, suma cada costo variable oculto y calcula cuántas unidades necesitas vender al mes para quedar tablas.',
      checklist: [
        'Incluí comisiones de cobro y gastos de entrega/empaque.',
        'Separé finanzas personales de la cuenta/registro del emprendimiento.',
        'Comprobé que el punto de equilibrio es alcanzable con mi capacidad actual.',
      ],
    },
  },

  {
    id: 'AU-BI-102::04_MODULO_4',
    courseCode: 'NX-BI-102',
    officialAuCode: 'AU-BI-102',
    moduleDocKey: '04_MODULO_4',
    moduleNumber: 4,
    moduleTitle: 'Producto mínimo viable y canales digitales',
    pedagogicalType: 'Taller de construcción',
    moduleFocus:
      'Diseña un Producto Mínimo Viable (MVP) enfocado y digno para lograr tus primeras ventas reales y aprender con retroalimentación directa.',
    visualSchema: {
      archetype: 'explorable_flow',
      title: 'Ciclo Lean del MVP: Construir ligero → Probar con clientes → Medir → Mejorar',
      subtitle: 'Toca cada etapa para lanzar rápido sin sacrificar calidad esencial',
      caption: '«Mínimo» significa enfocado en resolver el problema principal, nunca improvisado ni descuidado.',
      nodes: [
        {
          id: 'bi2-4-n1',
          tag: '1. Alcance esencial',
          title: 'Una solución central bien hecha',
          shortDesc: 'Quitar extras innecesarios',
          detail: 'Concentra el 100 % de calidad en el entregable principal que resuelve el dolor validado.',
          highlight: true,
        },
        {
          id: 'bi2-4-n2',
          tag: '2. Canal simple',
          title: 'Página clara + cobro fácil',
          shortDesc: 'Cero fricción técnica',
          detail: 'Usa herramientas gratuitas o simples (ficha clara + enlace de pago/transferencia + WhatsApp) antes de desarrollos costosos.',
        },
        {
          id: 'bi2-4-n3',
          tag: '3. Primeros 5 clientes',
          title: 'Prueba real pagada',
          shortDesc: 'Evidencia de mercado',
          detail: 'Observa qué preguntas hacen antes de comprar y qué valoran más tras recibir el entregable.',
          highlight: true,
        },
        {
          id: 'bi2-4-n4',
          tag: '4. Iteración',
          title: 'Ajustar con hechos',
          shortDesc: 'Mejorar versión 2',
          detail: 'Corrige fricciones, afina instrucciones y mejora el producto usando feedback real, no suposiciones.',
        },
      ],
    },
    analogy: {
      title: 'Construir primero una patineta funcional y luego una bicicleta vs. fabricar una sola rueda suelta de auto',
      concept: 'Producto Mínimo Viable (MVP) útil desde el día 1',
      everydayImage:
        'Una rueda suelta no te lleva a ningún lado; una bicicleta sencilla sí resuelve el traslado hoy mientras aprendes qué mejorar después.',
      explanation:
        'Tu primera versión debe entregar valor completo en escala manejable, no ser un producto roto o a medias.',
      limitNote:
        'Límite de la analogía: en servicios regulados (salud, alimentos, seguridad) el estándar mínimo obligatorio de higiene y cumplimiento nunca es negociable.',
    },
    guidedCase: {
      title: 'Lanzar un club de lectura guiado en línea',
      scenario: 'Quieres validar si las personas pagan una cuota mensual por guías y sesiones estructuradas.',
      wrongLabel: 'Programar una plataforma propia durante 8 meses antes de vender',
      wrongExample: 'Contratar desarrollo a medida de una app móvil sin haber vendido todavía un solo lugar.',
      wrongWhy:
        'Consume tiempo y capital enormes sobre supuestos no comprobados.',
      rightLabel: 'MVP operativo en 10 días con herramientas existentes',
      rightExample:
        'Landing clara de 1 página, cupo inicial de 12 personas, cobro por enlace oficial, guía en PDF bien diseñada y encuesta de satisfacción al cierre del mes.',
      rightWhy:
        'Permite validar demanda real, cobrar desde el primer mes y mejorar con feedback genuino.',
    },
    activity: {
      kind: 'builder',
      activityId: 'lab-au-bi-102-m4',
      title: 'Constructor de tu Producto Mínimo Viable (MVP)',
      instruction:
        'Elige las 3 decisiones óptimas para lanzar un MVP de asesoría digital con mínimo riesgo y calidad profesional.',
      outputLabel: 'Especificación de tu MVP',
      slots: [
        {
          id: 'bi2-4-slot-scope',
          label: '1. Alcance de la primera versión',
          options: [
            {
              id: 'bi2-4-s-weak',
              label: 'Incluir 12 módulos, app móvil, foro y tienda física desde el día 1',
              snippet: 'Lanzamiento gigante con 12 funciones simultáneas y 9 meses de preparación previa.',
              quality: 'weak',
              feedback: 'Sobrecarga innecesaria: retrasa meses el contacto con clientes reales.',
            },
            {
              id: 'bi2-4-s-strong',
              label: 'Entregable central claro, completo y digno',
              snippet: '1 paquete enfocado que resuelve el problema principal en 7 días con plantilla y guía clara.',
              quality: 'strong',
              feedback: 'Excelente: rápido de lanzar, fácil de explicar y cumple cabalmente su promesa.',
            },
          ],
        },
        {
          id: 'bi2-4-slot-ch',
          label: '2. Canal de venta y cobro inicial',
          options: [
            {
              id: 'bi2-4-c-weak',
              label: 'Esperar a tener software propio de pagos antes de aceptar clientes',
              snippet: 'Sin enlace de pago ni canal de atención activo hasta terminar desarrollo propio.',
              quality: 'weak',
              feedback: 'Bloquea ventas que podrías cerrar hoy con canales verificados existentes.',
            },
            {
              id: 'bi2-4-c-strong',
              label: 'Ficha transparente + enlace de pago verificado + WhatsApp',
              snippet: 'Página de oferta clara con precio, enlace oficial de pago y confirmación por WhatsApp.',
              quality: 'strong',
              feedback: 'Excelente: baja fricción, profesional y te permite escuchar objeciones en vivo.',
            },
          ],
        },
        {
          id: 'bi2-4-slot-metric',
          label: '3. Criterio de éxito del MVP',
          options: [
            {
              id: 'bi2-4-m-weak',
              label: 'Número de vistas en redes sociales',
              snippet: 'Meta: conseguir 500 visualizaciones en un reel.',
              quality: 'weak',
              feedback: 'Las vistas no prueban que alguien valore la solución lo suficiente para pagar.',
            },
            {
              id: 'bi2-4-m-strong',
              label: 'Primeras ventas reales + retroalimentación escrita',
              snippet: 'Meta: lograr 5 clientes pagados y recolectar 3 mejoras concretas para la versión 2.',
              quality: 'strong',
              feedback: 'Excelente: mide validación comercial genuina y alimenta la siguiente iteración.',
            },
          ],
        },
      ],
      strongSynthesisNote:
        'Tu MVP resuelve un problema concreto con calidad digna, canal sin fricción y una métrica real de validación.',
      rubricCriteria: [
        'Puede lanzarse en menos de 2–3 semanas con recursos actuales.',
        'Resuelve de principio a fin el problema central con calidad profesional.',
        'Se evalúa con ventas/compromisos reales, no solo elogios.',
      ],
    },
    visualSummary: [
      'Un buen MVP es pequeño en alcance, pero completo y serio en la calidad del valor entregado.',
      'Usa canales digitales simples existentes antes de invertir en tecnología a medida.',
      'Mide el éxito del MVP por clientes reales atendidos y aprendizajes verificables.',
    ],
    miniGlossary: [
      {
        term: 'Producto Mínimo Viable (MVP)',
        definition: 'Versión inicial más simple capaz de resolver el problema central y validar demanda real.',
      },
      {
        term: 'Fricción de compra',
        definition: 'Cualquier paso confuso, lento o innecesario que hace que un cliente interesado abandone.',
      },
      {
        term: 'Iteración',
        definition: 'Ciclo de ajuste continuo basado en evidencia real de uso y ventas.',
      },
    ],
    reflectionChallenge: {
      title: 'Recorta tu idea a un MVP de 14 días',
      prompt:
        'Describe qué versión sencilla pero valiosa de tu emprendimiento podrías ofrecer en los próximos 14 días sin gastar en software innecesario.',
      checklist: [
        'Definí el entregable exacto que recibe el cliente.',
        'Elegí un canal de difusión y un método simple de cobro.',
        'Fijé una meta realista de primeros clientes de prueba.',
      ],
    },
  },

  {
    id: 'AU-BI-102::05_MODULO_5',
    courseCode: 'NX-BI-102',
    officialAuCode: 'AU-BI-102',
    moduleDocKey: '05_MODULO_5',
    moduleNumber: 5,
    moduleTitle: 'Lanzamiento y estrategia de primeros 90 días',
    pedagogicalType: 'Práctica guiada',
    moduleFocus:
      'Orquesta el plan de lanzamiento de 30 días, servicio posventa, registro ordenado de finanzas y evaluación de resultados para consolidar tu emprendimiento.',
    visualSchema: {
      archetype: 'curve_timeline',
      title: 'Hoja de ruta de lanzamiento real (Primeros 30 días)',
      subtitle: 'Toca cada hito para revisar la secuencia operativa de un lanzamiento ordenado',
      caption: 'Lanzar no es un solo día de publicación: es un mes de atención, entrega impecable y ajuste numérico.',
      nodes: [
        {
          id: 'bi2-5-n1',
          tag: 'Días 1–7',
          title: 'Preparación y prueba interna',
          shortDesc: 'Todo probado antes de anunciar',
          detail: 'Verifica enlaces de pago, tiempos de entrega, guiones de respuesta y registro de ingresos/egresos.',
        },
        {
          id: 'bi2-5-n2',
          tag: 'Días 8–14',
          title: 'Lanzamiento a círculo cercano y red',
          shortDesc: 'Primeros compradores',
          detail: 'Anuncia con propuesta clara, responde dudas con rapidez y documenta las objeciones más repetidas.',
          highlight: true,
        },
        {
          id: 'bi2-5-n3',
          tag: 'Días 15–23',
          title: 'Entrega excelente y posventa',
          shortDesc: 'Cumplir y pedir feedback',
          detail: 'Entrega en tiempo, confirma que el cliente resolvió su necesidad y solicita testimonio honesto con permiso.',
        },
        {
          id: 'bi2-5-n4',
          tag: 'Días 24–30',
          title: 'Cierre numérico y plan Mes 2',
          shortDesc: 'Margen real y mejoras',
          detail: 'Compara ventas vs. punto de equilibrio, identifica el canal que mejor funcionó y define 3 mejoras.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'Inaugurar un café abriendo primero para 15 vecinos (marcha blanca) antes del gran anuncio',
      concept: 'Lanzamiento gradual y control operativo',
      everydayImage:
        'Una apertura controlada permite afinar tiempos, cobro y calidad sin quedar mal frente a cien clientes a la vez.',
      explanation:
        'Probar tu flujo completo con los primeros compradores evita cuellos de botella y construye tus primeras recomendaciones genuinas.',
      limitNote:
        'Límite de la analogía: no prolongues la «marcha blanca» indefinidamente por miedo; pon fecha concreta para abrir al público general.',
    },
    guidedCase: {
      title: 'Primer mes operativo de una micro-tienda digital de papelería',
      scenario: 'Logra sus primeros 18 pedidos en 30 días.',
      wrongLabel: 'Mezclar el dinero en la cuenta personal y olvidar dar seguimiento',
      wrongExample: 'Gastar el dinero de las ventas en gastos personales sin apartar costo de reposición ni preguntar si llegaron bien los paquetes.',
      wrongWhy:
        'Al mes siguiente no queda capital para reponer material y se pierden clientes que habrían vuelto a comprar.',
      rightLabel: 'Bitácora semanal de caja + seguimiento posventa',
      rightExample:
        'Registrar cada venta y costo variable, apartar reposición, escribir 48 h tras la entrega para verificar satisfacción y ajustar el catálogo según los productos más pedidos.',
      rightWhy:
        'Da liquidez sana y transforma compradores de una vez en clientes recurrentes.',
    },
    activity: {
      kind: 'sequence',
      activityId: 'lab-au-bi-102-m5',
      title: 'Ordena los 5 pasos de un lanzamiento digital ordenado y sostenible',
      instruction:
        'Secuencia el plan operativo desde la verificación previa hasta el cierre financiero del primer mes.',
      steps: [
        { id: 'bi2-5-s1', text: 'Probar personalmente la oferta, el enlace de pago y la entrega antes de publicar.' },
        { id: 'bi2-5-s2', text: 'Comunicar el lanzamiento en tus 1–2 canales prioritarios con propuesta de valor y precio claros.' },
        { id: 'bi2-5-s3', text: 'Atender consultas con respuestas claras y registrar qué dudas frenan más a los interesados.' },
        { id: 'bi2-5-s4', text: 'Cumplir puntualmente cada entrega, hacer seguimiento posventa y recoger feedback real.' },
        { id: 'bi2-5-s5', text: 'Cerrar el mes revisando flujo de caja, margen real y las 3 mejoras para el siguiente ciclo.' },
      ],
      successExplanation:
        'Excelente: un lanzamiento profesional integra prueba técnica, comunicación clara, cumplimiento impecable y disciplina financiera.',
      retryHint:
        'Revisa qué debes probar antes de anunciar públicamente y por qué la revisión de flujo de caja y mejoras cierra el ciclo mensual.',
    },
    visualSummary: [
      'Prueba todo el recorrido de compra tú mismo antes de anunciar el lanzamiento.',
      'Mantén separadas las finanzas del negocio de tus gastos personales desde el día 1.',
      'Un buen seguimiento posventa construye testimonios reales y recompras sin costo publicitario.',
    ],
    miniGlossary: [
      {
        term: 'Marcha blanca (Soft Launch)',
        definition: 'Apertura inicial controlada para validar operación, cobro y satisfacción antes de escalar.',
      },
      {
        term: 'Servicio posventa',
        definition: 'Acompañamiento posterior a la compra que confirma satisfacción, resuelve dudas y genera confianza.',
      },
      {
        term: 'Bitácora de caja',
        definition: 'Registro simple y actualizado de cada ingreso y egreso real del emprendimiento.',
      },
    ],
    reflectionChallenge: {
      title: 'Checklist de lanzamiento de tu emprendimiento digital',
      prompt:
        'Prepara la lista de 3 acciones que ejecutarás en los primeros 7 días tras terminar este curso para sacar tu proyecto del papel al mercado real.',
      checklist: [
        'Probé de principio a fin mi enlace de contacto y método de cobro.',
        'Tengo una hoja sencilla lista para anotar cada venta y costo.',
        'Definí mi meta concreta y realista de clientes para el primer mes.',
      ],
    },
  },
];
