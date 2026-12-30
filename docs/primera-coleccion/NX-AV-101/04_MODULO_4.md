# AULEVORA — Academia Digital — PRIMERA COLECCIÓN ACADÉMICA

---

# MÓDULO 4: Generación de video
**Curso:** Creación de Videos con Inteligencia Artificial (`AU-AV-101`) | **Nivel:** AULEVORA 01 STARTER | **Escuela:** AULEVORA Media & Production · AI & Technology

---

## A. Identificación

- **Número y nombre del módulo:** Módulo 4 — Generación de video.
- **Duración total:** 2 horas (120 minutos).
  - Lección 4.1: 30 minutos.
  - Lección 4.2: 30 minutos.
  - Lección 4.3: 25 minutos.
  - Actividad práctica: 20 minutos.
  - Evaluación del módulo: 15 minutos.
- **Objetivo particular:** Dirigir la generación de secuencias en movimiento mediante instrucciones claras de acción, movimiento de cámara, iluminación y composición, aplicando control de calidad crítico frente a artefactos visuales y organizando los clips seleccionados para el montaje.
- **Resultados de aprendizaje del módulo:**
  1. Redactar instrucciones efectivas de movimiento diferenciando cuándo conviene usar *text-to-video*, *image-to-video* o animación de fotogramas en editor.
  2. Aplicar vocabulario básico de movimiento de cámara, acción sutil de personajes, iluminación y composición para lograr clips naturales y estables.
  3. Auditar clips generados detectando artefactos comunes y organizar carpetas y nombres de archivos de forma estructurada para posproducción.

---

## B. Introducción

Llegó el momento de dar vida y movimiento a las escenas que diseñaste. Sin embargo, generar video con IA no consiste en pedir "mucha acción espectacular" y cruzar los dedos. De hecho, en el estado actual de la tecnología, **los movimientos sutiles, físicos y bien dirigidos casi siempre se ven más profesionales que las acrobacias caóticas**, porque los modelos mantienen mejor la anatomía, la luz y la continuidad temporal cuando tienen una indicación clara y acotada.

En este módulo aprenderás a dirigir movimiento como un realizador: verás cómo pasar de imagen fija a video (*image-to-video*), cómo elegir movimientos de cámara con propósito narrativo, cómo revisar cada clip con ojo crítico para descartar errores visuales y cómo organizar tus tomas con nomenclatura limpia antes de entrar al editor.

**Importancia del módulo:** Aquí se decide qué material entra realmente a tu línea de tiempo. Saber dirigir el movimiento y filtrar con rigor los clips defectuosos es lo que eleva un experimento amateur a una pieza audiovisual cuidada.

**Relación curricular:**
- **Módulo anterior:** En el **Módulo 3** creaste tu hoja de dirección artística y tus fotogramas clave (*keyframes*) consistentes.
- **Módulo siguiente:** En el **Módulo 5** ensamblarás tus clips organizados en un editor de video, añadirás voz, música, efectos y subtítulos accesibles, y exportarás tu obra final.

---

## C. Lecciones desarrolladas

### Lección 4.1: Instrucciones efectivas para generar secuencias en movimiento

#### 1. Título
Instrucciones efectivas para generar secuencias en movimiento

#### 2. Objetivo
Distinguir los modos de generación de video (*text-to-video*, *image-to-video* y animación de *keyframes* en editor) y redactar instrucciones de movimiento enfocadas en una sola acción física clara.

#### 3. Explicación conceptual completa
Al producir movimiento para tu video existen tres rutas complementarias que todo creador principiante debe conocer:

1. **Texto a video (*Text-to-Video*):** Escribes una descripción y el modelo inventa tanto la apariencia visual como el movimiento. Es útil para planos atmosféricos generales (*B-roll* de paisajes, lluvia, nubes), pero ofrece menos control sobre personajes específicos.
2. **Imagen a video (*Image-to-Video*):** Subes uno de tus fotogramas clave (*keyframes*) del Módulo 3 e indicas **solo cómo debe moverse esa imagen** durante 3 a 5 segundos. Como la composición, el personaje, la luz y la paleta ya están fijados por la imagen, suele ofrecer **mucho mayor control y continuidad**.
3. **Animación controlada en editor (*Plan B siempre gratuito*):** Si en algún momento una plataforma externa limita tu capa gratuita o un plano necesita estabilidad absoluta (por ejemplo, una ilustración detallada), puedes aplicar en cualquier editor gratuito un acercamiento lento (*zoom-in* de 100 % a 106 %) o un paneo suave sobre tu imagen en alta resolución. En documentales y piezas editoriales profesionales esta técnica (conocida como *efecto Ken Burns*) es completamente válida y elegante.

#### 4. Desarrollo de los conceptos principales

