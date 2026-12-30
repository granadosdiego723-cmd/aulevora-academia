# AULEVORA — Academia Digital — PRIMERA COLECCIÓN ACADÉMICA

# MÓDULO 6: Flujo Integral, Transparencia IA y Gestión de Proyectos de Edición
**Curso:** Edición de Video con Ayuda de IA (`AU-EV-101`) | **Nivel:** AULEVORA Oficial | **Escuela:** AULEVORA Media & Production

## A. Identificación

- **Duración estimada:** 2 horas (30 % teoría aplicada, 70 % práctica de *pipeline*, experimentación A/B, divulgación y archivo).
- **Objetivo particular:** Integrar un flujo completo con IA, optimizar retención mediante pruebas A/B, aplicar transparencia ética y licencias, y respaldar proyectos de forma escalable.
- **Resultados de aprendizaje:**
  1. Articular un *pipeline* repetible desde el archivo bruto hasta el master y sus versiones verticales reduciendo revisiones innecesarias.
  2. Diseñar pruebas A/B de ganchos, portadas y cortes breves para mejorar retención con métricas reales.
  3. Aplicar divulgación transparente de contenido generado o alterado con IA (C2PA, TikTok, YouTube, Meta) y verificar licencias comerciales básicas.
  4. Implementar respaldos en regla 3-2-1, nomenclatura limpia y documentación práctica de criterios para clientes o canales propios.

## B. Introducción

Dominar herramientas aisladas —un recorte automático en CapCut, limpieza de voz en Descript, reencuadre en Premiere Pro o etalonaje en DaVinci Resolve— ahorra minutos, pero no transforma por sí solo la productividad de un canal ni de un estudio. El salto real ocurre cuando conectas cada fase en un **pipeline disciplinado** que reduce idas y vueltas, mide con datos qué ganchos retienen audiencia y protege tus archivos ante fallos de disco o cambios de equipo.

Además, producir video asistido por inteligencia artificial en 2026 conlleva una responsabilidad profesional ineludible: informar con honestidad cuando una voz, imagen o escena ha sido generada o alterada significativamente, y respetar las licencias de música, metraje y recursos de terceros. *Nota educativa: este módulo ofrece orientaciones prácticas de producción y buenas prácticas; no constituye asesoría legal, fiscal ni dictamen de propiedad intelectual.*

## C. Temas desarrollados

### Lección 6.1: Integración de un *pipeline* completo (de archivo bruto a master + versiones verticales) optimizando tiempo y revisiones

#### 1. Título
Integración de un *pipeline* completo (de archivo bruto a master + versiones verticales) optimizando tiempo y revisiones

#### 2. Objetivo
Diseñar y operar un flujo de trabajo secuencial desde la ingesta del material bruto hasta el paquete multiplataforma, evitando retrabajos y rondas interminables de cambios.

#### 3. Explicación conceptual completa
Un **pipeline de edición** es la cadena ordenada de etapas con entradas claras, criterios de cierre y puntos de aprobación definidos. Cuando se edita sin *pipeline* —colorizando antes de aprobar el corte, agregando subtítulos antes de limpiar la voz o sacando clips verticales mientras el video horizontal sigue cambiando—, cada corrección obliga a rehacer tres pasos ya terminados.

En un flujo optimizado de 2026, la inteligencia artificial se inserta donde más tiempo libera sin quitar control creativo al editor: **ingesta y respaldo**, **transcripción y primer armado (*assembly cut*)** en Descript o Premiere Pro, **edición de ritmo y estructura** (*rough cut* para aprobación de guion y mensaje), **acabados** (limpieza vocal, música, color `Rec. 709`, subtítulos dinámicos), **derivación vertical** (*Auto/Smart Reframe* hacia `9:16` / `4:5`), **QC final** y **empaquetado**. Separar la aprobación de *estructura* de la aprobación de *estilo* es la regla de oro para reducir revisiones a la mitad.

Para equipos pequeños o creadores individuales, este *pipeline* funciona igual de bien si aplicas **procesamiento por lotes (*batching*)**. En lugar de grabar un clip, editarlo completo, exportarlo, publicarlo y volver a montar las luces para el siguiente, agrupa tareas por modo mental: una sesión para grabar varias piezas seguidas, un bloque para hacer los primeros armados por texto y otra sesión dedicada únicamente a acabados de color, subtítulos y cola de exportación. Cambiar de contexto mental constantemente es el mayor enemigo de la velocidad en edición.

También resulta clave definir qué se hace en cada herramienta si combinas dos editores. Por ejemplo, en un podcast con video puedes transcribir y quitar muletillas en **Descript**, exportar el corte en XML hacia **Premiere Pro** o **DaVinci Resolve** para multicámara, color y mezcla final, y guardar un par de plantillas rápidas en **CapCut** únicamente cuando el cliente pide una tendencia diaria vertical. La regla es clara: un solo proyecto maestro como fuente de verdad, nunca tres proyectos paralelos desincronizados.

#### 4. Desarrollo de los conceptos principales
- **Puerta de aprobación 1 (estructura):** Revisa solo guion, orden y duración antes de pulir color, transiciones o subtítulos.
- **Puerta de aprobación 2 (acabados):** Una vez bloqueado el corte (*picture lock*), aplica etalonaje, diseño sonoro, subtítulos finales y gráficos.
- **Derivación en cascada:** Nunca derives clips `9:16` antes del *picture lock* del `16:9`; de lo contrario repetirás cada recorte dos veces.
- **IA en tareas repetitivas, humano en criterio:** Transcripción, eliminación de muletillas y reencuadre inicial con IA; gancho, tono emocional y precisión factual siempre revisados por el editor.
- **Límite de rondas:** Acuerda dos rondas claras de revisión consolidada en un solo mensaje con marcas de tiempo (por ejemplo, Frame.io o comentarios en Drive), no mensajes sueltos por chat.
- **Proxies ligeros desde el minuto uno:** Si editas 4K en una laptop de gama media, genera proxies `720p` o `1080p` ProRes Proxy/DNxHR LB al importar para que el *timeline* responda al instante.
- **Marca de tiempo quemada en borradores:** Exporta los *rough cuts* con un pequeño *timecode* en una esquina para que el cliente diga "corta de `02:14` a `02:28`" sin ambigüedades.

