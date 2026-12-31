import type { CourseFlashcardDeck } from './types';

export const AI_AND_MEDIA_FLASHCARD_DECKS: Pick<
  Record<
    | 'NX-AI-101'
    | 'NX-EV-101'
    | 'NX-NV-101'
    | 'NX-AC-101'
    | 'NX-SA-101'
    | 'NX-MP-101'
    | 'NX-AV-101',
    CourseFlashcardDeck
  >,
  | 'NX-AI-101'
  | 'NX-EV-101'
  | 'NX-NV-101'
  | 'NX-AC-101'
  | 'NX-SA-101'
  | 'NX-MP-101'
  | 'NX-AV-101'
> = {
  'NX-AI-101': {
    courseCode: 'NX-AI-101',
    officialCode: 'AU-AI-101',
    deckTitle: 'Flashcards de Repaso Activo · Inteligencia Artificial desde Cero',
    deckSubtitle:
      'Entrena prompts estructurados, verificación crítica de alucinaciones, privacidad y automatización responsable.',
    cards: [
      {
        id: 'ai-fc-1',
        moduleRef: 'M1',
        category: 'Concepto clave',
        front:
          'Un compañero afirma que un modelo de lenguaje «entiende y busca en una enciclopedia exacta» cada vez que responde. ¿Qué está haciendo realmente un LLM?',
        back:
          'Un modelo de lenguaje predice los tokens más probables según patrones aprendidos en su entrenamiento y el contexto de la conversación. No razona como un humano ni garantiza verdad fáctica por sí solo.',
        takeaway: 'Probabilidad lingüística ≠ verificación factual automática.',
      },
      {
        id: 'ai-fc-2',
        moduleRef: 'M2',
        category: 'Decisión técnica',
        front:
          'Le pediste a un asistente «hazme un correo para clientes» y devolvió un texto genérico. ¿Qué 4 piezas debes incluir en el prompt para obtener un borrador útil?',
        back:
          'Define Rol (quién redacta), Contexto/Audiencia (a quién va dirigido y situación), Tarea concreta (qué debe lograr) y Formato/Restricciones (extensión, tono, sin tecnicismos ni promesas falsas).',
        takeaway: 'Contexto + Objetivo + Formato + Límites eliminan respuestas genéricas.',
      },
      {
        id: 'ai-fc-3',
        moduleRef: 'M2',
        category: 'Escenario real',
        front:
          'Necesitas que la IA clasifique 40 comentarios de alumnos en 3 categorías exactas con el mismo formato de salida. ¿Qué técnica de prompting es más efectiva?',
        back:
          'Usa Few-Shot Prompting: entrega 2 o 3 ejemplos reales de entrada y salida exacta antes de pegar la lista nueva, e indica explícitamente qué hacer si un comentario es ambiguo.',
        takeaway: 'Mostrar 2–3 ejemplos concretos guía mejor que explicar en abstracto.',
      },
      {
        id: 'ai-fc-4',
        moduleRef: 'M3',
        category: 'Error común',
        front:
          'Al resumir un contrato laboral, la IA cita un artículo legal que suena muy convincente. ¿Cuál es el error más riesgoso al confiar en esa cita sin comprobarla?',
        back:
          'Caer en una alucinación plausible: los LLM pueden fabricar leyes, cifras, autores o URLs con tono seguro. Todo dato legal, médico, financiero o bibliográfico debe contrastarse en la fuente primaria oficial.',
        takeaway: 'Fluidez y seguridad en el tono nunca prueban veracidad.',
      },
      {
        id: 'ai-fc-5',
        moduleRef: 'M3',
        category: 'Escenario real',
        front:
          'Quieres usar un chat de IA gratuito para redactar un informe con nombres completos, CURP y estados de cuenta de clientes. ¿Qué debes hacer antes de pegar el texto?',
        back:
          'Anonimiza o reemplaza todos los datos personales identificables (PII), contraseñas y cifras confidenciales por etiquetas ficticias («Cliente A», «Monto X») y revisa la configuración de privacidad del proveedor.',
        takeaway: 'Nunca pegues PII, claves ni información confidencial en chats públicos.',
      },
      {
        id: 'ai-fc-6',
        moduleRef: 'M4',
        category: 'Decisión técnica',
        front:
          'Debes preparar una propuesta compleja de 5 secciones y el modelo se desvía al pedirle todo de una sola vez. ¿Cómo replanteas el flujo?',
        back:
          'Aplica descomposición en cadena (prompt chaining): paso 1 índice y criterios, paso 2 borrador por sección con tu revisión intermedia, paso 3 edición de consistencia y verificación final.',
        takeaway: 'Dividir en pasos cortos con revisión humana multiplica la calidad.',
      },
      {
        id: 'ai-fc-7',
        moduleRef: 'M5',
        category: 'Error común',
        front:
          'Un equipo conecta una automatización para que la IA responda reclamos bancarios directamente sin revisión humana. ¿Por qué falla este diseño?',
        back:
          'En tareas de alto impacto (dinero, salud, reclamos legales), la IA debe actuar en modo borrador o clasificación asistida con «human-in-the-loop» antes de enviar respuestas externas.',
        takeaway: 'Automatiza lo repetitivo; mantén supervisión humana en decisiones críticas.',
      },
      {
        id: 'ai-fc-8',
        moduleRef: 'M5',
        category: 'Concepto clave',
        front:
          'En 2026 existen decenas de herramientas de IA nuevas cada mes. ¿Qué hábito evita quedar obsoleto cuando cambia una interfaz?',
        back:
          'Dominar principios transferibles: formular problemas claros, dar contexto estructurado, comparar respuestas entre 2 modelos distintos (ej. ChatGPT, Claude, Gemini) y auditar la salida antes de usarla.',
        takeaway: 'El criterio humano y la estructura del prompt sobreviven a cualquier app.',
      },
      {
        id: 'ai-fc-9',
        moduleRef: 'M6',
        category: 'Escenario real',
        front:
          'Presentas un informe académico o laboral apoyado con IA para lluvia de ideas y corrección de estilo. ¿Cuál es la buena práctica ética alineada con UNESCO?',
        back:
          'Declarar de forma transparente en qué etapa intervino la IA (esquema o revisión), conservar autoría y criterio propios en el argumento central y asumir responsabilidad total por cada dato publicado.',
        takeaway: 'La IA asiste el proceso; la autoría y responsabilidad siempre son humanas.',
      },
    ],
  },

  'NX-EV-101': {
    courseCode: 'NX-EV-101',
    officialCode: 'AU-EV-101',
    deckTitle: 'Flashcards de Repaso Activo · Edición de Video con Ayuda de IA',
    deckSubtitle:
      'Refuerza proxies, edición basada en texto, ritmo 0–3 s, audio -14 LUFS, rotoscopia IA y exportación QC.',
    cards: [
      {
        id: 'ev-fc-1',
        moduleRef: 'M1',
        category: 'Decisión técnica',
        front:
          'Tu computadora se traba al reproducir clips 4K H.265 antes de empezar a cortar. ¿Qué acción resuelve la fluidez sin dañar la calidad del render final?',
        back:
          'Generar archivos Proxy ligeros (720p/1080p en códec amigable para edición) en DaVinci Resolve o Premiere Pro: editas fluido con los proxies y el software exporta automáticamente usando los originales 4K.',
        takeaway: 'Los proxies aceleran la edición sin reducir la resolución del master final.',
      },
      {
        id: 'ev-fc-2',
        moduleRef: 'M1',
        category: 'Escenario real',
        front:
          'Tienes una entrevista de 28 minutos con muchas pausas y muletillas y solo 40 minutos para armar el primer corte. ¿Qué función de IA ahorra más tiempo primero?',
        back:
          'Edición basada en texto (Text-Based Editing en Premiere Pro, DaVinci Resolve o Descript) + eliminación automática de silencios con margen de respiración (100–200 ms) para no sonar robótico.',
        takeaway: 'Corta por transcripción primero; afina ritmo y respiraciones en la línea de tiempo.',
      },
      {
        id: 'ev-fc-3',
        moduleRef: 'M2',
        category: 'Error común',
        front:
          'En un video vertical de 45 s, los primeros 4 segundos muestran un logo animado y un saludo lento («Hola amigos, bienvenidos...»). ¿Qué ocurre en la curva de retención?',
        back:
          'Pierdes más de la mitad de la audiencia antes del segundo 3. Abre con un gancho visual + promesa directa en 0–3 s y usa cortes J/L o B-roll para dar dinamismo desde el primer compás.',
        takeaway: 'Elimina saludos largos: el conflicto o valor debe arrancar en 0–3 s.',
      },
      {
        id: 'ev-fc-4',
        moduleRef: 'M2',
        category: 'Concepto clave',
        front:
          '¿Qué diferencia práctica existe entre un J-Cut y un L-Cut al editar entrevistas o explicaciones en video?',
        back:
          'En un J-Cut el audio de la siguiente escena entra antes de que cambie la imagen (anticipa y suaviza el corte); en un L-Cut el audio de la escena actual continúa sobre la siguiente imagen o B-roll.',
        takeaway: 'Los cortes J/L ocultan el salto visual y mantienen el flujo narrativo.',
      },
      {
        id: 'ev-fc-5',
        moduleRef: 'M3',
        category: 'Decisión técnica',
        front:
          'Aplicaste un filtro de limpieza vocal con IA al 100 % y la voz suena metálica y artificial. ¿Cómo corrige un editor profesional ese problema?',
        back:
          'Reduce la intensidad (mix entre 35 % y 65 %) para conservar armónicos naturales, aplica EQ suave y normaliza la mezcla final hacia -14 LUFS integrados con pico verdadero máximo en -1.0 dBTP.',
        takeaway: 'La limpieza vocal sutil + -14 LUFS / -1.0 dBTP evita artefactos metálicos.',
      },
      {
        id: 'ev-fc-6',
        moduleRef: 'M3',
        category: 'Error común',
        front:
          'Generaste subtítulos automáticos con IA en 2026 y exportaste de inmediato sin leerlos. ¿Qué 2 fallos críticos suelen colarse?',
        back:
          'Errores en nombres propios/términos técnicos y ubicación fuera de zona segura (tapados por la interfaz de TikTok/Reels). Revisa texto línea por línea, limita a 2 líneas claras y respeta alto contraste W3C WAI.',
        takeaway: 'Subtítulo automático = borrador rápido que siempre exige revisión humana y zona segura.',
      },
      {
        id: 'ev-fc-7',
        moduleRef: 'M4',
        category: 'Escenario real',
        front:
          'Necesitas colocar un título detrás de la persona que habla sin haber grabado con pantalla verde. ¿Qué técnica IA aplicas?',
        back:
          'Rotoscopia asistida por IA (Magic Mask en DaVinci Resolve, Auto Cutout en CapCut o Roto Brush) para aislar al sujeto en la pista superior y situar la tipografía entre el fondo y el personaje.',
        takeaway: 'La máscara neuronal crea profundidad profesional sin croma físico.',
      },
      {
        id: 'ev-fc-8',
        moduleRef: 'M4',
        category: 'Decisión técnica',
        front:
          'Usaste Auto Reframe para pasar un video horizontal 16:9 a vertical 9:16, pero en una toma con dos personas el encuadre corta caras. ¿Cuál es el ajuste correcto?',
        back:
          'Revisar manualmente las escenas conflictivas con keyframes de posición/escala o alternar planos individuales (split-screen o corte entre hablantes) en lugar de confiar ciegamente en el reencuadre automático.',
        takeaway: 'Auto Reframe ahorra 80 % del trabajo; el ojo humano resuelve encuadres complejos.',
      },
      {
        id: 'ev-fc-9',
        moduleRef: 'M6',
        category: 'Concepto clave',
        front:
          'Terminaste un proyecto para cliente con material bruto, proyecto editable y master final. ¿Cómo protege tu trabajo la regla 3-2-1?',
        back:
          'Mantener 3 copias de los archivos críticos, en 2 soportes físicos distintos (ej. SSD interno + disco externo) y al menos 1 copia fuera de sitio (nube cifrada), además de un QC final de audio, sincronía y cortes negros.',
        takeaway: 'Regla 3-2-1 + QC completo antes de entregar evita pérdidas irreversibles.',
      },
    ],
  },

  'NX-NV-101': {
    courseCode: 'NX-NV-101',
    officialCode: 'AU-NV-101',
    deckTitle: 'Flashcards de Repaso Activo · Micro-Novelas y Series Virales con IA',
    deckSubtitle:
      'Domina casting de distintos países, complexión física, expresiones fotorrealistas, guion de 4 tiempos, voces internacionales y lip-sync limpio.',
    cards: [
      {
        id: 'nv-fc-1',
        moduleRef: 'M1',
        category: 'Concepto clave',
        front:
          '¿Por qué una micro-novela de «costumbrismo surrealista» retiene mejor que una escena fantástica futurista en formato vertical?',
        back:
          'Porque ancla un elemento absurdo o sobrenatural dentro de un espacio doméstico o cotidiano hiperreconocible (cocina de azulejo, patio, palapa pesquera) donde los personajes reaccionan con lógica diaria.',
        takeaway: 'Entorno real y cercano + conflicto insólito tratado con normalidad = humor magnético.',
      },
      {
        id: 'nv-fc-2',
        moduleRef: 'M1',
        category: 'Error común',
        front:
          'En tu primer episodio introduces 7 personajes y 5 locaciones distintas en 50 segundos. ¿Qué problema estructural creas?',
        back:
          'Saturas la memoria del espectador y multiplicas el costo de consistencia visual. Una micro-novela efectiva usa 2–3 arquetipos opuestos y 1–2 locaciones ancla reutilizables.',
        takeaway: 'Menos personajes y locaciones fijas = mayor identidad de serie y menos errores de continuidad.',
      },
      {
        id: 'nv-fc-3',
        moduleRef: 'M2',
        category: 'Decisión técnica',
        front:
          'Diseñaste un dúo de comedia (un pescador muy corpulento y una abuela menuda) y la IA adelgaza al hombre y promedia sus estaturas al ponerlos juntos. ¿Cómo lo evitas?',
        back:
          'Bloquea el somatotipo en la vista de cuerpo entero de cada Character Sheet, asigna tercios explícitos en el prompt especificando complexión y altura relativa, o inserta al segundo personaje en dos tiempos (plate + inpainting).',
        takeaway: 'Somatotipo bloqueado + tercios explícitos preservan el contraste físico entre personajes.',
      },
      {
        id: 'nv-fc-4',
        moduleRef: 'M2',
        category: 'Error común',
        front:
          'Al crear un personaje de otro país y pedirle una expresión intensa de shock o regaño, la IA lo vuelve caricatura plástica o le pone un disfraz estereotipado. ¿Cómo lo corriges?',
        back:
          'Construye la procedencia con vestuario cotidiano real del clima/oficio (no disfraces turísticos), incluye un kit de 5 expresiones fotorrealistas en tu hoja maestra y exige piel con poros, arrugas reales y luz natural motivada.',
        takeaway: 'Realismo cultural cotidiano + pliegues anatómicos reales mantienen la expresión intensa creíble.',
      },
      {
        id: 'nv-fc-5',
        moduleRef: 'M3',
        category: 'Escenario real',
        front:
          'Quieres que tu episodio de 50 s genere comentarios y ganas de ver la «Parte 2» sin engañar a la audiencia. ¿Cómo estructurar los 4 tiempos y disparadores?',
        back:
          '1) Gancho inmediato (0–3 s) apoyado en un disparador visual fuerte (como un contraste de escala absurda o una TV vieja), 2) Detonante y escalada con diálogos fieles al país del personaje, 3) Giro o remate cómico, 4) Cliffhanger honesto que abre la siguiente pregunta.',
        takeaway: 'Un buen cliffhanger resuelve la broma del episodio mientras siembra la intriga del siguiente.',
      },
      {
        id: 'nv-fc-6',
        moduleRef: 'M4',
        category: 'Decisión técnica',
        front:
          'Necesitas animar una reacción de sobresalto cómico intenso (ojos muy abiertos, mano al pecho) en Image-to-Video sin que la cara se derrita ni se vuelva de goma. ¿Qué regla aplicas?',
        back:
          'Parte siempre de un keyframe que ya tenga la postura y tensión facial base (desde tu Expression Sheet), describe anclas musculares concretas con peso corporal fiel a la complexión y mantén la cámara fija o con push-in mínimo.',
        takeaway: 'Keyframe ya expresivo + una acción física precisa + cámara sobria = comedia física sin deformaciones.',
      },
      {
        id: 'nv-fc-7',
        moduleRef: 'M5',
        category: 'Decisión técnica',
        front:
          'Necesitas que un personaje suene genuinamente de otro país (Argentina, Colombia, España o Caribe), pero no dominas ese acento. ¿Qué flujo profesional evita sonar a parodia?',
        back:
          'Evita imitar mal el acento con tu propia voz en STS. Usa una voz nativa verificada de ese país (o Voice Design geográfico) con un guion escrito en su sintaxis real (voseo/ustedeo), o aplica STS usando una pista guía seca grabada por un colaborador nativo con consentimiento.',
        takeaway: 'Acento auténtico = sintaxis real del país + voz nativa verificada o STS con intérprete nativo.',
      },
      {
        id: 'nv-fc-8',
        moduleRef: 'M5',
        category: 'Error común',
        front:
          'Aplicaste lip-sync sobre un plano abierto donde aparecen tres personajes juntos y se mueven las bocas equivocadas. ¿Cómo lo evitas?',
        back:
          'Ejecuta lip-sync siempre en planos individuales (plano medio o primer plano de un solo rostro mirando hacia cámara/tres cuartos) y usa planos de reacción sin diálogo para los demás personajes.',
        takeaway: 'Lip-sync limpio = 1 rostro visible hablando por toma.',
      },
      {
        id: 'nv-fc-9',
        moduleRef: 'M6',
        category: 'Escenario real',
        front:
          'Vas a publicar el Capítulo 1 en TikTok e Instagram Reels con personajes fotorrealistas creados con IA. ¿Qué dos acciones protegen tu cuenta y retención?',
        back:
          'Activar la etiqueta nativa de contenido generado con IA (transparencia AIGC), agrupar los capítulos en una Playlist ordenada y ubicar subtítulos legibles estrictamente dentro de la zona segura 9:16.',
        takeaway: 'Transparencia AIGC + Playlists ordenadas + zona segura construyen audiencias recurrentes.',
      },
    ],
  },

  'NX-AC-101': {
    courseCode: 'NX-AC-101',
    officialCode: 'AU-AC-101',
    deckTitle: 'Flashcards de Repaso Activo · Cine Stop Motion e Inteligencia Artificial',
    deckSubtitle:
      'Consolida el flujo híbrido estilo Wildwood (LAIKA), cadencia 12 fps, anti-flicker, Clean Plate y foley táctil.',
    cards: [
      {
        id: 'ac-fc-1',
        moduleRef: 'M1',
        category: 'Concepto clave',
        front:
          '¿Qué enseña el caso real de Wildwood (LAIKA, ~142,000 caras impresas en 3D) sobre el papel de la tecnología y la IA en el stop motion contemporáneo?',
        back:
          'Que las herramientas digitales e IA potencian la previsualización, el prototipado 3D de caras de reemplazo y el borrado de soportes, pero jamás reemplazan la captura física real de texturas, telas, luz y actuación cuadro a cuadro.',
        takeaway: 'Tecnología al servicio de la huella táctil, nunca para borrarla.',
      },
      {
        id: 'ac-fc-2',
        moduleRef: 'M1',
        category: 'Error común',
        front:
          'Al terminar tu microcorto capturado a 12 fps («on twos»), un amigo sugiere pasarlo por un interpolador IA (RIFE) a 60 fps para que se vea «más fluido». ¿Por qué es un error estético?',
        back:
          'La interpolación artificial a 60 fps destruye la cadencia rítmica artesanal del stop motion, genera halos/warping en bordes finos y produce un aspecto resbaloso que rompe la sensación física del muñeco.',
        takeaway: 'Protege la cadencia on twos (12 fps): el ritmo cuadro a cuadro es parte del lenguaje.',
      },
      {
        id: 'ac-fc-3',
        moduleRef: 'M2',
        category: 'Decisión técnica',
        front:
          'Tu marioneta de plastilina y alambre se regresa ligeramente hacia atrás después de cada pose («spring-back»). ¿Cómo se previene en la construcción?',
        back:
          'Usando alambre de aluminio recocido trenzado (no acero elástico), articulaciones con anclaje sólido (tie-downs o imanes de neodimio en los pies sobre base metálica) y un peso equilibrado del torso.',
        takeaway: 'Aluminio trenzado + imanes/tie-downs eliminan el temblor y el spring-back.',
      },
      {
        id: 'ac-fc-4',
        moduleRef: 'M2',
        category: 'Escenario real',
        front:
          'Usas IA 2D/3D (como Meshy o Tripo3D + Blender) para diseñar rostros intercambiables antes de imprimir o esculpir. ¿Qué detalle debes cuidar en los prompts?',
        back:
          'Solicitar siluetas limpias en vista frontal/lateral (turnaround), rasgos legibles en miniatura y textura material real (madera, fieltro, arcilla con poros) evitando renders ultra-brillantes que no coincidan con tu set físico.',
        takeaway: 'Diseña en 3D pensando en escala real, lectura de visemas y unión física.',
      },
      {
        id: 'ac-fc-5',
        moduleRef: 'M3',
        category: 'Error común',
        front:
          'Al reproducir tu secuencia de fotos notas un parpadeo constante de luz y color («flicker»). ¿Cuáles son las 3 causas técnicas más frecuentes?',
        back:
          '1) Dejar cámara/teléfono en exposición, ISO o balance de blancos en automático; 2) Usar luz natural de ventana que cambia con las nubes; 3) Vestir ropa clara que rebota luz distinta al acercarte al set.',
        takeaway: 'Bloqueo manual total (ISO, obturador, apertura, WB) + luz artificial controlada = cero flicker.',
      },
      {
        id: 'ac-fc-6',
        moduleRef: 'M3',
        category: 'Concepto clave',
        front:
          '¿Cómo logra un mini-set de solo 60 cm de profundidad parecer un bosque inmenso al estilo de Wildwood?',
        back:
          'Mediante perspectiva forzada (objetos más pequeños y con menos contraste en el fondo), capas separadas para paralaje, envejecimiento de superficies (weathering) y extensión de cielo/horizonte en posproducción.',
        takeaway: 'Escala escalonada + weathering + profundidad atmosférica multiplican el tamaño del set.',
      },
      {
        id: 'ac-fc-7',
        moduleRef: 'M4',
        category: 'Decisión técnica',
        front:
          'Vas a animar un salto con un soporte metálico (rig de vuelo) detrás del personaje. ¿Qué fotografía debes capturar ANTES de meter al personaje al set?',
        back:
          'El Clean Plate: una fotografía del escenario vacío con exactamente la misma cámara fija, encuadre e iluminación. Sin Clean Plate, borrar el rig en posproducción se vuelve lento e impreciso.',
        takeaway: 'Sin Clean Plate limpio, el borrado de rigs duplica tu trabajo en posproducción.',
      },
      {
        id: 'ac-fc-8',
        moduleRef: 'M5',
        category: 'Escenario real',
        front:
          'Agregaste niebla o chispas digitales con IA sobre tu toma de 12 fps, pero el efecto corre a 24 o 30 fps suaves y parece «pegado encima». ¿Cómo los integras?',
        back:
          'Aplica cuantización temporal (Posterize Time a 12 fps) sobre la capa digital, iguala negros/temperatura de color y añade una capa sutil de grano fílmico unificador sobre el plano compuesto completo.',
        takeaway: 'Posterize Time a 12 fps + igualación de luz + grano unificador integran VFX y miniatura.',
      },
      {
        id: 'ac-fc-9',
        moduleRef: 'M6',
        category: 'Decisión técnica',
        front:
          '¿Por qué combinar foley casero físico (tela, grava, madera) con atmósferas SFX de IA eleva la credibilidad de un corto stop motion?',
        back:
          'El foley físico aporta micro-transientes orgánicos sincronizados al cuadro exacto de cada paso o gesto, mientras la IA cubre ambientes amplios; todo mezclado de forma balanceada hacia -16 / -14 LUFS.',
        takeaway: 'El sonido táctil vende el peso real de la marioneta tanto como la imagen.',
      },
    ],
  },

  'NX-SA-101': {
    courseCode: 'NX-SA-101',
    officialCode: 'AU-SA-101',
    deckTitle: 'Flashcards de Repaso Activo · Series Animadas con IA (Tipo Frutinovelas)',
    deckSubtitle:
      'Refuerza biblias de temporada, elencos antropomórficos, guion episódico, hojas de personaje y montaje seriado.',
    cards: [
      {
        id: 'sa-fc-1',
        moduleRef: 'M1',
        category: 'Concepto clave',
        front:
          '¿Qué hace que una micro-serie animada vertical (tipo frutinovelas) genere seguidores fieles frente a clips virales aislados?',
        back:
          'La economía visual y la serialidad: un elenco pequeño con siluetas instantáneamente reconocibles, tensiones recurrentes y capítulos de 30–75 s que premian regresar al perfil para ver el siguiente giro.',
        takeaway: 'Un video aislado consigue vistas; una serie con elenco reconocible construye comunidad.',
      },
      {
        id: 'sa-fc-2',
        moduleRef: 'M2',
        category: 'Decisión técnica',
        front:
          'Al diseñar una biblia de temporada para 6 capítulos, ¿cuántos personajes principales y escenarios fijos conviene definir al inicio?',
        back:
          'Entre 3 y 4 arquetipos bien contrastados (en personalidad, color y silueta) y 2 a 3 escenarios fijos reutilizables (ej. mostrador de cocina, refrigerador, patio) para acelerar la producción y dar identidad.',
        takeaway: 'Contraste claro entre 3–4 personajes y 2–3 locaciones fijas sostienen toda la temporada.',
      },
      {
        id: 'sa-fc-3',
        moduleRef: 'M2',
        category: 'Error común',
        front:
          'Todos tus personajes antropomórficos hablan con el mismo vocabulario neutro y reaccionan igual ante un problema. ¿Qué falta en tu biblia?',
        back:
          'Falta una «firma verbal» y un deseo contradictorio por personaje (muletilla, ritmo al hablar, nivel de dramatismo y postura típica), para que el público reconozca quién habla incluso sin verlo.',
        takeaway: 'Si tapas el nombre en el guion, debes saber quién habla por su forma de expresarse.',
      },
      {
        id: 'sa-fc-4',
        moduleRef: 'M3',
        category: 'Escenario real',
        front:
          'Tu guion del Capítulo 2 dedica 18 segundos a explicar el contexto del Capítulo 1 antes de que ocurra el conflicto. ¿Cómo lo reescribes?',
        back:
          'Recorta el resumen a una sola frase visual o réplica de 2 segundos e inicia in media res dentro de la discusión actual (estructura de 4 tiempos: gancho, choque, escalada, cliffhanger).',
        takeaway: 'Arranca en el conflicto vivo; nunca desperdicies el gancho recapitulando.',
      },
      {
        id: 'sa-fc-5',
        moduleRef: 'M4',
        category: 'Decisión técnica',
        front:
          'En el Capítulo 3 tu personaje principal pierde su accesorio distintivo y cambia de estilo de sombreado. ¿Cómo previenes esa ruptura entre capítulos?',
        back:
          'Usa un Prompt Maestro Modular dividido en bloque fijo (especie, proporciones, paleta, accesorio ancla, estilo 3D/ilustración) y bloque variable (expresión facial, pose y ángulo de cámara) apoyado en hoja de personaje.',
        takeaway: 'Bloque fijo de identidad + bloque variable de escena = continuidad entre episodios.',
      },
      {
        id: 'sa-fc-6',
        moduleRef: 'M4',
        category: 'Error común',
        front:
          'Dos personajes discuten en planos individuales, pero ambos miran hacia la derecha de la pantalla y parece que hablan con la pared. ¿Qué regla violaste?',
        back:
          'El eje de mirada (regla de los 180°): si el Personaje A mira hacia la derecha en su plano, el Personaje B debe mirar hacia la izquierda para que visualmente se miren de frente.',
        takeaway: 'Respetar el eje de mirada hace que el diálogo en corte-contracorte se sienta real.',
      },
      {
        id: 'sa-fc-7',
        moduleRef: 'M5',
        category: 'Escenario real',
        front:
          'En una escena cómica de 4 personajes, las voces generadas con IA suenan casi iguales y el espectador se confunde. ¿Cómo diseñas el casting vocal?',
        back:
          'Busca contraste tímbrico deliberado (grave pausado vs. agudo acelerado vs. susurro dramático), asigna una voz fija o grabación propia distinta a cada personaje y apoya con color de subtítulo coherente.',
        takeaway: 'Contraste tímbrico + cadencia distinta permiten seguir el diálogo sin esfuerzo.',
      },
      {
        id: 'sa-fc-8',
        moduleRef: 'M5',
        category: 'Concepto clave',
        front:
          '¿Por qué el «plano de reacción» silencioso con un zoom dramático corto suele funcionar mejor que animar movimientos corporales complejos con IA?',
        back:
          'Porque exige un solo gesto facial claro (ceja levantada, mirada de reojo, suspiro) que la IA resuelve sin deformaciones y potencia el ritmo cómico o melodramático en edición.',
        takeaway: 'Un gesto claro + buen timing de reacción superan a una animación caótica.',
      },
      {
        id: 'sa-fc-9',
        moduleRef: 'M6',
        category: 'Decisión técnica',
        front:
          'Al cerrar el montaje del Capítulo 1, ¿qué jerarquía sonora garantiza que el chiste final se entienda en un celular sin audífonos?',
        back:
          '1) Voces protagonistas limpias al frente, 2) Efectos de acento (stingers, golpes cómicos) con moderación, 3) Música de fondo reducida (-18 a -24 dB bajo la voz) y mezcla global controlada en zona segura de subtítulos.',
        takeaway: 'Si la música tapa una réplica clave, se pierde el remate del capítulo.',
      },
    ],
  },

  'NX-MP-101': {
    courseCode: 'NX-MP-101',
    officialCode: 'AU-MP-101',
    deckTitle: 'Flashcards de Repaso Activo · Creación de Videos Digitales desde Cero',
    deckSubtitle:
      'Domina preproducción, encuadre, luz frontal suave, audio limpio, montaje y exportación óptima.',
    cards: [
      {
        id: 'mp-fc-1',
        moduleRef: 'M1',
        category: 'Concepto clave',
        front:
          '¿Cuál es el orden real de prioridad técnica que define si un espectador abandona o termina un video digital?',
        back:
          '1) Guion claro y estructura, 2) Audio limpio y entendible, 3) Iluminación frontal suave y encuadre estable, 4) Montaje con ritmo. Una cámara cara nunca compensa un audio inaudible o una idea confusa.',
        takeaway: 'El público tolera video sencillo, pero abandona al instante por mal audio.',
      },
      {
        id: 'mp-fc-2',
        moduleRef: 'M2',
        category: 'Error común',
        front:
          'Grabas frente a una ventana soleada detrás de tu espalda y tu rostro sale oscuro mientras el fondo brilla blanco. ¿Cómo corriges la escena sin gastar dinero?',
        back:
          'Gira 180° para colocarte frente a la ventana (luz frontal o a 45° suavizada con cortina traslúcida) y evita contraluz fuerte detrás del sujeto.',
        takeaway: 'La ventana siempre va delante o a 45° del rostro, nunca detrás.',
      },
      {
        id: 'mp-fc-3',
        moduleRef: 'M2',
        category: 'Decisión técnica',
        front:
          'Vas a grabar un tutorial de 3 minutos con smartphone en una habitación con eco. ¿Qué 2 ajustes mejoran más la claridad de la voz?',
        back:
          'Acercar el micrófono (o usar un lavalier accesible cerca del pecho) y absorber rebotes grabando junto a superficies blandas (cortinas, sillón, clóset abierto con ropa) lejos de muros vacíos.',
        takeaway: 'Distancia corta al micrófono + absorción acústica vencen el eco de sala.',
      },
      {
        id: 'mp-fc-4',
        moduleRef: 'M3',
        category: 'Escenario real',
        front:
          'Tu toma principal de entrevista es un plano fijo de 2 minutos y se siente monótona. ¿Cómo le das ritmo visual sin regrabar la explicación?',
        back:
          'Inserta planos de apoyo (B-roll) que ilustren exactamente lo que se menciona, combina cambios sutiles de encuadre (punch-in de 10–15 % en cortes de frase) y limpia pausas muertas.',
        takeaway: 'B-roll pertinente + cortes limpios en respiración dan dinamismo sin distraer.',
      },
      {
        id: 'mp-fc-5',
        moduleRef: 'M3',
        category: 'Concepto clave',
        front:
          '¿Para qué sirve aplicar la Regla de los Tercios y cuidar el «aire superior» (headroom) al encuadrar a una persona?',
        back:
          'Ubicar los ojos cerca de la línea del tercio superior evita dejar demasiado techo vacío o cortar la cabeza, generando una composición equilibrada y cómoda de mirar.',
        takeaway: 'Ojos en el tercio superior y headroom equilibrado profesionalizan cualquier toma.',
      },
      {
        id: 'mp-fc-6',
        moduleRef: 'M4',
        category: 'Error común',
        front:
          'Un editor principiante coloca una transición giratoria 3D diferente entre cada corte. ¿Por qué perjudica el resultado?',
        back:
          'Las transiciones llamativas sin motivo narrativo distraen del mensaje y hacen lucir el video amateur. En montaje profesional, más del 90 % de los cambios son cortes secos (hard cuts) precisos.',
        takeaway: 'El corte seco bien sincronizado es la transición más elegante y eficaz.',
      },
      {
        id: 'mp-fc-7',
        moduleRef: 'M4',
        category: 'Decisión técnica',
        front:
          'Al importar clips de 30 fps y 60 fps en la misma línea de tiempo de DaVinci Resolve o CapCut, ¿cómo mantienes fluidez y consistencia?',
        back:
          'Define una secuencia base coherente (ej. 30 fps para web/redes) y usa los clips de 60 fps para cámara lenta suave al 50 % si hace falta, evitando mezclar tasas incompatibles al exportar.',
        takeaway: 'Configura la resolución y FPS de tu secuencia antes de empezar a cortar.',
      },
      {
        id: 'mp-fc-8',
        moduleRef: 'M5',
        category: 'Escenario real',
        front:
          'Quieres musicalizar tu video para YouTube sin recibir reclamos de derechos de autor. ¿Qué tipo de pista debes utilizar?',
        back:
          'Música con licencia explícita libre de regalías o Creative Commons adecuada (ej. YouTube Audio Library o librerías con licencia clara), conservando el registro de licencia y manteniendo el volumen por debajo de la voz.',
        takeaway: 'Verifica siempre la licencia musical antes de publicar para evitar desmonetización o bloqueos.',
      },
      {
        id: 'mp-fc-9',
        moduleRef: 'M6',
        category: 'Decisión técnica',
        front:
          '¿Qué formato estándar asegura compatibilidad universal, peso razonable y buena nitidez al exportar tu video terminado para plataformas digitales?',
        back:
          'Contenedor MP4 con códec H.264, audio AAC a 48 kHz / 192–320 kbps, resolución nativa de tu formato (1920×1080 en 16:9 o 1080×1920 en 9:16) y revisión completa de principio a fin antes de subir.',
        takeaway: 'MP4 (H.264) + audio AAC 48 kHz + revisión completa del archivo exportado.',
      },
    ],
  },

  'NX-AV-101': {
    courseCode: 'NX-AV-101',
    officialCode: 'AU-AV-101',
    deckTitle: 'Flashcards de Repaso Activo · Creación de Videos con Inteligencia Artificial',
    deckSubtitle:
      'Refuerza storyboard, dirección de cámara en prompts, clips cortos de 3–5 s, consistencia visual y ética audiovisual.',
    cards: [
      {
        id: 'av-fc-1',
        moduleRef: 'M1',
        category: 'Error común',
        front:
          'Un creador intenta generar un video completo de 45 segundos con un solo prompt largo de texto a video. ¿Por qué suele fracasar ese enfoque?',
        back:
          'Los modelos generativos pierden coherencia de rostro, física y narrativa en clips largos. El método profesional divide el guion en planos cortos de 3 a 5 segundos montados después en un editor.',
        takeaway: 'Planos cortos (3–5 s) bien ensamblados siempre vencen a una toma eterna inestable.',
      },
      {
        id: 'av-fc-2',
        moduleRef: 'M2',
        category: 'Decisión técnica',
        front:
          '¿Qué flujo ofrece mayor control visual sobre composición, vestuario e iluminación: Text-to-Video directo o Image-to-Video desde keyframes?',
        back:
          'Image-to-Video desde keyframes aprobados: primero diseñas y verificas el encuadre y el personaje en imagen fija con tu ficha visual, y luego animas únicamente el movimiento deseado.',
        takeaway: 'Primero aprueba el keyframe en imagen fija; después dale movimiento.',
      },
      {
        id: 'av-fc-3',
        moduleRef: 'M2',
        category: 'Concepto clave',
        front:
          '¿Qué 5 elementos mínimos convierten una descripción vaga en un prompt audiovisual dirigible?',
        back:
          '1) Sujeto y acción concreta, 2) Tipo de plano y ángulo, 3) Movimiento de cámara específico (ej. dolly-in lento), 4) Iluminación y paleta, 5) Atmósfera/estilo visual coherente con el storyboard.',
        takeaway: 'Sujeto + Encuadre + Cámara + Luz + Estilo = dirección audiovisual real.',
      },
      {
        id: 'av-fc-4',
        moduleRef: 'M3',
        category: 'Escenario real',
        front:
          'En tu video corto de 6 escenas, la escena 1 parece cine noir, la 3 parece anime brillante y la 5 parece documental de mano. ¿Qué documento faltó en preproducción?',
        back:
          'Una ficha de dirección de arte / Biblia Visual (paleta de 3 colores, estilo único dominante, tipo de lente y temperatura de luz) aplicada como bloque fijo en todas las escenas.',
        takeaway: 'Una sola estética dominante da unidad cinematográfica a todo el montaje.',
      },
      {
        id: 'av-fc-5',
        moduleRef: 'M3',
        category: 'Error común',
        front:
          'Al animar una escena con lluvia, manos escribiendo y varios carros cruzando, la IA deforma los dedos y derrite objetos. ¿Cómo rescatas la toma en preproducción?',
        back:
          'Simplifica la puesta en escena: reduce elementos móviles simultáneos, cambia el ángulo a un plano medio o detalle controlado y deja que el sonido sugiera parte de la acción fuera de cuadro.',
        takeaway: 'Simplificar el movimiento en cámara reduce artefactos y eleva el realismo.',
      },
      {
        id: 'av-fc-6',
        moduleRef: 'M4',
        category: 'Decisión técnica',
        front:
          '¿Cuál es la mejor relación entre narración, música y ritmo de corte al ensamblar clips generados con IA?',
        back:
          'Grabar o generar primero la pista de narración para marcar el tempo emocional, colocar cada clip de 3–5 s exactamente sobre la idea que ilustra y unir cortes con ambiente sonoro continuo (room tone/atmósfera).',
        takeaway: 'El audio continuo cose visualmente planos generados por separado.',
      },
      {
        id: 'av-fc-7',
        moduleRef: 'M5',
        category: 'Escenario real',
        front:
          'Un plano generado salió excelente en sus primeros 3 segundos, pero en el segundo 4 el rostro se distorsiona. ¿Necesitas descartar todo el clip?',
        back:
          'No: recorta en línea de tiempo justo antes del artefacto (usando los 3 s limpios) y enlaza al siguiente plano o recurso B-roll. En edición solo importa lo que llega al corte final.',
        takeaway: 'Corta antes del fallo: 2.5–3 segundos impecables valen más que 5 s con artefactos.',
      },
      {
        id: 'av-fc-8',
        moduleRef: 'M5',
        category: 'Decisión técnica',
        front:
          'Quieres publicar el mismo cortometraje en YouTube (16:9) y en Reels/TikTok (9:16). ¿Qué debes planificar desde el storyboard?',
        back:
          'Definir la relación de aspecto nativa prioritaria antes de generar keyframes (o componer con margen seguro central) para evitar recortes bruscos que mutilen rostros o texto.',
        takeaway: 'La relación de aspecto se decide en el storyboard, no al final por accidente.',
      },
      {
        id: 'av-fc-9',
        moduleRef: 'M6',
        category: 'Concepto clave',
        front:
          '¿Qué límites éticos y legales debes respetar al producir videos realistas con IA en 2026?',
        back:
          'Nunca clonar voz o rostro de personas reales sin consentimiento explícito, evitar marcas registradas no autorizadas, declarar contenido sintético (etiquetas AIGC / metadatos C2PA) y no simular noticias reales falsas.',
        takeaway: 'Consentimiento, transparencia sintética y respeto de derechos protegen tu reputación.',
      },
    ],
  },
};
