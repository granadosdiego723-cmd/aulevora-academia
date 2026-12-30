# AULEVORA — Academia Digital — PRIMERA COLECCIÓN ACADÉMICA

---

# MÓDULO 2: Datos, Algoritmos y Modelos: El Motor Técnico de la IA

---

## A. Identificación

- **Curso:** AU-AI-101 — Introducción a la Inteligencia Artificial desde Cero
- **Número y nombre del módulo:** Módulo 2 — Datos, Algoritmos y Modelos: El Motor Técnico de la IA
- **Duración total:** 2 horas (120 minutos)
  - Lección 2.1: 30 minutos
  - Lección 2.2: 30 minutos
  - Lección 2.3: 25 minutos
  - Actividad práctica: 20 minutos
  - Evaluación del módulo y cierre: 15 minutos
- **Objetivo particular:** Explicar cómo se interrelacionan los datos, los algoritmos y los modelos en un sistema de inteligencia artificial, comprendiendo la influencia de la calidad de los datos, la generalización, el sobreajuste y los sesgos en la confiabilidad de sus resultados.
- **Resultados de aprendizaje del módulo:**
  1. Diferenciar datos estructurados y no estructurados, reconociendo los atributos clave de la calidad de datos.
  2. Explicar la diferencia funcional entre algoritmo (procedimiento) y modelo (representación matemática entrenada).
  3. Identificar qué significan entrenamiento, generalización, sobreajuste (*overfitting*) y sesgo de datos en situaciones prácticas.

---

## B. Introducción

Si el Módulo 1 te ayudó a entender **qué es y qué no es** la inteligencia artificial, este segundo módulo abre el cofre para observar **con qué piezas funciona por dentro**, sin necesidad de programar ni resolver ecuaciones avanzadas. Toda herramienta de IA —desde un recomendador de películas hasta un modelo conversacional— depende de tres pilares inseparables: **datos**, **algoritmos** y **modelos**.

Conocer estos tres conceptos es indispensable porque desmonta la ilusión de la "neutralidad automática" de la tecnología. Un sistema de IA no descubre verdades absolutas del universo: aprende únicamente a partir de los datos que recibe y de los criterios definidos por sus diseñadores (Google for Developers, s.f.; NIST, 2023). Si los datos están incompletos, desactualizados o sesgados, el modelo reproducirá y amplificará esas fallas.

**Relación con el recorrido del curso:** Retoma la distinción entre reglas fijas e inferencia de patrones vista en el **Módulo 1** y prepara directamente el terreno para el **Módulo 3**, donde estudiarás cómo distintas familias de algoritmos (aprendizaje automático y aprendizaje profundo) construyen modelos cada vez más complejos.

---

## C. Lecciones desarrolladas

### Lección 2.1: Datos como materia prima: tipos, calidad y preparación básica

#### 1. Título
Datos como materia prima: tipos, calidad y preparación básica.

#### 2. Objetivo
Reconocer qué son los datos en el contexto de la inteligencia artificial, diferenciar sus principales formatos (estructurados y no estructurados) y explicar por qué la preparación y calidad de los datos determinan el rendimiento de cualquier sistema de IA.

#### 3. Explicación conceptual completa
En informática e inteligencia artificial, un **dato** es una unidad básica de información registrada en formato digital: un número, una fecha, una palabra, el brillo de un píxel en una fotografía o la frecuencia de una onda de sonido. De forma aislada, un número como `38.5` significa poco; cuando se organiza con contexto —por ejemplo, temperatura corporal en grados Celsius de un paciente a las 9:00 a. m.— adquiere valor informativo para analizar patrones.

Los sistemas modernos de IA no "inventan" conocimiento de la nada: necesitan **conjuntos de datos (*datasets*)** para detectar regularidades estadísticas (Google for Developers, s.f.). En ciencia de datos existe un principio clásico que conviene recordar siempre: *"basura entra, basura sale"* (*garbage in, garbage out*). Esto significa que incluso el algoritmo más avanzado del mundo producirá resultados poco confiables si se entrena con datos erróneos, duplicados, desactualizados o poco representativos.

Por esta razón, una parte muy importante del trabajo real en proyectos de IA no consiste en crear fórmulas nuevas, sino en **preparar los datos**: recopilarlos de forma lícita, limpiar valores faltantes o inconsistentes, unificar formatos y verificar que reflejen adecuadamente el problema que se quiere resolver (Google for Developers, s.f.; NIST, 2023).

#### 4. Desarrollo de los conceptos principales
- **Datos estructurados:** Información organizada en filas y columnas con un esquema fijo, como tablas de hojas de cálculo o bases de datos (por ejemplo: edad, calificación, fecha de compra, precio). Suelen dividirse en **datos numéricos** (cantidades medibles como metros o pesos) y **datos categóricos** (etiquetas o grupos como "primaria/secundaria" o "norte/sur") (Google for Developers, s.f.).
- **Datos no estructurados:** Información que no encaja directamente en una tabla rígida, como textos libres (correos, libros, reseñas), fotografías, grabaciones de voz o videos. Gran parte del avance reciente de la IA se debe a modelos capaces de transformar datos no estructurados en representaciones numéricas procesables.
- **Atributos o características (*features*) y etiquetas (*labels*):** En muchos sistemas de IA, cada ejemplo contiene características de entrada (por ejemplo, superficie de una vivienda, número de habitaciones y ubicación) y, cuando el aprendizaje es supervisado, una etiqueta de respuesta deseada (por ejemplo, el precio real de alquiler).
- **Cuatro dimensiones básicas de calidad de datos:**
  1. *Exactitud:* que el dato refleje fielmente la realidad sin errores de captura.
  2. *Completitud:* que no falten campos críticos de forma masiva.
  3. *Actualidad:* que la información corresponda al contexto vigente y no a hábitos obsoletos.
  4. *Representatividad:* que incluya la diversidad real de casos y poblaciones donde operará el sistema (NIST, 2023).