##### Estructura de una buena instrucción de movimiento (*Image-to-Video*)
Cuando ya entregas una imagen base, **no repitas párrafos enteros describiendo el vestuario desde cero** (porque el modelo ya lo ve en la imagen); concéntrate en cuatro elementos de dinámica:

1. **Sujeto y acción física concreta:** Qué parte se mueve y cómo (*"la persona levanta lentamente la taza y sonríe con suavidad"*).
2. **Movimiento secundario del entorno:** Pequeños detalles que aportan vida natural (*"el vapor sube suavemente, las cortinas se mecen apenas con la brisa"*).
3. **Movimiento de cámara:** Una sola dirección limpia (*"acercamiento lento de cámara"* o *"cámara fija estable"*).
4. **Ritmo y atmósfera:** Velocidad y sensación (*"movimiento lento, natural, luz estable sin parpadeos"*).

##### Ejemplo comparativo (*Prompt-to-Scene*)
- **Prompt sobrecargado (propenso a errores):**
  > *"El barista salta detrás de la barra, lanza tres tazas al aire, la cámara gira 360 grados muy rápido, entra un perro corriendo y cambia a noche con fuegos artificiales."*
  - *Qué suele pasar:* Deformación inmediata de extremidades, objetos duplicados y pérdida total de continuidad.
- **Prompt dirigido (limpio y realizable):**
  > *"El barista vierte lentamente leche vaporizada en la taza blanca con movimiento constante de la mano derecha. Vapor ligero asciende desde la taza. Cámara en acercamiento frontal muy lento y estable. Luz cálida constante de mañana, movimiento natural en tiempo real."*


#### Profundización aplicada: Transformación de un prompt estático en una instrucción cinematográfica de movimiento

Al animar un fotograma de un tren llegando a una estación neblinosa, una alumna escribió "tren bonito en estación con neblina estilo cine" y obtuvo un clip prácticamente congelado donde apenas temblaba el cielo. Al reescribir la instrucción enfocada en física y movimiento —"La locomotora avanza suavemente hacia la cámara atravesando la neblina; vapor blanco asciende lentamente desde las ruedas mientras la cámara realiza un leve *dolly-in* estable; las farolas permanecen fijas"—, logró un plano fluido, creíble y atmosférico en el primer intento.

#### Matriz comparativa y criterios de decisión: Instrucciones de movimiento ineficaces frente a prompts cinematográficos efectivos

En video con IA, describir verbos de acción concretos, velocidad y elementos estables da resultados infinitamente mejores:

| Componente del prompt de video | Formulación pobre | Formulación efectiva para movimiento |
| :--- | :--- | :--- |
| Acción del sujeto | "Se mueve normal" | Verbo físico concreto + ritmo ("gira despacio la cabeza hacia la ventana") |
| Dinámica ambiental | Omitida (fondo rígido o derretido) | Detalles sutiles verosímiles (vapor, hojas con brisa leve, reflejos) |
| Velocidad y estabilidad | Acciones frenéticas simultáneas | Un movimiento principal claro a velocidad controlada |

#### Análisis paso a paso en la práctica: Estructura de cuatro partes para redactar instrucciones de movimiento

1. **Sujeto + acción única principal:** especifica qué se mueve exactamente y en qué dirección.
2. **Movimiento de cámara acotado:** nombra una sola trayectoria (estática, paneo lento, *dolly-in* suave) evitando acrobacias imposibles.
3. **Microdinámica ambiental:** suma un detalle sutil (viento en tela, parpadeo, polvo en rayo de luz) que aporte vida natural.
4. **Restricción de estabilidad:** aclara velocidad moderada y continuidad de forma para evitar deformaciones bruscas.

#### Reflexión guiada y autochequeo

Pides en un solo clip de 5 segundos que el personaje corra, salte una barda, se quite la chamarra, abra una mochila y hable a cámara mientras la cámara da un giro de 360 grados. ¿Por qué fallará la generación?

**Análisis guiado:** Acumular cinco acciones secuenciales y un giro completo de cámara en cinco segundos supera la capacidad de coherencia temporal y física de los modelos actuales, causando fusiones de extremidades y caos espacial. Cada clip de 4–5 segundos debe resolver una sola acción clara y un solo movimiento de cámara.

#### 5. Errores frecuentes o confusiones
- **Pedir cambios de escena o cortes dentro de un mismo prompt de video:** Los cortes los haces tú en el editor; cada generación debe ser **un solo plano continuo**.
- **Usar lenguaje abstracto en lugar de acciones visibles:** Decir *"se siente muy motivado y exitoso"* no indica un movimiento físico; en cambio, *"levanta la mirada hacia la ventana y esboza una sonrisa tranquila"* sí es filmable.
- **Descartar una herramienta solo por el primer intento:** En generación de video es normal producir 2 o 3 variaciones breves de un plano clave y elegir la más natural (o recortar los 3 segundos más limpios).

