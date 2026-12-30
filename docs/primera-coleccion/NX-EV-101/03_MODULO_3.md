# AULEVORA — Academia Digital — PRIMERA COLECCIÓN ACADÉMICA

# MÓDULO 3: Audio Profesional y Subtítulos Automatizados con IA

**Curso:** Edición de Video con Ayuda de IA (`AU-EV-101`) | **Nivel:** AULEVORA Oficial | **Escuela:** AULEVORA Media & Production

## A. Identificación

- **Duración estimada:** 2 h
- **Enfoque:** 30 % teoría esencial / 70 % aplicación real (CapCut, DaVinci Resolve, Premiere Pro IA, Descript y Audacity).
- **Objetivo particular:** Aplicar limpieza vocal, mezcla normalizada, música adaptativa y subtítulos accesibles con IA para producir video digital claro, legal y listo para publicación multiplataforma.

### Resultados de aprendizaje

1. Diagnosticar ruido de fondo, reverberación y saturación para aplicar limpieza vocal con IA sin introducir artefactos metálicos ni timbre «robótico».
2. Configurar balance por capas, compresión suave, *ducking* automático y normalización real (`ITU-R BS.1770` / `EBU R128`: `-14`, `-16` o `-23 LUFS`, `-1.0 dBTP`, `48 kHz`).
3. Adaptar pistas musicales a la duración exacta mediante *auto-remix* con IA, verificando licencias comerciales seguras y permisos *Creative Commons*.
4. Crear, editar y estilizar subtítulos dinámicos en `9:16` y `16:9` con revisión ortográfica humana, zonas seguras y accesibilidad `W3C WAI`.

## B. Introducción

Una audiencia perdona una imagen ligeramente granulada o un encuadre modesto, pero abandona en segundos un video con audio estridente, cavernoso o ininteligible. En la producción audiovisual de 2026, el sonido sostiene la credibilidad narrativa y los subtítulos multiplican el alcance hacia quienes consumen contenido en silencio, en transporte público o con discapacidad auditiva.

Los motores de IA integrados en **CapCut**, **DaVinci Resolve** (Fairlight y *Voice Isolation*), **Premiere Pro** (*Enhance Speech*, *Auto-Ducking* y *Remix*), **Descript** (*Studio Sound*) y utilidades complementarias como **Audacity** automatizan tareas que antes exigían horas de ingeniería. Aun así, delegar el oído por completo produce voces metálicas, respiraciones mutiladas, música cortada a destiempo y subtítulos con errores en nombres propios o cifras. Con una proporción de **30 % teoría** y **70 % aplicación práctica**, este módulo te enseña qué problema acústico o normativo resuelve cada algoritmo, cómo calibrar su intensidad y cómo auditar el resultado final con estándares profesionales.

## C. Temas desarrollados

### Lección 3.1: Limpieza y mejora de voz con IA (reducción de ruido, eco de cuarto, aislamiento vocal y prevención del efecto «robótico»)

#### 1. Título

Limpieza y mejora de voz con IA: reducción de ruido, eco de cuarto, aislamiento vocal y prevención del efecto «robótico».

#### 2. Objetivo

Diagnosticar fallas frecuentes en diálogo grabado y calibrar herramientas de restauración vocal con IA para conservar naturalidad, calidez e inteligibilidad humana.

#### 3. Explicación conceptual completa

A diferencia de los filtros clásicos que recortan frecuencias fijas con un ecualizador o una compuerta de ruido, los modelos neuronales de restauración analizan el espectrograma en tiempo real para separar los patrones armónicos y formantes del habla humana de sonidos estacionarios (aire acondicionado, ventiladores, zumbido eléctrico) y eventos transitorios (tráfico, ladridos, sirenas, golpes de mesa).

Antes de activar cualquier efecto conviene distinguir tres defectos acústicos que suelen confundirse al editar:

- **Ruido estacionario o de piso:** murmullo continuo de baja o media energía, como un refrigerador, el motor de una computadora o el siseo del preamplificador de un micrófono económico.
- **Ruido no estacionario o intrusivo:** eventos irregulares que irrumpen en ciertas frecuencias del diálogo, como autos, conversaciones en cafeterías o el cliqueo de un teclado mecánico.
- **Reverberación o eco de cuarto (*reverb*):** reflexiones múltiples de la propia voz al rebotar en paredes duras, vidrios o pisos cerámicos. Al ser una copia retardada del habla y no un sonido ajeno, suprimirla al extremo suele provocar el típico timbre metálico o «robótico».

La regla de oro en postproducción asistida por IA es el **procesamiento moderado o paralelo**: calibrar entre `30 %` y `70 %` casi siempre supera al `100 %`. El oído humano necesita respiraciones suaves, consonantes sibilantes limpias y un leve «aire» de sala para percibir que la persona habla en un espacio real y no dentro de un tubo digital.

#### 4. Desarrollo de los conceptos principales

- **Aislamiento vocal (*Voice Isolation*):** separa diálogo de ruidos ambientales complejos. DaVinci Resolve lo ofrece de forma nativa en Fairlight (`0–100` en versión Studio) y Premiere Pro integra *Enhance Speech* en el panel *Essential Sound*.
- **Mejora vocal (*Speech Enhancement*):** además de suprimir ruido, reconstruye frecuencias faltantes para simular un micrófono de condensador en cabina (*Studio Sound* en Descript, *Enhance Speech* en Premiere Pro). Es muy útil con micrófonos de celulares o laptops, pero arriesgado al máximo en español si endurece eses (`s`, `c`, `z`) o deforma risas y respiraciones.
- **Reducción de reverberación (*De-reverb*):** atenúa la cola de eco de habitaciones sin tratamiento acústico. En CapCut se apoya en *Reduce Noise* y *Vocal Isolation*; en Audacity se combina perfil de ruido con ecualización sustractiva antes de pasar por modelos neuronales.
- **Prevención del efecto «robótico» o subacuático:** aparece cuando el modelo borra armónicos agudos, recorta sílabas átonas o genera un bombeo audible entre palabras. Se evita trabajando en capas, reduciendo *Mix Amount*, aplicando un filtro paso-alto previo y auditando tanto en audífonos cerrados como en altavoces pequeños.

