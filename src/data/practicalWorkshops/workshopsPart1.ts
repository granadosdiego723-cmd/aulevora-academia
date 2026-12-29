import type { PracticalWorkshopConfig } from './types';

export const PRACTICAL_WORKSHOPS_PART_1: PracticalWorkshopConfig[] = [
  // =========================================================================
  // 1. AU-AI-101 — Introducción a la Inteligencia Artificial desde Cero
  // =========================================================================
  {
    id: 'workshop-AU-AI-101',
    courseCode: 'NX-AI-101',
    officialAuCode: 'AU-AI-101',
    courseTitle: 'Introducción a la Inteligencia Artificial desde Cero',
    curricularPlacement: 'Unidad práctica integradora (conserva los 6 módulos oficiales de AU-AI-101)',
    projectName: 'Construye un flujo de trabajo profesional utilizando IA',
    estimatedTime: '90 a 120 minutos (autogestivo, a tu ritmo)',
    whatYouWillBuild:
      'Diseñarás, probarás, auditarás y documentarás un flujo de trabajo real asistido por IA para resolver una tarea concreta de tu estudio, trabajo o emprendimiento, pasando de un prompt básico a una versión verificada y reutilizable.',
    practicalObjective:
      'Aplicar ingeniería de instrucciones, verificación de hechos y criterio ético para obtener resultados confiables con IA sin delegar el juicio humano.',
    expectedOutcome:
      'Un manual personal reutilizable en formato texto/Markdown que incluya: problema definido, herramienta seleccionada, prompt inicial vs. prompt mejorado, tabla de errores detectados y flujo final listo para usar cada semana.',
    tools: [
      {
        name: 'Asistente LLM en versión gratuita (Gemini, ChatGPT Free o Claude Free)',
        tier: 'Plan gratuito suficiente',
        purpose: 'Probar tu prompt inicial, iterar instrucciones y comparar resultados.',
        freeAlternative: 'Google AI Studio / Gemini web gratuito o HuggingChat.',
      },
      {
        name: 'Google Docs, LibreOffice Writer o Bloc de notas',
        tier: 'Gratuita',
        purpose: 'Documentar el flujo de trabajo final y guardar tus pruebas.',
      },
      {
        name: 'Navegador web con fuentes oficiales primarias',
        tier: 'Gratuita',
        purpose: 'Verificar datos, fechas, cifras o referencias generadas por el modelo.',
      },
      {
        name: 'Modelos con límites extendidos (ChatGPT Plus / Gemini Advanced)',
        tier: 'Opcional de pago',
        purpose: 'Solo necesario si deseas subir archivos extensos; NO es obligatorio para este taller.',
        freeAlternative: 'Pegar fragmentos delimitados con triple comilla en el plan gratuito.',
      },
    ],
    prerequisites: [
      'Haber revisado los Módulos 1 al 4 (qué es IA, LLM y estructura de prompts).',
      'Tener una tarea real y recurrente que quieras agilizar (ej. resumir minutas, redactar respuestas a clientes o estructurar guías de estudio).',
      'No incluir datos personales sensibles, contraseñas ni información confidencial de terceros en tus pruebas.',
    ],
    steps: [
      {
        id: 'ai-s1',
        stepNumber: 1,
        title: 'Identificar una tarea o problema real',
        whatToDo: 'Elige una tarea repetitiva de tu vida académica o laboral que hoy te tome más de 30 minutos.',
        howToDoIt: 'Describe en dos líneas qué tarea haces, cada cuánto ocurre y cuál es el cuello de botella (ej. “ordenar apuntes desordenados de clase en un resumen estudiable”).',
        verifyBeforeContinuing: 'Comprueba que tu tarea NO requiera decisiones médicas, legales vinculantes ni datos privados sensibles.',
        visualExample: {
          label: 'Ejemplo de problema bien delimitado',
          content: 'Tarea: Transformar notas desordenadas de reuniones de proyecto en un acta clara con acuerdos, responsables y fechas. Frecuencia: semanal. Cuello de botella: tardo 45 minutos redactando y olvidando pendientes.',
        },
        workspacePlaceholder: 'Escribe aquí la tarea real que elegiste, su frecuencia y el cuello de botella actual...',
      },
      {
        id: 'ai-s2',
        stepNumber: 2,
        title: 'Definir el resultado que necesitas',
        whatToDo: 'Especifica con precisión cómo luce el producto final ideal antes de abrir la herramienta de IA.',
        howToDoIt: 'Lista: formato exacto (tabla, lista, correo), extensión máxima, público lector y tono (formal, didáctico, directo).',
        verifyBeforeContinuing: 'Si otra persona leyera tu especificación, ¿podría evaluar sin dudas si el resultado sirve o no?',
        visualExample: {
          label: 'Especificación de salida esperada',
          content: 'Formato: 1 resumen ejecutivo (máx. 60 palabras) + tabla de 3 columnas (Acuerdo | Responsable | Fecha límite) + 3 riesgos abiertos. Tono: profesional y neutro en español.',
        },
        workspacePlaceholder: 'Define formato, extensión, público y tono del resultado esperado...',
      },
      {
        id: 'ai-s3',
        stepNumber: 3,
        title: 'Elegir una herramienta de IA apropiada',
        whatToDo: 'Selecciona una sola herramienta gratuita adecuada para texto estructurado y documenta por qué la elegiste.',
        howToDoIt: 'Compara si tu tarea requiere solo redacción/síntesis (LLM gratuito) o consulta de fuentes actualizadas (LLM con búsqueda web + verificación manual).',
        verifyBeforeContinuing: 'Confirma que conoces las limitaciones del plan gratuito elegido (límite de mensajes o fecha de corte).',
        workspacePlaceholder: 'Herramienta seleccionada, plan (gratuito) y motivo técnico de la elección...',
      },
      {
        id: 'ai-s4',
        stepNumber: 4,
        title: 'Construir un prompt con contexto, objetivo y formato',
        whatToDo: 'Redacta tu primera instrucción estructurada combinando Rol + Contexto + Tarea + Restricciones + Formato.',
        howToDoIt: 'Usa delimitadores claros (### o """ ) para separar tus instrucciones del texto de entrada y agrega la regla: “Si falta un dato, indícalo como [Dato pendiente]; nunca inventes información”.',
        verifyBeforeContinuing: 'Verifica que el prompt contiene al menos 4 bloques diferenciados y una regla explícita contra invenciones.',
        visualExample: {
          label: 'Estructura base del prompt',
          content: 'Rol: Asistente de documentación de proyectos.\nContexto: Notas tomadas en una reunión semanal interna.\nTarea: Extrae acuerdos y tareas únicamente del texto entre comillas.\nRestricciones: No inventes fechas ni responsables; marca [Pendiente] si falta.\nFormato: Resumen (60 palabras) + Tabla Markdown.\nEntrada: """[pega tus notas aquí]"""',
        },
        workspacePlaceholder: 'Pega aquí tu prompt estructurado v1...',
      },
      {
        id: 'ai-s5',
        stepNumber: 5,
        title: 'Probar la instrucción',
        whatToDo: 'Ejecuta tu prompt en la herramienta elegida usando un caso de prueba real (sin datos confidenciales).',
        howToDoIt: 'Copia literalmente el prompt v1 y guarda la respuesta completa sin editarla para poder auditarla en el siguiente paso.',
        verifyBeforeContinuing: 'Comprueba que guardaste la respuesta original intacta para comparar mejoras después.',
        workspacePlaceholder: 'Resume aquí la respuesta obtenida en tu prueba v1 (o pega un extracto clave)...',
      },
      {
        id: 'ai-s6',
        stepNumber: 6,
        title: 'Analizar la respuesta',
        whatToDo: 'Evalúa la salida obtenida frente a la especificación que escribiste en el Paso 2.',
        howToDoIt: 'Califica cuatro aspectos: precisión con respecto a tu entrada, cumplimiento del formato, tono adecuado y claridad inmediata.',
        verifyBeforeContinuing: 'Identifica al menos 2 aspectos concretos que quedaron débiles o ambiguos.',
        workspacePlaceholder: '¿Qué cumplió bien la respuesta v1 y qué quedó ambiguo o incompleto?...',
      },
      {
        id: 'ai-s7',
        stepNumber: 7,
        title: 'Detectar errores, omisiones o información inventada',
        whatToDo: 'Haz una auditoría línea por línea para cazar alucinaciones, suposiciones no pedidas u omisiones.',
        howToDoIt: 'Subraya cualquier fecha, nombre, cifra o recomendación que NO aparecía en tu texto original y contrástala con tu fuente real.',
        verifyBeforeContinuing: 'Anota cada hallazgo en tres categorías: Inventado / Omitido / Redacción confusa.',
        visualExample: {
          label: 'Registro de auditoría de respuesta',
          content: '• Error detectado: La IA asignó “viernes” a una tarea que no tenía fecha.\n• Omisión: Dejó fuera el bloqueo de presupuesto mencionado al final.\n• Mejora necesaria: Añadir un ejemplo (few-shot) de cómo marcar fechas ausentes.',
        },
        workspacePlaceholder: 'Lista los errores, omisiones o invenciones detectados en la prueba v1...',
      },
      {
        id: 'ai-s8',
        stepNumber: 8,
        title: 'Mejorar el prompt',
        whatToDo: 'Reescribe tu prompt (versión v2) corrigiendo las causas exactas de los fallos del Paso 7.',
        howToDoIt: 'Agrega 1 ejemplo corto de entrada/salida esperada (few-shot), refuerza restricciones negativas (“No deduzcas fechas”) y acota la longitud exacta.',
        verifyBeforeContinuing: 'Compara v1 y v2: cada cambio debe responder a un error real observado, no a texto de relleno.',
        workspacePlaceholder: 'Escribe aquí tu prompt mejorado v2...',
      },
      {
        id: 'ai-s9',
        stepNumber: 9,
        title: 'Comprobar nuevamente el resultado',
        whatToDo: 'Ejecuta el prompt v2 con la misma entrada y también con un segundo caso distinto para probar consistencia.',
        howToDoIt: 'Verifica si desaparecieron las alucinaciones y si el formato se mantiene estable en ambos casos.',
        verifyBeforeContinuing: 'Confirma que en la segunda prueba no tuviste que corregir más del 10 % del texto manualmente.',
        workspacePlaceholder: 'Registra las diferencias reales entre el resultado v1 y el resultado v2...',
      },
      {
        id: 'ai-s10',
        stepNumber: 10,
        title: 'Documentar el flujo de trabajo final',
        whatToDo: 'Compila tu procedimiento repetible en una ficha de 1 página con paso humano inicial, prompt v2 y lista de verificación final.',
        howToDoIt: 'Incluye: 1) Qué preparas antes de la IA, 2) Prompt v2 listo para copiar, 3) Qué revisas siempre como humano antes de usar o entregar el resultado.',
        verifyBeforeContinuing: 'Descarga tu plantilla completada y verifica que podrías usar este flujo la próxima semana en menos de 10 minutos.',
        workspacePlaceholder: 'Redacta el resumen de tu flujo final (Entrada humana → Prompt v2 → Verificación humana)...',
      },
    ],
    featuredArtifacts: [
      {
        title: 'Comparación real: Prompt inicial vs. Prompt mejorado',
        subtitle: 'Caso de ejemplo: síntesis de notas de reunión en acta ejecutable',
        blocks: [
          {
            heading: 'Prompt inicial (débil)',
            badge: 'Antes',
            tone: 'error',
            body: '“Hazme un resumen bonito de estas notas de reunión y dime qué sigue.”\n\nResultado típico: Párrafo largo y genérico, mezcla opiniones con acuerdos, inventa prioridades que no se discutieron y no deja responsables claros.',
          },
          {
            heading: 'Prompt mejorado (v2 estructurado)',
            badge: 'Después',
            tone: 'success',
            body: '“Actúa como coordinador de proyectos. Analiza únicamente las notas delimitadas por ###.\nEntrega:\n1) Resumen ejecutivo de máximo 50 palabras.\n2) Tabla Markdown: Acuerdo | Responsable | Fecha.\n3) Lista de dudas abiertas.\nRegla estricta: si un acuerdo no tiene responsable o fecha en el texto, escribe [Sin definir]. No inventes pasos adicionales.\n### [Notas aquí] ###”',
          },
          {
            heading: 'Diferencia medible en el resultado',
            badge: 'Auditoría',
            tone: 'info',
            body: 'Se eliminaron 3 fechas inventadas, el tiempo de revisión humana bajó de 25 min a 4 min y la tabla quedó lista para pegar en el seguimiento semanal.',
          },
        ],
      },
    ],
    downloadableTemplateName: 'AU-AI-101_Plantilla_Flujo_IA.md',
    downloadableTemplateMarkdown: `# Flujo de Trabajo Profesional con IA — AU-AI-101\n\n## 1. Tarea real seleccionada\n- Problema:\n- Frecuencia:\n- Resultado esperado:\n\n## 2. Herramienta elegida\n- Herramienta y plan:\n- Regla de privacidad (qué datos NO pegar):\n\n## 3. Prompt v1 vs. Prompt v2\n### Prompt v1\n\`\`\`\n[Pega aquí tu primer intento]\n\`\`\`\n### Errores detectados en v1\n- Alucinaciones / datos inventados:\n- Omisiones:\n\n### Prompt v2 (final verificado)\n\`\`\`\nRol:\nContexto:\nTarea:\nRestricciones:\nFormato:\nEntrada: """[Pegar aquí]"""\n\`\`\`\n\n## 4. Verificación humana obligatoria antes de entregar\n- [ ] Contrasté fechas, cifras y nombres propios con la fuente original.\n- [ ] Verifiqué que no haya datos confidenciales expuestos.\n- [ ] Ajusté el tono final con criterio propio.\n`,
    applicationGuide:
      'Aplica tu flujo documentado en una tarea real de esta misma semana. Cronometra cuánto tardas con el flujo completo (incluida la revisión humana) y registra una mejora adicional tras usarlo 2 veces.',
    commonErrors: [
      {
        mistake: 'Pegar datos confidenciales (RFC, teléfonos, contraseñas o contratos privados) en herramientas públicas.',
        solution: 'Anonimiza siempre usando etiquetas como [Cliente A], [Monto X] o [Proyecto 1] antes de enviar el texto.',
      },
      {
        mistake: 'Aceptar cifras, leyes o citas bibliográficas generadas por IA sin verificarlas.',
        solution: 'Trata cualquier dato factual como borrador hasta contrastarlo en una fuente primaria oficial.',
      },
      {
        mistake: 'Pedir demasiadas cosas sin formato definido en un solo párrafo desordenado.',
        solution: 'Divide el prompt en bloques claros (Rol, Contexto, Tarea, Restricciones, Formato) y trabaja por iteraciones cortas.',
      },
    ],
    checklist: [
      'Elegí una tarea real y especifiqué su formato de salida antes de abrir la IA.',
      'Probé un prompt v1, audité sus fallos y redacté un prompt v2 corregido.',
      'Verifiqué en fuentes reales que no existan alucinaciones ni datos inventados.',
      'Documenté mi flujo completo incluyendo la revisión humana obligatoria.',
    ],
    deliverableSummary:
      'Documento de flujo de trabajo reutilizable (Markdown/PDF/Doc) que integra problema, prompt v1, auditoría de errores, prompt v2 verificado y protocolo de revisión humana.',
    evaluationCriteria: [
      {
        criterion: 'Claridad del problema y especificación de salida',
        weight: '20 %',
        evidenceRequired: 'Tarea real con formato, extensión y público claramente delimitados.',
      },
      {
        criterion: 'Calidad técnica del prompt iterado (v1 → v2)',
        weight: '30 %',
        evidenceRequired: 'Mejoras justificadas con delimitadores, restricciones anti-alucinación y formato explícito.',
      },
      {
        criterion: 'Auditoría real de errores y verificación humana',
        weight: '30 %',
        evidenceRequired: 'Registro concreto de fallos detectados en v1 y cómo fueron mitigados en v2.',
      },
      {
        criterion: 'Documentación ética y reutilizable',
        weight: '20 %',
        evidenceRequired: 'Flujo repetible sin exposición de datos sensibles y con lista de revisión final.',
      },
    ],
    reflectionPrompts: [
      '¿En qué parte del proceso la IA ahorró tiempo real y en cuál fue indispensable tu criterio humano?',
      '¿Qué error sutil habría pasado desapercibido si hubieras copiado y pegado la primera respuesta?',
    ],
  },

  // =========================================================================
  // 2. AU-ED-101 — Técnicas de Estudio y Aprendizaje Efectivo
  // =========================================================================
  {
    id: 'workshop-AU-ED-101',
    courseCode: 'NX-ED-101',
    officialAuCode: 'AU-ED-101',
    courseTitle: 'Técnicas de Estudio y Aprendizaje Efectivo',
    curricularPlacement: 'Unidad práctica integradora (conserva los 6 módulos oficiales de AU-ED-101)',
    projectName: 'Diseña tu propio sistema de aprendizaje de siete días',
    estimatedTime: '75 a 100 minutos de diseño + 7 días de aplicación real',
    whatYouWillBuild:
      'Construirás un sistema personal de estudio de 7 días basado en evidencia cognitiva (segmentación, recuperación activa, repaso espaciado y autoevaluación), listo para aplicar a una materia, examen o habilidad real.',
    practicalObjective:
      'Sustituir hábitos pasivos (releer y subrayar) por un calendario realista de 7 días con bloques medibles de recuperación activa y ajuste basado en resultados.',
    expectedOutcome:
      'Un plan operativo de 7 días con micro-temas, horarios reales, bancos de preguntas de recuperación activa, tabla de registro diario y decisiones de ajuste para la semana siguiente.',
    tools: [
      {
        name: 'Hoja de cálculo gratuita (Google Sheets / LibreOffice Calc) o cuaderno cuadriculado',
        tier: 'Gratuita',
        purpose: 'Construir tu calendario de 7 días y registrar aciertos diarios.',
      },
      {
        name: 'Temporizador simple (reloj del celular en modo avión o Pomodoro web gratuito)',
        tier: 'Gratuita',
        purpose: 'Controlar bloques enfocados de 25 a 45 minutos sin distracciones.',
      },
      {
        name: 'Anki (escritorio/Android gratuito) o fichas de papel',
        tier: 'Gratuita',
        purpose: 'Programar repasos espaciados en los días 1, 3 y 6.',
        freeAlternative: 'Sistema Leitner con 3 sobres de papel (Caja 1 diario, Caja 2 cada 3 días, Caja 3 día 6).',
      },
      {
        name: 'AnkiMobile para iOS',
        tier: 'Opcional de pago',
        purpose: 'App móvil oficial en iPhone/iPad; NO es obligatoria.',
        freeAlternative: 'AnkiWeb en el navegador Safari de iOS (100 % gratuito) o tarjetas físicas.',
      },
    ],
    prerequisites: [
      'Haber completado los Módulos 1 al 4 (curva del olvido, recuperación activa y repaso espaciado).',
      'Tener un tema, materia o examen concreto que necesites aprender durante los próximos 7 días.',
    ],
    steps: [
      {
        id: 'ed-s1',
        stepNumber: 1,
        title: 'Seleccionar un objetivo académico',
        whatToDo: 'Define una meta concreta, observable y alcanzable en exactamente 7 días.',
        howToDoIt: 'Formula tu meta con verbo de desempeño (ej. “Explicar sin apuntes los 5 principios de contabilidad básica y resolver 10 ejercicios con al menos 80 % de acierto”).',
        verifyBeforeContinuing: 'Evita metas vagas como “estudiar más inglés”; asegúrate de poder comprobar el logro el Día 7.',
        visualExample: {
          label: 'Objetivo bien formulado',
          content: 'Meta de 7 días: Dominar los 4 temas de la Unidad 2 de Anatomía y responder sin apuntes un simulacro de 20 preguntas con ≥ 85 % de precisión.',
        },
        workspacePlaceholder: 'Escribe tu objetivo académico medible para los próximos 7 días...',
      },
      {
        id: 'ed-s2',
        stepNumber: 2,
        title: 'Dividirlo en contenidos pequeños',
        whatToDo: 'Fragmenta tu objetivo en 4 a 6 micro-unidades que puedan estudiarse en bloques de 30 a 45 minutos.',
        howToDoIt: 'Asigna un nombre específico a cada micro-unidad (U1 a U5) y ordénalas de lo fundamental a lo complejo.',
        verifyBeforeContinuing: 'Cada micro-unidad debe caber en una sola sesión; si es demasiado grande, pártela en dos.',
        workspacePlaceholder: 'Lista tus 4 a 6 micro-unidades ordenadas (U1, U2, U3...)...',
      },
      {
        id: 'ed-s3',
        stepNumber: 3,
        title: 'Estimar el tiempo disponible',
        whatToDo: 'Calcula tus horas reales disponibles de lunes a domingo descontando trabajo, traslados, sueño y descanso.',
        howToDoIt: 'Marca únicamente franjas realistas (ej. 45 min entre semana y 90 min el sábado). Reserva 20 % de margen para imprevistos.',
        verifyBeforeContinuing: '¿Podrías cumplir este horario incluso en un día cansado? Si no, recorta la carga un 20 %.',
        workspacePlaceholder: 'Anota tus minutos disponibles reales por cada día (Día 1 al Día 7)...',
      },
      {
        id: 'ed-s4',
        stepNumber: 4,
        title: 'Crear un calendario',
        whatToDo: 'Construye una matriz de 7 días con horario fijo de inicio, duración y lugar libre de distracciones.',
        howToDoIt: 'Usa una intención de implementación explícita: “A las [hora], en [lugar], estudiaré [micro-unidad] con el celular en otra habitación”.',
        verifyBeforeContinuing: 'Comprueba que incluyes al menos un día ligero de consolidación o descanso activo.',
        visualExample: {
          label: 'Ejemplo de matriz semanal',
          content: 'Día 1 (45m): U1 Estudio + 5 preguntas | Día 2 (45m): U2 + Repaso U1 | Día 3 (45m): U3 + Repaso U2 | Día 4 (40m): Repaso espaciado U1-U3 | Día 5 (45m): U4 + Intercalado | Día 6 (60m): Repaso integral + errores | Día 7 (45m): Simulacro final + ajuste.',
        },
        workspacePlaceholder: 'Traza aquí tu calendario de 7 días (Día, Hora, Lugar, Micro-unidad)...',
      },
      {
        id: 'ed-s5',
        stepNumber: 5,
        title: 'Distribuir las sesiones de estudio',
        whatToDo: 'Divide cada sesión en 3 fases: 10 % repaso rápido previo, 60 % trabajo con contenido nuevo y 30 % cierre sin apuntes.',
        howToDoIt: 'Asigna descansos de 5 minutos entre bloques de 25–30 minutos para evitar fatiga atencional.',
        verifyBeforeContinuing: 'Ninguna sesión debe consistir únicamente en “leer 1 hora seguida”.',
        workspacePlaceholder: 'Define la estructura minuto a minuto de tu sesión estándar...',
      },
      {
        id: 'ed-s6',
        stepNumber: 6,
        title: 'Incorporar recuperación activa',
        whatToDo: 'Elige 2 técnicas de evocación sin mirar el texto para aplicar al cierre de cada micro-unidad.',
        howToDoIt: 'Combina “hoja en blanco” (escribir todo lo recordado antes de verificar) con explicación en voz alta estilo Feynman.',
        verifyBeforeContinuing: 'Confirma que siempre cierras el cuaderno/pantalla antes de intentar explicar el concepto.',
        workspacePlaceholder: 'Indica qué técnica de recuperación activa usarás en cada micro-unidad...',
      },
      {
        id: 'ed-s7',
        stepNumber: 7,
        title: 'Programar repasos espaciados',
        whatToDo: 'Agenda explícitamente cuándo volverás a probar cada micro-unidad sin esperar al último día.',
        howToDoIt: 'Usa el patrón 1-3-6 dentro de la semana: lo aprendido el Día 1 se repasa brevemente el Día 2/3 y se vuelve a evocar el Día 6.',
        verifyBeforeContinuing: 'Cada micro-unidad debe aparecer al menos 2 veces después de su día inicial.',
        workspacePlaceholder: 'Escribe tu tabla de repasos espaciados (ej. U1 → Días 1, 3 y 6)...',
      },
      {
        id: 'ed-s8',
        stepNumber: 8,
        title: 'Diseñar preguntas de autoevaluación',
        whatToDo: 'Redacta mínimo 12 preguntas propias (2 a 3 por micro-unidad) que exijan explicar, comparar o aplicar.',
        howToDoIt: 'Evita preguntas de memoria literal; usa “¿Por qué ocurre…?”, “¿Qué pasaría si…?” y “Diferencia entre X y Y”.',
        verifyBeforeContinuing: 'Verifica que redactaste también los criterios breves de respuesta correcta aparte.',
        workspacePlaceholder: 'Escribe aquí tus primeras preguntas de autoevaluación (mínimo 6 para iniciar)...',
      },
      {
        id: 'ed-s9',
        stepNumber: 9,
        title: 'Registrar resultados',
        whatToDo: 'Crea un registro diario simple con 3 datos: sesión cumplida (Sí/No), porcentaje de aciertos en autoevaluación y temas dudosos.',
        howToDoIt: 'Al terminar cada sesión, anota sin juzgarte qué pregunta fallaste; esa lista se convierte en tu prioridad del siguiente repaso.',
        verifyBeforeContinuing: 'Asegúrate de tener definido el indicador numérico que registrarás cada día.',
        workspacePlaceholder: 'Registra aquí tus resultados reales del Día 1 al Día 7 conforme avances...',
      },
      {
        id: 'ed-s10',
        stepNumber: 10,
        title: 'Ajustar el plan',
        whatToDo: 'Al cerrar el Día 7, analiza qué bloque funcionó mejor, qué distractor apareció y qué ajustarás para la próxima semana.',
        howToDoIt: 'Aplica la regla de ajuste: mantén lo que superó 80 % de cumplimiento, recorta o cambia de hora el bloque que falló 2 veces.',
        verifyBeforeContinuing: 'Redacta 2 decisiones concretas de mejora para tu siguiente ciclo de 7 días.',
        workspacePlaceholder: 'Anota tu diagnóstico del Día 7 y 2 ajustes concretos para la siguiente semana...',
      },
    ],
    featuredArtifacts: [
      {
        title: 'Ejemplo resuelto de Sistema de Aprendizaje de 7 Días',
        subtitle: 'Caso modelo: preparación de examen de Estadística Descriptiva (45 min/día)',
        blocks: [
          {
            heading: 'Distribución semanal resuelta (Días 1 a 4)',
            badge: 'Fase de construcción',
            tone: 'info',
            body: '• Día 1 (19:00–19:45): U1 Media/Mediana/Moda (25m) + Hoja en blanco y 3 ejercicios sin ver notas (15m) + Registro (5m).\n• Día 2 (19:00–19:45): Repaso U1 (10m) + U2 Varianza y desviación (20m) + 3 preguntas abiertas (15m).\n• Día 3 (19:00–19:45): Repaso U2 (10m) + U3 Cuartiles y gráficos (20m) + Comparación sin apuntes (15m).\n• Día 4 (19:00–19:40): Repaso espaciado intercalado U1+U2+U3 con 9 problemas mezclados.',
          },
          {
            heading: 'Consolidación y ajuste (Días 5 a 7)',
            badge: 'Fase de dominio',
            tone: 'success',
            body: '• Día 5 (19:00–19:45): U4 Interpretación de sesgos (25m) + Explicación en voz alta Feynman (15m).\n• Día 6 (10:00–11:00): Repaso espaciado U1–U4 enfocado 100 % en errores previos.\n• Día 7 (10:00–10:45): Simulacro cronometrado de 15 reactivos sin apuntes → Resultado: 13/15 (87 %). Ajuste: reforzar cálculo manual de desviación.',
          },
        ],
      },
    ],
    downloadableTemplateName: 'AU-ED-101_Plantilla_Sistema_7_Dias.md',
    downloadableTemplateMarkdown: `# Sistema de Aprendizaje de 7 Días — AU-ED-101\n\n## Objetivo medible (Día 7)\n- Meta:\n- Criterio de logro:\n\n## Micro-unidades\n1. U1:\n2. U2:\n3. U3:\n4. U4:\n\n## Calendario de 7 días\n| Día | Horario y lugar | Contenido nuevo | Repaso espaciado | Técnica de recuperación | % Aciertos |\n| :--- | :--- | :--- | :--- | :--- | :--- |\n| Día 1 | | U1 | — | Hoja en blanco | |\n| Día 2 | | U2 | U1 | Preguntas abiertas | |\n| Día 3 | | U3 | U2 | Explicación Feynman | |\n| Día 4 | | Intercalado | U1 + U3 | Problemas mezclados | |\n| Día 5 | | U4 | U2 | Tarjetas activas | |\n| Día 6 | | Errores previos | U1–U4 | Recuerdo sin notas | |\n| Día 7 | | Simulacro final | Todo | Evaluación cronometrada | |\n\n## Banco de preguntas propias\n1.\n2.\n3.\n\n## Ajuste final del Día 7\n- Qué funcionó:\n- Qué distractor eliminar:\n- Cambio para la próxima semana:\n`,
    applicationGuide:
      'Ejecuta tu plan durante 7 días reales sin esperar a tener “el día perfecto”. Si pierdes una sesión, retómala en el bloque de margen sin reiniciar desde cero.',
    commonErrors: [
      {
        mistake: 'Planear 3 horas diarias irreales cuando solo dispones de 45 minutos con energía.',
        solution: 'Empieza con sesiones cortas cumplibles (35–45 min); la consistencia diaria supera los maratones esporádicos.',
      },
      {
        mistake: 'Confundir reconocimiento al releer apuntes con recuerdo real.',
        solution: 'Evalúa siempre con el cuaderno cerrado antes de dar una micro-unidad por aprendida.',
      },
      {
        mistake: 'Estudiar cada tema una sola vez sin programar retornos.',
        solution: 'Inserta bloques breves de 10 minutos de repaso espaciado los días 2/3 y 6.',
      },
    ],
    checklist: [
      'Definí un objetivo comprobable al Día 7 y lo dividí en 4 a 6 micro-unidades.',
      'Creé un calendario realista con horarios fijos y repasos espaciados.',
      'Redacté preguntas propias de autoevaluación con criterios de respuesta.',
      'Incluí un formato de registro diario y un plan de ajuste final.',
    ],
    deliverableSummary:
      'Plan operativo de aprendizaje de 7 días con calendario, micro-unidades, banco de preguntas de recuperación activa, tabla de seguimiento y conclusiones de ajuste.',
    evaluationCriteria: [
      {
        criterion: 'Claridad y realismo del objetivo y calendario',
        weight: '25 %',
        evidenceRequired: 'Objetivo medible + horarios acordes a la agenda real del estudiante.',
      },
      {
        criterion: 'Aplicación de recuperación activa y repaso espaciado',
        weight: '35 %',
        evidenceRequired: 'Cada micro-unidad incluye evocación sin apuntes y al menos 2 repasos programados.',
      },
      {
        criterion: 'Calidad de las preguntas de autoevaluación',
        weight: '20 %',
        evidenceRequired: 'Preguntas de comprensión y aplicación (no mera copia textual).',
      },
      {
        criterion: 'Registro y ajuste metacognitivo',
        weight: '20 %',
        evidenceRequired: 'Métrica de resultados y decisiones concretas de mejora.',
      },
    ],
    reflectionPrompts: [
      '¿Qué diferencia notaste entre intentar recordar sin apuntes frente a releer el mismo material?',
      '¿Cuál fue el horario o entorno donde lograste mayor concentración sostenida?',
    ],
  },

  // =========================================================================
  // 3. AU-DS-101 — Fundamentos del Diseño Gráfico desde Cero
  // =========================================================================
  {
    id: 'workshop-AU-DS-101',
    courseCode: 'NX-DS-101',
    officialAuCode: 'AU-DS-101',
    courseTitle: 'Fundamentos del Diseño Gráfico desde Cero',
    curricularPlacement: 'Unidad práctica integradora (conserva los 6 módulos oficiales de AU-DS-101)',
    projectName: 'Diseña una pieza gráfica promocional desde cero',
    estimatedTime: '90 a 120 minutos',
    whatYouWillBuild:
      'Crearás una pieza gráfica promocional real (ej. cartel digital o publicación promocional de un evento, taller o producto) aplicando retícula, jerarquía visual, paleta 60-30-10, pareja tipográfica y verificación de contraste WCAG.',
    practicalObjective:
      'Traducir un mensaje de comunicación en una pieza gráfica limpia, legible y exportada con especificaciones técnicas correctas para pantalla o impresión.',
    expectedOutcome:
      'Una pieza promocional terminada en PNG/JPG (y PDF si aplica) acompañada de una breve ficha de justificación (paleta HEX, fuentes, jerarquía y contraste verificado).',
    tools: [
      {
        name: 'Canva Free o Figma Free (o Photopea / Inkscape)',
        tier: 'Plan gratuito suficiente',
        purpose: 'Maquetar la pieza, aplicar retícula, tipografías y exportar en PNG/PDF.',
        freeAlternative: 'Inkscape (software libre) o Figma Starter gratuito.',
      },
      {
        name: 'WebAIM Contrast Checker o Adobe Color Contrast Analyzer',
        tier: 'Gratuita',
        purpose: 'Comprobar que el contraste texto/fondo cumpla mínimo 4.5:1.',
      },
      {
        name: 'Canva Pro / Adobe Creative Cloud',
        tier: 'Opcional de pago',
        purpose: 'Funciones avanzadas de redimensionamiento automático; NO son necesarias para este taller.',
        freeAlternative: 'Duplicar mesa de trabajo manualmente en Figma Free o Canva Free.',
      },
    ],
    prerequisites: [
      'Haber estudiado los Módulos 1 al 5 (composición, color, tipografía, jerarquía y exportación).',
      'Tener un evento, servicio, curso o producto real (o caso propio) que desees promocionar.',
    ],
    steps: [
      {
        id: 'ds-s1',
        stepNumber: 1,
        title: 'Definir el objetivo de comunicación',
        whatToDo: 'Determina qué acción exacta debe realizar la persona después de ver tu pieza.',
        howToDoIt: 'Redacta en una oración: “Esta pieza busca que [público] haga [acción concreta] antes de [fecha o condición]”.',
        verifyBeforeContinuing: 'Comprueba que hay UN solo objetivo principal (no tres anuncios distintos en el mismo cartel).',
        workspacePlaceholder: 'Escribe el objetivo único de comunicación de tu pieza...',
      },
      {
        id: 'ds-s2',
        stepNumber: 2,
        title: 'Identificar al público',
        whatToDo: 'Describe quién verá la pieza y en qué contexto (celular en redes, pantalla de computadora o cartel impreso).',
        howToDoIt: 'Anota rango de edad aproximado, necesidad principal y si leerá la pieza en 3 segundos en un teléfono.',
        verifyBeforeContinuing: 'Asegúrate de que el tono visual (sobrio, juvenil, técnico o cálido) corresponda a ese público.',
        workspacePlaceholder: 'Describe tu público y el canal donde verá la pieza...',
      },
      {
        id: 'ds-s3',
        stepNumber: 3,
        title: 'Redactar el mensaje principal',
        whatToDo: 'Organiza el texto en exactamente 3 niveles de lectura antes de abrir el editor gráfico.',
        howToDoIt: 'Nivel 1: Titular breve (máx. 7 palabras). Nivel 2: Subtítulo o dato clave (fecha/beneficio). Nivel 3: Llamado a la acción (CTA) y dato de contacto.',
        verifyBeforeContinuing: 'Elimina párrafos largos; si tu titular supera 8 palabras, sintetízalo.',
        visualExample: {
          label: 'Jerarquía textual limpia (3 niveles)',
          content: 'N1 Titular: Taller de Fotografía Urbana\nN2 Dato clave: Sábado 18 de mayo · 10:00 h · Cupo limitado\nN3 CTA: Inscríbete gratis en tuciudad.org/foto',
        },
        workspacePlaceholder: 'Escribe aquí tu Nivel 1 (Titular), Nivel 2 (Dato clave) y Nivel 3 (CTA)...',
      },
      {
        id: 'ds-s4',
        stepNumber: 4,
        title: 'Seleccionar un formato',
        whatToDo: 'Configura el lienzo con dimensiones exactas según el canal elegido.',
        howToDoIt: 'Post vertical redes: 1080 × 1350 px (4:5) en RGB; Historia: 1080 × 1920 px; Cartel impreso: A4 (210 × 297 mm) a 300 PPP.',
        verifyBeforeContinuing: 'Activa márgenes seguros (al menos 8 % del ancho en cada borde) para evitar que el texto toque las orillas.',
        workspacePlaceholder: 'Formato elegido (dimensiones, orientación, modo RGB/CMYK y márgenes)...',
      },
      {
        id: 'ds-s5',
        stepNumber: 5,
        title: 'Crear una paleta de colores',
        whatToDo: 'Define máximo 3 colores usando la regla 60-30-10 y registra sus códigos HEX.',
        howToDoIt: '60 % fondo dominante (neutro claro u oscuro), 30 % color estructural/texto principal, 10 % color de acento reservado solo para el CTA o palabra clave.',
        verifyBeforeContinuing: 'Verifica que el fondo no compita visualmente con el titular.',
        workspacePlaceholder: 'Registra tus códigos HEX: 60 % Fondo, 30 % Estructura/Texto, 10 % Acento...',
      },
      {
        id: 'ds-s6',
        stepNumber: 6,
        title: 'Elegir tipografías',
        whatToDo: 'Selecciona máximo 2 familias tipográficas compatibles: una para titulares y otra altamente legible para datos.',
        howToDoIt: 'Combina contraste de peso (ej. Archivo Bold para titular + Source Sans 3 Regular/SemiBold para detalles). Evita fuentes decorativas en textos pequeños.',
        verifyBeforeContinuing: 'Comprueba que el tamaño del texto secundario sea legible en una pantalla móvil pequeña.',
        workspacePlaceholder: 'Tipografía 1 (Titular + peso) y Tipografía 2 (Cuerpo/CTA + peso)...',
      },
      {
        id: 'ds-s7',
        stepNumber: 7,
        title: 'Construir la jerarquía visual',
        whatToDo: 'Establece una escala clara de tamaños donde el titular sea al menos 2× más grande que el texto secundario.',
        howToDoIt: 'Aplica la prueba de los 3 segundos: aléjate de la pantalla y verifica qué ves primero, segundo y tercero.',
        verifyBeforeContinuing: 'Si todo tiene el mismo tamaño o todo está en negrita, reduce el peso del texto secundario.',
        workspacePlaceholder: 'Anota tamaños en px/pt de Nivel 1, Nivel 2 y Nivel 3...',
      },
      {
        id: 'ds-s8',
        stepNumber: 8,
        title: 'Organizar los elementos',
        whatToDo: 'Alinea todos los bloques sobre una retícula invisible (ej. alineación izquierda consistente) y deja espacio en blanco respirable.',
        howToDoIt: 'Agrupa información relacionada por proximidad (fecha + hora juntas; botón CTA separado con aire alrededor). Mantén al menos 25 % de espacio vacío.',
        verifyBeforeContinuing: 'Comprueba que no hay elementos centrados al azar mezclados con bloques alineados a la izquierda.',
        workspacePlaceholder: 'Describe tu alineación, retícula y cómo distribuiste el espacio vacío...',
      },
      {
        id: 'ds-s9',
        stepNumber: 9,
        title: 'Revisar contraste y legibilidad',
        whatToDo: 'Audita tu pieza en WebAIM Contrast Checker y pruébala reducida al tamaño de un teléfono.',
        howToDoIt: 'Si usas fotografía de fondo, coloca un velo oscuro/claro (scrim) detrás del texto para alcanzar al menos 4.5:1 en texto normal y 3:1 en titulares.',
        verifyBeforeContinuing: 'Registra tu relación de contraste verificada (ej. 11.4:1) y corrige cualquier texto dudoso.',
        workspacePlaceholder: 'Relación de contraste verificada (Titular/Fondo y Cuerpo/Fondo) y ajustes hechos...',
      },
      {
        id: 'ds-s10',
        stepNumber: 10,
        title: 'Exportar la pieza en los formatos adecuados',
        whatToDo: 'Exporta el archivo final con nombre ordenado y verifica el archivo abierto fuera del editor.',
        howToDoIt: 'Para redes/web: PNG (si hay texto nítido e íconos) o JPG calidad 85–90 % en RGB. Para impresión: PDF estándar con fuentes incrustadas.',
        verifyBeforeContinuing: 'Abre el archivo exportado en tu visor de imágenes y comprueba que no haya pixelación, cortes ni faltas de ortografía.',
        workspacePlaceholder: 'Nombre del archivo exportado, formato, peso en KB/MB y verificación visual...',
      },
    ],
    featuredArtifacts: [
      {
        title: 'Comparación visual: Composición incorrecta vs. Composición mejorada',
        subtitle: 'Anatomía de un cartel promocional digital (1080 × 1350 px)',
        blocks: [
          {
            heading: 'Composición incorrecta (errores típicos)',
            badge: 'Evitar',
            tone: 'error',
            body: '• 5 tipografías mezcladas + texto amarillo sobre fondo verde claro (contraste 1.9:1, ilegible).\n• Todo centrado sin márgenes; las letras tocan los bordes de la foto.\n• 65 palabras en un mismo tamaño: el espectador no sabe si leer la fecha, el precio o el título primero.\n• Foto saturada detrás del texto sin velo de contraste.',
          },
          {
            heading: 'Composición mejorada (profesional)',
            badge: 'Correcto',
            tone: 'success',
            body: '• Paleta 60-30-10: fondo azul marino profundo (#0B1324), texto blanco cálido (#F8FAFC, contraste 16.8:1) y acento rojo coral (#EF4444) solo en el CTA.\n• 2 fuentes: Archivo Bold (72 px) para titular + Source Sans 3 Regular (28 px) para fecha y lugar.\n• Retícula de 12 columnas con márgenes de 96 px y 35 % de espacio en blanco.\n• Orden de lectura inmediato: 1) Titular → 2) Fecha y beneficio → 3) CTA.',
          },
        ],
      },
    ],
    downloadableTemplateName: 'AU-DS-101_Ficha_Pieza_Grafica.md',
    downloadableTemplateMarkdown: `# Ficha Técnica de Pieza Promocional — AU-DS-101\n\n## 1. Brief creativo\n- Objetivo único:\n- Público objetivo:\n- Canal y formato (px/mm):\n\n## 2. Jerarquía de mensaje (3 niveles)\n- Nivel 1 (Titular):\n- Nivel 2 (Subtítulo / datos):\n- Nivel 3 (CTA):\n\n## 3. Sistema visual\n- Paleta 60-30-10 (HEX): 60% [ ] | 30% [ ] | 10% [ ]\n- Tipografía titular:\n- Tipografía cuerpo:\n- Contraste verificado (WCAG): [ ]:1\n\n## 4. Exportación verificada\n- Archivo:\n- Formato y resolución:\n`,
    applicationGuide:
      'Muestra tu pieza terminada durante 3 segundos a otra persona y pregúntale qué entendió y qué acción debía tomar. Si dudó, ajusta jerarquía o contraste antes de publicarla.',
    commonErrors: [
      {
        mistake: 'Llenar cada rincón vacío con íconos, formas decorativas o sombras excesivas.',
        solution: 'El espacio en blanco dirige la vista hacia el mensaje; elimina todo elemento que no comunique.',
      },
      {
        mistake: 'Colocar texto directo sobre fotografías con zonas claras y oscuras mezcladas.',
        solution: 'Usa un degradado oscuro/claro o un contenedor sólido detrás del texto para garantizar legibilidad.',
      },
      {
        mistake: 'Exportar una imagen diminuta y estirarla luego en redes.',
        solution: 'Trabaja desde el inicio en la resolución real del formato destino (ej. 1080 × 1350 px).',
      },
    ],
    checklist: [
      'La pieza comunica un objetivo claro en menos de 3 segundos.',
      'Usé máximo 2 familias tipográficas y paleta 60-30-10.',
      'Todos los elementos respetan márgenes y alineación consistente.',
      'El contraste supera 4.5:1 y el archivo exportado se ve nítido en celular.',
    ],
    deliverableSummary:
      'Pieza gráfica promocional exportada en PNG/JPG o PDF acompañada de su ficha técnica de justificación (objetivo, paleta HEX, tipografía y contraste).',
    evaluationCriteria: [
      {
        criterion: 'Claridad del mensaje y jerarquía de 3 niveles',
        weight: '30 %',
        evidenceRequired: 'Orden de lectura inequívoco entre titular, información clave y CTA.',
      },
      {
        criterion: 'Composición, alineación y uso del espacio vacío',
        weight: '25 %',
        evidenceRequired: 'Márgenes consistentes y ausencia de saturación visual.',
      },
      {
        criterion: 'Color, tipografía y contraste accesible',
        weight: '25 %',
        evidenceRequired: 'Máximo 2 tipografías, paleta equilibrada y contraste WCAG ≥ 4.5:1.',
      },
      {
        criterion: 'Calidad técnica de exportación y justificación',
        weight: '20 %',
        evidenceRequired: 'Archivo nítido en resolución correcta + ficha técnica completa.',
      },
    ],
    reflectionPrompts: [
      '¿Qué elemento eliminaste durante el proceso que hizo que la pieza se viera más profesional?',
      '¿Cómo cambió la legibilidad al revisar tu diseño en el tamaño real de un celular?',
    ],
  },

  // =========================================================================
  // 4. AU-MP-101 — Creación de Videos Digitales desde Cero
  // =========================================================================
  {
    id: 'workshop-AU-MP-101',
    courseCode: 'NX-MP-101',
    officialAuCode: 'AU-MP-101',
    courseTitle: 'Creación de Videos Digitales desde Cero',
    curricularPlacement: 'Unidad práctica integradora (conserva los 6 módulos oficiales de AU-MP-101)',
    projectName: 'Produce un video digital de principio a fin',
    estimatedTime: '2 a 3 horas (divisible en preproducción, rodaje y edición)',
    whatYouWillBuild:
      'Planificarás, grabarás (o ensamblarás), editarás, subtitularás y exportarás un video corto completo de 45 a 90 segundos con documentación básica de producción (guion, storyboard y lista de planos).',
    practicalObjective:
      'Recorrer las tres fases reales de la producción audiovisual (preproducción, rodaje y postproducción) con control de narrativa, encuadre, audio claro y exportación óptima.',
    expectedOutcome:
      'Un video MP4 (H.264) de 45 a 90 segundos con audio limpio, ritmo fluido y subtítulos legibles, acompañado de su guion técnico, storyboard y lista de planos.',
    tools: [
      {
        name: 'Teléfono celular actual (cámara trasera) + luz natural de ventana',
        tier: 'Gratuita',
        purpose: 'Grabar tus planos en 1080p a 30 fps con estabilidad.',
      },
      {
        name: 'CapCut Free, DaVinci Resolve Free o Clipchamp gratuito',
        tier: 'Plan gratuito suficiente',
        purpose: 'Montar secuencias, nivelar audio, añadir subtítulos y exportar en MP4.',
        freeAlternative: 'Shotcut o Kdenlive (software libre sin marcas de agua).',
      },
      {
        name: 'Funciones Pro de CapCut / música comercial licenciada',
        tier: 'Opcional de pago',
        purpose: 'Efectos premium y plantillas Pro; NO son obligatorios.',
        freeAlternative: 'YouTube Audio Library (música libre de regalías) y subtítulos manuales limpios.',
      },
    ],
    prerequisites: [
      'Haber cursado los Módulos 1 al 5 (narrativa, guion, planos, iluminación/audio y edición).',
      'Contar con al menos 500 MB libres en tu teléfono o computadora.',
    ],
    steps: [
      {
        id: 'mp-s1',
        stepNumber: 1,
        title: 'Definir la idea',
        whatToDo: 'Elige un tema concreto que puedas explicar o demostrar visualmente en 45 a 90 segundos.',
        howToDoIt: 'Formula la premisa en una frase: “Mostrar cómo [acción/tema] en 3 pasos claros para [audiencia]”.',
        verifyBeforeContinuing: 'Comprueba que puedes grabar todo en tu entorno real sin requerir locaciones inaccesibles.',
        workspacePlaceholder: 'Escribe tu idea en una frase y la duración objetivo (45–90 s)...',
      },
      {
        id: 'mp-s2',
        stepNumber: 2,
        title: 'Establecer el objetivo del video',
        whatToDo: 'Define formato (vertical 9:16 o horizontal 16:9), plataforma destino y acción esperada al final.',
        howToDoIt: 'Anota qué debe saber o hacer el espectador al terminar de ver el video.',
        verifyBeforeContinuing: 'Confirma que mantendrás la misma orientación (vertical u horizontal) en todas las tomas.',
        workspacePlaceholder: 'Objetivo, plataforma destino y orientación (9:16 o 16:9)...',
      },
      {
        id: 'mp-s3',
        stepNumber: 3,
        title: 'Crear un guion breve',
        whatToDo: 'Escribe un guion de 110 a 190 palabras dividido en Gancho (0–5 s), Desarrollo (3 puntos) y Cierre.',
        howToDoIt: 'Léelo en voz alta con cronómetro: ~130 palabras equivalen aproximadamente a 60 segundos hablados con naturalidad.',
        verifyBeforeContinuing: 'Comprueba que los primeros 5 segundos plantean una pregunta, dato visual o promesa concreta.',
        visualExample: {
          label: 'Ejemplo de guion a dos columnas (60 s)',
          content: '[00:00–00:05] VISUAL: Plano detalle preparando café. AUDIO: “Tres ajustes simples que duplican la claridad de tus videos con celular.”\n[00:05–00:20] VISUAL: Plano medio junto a ventana. AUDIO: “Primero: colócate frente a la luz, nunca dándole la espalda.”\n[00:20–00:45] VISUAL: Plano detalle acercando micrófono + pantalla limpia. AUDIO: “Segundo y tercero: acerca el audio y limpia el lente antes de grabar.”\n[00:45–00:55] VISUAL: Comparativa antes/después. AUDIO: “Aplícalo hoy en tu próxima toma.”',
        },
        workspacePlaceholder: 'Escribe tu guion breve (Gancho, Desarrollo y Cierre) con duración medida...',
      },
      {
        id: 'mp-s4',
        stepNumber: 4,
        title: 'Organizar las escenas',
        whatToDo: 'Divide el guion en 4 a 6 escenas numeradas indicando lugar y momento del día.',
        howToDoIt: 'Agrupa las escenas que comparten la misma ubicación para grabarlas juntas y ahorrar tiempo.',
        verifyBeforeContinuing: 'Cada escena debe aportar información visual distinta (evita 60 segundos estáticos sin cortes ni planos de apoyo).',
        workspacePlaceholder: 'Lista tus 4 a 6 escenas numeradas con ubicación...',
      },
      {
        id: 'mp-s5',
        stepNumber: 5,
        title: 'Diseñar un storyboard',
        whatToDo: 'Dibuja en papel (aunque sea con figuras simples) 4 a 6 recuadros mostrando qué entra en el cuadro en cada escena.',
        howToDoIt: 'Debajo de cada recuadro escribe: número de escena, acción visual y línea de audio correspondiente.',
        verifyBeforeContinuing: 'Verifica que el sujeto principal respete la regla de tercios y deje espacio para subtítulos abajo.',
        workspacePlaceholder: 'Describe cada cuadro de tu storyboard (Escena 1 a Escena 6)...',
      },
      {
        id: 'mp-s6',
        stepNumber: 6,
        title: 'Elaborar una lista de planos',
        whatToDo: 'Crea tu checklist de rodaje con tipo de plano (Plano General, Plano Medio, Primer Plano, Plano Detalle / B-roll).',
        howToDoIt: 'Incluye al menos 2 planos de recurso (B-roll) para cubrir cortes de voz y dar dinamismo.',
        verifyBeforeContinuing: 'Comprueba que cada plano tiene una duración estimada y sabes cómo sostendrás la cámara.',
        workspacePlaceholder: 'Lista tus planos (P1 Plano Medio, P2 Plano Detalle B-roll...)...',
      },
      {
        id: 'mp-s7',
        stepNumber: 7,
        title: 'Planificar imagen y sonido',
        whatToDo: 'Prepara tu set antes de presionar REC: limpia el lente, ubica luz frontal suave y reduce el eco.',
        howToDoIt: 'Apaga ventiladores/ruidos de fondo, coloca el teléfono sobre un soporte firme y haz una prueba de 5 segundos escuchándola con audífonos.',
        verifyBeforeContinuing: '¿Tu voz se oye clara y sin saturación en la prueba de 5 segundos?',
        workspacePlaceholder: 'Anota tu configuración de luz, soporte de cámara y prueba de audio...',
      },
      {
        id: 'mp-s8',
        stepNumber: 8,
        title: 'Grabar o reunir el material visual',
        whatToDo: 'Graba todos los planos de tu lista dejando 2 segundos extra antes de hablar y 2 segundos al terminar.',
        howToDoIt: 'Haz 2 tomas de cada plano clave y organiza los clips en una carpeta nombrada por escena (`01_gancho`, `02_broll`).',
        verifyBeforeContinuing: 'Revisa que ningún clip clave quedó desenfocado o con audio cortado antes de desmontar el set.',
        workspacePlaceholder: 'Registra los clips grabados y cuáles seleccionaste como mejores tomas...',
      },
      {
        id: 'mp-s9',
        stepNumber: 9,
        title: 'Editar las secuencias',
        whatToDo: 'Arma primero el corte en bruto (solo voz y orden narrativo), luego recorta pausas largas y superpone tus planos B-roll.',
        howToDoIt: 'Usa cortes limpios al corte; evita transiciones estridentes cada 2 segundos que distraen del contenido.',
        verifyBeforeContinuing: 'Reproduce el montaje sin música: ¿el ritmo se sostiene por sí solo?',
        workspacePlaceholder: 'Documenta el orden de tu línea de tiempo y los cortes realizados...',
      },
      {
        id: 'mp-s10',
        stepNumber: 10,
        title: 'Añadir audio y subtítulos',
        whatToDo: 'Nivela la voz como pista principal, añade música libre de regalías muy suave (-20 a -24 dB bajo la voz) y agrega subtítulos legibles.',
        howToDoIt: 'Coloca los subtítulos dentro de la zona segura (no pegados al borde inferior), máximo 2 líneas por bloque y alto contraste.',
        verifyBeforeContinuing: 'Comprueba la ortografía de cada subtítulo y verifica que la música nunca tape la voz.',
        workspacePlaceholder: 'Indica pista musical libre usada, niveles de volumen y revisión de subtítulos...',
      },
      {
        id: 'mp-s11',
        stepNumber: 11,
        title: 'Exportar el video',
        whatToDo: 'Exporta en MP4 (códec H.264), resolución 1080p, 30 fps y audio AAC 48 kHz.',
        howToDoIt: 'Verifica que el editor gratuito no deje marca de agua cubriendo información importante (usa DaVinci Resolve, Shotcut o Clipchamp si necesitas exportación limpia).',
        verifyBeforeContinuing: 'Comprueba el tamaño final del archivo y que reproduce correctamente fuera del editor.',
        workspacePlaceholder: 'Especificaciones finales del archivo exportado (resolución, fps, duración, peso)...',
      },
      {
        id: 'mp-s12',
        stepNumber: 12,
        title: 'Revisar su calidad final',
        whatToDo: 'Haz una revisión completa en celular y con audífonos: imagen, sincronía audio-labios, subtítulos y volumen.',
        howToDoIt: 'Mira los primeros 5 segundos en silencio para confirmar que los subtítulos y el encuadre enganchan incluso sin sonido.',
        verifyBeforeContinuing: 'Si detectas un corte brusco o error de ortografía en subtítulos, corrígelo y vuelve a exportar.',
        workspacePlaceholder: 'Resultado de tu revisión final (qué verificaste y qué ajustaste)...',
      },
    ],
    featuredArtifacts: [
      {
        title: 'Modelo de Storyboard + Esquema de Montaje',
        subtitle: 'Estructura de línea de tiempo para video educativo de 60 segundos',
        blocks: [
          {
            heading: 'Pista V2 (Planos de apoyo / B-roll y títulos)',
            badge: 'Video superior',
            tone: 'info',
            body: '00:00–00:05 Título breve en tercio superior | 00:12–00:20 B-roll plano detalle | 00:34–00:44 Comparativa visual | 00:52–01:00 Tarjeta de cierre.',
          },
          {
            heading: 'Pista V1 (Plano principal A-roll)',
            badge: 'Video base',
            tone: 'neutral',
            body: 'Plano medio bien iluminado con cortes limpios (jump cuts sutiles o cubiertos por B-roll) eliminando muletillas y silencios > 0.5 s.',
          },
          {
            heading: 'Pistas A1 y A2 (Audio equilibrado)',
            badge: 'Mezcla',
            tone: 'success',
            body: 'A1 Voz principal: entre -6 dB y -12 dB (reducción de ruido suave).\nA2 Música libre de regalías: entre -22 dB y -26 dB con fade-out de 1.5 s al cierre.',
          },
        ],
      },
    ],
    downloadableTemplateName: 'AU-MP-101_Carpeta_Produccion_Video.md',
    downloadableTemplateMarkdown: `# Carpeta de Producción Audiovisual — AU-MP-101\n\n## 1. Idea y objetivo\n- Premisa:\n- Duración objetivo (45–90 s):\n- Formato (9:16 o 16:9):\n\n## 2. Guion a dos columnas\n| Tiempo | Escena / Plano | Acción visual | Voz / Audio |\n| :--- | :--- | :--- | :--- |\n| 00:00–00:05 | E1 (Gancho) | | |\n| 00:05–00:25 | E2 | | |\n| 00:25–00:45 | E3 | | |\n| 00:45–01:00 | E4 (Cierre) | | |\n\n## 3. Lista de planos y recursos\n- [ ] P1:\n- [ ] P2 (B-roll):\n- [ ] P3 (B-roll):\n\n## 4. Control de calidad final\n- [ ] Voz clara sin saturación y música por debajo de -20 dB.\n- [ ] Subtítulos sin faltas de ortografía y dentro de zona segura.\n- [ ] Exportado en MP4 H.264 1080p 30fps.\n`,
    applicationGuide:
      'Completa las 3 fases en bloques separados (preproducción hoy, rodaje y edición en tu siguiente sesión) para experimentar un flujo real sin improvisar frente a cámara.',
    commonErrors: [
      {
        mistake: 'Grabar con una ventana brillante justo detrás de ti (contraluz extremo).',
        solution: 'Gira 180° para que la ventana ilumine tu rostro frontal o lateralmente a 45°.',
      },
      {
        mistake: 'Poner la música casi al mismo volumen que la voz.',
        solution: 'Baja la música al menos 18–22 dB respecto a tu voz y comprueba el resultado en bocinas de celular.',
      },
      {
        mistake: 'Colocar subtítulos muy abajo donde las interfaces de redes sociales los tapan.',
        solution: 'Sube los subtítulos al tercio inferior seguro (20 % por encima del borde inferior).',
      },
    ],
    checklist: [
      'Redacté guion breve, organicé escenas, storyboard y lista de planos antes de grabar.',
      'Verifiqué iluminación y audio limpio con una prueba de 5 segundos.',
      'Edité en secuencia fluida incorporando al menos 2 planos B-roll y subtítulos revisados.',
      'Exporté en MP4 1080p y revisé el archivo terminado en celular.',
    ],
    deliverableSummary:
      'Video digital terminado de 45 a 90 segundos en formato MP4 (1080p) junto con su documentación de producción (guion, storyboard y lista de planos).',
    evaluationCriteria: [
      {
        criterion: 'Preproducción completa (guion, storyboard y lista de planos)',
        weight: '25 %',
        evidenceRequired: 'Documentación coherente previa al rodaje.',
      },
      {
        criterion: 'Calidad de imagen, encuadre y estabilidad',
        weight: '25 %',
        evidenceRequired: 'Iluminación clara, lente limpio y orientación consistente.',
      },
      {
        criterion: 'Ritmo de montaje, claridad de audio y subtítulos',
        weight: '30 %',
        evidenceRequired: 'Voz inteligible sobre música controlada y subtítulos sin errores.',
      },
      {
        criterion: 'Exportación y revisión final',
        weight: '20 %',
        evidenceRequired: 'Archivo MP4 funcional verificado en reproducción real.',
      },
    ],
    reflectionPrompts: [
      '¿Cuánto tiempo te ahorró en edición el haber escrito guion y lista de planos antes de grabar?',
      '¿Qué mejora técnica específica (audio, luz o ritmo) aplicarás en tu próximo video?',
    ],
  },
];