#### 6. Resumen de ideas esenciales
- Prioriza **imagen a video (*image-to-video*)** cuando necesites consistencia de personaje y dirección de arte; usa *text-to-video* para atmósferas o *B-roll* sencillo.
- Describe **una acción principal + movimiento sutil del ambiente + un movimiento de cámara + ritmo natural**.
- La animación sutil de *keyframes* en el editor es una alternativa profesional y 100 % gratuita cuando las capas gratuitas imponen límites.

---

### Lección 4.2: Movimiento de cámara, acción de personajes, iluminación y composición

#### 1. Título
Movimiento de cámara, acción de personajes, iluminación y composición

#### 2. Objetivo
Seleccionar movimientos de cámara, acciones de personajes, esquemas de iluminación y reglas de composición que refuercen la emoción de cada escena y reduzcan artefactos visuales.

#### 3. Explicación conceptual completa
En lenguaje audiovisual, la cámara no se mueve "para que no se aburra la gente": **cada movimiento comunica una intención**. Además, en video generado por IA, elegir el movimiento correcto ayuda al modelo a mantener la geometría del espacio sin distorsionar paredes, rostros ni manos.

#### 4. Desarrollo de los conceptos principales

##### Cinco movimientos de cámara esenciales y su efecto narrativo
| Movimiento | Qué hace la cámara | Efecto emocional / narrativo | Estabilidad habitual en IA |
| :--- | :--- | :--- | :---: |
| **Plano fijo (*Static shot*)** | La cámara no se mueve; solo se mueve el sujeto o el entorno (viento, vapor, manos). | Calma, atención al detalle, solidez documental. | **Muy alta** |
| **Acercamiento (*Dolly in / Push in*)** | La cámara avanza lentamente hacia el sujeto. | Intimidad, énfasis en una idea clave o emoción. | **Alta** |
| **Alejamiento (*Dolly out / Pull back*)** | La cámara retrocede revelando el entorno. | Contexto, cierre reflexivo o revelación del espacio. | **Media–Alta** |
| **Paneo horizontal (*Pan left/right*)** | La cámara gira suavemente hacia un lado sobre su eje. | Recorrer un paisaje, escritorio o escenario amplio. | **Media** (mejor lento) |
| **Seguimiento (*Tracking shot*)** | La cámara se desplaza acompañando a un sujeto que camina. | Energía, avance, recorrido compartido. | **Media** (evitar obstáculos complejos) |

*Analogía práctica:* Piensa en la cámara como la **mirada de una persona atenta**. Si mueves la cabeza suavemente para observar una mesa, entiendes todo con claridad; si giras violentamente en círculos, te mareas y pierdes los detalles.

##### Dirección del movimiento de personajes (principio de sobriedad)
- **Movimientos recomendados:** Respiración natural, parpadeo, giro leve de cabeza, caminar a paso tranquilo, levantar una taza, pasar una página, escribir en una libreta, mirar hacia la luz.
- **Movimientos riesgosos en clips cortos:** Correr a toda velocidad girando hacia cámara, peleas coreografiadas, manipular muchos objetos pequeños a la vez o hablar largos diálogos con sincronización labial sin herramientas especializadas. (*Consejo:* si narras con voz en off, no necesitas que el personaje mueva la boca hablando a cámara en cada plano).

##### Iluminación y composición que elevan la calidad
- **Luz direccional suave:** Especificar de dónde viene la luz (*"luz lateral suave de ventana"*, *"contraluz suave de atardecer"*, *"lámpara cálida de mesa"*) genera volumen tridimensional realista y evita imágenes planas.
- **Profundidad de campo (*Depth of field*):** Un fondo ligeramente desenfocado dirige la mirada al sujeto principal y oculta pequeñas imperfecciones del escenario lejano.
- **Composición limpia:** Mantén un solo punto focal claro y evita colocar objetos importantes pegados al borde donde un movimiento de cámara podría cortarlos.

#### 5. Ejemplo concreto: elegir movimiento según la intención
- **Escena de apertura (establecer calma):** *Plano general, cámara en alejamiento muy lento (*pull back*) mostrando una azotea verde al amanecer; plantas meciéndose ligeramente con la brisa; luz dorada suave lateral.*
- **Escena central (enfatizar concentración):** *Primer plano, cámara fija estable; la persona pasa una página lentamente con luz cálida de lámpara lateral y fondo desenfocado.*
- **Escena de cierre (sensación de logro):** *Plano medio, acercamiento muy suave (*push in*); la persona mira su proyecto terminado sobre la mesa y sonríe con calma.*


