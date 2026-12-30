# MÓDULO 6 — Diseño Sonoro Táctil, Montaje Final y Estreno Profesional

## A. Identificación del módulo

- **Nombre del curso:** Cine Stop Motion e Inteligencia Artificial: De la Artesanía Táctil al Flujo Híbrido
- **Código del curso:** `AU-AC-101`
- **Número de módulo:** Módulo 6 de 6
- **Título del módulo:** Diseño Sonoro Táctil, Montaje Final y Estreno Profesional
- **Duración estimada:** 2 horas académicas (lectura profunda, laboratorio de *foley* y mezcla, auditoría técnica de 10 puntos y evaluación)
- **Objetivo general:** Completar la dimensión sensorial y profesional de un microcorto stop motion híbrido combinando *foley* físico casero con efectos sonoros asistidos por IA, mezclando diálogos, ambientes y música acústica a estándares de sonoridad (`-16` / `-14 LUFS`), verificando el máster mediante una Auditoría Técnica de 10 Puntos y diseñando una estrategia ética de estreno para festivales internacionales y redes sociales.
- **Resultados de aprendizaje esperados:**
  1. Grabar y sincronizar al cuadro exacto capas de *foley* físico artesanal complementadas con camas ambientales y efectos sonoros generados con IA.
  2. Equilibrar diálogos, *foley*, ambiente continuo y música acústica respetando silencios dramáticos y estándares finales de sonoridad (`-16 LUFS` web móvil / `-14 LUFS` streaming, `-1.0 dBTP`).
  3. Ejecutar una Auditoría Técnica de 10 Puntos y exportar dobles salidas maestras (`16:9` de cine/festival con alto *bitrate* y `9:16` optimizada con zonas seguras).
  4. Diseñar un plan de exhibición transparente para festivales internacionales de animación (Annecy, StopTrik, Pixelatl) potenciado con piezas *Making-Of* de alto alcance.

---

## B. Introducción

### Importancia del módulo

En el cine de acción real, una buena mezcla de sonido eleva la película; en el cine stop motion, **el sonido literalmente construye la mitad de la ilusión de realidad**. Cuando una marioneta de 18 centímetros hecha de fieltro y alambre da un paso en pantalla y nuestros oídos registran el crujido íntimo de la grava, el roce cálido de una bufanda de lana y el silbido distante del viento entre pinos húmedos, el cerebro humano completa el engaño sensorial: deja de analizar un muñeco inanimado y acepta que está presenciando un universo vivo con masa, temperatura y clima.

Además, completar una obra no significa simplemente presionar "Exportar". Entre un borrador casero y un microcorto listo para competir en **Annecy**, **StopTrik** o **Pixelatl** —o para viralizarse en redes sociales— median decisiones precisas de ritmo de montaje, tasa de bits (*bitrate*) que proteja las fibras y el grano fílmico, transparencia ética sobre qué tareas recibieron apoyo de IA y el arte de contar la historia detrás de cámaras mediante un *Making-Of* inolvidable.

### Relación con el resto del curso

Este módulo cierra el recorrido completo de `AU-AC-101`, reuniendo tu idea y Biblia Material (Módulos 1 y 2), tu fotografía macro e iluminación física (Módulo 3), tu actuación a 12 fps (Módulo 4) y tus planos limpiados y etalonados (Módulo 5) en una obra cinematográfica terminada, auditada y lista para estrenarse ante el mundo.

```
[ FOLEY CASERO + SFX DE IA ] ──▶ [ MEZCLA Y SILENCIOS (-16/-14 LUFS) ] ──▶ [ AUDITORÍA DE 10 PUNTOS ]
                                                                                       │
          [ FESTIVALES (ANNECY/PIXELATL) + MAKING-OF ] ◀────────── [ MÁSTER 16:9 Y 9:16 ]
```

---

## C. Temas desarrollados

### Lección 6.1: *Foley* físico y diseño sonoro asistido por IA (El 50 % invisible de la magia táctil)

#### 1. Concepto y fundamento técnico

El ***foley*** —nombrado en honor al pionero Jack Foley— es el arte de recrear en estudio sonidos cotidianos sincronizados en tiempo real con los movimientos de la imagen. En stop motion, donde no existe audio de rodaje porque cada fotografía se captura en silencio durante horas, **cada sonido debe diseñarse desde cero**. Esta aparente limitación es en realidad un superpoder creativo: te otorga control absoluto sobre el paisaje acústico de tu mundo.

El flujo híbrido contemporáneo organiza el sonido táctil en **3 capas complementarias**:

1. ***Foley* físico grabado en casa (con tu teléfono en modo grabadora WAV o micrófono de condensador):**
   - **Pasos sobre bosque, nieve o tierra:** Presiona rítmicamente los nudillos o dedos sobre sal gruesa, arroz seco, maicena (para nieve crujiente) o gravilla fina dentro de una bandeja mientras observas tu plano en pantalla.
   - **Roce de ropa y fieltro:** Frota suavemente una chamarra de mezclilla, una bufanda de lana o un guante de cuero a `15–20 cm` del micrófono acompañando el giro de brazos y torso.
   - **Madera, linternas y objetos miniatura:** Golpea suavemente una caja de madera hueca, roza un llavero pequeño o mueve una bisagra vieja para puertas, faroles y muebles.
   - **Respiraciones y pequeños gestos vocales:** Graba tus propias inhalaciones suaves y suspiros cercanos al micrófono para dar humanidad a los momentos de *micro-acting*.
2. **Ambientes y efectos imposibles con IA de SFX (ElevenLabs SFX / AudioCraft / Stable Audio):**
   - Cuando tu historia exige el aleteo pesado de un águila gigante sobre un valle estilo ***Wildwood***, un trueno lejano sobre pinos mojados o el eco profundo de una caverna antigua, las herramientas neuronales de efectos sonoros generan capas limpias y libres de derechos a partir de descripciones acústicas precisas.
3. **Sincronización milimétrica al cuadro de impacto:**
   - Coloca el transitorio inicial (el pico agudo de la onda) de cada paso o golpe exactamente en el cuadro visual donde el pie toca el suelo o la mano suelta el objeto. Un secreto clásico de diseño sonoro: desplazar un golpe pesado apenas **1 cuadro después del impacto visual** aumenta la sensación subjetiva de peso físico.

#### 2. Prompt de IA reutilizable — Generador de Capas Sonoras Táctiles (SFX)

```text
Create a subtle, grounded cinematic sound effect for a stop-motion miniature forest film inspired by Wildwood:
Sound: [ej. Distant gentle night wind moving through dense wet pine trees with faint creaking old wood branches and an occasional distant owl hoot].
Character: intimate, warm organic acoustic texture, zero harsh digital synth artifacts, clean natural stereo space, seamless loopable ambient bed (15 seconds).
```

#### 3. Matriz de diseño sonoro híbrido (Casero vs. IA)

| Necesidad sonora en escena | Fuente óptima | Truco de grabación o dirección |
| :--- | :--- | :--- |
| **Pasos, tela, manos, respiración** | *Foley* físico casero | Graba en un clóset rodeado de ropa para eliminar eco metálico de habitación |
| **Viento profundo, tormenta, eco lejano** | IA generativa de SFX o grabaciones de campo | Pide texturas orgánicas cálidas en estéreo limpio y sin melodía incrustada |
| **Impactos dramáticos y objetos pesados** | Capas combinadas (casero + grave sutil) | Combina un crujido agudo real con un golpe grave atenuado para sensación de masa |
| **Sonido de "aire de habitación" (*Room Tone*)** | Grabación real de 30 s en silencio | Rellena huecos entre diálogos para evitar cortes a silencio digital muerto |

#### 4. Análisis paso a paso para grabar *foley* con calidad de estudio usando tu celular

1. **Prepara una cabina acústica improvisada:** Abre un armario lleno de abrigos o coloca mantas gruesas sobre tu mesa para absorber reverberación de paredes vacías.
2. **Graba en formato sin compresión (`.wav` a `48 kHz / 24-bit`):** Evita notas de voz hipercomprimidas que cortan las frecuencias suaves de tela y respiración.
3. **Coloca tu secuencia en bucle en pantalla silenciosa:** Mira el video mientras ejecutas 3 tomas seguidas de los pasos o gestos; casi siempre la segunda o tercera toma captura el ritmo más orgánico.
4. **Limpia ruidos graves en edición:** Aplica un filtro paso-alto (*High-Pass Filter*) alrededor de `80–100 Hz` para eliminar vibraciones de mesa o golpes de aire innecesarios.

#### 5. Reflexión guiada y autochequeo

- **Pregunta de análisis:** ¿Por qué grabar personalmente el roce de una bufanda real suele integrarse mejor a un plano stop motion que descargar un efecto genérico de "ropa" de un banco sobreutilizado?
- **Autochequeo rápido:** Porque puedes seguir exactamente la velocidad, las pausas y la intensidad emocional de tu propia animación en tiempo real, logrando una sincronía orgánica imposible de forzar cortando librerías prefabricadas.

#### 6. Errores frecuentes y cómo evitarlos

- **Grabar demasiado lejos del micrófono:** Capta más el eco del cuarto que la textura íntima del objeto; acércate a `15–25 cm` bajando levemente la ganancia de entrada.
- **Llenar cada segundo de efectos sonoros estridentes:** Si todo suena fuerte a la vez, nada destaca. Elige 2 o 3 sonidos físicos protagonistas por plano para que la escucha sea cinematográfica.

