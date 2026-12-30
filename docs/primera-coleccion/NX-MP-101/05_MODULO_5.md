# AULEVORA — Academia Digital — PRIMERA COLECCIÓN ACADÉMICA

---

# MÓDULO 5: ORGANIZACIÓN DE MATERIAL, EDICIÓN Y MONTAJE NARRATIVO
**Curso:** AU-MP-101 — Creación de Videos Digitales desde Cero | **Escuela:** AULEVORA MEDIA & PRODUCTION | **Nivel:** AULEVORA 01 STARTER

---

## A. Identificación

- **Número y nombre del módulo:** Módulo 5 — Organización de Material, Edición y Montaje Narrativo.
- **Duración total:** 2 horas (120 minutos).
  - **Desglose sugerido:** Lección 5.1 (20 min) + Lección 5.2 (20 min) + Lección 5.3 (20 min) + Actividad práctica (35 min) + Evaluación del módulo (15 min) + Cierre y reflexión (10 min).
- **Objetivo particular:** Organizar archivos audiovisuales con criterios de respaldo y nomenclatura, comprender la arquitectura transferible de un editor no lineal y ensamblar un montaje narrativo fluido con cortes limpios y *B-roll*.
- **Resultados de aprendizaje del módulo:**
  1. Estructurar una carpeta de proyecto audiovisual con subcarpetas lógicas, nomenclatura consistente y copia de respaldo antes de importar medios al editor.
  2. Reconocer los componentes comunes de cualquier editor de video no lineal (medios, monitores, línea de tiempo multipista y herramientas de corte) aplicando el flujo en software gratuito.
  3. Ensamblar una secuencia narrativa coherente mediante selección de puntos `In`/`Out`, cortes limpios, eliminación de huecos (*ripple delete*), inserción de *B-roll* y control de ritmo.

---

## B. Introducción

Muchos dicen en el ámbito audiovisual que una pieza se construye tres veces: cuando se escribe en el guion, cuando se graba en cámara y **cuando se edita en la línea de tiempo**. Sin embargo, abrir un editor de video por primera vez con 30 clips llamados `VID_20261226_104312.mp4` revueltos en la carpeta de Descargas suele resultar abrumador y propenso a errores como archivos "desconectados" (*media offline*) o pérdida accidental de avances.

En este módulo aprenderás primero a **ordenar y respaldar tu material como un editor disciplinado** y luego a **dominar el lenguaje universal de los editores no lineales**, de modo que puedas trabajar hoy en opciones gratuitas —como DaVinci Resolve (versión gratuita), Shotcut, OpenShot, Kdenlive o CapCut (plan gratuito)— y mañana trasladar esos mismos principios sin dificultad a entornos profesionales como Adobe Premiere Pro.

- **Relación con el módulo anterior:** Recibe los clips de *A-roll*, *B-roll* y *room tone* grabados con cuidado técnico en el **Módulo 4**.
- **Relación con el módulo siguiente:** El primer corte narrativo (*rough cut*) que ensambles aquí será pulido con música legal, efectos, títulos, exportación estándar y adaptación multiplataforma en el **Módulo 6**.

---

## C. Lecciones desarrolladas

### Lección 5.1: Organización de archivos, nomenclatura y respaldo de material audiovisual

#### 1. Título
Organización de archivos, nomenclatura y respaldo de material audiovisual

#### 2. Objetivo
Establecer una estructura de carpetas, un sistema de nombres claro y un hábito básico de respaldo que protejan los archivos del proyecto y eviten enlaces rotos durante la edición.

#### 3. Explicación conceptual completa
A diferencia de un documento de texto simple donde todo vive dentro de un solo archivo, un **proyecto de edición de video** (por ejemplo, en DaVinci Resolve, Shotcut, Kdenlive, OpenShot o Premiere Pro) suele ser un archivo liviano que **referencia** los clips de video, audio e imágenes guardados en tus carpetas. Esto se conoce como **edición no destructiva**: cuando cortas o borras un trozo de clip en la línea de tiempo, tu archivo original grabado permanece intacto en el disco duro.

Precisamente porque el proyecto "apunta" a la ubicación exacta de tus archivos originales, **si mueves, renombras o borras una carpeta después de haber importado los clips al editor, el programa perderá el vínculo** y mostrará advertencias de medios sin conexión (*media offline*). Por eso, la organización siempre ocurre **antes** de crear el proyecto en el editor.

#### 4. Desarrollo de los conceptos principales
- **[Recomendación práctica] Árbol estándar de carpetas para un proyecto audiovisual:**
  Crea una carpeta raíz con fecha y nombre del proyecto, y dentro subcarpetas fijas:
  ```text
  2026-12-26_NXMP101_PausaActiva/
  ├── 01_Preproduccion/      (guion, escaleta, lista de planos)
  ├── 02_Video_A_Roll/       (tomas principales del presentador o entrevista)
  ├── 03_Video_B_Roll/       (tomas de apoyo, detalles, contexto)
  ├── 04_Audio/              (voz en off, room tone, música libre de regalías, SFX)
  ├── 05_Graficos_Subtitulos/(imágenes, logotipos, archivos de subtítulos .srt/.vtt)
  ├── 06_Proyecto_Editor/    (archivo de proyecto del editor elegido)
  └── 07_Exportaciones/      (versiones finales MP4 16:9, 9:16, pruebas)
  ```
- **Convenciones limpias de nomenclatura:**
  - Evita espacios innecesarios, tildes, eñes y símbolos especiales (`?`, `/`, `*`, `#`) en nombres de archivo, pues en algunos sistemas operativos o editores provocan errores de ruta. Usa guiones bajos (`_`) o guiones medios (`-`).
  - Incluye numeración con cero inicial para que se ordenen correctamente (`01_`, `02_`, `03_`).
  - Ejemplo claro: `A01_Gancho_Toma2.mp4`, `B03_EstiramientoMunecas.mp4`, `Export_PausaActiva_16x9_v01.mp4`.
