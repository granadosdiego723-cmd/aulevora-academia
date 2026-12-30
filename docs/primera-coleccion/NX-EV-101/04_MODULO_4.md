# AULEVORA — Academia Digital — PRIMERA COLECCIÓN ACADÉMICA

# MÓDULO 4: Color, Efectos Visuales y Reencuadre Inteligente

**Curso:** Edición de Video con Ayuda de IA (`AU-EV-101`) | **Nivel:** AULEVORA Oficial | **Escuela:** AULEVORA Media & Production

## A. Identificación

- **Duración estimada:** 2 h
- **Enfoque:** 30 % teoría esencial / 70 % aplicación real (DaVinci Resolve, Premiere Pro IA, CapCut, Descript y flujos multiplataforma).
- **Objetivo particular:** Aplicar corrección de color, recorte inteligente, reencuadre automático y restauración visual con IA para elevar consistencia estética sin artefactos de sobre-procesamiento.

### Resultados de aprendizaje

1. Equilibrar exposición, balance de blancos, *Color Match* entre cámaras y tonos de piel naturales con apoyo de ámbitos (*scopes*) e IA.
2. Ejecutar rotoscopia y recorte de fondo sin pantalla verde (*Magic Mask*, *Auto Cutout* y máscaras de seguimiento) cuidando bordes, cabello y movimiento.
3. Reencuadrar secuencias `16:9` a `9:16` mediante *Auto Reframe* / *Smart Reframe*, corrigiendo cortes incómodos y márgenes móviles.
4. Aplicar *upscaling*, reducción de ruido visual y estabilización inteligente sin aspecto plástico, halo ni recorte excesivo.

## B. Introducción

Una vez que la narrativa, el audio y los subtítulos están sólidos, la imagen define el salto visual entre un video doméstico y una producción profesional. El espectador nota de inmediato cuando una cámara se ve azulada y la otra anaranjada, cuando un recorte de fondo parpadea sobre el cabello o cuando un reencuadre vertical corta el rostro del presentador a mitad de la frase.

En 2026, las herramientas de visión por computadora integradas en **DaVinci Resolve** (*Color Match*, *Magic Mask*, *Smart Reframe*, *Super Scale*, *Noise Reduction*), **Premiere Pro** (*Auto Color*, *Auto Match*, *Auto Reframe*, *Warp Stabilizer*), **CapCut** (*Auto Cutout*, *Auto Reframe*, *Image Enhancement*) y complementos de **Descript** reducen drásticamente el trabajo repetitivo de máscaras, seguimiento y color.

Sin embargo, la automatización visual tiene un riesgo evidente: el **sobre-procesamiento**. Pieles cerosas, negros lavados, bordes recortados con «dientes de sierra» y estabilizaciones con efecto gelatina delatan un uso sin criterio. Con un equilibrio **30 % teoría / 70 % práctica**, este módulo te entrena para usar la IA como asistente de precisión guiado por ámbitos reales y ojo crítico.

## C. Temas desarrollados

### Lección 4.1: Corrección de color asistida por IA (balance de blancos, exposición, *Color Match* entre cámaras y consistencia natural de piel)

#### 1. Título

Corrección de color asistida por IA: balance de blancos, exposición, *Color Match* entre cámaras y consistencia natural de piel.

#### 2. Objetivo

Corregir exposición y dominantes de color, igualar planos de distintas cámaras con *Color Match* y proteger la naturalidad de los tonos de piel usando ámbitos digitales e IA.

#### 3. Explicación conceptual completa

En postproducción conviene separar dos etapas distintas: **corrección primaria** (equilibrar exposición, contraste y balance de blancos para que la imagen se vea fiel y consistente) y **gradación creativa** (*color grading*, que aporta intención estética o atmósfera una vez equilibrada la base).

Las funciones de IA analizan histogramas, rostros y referencias cromáticas para proponer ajustes automáticos de exposición y coincidencia entre planos (*Color Match* / *Shot Match*). Aunque ahorran minutos en líneas de tiempo multicámara, **nunca debes confiar únicamente en el monitor sin revisar los ámbitos (*scopes*)**:

- **Waveform (Forma de onda):** muestra la luminancia de izquierda a derecha (`0` negros puros, `100` blancos puros). Ayuda a evitar zonas quemadas o sombras empastadas.
- **RGB Parade:** separa rojo, verde y azul; en un objeto blanco o gris neutro, las tres canales deben alinearse a la misma altura para eliminar dominantes de color.
- **Vectorscopio (*Vectorscope*):** revela saturación y matiz, incluyendo la **línea de tono de piel** (*skin tone line*). Todos los tonos de piel humana —claros, medios u oscuros— se agrupan cerca de esa línea diagonal; solo cambia su luminancia y saturación.

#### 4. Desarrollo de los conceptos principales

- **Balance de blancos (*White Balance*):** neutraliza dominantes cálidas (tungsteno/atardecer) o frías (sombra/LED barato) antes de igualar cámaras.
- **Exposición y rango dinámico:** prioriza recuperar luces altas en rostros y levantar sombras sin disparar el ruido digital.
- ***Color Match* entre cámaras:** permite seleccionar un plano maestro correctamente corregido y replicar su curva tonal y cromática sobre clips de una segunda cámara (por ejemplo, una cámara principal y un teléfono auxiliar).
- **Consistencia de piel (*Skin Tone*):** el ojo humano detecta al instante rostros verdosos, magenta o excesivamente naranjas. Se recomienda aislar o verificar siempre la zona del rostro sobre el vectorscopio tras aplicar cualquier filtro automático o *LUT*.

| Problema cromático | Señal en ámbitos (*scopes*) | Herramienta IA recomendada | Ajuste manual complementario | Resultado buscado |
| --- | --- | --- | --- | --- |
| Imagen muy azul o verdosa | Canales RGB desalineados en *Parade* | *Auto Color* / *White Balance* | Deslizador *Temperature* y *Tint* | Blancos y grises neutros reales |
| Exposición irregular | Picos sobre `100` o aplastados en `0` | *Auto Tone* / *Auto Contrast* | Ruedas *Lift / Gamma / Gain* | Detalle legible en piel y fondo |
| Diferencia entre cámara A y B | Curvas y saturación distintas | *Color Match* (Premiere) / *Shot Match* (DaVinci) | Igualar negros y matiz de piel | Transición invisible entre cortes |
| Piel naranja o pálida | Vectorscopio desviado de línea de piel | *Color Slice* / máscara facial | Bajar saturación selectiva o *Hue* | Tono natural en cualquier tez |
| *LUT* aplicado con exceso | Saturación excesiva y negros rotos | Ajustar intensidad de *LUT* | Reducir opacidad a `40 %–70 %` | Estilo cinematográfico equilibrado |

