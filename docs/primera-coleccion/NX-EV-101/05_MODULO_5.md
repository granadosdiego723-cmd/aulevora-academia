# AULEVORA — Academia Digital — PRIMERA COLECCIÓN ACADÉMICA

---

# MÓDULO 5: Revelado Digital, Color y Exportación

**Curso:** Fotografía Digital: Técnica, Composición y Revelado Profesional (`AU-EV-101`) | **Nivel:** AULEVORA Oficial | **Escuela:** AULEVORA Media & Production

---

## A. Identificación

- **Número y nombre del módulo:** Módulo 5 — Revelado Digital, Color y Exportación.
- **Duración estimada:** 2 horas (120 minutos: 30 % ciencia de archivos y perfiles de color / 70 % flujo real de revelado no destructivo y exportación técnica).
- **Objetivo particular:** Revelar archivos `RAW/DNG` siguiendo una secuencia lógica no destructiva aplicable en **Adobe Lightroom**, **Darktable** (gratuito) o **Snapseed** móvil, logrando color natural, texturas limpias y exportaciones exactas para web/Instagram frente a impresión.
- **Resultados de aprendizaje del módulo:**
  1. Diferenciar técnicamente **`RAW` (`12–14 bits`) frente a `JPEG` (`8 bits`)** y aprovechar el margen real del negativo digital para rescatar luces, sombras y Balance de Blancos.
  2. Aplicar un **flujo ordenado de revelado no destructivo**: corrección de lente/horizonte, Balance de Blancos, exposición, recuperación tonal y curva en S sutil.
  3. Refinar el color selectivamente mediante **HSL** protegiendo el canal de piel, controlar ruido cromático y de luminancia sin plastificar texturas y dosificar **nitidez con máscara**.
  4. Configurar parámetros precisos de **exportación para Instagram/web (`sRGB`, dimensiones y calidad)** frente a **impresión fotográfica (`300 PPI`, resolución nativa y gestión ICC)**.

---

## B. Introducción

Muchos aficionados asocian «editar una fotografía» con aplicar un filtro exagerado que aplasta los colores y delata artificio en un segundo. El **revelado digital profesional** es exactamente lo opuesto: es la continuación contemporánea del laboratorio analógico, donde interpretas con precisión los datos crudos de tu sensor para revelar la luz, el volumen y la atmósfera auténtica que viste en el momento del disparo.

Un revelado impecable nunca hace que el espectador piense *«qué filtro usó»*; hace que piense *«qué luz, qué color y qué nitidez tan extraordinarias»*.

**Importancia del módulo:** Aquí aprendes un flujo universal de cinco pasos que funciona exactamente igual en **Lightroom**, **Darktable** (gratuito y de código abierto) y **Snapseed** móvil (con soporte nativo para `DNG`), además de dominar los ajustes técnicos de exportación que evitan colores apagados en Instagram o píxeles rotos al imprimir.

**Relación curricular:**
- **Módulo anterior:** En el **Módulo 4** capturaste archivos `RAW/DNG` sólidos en cuatro géneros reales aplicando el Checklist de 5 Segundos.
- **Módulo siguiente:** En el **Módulo 6** organizarás tus fotografías reveladas mediante *culling* en dos pasadas, respaldo `3-2-1`, metadatos `IPTC` y curaduría de tu miniserie de portafolio.

---

## C. Temas desarrollados

### Lección 5.1: Diferencia práctica entre `RAW` y `JPEG`: por qué el `RAW` salva luces y sombras

#### 1. Título

Diferencia práctica entre `RAW` y `JPEG`: por qué el `RAW` salva luces y sombras

#### 2. Objetivo

Comprender qué información retiene el archivo `RAW/DNG` frente a la compresión destructiva del `JPEG` para decidir con criterio cuándo disparar en `RAW` y cómo maximizar su rango dinámico.

#### 3. Explicación conceptual completa

Cuando disparas en **`JPEG`**, el procesador interno de tu cámara o teléfono interpreta la lectura del sensor, incrusta definitivamente el Balance de Blancos, aplica contraste y enfoque fijos, comprime los tonos a **`8 bits` por canal** (`256` niveles por canal RGB) y **descarta para siempre** toda la información sobrante para entregar un archivo ligero listo para compartir. Si después intentas recuperar unas nubes muy brillantes o aclarar un rostro en sombra profunda, aparecen bandas escalonadas (*banding*), bloques de compresión y manchas sucias porque esos datos fueron borrados al disparar.

Cuando disparas en **`RAW`** (`.CR3`, `.NEF`, `.ARW`, `.RAF` en cámaras o **`.DNG`** en smartphones modo Pro), el sensor guarda los datos crudos sin compresión destructiva a **`12` o `14 bits` por canal** (`4 096` a `16 384` niveles tonales por canal). Ese negativo digital proporciona tres ventajas prácticas inigualables:

1. **Recuperación real de rango dinámico:** Rescatas detalle fino en altas luces próximas al blanco y levantas sombras oscuras manteniendo degradados limpios.
2. **Balance de Blancos `100 %` reversible:** Si fotografiaste por error en `3200K` bajo luz solar, en `RAW` cambias a `5500K` en un clic con idéntica pureza que si lo hubieras ajustado en cámara.
3. **Edición no destructiva:** Ningún deslizador altera el archivo original; tus ediciones se almacenan como instrucciones de texto reversibles (archivos *sidecar* `.xmp` o catálogo).

#### 4. Desarrollo de los conceptos principales

