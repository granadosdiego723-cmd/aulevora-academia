# AULEVORA — Academia Digital — PRIMERA COLECCIÓN ACADÉMICA

---

# MÓDULO 5: Ingeniería de Instrucciones (Prompts) y Aplicaciones Prácticas

---

## A. Identificación

- **Curso:** AU-AI-101 — Introducción a la Inteligencia Artificial desde Cero
- **Número y nombre del módulo:** Módulo 5 — Ingeniería de Instrucciones (Prompts) y Aplicaciones Prácticas
- **Duración total:** 2 horas (120 minutos)
  - Lección 5.1: 30 minutos
  - Lección 5.2: 30 minutos
  - Lección 5.3: 25 minutos
  - Actividad práctica: 20 minutos
  - Evaluación del módulo y cierre: 15 minutos
- **Objetivo particular:** Formular e iterar instrucciones (*prompts*) claras y estructuradas utilizando estrategias verificadas por la documentación técnica oficial, aplicándolas a escenarios reales de estudio, organización y productividad cotidiana.
- **Resultados de aprendizaje del módulo:**
  1. Redactar *prompts* estructurados integrando componentes clave: rol, contexto, tarea, restricciones y formato de salida.
  2. Aplicar técnicas fundamentales de *prompting*: *zero-shot*, *few-shot*, descomposición en subtareas, uso de delimitadores y anclaje con texto de referencia.
  3. Diseñar aplicaciones prácticas concretas asistidas por IA para el estudio, la redacción y la organización cotidiana manteniendo la supervisión humana.

---

## B. Introducción

Has llegado al corazón de la fase **Aplicar** del método *Aprender → Aplicar → Crear*. Muchas personas prueban una herramienta de IA generativa con una sola frase vaga —como *"hazme un resumen"* o *"ayúdame a estudiar"*—, obtienen una respuesta genérica o imprecisa y concluyen que la tecnología no sirve para su necesidad. En la gran mayoría de los casos, el problema no es la herramienta, sino la **calidad de la instrucción**.

La **ingeniería de instrucciones (*prompt engineering*)** no consiste en memorizar "fórmulas secretas" ni trucos mágicos de redes sociales. De acuerdo con la documentación oficial de **Google AI for Developers (s.f.)**, **OpenAI (s.f.)** y **Anthropic (s.f.)**, diseñar buenos *prompts* es esencialmente un ejercicio de **comunicación clara, pensamiento estructurado e iteración**: explicar con precisión qué objetivo persigues, qué contexto importa, qué formato necesitas y sobre qué información confiable debe apoyarse el sistema.

**Relación con el recorrido del curso:** Aplica directamente lo que aprendiste sobre ventana de contexto y generación probabilística en el **Módulo 4**, y prepara las bases prácticas que luego someterás a análisis de riesgos, verificación y ética en el **Módulo 6** y en el **la evaluación final**.

---

## C. Lecciones desarrolladas

### Lección 5.1: Anatomía de un prompt efectivo: rol, contexto, tarea, restricciones y formato

#### 1. Título
Anatomía de un prompt efectivo: rol, contexto, tarea, restricciones y formato.

#### 2. Objetivo
Identificar y combinar los componentes fundamentales de una instrucción bien estructurada para transformar solicitudes ambiguas en instrucciones precisas, reproducibles y útiles.

#### 3. Explicación conceptual completa
Un **prompt** (instrucción o indicación) es el texto —o combinación de texto y archivos en herramientas multimodales— que proporcionas a un modelo de IA generativa para guiar su respuesta. Como viste en el Módulo 4, un LLM predice continuaciones probables a partir del contexto que recibe: **cuanto más ambigua es la entrada, mayor es el abanico de continuaciones genéricas posibles; cuanto más clara y estructurada es la entrada, más relevante y controlada resulta la salida** (Google AI for Developers, s.f.; OpenAI, s.f.).

Las guías oficiales de diseño de *prompts* (Google AI for Developers, s.f.; OpenAI, s.f.; Anthropic, s.f.) coinciden en que un buen prompt suele construirse combinando **cinco componentes modulares** (no siempre necesitas los cinco a la vez, pero conocerlos te permite diagnosticar por qué una respuesta salió floja):

1. **Rol o perspectiva (*Persona*):** Define desde qué enfoque o nivel explicativo debe responder el modelo (por ejemplo, *"Actúa como un tutor de biología para estudiantes de preparatoria"*). Esto orienta el vocabulario, la profundidad y el tono (OpenAI, s.f.; Anthropic, s.f.).
2. **Contexto:** Explica la situación, el público destinatario y el propósito real de la tarea (por ejemplo, *"Estoy preparando una exposición de 5 minutos para compañeros sin formación científica"*).
3. **Tarea específica:** Expresa con verbos de acción claros qué debe hacer el modelo (*resume, compara, corrige, genera 5 preguntas, organiza en pasos*). Evita verbos vagos como *"háblame de..."* (Google AI for Developers, s.f.).
4. **Restricciones y límites:** Señala qué debe evitar, qué extensión máxima respetar y cómo actuar si falta información (por ejemplo, *"Máximo 150 palabras; no inventes citas; si un dato no está en el texto adjunto, indícalo explícitamente"*).
5. **Formato de salida:** Especifica la estructura visual deseada: tabla comparativa, lista numerada, párrafos cortos, fichas de repaso o lista de verificación (Google AI for Developers, s.f.).

