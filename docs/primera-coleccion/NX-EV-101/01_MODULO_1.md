# AULEVORA — Academia Digital — PRIMERA COLECCIÓN ACADÉMICA

# MÓDULO 1: Fundamentos de Edición Moderna y Flujo de Trabajo con IA

**Curso:** Edición de Video con Ayuda de IA (`AU-EV-101`) | **Nivel:** AULEVORA Oficial | **Escuela:** AULEVORA Media & Production

---

## A. Identificación

- **Duración estimada:** 2 horas (30 % teoría operativa y 70 % aplicación práctica en línea de tiempo).
- **Objetivo particular:** Estructurar proyectos audiovisuales modernos con nomenclatura profesional, proxies, edición basada en texto y plantillas de 2026 para reducir tiempos muertos y preparar cortes maestros sólidos.
- **Resultados de aprendizaje:**
  1. Organizar carpetas, metraje, audio y archivos proxy con una convención replicable en **DaVinci Resolve**, **Premiere Pro** y **CapCut**.
  2. Ejecutar cortes maestros (*rough cuts*) mediante edición basada en texto en **Descript** y **Premiere Pro (Text-Based Editing)**.
  3. Configurar la eliminación automática de silencios, muletillas y tomas falsas protegiendo respiraciones naturales y márgenes acústicos.
  4. Diseñar líneas de tiempo ordenadas por pistas funcionales y plantillas reutilizables para formatos `16:9` y `9:16`.

---

## B. Introducción

Editar video en 2026 no consiste en arrastrar clips al azar durante horas ni en recordar de memoria en qué carpeta quedó una toma válida. La diferencia entre un editor principiante que tarda tres jornadas en armar diez minutos de contenido y un editor profesional que entrega cortes limpios en una tarde está en su **arquitectura de flujo de trabajo**. Con inteligencia artificial, esa disciplina pesa el doble: un motor de transcripción, detección de silencios o indexación visual multiplica el orden que recibe, pero también multiplica el caos cuando el material llega mal nombrado o con frecuencias de audio mezcladas.

Este módulo aplica **30 % teoría operativa y 70 % práctica real** con las herramientas clave de 2026: **CapCut** para agilidad vertical y subtítulos, **DaVinci Resolve** para estabilidad técnica y gestión de medios, **Premiere Pro** para edición basada en texto e IA integrada, y **Descript** para depuración verbal rápida sobre guion. Pasarás desde una carpeta raíz vacía hasta una línea de tiempo limpia, sin silencios innecesarios y empaquetada en una plantilla reusable.

No delegues tu criterio editorial a un botón automático. La IA resuelve tareas repetitivas de búsqueda, corte grueso y limpieza de pausas; tú conservas el control sobre la intención, las pausas humanas y la coherencia técnica del archivo final.

---

## C. Temas desarrollados

### Lección 1.1: Organización profesional de metraje, proxies, nomenclatura y carpetas antes de editar

#### 1. Título

Organización profesional de metraje, proxies, nomenclatura y carpetas antes de editar

#### 2. Objetivo

Implementar una arquitectura de carpetas, reglas de nomenclatura y archivos proxy que garanticen reproducción fluida, trazabilidad total y cero medios desconectados en proyectos con asistencia de IA.

#### 3. Explicación conceptual completa

Todo proyecto audiovisual empieza antes de abrir el editor. Si descargas tarjetas SD, grabaciones de pantalla y audio inalámbrico dentro de *Descargas*, comprometes la estabilidad del montaje. Programas como **DaVinci Resolve** y **Premiere Pro** no copian los archivos dentro del proyecto: solo crean referencias a su ruta en disco. Mover o renombrar un archivo fuera del programa rompe el vínculo y genera el aviso de *media offline*.

Una estructura profesional separa los activos por función: proyecto editable, material bruto (*footage*), audio, gráficos, proxies y exportaciones. Se complementa con una nomenclatura legible para humanos y motores de IA: evitar acentos, eñes, espacios múltiples o símbolos (`?`, `/`, `:`, `#`) previene errores entre Windows y macOS. Conviene usar guiones bajos, fechas `AAAAMMDD` y códigos claros de fuente (`CAM_A`, `CAM_B`, `VO`, `SCR`).

El segundo pilar técnico son los **proxies**. Muchas cámaras y teléfonos graban en 4K a 10 bits con códecs muy comprimidos (H.265/HEVC o *Long-GOP*) pensados para ahorrar tarjeta, no para editar varias pistas en tiempo real. Un proxy es una copia ligera (`720p` o `1080p`) en códec *intra-frame* (ProRes Proxy o DNxHR LB) vinculada al original. Editas con fluidez usando el proxy y, al exportar, el editor conmuta automáticamente al archivo original de máxima calidad.

#### 4. Desarrollo de los conceptos principales

- **Carpeta raíz única:** Todo el proyecto vive dentro de un contenedor con identificador único (`20260412_PODCAST_FINANZAS_EP14`), fácil de respaldar o migrar completo.
- **Espejo entre disco y *Bins*:** Las subcarpetas `01_PROYECTO` a `06_EXPORTACIONES` deben replicarse de forma idéntica dentro del editor.
- **Nomenclatura jerárquica:** Fecha, fuente y descriptor (`20260412_CAM_A_ENTREVISTA_001.MP4`) agilizan búsquedas, transcripción automática y sincronización.
- **Proxy vs. transcodificación:** La transcodificación sustituye el archivo principal por uno más pesado; el proxy es un gemelo liviano reversible sin tocar el maestro original.
- **Consistencia de `fps` y audio:** Registra si el material viene en `23.976`, `24`, `30` o `60 fps` y verifica que el audio esté en `48 kHz` (estándar de video).

| Subcarpeta estándar | Contenido permitido | Regla operativa clave | Uso en flujos con IA |
| :--- | :--- | :--- | :--- |
| `01_PROYECTO` | `.drp`, `.prproj`, autoguardados y notas | No guardar clips de video aquí | Metadatos y transcripciones cacheadas |
| `02_METRAJE` | `CAM_A`, `CAM_B`, `BROLL`, `PANTALLA` | Originales intocables (solo lectura) | Indexación visual y sincronización |
| `03_AUDIO` | `DIALOGO`, `MUSICA`, `SFX`, `VO` | Separar voces crudas de música | Aislamiento vocal y transcripción |
| `04_GRAFICOS` | Logos PNG, tipografías, *lower thirds* | Incluir licencias de fuentes | Inserción rápida de marca |
| `05_PROXIES` | Copias ligeras `720p`/`1080p` | Mantener vínculo exacto | Fluidez con subtítulos y efectos IA |
| `06_EXPORTACIONES` | `REVISION`, `MAESTROS`, `VERTICALES` | Versionar (`v01`, `v02`, `FINAL`) | Evita sobrescribir aprobaciones |