#### 5. Ejemplos concretos
- *(Ejemplo didáctico)* **Registro escolar estructurado vs. no estructurado:** Una tabla con columnas `Estudiante`, `Asistencias` y `Promedio` contiene **datos estructurados**. En cambio, los ensayos escritos a mano escaneados como fotografías y las notas de voz de retroalimentación docente son **datos no estructurados**.
- *(Ejemplo didáctico)* **Efecto de datos sucios:** Si un registro de temperaturas de una ciudad mezcla valores en grados Celsius (`25`) y Fahrenheit (`77`) en la misma columna sin convertirlos, un modelo que intente predecir días de calor extremo aprenderá relaciones completamente erróneas.

#### 6. Aplicaciones en situaciones reales
- **Agricultura de precisión:** combinación de datos estructurados (humedad del suelo, temperatura) con datos no estructurados (fotografías aéreas de cultivos) para detectar zonas con estrés hídrico.
- **Atención al cliente:** organización de historiales de mensajes escritos (texto no estructurado) junto con fechas y categorías de incidencia (datos estructurados) para identificar los problemas más frecuentes.
- **Gestión energética:** lectura continua de consumo eléctrico por hora para detectar picos anómalos y optimizar la distribución en redes urbanas.


#### Profundización aplicada: Cómo una base de datos sucia arruinó el pronóstico de ventas de una cadena local

Una cadena de seis panaderías en Puebla quiso predecir la demanda semanal por sucursal. Cargaron dos años de registros sin depurar: algunas sucursales escribían "concha", otras "Concha V." y otras dejaban celdas vacías en días festivos que el sistema leyó como "cero ventas reales". El modelo generó pronósticos disparatados que provocaron merma de producto.

Cuando dedicaron dos semanas a limpiar duplicados, unificar categorías, marcar correctamente días cerrados y separar datos estructurados de comentarios de texto libre, la precisión del pronóstico mejoró de inmediato. Comprobaron en carne propia la regla fundamental: ningún algoritmo compensa datos deficientes.

#### Matriz comparativa y criterios de decisión: Tipos de datos y calidad mínima requerida antes de entrenar o analizar

Entender la naturaleza y limpieza de tus datos determina la confiabilidad de cualquier resultado posterior:

| Tipo de dato | Ejemplo cotidiano | Riesgo de calidad frecuente |
| :--- | :--- | :--- |
| Estructurado (tabular) | Hoja de ventas con fecha, SKU y precio en MXN | Valores faltantes, unidades mezcladas o duplicados |
| No estructurado | Audios, fotografías, reseñas escritas, correos | Ruido ambiental, baja resolución o ambigüedad |
| Semiestructurado | Registros JSON, etiquetas de formularios web | Campos opcionales mal etiquetados o incompletos |

#### Análisis paso a paso en la práctica: Limpieza elemental de datos en cuatro verificaciones

1. **Estandarizar nombres y formatos:** unifica fechas, monedas y categorías desde el origen.
2. **Distinguir "cero real" de "dato faltante":** un campo vacío no equivale a cero y distorsiona promedios y modelos.
3. **Detectar valores atípicos (*outliers*):** revisa cifras imposibles producto de errores de captura antes de entrenar.
4. **Verificar representatividad:** comprueba que los datos reflejen a toda la población que se pretende atender y no solo a un subgrupo cómodo.

#### Reflexión guiada y autochequeo

Una tienda en línea recopila únicamente datos de clientes que compran con tarjeta de crédito y entrena un sistema de recomendación para todo su mercado mexicano. ¿Qué punto ciego de datos acaba de introducir?

**Análisis guiado:** Dejó fuera a una gran parte de compradores que prefieren efectivo en tiendas de conveniencia o transferencia SPEI, sesgando el conjunto de datos hacia un solo perfil socioeconómico y limitando la utilidad del sistema para el resto de la audiencia.

#### 7. Errores frecuentes o confusiones
- **Confusión 1: "Mientras más datos tenga un sistema, automáticamente será mejor."** Realidad: una gran cantidad de datos erróneos, duplicados o sesgados produce un sistema consistentemente equivocado; la calidad y representatividad importan tanto como el volumen.
- **Confusión 2: "Los datos son objetivos por naturaleza y nunca contienen prejuicios."** Realidad: los datos son registrados por personas y procesos sociales; si las decisiones históricas tuvieron desigualdades, los datos reflejarán esas desigualdades (UNESCO, 2021; NIST, 2023).
- **Confusión 3: "Las imágenes o textos no son datos para la IA."** Realidad: todo archivo digital —texto, audio, imagen o video— se convierte en secuencias numéricas que los modelos pueden procesar.

#### 8. Resumen de ideas esenciales
- Los datos son la materia prima con la que los sistemas de IA identifican patrones.
- Se clasifican principalmente en estructurados (tablas numéricas y categóricas) y no estructurados (texto, imágenes, audio y video).
- La limpieza, preparación, actualidad y representatividad de los datos condicionan directamente la validez del sistema final (Google for Developers, s.f.; NIST, 2023).

#### 9. Referencias de respaldo
- Google for Developers (s.f.). *Machine Learning Crash Course* (módulo de preparación de datos).
- NIST (2023). *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*.
- UNESCO (2021). *Recommendation on the Ethics of Artificial Intelligence*.