| Criterio técnico | Archivo `RAW` / `DNG` | Archivo `JPEG` |
| :--- | :--- | :--- |
| **Profundidad de color** | `12–14 bits` (`4 096–16 384` niveles/canal) | `8 bits` (`256` niveles/canal) |
| **Compresión** | Sin pérdida visual (datos crudos del sensor) | Con pérdida irreversible |
| **Cambio de Balance de Blancos** | Totalmente reversible sin degradación | Limitado; introduce tintes y bandas |
| **Recuperación de luces/sombras** | Muy alta (`+2` a `+3` pasos en sombras, `~1–2` en luces) | Muy baja; rompe degradados rápido |
| **Peso aproximado** | `15–50 MB` por toma | `2–8 MB` por toma |
| **Uso óptimo** | Sesiones importantes, alto contraste, nocturna, portafolio | Registro rápido sin edición o envíos inmediatos |

- **Opción híbrida (`RAW + JPEG`):** Si estás aprendiendo o un cliente pide ver avances rápidos al momento, dispara en `RAW + JPEG` (disponible en casi todas las cámaras y muchos teléfonos Pro): compartes el `JPEG` solo como referencia y revelas el `RAW` para tu entrega definitiva.

#### 5. Ejemplo concreto

Capturas una iglesia histórica al atardecer con el cielo dorado brillante y la fachada en sombra. Sobre la copia `JPEG`, bajar Altas luces convierte las nubes en gris sucio sin textura y subir Sombras llena la piedra de motas verdosas. Sobre el archivo `RAW`/`DNG` del mismo instante, bajar Altas luces (`-65`) y levantar Sombras (`+45`) recupera limpiamente tanto el dorado de las nubes como la cantera detallada del edificio.

#### Profundización aplicada: Rescate de una sesión de graduación en exteriores en Puebla

Un estudiante cubrió la graduación al aire libre de un familiar con togas negras bajo sol fuerte de las 4:00 p. m. Como había activado `RAW` siguiendo el Checklist de 5 Segundos, pudo proteger la piel iluminada y las camisas blancas sin quemar el histograma, sabiendo que las togas negras quedarían un poco oscuras en cámara.

Al abrir los `RAW` en **Darktable**, levantó suavemente las sombras de las togas, redujo los brillos intensos en el cielo y corrigió un ligero tinte verdoso rebotado del pasto sobre los rostros. Si hubiera disparado únicamente en `JPEG`, las togas se habrían llenado de ruido grisáceo y los rostros habrían quedado manchados.

#### Caso rápido de diagnóstico: «Mis fotos `RAW` se ven más apagadas que mis `JPEG`»

Es la primera duda de casi todo principiante al activar `RAW`: al abrirlos en pantalla se ven más planos, menos saturados y con menor nitidez que los `JPEG` automáticos del teléfono o cámara. **Motivo:** No es falta de calidad; es la prueba de que el archivo está crudo, sin el contraste ni la saturación prefabricados del fabricante, dejando en tus manos el control total de luz, contraste y color.

#### Análisis paso a paso en la práctica: Cómo activar `RAW/DNG` hoy en tu equipo

1. **En cámara *mirrorless*/DSLR:** Entra a *Menú > Calidad de imagen* y selecciona **`RAW`** (o `RAW + JPEG Fine`).
2. **En smartphone Android:** Abre la app de Cámara → modo **Pro** → ícono superior **`RAW` / `DNG`** (o usa *Open Camera* activando *Camera2 API > RAW DNG*).
3. **En iPhone compatible:** Entra a *Configuración > Cámara > Formatos* y activa **Apple ProRAW** (o utiliza una app con captura `DNG`), luego enciende el botón `RAW` en el visor cuando la escena lo amerite.
4. **Reserva espacio suficiente:** Un viaje o sesión de 100 fotos `RAW` ocupa entre `2` y `4 GB`; limpia memoria antes de salir.
5. **Recuerda exportar siempre al terminar:** Comparte `JPEG sRGB` revelados, nunca los archivos `RAW` sin procesar.

#### Reflexión guiada y autochequeo

**Pregunta:** Fotografiaste un paisaje en `RAW`, pero el cielo quedó completamente cortado fuera del límite derecho del histograma (`+3 EV` sobreexpuesto). ¿El formato `RAW` podrá reconstruir las nubes que había en esa zona?

**Análisis guiado:** **No.** Cuando un píxel alcanza la saturación absoluta del sensor (blanco puro `255` en los tres canales), no existe información registrada que recuperar. `RAW` ofrece enorme margen en zonas cercanas al límite, pero **nunca sustituye una buena medición de exposición** protegiendo altas luces en cámara.

#### 6. Errores frecuentes o confusiones

- **Mito:** «Disparar en `RAW` arregla fotos movidas o fuera de foco». **Realidad:** `RAW` maximiza luz, color y rango dinámico, pero nunca reemplaza nitidez óptica ni velocidad segura.
- **Mito:** «El `RAW` se sube directamente a Instagram o WhatsApp». **Realidad:** Es tu negativo maestro; siempre debes revelarlo y exportarlo en `JPEG sRGB`.
- **Mito:** «Todos los `RAW` son iguales y se abren en cualquier programa viejo». **Realidad:** Cada marca usa su extensión (`.CR3`, `.NEF`, `.ARW`) y conviene mantener actualizado tu revelador (Lightroom, Darktable o Adobe DNG Converter gratuito).

#### 7. Resumen de ideas esenciales

- `RAW/DNG` guarda `12–14 bits` sin compresión destructiva, multiplicando el margen de recuperación de luces, sombras y Balance de Blancos.
- Un `RAW` luce plano al inicio porque espera tus decisiones editoriales de revelado.
- Activa `RAW` en toda sesión relevante y protégelo siempre con exposición sin altas luces quemadas.

---

### Lección 5.2: Flujo de revelado no destructivo: Lightroom, Darktable y Snapseed

#### 1. Título

Flujo de revelado no destructivo: Lightroom, Darktable y Snapseed

#### 2. Objetivo

Ejecutar una secuencia lógica y universal de revelado base (geometría, balance de blancos, exposición, rango tonal y curva) aplicable en cualquier revelador de escritorio o móvil.

#### 3. Explicación conceptual completa