- **Preselección antes de editar:** revisa tus clips en el reproductor del sistema y separa (o mueve a una subcarpeta `Descartes/`) las tomas claramente fallidas (desenfocadas o interrumpidas) para no saturar tu espacio de trabajo, **sin borrarlas definitivamente hasta concluir y verificar el proyecto exportado**.
- **Regla básica de respaldo preventivo:** antes de empezar a editar, conserva al menos una copia adicional de tus archivos originales en otro soporte (por ejemplo, mantener los originales en el teléfono mientras editas en computadora, o copiarlos a una memoria USB/disco externo o almacenamiento en la nube). Un fallo de energía o borrado accidental jamás debe obligarte a volver a grabar todo desde cero.

#### 5. Ejemplos concretos
- **[Ejemplo didáctico 1 — Diferencia práctica al buscar un clip]:** Si necesitas cubrir un corte sobre el paso 2 del guion y tu carpeta tiene `B04_EstiramientoHombros_Detalle.mp4`, lo encuentras en dos segundos. Si todos los archivos se llaman `IMG_4821.MOV` a `IMG_4859.MOV`, pierdes minutos valiosos abriendo clip por clip.
- **[Ejemplo didáctico 2 — Prevención de *media offline*]:** Una estudiante edita su video leyendo clips directamente desde una memoria USB; al día siguiente desconecta la USB y abre el proyecto: todos los cuadros aparecen en rojo con "archivo no encontrado". Copiar todo primero a la carpeta fija del proyecto en el disco interno evita ese error.

#### 6. Aplicaciones en situaciones reales
- Entrega ordenada de proyectos en equipo donde otra persona abre tu carpeta y entiende inmediatamente dónde está cada recurso.
- Archivo histórico de proyectos escolares, institucionales o de clientes para hacer correcciones semanas después sin buscar archivos dispersos.


#### Profundización aplicada: Rescate de tiempo y prevención de desastres mediante estructura de carpetas y respaldo

Un editor perdió dos días de grabación de un documental escolar porque borró la tarjeta SD antes de comprobar que todos los archivos se habían copiado correctamente a dos discos, y mezcló audios de tres días distintos en una sola carpeta sin renombrar. Al adoptar una plantilla fija de proyecto (`01_Video_CamA`, `02_Audio`, `03_Graficos`, `04_Musica_SFX`, `05_Proyecto_NLE`, `06_Exportaciones`), nomenclatura `YYYYMMDD_Proyecto_Escena_Toma` y la regla de respaldo 3-2-1, nunca volvió a perder material ni a ver el temido aviso de "archivo sin conexión" en su editor.

#### Matriz comparativa y criterios de decisión: Gestión desordenada frente a ingesta y respaldo profesional

Ordenar antes de editar parece lento los primeros diez minutos y ahorra horas enteras durante todo el proyecto:

| Práctica de archivo | Flujo riesgoso | Estándar profesional seguro |
| :--- | :--- | :--- |
| Descarga de tarjetas | Editar directo desde SD o borrar antes de verificar | Copiar íntegro, verificar tamaño/reproducción y respaldar en 2 destinos |
| Estructura de carpetas | Todo revuelto en Escritorio y Descargas | Árbol fijo numerado por tipo de recurso y fecha |
| Nombres de archivos | `VID_0043.mp4`, `nuevo_final2.mp4` | Nombres descriptivos con versión (`v01`, `v02`, `master`) |

#### Análisis paso a paso en la práctica: Protocolo de ingesta segura en cuatro pasos tras el rodaje

1. **Crear la carpeta maestra del proyecto** con subcarpetas estándar antes de copiar un solo clip.
2. **Copiar en dos ubicaciones distintas** (disco principal + disco externo o nube) antes de formatear cualquier tarjeta.
3. **Renombrar o etiquetar por escena y tomas buenas** dentro del editor (bins/etiquetas) sin mover archivos externos tras importarlos.
4. **Guardar versiones incrementales del proyecto** al cerrar cada jornada (`_v01`, `_v02`) para poder retroceder si algo falla.

#### Reflexión guiada y autochequeo

Llevas cuatro horas editando un proyecto y decides reorganizar en tu computadora las carpetas donde estaban guardados los clips originales cambiando sus nombres y ubicaciones. ¿Qué ocurrirá al volver a abrir tu editor no lineal y por qué?

**Análisis guiado:** Aparecerán alertas de "medios sin conexión" (*media offline*), porque los editores no lineales no copian los videos pesados dentro del archivo de proyecto sino que apuntan a sus rutas exactas en disco. Por eso la organización y nomenclatura de carpetas se hace SIEMPRE antes de importar al editor.

#### 7. Errores frecuentes o confusiones
- **Editar clips directamente desde la carpeta Descargas o desde el cable del teléfono** sin copiarlos a una carpeta fija del proyecto.
- **Nombrar archivos como `final.mp4`, `final_final.mp4`, `final_definitivo2.mp4`** en lugar de usar versiones numeradas (`v01`, `v02`, `v03`).
- **Renombrar carpetas de video una vez que el proyecto ya fue importado y editado.**

#### 8. Resumen de ideas esenciales
- La edición moderna es **no destructiva**: el editor referencia tus archivos originales sin modificarlos.
- Organizar carpetas, renombrar clips con claridad y hacer copia de respaldo **antes** de abrir el editor ahorra tiempo y evita archivos perdidos (*media offline*).
- Versionar las exportaciones (`v01`, `v02`) mantiene trazabilidad clara de cada revisión.