#### 5. Ejemplo concreto

Editas una entrevista grabada con una cámara *mirrorless* frente al sujeto (tono neutro) y un teléfono en plano lateral (imagen ligeramente verdosa por la luz LED del techo). Ejecutas *Color Match* en Premiere Pro o *Shot Match* en DaVinci Resolve usando el plano principal como referencia. La IA alinea brillo y saturación en segundos; luego revisas el *RGB Parade* para corregir un leve tinte verde en el canal `G` del teléfono y verificas en el vectorscopio que las mejillas del entrevistado caigan sobre la línea de tono de piel en ambos ángulos.

#### Profundización aplicada: cápsula gastronómica en estudio casero de Monterrey

Un creador de contenido gastronómico en Monterrey graba recetas con luz natural de ventana durante dos horas. Al amanecer la luz es fría y al mediodía se vuelve muy cálida y contrastada; además, añade tomas cenitales con su smartphone. Al pegar los clips sin corrección, los platos cambian de color en cada corte y las salsas pierden apetencia.

En **DaVinci Resolve**, el editor corrige primero un plano maestro del plato terminado usando *Waveform* y *RGB Parade*. Después agrupa los clips por condición lumínica, aplica *Color Match* / *Shot Match* tomando el plano maestro como referencia, suaviza los reflejos de aceite reduciendo *Highlights* y ajusta ligeramente la saturación en amarillos y rojos para que los ingredientes luzcan frescos sin verse fosforescentes. Finalmente comprueba en el vectorscopio que las manos del cocinero mantengan un tono uniforme en toda la receta.

#### Matriz comparativa y criterios de decisión: corrección de color IA

| Herramienta | Función IA principal | Ámbitos (*scopes*) | Control de piel | Ideal para |
| --- | --- | --- | --- | --- |
| **DaVinci Resolve** | *Auto Balance*, *Shot Match*, *Color Slice* | Profesionales y completos | Sobresaliente (*Vectorscope* + *Power Windows*) | Producción exigente y multicámara |
| **Premiere Pro** | *Auto Color*, *Color Match* (*Lumetri*) | Muy sólidos (*Lumetri Scopes*) | Muy bueno (*HSL Secondary*) | Cursos, corporativo y flujos rápidos |
| **CapCut** | *Auto Adjust*, *Color Match* básico | Limitados / ausentes en móvil | Filtros básicos | Reels ágiles en pantallas calibradas |
| **Descript** | Ajustes visuales básicos | No especializados | Básico | Ediciones habladas simples sin gradación compleja |

#### Análisis paso a paso en la práctica: igualación multicámara profesional

1. **Selecciona y corrige el plano maestro:** elige el ángulo principal mejor expuesto y neutraliza balance de blancos y exposición mirando *Waveform* y *RGB Parade*. Asegura que no haya pieles quemadas sobre `100` ni sombras empastadas sin detalle.
2. **Aplica *Color Match* / *Shot Match*:** pide a la IA igualar los planos secundarios respecto al plano maestro para acelerar el emparejamiento inicial entre cámaras distintas o cambios leves de luz.
3. **Ajusta manualmente las desviaciones:** revisa negros (*Lift*), medios (*Gamma*) y luces (*Gain*) para que ninguna cámara quede más lavada, azulada o contrastada que la otra.
4. **Verifica el vectorscopio de piel:** aísla brevemente el rostro del hablante y confirma que su vector descanse cerca de la línea diagonal de tono de piel sin caer en exceso de magenta o verde.
5. **Revisa el corte en secuencia:** reproduce `5 segundos` antes y después de cada cambio de cámara; si notas un salto de color, afina *Temperature* o *Tint* hasta volverlo imperceptible para la audiencia.

**Lista rápida de control visual:**
- Los objetos blancos y grises lucen neutros en todos los ángulos.
- La piel conserva textura natural y coincide entre cortes de la misma escena.
- Ningún *LUT* creativo se aplicó antes de completar la corrección primaria.

#### Reflexión guiada y autochequeo

¿Por qué aplicar un *LUT* cinematográfico al `100 %` directamente sobre clips sin corrección primaria suele arruinar los tonos de piel?

**Análisis guiado:** Los *LUTs* asumen una base balanceada y expuesta correctamente. Si el clip entra muy azul, subexpuesto o con cámaras desiguales, el *LUT* amplifica esos errores y desplaza la piel fuera de su línea natural en el vectorscopio. Siempre corrige primero exposición y balance, y luego dosifica el *LUT* (`40 %–70 %`).

#### 6. Errores frecuentes o confusiones

- **Confiar solo en una pantalla con brillo automático:** distorsiona la percepción real de contraste y saturación.
- **Usar *LUTs* para «arreglar» errores de cámara:** un *LUT* estiliza, no sustituye corrección primaria.
- **Saturar en exceso los tonos de piel:** vuelve artificial el rostro en pantallas OLED de teléfonos modernos.
- **Igualar cámaras solo al inicio del clip:** si la luz solar cambió durante la grabación, se necesitan fotogramas clave o correcciones por tramo.

#### 7. Resumen de ideas esenciales

- Separa siempre **corrección primaria** (balance y exposición) de **gradación creativa** (*LUT* y estilo).
- Apóyate en *Waveform*, *RGB Parade* y *Vectorscope* para complementar la IA.
- Usa *Color Match* como punto de partida rápido en multicámara y afina manualmente.
- Protege la línea de tono de piel como indicador principal de naturalidad.

---

### Lección 4.2: Recorte de fondo y rotoscopia inteligente sin pantalla verde (*Magic Mask* en DaVinci, *Auto Cutout* en CapCut, máscaras de seguimiento)

#### 1. Título

Recorte de fondo y rotoscopia inteligente sin pantalla verde: *Magic Mask*, *Auto Cutout* y máscaras de seguimiento.

#### 2. Objetivo

Separar sujetos del fondo sin pantalla verde usando rotoscopia asistida por IA y máscaras de seguimiento, refinando bordes, cabello y movimiento para evitar parpadeos o halos.

#### 3. Explicación conceptual completa

