import type { CourseLearningActivitiesMap } from './types';

export const NX_BI_103_ACTIVITIES: CourseLearningActivitiesMap = {
  '01_MODULO_1': [
    {
      id: 'nx-bi-103-m1-a1',
      kind: 'match_columns',
      title: 'La mezcla de marketing (4P) aplicada a negocios reales',
      objective:
        'Relacionar cada variable de las 4P con las decisiones comerciales concretas que controla.',
      difficulty: 'Inicial',
      instructions:
        'Empareja cada elemento de la mezcla de marketing con su decisión correspondiente.',
      leftHeader: 'Variable (4P)',
      rightHeader: 'Decisión estratégica',
      pairs: [
        {
          id: 'p1',
          left: 'Producto',
          right: 'Definir atributos, calidad, empaque y solución real que satisface una necesidad.',
        },
        {
          id: 'p2',
          left: 'Precio',
          right: 'Fijar tarifas, descuentos y formas de pago coherentes con el valor percibido y los costos.',
        },
        {
          id: 'p3',
          left: 'Plaza (distribución)',
          right: 'Elegir los canales físicos o digitales donde el cliente encuentra y adquiere la oferta.',
        },
        {
          id: 'p4',
          left: 'Promoción',
          right: 'Comunicar los beneficios de la oferta mediante contenidos, anuncios y relaciones públicas.',
        },
      ],
      conceptExplanation:
        'El marketing no equivale únicamente a hacer publicidad: exige coherencia entre lo que se ofrece (producto), cuánto cuesta (precio), dónde se consigue (plaza) y cómo se comunica (promoción).',
      pedagogicalJustification:
        'Identificar qué variable falla evita gastar en anuncios cuando el problema real radica en el producto, el precio o un canal de compra confuso.',
    },
    {
      id: 'nx-bi-103-m1-a2',
      kind: 'order_sequence',
      title: 'Etapas del recorrido del cliente digital (Buyer’s Journey)',
      objective:
        'Organizar secuencialmente las fases por las que atraviesa una persona antes y después de comprar en línea.',
      difficulty: 'Intermedia',
      instructions:
        'Ordena las fases del recorrido del cliente desde el primer contacto (1) hasta la consolidación de la relación (4).',
      steps: [
        {
          id: 's1',
          text: 'Descubrimiento (Conciencia): la persona reconoce un problema o necesidad y busca información inicial.',
        },
        {
          id: 's2',
          text: 'Consideración: investiga opciones disponibles, compara enfoques y evalúa alternativas.',
        },
        {
          id: 's3',
          text: 'Decisión (Conversión): selecciona una marca concreta y realiza la compra o registro.',
        },
        {
          id: 's4',
          text: 'Fidelización (Postventa): recibe soporte satisfactorio, vuelve a comprar y recomienda la experiencia.',
        },
      ],
      conceptExplanation:
        'Cada etapa del buyer’s journey requiere mensajes distintos: educar al inicio, comparar con transparencia en consideración y facilitar la acción en decisión.',
      pedagogicalJustification:
        'Intentar cerrar una venta agresiva en la fase de descubrimiento suele ahuyentar a clientes que aún necesitan comprender su problema.',
    },
  ],

  '02_MODULO_2': [
    {
      id: 'nx-bi-103-m2-a1',
      kind: 'classify_concepts',
      title: 'Segmentación demográfica frente a conducta y motivaciones del Buyer Persona',
      objective:
        'Distinguir datos demográficos básicos de los hallazgos conductuales y motivacionales que hacen útil a un buyer persona.',
      difficulty: 'Inicial',
      instructions:
        'Clasifica cada dato del perfil de audiencia según su naturaleza.',
      categories: [
        { id: 'demo', label: 'Dato demográfico o geográfico' },
        { id: 'cond', label: 'Necesidad, objeción o hábito digital' },
      ],
      items: [
        {
          id: 'i1',
          text: 'Mujer de 29 años que vive en Guadalajara y trabaja en modalidad híbrida.',
          correctCategoryId: 'demo',
        },
        {
          id: 'i2',
          text: 'Desconfía de comprar cursos en línea sin ver el temario completo ni políticas claras de pago.',
          correctCategoryId: 'cond',
        },
        {
          id: 'i3',
          text: 'Busca tutoriales cortos en YouTube y compara reseñas antes de inscribirse.',
          correctCategoryId: 'cond',
        },
        {
          id: 'i4',
          text: 'Ingreso mensual medio y licenciatura concluida.',
          correctCategoryId: 'demo',
        },
      ],
      conceptExplanation:
        'Un buyer persona sólido combina perfil demográfico con dolores reales, criterios de compra, objeciones y canales habituales de consulta.',
      pedagogicalJustification:
        'Quedarse solo en edad y ciudad produce mensajes genéricos; comprender objeciones y hábitos permite escribir propuestas de valor relevantes.',
    },
    {
      id: 'nx-bi-103-m2-a2',
      kind: 'identify_error',
      title: 'Evaluación crítica de una propuesta de valor',
      objective:
        'Detectar cuándo una frase promocional carece de diferenciación y beneficio verificable para el cliente.',
      difficulty: 'Intermedia',
      contextLabel: 'Borrador de biografía para una panadería artesanal',
      statement:
        '«Somos la mejor panadería con gran calidad, excelente servicio y pasión por lo que hacemos para todo tipo de público en general».',
      options: [
        {
          id: 'o1',
          text: 'El error es usar clichés genéricos sin especificar qué la diferencia, qué beneficio concreto entrega ni a qué segmento atiende.',
        },
        {
          id: 'o2',
          text: 'El error es mencionar la palabra panadería, pues conviene ocultar el giro del negocio para generar intriga.',
        },
        {
          id: 'o3',
          text: 'No hay ningún error porque prometer «calidad y servicio» diferencia automáticamente frente a la competencia.',
        },
        {
          id: 'o4',
          text: 'El único problema es no incluir cinco signos de exclamación al final del texto.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Una propuesta de valor clara responde en lenguaje concreto: qué ofreces, para quién, qué problema resuelve y por qué elegirte frente a otras opciones.',
      pedagogicalJustification:
        'Sustituir adjetivos vacíos por beneficios verificables (por ejemplo, «pan de masa madre horneado diario con entrega a domicilio antes de las 8:00 a. m.») eleva la conversión.',
    },
  ],

  '03_MODULO_3': [
    {
      id: 'nx-bi-103-m3-a1',
      kind: 'classify_concepts',
      title: 'Pilares de contenido en un calendario editorial equilibrado',
      objective:
        'Clasificar publicaciones de redes sociales según su función estratégica dentro del marketing de contenidos.',
      difficulty: 'Inicial',
      instructions:
        'Asigna cada idea de publicación al pilar editorial que le corresponde.',
      categories: [
        { id: 'edu', label: 'Educativo / utilidad' },
        { id: 'conf', label: 'Confianza / prueba social' },
        { id: 'conv', label: 'Conversión / oferta clara' },
      ],
      items: [
        {
          id: 'i1',
          text: 'Carrusel paso a paso explicando cómo limpiar lentes antirreflejantes sin rayarlos.',
          correctCategoryId: 'edu',
        },
        {
          id: 'i2',
          text: 'Testimonio real de una clienta mostrando cómo quedó su graduación y el trato recibido.',
          correctCategoryId: 'conf',
        },
        {
          id: 'i3',
          text: 'Publicación con horarios, ubicación y enlace directo para agendar examen de la vista.',
          correctCategoryId: 'conv',
        },
        {
          id: 'i4',
          text: 'Video detrás de cámaras mostrando el calibrado de precisión en el laboratorio óptico.',
          correctCategoryId: 'conf',
        },
      ],
      conceptExplanation:
        'Un calendario sostenible equilibra contenido que educa, construye confianza y presenta ofertas claras sin saturar a la comunidad con venta incesante.',
      pedagogicalJustification:
        'Equilibrar pilares evita el desgaste de la audiencia y convierte las redes sociales en un activo de relación a mediano plazo.',
    },
    {
      id: 'nx-bi-103-m3-a2',
      kind: 'application_case',
      title: 'Gestión ética de una crítica pública en redes sociales',
      objective:
        'Aplicar principios de comunicación ética y gestión de comunidad ante un reclamo legítimo.',
      difficulty: 'Aplicación',
      scenario:
        'Un cliente deja un comentario público en tu página de Instagram señalando que su pedido llegó con dos días de retraso y un frasco roto. El comentario es molesto pero respetuoso y ya tiene varios «me gusta».',
      question: '¿Cuál es la respuesta profesional más adecuada?',
      options: [
        {
          id: 'o1',
          text: 'Responder públicamente con empatía reconociendo el inconveniente, ofrecer solución inmediata por mensaje privado y dar seguimiento hasta confirmar la reposición.',
        },
        {
          id: 'o2',
          text: 'Borrar el comentario y bloquear al cliente para que otros seguidores no vean la queja.',
        },
        {
          id: 'o3',
          text: 'Culpar públicamente a la paquetería y señalar que la tienda no asume responsabilidad tras enviar el paquete.',
        },
        {
          id: 'o4',
          text: 'Ignorar el mensaje esperando que desaparezca con publicaciones posteriores.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'La gestión transparente de incidencias demuestra responsabilidad ante toda la comunidad; los usuarios confían más en marcas que resuelven errores que en cuentas que ocultan críticas.',
      pedagogicalJustification:
        'Una crisis pequeña bien atendida suele transformar a un cliente inconforme en promotor leal y refuerza la reputación digital.',
    },
  ],

  '04_MODULO_4': [
    {
      id: 'nx-bi-103-m4-a1',
      kind: 'fill_blanks',
      title: 'Visibilidad orgánica (SEO) y correo electrónico con permiso',
      objective:
        'Aplicar los fundamentos técnicos del posicionamiento en buscadores y las reglas legales del email marketing.',
      difficulty: 'Inicial',
      instructions:
        'Completa las oraciones con los conceptos correspondientes del banco de palabras.',
      wordBank: [
        'indexación',
        'intención de búsqueda',
        'permiso expreso',
        'SEO local',
        'subasta',
      ],
      sentences: [
        {
          id: 'f1',
          before: 'Después de rastrear una página web, el buscador la almacena y organiza para mostrarla en resultados mediante el proceso de',
          after: '.',
          correctAnswer: 'indexación',
        },
        {
          id: 'f2',
          before: 'Optimizar la ficha de negocio con dirección, horarios, reseñas y categoría fortalece el',
          after: 'de forma gratuita.',
          correctAnswer: 'SEO local',
        },
        {
          id: 'f3',
          before: 'Enviar boletines promocionales por correo electrónico requiere contar con el',
          after: 'del suscriptor y ofrecer un enlace claro para darse de baja.',
          correctAnswer: 'permiso expreso',
        },
      ],
      conceptExplanation:
        'El SEO combina accesibilidad técnica (rastreo e indexación) con contenido útil alineado a la intención del usuario; el email marketing legítimo exige consentimiento previo (opt-in) y baja sencilla.',
      pedagogicalJustification:
        'Cumplir buenas prácticas orgánicas y legales (como protección de datos en México) evita penalizaciones y construye bases de contactos rentables.',
    },
    {
      id: 'nx-bi-103-m4-a2',
      kind: 'identify_error',
      title: 'Mala práctica en campañas de correo electrónico',
      objective:
        'Reconocer los riesgos legales y de entregabilidad de comprar bases de correos sin autorización.',
      difficulty: 'Intermedia',
      contextLabel: 'Propuesta de campaña recibida por una pyme',
      statement:
        '«Compraremos una lista externa con 25 000 correos electrónicos de personas que nunca han interactuado con nuestra marca y enviaremos promociones diarias sin botón de cancelación para acelerar las ventas».',
      options: [
        {
          id: 'o1',
          text: 'Es ilegal y contraproducente: viola el principio de consentimiento expreso y privacidad, dispara reportes de spam y daña la reputación del dominio de correo.',
        },
        {
          id: 'o2',
          text: 'El único error es enviar correos a 25 000 personas; si la lista comprada fuera de 5 000 no habría ningún problema.',
        },
        {
          id: 'o3',
          text: 'La estrategia es válida siempre que el asunto esté escrito completamente en mayúsculas.',
        },
        {
          id: 'o4',
          text: 'El error está en usar correo electrónico, ya que el email marketing dejó de utilizarse en negocios digitales.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'El envío masivo sin consentimiento previo incumple normativas de protección de datos personales (como la LFPDPPP en México) y provoca bloqueos de los servidores receptores.',
      pedagogicalJustification:
        'Una lista pequeña de suscriptores voluntarios genera mejores tasas de apertura, clics y ventas que miles de destinatarios no autorizados.',
    },
  ],

  '05_MODULO_5': [
    {
      id: 'nx-bi-103-m5-a1',
      kind: 'classify_concepts',
      title: 'Tráfico orgánico, SEM en buscadores y publicidad en redes',
      objective:
        'Diferenciar cuándo conviene aprovechar intención activa en buscadores frente a descubrimiento segmentado en redes sociales.',
      difficulty: 'Inicial',
      instructions:
        'Clasifica cada escenario según corresponda a tráfico orgánico, SEM (anuncios de búsqueda) o publicidad pagada en redes sociales.',
      categories: [
        { id: 'org', label: 'Tráfico orgánico' },
        { id: 'sem', label: 'SEM (anuncios en buscadores)' },
        { id: 'soc', label: 'Publicidad pagada en redes' },
      ],
      items: [
        {
          id: 'i1',
          text: 'Un artículo guía posicionado naturalmente en Google sin pago por clic.',
          correctCategoryId: 'org',
        },
        {
          id: 'i2',
          text: 'Un anuncio de texto que aparece cuando alguien busca «cerrajero 24 horas cerca de mí».',
          correctCategoryId: 'sem',
        },
        {
          id: 'i3',
          text: 'Un video promocional mostrado por intereses a jóvenes que aún no buscaban comprar unos tenis nuevos.',
          correctCategoryId: 'soc',
        },
        {
          id: 'i4',
          text: 'Un anuncio patrocinado activado por palabras clave de compra específica en el buscador.',
          correctCategoryId: 'sem',
        },
      ],
      conceptExplanation:
        'El SEM captura demanda existente (personas que ya están buscando), las redes pagadas generan demanda mediante segmentación y el tráfico orgánico construye visibilidad acumulativa.',
      pedagogicalJustification:
        'Elegir el canal conforme al nivel de intención del usuario maximiza el rendimiento de un presupuesto piloto limitado.',
    },
    {
      id: 'nx-bi-103-m5-a2',
      kind: 'application_case',
      title: 'Diseño de un presupuesto piloto responsable',
      objective:
        'Aplicar criterios de prueba controlada y veracidad publicitaria antes de escalar gasto en pauta digital.',
      difficulty: 'Aplicación',
      scenario:
        'Una escuela de idiomas local cuenta con $3 000 MXN para su primera campaña pagada. Nunca antes ha anunciado en línea y duda entre dos mensajes y dos públicos diferentes.',
      question: '¿Cómo debe ejecutar su presupuesto piloto de forma disciplinada?',
      options: [
        {
          id: 'o1',
          text: 'Destinar una fracción inicial a probar las variantes con objetivo claro, promesas verificables y página de destino coherente, medir resultados y reasignar el resto hacia lo que funcione mejor.',
        },
        {
          id: 'o2',
          text: 'Gastar los $3 000 MXN en un solo día con el botón «Promocionar publicación» sin definir objetivo ni audiencia.',
        },
        {
          id: 'o3',
          text: 'Prometer «inglés perfecto garantizado en 7 días» para elevar los clics aunque el curso dure 6 meses.',
        },
        {
          id: 'o4',
          text: 'Dirigir los anuncios a todo el país aunque las clases sean únicamente presenciales en una sola colonia.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Las pruebas piloto controladas reducen el desperdicio publicitario y la veracidad protege contra sanciones y decepción del consumidor.',
      pedagogicalJustification:
        'Aprender a validar hipótesis con inversión acotada es clave para que pequeños negocios crezcan sin descapitalizarse.',
    },
  ],

  '06_MODULO_6': [
    {
      id: 'nx-bi-103-m6-a1',
      kind: 'match_columns',
      title: 'KPIs esenciales y trazabilidad de campañas',
      objective:
        'Relacionar las métricas fundamentales de marketing digital y los parámetros UTM con lo que miden exactamente.',
      difficulty: 'Inicial',
      instructions:
        'Empareja cada métrica o herramienta con su significado analítico.',
      leftHeader: 'Métrica / concepto',
      rightHeader: 'Qué mide exactamente',
      pairs: [
        {
          id: 'p1',
          left: 'Alcance',
          right: 'Número de cuentas o personas únicas que vieron una publicación o anuncio al menos una vez.',
        },
        {
          id: 'p2',
          left: 'CTR (Click-Through Rate)',
          right: 'Porcentaje de impresiones que generaron un clic efectivo hacia el destino.',
        },
        {
          id: 'p3',
          left: 'Tasa de conversión',
          right: 'Proporción de visitantes que completaron la acción valiosa esperada (compra, registro o cita).',
        },
        {
          id: 'p4',
          left: 'Parámetros UTM',
          right: 'Etiquetas añadidas a una URL para identificar en analítica qué canal y campaña originaron la visita.',
        },
      ],
      conceptExplanation:
        'Analizar todo el embudo (alcance → CTR → conversión) junto con enlaces UTM revela qué canal genera resultados reales y dónde se pierden prospectos.',
      pedagogicalJustification:
        'Evitar quedarse solo en métricas de vanidad (como vistas sin acción) permite tomar decisiones basadas en evidencia.',
    },
    {
      id: 'nx-bi-103-m6-a2',
      kind: 'order_sequence',
      title: 'Integración de un Plan Básico de Marketing Digital',
      objective:
        'Ordenar de principio a fin los componentes de un plan coherente antes de ejecutar acciones.',
      difficulty: 'Aplicación',
      instructions:
        'Ordena las fases del 1 al 4 para estructurar un Plan Básico de Marketing Digital.',
      steps: [
        {
          id: 's1',
          text: 'Definir diagnóstico, buyer persona, propuesta de valor y objetivos medibles (SMART).',
        },
        {
          id: 's2',
          text: 'Seleccionar canales prioritarios y diseñar la estrategia de contenidos, SEO y pauta.',
        },
        {
          id: 's3',
          text: 'Implementar el calendario de acciones con enlaces etiquetados (UTM) y seguimiento configurado.',
        },
        {
          id: 's4',
          text: 'Revisar KPIs periódicamente para optimizar mensajes, audiencias y asignación de recursos.',
        },
      ],
      conceptExplanation:
        'Un plan digital funciona como un ciclo continuo: estrategia clara primero, ejecución ordenada después y mejora basada en datos al cierre.',
      pedagogicalJustification:
        'Integrar todo lo aprendido en los seis módulos consolida una visión sistémica en lugar de tácticas aisladas.',
    },
  ],
};

export const NX_BI_102_ACTIVITIES: CourseLearningActivitiesMap = {
  '01_MODULO_1': [
    {
      id: 'nx-bi-102-m1-a1',
      kind: 'classify_concepts',
      title: 'Ocurrencia sin validar frente a señal real de demanda',
      objective:
        'Diferenciar suposiciones entusiastas de evidencias concretas que justifican desarrollar un emprendimiento digital.',
      difficulty: 'Inicial',
      instructions:
        'Clasifica cada frase como «Ocurrencia o sesgo de confirmación» o «Señal verificable de demanda».',
      categories: [
        { id: 'ocu', label: 'Ocurrencia / sesgo de confirmación' },
        { id: 'dem', label: 'Señal verificable de demanda' },
      ],
      items: [
        {
          id: 'i1',
          text: '«Mi familia dijo que mi idea de aplicación está muy bonita y que seguramente triunfará».',
          correctCategoryId: 'ocu',
        },
        {
          id: 'i2',
          text: '«Ocho de doce entrevistados ya pagan hoy por soluciones improvisadas para resolver este mismo problema semanalmente».',
          correctCategoryId: 'dem',
        },
        {
          id: 'i3',
          text: '«Quince personas dejaron su correo y reservaron un anticipo simbólico tras ver la propuesta piloto».',
          correctCategoryId: 'dem',
        },
        {
          id: 'i4',
          text: '«Si solo el 1 % de toda la población me compra, seré millonario en seis meses».',
          correctCategoryId: 'ocu',
        },
      ],
      conceptExplanation:
        'Los cumplidos de conocidos no validan un negocio; las señales reales de demanda observan conductas pasadas, tiempo/dinero invertido actualmente y compromiso concreto.',
      pedagogicalJustification:
        'Aprender a validar problemas reales antes de invertir dinero evita construir productos que nadie está dispuesto a pagar.',
    },
    {
      id: 'nx-bi-102-m1-a2',
      kind: 'identify_error',
      title: 'Preguntas sesgadas en entrevistas de descubrimiento',
      objective:
        'Identificar preguntas inductivas que distorsionan la investigación temprana del cliente.',
      difficulty: 'Intermedia',
      contextLabel: 'Guion de entrevista inicial',
      statement:
        '«¿Verdad que te encantaría pagar por una plataforma increíble que organice tus comidas saludables automáticamente cada semana?»',
      options: [
        {
          id: 'o1',
          text: 'La pregunta induce una respuesta cortés sobre el futuro hipotético en lugar de explorar hechos reales sobre cómo el entrevistado resuelve hoy sus comidas.',
        },
        {
          id: 'o2',
          text: 'El error es hablar sobre alimentación; las entrevistas de clientes solo funcionan para productos tecnológicos.',
        },
        {
          id: 'o3',
          text: 'El error es no mencionar desde la primera pregunta el logotipo y los colores de la marca.',
        },
        {
          id: 'o4',
          text: 'No hay ningún error porque preguntar si algo «encantaría» garantiza compras reales.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Las entrevistas de descubrimiento indagan hechos pasados («¿Cómo resolviste tus comidas la última semana? ¿Qué te frustró más?») en vez de pedir halagos sobre una idea futura.',
      pedagogicalJustification:
        'Formular preguntas neutrales obtiene verdad útil para corregir el rumbo cuando el costo de cambiar aún es cero.',
    },
  ],

  '02_MODULO_2': [
    {
      id: 'nx-bi-102-m2-a1',
      kind: 'match_columns',
      title: 'Bloques estratégicos del Business Model Canvas',
      objective:
        'Asociar bloques fundamentales del modelo de negocio con la pregunta clave que responden.',
      difficulty: 'Inicial',
      instructions:
        'Une cada bloque del Business Model Canvas con la pregunta estratégica que resuelve.',
      leftHeader: 'Bloque del Canvas',
      rightHeader: 'Pregunta clave que responde',
      pairs: [
        {
          id: 'p1',
          left: 'Propuesta de valor',
          right: '¿Qué problema concreto resolvemos o qué beneficio distintivo entregamos al cliente?',
        },
        {
          id: 'p2',
          left: 'Canales',
          right: '¿Por qué medios nos descubre el cliente, compra y recibe el producto o servicio?',
        },
        {
          id: 'p3',
          left: 'Fuentes de ingresos',
          right: '¿Por qué valor específico paga el cliente y mediante qué mecanismo (venta única, suscripción, comisión)?',
        },
        {
          id: 'p4',
          left: 'Estructura de costos',
          right: '¿Cuáles son los gastos indispensables para operar y sostener la propuesta de valor?',
        },
      ],
      conceptExplanation:
        'El Business Model Canvas conecta en una sola vista cómo crea valor un negocio (lado derecho orientado al cliente) y cómo lo produce y financia (lado izquierdo operativo).',
      pedagogicalJustification:
        'Visualizar los bloques interdependientes evita diseñar propuestas atractivas pero financieramente inviables.',
    },
    {
      id: 'nx-bi-102-m2-a2',
      kind: 'fill_blanks',
      title: 'Encaje en el Lienzo de Propuesta de Valor',
      objective:
        'Dominar la correspondencia entre el perfil del cliente y el mapa de valor de una oferta.',
      difficulty: 'Intermedia',
      instructions:
        'Completa las oraciones utilizando los conceptos del Lienzo de Propuesta de Valor.',
      wordBank: [
        'frustraciones',
        'aliviadores de frustraciones',
        'tareas del cliente',
        'creadores de alegrías',
        'amortización',
      ],
      sentences: [
        {
          id: 'f1',
          before: 'Las actividades cotidianas funcionales, sociales o emocionales que el usuario intenta resolver son las',
          after: '.',
          correctAnswer: 'tareas del cliente',
        },
        {
          id: 'f2',
          before: 'Los obstáculos, riesgos y costos ocultos que molestan al usuario al realizar esa tarea se llaman',
          after: '.',
          correctAnswer: 'frustraciones',
        },
        {
          id: 'f3',
          before: 'Las características concretas de tu producto diseñadas para eliminar esos obstáculos son los',
          after: '.',
          correctAnswer: 'aliviadores de frustraciones',
        },
      ],
      conceptExplanation:
        'El encaje problema-solución ocurre cuando los aliviadores de frustraciones y creadores de alegrías responden directamente a las prioridades reales del cliente.',
      pedagogicalJustification:
        'Alinear cada función del producto con una necesidad real evita construir adornos costosos que nadie valora.',
    },
  ],

  '03_MODULO_3': [
    {
      id: 'nx-bi-102-m3-a1',
      kind: 'classify_concepts',
      title: 'Costos fijos frente a costos variables en un negocio digital',
      objective:
        'Clasificar correctamente los gastos operativos para calcular margen de contribución y punto de equilibrio.',
      difficulty: 'Inicial',
      instructions:
        'Clasifica cada gasto como «Costo fijo» (se paga vendas o no) o «Costo variable» (crece con cada unidad vendida).',
      categories: [
        { id: 'fijo', label: 'Costo fijo mensual' },
        { id: 'var', label: 'Costo variable por venta' },
      ],
      items: [
        {
          id: 'i1',
          text: 'Renta mensual de un pequeño taller y suscripción fija de internet.',
          correctCategoryId: 'fijo',
        },
        {
          id: 'i2',
          text: 'Comisión del 3.5 % que cobra la pasarela de pago por cada transacción concretada.',
          correctCategoryId: 'var',
        },
        {
          id: 'i3',
          text: 'Caja de empaque y guía de paquetería necesarias para cada pedido enviado.',
          correctCategoryId: 'var',
        },
        {
          id: 'i4',
          text: 'Pago fijo mensual de dominio web y plataforma básica de tienda.',
          correctCategoryId: 'fijo',
        },
      ],
      conceptExplanation:
        'Separar costos fijos y variables (incluyendo el valor de tu propio tiempo) es la base matemática para fijar precios sostenibles y conocer cuántas ventas cubren la operación.',
      pedagogicalJustification:
        'Omitir comisiones, envíos o el propio salario produce precios aparentemente competitivos que generan pérdida con cada pedido.',
    },
    {
      id: 'nx-bi-102-m3-a2',
      kind: 'application_case',
      title: 'Cálculo del punto de equilibrio en un emprendimiento piloto',
      objective:
        'Aplicar la fórmula de margen de contribución y punto de equilibrio para evaluar viabilidad financiera básica.',
      difficulty: 'Aplicación',
      scenario:
        'Vendes un kit digital + guía impresa a $400 MXN por unidad. Cada kit tiene un costo variable total de $150 MXN (impresión, envío y comisión). Tus costos fijos mensuales (herramientas y operación) suman $5 000 MXN.',
      question: '¿Cuál es el margen de contribución unitario y cuántas unidades debes vender al mes para alcanzar el punto de equilibrio?',
      options: [
        {
          id: 'o1',
          text: 'Margen de contribución de $250 MXN por unidad; necesitas vender 20 unidades al mes para cubrir costos sin pérdida ni ganancia.',
        },
        {
          id: 'o2',
          text: 'Margen de $400 MXN por unidad; necesitas vender 12 unidades al mes.',
        },
        {
          id: 'o3',
          text: 'Margen de $150 MXN por unidad; necesitas vender 33 unidades al mes.',
        },
        {
          id: 'o4',
          text: 'El punto de equilibrio no puede calcularse porque el negocio incluye un componente digital.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Margen de contribución = Precio ($400) − Costo variable ($150) = $250. Punto de equilibrio = Costos fijos ($5 000) ÷ Margen ($250) = 20 unidades.',
      pedagogicalJustification:
        'Saber exactamente cuántas ventas se requieren cada mes convierte las metas comerciales en cifras realistas y verificables.',
    },
  ],

  '04_MODULO_4': [
    {
      id: 'nx-bi-102-m4-a1',
      kind: 'identify_error',
      title: 'Malentendidos frecuentes sobre el Producto Mínimo Viable (PMV)',
      objective:
        'Diferenciar un PMV funcional enfocado en aprender rápido frente a un producto inacabado o una sobreinversión prematura.',
      difficulty: 'Inicial',
      contextLabel: 'Decisión de un equipo emprendedor',
      statement:
        '«Antes de mostrar nuestra asesoría a un solo cliente, invertiremos ocho meses y todos nuestros ahorros en programar una app móvil con doce funciones avanzadas, porque un PMV solo significa entregar algo defectuoso y descuidado».',
      options: [
        {
          id: 'o1',
          text: 'Confunde el concepto: un PMV no es un producto defectuoso, sino la versión más simple, cuidada y funcional capaz de entregar el valor central y validar aprendizaje sin sobreinvertir.',
        },
        {
          id: 'o2',
          text: 'El error es usar ocho meses; cualquier negocio digital debe construirse durante al menos dos años antes de hablar con clientes.',
        },
        {
          id: 'o3',
          text: 'El error es cobrar por el servicio; un PMV siempre debe regalarse de forma indefinida.',
        },
        {
          id: 'o4',
          text: 'La afirmación es correcta porque un negocio serio nunca puede iniciar con canales sencillos gratuitos.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Un PMV combina «mínimo» (enfocado únicamente en la función esencial) con «viable» (usable, claro y digno de confianza para el primer cliente).',
      pedagogicalJustification:
        'Evitar tanto la sobreingeniería costosa como el descuido protege el capital semilla y construye reputación desde el primer pedido.',
    },
    {
      id: 'nx-bi-102-m4-a2',
      kind: 'match_columns',
      title: 'Ecosistema de canales digitales gratuitos para despegar',
      objective:
        'Asignar a cada herramienta gratuita su papel más efectivo en la atención y captación inicial.',
      difficulty: 'Intermedia',
      instructions:
        'Relaciona cada herramienta gratuita con su función principal durante la fase inicial.',
      leftHeader: 'Herramienta gratuita',
      rightHeader: 'Uso estratégico inicial',
      pairs: [
        {
          id: 'p1',
          left: 'WhatsApp Business',
          right: 'Catálogo ordenado, mensajes de bienvenida, etiquetas de pedidos y atención rápida directa.',
        },
        {
          id: 'p2',
          left: 'Perfil de Negocio en Google',
          right: 'Visibilidad local en búsquedas y mapas con horarios, teléfono y reseñas verificadas.',
        },
        {
          id: 'p3',
          left: 'Página de aterrizaje sencilla',
          right: 'Centralizar propuesta de valor, precios claros, preguntas frecuentes y formulario o botón de contacto.',
        },
        {
          id: 'p4',
          left: 'Red social principal del cliente',
          right: 'Publicar demostraciones reales, resolver dudas y atraer tráfico hacia el canal de cierre.',
        },
      ],
      conceptExplanation:
        'Antes de contratar software costoso, una combinación coherente de canales gratuitos permite operar con orden, rapidez y transparencia comercial.',
      pedagogicalJustification:
        'Dominar herramientas accesibles reduce la barrera de entrada y enfoca la energía del emprendedor en atender bien a sus primeros clientes.',
    },
  ],

  '05_MODULO_5': [
    {
      id: 'nx-bi-102-m5-a1',
      kind: 'order_sequence',
      title: 'Hoja de ruta de lanzamiento piloto en 30 días',
      objective:
        'Estructurar cronológicamente un lanzamiento realista orientado a obtener los primeros clientes y aprendizaje validado.',
      difficulty: 'Inicial',
      instructions:
        'Ordena las fases del lanzamiento en 30 días desde la preparación previa (1) hasta la decisión basada en evidencia (4).',
      steps: [
        {
          id: 's1',
          text: 'Preparación y pre-lanzamiento: afinar oferta PMV, precios claros, canales de cobro y mensajes clave.',
        },
        {
          id: 's2',
          text: 'Apertura piloto controlada: ofrecer el producto a un primer grupo acotado de interesados para atenderlos con excelencia.',
        },
        {
          id: 's3',
          text: 'Recolección de evidencia: registrar ventas reales, preguntas frecuentes, tiempos de entrega y retroalimentación directa.',
        },
        {
          id: 's4',
          text: 'Evaluación estratégica: decidir con datos si perseverar, iterar ajustes puntuales o pivotar el enfoque.',
        },
      ],
      conceptExplanation:
        'Un lanzamiento piloto acotado permite detectar cuellos de botella en la atención y el producto mientras el volumen todavía es manejable.',
      pedagogicalJustification:
        'Medir y decidir sobre evidencia real distingue el aprendizaje validado de los cambios impulsivos por intuición.',
    },
    {
      id: 'nx-bi-102-m5-a2',
      kind: 'application_case',
      title: 'Decisión basada en evidencia: ¿iterar o pivotar?',
      objective:
        'Distinguir cuándo conviene hacer ajustes incrementales (iterar) frente a cambiar una hipótesis central del modelo (pivotar).',
      difficulty: 'Aplicación',
      scenario:
        'Durante tu lanzamiento piloto de asesorías de diseño de currículum, 12 personas compraron y calificaron el resultado con 4.9/5, pero señalaron que el formulario de reserva era confuso y preferirían recibir también una revisión de perfil de LinkedIn.',
      question: '¿Qué decisión estratégica corresponde según la evidencia recopilada?',
      options: [
        {
          id: 'o1',
          text: 'Iterar: mantener el núcleo validado del servicio, simplificar el proceso de reserva y probar la revisión de LinkedIn como mejora o complemento.',
        },
        {
          id: 'o2',
          text: 'Pivotar por completo y abandonar el servicio para vender ropa deportiva.',
        },
        {
          id: 'o3',
          text: 'Ignorar las sugerencias porque ya hubo 12 ventas iniciales.',
        },
        {
          id: 'o4',
          text: 'Cerrar el proyecto definitivamente porque el formulario recibió críticas.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Se itera cuando la demanda y el valor central están confirmados y se optimiza la ejecución; se pivota cuando las hipótesis fundamentales (segmento, problema o modelo) no encuentran tracción.',
      pedagogicalJustification:
        'Interpretar adecuadamente las señales del piloto evita tirar a la basura modelos prometedores o insistir en ideas sin demanda.',
    },
  ],

  '06_MODULO_6': [
    {
      id: 'nx-bi-102-m6-a1',
      kind: 'fill_blanks',
      title: 'Retención, estandarización y escalamiento responsable',
      objective:
        'Consolidar los conceptos que permiten pasar de un piloto artesanal a una operación sostenible y ordenada.',
      difficulty: 'Inicial',
      instructions:
        'Completa las oraciones seleccionando el concepto operativo correcto.',
      wordBank: [
        'retención',
        'estandarización',
        'control administrativo',
        'diversificación progresiva',
        'especulación',
      ],
      sentences: [
        {
          id: 'f1',
          before: 'Lograr que un cliente satisfecho vuelva a comprar y recomiende tu negocio fortalece la',
          after: 'y reduce el costo de adquisición.',
          correctAnswer: 'retención',
        },
        {
          id: 'f2',
          before: 'Documentar listas de verificación y respuestas base para entregar siempre la misma calidad se conoce como',
          after: 'operativa.',
          correctAnswer: 'estandarización',
        },
        {
          id: 'f3',
          before: 'Llevar registro semanal de ingresos, egresos, impuestos y cuentas separadas del gasto personal forma parte del',
          after: '.',
          correctAnswer: 'control administrativo',
        },
      ],
      conceptExplanation:
        'Un negocio digital madura cuando retiene clientes, documenta sus procesos clave y mantiene finanzas ordenadas antes de multiplicar su volumen.',
      pedagogicalJustification:
        'Crecer en ventas sin orden operativo ni separación financiera suele acelerar crisis de liquidez y deterioro del servicio.',
    },
    {
      id: 'nx-bi-102-m6-a2',
      kind: 'application_case',
      title: 'Gestión de riesgos al escalar un emprendimiento digital',
      objective:
        'Seleccionar medidas preventivas ante riesgos operativos y de dependencia de un solo canal.',
      difficulty: 'Aplicación',
      scenario:
        'Tu tienda digital lleva seis meses creciendo de forma constante, pero el 98 % de tus ventas entra por una sola cuenta de red social, no guardas registro de clientes frecuentes y mezclas los ingresos del negocio con tu cuenta personal.',
      question: '¿Qué plan de acción reduce mejor los riesgos estructurales sin frenar el crecimiento?',
      options: [
        {
          id: 'o1',
          text: 'Separar cuentas financieras con registro semanal, construir una base propia de clientes con permiso (WhatsApp/correo) y documentar procesos clave para diversificar canales progresivamente.',
        },
        {
          id: 'o2',
          text: 'Abrir diez nuevas líneas de productos distintos al mismo tiempo sin ordenar la administración actual.',
        },
        {
          id: 'o3',
          text: 'Confiar en que la red social nunca cambiará su algoritmo ni suspenderá cuentas por error.',
        },
        {
          id: 'o4',
          text: 'Pedir un préstamo bancario grande para rentar un local costoso antes de controlar el flujo de efectivo.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'El escalamiento responsable protege la estabilidad financiera, reduce la dependencia de un único algoritmo externo y consolida procesos repetibles.',
      pedagogicalJustification:
        'Gestionar riesgos operativos de manera preventiva asegura la continuidad del negocio ante cambios imprevistos del entorno digital.',
    },
  ],
};
