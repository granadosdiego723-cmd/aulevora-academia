# AULEVORA — Academia Digital — PRIMERA COLECCIÓN ACADÉMICA

---

# MÓDULO 2: Dirección de Arte Táctil, Personajes y Prototipado 3D con IA
**Curso:** Cine Stop Motion e Inteligencia Artificial: De la Artesanía Táctil al Flujo Híbrido (`AU-AC-101`) | **Nivel:** AULEVORA Oficial | **Escuela:** AULEVORA Media & Production

---

## A. Identificación

- **Número y nombre del módulo:** Módulo 2 — Dirección de Arte Táctil, Personajes y Prototipado 3D con IA.
- **Duración estimada:** 2 horas (120 minutos).
- **Objetivo particular:** Diseñar un personaje stop motion con identidad material coherente, construir su hoja de referencia (*turnaround*) y paleta cromática con IA libre de estética plástica CGI, implementar el flujo de prototipado rápido 3D (Meshy/Tripo3D + Blender) para caras de reemplazo estilo LAIKA y fabricar esqueletos articulados (*armatures*) estables con anclaje magnético y librería de visemas.
- **Resultados de aprendizaje del módulo:**
  1. Seleccionar materiales físicos reales (plastilina mate, fieltro, madera, silicona o resina) según el tono dramático, la escala macro y la resistencia mecánica requerida.
  2. Redactar prompts de dirección de arte fotográfica que generen *turnarounds* ortográficos con textura artesanal creíble y cero acabado plástico CGI.
  3. Ejecutar el puente 2D → 3D (IA 3D + limpieza y corte en Blender) para producir un set compacto de caras de reemplazo e imanes de neodimio inspirado en los ~142,000 rostros de *Wildwood*.
  4. Construir un esqueleto articulado de alambre de aluminio trenzado sin *spring-back*, con puntos de sujeción en los pies (*tie-downs*) y ojos/visemas listos para actuar.

---

## B. Introducción

Un personaje de stop motion no es simplemente un dibujo que cobra volumen: es **un actor físico de entre 15 y 22 centímetros** que deberá soportar cientos de ajustes manuales bajo luces intensas sin derrumbarse, sin rebotar al soltarlo y sin perder la capacidad de emocionar frente a un lente macro. En películas memorables como *Coraline*, *Guillermo del Toro's Pinocchio*, *Wallace & Gromit* y ***Wildwood*** (LAIKA, 2026), la psicología del protagonista se percibe al instante en el tejido de su abrigo, el desgaste de sus botas y la manera en que su rostro responde a la luz lateral.

Históricamente, diseñar y esculpir un personaje desde cero obligaba a gastar semanas en pruebas a ciegas antes de comprobar si las proporciones funcionaban ante cámara. Hoy, la inteligencia artificial 2D y 3D combinada con **Blender** (gratuito) transforma esa fase de preproducción en un laboratorio ágil: puedes iterar siluetas, probar paletas cromáticas sobre texturas reales, generar mallas base en minutos y fabricar tu propia versión indie del sistema de **caras de reemplazo magnéticas** que revolucionó la industria.

**Importancia del módulo:** Un mal esqueleto o un personaje mal proporcionado arruina cualquier rodaje posterior por excelente que sea tu cámara. Aquí dominarás tanto la estética táctil como la ingeniería práctica que permite a tu marioneta mantenerse en pie, cambiar expresiones en segundos y lucir como cine de estudio.

**Relación curricular:**
- **Módulo anterior:** En el **Módulo 1** definiste el ecosistema de producción y los 6 planos de tu microcorto de 30–45 segundos.
- **Módulo siguiente:** En el **Módulo 3** diseñarás el mini-set a escala exacta de este personaje, aplicando perspectiva forzada, *weathering*, control anti-*flicker* e iluminación narrativa.

---

## C. Temas desarrollados

### Lección 2.1: Diseño de personajes con identidad material (Plastilina, fieltro, madera y silicona)

#### 1. Título
Psicología de los materiales y ergonomía escultórica para marionetas filmadas con óptica macro

#### 2. Objetivo
Elegir el material dominante y las proporciones estructurales adecuadas para un personaje stop motion, asegurando legibilidad de silueta, expresividad facial y estabilidad física real sobre el set.

#### 3. Explicación conceptual completa
En animación digital 3D tradicional, el artista modela primero una geometría abstracta y al final asigna un *shader* superficial para simular tela o piedra. En el stop motion ocurre exactamente lo contrario: **el material es el ADN emocional y mecánico del personaje**. Un héroe tallado en madera desgastada con juntas visibles —como el protagonista de *Guillermo del Toro's Pinocchio*— transmite fragilidad, nobleza y origen artesanal antes de pronunciar una sílaba; mientras que un personaje esculpido en plastilina mate —como en *Wallace & Gromit: Vengeance Most Fowl* (2024) o *Memoir of a Snail* (2024)— invita inmediatamente a la calidez, la melancolía cercana o la comedia elástica.

Elegir el material correcto exige equilibrar tres variables reales: **expresividad visual, resistencia al manoseo y comportamiento bajo luz de estudio**. Por ejemplo, la plastilina escolar económica se derrite con lámparas calientes y se mancha al primer toque, mientras que la plastilina profesional de animación (*Newplast*, *Van Aken* o polímeros mate) mantiene firmeza y textura. El fieltro y la lana peinada —emblemáticos en *Fantastic Mr. Fox* e *Isle of Dogs*— aportan un contorno luminoso precioso con contraluz, aunque obligan a manipular al muñeco desde puntos internos rígidos para evitar que los pelos salten caóticamente (*fur boil* excesivo).

Además de la superficie, todo buen diseño stop motion obedece a la **física real y la óptica macro**. A 18 cm de altura, las proporciones humanas hiperrealistas (cabeza pequeña de 1:7) dificultan leer expresiones en plano medio; por ello, las marionetas más expresivas emplean proporciones **1:3 a 1:5** (cabeza ligeramente generosa para dar protagonismo a ojos y cejas), **siluetas inconfundibles en contraluz** y **zapatos planos con centro de gravedad bajo** donde puedan alojarse tornillos (*tie-downs*) o imanes de neodimio que impidan que el personaje se caiga a mitad de una caminata.