#### 9. Referencias de respaldo
- Adobe Learn (2026). *Create and edit a sequence — Premiere Pro* (gestión de medios en el panel de proyecto y flujo no destructivo). https://www.adobe.com/learn/premiere-pro/web/create-edit-sequence
- Documentación de organización de proyectos y medios en editores gratuitos (Kdenlive Official User Manual: https://docs.kdenlive.org/ ; Shotcut Tutorials: https://www.shotcut.org/tutorials/ ).

---

### Lección 5.2: Anatomía de un editor no lineal (NLE) y flujo de trabajo transferible

#### 1. Título
Anatomía de un editor no lineal (NLE) y flujo de trabajo transferible

#### 2. Objetivo
Identificar las áreas funcionales universales de cualquier editor de video no lineal y aplicar un flujo de trabajo transferible entre herramientas gratuitas y profesionales.

#### 3. Explicación conceptual completa
Un **editor de video no lineal** (NLE, por sus siglas en inglés *Non-Linear Editor*) es un programa que permite acceder, cortar, reordenar y combinar fragmentos de video y audio en cualquier orden sobre una línea de tiempo digital. Aunque las marcas comerciales cambian los colores de los botones o el nombre de algunos paneles, **prácticamente todos los editores contemporáneos comparten la misma arquitectura fundamental**.

Comprender esta anatomía común te libera de depender de una sola aplicación: si aprendes qué es una secuencia, una pista de video, una pista de audio, un monitor de origen y un cabezal de reproducción, podrás trabajar con solvencia en software libre y gratuito (Shotcut, Kdenlive, OpenShot), en suites con versión gratuita avanzada (DaVinci Resolve gratuito), en aplicaciones *freemium* multiplataforma (CapCut gratuito) o en software profesional por suscripción (Adobe Premiere Pro).

#### 4. Desarrollo de los conceptos principales
- **Las cinco zonas universales de un editor no lineal** (verificadas en Adobe Learn, 2026; Kdenlive, 2026; Shotcut, 2026; Blackmagic Design, 2026):
  1. **Panel de Medios / Proyecto (*Project Panel* / *Media Pool* / *Playlist*):** donde importas y clasificas tus clips de video, audio e imágenes en carpetas virtuales (*bins*) que reflejan tu estructura del disco.
  2. **Monitor de Origen (*Source Monitor*):** ventana para previsualizar un clip bruto **antes** de llevarlo a la línea de tiempo y marcar solo el fragmento útil mediante puntos de entrada (**In**, habitualmente tecla `I`) y salida (**Out**, habitualmente tecla `O`) (Adobe Learn, 2026).
  3. **Línea de Tiempo (*Timeline*) y Secuencia:** el área de trabajo principal donde ensamblas la historia de izquierda a derecha en el tiempo. Se organiza en **pistas horizontales superpuestas**:
     - *Pistas de video (`V1`, `V2`, `V3`...):* funcionan por capas de arriba hacia abajo; lo que colocas en `V2` (por ejemplo, un *B-roll* o un título) se ve **por encima** de lo que está en `V1` (tu *A-roll* principal).
     - *Pistas de audio (`A1`, `A2`, `A3`...):* se **mezclan simultáneamente**, lo que permite escuchar al mismo tiempo la voz principal (`A1`), el *room tone* o efectos (`A2`) y la música suave (`A3`).
  4. **Cabezal de reproducción (*Playhead*):** línea vertical que indica el instante exacto que estás viendo y donde se aplicará un corte.
  5. **Monitor de Programa (*Program Monitor* / *Preview*):** muestra el resultado en tiempo real de todo lo que el cabezal está leyendo en la línea de tiempo (Adobe Learn, 2026).
- **Creación de secuencia compatible con tu material:** la configuración de tu secuencia/proyecto (resolución, relación de aspecto y fps) debe coincidir con tus clips grabados (por ejemplo, 1920×1080 a 30 fps). Muchos editores permiten crear automáticamente una secuencia que hereda exactamente los ajustes del primer clip (como *"New Sequence From Clip"* en Adobe Premiere Pro, o el ajuste automático de perfil/timeline en DaVinci Resolve, Kdenlive y Shotcut) (Adobe Learn, 2026; Kdenlive, 2026).
- **Panorama honesto de herramientas (gratuitas vs. de pago verificadas):**
  - **Software libre y 100 % gratuito (sin marcas de agua ni suscripción):** *Shotcut*, *Kdenlive* y *OpenShot* (Shotcut, 2026; Kdenlive, 2026; OpenShot, 2026). Excelentes para computadoras modestas y aprendizaje abierto.
  - **Suite gratuita profesional con versión de pago opcional:** *DaVinci Resolve* ofrece edición completa (módulos Media, Cut, Edit, Fusion, Color, Fairlight, Deliver) sin marca de agua ni límite de tiempo en su versión gratuita (exportación hasta 4K/60 fps); existe *DaVinci Resolve Studio* de pago para funciones avanzadas de IA, 10-bit avanzado y multi-GPU, innecesarias en nivel starter (Blackmagic Design, 2026).
  - **Aplicación *freemium* (móvil y escritorio):** *CapCut* permite edición básica en su plan gratuito, pero reserva funciones avanzadas de IA, ciertos efectos y activos bajo su plan Pro de pago; si lo eliges, utiliza únicamente herramientas marcadas como gratuitas (CapCut, 2026).
  - **Referencia profesional de suscripción (no requerida en este curso):** *Adobe Premiere Pro* opera exclusivamente bajo suscripción de pago en Creative Cloud (con prueba temporal breve) y representa una referencia industrial útil para verificar que el concepto de secuencia y línea de tiempo es idéntico (Adobe Learn, 2026).

#### 5. Ejemplos concretos
- **[Ejemplo didáctico — Mismo flujo en tres editores distintos]:** Supón que deseas colocar un *B-roll* de tus manos sobre tu voz principal sin perder el audio de tu voz:
  - En **Kdenlive / Shotcut / DaVinci Resolve gratuito / Premiere Pro**, el principio es idéntico: mantienes tu *A-roll* en `V1` + `A1`, desactivas o retiras el audio innecesario del *B-roll*, y colocas el video del *B-roll* en la pista superior `V2` exactamente sobre el segundo donde quieres ilustrar lo que dices. La voz en `A1` continúa sin interrupciones mientras la imagen de `V2` cubre a `V1`.

#### 6. Aplicaciones en situaciones reales
- Adaptarte rápidamente al software disponible en una escuela, laboratorio de cómputo o primer trabajo sin sentir que debes "empezar de cero".
- Seleccionar el editor más ligero según el hardware disponible (por ejemplo, Shotcut o Kdenlive en una laptop básica, o DaVinci Resolve gratuito en un equipo con tarjeta gráfica dedicada).


#### Profundización aplicada: Cambio de software sin perder velocidad al dominar la anatomía universal de un NLE

Una estudiante aprendió edición en un programa gratuito en su laptop, pero al entrar a prácticas en una agencia tuvo que trabajar en otro editor profesional diferente. Como había aprendido la anatomía universal de los editores no lineales (NLE) —panel de medios/bins, monitor fuente para marcar puntos de entrada y salida (I/O), línea de tiempo multipista (video arriba, audio abajo), inspector de propiedades y motor de exportación— en lugar de memorizar botones sueltos, se adaptó en menos de una tarde y entregó su primera pieza con total soltura.

#### Matriz comparativa y criterios de decisión: Anatomía transferible de cualquier editor no lineal (NLE)

Cambian los colores de la interfaz, pero todos los editores serios comparten la misma arquitectura funcional:

| Módulo del NLE | Función universal | Buen hábito transferible |
| :--- | :--- | :--- |
| Panel de medios / Bins | Organiza clips, audios, gráficos y secuencias | Replicar la estructura limpia de carpetas y marcar mejores tomas |
| Monitor fuente (I / O) | Previsualiza y selecciona el tramo útil antes de bajarlo | Seleccionar solo el fragmento bueno en vez de arrastrar tomas eternas |
| Línea de tiempo multipista | Capas de video (V1 base, V2 B-roll, V3 texto) y audio (A1 voz, A2 SFX, A3 música) | Mantener disciplina de pistas separadas para editar rápido y limpio |
| Inspector / Efectos | Escala, posición, volumen, color y fotogramas clave | Aplicar ajustes limpios y consistentes por pista o capa de ajuste |

#### Análisis paso a paso en la práctica: Flujo de trabajo transferible en cuatro hábitos de editor ágil

1. **Aprender los seis atajos universales:** reproducir/pausar, marcar entrada/salida, cortar, seleccionar, deshacer y guardar.
2. **Respetar la jerarquía de pistas:** V1 para columna vertebral, V2 para insertos *B-roll*, V3 para títulos; A1 para voz, A2 para ambiente/SFX, A3 para música.
3. **Usar archivos *proxy* ligeros** si trabajas con video 4K pesado en una computadora modesta para editar sin trabas.
4. **Comprender la edición no destructiva:** tus cortes y efectos nunca alteran el archivo original grabado en disco.

#### Reflexión guiada y autochequeo

Un editor principiante coloca entrevistas, música, efectos de sonido y subtítulos todos revueltos al azar en cualquier pista disponible. ¿Qué problemas operativos concretos le causará cuando necesite bajar el volumen de toda la música o ajustar el ritmo?

**Análisis guiado:** Tendrá que buscar y modificar manualmente decenas de clips aislados uno por uno, multiplicando errores y tiempo perdido. Mantener pistas dedicadas por función permite aplicar nivelación, ecualización o silenciamiento a toda la música o toda la voz en segundos.

#### 7. Errores frecuentes o confusiones
- **Creer que necesitas un programa de pago para hacer un buen video:** la calidad narrativa y técnica depende del dominio del oficio, no del costo de la licencia.
- **Poner todos los clips en una sola pista de video borrando accidentalmente el audio del presentador** al intentar insertar un *B-roll*.
- **No guardar el proyecto periódicamente** (aunque muchos editores tienen autoguardado, presionar `Ctrl+S` / `Cmd+S` tras cada avance importante es una costumbre esencial).

#### 8. Resumen de ideas esenciales
- Todo editor no lineal comparte cinco elementos: **panel de medios, monitor de origen, línea de tiempo multipista, cabezal y monitor de programa**.
- Las pistas de video funcionan por superposición (`V2` tapa a `V1`), mientras las pistas de audio se suman y mezclan (`A1 + A2 + A3`).
- Los conceptos aprendidos en editores gratuitos (DaVinci Resolve gratuito, Shotcut, Kdenlive, OpenShot, CapCut gratuito) se transfieren directamente a estándares profesionales como Adobe Premiere Pro.

#### 9. Referencias de respaldo
- Adobe Learn (2026). *Create and edit a sequence — Premiere Pro* y *Get Started*. https://www.adobe.com/learn/premiere-pro/web/create-edit-sequence | https://helpx.adobe.com/premiere-pro/get-started.html
- Blackmagic Design (2026). *DaVinci Resolve Overview*. https://www.blackmagicdesign.com/products/davinciresolve
- Shotcut (2026). *Shotcut Tutorials*. https://www.shotcut.org/tutorials/
- Kdenlive (2026). *Kdenlive Official User Manual*. https://docs.kdenlive.org/
- OpenShot (2026). *OpenShot Official User Guide*. https://www.openshot.org/user-guide/
- CapCut (2026). *CapCut Official Platform*. https://www.capcut.com

---

### Lección 5.3: Montaje, cortes, continuidad y ritmo narrativo

#### 1. Título
Montaje, cortes, continuidad y ritmo narrativo

#### 2. Objetivo
Aplicar técnicas esenciales de montaje en línea de tiempo —selección de fragmentos, cortes limpios, eliminación de huecos, inserción de *B-roll* y control de ritmo— para construir una narrativa ágil y comprensible.

#### 3. Explicación conceptual completa
Si la grabación recolecta los ingredientes, el **montaje** es el arte de cocinarlos en el orden y tiempo justos. Editar no consiste únicamente en quitar errores al principio y al final de un clip; consiste en **esculpir la atención del espectador** eliminando pausas muertas, conectando ideas con claridad y alternando planos para mantener vivo el interés visual.

En un flujo profesional y ordenado, el montaje se realiza por capas progresivas: primero se construye la columna vertebral narrativa (el **primer corte o *rough cut***), después se enriquece con planos de apoyo (*B-roll*) y ajustes de ritmo (el **corte fino o *fine cut***), y solo al final se agregan música, textos y exportación (Módulo 6).

#### 4. Desarrollo de los conceptos principales
- **Paso 1 — Ensamble de la columna vertebral (*A-roll* / *Rough Cut*):**
  - Revisa tus tomas en el monitor de origen, selecciona la mejor toma de cada bloque marcando puntos `In` y `Out`, y ordénalas en `V1`/`A1` siguiendo tu guion de dos columnas (Adobe Learn, 2026).
  - Usa la herramienta de corte (*Razor / Split / Blade*) para eliminar pausas largas, muletillas innecesarias ("ehh...", respiraciones excesivas) y los segundos de margen que dejaste al grabar.
  - Aplica **borrado con rizo (*Ripple Delete*)** para eliminar los huecos vacíos entre clips y acercar automáticamente el resto de la línea de tiempo sin dejar pantallas negras accidentales (Adobe Learn, 2026).
- **Paso 2 — Cobertura visual con *B-roll*:**
  - Coloca tus planos de apoyo en la pista superior `V2` para ilustrar lo que menciona la voz y **ocultar cortes internos (*jump cuts*)** de la pista `V1` (BBC Academy, principios de continuidad).
  - Asegúrate de silenciar o desconectar el audio accidental del *B-roll* (a menos que incluya un sonido ambiental deseable, como el clic de una herramienta o agua sirviéndose, en cuyo caso se baja a volumen discreto).
- **Paso 3 — Técnicas introductorias para cortes más fluidos:**
  - **Corte en acción (*Cut on Action*):** cuando pasas de un plano medio a un plano detalle de una misma acción (por ejemplo, abrir una libreta), realiza el corte justo en medio del movimiento de la mano. El ojo humano sigue el movimiento y el corte se vuelve casi invisible.
  - **Cortes sonoros solapados (*J-Cut* y *L-Cut*):**
    - *J-Cut:* el audio del siguiente plano entra un instante (medio segundo a un segundo) **antes** de que cambie la imagen, anticipando con suavidad lo que viene.
    - *L-Cut:* la imagen cambia al siguiente plano (por ejemplo, a un *B-roll*), pero la voz del plano anterior **continúa** escuchándose encima. En la práctica, cada vez que cubres tu voz con *B-roll* estás aprovechando la lógica de fluidez del audio continuo.
- **Paso 4 — Control de ritmo y "prueba de frescura":**
  - Reproduce tu línea de tiempo completa de principio a fin **sin mirar los bloques de la línea de tiempo** (enfócate solo en el Monitor de Programa como si fueras un espectador nuevo).
  - Detecta dónde el ritmo se estanca (planos estáticos demasiado largos sin novedad) o dónde va demasiado rápido (no da tiempo a ver un detalle o leer un rótulo).

#### 5. Ejemplos concretos
- **[Ejemplo didáctico 1 — Limpieza con *Ripple Delete* + *B-roll*]:** En `V1/A1`, tu presentador duda durante 2 segundos antes de decir el Paso 2. Cortas antes y después de la duda y aplicas *ripple delete*. Como el cuerpo del presentador se movió un poco entre ambas frases, queda un salto visual. Para resolverlo, colocas en `V2` un plano detalle de 4 segundos de las manos realizando el Paso 2, empezando 1 segundo antes del corte y terminando 3 segundos después: el corte desaparece por completo y la explicación gana valor visual.
- **[Ejemplo didáctico 2 — Corte en acción]:** En el plano medio levantas una taza hacia la mesa; justo cuando la mano va bajando, cortas al plano detalle de la taza apoyándose sobre la madera. El movimiento continuo une ambos planos sin fricción.

#### 6. Aplicaciones en situaciones reales
- Condensar una grabación bruta de 5 minutos en una cápsula clara, dinámica y precisa de 75 segundos.
- Editar entrevistas, testimonios o tutoriales asegurando que la explicación se mantenga ágil y visualmente respaldada.
- Realizar revisiones objetivas de tus propios videos antes de compartirlos en entornos académicos o profesionales.


#### Profundización aplicada: Uso de cortes en J y L para volver fluidas las entrevistas educativas

Un video educativo con dos entrevistados tenía cortes secos donde imagen y sonido cambiaban exactamente en el mismo fotograma cada vez, dando una sensación robótica de diapositivas. Al introducir cortes en L (el audio del hablante continúa un segundo sobre un plano detalle *B-roll* nuevo) y cortes en J (el sonido de la siguiente escena o frase entra medio segundo antes de que aparezca su imagen), además de cortar sobre acciones en movimiento, la pieza cobró una fluidez casi invisible propia de un documental profesional.

#### Matriz comparativa y criterios de decisión: Técnicas esenciales de montaje y cuándo aplicar cada una

Cada tipo de corte resuelve un problema específico de ritmo, continuidad o emoción:

| Técnica de montaje | Mecánica exacta | Efecto sobre el espectador |
| :--- | :--- | :--- |
| Corte directo | Cambio limpio de un plano a otro | Invisible, ágil y natural; base del 90 % de los cortes |
| Corte en movimiento | Cortar a mitad de un gesto o acción física | Oculta el salto de cámara y da energía fluida |
| Corte en J y en L | Audio precede (J) o prolonga (L) el cambio visual | Suaviza transiciones, oculta cortes de entrevista y crea continuidad |
| Inserto (*Cutaway* / *B-roll*) | Mostrar detalle u objeto mientras sigue el audio | Ilustra lo hablado y permite depurar pausas sin *jump cuts* bruscos |

#### Análisis paso a paso en la práctica: Pulido rítmico del montaje en cuatro pasadas

1. **Construir primero el "corte de radio":** edita la historia escuchando la fluidez de la voz y la lógica narrativa.
2. **Cubrir cortes de entrevista con *B-roll* pertinente** evitando repetir *jump cuts* bruscos cuando el tono pide fluidez.
3. **Respetar la regla de los 30 grados:** cuando cortes entre dos encuadres del mismo sujeto, cambia claramente ángulo o escala para evitar un salto incómodo.
4. **Calibrar el pulso emocional:** acorta planos en momentos de dinamismo y permite planos más pausados en revelaciones o emociones profundas.

#### Reflexión guiada y autochequeo

Al editar una entrevista eliminas varias muletillas del hablante manteniendo el mismo plano fijo, creando saltos bruscos de su cabeza cada cuatro segundos. ¿Qué dos recursos clásicos de montaje resuelven esos saltos de forma limpia?

**Análisis guiado:** Puedes cubrir los cortes con planos de apoyo (*B-roll*) pertinentes mientras la voz continúa limpia en corte L/J, o alternar hacia un segundo ángulo/escala con diferencia clara (al menos 30° o salto a primer plano si grabaste a mayor resolución).

#### 7. Errores frecuentes o confusiones
- **Dejar micro-huecos negros de uno o dos fotogramas** entre clips por arrastrar manualmente sin ajuste magnético (*snapping*) ni *ripple delete*.
- **Añadir música y efectos antes de terminar el corte narrativo:** si la estructura de voz e imágenes no funciona en seco, la música solo maquilla el problema y dificulta reordenar clips después.
- **Cortar demasiado pegado a la última sílaba:** "morder" la respiración o la letra final hace que el habla suene robótica y apresurada.

#### 8. Resumen de ideas esenciales
- Edita en orden lógico: primero **columna vertebral (*A-roll*)** con cortes limpios y *ripple delete*, luego **cobertura con *B-roll* en `V2`**, y después ajuste fino de ritmo.
- El **corte en acción** y la continuidad de voz sobre *B-roll* (lógica de *L-cut* / *J-cut*) hacen que el montaje fluya con naturalidad.
- Revisar el montaje completo en pantalla como espectador externo es indispensable para afinar el ritmo.

#### 9. Referencias de respaldo
- Adobe Learn (2026). *Create and edit a sequence — Premiere Pro* (puntos `In`/`Out`, recorte en línea de tiempo y *ripple delete*). https://www.adobe.com/learn/premiere-pro/web/create-edit-sequence
- Guías de edición básica y uso de *B-roll* para evitar *jump cuts* (Kdenlive Official User Manual: https://docs.kdenlive.org/ ; BBC Academy, consultado 2026-12-26).

---

## D. Actividad práctica

### Nombre de la actividad
**Organización profesional de proyecto + Primer corte (*Rough Cut*) en editor gratuito**

### Propósito
Construir una estructura de carpetas limpia y ensamblar tu primera secuencia multipista (integrando *A-roll* y *B-roll* con cortes fluidos) utilizando un editor gratuito de tu elección.

### Materiales necesarios (gratuitos)
- Un editor de video gratuito instalado: **DaVinci Resolve (versión gratuita)**, **Shotcut**, **Kdenlive**, **OpenShot** o **CapCut (plan gratuito)**.
- Clips grabados previamente (puedes usar tus clips de los Módulos 3 y 4, o grabar 1 clip corto de *A-roll* de 30–45 segundos + 2 a 3 clips de *B-roll* relacionados).

### Instrucciones paso a paso
1. Crea en tu computadora (o gestor de archivos) la **carpeta del proyecto** siguiendo el árbol estándar de la Lección 5.1 (`01_Preproduccion` hasta `07_Exportaciones`).
2. Copia tus clips originales dentro de `02_Video_A_Roll` y `03_Video_B_Roll`, renómbralos de forma clara y sin espacios/acentos (por ejemplo, `A01_Presentacion.mp4`, `B01_DetalleManos.mp4`) y verifica que conservas un respaldo.
3. Abre tu editor gratuito elegido, crea un nuevo proyecto guardado dentro de `06_Proyecto_Editor/` y configura la secuencia en **1080p** con la misma orientación y fps de tus clips.
4. Importa tus clips al panel de medios del editor.
5. Coloca tu *A-roll* en `V1`/`A1`, recorta los márgenes sobrantes del inicio y final y elimina al menos una pausa o tropiezo interno aplicando corte y eliminación de hueco (*ripple delete*).
6. Coloca **al menos 2 clips de *B-roll* en la pista `V2`** (silenciando su audio si no aporta sonido útil) de modo que uno de ellos cubra el corte interno de `V1` mientras tu voz en `A1` continúa de forma ininterrumpida.
7. Toma una **captura de pantalla** de tu árbol de carpetas organizado y una **captura de pantalla** de tu línea de tiempo multipista (`V1`, `V2`, `A1`), y exporta un borrador rápido de 30–45 segundos en `07_Exportaciones/` (por ejemplo, `RoughCut_v01.mp4`).

### Producto esperado
Carpeta organizada (evidencia en captura de pantalla), captura de la línea de tiempo multipista y archivo de borrador `M5_RoughCut_v01_[Apellido].mp4` (30–45 segundos).

### Criterios de revisión
- Estructura de carpetas y nomenclatura limpia sin caracteres problemáticos ni archivos sueltos fuera del proyecto (25 %).
- Secuencia configurada de manera coherente con el material de origen en un editor gratuito (20 %).
- Cortes limpios en *A-roll* sin márgenes sobrantes, sin huecos negros accidentales y con ritmo comprensible (25 %).
- Integración correcta de al menos 2 *B-roll* en pista superior (`V2`) cubriendo al menos un corte interno mientras la voz en `A1` mantiene fluidez (30 %).

### Solución orientativa
La captura del árbol de carpetas muestra subcarpetas numeradas (`01_` a `07_`) y clips con nombres descriptivos. La captura de la línea de tiempo evidencia claramente dos pistas de video (`V1` con el presentador y `V2` con los bloques de *B-roll* superpuestos) y la pista de audio (`A1`) continua sin huecos negros ni caídas bruscas de sonido.

---

## E. Evaluación del módulo

### Pregunta 1
Después de importar tus videos a un editor no lineal y avanzar una hora de edición, cambias el nombre de la carpeta donde estaban tus archivos originales en el escritorio y los mueves a otra ubicación. ¿Qué suele ocurrir al volver a abrir el proyecto?
- A) El editor actualiza automáticamente el guion escrito.
- B) El editor muestra una alerta de medios sin conexión (*media offline*) porque los proyectos de edición no destructiva referencian la ruta original de los archivos.
- C) Los videos aumentan su resolución automáticamente a 4K.
- D) Los archivos originales se borran permanentemente del disco duro.

