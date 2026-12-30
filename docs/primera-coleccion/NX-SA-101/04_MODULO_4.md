# AULEVORA — Academia Digital — PRIMERA COLECCIÓN ACADÉMICA

---

# MÓDULO 4: Dirección de Arte, Hojas de Personaje y Continuidad Visual con IA
**Curso:** Creación de Series Animadas con IA para Redes Sociales (`AU-SA-101`) | **Nivel:** AULEVORA Oficial | **Escuela:** AULEVORA Media & Production

---

## A. Identificación

- **Número y nombre del módulo:** Módulo 4 — Dirección de Arte, Hojas de Personaje y Continuidad Visual con IA.
- **Duración estimada:** 2 horas (120 minutos).
- **Objetivo particular:** Aplicar principios clásicos de dirección de arte y animación a la producción visual con inteligencia artificial para construir hojas de personaje consistentes, arquitecturas de *prompts* modulares libres de deriva visual (*drift*), kits de expresiones dramáticas y flujos de control de continuidad espacial cuadro por cuadro.
- **Resultados de aprendizaje del módulo:**
  1. Traducir los principios clásicos de *Staging*, *Solid Drawing*, *Exaggeration* y *Appeal* en decisiones concretas de encuadre, silueta y legibilidad vertical (`9:16`) al trabajar con modelos generativos.
  2. Construir hojas de personaje (*Character Turnarounds*) con vista frontal, tres cuartos y perfil siguiendo las buenas prácticas de flujos tipo **Runway Gen-4 References** (resolución mínima de 1024 px en el lado más corto, fondo neutro, luz uniforme, sin obstrucciones y etiquetado con `@`).
  3. Diseñar una arquitectura de *prompts* modulares que separe el Bloque Fijo (estilo, paleta, identidad y locación) del Bloque Variable (acción, encuadre y emoción) para minimizar la deriva visual entre escenas y episodios.
  4. Organizar un kit de expresiones teatrales reutilizables y auditar cada imagen fija mediante el eje de mirada, la regla de los 180° y listas de verificación cuadro por cuadro antes de animar.

---

## B. Introducción

Escribir un gran guion episódico pierde la mitad de su impacto cuando la apariencia de los personajes muta en cada toma. Seguramente has visto micro-series con IA donde el protagonista aparece como caricatura 3D brillante en el plano 1, cambia a ilustración plástica semi-realista en el plano 3, pierde sus gafas en el plano 5 y mira hacia la misma esquina que su interlocutor durante toda la discusión. Ese ruido visual le avisa de inmediato al cerebro del espectador que está viendo clips desconectados en lugar de una serie cuidada, rompiendo la magia narrativa que tanto esfuerzo costó construir en el texto.

En la animación tradicional, los estudios no resolvieron este problema pidiendo suerte al dibujante en cada fotograma: lo resolvieron con **dirección de arte, hojas de modelo (*model sheets*), reglas de puesta en escena y revisión estricta de continuidad**. Cuando incorporamos herramientas generativas modernas —como flujos de referencia visual tipo Runway Gen-4 o modelos de generación y video como Google DeepMind Veo—, esas mismas disciplinas clásicas no se vuelven obsoletas; al contrario, se transforman en tu ventaja competitiva más fuerte. La inteligencia artificial ejecuta a gran velocidad, pero quien dirige el encuadre, el volumen, la mirada y la fidelidad visual eres tú.

**Importancia del módulo:** Aquí conviertes las fichas de texto de tu biblia (Módulo 2) y los planos dramáticos de tus guiones (Módulo 3) en un **sistema visual estable y reutilizable**. Invertir una tarde en producir hojas de personaje limpias, bloques fijos de *prompt* probados y kits de expresiones confiables ahorra docenas de regeneraciones fallidas, protege la coherencia entre el capítulo 1 y el capítulo 6, y prepara fotogramas impecables para el movimiento y el *lip-sync* que abordarás a continuación.

**Relación curricular:**
- **Módulo anterior:** En el **Módulo 3** aprendiste a estructurar micro-episodios de 40 a 65 segundos, diálogos económicos con acotaciones de gesto y una escaleta completa de mini-temporada de seis capítulos.
- **Módulo siguiente:** En el **Módulo 5** tomarás estos fotogramas consistentes y kits de expresión para darles voz diferenciada, sincronización labial (*lip-sync*), micro-gestos en imagen-a-video y ritmo dramático de telenovela.

---

## C. Temas desarrollados

### Lección 4.1: Principios clásicos de animación aplicados a IA: *Staging*, *Solid Drawing*, *Exaggeration* y *Appeal*

#### 1. Título
Cuatro principios clásicos de animación (*Staging*, *Solid Drawing*, *Exaggeration* y *Appeal*) traducidos a la dirección de arte con IA

#### 2. Objetivo
Aplicar criterios clásicos documentados en *The Illusion of Life* (Thomas y Johnston) para evaluar y dirigir la puesta en escena, la tridimensionalidad, la expresividad y el carisma de cada imagen generada en formato vertical `9:16`.

#### 3. Explicación conceptual completa
En 1981, los animadores de Disney Frank Thomas y Ollie Johnston sistematizaron en *The Illusion of Life* los doce principios que permiten que un dibujo parezca vivo, creíble y emocionante. Aunque varios de esos principios nacieron pensando en el dibujo en papel fotograma a fotograma (como el arco temporal o la animación directa), **cuatro de ellos gobiernan de forma directa el éxito de una imagen fija generada con inteligencia artificial** antes incluso de convertirla en video: *Staging* (puesta en escena), *Solid Drawing* (dibujo sólido), *Exaggeration* (exageración) y *Appeal* (atractivo o carisma).

El ***Staging* (puesta en escena)** consiste en presentar una idea, acción o emoción de forma tan clara e inconfundible que el espectador la capte en una fracción de segundo. En una pantalla vertical de teléfono móvil, el *Staging* exige eliminar el desorden visual detrás del rostro del personaje, reservar espacio limpio para los subtítulos en el tercio inferior y cuidar el contraste entre la figura principal y el fondo (por ejemplo, que **Fresa Valentina**, roja brillante, no esté pegada a una cortina roja idéntica que la camufle). Un encuadre limpio vale más que mil detalles decorativos innecesarios.

El ***Solid Drawing* (dibujo sólido)** garantiza que el personaje posea peso, volumen tridimensional y anatomía coherente sin importar desde qué ángulo se observe. Aunque los generadores actuales son excelentes creando texturas vistosas, frecuentemente cometen errores de solidez: un ojo más abajo que otro en vista tres cuartos, un accesorio que flota separado de la cabeza o unas gafas cuyas varillas no se apoyan en ningún lado. Exigir y verificar *Solid Drawing* impide que la serie se sienta «derretida» o plana al pasar de un ángulo a otro.

Por su parte, la ***Exaggeration* (exageración)** no significa deformar el personaje sin sentido, sino **amplificar la esencia de la emoción o la postura** para que resulte legible en milisegundos en una pantalla pequeña. En una frutinovela, un ceño ligeramente fruncido casi no se nota en un móvil a distancia de brazo; unas cejas inclinadas en diagonal fuerte, ojos entrecerrados con sospecha y una leve inclinación del cuerpo hacia la cámara transmiten la idea de inmediato. Finalmente, el ***Appeal* (atractivo o carisma)** se refiere a esa cualidad magnética que hace que un personaje —ya sea héroe, rival o villano cómico— resulte agradable e interesante de mirar: proporciones armónicas, siluetas memorables, contraste cromático equilibrado y una chispa de personalidad en los ojos. Un personaje sin *Appeal* se siente como un objeto de catálogo genérico.

#### 4. Desarrollo de los conceptos principales
- ***Staging* en vertical `9:16`:** Acomodar sujeto, utilería y luz para guiar el ojo en menos de un segundo hacia la emoción clave. Dejar margen superior para aire y margen inferior despejado para subtítulos de plataforma y botones de interfaz.
- ***Solid Drawing* y coherencia volumétrica:** Verificar que las luces y sombras correspondan a una sola fuente principal (por ejemplo, luz cálida entrando desde la izquierda en el Escenario A), que las extremidades tengan grosor constante y que los accesorios descansen físicamente sobre la superficie del personaje.
- ***Exaggeration* calibrada (sin caer en lo grotesco):** Llevar el gesto un paso más allá de lo realista (cejas dramáticas, postura arqueada al sospechar, gota de sudor estilizada) manteniendo siempre reconocible la anatomía base definida en la biblia.
- ***Appeal* y claridad de silueta:** Un personaje atractivo tiene una forma global fácil de leer incluso rellena de negro sólido. Un moño, una hoja inclinada, unas gafas cuadradas y una diferencia clara de altura entre **Fresa Valentina** y **Aguacate Beto** fortalecen el *Appeal* instantáneo.
- **Prioridad de lectura sobre hiperrealismo:** En comedia/melodrama breve, el exceso de poros, arrugas complejas o fondos hiperdetallados suele competir con la actuación facial y distraer del chiste. La estilización limpia gana siempre en pantalla pequeña.