#### 4. Desarrollo de los conceptos principales
- **Coherencia material-emoción:** Alinear la naturaleza física del material (calidez de lana, fragilidad de madera, maleabilidad de arcilla) con la personalidad del personaje.
- **Prueba de silueta negra:** Si rellenas el contorno del personaje en negro sólido, su postura, sombrero, abrigo o extremidades deben identificarlo en menos de un segundo.
- **Proporción macro (1:3 a 1:5):** Privilegiar el tamaño del rostro y los ojos para garantizar lectura emocional clara sin necesidad de planos cerrados constantes.
- **Centro de gravedad y *tie-downs*:** Diseñar pies firmes con tuercas M3 o imanes ocultos que anclen físicamente al muñeco a la base del escenario.

| Material predominante | Película de referencia real | Personalidad visual y táctil | Precaución técnica en estudio |
| :--- | :--- | :--- | :--- |
| **Plastilina mate (*claymation*)** | *Wallace & Gromit* (Aardman, 2024) · *Memoir of a Snail* (2024) | Cálida, orgánica, humorística o melancólica; permite deformación viva. | Usar LED fríos (no halógenos calientes) y limpiar pelusas con pincel suave o alcohol isopropílico puntual. |
| **Lana, fieltro y textiles** | *Isle of Dogs* (2018) · *Fantastic Mr. Fox* (2009) | Poética, artesanal, con fibras suaves que brillan en luz de recorte. | Sujetar desde el tronco o armadura interna para controlar el *fur boil* no deseado. |
| **Resina 3D mate + tela cosida** | ***Wildwood* (LAIKA, 2026)** · *Coraline* (2009) | Precisión actoral cinematográfica, micro-costuras y durabilidad extrema. | Aplicar siempre barniz ultra-mate (nunca brillante) y planear limpieza de costura facial. |
| **Silicona y madera tallada** | *Guillermo del Toro's Pinocchio* (2022) | Peso escultórico, translucidez realista en piel y resistencia a rodajes largos. | Requiere moldes precisos o tallado liviano para no sobrecargar el esqueleto. |

#### 5. Ejemplo concreto
En *Wildwood* (2026), los diseñadores de vestuario de LAIKA cosieron a mano abrigos en miniatura usando hilos deliberadamente más finos que la tela normal e insertaron micro-alambres ocultos dentro de los dobladillos de las capas y bufandas. Así, el animador puede esculpir el efecto del viento cuadro a cuadro manteniendo una textura textil 100 % real.

#### Profundización aplicada: Por qué la ropa de escala real suele fallar en miniaturas

Un error muy común en talleres principiantes es cortar un trozo de mezclilla o lona gruesa de ropa humana para vestir una marioneta de 15 cm. Ante el lente macro, los hilos gruesos de la mezclilla lucen como sogas gigantescas y la tela rígida se levanta como cartón, destruyendo la ilusión de escala y haciendo que el muñeco parezca una manualidad infantil.

Los vestuaristas de LAIKA y Aardman eligen tejidos de trama ultrafina (algodón batista, lino delgado, gasa teñida con té o fieltro fino), envejecen los bordes con lija fina y cosen alambre de latón delgado (`0.5 mm`) en los extremos de chaquetas o cuellos para que la ropa obedezca a la gravedad en miniatura. En stop motion, **pensar a escala de tejido** es tan determinante como la escultura facial.

#### Matriz comparativa y criterios de decisión: Selección de acabado superficial

| Tipo de acabado | Aspecto ante cámara macro | Recomendación de uso |
| :--- | :--- | :--- |
| **Ultra-mate (acrílicos mate + barniz mate)** | Absorbe luz con suavidad y revela relieve real. | **Obligatorio** para piel, tela, madera, piedra y ropa. |
| **Satinado suave** | Reflejo sutil y controlado en zonas curvas. | Cuero gastado, cerámica antigua, hojas húmedas. |
| **Brillante (*glossy*)** | Refleja focos LED como plástico barato. | **Restringido exclusivamente** a globos oculares, lágrimas, agua o metal pulido. |

#### Análisis paso a paso en la práctica: Diseña la ficha material de tu protagonista

1. **Define altura real en centímetros** (recomendado: `15 a 20 cm` para manipular con comodidad y enfocar fácil).
2. **Elige 1 material principal y 2 secundarios contrastados** (ej. rostro de arcilla polimérica mate + abrigo de fieltro verde musgo + mochila de cuero fino envejecido).
3. **Dibuja o boceta la prueba de silueta negra** asegurándote de incluir un rasgo identificador claro (gorro, linterna, orejas, bufanda).
4. **Limita tu paleta a 3 tonos dominantes** (60 % base neutra, 30 % vestuario, 10 % acento cálido cerca del rostro para guiar la mirada).
5. **Define el anclaje en los pies:** suela plana con espacio para tuerca M3 o imán de neodimio de 8 mm.

#### Reflexión guiada y autochequeo

Diseñaste una marioneta hada de 18 cm con pies diminutos en punta, cabeza gigante de porcelana pesada y pintura esmaltada brillante. Al probarla en cámara, cae hacia adelante en cada pose y su frente refleja un punto blanco de la lámpara. ¿Qué tres correcciones aplicarías?

**Análisis guiado:** (1) Aligerar la cabeza usando núcleo interno de papel aluminio cubierto con capa delgada de arcilla/resina hueca; (2) ampliar la base de las botas e instalar imanes o *tie-downs* bajo la suela para estabilizar el centro de gravedad; (3) cubrir el rostro con barniz ultra-mate dejando brillo solo en los ojos.

#### 6. Errores frecuentes o confusiones
- **Mito:** «La pintura brillante hace que la marioneta luzca más profesional y nueva». **Realidad:** El brillo especular en piel o ropa delata plástico económico y rompe la escala cinematográfica.
- **Mito:** «Cualquier tela de ropa vieja sirve igual para una marioneta de 15 cm». **Realidad:** Los tejidos gruesos traicionan el tamaño real; usa tramas finas y alambre oculto en dobladillos.
- **Mito:** «Cuantos más colores y accesorios lleve el personaje, mejor se verá». **Realidad:** Una paleta acotada (3 colores) y silueta limpia se leen mucho mejor en miniatura.

#### 7. Resumen de ideas esenciales
- En stop motion el material define la psicología, la respuesta a la luz y la mecánica del personaje.
- Aplica proporción macro (`1:3` a `1:5`), silueta reconocible en sombra y centro de gravedad anclable en los pies.
- Reserva el acabado brillante únicamente para ojos o humedad; usa acabados mate en el resto del cuerpo.
- Piensa el vestuario a escala de fibra fina e integra micro-alambres para animar telas de forma creíble.

