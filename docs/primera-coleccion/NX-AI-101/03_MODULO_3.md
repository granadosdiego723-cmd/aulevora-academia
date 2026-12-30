# AULEVORA — Academia Digital — PRIMERA COLECCIÓN ACADÉMICA

---

# MÓDULO 3: Aprendizaje Automático y Aprendizaje Profundo

---

## A. Identificación

- **Curso:** AU-AI-101 — Introducción a la Inteligencia Artificial desde Cero
- **Número y nombre del módulo:** Módulo 3 — Aprendizaje Automático y Aprendizaje Profundo
- **Duración total:** 2 horas (120 minutos)
  - Lección 3.1: 30 minutos
  - Lección 3.2: 30 minutos
  - Lección 3.3: 25 minutos
  - Actividad práctica: 20 minutos
  - Evaluación del módulo y cierre: 15 minutos
- **Objetivo particular:** Diferenciar los enfoques fundamentales del aprendizaje automático (*Machine Learning*) y el aprendizaje profundo (*Deep Learning*), comprendiendo cómo las redes neuronales artificiales y las representaciones vectoriales (*embeddings*) permiten clasificar, predecir y procesar lenguaje e imágenes a gran escala.
- **Resultados de aprendizaje del módulo:**
  1. Distinguir los tres grandes paradigmas del aprendizaje automático: supervisado, no supervisado y por refuerzo.
  2. Explicar en términos intuitivos qué es una red neuronal artificial y qué caracteriza al aprendizaje profundo (*Deep Learning*).
  3. Diferenciar tareas de regresión, clasificación y representación semántica (*embeddings*) mediante ejemplos reales.

---

## B. Introducción

Hasta ahora comprendiste qué es la inteligencia artificial (Módulo 1) y cómo interactúan los datos, los algoritmos y los modelos (Módulo 2). En este tercer módulo profundizarás en la relación jerárquica entre tres términos que aparecen constantemente en libros, cursos y noticias tecnológicas: **Inteligencia Artificial**, **Aprendizaje Automático (*Machine Learning*)** y **Aprendizaje Profundo (*Deep Learning*)**.

Piensa en ellos como círculos concéntricos: la **Inteligencia Artificial** es el campo general; dentro de ella, el **Aprendizaje Automático** agrupa los métodos mediante los cuales los sistemas aprenden patrones a partir de datos sin recibir reglas explícitas para cada caso; y dentro del aprendizaje automático, el **Aprendizaje Profundo** utiliza arquitecturas inspiradas libremente en redes de neuronas con múltiples capas para resolver tareas muy complejas como reconocer rostros, transcribir voz o generar lenguaje (Google for Developers, s.f.; University of Helsinki & MinnaLearn, s.f.).

**Relación con el recorrido del curso:** Este módulo cierra la fase puramente conceptual (**Aprender**) del método *Aprender → Aplicar → Crear* y construye el puente directo hacia el **Módulo 4**, donde descubrirás cómo las redes neuronales profundas dieron origen a la inteligencia artificial generativa y a los Modelos Grandes de Lenguaje (LLM).

---

## C. Lecciones desarrolladas

### Lección 3.1: Aprendizaje automático (Machine Learning): supervisado, no supervisado y por refuerzo

#### 1. Título
Aprendizaje automático (Machine Learning): supervisado, no supervisado y por refuerzo.

#### 2. Objetivo
Distinguir los tres principales paradigmas del aprendizaje automático según el tipo de datos o retroalimentación que reciben durante el entrenamiento, reconociendo qué problemas resuelve mejor cada uno.

#### 3. Explicación conceptual completa
El **aprendizaje automático (*Machine Learning*, ML)** es la rama de la inteligencia artificial enfocada en crear sistemas capaces de mejorar su desempeño en una tarea a partir de la exposición a datos, en lugar de depender únicamente de reglas codificadas a mano (Google for Developers, s.f.; University of Helsinki & MinnaLearn, s.f.).

No todos los problemas disponen del mismo tipo de datos. A veces tenemos millones de ejemplos con la respuesta correcta anotada; otras veces tenemos una montaña de registros sin etiquetas; y en ocasiones tenemos un entorno donde un agente prueba acciones y recibe recompensas o penalizaciones. De acuerdo con esta estructura de aprendizaje, el Machine Learning se organiza tradicionalmente en **tres grandes paradigmas**:

1. **Aprendizaje supervisado:** El sistema entrena con ejemplos **etiquetados**, es decir, cada entrada viene acompañada de la respuesta esperada (*label*). El modelo aprende a mapear entradas con salidas para predecir etiquetas en datos nuevos (Google for Developers, s.f.).
2. **Aprendizaje no supervisado:** El sistema recibe datos **sin etiquetas previas**. Su misión es descubrir por sí mismo estructuras ocultas, agrupaciones naturales (*clustering*), patrones frecuentes o anomalías (University of Helsinki & MinnaLearn, s.f.).
3. **Aprendizaje por refuerzo (*Reinforcement Learning*):** Un agente interactúa con un entorno mediante pruebas y errores. Por cada acción que realiza recibe una señal de **recompensa** (si se acerca al objetivo) o **penalización** (si se aleja). Con el tiempo aprende una política o estrategia para maximizar la recompensa acumulada.

#### 4. Desarrollo de los conceptos principales
- **Subtipos clave del aprendizaje supervisado:**
  - *Regresión:* predice un **valor numérico continuo**, como el precio estimado de una vivienda, el consumo eléctrico de mañana o la temperatura esperada (Google for Developers, s.f.).
  - *Clasificación:* asigna una entrada a una **categoría discreta**, como "correo legítimo vs. spam" (clasificación binaria) o "noticia de deporte, cultura, economía o ciencia" (clasificación multiclase) (Google for Developers, s.f.).
