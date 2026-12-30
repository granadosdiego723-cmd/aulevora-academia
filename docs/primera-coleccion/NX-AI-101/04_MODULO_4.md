# AULEVORA — Academia Digital — PRIMERA COLECCIÓN ACADÉMICA

---

# MÓDULO 4: Inteligencia Artificial Generativa y Modelos de Lenguaje

---

## A. Identificación

- **Curso:** AU-AI-101 — Introducción a la Inteligencia Artificial desde Cero
- **Número y nombre del módulo:** Módulo 4 — Inteligencia Artificial Generativa y Modelos de Lenguaje
- **Duración total:** 2 horas (120 minutos)
  - Lección 4.1: 30 minutos
  - Lección 4.2: 30 minutos
  - Lección 4.3: 25 minutos
  - Actividad práctica: 20 minutos
  - Evaluación del módulo y cierre: 15 minutos
- **Objetivo particular:** Explicar qué es la inteligencia artificial generativa, comprender los principios operativos esenciales de los Modelos Grandes de Lenguaje (LLM) —incluyendo tokens, ventana de contexto y predicción probabilística— y conocer el panorama actual de herramientas gratuitas y capacidades multimodales.
- **Resultados de aprendizaje del módulo:**
  1. Diferenciar la IA discriminativa/analítica tradicional de la IA generativa en términos de objetivo y tipo de salida.
  2. Explicar qué son los tokens, la ventana de contexto y la generación probabilística en un Modelo Grande de Lenguaje (LLM).
  3. Reconocer categorías de herramientas actuales de IA generativa accesibles en modalidad gratuita, identificando sus capacidades multimodales y criterios prudentes de selección.

---

## B. Introducción

En los Módulos 1 al 3 consolidaste la base de la fase **Aprender**: ya sabes qué es la IA, cómo los datos moldean los modelos y cómo operan el aprendizaje automático y las redes neuronales profundas. Ahora damos un salto crucial hacia la tecnología que ha puesto a la inteligencia artificial en manos de millones de personas en todo el mundo: la **Inteligencia Artificial Generativa** y, en particular, los **Modelos Grandes de Lenguaje (LLM, por sus siglas en inglés)**.

Comprender cómo funcionan estos sistemas por debajo de la interfaz de chat marca la diferencia entre usarlos por intuición y utilizarlos con verdadero dominio. Cuando sabes que un modelo de lenguaje trabaja con **tokens**, que tiene una **ventana de contexto limitada** y que genera respuestas estimando probabilidades paso a paso, entiendes de inmediato por qué a veces brilla resumiendo un texto y por qué otras veces se contradice, olvida un detalle de un chat larguísimo o inventa un dato inexistente (Google for Developers, s.f.; NIST, 2024).

**Relación con el recorrido del curso:** Este módulo conecta las redes neuronales y los *embeddings* del **Módulo 3** con la transición **Aprender → Aplicar**, y te prepara directamente para el **Módulo 5**, donde aprenderás técnicas profesionales de ingeniería de instrucciones (*prompting*) para obtener resultados claros y útiles.

---

## C. Lecciones desarrolladas

### Lección 4.1: ¿Qué es la IA generativa y en qué se diferencia de la IA discriminativa tradicional?

#### 1. Título
¿Qué es la IA generativa y en qué se diferencia de la IA discriminativa tradicional?

#### 2. Objetivo
Comprender el concepto de inteligencia artificial generativa, diferenciarla de los modelos discriminativos clásicos y reconocer los tipos de contenido que puede producir actualmente.

#### 3. Explicación conceptual completa
Durante muchos años, la mayoría de los sistemas de aprendizaje automático eran principalmente **discriminativos o predictivos**: recibían una entrada y su tarea era **clasificarla, etiquetarla o predecir un número** (por ejemplo: ¿este correo es spam o legítimo?, ¿qué temperatura habrá mañana?, ¿aparece un peatón en esta foto?).

La **Inteligencia Artificial Generativa (IAG o GenAI)** pertenece al aprendizaje profundo y da un paso distinto: en lugar de limitarse a clasificar o etiquetar datos existentes, aprende la estructura estadística profunda de grandes conjuntos de datos para **generar contenido nuevo y original en apariencia** —como texto, código informático, imágenes, audio o video— que sigue los patrones aprendidos durante su entrenamiento (Google AI, s.f.; NIST, 2024).

Un concepto estrechamente asociado es el de **modelo fundacional (*foundation model*)**: un modelo de aprendizaje profundo de gran escala entrenado con enormes cantidades de datos diversos que posteriormente puede adaptarse o instruirse para una amplia variedad de tareas —desde resumir documentos y traducir idiomas hasta responder preguntas o asistir en redacción— sin tener que entrenar un modelo separado desde cero para cada actividad (NIST, 2024).

#### 4. Desarrollo de los conceptos principales
Comparemos ambos enfoques para fijar la diferencia:

| Dimensión | IA discriminativa / predictiva tradicional | IA generativa |
| :--- | :--- | :--- |
| **Pregunta central** | "¿A qué categoría pertenece esto?" o "¿Cuál es el valor probable?" | "¿Qué secuencia nueva de palabras, píxeles o sonidos corresponde a esta instrucción?" |
| **Tipo de salida** | Una etiqueta, puntaje, probabilidad o cifra | Texto redactado, tablas, código, imágenes, audio o video |
| **Ejemplo cotidiano** | Detectar fraude bancario o clasificar correos como spam | Redactar un esquema de estudio, explicar un concepto o generar una ilustración didáctica |
| **Relación con el usuario** | Suele operar en segundo plano (IA invisible) | Interacción directa mediante instrucciones (*prompts*) |