| Principio clásico | Qué pregunta resuelve en IA | Síntoma cuando falla | Instrucción de dirección útil |
| :--- | :--- | :--- | :--- |
| ***Staging*** (Puesta en escena) | ¿Se entiende de inmediato quién manda y qué ocurre en el plano? | Fondo ruidoso, personaje perdido entre objetos, rostro tapado | *«Composición limpia, profundidad de campo suave, silueta clara contra fondo contrastado»* |
| ***Solid Drawing*** (Dibujo sólido) | ¿Tiene volumen real, peso y perspectiva consistente? | Gafas chuecas, brazos fusionados, sombras contradictorias | *«Volumen 3D consistente, anatomía simétrica, iluminación única desde la izquierda»* |
| ***Exaggeration*** (Exageración) | ¿La emoción se lee en menos de un segundo en el móvil? | Mirada neutra e inexpresiva incluso al gritar o acusar | *«Expresión teatral exagerada, cejas muy elevadas, inclinación dramática hacia cámara»* |
| ***Appeal*** (Atractivo / carisma) | ¿Dan ganas de volver a ver a este personaje en 6 capítulos? | Diseño plano, colores apagados o rostro sin personalidad | *«Diseño estilizado encantador, ojos expresivos con brillo de luz, paleta armónica»* |

#### 5. Ejemplo concreto
Observa cómo se transforma la misma escena del Capítulo 1 (**Fresa Valentina** sospechando de **Aguacate Beto** en la barra soleada, Escenario A) cuando se dirige sin principios clásicos frente a cuando se redacta aplicando los cuatro principios:

**Enfoque plano (sin dirección de arte):**
> *«Una fresa roja en una cocina con muchas cosas detrás, frutas, ollas, sartenes y platos, se ve un poco molesta mirando hacia adelante.»*
- **Resultado predecible:** Encuadre saturado, emoción tibia, poca profundidad, Valentina se pierde entre el desorden de la cocina.

**Enfoque dirigido con los 4 principios (*Staging*, *Solid Drawing*, *Exaggeration*, *Appeal*):**
> *«Plano medio vertical 9:16 con **Staging** limpio: Fresa Valentina ubicada en el tercio central-izquierdo sobre la barra de cocina despejada, fondo suavemente desenfocado de tono crema cálido para contrastar su color rojo vibrante (sin objetos cruzando detrás de su rostro). **Solid Drawing:** volumen 3D estilizado consistente, hoja verde inclinada y moño blanco bien asentado en la parte superior, iluminación natural cálida única entrando desde la izquierda con sombra suave hacia la derecha. **Exaggeration:** cejas fuertemente fruncidas en ángulo dramático, ojos entrecerrados con sospecha intensa, cuerpo ligeramente inclinado hacia la derecha hacia su interlocutor. **Appeal:** proporciones encantadoras, semillas sutilmente estilizadas y destello nítido en la mirada.»*

*(Nota operativa: en el prompt real se eliminan los nombres teóricos «Staging» o «Solid Drawing» y se conservan únicamente las descripciones visuales concretas que los modelos de imagen comprenden con precisión.)*

#### Profundización aplicada: Rescate estético de una serie de cocina animada en Mérida

Un estudio pequeño de dos creadores en Mérida desarrolló una frutinovela tropical protagonizada por un **Mamey** elegante, un **Chile Habanero** temperamental y una **Pitahaya** misteriosa. Sus primeras imágenes generadas tenían un acabado fotorrealista impresionante: piel brillante con gotas de agua hiperdetalladas, encimeras llenas de especias, frascos y mosaicos coloridos. Sin embargo, al montar una prueba de 40 segundos y verla en el teléfono a tamaño real, descubrieron un problema serio: el Chile Habanero se confundía visualmente con los manteles anaranjados del fondo (*Staging* deficiente) y las expresiones fotorrealistas resultaban casi imperceptibles y algo inquietantes (*Exaggeration* y *Appeal* débiles).

En lugar de cambiar de herramienta de IA, reescribieron su guía de dirección de arte usando los cuatro principios clásicos. Simplificaron el fondo a paredes lavadas en tonos pastel cálidos con desenfoque suave (*Staging*), reemplazaron las texturas hiperrealistas por un acabado 3D caricaturesco pulido tipo largometraje familiar (*Appeal*), agrandaron un 25 % los ojos y definieron cejas limpias con alto contraste (*Exaggeration*), y estandarizaron la luz cálida de ventana lateral izquierda en todas las locaciones (*Solid Drawing*). En un solo día de ajustes, sus personajes dejaron de parecer renders de supermercado para convertirse en figuras entrañables y perfectamente legibles incluso en pantallas con brillo bajo.

#### Matriz comparativa y criterios de decisión: Estética hiperrealista frente a estilización animada para `AU-SA-101`

| Criterio de arte | Hiperrealismo fotográfico | Animación estilizada (3D/2D caricatura) | Por qué conviene en micro-series |
| :--- | :--- | :--- | :--- |
| **Legibilidad emocional en móvil** | Baja: los micro-gestos realistas se pierden en pantallas pequeñas | Alta: permite ojos, bocas y cejas amplificados con naturalidad | La comedia y el melodrama viven de caras fuertes |
| **Tolerancia a imperfecciones de IA** | Muy baja: cualquier fallo pequeño genera rechazo (*valle inquietante*) | Alta: las proporciones flexibles se perdonan mejor | Reduce drásticamente el número de descartes |
| **Estabilidad entre capítulos** | Difícil: la textura de poros y reflejos varía mucho por semilla | Estable: colores planos/limpios y siluetas simples se replican mejor | Facilita continuidad a lo largo de 6 o más episodios |
| **Identidad de marca propia** | Genérica: cuesta distinguir una cuenta de otra | Alta: una paleta y estilización firme crean firma reconocible | Construye memoria visual inmediata en el *feed* |

#### Análisis paso a paso en la práctica: Checklist visual de 4 principios antes de aprobar una escena

1. **Prueba del desenfoque rápido (*Staging*):** Aleja un poco la vista o entrecierra los ojos frente a la imagen en miniatura. ¿Siguen destacándose al instante el protagonista y su dirección de mirada contra el fondo?
2. **Inspección de volumen y apoyos (*Solid Drawing*):** Revisa que los pies o base del personaje estén firmemente apoyados en la mesa o repisa, que las sombras caigan en el mismo sentido y que accesorios como gafas o moños no floten.
3. **Prueba de la lectura a un brazo (*Exaggeration*):** Mira la imagen en tu teléfono a tamaño vertical real. Si necesitas esforzarte para saber si el personaje está nervioso, burlón o furioso, intensifica la postura de cejas, boca y hombros.
4. **Filtro de carisma (*Appeal*):** Pregúntate honestamente si te gustaría ver la cara de ese personaje en seis episodios seguidos. Verifica que tenga brillo limpio en los ojos (*catchlight*), silueta reconocible y una paleta agradable.
5. **Reserva de zona segura vertical:** Confirma que la cabeza, los ojos y el gesto principal estén fuera de los bordes extremos superior e inferior donde luego aparecerán descripciones, subtítulos y botones de la plataforma.

#### Reflexión guiada y autochequeo

Generas una escena dramática donde **Uva** confiesa un secreto en el refrigerador. La imagen tiene iluminación preciosa y textura 3D impecable, pero detrás de su cabeza hay una botella morada brillante del mismo tono que su piel y sus ojos están medio entrecerrados sin fuerza. ¿Qué dos principios clásicos fallaron aquí y qué ajuste harías primero?

**Análisis guiado:** Fallaron ***Staging*** (el fondo morado brillante anula el contraste de la silueta y fusiona a Uva con el escenario) y ***Exaggeration*** (unos ojos apenas entrecerrados no comunican tensión o temor en una pantalla pequeña). El primer ajuste debe ser separar figura y fondo cambiando el área detrás de Uva a una luz fría azul-pálida suave y pedir en el *prompt* una postura encogida con ojos muy abiertos y cejas elevadas en señal de confesión ansiosa.

#### 6. Errores frecuentes o confusiones
- **Mito: «Entre más detalles, objetos y adornos ponga en el fondo, más profesional se verá la serie».** *Realidad:* El exceso de detalle compite con el rostro y sabotea el *Staging*. Los fondos de las series animadas exitosas simplifican y desenfocan todo lo que no participa en la acción.
- **Mito: «Un estilo fotorrealista con cara humana pegada a una fruta da más risa siempre».** *Realidad:* Aunque algunos clips aislados usan ese efecto de choque, en series continuas suele producir incomodidad (*valle inquietante*) y exige mucha más precisión para no romperse en *lip-sync*. La estilización limpia ofrece mayor durabilidad y *Appeal*.
- **Mito: «La exageración destruye la seriedad del melodrama».** *Realidad:* El melodrama de calidad depende de gestos nítidos y claros; la exageración controlada hace que el público lea la pena, el orgullo o la sospecha de forma instantánea.
- **Mito: «Los principios clásicos de Disney solo sirven para animadores que dibujan a mano».** *Realidad:* Son principios universales de percepción visual humana; funcionan exactamente igual para dirigir cámaras 3D, fotografía o modelos generativos.

#### 7. Resumen de ideas esenciales
- *Staging* asegura lectura inmediata del conflicto mediante contraste figura-fondo y composición vertical limpia.
- *Solid Drawing* garantiza volumen tridimensional, iluminación coherente y accesorios bien apoyados sin artefactos.
- *Exaggeration* amplifica la emoción para que sea legible en milisegundos en pantallas de teléfono móvil.
- *Appeal* dota al elenco de carisma, proporciones equilibradas y siluetas inolvidables que sostienen una temporada entera.

---

### Lección 4.2: Construcción de hojas de personaje (*Character Turnarounds*), referencias frontales y 3/4 (flujo tipo Gen-4 References)

#### 1. Título
Diseño de hojas de personaje (*turnarounds*) y flujo profesional de referencias visuales tipo Runway Gen-4

#### 2. Objetivo
Crear imágenes de referencia maestras (retrato frontal, vista tres cuartos y perfil) que cumplan los estándares técnicos de flujos generativos modernos con referencias etiquetadas para conservar la identidad de cada personaje, accesorio y locación en toda la temporada.

