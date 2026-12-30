# AULEVORA — Academia Digital — PRIMERA COLECCIÓN ACADÉMICA

---

# MÓDULO 3: Creación de imágenes y personajes
**Curso:** Creación de Videos con Inteligencia Artificial (`AU-AV-101`) | **Nivel:** AULEVORA 01 STARTER | **Escuela:** AULEVORA Media & Production · AI & Technology

---

## A. Identificación

- **Número y nombre del módulo:** Módulo 3 — Creación de imágenes y personajes.
- **Duración total:** 2 horas (120 minutos).
  - Lección 3.1: 30 minutos.
  - Lección 3.2: 30 minutos.
  - Lección 3.3: 25 minutos.
  - Actividad práctica: 20 minutos.
  - Evaluación del módulo: 15 minutos.
- **Objetivo particular:** Diseñar personajes con identidad visual estable, construir escenarios coherentes con dirección artística definida y producir fotogramas clave (*keyframes*) consistentes entre escenas mediante descripciones estructuradas y referencias visuales.
- **Resultados de aprendizaje del módulo:**
  1. Construir una ficha descriptiva de personaje ("biblia visual") con rasgos inconfundibles y repetibles que reduzcan variaciones entre imágenes.
  2. Redactar instrucciones estructuradas para escenarios y ambientes manteniendo coherencia cromática, luminosa y de estilo artístico.
  3. Aplicar el flujo *image-first* (imagen primero, video después) y criterios de revisión crítica para mantener consistencia visual entre escenas y manejar limitaciones actuales de la IA.

---

## B. Introducción

Uno de los mayores retos de crear videos con inteligencia artificial es lograr que el espectador reconozca al mismo personaje y el mismo universo del segundo 1 al segundo 45. Si intentas generar video directamente desde texto sin haber definido primero cómo lucen tus personajes y escenarios, cada clip suele "reinventar" rostros, ropa, colores y estilo artístico.

Por eso, en producción audiovisual asistida por IA existe un principio transferible muy eficaz llamado **flujo *image-first* (imagen primero)**: primero diseñas y apruebas **fotogramas clave (*keyframes*)** como imágenes estáticas —donde es más rápido, barato y controlado iterar— y solo cuando tu universo visual es coherente pasas a darles movimiento en el Módulo 4.

**Importancia del módulo:** Dominar el diseño de personajes, la dirección artística y la consistencia visual convierte tus ideas en un mundo creíble, sin importar qué plataforma generativa utilices hoy o dentro de dos años.

**Relación curricular:**
- **Módulo anterior:** En el **Módulo 2** escribiste tu guion a dos columnas y dibujaste tu storyboard de 6 planos.
- **Módulo siguiente:** En el **Módulo 4** animarás estos fotogramas clave o dirigirás secuencias de video en movimiento, controlando cámara, iluminación y detección de artefactos.

---

## C. Lecciones desarrolladas

### Lección 3.1: Diseño de personajes con rasgos claros y repetibles

#### 1. Título
Diseño de personajes con rasgos claros y repetibles

#### 2. Objetivo
Crear una ficha descriptiva estructurada ("biblia de personaje") que facilite mantener la identidad visual de un protagonista a lo largo de varias escenas.

#### 3. Explicación conceptual completa
Los modelos de generación de imágenes no "recuerdan" automáticamente a un personaje por su nombre propio. Si en una escena escribes *"Sofía leyendo un libro"* y en otra escribes *"Sofía caminando por el parque"*, el sistema generará a dos personas completamente distintas porque la palabra "Sofía" no le describe rasgos visuales concretos.

*Analogía práctica:* Imagina que le pides a tres ilustradores diferentes que dibujen a tu protagonista sin mostrarles ningún boceto, solo diciéndoles "dibuja a un joven amable". Cada ilustrador hará alguien distinto. En cambio, si les entregas una **hoja de personaje** con edad aproximada, peinado específico, color de prenda distintiva y un accesorio fijo, los tres dibujos se parecerán mucho más.

#### 4. Desarrollo de los conceptos principales