- **Modalidades principales de la IA generativa:**
  - *Texto a texto:* resumir, traducir, reescribir, estructurar ideas, generar preguntas de práctica.
  - *Texto a imagen / edición de imagen:* crear bocetos conceptuales, diagramas ilustrativos o fotografías sintéticas.
  - *Texto a audio / voz:* lectura natural de textos, accesibilidad y generación de locuciones.
  - *Texto a código:* apoyo para escribir fórmulas de hojas de cálculo, páginas web o scripts pequeños.
  - *Multimodal:* modelos capaces de recibir y combinar varios tipos de entrada a la vez (por ejemplo, leer una foto de una gráfica junto con una pregunta escrita) (Google AI for Developers, s.f.).

#### 5. Ejemplos concretos
- *(Ejemplo didáctico)* **Discriminativa vs. Generativa sobre la misma receta:** Un sistema **discriminativo** recibe la foto de un plato y responde con una etiqueta: `"Sopa de verduras (confianza alta)"`. Un sistema **generativo** recibe la lista de ingredientes que tienes en el refrigerador y redacta una receta completa paso a paso adaptada a 20 minutos de preparación.
- *(Ejemplo didáctico)* **Estudio de historia:** Un sistema **discriminativo** podría clasificar un texto histórico según el siglo al que pertenece; un sistema **generativo** puede convertir tus propios apuntes de clase en una tabla comparativa de causas y consecuencias o en cinco tarjetas de repaso (*flashcards*).

#### 6. Aplicaciones en situaciones reales
- **Educación y autoaprendizaje:** generación de explicaciones adaptadas al nivel del estudiante, ejercicios de práctica con retroalimentación y simplificación de textos densos.
- **Comunicación profesional:** borrador inicial de correos claros, actas de reunión a partir de notas desordenadas y adaptación de tono según el destinatario.
- **Accesibilidad e inclusión:** descripción textual detallada de gráficos o imágenes y adaptación de materiales escritos a lectura fácil.


#### Profundización aplicada: Distinción práctica entre detectar un defecto y generar una propuesta creativa

Una editorial independiente incorporó dos tipos de IA en su flujo: un clasificador discriminativo entrenado para etiquetar automáticamente el género y la urgencia de cientos de manuscritos recibidos, y una herramienta generativa para producir bocetos exploratorios de portadas y lluvias de ideas de subtítulos antes de encargar el diseño final a una ilustradora humana.

Entender la frontera entre IA discriminativa (clasificar, puntuar o predecir límites entre categorías) e IA generativa (crear nuevas instancias plausibles de texto, imagen, audio o código) permitió asignar cada herramienta a su tarea exacta con expectativas realistas.

#### Matriz comparativa y criterios de decisión: IA discriminativa frente a IA generativa en operación cotidiana

Ambos enfoques se complementan y cumplen funciones técnicas muy distintas:

| Dimensión | IA discriminativa | IA generativa |
| :--- | :--- | :--- |
| Pregunta que resuelve | ¿A qué categoría pertenece o qué valor predice esto? | ¿Qué nueva salida coherente continúa o responde esta instrucción? |
| Tipo de resultado | Etiqueta, probabilidad o número acotado | Texto, imagen, audio, video o código nuevo |
| Riesgo principal | Falsos positivos/negativos en clasificación | Invención plausible (*confabulación*) o falta de originalidad |

#### Análisis paso a paso en la práctica: Criterio de selección entre clasificación y generación

1. **Usar modelos discriminativos para filtrado y métricas:** detección de fraude, clasificación de tickets y control de calidad.
2. **Usar modelos generativos para borradores, síntesis y prototipado:** exploración creativa, resúmenes guiados y variantes comunicativas.
3. **Encadenar ambos en flujos reales:** por ejemplo, clasificar primero el tema de una consulta y luego redactar un borrador de respuesta supervisado por un humano.

#### Reflexión guiada y autochequeo

¿Por qué una herramienta generativa puede redactar un correo excelente en tres segundos y, sin embargo, resultar menos confiable que un modelo discriminativo especializado para detectar fraudes bancarios en milisegundos?

**Análisis guiado:** Porque los modelos generativos optimizan plausibilidad lingüística en un espacio abierto, mientras que los modelos discriminativos antifraude se entrenan específicamente sobre variables numéricas transaccionales precisas con umbrales calibrados de riesgo y latencia mínima.

#### 7. Errores frecuentes o confusiones
- **Confusión 1: "IA generativa significa que el modelo tiene creatividad consciente o busca hechos en una enciclopedia infalible."** Realidad: el modelo genera secuencias estadísticamente plausibles basadas en su entrenamiento; puede producir texto muy bien redactado pero objetivamente falso (NIST, 2024).
- **Confusión 2: "La IA generativa volvió obsoleta a la IA discriminativa tradicional."** Realidad: los modelos discriminativos siguen siendo más rápidos, económicos y adecuados para tareas especializadas como detección de fraude, pronóstico numérico y clasificación masiva.
- **Confusión 3: "Todo lo que genera una IA es automáticamente libre de derechos o verificable."** Realidad: los contenidos generados requieren revisión de exactitud, transparencia y atención a cuestiones de propiedad intelectual (NIST, 2024; UNESCO, 2021).

#### 8. Resumen de ideas esenciales
- Mientras la IA discriminativa clasifica o predice valores sobre datos existentes, la IA generativa produce contenido nuevo (texto, código, imágenes, audio o combinaciones multimodales) (Google AI, s.f.).
- Los modelos fundacionales permiten abordar múltiples tareas mediante instrucciones en lenguaje natural sin entrenar un modelo distinto para cada necesidad (NIST, 2024).
- Su fluidez expresiva no equivale a veracidad garantizada: siempre requiere criterio y revisión humana.

#### 9. Referencias de respaldo
- Google AI (s.f.). *Learn AI Skills* (referencia a *Introduction to Generative AI*).
- Google AI for Developers (s.f.). *Prompt Design Strategies*.
- NIST (2024). *Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile (NIST AI 600-1)*.
- UNESCO (2021). *Recommendation on the Ethics of Artificial Intelligence*.

