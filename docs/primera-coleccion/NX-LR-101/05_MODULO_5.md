# MÓDULO 5: Inteligencia Artificial Aplicada a la Literatura y la Redacción

**Curso:** Literatura y Redacción Creativa con Inteligencia Artificial (`AU-LR-101`) | **Nivel:** AULEVORA Oficial | **Escuela:** AULEVORA Education & Human Development

---

## A. Ficha general y propósito formativo

- **Número y nombre del módulo:** Módulo 5 — Inteligencia Artificial Aplicada a la Literatura y la Redacción.
- **Propósito formativo:** Dominar el uso crítico, metódico y ético de modelos de lenguaje y herramientas digitales de escritura como apoyo para generar ideas, mejorar sintaxis y estilo, dialogar en el análisis literario y organizar investigación documental, preservando siempre el criterio, la lectura directa y la autoría humana.
- **Duración estimada:** 2 horas de estudio autogestivo (8 unidades desarrolladas).

---

## B. Objetivos de aprendizaje del módulo

Al concluir este módulo, el estudiante podrá:

1. Explicar cómo operan los modelos de lenguaje y el procesamiento de lenguaje natural, identificando sus límites, sesgos y alucinaciones frecuentes.
2. Diseñar prompts estructurados e iterativos para lluvia de ideas, corrección estilística, análisis textual y exploración de enfoques.
3. Utilizar la IA como interlocutor de edición y análisis literario sin sustituir la lectura directa de las obras ni delegar la voz propia.
4. Aplicar protocolos estrictos de contraste documental y verificación de citas frente a referencias fabricadas por modelos generativos.
5. Evaluar cuestiones éticas de autoría, plagio, propiedad intelectual y seleccionar ecosistemas diversos de herramientas digitales de escritura.

---

## C. Desarrollo académico de las unidades temáticas

### Lección 5.1: Fundamentos de IA aplicada al lenguaje

#### 1. Propósito de la unidad
Comprender qué son el procesamiento del lenguaje natural y los modelos extensos de lenguaje (LLM), sus capacidades reales en escritura y por qué producen errores y alucinaciones.

#### 2. Desarrollo conceptual y fundamentos
El **procesamiento del lenguaje natural (PLN)** es la rama de la inteligencia artificial dedicada a analizar, interpretar y generar texto humano. Los **modelos extensos de lenguaje (*Large Language Models* o LLM)** de IA generativa aprenden patrones estadísticos complejos sobre enormes colecciones de textos y generan respuestas prediciendo secuencias de fragmentos de texto (*tokens*) altamente plausibles dado un contexto (*prompt*).

Comprender este funcionamiento probabilístico explica tanto sus fortalezas como sus límites:
- **Fortalezas reales:** reformular párrafos con distintos registros, detectar repeticiones o problemas de concordancia, proponer esquemas iniciales, generar preguntas de comprensión, comparar estructuras y ofrecer perspectivas alternativas durante la revisión.
- **Limitaciones estructurales:** un modelo de lenguaje **no «comprende» el mundo ni experimenta emociones** como un lector humano; tampoco «recuerda» libros enteros con exactitud garantizada.
- **Alucinaciones (confabulaciones):** cuando falta información exacta, el modelo tiende a producir texto lingüísticamente convincente pero fácticamente falso —citas inventadas, páginas inexistentes, atribución errónea de versos o fechas históricas equivocadas— con un tono de absoluta seguridad.
- **Homogeneización del estilo:** si el usuario pide textos completos con instrucciones genéricas, la IA tiende a producir prosa plana, predecible y repleta de clichés (*«en un mundo cada vez más...», «sin lugar a dudas...»*).

#### 3. Conceptos clave y terminología esencial
- **Modelo extenso de lenguaje (LLM):** sistema de IA generativa entrenado para modelar distribuciones estadísticas del lenguaje y producir texto coherente.
- **Alucinación documental:** generación de datos, citas, títulos o referencias inexistentes redactados con apariencia académica convincente.
- **Evaluación humana en el ciclo (*human-in-the-loop*):** principio por el cual toda salida de IA requiere juicio, verificación y decisión final del autor humano.

#### 4. Ejemplos ilustrativos y fragmentos comentados
- Si solicitas a un LLM *«Dame una cita literal con número de página de Rosario Castellanos sobre la ciudad»*, el modelo puede fabricar una frase plausible que la autora jamás escribió. En cambio, si tú le entregas un fragmento real verificado y le pides *«Identifica qué figuras retóricas aparecen en estas 6 líneas y explícame por qué»*, trabajas sobre evidencia concreta comprobable por ti mismo.

#### 5. Aplicación práctica y ejercicios de análisis
Pide a un asistente de escritura de acceso gratuito que resuma un cuento breve que **tú acabas de leer completo** y verifica línea por línea qué aciertos presenta, qué matices importantes omitió y si introdujo algún dato inexistente.