#### 3. Explicación conceptual completa
Describir a un personaje únicamente con texto, por muy detallados que sean los adjetivos, tiene un límite natural: las palabras «fresa roja alegre con moño blanco y ojos grandes» pueden interpretarse en decenas de diseños ligeramente distintos cada vez que el modelo arranca una generación nueva. Para cerrar esa brecha nacieron las **hojas de personaje (*character turnarounds* o *model sheets*)**, y en los últimos avances de IA generativa —como el flujo de **Runway Gen-4 References**— se volvieron el pilar técnico de la continuidad visual.

En lugar de pedirle al modelo que «imagine» de cero a Fresa Valentina en cada escena, le proporcionas **imágenes de referencia limpias y consistentes** que actúan como molde visual. De acuerdo con las buenas prácticas oficiales de **Runway Gen-4 References**, un flujo sólido aprovecha hasta **tres imágenes de referencia** simultáneas en cada generación —por ejemplo, una imagen para el **personaje**, otra para un **objeto o *prop* recurrente** (como el ticket doblado o el tupper con tapa verde) y una tercera para la **locación o escenario** (como el interior iluminado del refrigerador)— utilizando **etiquetado con `@` (*label tagging*)** dentro del *prompt* para indicar con exactitud qué elemento visual corresponde a cada referencia (`@Valentina`, `@Ticket`, `@Refri`).

Sin embargo, el poder de las referencias depende por completo de la **calidad técnica de las imágenes base**. Si subes una foto borrosa, mal recortada, con la cara tapada por una mano o con sombras duras que esconden la mitad del rostro, el modelo arrastrará o inventará esos defectos en todas las tomas siguientes. Por eso las directrices oficiales de referencia recomiendan cumplir cuatro requisitos innegociables: utilizar una **resolución mínima de 1024 px en el lado más corto** (para que ojos, bordes y accesorios tengan nitidez real), colocar al personaje sobre un **fondo limpio y neutro** (sin muebles ni colores que contaminen la paleta), aplicar **iluminación uniforme** (sin contraluz extremo ni sombras negras sobre el rostro) y asegurar **ausencia total de obstrucciones** (ni manos cruzando la cara, ni reflejos blancos quemados en gafas, ni cortes bruscos en la cabeza).

Al combinar estos estándares con un set de **tres ángulos maestros** por personaje —**retrato frontal**, **vista de tres cuartos (3/4)** y **perfil lateral**—, dispones de un diccionario tridimensional completo. El frontal estabiliza la simetría facial y los ojos; el 3/4 es el ángulo favorito del cine y la animación porque muestra volumen y profundidad al dialogar; y el perfil lateral fija la silueta exacta de la nariz, la hoja, las gafas o la curvatura de la fruta para que jamás cambie de forma al girar en pantalla.

#### 4. Desarrollo de los conceptos principales
- **Los tres ángulos maestros de un *turnaround*:**
  - *Retrato frontal (0°):* Fija simetría de ojos, forma exacta del rostro, proporciones del accesorio y expresión neutra relajada.
  - *Vista tres cuartos (45°):* El ángulo más utilizado en diálogo episódico; confirma el volumen real del cráneo/fruta, cómo sobresalen las hojas o gafas y el grosor lateral del accesorio.
  - *Perfil lateral (90°):* Asegura la silueta reconocible, la curvatura trasera y la colocación de moños, tallos o patillas de gafas.
- **Buenas prácticas oficiales tipo Runway Gen-4 References:**
  - **Límite de hasta 3 imágenes de referencia** combinadas de forma modular: *personaje + prop (objeto clave) + locación*.
  - **Etiquetado con `@` (*label tagging*):** Nombrar cada referencia claramente en el *prompt* (`@FresaValentina`, `@GafasBeto`, `@EscenarioRefri`) para evitar confusiones cuando intervienen varios elementos.
  - **Resolución mínima de 1024 px en el lado más corto:** En formato vertical `9:16`, una referencia de calidad óptima parte por ejemplo de `1080 × 1920 px`; en cuadrado de referencia de personaje, al menos `1024 × 1024 px`.
  - **Fondo limpio y neutro:** Gris medio suave, crema pálido o blanco mate uniforme sin sombras duras ni objetos decorativos que el generador pueda copiar por error en escenas distintas.
  - **Iluminación uniforme y sin obstrucciones:** Luz frontal suave y pareja; evitar sombreros profundos que tapen ojos, manos cubriendo la boca o destellos opacos sobre los cristales de las gafas.
- **Separación de archivos maestros:** Guardar las vistas individuales recortadas (un archivo limpio para el frontal, otro para el 3/4, otro para el perfil) en lugar de depender únicamente de una lámina panorámica con cuatro figuras diminutas apiñadas, donde cada personaje termina teniendo menos de 400 px de detalle.

| Elemento del kit de referencia | Ángulo / contenido recomendado | Resolución y fondo mínimos | Rol dentro del flujo tipo Gen-4 References |
| :--- | :--- | :--- | :--- |
| **Referencia 1: Personaje (base)** | Retrato frontal, 3/4 o perfil en **archivos separados** | Mín. **1024 px** en lado más corto; fondo neutro limpio y luz pareja | Mantiene rostro, proporciones, color y accesorio idénticos (`@Valentina`) |
| **Referencia 2: Objeto / *Prop*** | Vista clara sin manos tapándolo (ej. tupper verde, ticket) | Mín. **1024 px** en lado más corto; fondo neutro liso | Evita que una pista crucial cambie de forma o color (`@TupperVerde`) |
| **Referencia 3: Locación / Escenario** | Plano limpio del escenario vacío (sin personajes) | Mín. **1024 px** en lado más corto; luz fija de la biblia | Congela mobiliario, paleta y hora del día (`@EscenarioB_Refri`) |

#### 5. Ejemplo concreto
Así se organiza una carpeta limpia de referencias maestras para **Aguacate Beto** y su uso exacto con etiquetado `@` en un flujo tipo Gen-4 References para una toma del Capítulo 2:

**Estructura de archivos recomendados (nomenclatura ordenada):**
```text
/01_REFERENCIAS_MAESTRAS/
  ├── CHAR_Beto_01_Frontal_1024.png      (fondo gris neutro, luz pareja, gafas sin reflejos)
  ├── CHAR_Beto_02_TresCuartos_1024.png  (giro 45° a la derecha, muestra semilla y grosor)
  ├── CHAR_Beto_03_Perfil_1024.png       (perfil 90°, fija varilla de gafas y postura)
  ├── PROP_TupperVerde_1024.png          (objeto clave aislado sobre fondo liso)
  └── LOC_EscenarioA_Barra_1080x1920.png (barra soleada vacía, luz cálida izquierda)
```

**Ejemplo de *prompt* usando hasta 3 referencias etiquetadas (`@`):**
> *«Plano medio en formato vertical 9:16 dentro de `@EscenarioA_Barra`, con la misma iluminación natural cálida entrando desde la izquierda. `@Beto_TresCuartos` se encuentra sobre la encimera en el tercio derecho mirando hacia la izquierda, sosteniendo `@TupperVerde` con ambos brazos pequeños frente a él. Expresión de sospecha tranquila, cejas ligeramente alzadas y boca entreabierta. Mantiene exactamente sus gafas cuadradas negras sin reflejos opacos, su tono verde oliva y proporciones estilizadas 3D de la referencia.»*

#### Profundización aplicada: Cómo un creador de Tijuana eliminó las «caras cambiantes» usando solo tres etiquetas `@`

Un creador en Tijuana producía una serie cómica sobre dos electrodomésticos detectives: una **Cafetera** veterana y una **Tostadora** novata. Durante sus primeras pruebas generó todo directamente en una sola imagen combinada (*character sheet* con seis poses minúsculas en un mismo PNG de 1024 × 1024 px). Al cargar esa lámina completa como referencia, notó que los ojos de la Cafetera salían borrosos, su tapa cambiaba de color en cada escena y a veces aparecían *dos* cafeteras copiadas por accidente en el fondo.

Revisando las recomendaciones técnicas de **Runway Gen-4 References**, separó cada vista en archivos individuales de más de 1024 px en su lado más corto, limpió el fondo dejando un gris neutro uniforme sin sombras ni vapor decorativo, y corrigió el destello blanco que ocultaba un ojo de la Tostadora. Después estandarizó cada toma usando máximo tres etiquetas: `@Cafetera` (o `@Tostadora` en contraplano), `@TazaPista` como objeto clave y `@CocinaNoche` como escenario fijo. El salto de calidad fue inmediato: desaparecieron los personajes duplicados, la paleta se estabilizó y las dos figuras conservaron su diseño exacto a lo largo de los seis episodios de la prueba.

#### Matriz comparativa y criterios de decisión: Lámina agrupada frente a referencias individuales de alta resolución

| Criterio técnico | Lámina agrupada con 6 poses en un archivo | Referencias individuales (frontal, 3/4, perfil) | Recomendación operativa |
| :--- | :--- | :--- | :--- |
| **Detalle útil por rostro** | Bajo (cada figura ocupa apenas una fracción del lienzo) | Alto (supera **1024 px** en el lado corto dedicado al personaje) | Usar archivos individuales para generar tomas |
| **Riesgo de clonar poses por error** | Alto (el modelo puede dibujar 2 personajes o repetir postura) | Muy bajo (solo existe un sujeto limpio sobre fondo neutro) | Aislar siempre un solo personaje por archivo |
| **Claridad de accesorios (gafas, moño)** | Difusa, propensa a pérdida de forma | Nítida y fácil de heredar mediante `@etiqueta` | Revisar accesorios sin obstrucciones antes de guardar |
| **Uso como mapa interno para el equipo** | Excelente para visualizar la biblia de un vistazo | Complementa la lámina general con calidad de producción | Conservar la lámina como guía y los recortes como insumo |