#### 7. Resumen de la lección

El diseño sonoro híbrido combina la inmediatez orgánica del *foley* grabado en casa con atmósferas imposibles generadas por IA, sincronizando cada transitorio al cuadro exacto para dotar de peso, escala y temperatura al mundo en miniatura.

---

### Lección 6.2: Dirección de voces, música atmosférica y mezcla profesional (`-16 LUFS` / `-14 LUFS`)

#### 1. Concepto y fundamento técnico

En obras maestras como ***Memoir of a Snail***, ***Guillermo del Toro's Pinocchio*** y ***Wildwood***, la música jamás compite a gritos contra las texturas íntimas del *foley*: **dialoga con ellas y deja espacio al silencio**. Mezclar profesionalmente significa asignar a cada familia sonora su propia franja de volumen, frecuencia y espacio estéreo para que el espectador escuche con claridad sin fatiga auditiva.

#### 2. Jerarquía saludable de mezcla en tu editor (DaVinci Resolve Fairlight / Audition / Audacity)

Una mezcla limpia asigna niveles diferenciados a cada familia sonora para que la voz, el *foley* táctil y la música acústica respiren sin enmascararse entre sí:

| Pista sonora | Nivel orientativo en mezcla | Regla de oro de ecualización y espacio |
| :--- | :--- | :--- |
| **Diálogos / Voz en off** | `-12 dB` a `-6 dB` (picos limpios, sin distorsión) | Filtro paso-alto (`80–100 Hz`), compresión suave (`3:1`) y paneo estrictamente al centro (`0 %`). |
| ***Foley* y efectos puntuales** | `-18 dB` a `-10 dB` según cercanía en cámara | Paneo sutil izquierda/derecha siguiendo la ubicación real del personaje dentro del encuadre. |
| **Ambiente continuo del set** | `-30 dB` a `-24 dB` | Nunca cortes el ambiente a silencio digital entre planos: un lecho sonoro continuo "suelda" los cortes de cámara. |
| **Música atmosférica** | `-24 dB` a `-18 dB` bajo voz (sube en pasajes sin diálogo) | Prefiere timbres orgánicos con madera y cuerda (violonchelo, piano con fieltro, acordeón, guitarra acústica) que resuenen con el tacto del stop motion. |

#### 3. Profundización aplicada: sonoridad final (*Loudness*) y el poder del silencio dramático

Las plataformas digitales modernas miden el volumen percibido promedio en **LUFS** (*Loudness Units Full Scale*) en lugar de depender solo del pico máximo:

- **Redes sociales verticales (TikTok, Instagram Reels, Shorts) y reproducción móvil:** Normaliza tu mezcla maestra alrededor de **`-16 LUFS`** integrados con pico verdadero máximo (*True Peak*) en **`-1.0 dBTP`**.
- **YouTube, Vimeo y plataformas de streaming:** Apunta a **`-14 LUFS`** integrados con *True Peak* en **`-1.0 dBTP`**.
- **El truco del silencio dramático:** Justo 1 segundo antes de un giro narrativo, una revelación o el clímax emocional de tu microcorto, atenúa gradualmente la música hasta desaparecer y deja solo el crujido de un paso o una respiración. El contraste acústico multiplica el impacto emocional mucho más que subir el volumen.

#### 4. Análisis paso a paso para mezclar tu microcorto en 20 minutos

1. **Ajusta primero el diálogo o narración (si existe):** Asegura volumen constante de principio a fin y claridad en frecuencias medias (`2–4 kHz`).
2. **Construye la cama ambiental continua:** Coloca tu atmósfera de bosque o interior a `-28 dB` con fundidos cruzados (*crossfades*) suaves entre escenas.
3. **Sube el *foley* hasta sentirlo tangible sin exagerar:** Cierra los ojos y escucha solo el audio: ¿puedes imaginar visualmente qué está haciendo la marioneta?
4. **Inserta la música haciendo *ducking* suave:** Baja la música `4 a 6 dB` mediante automatización en las frases habladas o gestos de *micro-acting* clave.
5. **Mide con el medidor de *Loudness* (LUFS) y limitador final:** Coloca un limitador en el bus máster fijado en `-1.0 dBTP` y ajusta la ganancia global hasta leer `-16` o `-14 LUFS` integrados.

#### 5. Reflexión guiada y autochequeo

- **Pregunta de análisis:** ¿Por qué un cortometraje suena "amateur" cuando entre el plano 2 y el plano 3 el ambiente de viento se corta durante medio segundo a silencio digital total?
- **Autochequeo rápido:** Porque en la realidad física un espacio nunca queda en vacío absoluto al cambiar el ángulo de cámara; el corte brusco a silencio digital expone la costura de edición y rompe la inmersión.

#### 6. Errores frecuentes y cómo evitarlos