Tradicionalmente, aislar a una persona para colocar texto detrás de ella, cambiar el escenario o corregir solo su iluminación exigía grabar frente a una pantalla verde (*chroma key*) o trazar máscaras fotograma a fotograma durante horas. En 2026, la **segmentación semántica por IA** identifica siluetas humanas, prendas y objetos en movimiento en cuestión de segundos.

Existen dos enfoques complementarios:

- **Recorte completo de fondo (*Auto Cutout* / *Remove Background*):** elimina automáticamente todo el entorno alrededor de la persona. CapCut y utilidades sociales lo ejecutan con un clic; resulta muy eficaz en clips frontales bien iluminados, aunque sufre si la ropa tiene el mismo color que la pared.
- **Rotoscopia y máscaras de seguimiento (*Magic Mask* / *Roto Brush*):** en **DaVinci Resolve**, *Magic Mask* permite dibujar un simple trazo sobre la persona u objeto para que la IA lo rastree durante todo el clip generando un canal alfa editable. En **Premiere Pro**, las máscaras de seguimiento combinadas con *Ultra Key* o flujos de *Object Mask* permiten aislar áreas puntuales para aplicar efectos selectivos (texto detrás del sujeto, desenfoque de fondo o color localizado).

La calidad del recorte se decide siempre en los **bordes** (cabello suelto, dedos en movimiento rápido, hombros) y en la **coherencia lumínica** entre el sujeto recortado y el nuevo fondo.

#### 4. Desarrollo de los conceptos principales

- **Contraste figura-fondo:** cuanto más separado esté el sujeto de la pared (profundidad y diferencia tonal), más limpio será el borde generado por la IA.
- **Refinamiento de borde (*Feather*, *Choke* y *Denoise*):** suavizar ligeramente el contorno (`1–3 px`) y contraer `1 px` si aparece halo evita el aspecto de «calcomanía pegada».
- **Texto detrás del sujeto (*Depth Text*):** una de las aplicaciones más usadas en contenido educativo y *storytelling* en 2026; basta duplicar el clip en la pista superior, recortar al hablante y ubicar el título en la capa intermedia.
- **Coherencia con el fondo nuevo:** al sustituir un entorno, iguala dirección de luz, temperatura de color y un ligero desenfoque de profundidad en la capa trasera para integrar la escena.

| Escenario | Técnica recomendada | Herramienta ágil | Herramienta precisa | Riesgo principal |
| --- | --- | --- | --- | --- |
| Título detrás del presentador | Duplicar clip + recorte superior | CapCut (*Auto Cutout*) | DaVinci Resolve (*Magic Mask*) | Halo alrededor del cabello fino |
| Desenfoque sutil del fondo | Máscara invertida + *Gaussian Blur* | CapCut | DaVinci (*Magic Mask* + *Blur*) | Borde artificial en hombros |
| Cambio total de escenario | Recorte de sujeto + igualación de color | CapCut | DaVinci Resolve (*Fusion/Color*) | Diferencia de luz o temperatura |
| Corregir luz solo en el rostro | Máscara ovalada con seguimiento (*Tracking*) | — | Premiere Pro / DaVinci Resolve | Pérdida de seguimiento en giros rápidos |

#### 5. Ejemplo concreto

Para destacar el título de una lección en formato vertical `9:16`, duplicas el clip principal donde hablas sentado a un metro de la pared. Colocas el texto grande **«3 CLAVES DE AUDIO»** entre ambas capas y activas *Auto Cutout* en CapCut (o *Magic Mask* en DaVinci Resolve) sobre la copia superior. Al activar un suave *feather* de borde (`1.5 px`) y verificar fotograma a fotograma cuando levantas la mano, tus hombros y cabeza cubren parcialmente el título creando profundidad editorial limpia.

#### Profundización aplicada: serie de cápsulas médicas en consultorio de Lima

Una clínica dental en Lima graba cápsulas educativas rápidas en un consultorio pequeño sin espacio para instalar pantalla verde. El equipo desea colocar animaciones explicativas y titulares detrás del especialista para dinamizar los primeros cinco segundos de cada video.

Al probar *Auto Cutout* automático sobre una bata blanca frente a una pared clara, los hombros parpadeaban y desaparecían por momentos. La solución fue doble: en rodaje, encendieron una pequeña luz lateral cálida detrás del doctor para separar su silueta y pidieron usar filipina azul marino; en postproducción, usaron ***Magic Mask*** en DaVinci Resolve en modo *Better* con trazos de inclusión/exclusión en las mangas, refinando suavemente el borde. El resultado eliminó el parpadeo y logró una integración profesional sin tela verde.

#### Matriz comparativa y criterios de decisión: recorte y rotoscopia

| Herramienta | Función principal | Calidad en cabello / bordes | Uso de recursos | Mejor contexto |
| --- | --- | --- | --- | --- |
| **DaVinci Resolve** | *Magic Mask* (`Color` y `Fusion`) | Sobresaliente en modo *Better* | Alta demanda de GPU | Entregas pro, *depth text* y color selectivo |
| **CapCut** | *Auto Cutout* / *Custom Cutout* | Buena en planos frontales | Baja / optimizada | Reels y TikToks veloces |
| **Premiere Pro** | Máscaras de seguimiento y *effects* selectivos | Muy buena para formas y luz | Media | Resalte selectivo y flujos corporativos |
| **Descript** | Eliminación básica de fondo (*Green Screen* IA) | Funcional en estudio simple | Baja (procesamiento ágil) | Pódcasts en video y tutoriales directos |

#### Análisis paso a paso en la práctica: rotoscopia limpia sin parpadeo

1. **Verifica la toma antes de recortar:** comprueba si existe suficiente contraste entre ropa/cabello y fondo; si es un plano largo con movimiento brusco, limita el recorte solo a los segundos de impacto necesarios (`3–6 s`).
2. **Genera la máscara base con IA:** usa *Magic Mask* (trazos de inclusión en torso y cabeza) o *Auto Cutout* en la capa duplicada superior para aislar al hablante del entorno.
3. **Reproduce en cámara lenta revisando bordes:** inspecciona cuadros donde aparezcan dedos rápidos, huecos entre brazos y torso o parpadeo en el cabello fino.
4. **Refina contorno e integración:** aplica *feather* suave (`1–2 px`), ligera contracción si hay halo brillante e iguala temperatura, dirección de luz y desenfoque respecto al fondo nuevo.
5. **Renderiza caché si hay lentitud:** guarda caché inteligente o exporta la capa recortada con canal alfa para reproducir fluido durante el resto del montaje.