| Etapa del *pipeline* | Acción clave | Apoyo IA recomendado | Criterio para avanzar |
| :--- | :--- | :--- | :--- |
| 1. Ingesta y copia | Volcado, carpetas y proxies | Etiquetado/búsqueda por texto | Respaldo inicial verificado |
| 2. Primer armado | Quitar silencios y tomas falsas | Descript / *Text-Based Editing* | Historia base coherente |
| 3. *Picture lock* | Ritmo, B-roll y gancho | Detección de escenas | Aprobación de estructura |
| 4. Acabados | Color, voz, música, subtítulos | *Enhance Speech*, subtítulos IA | Audio `-14 LUFS`, `Rec. 709` |
| 5. Derivados | Versiones `9:16` y `4:5` | *Auto/Smart Reframe* | Zonas seguras revisadas |
| 6. QC y empaquetado | Auditoría y lotes | *Presets* y colas de render | `LEEME_ENTREGA.txt` listo |

#### 5. Ejemplo concreto
Un podcast semanal se grababa en 4K y el editor hacía color, subtítulos y clips verticales desde el primer día. Cuando el invitado pedía recortar una anécdota de cuatro minutos, había que reacomodar música, subtítulos y tres Reels ya exportados. Al adoptar *picture lock* y derivación en cascada, los cambios grandes se resuelven en el primer armado de texto en Descript/Premiere en quince minutos, sin desperdiciar acabados.

#### Profundización aplicada: estudio de contenido educativo en Lima
Un pequeño estudio en Lima produce cada semana un curso en video y 12 clips promocionales para clientes de tecnología y finanzas. Antes, las revisiones llegaban por notas dispersas en WhatsApp y el equipo pasaba el viernes rehaciendo subtítulos. Implementaron un *pipeline* de cuatro hitos con enlaces de revisión marcados por tiempo, edición basada en texto para la aprobación rápida del *rough cut* y una sola tarde dedicada al color en DaVinci Resolve y exportación por lotes. Redujeron casi a la mitad las horas dedicadas a correcciones y lograron entregar de forma predecible cada jueves.

#### Matriz comparativa y criterios de decisión: herramienta eje según tipo de producción

| Tipo de proyecto | Herramienta eje recomendada | Complemento IA ágil | Razón principal |
| :--- | :--- | :--- | :--- |
| Podcast / entrevista educativa | Descript | Premiere o DaVinci para color | Corte rápido desde transcripción |
| Canal diario vertical | CapCut escritorio | Limpieza vocal / subtítulos IA | Velocidad de plantillas y ritmos |
| Campaña marca / documental | DaVinci Resolve o Premiere Pro | *Auto Reframe* + *Enhance Speech* | Control fino de color, audio y lotes |

#### Análisis paso a paso en la práctica: arranque de un proyecto con *pipeline*
1. **Crea la estructura estándar de carpetas** antes de importar un solo clip (`01_BRUTOS`, `02_PROXIES`, `03_AUDIO`, `04_GRAFICOS`, `05_PROYECTOS`, `06_SALIDAS`).
2. **Haz el primer corte por texto** eliminando silencios largos, repeticiones y tomas fallidas.
3. **Solicita aprobación de *picture lock*** enviando una vista previa ligera en `720p` con marca de tiempo visible.
4. **Aplica color, mezcla y subtítulos finales** una sola vez sobre la versión bloqueada.
5. **Deriva las versiones verticales y ejecuta el lote** siguiendo los *presets* del Módulo 5.

> **Referencia de tiempos típicos en un episodio semanal:** en un flujo bien estructurado, el corte inicial asistido por IA (transcripción y eliminación de pausas en Descript o Premiere) ocupa cerca del 20 % del tiempo total; la narrativa, *B-roll* y aprobación de *picture lock* alrededor del 35 %; los acabados de audio, color `Rec. 709` y subtítulos un 25 %; y la derivación vertical, el QC final y el empaquetado por lotes el 20 % restante. Si hoy pasas la mitad de tus horas rehaciendo subtítulos o reexportando cambios de guion, tu cuello de botella no es la velocidad del equipo sino la ausencia de una puerta de aprobación antes de acabados.

#### Reflexión guiada y autochequeo
Un cliente aprueba el guion pero pide cambiar el orden de dos bloques cuando ya aplicaste color, música y tres clips `9:16`. ¿Qué paso del *pipeline* faltó y cómo lo proteges?

**Análisis guiado:** Faltó formalizar el *picture lock* antes de pasar a acabados y derivación vertical. Para evitarlo, envía siempre un *rough cut* sin color ni subtítulos finales pidiendo confirmación explícita de estructura y duración antes de pulir.

#### 6. Errores frecuentes o confusiones
- Pulir subtítulos y transiciones antes de aprobar la historia.
- Recibir correcciones fragmentadas por distintos chats sin marcas de tiempo.
- Saltar la creación de proxies en equipos limitados al editar 4K.
- No separar claramente borradores (`v01`) de la versión aprobada (`FINAL`).

#### 7. Resumen de ideas esenciales
- El *pipeline* ordena el trabajo y evita rehacer acabados cuando cambia el guion.
- Aplica *picture lock* antes de etalonar, subtitular y derivar versiones verticales.
- Usa la IA en transcripción, armado inicial y reencuadre, reservando el criterio editorial para ti.

---

### Lección 6.2: Pruebas A/B de ganchos, portadas y versiones cortas para optimizar retención real con datos

#### 1. Título
Pruebas A/B de ganchos, portadas y versiones cortas para optimizar retención real con datos

#### 2. Objetivo
Planificar y analizar pruebas A/B simples de primeros tres segundos, miniaturas/portadas y cortes alternos para mejorar la retención usando métricas observables en lugar de intuición.

#### 3. Explicación conceptual completa
En plataformas digitales, decidir si un video "funcionó" solo por opiniones personales lleva al estancamiento. Una **prueba A/B** compara dos variantes de un único elemento —manteniendo igual el resto— para medir cuál retiene o convierte mejor. Cuando cambias al mismo tiempo el gancho, la música, la duración y la portada, nunca sabrás qué factor produjo el cambio.