El principal obstáculo al aprender revelado digital es el desorden: mover primero saturación, luego probar diez *presets*, después tocar contraste y terminar con colores irreales. Todo revelador serio —**Adobe Lightroom**, **Darktable** (gratuito, código abierto y de nivel profesional) y **Snapseed** (gratuito en móvil con motor `RAW/DNG`)— responde a la misma **secuencia lógica de cinco pasos**:

1. **Correcciones ópticas y geometría:** Activa el perfil de lente (corrige viñeteado y distorsión de barril) y elimina aberración cromática (halos morados/verdes en bordes de alto contraste). Nivela el horizonte con precisión y ajusta el recorte solo si es estrictamente necesario.
2. **Balance de Blancos (`Temperatura` y `Matiz`):** Usa el cuentagotas sobre un gris/blanco neutro real o ajusta manualmente hasta que blancos y tonos de piel luzcan fieles sin dominantes.
3. **Exposición y recuperación de rango:** Ajusta **Exposición** guiándote por los medios tonos (especialmente el rostro o sujeto principal). Baja **Altas luces** para recuperar detalle en zonas luminosas y levanta **Sombras** con moderación para revelar textura sin aplanar la foto.
4. **Anclaje de punto blanco y punto negro:** Ajusta **Blancos** y **Negros** observando el histograma para que la fotografía tenga riqueza y contraste real sin quemar ni empastar extremos.
5. **Curva de tonos (Curva en «S» suave):** Eleva sutilmente el cuarto superior (luces) y baja apenas el cuarto inferior (sombras) para añadir profundidad tridimensional mucho más refinada que empujar el deslizador bruto de Contraste.

#### 4. Desarrollo de los conceptos principales

| Paso del flujo | En **Lightroom / Lr Mobile** | En **Darktable** (gratuito) | En **Snapseed** (móvil gratuito) |
| :--- | :--- | :--- | :--- |
| **1. Óptica / Nivel** | Correcciones de lente + Recortar | Corrección de lente + Rotar y perspectiva | Recortar + Rotar / Perspectiva |
| **2. Color neutro** | Temperatura + Matiz | Calibración de color / Balance de blancos | Balance de blancos (`RAW` / Ajustar) |
| **3. Luz y tono** | Exposición, Altas luces, Sombras, Blancos, Negros | Exposición + Fílmico RGB / Sigmoid | Revelado `RAW` + Mejorar foto |
| **4. Contraste fino** | Curva de tonos (S sutil) | Curva tonal / Ecualizador de tonos | Curvas (RGB) |

- **La regla del `70 %` (antídoto contra la sobre-edición):** Al terminar de revelar, descansa la vista `30 segundos`, pulsa la tecla de comparación «antes y después» y reduce un `20–30 %` cualquier deslizador agresivo. La vista se acostumbra rápidamente al exceso de contraste y saturación.
- **Revelado por lotes coherente:** Revela una foto representativa de la escena y sincroniza únicamente ajustes base (perfil de lente, WB, curva, estilo) hacia el resto de tomas bajo la misma luz para sostener unidad de serie en minutos.

#### 5. Ejemplo concreto

Abres un archivo `.DNG` capturado con tu celular en un mercado artesanal dentro de **Snapseed** (o un `.ARW` de cámara en **Darktable**). En menos de tres minutos: enderezas el horizonte `1.1°`, neutralizas un ligero tinte frío fijando Balance de Blancos diurno, bajas Altas luces `-50` para rescatar la textura del toldo blanco, subes Sombras `+30` para iluminar limpiamente el rostro del artesano, fijas Negros en `-12` para devolver contraste y trazas una curva en S delicada. La foto respira naturalidad y profundidad.

#### Profundización aplicada: Migración a software gratuito sin perder calidad profesional

Un fotógrafo aficionado en Veracruz pensaba que no podía revelar profesionalmente sus `RAW` porque no deseaba pagar suscripciones mensuales. Instaló **Darktable** en su laptop (y **Snapseed** en su teléfono para pruebas rápidas en campo).

Al aplicar exactamente la secuencia universal de cinco pasos —usando *Exposición*, *Calibración de color*, *Sigmoid/Fílmico RGB* y *Ecualizador de tonos*— logró revelados indistinguibles de un flujo comercial, comprobando que el resultado depende de **entender luz y color**, no del precio del software.

#### Caso rápido de diagnóstico: Aspecto plano artificial («efecto HDR antiguo»)

Abres un retrato en exterior y empujas por costumbre `Altas luces -100` y `Sombras +100`. De inmediato aparecen halos grisáceos alrededor del cabello y el rostro pierde por completo volumen tridimensional. **Solución:** Devuelve ambos deslizadores hacia valores moderados (`Altas luces -35` a `-60`, `Sombras +20` a `+40`) y restablece el punto **Negro** (`-10` a `-20`) mirando el histograma para recuperar sombras limpias y profundidad real.

#### Análisis paso a paso en la práctica: Revela tu primer `RAW` en 5 minutos

1. **Ajusta el brillo de tu pantalla al `50–65 %`** en una habitación con luz normal (nunca al `100 %` a oscuras).
2. **Activa corrección de lente y endereza horizontes/verticales.**
3. **Neutraliza Balance de Blancos** antes de tocar cualquier otro color.
4. **Equilibra Exposición, Luces, Sombras, Blancos y Negros** guiándote por el histograma.
5. **Añade curva en S sutil**, descansa la vista 20 segundos y compara el antes/después aplicando la regla del `70 %`.

#### Reflexión guiada y autochequeo

**Pregunta:** Revelaste diez fotos de noche en un cuarto totalmente a oscuras con el brillo de tu monitor al `100 %`. Al enviarlas por celular a un cliente te dice que todas se ven demasiado oscuras. ¿Por qué pasó y cómo lo evitas?