#### 5. Ejemplo concreto

Una creadora educativa graba una cápsula de doce minutos con iPhone en 4K H.265 (`30 fps`), cámara Sony como segundo ángulo (`23.976 fps`), captura de pantalla en OBS y micrófono inalámbrico con respaldo WAV a `48 kHz`. Si arrastra todo directo a **Premiere Pro** o **DaVinci Resolve**, la laptop traba la reproducción al analizar subtítulos o alternar ángulos. Al aplicar `01–06`, generar proxies ProRes Proxy `720p` solo para las dos cámaras principales, unificar los *bins* con los mismos nombres exactos y crear la secuencia maestra a `23.976 fps`, la reproducción se vuelve completamente fluida sin caídas de fotogramas y la sincronización automática por forma de onda empareja cada ángulo con el audio limpio en segundos.

Si además necesita entregar tres clips verticales en **CapCut**, no exporta el proyecto con música y subtítulos pegados; primero guarda un maestro limpio (*clean feed*) en `06_EXPORTACIONES/MAESTROS` para trabajar la versión `9:16` sin pérdida ni texto duplicado.

#### Profundización aplicada: agencia de pymes y podcasts en Monterrey

Una pequeña agencia en Monterrey atendía tres clientes de salud, servicios legales y finanzas, pero cada editor guardaba archivos en carpetas personales llamadas `Videos nuevos`, `Final_ahora_si` y `Respaldo escritorio`. Cuando un cliente pidió cambiar un teléfono y un aviso legal en un anuncio de cuatro meses atrás, el equipo perdió seis horas localizando el audio original y las tipografías porque **Premiere Pro** marcaba dieciocho vínculos rotos (*media offline*).

Al estandarizar la nomenclatura `AAAAMMDD_CLIENTE_PIEZA_TIPO_##` bajo carpetas `01–06` sincronizadas en SSD externos y respaldo automático en la nube, reabrir y ajustar campañas antiguas bajó a menos de diez minutos. También incorporaron una **hoja rápida de ingesta** (un archivo de texto dentro de `01_PROYECTO` con `fps`, resolución, ubicación del respaldo y nombre de quien copió la tarjeta) y acordaron exportar siempre una versión limpia (*clean feed* sin subtítulos ni música) en `06_EXPORTACIONES/MAESTROS` cuando derivan clips rápidos en **CapCut**. Con eso eliminaron la doble compresión y los errores al corregir piezas ya aprobadas.

#### Caso rápido de diagnóstico: disco lleno y proxies huérfanos

En producciones semanales es común llenar un SSD de 1 TB en pocas semanas. En lugar de borrar carpetas completas a ciegas, borra primero los archivos de `05_PROXIES` y los cachés de render de proyectos ya publicados y aprobados: ambos son regenerables a partir de `02_METRAJE`. Mantén siempre intactos `01_PROYECTO`, `02_METRAJE`, `03_AUDIO` y `06_EXPORTACIONES/MAESTROS` en tu disco de archivo o nube. Así recuperas hasta la mitad del espacio sin arriesgar un solo proyecto antiguo.

#### Regla práctica 3-2-1 para respaldos de producción

Antes de formatear cualquier tarjeta SD o cerrar la jornada de grabación, aplica una adaptación realista de la regla de respaldo: conserva **tres copias** de tus archivos originales (tarjeta o SSD de trabajo, disco externo de respaldo y nube), en **dos medios distintos** (por ejemplo SSD y disco mecánico o nube) y con **una copia fuera del lugar físico**. Cuando un disco falla a mitad de una entrega comercial, esta rutina marca la diferencia entre perder diez minutos recuperando archivos o perder el proyecto completo del cliente.

#### Matriz comparativa y criterios de decisión: gestión de proxies según herramienta

| Herramienta (2026) | Método de proxies | Cuándo activarlo | Ventaja principal | Riesgo si se omite |
| :--- | :--- | :--- | :--- | :--- |
| **DaVinci Resolve** | `Generate Proxy Media` (DNxHR LB / ProRes) | 4K 10-bit, multicámara o máscaras IA | Vinculación muy estable | Caída de FPS con subtítulos o color |
| **Premiere Pro** | `Create Proxies` vía Media Encoder | Equipos colaborativos o H.265 pesado | Alterna proxy/original en un clic | *Crashes* y renders lentos |
| **CapCut (Desktop)** | Activar `Proxy` en *Settings > Performance* | Clips 4K en laptops de gama media | Fluidez sin ajuste complejo | Congelamientos con efectos y texto |
| **Descript** | Optimización en la nube + copia local | Entrevistas largas (45–120 min) | Edición rápida en equipos básicos | Subidas lentas sin comprimir previo |

#### Análisis paso a paso en la práctica: preparación desde cero

1. **Crear raíz y subcarpetas:** Genera en tu SSD `20260503_AULEVORA_CAP01` con `01_PROYECTO` a `06_EXPORTACIONES` antes de copiar tarjetas.
2. **Copiar y renombrar por lotes:** Traslada los clips a `CAM_A`, `CAM_B` y `DIALOGO`. Aplica `FECHA_FUENTE_TEMA_001` sin espacios ni acentos.
3. **Duplicar respaldo:** Copia el material bruto a un segundo disco o nube antes de formatear tarjetas SD.
4. **Replicar *bins* e importar:** Crea en el editor los mismos *bins* (`02_METRAJE` a `04_GRAFICOS`) e importa cada lote en su carpeta.
5. **Generar proxies y revisar `fps`:** Convierte clips 4K/H.265 a `720p` en `05_PROXIES` y confirma que la secuencia coincida con tu cámara principal.

#### Reflexión guiada y autochequeo

**Pregunta:** Recibes una grabación en `60 fps` (teléfono), otra en `24 fps` (cámara principal) y audio de consola a `48 kHz`. ¿Qué decisión de organización y secuencia tomas antes de activar herramientas IA?