#### 6. Errores frecuentes y cómo evitarlos
- **Error frecuente:** Tratar a un modelo de lenguaje como una enciclopedia infalible o una base de datos verificada. **Corrección:** Usa los LLM como colaboradores de razonamiento y edición lingüística, y verifica siempre datos, fechas y citas en fuentes primarias.
- **Error frecuente:** Copiar párrafos generados directamente sin reescribirlos ni contrastarlos con tu propia voz. **Corrección:** Trata cualquier salida de IA como material de trabajo provisional sujeto a crítica, recorte y reescritura personal.

#### 7. Síntesis y puente hacia la siguiente unidad
La diferencia entre obtener respuestas genéricas inútiles y recibir apoyo editorial realmente valioso reside en cómo formulamos nuestras instrucciones: la ingeniería de prompts para escritura.

---

### Lección 5.2: Ingeniería de prompts para escritura

#### 1. Propósito de la unidad
Diseñar prompts claros, estructurados e iterativos adaptados a tareas de generación de ideas, análisis textual y corrección de borradores.

#### 2. Desarrollo conceptual y fundamentos
Un **prompt** es la instrucción contextual que orienta el comportamiento de un modelo de lenguaje. En literatura y redacción, un prompt profesional no consiste en pedir *«escríbeme un ensayo»*, sino en construir un encargo preciso con seis componentes:
1. **Rol o lente analítica:** *«Actúa como corrector de estilo especializado en ensayo universitario en español...»*
2. **Objetivo concreto:** qué operación exacta necesitas (diagnosticar cohesión, proponer tres ángulos argumentativos, detectar repeticiones).
3. **Contexto y audiencia:** género textual, extensión aproximada y perfil del lector real.
4. **Tono y estilo:** sobrio, analítico, cercano, literario sin grandilocuencia, español estándar neutro o mexicano.
5. **Restricciones explícitas:** *«No reescribas el texto completo; señala únicamente los 5 problemas más graves explicando la regla y conserva mi voz original.»*
6. **Formato de salida e iteración:** pedir tabla de diagnóstico, lista numerada o dos alternativas contrastadas, y refinar en rondas sucesivas (*iteración*) según el primer resultado.

#### 3. Conceptos clave y terminología esencial
- **Restricción negativa:** indicación explícita de lo que el modelo debe evitar (clichés, invención de citas, reescritura total).
- **Prompt de diagnóstico:** instrucción que pide evaluar y explicar fallos en un borrador propio en lugar de reemplazar la redacción del autor.
- **Iteración guiada:** diálogo por pasos donde el escritor corrige el rumbo del modelo hasta obtener retroalimentación precisa.

#### 4. Ejemplos ilustrativos y fragmentos comentados
- **Prompt de corrección sin perder voz propia:**
  > *«Soy el autor de esta crónica cultural de 350 palabras para lectores universitarios en México. No la reescribas entera. Haz una tabla con tres columnas: (1) frase con posible problema de claridad, repetición o concordancia, (2) explicación breve del motivo, (3) sugerencia opcional de mejora respetando mi tono sobrio. Al final, dime qué párrafo pierde ritmo.»*
- **Prompt de análisis textual:**
  > *«A partir del poema que pego abajo, enumera tres tensiones semánticas y dos recursos fónicos visibles únicamente en el texto citado, señalando el verso exacto que respalda cada observación.»*

#### 5. Aplicación práctica y ejercicios de análisis
Redacta tres prompts estructurados (uno para explorar ángulos de un ensayo, uno para diagnosticar un borrador tuyo y uno para plantear preguntas críticas sobre un cuento leído) incorporando objetivo, audiencia, restricciones y formato de salida.

#### 6. Errores frecuentes y cómo evitarlos
- **Error frecuente:** Escribir prompts vagos de una línea (*«mejora este texto»*) que hacen que el modelo borre tu personalidad y lo convierta en prosa genérica. **Corrección:** Especifica qué aspectos revisar y prohíbe explícitamente alterar hechos, argumentos o estilo propio sin explicación.
- **Error frecuente:** Pegar documentos confidenciales o datos personales privados de terceros en herramientas públicas sin revisar su política de privacidad. **Corrección:** Anonimiza nombres, correos y datos sensibles antes de consultar cualquier plataforma.

#### 7. Síntesis y puente hacia la siguiente unidad
Con el dominio de prompts precisos, exploraremos ahora cómo emplear la IA en la fase temprana de ideación, estructuración de esquemas y exploración de enfoques.

---

### Lección 5.3: IA para desarrollar ideas y textos

#### 1. Propósito de la unidad
Emplear asistentes de lenguaje para desbloquear la ideación, estructurar esquemas argumentativos, explorar variaciones de estilo y comparar enfoques sin ceder la autoría creativa.