**Criterio práctico para no sobreusar la técnica:**
- Si el recorte parpadea incluso tras refinar bordes, suele verse más profesional suavizar el fondo original con desenfoque leve que forzar una sustitución artificial.

#### Reflexión guiada y autochequeo

¿Por qué un sujeto vestido de blanco frente a una pared blanca produce bordes parpadeantes en *Auto Cutout*, y cómo lo resuelves antes y durante la edición?

**Análisis guiado:** Los algoritmos de segmentación pierden referencia de luminancia y color cuando la figura se confunde con el fondo. Antes de editar, separa al sujeto de la pared, contrasta el vestuario o agrega luz de recorte; en edición, usa trazos de corrección manual (*Magic Mask* en modo *Better*) y limita el recorte a tramos estables.

#### 6. Errores frecuentes o confusiones

- **Abusar del recorte durante todo el video:** en piezas largas, un solo parpadeo distrae; resérvalo para ganchos visuales o planos clave.
- **Descuidar la iluminación al cambiar de fondo:** un sujeto con luz fría frontal sobre un atardecer cálido siempre luce falso.
- **Olvidar revisar movimientos de manos:** las extremidades rápidas generan desenfoque de movimiento (*motion blur*) difícil para la IA.
- **No limpiar el caché de seguimiento:** modificar la duración o velocidad del clip después de rastrear puede romper la máscara.

#### 7. Resumen de ideas esenciales

- El contraste entre sujeto y fondo multiplica la precisión de *Magic Mask* y *Auto Cutout*.
- Usa **texto detrás del sujeto** y desenfoque sutil para dar profundidad sin pantalla verde.
- Refina siempre bordes (*feather*, *choke*) e iguala luz/color respecto al fondo nuevo.
- Revisa cuadros con movimiento rápido de manos y cabello antes de exportar.

---

### Lección 4.3: Reencuadre automático `16:9 → 9:16` (*Auto Reframe* / *Smart Reframe*): seguimiento de rostro, corrección de cortes incómodos y márgenes móviles

#### 1. Título

Reencuadre automático `16:9 → 9:16`: *Auto Reframe*, *Smart Reframe*, seguimiento de rostro y márgenes móviles.

#### 2. Objetivo

Transformar videos horizontales (`16:9`) en piezas verticales (`9:16`) ágiles y naturales mediante seguimiento inteligente, corrigiendo recortes incómodos, saltos de cámara y márgenes de seguridad.

#### 3. Explicación conceptual completa

Hoy casi todo video horizontal nace con el objetivo paralelo de alimentar versiones verticales para Reels, TikTok y Shorts. Recortar simplemente el centro de una imagen `16:9` (`1920×1080`) para llevarla a `9:16` (`1080×1920`) descarta más de dos tercios del ancho visual, cortando con frecuencia a invitados sentados a los lados o alejando al hablante cuando se mueve.

El **reencuadre inteligente (*Auto Reframe* en Premiere Pro, *Smart Reframe* en DaVinci Resolve, *Auto Reframe* en CapCut)** emplea detección de rostros y objetos de interés para generar automáticamente fotogramas clave (*keyframes*) de posición horizontal (`X`), manteniendo al sujeto centrado dentro del marco vertical.

Sin embargo, el algoritmo no entiende la **intención narrativa**: ante dos personas dialogando puede saltar frenéticamente de un lado a otro, o recortar una gráfica importante mostrada en pantalla. Por ello, **la IA hace el 80 % del seguimiento base y el editor corrige el 20 % final** mediante cortes limpios, pantallas divididas (*split screen*) o encuadres fijos.

#### 4. Desarrollo de los conceptos principales

- **Seguimiento facial y *Motion Preset*:** en Premiere Pro puedes elegir velocidad de seguimiento (*Slower Motion* para entrevistas estables, *Default* para vlogs y *Faster Motion* para deporte o acción).
- **Resolución y pérdida de nitidez:** al pasar de `1920×1080` (`16:9`) a un recorte vertical real (`608×1080` escalado a `1080×1920`), la imagen pierde detalle si no grabaste en **4K (`3840×2160`)**. Grabar en 4K permite obtener un `9:16` nítido sin *upscaling* agresivo.
- **Corrección de cortes incómodos:** nunca permitas que el recorte corte justo la barbilla, los ojos o las manos al señalar. Ajusta *aire superior* (*headroom*) y suaviza movimientos innecesarios.
- **Entrevistas de dos personas:** si ambos hablantes salen en un mismo plano horizontal abierto, conviene alternar manualmente cortes duros hacia quien habla o usar una composición **split screen vertical** (arriba/abajo) en lugar de perseguirlos con cámara mareante.

| Tipo de escena `16:9` | Estrategia ideal hacia `9:16` | Ajuste clave | Cuándo intervenir manualmente |
| --- | --- | --- | --- |
| Presentador solo al centro | *Auto Reframe* (*Slower Motion*) | Desactivar seguimiento nervioso | Cuando gesticula o muestra un objeto lateral |
| Entrevista de dos personas | Corte duro por hablante o *split screen* | Desactivar *pan* automático continuo | En réplicas rápidas o risas simultáneas |
| Tutorial con pantalla compartida | Composición superior (pantalla) + inferior (rostro) | No recortar texto lateral | Siempre que haya menús o cifras pequeñas |
| Acción o deporte | *Auto Reframe* (*Faster Motion*) | Dejar margen hacia dirección de movimiento | Al cambiar bruscamente de plano |

#### 5. Ejemplo concreto

Conviertes un pódcast horizontal de `4K` (`3840×2160`) en un clip vertical de `50 segundos` para Shorts. Al ejecutar *Auto Reframe* en Premiere Pro en modo *Default*, el seguimiento funciona bien cuando habla el anfitrión, pero marea al saltar hacia el invitado en respuestas cortas. Cambias a `Slower Motion` para el anfitrión, conviertes los intercambios rápidos en un **corte limpio fijo** sobre quien habla y desplazas el encuadre ligeramente hacia arriba para reservar espacio libre a los subtítulos dinámicos `9:16`.

#### Profundización aplicada: pódcast empresarial grabado en Buenos Aires

Un estudio de pódcasts en Buenos Aires graba episodios semanales de una hora en `16:9` con una sola cámara amplia que encuadra a dos socios frente a una mesa. El equipo genera clips diarios para Instagram Reels y LinkedIn. Al aplicar *Auto Reframe* de forma ciega, el encuadre oscilaba constantemente entre ambos invitados cada vez que alguno asentía con la cabeza, y el logotipo de la mesa aparecía partido a la mitad.