- **Usar música electrónica épica sobrecomprimida sobre un corto íntimo de fieltro:** Choca emocionalmente con la delicadeza artesanal y ahoga por completo el *foley*.
- **Dejar que los picos superen `0 dB` (*clipping* digital):** Produce chasquidos ásperos irreversibles especialmente molestos en teléfonos móviles; el limitador a `-1.0 dBTP` elimina este riesgo por completo.

#### 7. Resumen de la lección

Una mezcla cinematográfica equilibra voz, *foley* paneado, cama ambiental continua y música acústica cálida bajo los estándares `-16` / `-14 LUFS`, empleando los silencios dramáticos como herramienta narrativa de máximo impacto.

---

### Lección 6.3: Montaje final, formatos 16:9 / 9:16 y Auditoría Técnica de 10 Puntos

#### 1. Concepto y fundamento técnico

El ritmo del montaje en stop motion es ligeramente más generoso y contemplativo que el de un anuncio hiperactivo de redes sociales: cada plano contiene riqueza táctil (fibras, iluminación en miniatura, *micro-acting*) que el ojo necesita unas décimas de segundo adicionales para saborear. Cortar cada 0.5 segundos desperdicia horas de trabajo manual; sostener los planos el tiempo justo permite que la magia respire.

#### 2. Estrategia de doble salida maestra desde un mismo proyecto

- **Máster de Cine y Festivales (`16:9`, `1920×1080` o `3840×2160`, `24 fps`):**
  - **Archivo de archivo/festival:** `Apple ProRes 422` (`.mov`) o `DNxHR HQ` para máxima preservación del grano y las texturas.
  - **Archivo de distribución web (YouTube / Vimeo / Portafolio):** `MP4 (H.264)` a **`20–35 Mbps`** (1080p) o **`45–65 Mbps`** (4K), audio `AAC 320 kbps / 48 kHz`. Jamás comprimas a tasas bajas (`4–6 Mbps`), porque la compresión agresiva aplasta el grano fílmico y vuelve borrosas las fibras de lana y madera.
- **Versión Vertical para Redes Sociales (`9:16`, `1080×1920`, `24 fps`):**
  - Reencuadra inteligentemente plano por plano (sin recortar caras ni acciones clave) manteniendo siempre al personaje y los subtítulos dentro de la **zona segura central** lejos de botones de *like*, descripciones y barra superior.

#### 3. La Auditoría Técnica de 10 Puntos (Control de calidad obligatorio antes de estrenar)

| # | Criterio auditado | Qué comprobar exactamente antes de publicar |
| :--- | :--- | :--- |
| **1** | **Cadencia íntegra** | Ningún plano presenta *Optical Flow* ni interpolación gelatinosa; las poses *on twos* laten uniformes en 24 fps. |
| **2** | **Cero *rigs* olvidados** | Revisión cuadro a cuadro de cada plano aéreo verificando ausencia total de residuos metálicos o sombras fantasma. |
| **3** | **Estabilidad de exposición** | Ningún plano exhibe parpadeo (*flicker*) severo que distraiga de la narración. |
| **4** | **Coherencia de luz y grano** | Extensiones de fondo y planos híbridos I2V comparten nivel de negros, temperatura, *Lens Blur* y grano fílmico. |
| **5** | **Continuidad de cortes** | Entradas, salidas y miradas respetan la regla de los 180° y la posición coherente de utilería clave. |
| **6** | **Sincronía labial y *foley*** | Cada paso, objeto y sílaba coincide con su cuadro de impacto sin desfase perceptible. |
| **7** | **Sonoridad controlada** | Mezcla maestra verificada en `-16` a `-14 LUFS` con *True Peak* en `-1.0 dBTP` y cero *clipping*. |
| **8** | **Zonas seguras respetadas** | Títulos, créditos y subtítulos permanecen limpios y legibles tanto en 16:9 como en interfaces móviles 9:16. |
| **9** | **Créditos y transparencia ética** | Créditos completos de autoría, licencias musicales y declaración clara de herramientas técnicas de apoyo. |
| **10** | **Prueba en 2 pantallas reales** | Reproducción completa del archivo MP4 final en computadora y en teléfono móvil con audífonos. |

#### 4. Análisis paso a paso de la verificación multipantalla

1. **Pasa el archivo final a tu teléfono móvil (sin compresión de mensajería):** Usa AirDrop, Google Drive o cable USB.
2. **Obsérvalo en brillo medio y con audífonos:** Las pantallas OLED de celulares suelen aplastar las sombras ligeramente más que un monitor de edición, revelando si tus escenas nocturnas quedaron demasiado oscuras.
3. **Escúchalo también por el altavoz pequeño del teléfono:** Confirma que el diálogo y el *foley* principal siguen siendo inteligibles incluso sin frecuencias subgraves.