---

### Lección 4.2: Modelos Grandes de Lenguaje (LLM): tokens, ventana de contexto y generación probabilística

#### 1. Título
Modelos Grandes de Lenguaje (LLM): tokens, ventana de contexto y generación probabilística.

#### 2. Objetivo
Explicar el funcionamiento conceptual básico de un Modelo Grande de Lenguaje (LLM) a través de tres piezas clave —tokens, ventana de contexto y generación probabilística— para entender por qué se comporta como lo hace en conversaciones reales.

#### 3. Explicación conceptual completa
Un **Modelo Grande de Lenguaje (*Large Language Model*, LLM)** es un tipo de modelo de aprendizaje profundo entrenado sobre cantidades masivas de texto para procesar y generar lenguaje humano (Google for Developers, s.f.). Los asistentes conversacionales más conocidos actualmente se construyen sobre LLMs que han pasado por etapas sucesivas: primero un **preentrenamiento** a gran escala (donde aprenden gramática, estilos, patrones culturales y relaciones conceptuales prediciendo partes de texto) y después un **ajuste para seguir instrucciones y alineación** (donde aprenden a responder preguntas de forma útil, estructurada y segura).

Para trabajar bien con un LLM sin ser programador, basta dominar tres mecanismos esenciales que explican casi todo su comportamiento diario:

1. **Tokens (fragmentos de texto):** Un LLM no procesa el texto exactamente palabra por palabra ni letra por letra, sino dividiéndolo en piezas llamadas **tokens**. Un token puede ser una palabra corta completa, una parte de una palabra larga, un signo de puntuación o un espacio. Comprender que el modelo ve tokens explica, por ejemplo, por qué algunos modelos históricos tenían dificultad para contar cuántas letras "r" hay en una palabra larga o para invertir sílabas con precisión.
2. **Predicción probabilística del siguiente token:** Cuando envías una instrucción, el modelo calcula, token tras token, qué continuación tiene mayor probabilidad de encajar con tu instrucción y con todo lo que ya escribió antes (Google for Developers, s.f.). Además, suele incluir un margen controlado de variabilidad (a menudo llamado *temperatura* en entornos técnicos), motivo por el cual hacer exactamente la misma pregunta dos veces puede producir dos redacciones ligeramente distintas.
3. **Ventana de contexto (*context window*):** Es la "mesa de trabajo" temporal del modelo: la cantidad máxima de tokens que puede mantener presentes al mismo tiempo —sumando tu historial de conversación, los documentos pegados y sus propias respuestas—. Si una conversación se vuelve excesivamente larga y rebasa la ventana de contexto (o se llena de temas contradictorios), el modelo puede "perder el hilo" o diluir instrucciones dadas al principio.

#### 4. Desarrollo de los conceptos principales
- **¿Por qué "Grandes" (*Large*)?** Se refiere tanto a la escala de sus datos de entrenamiento como a la enorme cantidad de parámetros internos (miles de millones de pesos numéricos) que almacenan patrones estadísticos del lenguaje.
- **Arquitectura Transformer y mecanismo de atención (idea intuitiva):** La mayoría de los LLMs actuales se basan en la arquitectura *Transformer*. Su innovación clave, llamada **atención**, permite que el modelo evalúe a la vez qué palabras de una oración se relacionan entre sí aunque estén separadas. Por ejemplo, en *"El perro no cruzó la calle porque **estaba** muy cansado"*, el mecanismo de atención vincula *"estaba"* con *"el perro"*, mientras que en *"porque **estaba** muy transitada"*, lo vincula con *"la calle"*.
- **Conocimiento paramétrico vs. contexto proporcionado:**
  - *Conocimiento paramétrico:* lo que quedó condensado en los pesos del modelo hasta su fecha de corte de entrenamiento. Es estático y propenso a confusiones en detalles precisos.
  - *Contexto proporcionado (en tu prompt o mediante búsqueda externa):* la información verificada que tú colocas explícitamente en la conversación. Dar texto de referencia en el prompt reduce notablemente los errores y alucinaciones (OpenAI, s.f.).

#### 5. Ejemplos concretos
- *(Ejemplo didáctico)* **Generación paso a paso:** Si escribes *"El agua hierve a nivel del mar a..."*, el modelo asigna una probabilidad muy alta a continuar con *"100 grados Celsius"* porque esa asociación aparece de forma constante en textos científicos. En cambio, si preguntas por un dato inventado o muy oscuro —como *"el segundo apellido del director de una escuela pequeña en 1983"*—, el modelo igual intentará completar la oración con tokens que "suenen plausibles" si no cuenta con la fuente ni con una instrucción clara para admitir desconocimiento.
- *(Ejemplo didáctico)* **La mesa de trabajo (ventana de contexto):** Imagina que estás estudiando sobre un escritorio. Si solo tienes tus apuntes del tema actual, encuentras todo rápido. Si apilas encima apuntes de cinco materias distintas, borradores tachados y notas contradictorias, te costará encontrar lo importante. Por eso, cuando cambies de tema en un asistente de IA, conviene abrir una **conversación nueva**.

#### 6. Aplicaciones en situaciones reales
- **Síntesis de documentos largos:** pegar un reglamento, artículo o guía pública (sin datos confidenciales) dentro de la ventana de contexto para extraer puntos clave, dudas frecuentes o un glosario.
- **Tutoría conversacional iterativa:** pedir explicaciones progresivas paso a paso, contrastar ejemplos y recibir preguntas diagnósticas para repasar antes de un examen.
- **Edición y claridad textual:** mejorar la estructura, cohesión y tono de un correo, currículum o informe escrito por el usuario.


