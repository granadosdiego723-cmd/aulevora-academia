import type { CourseFlashcardDeck } from './types';

export const BUSINESS_DESIGN_WRITING_FLASHCARD_DECKS: Pick<
  Record<
    | 'NX-DS-101'
    | 'NX-BI-103'
    | 'NX-BI-102'
    | 'NX-WR-101'
    | 'NX-TK-101'
    | 'NX-LR-101',
    CourseFlashcardDeck
  >,
  | 'NX-DS-101'
  | 'NX-BI-103'
  | 'NX-BI-102'
  | 'NX-WR-101'
  | 'NX-TK-101'
  | 'NX-LR-101'
> = {
  'NX-DS-101': {
    courseCode: 'NX-DS-101',
    officialCode: 'AU-DS-101',
    deckTitle: 'Flashcards de Repaso Activo · Diseño Gráfico para Principiantes',
    deckSubtitle:
      'Entrena jerarquía visual, contraste WCAG 2.2, regla 60-30-10, tipografía y elección de formatos vector/raster.',
    cards: [
      {
        id: 'ds-fc-1',
        moduleRef: 'M1',
        category: 'Error común',
        front:
          'Un cartel tiene 6 frases del mismo tamaño, 4 colores saturados y cero márgenes libres. El lector no sabe qué mirar primero. ¿Qué principio fundamental falló?',
        back:
          'Faltan jerarquía visual y espacio en blanco (respiro). Define un solo punto focal dominante (titular o imagen), un segundo nivel de apoyo y márgenes amplios para guiar la vista.',
        takeaway: 'Si todo grita al mismo volumen, nada se entiende.',
      },
      {
        id: 'ds-fc-2',
        moduleRef: 'M2',
        category: 'Concepto clave',
        front:
          '¿Cómo se aplica la ley de Proximidad de Gestalt al diseñar una tarjeta de servicios o una ficha de curso?',
        back:
          'Agrupando cerca los elementos que pertenecen juntos (título + descripción + precio) y separando con mayor espacio los bloques distintos, sin necesidad de encerrar todo en cajas y líneas innecesarias.',
        takeaway: 'La distancia comunica relación más limpiamente que llenar todo de recuadros.',
      },
      {
        id: 'ds-fc-3',
        moduleRef: 'M3',
        category: 'Decisión técnica',
        front:
          'Diseñas una publicación digital con texto gris claro (#9CA3AF) sobre fondo blanco (#FFFFFF). ¿Cumple el estándar de accesibilidad WCAG 2.2 AA?',
        back:
          'No. WCAG 2.2 AA exige una relación de contraste mínima de 4.5:1 para texto normal (y 3:1 para texto grande ≥ 18 pt o ≥ 14 pt negrita). Verifica siempre con WebAIM Contrast Checker o Adobe Color.',
        takeaway: '4.5:1 texto normal y 3:1 texto grande garantizan lectura real en cualquier pantalla.',
      },
      {
        id: 'ds-fc-4',
        moduleRef: 'M3',
        category: 'Concepto clave',
        front:
          '¿Cómo funciona la regla cromática 60-30-10 para construir paletas equilibradas desde cero?',
        back:
          '60 % color dominante neutro (fondo y aire visual), 30 % color secundario (estructuras, tarjetas o apoyo) y 10 % color de acento de alto contraste reservado para botones y llamadas a la acción.',
        takeaway: 'El color de acento solo llama la atención si ocupa alrededor del 10 %.',
      },
      {
        id: 'ds-fc-5',
        moduleRef: 'M4',
        category: 'Error común',
        front:
          'Un emprendedor usa 5 tipografías decorativas distintas en un volante «para que se vea creativo». ¿Cuál es la regla profesional para combinar fuentes?',
        back:
          'Limitar el sistema a máximo 2 familias tipográficas complementarias (ej. una sans-serif geométrica para títulos y una altamente legible para cuerpo) variando pesos y tamaños en lugar de sumar fuentes.',
        takeaway: 'Máximo 2 familias tipográficas con contraste claro de peso y escala.',
      },
      {
        id: 'ds-fc-6',
        moduleRef: 'M5',
        category: 'Decisión técnica',
        front:
          'Un cliente necesita su logotipo en un archivo que sirva igual para un ícono de 32 px y una lona de 3 metros sin pixelarse. ¿Qué formato entregas?',
        back:
          'Un formato vectorial (SVG para web/digital y PDF/EPS vectorial para imprenta), ya que está definido por fórmulas matemáticas y escala infinitamente sin pérdida de nitidez.',
        takeaway: 'Logotipos e íconos siempre nacen en vector (SVG/PDF), nunca solo en JPG.',
      },
      {
        id: 'ds-fc-7',
        moduleRef: 'M5',
        category: 'Escenario real',
        front:
          'Preparas un folleto diseñado en RGB para enviarlo a una imprenta offset profesional. ¿Qué ajuste debes hacer antes de exportar?',
        back:
          'Convertir el perfil de color a CMYK (ajustando tonos neón que no existen en tinta), verificar resolución mínima de 300 DPI en fotografías y agregar sangrado (bleed) de 3 mm para el corte.',
        takeaway: 'Pantalla = RGB (72–150 px/WebP/PNG); Imprenta = CMYK + 300 DPI + sangrado.',
      },
      {
        id: 'ds-fc-8',
        moduleRef: 'M5',
        category: 'Decisión técnica',
        front:
          'Estás trabajando en Canva Free y necesitas exportar un logotipo con fondo transparente en SVG sin pagar suscripción. ¿Qué alternativa gratuita y abierta resuelve esto?',
        back:
          'Inkscape (escritorio open-source) o Penpot (web open-source), ambos con exportación nativa gratuita a SVG y PNG transparente sin restricciones de plan.',
        takeaway: 'Conocer herramientas open-source (Inkscape, Penpot, Photopea) te libera de bloqueos.',
      },
      {
        id: 'ds-fc-9',
        moduleRef: 'M6',
        category: 'Escenario real',
        front:
          'Al alinear textos e íconos en una presentación, algunos títulos quedan 12 px a la izquierda y otros centrados al azar. ¿Qué recurso corrige esto de raíz?',
        back:
          'Activar una retícula (grid) con márgenes consistentes y elegir una alineación dominante (habitualmente alineación izquierda para lectura rápida), asegurando que cada elemento comparta eje visual.',
        takeaway: 'La alineación invisible en retícula es lo que separa un diseño ordenado de uno improvisado.',
      },
    ],
  },

  'NX-BI-103': {
    courseCode: 'NX-BI-103',
    officialCode: 'AU-BI-103',
    deckTitle: 'Flashcards de Repaso Activo · Marketing Digital para Principiantes',
    deckSubtitle:
      'Refuerza propuesta de valor, embudo TOFU-MOFU-BOFU, SEO base, UTMs y lectura real de métricas en GA4.',
    cards: [
      {
        id: 'bi103-fc-1',
        moduleRef: 'M1',
        category: 'Error común',
        front:
          'Un negocio local define a su público objetivo como «hombres y mujeres de 18 a 65 años que usan redes sociales». ¿Por qué falla esta segmentación?',
        back:
          'Es demasiado amplia para construir un mensaje relevante. Un Buyer Persona útil detalla problema urgente, contexto real, objeciones de compra y canales donde busca soluciones.',
        takeaway: 'Cuando intentas hablarle a todos, tu mensaje no convence a nadie.',
      },
      {
        id: 'bi103-fc-2',
        moduleRef: 'M2',
        category: 'Concepto clave',
        front:
          '¿Qué diferencia hay entre publicar contenido TOFU (atracción) y contenido BOFU (decisión) dentro de un embudo digital?',
        back:
          'TOFU educa o despierta interés en personas que apenas detectan un problema; BOFU elimina dudas finales con casos reales, demostraciones, precio claro y llamada directa a comprar o agendar.',
        takeaway: 'Educa arriba del embudo (TOFU) y da pruebas claras abajo (BOFU).',
      },
      {
        id: 'bi103-fc-3',
        moduleRef: 'M2',
        category: 'Escenario real',
        front:
          'Un anuncio dice «Somos una empresa líder con 10 años de calidad e innovación», pero nadie hace clic. ¿Cómo reescribes la propuesta de valor?',
        back:
          'Cambia los adjetivos internos por el resultado concreto para el cliente: qué problema resuelve, para quién, en cuánto tiempo o bajo qué ventaja verificable.',
        takeaway: 'El cliente compra la transformación concreta, no adjetivos genéricos sobre tu marca.',
      },
      {
        id: 'bi103-fc-4',
        moduleRef: 'M3',
        category: 'Decisión técnica',
        front:
          'Quieres que tu sitio aparezca en Google cuando alguien busca «curso de pastelería vegana en Monterrey». ¿Qué 3 acciones de SEO on-page son prioritarias?',
        back:
          'Incluir la intención de búsqueda naturalmente en el título (<title> y H1), responder la duda con contenido útil y rápido en móvil, y monitorear impresiones/clics reales en Google Search Console.',
        takeaway: 'SEO efectivo = responder mejor que nadie la intención exacta de búsqueda.',
      },
      {
        id: 'bi103-fc-5',
        moduleRef: 'M4',
        category: 'Error común',
        front:
          'Una cuenta celebra tener 50,000 vistas y 2,000 «me gusta» en un reel de humor, pero registró cero visitas a su tienda ni mensajes de compra. ¿En qué trampa cayó?',
        back:
          'En métricas de vanidad: alcance y likes sin conexión con la propuesta de valor no generan negocio. Mide métricas accionables como clics al enlace, leads calificados, tasa de conversión y costo por adquisición.',
        takeaway: 'Los likes no pagan la renta: mide clics, conversaciones y conversiones reales.',
      },
      {
        id: 'bi103-fc-6',
        moduleRef: 'M4',
        category: 'Concepto clave',
        front:
          '¿Por qué construir una lista propia de correo o comunidad directa (email/WhatsApp con permiso) es más seguro que depender 100 % del alcance orgánico en redes?',
        back:
          'Porque los algoritmos de redes cambian sin aviso y limitan el alcance gratuito; una base de contactos con consentimiento explícito te permite comunicarte directamente sin pagar por volver a alcanzarlos.',
        takeaway: 'Las redes son terreno rentado; tu lista de contactos con permiso es activo propio.',
      },
      {
        id: 'bi103-fc-7',
        moduleRef: 'M5',
        category: 'Escenario real',
        front:
          'Inviertes $1,000 MXN en un anuncio que envía tráfico a una página lenta que tarda 9 segundos en cargar y no muestra el botón de compra arriba. ¿Dónde está la fuga?',
        back:
          'En la experiencia de destino (landing page). Antes de subir el presupuesto publicitario, optimiza velocidad móvil, claridad del titular y visibilidad inmediata del CTA.',
        takeaway: 'Nunca pagues tráfico hacia una página confusa o lenta: repara el embudo primero.',
      },
      {
        id: 'bi103-fc-8',
        moduleRef: 'M6',
        category: 'Decisión técnica',
        front:
          'Compartes el mismo enlace de tu curso en Instagram, WhatsApp y correo, y en Google Analytics 4 todo aparece mezclado como «Direct». ¿Cómo identificas qué canal vendió más?',
        back:
          'Etiquetando cada enlace con parámetros UTM consistentes (`utm_source`, `utm_medium`, `utm_campaign`, ej. `utm_campaign=lanzamiento_otono_2026`) para atribuir cada visita y conversión a su fuente real.',
        takeaway: 'Sin parámetros UTM, tus decisiones de marketing se basan en suposiciones.',
      },
      {
        id: 'bi103-fc-9',
        moduleRef: 'M6',
        category: 'Escenario real',
        front:
          'Al comparar dos creatividades con una prueba A/B cambias al mismo tiempo el titular, la imagen, el precio y la audiencia. ¿Qué problema metodológico tiene el experimento?',
        back:
          'Al cambiar múltiples variables simultáneamente es imposible saber cuál provocó el resultado. Una prueba A/B rigurosa modifica una sola variable a la vez con muestra comparable.',
        takeaway: 'Cambia una variable por experimento A/B para obtener aprendizajes reales.',
      },
    ],
  },

  'NX-BI-102': {
    courseCode: 'NX-BI-102',
    officialCode: 'AU-BI-102',
    deckTitle: 'Flashcards de Repaso Activo · Emprendimiento Digital desde Cero',
    deckSubtitle:
      'Entrena validación de problemas, MVP, Business Model Canvas, costos, márgenes y punto de equilibrio.',
    cards: [
      {
        id: 'bi102-fc-1',
        moduleRef: 'M1',
        category: 'Error común',
        front:
          'Un emprendedor pasa 6 meses pagando desarrollo de una app compleja en secreto sin hablar con un solo cliente potencial. ¿Cuál es el riesgo principal?',
        back:
          'Construir algo que nadie está dispuesto a pagar. Primero se valida el problema real mediante entrevistas de descubrimiento y pruebas de demanda antes de invertir tiempo y capital grandes.',
        takeaway: 'Enamórate del problema del cliente, no de tu primera solución.',
      },
      {
        id: 'bi102-fc-2',
        moduleRef: 'M2',
        category: 'Escenario real',
        front:
          'Al entrevistar clientes preguntas: «¿Verdad que te encantaría comprar mi agenda digital?». Todos responden «sí, padrísimo», pero nadie compra al lanzar. ¿Qué sesgo ocurrió?',
        back:
          'Sesgo de cortesía (preguntas guiadas hacia el futuro). En validación real pregunta por comportamientos pasados («¿qué usaste la última semana y cuánto gastaste intentando resolver esto?»).',
        takeaway: 'Los cumplidos no validan un negocio; el dinero, tiempo o compromiso real sí.',
      },
      {
        id: 'bi102-fc-3',
        moduleRef: 'M3',
        category: 'Concepto clave',
        front:
          '¿Qué es realmente un Producto Mínimo Viable (MVP) y en qué se diferencia de un producto mal hecho?',
        back:
          'Es la versión más sencilla y funcional que resuelve el dolor central del cliente con calidad digna para comprobar si existe demanda real y aprender rápido con el menor desperdicio posible.',
        takeaway: 'MVP significa mínimo alcance útil para aprender, nunca baja calidad ni descuido.',
      },
      {
        id: 'bi102-fc-4',
        moduleRef: 'M3',
        category: 'Concepto clave',
        front:
          'En el Business Model Canvas (Osterwalder & Pigneur), ¿qué bloque actúa como puente entre lo que creas y a quién se lo entregas?',
        back:
          'Los Canales (cómo descubren, evalúan, compran y reciben tu propuesta de valor) junto con la Relación con Clientes. Una gran oferta sin canal viable no despega.',
        takeaway: 'Sin un canal accesible para llegar al cliente, tu propuesta de valor es invisible.',
      },
      {
        id: 'bi102-fc-5',
        moduleRef: 'M4',
        category: 'Decisión técnica',
        front:
          'Vendes un producto digital a $250 MXN con comisión/costo variable de $50 MXN por venta y costos fijos mensuales de $4,000 MXN. ¿Cuántas unidades necesitas vender para llegar al punto de equilibrio?',
        back:
          'Margen de contribución = $250 - $50 = $200 MXN por unidad. Punto de equilibrio = $4,000 / $200 = 20 ventas mensuales para cubrir costos sin ganar ni perder.',
        takeaway: 'Punto de equilibrio = Costos Fijos ÷ (Precio − Costo Variable).',
      },
      {
        id: 'bi102-fc-6',
        moduleRef: 'M4',
        category: 'Error común',
        front:
          'Un emprendedor fija su precio únicamente sumando materiales y olvida incluir comisiones de pasarela, publicidad, impuestos y su propio tiempo. ¿Qué consecuencia financiera enfrenta?',
        back:
          'Puede vender mucho y aun así perder dinero en cada pedido (margen negativo). Todo precio sano debe contemplar costos variables reales, contribución a costos fijos, impuestos y utilidad.',
        takeaway: 'Facturar mucho con margen negativo solo acelera el cierre del negocio.',
      },
      {
        id: 'bi102-fc-7',
        moduleRef: 'M5',
        category: 'Escenario real',
        front:
          'Quieres validar tu servicio digital en 7 días con presupuesto mínimo ($0 en software caro). ¿Qué stack gratuito te permite lanzar hoy?',
        back:
          'Google Forms (descubrimiento/pedidos), WhatsApp Business (catálogo y atención directa), Google Sheets (control de costos y clientes) y Canva (presentación clara de la oferta).',
        takeaway: 'Valida primero con herramientas gratuitas; paga software solo cuando el ingreso lo justifique.',
      },
      {
        id: 'bi102-fc-8',
        moduleRef: 'M5',
        category: 'Concepto clave',
        front:
          '¿Por qué separar la cuenta bancaria personal de la cuenta del emprendimiento desde la primera venta es una regla de oro?',
        back:
          'Porque mezclar finanzas oculta si el negocio es rentable o si sobrevive subsidiado por tu bolsillo, además de complicar el control fiscal y el cálculo real de flujo de efectivo.',
        takeaway: 'Dinero del negocio ≠ dinero personal: sepáralos desde el día uno.',
      },
      {
        id: 'bi102-fc-9',
        moduleRef: 'M6',
        category: 'Decisión técnica',
        front:
          'Tras 3 semanas de pruebas, los clientes sí pagan por tu asesoría 1 a 1 pero ignoran tu ebook. ¿Cómo se llama el ajuste estratégico que debes hacer?',
        back:
          'Un pivote basado en evidencia: conservar el aprendizaje sobre el cliente real y redirigir la oferta hacia la solución por la que sí demostró disposición de pago.',
        takeaway: 'Pivotar con datos reales de mercado no es fracasar, es encontrar tracción.',
      },
    ],
  },

  'NX-WR-101': {
    courseCode: 'NX-WR-101',
    officialCode: 'AU-WR-101',
    deckTitle: 'Flashcards de Repaso Activo · Escritura de Novelas de Ficción con IA',
    deckSubtitle:
      'Fortalece premisa, conflicto dramático, arco de personaje, ritmo escénico, edición de clichés IA y autoría ética.',
    cards: [
      {
        id: 'wr-fc-1',
        moduleRef: 'M1',
        category: 'Error común',
        front:
          'Un escritor describe su novela así: «Trata sobre un joven que descubre la importancia de la amistad en un reino mágico». ¿Por qué aún no es una premisa dramática sólida?',
        back:
          'Porque describe un tema abstracto, no un conflicto concreto. Una premisa sólida une protagonista con defecto/deseo, incidente detonador, antagonismo real y qué perderá si fracasa.',
        takeaway: 'Tema es de qué habla la obra; premisa es quién arriesga qué frente a qué obstáculo.',
      },
      {
        id: 'wr-fc-2',
        moduleRef: 'M2',
        category: 'Concepto clave',
        front:
          '¿Qué diferencia clave existe entre el «objetivo externo» y la «necesidad interna» de un protagonista memorable?',
        back:
          'El objetivo externo es la meta visible de la trama (ej. recuperar una herencia); la necesidad interna es la herida o creencia falsa que debe transformar para crecer como persona.',
        takeaway: 'La trama mueve el deseo externo; la emoción nace de la necesidad interna.',
      },
      {
        id: 'wr-fc-3',
        moduleRef: 'M3',
        category: 'Escenario real',
        front:
          'Escribiste un capítulo de 1,800 palabras donde el protagonista solo camina y recuerda su infancia sin que cambie nada en la historia. ¿Cómo diagnosticas si la escena funciona?',
        back:
          'Aplica la prueba de cambio de polaridad: toda escena debe tener intención, obstáculo y un giro que deje la situación mejor o peor que al inicio; si no altera nada, recórtala o fúndela con conflicto activo.',
        takeaway: 'Si el personaje termina la escena igual que como entró, la escena sobra o falta conflicto.',
      },
      {
        id: 'wr-fc-4',
        moduleRef: 'M3',
        category: 'Concepto clave',
        front:
          '¿Cuándo conviene «mostrar» (show) en lugar de «contar» (tell) dentro de una novela?',
        back:
          'Muestra en momentos de alta carga emocional mediante gestos, silencios, objetos y subtexto en diálogo; cuenta de forma breve solo en transiciones de tiempo o datos logísticos menores.',
        takeaway: 'Muestra el impacto emocional; resume con agilidad los puentes de tiempo.',
      },
      {
        id: 'wr-fc-5',
        moduleRef: 'M4',
        category: 'Error común',
        front:
          'Pides a un LLM «escribe el capítulo 4 con mucho suspenso» y devuelve frases como «un escalofrío recorrió su espina dorsal mientras las sombras danzaban en el abismo». ¿Por qué ocurre esto?',
        back:
          'Los LLM sin dirección tienden al promedio estadístico: clichés melodramáticos, adjetivos inflados y cierres moralizantes. Usa la IA para lluvia de ideas, mapa de continuidad o preguntas críticas, pero redacta tú la prosa.',
        takeaway: 'La IA explora posibilidades y detecta huecos; tu voz escribe la literatura.',
      },
      {
        id: 'wr-fc-6',
        moduleRef: 'M4',
        category: 'Decisión técnica',
        front:
          'Estás en el capítulo 11 y dudas si el color de ojos de un secundario o la fecha de una carta contradicen el capítulo 2. ¿Cómo usar la IA con máximo rigor aquí?',
        back:
          'Mantén una Biblia de Continuidad y pega los capítulos relevantes pidiendo a la IA únicamente una auditoría de inconsistencias (cronología, rasgos, objetos y nombres) sin reescribir tu estilo.',
        takeaway: 'La IA brilla como auditora de continuidad y caja de resonancia estructural.',
      },
      {
        id: 'wr-fc-7',
        moduleRef: 'M5',
        category: 'Decisión técnica',
        front:
          'Terminaste tu primer borrador y empiezas a corregir comas y adjetivos en la página 1 antes de revisar si el final funciona. ¿Por qué es ineficiente ese orden?',
        back:
          'Porque podrías pulir capítulos enteros que luego debas eliminar. La revisión profesional va de lo macro a lo micro: 1) estructura y trama, 2) escenas y personajes, 3) estilo/ritmo, 4) ortotipografía.',
        takeaway: 'Revisa siempre de macroestructura a microestilo, nunca al revés.',
      },
      {
        id: 'wr-fc-8',
        moduleRef: 'M5',
        category: 'Escenario real',
        front:
          'En un diálogo de 10 líneas todos los personajes suenan demasiado corteses y explican explícitamente lo que sienten. ¿Cómo inyectas subtexto?',
        back:
          'Haz que cada personaje hable con su agenda oculta, evada preguntas directas, interrumpa o diga una cosa mientras su acción física revela otra. Leer el diálogo en voz alta delata de inmediato lo artificial.',
        takeaway: 'El buen diálogo no explica la emoción: la deja escapar entre líneas.',
      },
      {
        id: 'wr-fc-9',
        moduleRef: 'M6',
        category: 'Concepto clave',
        front:
          'De acuerdo con los lineamientos internacionales (OMPI, UNESCO y U.S. Copyright Office), ¿qué protege tu derecho de autor al trabajar con herramientas de IA?',
        back:
          'La expresión creativa original creada y dirigida por un ser humano. Conserva borradores fechados de tu proceso, redacta personalmente la prosa final y declara con transparencia cualquier uso auxiliar de IA.',
        takeaway: 'Sin autoría creativa humana comprobable, un texto pierde protección autoral.',
      },
    ],
  },

  'NX-TK-101': {
    courseCode: 'NX-TK-101',
    officialCode: 'AU-TK-101',
    deckTitle: 'Flashcards de Repaso Activo · Creación de Contenido para TikTok con IA',
    deckSubtitle:
      'Domina retención, guiones en tabla, consistencia visual AIGC, TikTok Studio y monetización 2026 en México.',
    cards: [
      {
        id: 'tk-fc-1',
        moduleRef: 'M1',
        category: 'Concepto clave',
        front:
          'En TikTok, ¿qué señal pesa más para que un video salga del primer lote de prueba y escale a nuevas audiencias?',
        back:
          'La combinación de retención temprana (primeros 3 s), porcentaje de reproducción completa (watch time / completion rate) e interacciones de alta intención (guardados, compartidos y comentarios genuinos).',
        takeaway: 'Retención completa + compartidos/guardados pesan mucho más que los likes pasivos.',
      },
      {
        id: 'tk-fc-2',
        moduleRef: 'M1',
        category: 'Error común',
        front:
          'Un creador nuevo sube lunes recetas, martes criptomonedas, miércoles chistes de futbol y jueves reseñas de maquillaje. ¿Cómo afecta esto al algoritmo?',
        back:
          'Confunde la clasificación de audiencia y evita que TikTok identifique a quién mostrarle tu perfil. Define 1 nicho claro con 3 pilares editoriales coherentes antes de diversificar.',
        takeaway: 'Claridad de nicho y pilares editoriales entrenan al algoritmo a encontrarte audiencia.',
      },
      {
        id: 'tk-fc-3',
        moduleRef: 'M2',
        category: 'Decisión técnica',
        front:
          'En un video de 55 segundos la gente se engancha al inicio pero cae en el segundo 15. ¿Qué recurso narrativo debes insertar en el guion en tabla?',
        back:
          'Un «re-hook» o cambio de patrón cada 8–12 segundos (cambio de plano, prueba visual en pantalla, giro de pregunta o dato inesperado) que renueve la curiosidad hasta el cierre.',
        takeaway: 'El hook atrapa en 0–3 s; los re-hooks sostienen la atención hasta el final.',
      },
      {
        id: 'tk-fc-4',
        moduleRef: 'M3',
        category: 'Escenario real',
        front:
          'Generas escenas fotorrealistas con IA para una historia vertical en TikTok. ¿Qué obligación de plataforma debes activar antes de publicar?',
        back:
          'Activar la etiqueta de contenido generado por IA (AIGC) en los ajustes de publicación, evitando sanciones de alcance, avisos de autenticidad o eliminación por parecer engañoso.',
        takeaway: 'Divulgación transparente AIGC protege la salud y monetización de tu cuenta.',
      },
      {
        id: 'tk-fc-5',
        moduleRef: 'M4',
        category: 'Decisión técnica',
        front:
          'Tu cuenta de creador o negocio usa una canción comercial popular en tendencia dentro de un video que vende tu producto. ¿Qué riesgo enfrentas?',
        back:
          'Silenciamiento del audio o reclamo de derechos. Para contenido comercial o promocional utiliza la Biblioteca de Música Comercial (Commercial Music Library) verificada en TikTok Creative Center.',
        takeaway: 'Contenido comercial = música con licencia comercial verificada.',
      },
      {
        id: 'tk-fc-6',
        moduleRef: 'M4',
        category: 'Concepto clave',
        front:
          '¿Cómo optimizas el SEO nativo de TikTok en 2026 para que tu video aparezca cuando la gente usa TikTok como buscador?',
        back:
          'Colocando la frase exacta de búsqueda en 4 lugares coherentes: 1) texto hablado en los primeros segundos, 2) texto en pantalla legible, 3) descripción natural (caption) y 4) 3–5 hashtags específicos de nicho.',
        takeaway: 'TikTok indexa audio hablado, texto en pantalla y descripción como motor de búsqueda.',
      },
      {
        id: 'tk-fc-7',
        moduleRef: 'M5',
        category: 'Escenario real',
        front:
          'Abres TikTok Studio y ves que tu video tiene 65 % de caída justo en el segundo 2, pero quienes pasan el segundo 5 ven el 80 % del video. ¿Qué debes corregir?',
        back:
          'El desarrollo del tema funciona bien; el problema está exclusivamente en el gancho visual/hablado de apertura (0–3 s). Conserva el cuerpo del formato y prueba 3 aperturas más directas.',
        takeaway: 'La gráfica de retención de TikTok Studio te dice el segundo exacto a mejorar.',
      },
      {
        id: 'tk-fc-8',
        moduleRef: 'M6',
        category: 'Error común',
        front:
          'Un principiante en México cree que al llegar a 10,000 seguidores vivirá únicamente de pagos directos por reproducciones de videos de 15 segundos. ¿Cuál es la realidad 2026?',
        back:
          'Los programas de recompensas por vistas exigen elegibilidad regional vigente, videos originales largos (≥ 1 minuto) y RPM variable. Los ingresos sostenibles combinan 4 vías: programas oficiales, colaboraciones con marcas, afiliados/TikTok Shop y productos o servicios propios.',
        takeaway: 'Diversificar ingresos (marca, afiliados, servicios propios) supera depender solo de RPM.',
      },
      {
        id: 'tk-fc-9',
        moduleRef: 'M6',
        category: 'Escenario real',
        front:
          'Empiezas a cobrar tus primeras campañas con marcas y ventas digitales en México. ¿Qué hábito administrativo evita problemas fiscales?',
        back:
          'Llevar registro separado de ingresos y gastos deducibles, emitir comprobantes cuando corresponda e informarte con un contador sobre tu régimen aplicable ante el SAT (ej. RESICO si cumples requisitos).',
        takeaway: 'Formalidad, contratos claros y cultura fiscal básica convierten un hobby en negocio.',
      },
    ],
  },

  'NX-LR-101': {
    courseCode: 'NX-LR-101',
    officialCode: 'AU-LR-101',
    deckTitle: 'Flashcards de Repaso Activo · Literatura y Redacción Creativa con IA',
    deckSubtitle:
      'Entrena análisis literario, géneros, redacción académica APA 7, verificación documental con IA y edición editorial.',
    cards: [
      {
        id: 'lr-fc-1',
        moduleRef: 'M1',
        category: 'Concepto clave',
        front:
          '¿Cuál es la diferencia fundamental entre «coherencia» y «cohesión» al evaluar la calidad de un texto?',
        back:
          'La coherencia garantiza que las ideas tengan sentido lógico global y unidad temática; la cohesión son los mecanismos lingüísticos visibles (conectores, pronombres, puntuación) que enlazan una oración con otra.',
        takeaway: 'Coherencia = sentido global; cohesión = costuras lingüísticas limpias.',
      },
      {
        id: 'lr-fc-2',
        moduleRef: 'M2',
        category: 'Error común',
        front:
          'Al redactar un análisis literario, un estudiante resume todo lo que pasó en la novela de principio a fin sin interpretar nada. ¿Qué distingue un análisis de un simple resumen?',
        back:
          'El análisis formula una tesis interpretativa y demuestra cómo recursos concretos (narrador, tiempo, metáforas, tono, contexto histórico) construyen significado, citando breves pasajes como evidencia.',
        takeaway: 'Resumir cuenta qué pasó; analizar explica cómo y por qué produce ese efecto.',
      },
      {
        id: 'lr-fc-3',
        moduleRef: 'M2',
        category: 'Concepto clave',
        front:
          '¿Por qué nunca debe confundirse al «autor real» (persona histórica) con el «narrador» o «yo lírico» dentro de una obra?',
        back:
          'Porque el narrador y el yo lírico son construcciones textuales creadas deliberadamente para la obra; sus creencias, sesgos o contradicciones pueden ser muy distintos a los del autor biográfico.',
        takeaway: 'Autor = persona histórica; narrador/yo lírico = voz construida dentro del texto.',
      },
      {
        id: 'lr-fc-4',
        moduleRef: 'M3',
        category: 'Escenario real',
        front:
          'Escribes una microficción de 90 palabras y en la última línea explicas la moraleja («Y así entendió que la envidia es mala»). ¿Cómo mejora el cierre?',
        back:
          'Eliminando la explicación explícita y cerrando con una imagen o giro sugerente que deje al lector completar el sentido por sí mismo (principio de economía y elipsis).',
        takeaway: 'En microficción y cuento, lo sugerido resuena más fuerte que lo explicado.',
      },
      {
        id: 'lr-fc-5',
        moduleRef: 'M4',
        category: 'Decisión técnica',
        front:
          'En un ensayo universitario afirmas que «desde que instalaron ciclovías, bajaron las ventas 15 %, lo que prueba que las ciclovías destruyen el comercio». ¿Qué falacia lógica cometes?',
        back:
          'Confundir correlación con causalidad (falacia post hoc): se requiere controlar variables externas (inflación, obra temporal, estacionalidad, cambios de tráfico) y citar estudios metodológicamente verificables.',
        takeaway: 'Que un evento ocurra después de otro no prueba que sea su causa.',
      },
      {
        id: 'lr-fc-6',
        moduleRef: 'M4',
        category: 'Decisión técnica',
        front:
          'Al citar una fuente en formato APA 7.ª edición dentro de un ensayo académico, ¿qué datos mínimos exige una cita narrativa o parentética?',
        back:
          'Apellido(s) del autor y año de publicación (ej. Cassany, 2018), añadiendo número de página o párrafo cuando se trata de una cita textual literal, más la entrada completa en la lista de referencias.',
        takeaway: 'Toda cita en el cuerpo del texto debe corresponder 1:1 con la lista final de referencias.',
      },
      {
        id: 'lr-fc-7',
        moduleRef: 'M5',
        category: 'Error común',
        front:
          'Un alumno pide a la IA «dame 5 citas textuales de Jorge Luis Borges sobre el tiempo con número de página» y las pega sin abrir el libro. ¿Qué riesgo académico corre?',
        back:
          'Los LLM frecuentemente fabrican o alteran citas literales y números de página. Regla innegociable: nunca cites una frase, libro o dato que no hayas verificado directamente en la fuente primaria.',
        takeaway: 'Cita no verificada en fuente primaria = cita prohibida.',
      },
      {
        id: 'lr-fc-8',
        moduleRef: 'M5',
        category: 'Escenario real',
        front:
          '¿Cuál es la forma más ética y productiva de usar un asistente de IA durante la corrección de estilo de tu ensayo o crónica?',
        back:
          'Pedirle un diagnóstico por criterios (detectar repeticiones léxicas, párrafos demasiado largos, saltos lógicos o ambigüedades) con la instrucción explícita de no reescribir tu voz, para que tú decidas cada cambio.',
        takeaway: 'Usa la IA como editor crítico que señala problemas, no como escritor fantasma.',
      },
      {
        id: 'lr-fc-9',
        moduleRef: 'M6',
        category: 'Decisión técnica',
        front:
          'Antes de maquetar y publicar tu portafolio literario en PDF o EPUB, ¿qué revisión ortotipográfica en español suele pasarse por alto?',
        back:
          'Distinguir raya de diálogo (—) frente a guion (-), usar comillas angulares (« ») o dobles de forma coherente, aplicar estilos de título jerárquicos (H1/H2) en lugar de espacios manuales y estandarizar nombres de archivo (`2026-03_ensayo_v02`).',
        takeaway: 'La ortotipografía limpia y los estilos estructurados dan acabado editorial real.',
      },
    ],
  },
};