El equipo creó una plantilla híbrida en **DaVinci Resolve**: para monólogos largos usan *Smart Reframe* con seguimiento suavizado; para diálogos rápidos alternan dos encuadres fijos (`Cámara Virtual A` y `Cámara Virtual B`) cortando exactamente donde entra la voz, y en momentos de reacción simultánea aplican pantalla dividida vertical con una delgada línea separadora. Así, el espectador disfruta ritmo televisivo sin mareo visual.

#### Matriz comparativa y criterios de decisión: reencuadre inteligente

| Herramienta | Función IA | Control de *keyframes* | Mejor caso de uso | Precaución |
| --- | --- | --- | --- | --- |
| **Premiere Pro** | *Auto Reframe Sequence* | Total (*Overwrite generated path*) | Transformar secuencias completas `16:9 → 9:16` | Ajusta textos y gráficos tras reencuadrar |
| **DaVinci Resolve** | *Smart Reframe* | Total en inspector de *Position* | Clips de alta calidad y flujos multicámara | Verifica modo *Auto* vs. *Reference Point* |
| **CapCut** | *Auto Reframe* / *Camera Tracking* | Bueno y muy rápido | Cortes cortos directos a TikTok/Reels | Pérdida de flexibilidad en planos con dos personas |
| **Descript** | Reencuadre por layout y escenas | Simple mediante plantillas | Pódcasts en video y resúmenes rápidos | Menor precisión en escenas de acción rápida |

#### Análisis paso a paso en la práctica: conversión limpia `16:9 → 9:16`

1. **Duplica la secuencia original:** nunca apliques reencuadre destructivo sobre el proyecto maestro `16:9`, pues perderías la composición horizontal para YouTube o web.
2. **Aplica *Auto Reframe* / *Smart Reframe*:** crea el lienzo vertical (`1080×1920`) seleccionando `Slower Motion` para entrevistas estables, `Default` para vlogs o `Faster Motion` para acción.
3. **Revisa transiciones, ojos y *headroom*:** verifica que ningún corte parta el rostro, las manos con producto o las palabras clave de una gráfica lateral.
4. **Resuelve planos compartidos:** sustituye desplazamientos mareantes entre dos personas por cortes fijos por hablante o una composición *split screen* vertical clara y equilibrada.
5. **Reacomoda gráficos y subtítulos:** sitúa los textos dentro de las zonas seguras `9:16` (despejando `15 %` superior, `20–25 %` inferior y `15 %` derecho) y comprueba la vista previa en un teléfono real.

**Ventaja clave de grabar en 4K:**
- Desde `1080p` (`1920×1080`), el recorte vertical nativo se reduce a `608×1080` píxeles y pierde detalle al escalar; desde `4K` (`3840×2160`), el recorte vertical conserva `1215×2160` píxeles reales, manteniendo nitidez superior sin depender de *upscaling*.

#### Reflexión guiada y autochequeo

¿Por qué grabar tu video horizontal en **4K** hace una diferencia enorme cuando luego lo reencuadras automáticamente a `9:16` (`1080×1920`)?

**Análisis guiado:** Al recortar verticalmente un archivo `1080p` (`1920×1080`), el área útil horizontal mide apenas `608×1080` píxeles y debe estirarse para llenar `1080×1920`, perdiendo nitidez. Desde `4K` (`3840×2160`), el recorte vertical conserva **`1215×2160`** píxeles reales —más resolución nativa que Full HD— logrando un vertical impecable sin *upscaling* artificial.

#### 6. Errores frecuentes o confusiones

- **Mantener gráficos horizontales sin reescalar:** el texto original de `16:9` queda cortado por los lados en `9:16`.
- **Permitir que la IA salte entre dos caras por gestos pequeños:** genera sensación de cámara inestable.
- **No revisar el *headroom* (aire superior):** dejar demasiado techo vacío obliga a bajar al presentador justo detrás de los subtítulos.
- **Reencuadrar antes de limpiar cortes:** es mejor finalizar la edición narrativa y después convertir a vertical.

#### 7. Resumen de ideas esenciales

- Usa *Auto Reframe* / *Smart Reframe* como base rápida y corrige manualmente saltos y cortes incómodos.
- Prefiere grabar en **4K** si tu flujo `16:9` alimentará entregas verticales nítidas.
- En dos personas, prioriza cortes limpios por hablante o *split screen* sobre seguimiento mareante.
- Reubica siempre gráficos y subtítulos dentro de zonas seguras `9:16`.

---

### Lección 4.4: Mejora de resolución (*upscaling*), reducción de ruido visual y estabilización inteligente sin artefactos de sobre-procesamiento

#### 1. Título

Mejora de resolución (*upscaling*), reducción de ruido visual y estabilización inteligente sin artefactos de sobre-procesamiento.

#### 2. Objetivo

Rescatar material con baja resolución, ruido en poca luz o movimiento de cámara mediante *upscaling*, reducción de ruido y estabilización con IA manteniendo textura orgánica sin aspecto plástico ni efecto gelatina.

#### 3. Explicación conceptual completa

No siempre llega a la línea de tiempo el material ideal: clips antiguos de archivo en `720p`, entrevistas nocturnas con grano digital intenso o tomas grabadas caminando sin estabilizador físico. Las herramientas de restauración visual con IA en **DaVinci Resolve** (*Super Scale*, *Temporal/Spatial Noise Reduction*, *Camera Stabilization*), **Premiere Pro** (*Warp Stabilizer*, *Enhance* / complementos) y **CapCut** (*Image Enhancement*, *Stabilize*) permiten recuperar claridad útil.

Sin embargo, el **sobre-procesamiento visual** se nota tan rápido como una voz robótica:

- **Exceso de *upscaling* o nitidez (*sharpening*):** crea halos blancos en bordes, poros artificiales y un aspecto «ceroso» o de pintura digital.
- **Exceso de reducción de ruido (*denoise*):** borra la textura fina de piel, ropa y cabello, dejando rostros planos como muñecos de plástico.
- **Exceso de estabilización:** cuando la cámara tiembla con desenfoque de movimiento (*motion blur*) o *rolling shutter*, forzar la estabilización produce deformación en los bordes (**efecto gelatina**) y un recorte excesivo (*crop*) que reduce la resolución efectiva.

#### 4. Desarrollo de los conceptos principales