#### Profundización aplicada: Por qué un modelo olvidó una regla crítica tras un chat larguísimo

Una docente abrió un solo hilo de conversación durante toda una semana para diseñar seis clases distintas. El viernes notó que el modelo ignoraba el formato de rúbrica que le había pedido el lunes y empezaba a mezclar temas de materias pasadas. Al comprender cómo funcionan los *tokens* y la ventana de contexto, encontró la explicación inmediata: las instrucciones del lunes habían quedado desplazadas o diluidas por miles de *tokens* intermedios, y la generación probabilística arrastraba el ruido acumulado de días anteriores.

Al iniciar chats limpios por proyecto, resumir los acuerdos vigentes al principio y mantener instrucciones concisas, la precisión de las respuestas volvió a ser excelente.

#### Matriz comparativa y criterios de decisión: Conceptos internos de los LLM y su impacto directo para el usuario

Conocer tres conceptos básicos de los Modelos Grandes de Lenguaje mejora de inmediato la calidad de tus interacciones:

| Concepto técnico | Explicación sencilla | Buena práctica inmediata |
| :--- | :--- | :--- |
| Token | Fragmento de palabra o símbolo que procesa el modelo | Escribir instrucciones claras y sin paja innecesaria |
| Ventana de contexto | Memoria de trabajo activa en la conversación actual | Abrir conversaciones nuevas al cambiar de tarea o proyecto |
| Generación probabilística | Selecciona el siguiente token más probable según contexto | Dar contexto preciso y nunca asumir verdad factual sin verificar |

#### Análisis paso a paso en la práctica: Gestión inteligente del contexto en conversaciones con LLM

1. **Un hilo por objetivo:** evita mezclar recetas, código y redacción laboral en la misma conversación.
2. **Colocar las reglas críticas al inicio y reiterarlas si el hilo crece:** lo más reciente y lo más claro pesa más en la atención del modelo.
3. **Recortar documentos irrelevantes:** pegar solo las secciones pertinentes produce análisis más agudos que volcar cien páginas sin filtro.

#### Reflexión guiada y autochequeo

Si haces exactamente la misma pregunta dos veces a un modelo de lenguaje y obtienes redacciones ligeramente distintas, ¿significa que el sistema está fallando o refleja su naturaleza técnica?

**Análisis guiado:** Refleja su naturaleza probabilística: al muestrear entre los siguientes *tokens* más probables (controlado por parámetros como la temperatura), puede elegir caminos sintácticos válidos distintos para expresar una idea similar.

#### 7. Errores frecuentes o confusiones
- **Confusión 1: "El LLM recuerda todas mis conversaciones anteriores para siempre como una persona."** Realidad: cada conversación tiene un contexto acotado; a menos que una plataforma active funciones explícitas de memoria externa, el modelo solo procesa lo incluido en la ventana de contexto actual.
- **Confusión 2: "Un LLM es un buscador web idéntico a Google Search."** Realidad: un LLM base genera texto a partir de patrones aprendidos; solo accede a información en tiempo real cuando está conectado explícitamente a una herramienta externa de búsqueda web (OpenAI, s.f.).
- **Confusión 3: "Si le pregunto dos veces lo mismo y cambia palabras, está mintiendo."** Realidad: pequeñas variaciones en la redacción son normales debido a la naturaleza probabilística de la generación de tokens; lo importante es verificar si los hechos de fondo son correctos.

#### 8. Resumen de ideas esenciales
- Los LLMs procesan el texto en fragmentos llamados **tokens** y generan respuestas prediciendo probabilísticamente la continuación más coherente paso a paso (Google for Developers, s.f.).
- La **ventana de contexto** es la memoria de trabajo activa del modelo durante una sesión; mantener chats enfocados y abrir conversaciones nuevas por tema mejora la calidad de las respuestas.
- Aportar texto de referencia verificado dentro del contexto ayuda a que el modelo responda con mayor fidelidad (OpenAI, s.f.).

#### 9. Referencias de respaldo
- Google for Developers (s.f.). *Machine Learning Crash Course* (módulo de Large Language Models).
- OpenAI (s.f.). *Prompt Engineering Guide*.
- NIST (2024). *Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile (NIST AI 600-1)*.

---

### Lección 4.3: Panorama actual de herramientas gratuitas de IA generativa y multimodalidad

#### 1. Título
Panorama actual de herramientas gratuitas de IA generativa y multimodalidad.

#### 2. Objetivo
Conocer las principales categorías de herramientas actuales de IA generativa disponibles con acceso gratuito, entender qué aporta la multimodalidad y aplicar criterios prácticos y seguros para elegir una herramienta sin depender de suscripciones de pago.

#### 3. Explicación conceptual completa
A diferencia de etapas tecnológicas anteriores que exigían software costoso o equipos de laboratorio, hoy existen múltiples herramientas de IA generativa accesibles desde cualquier navegador web con **niveles de acceso gratuitos**. Es fundamental mantener una perspectiva práctica y actualizada: **los planes, nombres de modelos, funciones gratuitas y límites de uso cambian con frecuencia según cada proveedor**, por lo que ningún principiante debe memorizar tablas de precios ni sentirse obligado a pagar una suscripción para aprender los fundamentos de la IA.

Más allá de las marcas comerciales, resulta muy útil clasificar las herramientas actuales por **categorías funcionales**:
1. **Asistentes conversacionales de propósito general (multimodales):** plataformas web ofrecidas por distintos laboratorios —por ejemplo, versiones gratuitas de **Google Gemini**, **ChatGPT (OpenAI)**, **Claude (Anthropic)** y **Microsoft Copilot**— que permiten redactar, analizar textos, resolver dudas paso a paso y, según disponibilidad del plan gratuito, procesar imágenes o documentos.
2. **Herramientas integradas de estudio y documentación:** utilidades que trabajan directamente sobre fuentes subidas por el usuario para generar resúmenes, mapas de estudio, preguntas de repaso o glosarios anclados en el material propio.
3. **Herramientas de productividad y ofimática asistida:** funciones de traducción, dictado por voz, corrección de estilo o generación de fórmulas integradas en navegadores y suites educativas.
4. **Herramientas creativas y de accesibilidad:** generadores de transcripción de audio a texto, subtitulado automático y apoyo visual para presentaciones.

