import type { CourseLearningActivitiesMap } from './types';

export const NX_EV_101_ACTIVITIES: CourseLearningActivitiesMap = {
  '01_MODULO_1': [
    {
      id: 'nx-ev-101-m1-a1',
      kind: 'order_sequence',
      title: 'Calibración del modo manual antes de disparar',
      objective:
        'Ordenar las decisiones técnicas del Triángulo de Exposición para controlar luz y estética sin modo automático.',
      difficulty: 'Inicial',
      steps: [
        { id: 's1', text: 'Activar captura RAW/DNG y elegir la apertura (f-stop) según la profundidad de campo deseada.' },
        { id: 's2', text: 'Fijar la velocidad de obturación mínima para congelar acción o evitar trepidación a mano alzada.' },
        { id: 's3', text: 'Ajustar el ISO lo más cercano posible al ISO base (100) para mantener mínimo ruido y máximo rango dinámico.' },
        { id: 's4', text: 'Verificar el histograma para confirmar que no haya altas luces quemadas y elegir AF-S o AF-C.' },
      ],
      conceptExplanation:
        'Decidir primero la intención creativa (apertura y obturación), usar el ISO como ajuste de respaldo y validar en el histograma elimina el azar del modo automático.',
      pedagogicalJustification:
        'Seguir una secuencia estable convierte el modo manual en un hábito rápido en cámara y celular Pro.',
    },
    {
      id: 'nx-ev-101-m1-a2',
      kind: 'fill_blanks',
      title: 'Completar relaciones clave del Triángulo de Exposición',
      objective:
        'Afianzar el vocabulario técnico exacto de apertura, obturación, ISO e histograma.',
      difficulty: 'Intermedia',
      sentences: [
        {
          id: 'b1',
          before: 'Un número f más bajo (como f/1.8) abre más el diafragma y reduce la ',
          after: ', desenfocando el fondo.',
          correctAnswer: 'profundidad de campo',
          acceptedAnswers: ['profundidad de campo'],
        },
        {
          id: 'b2',
          before: 'Para evitar altas luces quemadas bajo el sol debemos revisar objetivamente el ',
          after: ' en lugar de confiar solo en el brillo de la pantalla.',
          correctAnswer: 'histograma',
          acceptedAnswers: ['histograma'],
        },
        {
          id: 'b3',
          before: 'Al fotografiar sujetos corriendo hacia la cámara conviene activar el modo de enfoque continuo llamado ',
          after: '.',
          correctAnswer: 'AF-C',
          acceptedAnswers: ['af-c', 'afc'],
        },
      ],
      wordBank: ['profundidad de campo', 'histograma', 'AF-C', 'Kelvin', 'sRGB'],
      conceptExplanation:
        'Dominar los términos exactos permite traducir cualquier intención visual en ajustes precisos dentro de cámara o celular modo Pro.',
      pedagogicalJustification:
        'La recuperación activa de conceptos técnicos consolida la memoria operativa antes de salir a disparar.',
    },
  ],
  '02_MODULO_2': [
    {
      id: 'nx-ev-101-m2-a1',
      kind: 'match_columns',
      title: 'Distancia focal y recurso compositivo',
      objective:
        'Relacionar cada herramienta óptica o compositiva con su efecto narrativo real en la imagen.',
      difficulty: 'Inicial',
      leftHeader: 'Recurso óptico / compositivo',
      rightHeader: 'Efecto narrativo principal',
      pairs: [
        {
          id: 'p1',
          left: 'Gran angular (16–28 mm)',
          right: 'Amplía el espacio, exagera la perspectiva y envuelve al espectador en el contexto.',
        },
        {
          id: 'p2',
          left: 'Teleobjetivo corto (85–135 mm)',
          right: 'Comprime el fondo, favorece las proporciones faciales y aísla limpiamente al retratado.',
        },
        {
          id: 'p3',
          left: 'Capas (1.er plano, sujeto, fondo)',
          right: 'Genera sensación tridimensional y guía la mirada hacia el protagonista.',
        },
        {
          id: 'p4',
          left: 'Espacio negativo',
          right: 'Da aire visual al sujeto y refuerza calma, escala o dirección de la mirada.',
        },
      ],
      conceptExplanation:
        'Cada distancia focal y elemento compositivo comunica una emoción distinta; elegirlos con intención eleva la narrativa sin depender de retoques.',
      pedagogicalJustification:
        'Conectar óptica con intención visual entrena la mirada fotográfica antes de presionar el disparador.',
    },
    {
      id: 'nx-ev-101-m2-a2',
      kind: 'application_case',
      title: 'Corrección de encuadre antes del clic',
      objective:
        'Resolver distractores de fondo, horizonte y cortes anatómicos directamente en la toma.',
      difficulty: 'Aplicación',
      scenario:
        'Estás haciendo un retrato en un malecón: el mar detrás sale inclinado, una farola coincide exactamente detrás de la cabeza del sujeto y el encuadre corta justo en las rodillas.',
      question: '¿Qué combinación de ajustes previos al disparo resuelve todos los problemas?',
      options: [
        {
          id: 'o1',
          text: 'Activar la cuadrícula para nivelar el horizonte, dar un paso lateral para despejar la farola y reencuadrar cortando a mitad de muslo o cuerpo completo.',
        },
        {
          id: 'o2',
          text: 'Subir el ISO al máximo para desenfocar la farola.',
        },
        {
          id: 'o3',
          text: 'Disparar así y esperar recortar un 60 % de la imagen después.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Nivelar el horizonte, limpiar los bordes moviendo tu posición y evitar cortes sobre articulaciones produce encuadres sólidos desde cámara.',
      pedagogicalJustification:
        'Practicar la auditoría de bordes evita perder resolución y tiempo corrigiendo errores básicos en edición.',
    },
  ],
  '03_MODULO_3': [
    {
      id: 'nx-ev-101-m3-a1',
      kind: 'classify_concepts',
      title: 'Clasificación de fuentes y cualidades de luz',
      objective:
        'Distinguir con rapidez entre luz dura, luz suave y ajustes de temperatura de color en campo.',
      difficulty: 'Inicial',
      categories: [
        { id: 'c_dura', label: 'Luz dura (sombras definidas)' },
        { id: 'c_suave', label: 'Luz suave (sombras graduales)' },
        { id: 'c_kelvin', label: 'Control de color (Kelvin / WB)' },
      ],
      items: [
        { id: 'i1', text: 'Sol directo del mediodía sin difusor ni sombra', correctCategoryId: 'c_dura' },
        { id: 'i2', text: 'Cielo completamente nublado o ventana con cortina blanca cercana', correctCategoryId: 'c_suave' },
        { id: 'i3', text: 'Fijar 5500K constantes para evitar saltos cromáticos entre tomas', correctCategoryId: 'c_kelvin' },
        { id: 'i4', text: 'Flash integrado frontal desnudo en cámara o celular', correctCategoryId: 'c_dura' },
        { id: 'i5', text: 'Panel LED rebotado contra una pared blanca amplia cercana al sujeto', correctCategoryId: 'c_suave' },
        { id: 'i6', text: 'Apagar focos cálidos de 2800K al fotografiar junto a ventana de 6000K', correctCategoryId: 'c_kelvin' },
      ],
      conceptExplanation:
        'Separar tamaño relativo de fuente (calidad) y temperatura Kelvin (color) simplifica cualquier decisión de iluminación natural o LED.',
      pedagogicalJustification:
        'Clasificar escenarios reales entrena la lectura visual de la luz antes de sacar la cámara.',
    },
    {
      id: 'nx-ev-101-m3-a2',
      kind: 'identify_error',
      title: 'Error con fuente pequeña a gran distancia',
      objective:
        'Reconocer cómo el tamaño relativo de la fuente de luz determina la suavidad de las sombras.',
      difficulty: 'Intermedia',
      statement:
        '«Para suavizar las sombras duras de mi panel LED pequeño en un retrato, lo voy a alejar 4 metros del modelo sin poner ningún difusor».',
      options: [
        {
          id: 'o1',
          text: 'El error es alejar la fuente: cuanto más lejos está una luz pequeña, menor es su tamaño relativo respecto al sujeto y más duras se vuelven las sombras. Hay que acercarla y usar un difusor o rebotarla en una superficie blanca.',
        },
        {
          id: 'o2',
          text: 'El error es usar luz LED continua en lugar de luz de vela.',
        },
        {
          id: 'o3',
          text: 'El error es fijar el balance de blancos a la temperatura del LED.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'La suavidad depende del tamaño aparente de la fuente respecto al sujeto: acercar el difusor o rebotar la luz contra una pared blanca multiplica la suavidad.',
      pedagogicalJustification:
        'Dominar la física simple del tamaño relativo evita comprar equipo costoso por diagnosticar mal la dureza de la luz.',
    },
  ],
  '04_MODULO_4': [
    {
      id: 'nx-ev-101-m4-a1',
      kind: 'application_case',
      title: 'Configuración rápida según género fotográfico',
      objective:
        'Seleccionar el conjunto de parámetros adecuado para una toma nocturna urbana sin trepidación.',
      difficulty: 'Aplicación',
      scenario:
        'Necesitas fotografiar la fachada iluminada de un teatro histórico de noche manteniendo calles limpias, sin grano excesivo y con luces de letreros sin quemar.',
      question: '¿Qué combinación técnica ofrece la mayor calidad?',
      options: [
        {
          id: 'o1',
          text: 'Montar la cámara o celular en trípode/soporte firme, usar ISO 100–200, f/8, obturación lenta (1–4 s), temporizador de 2 s y RAW protegiendo los letreros luminosos.',
        },
        {
          id: 'o2',
          text: 'Disparar a mano alzada a 1/4 s con ISO 25600 y flash integrado encendido.',
        },
        {
          id: 'o3',
          text: 'Usar f/1.4, 1/2000 s e ISO 51200 en JPEG automático.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'El trípode y el temporizador de 2 s permiten usar ISO bajo y obturación prolongada, entregando archivos nítidos y limpios en baja luz.',
      pedagogicalJustification:
        'Adaptar la estrategia a cada género evita fotos borrosas o llenas de ruido en escenas nocturnas.',
    },
    {
      id: 'nx-ev-101-m4-a2',
      kind: 'order_sequence',
      title: 'Checklist rápido de 5 segundos antes del disparo',
      objective:
        'Interiorizar una rutina preventiva para evitar errores repetitivos al cambiar de escenario.',
      difficulty: 'Inicial',
      steps: [
        { id: 's1', text: 'Confirmar formato RAW/DNG activo y que no quede un ISO alto heredado de otra sesión.' },
        { id: 's2', text: 'Comprobar velocidad de obturación segura para la focal o movimiento del sujeto.' },
        { id: 's3', text: 'Situar el punto de enfoque exactamente en el ojo cercano o plano crítico del objeto.' },
        { id: 's4', text: 'Revisar el histograma y barrer los cuatro bordes del visor para limpiar distractores.' },
      ],
      conceptExplanation:
        'Una verificación breve antes de la primera toma de cada locación elimina el 90 % de los errores técnicos irreversibles.',
      pedagogicalJustification:
        'Los profesionales no confían en la memoria; confían en checklists rápidos y repetibles.',
    },
  ],
  '05_MODULO_5': [
    {
      id: 'nx-ev-101-m5-a1',
      kind: 'order_sequence',
      title: 'Orden lógico de revelado RAW no destructivo',
      objective:
        'Secuenciar las etapas de edición en Lightroom, Darktable o Snapseed sin generar artefactos.',
      difficulty: 'Intermedia',
      steps: [
        { id: 's1', text: 'Corregir perfil de lente, horizonte y encuadre base.' },
        { id: 's2', text: 'Equilibrar balance de blancos, exposición general, altas luces, sombras, blancos y negros.' },
        { id: 's3', text: 'Refinar contraste tonal con curva en S suave y ajustar color selectivo por canales HSL cuidando pieles.' },
        { id: 's4', text: 'Aplicar reducción de ruido moderada, enfoque de salida y exportar en sRGB (web) o 300 PPI (impresión).' },
      ],
      conceptExplanation:
        'Resolver geometría, exposición y blancos antes de estilizar el color evita saturaciones artificiales y retrabajos.',
      pedagogicalJustification:
        'Este orden universal funciona igual en Lightroom, Darktable gratuito y Snapseed móvil.',
    },
    {
      id: 'nx-ev-101-m5-a2',
      kind: 'identify_error',
      title: 'Error de espacio de color al exportar para redes sociales',
      objective:
        'Diagnosticar por qué una foto bien revelada cambia de color al publicarse en Instagram o la web.',
      difficulty: 'Intermedia',
      statement:
        '«Exportaré mis fotos para Instagram en TIFF de 16 bits con espacio de color ProPhoto RGB para que se vean mucho más vibrantes en cualquier celular».',
      options: [
        {
          id: 'o1',
          text: 'El error es usar TIFF y ProPhoto RGB para redes: las apps recomprimen y malinterpretan perfiles amplios apagando los colores. Para web/redes se exporta JPEG en perfil sRGB a 1080–2048 px.',
        },
        {
          id: 'o2',
          text: 'El error es haber disparado originalmente en archivo RAW.',
        },
        {
          id: 'o3',
          text: 'El error es ajustar las altas luces antes que la curva tonal.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'sRGB garantiza fidelidad cromática en navegadores y pantallas móviles; los perfiles amplios y archivos sin compresión se reservan para archivo maestro o imprenta.',
      pedagogicalJustification:
        'Elegir el perfil de exportación correcto protege horas de revelado frente a la compresión de plataformas.',
    },
  ],
  '06_MODULO_6': [
    {
      id: 'nx-ev-101-m6-a1',
      kind: 'match_columns',
      title: 'Pilares de curaduría, archivo y portafolio',
      objective:
        'Relacionar cada buena práctica profesional con el problema que evita.',
      difficulty: 'Inicial',
      leftHeader: 'Práctica profesional',
      rightHeader: 'Beneficio directo',
      pairs: [
        {
          id: 'p1',
          left: 'Culling en 2 pasadas',
          right: 'Separa el descarte técnico rápido de la selección narrativa para dejar solo tus mejores 5–8 tomas.',
        },
        {
          id: 'p2',
          left: 'Regla de respaldo 3-2-1',
          right: 'Protege tus RAW y masters contra fallos de disco, robo o borrado accidental.',
        },
        {
          id: 'p3',
          left: 'Metadatos IPTC / Copyright',
          right: 'Incrusta autoría, contacto y año dentro del archivo digital sin invadir la foto con marcas gigantes.',
        },
        {
          id: 'p4',
          left: 'Coherencia de planos y color',
          right: 'Convierte fotos aisladas en una serie visual profesional con inicio, desarrollo y cierre.',
        },
      ],
      conceptExplanation:
        'Tu portafolio se juzga por tu foto más débil: curar con rigor, respaldar y presentar con coherencia diferencia al aficionado del fotógrafo profesional.',
      pedagogicalJustification:
        'Consolidar hábitos de gestión y curaduría prepara el salto a publicaciones y encargos reales.',
    },
    {
      id: 'nx-ev-101-m6-a2',
      kind: 'application_case',
      title: 'Curaduría final de miniserie fotográfica',
      objective:
        'Aplicar criterios de selección y narrativa visual al armar una entrega de 6 fotografías.',
      difficulty: 'Aplicación',
      scenario:
        'Tienes 120 fotos de un taller artesanal: 15 son técnicamente nítidas, pero 6 de ellas repiten casi el mismo ángulo del artesano y 2 tienen un filtro sepia completamente distinto al resto.',
      question: '¿Cómo armas la miniserie final para tu portafolio?',
      options: [
        {
          id: 'o1',
          text: 'Seleccionar 6–7 tomas variadas (plano general del taller, retratos en acción y detalles de manos/herramientas) con revelado coherente y eliminar repetidas o filtros ajenos.',
        },
        {
          id: 'o2',
          text: 'Publicar las 15 fotos juntas con estilos de color distintos para demostrar variedad de filtros.',
        },
        {
          id: 'o3',
          text: 'Borrar todos los archivos RAW inmediatamente después de subir los JPEG a redes.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Variar escalas de plano manteniendo unidad cromática y luz consistente hace que la serie cuente una historia clara y profesional.',
      pedagogicalJustification:
        'Tomar decisiones firmes de curaduría es la habilidad final que transforma técnica en portafolio.',
    },
  ],
};