#### 2. Desarrollo conceptual y fundamentos
En preescritura y borrador, la IA apoya como caja de resonancia editorial:
- **Lluvia de ideas:** pedir preguntas provocadoras o ángulos nuevos para seleccionar y transformar el que resuene contigo.
- **Esquemas conceptuales:** organizar notas dispersas en dos arquitecturas alternativas (cronológica, temática o comparativa) para elegir la mejor.
- **Objeciones críticas:** pedir al modelo tres contraargumentos sólidos de un lector exigente antes de redactar tu versión final.
- **Variaciones de estilo:** contrastar una idea propia en registro académico, crónica o boletín para afinar tu propia síntesis.

La regla de oro es mantener la **dirección creativa en tus manos**: tú aportas la premisa, la experiencia, la selección y la redacción final; la herramienta multiplica opciones para que puedas elegir con mayor lucidez.

#### 3. Conceptos clave y terminología esencial
- **Interlocutor socrático:** uso del modelo para formular preguntas críticas que obligan al escritor a profundizar sus propias ideas.
- **Comparación de registros:** ejercicio de contrastar reformulaciones de una idea para comprender cómo afectan el ritmo y la precisión.
- **Desbloqueo creativo:** superación del miedo a la página en blanco mediante esquemas provisionales y pruebas rápidas descartables.

#### 4. Ejemplos ilustrativos y fragmentos comentados
- En lugar de pedir *«escribe un artículo de opinión sobre las bibliotecas públicas»*, un escritor profesional entrega su propia observación (*«Las bibliotecas municipales están vacías por las mañanas pero llenas de jóvenes que buscan Wi-Fi por la tarde»*) y solicita: *«Propón 4 posibles ángulos ensayísticos y 3 contraargumentos que debería considerar antes de redactar mi columna.»*

#### 5. Aplicación práctica y ejercicios de análisis
Escribe un borrador breve de 5 ideas sueltas sobre un tema cultural que te apasione, pide a una herramienta de IA que sugiera dos formas distintas de ordenarlas en un esquema de 4 párrafos y evalúa críticamente cuál refleja mejor tu intención.

#### 6. Errores frecuentes y cómo evitarlos
- **Error frecuente:** Aceptar la primera lluvia de ideas que entrega la IA, que suele reproducir los lugares comunes más estadísticamente previsibles. **Corrección:** Descarta las tres primeras ideas obvias y cruza propuestas con experiencias, lecturas y contextos reales tuyos.
- **Error frecuente:** Delegar la redacción completa del texto y limitarse a cambiar el título. **Corrección:** Quien delega la redacción pierde el pensamiento que solo ocurre al construir cada oración y arriesga entregar un texto impersonal e impreciso.

#### 7. Síntesis y puente hacia la siguiente unidad
Una vez que el texto propio existe en borrador, la inteligencia artificial brilla aún más como asistente de diagnóstico lingüístico en corrección y edición.

---

### Lección 5.4: IA para corrección y edición

#### 1. Propósito de la unidad
Utilizar herramientas de IA para detectar fallos de ortografía, gramática, sintaxis, cohesión, repeticiones y tono, evaluando críticamente cada sugerencia antes de aceptarla.

#### 2. Desarrollo conceptual y fundamentos
En edición de textos, la IA actúa como un **segundo par de ojos incansable** capaz de rastrear problemas mecánicos y estilísticos en segundos:
- **Corrección ortográfica y gramatical:** tildes omitidas, concordancias rotas, dequeísmos, puntuación inconsistente y concordancia verbal en sujetos complejos.
- **Mejoras de sintaxis y cohesión:** señalar oraciones excesivamente largas (más de 35–40 palabras sin respiro), ambigüedades de pronombres (*su* que puede referirse a dos personas distintas) y saltos bruscos entre párrafos.
- **Precisión léxica y detección de repeticiones:** identificar ecos sonoros, muletillas inconscientes y palabras repetidas a corta distancia, sugiriendo alternativas acordes al registro.
- **Adaptación de tono:** comprobar si una carta profesional suena demasiado brusca o si un artículo divulgativo conserva tecnicismos sin explicar.

Sin embargo, el editor humano debe ejercer **criterio selectivo**: los modelos a veces «hipercorrigen» giros regionales legítimos del español mexicano o latinoamericano, eliminan pausas poéticas intencionales o sustituyen metáforas originales por frases neutras y grises. Acepta las correcciones que aportan claridad y rechaza sin dudar las que aplanan tu voz.

#### 3. Conceptos clave y terminología esencial
- **Hipercorrección algorítmica:** tendencia de correctores o LLM a modificar usos expresivos válidos o variedades dialectales legítimas del español por fórmulas excesivamente uniformes.
- **Diagnóstico explicado:** solicitud de corrección donde cada cambio propuesto incluye la razón gramatical o estilística que lo motiva.
- **Control de cambios editorial:** revisión paso a paso que permite comparar original y propuesta antes de consolidar el texto.

