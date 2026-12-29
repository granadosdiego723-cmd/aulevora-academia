import type { PracticalWorkshopConfig } from './types';

export const PRACTICAL_WORKSHOPS_PART_2: PracticalWorkshopConfig[] = [
  // =========================================================================
  // 5. AU-BI-103 — Marketing Digital para Principiantes
  // =========================================================================
  {
    id: 'workshop-AU-BI-103',
    courseCode: 'NX-BI-103',
    officialAuCode: 'AU-BI-103',
    courseTitle: 'Marketing Digital para Principiantes',
    curricularPlacement: 'Unidad práctica integradora (conserva los 6 módulos oficiales de AU-BI-103)',
    projectName: 'Crea una campaña de marketing digital completa',
    estimatedTime: '90 a 120 minutos',
    whatYouWillBuild:
      'Diseñarás de principio a fin una campaña de marketing digital ejecutable para un producto o servicio real: objetivo medible, perfil de público, mensaje central, 3 publicaciones diseñadas, calendario de 2 semanas, KPIs e interpretación de resultados de ejemplo.',
    practicalObjective:
      'Conectar estrategia (audiencia, necesidad y propuesta) con ejecución (contenidos, calendario) y análisis de métricas reales para tomar decisiones de mejora.',
    expectedOutcome:
      'Un plan completo de campaña listo para operar que incluya perfil de cliente, 3 piezas redactadas/bocetadas, calendario editorial de 14 días, tablero de indicadores y propuesta de optimización.',
    tools: [
      {
        name: 'Google Docs / Google Sheets o Notion gratuito',
        tier: 'Gratuita',
        purpose: 'Estructurar el plan de campaña, el calendario de contenidos y la tabla de métricas.',
      },
      {
        name: 'Canva Free o Figma Free',
        tier: 'Plan gratuito suficiente',
        purpose: 'Maquetar los bocetos visuales de tus 3 publicaciones clave.',
      },
      {
        name: 'Meta Business Suite / herramientas nativas de programación',
        tier: 'Gratuita',
        purpose: 'Consultar formatos reales y métricas orgánicas sin costo.',
      },
      {
        name: 'Pauta pagada (Meta Ads / Google Ads)',
        tier: 'Opcional de pago',
        purpose: 'Solo si en el futuro decides invertir presupuesto publicitario; este taller se completa 100 % sin gastar dinero.',
        freeAlternative: 'Estrategia orgánica + simulación de métricas con el caso de ejemplo incluido.',
      },
    ],
    prerequisites: [
      'Haber estudiado los Módulos 1 al 5 (embudo, audiencia, contenidos, canales y analítica).',
      'Elegir un producto, servicio local o proyecto digital concreto sobre el cual trabajar.',
    ],
    steps: [
      {
        id: 'bi3-s1',
        stepNumber: 1,
        title: 'Seleccionar un producto o servicio',
        whatToDo: 'Elige una sola oferta concreta con precio, beneficio principal y forma de compra clara.',
        howToDoIt: 'Resume en 3 líneas qué vendes, cuánto cuesta y cómo lo recibe el cliente (evita promocionar “toda una tienda” sin foco).',
        verifyBeforeContinuing: 'Comprueba que la oferta cabe en una frase clara comprensible para alguien que no te conoce.',
        workspacePlaceholder: 'Describe el producto o servicio elegido, precio y forma de entrega...',
      },
      {
        id: 'bi3-s2',
        stepNumber: 2,
        title: 'Definir el objetivo de campaña',
        whatToDo: 'Redacta un objetivo SMART para un periodo de 14 días.',
        howToDoIt: 'Incluye acción medible, meta numérica y plazo (ej. “Generar 25 consultas calificadas por WhatsApp en 14 días sobre el paquete de asesoría”).',
        verifyBeforeContinuing: 'Descarta objetivos vacíos como “hacerme viral” o “tener más likes” sin relación con ventas o registros.',
        workspacePlaceholder: 'Redacta tu objetivo SMART de 14 días...',
      },
      {
        id: 'bi3-s3',
        stepNumber: 3,
        title: 'Crear el perfil del público objetivo',
        whatToDo: 'Construye una ficha realista del cliente ideal basada en comportamientos y dudas reales.',
        howToDoIt: 'Define: quién es, situación actual, qué busca resolver, qué objeción le frena a comprar y qué canales consulta cada día.',
        verifyBeforeContinuing: 'Evita escribir “público general de 18 a 65 años”; acota a un segmento específico.',
        workspacePlaceholder: 'Completa el perfil de tu público (situación, objetivo, objeciones, canales)...',
      },
      {
        id: 'bi3-s4',
        stepNumber: 4,
        title: 'Identificar una necesidad',
        whatToDo: 'Detecta el dolor o deseo más urgente que dispara la búsqueda de tu solución.',
        howToDoIt: 'Formula la necesidad en las palabras exactas que usaría el cliente (“Pierdo horas cotizando a mano y se me escapan clientes”).',
        verifyBeforeContinuing: 'Confirma que tu producto resuelve directamente esa necesidad y no otra tangencial.',
        workspacePlaceholder: 'Escribe la necesidad urgente en voz del cliente...',
      },
      {
        id: 'bi3-s5',
        stepNumber: 5,
        title: 'Construir el mensaje principal',
        whatToDo: 'Redacta la promesa central de campaña y 3 argumentos de respaldo (prueba, claridad y llamado a la acción).',
        howToDoIt: 'Usa la fórmula: [Beneficio concreto] para [público] sin [fricción principal] + [CTA único].',
        verifyBeforeContinuing: 'Asegúrate de no hacer promesas exageradas ni garantías irreales.',
        workspacePlaceholder: 'Redacta tu mensaje principal, 3 argumentos de respaldo y CTA único...',
      },
      {
        id: 'bi3-s6',
        stepNumber: 6,
        title: 'Elegir canales de comunicación',
        whatToDo: 'Selecciona máximo 2 canales principales (1 de descubrimiento + 1 de conversión) donde realmente esté tu público.',
        howToDoIt: 'Ejemplo: Instagram Reels/Carruseles para alcance y descubrimiento + WhatsApp Business para resolver dudas y cerrar venta.',
        verifyBeforeContinuing: 'Justifica por qué descartaste otros canales para no dispersar tu tiempo.',
        workspacePlaceholder: 'Canales seleccionados (descubrimiento y conversión) y justificación...',
      },
      {
        id: 'bi3-s7',
        stepNumber: 7,
        title: 'Diseñar publicaciones',
        whatToDo: 'Redacta el guion/copy y estructura visual de 3 publicaciones complementarias: 1 educativa (atracción), 1 demostración/caso (consideración) y 1 oferta directa (conversión).',
        howToDoIt: 'Cada publicación debe tener: gancho inicial, cuerpo breve, prueba o ejemplo y un CTA explícito.',
        verifyBeforeContinuing: 'Verifica que las 3 piezas cubren las 3 etapas del embudo (atraer, convencer, convertir).',
        visualExample: {
          label: 'Ejemplo de secuencia de 3 publicaciones',
          content: 'Pieza 1 (Educativa): Carrusel “3 errores al elegir café de especialidad en casa”.\nPieza 2 (Prueba): Video 30s preparando una extracción + testimonio real de cliente.\nPieza 3 (Conversión): Post claro con paquete de inicio ($250 MXN), qué incluye y enlace directo a WhatsApp.',
        },
        workspacePlaceholder: 'Escribe el gancho, texto principal y CTA de tus 3 publicaciones...',
      },
      {
        id: 'bi3-s8',
        stepNumber: 8,
        title: 'Crear un calendario de contenidos',
        whatToDo: 'Programa 6 a 8 publicaciones a lo largo de 14 días alternando formatos y objetivos.',
        howToDoIt: 'Crea una tabla con: Fecha | Canal | Formato | Etapa del embudo | Tema | CTA.',
        verifyBeforeContinuing: 'Comprueba que no publicas “compra ya” cinco días seguidos sin aportar valor previo.',
        workspacePlaceholder: 'Anota tu calendario de 14 días (Semana 1 y Semana 2)...',
      },
      {
        id: 'bi3-s9',
        stepNumber: 9,
        title: 'Definir indicadores',
        whatToDo: 'Asigna 1 métrica primaria y 2 secundarias alineadas con tu objetivo del Paso 2.',
        howToDoIt: 'Atracción → Alcance/Retención; Consideración → Guardados/CTR de enlace; Conversión → Mensajes calificados y ventas cerradas.',
        verifyBeforeContinuing: 'Asegúrate de saber exactamente dónde consultarás cada número (sin inventar datos).',
        workspacePlaceholder: 'Define tu indicador primario, 2 secundarios y meta de referencia...',
      },
      {
        id: 'bi3-s10',
        stepNumber: 10,
        title: 'Interpretar resultados de ejemplo',
        whatToDo: 'Analiza el escenario de resultados incluido abajo (4,200 impresiones, 1.1 % CTR, 46 clics, 6 conversaciones, 1 venta) y diagnostica el cuello de botella.',
        howToDoIt: 'Calcula tasas entre etapas: Clics/Impresiones = 1.1 %, Conversaciones/Clics = 13 %, Ventas/Conversaciones = 16.6 %. Identifica dónde se pierde más gente.',
        verifyBeforeContinuing: 'Distingue claramente si el cuello de botella está en el anuncio (CTR bajo) o en la página/respuesta (baja conversión de clics a chats).',
        workspacePlaceholder: 'Escribe tu diagnóstico numérico del caso de ejemplo y el cuello de botella principal...',
      },
      {
        id: 'bi3-s11',
        stepNumber: 11,
        title: 'Preparar una propuesta de mejora',
        whatToDo: 'Propón 2 experimentos concretos (hipótesis + cambio + métrica a observar) para mejorar los resultados en la siguiente quincena.',
        howToDoIt: 'Ejemplo: “Si cambiamos el primer gancho visual del carrusel enfocándolo en el dolor principal, esperamos subir el CTR de 1.1 % a 2.2 %”.',
        verifyBeforeContinuing: 'Cambia una sola variable clave por experimento para poder saber qué produjo la mejora.',
        workspacePlaceholder: 'Redacta tus 2 experimentos de optimización con hipótesis y métrica objetivo...',
      },
    ],
    featuredArtifacts: [
      {
        title: 'Campaña de ejemplo + Ejercicio de interpretación de resultados',
        subtitle: 'Caso modelo: Taller local de Pastelería Saludable ($250 MXN)',
        blocks: [
          {
            heading: 'Datos de la quincena 1 (para diagnosticar en Paso 10)',
            badge: 'Caso práctico',
            tone: 'info',
            body: '• Publicaciones: 6 piezas en Instagram + enlace a WhatsApp.\n• Impresiones totales: 4,200 | Clics al enlace: 46 (CTR 1.1 %).\n• Conversaciones iniciadas en WhatsApp: 6 (13 % de los clics).\n• Ventas cerradas: 1 (16.6 % de las conversaciones).',
          },
          {
            heading: 'Lectura diagnóstica correcta',
            badge: 'Análisis',
            tone: 'success',
            body: 'El cierre por chat (1 de 6 ≈ 16.6 %) es saludable, pero el 87 % de quienes hicieron clic no iniciaron mensaje y el CTR inicial (1.1 %) es bajo. Prioridad #1: mejorar el gancho visual + aclarar el precio antes del clic para atraer clics más calificados y reducir fricción en el mensaje prellenado de WhatsApp.',
          },
        ],
      },
    ],
    downloadableTemplateName: 'AU-BI-103_Plan_Campana_Digital.md',
    downloadableTemplateMarkdown: `# Plan de Campaña de Marketing Digital — AU-BI-103\n\n## 1. Oferta y objetivo SMART (14 días)\n- Producto/servicio:\n- Objetivo medible:\n\n## 2. Público objetivo y necesidad urgente\n- Perfil:\n- Dolor/necesidad:\n- Objeción principal:\n\n## 3. Mensaje central y canales\n- Promesa central:\n- Canales (máx. 2):\n\n## 4. Tres publicaciones base\n1. Educativa (Atracción):\n2. Demostración/Caso (Consideración):\n3. Oferta directa (Conversión):\n\n## 5. Calendario de 14 días\n| Día | Canal | Formato | Etapa | Tema | CTA |\n| :--- | :--- | :--- | :--- | :--- | :--- |\n| Día 1 | | | Atracción | | |\n| Día 4 | | | Consideración | | |\n| Día 7 | | | Conversión | | |\n\n## 6. Indicadores y propuesta de mejora\n- KPI primario:\n- Diagnóstico del cuello de botella:\n- 2 hipótesis de optimización:\n`,
    applicationGuide:
      'Publica al menos las 3 piezas principales de tu calendario en un proyecto real o cuenta propia, mide tus propios números tras 7 días y sustituye los datos de ejemplo por tus métricas reales.',
    commonErrors: [
      {
        mistake: 'Medir el éxito únicamente por “Me gusta” sin registrar clics, mensajes o ventas.',
        solution: 'Conecta cada publicación con una métrica de negocio (CTR, leads calificados o compras).',
      },
      {
        mistake: 'Publicar solo anuncios de venta directa sin contenido útil ni pruebas.',
        solution: 'Equilibra el calendario: 50 % educativo/útil, 30 % demostración y prueba, 20 % oferta directa.',
      },
      {
        mistake: 'Cambiar todo a la vez cuando algo no funciona.',
        solution: 'Formula una hipótesis y ajusta primero el cuello de botella con mayor caída del embudo.',
      },
    ],
    checklist: [
      'Definí oferta, objetivo SMART de 14 días y perfil específico de cliente.',
      'Redacté 3 publicaciones alineadas a atracción, consideración y conversión.',
      'Elaboré un calendario de contenidos ejecutable y seleccioné KPIs reales.',
      'Interpreté correctamente los datos de ejemplo y propuse 2 mejoras con hipótesis.',
    ],
    deliverableSummary:
      'Plan de campaña digital de 14 días con perfil de audiencia, 3 publicaciones diseñadas, calendario editorial, tablero de KPIs y diagnóstico de optimización.',
    evaluationCriteria: [
      {
        criterion: 'Coherencia entre oferta, público y objetivo SMART',
        weight: '25 %',
        evidenceRequired: 'Segmentación específica y meta medible en 14 días.',
      },
      {
        criterion: 'Calidad de las 3 publicaciones y calendario editorial',
        weight: '30 %',
        evidenceRequired: 'Balance entre valor, prueba y conversión con CTA claro.',
      },
      {
        criterion: 'Selección de KPIs e interpretación de resultados',
        weight: '25 %',
        evidenceRequired: 'Cálculo correcto de tasas e identificación del cuello de botella.',
      },
      {
        criterion: 'Propuesta de mejora basada en hipótesis',
        weight: '20 %',
        evidenceRequired: 'Dos experimentos concretos, medibles y realistas.',
      },
    ],
    reflectionPrompts: [
      '¿Qué cambió en tus textos al enfocarte en la necesidad exacta del cliente en lugar de solo listar características?',
      '¿Por qué una campaña con muchas vistas puede generar pocas ventas si falla el paso intermedio?',
    ],
  },

  // =========================================================================
  // 6. AU-BI-102 — Emprendimiento Digital desde Cero
  // =========================================================================
  {
    id: 'workshop-AU-BI-102',
    courseCode: 'NX-BI-102',
    officialAuCode: 'AU-BI-102',
    courseTitle: 'Emprendimiento Digital desde Cero',
    curricularPlacement: 'Unidad práctica integradora (conserva los 5 módulos oficiales de AU-BI-102)',
    projectName: 'Construye y valida una idea de negocio digital',
    estimatedTime: '90 a 120 minutos de estructuración + prueba real de 5 días',
    whatYouWillBuild:
      'Estructurarás una idea de negocio digital desde el problema hasta su viabilidad financiera básica (Canvas de 9 bloques, tabla de costos fijos/variables, cálculo de precio con margen y experimento real de validación de interés sin invertir grandes capitales).',
    practicalObjective:
      'Validar si existe demanda real y viabilidad económica antes de construir un producto costoso o invertir dinero a ciegas.',
    expectedOutcome:
      'Un expediente inicial de negocio digital que integra Lean/Business Model Canvas, estructura de costos, precio justificado, diseño de prueba de interés y presentación ejecutiva de 1 página.',
    tools: [
      {
        name: 'Google Sheets / LibreOffice Calc',
        tier: 'Gratuita',
        purpose: 'Calcular costos fijos, costos variables, punto de equilibrio y margen por unidad.',
      },
      {
        name: 'Google Forms / Tally Free / WhatsApp',
        tier: 'Gratuita',
        purpose: 'Ejecutar una prueba inicial de interés o lista de espera con clientes reales.',
      },
      {
        name: 'Canva Free o Google Slides',
        tier: 'Gratuita',
        purpose: 'Preparar la presentación ejecutiva final (pitch de 1 página / 5 láminas).',
      },
      {
        name: 'Dominio propio y tienda de pago (Shopify / Webflow)',
        tier: 'Opcional de pago',
        purpose: 'Solo cuando ya exista demanda validada; NO se requiere durante esta etapa de validación.',
        freeAlternative: 'Landing simple en Carrd Free / Google Sites + validación directa con 10 prospectos.',
      },
    ],
    prerequisites: [
      'Haber cursado los Módulos 1 al 4 (detección de problemas, propuesta de valor, modelo de negocio y finanzas básicas).',
      'Tener una idea de servicio, infoproducto o comercio digital que quieras poner a prueba con realismo.',
    ],
    steps: [
      {
        id: 'bi2-s1',
        stepNumber: 1,
        title: 'Identificar un problema',
        whatToDo: 'Describe un problema frecuente, doloroso y verificable que alguien ya intenta resolver hoy.',
        howToDoIt: 'Responde: quién sufre el problema, cuándo ocurre y cuánto tiempo o dinero le cuesta no resolverlo.',
        verifyBeforeContinuing: 'Comprueba que describes un problema real y no todavía tu solución disfrazada de problema.',
        workspacePlaceholder: 'Describe el problema concreto, quién lo vive y qué costo actual le genera...',
      },
      {
        id: 'bi2-s2',
        stepNumber: 2,
        title: 'Proponer una solución',
        whatToDo: 'Define una primera versión mínima (MVP) realizable en menos de 2 semanas sin endeudarte.',
        howToDoIt: 'Especifica qué incluye exactamente el MVP y qué características dejarás fuera por ahora.',
        verifyBeforeContinuing: 'Si tu primera versión requiere meses de programación o gran capital, redúcela a un servicio o prototipo manual.',
        workspacePlaceholder: 'Define tu solución mínima viable (MVP) y qué queda fuera en esta etapa...',
      },
      {
        id: 'bi2-s3',
        stepNumber: 3,
        title: 'Definir el cliente potencial',
        whatToDo: 'Identifica a tus primeros 10 clientes adoptantes tempranos (early adopters) con capacidad y motivo de pago.',
        howToDoIt: 'Anota dónde encontrarlos hoy mismo (grupos, comunidades, negocios locales, contactos directos).',
        verifyBeforeContinuing: '¿Podrías escribir o conversar con al menos 5 personas de este perfil esta semana?',
        workspacePlaceholder: 'Describe tu segmento inicial y dónde contactar a tus primeros 10 prospectos...',
      },
      {
        id: 'bi2-s4',
        stepNumber: 4,
        title: 'Investigar alternativas existentes',
        whatToDo: 'Analiza 3 alternativas reales que tu cliente usa hoy (competidores directos o soluciones caseras como Excel/WhatsApp).',
        howToDoIt: 'Registra de cada alternativa: precio, ventaja principal y falla o incomodidad más común.',
        verifyBeforeContinuing: 'Recuerda: “no tengo competencia” casi siempre significa que no se investigó suficiente o no hay mercado.',
        workspacePlaceholder: 'Lista 3 alternativas actuales, sus precios y sus puntos débiles...',
      },
      {
        id: 'bi2-s5',
        stepNumber: 5,
        title: 'Formular la propuesta de valor',
        whatToDo: 'Redacta tu diferenciador claro frente a las alternativas del Paso 4.',
        howToDoIt: 'Completa: “Ayudamos a [cliente] a lograr [resultado medible] mediante [solución], a diferencia de [alternativa], porque [diferenciador real]”.',
        verifyBeforeContinuing: 'Asegúrate de que tu diferenciador no sea simplemente “soy más barato”.',
        workspacePlaceholder: 'Redacta tu propuesta de valor diferenciada...',
      },
      {
        id: 'bi2-s6',
        stepNumber: 6,
        title: 'Identificar recursos y actividades',
        whatToDo: 'Enumera los 3 recursos indispensables y las 3 actividades semanales críticas para entregar valor.',
        howToDoIt: 'Separa lo que puedes hacer tú mismo hoy de lo que necesitaría un aliado o herramienta gratuita.',
        verifyBeforeContinuing: 'Verifica que las actividades críticas quepan en tus horas reales disponibles.',
        workspacePlaceholder: 'Lista 3 recursos clave y 3 actividades semanales indispensables...',
      },
      {
        id: 'bi2-s7',
        stepNumber: 7,
        title: 'Calcular costos básicos',
        whatToDo: 'Separa tus costos fijos mensuales (internet, software si aplica) de tus costos variables por cada venta (comisión de pago 3.5–4 %, envío, materiales, tiempo propio).',
        howToDoIt: 'Usa el ejemplo de tabla de costos inferior y calcula tu costo real unitario sin olvidar comisiones de pasarela e impuestos.',
        verifyBeforeContinuing: 'Comprueba que incluiste comisiones de cobro y un valor estimado por tu tiempo de entrega.',
        workspacePlaceholder: 'Detalla tus costos fijos mensuales y tus costos variables por venta (en MXN)...',
      },
      {
        id: 'bi2-s8',
        stepNumber: 8,
        title: 'Proponer un precio',
        whatToDo: 'Establece un precio en MXN que cubra costos variables, aporte margen sano y sea coherente con el valor percibido.',
        howToDoIt: 'Calcula: Margen unitario = Precio − Costo variable. Punto de equilibrio = Costos fijos ÷ Margen unitario.',
        verifyBeforeContinuing: '¿Cuántas ventas mensuales necesitas para cubrir tus costos fijos? Verifica que esa cifra sea realista.',
        workspacePlaceholder: 'Precio propuesto (MXN), margen unitario y punto de equilibrio mensual...',
      },
      {
        id: 'bi2-s9',
        stepNumber: 9,
        title: 'Construir un modelo de negocio',
        whatToDo: 'Integra los pasos 1 al 8 en una sola vista de Canvas de 9 bloques coherente.',
        howToDoIt: 'Completa: Segmento, Propuesta de valor, Canales, Relación, Ingresos, Recursos, Actividades, Aliados y Estructura de costos.',
        verifyBeforeContinuing: 'Verifica que cada bloque conecta lógicamente (ej. los canales coinciden con donde está el segmento).',
        workspacePlaceholder: 'Resume aquí los 9 bloques de tu Business Model Canvas...',
      },
      {
        id: 'bi2-s10',
        stepNumber: 10,
        title: 'Diseñar una prueba inicial de interés',
        whatToDo: 'Crea un experimento rápido (máximo 5 días y costo $0) para medir compromiso real, no solo cumplidos de amigos.',
        howToDoIt: 'Elige una señal fuerte: registro en lista de espera con correo, solicitud de cotización formal, pre-reserva o 5 entrevistas con preguntas sobre comportamiento pasado.',
        verifyBeforeContinuing: 'Define antes de lanzar el criterio de éxito (ej. “al menos 4 de 15 prospectos piden enlace de pre-reserva”).',
        workspacePlaceholder: 'Describe tu experimento de validación, muestra objetivo y criterio numérico de éxito...',
      },
      {
        id: 'bi2-s11',
        stepNumber: 11,
        title: 'Analizar los resultados',
        whatToDo: 'Registra evidencias reales de tu prueba (o criterios de decisión si aún está programada): cuántas personas mostraron interés real y qué objeciones aparecieron.',
        howToDoIt: 'Decide con honestidad entre 3 rutas: Continuar (superó meta), Ajustar oferta/precio (interés parcial) o Pivotar (nulo interés).',
        verifyBeforeContinuing: 'No maquilles respuestas corteses (“qué bonita idea”) como intención real de compra.',
        workspacePlaceholder: 'Anota resultados reales observados (o tu matriz de decisión Continuar/Ajustar/Pivotar)...',
      },
      {
        id: 'bi2-s12',
        stepNumber: 12,
        title: 'Presentar la idea',
        whatToDo: 'Redacta un pitch claro de 90 segundos (5 bloques: Problema, Solución, Cliente, Números básicos y Próximo paso de validación).',
        howToDoIt: 'Léelo en voz alta y elimina tecnicismos innecesarios para que cualquier persona entienda cómo genera valor y dinero.',
        verifyBeforeContinuing: 'Comprueba que incluye precio, costo estimado y evidencia (o plan) de validación.',
        workspacePlaceholder: 'Escribe tu presentación ejecutiva de 90 segundos...',
      },
    ],
    featuredArtifacts: [
      {
        title: 'Plantilla Canvas + Ejemplo de Costos y Ejercicio de Precio',
        subtitle: 'Caso modelo: Servicio digital de plantillas personalizadas de presupuestos para freelancers',
        blocks: [
          {
            heading: 'Ejemplo de estructura de costos (MXN)',
            badge: 'Costos',
            tone: 'info',
            body: '• Costos fijos mensuales: $400 MXN (herramientas/conectividad proporcional).\n• Costo variable por venta: $18 MXN comisión de pasarela (~4 % + fijo) + $82 MXN costo de tiempo de personalización = $100 MXN.',
          },
          {
            heading: 'Ejercicio de precio y punto de equilibrio',
            badge: 'Números',
            tone: 'success',
            body: '• Precio propuesto: $350 MXN.\n• Margen de contribución unitario: $350 − $100 = $250 MXN (71 %).\n• Punto de equilibrio mensual: $400 ÷ $250 = 1.6 → a partir de 2 ventas al mes cubre costos fijos y genera utilidad real.',
          },
        ],
      },
    ],
    downloadableTemplateName: 'AU-BI-102_Canvas_y_Validacion.md',
    downloadableTemplateMarkdown: `# Modelo de Negocio y Plan de Validación — AU-BI-102\n\n## 1. Business Model Canvas (9 bloques)\n1. Segmentos de clientes:\n2. Propuesta de valor:\n3. Canales:\n4. Relación con clientes:\n5. Fuentes de ingresos:\n6. Recursos clave:\n7. Actividades clave:\n8. Socios clave:\n9. Estructura de costos:\n\n## 2. Tabla de costos y precio (MXN)\n- Costos fijos mensuales: $ MXN\n- Costo variable por unidad (incluye comisión de pago): $ MXN\n- Precio propuesto: $ MXN\n- Margen unitario: $ MXN\n- Punto de equilibrio (ventas/mes):\n\n## 3. Prueba inicial de interés (Validación)\n- Hipótesis:\n- Acción de compromiso real a medir:\n- Meta de validación:\n- Decisión (Continuar / Ajustar / Pivotar):\n\n## 4. Pitch ejecutivo (90 segundos)\n[Redacta aquí tu presentación]\n`,
    applicationGuide:
      'Ejecuta tu prueba de interés con al menos 10 personas fuera de tu círculo familiar antes de gastar en logos, registros complejos o inventarios.',
    commonErrors: [
      {
        mistake: 'Preguntar a familiares “¿comprarías esto?” y tomar un “sí, está increíble” como validación real.',
        solution: 'Mide comportamientos reales: registros, citas agendadas o pagos/pre-reservas con desconocidos del segmento.',
      },
      {
        mistake: 'Fijar precio mirando solo al competidor más barato sin calcular costos ni comisiones.',
        solution: 'Calcula siempre costo variable + comisiones + margen y confirma tu punto de equilibrio.',
      },
      {
        mistake: 'Invertir meses creando una plataforma perfecta antes de hablar con el primer cliente.',
        solution: 'Lanza un MVP simple y mejora con retroalimentación de usuarios reales.',
      },
    ],
    checklist: [
      'Definí problema verificable, MVP acotado, segmento inicial y 3 alternativas reales.',
      'Calculé costos fijos, costos variables, margen unitario y punto de equilibrio en MXN.',
      'Completé los 9 bloques del Canvas con coherencia interna.',
      'Diseñé una prueba de interés medible y redacté mi pitch de 90 segundos.',
    ],
    deliverableSummary:
      'Modelo de negocio digital (Canvas de 9 bloques), cálculo financiero de costos/precio, propuesta de validación con criterio de éxito y pitch ejecutivo.',
    evaluationCriteria: [
      {
        criterion: 'Solidez del problema, segmento y análisis de alternativas',
        weight: '25 %',
        evidenceRequired: 'Problema específico con alternativas reales y diferenciador claro.',
      },
      {
        criterion: 'Coherencia del Canvas y viabilidad financiera básica',
        weight: '30 %',
        evidenceRequired: 'Costos fijos/variables realistas, margen positivo y punto de equilibrio calculado.',
      },
      {
        criterion: 'Diseño riguroso de la prueba de validación',
        weight: '25 %',
        evidenceRequired: 'Experimento de bajo costo con señal de compromiso verificable y criterio de decisión.',
      },
      {
        criterion: 'Claridad del pitch ejecutivo',
        weight: '20 %',
        evidenceRequired: 'Presentación concisa, comprensible y honesta sobre el estado actual del proyecto.',
      },
    ],
    reflectionPrompts: [
      '¿Qué suposición sobre tu idea descubriste que era más riesgosa al hacer los números y el análisis de alternativas?',
      '¿Qué evidencia concreta necesitarías para invertir más tiempo o dinero en este proyecto?',
    ],
  },

  // =========================================================================
  // 7. AU-WR-101 — Escritura de Novelas de Ficción con Inteligencia Artificial
  // =========================================================================
  {
    id: 'workshop-AU-WR-101',
    courseCode: 'NX-WR-101',
    officialAuCode: 'AU-WR-101',
    courseTitle: 'Escritura de Novelas de Ficción con Inteligencia Artificial',
    curricularPlacement: 'Unidad práctica integradora (conserva los 5 módulos oficiales de AU-WR-101)',
    projectName: 'Escribe y desarrolla una escena completa de una novela',
    estimatedTime: '90 a 120 minutos',
    whatYouWillBuild:
      'Planificarás, escribirás con tu propia voz autoral y revisarás con apoyo editorial de IA una escena narrativa completa (600 a 1,000 palabras) con objetivo dramático, conflicto, subtexto y coherencia de continuidad.',
    practicalObjective:
      'Dominar el método autoral híbrido: tú decides la premisa, el personaje, el conflicto y la prosa original, mientras la IA actúa únicamente como lector crítico de continuidad, ritmo y claridad.',
    expectedOutcome:
      'Una escena narrativa completa revisada (600–1,000 palabras) acompañada de su ficha de personaje, escaleta de escena y bitácora de revisión editorial.',
    tools: [
      {
        name: 'Google Docs, LibreOffice Writer o cuaderno digital',
        tier: 'Gratuita',
        purpose: 'Redactar el borrador original y comparar versiones con control de cambios.',
      },
      {
        name: 'Asistente LLM gratuito (Gemini, ChatGPT Free o Claude Free)',
        tier: 'Plan gratuito suficiente',
        purpose: 'Usar la IA exclusivamente como editor crítico (detectar huecos de continuidad, clichés o ritmo plano).',
      },
      {
        name: 'Scrivener / Sudowrite / planes LLM Pro',
        tier: 'Opcional de pago',
        purpose: 'Organizadores literarios avanzados; NO son necesarios para completar este taller.',
        freeAlternative: 'Carpetas organizadas en Google Docs o Obsidian gratuito.',
      },
    ],
    prerequisites: [
      'Haber revisado los Módulos 1 al 4 (estructura narrativa, personajes, diseño de escenas y ética autoral con IA).',
      'Compromiso editorial: el primer borrador lo escribes tú para preservar voz propia y autoría genuina.',
    ],
    steps: [
      {
        id: 'wr-s1',
        stepNumber: 1,
        title: 'Elegir género y premisa',
        whatToDo: 'Define el género narrativo y la premisa en una oración que contenga protagonista, detonante y riesgo.',
        howToDoIt: 'Ejemplo: “En una ciudad costera donde las cartas viejas predicen tormentas, una archivista descubre una carta dirigida a ella con fecha de mañana”.',
        verifyBeforeContinuing: 'Comprueba que tu premisa despierta una pregunta dramática inmediata.',
        workspacePlaceholder: 'Escribe tu género narrativo y premisa de 1 oración...',
      },
      {
        id: 'wr-s2',
        stepNumber: 2,
        title: 'Definir protagonista',
        whatToDo: 'Completa una ficha concisa con nombre, rasgo dominante, herida o miedo interno y manía observable.',
        howToDoIt: 'Evita descripciones genéricas; incluye un detalle físico o hábito que aparezca en acción durante la escena.',
        verifyBeforeContinuing: '¿Se distingue tu protagonista de un arquetipo plano?',
        workspacePlaceholder: 'Completa la ficha breve de tu protagonista (nombre, herida, rasgo, hábito)...',
      },
      {
        id: 'wr-s3',
        stepNumber: 3,
        title: 'Establecer qué desea el personaje',
        whatToDo: 'Define el objetivo concreto e inmediato del protagonista DENTRO de esta única escena.',
        howToDoIt: 'Ejemplo: “Recuperar la llave del archivo antes de que el director cierre la oficina a las 8:00 p. m.”.',
        verifyBeforeContinuing: 'Asegúrate de que el deseo sea específico y comprobable al final de la escena (lo logra, falla o paga un precio).',
        workspacePlaceholder: '¿Qué quiere conseguir tu protagonista exactamente en esta escena?...',
      },
      {
        id: 'wr-s4',
        stepNumber: 4,
        title: 'Identificar un conflicto',
        whatToDo: 'Introduce un obstáculo humano, físico o moral que impida lograr el deseo con facilidad.',
        howToDoIt: 'Define quién o qué se opone y qué pierde el protagonista si fracasa hoy.',
        verifyBeforeContinuing: 'Sin fricción no hay escena: confirma que hay resistencia activa desde el segundo párrafo.',
        workspacePlaceholder: 'Describe el obstáculo principal y qué está en juego si falla...',
      },
      {
        id: 'wr-s5',
        stepNumber: 5,
        title: 'Definir el escenario',
        whatToDo: 'Elige un espacio físico concreto y anota 3 detalles sensoriales (sonido, luz/temperatura y olor o textura).',
        howToDoIt: 'Usa el escenario para amplificar la tensión (ej. un reloj de pared sonando, pasillo estrecho, lluvia contra el vidrio).',
        verifyBeforeContinuing: 'Evita que los personajes hablen en un “cuarto blanco vacío”.',
        workspacePlaceholder: 'Escenario concreto + 3 detalles sensoriales que usarás...',
      },
      {
        id: 'wr-s6',
        stepNumber: 6,
        title: 'Determinar el punto de vista narrativo',
        whatToDo: 'Fija un único punto de vista (1.ª persona o 3.ª persona limitada al protagonista) y un tiempo verbal consistente (pasado o presente).',
        howToDoIt: 'Regla de control: solo narrarás percepciones y pensamientos que ESE personaje pueda saber en ese momento.',
        verifyBeforeContinuing: 'Anota tu regla de POV para comprobar que no saltes de mente en mitad de la escena.',
        workspacePlaceholder: 'Punto de vista (1.ª o 3.ª limitada) y tiempo verbal elegidos...',
      },
      {
        id: 'wr-s7',
        stepNumber: 7,
        title: 'Crear una secuencia de acontecimientos',
        whatToDo: 'Traza 5 golpes narrativos (beats): 1) Inicio en acción, 2) Intento, 3) Obstáculo/giro, 4) Decisión difícil, 5) Nuevo estado al cierre.',
        howToDoIt: 'Asegúrate de que la escena termine con una situación distinta a la del inicio (giro de valor: seguridad → peligro, duda → revelación).',
        verifyBeforeContinuing: 'Comprueba que cada golpe es consecuencia del anterior (“por lo tanto / pero”), no una lista de “y luego”.',
        workspacePlaceholder: 'Escribe los 5 beats de tu escena (Inicio → Giro → Cierre)...',
      },
      {
        id: 'wr-s8',
        stepNumber: 8,
        title: 'Redactar un primer borrador',
        whatToDo: 'Escribe tú mismo el primer borrador completo (600 a 1,000 palabras) siguiendo tus 5 beats sin detenerte a pulir cada coma.',
        howToDoIt: 'Prioriza acciones visibles (“mostrando”) sobre explicaciones abstractas (“estaba muy nervioso”).',
        verifyBeforeContinuing: 'Confirma que el borrador tiene principio, desarrollo con fricción y cierre con consecuencia.',
        workspacePlaceholder: 'Pega aquí tu primer borrador (o un resumen/fragmento clave con conteo de palabras)...',
      },
      {
        id: 'wr-s9',
        stepNumber: 9,
        title: 'Utilizar IA como apoyo de revisión',
        whatToDo: 'Pide a tu asistente de IA un diagnóstico editorial crítico SIN pedirle que reescriba tu escena entera por ti.',
        howToDoIt: 'Usa un prompt auditor: “No reescribas mi texto. Señala en lista numerada: a) saltos de POV o tiempo verbal, b) frases repetitivas o clichés, c) momentos donde la tensión cae”.',
        verifyBeforeContinuing: 'Conserva tu borrador original separado y decide tú qué sugerencias aceptar o rechazar.',
        workspacePlaceholder: 'Registra el diagnóstico editorial que devolvió la IA y qué observaciones aceptas...',
      },
      {
        id: 'wr-s10',
        stepNumber: 10,
        title: 'Detectar inconsistencias',
        whatToDo: 'Revisa coherencia física, temporal y psicológica: posición de objetos, hora del día, qué sabe cada personaje y continuidad con tu ficha.',
        howToDoIt: 'Verifica que ningún personaje responda a algo que no oyó ni cambie de ubicación sin desplazamiento.',
        verifyBeforeContinuing: 'Anota al menos 2 correcciones reales de continuidad o ritmo.',
        workspacePlaceholder: 'Lista las inconsistencias o caídas de ritmo detectadas y cómo las corregirás...',
      },
      {
        id: 'wr-s11',
        stepNumber: 11,
        title: 'Mejorar diálogos y descripciones',
        whatToDo: 'Pule manualmente los diálogos (subtexto, ritmo hablado, acotaciones sobrias) y sustituye adjetivos genéricos por verbos precisos.',
        howToDoIt: 'Lee los diálogos en voz alta: recorta explicaciones artificiales (“Como sabes, hermano, hace tres años…”).',
        verifyBeforeContinuing: 'Comprueba que cada personaje suena distinto y que las descripciones pasan por los sentidos del POV.',
        workspacePlaceholder: 'Anota un ejemplo de línea/diálogo antes y después de tu pulido manual...',
      },
      {
        id: 'wr-s12',
        stepNumber: 12,
        title: 'Preparar la versión final',
        whatToDo: 'Integra todas tus correcciones en la versión final limpia y agrega una breve nota de continuidad para el siguiente capítulo.',
        howToDoIt: 'Revisa ortografía, puntuación de rayas de diálogo (—) y confirma que la voz sigue siendo genuinamente tuya.',
        verifyBeforeContinuing: 'Descarga tu ficha + escena final y verifica que cumple las 600–1,000 palabras con cierre que invita a leer la siguiente escena.',
        workspacePlaceholder: 'Anota conteo final de palabras, cambios clave aplicados y gancho para la siguiente escena...',
      },
    ],
    featuredArtifacts: [
      {
        title: 'Plantilla de Personaje + Ejemplo de Revisión Editorial',
        subtitle: 'Cómo mejorar una escena conservando autoría humana',
        blocks: [
          {
            heading: 'Borrador inicial (explicativo y plano)',
            badge: 'Antes',
            tone: 'error',
            body: '“Elena estaba muy asustada porque sabía que Martín le mentía sobre el sobre perdido. —Hola Martín, sé que tienes el sobre que desapareció ayer del archivo —dijo ella muy enojada.”',
          },
          {
            heading: 'Revisión editorial con subtexto y acción',
            badge: 'Después',
            tone: 'success',
            body: '“Elena apoyó las palmas contra el mostrador frío para disimular el temblor de los dedos. Martín dobló la esquina de un folio sin levantar la vista.\n—El archivo cerró temprano ayer —dijo ella, despacio—. Qué curioso que la cerradura no estuviera forzada.\nLa pluma de Martín se detuvo un segundo sobre el papel.”',
          },
          {
            heading: 'Papel correcto de la IA en esta revisión',
            badge: 'Criterio autoral',
            tone: 'info',
            body: 'La IA solo señaló: “En el párrafo 1 cuentas la emoción (‘muy asustada’, ‘muy enojada’) en lugar de mostrarla, y el diálogo expone información obvia”. La reescritura literaria la ejecutó el autor.',
          },
        ],
      },
    ],
    downloadableTemplateName: 'AU-WR-101_Kit_Escena_Novela.md',
    downloadableTemplateMarkdown: `# Kit de Desarrollo de Escena — AU-WR-101\n\n## 1. Premisa y Ficha de Personaje\n- Género:\n- Premisa:\n- Protagonista (nombre, rasgo, herida, hábito):\n- Deseo en esta escena:\n- Conflicto / obstáculo:\n- Escenario + 3 detalles sensoriales:\n- POV y tiempo verbal:\n\n## 2. Escaleta (5 beats)\n1. Inicio en acción:\n2. Intento:\n3. Obstáculo / giro:\n4. Decisión:\n5. Nuevo estado al cierre:\n\n## 3. Borrador y Bitácora de Revisión\n- Palabras borrador v1:\n- Hallazgos de auditoría con IA (sin delegar escritura):\n- Inconsistencias corregidas:\n- Palabras versión final:\n\n## 4. Escena final\n[Escribe aquí tu escena revisada]\n`,
    applicationGuide:
      'Lee tu versión final en voz alta de principio a fin. Toda frase en la que te quedes sin aire o tropieces merece simplificarse.',
    commonErrors: [
      {
        mistake: 'Pedir a la IA “escríbeme el capítulo 1 completo” y pegarlo sin intervención autoral.',
        solution: 'Produce texto genérico y lleno de clichés; redacta tú el borrador y usa la IA solo como editor crítico de continuidad.',
      },
      {
        mistake: 'Cambiar accidentalmente de punto de vista o saltar de pasado a presente sin intención.',
        solution: 'Audita los verbos principales y las percepciones mentales contra la regla de POV del Paso 6.',
      },
      {
        mistake: 'Terminar la escena sin que nada cambie respecto al inicio.',
        solution: 'Asegúrate de que el protagonista salga con una pérdida, descubrimiento o decisión irreversible.',
      },
    ],
    checklist: [
      'Completé ficha de personaje, deseo de escena, conflicto, escenario sensorial y regla de POV.',
      'Escribí mi primer borrador original siguiendo una secuencia de 5 beats.',
      'Usé la IA como lector crítico para detectar inconsistencias sin ceder mi voz autoral.',
      'Pulí diálogos, descripciones y puntuación de diálogo en la versión final.',
    ],
    deliverableSummary:
      'Escena narrativa completa y revisada (600–1,000 palabras) acompañada de ficha de personaje, escaleta de 5 beats y bitácora de revisión editorial.',
    evaluationCriteria: [
      {
        criterion: 'Arquitectura dramática (deseo, conflicto, giro y cierre)',
        weight: '30 %',
        evidenceRequired: 'Escena con progresión clara donde el estado final cambia respecto al inicial.',
      },
      {
        criterion: 'Coherencia de personaje, escenario sensorial y POV',
        weight: '25 %',
        evidenceRequired: 'Punto de vista consistente y detalles sensoriales integrados en la acción.',
      },
      {
        criterion: 'Uso ético y crítico de la IA en revisión',
        weight: '25 %',
        evidenceRequired: 'Bitácora de diagnóstico y correcciones aplicadas manteniendo voz propia.',
      },
      {
        criterion: 'Calidad de diálogos, ritmo y corrección ortotipográfica',
        weight: '20 %',
        evidenceRequired: 'Diálogos naturales con subtexto y lectura fluida en voz alta.',
      },
    ],
    reflectionPrompts: [
      '¿Qué observación crítica de revisión mejoró más la tensión o claridad de tu escena?',
      '¿En qué momento decidiste rechazar una sugerencia de la IA para proteger tu propio estilo?',
    ],
  },

  // =========================================================================
  // 8. AU-AV-101 — Creación de Videos con Inteligencia Artificial
  // =========================================================================
  {
    id: 'workshop-AU-AV-101',
    courseCode: 'NX-AV-101',
    officialAuCode: 'AU-AV-101',
    courseTitle: 'Creación de Videos con Inteligencia Artificial',
    curricularPlacement: 'Unidad práctica integradora (conserva los 5 módulos oficiales de AU-AV-101)',
    projectName: 'Produce una secuencia audiovisual utilizando IA',
    estimatedTime: '2 a 3 horas',
    whatYouWillBuild:
      'Diseñarás, generarás y montarás una secuencia audiovisual breve asistida por IA (20 a 45 segundos, 4 a 6 planos coherentes) aplicando ficha fija de continuidad visual, imágenes de referencia, prompts cinematográficos por escena, montaje y audio integrado.',
    practicalObjective:
      'Lograr coherencia visual y narrativa entre planos generados por IA evitando saltos bruscos de vestuario, rostro, iluminación o estilo.',
    expectedOutcome:
      'Una secuencia audiovisual breve montada en MP4 (20–45 s) junto con su ficha de continuidad visual, prompts por plano, storyboard y matriz de evaluación de continuidad.',
    tools: [
      {
        name: 'Generador de imágenes de referencia gratuito (Bing Image Creator, Leonardo AI Free o Google ImageFX)',
        tier: 'Plan gratuito suficiente',
        purpose: 'Crear fotogramas clave (keyframes) consistentes antes de animar.',
      },
      {
        name: 'Generador de video IA con créditos gratuitos (Runway Gen-3/Gen-4 Free tier, Pika, Luma Dream Machine o Kling Free)',
        tier: 'Plan gratuito suficiente',
        purpose: 'Generar clips cortos de 3 a 5 segundos desde tus imágenes de referencia (image-to-video).',
        freeAlternative: 'Animación de keyframes con movimientos suaves de cámara (Ken Burns / paralaje) en DaVinci Resolve o CapCut Free si se agotan créditos.',
      },
      {
        name: 'Editor de video gratuito (DaVinci Resolve Free, CapCut Free o Shotcut) + YouTube Audio Library',
        tier: 'Gratuita',
        purpose: 'Montar los clips, nivelar música/voz/efectos de sonido y exportar.',
      },
      {
        name: 'Suscripciones de pago en generadores de video IA (Runway Standard, Kling Pro, ElevenLabs Paid)',
        tier: 'Opcional de pago',
        purpose: 'Mayor resolución sin marca de agua o más créditos mensuales; NO es obligatorio comprar planes para este taller.',
        freeAlternative: 'Usar créditos gratuitos iniciales + keyframes animados y voz grabada con tu propio micrófono.',
      },
    ],
    prerequisites: [
      'Haber revisado los Módulos 1 al 4 (narrativa visual IA, consistencia de personajes, prompting audiovisual y ética de derechos).',
      'No generar semejanzas no autorizadas de personas reales ni marcas registradas.',
    ],
    steps: [
      {
        id: 'av-s1',
        stepNumber: 1,
        title: 'Definir la idea audiovisual',
        whatToDo: 'Elige una micro-historia visual de 20 a 45 segundos que pueda contarse claramente en 4 a 6 planos cortos.',
        howToDoIt: 'Prefiere conceptos visuales contenidos (1 personaje, 1 entorno principal, 1 acción transformadora) en lugar de escenas multitudinarias.',
        verifyBeforeContinuing: 'Comprueba que tu idea NO depende de labios sincronizados complejos si trabajas con planes gratuitos.',
        workspacePlaceholder: 'Describe tu micro-historia audiovisual en 2 a 3 líneas...',
      },
      {
        id: 'av-s2',
        stepNumber: 2,
        title: 'Crear una breve estructura narrativa',
        whatToDo: 'Divide la secuencia en 3 actos comprimidos: Situación inicial (Planos 1–2), Punto de cambio (Planos 3–4) y Resolución visual (Planos 5–6).',
        howToDoIt: 'Asigna 4 a 6 segundos aproximados por plano para mantener un ritmo cinematográfico sólido.',
        verifyBeforeContinuing: 'Verifica que un espectador entendería el relato incluso viendo solo los 5 fotogramas clave.',
        workspacePlaceholder: 'Estructura en 3 actos (Inicio, Cambio, Resolución) con duración por plano...',
      },
      {
        id: 'av-s3',
        stepNumber: 3,
        title: 'Diseñar personajes y escenarios',
        whatToDo: 'Define con precisión visual 1 personaje (edad aproximada, peinado, vestuario único) y 1 escenario con hora del día e iluminación fija.',
        howToDoIt: 'Elige rasgos muy distintivos pero simples (ej. “chaqueta impermeable amarillo ocre, mochila gris, lentes redondos”) que faciliten la consistencia entre generaciones.',
        verifyBeforeContinuing: 'Evita vestuarios con estampados complejos o textos pequeños que los modelos distorsionan.',
        workspacePlaceholder: 'Describe rasgos fijos del personaje y del escenario principal...',
      },
      {
        id: 'av-s4',
        stepNumber: 4,
        title: 'Elaborar una ficha de continuidad visual',
        whatToDo: 'Crea un bloque de texto inmutable (“Ancla Visual”) que repetirás casi idéntico en todos tus prompts.',
        howToDoIt: 'Incluye 5 anclas fijas: Sujeto + Vestuario + Entorno + Paleta de color + Estilo/Iluminación (ej. cine realista 35 mm, atardecer frío azul/ámbar).',
        verifyBeforeContinuing: 'Asegúrate de que esta ficha NO cambia entre planos salvo que el guion justifique un cambio de lugar.',
        visualExample: {
          label: 'Ejemplo de Ficha de Continuidad (Ancla Visual)',
          content: 'PERSONAJE: Mujer joven de 28 años, cabello corto negro ondulado, abrigo largo azul marino con cuello alto gris.\nENTORNO: Estación ferroviaria minimalista al amanecer, neblina ligera, pisos húmedos.\nESTILO Y LUZ: Cinematografía realista 35 mm, iluminación suave azul pizarra con acentos cálidos de farolas ámbar, grano fino, sin texto.',
        },
        workspacePlaceholder: 'Pega aquí tu Ficha de Continuidad Visual inmutable...',
      },
      {
        id: 'av-s5',
        stepNumber: 5,
        title: 'Redactar prompts por escena',
        whatToDo: 'Construye 4 a 6 prompts específicos combinando: [Ancla Visual] + [Tipo de plano] + [Acción concreta] + [Movimiento de cámara].',
        howToDoIt: 'Describe UNA sola acción física sencilla por clip (ej. “gira la cabeza hacia el tren que llega”); pedir 3 acciones en 4 segundos rompe la física del clip.',
        verifyBeforeContinuing: 'Revisa que todos tus prompts comparten exactamente las mismas anclas de vestuario, luz y estilo.',
        workspacePlaceholder: 'Redacta tus 4 a 6 prompts numerados (Plano 1 al Plano 5/6)...',
      },
      {
        id: 'av-s6',
        stepNumber: 6,
        title: 'Definir encuadres y movimientos',
        whatToDo: 'Asigna variedad cinematográfica intencional (Plano General → Plano Medio → Primer Plano → Plano Detalle) y un movimiento suave por clip.',
        howToDoIt: 'Usa términos claros: “cámara fija”, “paneo lento a la derecha”, “dolly-in sutil”. Evita movimientos frenéticos que generan deformaciones.',
        verifyBeforeContinuing: 'Comprueba que dos planos consecutivos no repiten exactamente el mismo encuadre.',
        workspacePlaceholder: 'Tabla de Planos: P1 [Encuadre + Movimiento], P2 [...], P3 [...]...',
      },
      {
        id: 'av-s7',
        stepNumber: 7,
        title: 'Generar imágenes de referencia',
        whatToDo: 'Genera primero los 4 a 6 fotogramas clave (keyframes) en formato consistente (16:9 o 9:16) antes de gastar créditos de video.',
        howToDoIt: 'Selecciona y reutiliza la mejor imagen del personaje como referencia visual (Image Reference / Seed) para las escenas restantes.',
        verifyBeforeContinuing: 'Coloca los 4–6 keyframes uno al lado del otro: ¿parecen pertenecer a la misma película?',
        workspacePlaceholder: 'Registra qué herramienta usaste para keyframes y qué ajustes mejoraron la consistencia...',
      },
      {
        id: 'av-s8',
        stepNumber: 8,
        title: 'Crear los clips necesarios',
        whatToDo: 'Convierte tus keyframes en clips de 3 a 5 segundos mediante Image-to-Video (o animación controlada de keyframes si trabajas sin créditos).',
        howToDoIt: 'Genera movimiento moderado y descarta cualquier clip con manos deformadas, rostros derretidos o física imposible.',
        verifyBeforeContinuing: 'Asegúrate de tener 4 a 6 clips limpios y estables en la misma relación de aspecto.',
        workspacePlaceholder: 'Detalla los clips generados, duración de cada uno y cuáles descartaste/regeneraste...',
      },
      {
        id: 'av-s9',
        stepNumber: 9,
        title: 'Comprobar la continuidad',
        whatToDo: 'Audita tus clips contra 5 criterios de continuidad: rostro/rasgos, vestuario, iluminación, dirección de mirada/movimiento y textura visual.',
        howToDoIt: 'Si un clip falla en vestuario o luz, recórtalo a su tramo más estable, reemplázalo por un plano detalle o aplica ajuste básico de color.',
        verifyBeforeContinuing: 'Marca tus resultados en la evaluación de continuidad antes de cerrar el montaje.',
        workspacePlaceholder: 'Registra tu evaluación de continuidad (qué fallos detectaste y cómo los resolviste)...',
      },
      {
        id: 'av-s10',
        stepNumber: 10,
        title: 'Montar la secuencia',
        whatToDo: 'Ordena los clips en tu editor gratuito, recorta los segundos iniciales/finales inestables y aplica una corrección de color ligera para unificar el tono.',
        howToDoIt: 'Mantén cortes limpios al ritmo de la acción (3 a 5 s por plano) y añade título inicial o crédito final indicando “Producción asistida con IA”.',
        verifyBeforeContinuing: 'Verifica que el ritmo fluye sin saltos bruscos ni fotogramas congelados accidentales.',
        workspacePlaceholder: 'Describe la estructura final de tu línea de tiempo y ajustes de color aplicados...',
      },
      {
        id: 'av-s11',
        stepNumber: 11,
        title: 'Integrar audio',
        whatToDo: 'Suma tres capas de sonido que dan vida a la imagen: ambiente (lluvia, viento, ciudad), música libre de regalías y narración breve o efectos puntuales.',
        howToDoIt: 'Aplica micro-fundidos (crossfades de 0.3 s) en los cortes de sonido ambiente para que los cambios de plano se sientan cinematográficos.',
        verifyBeforeContinuing: 'Escucha la mezcla con audífonos: ningún sonido debe saturar (mantén picos bajo -3 dB).',
        workspacePlaceholder: 'Lista las capas de audio integradas (ambiente, música libre, voz/SFX)...',
      },
      {
        id: 'av-s12',
        stepNumber: 12,
        title: 'Realizar revisión final',
        whatToDo: 'Exporta en MP4 (H.264, 1080p) y revisa el producto completo verificando narrativa, continuidad, audio y transparencia de uso de IA.',
        howToDoIt: 'Comprueba también que ningún recurso infrinja derechos de autor ni use rostros de personas reales sin consentimiento.',
        verifyBeforeContinuing: 'Confirma que tienes el archivo MP4 final y tu documentación completa de prompts y ficha visual.',
        workspacePlaceholder: 'Conclusiones de tu revisión final (duración, resolución, continuidad y nota ética)...',
      },
    ],
    featuredArtifacts: [
      {
        title: 'Storyboard técnico + Matriz de Evaluación de Continuidad',
        subtitle: 'Control profesional antes de exportar tu secuencia IA',
        blocks: [
          {
            heading: 'Secuencia de 4 prompts consistentes (extracto)',
            badge: 'Prompts',
            tone: 'info',
            body: '• P1 (Plano General, dolly-in lento): [Ancla Visual] + la mujer espera sola al borde del andén mientras la neblina cruza lentamente.\n• P2 (Plano Medio, cámara fija): [Ancla Visual] + consulta un reloj de bolsillo metálico y mira hacia la izquierda.\n• P3 (Plano Detalle, enfoque selectivo): luces ámbar de un tren acercándose reflejadas sobre el piso húmedo.\n• P4 (Primer Plano, paneo sutil): [Ancla Visual] + el reflejo cálido ilumina su rostro mientras esboza una sonrisa contenida.',
          },
          {
            heading: 'Semáforo de continuidad (auditoría del Paso 9)',
            badge: 'Control de calidad',
            tone: 'success',
            body: '1. Vestuario idéntico entre planos (abrigo azul marino + cuello gris): OK.\n2. Iluminación coherente (frío azul pizarra + acento ámbar): OK.\n3. Dirección de mirada: mira a la izquierda en P2, el tren entra desde la izquierda en P3.\n4. Cero artefactos visibles en rostro/manos durante los segundos montados.',
          },
        ],
      },
    ],
    downloadableTemplateName: 'AU-AV-101_Biblia_Secuencia_IA.md',
    downloadableTemplateMarkdown: `# Documentación de Producción Audiovisual con IA — AU-AV-101\n\n## 1. Concepto y estructura (20–45 s)\n- Idea:\n- Inicio / Cambio / Resolución:\n\n## 2. Ficha de Continuidad Visual (Ancla fija)\n- Personaje y vestuario:\n- Entorno:\n- Paleta e iluminación:\n- Estilo de cámara:\n\n## 3. Storyboard y Prompts por Plano\n| Plano | Encuadre | Movimiento | Prompt exacto | Duración |\n| :--- | :--- | :--- | :--- | :--- |\n| P1 | Plano General | | | 4 s |\n| P2 | Plano Medio | | | 4 s |\n| P3 | Plano Detalle | | | 3 s |\n| P4 | Primer Plano | | | 4 s |\n\n## 4. Evaluación de continuidad y audio\n- [ ] Consistencia de personaje y vestuario verificada.\n- [ ] Colorimetría unificada en edición.\n- [ ] Audio integrado (ambiente + música libre + voz/SFX).\n- [ ] Aviso transparente de producción asistida con IA.\n`,
    applicationGuide:
      'Conserva siempre tus prompts exactos y tus imágenes semilla en la misma carpeta del proyecto; si mañana necesitas rehacer un solo plano, podrás mantener la continuidad intacta.',
    commonErrors: [
      {
        mistake: 'Escribir prompts totalmente distintos para cada escena sin repetir las anclas visuales.',
        solution: 'Copia y pega siempre la misma Ficha de Continuidad Visual y cambia únicamente encuadre y acción.',
      },
      {
        mistake: 'Generar directamente texto-a-video sin crear antes fotogramas clave (keyframes).',
        solution: 'Valida primero la coherencia en imágenes estáticas gratuitas y luego anima solo las mejores tomas.',
      },
      {
        mistake: 'Entregar clips mudos o sin diseño sonoro, haciendo evidente la artificialidad.',
        solution: 'Añade sonido ambiente continuo y música sutil con fundidos suaves para cohesionar toda la secuencia.',
      },
    ],
    checklist: [
      'Elaboré la ficha de continuidad visual fija antes de generar imágenes.',
      'Creé keyframes consistentes y seleccioné solo clips estables sin artefactos graves.',
      'Evalué la continuidad de vestuario, luz, rostro y dirección de mirada.',
      'Monté la secuencia con audio equilibrado y crédito transparente de apoyo de IA.',
    ],
    deliverableSummary:
      'Secuencia audiovisual breve montada en MP4 (20–45 s, 4–6 planos coherentes) con ficha de continuidad visual, tabla de prompts, storyboard y matriz de revisión.',
    evaluationCriteria: [
      {
        criterion: 'Claridad narrativa y variedad de encuadres',
        weight: '25 %',
        evidenceRequired: 'Secuencia con inicio, cambio y cierre usando distintos tipos de plano.',
      },
      {
        criterion: 'Continuidad visual controlada (ficha + keyframes)',
        weight: '30 %',
        evidenceRequired: 'Estabilidad real de personaje, vestuario, paleta e iluminación entre planos.',
      },
      {
        criterion: 'Calidad de montaje y diseño sonoro',
        weight: '25 %',
        evidenceRequired: 'Cortes limpios, ritmo fluido y capas de audio bien niveladas.',
      },
      {
        criterion: 'Documentación de producción y criterio ético',
        weight: '20 %',
        evidenceRequired: 'Prompts documentados, música libre de derechos y uso responsable de IA.',
      },
    ],
    reflectionPrompts: [
      '¿Qué técnica (ancla textual, imagen de referencia o recorte en edición) resultó más decisiva para sostener la continuidad?',
      '¿Cómo transformó el diseño sonoro la percepción final de tus planos generados con IA?',
    ],
  },
];