- **Usos principales del aprendizaje no supervisado:**
  - *Agrupamiento (clustering):* reunir clientes, documentos o canciones con características parecidas sin haber definido categorías de antemano.
  - *Detección de anomalías:* señalar registros inusuales que se desvían del comportamiento habitual (por ejemplo, una transacción atípica).
- **Elementos del aprendizaje por refuerzo:**
  - *Agente* (el sistema que actúa), *entorno* (el espacio o simulador donde opera), *acciones* (decisiones posibles) y *recompensa* (puntuación que orienta la mejora).
- **Aprendizaje autosupervisado (puente hacia el Módulo 4):** En años recientes cobró enorme protagonismo el *aprendizaje autosupervisado*, donde el sistema genera sus propias etiquetas a partir de datos sin anotar manualmente —por ejemplo, ocultar la siguiente palabra de una frase y entrenar al modelo para predecirla—. Esta técnica es la base del entrenamiento de los modelos grandes de lenguaje actuales.

#### 5. Ejemplos concretos
- *(Ejemplo didáctico)* **Supervisado (Clasificación):** Un vivero reúne 2,000 fotos de hojas etiquetadas por botánicos como "sana" o "con plaga". El modelo aprende a clasificar fotos nuevas de hojas para alertar temprano a los agricultores.
- *(Ejemplo didáctico)* **Supervisado (Regresión):** Una cooperativa analiza ventas pasadas junto con clima y día de la semana para predecir cuántos kilogramos de pan hornear el próximo domingo.
- *(Ejemplo didáctico)* **No supervisado (Agrupamiento):** Una biblioteca digital analiza miles de artículos sin categorías previas y el algoritmo los organiza automáticamente en cinco grupos temáticos por vocabulario compartido.
- *(Ejemplo didáctico)* **Por refuerzo:** Un programa de ajedrez juega millones de partidas contra sí mismo; ganar otorga recompensa positiva y perder, negativa, permitiéndole perfeccionar estrategias de largo plazo.

#### 6. Aplicaciones en situaciones reales
- **Finanzas y seguridad digital:** clasificación supervisada y detección de anomalías para identificar fraudes con tarjetas en milisegundos.
- **Comercio electrónico y logística:** regresión para estimar tiempos de envío y demanda de inventario; agrupamiento no supervisado para entender segmentos de usuarios.
- **Robótica y control de sistemas:** aprendizaje por refuerzo en simuladores para optimizar brazos robóticos, gestión de refrigeración en centros de datos o juegos estratégicos complejos.


#### Profundización aplicada: Tres problemas reales resueltos con las tres familias de Machine Learning

Una plataforma educativa utilizó los tres paradigmas de aprendizaje automático según cada reto concreto: aplicó aprendizaje supervisado (con ejemplos etiquetados) para detectar automáticamente consultas de soporte urgente vs. dudas generales; empleó aprendizaje no supervisado (agrupamiento o *clustering*) para descubrir cuatro perfiles naturales de horarios de estudio sin categorías previas; y estudió cómo el aprendizaje por refuerzo entrena agentes de control mediante recompensas acumuladas en entornos simulados donde cada acción cambia el estado siguiente.

Elegir el paradigma correcto desde el diagnóstico evitó intentar forzar soluciones supervisadas donde no existían etiquetas previas.

#### Matriz comparativa y criterios de decisión: Comparativa práctica de los tres paradigmas de Machine Learning

Cada paradigma responde a una disponibilidad distinta de datos y retroalimentación:

| Paradigma | Qué necesita para aprender | Ejemplo concreto |
| :--- | :--- | :--- |
| Supervisado | Ejemplos históricos con etiqueta conocida | Estimar precio de vivienda o detectar correo fraudulento |
| No supervisado | Datos sin etiquetas para hallar estructura oculta | Segmentar hábitos de clientes o detectar anomalías inusuales |
| Por refuerzo | Entorno interactivo con recompensas y penalizaciones | Control robótico, optimización de energía o juegos estratégicos |

#### Análisis paso a paso en la práctica: Selección del enfoque de aprendizaje en tres pasos

1. **Preguntar si existe etiqueta histórica confiable:** si tienes miles de casos ya clasificados, parte del aprendizaje supervisado.
2. **Explorar sin etiquetas cuando buscas descubrir patrones:** usa agrupamiento o reducción de dimensiones para entender tus datos antes de definir categorías.
3. **Reservar aprendizaje por refuerzo para secuencias de decisiones:** solo conviene cuando existe un entorno interactivo medible donde cada acción altera el paso futuro.

#### Reflexión guiada y autochequeo

Una biblioteca digital tiene registros de lectura de 50,000 usuarios, pero ninguna etiqueta previa sobre "tipos de lectores", y quiere descubrir comunidades naturales de intereses. ¿Qué paradigma de Machine Learning corresponde aplicar?

**Análisis guiado:** Corresponde aprendizaje no supervisado (específicamente algoritmos de agrupamiento o *clustering*), ya que no existen etiquetas predefinidas y el objetivo es descubrir agrupaciones latentes a partir de similitudes en los patrones de lectura.

#### 7. Errores frecuentes o confusiones
- **Confusión 1: "Aprendizaje supervisado significa que un humano vigila en tiempo real cada respuesta del sistema para siempre."** Realidad: "supervisado" se refiere a que los *datos de entrenamiento* incluyen etiquetas de respuesta esperada, no a vigilancia manual constante durante la inferencia.
- **Confusión 2: "El aprendizaje no supervisado es más inteligente que el supervisado."** Realidad: cada paradigma resuelve preguntas distintas; si ya conoces exactamente qué deseas predecir y tienes ejemplos etiquetados, el aprendizaje supervisado suele ser más directo y evaluable.
- **Confusión 3: "Regresión significa retroceder."** Realidad: en estadística y Machine Learning, regresión significa predecir cantidades numéricas continuas.