En 2026 resulta sumamente rápido crear variantes controladas gracias a la IA: puedes probar dos aperturas de `3–5 segundos` (una pregunta directa vs. una demostración visual del resultado), dos portadas con distintos encuadres y textos breves (como en las pruebas de miniaturas de YouTube Studio) o dos cortes cortos (`25 s` vs. `45 s`) en Reels/TikTok o anuncios. Las tres métricas guía para interpretar resultados sin complicarse son: **tasa de clics o apertura (CTR)** para portadas/títulos, **retención de los primeros 3 a 5 segundos** para ganchos, y **duración media de visualización / tasa de finalización** para el ritmo del corte.

No necesitas herramientas complejas de analítica para sacar conclusiones útiles. Basta con mantener una hoja de cálculo sencilla con cinco columnas: `Fecha/Pieza`, `Variable probada`, `Variante A`, `Variante B`, `Métrica ganadora y aprendizaje`. Al cabo de un mes tendrás evidencia real de cómo responde *tu* audiencia concreta —que a menudo difiere de los consejos genéricos que circulan en redes sociales—.

Además, recuerda leer siempre las métricas en conjunto: una portada llamativa con un `CTR` altísimo pero una caída abrupta en el segundo diez revela una promesa rota (la audiencia hizo clic esperando algo distinto). Por el contrario, una pieza con `CTR` modesto pero retención altísima y muchos guardados suele ser una mina de oro que solo necesita un mejor empaque exterior (nueva portada y título más específico) para despegar.

#### 4. Desarrollo de los conceptos principales
- **Una variable por prueba:** Aísla portada, gancho o duración; nunca mezcles cambios si buscas aprendizaje fiable.
- **Tamaño y tiempo mínimos:** No concluyas en dos horas con 80 vistas; deja correr la prueba el tiempo suficiente para acumular impresiones comparables.
- **Banco de ganchos desde la grabación:** Pide al presentador grabar 2 o 3 aperturas distintas en la misma toma para editar variantes en minutos.
- **Interpretación honesta:** Un gancho agresivo puede subir los primeros 3 segundos pero hundir la retención al segundo 15 si no cumple lo que promete.

| Elemento probado | Qué variar exactamente | Métrica principal | Error común |
| :--- | :--- | :--- | :--- |
| Portada / miniatura | Encuadre, contraste o texto (2–4 palabras) | CTR / porcentaje de clics | Repetir el título completo |
| Gancho (`0–5 s`) | Promesa directa vs. resultado visual | Retención al segundo 3–5 | Empezar con saludo lento |
| Versión corta | Corte ágil `25 s` vs. explicación `45 s` | Retención media / finalización | Acelerar tanto que no se entienda |
| Llamado a la acción | CTA al medio vs. CTA al cierre | Clics / comentarios / guardados | Pedir tres acciones distintas |

#### 5. Ejemplo concreto
Un canal de fotografía graba un video sobre iluminación con una lámpara económica. Prepara dos portadas (una técnica con texto técnico y otra contrastando *antes/después* con dos palabras) y dos clips verticales: la variante A inicia con "Hola, hoy veremos iluminación..." y la variante B muestra de inmediato el cambio de foto y pregunta "¿Cómo logré esto con una sola lámpara?". En la medición, la variante B retiene mejor en el arranque y la portada *antes/después* eleva la tasa de clic en YouTube.

#### Profundización aplicada: comercio electrónico de accesorios en Santiago de Chile
Una tienda de accesorios de escritorio en Santiago lanzaba anuncios de `15 segundos` en Meta Ads cambiando todo el video cada semana, sin aprender qué funcionaba. Al adoptar un protocolo de pruebas A/B desde el mismo rodaje, conservaron intacto el cuerpo del anuncio y solo exportaron tres ganchos distintos desde Premiere Pro (`G1`: problema de cables desordenados, `G2`: plano detalle del producto montado, `G3`: testimonio rápido). Al comparar el rendimiento en la primera semana con presupuestos equivalentes, identificaron un gancho ganador que después replicaron como plantilla en sus lanzamientos del trimestre.

#### Matriz comparativa y criterios de decisión: cuándo iterar el gancho, el cuerpo o la portada

| Patrón en métricas | Diagnóstico probable | Qué ajustar en la siguiente prueba |
| :--- | :--- | :--- |
| CTR bajo, retención alta | Buen video pero empaque débil | Cambia portada y título |
| CTR alto, caída brusca al `0:05` | Gancho engañoso o lento | Reescribe los primeros 3–5 s |
| Buen inicio, caída constante a mitad | Ritmo plano o exceso de relleno | Recorta pausas e inserta *B-roll* |
| Retención alta, pocos guardados/clics | Falta dirección clara | Simplifica el llamado a la acción |

#### Análisis paso a paso en la práctica: ejecución de una prueba A/B
1. **Define una hipótesis breve:** Ejemplo: "Mostrar el resultado en el segundo 1 mejorará la retención inicial frente al saludo".
2. **Produce dos variantes idénticas salvo esa variable** (duplicando la secuencia en tu editor).
3. **Nombra los archivos con código de prueba** (`HOOK_A_SALUDO.mp4`, `HOOK_B_RESULTADO.mp4`).
4. **Publica o pauta en condiciones comparables** (misma audiencia, horario y presupuesto similar).
5. **Documenta el aprendizaje en una hoja simple** para reutilizar lo que sí funcionó en el próximo guion.

> **Guía práctica para redactar 3 ganchos en 5 minutos antes de grabar:** (1) *Resultado primero*: muestra el logro final en el primer plano y di cómo se alcanzó; (2) *Error común*: señala un fallo concreto que tu audiencia comete hoy; (3) *Pregunta directa con promesa*: plantea una duda específica y adelanta qué verá en el siguiente minuto. Probar dos de estos en el mismo video te ofrece datos reales sin duplicar el trabajo de edición.

#### Reflexión guiada y autochequeo
Un video tiene una retención altísima del 70 %, pero casi nadie hace clic cuando aparece en recomendaciones. ¿Cambias el ritmo de edición dentro del video o pruebas otra portada y título?