##### Los 5 anclajes visuales de un personaje memorable y consistente
Para reducir cambios inesperados entre escenas, define siempre un **bloque de texto reutilizable** (descripción fija del personaje) que copiarás igual en cada escena donde aparezca:
1. **Rango de edad y rasgos faciales claros:** Por ejemplo, *"mujer mexicana de unos 30 años, rostro expresivo, cejas pobladas, ojos café oscuros, piel morena clara"*.
2. **Cabello inconfundible:** Un corte o peinado fácil de describir y reproducir (*"cabello castaño ondulado recogido en coleta baja"* funciona mejor que *"cabello largo con mechas complejas"*).
3. **Vestuario simple con color ancla:** Elige una prenda principal limpia y de color sólido distintivo (*"chaqueta de mezclilla verde oliva sobre camiseta blanca lisa"*). Evita estampados complejos, letras o logotipos en la ropa porque la IA suele distorsionarlos.
4. **Un accesorio distintivo (opcional):** Por ejemplo, *"lentes redondos de armazón delgado"* o *"bufanda ocre"*. Un solo elemento característico ayuda mucho al espectador a reconocer al personaje al instante.
5. **Estilo de representación fijo:** Indica siempre si es *fotografía natural realista*, *ilustración digital 2D plana*, *estilo animación estilizada*, etc., usando exactamente los mismos términos en todas las escenas.

##### Ejemplo de bloque reutilizable (Prompt-to-Scene)
- **Bloque fijo de personaje (copiar sin cambios):**
  > *"Hombre latinoamericano de 35 años, barba corta recortada, cabello negro rizado corto, lentes de armazón oscuro, delantal de lona color arena sobre camisa azul marino remangada, fotografía natural estilo documental con grano sutil."*
- **Escena A (moliendo café):** `[Bloque fijo de personaje]` + *"inclinado sobre un molino de café en una barra de madera, plano medio, luz cálida de mañana entrando por ventana lateral."*
- **Escena B (sirviendo taza):** `[Bloque fijo de personaje]` + *"sonriendo ligeramente mientras coloca una taza blanca sobre una mesa de madera, primer plano medio, misma luz cálida de mañana."*


#### Profundización aplicada: Ficha maestra de personaje para una miniserie de cuatro capítulos

Un realizador diseñó una protagonista anciana relojera para cuatro capítulos breves. Al principio la describió solo como "mujer mayor amable con lentes" y en cada escena aparecía con distinta edad, cabello, ropa y rasgos faciales. Rediseñó el personaje con cinco anclas visuales exactas e inconfundibles: cabello plateado recogido en chongo bajo con peineta ámbar, gafas redondas finas de latón, chaleco tejido azul petróleo sobre camisa crema y lupa de relojero colgando al cuello. Gracias a esos rasgos claros y repetibles, la audiencia la reconoció en cada plano independientemente del ángulo o la luz.

#### Matriz comparativa y criterios de decisión: Rasgos ambiguos frente a diseño repetible de personajes IA

Los modelos visuales retienen mucho mejor siluetas claras y accesorios distintivos que adjetivos psicológicos vagos:

| Capa del personaje | Descripción inestable | Descripción ancla repetible |
| :--- | :--- | :--- |
| Fisonomía | "Joven simpático normal" | Edad aproximada, corte de pelo exacto, tono de piel y rasgo claro |
| Vestuario | "Ropa casual bonita" | Prenda principal, color exacto y 1 accesorio icónico fijo |
| Expresión y postura | Cambiada junto a todo el prompt | Separada al final del bloque fijo para variar sin deformar identidad |

#### Análisis paso a paso en la práctica: Creación de una hoja de personaje consistente en cuatro pasos

1. **Elegir 3 a 5 rasgos ancla memorables:** evita sobrecargar con diez accesorios pequeños que el modelo olvidará o deformará.
2. **Generar retratos base en fondo neutro:** produce vista frontal, tres cuartos y cuerpo entero con luz uniforme.
3. **Bloquear paleta propia del personaje:** asegura que su vestuario contraste con los colores dominantes de tus escenarios.
4. **Guardar bloque textual exacto + imágenes de referencia** en una carpeta dedicada del proyecto.

#### Reflexión guiada y autochequeo

Tu personaje cambia de color de chamarra y edad cada vez que cambias de escena en el generador. ¿Qué dos ajustes concretos debes hacer en tu flujo de trabajo para estabilizarlo?

**Análisis guiado:** Primero, fija un bloque textual idéntico e inmutable al inicio del prompt con edad, fisonomía y color/tipo exacto de chamarra; segundo, utiliza las funciones de imagen de referencia de personaje o *keyframe* inicial consistente en lugar de generar cada escena únicamente desde texto libre.