#### 4. Ejemplos ilustrativos y fragmentos comentados
- **Texto poético original:** *«La noche se detuvo en el patio, mansa y sin prisa.»*
- **Hipercorrección inadecuada de IA:** *«Durante la noche, el ambiente en el patio se mantuvo tranquilo y sin apuro.»* (Correcta gramaticalmente, pero destruye el ritmo y la personificación poética).
- **Decisión editorial correcta:** Rechazar la reescritura y mantener la versión original.

#### 5. Aplicación práctica y ejercicios de análisis
Somete un texto propio de 200 palabras a un prompt de diagnóstico por tabla (ortografía, cohesión y repeticiones). Clasifica las sugerencias recibidas en dos columnas: «cambios que acepto y por qué» y «cambios que rechazo para proteger mi estilo».

#### 6. Errores frecuentes y cómo evitarlos
- **Error frecuente:** Pulsar «aceptar todo» en cualquier corrector o reescritura sin leer frase por frase. **Corrección:** Revisa cada modificación comprobando que no altere datos, matices ni tu intención comunicativa.
- **Error frecuente:** Pedir corrección sin aclarar la variedad de español ni el género del texto. **Corrección:** Indica siempre si se trata de poesía, ensayo académico, correo formal o crónica en español de México/Latinoamérica.

#### 7. Síntesis y puente hacia la siguiente unidad
Además de acompañar la escritura y la edición, los modelos de lenguaje pueden enriquecer la comprensión lectora cuando se emplean correctamente en el análisis literario.

---

### Lección 5.5: IA para análisis literario y comprensión

#### 1. Propósito de la unidad
Aplicar la IA como herramienta complementaria para dialogar sobre obras ya leídas, explorar recursos literarios, comparar pasajes y formular preguntas de lectura sin sustituir jamás la lectura directa.

#### 2. Desarrollo conceptual y fundamentos
En el estudio de la literatura, la tentación más perjudicial consiste en pedir resúmenes automáticos para «ahorrarse» leer el poema, el cuento o el ensayo. Ese atajo empobrece la sensibilidad, priva al estudiante de la experiencia estética y lo expone a interpretaciones erróneas o inventadas por el modelo.

Cuando la IA se utiliza **después o junto a la lectura directa**, se convierte en un potente **tutor de diálogo crítico**:
- **Clarificación conceptual y contextual:** explicar referencias mitológicas, históricas o léxico arcaico que aparecen en textos del Siglo de Oro, del siglo XIX o de otras tradiciones culturales (siempre contrastando datos clave en fuentes confiables).
- **Contraste de interpretaciones:** exponer primero *tu propia hipótesis interpretativa* sobre un poema o relato pegando el fragmento real, y pedir al modelo que señale posibles lecturas complementarias o pasajes que pongan a prueba tu interpretación.
- **Identificación asistida de recursos:** comprobar si pasaste por alto patrones de aliteración, paralelismos, cambios de focalización o símbolos recurrentes en el pasaje concreto que estás estudiando.
- **Generación de preguntas de seminario:** solicitar preguntas abiertas de nivel inferencial y crítico para profundizar en una segunda lectura o dinamizar un club de lectura.

#### 3. Conceptos clave y terminología esencial
- **Lectura directa irremplazable:** principio pedagógico según el cual el contacto personal con la obra literaria es condición previa e insustituible para cualquier análisis asistido.
- **Diálogo hermenéutico asistido:** contraste entre la lectura propia del estudiante y preguntas o perspectivas alternativas generadas sobre un fragmento real.
- **Verificación textual directa:** comprobación inmediata en la obra original de cada afirmación o cita sugerida por la IA.

#### 4. Ejemplos ilustrativos y fragmentos comentados
- **Uso empobrecedor:** *«Hazme el análisis literario completo de Pedro Páramo para entregarlo mañana.»*
- **Uso académico enriquecedor:** *«Acabo de leer el fragmento inicial de Pedro Páramo. Mi hipótesis es que el diálogo con Abundio prepara la transición gradual de un mundo realista hacia un pueblo fantasmal. Con base en las citas reales que copio aquí, ¿qué indicios lingüísticos refuerzan o matizan esta lectura y qué dos preguntas críticas me sugieres investigar en fuentes universitarias?»*

#### 5. Aplicación práctica y ejercicios de análisis
Lee primero un poema clásico de dominio público (por ejemplo, un soneto de Sor Juana o de Quevedo), escribe tu interpretación inicial en 5 líneas y luego dialoga con una herramienta de IA entregándole el texto íntegro del poema para contrastar recursos retóricos y comprobar si acertó o cometió errores de métrica.

