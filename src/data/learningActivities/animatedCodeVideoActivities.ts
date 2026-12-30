import type { CourseLearningActivitiesMap } from './types';

export const NX_AC_101_ACTIVITIES: CourseLearningActivitiesMap = {
  '01_MODULO_1': [
    {
      id: 'nx-ac-101-m1-a1',
      kind: 'match_columns',
      title: 'Referentes reales del stop motion contemporáneo',
      objective:
        'Vincular cuatro producciones emblemáticas del stop motion moderno con la innovación técnica o estética que las distingue.',
      difficulty: 'Inicial',
      instructions:
        'Relaciona cada película real con la aportación técnica estudiada en el Módulo 1.',
      leftHeader: 'Película de referencia',
      rightHeader: 'Aportación técnica o estética',
      pairs: [
        {
          id: 'p1',
          left: 'Wildwood (LAIKA, 2026)',
          right: 'Largometraje récord de 132 min con ~136 sets físicos, 233 marionetas y ~142,000 rostros impresos en 3D integrados con VFX.',
        },
        {
          id: 'p2',
          left: 'Guillermo del Toro’s Pinocchio (2022)',
          right: 'Esqueletos internos de acero inoxidable impresos en 3D bajo piel de silicona y marcas visibles de talla artesanal.',
        },
        {
          id: 'p3',
          left: 'Wallace & Gromit / Memoir of a Snail',
          right: 'Expresividad cálida en plastilina (claymation) que abraza huellas dactilares y ebullición táctil (boil).',
        },
        {
          id: 'p4',
          left: 'Fantastic Mr. Fox / Isle of Dogs',
          right: 'Uso lúdico de bolas de algodón iluminadas para humo y marionetas de fieltro/lana bajo encuadres rigurosos.',
        },
      ],
      conceptExplanation:
        'Cada gran estudio contemporáneo demuestra que la magia del stop motion nace de la materialidad tangible —ya sea madera, plastilina, lana o resina impresa en 3D— potenciada con criterio técnico.',
      pedagogicalJustification:
        'Conocer soluciones reales de producciones recientes permite al alumno elegir una dirección de arte coherente con sus propios recursos desde el primer día.',
    },
    {
      id: 'nx-ac-101-m1-a2',
      kind: 'identify_error',
      title: 'Detecta la trampa de la interpolación a 60 fps',
      objective:
        'Identificar por qué aplicar filtros automáticos de interpolación neuronal arruina la cadencia orgánica on twos.',
      difficulty: 'Intermedia',
      instructions:
        'Lee la decisión de un animador principiante y selecciona cuál es el error conceptual clave.',
      statement:
        '«Terminé mi microcorto de plastilina a 12 fps (on twos) y se veía con mucha personalidad táctil, pero para darle un aspecto más profesional de cine lo pasé completo por un interpolador de IA (RIFE) para subirlo a 60 fps fluidos».',
      options: [
        {
          id: 'o1',
          text: 'El problema fue haber usado plastilina en lugar de madera balsa.',
        },
        {
          id: 'o2',
          text: 'La interpolación ciega a 60 fps destruye la cadencia on twos e inventa cuadros borrosos (morphing gelatinoso) que borran la autenticidad física del stop motion.',
        },
        {
          id: 'o3',
          text: 'El error fue animar a 12 fps porque el stop motion solo existe a 120 fps.',
        },
        {
          id: 'o4',
          text: 'No hay ningún error: 60 fps siempre mejora cualquier película de stop motion.',
        },
      ],
      correctOptionId: 'o2',
      conceptExplanation:
        'La cadencia on twos (12 poses por segundo dentro de un contenedor de 24 fps) es una decisión artística esencial del stop motion; suavizarla con IA introduce artefactos y sensación sintética.',
      pedagogicalJustification:
        'Distinguir dónde la IA aporta valor técnico real y dónde sabotea la estética del medio evita uno de los tropiezos más frecuentes en creadores novatos.',
    },
  ],
  '02_MODULO_2': [
    {
      id: 'nx-ac-101-m2-a1',
      kind: 'order_sequence',
      title: 'Flujo de Prototipado Rápido Indie (Caras de Reemplazo 3D)',
      objective:
        'Ordenar las cuatro fases para transformar un concepto 2D asistido por IA en rostros intercambiables listos para rodaje.',
      difficulty: 'Intermedia',
      instructions:
        'Ordena los pasos desde la biblia visual inicial hasta el montaje magnético en la marioneta.',
      steps: [
        {
          id: 's1',
          text: 'Generar el turnaround ortográfico (frontal y perfil) con IA especificando materiales mate y escala real en centímetros.',
        },
        {
          id: 's2',
          text: 'Crear la malla 3D base con IA (Meshy / Tripo3D) a partir de la vista frontal limpia.',
        },
        {
          id: 's3',
          text: 'Limpiar la topología en Blender, dividir la máscara de boca/cejas y esculpir el set de 6 visemas básicos.',
        },
        {
          id: 's4',
          text: 'Imprimir las placas en resina SLA/PLA (o moldearlas), aplicar acabado mate y fijarlas con imanes de neodimio en el cráneo.',
        },
      ],
      conceptExplanation:
        'El prototipado rápido indie adapta el método de LAIKA en Wildwood a escala accesible: la IA acelera el volumen inicial, Blender asegura precisión mecánica y el acabado mate preserva la credibilidad fotográfica.',
      pedagogicalJustification:
        'Comprender el orden correcto evita enviar mallas crudas sin cavidades ni escala exacta a impresión 3D.',
    },
    {
      id: 'nx-ac-101-m2-a2',
      kind: 'classify_concepts',
      title: 'Decisiones de diseño y fabricación de marionetas',
      objective:
        'Diferenciar buenas prácticas mecánicas/estéticas de errores frecuentes al construir personajes físicos.',
      difficulty: 'Inicial',
      instructions:
        'Clasifica cada práctica en "Buena práctica recomendada" o "Error que sabotea el rodaje".',
      categories: [
        { id: 'good', label: 'Buena práctica recomendada' },
        { id: 'bad', label: 'Error que sabotea el rodaje' },
      ],
      items: [
        {
          id: 'i1',
          text: 'Trenzar dos hilos de alambre de aluminio recocido para evitar efecto rebote (spring-back).',
          correctCategoryId: 'good',
        },
        {
          id: 'i2',
          text: 'Usar barniz glossy ultra-brillante sobre toda la piel y la ropa de fieltro.',
          correctCategoryId: 'bad',
        },
        {
          id: 'i3',
          text: 'Instalar tuercas (tie-downs) o imanes de neodimio bajo la suela de los pies.',
          correctCategoryId: 'good',
        },
        {
          id: 'i4',
          text: 'Fabricar un esqueleto con alambre de acero templado muy elástico que rebota al soltarlo.',
          correctCategoryId: 'bad',
        },
      ],
      conceptExplanation:
        'Un esqueleto de aluminio trenzado, pies anclables y superficies mate (reservando brillo solo en los ojos) garantizan control físico estable frente a la cámara.',
      pedagogicalJustification:
        'Separar decisiones confiables de trampas comunes ahorra días de frustración durante las sesiones de animación.',
    },
  ],
  '03_MODULO_3': [
    {
      id: 'nx-ac-101-m3-a1',
      kind: 'fill_blanks',
      title: 'Control anti-flicker y técnicas de weathering',
      objective:
        'Completar los términos técnicos indispensables para lograr sets con realismo fotográfico y cero parpadeo.',
      difficulty: 'Inicial',
      instructions:
        'Completa cada enunciado seleccionando el concepto técnico exacto del Módulo 3.',
      wordBank: ['weathering', 'flicker', 'perspectiva forzada', 'rim light'],
      sentences: [
        {
          id: 'f1',
          before: 'El parpadeo molesto de exposición o color entre fotografías sucesivas se conoce como ',
          after: ' y se previene bloqueando cámara y luz en modo 100 % manual.',
          correctAnswer: 'flicker',
        },
        {
          id: 'f2',
          before: 'Construir los árboles del fondo a una escala menor que el plano principal para exagerar la distancia se llama ',
          after: '.',
          correctAnswer: 'perspectiva forzada',
        },
        {
          id: 'f3',
          before: 'Aplicar capa base oscura, lavado (wash) en grietas y pincel seco (dry brush) en bordes forma parte del ',
          after: '.',
          correctAnswer: 'weathering',
        },
        {
          id: 'f4',
          before: 'Colocar una contraluz detrás del personaje para iluminar el borde de la tela y separarlo del fondo se denomina ',
          after: '.',
          correctAnswer: 'rim light',
        },
      ],
      conceptExplanation:
        'Dominar el vocabulario práctico de escenografía e iluminación permite diagnosticar rápido por qué un plano luce plano o parpadea antes de animar cientos de cuadros.',
      pedagogicalJustification:
        'Fijar la terminología exacta fortalece la comunicación técnica y la redacción de prompts de extensión de escenarios con IA.',
    },
    {
      id: 'nx-ac-101-m3-a2',
      kind: 'application_case',
      title: 'Caso de rodaje: Parpadeo misterioso en cuarto iluminado',
      objective:
        'Diagnosticar causas reales de flicker en un set casero y aplicar la corrección adecuada en cámara y entorno.',
      difficulty: 'Aplicación',
      instructions:
        'Analiza el problema descrito en set y elige el plan correctivo más efectivo.',
      scenario:
        'Bloqueaste tu cámara en modo Manual (ISO 100, f/8, 1/15 s, balance 3200K) y usas dos lámparas LED fijas. Sin embargo, al revisar tus 24 fotos ves que unos cuadros salen ligeramente más claros que otros, justo cuando acercas tu cuerpo para ajustar la marioneta con una sudadera blanca junto a una ventana con cortina delgada.',
      question: '¿Qué combinación de ajustes elimina el parpadeo de raíz?',
      options: [
        {
          id: 'a',
          text: 'Activar el modo ISO Automático para que la cámara compense sola cada foto.',
        },
        {
          id: 'b',
          text: 'Bloquear totalmente la ventana con tela blackout, vestir ropa oscura para no rebotar luz hacia la mesa y disparar con disparador remoto.',
        },
        {
          id: 'c',
          text: 'Abrir la apertura del lente a f/1.4 y encender el flash automático.',
        },
        {
          id: 'd',
          text: 'Aumentar la velocidad del video al 300 % para disimular el cambio de luz.',
        },
      ],
      correctOptionId: 'b',
      conceptExplanation:
        'Incluso con cámara en manual, la luz solar filtrada por cortinas delgadas y la ropa clara del animador actúan como fuentes variables que producen flicker cuadro a cuadro.',
      pedagogicalJustification:
        'Resolver el flicker en el set ahorra horas de reparación imperfecta en posproducción.',
    },
  ],
  '04_MODULO_4': [
    {
      id: 'nx-ac-101-m4-a1',
      kind: 'match_columns',
      title: 'Herramientas de captura y principios físicos en set',
      objective:
        'Asociar cada función de Dragonframe/captura o principio físico con su efecto concreto sobre la animación.',
      difficulty: 'Inicial',
      instructions:
        'Empareja cada herramienta o principio con su utilidad práctica durante una sesión cuadro a cuadro.',
      leftHeader: 'Herramienta o principio',
      rightHeader: 'Función en la sesión de captura',
      pairs: [
        {
          id: 'p1',
          left: 'Onion Skinning (Papel cebolla)',
          right: 'Superpone de forma semitransparente las fotos recientes sobre la vista en vivo para medir distancias en milímetros.',
        },
        {
          id: 'p2',
          left: 'Clean Plate (Placa limpia)',
          right: 'Fotografías del escenario vacío capturadas con igual foco y luz para borrar rigs metálicos sin artefactos.',
        },
        {
          id: 'p3',
          left: 'X-Sheet de audio',
          right: 'Desglosa el diálogo o música cuadro por cuadro para saber exactamente en qué foto cambiar cada visema.',
        },
        {
          id: 'p4',
          left: 'Toggle (Conmutación rápida)',
          right: 'Alterna entre el último cuadro fotografiado y la señal en vivo para reubicar al milímetro un mueble golpeado.',
        },
      ],
      conceptExplanation:
        'La precisión en stop motion no depende de adivinar a ojo, sino de apoyarse en referencias objetivas como el papel cebolla, la conmutación, la X-Sheet y el Clean Plate.',
      pedagogicalJustification:
        'Conectar cada herramienta con su problema específico acelera la curva de aprendizaje en Dragonframe y Stop Motion Studio.',
    },
    {
      id: 'nx-ac-101-m4-a2',
      kind: 'application_case',
      title: 'Caso de actuación: El salto del águila y la pausa dramática',
      objective:
        'Aplicar correctamente la Regla de Oro del Clean Plate, ubicación del rig y micro-acting en una escena aérea.',
      difficulty: 'Aplicación',
      instructions:
        'Lee la situación inspirada en las secuencias de vuelo de Wildwood y selecciona el procedimiento profesional.',
      scenario:
        'Vas a animar un plano de 6 segundos a 12 fps donde tu marioneta de fieltro escucha un sonido, duda un instante, flexiona las rodillas y salta sobre un tronco usando un brazo metálico (rig).',
      question: '¿Qué secuencia de trabajo garantiza la mejor actuación y limpieza posterior?',
      options: [
        {
          id: 'a',
          text: 'Colocar el rig pasando frente al rostro de la marioneta y moverla en incrementos rígidos de 2 cm sin pausas ni placa limpia.',
        },
        {
          id: 'b',
          text: 'Capturar primero 3–5 fotos de Clean Plate con el set vacío, animar un parpadeo y pausa (hold) de duda, flexionar en anticipación y sujetar el rig por la espalda describiendo un arco con ease-in/out.',
        },
        {
          id: 'c',
          text: 'Fotografiar solo el despegue y el aterrizaje, y dejar que una IA invente todo el salto en medio.',
        },
        {
          id: 'd',
          text: 'Mover el trípode hacia arriba durante el salto para evitar usar un soporte metálico.',
        },
      ],
      correctOptionId: 'b',
      conceptExplanation:
        'Capturar el Clean Plate antes de entrar al set, anclar el rig por la espalda y combinar anticipación, arcos, ease-in/out y micro-acting produce una toma emotiva y fácil de limpiar.',
      pedagogicalJustification:
        'Integrar técnica física y sensibilidad actoral en una sola decisión prepara al alumno para dirigir planos complejos de forma autónoma.',
    },
  ],
  '05_MODULO_5': [
    {
      id: 'nx-ac-101-m5-a1',
      kind: 'classify_concepts',
      title: 'Posproducción híbrida: Integración invisible vs errores que rompen la magia',
      objective:
        'Distinguir las técnicas que fusionan captura física con IA/VFX de aquellas que delatan un montaje artificial.',
      difficulty: 'Intermedia',
      instructions:
        'Clasifica cada acción según si preserva o rompe la credibilidad táctil del stop motion.',
      categories: [
        { id: 'seamless', label: 'Preserva la magia táctil' },
        { id: 'breaks', label: 'Rompe la ilusión artesanal' },
      ],
      items: [
        {
          id: 'i1',
          text: 'Usar Clean Plate debajo de la toma con Magic Mask / SAM 2 para borrar el brazo metálico.',
          correctCategoryId: 'seamless',
        },
        {
          id: 'i2',
          text: 'Aplicar Posterize Time (12 fps) a una niebla o clip de IA para igualar la cadencia on twos.',
          correctCategoryId: 'seamless',
        },
        {
          id: 'i3',
          text: 'Activar Optical Flow al exportar para interpolar toda la actuación física a 60 fps.',
          correctCategoryId: 'breaks',
        },
        {
          id: 'i4',
          text: 'Pegar un fondo generado hipernítido y sin grano detrás de una marioneta con luz cálida desenfocada.',
          correctCategoryId: 'breaks',
        },
        {
          id: 'i5',
          text: 'Añadir una capa final sutil de grano fílmico unificando el set real y la extensión de fondo.',
          correctCategoryId: 'seamless',
        },
      ],
      conceptExplanation:
        'La integración híbrida estilo LAIKA funciona cuando todos los elementos —reales o asistidos por IA— comparten cadencia, dirección de luz, desenfoque óptico y grano fotográfico.',
      pedagogicalJustification:
        'Evaluar decisiones de posproducción con criterio estético impide que herramientas potentes terminen arruinando un excelente rodaje físico.',
    },
    {
      id: 'nx-ac-101-m5-a2',
      kind: 'identify_error',
      title: 'Auditoría de borrado de rigs y costuras faciales',
      objective:
        'Detectar un error común al dirigir modelos generativos de imagen-a-video o inpainting sobre stop motion.',
      difficulty: 'Aplicación',
      instructions:
        'Lee la estrategia de posproducción descrita e identifica qué paso generará artefactos visibles.',
      statement:
        '«Como quiero ahorrar tiempo, no tomé Clean Plate en mi plano de cámara fija; además voy a generar un plano secuencia de 25 segundos con texto puro en Imagen-a-Video sin subir foto de mi set y lo dejaré a 30 fps suaves junto a mi marioneta a 12 fps».',
      options: [
        {
          id: 'o1',
          text: 'El único error es no haber usado música electrónica de fondo.',
        },
        {
          id: 'o2',
          text: 'Acumula tres fallos graves: renunciar al Clean Plate en cámara fija, generar un clip largo sin imagen de referencia (causando morphing) y mezclar 30 fps suaves con una marioneta a 12 fps.',
        },
        {
          id: 'o3',
          text: 'El error es usar DaVinci Resolve en lugar de un editor de texto.',
        },
        {
          id: 'o4',
          text: 'La estrategia es perfecta y recomendada por LAIKA en Wildwood.',
        },
      ],
      correctOptionId: 'o2',
      conceptExplanation:
        'En posproducción híbrida rigurosa se prioriza Clean Plate para cámara fija, clips breves anclados a fotogramas reales para I2V y cuantización a 12 fps para cohesión visual.',
      pedagogicalJustification:
        'Reconocer errores compuestos antes de renderizar evita rehacer secuencias completas.',
    },
  ],
  '06_MODULO_6': [
    {
      id: 'nx-ac-101-m6-a1',
      kind: 'order_sequence',
      title: 'Ruta profesional desde el foley hasta el estreno',
      objective:
        'Ordenar la secuencia correcta de cierre sonoro, auditoría y publicación de un microcorto stop motion + IA.',
      difficulty: 'Intermedia',
      instructions:
        'Organiza las cuatro etapas finales en el orden lógico de posproducción y estreno.',
      steps: [
        {
          id: 's1',
          text: 'Grabar foley casero (pasos, tela, madera) y complementarlo con capas ambientales o SFX de IA sincronizados al cuadro.',
        },
        {
          id: 's2',
          text: 'Mezclar diálogos, foley, cama continua de ambiente (-28 dB) y música acústica normalizando a -16 / -14 LUFS.',
        },
        {
          id: 's3',
          text: 'Ejecutar la Auditoría Técnica de 10 Puntos verificando el MP4 en computadora y en celular con audífonos.',
        },
        {
          id: 's4',
          text: 'Exportar máster 16:9 de alta tasa de bits, versión 9:16 y making-of transparente de 15–20 s para festivales y redes.',
        },
      ],
      conceptExplanation:
        'Un flujo de cierre ordenado asegura que el esfuerzo de semanas en el set brille con sonido envolvente, textura intacta y presentación honesta frente al público y los jurados.',
      pedagogicalJustification:
        'Sistematizar la entrega final convierte un experimento casero en una pieza competitiva de portafolio.',
    },
    {
      id: 'nx-ac-101-m6-a2',
      kind: 'application_case',
      title: 'Caso de estreno: Inscripción a festival y lanzamiento en redes',
      objective:
        'Tomar decisiones éticas y técnicas sólidas al enviar un cortometraje híbrido stop motion + IA a festivales y plataformas.',
      difficulty: 'Aplicación',
      instructions:
        'Analiza el escenario de estreno y elige la estrategia más profesional.',
      scenario:
        'Terminaste tu microcorto de 45 segundos fotografiado en tu mesa con una marioneta de fieltro y madera. Usaste IA exclusivamente para ayudarte a borrar un soporte metálico de salto y generar un trueno lejano. Quieres enviarlo a StopTrik y Pixelatl, y además publicarlo en Reels/TikTok.',
      question: '¿Qué estrategia maximiza tu credibilidad artística y tu alcance?',
      options: [
        {
          id: 'a',
          text: 'Comprimir el archivo a 1 Mbps para que suba rápido, ocultar en el formulario del festival que usaste limpieza asistida por IA y no mostrar fotos del set.',
        },
        {
          id: 'b',
          text: 'Exportar un máster 16:9 con bitrate alto (20–35 Mbps / ProRes) declarando con transparencia la asistencia técnica en posproducción con fotos del set, y acompañar el estreno en redes con un making-of de 20 s mostrando tus manos y el Antes/Después.',
        },
        {
          id: 'c',
          text: 'Eliminar la cama de sonido ambiente para que haya silencio absoluto entre planos y borrar los créditos finales.',
        },
        {
          id: 'd',
          text: 'Subir únicamente el texto del prompt en lugar del cortometraje terminado.',
        },
      ],
      correctOptionId: 'b',
      conceptExplanation:
        'La combinación de máster de alta calidad, declaración ética transparente ante festivales y un making-of breve en redes potencia tanto el prestigio autoral como la conexión con la audiencia.',
      pedagogicalJustification:
        'Prepara al estudiante para navegar las reglas actuales de festivales 2025–2026 y construir comunidad en torno a su trabajo artesanal.',
    },
  ],
};