---

### Lección 2.2: Previsualización y biblias visuales con IA generativa sin aspecto "plástico"

#### 1. Título
Ingeniería de prompts fotográficos para dirigir IA hacia estética artesanal real y hojas ortográficas (*turnarounds*)

#### 2. Objetivo
Generar hojas de personaje (*turnaround sheets*) y pruebas de iluminación con IA generativa que respeten materiales tangibles, escala real y óptica de estudio, eliminando el aspecto genérico del CGI brillante.

#### 3. Explicación conceptual completa
Durante décadas, un director independiente debía invertir semanas fabricando prototipos físicos para descubrir si un abrigo ocre funcionaba bajo luz azulada de bosque o si las proporciones de la nariz resultaban simpáticas de perfil. En 2026, la IA generativa de imágenes convierte esa etapa en una sala de arte instantánea —pero solo si sabes **dirigir el modelo con vocabulario de fotografía física real** en lugar de adjetivos genéricos como *"bonito"*, *"3D"* o *"estilo animación"*.

Cuando un usuario escribe simplemente *"personaje stop motion de un niño explorador"*, los modelos generativos suelen caer en su sesgo promedio: piel encerada de render CGI brillante, iluminación artificial neón y poses asimétricas imposibles de esculpir. Para romper ese sesgo plástico y obtener referencias útiles de taller (al nivel estético de *Wildwood* o *Pinocchio*), debemos operar como directores de fotografía describiendo **cinco capas concretas**: materialidad tangible con imperfecciones, escala física en centímetros, lente macro real, esquema lumínico de estudio y restricciones negativas estrictas.

Además, una ilustración bonita en pose épica no sirve como plano de construcción. Lo que necesita un escultor, modelador 3D o animador es un ***Turnaround Sheet* (hoja de rotación ortográfica)**: vista frontal, perfil lateral y tres cuartos sobre fondo neutro sin sombras dramáticas que oculten proporciones, acompañado de una segunda imagen de **prueba atmosférica (*Color Key*)** donde sí vemos al mismo personaje iluminado dentro de su mini-set.

#### 4. Desarrollo de los conceptos principales
- **Vocabulario material explícito:** Nombrar fibras, arcilla polimérica mate, madera tallada a gubia, costuras a mano y desgaste (*weathering*).
- **Especificación óptica y de escala:** Indicar altura real (`18 cm tall miniature puppet`), lente (`85mm macro lens`), apertura (`f/8`) y grano sutil de 35 mm.
- ***Turnaround* ortográfico limpio:** Vistas frontal, lateral y trasera alineadas a la misma altura sobre fondo gris neutro para modelar o esculpir sin adivinar.
- **Restricciones negativas anti-CGI:** Bloquear expresamente acabados plásticos brillantes, sombreado anime digital y piel retocada (*airbrushed*).

| Error típico en el prompt | Resultado defectuoso | Redacción profesional (Estética táctil real) |
| :--- | :--- | :--- |
| *"3D cute character, Pixar style, high detail"* | Piel de plástico brillante, render digital sin tacto. | *"Hand-sculpted matte polymer clay puppet, subtle fingerprint texture, stitched wool felt coat"* |
| *"Dramatic action pose in dark forest"* | Imposible medir proporciones para esculpir. | *"Orthographic turnaround sheet (front, side, 3/4 view), neutral gray studio backdrop, aligned scale"* |
| *"Cinema lighting, 8k, ultra realistic"* | Brillos exagerados y estética de videojuego. | *"Practical tungsten key light (3200K), shot on 85mm macro lens at f/8, subtle 35mm film grain"* |

#### 5. Ejemplo concreto
**Prompt de IA reutilizable — Hoja de Personaje Stop Motion (Turnaround Táctil):**
```text
Character design turnaround sheet (front view, side profile, three-quarter view aligned horizontally) for an artisan stop-motion puppet inspired by LAIKA's Wildwood and ShadowMachine's Pinocchio.
Character: [Describe edad, vestuario, objeto clave y personalidad].
Physical materials: hand-carved matte painted wood and polymer clay face with visible delicate craft texture, hand-stitched moss-green wool felt cloak with frayed hems, tiny weathered leather satchel with brass buckle.
Photography: neutral even studio macro lighting, seamless warm gray backdrop, realistic miniature scale (18 cm tall), subtle stitching imperfections, ultra-matte finish.
Strict avoid: glossy 3D CGI plastic skin, Pixar smooth render, airbrushed surfaces, neon lighting, digital anime shading.
```

#### Profundización aplicada: De la hoja de arte a la consistencia cromática en 48 horas

Un director independiente en Valparaíso utilizó este protocolo de dos pasos antes de comprar materiales para su cortometraje de 45 segundos sobre un farero en miniatura. En el Paso 1 generó el *turnaround* ortográfico en fondo neutro con altura de `19 cm` y tres tonos base (azul marino apagado, ocre desgastado y lana cruda). En el Paso 2 subió ese *turnaround* como imagen de referencia para generar tres *Color Keys* de iluminación (tarde nublada, tormenta azul y luz cálida de farol). Al imprimir esas cuatro hojas y pegarlas frente a su mesa de trabajo, logró que el teñido real de la tela, la pintura de la arcilla y los filtros de sus lámparas coincidieran al milímetro sin desperdiciar presupuesto en pruebas fallidas.

#### Matriz comparativa y criterios de decisión: Tipos de láminas de previsualización con IA

| Lámina visual | Para qué sirve | Nivel de iluminación sugerido |
| :--- | :--- | :--- |
| **1. *Turnaround* ortográfico** | Esculpir, modelar en Blender y cortar patrones de ropa. | Luz neutra y pareja sobre fondo gris liso. |
| **2. Hoja de expresiones (*Expression Sheet*)** | Planear tu set de 6–12 caras de reemplazo y cejas. | Luz frontal suave que muestre claramente boca y ojos. |
| **3. *Color Key* atmosférico** | Definir temperatura Kelvin, sombras y ambiente del mini-set. | Luz cinematográfica direccional (clave cálida + recorte frío). |

#### Análisis paso a paso en la práctica: Tu flujo de previsualización táctil en 5 pasos