**Respuesta correcta:** **B**
- **Explicación de la correcta:** En la edición no destructiva, el archivo de proyecto guarda referencias (rutas) hacia los medios originales; moverlos o renombrar sus carpetas rompe ese vínculo hasta que se relocalizan.
- **Por qué son incorrectas las demás:**
  - *A:* El editor no modifica documentos de guion externos.
  - *C:* Cambiar rutas de carpetas no tiene relación con la resolución de video.
  - *D:* Mover una carpeta no borra los archivos; simplemente el editor deja de encontrarlos en la ruta esperada.

### Pregunta 2
En la línea de tiempo de un editor no lineal, colocas un clip de *A-roll* (presentador hablando) en `V1`/`A1` y colocas un plano detalle (*B-roll*) en `V2` exactamente encima del segundo 10 al segundo 14, sin colocar audio del *B-roll*. ¿Qué verá y escuchará el espectador entre el segundo 10 y el 14?
- A) Verá la pantalla completamente negra y no escuchará nada.
- B) Verá el plano detalle (*B-roll*) mientras continúa escuchando la voz del presentador proveniente de `A1`.
- C) Verá únicamente al presentador porque `V1` siempre tapa a `V2`.
- D) Verá ambos videos divididos automáticamente en pantalla partida 50/50.