#### Profundización aplicada: Uso expresivo del movimiento de cámara y la luz en una escena de descubrimiento

En una cápsula documental recreada sobre el hallazgo de un manuscrito antiguo, el realizador diseñó tres planos consecutivos variando intención óptica y lumínica: primero un plano general con cámara fija y luz cenital fría que establecía silencio en el archivo; luego un *dolly-in* lento hacia las manos abriendo la caja mientras una luz cálida lateral revelaba la textura del papel; y finalmente un leve paneo ascendente hacia la expresión de asombro del investigador. Ningún movimiento fue decorativo: cada uno subrayó el arco emocional del descubrimiento.

#### Matriz comparativa y criterios de decisión: Movimientos de cámara, iluminación y su significado narrativo

Cada decisión de cámara e iluminación comunica emoción al espectador sin necesidad de explicarla con palabras:

| Recurso visual | Ejemplo concreto | Sensación narrativa habitual |
| :--- | :--- | :--- |
| Cámara fija en trípode | Encuadre estable bien compuesto | Serenidad, objetividad, observación limpia o tensión contenida |
| Dolly-in lento (acercamiento) | Cámara avanza suavemente hacia el rostro u objeto | Intimidad, revelación importante o foco psicológico |
| Paneo / Travelling lateral | Cámara acompaña el desplazamiento o recorre el espacio | Descubrimiento espacial, continuidad y fluidez |
| Luz lateral / contraluz suave | Volumen en rostro y silueta recortada del fondo | Profundidad cinematográfica, misterio o dramatismo |

#### Análisis paso a paso en la práctica: Dirección integrada de cámara, acción y luz en cuatro decisiones

1. **Justificar cada movimiento de cámara:** si el plano funciona mejor con cámara estática y movimiento interno del sujeto, no fuerces desplazamientos innecesarios.
2. **Alinear composición con regla de tercios y aire de mirada:** deja espacio libre hacia donde mira o camina el personaje.
3. **Sostener coherencia lumínica entre planos de la misma escena:** no cambies repentinamente de luz fría difusa a luz cálida dura sin motivo narrativo.
4. **Controlar el ritmo de cámara:** en generación IA, los movimientos lentos y constantes generan muchos menos artefactos que los movimientos rápidos.

#### Reflexión guiada y autochequeo

Si tu personaje camina mirando hacia el borde derecho del encuadre, pero lo colocas pegado al borde derecho casi chocando contra el límite de la pantalla, ¿qué sensación visual produce y cómo se corrige?

**Análisis guiado:** Produce sensación de encierro o bloqueo visual por falta de "aire de mirada" (*lead room*). Salvo que busques deliberadamente transmitir opresión, se corrige ubicando al personaje en el tercio izquierdo con espacio abierto hacia la derecha en la dirección de su mirada o desplazamiento.

#### 6. Errores frecuentes o confusiones
- **Combinar dos o tres movimientos de cámara en un mismo clip:** Pedir *"paneo a la derecha + zoom rápido + giro orbital + cámara lenta"* suele producir imágenes distorsionadas. Elige **un solo movimiento** por plano.
- **Mover la cámara demasiado rápido:** El desenfoque excesivo (*motion blur*) suele deformar objetos y rostros.
- **Olvidar el espacio para subtítulos al componer:** Si el sujeto principal ocupa el borde inferior en un video 9:16, los subtítulos taparán la acción.

#### 7. Resumen de ideas esenciales
- Cada movimiento de cámara tiene una **función narrativa**; elige solo uno por plano y prefiera velocidades lentas o moderadas.
- Los **planos fijos con movimiento ambiental** y los **acercamientos lentos** suelen entregar la mayor estabilidad visual en IA.
- Una iluminación direccional coherente y una composición con fondo desenfocado elevan notablemente la percepción de calidad.

---

### Lección 4.3: Revisión de artefactos, control de calidad y organización de clips

#### 1. Título
Revisión de artefactos, control de calidad y organización de clips

#### 2. Objetivo
Auditar clips generados con IA utilizando una lista de verificación de artefactos visuales y organizar los archivos aprobados mediante una estructura profesional de carpetas y nomenclatura.

#### 3. Explicación conceptual completa
Un creador profesional nunca sube a su línea de tiempo un clip solo porque "ya terminó de renderizar". La diferencia entre un video amateur y un video cuidado está en el **control de calidad (*Quality Check*)**: revisar cada clip en pantalla completa (y no solo en miniatura) para detectar anomalías antes de editar.

#### 4. Desarrollo de los conceptos principales

