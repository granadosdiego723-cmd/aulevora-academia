import type { ModuleLabConfig } from './types';

export const DESIGN_AND_VIDEO_LABS: ModuleLabConfig[] = [
  // =========================================================================
  // AU-DS-101 — Fundamentos del Diseño Gráfico desde Cero (6 módulos)
  // =========================================================================
  {
    id: 'AU-DS-101::01_MODULO_1',
    courseCode: 'NX-DS-101',
    officialAuCode: 'AU-DS-101',
    moduleDocKey: '01_MODULO_1',
    moduleNumber: 1,
    moduleTitle: 'Introducción al Diseño Gráfico y Comunicación Visual',
    pedagogicalType: 'Actividad formativa',
    moduleFocus:
      'Diferencia diseño gráfico funcional de expresión artística libre y aprende a analizar mensaje, audiencia y elementos visuales básicos (punto, línea, forma, textura y espacio).',
    visualSchema: {
      archetype: 'explorable_flow',
      title: 'Triángulo de comunicación visual: Propósito → Audiencia → Forma',
      subtitle: 'Explora los 4 componentes que convierten una idea en una pieza clara',
      caption: 'En diseño gráfico, la estética siempre sirve al mensaje y a quien debe entenderlo.',
      nodes: [
        {
          id: 'ds1-n1',
          tag: '1. Propósito',
          title: 'Objetivo comunicativo',
          shortDesc: 'Informar, guiar o persuadir',
          detail: 'Antes de abrir una app de diseño, define exactamente qué acción o comprensión buscas en el lector.',
          highlight: true,
        },
        {
          id: 'ds1-n2',
          tag: '2. Audiencia',
          title: 'Contexto de lectura',
          shortDesc: 'Móvil, cartel o impreso',
          detail: 'No se lee igual un letrero a 4 metros de distancia que una tarjeta en la pantalla de un teléfono.',
        },
        {
          id: 'ds1-n3',
          tag: '3. Elementos básicos',
          title: 'Punto, línea, forma y espacio',
          shortDesc: 'Alfabeto visual',
          detail: 'Las formas organizan bloques, las líneas dirigen el recorrido del ojo y el espacio vacío da descanso visual.',
        },
        {
          id: 'ds1-n4',
          tag: '4. Validación',
          title: 'Prueba de 3 segundos',
          shortDesc: '¿Se entiende al instante?',
          detail: 'Si alguien no identifica el mensaje central en 3 segundos, sobra ruido visual o falta enfoque.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'La señalética clara de un hospital vs. un cuadro abstracto en una galería',
      concept: 'Diseño funcional frente a arte libre',
      everydayImage:
        'Un cuadro invita a múltiples interpretaciones abiertas; un letrero de «Urgencias» debe ser inequívoco en una fracción de segundo.',
      explanation:
        'El diseño gráfico resuelve un problema concreto de comunicación para una audiencia específica dentro de restricciones reales.',
      limitNote:
        'Límite de la analogía: el diseño gráfico también puede emocionar y construir identidad memorable, pero nunca a costa de volver confuso el mensaje clave.',
    },
    guidedCase: {
      title: 'Aviso de campaña vecinal de vacunación de mascotas',
      scenario: 'Debes comunicar fecha, horario gratuito y dirección en un cartel para tiendas del barrio.',
      wrongLabel: 'Decorar sin definir qué importa',
      wrongExample: 'Llenar el cartel con 8 ilustraciones de perros, bordes dorados y escribir la fecha en letra minúscula al final.',
      wrongWhy:
        'Los adornos roban protagonismo al dato útil: quien pasa caminando no distingue cuándo ni dónde acudir.',
      rightLabel: 'Priorizar mensaje, audiencia y claridad',
      rightExample:
        'Un solo título contundente («Vacunación gratuita de mascotas»), fecha y lugar grandes en bloque limpio, y una única ilustración de apoyo.',
      rightWhy:
        'Cada elemento visual cumple una función comunicativa clara y respetuosa con el tiempo del lector.',
    },
    activity: {
      kind: 'classify',
      activityId: 'lab-au-ds-101-m1',
      title: 'Clasifica: Decisión de diseño funcional vs. Adorno sin propósito',
      instruction:
        'Evalúa cada decisión visual en un folleto informativo y clasifícala según si aporta comunicación o distrae.',
      categories: ['Diseño funcional con propósito', 'Adorno que genera ruido visual'],
      items: [
        {
          id: 'ds1-c1',
          statement: 'Usar una línea delgada y espacio vacío para separar horarios de requisitos de inscripción.',
          correctCategory: 'Diseño funcional con propósito',
          explanation: 'Organiza la información por grupos lógicos para que el lector escanee sin esfuerzo.',
        },
        {
          id: 'ds1-c2',
          statement: 'Colocar estrellas brillantes y sombras de neón detrás de cada párrafo solo porque «se veía vacío».',
          correctCategory: 'Adorno que genera ruido visual',
          explanation: 'Satura la vista y reduce la legibilidad del contenido informativo.',
        },
        {
          id: 'ds1-c3',
          statement: 'Agrandar el botón o enlace de registro con un color de acento distinto al resto del fondo.',
          correctCategory: 'Diseño funcional con propósito',
          explanation: 'Crea un punto focal deliberado que guía la acción deseada por el usuario.',
        },
        {
          id: 'ds1-c4',
          statement: 'Poner una textura fotográfica muy cargada debajo de texto legal en tamaño pequeño.',
          correctCategory: 'Adorno que genera ruido visual',
          explanation: 'Compite con el trazo de las letras y dificulta seriamente la lectura.',
        },
      ],
    },
    visualSummary: [
      'El diseño gráfico es comunicación visual con objetivo, no decoración arbitraria.',
      'Punto, línea, forma, textura y espacio vacío trabajan juntos para dirigir la mirada.',
      'El espacio negativo es un elemento activo que aporta claridad y profesionalismo.',
    ],
    miniGlossary: [
      {
        term: 'Espacio negativo',
        definition: 'Área libre alrededor y entre los elementos que mejora la respiración visual y la jerarquía.',
      },
      {
        term: 'Punto focal',
        definition: 'Zona de la pieza diseñada para atraer la mirada del espectador en primer lugar.',
      },
      {
        term: 'Brief de diseño',
        definition: 'Documento breve que fija objetivo, público, formato, restricciones y mensaje antes de diseñar.',
      },
    ],
    reflectionChallenge: {
      title: 'Prueba de los 3 segundos en un cartel real',
      prompt:
        'Observa un anuncio o cartel cerca de ti (físico o en redes) durante 3 segundos, aparta la vista y anota qué lograste recordar y qué estorbó.',
      checklist: [
        'Identifiqué cuál fue el primer elemento que vio mi ojo.',
        'Comprobé si el objetivo del anuncio quedó claro en 3 segundos.',
        'Propuse un recorte concreto para reducir ruido visual.',
      ],
    },
  },

  {
    id: 'AU-DS-101::02_MODULO_2',
    courseCode: 'NX-DS-101',
    officialAuCode: 'AU-DS-101',
    moduleDocKey: '02_MODULO_2',
    moduleNumber: 2,
    moduleTitle: 'Composición, Principios de Gestalt y Jerarquía Visual',
    pedagogicalType: 'Laboratorio de análisis',
    moduleFocus:
      'Aplica proximidad, alineación, repetición, contraste, leyes de Gestalt y retículas básicas para estructurar el recorrido visual.',
    visualSchema: {
      archetype: 'canvas_grid',
      title: 'Principios C.A.R.P. y Leyes de Gestalt en acción',
      subtitle: 'Toca cada principio para ver cómo organiza el cerebro una composición',
      caption: 'Sin retícula ni proximidad, el espectador no sabe qué título corresponde a qué texto.',
      nodes: [
        {
          id: 'ds2-n1',
          tag: 'Proximidad',
          title: 'Lo cercano se percibe unido',
          shortDesc: 'Agrupación lógica',
          detail: 'Acerca cada subtítulo a su propio párrafo y deja mayor separación respecto al bloque anterior.',
          highlight: true,
        },
        {
          id: 'ds2-n2',
          tag: 'Alineación',
          title: 'Ejes invisibles firmes',
          shortDesc: 'Orden estructural',
          detail: 'Alinear bloques sobre una retícula de columnas elimina la sensación de elementos pegados al azar.',
        },
        {
          id: 'ds2-n3',
          tag: 'Repetición',
          title: 'Coherencia de sistema',
          shortDesc: 'Estilos constantes',
          detail: 'Repetir márgenes, iconos y estilos de encabezados unifica páginas o diapositivas distintas.',
        },
        {
          id: 'ds2-n4',
          tag: 'Jerarquía',
          title: 'Escala de lectura 1° → 2° → 3°',
          shortDesc: 'Contraste intencional',
          detail: 'Diferencia claramente tamaño y peso entre título, subtítulo y texto de apoyo para guiar el escaneo en F o Z.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'Ordenar herramientas en un tablero perforado alineado vs. tirarlas sueltas en un cajón',
      concept: 'Retículas y principio de proximidad',
      everydayImage:
        'En un tablero ordenado, todos los destornilladores están juntos por tamaño y alineados sobre el mismo riel; encuentras lo que buscas en un segundo.',
      explanation:
        'Las leyes de Gestalt describen cómo nuestro cerebro agrupa automáticamente elementos cercanos, semejantes o alineados.',
      limitNote:
        'Límite de la analogía: romper deliberadamente la retícula en un solo elemento puede crear énfasis creativo, siempre que el resto conserve orden.',
    },
    guidedCase: {
      title: 'Rediseño de una tarjeta de evento comunitario',
      scenario: 'La versión original centra todo con igual interlineado y sin márgenes laterales.',
      wrongLabel: 'Todo centrado con distancias idénticas',
      wrongExample: 'Título, fecha, ponente, lugar y precio separados por exactamente 12 px entre sí y pegados al borde.',
      wrongWhy:
        'Al tener igual distancia y peso, el ojo no distingue grupos ni sabe por dónde empezar a leer.',
      rightLabel: 'Retícula con margen limpio y grupos por proximidad',
      rightExample:
        'Alineación izquierda constante, bloque superior (título + subtítulo), bloque medio (fecha + lugar agrupados) y bloque inferior de registro con amplio margen.',
      rightWhy:
        'Crea un recorrido visual limpio en tres escalones claros sin añadir un solo adorno extra.',
    },
    activity: {
      kind: 'match_pairs',
      activityId: 'lab-au-ds-101-m2',
      title: 'Relaciona cada principio de composición/Gestalt con la corrección exacta',
      instruction:
        'Elige un principio a la izquierda y conéctalo con el problema visual que resuelve a la derecha.',
      leftHeading: 'Principio de composición / Gestalt',
      rightHeading: 'Solución aplicada a una pieza real',
      pairs: [
        {
          id: 'ds2-p1',
          left: 'Proximidad',
          right: 'Acercar el pie de foto directamente debajo de su imagen y alejarlo del siguiente artículo.',
          explanation: 'El cerebro asocia instantáneamente los elementos espacialmente cercanos como una unidad.',
        },
        {
          id: 'ds2-p2',
          left: 'Alineación sobre retícula',
          right: 'Hacer coincidir el borde izquierdo del logotipo, los títulos y las columnas de texto en el mismo eje vertical.',
          explanation: 'Elimina el aspecto improvisado y establece un ancla visual clara para el ojo.',
        },
        {
          id: 'ds2-p3',
          left: 'Semejanza (Repetición)',
          right: 'Usar el mismo tamaño, color y forma de botón para todas las acciones secundarias de una presentación.',
          explanation: 'Indica al lector que elementos con apariencia consistente cumplen una función equivalente.',
        },
        {
          id: 'ds2-p4',
          left: 'Jerarquía por contraste',
          right: 'Duplicar el tamaño y peso del titular respecto al cuerpo para que sea imposible pasarlo por alto.',
          explanation: 'Un contraste tímido confunde; un contraste decidido ordena el recorrido de lectura.',
        },
      ],
    },
    visualSummary: [
      'Proximidad agrupa lo relacionado; espacio separa lo distinto.',
      'La alineación sobre una retícula sencilla eleva al instante el acabado profesional.',
      'Si todo destaca igual en tamaño y peso, en realidad nada destaca.',
    ],
    miniGlossary: [
      {
        term: 'Retícula (Grid)',
        definition: 'Estructura invisible de columnas, filas y márgenes que ordena los elementos de un diseño.',
      },
      {
        term: 'Principio de proximidad',
        definition: 'Ley de Gestalt según la cual percibimos como grupo los objetos ubicados cerca entre sí.',
      },
      {
        term: 'Patrón de lectura en Z / F',
        definition: 'Recorrido visual habitual del ojo al escanear piezas breves (Z) o páginas con texto (F).',
      },
    ],
    reflectionChallenge: {
      title: 'Bosquejo de retícula en papel (3 minutos)',
      prompt:
        'Dibuja en una hoja un rectángulo vertical para un cartel de taller, traza márgenes y ubica solo 3 cajas: Foco principal, Datos clave y Llamado a la acción.',
      checklist: [
        'Dejé márgenes respirables alrededor de los 4 bordes.',
        'Agrupé los datos relacionados usando proximidad.',
        'Establecí 3 niveles claros de tamaño visual.',
      ],
    },
  },

  {
    id: 'AU-DS-101::03_MODULO_3',
    courseCode: 'NX-DS-101',
    officialAuCode: 'AU-DS-101',
    moduleDocKey: '03_MODULO_3',
    moduleNumber: 3,
    moduleTitle: 'Tipografía Funcional y Legibilidad',
    pedagogicalType: 'Laboratorio de análisis',
    moduleFocus:
      'Domina clasificaciones tipográficas, interlineado, ancho de línea y emparejamiento funcional de fuentes para lograr lectura cómoda en pantalla e impreso.',
    visualSchema: {
      archetype: 'comparison_matrix',
      title: 'Microtipografía esencial para legibilidad real',
      subtitle: 'Inspecciona los 4 parámetros que separan texto cómodo de texto agotador',
      caption: 'Elegir una fuente bonita no sirve si el interlineado ahoga las líneas o el renglón es demasiado largo.',
      nodes: [
        {
          id: 'ds3-n1',
          tag: 'Familias',
          title: 'Máximo 2 tipografías',
          shortDesc: 'Contraste con armonía',
          detail: 'Combina una fuente de personalidad para titulares con una Sans-Serif o Serif muy legible para cuerpo.',
        },
        {
          id: 'ds3-n2',
          tag: 'Interlineado',
          title: '1.4× a 1.6× en párrafos',
          shortDesc: 'Respiración vertical',
          detail: 'Un interlineado demasiado apretado hace que las líneas choquen; demasiado abierto desconecta el párrafo.',
          highlight: true,
        },
        {
          id: 'ds3-n3',
          tag: 'Medida de línea',
          title: '45 a 75 caracteres',
          shortDesc: 'Ancho óptimo',
          detail: 'Renglones interminables de lado a lado cansan la vista y hacen perder el renglón al volver a la izquierda.',
        },
        {
          id: 'ds3-n4',
          tag: 'Peso y caja',
          title: 'Evitar párrafos en MAYÚSCULAS',
          shortDesc: 'Reconocimiento de forma',
          detail: 'Las minúsculas tienen ascendentes y descendentes que aceleran la lectura; reserva mayúsculas solo para etiquetas cortas.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'Escuchar a un locutor con ritmo pausado vs. alguien hablando atropellado sin respirar',
      concept: 'Lecturabilidad y microtipografía',
      everydayImage:
        'Un párrafo con interlineado apretado y tipografía decorativa equivale a alguien gritando un texto largo sin pausas ni entonación.',
      explanation:
        'La tipografía es la «voz visual» de tu mensaje: el tamaño, peso e interlineado marcan énfasis y pausas de lectura.',
      limitNote:
        'Límite de la analogía: en diseño digital también influyen el tamaño de pantalla y la distancia de visualización; siempre prueba tu pieza en móvil real.',
    },
    guidedCase: {
      title: 'Tarjeta informativa de menú o servicios profesionales',
      scenario: 'Un emprendedor quiere listar 4 servicios con sus descripciones en una publicación cuadrada.',
      wrongLabel: 'Tipografía manuscrita en todo el texto',
      wrongExample: 'Usar una fuente caligráfica delgada en tamaño 11 px, centrada y en mayúsculas para párrafos de 4 líneas.',
      wrongWhy:
        'Las fuentes decorativas/script no están diseñadas para bloques de lectura ni para todo mayúsculas; se vuelven indescifrables en móvil.',
      rightLabel: 'Emparejamiento limpio y microtipografía calibrada',
      rightExample:
        'Titular en fuente Geométrica Bold (28 px), cuerpo en Sans-Serif neutra Regular (15 px, interlineado 1.5), alineación izquierda y precios en peso Semibold.',
      rightWhy:
        'Permite leer cada servicio y precio en segundos sin forzar la vista.',
    },
    activity: {
      kind: 'before_after',
      activityId: 'lab-au-ds-101-m3',
      title: 'Audita y corrige una tarjeta editorial con problemas tipográficos',
      instruction:
        'Revisa el diagnóstico de esta tarjeta y marca las 3 correcciones esenciales de tipografía funcional.',
      beforeTitle: 'Tarjeta original (difícil de leer)',
      beforeContent:
        'Usa 4 fuentes diferentes (Comic + Script + Serif condensada + Display), párrafo de 105 caracteres por línea TODO EN MAYÚSCULAS con interlineado 1.0 y tamaño 10 px.',
      improvements: [
        {
          id: 'ds3-i1',
          label: 'Reducir a 2 familias tipográficas coherentes (1 para titular y 1 legible para cuerpo).',
          isEssential: true,
          feedback: 'Esencial: elimina el caos visual y aporta identidad profesional inmediata.',
        },
        {
          id: 'ds3-i2',
          label: 'Pasar el cuerpo a minúsculas normales con interlineado ~1.5 y tamaño legible.',
          isEssential: true,
          feedback: 'Esencial: devuelve las formas reconocibles de las palabras y evita que los renglones se encimen.',
        },
        {
          id: 'ds3-i3',
          label: 'Limitar el ancho de línea a ~55–65 caracteres con alineación izquierda.',
          isEssential: true,
          feedback: 'Esencial: reduce el esfuerzo ocular y evita perder el renglón al pasar a la siguiente línea.',
        },
        {
          id: 'ds3-i4',
          label: 'Añadir contorno grueso rojo a cada letra del párrafo para que «resalte más».',
          isEssential: false,
          feedback: 'Contraproducente: los contornos gruesos deforman los trazos internos de las letras y dañan la legibilidad.',
        },
      ],
      afterTitle: 'Tarjeta editorial corregida',
      afterContent:
        'Titular en Display Semibold (26 px), subtítulo en Sans Medium (16 px) y cuerpo en Sans Regular (15 px, interlineado 1.55, 58 caracteres/línea, alineación izquierda).',
      takeaway:
        'Buena tipografía casi pasa desapercibida: deja que el mensaje fluya sin fricción.',
    },
    visualSummary: [
      'Limita tus piezas a 1 o 2 familias tipográficas bien diferenciadas.',
      'Interlineado entre 1.4× y 1.6× y líneas de 45–75 caracteres protegen la comodidad lectora.',
      'Reserva fuentes decorativas y mayúsculas solo para títulos muy cortos.',
    ],
    miniGlossary: [
      {
        term: 'Interlineado (Leading)',
        definition: 'Distancia vertical entre líneas base consecutivas de un párrafo.',
      },
      {
        term: 'Legibilidad vs. Lecturabilidad',
        definition: 'Legibilidad es distinguir cada carácter; lecturabilidad es cuán cómodo resulta leer un bloque completo.',
      },
      {
        term: 'Emparejamiento tipográfico',
        definition: 'Selección intencional de dos fuentes que contrastan en carácter pero armonizan juntas.',
      },
    ],
    reflectionChallenge: {
      title: 'Construye tu hoja de 3 niveles tipográficos',
      prompt:
        'En Canva, Figma o Google Docs, define un par de fuentes gratuitas (ej. Plus Jakarta Sans + Inter, o Playfair Display + Source Sans 3) con tamaños exactos para H1, H2 y Cuerpo.',
      checklist: [
        'Usé máximo 2 familias tipográficas gratuitas.',
        'El tamaño de H1 es al menos 1.8× mayor que el cuerpo.',
        'Verifiqué que el cuerpo se lea cómodo en pantalla de celular.',
      ],
    },
  },

  {
    id: 'AU-DS-101::04_MODULO_4',
    courseCode: 'NX-DS-101',
    officialAuCode: 'AU-DS-101',
    moduleDocKey: '04_MODULO_4',
    moduleNumber: 4,
    moduleTitle: 'Teoría del Color, Armonía y Accesibilidad Visual',
    pedagogicalType: 'Taller de construcción',
    moduleFocus:
      'Construye paletas equilibradas mediante la regla 60-30-10 y valida contraste accesible bajo criterios W3C WCAG 2.2 (4.5:1 normal / 3:1 grande).',
    visualSchema: {
      archetype: 'comparison_matrix',
      title: 'Sistema cromático accesible: Regla 60 · 30 · 10 + WCAG 2.2',
      subtitle: 'Toca cada proporción para entender su papel y su umbral mínimo de contraste',
      caption: 'Un color atractivo que falla contraste WCAG 2.2 excluye lectores y hace ilegible tu diseño bajo sol o en pantallas baratas.',
      nodes: [
        {
          id: 'ds4-n1',
          tag: '60 % Dominante',
          title: 'Fondo y lienzo base',
          shortDesc: 'Superficie neutra',
          detail: 'Oscuro profundo o neutro claro que sostiene la pieza sin fatigar la vista.',
        },
        {
          id: 'ds4-n2',
          tag: '30 % Secundario',
          title: 'Tarjetas y estructura',
          shortDesc: 'Soporte visual',
          detail: 'Diferencia secciones, paneles o bloques secundarios manteniendo coherencia con el fondo.',
        },
        {
          id: 'ds4-n3',
          tag: '10 % Acento',
          title: 'Foco y acción (CTA)',
          shortDesc: 'Énfasis selectivo',
          detail: 'Se reserva para botones clave, cifras destacadas o alertas; si se abusa, pierde fuerza.',
          highlight: true,
        },
        {
          id: 'ds4-n4',
          tag: 'WCAG 2.2 AA',
          title: 'Contraste ≥ 4.5:1',
          shortDesc: 'Texto accesible',
          detail: 'Mínimo 4.5:1 para texto normal y 3:1 para titulares grandes (≥18 pt o ≥14 pt negrita) e iconos.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'Vestir un traje neutro con una sola corbata de color vibrante vs. combinar cinco estampados chillones',
      concept: 'Proporción cromática 60-30-10',
      everydayImage:
        'Un conjunto sobrio hace que un pequeño detalle en rojo o azul destaque con elegancia; si todas las prendas compiten en saturación, la vista se satura.',
      explanation:
        'Los colores neutros dan descanso para que el 10 % de acento realmente llame la atención donde el mensaje lo requiere.',
      limitNote:
        'Límite de la analogía: el significado emocional de los colores cambia según cultura y contexto; no existe una tabla universal rígida de «psicología del color».',
    },
    guidedCase: {
      title: 'Corrección de paleta para un botón de inscripción digital',
      scenario: 'Un equipo propuso texto blanco sobre fondo amarillo pastel (#FEF08A) y gris tenue sobre blanco.',
      wrongLabel: 'Combinación de bajo contraste (~1.3:1)',
      wrongExample: 'Texto blanco (#FFFFFF) sobre amarillo pastel (#FEF08A) en botón principal.',
      wrongWhy:
        'Queda muy por debajo del mínimo WCAG 2.2 (4.5:1); en pantallas con brillo medio el texto prácticamente desaparece.',
      rightLabel: 'Par cromático auditado con contraste alto (> 7:1)',
      rightExample:
        'Texto blanco (#FFFFFF) sobre azul profundo (#1D4ED8) o texto carbón (#0F172A) sobre amarillo cálido (#FACC15).',
      rightWhy:
        'Mantiene energía visual y garantiza lectura nítida para cualquier persona y pantalla.',
    },
    activity: {
      kind: 'builder',
      activityId: 'lab-au-ds-101-m4',
      title: 'Constructor de paleta equilibrada y accesible (60-30-10 + WCAG)',
      instruction:
        'Configura los 3 componentes de tu sistema de color y valida si cumple equilibrio visual y contraste WCAG 2.2.',
      outputLabel: 'Sistema cromático configurado',
      slots: [
        {
          id: 'ds4-slot-bg',
          label: '1. Fondo dominante (60 %) y texto principal',
          options: [
            {
              id: 'ds4-bg-weak',
              label: 'Fondo gris medio (#888888) con texto gris claro (#CCCCCC)',
              snippet: 'Fondo #888888 + texto #CCCCCC (contraste ~2.2:1 — falla WCAG AA).',
              quality: 'weak',
              feedback: 'Contraste insuficiente: genera fatiga ocular inmediata y falla WCAG 2.2 AA.',
            },
            {
              id: 'ds4-bg-strong',
              label: 'Fondo azul nocturno (#0B1120) con texto blanco suave (#F8FAFC)',
              snippet: 'Fondo #0B1120 + texto #F8FAFC (contraste > 15:1 — cumple WCAG AAA).',
              quality: 'strong',
              feedback: 'Excelente: máxima legibilidad y descanso visual como base del 60 %.',
            },
          ],
        },
        {
          id: 'ds4-slot-accent',
          label: '2. Color de acento (10 %) para botón principal',
          options: [
            {
              id: 'ds4-acc-weak',
              label: 'Usar 5 colores neón distintos en todos los bordes y textos',
              snippet: '5 acentos saturados repartidos en 60 % de la pantalla sin jerarquía.',
              quality: 'weak',
              feedback: 'Rompe el equilibrio 60-30-10: cuando todo grita con neón, el ojo no sabe qué acción es prioritaria.',
            },
            {
              id: 'ds4-acc-strong',
              label: 'Un acento azul/rojo reservado para el botón clave y etiquetas críticas',
              snippet: 'Acento controlado (#2563EB / #DC2626) solo en CTA principal y estado destacado (10 %).',
              quality: 'strong',
              feedback: 'Excelente: concentra la atención en la acción más importante de la pieza.',
            },
          ],
        },
        {
          id: 'ds4-slot-a11y',
          label: '3. Señalización de estados (error / éxito)',
          options: [
            {
              id: 'ds4-a11y-weak',
              label: 'Comunicar error únicamente cambiando un punto de verde a rojo',
              snippet: 'Indicador basado solo en color sin icono ni texto explicativo.',
              quality: 'weak',
              feedback: 'Falla accesibilidad para personas con daltonismo: nunca dependas solo del color.',
            },
            {
              id: 'ds4-a11y-strong',
              label: 'Combinar color de alto contraste + icono + texto breve claro',
              snippet: 'Estado validado con color contrastado + icono distintivo (✓ / !) + etiqueta textual.',
              quality: 'strong',
              feedback: 'Excelente: cumple accesibilidad inclusiva y claridad universal.',
            },
          ],
        },
      ],
      strongSynthesisNote:
        'Tu paleta respeta la proporción 60-30-10, supera WCAG 2.2 AA y no depende únicamente del color para comunicar estados.',
      rubricCriteria: [
        'El texto normal alcanza al menos 4.5:1 sobre su fondo real.',
        'El color de acento ocupa alrededor del 10 % para guiar la acción.',
        'Los avisos combinan color con texto o icono descriptivo.',
      ],
    },
    visualSummary: [
      'La regla 60-30-10 ordena fondo, soporte y acento sin sobrecargar.',
      'WCAG 2.2 exige contraste mínimo 4.5:1 en texto normal y 3:1 en texto grande o iconos.',
      'No transmitas información crítica usando únicamente color: suma iconos o etiquetas.',
    ],
    miniGlossary: [
      {
        term: 'Matiz, saturación y luminosidad (HSL)',
        definition: 'Las tres propiedades básicas que describen cualquier color y permiten ajustar su legibilidad.',
      },
      {
        term: 'Relación de contraste WCAG',
        definition: 'Medida numérica (1:1 a 21:1) de la diferencia de luminancia entre texto y fondo.',
      },
      {
        term: 'Armonía complementaria',
        definition: 'Combinación de tonos opuestos en el círculo cromático que produce alto contraste visual.',
      },
    ],
    reflectionChallenge: {
      title: 'Audita una paleta en un verificador WCAG gratuito',
      prompt:
        'Elige 3 colores para un proyecto propio (fondo, texto y botón) y comprueba su contraste en WebAIM Contrast Checker antes de diseñar.',
      checklist: [
        'Verifiqué el ratio exacto entre texto y fondo (≥ 4.5:1).',
        'Comprobé el contraste del texto dentro del botón de acento.',
        'Ajusté la luminosidad si algún par quedó por debajo del umbral.',
      ],
    },
  },

  {
    id: 'AU-DS-101::05_MODULO_5',
    courseCode: 'NX-DS-101',
    officialAuCode: 'AU-DS-101',
    moduleDocKey: '05_MODULO_5',
    moduleNumber: 5,
    moduleTitle: 'Composición de Imágenes, Gráficos Vectoriales y Formatos de Exportación',
    pedagogicalType: 'Laboratorio de análisis',
    moduleFocus:
      'Distingue gráficos vectoriales vs. mapas de bits, modelos RGB vs. CMYK, resolución (PPI/DPI) y exportación sin pixelación según el destino.',
    visualSchema: {
      archetype: 'comparison_matrix',
      title: 'Guía técnica de formatos y salida: Pantalla vs. Impresión',
      subtitle: 'Toca cada tarjeta para confirmar formato, color y resolución correctos',
      caption: 'Exportar en el formato equivocado arruina un buen diseño al imprimirlo o subirlo a la web.',
      nodes: [
        {
          id: 'ds5-n1',
          tag: 'Vectorial',
          title: 'SVG y PDF vectorial',
          shortDesc: 'Escala infinita sin pixelar',
          detail: 'Basado en fórmulas matemáticas; ideal para logotipos, iconos e ilustraciones geométricas.',
          highlight: true,
        },
        {
          id: 'ds5-n2',
          tag: 'Mapa de bits',
          title: 'JPG, PNG y WebP',
          shortDesc: 'Compuesto por píxeles',
          detail: 'JPG/WebP para fotos livianas; PNG cuando necesitas fondo transparente o texto/gráficos nítidos.',
        },
        {
          id: 'ds5-n3',
          tag: 'Pantallas',
          title: 'RGB · 72–150 PPI',
          shortDesc: 'Luz emitida (web y redes)',
          detail: 'Trabaja en sRGB con dimensiones exactas en píxeles (ej. 1080×1350 o 1920×1080).',
        },
        {
          id: 'ds5-n4',
          tag: 'Imprenta',
          title: 'CMYK · 300 DPI + sangrado',
          shortDesc: 'Tinta sobre papel',
          detail: 'Requiere 300 DPI a tamaño real, perfil CMYK y 3 mm de sangrado para evitar bordes blancos al guillotinar.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'Una receta matemática para dibujar un círculo vs. un mosaico de azulejos pequeños',
      concept: 'Gráfico vectorial frente a mapa de bits (ráster)',
      everydayImage:
        'Si amplías un mosaico de azulejos al tamaño de un edificio, se ven los cuadritos (píxeles); si sigues la receta geométrica del círculo, queda nítido en cualquier tamaño.',
      explanation:
        'Por eso los logotipos siempre se construyen y guardan como vectores, mientras las fotografías se manejan como mapas de bits con resolución suficiente.',
      limitNote:
        'Límite de la analogía: una fotografía real con millones de matices de luz no puede convertirse fielmente a vector liviano; necesita mapa de bits optimizado.',
    },
    guidedCase: {
      title: 'Enviar una lona publicitaria de 2 metros a la imprenta',
      scenario: 'Un cliente necesita imprimir un banner grande con su logotipo y una fotografía.',
      wrongLabel: 'Mandar captura de pantalla en JPG pequeño',
      wrongExample: 'Tomar captura de WhatsApp de 600 px de ancho en RGB y enviarla para imprimir a 200 cm.',
      wrongWhy:
        'Al estirarse, el logotipo se pixela severamente y los colores fluorescentes de pantalla se apagan de forma imprevista en tinta.',
      rightLabel: 'Preparar archivo maestro con vector + salida correcta',
      rightExample:
        'Insertar logotipo en vector (SVG/PDF), fotografía en alta resolución, convertir a perfil de impresión con sangrado y exportar PDF de alta calidad.',
      rightWhy:
        'Garantiza bordes afilados, colores previsibles y cero retrasos en imprenta.',
    },
    activity: {
      kind: 'spot_error',
      activityId: 'lab-au-ds-101-m5',
      title: 'Inspección pre-exportación: Detecta el error técnico grave',
      instruction:
        'Revisa esta ficha técnica de entrega para un cliente y señala el error que arruinará el archivo final.',
      artifactTitle: 'Ficha de entrega técnica preparada antes de exportar',
      artifactExcerpt:
        '«1) Foto principal para Instagram: 1080×1350 px en RGB exportada como JPG al 85 %. 2) Logotipo oficial para web y futuras lonas: guardado únicamente como JPG de 250×250 px con fondo blanco pegado. 3) Volante para imprenta: PDF a 300 DPI con 3 mm de sangrado y fuentes incrustadas.»',
      options: [
        {
          id: 'ds5-e1',
          label: 'Exportar la fotografía de Instagram en 1080×1350 px RGB como JPG al 85 %.',
          isError: false,
          explanation: 'Es una configuración adecuada y ligera para fotografías en redes sociales.',
        },
        {
          id: 'ds5-e2',
          label: 'Guardar el logotipo oficial únicamente como JPG de 250×250 px con fondo blanco.',
          isError: true,
          explanation:
            '¡Exacto! Un logotipo debe entregarse en formato vectorial (SVG/PDF) y PNG transparente de alta resolución; un JPG diminuto se pixelará en cualquier uso grande y dejará un recuadro blanco.',
        },
        {
          id: 'ds5-e3',
          label: 'Exportar el volante de imprenta en PDF a 300 DPI con 3 mm de sangrado.',
          isError: false,
          explanation: 'Cumple las especificaciones profesionales estándar de preprensa.',
        },
      ],
    },
    visualSummary: [
      'Vectores (SVG/PDF) para logos e iconos; ráster (JPG/PNG/WebP) para fotos y texturas.',
      'RGB gobierna pantallas; CMYK y 300 DPI con sangrado gobiernan la impresión.',
      'Revisa siempre dimensiones reales, transparencia y peso antes de entregar.',
    ],
    miniGlossary: [
      {
        term: 'Sangrado (Bleed)',
        definition: 'Margen extra (usualmente 3 mm) que sobresale del corte final para evitar filos blancos al imprimir.',
      },
      {
        term: 'DPI / PPI',
        definition: 'Densidad de puntos por pulgada (impresión) o píxeles por pulgada (pantalla).',
      },
      {
        term: 'Canal alfa (Transparencia)',
        definition: 'Información que permite que un archivo PNG o SVG no tenga recuadro de fondo sólido.',
      },
    ],
    reflectionChallenge: {
      title: 'Checklist personal de exportación',
      prompt:
        'Anota en tu guía de trabajo qué formato entregarías para: (a) logo web, (b) foto de producto, (c) tarjeta de presentación impresa.',
      checklist: [
        'Elegí formato vectorial (SVG) para el logo web.',
        'Elegí JPG/WebP optimizado en RGB para la foto de producto.',
        'Indiqué PDF 300 DPI en CMYK con sangrado para la tarjeta impresa.',
      ],
    },
  },

  {
    id: 'AU-DS-101::06_MODULO_6',
    courseCode: 'NX-DS-101',
    officialAuCode: 'AU-DS-101',
    moduleDocKey: '06_MODULO_6',
    moduleNumber: 6,
    moduleTitle: 'Creación de Piezas Gráficas e Identidad Visual Básica',
    pedagogicalType: 'Práctica guiada',
    moduleFocus:
      'Integra logotipo, paleta, tipografía y plantillas en un mini sistema de identidad visual coherente adaptable a múltiples canales.',
    visualSchema: {
      archetype: 'explorable_flow',
      title: 'De una pieza suelta a un sistema de identidad visual básica',
      subtitle: 'Explora los 5 pasos para diseñar campañas consistentes sin empezar de cero cada vez',
      caption: 'La identidad visual no es solo un logo: es la repetición reconocible de color, tipografía, tono y estructura.',
      nodes: [
        {
          id: 'ds6-n1',
          tag: 'Paso 1',
          title: 'Brief y personalidad',
          shortDesc: '3 atributos de marca',
          detail: 'Define propósito, audiencia y 3 adjetivos claros (ej. técnico, sobrio, cercano).',
        },
        {
          id: 'ds6-n2',
          tag: 'Paso 2',
          title: 'Hoja de estilo',
          shortDesc: 'Logo + color + fuentes',
          detail: 'Reúne códigos HEX, 2 tipografías, versiones de logo (claro/oscuro) y reglas de margen.',
          highlight: true,
        },
        {
          id: 'ds6-n3',
          tag: 'Paso 3',
          title: 'Pieza maestra',
          shortDesc: 'Diseño base sólido',
          detail: 'Construye primero la pieza principal con jerarquía limpia antes de multiplicar variaciones.',
        },
        {
          id: 'ds6-n4',
          tag: 'Paso 4',
          title: 'Adaptación multicanal',
          shortDesc: '1:1, 9:16 y 16:9',
          detail: 'Recompone (no estires) la jerarquía para cada formato respetando zonas seguras de cada plataforma.',
          highlight: true,
        },
        {
          id: 'ds6-n5',
          tag: 'Paso 5',
          title: 'Control de calidad',
          shortDesc: 'Ortografía, contraste y peso',
          detail: 'Revisa en móvil real, valida ortografía, contraste WCAG y nomenclatura limpia de archivos.',
        },
      ],
    },
    analogy: {
      title: 'El uniforme y manual de señalización de una aerolínea vs. prendas sin relación',
      concept: 'Sistema de identidad visual coherente',
      everydayImage:
        'Reconoces la marca en el boleto, el mostrador, la app y el avión incluso antes de leer su nombre porque comparte paleta, tipografía y estilo.',
      explanation:
        'Crear una hoja de estilo ahorra tiempo en futuras piezas y construye confianza profesional ante tu audiencia.',
      limitNote:
        'Límite de la analogía: consistencia no significa rigidez aburrida; puedes variar composiciones y fotos mientras mantienes paleta, fuentes y ritmo.',
    },
    guidedCase: {
      title: 'Adaptar un anuncio de curso a publicación cuadrada (1:1) e historia vertical (9:16)',
      scenario: 'Debes publicar la misma campaña en feed e historias sin que se corte texto.',
      wrongLabel: 'Recortar o estirar la misma imagen cuadrada',
      wrongExample: 'Subir la imagen 1:1 a historia 9:16 dejando franjas vacías o pegar texto encima de donde aparece el botón «Enviar mensaje».',
      wrongWhy:
        'Desaprovecha el lienzo vertical y tapa información clave con los controles propios de la red social.',
      rightLabel: 'Re-maquetar respetando identidad y zonas seguras',
      rightExample:
        'Conservar los mismos colores, tipografías y logo, redistribuir los bloques en vertical y dejar libre el 15 % superior e inferior.',
      rightWhy:
        'Mantiene reconocimiento inmediato de marca y lectura impecable en ambos formatos.',
    },
    activity: {
      kind: 'sequence',
      activityId: 'lab-au-ds-101-m6',
      title: 'Ordena el flujo profesional de creación de una campaña con identidad visual',
      instruction:
        'Organiza los 5 pasos desde la definición inicial hasta la exportación final controlada.',
      steps: [
        { id: 'ds6-s1', text: 'Definir el brief: mensaje clave, audiencia y canales donde vivirá la campaña.' },
        { id: 'ds6-s2', text: 'Fijar el mini tablero de identidad (logo, paleta 60-30-10 auditada y 2 tipografías).' },
        { id: 'ds6-s3', text: 'Maquetar la pieza maestra verificando retícula, proximidad y jerarquía en 3 niveles.' },
        { id: 'ds6-s4', text: 'Re-maquetar la pieza a los formatos secundarios respetando zonas seguras sin deformar elementos.' },
        { id: 'ds6-s5', text: 'Ejecutar control de calidad final (ortografía, contraste en móvil y formatos de exportación).' },
      ],
      successExplanation:
        'Excelente: definir el sistema antes de multiplicar piezas asegura coherencia y reduce retrabajo.',
      retryHint:
        'Recuerda: primero se aclara el brief y la hoja de estilo, luego la pieza maestra, después las adaptaciones y al cierre el control de calidad.',
    },
    visualSummary: [
      'Un mini tablero de identidad (logo, colores HEX, 2 fuentes) unifica toda tu comunicación.',
      'Adaptar formatos significa re-maquetar con zonas seguras, nunca estirar ni recortar a ciegas.',
      'El control de calidad final (ortografía + móvil + contraste) evita errores públicos costosos.',
    ],
    miniGlossary: [
      {
        term: 'Tablero de identidad (Style Tile)',
        definition: 'Hoja resumen con paleta, tipografías, versiones de logo y ejemplos de uso de una marca.',
      },
      {
        term: 'Zona segura (Safe Zone)',
        definition: 'Área interior de un formato digital que no queda cubierta por botones o encabezados de la app.',
      },
      {
        term: 'Pieza maestra',
        definition: 'Diseño principal aprobado que sirve de referencia visual para adaptar el resto de formatos.',
      },
    ],
    reflectionChallenge: {
      title: 'Mini tablero de 1 página para tu proyecto personal',
      prompt:
        'Reúne en una sola diapositiva tus 3 colores HEX, tus 2 fuentes gratuitas y una regla de uso de margen para reutilizar en futuras piezas.',
      checklist: [
        'Incluí códigos HEX exactos y proporción 60-30-10.',
        'Definí fuente de título y fuente de cuerpo.',
        'Probé una adaptación vertical respetando zonas seguras.',
      ],
    },
  },

  // =========================================================================
  // AU-MP-101 — Creación de Videos Digitales desde Cero (6 módulos)
  // =========================================================================
  {
    id: 'AU-MP-101::01_MODULO_1',
    courseCode: 'NX-MP-101',
    officialAuCode: 'AU-MP-101',
    moduleDocKey: '01_MODULO_1',
    moduleNumber: 1,
    moduleTitle: 'Fundamentos de Comunicación y Lenguaje Audiovisual',
    pedagogicalType: 'Laboratorio de análisis',
    moduleFocus:
      'Aprende a elegir planos audiovisuales (general, medio, primer plano, detalle) y estructura narrativa para comunicar emociones e ideas con intención.',
    visualSchema: {
      archetype: 'comparison_matrix',
      title: 'Escala de planos y su intención narrativa',
      subtitle: 'Toca cada plano para descubrir qué comunica mejor al espectador',
      caption: 'Cambiar de plano no es capricho estético: cada distancia acerca o aleja al público emocionalmente.',
      nodes: [
        {
          id: 'mp1-n1',
          tag: 'PG · Plano General',
          title: 'Ubica el espacio',
          shortDesc: 'Contexto y entorno',
          detail: 'Muestra el escenario completo para orientar al espectador sobre dónde ocurre la acción.',
        },
        {
          id: 'mp1-n2',
          tag: 'PM · Plano Medio',
          title: 'Conversa y explica',
          shortDesc: 'Cintura hacia arriba',
          detail: 'Equilibra expresión facial y lenguaje de manos; es el estándar más cómodo para videos educativos.',
          highlight: true,
        },
        {
          id: 'mp1-n3',
          tag: 'PP · Primer Plano',
          title: 'Enfatiza emoción',
          shortDesc: 'Rostro y hombros',
          detail: 'Crea cercanía íntima y destaca una frase clave o reacción emocional del hablante.',
        },
        {
          id: 'mp1-n4',
          tag: 'PD · Plano Detalle',
          title: 'Muestra la evidencia',
          shortDesc: 'Objeto o gesto clave',
          detail: 'Aísla un ingrediente, botón, herramienta o trazo para que el espectador vea exactamente cómo se hace.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'Escribir un cuento alternando párrafos descriptivos, diálogos y frases cortas de impacto',
      concept: 'Gramática audiovisual (planos como frases)',
      everydayImage:
        'Un video grabado en un solo plano fijo lejano equivale a leer un texto sin signos de puntuación ni énfasis.',
      explanation:
        'Cada tipo de plano equivale a una oración visual distinta: abrir con contexto, explicar de frente y acercarte al detalle sostiene la atención.',
      limitNote:
        'Límite de la analogía: cambiar de plano demasiado rápido sin motivo también cansa; cada corte debe responder a una intención clara.',
    },
    guidedCase: {
      title: 'Tutorial de 60 segundos sobre cómo preparar café de prensa francesa',
      scenario: 'Quieres explicar el método de forma amena y fácil de seguir.',
      wrongLabel: 'Un único plano lejano durante todo el minuto',
      wrongExample: 'Dejar la cámara a 3 metros mostrando toda la cocina mientras viertes agua sin acercar nunca el molido ni el émbolo.',
      wrongWhy:
        'El espectador no distingue el grosor del café ni la cantidad de agua; pierde interés a los 10 segundos.',
      rightLabel: 'Secuencia intencional de 3 planos',
      rightExample:
        'Abrir en Plano Medio saludando y mostrando el objetivo (5 s), insertar Planos Detalle del molido y vertido (35 s), y cerrar en Primer Plano probando el resultado (20 s).',
      rightWhy:
        'Combina cercanía humana con claridad demostrativa en cada momento clave.',
    },
    activity: {
      kind: 'match_pairs',
      activityId: 'lab-au-mp-101-m1',
      title: 'Conecta cada tipo de plano con el momento narrativo exacto',
      instruction:
        'Selecciona un plano a la izquierda y emparéjalo con la escena donde cumple mejor su función a la derecha.',
      leftHeading: 'Tipo de plano audiovisual',
      rightHeading: 'Momento ideal de uso',
      pairs: [
        {
          id: 'mp1-p1',
          left: 'Plano General (PG)',
          right: 'Mostrar el taller completo al inicio para situar al espectador en el lugar.',
          explanation: 'El Plano General establece geografía, ambiente y escala antes de acercarse.',
        },
        {
          id: 'mp1-p2',
          left: 'Plano Medio (PM)',
          right: 'Presentar los 3 pasos principales hablando a cámara mientras gesticulas naturalmente.',
          explanation: 'Permite ver rostro y manos con distancia natural de conversación.',
        },
        {
          id: 'mp1-p3',
          left: 'Primer Plano (PP)',
          right: 'Subrayar la conclusión emotiva o una advertencia importante mirando directo al lente.',
          explanation: 'Aumenta la conexión íntima y enfoca toda la atención en la expresión.',
        },
        {
          id: 'mp1-p4',
          left: 'Plano Detalle (PD)',
          right: 'Enseñar exactamente dónde se conecta el cable del micrófono en el adaptador.',
          explanation: 'Elimina distracciones y muestra con total nitidez una acción manual precisa.',
        },
      ],
    },
    visualSummary: [
      'El lenguaje audiovisual comunica con encuadres, planos y ritmo, no solo con palabras.',
      'Alternar Plano General, Plano Medio, Primer Plano y Detalle hace más claro y dinámico cualquier video.',
      'Todo buen video responde desde el inicio a tres preguntas: qué veré, para quién es y por qué importa.',
    ],
    miniGlossary: [
      {
        term: 'Plano (Shot)',
        definition: 'Unidad mínima audiovisual capturada entre el inicio y el corte de una grabación.',
      },
      {
        term: 'B-roll (Planos de apoyo)',
        definition: 'Tomas complementarias que ilustran lo que dice la voz y ocultan cortes de edición.',
      },
      {
        term: 'Gancho (Hook)',
        definition: 'Primeros 3 a 5 segundos diseñados para despertar curiosidad real sin engaños.',
      },
    ],
    reflectionChallenge: {
      title: 'Desarma 30 segundos de un video que admires',
      prompt:
        'Mira sin sonido los primeros 30 segundos de un video educativo en YouTube y anota cuántos cambios de plano usa y qué función cumple cada uno.',
      checklist: [
        'Identifiqué al menos 3 tipos de plano distintos.',
        'Noté cómo los planos de apoyo (B-roll) aclaran lo que se explica.',
        'Detecté cómo capta la atención en los primeros 5 segundos.',
      ],
    },
  },

  {
    id: 'AU-MP-101::02_MODULO_2',
    courseCode: 'NX-MP-101',
    officialAuCode: 'AU-MP-101',
    moduleDocKey: '02_MODULO_2',
    moduleNumber: 2,
    moduleTitle: 'De la Idea al Plan de Rodaje (Preproducción)',
    pedagogicalType: 'Taller de construcción',
    moduleFocus:
      'Convierte una idea suelta en un guion de dos columnas (VIDEO / AUDIO), storyboard sencillo y lista de tomas antes de encender la cámara.',
    visualSchema: {
      archetype: 'canvas_grid',
      title: 'Kit de preproducción en una hoja',
      subtitle: 'Toca cada documento para ver qué problema ahorra durante el rodaje',
      caption: 'Cinco minutos de preproducción ahorran una hora de tomas repetidas y caos en edición.',
      nodes: [
        {
          id: 'mp2-n1',
          tag: '1. Premisa',
          title: 'Objetivo en 1 frase',
          shortDesc: 'Audiencia + promesa',
          detail: 'Define exactamente qué sabrá o sentirá el espectador al terminar el video.',
        },
        {
          id: 'mp2-n2',
          tag: '2. Guion 2 columnas',
          title: 'VIDEO | AUDIO',
          shortDesc: 'Sincronía previa',
          detail: 'A la izquierda qué plano/texto se ve; a la derecha qué se dice y qué música o sonido suena.',
          highlight: true,
        },
        {
          id: 'mp2-n3',
          tag: '3. Storyboard',
          title: 'Viñetas rápidas',
          shortDesc: 'Dibujos simples (palitos)',
          detail: 'No requiere saber dibujar: basta ubicar encuadre, sujeto y dirección de movimiento.',
        },
        {
          id: 'mp2-n4',
          tag: '4. Shot List',
          title: 'Lista de tomas y equipo',
          shortDesc: 'Batería, luz y espacio',
          detail: 'Agrupa tomas por lugar e iluminación para grabar en orden eficiente sin olvidar ningún B-roll.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'Ir al supermercado con lista ordenada por pasillos vs. improvisar con hambre',
      concept: 'Guion técnico y lista de tomas (Shot List)',
      everydayImage:
        'Sin lista olvidas ingredientes básicos y das vueltas innecesarias; con lista agrupada terminas en la mitad del tiempo con todo lo necesario.',
      explanation:
        'En video, olvidar grabar dos tomas de apoyo obliga a volver a montar luces y vestuario otro día.',
      limitNote:
        'Límite de la analogía: durante un rodaje documental pueden surgir momentos espontáneos valiosos; el plan es un piso seguro, no una camisa de fuerza.',
    },
    guidedCase: {
      title: 'Planear un micro-video de 45 segundos sobre ahorro de agua',
      scenario: 'Tienes solo 30 minutos de luz natural para grabar en casa.',
      wrongLabel: 'Encender cámara y hablar sin guía',
      wrongExample: 'Improvisar 4 minutos llenos de muletillas («este…», «eh…») sin prever qué tomas ilustrarán los consejos.',
      wrongWhy:
        'El video se vuelve largo, repetitivo y termina siendo una cabeza parlante sin ritmo visual.',
      rightLabel: 'Guion de 2 columnas con 4 bloques cronometrados',
      rightExample:
        'Bloque 1 (5 s, Gancho + PD llave goteando), Bloque 2–3 (30 s, 2 consejos en PM + B-roll), Bloque 4 (10 s, cierre y acción).',
      rightWhy:
        'Grabas exacto lo necesario en 15 minutos y editas con fluidez inmediata.',
    },
    activity: {
      kind: 'builder',
      activityId: 'lab-au-mp-101-m2',
      title: 'Constructor de guion de 2 columnas y storyboard express',
      instruction:
        'Elige las mejores piezas para armar la preproducción de un video instructivo de 60 segundos.',
      outputLabel: 'Plan de guion y rodaje armado',
      slots: [
        {
          id: 'mp2-slot-hook',
          label: '1. Apertura (0–5 segundos)',
          options: [
            {
              id: 'mp2-h-weak',
              label: 'Saludo largo sin tema claro',
              snippet: 'AUDIO: «Hola chicos, bienvenidos a otro video más, hoy quería platicarles algo...» | VIDEO: Plano fijo vacío.',
              quality: 'weak',
              feedback: 'Demasiado lento: la mayoría de espectadores abandona antes de saber de qué trata el video.',
            },
            {
              id: 'mp2-h-strong',
              label: 'Gancho concreto + plano visual inmediato',
              snippet:
                'AUDIO: «Si tus fotos salen borrosas en interiores, ajusta estos 2 ajustes en 30 segundos.» | VIDEO: PM directo + PD lente limpio.',
              quality: 'strong',
              feedback: 'Excelente: comunica valor inmediato y sincroniza imagen y voz desde el segundo 1.',
            },
          ],
        },
        {
          id: 'mp2-slot-broll',
          label: '2. Planeación de tomas de apoyo (B-roll)',
          options: [
            {
              id: 'mp2-b-weak',
              label: 'Improvisar tomas después en edición',
              snippet: 'Sin lista de B-roll; grabar únicamente rostro hablando frente a cámara.',
              quality: 'weak',
              feedback: 'Te deja sin recursos visuales para mostrar ejemplos ni cubrir cortes de respiración.',
            },
            {
              id: 'mp2-b-strong',
              label: 'Lista de 3 planos detalle agrupados',
              snippet:
                'SHOT LIST: 1) PD limpiando lente, 2) PD tocando enfoque en pantalla, 3) Comparativa foto antes/después.',
              quality: 'strong',
              feedback: 'Excelente: asegura claridad demostrativa y agiliza mucho la edición.',
            },
          ],
        },
        {
          id: 'mp2-slot-check',
          label: '3. Verificación previa al rodaje',
          options: [
            {
              id: 'mp2-c-weak',
              label: 'Grabar de corrido sin prueba técnica',
              snippet: 'Presionar REC sin probar audio ni espacio libre en memoria.',
              quality: 'weak',
              feedback: 'Alto riesgo de descubrir al final que el audio estaba saturado o se cortó por falta de espacio.',
            },
            {
              id: 'mp2-c-strong',
              label: 'Prueba de 10 segundos antes de rodar',
              snippet:
                'Checklist: modo avión, lente limpio, memoria libre, batería > 50 % y clip de prueba de 10 s revisado con audífonos.',
              quality: 'strong',
              feedback: 'Excelente: una prueba de 10 segundos previene el 90 % de desastres técnicos.',
            },
          ],
        },
      ],
      strongSynthesisNote:
        'Tu preproducción combina gancho directo, columnas VIDEO/AUDIO coordinadas, B-roll planificado y prueba técnica previa.',
      rubricCriteria: [
        'Los primeros 5 segundos dejan claro qué aprenderá el espectador.',
        'Cada bloque de audio tiene asignado su plano o B-roll correspondiente.',
        'Incluye lista de verificación técnica antes de grabar.',
      ],
    },
    visualSummary: [
      'El guion de dos columnas coordina lo que se ve (VIDEO) y lo que se escucha (AUDIO).',
      'Un storyboard con dibujos sencillos evita improvisaciones y tomas faltantes.',
      'Hacer una prueba grabada de 10 segundos antes del rodaje protege tu tiempo.',
    ],
    miniGlossary: [
      {
        term: 'Guion de dos columnas',
        definition: 'Formato técnico que alinea descripciones visuales a la izquierda y texto/sonido a la derecha.',
      },
      {
        term: 'Storyboard',
        definition: 'Secuencia de viñetas dibujadas que previsualizan encuadre, orden y acción de cada toma.',
      },
      {
        term: 'Shot List',
        definition: 'Lista operativa de todas las tomas necesarias ordenadas para grabar eficientemente.',
      },
    ],
    reflectionChallenge: {
      title: 'Dibuja un storyboard de 4 cuadros',
      prompt:
        'Toma una hoja, divídela en 4 rectángulos y boceta (con figuras simples) un video de 30 segundos explicando algo que sabes hacer bien.',
      checklist: [
        'Indiqué el tipo de plano (PG, PM, PP o PD) en cada cuadro.',
        'Anoté la frase clave o sonido debajo de cada viñeta.',
        'Estimé la duración aproximada de cada bloque.',
      ],
    },
  },

  {
    id: 'AU-MP-101::03_MODULO_3',
    courseCode: 'NX-MP-101',
    officialAuCode: 'AU-MP-101',
    moduleDocKey: '03_MODULO_3',
    moduleNumber: 3,
    moduleTitle: 'Encuadre, Composición y Movimientos de Cámara',
    pedagogicalType: 'Laboratorio de análisis',
    moduleFocus:
      'Aplica regla de los tercios, aire correcto sobre la cabeza (headroom), altura de lente y movimientos de cámara justificados con estabilidad.',
    visualSchema: {
      archetype: 'canvas_grid',
      title: 'Reglas esenciales de encuadre estable',
      subtitle: 'Toca cada principio para evitar los errores más visibles al grabar con celular',
      caption: 'Una toma estable y bien encuadrada luce inmediatamente más profesional que una cámara cara mal acomodada.',
      nodes: [
        {
          id: 'mp3-n1',
          tag: 'Regla 1',
          title: 'Regla de los tercios',
          shortDesc: 'Ojos en tercio superior',
          detail: 'Activa la cuadrícula 3×3 en tu cámara y alinea los ojos del sujeto cerca de la línea horizontal superior.',
          highlight: true,
        },
        {
          id: 'mp3-n2',
          tag: 'Regla 2',
          title: 'Aire justo (Headroom)',
          shortDesc: 'Ni cortado ni hundido',
          detail: 'Evita dejar medio techo vacío arriba de la cabeza y evita cortar el mentón o la coronilla.',
        },
        {
          id: 'mp3-n3',
          tag: 'Regla 3',
          title: 'Altura de ojos',
          shortDesc: 'Ángulo neutro natural',
          detail: 'Coloca el celular a la altura de tus ojos (sobre libros o trípode); grabar desde abajo distorsiona y resta naturalidad.',
          highlight: true,
        },
        {
          id: 'mp3-n4',
          tag: 'Regla 4',
          title: 'Movimiento motivado',
          shortDesc: 'Estabilidad primero',
          detail: 'Un plano fijo bien compuesto supera siempre a un paneo tembloroso sin propósito narrativo.',
        },
      ],
    },
    analogy: {
      title: 'Enmarcar una fotografía en un portarretratos centrado a la vista vs. pegarla chueca en una esquina',
      concept: 'Encuadre, horizonte nivelado y headroom',
      everydayImage:
        'Si el cuadro está inclinado y sobra la mitad del marco arriba, el ojo se distrae con el defecto en vez de ver el retrato.',
      explanation:
        'Nivelar el horizonte, controlar el fondo y ubicar los ojos en el tercio superior hace que el espectador se concentre en tu mensaje.',
      limitNote:
        'Límite de la analogía: en video el sujeto se mueve; deja «aire de mirada» (espacio hacia el lado donde mira o camina la persona).',
    },
    guidedCase: {
      title: 'Entrevista breve grabada con smartphone en una oficina',
      scenario: 'Debes grabar a una emprendedora hablando de su proyecto durante 2 minutos.',
      wrongLabel: 'Cámara en mano desde abajo y techo vacío',
      wrongExample: 'Sostener el teléfono a la altura del pecho apuntando hacia arriba, con el rostro en la mitad inferior y una lámpara del techo cortando la cabeza.',
      wrongWhy:
        'Produce temblor constante, ángulo poco favorecedor y exceso de aire muerto arriba.',
      rightLabel: 'Trípode o base estable a altura de ojos + fondo con profundidad',
      rightExample:
        'Apoyar el celular a la altura de los ojos, cuadrícula 3×3 activa, ojos en tercio superior, separada 1.5 m de la pared del fondo.',
      rightWhy:
        'Aporta profundidad visual, estabilidad total y encuadre equilibrado sin costo adicional.',
    },
    activity: {
      kind: 'spot_error',
      activityId: 'lab-au-mp-101-m3',
      title: 'Auditoría de encuadre: Encuentra el fallo de composición en cámara',
      instruction:
        'Lee la descripción de esta grabación y detecta el conjunto de errores que arruinan la composición.',
      artifactTitle: 'Reporte de configuración de cámara en rodaje educativo',
      artifactExcerpt:
        '«1) Se activó la cuadrícula 3×3 y se limpió el lente antes de grabar. 2) El teléfono se dejó apoyado sobre el escritorio apuntando hacia arriba (contrapicado pronunciado), con la cabeza del docente en la parte inferior del cuadro y un paneo rápido de lado a lado mientras habla. 3) Se separó al docente un metro y medio de la pared para generar profundidad.»',
      options: [
        {
          id: 'mp3-e1',
          label: 'Activar la cuadrícula 3×3 y limpiar el lente antes de empezar.',
          isError: false,
          explanation: 'Es un hábito básico excelente para cuidar nitidez y regla de tercios.',
        },
        {
          id: 'mp3-e2',
          label: 'Grabar en contrapicado desde el escritorio con exceso de aire arriba y paneo rápido innecesario.',
          isError: true,
          explanation:
            '¡Correcto! La cámara debe estar a la altura de los ojos con ojos en el tercio superior y estable; el movimiento sin motivación marea y distrae.',
        },
        {
          id: 'mp3-e3',
          label: 'Separar al sujeto 1.5 metros de la pared trasera.',
          isError: false,
          explanation: 'Separar sujeto y fondo evita sombras duras pegadas a la pared y mejora la estética.',
        },
      ],
    },
    visualSummary: [
      'Ubica los ojos cerca de la línea del tercio superior y cuida el aire sobre la cabeza.',
      'Mantén el lente a la altura de los ojos con apoyo firme (trípode o pila de libros).',
      'Mueve la cámara solo cuando el movimiento revele información o siga una acción real.',
    ],
    miniGlossary: [
      {
        term: 'Headroom (Aire superior)',
        definition: 'Espacio equilibrado entre la parte superior de la cabeza del sujeto y el borde superior del cuadro.',
      },
      {
        term: 'Paneo (Pan)',
        definition: 'Giro horizontal suave de la cámara sobre su propio eje para mostrar un espacio o seguir un desplazamiento.',
      },
      {
        term: 'Aire de mirada (Lead room)',
        definition: 'Espacio libre hacia el lado al que mira o se desplaza una persona dentro del encuadre.',
      },
    ],
    reflectionChallenge: {
      title: 'Prueba comparativa de 2 encuadres con tu celular',
      prompt:
        'Graba 5 segundos con el teléfono sobre la mesa y luego 5 segundos elevándolo a la altura de tus ojos con la cuadrícula 3×3 activada. Compara ambos clips.',
      checklist: [
        'Activé la cuadrícula 3×3 en los ajustes de cámara.',
        'Alineé mis ojos en el tercio superior sin cortar la cabeza.',
        'Revisé que ningún objeto del fondo «salga» detrás de mi cabeza.',
      ],
    },
  },

  {
    id: 'AU-MP-101::04_MODULO_4',
    courseCode: 'NX-MP-101',
    officialAuCode: 'AU-MP-101',
    moduleDocKey: '04_MODULO_4',
    moduleNumber: 4,
    moduleTitle: 'Iluminación, Sonido y Grabación con Dispositivos Disponibles',
    pedagogicalType: 'Simulación aplicada',
    moduleFocus:
      'Resuelve problemas reales de contraluz, sombras duras, eco y ruido ambiental aprovechando luz natural y acústica doméstica sin equipo costoso.',
    visualSchema: {
      archetype: 'layered_architecture',
      title: 'Prioridad técnica real en grabación con celular',
      subtitle: 'Haz clic en cada capa para ver qué impacta más la percepción de calidad',
      caption: 'La audiencia perdona una imagen modesta, pero abandona en segundos si el audio retumba o no se entiende.',
      nodes: [
        {
          id: 'mp4-n1',
          tag: 'Prioridad 1 · Audio',
          title: 'Voz cercana y clara',
          shortDesc: 'Distancia + acústica',
          detail: 'Acércate al micrófono (o usa manos libres/solapa) y graba en cuartos con cortinas, alfombras o cojines que absorban eco.',
          highlight: true,
        },
        {
          id: 'mp4-n2',
          tag: 'Prioridad 2 · Luz',
          title: 'Luz suave frontal a 45°',
          shortDesc: 'Ventana frente a ti',
          detail: 'Colócate frente a una ventana con cortina traslúcida en lugar de darle la espalda (evita contraluz oscuro).',
          highlight: true,
        },
        {
          id: 'mp4-n3',
          tag: 'Prioridad 3 · Exposición',
          title: 'Bloquear enfoque y luz (AE/AF)',
          shortDesc: 'Sin parpadeos',
          detail: 'Mantén pulsado tu rostro en pantalla para fijar exposición y evitar cambios bruscos de brillo al moverte.',
        },
        {
          id: 'mp4-n4',
          tag: 'Prioridad 4 · Respaldo',
          title: 'Silencio base y doble toma',
          shortDesc: 'Seguridad en rodaje',
          detail: 'Apaga ventiladores ruidosos, graba 5 segundos de silencio ambiente y repite frases clave si hubo ruido externo.',
        },
      ],
    },
    analogy: {
      title: 'Hablar en un baño vacío con azulejos vs. conversar en una sala con cortinas y sillones',
      concept: 'Reverberación acústica y absorción de eco',
      everydayImage:
        'Las superficies duras y vacías rebotan tu voz como pelota contra la pared; las telas y muebles blandos absorben esos rebotes.',
      explanation:
        'Elegir una habitación con muebles o colgar una cobija fuera de cuadro mejora tu audio mucho más que cualquier filtro mágico posterior.',
      limitNote:
        'Límite de la analogía: el ruido exterior continuo (tráfico, obra) requiere además elegir horario tranquilo y acercar el micrófono a la boca.',
    },
    guidedCase: {
      title: 'Grabar una clase en un cuarto pequeño con una sola ventana',
      scenario: 'Es mediodía, hay mucha luz por la ventana y el cuarto tiene poco mobiliario.',
      wrongLabel: 'Sentarte de espaldas a la ventana con cámara a 2 metros',
      wrongExample: 'La ventana queda detrás de ti quemando el fondo en blanco, tu cara queda oscura y el micrófono a 2 m capta eco fuerte.',
      wrongWhy:
        'El contraluz y la distancia al micrófono arruinan imagen y sonido al mismo tiempo.',
      rightLabel: 'Girar el escritorio mirando hacia la ventana con cortina difusora',
      rightExample:
        'Ventana frente a ti (45°) suavizada con cortina blanca, celular a 70 cm o micrófono cercano, ventilador apagado y cojines fuera de cámara.',
      rightWhy:
        'Logra piel iluminada suavemente y voz limpia con cero inversión adicional.',
    },
    activity: {
      kind: 'decision_sim',
      activityId: 'lab-au-mp-101-m4',
      title: 'Simulación de rodaje doméstico: Resuelve contraluz y eco sin gastar dinero',
      purpose: 'Tomar la decisión técnica más efectiva usando solo recursos disponibles en casa.',
      scenario:
        'Vas a grabar tu proyecto de video hoy a las 11:00 a. m. En tu prueba de 10 segundos notas dos fallos: tu rostro se ve en sombra porque tienes la ventana detrás, y tu voz suena con eco porque estás en un cuarto vacío con el celular a 2 metros. ¿Qué haces?',
      choices: [
        {
          id: 'mp4-c1',
          label: 'Grabar así para terminar rápido y confiar en que un filtro de edición arreglará la luz y el eco.',
          isOptimal: false,
          consequence: 'Imagen con ruido digital al subir brillo y voz metálica artificial difícil de escuchar.',
          feedback:
            'Ningún filtro gratuito recupera un rostro subexpuesto ni elimina limpiamente un eco fuerte grabado desde lejos.',
        },
        {
          id: 'mp4-c2',
          label: 'Girar tu posición para que la ventana quede frente a ti a 45° con cortina suave, acercar el micrófono/celular y grabar en un espacio con telas o cortinas.',
          isOptimal: true,
          consequence: 'Rostro bien iluminado con luz suave natural y voz nítida y presente.',
          feedback:
            '¡Decisión óptima! Reubicar respecto a la luz natural y acercar la captura de audio en un espacio con absorción resuelve ambos problemas de raíz.',
        },
        {
          id: 'mp4-c3',
          label: 'Encender el flash LED del teléfono a máxima potencia sin moverte de la ventana.',
          isOptimal: false,
          consequence: 'Brillos duros molestos en la cara, fondo quemado y el eco sigue idéntico.',
          feedback:
            'El flash directo crea luz dura poco favorecedora y no corrige el problema principal del eco.',
        },
      ],
    },
    visualSummary: [
      'El audio limpio pesa tanto o más que la resolución de video en la retención del público.',
      'La luz natural de una ventana frente a ti (difuminada con cortina) supera muchas lámparas baratas.',
      'Bloquear enfoque y exposición (AE/AF) evita parpadeos molestos de brillo durante la toma.',
    ],
    miniGlossary: [
      {
        term: 'Contraluz',
        definition: 'Situación donde la fuente principal de luz está detrás del sujeto, oscureciendo su rostro.',
      },
      {
        term: 'Luz difusa (suave)',
        definition: 'Iluminación filtrada por una cortina o superficie amplia que reduce sombras duras en el rostro.',
      },
      {
        term: 'Reverberación (eco)',
        definition: 'Rebote persistente del sonido en paredes vacías que resta claridad a la voz.',
      },
    ],
    reflectionChallenge: {
      title: 'Test de 15 segundos de luz y voz',
      prompt:
        'Graba 15 segundos frente a una ventana con cortina y escúchalo con audífonos. Identifica un ruido de fondo que no habías notado sin audífonos.',
      checklist: [
        'Coloque la fuente principal de luz al frente o a 45°, nunca detrás.',
        'Escuché la prueba con audífonos antes de grabar la toma definitiva.',
        'Apagué o reduje una fuente de ruido constante (ventilador, ventana abierta).',
      ],
    },
  },

  {
    id: 'AU-MP-101::05_MODULO_5',
    courseCode: 'NX-MP-101',
    officialAuCode: 'AU-MP-101',
    moduleDocKey: '05_MODULO_5',
    moduleNumber: 5,
    moduleTitle: 'Organización de Material, Edición y Montaje Narrativo',
    pedagogicalType: 'Práctica guiada',
    moduleFocus:
      'Aplica un flujo ordenado de edición (carpetas → corte grueso → ritmo y B-roll → textos/continuidad) para editar rápido sin perder archivos ni ritmo.',
    visualSchema: {
      archetype: 'explorable_flow',
      title: 'Flujo profesional en la línea de tiempo (Timeline)',
      subtitle: 'Toca cada etapa de edición para seguir el orden que evita retrabajos',
      caption: 'No añadas efectos, música ni subtítulos antes de tener cerrado el corte narrativo de la historia.',
      nodes: [
        {
          id: 'mp5-n1',
          tag: '1. Ingesta',
          title: 'Carpetas ordenadas',
          shortDesc: '01_Video · 02_Audio · 03_Graficos',
          detail: 'Respalda tus clips y sepáralos por tipo antes de importar para evitar archivos «offline» o perdidos.',
        },
        {
          id: 'mp5-n2',
          tag: '2. Corte grueso',
          title: 'Ensamblar la historia',
          shortDesc: 'Quitar silencios y errores',
          detail: 'Recorta pausas muertas, tomas fallidas y repeticiones hasta que el mensaje fluya de principio a fin.',
          highlight: true,
        },
        {
          id: 'mp5-n3',
          tag: '3. Corte fino + B-roll',
          title: 'Ritmo visual y cortes J/L',
          shortDesc: 'Dinamismo limpio',
          detail: 'Inserta planos de apoyo sobre cortes bruscos y cuida que el ritmo respire sin abusar de transiciones.',
          highlight: true,
        },
        {
          id: 'mp5-n4',
          tag: '4. Gráficos y revisión',
          title: 'Títulos y continuidad',
          shortDesc: 'Ver completo sin pausar',
          detail: 'Añade rótulos sobrios, revisa saltos bruscos de imagen o audio y verifica el ritmo total de corrido.',
        },
      ],
    },
    analogy: {
      title: 'Construir una casa poniendo primero muros y techo antes de pintar y colgar cuadros',
      concept: 'Corte grueso antes de efectos y pulido',
      everydayImage:
        'Si pintas y decoras una pared que después decides derribar, pierdes todo ese trabajo.',
      explanation:
        'En edición, ajustar títulos y música antes de cerrar la estructura de cortes obliga a rehacer sincronizaciones una y otra vez.',
      limitNote:
        'Límite de la analogía: en videos musicales sincronizados al ritmo, la pista musical guía los cortes desde el inicio; en videos educativos manda primero la voz.',
    },
    guidedCase: {
      title: 'Montaje de un video explicativo de 2 minutos en CapCut o DaVinci Resolve',
      scenario: 'Tienes 14 clips de cámara, 8 clips de B-roll y una pista musical.',
      wrongLabel: 'Poner efectos y transiciones desde el primer clip',
      wrongExample: 'Aplicar zoom giratorio, subtítulos animados y música al clip 1 antes siquiera de seleccionar cuáles son las mejores tomas.',
      wrongWhy:
        'Al darte cuenta de que el clip 1 sobraba o estaba repetido en el clip 6, pierdes 40 minutos de trabajo.',
      rightLabel: 'Trabajar por capas secuenciales limpias',
      rightExample:
        'Ordenar carpetas → armar solo pista A-roll (voz/historia) → cubrir cortes con B-roll → sumar subtítulos y mezcla de audio al final.',
      rightWhy:
        'Reduce el tiempo de edición a la mitad y garantiza coherencia narrativa.',
    },
    activity: {
      kind: 'sequence',
      activityId: 'lab-au-mp-101-m5',
      title: 'Ordena las 5 fases de un montaje audiovisual limpio',
      instruction:
        'Coloca cada tarea en la secuencia que evita retrabajos en la línea de tiempo.',
      steps: [
        { id: 'mp5-s1', text: 'Respaldar clips y organizarlos en carpetas (A-roll, B-roll, Audio, Gráficos).' },
        { id: 'mp5-s2', text: 'Hacer el corte grueso: elegir mejores tomas y eliminar pausas largas y errores.' },
        { id: 'mp5-s3', text: 'Añadir planos de apoyo (B-roll) y ajustar el ritmo con cortes limpios (sin exceso de efectos).' },
        { id: 'mp5-s4', text: 'Agregar títulos sobrios, subtítulos legibles y nivelar música debajo de la voz.' },
        { id: 'mp5-s5', text: 'Ver el video completo de principio a fin con audífonos para detectar fallos de continuidad.' },
      ],
      successExplanation:
        'Perfecto: organizar primero y cerrar la narrativa antes de pulir gráficos y audio es el estándar de edición profesional.',
      retryHint:
        'Verifica qué paso protege tus archivos al inicio y por qué los subtítulos y la revisión final van después del corte narrativo.',
    },
    visualSummary: [
      'Organiza carpetas antes de abrir el editor para no romper vínculos de archivos.',
      'El corte directo limpio funciona mejor que abusar de transiciones llamativas.',
      'Los planos B-roll ilustran la explicación y disimulan cortes de edición.',
    ],
    miniGlossary: [
      {
        term: 'Corte grueso (Rough Cut)',
        definition: 'Primera versión ensamblada donde se define estructura y orden narrativo sin efectos finales.',
      },
      {
        term: 'A-roll',
        definition: 'Grabación principal que conduce la historia (normalmente persona hablando o narración central).',
      },
      {
        term: 'Corte J / Corte L',
        definition: 'Técnica donde el audio de la siguiente escena entra antes (J) o continúa después (L) del corte de imagen.',
      },
    ],
    reflectionChallenge: {
      title: 'Crea tu estructura fija de carpetas de proyecto',
      prompt:
        'Crea hoy en tu computadora o teléfono una carpeta plantilla llamada «PLANTILLA_VIDEO» con 4 subcarpetas numeradas (01_A-Roll, 02_B-Roll, 03_Audio, 04_Export).',
      checklist: [
        'Nombré las carpetas con prefijos numéricos para orden automático.',
        'Separé material crudo de los archivos exportados finales.',
        'Definí una convención clara de nombre de archivo (ej. Proyecto_v1_1080p.mp4).',
      ],
    },
  },

  {
    id: 'AU-MP-101::06_MODULO_6',
    courseCode: 'NX-MP-101',
    officialAuCode: 'AU-MP-101',
    moduleDocKey: '06_MODULO_6',
    moduleNumber: 6,
    moduleTitle: 'Sonorización, Exportación y Adaptación Multiplataforma',
    pedagogicalType: 'Actividad formativa',
    moduleFocus:
      'Domina mezcla equilibrada voz/música, subtítulos accesibles, códec MP4 (H.264) y adaptación de relación de aspecto (16:9 vs. 9:16) para cada plataforma.',
    visualSchema: {
      archetype: 'comparison_matrix',
      title: 'Parámetros de cierre: Sonorización + Exportación multiplataforma',
      subtitle: 'Inspecciona cada parámetro antes de presionar «Exportar»',
      caption: 'La exportación correcta asegura nitidez, audio entendible en celular y subtítulos fuera de botones.',
      nodes: [
        {
          id: 'mp6-n1',
          tag: 'Mezcla Audio',
          title: 'Voz protagonista (-6 a -12 dB)',
          shortDesc: 'Música suave de fondo',
          detail: 'La música instrumental de apoyo debe quedar claramente por debajo de la voz (~ -22 a -28 dB) sin competir.',
          highlight: true,
        },
        {
          id: 'mp6-n2',
          tag: 'Subtítulos',
          title: 'Legibles y en zona segura',
          shortDesc: 'Muchos ven sin sonido',
          detail: 'Coloca subtítulos concisos con alto contraste y evita la franja inferior donde las apps muestran descripciones.',
        },
        {
          id: 'mp6-n3',
          tag: 'Horizontal 16:9',
          title: '1920×1080 · YouTube / Web',
          shortDesc: 'MP4 (H.264) · 24/30 fps',
          detail: 'Estándar universal de alta compatibilidad y buena relación calidad/peso.',
        },
        {
          id: 'mp6-n4',
          tag: 'Vertical 9:16',
          title: '1080×1920 · Reels / Shorts',
          shortDesc: 'Re-encuadre real',
          detail: 'Re-centra al sujeto y ajusta tamaño de textos en lugar de dejar enormes barras negras arriba y abajo.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'Empacar un pastel para entregar en moto vs. servirlo en mesa',
      concept: 'Adaptación multiplataforma y contenedor/códec',
      everydayImage:
        'El contenido esencial es el mismo, pero el empaque y la presentación se ajustan al canal para que llegue intacto.',
      explanation:
        'Exportar en el formato y relación de aspecto correctos evita compresión excesiva, cortes de texto y fallos de reproducción.',
      limitNote:
        'Límite de la analogía: además del formato técnico, cada plataforma exige ajustar ritmo inicial (en verticales los primeros 3 segundos son aún más críticos).',
    },
    guidedCase: {
      title: 'Publicar un tutorial grabado en 16:9 también en formato corto vertical',
      scenario: 'Tu video principal es para YouTube y quieres sacar un clip de 45 s para Reels/Shorts.',
      wrongLabel: 'Subir el video horizontal sin adaptar y con música alta',
      wrongExample: 'Exportar con música al mismo volumen que la voz, sin subtítulos y con barras negras enormes en celular.',
      wrongWhy:
        'Se ve diminuto en pantalla vertical, cuesta entender lo que dices y quienes navegan en silencio lo pasan de largo.',
      rightLabel: 'Mezcla balanceada + re-encuadre 9:16 + subtítulos en zona segura',
      rightExample:
        'Bajar música 18 dB bajo la voz, re-encuadrar en 1080×1920 siguiendo al hablante, añadir subtítulos revisados y exportar MP4 H.264.',
      rightWhy:
        'Se ve nativo, accesible y profesional en cualquier teléfono.',
    },
    activity: {
      kind: 'classify',
      activityId: 'lab-au-mp-101-m6',
      title: 'Clasificador de exportación final: ¿Buena práctica de exportación o Riesgo de publicación?',
      instruction:
        'Evalúa cada ajuste técnico previo a publicar tu video y clasifícalo correctamente.',
      categories: ['Buena práctica de exportación', 'Error que perjudica el video'],
      items: [
        {
          id: 'mp6-c1',
          statement: 'Exportar en contenedor MP4 con códec H.264 a 1080p respetando los mismos fps de grabación.',
          correctCategory: 'Buena práctica de exportación',
          explanation: 'Ofrece compatibilidad universal, buena nitidez y evita tirones por cambio forzado de cuadros por segundo.',
        },
        {
          id: 'mp6-c2',
          statement: 'Colocar los subtítulos pegados al borde inferior en un video vertical 9:16.',
          correctCategory: 'Error que perjudica el video',
          explanation: 'Los botones y la descripción de Reels/TikTok/Shorts tapan esa zona inferior.',
        },
        {
          id: 'mp6-c3',
          statement: 'Usar música instrumental con licencia libre o Creative Commons adecuada, nivelada muy por debajo de la voz.',
          correctCategory: 'Buena práctica de exportación',
          explanation: 'Protege contra reclamos de derechos de autor y mantiene la narración perfectamente entendible.',
        },
        {
          id: 'mp6-c4',
          statement: 'Exportar sin revisar el archivo final en el teléfono porque «en el editor ya se veía bien».',
          correctCategory: 'Error que perjudica el video',
          explanation: 'Muchos fallos de audio desincronizado, volumen o texto demasiado pequeño solo se detectan al ver el archivo exportado en un móvil real.',
        },
      ],
    },
    visualSummary: [
      'La voz siempre domina la mezcla; la música acompaña sin taparla.',
      'Revisa zonas seguras y ortografía de subtítulos antes de exportar.',
      'MP4 (H.264) en 16:9 (1920×1080) o 9:16 (1080×1920) cubre prácticamente cualquier canal digital.',
    ],
    miniGlossary: [
      {
        term: 'Relación de aspecto',
        definition: 'Proporción entre ancho y alto del encuadre (ej. 16:9 horizontal, 9:16 vertical, 1:1 cuadrado).',
      },
      {
        term: 'Códec H.264',
        definition: 'Estándar de compresión de video compatible con casi todos los navegadores, teléfonos y redes.',
      },
      {
        term: 'Ducking de audio',
        definition: 'Reducción controlada del volumen de la música en los tramos donde entra la voz hablada.',
      },
    ],
    reflectionChallenge: {
      title: 'Prueba de los 2 dispositivos',
      prompt:
        'Exporta un clip corto de prueba (20 s) con voz, música suave y subtítulos, envíatelo al celular y revísalo con volumen bajo y sin sonido.',
      checklist: [
        'La voz se entiende sin esfuerzo incluso con volumen bajo.',
        'Los subtítulos se leen completos sin tocar los bordes ni botones.',
        'Confirmé que la música cuenta con licencia libre o permitida.',
      ],
    },
  },
];