#### 5. Errores frecuentes o confusiones
- **Cambiar los adjetivos del personaje en cada escena:** Si en la escena 1 dices *"joven universitario"* y en la escena 2 dices *"adulto profesionista"*, cambiará su edad y apariencia.
- **Describir ropa llena de patrones, cuadros pequeños o textos:** Produce parpadeos y deformaciones difíciles de corregir al pasar a video.
- **Usar rasgos de personas reales sin consentimiento:** Además de ser una falta ética, las plataformas suelen restringir la generación de rostros de personas identificables.

#### 6. Resumen de ideas esenciales
- Los generadores necesitan **anclajes visuales explícitos**, no solo nombres propios.
- Construye un **bloque fijo de personaje** (edad/rasgos, cabello, prenda de color sólido, accesorio simple y estilo visual) y reutilízalo de forma idéntica en cada escena.
- La sencillez en vestuario y accesorios aumenta notablemente la consistencia.

---

### Lección 3.2: Construcción de ambientes, escenarios y dirección artística

#### 1. Título
Construcción de ambientes, escenarios y dirección artística

#### 2. Objetivo
Definir escenarios, iluminación y paleta cromática con una fórmula estructurada de dirección artística para que todas las imágenes de un proyecto pertenezcan al mismo universo estético.

#### 3. Explicación conceptual completa
La **dirección artística** es el conjunto de decisiones conscientes sobre cómo se ve el mundo de tu video: sus colores dominantes, la textura de los materiales, la iluminación, el nivel de detalle del fondo y el estilo visual general.

Cuando una persona genera imágenes sin dirección artística, termina mezclando una escena fotorrealista ultra nítida, otra con aspecto de videojuego brillante y otra que parece acuarela. Aunque cada imagen sea bonita por separado, juntas pierden credibilidad.

#### 4. Desarrollo de los conceptos principales

##### Fórmula transferible de 6 capas para describir cualquier escena (*Prompt-to-Scene*)
Esta estructura funciona de forma consistente en prácticamente cualquier herramienta de generación de imagen actual o futura:

1. **Encuadre y ángulo:** *Plano general / Plano medio / Primer plano / Plano detalle; cámara a nivel de los ojos.*
2. **Sujeto y acción concreta:** *Quién o qué protagoniza el cuadro y qué está haciendo en ese instante.*
3. **Escenario y objetos clave:** *Dónde ocurre y qué 2 o 3 elementos visibles contextualizan el lugar (sin saturar).*
4. **Iluminación y hora del día:** *Luz natural suave de mañana por ventana izquierda, luz dorada de atardecer, iluminación nocturna cálida de lámpara de escritorio.*
5. **Paleta de colores y atmósfera:** *Tonos cálidos madera, crema y verde oliva; ambiente sereno y cotidiano.*
6. **Estilo visual y relación de aspecto:** *Fotografía natural realista / Ilustración digital cálida; relación de aspecto 9:16 (o 16:9), fondo suavemente desenfocado.*

##### Ejemplo comparativo: instrucción vaga vs. dirección artística clara
- **Instrucción vaga:** *"Una biblioteca bonita con un estudiante estudiando"*.
  - *Problema:* El modelo decide al azar la iluminación, el estilo (¿foto? ¿anime? ¿3D?), la época y la composición; difícil de empatar con el resto del video.
- **Instrucción con dirección artística (6 capas):**
  > *"Plano medio a nivel de los ojos (1). Estudiante universitaria de 22 años con cabello castaño corto y suéter terracota tomando notas en una libreta abierta (2). Mesa de madera clara junto a un ventanal con estanterías de libros desenfocadas al fondo (3). Luz natural suave de tarde entrando desde la derecha (4). Paleta cálida de tonos terracota, crema y madera (5). Fotografía cinematográfica natural, enfoque nítido en el sujeto, sin texto visible, formato 16:9 (6)."*

##### Coherencia cromática y "respiro visual"
- Elige **2 o 3 colores principales** para todo tu video (por ejemplo: azul petróleo + ámbar cálido + blanco hueso) y menciónalos de forma consistente en tus escenas.
- Deja **espacio limpio o fondo ligeramente desenfocado** donde luego irán tus subtítulos o títulos en el editor.


#### Profundización aplicada: Biblia de dirección de arte para un taller mecánico futurista coherente