**Análisis guiado:** El problema no está dentro del video (retiene muy bien), sino en el empaque previo. Conviene realizar una prueba A/B de portada y título para elevar el CTR sin tocar la edición interior.

#### 6. Errores frecuentes o confusiones
- Cambiar tres elementos a la vez y atribuir el éxito a uno solo.
- Declarar ganador un clip con muy pocas visualizaciones.
- Usar ganchos sensacionalistas (*clickbait*) que rompen la promesa y desploman la retención.
- No registrar resultados y repetir las mismas pruebas meses después.

#### 7. Resumen de ideas esenciales
- Las pruebas A/B convierten la edición en aprendizaje acumulativo basado en datos.
- Aísla una variable por vez: portada (`CTR`), gancho (`0–5 s`) o corte corto (finalización).
- Grabar 2–3 aperturas en el rodaje te permite experimentar en minutos durante la edición.

---

### Lección 6.3: Ética, divulgación transparente de IA (**C2PA**, TikTok, YouTube, Meta) y licencias de música/metraje (**Creative Commons**, uso comercial)

#### 1. Título
Ética, divulgación transparente de IA (**C2PA**, TikTok, YouTube, Meta) y licencias de música/metraje (**Creative Commons**, uso comercial)

#### 2. Objetivo
Aplicar criterios claros de ética, transparencia y etiquetado de IA (incluyendo estándares C2PA y reglas de plataformas) junto con verificación básica de licencias comerciales de música y metraje.

#### 3. Explicación conceptual completa
> **Aviso educativo:** El contenido de esta lección tiene fines estrictamente formativos y de buenas prácticas de producción digital. No constituye asesoría legal ni sustituye la revisión de un profesional en propiedad intelectual o de los términos vigentes de cada plataforma.

En 2026, el uso de inteligencia artificial para generar voz, cambiar fondos, doblar idiomas o crear clips realistas obliga a distinguir entre **asistencia técnica menor** (por ejemplo, quitar ruido de fondo, generar subtítulos o corregir ligeramente la luz) y **contenido sintético o alterado significativamente** (hacer que una persona real parezca decir algo que nunca dijo, simular un evento realista inexistente o generar escenas fotorrealistas con IA).

Para respaldar la transparencia de origen nació **C2PA (*Coalition for Content Provenance and Authenticity*)**, un estándar técnico abierto que permite incrustar metadatos verificables (*Content Credentials*) sobre cómo fue capturado o editado un archivo. Paralelamente, las plataformas principales han establecido políticas de etiquetado propio:
- **YouTube** exige declarar en *YouTube Studio* cuando un video contiene contenido realista alterado o generado sintéticamente que pueda confundir al espectador.
- **TikTok** pide activar la etiqueta de *contenido generado por IA* en piezas realistas creadas o modificadas sustancialmente con IA, y puede detectar metadatos de procedencia como C2PA.
- **Meta** (Instagram y Facebook) aplica etiquetas informativas (*AI info*) tanto por declaración del creador como mediante detección de señales técnicas en archivos publicados.

Respecto a **música y metraje de apoyo**, usar un audio viral en tu perfil personal no significa que tengas licencia para **uso comercial o anuncios pagados**. Cuando uses recursos externos, verifica siempre el tipo de licencia —por ejemplo, **Creative Commons**— y confirma si permite uso comercial (`CC BY` sí exige atribución; `NC` prohíbe uso comercial; `ND` impide crear obras derivadas o recortadas sin permiso) o adquiere bibliotecas con licencia comercial documentada. Asimismo, consulta los criterios generales de **OMPI (WIPO)** y la **U.S. Copyright Office** sobre autoría humana y materiales asistidos por IA antes de registrar o comercializar piezas de alto valor.

También conviene aplicar un **filtro editorial humano** antes de publicar cualquier guion, subtítulo o imagen apoyada en IA. Los modelos generativos pueden cometer errores factuales plausibles, inventar cifras, confundir nombres propios o producir manos, logotipos y textos de fondo deformados en escenas generadas. Revisar el contexto, verificar datos clave en fuentes confiables y confirmar que el recurso no reproduzca marcas registradas ni rostros de terceros sin permiso forma parte directa del control profesional de un editor.

#### 4. Desarrollo de los conceptos principales
- **Cuándo divulgar IA:** Siempre que un espectador promedio pudiera creer que una escena, voz o testimonio realista ocurrió en la realidad cuando fue generado o alterado por IA.
- **Cuándo normalmente no se exige etiqueta:** Ajustes técnicos rutinarios (reducción de ruido, corte de silencios, subtítulos automáticos, corrección de color básica).
- **Respeto a la imagen y la voz humana:** Nunca clones la voz o el rostro de un cliente, actor o tercero sin consentimiento explícito por escrito.
- **Preservar metadatos C2PA:** Evita pasar innecesariamente tus masters por herramientas que borran metadatos de procedencia cuando publiques piezas con credenciales de autenticidad.
- **Comprobantes de licencia:** Guarda en la carpeta del proyecto el recibo o enlace de licencia de cada canción, fuente tipográfica y clip de stock.

- **Divulgación en tres pasos dentro de cada plataforma:** En **YouTube Studio** marca la casilla de *Contenido alterado o sintético* al subir un video realista generado o modificado sustancialmente con IA; en **TikTok** activa el interruptor *Contenido generado por IA* en las opciones de publicación; en **Meta (Instagram/Facebook)** respeta y mantén visible la etiqueta informativa *AI info* cuando el contenido cumpla con ese criterio. Esta verificación tarda diez segundos al subir la pieza y reduce riesgos de desinformación, advertencias o pérdida de confianza en tu comunidad.

- **Documentación mínima para equipos pequeños:** Guarda una sola tabla compartida con columnas para `Proyecto`, `Plataforma`, `¿Usa IA sintética?`, `¿Etiqueta activada?`, `Tipo de licencia musical` y `Ubicación del comprobante`. Cuando trabajas con dos o más clientes, esa bitácora te respalda ante cualquier duda futura sin depender de la memoria ni de buscar facturas antiguas en el correo electrónico.

