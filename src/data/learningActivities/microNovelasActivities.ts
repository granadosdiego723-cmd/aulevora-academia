import type { CourseLearningActivitiesMap } from './types';

export const NX_NV_101_ACTIVITIES: CourseLearningActivitiesMap = {
  '01_MODULO_1': [
    {
      id: 'nx-nv-101-m1-a1',
      kind: 'match_columns',
      title: 'Anatomía del formato de micro-novela viral vertical',
      objective:
        'Relacionar los componentes narrativos que convierten una premisa cotidiana en una serie episódica de alta retención.',
      difficulty: 'Inicial',
      leftHeader: 'Elemento episódico',
      rightHeader: 'Función narrativa en 9:16',
      pairs: [
        {
          id: 'p1',
          left: 'Gancho de 3 segundos',
          right: 'Presenta una premisa reconocible y una tensión inesperada antes de que el espectador deslice.',
        },
        {
          id: 'p2',
          left: 'Biblia de serie',
          right: 'Documenta arquetipos, vestuario ancla y 1–2 locaciones fijas para mantener identidad entre capítulos.',
        },
        {
          id: 'p3',
          left: 'Contraste costumbrista',
          right: 'Mezcla escenarios cotidianos realistas con situaciones absurdas o sobrenaturales que generan humor y conversación.',
        },
        {
          id: 'p4',
          left: 'Cliffhanger (Parte 2)',
          right: 'Interrumpe el episodio en el punto más alto de curiosidad para motivar comentarios y seguimiento.',
        },
      ],
      conceptExplanation:
        'Una micro-novela viral retiene mejor que los videos aislados porque combina personajes recurrentes, escenarios identificables y cortes de suspenso que invitan a seguir la historia.',
      pedagogicalJustification:
        'Asociar cada pieza con su función evita escribir capítulos planos que pierden audiencia antes de los 10 segundos.',
    },
    {
      id: 'nx-nv-101-m1-a2',
      kind: 'identify_error',
      title: 'Diagnóstico de una premisa de capítulo piloto',
      objective:
        'Detectar por qué una apertura genérica falla en el ecosistema de micro-novelas para TikTok y Reels.',
      difficulty: 'Intermedia',
      statement:
        '«En el capítulo 1 comenzaré con 15 segundos de créditos animados explicando la infancia de cinco personajes distintos y cerraré resolviendo completamente el conflicto para que no haya dudas».',
      options: [
        {
          id: 'o1',
          text: 'El error es retrasar el conflicto con exposición larga, saturar el piloto con demasiados personajes y cerrar la tensión sin gancho hacia la Parte 2.',
        },
        {
          id: 'o2',
          text: 'El error es no agregar música instrumental durante los créditos iniciales.',
        },
        {
          id: 'o3',
          text: 'El error es crear una historia serializada en lugar de un tutorial técnico.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'En formato vertical corto, los primeros segundos deben arrancar directo en el conflicto con un elenco acotado (2–3 arquetipos) y un cierre abierto que invite a ver la siguiente parte.',
      pedagogicalJustification:
        'Analizar errores de ritmo narrativo permite corregir guiones antes de invertir créditos en generación de imagen o video.',
    },
  ],
  '02_MODULO_2': [
    {
      id: 'nx-nv-101-m2-a1',
      kind: 'order_sequence',
      title: 'Flujo para bloquear la consistencia de un personaje',
      objective:
        'Ordenar los pasos técnicos que evitan que un protagonista cambie de rostro o vestuario entre escenas.',
      difficulty: 'Inicial',
      steps: [
        { id: 's1', text: 'Definir rasgos faciales, edad aproximada, peinado y vestuario ancla en texto estructurado.' },
        { id: 's2', text: 'Generar la hoja de personaje (Character Sheet) con vista frontal, perfil y expresiones base.' },
        { id: 's3', text: 'Fijar referencias de personaje, estilo y semilla o LoRA ligero en el generador elegido.' },
        { id: 's4', text: 'Validar iluminación, paleta y encuadre vertical 9:16 antes de producir las escenas del episodio.' },
      ],
      conceptExplanation:
        'La consistencia visual depende de documentar una ficha de personaje reutilizable antes de generar planos sueltos.',
      pedagogicalJustification:
        'Seguir una secuencia ordenada reduce regeneraciones innecesarias y mantiene realismo táctil en toda la temporada.',
    },
    {
      id: 'nx-nv-101-m2-a2',
      kind: 'fill_blanks',
      title: 'Vocabulario clave de continuidad visual con IA',
      objective:
        'Completar definiciones técnicas para mantener coherencia fotográfica entre tomas de una micro-novela.',
      difficulty: 'Intermedia',
      wordBank: ['vestuario ancla', 'Character Sheet', '9:16', 'iluminación'],
      sentences: [
        {
          id: 'b1',
          before: 'Una ',
          after: ' reúne vistas frontal, de perfil y expresiones base del protagonista.',
          correctAnswer: 'Character Sheet',
        },
        {
          id: 'b2',
          before: 'Mantener el mismo mandil, vestido o camisa en todos los capítulos funciona como ',
          after: '.',
          correctAnswer: 'vestuario ancla',
        },
        {
          id: 'b3',
          before: 'El encuadre nativo para micro-novelas verticales en TikTok y Reels es ',
          after: '.',
          correctAnswer: '9:16',
        },
      ],
      conceptExplanation:
        'Las referencias gráficas y la constancia de vestuario e iluminación evitan el aspecto artificial y protegen la credibilidad de la escena.',
      pedagogicalJustification:
        'Dominar la terminología técnica facilita construir prompts consistentes y reutilizables entre capítulos.',
    },
  ],
  '03_MODULO_3': [
    {
      id: 'nx-nv-101-m3-a1',
      kind: 'order_sequence',
      title: 'Estructura de guion episódico de 45–60 segundos',
      objective:
        'Secuenciar correctamente los cuatro tiempos de un capítulo vertical optimizado para retención.',
      difficulty: 'Inicial',
      steps: [
        { id: 's1', text: 'Gancho (0–3 s): imagen o línea inesperada que detiene el scroll.' },
        { id: 's2', text: 'Detonante (3–15 s): problema concreto que altera la rutina de la escena.' },
        { id: 's3', text: 'Escalada cómica o dramática (15–45 s): réplicas cortas y aumento de la tensión.' },
        { id: 's4', text: 'Remate o corte a Parte 2 (45–60 s): giro que deja pregunta abierta para comentarios.' },
      ],
      conceptExplanation:
        'Dividir cada episodio en cuatro bloques con tiempos claros evita diálogos circulares y mantiene impulso narrativo.',
      pedagogicalJustification:
        'Aplicar una estructura repetible acelera la escritura de temporadas completas sin perder frescura.',
    },
    {
      id: 'nx-nv-101-m3-a2',
      kind: 'application_case',
      title: 'Cómo disparar comentarios orgánicos sin rogar interacción',
      objective:
        'Elegir el cierre narrativo más efectivo para estimular conversación genuina en un episodio de humor cotidiano.',
      difficulty: 'Aplicación',
      scenario:
        'Una abuela descubre que su vecino escondió el único tamal de dulce antes de la fiesta del barrio. El episodio dura 52 segundos.',
      question: '¿Qué cierre funciona mejor como disparador narrativo (comment-bait)?',
      options: [
        {
          id: 'o1',
          text: 'Cortar justo cuando la abuela saca su libreta de «deudas pendientes» y pregunta al aire si debe exhibirlo en el grupo de vecinos.',
        },
        {
          id: 'o2',
          text: 'Cerrar con la frase «Dale like si te gustó el video y sígueme para más contenido».',
        },
        {
          id: 'o3',
          text: 'Añadir una pantalla negra de 10 segundos con el resumen del episodio anterior.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'El mejor comment-bait nace de un dilema dentro de la historia que lleva al público a tomar partido en los comentarios.',
      pedagogicalJustification:
        'Practicar cierres dramáticos desarrolla criterio editorial enfocado en retención real.',
    },
  ],
  '04_MODULO_4': [
    {
      id: 'nx-nv-101-m4-a1',
      kind: 'classify_concepts',
      title: 'Elementos de cámara vs. elementos de actuación vocal',
      objective:
        'Distinguir las variables visuales de continuidad frente a los parámetros de voz expresiva y doblaje.',
      difficulty: 'Inicial',
      categories: [
        { id: 'camara', label: 'Lenguaje visual y cámara' },
        { id: 'voz', label: 'Doblaje y actuación vocal' },
      ],
      items: [
        { id: 'i1', text: 'Plano medio cerrado para capturar reacciones faciales', correctCategoryId: 'camara' },
        { id: 'i2', text: 'Pausa dramática antes de lanzar un reclamo', correctCategoryId: 'voz' },
        { id: 'i3', text: 'Eje de mirada consistente entre interlocutores', correctCategoryId: 'camara' },
        { id: 'i4', text: 'Contraste de timbre y ritmo entre dos personajes', correctCategoryId: 'voz' },
      ],
      conceptExplanation:
        'Separar decisiones visuales de dirección vocal permite diagnosticar rápidamente si una escena falla por imagen o por interpretación.',
      pedagogicalJustification:
        'Esta clasificación evita mezclar instrucciones de encuadre con parámetros de prosodia en el mismo paso de trabajo.',
    },
    {
      id: 'nx-nv-101-m4-a2',
      kind: 'identify_error',
      title: 'Error frecuente en la sincronización labial (lip-sync)',
      objective:
        'Identificar qué práctica arruina la naturalidad en diálogos rápidos generados con IA.',
      difficulty: 'Intermedia',
      statement:
        '«Generaré un solo plano abierto lejano donde tres personajes hablen al mismo tiempo y aplicaré lip-sync automático sobre todo el encuadre sin recortar silencios».',
      options: [
        {
          id: 'o1',
          text: 'El error es usar planos lejanos con varios rostros simultáneos; el lip-sync se ve mucho más creíble en planos medios o primeros planos con una sola voz activa por corte.',
        },
        {
          id: 'o2',
          text: 'El error es usar diálogos en español en lugar de subtítulos sin audio.',
        },
        {
          id: 'o3',
          text: 'El error es exportar el video en formato vertical 9:16.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Alternar planos de quien habla y planos de reacción de quien escucha mejora la credibilidad del doblaje y oculta microimperfecciones.',
      pedagogicalJustification:
        'Reconocer los límites del lip-sync permite diseñar tomas que siempre luzcan limpias y expresivas.',
    },
  ],
  '05_MODULO_5': [
    {
      id: 'nx-nv-101-m5-a1',
      kind: 'fill_blanks',
      title: 'Montaje seriado y zonas seguras en pantalla vertical',
      objective:
        'Consolidar criterios de ritmo, subtítulos y audio para publicación profesional en redes.',
      difficulty: 'Inicial',
      wordBank: ['zona segura', 'cortes J/L', 'subtítulos dinámicos', 'silencios'],
      sentences: [
        {
          id: 'b1',
          before: 'Recortar ',
          after: ' innecesarios entre réplicas mantiene vivo el ritmo cómico o dramático.',
          correctAnswer: 'silencios',
        },
        {
          id: 'b2',
          before: 'Colocar los textos dentro de la ',
          after: ' evita que los botones de TikTok o Reels tapen el diálogo.',
          correctAnswer: 'zona segura',
        },
        {
          id: 'b3',
          before: 'Los ',
          after: ' permiten seguir la conversación incluso cuando el usuario mira sin volumen.',
          correctAnswer: 'subtítulos dinámicos',
        },
      ],
      conceptExplanation:
        'El montaje vertical exige limpieza de pausas, claridad de texto fuera de la interfaz de la plataforma y niveles de voz consistentes.',
      pedagogicalJustification:
        'Recordar estos parámetros reduce errores de legibilidad antes de subir cada episodio.',
    },
    {
      id: 'nx-nv-101-m5-a2',
      kind: 'application_case',
      title: 'Optimizar el ritmo cuando cae la retención en el segundo 12',
      objective:
        'Seleccionar la mejora de edición más efectiva ante una caída temprana en analíticas.',
      difficulty: 'Aplicación',
      scenario:
        'Las métricas de tu Capítulo 2 muestran que el 45 % de la audiencia abandona justo en el segundo 12, durante una pausa larga antes de la respuesta del protagonista.',
      question: '¿Qué ajuste de montaje debe probarse primero?',
      options: [
        {
          id: 'o1',
          text: 'Recortar el tiempo muerto, insertar un plano de reacción o sonido puntual y adelantar el detonante antes del segundo 10.',
        },
        {
          id: 'o2',
          text: 'Subir la resolución de exportación a 8K sin modificar la duración de los cortes.',
        },
        {
          id: 'o3',
          text: 'Quitar todos los subtítulos para dejar la pantalla vacía.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Las caídas tempranas suelen deberse a lentitud narrativa o falta de cambio visual, no a la resolución técnica.',
      pedagogicalJustification:
        'Interpretar datos de retención permite iterar con criterio editorial sobre el siguiente capítulo.',
    },
  ],
  '06_MODULO_6': [
    {
      id: 'nx-nv-101-m6-a1',
      kind: 'match_columns',
      title: 'Operación sostenible y transparencia de una serie con IA',
      objective:
        'Relacionar buenas prácticas de publicación, archivo y ética para escalar temporadas completas.',
      difficulty: 'Inicial',
      leftHeader: 'Práctica de cierre',
      rightHeader: 'Beneficio a largo plazo',
      pairs: [
        {
          id: 'p1',
          left: 'Etiquetado transparente de IA',
          right: 'Cumple políticas de plataforma y construye confianza con la audiencia.',
        },
        {
          id: 'p2',
          left: 'Biblioteca de prompts y semillas',
          right: 'Permite retomar personajes en la temporada 2 sin rediseñarlos desde cero.',
        },
        {
          id: 'p3',
          left: 'Calendario por lotes (batching)',
          right: 'Mantiene publicación constante sin agotamiento creativo ni improvisación diaria.',
        },
        {
          id: 'p4',
          left: 'Revisión de música y licencias',
          right: 'Evita silenciamiento de audio o reclamos por derechos de autor.',
        },
      ],
      conceptExplanation:
        'Una micro-serie crece cuando la producción es repetible, ordenada y transparente con las normas de cada plataforma.',
      pedagogicalJustification:
        'Conectar archivo técnico y ética asegura continuidad profesional más allá de un video viral aislado.',
    },
    {
      id: 'nx-nv-101-m6-a2',
      kind: 'identify_error',
      title: 'Riesgo de publicar sin respaldo ni etiquetado',
      objective:
        'Detectar el error operativo al lanzar una serie episódica en múltiples redes.',
      difficulty: 'Intermedia',
      statement:
        '«Publicaré la serie sin guardar las hojas de personaje ni las prompts que funcionaron, usaré voces clonadas de personas reales sin permiso y omitiré la etiqueta de contenido generado con IA».',
      options: [
        {
          id: 'o1',
          text: 'Reúne tres fallos críticos: pérdida de continuidad futura, riesgo legal/ético por uso de identidad sin consentimiento e incumplimiento de políticas de transparencia.',
        },
        {
          id: 'o2',
          text: 'El único problema es no publicar en horario nocturno.',
        },
        {
          id: 'o3',
          text: 'No existe ningún riesgo si el video dura menos de 60 segundos.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Respaldar activos, respetar la identidad de terceros y declarar el uso de IA son requisitos básicos de producción profesional en 2026.',
      pedagogicalJustification:
        'Identificar riesgos éticos y operativos protege la cuenta y la reputación del proyecto.',
    },
  ],
};