| Defecto sonoro | Síntoma audible | Herramienta IA | Rango sugerido | Riesgo de exceso |
| --- | --- | --- | --- | --- |
| Zumbido constante | Murmullo continuo en pausas | *Reduce Noise* (CapCut) / perfil (Audacity) | `25 %–45 %` | Pérdida de brillo en agudos |
| Tráfico o cafetería | Fuentes externas sobre la voz | *Voice Isolation* (DaVinci Resolve) | `35 %–65 %` | Recorte de consonantes finales |
| Eco de cuarto vacío | Voz lejana o cavernosa | *Enhance Speech* (Premiere) / *Studio Sound* (Descript) | `40 %–60 %` | Timbre nasal o subacuático |
| Voz delgada de celular | Falta de cuerpo en medios | *Studio Sound* (Descript) + EQ suave | `50 %–70 %` | Síntesis extraña en risas |
| Golpes o oclusivas (`p`, `b`) | Picos bruscos graves | Filtro paso-alto `80–100 Hz` previo | `12 dB/oct` | El modelo no interpreta golpes secos |

#### 5. Ejemplo concreto

Imagina que grabas una cápsula educativa de dos minutos cerca de una ventana urbana. El video luce nítido, pero el micrófono de solapa captó el aire acondicionado y el paso de un autobús a los 42 segundos. Al activar *Enhance Speech* en Premiere Pro o *Studio Sound* en Descript al `100 %`, el autobús desaparece, pero la voz pierde calidez y las eses raspan. Al bajar la mezcla a `55 %`, insertar antes un filtro paso-alto en `85 Hz` y conservar un sutil tono de ambiente (*room tone*) en las pausas, el diálogo suena cercano, natural y creíble.

#### Profundización aplicada: entrevista en mercado público de Guadalajara

Un equipo de comunicación cultural produce un microdocumental gastronómico en un mercado de Guadalajara, Jalisco. Por premura, la entrevista a una cocinera se registró a metro y medio con micrófono direccional sobre cámara: se mezclan sartenes chisporroteando, pregones de locatarios, un radio lejano y el eco del techo de lámina. Eliminar todo al `100 %` con *Voice Isolation* genera dos fallas graves: primero, recorta las inhalaciones y micro-pausas emotivas de la entrevistada; segundo, crea un silencio irreal frente a una imagen visiblemente bulliciosa.

La solución profesional es duplicar la pista de diálogo: la principal va procesada con *Voice Isolation* al `55 %` y una pizca de `De-reverb`, mientras que por debajo se mezcla una copia de ambiente real atenuada a `-26 dB` con un corte suave entre `1 kHz` y `3 kHz`. De ese modo, cada palabra se comprende sin esfuerzo mientras el espectador sigue percibiendo la atmósfera auténtica del mercado.

#### Matriz comparativa y criterios de decisión: limpieza vocal

| Herramienta | Función IA | Control | Mejor uso | Limitación |
| --- | --- | --- | --- | --- |
| **CapCut** | *Reduce Noise* / *Vocal Isolation* | Básico por pista | Reels y TikToks ágiles | Menor control ante eco severo |
| **DaVinci Resolve** | *Voice Isolation* / *Dialogue Leveler* | `0–100` en tiempo real | Documental y YouTube largo | *Voice Isolation* requiere versión Studio |
| **Premiere Pro** | *Enhance Speech* | *Mix Amount* `0–10` | Cursos y clientes corporativos | Valores `8–10` endurecen sibilantes |
| **Descript** | *Studio Sound* | Porcentaje en nube | Pódcasts y tutoriales | Requiere internet para clips largos |
| **Audacity** | Perfil de ruido + plugins | Manual en dB y suavizado | Rescate puntual gratuito | Más lento con ruidos variables |

#### Análisis paso a paso en la práctica: rescate vocal sin artefactos

1. **Escucha diagnóstica sin efectos:** reproduce `20 segundos` representativos (incluyendo pausas, palabras con `s` y consonantes explosivas `p`/`b`) con audífonos cerrados para distinguir ruido constante, ruido intrusivo, eco de cuarto o distorsión por saturación (*clipping*).
2. **Limpieza preparatoria tradicional:** antes de invocar la IA, aplica un filtro paso-alto suave entre `80 Hz` y `100 Hz` (`12 dB/oct`) para eliminar vibraciones de mesa o aire, y retira manualmente clics aislados que puedan confundir al algoritmo.
3. **Aplicación escalonada del motor IA:** activa *Voice Isolation*, *Enhance Speech*, *Studio Sound* o *Reduce Noise* iniciando en `40 %` y aumenta en pasos de `10 %` hasta el punto exacto donde el ruido retrocede sin adelgazar el cuerpo natural de la voz.
4. **Prueba de comparación A/B a volumen igualado:** alterna rápidamente entre el audio original y el procesado (*bypass*). Si aparece un timbre metálico, nasal o cortes en finales de palabra, reduce el deslizador `15 %` de inmediato.
5. **Continuidad espacial y escucha cruzada:** si las pausas caen en un silencio digital muerto, añade un *room tone* real suave entre `-28 dB` y `-24 dB` y valida el resultado tanto en audífonos como en el altavoz pequeño de un teléfono celular.

**Lista rápida de verificación de campo (antes de avanzar a mezcla):**
- Las sílabas átonas y consonantes `s`, `f`, `t` suenan claras sin siseo artificial.
- Las respiraciones breves entre frases se conservan con naturalidad en lugar de cortarse abruptamente.
- No hay diferencia drástica de timbre entre tomas grabadas en la misma sesión.
- Se guardó una copia sin procesar de la pista original (*backup*) en caso de necesitar recalibrar el porcentaje.

#### Reflexión guiada y autochequeo

¿Por qué *Studio Sound* o *Enhance Speech* al `100 %` suele sonar peor que al `50 %` con *room tone* en una habitación con eco?

**Análisis guiado:** Al `100 %`, el algoritmo borra reflexiones, respiraciones y armónicos donde viven las fricativas del español (`s`, `f`, `z`), generando pausas muertas y timbre sintético. Al `50 %` preserva la organicidad vocal y el *room tone* sostiene la coherencia espacial.

#### 6. Errores frecuentes o confusiones

- **Esperar que la IA repare *clipping*:** una onda saturada sobre `0 dBFS` perdió información física; la IA no la reconstruye por completo.
- **Limpiar al máximo pistas ya limpias:** degrada agudos naturales innecesariamente.
- **Comprimir fuerte antes de limpiar:** levanta el piso de ruido y complica el aislamiento.
- **Evaluar solo en bocinas de laptop:** ocultan zumbidos graves y artefactos metálicos sutiles.

#### 7. Resumen de ideas esenciales

- Diagnostica si hay ruido estacionario, intrusivo o eco antes de elegir herramienta.
- Calibra la IA entre `30 %` y `70 %` y valida siempre en comparación A/B.
- Usa filtro paso-alto previo y conserva *room tone* sutil en las pausas.
- La IA no sustituye una captura limpia sin saturación.