---

### Lección 2.2: Algoritmos y modelos: de las reglas explícitas al aprendizaje a partir de patrones

#### 1. Título
Algoritmos y modelos: de las reglas explícitas al aprendizaje a partir de patrones.

#### 2. Objetivo
Diferenciar claramente qué es un algoritmo y qué es un modelo entrenado, comprendiendo cómo los algoritmos de aprendizaje ajustan parámetros internos a partir de ejemplos para generar predicciones útiles.

#### 3. Explicación conceptual completa
En conversaciones cotidianas suele hablarse de "el algoritmo" como si fuera una única caja misteriosa que controla internet. En términos técnicos rigurosos, conviene distinguir dos piezas distintas pero complementarias: el **algoritmo** y el **modelo**.

Un **algoritmo** es un conjunto finito y ordenado de instrucciones o pasos lógicos diseñados para resolver un problema o realizar un cálculo. Una receta de cocina bien escrita es una buena analogía cotidiana de un algoritmo: indica qué pasos seguir y en qué orden para transformar ingredientes en un platillo. En inteligencia artificial, existen algoritmos de búsqueda, algoritmos de planificación y **algoritmos de aprendizaje** (University of Helsinki & MinnaLearn, s.f.).

Un **modelo de IA**, en cambio, es el **resultado matemático producido después de ejecutar un algoritmo de aprendizaje sobre un conjunto de datos** (Google for Developers, s.f.). Si el algoritmo de aprendizaje es el "método de estudio", los datos son los "ejercicios de práctica" y el modelo es el "conocimiento condensado" —guardado en forma de números llamados **parámetros** o **pesos**— que luego se usa para responder ante casos nuevos.

Veamos esta distinción en acción: antes de entrenar, el algoritmo solo sabe *cómo ajustar* sus parámetros para equivocarse cada vez menos. Durante el entrenamiento, examina miles o millones de ejemplos, compara su predicción con el resultado real, mide el tamaño del error (mediante una función matemática llamada **función de pérdida** o *loss*) y reajusta sus parámetros en pequeños pasos para reducir ese error (Google for Developers, s.f.). Al terminar, ese conjunto de parámetros ajustados conforma el **modelo entrenado**, listo para operar en fase de **inferencia** (uso práctico).

#### 4. Desarrollo de los conceptos principales
- **Algoritmo de aprendizaje:** El procedimiento matemático que define cómo se ajustan los parámetros internos a partir de los datos (por ejemplo, regresión lineal, árboles de decisión o retropropagación en redes neuronales).
- **Parámetros (pesos):** Valores numéricos internos del modelo que determinan cuánta importancia se da a cada señal de entrada. Un modelo pequeño puede tener decenas de parámetros; los modelos grandes de lenguaje actuales tienen miles de millones.
- **Función de pérdida (*loss*):** Métrica que cuantifica qué tan lejos estuvo la predicción del modelo respecto a la respuesta esperada durante el entrenamiento. El objetivo del entrenamiento es minimizar esa pérdida de manera equilibrada (Google for Developers, s.f.).
- **Entrenamiento vs. Inferencia:**
  - *Entrenamiento:* etapa intensiva donde el modelo aprende ajustando sus parámetros a partir de datos.
  - *Inferencia:* etapa cotidiana donde el modelo ya entrenado recibe una entrada nueva (por ejemplo, una pregunta tuya o una foto) y calcula una salida en fracciones de segundo o pocos segundos.

#### 5. Ejemplos concretos
- *(Ejemplo didáctico)* **Analogía del estudiante y el examen:**
  - **Datos:** un cuaderno con 500 ejercicios resueltos de ortografía.
  - **Algoritmo:** el método que usas para estudiar (leer un ejemplo, intentar resolver, revisar en qué te equivocaste y corregir tu estrategia).
  - **Modelo:** la habilidad resultante con la que llegas al examen real para escribir correctamente palabras nuevas que no estaban en tu cuaderno.
- *(Ejemplo didáctico)* **Estimación del tiempo de entrega de un pedido:** Un algoritmo de regresión analiza miles de entregas pasadas (distancia, hora del día, lluvia) y ajusta pesos internos (por ejemplo, asigna más minutos extra cuando llueve en hora pico). El resultado guardado con esos pesos es el **modelo**, que luego predice "28 minutos" cuando haces un pedido nuevo el viernes por la noche.

#### 6. Aplicaciones en situaciones reales
- **Pronóstico meteorológico asistido por IA:** modelos entrenados con décadas de registros atmosféricos que estiman probabilidades de lluvia o rachas de viento a partir de lecturas actuales de sensores.
- **Reconocimiento de voz:** modelos acústicos y de lenguaje que convierten ondas de sonido en texto escrito en teléfonos y sistemas de dictado.
- **Mantenimiento preventivo industrial:** modelos que procesan vibraciones y temperatura de maquinaria para anticipar fallas antes de que ocurra una avería costosa.


#### Profundización aplicada: Contraste real entre filtros por palabras clave y modelos basados en patrones

Un centro de atención al cliente recibía 1,200 mensajes semanales por WhatsApp. Al principio usaron reglas explícitas ("si dice factura, mandar a contabilidad"), pero mensajes como "necesito el CFDI de mi compra del martes" no activaban la regla. Al entrenar un clasificador basado en patrones con ejemplos históricos etiquetados, el modelo aprendió asociaciones semánticas entre "CFDI", "constancia fiscal", "RFC" y "factura", reduciendo en 68 % los reenvíos equivocados.