#### 8. Resumen de ideas esenciales
- El aprendizaje automático permite a los modelos aprender patrones a partir de datos sin reglas escritas para cada caso individual (Google for Developers, s.f.).
- El aprendizaje **supervisado** usa datos etiquetados (clasificación y regresión); el **no supervisado** descubre agrupaciones o patrones sin etiquetas; y el **aprendizaje por refuerzo** aprende mediante recompensas por interacción con un entorno.
- Elegir el paradigma correcto depende del problema y de si existen o no respuestas etiquetadas disponibles.

#### 9. Referencias de respaldo
- Google for Developers (s.f.). *Machine Learning Crash Course* (módulos de regresión lineal, regresión logística y clasificación).
- University of Helsinki & MinnaLearn (s.f.). *Elements of AI (Part 1: Introduction to AI — Machine Learning)*.

---

### Lección 3.2: Aprendizaje profundo (Deep Learning) y redes neuronales artificiales explicadas sin matemáticas complejas

#### 1. Título
Aprendizaje profundo (Deep Learning) y redes neuronales artificiales explicadas sin matemáticas complejas.

#### 2. Objetivo
Comprender en términos claros y sin fórmulas intimidantes cómo funcionan las redes neuronales artificiales, por qué se denomina "profundo" al *Deep Learning* y en qué escenarios supera al aprendizaje automático clásico.

#### 3. Explicación conceptual completa
Los métodos clásicos de aprendizaje automático funcionan muy bien con tablas ordenadas (por ejemplo, edad, ingresos, historial), pero durante décadas tuvieron enormes dificultades con datos crudos como fotografías, grabaciones de audio o lenguaje humano natural. ¿Cómo describir matemáticamente qué combinaciones de píxeles forman el rostro de una persona o el sonido de una palabra?

El **aprendizaje profundo (*Deep Learning*)** revolucionó este campo al utilizar **redes neuronales artificiales con muchas capas** (Google for Developers, s.f.; University of Helsinki & MinnaLearn, s.f.). Aunque su nombre está inspirado de manera muy general en cómo se conectan las neuronas en un cerebro biológico, una neurona artificial es simplemente una pequeña unidad matemática que recibe números, los multiplica por sus pesos (parámetros), los suma y decide qué señal pasar a la siguiente capa.

¿Por qué se llama **"profundo"**? La palabra *profundo* no significa "filosófico" ni "consciente"; se refiere literalmente a la **profundidad de la arquitectura**: la red tiene **múltiples capas ocultas apiladas** entre la capa de entrada y la capa de salida. Esta organización en capas permite construir una jerarquía progresiva de representaciones: las primeras capas detectan rasgos muy simples y las capas posteriores combinan esos rasgos simples en conceptos cada vez más complejos.

#### 4. Desarrollo de los conceptos principales
- **Estructura básica de una red neuronal:**
  1. *Capa de entrada:* recibe los datos convertidos en números (por ejemplo, valores de brillo y color de los píxeles de una imagen).
  2. *Capas ocultas:* transforman y combinan señales paso a paso; en el aprendizaje profundo puede haber decenas o cientos de capas.
  3. *Capa de salida:* entrega la predicción final (por ejemplo, probabilidades para cada categoría posible: "perro 92 %, gato 6 %, zorro 2 %").
- **Jerarquía de características aprendidas automáticamente:** En una red que analiza imágenes:
  - Primeras capas detectan bordes, líneas y contrastes de luz.
  - Capas intermedias combinan bordes en formas simples (curvas, círculos, texturas).
  - Capas profundas combinan formas en partes reconocibles (ojos, ruedas, hojas) y finalmente en el objeto completo.
  Lo notable es que la red **aprende qué rasgos importar por sí sola** durante el entrenamiento, sin que un humano tenga que describir manualmente cada borde o textura (Google for Developers, s.f.).
- **Requisitos y compromisos del Deep Learning:**
  - *Ventaja:* rendimiento sobresaliente con datos no estructurados (imágenes, audio, video y texto).
  - *Desventajas:* requiere grandes volúmenes de datos, hardware especializado de alto cómputo (como GPUs), mayor consumo energético y resulta más difícil de explicar paso a paso ("efecto caja negra"), lo cual representa un reto para la transparencia y la explicabilidad (NIST, 2023; UNESCO, 2021).

#### 5. Ejemplos concretos
- *(Ejemplo didáctico)* **Analogía de la cadena editorial:** Imagina un periódico que revisa un artículo largo. El primer equipo solo verifica letras y signos de puntuación (capa 1); el segundo equipo revisa si las oraciones tienen sentido gramatical (capa 2); el tercer equipo evalúa la coherencia de los párrafos (capa 3); y el editor jefe clasifica la sección final del artículo (capa de salida). Ninguna persona sola resuelve todo de golpe: cada nivel construye sobre el trabajo resumido del nivel anterior.
- *(Ejemplo didáctico)* **Reconocimiento de dígitos manuscritos:** Cuando escribes un número "8" a mano en una pantalla táctil, distintas personas lo trazan más ancho, inclinado o irregular. Una red neuronal profunda combina trazos curvos superiores e inferiores a través de sus capas para reconocer que se trata de un "8" con alta precisión.

#### 6. Aplicaciones en situaciones reales
- **Visión por computadora:** lectura automática de códigos y documentos, escaneo de texto en fotografía (*OCR*), apoyo al diagnóstico por imágenes médicas y control de calidad industrial.
- **Procesamiento de voz:** transcripción automática en tiempo real, subtitulado inclusivo y asistentes por voz.
- **Traducción automática neuronal:** sistemas modernos que traducen oraciones completas considerando el contexto en lugar de traducir palabra por palabra.