Para un cortometraje de 60 segundos ambientado en un taller de reparación de drones en Monterrey, la directora definió una biblia de arte mínima antes de generar un solo fondo: paleta estricta (acero azulado frío en sombras, luz de trabajo ámbar cálida en la mesa y rojo oxidado solo como acento), textura cinematográfica con grano sutil de 35 mm, iluminación lateral de ventana industrial y fondo moderadamente desenfocado. Cada plano nuevo parecía rodado el mismo día por el mismo director de fotografía.

#### Matriz comparativa y criterios de decisión: Escenarios improvisados frente a dirección artística unificada

La dirección de arte unifica todos los planos de una película aunque provengan de decenas de generaciones separadas:

| Elemento de dirección artística | Sin guía visual | Con guía de escenario y atmósfera |
| :--- | :--- | :--- |
| Paleta cromática | Cada clip usa colores al azar | Esquema coherente de 2 tonos base + 1 acento narrativo |
| Iluminación y hora del día | Mezcla sol duro, neón y nublado en una misma escena | Dirección de luz, hora y temperatura de color constantes |
| Estilo visual y lente | Alterna anime, 3D brillante y foto cruda | Un único lenguaje visual y óptica coherente en toda la obra |

#### Análisis paso a paso en la práctica: Definición de atmósfera y escenarios en cuatro pasos

1. **Crear un tablero de 4 a 6 imágenes guía (moodboard):** alinea luz, color y textura antes de producir.
2. **Establecer la geografía básica del escenario:** recuerda dónde está la ventana, la puerta y la luz principal para no invertirlas entre planos.
3. **Generar planos limpios del escenario vacío** como base de continuidad espacial antes de animar acciones complejas.
4. **Cuidar separación figura-fondo:** mantén el fondo menos contrastado que el protagonista para no distraer la mirada.

#### Reflexión guiada y autochequeo

En un mismo cortometraje de un minuto mezclas un plano en estilo acuarela, el siguiente en fotografía hiperrealista y el tercero en 3D plástico sin justificación narrativa. ¿Cómo afecta esto a la inmersión del espectador?

**Análisis guiado:** Rompe la unidad estética y delata que las imágenes fueron generadas sin criterio de dirección artística, sacando al espectador de la historia. La coherencia de textura, óptica y color es la firma invisible del acabado profesional.

#### 5. Errores frecuentes o confusiones
- **Mezclar palabras contradictorias de estilo:** Pedir al mismo tiempo *"fotorrealismo documental, estilo caricatura 3D, hiperdetallado, minimalista y pintura al óleo"* genera resultados confusos.
- **Sobrecargar el fondo con veinte objetos:** Cuantos más elementos pequeños metas en el fondo, mayor probabilidad de que se deformen o distraigan del sujeto principal.
- **Ignorar la dirección de la luz:** Cambiar bruscamente de sombras duras a luz plana entre planos rompe la sensación de continuidad.

#### 6. Resumen de ideas esenciales
- La **dirección artística** unifica estilo visual, paleta cromática, texturas e iluminación a lo largo de todo el video.
- Aplicar la **fórmula de 6 capas** (Encuadre + Sujeto/Acción + Escenario + Iluminación + Paleta + Estilo/Formato) produce resultados mucho más controlables.
- Menos ruido visual en el fondo mejora tanto la estética como la estabilidad al animar el clip después.

---

### Lección 3.3: Referencias visuales, *keyframes* y consistencia entre escenas

#### 1. Título
Referencias visuales, *keyframes* y consistencia entre escenas

#### 2. Objetivo
Aplicar estrategias prácticas de referencias visuales y fotogramas clave (*keyframes*) para mejorar la consistencia entre planos y resolver con criterio humano los límites actuales de las herramientas generativas.

#### 3. Explicación conceptual completa
Incluso con un bloque de texto excelente, los generadores de imágenes tienen un componente probabilístico: cada intento produce variaciones. Para acercar los planos entre sí sin depender de funciones exclusivas de un solo software de pago, los creadores combinan **técnicas de referencia visual** con **decisiones inteligentes de dirección y encuadre**.

#### 4. Desarrollo de los conceptos principales