#### 6. Errores frecuentes y cómo evitarlos
- **Error frecuente:** Confiar en el conteo de sílabas métricas o esquemas de rima hechos automáticamente por un LLM. **Corrección:** Los modelos de lenguaje operan con *tokens* y suelen fallar al contar sílabas métricas y sinalefas en español; realiza siempre el cómputo métrico manualmente.
- **Error frecuente:** Reproducir interpretaciones estándar sin haber leído la obra. **Corrección:** Un lector crítico siempre parte de su propia lectura atenta y usa la IA solo para ampliar preguntas y contrastar hallazgos.

#### 7. Síntesis y puente hacia la siguiente unidad
El mismo espíritu de contraste riguroso resulta todavía más urgente cuando la IA se emplea en investigación y documentación bibliográfica.

---

### Lección 5.6: Investigación y documentación asistida

#### 1. Propósito de la unidad
Aplicar flujos verificables de investigación documental asistida por IA para organizar información, contrastar fuentes reales, preparar referencias y detectar citas fabricadas.

#### 2. Desarrollo conceptual y fundamentos
Las herramientas de IA pueden acelerar la organización de una investigación literaria o académica si se respeta una separación estricta entre **herramientas de búsqueda documental real** y **modelos puramente generativos**:
- **Qué sí hacer con IA en investigación:** generar listas de palabras clave y sinónimos para buscar en bibliotecas académicas (Google Scholar, Dialnet, Redalyc, SciELO, Biblioteca Virtual Miguel de Cervantes, ELEM), estructurar matrices de lectura para comparar cinco artículos que tú descargaste, organizar notas por subtema y revisar la sintaxis de tus referencias APA.
- **Qué nunca asumir sin comprobación:** nunca confíes en una bibliografía generada «de memoria» por un chatbot. Los modelos frecuentemente combinan un autor real con un título ficticio, una revista real y un DOI inexistente (*citas fantasma*).

**Protocolo de verificación bibliográfica en 4 pasos:**
1. **Existencia real:** busca el título exacto y el autor en un catálogo oficial (biblioteca universitaria, DOI, ISBN, editorial, Google Scholar o SciELO).
2. **Coincidencia de contenido:** abre el documento real y confirma que el autor realmente sostiene la idea que vas a citar.
3. **Literalidad de citas:** si usas comillas, verifica palabra por palabra y página exacta en la fuente original.
4. **Contraste de fuentes:** corrobora hechos históricos, fechas y cifras en al menos dos fuentes fiables independientes.

#### 3. Conceptos clave y terminología esencial
- **Cita fantasma:** referencia bibliográfica inventada por un sistema generativo que mezcla datos reales e inexistentes con formato APA impecable.
- **Repositorios verificados:** bases documentales académicas y culturales con respaldo institucional (SciELO, Redalyc, Dialnet, Cervantes Virtual, ELEM, UNAM).
- **Matriz de síntesis documental:** tabla que ordena autor, año, tesis, evidencia y relación con tu investigación para evitar confusión entre fuentes.

#### 4. Ejemplos ilustrativos y fragmentos comentados
- Si una herramienta te devuelve una referencia como *«Mendoza, R. (2019). Poética digital en México. Revista de Estudios Literarios, 14(2), 45–62»*, antes de incluirla en tu trabajo debes buscar la revista y el artículo exactos; si no existe registro comprobable en catálogos reales, elimínala de inmediato.

#### 5. Aplicación práctica y ejercicios de análisis
Elige un tema literario (ej. *el ensayo mexicano del siglo XX*), genera con ayuda de IA 6 términos de búsqueda académica, consulta dos artículos reales en Redalyc o SciELO y redacta sus dos referencias completas verificadas en formato APA 7.ª edición.

#### 6. Errores frecuentes y cómo evitarlos
- **Error frecuente:** Incluir cinco referencias generadas por IA sin abrir ni comprobar una sola. **Corrección:** Citar una fuente inexistente o no leída destruye de inmediato la credibilidad académica y profesional de cualquier autor.
- **Error frecuente:** Confundir una búsqueda web resumida con investigación documental primaria. **Corrección:** Sigue siempre los enlaces hasta las fuentes primarias o académicas revisadas.

#### 7. Síntesis y puente hacia la siguiente unidad
La honestidad documental nos conduce directamente al eje moral y legal de nuestra época: la ética, la autoría humana y los derechos de autor en la escritura asistida por IA.

---

### Lección 5.7: Ética, autoría y derechos de autor

#### 1. Propósito de la unidad
Analizar los principios éticos y marcos legales vigentes sobre autoría humana, originalidad, plagio, sesgos algorítmicos y transparencia en el uso académico y editorial de la IA.

