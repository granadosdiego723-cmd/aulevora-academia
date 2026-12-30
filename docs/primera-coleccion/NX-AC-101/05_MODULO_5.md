# MÓDULO 5 — Posproducción Híbrida con IA: Borrado de Rigs, Composición y Efectos Táctiles

## A. Identificación del módulo

- **Nombre del curso:** Cine Stop Motion e Inteligencia Artificial: De la Artesanía Táctil al Flujo Híbrido
- **Código del curso:** `AU-AC-101`
- **Número de módulo:** Módulo 5 de 6
- **Título del módulo:** Posproducción Híbrida con IA: Borrado de Rigs, Composición y Efectos Táctiles
- **Duración estimada:** 2 horas académicas (lectura profunda, laboratorio de limpieza híbrida, composición atmosférica y evaluación)
- **Objetivo general:** Transformar fotografías crudas de stop motion en planos cinematográficos impecables utilizando flujos modernos de posproducción híbrida con IA para borrar *rigs* y costuras faciales, integrar extensiones de escenario y efectos visuales coherentes al estilo de *Wildwood* (LAIKA, 2026), controlar planos generativos Imagen-a-Video a 12 fps y aplicar etalonaje fílmico preservando el carácter táctil artesanal.
- **Resultados de aprendizaje esperados:**
  1. Eliminar *rigs* metálicos, soportes y costuras faciales (*Seam Removal*) combinando *Clean Plates* reales con máscaras neuronales (Magic Mask / SAM 2) e *inpainting* temporal.
  2. Componer cielos, niebla, agua estilizada y extensiones de escenario (*Set Extensions*) igualando dirección de luz, desenfoque óptico, cadencia de 12 fps y grano fílmico unificador.
  3. Dirigir clips complementarios de Imagen-a-Video (I2V) anclados a fotografías reales del set sin sufrir *morphing* plástico ni pérdida de identidad material.
  4. Aplicar *deflicker* selectivo, corrección de color cálido-frío y exportación sin interpolación óptica (*Optical Flow* desactivado) para conservar la autenticidad de 12 fps *on twos*.

---

## B. Introducción

### Importancia del módulo

En el cine stop motion contemporáneo, la posproducción ya no es un enemigo de la artesanía: es el puente invisible que permite a un creador independiente alcanzar la escala épica que antes requería departamentos de cientos de artistas digitales. En ***Wildwood*** (LAIKA, 2026), los artistas de efectos visuales colaboraron desde el primer día con escultores e iluminadores para que cada cielo borrascoso, cada capa de niebla sobre los pinos y cada borrado de *rig* obedecieran a las mismas leyes ópticas y táctiles de las miniaturas reales.

Hoy, herramientas de segmentación neuronal como **SAM 2 (Segment Anything Model 2)** y **Magic Mask** de DaVinci Resolve, sumadas al *inpainting* temporal y a la dirección disciplinada de modelos Imagen-a-Video, comprimen semanas de rotoscopia tediosa en minutos de trabajo creativo. Sin embargo, usar IA sin criterio cinematográfico puede destruir en segundos lo que tardaste días en animar: un filtro de *Optical Flow* encendido por descuido o un efecto digital corriendo a 60 fps sobre una marioneta de 12 fps delata de inmediato el truco. Este módulo te enseña exactamente qué limpiar, cómo unificar ambos mundos y qué imperfecciones táctiles proteger celosamente.

### Relación con el resto del curso

Este módulo toma directamente la secuencia cruda y el *Clean Plate* que capturaste en el Módulo 4, los limpia y los eleva a acabado de largometraje respetando la Biblia Material del Módulo 2 y la iluminación física del Módulo 3. Los planos terminados y etalonados que exportes aquí serán ensamblados, sonorizados con *foley* táctil y auditados para estreno profesional en el Módulo 6.

```
[ SECUENCIA CRUDA + CLEAN PLATE ] ──▶ [ BORRADO DE RIGS (MÁSCARA IA) ] ──▶ [ SET EXTENSION Y ATMÓSFERA ]
                                                                                         │
             [ COLOR FÍLMICO Y DEFLICKER SUAVE ] ◀────────── [ CUANTIZACIÓN A 12 FPS ]
```

---

## C. Temas desarrollados

### Lección 5.1: Borrado inteligente de *rigs*, soportes y costuras faciales (*Clean Plate* + IA)

#### 1. Concepto y fundamento técnico

Durante décadas, eliminar un brazo metálico (*rig*) o la delgada línea divisoria de una cara de reemplazo impresa en 3D exigía pintar cuadro por cuadro en Photoshop durante jornadas agotadoras. El flujo híbrido moderno resuelve esta tarea técnica con precisión fotográfica mediante dos estrategias complementarias que siempre priorizan la evidencia real capturada en cámara sobre la invención sintética:

##### Método 1 — *Clean Plate* + Máscara Asistida por IA (Estándar de oro para cámara fija)
1. **Apila las capas en tu compositor (DaVinci Resolve, After Effects o Blender):** Coloca tu secuencia animada en la pista superior (`V2`) y tu fotografía de ***Clean Plate*** (escenario vacío del Módulo 4) exactamente debajo en `V1`.
2. **Aísla el soporte con segmentación neuronal:** Utiliza **Magic Mask** (DaVinci Resolve) o **SAM 2** (Segment Anything Model 2) haciendo clic sobre el brazo metálico del *rig*. La red neuronal rastrea automáticamente la silueta del soporte a lo largo de todos los cuadros del salto o vuelo.
3. **Invierte la máscara para perforar el soporte:** Al recortar únicamente la silueta del *rig* en la pista `V2`, aparece automáticamente debajo el fragmento fotográfico real del fondo almacenado en el *Clean Plate* (`V1`), incluyendo musgo, madera y profundidad de campo idénticas.
4. **Refina bordes y sombra:** Aplica un calado sutil (*feather* de `2 a 4 px`) y, si el *rig* proyectó una sombra débil sobre el fondo, extiéndela dentro de la máscara para revelar el suelo limpio del *Clean Plate*.

##### Método 2 — *Inpainting* Temporal con IA (Para movimientos de cámara o zonas sin placa limpia)
Cuando la toma ejecutó un movimiento físico de cámara (*pan*, *tilt* o *dolly*) o el soporte cruzó brevemente por encima de un objeto que se movió respecto al *Clean Plate*, entra en acción el ***inpainting* temporal de video** (*Object Removal* en DaVinci Resolve, *Content-Aware Fill* en After Effects o herramientas neuronales como Runway Inpainting). Estos modelos analizan simultáneamente los fotogramas anteriores y posteriores para reconstruir ladrillos, follaje o textura de pared detrás del soporte con coherencia temporal.

#### 2. Profundización aplicada: *Seam Removal* (borrado de costuras faciales) estilo LAIKA

En películas como ***Wildwood***, ***Kubo and the Two Strings*** y ***Coraline***, los rostros de reemplazo impresos en 3D se ensamblan mediante imanes en dos piezas (frente/ojos y mejillas/boca), dejando una finísima línea horizontal en el rostro. En posproducción, el departamento de *paint & cleanup* realiza el ***Seam Removal***: rastrea un punto de referencia facial, suaviza únicamente la línea de unión de `2 a 3 píxeles` de ancho mediante clonado selectivo y mantiene intacta la micro-textura mate de la piel alrededor para no convertir el rostro en plástico borroso.

#### 3. Matriz comparativa de técnicas de limpieza de soportes

| Escenario de rodaje | Técnica recomendada | Riesgo de parpadeo (*boiling*) | Precisión sobre texturas reales |
| :--- | :--- | :--- | :--- |
| **Cámara fija + *Clean Plate* capturado** | Máscara neuronal (Magic Mask / SAM 2) + *Clean Plate* | Casi nulo | Máxima (revela píxeles reales del set) |
| **Cámara en *dolly* / *pan* suave** | *Inpainting* temporal asistido por IA + parche de referencia | Bajo a moderado | Alta si el fondo tiene patrón repetible |
| **Costura facial en rostro 3D (*Seam*)** | *Planar tracking* + parche suave preservando textura mate | Muy bajo | Muy alta (mantiene expresión original) |
| **Sombra dura del *rig* sobre la cara** | Corrección manual cuadro a cuadro (costoso) | Moderado a alto | Media — mejor prevenirla en set (Módulo 4) |

#### 4. Análisis paso a paso para borrar un *rig* en menos de 10 minutos

1. **Verifica la alineación píxel a píxel:** Antes de enmascarar, pon temporalmente la pista de *Clean Plate* en modo de fusión `Difference` (*Diferencia*). Si el fondo estático aparece completamente negro, la alineación es perfecta; si ves bordes claros, compensa un desplazamiento de 1 px.
2. **Traza trazos limpios en Magic Mask / SAM 2:** Marca el tubo del *rig* con un trazo positivo y marca el torso de la marioneta con un trazo negativo para evitar que la máscara "muerda" la ropa del personaje.
3. **Expande la máscara 2–3 px (*Mask Expansion*):** Esto elimina el halo gris oscuro que suele quedar pegado al contorno de tubos metálicos.
4. **Revisa cuadro a cuadro en bucle:** Verifica que en ningún cuadro de transición quede un trozo de metal flotando ni desaparezca un dedo o borde de capa.

#### 5. Reflexión guiada y autochequeo

- **Pregunta de análisis:** ¿Por qué resulta arriesgado prescindir por completo del *Clean Plate* confiando únicamente en el *inpainting* generativo de IA para todos los planos fijos?
- **Autochequeo rápido:** Porque el *inpainting* generativo "adivina" qué había detrás del soporte cuadro a cuadro, lo cual frecuentemente produce manchas que vibran (*boiling patches*) sobre detalles finos del decorado; el *Clean Plate* aporta la verdad fotográfica exacta sin parpadeos.

#### 6. Errores frecuentes y cómo evitarlos

- **Dejar bordes duros sin *feather*:** Delata un recorte cuadrado alrededor de donde estaba el soporte. Aplica siempre un calado suave (`2–4 px`) y una igualación fina de brillo si hubo variación mínima de lámpara.
- **Limpiar el *rig* pero olvidar su sombra sobre el suelo:** Una sombra metálica flotando sola sin objeto que la proyecte rompe la credibilidad de inmediato; incluye la sombra del soporte dentro de la máscara contra el *Clean Plate*.