**Respuesta correcta:** **B**
- **Explicación de la correcta:** Las pistas de video operan por superposición de arriba hacia abajo (`V2` cubre visualmente a `V1`), mientras la pista de audio `A1` sigue reproduciéndose sin interrupción.
- **Por qué son incorrectas las demás:**
  - *A:* Al haber video en `V2` y audio en `A1`, ambos canales tienen señal activa.
  - *C:* Invierte el orden de prioridad visual de las pistas en los editores multipista.
  - *D:* La pantalla partida solo ocurre si se escala o recorta manualmente cada pista; por defecto `V2` a tamaño completo cubre a `V1`.

### Pregunta 3
¿Cuál de las siguientes afirmaciones describe con precisión las diferencias de licencia entre las herramientas de edición mencionadas en el curso?
- A) Adobe Premiere Pro es software libre y gratuito de código abierto, mientras Shotcut requiere suscripción mensual obligatoria.
- B) Shotcut, Kdenlive y OpenShot son software libre gratuito; DaVinci Resolve cuenta con una versión gratuita completa y una versión Studio de pago; Adobe Premiere Pro opera bajo suscripción de pago.
- C) Todos los editores gratuitos insertan obligatoriamente marcas de agua que cubren toda la pantalla.
- D) Solo existe un editor en el mercado que utiliza línea de tiempo y monitores de origen y programa.