**Análisis guiado:** Un monitor al `100 %` de brillo en un cuarto oscuro hace que tu ojo perciba brillante una fotografía que en realidad está subexpuesta `-1` a `-1.5 EV`. Trabaja con luz ambiental moderada, brillo de pantalla alrededor del `50–60 %` y **valida siempre la luminosidad con el histograma**.

#### 6. Errores frecuentes o confusiones

- **Mito:** «Aplicar un *preset* popular al principio arregla una foto mal expuesta». **Realidad:** Los *presets* asumen exposición y Balance de Blancos ya equilibrados; aplicarlos primero multiplica cualquier defecto técnico.
- **Mito:** «Un software gratuito como Darktable o Snapseed limita el resultado final». **Realidad:** Ambos operan sobre datos `RAW/DNG` reales de forma no destructiva con calidad plenamente profesional.
- **Mito:** «Mientras más deslizadores mueva, más profesional es el revelado». **Realidad:** Los mejores revelados mueven pocos controles con precisión quirúrgica.

#### 7. Resumen de ideas esenciales

- Respeta siempre la secuencia: óptica/horizonte → WB → exposición/tono → blancos/negros → curva en S.
- El flujo es 100 % transferible entre Lightroom, Darktable gratuito y Snapseed móvil.
- Aplica la regla del `70 %` y controla el brillo del monitor guiándote por el histograma.

---

### Lección 5.3: Color (HSL), tonos de piel, reducción de ruido y enfoque selectivo

#### 1. Título

Color (HSL), tonos de piel, reducción de ruido y enfoque selectivo

#### 2. Objetivo

Modular colores por canal sin distorsionar la piel humana, equilibrar reducción de ruido preservando texturas orgánicas y aplicar nitidez localizada únicamente en bordes importantes.

#### 3. Explicación conceptual completa

Con la luz y el contraste resueltos, llega el refinamiento fino de color y textura. En vez de empujar el deslizador de **Saturación** global (que infla todos los canales por igual, quema rojos/amarillos y vuelve anaranjada la piel), utiliza dos herramientas precisas:

1. **Intensidad (*Vibrance*):** Eleva progresivamente los colores más apagados mientras protege automáticamente los tonos ya saturados y la piel humana.
2. **Panel HSL (Matiz / *Hue*, Saturación y Luminancia):** Controla independientemente ocho familias cromáticas (`Rojo, Naranja, Amarillo, Verde, Aguamarina, Azul, Púrpura, Magenta`).
   - **Tono de piel natural:** Reside fundamentalmente en el canal **Naranja** (con apoyo menor en Rojo y Amarillo). Si una piel luce muy intensa o rojiza, bajar ligeramente la *Saturación del Naranja* (`-5` a `-15`) y elevar suavemente su *Luminancia* (`+5` a `+15`) devuelve luminosidad y salud natural sin tocar el fondo.
   - **Cielos y follaje elegantes:** Bajar un poco la *Saturación del Verde* (`-15`) evita verdes neón artificiales; bajar la *Luminancia del Azul* (`-10` a `-20`) profundiza un cielo claro al instante.

En **Reducción de ruido**, distingue siempre ambos canales:
- **Ruido de color (motas moradas y verdes):** Límpialo casi totalmente (`~25` en Lightroom o eliminación cromática en Darktable); despeja las sombras sin sacrificar nitidez.
- **Ruido de luminancia (grano fino tipo película):** Modéralo con cautela (`10–35` según ISO). Llevarlo a extremos borra poros, pestañas y tramas de tela produciendo un acabado plástico artificial.

Para el **Enfoque (Nitidez)**, usa siempre el control de **Máscara (*Masking*)**: al deslizarlo hacia la derecha (`60–85` en retratos, previsualizando con `Alt`/`Option` en Lightroom), la nitidez actúa **exclusivamente sobre bordes nítidos** (ojos, labios, líneas arquitectónicas) y deja intactos el cielo, la piel lisa y el *bokeh* sin amplificar grano.

#### 4. Desarrollo de los conceptos principales

| Control de refinamiento | Para qué sirve | Rango seguro habitual | Efecto si se exagera |
| :--- | :--- | :---: | :--- |
| **Intensidad (*Vibrance*)** | Revitaliza tonos apagados cuidando piel | `+10` a `+25` | Colores sobrecargados poco creíbles |
| **HSL — Canal Naranja** | Refina calidez y brillo de la piel | Sat `-10..0` · Lum `0..+15` | Piel grisácea (muy bajo) o radiactiva (muy alto) |
| **Ruido de color vs. Luminancia** | Limpia motas cromáticas y grano alto | Color `20–30` · Lum `10–35` | Texturas derretidas tipo «cera» o acuarela |
| **Enfoque + Máscara** | Afila contornos sin granular fondos | Enfoque `35–55` · Máscara `60–85` | Halos blancos duros y ruido en el *bokeh* |

- **Claridad / Textura con criterio:** Evita subir *Claridad* sobre retratos (endurece ojeras y arrugas); úsala con mesura (`+10` a `+20`) en arquitectura, madera, paisajes o producto rústico.
- **Reducción de ruido con IA (cuando está disponible):** Herramientas modernas sobre `RAW` (*Denoise IA* en Lightroom o perfiles avanzados de Darktable) rescatan sorprendentemente tomas de `ISO 6400`, siempre que se apliquen a intensidad moderada (`30–50 %`) para conservar microtextura orgánica.

#### 5. Ejemplo concreto

Revelas un retrato nocturno tomado a `ISO 3200` frente a luces de calle. Las sombras presentan motas verdes/magenta y la piel absorbió un exceso de rojo. Aplicas reducción de **ruido de color (`25`)**, **luminancia moderada (`22`)** para mantener textura de cejas y suéter, suavizas el canal **Naranja** en HSL (`Saturación -8`, `Luminancia +8`), y aplicas **Enfoque (`45`) con Máscara (`75`)** para afilar únicamente los ojos dejando el fondo nocturno cremoso y limpio.

#### Profundización aplicada: Armonía de color en fotografía de naturaleza y retrato exterior

