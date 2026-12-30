import type { CourseLearningActivitiesMap } from './types';

export const NX_WR_101_ACTIVITIES: CourseLearningActivitiesMap = {
  '01_MODULO_1': [
    {
      id: 'nx-wr-101-m1-a1',
      kind: 'classify_concepts',
      title: 'Semilla temática frente a premisa narrativa operativa',
      objective:
        'Distinguir una idea temática vaga de una premisa sólida con protagonista, conflicto central y riesgo en juego.',
      difficulty: 'Inicial',
      instructions:
        'Clasifica cada enunciado como «Tema o semilla general» o «Premisa narrativa estructurada».',
      categories: [
        { id: 'sem', label: 'Tema o semilla general' },
        { id: 'prem', label: 'Premisa narrativa estructurada' },
      ],
      items: [
        {
          id: 'i1',
          text: 'Una historia sobre la soledad y los recuerdos en una ciudad lluviosa.',
          correctCategoryId: 'sem',
        },
        {
          id: 'i2',
          text: 'Una restauradora de relojes descubre una carta oculta en un péndulo antiguo y debe encontrar a su autora antes de que demuelan el archivo municipal.',
          correctCategoryId: 'prem',
        },
        {
          id: 'i3',
          text: 'Una novela futurista que hable de tecnología y libertad humana.',
          correctCategoryId: 'sem',
        },
        {
          id: 'i4',
          text: 'Un cartógrafo caído en desgracia acepta trazar una isla inexistente para salvar a su hermano, pero descubre que alguien borra deliberadamente sus mapas.',
          correctCategoryId: 'prem',
        },
      ],
      conceptExplanation:
        'Una premisa narrativa convierte un tema abstracto en motor dramático al integrar protagonista, objetivo concreto, obstáculo y consecuencias de fracasar.',
      pedagogicalJustification:
        'Formular una premisa precisa antes de escribir evita novelas que se estancan en el tercer capítulo por falta de conflicto central.',
    },
    {
      id: 'nx-wr-101-m1-a2',
      kind: 'match_columns',
      title: 'Géneros literarios y promesas implícitas al lector',
      objective:
        'Asociar distintos géneros de ficción con la expectativa emocional y estructural que el lector espera ver cumplida.',
      difficulty: 'Intermedia',
      instructions:
        'Empareja cada género de ficción con la promesa central que establece desde los primeros capítulos.',
      leftHeader: 'Género narrativo',
      rightHeader: 'Promesa clave al lector',
      pairs: [
        {
          id: 'p1',
          left: 'Misterio / policial',
          right: 'Un enigma planteado con pistas limpias cuya resolución lógica recompensa la atención del lector.',
        },
        {
          id: 'p2',
          left: 'Fantasía',
          right: 'Un mundo con reglas coherentes donde lo extraordinario tiene límites, costos y sentido interno.',
        },
        {
          id: 'p3',
          left: 'Suspenso (thriller)',
          right: 'Tensión creciente con reloj en contra y decisiones de alto riesgo para el protagonista.',
        },
        {
          id: 'p4',
          left: 'Novela de formación',
          right: 'Transformación íntima y maduración moral o emocional del protagonista ante crisis decisivas.',
        },
      ],
      conceptExplanation:
        'El género y el tono funcionan como un pacto narrativo: el lector acepta cualquier universo siempre que la obra respete las expectativas que ella misma despertó.',
      pedagogicalJustification:
        'Alinear género, tono y lector objetivo guía tanto la arquitectura de la trama como la comunicación editorial posterior.',
    },
  ],

  '02_MODULO_2': [
    {
      id: 'nx-wr-101-m2-a1',
      kind: 'fill_blanks',
      title: 'Motor interno del protagonista y verosimilitud del mundo',
      objective:
        'Consolidar las piezas psicológicas que sostienen un arco de transformación convincente.',
      difficulty: 'Inicial',
      instructions:
        'Completa las oraciones usando el término narrativo preciso.',
      wordBank: [
        'herida',
        'deseo',
        'necesidad',
        'verosimilitud',
        'epílogo',
      ],
      sentences: [
        {
          id: 'f1',
          before: 'El objetivo externo y consciente que impulsa al protagonista al inicio de la trama se conoce como',
          after: '.',
          correctAnswer: 'deseo',
        },
        {
          id: 'f2',
          before: 'La lección profunda o transformación interior que el personaje debe asumir para superar su conflicto es su',
          after: '.',
          correctAnswer: 'necesidad',
        },
        {
          id: 'f3',
          before: 'La coherencia interna que hace creíbles incluso las reglas fantásticas de un universo narrativo se llama',
          after: '.',
          correctAnswer: 'verosimilitud',
        },
      ],
      conceptExplanation:
        'La tensión entre el deseo externo, la necesidad interna y la herida del pasado impulsa el arco del personaje; la verosimilitud sostiene la credibilidad del escenario.',
      pedagogicalJustification:
        'Un personaje con contradicciones claras toma decisiones significativas en vez de limitarse a reaccionar pasivamente a la trama.',
    },
    {
      id: 'nx-wr-101-m2-a2',
      kind: 'identify_error',
      title: 'Construcción del antagonista y reglas del universo',
      objective:
        'Detectar debilidades frecuentes al diseñar fuerzas de oposición y escenarios ficticios.',
      difficulty: 'Intermedia',
      contextLabel: 'Ficha de personaje antagonista',
      statement:
        '«Mi antagonista sabotea al protagonista simplemente porque es malvado por naturaleza; además, cada vez que el héroe queda atrapado, invento en ese instante una regla mágica nueva sin costo alguno para salvarlo».',
      options: [
        {
          id: 'o1',
          text: 'Reúne dos fallas clásicas: un antagonista plano sin motivación comprensible y soluciones convenientes sin reglas previas que destruyen la verosimilitud y la tensión.',
        },
        {
          id: 'o2',
          text: 'El único problema es incluir magia; los universos de ficción solo pueden ser realistas.',
        },
        {
          id: 'o3',
          text: 'No existe ningún fallo porque un protagonista siempre debe salir ileso sin consecuencias ni esfuerzo.',
        },
        {
          id: 'o4',
          text: 'El error está en tener un solo antagonista en lugar de veinte villanos idénticos.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Un antagonista memorable persigue un objetivo que colisiona directamente con el del protagonista bajo su propia lógica, y las reglas del mundo deben establecerse antes de usarse en un clímax.',
      pedagogicalJustification:
        'Cuidar motivación antagónica y consistencia de reglas preserva la credibilidad emocional que mantiene al lector pasando páginas.',
    },
  ],

  '03_MODULO_3': [
    {
      id: 'nx-wr-101-m3-a1',
      kind: 'order_sequence',
      title: 'Progresión dramática en una estructura de tres actos',
      objective:
        'Secuenciar los hitos narrativos que articulan inicio, desarrollo y desenlace de una novela.',
      difficulty: 'Inicial',
      instructions:
        'Ordena los hitos narrativos del 1 al 4 desde la apertura hasta la resolución.',
      steps: [
        {
          id: 's1',
          text: 'Planteamiento e incidente incitador: se presenta el mundo ordinario y surge el suceso que altera el equilibrio.',
        },
        {
          id: 's2',
          text: 'Desarrollo y punto medio: el protagonista enfrenta obstáculos crecientes y un giro que eleva definitivamente lo que está en juego.',
        },
        {
          id: 's3',
          text: 'Crisis y clímax: llega el enfrentamiento decisivo donde el protagonista debe elegir poniendo a prueba su transformación.',
        },
        {
          id: 's4',
          text: 'Desenlace: se muestran las consecuencias reales de la decisión final y el nuevo equilibrio alcanzado.',
        },
      ],
      conceptExplanation:
        'La estructura narrativa organiza causa y consecuencia para que la tensión escale progresivamente hasta un clímax inevitable y satisfactorio.',
      pedagogicalJustification:
        'Dominar estos puntos de anclaje al diseñar una escaleta evita capítulos de relleno en el segundo acto.',
    },
    {
      id: 'nx-wr-101-m3-a2',
      kind: 'application_case',
      title: 'Control de punto de vista (POV) y ritmo en una escena tensa',
      objective:
        'Corregir saltos involuntarios de focalización y problemas de ritmo en un borrador de capítulo.',
      difficulty: 'Aplicación',
      scenario:
        'Escribes un capítulo de persecución en tercera persona limitada desde la mente de Elena, pero a mitad del párrafo narras los recuerdos secretos del perseguidor y luego insertas dos páginas de historia arquitectónica de la calle.',
      question: '¿Qué corrección mejora de inmediato la inmersión y la tensión narrativa?',
      options: [
        {
          id: 'o1',
          text: 'Mantener la focalización estrictamente en lo que Elena percibe o deduce, y sustituir la digresión histórica larga por detalles sensoriales breves y frases más ágiles.',
        },
        {
          id: 'o2',
          text: 'Añadir también los pensamientos de tres transeúntes desconocidos para dar más contexto en la misma persecución.',
        },
        {
          id: 'o3',
          text: 'Extender la explicación arquitectónica a cinco páginas para pausar por completo la acción.',
        },
        {
          id: 'o4',
          text: 'Cambiar aleatoriamente de primera a tercera persona en cada línea para generar confusión.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'El salto brusco de mente dentro de una tercera persona limitada («head-hopping») rompe la cercanía psicológica, y las digresiones enciclopédicas enfrían el ritmo de acción.',
      pedagogicalJustification:
        'Ajustar focalización y longitud sintáctica al ritmo emocional de la escena otorga control artesanal sobre la experiencia lectora.',
    },
  ],

  '04_MODULO_4': [
    {
      id: 'nx-wr-101-m4-a1',
      kind: 'classify_concepts',
      title: 'Uso autoral frente a delegación pasiva de la novela a la IA',
      objective:
        'Distinguir prácticas donde la IA potencia la creatividad del autor de aquellas que diluyen su voz literaria.',
      difficulty: 'Inicial',
      instructions:
        'Clasifica cada práctica según fortalezca el criterio autoral o represente una delegación pasiva.',
      categories: [
        { id: 'aut', label: 'Acompañamiento con criterio autoral' },
        { id: 'del', label: 'Delegación pasiva sin voz propia' },
      ],
      items: [
        {
          id: 'i1',
          text: 'Pedir a la IA tres posibles obstáculos lógicos para una escena ya diseñada y luego redactarla con el propio estilo.',
          correctCategoryId: 'aut',
        },
        {
          id: 'i2',
          text: 'Solicitar «Escribe el capítulo 4 completo de una novela de suspenso» y pegarlo sin reescritura ni control.',
          correctCategoryId: 'del',
        },
        {
          id: 'i3',
          text: 'Usar la IA para señalar repeticiones léxicas, contradicciones de horario o adverbios excesivos en un borrador propio.',
          correctCategoryId: 'aut',
        },
        {
          id: 'i4',
          text: 'Aceptar clichés genéricos producidos por el modelo aunque contradigan la personalidad previa del protagonista.',
          correctCategoryId: 'del',
        },
      ],
      conceptExplanation:
        'La IA funciona mejor como interlocutor de lluvia de ideas, diagnóstico estructural y apoyo de revisión; las decisiones dramáticas y la cadencia final pertenecen al escritor.',
      pedagogicalJustification:
        'Mantener la dirección creativa evita prosa homogénea y conserva una identidad literaria reconocible en toda la obra.',
    },
    {
      id: 'nx-wr-101-m4-a2',
      kind: 'application_case',
      title: 'Prompt narrativo para explorar alternativas sin perder la voz',
      objective:
        'Elegir el prompt más efectivo para destrabar una escena respetando el tono y los personajes existentes.',
      difficulty: 'Aplicación',
      scenario:
        'Tienes escrito un borrador donde dos hermanos discuten sobre vender la librería familiar, pero el diálogo suena demasiado explícito y plano. Quieres explorar subtexto sin que la IA reescriba toda tu novela con tono melodramático.',
      question: '¿Qué instrucción aprovecha mejor la IA manteniendo tu control autoral?',
      options: [
        {
          id: 'o1',
          text: 'Pegar la escena propia, especificar la relación real entre ambos hermanos, restringir el tono (sobrio, sin clichés melodramáticos) y pedir tres sugerencias puntuales de subtexto para revisar y reescribir tú mismo.',
        },
        {
          id: 'o2',
          text: 'Pedir «Haz esta escena diez veces más épica y dramática con un giro sorpresa enorme» sin dar contexto previo.',
        },
        {
          id: 'o3',
          text: 'Borrar tu escena y pedirle al modelo que invente dos personajes completamente nuevos.',
        },
        {
          id: 'o4',
          text: 'Escribir únicamente «Mejóralo» sin indicar qué problema percibes ni qué tono deseas conservar.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Los prompts narrativos efectivos aportan el fragmento real, el contexto psicológico y límites claros de tono, pidiendo opciones acotadas para decisión humana.',
      pedagogicalJustification:
        'Aprender a pedir diagnóstico y variantes concretas convierte a la IA en tallerista exigente en lugar de sustituto de la escritura.',
    },
  ],

  '05_MODULO_5': [
    {
      id: 'nx-wr-101-m5-a1',
      kind: 'order_sequence',
      title: 'Capas de revisión integral de un manuscrito',
      objective:
        'Aplicar un orden profesional de corrección que evite pulir comas en capítulos que aún requieren cambios estructurales.',
      difficulty: 'Inicial',
      instructions:
        'Ordena las pasadas de revisión desde la visión macroestructural (1) hasta el pulido final del documento (4).',
      steps: [
        {
          id: 's1',
          text: 'Revisión estructural: comprobar coherencia de trama, arcos de personajes, continuidad temporal y ritmo entre capítulos.',
        },
        {
          id: 's2',
          text: 'Revisión de escenas y estilo: depurar diálogos, precisión léxica, cadencia y voz narrativa.',
        },
        {
          id: 's3',
          text: 'Corrección ortotipográfica: verificar ortografía, puntuación, rayas de diálogo y uniformidad tipográfica.',
        },
        {
          id: 's4',
          text: 'Lectura final en voz alta y preparación de sinopsis comercial y ficha editorial del manuscrito.',
        },
      ],
      conceptExplanation:
        'La revisión profesional avanza de lo macro (estructura y coherencia) a lo micro (estilo y ortotipografía) para no malgastar trabajo.',
      pedagogicalJustification:
        'Distinguir corrección estructural de corrección ortográfica multiplica la calidad final de cualquier manuscrito extenso.',
    },
    {
      id: 'nx-wr-101-m5-a2',
      kind: 'match_columns',
      title: 'Piezas editoriales que acompañan el manuscrito',
      objective:
        'Diferenciar el propósito específico de la sinopsis editorial, la contraportada comercial y la hoja de estilo.',
      difficulty: 'Intermedia',
      instructions:
        'Empareja cada documento editorial con la función exacta que cumple.',
      leftHeader: 'Documento editorial',
      rightHeader: 'Propósito específico',
      pairs: [
        {
          id: 'p1',
          left: 'Sinopsis editorial',
          right: 'Resumen completo para editores que expone conflicto, giros principales y desenlace sin ocultar el final.',
        },
        {
          id: 'p2',
          left: 'Descripción de contraportada (blurb)',
          right: 'Texto breve para lectores que despierta intriga presentando premisa y tono sin arruinar el final.',
        },
        {
          id: 'p3',
          left: 'Hoja de estilo / biblia',
          right: 'Registro de nombres, fechas, edades, lugares y reglas gráficas para evitar contradicciones entre capítulos.',
        },
        {
          id: 'p4',
          left: 'Nota de autoría y transparencia',
          right: 'Declaración ética honesta sobre autoría humana y el alcance auxiliar de herramientas digitales usadas.',
        },
      ],
      conceptExplanation:
        'Cada paratexto responde a un lector distinto: el editor necesita ver la estructura completa (sinopsis), mientras que el lector potencial necesita una promesa atractiva sin spoilers (contraportada).',
      pedagogicalJustification:
        'Confundir sinopsis editorial con contraportada es un error común al presentar obras ante editoriales o plataformas digitales.',
    },
  ],

  '06_MODULO_6': [
    {
      id: 'nx-wr-101-m6-a1',
      kind: 'match_columns',
      title: 'Formatos de publicación y metadatos editoriales',
      objective:
        'Asociar formatos de salida y metadatos clave con su papel en la distribución digital e impresa.',
      difficulty: 'Inicial',
      instructions:
        'Une cada elemento editorial con su función técnica o comercial.',
      leftHeader: 'Formato / metadato',
      rightHeader: 'Función en publicación',
      pairs: [
        {
          id: 'p1',
          left: 'EPUB (texto fluido)',
          right: 'Permite que el lector ajuste tipografía y tamaño de letra cómodamente en lectores electrónicos y móviles.',
        },
        {
          id: 'p2',
          left: 'PDF maquetado con márgenes',
          right: 'Conserva diseño fijo, encabezados y numeración exacta para impresión bajo demanda o lectura de diseño cerrado.',
        },
        {
          id: 'p3',
          left: 'Categorías y palabras clave',
          right: 'Facilitan que lectores interesados descubran la novela en catálogos y buscadores digitales.',
        },
        {
          id: 'p4',
          left: 'Registro de autoría humana',
          right: 'Sustenta la titularidad creativa sobre las decisiones originales, estructura y redacción elaboradas por el autor.',
        },
      ],
      conceptExplanation:
        'La maquetación profesional adapta el archivo al soporte (EPUB fluido para e-readers, PDF fijo para impresión) y usa metadatos honestos para conectar con el público adecuado.',
      pedagogicalJustification:
        'Conocer estándares técnicos y éticos de publicación cierra el ciclo completo desde la idea inicial hasta el libro en manos del lector.',
    },
    {
      id: 'nx-wr-101-m6-a2',
      kind: 'identify_error',
      title: 'Ética editorial y derechos de autor en obras asistidas con IA',
      objective:
        'Detectar afirmaciones erróneas sobre propiedad intelectual, transparencia y registro de obras en la era de la IA.',
      difficulty: 'Intermedia',
      contextLabel: 'Consejo informal en un foro de autopublicación',
      statement:
        '«Puedes pedirle a un modelo que genere una novela completa sin intervención humana, copiar el estilo exacto de un autor vivo famoso usando su nombre en la portada y declararla como 100 % escrita a mano para engañar a la plataforma».',
      options: [
        {
          id: 'o1',
          text: 'Reúne graves errores legales y éticos: la generación puramente automatizada sin autoría humana carece de protección autoral sólida, suplantar a un autor vivo vulnera derechos y ocultar el uso cuando la plataforma exige transparencia viola sus políticas.',
        },
        {
          id: 'o2',
          text: 'El único problema es usar el nombre del autor en la portada; generar textos sin edición humana siempre está protegido automáticamente.',
        },
        {
          id: 'o3',
          text: 'No hay ningún inconveniente siempre que el libro se exporte en formato EPUB.',
        },
        {
          id: 'o4',
          text: 'El error está en autopublicar en digital, porque solo las editoriales impresas tienen derechos de autor.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'La legislación autoral protege la creación intelectual humana original; la transparencia editorial y el respeto a obras ajenas son pilares indispensables de una carrera literaria sostenible.',
      pedagogicalJustification:
        'Comprender los límites legales y éticos protege al autor contra retiros de catálogo, conflictos legales y pérdida de credibilidad ante lectores.',
    },
  ],
};

export const NX_AV_101_ACTIVITIES: CourseLearningActivitiesMap = {
  '01_MODULO_1': [
    {
      id: 'nx-av-101-m1-a1',
      kind: 'classify_concepts',
      title: 'Capacidades reales frente a expectativas irreales en video IA',
      objective:
        'Evaluar con realismo técnico qué resuelve bien el video generativo actual y dónde requiere planeación o control humano.',
      difficulty: 'Inicial',
      instructions:
        'Clasifica cada escenario como «Capacidad viable con planeación» o «Expectativa irreal / alto riesgo de fallo».',
      categories: [
        { id: 'via', label: 'Capacidad viable con planeación' },
        { id: 'irr', label: 'Expectativa irreal en una sola toma' },
      ],
      items: [
        {
          id: 'i1',
          text: 'Generar clips cortos de 3 a 5 segundos con una acción visual clara para unirlos después en montaje.',
          correctCategoryId: 'via',
        },
        {
          id: 'i2',
          text: 'Generar en un solo prompt una película continua de 10 minutos con ocho diálogos sincronizados y textos legibles en fondos.',
          correctCategoryId: 'irr',
        },
        {
          id: 'i3',
          text: 'Crear atmósferas conceptuales, transiciones estilizadas y planos de apoyo siguiendo una ficha de arte.',
          correctCategoryId: 'via',
        },
        {
          id: 'i4',
          text: 'Suponer que el modelo respetará física exacta de manos tocando instrumentos complejos sin revisar artefactos.',
          correctCategoryId: 'irr',
        },
      ],
      conceptExplanation:
        'La generación audiovisual con IA brilla en planos cortos bien dirigidos que luego se articulan en edición, no en secuencias extensas generadas de una sola vez sin supervisión.',
      pedagogicalJustification:
        'Ajustar las expectativas desde el primer módulo evita frustración técnica y permite diseñar conceptos viables incluso en planes gratuitos.',
    },
    {
      id: 'nx-av-101-m1-a2',
      kind: 'match_columns',
      title: 'Formatos, relaciones de aspecto y criterio de uso',
      objective:
        'Asociar cada relación de aspecto y decisión inicial con el canal donde ofrece mejor desempeño.',
      difficulty: 'Intermedia',
      instructions:
        'Empareja cada formato o decisión inicial con su aplicación audiovisual recomendada.',
      leftHeader: 'Especificación',
      rightHeader: 'Aplicación adecuada',
      pairs: [
        {
          id: 'p1',
          left: 'Vertical 9:16 (1080×1920)',
          right: 'Piezas diseñadas desde origen para consumo móvil a pantalla completa (Reels, TikTok, Shorts).',
        },
        {
          id: 'p2',
          left: 'Horizontal 16:9 (1920×1080)',
          right: 'Cortometrajes narrativos, presentaciones, YouTube y pantallas de escritorio o televisión.',
        },
        {
          id: 'p3',
          left: 'Planificación en capas gratuitas',
          right: 'Validar concepto, estilo y guion en texto e imagen fija antes de consumir créditos de video.',
        },
        {
          id: 'p4',
          left: 'Uso ético de imagen y voz',
          right: 'Evitar suplantar rostros o voces de personas reales sin consentimiento expreso.',
        },
      ],
      conceptExplanation:
        'Definir desde el inicio la relación de aspecto, el presupuesto de créditos y los límites éticos ahorra regeneraciones costosas y recortes destructivos.',
      pedagogicalJustification:
        'Elegir 9:16 o 16:9 antes de generar las primeras imágenes garantiza encuadres pensados para la pantalla final.',
    },
  ],

  '02_MODULO_2': [
    {
      id: 'nx-av-101-m2-a1',
      kind: 'order_sequence',
      title: 'Del concepto abstracto al storyboard listo para generar',
      objective:
        'Ordenar las fases de preproducción narrativa necesarias antes de escribir prompts de video.',
      difficulty: 'Inicial',
      instructions:
        'Ordena del 1 al 4 los pasos para transformar una idea en un desglose visual viable.',
      steps: [
        {
          id: 's1',
          text: 'Definir la premisa de 1 frase, el público y la estructura en tres actos comprimidos (inicio, giro y cierre).',
        },
        {
          id: 's2',
          text: 'Escribir el guion audiovisual breve indicando narración/audio y duración estimada por bloque.',
        },
        {
          id: 's3',
          text: 'Desglosar el guion en escenas y planos cortos (3–5 s) con objetivo visual concreto.',
        },
        {
          id: 's4',
          text: 'Elaborar un storyboard con encuadres, paleta y notas de continuidad entre planos consecutivos.',
        },
      ],
      conceptExplanation:
        'Un video generado con IA solo deja de parecer una galería aleatoria de clips cuando responde a una estructura narrativa y a un storyboard coherente.',
      pedagogicalJustification:
        'Planificar en planos breves reduce el desperdicio de generaciones y asegura continuidad emocional de principio a fin.',
    },
    {
      id: 'nx-av-101-m2-a2',
      kind: 'identify_error',
      title: 'Galería visual dispersa frente a narrativa breve',
      objective:
        'Identificar por qué muchos videos iniciales hechos con IA aburren a los pocos segundos pese a tener imágenes llamativas.',
      difficulty: 'Intermedia',
      contextLabel: 'Diagnóstico de un teaser de 45 segundos',
      statement:
        '«El teaser muestra doce planos espectaculares sin conexión entre sí —un dragón neón, luego una oficina realista, después un astronauta en acuarela—, porque en video con IA basta con sorprender visualmente sin historia ni continuidad».',
      options: [
        {
          id: 'o1',
          text: 'El error es confundir impacto aislado con narrativa: sin hilo conductor, estilo coherente ni progresión de principio a cierre, el espectador desconecta rápidamente.',
        },
        {
          id: 'o2',
          text: 'El error es durar 45 segundos; un video IA debe durar al menos 20 minutos para tener historia.',
        },
        {
          id: 'o3',
          text: 'No hay error alguno porque mezclar estilos visuales incompatibles siempre fortalece la continuidad.',
        },
        {
          id: 'o4',
          text: 'El único problema es incluir un astronauta en lugar de paisajes urbanos.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Incluso una pieza de 40 segundos necesita planteamiento, desarrollo y resolución articulados bajo una dirección artística reconocible.',
      pedagogicalJustification:
        'La narrativa y la unidad estética son las que diferencian una obra audiovisual memorable de una prueba técnica pasajera.',
    },
  ],

  '03_MODULO_3': [
    {
      id: 'nx-av-101-m3-a1',
      kind: 'fill_blanks',
      title: 'Consistencia de personajes, dirección artística y keyframes',
      objective:
        'Aplicar las técnicas que permiten mantener rostros, vestuario y escenarios estables a lo largo de varias escenas.',
      difficulty: 'Inicial',
      instructions:
        'Completa las oraciones con el concepto técnico correcto.',
      wordBank: [
        'ficha maestra',
        'keyframes',
        'dirección artística',
        'rasgos ancla',
        'compresión',
      ],
      sentences: [
        {
          id: 'f1',
          before: 'Describir edad aproximada, peinado, prenda distintiva y paleta fija en una',
          after: 'permite reutilizar el mismo personaje en todas las escenas.',
          correctAnswer: 'ficha maestra',
        },
        {
          id: 'f2',
          before: 'Los detalles visuales específicos y repetibles —como un abrigo ocre y gafas redondas— funcionan como',
          after: 'de identidad visual.',
          correctAnswer: 'rasgos ancla',
        },
        {
          id: 'f3',
          before: 'Generar imágenes base consistentes para usarlas como fotogramas guía o',
          after: 'mejora enormemente la estabilidad antes de animar en video.',
          correctAnswer: 'keyframes',
        },
      ],
      conceptExplanation:
        'La consistencia en video IA no ocurre por azar: se diseña mediante fichas maestras con rasgos ancla, dirección artística unificada y keyframes de referencia.',
      pedagogicalJustification:
        'Trabajar primero la consistencia en imagen fija (image-to-video) ahorra intentos y entrega resultados mucho más coherentes que text-to-video aislado.',
    },
    {
      id: 'nx-av-101-m3-a2',
      kind: 'application_case',
      title: 'Corrección de inconsistencia visual en una miniserie de 4 planos',
      objective:
        'Seleccionar la estrategia de diseño más eficaz cuando un personaje cambia de rostro y ropa entre escenas.',
      difficulty: 'Aplicación',
      scenario:
        'Creas una historia de 4 escenas protagonizada por una botánica llamada Sofía. En cada escena redactaste descripciones distintas («mujer joven», «chica exploradora», «científica moderna») y el resultado muestra cuatro personas irreconocibles con estilos de iluminación opuestos.',
      question: '¿Cómo debes rehacer tu flujo para lograr continuidad visual sólida?',
      options: [
        {
          id: 'o1',
          text: 'Redactar una ficha fija con rasgos ancla idénticos y una paleta/iluminación uniforme, generar primero los keyframes de referencia de Sofía y usarlos como base para animar cada plano.',
        },
        {
          id: 'o2',
          text: 'Usar sinónimos distintos en cada prompt para que el modelo no se aburra de leer las mismas palabras.',
        },
        {
          id: 'o3',
          text: 'Cambiar el estilo visual de realista a cómic en la escena 3 para disimular el cambio de rostro.',
        },
        {
          id: 'o4',
          text: 'Aumentar la velocidad de los cortes al doble para que nadie note que cambió de personaje.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Repetir descriptores exactos de personaje, vestuario y dirección artística junto con referencias visuales (keyframes) ancla la identidad entre planos.',
      pedagogicalJustification:
        'La consistencia visual es el rasgo más claro de madurez en dirección audiovisual asistida por IA.',
    },
  ],

  '04_MODULO_4': [
    {
      id: 'nx-av-101-m4-a1',
      kind: 'classify_concepts',
      title: 'Componentes de un prompt cinematográfico de movimiento',
      objective:
        'Identificar los cuatro bloques esenciales de una instrucción de movimiento efectiva para video IA.',
      difficulty: 'Inicial',
      instructions:
        'Clasifica cada fragmento de prompt según el elemento cinematográfico que controla.',
      categories: [
        { id: 'acc', label: 'Sujeto y acción específica' },
        { id: 'cam', label: 'Movimiento de cámara y encuadre' },
        { id: 'atm', label: 'Iluminación y atmósfera' },
      ],
      items: [
        {
          id: 'i1',
          text: '«Travelling frontal lento en plano medio manteniendo el horizonte estable».',
          correctCategoryId: 'cam',
        },
        {
          id: 'i2',
          text: '«La artesana inclina la vasija y vierte esmalte azul con gesto pausado».',
          correctCategoryId: 'acc',
        },
        {
          id: 'i3',
          text: '«Luz dorada lateral entrando por persianas, partículas de polvo suaves en el aire».',
          correctCategoryId: 'atm',
        },
        {
          id: 'i4',
          text: '«Paneo horizontal suave de izquierda a derecha en plano general».',
          correctCategoryId: 'cam',
        },
      ],
      conceptExplanation:
        'Un prompt de video efectivo describe una sola acción clara, un único movimiento de cámara comprensible y una atmósfera luminosa precisa.',
      pedagogicalJustification:
        'Sobrecargar un clip de 4 segundos con tres acciones y cuatro movimientos de cámara produce deformaciones y pérdida de control.',
    },
    {
      id: 'nx-av-101-m4-a2',
      kind: 'identify_error',
      title: 'Control de calidad y detección de artefactos en clips IA',
      objective:
        'Reconocer cuándo conviene descartar, recortar o regenerar un clip con fallas físicas antes del montaje.',
      difficulty: 'Intermedia',
      contextLabel: 'Revisión de clips generados para un comercial',
      statement:
        '«En el segundo 3 del clip, la taza de café atraviesa la mano del personaje y aparecen seis dedos, pero el productor decide dejarlo tal cual en el montaje porque la iluminación del fondo quedó muy bonita».',
      options: [
        {
          id: 'o1',
          text: 'El error es priorizar el fondo sobre un artefacto evidente en el foco de atención: debe recortarse el clip antes del segundo 3 o regenerarse simplificando el gesto de manos.',
        },
        {
          id: 'o2',
          text: 'No hay error porque las audiencias nunca miran las manos ni los objetos centrales del plano.',
        },
        {
          id: 'o3',
          text: 'El problema se corrige subiendo el volumen de la música en el segundo 3.',
        },
        {
          id: 'o4',
          text: 'La única solución es borrar todo el proyecto y cambiar de temática.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'El control de calidad revisa anatomía, física de objetos, parpadeos de textura y coherencia espacial; muchas veces basta cortar antes del fallo o simplificar la acción en el prompt.',
      pedagogicalJustification:
        'Un solo artefacto grotesco destruye la credibilidad de toda una pieza; saber recortar o regenerar con criterio distingue el acabado profesional.',
    },
  ],

  '05_MODULO_5': [
    {
      id: 'nx-av-101-m5-a1',
      kind: 'order_sequence',
      title: 'Montaje y acabado audiovisual en cuatro pasadas',
      objective:
        'Aplicar una metodología ordenada de postproducción para ensamblar clips IA en una obra cohesiva.',
      difficulty: 'Inicial',
      instructions:
        'Ordena las pasadas de montaje del 1 al 4 desde la estructura visual hasta la exportación.',
      steps: [
        {
          id: 's1',
          text: 'Seleccionar las mejores tomas limpias de artefactos y armar la secuencia narrativa base en la línea de tiempo.',
        },
        {
          id: 's2',
          text: 'Ajustar ritmo de cortes, duración por plano y coherencia cromática entre clips.',
        },
        {
          id: 's3',
          text: 'Integrar narración, efectos de sonido (SFX) y música balanceando niveles para que la voz destaque con claridad.',
        },
        {
          id: 's4',
          text: 'Añadir subtítulos accesibles dentro de zonas seguras y exportar en el formato objetivo (16:9 o 9:16).',
        },
      ],
      conceptExplanation:
        'El montaje da vida emocional a los clips generados: el ritmo de corte, el diseño sonoro y la igualación visual unifican tomas independientes en una sola historia.',
      pedagogicalJustification:
        'Trabajar por pasadas evita perder tiempo sincronizando subtítulos o música sobre un orden de planos todavía inestable.',
    },
    {
      id: 'nx-av-101-m5-a2',
      kind: 'fill_blanks',
      title: 'Diseño sonoro y accesibilidad en piezas generadas con IA',
      objective:
        'Afianzar los elementos auditivos y textuales que elevan la percepción profesional de un video IA.',
      difficulty: 'Intermedia',
      instructions:
        'Completa las frases con el recurso de postproducción adecuado.',
      wordBank: [
        'efectos de sonido',
        'subtítulos accesibles',
        'igualación de color',
        'ritmo de corte',
        'sobreexposición',
      ],
      sentences: [
        {
          id: 'f1',
          before: 'Incorporar ambientes sutiles y',
          after: '(pasos, viento, puertas) hace que las escenas generadas con IA se sientan físicamente reales.',
          correctAnswer: 'efectos de sonido',
        },
        {
          id: 'f2',
          before: 'Ajustar brillo, contraste y temperatura cromática entre clips de distintas generaciones se conoce como',
          after: '.',
          correctAnswer: 'igualación de color',
        },
        {
          id: 'f3',
          before: 'Agregar',
          after: 'con buen contraste y sincronía permite que cualquier persona comprenda el mensaje incluso sin audio.',
          correctAnswer: 'subtítulos accesibles',
        },
      ],
      conceptExplanation:
        'El sonido ambiental (foley/SFX) y la igualación cromática disimulan el origen fragmentado de los clips y cohesionan la experiencia audiovisual.',
      pedagogicalJustification:
        'El diseño sonoro suele aportar la mitad de la sensación de realismo y calidad cinematográfica de un video corto.',
    },
  ],

  '06_MODULO_6': [
    {
      id: 'nx-av-101-m6-a1',
      kind: 'application_case',
      title: 'Lectura de retención para iterar un cortometraje IA',
      objective:
        'Interpretar una caída temprana en la curva de retención y elegir la mejora editorial más precisa.',
      difficulty: 'Aplicación',
      scenario:
        'Publicaste un video narrativo de 60 segundos creado con IA. Las estadísticas muestran que el 62 % de la audiencia abandona durante los primeros 4 segundos —donde aparece un logotipo animado lento sin texto ni acción—, pero quienes superan el segundo 5 llegan casi hasta el final.',
      question: '¿Qué conclusión y ajuste basados en evidencia corresponden?',
      options: [
        {
          id: 'o1',
          text: 'El desarrollo y el cierre funcionan bien, pero la apertura es lenta: eliminar el logotipo inicial largo y abrir directamente con el plano más intrigante y un gancho claro.',
        },
        {
          id: 'o2',
          text: 'Rehacer por completo el final del video y alargar la animación del logotipo inicial a 10 segundos.',
        },
        {
          id: 'o3',
          text: 'Concluir que la temática no interesa a nadie y eliminar el canal.',
        },
        {
          id: 'o4',
          text: 'Bajar la calidad de exportación para que el archivo pese menos.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'La curva de retención identifica exactamente qué segundo pierde interés; una caída abrupta en los primeros 3–5 segundos señala un problema de apertura (hook), no del cuerpo central.',
      pedagogicalJustification:
        'Iterar con evidencia evita descartar ideas valiosas y concentra el esfuerzo creativo en el punto exacto de fricción.',
    },
    {
      id: 'nx-av-101-m6-a2',
      kind: 'match_columns',
      title: 'Empaquetado, propiedad intelectual y transparencia sintética',
      objective:
        'Relacionar buenas prácticas de distribución profesional con su impacto legal y de audiencia.',
      difficulty: 'Intermedia',
      instructions:
        'Empareja cada práctica de publicación profesional con su propósito estratégico o ético.',
      leftHeader: 'Práctica profesional',
      rightHeader: 'Beneficio o cumplimiento',
      pairs: [
        {
          id: 'p1',
          left: 'Etiquetado de contenido sintético',
          right: 'Cumple políticas de plataformas y mantiene la confianza del público cuando hay escenas realistas generadas con IA.',
        },
        {
          id: 'p2',
          left: 'Miniatura y título coherentes',
          right: 'Representan fielmente el contenido sin engaño (clickbait) para atraer espectadores que sí permanecen viendo.',
        },
        {
          id: 'p3',
          left: 'Revisión de términos de licencia',
          right: 'Confirma si el plan de la herramienta autoriza uso comercial de los clips y la música empleada.',
        },
        {
          id: 'p4',
          left: 'Empaquetado multiplataforma',
          right: 'Adapta encuadre, ritmo y descripción a cada red en vez de republicar un archivo incompatible con marcas de agua.',
        },
      ],
      conceptExplanation:
        'Un flujo audiovisual sostenible une empaquetado inteligente por plataforma, licencias comerciales claras y divulgación honesta de medios sintéticos.',
      pedagogicalJustification:
        'Construir reputación transparente protege tus canales contra desmonetizaciones y abre puertas a colaboraciones profesionales.',
    },
  ],
};