##### Lista de verificación de los 6 artefactos más frecuentes en video con IA
Revisa cada clip generado buscando estos seis puntos:
1. **Anatomía y manos:** Dedos extra, manos que se funden con objetos o extremidades que se doblan en ángulos imposibles.
2. **Estabilidad facial (*Morphing*):** Ojos, boca o rasgos que cambian de identidad a la mitad del clip al girar la cabeza.
3. **Física inconsistente:** Líquidos que fluyen hacia arriba, objetos que desaparecen o aparecen de la nada, personas caminando sin desplazar los pies correctamente.
4. **Parpadeo temporal (*Flickering*):** Luces, sombras o texturas del fondo que titilan o vibran de forma molesta de un fotograma a otro.
5. **Texto o geometría deformada:** Letreros con letras sin sentido, líneas rectas (marcos de puertas, mesas) que se doblan como gelatina.
6. **Bordes finales inestables:** Muy frecuente en IA: los primeros 2.5 segundos del clip son excelentes, pero en el último segundo el movimiento se deforma. *Solución inteligente:* **no descartes todo el clip**; recorta el segundo final defectuoso durante el montaje en el Módulo 5.

##### Regla de decisión: Aprobar, Recortar o Regenerar
- **Aprobar:** El clip cumple el guion, mantiene continuidad y no tiene artefactos notorios.
- **Recortar (Rescatable):** Solo falla el inicio o el final, o el error está en una esquina que no afecta al recortar o usar 2–3 segundos útiles.
- **Regenerar (Descartar):** Hay deformaciones evidentes en el sujeto principal, cambio de personaje o ruptura grave de iluminación.

##### Organización profesional de carpetas y nombres de archivo
Antes de abrir tu editor de video, ordena todos tus recursos en una carpeta de proyecto limpia. Nunca dejes archivos llamados `video_final_239482.mp4` revueltos en "Descargas":

```text
Proyecto_NX-AV-101_MiVideo/
├── 01_Guion_y_Storyboard/
├── 02_Keyframes_Imagenes/
├── 03_Clips_Video_Brutos/
│   ├── E01_P01_v1_descartado.mp4
│   └── E01_P01_v2_OK.mp4
├── 04_Audio_Voz_y_Musica/
└── 05_Exportaciones/
```

*Convención sugerida:* `E01_P02_v2_OK.mp4` significa **Escena 01, Plano 02, versión 2, aprobado**. Cuando tengas 15 archivos, esta disciplina te ahorrará muchísimo tiempo al editar.

#### 5. Ejemplo concreto: bitácora rápida de control de calidad
| Archivo | Plano del guion | Duración útil | Diagnóstico de artefactos | Decisión |
| :--- | :--- | :---: | :--- | :--- |
| `E01_P01_v1.mp4` | Ventana con luz matutina | 4 s | Cortina se mueve natural, luz estable, sin fallos. | **Aprobado** |
| `E01_P02_v1.mp4` | Mano sirviendo café | 4 s | En el segundo 3.2 aparece un dedo extra en el asa. | **Recortar (usar 0.0–2.8 s)** |
| `E01_P03_v1.mp4` | Protagonista leyendo | 4 s | Cambia color de suéter y el libro se derrite. | **Regenerar (simplificar movimiento)** |


#### Profundización aplicada: Sistema de control de calidad y nomenclatura que salvó un proyecto de 45 clips

Un equipo generó 45 clips de prueba para un video institucional de 90 segundos y dejó todos los archivos en la carpeta de Descargas con nombres aleatorios (`gen_98234.mp4`, `video(12).mp4`). Al abrir el editor pasaron dos horas buscando cuáles eran las tomas sin fallos y accidentalmente incluyeron un clip descartado donde una mano tenía siete dedos.

Al implantar un flujo de control de calidad y organización —carpetas por fase (`01_Keyframes`, `02_Clips_Aprobados`, `03_Descartes`, `04_Audio`), nomenclatura exacta `E02_P03_v2_OK.mp4` y revisión fotograma a fotograma en pantalla grande—, eliminaron todos los artefactos antes de editar y redujeron el tiempo de montaje a la mitad.

#### Matriz comparativa y criterios de decisión: Lista de control de calidad (QA) para clasificar clips generados con IA

Clasificar con rigor qué clip sirve, cuál se recorta y cuál se descarta eleva drásticamente el nivel final de tu obra:

| Hallazgo en revisión | Clasificación | Acción recomendada |
| :--- | :--- | :--- |
| Clip limpio con movimiento natural y estable | Aprobado (`_OK`) | Mover a carpeta de montaje definitivo |
| Primeros 3 s impecables y deformación en el segundo 4 | Aprobado parcial (`_REC`) | Conservar y recortar estrictamente antes del segundo 3 en edición |
| Rostro distinto, física absurda o texto corrupto central | Descartado (`_NO`) | Mover a descartes y ajustar prompt o keyframe antes de regenerar |

