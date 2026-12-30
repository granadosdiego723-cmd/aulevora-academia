# MÓDULO 4 — Animación Cuadro a Cuadro, Captura en Dragonframe y Actuación Física

## A. Identificación del módulo

- **Nombre del curso:** Cine Stop Motion e Inteligencia Artificial: De la Artesanía Táctil al Flujo Híbrido
- **Código del curso:** `AU-AC-101`
- **Número de módulo:** Módulo 4 de 6
- **Título del módulo:** Animación Cuadro a Cuadro, Captura en Dragonframe y Actuación Física
- **Duración estimada:** 2 horas académicas (lectura profunda, configuración de captura, práctica de animación a 12 fps y evaluación)
- **Objetivo general:** Ejecutar secuencias expresivas de animación stop motion a 12 fps (*on twos*) aplicando los principios físicos del movimiento medidos en milímetros, dominando el flujo de captura en Dragonframe o Stop Motion Studio, operando *rigs* de vuelo con la Regla de Oro del *Clean Plate* y construyendo actuación emocional mediante *micro-acting* y pausas dramáticas.
- **Resultados de aprendizaje esperados:**
  1. Calcular y ejecutar curvas físicas de aceleración (*ease-in / ease-out*), anticipación, arcos naturales y acción secundaria (*overlapping*) en desplazamientos milimétricos reales.
  2. Operar el entorno de captura profesional (*Live View*, *Onion Skinning*, conmutación rápida *toggle*, guías vectoriales de arcos y hoja de exposición *X-Sheet* de audio).
  3. Instalar *rigs* de vuelo y sujeción con anclaje trasero, control de sombras y captura obligatoria de *Clean Plate* previo para limpieza impecable en posproducción.
  4. Dirigir actuación íntima y creíble mediante respiración sutil, parpadeos expresivos (*blinks*), cambios de mirada y pausas de lectura (*holds*), apoyado por planificación de *timing* con IA.

---

## B. Introducción

### Importancia del módulo

Una marioneta magistralmente esculpida y un set miniatura iluminado con óptica de cine siguen siendo objetos inmóviles hasta el instante en que el animador introduce el tiempo. En la animación por computadora 3D, un algoritmo interpola automáticamente las posiciones intermedias entre la pose A y la pose B siguiendo una curva Bézier editable; en stop motion, en cambio, **el animador es el motor de física**. Cada milímetro que recorre una mano de fieltro o un torso de silicona frente al lente determina si el espectador percibe un objeto rígido movido por dedos humanos o un ser vivo que respira, duda, pesa y siente gravedad.

Este módulo reúne los pilares técnicos y dramáticos que hicieron célebres a producciones como ***Wildwood*** (LAIKA, 2026), ***Guillermo del Toro's Pinocchio*** (ShadowMachine, 2022) y ***Memoir of a Snail*** (Adam Elliot, 2024): el control milimétrico del espaciado (*spacing*), la disciplina de captura en **Dragonframe 5** (o **Stop Motion Studio Pro** en entorno móvil), la ingeniería de *rigs* de vuelo acompañada siempre por una placa limpia (*Clean Plate*) y el arte silencioso del ***micro-acting***. Dominar esta fase convierte tu mesa de trabajo en un escenario actoral real.

### Relación con el resto del curso

Este módulo capitaliza directamente el set asegurado, enfocado manualmente y libre de *flicker* que construiste en el Módulo 3. La secuencia animada a 12 fps junto con su *Clean Plate* fotográfico serán la materia prima exacta que intervendrás en el Módulo 5 para borrar soportes metálicos con IA, añadir extensiones atmosféricas e igualar color fílmico, y que luego cobrarán vida sensorial completa en el Módulo 6 mediante *foley* físico y montaje final.

```
[ CLEAN PLATE OBLIGATORIO ] ──▶ [ ONION SKIN + TOGGLE EN DRAGONFRAME ] ──▶ [ EASE-IN / EASE-OUT EN MM ]
                                                                                       │
               [ MICRO-ACTING Y PAUSAS ] ◀────────────── [ RIGS DE VUELO Y ANCLAJE ]
```

---

## C. Temas desarrollados

### Lección 4.1: Principios de animación aplicados a la física real (Espaciado, peso y arcos en milímetros)

#### 1. Concepto y fundamento técnico

En stop motion no existe el botón "deshacer" de una curva digital ni interpoladores automáticos: toda sensación de peso, velocidad, elasticidad o agotamiento se construye directamente mediante dos variables físicas complementarias:

- **Ritmo (*Timing*):** Cuántos fotogramas (o cuántas poses a 12 fps *on twos*) dura una acción completa. Un giro de cabeza de 4 poses (~0.33 segundos) comunica sobresalto o alerta; el mismo giro en 16 poses (~1.33 segundos) transmite tristeza, cautela o solemnidad.
- **Espaciado (*Spacing*):** Qué distancia exacta en milímetros recorre cada articulación entre una fotografía y la siguiente. Un espaciado constante (`5 mm → 5 mm → 5 mm → 5 mm`) se percibe mecánico y robótico; un espaciado progresivo (`1 mm → 2 mm → 4 mm → 6 mm → 6 mm → 4 mm → 2 mm → 1 mm`) recrea la inercia muscular y gravitatoria de un ser vivo.

Sobre esta base se despliegan cuatro principios clásicos adaptados a la física de mesa:

1. **Aceleración y desaceleración (*Ease-in / Ease-out*):** Las poses se agrupan más juntas al arrancar y al frenar, y se separan más en el pico de velocidad intermedia.
2. **Anticipación (*Anticipation*):** Antes de un movimiento grande hacia una dirección, el cuerpo realiza un contramovimiento breve de 2 a 4 poses (flexionar rodillas antes de saltar, retraer el brazo antes de lanzar, desviar la mirada antes de girar el cuello). Esto prepara la lectura visual del espectador y transmite acumulación de energía.
3. **Arcos naturales (*Arcs*):** Las articulaciones biológicas rotan alrededor de pivotes (hombros, codos, cuello, caderas), por lo que nunca describen líneas rectas rígidas. Trazar trayectorias curvas en cada extremidad elimina instantáneamente la rigidez de "juguete".
4. **Acción secundaria y seguimiento (*Follow-through / Overlapping*):** No todas las partes del cuerpo se detienen en el mismo cuadro. Cuando una marioneta frena tras correr, su torso se estabiliza primero, pero su capa de lana, bufanda, cabello o sombrero continúa avanzando por inercia durante 2 a 4 poses adicionales antes de asentarse. En ***Wildwood*** (2026), los vestuaristas de LAIKA cosieron alambre fino de cobre y latón dentro de los dobladillos de abrigos y capas precisamente para esculpir el viento y el *follow-through* cuadro a cuadro con naturalidad poética.

#### 2. Profundización aplicada: el puente entre peso percibido y tiempo de caída

La gravedad real obedece a una progresión cuadrática (`1×, 3×, 5×, 7×` en distancia por intervalo de tiempo): cuando un objeto pesado cae, recorre poca distancia en los primeros cuadros y acelera abruptamente hasta el impacto. Si animas un salto o la caída de una manzana con pasos iguales, parecerá flotar bajo el agua. Por el contrario, exagerar ligeramente la compresión al aterrizar (2 poses bajando el torso y doblando rodillas antes de recuperar la postura vertical) convence al cerebro de que una marioneta de 90 gramos pesa como un cuerpo real.

#### 3. Matriz comparativa de espaciado físico a 12 fps (*on twos*)

| Tipo de acción en escena | Duración sugerida (poses a 12 fps) | Patrón de espaciado en milímetros | Sensación dramática resultante |
| :--- | :--- | :--- | :--- |
| **Giro cauteloso de cabeza** | 8 a 10 poses (~0.75 s) | `1 → 2 → 3 → 4 → 4 → 3 → 2 → 1 mm` | Curiosidad reflexiva, presencia orgánica |
| **Sobresalto repentino** | 3 a 4 poses + 6 poses de pausa | `2 → 9 → 4 → 1 mm` (+ *settle* de ropa) | Impacto inmediato, alerta emocional |
| **Paso de caminata estándar** | 6 poses por paso (12 poses ciclo completo) | Arco en pie: eleva en `2–4–5 mm`, cae firme en `3–1 mm` | Caminata natural con peso y cadera |
| **Salto con anticipación** | 3 poses abajo + 6 en aire + 3 aterrizaje | Anticipa `-3 mm`; despega `8 → 5 → 2 → 2 → 5 → 8 mm` | Gravedad creíble y energía elástica |

#### 4. Análisis paso a paso de un movimiento expresivo con acción secundaria

1. **Bloquea la trayectoria antes de disparar:** Mueve tu marioneta en seco desde la pose inicial hasta la final para verificar que el alambre o esqueleto no choca con decorados ni pierde equilibrio.
2. **Define el número total de poses:** Si deseas que un brazo levante una linterna en 1 segundo a 12 fps, cuentas con exactamente 12 poses.
3. **Reparte los milímetros en papel o en tu pantalla:** Reserva poses 1–2 para una leve anticipación hacia abajo (`-2 mm`), poses 3–9 para el ascenso en arco (`2 → 4 → 6 → 6 → 4 → 2 mm`) y poses 10–12 para el frenado suave (`1 → 0.5 mm`) mientras la linterna oscila ligeramente por inercia (*overlapping*).
4. **Verifica la silueta en cada pose:** Asegúrate de que el brazo no se pierda pegado contra el pecho; una silueta clara permite leer la acción incluso en un plano general.

#### 5. Reflexión guiada y autochequeo

- **Pregunta de análisis:** Si animas a tu personaje intentando levantar una caja metálica pesada en el mismo tiempo (6 poses) y con el mismo espaciado con el que levanta una pluma, ¿qué principio estás rompiendo?
- **Autochequeo rápido:** Una caja pesada exige anticipación más prolongada, inclinación contraria del torso para compensar el centro de gravedad, inicio muy lento (`0.5 → 1 → 1.5 mm`) y un leve temblor de esfuerzo antes de despegar del suelo.

#### 6. Errores frecuentes y cómo evitarlos

- **Animar a "ojo veloz" con saltos de 2 a 3 centímetros por pose:** La acción completa termina en un parpadeo ilegible de 0.3 segundos. *Corrección:* Mide mentalmente en milímetros y usa una aguja de referencia (*surface gauge*) o las marcas de pantalla.
- **Mover todas las extremidades al mismo tiempo y detenerlas juntas ("síndrome de bloque"):** Quiebra el inicio y cierre de cada parte por 1 o 2 poses (primero miran los ojos, luego gira la cabeza, después responden los hombros y finalmente se acomoda la bufanda).

#### 7. Resumen de la lección