---

### Lección 3.2: Balance de audio, compresión suave, *ducking* y normalización real (`ITU-R BS.1770` / `EBU R128`, `-14 LUFS` social vs. `-16/-23 LUFS`, `-1.0 dBTP`, `48 kHz`)

#### 1. Título

Balance de audio, compresión suave, *ducking* y normalización real según `ITU-R BS.1770` / `EBU R128`.

#### 2. Objetivo

Equilibrar diálogo, música y efectos aplicando compresión suave, *ducking* automático y normalización de sonoridad real (`LUFS`, `dBTP`, `48 kHz`) acorde al destino.

#### 3. Explicación conceptual completa

Una voz limpia todavía puede resultar incómoda si salta del susurro al grito y obliga al espectador a ajustar constantemente el volumen. Los medidores de pico (`dBFS`) no reflejan qué tan fuerte *percibe* el oído humano un audio: dos pistas con picos en `-2 dBFS` pueden sonar radicalmente distintas según su densidad dinámica. Por ello, la industria utiliza los estándares **ITU-R BS.1770** (algoritmo ponderado en curva K adaptado a la sensibilidad del oído) y **EBU R128**, expresados en **LUFS** (*Loudness Units relative to Full Scale*).

Tres parámetros definen una entrega profesional en 2026:

- **Sonoridad integrada (*Integrated LUFS*):** promedio percibido de principio a fin. El objetivo práctico es **`-14 LUFS`** para redes sociales y YouTube; **`-16 LUFS`** para pódcasts en video, cursos digitales y consumo móvil cercano; y **`-23 LUFS`** para televisión broadcast.
- **Pico real (*True Peak*, `dBTP`):** estima el pico analógico *entre* muestras digitales. Mantener un techo de **`-1.0 dBTP`** previene distorsión cuando plataformas recomprimen el archivo a códecs con pérdida como AAC o MP3.
- **Frecuencia de muestreo (`48 kHz`):** estándar audiovisual de video digital. Mezclar pistas musicales en `44.1 kHz` sin conformar correctamente puede causar artefactos sutiles o ligeros desfasajes de sincronía en piezas largas.

#### 4. Desarrollo de los conceptos principales

- **Jerarquía por capas:** como punto de partida antes de normalizar, la voz suele rondar entre `-12 dB` y `-6 dB`, los efectos de sonido (SFX) entre `-18 dB` y `-10 dB` y la cama musical bajo voz entre `-26 dB` y `-18 dB`.
- **Compresión suave para consistencia vocal:** una proporción moderada (`2:1` a `3:1`) con ataque medio (`15–30 ms`) y liberación natural (`80–150 ms`) nivela las sílabas más fuertes sin aplastar la expresión humana. *Dialogue Leveler* en DaVinci Resolve automatiza esta nivelación en tiempo real mediante IA.
- ***Ducking* automático con IA:** baja el volumen de la música en el instante exacto en que detecta diálogo y lo recupera en pausas o *B-roll* (*Auto-Ducking* en Premiere Pro, envolventes en CapCut, ajuste por rol en Descript).
- **Limitador *True Peak* en el bus maestro:** colocado al final de la cadena, asegura que ninguna risa, golpe o explosión musical cruce **`-1.0 dBTP`** antes de subir el archivo final.

| Canal de destino | Objetivo integrado | Techo *True Peak* | Muestreo | Música bajo voz |
| --- | --- | --- | --- | --- |
| YouTube, TikTok, Reels, Shorts | **`-14 LUFS`** | **`-1.0 dBTP`** | `48 kHz` | `-26` a `-20 dB` |
| Pódcasts y cursos en línea | **`-16 LUFS`** | **`-1.0 dBTP`** | `48 kHz` | `-28` a `-22 dB` |
| Televisión (*EBU R128*) | **`-23 LUFS`** | **`-1.0 dBTP`** | `48 kHz` | Según norma del canal |
| Anuncio web ruidoso | **`-14 LUFS`** | **`-1.0 dBTP`** | `48 kHz` | `-22` a `-16 dB` |

#### 5. Ejemplo concreto

En una reseña tecnológica de ocho minutos para YouTube, el cuerpo hablado promedia `-19 LUFS` mientras el *intro* musical golpea en `-8 LUFS`, obligando a la audiencia a bajar el volumen del celular. Al aplicar *Dialogue Leveler* en DaVinci Resolve, configurar *Auto-Ducking* de `-12 dB` con fundido suave y normalizar la exportación final a **`-14 LUFS` (`ITU-R BS.1770`)** con limitador **`-1.0 dBTP`**, el espectador escucha todo el video cómodo sin tocar nunca los botones de volumen.

#### Profundización aplicada: microlecciones educativas en Ciudad de México

Una institución educativa en Ciudad de México lanza una serie de 20 cápsulas con dos presentadores grabados en días distintos. Durante las pruebas piloto, los alumnos reportan voces demasiado bajas al reproducirlas en el metro y cierres musicales que sobresaltan al final de cada lección. El coordinador detecta dos errores de flujo: mediciones realizadas únicamente mirando el vúmetro de picos `dBFS` y pistas musicales descargadas en `44.1 kHz` sin conversión previa.

Al estandarizar una plantilla maestra en **`48 kHz`** con compresión suave `3:1`, *Auto-Ducking* anticipado (`400 ms`) y normalización de exportación a **`-16 LUFS`** y **`-1.0 dBTP`** para la plataforma de cursos, las 20 cápsulas adquieren una identidad sonora homogénea y profesional.

#### Matriz comparativa y criterios de decisión: control de nivel

| Herramienta | Medición `LUFS` / `dBTP` | *Ducking* IA | Compresión rápida | Recomendación |
| --- | --- | --- | --- | --- |
| **DaVinci Resolve** | Completa (`BS.1770` / `EBU R128`) | *Sidechain* + *Dialogue Leveler* | Excelente | Ideal para entregas certificadas |
| **Premiere Pro** | *Loudness Meter* + exportación | *Auto-Ducking* nativo | *Dynamics* / *Auto-Match* | Ágil para cursos y clientes |
| **CapCut** | Básica (*Normalize Loudness*) | Simple / manual | Básica | Auditar pico final externamente |
| **Descript** | Automática (`-14` / `-16 LUFS`) | Por rol de pista | Consistente | Óptimo para contenido hablado |
| **Audacity** | *Loudness Normalization* + *Limiter* | *Auto Duck* clásico | Estándar | Verificador gratuito confiable |

#### Análisis paso a paso en la práctica: mezcla y normalización real