**Análisis guiado:** Separa ambos ángulos en `CAM_A_24FPS` y `CAM_B_60FPS`, y guarda el audio en `03_AUDIO/DIALOGO`. Configura la secuencia a `24 fps` y `48 kHz`, porque llevar `60` a `24` (o reservarlo para cámara lenta) es más limpio que forzar `24` a `60` duplicando fotogramas. Genera proxies antes de sincronizar para agilizar transcripción y forma de onda.

#### 6. Errores frecuentes o confusiones

- **Editar desde `Descargas` o `Escritorio`:** Cualquier limpieza o cambio de carpeta desconecta medio proyecto.
- **Dejar nombres repetidos (`C0001.MP4`):** Dos tarjetas con el mismo nombre provocan revinculaciones erróneas.
- **Creer que el proxy degrada la exportación:** El render final siempre usa el archivo original mientras siga vinculado.
- **Mezclar exportaciones en `02_METRAJE`:** Dificulta respaldos y confunde la indexación automática.

#### 7. Resumen de ideas esenciales

- Un flujo profesional empieza en disco con una carpeta raíz y subcarpetas `01–06`.
- La nomenclatura sin acentos, espacios ni símbolos protege la compatibilidad multiplataforma y con IA.
- Los proxies aportan velocidad en tiempo real sin sacrificar resolución final.
- Replicar la estructura en *bins* evita enlaces rotos y pérdidas de tiempo.

---

### Lección 1.2: Edición basada en texto (estilo Descript / Premiere Pro Text-Based Editing) para armar cortes maestros rápido

#### 1. Título

Edición basada en texto (estilo Descript / Premiere Pro Text-Based Editing) para armar cortes maestros rápido

#### 2. Objetivo

Construir cortes maestros coherentes usando transcripción sincronizada con la línea de tiempo para elegir ideas clave, eliminar desvíos y reordenar argumentos antes del pulido visual.

#### 3. Explicación conceptual completa

Tradicionalmente, el corte maestro (*rough cut*) era la fase más lenta: había que escuchar una hora de entrevista casi en tiempo real anotando marcas de tiempo. La **edición basada en texto** (*Text-Based Editing*), popularizada por **Descript** e integrada en **Premiere Pro** (además de flujos en **DaVinci Resolve Studio** y **CapCut**), convierte el diálogo en un documento editable vinculado milisegundo a milisegundo al video.

Borrar una oración en el panel de texto corta ese fragmento en la línea de tiempo y une los extremos. Mover un párrafo arriba reubica video y audio sincronizados al instante. Este método permite aplicar criterio de guionista: lees el discurso completo, localizas repeticiones y frases de alto valor, y armas el esqueleto narrativo en minutos.

Recuerda una regla crítica: **la transcripción es un mapa, no el territorio audiovisual**. Una frase brillante en texto puede tener mirada perdida o entonación plana. Por eso la edición basada en texto domina la estructura inicial, pero siempre se valida reproduciendo audio e imagen antes de cerrar el corte maestro.

#### 4. Desarrollo de los conceptos principales

- **Identificación de hablantes (*Speaker Diarization*):** Los motores de 2026 distinguen voces y permiten etiquetar `ENTREVISTADORA` e `INVITADO_1` para filtrar respuestas al instante.
- **Edición no destructiva:** Borrar texto solo crea puntos de edición (*in/out*) en la secuencia; el original sigue intacto y puedes restaurar palabras cuando lo necesites.
- **Búsqueda por palabras clave:** Localiza términos como `"error"`, `"precio"` o `"ejemplo"` en una hora de grabación en segundos.
- **Cotejo con guion o escaleta:** Comparar la transcripción con tus puntos objetivo muestra qué ideas salieron completas y qué vacíos cubrir con *B-roll*.
- **Exportación XML/EDL:** Armar el corte en **Descript** permite exportar la secuencia hacia **Premiere Pro** o **DaVinci Resolve** para terminar color y mezcla.

| Fase del corte maestro | Enfoque tradicional (onda) | Enfoque basado en texto (2026) | Beneficio editorial |
| :--- | :--- | :--- | :--- |
| **Revisión de bruto** | Escuchar a `1x` o `1.5x` | Lectura escaneando ideas clave | Ubica argumentos en minutos |
| **Eliminación de desvíos** | Buscar inicio/fin y cortar | Seleccionar párrafo y *Suprimir* | Continuidad lógica más clara |
| **Reordenar ideas** | Mover bloques multipista | Cortar y pegar texto vinculado | Prueba rápida de aperturas |
| **Extraer clips cortos** | Marcas manuales múltiples | Duplicar selección a secuencia | Reutilización ágil para `9:16` |

#### 5. Ejemplo concreto

Un equipo de comunicación graba un webinar de 48 minutos con dos especialistas sobre impuestos para freelancers para obtener dos salidas: un resumen de 9 minutos en YouTube y tres cápsulas de 60 segundos para formato vertical. Al transcribir en **Premiere Pro** o **Descript**, el motor distingue ambas voces con claridad y genera un documento navegable. En lugar de escuchar los 48 minutos tres veces, la editora lee el texto en diagonal, resalta en color verde las respuestas con ejemplos prácticos, borra fallos técnicos y saludos repetidos, y arma el esqueleto de YouTube en 25 minutos. Luego copia tres párrafos concretos con datos numéricos a secuencias `9:16` independientes para pasarlas al flujo de ritmo y subtítulos dinámicos.

#### Profundización aplicada: canal de tecnología y reseñas en Ciudad de México

Un canal independiente de reseñas de cámaras y micrófonos en Ciudad de México grababa 45 minutos sin teleprompter para editar un video final de 12 minutos. Al editar escuchando la onda por intuición tardaba dos noches completas quitando explicaciones repetidas donde describía la misma función del equipo tres veces con palabras distintas.

Al trasladar la fase de *rough cut* a **Descript** y terminar color y mezcla en **DaVinci Resolve**, cambió por completo su dinámica: graba un bloque continuo, transcribe en cinco minutos, lee cada sección para quedarse únicamente con la tercera toma (cuando la idea ya salió más clara, concreta y segura) y borra las dos anteriores de un solo movimiento. Luego exporta la secuencia en formato XML hacia **DaVinci Resolve** preservando todos los cortes en la línea de tiempo. El resultado redujo el tiempo de armado a la mitad y eliminó redundancias que antes desplomaban la retención a la mitad del video.

#### Checklist operativo antes de cerrar el corte maestro en texto