#### 4. Desarrollo de los conceptos principales
- **Principio de claridad directa:** Escribir instrucciones claras funciona mejor que usar frases rebuscadas. Si tú mismo no sabes explicar claramente qué resultado esperas, el modelo tampoco podrá adivinarlo (OpenAI, s.f.).
- **Separación entre instrucciones y contenido (delimitadores):** Cuando pegas un texto propio para que la IA lo resuma o revise, conviene separarlo claramente de tus instrucciones usando comillas triples (`"""`), encabezados claros o etiquetas simples tipo `<texto>...</texto>` (Anthropic, s.f.; OpenAI, s.f.). Esto evita que el modelo confunda una frase dentro de tus apuntes con una orden dirigida a él.
- **Iteración deliberada:** Rara vez el primer prompt es perfecto. La ingeniería de prompts es un ciclo práctico: **redactar → leer críticamente la salida → detectar qué faltó o sobró → refinar la instrucción** (Google AI for Developers, s.f.).

#### 5. Ejemplos concretos
- *(Ejemplo didáctico)* **Transformación de un prompt débil en un prompt estructurado:**
  - *Prompt débil:* `"Explícame la fotosíntesis."`
  - *Prompt estructurado:*
    > **Rol:** Actúa como docente de ciencias naturales para estudiantes de nivel inicial.
    > **Contexto:** Necesito repasar la fotosíntesis para un cuestionario básico y me confunden los nombres técnicos.
    > **Tarea:** Explica el proceso en 4 pasos secuenciales usando una analogía cotidiana.
    > **Restricciones:** Máximo 180 palabras; evita fórmulas químicas avanzadas; no inventes datos históricos.
    > **Formato:** Una lista numerada de 4 pasos seguida de 2 preguntas rápidas para comprobar si lo comprendí.
- *(Ejemplo didáctico)* **Uso de delimitadores para revisar redacción:**
  > *"Revisa la claridad y ortografía del borrador delimitado entre etiquetas `<borrador>`. Mantén mi tono cordial y enumera al final 3 cambios principales que hiciste.*
  > *`<borrador>`Estimado comité, escribo para confirmar que el día jueves podremos entregar la propuesta actualizada del proyecto vecinal de reciclaje.`</borrador>`"*

#### 6. Aplicaciones en situaciones reales
- **Preparación de exámenes y lecturas:** pedir guías estructuradas por conceptos clave, definiciones sencillas y autoevaluaciones enfocadas en tu temario real.
- **Comunicación laboral y académica:** redactar borradores de correos formales, cartas de presentación o resúmenes ejecutivos adaptados a la audiencia correcta.
- **Organización de información dispersa:** transformar notas desordenadas de una reunión o clase en una tabla de acuerdos, responsables y fechas.


#### Profundización aplicada: Comparación real de un prompt de una línea frente a un prompt de cinco componentes

Un docente pidió primero: "Hazme una actividad sobre energía solar". Recibió una lista escolar genérica e inutilizable para su grupo real. En su segundo intento aplicó la anatomía completa de cinco componentes: rol (docente de física de secundaria en México), contexto (grupo de 35 estudiantes sin laboratorio equipado y con 45 minutos de clase), tarea exacta (diseñar una demostración participativa y tres preguntas de análisis), restricciones (sin materiales costosos ni lenguaje universitario abstracto) y formato de salida (tabla con tiempos, materiales y guía docente).

La segunda salida requirió apenas cinco minutos de ajuste personal y funcionó impecablemente en el aula.

#### Matriz comparativa y criterios de decisión: Anatomía de cinco bloques de un prompt efectivo

Cada bloque elimina una fuente distinta de ambigüedad y reduce rondas innecesarias de corrección:

| Bloque del prompt | Ambigüedad que elimina | Ejemplo concreto |
| :--- | :--- | :--- |
| Rol | Tono y profundidad inadecuados | "Actúa como asesor de finanzas personales para jóvenes" |
| Contexto | Respuestas ajenas a tu país o realidad | "Público en México con ingresos quincenales en MXN" |
| Tarea | Salida vaga o incompleta | "Diseña 3 escenarios de ahorro de emergencia en 6 meses" |
| Restricciones | Extensión excesiva, jerga o inventos | "Máximo 300 palabras, sin tecnicismos ni productos bancarios ficticios" |
| Formato | Bloque denso difícil de usar | "Entrega en tabla comparativa + lista de 4 pasos" |

#### Análisis paso a paso en la práctica: Método rápido para depurar cualquier prompt que dio mal resultado

1. **Leer la salida defectuosa como espejo de tu instrucción:** pregúntate qué dejaste sin especificar.
2. **Agregar una restricción negativa clara:** indica qué debe evitar (relleno, saludos largos, suposiciones).
3. **Ajustar el formato de salida:** pedir tablas, viñetas o pasos numerados ordena inmediatamente el pensamiento del modelo.

#### Reflexión guiada y autochequeo

Escribes un prompt de cinco líneas muy bien estructurado, pero olvidas indicar el público destinatario y el país. ¿Qué tipo de errores aparecerán con alta probabilidad en la respuesta?

**Análisis guiado:** Aparecerán ejemplos en monedas extranjeras, referencias legales o culturales ajenas a tu entorno y un nivel de vocabulario demasiado elemental o excesivamente técnico respecto a quien realmente leerá el resultado.

#### 7. Errores frecuentes o confusiones
- **Confusión 1: "Un prompt más largo siempre es mejor."** Realidad: agregar relleno o instrucciones contradictorias confunde al modelo; lo que importa es la precisión, no el tamaño.
- **Confusión 2: "Si el primer resultado no me gusta, la IA no sirve para esta tarea."** Realidad: refinar el prompt indicando qué ajustar (*"acorta a la mitad"*, *"cambia la tabla por 3 ejemplos concretos"*) es parte normal del método iterativo.
- **Confusión 3: "Poner un rol como 'eres el mejor médico del mundo' garantiza que el modelo no cometa errores."** Realidad: el rol ajusta estilo y enfoque, pero no otorga licencia profesional ni elimina alucinaciones; en temas médicos, legales o financieros siempre debe intervenir un especialista humano.