El realismo táctil en stop motion surge de traducir las leyes de la física a milímetros por fotografía: *ease-in/ease-out* modela la inercia, la anticipación orienta al espectador, los arcos evitan movimientos robóticos y el *overlapping* en telas y accesorios confirma que el mundo tiene peso y aire.

---

### Lección 4.2: Flujo profesional con Dragonframe 5 y alternativas accesibles en móvil

#### 1. Concepto y fundamento técnico

**Dragonframe 5** es el estándar universal en estudios de animación stop motion —utilizado en ***Wildwood*** y ***Coraline*** (LAIKA), ***Pinocchio*** (ShadowMachine), ***Chicken Run: Dawn of the Nugget*** (Aardman) e ***Isle of Dogs*** (Wes Anderson)—. Su poder radica en que desacopla el control de cámara de tus manos: nunca tocas el cuerpo físico de la cámara, visualizas la señal *Live View* en un monitor grande y comparas tu pose actual con las fotos previas antes de disparar el obturador.

Si estás produciendo desde un teléfono o tablet, **Stop Motion Studio Pro** adopta exactamente esta misma arquitectura visual en una interfaz móvil ligera, permitiéndote aprender la disciplina de estudio sin requerir una inversión inicial costosa.

#### 2. Las 5 herramientas críticas del espacio de captura

1. ***Live View* + *Onion Skinning* (Papel Cebolla):** Superpone de manera semitransparente entre 1 y 4 fotografías ya capturadas sobre la señal en vivo de la cámara. Así compruebas con exactitud milimétrica cuánto avanzó cada extremidad respecto a la pose anterior.
2. **Conmutación rápida (*Toggle / Stepping*):** Alternar instantáneamente con una tecla (en Dragonframe, las teclas `1` y `2` o flechas del teclado numérico) entre el último cuadro fotografiado y la señal *Live View*. Esta técnica es incluso más sensible al ojo humano que el papel cebolla para detectar si un árbol, una silla o un pie se desplazó accidentalmente 0.5 mm.
3. **Capas vectoriales de arcos y guías (*Drawing Layers*):** Permiten dibujar líneas de arco, puntos de espaciado (*increment ticks*), líneas de horizonte o rejillas de tercios directamente sobre el monitor sin que jamás queden impresas en la fotografía final.
4. ***X-Sheet* (Hoja de Exposición de Audio):** Al importar un archivo `.wav` de diálogo, narración o música, Dragonframe desglosa la onda sonora cuadro a cuadro. Puedes asignar cada *visema* (forma de boca abierta, cerrada, vocal "O", consonante "F/V") a un número de cuadro exacto para lograr sincronía labial impecable.
5. **Reproducción en bucle corto (*Short Play / Loop*):** Reproducir en bucle los últimos 8 a 15 cuadros cada vez que capturas un bloque de poses te permite juzgar el ritmo real sobre la marcha antes de avanzar demasiado lejos en una dirección equivocada.

#### 3. Matriz comparativa de entornos de captura stop motion

| Característica operativa | Dragonframe 5 (Estudio / DSLR-Mirrorless) | Stop Motion Studio Pro (Móvil / Tablet) | Impacto en tu flujo de rodaje |
| :--- | :--- | :--- | :--- |
| **Control manual de cámara** | Control total por USB (ISO, obturación, apertura, RAW) | Bloqueo manual de exposición, foco y balance de blancos | Evita *flicker* y variaciones de foco entre fotos |
| ***Onion Skin* y *Toggle*** | Múltiples capas con tinte cromático y conmutación por teclado | Deslizador de opacidad y vista previa rápida en pantalla | Garantiza continuidad milimétrica y recuperación ante golpes |
| **Guías vectoriales de arcos** | Dibujo libre con puntos de espaciado y trazado de curvas | Rejilla básica y superposición de guías de encuadre | Permite planear saltos, vuelos y caminatas limpias |
| **Sincronía de audio (*X-Sheet*)** | Desglose fonético cuadro a cuadro + librería de bocas | Pista de audio de referencia con marcadores simples | Indispensable si el personaje habla o sigue un compás musical |

#### 4. Análisis paso a paso de una sesión profesional de captura

1. **Prepara la carpeta del plano con nomenclatura limpia:** Por ejemplo, `ESC01_PL03_12FPS_v01`. Nunca mezcles secuencias distintas en un mismo proyecto.
2. **Conecta cámara y bloquea configuración manual:** En Dragonframe ve a la pestaña *Cinematography*, fija ISO `100–200`, apertura `f/8` a `f/11`, balance de blancos en Kelvin fijos y formato `RAW + JPG` (el JPG acelera la vista previa y el RAW guarda máximo rango dinámico para color).
3. **Traza tu guía de arco sobre *Drawing Layers*:** Marca el punto inicial, la curva de desplazamiento y pequeñas rayitas donde debería caer cada pose siguiendo tu patrón *ease-in/ease-out*.
4. **Dispara y revisa en ciclos cortos:** Cada 6 poses activa *Short Play* a 12 fps (`on twos` en línea de tiempo de 24 fps). Corrige cualquier tropiezo de ritmo de inmediato.
5. **Usa *Toggle* tras cada manipulación arriesgada:** Si tu manga rozó el decorado mientras ajustabas la cabeza, alterna entre la última foto y *Live View* hasta devolver la pieza desplazada exactamente a su posición original.

#### 5. Reflexión guiada y autochequeo