Antes de exportar el XML/EDL o pasar al montaje visual, verifica cuatro puntos: primero, que cada cambio de idea conserve una transición gramatical natural; segundo, que no hayas borrado respiraciones largas necesarias antes de una conclusión importante; tercero, que las cifras, marcas y nombres propios estén bien escritos para evitar arrastrar errores a los subtítulos; y cuarto, que las frases que quedaron cojas en cámara estén marcadas con una nota (`[CUBRIR CON B-ROLL]`) para resolverlas de inmediato en la etapa de ritmo.

#### Qué hacer cuando el hablante graba con teleprompter frente a conversación libre

Cuando trabajas con **teleprompter**, la transcripción automática sirve para detectar al instante qué líneas se repitieron por error y conservar siempre la última toma válida de cada párrafo. En cambio, en **conversación libre o podcast**, la transcripción se vuelve una herramienta editorial de curaduría: te ayuda a rescatar anécdotas aisladas, conectar una respuesta del minuto 32 con una pregunta del minuto 4 y recortar rodeos largos sin que la charla pierda espontaneidad. En ambos casos, trabaja siempre sobre una secuencia duplicada para poder restaurar frases completas si el cliente pide reincorporar un matiz.

#### Matriz comparativa y criterios de decisión: edición basada en texto

| Herramienta (2026) | Fortaleza en texto | Manejo de español | Integración de flujo | Limitación |
| :--- | :--- | :--- | :--- | :--- |
| **Descript** | Interfaz tipo procesador muy intuitiva | Excelente en varios acentos | Exporta XML/EDL y audio limpio | Color y composición limitados |
| **Premiere Pro** | `Text-Based Editing` nativo | Muy precisa con pausas/muletillas | Cero exportación intermedia | Exigente en equipos básicos |
| **DaVinci Resolve Studio** | Transcripción en *Cut/Edit Page* | Buena con paquete local | Flujo directo a *Color/Fairlight* | Edición por párrafo más sobria |
| **CapCut (Desktop)** | Recorte rápido por texto | Ágil en español neutro | Salta directo a subtítulos | Incómodo en multicámara larga |

#### Análisis paso a paso en la práctica: del bruto al corte maestro

1. **Generar y auditar la transcripción:** Usa el audio de diálogo principal en español y corrige errores en nombres propios o marcas.
2. **Etiquetar hablantes y duplicar secuencia:** Mantén intacta `SEQ_BRUTO_FULL` y edita sobre `SEQ_CORTE_MAESTRO_v01`.
3. **Podar por párrafos:** Elimina primero rodeos, arranques fallidos e interrupciones antes de pulir palabras sueltas.
4. **Reordenar argumento central:** Mueve la idea con mayor valor cerca del inicio como gancho provisional y verifica sentido gramatical.
5. **Revisión audiovisual obligatoria:** Reproduce el corte a `1.25x` o `1x` observando gestos, cortes bruscos y energía vocal.

#### Reflexión guiada y autochequeo

**Pregunta:** En **Premiere Pro** tienes dos párrafos similares: el primero es muy preciso pero trae una pausa incómoda; el segundo es menos técnico pero mucho más cálido. ¿Cuál conservas?

**Análisis guiado:** Reproduce ambos escuchando entonación y expresión facial. Si la pausa del primero se limpia fácil o se cubre con *B-roll*, su precisión suele ganar en tutoriales. En formatos testimoniales o de cercanía, la naturalidad y convicción del segundo conectan mejor con la audiencia.

#### 6. Errores frecuentes o confusiones

- **Decidir solo con ojos de lector:** Ironía, énfasis y emoción no se aprecian en texto plano.
- **No bloquear pistas ya colocadas:** Cortar por texto sin bloquear música o *B-roll* puede desfasar la secuencia.
- **Confundir corregir ortografía con editar audio:** Arreglar una palabra escrita mejora el subtítulo, pero **no** cambia lo pronunciado.
- **Pulir microcortes dentro del texto:** Los ajustes de `2–3` fotogramas y *J-cut/L-cut* van en la línea de tiempo visual.

#### 7. Resumen de ideas esenciales

- La edición basada en texto acelera el corte maestro tratando la voz como documento navegable.
- Duplicar la secuencia original antes de depurar garantiza un trabajo seguro y reversible.
- Validar con audio y video es obligatorio para confirmar energía, mirada y naturalidad.
- Exportar XML/EDL conecta la velocidad de **Descript** con la potencia de **DaVinci Resolve** o **Premiere Pro**.

---

### Lección 1.3: Eliminación automática de silencios, muletillas y tomas falsas sin cortar respiraciones naturales

#### 1. Título

Eliminación automática de silencios, muletillas y tomas falsas sin cortar respiraciones naturales

#### 2. Objetivo

Calibrar los umbrales de detección de silencios, muletillas y tomas falsas para automatizar la limpieza vocal preservando respiraciones humanas y musicalidad del habla.

#### 3. Explicación conceptual completa

El defecto más obvio de una edición descuidada con IA es el **efecto metralleta**: frases encadenadas sin aire, consonantes iniciales amputadas (`"uenos días"`) y finales en seco. Ocurre al ejecutar *Remove Silence* o *Remove Filler Words* con ajustes de fábrica sin considerar el ruido de sala (*room tone*) ni la cadencia real del orador.

Para automatizar sin sonar robótico debes calibrar tres parámetros acústicos: **umbral (*Threshold*)**, **duración mínima del silencio** y **margen de acolchado (*Padding*)**. El umbral define por debajo de qué nivel en dBFS se considera silencio (por ejemplo, `-40 dB`). Si es muy alto (`-22 dB`), amputa sílabas suaves. La duración mínima establece cuánto dura una pausa antes de cortarse (`0.45–0.70 s`). Y el *padding* protege milisegundos antes y después de cada frase (`60–120 ms`) para salvar ataques consonánticos y colas de voz.

Con las **muletillas** (*ehh, este, mmm, o sea*) y **tomas falsas**, conviene usar la IA en modo sugerencia primero: una vacilación breve antes de un dato difícil puede sonar auténtica, mientras que cuatro `"este..."` seguidos restan autoridad.

#### 4. Desarrollo de los conceptos principales