##### El método *Image-First* (Fotogramas clave o *Keyframes*)
En lugar de saltar directo al video, genera primero **una imagen estática aprobada por cada plano** de tu storyboard:
1. Genera la **imagen maestra del personaje y estilo** (tu referencia visual principal).
2. Genera el resto de los fotogramas clave manteniendo el mismo bloque de estilo, paleta e iluminación.
3. Si tu herramienta ofrece funciones como **imagen de referencia** (de personaje o de estilo) o control de **semilla (*seed*)**, úsalas para anclar la apariencia; ten presente que algunas de estas opciones varían entre capas gratuitas y planes de pago, por lo que nunca debes depender únicamente de un botón propietario.

##### Trucos transferibles de dirección para disimular variaciones inevitables
Cuando el rostro o las manos varían ligeramente entre una imagen y otra —algo común incluso en modelos avanzados—, la dirección audiovisual clásica te da soluciones inmediatas:
- **Alternar planos abiertos, medios y planos detalle:** Si el Plano 1 muestra al personaje de frente (Plano medio), el Plano 2 puede ser un **Plano detalle** de sus manos sobre el objeto y el Plano 3 un **Plano general** de espalda o perfil mirando el escenario. El cerebro conecta la narrativa por la ropa, la luz y el ambiente sin detectar microvariaciones faciales.
- **Usar la hoja de referencia visual (*moodboard*):** Guarda tus imágenes aprobadas en una sola carpeta y compáralas lado a lado antes de pasar al Módulo 4. Si una imagen se ve demasiado distinta en color o estilo, descártala o ajústala en esta etapa.
- **Revisar errores típicos antes de animar:** Comprueba dedos y manos, simetría de lentes o accesorios, objetos flotando y ausencia de texto deformado. **Regla de oro:** si un fotograma clave ya tiene un error evidente en imagen fija, ese error empeorará al generar video en movimiento.

#### 5. Ejemplo concreto: diagnóstico y rescate de una serie de 3 fotogramas
- **Situación:** Un estudiante genera 3 fotogramas para su cápsula sobre lectura nocturna:
  - *Keyframe 1:* Joven con suéter gris en dormitorio cálido (muy bueno).
  - *Keyframe 2:* Mano dejando celular sobre mesa de madera (muy bueno, mismo tono cálido).
  - *Keyframe 3:* Misma persona leyendo, pero apareció con chamarra roja, luz blanca fría y seis dedos sosteniendo el libro.
- **Solución profesional:** No animar el *Keyframe 3*. Se regenera reforzando el bloque fijo (*"mismo suéter gris, lámpara de luz cálida, plano detalle de páginas abriéndose y taza de té en mesa de madera"*) o encuadrando más cerrado en el libro y las manos en postura natural hasta lograr coherencia con los dos primeros.


#### Profundización aplicada: Uso de keyframes de inicio y fin para enlazar dos planos sin saltos

Un realizador quería mostrar la transición de una taza humeante sobre un escritorio hacia el personaje mirando por la ventana. Generando desde texto puro, cada clip inventaba una habitación distinta. Al trabajar con *keyframes* (fotogramas clave de imagen fija cuidadosamente curados y editados previamente) como imagen de inicio —y en plataformas compatibles, imagen de inicio y cierre—, controló exactamente la posición del personaje, el vestuario, la luz y los objetos de la habitación antes de animar, eliminando el 85 % de las incoherencias entre cortes.

#### Matriz comparativa y criterios de decisión: Generación directa texto-a-video frente a flujo imagen-clave (keyframe) a video

Trabajar primero con fotogramas fijos controlados es el estándar profesional para mantener continuidad real:

| Dimensión | Texto a video directo | Fotograma clave (*keyframe*) a video |
| :--- | :--- | :--- |
| Control de composición y rostro | Bajo a medio (impredecible) | Muy alto: apruebas luz, encuadre y rostro antes de animar |
| Costo de iteración | Alto en tiempo y créditos de video | Bajo: iterar imágenes fijas es mucho más rápido y económico |
| Continuidad entre escenas | Difícil de sostener en secuencias largas | Alta al encadenar el último fotograma limpio o referencias comunes |

#### Análisis paso a paso en la práctica: Flujo de trabajo basado en keyframes en cuatro pasos

1. **Generar y aprobar todos los fotogramas clave fijos primero:** arma una secuencia estática (*animatic*) en tu editor para comprobar continuidad antes de animar.
2. **Retocar defectos en imagen fija:** corrige pequeños errores de manos, ojos o texto en un editor de imagen antes de pasar a video.
3. **Animar con instrucciones enfocadas únicamente en movimiento:** como la imagen ya define sujeto y estilo, el prompt de video debe describir solo qué se mueve y cómo se mueve la cámara.
4. **Extraer el último fotograma estable cuando necesites continuar la toma** sin saltar de escenario.