Un rasgo sobresaliente de las herramientas actuales es la **multimodalidad**: la capacidad de un mismo modelo para procesar y combinar distintas formas de entrada (texto, imágenes, tablas, código, audio o video) en una misma interacción (Google AI for Developers, s.f.).

#### 4. Desarrollo de los conceptos principales
*Recomendaciones prácticas para principiantes al elegir y probar herramientas gratuitas:*
- **Criterio 1 — Privacidad y términos de uso:** Antes de subir cualquier documento o imagen, revisa si la herramienta indica que las conversaciones gratuitas pueden emplearse para mejorar modelos y configura los ajustes de privacidad disponibles. Nunca subas información personal sensible ni documentos confidenciales (UNESCO, 2021).
- **Criterio 2 — Adecuación a la tarea:** Para organizar apuntes propios o redactar borradores, un asistente textual gratuito suele ser suficiente; para buscar información actual en internet, conviene usar herramientas con citas verificables y abrir directamente las fuentes originales para comprobarlas.
- **Criterio 3 — Independencia tecnológica:** Aprende a formular buenas instrucciones y a verificar resultados en lugar de depender de una sola marca. Las habilidades de *prompting* y pensamiento crítico son transferibles entre casi todas las plataformas (Google AI, s.f.; Microsoft Learn, s.f.).
- **Criterio 4 — Transparencia de costos y límites:** Verifica siempre en el sitio oficial del proveedor qué funciones están incluidas en la cuenta gratuita vigente en ese momento, sin asumir que las características o cuotas permanecen fijas.

#### 5. Ejemplos concretos
- *(Ejemplo didáctico)* **Uso multimodal en el estudio:** Tomas una fotografía clara de un esquema dibujado a mano en tu propio cuaderno (sin datos personales) sobre el ciclo del agua y pides a un asistente multimodal gratuito: *"Transcribe en una lista ordenada las etapas que aparecen en este diagrama y sugiéreme tres preguntas de autoevaluación para repasarlas"*.
- *(Ejemplo didáctico)* **Comparación saludable entre dos herramientas:** Para practicar lectura crítica, un estudiante formula exactamente la misma pregunta de repaso sobre fotosíntesis en dos asistentes gratuitos distintos y compara: ¿cuál explicó con mayor claridad?, ¿alguno cometió una imprecisión frente al libro de texto oficial?

#### 6. Aplicaciones en situaciones reales
- **Preparación de clases y autoestudio:** convertir notas propias en guías de repaso, ejemplos alternativos y glosarios accesibles.
- **Emprendimiento inicial y gestión comunitaria:** redactar borradores de comunicados, estructurar encuestas breves o preparar listas de verificación para eventos locales sin inversión en software comercial.
- **Aprendizaje de idiomas:** practicar conversaciones escritas simuladas en otro idioma pidiendo corrección gramatical explicada paso a paso.


#### Profundización aplicada: Flujo multimodal gratuito para preparar una presentación comunitaria

Un comité vecinal en Guadalajara necesitaba explicar un proyecto de captación de agua de lluvia en lenguaje sencillo. Sin pagar licencias costosas, aprovecharon capacidades multimodales de herramientas gratuitas respetando sus límites diarios: tomaron una fotografía nítida de un croquis hecho en libreta para pasarlo a esquema limpio de puntos clave, redactaron un folleto claro revisado por dos ingenieros voluntarios y grabaron una nota de voz de audio resumen para adultos mayores.

El caso ilustró que la multimodalidad (combinar texto, imagen, audio y documento en un mismo flujo) multiplica la accesibilidad cuando se aplica a necesidades concretas y con revisión humana.

#### Matriz comparativa y criterios de decisión: Evaluación responsable de herramientas gratuitas y multimodales

Antes de adoptar una herramienta gratuita de IA en tu trabajo o estudio, conviene revisar cuatro criterios prácticos:

| Criterio de evaluación | Pregunta práctica | Precaución clave |
| :--- | :--- | :--- |
| Modalidad soportada | ¿Lee PDF, analiza imágenes o procesa audio además de texto? | Comprobar si lee texto real en la imagen o adivina partes borrosas |
| Límites de capa gratuita | ¿Cuántos mensajes, archivos o exportaciones permite al día? | Planificar trabajo por bloques y no depender de una sola app |
| Privacidad en plan gratuito | ¿Usa tus conversaciones para entrenar futuros modelos? | Jamás subir datos privados, médicos, bancarios o confidenciales |

#### Análisis paso a paso en la práctica: Cuatro pasos para combinar modalidades con criterio

1. **Digitalizar notas manuscritas o esquemas:** fotografía con buena luz y verifica siempre cifras y nombres transcritos.
2. **Validar lectura visual:** cuando pidas describir gráficos o tablas en imagen, contrasta los números contra el original.
3. **Conocer alternativas equivalentes:** dominar los principios de trabajo te permite cambiar de plataforma gratuita sin perder productividad.
4. **Cuidar licencias y atribución:** revisa si los recursos visuales o de audio generados permiten uso comercial o educativo.

#### Reflexión guiada y autochequeo

Subes la foto borrosa de una factura o tabla financiera a una herramienta multimodal en plan gratuito para que resuma los montos. ¿Qué dos riesgos graves (uno técnico y uno de privacidad) estás corriendo?