1. **Unifica `48 kHz` desde la secuencia:** confirma que el proyecto, las pistas convertidas y la exportación final trabajen a **`48 kHz`** (`24-bit` durante la edición y `AAC 256–320 kbps` o `PCM` al exportar según destino).
2. **Nivela la voz en solitario antes de abrir música:** coloca las frases habladas de manera estable entre `-12 dB` y `-6 dB` en picos, igualando distintos presentadores o días de grabación para evitar saltos de energía.
3. **Aplica compresión suave o nivelación IA:** activa una proporción `2:1` a `3:1` (o *Dialogue Leveler* en DaVinci Resolve) ajustando el umbral para atenuar únicamente crestas fuertes (`3–6 dB` de reducción de ganancia) sin aplastar la expresión natural.
4. **Configura *ducking* musical con transiciones suaves:** etiqueta roles de *Diálogo* y *Música* (Premiere Pro) o usa *sidechain* / envolventes (DaVinci Resolve, CapCut) con una atenuación de `10–14 dB` y rampas anticipadas de `300–500 ms`.
5. **Mide y normaliza el bus maestro:** reproduce o audita el archivo exportado en un medidor **`ITU-R BS.1770` / `EBU R128`**, confirmando **`-14 LUFS`** para redes sociales y YouTube, **`-16 LUFS`** para formación y pódcasts, **`-23 LUFS`** para televisión y un techo estricto de **`-1.0 dBTP`**.

**Regla práctica de diagnóstico rápido al exportar:**
- Si la plataforma baja el volumen general y tu voz pierde frescura, revisa que no hayas superado `-14 LUFS` integrados.
- Si escuchas chasquidos leves tras subir el MP4, verifica el medidor *True Peak*: cualquier pico sobre `-1.0 dBTP` corre riesgo al recomprimir a AAC.
- Si el efecto de música bajando y subiendo distrae entre cada frase, alarga el tiempo de liberación (*release*) de tu *ducking*.

#### Reflexión guiada y autochequeo

Si exportas un Reel en `-8 LUFS` y `0.0 dBTP`, ¿qué ocurre en la plataforma y por qué conviene `-14 LUFS` / `-1.0 dBTP`?

**Análisis guiado:** La plataforma bajará el volumen igualando a los demás videos, pero tu audio quedará aplastado y fatigante. Además, `0.0 dBTP` puede generar distorsión al recomprimir a AAC. Entregar en `-14 LUFS` y `-1.0 dBTP` preserva pegada y limpieza.

#### 6. Errores frecuentes o confusiones

- **Confundir `dBFS` con `LUFS`:** picar en `-14 dBFS` deja la voz excesivamente baja.
- ***Ducking* sin rampa suave:** produce bombeo brusco entre respiraciones.
- **Exprimir el limitador:** aplasta la voz y fatiga el oído en audífonos.
- **Mezclar `44.1 kHz` y `48 kHz` sin conformar:** genera riesgo de artefactos o desfasaje largo.

#### 7. Resumen de ideas esenciales

- Evalúa con **`ITU-R BS.1770` / `EBU R128`**, no solo con picos `dBFS`.
- Entrega en **`-14 LUFS`** social, **`-16 LUFS`** educativo, **`-23 LUFS`** TV, **`-1.0 dBTP`** y **`48 kHz`**.
- Usa compresión `2:1–3:1` y *ducking* con transiciones suaves (`300–500 ms`).
- Audita siempre en audífonos y altavoz de teléfono.

---

### Lección 3.3: Selección y edición de música adaptativa con IA (*auto-remix*, ajuste de duración, licencias seguras y *Creative Commons*)

#### 1. Título

Selección y edición de música adaptativa con IA: *auto-remix*, ajuste de duración, licencias seguras y *Creative Commons*.

#### 2. Objetivo

Adaptar música a la duración exacta del montaje mediante *auto-remix* con IA y validar su legalidad con licencias comerciales seguras o *Creative Commons*.

#### 3. Explicación conceptual completa

Cortar una canción abruptamente a mitad del estribillo o aplicar un *fade out* eterno delata una edición descuidada. La música sostiene el ritmo emocional y debe resolver exactamente en el último fotograma. Las funciones de ***auto-remix* con IA** (*Remix Tool* en Premiere Pro, *Music Remixer* en DaVinci Resolve y *Beat Sync* en CapCut) analizan compases, percusión y frases armónicas para reensamblar una pista de tres minutos en `45 segundos` con un cierre musical real.

Sin embargo, el acabado técnico requiere respaldo legal. En 2026, los sistemas automatizados de huella acústica detectan música protegida en segundos, bloqueando o desmonetizando piezas aunque duren apenas unos instantes. Usar música famosa «por menos de cinco segundos» o «sin fines de lucro» es un mito frecuente. Por ello, todo editor debe distinguir bibliotecas comerciales *royalty-free* de las cuatro condiciones combinables de **Creative Commons**: **BY** (atribución obligatoria), **NC** (no comercial), **ND** (sin obras derivadas, **incompatible con *auto-remix* y recortes**) y **SA** (compartir igual).

#### 4. Desarrollo de los conceptos principales

- ***Auto-remix* por compás:** en Premiere Pro permite arrastrar el extremo del clip hasta la duración exacta ajustando *Segments* y *Stretch* para evitar saltos rítmicos.
- **Marcadores de ritmo (*Beat Markers*):** detectan automáticamente golpes de percusión para alinear cortes de *B-roll*, transiciones y textos con la energía musical.
- **Hueco espectral para voz:** atenuar `2–4 dB` entre `1 kHz` y `3 kHz` en la pista musical despeja el rango de claridad consonántica del locutor sin apagar la canción.
- **Licencias *Creative Commons*:** revisa siempre el permiso antes de editar; **`NC`** prohíbe uso comercial o monetizado y **`ND`** impide recortar o remezclar la obra.

| Licencia | Uso comercial | Permite *auto-remix* | Atribución | Precaución |
| --- | --- | --- | --- | --- |
| ***Royalty-free* (suscripción)** | Sí | Sí | Normalmente no | Archivar comprobante de licencia |
| **`CC BY`** | Sí | Sí | **Obligatoria** | Incluir crédito y enlace en descripción |
| **`CC BY-NC`** | **No** | Sí (sin fines comerciales) | Sí | Inválida para marcas o anuncios |
| **`CC BY-ND`** | Sí (si no es NC) | **No** | Sí | Conflicto directo con recorte/remix |
| **Copyright comercial** | **No** sin permiso | No | No sustituye licencia | Usar «pocos segundos» no protege |

