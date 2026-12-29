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
        'Aclaré cómo mantendré mi voz y criterio en cada entregable.',
      ],
    },
  },

  // =========================================================================
  // AU-ED-101 — Técnicas de Estudio y Aprendizaje Efectivo (6 módulos)
  // =========================================================================
  {
    id: 'AU-ED-101::01_MODULO_1',
    courseCode: 'NX-ED-101',
    officialAuCode: 'AU-ED-101',
    moduleDocKey: '01_MODULO_1',
    moduleNumber: 1,
    moduleTitle: 'Fundamentos del Aprendizaje, la Memoria y el Tiempo de Estudio',
    pedagogicalType: 'Laboratorio de análisis',
    moduleFocus:
      'Comprende los límites de la memoria de trabajo y la carga cognitiva para proteger tu atención y evitar la falsa productividad de la multitarea.',
    visualSchema: {
      archetype: 'layered_architecture',
      title: 'Arquitectura cognitiva del aprendizaje: Atención → Memoria de trabajo → Largo plazo',
      subtitle: 'Haz clic en cada bloque para ver dónde ocurren los cuellos de botella',
      caption: 'La memoria de trabajo es pequeña: cada notificación desplaza información recién estudiada.',
      nodes: [
        {
          id: 'ed1-n1',
          tag: 'Entrada',
          title: 'Atención selectiva',
          shortDesc: 'Filtro de estímulos',
          detail: 'Sin atención sostenida los conceptos ni siquiera entran a procesamiento profundo; cambiar de app tiene costo de re-enfoque.',
        },
        {
          id: 'ed1-n2',
          tag: 'Cuello de botella',
          title: 'Memoria de trabajo',
          shortDesc: 'Capacidad limitada',
          detail: 'Solo manipula pocos elementos a la vez; dividir tareas complejas en bloques cortos evita saturarla.',
          highlight: true,
        },
        {
          id: 'ed1-n3',
          tag: 'Riesgo',
          title: 'Carga extrínseca',
          shortDesc: 'Ruido y distracción',
          detail: 'Mensajes, desorden visual y saltar entre pestañas consumen recursos mentales que deberían ir al tema.',
        },
        {
          id: 'ed1-n4',
          tag: 'Consolidación',
          title: 'Memoria a largo plazo',
          shortDesc: 'Esquemas duraderos',
          detail: 'Se fortalece cuando organizas ideas con significado, practicas recuperarlas y duermes bien entre sesiones.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'Intentar armar un rompecabezas en una mesita diminuta mientras alguien tira piezas nuevas cada minuto',
      concept: 'Capacidad limitada de la memoria de trabajo',
      everydayImage:
        'Si tu mesa solo soporta 5 piezas a la vez y cada dos minutos te interrumpen con mensajes, pierdes el orden que ya llevabas.',
      explanation:
        'Estudiar con el celular en la mano multiplica el tiempo necesario para comprender lo mismo porque obliga a reconstruir el hilo mental una y otra vez.',
      limitNote:
        'Límite de la analogía: a diferencia de una mesa física, la memoria humana sí amplía su rendimiento cuando agrupa información en esquemas previos (chunking).',
    },
    guidedCase: {
      title: 'Sesión nocturna de 3 horas vs. dos bloques enfocados de 40 minutos',
      scenario: 'Mateo debe preparar un capítulo extenso de fisiología para el viernes.',
      wrongLabel: 'Maratón con interrupciones',
      wrongExample: 'Sentarse 3 horas seguidas con 4 redes sociales abiertas y televisión de fondo.',
      wrongWhy:
        'La fatiga y el cambio de contexto disparan la carga extrínseca: siente que estudió mucho pero recuerda muy poco.',
      rightLabel: 'Bloques cortos sin distracciones',
      rightExample:
        'Dejar el teléfono en otra habitación, definir meta puntual por bloque de 35–40 min y tomar 10 min de descanso real sin pantalla.',
      rightWhy:
        'Protege la memoria de trabajo y permite consolidar mejor en menos tiempo total.',
    },
    activity: {
      kind: 'spot_error',
      activityId: 'lab-au-ed-101-m1',
      title: 'Diagnóstico de carga cognitiva: Encuentra el saboteador del estudio',
      instruction:
        'Analiza el plan de estudio de Laura e identifica qué elemento sabotea directamente su memoria de trabajo.',
      artifactTitle: 'Bitácora semanal de estudio de Laura',
      artifactExcerpt:
        '«Estudio 50 minutos cada martes y jueves en un escritorio iluminado. Antes de empezar anoto mi meta del día. Mientras leo el texto técnico, mantengo abierto WhatsApp Web y respondo mensajes cada 4 minutos para no atrasarme. Al terminar, cierro el cuaderno y duermo 8 horas.»',
      options: [
        {
          id: 'ed1-e1',
          label: 'Definir una meta concreta antes de empezar el bloque de 50 minutos.',
          isError: false,
          explanation: 'Tener meta concreta orienta la atención y reduce la carga mental innecesaria.',
        },
        {
          id: 'ed1-e2',
          label: 'Responder mensajes de WhatsApp cada 4 minutos mientras lee un texto técnico.',
          isError: true,
          explanation:
            '¡Exacto! El cambio constante de tarea («task switching») vacía la memoria de trabajo e impide construir esquemas profundos.',
        },
        {
          id: 'ed1-e3',
          label: 'Dormir 8 horas después de sus sesiones de estudio.',
          isError: false,
          explanation: 'El sueño adecuado es un aliado directo de la consolidación de la memoria.',
        },
      ],
    },
    visualSummary: [
      'La atención es la puerta de entrada; la multitarea destruye la profundidad del aprendizaje.',
      'La memoria de trabajo tiene capacidad muy limitada: divide temas complejos en bloques manejables.',
      'El descanso y el sueño consolidan lo que trabajaste con foco.',
    ],
    miniGlossary: [
      {
        term: 'Memoria de trabajo',
        definition: 'Sistema temporal donde mantienes y procesas activamente información mientras piensas.',
      },
      {
        term: 'Carga cognitiva extrínseca',
        definition: 'Esfuerzo mental desperdiciado por distracciones o materiales desordenados que no ayudan a aprender.',
      },
      {
        term: 'Residuo atencional',
        definition: 'Parte de tu atención que sigue enganchada a una distracción minutos después de volver al estudio.',
      },
    ],
    reflectionChallenge: {
      title: 'Diseño de entorno libre de fricción',
      prompt:
        'Antes de tu próxima sesión de 30 minutos, aplica 3 cambios físicos o digitales para eliminar distracciones y registra cuánto avanzaste.',
      checklist: [
        'Dejé el teléfono fuera del alcance visual o en modo No Molestar.',
        'Cerré pestañas no relacionadas con la meta del bloque.',
        'Definí un entregable pequeño verificable para esos 30 minutos.',
      ],
    },
  },

  {
    id: 'AU-ED-101::02_MODULO_2',
    courseCode: 'NX-ED-101',
    officialAuCode: 'AU-ED-101',
    moduleDocKey: '02_MODULO_2',
    moduleNumber: 2,
    moduleTitle: 'Práctica de Recuperación y Aprendizaje Espaciado',
    pedagogicalType: 'Actividad formativa',
    moduleFocus:
      'Sustituye la relectura pasiva por recuperación activa sin apuntes y repasos espaciados para vencer la curva del olvido.',
    visualSchema: {
      archetype: 'curve_timeline',
      title: 'Curva de retención con repasos espaciados (Día 1 → 3 → 7 → 14)',
      subtitle: 'Inspecciona cada punto de recuperación para ver cómo se estabiliza la memoria',
      caption: 'El pequeño esfuerzo de recordar justo antes de olvidar fortalece más el recuerdo que releer 5 veces seguidas.',
      nodes: [
        {
          id: 'ed2-n1',
          tag: 'Día 1 · 100%',
          title: 'Primer contacto + cierre activo',
          shortDesc: 'Cierra el libro y evoca',
          detail: 'Al terminar la clase o lectura, escribe de memoria 3 ideas clave sin ver tus notas.',
        },
        {
          id: 'ed2-n2',
          tag: 'Día 3 · Repaso 1',
          title: 'Recuperación temprana',
          shortDesc: 'Detectar lagunas',
          detail: 'Responde preguntas breves o flashcards; solo relee aquello que no lograste recordar.',
          highlight: true,
        },
        {
          id: 'ed2-n3',
          tag: 'Día 7 · Repaso 2',
          title: 'Consolidación media',
          shortDesc: 'Mezclar temas (interleaving)',
          detail: 'Alterna preguntas de este tema con temas previos para entrenar discriminación entre conceptos.',
        },
        {
          id: 'ed2-n4',
          tag: 'Día 14 · Repaso 3',
          title: 'Retención estable',
          shortDesc: 'Explicación autónoma',
          detail: 'Explica el tema en voz alta o resuelve un caso nuevo sin consultar apuntes.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'Cruzar un sendero en el bosque varias semanas seguidas vs. caminarlo 10 veces un solo día',
      concept: 'Efecto del espaciado y práctica de recuperación',
      everydayImage:
        'Un camino se vuelve claro y duradero cuando vuelves a recorrerlo en días distintos, no cuando das vueltas en círculo una sola tarde.',
      explanation:
        'Cada intento de recuperar un concepto desde tu memoria (sin mirar) refuerza la ruta de acceso y hace visible qué parte aún está borrosa.',
      limitNote:
        'Límite de la analogía: recordar datos sueltos sin comprender su sentido sirve poco; la recuperación funciona mejor cuando pregunta «por qué» y «cómo se aplica».',
    },
    guidedCase: {
      title: 'Preparar un examen parcial con 12 días de anticipación',
      scenario: 'Tienes 4 temas teóricos que evaluar dentro de dos semanas.',
      wrongLabel: 'Estudio masivo y relectura pasiva',
      wrongExample: 'Subrayar con 4 colores y releer todo el cuaderno la noche antes del examen.',
      wrongWhy:
        'Genera ilusión de competencia: reconoces las frases al verlas, pero al enfrentarte a la hoja en blanco no logras evocarlas.',
      rightLabel: 'Calendario espaciado con tarjetas y hoja en blanco',
      rightExample:
        'Estudiar 25 minutos en días alternos cerrando el libro para responder 5 preguntas propias y revisar únicamente los fallos.',
      rightWhy:
        'Convierte cada sesión en una prueba de bajo riesgo que multiplica la retención real el día del examen.',
    },
    activity: {
      kind: 'flashcards',
      activityId: 'lab-au-ed-101-m2',
      title: 'Baraja de práctica de recuperación activa',
      instruction:
        'Intenta formular tu respuesta mentalmente ANTES de girar cada tarjeta, y marca si la recordaste con claridad o necesitas repasarla.',
      cards: [
        {
          id: 'ed2-f1',
          front: '¿Por qué releer un tema varias veces seguidas engaña al estudiante?',
          hint: 'Recuerda el fenómeno de familiaridad visual.',
          back: 'Crea «ilusión de competencia»: el cerebro confunde reconocer el texto al verlo con ser capaz de recuperarlo sin apoyo.',
        },
        {
          id: 'ed2-f2',
          front: '¿Cuál es el mejor momento para hacer un repaso espaciado?',
          hint: 'Piensa en «dificultad deseable».',
          back: 'Justo cuando empieza a costar un poco recordar (ej. días 1, 3, 7 y 14), porque el esfuerzo de evocación consolida la huella de memoria.',
        },
        {
          id: 'ed2-f3',
          front: '¿Qué debes hacer inmediatamente después de fallar una pregunta de autoevaluación?',
          hint: 'El error es información útil.',
          back: 'Consultar la fuente para corregir el concepto específico, explicarlo con tus palabras y volver a preguntártelo en la siguiente sesión.',
        },
        {
          id: 'ed2-f4',
          front: '¿En qué consiste el «brain dump» o descarga en hoja en blanco?',
          hint: 'Requiere cerrar los apuntes primero.',
          back: 'Escribir durante 5 minutos todo lo que recuerdas de un tema sin mirar notas y luego contrastar contra el material para detectar vacíos.',
        },
      ],
    },
    visualSummary: [
      'Recuperar información sin mirar produce mucho más aprendizaje que releer.',
      'Espaciar sesiones en varios días vence la curva del olvido con menos fatiga.',
      'Fallar durante la práctica es valioso: revela exactamente qué reforzar antes del examen.',
    ],
    miniGlossary: [
      {
        term: 'Ilusión de competencia',
        definition: 'Creencia errónea de dominar un tema solo porque resulta familiar al releerlo.',
      },
      {
        term: 'Práctica de recuperación',
        definition: 'Estrategia de traer activamente información desde la memoria sin consultar las notas.',
      },
      {
        term: 'Dificultad deseable',
        definition: 'Nivel moderado de esfuerzo mental al practicar que acelera la retención a largo plazo.',
      },
    ],
    reflectionChallenge: {
      title: 'Reto de 5 minutos en hoja en blanco',
      prompt:
        'Cierra esta pantalla durante 3 minutos y escribe en papel las 3 ideas centrales del Módulo 2. Luego compáralas con el resumen visual.',
      checklist: [
        'Escribí sin mirar la pantalla ni mis notas.',
        'Identifiqué al menos un detalle que olvidé o expliqué de forma incompleta.',
        'Agendé mi primer repaso de 10 minutos para dentro de 2 o 3 días.',
      ],
    },
  },

  {
    id: 'AU-ED-101::03_MODULO_3',
    courseCode: 'NX-ED-101',
    officialAuCode: 'AU-ED-101',
    moduleDocKey: '03_MODULO_3',
    moduleNumber: 3,
    moduleTitle: 'Elaboración, Comprensión Profunda y Conexión de Ideas',
    pedagogicalType: 'Práctica guiada',
    moduleFocus:
      'Conecta conceptos nuevos con lo que ya sabes mediante interrogación elaborativa, autoexplicación, ejemplos concretos y codificación dual.',
    visualSchema: {
      archetype: 'canvas_grid',
      title: 'Cuatro puentes de comprensión profunda',
      subtitle: 'Toca cada estrategia para ver cómo transforma datos sueltos en conocimiento transferible',
      caption: 'Aprender de verdad significa poder explicar un concepto con palabras propias y aplicarlo a casos nuevos.',
      nodes: [
        {
          id: 'ed3-n1',
          tag: 'Puente 1',
          title: 'Interrogación elaborativa',
          shortDesc: 'Preguntar «¿por qué?»',
          detail: 'Cuestiona por qué funciona una regla o fenómeno y en qué condiciones cambia.',
          highlight: true,
        },
        {
          id: 'ed3-n2',
          tag: 'Puente 2',
          title: 'Autoexplicación',
          shortDesc: 'Enseñarlo en voz sencilla',
          detail: 'Traduce el concepto técnico a un lenguaje claro como si lo explicaras a alguien que empieza desde cero.',
        },
        {
          id: 'ed3-n3',
          tag: 'Puente 3',
          title: 'Ejemplos concretos',
          shortDesc: 'De lo abstracto a lo real',
          detail: 'Asocia cada principio teórico con dos ejemplos distintos de la vida cotidiana o profesional.',
        },
        {
          id: 'ed3-n4',
          tag: 'Puente 4',
          title: 'Codificación dual',
          shortDesc: 'Texto + esquema visual',
          detail: 'Combina explicación verbal breve con un diagrama, mapa conceptual o línea de tiempo propia.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'Guardar libros con índice y etiquetas cruzadas vs. apilarlos sueltos en una caja',
      concept: 'Redes semánticas y elaboración',
      everydayImage:
        'Cuando conectas un libro nuevo con otros temas que ya conoces, puedes encontrarlo desde múltiples rutas distintas.',
      explanation:
        'Memorizar definiciones aisladas falla en cuanto cambian el enunciado; conectarlas con ejemplos, causas y esquemas crea múltiples ganchos de memoria.',
      limitNote:
        'Límite de la analogía: las conexiones deben ser conceptualmente correctas; inventar analogías forzadas sin comprobar la teoría puede consolidar errores.',
    },
    guidedCase: {
      title: 'Estudiar el concepto económico de «inflación»',
      scenario: 'Debes comprender inflación para analizar noticias y casos prácticos, no solo recitar una frase.',
      wrongLabel: 'Memorización mecánica literal',
      wrongExample: 'Repetir 15 veces «aumento sostenido y generalizado del nivel de precios» sin saber explicar consecuencias.',
      wrongWhy:
        'Si el examen plantea un caso práctico de poder adquisitivo, la frase memorizada no basta para razonar.',
      rightLabel: 'Elaboración con ejemplo y diagrama causa-efecto',
      rightExample:
        'Explicar con la canasta básica del mes pasado vs. hoy, preguntar qué pasa si el salario no sube al mismo ritmo y dibujar un flujo simple.',
      rightWhy:
        'Conecta la definición abstracta con consecuencias reales y verificables.',
    },
    activity: {
      kind: 'match_pairs',
      activityId: 'lab-au-ed-101-m3',
      title: 'Conecta cada técnica de elaboración con la acción concreta del estudiante',
      instruction:
        'Selecciona una técnica a la izquierda y emparéjala con el ejemplo real que la aplica correctamente a la derecha.',
      leftHeading: 'Técnica de comprensión profunda',
      rightHeading: 'Aplicación concreta al estudiar',
      pairs: [
        {
          id: 'ed3-p1',
          left: 'Interrogación elaborativa',
          right: 'Preguntarse: «¿Por qué este fenómeno ocurre aquí y qué pasaría si cambiara la variable principal?»',
          explanation: 'Obliga a buscar causas y relaciones lógicas en vez de aceptar afirmaciones de memoria.',
        },
        {
          id: 'ed3-p2',
          left: 'Codificación dual',
          right: 'Transformar un párrafo denso sobre el ciclo del agua en un esquema dibujado con flechas y etiquetas breves.',
          explanation: 'Combina el canal verbal con el canal visual-espacial para reforzar el recuerdo.',
        },
        {
          id: 'ed3-p3',
          left: 'Ejemplos concretos variados',
          right: 'Buscar dos situaciones reales muy distintas donde se aplique la misma ley física o económica.',
          explanation: 'Ayuda a abstraer el principio profundo más allá de un único ejemplo del libro.',
        },
        {
          id: 'ed3-p4',
          left: 'Autoexplicación (estilo Feynman)',
          right: 'Explicar un tema complejo en 4 frases sencillas detectando exactamente qué término todavía no dominas.',
          explanation: 'Si te trabas al explicarlo simple, descubres de inmediato dónde falta comprensión.',
        },
      ],
    },
    visualSummary: [
      'Comprender supera a memorizar cuando conectas causas, ejemplos y representaciones visuales.',
      'La codificación dual (palabras + esquema propio) facilita recordar relaciones complejas.',
      'Detectar dónde te cuesta explicar algo en palabras sencillas revela tu siguiente foco de repaso.',
    ],
    miniGlossary: [
      {
        term: 'Codificación dual',
        definition: 'Integración de información verbal y representaciones visuales para potenciar la comprensión.',
      },
      {
        term: 'Interrogación elaborativa',
        definition: 'Práctica de formular y responder preguntas de «por qué» y «cómo» sobre el material.',
      },
      {
        term: 'Transferencia del aprendizaje',
        definition: 'Capacidad de aplicar lo comprendido en una situación nueva diferente a la estudiada.',
      },
    ],
    reflectionChallenge: {
      title: 'Traduce un concepto difícil a 3 frases + 1 dibujo simple',
      prompt:
        'Elige el concepto más técnico que estés estudiando esta semana y escríbelo en 3 frases claras junto con un diagrama sencillo en tu libreta.',
      checklist: [
        'Evité copiar frases literales del libro.',
        'Incluí al menos un ejemplo concreto cotidiano.',
        'Mi esquema muestra relaciones (flechas o jerarquía), no solo palabras sueltas.',
      ],
    },
  },

  {
    id: 'AU-ED-101::04_MODULO_4',
    courseCode: 'NX-ED-101',
    officialAuCode: 'AU-ED-101',
    moduleDocKey: '04_MODULO_4',
    moduleNumber: 4,
    moduleTitle: 'Lectura Comprensiva y Toma de Apuntes Activa',
    pedagogicalType: 'Laboratorio de análisis',
    moduleFocus:
      'Convierte textos extensos y clases en apuntes estructurados (método Cornell y lectura en tres fases) listos para repasar activamente.',
    visualSchema: {
      archetype: 'canvas_grid',
      title: 'Estructura funcional de una página Cornell',
      subtitle: 'Haz clic en cada zona de la hoja para ver su función exacta',
      caption: 'Tomar apuntes no es transcribir como grabadora: es filtrar, preguntar y sintetizar.',
      nodes: [
        {
          id: 'ed4-n1',
          tag: 'Encabezado',
          title: 'Tema y fecha',
          shortDesc: 'Contexto rápido',
          detail: 'Identifica materia, módulo y propósito de la sesión para localizar la hoja sin buscar entre páginas sueltas.',
        },
        {
          id: 'ed4-n2',
          tag: 'Columna izquierda (30%)',
          title: 'Preguntas y palabras clave',
          shortDesc: 'Motor de repaso',
          detail: 'Se completa al terminar la clase: sirve para tapar la columna derecha y autoevaluarte después.',
          highlight: true,
        },
        {
          id: 'ed4-n3',
          tag: 'Columna derecha (70%)',
          title: 'Ideas sintetizadas',
          shortDesc: 'Frases cortas y esquemas',
          detail: 'Registra ideas centrales, ejemplos y relaciones en tus palabras, evitando copiar párrafos íntegros.',
        },
        {
          id: 'ed4-n4',
          tag: 'Pie de página',
          title: 'Resumen propio (3 líneas)',
          shortDesc: 'Cierre de comprensión',
          detail: 'Sintetiza la idea principal de toda la página al cerrar la lectura para comprobar comprensión real.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'Dibujar un mapa de metro útil vs. fotografiar cada ladrillo de la ciudad',
      concept: 'Síntesis selectiva frente a transcripción literal',
      everydayImage:
        'Un mapa de transporte omite detalles secundarios para que veas al instante las estaciones y transbordos que importan.',
      explanation:
        'Copiar palabra por palabra ocupa tu mano pero apaga tu pensamiento crítico; resumir en estructura te obliga a jerarquizar mientras lees o escuchas.',
      limitNote:
        'Límite de la analogía: fórmulas exactas, citas textuales o fechas críticas sí deben anotarse con precisión literal junto a su explicación.',
    },
    guidedCase: {
      title: 'Leer un artículo académico de 8 páginas',
      scenario: 'Debes extraer los argumentos centrales para participar en un debate.',
      wrongLabel: 'Lectura lineal sin filtro y subrayado total',
      wrongExample: 'Subrayar el 70 % de cada párrafo desde la primera lectura y no anotar preguntas ni síntesis.',
      wrongWhy:
        'Cuando todo está resaltado, nada destaca y al volver días después tienes que releer el texto completo.',
      rightLabel: 'Lectura en 3 fases + página Cornell',
      rightExample:
        '1) Explorar títulos y conclusiones (3 min); 2) Leer formulando preguntas clave; 3) Anotar ideas en columna derecha, preguntas a la izquierda y resumen de 3 líneas.',
      rightWhy:
        'Deja listo un material compacto que funciona directamente como herramienta de autoevaluación.',
    },
    activity: {
      kind: 'before_after',
      activityId: 'lab-au-ed-101-m4',
      title: 'Transforma un apunte pasivo en una página activa de estudio',
      instruction:
        'Observa estos apuntes desordenados de clase y selecciona las 3 mejoras esenciales que los convierten en un apunte útil para estudiar.',
      beforeTitle: 'Apunte literal desordenado',
      beforeContent:
        '«El profesor dijo que la fotosíntesis es muy importante y tiene fase luminosa y fase oscura también llamada ciclo de Calvin y ocurre en cloroplastos y usa luz solar agua y CO2 para hacer glucosa y oxígeno y dijo que esto entra en el examen...» (bloque corrido de 18 líneas sin títulos ni preguntas).',
      improvements: [
        {
          id: 'ed4-i1',
          label: 'Separar las dos fases en viñetas breves indicando entrada, lugar y producto de cada una.',
          isEssential: true,
          feedback: 'Esencial: la estructura visual libera carga cognitiva y muestra relaciones al primer vistazo.',
        },
        {
          id: 'ed4-i2',
          label: 'Añadir en el margen izquierdo 2 o 3 preguntas directas para autoevaluarse tapando las notas.',
          isEssential: true,
          feedback: 'Esencial: convierte el cuaderno en un sistema activo de práctica de recuperación.',
        },
        {
          id: 'ed4-i3',
          label: 'Pasar en limpio todo el párrafo exactamente igual pero usando 5 colores distintos de pluma.',
          isEssential: false,
          feedback: 'No resuelve el problema: reescribir bonito sin sintetizar consume tiempo con bajo aprendizaje.',
        },
        {
          id: 'ed4-i4',
          label: 'Cerrar al pie con un resumen propio de 2 líneas explicando la función global del proceso.',
          isEssential: true,
          feedback: 'Esencial: obliga a integrar los detalles en una visión global coherente.',
        },
      ],
      afterTitle: 'Apunte estructurado estilo Cornell',
      afterContent:
        'Margen de preguntas: ¿Qué diferencia fase luminosa y ciclo de Calvin? | Notas: • Fase luminosa (tilacoides): luz + H₂O → energía química + O₂. • Ciclo de Calvin (estroma): energía + CO₂ → glucosa. | Resumen: La planta captura energía solar en dos pasos acoplados para fabricar su propio alimento liberando oxígeno.',
      takeaway:
        'Un buen apunte está diseñado para el «tú» de la próxima semana: conciso, jerarquizado y convertible en preguntas.',
    },
    visualSummary: [
      'Pre-leer títulos y conclusiones orienta tu cerebro antes de sumergirte en los detalles.',
      'Subrayar en exceso equivale a no subrayar nada.',
      'El método Cornell une toma de notas, preguntas de repaso y síntesis en una sola hoja.',
    ],
    miniGlossary: [
      {
        term: 'Método Cornell',
        definition: 'Sistema de apuntes dividido en columna de preguntas, área de notas y resumen al pie.',
      },
      {
        term: 'Lectura exploratoria',
        definition: 'Revisión previa de estructura, subtítulos y gráficos para crear un mapa mental del texto.',
      },
      {
        term: 'Parafraseo activo',
        definition: 'Expresar una idea leída con vocabulario propio verificando que conserva el significado original.',
      },
    ],
    reflectionChallenge: {
      title: 'Aplica Cornell en tu próxima lectura real',
      prompt:
        'Divide una hoja (física o digital) en las tres zonas Cornell mientras lees el siguiente capítulo o artículo de tu interés y pruébala tapando la columna derecha.',
      checklist: [
        'Escribí al menos 3 preguntas reales en la columna izquierda.',
        'Sinteticé en viñetas breves en lugar de copiar párrafos completos.',
        'Redacté un resumen propio de máximo 3 líneas al pie.',
      ],
    },
  },

  {
    id: 'AU-ED-101::05_MODULO_5',
    courseCode: 'NX-ED-101',
    officialAuCode: 'AU-ED-101',
    moduleDocKey: '05_MODULO_5',
    moduleNumber: 5,
    moduleTitle: 'Estrategias de Preparación y Desempeño en Exámenes',
    pedagogicalType: 'Simulación aplicada',
    moduleFocus:
      'Entrena simulacros realistas, administración del tiempo durante la prueba y análisis de errores post-examen para mejorar resultados sin ansiedad desbordada.',
    visualSchema: {
      archetype: 'explorable_flow',
      title: 'Protocolo integral de examen: Antes, Durante y Después',
      subtitle: 'Haz clic en cada fase para revisar las tácticas de alto rendimiento',
      caption: 'El rendimiento en un examen se entrena practicando en condiciones similares antes del día oficial.',
      nodes: [
        {
          id: 'ed5-n1',
          tag: '7–2 días antes',
          title: 'Simulacro cronometrado',
          shortDesc: 'Sin apuntes y con reloj',
          detail: 'Resuelve preguntas mixtas en tiempo limitado para detectar debilidades reales con margen de corrección.',
          highlight: true,
        },
        {
          id: 'ed5-n2',
          tag: 'Noche previa',
          title: 'Repaso breve + descanso',
          shortDesc: 'Dormir 7–8 horas',
          detail: 'Evita desvelarte: la falta de sueño reduce atención ejecutiva y aumenta errores por lectura precipitada.',
        },
        {
          id: 'ed5-n3',
          tag: 'Durante',
          title: 'Estrategia en dos vueltas',
          shortDesc: 'Asegurar y luego profundizar',
          detail: 'Responde primero las preguntas claras, marca las difíciles para la segunda vuelta y lee cada enunciado completo.',
          highlight: true,
        },
        {
          id: 'ed5-n4',
          tag: 'Después',
          title: 'Autopsia del error',
          shortDesc: 'Clasificar cada fallo',
          detail: 'Distingue si fallaste por concepto faltante, lectura apresurada o falta de tiempo para ajustar tu método.',
        },
      ],
    },
    analogy: {
      title: 'Ensayar una obra de teatro con vestuario y cronómetro antes del estreno',
      concept: 'Práctica en condiciones de evaluación (simulacro)',
      everydayImage:
        'Un actor que solo lee el guion sentado en su cama se sorprende al pisar el escenario; quien ensaya de pie y sin papel controla nervios y ritmo.',
      explanation:
        'Practicar únicamente leyendo en calma no entrena recuperar bajo presión de tiempo; los simulacros reducen la incertidumbre y el bloqueo.',
      limitNote:
        'Límite de la analogía: un examen académico evalúa razonamiento flexible ante preguntas inéditas, no recitación de memoria.',
    },
    guidedCase: {
      title: 'Gestionar un examen de 40 preguntas en 60 minutos',
      scenario: 'En la pregunta 7 te topas con un problema largo que no recuerdas de inmediato.',
      wrongLabel: 'Quedarte atrapado 15 minutos en una sola pregunta',
      wrongExample: 'Insistir bloqueado en la pregunta 7 mientras el reloj corre y dejar sin leer las últimas 10 preguntas fáciles.',
      wrongWhy:
        'Aumenta la ansiedad y sacrifica puntos seguros que sí sabías resolver.',
      rightLabel: 'Marcar, avanzar y volver en segunda vuelta',
      rightExample:
        'Marcar la pregunta 7, resolver con calma las preguntas claras (asegurando base de puntaje) y regresar con tiempo residual y mente más despejada.',
      rightWhy:
        'Optimiza puntos por minuto y a menudo reactiva pistas de memoria a partir de otras preguntas.',
    },
    activity: {
      kind: 'decision_sim',
      activityId: 'lab-au-ed-101-m5',
      title: 'Simulador de decisión: 48 horas antes de un examen difícil',
      purpose: 'Elegir la estrategia de cierre con mayor impacto real en comprensión y desempeño.',
      scenario:
        'Faltan 2 días para tu examen de 5 unidades. Ya estudiaste el material la semana pasada, pero sientes inseguridad en las unidades 3 y 4. ¿Cuál es la mejor decisión para estas 48 horas?',
      choices: [
        {
          id: 'ed5-c1',
          label: 'Releer las 5 unidades desde la página 1 hasta la última desvelándote la noche previa.',
          isOptimal: false,
          consequence: 'Fatiga acumulada y poco tiempo dedicado justo a los temas donde tienes dudas.',
          feedback:
            'Releer todo parejo desperdicia horas en lo que ya dominas y desvelarte perjudica directamente la recuperación de memoria el día del examen.',
        },
        {
          id: 'ed5-c2',
          label: 'Hacer hoy un simulacro breve de 25 min sin apuntes, enfocar tu repaso en los fallos de las unidades 3 y 4, y dormir completo la noche previa.',
          isOptimal: true,
          consequence: 'Diagnóstico preciso, esfuerzo dirigido a brechas reales y mente descansada en el examen.',
          feedback:
            '¡Decisión óptima! El simulacro revela exactamente qué falla, optimiza tus horas restantes y el sueño protege tu capacidad de razonamiento.',
        },
        {
          id: 'ed5-c3',
          label: 'Memorizar únicamente definiciones de diccionario de la unidad 1 porque es la que te da más confianza.',
          isOptimal: false,
          consequence: 'Sensación falsa de seguridad dejando descubiertas las unidades 3 y 4.',
          feedback:
            'Estudiar solo lo que ya te resulta cómodo reduce la ansiedad temporalmente, pero deja intactas las brechas críticas del examen.',
        },
      ],
    },
    visualSummary: [
      'Los simulacros cronometrados entrenan el formato real y reducen nervios.',
      'En el examen, la estrategia en dos vueltas evita perder puntos fáciles por quedar atrapado.',
      'Clasificar tus errores después de cada prueba acelera tu mejora en la siguiente.',
    ],
    miniGlossary: [
      {
        term: 'Simulacro de examen',
        definition: 'Práctica cronometrada sin apuntes con preguntas similares a la evaluación real.',
      },
      {
        term: 'Autopsia del error',
        definition: 'Revisión posterior de respuestas falladas para identificar su causa (concepto, lectura o tiempo).',
      },
      {
        term: 'Estrategia en dos vueltas',
        definition: 'Resolver primero reactivos claros y dejar los complejos marcados para una segunda pasada.',
      },
    ],
    reflectionChallenge: {
      title: 'Mini-simulacro de 10 minutos',
      prompt:
        'Redacta 5 preguntas de opción múltiple o desarrollo sobre un tema próximo a evaluarte y respóndelas mañana con cronómetro y sin notas.',
      checklist: [
        'Incluí al menos 2 preguntas de aplicación, no solo definiciones.',
        'Respeté un límite estricto de tiempo sin mirar apuntes.',
        'Anoté la causa exacta de cada respuesta incompleta o errónea.',
      ],
    },
  },

  {
    id: 'AU-ED-101::06_MODULO_6',
    courseCode: 'NX-ED-101',
    officialAuCode: 'AU-ED-101',
    moduleDocKey: '06_MODULO_6',
    moduleNumber: 6,
    moduleTitle: 'Autorregulación, Metacognición y Diseño del Plan Personal de Estudio',
    pedagogicalType: 'Taller de construcción',
    moduleFocus:
      'Integra diagnóstico metacognitivo, metas semanales realistas y revisión periódica para sostener un hábito de estudio autónomo.',
    visualSchema: {
      archetype: 'explorable_flow',
      title: 'Ciclo de autorregulación metacognitiva (Planificar → Monitorear → Evaluar → Ajustar)',
      subtitle: 'Explora las 4 fases de un aprendiz autónomo',
      caption: 'Un plan sostenible se adapta a tu vida real; un horario perfecto en papel pero imposible de cumplir se abandona en 3 días.',
      nodes: [
        {
          id: 'ed6-n1',
          tag: '1. Planificar',
          title: 'Meta realista semanal',
          shortDesc: 'Bloques específicos',
          detail: 'Define día, hora, materia y acción exacta («Martes 18:00: 30 min de flashcards de Módulo 2»).',
        },
        {
          id: 'ed6-n2',
          tag: '2. Monitorear',
          title: 'Chequeo en marcha',
          shortDesc: '¿Lo estoy entendiendo?',
          detail: 'Pregúntate a mitad de sesión si realmente estás comprendiendo o solo pasando la vista en automático.',
          highlight: true,
        },
        {
          id: 'ed6-n3',
          tag: '3. Evaluar',
          title: 'Evidencia semanal',
          shortDesc: 'Resultados vs. horas',
          detail: 'Mide logros concretos (preguntas dominadas, ejercicios resueltos) en vez de contar únicamente horas sentado.',
        },
        {
          id: 'ed6-n4',
          tag: '4. Ajustar',
          title: 'Rediseño flexible',
          shortDesc: 'Corregir obstáculos',
          detail: 'Si falló un horario por cansancio, mueve el bloque o reduce su duración para mantener continuidad.',
          highlight: true,
        },
      ],
    },
    analogy: {
      title: 'Navegar ajustando el timón con la brújula cada día vs. fijar el rumbo una sola vez y cerrar los ojos',
      concept: 'Metacognición y autorregulación',
      everydayImage:
        'Un capitán revisa viento, corriente y mapa periódicamente para corregir pequeñas desviaciones antes de alejarse del destino.',
      explanation:
        'La metacognición te permite detectar temprano si una técnica no está funcionando y corregirla sin culparte ni abandonar.',
      limitNote:
        'Límite de la analogía: planificar en exceso sin pasar a la acción también procrastina; bastan 10 minutos cada domingo para ajustar tu semana.',
    },
    guidedCase: {
      title: 'Estudiante que trabaja medio tiempo y cursa 3 materias',
      scenario: 'Dispone de 45 minutos libres entre semana y 2 horas el sábado.',
      wrongLabel: 'Horario idealista sobrecargado',
      wrongExample: 'Programar 3 horas diarias sin margen para traslados, imprevistos ni descansos.',
      wrongWhy:
        'Al incumplir el lunes, aparece frustración y se abandona el calendario completo el miércoles.',
      rightLabel: 'Plan mínimo viable con revisión dominical',
      rightExample:
        'Asegurar 4 bloques realistas de 35 minutos (L-M-J-V) con técnica activa definida + 1 bloque de repaso espaciado el sábado y ajuste de 10 min el domingo.',
      rightWhy:
        'Construye constancia real, reduce culpa y acumula más aprendizaje efectivo al final del mes.',
    },
    activity: {
      kind: 'builder',
      activityId: 'lab-au-ed-101-m6',
      title: 'Constructor de tu Plan Personal de Estudio Semanal',
      instruction:
        'Configura los 3 pilares de tu rutina semanal para obtener un diagnóstico inmediato de sostenibilidad.',
      outputLabel: 'Configuración de tu plan semanal',
      slots: [
        {
          id: 'ed6-slot-time',
          label: '1. Distribución de bloques',
          options: [
            {
              id: 'ed6-t-weak',
              label: 'Un solo maratón de 5 horas el domingo',
              snippet: 'Bloque único de 5 horas el domingo por la noche para todas las materias.',
              quality: 'weak',
              feedback: 'Riesgo alto: fatiga cognitiva severa y cero repaso espaciado durante la semana.',
            },
            {
              id: 'ed6-t-strong',
              label: 'Bloques cortos distribuidos (4 × 40 min)',
              snippet: '4 sesiones distribuidas de 40 minutos (Lunes, Miércoles, Jueves y Sábado) con horario realista.',
              quality: 'strong',
              feedback: 'Excelente: aprovecha el espaciado y se adapta con menor fricción a semanas ocupadas.',
            },
          ],
        },
        {
          id: 'ed6-slot-method',
          label: '2. Acción principal en cada sesión',
          options: [
            {
              id: 'ed6-m-weak',
              label: '«Estudiar y leer apuntes»',
              snippet: 'Meta general: repasar leyendo el cuaderno hasta terminar el capítulo.',
              quality: 'weak',
              feedback: 'Demasiado ambiguo: suele derivar en relectura pasiva sin comprobar retención.',
            },
            {
              id: 'ed6-m-strong',
              label: 'Acción activa verificable',
              snippet: '20 min de lectura Cornell + 15 min de recuperación sin notas + 5 min anotando dudas.',
              quality: 'strong',
              feedback: 'Excelente: cada bloque tiene inicio, método activo y evidencia medible.',
            },
          ],
        },
        {
          id: 'ed6-slot-review',
          label: '3. Mecanismo de seguimiento metacognitivo',
          options: [
            {
              id: 'ed6-r-weak',
              label: 'Revisar solo cuando llegue la calificación final',
              snippet: 'Sin chequeos intermedios hasta recibir la nota del examen.',
              quality: 'weak',
              feedback: 'Tarde para corregir: impide detectar bloqueos cuando todavía puedes ajustar.',
            },
            {
              id: 'ed6-r-strong',
              label: 'Revisión semanal de 10 minutos',
              snippet: 'Cada domingo revisar qué bloque se cumplió, qué tema sigue débil y reajustar la siguiente semana.',
              quality: 'strong',
              feedback: 'Excelente: cierra el ciclo de autorregulación y convierte el estudio en un sistema adaptable.',
            },
          ],
        },
      ],
      strongSynthesisNote:
        'Tu plan combina distribución realista, práctica activa medible y ajuste metacognitivo semanal.',
      rubricCriteria: [
        'Cabe en mi agenda real sin sacrificar horas de sueño.',
        'Especifica qué técnica activa usaré en cada bloque.',
        'Incluye un momento fijo para evaluar avances y ajustar.',
      ],
    },
    visualSummary: [
      'La metacognición convierte errores en información para mejorar tu sistema de estudio.',
      'Un plan pequeño que sí cumples vale mucho más que un horario ideal que abandonas.',
      'Planificar, monitorear, evaluar y ajustar forman un ciclo continuo.',
    ],
    miniGlossary: [
      {
        term: 'Metacognición',
        definition: 'Conciencia y control reflexivo sobre cómo aprendes, qué entiendes y qué estrategia necesitas cambiar.',
      },
      {
        term: 'Autorregulación académica',
        definition: 'Capacidad de gestionar tiempo, emociones, entorno y estrategias hacia metas propias.',
      },
      {
        term: 'Plan mínimo viable de estudio',
        definition: 'Compromiso semanal realista y sostenible incluso en semanas de alta carga.',
      },
    ],
    reflectionChallenge: {
      title: 'Agenda tus próximos 3 bloques reales',
      prompt:
        'Abre tu calendario o libreta hoy y bloquea 3 sesiones concretas de 35 minutos para los próximos 7 días, indicando tema y técnica activa.',
      checklist: [
        'Cada bloque tiene día, hora exacta y duración realista.',
        'Incluye una técnica activa (Cornell, flashcards, simulacro o esquema).',
        'Añadí un recordatorio de 10 minutos el domingo para evaluar y ajustar.',
      ],
    },
  },
];