#### 5. Reflexión guiada y autochequeo

- **Pregunta de análisis:** ¿Por qué un cortometraje de stop motion requiere una tasa de bits (*bitrate*) más generosa que un video minimalista de gráficos planos vectoriales?
- **Autochequeo rápido:** Porque los códecs de video comprimen con facilidad superficies lisas de un solo color, pero el grano fotográfico, las fibras de tela, el musgo y la textura de madera presentan altísima complejidad de píxeles que se convierten en bloques borrosos si el *bitrate* es bajo.

#### 6. Errores frecuentes y cómo evitarlos

- **Exportar con errores de títulos o faltas de ortografía en los créditos finales:** Revisa los créditos letra por letra en pantalla completa antes de subir la versión definitiva.
- **Publicar el primer render sin verlo completo de principio a fin:** Un solo cuadro negro accidental de 1 frame entre dos clips destruye la pulcritud profesional del montaje.

#### 7. Resumen de la lección

Exportar con disciplina profesional —protegiendo el grano con *bitrate* alto, adaptando limpiamente a 16:9 y 9:16 y superando los 10 puntos de la Auditoría Técnica en dos pantallas reales— garantiza que todo el trabajo artesanal luzca intacto frente a la audiencia.

---

### Lección 6.4: Estreno en festivales internacionales, redes sociales y el poder del *Making-Of*

#### 1. Concepto y fundamento técnico

El ecosistema internacional de animación stop motion es una de las comunidades cinematográficas más generosas, apasionadas y abiertas al talento emergente. Incluso un microcorto de 30 a 90 segundos con dirección de arte memorable, iluminación atmosférica y un instante genuino de emoción puede abrirte puertas en festivales, residencias creativas y estudios profesionales.

#### 2. Mapa de circuitos de exhibición y plataformas clave

- **Festivales de referencia mundial y latinoamericana:**
  - **Annecy International Animation Film Festival (Francia):** El encuentro más prestigioso de animación en el mundo; incluye competencias oficiales de cortometrajes, piezas comisionadas y formatos breves.
  - **StopTrik International Film Festival (Eslovenia / Polonia):** Festival internacional consagrado exclusivamente al arte del stop motion.
  - **Pixelatl (México) y Chilemonos (Chile):** Los dos grandes puentes latinoamericanos para exhibir cortometrajes, presentar proyectos (*pitching*) y conectar con productores internacionales.
  - **Animayo, Anima Mundi, Vimeo Staff Picks y Short of the Week:** Vitrinas curatoriales de enorme prestigio y alcance global para directores emergentes.
- **Transparencia ética ante convocatorias 2025–2026 sobre el uso de IA:**
  - Cada vez más festivales solicitan especificar en el formulario de inscripción si se utilizaron herramientas de IA y en qué etapa.
  - Cuando tu película es **animación stop motion física real** fotografiada por tus manos y utilizas IA estrictamente como **asistencia técnica** (previsualización, borrado de *rigs* sobre *Clean Plate*, capas ambientales o *foley* complementario), decláralo con claridad y acompáñalo de 3 a 5 fotografías del set real. Esa honestidad protege tu elegibilidad y refuerza el prestigio artesanal de tu obra.

#### 3. Profundización aplicada: el *Making-Of* de 20 segundos como motor de crecimiento

En la era de los videos generados instantáneamente por texto, el público de TikTok, Instagram Reels y YouTube Shorts siente una fascinación visceral por **comprobar que algo fue hecho a mano con paciencia real**. Un video *Behind-the-Scenes* de 15 a 25 segundos estructurado en 3 golpes visuales suele multiplicar entre **3× y 10×** el alcance del cortometraje aislado:

1. **Segundos 0–3 (Gancho visual táctil):** Tus manos ajustando 1 mm la cabeza de la marioneta sobre la mesa iluminada con el *rig* visible.
2. **Segundos 4–12 (*Breakdown* Antes/Después):** Barrido horizontal mostrando el borrado del *rig* y la magia de la iluminación + *foley* grabado en tu escritorio.
3. **Segundos 13–22 (El resultado cinematográfico):** El plano final terminado con sonido envolvente y llamada a ver el microcorto completo en tu perfil o YouTube.

#### 4. Análisis paso a paso de tu kit de prensa (*Press Kit*) para festivales

1. **Sinopsis en dos versiones:** Una corta de 1 frase (*logline*) y una media de 60 palabras.
2. **3 fotogramas fijos (*Stills*) en alta resolución (`1920×1080` PNG/JPG):** Elige tus planos con mejor iluminación y expresión de la marioneta.
3. **3 fotos reales detrás de cámaras (*BTS*):** Muestra la escala miniatura de tu set, las luces y la marioneta junto a tu mano para demostrar autoría física.
4. **Ficha técnica y declaración transparente del flujo híbrido:** Duración, técnica (*Stop motion artesanal con posproducción híbrida*), software usado y breve biografía del director.