#### Análisis paso a paso en la práctica: Cómo construir tu kit *turnaround* sin frustración

1. **Genera y aprueba primero el retrato frontal maestro:** No pases al 3/4 ni al perfil hasta que el rostro frontal te convenza al 100 % en silueta, color, proporciones, accesorios y expresión neutra. Verifica que mida al menos **1024 px en el lado más corto**.
2. **Asegura condiciones de «estudio fotográfico neutro»:** Comprueba que el fondo sea liso y neutro, la iluminación sea pareja sin sombras dramáticas y no haya manos, vapor, humo ni reflejos fuertes obstruyendo ojos o boca.
3. **Deriva la vista tres cuartos (3/4) y el perfil lateral desde el frontal aprobado:** Utiliza tu retrato frontal como referencia directa (`@PersonajeFrontal`) para pedir el giro exacto de 45° y 90° sobre el mismo fondo neutro y luz uniforme, sin añadir ropa ni props nuevos.
4. **Crea una referencia aislada para cada *prop* protagonista y cada escenario vacío:** Si un recibo, un tupper o una lupa aparece en tres capítulos, merece su propio archivo limpio de ≥1024 px. Genera tus 2 o 3 locaciones vacías en proporción `9:16`.
5. **Audita la compatibilidad con el límite de 3 referencias:** Antes de cada escena del guion, decide con exactitud qué **3 referencias como máximo** cargarás (ejemplo: 1 personaje + 1 prop + 1 escenario) y asigna nombres cortos y únicos para tus etiquetas `@`.

#### Reflexión guiada y autochequeo

Para una escena clave del Capítulo 3 donde aparecen **Fresa Valentina**, **Aguacate Beto** y el **tupper verde** dentro del refrigerador, un estudiante intenta cargar una única imagen de 600 × 600 px donde ambos personajes posan abrazados frente a una ventana con mucho contraluz y una mano tapando la mitad de las gafas de Beto. ¿Qué cuatro problemas técnicos romperán la consistencia en un flujo tipo Gen-4 References y cómo los solucionarías?

**Análisis guiado:** Los cuatro problemas son: (1) **resolución insuficiente** (600 px está por debajo del mínimo recomendado de 1024 px en el lado más corto); (2) **iluminación de contraluz y fondo no neutro** (impide leer los colores reales e introduce sombras que se propagarán a todas las tomas); (3) **obstrucciones visuales** (la mano tapa las gafas y los brazos cruzados confunden la anatomía); y (4) **mezcla de dos identidades en una sola referencia** (impide controlar a cada personaje en plano y contraplano). La solución es separar a Valentina y Beto en archivos individuales ≥1024 px sobre fondo neutro con luz uniforme y sin obstrucciones, usar `@Valentina` + `@Beto` + `@Refri` en plano conjunto, o `@Valentina` + `@TupperVerde` + `@Refri` en plano medio individual.

#### 6. Errores frecuentes o confusiones
- **Mito: «Entre más dramática e intensa sea la iluminación en la hoja de personaje, mejor saldrá la serie».** *Realidad:* La luz dramática se aplica en la **escena**, no en la hoja de referencia. En el *turnaround* necesitas luz pareja y neutra para que el modelo vea con exactitud los colores y volúmenes reales.
- **Mito: «Con una foto de 500 px alcanza porque el celular tiene pantalla chica».** *Realidad:* Los modelos generativos necesitan detalle real para copiar ojos, texturas y accesorios; bajar de **1024 px en el lado más corto** incrementa deformaciones y parpadeos al animar.
- **Mito: «Puedo meter diez referencias distintas en una misma toma para no olvidar nada».** *Realidad:* Un flujo tipo Gen-4 References trabaja de forma óptima con hasta **3 referencias bien elegidas** (`personaje`, `prop`, `locación`). Si un plano tiene demasiados elementos clave, conviene dividirlo en plano y contraplano siguiendo el ritmo ágil del Módulo 3.
- **Mito: «Si las gafas tienen un reflejo blanco fuerte se ven más reales en la referencia».** *Realidad:* Un reflejo opaco obstruye el ojo e impide que la IA reproduzca miradas limpias o parpadeos naturales en el siguiente paso de animación.

#### 7. Resumen de ideas esenciales
- Los tres ángulos maestros (frontal, tres cuartos y perfil) en archivos separados actúan como el plano 3D estable de cada personaje.
- Un flujo profesional tipo Runway Gen-4 References combina hasta 3 referencias (personaje, *prop*, locación) vinculadas con etiquetas `@`.
- Cada imagen de referencia debe cumplir estándares estrictos: mínimo 1024 px en el lado más corto, fondo limpio y neutro, luz uniforme y sin obstrucciones.
- Guardar escenas vacías de las locaciones fijas mantiene el mobiliario, la paleta y la hora del día inalterados durante toda la temporada.

---

### Lección 4.3: Arquitectura de prompts modulares: Bloque Fijo vs. Bloque Variable para evitar deriva visual (*drift*)

#### 1. Título
Arquitectura de *prompts* modulares: Bloque Fijo frente a Bloque Variable para prevenir la deriva visual (*drift*)

#### 2. Objetivo
Estructurar una plantilla maestra de *prompts* dividida en bloques inmutables (estilo, identidad, paleta y escenario) y bloques cambiantes (acción, encuadre, emoción y cámara) para producir decenas de planos coherentes sin improvisar ni activar derivas estilísticas.

#### 3. Explicación conceptual completa
Incluso cuando dispones de excelentes hojas de personaje, el texto que acompaña a tus referencias tiene un peso enorme sobre el resultado final. Uno de los errores más frecuentes al producir una serie animada con IA consiste en reescribir el *prompt* completo de memoria cada vez que se necesita un plano nuevo: en la escena 1 escribes *«caricatura 3D brillante tipo Pixar»*, en la escena 2 pones *«animación CGI adorable con texturas realistas»*, y en la escena 3 pruebas *«ilustración moderna estilizada de estudio»*. Al ojo humano esas frases suenan casi sinónimas, pero para un modelo generativo **cada sinónimo activa regiones y sesgos estéticos ligeramente diferentes**. Al cabo de diez planos aparece la temida **deriva visual (*visual drift*)**: la serie empieza pareciendo una película y termina pareciendo un collage de tres proyectos distintos.

La solución de ingeniería creativa más confiable es la **arquitectura de *prompts* modulares**. Consiste en dividir cada instrucción en dos grandes zonas con reglas de edición opuestas: el **Bloque Fijo** (texto literal que se copia y pega **exactamente igual** durante toda la temporada, como una constante de programación) y el **Bloque Variable** (la única zona que modificas plano por plano para describir qué ocurre en ese instante del guion).

Dentro del **Bloque Fijo** se concentran tres submódulos estables: (1) **Estilo global y cámara base** (técnica de animación, acabado de texturas, lente aproximada, relación de aspecto `9:16`), (2) **Identidad literal del personaje** (especie/objeto, color dominante exacto, proporciones, accesorio ancla y referencia `@`), y (3) **Identidad de locación e iluminación** (qué escenario fijo de la biblia es, paleta y dirección de luz constante). En contraste, el **Bloque Variable** contiene únicamente cuatro micro-instrucciones dinámicas: (1) **Encuadre y plano** (primer plano, plano medio, tres cuartos), (2) **Acción o pose física** (sostener el recibo, señalar, retroceder), (3) **Expresión emocional y dirección de mirada** (ojos entrecerrados mirando a la izquierda), y (4) **Cláusula breve de continuidad / exclusión** cuando hace falta prevenir errores recurrentes (por ejemplo, *«sin texto inventado, sin extremidades extra, sin reflejos opacos en las gafas»*).

Esta separación disciplinada también facilita la **resolución de problemas**: si una escena sale rara, ya sabes que no se trata de reescribir tu identidad entera, sino de ajustar exclusivamente una palabra del Bloque Variable o revisar la referencia vinculada. De esta forma, trabajar en lote 25 o 40 planos para una mini-temporada completa se vuelve rápido, predecible y auditable.

#### 4. Desarrollo de los conceptos principales
- **Qué causa la deriva visual (*drift*):**
  - Cambiar sinónimos estéticos entre escenas (*«caricatura»* → *«ilustración»* → *«render realista»*).
  - Acumular generaciones encadenadas sobre imágenes ya deformadas (usar el plano 6 como base del 7, y el 7 del 8, en lugar de volver siempre a la **referencia maestra original**).
  - Mezclar adjetivos subjetivos vacíos (*«épico, hermoso, increíble, viral»*) que no controlan geometría ni color.
- **Regla de oro del retorno a la raíz:** Para cada plano nuevo, parte siempre de la **referencia maestra original** (`@Personaje_Frontal` o `@Personaje_3_4`) junto con tu **Bloque Fijo literal**, nunca de un fotograma intermedio con pequeños errores.
- **Control de longitud y jerarquía:** En la mayoría de los modelos actuales (tanto de imagen fija como de video tipo Veo o Runway), el orden importa: coloca primero el **encuadre + sujeto/acción clave**, luego los **rasgos fijos vinculados a `@etiquetas`** y al final el **entorno, luz y estilo global**, manteniendo oraciones claras, directas y sin contradicciones internas.
- **Versionado del Bloque Fijo (`v1.0`):** Si decides ajustar un color o textura antes de empezar la temporada, actualiza el número de versión en un documento maestro único (`BLOQUE_FIJO_SA101_v1`) para evitar mezclar borradores viejos con nuevos.