| Tipo de recurso / uso IA | ¿Requiere transparencia / licencia? | Buena práctica |
| :--- | :--- | :--- |
| Limpieza vocal, subtítulos, color básico | Generalmente no exige etiqueta pública | Verificar fidelidad del contenido |
| Voz clonada o escena realista generada con IA | Sí (etiqueta de plataforma + consentimiento si es persona real) | Activar divulgación en YouTube/TikTok/Meta |
| Música `CC BY` | Sí (atribución visible) | Incluir autor, obra y licencia en descripción |
| Música `CC BY-NC` | Prohibido en uso comercial / anuncios | Sustituir por pista comercial licenciada |
| Metraje de stock comercial | Según contrato de la librería | Archivar comprobante en `04_LICENCIAS` |

#### 5. Ejemplo concreto
Un canal de historia genera recreaciones fotorrealistas de calles antiguas con IA y usa música con licencia `CC BY-NC` encontrada en un foro. Al subir el video monetizado sin activar la etiqueta de contenido sintético en YouTube Studio ni revisar la restricción *No Comercial* (`NC`), se expone a reclamos de derechos y pérdida de confianza de su audiencia. Al activar la divulgación de IA, añadir una nota breve en descripción y cambiar la música por una pista `CC BY` o de licencia comercial documentada, el flujo queda transparente y ordenado.

#### Profundización aplicada: productora independiente en Medellín realizando campañas con locución sintética
Una productora en Medellín crea anuncios locales para pymes. Para agilizar cambios de precio de última hora, un cliente pide usar una voz sintética que imite al dueño de la marca. Antes de grabar o clonar nada, la productora documenta un acuerdo simple de autorización de voz por escrito, informa cuándo la locución fue ajustada con IA, conserva las capturas de licencia comercial de la música de fondo (separando la pista usada en orgánico de la aprobada para pauta pagada) y activa las etiquetas correspondientes al publicar en Meta y TikTok. Esta disciplina evita conflictos con clientes y protege la reputación de la agencia.

#### Matriz comparativa y criterios de decisión: licencias Creative Commons frecuentes

| Licencia | ¿Permite uso comercial? | ¿Permite editar/recortar? | Obligación clave |
| :--- | :--- | :--- | :--- |
| `CC BY` | Sí | Sí | Dar crédito al autor y licencia |
| `CC BY-SA` | Sí | Sí | Crédito y misma licencia en derivados |
| `CC BY-NC` | No | Sí | Solo fines no comerciales |
| `CC BY-ND` | Sí (sin alterar) | No | No recortar ni remezclar |
| `CC0` | Sí | Sí | Dominio público / sin atribución obligatoria |

#### Análisis paso a paso en la práctica: auditoría rápida de ética y licencias
1. **Clasifica el uso de IA** en la pieza: ¿solo asistencia técnica o contenido realista generado/alterado?
2. **Verifica consentimiento escrito** si aparece o se clona la voz/imagen de una persona identificable.
3. **Revisa cada pista musical y clip externo** comprobando si permite uso comercial y anuncios.
4. **Activa las etiquetas de divulgación** al subir en YouTube Studio, TikTok o Meta según corresponda.
5. **Archiva los comprobantes y créditos** dentro de la carpeta del proyecto (`07_LICENCIAS`).

> **Nota rápida sobre música comercial y plataformas:** cuando un cliente publica contenido orgánico con audios en tendencia dentro de TikTok o Instagram, esa música suele estar cubierta únicamente por los acuerdos de uso dentro de la app para perfiles personales o no comerciales; rara vez habilita su descarga y uso en anuncios pagados, YouTube o sitios web externos. Para campañas que viajan entre plataformas, usa siempre una biblioteca comercial con licencia documentada o pistas `CC BY`/`CC0` verificadas, y deja constancia en el `LEEME_ENTREGA.txt` sobre qué archivo lleva audio apto para pauta pagada.

#### Reflexión guiada y autochequeo
Encuentras una canción gratuita con licencia `CC BY-NC` y quieres usarla en un video patrocinado en YouTube porque "no cobras por la descarga del video". ¿Es apropiado usarla?

**Análisis guiado:** No. La restricción `NC` (*No Comercial*) suele incompatibilizarse con contenido patrocinado, monetizado o promocional de marca. Debes sustituirla por una pista `CC BY`, `CC0` o de catálogo comercial con licencia verificada y guardar el comprobante.

#### 6. Errores frecuentes o confusiones
- Pensar que "encontré el audio en redes" equivale a permiso para anuncios pagados.
- Ocultar el uso de voces o escenas sintéticas realistas para "que parezca real".
- Clonar la voz de terceros sin autorización explícita.
- Ignorar los créditos exigidos en licencias `CC BY`.

#### 7. Resumen de ideas esenciales
- La transparencia en IA (C2PA y etiquetas de YouTube, TikTok y Meta) protege la confianza de tu audiencia.
- Separa siempre asistencia técnica menor de contenido sintético realista.
- Verifica licencias (`Creative Commons` o comerciales) antes de publicar o pautar, y archiva comprobantes.

---

### Lección 6.4: Archivo escalable, respaldo en regla 3-2-1, nomenclatura limpia y documentación de criterios para clientes o canales propios

#### 1. Título
Archivo escalable, respaldo en regla 3-2-1, nomenclatura limpia y documentación de criterios para clientes o canales propios

#### 2. Objetivo
Establecer un sistema de respaldo en regla 3-2-1, organización de carpetas escalable y documentación breve para recuperar cualquier proyecto meses después sin pérdida de archivos ni memoria operativa.

#### 3. Explicación conceptual completa
Un disco duro externo golpeado, un archivo corrupto o el robo de una laptop pueden borrar meses de trabajo en segundos. La **regla de respaldo 3-2-1** es el estándar práctico de la industria para evitar pérdidas catastróficas: mantén **3 copias** de tus datos importantes (el original de trabajo más 2 respaldos), guardadas en **2 tipos de medios distintos** (por ejemplo, SSD local y disco externo HDD o NAS), con al menos **1 copia fuera del sitio** (almacenamiento en nube o disco ubicado en otro inmueble).