1. **Redacta primero la descripción física en español o inglés** detallando material de rostro, vestuario, calzado y un accesorio narrativo.
2. **Genera 3 variaciones del *turnaround*** usando el prompt maestro y selecciona la que tenga silueta más legible y proporciones fabricables.
3. **Audita la viabilidad física:** pregunta «¿puedo coser, esculpir o imprimir realmente estos detalles a 18 cm?»; simplifica adornos microscópicos innecesarios.
4. **Crea la lámina de *Color Key*** usando tu *turnaround* elegido como imagen de referencia para validar cómo reacciona tu paleta a la luz de estudio.
5. **Imprime a escala real 1:1** (18 cm de alto en hoja carta) para usar la silueta impresa como plantilla física al doblar tu esqueleto de alambre.

#### Reflexión guiada y autochequeo

Generaste un *turnaround* espectacular con IA, pero tu personaje lleva una capa flotante con 40 cadenas diminutas de cristal y pies de 4 milímetros de ancho. ¿Deberías intentar fabricarlo tal cual?

**Análisis guiado:** No. La IA no conoce la gravedad ni la resistencia mecánica de un taller doméstico. Como director debes **editar la propuesta de la IA para hacerla fabricable**: sustituir las 40 cadenas por un broche de latón con peso real y ensanchar los zapatos para alojar *tie-downs* o imanes.

#### 6. Errores frecuentes o confusiones
- **Mito:** «Usar IA en diseño de personajes hace que todos los proyectos se vean iguales». **Realidad:** Cuando describes materiales tangibles específicos, paletas curadas y referencias ópticas reales, la IA amplifica tu dirección de arte única.
- **Mito:** «Con una sola imagen bonita en perspectiva basta para empezar a esculpir». **Realidad:** Sin vista frontal y de perfil alineadas, las proporciones de la nariz, el cráneo y las piernas se deforman al pasar al volumen 3D.
- **Mito:** «Si no quito el brillo plástico en la previsualización, no pasa nada». **Realidad:** Las referencias con estética CGI confunden tus decisiones de pintura e iluminación cuando construyes el set real.

#### 7. Resumen de ideas esenciales
- Dirige la IA con lenguaje fotográfico real (materialidad mate, altura en centímetros, lente macro y restricciones negativas anti-CGI).
- Separa siempre tus referencias en *Turnaround* ortográfico (construcción), Hoja de expresiones (actuación) y *Color Key* (luz).
- Audita cada imagen generada bajo el filtro de la gravedad y la fabricabilidad real en taller.
- Imprimir el *turnaround* a escala 1:1 te da una plantilla exacta para doblar tu esqueleto metálico.

---

### Lección 2.3: Del concepto 2D al prototipo 3D imprimible y las Caras de Reemplazo estilo LAIKA

#### 1. Título
*Rapid Prototyping Indie*: convertir tu concepto 2D en mallas 3D limpias en Blender y placas faciales intercambiables

#### 2. Objetivo
Aplicar el flujo moderno IA 2D→3D (Meshy/Tripo3D) + limpieza y seccionamiento en Blender para fabricar un kit compacto y reutilizable de caras de reemplazo y accesorios inspirados en la metodología de LAIKA.

#### 3. Explicación conceptual completa
Uno de los avances más revolucionarios en la historia del stop motion moderno fue perfeccionado por **LAIKA**: el sistema de **animación facial por reemplazo impreso en 3D (*Rapid Prototyping*)**. En ***Wildwood*** (2026), el estudio imprimió aproximadamente **142,000 rostros de reemplazo** a todo color con impresoras industriales de polvo y resina. En lugar de deformar manualmente la boca de una muñeca de plastilina en cada toma —con el riesgo de deformar los pómulos o ensuciar el rostro—, el animador retira una máscara facial sujeta con imanes y coloca en dos segundos la siguiente fase exacta de una sonrisa, un gesto de asombro o una sílaba hablada.

La genialidad del sistema de LAIKA es la **división modular de la cara en dos mitades** (frente/cejas arriba y boca/mandíbula abajo). Si cuentas con apenas 6 bocas y 4 frentes intercambiables, mediante combinatoria matemática obtienes **24 expresiones faciales distintas** (`6 × 4`) sin imprimir 24 cabezas completas.

En 2026, cualquier creador independiente puede replicar este flujo industrial en versión accesible (**Rapid Prototyping Indie**):
1. **Del *Turnaround* 2D a malla 3D base con IA:** Al subir la vista frontal limpia de tu personaje o un accesorio (sombrero, linterna, gafas) a herramientas como **Meshy** o **Tripo3D**, obtienes en menos de dos minutos una malla `.glb` / `.obj` con los volúmenes tridimensionales listos para trabajar.
2. **Limpieza, escala y mecánica en Blender (100 % gratuito):** Una malla generada por IA **nunca se imprime cruda**; suele tener topología irregular, paredes demasiado delgadas o escala arbitraria. En Blender aplicas *Voxel Remesh*, suavizas con el pincel *Smooth*, escalas la cabeza exactamente a milímetros reales (ej. `42 mm` de alto), practicas el corte limpio de la máscara facial inferior/superior y restas con una operación booleana cavidades exactas para micro-imanes de neodimio (`3 mm × 1 mm` con `0.2 mm` de tolerancia).
3. **Impresión en resina SLA o referencia física:** Exportas a `.STL` para imprimir en resina mate (incluso en servicios locales económicos de impresión 3D por pieza) o utilizas la cabeza base impresa en PLA como núcleo sólido sobre el cual esculpes tus máscaras en plastilina polimérica horneable (*Sculpey/Fimo*).

#### 4. Desarrollo de los conceptos principales
- **División facial modular (boca + cejas):** Separar la cara en dos piezas magnéticas multiplica exponencialmente el catálogo de expresiones con pocas impresiones.
- **Limpieza obligatoria en Blender:** Uso de *Remesh*, escultura correctiva, escalado milimétrico real y huecos booleanos antes de exportar `.STL`.
- **Tolerancia mecánica de impresión (`0.2 mm`):** Holgura necesaria al diseñar cavidades para que un imán de `3 mm` encaje firme sin agrietar la resina.
- **Impresión SLA mate vs moldeado casero:** La resina SLA entrega detalle submilimétrico listo para pintar con acrílicos mate; la arcilla polimérica horneable ofrece una alternativa sin impresora.