**Análisis guiado:** Técnicamente, la baja nitidez puede provocar que el modelo confunda dígitos y produzca sumas falsas; en privacidad, estás enviando datos fiscales y personales sensibles a un servicio gratuito cuyas políticas podrían conservar o reutilizar entradas si no se desactiva explícitamente.

#### 7. Errores frecuentes o confusiones
- **Confusión 1: "Necesito pagar una suscripción profesional para aprender Inteligencia Artificial."** Realidad: el nivel introductorio (y el proyecto completo de este curso) se domina perfectamente con herramientas gratuitas, documentación abierta y práctica deliberada.
- **Confusión 2: "Todas las herramientas de IA tienen acceso automático a internet actualizado."** Realidad: algunas herramientas consultan la web cuando se activa esa función y otras responden solo desde su conocimiento entrenado; siempre verifica la fecha y la fuente de cualquier dato actual.
- **Confusión 3: "Si una app es gratuita, entonces todo lo que escribo ahí es totalmente privado."** Realidad: muchas plataformas gratuitas tienen configuraciones predeterminadas que pueden retener o usar tus mensajes para entrenamiento si no revisas sus opciones de privacidad (UNESCO, 2021; NIST, 2024).

#### 8. Resumen de ideas esenciales
- Existen diversas herramientas de IA generativa accesibles de forma gratuita —incluyendo asistentes conversacionales multimodales— suficientes para aprender y aplicar IA desde cero.
- La **multimodalidad** permite combinar texto con imágenes, documentos u otros formatos dentro de una misma interacción (Google AI for Developers, s.f.).
- Las capacidades y límites de los planes gratuitos varían con el tiempo según el proveedor; lo verdaderamente duradero es aprender principios transferibles de uso crítico, privacidad y verificación.

#### 9. Referencias de respaldo
- Google AI (s.f.). *Learn AI Skills*.
- Google AI for Developers (s.f.). *Prompt Design Strategies*.
- Microsoft Learn (s.f.). *Introduction to AI Literacy*.
- NIST (2024). *Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile (NIST AI 600-1)*.
- UNESCO (2021). *Recommendation on the Ethics of Artificial Intelligence*.

---

## D. Actividad práctica

### Nombre
**Exploración controlada de un LLM: Contexto, variabilidad y comparación crítica**

### Propósito
Observar de primera mano cómo funciona la generación probabilística y la ventana de contexto en un asistente gratuito de IA generativa (o mediante el análisis del ejemplo incluido si en este momento no cuentas con acceso a una cuenta web).

### Materiales necesarios (gratuitos y accesibles)
- Navegador web con acceso a **cualquier asistente gratuito de IA generativa** (por ejemplo, versión gratuita de Google Gemini, ChatGPT, Claude o Microsoft Copilot) **y** un editor de texto o cuaderno.
- *Alternativa sin cuenta:* si prefieres no crear cuenta en este momento, realiza el análisis comparativo escrito usando las preguntas de verificación del paso 4 sobre un texto propio.

### Instrucciones paso a paso
1. **Abre una conversación nueva** en la herramienta gratuita de IA generativa que elijas (recuerda no ingresar datos personales ni privados).
2. **Prueba 1 — Generación sin contexto suficiente:** Escribe exactamente esta instrucción breve:
   > *"Explícame qué es un algoritmo."*
   Lee la respuesta y anota en tu cuaderno: extensión, nivel de dificultad del vocabulario y si incluyó ejemplos útiles para un principiante.
3. **Prueba 2 — Generación en una conversación nueva agregando contexto claro:** Abre una **nueva conversación** y escribe:
   > *"Explícame qué es un algoritmo en máximo 100 palabras, usando un lenguaje sencillo para un estudiante principiante sin conocimientos de programación, e incluye una analogía cotidiana."*
   Compara esta segunda salida con la primera.
4. **Prueba 3 — Observación de variabilidad y verificación:** Pide una versión alternativa con otra analogía diferente. Observa cómo la generación probabilística cambia la redacción manteniendo el concepto. Luego verifica en tu lectura del **Módulo 2 (Lección 2.2)** si la definición generada coincide con el concepto técnico correcto (pasos lógicos ordenados vs. confundirlo con un modelo entrenado).
5. **Documenta tus conclusiones** en un cuadro breve respondiendo:
   - ¿Qué cambió entre la Prueba 1 y la Prueba 2?
   - ¿Detectaste alguna imprecisión o metáfora antropomórfica en las respuestas generadas?
   - ¿Por qué fue útil abrir una conversación nueva para la Prueba 2?

### Producto esperado
Un documento breve (media página) con las notas comparativas de las Pruebas 1, 2 y 3, la verificación contra el Módulo 2 y las tres respuestas de conclusión.

### Criterios de revisión (5 puntos en total)
- Registra y compara claramente las diferencias entre una instrucción vaga y una contextualizada (2 puntos).
- Verifica la precisión conceptual de la respuesta generada contrastándola con el material del curso (1.5 puntos).
- Explica correctamente el efecto de la generación probabilística y la utilidad de abrir una ventana de contexto limpia (1.5 puntos).

### Solución orientativa (ejemplo de hallazgos esperados)
- *Prueba 1 vs. Prueba 2:* Sin restricciones, la respuesta suele ser larga, técnica o genérica; al acotar público, longitud y formato en una conversación limpia, la respuesta se vuelve clara, directa y útil para principiantes.
- *Verificación conceptual:* Si el asistente dijera que un algoritmo "piensa" o lo confundiera con un "modelo entrenado", el estudiante debe señalar esa imprecisión comparando con la Lección 2.2.
- *Conversación nueva:* Evita que el tono o la extensión de la respuesta anterior arrastren a la nueva instrucción dentro de la ventana de contexto.

---

## E. Evaluación del módulo

Selecciona la única opción correcta (A, B, C o D) para cada pregunta.