#### Profundización aplicada: Cómo aprende una red profunda a distinguir defectos en piezas artesanales

Para explicar redes neuronales profundas sin jerga opaca, un taller mostró cómo una red convolucional inspecciona fotografías de cerámica: las primeras capas detectan bordes simples y contrastes de luz; las capas intermedias combinan bordes en curvas, esmaltes y texturas; y las capas finales integran esas señales para identificar si existe una grieta fina o un acabado sano.

Esta representación jerárquica por capas explica por qué el *Deep Learning* revolucionó visión, voz y lenguaje —tareas donde nadie podría escribir a mano todas las reglas visuales—, pero también por qué exige grandes volúmenes de datos, mayor cómputo y explica menos fácilmente cada decisión individual.

#### Matriz comparativa y criterios de decisión: Modelos clásicos interpretables frente a redes neuronales profundas

Más profundo no siempre significa mejor; la elección depende del tipo de dato y de la necesidad de explicabilidad:

| Dimensión | Machine Learning clásico (árboles, regresiones) | Deep Learning (redes profundas) |
| :--- | :--- | :--- |
| Tipo de dato ideal | Tablas medianas estructuradas | Imágenes, audio, video y texto a gran escala |
| Necesidad de datos y cómputo | Moderada (corre en equipos comunes) | Alta (requiere grandes volúmenes y GPU) |
| Interpretabilidad | Alta; fácil auditar qué variable pesó más | Menor ("caja opaca" que exige técnicas de explicabilidad) |

#### Análisis paso a paso en la práctica: Criterios prácticos para entender una arquitectura profunda

1. **Visualizar las capas como filtros progresivos:** de rasgos simples (píxeles o sonidos) hacia conceptos complejos (rostros o intención de frase).
2. **Entender los pesos como perillas ajustables:** entrenar significa girar millones de perillas poco a poco para reducir el error en los ejemplos.
3. **Evaluar costo energético y explicabilidad:** si un modelo tabular simple logra 93 % y es auditable, suele preferirse sobre una red profunda costosa.

#### Reflexión guiada y autochequeo

Una cooperativa de ahorro tiene una tabla limpia de 1,500 solicitudes de microcrédito y debe explicar legalmente a cada solicitante por qué fue aprobado o rechazado. ¿Conviene un modelo tabular interpretable o una red neuronal profunda compleja?

**Análisis guiado:** Conviene un modelo clásico interpretable (como regresión logística o árboles de decisión controlados), porque con 1,500 registros tabulares rinde igual o mejor sin sobreajustarse y permite explicar con transparencia exacta qué factores determinaron el resultado.

#### 7. Errores frecuentes o confusiones
- **Confusión 1: "Las redes neuronales funcionan igual que un cerebro humano."** Realidad: la inspiración biológica es solo una metáfora histórica inicial; las redes neuronales artificiales son funciones matemáticas entrenadas por optimización numérica y carecen de biología, emociones y conciencia.
- **Confusión 2: "El Deep Learning siempre es mejor que el Machine Learning tradicional."** Realidad: en tablas pequeñas o medianas de datos estructurados (como presupuestos o registros administrativos), modelos clásicos más simples suelen ser igual de eficaces, mucho más baratos de entrenar y mucho más fáciles de explicar.
- **Confusión 3: "'Profundo' significa que la IA entiende profundamente el sentido de la vida."** Realidad: "profundo" alude únicamente al número de capas apiladas dentro de la red neuronal.

#### 8. Resumen de ideas esenciales
- El aprendizaje profundo (*Deep Learning*) es un subconjunto del aprendizaje automático basado en redes neuronales artificiales con múltiples capas ocultas (Google for Developers, s.f.).
- Su gran fortaleza radica en aprender jerarquías automáticas de rasgos a partir de datos no estructurados como imágenes, sonido y texto.
- A cambio de su potencia, exige más datos, más energía y plantea desafíos importantes de interpretabilidad ("caja negra") (NIST, 2023).

#### 9. Referencias de respaldo
- Google for Developers (s.f.). *Machine Learning Crash Course* (módulo de redes neuronales).
- University of Helsinki & MinnaLearn (s.f.). *Elements of AI (Part 1: Introduction to AI — Neural Networks)*.
- NIST (2023). *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*.
- UNESCO (2021). *Recommendation on the Ethics of Artificial Intelligence*.

---

### Lección 3.3: De la clasificación y predicción a la representación semántica (embeddings)

#### 1. Título
De la clasificación y predicción a la representación semántica (embeddings).

#### 2. Objetivo
Comprender cómo los sistemas modernos transforman palabras, frases u otros elementos en representaciones numéricas de significado (*embeddings*), permitiendo buscar por sentido, recomendar contenidos y construir modelos de lenguaje modernos.

#### 3. Explicación conceptual completa
Las computadoras no "leen" letras como los seres humanos; solo manipulan números. Durante mucho tiempo, la forma más sencilla de representar palabras era asignarles un número arbitrario de diccionario (por ejemplo, `gato = 14`, `perro = 892`, `automóvil = 15`). El problema de esa numeración arbitraria es que no dice nada sobre el significado: `14` y `15` están pegados numéricamente, aunque *gato* y *automóvil* casi no se parezcan, mientras que *gato* (`14`) y *perro* (`892`) parecen lejanos pese a ser ambos animales domésticos.

Para resolver este problema surgió uno de los conceptos más útiles de la IA moderna: los **embeddings** (incrustaciones o representaciones vectoriales) (Google for Developers, s.f.). Un *embedding* representa una palabra, una frase, una imagen o una canción como una **lista ordenada de números (un vector)** que actúa como un conjunto de coordenadas dentro de un "mapa matemático de significados".