El caso mostró la diferencia central: un algoritmo es el procedimiento de aprendizaje o cálculo, mientras que el modelo es el artefacto resultante con parámetros ajustados a partir de los datos.

#### Matriz comparativa y criterios de decisión: Algoritmo, modelo y parámetros: desambiguación práctica

Usar estos tres conceptos con propiedad evita confusiones frecuentes al leer documentación o evaluar proveedores:

| Concepto | Analogía clara | Qué cambia con la experiencia (datos) |
| :--- | :--- | :--- |
| Algoritmo | La receta o método de estudio | Permanece fijo como procedimiento matemático |
| Datos de entrenamiento | Los ejercicios resueltos con los que estudia | Determinan la calidad y alcance del aprendizaje |
| Modelo entrenado | El conocimiento consolidado listo para examinar casos nuevos | Sus parámetros internos se ajustan durante el entrenamiento |

#### Análisis paso a paso en la práctica: Lectura del ciclo completo desde datos hasta predicción

1. **Definir entrada y salida esperada:** especifica qué información recibe el modelo y qué clasificación o valor debe producir.
2. **Entrenar ajustando parámetros:** el algoritmo reduce progresivamente el error comparando sus predicciones contra ejemplos conocidos.
3. **Evaluar con casos nunca vistos:** mide desempeño real en datos separados de prueba, nunca solo sobre los datos ya memorizados.
4. **Monitorear deriva en producción:** revisa periódicamente si los hábitos del mundo real cambiaron y el modelo perdió precisión.

#### Reflexión guiada y autochequeo

Si alguien te dice "este software ya aprendió una vez y nunca más necesita actualizarse aunque cambien los clientes y el mercado", ¿por qué esa afirmación contradice cómo operan los modelos basados en patrones?

**Análisis guiado:** Los modelos reflejan los patrones del periodo en que fueron entrenados. Cuando cambian productos, vocabulario, precios o comportamientos (deriva de datos), un modelo estático pierde precisión progresivamente y requiere monitoreo y reentrenamiento periódico.

#### 7. Errores frecuentes o confusiones
- **Confusión 1: "Algoritmo y modelo son exactamente lo mismo."** Realidad: el algoritmo es el procedimiento o receta de aprendizaje; el modelo es el artefacto entrenado (con sus parámetros ya ajustados) que produce predicciones.
- **Confusión 2: "Cada vez que escribo algo en un chatbot, el modelo se vuelve a entrenar inmediatamente desde cero con mi mensaje."** Realidad: cuando usas un asistente estás en fase de *inferencia*; el modelo responde usando parámetros previamente entrenados y el contexto de tu conversación actual (aunque conviene revisar las políticas de privacidad de cada plataforma sobre el uso posterior de conversaciones, tema del Módulo 6).
- **Confusión 3: "Un modelo guarda copias literales de todos sus datos como una carpeta de archivos."** Realidad: un modelo comprime patrones estadísticos en parámetros numéricos, no funciona como un disco duro tradicional donde se buscan archivos exactos.

#### 8. Resumen de ideas esenciales
- Un algoritmo es un conjunto ordenado de pasos lógicos; un modelo es el resultado matemático obtenido al entrenar un algoritmo con datos.
- Durante el entrenamiento, el sistema mide su error (pérdida) y ajusta parámetros internos para mejorar sus predicciones (Google for Developers, s.f.).
- La fase de entrenamiento construye el modelo; la fase de inferencia lo utiliza para responder ante entradas nuevas.

#### 9. Referencias de respaldo
- Google for Developers (s.f.). *Machine Learning Crash Course* (módulos de regresión, pérdida y modelos de ML).
- University of Helsinki & MinnaLearn (s.f.). *Elements of AI (Part 1: Introduction to AI)*.

---

### Lección 2.3: Entrenamiento, generalización, sobreajuste y sesgo en los datos

#### 1. Título
Entrenamiento, generalización, sobreajuste y sesgo en los datos.

#### 2. Objetivo
Comprender cómo se evalúa si un modelo realmente aprendió patrones útiles (generalización) frente a memorizar ejemplos (sobreajuste), y explicar cómo surgen y se manifiestan los sesgos algorítmicos a partir de los datos.

#### 3. Explicación conceptual completa
Supón que un modelo obtiene 100 % de aciertos sobre los ejemplos exactos con los que estudió. ¿Significa eso que funcionará bien en el mundo real? **No necesariamente.** En aprendizaje automático, el objetivo verdadero no es memorizar el pasado, sino lograr **generalización**: la capacidad de un modelo para hacer buenas predicciones sobre **datos nuevos que nunca vio durante su entrenamiento** (Google for Developers, s.f.).

Para comprobar si un modelo generaliza bien, los equipos técnicos dividen el conjunto de datos antes de entrenar: una parte se usa como **conjunto de entrenamiento** (para ajustar parámetros) y otra parte separada se reserva como **conjunto de prueba o evaluación** (para examinar el desempeño en casos inéditos).

Cuando un modelo memoriza los detalles accidentales o el "ruido" de sus datos de entrenamiento en lugar de captar el patrón general, ocurre el **sobreajuste (*overfitting*)**: acierta casi todo en los datos conocidos, pero falla estrepitosamente en datos nuevos (Google for Developers, s.f.). El extremo opuesto es el **subajuste (*underfitting*)**, cuando el modelo es demasiado simple y no logra aprender ni siquiera los patrones básicos.