#### 8. Resumen de ideas esenciales
- Los cinco componentes prácticos de un prompt sólido son: **rol, contexto, tarea, restricciones y formato** (Google AI for Developers, s.f.; OpenAI, s.f.).
- Usar delimitadores claros separa tus órdenes del texto que entregas para procesar (Anthropic, s.f.).
- Diseñar prompts es un proceso iterativo de prueba, revisión crítica y refinamiento.

#### 9. Referencias de respaldo
- Anthropic (s.f.). *Claude Platform Documentation & Prompt Engineering Interactive Tutorial*.
- Google AI for Developers (s.f.). *Prompt Design Strategies*.
- OpenAI (s.f.). *Prompt Engineering Guide*.

---

### Lección 5.2: Técnicas esenciales de prompting: zero-shot, few-shot, división en subtareas y texto de referencia

#### 1. Título
Técnicas esenciales de prompting: zero-shot, few-shot, división en subtareas y texto de referencia.

#### 2. Objetivo
Aplicar cuatro técnicas oficiales de ingeniería de instrucciones —*zero-shot*, *few-shot*, descomposición de tareas complejas y anclaje con texto de referencia— para mejorar la precisión y consistencia de las respuestas.

#### 3. Explicación conceptual completa
Una vez que dominas la anatomía básica de un prompt, puedes emplear cuatro técnicas concretas recomendadas de manera consistente por la documentación técnica de **Google AI for Developers (s.f.)**, **OpenAI (s.f.)** y **Anthropic (s.f.)**. Todas son accesibles para cualquier principiante y no requieren programación:

1. **Zero-shot prompting (sin ejemplos previos):** Pides al modelo que realice una tarea directamente mediante una instrucción clara, sin mostrarle ejemplos de cómo debe verse la respuesta. Funciona muy bien en tareas directas (resumir un párrafo, traducir una oración, corregir ortografía).
2. **Few-shot prompting (con pocos ejemplos):** Incluyes entre 1 y 3 ejemplos claros de entrada y salida esperada dentro de tu prompt antes de pedir el caso real. Mostrar un ejemplo suele ser mucho más efectivo que escribir tres párrafos describiendo un estilo o formato específico (Google AI for Developers, s.f.; Anthropic, s.f.).
3. **División de tareas complejas en subtareas (*task decomposition*):** En lugar de pedir en un solo mensaje gigante *"investiga, diseña, redacta y evalúa un proyecto completo"*, divides el trabajo en pasos encadenados: primero definir objetivos, luego construir el esquema, después redactar una sección y finalmente revisarla contra criterios (OpenAI, s.f.). Además, pedir al modelo que exponga su razonamiento paso a paso antes de concluir ayuda a detectar errores lógicos con mayor facilidad (Anthropic, s.f.; OpenAI, s.f.).
4. **Proporcionar texto de referencia (*grounding*):** En lugar de depender únicamente de la memoria entrenada del modelo, pegas tus apuntes, un artículo verificado o una guía oficial y ordenas explícitamente: *"Responde únicamente con base en el texto proporcionado; si la respuesta no aparece en el texto, indica 'No se menciona en la fuente'"* (OpenAI, s.f.). Esta es una de las estrategias más efectivas para reducir alucinaciones.

#### 4. Desarrollo de los conceptos principales
¿Cuándo conviene utilizar cada técnica?

| Técnica | Cuándo usarla | Beneficio principal |
| :--- | :--- | :--- |
| **Zero-shot** | Tareas sencillas, comunes y bien definidas | Rapidez y simplicidad |
| **Few-shot** | Cuando necesitas un tono, formato o criterio de clasificación muy específico | Consistencia estructural y de estilo |
| **División en subtareas + paso a paso** | Proyectos extensos, planes de estudio, análisis con varios criterios | Menos omisiones y mayor control humano en cada etapa |
| **Texto de referencia (*grounding*)** | Resúmenes de lecturas reales, estudio de reglamentos o análisis de documentos | Reducción drástica de datos inventados (alucinaciones) |

*Recomendación práctica:* Al aplicar división en subtareas, **revisa y corrige cada etapa antes de pasar a la siguiente**. Si un error entra en el paso 1 y no lo corriges, se arrastrará a los pasos 2 y 3.

#### 5. Ejemplos concretos
- *(Ejemplo didáctico)* **Few-shot para crear tarjetas de estudio con formato uniforme:**
  > *"Crea 3 tarjetas de estudio sobre el Módulo 2 siguiendo exactamente el formato de los ejemplos:*
  > *Ejemplo 1 — Término: Algoritmo | Explicación breve: Conjunto ordenado de pasos lógicos para resolver una tarea. | Ejemplo cotidiano: Una receta de cocina paso a paso.*
  > *Ejemplo 2 — Término: Token | Explicación breve: Fragmento de texto en el que un LLM divide el lenguaje para procesarlo. | Ejemplo cotidiano: Piezas de un rompecabezas de palabras.*
  > *Ahora genera 3 tarjetas nuevas para: Sobreajuste, Sesgo de datos y Generalización."*