#### 7. Resumen de la lección

Combinar tu *Clean Plate* real con máscaras asistidas por IA (Magic Mask / SAM 2) entrega borrados de *rigs* invisibles en una fracción del tiempo tradicional, reservando el *inpainting* temporal para planos con movimiento de cámara y el *tracking* sutil para *Seam Removal* facial.

---

### Lección 5.2: Integración práctico-digital estilo *Wildwood* (Cielos, niebla, agua y luz interactiva)

#### 1. Concepto y fundamento técnico

El sello que distingue a LAIKA —y que alcanza una nueva cumbre en ***Wildwood*** (2026)— es que sus efectos visuales digitales (VFX) **jamás se ven como gráficos ajenos pegados sobre la pantalla**. Ya sea un horizonte infinito de bosques brumosos, un río tormentoso o chispas mágicas alrededor de un personaje, toda extensión digital debe respetar cuatro leyes físicas del mini-set:

1. **Coherencia de cadencia (12 fps *on twos*):** Si tu marioneta vive a 12 poses por segundo y le pegas encima niebla o agua simulada a 60 fps hiperfluidos, el cerebro detecta al instante que pertenecen a dos universos distintos. Cuantizar los VFX a 12 fps (*Posterize Time*) los amarra físicamente a la marioneta.
2. **Coherencia óptica (*Lens Blur* y *Bokeh*):** En un set en miniatura capturado con lente macro, el fondo distante nunca es nítido como una foto de paisaje tomada en exteriores reales. Toda extensión de fondo (*Set Extension*) debe recibir exactamente el mismo desenfoque óptico que tiene la pared trasera de tu maqueta.
3. **Luz interactiva en el set:** Si en posproducción vas a añadir una luciérnaga mágica o un relámpago en el cielo, lo ideal es haber parpadeado una pequeña luz LED práctica de ese color durante el rodaje para que el rostro real de fieltro reciba ese reflejo físico.
4. **Unificación por grano fotográfico:** Al final de la composición, aplica una **capa fina y uniforme de grano de película (35 mm sutil)** sobre la imagen completa para soldar ópticamente los píxeles de tu cámara con los elementos digitales o asistidos por IA.

#### 2. Matriz comparativa de integración VFX / IA estilo LAIKA

Para integrar efectos digitales sin delatar el montaje, cada capa atmosférica o extensión debe imitar el comportamiento óptico, la temperatura y la cadencia de la maqueta física:

| Elemento VFX / IA | Error típico que rompe la magia | Solución híbrida estilo *Wildwood* |
| :--- | :--- | :--- |
| **Niebla y atmósfera** | Degradado blanco liso 100 % digital sin textura ni profundidad. | Capas sutiles de humo real o partículas orgánicas con desenfoque de lente y movimiento cuantizado a 12 fps. |
| **Extensión de fondo (*Set Extension*)** | Fondo hipernítido y saturado detrás de una marioneta con luz cálida suave. | Igualar temperatura Kelvin, igualar punto negro de sombras, añadir *Lens Blur* y grano fílmico unificador. |
| **Agua, fuego o magia** | Simulaciones 3D hiperrealistas a 60 fps chocando contra lana y madera. | Formas ligeramente estilizadas/esculpidas, luz cálida interactiva en set y cadencia bloqueada a 12 fps. |
| **Cielos nocturnos o nubes** | Fotografía diurna pegada con horizonte mal alineado. | Perspectiva coincidente con la altura de cámara miniatura y gradación atmosférica azul-pizarra suave. |

#### 3. Profundización aplicada: igualación de negros (*Black Level Matching*)

El truco más rápido de los supervisores de composición en cine para detectar un fondo falso no es el color, sino el **nivel de los negros**. Observa la sombra más oscura de tu maqueta real (por ejemplo, debajo de un árbol físico): casi nunca es negro absoluto `#000000`, sino un gris oscuro azulado o verdoso levantado por el polvo y la luz ambiental del cuarto. Si tu cielo o bosque extendido con IA tiene negros mucho más oscuros o más lavados que el set físico, el ojo sentirá un "recorte pegado". Ajusta siempre el parámetro *Lift* / *Shadows* del fondo hasta que sus negros coincidan exactamente con los de la maqueta real.

#### 4. Análisis paso a paso para integrar una extensión de bosque o cielo

1. **Genera o pinta tu placa de fondo respetando tu Biblia Material:** Usa la misma paleta y dirección de luz de tu set físico (Módulo 2 y Módulo 3).
2. **Separa primer plano y fondo:** Usa recorte suave o profundidad del decorado (por ejemplo, colocando el cielo detrás del horizonte de tus árboles de cartón y musgo).
3. **Iguala negros, temperatura y *Lens Blur*:** Ajusta el desenfoque del fondo hasta que iguale la nitidez del último elemento físico desenfocado del set.
4. **Cuantiza cualquier movimiento a 12 fps:** Aplica *Posterize Time (12)* a nubes, nieve o niebla en movimiento.
5. **Sella toda la escena con un nodo maestro de grano:** Un 10–15 % de grano fotográfico orgánico unifica la textura de toda la composición.