| Submódulo del *prompt* | ¿Fijo o Variable? | Qué contiene exactamente | Frecuencia de cambio |
| :--- | :--- | :--- | :--- |
| **A. Estilo y render global** | **Fijo** | Acabado 3D/2D estilizado, textura suave, relación `9:16`, profundidad de campo | Nunca durante la temporada (solo si se aprueba `v2`) |
| **B. Identidad del personaje** | **Fijo** | Etiqueta `@`, especie, color exacto, accesorio ancla, proporciones | Nunca durante la temporada |
| **C. Escenario y luz base** | **Fijo** (por locación) | Etiqueta `@Escenario`, paleta, muebles base y dirección principal de luz | Solo al cambiar entre Escenario A, B o C |
| **D. Plano y composición** | **Variable** | Primer plano, plano medio, tercio ocupado, aire superior/inferior | Cambia en cada corte del guion |
| **E. Acción, emoción y mirada** | **Variable** | Gesto exacto, cejas, boca, postura, hacia qué lado mira (`izq.`/`der.`) | Cambia en cada línea o reacción |
| **F. Higiene de generación** | **Fijo breve / opcional** | Evitar texto aleatorio, manos extra, deformación de gafas o cambio de fondo | Se aplica según las fallas típicas del modelo |

#### 5. Ejemplo concreto
A continuación tienes una **plantilla modular operativa** lista para copiar, pegar y reutilizar en los seis capítulos de ***La Repisa Fría*** sin reescribir el estilo ni un solo día:

**BLOQUES FIJOS (guardados en tu documento maestro — NO se editan entre planos):**
- `[ESTILO_v1]:` *«Fotograma de serie de animación 3D estilizada limpia, proporciones caricaturescas encantadoras, superficies mate-satinadas sin hiperrealismo fotográfico, profundidad de campo suave cinematográfica, relación de aspecto vertical 9:16, sin texto ni marcas de agua en pantalla.»*
- `[ID_VALENTINA]:` *«@Valentina, una fresa antropomórfica roja vibrante con pequeñas semillas suaves, corona de hojas verdes ligeramente inclinada, un moño blanco pequeño y nítido en la parte superior, ojos grandes expresivos con brillo limpio y brazos delgados cortos.»*
- `[ID_BETO]:` *«@Beto, un aguacate antropomórfico verde oliva con textura suave mate, semilla central discreta, gafas cuadradas de montura negra mate sin reflejos opacos que oculten sus ojos, postura tranquila y brazos delgados cortos.»*
- `[LOC_B_REFRI]:` *«@EscenarioB_Refri, interior luminoso y ordenado de refrigerador doméstico, repisas translúcidas limpias, iluminación fría azul-blanca uniforme procedente desde arriba a la izquierda, fondo suavemente desenfocado.»*

**ENSAMBLADO DE DOS PLANOS CONSECUTIVOS (solo cambia el BLOQUE VARIABLE):**

- **Plano 1 (Fresa Valentina acusa — 0 a 3 s):**
  > **`[VARIABLE]`** *Primer plano dramático vertical, sujeto ubicado en el tercio izquierdo. Pose inclinada hacia adelante señalando hacia la derecha con el brazo extendido; expresión de indignación teatral, cejas muy fruncidas en ángulo cerrado, boca abierta gritando, mirada fija hacia la derecha del cuadro.* + **`[ID_VALENTINA]`** + **`[LOC_B_REFRI]`** + **`[ESTILO_v1]`**

- **Plano 2 (Aguacate Beto responde — 4 a 10 s):**
  > **`[VARIABLE]`** *Plano medio cerrado vertical, sujeto ubicado en el tercio derecho. Postura relajada con un brazo tocando el borde de sus gafas; expresión de calma irónica, cejas ligeramente elevadas, media sonrisa serena, mirada fija hacia la izquierda del cuadro.* + **`[ID_BETO]`** + **`[LOC_B_REFRI]`** + **`[ESTILO_v1]`**

Observa que **más del 65 % del *prompt* es idéntico letra por letra** en ambos planos; lo único que cambia es el encuadre, la acción, la emoción y la dirección de mirada.

#### Profundización aplicada: Auditoría de deriva visual en una serie histórica animada en Bogotá

Una pequeña productora educativa en Bogotá preparó una micro-serie de seis capítulos sobre inventos cotidianos narrada por una **Bombilla** entusiasta y un **Reloj de Bolsillo** escéptico. Como dividieron el trabajo entre dos personas sin crear una plantilla modular, cada integrante escribió los *prompts* a su manera: uno pedía *«3D cute animation, warm lighting»* y el otro escribía *«stylized cinematic cartoon, dramatic glowing rim light»*. Al juntar las primeras 28 imágenes en la línea de tiempo para revisar el ritmo del capítulo 1 y 2, el resultado fue incómodo: la Bombilla parecía de vidrio transparente liso en un plano y de plástico amarillo opaco en el siguiente; el Reloj pasaba de tener números romanos legibles a garabatos irregulares y una correa de distinto color.

La solución tomó menos de una hora de orden: consolidaron un único documento compartido con `[ESTILO_v1]`, `[ID_BOMBILLA]`, `[ID_RELOJ]` y `[LOC_ESCRITORIO]` bloqueados contra cambios arbitrarios. Establecieron una regla interna estricta: *«ningún integrante cambia un solo adjetivo de estilo sin aprobarlo como versión `v2`»*, y regeneraron los 12 planos afectados partiendo siempre de las referencias maestras originales. De inmediato la textura del vidrio, el dorado del reloj y la luz cálida del escritorio quedaron unificados de principio a fin, reduciendo a la mitad las regeneraciones descartadas en los capítulos 3 al 6.

#### Matriz comparativa y criterios de decisión: Reescritura libre frente a arquitectura modular con bloques fijos

| Aspecto operativo | *Prompt* libre reescrito en cada plano | Arquitectura modular (Fijo + Variable) | Impacto directo en producción |
| :--- | :--- | :--- | :--- |
| **Consistencia entre capítulos 1 y 6** | Baja: los sinónimos inducen deriva visual progresiva | Alta: conserva textura, paleta y proporciones intactas | La serie se siente salida de un mismo estudio |
| **Velocidad al producir por lotes** | Lenta: exige inventar redacciones cada vez | Rápida: se copia el bloque fijo y solo se edita la acción | Acorta significativamente la preproducción visual |
| **Facilidad para corregir un fallo** | Confusa: no se sabe qué palabra alteró el diseño | Precisa: el fallo se aísla en el Bloque Variable | Menos pruebas a ciegas y ahorro de recursos |
| **Trabajo colaborativo o en turnos** | Riesgo alto de que cada persona cambie el estilo | Estandarizado mediante bloques versionados (`v1.0`) | Cualquiera mantiene la identidad sin romperla |

#### Análisis paso a paso en la práctica: Cómo construir tu plantilla modular en cinco pasos

1. **Redacta tus bloques fijos con lenguaje concreto y verificable:** Sustituye palabras vagas (*«bonito», «épico», «increíble»*) por atributos observables (*«rojo vibrante», «gafas cuadradas mate sin reflejos», «luz fría suave desde arriba a la izquierda»*).
2. **Congela la versión `v1.0` en un documento maestro único:** Reúne `[ESTILO]`, `[ID_PERSONAJE_A]`, `[ID_PERSONAJE_B]`, `[LOC_A]`, `[LOC_B]` y `[CLÁUSULA_HIGIENE]` en un archivo de notas limpio listo para copiar.
3. **Crea una tabla de planos por episodio:** Conecta cada fila de tu guion (Módulo 3) con una columna exclusiva para el `BLOQUE_VARIABLE` (`Plano | Posición | Acción | Emoción | Mirada`).
4. **Regenera siempre desde la raíz:** Si un plano necesita retoque o una nueva pose, regresa a la referencia maestra original + `[BLOQUE_FIJO]` + nuevo `[BLOQUE_VARIABLE]`, en lugar de encadenar cinco ediciones seguidas sobre salidas previas.
5. **Revisa las derivas sutiles tras cada lote de 6 planos:** Alinea las seis miniaturas en fila horizontal; si notas que el color del moño se volvió crema o el fondo se calentó de más, verifica si se coló un adjetivo contradictorio dentro del Bloque Variable.

#### Reflexión guiada y autochequeo

En el Bloque Variable del plano 5 de una escena en el refrigerador (que tiene `[LOC_B_REFRI]` con luz fría azul-blanca), un estudiante escribe: *«primer plano en un atardecer dorado ardiente lleno de sombras dramáticas, expresión de pánico, estilo cómic 2D con líneas de tinta negra»*. ¿Qué pasará cuando ese Bloque Variable se combine con los Bloques Fijos de la serie y por qué ocurre?

**Análisis guiado:** Se producirá una **contradicción directa** en dos capas: luz cálida de atardecer contra luz fría azul-blanca del refrigerador, y estilo cómic 2D de tinta negra contra animación 3D estilizada. Cuando un *prompt* contiene instrucciones opuestas, el modelo genera una mezcla inestable que rompe por completo la continuidad visual con los planos 4 y 6. El Bloque Variable jamás debe redefinir la técnica artística ni la iluminación base de la locación fija; únicamente cambia el encuadre, la acción, la emoción y la dirección de mirada.