- **Pregunta de análisis:** ¿Por qué muchos animadores veteranos prefieren alternar rápidamente (*toggle*) entre la foto anterior y el *Live View* en lugar de animar todo el tiempo con el *Onion Skin* al 50 %?
- **Autochequeo rápido:** Con el *Onion Skin* al 50 % las sombras y texturas del fondo se superponen y pueden ocultar pequeños corrimientos; el parpadeo alterno del *toggle* hace saltar a la vista instantáneamente cualquier objeto del set que se movió por error.

#### 6. Errores frecuentes y cómo evitarlos

- **Capturar con las manos o herramientas todavía dentro de una esquina del encuadre:** Revisa siempre las 4 esquinas del monitor antes de pulsar disparo, y borra el cuadro intruso al instante si aparece un dedo o pinza.
- **No activar el modo *on twos* desde el inicio en la línea de tiempo de 24 fps:** Si animas pensando en 12 poses por segundo pero reproduces a 24 poses distintas por segundo, tu animación correrá al doble de velocidad y parecerá frenética.

#### 7. Resumen de la lección

Dragonframe 5 y Stop Motion Studio Pro transforman la captura fotográfica en un laboratorio de precisión visual: combinando *Onion Skinning*, *Toggle* rápido, guías vectoriales de arcos, *X-Sheet* de audio y *Short Play* constante, aseguras fluidez y continuidad sin depender del azar.

---

### Lección 4.3: *Rigs* de vuelo, sujeción y la Regla de Oro del *Clean Plate* (Placa Limpia)

#### 1. Concepto y fundamento técnico

En ***Wildwood*** (LAIKA, 2026), una de las hazañas técnicas más complejas fue coreografiar batallas dinámicas del ejército de coyotes y vuelos majestuosos de un águila gigante sobre bosques en miniatura. En el mundo físico, una marioneta no puede suspenderse sola en el aire ni inclinarse en pleno salto sin desplomarse por gravedad. Para vencer la física, el cine stop motion emplea ***rigs* articulados**: brazos metálicos rígidos con rótulas y tornillos de ajuste fino anclados a una base pesada fuera del encuadre, que sujetan al personaje desde un punto oculto (una tuerca empotrada en la espalda, la cadera o la nuca).

Sin embargo, el uso de un *rig* exige una disciplina fotográfica innegociable que divide a los aficionados de los estudios profesionales:

> **LA REGLA DE ORO DEL *CLEAN PLATE* (PLACA LIMPIA):** Antes de introducir el *rig* y la marioneta en el set —y nuevamente al finalizar el plano si cambió mínimamente la atmósfera—, captura **siempre de 3 a 5 fotografías del escenario completamente vacío** con exactamente la misma posición de cámara, enfoque, apertura e iluminación. Esta placa limpia conserva los píxeles fotográficos reales del fondo que luego permitirán a las máscaras neuronales del Módulo 5 borrar el soporte metálico sin inventar texturas falsas ni generar parpadeos.

#### 2. Profundización aplicada: ingeniería de *rigs* limpios para borrado con IA

Aunque en el Módulo 5 dispondrás de herramientas poderosas como **Magic Mask** (DaVinci Resolve) y **SAM 2** (Segment Anything Model 2), ningún algoritmo hace milagros si el *rig* fue mal colocado en el set. Cuanto más limpia sea la geometría del soporte durante el rodaje, más rápido e invisible será su borrado posterior:

1. **Anclaje estrictamente trasero:** Nunca cruces el brazo metálico por delante del rostro, los ojos o las manos principales del personaje. Entra siempre por la espalda, la parte trasera de la cintura o el costado opuesto a la cámara.
2. **Control activo de la sombra del *rig*:** Un error clásico es ocultar bien el brazo detrás del cuerpo, pero olvidar que la luz principal proyecta una enorme sombra negra del tubo metálico sobre el rostro o el pecho de la marioneta. Ajusta ligeramente el ángulo del *rig* o la altura de la lámpara para que la sombra caiga sobre una zona simple del fondo cubierta por tu *Clean Plate*.
3. **Color mate de contraste limpio:** Envuelve los tubos metálicos brillantes con cinta gaffer mate (negra o gris neutro) para evitar reflejos especulares que reboten luz de color sobre la tela o la plastilina del personaje.
4. **Alternativas accesibles de mesa para producciones independientes:** No necesitas un *winder rig* industrial de 400 dólares para empezar. Un alambre de aluminio grueso trenzado (3 mm) fijado a una base pesada de madera o bloque de plastilina industrial, un brazo articulado económico (*magic arm* con pinza C) o una "tercera mano" de soldadura electrónica permiten sostener saltos, vuelos y poses de equilibrio con excelente estabilidad.

#### 3. Matriz comparativa de técnicas de sujeción en stop motion

| Tipo de acción en escena | Sistema de sujeción recomendado | ¿Requiere *Clean Plate*? | Ventaja principal en rodaje y posproducción |
| :--- | :--- | :--- | :--- |
| **Caminata normal en suelo firme** | Tornillos pasantes bajo el tablero (*tie-downs*) o imanes de neodimio | Opcional (buena práctica) | Cero soportes visibles en cuadro; no requiere borrado posterior |
| **Salto corto o tropiezo en el aire** | Alambre grueso / *rig* casero anclado detrás de la cadera | Sí, obligatorio (3–5 fotos) | Fácil de posicionar en arco y muy rápido de limpiar con placa limpia |
| **Vuelo sostenido estilo *Wildwood*** | *Winder rig* o *magic arm* rígido con base pesada fuera de cuadro | Sí, obligatorio + foto de sombra | Permite ajustes suaves de altura y rotación sin vibraciones |
| **Objetos volando (hojas, piedras)** | Hilo de pescar fino mate o varilla delgada desde atrás | Sí, obligatorio | Permite controlar el espaciado milimétrico de partículas en el aire |