- **Umbral sobre el piso de ruido:** Mide un segundo de silencio real y coloca el umbral `6–10 dB` por encima del ruido ambiente.
- **Protección de respiraciones:** Una inhalación de `0.2–0.35 s` da naturalidad; fijar duración mínima en `0.5 s` o más elimina pausas muertas conservando aire.
- ***Padding* asimétrico:** El inicio requiere `40–70 ms` (consonantes `p, t, k`) y el final `80–140 ms` para que las vocales no mueran en seco.
- **Micro-*crossfades* de `2–4` fotogramas:** Un corte seco en tono de sala genera chasquidos (*clicks*); aplicar fundido cruzado suaviza todas las uniones.
- **Revisión de tomas falsas:** Valida visualmente que el detector no borre repeticiones retóricas hechas para dar énfasis.

| Parámetro | Podcast / charla (`16:9`) | Educativo / tutorial (`16:9`) | Vertical dinámico (`9:16`) | Riesgo de exceso |
| :--- | :--- | :--- | :--- | :--- |
| **Umbral (*Threshold*)** | `-42` a `-38 dB` | `-40` a `-35 dB` | `-36` a `-32 dB` | Amputa sílabas suaves |
| **Duración mínima** | `0.65` a `1.00 s` | `0.45` a `0.70 s` | `0.25` a `0.45 s` | Corta respiraciones y agota |
| ***Padding* inicial** | `80` a `120 ms` | `60` a `90 ms` | `40` a `60 ms` | Arranques bruscos |
| ***Padding* final** | `120` a `180 ms` | `90` a `130 ms` | `60` a `100 ms` | Vocales cortadas en seco |
| **Muletillas** | Selectiva | Frecuente (`eh`, `este`) | Agresiva con naturalidad | Ritmo artificial |

#### 5. Ejemplo concreto

Un abogado fiscalista graba un video explicativo de 15 minutos con micrófono de solapa en una oficina con aire acondicionado ligero cuyo ruido base oscila en `-50 dBFS`. Su voz promedio marca `-18 dBFS` y sus sílabas finales suaves caen hasta `-34 dBFS`. Al aplicar el *Auto Cut* predeterminado (`-28 dB`, `0.20 s`), desaparecen las `"s"` finales y respira con ansiedad. Al recalibrar el umbral a `-40 dB`, duración mínima a `0.50 s` y un *padding* asimétrico de `80 ms` al inicio y `120 ms` al final —más *crossfades* de `3` fotogramas en las uniones del diálogo—, la pieza baja a 11 minutos conservando una voz serena, confiable y completamente natural.

#### Profundización aplicada: productor de podcasts educativos en Guadalajara

En un estudio de podcast educativo en Guadalajara se graban entrevistas quincenales con dos invitados y una conductora. Con el auge de clips cortos en redes sociales, el equipo probó un perfil automático "Ultra Fast" para limpiar silencios en episodios completos de 55 minutos. Aunque recortaron 9 minutos de pausas en dos minutos de proceso, los comentarios en Spotify y YouTube señalaron que la conversación sonaba "acelerada", "nerviosa" y "como generada por un bot".

La solución fue crear **dos perfiles de limpieza distintos**: un perfil suave (`0.75 s`, `120 ms` de *padding*) para episodios largos en YouTube y audio, donde las ideas complejas exigen pausa reflexiva; y un perfil ágil (`0.35 s`, `60 ms` de *padding*) exclusivamente para clips verticales `9:16`. Además, desactivaron el borrado ciego de `"¿no?"` y `"o sea"` porque forman parte del estilo cercano de los invitados, limitando el borrado automático a pausas muertas y `"ehhh"` aislados.

#### Escucha de control de calidad en 60 segundos

Cuando termines la limpieza automática, cierra los ojos y escucha tres tramos clave de 20 segundos (inicio, mitad y conclusión) sin mirar la pantalla. Si detectas respiración cortada, aceleración incómoda o cambios de volumen entre un corte y otro, no borres todo el trabajo: simplemente abre el borde del clip (`trim`) dos o tres fotogramas hacia afuera o suaviza la unión con un fundido cruzado de audio. Este micro-chequeo de un minuto evita entregar una voz artificial que expulsa audiencia.

#### Diferencia entre limpieza de silencios y reducción de ruido con IA

Muchos editores principiantes confunden ambos procesos y los aplican en el orden equivocado. La **reducción de ruido o aislamiento vocal** (por ejemplo *Voice Isolation* en **DaVinci Resolve**, *Enhance Speech* en **Premiere Pro** o *Studio Sound* en **Descript**) limpia el sonido constante de fondo como aire acondicionado, tráfico o eco de sala. Conviene aplicarla **de forma moderada** antes de detectar silencios cuando el ambiente es muy ruidoso, para que el algoritmo diferencie con claridad la voz del ruido. Sin embargo, abusar de estos filtros genera una voz metálica o "bajo el agua"; escúchalos siempre en mezcla real y nunca al `100 %` si no es estrictamente necesario.

#### Matriz comparativa y criterios de decisión: limpieza automática

| Herramienta (2026) | Función específica | Control de *padding* y dB | *Crossfades* | Ideal para |
| :--- | :--- | :--- | :--- | :--- |
| **Premiere Pro** | *Filter Pauses / Filler Words* | Bueno (umbral y duración) | Lote (`Shift+D`) | Diálogos y entrevistas |
| **Descript** | *Remove Filler Words / Shorten Gaps* | Excelente (filtro selectivo) | Integrados | Podcasts y guion largo |
| **DaVinci Resolve** | *Strip Silence* (Fairlight) y plugins IA | Muy alto (ataque/liberación) | Control preciso | Mezcla profesional |
| **CapCut** | *Delete pauses / filler words* | Básico a intermedio | Simple | Clips rápidos `9:16` |

#### Análisis paso a paso en la práctica: calibración en 5 pasos

1. **Medir piso de ruido:** Observa el medidor dBFS en un silencio real; si hay zumbido fuerte, reduce ruido leve antes de detectar pausas.
2. **Probar en 60 segundos:** Valida los ajustes en un fragmento mixto antes de procesar toda la hora.
3. **Ajustar umbral, duración y *padding*:** Ubica el umbral `8–10 dB` arriba del ruido base y añade `60–120 ms` de respiro.
4. **Revisar sugerencias de muletillas:** Desmarca palabras con intención dramática o respiraciones clave.
5. **Aplicar micro-*crossfades*:** Añade `2–4` fotogramas de fundido cruzado en las uniones del diálogo para eliminar chasquidos.

#### Reflexión guiada y autochequeo