#### 6. Errores frecuentes o confusiones
- **Mito: «Repetir las mismas palabras aburre al modelo y baja la creatividad».** *Realidad:* Al contrario: la repetición literal en el Bloque Fijo es exactamente lo que protege la identidad de la serie; la creatividad vive en las emociones, encuadres y situaciones del Bloque Variable.
- **Mito: «Usar nombres de estudios o artistas ajenos resuelve todo sin definir estilo».** *Realidad:* Además de plantear riesgos éticos y de políticas de uso, depender de una etiqueta genérica da menos control sobre textura, luz y paleta que describir atributos visuales propios y consistentes.
- **Mito: «Para hacer un plano más rápido, basta tomar el plano 4 generado y pedir que "ahora llore en otro ángulo" repetidas veces».** *Realidad:* Encadenar generaciones sobre imágenes secundarias provoca **deriva generacional** (*drift* acumulado): cada salto degrada nitidez, altera rasgos faciales y multiplica defectos. Regresa siempre a la referencia maestra original.
- **Mito: «Cuanto más largo sea el *prompt* —por ejemplo 400 palabras—, mejor obedecerá la IA».** *Realidad:* Los *prompts* saturados diluyen la atención del modelo y suelen introducir contradicciones accidentales. Precisión y modularidad superan siempre a la verborrea.

#### 7. Resumen de ideas esenciales
- Separar Bloque Fijo (estilo, identidad `@`, locación base) y Bloque Variable (plano, acción, emoción, mirada) elimina la mayoría de las derivas visuales.
- Nunca uses sinónimos creativos para describir el estilo o los rasgos fijos de un personaje entre escenas consecutivas.
- Genera siempre cada plano nuevo a partir de las referencias maestras originales para evitar deriva generacional acumulada.
- Evita contradicciones dentro del Bloque Variable respetando la luz, la técnica y la paleta definidas en tu bloque fijo.

---

### Lección 4.4: Kits de expresiones, eje de mirada, regla de los 180° y control de calidad cuadro por cuadro

#### 1. Título
Kits de expresiones teatrales, eje de mirada, regla de los 180° y auditoría de continuidad cuadro por cuadro

#### 2. Objetivo
Construir un banco reutilizable de expresiones clave para micro-series melodramáticas, aplicar correctamente el eje de mirada y la regla de los 180° en escenas de diálogo, y ejecutar una auditoría visual sistemática antes de pasar a animación y montaje.

#### 3. Explicación conceptual completa
En las frutinovelas y micro-series verticales de humor o drama, el corazón visual de cada capítulo reside en las **reacciones**: la ceja alzada que delata incredulidad, los ojos enormes en un descubrimiento, el ceño furioso al acusar o la media sonrisa culpable. Si cada vez que escribes un guion intentas inventar una cara nueva desde cero, multiplicas el riesgo de que el personaje pierda parecido justo en el momento más gracioso del video. Por eso los flujos de producción ágil preparan de antemano un **kit mínimo de expresiones reutilizables** (por ejemplo, de 5 a 6 gestos dramáticos clave por protagonista), todos derivados de la referencia maestra frontal o 3/4 con el Bloque Fijo intacto. Esas imágenes te sirven tanto como fotogramas iniciales para animar en video (Módulo 5) como reacciones rápidas en cortes de montaje.

Sin embargo, tener cinco caras preciosas de Valentina y cinco caras preciosas de Beto no garantiza que parezcan estar **conversando en la misma habitación**. Aquí entran dos reglas fundamentales del lenguaje audiovisual clásico —profundizadas en guías de narrativa y encuadre como las de *Adobe Learn*—: el **eje de mirada (*eyeline match*)** y la **regla de los 180°**. Imagina que trazas una línea imaginaria invisible entre los ojos de Valentina y los ojos de Beto sobre la barra de cocina. La **regla de los 180°** indica que la cámara debe permanecer siempre del **mismo lado** de esa línea durante toda la conversación. Si en el plano conjunto Valentina está a la **izquierda** mirando hacia la **derecha**, y Beto está a la **derecha** mirando hacia la **izquierda**, entonces en todos sus planos individuales consecutivos deberá respetarse esa dirección: cuando Valentina habla sola en pantalla, mira hacia el borde derecho; cuando responde Beto, mira hacia el borde izquierdo.

Si por descuido generas un contraplano donde Beto *también* mira hacia la derecha, el espectador siente inconscientemente que ambos personajes están viendo la televisión en paralelo o ignorándose, en lugar de enfrentarse. Y si en medio de la discusión la cámara salta al otro lado del eje sin aviso visual, los personajes intercambian de posición en la mente del espectador y la escena se vuelve desorientadora durante dos o tres segundos críticos —precisamente los segundos que nadie perdona en formato vertical.

Por último, antes de gastar generaciones de video o tiempo en sincronización labial, cada plano fijo debe pasar un **control de calidad cuadro por cuadro** (en fila secuencial, tipo *contact sheet*). Un error sutil en una imagen fija —una tercera hojita flotando, una pupila bizca, un texto borroso en una etiqueta o el moño blanco que desapareció— **no se arregla solo al animarlo**; por el contrario, la animación suele exagerar, derretir o duplicar ese defecto. Filtrar con rigor en la fase de imagen fija es el hábito que separa a un productor ordenado de quien pierde horas reparando clips inservibles.

#### 4. Desarrollo de los conceptos principales
- **Kit mínimo de 6 expresiones tipo frutinovela por protagonista:**
  1. *Neutra / atenta:* Base para diálogos informativos tranquilos y transiciones.
  2. *Sospecha / cálculo:* Ojos entrecerrados, cabeza levemente inclinada y boca apretada (recurso rey de la comedia).
  3. *Sorpresa / impacto:* Ojos muy abiertos, pupilas pequeñas, cejas altas y boca en «O».
  4. *Indignación / enojo teatral:* Cejas en diagonal pronunciada, boca abierta o apretada y postura adelantada.
  5. *Pánico / nerviosismo culpable:* Mirada esquiva de reojo, sonrisa tensa, cejas levantadas en el centro.
  6. *Dramática / ofendida:* Labio inferior proyectado o brillo lagrimal estilizado, gesto ideal para remates de telenovela.
- **Eje de mirada (*eyeline match*):** En diálogos de dos personajes, si A mira a la **derecha del cuadro** (fuera de cámara), B debe mirar a la **izquierda del cuadro** para que sus miradas se crucen visualmente en el montaje. Reservar la mirada **directa a cámara** únicamente para romper la cuarta pared en un guiño cómico intencional.
- **Regla de los 180°:** Mantener la posición relativa (A = izquierda, B = derecha) durante toda la escena. Si necesitas invertir lados de forma narrativa, hazlo mediante un plano conjunto donde un personaje cruce físicamente el encuadre frente a la vista del espectador.
- **Control de calidad cuadro por cuadro (*QA visual*):** Revisar el capítulo completo en miniatura **en secuencia 1 → 2 → 3 → ... → N** auditando cinco dimensiones: identidad/accesorios, dirección de mirada, anatomía (ojos/extremidades), coherencia de luz/fondo y ausencia de texto extraño o marcas.

| Elemento auditado | Qué observar en la tira secuencial del capítulo | Decisión si detectas fallo |
| :--- | :--- | :--- |
| **Ancla visual y accesorios** | ¿Siguen presentes el moño blanco, las gafas negras y el color exacto en todos los planos? | **Regenerar** con `@referencia` y Bloque Fijo antes de animar |
| **Eje de mirada y 180°** | ¿Valentina mira a la derecha y Beto a la izquierda en plano y contraplano? | **Regenerar** o, si el diseño es simétrico sin texto/accesorios asimétricos, voltear horizontalmente con cuidado |
| **Anatomía y ojos** | ¿Ambos ojos enfocan el mismo punto? ¿Hay brazos, dedos u hojas extra? | **Regenerar** o editar localmente; nunca animar un rostro torcido |
| **Continuidad de fondo y luz** | ¿La luz principal entra del mismo lado y el escenario coincide con la biblia? | Verificar que no haya adjetivos opuestos en el Bloque Variable |
| **Zonas seguras `9:16`** | ¿La cara y la boca quedan libres de los bordes donde irán subtítulos e interfaz? | Reencuadrar ligeramente dejando aire inferior y superior |

#### 5. Ejemplo concreto
Observa cómo se planifica la **secuencia de eje de mirada y kit de expresiones** para un choque de 4 planos en el Escenario B (refrigerador) del Capítulo 1, evitando saltos de eje y reutilizando expresiones ya aprobadas:

| Plano | Personaje (Posición 180°) | Expresión del Kit | Dirección de mirada | Función en el montaje |
| :--- | :--- | :--- | :--- | :--- |
| **P1 (0–3 s)** | **Fresa Valentina** (Izquierda) | `EXP_04_Indignada` | **Mira hacia la derecha →** | Acusa fuera de cámara al iniciar el capítulo |
| **P2 (4–10 s)** | **Aguacate Beto** (Derecha) | `EXP_01_Neutra` / irónica | **← Mira hacia la izquierda** | Responde calmado; su mirada **choca** con la de Valentina |
| **P3 (11–18 s)** | **Fresa Valentina** (Izquierda) | `EXP_02_Sospecha` | **Mira hacia la derecha →** | Mantiene la línea de ataque mostrando la pista |
| **P4 (19–25 s)** | **Aguacate Beto** (Derecha) | `EXP_05_PanicoCulpable` | **← Mira hacia la izquierda** (y desvía abajo) | Se delata en silencio sin romper el eje |
| **P5 (26–30 s)** | **Uva** (Centro-arriba) | `EXP_02_Sospecha` | **Mira directo a cámara** (o abajo-izq.) | Interrupción dramática que rompe la tensión en el giro |

*(Nota práctica sobre volteo horizontal: solo conviene espejar una imagen en edición si el personaje y el fondo carecen de texto legible y de elementos asimétricos fijos —por ejemplo, si Valentina siempre lleva la hoja inclinada a la derecha, espejarla cambiaría su diseño característico y la dirección de la luz de la cocina—.)*

#### Profundización aplicada: Auditoría de continuidad previa al render en un taller comunitario de animación en León