#### 5. Reflexión guiada y autochequeo

- **Pregunta de análisis:** ¿Por qué ocultar el uso de IA en una tarea legítima de limpieza de *rigs* resulta contraproducente frente a un jurado de festival?
- **Autochequeo rápido:** Porque la limpieza asistida de soportes es una práctica técnica aceptada y transparente cuando la animación es física; ocultarla genera desconfianza innecesaria, mientras que mostrar tus fotos del set junto a tu flujo honesto demuestra profesionalismo de estudio moderno.

#### 6. Errores frecuentes y cómo evitarlos

- **Subir tu corto completo públicamente a YouTube sin revisar reglas de estreno:** Algunos festivales mayores exigen estado de estreno (*premiere*) o enlace privado con contraseña en Vimeo antes de la selección oficial; verifica siempre las bases en plataformas como FilmFreeway antes de hacer público el máster.
- **No publicar nada sobre tu proceso durante la creación:** Documentar con tu teléfono 5 segundos de avance cada día construye una audiencia entusiasmada antes incluso del día del estreno.

#### 7. Resumen de la lección

El estreno exitoso de un microcorto stop motion híbrido une estrategia de festivales (Annecy, StopTrik, Pixelatl), un *Press Kit* impecable con transparencia ética sobre las herramientas de apoyo y piezas *Making-Of* que revelan la magia humana detrás de cada fotograma.

---

## D. Actividad práctica guiada

### Taller del Módulo 6: Ensamble Maestro, Auditoría de 10 Puntos y Estreno con *Making-Of*

#### Guía técnica de referencia rápida — Solución a los 3 errores más comunes
1. **Dejar el audio "seco" sin cama ambiental entre cortes:** Hace que cada cambio de plano suene brusco y artificial. *Solución:* Coloca un lecho continuo de ambiente suave (`-28 dB`) que una toda la escena.
2. **Publicar el corto sin mostrar el proceso artesanal detrás:** Parte de la audiencia puede confundirlo con un filtro sintético rápido. *Solución:* Acompaña tu estreno con un *Making-Of* de 15–20 s mostrando tu mesa, tus manos y tu *Breakdown*.
3. **Exportar con *bitrate* demasiado bajo:** Aplasta el grano fílmico y borra las texturas de fieltro y madera. *Solución:* Exporta en `H.264` a `20–35 Mbps` (1080p) y conserva una copia maestra en `ProRes 422`.

#### Pasos verificables de la práctica (Graduación del Programa)
1. **Graba e integra tus 3 capas sonoras:** Reúne los planos limpiados y etalonados del Módulo 5, graba al menos 3 efectos de *foley* casero en `.wav`, añade tu cama ambiental (o capa SFX con IA) y música acústica suave respetando al menos un silencio dramático.
2. **Mezcla y normaliza a estándar profesional:** Equilibra niveles según la jerarquía de mezcla y normaliza a `-16 LUFS` (web/móvil) o `-14 LUFS` (YouTube/Vimeo) con limitador en `-1.0 dBTP`.
3. **Ejecuta la Auditoría Técnica de 10 Puntos:** Revisa tu archivo exportado tanto en computadora como en teléfono móvil con audífonos.
4. **Produce tu paquete de estreno:** Exporta tu máster cinematográfico (`16:9`, `24 fps`, alto *bitrate*), tu adaptación vertical (`9:16`) respetando zonas seguras y un clip *Making-Of* de 15–20 segundos con tu *Before/After* y declaración ética transparente.

#### Checklist de avance del Módulo 6 (Graduación de `AU-AC-101`)
- [ ] Grabé *foley* físico real y lo sincronicé al cuadro junto a una cama ambiental continua y música acústica equilibrada.
- [ ] Mezclé mi banda sonora entre `-16` y `-14 LUFS` (`-1.0 dBTP`) aprovechando pausas y silencios dramáticos.
- [ ] Aprobé los 10 puntos de la Auditoría Técnica verificando el MP4 final en computadora y celular con audífonos.
- [ ] Exporté mi máster `16:9`, mi adaptación vertical `9:16`, mi *Making-Of* de 15–20 s y mi ficha transparente de prensa.


---

## E. Evaluación del Módulo 6 (10 reactivos de opción múltiple)