#### 5. Reflexión guiada y autochequeo

- **Pregunta de análisis:** ¿Por qué una fotografía nítida en 8K de un bosque real suele verse "falsa" cuando se coloca detrás de una marioneta filmada en miniatura a 40 cm del lente?
- **Autochequeo rápido:** Porque viola las leyes ópticas de la fotografía macro: a 40 cm de distancia con un lente de 50 mm, un bosque a metros de distancia estaría suavemente desenfocado (*bokeh*) y teñido por la atmósfera de luz del estudio, nunca hipernítido.

#### 6. Errores frecuentes y cómo evitarlos

- **Sobrecargar la escena con destellos (*lens flares*) y partículas digitales brillantes:** Aplastan la delicadeza artesanal del fieltro y la madera. En stop motion, el mejor VFX es el que el espectador cree que se construyó con vidrio, algodón y lámparas reales.
- **Usar niebla con opacidad demasiado alta sobre la marioneta:** Borra el contraste del rostro del protagonista; mantén la niebla principalmente entre el plano medio y el fondo para potenciar la separación en capas.

#### 7. Resumen de la lección

Integrar VFX y extensiones con IA al nivel de *Wildwood* depende de cuatro claves simples y verificables: igualar el nivel de negros, replicar el desenfoque macro del lente, cuantizar los efectos a 12 fps y unificar todo bajo una misma capa sutil de grano fílmico.

---

### Lección 5.3: Animación táctil-generativa controlada con IA (Cómo evitar el "derretimiento plástico")

#### 1. Concepto y fundamento técnico

En producciones independientes, a veces tu historia necesita un plano de establecimiento imposible de construir sobre una mesa de 1 metro —por ejemplo, un plano aéreo monumental sobre un bosque interminable cubierto de neblina, o una silueta fantástica lejana atravesando un acantilado—. Los modelos contemporáneos de **Imagen-a-Video (I2V)** permiten complementar tus planos físicos con este tipo de tomas puente, pero solo funcionan estéticamente si los diriges con disciplina estricta.

Por defecto, la mayoría de los modelos generativos de video producen clips de 24 o 30 fps hiperfluidos donde la plastilina se comporta como líquido brillante, las costuras de la tela desaparecen y los rostros sufren ***morphing*** (derretimiento progresivo). Para neutralizar ese acabado sintético debes aplicar **4 reglas de dirección táctil**:

1. **Anclaje obligatorio en imagen real (*Image-to-Video*, nunca solo texto):** Sube siempre una fotografía real de tu mini-set o una referencia aprobada de tu Biblia Material (Módulo 2) como fotograma inicial. Eso bloquea la paleta, el tipo de lente, la textura y la iluminación.
2. **Acciones simples, lentas y acotadas (3 a 5 segundos):** Solicita un único movimiento contenido (un *dolly-in* lento sobre árboles, niebla deslizándose por el suelo o el balanceo suave de una capa con el viento) en lugar de coreografías complejas con múltiples personajes.
3. **Restricciones explícitas de constancia material en el prompt:** Declara claramente los materiales físicos y prohíbe el movimiento CGI suave (*"consistent handcrafted wool, clay and wood textures, locked studio lighting, no morphing, no smooth glossy CGI"*).
4. **Cuantización obligatoria en edición (*Posterize Time* a 12 fps):** Al bajar el clip generado a **12 fotogramas por segundo** dentro de tu secuencia de 24 fps, el plano hereda inmediatamente el latido escalonado *on twos* de tu animación física real.

#### 2. Prompt de IA reutilizable — Dirección de Plano Híbrido Imagen-a-Video Stop Motion

```text
Animate this handcrafted stop-motion miniature frame with subtle, physically grounded motion.
Action: [ej. Soft forest wind gently rustles the mossy pine branches and the character's stitched wool cloak while warm low fog drifts slowly across the forest floor].
Camera: slow subtle tabletop dolly-in, locked exposure, locked aperture and steady color temperature.
Aesthetic constraints: authentic LAIKA-inspired stop-motion cadence, tangible matte clay, felt and wood textures preserved strictly without melting or morphing, consistent shadows, shallow macro depth of field, subtle natural 35mm film grain, no glossy plastic CGI look.
```

#### 3. Matriz de decisión: ¿qué rodar físicamente vs. qué complementar con I2V?

| Tipo de plano en tu microcorto | Enfoque recomendado | Justificación artística y técnica |
| :--- | :--- | :--- |
| **Primeros planos y actuación facial** | 100 % stop motion físico real | La emoción táctil, la continuidad del rostro y la autoría humana son irreemplazables |
| **Interacción con objetos y saltos** | Stop motion físico + *rig* + limpieza IA | Garantiza precisión de *timing*, peso gravitatorio real y control exacto de poses |
| **Plano aéreo de establecimiento lejano** | Híbrido I2V desde foto real + 12 fps | Amplía la escala cinematográfica sin requerir un decorado de 6 metros cuadrados |
| **Transición atmosférica (nubes, humo)** | Elemento práctico o I2V cuantizado a 12 fps | Aporta lirismo visual manteniendo total coherencia con el grano y la luz del set |

#### 4. Análisis paso a paso para integrar un plano híbrido I2V sin delatar el corte