A la par del respaldo, un **archivo escalable** necesita nomenclatura limpia y una **documentación mínima de criterios** (un `README_PROYECTO.md` o `.txt` breve) que indique dónde está el proyecto, qué fuentes y LUTs se usaron, qué herramientas de IA intervinieron, qué música tiene licencia comercial y cuál es el enlace del master final. Cuando un cliente regresa seis meses después pidiendo "cambiar solo el teléfono del final", esa pequeña disciplina convierte una tarde de pánico en una corrección de diez minutos.

Una práctica especialmente útil cuando trabajas con clientes recurrentes o canales propios es mantener una **carpeta global de recursos reutilizables** (`00_RECURSOS_MARCA`) fuera de cada proyecto individual. Allí guardas logotipos vectoriales, tipografías con licencia, *presets* de exportación, plantillas de subtítulos dinámicos, cierres animados y cortinillas sonoras aprobadas. Así evitas copiar veinte veces los mismos archivos pesados y garantizas que todos los editores del equipo usen exactamente la última versión del logotipo y los colores oficiales.

#### 4. Desarrollo de los conceptos principales
- **Regla 3-2-1 aplicada:** SSD interno (copia 1) + HDD/NAS externo (copia 2) + nube segura cifrada o disco externo en otra oficina/casa (copia 3).
- **Qué respaldar realmente:** Archivos brutos originales, proyecto de editor (`.prproj`, `.drp`, proyecto CapCut/Descript), gráficos, licencias, `.srt` y master final. No pierdas espacio respaldando *caché* ni *renders* temporales regenerables.
- **Nomenclatura ordenada por fecha ISO:** Empieza carpetas con `AAAA-MM-DD_CLIENTE_PROYECTO` para que siempre se ordenen cronológicamente solas.
- **Archivo en frío (*archive*):** Cuando cierres un proyecto, consolida medios en una sola carpeta, borra cachés y verifica que el proyecto abra correctamente desde el respaldo antes de limpiar tu SSD principal.
- **Documentación viva:** Un texto breve con paleta, tipografías, nivel `LUFS`, *presets* usados y notas de IA asegura consistencia aunque cambie el editor.

- **Verificación semestral de respaldos:** No basta con copiar archivos y olvidar el disco externo en un cajón. Cada seis meses conecta tu HDD o NAS de respaldo, comprueba que se monte sin errores de lectura y abre al azar dos proyectos cerrados del semestre anterior para confirmar que sus archivos brutos, tipografías y secuencias siguen intactos y accesibles.

- **Transición ordenada al entregar un proyecto completo a un cliente:** Cuando el acuerdo contempla entregar el proyecto editable (no solo el `MP4` final), incluye la carpeta consolidada sin cachés, las fuentes o una lista exacta de dónde descargarlas, los comprobantes de licencia aplicables y el `README_PROYECTO.txt`. Esto reduce preguntas posteriores y deja una impresión técnica impecable.

| Elemento del archivo | Dónde guardarlo | Qué incluir |
| :--- | :--- | :--- |
| `01_BRUTOS` | En las 3 copias (3-2-1) | Tarjetas originales intactas |
| `02_AUDIO_Y_MUSICA` | En las 3 copias (3-2-1) | Voces, SFX y pistas licenciadas |
| `03_PROYECTOS` | En las 3 copias (3-2-1) | `.prproj`, `.drp`, XML, subtítulos `.srt` |
| `04_SALIDAS_FINALES` | En las 3 copias (3-2-1) | Master limpio, versiones `9:16` y portadas |
| `05_LICENCIAS_Y_DOCS` | En las 3 copias (3-2-1) | Recibos, autorizaciones IA, `README_PROYECTO.txt` |
| Caché / proxies temporales | Solo disco de trabajo | Regenerables; excluir de la nube |

#### 5. Ejemplo concreto
Un editor de bodas y eventos corporativos sufre el fallo repentino de su SSD principal dos días antes de la entrega. Gracias a la regla 3-2-1, tiene una copia reciente en su disco externo HDD y otra de los brutos críticos y el archivo del proyecto en la nube. Reinstala el entorno en unas horas, relinka los archivos desde el HDD y entrega en plazo sin perder ni un clip.

#### Profundización aplicada: canal independiente en Buenos Aires preparando relevo de editor
Un canal de divulgación en Buenos Aires crece y decide contratar a un segundo editor remoto. Como el fundador guardaba tipografías en *Descargas*, música en el escritorio y versiones con nombres ambiguos, el primer mes fue caótico. Antes de delegar, implementaron una carpeta maestra con fecha ISO, respaldos 3-2-1 (SSD de edición, disco externo semanal y carpeta compartida en nube), una hoja de estilo breve (`MANUAL_ESTILO_CANAL.txt` con tipografía, colores hex, sonoridad `-14 LUFS`, *presets* de exportación y criterio de subtítulos) y archivo consolidado al cerrar cada episodio. El nuevo editor pudo producir con el mismo estándar desde la segunda semana.

#### Matriz comparativa y criterios de decisión: estrategia de respaldo según presupuesto

| Perfil | Copia 1 (trabajo) | Copia 2 (local) | Copia 3 (fuera de sitio) |
| :--- | :--- | :--- | :--- |
| Creador individual | SSD interno laptop | HDD externo USB (`2–4 TB`) | Nube con carpeta sincronizada |
| Editor freelance activo | SSD NVMe trabajo | HDD externo / RAID espejo | Nube de archivo + disco en otro lugar |
| Estudio pequeño | Estaciones con SSD | NAS local con redundancia | Nube externa o backup cifrado externo |

#### Análisis paso a paso en la práctica: cierre y archivo de un proyecto
1. **Limpia la estructura final** moviendo borradores descartados a `_OLD`.
2. **Consolida los archivos necesarios** (por ejemplo, *Project Manager* en Premiere o *Archive Project* en DaVinci Resolve).
3. **Redacta `README_PROYECTO.txt`** con versión del software, fuentes, LUTs, IA utilizada, licencias y *preset* de exportación.
4. **Copia a tus 2 respaldos (local y nube/fuera de sitio)** verificando tamaños.
5. **Prueba abrir el proyecto desde el respaldo** antes de liberar espacio en tu SSD principal.

