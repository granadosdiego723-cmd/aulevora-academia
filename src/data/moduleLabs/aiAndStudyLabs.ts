import type { ModuleLabConfig } from './types';

export const AI_AND_STUDY_LABS: ModuleLabConfig[] = [
  // =========================================================================
  // AU-AI-101 — Introducción a la Inteligencia Artificial desde Cero (6 módulos)
  // =========================================================================
  {
    id: 'AU-AI-101::01_MODULO_1',
    courseCode: 'NX-AI-101',
    officialAuCode: 'AU-AI-101',
    moduleDocKey: '01_MODULO_1',
    moduleNumber: 1,
    moduleTitle: 'Fundamentos de la Inteligencia Artificial y su Entorno',
    pedagogicalType: 'Actividad formativa',
    moduleFocus:
      'Distingue con precisión cuándo un sistema digital aplica reglas programadas, automatización fija o inferencia estadística de Inteligencia Artificial estrecha.',
    visualSchema: {
      archetype: 'comparison_matrix',
      title: 'Mapa conceptual: Reglas fijas vs. Automatización vs. IA estrecha',
      subtitle: 'Haz clic en cada bloque para inspeccionar cómo decide cada tecnología',
      caption: 'Comprender esta frontera evita expectativas irreales y mejora la selección de herramientas.',
      nodes: [
        {
          id: 'ai1-n1',
          tag: 'Nivel 1',
          title: 'Programación tradicional',
          shortDesc: 'Instrucciones exactas',
          detail:
            'El programador escribe cada fórmula o condición paso a paso (ejemplo: una hoja de cálculo que suma ingresos y resta gastos).',
        },
        {
          id: 'ai1-n2',
          tag: 'Nivel 2',
          title: 'Automatización fija',
          shortDesc: 'Disparador → Acción',
          detail:
            'Ejecuta tareas repetitivas sin intervención humana bajo una regla predefinida (ejemplo: enviar un recordatorio cada lunes a las 9:00).',
        },
        {
          id: 'ai1-n3',
          tag: 'Nivel 3',
          title: 'IA estrecha (Narrow AI)',
          shortDesc: 'Patrones en datos',
          detail:
            'Aprende regularidades estadísticas a partir de ejemplos para clasificar, transcribir, recomendar o redactar ante casos nuevos no escritos explícitamente.',
          highlight: true,
        },
        {
          id: 'ai1-n4',
          tag: 'Frontera',
          title: 'Criterio humano',
          shortDesc: 'Sentido y responsabilidad',
          detail:
            'Toda IA actual carece de conciencia, intención y juicio ético; la decisión final y la responsabilidad siguen siendo humanas.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'La diferencia entre un semáforo con reloj y un agente de tránsito atento',
      concept: 'Regla determinista vs. adaptación por patrones',
      everydayImage:
        'Un semáforo clásico cambia cada 45 segundos aunque la calle esté vacía; un sistema inteligente ajusta prioridades según el flujo observado.',
      explanation:
        'La programación clásica sigue un guion invariable, mientras que la IA estima probabilidades a partir de señales y ejemplos previos.',
      limitNote:
        'Límite de la analogía: a diferencia del agente humano, la IA no comprende por qué existe una emergencia ni siente empatía; solo evalúa patrones numéricos.',
    },
    guidedCase: {
      title: 'Diagnóstico en una biblioteca escolar',
      scenario: 'La coordinación quiere modernizar préstamos, recordatorios y búsqueda de libros.',
      wrongLabel: 'Confundir cualquier software con IA',
      wrongExample: 'Llamar «Inteligencia Artificial» a una tabla que calcula $5 MXN por cada día de retraso.',
      wrongWhy:
        'Ese cálculo es aritmética exacta basada en una regla fija; no requiere entrenamiento con datos.',
      rightLabel: 'Separar cada función según su naturaleza',
      rightExample:
        'Usar regla fija para multas, automatización para avisos por fecha y IA para recomendar lecturas según temas consultados.',
      rightWhy:
        'Permite elegir soluciones simples y confiables donde bastan reglas, reservando IA para tareas con ambigüedad.',
    },
    activity: {
      kind: 'classify',
      activityId: 'lab-au-ai-101-m1',
      title: 'Clasificador del entorno digital: ¿Regla fija, Automatización o IA?',
      instruction:
        'Analiza cada herramienta cotidiana y clasifícala según el mecanismo principal que utiliza.',
      categories: ['Regla / Automatización fija', 'Inteligencia Artificial'],
      items: [
        {
          id: 'ai1-c1',
          statement: 'Alarma del teléfono configurada para sonar de lunes a viernes a las 6:30 a. m.',
          correctCategory: 'Regla / Automatización fija',
          explanation: 'Compara la hora del reloj con un valor fijo programado por el usuario.',
        },
        {
          id: 'ai1-c2',
          statement: 'Traductor con cámara que lee un letrero callejero con tipografía inclinada.',
          correctCategory: 'Inteligencia Artificial',
          explanation: 'Combina visión por computadora y modelos lingüísticos entrenados con miles de ejemplos.',
        },
        {
          id: 'ai1-c3',
          statement: 'Filtro de correo que mueve a una carpeta todo mensaje que contenga la palabra «Factura».',
          correctCategory: 'Regla / Automatización fija',
          explanation: 'Aplica una coincidencia literal «si aparece X, mueve a Y» sin inferencia probabilística.',
        },
        {
          id: 'ai1-c4',
          statement: 'Detector de fraude bancario que alerta una compra atípica según tu historial de uso.',
          correctCategory: 'Inteligencia Artificial',
          explanation: 'Evalúa anomalías estadísticas frente a patrones históricos complejos de comportamiento.',
        },
      ],
    },
    visualSummary: [
      'Toda IA operativa hoy es especializada (Narrow AI), no consciente ni general.',
      'La automatización sigue reglas explícitas; la IA infiere patrones desde datos.',
      'La fluidez al escribir o hablar no equivale a comprensión real del mundo.',
    ],
    miniGlossary: [
      {
        term: 'IA estrecha (Narrow AI)',
        definition: 'Sistema diseñado para resolver una familia acotada de tareas mediante modelos entrenados.',
      },
      {
        term: 'Determinismo',
        definition: 'Propiedad de un programa que produce exactamente la misma salida ante la misma entrada.',
      },
      {
        term: 'Alfabetización en IA',
        definition: 'Capacidad de entender, evaluar y usar sistemas de IA de forma crítica y responsable.',
      },
    ],
    reflectionChallenge: {
      title: 'Auditoría rápida de tus aplicaciones diarias',
      prompt:
        'Anota 3 aplicaciones que uses hoy (mapas, mensajería, música o correo) y señala qué función dentro de cada una usa reglas fijas y cuál utiliza IA.',
      checklist: [
        'Identifiqué al menos un proceso basado en reglas fijas sin llamarlo IA.',
        'Reconocí qué datos alimentan la función que sí usa IA.',
        'Evalué qué riesgo existiría si esa función fallara.',
      ],
    },
  },

  {
    id: 'AU-AI-101::02_MODULO_2',
    courseCode: 'NX-AI-101',
    officialAuCode: 'AU-AI-101',
    moduleDocKey: '02_MODULO_2',
    moduleNumber: 2,
    moduleTitle: 'Datos, Algoritmos y Modelos: El Motor Técnico de la IA',
    pedagogicalType: 'Práctica guiada',
    moduleFocus:
      'Comprende cómo se transforman datos brutos en un modelo entrenado y por qué la calidad del conjunto de datos determina la confiabilidad del resultado.',
    visualSchema: {
      archetype: 'explorable_flow',
      title: 'Ciclo técnico: De los datos crudos a la inferencia en producción',
      subtitle: 'Explora cada fase del motor técnico de un modelo',
      caption: 'Si entran datos incompletos o sesgados, ningún algoritmo corrige por arte de magia esa base.',
      nodes: [
        {
          id: 'ai2-n1',
          tag: 'Fase 1',
          title: 'Recolección',
          shortDesc: 'Dataset representativo',
          detail: 'Se reúnen registros estructurados (tablas) o no estructurados (texto, audio, imagen) relevantes al problema.',
        },
        {
          id: 'ai2-n2',
          tag: 'Fase 2',
          title: 'Limpieza',
          shortDesc: 'Quitar ruido y sesgo',
          detail: 'Se corrigen duplicados, valores vacíos y etiquetas erróneas antes de entrenar («basura entra, basura sale»).',
          highlight: true,
        },
        {
          id: 'ai2-n3',
          tag: 'Fase 3',
          title: 'Entrenamiento',
          shortDesc: 'Ajuste de parámetros',
          detail: 'El algoritmo recorre miles de ejemplos y ajusta pesos internos para minimizar el error de predicción.',
        },
        {
          id: 'ai2-n4',
          tag: 'Fase 4',
          title: 'Evaluación',
          shortDesc: 'Prueba con datos nuevos',
          detail: 'Se mide el desempeño en un conjunto separado (test set) para comprobar que generaliza y no solo memoriza.',
          highlight: true,
        },
        {
          id: 'ai2-n5',
          tag: 'Fase 5',
          title: 'Inferencia',
          shortDesc: 'Predicción real',
          detail: 'El modelo ya congelado recibe entradas nuevas y genera predicciones monitoreadas continuamente.',
        },
      ],
    },
    analogy: {
      title: 'Estudiar con un banco de ejercicios mal resueltos vs. bien revisados',
      concept: 'Calidad de datos y sobreajuste (overfitting)',
      everydayImage:
        'Si un estudiante memoriza solo las respuestas de una guía vieja con errores de imprenta, fallará cuando cambien las preguntas del examen real.',
      explanation:
        'Un modelo entrenado con datos sucios reproduce esos errores, y si solo memoriza sus ejemplos de práctica falla ante casos nuevos.',
      limitNote:
        'Límite de la analogía: un humano puede notar contradicciones usando sentido común; un algoritmo optimiza una función matemática sin saber si la etiqueta original estaba equivocada.',
    },
    guidedCase: {
      title: 'Predicción de demanda en una cafetería universitaria',
      scenario: 'Se busca estimar cuántos vasos de café frío preparar cada día de la semana.',
      wrongLabel: 'Entrenar con datos incompletos y sin separación',
      wrongExample: 'Usar solo ventas de invierno y evaluar el modelo con los mismos días con los que se entrenó.',
      wrongWhy:
        'El modelo parecerá perfecto en prueba pero fallará drásticamente al llegar el calor o vacaciones escolares.',
      rightLabel: 'Preparar variables limpias y validar en semanas nuevas',
      rightExample:
        'Incluir clima, calendario escolar y día de la semana, limpiar tickets cancelados y probar en un mes reservado aparte.',
      rightWhy:
        'Asegura que el modelo capture relaciones útiles y demuestre precisión real fuera de la muestra de entrenamiento.',
    },
    activity: {
      kind: 'sequence',
      activityId: 'lab-au-ai-101-m2',
      title: 'Secuenciador del ciclo de vida de datos y modelos',
      instruction:
        'Ordena las 5 etapas técnicas desde la materia prima hasta el uso controlado del modelo.',
      steps: [
        { id: 'ai2-s1', text: 'Reunir un conjunto de datos pertinente y verificar si representa bien a todos los casos.' },
        { id: 'ai2-s2', text: 'Limpiar registros duplicados, errores de captura y datos faltantes.' },
        { id: 'ai2-s3', text: 'Dividir el dataset en entrenamiento y prueba antes de ajustar el algoritmo.' },
        { id: 'ai2-s4', text: 'Entrenar el modelo ajustando parámetros y medir su error sobre los datos de prueba.' },
        { id: 'ai2-s5', text: 'Desplegar en inferencia monitoreando desviaciones o degradación con el tiempo.' },
      ],
      successExplanation:
        'Correcto: dividir y limpiar antes de entrenar evita fugas de datos y garantiza una evaluación honesta de la generalización.',
      retryHint:
        'Revisa qué debe suceder antes de entrenar el algoritmo (limpieza y división) y qué valida que el modelo realmente generalice.',
    },
    visualSummary: [
      'Datos, algoritmo y modelo son piezas distintas: el algoritmo es el método; el modelo es el resultado entrenado.',
      'Limpiar datos y separar un conjunto de prueba evita el espejismo del sobreajuste.',
      'Un dataset sesgado genera predicciones sistemáticamente injustas o imprecisas.',
    ],
    miniGlossary: [
      {
        term: 'Dataset',
        definition: 'Conjunto organizado de ejemplos utilizado para entrenar, validar o probar un modelo.',
      },
      {
        term: 'Sobreajuste (Overfitting)',
        definition: 'Cuando un modelo memoriza el ruido de los datos de entrenamiento y falla con casos nuevos.',
      },
      {
        term: 'Inferencia',
        definition: 'Momento en que un modelo ya entrenado procesa una entrada nueva para emitir una predicción.',
      },
    ],
    reflectionChallenge: {
      title: 'Diseño de variables para un caso cotidiano',
      prompt:
        'Imagina que quieres predecir el tiempo de traslado a tu escuela o trabajo. Define 4 datos de entrada útiles y 1 posible fuente de error en esos datos.',
      checklist: [
        'Incluí al menos 4 variables medibles (hora, lluvia, ruta, día).',
        'Identifiqué qué dato podría estar incompleto o sesgado.',
        'Expliqué cómo comprobaría si la predicción funciona en días distintos.',
      ],
    },
  },

  {
    id: 'AU-AI-101::03_MODULO_3',
    courseCode: 'NX-AI-101',
    officialAuCode: 'AU-AI-101',
    moduleDocKey: '03_MODULO_3',
    moduleNumber: 3,
    moduleTitle: 'Aprendizaje Automático y Aprendizaje Profundo',
    pedagogicalType: 'Laboratorio de análisis',
    moduleFocus:
      'Relaciona aprendizaje supervisado, no supervisado, por refuerzo y redes neuronales profundas con el tipo de problema real que cada paradigma resuelve mejor.',
    visualSchema: {
      archetype: 'layered_architecture',
      title: 'Arquitectura concéntrica: IA → Machine Learning → Deep Learning',
      subtitle: 'Selecciona cada capa para distinguir sus requerimientos de datos y uso',
      caption: 'No todo problema requiere redes profundas: elegir el paradigma simple y adecuado ahorra recursos.',
      nodes: [
        {
          id: 'ai3-n1',
          tag: 'Supervisado',
          title: 'Aprende con etiquetas',
          shortDesc: 'Clasificación y regresión',
          detail:
            'Usa pares (entrada → respuesta correcta) para predecir categorías (spam/no spam) o cantidades (precio estimado).',
        },
        {
          id: 'ai3-n2',
          tag: 'No supervisado',
          title: 'Descubre agrupaciones',
          shortDesc: 'Clustering sin etiquetas',
          detail:
            'Explora datos sin respuestas previas para hallar segmentos naturales de usuarios o patrones ocultos.',
        },
        {
          id: 'ai3-n3',
          tag: 'Refuerzo',
          title: 'Prueba y recompensa',
          shortDesc: 'Agente en un entorno',
          detail:
            'Aprende una política de decisiones secuenciales maximizando recompensas acumuladas (juegos, robótica, control).',
        },
        {
          id: 'ai3-n4',
          tag: 'Deep Learning',
          title: 'Redes neuronales multicapa',
          shortDesc: 'Imagen, audio y lenguaje',
          detail:
            'Extrae representaciones jerárquicas automáticamente a partir de grandes volúmenes de datos no estructurados.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'Tres maneras distintas de aprender a clasificar frutas en un mercado',
      concept: 'Paradigmas de Machine Learning',
      everydayImage:
        'Aprender con tarjetas etiquetadas (supervisado), separar montones por color y forma sin saber sus nombres (no supervisado) o ajustar tu criterio según si el cliente queda satisfecho (refuerzo).',
      explanation:
        'Cada paradigma de aprendizaje automático responde a qué tipo de señal de guía está disponible en los datos.',
      limitNote:
        'Límite de la analogía: una red neuronal profunda no «ve» frutas ni sabores; transforma píxeles en matrices numéricas a través de múltiples capas matemáticas.',
    },
    guidedCase: {
      title: 'Selección de enfoque para una clínica y un comercio local',
      scenario: 'Dos equipos quieren usar IA sin desperdiciar tiempo ni presupuesto.',
      wrongLabel: 'Usar Deep Learning para cualquier tabla pequeña',
      wrongExample: 'Entrenar una red neuronal gigante con solo 120 filas de ventas en Excel.',
      wrongWhy:
        'Con pocos datos tabulares una red profunda sobreajusta rápido, consume cómputo innecesario y es difícil de explicar.',
      rightLabel: 'Alinear el paradigma al tipo de dato y objetivo',
      rightExample:
        'Regresión/clasificación supervisada simple para tablas pequeñas y redes profundas solo para voz, radiografías o texto complejo.',
      rightWhy:
        'Maximiza precisión, interpretabilidad y eficiencia según la naturaleza real del problema.',
    },
    activity: {
      kind: 'match_pairs',
      activityId: 'lab-au-ai-101-m3',
      title: 'Empareja cada paradigma de aprendizaje con su caso real',
      instruction:
        'Selecciona primero un paradigma a la izquierda y luego el escenario práctico que mejor le corresponde a la derecha.',
      leftHeading: 'Paradigma / Enfoque',
      rightHeading: 'Problema real aplicado',
      pairs: [
        {
          id: 'ai3-p1',
          left: 'Aprendizaje supervisado',
          right: 'Predecir si un correo es legítimo o phishing usando 50,000 mensajes ya etiquetados.',
          explanation: 'Dispone de ejemplos etiquetados previamente para aprender una frontera de clasificación.',
        },
        {
          id: 'ai3-p2',
          left: 'Aprendizaje no supervisado',
          right: 'Agrupar visitantes de una tienda en perfiles de comportamiento sin categorías previas.',
          explanation: 'Descubre segmentos naturales (clustering) sin etiquetas humanas iniciales.',
        },
        {
          id: 'ai3-p3',
          left: 'Aprendizaje por refuerzo',
          right: 'Entrenar un brazo robótico simulado que gana puntos al equilibrar un objeto sin tirarlo.',
          explanation: 'Aprende mediante interacción secuencial con el entorno y señales de recompensa/penalización.',
        },
        {
          id: 'ai3-p4',
          left: 'Aprendizaje profundo (Deep Learning)',
          right: 'Reconocer señales de tránsito en video en tiempo real bajo lluvia o poca luz.',
          explanation: 'Las redes neuronales profundas destacan procesando datos visuales complejos de alta dimensión.',
        },
      ],
    },
    visualSummary: [
      'Supervisado necesita etiquetas; no supervisado descubre grupos; refuerzo aprende por recompensas.',
      'Deep Learning es un subconjunto de Machine Learning basado en redes neuronales de muchas capas.',
      'El mejor modelo no es el más complejo, sino el más adecuado al volumen y formato de tus datos.',
    ],
    miniGlossary: [
      {
        term: 'Clustering (Agrupamiento)',
        definition: 'Técnica no supervisada que reúne elementos similares sin etiquetas previas.',
      },
      {
        term: 'Red neuronal profunda',
        definition: 'Modelo compuesto por múltiples capas matemáticas conectadas que extraen rasgos progresivos.',
      },
      {
        term: 'Etiqueta (Label)',
        definition: 'Valor o categoría correcta asociada a cada ejemplo en aprendizaje supervisado.',
      },
    ],
    reflectionChallenge: {
      title: 'Elige el paradigma para un reto de tu área',
      prompt:
        'Propón un problema de tu estudio o trabajo y justifica en 3 líneas si requiere aprendizaje supervisado, no supervisado o una regla simple sin IA.',
      checklist: [
        'Describí qué datos existen hoy realmente.',
        'Indiqué si contamos con ejemplos etiquetados o no.',
        'Justifiqué por qué ese enfoque es mejor que alternativas más complejas.',
      ],
    },
  },

  {
    id: 'AU-AI-101::04_MODULO_4',
    courseCode: 'NX-AI-101',
    officialAuCode: 'AU-AI-101',
    moduleDocKey: '04_MODULO_4',
    moduleNumber: 4,
    moduleTitle: 'Inteligencia Artificial Generativa y Modelos de Lenguaje',
    pedagogicalType: 'Laboratorio de análisis',
    moduleFocus:
      'Entiende cómo funcionan los tokens, la ventana de contexto y la predicción probabilística en modelos de lenguaje (LLM) para controlar sus salidas.',
    visualSchema: {
      archetype: 'explorable_flow',
      title: 'Por dentro de un Modelo de Lenguaje (LLM)',
      subtitle: 'Toca cada etapa para ver cómo se genera una respuesta palabra por palabra',
      caption: 'Los LLM predicen la continuación más probable según el contexto activo, no consultan una enciclopedia infalible.',
      nodes: [
        {
          id: 'ai4-n1',
          tag: 'Paso 1',
          title: 'Tokenización',
          shortDesc: 'Fragmentos de texto',
          detail: 'Divide el mensaje en unidades llamadas tokens (palabras, raíces o signos) convertidos en vectores numéricos.',
        },
        {
          id: 'ai4-n2',
          tag: 'Paso 2',
          title: 'Atención y contexto',
          shortDesc: 'Ventana activa',
          detail: 'El mecanismo Transformer pondera qué palabras anteriores son más relevantes para interpretar la intención actual.',
          highlight: true,
        },
        {
          id: 'ai4-n3',
          tag: 'Paso 3',
          title: 'Probabilidad de token',
          shortDesc: 'Siguiente fragmento',
          detail: 'Calcula una distribución de probabilidad sobre el vocabulario y selecciona el siguiente token según la temperatura.',
        },
        {
          id: 'ai4-n4',
          tag: 'Paso 4',
          title: 'Verificación humana',
          shortDesc: 'Contraste factual',
          detail: 'Como predice plausibilidad lingüística y no verdad absoluta, el usuario contrasta datos, cifras y referencias.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'Un autocompletador literario ultrapotente que solo recuerda lo que cabe en el pizarrón',
      concept: 'Predicción de siguiente token y ventana de contexto',
      everydayImage:
        'Un redactor veloz que continúa cualquier frase mirando únicamente las notas pegadas en un pizarrón de tamaño limitado.',
      explanation:
        'Cuando una conversación se alarga demasiado, los detalles antiguos salen de la ventana de contexto; además, si falta información en el pizarrón, tiende a rellenar con texto verosímil.',
      limitNote:
        'Límite de la analogía: el modelo no tiene memoria episódica humana ni conciencia de lo que desconoce, salvo cuando se le da contexto explícito o búsqueda externa.',
    },
    guidedCase: {
      title: 'Resumir un reglamento escolar largo con un LLM',
      scenario: 'Debes extraer los 5 requisitos de inscripción de un PDF institucional de 4 páginas.',
      wrongLabel: 'Preguntar de memoria al modelo sin darle el documento',
      wrongExample: '«Dime los requisitos exactos y fechas de inscripción de la Preparatoria X para este año.»',
      wrongWhy:
        'El modelo puede responder con datos desactualizados o mezclar requisitos genéricos de otras escuelas.',
      rightLabel: 'Anclar la respuesta al texto real en la ventana de contexto',
      rightExample:
        'Pegar el fragmento oficial y pedir: «Extrae únicamente los requisitos que aparecen en este texto; si falta un dato, indica "No mencionado"».',
      rightWhy:
        'Reduce drásticamente las invenciones al limitar la generación a evidencia presente en el contexto.',
    },
    activity: {
      kind: 'before_after',
      activityId: 'lab-au-ai-101-m4',
      title: 'Antes y después: Controla la precisión de un modelo de lenguaje',
      instruction:
        'Revisa esta consulta deficiente hecha a un LLM y selecciona los 3 ajustes esenciales que mejoran su precisión y reducen alucinaciones.',
      beforeTitle: 'Consulta inicial (propensa a invención)',
      beforeContent:
        '«Dame todos los datos oficiales de becas educativas en mi ciudad con montos exactos, teléfonos y requisitos actualizados.»',
      improvements: [
        {
          id: 'ai4-i1',
          label: 'Proporcionar el texto o convocatoria oficial directamente en el contexto del mensaje.',
          isEssential: true,
          feedback: 'Esencial: anclar el LLM a un documento real evita que rellene vacíos con datos inventados.',
        },
        {
          id: 'ai4-i2',
          label: 'Indicar explícitamente que responda «No consta en el texto» si algún dato falta.',
          isEssential: true,
          feedback: 'Esencial: da al modelo una salida válida ante la incertidumbre en lugar de fabricar cifras.',
        },
        {
          id: 'ai4-i3',
          label: 'Escribir toda la pregunta en letras mayúsculas para obligar al modelo a no equivocarse.',
          isEssential: false,
          feedback: 'No sirve: las mayúsculas no activan verificación factual ni cambian el conocimiento del modelo.',
        },
        {
          id: 'ai4-i4',
          label: 'Pedir la salida en tabla estructurada (Requisito | Documento | Fecha) para verificar más fácil.',
          isEssential: true,
          feedback: 'Esencial: un formato estructurado facilita auditar cada campo contra la fuente original.',
        },
      ],
      afterTitle: 'Consulta mejorada y anclada a contexto',
      afterContent:
        '«Con base únicamente en el texto de la convocatoria pegado abajo, crea una tabla con columnas: Requisito, Documento y Fecha límite. Si algún campo no aparece en el texto, escribe "No especificado en la fuente".»',
      takeaway:
        'Anclar contexto + permitir decir «no sé» + exigir formato verificable convierte al LLM en una herramienta mucho más confiable.',
    },
    visualSummary: [
      'Los modelos de lenguaje procesan tokens, no conceptos vividos.',
      'La ventana de contexto determina qué información tiene presente el modelo al responder.',
      'Anclar la consulta a fuentes proporcionadas reduce drásticamente las alucinaciones.',
    ],
    miniGlossary: [
      {
        term: 'Token',
        definition: 'Unidad básica de texto (palabra, subpalabra o símbolo) con la que operan los modelos de lenguaje.',
      },
      {
        term: 'Ventana de contexto',
        definition: 'Cantidad máxima de tokens que el modelo puede considerar simultáneamente en una interacción.',
      },
      {
        term: 'Temperatura',
        definition: 'Parámetro que controla cuán conservadora o variada es la selección del siguiente token.',
      },
    ],
    reflectionChallenge: {
      title: 'Prueba de anclaje con un texto breve',
      prompt:
        'Toma un aviso oficial corto (de tu escuela, comunidad o trabajo) y redacta una instrucción que pida extraer 3 puntos clave sin añadir información externa.',
      checklist: [
        'Incluí la frase de restricción para usar solo el texto pegado.',
        'Indiqué qué debe responder el modelo si un dato no aparece.',
        'Comprobé manualmente cada dato extraído frente al aviso original.',
      ],
    },
  },

  {
    id: 'AU-AI-101::05_MODULO_5',
    courseCode: 'NX-AI-101',
    officialAuCode: 'AU-AI-101',
    moduleDocKey: '05_MODULO_5',
    moduleNumber: 5,
    moduleTitle: 'Ingeniería de Instrucciones (Prompts) y Aplicaciones Prácticas',
    pedagogicalType: 'Taller de construcción',
    moduleFocus:
      'Construye instrucciones estructuradas con rol, contexto, tarea, restricciones, delimitadores y formato para obtener resultados útiles en menos iteraciones.',
    visualSchema: {
      archetype: 'canvas_grid',
      title: 'Anatomía modular de un prompt efectivo (Marco R-C-T-R-F)',
      subtitle: 'Inspecciona cada pieza para diseñar instrucciones precisas',
      caption: 'No siempre necesitas los 5 elementos, pero omitir contexto y formato es la causa #1 de respuestas genéricas.',
      nodes: [
        {
          id: 'ai5-n1',
          tag: '1. Rol',
          title: 'Perspectiva y tono',
          shortDesc: 'Quién responde',
          detail: 'Sitúa el vocabulario y enfoque (ej. tutor paciente de preparatoria, revisor de estilo editorial).',
        },
        {
          id: 'ai5-n2',
          tag: '2. Contexto',
          title: 'Audiencia y situación',
          shortDesc: 'Para qué sirve',
          detail: 'Aclara nivel del lector, objetivo real y datos base delimitados con comillas o etiquetas.',
          highlight: true,
        },
        {
          id: 'ai5-n3',
          tag: '3. Tarea',
          title: 'Verbo de acción claro',
          shortDesc: 'Qué producir',
          detail: 'Resume, compara, corrige claridad, genera preguntas de práctica o detecta contradicciones.',
        },
        {
          id: 'ai5-n4',
          tag: '4. Restricciones',
          title: 'Límites explícitos',
          shortDesc: 'Qué evitar',
          detail: 'Extensión máxima, idioma, tono, prohibición de inventar datos o usar tecnicismos sin explicar.',
          highlight: true,
        },
        {
          id: 'ai5-n5',
          tag: '5. Formato',
          title: 'Estructura de salida',
          shortDesc: 'Cómo entregarlo',
          detail: 'Tabla de 3 columnas, lista numerada, guion breve o checklist listo para revisar.',
        },
      ],
    },
    analogy: {
      title: 'Encargar un plano a un carpintero con medidas exactas vs. decir «hazme una mesa bonita»',
      concept: 'Especificación de instrucciones (Prompting)',
      everydayImage:
        'Si indicas medidas, madera, uso y presupuesto, el primer boceto llega casi listo; si solo dices «una mesa», habrá que corregir cinco veces.',
      explanation:
        'Cuanto más claro sea el criterio de éxito en tu prompt, menos ambigüedad queda al azar.',
      limitNote:
        'Límite de la analogía: el carpintero detecta si una medida es físicamente imposible; un chat de IA puede obedecer instrucciones contradictorias sin advertirlo.',
    },
    guidedCase: {
      title: 'Preparar una guía de estudio de biología sin perder tiempo',
      scenario: 'Un estudiante necesita repasar respiración celular en 20 minutos.',
      wrongLabel: 'Prompt de una sola línea',
      wrongExample: '«Explícame la respiración celular.»',
      wrongWhy:
        'Produce un bloque largo y genérico lleno de términos universitarios que no se ajusta al nivel ni al tiempo disponible.',
      rightLabel: 'Prompt estructurado e iterativo',
      rightExample:
        '«Actúa como tutor de biología de preparatoria. Explica la respiración celular en 4 pasos breves (máx. 160 palabras), añade una analogía cotidiana y termina con 3 preguntas de autoevaluación sin mostrar todavía las respuestas.»',
      rightWhy:
        'Controla nivel, extensión, recurso pedagógico y formato activo de repaso.',
    },
    activity: {
      kind: 'builder',
      activityId: 'lab-au-ai-101-m5',
      title: 'Laboratorio constructor de prompts profesionales',
      instruction:
        'Selecciona una opción para cada bloque y observa cómo cambia la calidad de la instrucción generada.',
      outputLabel: 'Prompt ensamblado',
      slots: [
        {
          id: 'ai5-slot-ctx',
          label: '1. Contexto y audiencia',
          options: [
            {
              id: 'ai5-ctx-weak',
              label: 'Sin audiencia definida',
              snippet: 'Explícame este tema.',
              quality: 'weak',
              feedback: 'Sin definir a quién va dirigido, el tono puede resultar demasiado infantil o excesivamente técnico.',
            },
            {
              id: 'ai5-ctx-strong',
              label: 'Audiencia y propósito claros',
              snippet:
                'Actúa como asesor de comunicación clara. Voy a enviar un aviso a 25 vecinos sobre una junta de mantenimiento del agua.',
              quality: 'strong',
              feedback: 'Excelente: define rol, destinatarios y situación real.',
            },
          ],
        },
        {
          id: 'ai5-slot-task',
          label: '2. Tarea con delimitadores',
          options: [
            {
              id: 'ai5-task-weak',
              label: 'Petición vaga',
              snippet: 'Mejóralo y ponlo más profesional.',
              quality: 'weak',
              feedback: '«Más profesional» es subjetivo y no separa tus notas de la instrucción.',
            },
            {
              id: 'ai5-task-strong',
              label: 'Tarea específica delimitada',
              snippet:
                'Reescribe el borrador entre <<< >>> para que sea cordial, breve y deje claros fecha, hora y lugar.',
              quality: 'strong',
              feedback: 'Excelente: los delimitadores evitan que el modelo confunda el borrador con órdenes nuevas.',
            },
          ],
        },
        {
          id: 'ai5-slot-fmt',
          label: '3. Restricción y formato',
          options: [
            {
              id: 'ai5-fmt-weak',
              label: 'Sin límite de extensión',
              snippet: 'Escribe todo lo que consideres necesario.',
              quality: 'weak',
              feedback: 'Suele generar mensajes largos que nadie lee en WhatsApp o cartelera.',
            },
            {
              id: 'ai5-fmt-strong',
              label: 'Extensión y estructura medibles',
              snippet:
                'Máximo 90 palabras, sin inventar horarios no incluidos, entregado en 1 mensaje listo para WhatsApp + 3 viñetas clave.',
              quality: 'strong',
              feedback: 'Excelente: facilita copiar, verificar y enviar sin editar párrafos innecesarios.',
            },
          ],
        },
      ],
      strongSynthesisNote:
        'Tu prompt combina rol, audiencia, delimitadores, restricción anti-invención y formato listo para verificar.',
      rubricCriteria: [
        'Aclara quién leerá el resultado y con qué objetivo.',
        'Delimita el texto fuente y prohíbe inventar datos faltantes.',
        'Define extensión y formato verificable en la primera lectura.',
      ],
    },
    visualSummary: [
      'Un buen prompt reduce ambigüedad mediante rol, contexto, tarea, restricciones y formato.',
      'Los delimitadores (<<< >>> o etiquetas) separan instrucciones del texto a procesar.',
      'Iterar pidiendo ajustes concretos funciona mejor que esperar perfección al primer intento.',
    ],
    miniGlossary: [
      {
        term: 'Delimitador',
        definition: 'Marca visual (comillas triples, etiquetas) que separa el texto de entrada de las instrucciones.',
      },
      {
        term: 'Iteración de prompt',
        definition: 'Refinamiento progresivo de una instrucción a partir de lo que salió bien o faltó en el primer borrador.',
      },
      {
        term: 'Few-shot prompting',
        definition: 'Incluir 1 a 3 ejemplos del estilo o estructura deseada dentro de la propia instrucción.',
      },
    ],
    reflectionChallenge: {
      title: 'Convierte una petición diaria en plantilla reutilizable',
      prompt:
        'Elige una tarea que repitas cada semana (resumir apuntes, redactar correos o planear tareas) y redacta tu propia plantilla de prompt con espacios entre [corchetes].',
      checklist: [
        'Incluye contexto, tarea y formato fijo.',
        'No contiene datos privados fijos en la plantilla.',
        'Especifica extensión máxima o criterios de claridad.',
      ],
    },
  },

  {
    id: 'AU-AI-101::06_MODULO_6',
    courseCode: 'NX-AI-101',
    officialAuCode: 'AU-AI-101',
    moduleDocKey: '06_MODULO_6',
    moduleNumber: 6,
    moduleTitle: 'Limitaciones, Ética, Privacidad y Uso Responsable',
    pedagogicalType: 'Laboratorio de análisis',
    moduleFocus:
      'Aplica protocolos concretos de verificación factual, protección de datos personales y transparencia ética antes de entregar cualquier trabajo asistido con IA.',
    visualSchema: {
      archetype: 'funnel_pyramid',
      title: 'Filtro de control responsable antes de publicar o entregar',
      subtitle: 'Revisa los 4 filtros obligatorios en orden de prioridad',
      caption: 'Ninguna herramienta compensa una filtración de privacidad ni una cita académica inventada.',
      nodes: [
        {
          id: 'ai6-n1',
          tag: 'Filtro 1 · Privacidad',
          title: 'Cero datos sensibles',
          shortDesc: 'Anonimizar antes de pegar',
          detail: 'Nunca ingreses CURP, RFC, contraseñas, datos médicos, bancarios o nombres de terceros en chats públicos.',
          highlight: true,
        },
        {
          id: 'ai6-n2',
          tag: 'Filtro 2 · Veracidad',
          title: 'Comprobar hechos y citas',
          shortDesc: 'Fuentes primarias',
          detail: 'Abre y valida cada estadística, fecha, ley o autor sugerido por la IA antes de citarlo.',
        },
        {
          id: 'ai6-n3',
          tag: 'Filtro 3 · Sesgos',
          title: 'Revisar equidad y tono',
          shortDesc: 'Detectar estereotipos',
          detail: 'Verifica que la respuesta no reproduzca generalizaciones injustas por género, edad, origen o condición.',
        },
        {
          id: 'ai6-n4',
          tag: 'Filtro 4 · Autoría',
          title: 'Transparencia y criterio',
          shortDesc: 'Responsabilidad humana',
          detail: 'Asume la edición final y respeta las políticas escolares o laborales sobre declaración de uso de IA.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'Revisar un contrato traducido por un pasante antes de firmarlo con tu nombre',
      concept: 'Supervisión humana y rendición de cuentas',
      everydayImage:
        'Aunque un asistente prepare un borrador rápido, quien firma el documento responde legal y éticamente por cada cláusula.',
      explanation:
        'Usar IA no transfiere la responsabilidad: toda cifra errónea, plagio o dato privado expuesto recae sobre quien entrega el material.',
      limitNote:
        'Límite de la analogía: un pasante puede admitir cuándo inventó o no encontró un dato; un modelo de lenguaje suele redactar errores con total seguridad estilística.',
    },
    guidedCase: {
      title: 'Análisis de encuestas escolares con apoyo de IA',
      scenario: 'Un docente quiere agrupar comentarios abiertos de 40 estudiantes para mejorar su clase.',
      wrongLabel: 'Pegar la hoja completa con nombres y correos',
      wrongExample: 'Subir el archivo original con nombre completo, matrícula, correo y comentarios personales a un chat gratuito.',
      wrongWhy:
        'Expone datos personales de menores o terceros sin consentimiento ni necesidad técnica.',
      rightLabel: 'Anonimizar previamente y conservar solo el texto útil',
      rightExample:
        'Eliminar columnas de nombre, matrícula y correo, asignar IDs genéricos (E01–E40) y pedir categorización temática para revisar manualmente.',
      rightWhy:
        'Protege íntegramente la privacidad mientras aprovecha la IA para agilizar el análisis cualitativo.',
    },
    activity: {
      kind: 'spot_error',
      activityId: 'lab-au-ai-101-m6',
      title: 'Auditoría ética y de privacidad: Detecta el fallo crítico',
      instruction:
        'Lee este caso de uso en un pequeño consultorio comunitario y señala la acción que representa el mayor riesgo ético y de privacidad.',
      artifactTitle: 'Reporte de flujo de trabajo propuesto por un colaborador',
      artifactExcerpt:
        '«1) Usamos un chat público de IA para redactar una guía general sobre hidratación. 2) Pegamos el historial médico completo con nombre y teléfono de 12 pacientes para que la IA resuma cada expediente y sugiera diagnósticos. 3) Editamos el folleto de hidratación revisando las recomendaciones de la OMS.»',
      options: [
        {
          id: 'ai6-e1',
          label: 'Usar IA para redactar un borrador inicial de consejos generales de hidratación.',
          isError: false,
          explanation: 'Crear borradores educativos generales sin datos privados es un apoyo válido si luego se verifican.',
        },
        {
          id: 'ai6-e2',
          label: 'Pegar expedientes médicos con nombres y teléfonos en un chat público para pedir diagnósticos.',
          isError: true,
          explanation:
            '¡Correcto! Es un doble error grave: expone datos personales sensibles de salud sin resguardo y delega decisiones clínicas de alto riesgo a una herramienta no autorizada.',
        },
        {
          id: 'ai6-e3',
          label: 'Contrastar las recomendaciones del folleto con guías oficiales de la OMS.',
          isError: false,
          explanation: 'Contrastar contra fuentes primarias confiables es justamente la práctica recomendada.',
        },
      ],
    },
    visualSummary: [
      'Anonimiza siempre antes de compartir información con servicios externos de IA.',
      'Una respuesta redactada con tono seguro puede contener citas o datos fabricados.',
      'Nunca delegues decisiones médicas, legales o de evaluación crítica sin supervisión experta.',
    ],
    miniGlossary: [
      {
        term: 'Alucinación',
        definition: 'Contenido plausible pero falso o inventado generado por un modelo de IA.',
      },
      {
        term: 'Sesgo algorítmico',
        definition: 'Desviación sistemática en los resultados de un modelo heredada de datos o diseños desequilibrados.',
      },
      {
        term: 'Anonimización',
        definition: 'Proceso de eliminar o sustituir identificadores personales para que una persona no pueda ser identificada.',
      },
    ],
    reflectionChallenge: {
      title: 'Tu código personal de uso responsable de IA',
      prompt:
        'Redacta 3 reglas propias que aplicarás desde hoy en tus estudios o trabajo (una sobre privacidad, una sobre verificación y una sobre transparencia).',
      checklist: [
        'Definí qué datos jamás pegaré en herramientas públicas.',
        'Establecí cómo verificaré hechos, cifras y fuentes.',
        'Aclaré cómo mantendré mi voz y criterio en cada trabajo.',
      ],
    },
  },

];