1. **Selecciona un fotograma maestro real:** Toma una foto limpia de tu set (o del paisaje estilizado que concuerda con tu iluminación real).
2. **Genera 2–3 variaciones cortas (4 segundos):** Evalúa cuál conserva mejor las fibras de madera/fieltro sin deformar líneas rectas ni inventar objetos extraños.
3. **Aplica *Posterize Time (12 fps)* en tu editor:** Colócalo en tu línea de tiempo de 24 fps para que cada imagen se sostenga exactamente 2 cuadros.
4. **Iguala color, contraste y grano contra el plano físico anterior:** Verifica el corte en bucle entre la toma física y la toma híbrida; si la transición no salta a la vista, el plano está aprobado.

#### 5. Reflexión guiada y autochequeo

- **Pregunta de análisis:** Si generas un plano de establecimiento de 4 segundos con I2V y lo dejas a su cadencia nativa suave de 30 fps justo antes de cortar a tu marioneta física animada a 12 fps, ¿qué percibe el espectador?
- **Autochequeo rápido:** Siente un choque visual abrupto como si se hubieran pegado fragmentos de dos películas distintas (un videojuego digital seguido de una maqueta real); bajar el plano híbrido a 12 fps y unificar su grano resuelve ese salto.

#### 6. Errores frecuentes y cómo evitarlos

- **Usar I2V para sustituir la actuación principal del protagonista:** Además de introducir *morphing* en manos y ojos, vacía el cortometraje de su valor artesanal más apreciado por festivales y audiencias.
- **Aceptar clips donde el fondo "respira" o cambia de geometría:** Recorta el clip antes del segundo en que aparece la deformación (a menudo los primeros 2.5 segundos son impecables y el error surge al final).

#### 7. Resumen de la lección

Los modelos Imagen-a-Video amplían la escala escénica de un estudio casero solo cuando actúan bajo estricta dirección stop motion: anclaje en foto real del set, movimientos breves, restricciones materiales en el prompt y cuantización obligatoria a 12 fps.

---

### Lección 5.4: *Deflicker* inteligente, color fílmico y preservación del carácter hecho a mano

#### 1. Concepto y fundamento técnico

La última estación antes del sonido es el pulido fotográfico. Aquí existe una línea muy delgada entre **profesionalizar** una toma y **esterilizarla**: si aplicas filtros agresivos de reducción de ruido, *deflicker* extremo o interpolación de cuadros, borras las huellas orgánicas que hacen único al cine stop motion.

1. ***Deflicker* selectivo (sin destruir el *boil*):** Si a pesar de tus precauciones del Módulo 3 un plano sufrió un ligero parpadeo de exposición por una lámpara inestable, utiliza una herramienta de *Deflicker* (como el efecto nativo de DaVinci Resolve Studio o plugins de luminancia temporal) en intensidad **suave** (modo *Timelapse / Fluoro* moderado). El objetivo es nivelar el brillo global del cuadro sin generar fantasmas (*ghosting*) sobre extremidades en movimiento ni eliminar la micro-textura orgánica (*boil*) de la plastilina o la lana.
2. **Etalonaje fílmico (*Color Grading*) con propósito narrativo:**
   - **Contraste cromático cálido vs. frío (herencia de *Wildwood* y *Coraline*):** Tinta ligeramente las sombras hacia azul pizarra o verde bosque profundo (*teal/slate*) mientras mantienes tonos ámbar cálidos en linternas, ventanas y el rostro del personaje. Esta separación complementaria crea tridimensionalidad instantánea.
   - **Negros ricos con textura (nunca aplastados):** Evita bajar las sombras hasta convertir rincones de madera y tela en bloques negros sin información; dejar un mínimo de detalle en penumbra preserva la escala tangible del set.
   - **Consistencia plano a plano:** Utiliza la vista de galería (*Stills / Split Screen*) para igualar el tono de piel y el contraste de cada plano contra tu plano maestro de referencia.
3. **Prohibición absoluta de *Optical Flow* al exportar:** Antes de renderizar tu proyecto en **24 fps** (o `23.976 fps` para estándares de festivales), verifica en los ajustes de exportación que *Frame Blending*, *Optical Flow* o interpolación neuronal de cuadros (`RIFE`) estén en **`Off` / `Nearest`**. Cada pose *on twos* debe repetirse exactamente en 2 cuadros idénticos y nítidos.

#### 2. Profundización aplicada: el valor estratégico del *Breakdown* (Antes y Después)

Al finalizar cada plano limpiado y etalonado, exporta siempre una versión de 4 segundos en **pantalla dividida o barrido horizontal (*Wipe Breakdown*)**: izquierda mostrando la captura cruda con el *rig* metálico visible y el color plano; derecha revelando el plano limpio, con atmósfera y etalonaje fílmico. Esta pieza no solo te sirve para auditar tu calidad técnica, sino que se convierte en la herramienta de comunicación más poderosa para festivales, clientes y redes sociales en el Módulo 6.

#### 3. Matriz de control de calidad en acabado visual