**Plantilla mínima de `README_PROYECTO.txt`:**
- `PROYECTO / FECHA:` `AAAA-MM-DD_CLIENTE_TEMA`
- `SOFTWARE Y VERSIÓN:` Premiere Pro / DaVinci Resolve / CapCut / Descript
- `ESTÁNDAR TÉCNICO:` `16:9` `24 fps` + `9:16` `30 fps`, `Rec. 709`, `-14 LUFS`
- `FUENTES Y COLOR:` tipografía principal + LUT o perfil utilizado
- `IA EMPLEADA:` transcripción, limpieza de voz, reencuadre o generación (indicar si aplica etiqueta de divulgación)
- `LICENCIAS:` música, stock y consentimientos archivados en `05_LICENCIAS_Y_DOCS`
- `RESPALDO 3-2-1:` SSD trabajo + HDD externo + nube verificada.

#### Reflexión guiada y autochequeo
Un estudiante copia todo su proyecto únicamente a dos carpetas diferentes dentro del mismo disco duro de su laptop y dice que "ya tiene respaldo". ¿Por qué eso no cumple la regla 3-2-1?

**Análisis guiado:** Porque las dos carpetas viven en un solo medio físico y en el mismo lugar. Si ese disco falla, se cifra o se pierde la laptop, desaparecen ambas copias a la vez. Necesita un segundo medio distinto (HDD externo/NAS) y una copia fuera de sitio (nube o disco en otro inmueble).

#### 6. Errores frecuentes o confusiones
- Guardar respaldos en la misma computadora o en la misma mochila.
- No probar nunca que el archivo de proyecto realmente abra desde el respaldo.
- Subir decenas de gigabytes de *caché* temporal a la nube desperdiciando espacio.
- Olvidar documentar qué fuente tipográfica, música o LUT se usó.

#### 7. Resumen de ideas esenciales
- La regla **3-2-1** protege tu trabajo: 3 copias, 2 medios distintos, 1 fuera de sitio.
- Usa fechas ISO (`AAAA-MM-DD`) y consolida proyectos cerrados excluyendo cachés temporales.
- Un breve `README_PROYECTO.txt` con licencias, criterios y herramientas IA hace que tus proyectos sean reutilizables y delegables.

---

### Cuadro comparativo de referencia

| Pilar del Módulo 6 | Práctica clave | Riesgo si se descuida | Herramientas / referencia |
| :--- | :--- | :--- | :--- |
| *Pipeline* integral | *Picture lock* antes de acabados y `9:16` | Retrabajo constante y caos | Descript, Premiere, DaVinci, CapCut |
| Pruebas A/B | Una variable por prueba (CTR / `0–5 s`) | Decisiones por intuición | YouTube Studio, Meta Ads, hojas de control |
| Ética y licencias | C2PA, etiquetas IA, *Creative Commons* | Desconfianza o reclamos | C2PA, YouTube/TikTok/Meta, WIPO/USCO |
| Archivo y 3-2-1 | 3 copias, 2 medios, 1 fuera + `README` | Pérdida total de proyectos | SSD + HDD/NAS + nube segura |

## E. Evaluación del módulo

### Pregunta 1
En un *pipeline* con IA, ¿en qué momento conviene derivar las versiones verticales `9:16` y `4:5` a partir del video principal `16:9`?
- A) Antes de ordenar los brutos.
- B) Apenas se aprueba el guion escrito, antes de grabar.
- C) Después del *picture lock* (estructura y ritmo aprobados) para evitar rehacer recortes si cambia la historia.
- D) Nunca; deben editarse completamente a ciegas sin ver el master.

**Respuesta correcta:** C
**Retroalimentación:** Bloquear primero la estructura (*picture lock*) evita duplicar trabajo en subtítulos, color y reencuadres verticales.

### Pregunta 2
Un video tiene excelente retención del 68 %, pero muy baja tasa de clics (`CTR`) en recomendaciones. ¿Qué prueba A/B conviene lanzar primero?
- A) Probar una nueva portada y un título más claro sin modificar el interior del video.
- B) Cambiar la música del minuto cinco.
- C) Borrar el video y volverlo a exportar en `60 fps`.
- D) Acortar los créditos finales en dos segundos.

**Respuesta correcta:** A
**Retroalimentación:** Alta retención con bajo `CTR` indica buen contenido pero empaque poco atractivo; prueba portada y título aislando esa variable.

### Pregunta 3
Quieres saber si tu nuevo gancho visual funciona mejor que empezar con un saludo. ¿Qué regla hace válida tu prueba A/B?
- A) Cambiar gancho, música, duración y portada al mismo tiempo.
- B) Mantener todo igual y cambiar solo el gancho (`0–5 s`) midiendo la retención inicial en condiciones comparables.
- C) Declarar ganador al video tras 30 vistas.
- D) Usar un título engañoso que no coincida con el video.

**Respuesta correcta:** B
**Retroalimentación:** Aislar una sola variable en condiciones comparables permite atribuir la mejora con claridad al gancho.

### Pregunta 4
¿Qué estándar abierto permite adjuntar metadatos verificables de origen e historial de edición (*Content Credentials*) en archivos digitales?
- A) `WAV`
- B) `CBR`
- C) `SRT`
- D) `C2PA`

**Respuesta correcta:** D
**Retroalimentación:** C2PA (*Coalition for Content Provenance and Authenticity*) define credenciales de contenido para documentar procedencia y cambios con transparencia.

### Pregunta 5
Publicas un video educativo donde generaste escenas fotorrealistas con IA que simulan hechos históricos como si fueran filmaciones reales. ¿Qué práctica es la más responsable?
- A) Ocultarlo para que la audiencia piense que es material de archivo real.
- B) Activar la divulgación de contenido alterado/sintético de la plataforma (YouTube, TikTok o Meta) y aclararlo brevemente en pantalla o descripción.
- C) Exportar a `480p` para que nadie note la IA.
- D) Quitar todos los créditos del proyecto.

**Respuesta correcta:** B
**Retroalimentación:** Las plataformas exigen declarar contenido realista generado o alterado con IA; la transparencia protege la credibilidad del canal.