| Etapa del flujo *Rapid Prototyping Indie* | Herramienta sugerida | Salida esperada | Error crítico que debes evitar |
| :--- | :--- | :--- | :--- |
| **1. Vista frontal neutra** | IA 2D (o dibujo limpio) | Imagen simétrica sin sombras fuertes. | Subir una foto en ángulo 3/4 (deforma la malla 3D). |
| **2. Volumen 3D inicial** | Meshy / Tripo3D | Malla `.glb` / `.obj` con proporciones base. | Enviar esa malla directo a imprimir sin revisarla. |
| **3. Ingeniería en 3D** | Blender (Gratuito) | `.STL` escalado en mm, cortes faciales y huecos para imanes. | Olvidar verificar grosor mínimo de paredes (`>= 1.5 mm`). |
| **4. Fabricación física** | Impresora SLA / Servicio local / *Sculpey* | Kit de 6–10 piezas faciales lijadas con acabado mate. | Usar pegamento en exceso bloqueando la costura magnética. |

#### 5. Ejemplo concreto
Para un microcorto de 40 segundos donde el protagonista apenas pronuncia dos frases cortas y reacciona con sorpresa y ternura, un kit indie de altísimo impacto consta de solo **1 cabeza base + 6 placas de boca** (`cerrada`, `sonrisa leve`, `A abierta`, `O asombro`, `E tensa`, `gesto pícaro`) + **3 placas de cejas** (`neutra`, `duda/ceño`, `sorpresa`). En un servicio local de impresión SLA en resina, ese kit completo suele caber en una sola cama de impresión y cuesta menos que una salida al cine.

#### Profundización aplicada: Cómo oculta LAIKA la línea de unión (*seam line*) de los rostros 3D

Cuando ves de cerca una fotografía detrás de cámaras de *Coraline* o *Wildwood*, notarás una delgadísima línea horizontal cruzando las mejillas de la marioneta: es la **costura magnética** donde se unen la placa superior y la placa inferior del rostro impreso en 3D. Aunque las tolerancias de LAIKA son casi microscópicas, bajo un lente macro de cine esa hendidura sigue siendo visible en la cámara original.

¿Cómo desaparece en la película terminada? Mediante **dos técnicas combinadas**: primero, los diseñadores esconden la línea aprovechando accidentes naturales del rostro (la sombra bajo las gafas, el borde de un bigote, un parche o la curva natural de los pómulos); segundo, en posproducción digital (que estudiaremos en el Módulo 5) se aplica una limpieza limpia cuadro a cuadro sobre esa línea preservando el grano de la piel. Conocer este secreto desde el Módulo 2 te permite **ubicar tus cortes faciales en zonas inteligentes** desde el diseño en Blender.

#### Matriz comparativa y criterios de decisión: ¿Impresión 3D o escultura manual de expresiones?

| Enfoque de expresión facial | Ideal cuando... | Número recomendado de piezas |
| :--- | :--- | :--- |
| **Caras de reemplazo 3D (SLA + Blender)** | Hay diálogos, estilo estilizado limpio o buscas precisión estilo LAIKA. | 6 bocas + 3–4 cejas (18–24 combinaciones). |
| **Plastilina moldeable en vivo** | Estilo *claymation* (Aardman) con deformaciones orgánicas libres. | 1 cabeza de plastilina + herramientas de modelado (estecas). |
| **Placas de arcilla polimérica horneada** | No tienes acceso a impresora 3D pero quieres piezas firmes intercambiables. | 6 bocas horneadas con imán o cera de museo (*wax*). |

#### Análisis paso a paso en la práctica: Prepara tu primera placa facial en Blender

1. **Importa tu malla `.glb` en Blender** y ajusta las unidades de escena a **Milímetros** (`Scene Properties -> Units -> Millimeters`).
2. **Escala la cabeza** a su tamaño real (por ejemplo, `40 mm` de alto) y aplica escala (`Ctrl + A -> Scale`).
3. **Aplica `Voxel Remesh` (`0.25 mm`)** en modo escultura y suaviza irregularidades de la IA conservando marcas artesanales sutiles.
4. **Crea un plano de corte limpio** bajo el puente de la nariz/mejillas (o sobre el borde de unas gafas) para separar la pieza de boca con operación booleana.
5. **Inserta cilindros booleanos de `3.2 mm × 1.2 mm`** en el cráneo y en la placa facial para alojar micro-imanes de neodimio `3 × 1 mm` y exporta a `.STL`.

#### Reflexión guiada y autochequeo

Descargaste un `.obj` de Meshy de la cabeza de tu protagonista y lo enviaste directamente a una tienda de impresión 3D. Al recibirlo, la cabeza mide 12 centímetros (gigante), está hueca con agujeros abiertos y no tiene dónde sujetarse al cuello. ¿Qué paso esencial del Módulo 2 omitiste?

**Análisis guiado:** Omitiste el paso obligatorio de **ingeniería y limpieza en Blender**: verificar escala real en milímetros, reparar malla abierta (*Remesh* / sólido *manifold*), añadir el orificio inferior para acoplar al cuello del esqueleto y modelar cavidades para imanes.

#### 6. Errores frecuentes o confusiones
- **Mito:** «La IA 3D ya entrega archivos `.STL` listos para imprimir sin pasar por Blender». **Realidad:** Las mallas generadas por IA son borradores volumétricos; siempre requieren limpieza topológica, escalado real y ajustes mecánicos en Blender.
- **Mito:** «Necesito imprimir miles de caras como *Wildwood* para que mi personaje actúe bien». **Realidad:** Un kit inteligente de 6 a 10 piezas bien elegidas más ojos móviles permite una riqueza actoral extraordinaria en un microcorto.
- **Mito:** «Pegar los imanes sin revisar la polaridad da igual». **Realidad:** Si pegas un solo imán invertido en una placa facial, se repelerá y saldrá disparada lejos del cráneo; marca siempre la cara norte con marcador permanente antes de pegar.

#### 7. Resumen de ideas esenciales
- El *Rapid Prototyping Indie* une IA 2D→3D (Meshy/Tripo3D) con limpieza mecánica en Blender para democratizar el método LAIKA.
- Dividir el rostro en dos placas modulares (boca + cejas) multiplica las expresiones con muy pocas piezas.
- Ubica los cortes faciales en líneas naturales (gafas, pómulos, barba) y usa tolerancias de `0.2 mm` para los imanes.
- Verifica siempre escala en milímetros, solidez de malla y polaridad magnética antes de fabricar.

---

### Lección 2.4: Esqueletos articulados (*armatures*), imanes de neodimio y sincronización labial (*visemas*)

#### 1. Título
Ingeniería interna de la marioneta: esqueletos sin *spring-back*, anclajes de pie, ojos móviles y tabla de visemas