#### Reflexión guiada y autochequeo

Cuando animas a partir de un fotograma clave (*image-to-video*), vuelves a escribir 90 palabras describiendo todo el escenario y la ropa pero apenas mencionas el movimiento deseado. ¿Por qué conviene invertir esa prioridad?

**Análisis guiado:** Porque el modelo ya recibe toda la información visual estática desde la imagen clave; repetir descripciones visuales extensas puede provocar cambios indeseados de apariencia, mientras que concentrar el prompt en acciones físicas concretas y trayectoria de cámara produce movimiento limpio y fiel al fotograma base.

#### 6. Errores frecuentes o confusiones
- **Intentar "arreglar en video" una imagen fija defectuosa:** El generador de video amplifica anomalías previas en lugar de corregirlas.
- **Aprobar imágenes sueltas sin verlas juntas:** Dos imágenes pueden gustarte por separado, pero al colocarlas una junto a otra notas que no comparten iluminación ni estilo.
- **Esperar clonación fotográfica idéntica al 100 % en cada ángulo en capas gratuitas:** La consistencia profesional con IA es una combinación de buenas referencias, selección exigente y montaje inteligente de planos.

#### 7. Resumen de ideas esenciales
- El flujo **image-first** (aprobar *keyframes* antes de animar) ahorra tiempo y aumenta el control creativo.
- Combina bloques descriptivos fijos, imágenes de referencia (cuando la herramienta las ofrezca) y comparación visual lado a lado.
- Alternar planos con **planos detalle y perfiles** es una técnica cinematográfica honesta y eficaz para reforzar la continuidad.

---

## D. Actividad práctica

- **Nombre:** Hoja de Dirección de Arte y Producción de 3 Fotogramas Clave (*Keyframes*) Consistentes.
- **Propósito:** Crear la identidad visual de la evaluación final y generar (o estructurar con referencias visuales) un personaje base y al menos 3 fotogramas clave coherentes entre sí.
- **Materiales necesarios (gratuitos):** Documento de texto + cualquier generador de imágenes con capa gratuita vigente (o, si no tienes acceso en ese momento, un banco de imágenes con licencia libre verificada para armar tu *moodboard* + prompts estructurados completos).
- **Instrucciones paso a paso (20 minutos):**
  1. Redacta tu **Hoja de Dirección de Arte** en media página:
     - Estilo visual único (ej. fotografía natural cálida, ilustración 2D editorial, etc.).
     - Paleta de 3 colores dominantes.
     - Iluminación base y hora del día.
     - **Bloque fijo de personaje** (o elemento protagonista) usando los 5 anclajes de la Lección 3.1.
  2. Elige **3 planos distintos** de tu storyboard del Módulo 2 (idealmente combinando 1 Plano general/medio, 1 Primer plano y 1 Plano detalle).
  3. Escribe el *prompt* estructurado en **6 capas** para cada uno de esos 3 planos respetando exactamente tu relación de aspecto (`9:16` o `16:9`) y copiando el mismo bloque de estilo y personaje.
  4. Genera las 3 imágenes (usando una capa gratuita de generación de imágenes) y colócalas lado a lado en un documento o carpeta.
  5. Realiza una **inspección de consistencia**: anota brevemente qué coincidió bien (luz, paleta, vestuario) y qué detalle corregiste o regeneraste (manos, encuadre, fondo o texto no deseado).
- **Producto esperado:** Hoja de Dirección de Arte + los 3 *prompts* en 6 capas + las 3 imágenes (*keyframes*) revisadas lado a lado con nota de control de calidad.
- **Criterios de revisión (6 puntos):**
  - Bloque fijo de personaje y dirección artística claros, sin contradicciones de estilo (2 pts).
  - Uso completo de las 6 capas en los 3 *prompts* y correspondencia con el formato elegido (2 pts).
  - Coherencia visual entre los 3 fotogramas clave y registro honesto de revisión de artefactos (2 pts).

---

## E. Evaluación del módulo

Responde las siguientes 10 preguntas seleccionando una sola opción (A, B, C o D).