#### 4. Análisis paso a paso para rodar un plano aéreo o de salto impecable

1. **Bloquea luz, cámara y foco definitivo:** Realiza una foto de prueba con el personaje en su posición de salto para fijar el enfoque y luego retíralo con cuidado.
2. **Captura el *Clean Plate* (cuadros 01 al 05):** Con el escenario 100 % vacío y tus manos fuera del set, dispara 3 a 5 fotos limpias y etiquétalas como `CLEAN_PLATE`.
3. **Instala el *rig* y comprueba sombras en *Live View*:** Posiciona la marioneta en el punto más alto del arco. Verifica que el brazo metálico no tape rasgos críticos y que su sombra no ensucie el rostro.
4. **Anima el arco siguiendo tu guía vectorial:** Ajusta el *rig* cuadro a cuadro respetando anticipación en suelo, aceleración al despegar, desaceleración en la cúspide del salto (*hang time*) y aceleración en la caída.
5. **Toma un *Clean Plate* de respaldo al cerrar:** Si el rodaje duró varias horas, retirar el *rig* al final y disparar 2 placas limpias extra te protege ante cualquier mínimo cambio de temperatura de los LEDs.

#### 5. Reflexión guiada y autochequeo

- **Pregunta de análisis:** ¿Por qué un brazo metálico sin cinta mate puede arruinar el plano incluso si tienes un *Clean Plate* perfecto y usas IA para borrarlo?
- **Autochequeo rápido:** Porque el metal brillante actúa como espejo, arrojando reflejos blancos o de color sobre la espalda o el cabello del personaje y proyectando destellos sobre objetos cercanos que el *Clean Plate* (donde la marioneta no existía) no puede corregir automáticamente.

#### 6. Errores frecuentes y cómo evitarlos

- **Apretar poco las rótulas del *rig*:** A mitad del salto, el peso de la marioneta hace ceder el brazo 4 mm y destruye la fluidez del arco. *Corrección:* Aprieta siempre las mariposas de sujeción y usa una base con contrapeso (libros, pesas o prensa C fijada a la mesa).
- **Olvidar el *Clean Plate* antes de empezar:** Obliga luego a reconstruir el fondo con *inpainting* generativo ciego, arriesgando texturas parpadeantes (*boiling patches*). Conviértelo en tu ritual inquebrantable de cuadro cero.

#### 7. Resumen de la lección

Los *rigs* liberan a tus personajes de la gravedad y habilitan vuelos, caídas y batallas épicas como las de *Wildwood*, siempre que se combinen con anclaje trasero, control de sombras y la disciplina sagrada del *Clean Plate* previo al rodaje.

---

### Lección 4.4: Actuación física, *micro-acting* y el poder de las pausas (*holds*)

#### 1. Concepto y fundamento técnico

Las escenas más memorables de ***Guillermo del Toro's Pinocchio***, ***Memoir of a Snail*** o ***Wildwood*** rara vez son las persecuciones más ruidosas; son los instantes silenciosos donde la marioneta **se detiene, escucha, parpadea y piensa**. A este conjunto de gestos diminutos cargados de vida interior se le denomina ***micro-acting***.

Cuando un personaje deja de moverse por completo y queda congelado en la misma fotografía durante 20 cuadros (*dead hold*), el espectador percibe inconscientemente que la película se pausó y recuerda que está mirando un muñeco de fieltro o resina. En cambio, cuando mantienes la pausa dramática pero introduces vida microscópica (*living hold*), ocurre la verdadera magia cinematográfica:

- **Respiración sutil (*Breathing*):** Elevar ligeramente los hombros y el pecho apenas `0.5 a 1 mm` a lo largo de 6 poses y descenderlos en otras 6 poses transmite calma, expectación o cansancio sin distraer del diálogo.
- **Parpadeos expresivos (*Blinks*):** A 12 fps (*on twos*), un parpadeo orgánico dura entre **2 y 3 poses** (1 pose cerrando rápido, 1 pose completamente cerrado y 1 pose abriendo; o 1 cerrando y 1 abriendo para alerta rápida). Colocar un parpadeo justo antes de un cambio de mirada marca visualmente el nacimiento de un nuevo pensamiento.
- **Movimiento ocular guía (*Eye Lead*):** En humanos reales, los ojos llegan primero al punto de interés y la cabeza los sigue 2 o 3 cuadros después. Animar primero el desvío de pupilas y luego el giro del cuello multiplica instantáneamente la sensación de inteligencia viva.
- **Pausas de lectura (*Holds*):** Después de un descubrimiento, sorpresa o gesto clave, otorga al público entre **8 y 14 poses** (~0.7 a 1.2 segundos) de pausa viva para leer y absorber la emoción antes de cortar al siguiente plano.

#### 2. Profundización aplicada: dirección actoral mediante video de referencia (*Live-Action Reference*)

Todos los animadores de LAIKA, Aardman y ShadowMachine graban una referencia rápida con su propio cuerpo antes de tocar la marioneta. Grábate con tu teléfono interpretando los 5 segundos de tu escena frente a un espejo o cámara fija, reprodúcelo cuadro por cuadro y observa verdades que tu imaginación suele omitir: dónde baja el peso de tu cadera, en qué cuadro exacto parpadeas al cambiar de idea y cuánto tiempo tardas realmente en girar los hombros después de oír un ruido.