#### 2. Objetivo
Construir un esqueleto interno articulado resistente y preciso libre de efecto resorte, integrar anclajes estables en los pies y preparar un sistema limpio de mirada y sincronización labial (*visemas*).

#### 3. Explicación conceptual completa
Debajo de la ropa más bella y la escultura más fina vive el verdadero corazón mecánico de una marioneta stop motion: su **esqueleto interno o *armature***. Puedes imaginarlo como la columna y las articulaciones de un actor real: si al doblar un brazo dos milímetros el metal rebota un milímetro hacia atrás al soltar tus dedos —fenómeno temido en estudio llamado ***spring-back* (efecto resorte)**—, cada pose perderá exactitud y la animación vibrará de forma incontrolable.

Por esa razón, elegir el alambre correcto es la diferencia entre disfrutar animando y sufrir cada cuadro. El alambre de acero galvanizado o cobre endurecido de ferretería posee alta memoria elástica y rebota; en cambio, el **alambre de aluminio recocido (*armature wire*) de `1.5 mm` a `2 mm`** es suave, dócil y se queda exactamente donde lo colocas. Al **trenzar dos o tres hilos juntos** con un taladro o pinzas, multiplicas su resistencia a la rotura por fatiga sin añadir efecto resorte, reforzando pecho, pelvis y suelas con masilla epóxica de dos componentes (*epoxy putty*) que crea bloques rígidos donde el muñeco no debe doblarse.

Para rodajes profesionales de meses —como *Pinocchio* o *Wildwood*— se emplean **esqueletos de bola y rótula (*ball-and-socket*)** mecanizados en acero inoxidable con tornillos ajustables mediante llave Allen; sin embargo, para microcortos de 30 a 90 segundos, un *armature* bien trenzado de aluminio con tuercas M3 o **imanes de neodimio en las plantas de los pies** sobre una base de chapa metálica fina ofrece una precisión sorprendente por una fracción mínima del costo.

Finalmente, la vida emocional de la marioneta depende de dos micro-sistemas: **ojos móviles** (cuentas acrílicas mate con pupila perforada que se desplazan cuadro a cuadro con la punta de un alfiler fino) y **sincronización labial mediante visemas** (las 6 a 8 formas visuales clave de la boca que cubren todos los fonemas del español, priorizando la consonante o vocal acentuada **1 a 2 cuadros antes** de que suene el pico de audio para una percepción natural).

#### 4. Desarrollo de los conceptos principales
- **Efecto *spring-back*:** Rebote elástico indeseable de metales duros (acero/cobre rígido) que arruina el posicionamiento milimétrico.
- **Alambre de aluminio trenzado + epóxico:** Estándar indie sin rebote: doble/triple hilo trenzado en extremidades y bloques sólidos epóxicos en torso, cadera y pies.
- **Sistema de anclaje (*tie-downs* o imanes):** Tuercas M3 atornilladas desde debajo de la mesa o imanes de neodimio bajo la suela sobre piso metálico cubierto de escenografía fina.
- **Ojos con pupila perforada:** Esferas acrílicas fijas con cera blanda cuya micro-perforación permite orientar la mirada al milímetro con un punzón fino.
- **Visemas (formas visuales del habla):** Conjunto reducido de 6 bocas (`M/B/P`, `A`, `E/I`, `O/U`, `F/V`, `L/T/D`) suficiente para sincronización labial expresiva sin animar letra por letra.

| Tipo de esqueleto (*armature*) | Costo aproximado | Vida útil en poses | Ideal para |
| :--- | :--- | :--- | :--- |
| **Alambre de aluminio trenzado + epóxico** | Muy bajo | 400 a 1,500 poses por articulación | Microcortos (30–90 s), aprendizaje y personajes ligeros. |
| **Híbrido (tubo cuadrado + alambre reemplazable)** | Bajo-medio | Extremidades intercambiables si se fatigan | Cortometrajes indie de 2 a 5 minutos. |
| **Acero *ball-and-socket* profesional** | Alto | Decenas de miles de poses | Largometrajes de estudio (*Wildwood*, *Pinocchio*). |

#### 5. Ejemplo concreto
Tabla compacta de **6 visemas esenciales en español** para tu personaje:
- **`M / B / P`:** Labios firmemente cerrados (obligatorio en cada pausa y cierre bilabial; da claridad inmediata al habla).
- **`A`:** Boca abierta amplia (sílabas fuertes abiertas).
- **`E / I`:** Comisuras ligeramente estiradas en horizontal.
- **`O / U`:** Labios redondeados y proyectados hacia adelante.
- **`F / V`:** Dientes superiores rozando labio inferior.
- **`L / T / D / S`:** Abertura media mostrando borde de dientes o punta de lengua.

#### Profundización aplicada: Cómo construye un taller indie un piso magnético invisible

Atornillar *tie-downs* por debajo de una mesa perforada exige levantar o agacharse bajo el set en cada paso de la caminata. Una solución brillante ampliamente usada en talleres modernos consiste en colocar una **lámina fina de acero galvanizado** (de `0.8 mm`) sobre la mesa del mini-set y cubrirla con una capa muy delgada de pintura texturizada, tela fina o papel lijado simulando suelo de tierra o madera (`< 1.5 mm` de espesor). Al incrustar **dos imanes de neodimio de `8 mm × 3 mm`** en cada suela del personaje, la marioneta queda anclada con firmeza magnética capaz de sostenerse en un solo pie mientras da un paso, permitiéndote animar caminatas fluidas sin perforar la mesa.

#### Matriz comparativa y criterios de decisión: Sujeción de pies en el mini-set

| Sistema de anclaje | Ventaja principal | Límite operativo |
| :--- | :--- | :--- |
| **Imanes de neodimio + piso metálico fino** | Rapidez total al animar caminatas sobre suelos planos. | Pierde fuerza si el suelo escenográfico supera `2 mm` de grosor o el muñeco es muy pesado. |
| **Tornillos *tie-down* (tuerca M3 en suela)** | Sujeción absoluta incluso en inclinaciones extremas o muñecos pesados. | Requiere perforar el piso del set y acceso por debajo de la mesa. |
| **Plastilina/cera adhesiva solo en la base** | Cero instalación previa. | Inestable; el personaje se inclina lentamente por gravedad durante sesiones largas. |

#### Análisis paso a paso en la práctica: Arma tu esqueleto de aluminio trenzado sobre plantilla 1:1