#### Análisis paso a paso en la práctica: Organización y auditoría de clips en cuatro pasos disciplinados

1. **Inspeccionar a pantalla completa al 100 %:** las miniaturas esconden ojos asimétricos, parpadeos y dedos fundidos.
2. **Anotar el rango limpio utilizable:** muchas veces 2.5 segundos limpios de un clip de 5 segundos son oro puro si se corta a tiempo.
3. **Renombrar apenas descargas:** aplica `E[escena]_P[plano]_v[intento]` para encontrar cualquier toma en dos segundos.
4. **Guardar respaldo de prompts exitosos junto al proyecto** para poder regenerar variaciones coherentes si el cliente pide un ajuste.

#### Reflexión guiada y autochequeo

Tienes un clip de 5 segundos donde los primeros 3.2 segundos lucen cinematográficos e impecables, pero en el segundo 3.5 el fondo comienza a doblarse. ¿Debes descartarlo completo o puedes aprovecharlo profesionalmente?

**Análisis guiado:** Puedes aprovecharlo profesionalmente sin ningún problema: en montaje audiovisual la mayoría de los planos duran entre 2 y 3.5 segundos. Recortar el clip estrictamente en el segundo 3.0 (con margen antes del fallo) rescata una toma excelente y ahorra tiempo y créditos.

#### 6. Errores frecuentes o confusiones
- **Revisar clips únicamente en miniatura pequeña:** Muchos defectos faciales o de manos solo se notan al ver el clip en pantalla completa.
- **Borrar inmediatamente el archivo original antes de terminar el proyecto:** Conviene conservar los brutos en su carpeta (marcando `_OK` en los seleccionados) hasta terminar la exportación final.
- **Dejar archivos dispersos en distintas carpetas o nube:** Si mueves o renombras archivos después de importarlos al editor, el proyecto marcará "medios sin conexión" (*Media Offline*). Organiza **antes** de importar.

#### 7. Resumen de ideas esenciales
- Revisa cada clip en pantalla completa verificando **anatomía, rostro, física, parpadeo, geometría y estabilidad del tramo final**.
- Aplica la regla **Aprobar / Recortar / Regenerar**: a menudo basta recortar un segundo final inestable para rescatar una toma excelente.
- Organizar carpetas y usar nombres claros (`E01_P02_v2_OK.mp4`) antes de editar evita pérdidas de archivos y acelera el montaje.

---

## D. Actividad práctica

- **Nombre:** Producción y Bitácora de Control de Calidad de Secuencias en Movimiento.
- **Propósito:** Dirigir la generación (o animación de fotogramas clave) de 4 a 6 clips cortos de tu guion, auditar artefactos con criterio profesional y organizar tus archivos en carpetas listas para edición.
- **Materiales necesarios (gratuitos):** Tus *keyframes* del Módulo 3 + generador de video con capa gratuita vigente (y/o editor gratuito para animar fotogramas clave si la cuota gratuita se agota) + hoja de cálculo o tabla de texto para la bitácora.
- **Instrucciones paso a paso (20 minutos):**
  1. Crea en tu computadora o almacenamiento en la nube la **estructura de 5 carpetas** (`01_Guion_y_Storyboard`, `02_Keyframes_Imagenes`, `03_Clips_Video_Brutos`, `04_Audio_Voz_y_Musica`, `05_Exportaciones`).
  2. Para **4 a 6 planos** de tu guion, redacta el *prompt* de movimiento siguiendo la estructura de la Lección 4.1 (acción física concreta + movimiento sutil ambiental + un solo movimiento de cámara + ritmo natural).
  3. Genera los clips en modalidad *image-to-video* (o *text-to-video* para planos ambientales) usando una opción gratuita vigente. Si algún plano excede tu límite gratuito, documéntalo y prepáralo para animación suave (*zoom/pan* lento) en el editor durante el Módulo 5.
  4. Renombra cada archivo en `03_Clips_Video_Brutos` con la convención `E0X_P0X_vX_OK` (o `_recortar` / `_descartado`).
  5. Completa una **Bitácora de Control de Calidad** (tabla con Archivo, Movimiento elegido, Duración útil, Artefactos detectados y Decisión: Aprobado / Recortar / Regenerar).
- **Producto esperado:** Carpeta organizada con tus clips (o *keyframes* listos para animar) + prompts de movimiento + Bitácora de Control de Calidad completa.
- **Criterios de revisión (6 puntos):**
  - Prompts de movimiento claros, con un solo movimiento de cámara y una acción realizable por plano (2 pts).
  - Revisión honesta de artefactos y decisiones técnicas adecuadas (Aprobar / Recortar / Regenerar) (2 pts).
  - Estructura de carpetas y nomenclatura coherente lista para importar al editor (2 pts).