#### 3. Prompt de IA reutilizable — Entrenador de Timing y Hoja de Exposición (*X-Sheet*)

```text
Actúa como un animador líder de stop motion con experiencia en producciones tipo LAIKA (Wildwood) y ShadowMachine (Pinocchio).
Necesito planificar el timing y el espaciado cuadro a cuadro a 12 fps (on twos) para una toma de [ej. 6 segundos = 72 poses].

Acción del plano: [ej. Un personaje pequeño de fieltro escucha un crujido en el bosque, se detiene en seco, parpadea con cautela, desvía primero los ojos, gira lentamente la cabeza hacia la izquierda y sostiene una linterna hacia adelante].

Entrégame una tabla de X-Sheet simplificada con:
1. Rango de poses (ej. 01–10, 11–14, 15–26...).
2. Acción física y principio aplicado (anticipación, eye lead, ease-in/out, living hold, overlapping).
3. Desplazamiento aproximado en milímetros por pose.
4. Momento exacto para insertar un parpadeo de 2–3 poses y micro-respiración para máximo micro-acting.
```

#### 4. Análisis paso a paso para inyectar alma en una toma de 5 segundos (60 poses)

1. **Poses 01–14 (Entrada con peso):** El personaje da dos pasos hacia el claro con leve vaivén vertical de cabeza y balanceo suave de la linterna.
2. **Poses 15–20 (Detención y *overlapping*):** Los pies se plantan en la pose 16, pero la capa de lana y la linterna continúan balanceándose hasta asentarse en la pose 20.
3. **Poses 21–24 (Parpadeo y *Eye Lead*):** Al oír un crujido fuera de cuadro, los ojos parpadean (poses 21–23) y miran hacia la izquierda en la pose 24.
4. **Poses 25–36 (Giro cauteloso con *ease-in/out*):** La cabeza gira progresivamente (`1 → 2 → 3 → 4 → 4 → 3 → 2 → 1 mm`) acompañada por un giro leve de hombros 2 poses después.
5. **Poses 37–60 (*Living Hold* emocional):** El personaje mantiene la postura alerta respirando `0.8 mm` mientras adelanta la linterna apenas `4 mm` en 10 poses, cerrando la toma con máxima tensión narrativa.

#### 5. Reflexión guiada y autochequeo

- **Pregunta de análisis:** ¿Por qué un animador principiante suele sobre-animar haciendo que la marioneta mueva brazos, cabeza y pies sin parar durante toda la escena, y qué consigue en realidad con ello?
- **Autochequeo rápido:** El movimiento incesante satura la atención del espectador y vuelve la actuación caricaturesca o confusa; alternar acciones claras con pausas vivas (*living holds*) crea contraste rítmico y permite sentir la emoción del personaje.

#### 6. Errores frecuentes y cómo evitarlos

- **Congelar la misma foto repetida (*dead hold*) durante 2 segundos:** Rompe la ilusión de vida y se nota un "corte congelado" porque desaparece el ligero *boil* fotográfico. *Corrección:* Dispara siempre fotos reales nuevas con micro-respiración o movimientos de `0.5 mm`.
- **Parpadeos demasiado lentos (8 a 10 poses a 12 fps):** Hacen que el personaje parezca somnoliento o enfermo en lugar de alerta. Salvo que busques cansancio deliberado, mantén los parpadeos naturales en 2 a 3 poses.

#### 7. Resumen de la lección

La actuación física en stop motion no depende de hacer grandes acrobacias, sino de revelar pensamiento interior: anticipar el giro con la mirada (*eye lead*), dosificar parpadeos de 2–3 poses, sostener pausas vivas con micro-respiración y validar el ritmo grabando tu propia referencia actoral.

---

## D. Actividad práctica guiada

### Taller del Módulo 4: Plano de Actuación, *Micro-Acting* y Salto Controlado con *Rig*

#### Guía técnica de referencia rápida — Solución a los 3 errores más comunes
1. **Animar demasiado rápido (saltos enormes entre fotos):** Mover una extremidad 3 cm por cuadro hace ilegible la acción. *Solución:* Planea en milímetros con tu *X-Sheet* y revisa en *Short Play* cada 6 poses.
2. **Olvidar capturar el *Clean Plate* antes de animar con *rig*:** Obliga a reconstruir fondos complejos a ciegas en posproducción. *Solución:* Haz del *Clean Plate* tus 3–5 fotografías obligatorias previas al cuadro 1.
3. **Golpear accidentalmente un accesorio o la marioneta a mitad del plano:** *Solución:* Utiliza *Toggle* (conmutación rápida contra la última foto capturada) para devolver la pieza al milímetro exacto sin reiniciar la secuencia.