En este mapa, **los conceptos con significados o usos similares quedan ubicados cerca unos de otros**, mientras que los conceptos muy distintos quedan lejos (Google for Developers, s.f.). Así, un sistema de IA puede calcular matemáticamente qué tan relacionadas están dos ideas incluso si utilizan palabras diferentes.

#### 4. Desarrollo de los conceptos principales
- **Espacio semántico (mapa de significados):** En lugar de un mapa plano de solo 2 coordenadas (norte-sur y este-oeste), los *embeddings* usan cientos o miles de dimensiones matemáticas donde cada dirección captura matices de tema, tono, categoría o contexto.
- **Similitud por significado vs. coincidencia exacta de palabras:**
  - *Búsqueda clásica por palabra clave:* si buscas "dolor de cabeza", solo encuentra textos que contengan exactamente esas palabras; puede ignorar un artículo excelente que hable de "cefalea" o "migraña".
  - *Búsqueda semántica con embeddings:* como "dolor de cabeza", "cefalea" y "migraña" ocupan regiones cercanas en el espacio vectorial, el sistema recupera resultados relevantes aunque usen sinónimos.
- **Puente hacia la IA moderna:** Los *embeddings* son una pieza fundamental tanto en buscadores y sistemas de recomendación como en los Modelos Grandes de Lenguaje (LLM) y en técnicas de búsqueda documental combinada con IA (como RAG, *Retrieval-Augmented Generation*), donde primero se buscan los fragmentos más cercanos por significado y luego se redacta una respuesta apoyada en ellos (Google for Developers, s.f.; OpenAI, s.f.).

#### 5. Ejemplos concretos
- *(Ejemplo didáctico)* **El estante de una librería bien ordenada:** Imagina una librería donde cada libro tiene coordenadas según dos ejes simples: eje horizontal (de ficción a ciencia) y eje vertical (de nivel infantil a universitario). Dos libros de astronomía para secundaria quedarán físicamente uno al lado del otro, mientras que un cuento infantil de hadas quedará en la esquina opuesta. Un *embedding* hace exactamente esto, pero de forma automática y en cientos de ejes simultáneos.
- *(Ejemplo didáctico)* **Recomendación de películas:** Si una plataforma representa películas mediante *embeddings* basados en patrones de visualización, dos películas de suspenso espacial quedarán muy cercanas en el mapa aunque una tenga el título en inglés y otra en español, permitiendo sugerencias más pertinentes.

#### 6. Aplicaciones en situaciones reales
- **Buscadores web y bases de conocimiento educativas:** localizar respuestas relevantes a preguntas escritas en lenguaje cotidiano aunque el documento oficial emplee vocabulario técnico.
- **Plataformas de música, video y lectura:** recomendar contenidos afines por estilo, temática y comportamiento colectivo de usuarios.
- **Detección de duplicados y organización documental:** agrupar automáticamente miles de preguntas frecuentes de soporte o tickets técnicos que expresan el mismo problema con palabras distintas.


#### Profundización aplicada: Búsqueda por significado real en el catálogo de una biblioteca municipal

Un lector buscaba en un catálogo tradicional la frase "cómo cuidar plantas de interior con poca luz" y el buscador devolvía cero resultados porque el libro disponible se titulaba *Jardinería doméstica en departamentos sombreados* y no compartía casi ninguna palabra exacta. Al incorporar representaciones semánticas (*embeddings*), el sistema transformó tanto la consulta como las fichas de los libros en vectores numéricos dentro de un mapa de significados donde "plantas de interior" y "jardinería doméstica" quedan muy próximos.

La búsqueda devolvió al instante los tres libros pertinentes. Los *embeddings* son el puente silencioso que permite a buscadores modernos, traductores y sistemas RAG conectar ideas por sentido y no solo por coincidencia literal de letras.

#### Matriz comparativa y criterios de decisión: Búsqueda literal por palabras clave frente a búsqueda semántica por embeddings

Entender cómo los vectores capturan proximidad conceptual explica gran parte de la IA moderna:

| Situación de búsqueda | Búsqueda literal exacta | Búsqueda semántica (*embeddings*) |
| :--- | :--- | :--- |
| Sinónimos y paráfrasis | Falla si no coincide la palabra exacta | Encuentra conceptos equivalentes cercanos en el espacio vectorial |
| Códigos, RFC o números de serie | Muy precisa y rápida | Puede confundir códigos parecidos; conviene combinar ambos |
| Descubrimiento de contenido similar | Limitado a etiquetas manuales | Agrupa documentos, audios o productos por afinidad conceptual |

#### Análisis paso a paso en la práctica: Cómo aprovechar la lógica semántica al organizar tu conocimiento

1. **Imaginar un mapa geométrico de conceptos:** las ideas afines viven en el mismo vecindario numérico; las opuestas o inconexas quedan distantes.
2. **Combinar búsqueda híbrida:** en proyectos reales se une coincidencia exacta (para códigos o nombres propios) con similitud semántica (para preguntas naturales).
3. **Cuidar la calidad de los textos base:** fragmentos claros, bien titulados y autocontenidos generan representaciones semánticas mucho más útiles.

#### Reflexión guiada y autochequeo

Si un sistema basado en embeddings relaciona muy de cerca los conceptos "médico" con "hombre" y "enfermera" con "mujer", ¿de dónde surgió esa asociación geométrica?

**Análisis guiado:** Surgió directamente de los sesgos estadísticos presentes en los textos históricos con los que se entrenaron los vectores. Por eso las representaciones semánticas reflejan tanto el conocimiento útil como los estereotipos culturales del corpus de origen y requieren evaluación ética continua.