| Parámetro de acabado | Configuración correcta para Stop Motion | Error destructivo a evitar |
| :--- | :--- | :--- |
| ***Deflicker* temporal** | Suave, solo en planos con fluctuación real de luz | Aplicarlo al 100 % provocando *ghosting* en manos y ojos |
| **Interpolación de cuadros** | `Off` / `Nearest` (24 fps con poses *on twos*) | Activar *Optical Flow / RIFE* creando efecto gelatinoso |
| **Contraste y negros** | Sombras frías con detalle visible en madera y tela | Aplastar sombras a negro puro o quemar luces prácticas |
| **Reducción de ruido (*Denoise*)** | Mínima o nula + grano 35 mm unificador sutil | *Denoise* agresivo que vuelve la piel como plástico liso |

#### 4. Análisis paso a paso de la cadena de nodos de acabado (DaVinci Resolve / Editor)

1. **Nodo 1 — Limpieza y *Deflicker* suave (solo si hace falta):** Estabiliza luminancia antes de tocar color.
2. **Nodo 2 — Balance primario (Exposición y temperatura):** Iguala todos los planos de la escena al mismo brillo y blanco base.
3. **Nodo 3 — *Look* cromático cálido/frío:** Introduce matiz frío en sombras y calidez en medios/luces prácticas.
4. **Nodo 4 — Viñeta sutil y grano maestro:** Oscurece apenas un 5–8 % las esquinas exteriores para centrar la mirada y aplica el grano unificador sobre toda la composición.

#### 5. Reflexión guiada y autochequeo

- **Pregunta de análisis:** Un editor bienintencionado activa *Optical Flow* al exportar tu corto stop motion porque quiere "hacerlo más fluido como Pixar". ¿Por qué debes detener esa exportación de inmediato?
- **Autochequeo rápido:** Porque *Optical Flow* inventa fotogramas borrosos y gelatinosos entre tus poses reales, destruyendo la precisión actoral a 12 fps y creando deformaciones alrededor de dedos, ropa y bordes del decorado.

#### 6. Errores frecuentes y cómo evitarlos

- **Etalonar cada plano por separado sin compararlo con el anterior:** Produce saltos bruscos de color (un plano verdoso seguido de uno magenta) que rompen la inmersión de la escena.
- **Saturar en exceso los colores del mini-set:** Los colores saturados al máximo hacen que la maqueta luzca como juguete de plástico barato; los tonos ligeramente desaturados y terrosos elevan instantáneamente el aspecto cinematográfico.

#### 7. Resumen de la lección

El acabado visual de un corto stop motion híbrido busca coherencia, atmósfera y respeto por la materia: *deflicker* prudente, contraste cálido/frío con sombras ricas en detalle, cero interpolación óptica al exportar y documentación *Before/After* que celebre la artesanía detrás del plano.

---

## D. Actividad práctica guiada

### Taller del Módulo 5: Laboratorio de Posproducción Híbrida y *Breakdown* Antes/Después

#### Guía técnica de referencia rápida — Solución a los 3 errores más comunes
1. **Activar *Optical Flow / RIFE* global al exportar:** Convierte tu animación artesanal en un movimiento gelatinoso falso. *Solución:* Configura siempre la interpolación de cuadros en `Off` o `Nearest` a 24 fps.
2. **Integrar efectos digitales a 24/60 fps sobre una marioneta a 12 fps:** Genera un desacople inmediato tipo "recorte pegado". *Solución:* Aplica *Posterize Time (12 fps)* a niebla, extensiones o clips híbridos I2V.
3. **Abusar del *inpainting* generativo sin usar el *Clean Plate*:** Produce manchas parpadeantes en el fondo. *Solución:* Prioriza siempre *Clean Plate* + Magic Mask / SAM 2, reservando *inpainting* solo para pequeñas zonas móviles.

#### Pasos verificables de la práctica
1. **Monta tu secuencia y tu *Clean Plate*:** Importa tu toma de salto del Módulo 4 (4–6 s) y coloca el *Clean Plate* en la pista inferior de DaVinci Resolve, After Effects o tu editor.
2. **Elimina el *rig* limpiamente:** Aplica máscara asistida por IA (o máscara rotoscópica + *feather* 3 px) para perforar el brazo metálico y su sombra sin tocar el contorno de la marioneta.
3. **Integra una atmósfera táctil a 12 fps:** Añade una capa sutil de niebla o cielo nocturno detrás del fondo, iguala el nivel de negros, aplica *Lens Blur* y cuantiza a 12 fps.
4. **Etalona y unifica con grano:** Aplica contraste suave frío en sombras / cálido en luces prácticas, suma grano fílmico sutil y verifica que *Optical Flow* esté apagado.
5. **Exporta dos archivos:** Tu plano limpio final (`24 fps`, poses *on twos*) y un clip breve de **Antes y Después (*Breakdown*)** para tu portafolio y estreno en el Módulo 6.

#### Checklist de avance del Módulo 5
- [ ] Borré limpiamente el *rig* y su sombra combinando *Clean Plate* + máscara asistida (o *inpainting* temporal).
- [ ] Igualé nivel de negros, desenfoque óptico, cadencia (12 fps) y grano fílmico en los elementos atmosféricos o de fondo.
- [ ] Apliqué corrección de color cálido/frío preservando texturas en sombras y sin abusar del *deflicker*.
- [ ] Confirmé que *Optical Flow* / interpolación automática está desactivada antes de renderizar y generé mi *Breakdown* Antes/Después.