Un grupo de tres estudiantes en León montó el primer borrador visual de su micro-serie de barrio protagonizada por un **Elote** vanidoso y un **Limón** gruñón. Generaron rápidamente 14 imágenes fijas para un capítulo de 55 segundos y pasaron directo a animarlas en video para ahorrar tiempo. Al juntar los clips animados descubrieron cuatro fallos graves que arruinaban el chiste: durante tres planos consecutivos tanto el Elote como el Limón miraban hacia la izquierda (parecía que hablaban con la pared), en el plano 6 el Elote tenía un grano oscuro deforme parecido a un tercer ojo, en el plano 9 la servilleta roja desapareció de la mesa y en el plano 11 la boca del Limón quedó tapada justo por la zona de subtítulos automáticos de la red social.

Al repetir el proceso en el capítulo 2 con una **tira de revisión cuadro por cuadro antes de animar**, imprimieron o colocaron los 14 fotogramas en orden dentro de una sola cuadrícula digital en pantalla. En apenas doce minutos detectaron y corrigieron dos miradas invertidas, una mano duplicada y un encuadre demasiado bajo antes de generar un solo segundo de movimiento. No solo ahorraron horas de corrección posterior y generaciones desperdiciadas, sino que el capítulo 2 se percibió inmediatamente más fluido, comprensible y profesional que el primero.

#### Matriz comparativa y criterios de decisión: Volteo rápido en edición frente a regeneración de mirada

| Situación detectada | ¿Se permite voltear horizontalmente (*flip*)? | Condición o criterio correcto |
| :--- | :--- | :--- |
| **Personaje totalmente simétrico sobre fondo neutro desenfocado sin texto** | Sí, con precaución | Verificar que la dirección de luz lateral no choque con el plano anterior |
| **Personaje con accesorio asimétrico (hoja inclinada, moño ladeado, cicatriz)** | **No recomendado** | Regenerar desde `@referencia` indicando la dirección correcta de mirada |
| **Escena con carteles, etiquetas, tickets o libros con texto** | **No** | El texto quedaría invertido en espejo y delata descuido de edición |
| **Escena con luz fija direccional fuerte (ej. ventana solo a la izquierda)** | **No** | Espejar cambia el lado de la sombra y rompe la continuidad del escenario |

#### Análisis paso a paso en la práctica: Protocolo de auditoría visual cuadro por cuadro antes de animar

1. **Construye tu kit de 5–6 expresiones antes del Capítulo 1:** Genera cada expresión a partir del Bloque Fijo y la referencia maestra frontal o 3/4, nombrándolas claramente (`CHAR_Valentina_EXP02_Sospecha_1024.png`).
2. **Dibuja un croquis sencillo de la regla de los 180°:** En un papel o en la cabecera del guion anota dos letras y una flecha: `A (Izq.) →  ← B (Der.)`. Consulta ese diagrama cada vez que redactes un Bloque Variable de diálogo.
3. **Alinea todas las imágenes fijas del episodio en fila cronológica:** Revisa el capítulo completo de izquierda a derecha en una carpeta o lienzo de vista en mosaico para detectar saltos de color, escala de ojos o posición de la línea de horizonte.
4. **Aplica el escaneo de 5 defectos críticos por imagen:** Revisa sucesivamente: (a) ojos y pupilas, (b) extremidades y bordes, (c) presencia de anclas visuales (moño, gafas, color), (d) utilería/fondo y (e) ausencia de garabatos o textos accidentales.
5. **Aprueba con prefijo `OK_` solo lo que pase la revisión:** Marca únicamente los fotogramas aprobados (`E01_P01_OK.png`, `E01_P02_OK.png`) y manda exclusivamente esa carpeta al paso de animación e integración vocal del Módulo 5.

#### Reflexión guiada y autochequeo

Revisas la galería fija de un episodio de 50 segundos antes de animarlo y encuentras tres detalles: en el plano 2, Beto y Valentina hablan pero ambos miran hacia la izquierda; en el plano 4, la fresa tiene una tercera hoja extra junto a su moño blanco; en el plano 7, el rostro de Uva está pegado al borde inferior donde aparecerán los subtítulos. ¿Cuál es el error si piensas *«los arreglo luego cuando se muevan»* y en qué orden corregirías los tres planos?

**Análisis guiado:** Pensar que el movimiento ocultará errores es una trampa: los modelos imagen-a-video amplifican deformaciones anatómicas, no suelen inventar correcciones mágicas, y las miradas erróneas o rostros tapados por subtítulos solo empeoran al añadir audio. El orden eficiente es: (1) corregir primero el **plano 4** (regenerar desde la referencia maestra para eliminar la hoja extra y preservar integridad del personaje); (2) corregir el **plano 2** (ajustar la dirección de mirada de uno de los personajes para cumplir el eje y la regla de los 180°); y (3) ajustar el **plano 7** (reencuadrar en vertical o regenerar con más aire inferior para liberar la zona de subtítulos).

#### 6. Errores frecuentes o confusiones
- **Mito: «Es mejor usar un plano general estático de los 3 personajes todo el episodio para no lidiar con el eje de mirada».** *Realidad:* Los planos generales sostenidos se sienten lejanos y aburridos en pantallas verticales; alternar primeros planos con eje de mirada correcto multiplica la gracia y el drama de la escena.
- **Mito: «Si los dos personajes miran siempre de frente a la cámara, se ve más dinámico».** *Realidad:* Cuando todos hablan directamente al lente durante todo el episodio parece una presentación escolar, no una conversación dramática. Guarda la mirada directa a cámara para guiños cómicos puntuales.
- **Mito: «Los defectos pequeños en imagen fija desaparecen al generar el video».** *Realidad:* La animación parte del fotograma inicial como verdad absoluta; un ojo torcido o un accesorio borroso se distorsionará todavía más al intentar moverse.
- **Mito: «Espejar horizontalmente cualquier imagen ahorra regeneraciones sin consecuencias».** *Realidad:* Espejar invierte accesorios asimétricos, texto incidental y la dirección de la luz de la locación fija, generando errores sutiles de continuidad que restan coherencia a la serie.

#### 7. Resumen de ideas esenciales
- Preparar un kit de 5 a 6 expresiones teatrales clave por personaje ahorra tiempo y estabiliza el parecido facial durante toda la temporada.
- Respetar el eje de mirada (`→` frente a `←`) y la regla de los 180° convierte planos individuales sueltos en una conversación creíble.
- La auditoría visual cuadro por cuadro en fila cronológica detecta deformaciones, pérdidas de anclas y problemas de zona segura antes de animar.
- Solo las imágenes aprobadas (`OK_`) deben pasar al flujo de voz, *lip-sync* y generación de movimiento del siguiente módulo.

---

### Cuadro comparativo de referencia

| Pilar de dirección de arte y continuidad | Estándar técnico / regla práctica | Riesgo que previene |
| :--- | :--- | :--- |
| **Principios clásicos (*Staging, Solid Drawing, Exaggeration, Appeal*)** | Contraste figura-fondo vertical, luz única, gestos amplificados y silueta carismática | Imágenes planas, saturadas o inexpresivas en pantalla móvil |
| **Hojas de personaje y referencias (flujo Gen-4 References)** | Hasta **3 referencias** (`personaje`, `prop`, `locación`) con `@`, frontal/3/4/perfil, **≥1024 px** lado corto, fondo neutro, luz pareja, sin obstrucciones | Cambios de rostro, pérdida de nitidez y clones accidentales |
| ***Prompts* modulares (Fijo vs. Variable)** | Bloque Fijo literal (`estilo`, `identidad`, `locación`) + Bloque Variable (`plano`, `acción`, `emoción`, `mirada`) | Deriva visual (*drift*) progresiva entre escenas y capítulos |
| **Expresiones, eje 180° y QA cuadro por cuadro** | Kit de 5–6 reacciones, miradas opuestas (`→` vs. `←`), tira secuencial de revisión antes de animar | Conversaciones desconectadas, artefactos amplificados y rostros tapados |

---

## E. Evaluación del módulo

Responde las siguientes 10 preguntas seleccionando una sola opción (A, B, C o D).

### Pregunta 1

En una pantalla vertical `9:16`, ¿cuál de los cuatro principios clásicos de animación revisados se aplica cuando simplificas y desenfocas el fondo para que el rostro de Fresa Valentina destaque de inmediato?
- A) *Solid Drawing* (dibujo sólido).
- B) *Staging* (puesta en escena).
- C) *Drift* (deriva visual).
- D) *Turnaround* (hoja de giros).
**Respuesta correcta:** B
**Retroalimentación:** *Staging* se enfoca en presentar una idea o emoción con claridad absoluta eliminando distracciones y creando contraste entre figura y fondo. *Solid Drawing* (A) controla volumen y anatomía; *drift* (C) es un error de continuidad y *turnaround* (D) es un documento de referencia con múltiples ángulos.

### Pregunta 2

Si una imagen generada tiene unas gafas negras flotando sin apoyarse en el rostro del aguacate y sombras que apuntan en dos direcciones opuestas, ¿qué principio clásico está fallando principalmente?
- A) *Staging*.
- B) *Appeal* únicamente.
- C) *Solid Drawing*.
- D) *Exaggeration*.
**Respuesta correcta:** C
**Retroalimentación:** *Solid Drawing* garantiza volumen tridimensional coherente, apoyos físicos creíbles y consistencia lumínica. *Staging* (A) se centra en claridad compositiva, *Appeal* (B) en carisma estético y *Exaggeration* (D) en amplificación emocional.

### Pregunta 3