---

## E. Evaluación del módulo

Responde las siguientes 10 preguntas seleccionando una sola opción (A, B, C o D).

### Pregunta 1
¿Por qué el modo **imagen a video (*image-to-video*)** suele ofrecer mayor consistencia visual que *text-to-video* cuando trabajas con un personaje y una dirección artística definidos?
- A) Porque el fotograma clave (*keyframe*) ya fija la composición, el personaje, la paleta y la iluminación, permitiendo que el modelo se concentre en animar el movimiento.
- B) Porque *image-to-video* nunca produce ningún artefacto en ninguna circunstancia.
- C) Porque elimina por completo la necesidad de editar los clips después.
- D) Porque transforma automáticamente el formato 16:9 en 9:16 sin recortar nada.

- **Respuesta correcta:** **A**
- **Justificación:** Partir de una imagen aprobada ancla la apariencia y dirección de arte, evitando que el modelo reinvente el estilo y al personaje en cada clip.

### Pregunta 2
¿Qué combinación de movimientos de cámara suele ofrecer mayor estabilidad visual y menos distorsiones en clips cortos generados con IA?
- A) Giro orbital rápido de 360 grados combinado con zoom brusco y cambio de escena.
- B) Cámara temblorosa corriendo por una multitud con cinco giros repentinos.
- C) Plano fijo con movimiento sutil del entorno (vapor, brisa, manos) o un acercamiento lento y estable (*push in*).
- D) Combinar cuatro direcciones opuestas de cámara dentro de un clip de tres segundos.

- **Respuesta correcta:** **C**
- **Justificación:** Un solo movimiento lento o una cámara fija reducen cambios drásticos de perspectiva y ayudan a conservar la geometría del entorno y la anatomía del sujeto.

### Pregunta 3
Al revisar un clip de 4 segundos en pantalla completa, observas que los primeros 3 segundos son limpios y naturales, pero en el último segundo la mano del personaje se deforma brevemente. ¿Qué decisión de control de calidad es la más eficiente?
- A) Publicar el clip completo de 4 segundos sin cortes para no perder duración.
- B) Clasificar el clip como **rescatable mediante recorte** y utilizar únicamente los primeros 2.8–3 segundos limpios durante el montaje.
- C) Borrar todo el proyecto y cambiar de tema.
- D) Aumentar el brillo al máximo para intentar ocultar la mano.

- **Respuesta correcta:** **B**
- **Justificación:** En video con IA es muy habitual que el tramo final pierda estabilidad; recortar ese último segundo en edición rescata un plano valioso sin desperdiciar generaciones.

### Pregunta 4
¿Por qué se recomienda organizar carpetas y renombrar los clips (por ejemplo, `E01_P02_v2_OK.mp4`) **antes** de importarlos al editor de video?
- A) Porque los editores solo reproducen archivos que empiecen con la letra E.
- B) Porque cambiar el nombre del archivo mejora automáticamente su resolución de 720p a 4K.
- C) Porque así el editor escribe el guion automáticamente.
- D) Porque facilita identificar rápidamente cada plano y versión, y evita errores de "medios sin conexión" (*Media Offline*) causados por mover o renombrar archivos una vez iniciado el proyecto.

- **Respuesta correcta:** **D**
- **Justificación:** Los editores enlazan los archivos en su ubicación original; mantener orden y nomenclatura previa agiliza el montaje y evita enlaces rotos.

### Pregunta 5
Si la capa gratuita de una plataforma de generación de video llega a su límite diario mientras produces un proyecto educativo, ¿qué recurso profesional y gratuito permite completar la escena sin perder coherencia visual?
- A) Abandonar la historia a la mitad y dejar la pantalla en negro.
- B) Animar suavemente tu fotograma clave (*keyframe*) de alta resolución dentro del editor de video aplicando un movimiento lento de acercamiento o paneo (*efecto Ken Burns*).
- C) Descargar un clip protegido por derechos de autor de otra película comercial sin permiso.
- D) Insertar texto sin formato de colores fluorescentes durante diez segundos.

- **Respuesta correcta:** **B**
- **Justificación:** Animar imágenes base limpias con movimientos suaves en el editor es una técnica audiovisual legítima, elegante y completamente gratuita que conserva la dirección artística.

### Pregunta 6
¿Qué estructura suele producir instrucciones (prompts) más efectivas para generar secuencias de video en movimiento?
- A) Una lista suelta de cincuenta adjetivos sin verbo ni acción.
- B) Copiar un párrafo filosófico abstracto sin elementos visuales.
- C) Sujeto principal + acción concreta y acotada + entorno e iluminación + tipo de plano y movimiento de cámara + estilo visual.
- D) Escribir solamente «haz un video genial y viral».