#### Pasos verificables de la práctica (4 a 6 segundos a 12 fps = 48 a 72 poses)
1. **Prepara tu *X-Sheet* con IA:** Usa el prompt de la Lección 4.4 para dividir tus 48–72 poses en bloques claros (entrada, pausa con parpadeo/giro, anticipación y salto).
2. **Captura tu *Clean Plate*:** Con la cámara fija en manual y el set vacío, dispara 3 fotografías limpias y guárdalas en una subcarpeta `00_CLEAN_PLATE`.
3. **Anima la actuación inicial (poses 01–30):** Haz entrar al personaje, detente con *living hold*, ejecuta un parpadeo de 2–3 poses y un giro de cabeza con *ease-in/ease-out* medido en milímetros.
4. **Anima el salto asistido por *rig* (poses 31–60):** Agrega 3 poses de anticipación agachándose, acopla tu *rig* por la espalda (vigilando su sombra), anima el arco del salto con *hang time* en la cima y concluye con aterrizaje y *follow-through* de ropa.
5. **Exporta la secuencia cruda:** Guarda tu video a **12 fps dentro de contenedor de 24 fps** junto a tu *Clean Plate*; serán tu materia prima exacta para la limpieza con IA del Módulo 5.

#### Checklist de avance del Módulo 4
- [ ] Apliqué aceleración (*ease-in/ease-out*), anticipación y arcos suaves midiendo desplazamientos en milímetros.
- [ ] Capturé primero un *Clean Plate* (3–5 fotos del escenario vacío) con la misma cámara, foco e iluminación.
- [ ] Utilicé *Onion Skinning*, conmutación rápida (*Toggle*) y *Short Play* para asegurar fluidez continua.
- [ ] Incluí al menos una pausa viva (*living hold*) y gestos de *micro-acting* (parpadeo de 2–3 poses, *eye lead* o micro-respiración).


---

## E. Evaluación del Módulo 4 (10 reactivos de opción múltiple)

### Pregunta 1
¿Cómo se logra una aceleración y desaceleración orgánica (*ease-in / ease-out*) al girar la cabeza de una marioneta en stop motion?
- A) Moviendo la cabeza exactamente 10 mm constantes en cada fotografía de principio a fin.
- B) Usando desplazamientos muy pequeños en los primeros cuadros, mayores en el centro del giro y nuevamente muy pequeños al frenar.
- C) Fotografiar únicamente el inicio y el final del giro sin cuadros intermedios.
- D) Agitando la cámara hacia los lados mientras el personaje permanece quieto.
- **Respuesta correcta:** **B**
- **Explicación:** Variar el espaciado físico en milímetros (pequeño → grande → pequeño) imita la inercia real de los cuerpos vivos.

### Pregunta 2
¿Para qué sirve la función de ***Onion Skinning* (papel cebolla)** en Dragonframe o Stop Motion Studio?
- A) Para aplicar un filtro amarillo envejecido sobre toda la película.
- B) Para superponer de forma semitransparente los cuadros anteriores sobre la cámara en vivo y medir con precisión el movimiento actual.
- C) Para borrar automáticamente la música de fondo durante la captura.
- D) Para imprimir rostros 3D directamente desde el teléfono celular.
- **Respuesta correcta:** **B**
- **Explicación:** El papel cebolla permite comparar la nueva posición de la marioneta contra las poses previas y cuidar la fluidez de los arcos.

### Pregunta 3
¿Qué es un ***Clean Plate* (placa limpia)** y cuándo debe capturarse?
- A) Una fotografía del escenario completamente vacío, sin marioneta ni *rigs*, capturada con la misma cámara, foco e iluminación antes o después de la toma.
- B) Una imagen generada desde internet de cualquier bosque para sustituir el fondo.
- C) Un paño de microfibra usado para limpiar la lente al terminar el mes.
- D) El primer borrador del guion sin diálogos.
- **Respuesta correcta:** **A**
- **Explicación:** La placa limpia ofrece la información fotográfica exacta del fondo detrás del soporte metálico, clave para un borrado limpio tradicional o con IA.

### Pregunta 4
Al colocar un *rig* de vuelo para sostener una marioneta en el aire, ¿cuál es la ubicación correcta para facilitar su eliminación posterior?
- A) Cruzando diagonalmente por delante de los ojos y la boca del personaje.
- B) Sujetando al personaje desde atrás (espalda, cadera o nuca) y evitando proyectar sombras duras sobre el rostro.
- C) Colocándolo justo pegado al cristal del lente de la cámara.
- D) Pintándolo con brillantina metálica reflectante hacia la luz principal.
- **Respuesta correcta:** **B**
- **Explicación:** Ocultar el punto de anclaje detrás del cuerpo evita que el soporte tape rasgos faciales o genere reconstrucciones complejas en posproducción.

### Pregunta 5
¿Qué papel cumple la **hoja de exposición (*X-Sheet*) de audio** en Dragonframe?
- A) Desglosa el archivo de voz o música cuadro por cuadro para sincronizar exactamente cada cambio de boca (*visema*) o acento rítmico.
- B) Traduce automáticamente el guion a diez idiomas distintos.
- C) Sustituye por completo el uso de iluminación en el mini-set.
- D) Aumenta la resolución óptica del sensor fotográfico a 16K.
- **Respuesta correcta:** **A**
- **Explicación:** La *X-Sheet* convierte la onda sonora en referencias exactas por número de cuadro, haciendo precisa la sincronización labial y musical.

### Pregunta 6
¿Por qué los vestuarios de películas como *Wildwood* suelen llevar alambre fino cosido dentro de los dobladillos de capas o abrigos?
- A) Para que la ropa pese más de 5 kilogramos y no se mueva nunca.
- B) Para poder esculpir y animar cuadro a cuadro la inercia del viento y la acción secundaria (*overlapping / follow-through*).
- C) Para conducir corriente eléctrica de alto voltaje por la marioneta.
- D) Para evitar que el algodón se queme bajo luces LED frías.
- **Respuesta correcta:** **B**
- **Explicación:** El alambre fino oculto en telas permite que capas, faldas o bufandas reaccionen con retraso físico natural al detenerse el cuerpo o soplar el viento.