Finalmente, existe un desafío de enorme impacto social y técnico: el **sesgo (*bias*)**. En IA, el sesgo puede aparecer cuando los datos de entrenamiento representan de forma desigual a distintos grupos de personas, contienen decisiones históricas discriminatorias o excluyen contextos culturales y lingüísticos relevantes (NIST, 2023; UNESCO, 2021). Un modelo puede ser técnicamente "preciso" respecto a datos históricos injustos y, precisamente por eso, perpetuar discriminación si no se evalúa y corrige activamente.

#### 4. Desarrollo de los conceptos principales
- **Generalización:** Capacidad de transferir patrones aprendidos a situaciones nuevas y variadas. Es el estándar real de calidad técnica de un modelo (Google for Developers, s.f.).
- **Sobreajuste (*overfitting*):** El modelo se ajusta demasiado a las peculiaridades de los datos de entrenamiento —como memorizar exactamente las preguntas y el orden de una guía de estudio sin entender el tema— y pierde precisión en casos reales distintos.
- **Subajuste (*underfitting*):** El modelo es incapaz de capturar relaciones esenciales incluso dentro de los datos de entrenamiento.
- **Sesgo de datos y sesgo algorítmico:** Distorsiones sistemáticas que producen resultados injustos o menos precisos para ciertos grupos (por ejemplo, sistemas de reconocimiento de voz que funcionan mucho peor con acentos regionales poco representados en el entrenamiento). El marco **NIST AI RMF 1.0 (2023)** incluye la gestión del sesgo y la equidad como una de las siete características esenciales de la IA confiable.

#### 5. Ejemplos concretos
- *(Ejemplo didáctico)* **Sobreajuste al clasificar frutas:** Imagina un modelo entrenado para distinguir manzanas de naranjas, pero todas las fotos de manzanas fueron tomadas sobre un mantel rojo y todas las naranjas sobre una mesa de madera. El modelo puede "hacer trampa" aprendiendo a mirar el fondo en lugar de la fruta. Cuando le muestras una manzana sobre una mesa de madera nueva, la clasifica erróneamente como naranja. Eso es sobreajuste a señales irrelevantes.
- *(Ejemplo didáctico)* **Sesgo por subrepresentación:** Si una herramienta de dictado por voz para estudiantes se entrena casi exclusivamente con grabaciones de adultos hablando una sola variante dialectal, cometerá muchos más errores al transcribir a niñas, niños o hablantes de otras regiones. El problema no es "maldad" del software, sino falta de representatividad en el conjunto de datos.

#### 6. Aplicaciones en situaciones reales
- **Evaluación de herramientas médicas y financieras:** antes de autorizar un modelo de apoyo en hospitales o bancos, se realizan pruebas con datos independientes de distintas poblaciones para verificar tanto generalización como ausencia de sesgos discriminatorios (NIST, 2023).
- **Tecnología educativa multilingüe:** incorporación deliberada de diversas variantes del español y lenguas locales en conjuntos de prueba para evitar brechas de calidad entre regiones.
- **Sistemas de conducción asistida:** evaluación en climas diversos (niebla, lluvia nocturna, señalización desgastada) para evitar modelos sobreajustados únicamente a carreteras soleadas.


#### Profundización aplicada: Sobreajuste y sesgo histórico en un sistema piloto de selección de becas

Una institución probó un modelo para predecir deserción escolar usando datos de un solo campus urbano durante un año atípico. El modelo obtuvo 99 % de acierto en los datos de entrenamiento (memorizó coincidencias locales irrelevantes como códigos postales), pero al probarlo en otro plantel su precisión cayó al 56 %: un caso clásico de sobreajuste (*overfitting*). Además, al reproducir desigualdades históricas presentes en los datos pasados, penalizó injustamente a estudiantes con jornadas mixtas.

Al separar correctamente conjuntos de entrenamiento y prueba, eliminar variables proxy discriminatorias y auditar errores por subgrupo, el equipo construyó una alerta temprana mucho más justa y útil para ofrecer tutorías de apoyo.

#### Matriz comparativa y criterios de decisión: Generalización sana frente a sobreajuste y sesgo algorítmico

Un modelo con calificación perfecta en el laboratorio puede fracasar rotundamente o discriminar al salir al mundo real:

| Fenómeno | Síntoma observable | Causa raíz | Mitigación esencial |
| :--- | :--- | :--- | :--- |
| Generalización sana | Buen desempeño en datos nuevos diversos | Aprendió patrones relevantes y estables | Datos variados y validación cruzada |
| Sobreajuste (*overfitting*) | 99 % en entrenamiento, desplome en prueba | Memorizó ruido particular de la muestra | Más diversidad, simplificar modelo y probar aparte |
| Sesgo en datos | Errores sistemáticos contra ciertos grupos | Muestra desbalanceada o prejuicios históricos | Auditoría por subgrupos y revisión humana |

#### Análisis paso a paso en la práctica: Auditoría básica de generalización y equidad en cuatro pasos

1. **Separar siempre datos de prueba intactos:** nunca evalúes un modelo únicamente con los mismos ejemplos que vio durante el entrenamiento.
2. **Desagregar métricas por subgrupos:** un promedio global del 90 % puede ocultar un 55 % de precisión en un grupo subrepresentado.
3. **Revisar variables indirectas (*proxies*):** elimina o audita atributos que puedan filtrar discriminación encubierta.
4. **Diseñar recurso de revisión humana:** ante decisiones que afecten oportunidades de personas, garantiza siempre explicación y apelación humana.

#### Reflexión guiada y autochequeo

Un modelo de reconocimiento de voz logra 96 % de precisión con acentos del centro del país pero falla en el 38 % de frases con acentos regionales del sur y norte. ¿Qué problema técnico ocurrió en su entrenamiento?