- ***Upscaling* inteligente (*Super Scale* / *Enhance*):** reconstruye detalle coherente al escalar `720p` o `1080p` hacia `4K`. En DaVinci Resolve, *Super Scale* (`2x`) ofrece mejores resultados con ajustes moderados de nitidez y reducción de ruido.
- **Reducción de ruido temporal vs. espacial:** la **temporal** compara fotogramas consecutivos y conserva mejor la textura real (ideal para estáticos y poca luz); la **espacial** suaviza cada cuadro individualmente y conviene usarla en dosis bajas (`5–15`) para evitar piel plástica.
- **Estabilización inteligente:** *Warp Stabilizer* en Premiere Pro funciona mejor con **Smoothness bajo (`5 %–15 %`)** en planos a mano que el `50 %` predeterminado. En planos con movimiento intencional suave, el modo *No Motion* solo debe aplicarse a tomas de trípode falsas.
- **Orden óptimo de restauración:** cuando un clip necesita varias mejoras, procesa primero **reducción de ruido suave**, después **estabilización** y al final ***upscaling* o nitidez sutil**.

| Defecto visual | Herramienta IA | Parámetro inicial seguro | Artefacto de exceso | Señal para detenerse |
| --- | --- | --- | --- | --- |
| Baja resolución (`720p` → `1080p/4K`) | *Super Scale* (DaVinci) / *Enhance* (CapCut) | `2x`, *Sharpness* bajo | Halos y rostros «pintados» | Cuando bordes lucen trazados a lápiz |
| Grano digital nocturno | *Noise Reduction* temporal + espacial leve | Temporal `2–3` cuadros, espacial suave | Piel plástica o estelas fantasma | Al desaparecer textura de tela o poros |
| Temblor al caminar | *Warp Stabilizer* / *Stabilize* | *Smoothness* `8 %–15 %` | Efecto gelatina o zoom excesivo | Cuando el *crop* supera `15 %–20 %` |
| *Rolling shutter* leve | Modo *Subspace Warp* o *Perspective* | Probar *Position, Scale, Rotation* primero | Ondulación en paredes y postes | Si el fondo respira o se deforma |

#### 5. Ejemplo concreto

Rescatas una toma nocturna de `1080p` grabada a pulso durante un evento. Al aplicar *Noise Reduction* agresivo al máximo, estabilización al `50 %` y nitidez extra, la escena pierde realismo: las caras se ven lisas y las paredes oscilan. Al ajustar *Noise Reduction* con prioridad temporal moderada, bajar *Warp Stabilizer* a `12 %` (cambiando el método a *Position, Scale, Rotation*) y añadir solo un toque de *sharpen* mínimo, la imagen recupera estabilidad, detalle y textura natural.

#### Profundización aplicada: cobertura documental de concierto cultural en Medellín

Un equipo pequeño en Medellín cubre un festival musical nocturno con cámara en mano. Los planos del escenario tienen `ISO` alto con ruido visible y vibraciones del público. Para la entrega en YouTube `4K`, aplican un flujo controlado en **DaVinci Resolve**: primero ejecutan reducción de ruido **temporal** moderada (manteniendo grano muy sutil en las sombras para no perder atmósfera cinematográfica), luego estabilizan únicamente los tramos temblorosos limitando el recorte máximo al `12 %`, y finalmente escalan los clips clave de `1080p` a `4K` con *Super Scale* en perfil suave. El resultado conserva emoción de directo sin aspecto sintético.

#### Matriz comparativa y criterios de decisión: restauración visual IA

| Herramienta | *Upscaling* | Reducción de ruido | Estabilización | Mejor uso |
| --- | --- | --- | --- | --- |
| **DaVinci Resolve** | *Super Scale* (Studio) | Temporal + Espacial de referencia | Muy precisa y rápida | Documentales, cine digital y rescate pro |
| **Premiere Pro** | *Scale* estándar / flujos dedicados | Complementaria / efectos de limpieza | *Warp Stabilizer* muy flexible | Correcciones cotidianas y entregas corporativas |
| **CapCut** | *Image Enhancement* / *HD* rápido | Básica automática | *Stabilize* en un clic | Clips móviles rápidos para redes |
| **Descript** | Limitado | Limitada | Básica | Contenido hablado grabado en cámara fija |

#### Análisis paso a paso en la práctica: restauración sin artefactos

1. **Haz zoom al `100 %` antes de empezar:** evalúa grano real, enfoque óptico y bordes en tamaño nativo para saber exactamente qué necesita rescate y no sobre-corregir.
2. **Aplica reducción de ruido temporal primero:** limpia solo el parpadeo cromático molesto en sombras conservando una fina textura orgánica en piel, cabello y tela.
3. **Estabiliza con método conservador:** prueba *Position, Scale, Rotation* y *Smoothness* bajo (`8–15 %`) vigilando que el recorte (*crop*) no degrade nitidez ni ondule líneas verticales.
4. **Escala (*upscale*) con moderación:** usa `2x` cuando realmente sea necesario y evita sumar filtros adicionales de nitidez si ya aparecen halos blancos en bordes contrastados.
5. **Compara en pantalla completa:** reproduce `10 segundos` en movimiento real alternando antes/después; si el clip luce «plástico» o gelatinoso, retrocede la intensidad un `20 %` hasta recuperar naturalidad.

**Señales inequívocas de sobre-procesamiento visual:**
- Rostros demasiado lisos sin poros ni textura real (exceso de *denoise* espacial).
- Halos claros alrededor de camisas, cabello o letreros (exceso de *sharpening*).
- Paredes o postes que «respiran» o se curvan al mover la cámara (exceso de estabilización).

#### Reflexión guiada y autochequeo

¿Por qué un exceso de *sharpening* y reducción de ruido espacial suele verse *peor* que dejar un poco de grano fino natural?

**Análisis guiado:** El ojo humano asocia un grano fino homogéneo con óptica real y cine. Al borrarlo por completo y acentuar artificialmente los bordes, el cerebro detecta un aspecto sintético y «ceroso» (*uncanny*). Conservar una ligera textura natural siempre resulta más creíble.

#### 6. Errores frecuentes o confusiones

- **Esperar que el *upscaling* enfoque un plano fuera de foco real:** la IA inventa bordes, pero no corrige un desenfoque óptico severo.
- **Usar *Warp Stabilizer* en `50 %` por defecto:** casi siempre recorta demasiado y genera ondulación en manos y fondos.
- **Apilar filtros de nitidez en cada capa:** multiplica halos blancos y ruido en la exportación final.
- **Evaluar solo en miniatura:** los artefactos de plástico y gelatina se notan en reproducción normal a pantalla completa.