Un fotógrafo de retratos en parques notaba que sus fotos siempre lucían «chillonas» aunque el rostro estuviera bien iluminado. Al revisar en HSL descubrió que el césped y los árboles bajo sol lateral producían un verde amarillento muy saturado que competía visualmente con la cara del retratado.

Bastó reducir la *Saturación del Verde* (`-20`) y desplazar ligeramente el *Matiz del Amarillo/Verde* hacia un tono bosque más sobrio en HSL: instantáneamente el rostro recobró todo el protagonismo y toda la serie adquirió una paleta editorial coherente.

#### Caso rápido de diagnóstico: Retrato con rostro «de cera» y sin poros

Aplicaste `Reducción de luminancia +85` y `Claridad -40` en un retrato a `ISO 1600` intentando suavizar el grano. El resultado eliminó cejas, pestañas y textura real de la piel haciendo que la persona parezca una figura de plástico. **Corrección:** Mantén *Claridad* cerca de `0`, reduce *Luminancia* a `20–30` y acepta un micro-grano fino: el grano monocromático sutil se percibe natural y cinematográfico en pantalla e impresión.

#### Análisis paso a paso en la práctica: Pulido de color y detalle en 4 pasos

1. **Prefiere *Intensidad* (`+10` a `+20`)** en vez de *Saturación* global.
2. **Audita piel, cielo y vegetación en HSL:** ajusta sutilmente Naranja (piel), Azul (cielo) y Verde (follaje).
3. **Zoom al `100 %` en sombras para ruido:** limpia ruido de color primero y dosifica luminancia hasta conservar textura real.
4. **Aplica Enfoque con Máscara alta (`60–85`)** revisando que los bordes se vean limpios sin halos blancos.

#### Reflexión guiada y autochequeo

**Pregunta:** En un retrato con fondo de cielo azul claro y ojos muy nítidos, subiste el Enfoque a `+70` dejando la Máscara en `0`. Al ampliar el cielo ves mucho grano artificial. ¿Qué único deslizador corrige el cielo sin quitar nitidez a los ojos?

**Análisis guiado:** Sube la **Máscara (*Masking*)** del panel de Enfoque hacia `65–80`. Así el algoritmo desactiva la nitidez sobre el cielo liso y la mantiene exclusivamente sobre los contornos contrastados de ojos, pestañas y cabello.

#### 6. Errores frecuentes o confusiones

- **Mito:** «Subir saturación `+50` hace las fotos más impactantes». **Realidad:** Satura canales al extremo, rompe degradados en pétalos/cielos y produce pieles anaranjadas artificiales.
- **Mito:** «El objetivo de la reducción de ruido es dejar `0 %` grano». **Realidad:** Eliminar todo el grano borra el detalle fino; el objetivo es eliminar motas de color y suavizar el grano sin perder realismo.
- **Mito:** «La *Claridad* siempre da más nitidez». **Realidad:** *Claridad* aumenta el contraste de tonos medios (microcontraste) y suele generar halos oscuros si se abusa.

#### 7. Resumen de ideas esenciales

- Usa *Intensidad* y **HSL** (cuidando siempre el canal Naranja en retratos) en lugar de saturación global bruta.
- Elimina ruido de color, dosifica el ruido de luminancia y conserva microtextura orgánica.
- Combina siempre Enfoque moderado con una **Máscara** adecuada para proteger cielos y *bokeh*.

---

### Lección 5.4: Exportación óptima para Instagram/Web vs. Impresión (`sRGB` y `300 PPI`)

#### 1. Título

Exportación óptima para Instagram/Web vs. Impresión (`sRGB` y `300 PPI`)

#### 2. Objetivo

Configurar perfiles de color, dimensiones en píxeles, resolución `PPI` y nitidez de salida para garantizar fidelidad cromática y máxima nitidez tanto en plataformas digitales como en papel impreso.

#### 3. Explicación conceptual completa

Uno de los fallos técnicos más frustrantes ocurre al final del proceso: revelas durante veinte minutos una foto impecable, pero al publicarla en Instagram o enviarla a un cliente los colores aparecen lavados y verdosos, o los bordes se pixelan por recompresión agresiva. Casi siempre la causa reside en dos parámetros de exportación mal configurados: **el espacio de color** y **las dimensiones en píxeles**.

1. **Espacio de color (`sRGB` obligatorio para pantallas y web):** Aunque los reveladores trabajen internamente en espacios amplios (`ProPhoto RGB` o `Adobe RGB`), los navegadores web, aplicaciones móviles y redes sociales interpretan **`sRGB`**. Exportar en `Adobe RGB` o `ProPhoto RGB` para publicar en internet provoca que las plataformas ignoren el perfil y muestren colores apagados y pieles grises.
2. **Dimensiones controladas para Instagram y Web:** Subir archivos enormes de `6000 × 4000 px` obliga al servidor de Instagram a reescalar agresivamente tu foto, degradando nitidez. Redimensionar tú mismo en exportación —**`1080 × 1350 px` (`4:5` vertical)** para Instagram (máxima visibilidad en pantalla móvil) o **`2048 px` en el borde largo** para portafolios web y Facebook— con calidad `80–85 %` y enfoque moderado para pantalla conserva todo el detalle limpio.
3. **Exportación para impresión fotográfica:** Aquí **nunca** reduzcas dimensiones. Exporta a **resolución nativa completa**, fija **`300 PPI`** (píxeles por pulgada, estándar de nitidez a distancia de lectura; gran formato visto de lejos tolera `150–240 PPI`), en `JPEG` calidad `95–100 %` o `TIFF 16 bits` según pida la imprenta, usando perfil `sRGB` o el **perfil ICC específico** entregado por el laboratorio.

#### 4. Desarrollo de los conceptos principales