Según las buenas prácticas oficiales para flujos de referencia visual tipo **Runway Gen-4 References**, ¿cuál es el requisito mínimo de resolución recomendado y cuántas imágenes de referencia suelen combinarse?
- A) Mínimo 1024 px en el lado más corto y hasta 3 imágenes de referencia (por ejemplo, personaje, *prop* y locación) etiquetadas con `@`.
- B) 256 px en el lado más largo y hasta 12 referencias simultáneas.
- C) No existe recomendación de resolución mientras la imagen sea cuadrada.
- D) Únicamente capturas comprimidas de pantalla de menos de 500 px para ahorrar memoria.
**Respuesta correcta:** A
**Retroalimentación:** Las guías de Runway Gen-4 References recomiendan archivos nítidos de al menos 1024 px en su lado más corto y aprovechar hasta 3 referencias etiquetadas (`@personaje`, `@prop`, `@locación`) para estabilizar identidad y contexto. Las opciones B, C y D provocan pérdida de detalle, confusión visual y deformaciones al animar.

### Pregunta 4

¿Qué condiciones de captura o generación deben cumplir tus imágenes de referencia (*frontal*, *3/4* y *perfil*) para funcionar de manera óptima?
- A) Fondo lleno de muebles coloridos, contraluz dramático y manos cubriendo la boca del personaje.
- B) Seis poses distintas apiñadas y muy pequeñas dentro de un solo archivo de baja resolución.
- C) Filtro blanco y negro con grano fuerte para ocultar el color verdadero del personaje.
- D) Fondo limpio y neutro, iluminación uniforme y sin obstrucciones en el rostro o los accesorios clave.
**Respuesta correcta:** D
**Retroalimentación:** Un fondo neutro, luz pareja y cero obstrucciones permiten que el modelo lea con exactitud color, forma y rasgos sin propagar sombras o muebles ajenos a otras escenas. A contamina la referencia, B reduce el detalle útil por rostro y C elimina la información cromática.

### Pregunta 5

¿Cuál es la ventaja principal de separar cada *prompt* en un **Bloque Fijo** literal y un **Bloque Variable**?
- A) Obliga a cambiar el estilo de dibujo en cada episodio para sorprender a la audiencia.
- B) Permite eliminar por completo las hojas de personaje.
- C) Evita la deriva visual (*drift*) al mantener constantes estilo, paleta, identidad y locación, permitiendo variar únicamente plano, acción, emoción y mirada.
- D) Hace innecesario revisar las imágenes antes de publicarlas.
**Respuesta correcta:** C
**Retroalimentación:** Copiar y pegar literalmente el Bloque Fijo impide que los sinónimos activen estilos distintos entre tomas consecutivas. A provoca inconsistencia, B ignora el valor insustituible de las referencias visuales y D omite el control de calidad obligatorio.

### Pregunta 6

¿Por qué resulta riesgoso generar el plano 6 usando el plano 5 como base, y luego el plano 7 usando el plano 6, en lugar de volver siempre a la referencia maestra original?
- A) Porque los archivos se vuelven más pequeños y pierden sonido.
- B) Porque encadenar generaciones provoca deriva generacional acumulada: cada salto degrada nitidez, altera proporciones y multiplica artefactos.
- C) Porque las leyes de plataforma prohíben reutilizar imágenes propias.
- D) Porque elimina automáticamente las gafas y moños solo en los capítulos pares.
**Respuesta correcta:** B
**Retroalimentación:** Al partir de salidas intermedias que ya contienen micro-errores, el modelo hereda y exagera esos defectos en cadena. Regresar a la referencia maestra original mantiene intactos los rasgos de la temporada. A, C y D no explican correctamente el fenómeno técnico.

### Pregunta 7

Si en el Bloque Fijo de una locación se especifica *«iluminación fría azul-blanca de refrigerador y animación 3D estilizada»*, ¿qué error aparece al escribir en el Bloque Variable *«atardecer cálido naranja en cómic 2D de tinta negra»*?
- A) Ningún error; la IA mezcla ambos estilos con absoluta coherencia siempre.
- B) Un ahorro de tiempo en la escritura de subtítulos.
- C) Una mejora automática del eje de mirada.
- D) Una contradicción directa entre Bloque Fijo y Bloque Variable que rompe la continuidad de estilo e iluminación con los planos vecinos.
**Respuesta correcta:** D
**Retroalimentación:** El Bloque Variable solo debe cambiar encuadre, acción, emoción y dirección de mirada, nunca contradecir la técnica artística ni la luz de la locación fija. A produce resultados erráticos, mientras B y C no tienen relación con el conflicto visual creado.

### Pregunta 8

En una escena de discusión bajo la **regla de los 180°**, si Fresa Valentina aparece a la izquierda mirando hacia la derecha del cuadro en el Plano 1, ¿hacia dónde debe mirar Aguacate Beto en su contraplano individual (Plano 2)?
- A) Hacia la izquierda del cuadro, de modo que las miradas se crucen y sostengan la sensación de conversación real.
- B) También hacia la derecha para que ambos parezcan ver una película lejos de la escena.
- C) Hacia arriba mirando el techo durante toda su réplica.
- D) Exactamente de espaldas a la cámara sin mostrar el rostro.
**Respuesta correcta:** A
**Retroalimentación:** Mantener direcciones opuestas en plano y contraplano (`→` frente a `←`) respeta el eje de mirada (*eyeline match*) y la regla de los 180°, evitando desorientación espacial. Las opciones B, C y D desconectan visualmente el diálogo entre ambos personajes.

### Pregunta 9

¿En qué momento resulta riesgoso corregir un error de eje de mirada simplemente aplicando un **volteo horizontal (*flip*)** en edición?
- A) Únicamente cuando el archivo está guardado en formato PNG.
- B) Nunca; el volteo horizontal funciona sin defectos en cualquier imagen animada.
- C) Cuando el personaje tiene una hoja, moño o accesorio asimétrico, hay texto legible en la escena o la iluminación lateral entra desde una dirección fija.
- D) Solo cuando la escena ocurre de día.
**Respuesta correcta:** C
**Retroalimentación:** Espejar una imagen invierte accesorios característicos, texto de etiquetas/recibos y el lado desde donde entra la luz del escenario, rompiendo la continuidad visual. A carece de fundamento técnico, B es falso y D no describe el riesgo real de asimetría.

### Pregunta 10

¿Por qué debes realizar una **auditoría visual cuadro por cuadro** de todas las imágenes fijas del capítulo **antes** de pasarlas a animación imagen-a-video?
- A) Porque los modelos de animación siempre corrigen mágicamente ojos torcidos y dedos extra.
- B) Porque las deformaciones, pérdidas de accesorios y fallos de encuadre presentes en el fotograma inicial suelen amplificarse durante la animación, multiplicando tiempo perdido y descartes.
- C) Porque la auditoría cambia automáticamente el formato de horizontal a vertical.
- D) Porque elimina la necesidad de grabar o generar voces expresivas.
**Respuesta correcta:** B
**Retroalimentación:** En flujos imagen-a-video, el fotograma inicial actúa como verdad base: cualquier artefacto anatómico o de continuidad suele exagerarse al cobrar movimiento. A es falso, y C y D confunden funciones distintas del proceso productivo.

---

## F. Cierre

- **Síntesis del módulo:** En este módulo convertiste tus personajes y guiones en un sistema de dirección de arte sólido y replicable: tradujiste los principios clásicos (*Staging*, *Solid Drawing*, *Exaggeration* y *Appeal*) a encuadres verticales limpios, construiste hojas de personaje y flujos de hasta 3 referencias etiquetadas con `@` siguiendo estándares técnicos tipo Runway Gen-4 References (frontal, 3/4 y perfil a ≥1024 px), blindaste tu estilo mediante *prompts* modulares (Bloque Fijo vs. Bloque Variable) y dominaste kits de expresiones, eje de mirada, regla de los 180° y auditoría cuadro por cuadro antes de animar.
- **Conceptos clave:** *Staging*, *Solid Drawing*, *Exaggeration*, *Appeal*, *Character Turnaround*, referencias `@`, resolución mínima de 1024 px, Bloque Fijo vs. Bloque Variable, deriva visual (*drift*), kit de expresiones, eje de mirada, regla de los 180°, auditoría cuadro por cuadro.
- **Qué debes dominar antes de avanzar:**
  - Evaluar una imagen fija en `9:16` verificando contraste figura-fondo, volumen coherente, emoción legible y carisma.
  - Preparar referencias limpias (frontal, 3/4 y perfil) de ≥1024 px en el lado más corto sobre fondo neutro y luz uniforme, sin obstrucciones.
  - Escribir plantillas modulares donde el Bloque Fijo permanezca inalterable y solo varíen plano, acción, emoción y mirada.
  - Auditar una tira completa de fotogramas revisando accesorios, regla de los 180°, anatomía y zonas seguras antes de animar.
- **Referencias utilizadas:**
  - Thomas, F., & Johnston, O. (s. f.). *The Illusion of Life: Disney Animation* (sitio oficial de consulta sobre principios de animación). https://www.frankanollie.com/
  - Runway Academy. (s. f.). *Gen-4 References & Character Consistency Guides*. https://academy.runwayml.com/
  - Google DeepMind. (s. f.). *Veo — Generative Video Technology*. https://deepmind.google/technologies/veo/
  - Adobe Learn. (s. f.). *Storytelling, Framing & Creative Cloud Tutorials*. https://helpx.adobe.com/creative-cloud/tutorials-explore.html
  - OpenAI Help Center. (s. f.). *Prompt Engineering & Safety Practices*. https://help.openai.com/
  - Pixar in a Box / Khan Academy. (s. f.). *The Art of Storytelling*. https://www.khanacademy.org/computing/pixar/storytelling