#### 5. Ejemplo concreto

Para un video promocional de `52 segundos` de una cafetería, eliges una pista `CC BY 4.0` de `2:48`. Con *Remix Tool* en Premiere Pro la ajustas a `00:52:00`, verificas a oído la unión, bajas `-3 dB` en `2 kHz` bajo la voz del barista y agregas el crédito obligatorio en la descripción.

#### Profundización aplicada: campaña turística en Oaxaca

Una agencia en Oaxaca crea cinco Reels de `30 s` y un video web de `90 s` para un hotel boutique. Un editor junior pensaba reutilizar una canción del catálogo interno de Instagram también en la web oficial y pauta pagada. Compliance frena el lanzamiento porque las licencias de apps sociales suelen restringirse a su propia plataforma. El equipo migra a una pista *royalty-free* multiplataforma, hace una versión de `90 s` para web y genera adaptaciones exactas de `30 s` con *auto-remix*, archivando el certificado junto al proyecto.

#### Matriz comparativa y criterios de decisión: música adaptativa

| Herramienta | *Auto-remix* | *Beat Sync* | EQ para voz | Caso ideal |
| --- | --- | --- | --- | --- |
| **Premiere Pro** | Sobresaliente (*Remix Tool*) | Manual / marcadores | *Parametric EQ* preciso | Anuncios y duración estricta |
| **CapCut** | Rápido para clips cortos | Muy ágil automático | Básico | Reels y TikToks rítmicos |
| **DaVinci Resolve** | Sólido (*Music Remixer* Studio) | Marcadores precisos | Fairlight avanzado | Documental y multiplataforma |
| **Descript** | Envolvente manual | Limitada | Básica | Pódcasts y contenido hablado |

#### Análisis paso a paso en la práctica: adaptación musical legal y transparente

1. **Verifica la licencia antes de arrastrar el audio a la línea de tiempo:** confirma si la pieza se publicará en canal monetizado, sitio web propio o anuncio pagado. Descarta **`NC`** en proyectos comerciales y **`ND`** siempre que vayas a recortar o remezclar.
2. **Alinea el cierre armónico real:** coloca el acorde o golpe final de la canción exactamente en el último fotograma del video (o al entrar el logotipo de cierre) antes de decidir qué parte central comprimirá la IA.
3. **Ejecuta el *auto-remix* o ajuste por compases:** en Premiere Pro usa la herramienta *Remix* (`Stretch` / `Segments`); en CapCut o DaVinci Resolve apóyate en marcadores de compás y fundidos cruzados (*crossfades*) cortos sobre el primer tiempo del compás (`beat 1`).
4. **Audita la costura a ciegas:** cierra los ojos y escucha cinco segundos antes y cinco segundos después de cada unión generada por IA. Si notas un salto extraño de batería o armonía, desplaza el corte un compás completo o ajusta el margen de segmentos.
5. **Abre espacio espectral y archiva la evidencia legal:** atenúa `2–3 dB` en la banda media (`1.5–2.5 kHz`) bajo voz y guarda el PDF de licencia *royalty-free* o el texto exacto de atribución **`CC BY`** dentro de la misma carpeta del proyecto maestro.

**Qué debe incluir tu archivo de crédito `CC BY`:**
- Título exacto de la pista musical y nombre del autor o compositor.
- Tipo y versión de licencia (por ejemplo, `CC BY 4.0`) con su enlace oficial.
- Nota breve indicando si se realizó adaptación de duración (*auto-remix* / recorte).

#### Reflexión guiada y autochequeo

¿Puedes acortar una pista `Creative Commons BY-ND 4.0` de `3:20` a `0:45` usando *auto-remix* para un curso pagado?

**Análisis guiado:** No. La condición **`ND`** (*No Derivatives*) prohíbe alterar, recortar o remezclar la obra original. Aunque des crédito (`BY`), incumples la licencia; debes buscar `CC BY` o una pista *royalty-free* comercial.

#### 6. Errores frecuentes o confusiones

- **Omitir crédito en `CC BY`:** invalida el permiso legal.
- **Sacar música de catálogos de apps sociales a sitios web o pauta externa.**
- **Aceptar el primer corte de *auto-remix* sin escucharlo.**
- **Subir la música sobre el llamado a la acción final.**

#### 7. Resumen de ideas esenciales

- Usa *auto-remix* por compases para finales naturales.
- Valida **`BY`**, **`NC`** y **`ND`** en *Creative Commons* antes de editar.
- Archiva comprobantes comerciales en la carpeta del proyecto.
- Abre espacio en `1–3 kHz` para priorizar la inteligibilidad vocal.

---

### Lección 3.4: Subtítulos dinámicos automatizados, revisión ortográfica humana, zonas seguras `9:16` / `16:9` y accesibilidad `W3C WAI`

#### 1. Título

Subtítulos dinámicos automatizados, revisión ortográfica humana, zonas seguras `9:16` / `16:9` y accesibilidad `W3C WAI`.

#### 2. Objetivo

Generar y revisar subtítulos precisos asistidos por IA cumpliendo ortografía humana, legibilidad temporal, zonas seguras `9:16` / `16:9` y estándares `W3C WAI`.

#### 3. Explicación conceptual completa

Los subtítulos dejaron de ser un complemento para convertirse en una capa central de retención y accesibilidad. Conviene distinguir **subtítulos cerrados (`.srt` / `.vtt`)** de **subtítulos incrustados (*open captions*)**. Los cerrados pueden activarse, desactivarse, escalarse, leerse por lectores de pantalla e indexarse en buscadores; los incrustados garantizan estética fija en feeds verticales donde la mayoría reproduce videos inicialmente sin sonido.

Según **`W3C WAI`** (*Web Accessibility Initiative*), los subtítulos accesibles deben ser **sincronizados, equivalentes e inteligibles**, identificando hablantes cuando hay más de una voz y anotando sonidos relevantes para comprender la escena (por ejemplo, `[aplausos]`, `[música suave]`, `[puerta se cierra]`). Aunque **CapCut**, **Descript**, **Premiere Pro** y **DaVinci Resolve** aceleran notablemente la transcripción automática, ningún motor evita errores en modismos latinoamericanos, marcas, siglas o cifras: **la revisión ortográfica y de ritmo humana es obligatoria**.

#### 4. Desarrollo de los conceptos principales