#### 2. Desarrollo conceptual y fundamentos
La integración de la IA en la literatura y la redacción exige una postura ética clara y actualizada:
- **Autoría humana y derechos de autor:** en gran parte de las jurisdicciones internacionales —incluyendo la tradición de derechos de autor en México (Ley Federal del Derecho de Autor, LFDA) y criterios ampliamente adoptados por oficinas de registro como la U.S. Copyright Office—, la protección de derechos de autor exige **autoría creativa humana**. El texto generado de forma puramente automática por una máquina sin intervención creativa determinante no suele ser registrable como obra humana original, mientras que la selección, organización y reelaboración creativa humana sí pueden sustentar autoría conforme al marco legal aplicable.
- **Plagio y originalidad:** presentar un texto generado por IA como escritura completamente autónoma en un entorno académico o concurso literario donde no está permitido constituye falta grave de integridad intelectual. Además, los modelos pueden reproducir fragmentos cercanos a obras existentes protegidas, por lo que revisar originalidad y atribuir fuentes sigue siendo responsabilidad exclusiva del autor humano.
- **Transparencia editorial y académica:** declarar con honestidad el grado de uso instrumental de herramientas digitales (por ejemplo, revisión ortotipográfica o lluvia de ideas) fortalece la confianza con lectores, profesores y editores.
- **Sesgos de los modelos:** los sistemas entrenados mayoritariamente con textos en inglés o provenientes de ciertos contextos culturales pueden introducir sesgos de género, estereotipos culturales o anglicismos sintácticos en español; el escritor crítico los detecta y corrige activamente.

#### 3. Conceptos clave y terminología esencial
- **Integridad académica:** compromiso de presentar pensamiento genuino, acreditar toda fuente consultada y respetar las normas institucionales sobre uso de tecnología.
- **Sesgo algorítmico:** reproducción sistemática de prejuicios culturales, lingüísticos o de representación heredados de los datos de entrenamiento.
- **Declaración de transparencia:** nota honesta que especifica, cuando procede, en qué tareas instrumentales (p. ej., corrección de estilo o búsqueda inicial) se utilizó apoyo tecnológico.

#### 4. Ejemplos ilustrativos y fragmentos comentados
- **Nota transparente en un trabajo académico o revista (cuando se autoriza uso instrumental):** *«El autor concibió, investigó y redactó íntegramente este texto; se empleó un asistente de lenguaje únicamente en la fase final para revisar concordancias y detectar repeticiones léxicas, bajo verificación humana completa.»*

#### 5. Aplicación práctica y ejercicios de análisis
Redacta tu propio **Código Personal de Uso Ético de la IA para Escritura** en 5 reglas concretas que aplicarás en trabajos académicos, textos literarios y proyectos profesionales.

#### 6. Errores frecuentes y cómo evitarlos
- **Error frecuente:** Ocultar el uso de herramientas de IA cuando una institución o editorial solicita declararlo, o usarlas en evaluaciones que exigen redacción sin asistencia. **Corrección:** Consulta siempre las políticas vigentes de tu universidad, revista o cliente y actúa con transparencia total.
- **Error frecuente:** Asumir que un texto generado por IA «está libre de problemas legales» automáticamente. **Corrección:** Verifica siempre que no reproduzca fragmentos protegidos de terceros ni atribuya citas falsas a personas reales.

#### 7. Síntesis y puente hacia la siguiente unidad
Para cerrar este módulo con una mirada abierta e independiente, la siguiente unidad compara las principales categorías de herramientas digitales de escritura disponibles hoy sin atarse a una sola plataforma.

---

### Lección 5.8: Herramientas digitales de escritura

#### 1. Propósito de la unidad
Conocer y comparar categorías clave de herramientas digitales de escritura, corrección, traducción, investigación, lectura y publicación valorando versiones gratuitas, ventajas y límites sin depender de un solo proveedor.

#### 2. Desarrollo conceptual y fundamentos
Las plataformas tecnológicas evolucionan con rapidez; un escritor competente diseña un **ecosistema modular y transferible** eligiendo cada categoría por su función real:

| Categoría | Qué resuelve en el flujo escritor | Ejemplos conocidos y acceso orientativo | Ventajas y limitaciones clave |
| :--- | :--- | :--- | :--- |
| **Asistentes de escritura (LLM)** | Ideación, esquemas, diálogo analítico, diagnóstico de estilo. | ChatGPT, Claude, Google Gemini (versiones web gratuitas con límites y planes de pago). | Muy versátiles en diálogo iterativo; requieren verificación documental y prevención de prosa genérica. |
| **Correctores gramaticales y ortotipográficos** | Detección rápida de erratas, concordancias, repeticiones y puntuación. | LanguageTool (gratuito con límites / Premium), corrector de LibreOffice / Google Docs, FundéuRAE / DPD (gratuitos). | Excelentes para primera limpieza mecánica; no sustituyen lectura humana de sentido y estilo. |
| **Herramientas de traducción y contraste léxico** | Consultar obras en otras lenguas y comparar matices idiomáticos. | DeepL (gratuito con límites), Google Translate, diccionarios RAE y WordReference (gratuitos). | Agilizan comprensión de fuentes extranjeras; en poesía o ensayo literario exigen retraducción humana fina. |
| **Organizadores de investigación y referencias** | Guardar PDFs, subrayados, fichas y generar citas APA consistentes. | Zotero (software libre gratuito), Obsidian (gratuito para uso personal), Notion (gratuito con límites). | Zotero automatiza bibliografías verificables y evita perder fuentes; requiere disciplina de captura inicial. |
| **Herramientas de lectura y anotación** | Lectura concentrada, subrayado estructurado y archivo de citas. | Calibre (gratuito), lectores PDF con notas, Biblioteca Virtual Miguel de Cervantes y Project Gutenberg (gratuitos). | Permiten leer obras completas sin distracciones y conservar notas exportables. |
| **Procesadores y edición editorial** | Redacción limpia, control de cambios y maquetación básica. | LibreOffice Writer (gratuito), Google Docs (gratuito), Scrivener (de pago con alternativa gratuita en LibreOffice/Obsidian). | El control de cambios y comentarios facilita el trabajo con editores y lectores críticos. |
| **Plataformas de publicación digital** | Difundir artículos, boletines, revistas y portafolios de autor. | Substack, WordPress.com, Medium, Blogger, GitHub Pages (planes gratuitos disponibles). | Permiten construir comunidad lectora propia; conviene conservar siempre copia local de todos los textos. |

#### 3. Conceptos clave y terminología esencial
- **Independencia tecnológica:** capacidad de trasladar tus textos, fichas y hábitos de escritura entre distintas herramientas sin quedar atrapado en una sola plataforma propietaria.
- **Gestor bibliográfico:** software (como Zotero) que almacena metadatos reales de fuentes y formatea citas y referencias en estilos como APA.
- **Formato abierto y portátil:** guardar copias en formatos estándar (`.docx`, `.odt`, `.md`, `.pdf`) para garantizar acceso a tus obras a largo plazo.

#### 4. Ejemplos ilustrativos y fragmentos comentados
- Un flujo 100 % gratuito y profesional de extremo a extremo puede combinar: lectura en Biblioteca Virtual Miguel de Cervantes → gestión de citas en **Zotero** → redacción en **LibreOffice Writer** o **Google Docs** → diagnóstico selectivo con un LLM + **LanguageTool** + consulta en **DPD de la RAE** → exportación a PDF o publicación en **Substack / WordPress**.

#### 5. Aplicación práctica y ejercicios de análisis
Diseña tu propio **ecosistema personal de escritura** eligiendo una herramienta (preferentemente gratuita) por cada una de las 6 fases: lectura, organización de fuentes, borrador, corrección, respaldo y publicación, justificando brevemente cada elección.

#### 6. Errores frecuentes y cómo evitarlos
- **Error frecuente:** Instalar quince aplicaciones complejas y pasar más tiempo configurándolas que leyendo o escribiendo. **Corrección:** Mantén un conjunto sobrio de 3 a 5 herramientas fiables que domines a fondo.
- **Error frecuente:** Guardar textos únicamente dentro del historial de un chat de IA o de una sola plataforma web sin respaldo local. **Corrección:** Conserva siempre tus manuscritos y borradores en carpetas ordenadas con copia de seguridad.

#### 7. Síntesis y puente hacia la siguiente unidad
Con un dominio crítico y ético de la IA y de tus herramientas de escritura, el Módulo 6 te guiará en la etapa culminante del oficio escrito: el proceso editorial, la maquetación profesional, la publicación digital y la construcción de tu portafolio de autor.

---

## E. Evaluación formativa del módulo (10 preguntas)

1. ¿Por qué los modelos extensos de lenguaje (LLM) pueden generar «alucinaciones» o citas bibliográficas inexistentes con tono seguro?
- A) Porque copian literalmente libros enteros desde bibliotecas oficiales en tiempo real.
- B) Porque operan prediciendo secuencias estadísticamente plausibles de texto según patrones de entrenamiento, no consultando una memoria infalible de hechos verificados.
- C) Porque solo funcionan cuando el usuario escribe en inglés.
- D) Porque están programados intencionalmente para ocultar fuentes verdaderas.
- **Respuesta correcta:** **B**

2. ¿Qué elemento vuelve mucho más eficaz a un prompt de corrección de estilo para proteger la voz personal del autor?
- A) Escribir únicamente «mejora este texto» sin contexto ni límites.
- B) Indicar género, audiencia, tono y restricciones explícitas (por ejemplo, pedir diagnóstico en tabla con explicaciones sin reescribir por completo la voz original).
- C) Pedir al modelo que elimine cualquier expresión regional del español.
- D) Solicitar que invente tres citas académicas para alargar el borrador.
- **Respuesta correcta:** **B**