**Análisis guiado:** Ocurrió sesgo de representación en los datos de entrenamiento: la muestra estuvo concentrada en una sola variante dialectal, impidiendo que el modelo generalizara con equidad a la diversidad lingüística real de sus usuarios.

#### 7. Errores frecuentes o confusiones
- **Confusión 1: "Si un modelo tiene 99 % de acierto en sus datos de entrenamiento, ya está listo para usarse."** Realidad: sin probarlo en datos independientes y diversos, un puntaje altísimo en entrenamiento puede ser señal de sobreajuste.
- **Confusión 2: "Las máquinas no pueden tener sesgos porque solo usan matemáticas."** Realidad: las matemáticas procesan datos producidos en contextos humanos; si los datos contienen desequilibrios o prejuicios históricos, el modelo los hereda y los aplica a gran escala (UNESCO, 2021; NIST, 2023).
- **Confusión 3: "El sesgo solo importa a los ingenieros que construyen modelos."** Realidad: los usuarios finales también deben detectar sesgos en las salidas de la IA (por ejemplo, estereotipos de género u omisiones culturales en textos o imágenes generadas) y corregirlos.

#### 8. Resumen de ideas esenciales
- La meta de un modelo de IA es la **generalización**: responder bien ante casos nuevos, no memorizar ejemplos pasados (Google for Developers, s.f.).
- El **sobreajuste** ocurre cuando un modelo memoriza detalles irrelevantes del entrenamiento y falla fuera de él; el **subajuste**, cuando no capta ni el patrón básico.
- El **sesgo** en los datos produce resultados sistemáticamente desiguales o inexactos; prevenirlo y detectarlo es un requisito central de la IA confiable (NIST, 2023; UNESCO, 2021).

#### 9. Referencias de respaldo
- Google for Developers (s.f.). *Machine Learning Crash Course* (módulos de generalización, sobreajuste y equidad/Fairness).
- NIST (2023). *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*.
- UNESCO (2021). *Recommendation on the Ethics of Artificial Intelligence*.

---

## D. Actividad práctica

### Nombre
**Auditoría básica de un conjunto de datos escolar (sin programar)**

### Propósito
Analizar un pequeño escenario de diseño de datos para detectar problemas de calidad, riesgo de sobreajuste y posibles sesgos antes de construir o utilizar un modelo de IA.

### Materiales necesarios (gratuitos y accesibles)
- Cuaderno y lápiz, **o** procesador de textos gratuito (Google Docs, LibreOffice Writer o Bloc de notas).

### Instrucciones paso a paso
1. **Lee el siguiente escenario didáctico:**
   > Una escuela secundaria desea probar un sistema de IA que prediga qué estudiantes podrían necesitar tutoría de refuerzo en matemáticas a mitad del semestre. Para entrenarlo, alguien propone recopilar únicamente los datos del año pasado de un solo grupo del turno matutino: nombre completo del estudiante, color favorito, calificación del primer examen parcial y número de faltas en el primer mes. Además, algunos registros tienen la calificación en escala del 0 al 10 y otros del 0 al 100.
2. **Identifica al menos 2 problemas de calidad de datos** presentes en la propuesta (por ejemplo, inconsistencia de escalas o datos irrelevantes).
3. **Identifica 1 riesgo de privacidad innecesaria** en las columnas seleccionadas y explica por qué no debería incluirse ese dato para entrenar el modelo.
4. **Identifica al menos 2 riesgos de sesgo o falta de generalización** (piensa en otros turnos, grupos, circunstancias distintas o factores no considerados).
5. **Propón una tabla mejorada** con 4 características (*features*) útiles, limpias y respetuosas de la privacidad que sí aportarían información relevante, e indica cómo validarías si el modelo generaliza bien antes de confiar en él.

### Producto esperado
Un reporte breve (media a una página) que responda de forma ordenada a los pasos 2, 3, 4 y 5.

### Criterios de revisión (5 puntos en total)
- Detecta correctamente problemas de calidad de datos (como escalas mezcladas y columna irrelevante "color favorito") (1.5 puntos).
- Identifica correctamente el dato personal sensible/innecesario ("nombre completo") (1 punto).
- Explica riesgos de falta de generalización y sesgo (un solo grupo y un solo turno no representan a toda la escuela) (1.5 puntos).
- Propone características coherentes y menciona probar el modelo en datos independientes/nuevos (1 punto).

### Solución orientativa (ejemplo de respuesta)
- **Problemas de calidad:** (1) Escalas mezcladas (0–10 y 0–100) que distorsionarían cualquier cálculo si no se normalizan a una sola escala; (2) inclusión de un atributo irrelevante ("color favorito") que puede introducir ruido y favorecer sobreajuste.
- **Riesgo de privacidad:** Incluir el **nombre completo** es innecesario para aprender patrones académicos y expone identidad personal; se deben usar identificadores anónimos o pseudonimizados.
- **Riesgos de sesgo y falta de generalización:** Entrenar solo con un grupo del turno matutino excluye la realidad del turno vespertino (por ejemplo, estudiantes que trabajan o tienen distintos horarios de transporte), por lo que el modelo podría fallar o discriminar al aplicarse a toda la escuela.
- **Mejora propuesta:** Usar características normalizadas y pertinentes como: porcentaje de asistencia acumulada, entrega oportuna de tareas (%), calificación de evaluación diagnóstica en escala 0–100 y calificación del primer parcial en escala 0–100; probar el modelo con un conjunto independiente que incluya estudiantes de ambos turnos y conservar siempre la decisión final en manos de docentes y orientadores.

---

## E. Evaluación del módulo

Selecciona la única opción correcta (A, B, C o D) para cada pregunta.