- **Longitud y velocidad legibles:** máximo **`2` líneas** (`32–42` caracteres por línea en `16:9`; `1–4` palabras por golpe dinámico en `9:16`), ritmo cómodo de **`14–20 CPS`** (caracteres por segundo) y duración mínima cercana a `1.0 s` para evitar parpadeos.
- **Zonas seguras (*safe zones*):**
  - En **`9:16` (1080×1920):** despeja el **`15 %` superior** (pestañas y búsqueda), el **`20–25 %` inferior** (usuario, descripción y audio) y el **`15 %` derecho** (botones de interacción de TikTok, Reels y Shorts).
  - En **`16:9` (1920×1080):** respeta un margen mínimo de **`5–10 %`** en los bordes para controles de reproductores web y barras de progreso.
- **Contraste `W3C WAI`:** emplea contorno oscuro moderado, sombra suave o caja semitransparente (`60–80 %` de opacidad) para que el texto siga siendo legible sobre camisas claras, cielos o cambios rápidos de plano.

| Formato | Tipo ideal | Posición segura | Longitud | Entrega |
| --- | --- | --- | --- | --- |
| Vertical `9:16` | Dinámicos (*open*) | Tercio medio-inferior (sobre el `25 %` inferior) | `1–4` palabras o `2` líneas cortas | `.mp4` + `.srt` opcional |
| Horizontal `16:9` | Cerrados (*closed*) | Sobre el `10 %` inferior | Máx. `2` líneas (`32–42` car.) | `.srt` / `.vtt` |
| Cursos / LMS | Cerrados + transcripción | Sin cubrir diapositivas ni zócalos | Puntuación y etiquetas sonoras | `.vtt` / `.srt` + texto |
| Entrevista múltiple | Cerrados diferenciados | Zona estable con etiqueta de hablante | Un hablante por bloque | `.srt` / `.vtt` |

#### 5. Ejemplo concreto

En un tutorial de tres minutos, la IA transcribe *«en la vinci risolf»* en vez de **DaVinci Resolve** y omite `¿` y `¡`. El editor corrige marcas, equilibra saltos por sentido, sube el subtítulo `280 px` en `9:16` para librar la interfaz de Reels y exporta un `.srt` limpio para YouTube.

#### Profundización aplicada: microcurso financiero en Bogotá

Una educadora financiera de Bogotá publica simultáneamente en YouTube (`16:9`) y TikTok/Reels (`9:16`). Los subtítulos de CapCut fallaban en cifras (*«14 % efectivo anual»*) y en móvil quedaban tapados por el usuario. Adoptó un flujo doble: depura el guion en **Descript** con revisión ortográfica humana, exporta **`.srt` / `.vtt`** bajo criterios **`W3C WAI`** para YouTube/curso y coloca subtítulos `9:16` de alto contraste despejando el `25 %` inferior y `15 %` derecho.

#### Matriz comparativa y criterios de decisión: subtítulos IA

| Herramienta | Precisión en español | Edición de texto | Estilos `9:16` | Exportación `.srt` / `.vtt` |
| --- | --- | --- | --- | --- |
| **CapCut** | Alta en habla ágil | Buena en clips cortos | Sobresaliente | `.srt` (según plan) |
| **Descript** | Muy alta en tecnicismos | Excelente (tipo documento) | Limpia y funcional | `.srt` y `.vtt` |
| **Premiere Pro** | Muy alta (*local*) | Muy sólida con estilos | Buena vía *Graphics* | `.srt` y `.vtt` |
| **DaVinci Resolve** | Alta (Studio) | Sólida en línea de tiempo | Personalizable (*Text+*) | `.srt` nativo |

#### Análisis paso a paso en la práctica: subtítulos precisos y accesibles

1. **Transcribe sobre la pista de diálogo ya limpia:** selecciona `Español` (y la variante regional más cercana cuando esté disponible). Una voz libre de ruido y eco reduce drásticamente los fallos de reconocimiento automático.
2. **Realiza una pasada obligatoria de revisión ortográfica humana:** verifica nombres propios, marcas comerciales, siglas técnicas, cifras monetarias, porcentajes, tildes y signos de apertura (`¿`, `¡`), ya que un solo error erosiona la autoridad del contenido.
3. **Ajusta saltos de línea por sentido y velocidad:** evita separar artículos de sustantivos o preposiciones de su complemento; limita cada bloque a máximo `2` líneas y mantén una lectura fluida entre `14` y `20 CPS` con duración mínima de `1.0` segundo.
4. **Valida zonas seguras y contraste sobre plano real:** activa una plantilla de *safe zones* (`9:16` despejando `15 %` superior, `20–25 %` inferior y `15 %` derecho; `16:9` respetando `5–10 %` de margen) y añade sombra o caja semitransparente oscura para mantener legibilidad constante.
5. **Exporta el formato correcto por canal:** para web, YouTube y plataformas educativas entrega **`.srt` o `.vtt` cerrados** conforme a **`W3C WAI`** (incluyendo etiquetas de hablante y sonidos relevantes como `[aplausos]`); para feeds verticales incrusta el estilo dinámico y revísalo en pantalla real de teléfono antes de publicar.

**Control rápido de accesibilidad y legibilidad:**
- Si una persona ve el video en silencio total, ¿comprende el 100 % del mensaje y quién habla en cada momento?
- ¿El color del texto contrasta claramente tanto en escenas oscuras como en escenas luminosas?
- ¿Hay algún botón de *Me gusta*, usuario o barra de progreso tapando una palabra importante?

#### Reflexión guiada y autochequeo

¿Por qué en YouTube un subtítulo «quemado» sin `.srt` o `.vtt` es menos accesible según `W3C WAI`?

**Análisis guiado:** Porque forma parte de los píxeles: no se puede escalar, ajustar contraste, leer con lectores de pantalla ni buscar por texto. En web y educación prioriza siempre subtítulos cerrados.

#### 6. Errores frecuentes o confusiones

- **Publicar sin revisión humana:** un error en precios o nombres destruye credibilidad.
- **Animar en exceso tutoriales largos:** genera fatiga visual severa.
- **Invadir la interfaz en `9:16`:** la descripción y los iconos tapan el texto.
- **Texto blanco sin refuerzo:** desaparece sobre fondos claros.

#### 7. Resumen de ideas esenciales

- Combina transcripción automática con revisión ortográfica humana obligatoria.
- Respeta zonas seguras: despeja `20–25 %` inferior y `15 %` derecho en `9:16`, y `5–10 %` en `16:9`.
- Mantén máximo `2` líneas, ritmo cómodo y alto contraste.
- Prioriza **`.srt` / `.vtt`** en web y educación conforme a **`W3C WAI`**.

---

### Cuadro comparativo de referencia