### Pregunta 1
¿Cuál es la diferencia principal entre un sistema de IA discriminativa tradicional y un sistema de IA generativa?
- A) La IA discriminativa solo funciona en teléfonos móviles y la IA generativa solo en computadoras de escritorio.
- B) La IA discriminativa clasifica entradas o predice valores numéricos, mientras que la IA generativa produce contenido nuevo como texto, imágenes, código o audio.
- C) La IA generativa nunca usa redes neuronales profundas, a diferencia de la discriminativa.
- D) La IA discriminativa siempre inventa datos y la IA generativa siempre garantiza exactitud del 100 %.

- **Respuesta correcta:** **B**
- **Explicación de por qué es correcta:** Define con exactitud el propósito central de cada enfoque: clasificar/predecir frente a generar nuevas secuencias de contenido basadas en patrones aprendidos.
- **Por qué son incorrectas las demás opciones:**
  - *A es incorrecta:* la diferencia es técnica y funcional, no depende del dispositivo físico.
  - *C es incorrecta:* la IA generativa moderna se basa precisamente en redes neuronales profundas.
  - *D es incorrecta:* ocurre más bien lo contrario respecto al riesgo de confabulaciones: la IA generativa puede producir datos inventados con apariencia muy convincente.

### Pregunta 2
En un Modelo Grande de Lenguaje (LLM), ¿qué son los **tokens**?
- A) Monedas virtuales obligatorias para poder iniciar sesión en internet.
- B) Fragmentos básicos de texto (palabras, subpalabras o signos) en los que el modelo divide las entradas y genera las salidas.
- C) Archivos de fotografía comprimidos en formato PDF.
- D) Reglas manuales de ortografía escritas por un diccionario escolar.

- **Respuesta correcta:** **B**
- **Explicación de por qué es correcta:** Los LLMs segmentan el texto en tokens —que pueden ser palabras completas, fragmentos de palabras o signos— para procesarlos numéricamente y predecir el siguiente token.
- **Por qué son incorrectas las demás opciones:**
  - *A es incorrecta:* confunde el término técnico del procesamiento de lenguaje con criptomonedas o fichas comerciales.
  - *C es incorrecta:* los tokens textuales no son archivos PDF de imágenes.
  - *D es incorrecta:* los tokens son unidades de segmentación del lenguaje, no reglas manuales de diccionario.

### Pregunta 3
Llevas una hora conversando con un asistente de IA sobre cinco temas distintos y notas que empieza a mezclar detalles de un tema antiguo en tu nueva solicitud. ¿Qué concepto explica mejor lo sucedido y cuál es la mejor práctica?
- A) La ventana de contexto está saturada de información mezclada; conviene abrir una conversación nueva para el nuevo tema.
- B) El modelo se descompuso permanentemente y debes desinstalar el navegador.
- C) El modelo está enfadado por recibir demasiadas preguntas seguidas.
- D) El modelo borró todos sus parámetros internos de entrenamiento.

- **Respuesta correcta:** **A**
- **Explicación de por qué es correcta:** Todo el historial previo permanece en la ventana de contexto e influye en las predicciones siguientes; iniciar un chat nuevo limpia el contexto y mejora la coherencia.
- **Por qué son incorrectas las demás opciones:**
  - *B es incorrecta:* no es un daño del navegador ni del software.
  - *C es incorrecta:* es una explicación antropomórfica sin base técnica.
  - *D es incorrecta:* una conversación no borra los parámetros entrenados del modelo.

### Pregunta 4
¿Por qué hacer exactamente la misma pregunta a un Modelo Grande de Lenguaje en dos ocasiones distintas puede producir redacciones ligeramente diferentes?
- A) Porque el modelo cambia de opinión emocional según la hora del día.
- B) Porque la generación de texto es probabilística: selecciona los siguientes tokens según distribuciones de probabilidad y cierto margen de variabilidad.
- C) Porque un humano oculto escribe manualmente cada respuesta en tiempo real.
- D) Porque los modelos de lenguaje no pueden repetir ninguna palabra dos veces.

- **Respuesta correcta:** **B**
- **Explicación de por qué es correcta:** Los LLMs generan texto de manera probabilística, lo que permite redacciones variadas y naturales ante una misma entrada.
- **Por qué son incorrectas las demás opciones:**
  - *A es incorrecta:* atribuye emociones humanas a un sistema estadístico.
  - *C es incorrecta:* las respuestas las genera el modelo computacionalmente, no un operador humano oculto.
  - *D es incorrecta:* los LLMs pueden repetir palabras e incluso frases completas.

### Pregunta 5
Al elegir una herramienta gratuita de IA generativa para apoyar tus estudios, ¿cuál de los siguientes criterios representa una práctica responsable?
- A) Subir inmediatamente documentos con tu domicilio, número de identificación y contraseñas para probar si la IA los resume rápido.
- B) Confiar en que las funciones gratuitas jamás cambiarán y depender de una sola aplicación sin aprender fundamentos.
- C) Revisar las opciones de privacidad, evitar ingresar datos sensibles, verificar las salidas con fuentes confiables y enfocarse en habilidades transferibles.
- D) Pagar varias suscripciones desde el primer día antes de saber si realmente las necesitas.

- **Respuesta correcta:** **C**
- **Explicación de por qué es correcta:** Combina protección de privacidad, verificación crítica y aprendizaje de competencias transferibles sin requerir pagos innecesarios.
- **Por qué son incorrectas las demás opciones:**
  - *A es incorrecta:* expone datos personales y credenciales sensibles sin necesidad.
  - *B es incorrecta:* las condiciones de las plataformas evolucionan constantemente; conviene desarrollar criterio independiente de una sola marca.
  - *D es incorrecta:* aprender y aplicar IA a nivel inicial no exige gastos obligatorios.