#### 7. Errores frecuentes o confusiones
- **Confusión 1: "Si un sistema usa embeddings, entonces comprende el significado igual que una persona."** Realidad: los *embeddings* capturan relaciones estadísticas de uso en grandes volúmenes de texto ("qué palabras aparecen en contextos parecidos"), no experiencia consciente ni comprensión humana.
- **Confusión 2: "Los embeddings son libres de sesgos porque son solo coordenadas geométricas."** Realidad: si los textos de entrenamiento asocian históricamente ciertas profesiones más a un género que a otro, esas asociaciones sesgadas también se reflejan como cercanía geométrica en los *embeddings* (Google for Developers, s.f.; NIST, 2023).
- **Confusión 3: "Solo los textos pueden tener embeddings."** Realidad: existen *embeddings* para imágenes, audio, productos y modelos multimodales que colocan fotos y descripciones textuales en un mismo mapa compartido.

#### 8. Resumen de ideas esenciales
- Los *embeddings* convierten palabras, frases o archivos multimedia en vectores numéricos donde la cercanía matemática refleja similitud semántica o contextual (Google for Developers, s.f.).
- Permiten pasar de la búsqueda literal por palabras exactas a la búsqueda y recomendación por significado.
- Son un bloque estructural indispensable para comprender cómo operan los modelos modernos de lenguaje que estudiaremos en el Módulo 4.

#### 9. Referencias de respaldo
- Google for Developers (s.f.). *Machine Learning Crash Course* (módulo de Embeddings y LLM).
- NIST (2023). *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*.
- OpenAI (s.f.). *Prompt Engineering Guide*.

---

## D. Actividad práctica

### Nombre
**Elige el enfoque adecuado: Clasificador de casos de Machine Learning y Deep Learning**

### Propósito
Aplicar los conceptos del Módulo 3 para decidir qué paradigma de aprendizaje (supervisado —clasificación o regresión—, no supervisado, por refuerzo o aprendizaje profundo / embeddings) corresponde a cinco situaciones prácticas reales.

### Materiales necesarios (gratuitos y accesibles)
- Cuaderno o editor de texto gratuito (Google Docs, LibreOffice Writer o Bloc de notas).

### Instrucciones paso a paso
1. **Analiza los 5 escenarios siguientes:**
   - **Caso 1:** Una clínica veterinaria tiene 5,000 radiografías ya diagnosticadas por veterinarios ("fractura" / "sin fractura") y quiere una herramienta de apoyo que señale posibles fracturas en radiografías nuevas.
   - **Caso 2:** Una panadería local quiere estimar cuántos litros de leche necesitará comprar cada semana según sus registros históricos de ventas de los últimos dos años.
   - **Caso 3:** Una universidad recibe 10,000 comentarios abiertos de una encuesta anónima sin categorías previas y quiere descubrir qué 4 o 5 grandes temas de queja o sugerencia aparecen repetidamente.
   - **Caso 4:** Un equipo de ingeniería crea un simulador para que un dron virtual aprenda a mantener el equilibrio frente a ráfagas de viento recibiendo puntos por cada segundo estable y penalizaciones si se estrella.
   - **Caso 5:** Una biblioteca quiere que sus estudiantes busquen "cómo cuidar el agua en casa" y encuentren documentos titulados "guía de eficiencia hídrica doméstica" aunque no compartan las mismas palabras exactas.
2. **Para cada caso, completa una ficha breve con:**
   - Enfoque principal recomendado (por ejemplo: Aprendizaje supervisado — Clasificación; Aprendizaje supervisado — Regresión; Aprendizaje no supervisado — Agrupamiento; Aprendizaje por refuerzo; Representación semántica / Embeddings; indicando además si conviene Deep Learning).
   - Qué tipo de datos o retroalimentación necesita.
   - Una precaución o riesgo que un humano debe vigilar en ese caso.
3. **Compara tus respuestas** con la solución orientativa solo después de redactar las tuyas.

### Producto esperado
Un listado estructurado con el análisis completo de los 5 casos (enfoque, datos necesarios y precaución humana).

### Criterios de revisión (5 puntos en total)
- Identifica correctamente el enfoque de aprendizaje en los 5 casos (0.5 puntos c/u = 2.5 puntos).
- Especifica con claridad qué datos o señales requiere cada caso (1.5 puntos).
- Propone al menos una precaución realista de revisión o riesgo humano por caso (1 punto).

### Solución orientativa
- **Caso 1:** Aprendizaje supervisado (Clasificación) + **Deep Learning** (visión por computadora sobre imágenes). *Datos:* radiografías etiquetadas y variadas. *Precaución:* solo debe ser herramienta de apoyo; el diagnóstico final siempre corresponde a un profesional veterinario.
- **Caso 2:** Aprendizaje supervisado (**Regresión**), pues predice una cantidad numérica continua. *Datos:* tabla estructurada de ventas semanales, fechas y temporadas. *Precaución:* cambios bruscos (días festivos nuevos o cierre de una calle cercana) pueden alterar la predicción; requiere criterio del dueño.
- **Caso 3:** Aprendizaje **no supervisado** (Agrupamiento / *clustering* de texto). *Datos:* texto libre anónimo sin etiquetas. *Precaución:* un humano debe leer muestras de cada grupo para dar sentido a los temas y verificar que no se oculten comentarios minoritarios importantes.
- **Caso 4:** Aprendizaje **por refuerzo**. *Datos/señales:* entorno simulado, acciones de vuelo y función de recompensa/penalización. *Precaución:* lo que funciona en simulador debe probarse cuidadosamente por seguridad antes de pasar al mundo físico.
- **Caso 5:** **Embeddings / búsqueda semántica** (apoyada en Deep Learning). *Datos:* corpus de documentos de la biblioteca convertidos a vectores semánticos. *Precaución:* comprobar que los documentos recuperados sean vigentes y pertinentes para el nivel educativo del estudiante.

---

## E. Evaluación del módulo

Selecciona la única opción correcta (A, B, C o D) para cada pregunta.