| Etapa | Estándar clave | Opción ágil (`9:16`) | Opción pro (`16:9`) | Indicador de calidad |
| --- | --- | --- | --- | --- |
| **Limpieza vocal** | Mezcla `30 %–70 %`, filtro previo y *room tone* | CapCut / Descript | DaVinci Resolve / Premiere Pro | Voz cálida sin artefacto metálico |
| **Mezcla y `LUFS`** | `ITU-R BS.1770` / `EBU R128`, `-14/-16/-23 LUFS`, `-1.0 dBTP`, `48 kHz` | Descript / CapCut | Fairlight / *Loudness Meter* | Volumen estable sin saturación |
| **Música adaptativa** | *Auto-remix* por compás, `CC BY` vs. evitar `NC`/`ND` | CapCut (*Beat Sync*) | Premiere (*Remix*) / DaVinci | Final natural y licencia archivada |
| **Subtítulos** | `2` líneas, zonas seguras `9:16`/`16:9`, `.srt`/`.vtt` (`W3C WAI`) | CapCut / Descript | Premiere Pro / DaVinci | `0` errores y `100 %` legibles |

#### Protocolo maestro de control de calidad antes de exportar

Reproduce el video completo una última vez aplicando esta secuencia breve de cuatro filtros: (1) **audición a ojos cerrados** en audífonos cerrados para cazar chasquidos, zumbidos, uniones raras de música o cortes secos de respiración; (2) **prueba en altavoz de teléfono** a volumen medio para comprobar inteligibilidad del diálogo sobre la cama musical; (3) **lectura de medidores** confirmando `48 kHz`, `-14 LUFS` (social), `-16 LUFS` (educativo) o `-23 LUFS` (TV) y techo **`-1.0 dBTP`**; y (4) **revisión visual en silencio** leyendo únicamente los subtítulos dentro de sus zonas seguras para detectar faltas de ortografía, cifras incorrectas o elementos de interfaz superpuestos. Si una sola prueba falla, corrige antes de publicar.

## E. Evaluación del módulo

### Pregunta 1
Al aplicar *Enhance Speech* al `100 %` en una entrevista con eco, la voz suena metálica y nasal. ¿Cuál es la corrección adecuada?

- A) Aplicar un segundo aislador vocal al `100 %`.
- B) Subir el maestro `+6 dB` con compresión `10:1`.
- C) Bajar la mezcla a `40 %–60 %`, aplicar filtro paso-alto previo y validar en A/B conservando ambiente sutil.
- D) Convertir el audio a `22 kHz`.

**Respuesta correcta:** C

**Retroalimentación:** El timbre metálico o «robótico» aparece cuando el modelo neuronal intenta reconstruir una señal con mucha reverberación eliminando armónicos agudos, fricativas y respiraciones. Reducir el porcentaje de mezcla (`40 %–60 %`), limpiar subgraves previamente y comparar en A/B recupera la calidez natural sin perder inteligibilidad.

### Pregunta 2
Necesitas entregar clases educativas en web y clips promocionales en Reels/Shorts. ¿Qué parámetros de sonoridad y muestreo corresponden?

- A) `-23 LUFS` y `44.1 kHz` para redes; `-8 LUFS` para cursos.
- B) **`-14 LUFS`** para redes y **`-16 LUFS`** para cursos, ambos con **`-1.0 dBTP`** y **`48 kHz`**.
- C) `-14 dBFS` de pico sin medir `LUFS`.
- D) `-6 LUFS` en ambos destinos para destacar.

**Respuesta correcta:** B

**Retroalimentación:** Los estándares `ITU-R BS.1770` / `EBU R128` miden sonoridad percibida real y no picos aislados. Para redes sociales y YouTube el objetivo práctico es `-14 LUFS`; para formación y pódcasts en video se recomienda `-16 LUFS`. Mantener un techo de `-1.0 dBTP` protege contra distorsión al recomprimir a AAC y `48 kHz` asegura sincronía estable en video.

### Pregunta 3
¿Qué ajuste de *ducking* evita el «bombeo» molesto en la música bajo voz?

- A) Atenuación de `10–14 dB` con transiciones suaves de `300–500 ms`.
- B) Ataque y liberación de `10 ms` bajando `40 dB`.
- C) Eliminar música y subir voz a `0 dBFS`.
- D) Exportar en mono a igual nivel.

**Respuesta correcta:** A

**Retroalimentación:** Un *ducking* instantáneo (`10 ms`) con caídas extremas provoca un efecto de bombeo artificial entre cada respiración del hablante. Atenuar `10–14 dB` con rampas progresivas de `300–500 ms` antes y después de la voz cede espacio al diálogo de forma transparente.

### Pregunta 4
Un cliente pide usar una canción **`CC BY-NC-ND 4.0`** de `3 minutos` recortada a `45 s` para un anuncio pagado. ¿Por qué debes rechazarla?

- A) *Creative Commons* prohíbe archivos `.mp4`.
- B) **`BY`** exige pagar regalías por vista.
- C) Solo permite `15 segundos`.
- D) **`NC`** prohíbe uso comercial y **`ND`** impide recortar o aplicar *auto-remix*.

**Respuesta correcta:** D

**Retroalimentación:** La etiqueta `NC` (*Non-Commercial*) prohíbe cualquier uso promocional, monetizado o de marca, mientras que `ND` (*No Derivatives*) impide alterar, recortar o remezclar la obra original. Para un anuncio pagado que requiere ajuste de duración necesitas una licencia comercial *royalty-free* o una pista `CC BY` debidamente acreditada.

### Pregunta 5
Al usar *Remix* en Premiere Pro para acortar una pista, la unión suena forzada. ¿Qué haces?

- A) Poner un *fade out* al inicio.
- B) Acelerar el video entero `15 %`.
- C) Ajustar el control de segmentos o mover el corte un compás y validar a oído.
- D) Aplicar *Voice Isolation* a la música.

**Respuesta correcta:** C

**Retroalimentación:** El algoritmo de *auto-remix* estima automáticamente el punto de empalme, pero no siempre acierta cuando hay cambios abruptos de tonalidad o instrumentación. Ajustar el deslizador de segmentos o desplazar el corte un compás completo y escuchar sin mirar la pantalla asegura una transición natural.

### Pregunta 6
En una entrevista exterior el micrófono saturó sobre `0 dBFS` (*clipping*). ¿Qué puede lograr la IA?

- A) Reconstruir las ondas sin pérdida al `100 %`.
- B) Atenuar levemente el síntoma, pero no recuperar información física destruida.
- C) Eliminarlo solo normalizando a `-23 LUFS`.
- D) Corregirlo exportando en `.srt`.

