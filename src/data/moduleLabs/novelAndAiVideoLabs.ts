import type { ModuleLabConfig } from './types';

export const NOVEL_AND_AI_VIDEO_LABS: ModuleLabConfig[] = [
  // =========================================================================
  // AU-WR-101 — Escritura de Novelas de Ficción con Inteligencia Artificial (6 módulos)
  // =========================================================================
  {
    id: 'AU-WR-101::01_MODULO_1',
    courseCode: 'NX-WR-101',
    officialAuCode: 'AU-WR-101',
    moduleDocKey: '01_MODULO_1',
    moduleNumber: 1,
    moduleTitle: 'El nacimiento de una historia',
    pedagogicalType: 'Taller de construcción',
    moduleFocus:
      'Transforma una idea difusa en una premisa literaria (logline) con protagonista, deseo, obstáculo y lo que está en juego, reservando siempre tu voz autoral.',
    visualSchema: {
      archetype: 'explorable_flow',
      title: 'Fórmula viva de una premisa narrativa sólida',
      subtitle: 'Toca cada pieza para ver qué sostiene la atención desde la primera página',
      caption: 'Una buena premisa no cuenta todo el argumento: plantea una tensión irresistible que exige respuestas.',
      nodes: [
        {
          id: 'wr1-n1',
          tag: '1. Protagonista',
          title: 'Alguien con rasgo y grieta',
          shortDesc: 'Quién vive la historia',
          detail: 'Define ocupación, circunstancia concreta y una vulnerabilidad que hace difícil su reto.',
        },
        {
          id: 'wr1-n2',
          tag: '2. Detonante + Deseo',
          title: 'Meta clara y urgente',
          shortDesc: 'Qué busca lograr',
          detail: 'Un hecho altera su normalidad y lo empuja a perseguir un objetivo visible y medible.',
          highlight: true,
        },
        {
          id: 'wr1-n3',
          tag: '3. Obstáculo',
          title: 'Oposición real',
          shortDesc: 'Quién o qué lo frena',
          detail: 'Antagonista, dilema moral o fuerza del entorno con motivación propia y peso real.',
        },
        {
          id: 'wr1-n4',
          tag: '4. Lo que está en juego',
          title: 'Consecuencia si falla',
          shortDesc: 'Costo emocional o vital',
          detail: 'Sin riesgo tangible (perder un vínculo, su libertad o su identidad), la trama pierde urgencia.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'La semilla con código genético completo vs. una caja de palabras sueltas',
      concept: 'Premisa (Logline) y conflicto germinal',
      everydayImage:
        'En una semilla ya está definido qué árbol crecerá y qué raíces necesitará; así funciona una premisa bien planteada antes de escribir 200 páginas.',
      explanation:
        'Aclarar protagonista, deseo, obstáculo y riesgo desde el Módulo 1 evita escribir diez capítulos sin rumbo ni tensión.',
      limitNote:
        'Límite de la analogía: a diferencia de una semilla biológica fija, el autor puede podar y transformar su premisa conforme descubre la voz de la novela.',
    },
    guidedCase: {
      title: 'Convertir un tema vago en premisa publicable',
      scenario: 'Un autor quiere escribir una novela de misterio ambientada en un pueblo costero.',
      wrongLabel: 'Tema abstracto sin conflicto ni protagonista',
      wrongExample: '«Es una novela sobre secretos familiares, el mar y el paso del tiempo en un pueblo antiguo.»',
      wrongWhy:
        'Describe atmósfera, pero no hay protagonista concreto, meta urgente ni qué pierde si fracasa.',
      rightLabel: 'Premisa con tensión y dirección narrativa',
      rightExample:
        '«Cuando una restauradora de faros hereda un diario con coordenadas borradas, debe descubrir quién saboteó el naufragio de su padre antes de que la venta del puerto borre las pruebas para siempre.»',
      rightWhy:
        'Contiene protagonista concreta, incidente, meta verificable, oposición y reloj de urgencia.',
    },
    activity: {
      kind: 'builder',
      activityId: 'lab-au-wr-101-m1',
      title: 'Constructor de premisa literaria (Logline)',
      instruction:
        'Selecciona una opción por bloque para construir una premisa con conflicto narrativo real y tono propio.',
      outputLabel: 'Premisa narrativa ensamblada',
      slots: [
        {
          id: 'wr1-slot-pro',
          label: '1. Protagonista y detonante',
          options: [
            {
              id: 'wr1-p-weak',
              label: 'Personaje genérico sin detonante',
              snippet: 'Un joven normal vive en una ciudad cualquiera y piensa mucho sobre la vida.',
              quality: 'weak',
              feedback: 'Demasiado pasivo: falta un rasgo distintivo y un hecho que rompa su equilibrio inicial.',
            },
            {
              id: 'wr1-p-strong',
              label: 'Protagonista específico ante quiebre',
              snippet:
                'Una archivista de biblioteca nocturna descubre una carta firmada con su propia letra fechada treinta años antes de su nacimiento.',
              quality: 'strong',
              feedback: 'Excelente: despierta intriga inmediata y perfila un mundo concreto.',
            },
          ],
        },
        {
          id: 'wr1-slot-con',
          label: '2. Obstáculo y oposición',
          options: [
            {
              id: 'wr1-c-weak',
              label: 'Todo se resuelve fácilmente sin oposición',
              snippet: 'Pregunta a un conocido, recibe toda la verdad al día siguiente y nadie intenta detenerla.',
              quality: 'weak',
              feedback: 'Sin resistencia no hay trama ni capítulos que sostener.',
            },
            {
              id: 'wr1-c-strong',
              label: 'Oposición con intereses propios',
              snippet:
                'El director del archivo destruye los registros antiguos cada viernes y sospecha que ella está hurgando en el sótano cerrado.',
              quality: 'strong',
              feedback: 'Excelente: introduce antagonista activo y presión temporal real.',
            },
          ],
        },
        {
          id: 'wr1-slot-stk',
          label: '3. Qué está en juego (Apuesta)',
          options: [
            {
              id: 'wr1-s-weak',
              label: 'Sin consecuencias si abandona',
              snippet: 'Si decide dejar de investigar, su vida continúa exactamente igual.',
              quality: 'weak',
              feedback: 'Si al personaje no le cuesta nada rendirse, el lector pierde interés.',
            },
            {
              id: 'wr1-s-strong',
              label: 'Costo personal y moral real',
              snippet:
                'Debe revelar el origen de la carta antes del cierre definitivo del edificio o perderá la única prueba para exonerar a su hermana.',
              quality: 'strong',
              feedback: 'Excelente: une conflicto externo (el tiempo/archivo) con vínculo emocional genuino.',
            },
          ],
        },
      ],
      strongSynthesisNote:
        'Tu premisa ya sostiene una novela completa: tiene detonante memorable, oposición activa y una apuesta emocional auténtica nacida de tu criterio.',
      rubricCriteria: [
        'Identifica claramente quién protagoniza y qué incidente rompe su rutina.',
        'Plantea un obstáculo real que impide soluciones fáciles.',
        'Deja claro qué pierde el protagonista si fracasa.',
      ],
    },
    visualSummary: [
      'Una idea o tema necesita protagonista, objetivo, obstáculo y apuesta para volverse novela.',
      'El género literario establece un pacto de expectativas con el lector (tono, ritmo y promesa).',
      'La IA puede ayudarte a explorar preguntas «¿y si...?», pero la premisa y visión nacen del autor.',
    ],
    miniGlossary: [
      {
        term: 'Premisa (Logline)',
        definition: 'Síntesis en 1–2 oraciones del corazón dramático de una historia.',
      },
      {
        term: 'Incidente incitador',
        definition: 'Suceso que quiebra el equilibrio inicial del protagonista y pone en marcha la trama.',
      },
      {
        term: 'Apuesta narrativa (Stakes)',
        definition: 'Lo que el protagonista gana o pierde irreversiblemente según sus decisiones.',
      },
    ],
    reflectionChallenge: {
      title: 'Redacta tu propia premisa en máximo 45 palabras',
      prompt:
        'Escribe la premisa original de tu novela incluyendo protagonista, incidente, obstáculo y apuesta, sin usar adjetivos vacíos («increíble», «épica»).',
      checklist: [
        'Nombré una ocupación o rasgo concreto del protagonista.',
        'Incluí un conflicto claro que exige acción.',
        'La idea y el enfoque emocional reflejan mi propia voz autoral.',
      ],
    },
  },

  {
    id: 'AU-WR-101::02_MODULO_2',
    courseCode: 'NX-WR-101',
    officialAuCode: 'AU-WR-101',
    moduleDocKey: '02_MODULO_2',
    moduleNumber: 2,
    moduleTitle: 'Creación de personajes y mundos',
    pedagogicalType: 'Laboratorio de análisis',
    moduleFocus:
      'Construye personajes tridimensionales con contradicciones, deseo vs. necesidad y mundos coherentes con reglas internas consistentes.',
    visualSchema: {
      archetype: 'canvas_grid',
      title: 'Anatomía de un personaje vivo y su mundo coherente',
      subtitle: 'Toca cada dimensión para evitar personajes planos o escenarios decorativos',
      caption: 'Los lectores recuerdan personajes imperfectos que toman decisiones difíciles, no fichas biográficas interminables.',
      nodes: [
        {
          id: 'wr2-n1',
          tag: 'Deseo vs. Necesidad',
          title: 'Motor psicológico interno',
          shortDesc: 'Lo que busca vs. lo que ignora',
          detail: 'El deseo mueve la trama externa (ganar, escapar); la necesidad oculta genera el arco de transformación.',
          highlight: true,
        },
        {
          id: 'wr2-n2',
          tag: 'Herida y defecto',
          title: 'Vulnerabilidad creíble',
          shortDesc: 'Contradicción humana',
          detail: 'Miedos, sesgos y defectos reales provocan errores propios que complican la historia orgánicamente.',
          highlight: true,
        },
        {
          id: 'wr2-n3',
          tag: 'Red de relaciones',
          title: 'Fricción entre personajes',
          shortDesc: 'Aliados y rivales',
          detail: 'Cada personaje secundario tiene su propia meta que a veces choca con la del protagonista.',
        },
        {
          id: 'wr2-n4',
          tag: 'Reglas del mundo',
          title: 'Coherencia y límites',
          shortDesc: 'Biblia de escenario',
          detail: 'Sea un barrio actual o una ciudad fantástica, el escenario impone costos, costumbres y límites consistentes.',
        },
      ],
    },
    analogy: {
      title: 'Un retrato al óleo con luces y sombras vs. una silueta recortada en cartulina blanca',
      concept: 'Tridimensionalidad y contradicción del personaje',
      everydayImage:
        'Sin sombras ni matices un rostro parece plano e irreal; en narrativa, las dudas y defectos dan volumen humano.',
      explanation:
        'Un personaje que siempre acierta y nunca duda carece de arco dramático y desconecta emocionalmente al lector.',
      limitNote:
        'Límite de la analogía: crear defectos no significa hacer a un personaje insoportable sin motivos; sus errores deben nacer de temores comprensibles.',
    },
    guidedCase: {
      title: 'Corregir una ficha de antagonista y escenario',
      scenario: 'Novela de ficción especulativa sobre una ciudad con escasez de agua.',
      wrongLabel: 'Villano malvado «porque sí» y mundo sin consecuencias',
      wrongExample: 'El antagonista quiere arruinar al pueblo solo por maldad y los héroes viajan en agua ilimitada sin explicar de dónde sale.',
      wrongWhy:
        'Rompe la verosimilitud interna y convierte el conflicto en caricatura predecible.',
      rightLabel: 'Antagonista con lógica propia y mundo con costo real',
      rightExample:
        'La administradora raciona el agua porque cree que salvar la reserva central es la única forma de sobrevivir al verano; cada viaje obliga a negociar suministros.',
      rightWhy:
        'Eleva el dilema moral y convierte el escenario en un actor real de la trama.',
    },
    activity: {
      kind: 'spot_error',
      activityId: 'lab-au-wr-101-m2',
      title: 'Diagnóstico literario: Detecta el fallo en esta ficha de personaje y mundo',
      instruction:
        'Revisa el borrador de ficha creativa de una novela y señala el elemento que debilita la credibilidad dramática.',
      artifactTitle: 'Borrador de ficha de protagonista y ambientación',
      artifactExcerpt:
        '«1) Ambientación: un pueblo minero de 1950 con invierno severo y comunicaciones limitadas por telégrafo. 2) Protagonista (Julián): jamás comete errores, domina seis idiomas y todas las técnicas de investigación sin haberlas estudiado, carece de miedos o defectos y todos los personajes secundarios obedecen sin cuestionarlo. 3) Relación clave: su hermana menor duda de sus decisiones porque teme perder la casa familiar.»',
      options: [
        {
          id: 'wr2-e1',
          label: 'Ambientar la novela en un pueblo de 1950 con restricciones reales de clima y telégrafo.',
          isError: false,
          explanation: 'Las restricciones históricas y climáticas concretas enriquecen el conflicto y la atmósfera.',
        },
        {
          id: 'wr2-e2',
          label: 'Diseñar a Julián como un protagonista perfecto sin miedos, errores ni límites creíbles.',
          isError: true,
          explanation:
            '¡Exacto! Un protagonista invencible sin vulnerabilidades ni costo al equivocarse elimina la tensión y bloquea cualquier arco de evolución.',
        },
        {
          id: 'wr2-e3',
          label: 'Crear fricción real con su hermana menor porque tienen prioridades emocionales distintas.',
          isError: false,
          explanation: 'El choque de prioridades entre seres queridos genera escenas humanas memorables.',
        },
      ],
    },
    visualSummary: [
      'Un personaje memorable une un deseo externo claro con una herida o defecto humano.',
      'El antagonista resulta más potente cuando tiene razones comprensibles desde su propia perspectiva.',
      'Las reglas y límites del mundo deben sostenerse coherentemente de principio a fin.',
    ],
    miniGlossary: [
      {
        term: 'Arco del personaje',
        definition: 'Transformación interna gradual que experimenta un personaje a raíz de las pruebas vividas.',
      },
      {
        term: 'Biblia de mundo (Worldbuilding)',
        definition: 'Documento de referencia donde registras geografía, normas, tiempos y datos fijos para evitar contradicciones.',
      },
      {
        term: 'Verosimilitud',
        definition: 'Coherencia interna que hace creíble una historia dentro de sus propias reglas.',
      },
    ],
    reflectionChallenge: {
      title: 'Ficha relámpago de contradicción humana',
      prompt:
        'Para tu protagonista, escribe: (1) su mayor virtud, (2) cómo esa misma virtud se vuelve su defecto bajo presión y (3) qué secreto evita contar.',
      checklist: [
        'Evité una lista superficial solo de color de ojos o estatura.',
        'Conecté su defecto con decisiones difíciles que tomará en la trama.',
        'Definí al menos 1 regla fija del escenario donde vive.',
      ],
    },
  },

  {
    id: 'AU-WR-101::03_MODULO_3',
    courseCode: 'NX-WR-101',
    officialAuCode: 'AU-WR-101',
    moduleDocKey: '03_MODULO_3',
    moduleNumber: 3,
    moduleTitle: 'Construcción de la novela',
    pedagogicalType: 'Práctica guiada',
    moduleFocus:
      'Organiza actos, escaleta de capítulos, tensión progresiva, punto de vista del narrador y escenas con propósito y diálogos con subtexto.',
    visualSchema: {
      archetype: 'curve_timeline',
      title: 'Arquitectura narrativa en tres actos y curva de tensión',
      subtitle: 'Toca cada hito estructural para entender su función en el ritmo',
      caption: 'Cada capítulo debe cambiar algo: si al final de una escena todo sigue igual que al inicio, esa escena sobra o le falta conflicto.',
      nodes: [
        {
          id: 'wr3-n1',
          tag: 'Acto I · 25 %',
          title: 'Mundo ordinario + Incidente',
          shortDesc: 'Cruce del umbral',
          detail: 'Presenta al personaje, desata el conflicto y lo lleva a tomar la decisión sin retorno de actuar.',
        },
        {
          id: 'wr3-n2',
          tag: 'Acto II-A · 25 %',
          title: 'Pruebas y giro intermedio',
          shortDesc: 'Escalada y revelación',
          detail: 'Los planes iniciales fallan o se complican hasta un punto medio que cambia la comprensión del problema.',
          highlight: true,
        },
        {
          id: 'wr3-n3',
          tag: 'Acto II-B · 25 %',
          title: 'Crisis y noche oscura',
          shortDesc: 'Máxima pérdida',
          detail: 'Las consecuencias alcanzan al protagonista y lo obligan a replantear su actitud interna.',
        },
        {
          id: 'wr3-n4',
          tag: 'Acto III · 25 %',
          title: 'Clímax y desenlace',
          shortDesc: 'Decisión definitiva',
          detail: 'Enfrentamiento decisivo donde demuestra quién es ahora, seguido de un cierre resonante y coherente.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'Escalar una montaña con campamentos intermedios vs. caminar en círculo sobre terreno plano',
      concept: 'Escaleta de capítulos y causalidad «pero / por lo tanto»',
      everydayImage:
        'Cada campamento sube el nivel de exigencia y vista; unir escenas con «y luego pasó esto» aplana la tensión, mientras «pero / por lo tanto» impulsa hacia arriba.',
      explanation:
        'Una escaleta flexible conecta cada capítulo como causa y consecuencia del anterior hasta el clímax.',
      limitNote:
        'Límite de la analogía: no todas las escenas deben ser explosivas; las escenas breves de respiro permiten asimilar pérdidas y profundizar vínculos.',
    },
    guidedCase: {
      title: 'Dar tensión a un diálogo informativo entre dos personajes',
      scenario: 'Necesitas que el lector descubra que el tren saldrá antes de medianoche.',
      wrongLabel: 'Diálogo expositivo plano (sin subtexto)',
      wrongExample: '«Hola hermana, como sabes el tren de carga sale a las 11:30 y somos huérfanos desde 1998.»',
      wrongWhy:
        'Suena artificial porque ambos personajes ya saben eso; solo lo repiten para informar al lector.',
      rightLabel: 'Diálogo con objetivo oculto y fricción',
      rightExample:
        '«—Guarda el abrigo, aún falta una hora. —Adelantaron la salida media hora y no pensabas decírmelo, ¿verdad?»',
      rightWhy:
        'Transmite el dato práctico mientras revela desconfianza y conflicto entre ambos personajes.',
    },
    activity: {
      kind: 'sequence',
      activityId: 'lab-au-wr-101-m3',
      title: 'Ordena la estructura progresiva de una novela y sus escenas',
      instruction:
        'Coloca los 5 hitos narrativos en la secuencia que sostiene tensión y evolución coherente.',
      steps: [
        { id: 'wr3-s1', text: 'Planteamiento e incidente incitador que rompe la rutina y obliga a tomar postura.' },
        { id: 'wr3-s2', text: 'Desarrollo con obstáculos crecientes donde cada intento tiene consecuencias nuevas.' },
        { id: 'wr3-s3', text: 'Punto medio y crisis: revelación clave que derrumba el plan inicial y exige cambiar.' },
        { id: 'wr3-s4', text: 'Clímax: enfrentamiento o decisión decisiva donde todo lo apostado se resuelve.' },
        { id: 'wr3-s5', text: 'Desenlace: cierre coherente que muestra la nueva realidad y la transformación del protagonista.' },
      ],
      successExplanation:
        'Exacto: la causalidad progresiva construye un clímax ganado y un desenlace satisfactorio.',
      retryHint:
        'Observa el ascenso de tensión: qué rompe la normalidad, qué derrumba el plan antes del final y qué momento define el resultado.',
    },
    visualSummary: [
      'Conecta escenas por causalidad («pero / por lo tanto»), no por simple acumulación («y luego»).',
      'Mantén consistente el punto de vista del narrador dentro de cada escena.',
      'El buen diálogo revela tensiones y deseos ocultos (subtexto), no solo datos obvios.',
    ],
    miniGlossary: [
      {
        term: 'Escaleta',
        definition: 'Esquema secuencial de capítulos y escenas que indica objetivo, conflicto y giro de cada unidad.',
      },
      {
        term: 'Subtexto',
        definition: 'Significado implícito, emoción o intención oculta debajo de las palabras literales de un diálogo.',
      },
      {
        term: 'Punto de vista (POV)',
        definition: 'Perspectiva narrativa (primera persona, tercera limitada u omnisciente) desde la que se filtra la escena.',
      },
    ],
    reflectionChallenge: {
      title: 'Diseña la ficha de tu Capítulo 1',
      prompt:
        'Anota para tu primer capítulo: (1) qué desea el protagonista al iniciar la escena, (2) qué obstáculo surge y (3) con qué pregunta o giro cierra la última línea.',
      checklist: [
        'Definí un narrador concreto (1.ª o 3.ª persona limitada).',
        'Al final del capítulo algo cambió respecto a la primera página.',
        'Evité explicar todo el pasado de golpe en los primeros dos párrafos.',
      ],
    },
  },

  {
    id: 'AU-WR-101::04_MODULO_4',
    courseCode: 'NX-WR-101',
    officialAuCode: 'AU-WR-101',
    moduleDocKey: '04_MODULO_4',
    moduleNumber: 4,
    moduleTitle: 'Inteligencia artificial como herramienta creativa',
    pedagogicalType: 'Laboratorio de análisis',
    moduleFocus:
      'Utiliza la IA como asistente de lluvia de ideas, caja de resonancia y auditor de ritmo sin ceder tu estilo, sensibilidad ni autoría literaria.',
    visualSchema: {
      archetype: 'comparison_matrix',
      title: 'Frontera creativa sana: Autoría humana vs. Asistencia de IA',
      subtitle: 'Toca cada zona para mantener control literario total en tu manuscrito',
      caption: 'La IA propone variaciones estadísticas; solo el autor aporta experiencia vivida, intención y voz irrepetible.',
      nodes: [
        {
          id: 'wr4-n1',
          tag: 'Siempre humano',
          title: 'Voz, tema y decisiones',
          shortDesc: 'Identidad de la obra',
          detail: 'La tesis emocional, la sensibilidad estética y la redacción final que el lector siente como genuina.',
          highlight: true,
        },
        {
          id: 'wr4-n2',
          tag: 'Apoyo útil',
          title: 'Lluvia de alternativas',
          shortDesc: 'Destrabar bloqueos',
          detail: 'Explorar 5 obstáculos posibles, oficios de época o preguntas incómodas que no habías considerado.',
        },
        {
          id: 'wr4-n3',
          tag: 'Apoyo útil',
          title: 'Lector crítico de borrador',
          shortDesc: 'Detectar caídas de ritmo',
          detail: 'Pedir que señale muletillas repetidas, huecos de continuidad o frases confusas en tu texto ya escrito.',
          highlight: true,
        },
        {
          id: 'wr4-n4',
          tag: 'Evitar',
          title: 'Generación automática ciega',
          shortDesc: 'Prosa cliché y genérica',
          detail: 'Pedir «escribe el capítulo 4 completo» produce lugares comunes, adjetivos inflados y pérdida de voz propia.',
        },
      ],
    },
    analogy: {
      title: 'Consultar a un editor de mesa con tus páginas escritas vs. pedirle a otro que escriba tu diario personal',
      concept: 'Co-creación dirigida frente a delegación ciega',
      everydayImage:
        'Un editor señala dónde sobra un párrafo o falta claridad, pero jamás reemplaza tu historia ni tu manera única de mirar el mundo.',
      explanation:
        'Cuando entregas primero tu borrador y tus reglas de tono, la IA se vuelve un espejo útil; cuando delegas la escritura desde cero, el texto pierde alma.',
      limitNote:
        'Límite de la analogía: a diferencia de un editor humano, la IA tiende a elogiar demasiado tus textos si no le pides explícitamente crítica rigurosa y concreta.',
    },
    guidedCase: {
      title: 'Desbloquear una escena tensa del Capítulo 5 sin perder tu estilo',
      scenario: 'Escribiste un borrador de 350 palabras pero sientes que el diálogo se estanca a la mitad.',
      wrongLabel: 'Pedir a la IA que reescriba todo el capítulo desde cero',
      wrongExample: '«Escribe un capítulo dramático donde Marcos y Sofía discuten bajo la lluvia.»',
      wrongWhy:
        'Entrega frases melodramáticas genéricas («las lágrimas se confundían con la lluvia») ajenas al tono sobrio de tu novela.',
      rightLabel: 'Pedir diagnóstico específico sobre tu propio borrador',
      rightExample:
        '«Lee mi borrador delimitado. No reescribas el texto: indica en qué línea decae la tensión, señala palabras repetidas y sugiere 3 giros coherentes con un Marcos reservado.»',
      rightWhy:
        'Preserva tu autoría intacta mientras te da insumos concretos para reescribir tú mismo mejor.',
    },
    activity: {
      kind: 'before_after',
      activityId: 'lab-au-wr-101-m4',
      title: 'Antes y después: Pasa de delegar tu novela a dirigir la IA como asistente editorial',
      instruction:
        'Revisa esta petición deficiente y selecciona los 3 ajustes esenciales que protegen tu autoría y mejoran el apoyo creativo.',
      beforeTitle: 'Petición que genera prosa genérica',
      beforeContent:
        '«Escribe el capítulo 3 de mi novela de misterio donde la detective entra a una casa abandonada y descubre una pista impactante. Hazlo muy emocionante.»',
      improvements: [
        {
          id: 'wr4-i1',
          label: 'Pegar primero tu propio borrador o escaleta de escena junto con el tono/estilo deseado.',
          isEssential: true,
          feedback: 'Esencial: ancla la asistencia a tu voz y decisiones previas en vez de inventar clichés.',
        },
        {
          id: 'wr4-i2',
          label: 'Pedir diagnóstico o 3 alternativas breves en lugar de pedir que redacte el capítulo entero.',
          isEssential: true,
          feedback: 'Esencial: mantiene en tus manos la selección y redacción literaria definitiva.',
        },
        {
          id: 'wr4-i3',
          label: 'Añadir restricciones concretas (ej. «evita clichés de terror, mantén prosa sobria y observa coherencia con la biblia de personaje»).',
          isEssential: true,
          feedback: 'Esencial: acota el estilo y frena la tendencia de los LLM a sobrecargar adjetivos.',
        },
        {
          id: 'wr4-i4',
          label: 'Copiar y pegar sin leer la respuesta para avanzar más rápido hacia la meta de palabras.',
          isEssential: false,
          feedback: 'Contraproducente: rompe la continuidad de capítulos y vacía la obra de estilo propio.',
        },
      ],
      afterTitle: 'Instrucción de dirección autoral',
      afterContent:
        '«Adjunto mi borrador del Capítulo 3 (420 palabras) y la ficha de Clara (observadora, tono seco). Sin reescribir el capítulo, señala 2 momentos donde se pierda ritmo, detecta adjetivos redundantes y propón 3 pistas físicas verosímiles que conecten con el reloj roto del Capítulo 1.»',
      takeaway:
        'El autor dirige, selecciona y escribe; la IA funciona como herramienta de exploración y contraste.',
    },
    visualSummary: [
      'Usa la IA para destrabar ideas, contrastar continuidad y detectar muletillas, no para sustituir tu voz.',
      'Pide crítica específica («señala fallos concretos») para evitar respuestas complacientes.',
      'Conserva siempre tu biblia de personajes y estilo como referencia en cada sesión.',
    ],
    miniGlossary: [
      {
        term: 'Dirección autoral',
        definition: 'Práctica de liderar todas las decisiones narrativas y estilísticas usando herramientas digitales solo como apoyo.',
      },
      {
        term: 'Cliché narrativo',
        definition: 'Frase, giro o imagen tan repetida que pierde fuerza expresiva y originalidad.',
      },
      {
        term: 'Caja de resonancia',
        definition: 'Uso de la IA para someter a prueba hipótesis de trama y descubrir puntos ciegos antes de redactar.',
      },
    ],
    reflectionChallenge: {
      title: 'Prueba de diagnóstico sobre 150 palabras propias',
      prompt:
        'Escribe tú mismo un párrafo de 150 palabras de una escena y redacta una instrucción para pedirle a un asistente únicamente crítica de ritmo y repeticiones sin reescribir tu voz.',
      checklist: [
        'El texto base fue escrito íntegramente por mí.',
        'Pedí observaciones concretas sin delegar la redacción completa.',
        'Decidí con criterio propio qué sugerencias aceptar y cuáles descartar.',
      ],
    },
  },

  {
    id: 'AU-WR-101::05_MODULO_5',
    courseCode: 'NX-WR-101',
    officialAuCode: 'AU-WR-101',
    moduleDocKey: '05_MODULO_5',
    moduleNumber: 5,
    moduleTitle: 'Edición y cierre editorial',
    pedagogicalType: 'Actividad formativa',
    moduleFocus:
      'Aplica revisión editorial por capas (estructura y continuidad → escenas y diálogos → estilo y ortotipografía) antes de cerrar tu manuscrito final.',
    visualSchema: {
      archetype: 'funnel_pyramid',
      title: 'Revisión editorial en 3 capas (de lo macro a lo micro)',
      subtitle: 'Toca cada capa para no perder tiempo puliendo comas en escenas que cambiarán',
      caption: 'Reescribir es parte esencial de escribir: el primer borrador descubre la historia; la edición la vuelve memorable.',
      nodes: [
        {
          id: 'wr5-n1',
          tag: 'Capa 1 · Macro',
          title: 'Estructura y continuidad',
          shortDesc: 'Trama, tiempos y lógica',
          detail: 'Verifica huecos argumentales, nombres, fechas, objetos mencionados y cumplimiento del arco del personaje.',
          highlight: true,
        },
        {
          id: 'wr5-n2',
          tag: 'Capa 2 · Escena',
          title: 'Ritmo, tensión y diálogo',
          shortDesc: 'Recortar sobrantes',
          detail: 'Elimina escenas repetitivas, afila cierres de capítulo y comprueba que cada personaje hable distinto.',
        },
        {
          id: 'wr5-n3',
          tag: 'Capa 3 · Micro',
          title: 'Estilo y ortotipografía',
          shortDesc: 'Lectura en voz alta',
          detail: 'Pule verbos débiles, repeticiones, rayas de diálogo (—), puntuación y coherencia tipográfica final.',
          highlight: true,
        },
        {
          id: 'wr5-n4',
          tag: 'Cierre',
          title: 'Lectura externa y exportación',
          shortDesc: 'Lectores beta + maquetado',
          detail: 'Recoge impresiones de 2 lectores de confianza y prepara versión limpia en PDF/EPUB para lectura cómoda.',
        },
      ],
    },
    analogy: {
      title: 'Tallar una escultura en piedra: primero la silueta general, luego los rasgos y al final el pulido fino',
      concept: 'Edición por capas (macro → meso → micro)',
      everydayImage:
        'Nadie lija y barniza un bloque de madera antes de cortar la forma de la figura; hacerlo al revés duplica el esfuerzo.',
      explanation:
        'Revisar primero estructura y continuidad evita pasar horas corrigiendo puntuación de un capítulo que luego decides fusionar o suprimir.',
      limitNote:
        'Límite de la analogía: dejar reposar el borrador unos días antes de editar da distancia crítica imposible de lograr el mismo día en que terminaste de escribir.',
    },
    guidedCase: {
      title: 'Revisión final de una novela corta de 8 capítulos',
      scenario: 'Terminaste tu primer borrador completo y quieres prepararlo para entrega.',
      wrongLabel: 'Corregir solo ortografía de corrido el mismo día',
      wrongExample: 'Pasar el corrector automático una vez y darlo por terminado sin notar que un personaje cambia de apellido en el capítulo 6 y un objeto clave desaparece sin explicación.',
      wrongWhy:
        'El corrector ortográfico nunca detecta agujeros de trama ni contradicciones de continuidad.',
      rightLabel: 'Tres pasadas separadas + lectura en voz alta',
      rightExample:
        'Pasada 1: matriz de continuidad (nombres, días, pistas); Pasada 2: recortar pasajes lentos y revisar diálogos; Pasada 3: leer en voz alta puliendo estilo y puntuación.',
      rightWhy:
        'Eleva drásticamente la fluidez y solidez profesional del manuscrito final.',
    },
    activity: {
      kind: 'classify',
      activityId: 'lab-au-wr-101-m5',
      title: 'Clasifica cada tarea editorial en su capa correcta de revisión',
      instruction:
        'Ubica cada hallazgo durante la edición de una novela en la etapa adecuada (Macro, Escena o Micro).',
      categories: ['Capa 1: Estructura/Continuidad', 'Capa 2: Ritmo/Diálogo', 'Capa 3: Estilo/Ortotipografía'],
      items: [
        {
          id: 'wr5-c1',
          statement: 'Detectar que en el Capítulo 2 llueve todo el lunes pero en el Capítulo 3 el personaje recuerda ese mismo lunes como soleado.',
          correctCategory: 'Capa 1: Estructura/Continuidad',
          explanation: 'Es una contradicción temporal/ambiental de continuidad global de la trama.',
        },
        {
          id: 'wr5-c2',
          statement: 'Recortar tres páginas de saludos cotidianos sin conflicto antes de que comience la discusión clave de la escena.',
          correctCategory: 'Capa 2: Ritmo/Diálogo',
          explanation: 'Ajusta el ritmo dramático entrando más tarde a la escena para sostener la tensión.',
        },
        {
          id: 'wr5-c3',
          statement: 'Sustituir guiones cortos (-) por rayas de diálogo españolas (—) y eliminar repeticiones de «entonces» en un párrafo.',
          correctCategory: 'Capa 3: Estilo/Ortotipografía',
          explanation: 'Pertenece al pulido fino de estilo, puntuación y formato tipográfico final.',
        },
        {
          id: 'wr5-c4',
          statement: 'Comprobar si la promesa del Capítulo 1 y el arco interno del protagonista realmente se resuelven en el Clímax.',
          correctCategory: 'Capa 1: Estructura/Continuidad',
          explanation: 'Evalúa la arquitectura global y coherencia temática de toda la novela.',
        },
      ],
    },
    visualSummary: [
      'Edita siempre en tres capas ordenadas: continuidad/estructura, ritmo/escenas y estilo/ortotipografía.',
      'Leer tus escenas en voz alta detecta tropiezos de ritmo que la lectura silenciosa pasa por alto.',
      'La ficha de continuidad protege nombres, tiempos, objetos y reglas hasta la última página.',
    ],
    miniGlossary: [
      {
        term: 'Revisión de desarrollo (Macro)',
        definition: 'Análisis de estructura, arcos de personaje, ritmo global y consistencia de trama.',
      },
      {
        term: 'Ortotipografía',
        definition: 'Normas de signos de puntuación, rayas de diálogo, comillas y formato editorial limpio.',
      },
      {
        term: 'Lector beta',
        definition: 'Persona que lee el manuscrito revisado para señalar dónde se aburrió, confundió o emocionó.',
      },
    ],
    reflectionChallenge: {
      title: 'Prueba de lectura en voz alta (2 minutos)',
      prompt:
        'Toma una página de tu borrador o manuscrito, léela en voz alta y marca 3 frases donde te faltó aire o sonó repetitiva para reescribirlas más claras.',
      checklist: [
        'Revisé continuidad de nombres, fechas y escenarios.',
        'Recorté al menos un adverbio o frase redundante tras leer en voz alta.',
        'Verifiqué puntuación y formato limpio de diálogos.',
      ],
    },
  },

  // =========================================================================
  // AU-AV-101 — Creación de Videos con Inteligencia Artificial (5 módulos)
  // =========================================================================
  {
    id: 'AU-AV-101::01_MODULO_1',
    courseCode: 'NX-AV-101',
    officialAuCode: 'AU-AV-101',
    moduleDocKey: '01_MODULO_1',
    moduleNumber: 1,
    moduleTitle: 'Fundamentos del video con IA',
    pedagogicalType: 'Actividad formativa',
    moduleFocus:
      'Comprende las capacidades reales y límites actuales de la generación audiovisual con IA (texto-a-video, imagen-a-video) y el papel insustituible de la dirección humana.',
    visualSchema: {
      archetype: 'explorable_flow',
      title: 'Mapa de modalidades actuales en video generativo con IA',
      subtitle: 'Toca cada etapa para entender por qué el flujo híbrido supera al «todo en un clic»',
      caption: 'Las herramientas actuales generan clips breves (4–10 s); la historia, coherencia y montaje siguen siendo dirección humana.',
      nodes: [
        {
          id: 'av1-n1',
          tag: 'Text-to-Video',
          title: 'Texto → Clip breve',
          shortDesc: 'Exploración rápida',
          detail: 'Útil para bocetos conceptuales y planos de atmósfera, pero con menor control sobre rostros o encuadre exacto.',
        },
        {
          id: 'av1-n2',
          tag: 'Image-to-Video',
          title: 'Keyframe fijo → Movimiento',
          shortDesc: 'Mayor control visual',
          detail: 'Primero fijas composición, luz y personaje en imagen estática y luego animas el movimiento deseado.',
          highlight: true,
        },
        {
          id: 'av1-n3',
          tag: 'Límites reales',
          title: 'Artefactos y física',
          shortDesc: 'Manos, texto y continuidad',
          detail: 'Los modelos todavía fallan en texto legible en pantalla, dedos complejos y secuencias largas continuas.',
        },
        {
          id: 'av1-n4',
          tag: 'Dirección humana',
          title: 'Selección y montaje',
          shortDesc: 'Criterio audiovisual',
          detail: 'El creador elige tomas limpias, une clips cortos con ritmo, añade voz/música y verifica transparencia ética.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'Dirigir un taller de efectos visuales por tomas breves vs. esperar una película completa presionando un botón',
      concept: 'Generación modular por planos (Image-to-Video + edición)',
      everydayImage:
        'En cine ninguna película se filma en una sola toma infinita: se planean planos breves de 4 a 6 segundos que cobran sentido al montarse juntos.',
      explanation:
        'Pensar en micro-planos controlados aprovecha lo mejor de los generadores actuales y esquiva sus límites de duración y coherencia.',
      limitNote:
        'Límite de la analogía: además del criterio técnico, el video con IA exige respeto estricto a derechos de imagen de personas reales y transparencia ante la audiencia.',
    },
    guidedCase: {
      title: 'Crear un micro-video explicativo sobre energía solar urbana',
      scenario: 'Necesitas un video de 45 segundos limpio, verosímil y atractivo.',
      wrongLabel: 'Pedir un video completo de 1 minuto con texto largo incrustado',
      wrongExample: 'Escribir un párrafo gigante pidiendo 6 escenas seguidas con letreros escritos en español dentro del clip generado.',
      wrongWhy:
        'Produce deformaciones, cambios bruscos de estilo y texto ilegible con letras inventadas.',
      rightLabel: 'Dividir en 8 clips breves con flujo Imagen → Video + texto en editor',
      rightExample:
        'Generar keyframes coherentes de 4–5 s por plano, animar movimientos suaves y agregar títulos nítidos, voz y música en CapCut o DaVinci Resolve.',
      rightWhy:
        'Combina potencia visual de la IA con nitidez tipográfica y control total del ritmo.',
    },
    activity: {
      kind: 'classify',
      activityId: 'lab-au-av-101-m1',
      title: 'Clasifica: ¿Fuerte actual del video con IA o Mejor resolver en edición/grabación tradicional?',
      instruction:
        'Evalúa cada necesidad audiovisual y decide si conviene generarla con IA o resolverla en edición/rodaje convencional.',
      categories: ['Adecuado para generación con IA', 'Mejor en editor o grabación tradicional'],
      items: [
        {
          id: 'av1-c1',
          statement: 'Plano aéreo conceptual de 4 segundos de una ciudad futurista con jardines en azoteas.',
          correctCategory: 'Adecuado para generación con IA',
          explanation: 'Crear escenas conceptuales imposibles o costosas de filmar es una fortaleza clara del video generativo.',
        },
        {
          id: 'av1-c2',
          statement: 'Añadir títulos grandes, precios exactos y subtítulos con ortografía perfecta sobre el video.',
          correctCategory: 'Mejor en editor o grabación tradicional',
          explanation: 'Los editores de video ofrecen tipografía vectorial perfecta y editable; los generadores suelen deformar letras.',
        },
        {
          id: 'av1-c3',
          statement: 'Animar suavemente una ilustración estilo acuarela creada como imagen clave (keyframe).',
          correctCategory: 'Adecuado para generación con IA',
          explanation: 'El flujo Image-to-Video destaca dando movimiento sutil y controlado a una imagen ya aprobada.',
        },
        {
          id: 'av1-c4',
          statement: 'Mostrar cómo operar paso a paso un aparato real exacto con botones y etiquetas reales para un manual técnico.',
          correctCategory: 'Mejor en editor o grabación tradicional',
          explanation: 'Una demostración física real requiere fidelidad exacta que una grabación con celular garantiza sin alucinaciones visuales.',
        },
      ],
    },
    visualSummary: [
      'El flujo Imagen clave (Keyframe) → Video ofrece mucho más control que Texto → Video directo.',
      'Piensa en clips cortos de 4 a 6 segundos montados con ritmo en un editor tradicional.',
      'Añade textos, logotipos y mezcla final en tu editor; nunca dependas de IA para tipografía precisa.',
    ],
    miniGlossary: [
      {
        term: 'Image-to-Video (I2V)',
        definition: 'Modalidad donde una imagen inicial aprobada sirve como ancla visual para generar movimiento.',
      },
      {
        term: 'Artefacto generativo',
        definition: 'Deformación visual típica de modelos de IA (dedos extra, objetos que se derriten o texto distorsionado).',
      },
      {
        term: 'Derecho de imagen',
        definition: 'Principio ético y legal que prohíbe clonar rostros o voces de personas reales sin consentimiento expreso.',
      },
    ],
    reflectionChallenge: {
      title: 'Evalúa un caso real para tu proyecto audiovisual',
      prompt:
        'Describe en 3 líneas la idea de tu micro-video de 30–45 s y señala qué 2 planos generarías con IA y qué elementos añadirías en el editor.',
      checklist: [
        'Dividí el video en planos cortos de 4–6 segundos.',
        'Reservé títulos, subtítulos y audio final para el editor.',
        'Evité usar rostros o marcas protegidas sin permiso.',
      ],
    },
  },

  {
    id: 'AU-AV-101::02_MODULO_2',
    courseCode: 'NX-AV-101',
    officialAuCode: 'AU-AV-101',
    moduleDocKey: '02_MODULO_2',
    moduleNumber: 2,
    moduleTitle: 'Guion y dirección creativa',
    pedagogicalType: 'Práctica guiada',
    moduleFocus:
      'Traduce una narrativa en un guion técnico por escenas breves (3–6 s), definiendo paleta de estilo, ritmo de voz y lista de planos antes de gastar créditos de generación.',
    visualSchema: {
      archetype: 'explorable_flow',
      title: 'De la idea al guion técnico optimizado para IA',
      subtitle: 'Toca cada paso para ahorrar tiempo y créditos al producir escenas',
      caption: 'Cada segundo sin planificar cuesta intentos desperdiciados: define estilo y lista de planos antes de generar.',
      nodes: [
        {
          id: 'av2-n1',
          tag: '1. Concepto',
          title: 'Duración y objetivo',
          shortDesc: '30 a 60 segundos',
          detail: 'Acota un mensaje único y claro (alrededor de 75 a 130 palabras de narración en voz).',
        },
        {
          id: 'av2-n2',
          tag: '2. Biblia estética',
          title: 'Estilo, luz y paleta fijos',
          shortDesc: 'Regla global de arte',
          detail: 'Fija un bloque de estilo constante (ej. cine cálido natural, animación 2D pastel) reutilizable en cada escena.',
          highlight: true,
        },
        {
          id: 'av2-n3',
          tag: '3. Desglose de planos',
          title: 'Escenas de 4–6 segundos',
          shortDesc: '1 acción simple por clip',
          detail: 'Evita pedir 4 acciones distintas en un mismo clip; diseña un movimiento limpio por toma.',
          highlight: true,
        },
        {
          id: 'av2-n4',
          tag: '4. Storyboard + Voz',
          title: 'Timing sincronizado',
          shortDesc: 'Alinear narración y plano',
          detail: 'Comprueba la duración real de la voz antes de generar video para saber cuántos segundos exactos requiere cada toma.',
        },
      ],
    },
    analogy: {
      title: 'Planificar las escenas de un cómic cuadro por cuadro antes de entintar y colorear',
      concept: 'Desglose técnico de planos y ritmo',
      everydayImage:
        'Si sabes exactamente qué va en los 8 cuadros de la página y cuánto texto cabe, no desperdicias tinta rehaciendo viñetas que no encajan.',
      explanation:
        'En video con IA, generar la voz o leer el guion con cronómetro antes de crear clips te dice exactamente cuántas tomas de 4 segundos necesitas.',
      limitNote:
        'Límite de la analogía: al generar video siempre conviene prever un pequeño margen extra (0.5–1 s) al inicio y final para cortar limpio en edición.',
    },
    guidedCase: {
      title: 'Desglosar un micro-documental de 30 segundos sobre polinizadores',
      scenario: 'Tienes un guion hablado de 70 palabras (~28 segundos de locución).',
      wrongLabel: 'Intentar meter toda la historia en 1 sola descripción larga',
      wrongExample: '«Una abeja vuela por el bosque, luego entra a una ciudad, luego un niño come manzana y aparecen datos estadísticos.»',
      wrongWhy:
        'Un generador de 5 segundos colapsa al intentar ejecutar 4 escenarios seguidos, produciendo transiciones absurdas.',
      rightLabel: 'Dividir en 6 planos concretos sincronizados a la narración',
      rightExample:
        'Plano 1 (5 s, PD abeja en flor) → Plano 2 (5 s, PG huerto soleado) → Plano 3 (4 s, PM manos cosechando) → … todos compartiendo la misma paleta cálida natural.',
      rightWhy:
        'Cada clip tiene una acción sencilla viable y encaja con el ritmo de la voz.',
    },
    activity: {
      kind: 'sequence',
      activityId: 'lab-au-av-101-m2',
      title: 'Ordena la dirección creativa previa a generar tus primeros clips IA',
      instruction:
        'Coloca las 5 etapas en el orden que ahorra créditos y asegura coherencia estética.',
      steps: [
        { id: 'av2-s1', text: 'Definir objetivo, formato (16:9 o 9:16) y escribir el micro-guion hablado (30–60 s).' },
        { id: 'av2-s2', text: 'Cronometrar la locución o voz para fijar cuántos segundos exactos dura cada bloque.' },
        { id: 'av2-s3', text: 'Establecer la guía estética global (estilo visual, iluminación, paleta y lentes).' },
        { id: 'av2-s4', text: 'Desglosar el storyboard en planos breves (4–6 s) con UNA sola acción clara por clip.' },
        { id: 'av2-s5', text: 'Preparar los prompts de imagen clave (keyframes) siguiendo la guía estética común.' },
      ],
      successExplanation:
        'Excelente: definir duración real y estética común antes de generar evita clips incoherentes y ahorra intentos.',
      retryHint:
        'Revisa por qué cronometrar la narración y fijar el estilo global ocurren antes de redactar prompts individuales por plano.',
    },
    visualSummary: [
      'Diseña una sola acción simple por cada clip de 4 a 6 segundos.',
      'Fija una guía estética constante (estilo + luz + paleta) antes de generar la primera imagen.',
      'Cronometra primero la narración para generar solo los segundos de video que realmente usarás.',
    ],
    miniGlossary: [
      {
        term: 'Guía estética (Style Lock)',
        definition: 'Bloque fijo de descriptores visuales (estilo, paleta, luz) que se repite en todos los prompts del proyecto.',
      },
      {
        term: 'Desglose de planos',
        definition: 'Lista numerada de escenas con encuadre, acción única, duración estimada y línea de voz asociada.',
      },
      {
        term: 'Ritmo visual',
        definition: 'Velocidad y cadencia con la que cambian los planos en armonía con la narración y música.',
      },
    ],
    reflectionChallenge: {
      title: 'Tabla de 4 planos para tu proyecto',
      prompt:
        'Escribe una mini tabla de 4 filas (Escena 1–4) con: Segundos, Texto de voz, Tipo de plano y Acción única simple.',
      checklist: [
        'Cada plano dura entre 4 y 6 segundos.',
        'Ningún plano intenta meter dos cambios bruscos de escenario.',
        'Definí relación de aspecto fija (16:9 o 9:16) para todo el proyecto.',
      ],
    },
  },

  {
    id: 'AU-AV-101::03_MODULO_3',
    courseCode: 'NX-AV-101',
    officialAuCode: 'AU-AV-101',
    moduleDocKey: '03_MODULO_3',
    moduleNumber: 3,
    moduleTitle: 'Creación de imágenes y personajes',
    pedagogicalType: 'Taller de construcción',
    moduleFocus:
      'Construye una ficha fija de consistencia de personaje y keyframes reproducibles manteniendo rasgos, vestuario, iluminación y relación de aspecto constantes.',
    visualSchema: {
      archetype: 'canvas_grid',
      title: 'Ficha de consistencia de personaje para keyframes',
      subtitle: 'Toca cada bloque ancla para evitar que tu personaje cambie de cara o ropa entre tomas',
      caption: 'Describir al personaje con las mismas palabras exactas + usar imagen de referencia reduce drásticamente las variaciones.',
      nodes: [
        {
          id: 'av3-n1',
          tag: 'Ancla 1 · Identidad',
          title: 'Rasgos distintivos fijos',
          shortDesc: 'Edad, cabello, gafas',
          detail: 'Elige 3 rasgos muy reconocibles (ej. cabello corto rizado negro, lentes redondos delgados, 28 años) y repítelos sin cambiar sinónimos.',
          highlight: true,
        },
        {
          id: 'av3-n2',
          tag: 'Ancla 2 · Vestuario',
          title: 'Prenda insignia constante',
          shortDesc: 'Color y textura exactos',
          detail: 'Una chamarra mostaza o mochila azul marino actúa como señal inmediata de continuidad entre planos.',
          highlight: true,
        },
        {
          id: 'av3-n3',
          tag: 'Ancla 3 · Referencia',
          title: 'Hoja de vistas (Turnaround)',
          shortDesc: 'Frente + perfil + 3/4',
          detail: 'Generar primero un retrato limpio y usarlo como imagen de referencia estabiliza las siguientes escenas.',
        },
        {
          id: 'av3-n4',
          tag: 'Ancla 4 · Estilo y luz',
          title: 'Mismo motor visual',
          shortDesc: 'Coherencia de fotografía',
          detail: 'Mantén idénticos estilo (fotografía natural 35 mm o ilustración 2D), temperatura de luz y relación de aspecto.',
        },
      ],
    },
    analogy: {
      title: 'La hoja de vestuario y caracterización de una serie animada vs. describir a un amigo distinto cada vez',
      concept: 'Anclas de consistencia visual (Character Sheet)',
      everydayImage:
        'En animación, todo dibujante usa la misma hoja de modelo con colores exactos para que el protagonista sea reconocible desde cualquier ángulo.',
      explanation:
        'Si en la escena 1 escribes «chica joven con abrigo claro» y en la escena 2 «mujer con chaqueta beige», el generador creará dos personas diferentes.',
      limitNote:
        'Límite de la analogía: aun con buenos descriptores, pueden surgir pequeñas variaciones faciales; combinar planos medios con planos detalle/espalda ayuda a disimularlas.',
    },
    guidedCase: {
      title: 'Mantener al mismo personaje a través de 4 escenas en un taller',
      scenario: 'Protagonista presentando un proyecto de robótica escolar en 4 planos.',
      wrongLabel: 'Cambiar palabras descriptivas en cada prompt',
      wrongExample: 'Escena 1: «joven científico con suéter». Escena 2: «chico moderno con sudadera en laboratorio futurista neón».',
      wrongWhy:
        'Cambiar vestuario, edad implícita y estilo de luz rompe por completo la sensación de continuidad.',
      rightLabel: 'Reutilizar bloque fijo de personaje + cambiar solo acción y plano',
      rightExample:
        'Bloque fijo reutilizado en las 4 tomas: «Mateo, joven latinoamericano de 22 años, cabello corto ondulado negro, lentes rectangulares oscuros, chaleco azul marino sobre camisa gris, luz natural cálida de taller, 16:9» + cambiar solo la acción/encuadre.',
      rightWhy:
        'El bloque ancla fija la identidad y permite variar encuadres manteniendo unidad visual.',
    },
    activity: {
      kind: 'builder',
      activityId: 'lab-au-av-101-m3',
      title: 'Constructor de ficha fija de personaje y keyframe consistente',
      instruction:
        'Arma los 3 bloques de un keyframe reproducible y observa qué asegura continuidad entre escenas.',
      outputLabel: 'Prompt de keyframe consistente',
      slots: [
        {
          id: 'av3-slot-char',
          label: '1. Bloque fijo de personaje (reutilizable)',
          options: [
            {
              id: 'av3-c-weak',
              label: 'Descripción ambigua sin anclas',
              snippet: 'Una mujer amable vestida con ropa casual bonita.',
              quality: 'weak',
              feedback: 'Demasiado genérico: cada nueva imagen producirá una persona y ropa totalmente distintas.',
            },
            {
              id: 'av3-c-strong',
              label: 'Rasgos y prenda insignia concretos',
              snippet:
                'Elena, mujer de 32 años, cabello castaño recogido en trenza baja, anteojos redondos metálicos, delantal verde olivo sobre blusa blanca.',
              quality: 'strong',
              feedback: 'Excelente: aporta anclas visuales exactas fáciles de mantener entre planos.',
            },
          ],
        },
        {
          id: 'av3-slot-frame',
          label: '2. Encuadre, entorno y acción de esta toma',
          options: [
            {
              id: 'av3-f-weak',
              label: 'Sin plano ni luz definida',
              snippet: 'En algún lugar trabajando en algo creativo.',
              quality: 'weak',
              feedback: 'Falta composición, fondo coherente y dirección de luz.',
            },
            {
              id: 'av3-f-strong',
              label: 'Plano concreto + escenario y luz natural',
              snippet:
                'Plano medio en ángulo 3/4, taller luminoso de cerámica con estantes de madera desenfocados al fondo, luz suave de ventana lateral.',
              quality: 'strong',
              feedback: 'Excelente: fija encuadre, profundidad de campo e iluminación realista.',
            },
          ],
        },
        {
          id: 'av3-slot-style',
          label: '3. Bloque de estilo constante (Style Lock)',
          options: [
            {
              id: 'av3-s-weak',
              label: 'Mezclar estilos opuestos',
              snippet: 'Estilo anime 3D hiperrealista óleo acuarela neón.',
              quality: 'weak',
              feedback: 'Instrucciones contradictorias confunden al modelo y arruinan la coherencia de la serie.',
            },
            {
              id: 'av3-s-strong',
              label: 'Estilo único coherente + aspecto 16:9',
              snippet:
                'Fotografía cinematográfica natural lente 35 mm, paleta cálida terracota y madera, sin texto en imagen, relación de aspecto 16:9.',
              quality: 'strong',
              feedback: 'Excelente: establece un acabado uniforme reutilizable en cada escena del proyecto.',
            },
          ],
        },
      ],
      strongSynthesisNote:
        'Tu keyframe fija identidad, vestuario, encuadre, luz y estilo constante sin contradicciones, listo para animar en el Módulo 4.',
      rubricCriteria: [
        'Mantiene el mismo bloque textual de personaje sin cambiar sinónimos.',
        'Define un solo estilo visual coherente y relación de aspecto fija.',
        'Evita pedir texto incrustado dentro de la imagen generada.',
      ],
    },
    visualSummary: [
      'Crea un bloque fijo de personaje (edad + 2 rasgos + prenda insignia) y cópialo idéntico en cada escena.',
      'Mantén un solo estilo visual y paleta en todo el proyecto.',
      'Usa imágenes de referencia aprobadas antes de pasar a generación de video.',
    ],
    miniGlossary: [
      {
        term: 'Keyframe (Imagen clave)',
        definition: 'Fotograma base estático de alta calidad que define composición y apariencia antes de animar.',
      },
      {
        term: 'Prenda insignia',
        definition: 'Elemento distintivo de vestuario (color/forma claros) que refuerza la identidad del personaje entre tomas.',
      },
      {
        term: 'Semilla / Referencia (Seed / Ref)',
        definition: 'Mecanismo técnico para reducir aleatoriedad y acercar nuevas generaciones a una imagen aprobada.',
      },
    ],
    reflectionChallenge: {
      title: 'Redacta tu bloque fijo de personaje de 35 palabras',
      prompt:
        'Escribe el bloque ancla de tu protagonista (rasgos + vestuario + paleta + estilo) que copiarás intacto en las escenas de tu proyecto.',
      checklist: [
        'Incluye al menos 3 rasgos visuales concretos e invariables.',
        'Define un único estilo visual sin términos contradictorios.',
        'Indica la relación de aspecto elegida (16:9 o 9:16).',
      ],
    },
  },

  {
    id: 'AU-AV-101::04_MODULO_4',
    courseCode: 'NX-AV-101',
    officialAuCode: 'AU-AV-101',
    moduleDocKey: '04_MODULO_4',
    moduleNumber: 4,
    moduleTitle: 'Generación de video',
    pedagogicalType: 'Laboratorio de análisis',
    moduleFocus:
      'Dirige movimiento de cámara, ritmo físico realista y acciones simples mediante prompts audiovisuales precisos para obtener clips utilizables.',
    visualSchema: {
      archetype: 'explorable_flow',
      title: 'Fórmula de dirección para clips de video IA (I2V)',
      subtitle: 'Toca cada componente para controlar cámara y movimiento sin deformaciones',
      caption: 'En video generativo, menos movimiento desordenado = más realismo cinematográfico.',
      nodes: [
        {
          id: 'av4-n1',
          tag: '1. Sujeto + Acción',
          title: 'Un verbo físico simple',
          shortDesc: 'Mirar, caminar, servir',
          detail: 'Describe un gesto sutil y natural («gira suavemente la cabeza y sonríe») en vez de acrobacias complejas.',
          highlight: true,
        },
        {
          id: 'av4-n2',
          tag: '2. Cámara',
          title: 'Un solo movimiento suave',
          shortDesc: 'Dolly in, paneo lento o fijo',
          detail: 'Elige una sola trayectoria clara de cámara; combinar zoom + giro 360° + salto provoca distorsiones.',
          highlight: true,
        },
        {
          id: 'av4-n3',
          tag: '3. Micro-movimiento',
          title: 'Vida en el entorno',
          shortDesc: 'Hojas, vapor, luz',
          detail: 'Pequeños detalles ambientales (vapor subiendo, cortina moviéndose suavemente) dan realismo sin deformar rostros.',
        },
        {
          id: 'av4-n4',
          tag: '4. Evaluación de toma',
          title: 'Descartar o recortar',
          shortDesc: 'Elegir los 3–4 s limpios',
          detail: 'Si el clip empieza perfecto y se deforma en el segundo 4, quédate únicamente con los primeros 3.5 segundos limpios.',
        },
      ],
    },
    analogy: {
      title: 'Dar una sola indicación clara a un camarógrafo («acércate lento al rostro») vs. gritarle cinco órdenes contradictorias',
      concept: 'Dirección de movimiento en prompts de video',
      everydayImage:
        'Si pides al mismo tiempo acercarse, girar en redondo, cambiar de noche a día y que el actor salte, el plano sale confuso e inservible.',
      explanation:
        'Los modelos de video responden mucho mejor a trayectorias de cámara únicas, lentas y físicamente verosímiles.',
      limitNote:
        'Límite de la analogía: aunque el prompt sea impecable, la naturaleza probabilística implica generar 2 o 3 variaciones de las tomas clave y seleccionar la más limpia.',
    },
    guidedCase: {
      title: 'Animar el keyframe de Elena en su taller de cerámica',
      scenario: 'Tienes la imagen aprobada y quieres un clip de 4 segundos para la escena 2.',
      wrongLabel: 'Prompt ambiguo y sobrecargado de acción',
      wrongExample: '«Haz que el video sea muy épico, ella hace un jarrón entero, corre a la ventana, habla rápido y la cámara gira 360 grados.»',
      wrongWhy:
        'Demasiadas acciones imposibles para 4 segundos; manos y rostro se derriten y la cámara marea.',
      rightLabel: 'Dirección precisa de movimiento sutil + cámara lenta',
      rightExample:
        '«Acercamiento lento de cámara (slow dolly-in) hacia el plano medio. Elena gira suavemente la pieza de barro con ambas manos mientras una mota de polvo flota en el haz de luz natural. Movimiento fluido, física realista, rostro estable.»',
      rightWhy:
        'Acción viable, cámara única suave y micro-movimiento ambiental que se ve natural y cinematográfico.',
    },
    activity: {
      kind: 'before_after',
      activityId: 'lab-au-av-101-m4',
      title: 'Antes y después: Convierte una instrucción ambigua en dirección de video precisa',
      instruction:
        'Analiza este prompt deficiente de generación de video y selecciona los 3 ajustes esenciales para lograr un clip utilizable.',
      beforeTitle: 'Prompt genérico de video (alto riesgo de deformación)',
      beforeContent:
        '«Crea un video genial y futurista de una ciudad ecológica con autos volando rápido, gente corriendo y un dron dando vueltas locas entre edificios.»',
      improvements: [
        {
          id: 'av4-i1',
          label: 'Definir un único movimiento de cámara suave y explícito (ej. paneo aéreo lento hacia adelante).',
          isEssential: true,
          feedback: 'Esencial: elimina movimientos erráticos y estabiliza la perspectiva de edificios.',
        },
        {
          id: 'av4-i2',
          label: 'Simplificar la acción a movimientos ambientales naturales (árboles moviéndose suave, nubes lentas) en vez de multitudes complejas.',
          isEssential: true,
          feedback: 'Esencial: reduce severamente artefactos en cuerpos y rostros lejanos.',
        },
        {
          id: 'av4-i3',
          label: 'Especificar luz, paleta coherente con tu storyboard y relación de aspecto (16:9).',
          isEssential: true,
          feedback: 'Esencial: garantiza que este clip encaje visualmente con los demás planos del video.',
        },
        {
          id: 'av4-i4',
          label: 'Añadir palabras como «4K 8K 16K ultra mega perfecto viral» al final del prompt.',
          isEssential: false,
          feedback: 'Relleno inútil: los adjetivos vacíos no sustituyen dirección concreta de cámara, luz y acción.',
        },
      ],
      afterTitle: 'Prompt con dirección audiovisual precisa',
      afterContent:
        '«Plano general aéreo con avance lento y estable (slow forward drone shot) sobre azoteas con huertos urbanos y paneles solares al atardecer dorado. Brisa suave moviendo las hojas, sombras largas realistas, paleta verde salvia y terracota, estilo cine natural, 16:9.»',
      takeaway:
        'Una cámara clara + una acción sencilla + luz coherente = clips limpios listos para montar.',
    },
    visualSummary: [
      'Pide una sola acción sencilla y un solo movimiento suave de cámara por cada clip.',
      'Los micro-movimientos ambientales (luz, hojas, vapor) aportan vida sin provocar deformaciones.',
      'Recorta siempre el tramo limpio de cada clip en edición (no uses segundos finales degradados).',
    ],
    miniGlossary: [
      {
        term: 'Slow Dolly-in',
        definition: 'Desplazamiento suave y progresivo de la cámara hacia adelante para acercarse al sujeto.',
      },
      {
        term: 'Micro-movimiento',
        definition: 'Animación sutil en elementos secundarios (cabello, agua, nubes) que da realismo a un plano.',
      },
      {
        term: 'Consistencia temporal',
        definition: 'Estabilidad de formas, texturas e iluminación entre fotogramas consecutivos de un clip.',
      },
    ],
    reflectionChallenge: {
      title: 'Escribe 2 prompts de cámara distintos para tus escenas',
      prompt:
        'Toma 2 escenas de tu storyboard y escribe para cada una: tipo de plano, acción simple de 4 s y un movimiento de cámara específico.',
      checklist: [
        'Cada prompt indica exactamente un movimiento de cámara.',
        'Evité palabras vacías («épico», «perfecto») sustituyéndolas por luz y composición reales.',
        'Mantuve el mismo estilo visual y relación de aspecto en ambos prompts.',
      ],
    },
  },

  {
    id: 'AU-AV-101::05_MODULO_5',
    courseCode: 'NX-AV-101',
    officialAuCode: 'AU-AV-101',
    moduleDocKey: '05_MODULO_5',
    moduleNumber: 5,
    moduleTitle: 'Edición y publicación',
    pedagogicalType: 'Laboratorio de análisis',
    moduleFocus:
      'Ensambla clips IA en un editor real eliminando artefactos, unificando color/ritmo, añadiendo voz, diseño sonoro y subtítulos limpios, y publicando con ética.',
    visualSchema: {
      archetype: 'funnel_pyramid',
      title: 'Control de calidad final para videos creados con IA',
      subtitle: 'Toca cada filtro antes de exportar tu proyecto audiovisual final',
      caption: 'Lo que distingue un video amateur de IA de una pieza profesional ocurre en la sala de montaje.',
      nodes: [
        {
          id: 'av5-n1',
          tag: 'Filtro 1 · Limpieza',
          title: 'Cortar artefactos',
          shortDesc: 'Cero manos rotas o morphing',
          detail: 'Recorta el inicio o final donde aparezcan deformaciones; un plano corto limpio vale más que uno largo defectuoso.',
          highlight: true,
        },
        {
          id: 'av5-n2',
          tag: 'Filtro 2 · Color y ritmo',
          title: 'Igualar temperatura y cortes',
          shortDesc: 'Unidad visual',
          detail: 'Ajusta brillo/temperatura para que los clips distintos se sientan parte del mismo mundo y corta al ritmo de la voz.',
        },
        {
          id: 'av5-n3',
          tag: 'Filtro 3 · Audio y texto',
          title: 'Voz + FX + Subtítulos',
          shortDesc: 'Capas en editor real',
          detail: 'Añade efectos sonoros sutiles (ambiente, pasos, viento), mezcla voz clara sobre música suave y subtítulos en zona segura.',
          highlight: true,
        },
        {
          id: 'av5-n4',
          tag: 'Filtro 4 · Ética',
          title: 'Transparencia y licencias',
          shortDesc: 'Publicación responsable',
          detail: 'Etiqueta contenido sintético cuando corresponda, evita suplantaciones y verifica licencias de música y herramientas.',
        },
      ],
    },
    analogy: {
      title: 'El trabajo de un editor de cine puliendo tomas imperfectas en una secuencia fluida',
      concept: 'Edición curatorial, diseño sonoro y continuidad',
      everydayImage:
        'El sonido ambiente del viento o una taza al apoyarse hace que dos planos visuales distintos se fundan en la mente del espectador como un mismo lugar real.',
      explanation:
        'Unificar color, recortar artefactos al milisegundo justo y construir una capa sonora coherente eleva radicalmente la calidad percibida de los clips generados con IA.',
      limitNote:
        'Límite de la analogía: si un clip tiene una deformación central muy notoria, ningún efecto de edición la ocultará; lo profesional es regenerar o sustituir ese plano.',
    },
    guidedCase: {
      title: 'Pulir un cortometraje educativo de 45 segundos hecho con 9 clips IA',
      scenario: 'Ya tienes tus 9 clips generados, la locución y una pista instrumental.',
      wrongLabel: 'Pegar todos los clips completos en bruto sin sonido ambiente',
      wrongExample: 'Dejar clips con dedos deformes al final, saltos de color entre escenas frías y cálidas, sin efectos sonoros ni subtítulos y con música tapando la narración.',
      wrongWhy:
        'Se percibe inmediatamente desconectado, artificial y descuidado.',
      rightLabel: 'Curaduría estricta + igualación de color + diseño sonoro + subtítulos',
      rightExample:
        'Recortar cada clip a sus 3.5 s limpios, igualar tono cálido en el editor, añadir ambiente sutil y mezcla voz/música, subtítulos legibles en zona segura y aviso transparente de creación asistida con IA.',
      rightWhy:
        'Entrega una pieza pulida, verosímil y ética lista para portafolio y plataformas.',
    },
    activity: {
      kind: 'spot_error',
      activityId: 'lab-au-av-101-m5',
      title: 'Control de calidad pre-publicación: Detecta el error crítico del montaje IA',
      instruction:
        'Revisa el estado final de este proyecto antes de subirlo a redes y detecta el fallo que debe corregirse antes de publicar.',
      artifactTitle: 'Checklist de cierre del proyecto audiovisual con IA',
      artifactExcerpt:
        '«1) Se recortaron los clips dejando solo los tramos limpios y se igualó la temperatura de color entre escenas. 2) Los títulos y subtítulos se añadieron en el editor en zona segura y en formato 9:16 (1080×1920). 3) Se dejó un clip de 5 s donde las manos del personaje se funden con una taza y se clonó sin permiso la voz de un locutor famoso para la narración sin avisar que es contenido generado con IA.»',
      options: [
        {
          id: 'av5-e1',
          label: 'Recortar los tramos limpios e igualar la temperatura de color en el editor.',
          isError: false,
          explanation: 'Es una práctica esencial de montaje profesional para lograr continuidad.',
        },
        {
          id: 'av5-e2',
          label: 'Añadir títulos y subtítulos en el editor dentro de la zona segura 9:16.',
          isError: false,
          explanation: 'Garantiza ortografía perfecta y legibilidad en teléfonos.',
        },
        {
          id: 'av5-e3',
          label: 'Mantener el clip con manos deformadas y clonar sin permiso la voz de un locutor real ocultando el uso de IA.',
          isError: true,
          explanation:
            '¡Exacto! Reúne un fallo técnico evidente (artefacto sin cortar/sustituir) y una falta ética/legal grave (suplantación de voz sin consentimiento y falta de transparencia).',
        },
      ],
    },
    visualSummary: [
      'Recorta sin compasión cualquier segundo donde aparezcan deformaciones o parpadeos.',
      'El diseño sonoro (voz clara + ambiente sutil + música controlada) da cohesión real a clips IA.',
      'Publica con ética: respeta derechos de voz/imagen y declara uso sintético cuando corresponda.',
    ],
    miniGlossary: [
      {
        term: 'Diseño sonoro (Sound Design)',
        definition: 'Combinación intencional de ambiente, efectos puntuales, voz y música para sumergir al espectador.',
      },
      {
        term: 'Etalonaje / Igualación de color',
        definition: 'Ajuste de exposición, contraste y temperatura para que todos los planos luzcan uniformes.',
      },
      {
        term: 'Transparencia de contenido sintético',
        definition: 'Buena práctica de indicar claramente cuando un video o audio ha sido generado con IA.',
      },
    ],
    reflectionChallenge: {
      title: 'Auditoría práctica de tu secuencia de Video con IA',
      prompt:
        'Revisa tu montaje final una vez sin sonido (buscando artefactos visuales y saltos de color) y otra vez con los ojos cerrados (evaluando claridad de voz y ritmo).',
      checklist: [
        'Eliminé o sustituí todo plano con manos, rostros o texto deformados.',
        'Nivelé música y efectos claramente debajo de la voz.',
        'Verifiqué licencias de audio, respeto a derechos de imagen y transparencia.',
      ],
    },
  },
];