- *(Ejemplo didáctico)* **Texto de referencia con regla anti-invención:**
  > *"Lee el siguiente reglamento interno del laboratorio delimitado por `"""`. Responde únicamente usando esa información. Si una pregunta no está cubierta por el texto, escribe exactamente 'Dato no incluido en el reglamento'. Pregunta: ¿Cuál es el horario de préstamo de equipos los domingos?"*

#### 6. Aplicaciones en situaciones reales
- **Preparación de materiales didácticos o resúmenes:** usar *few-shot* para que todas las fichas de un curso mantengan exactamente el mismo formato y nivel de claridad.
- **Análisis de normativas, convocatorias o guías extensas:** aplicar *grounding* pegando el texto oficial de una convocatoria pública para extraer requisitos, fechas límite y documentos necesarios sin inventar condiciones.
- **Planificación de proyectos personales:** descomponer la organización de un taller comunitario en subtareas sucesivas (definición de audiencia → cronograma → lista de materiales → mensaje de invitación).


#### Profundización aplicada: Encadenamiento de subtareas para analizar una convocatoria oficial de 25 páginas

Una emprendedora pegó una convocatoria extensa de financiamiento y pidió en un solo paso "dime todo lo que debo hacer y escribe mi solicitud completa". El modelo omitió dos requisitos eliminatorios escondidos en el anexo B y redactó un texto genérico.

Al aplicar técnicas avanzadas de prompting —división en subtareas (*prompt chaining*), texto de referencia acotado y ejemplos de formato (*few-shot*)—, dividió el trabajo en tres turnos limpios: primero pidió extraer únicamente requisitos, fechas y exclusiones citando la sección exacta del documento; segundo pidió detectar vacíos respecto a los datos reales de su negocio; y tercero redactó cada apartado con ejemplos previos de su tono sobrio. No se escapó ningún requisito.

#### Matriz comparativa y criterios de decisión: Selección de técnica de prompting según complejidad de la tarea

Cambiar de *zero-shot* a ejemplos o división en pasos transforma drásticamente la confiabilidad de la salida:

| Técnica | Cuándo resulta ideal | Ventaja principal |
| :--- | :--- | :--- |
| Zero-shot (instrucción directa) | Tareas sencillas y bien definidas | Rapidez con mínima preparación |
| Few-shot (con 2–3 ejemplos) | Cuando importa mucho el formato, tono o clasificación | Alinea estilo y estructura con altísima precisión |
| División en subtareas | Análisis complejos, documentos largos o planes | Reduce omisiones y permite validar cada paso intermedio |
| Anclaje a texto de referencia | Resúmenes, extracción de datos o estudio documental | Minimiza invenciones al restringir la base factual |

#### Análisis paso a paso en la práctica: Aplicación práctica de prompting iterativo en tres turnos

1. **Turno 1 (Comprensión y esquema):** pide al modelo que estructure primero el índice o los criterios antes de redactar nada extenso.
2. **Turno 2 (Ejecución con ejemplo):** entrega una muestra breve de cómo quieres que luzca la respuesta (*few-shot*).
3. **Turno 3 (Crítica y refinamiento):** solicita al propio modelo que señale debilidades o lagunas frente a tus restricciones antes de tu edición final.

#### Reflexión guiada y autochequeo

Necesitas clasificar 40 comentarios de clientes en tres categorías muy específicas de tu negocio y el prompt directo (*zero-shot*) confunde dos categorías similares. ¿Qué técnica específica resuelve ese problema de inmediato?

**Análisis guiado:** La técnica *few-shot*: proporcionar dos o tres ejemplos reales de comentarios ambiguos ya clasificados correctamente en cada categoría con una breve explicación de por qué pertenecen ahí calibra de inmediato el criterio del modelo.

#### 7. Errores frecuentes o confusiones
- **Confusión 1: "Dar ejemplos few-shot hace trampa o limita la inteligencia de la IA."** Realidad: proporcionar ejemplos claros es una buena práctica recomendada oficialmente para alinear formato y calidad (Google AI for Developers, s.f.; Anthropic, s.f.).
- **Confusión 2: "Pedirle todo en un solo prompt gigantesco ahorra más tiempo."** Realidad: las peticiones sobrecargadas suelen producir respuestas superficiales o incompletas que luego toman más tiempo corregir.
- **Confusión 3: "Si incluyo texto de referencia, ya no necesito revisar la respuesta."** Realidad: aunque el *grounding* reduce mucho las alucinaciones, el modelo aún puede resumir mal una condición o omitir una excepción importante; siempre conviene comprobar las cifras y requisitos clave contra el original.

#### 8. Resumen de ideas esenciales
- *Zero-shot* resuelve bien tareas directas; *few-shot* aporta 1 a 3 ejemplos para asegurar consistencia en formato y tono (Google AI for Developers, s.f.; Anthropic, s.f.).
- Dividir tareas complejas en subtareas encadenadas y pedir razonamiento paso a paso mejora la calidad y permite supervisión humana intermedia (OpenAI, s.f.).
- Anclar el prompt en texto de referencia verificado con instrucciones explícitas para no inventar información reduce significativamente las alucinaciones (OpenAI, s.f.).

#### 9. Referencias de respaldo
- Anthropic (s.f.). *Claude Platform Documentation & Prompt Engineering Interactive Tutorial*.
- Google AI for Developers (s.f.). *Prompt Design Strategies*.
- OpenAI (s.f.). *Prompt Engineering Guide*.

---

### Lección 5.3: Aplicaciones prácticas de la IA en el estudio, la productividad personal y el trabajo cotidiano

#### 1. Título
Aplicaciones prácticas de la IA en el estudio, la productividad personal y el trabajo cotidiano.

#### 2. Objetivo
Identificar flujos de trabajo prácticos, éticos y accesibles donde la IA generativa potencia el aprendizaje, la organización y la productividad cotidiana sin reemplazar el pensamiento crítico ni la autoría humana.

#### 3. Explicación conceptual completa
Conocer las técnicas de *prompting* cobra verdadero sentido cuando las integras en **flujos de trabajo cotidianos** que resuelven necesidades reales. La clave para aprovechar la IA con madurez —tanto en el estudio como en el trabajo— consiste en pasar de un enfoque de **"sustitución"** (*"haz el trabajo por mí"*) a un enfoque de **"aumento de capacidades o copiloto"** (*"ayúdame a comprender mejor, estructurar mis ideas, revisar fallas y ahorrar trabajo mecánico"*) (UNESCO, 2024; Microsoft Learn, s.f.).

Un flujo de trabajo responsable asistido por IA suele seguir cuatro pasos sencillos:
1. **Definir tu necesidad real** (¿qué problema quieres resolver y qué partes requieren juicio humano?).
2. **Preparar tu insumo limpio** (notas propias, esquema inicial o fuente pública verificada, eliminando cualquier dato personal sensible).
3. **Iterar con la IA mediante prompts estructurados** (generar borradores, preguntas de repaso, explicaciones alternativas o tablas organizativas).
4. **Verificar, editar y apropiarte del resultado final** (contrastar hechos, corregir estilo y asumir la autoría responsable).

#### 4. Desarrollo de los conceptos principales
Exploremos cuatro áreas prácticas de alto valor para principiantes, todas realizables con herramientas gratuitas:

- **1. Estudio activo y comprensión profunda:**
  - Pedir explicaciones en niveles progresivos (*"explícalo como a alguien de 12 años y luego a nivel universitario inicial"*).
  - Convertir tus propios apuntes en preguntas de opción múltiple o ejercicios de autoevaluación para practicar recuperación activa (recordar activamente fortalece la memoria mucho más que solo releer).
  - Solicitar que actúe como interlocutor socrático que te haga preguntas guía en lugar de darte la respuesta directa.
- **2. Escritura clara y revisión editorial:**
  - Superar el "bloqueo de la página en blanco" generando una lluvia de ideas o un índice tentativo que luego tú modificas.
  - Pedir crítica constructiva sobre un texto ya escrito por ti (*"señala qué párrafos son confusos, dónde hay repeticiones y qué argumentos necesitan mejor evidencia"*).
  - Adaptar un mismo contenido a distintos registros (por ejemplo, pasar notas técnicas propias a un aviso breve para familias o clientes).
- **3. Organización personal y gestión del tiempo:**
  - Convertir una lista caótica de pendientes en una agenda semanal realista agrupada por prioridad y bloques de tiempo.
  - Crear listas de verificación (*checklists*) para viajes, mudanzas, entregas escolares o preparación de entrevistas laborales.
- **4. Apoyo a productividad con hojas de cálculo y tareas cotidianas:**
  - Pedir que explique cómo construir una fórmula de hoja de cálculo (por ejemplo, `=SUMA(...)` o `=SI(...)`) paso a paso y luego probarla tú mismo en LibreOffice Calc o Google Sheets (combinando IA como tutor con la exactitud determinista de la hoja de cálculo).

#### 5. Ejemplos concretos
- *(Ejemplo didáctico)* **Flujo de estudio activo (sin hacer trampa):** Sofía tiene 3 páginas de apuntes propios sobre energías renovables. Pega sus apuntes (sin datos personales) y solicita: *"Con base únicamente en estos apuntes, hazme 5 preguntas de comprensión una por una. Espera mi respuesta antes de mostrar la siguiente y dame retroalimentación constructiva sobre qué acerté y qué me faltó"*. Sofía estudia activamente, detecta lagunas reales y conserva el protagonismo de su aprendizaje.
- *(Ejemplo didáctico)* **Preparación de entrevista laboral:** Carlos comparte la descripción pública de una vacante de soporte administrativo (sin su dirección ni teléfono) y pide: *"Simula una entrevista de 4 preguntas frecuentes para este puesto; después de cada respuesta mía, indícame cómo puedo expresarme con mayor claridad y concreción"*.

#### 6. Aplicaciones en situaciones reales
- **Docentes y formadores:** creación de ejemplos variados para explicar un mismo concepto, adaptación de lecturas a diferentes niveles de dificultad y diseño de rúbricas preliminares sujetas a revisión pedagógica (Microsoft Learn, s.f.).
- **Pequeños emprendimientos:** redacción de respuestas modelo a preguntas frecuentes, organización de inventarios mediante ayuda en fórmulas de hojas de cálculo y preparación de descripciones claras de productos.
- **Estudiantes autodidactas:** traducción comentada de documentación técnica, creación de planes de estudio semanales y revisión de coherencia argumentativa en ensayos propios.


#### Profundización aplicada: Uso cotidiano de IA como tutor socrático y asistente operativo sin atajos

Un estudiante de contabilidad usó la IA de dos formas opuestas en dos materias distintas. En la primera materia pegó sus tareas para que la herramienta las resolviera directamente; obtuvo buenas entregas momentáneas pero reprobó el examen presencial porque no había asimilado los conceptos. En la segunda materia cambió completamente de estrategia: configuró a la IA como tutor socrático ("hazme preguntas de diagnóstico sobre estados financieros, no me des la solución de inmediato y explícame mis errores cuando me equivoque").

En el trabajo también automatizó resúmenes de minutas propias y borradores de correos rutinarios, ahorrando cuatro horas semanales que invirtió en análisis estratégico y trato directo con clientes.

#### Matriz comparativa y criterios de decisión: Atajo que atrofia habilidades frente a uso que amplifica productividad y aprendizaje

La misma herramienta puede volver más frágil o más capaz a quien la usa según el grado de participación cognitiva:

| Ámbito cotidiano | Uso pasivo (sustituye esfuerzo) | Uso activo (potencia capacidad humana) |
| :--- | :--- | :--- |
| Estudio | Pedir respuestas terminadas para copiar | Simular exámenes, pedir analogías y explicar errores propios |
| Productividad personal | Delegar decisiones sin leer resultados | Ordenar agendas, sintetizar notas propias y vencer hoja en blanco |
| Trabajo cotidiano | Enviar correos o informes sin verificar | Preparar borradores rápidos, listas de control y revisar claridad |

#### Análisis paso a paso en la práctica: Cuatro reglas para integrar IA a tu rutina sin perder criterio propio

1. **Delegar fricción, nunca comprensión:** usa la IA para organizar, contrastar y acelerar tareas repetitivas, no para dejar de pensar en lo esencial de tu oficio.
2. **Aprender activamente pidiendo retroalimentación:** exige explicaciones paso a paso y ejemplos aplicados a tu contexto real.
3. **Medir ahorro real de tiempo:** si corregir una salida genérica te toma más que hacerlo tú desde cero, cambia de método o hazlo manualmente.
4. **Conservar siempre responsabilidad profesional:** tu firma avala cada documento, correo o análisis que entregas.

#### Reflexión guiada y autochequeo

Un profesional utiliza IA para resumir diez informes largos cada lunes y reenvía los resúmenes a su jefatura sin leer los originales ni comprobar las cifras. ¿Qué riesgo laboral serio está asumiendo?

**Análisis guiado:** Se expone a respaldar con su nombre cifras distorsionadas, matices omitidos o riesgos legales ocultos en los informes originales. Un resumen asistido sirve para orientar la lectura rápida, pero todo dato crítico que afecte decisiones debe verificarse directamente en el documento fuente.

#### 7. Errores frecuentes o confusiones
- **Confusión 1: "Copiar y pegar un ensayo completo generado por IA ahorra esfuerzo sin consecuencias."** Realidad: además de constituir falta de integridad académica cuando se presenta como trabajo propio, impide desarrollar las habilidades cognitivas que el estudiante necesitará en exámenes y entornos laborales reales (UNESCO, 2024).
- **Confusión 2: "La IA siempre sabe organizar mejor mi tiempo que yo."** Realidad: el asistente no conoce tus restricciones reales de energía, traslados o compromisos familiares salvo que se los indiques claramente y ajustes su borrador a tu vida real.
- **Confusión 3: "Para sacarle provecho laboral a la IA hay que automatizar todo de golpe."** Realidad: los mejores resultados iniciales surgen al mejorar tareas pequeñas, repetitivas y verificables donde mantienes el control total.

#### 8. Resumen de ideas esenciales
- El uso más valioso de la IA consiste en **potenciar tus capacidades humanas** (estudio activo, revisión crítica, organización y claridad comunicativa), no en sustituir tu pensamiento (UNESCO, 2024; Microsoft Learn, s.f.).
- Un buen flujo de trabajo asistido por IA siempre incluye insumos limpios, iteración estructurada y revisión humana final.
- Combinar la IA generativa con herramientas tradicionales deterministas (como hojas de cálculo) aprovecha lo mejor de ambos mundos.

#### 9. Referencias de respaldo
- Google AI (s.f.). *Learn AI Skills*.
- Microsoft Learn (s.f.). *Introduction to AI Literacy*.
- UNESCO (2024). *AI Competency Framework for Students*.

---

## D. Actividad práctica

### Nombre
**Laboratorio de Prompts: Del pedido vago al flujo de estudio estructurado**

### Propósito
Diseñar, probar e iterar un conjunto de tres *prompts* aplicados a un tema real que estés estudiando o trabajando actualmente, utilizando los cinco componentes estructurales y al menos dos técnicas oficiales (*few-shot*, subtareas o texto de referencia).

### Materiales necesarios (gratuitos y accesibles)
- Un párrafo o nota breve escrita por ti (entre 100 y 250 palabras, sin datos personales sensibles) sobre cualquier tema educativo o práctico que te interese.
- Un procesador de textos o cuaderno, y opcionalmente acceso a un asistente gratuito de IA generativa para probar tus prompts.

### Instrucciones paso a paso
1. **Escribe un prompt inicial sencillo (versión 1)** de una sola línea pidiendo ayuda con tu tema (por ejemplo: *"Ayúdame a estudiar sobre nutrición básica"*).
2. **Rediseña el prompt (versión 2 — Anatomía completa)** incorporando explícitamente las cinco piezas: **Rol**, **Contexto**, **Tarea**, **Restricciones** y **Formato de salida**.
3. **Crea un prompt complementario (versión 3 — Técnica avanzada para principiantes)** que aplique **texto de referencia (*grounding*)** usando tu nota propia delimitada con `<fuente>...</fuente>` **y** al menos **1 ejemplo few-shot** del formato exacto en que deseas recibir 3 preguntas de autoevaluación.
4. **Si tienes acceso a un asistente gratuito**, prueba la versión 2 y la versión 3; si trabajas offline, realiza una revisión por lista de cotejo verificando que tus prompts no tengan ambigüedades ni datos privados.
5. **Registra una mejora iterativa:** escribe en 3 líneas qué ajuste hiciste (o harías) después de revisar el resultado obtenido.

### Producto esperado
Un documento con tus tres versiones de *prompt* (v1, v2 y v3), el texto breve de referencia delimitado y un comentario de 3 líneas sobre la mejora iterativa observada.

### Criterios de revisión (5 puntos en total)
- Contrasta claramente un prompt vago (v1) con uno completo que incluye rol, contexto, tarea, restricciones y formato (v2) (2 puntos).
- Aplica correctamente delimitadores, texto de referencia y al menos un ejemplo *few-shot* en v3 (2 puntos).
- Incluye una regla anti-invención y una reflexión breve de iteración/mejora (1 punto).

### Solución orientativa (fragmento ilustrativo de versión 3)
*(Ejemplo didáctico)*
> **Prompt v3:** Actúa como tutor de ciencias para principiantes. Usa **únicamente** la información delimitada en `<fuente>` para crear 3 preguntas cortas de repaso con su respuesta. Si algo no está en la fuente, no lo agregues. Sigue exactamente este ejemplo:
> *Ejemplo — Pregunta: ¿Por qué es importante limpiar datos antes de entrenar un modelo? | Respuesta breve: Porque los datos erróneos o inconsistentes producen predicciones poco confiables.*
> `<fuente>`[Aquí el estudiante pega sus 150 palabras de apuntes propios sin datos personales]`</fuente>`

---

## E. Evaluación del módulo

Selecciona la única opción correcta (A, B, C o D) para cada pregunta.

### Pregunta 1
¿Cuál de los siguientes *prompts* aplica mejor los componentes recomendados (rol, contexto, tarea, restricciones y formato)?
- A) "Dime cosas sobre historia de México."
- B) "Actúa como profesor de historia para nivel bachillerato. Estoy repasando la Independencia de México. Resume 4 causas principales en máximo 140 palabras, sin inventar citas, en una tabla con dos columnas: Causa y Explicación breve."
- C) "Hazme todo el actividad de cierre ahora mismo con lo que se te ocurra."
- D) "Historia, causas, rápido, perfecto."

- **Respuesta correcta:** **B**
- **Explicación de por qué es correcta:** Incluye rol explícito, contexto de repaso, tarea concreta, restricciones de extensión y precisión, y un formato de salida definido (tabla de dos columnas).
- **Por qué son incorrectas las demás opciones:**
  - *A es incorrecta:* es demasiado vaga y abierta, sin contexto, extensión ni formato.
  - *C es incorrecta:* delega acríticamente un trabajo completo sin estructura ni supervisión.
  - *D es incorrecta:* son palabras sueltas sin instrucción clara sobre objetivo ni formato.

### Pregunta 2
¿Para qué sirve utilizar **delimitadores** (como comillas triples `"""` o etiquetas `<texto>...</texto>`) al redactar un prompt que incluye un documento o apunte propio?
- A) Para hacer que el modelo traduzca automáticamente el texto a inglés.
- B) Para separar claramente tus instrucciones del contenido que el modelo debe procesar, evitando confusiones entre órdenes y datos.
- C) Para ocultar el texto ante el proveedor de la plataforma.
- D) Para duplicar automáticamente el tamaño de la ventana de contexto.

- **Respuesta correcta:** **B**
- **Explicación de por qué es correcta:** Los delimitadores estructuran la entrada y dejan claro qué parte es la instrucción a seguir y qué parte es el material de insumo (Anthropic, s.f.; OpenAI, s.f.).
- **Por qué son incorrectas las demás opciones:**
  - *A es incorrecta:* los delimitadores no activan traducciones automáticas.
  - *C es incorrecta:* no cifran ni ocultan el contenido frente al proveedor.
  - *D es incorrecta:* no amplían la capacidad técnica de la ventana de contexto del modelo.

### Pregunta 3
¿En qué consiste la técnica de **few-shot prompting**?
- A) Enviar el mismo prompt veinte veces seguidas sin modificarlo.
- B) Incluir entre uno y pocos ejemplos claros de entrada y salida esperada dentro del prompt para guiar el formato y criterio de la respuesta.
- C) Escribir únicamente una palabra clave sin verbos ni puntuación.
- D) Desactivar el acceso a internet antes de escribir una pregunta.

- **Respuesta correcta:** **B**
- **Explicación de por qué es correcta:** *Few-shot* significa mostrar unos cuantos ejemplos demostrativos dentro de la instrucción para alinear estructura, estilo y comportamiento del modelo (Google AI for Developers, s.f.; Anthropic, s.f.).
- **Por qué son incorrectas las demás opciones:**
  - *A es incorrecta:* repetir un prompt idéntico no constituye *few-shot*.
  - *C es incorrecta:* una palabra aislada es una instrucción ambigua, no *few-shot*.
  - *D es incorrecta:* la técnica se refiere al diseño del texto de entrada, no a la conexión de red.

### Pregunta 4
Necesitas extraer los requisitos exactos de una beca estudiantil publicada en un documento oficial de 3 páginas, minimizando el riesgo de que la IA invente documentos que no existen. ¿Qué estrategia es más recomendable?
- A) Preguntar de memoria al modelo sin darle el documento oficial.
- B) Pegar el texto público de la convocatoria como **texto de referencia**, indicar explícitamente que responda solo con base en ese texto y verificar los requisitos clave en el original.
- C) Pedirle que actúe como "el experto más creativo del mundo" para que imagine requisitos adicionales.
- D) Usar solo una palabra ("beca") para no influir en el modelo.

- **Respuesta correcta:** **B**
- **Explicación de por qué es correcta:** Anclar el prompt en texto de referencia verificado (*grounding*) junto con verificación humana directa reduce drásticamente el riesgo de alucinaciones (OpenAI, s.f.).
- **Por qué son incorrectas las demás opciones:**
  - *A es incorrecta:* depender del conocimiento entrenado previo suele mezclar convocatorias de años pasados o inventar requisitos.
  - *C es incorrecta:* fomentar creatividad en requisitos administrativos incrementa la probabilidad de invenciones.
  - *D es incorrecta:* un prompt de una sola palabra no especifica la convocatoria ni la tarea.

### Pregunta 5
¿Cuál de los siguientes ejemplos refleja un uso **formativo y responsable** de la IA en el estudio?
- A) Pedir a la IA que redacte un ensayo personal completo y entregarlo tal cual con tu nombre sin haberlo leído.
- B) Usar la IA para generar un cuestionario de autoevaluación a partir de tus propios apuntes, responderlo tú mismo y solicitar retroalimentación sobre tus errores.
- C) Confiar en las fórmulas matemáticas que sugiera la IA sin probarlas ni verificar los resultados.
- D) Subir los exámenes y datos personales de tus compañeros sin permiso para compararlos.

- **Respuesta correcta:** **B**
- **Explicación de por qué es correcta:** Emplea la IA como apoyo para el aprendizaje activo y la práctica reflexiva, conservando el esfuerzo cognitivo y la autoría del estudiante (UNESCO, 2024).
- **Por qué son incorrectas las demás opciones:**
  - *A es incorrecta:* sustituye el aprendizaje propio y vulnera la integridad académica.
  - *C es incorrecta:* omite la verificación indispensable de resultados y cálculos.
  - *D es incorrecta:* vulnera la privacidad y el consentimiento de terceros.

### Pregunta 6
¿Cuál de los siguientes elementos mejora sustancialmente la utilidad de un prompt complejo?
- A) Escribir únicamente una palabra suelta sin contexto.
- B) Repetir la misma pregunta cinco veces seguidas en mayúsculas.
- C) Evitar indicar a qué público va dirigida la respuesta.
- D) Especificar rol, contexto, tarea concreta, restricciones y formato de salida deseado.

- **Respuesta correcta:** **D**
- **Justificación:** Dar contexto, restricciones y formato reduce la ambigüedad y guía la generación probabilística hacia un resultado realmente útil.

### Pregunta 7
¿En qué consiste la técnica few-shot prompting?
- A) En proporcionar al modelo dos o tres ejemplos concretos del patrón de entrada y salida esperado antes de pedirle el caso nuevo.
- B) En pedir respuestas de máximo tres palabras siempre.
- C) En eliminar todos los signos de puntuación de la instrucción.
- D) En cerrar la sesión tras hacer una sola pregunta.

- **Respuesta correcta:** **A**
- **Justificación:** Incluir ejemplos breves (few-shot) alinea el tono, la estructura y el criterio del modelo con mucha mayor precisión que una orden genérica.

### Pregunta 8
Cuando necesitas resolver una tarea extensa (como investigar, estructurar y redactar un informe técnico), ¿por qué conviene dividirla en subtareas encadenadas?
- A) Porque así se evita leer lo que produce la herramienta.
- B) Porque permite revisar, corregir y controlar cada etapa antes de pasar a la siguiente, reduciendo errores acumulados.
- C) Porque únicamente funciona si se cambia de cuenta en cada paso.
- D) Porque los modelos no pueden generar más de dos líneas por respuesta.

- **Respuesta correcta:** **B**
- **Justificación:** La descomposición en subtareas facilita la supervisión humana paso a paso y mejora notablemente la coherencia del resultado.

### Pregunta 9
¿Qué ventaja aporta adjuntar o pegar un texto de referencia confiable dentro del prompt (grounding)?
- A) Elimina el límite de la ventana de contexto para siempre.
- B) Convierte automáticamente cualquier opinión en fuente científica.
- C) Ancla la respuesta en información verificada proporcionada por el usuario, disminuyendo invenciones fuera de contexto.
- D) Garantiza que el modelo se vuelva consciente del tema.

- **Respuesta correcta:** **C**
- **Justificación:** Proveer el material fuente reduce las confabulaciones porque el modelo trabaja directamente sobre los datos suministrados.

### Pregunta 10
¿Cuál es un uso productivo y ético de la IA para estudiar una materia nueva?
- A) Usar la IA solo para decorar portadas sin estudiar los contenidos.
- B) Pedirle que haga el examen oficial por ti sin leer el tema.
- C) Solicitar explicaciones con analogías, autoevaluaciones de práctica y retroalimentación sobre tus propios resúmenes.
- D) Copiar literalmente su respuesta sin verificar conceptos ni fuentes.

- **Respuesta correcta:** **C**
- **Justificación:** Usada como tutor de práctica y contraste, la IA refuerza la comprensión activa sin sustituir el aprendizaje del estudiante.

---

## F. Cierre

### Síntesis
En el Módulo 5 aprendiste a comunicarte con los modelos de IA generativa de forma estructurada y deliberada. Dominaste la anatomía de un prompt sólido (**rol, contexto, tarea, restricciones y formato**), aplicaste técnicas oficiales clave (**zero-shot, few-shot, delimitadores, descomposición en subtareas y texto de referencia**), y exploraste cómo convertir la IA en un copiloto ético para el estudio activo, la redacción clara y la organización personal.

### Conceptos clave
- Ingeniería de instrucciones (*prompt engineering*)
- Componentes del prompt (rol, contexto, tarea, restricciones, formato)
- Delimitadores estructurales
- *Zero-shot* y *few-shot prompting*
- Descomposición en subtareas (*task decomposition*)
- Anclaje con texto de referencia (*grounding*)
- Iteración y enfoque de copiloto (aumento de capacidades humanas)

### Qué debe dominar el estudiante antes de avanzar
Antes de pasar al último módulo (Módulo 6), asegúrate de poder:
- Reescribir una instrucción vaga añadiendo contexto, tarea concreta, restricciones y formato.
- Explicar cuándo conviene usar *few-shot* y cuándo conviene aportar texto de referencia.
- Describir al menos dos usos productivos de la IA que fortalezcan tu aprendizaje sin reemplazar tu propio criterio.

### Actividad breve de reflexión (5 minutos)
Anota en 3 o 4 líneas: *De las técnicas aprendidas en este módulo (anatomía de 5 partes, delimitadores, few-shot, división en subtareas o texto de referencia), ¿cuál crees que tendrá mayor impacto inmediato en tus actividades de estudio o trabajo y en qué situación concreta la aplicarás esta semana?*

### Referencias utilizadas
- Anthropic (s.f.). *Claude Platform Documentation & Prompt Engineering Interactive Tutorial*. `https://docs.anthropic.com/` y `https://github.com/anthropics/courses/tree/master/prompt_engineering_interactive_tutorial` (Consultado: 2026-12-26).
- Google AI (s.f.). *Learn AI Skills*. `https://ai.google/learn-ai-skills/` (Consultado: 2026-12-26).
- Google AI for Developers (s.f.). *Prompt Design Strategies*. `https://ai.google.dev/docs/prompt_best_practices` (Consultado: 2026-12-26).
- Microsoft Learn (s.f.). *Introduction to AI Literacy*. `https://learn.microsoft.com/en-us/training/paths/introduction-ai-literacy/` (Consultado: 2026-12-26).
- OpenAI (s.f.). *Prompt Engineering Guide*. `https://platform.openai.com/docs/guides/prompt-engineering` (Consultado: 2026-12-26).
- UNESCO (2024). *AI Competency Framework for Students*. `https://www.unesco.org/en/articles/ai-competency-framework-students` (Consultado: 2026-12-26).