**Respuesta correcta:** B

**Retroalimentación:** Cuando la señal digital sobrepasa `0 dBFS`, los picos quedan recortados de manera irreversible durante la captura. Aunque algunas herramientas de IA suavizan la aspereza percibida, ninguna recupera por completo la forma de onda original; por eso es vital controlar ganancia con margen suficiente al grabar.

### Pregunta 7
En un video vertical `9:16`, los alumnos no leen la segunda línea de subtítulos. ¿Cuál es la causa más común?

- A) Están dentro del `20–25 %` inferior cubierto por la interfaz de la plataforma.
- B) Se usaron solo `2` líneas.
- C) Exportar a `48 kHz` mueve la fuente.
- D) Faltó música a `-10 dB`.

**Respuesta correcta:** A

**Retroalimentación:** En TikTok, Instagram Reels y YouTube Shorts, la interfaz móvil cubre aproximadamente el `15 %` superior, el `20–25 %` inferior (usuario, descripción y audio) y el `15 %` derecho (botones de interacción). Situar los subtítulos en el tercio medio-inferior despejado garantiza legibilidad en cualquier dispositivo.

### Pregunta 8
¿Qué entrega de subtítulos cumple mejor con **`W3C WAI`** en un portal educativo `16:9`?

- A) Solo texto quemado pequeño.
- B) Borrador automático sin lectura.
- C) Imágenes `.png` fugaces.
- D) Subtítulos cerrados (`.srt` o `.vtt`) revisados manualmente, con hablantes y sonidos relevantes.

**Respuesta correcta:** D

**Retroalimentación:** Conforme a las pautas de accesibilidad multimedia `W3C WAI`, los archivos cerrados (`.srt` / `.vtt`) permiten escalar tipografía, ajustar contraste, ser interpretados por lectores de pantalla e indexarse en búsquedas. La revisión humana garantiza precisión en términos técnicos, cifras y puntuación.

### Pregunta 9
La música a `-20 dB` sigue estorbando la claridad del locutor. ¿Qué ajuste corrige el enmascaramiento?

- A) Subir la música `+4 dB` en `2 kHz`.
- B) Recortar `2–4 dB` en la banda media (`1–3 kHz`) de la música.
- C) Cortar todos los graves bajo `500 Hz`.
- D) Activar *Auto-Reframe*.

**Respuesta correcta:** B

**Retroalimentación:** La mayor parte de la claridad consonántica del habla reside entre `1 kHz` y `3 kHz`. Aplicar un recorte suave de `2–4 dB` en esa banda únicamente sobre la pista musical crea un hueco acústico que libera la voz mientras la canción conserva cuerpo y energía.

### Pregunta 10
Un compañero dice que usar `7 segundos` de una canción pop famosa no da problemas legales. ¿Qué criterio aplicas?

- A) Explicar que es un mito: los sistemas de huella acústica detectan fragmentos breves; usa música con licencia válida o `CC BY`.
- B) Aceptarlo; el límite es `30 segundos`.
- C) Subirla un semitono para evadir filtros.
- D) Quitar subtítulos para ocultar el audio.

**Respuesta correcta:** A

**Retroalimentación:** Los sistemas automatizados de huella acústica identifican fragmentos muy breves de música protegida en segundos, pudiendo generar reclamos, silenciamiento o desmonetización. Un flujo de trabajo profesional nunca intenta evadir permisos: emplea siempre música con licencia comercial documentada o `CC BY` correctamente acreditada.

## F. Cierre

### Síntesis

En este módulo transformaste el sonido y el texto en pantalla en pilares reales de calidad profesional. Aprendiste a diagnosticar ruido estacionario, intrusivo, eco y saturación para aplicar restauración vocal con IA sin destruir la textura humana; a estructurar mezclas equilibradas bajo los estándares **`ITU-R BS.1770` / `EBU R128`** (`-14 LUFS` social, `-16 LUFS` educativo, `-23 LUFS` broadcast, `-1.0 dBTP`, `48 kHz`); a adaptar pistas musicales con *auto-remix* respetando licencias comerciales y *Creative Commons*; y a producir subtítulos dinámicos y cerrados con revisión ortográfica humana, zonas seguras `9:16` / `16:9` y accesibilidad **`W3C WAI`**.

### Conceptos clave

- **Aislamiento vocal y *room tone*:** separación neuronal moderada (`30 %–70 %`) acompañada de ambiente sutil para evitar voz robótica o silencios muertos.
- **Sonoridad real (`LUFS` y `dBTP`):** medición perceptual (`ITU-R BS.1770` / `EBU R128`) que sustituye la lectura aislada de picos `dBFS`.
- ***Ducking* y espacio espectral:** atenuación automática de música bajo voz con rampas suaves (`300–500 ms`) y recorte de `2–4 dB` entre `1 kHz` y `3 kHz`.
- ***Auto-remix* y licencias *Creative Commons*:** reestructuración rítmica por compás y respeto estricto a condiciones **`BY`**, **`NC`**, **`ND`** y **`SA`**.
- **Zonas seguras y `W3C WAI`:** márgenes libres en `9:16` y `16:9`, contraste alto y prioridad a archivos `.srt` / `.vtt` accesibles.

### Qué debes dominar antes de avanzar

Antes de continuar al **Módulo 4 (Color, Efectos Visuales y Reencuadre Inteligente)**, asegúrate de poder:

1. Limpiar una pista de diálogo con ruido o eco evaluando en comparación A/B sin timbre metálico.
2. Normalizar una mezcla con voz y música verificando `LUFS`, `-1.0 dBTP` y `48 kHz` según el canal de destino.
3. Ajustar una canción con *auto-remix* validando su cierre armónico y archivando su comprobante de licencia.
4. Revisar manualmente subtítulos generados por IA cuidando ortografía, ritmo de lectura, contraste y márgenes seguros.

### Referencias bibliográficas verificadas

- Blackmagic Design. *DaVinci Resolve Training*: https://www.blackmagicdesign.com/products/davinciresolve/training
- Audacity Team. *Audacity Reference Manual*: https://manual.audacityteam.org/
- Adobe. *Adobe Learn — Premiere Pro & Audio/Color*: https://helpx.adobe.com/creative-cloud/tutorials-explore.html
- W3C. *Web Accessibility Initiative (WAI) — Media Accessibility*: https://www.w3.org/WAI/media/av/
- Creative Commons. *About CC Licenses*: https://creativecommons.org/share-your-work/cclicenses/
- Descript. *Descript Help Center*: https://help.descript.com/
- CapCut. *CapCut Official*: https://www.capcut.com/