### Pregunta 1
¿Por qué escribir únicamente el nombre propio de un personaje (por ejemplo, *"Elena caminando"*) en distintas instrucciones no garantiza consistencia visual en un generador de imágenes?
- A) Porque los modelos solo entienden nombres en inglés.
- B) Porque las imágenes no pueden incluir personas.
- C) Porque los nombres propios están bloqueados en los editores de video.
- D) Porque el modelo no asocia automáticamente un nombre propio con rasgos fijos; requiere anclajes visuales explícitos (edad, cabello, vestuario simple, paleta y estilo) repetidos de forma consistente.

- **Respuesta correcta:** **D**
- **Justificación:** Un bloque descriptivo fijo con rasgos claros, prenda distintiva de color sólido y estilo constante guía al modelo hacia resultados coherentes entre escenas.

### Pregunta 2
¿Cuál de las siguientes descripciones aplica mejor la dirección artística y la fórmula de 6 capas para una escena coherente?
- A) *"Un lugar genial estilo anime hiperrealista 3D acuarela con muchas cosas pasando"*.
- B) *"Plano medio a nivel de ojos; artesano de 40 años con delantal beige lijando una pieza de madera en taller luminoso; luz natural lateral de mañana; paleta cálida madera y crema; fotografía documental realista, formato 9:16"*.
- C) *"Haz una foto bonita de madera"*.
- D) *"Video completo de cinco minutos con logotipos pequeños en la camisa y texto largo en el fondo"*.

- **Respuesta correcta:** **B**
- **Justificación:** Incluye encuadre, sujeto y acción concreta, escenario, iluminación, paleta cromática y estilo/formato sin contradicciones.

### Pregunta 3
¿En qué consiste el enfoque *image-first* (imagen primero) en la producción de videos asistidos por IA?
- A) En publicar únicamente fotografías sin sonido ni edición.
- B) En evitar usar cualquier tipo de guion o storyboard.
- C) En diseñar y aprobar primero fotogramas clave (*keyframes*) coherentes en estilo, personaje y luz antes de generar movimiento o animarlos en la etapa de video.
- D) En agregar música antes de saber de qué trata el video.

- **Respuesta correcta:** **C**
- **Justificación:** Iterar y aprobar imágenes estáticas clave es más rápido y controlado; una vez asegurada la coherencia visual, sirven como base sólida para el movimiento.

### Pregunta 4
Detectas que uno de tus fotogramas clave tiene seis dedos y un objeto distorsionado, aunque el resto de la imagen luce bien. ¿Cuál es la acción más recomendable antes de pasar a la generación de video?
- A) Corregir o regenerar ese fotograma clave (o ajustar el encuadre) antes de animarlo, porque los errores en imagen fija suelen empeorar al convertirse en video.
- B) Animarlo de inmediato esperando que el modelo de video repare automáticamente la mano.
- C) Exportar el video en menor resolución para que nadie note ningún detalle.
- D) Eliminar las demás imágenes que sí estaban correctas.

- **Respuesta correcta:** **A**
- **Justificación:** Los artefactos visibles en un fotograma base tienden a amplificarse durante la generación de movimiento; corregirlos en la etapa de imagen ahorra trabajo y mejora la calidad final.

### Pregunta 5
¿Qué técnica audiovisual clásica ayuda a mantener la sensación de continuidad entre escenas generadas con IA cuando existen ligeras variaciones inevitables en el rostro de un personaje?
- A) Cambiar completamente de paleta cromática y de estilo artístico en cada corte.
- B) Repetir la misma toma frontal defectuosa durante treinta segundos.
- C) Quitar toda la iluminación de la escena para dejarla completamente oscura.
- D) Alternar planos donde aparece el rostro con planos detalle (manos, objetos clave) o planos generales consistentes en vestuario, luz y escenario.

- **Respuesta correcta:** **D**
- **Justificación:** Alternar escalas de plano (planos detalle, planos medios y generales) mantiene la fluidez narrativa y visual al apoyarse en vestuario, objetos y luz consistentes.

### Pregunta 6
¿Qué técnica mejora significativamente la consistencia de un mismo personaje a lo largo de varias escenas generadas con IA?
- A) Escribir únicamente «una persona feliz» en cada prompt.
- B) Cambiar los adjetivos de vestuario y estilo en cada toma.
- C) Definir una ficha descriptiva fija con rasgos repetibles (edad, peinado, vestuario y paleta específica) y apoyarse en imágenes de referencia (image-to-image / character reference).
- D) Generar todas las escenas desde cero sin guardar referencias previas.