### Pregunta 1
¿Cuál de las siguientes relaciones describe correctamente la jerarquía entre Inteligencia Artificial, Aprendizaje Automático y Aprendizaje Profundo?
- A) El Aprendizaje Profundo es el campo más amplio y contiene a toda la Inteligencia Artificial.
- B) Son tres tecnologías totalmente independientes que nunca se relacionan entre sí.
- C) La Inteligencia Artificial es el campo general; el Aprendizaje Automático es una rama dentro de ella, y el Aprendizaje Profundo es un subconjunto del Aprendizaje Automático basado en redes neuronales de múltiples capas.
- D) El Aprendizaje Automático solo sirve para robots físicos y el Aprendizaje Profundo solo sirve para hojas de cálculo.

- **Respuesta correcta:** **C**
- **Explicación de por qué es correcta:** Corresponde a la jerarquía estándar en ciencias de la computación: IA ⊃ Machine Learning ⊃ Deep Learning.
- **Por qué son incorrectas las demás opciones:**
  - *A es incorrecta:* invierte la jerarquía; el Deep Learning es una subdisciplina dentro de la IA.
  - *B es incorrecta:* están estrechamente relacionadas como niveles de especialización.
  - *D es incorrecta:* ambos operan en software sobre diversos dominios; de hecho, las hojas de cálculo suelen resolverse mejor con ML clásico o fórmulas que con Deep Learning.

### Pregunta 2
Un banco entrena un modelo usando un historial de solicitudes ya etiquetadas como "pagada a tiempo" o "impago" para categorizar nuevas solicitudes. ¿Qué tipo de aprendizaje está empleando?
- A) Aprendizaje supervisado de clasificación.
- B) Aprendizaje no supervisado de agrupamiento.
- C) Aprendizaje por refuerzo en simulador.
- D) Programación tradicional sin datos.

- **Respuesta correcta:** **A**
- **Explicación de por qué es correcta:** Cuenta con datos previamente etiquetados ("pagada a tiempo" / "impago") y busca asignar nuevas solicitudes a categorías discretas (clasificación).
- **Por qué son incorrectas las demás opciones:**
  - *B es incorrecta:* el aprendizaje no supervisado trabaja sin etiquetas previas.
  - *C es incorrecta:* el aprendizaje por refuerzo entrena mediante prueba, error y recompensas en un entorno interactivo.
  - *D es incorrecta:* el escenario entrena un modelo a partir de datos históricos, no usa únicamente reglas manuales sin datos.

### Pregunta 3
¿Qué significa la palabra **"profundo"** en el término *aprendizaje profundo (Deep Learning)*?
- A) Que la red posee emociones complejas y pensamiento filosófico.
- B) Que la red neuronal artificial cuenta con múltiples capas ocultas apiladas para aprender representaciones jerárquicas.
- C) Que el programa solo puede ejecutarse en servidores ubicados bajo tierra.
- D) Que el algoritmo no necesita ningún dato de entrenamiento para funcionar.

- **Respuesta correcta:** **B**
- **Explicación de por qué es correcta:** "Profundo" se refiere a la arquitectura de varias capas ocultas sucesivas que extraen rasgos simples y los combinan en patrones complejos.
- **Por qué son incorrectas las demás opciones:**
  - *A es incorrecta:* es una interpretación antropomórfica equivocada.
  - *C es incorrecta:* es una interpretación literal incorrecta del término técnico.
  - *D es incorrecta:* el aprendizaje profundo suele requerir grandes cantidades de datos, no cero datos.

### Pregunta 4
¿En qué consiste el valor principal de los **embeddings** (representaciones vectoriales) en sistemas modernos de IA?
- A) Convierten palabras, frases o medios en coordenadas numéricas donde conceptos con significados similares quedan cercanos entre sí.
- B) Eliminan por completo cualquier sesgo cultural o histórico presente en los textos.
- C) Garantizan que una computadora nunca cometa errores matemáticos ni alucinaciones.
- D) Sustituyen el almacenamiento en disco duro haciendo innecesaria la memoria de la computadora.

- **Respuesta correcta:** **A**
- **Explicación de por qué es correcta:** Los *embeddings* representan elementos en un espacio matemático continuo donde la proximidad captura afinidad semántica o contextual.
- **Por qué son incorrectas las demás opciones:**
  - *B es incorrecta:* los *embeddings* pueden reflejar sesgos presentes en los corpus de entrenamiento.
  - *C es incorrecta:* no impiden por sí solos errores de razonamiento o confabulaciones.
  - *D es incorrecta:* son representaciones matemáticas almacenadas en memoria, no un reemplazo del hardware de almacenamiento.

### Pregunta 5
Un pequeño negocio tiene una tabla limpia de 300 filas con ventas mensuales y quiere predecir cuánto venderá el próximo mes con un modelo fácil de explicar a sus socios. ¿Cuál es la consideración técnica más sensata?
- A) Construir obligatoriamente una red neuronal profunda de cientos de capas aunque sea difícil de interpretar.
- B) Evaluar primero un modelo clásico de aprendizaje automático (como regresión) porque con tablas pequeñas suele ser más simple, económico e interpretable.
- C) Usar un sistema de reconocimiento facial para estimar las ventas.
- D) Ignorar la calidad de los datos porque el aprendizaje profundo corrige cualquier tabla vacía.

- **Respuesta correcta:** **B**
- **Explicación de por qué es correcta:** En conjuntos pequeños de datos estructurados, los modelos clásicos de regresión suelen ofrecer resultados sólidos, menor costo computacional y mayor interpretabilidad que una red neuronal profunda.
- **Por qué son incorrectas las demás opciones:**
  - *A es incorrecta:* las redes profundas requieren muchos datos y sacrifican interpretabilidad innecesariamente en una tabla de 300 filas.
  - *C es incorrecta:* el reconocimiento facial no tiene relación con pronosticar ventas tabulares.
  - *D es incorrecta:* ningún algoritmo compensa datos ausentes o corruptos.