**Pregunta:** Tras limpiar silencios en un cuarto con eco ligero, cada corte genera un pequeño "golpe" del aire de fondo. ¿Qué dos acciones lo resuelven sin deshacer los cortes?

**Análisis guiado:** Primero aplica *crossfades* de `2–4` fotogramas en todas las uniones del diálogo. Segundo, coloca un colchón continuo de *room tone* (silencio real de esa misma sala en bucle suave) o música discreta (`-24` a `-30 dB`) en una pista inferior para evitar vacíos absolutos entre frases.

#### 6. Errores frecuentes o confusiones

- **Aplicar perfil `9:16` agresivo a un podcast largo:** Agota al oyente en pocos minutos.
- **Cortar pausas dramáticas:** El silencio breve antes de una revelación sostiene tensión.
- **Limpiar silencios con la música vinculada:** Destroza la continuidad musical.
- **Ignorar falsos positivos en español regional:** Revisa antes de borrar en bloque.

#### 7. Resumen de ideas esenciales

- Calibrar **umbral**, **duración mínima** y ***padding*** evita el efecto metralleta.
- Las respiraciones breves humanizan el discurso; las pausas vacías se eliminan.
- Prueba los parámetros en un minuto representativo antes de aplicarlos al proyecto entero.
- *Crossfades* de `2–4` fotogramas y *room tone* eliminan chasquidos y vacíos bruscos.

---

### Lección 1.4: Preparación de la línea de tiempo (*timeline*), pistas ordenadas y plantillas reutilizables para proyectos de 2026

#### 1. Título

Preparación de la línea de tiempo (*timeline*), pistas ordenadas y plantillas reutilizables para proyectos de 2026

#### 2. Objetivo

Diseñar líneas de tiempo modulares con contrato de pistas, códigos de color y plantillas protegidas para escalar producción con consistencia en 2026.

#### 3. Explicación conceptual completa

En una línea de tiempo desordenada —donde un logo convive con el *A-roll*, los subtítulos saltan entre pistas y la música cambia de renglón— cada revisión tarda el triple. En 2026, **cada pista cumple un contrato funcional fijo**: el video se apila de abajo hacia arriba (historia abajo, apoyos y texto arriba) y el audio por jerarquía (diálogo arriba, efectos en medio, música abajo).

Asignar **colores de clip** por tipo de activo permite diagnosticar la secuencia en un segundo: ves si falta *B-roll*, dónde entra un gráfico o cuándo termina la música. Convertir ese orden en una **plantilla reutilizable (*template*)** evita reconfigurar cada lunes resolución, `fps`, pistas, buses (`DX`, `SFX`, `MX`), zonas seguras (`9:16`) y estilos de subtítulos.

#### 4. Desarrollo de los conceptos principales

- **Pistas de video ordenadas:** `V1` *A-roll*, `V2` cámara B / *punch-in*, `V3` *B-roll* y capturas, `V4` gráficos y *lower thirds*, `V5` subtítulos, `V6` capas de ajuste o guías.
- **Pistas de audio y buses:** `A1–A3` diálogo y voz en off, `A4–A5` efectos (*SFX*), `A6–A7` música y *room tone*, enrutados a buses `DX`, `SFX` y `MX`.
- **Guías de zona segura (*Safe Zones*):** Plantilla translúcida (desactivada al exportar) que evita que botones de TikTok, Reels o Shorts tapen texto o rostros.
- **Subtítulos independientes:** Mantenerlos en su pista permite exportar un *clean feed* sin texto en segundos.
- **Niveles de referencia:** Diálogo en picos de `-12` a `-6 dB`; música bajo voz entre `-22` y `-30 dB`.

| Pista | Función | Color sugerido | Contenido | Regla clave |
| :--- | :--- | :--- | :--- | :--- |
| `V5 / T1` | Subtítulos | Amarillo | Texto sincronizado IA | Dentro de *safe zones* |
| `V4` | Gráficos | Morado | Logos, *lower thirds* | Tipografía de marca |
| `V3` | *B-roll* | Verde | Tomas recurso, capturas, IA | Coherencia visual |
| `V2` | Cámara B | Azul claro | Segundo ángulo / *punch-in* | Mismo eje y luz |
| `V1` | *A-roll* | Azul | Hablante principal | Columna vertebral |
| `A1–A3` | Diálogo / VO | Cian | Voces limpias | Prioridad de claridad |
| `A4–A5` | SFX | Naranja | *Whooshes*, *pops* | Apoyo sutil |
| `A6–A7` | Música / ambiente | Rosa | Pistas y *room tone* | *Ducking* bajo voz |

#### 5. Ejemplo concreto

Una consultora de marketing digital produce cuatro videos largos de YouTube y dieciséis cápsulas verticales al mes. Antes cada editor tardaba cerca de 40 minutos por pieza configurando pistas, importando el logo animado, buscando efectos de sonido, recreando la tipografía de subtítulos y verificando *safe zones*. Al crear `00_PLANTILLA_AULEVORA_2026` en **DaVinci Resolve** y su equivalente en **CapCut** con secuencias gemelas `16x9_MAESTRO` y `9x16_VERTICAL`, buses de audio precalibrados (`DX`, `SFX`, `MX`) y estilos guardados, el tiempo de arranque bajó de 40 minutos a menos de 3 minutos por proyecto.

#### Profundización aplicada: productora remota en Bogotá

Una productora remota con editores en Bogotá, Ciudad de México y Lima entregaba series semanales para una academia de idiomas. El cuello de botella surgía en los relevos: cuando un editor iniciaba el corte y otro terminaba color y subtítulos, cada quien nombraba secuencias `Secuencia 01` y mezclaba gráficos, logos y subtítulos en distintas pistas.

Al adoptar una **plantilla maestra compartida** (mismos *bins* `01–06`, seis pistas de video fijas, siete de audio enrutadas a tres buses y guías de zona segura para `9:16` y `16:9`), cualquier miembro del equipo podía abrir un proyecto ajeno y ubicar en cinco segundos dónde mutear música para un *clean feed* o dónde ajustar el volumen global de los efectos de sonido. Además, redujeron errores de exportación en clientes porque cada versión salía con los mismos márgenes, tipografías y niveles objetivo.

#### Nomenclatura sugerida para versiones de exportación