### Pregunta 6
¿Cuál es la diferencia esencial entre un modelo discriminativo y un modelo de IA generativa?
- A) El discriminativo está prohibido en aplicaciones comerciales.
- B) El discriminativo solo procesa imágenes y el generativo solo procesa números enteros.
- C) El generativo siempre garantiza 100% de exactitud factual sin verificación.
- D) El discriminativo clasifica o predice etiquetas sobre entradas existentes; el generativo produce contenido nuevo (texto, imagen, audio o código) siguiendo patrones aprendidos.

- **Respuesta correcta:** **D**
- **Justificación:** Los modelos discriminativos trazan fronteras para clasificar o estimar valores, mientras que los generativos sintetizan nuevas muestras coherentes con los patrones del entrenamiento.

### Pregunta 7
¿Qué es un token dentro de un Modelo Grande de Lenguaje (LLM)?
- A) La unidad básica de texto (palabra completa, fragmento de palabra o signo) en la que el modelo segmenta y procesa la información.
- B) Una contraseña bancaria requerida para abrir el chat.
- C) Un archivo PDF completo de mínimo cien páginas.
- D) Un botón físico del servidor.

- **Respuesta correcta:** **A**
- **Justificación:** Los LLM no leen letras sueltas ni solo palabras completas: convierten el texto en secuencias de tokens para calcular probabilidades.

### Pregunta 8
¿Qué implica la ventana de contexto de un LLM durante una conversación larga?
- A) Es el tamaño en pulgadas del monitor del estudiante.
- B) Es el límite de tokens que el modelo puede mantener activos y atender simultáneamente al generar su siguiente respuesta.
- C) Es el número máximo de días que la cuenta permanece abierta.
- D) Es la velocidad de descarga de archivos en el navegador.

- **Respuesta correcta:** **B**
- **Justificación:** Cuando una conversación o documento excede la ventana de contexto, los fragmentos más antiguos quedan fuera de la atención directa del modelo.

### Pregunta 9
¿Por qué un LLM puede dar dos respuestas ligeramente distintas ante exactamente la misma instrucción en dos intentos separados?
- A) Porque el modelo cambia de estado de ánimo según la hora del día.
- B) Porque borra su entrenamiento cada cinco minutos.
- C) Porque su generación es probabilística: muestrea el siguiente token según distribuciones de probabilidad y parámetros como la temperatura.
- D) Porque el navegador altera aleatoriamente el texto recibido.

- **Respuesta correcta:** **C**
- **Justificación:** Los modelos de lenguaje predicen probabilidades para los siguientes tokens; al muestrear con cierta variación, las formulaciones pueden diferir entre intentos.

### Pregunta 10
¿Qué significa que una herramienta de IA generativa sea multimodal?
- A) Que únicamente traduce entre dos idiomas.
- B) Que solo puede usarse desde teléfonos móviles.
- C) Que puede recibir, combinar o generar más de un tipo de información, como texto, imágenes, audio o video.
- D) Que exige instalar diez programas distintos antes de escribir una frase.

- **Respuesta correcta:** **C**
- **Justificación:** La multimodalidad permite trabajar de forma integrada con múltiples formatos de entrada y salida dentro del mismo sistema.

---

## F. Cierre

### Síntesis
En el Módulo 4 transitaste del aprendizaje profundo clásico hacia la **Inteligencia Artificial Generativa**. Diferenciaste los sistemas discriminativos de los modelos generativos y fundacionales, comprendiste cómo operan los **Modelos Grandes de Lenguaje** mediante **tokens**, **ventana de contexto** y **generación probabilística**, y revisaste criterios prácticos y seguros para aprovechar herramientas gratuitas y multimodales sin depender de suscripciones de pago.

### Conceptos clave
- Inteligencia artificial generativa vs. discriminativa
- Modelo fundacional (*foundation model*)
- Modelo Grande de Lenguaje (LLM)
- Tokens y tokenización
- Ventana de contexto (*context window*)
- Generación probabilística y arquitectura Transformer (mecanismo de atención)
- Multimodalidad

### Qué debe dominar el estudiante antes de avanzar
Antes de pasar al Módulo 5, confirma que puedes:
- Explicar en una frase la diferencia entre IA discriminativa e IA generativa.
- Describir qué es un token y por qué conviene abrir chats nuevos cuando cambias de tema.
- Explicar por qué incluir texto de referencia verificado mejora las respuestas de un LLM.

### Actividad breve de reflexión (5 minutos)
Escribe 3 o 4 líneas: *Ahora que comprendes que un LLM genera respuestas token por token de manera probabilística, ¿en qué tipo de tareas académicas o personales te sentirías cómodo usándolo como apoyo y en cuáles preferirías verificar doblemente o no delegarle la tarea?*

### Referencias utilizadas
- Google AI (s.f.). *Learn AI Skills*. `https://ai.google/learn-ai-skills/` (Consultado: 2026-12-26).
- Google AI for Developers (s.f.). *Prompt Design Strategies*. `https://ai.google.dev/docs/prompt_best_practices` (Consultado: 2026-12-26).
- Google for Developers (s.f.). *Machine Learning Crash Course*. `https://developers.google.com/machine-learning/crash-course` (Consultado: 2026-12-26).
- Microsoft Learn (s.f.). *Introduction to AI Literacy*. `https://learn.microsoft.com/en-us/training/paths/introduction-ai-literacy/` (Consultado: 2026-12-26).
- NIST (2024). *Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile (NIST AI 600-1)*. `https://airc.nist.gov/` (Consultado: 2026-12-26).
- OpenAI (s.f.). *Prompt Engineering Guide*. `https://platform.openai.com/docs/guides/prompt-engineering` (Consultado: 2026-12-26).
- UNESCO (2021). *Recommendation on the Ethics of Artificial Intelligence*. `https://digitallibrary.un.org/record/4062376` (Consultado: 2026-12-26).