---

## E. Evaluación del Módulo 5 (10 reactivos de opción múltiple)

### Pregunta 1
¿Cuál es la forma más limpia y confiable de eliminar un soporte metálico (*rig*) en un plano stop motion de cámara fija?
- A) Dibujar un recuadro negro opaco encima del soporte en todos los cuadros.
- B) Combinar el *Clean Plate* (placa limpia) debajo de la toma con una máscara asistida por IA (como Magic Mask o SAM 2) que perfore únicamente el *rig*.
- C) Aplicar desenfoque extremo a toda la pantalla para que nada se distinga.
- D) Acelerar el video al 400 % para que el espectador no alcance a ver el metal.
- **Respuesta correcta:** **B**
- **Explicación:** Usar el *Clean Plate* real junto con segmentación asistida por IA revela la textura fotográfica exacta del fondo sin generar parpadeos sintéticos.

### Pregunta 2
¿En qué situación conviene recurrir al ***inpainting* temporal con IA** en lugar de usar solo una placa limpia estática?
- A) Cuando no existe ningún soporte ni elemento que limpiar en el plano.
- B) Cuando la cámara realizó un movimiento (*pan*, *tilt* o *dolly*) o el *Clean Plate* no cubre una zona compleja detrás del soporte.
- C) Para cambiar las voces de los personajes a otro idioma.
- D) Únicamente para convertir archivos `.wav` en `.mp3`.
- **Respuesta correcta:** **B**
- **Explicación:** El *inpainting* temporal analiza múltiples cuadros vecinos para reconstruir fondos en movimiento o zonas que el *Clean Plate* fijo no pudo registrar.

### Pregunta 3
¿Qué es el ***Seam Removal*** (borrado de costuras) habitual en producciones como *Wildwood* o *Coraline*?
- A) Retirar digitalmente la fina línea divisoria donde encajan las placas faciales intercambiables impresas en 3D sin borrar la textura mate de la piel.
- B) Quitar las costuras reales de la ropa tejida de lana para que parezca plástico liso.
- C) Cortar los bordes negros superiores e inferiores de una pantalla panorámica.
- D) Eliminar los créditos finales al terminar una película.
- **Respuesta correcta:** **A**
- **Explicación:** Las caras de reemplazo se dividen en piezas magnéticas (frente y boca); borrar suavemente esa línea mecánica en posproducción preserva la ilusión de un rostro vivo.

### Pregunta 4
¿Por qué es tan importante aplicar **Posterize Time a 12 fps** sobre efectos digitales (niebla, agua estilizada) o clips híbridos de IA integrados con una marioneta animada *on twos*?
- A) Para reducir el peso del disco duro en un 95 %.
- B) Para que los elementos digitales compartan la misma cadencia escalonada que la marioneta física y se sientan parte del mismo mundo táctil.
- C) Porque los monitores modernos no pueden mostrar más de 12 cuadros por segundo.
- D) Para añadir subtítulos automáticos en la parte inferior del video.
- **Respuesta correcta:** **B**
- **Explicación:** Mezclar efectos ultra-suaves de 30/60 fps con una marioneta a 12 fps delata de inmediato el montaje digital; igualar la cadencia unifica la ilusión óptica.

### Pregunta 5
¿Qué truco de composición ayuda a fusionar ópticamente un set físico fotografiado con una extensión de fondo generada con IA?
- A) Aplicar una capa final y uniforme de grano fílmico sutil sobre toda la composición además de igualar dirección de luz y desenfoque óptico.
- B) Colocar un marco blanco grueso separando el fondo del primer plano.
- C) Dejar el fondo completamente libre de ruido digital y con el doble de saturación.
- D) Invertir los colores del fondo en negativo.
- **Respuesta correcta:** **A**
- **Explicación:** El grano fotográfico compartido, sumado a coherencia de luz, color y *bokeh*, borra la sensación de "recorte" entre la captura real y el fondo extendido.

### Pregunta 6
Al dirigir un modelo de **Imagen-a-Video (I2V)** para generar un plano complementario con estética stop motion, ¿cuál es el primer paso recomendado?
- A) Escribir únicamente una palabra genérica en texto sin imagen de referencia.
- B) Partir de una fotografía real de tu mini-set o de tu Biblia Material para anclar iluminación, lente y texturas físicas.
- C) Pedir un plano secuencia de 60 segundos con diez personajes corriendo y cambiando de ropa.
- D) Solicitar expresamente movimiento hiperfluido de 120 fps sin texturas.
- **Respuesta correcta:** **B**
- **Explicación:** Anclar el modelo a un fotograma real de tu paleta y materialidad, junto con acciones breves y claras, minimiza el *morphing* y preserva la coherencia visual.