**Respuesta correcta:** **B**
- **Explicación de la correcta:** Refleja exactamente los modelos de licenciamiento verificados en la documentación oficial de cada herramienta (Shotcut, Kdenlive, OpenShot, Blackmagic Design y Adobe).
- **Por qué son incorrectas las demás:**
  - *A:* Invierte por completo los modelos de licencia de ambas herramientas.
  - *C:* Shotcut, Kdenlive, OpenShot y DaVinci Resolve (versión gratuita) exportan sin marcas de agua.
  - *D:* La arquitectura de línea de tiempo multipista y monitores es un estándar compartido por la gran mayoría de editores no lineales.

### Pregunta 4
Durante el ensamblaje de tu *rough cut*, cortas y eliminas un segmento de 4 segundos en el que te equivocaste al hablar. ¿Para qué sirve la función de **borrado con rizo (*Ripple Delete*)** en ese momento?
- A) Para añadir un efecto de ondas de agua sobre la imagen.
- B) Para cerrar automáticamente el hueco vacío que quedó tras eliminar el segmento, desplazando a la izquierda los clips posteriores y evitando una pantalla negra accidental.
- C) Para duplicar el segmento borrado al final del video.
- D) Para exportar el proyecto directamente a MP4.

**Respuesta correcta:** **B**
- **Explicación de la correcta:** *Ripple Delete* elimina el espacio vacío y desliza el resto de la secuencia hacia atrás manteniendo la continuidad temporal (Adobe Learn, 2026).
- **Por qué son incorrectas las demás:**
  - *A:* El término *ripple* (rizo/onda en cadena) alude al desplazamiento sincronizado de los clips en la línea de tiempo, no a un filtro visual de agua.
  - *C:* No duplica material; lo retira cerrando el vacío.
  - *D:* No es una función de exportación.