### Pregunta 1
¿Cuál de los siguientes conjuntos corresponde principalmente a **datos no estructurados**?
- A) Una tabla de hoja de cálculo con código de producto, precio y fecha de venta.
- B) Una colección de fotografías de hojas de plantas, notas de voz y reseñas escritas en texto libre.
- C) Un listado en columnas con temperatura diaria en grados Celsius y milímetros de lluvia.
- D) Una base de datos con matrículas numéricas y porcentajes de asistencia.

- **Respuesta correcta:** **B**
- **Explicación de por qué es correcta:** Imágenes, audio y texto libre no tienen una estructura fija de filas y columnas predefinidas, por lo que son ejemplos clásicos de datos no estructurados.
- **Por qué son incorrectas las demás opciones:**
  - *A es incorrecta:* es una tabla con columnas fijas (datos estructurados).
  - *C es incorrecta:* son mediciones numéricas tabuladas (datos estructurados).
  - *D es incorrecta:* corresponde a una base de datos tabular estructurada.

### Pregunta 2
¿Qué diferencia fundamental existe entre un **algoritmo de aprendizaje** y un **modelo entrenado**?
- A) El algoritmo es solo hardware y el modelo es solo software.
- B) El algoritmo es el procedimiento matemático que aprende a partir de datos, mientras que el modelo es el resultado entrenado con parámetros ajustados listo para hacer predicciones.
- C) El modelo siempre funciona sin datos y el algoritmo solo sirve para textos.
- D) No existe ninguna diferencia; ambos términos significan exactamente lo mismo en ingeniería.

- **Respuesta correcta:** **B**
- **Explicación de por qué es correcta:** El algoritmo establece los pasos de aprendizaje (cómo ajustar pesos para reducir error), y el modelo es el artefacto resultante que contiene esos pesos ya ajustados tras el entrenamiento.
- **Por qué son incorrectas las demás opciones:**
  - *A es incorrecta:* tanto algoritmos como modelos son conceptos lógicos/matemáticos implementados en software.
  - *C es incorrecta:* un modelo de aprendizaje automático depende directamente de datos para entrenarse, y los algoritmos operan sobre múltiples tipos de datos.
  - *D es incorrecta:* aunque en el habla popular se confunden, en ciencia de datos cumplen roles distintos.

### Pregunta 3
Un modelo diseñado para detectar facturas válidas obtiene 99 % de aciertos en los documentos con los que se entrenó, pero solo 54 % de aciertos cuando recibe facturas reales de clientes nuevos. ¿Qué fenómeno explica mejor este resultado?
- A) Generalización óptima.
- B) Automatización determinista.
- C) Sobreajuste (*overfitting*).
- D) Inferencia perfecta.

- **Respuesta correcta:** **C**
- **Explicación de por qué es correcta:** El sobreajuste ocurre precisamente cuando el modelo memoriza particularidades del conjunto de entrenamiento y pierde capacidad de acierto al enfrentarse a datos nuevos.
- **Por qué son incorrectas las demás opciones:**
  - *A es incorrecta:* la generalización óptima produciría un desempeño alto y consistente también en los datos nuevos.
  - *B es incorrecta:* no se trata de una regla fija determinista, sino de un modelo entrenado que no generalizó.
  - *D es incorrecta:* un 54 % de aciertos en datos nuevos demuestra fallas claras durante la inferencia.

### Pregunta 4
¿Por qué es importante separar un conjunto de datos de prueba independiente del conjunto de entrenamiento antes de poner un modelo en uso?
- A) Para medir si el modelo realmente generaliza bien ante ejemplos que nunca había visto.
- B) Para que el modelo ocupe menos memoria en el disco duro del usuario.
- C) Para eliminar la necesidad de limpiar errores en los datos de origen.
- D) Para evitar que el sistema necesite parámetros numéricos internos.

- **Respuesta correcta:** **A**
- **Explicación de por qué es correcta:** Evaluar con datos inéditos permite comprobar si el modelo captó patrones útiles (generalización) en lugar de memorizar el conjunto de entrenamiento.
- **Por qué son incorrectas las demás opciones:**
  - *B es incorrecta:* dividir datos de prueba es una práctica de evaluación, no de compresión de almacenamiento.
  - *C es incorrecta:* la limpieza de datos sigue siendo indispensable tanto en entrenamiento como en evaluación.
  - *D es incorrecta:* los modelos entrenados siempre utilizan parámetros internos.

### Pregunta 5
Un sistema de reconocimiento de voz funciona con alta precisión para hablantes de una sola región, pero comete numerosos errores con hablantes de otras regiones cuyo acento casi no apareció en el entrenamiento. ¿Qué concepto ilustra mejor esta situación?
- A) Programación tradicional exacta.
- B) Sesgo por falta de representatividad en los datos.
- C) Exceso de privacidad en la recolección.
- D) Ausencia total de algoritmos.

- **Respuesta correcta:** **B**
- **Explicación de por qué es correcta:** Cuando un grupo o variante lingüística está subrepresentado en los datos de entrenamiento, el modelo desarrolla un desempeño desigual conocido como sesgo de datos.
- **Por qué son incorrectas las demás opciones:**
  - *A es incorrecta:* el reconocimiento de voz moderno no se resuelve con programación tradicional de reglas fijas.
  - *C es incorrecta:* el problema descrito es la cobertura incompleta de acentos, no un exceso de privacidad.
  - *D es incorrecta:* el sistema sí utiliza algoritmos y modelos entrenados, pero alimentados con datos poco diversos.