### Pregunta 7
¿Qué ocurre si dejas activado ***Optical Flow* o interpolación automática de cuadros** en tu editor al exportar una secuencia stop motion *on twos*?
- A) Mejora mágicamente las huellas de plastilina haciéndolas más nítidas.
- B) Genera cuadros intermedios falsos con distorsiones gelatinosas que destruyen el carácter artesanal de 12 fps.
- C) Crea automáticamente una pista de sonido ambiental del bosque.
- D) Bloquea la reproducción del archivo en teléfonos móviles.
- **Respuesta correcta:** **B**
- **Explicación:** La interpolación óptica interpreta erróneamente los saltos intencionales del stop motion y produce artefactos borrosos que arruinan la actuación física.

### Pregunta 8
Al utilizar una herramienta de ***Deflicker*** en posproducción, ¿qué equilibrio debes cuidar?
- A) Aplicarlo al máximo agresivo hasta borrar por completo el grano, las fibras y los cambios de expresión.
- B) Corregir suavemente las fluctuaciones globales de exposición sin eliminar la micro-textura orgánica (*boil*) de los materiales reales.
- C) Aplicarlo únicamente sobre los títulos de crédito en fondo negro.
- D) Usarlo en lugar de cerrar las cortinas durante un rodaje con luz solar directa.
- **Respuesta correcta:** **B**
- **Explicación:** El *deflicker* es una red de seguridad sutil; si se aplica de forma agresiva, genera fantasmas visuales (*ghosting*) sobre extremidades en movimiento.

### Pregunta 9
En etalonaje fílmico para atmósferas inspiradas en *Wildwood* o *Coraline*, ¿qué contraste tonal suele reforzar la profundidad y el misterio táctil?
- A) Sombras con matiz frío (azul pizarra o verde bosque profundo) equilibradas contra luces prácticas cálidas ámbar en el sujeto.
- B) Aplastar todos los colores en un único tono gris uniforme al 50 %.
- C) Pintar todo el encuadre con fluorescencia neón saturada sin sombras.
- D) Dejar la imagen completamente sobreexpuesta hasta quemar el blanco del rostro.
- **Respuesta correcta:** **A**
- **Explicación:** El contraste cromático entre ambiente frío y luces cálidas prácticas guía la mirada hacia el protagonista y resalta la riqueza artesanal de los materiales.

### Pregunta 10
¿Por qué es valioso guardar una comparativa de **"Antes y Después" (*Breakdown*)** mostrando la toma con el *rig* visible frente al plano limpio final?
- A) Porque sirve como prueba contundente de artesanía real y dominio técnico híbrido para festivales, clientes y redes sociales.
- B) Porque las plataformas de video prohíben subir cortos que no tengan pantalla dividida.
- C) Porque reduce el tamaño del archivo final a la mitad.
- D) Porque sustituye la necesidad de añadir audio o música al cortometraje.
- **Respuesta correcta:** **A**
- **Explicación:** Los *breakdowns* y *making-of* de stop motion generan enorme admiración en la audiencia y demuestran transparencia creativa sobre qué fue físico y qué asistido por IA.

---

## F. Cierre del módulo

### Síntesis

En este módulo dominaste la posproducción híbrida que une la tradición física con la potencia de la IA contemporánea: limpiaste *rigs* y costuras faciales priorizando *Clean Plates* con máscaras neuronales (Magic Mask / SAM 2), compusiste atmósferas y extensiones coherentes con el nivel de negros y *bokeh* del set, dirigiste planos complementarios I2V cuantizados a 12 fps sin *morphing* y aplicaste etalonaje fílmico con *Optical Flow* estrictamente desactivado.

### Conceptos clave

- **Segmentación neuronal + *Clean Plate*:** Uso de Magic Mask o SAM 2 sobre la secuencia para revelar los píxeles fotográficos reales del escenario vacío.
- ***Inpainting* temporal y *Seam Removal*:** Reconstrucción de fondos en planos con movimiento de cámara y limpieza puntual de líneas de unión en rostros 3D.
- **Cuantización de cadencia (*Posterize Time 12 fps*):** Ajuste obligatorio de efectos digitales o clips I2V para vibrar al mismo latido *on twos* que la marioneta.
- **Unificación óptica (*Black Level + Lens Blur + Grain*):** Las tres reglas para fundir extensiones digitales con fotografía macro real.
- **Cero *Optical Flow*:** Preservación íntegra de poses *on twos* sin interpolación artificial ni deformaciones gelatinosas.

### Qué debe dominar el estudiante

Antes de pasar al Módulo 6, el estudiante debe ser capaz de entregar sus planos animados completamente libres de *rigs* y sombras intrusas, con atmósfera y color unificados, cadencia auténtica de 12 fps en línea de tiempo de 24 fps y una pieza *Breakdown* Antes/Después lista para respaldo artístico.

### Referencias

1. Blackmagic Design. (2025). *DaVinci Resolve 19 Reference Manual — Magic Mask, Fusion & Color Grading*. https://www.blackmagicdesign.com/products/davinciresolve/training
2. Ravi, N., et al. / Meta AI. (2024). *SAM 2: Segment Anything in Images and Videos*. https://ai.meta.com/sam2/
3. Wright, S. (2017). *Digital Compositing for Film and Video* (4.ª ed.). Routledge / Focal Press. https://www.routledge.com/
4. LAIKA Studios. (2025). *Behind the Scenes & Visual Effects Craft in Stop-Motion Cinema (Coraline, Kubo, Wildwood)*. https://www.laika.com/