#### 7. Resumen de ideas esenciales

- Orden ideal: **ruido temporal moderado → estabilización conservadora → *upscaling* / nitidez sutil**.
- Evita piel plástica, halos de enfoque y efecto gelatina respetando la textura real.
- Vigila el porcentaje de recorte (*crop*) al estabilizar para no sacrificar resolución.
- Audita siempre antes/después en movimiento real a pantalla completa.

---

### Cuadro comparativo de referencia

| Etapa visual | Criterio técnico clave | Opción ágil (`9:16`) | Opción pro (`16:9` / 4K) | Indicador de calidad |
| --- | --- | --- | --- | --- |
| **Color e igualación** | *Scopes* (`Waveform`, `RGB Parade`, `Vectorscope`), *Color Match* y piel natural | CapCut (*Auto Adjust*) | DaVinci Resolve / Premiere (*Lumetri*) | Cortes invisibles y piel sobre su línea |
| **Recorte y rotoscopia** | Contraste figura-fondo, borde suave (`1–2 px`) e integración de luz | CapCut (*Auto Cutout*) | DaVinci (*Magic Mask*) / Premiere | Sin parpadeo en cabello ni halo |
| **Reencuadre `16:9 → 9:16`** | *Auto/Smart Reframe*, fuente `4K` ideal y cortes limpios en 2 personas | CapCut (*Auto Reframe*) | Premiere (*Auto Reframe*) / DaVinci | Sujeto centrado sin mareo ni textos cortados |
| **Restauración IA** | Ruido temporal → estabilización baja → *upscale* suave | CapCut (*Stabilize / HD*) | DaVinci (*Super Scale / NR*) / Premiere | Detalle útil sin plástico ni gelatina |

#### Protocolo maestro de revisión visual antes de exportar

Antes de renderizar la entrega final, inspecciona la línea de tiempo con cuatro verificaciones concretas: (1) **saltos de color en cortes multicámara**, asegurando que ningún plano cambie bruscamente temperatura o saturación de piel; (2) **bordes de máscaras y rotoscopia** cuadro por cuadro durante movimientos de manos o cabeza para descartar parpadeos o halos brillantes; (3) **encuadre vertical en móvil** verificando aire superior (*headroom*), cortes limpios en diálogos y márgenes seguros sin textos amputados; y (4) **textura real en pantalla completa** confirmando que el ruido temporal, la estabilización y el *upscaling* no generen rostros plásticos ni efecto gelatina en paredes.

## E. Evaluación del módulo

### Pregunta 1
Al usar *Auto Color* en una entrevista multicámara, la cámara secundaria sigue viéndose ligeramente verdosa y la piel luce pálida. ¿Qué ámbito (*scope*) y ajuste confirman una corrección precisa?

- A) Subir saturación global al `200 %` guiándote solo por el brillo del monitor.
- B) Revisar *RGB Parade* para alinear canales neutros y verificar el *Vectorscope* para situar el rostro cerca de la línea de tono de piel.
- C) Aplicar un *LUT* cinematográfico al `100 %` sobre el clip verdoso.
- D) Convertir la cámara secundaria a `720p`.

**Respuesta correcta:** B

**Retroalimentación:** *RGB Parade* muestra objetivamente si existe exceso de rojo, verde o azul en zonas neutras, mientras que el *Vectorscope* confirma si la piel del hablante se ubica sobre la línea diagonal natural sin depender de una pantalla descalibrada.

### Pregunta 2
Un clip de *LUT* creativo aplicado directamente sobre metraje sin corregir produce rostros naranjas y sombras aplastadas. ¿Cuál es la secuencia correcta?

- A) Corrección primaria (exposición y balance) primero; luego *LUT* dosificado entre `40 %` y `70 %`.
- B) Aplicar dos *LUTs* opuestos al `100 %`.
- C) Activar *Auto Cutout* para equilibrar el color.
- D) Subir la temperatura `+50` antes de exportar.

**Respuesta correcta:** A

**Retroalimentación:** Un *LUT* creativo está diseñado para operar sobre una señal previamente equilibrada. Si se aplica sin corrección primaria, amplifica dominantes de color y errores de exposición, destruyendo la naturalidad del rostro y el detalle en sombras.

### Pregunta 3
En un consultorio sin pantalla verde, *Auto Cutout* parpadea en los hombros de un doctor con bata blanca frente a pared blanca. ¿Qué combinación resuelve mejor el problema?

- A) Subir la nitidez al máximo en CapCut.
- B) Reducir la resolución del video a `480p`.
- C) Activar *Warp Stabilizer* al `80 %`.
- D) Mejorar separación (vestuario contrastante o luz trasera) y usar rotoscopia precisa (*Magic Mask* en modo *Better*) con refinamiento de borde.

**Respuesta correcta:** D

**Retroalimentación:** La segmentación por IA necesita contraste claro entre figura y fondo para trazar bordes estables. Separar tonalmente al sujeto (vestuario o luz lateral) y combinarlo con trazos de refinamiento en *Magic Mask* elimina el parpadeo sin requerir tela verde.

### Pregunta 4
¿Cómo se logra el efecto editorial de **texto detrás del presentador** sin pantalla verde?

- A) Bajando la opacidad del video principal al `10 %`.
- B) Invirtiendo horizontalmente el subtítulo `.srt`.
- C) Duplicando el clip en una pista superior, aplicando recorte IA al hablante y ubicando el título en la capa intermedia.
- D) Aplicando *Color Match* sobre la tipografía.

**Respuesta correcta:** C

**Retroalimentación:** La técnica de *depth text* se construye mediante tres capas sincronizadas: el video original abajo, el título gráfico en medio y una copia del clip recortada con IA en la pista superior para que los hombros y la cabeza oculten parcialmente las letras.

### Pregunta 5
Al pasar un pódcast horizontal `16:9` de dos personas a `9:16`, *Auto Reframe* oscila sin parar entre ambos rostros. ¿Qué decisión mejora la experiencia?

- A) Alternar cortes fijos limpios por hablante o usar composición *split screen* vertical.
- B) Acelerar la pista de seguimiento al máximo.
- C) Dejar la cámara fija apuntando solo a la pared central.
- D) Quitar el audio del segundo invitado.

**Respuesta correcta:** A