### Pregunta 6
¿Cuál es un ejemplo claro de dato estructurado frente a un dato no estructurado?
- A) Solo las imágenes en alta resolución se consideran datos estructurados.
- B) Un audio de WhatsApp de tres minutos es estructurado y una hoja de cálculo con columnas fijas es no estructurada.
- C) Ambos son idénticos porque se almacenan en computadoras.
- D) Una tabla de ventas con columnas definidas de fecha, producto y monto es dato estructurado; una reseña libre en texto o una fotografía son datos no estructurados.

- **Respuesta correcta:** **D**
- **Justificación:** Los datos estructurados siguen un esquema tabular claro (filas y columnas), mientras que el texto libre, audio, imagen y video son no estructurados.

### Pregunta 7
Si entrenas un modelo con registros duplicados, fechas corruptas y categorías inconsistentes, ¿qué principio clásico de la ciencia de datos explica el resultado deficiente?
- A) «Basura entra, basura sale» (la calidad del modelo depende directamente de la calidad y limpieza de sus datos).
- B) La ley de la compresión infinita.
- C) El principio de entropía visual.
- D) La independencia total entre datos y predicciones.

- **Respuesta correcta:** **A**
- **Justificación:** Un algoritmo no puede compensar datos ruidosos, incompletos o sesgados; la preparación y limpieza previa resultan determinantes.

### Pregunta 8
Un modelo obtiene 99% de acierto con los ejemplos usados durante su entrenamiento, pero falla gravemente (54%) con casos nuevos reales. ¿Qué fenómeno está ocurriendo?
- A) Generalización óptima.
- B) Sobreajuste (overfitting): memorizó particularidades del conjunto de entrenamiento en vez de aprender patrones transferibles.
- C) Submuestreo deliberado de prueba.
- D) Cifrado automático de salida.

- **Respuesta correcta:** **B**
- **Justificación:** El sobreajuste sucede cuando el modelo se adapta demasiado al ruido de los datos de entrenamiento y pierde capacidad de generalizar ante ejemplos inéditos.

### Pregunta 9
¿Por qué es esencial separar un conjunto de datos de prueba (test) que el modelo nunca haya visto durante el entrenamiento?
- A) Para reducir el espacio en disco duro.
- B) Porque los modelos se bloquean si reciben todos los datos juntos.
- C) Para evaluar objetivamente si el modelo realmente generaliza ante casos nuevos y no solo memorizó las respuestas.
- D) Para eliminar la necesidad de revisar sesgos en el conjunto original.

- **Respuesta correcta:** **C**
- **Justificación:** Evaluar sobre datos nunca vistos permite medir el desempeño real del modelo en escenarios semejantes a su uso práctico.

### Pregunta 10
Un algoritmo de selección de personal entrenado exclusivamente con contrataciones históricas de un solo perfil rechaza sistemáticamente a candidatas calificadas. ¿Dónde se origina principalmente este sesgo?
- A) En el tamaño de fuente de la interfaz web.
- B) En la ausencia de tarjetas de sonido en el equipo.
- C) En el sesgo histórico y de representación contenido en los datos de entrenamiento.
- D) En la velocidad de conexión a internet del servidor.

- **Respuesta correcta:** **C**
- **Justificación:** Cuando los datos históricos reflejan desigualdades o subrepresentación, el modelo aprende y reproduce esos patrones si no se auditan y corrigen.

---

## F. Cierre

### Síntesis
En el Módulo 2 descubriste el motor técnico que sostiene a la inteligencia artificial: los **datos** aportan la materia prima (estructurada o no estructurada), los **algoritmos** definen el procedimiento para aprender patrones reduciendo el error, y los **modelos** almacenan en parámetros numéricos lo aprendido para operar en fase de inferencia. También comprendiste que la calidad real de un sistema se mide por su capacidad de **generalización**, evitando tanto el **sobreajuste** como los **sesgos** heredados de datos incompletos o desiguales.

### Conceptos clave
- Datos estructurados y no estructurados
- Calidad y preparación de datos
- Algoritmo vs. modelo
- Parámetros (pesos) y función de pérdida
- Entrenamiento e inferencia
- Generalización, sobreajuste (*overfitting*) y subajuste (*underfitting*)
- Sesgo de datos y representatividad

### Qué debe dominar el estudiante antes de avanzar
Antes de iniciar el Módulo 3, asegúrate de poder:
- Explicar por qué "basura entra, basura sale" afecta directamente a cualquier herramienta de IA.
- Distinguir con tus palabras la diferencia entre algoritmo y modelo.
- Reconocer un ejemplo de sobreajuste y un ejemplo de sesgo por datos poco representativos.

### Actividad breve de reflexión (5 minutos)
Piensa en una aplicación que recomiende contenido (videos, noticias o música) que uses frecuentemente. Escribe 3 líneas respondiendo: *¿Qué tipo de datos crees que recopila tu interacción diaria y qué sesgos o burbujas podría generar si solo te muestra más de lo mismo?*

### Referencias utilizadas
- Google for Developers (s.f.). *Machine Learning Crash Course*. `https://developers.google.com/machine-learning/crash-course` (Consultado: 2026-12-26).
- NIST (2023). *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*. `https://doi.org/10.6028/NIST.AI.100-1` (Consultado: 2026-12-26).
- UNESCO (2021). *Recommendation on the Ethics of Artificial Intelligence*. `https://digitallibrary.un.org/record/4062376` (Consultado: 2026-12-26).
- University of Helsinki & MinnaLearn (s.f.). *Elements of AI (Part 1: Introduction to AI)*. `https://www.elementsofai.com/` (Consultado: 2026-12-26).