3. ¿Cuál es el uso más productivo de un asistente de IA durante la etapa de ideación y planificación de un ensayo o artículo?
- A) Delegar la redacción integral del texto y cambiar solo el título.
- B) Pedir ángulos alternativos, comparar esquemas organizativos y simular objeciones de un lector escéptico para fortalecer los argumentos propios.
- C) Aceptar sin cambios la primera lista genérica de tópicos que entregue la herramienta.
- D) Sustituir por completo la investigación en fuentes primarias.
- **Respuesta correcta:** **B**

4. ¿Qué fenómeno ocurre cuando una herramienta de IA modifica metáforas originales o giros legítimos del español latinoamericano convirtiéndolos en prosa neutra y predecible?
- A) Síntesis documental.
- B) Hipercorrección algorítmica.
- C) Lectura inferencial.
- D) Intertextualidad poética.
- **Respuesta correcta:** **B**

5. ¿Cuál es el principio fundamental al emplear IA como apoyo en el análisis literario?
- A) Reemplazar la lectura del cuento o poema por un resumen automático de 100 palabras.
- B) Leer directamente la obra primero, formular hipótesis propias y usar la IA únicamente como interlocutor complementario verificando cada observación en el texto real.
- C) Confiar ciegamente en el conteo automático de sílabas métricas y sinalefas hecho por un chatbot.
- D) Evitar contrastar el texto con diccionarios o fuentes académicas.
- **Respuesta correcta:** **B**

6. ¿Qué se conoce como «cita fantasma» en investigación asistida por IA y cómo se previene?
- A) Una cita de una novela de terror; se previene evitando literatura fantástica.
- B) Una referencia bibliográfica inventada con apariencia académica válida; se previene comprobando existencia real, autor, contenido y página exacta en catálogos y fuentes verificables.
- C) Un enlace web con formato HTTPS; se previene eliminando todas las URLs.
- D) Una paráfrasis bien citada en formato APA; no requiere verificación.
- **Respuesta correcta:** **B**

7. Desde la ética editorial y el marco general de derechos de autor, ¿qué criterio resulta determinante para sostener la autoría legítima de una obra escrita con herramientas digitales?
- A) Haber pagado una suscripción mensual a una plataforma de IA.
- B) La autoría creativa humana (concepción, escritura, selección, verificación y responsabilidad intelectual), junto con la transparencia y el respeto a las normas aplicables.
- C) Copiar automáticamente respuestas sin leerlas ni editarlas.
- D) Ocultar siempre el uso de correctores o herramientas cuando una institución solicita declararlo.
- **Respuesta correcta:** **B**

8. ¿Por qué conviene revisar activamente los posibles sesgos de un modelo de lenguaje al trabajar en español?
- A) Porque los modelos pueden arrastrar estereotipos culturales, perspectivas sesgadas o calcos sintácticos del inglés presentes en sus datos de entrenamiento.
- B) Porque los modelos no reconocen signos de puntuación en español.
- C) Porque los sesgos solo aparecen en textos científicos y nunca en humanidades.
- D) Porque revisar sesgos impide editar el estilo del texto.
- **Respuesta correcta:** **A**

9. ¿Qué función cumple un gestor bibliográfico gratuito como Zotero dentro de un ecosistema de escritura?
- A) Inventar títulos de artículos cuando faltan referencias.
- B) Almacenar fuentes reales verificadas, organizar notas y generar citas y bibliografías consistentes en formatos como APA.
- C) Reemplazar la lectura de fuentes primarias.
- D) Publicar automáticamente novelas en tiendas comerciales.
- **Respuesta correcta:** **B**

10. ¿Qué buena práctica garantiza independencia tecnológica y protección a largo plazo para un escritor?
- A) Guardar todos los manuscritos exclusivamente dentro del historial de conversaciones de una sola herramienta de IA.
- B) Diseñar un ecosistema modular (sin depender de una sola plataforma) y respaldar siempre las obras en formatos portátiles estándar (`.docx`, `.odt`, `.md`, `.pdf`).
- C) Cambiar de software cada dos días sin respaldar borradores.
- D) Evitar el uso de diccionarios normativos como la RAE o FundéuRAE.
- **Respuesta correcta:** **B**

---

## F. Referencias bibliográficas del módulo

1. UNESCO (2023). *Guidance for generative AI in education and research*. https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research
2. U.S. Copyright Office (2023). *Copyright Registration Guidance: Works Containing Material Generated by Artificial Intelligence*. https://www.copyright.gov/ai/
3. Cámara de Diputados — México. *Ley Federal del Derecho de Autor (LFDA)*. https://www.diputados.gob.mx/LeyesBiblio/ref/lfda.htm
4. Zotero. *Documentación oficial del gestor bibliográfico abierto*. https://www.zotero.org/support/
5. Modern Language Association (MLA) & APA Style. *How to cite generative AI* (criterios oficiales de transparencia y atribución): https://apastyle.apa.org/blog/how-to-cite-chatgpt