### Pregunta 1
¿Por qué el diseño sonoro (*foley* y ambientes) se considera la mitad invisible de la ilusión en el cine stop motion?
- A) Porque sustituye la necesidad de fotografiar la marioneta en foco.
- B) Porque los sonidos táctiles reales (tela, pasos, madera, respiración) convencen al cerebro de la existencia física y el peso del mundo en miniatura.
- C) Porque permite comprimir el archivo de video a menos de 1 megabyte.
- D) Porque elimina automáticamente el *flicker* de las lámparas LED.
- **Respuesta correcta:** **B**
- **Explicación:** Escuchar las texturas físicas sincronizadas al cuadro refuerza la credibilidad sensorial del objeto inanimado mucho más que la imagen sola.

### Pregunta 2
¿Cuál es una técnica casera clásica y muy efectiva para grabar *foley* realista de pasos sobre tierra o gravilla en un bosque?
- A) Grabar un ventilador eléctrico al máximo volumen.
- B) Presionar rítmicamente un puño o dedos sobre sal gruesa, arroz seco o grava fina dentro de una bandeja mirando la animación.
- C) Golpear directamente la cápsula del micrófono con un martillo metálico.
- D) Insertar un tono agudo constante de 1000 Hz durante toda la toma.
- **Respuesta correcta:** **B**
- **Explicación:** El *foley* artesanal con materiales cotidianos recrea texturas orgánicas imposibles de igualar con librerías genéricas sobreutilizadas.

### Pregunta 3
¿Qué función cumple una cama continua de **sonido ambiente** a volumen bajo (`-30` a `-24 dB`) debajo de los diálogos y el *foley*?
- A) Tapar los errores de pronunciación de los actores.
- B) Unificar auditivamente los cortes entre planos evitando saltos bruscos hacia el silencio digital muerto.
- C) Reemplazar la banda sonora musical en todos los géneros cinematográficos.
- D) Aumentar el volumen general por encima de `0 dB` para que distorsione.
- **Respuesta correcta:** **B**
- **Explicación:** El lecho ambiental continuo mantiene la coherencia espacial de la escena y suaviza cada corte de cámara.

### Pregunta 4
¿Qué estándar de sonoridad (*loudness*) es el recomendado al masterizar tu microcorto para redes sociales y web móvil?
- A) `+6 LUFS` con picos recortados al máximo.
- B) Alrededor de `-16 LUFS` (o `-14 LUFS` para YouTube/streaming) con *True Peak* en `-1.0 dBTP`.
- C) `-60 LUFS` para que apenas pueda oírse con audífonos al 100 %.
- D) No existe ningún estándar de sonoridad en producción audiovisual.
- **Respuesta correcta:** **B**
- **Explicación:** Masterizar entre `-16` y `-14 LUFS` garantiza volumen competitivo, claridad y ausencia de distorsión en plataformas digitales modernas.

### Pregunta 5
¿Qué tipo de instrumentación musical suele armonizar de forma más orgánica con la estética artesanal de películas como *Wildwood*, *Pinocchio* o *Memoir of a Snail*?
- A) Instrumentos acústicos con textura táctil (cuerdas, piano con fieltro, madera, acordeón, guitarra acústica) que dejen espacio a los silencios y al *foley*.
- B) Ruido blanco continuo a máxima potencia durante todo el metraje.
- C) Únicamente alarmas digitales repetitivas sin dinámica.
- D) Grabar la música reproduciéndola desde otro celular a 3 metros de distancia.
- **Respuesta correcta:** **A**
- **Explicación:** Los timbres acústicos cálidos resuenan emocionalmente con los materiales tangibles del stop motion y respetan el peso dramático de los silencios.

### Pregunta 6
¿Por qué es importante exportar tu máster cinematográfico con una tasa de bits (*bitrate*) generosa (`20–35 Mbps` en 1080p o `ProRes 422`)?
- A) Para que nadie pueda descargar el archivo por internet.
- B) Porque una compresión excesivamente baja aplasta el grano fílmico y borra las finas texturas de fieltro, madera y plastilina.
- C) Porque los reproductores de video borran cualquier archivo que pese menos de 10 GB.
- D) Para duplicar automáticamente la duración del cortometraje.
- **Respuesta correcta:** **B**
- **Explicación:** Las texturas ricas y el grano sutil del stop motion exigen buen *bitrate*; comprimir en exceso genera bloques digitales que destruyen la artesanía visual.

### Pregunta 7
¿Qué festival internacional es reconocido por dedicarse específicamente al arte de la animación stop motion?
- A) StopTrik International Film Festival (junto a vitrinas globales de animación como Annecy y Pixelatl).
- B) El Congreso Mundial de Hojas de Cálculo.
- C) Un torneo deportivo de atletismo al aire libre.
- D) La Feria Internacional de Hardware Industrial Pesado.
- **Respuesta correcta:** **A**
- **Explicación:** StopTrik, Annecy y Pixelatl (en Latinoamérica) son plataformas clave de exhibición, comunidad y profesionalización para creadores de stop motion.