### Pregunta 5
Al pasar de un plano medio de alguien vertiendo agua en un vaso a un plano detalle del vaso llenándose, ¿en qué momento suele resultar más fluido e imperceptible realizar el corte?
- A) Cinco segundos después de que la persona terminó de moverse y dejó la jarra quieta.
- B) En pleno movimiento de la acción (*corte en acción*), para que el ojo del espectador siga la trayectoria continua de un plano al otro.
- C) Insertando siempre una transición giratoria en 3D de dos segundos entre ambos planos.
- D) Cortando la pista de audio en silencio absoluto durante un segundo antes del cambio de plano.

**Respuesta correcta:** **B**
- **Explicación de la correcta:** El *corte en acción* aprovecha la atención visual puesta en el movimiento para enlazar ambos encuadres de forma natural y dinámica.
- **Por qué son incorrectas las demás:**
  - *A:* Esperar demasiado tiempo estático vuelve lento el ritmo antes de mostrar el detalle.
  - *C:* Las transiciones llamativas dentro de una misma acción continua distraen y rompen la invisibilidad del montaje.
  - *D:* Interrumpir el audio en seco genera un salto sonoro artificial e incómodo.

### Pregunta 6
¿Por qué se recomienda establecer una estructura fija de carpetas (video, audio, gráficos, proyectos, exportaciones) antes de abrir el editor no lineal?
- A) Porque evita archivos desconectados («media offline»), acelera la localización de clips y facilita respaldos seguros.
- B) Solo sirve si trabajas en cine de 35 mm.
- C) Para incrementar el peso total del disco duro.
- D) Porque los editores no abren archivos si no hay al menos veinte carpetas vacías.