### Pregunta 7
¿Qué técnica resulta más efectiva para corregir al milímetro un mueble o accesorio del set que golpeaste por accidente a mitad de la secuencia?
- A) Reiniciar todo el cortometraje desde cero cada vez que ocurre un roce.
- B) Alternar rápidamente (*toggle*) entre el último cuadro fotografiado y la vista en vivo hasta realinear el objeto exactamente en su lugar original.
- C) Apagar la luz principal para que no se note el mueble movido.
- D) Recortar la mitad inferior del encuadre en todos los cuadros restantes.
- **Respuesta correcta:** **B**
- **Explicación:** El *toggling* (alternancia rápida) evidencia de inmediato cualquier desplazamiento mínimo de fondo y permite devolver la pieza a su sitio exacto.

### Pregunta 8
¿Qué se entiende por ***micro-acting*** en stop motion?
- A) Usar marionetas de menos de un milímetro de altura filmadas con microscopio.
- B) Incorporar gestos pequeños pero expresivos —como un parpadeo, una leve inclinación de cabeza o una respiración de 1 mm— durante pausas dramáticas.
- C) Reproducir el video a 500 % de velocidad para terminar antes.
- D) Eliminar toda pausa para que el personaje salte sin parar durante todo el corto.
- **Respuesta correcta:** **B**
- **Explicación:** El *micro-acting* transmite pensamiento interno y emoción genuina, haciendo que la audiencia olvide que observa un objeto inanimado.

### Pregunta 9
¿Para qué sirve introducir **anticipación** antes de una acción principal (por ejemplo, agacharse 2–3 cuadros antes de saltar)?
- A) Para desperdiciar memoria en la tarjeta SD de la cámara.
- B) Para comunicar peso físico real y dirigir la atención del espectador hacia el movimiento que está a punto de ocurrir.
- C) Para ocultar el rostro del personaje durante toda la escena.
- D) Para reemplazar la necesidad de usar un *Clean Plate*.
- **Respuesta correcta:** **B**
- **Explicación:** La anticipación otorga credibilidad gravitatoria y claridad narrativa, evitando movimientos abruptos e inesperados.

### Pregunta 10
A 12 fps (*on twos*), ¿cuánto suele durar un parpadeo natural expresivo en una marioneta?
- A) Entre 2 y 3 poses (aproximadamente 1 cuadro cerrando, 1 cerrado y 1 abriendo).
- B) 48 poses continuas con los ojos cerrados.
- C) Exactamente 0 poses porque las marionetas nunca parpadean.
- D) 120 poses consecutivas.
- **Respuesta correcta:** **A**
- **Explicación:** Un parpadeo breve de 2 a 3 poses a 12 fps (~0.16 a 0.25 s) resulta orgánico, natural y muy útil para marcar cambios de mirada o pensamiento.

---

## F. Cierre del módulo

### Síntesis

En este módulo transformaste la fotografía fija en interpretación viva: tradujiste principios clásicos de física (*ease-in/ease-out*, anticipación, arcos y *overlapping*) a desplazamientos medidos en milímetros, dominaste el flujo de precisión de Dragonframe y Stop Motion Studio (*Onion Skin*, *Toggle*, *Drawing Layers* y *X-Sheet*), integraste *rigs* aéreos con la Regla de Oro del *Clean Plate* y descubriste cómo el *micro-acting* y las pausas vivas construyen verdadera emoción cinematográfica.

### Conceptos clave

- ***Timing* y *Spacing*:** Relación entre la duración total de una acción en poses y la distancia física recorrida entre fotografías consecutivas.
- ***Ease-in / Ease-out* y *Overlapping*:** Aceleración/desaceleración orgánica de cuerpos reales y retraso inercial en telas o accesorios.
- ***Onion Skinning* y *Toggle*:** Superposición semitransparente y conmutación rápida entre la última foto y el *Live View* para control milimétrico.
- ***Clean Plate* (Placa Limpia):** Fotografías previas del escenario vacío bajo exactamente la misma luz y foco para borrar *rigs* limpiamente.
- ***Micro-acting* y *Living Hold*:** Parpadeos de 2–3 poses, *eye lead* y micro-respiración que mantienen viva la marioneta durante pausas dramáticas.

### Qué debe dominar el estudiante

Antes de pasar al Módulo 5, el estudiante debe ser capaz de ejecutar una secuencia de 4 a 6 segundos a 12 fps con espaciado progresivo en milímetros, capturar un *Clean Plate* libre de variaciones de luz, colocar un *rig* trasero sin sombras destructivas y construir una pausa actoral expresiva respaldada por *X-Sheet*.

### Referencias

1. Williams, R. (2012). *The Animator's Survival Kit* (Edición expandida). Faber & Faber. https://www.theanimatorssurvivalkit.com/
2. DZED Systems. (2025). *Dragonframe 5 User Guide — Cinematography, Animation & Audio X-Sheet*. https://www.dragonframe.com/documentation/
3. Purves, B. J. C. (2019). *Stop-Motion Animation: Frame by Frame Film-Making with Puppets and Models* (2.ª ed.). Bloomsbury Visual Arts. https://www.bloomsbury.com/
4. Shaw, S. (2017). *Stop Motion: Craft Skills for Model Animation* (3.ª ed.). Routledge / Focal Press. https://www.routledge.com/