- **Respuesta correcta:** **C**
- **Justificación:** Indicar quién hace qué, dónde, bajo qué luz y cómo se mueve la cámara traduce la dirección cinematográfica al lenguaje del modelo.

### Pregunta 7
Al especificar movimiento de cámara en un prompt de video con IA (por ejemplo, dolly in suave o paneo lento), ¿qué regla mejora la estabilidad del clip?
- A) Pedir simultáneamente zoom extremo, giro 360 grados y cámara temblorosa rápida.
- B) Omitir cualquier indicación de acción del sujeto.
- C) Solicitar diez cambios de locación dentro de un clip de cuatro segundos.
- D) Solicitar un solo movimiento de cámara claro y moderado por clip en lugar de combinar múltiples giros rápidos simultáneos.

- **Respuesta correcta:** **D**
- **Justificación:** Los movimientos simples y controlados reducen deformaciones geométricas y ofrecen tomas mucho más aprovechables en edición.

### Pregunta 8
¿Qué son los «artefactos visuales» durante el control de calidad de clips generados con IA?
- A) Anomalías como dedos extra, objetos que se derriten, parpadeos (flickering), física imposible o deformación facial que deben descartarse, recortarse o regenerarse.
- B) Los subtítulos añadidos en el editor final.
- C) Las carpetas ordenadas del proyecto.
- D) Los micrófonos y trípodes usados en un set físico.

- **Respuesta correcta:** **A**
- **Justificación:** Inspeccionar cada clip en pantalla completa y descartar o recortar segmentos con artefactos separa un resultado amateur de uno profesional.

### Pregunta 9
¿Cómo conviene nombrar y organizar los clips generados cuando haces varias iteraciones por escena?
- A) Borrar las versiones anteriores antes de comprobar cuál funciona mejor en montaje.
- B) Usar nomenclatura clara por número de escena, plano y versión (p. ej., E02_P01_v2.mp4) dentro de carpetas estructuradas para localizar de inmediato la mejor toma.
- C) Guardar todos los clips con exactamente el mismo nombre sobrescribiéndolos.
- D) Dejar todos los archivos en Descargas con nombres aleatorios asignados por la web.

- **Respuesta correcta:** **B**
- **Justificación:** Una nomenclatura sistemática agiliza la selección de tomas y evita confusiones al ensamblar la línea de tiempo.

### Pregunta 10
Si un clip de cinco segundos se ve impecable durante los primeros tres segundos pero presenta una deformación al cuarto segundo, ¿qué solución práctica aplica un editor con criterio?
- A) Tapar toda la pantalla con un sticker gigante.
- B) Publicar los cinco segundos completos esperando que nadie lo note.
- C) Descartar todo el proyecto completo.
- D) Aprovechar únicamente los primeros tres segundos limpios cortando antes de que aparezca el artefacto, en lugar de publicar la falla.

- **Respuesta correcta:** **D**
- **Justificación:** Recortar en los instantes de mayor estabilidad es una técnica esencial del montaje de video generado con IA.

---

## F. Cierre

- **Síntesis del módulo:** En este módulo aprendiste a dirigir movimiento con propósito: sabes redactar prompts sobrios centrados en una sola acción, elegir movimientos de cámara estables, revisar cada toma frente a los 6 artefactos más frecuentes y mantener una biblioteca ordenada de clips aprobados.
- **Conceptos clave:** *Image-to-video*, *text-to-video*, efecto *Ken Burns*, movimientos de cámara (plano fijo, *push in*, *pull back*, paneo, *tracking*), luz direccional, profundidad de campo, artefactos temporales (*flickering*, *morphing*) y organización de medios.
- **Qué debes dominar antes de avanzar:** Tener tus clips aprobados (y/o *keyframes* seleccionados) nombrados y organizados en la carpeta `03_Clips_Video_Brutos` listos para importar al editor.
- **Actividad breve de reflexión:** Revisa tu Bitácora de Control de Calidad. ¿Cuál fue el artefacto más frecuente en tus pruebas (manos, parpadeo, movimiento rápido o cambio de luz) y qué ajuste en tu instrucción te ayudó a reducirlo? Anótalo como tu regla personal para futuros proyectos.
- **Referencias utilizadas:**
  - Adobe Learn. (s. f.). *Camera movement, framing, and media organization for video editing*. https://helpx.adobe.com/creative-cloud/tutorials-explore.html
  - Google DeepMind. (s. f.). *Veo — Prompting concepts for camera motion and visual coherence*. https://deepmind.google/technologies/veo/
  - Blackmagic Design. (s. f.). *DaVinci Resolve Training — Media management and bins*. https://www.blackmagicdesign.com/products/davinciresolve/training