- **Respuesta correcta:** **A**
- **Justificación:** Los editores no lineales enlazan los archivos originales sin copiarlos; mover o desordenar clips rompe los vínculos del proyecto.

### Pregunta 7
¿Qué significa que la edición digital moderna sea «no destructiva»?
- A) Que el archivo exportado no puede volver a editarse jamás.
- B) Que cortar, reordenar o aplicar efectos en la línea de tiempo no altera ni borra los archivos originales grabados en el disco.
- C) Que el software repara automáticamente grabaciones borrosas.
- D) Que las computadoras no se apagan mientras editas.

- **Respuesta correcta:** **B**
- **Justificación:** El editor guarda instrucciones de edición referenciando los medios originales, permitiéndote experimentar y deshacer cambios sin dañar tus tomas.

### Pregunta 8
¿Qué ventaja ofrece realizar primero un «corte grueso» (rough cut) enfocado en estructura y mensaje antes de aplicar efectos, música y corrección de color?
- A) Hace innecesario revisar la ortografía de los rótulos.
- B) Reduce automáticamente la resolución a 480p.
- C) Asegura que la historia funcione en su columna vertebral y evita desperdiciar tiempo puliendo fragmentos que finalmente se recortarán.
- D) Permite omitir la revisión de audio al final.

- **Respuesta correcta:** **C**
- **Justificación:** Editar de lo macro (estructura y sentido) a lo micro (ritmo fino, sonido, color y gráficos) es la base del flujo profesional.

### Pregunta 9
¿Para qué se utilizan un corte en J (J-cut) o un corte en L (L-cut) en el montaje?
- A) Para silenciar por completo la pista de voz.
- B) Para insertar destellos de neón entre escenas.
- C) Para girar el video 90 grados en pantalla.
- D) Para adelantar o prolongar el audio de un plano sobre el plano anterior o siguiente, creando transiciones más orgánicas y fluidas.

- **Respuesta correcta:** **D**
- **Justificación:** Desfasar sutilmente el corte de audio respecto al corte de imagen suaviza los cambios de plano y mantiene el hilo narrativo.

### Pregunta 10
¿Qué regla básica de respaldo protege tu material audiovisual frente a fallas de tarjeta SD o disco duro?
- A) Formatear la tarjeta apenas se previsualiza un segundo del clip.
- B) Mantener copias redundantes (como la regla 3-2-1: al menos en más de un soporte y respaldo externo/nube) antes de formatear tarjetas.
- C) Guardar todo únicamente en la papelera temporal del teléfono.
- D) Confiar en que las memorias nunca fallan.

- **Respuesta correcta:** **B**
- **Justificación:** Nunca borrar los archivos originales de la cámara hasta comprobar que el material fue copiado y respaldado íntegramente.

---

## F. Cierre

### Síntesis del módulo
En este módulo dominaste el paso de la grabación al montaje: implementaste un sistema ordenado de carpetas, nomenclatura y respaldo que protege tus proyectos no destructivos; comprendiste la anatomía transferible de cualquier editor no lineal (gratuito o profesional); y ensamblaste tu primer corte narrativo con cortes limpios, *ripple delete*, cobertura de *B-roll* y control de ritmo.

### Conceptos clave
- Edición no destructiva, estructura de carpetas, nomenclatura y respaldo preventivo
- Medios sin conexión (*media offline*) y versionado (`v01`, `v02`)
- Anatomía NLE: panel de medios, monitor de origen (`In`/`Out`), línea de tiempo multipista (`V1`/`V2`, `A1`/`A2`), cabezal y monitor de programa
- Primer corte (*rough cut*), *ripple delete*, corte en acción, *J-cut* y *L-cut*

### Qué debe dominar el estudiante al cerrar este módulo
- Preparar un proyecto organizado antes de abrir cualquier editor de video.
- Seleccionar y operar un editor gratuito sin depender de funciones de pago.
- Ensamblar una secuencia multipista limpia con *A-roll* depurado y *B-roll* que cubra cortes y refuerce la explicación.

### Actividad breve de reflexión
Al exportar y ver tu *rough cut* de 30–45 segundos sin mirar la línea de tiempo, ¿en qué momento sentiste que el video fluía con mayor naturalidad y qué corte todavía te gustaría pulir antes de pasar a la música y la exportación final?

### Referencias utilizadas en el módulo
- Adobe Learn (2026). *Create and edit a sequence — Premiere Pro* y *Premiere Pro Get Started*. https://www.adobe.com/learn/premiere-pro/web/create-edit-sequence | https://helpx.adobe.com/premiere-pro/get-started.html
- Blackmagic Design (2026). *DaVinci Resolve Overview*. https://www.blackmagicdesign.com/products/davinciresolve
- CapCut (2026). *CapCut Official Platform*. https://www.capcut.com
- Kdenlive (2026). *Kdenlive Official User Manual*. https://docs.kdenlive.org/
- OpenShot (2026). *OpenShot Official User Guide*. https://www.openshot.org/user-guide/
- Shotcut (2026). *Shotcut Tutorials*. https://www.shotcut.org/tutorials/
- Principios de continuidad y uso de *B-roll* verificados en recursos educativos abiertos (BBC Academy, consultado 2026-12-26).