### Pregunta 6
Encuentras una pista musical gratuita con licencia `CC BY-NC` para un anuncio pagado de un cliente. ¿Puedes usarla?
- A) No; `NC` restringe el uso comercial y promocional, por lo que conviene usar una pista `CC BY`, `CC0` o licencia comercial documentada.
- B) Sí, porque no pagaste por descargarla.
- C) Sí, si la aceleras un 5 %.
- D) Sí, si bajas el volumen por debajo de `-10 dB`.

**Respuesta correcta:** A
**Retroalimentación:** `CC BY-NC` prohíbe usos comerciales; en anuncios o patrocinios se requieren pistas que autoricen expresamente uso comercial.

### Pregunta 7
Antes de clonar la voz de una persona real mediante IA para actualizar anuncios de una marca, ¿qué condición ética es indispensable?
- A) Que el clip dure menos de diez segundos.
- B) Usar música libre de derechos.
- C) Contar con consentimiento explícito y documentado de esa persona.
- D) Exportar en `H.265`.

**Respuesta correcta:** C
**Retroalimentación:** Clonar la identidad vocal o visual de alguien exige autorización explícita y documentada, independientemente de la duración.

### Pregunta 8
¿Cuál de las siguientes configuraciones cumple realmente la regla de respaldo **3-2-1**?
- A) Tres carpetas iguales dentro del mismo SSD de la laptop.
- B) El original en un SSD interno, una copia en un HDD externo local y una tercera copia en la nube o en un disco guardado en otro inmueble.
- C) Dos copias en dos memorias USB guardadas siempre dentro de la misma mochila.
- D) Subir únicamente el `MP4` final a Instagram sin guardar brutos ni proyecto.

**Respuesta correcta:** B
**Retroalimentación:** La regla 3-2-1 exige 3 copias, en 2 medios físicos distintos, con al menos 1 fuera de la ubicación principal.

### Pregunta 9
Al archivar un proyecto cerrado para liberar espacio en tu disco de trabajo, ¿qué elemento NO conviene subir a tu respaldo en nube porque se regenera solo y ocupa espacio innecesario?
- A) El archivo de proyecto (`.prproj`, `.drp`).
- B) Los comprobantes de licencias y el `README_PROYECTO.txt`.
- C) Los archivos de *caché* y previsualizaciones temporales.
- D) Los clips originales de cámara.

**Respuesta correcta:** C
**Retroalimentación:** Las cachés y *renders* temporales pueden regenerarse en cualquier momento; respaldar brutos, proyecto, licencias y salidas finales optimiza costo y tiempo.

### Pregunta 10
¿Qué aporta incluir un breve `README_PROYECTO.txt` con tipografías, LUTs, IA utilizada, licencias y `LUFS` en la carpeta maestra?
- A) Permite saltar el control de calidad del audio.
- B) Convierte automáticamente archivos `H.264` en `ProRes`.
- C) Reemplaza la necesidad de respaldar los brutos.
- D) Facilita que tú u otro editor reabra, corrija o delegue el proyecto meses después manteniendo consistencia técnica y legal.

**Respuesta correcta:** D
**Retroalimentación:** La documentación breve conserva la memoria operativa del proyecto para reediciones, auditorías y trabajo en equipo.

## F. Cierre

### Síntesis
Este módulo integró el cierre completo de la producción moderna asistida por IA: un *pipeline* disciplinado que separa estructura (*picture lock*) de acabados y derivados verticales; pruebas A/B simples orientadas por métricas reales (`CTR`, `0–5 s`, finalización); ética, transparencia IA (**C2PA** y divulgación en plataformas) junto con verificación básica de licencias; y un sistema escalable de archivo bajo la regla **3-2-1** con documentación clara.

### Conceptos clave
- ***Pipeline* y *picture lock*:** Aprobación por etapas antes de color, subtítulos y derivados `9:16`.
- **Pruebas A/B:** Una variable por experimento (portada, gancho, duración).
- **Transparencia IA y licencias:** C2PA, etiquetas de plataforma, *Creative Commons* (`BY`, `NC`, `ND`, `CC0`).
- **Archivo 3-2-1:** 3 copias, 2 medios, 1 fuera de sitio + `README_PROYECTO.txt`.

### Qué debes dominar antes de avanzar
- Diagramar tu *pipeline* semanal separando armado inicial, *picture lock*, acabados y derivación vertical.
- Diseñar una prueba A/B sencilla de gancho o portada y medirla con `CTR` o retención inicial.
- Identificar cuándo divulgar uso de IA y qué restricciones implica una licencia `CC BY-NC`.
- Comprobar que tus proyectos activos tengan respaldo en regla 3-2-1 y nomenclatura limpia.

### Referencias bibliográficas verificadas
- **C2PA — Content Credentials & Specification:** [https://c2pa.org/](https://c2pa.org/) y [https://spec.c2pa.org/](https://spec.c2pa.org/)
- **YouTube Help — Divulgación de contenido alterado o sintético:** [https://support.google.com/youtube/](https://support.google.com/youtube/)
- **TikTok Support — Etiquetado de contenido generado por IA:** [https://support.tiktok.com/](https://support.tiktok.com/)
- **Meta Business Help Center — Información de IA:** [https://www.facebook.com/business/help/](https://www.facebook.com/business/help/)
- **Creative Commons — Licencias:** [https://creativecommons.org/share-your-work/cclicenses/](https://creativecommons.org/share-your-work/cclicenses/)
- **WIPO / OMPI — Propiedad intelectual:** [https://www.wipo.int/](https://www.wipo.int/)
- **U.S. Copyright Office — Artificial Intelligence:** [https://www.copyright.gov/ai/](https://www.copyright.gov/ai/)
- **Blackmagic Design — DaVinci Resolve Training:** [https://www.blackmagicdesign.com/products/davinciresolve/training](https://www.blackmagicdesign.com/products/davinciresolve/training)
- **Adobe Learn — Tutoriales Creative Cloud:** [https://helpx.adobe.com/creative-cloud/tutorials-explore.html](https://helpx.adobe.com/creative-cloud/tutorials-explore.html)