1. **Imprime tu *turnaround* a escala real** (ej. `18 cm`) y pégalo sobre un cartón para medir exactamente hombros, codos, rodillas y pelvis.
2. **Corta hilos de alambre de aluminio recocido de `1.5 mm`** y trénzalos de a dos para piernas y columna (un hilo doble soporta peso sin romperse rápido).
3. **Sujeta la estructura central (pecho y pelvis) con masilla epóxica** dejando libres los segmentos de articulación (cuello, cintura, hombros, codos, caderas, rodillas, tobillos).
4. **Integra en las plantas de los pies** las tuercas M3 o imanes de neodimio fijados con epóxico, comprobando que la marioneta se sostenga erguida sobre un solo pie.
5. **Añade volumen liviano** con espuma de tapicería delgada o papel aluminio compactado antes de vestir o recubrir con arcilla/fieltro para mantener el peso bajo.

#### Reflexión guiada y autochequeo

Tras dos horas animando una caminata con un esqueleto de alambre simple de cobre delgado, el brazo izquierdo se parte en el codo justo en el cuadro 140 y el derecho rebota cada vez que lo sueltas. ¿Qué falló en la ingeniería del *armature*?

**Análisis guiado:** Fallaron dos decisiones: usar **cobre endurecido** (que presenta fatiga rápida y *spring-back*) en lugar de **alambre de aluminio recocido trenzado**, y no prever **tubos cuadrados enchufables** en los hombros para reemplazar un brazo fatigado sin destruir todo el vestuario.

#### 6. Errores frecuentes o confusiones
- **Mito:** «Si pongo un solo alambre muy grueso de acero será más fuerte y mejor». **Realidad:** El acero rebota (*spring-back*) y desajusta el cuadro siguiente; el aluminio recocido trenzado es maleable y exacto.
- **Mito:** «Para sincronizar labios debo animar una boca diferente para cada letra del guion». **Realidad:** Se animan sílabas visuales acentuadas con 6 visemas clave; mover la boca en cada letra produce un parloteo mecánico artificial.
- **Mito:** «Rellenar todo el cuerpo con plastilina sólida hace al personaje más resistente». **Realidad:** Lo vuelve tan pesado que sus piernas ceden por gravedad; usa núcleos livianos de espuma o aluminio bajo una piel delgada.

#### 7. Resumen de ideas esenciales
- El alambre de aluminio recocido trenzado reforzado con bloques epóxicos elimina el *spring-back* a bajo costo.
- Ancla siempre los pies mediante imanes de neodimio sobre base metálica fina o tornillos *tie-down* M3.
- Los ojos con pupila perforada y 6 visemas claros multiplican la expresividad actoral sin complejidad innecesaria.
- Mantén el cuerpo liviano usando núcleos de espuma o aluminio compactado para proteger las articulaciones.

---

## D. Actividad práctica guiada

Construye la **Biblia Material y Pack de Expresiones** de tu protagonista:
1. Redacta y ejecuta tu prompt de *turnaround* ortográfico especificando material mate, altura real en centímetros (`15–20 cm`) y óptica macro, evitando acabados CGI brillantes.
2. Genera o dibuja tu hoja de **6 visemas básicos** (`M/B/P`, `A`, `E/I`, `O/U`, `F/V`, `L/T/D`) y **3 placas de cejas** (`neutra`, `duda`, `asombro`).
3. Opcionalmente, sube la vista frontal de tu personaje a Meshy o Tripo3D, importa la malla `.glb` en Blender, ajusta su escala a milímetros reales y realiza un corte limpio de placa facial con huecos booleanos de `3.2 mm` para imanes.
4. **Verificación de calidad:** Confirma que tu diseño supera la prueba de silueta negra, incluye zapatos estables para anclaje y especifica qué elementos serán mate y cuáles llevarán brillo intencional.

---

## E. Evaluación del Módulo 2 (10 reactivos de opción múltiple)

### Pregunta 1
¿Por qué es fundamental elegir el material físico del personaje antes de cerrar su diseño en stop motion?
- A) Porque todos los materiales se comportan exactamente igual frente a la luz y la cámara.
- B) Porque el material (plastilina, fieltro, madera o resina) determina cómo reacciona a la luz, cómo se mueve y qué emoción táctil transmite.
- C) Porque la normativa de festivales prohíbe mezclar dos materiales distintos en un mismo corto.
- D) Porque solo el plástico brillante permite enfocar una cámara digital.
- **Respuesta correcta:** **B**
- **Explicación:** En stop motion la materialidad no es decoración final: define la física, el *boil* y la identidad emocional del personaje.

### Pregunta 2
¿Qué técnica de fabricación permitió a LAIKA producir aproximadamente 142,000 rostros intercambiables para *Wildwood* (2026)?
- A) Tallado manual con navaja sobre tiza escolar el mismo día del rodaje.
- B) Prototipado rápido (*Rapid Prototyping*) mediante modelado digital de expresiones e impresión 3D de placas faciales intercambiables.
- C) Proyección de video con un proyector láser directamente sobre una esfera de vidrio.
- D) Pintura al óleo húmeda borrada y vuelta a pintar en cada cuadro.
- **Respuesta correcta:** **B**
- **Explicación:** El *Rapid Prototyping* combina escultura digital, exportación por lotes de expresiones e impresión 3D de alta precisión montada magnéticamente.

### Pregunta 3
Al escribir un prompt de IA para previsualizar un personaje de stop motion, ¿qué instrucción ayuda a evitar el aspecto "plástico CGI genérico"?
- A) Pedir *"ultra glossy 3D render, smooth neon plastic, hyper-polished surface"*.
- B) Especificar materiales tangibles mate (fieltro cosido, arcilla con textura sutil, madera pintada mate), óptica macro y excluir acabados *glossy* CGI.
- C) Escribir únicamente dos palabras: *"muñeco bonito"*.
- D) Pedir que elimine cualquier sombra y textura del fondo.
- **Respuesta correcta:** **B**
- **Explicación:** Describir la materialidad real, el acabado mate y la óptica fotográfica macro dirige al modelo hacia una estética artesanal creíble y fabricable.

### Pregunta 4
¿Qué función cumple una vista *Turnaround Sheet* (frontal, lateral y tres cuartos) durante la preproducción?
- A) Sirve únicamente como póster promocional para redes sociales.
- B) Proporciona proporciones consistentes en todos los ángulos para esculpir a mano o generar mallas 3D sin deformaciones.
- C) Reemplaza por completo la necesidad de iluminar el set.
- D) Permite reproducir el audio del diálogo a doble velocidad.
- **Respuesta correcta:** **B**
- **Explicación:** El *turnaround* ortográfico alinea alturas, volúmenes y accesorios en todos los ángulos para fabricar la marioneta con precisión.