### Pregunta 8
¿Cuál es la mejor práctica respecto a las declaraciones de uso de IA al inscribir un cortometraje híbrido (captura física + limpieza de *rigs* / *foley* con IA) en festivales actuales?
- A) Mentir en el formulario y negar cualquier herramienta digital usada en posproducción.
- B) Declarar con transparencia y precisión qué etapas fueron artesanales físicas y qué tareas técnicas puntuales recibieron apoyo de IA, respaldándolo con fotos del set.
- C) Enviar únicamente el guion en texto sin archivo de video.
- D) Borrar los créditos de todas las personas que colaboraron en la producción.
- **Respuesta correcta:** **B**
- **Explicación:** La transparencia honesta y la documentación del proceso físico fortalecen la reputación artística del director y cumplen las bases de convocatorias 2025–2026.

### Pregunta 9
¿Por qué acompañar el estreno de tu microcorto en redes sociales con un ***Making-Of* de 15 a 20 segundos** multiplica su impacto?
- A) Porque las redes sociales bloquean los videos que duran más de 25 segundos.
- B) Porque mostrar tus manos, las luces en la mesa y el *Antes/Después* del borrado de *rigs* demuestra que es arte real y dispara el asombro y la conversación.
- C) Porque evita tener que mezclar el sonido del cortometraje principal.
- D) Porque elimina la necesidad de iluminar el escenario durante el rodaje.
- **Respuesta correcta:** **B**
- **Explicación:** En la era del contenido sintético, ver la artesanía real detrás de cámaras fascina a la audiencia y valida inmediatamente el valor humano de tu obra.

### Pregunta 10
Dentro de la **Auditoría Técnica de 10 Puntos** antes de estrenar tu microcorto, ¿por qué debes revisar el archivo final tanto en computadora como en teléfono móvil con audífonos?
- A) Porque el tamaño de la pantalla, el contraste de sombras y el balance entre voz, *foley* y música se perciben de forma distinta en parlantes pequeños y audífonos.
- B) Porque el archivo MP4 solo puede reproducirse una vez en cada dispositivo.
- C) Para borrar automáticamente las pistas de música que no sean compatibles con Android.
- D) Porque la resolución `1920×1080` se convierte sola en `8K` al abrirla en celular.
- **Respuesta correcta:** **A**
- **Explicación:** Verificar en múltiples pantallas y audífonos revela al instante sombras demasiado oscuras, subtítulos mal ubicados o desbalances sonoros antes de publicar.

---

## F. Cierre del módulo

### Síntesis

Con este módulo culminas el ciclo integral de creación en stop motion híbrido: diste peso sensorial a tu obra combinando *foley* casero con capas ambientales y SFX asistidos por IA, masterizaste tu banda sonora a estándares profesionales (`-16` / `-14 LUFS`), aseguraste calidad cinematográfica mediante la Auditoría Técnica de 10 Puntos con alto *bitrate* y estructuraste una estrategia transparente de estreno para festivales y redes sociales apoyada en tu *Making-Of*.

### Conceptos clave

- ***Foley* físico artesanal:** Recreación manual sincronizada al cuadro de pasos, telas, madera y respiraciones para construir presencia táctil real.
- **Cama ambiental continua (*Room Tone / Ambience*):** Lecho sonoro suave (`-30` a `-24 dB`) que unifica cortes de cámara y evita silencios digitales bruscos.
- **Estándar de sonoridad (`-16` / `-14 LUFS`, `-1.0 dBTP`):** Niveles profesionales de volumen integrado y techo seguro contra distorsión en plataformas digitales.
- **Auditoría Técnica de 10 Puntos:** Verificación integral de cadencia, limpieza de *rigs*, grano, audio, zonas seguras y prueba multipantalla.
- **Estreno transparente y *Making-Of*:** Declaración ética clara del flujo artesanal + IA acompañada de material detrás de cámaras que multiplica el impacto y prestigio de tu obra.

### Qué debe dominar el estudiante

Al concluir `AU-AC-101`, el estudiante es capaz de concebir, construir, iluminar, animar a 12 fps, limpiar con IA, sonorizar con *foley*, auditar técnicamente y estrenar un microcorto stop motion híbrido de nivel profesional con identidad artística propia.

### Referencias

1. Ament, V. T. (2021). *The Foley Grail: The Art of Performing Sound for Film, Games, and Animation* (3.ª ed.). Routledge / Focal Press. https://www.routledge.com/
2. European Broadcasting Union (EBU). (2023). *R 128 — Loudness Normalisation and Permitted Maximum Level of Audio Signals*. https://tech.ebu.ch/publications/r128
3. Annecy International Animation Film Festival. (2025). *Official Film Submission Guidelines & Categories*. https://www.annecyfestival.com/
4. StopTrik International Film Festival. (2025). *Stop-Motion Cinema Programme & Community Archive*. https://www.stoptrik.com/