- **Respuesta correcta:** **C**
- **Justificación:** Combinar descriptores constantes y referencias visuales ancla la identidad del personaje entre tomas.

### Pregunta 7
¿Qué elementos conviene fijar en una guía breve de dirección artística para los escenarios de un video con IA?
- A) Únicamente la duración en segundos de la música.
- B) Solo el nombre del software de edición.
- C) Palabras contradictorias como «minimalista hiperrecargado oscuro y blanco brillante».
- D) Estilo visual, paleta dominante, tipo de iluminación, época o arquitectura del entorno y nivel de detalle del fondo.

- **Respuesta correcta:** **D**
- **Justificación:** Una dirección artística definida evita que cada escena parezca pertenecer a una película diferente.

### Pregunta 8
¿Qué papel cumplen los keyframes (fotogramas clave de imagen fija de alta calidad) en un flujo moderno imagen-a-video (Image-to-Video)?
- A) Sirven como punto de partida visual controlado para animar la escena, logrando mucha mayor precisión de composición y personaje que generar directo desde texto.
- B) Eliminan la posibilidad de indicar movimiento de cámara.
- C) Solo se utilizan en fotografía impresa.
- D) Sirven exclusivamente para bajar el volumen de la música.

- **Respuesta correcta:** **A**
- **Justificación:** Separar diseño visual (imagen fija) de animación (imagen-a-video) otorga control creativo muy superior.

### Pregunta 9
¿Por qué conviene evitar descripciones demasiado recargadas con diez elementos contradictorios al diseñar un personaje o escenario?
- A) Porque los detalles claros siempre empeoran la calidad.
- B) Porque saturan la atención del modelo, provocan mezclas incoherentes y dificultan reproducir los rasgos clave en planos posteriores.
- C) Solo es un problema en videos en formato cuadrado.
- D) Porque los modelos se apagan si el prompt supera cinco palabras.

- **Respuesta correcta:** **B**
- **Justificación:** Tres a cinco rasgos visuales distintivos y consistentes se reproducen con mucha mayor fidelidad que listas caóticas.

### Pregunta 10
Si una escena necesita mostrar al mismo personaje primero en plano medio y luego en primer plano, ¿qué práctica ayuda a mantener la continuidad?
- A) Pedir un estilo visual nuevo en el segundo plano.
- B) Omitir la descripción del vestuario porque el modelo ya la adivinará.
- C) Cambiar la iluminación de noche lluviosa a mediodía soleado sin transición.
- D) Reutilizar la imagen base o hoja de personaje como referencia y conservar intactos vestuario, iluminación y fondo mientras ajustas únicamente el encuadre.

- **Respuesta correcta:** **D**
- **Justificación:** Variar solo el encuadre manteniendo constantes las variables de identidad y luz preserva la ilusión de continuidad.

---

## F. Cierre

- **Síntesis del módulo:** En este módulo aprendiste a controlar la apariencia visual de tu video antes de añadir movimiento. Ahora sabes redactar un bloque fijo de personaje, aplicar la fórmula de 6 capas de dirección artística, trabajar bajo el método *image-first* y detectar errores en tus fotogramas clave antes de pasar a video.
- **Conceptos clave:** Biblia de personaje, anclajes visuales, dirección artística, fórmula de 6 capas, paleta cromática, método *image-first*, fotogramas clave (*keyframes*), referencias visuales y control de consistencia.
- **Qué debes dominar antes de avanzar:** Tener aprobados tus fotogramas clave principales (en la proporción correcta de tu proyecto) y guardados en una carpeta organizada.
- **Actividad breve de reflexión:** Coloca tus 3 fotogramas clave en pantalla al mismo tiempo y aléjate un paso del monitor. ¿Sientes que pertenecen a la misma película o cápsula? Si uno "salta" visualmente por color o estilo, identifica exactamente qué capa (luz, paleta o estilo) necesitas ajustar.
- **Referencias utilizadas:**
  - Adobe Learn. (s. f.). *Color theory, visual consistency, and art direction basics*. https://helpx.adobe.com/creative-cloud/tutorials-explore.html
  - Google DeepMind. (s. f.). *Imagen & Veo — Generative media overview and responsible use*. https://deepmind.google/technologies/veo/