Dentro de `06_EXPORTACIONES`, evita nombres vagos como `final_final_bueno.mp4`. Utiliza un patrón simple y trazable: `20260512_AULEVORA_CAP01_16x9_REV_v01.mp4` para borradores de revisión, `_CLEAN.mp4` para maestros sin subtítulos ni música y `_FINAL.mp4` exclusivamente para el archivo aprobado. Cuando trabajas con varios formatos y clientes, esa sola disciplina ahorra reclamos y re-subidas equivocadas.

#### Auditoría rápida de salida antes de enviar cualquier versión

Antes de dar por terminado un render de prueba o definitivo, dedica dos minutos a verificar cuatro detalles críticos: que la guía de *safe zones* esté **apagada** (para no exportar líneas guía sobre el video); que el audio no supere `0 dB` ni sature en picos; que el formato coincida con el destino (`1920x1080` para `16:9` o `1080x1920` para `9:16` a `30` o `24 fps` según proyecto); y que el archivo exportado se reproduzca correctamente en el reproductor del sistema (incluyendo principio, mitad y cierre). Esta rutina sencilla previene errores vergonzosos al entregar.

#### Matriz comparativa y criterios de decisión: plantillas reutilizables

| Plataforma | Ubicación | Elemento más reutilizable | Mejor uso | Precaución |
| :--- | :--- | :--- | :--- | :--- |
| **DaVinci Resolve** | `.drp` + *Power Bins* | Logos, SFX y ajustes globales | Series y agencias | Proteger copia base |
| **Premiere Pro** | `TEMPLATE.prproj` + *MOGRTs* | Gráficos y *Track Presets* | Equipos Adobe | Verificar fuentes |
| **CapCut (Desktop)** | Proyecto duplicable + *Brand Kit* | Estilos de subtítulos | Volumen vertical | Vigilar licencias |
| **Descript** | *Templates* y escenas | Marcos de podcast y *layout* | Podcasts en video | Alinear al destino |

#### Análisis paso a paso en la práctica: tu plantilla maestra 2026

1. **Crear proyecto semilla:** Nómbralo `00_TEMPLATE_BASE_2026` con los *bins* `01` a `06`.
2. **Armar dos secuencias gemelas:** `16x9_1920x1080` y `9x16_1080x1920`, ambas a `48 kHz` y tu `fps` estándar.
3. **Nombrar y enrutar pistas:** Etiqueta `V1–V5` y `A1–A7`, agrupando audio en buses `DX`, `SFX` y `MX`.
4. **Cargar activos fijos:** Suma logo, cierre, guía de *safe zones*, 5–10 SFX base y estilo de subtítulos.
5. **Proteger la plantilla:** Déjala como solo lectura; **duplica** siempre la carpeta al iniciar un proyecto nuevo.

#### Reflexión guiada y autochequeo

**Pregunta:** En el episodio 4 de una serie semanal decides cambiar la fuente de subtítulos y sumar tres efectos nuevos. ¿Dónde actualizas esos cambios?

**Análisis guiado:** Aplícalos en el episodio 4 y enseguida actualiza tu proyecto `00_TEMPLATE_BASE_2026` (creando `v2`) para que los episodios siguientes hereden el nuevo estándar sin repetir trabajo.

#### 6. Errores frecuentes o confusiones

- **Editar sobre la plantilla original:** Contamina la base reutilizable con clips de clientes pasados.
- **Apilar todo en `V1`:** Impide ocultar subtítulos o gráficos para exportar un *clean feed*.
- **Omitir *safe zones* en `9:16`:** La interfaz móvil tapa texto clave y logotipos.
- **Mezclar música y voz sin pistas separadas:** Complica el *ducking* y entregas sin música (*split track*).

#### 7. Resumen de ideas esenciales

- Cada pista debe tener función fija y color reconocible.
- Los buses `DX`, `SFX` y `MX` aceleran la mezcla global.
- Las plantillas protegidas ahorran horas mensuales y sostienen consistencia visual.
- Duplica siempre la plantilla al empezar un proyecto y versiónala cuando mejore tu estándar.

---

### Cuadro comparativo de referencia

| Etapa (Módulo 1) | Objetivo | Herramientas (2026) | Aporte de IA | Control humano |
| :--- | :--- | :--- | :--- | :--- |
| **1.1 Proxies y carpetas** | Estabilidad y fluidez | Resolve, Premiere, CapCut | Indexación y sincronización | Nomenclatura `01–06` y respaldos |
| **1.2 Corte en texto** | Estructura rápida | Descript, Premiere Pro | Transcripción y hablantes | Validar tono y mirada |
| **1.3 Limpieza de pausas** | Fluidez vocal natural | Descript, Premiere, Fairlight | Detecta silencios/muletillas | dB, duración, *padding*, *crossfades* |
| **1.4 Timeline y plantilla** | Orden escalable | Resolve, Premiere, CapCut | Subtítulos y *ducking* base | Pistas, *safe zones* y duplicado |

---

## E. Evaluación del módulo

### Pregunta 1
Tras mover unas carpetas desde *Descargas*, **Premiere Pro** muestra tus clips como *media offline*. ¿Cuál fue la causa y cómo se evita?

- A) Los archivos se movieron o renombraron fuera del editor en vez de vivir desde el inicio en una carpeta raíz `01–06`.
- B) No estaba activa la transcripción automática antes de importar.
- C) Los proxies `720p` caducan cada 24 horas.
- D) El audio `48 kHz` no es compatible con `1080p`.

**Respuesta correcta:** A
**Retroalimentación:** Los editores enlazan rutas en disco; mover archivos fuera del programa rompe el vínculo. Centralizar todo en `01–06` previene el problema.

### Pregunta 2
Editas un documental 4K H.265 de 10 bits en una laptop de gama media y la reproducción se congela. ¿Qué solución mantiene la máxima calidad al exportar?

- A) Recomprimir y borrar los originales 4K.
- B) Bajar la secuencia final a `480p` y reescalarla.
- C) Generar proxies ligeros (`720p` ProRes Proxy/DNxHR LB) vinculados al maestro 4K.
- D) Desactivar el audio durante toda la edición.

**Respuesta correcta:** C
**Retroalimentación:** Los proxies agilizan la edición en tiempo real manteniendo intacto el archivo original 4K para el render final.

### Pregunta 3
Antes de enviar un corte maestro hecho en **Descript** hacia **DaVinci Resolve**, ¿qué verificación es indispensable?