**Retroalimentación:** El seguimiento automático no siempre distingue gestos secundarios de turnos reales de palabra. Sustituir desplazamientos nerviosos por cortes limpios hacia quien habla o una pantalla dividida vertical ofrece estabilidad y ritmo profesional.

### Pregunta 6
¿Por qué grabar el video horizontal en **4K** beneficia tanto al reencuadre automático `9:16`?

- A) Porque elimina automáticamente el ruido del micrófono.
- B) Porque los archivos ocupan menos memoria que `720p`.
- C) Porque bloquea las zonas seguras de TikTok.
- D) Porque el recorte vertical conserva `1215×2160` píxeles reales, superando Full HD sin perder nitidez.

**Respuesta correcta:** D

**Retroalimentación:** Al recortar verticalmente un clip `1080p` solo quedan `608×1080` píxeles que deben estirarse para llenar `1080×1920`, perdiendo definición. Desde una fuente `4K` (`3840×2160`) obtienes `1215×2160` píxeles nativos, preservando nitidez real sin *upscaling* agresivo.

### Pregunta 7
Al aplicar *Warp Stabilizer* con valor predeterminado `50 %` a una caminata a pulso, las paredes ondulan y se recorta demasiado la imagen. ¿Qué ajuste corrige el efecto gelatina?

- A) Subir *Smoothness* a `95 %`.
- B) Aplicar un *LUT* blanco y negro.
- C) Bajar *Smoothness* a `8 %–15 %` y probar el método *Position, Scale, Rotation* cuidando que el *crop* sea bajo.
- D) Repetir el estabilizador tres veces seguidas.

**Respuesta correcta:** C

**Retroalimentación:** El ajuste predeterminado del `50 %` suele resultar excesivo en planos a mano con *rolling shutter*. Reducir el suavizado (`8 %–15 %`) y emplear métodos rígidos (*Position, Scale, Rotation*) controla el temblor molesto sin deformar la arquitectura del fondo.

### Pregunta 8
¿Cuál es el orden más seguro cuando un clip requiere reducción de ruido, estabilización y *upscaling*?

- A) *Upscaling* agresivo → nitidez extra → ruido espacial.
- B) Reducción de ruido temporal moderada → estabilización conservadora → *upscaling* / nitidez sutil.
- C) Estabilización al `100 %` → *LUT* al `100 %` → *denoise*.
- D) Nitidez extrema primero para resaltar el grano antes de borrarlo.

**Respuesta correcta:** B

**Retroalimentación:** Limpiar primero el ruido temporal evita que los algoritmos de estabilización y escalado confundan grano digital con detalle real y terminen amplificando artefactos o generando bordes artificiales.

### Pregunta 9
Al aplicar *Noise Reduction* espacial al máximo sobre una entrevista nocturna, los rostros se ven lisos como plástico. ¿Qué ajuste devuelve naturalidad?

- A) Añadir más reducción espacial hasta `100 %`.
- B) Subir exposición `+3` puntos.
- C) Priorizar reducción **temporal** moderada y conservar una fina textura orgánica en piel y ropa.
- D) Cambiar el proyecto a `44.1 kHz`.

**Respuesta correcta:** C

**Retroalimentación:** La reducción temporal analiza la coherencia entre fotogramas consecutivos y conserva mejor la textura real de poros, cabello y telas. Usar reducción espacial en exceso alisa cada cuadro de manera artificial produciendo el aspecto plástico.

### Pregunta 10
Al revisar una toma rescatada con *upscaling* y *sharpening*, aparecen halos blancos marcados en los bordes de los objetos. ¿Qué indica?

- A) Sobre-procesamiento de nitidez; conviene reducir *Sharpness* hasta eliminar el halo preservando bordes naturales.
- B) Que el clip ya cumplió estándar `EBU R128`.
- C) Que el video se exportó correctamente en `4K`.
- D) Falta de *ducking* en la música.

**Respuesta correcta:** A

**Retroalimentación:** Los halos blancos alrededor de contornos contrastados son el síntoma más evidente de sobre-procesamiento de nitidez. Retroceder el deslizador de *Sharpness* devuelve un borde orgánico sin perder la sensación real de enfoque.

## F. Cierre

### Síntesis

En este módulo elevaste el acabado visual de tus producciones combinando criterios técnicos e IA: corrección de color guiada por ámbitos (*Waveform*, *RGB Parade*, *Vectorscope*), *Color Match* y tonos de piel consistentes; rotoscopia y recorte sin pantalla verde (*Magic Mask* y *Auto Cutout*); reencuadre inteligente `16:9 → 9:16` con control editorial de cortes y márgenes; y restauración visual (*upscaling*, ruido temporal y estabilización) evitando piel plástica, halos y efecto gelatina.

### Conceptos clave

- **Ámbitos y piel:** validación objetiva con *Waveform*, *RGB Parade* y *Vectorscope*.
- **Segmentación sin croma:** contraste figura-fondo, borde suave e integración lumínica.
- **Reencuadre híbrido:** *Auto/Smart Reframe* asistido por cortes limpios y fuente `4K`.
- **Restauración moderada:** ruido temporal → estabilización baja → *upscale* sutil.

### Qué debes dominar antes de avanzar

1. Igualar dos cámaras con *Color Match* verificando piel en el vectorscopio.
2. Recortar un sujeto sin pantalla verde cuidando cabello, manos y bordes.
3. Transformar un clip `16:9` en `9:16` sin cortes incómodos ni textos tapados.
4. Restaurar una toma nocturna o movida sin aspecto plástico ni efecto gelatina.

### Referencias bibliográficas verificadas

- Blackmagic Design. *DaVinci Resolve Training* (Color, *Magic Mask*, *Smart Reframe*, *Super Scale*): https://www.blackmagicdesign.com/products/davinciresolve/training
- Adobe. *Adobe Learn — Premiere Pro & Audio/Color* (*Lumetri*, *Color Match*, *Auto Reframe*, *Warp Stabilizer*): https://helpx.adobe.com/creative-cloud/tutorials-explore.html
- CapCut. *CapCut Official* (*Auto Cutout*, *Auto Reframe* y mejora visual): https://www.capcut.com/
- Descript. *Descript Help Center* (layouts, reencuadre y edición visual): https://help.descript.com/
- Audacity Team. *Audacity Reference Manual*: https://manual.audacityteam.org/
- W3C. *Web Accessibility Initiative (WAI) — Media Accessibility*: https://www.w3.org/WAI/media/av/
- Creative Commons. *About CC Licenses*: https://creativecommons.org/share-your-work/cclicenses/