| Parámetro de exportación | Instagram (`4:5` vertical) | Web / Portafolio / Galería | Impresión fotográfica profesional |
| :--- | :--- | :--- | :--- |
| **Formato** | `JPEG` | `JPEG` (o `WebP` en web) | `JPEG (95–100 %)` o `TIFF 16 bits` |
| **Espacio de color** | **`sRGB`** (obligatorio) | **`sRGB`** (obligatorio) | **`sRGB`** o perfil `ICC` del laboratorio |
| **Dimensiones en píxeles** | `1080 × 1350 px` (`4:5`) o `1080 × 1080 px` | `2048 px` en el borde largo | Resolución nativa completa (sin reducir) |
| **Resolución (`PPI`)** | No afecta en pantalla (`72–96`) | No afecta en pantalla (`72–96`) | **`300 PPI`** (gran formato: `150–240 PPI`) |
| **Calidad / Compresión** | `80–85 %` | `80–85 %` | `95–100 %` (o sin compresión en TIFF) |
| **Enfoque de salida** | Pantalla · Estándar | Pantalla · Estándar | Papel brillo o mate · Estándar/Alto |

- **Diferencia clara entre píxeles y `PPI`:** En una pantalla digital **solo importan las dimensiones en píxeles** (`1080 × 1350 px`); una foto de `1080 px` a `72 PPI` y otra de `1080 px` a `300 PPI` son idénticas en web. `PPI` únicamente indica a la impresora cuántos píxeles empaquetar por cada pulgada física de papel.

#### 5. Ejemplo concreto

Al terminar de revelar una serie de 6 retratos en **Lightroom** o **Darktable**, guardas dos *presets* de exportación reutilizables:
- **`01_WEB_IG_sRGB`:** `JPEG`, **`sRGB`**, `1080 px` ancho (`4:5`) o `2048 px` borde largo, calidad `85 %`, enfoque para pantalla estándar, metadatos de copyright incluidos.
- **`02_PRINT_300PPI`:** `JPEG` calidad `100 %` (o `TIFF`), tamaño original sin reducir, **`300 PPI`**, enfoque para papel mate/brillo.
Con dos clics entregas siempre resultados fieles sin volver a memorizar ajustes.

#### Profundización aplicada: Solución al problema de «colores apagados en Instagram»

Una fotógrafa de moda en Guadalajara exportaba sus editoriales en `Adobe RGB` pensando que «como tiene más colores se verá mejor en Instagram». Cada vez que subía una sesión, los rojos intensos se veían opacos y los rostros perdían calidez respecto a su monitor.

Al cambiar únicamente el espacio de color de salida a **`sRGB`** y fijar el borde largo en `1080 px` (`4:5`, `85 %`), los colores publicados coincidieron fielmente con su pantalla desde la primera prueba y la compresión de la red dejó de suavizar los detalles de las telas.

#### Caso rápido de diagnóstico: Entrega a cliente que se ve borrosa por mensajería

Enviaste tus fotos impecables de `2048 px` a un cliente usando el envío normal de fotos de un chat móvil; la app recomprimió los archivos a `~120 KB` llenando los degradados de cuadros pixelados. **Solución:** Comparte entregas finales siempre por enlace de galería web, carpeta en la nube (`Drive`/`Dropbox`) o enviándolas como **Archivo / Documento** sin compresión.

#### Análisis paso a paso en la práctica: Crea tus 2 *presets* permanentes de exportación

1. **Abre el cuadro de Exportar** en Lightroom o Darktable (o ajustes de exportación en Snapseed).
2. **Crea el preset Web/Redes:** Formato `JPEG`, Calidad `85 %`, Espacio **`sRGB`**, Redimensionar borde largo `2048 px` (o `1080 px` ancho para Instagram `4:5`), Enfoque Pantalla Estándar.
3. **Crea el preset Impresión:** Formato `JPEG 100 %` (o `TIFF`), sin redimensionar, **`300 PPI`**, espacio `sRGB` (o perfil ICC de imprenta), Enfoque Papel Estándar.
4. **Configura la inclusión de metadatos `IPTC` de autoría** en ambos presets (manteniendo fuera datos privados como coordenadas GPS domésticas si no son necesarias).
5. **Prueba visual:** Abre la copia exportada en tu teléfono y verifica color y nitidez antes de entregar o publicar.

#### Reflexión guiada y autochequeo

**Pregunta:** Un cliente quiere imprimir un retrato tuyo de `6000 × 4000 px` en un cuadro de `50 × 33 cm` (`~20 × 13 pulgadas`). ¿Cuántos `PPI` reales entrega ese archivo sin interpolar y es suficiente para impresión de galería?

**Análisis guiado:** `6000 px / 20 pulgadas = 300 PPI` exactos (`4000 / 13.3 = 300 PPI`). Entrega exactamente el estándar profesional de **`300 PPI`** para impresión fotográfica de alta calidad sin necesidad de inventar píxeles.

#### 6. Errores frecuentes o confusiones

- **Mito:** «Exportar a `ProPhoto RGB` da mejores colores en internet». **Realidad:** Provoca desplazamiento cromático y colores deslavados en navegadores y redes; web y redes exigen **`sRGB`**.
- **Mito:** «Cambiar `72 PPI` a `300 PPI` mejora la nitidez de una foto en Instagram». **Realidad:** En web solo importan las dimensiones en píxeles; `PPI` afecta exclusivamente a la impresión física.
- **Mito:** «Exportar en `JPEG` calidad `100 %` a `6000 px` se ve mejor en redes que `85 %` a `1080–2048 px`». **Realidad:** El archivo pesado dispara la recompresión automática agresiva de la plataforma, perdiendo más nitidez que un archivo optimizado por ti.

#### 7. Resumen de ideas esenciales

- Exporta siempre en **`sRGB`** para cualquier destino web, red social o dispositivo móvil.
- Controla tú mismo el tamaño para redes (`1080 × 1350 px` en `4:5` / `2048 px` web, calidad `80–85 %`).
- Para impresión conserva tamaño nativo completo a **`300 PPI`** y consulta el perfil ICC del laboratorio si imprimes gran formato.

