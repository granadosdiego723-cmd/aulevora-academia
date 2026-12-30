import type { CourseLearningActivitiesMap } from './types';

export const NX_EV_101_ACTIVITIES: CourseLearningActivitiesMap = {
  '01_MODULO_1': [
    {
      id: 'nx-ev-101-m1-a1',
      kind: 'order_sequence',
      title: 'Flujo moderno de edición asistida por IA',
      objective:
        'Ordenar las fases iniciales desde la descarga del metraje hasta el primer corte limpio.',
      difficulty: 'Inicial',
      steps: [
        { id: 's1', text: 'Organizar carpetas (Video, Audio, B-roll, Música, Export) y generar proxies si aplica.' },
        { id: 's2', text: 'Transcribir la pista principal para realizar edición basada en texto.' },
        { id: 's3', text: 'Eliminar silencios prolongados, muletillas y tomas fallidas en el timeline.' },
        { id: 's4', text: 'Revisar el corte base para confirmar que el mensaje conserva sentido y naturalidad.' },
      ],
      conceptExplanation:
        'La IA acelera la limpieza inicial del metraje, pero la organización de archivos y el criterio humano sobre el corte final siguen siendo indispensables.',
      pedagogicalJustification:
        'Practicar el orden correcto evita editar a ciegas o perder material original en proyectos largos.',
    },
    {
      id: 'nx-ev-101-m1-a2',
      kind: 'identify_error',
      title: 'Mal uso de la eliminación automática de silencios',
      objective:
        'Detectar cuándo una automatización perjudica la naturalidad de una conversación grabada.',
      difficulty: 'Intermedia',
      statement:
        '«Aplicaré un corte automático de silencios con 0 milisegundos de margen en una entrevista emotiva y exportaré sin escuchar el resultado porque la IA siempre decide mejor el ritmo».',
      options: [
        {
          id: 'o1',
          text: 'El error es eliminar pausas con margen cero y no revisar manualmente: corta respiraciones, mata la intención emocional y genera saltos bruscos.',
        },
        {
          id: 'o2',
          text: 'El error es utilizar archivos de audio estéreo en una entrevista.',
        },
        {
          id: 'o3',
          text: 'El error es guardar el proyecto en carpetas organizadas.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Un margen de respiración adecuado (p. ej. 80–150 ms según el tono) y la escucha crítica preservan la humanidad del discurso.',
      pedagogicalJustification:
        'Aprender a calibrar automatizaciones evita ediciones robóticas en entrevistas y narrativas.',
    },
  ],
  '02_MODULO_2': [
    {
      id: 'nx-ev-101-m2-a1',
      kind: 'match_columns',
      title: 'Herramientas de ritmo visual y retención',
      objective:
        'Relacionar cada técnica de montaje con su efecto directo en la atención del espectador.',
      difficulty: 'Inicial',
      leftHeader: 'Técnica de edición',
      rightHeader: 'Efecto en el espectador',
      pairs: [
        {
          id: 'p1',
          left: 'Gancho en los primeros 3 s',
          right: 'Plantea el beneficio, conflicto o pregunta central para frenar el abandono inmediato.',
        },
        {
          id: 'p2',
          left: 'J-cut / L-cut',
          right: 'Suaviza la transición entre planos permitiendo que el audio entre o salga antes que el corte visual.',
        },
        {
          id: 'p3',
          left: 'B-roll contextual',
          right: 'Ilustra con imágenes de apoyo lo que narra la voz, rompiendo la monotonía del plano fijo.',
        },
        {
          id: 'p4',
          left: 'Variación de encuadre (zoom sutil)',
          right: 'Aporta dinamismo y enfatiza frases clave sin necesitar una segunda cámara.',
        },
      ],
      conceptExplanation:
        'La retención depende más de la claridad narrativa y el contraste rítmico que de acumular transiciones llamativas.',
      pedagogicalJustification:
        'Conectar cada recurso técnico con su impacto psicológico ayuda a editar con intención.',
    },
    {
      id: 'nx-ev-101-m2-a2',
      kind: 'application_case',
      title: 'Selección de B-roll inteligente para un video explicativo',
      objective:
        'Elegir la cobertura visual que mejor refuerza una explicación técnica.',
      difficulty: 'Aplicación',
      scenario:
        'En un video sobre productividad, el presentador explica durante 18 segundos cómo dividir una jornada en bloques de 90 minutos.',
      question: '¿Qué combinación visual mantiene mayor retención y comprensión?',
      options: [
        {
          id: 'o1',
          text: 'Alternar plano del presentador con un gráfico limpio de los bloques de 90 minutos y B-roll breve de escritorio ordenado.',
        },
        {
          id: 'o2',
          text: 'Colocar efectos de explosión y transiciones giratorias cada segundo sin relación con el tema.',
        },
        {
          id: 'o3',
          text: 'Dejar el mismo plano estático sin ningún texto ni imagen de apoyo durante todo el video.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'El B-roll y los apoyos gráficos deben traducir visualmente la idea hablada en lugar de competir con ella.',
      pedagogicalJustification:
        'Evaluar escenarios reales fortalece el criterio editorial frente al uso automático de efectos.',
    },
  ],
  '03_MODULO_3': [
    {
      id: 'nx-ev-101-m3-a1',
      kind: 'fill_blanks',
      title: 'Estándares de audio y subtítulos con IA',
      objective:
        'Recordar los valores y prácticas clave para voz clara y subtítulos accesibles.',
      difficulty: 'Inicial',
      wordBank: ['-14 LUFS', 'subtítulos', 'música adaptativa', 'limpieza de voz'],
      sentences: [
        {
          id: 'b1',
          before: 'Una sonoridad de referencia habitual para plataformas digitales y YouTube ronda los ',
          after: '.',
          correctAnswer: '-14 LUFS',
        },
        {
          id: 'b2',
          before: 'Aplicar ',
          after: ' atenúa ruido ambiental y reverberación manteniendo el timbre natural del hablante.',
          correctAnswer: 'limpieza de voz',
        },
        {
          id: 'b3',
          before: 'Revisar ortografía y tiempos de los ',
          after: ' generados por IA evita errores en nombres propios y cifras.',
          correctAnswer: 'subtítulos',
        },
      ],
      conceptExplanation:
        'Los espectadores perdonan una imagen sencilla, pero abandonan rápido un video con audio saturado o subtítulos mal sincronizados.',
      pedagogicalJustification:
        'Fijar parámetros de referencia permite verificar calidad sonora de forma objetiva.',
    },
    {
      id: 'nx-ev-101-m3-a2',
      kind: 'identify_error',
      title: 'Equilibrio entre música de fondo y voz',
      objective:
        'Reconocer el error de mezcla que impide entender el diálogo en altavoces de celular.',
      difficulty: 'Intermedia',
      statement:
        '«Dejaré la música instrumental al mismo volumen que la voz principal durante todo el video y publicaré los subtítulos automáticos sin corregir faltas ni signos».',
      options: [
        {
          id: 'o1',
          text: 'El error es no jerarquizar la voz (ducking / reducción de música) y omitir la revisión humana de los subtítulos automáticos.',
        },
        {
          id: 'o2',
          text: 'El error es usar subtítulos en videos verticales.',
        },
        {
          id: 'o3',
          text: 'El error es normalizar el volumen de la pista de voz.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'La música debe acompañar sin competir con las frecuencias de la voz, y todo subtítulo automático requiere revisión rápida de exactitud.',
      pedagogicalJustification:
        'Prevenir estos errores mejora de inmediato la accesibilidad y retención del video.',
    },
  ],
  '04_MODULO_4': [
    {
      id: 'nx-ev-101-m4-a1',
      kind: 'classify_concepts',
      title: 'Corrección de color vs. reencuadre y rotoscopia',
      objective:
        'Clasificar tareas de posproducción asistidas por IA según su objetivo técnico.',
      difficulty: 'Inicial',
      categories: [
        { id: 'color', label: 'Color e imagen' },
        { id: 'espacio', label: 'Encuadre y recorte' },
      ],
      items: [
        { id: 'i1', text: 'Emparejar exposición y balance de blancos entre dos cámaras (Color Match)', correctCategoryId: 'color' },
        { id: 'i2', text: 'Recorte inteligente del sujeto sin pantalla verde', correctCategoryId: 'espacio' },
        { id: 'i3', text: 'Conversión automática de 16:9 horizontal a 9:16 vertical (Auto Reframe)', correctCategoryId: 'espacio' },
        { id: 'i4', text: 'Ajuste de saturación y contraste para un look consistente', correctCategoryId: 'color' },
      ],
      conceptExplanation:
        'Separar el ajuste cromático del encuadre permite mantener un orden limpio en la fase de acabado visual.',
      pedagogicalJustification:
        'Ayuda a diagnosticar en qué etapa del flujo resolver cada problema visual.',
    },
    {
      id: 'nx-ev-101-m4-a2',
      kind: 'application_case',
      title: 'Reencuadrar una entrevista de 16:9 a 9:16 con precisión',
      objective:
        'Aplicar el criterio correcto cuando Auto Reframe corta a uno de los participantes.',
      difficulty: 'Aplicación',
      scenario:
        'Convertiste una entrevista horizontal de dos personas a formato vertical 9:16, pero el seguimiento automático se queda enfocado en el micrófono del centro.',
      question: '¿Cómo se corrige de forma profesional?',
      options: [
        {
          id: 'o1',
          text: 'Revisar el encuadre con keyframes manuales para seguir a quien habla en cada intervención y mantener aire superior natural.',
        },
        {
          id: 'o2',
          text: 'Estirar horizontalmente el video hasta deformar los rostros para que quepan ambos.',
        },
        {
          id: 'o3',
          text: 'Dejar el corte centrado porque la herramienta automática no debe tocarse.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'El reencuadre automático ahorra tiempo, pero los keyframes puntuales garantizan composición estética y respeto a las proporciones.',
      pedagogicalJustification:
        'Combina eficiencia de IA con supervisión creativa de encuadre.',
    },
  ],
  '05_MODULO_5': [
    {
      id: 'nx-ev-101-m5-a1',
      kind: 'match_columns',
      title: 'Parámetros esenciales de exportación y entrega',
      objective:
        'Asociar cada concepto técnico de salida con su función en calidad y peso de archivo.',
      difficulty: 'Inicial',
      leftHeader: 'Parámetro',
      rightHeader: 'Impacto en la entrega',
      pairs: [
        {
          id: 'p1',
          left: 'Códec H.264 / H.265',
          right: 'Define la compatibilidad y eficiencia de compresión en reproductores y redes.',
        },
        {
          id: 'p2',
          left: 'Bitrate (Mbps)',
          right: 'Controla la cantidad de detalle por segundo y el tamaño final del archivo.',
        },
        {
          id: 'p3',
          left: 'Control de calidad (QC)',
          right: 'Revisión final de cuadros negros, saltos de audio, subtítulos y zona segura antes de publicar.',
        },
        {
          id: 'p4',
          left: 'Preset multiplataforma',
          right: 'Permite exportar versiones 16:9, 9:16 y 1:1 con consistencia y menor tiempo operativo.',
        },
      ],
      conceptExplanation:
        'Configurar correctamente códec, bitrate y QC evita que plataformas como YouTube o Instagram degraden la nitidez tras la subida.',
      pedagogicalJustification:
        'Conectar teoría de compresión con entrega real reduce errores de último minuto.',
    },
    {
      id: 'nx-ev-101-m5-a2',
      kind: 'order_sequence',
      title: 'Lista de verificación antes de entregar un video final',
      objective:
        'Establecer el orden de control de calidad previo a la publicación.',
      difficulty: 'Intermedia',
      steps: [
        { id: 's1', text: 'Verificar que el master no tenga cuadros negros, clips desconectados ni errores de texto.' },
        { id: 's2', text: 'Confirmar niveles de audio equilibrados y ausencia de saturación en picos.' },
        { id: 's3', text: 'Exportar usando el preset adecuado de resolución, fps y bitrate por plataforma.' },
        { id: 's4', text: 'Reproducir el archivo exportado completo fuera del editor antes de enviarlo o publicarlo.' },
      ],
      conceptExplanation:
        'Reproducir el archivo final fuera del editor detecta fallos de exportación que no siempre se ven en la vista previa del timeline.',
      pedagogicalJustification:
        'Convierte el control de calidad en un hábito reproducible.',
    },
  ],
  '06_MODULO_6': [
    {
      id: 'nx-ev-101-m6-a1',
      kind: 'fill_blanks',
      title: 'Respaldo, licencias y transparencia en flujos IA',
      objective:
        'Consolidar prácticas profesionales de conservación de proyectos y uso responsable.',
      difficulty: 'Inicial',
      wordBank: ['3-2-1', 'licencias', 'transparencia', 'A/B'],
      sentences: [
        {
          id: 'b1',
          before: 'La regla de respaldo ',
          after: ' sugiere 3 copias, en 2 medios distintos, con 1 copia fuera del sitio principal.',
          correctAnswer: '3-2-1',
        },
        {
          id: 'b2',
          before: 'Documentar el origen y ',
          after: ' de música, tipografías y recursos evita reclamos en entregas comerciales.',
          correctAnswer: 'licencias',
        },
        {
          id: 'b3',
          before: 'Realizar pruebas ',
          after: ' en los primeros 3 segundos ayuda a validar qué gancho retiene mejor.',
          correctAnswer: 'A/B',
        },
      ],
      conceptExplanation:
        'La calidad de un editor moderno se mide tanto por el corte final como por el orden de sus respaldos, licencias y métricas.',
      pedagogicalJustification:
        'Promueve hábitos sostenibles para proyectos personales y de clientes.',
    },
    {
      id: 'nx-ev-101-m6-a2',
      kind: 'identify_error',
      title: 'Fallo crítico de gestión y archivo en proyectos con IA',
      objective:
        'Detectar riesgos de pérdida de trabajo y cumplimiento al cerrar una entrega.',
      difficulty: 'Intermedia',
      statement:
        '«En cuanto exporto el MP4 borro el proyecto original, no guardo respaldo de las pistas ni de las licencias musicales y entrego sin avisar qué escenas incluyeron generación con IA».',
      options: [
        {
          id: 'o1',
          text: 'Impide hacer correcciones futuras, expone al cliente a reclamos de derechos y omite transparencia ética sobre recursos generativos.',
        },
        {
          id: 'o2',
          text: 'El único inconveniente es usar demasiada memoria RAM durante el render.',
        },
        {
          id: 'o3',
          text: 'No presenta ningún riesgo mientras el video esté guardado en el celular.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Archivar el proyecto limpio, registrar licencias y declarar recursos IA son pilares de una entrega profesional.',
      pedagogicalJustification:
        'Integra técnica, ética y organización en un estándar realista de trabajo.',
    },
  ],
};