### Pregunta 5
¿Qué problema técnico se conoce como *"spring-back"* al construir un esqueleto interno (*armature*)?
- A) Cuando el esqueleto rebota parcialmente tras soltarlo por usar un metal demasiado rígido o elástico, arruinando la pose.
- B) Cuando el personaje salta demasiado alto en el guion.
- C) Cuando se agota la batería de la cámara entre dos fotografías.
- D) Cuando la música de fondo suena más fuerte que las voces.
- **Respuesta correcta:** **A**
- **Explicación:** El *spring-back* ocurre al emplear alambre elástico como acero galvanizado; por eso los esqueletos caseros confiables se hacen con alambre de aluminio recocido trenzado.

### Pregunta 6
¿Por qué conviene trenzar dos hilos de alambre de aluminio recocido en lugar de usar un solo hilo grueso en un esqueleto artesanal?
- A) Porque el trenzado hace que el alambre brille en la oscuridad.
- B) Porque aumenta la resistencia mecánica y retrasa la fatiga/rotura del metal tras cientos de movimientos cuadro a cuadro.
- C) Porque convierte el aluminio en un imán permanente.
- D) Porque reduce el peso del muñeco a cero gramos.
- **Respuesta correcta:** **B**
- **Explicación:** Trenzar dos hilos de aluminio distribuye el esfuerzo de flexión, ofrece mayor firmeza al sostener poses y prolonga drásticamente la vida útil del esqueleto.

### Pregunta 7
¿Qué son los *visemas* dentro de una librería de placas faciales para stop motion?
- A) Los cables eléctricos que alimentan las lámparas del set.
- B) Las formas visuales específicas de la boca correspondientes a grupos de sonidos (fonemas) para lograr sincronización labial.
- C) Los filtros de desenfoque aplicados a las esquinas del encuadre.
- D) Los tornillos metálicos usados para sujetar el trípode al piso.
- **Respuesta correcta:** **B**
- **Explicación:** Los *visemas* (como `M/B/P`, `A`, `O/U`, `E/I`, `F/V`) permiten animar diálogos claros y expresivos usando un repertorio compacto de bocas intercambiables.

### Pregunta 8
¿Para qué se instalan tuercas (*tie-downs*) o imanes de neodimio en la planta de los pies de una marioneta?
- A) Para que el muñeco camine automáticamente mediante un motor eléctrico.
- B) Para anclar firmemente al personaje al piso del escenario y evitar que se caiga o desplace accidentalmente al animarlo.
- C) Para mejorar la recepción Wi-Fi de la cámara fotográfica.
- D) Para reflejar la luz principal hacia el techo del estudio.
- **Respuesta correcta:** **B**
- **Explicación:** Los *tie-downs* o imanes fijan los pies al piso perforado o metálico, haciendo posibles pasos en equilibrio y movimientos precisos sin caídas.

### Pregunta 9
¿Dónde conviene reservar el acabado brillante (*glossy*) al pintar una marioneta artesanal?
- A) En toda la ropa de lana y en la piel mate del rostro.
- B) Principalmente en los ojos (para captar un punto de luz vivo o *catchlight*) y en detalles húmedos específicos.
- C) En el fondo de cartón para reflejar la cámara en pantalla.
- D) En ninguna parte, incluidos los ojos y el agua.
- **Respuesta correcta:** **B**
- **Explicación:** Un punto de brillo en los ojos (*catchlight*) inyecta vida inmediata al personaje, mientras que piel y ropa mate conservan la credibilidad de escala.

### Pregunta 10
¿Cuál es el paso correcto después de generar una malla 3D inicial de un rostro o accesorio con herramientas de IA como Meshy o Tripo3D antes de imprimirlo?
- A) Enviarlo directo a imprimir sin revisar escala ni huecos.
- B) Importarlo a Blender para limpiar la topología, definir cortes limpios de piezas intercambiables, añadir cavidades para imanes y verificar medidas reales.
- C) Guardarlo únicamente como archivo `.mp3` de audio.
- D) Borrar toda la geometría facial y dejar solo un cubo vacío.
- **Respuesta correcta:** **B**
- **Explicación:** Las mallas generadas por IA son un excelente punto de partida, pero requieren limpieza, escala exacta y preparación mecánica en Blender antes de imprimir o moldear.

---

## F. Cierre del módulo

### Síntesis
Un personaje memorable en stop motion nace de la unión entre identidad material real (arcilla mate, fieltro, madera o resina), previsualización fotográfica rigurosa libre de estética CGI plástica, prototipado 3D limpiado en Blender para placas faciales magnéticas y un esqueleto interno de aluminio trenzado sin *spring-back*. Con una silueta clara, pies anclables y 6 visemas expresivos, tu protagonista está listo para sostener la carga dramática de tu historia.

### Conceptos clave
- **Identidad material:** Elección consciente de superficies mate, escala de tejido y textura que comunican psicología.
- ***Turnaround Sheet* táctil:** Hoja ortográfica neutra generada con vocabulario fotográfico para esculpir o modelar con exactitud.
- **Caras de reemplazo (*Rapid Prototyping*):** Placas faciales modulares (boca + cejas) sujetas con micro-imanes de neodimio.
- ***Armature* sin *spring-back*:** Esqueleto de aluminio recocido trenzado con refuerzos epóxicos y anclajes magnéticos o *tie-downs*.

### Qué debe dominar el estudiante
- Seleccionar materiales mate y tejidos a escala adecuados para fotografía macro.
- Dirigir generadores de imagen IA hacia referencias táctiles ortográficas sin brillos CGI.
- Limpiar, escalar en milímetros y preparar cortes magnéticos en Blender sobre mallas provenientes de Meshy/Tripo3D.
- Construir un esqueleto sin efecto resorte con sistema de anclaje en los pies, ojos móviles y 6 visemas básicos.

### Referencias
- LAIKA Studios — Rapid Prototyping & Replacement Faces Craft: https://www.laika.com
- Blender Foundation — Open-Source 3D Sculpting & 3D Printing Docs: https://docs.blender.org
- Shaw, Susannah — *Stop Motion: Craft Skills for Model Animation*: https://www.routledge.com
- Aardman Animations — Character Sculpting & Armature Heritage: https://www.aardman.com