---

### Cuadro comparativo de referencia (Módulo 5)

| Fase de revelado | Herramienta clave | Meta visual | Límite de seguridad |
| :--- | :--- | :--- | :--- |
| **Captura base** | `RAW` / `DNG` (`12–14 bits`) | Máximo rango dinámico | No quemar altas luces extremas |
| **Tono y luz** | WB, Exposición, Curva S | Blancos neutros y volumen | Evitar `Sombras +100` tipo *HDR* |
| **Color y detalle** | HSL (Naranja), Ruido, Máscara | Piel natural y bordes nítidos | No plastificar con reducción excesiva |
| **Salida técnica** | `sRGB` Web vs. `300 PPI` Print | Fidelidad exacta en destino | Jamás subir `ProPhoto RGB` a redes |

---

### Micro-ejercicio práctico (10–15 minutos): Revelado limpio de 1 archivo `RAW/DNG`

**Objetivo:** Aplicar el flujo completo de 5 pasos + exportación `sRGB` en la herramienta que ya tengas disponible (**Lightroom**, **Darktable** gratuito o **Snapseed** móvil).

1. **Abre tu `RAW/DNG` (1 min):** Elige una fotografía propia tomada en los Módulos 1–4 con buen contraste (ventana, exterior o nocturna).
2. **Aplica los 5 pasos en orden (8 min):**
   - Nivela horizonte y activa corrección de lente.
   - Ajusta Balance de Blancos hasta lograr tonos neutros reales.
   - Equilibra Exposición, baja Altas luces si hay zonas muy claras, levanta ligeramente Sombras y define punto negro/blanco mirando el histograma.
   - Traza una curva en S sutil y refina 1 o 2 colores en HSL (cuidando el canal Naranja si hay piel).
   - Limpia ruido de color, dosifica luminancia y aplica nitidez moderada con máscara en bordes.
3. **Regla del `70 %` + Exportación (4 min):** Descansa la vista 20 segundos, compara el antes/después (reduce `20 %` cualquier ajuste exagerado) y exporta dos copias: una **`sRGB` `2048 px`** (calidad `85 %`) para web y otra **`1080 × 1350 px` `sRGB`** para móvil.

---

## E. Evaluación del módulo

### Pregunta 1
¿Cuál es la ventaja técnica decisiva de disparar en formato `RAW`/`DNG` (`12–14 bits`) frente a `JPEG` (`8 bits`) en escenas de alto contraste?

- A) Los archivos `RAW` ocupan menos espacio en la tarjeta de memoria que los `JPEG`.
- B) `RAW` conserva miles de niveles tonales adicionales por canal que permiten recuperar altas luces, levantar sombras y corregir el Balance de Blancos sin bandas ni degradación.
- C) `RAW` se publica directamente en Instagram sin necesidad de exportar.
- D) `RAW` enfoca automáticamente sujetos desenfocados.

**Respuesta correcta:** B
**Retroalimentación:** La mayor profundidad de bits y ausencia de compresión destructiva convierten al `RAW` en un negativo digital con amplio margen de recuperación.

### Pregunta 2
En un flujo profesional de revelado no destructivo, ¿cuál es el orden más lógico para trabajar una fotografía?

- A) Aplicar primero un filtro creativo de color, luego subir saturación y al final corregir el horizonte y la exposición.
- B) Corrección óptica/horizonte → Balance de Blancos → Exposición y rango tonal (luces/sombras/blancos/negros) → Curva y HSL → Ruido y enfoque.
- C) Exportar primero a `JPEG` pequeño y revelar sobre esa copia reducida.
- D) Subir `Sombras +100` y `Altas luces -100` como primer paso obligatorio.

**Respuesta correcta:** B
**Retroalimentación:** Corregir primero geometría, color neutro y exposición base evita distorsionar colores y garantiza que los ajustes finos posteriores respondan con precisión.

### Pregunta 3
Al revelar un retrato ves que la piel del rostro quedó ligeramente rojiza y demasiado saturada, pero te gusta el resto de los colores de la ropa y el fondo. ¿Qué ajuste puntual resuelve el problema?

- A) Bajar la saturación global a `-60` dejando toda la imagen casi gris.
- B) Ajustar selectivamente en el panel **HSL** el canal **Naranja** (y ligeramente **Rojo**), reduciendo un poco su saturación y ajustando su luminancia.
- C) Subir la *Claridad* a `+80`.
- D) Cambiar el espacio de color de salida a `ProPhoto RGB`.

**Respuesta correcta:** B
**Retroalimentación:** Los tonos de piel humana residen principalmente en el canal Naranja; refinarlo en HSL corrige el rostro sin apagar los demás colores de la escena.

### Pregunta 4
Tras subir tus retratos revelados a Instagram notas que los colores se ven apagados y distintos a como lucían en tu editor. ¿Cuál es la causa más frecuente?

- A) Haber exportado en `sRGB` a `1080 px`.
- B) Haber exportado en un espacio de color amplio como `Adobe RGB` o `ProPhoto RGB` en lugar de **`sRGB`**.
- C) Haber activado la corrección de perfil de lente.
- D) Haber usado revelado no destructivo.

**Respuesta correcta:** B
**Retroalimentación:** Las redes sociales y navegadores estándar esperan **`sRGB`**; otros espacios de color sin conversión adecuada sufren desplazamiento y pérdida de saturación.

### Pregunta 5
En una fotografía tomada a `ISO 3200`, ¿qué combinación de reducción de ruido conserva el mejor aspecto natural?

- A) Llevar la reducción de luminancia al `100 %` aunque la piel quede completamente plástica.
- B) Limpiar eficazmente el **ruido de color** (motas magenta/verdes) y dosificar moderadamente el **ruido de luminancia** para conservar textura real.
- C) No tocar el ruido de color y subir el enfoque sin máscara al `100 %`.
- D) Subir la exposición `+3 EV` después de exportar a `JPEG`.

