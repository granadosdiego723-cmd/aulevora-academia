import type { CourseLearningActivitiesMap } from './types';

export const NX_TK_101_ACTIVITIES: CourseLearningActivitiesMap = {
  '01_MODULO_1': [
    {
      id: 'nx-tk-101-m1-a1',
      kind: 'match_columns',
      title: 'Señales del algoritmo y pilares de una cuenta en TikTok',
      objective:
        'Relacionar los principios de distribución y posicionamiento en TikTok con su función real en el crecimiento sostenible.',
      difficulty: 'Inicial',
      instructions:
        'Empareja cada concepto estratégico de TikTok con su papel concreto dentro del ecosistema.',
      leftHeader: 'Concepto clave',
      rightHeader: 'Función en el crecimiento',
      pairs: [
        {
          id: 'p1',
          left: 'Tiempo de visualización y finalización',
          right: 'Indica al sistema de recomendación que el video retuvo la atención y merece distribución en lotes mayores.',
        },
        {
          id: 'p2',
          left: 'Nicho y propuesta de valor',
          right: 'Clarifica qué tema dominas y qué beneficio constante obtiene quien decide seguir tu cuenta.',
        },
        {
          id: 'p3',
          left: 'TikTok Creative Center',
          right: 'Herramienta oficial para investigar tendencias, canciones, hashtags y formatos con evidencia real.',
        },
        {
          id: 'p4',
          left: 'Calendario editorial sostenible',
          right: 'Equilibra frecuencia realista y calidad sin depender de improvisación diaria ni provocar agotamiento.',
        },
      ],
      conceptExplanation:
        'TikTok distribuye contenido por afinidad e interés demostrado (retención, finalización, guardados y compartidos), no solo por tamaño previo de seguidores.',
      pedagogicalJustification:
        'Entender las señales reales del algoritmo reemplaza mitos virales por estrategia editorial replicable.',
    },
    {
      id: 'nx-tk-101-m1-a2',
      kind: 'identify_error',
      title: 'Mitos frecuentes sobre nicho y algoritmos en TikTok',
      objective:
        'Detectar errores estratégicos que frenan la clasificación temática de una cuenta nueva.',
      difficulty: 'Intermedia',
      contextLabel: 'Estrategia propuesta por un creador nuevo',
      statement:
        '«Publicaré hoy un baile, mañana una receta, pasado un chiste de fútbol y el viernes un consejo financiero sin línea editorial, porque publicar de todo al azar le facilita al algoritmo saber a quién recomendarme».',
      options: [
        {
          id: 'o1',
          text: 'El error es dispersar temas sin cohesión: cuando cada video apunta a una audiencia distinta, el sistema tarda más en perfilar la cuenta y los nuevos seguidores pierden motivos claros para quedarse.',
        },
        {
          id: 'o2',
          text: 'El error es publicar cuatro días seguidos; en TikTok solo se permite subir un video al mes.',
        },
        {
          id: 'o3',
          text: 'No hay ningún error porque una propuesta de valor difusa siempre retiene mejor a las audiencias móviles.',
        },
        {
          id: 'o4',
          text: 'El único problema es no haber comprado seguidores artificiales antes del primer video.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Definir un territorio temático claro (con 2 o 3 subpilares coherentes) ayuda tanto al algoritmo a encontrar espectadores afines como al usuario a entender por qué seguirte.',
      pedagogicalJustification:
        'La consistencia de nicho y propuesta de valor convierte visitas aisladas en comunidad recurrente.',
    },
  ],

  '02_MODULO_2': [
    {
      id: 'nx-tk-101-m2-a1',
      kind: 'order_sequence',
      title: 'Arquitectura de un guion corto de alta retención',
      objective:
        'Estructurar la secuencia narrativa óptima para mantener el interés en videos cortos de TikTok.',
      difficulty: 'Inicial',
      instructions:
        'Ordena los bloques del guion corto desde el segundo 0 (1) hasta el cierre (4).',
      steps: [
        {
          id: 's1',
          text: 'Hook (0–3 s): promesa clara, pregunta tensa o contraste visual que detiene el desplazamiento.',
        },
        {
          id: 's2',
          text: 'Contexto ágil y desarrollo: entrega progresiva de valor con cambios de ritmo y micro-giros que sostienen la curiosidad.',
        },
        {
          id: 's3',
          text: 'Recompensa central (payoff): cumple concretamente la promesa abierta al inicio del video.',
        },
        {
          id: 's4',
          text: 'Cierre y llamada a la acción coherente (o puente natural al siguiente episodio de la serie).',
        },
      ],
      conceptExplanation:
        'Un guion efectivo promete algo claro en los primeros tres segundos, mantiene la tensión sin rodeos innecesarios y entrega una recompensa real antes del cierre.',
      pedagogicalJustification:
        'Separar el gancho, el desarrollo y la recompensa evita introducciones lentas («Hola chicos, hoy les voy a platicar…») que disparan el abandono inicial.',
    },
    {
      id: 'nx-tk-101-m2-a2',
      kind: 'application_case',
      title: 'Diseño de contenido seriado con continuidad narrativa',
      objective:
        'Elegir la estructura seriada más eficaz para fomentar visitas al perfil y seguimiento recurrente.',
      difficulty: 'Aplicación',
      scenario:
        'Quieres enseñar trucos de finanzas personales para universitarios en TikTok y lograr que quienes descubren un episodio busquen los demás en tu perfil.',
      question: '¿Qué enfoque de serie maximiza la retención y el retorno de audiencia?',
      options: [
        {
          id: 'o1',
          text: 'Crear una serie numerada con formato reconocible (ej. «Rescatando presupuestos estudiantiles — Parte 1»), donde cada episodio resuelve un caso completo y deja un puente honesto al siguiente.',
        },
        {
          id: 'o2',
          text: 'Cortar abruptamente un video a la mitad de una frase sin dar ningún valor y obligar a esperar «Parte 2» para conocer el dato básico.',
        },
        {
          id: 'o3',
          text: 'Cambiar el título, el estilo visual y el tema en cada episodio sin numerarlos ni agruparlos en lista de reproducción.',
        },
        {
          id: 'o4',
          text: 'Leer un texto largo sin pausas ni tabla de guion esperando que los espectadores adivinen la continuidad.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Una serie bien diseñada entrega valor autocontenido en cada capítulo (evitando frustración por «clickbait de parte 2») y construye expectativa genuina por el próximo episodio.',
      pedagogicalJustification:
        'El formato seriado multiplica las vistas de catálogo y facilita la producción ordenada con ayuda de guiones asistidos por IA.',
    },
  ],

  '03_MODULO_3': [
    {
      id: 'nx-tk-101-m3-a1',
      kind: 'classify_concepts',
      title: 'Ingeniería de prompts visuales en 6 capas',
      objective:
        'Distinguir las capas clave de un prompt visual estructurado para producir recursos coherentes con IA.',
      difficulty: 'Inicial',
      instructions:
        'Clasifica cada instrucción según la capa de diseño visual a la que pertenece.',
      categories: [
        { id: 'suj', label: 'Sujeto y vestuario' },
        { id: 'esc', label: 'Escenario e iluminación' },
        { id: 'est', label: 'Estilo visual y composición' },
      ],
      items: [
        {
          id: 'i1',
          text: '«Ilustración editorial 3D estilizada, plano medio vertical 9:16 con aire superior para subtítulos».',
          correctCategoryId: 'est',
        },
        {
          id: 'i2',
          text: '«Joven barista de 24 años con delantal verde oliva, gorra oscura y sonrisa serena».',
          correctCategoryId: 'suj',
        },
        {
          id: 'i3',
          text: '«Cafetería pequeña al amanecer con luz cálida de ventana y vapor suave sobre la barra».',
          correctCategoryId: 'esc',
        },
        {
          id: 'i4',
          text: '«Paleta cálida de tonos terracota y crema, encuadre limpio con fondo suavemente desenfocado».',
          correctCategoryId: 'est',
        },
      ],
      conceptExplanation:
        'Organizar prompts visuales en capas (sujeto, acción, escenario, iluminación, composición y estilo) hace que los resultados sean predecibles, editables y coherentes entre episodios.',
      pedagogicalJustification:
        'Cuando una imagen falla, trabajar por capas te permite corregir únicamente la capa defectuosa en lugar de reescribir todo desde cero.',
    },
    {
      id: 'nx-tk-101-m3-a2',
      kind: 'fill_blanks',
      title: 'Consistencia visual, recursos audiovisuales y divulgación sintética',
      objective:
        'Afianzar los criterios de calidad y ética al integrar personajes, voces y animaciones generadas con IA en TikTok.',
      difficulty: 'Intermedia',
      instructions:
        'Completa las oraciones con el concepto técnico o normativo correspondiente.',
      wordBank: [
        'lip-sync',
        'divulgación',
        'consistencia visual',
        'hoja de personaje',
        'resolución horizontal',
      ],
      sentences: [
        {
          id: 'f1',
          before: 'Definir rasgos estables en una',
          after: 'garantiza que un avatar o personaje digital mantenga la misma identidad en todos los capítulos.',
          correctAnswer: 'hoja de personaje',
        },
        {
          id: 'f2',
          before: 'La sincronización precisa entre el movimiento de labios de un personaje digital y la pista de voz se denomina',
          after: '.',
          correctAnswer: 'lip-sync',
        },
        {
          id: 'f3',
          before: 'Cuando se publica contenido realista generado o alterado con IA, las normas de TikTok exigen transparencia y',
          after: 'mediante la etiqueta oficial de contenido generado con IA.',
          correctAnswer: 'divulgación',
        },
      ],
      conceptExplanation:
        'Integrar IA visual en TikTok requiere coherencia estética (hoja de personaje y lip-sync limpio) acompañada de transparencia obligatoria ante contenidos sintéticos realistas.',
      pedagogicalJustification:
        'Aplicar controles de calidad y etiquetado oficial evita restricciones de alcance y genera credibilidad duradera frente a la audiencia.',
    },
  ],

  '04_MODULO_4': [
    {
      id: 'nx-tk-101-m4-a1',
      kind: 'classify_concepts',
      title: 'Estándares verticales 9:16, audio y SEO dentro de TikTok',
      objective:
        'Separar decisiones técnicas de producción vertical de las acciones de optimización para búsqueda y publicación.',
      difficulty: 'Inicial',
      instructions:
        'Clasifica cada práctica según corresponda a «Producción y edición vertical» o a «Optimización SEO y publicación».',
      categories: [
        { id: 'prod', label: 'Producción y edición vertical (9:16)' },
        { id: 'seo', label: 'Optimización SEO y publicación' },
      ],
      items: [
        {
          id: 'i1',
          text: 'Ubicar subtítulos legibles dentro de la zona segura para que no queden tapados por el texto inferior ni los botones derechos.',
          correctCategoryId: 'prod',
        },
        {
          id: 'i2',
          text: 'Incluir la frase clave principal en el texto inicial en pantalla, en la locución y en la descripción junto con 3–5 hashtags relevantes.',
          correctCategoryId: 'seo',
        },
        {
          id: 'i3',
          text: 'Nivelar la voz principal por encima de la música con licencia comercial autorizada para evitar saturación.',
          correctCategoryId: 'prod',
        },
        {
          id: 'i4',
          text: 'Elegir una portada clara con título legible para que el perfil luzca ordenado y facilite encontrar temas.',
          correctCategoryId: 'seo',
        },
      ],
      conceptExplanation:
        'La calidad vertical se construye respetando 1080×1920, zonas seguras y mezcla limpia de audio; el descubrimiento en buscador interno se impulsa alineando voz, texto en pantalla y descripción.',
      pedagogicalJustification:
        'Muchos usuarios utilizan TikTok como motor de búsqueda; combinar buena edición con SEO interno amplía la vida útil de cada video.',
    },
    {
      id: 'nx-tk-101-m4-a2',
      kind: 'application_case',
      title: 'Adaptación limpia de un video vertical hacia Reels y Shorts',
      objective:
        'Aplicar el flujo multiplataforma profesional sin marcas de agua ni penalizaciones de distribución.',
      difficulty: 'Aplicación',
      scenario:
        'Editaste un tutorial vertical de 50 segundos de alta calidad para TikTok y deseas republicarlo también en Instagram Reels y YouTube Shorts para ampliar tu alcance.',
      question: '¿Cuál es el procedimiento técnico correcto para distribuirlo en las tres plataformas?',
      options: [
        {
          id: 'o1',
          text: 'Exportar el archivo maestro limpio (1080×1920, sin marca de agua de ninguna red), verificar licencias musicales válidas en cada plataforma y ajustar descripción, hashtags y portada a cada ecosistema.',
        },
        {
          id: 'o2',
          text: 'Descargar el video ya publicado con la marca de agua rebotando de TikTok y subirlo idéntico a Reels y Shorts.',
        },
        {
          id: 'o3',
          text: 'Recortar la mitad inferior del video para eliminar los subtítulos y subirlo sin audio.',
        },
        {
          id: 'o4',
          text: 'Subir el video en formato horizontal rodeado de enormes barras negras.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Conservar un archivo maestro limpio sin marcas de agua y verificar derechos musicales por plataforma evita reducciones de alcance y bloqueos de audio.',
      pedagogicalJustification:
        'Un buen flujo multiplataforma aprovecha el esfuerzo creativo en tres canales manteniendo estándares nativos en cada uno.',
    },
  ],

  '05_MODULO_5': [
    {
      id: 'nx-tk-101-m5-a1',
      kind: 'match_columns',
      title: 'Lectura estratégica de estadísticas en TikTok Studio',
      objective:
        'Relacionar cada métrica clave de TikTok Studio con el diagnóstico editorial que permite realizar.',
      difficulty: 'Inicial',
      instructions:
        'Empareja cada indicador de TikTok Studio con lo que te ayuda a evaluar.',
      leftHeader: 'Indicador en TikTok Studio',
      rightHeader: 'Diagnóstico editorial que ofrece',
      pairs: [
        {
          id: 'p1',
          left: 'Retención en los primeros 3 segundos',
          right: 'Evalúa si el hook visual y verbal logró detener el scroll y despertar interés inmediato.',
        },
        {
          id: 'p2',
          left: 'Porcentaje de video completo',
          right: 'Mide si el ritmo, la estructura y la recompensa mantuvieron a la audiencia hasta el final.',
        },
        {
          id: 'p3',
          left: 'Fuentes de tráfico (Para ti vs. Búsqueda)',
          right: 'Revela si el contenido crece por recomendación algorítmica o por intención de búsqueda activa (SEO).',
        },
        {
          id: 'p4',
          left: 'Horarios de mayor actividad',
          right: 'Orienta cuándo programar publicaciones en TikTok Studio web para acelerar la interacción inicial.',
        },
      ],
      conceptExplanation:
        'TikTok Studio (especialmente en su versión web) ofrece analítica granular por segundo, fuentes de tráfico y programación de borradores para tomar decisiones basadas en datos.',
      pedagogicalJustification:
        'Interpretar cada indicador evita obsesionarse solo con el número total de vistas y muestra exactamente qué mejorar en el siguiente guion.',
    },
    {
      id: 'nx-tk-101-m5-a2',
      kind: 'order_sequence',
      title: 'Ciclo de experimentación controlada basada en datos',
      objective:
        'Aplicar el método científico editorial para mejorar el rendimiento de una cuenta sin cambiar todo al mismo tiempo.',
      difficulty: 'Aplicación',
      instructions:
        'Ordena los pasos del 1 al 4 para ejecutar un experimento editorial confiable en TikTok Studio.',
      steps: [
        {
          id: 's1',
          text: 'Identificar un cuello de botella concreto en analítica (por ejemplo, caída fuerte en el segundo 2).',
        },
        {
          id: 's2',
          text: 'Formular una hipótesis cambiando una sola variable principal (ej. probar un hook visual más directo).',
        },
        {
          id: 's3',
          text: 'Publicar un lote comparable de videos manteniendo constantes tema, duración aproximada y calidad técnica.',
        },
        {
          id: 's4',
          text: 'Comparar las curvas de retención y guardados para documentar el aprendizaje y escalar lo que funcionó.',
        },
      ],
      conceptExplanation:
        'Modificar una variable principal por ciclo permite saber con certeza qué ajuste produjo la mejora en retención o interacción.',
      pedagogicalJustification:
        'Cambiar tema, horario, edición y duración a la vez impide aprender qué causó el resultado y mantiene al creador dependiendo de la suerte.',
    },
  ],

  '06_MODULO_6': [
    {
      id: 'nx-tk-101-m6-a1',
      kind: 'match_columns',
      title: 'Vías reales de la economía de creadores en México',
      objective:
        'Diferenciar los mecanismos oficiales de monetización en TikTok y ecosistemas externos según su funcionamiento.',
      difficulty: 'Inicial',
      instructions:
        'Relaciona cada vía de monetización con la forma en que genera ingresos reales.',
      leftHeader: 'Vía de monetización',
      rightHeader: 'Mecanismo principal',
      pairs: [
        {
          id: 'p1',
          left: 'Creator Rewards Program',
          right: 'Recompensa reproducciones calificadas en videos originales de más de 1 minuto que cumplen criterios de calidad.',
        },
        {
          id: 'p2',
          left: 'TikTok One / Creator Marketplace',
          right: 'Conecta creadores con marcas para campañas patrocinadas formales y entregables pactados.',
        },
        {
          id: 'p3',
          left: 'TikTok Shop y afiliados',
          right: 'Genera comisiones por ventas verificadas de productos vinculados desde videos o transmisiones LIVE.',
        },
        {
          id: 'p4',
          left: 'Monetización externa propia',
          right: 'Convierte la audiencia en clientes de servicios, cursos, productos digitales o listas propias fuera de la app.',
        },
      ],
      conceptExplanation:
        'Una carrera creativa estable combina programas nativos de la plataforma con activos propios externos para no depender de un único ingreso variable.',
      pedagogicalJustification:
        'Conocer los requisitos y naturaleza de cada vía permite diseñar una hoja de ruta realista por etapas según el tamaño actual de la cuenta.',
    },
    {
      id: 'nx-tk-101-m6-a2',
      kind: 'identify_error',
      title: 'Transparencia publicitaria y obligaciones fiscales (SAT) en México',
      objective:
        'Reconocer errores legales y administrativos frecuentes cuando un creador comienza a percibir ingresos.',
      difficulty: 'Intermedia',
      contextLabel: 'Decisión de un creador tras cerrar sus primeras campañas',
      statement:
        '«Como los pagos de marcas y afiliados entran desde internet, no necesito declarar ingresos ante el SAT en México ni activar la etiqueta de contenido comercial cuando una empresa me paga por recomendar su producto».',
      options: [
        {
          id: 'o1',
          text: 'Contiene dos errores graves: los ingresos digitales por creación de contenido y comisiones son gravables y requieren orden fiscal ante el SAT, y ocultar una colaboración pagada incumple normas de transparencia y protección al consumidor.',
        },
        {
          id: 'o2',
          text: 'El único error es no avisar a los seguidores; los ingresos generados por redes sociales nunca requieren registro fiscal.',
        },
        {
          id: 'o3',
          text: 'No hay error alguno siempre que el pago se reciba mediante transferencia bancaria.',
        },
        {
          id: 'o4',
          text: 'El error está en colaborar con marcas, pues TikTok prohíbe completamente cualquier patrocinio.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Profesionalizar la economía de creadores en México exige llevar registro de ingresos y gastos, asesorarse para cumplir ante el SAT y divulgar con honestidad toda colaboración comercial.',
      pedagogicalJustification:
        'La formalidad fiscal y la publicidad transparente protegen el patrimonio del creador y permiten trabajar con marcas serias que solicitan facturación.',
    },
  ],
};

export const NX_LR_101_ACTIVITIES: CourseLearningActivitiesMap = {
  '01_MODULO_1': [
    {
      id: 'nx-lr-101-m1-a1',
      kind: 'match_columns',
      title: 'Propiedades fundamentales de una buena redacción',
      objective:
        'Asociar las cuatro propiedades textuales clave (coherencia, cohesión, adecuación y precisión léxica) con su función exacta en un escrito.',
      difficulty: 'Inicial',
      instructions:
        'Empareja cada propiedad de la redacción con la definición que le corresponde.',
      leftHeader: 'Propiedad textual',
      rightHeader: 'Criterio de calidad',
      pairs: [
        {
          id: 'p1',
          left: 'Coherencia',
          right: 'Unidad temática y progresión lógica de ideas para que el texto tenga sentido global.',
        },
        {
          id: 'p2',
          left: 'Cohesión',
          right: 'Conexión gramatical y léxica entre oraciones y párrafos mediante conectores, pronombres y puntuación.',
        },
        {
          id: 'p3',
          left: 'Adecuación',
          right: 'Adaptación del registro, tono y vocabulario al propósito comunicativo y al lector específico.',
        },
        {
          id: 'p4',
          left: 'Precisión léxica',
          right: 'Elección de la palabra exacta en lugar de términos comodín imprecisos como «cosa» o «hacer».',
        },
      ],
      conceptExplanation:
        'Redactar bien no es adornar frases: es asegurar sentido global (coherencia), encadenamiento fluido (cohesión), registro pertinente (adecuación) y vocabulario exacto.',
      pedagogicalJustification:
        'Identificar cuál de estas cuatro propiedades falla en un borrador permite corregir cualquier texto con criterio objetivo.',
    },
    {
      id: 'nx-lr-101-m1-a2',
      kind: 'identify_error',
      title: 'Concordancia, puntuación y uso correcto de conectores',
      objective:
        'Detectar errores gramaticales y de puntuación que rompen la claridad de una oración.',
      difficulty: 'Intermedia',
      contextLabel: 'Oración extraída de un ensayo inicial',
      statement:
        '«La mayoría de los estudiantes de literatura, leyeron el cuento clásico sin embargo no identificó la idea principal del autor».',
      options: [
        {
          id: 'o1',
          text: 'Reúne tres fallas: coma indebida entre sujeto y verbo («literatura, leyeron»), falta de puntuación delimitadora en el conector «sin embargo» (; sin embargo,) y ruptura de concordancia verbal («leyeron» frente a «identificó»).',
        },
        {
          id: 'o2',
          text: 'El único error es escribir «cuento clásico» sin comillas.',
        },
        {
          id: 'o3',
          text: 'La oración está impecable porque la coma entre sujeto y verbo siempre aporta énfasis elegante.',
        },
        {
          id: 'o4',
          text: 'El error está en usar el conector adversativo «sin embargo» en textos en español.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Nunca debe colocarse una coma aislada entre el sujeto y el verbo; los conectores como «sin embargo» van delimitados por signos adecuados y la concordancia de número debe mantenerse estable.',
      pedagogicalJustification:
        'Ejercitar el ojo en gramática y puntuación previene ambigüedades y eleva inmediatamente la limpieza expresiva de cualquier escrito.',
    },
  ],

  '02_MODULO_2': [
    {
      id: 'nx-lr-101-m2-a1',
      kind: 'match_columns',
      title: 'Figuras retóricas y recursos expresivos en acción',
      objective:
        'Reconocer los principales recursos literarios a partir de ejemplos concretos de lenguaje poético y narrativo.',
      difficulty: 'Inicial',
      instructions:
        'Relaciona cada figura retórica con el ejemplo que la ilustra exactamente.',
      leftHeader: 'Figura retórica',
      rightHeader: 'Ejemplo literario',
      pairs: [
        {
          id: 'p1',
          left: 'Metáfora',
          right: '«El tiempo es un río silencioso que desgasta las orillas de la memoria».',
        },
        {
          id: 'p2',
          left: 'Símil (comparación)',
          right: '«Sus palabras caían tan pesadas como piedras sobre el patio vacío».',
        },
        {
          id: 'p3',
          left: 'Personificación (prosopopeya)',
          right: '«La vieja estación suspiraba cansada cada vez que partía el último tren».',
        },
        {
          id: 'p4',
          left: 'Anáfora',
          right: '«Volverán las tardes grises, volverán los cuadernos abiertos, volverá la lluvia».',
        },
      ],
      conceptExplanation:
        'Las figuras retóricas no son meros adornos: concentran significados, crean ritmo sonoro y despiertan imágenes sensoriales que el lenguaje literal no alcanza por sí solo.',
      pedagogicalJustification:
        'Identificar con precisión cómo opera cada recurso enriquece tanto el análisis crítico de obras ajenas como la propia escritura creativa.',
    },
    {
      id: 'nx-lr-101-m2-a2',
      kind: 'classify_concepts',
      title: 'Rasgos de las corrientes y movimientos literarios',
      objective:
        'Diferenciar características estéticas e históricas del Romanticismo, Realismo y las Vanguardias literarias.',
      difficulty: 'Intermedia',
      instructions:
        'Clasifica cada rasgo literario en la corriente histórica a la que corresponde principalmente.',
      categories: [
        { id: 'rom', label: 'Romanticismo' },
        { id: 'rea', label: 'Realismo' },
        { id: 'van', label: 'Vanguardias' },
      ],
      items: [
        {
          id: 'i1',
          text: 'Exaltación de la subjetividad, las pasiones intensas, la libertad creadora y la naturaleza indómita.',
          correctCategoryId: 'rom',
        },
        {
          id: 'i2',
          text: 'Observación minuciosa de la vida cotidiana, las clases sociales y la verosimilitud psicológica.',
          correctCategoryId: 'rea',
        },
        {
          id: 'i3',
          text: 'Ruptura deliberada de la métrica tradicional, experimentación tipográfica e imágenes disruptivas.',
          correctCategoryId: 'van',
        },
        {
          id: 'i4',
          text: 'Retrato crítico y documentado de costumbres urbanas contemporáneas con narrador atento al entorno social.',
          correctCategoryId: 'rea',
        },
      ],
      conceptExplanation:
        'Cada movimiento literario dialoga con su época histórica: el Romanticismo responde al racionalismo ilustrado, el Realismo mira con rigor la sociedad industrial y las Vanguardias cuestionan las formas heredadas.',
      pedagogicalJustification:
        'Situar una obra en su corriente histórica evita interpretaciones anacrónicas y profundiza el comentario y la reseña literaria.',
    },
  ],

  '03_MODULO_3': [
    {
      id: 'nx-lr-101-m3-a1',
      kind: 'classify_concepts',
      title: 'Rasgos distintivos de los géneros de escritura creativa y no ficción',
      objective:
        'Diferenciar con precisión la microficción, la crónica, el ensayo reflexivo y el artículo de opinión.',
      difficulty: 'Inicial',
      instructions:
        'Clasifica cada descripción en el género textual que le corresponde.',
      categories: [
        { id: 'mic', label: 'Microficción / cuento breve' },
        { id: 'cro', label: 'Crónica' },
        { id: 'ens', label: 'Ensayo / artículo de opinión' },
      ],
      items: [
        {
          id: 'i1',
          text: 'Relato de ficción extremadamente condensado que apoya gran parte de su efecto en la elipsis y el cierre revelador.',
          correctCategoryId: 'mic',
        },
        {
          id: 'i2',
          text: 'Narración de hechos reales observados o investigados, relatados con pulso literario y detalle escénico.',
          correctCategoryId: 'cro',
        },
        {
          id: 'i3',
          text: 'Texto reflexivo o argumentativo donde el autor sostiene una postura personal sustentada en razones y ejemplos.',
          correctCategoryId: 'ens',
        },
        {
          id: 'i4',
          text: 'Recorrido testigo por un mercado nocturno real reconstruyendo voces, oficios y atmósferas verificables.',
          correctCategoryId: 'cro',
        },
      ],
      conceptExplanation:
        'La escritura creativa trasciende la novela: abarca formas breves de ficción (microficción y cuento), narración literaria de lo real (crónica) y prosa reflexiva o argumentativa (ensayo y opinión).',
      pedagogicalJustification:
        'Conocer las reglas y posibilidades de cada formato permite elegir el género ideal para cada idea o proyecto editorial.',
    },
    {
      id: 'nx-lr-101-m3-a2',
      kind: 'application_case',
      title: 'Economía narrativa y sugerencia en la microficción',
      objective:
        'Aplicar el principio de condensación y sugerencia para fortalecer un borrador de microficción.',
      difficulty: 'Aplicación',
      scenario:
        'Escribiste una microficción de 95 palabras sobre un relojero que detiene todos los relojes de su casa el día que parte su hija. Sin embargo, al final agregaste un párrafo entero explicando: «Esto simboliza que él no quería aceptar el paso del tiempo porque estaba muy triste».',
      question: '¿Qué intervención mejora de forma decisiva el impacto literario de la microficción?',
      options: [
        {
          id: 'o1',
          text: 'Eliminar la explicación explícita del cierre y dejar que la imagen concreta de los relojes detenidos revele la emoción por sugerencia al lector.',
        },
        {
          id: 'o2',
          text: 'Duplicar el párrafo explicativo para asegurar que nadie se pierda la moraleja.',
        },
        {
          id: 'o3',
          text: 'Añadir la biografía completa de los padres y abuelos del relojero antes del final.',
        },
        {
          id: 'o4',
          text: 'Sustituir los relojes por tres adjetivos abstractos («tristeza inmensa, nostalgia profunda, dolor eterno»).',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'La fuerza de la microficción y la poesía reside en mostrar mediante imágenes precisas y confiar en la inteligencia interpretativa del lector (principio de elipsis y sugerencia).',
      pedagogicalJustification:
        'Suprimir explicaciones redundantes entrena el oído estilístico y marca la diferencia entre informar un sentimiento y hacerlo experimentar.',
    },
  ],

  '04_MODULO_4': [
    {
      id: 'nx-lr-101-m4-a1',
      kind: 'fill_blanks',
      title: 'Estructura del ensayo académico y rigor argumentativo',
      objective:
        'Dominar los componentes lógicos que distinguen un ensayo académico riguroso de una opinión improvisada.',
      difficulty: 'Inicial',
      instructions:
        'Completa los enunciados con el término académico exacto.',
      wordBank: [
        'tesis',
        'contraargumento',
        'síntesis',
        'fuentes confiables',
        'hipérbole',
      ],
      sentences: [
        {
          id: 'f1',
          before: 'La proposición central, clara y debatible que un ensayo académico defiende a lo largo de su desarrollo es la',
          after: '.',
          correctAnswer: 'tesis',
        },
        {
          id: 'f2',
          before: 'Anticipar y responder con respeto una objeción razonable a tu postura mediante un',
          after: 'fortalece la solidez crítica del ensayo.',
          correctAnswer: 'contraargumento',
        },
        {
          id: 'f3',
          before: 'A diferencia del resumen simple de un solo texto, la',
          after: 'integra y relaciona ideas de varias fuentes en una nueva exposición coherente.',
          correctAnswer: 'síntesis',
        },
      ],
      conceptExplanation:
        'Un ensayo académico articula una tesis defendible, argumentos respaldados en fuentes verificables, diálogo con contraargumentos y una conclusión que proyecta implicaciones.',
      pedagogicalJustification:
        'Estas herramientas son indispensables tanto en trabajos universitarios como en informes ejecutivos y comunicación profesional.',
    },
    {
      id: 'nx-lr-101-m4-a2',
      kind: 'identify_error',
      title: 'Claridad y adecuación en la redacción profesional y digital',
      objective:
        'Detectar vicios de estilo burocrático y ambigüedad en correos o documentos laborales.',
      difficulty: 'Intermedia',
      contextLabel: 'Correo profesional enviado a un equipo de trabajo',
      statement:
        '«Por medio de la presente me permito hacer de su amable conocimiento que, en virtud de diversas situaciones acontecidas recientemente, sería menester proceder a efectuar una revisión oportuna de las cosas pendientes a la brevedad posible».',
      options: [
        {
          id: 'o1',
          text: 'Adolece de verborrea burocrática y vaguedad operativa: abusa de fórmulas infladas («proceder a efectuar», «cosas pendientes») y omite qué documento revisar, quién es responsable y en qué fecha exacta.',
        },
        {
          id: 'o2',
          text: 'El error es ser demasiado breve; un correo profesional debería ocupar al menos dos páginas.',
        },
        {
          id: 'o3',
          text: 'No tiene ningún fallo porque mientras más rebuscadas sean las palabras, más profesional resulta el mensaje.',
        },
        {
          id: 'o4',
          text: 'El único problema es no haber utilizado lenguaje poético ni metáforas.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'La redacción profesional moderna privilegia claridad, concisión, verbos directos y datos accionables (qué, quién, cuándo), sin perder cortesía ni rigor.',
      pedagogicalJustification:
        'Sustituir rodeos vacíos por instrucciones precisas ahorra malentendidos, retrabajo y tiempo en cualquier entorno laboral o digital.',
    },
  ],

  '05_MODULO_5': [
    {
      id: 'nx-lr-101-m5-a1',
      kind: 'classify_concepts',
      title: 'Alianza crítica con la IA en escritura, análisis y documentación',
      objective:
        'Diferenciar usos académicos legítimos de la IA frente a prácticas que comprometen el aprendizaje y la honestidad intelectual.',
      difficulty: 'Inicial',
      instructions:
        'Clasifica cada acción según represente un «Uso ético y formativo» o un «Riesgo académico o de autoría».',
      categories: [
        { id: 'eti', label: 'Uso ético y formativo de apoyo' },
        { id: 'rie', label: 'Riesgo académico o falta de rigor' },
      ],
      items: [
        {
          id: 'i1',
          text: 'Solicitar retroalimentación sobre claridad sintáctica y posibles contraargumentos de un ensayo que tú redactaste.',
          correctCategoryId: 'eti',
        },
        {
          id: 'i2',
          text: 'Incluir en la bibliografía cinco libros sugeridos por un modelo sin comprobar si existen ni haberlos leído.',
          correctCategoryId: 'rie',
        },
        {
          id: 'i3',
          text: 'Usar la IA para comparar estructuras métricas o generar preguntas de lectura crítica sobre un poema clásico.',
          correctCategoryId: 'eti',
        },
        {
          id: 'i4',
          text: 'Entregar un artículo generado íntegramente por la herramienta como obra original propia sin reelaboración ni declaración.',
          correctCategoryId: 'rie',
        },
      ],
      conceptExplanation:
        'La IA aplicada a las humanidades potencia la lluvia de ideas, la edición asistida y el diálogo crítico, pero jamás sustituye la verificación documental ni la autoría responsable.',
      pedagogicalJustification:
        'Establecer fronteras éticas claras protege la credibilidad del escritor y asegura que la herramienta desarrolle —y no atrofie— el pensamiento propio.',
    },
    {
      id: 'nx-lr-101-m5-a2',
      kind: 'application_case',
      title: 'Ingeniería de prompts para edición asistida sin borrar tu voz',
      objective:
        'Formular instrucciones precisas para que una herramienta de IA revise un texto preservando su identidad estilística.',
      difficulty: 'Aplicación',
      scenario:
        'Terminaste una crónica cultural de 900 palabras sobre una librería de segunda mano en tu ciudad. Quieres revisar repeticiones de palabras, puntuación y transiciones entre párrafos, pero sin que la IA la convierta en un folleto corporativo frío.',
      question: '¿Qué prompt de edición asistida logra exactamente el acompañamiento que necesitas?',
      options: [
        {
          id: 'o1',
          text: '«Actúa como corrector de estilo literario. Revisa esta crónica respetando mi voz narrativa y mi vocabulario regional. No reescribas el texto completo: entrega una lista numerada con repeticiones, mejoras de puntuación y sugerencias de transición explicando cada cambio».',
        },
        {
          id: 'o2',
          text: '«Reescribe todo esto en tono corporativo formal y recórtalo a tres viñetas publicitarias».',
        },
        {
          id: 'o3',
          text: '«Arregla mi texto» sin explicar género, intención ni límites.',
        },
        {
          id: 'o4',
          text: '«Agrega datos históricos inventados sobre la librería para que suene más interesante».',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Al pedir diagnóstico justificado en lugar de sustitución total, el autor decide qué sugerencias aceptar, aprende patrones de estilo y protege intacta su voz personal.',
      pedagogicalJustification:
        'Esta técnica convierte cada corrección asistida en un ejercicio real de perfeccionamiento estilístico.',
    },
  ],

  '06_MODULO_6': [
    {
      id: 'nx-lr-101-m6-a1',
      kind: 'order_sequence',
      title: 'Del borrador personal al proyecto editorial publicado',
      objective:
        'Organizar en orden profesional las fases del proceso editorial desde la edición del texto hasta su difusión y portafolio.',
      difficulty: 'Inicial',
      instructions:
        'Ordena las fases del proceso editorial del 1 al 4.',
      steps: [
        {
          id: 's1',
          text: 'Edición de contenido y corrección de estilo: afinar estructura, coherencia, ritmo y precisión del manuscrito.',
        },
        {
          id: 's2',
          text: 'Corrección ortotipográfica y diseño/maquetación: revisar normas tipográficas, jerarquía visual y legibilidad.',
        },
        {
          id: 's3',
          text: 'Publicación en el formato adecuado (blog, boletín, revista digital, PDF o EPUB) con créditos, fecha y derechos claros.',
        },
        {
          id: 's4',
          text: 'Difusión ética del texto e incorporación curada en el portafolio profesional de escritura.',
        },
      ],
      conceptExplanation:
        'El proceso editorial transforma un borrador privado en una pieza pública cuidada en fondo, forma tipográfica, metadatos y proyección profesional.',
      pedagogicalJustification:
        'Respetar esta secuencia evita publicar textos atractivos en diseño pero con erratas, o acumular escritos terminados que nunca llegan a lectores.',
    },
    {
      id: 'nx-lr-101-m6-a2',
      kind: 'application_case',
      title: 'Curaduría de un portafolio profesional de escritura',
      objective:
        'Seleccionar y presentar piezas propias con criterio editorial para mostrar versatilidad y rigor a editores o clientes.',
      difficulty: 'Aplicación',
      scenario:
        'Deseas presentar tu portafolio de escritura para colaborar en una revista cultural y en proyectos de comunicación editorial. Tienes 40 textos acumulados: borradores incompletos, notas rápidas, dos ensayos bien revisados, una crónica cuidada, una reseña literaria y dos textos profesionales editados.',
      question: '¿Cómo conviene estructurar tu portafolio para generar mayor impacto profesional?',
      options: [
        {
          id: 'o1',
          text: 'Curar una selección breve de tus 5 o 6 mejores piezas terminadas y revisadas, organizadas por género con ficha contextual (propósito, medio o alcance), fecha y créditos claros.',
        },
        {
          id: 'o2',
          text: 'Subir los 40 archivos en bruto sin revisar para demostrar que escribes en gran volumen.',
        },
        {
          id: 'o3',
          text: 'Incluir textos escritos por otros autores famosos junto con los tuyos sin indicar la autoría real.',
        },
        {
          id: 'o4',
          text: 'Enviar únicamente una lista de títulos sin ningún fragmento legible ni contexto editorial.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'En un portafolio editorial la calidad curada supera siempre a la cantidad: pocas piezas pulidas, representativas y contextualizadas comunican dominio, criterio y profesionalismo.',
      pedagogicalJustification:
        'Aprender a editar, presentar y curar el propio trabajo completa la transición de estudiante de escritura a autor y comunicador publicable.',
    },
  ],
};