- A) Borrar la secuencia original sin respaldo.
- B) Reproducir el corte a `1x` o `1.25x` para confirmar entonación, miradas y cortes invisibles.
- C) Pasar toda la transcripción a mayúsculas.
- D) Borrar todas las palabras de menos de tres letras.

**Respuesta correcta:** B
**Retroalimentación:** El texto guía la estructura, pero solo la revisión audiovisual confirma naturalidad y energía en pantalla.

### Pregunta 4
Si corriges `"Au le bora"` por `"Aulevora"` dentro del panel de transcripción en **Premiere Pro**, ¿qué ocurre?

- A) Cambia el texto de búsqueda y futuros subtítulos, pero no modifica el audio grabado.
- B) Clona la voz para reescribir la pronunciación en el archivo original.
- C) Desvincula el archivo proxy de la cámara.
- D) Recorta ese fragmento en la línea de tiempo.

**Respuesta correcta:** A
**Retroalimentación:** Corregir texto mejora búsquedas y subtítulos, pero no altera la pista sonora original.

### Pregunta 5
Tras limpiar silencios en un podcast de 40 minutos, las palabras inician cortadas (`"uenos días"`) y el orador suena agitado. ¿Qué ajuste corrige esto?

- A) Subir el umbral a `-15 dB` y bajar la duración mínima a `0.05 s`.
- B) Eliminar los *crossfades* y borrar `05_PROXIES`.
- C) Exportar la secuencia en `720p`.
- D) Bajar el umbral, aumentar la duración mínima (`0.65–0.90 s`) y añadir *padding* (`80–120 ms`).

**Respuesta correcta:** D
**Retroalimentación:** Un umbral alto y pausas mínimas demasiado cortas mutilan consonantes y respiraciones naturales.

### Pregunta 6
En un cuarto silencioso, los cortes automáticos dejan pequeños chasquidos (*clicks*). ¿Cuál es la solución más limpia?

- A) Aplicar *crossfades* de `2–4` fotogramas en los cortes y añadir *room tone* continuo en una pista inferior.
- B) Subir el diálogo `+12 dB` para ocultar el fallo.
- C) Taparlo con música a `0 dB`.
- D) Bajar la frecuencia de muestreo a `22 kHz`.

**Respuesta correcta:** A
**Retroalimentación:** Los fundidos cruzados suavizan las uniones y el *room tone* elimina vacíos abruptos de silencio digital.

### Pregunta 7
¿Qué ventaja ofrece nombrar un archivo `20260512_CLIENTE_CAM_A_001.MP4` frente a `Video final bueno!.MP4`?

- A) Sube automáticamente la resolución a 4K.
- B) Garantiza orden cronológico y compatibilidad multiplataforma e IA sin vínculos rotos.
- C) Reduce el peso en disco un 50 %.
- D) Evita hacer respaldos externos.

**Respuesta correcta:** B
**Retroalimentación:** La fecha ISO sin acentos ni símbolos evita errores de rutas y facilita búsquedas automatizadas.

### Pregunta 8
¿Por qué mantener *A-roll*, *B-roll*, gráficos y subtítulos en pistas separadas y coloreadas?

- A) Porque los editores bloquean más de dos clips por pista.
- B) Porque obliga a renderizar cada capa aparte.
- C) Porque agiliza diagnósticos, trabajo en equipo y exportaciones *clean feed* ocultando solo una pista.
- D) Porque elimina la necesidad de proxies.

**Respuesta correcta:** C
**Retroalimentación:** El contrato de pistas facilita relevos entre editores y entregas limpias sin subtítulos o sin música.

### Pregunta 9
Al subir un Reel `9:16` a TikTok, la interfaz tapa los subtítulos y el llamado a la acción. ¿Qué faltó revisar en la plantilla?

- A) El códec H.265.
- B) Las guías de zona segura (*safe zones*) superpuestas antes de exportar.
- C) Los `48 kHz` del audio.
- D) El nombre de `01_PROYECTO`.

**Respuesta correcta:** B
**Retroalimentación:** Las *safe zones* delimitan los márgenes cubiertos por botones y descripciones en móviles.

### Pregunta 10
Al iniciar el episodio 7 de un podcast semanal, ¿cómo debes usar `00_TEMPLATE_BASE_2026`?

- A) Editando dentro de la misma carpeta plantilla.
- B) Mirándolo solo como referencia visual.
- C) Subiéndolo directo a YouTube.
- D) Duplicando la carpeta y el proyecto semilla con la fecha y nombre del nuevo episodio.

**Respuesta correcta:** D
**Retroalimentación:** Proteger la plantilla duplicándola asegura consistencia limpia para cada episodio futuro.

---

## F. Cierre

### Síntesis

Ya cuentas con los cimientos técnicos de la edición moderna con IA: estructura `01–06` sin enlaces rotos, edición basada en texto para acelerar cortes maestros, limpieza calibrada de silencios que respeta la voz humana y plantillas modulares preparadas para `16:9` y `9:16`.

### Conceptos clave

- **Carpeta raíz y *bins* espejo:** trazabilidad y cero *media offline*.
- **Proxies reversibles:** fluidez en edición conservando calidad original.
- **Edición basada en texto:** corte maestro rápido siempre validado con audio y video.
- **Umbral, duración mínima y *padding*:** limpieza natural sin efecto metralleta.
- **Micro-*crossfades* y *room tone*:** uniones vocales sin chasquidos.
- **Contrato de pistas y plantilla duplicable:** escalabilidad consistente en 2026.

### Qué debes dominar antes de avanzar

Antes del **Módulo 2: Ritmo, Narrativa y Retención**, asegúrate de poder crear una carpeta `01–06`, vincular proxies, armar un corte maestro por texto en **Descript**, **Premiere Pro** o **CapCut**, y calibrar la limpieza de silencios sin mutilar respiraciones.

### Referencias bibliográficas verificadas

- Blackmagic Design. *DaVinci Resolve Training*. Disponible en: https://www.blackmagicdesign.com/products/davinciresolve/training
- Adobe. *Adobe Learn — Creative Cloud & Premiere Pro Tutorials*. Disponible en: https://helpx.adobe.com/creative-cloud/tutorials-explore.html
- Descript. *Descript Help Center*. Disponible en: https://help.descript.com/
- CapCut. *CapCut Official Resources*. Disponible en: https://www.capcut.com/
- Google / YouTube. *YouTube Help Center*. Disponible en: https://support.google.com/youtube/