**Respuesta correcta:** B
**Retroalimentación:** Eliminar el ruido cromático limpia la imagen sin destruir detalle, mientras una reducción moderada de luminancia evita el efecto encerado artificial.

### Pregunta 6
¿Qué función cumple el control de **Máscara (*Masking*)** dentro de la herramienta de Enfoque / Nitidez?

- A) Oscurece las esquinas de la fotografía creando una viñeta.
- B) Restringe el enfoque únicamente a los bordes de alto contraste (como ojos o arquitectura) evitando amplificar el ruido en cielos lisos o fondos desenfocados.
- C) Convierte la imagen a blanco y negro.
- D) Cambia el tamaño del archivo a `300 PPI`.

**Respuesta correcta:** B
**Retroalimentación:** La máscara de enfoque protege áreas lisas y bokeh del grano innecesario, concentrando la nitidez donde el ojo busca detalle.

### Pregunta 7
¿Qué opción gratuita y de código abierto permite revelar archivos `RAW` de forma profesional y no destructiva en computadora (Windows, macOS y Linux)?

- A) **Darktable** (y alternativas libres como RawTherapee).
- B) Un visor básico de texto plano.
- C) Un compresor ZIP.
- D) Exclusivamente filtros automáticos de redes sociales.

**Respuesta correcta:** A
**Retroalimentación:** Darktable ofrece revelado no destructivo avanzado sobre `RAW`, gestión de color, curvas, máscaras y perfiles de lente sin costo de licencia.

### Pregunta 8
Vas a enviar una fotografía a un laboratorio para imprimirla en papel fotográfico en tamaño grande (`40 × 60 cm`). ¿Qué configuración de exportación es adecuada?

- A) Reducir a `1080 px` en `JPEG` calidad `60 %`.
- B) Exportar a resolución nativa completa (sin reducir píxeles), `300 PPI` (o lo indicado por la imprenta), máxima calidad (`JPEG 95–100 %` o `TIFF`) y perfil de color compatible (`sRGB` o perfil ICC del laboratorio).
- C) Hacer una captura de pantalla del celular.
- D) Subirla primero a una red social y descargarla comprimida.

**Respuesta correcta:** B
**Retroalimentación:** La impresión exige la máxima cantidad de píxeles originales y compresión mínima para preservar detalle fino y degradados sobre papel.

### Pregunta 9
¿Por qué conviene usar **Intensidad (*Vibrance*)** en lugar de **Saturación** global cuando deseas dar vida a una fotografía con personas?

- A) Porque *Intensidad* borra automáticamente el fondo.
- B) Porque *Intensidad* realza primero los colores menos saturados y protege los colores ya vivos y los tonos de piel frente a la sobresaturación.
- C) Porque *Intensidad* convierte `8 bits` en `14 bits`.
- D) Porque *Saturación* solo afecta al color azul.

**Respuesta correcta:** B
**Retroalimentación:** *Vibrance* actúa de forma inteligente y progresiva, evitando que rostros y tonos cálidos se quemen al revitalizar una imagen.

### Pregunta 10
¿Qué significa que Lightroom, Darktable o Snapseed trabajen mediante **revelado no destructivo**?

- A) Que el archivo original `RAW` se sobrescribe permanentemente en cada ajuste.
- B) Que los ajustes se guardan como instrucciones reversibles independientes sin alterar los datos originales del archivo `RAW`, permitiendo volver atrás en cualquier momento.
- C) Que la fotografía no puede exportarse a `JPEG`.
- D) Que no se requiere copia de respaldo de las tarjetas SD.

**Respuesta correcta:** B
**Retroalimentación:** En el revelado no destructivo tu negativo digital original permanece intacto; las ediciones solo se aplican al generar una copia exportada.

---

## F. Cierre

### Síntesis

Ahora manejas el cuarto oscuro digital con método: entiendes el valor real del `RAW` (`12–14 bits`), aplicas una secuencia no destructiva replicable en **Lightroom**, **Darktable** y **Snapseed**, cuidas los tonos de piel y la textura con HSL/máscara de enfoque, y exportas con precisión en `sRGB` para web o `300 PPI` para impresión.

### Conceptos clave

- **`RAW/DNG` vs. `JPEG`:** rango dinámico de `12–14 bits` y Balance de Blancos `100 %` reversible.
- **Secuencia de revelado:** óptica → WB → exposición/tono → curva S → HSL → ruido y enfoque con máscara.
- **Tono de piel y naturalidad:** control del canal Naranja, *Vibrance* y regla del `70 %`.
- **Exportación por destino:** `sRGB` `1080–2048 px` para redes/web vs. tamaño nativo `300 PPI` para impresión.

### Qué debes dominar antes de avanzar

Antes de entrar al **Módulo 6: Curaduría, Portafolio y Proyecto Aplicado**, crea al menos dos *presets* de exportación propios (uno web `sRGB` y otro para impresión) y confirma que puedes revelar un `RAW` en menos de cinco minutos manteniendo tonos naturales.

### Referencias bibliográficas verificadas

- Adobe Help Center. *Lightroom & Camera Raw: Non-Destructive Editing & Export Guide*. Disponible en: https://helpx.adobe.com/lightroom-cc/tutorials.html
- darktable Project. *darktable Official User Manual*. Disponible en: https://docs.darktable.org/
- Cambridge in Colour. *RAW vs. JPEG & Color Management (sRGB / Adobe RGB)*. Disponible en: https://www.cambridgeincolour.com/tutorials/color-space-conversion.htm
- International Color Consortium (ICC). *sRGB Color Space Specification*. Disponible en: https://www.color.org/srgb.xalter
- Google Support. *Snapseed Help & RAW (DNG) Editing*. Disponible en: https://support.google.com/snapseed/