### Pregunta 6
¿Qué diferencia principal existe entre el aprendizaje supervisado y el aprendizaje no supervisado?
- A) Ambos son sinónimos exactos de programación tradicional.
- B) El supervisado no requiere datos y el no supervisado solo funciona con texto.
- C) El no supervisado siempre requiere un profesor presencial revisando cada clic.
- D) El supervisado usa ejemplos etiquetados con la respuesta esperada; el no supervisado busca agrupaciones o estructuras sin etiquetas previas.

- **Respuesta correcta:** **D**
- **Justificación:** En el aprendizaje supervisado cada entrada viene acompañada de su etiqueta objetivo; en el no supervisado el modelo descubre patrones o segmentos por sí mismo.

### Pregunta 7
Un agente digital aprende a jugar un videojuego recibiendo puntos positivos cuando avanza y penalizaciones cuando pierde vidas, sin recibir instrucciones paso a paso. ¿Qué paradigma de aprendizaje automático se está aplicando?
- A) Aprendizaje por refuerzo.
- B) Clasificación binaria supervisada.
- C) Regresión lineal simple.
- D) Limpieza manual de hojas de cálculo.

- **Respuesta correcta:** **A**
- **Justificación:** El aprendizaje por refuerzo optimiza decisiones secuenciales mediante señales de recompensa y penalización al interactuar con un entorno.

### Pregunta 8
En una red neuronal profunda (Deep Learning), ¿qué función cumplen las capas ocultas sucesivas?
- A) Almacenar contraseñas de usuarios.
- B) Transformar los datos progresivamente desde rasgos simples (como bordes o sílabas) hasta representaciones más abstractas y complejas.
- C) Impedir que el usuario pueda ver la salida final del modelo.
- D) Reemplazar por completo la necesidad de conjuntos de datos.

- **Respuesta correcta:** **B**
- **Justificación:** El aprendizaje profundo apila múltiples capas que construyen jerarquías de características cada vez más ricas a partir de los datos brutos.

### Pregunta 9
¿Para qué sirven los embeddings (representaciones vectoriales semánticas) en sistemas modernos de búsqueda y lenguaje?
- A) Para comprimir videos 4K en archivos de texto plano.
- B) Para encriptar correos electrónicos con firma notarial.
- C) Para convertir palabras, frases o documentos en vectores numéricos donde los conceptos con significado similar quedan cerca entre sí.
- D) Para cambiar el idioma del teclado del sistema operativo.

- **Respuesta correcta:** **C**
- **Justificación:** Los embeddings permiten comparar similitud por significado y contexto, no solo por coincidencia literal de palabras clave.

### Pregunta 10
Una tienda en línea quiere agrupar a sus clientes según hábitos de compra similares sin tener categorías predefinidas de antemano. ¿Qué tarea de aprendizaje automático es la más adecuada?
- A) Regresión supervisada de temperatura.
- B) Aprendizaje por refuerzo en robótica industrial.
- C) Agrupamiento (clustering) dentro del aprendizaje no supervisado.
- D) Traducción automática de audio.

- **Respuesta correcta:** **C**
- **Justificación:** El clustering descubre segmentos naturales dentro de los datos cuando no existen etiquetas previas.

---

## F. Cierre

### Síntesis
En este módulo organizaste el mapa técnico de la inteligencia artificial moderna: comprendiste cómo el **aprendizaje automático** abarca los enfoques supervisado (clasificación y regresión), no supervisado y por refuerzo; descubriste cómo el **aprendizaje profundo** emplea redes neuronales con múltiples capas para procesar datos no estructurados complejos; y entendiste el papel de los **embeddings** para representar significados mediante cercanía numérica.

### Conceptos clave
- Aprendizaje automático (*Machine Learning*)
- Aprendizaje supervisado (clasificación y regresión)
- Aprendizaje no supervisado (*clustering* y detección de anomalías)
- Aprendizaje por refuerzo
- Aprendizaje profundo (*Deep Learning*) y redes neuronales artificiales
- Efecto "caja negra" e interpretabilidad
- *Embeddings* y similitud semántica

### Qué debe dominar el estudiante antes de avanzar
Antes de pasar al Módulo 4, confirma que puedes:
- Explicar con un ejemplo propio la diferencia entre clasificación y regresión.
- Indicar qué hace que una red neuronal sea "profunda" sin recurrir a mitos antropomórficos.
- Describir por qué una búsqueda semántica basada en *embeddings* encuentra resultados útiles incluso sin coincidir exactamente en las palabras clave.

### Actividad breve de reflexión (5 minutos)
Anota en 3 o 4 líneas: *Si tuvieras que explicar a un familiar qué es una red neuronal profunda en menos de un minuto usando una analogía de la vida diaria, ¿qué ejemplo elegirías y qué mito evitarías reforzar?*

### Referencias utilizadas
- Google for Developers (s.f.). *Machine Learning Crash Course*. `https://developers.google.com/machine-learning/crash-course` (Consultado: 2026-12-26).
- NIST (2023). *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*. `https://doi.org/10.6028/NIST.AI.100-1` (Consultado: 2026-12-26).
- OpenAI (s.f.). *Prompt Engineering Guide*. `https://platform.openai.com/docs/guides/prompt-engineering` (Consultado: 2026-12-26).
- UNESCO (2021). *Recommendation on the Ethics of Artificial Intelligence*. `https://digitallibrary.un.org/record/4062376` (Consultado: 2026-12-26).
- University of Helsinki & MinnaLearn (s.f.). *Elements of AI (Part 1: Introduction to AI)*. `https://www.elementsofai.com/` (Consultado: 2026-12-26).
