# AULEVORA — Academia Digital — PRIMERA COLECCIÓN ACADÉMICA

---

# MÓDULO 2: Consistencia de Personajes y Escenarios (Sin que Cambien de Cara)
**Curso:** Producción de Micro-Novelas y Series Virales con IA (Formato Episódico) (`AU-NV-101`) | **Nivel:** AULEVORA Oficial | **Escuela:** AULEVORA Media & Production

---

## A. Identificación

- **Número y nombre del módulo:** Módulo 2 — Consistencia de Personajes y Escenarios (Sin que Cambien de Cara).
- **Duración estimada:** 2 horas (120 minutos).
- **Objetivo particular:** Dominar el diseño de hojas de personaje para elencos de distintos países y complexiones físicas reales, la dirección de expresiones fotorrealistas de alto impacto, la orquestación de referencias visuales modernas y la fotografía doméstica vertical (`9:16`) para mantener rostros, cuerpos, vestuarios, iluminación y locaciones coherentes a lo largo de escenas y capítulos generados con IA.
- **Resultados de aprendizaje del módulo:**
  1. Construir hojas de personaje (*Character Sheets*) limpias para personajes de distintos países y culturas, fijando rasgos faciales auténticos, complexión física (somatotipo y estatura relativa), rango expresivo completo y vestuario ancla.
  2. Combinar referencias de personaje, referencias de estilo, semillas bloqueadas y LoRAs ligeros dentro de flujos 2026 de fotograma clave a video, evitando la fusión de identidades o el promediado de estaturas y complexiones en planos dobles.
  3. Configurar iluminación motivada, textura orgánica y encuadres verticales `9:16` que eliminen el aspecto liso o «plástico» de la IA.
  4. Ejecutar un diagnóstico visual de continuidad por severidad para detectar y reparar rupturas de rostro, complexión, ropa, luz o mirada sin rehacer escenas enteras a ciegas.

---

## B. Introducción

Un espectador perdona un remate sencillo si quiere a los personajes, pero rara vez perdona que la protagonista entre a la cocina siendo Doña Martha y salga al patio con otra cara. En las micro-novelas fotorrealistas de `AU-NV-101`, la consistencia visual es el **piso mínimo de credibilidad**. Mientras las figuras caricaturizadas de `AU-SA-101` disimulan ligeras variaciones mediante siluetas exageradas, el **fotorrealismo doméstico es implacable**: el ojo humano nota al instante si cambió la nariz, si las arrugas desaparecieron o si un mandil perdió sus botones en pleno diálogo.

La solución en los flujos actuales ya no consiste en cruzar los dedos frente a un prompt de texto largo, sino en aplicar **ingeniería de referencias**: primero fabricamos activos maestros limpios (*Character Sheets* y placas de locación), después fijamos identidad y estética con controles desacoplados (*Character Reference*, *Style Reference*, semillas controladas o LoRAs ligeros) y finalmente auditamos cada plano con criterio de continuista.

**Importancia del módulo:** Aquí resuelves el fallo que frena a la mayoría de las series con IA antes del tercer episodio, convirtiendo tu universo narrativo en escenas creíbles y escalables.

**Relación curricular:**
- **Módulo anterior:** En el **Módulo 1** definiste el tono costumbrista surrealista, el triángulo de arquetipos (ej. Doña Martha, la Muerte despistada y Don Chuy) y tus 1 a 2 locaciones ancla.
- **Módulo siguiente:** En los siguientes módulos integrarás estos activos consistentes con animación de planos, actuación vocal, montaje y publicación episódica.

---

## C. Temas desarrollados

### Lección 2.1: Hojas de personaje (*Character Sheets*): casting de distintos países, complexión física (somatotipos), rango expresivo fotorrealista y vestuario ancla

#### 1. Título
Diseño de hojas de personaje maestras: diversidad cultural por país, complexión física real, expresiones de alto impacto y vestuario ancla

#### 2. Objetivo
Crear una hoja de personaje sobria, reutilizable y fiel al realismo cotidiano que fije con precisión la procedencia cultural, la complexión física (somatotipo y proporción), el rango completo de expresiones fotorrealistas y el vestuario ancla de cada integrante del elenco.

#### 3. Explicación conceptual completa
Escribir únicamente «señora de 62 años con mandil» o «hombre en la playa» no hace que el modelo *recuerde* al mismo actor ni respete su cuerpo real: por defecto, los generadores de imagen tienden a devolver rostros promediados, piel pulida de catálogo y **complexiones físicas casi idénticas** (jóvenes, delgadas y de estatura uniforme). La **hoja de personaje (*Character Sheet*)** reemplaza esa ambigüedad verbal por un **patrón visual estable** que fija cuatro pilares simultáneos: **identidad cultural/geográfica**, **complexión física (somatotipo)**, **rango expresivo fotorrealista** y **vestuario ancla**.

En `AU-NV-101` tus historias no tienen por qué limitarse a una sola ciudad o tipo de cuerpo. Puedes diseñar elencos creíbles de **distintos países y regiones** —costa caribeña o afrocosteña latinoamericana, barrio del centro o norte de México, patio andaluz o mercado castizo en España, café porteño en Argentina, callejón paisa en Colombia, pueblo andino en Perú, favela o playa brasileña, trattoria italiana o vecindario japonés— siempre que construyas la procedencia desde **detalles cotidianos verificables** (rasgos faciales diversos, peinado, caída de la ropa, calzado local y arquitectura coherente) y nunca desde disfraces estereotipados.

El segundo diferenciador profesional es el **control de la complexión física y el contraste de escalas**. Especificar el somatotipo —corpulento/robusto de hombros anchos y abdomen prominente, menudo de baja estatura, delgado y espigado, adulto mayor encorvado— junto con cómo se comporta la ropa sobre ese cuerpo (pliegues reales, tirantes tensos, mandil ceñido, sandalias gastadas) multiplica el fotorrealismo y permite crear **contrastes físicos memorables en un solo vistazo**: por ejemplo, un hombre muy corpulento agachado en actitud de pánico cómico junto a una abuela menuda de cabello blanco rizado y carácter feroz.

Por último, para que tu hoja de personaje sirva tanto en humor seco como en comedia viral expresiva, el archivo debe ser **limpio y neutro** (fondo gris o beige mate, luz frontal difusa y **cero texto incrustado** en las imágenes que alimentan al generador) e incluir un **kit de expresiones fotorrealistas** que abarque desde la ironía contenida hasta el **sobresalto cómico intenso** y el **regaño frontal**, conservando arrugas, pliegues de piel y dientes naturales sin resbalar hacia el aspecto caricaturesco de `AU-SA-101`.

#### 4. Desarrollo de los conceptos principales
- **Casting por país y región sin clichés:** Ancla el origen del personaje mediante rasgos faciales reales de esa población, textura de cabello, piel expuesta al clima local (sol costero, frío andino, interior urbano) y prendas comunes del día a día, evitando folclor de postal turística.
- **Somatotipo y proporciones bloqueadas:** Incluye siempre una vista de **cuerpo entero** y define explícitamente complexión (robusto/corpulento, menudo, espigado, complexión media), postura habitual (hombros caídos, torso firme, agachado con peso real) y altura relativa frente al resto del reparto.
- **Rango expresivo fotorrealista (5 gestos clave):** Además del gesto neutro, diseña recortes limpios para: (1) *regaño/enojo frontal* (ceño profundamente marcado, boca abierta articulando firmeza), (2) *sobresalto cómico/shock* (ojos muy abiertos mostrando esclerótica natural, cejas elevadas, boca en «O» o mandíbula caída), (3) *burla seca / escepticismo* (una ceja arriba, mirada de reojo), (4) *pena o ternura contenida*, y (5) *alerta tensa*.
- **Vestuario ancla y asimetrías como huella digital:** Prenda fija de patrón sencillo (camiseta blanca gastada de tirantes, vestido floreado con mandil de cuadros, camisa beige arremangada) + 2 o 3 rasgos asimétricos (lunar, bigote espeso, canas rizadas irregulares, pasador derecho) que hacen inconfundible al personaje en móvil.
- **Recortes individuales limpios:** Exporta cada vista y expresión por separado sin letras ni marcos de cuadrícula para alimentar referencias sin texto fantasma.

| Bloque de la Hoja | Contenido exacto | Fallo que evita |
|---|---|---|
| **Vistas (frontal, 3/4, perfil)** | Mismo rostro, rasgos culturales reales, gesto neutro, luz difusa | Nariz, etnia o edad mutante al girar la cabeza |
| **Cuerpo entero y somatotipo** | Complexión exacta (corpulento, menudo, delgado), postura y calzado | Que la IA «enflaquezca» o iguale a todos en cuerpo estándar |
| **Kit de expresiones (5 gestos)** | Regaño frontal, sobresalto/shock, burla seca, ternura, alerta | Expresiones congeladas o muecas plásticas caricaturescas |
| **Vestuario ancla local** | Prendas reales del país/clima y accesorio fijo sin bordados caóticos | Mutación de estampados o disfraces estereotipados |
| **Versión limpia (`refs_limpias/`)** | Recortes sueltos sin texto ni bordes | Pantallas divididas o letras fantasma en la escena |

#### 5. Ejemplo concreto
Observa cómo se construyen dos perfiles muy distintos con el mismo estándar profesional:

**Caso A — Interior doméstico urbano (Doña Martha, México centro):**
- *`martha_front_neutro.png` y `martha_cuerpo.png`:* Mujer mexicana de 62 años, estatura media-baja y complexión real de señora de casa, tez morena clara con líneas de expresión marcadas, chongo bajo con pasador negro derecho y lunar junto al mentón izquierdo. Vestido vino de flores discretas, mandil azul marino de cuadros medianos con dos botones blancos y chanclas cerradas azul marino.
- *`martha_expresiones/`:* Recortes individuales de enojo contenido, incredulidad y burla seca.

**Caso B — Dúo costeño de contraste físico extremo (comedia viral en playa latinoamericana/caribeña):**
- **Personaje 1 (`tio_beto_hoja/`):** Hombre afrocosteño de ~44 años, **complexión muy corpulenta y pesada** (hombros anchos, brazos gruesos, abdomen pronunciado), cabello negro rizado corto, bigote espeso y piel tostada por el sol con leve brillo natural. Camiseta blanca de tirantes manchada por uso diario, pantalón holgado café oscuro y huaraches de cuero gastados. Expresión estrella en hoja: *sobresalto cómico fotorrealista* (ojos muy abiertos mirando hacia abajo, cejas levantadas, boca abierta en alarma y mano derecha al pecho) manteniendo pliegues reales en cuello y brazos.
- **Personaje 2 (`abuela_carmen_hoja/`):** Mujer mayor afrocosteña de ~72 años, **complexión menuda y baja estatura**, cabello blanco rizado corto y abundante, arrugas profundas y expresión feroz de autoridad. Vestido de algodón con flores pequeñas sobre fondo grisáceo, mandil de cuadros claros anudado a la cintura y sandalias sencillas. Expresión estrella en hoja: *regaño intenso frontal* (ceño muy fruncido, nariz arrugada, boca abierta increpando hacia la izquierda).

Al juntar ambos cuerpos en una palapa pesquera frente al mar —el hombre corpulento encogido en pánico y la abuela menuda sosteniendo con firmeza una cadena gigantesca— el contraste de **complexión, edad y actitud** vende la comedia antes de la primera palabra.

#### Profundización aplicada: Frenar el sesgo de «cuerpo de catálogo», el rejuvenecimiento silencioso y las telas inestables
Los modelos fotorrealistas arrastran tres sesgos automáticos que debes neutralizar desde la Hoja Maestra:
1. **Sesgo de cuerpo estándar:** Si solo escribes «hombre grande» o «señora mayor», el modelo suele suavizar la silueta hacia un cuerpo atlético o delgado de publicidad. Describe con lenguaje fotográfico directo y respetuoso las **proporciones reales** (anchura de hombros, volumen del torso, baja estatura relativa, postura encorvada o peso apoyado en cuclillas) y especifica cómo cae la tela real sobre esa complexión.
2. **Sesgo de rejuvenecimiento y belleza publicitaria:** Al pedir una expresión intensa (risa, shock o enojo), la IA tiende a alisar arrugas, blanquear dientes y quitar veinte años al rostro. Especifica siempre **texturas anatómicas verificables**: surcos nasogenianos profundos, patas de gallo reales, canas irregulares, poros visibles y dientes naturales ligeramente desiguales.
3. **Sesgo de estampados caóticos y estereotipos nacionales:** Evita bordados diminutos o trajes típicos de desfile que nadie usa un martes en su casa (como sombreros gigantes o atuendos folclóricos de postal para un vecino contemporáneo). Prefiere patrones textiles sencillos (cuadros medianos, algodón lavado, lino arrugado) y vestuario que corresponda al clima y oficio real del país retratado (camiseta de tirantes y huaraches en costa cálida; chamarra ligera y boina o bufanda en barrio frío andino o porteño).

Conserva siempre **dos carpetas**: una lámina anotada para tu biblia de serie y una carpeta `refs_limpias/` con cada vista y expresión recortada en solitario, sin marcos ni texto, para que el generador nunca pegue letras fantasma en tus planos.

#### Matriz comparativa y criterios de decisión: Alcance de la Hoja de Personaje y casting por país

| Caso de uso | Hoja mínima (2 vistas) | Hoja estándar (4 vistas + 5 gestos) | Hoja extendida (+ cuerpo en acción / 2 climas) |
|---|---|---|---|
| **Prueba única de piloto** | Suficiente | Opcional | Innecesaria |
| **Temporada de 4–6 episodios (`AU-NV-101`)** | Se queda corta en perfiles y gestos | **Punto óptimo** (fija país, somatotipo y rango expresivo) | Útil solo en protagonista de comedia física |
| **Serie larga o elenco multinacional (15+ eps.)** | Alto riesgo de deriva corporal/racial | Sólida para secundarios | Recomendada para dúos con gran contraste físico |

#### Análisis paso a paso en la práctica: Armar una hoja maestra con país, complexión y expresiones reales
1. **Define la triada de identidad antes del primer prompt:** Anota país/región y clima, somatotipo exacto (estatura + complexión + postura) y 2 prendas ancla cotidianas.
2. **Clava primero el retrato frontal neutro:** Itera hasta que edad, rasgos culturales y textura de piel convenzan al 100 %; nunca avances con una cara «aceptable».
3. **Deriva `3/4`, perfil y cuerpo entero** usando el retrato frontal como referencia maestra y verificando que la complexión real (robusto, menudo, espigado) no se adelgace ni se estilice.
4. **Genera el kit de 5 expresiones fotorrealistas** (regaño, sobresalto/shock, burla seca, ternura, alerta) descartando cualquier resultado que alise arrugas, deforme ojos o parezca dibujo animado.
5. **Haz la prueba de silueta y contraste en miniatura:** Coloca juntas las siluetas de tu elenco al tamaño de pantalla móvil y verifica que cada personaje se reconozca al instante por complexión, cabello y vestuario.

#### Reflexión guiada y autochequeo
*Pregunta:* Cuando diseñas un dúo de comedia viral —por ejemplo, un pescador corpulento de costa caribeña y una abuela menuda con carácter fuerte—, ¿qué ocurre si solo bloqueas el rostro en tu Hoja de Personaje y omites la vista de cuerpo entero y el kit de sobresalto/regaño?

**Análisis guiado:** Sin vista de cuerpo entero ni referencias de expresión intensa, el generador cambiará el peso y la estatura del pescador entre tomas (tendiendo a adelgazarlo en planos abiertos) y, cuando le pidas cara de pánico o regaño frontal, inventará una boca caricaturesca o un rostro distinto. Fijar somatotipo y gestos extremos fotorrealistas desde la Hoja Maestra blindará toda la temporada.

#### 6. Errores frecuentes o confusiones
- Subir la lámina completa con texto al generador y obtener letras pegadas en la pared.
- Dejar que la IA estandarice a todo el elenco en la misma complexión delgada, edad rejuvenecida y estatura uniforme.
- Usar disfraces turísticos estereotipados para indicar el país de un personaje en lugar de rasgos, clima y vestuario cotidiano real.
- Confundir expresión intensa fotorrealista (ojos muy abiertos en shock o regaño frontal con pliegues anatómicos reales) con deformación caricaturesca de ojos imposibles o piel plástica.

#### 7. Resumen de ideas esenciales
- La Hoja de Personaje fija simultáneamente **identidad cultural/regional, complexión física (somatotipo), rango expresivo fotorrealista y vestuario ancla**.
- Combinar complexiones y estaturas contrastadas (corpulento vs. menudo) potencia el humor visual instantáneo en pantalla móvil.
- Usa siempre fondo neutro, luz difusa y recortes limpios separados (`refs_limpias/`) con 5 expresiones clave verosímiles.

---

### Lección 2.2: Referencias de personaje (*Character Reference*, *Style Reference*, semillas bloqueadas y LoRAs ligeros) en flujos 2026

#### 1. Título
Ingeniería de consistencia en 2026: orquestar referencias de personaje, estilo, semillas y LoRAs ligeros sin conflictos

#### 2. Objetivo
Distinguir la función exacta de cada mecanismo moderno de consistencia y ensamblar un flujo de doble paso (*keyframe* fijo aprobado → imagen-a-video) que preserve identidad y estilo en escenas inéditas.

#### 3. Explicación conceptual completa
En los flujos actuales —documentados en guías como Runway Academy, Adobe Learn y OpenAI Help Center— el fallo más común es pedirle a una sola referencia que controle todo a la vez. El método profesional **desacopla responsabilidades** en cuatro herramientas:

1. **Referencia de personaje (*Character Reference*):** Responde *«¿quién aparece?»*. Extrae rostro, edad, cabello y ropa de tu recorte limpio maestro.
2. **Referencia de estilo (*Style Reference*):** Responde *«¿con qué cámara, grano y paleta está fotografiado?»*. Unifica la atmósfera sin copiar caras ni muebles.
3. **Semilla bloqueada (*Locked Seed*):** Responde *«¿cómo repetir la base aleatoria para micro-ajustes?»*. Sirve para pulir un *mismo* encuadre, pero **no** garantiza el mismo rostro si cambias de ángulo o locación.
4. **LoRA ligero:** Responde *«¿cómo fijar en memoria un rostro recurrente en decenas de escenas?»*. Entrenado con 12–20 recortes limpios y variados, brinda estabilidad sobresaliente en temporadas largas.

El estándar operativo de `AU-NV-101` es siempre el **doble paso**: *Referencias → Fotograma clave fijo (`9:16`) auditado → Imagen-a-Video*. Pedirle directamente a un modelo de texto-a-video que sostenga dos personajes, un patio exacto y actuación coherente en un solo disparo multiplica rostros derretidos y desperdicio de créditos.

#### 4. Desarrollo de los conceptos principales
- **Roles separados:** Una imagen por función; nunca mezcles una referencia de estilo con luz opuesta a tu escena.
- **Flujo *Keyframe → Video*:** Auditar cara, manos y ropa en imagen fija antes de animar.
- **Mito de la semilla:** Útil en ajustes finos de una misma toma, insuficiente para cambiar de pose o cuarto.
- **Balance de pesos:** Exceso de peso congela la pose; falta de peso devuelve a un «primo lejano» del actor.
- **No reciclar frames degradados:** Siempre volver a la Hoja Maestra para evitar deriva acumulada (*generation drift*).

| Mecanismo | Función | Fortaleza | Limitación / mito |
|---|---|---|---|
| **`Character Reference`** | Identidad y ropa | Rápido, sin entrenamiento | Sufre en perfiles extremos o sombra dura |
| **`Style Reference`** | Paleta, grano y lente | Cohesiona patio, cocina y sala | Si pesa mucho tiñe piel o ropa |
| **Semilla (*Seed*)** | Micro-iteración | Ajusta manos o mirada en igual plano | No sostiene al actor al girar/mudar set |
| **LoRA ligero** | Memoria de rostro | Estabilidad máxima en series largas | Aprende errores si el dataset es repetitivo |
| **Imagen-a-Video** | Actuación controlada | Blinda el fotograma desde el segundo 0 | Giros bruscos degradan el final del clip |

#### 5. Ejemplo concreto
Plano doble del Episodio 1 (Martha y la Muerte en el patio, `9:16`):
- **Flujo directo (fallido):** Texto-a-video pidiendo dos mujeres, patio, maíz y diálogo. Al segundo 4 el maíz desaparece y el mandil se vuelve blanco.
- **Flujo desacoplado (2026):** Se cargan `patio_tarde_base.png` (locación), `martha_3q_enojo.png` (Ref. Personaje 1), `muerte_3q_cansada.png` (Ref. Personaje 2) y `estilo_fotodocumental_mx.png` (Ref. Estilo). Se aprueba primero el *keyframe* fijo (ajustando detalles mínimos con semilla bloqueada o *inpainting*) y luego se anima con verbos físicos sutiles: «Martha levanta una mazorca y frunce el ceño; la Muerte baja los hombros».

#### Profundización aplicada: Evitar la fusión de identidades (*identity bleed*) y el promediado de complexiones en escenas dobles
Cuando dos personajes comparten encuadre —ya sea Martha con Don Chuy en la cocina o un hombre muy corpulento junto a una abuela menuda en una playa pesquera—, el modelo cruza atributos con frecuencia (*identity bleed*): mezcla bigotes o rasgos étnicos entre caras, intercambia estampados de ropa o **promedia sus cuerpos**, adelgazando al personaje robusto y alargando al personaje menudo hasta dejarlos del mismo tamaño. Este problema se agrava cuando ambos sujetos ocupan el centro del encuadre o se describen en una sola oración larga llena de adjetivos mezclados.

Para blindar tus escenas dobles o triples en `AU-NV-101`, aplica tres defensas prácticas:
1. **Asignación estricta por tercios con ancla de complexión y escala:** Escribe el prompt separando explícitamente izquierda y derecha, vinculando cada posición a su archivo de referencia y fijando su diferencia física («En el tercio izquierdo en primer plano, [Ref. 1: hombre afrocosteño muy corpulento, agachado en cuclillas con mirada de shock]... En el tercio derecho ligeramente detrás, [Ref. 2: abuela menuda de baja estatura y cabello blanco rizado, de pie con gesto feroz de regaño]...»).
2. **Montaje por plano y contraplano individual:** En pantallas verticales `9:16`, alternar un plano individual cerrado de cada personaje suele resultar **más expresivo y nítido** que forzar dos cuerpos completos en un marco estrecho, y elimina por completo la contaminación de rasgos y estaturas.
3. **Composición en dos tiempos (*plate* + *inpainting*):** Cuando necesites obligatoriamente un plano doble de apertura o de contraste físico, genera primero al personaje principal con su complexión exacta dejando espacio despejado a su lado; después inserta al segundo personaje mediante edición localizada alimentada *únicamente* con su propia referencia limpia.

#### Plantilla práctica de orden de prompt (4 bloques limpios)
Para mantener resultados predecibles en cada plano, conserva siempre esta secuencia fija:
1. **Bloque de sujeto, complexión y expresión:** Quién está en cuadro (procedencia/edad real), su somatotipo y postura exacta, posición por tercios y gesto facial específico (sobresalto, regaño frontal, burla seca).
2. **Bloque de vestuario y utilería ancla:** Prendas fijas exactas y objeto en mano o en piso (mazorca, taza, libreta arrugada, cadena oxidada gigante, mascota pequeña).
3. **Bloque de locación fija:** Nombre y elementos ancla del entorno en el ángulo correspondiente (lavadero, tele vieja, palapa de madera con lancha pesquera y palmeras al fondo).
4. **Bloque de cámara, lente y luz:** Relación `9:16`, lente (`35 mm` o `50 mm`), altura de ojos, dirección/temperatura de luz y textura fotográfica sin retoque.

#### Matriz comparativa y criterios de decisión: ¿Referencias directas o LoRA ligero?

| Variable | Referencias directas | LoRA ligero |
|---|---|---|
| **Preparación** | Minutos | Horas de curado y entrenamiento |
| **Volumen ideal** | 1–4 episodios piloto | 6–30+ episodios recurrentes |
| **Cambios fuertes de luz** | Moderado | Alto (con dataset variado) |
| **Riesgo principal** | Deriva leve en planos lejanos | *Overfitting* (pose rígida) |

#### Análisis paso a paso en la práctica: Pipeline repetible por plano
1. **Clasifica el plano:** Individual (más seguro en `9:16`) o doble (separa por tercios o compón por partes).
2. **Carga el paquete mínimo:** Placa de locación, recorte del personaje cercano al gesto deseado y referencia de estilo neutra.
3. **Escribe el prompt en 4 bloques:** *Sujeto/gesto → Utilería → Posición en locación → Cámara/luz*.
4. **Aprueba el *keyframe*** usando semilla o *inpainting* para pulir manos o mirada.
5. **Anima con moderación:** En imagen-a-video describe solo qué se mueve y qué permanece quieto.

#### Reflexión guiada y autochequeo
*Pregunta:* Cuando un personaje solo se parece un 70% al original, ¿pruebas adjetivos nuevos al azar o revisas qué imagen de referencia entró en conflicto con el ángulo o la luz?

**Análisis guiado:** Casi toda deriva nace de entradas contradictorias (referencia frontal forzada a perfil, estilo muy saturado o cruce entre dos sujetos). Auditar los insumos ahorra tiempo y créditos.

#### 6. Errores frecuentes o confusiones
- Creer que bloquear la semilla basta para toda una temporada.
- Entrenar un LoRA con 15 fotos idénticas (solo clona una pose rígida).
- Usar capturas de episodios anteriores en vez de la Hoja Maestra (*generation drift*).
- Pedir giros de 180° o carreras rápidas en un solo clip de imagen-a-video.

#### 7. Resumen de ideas esenciales
- Desacopla identidad (`Character Ref`/LoRA), estilo (`Style Ref`), micro-ajustes (`Seed`) y movimiento (*Keyframe → Video*).
- Combate el *identity bleed* con tercios explícitos, plano/contraplano o *inpainting*.
- Regresa siempre a la Hoja Maestra limpia para impedir deriva acumulada.

---

### Lección 2.3: Coherencia de iluminación, textura fotorrealista y encuadre vertical `9:16` para evitar aspecto «plástico» de IA

#### 1. Título
Fotografía doméstica creíble en `9:16`: destruir el «look plástico» mediante luz motivada, textura y óptica

#### 2. Objetivo
Aplicar principios reales de iluminación motivada, textura orgánica y composición vertical `9:16` para que todas las escenas luzcan filmadas en la misma casa real y no generadas en un estudio sintético.

#### 3. Explicación conceptual completa
Incluso con cara y ropa consistentes, una frente brillante como cera, poros borrados y un fondo derretido en crema delatan al instante el **aspecto «plástico» de la IA**. Paradójicamente, pedir «8k, hiperrealista extremo, obra maestra cinematográfica» empeora el problema porque empuja al modelo hacia estética de anuncio publicitario hiperpulido.

El fotorrealismo doméstico se apoya en tres pilares físicos:
1. **Iluminación motivada y continua:** Toda luz nace de un objeto creíble (ventana lateral de tarde, foco cálido de cocina, resplandor frío de la tele vieja). Si en el Plano 1 la luz cae en la mejilla izquierda, en el contraplano del mismo patio no puede saltar a un reflector frontal invisible.
2. **Textura orgánica e imperfecciones:** Poros finos, arrugas reales, algodón arrugado, pintura mate ligeramente gastada y grano sutil devuelven verdad documental al rostro y al cuarto.
3. **Óptica moderada (`35–50 mm`) y zona segura `9:16`:** Los lentes moderados preservan los objetos ancla sin deformar narices ni aislar al personaje como fotomontaje. En vertical, mantén ojos y gestos en la **zona segura central**, lejos del borde superior y del cuarto inferior ocupado por subtítulos y botones de la plataforma.

#### 4. Desarrollo de los conceptos principales
- **Luz motivada:** Cada sombra y reflejo responde a ventana, puerta, foco o pantalla visible.
- **Continuidad de dirección y temperatura:** Registrar lado de entrada de la luz y hora de escena.
- **Textura sobre palabras mágicas:** Preferir «piel sin retoque, luz difusa, grano fino» frente a «8k masterpiece».
- **Óptica creíble:** `35 mm` para contexto de cuarto; `50 mm` para planos medios y reacciones.
- **Zonas seguras `9:16`:** Proteger rostros y pistas visuales de la interfaz móvil y los subtítulos.

| Dimensión | Aspecto «plástico» (Evitar) | Fotografía doméstica (`AU-NV-101`) |
|---|---|---|
| **Piel** | Lisa, cerosa, dientes de anuncio | Poros finos, arrugas y tono natural desigual |
| **Luz** | Plana de estudio o rayos dorados falsos | Fuente motivada (ventana, foco, tele) con sombras suaves |
| **Color** | Hiper-saturado o sepia exagerado | Paleta cotidiana contenida y blancos cremosos |
| **Fondo / lente** | *Bokeh* extremo que borra el set | Profundidad media (`35–50 mm`) que deja leer objetos ancla |
| **Acabado** | Limpieza digital estéril | Grano sutil, pliegues de uso y textura mate |

#### 5. Ejemplo concreto
Don Chuy viendo la tele vieja al anochecer:
- **Enfoque plástico:** «Hombre mexicano de 65 años viendo tele, 8k, iluminación cinematográfica épica, colores vibrantes, fondo muy desenfocado». Resultado: rostro de cera y halo naranja artificial.
- **Enfoque doméstico (`AU-NV-101`):** «Vertical `9:16` a la altura de los ojos, lente `35 mm`, estilo documental sin retoque. Don Chuy en sillón café gastado (tercio izquierdo), camisa de cuadros beige. Luz principal fría y tenue de la tele vieja a la derecha; luz secundaria cálida de foco de cocina por puerta trasera izquierda. Piel real con arrugas, leve grano fino, textura auténtica en carpeta tejida y pared marcada, espacio libre arriba y abajo».

La segunda instrucción no pide «más calidad»: pide **física real y limitaciones de cámara**. Esa humildad visual hace que el cerebro acepte la escena en una fracción de segundo. Para reforzar la coherencia cuando generes un contraplano en la misma sala (por ejemplo, Doña Martha mirando hacia Don Chuy desde el marco de la cocina), conserva intactas las dos fuentes lumínicas y solo invierte la posición relativa: si la tele vieja quedaba a la derecha de Don Chuy, ahora su reflejo azulado rozará suavemente el borde izquierdo del mandil y la mejilla de Martha, mientras la luz cálida del foco de cocina queda detrás o ligeramente por encima de ella. Así la geografía lumínica confirma que ambos respiran en la misma habitación.

#### Profundización aplicada: Altura de cámara, luz mixta y «pegamento óptico»
En el lenguaje del costumbrismo, la **altura de cámara** determina la empatía del espectador. Situarla a la altura de los ojos o del pecho (como quien se sienta en otra silla del patio) genera cercanía inmediata y vuelve más creíble la normalización de lo insólito. Un leve contrapicado (apenas 10–15% por debajo de la mirada) refuerza la autoridad cómica de Doña Martha cuando impone una tarea; un picado ligero vuelve más frágil y simpática a la Muerte despistada cuando encoge los hombros o esconde una tortilla quemada.

La **iluminación mixta doméstica** aporta profundidad sin artificios. En el patio de tarde, combina la luz difusa fría del cielo abierto con el rebote cálido del cemento y el muro verde agua. En la sala al anochecer, mezcla un foco cálido doméstico proveniente de la cocina contigua con el resplandor frío y tenue de la televisión de cinescopio sobre las mejillas o gafas de Don Chuy. Ese diálogo entre dos temperaturas cotidianas genera atmósfera real sin caer en neones morados de ciencia ficción.

Por último, aplica en posproducción un **«pegamento óptico»** sencillo (como los flujos de corrección básica de color y grano explicados en Adobe Learn): iguala ligeramente exposición y balance de blancos en toda la secuencia y coloca encima una capa muy sutil de grano uniforme. Aunque un plano venga de una tanda matutina y otro de un ajuste nocturno, ese acabado común los cohesiona como si hubieran salido del mismo sensor.

#### Matriz comparativa y criterios de decisión: Óptica y encuadre vertical

| Tipo de plano | Focal equiv. | Uso ideal | Riesgo en `9:16` |
|---|---|---|---|
| **Establecimiento corto** | `28–35 mm` | Ubicar cuarto y polos (2–3 s máx.) | Actores demasiado pequeños |
| **Plano medio** | `35–50 mm` | **Principal:** rostro, manos y utilería | Cortar objeto clave en el borde |
| **Primer plano** | `50–85 mm` suave | Ironía seca y micro-reacciones | Perder lectura del lugar |
| **Plano detalle** | `50 mm` cercano | Libreta, tortilla, tarjeta de collar | Texto largo ilegible de IA |

#### Análisis paso a paso en la práctica: Checklist del «look real» antes de animar
1. **Escribe la biblia de luz de la escena** (hora, lado de entrada, fuentes activas).
2. **Revisa la piel al 100% de zoom:** Regenera si la frente luce barnizada o sin textura.
3. **Comprueba la caída de sombras** en pies, silla y cubeta (mismo sentido).
4. **Valida zonas seguras `9:16`** con una plantilla mental o guía de editor.
5. **Aplica grano fino y balance global** en el montaje final.

#### Reflexión guiada y autochequeo
*Pregunta:* Si conviertes mentalmente a blanco y negro tus dos últimos planos consecutivos, ¿las sombras y el contraste siguen pareciendo de la misma hora y lugar?

**Análisis guiado:** Quitar el color revela al instante saltos de dirección de luz y contraste que la paleta disfraza. Corregir primero luz y exposición ahorra horas de retoque.

#### 6. Errores frecuentes o confusiones
- Saturar el prompt con «8k, masterpiece, ultra photorealistic».
- Invertir la dirección de luz para «favorecer» un rostro en el contraplano.
- Abusar del *bokeh* extremo hasta borrar las paredes ancla.
- Teñir todo con filtros sepia/amarillos para simular «estética mexicana».

#### 7. Resumen de ideas esenciales
- Combate el aspecto plástico con **luz motivada, textura con imperfecciones y óptica `35–50 mm`**.
- Respeta la zona segura `9:16` para que ojos y pistas nunca queden tapados por subtítulos o botones.
- Un ajuste ligero de exposición y grano uniforme en edición unifica visualmente todo el episodio.

---

### Lección 2.4: Diagnóstico visual y control de calidad de continuidad entre escenas y capítulos

#### 1. Título
Oficio de continuista en la era de la IA: detectar, clasificar y corregir rupturas visuales sin rehacer todo

#### 2. Objetivo
Aplicar un protocolo ágil de diagnóstico visual (*Visual QC*) con semáforo de severidad y correcciones quirúrgicas para mantener continuidad impecable entre escenas y capítulos.

#### 3. Explicación conceptual completa
Incluso con buenas referencias, la IA introduce **derivas silenciosas**: un botón que desaparece, una luz que se enfría o una mirada invertida. Ante esto, muchos creadores caen en dos extremos: ignorarlo todo o regenerar desde cero diez veces por ansiedad. La práctica profesional adopta el rol del **continuista**: auditar tus planos **lado a lado en una tira de contacto** para vencer la *ceguera de autor* y clasificar cada hallazgo según su impacto real en la historia.

Además, vigila siempre el **eje de acción (regla de los 180°)**: si en el plano general Martha está a la izquierda mirando a la derecha hacia la Muerte, en su contraplano individual **debe seguir mirando a la derecha**, y la Muerte hacia la izquierda. Si el modelo invierte la mirada, parece que hablan hacia paredes opuestas.

#### 4. Desarrollo de los conceptos principales
- **Tira lado a lado:** Revisar fotograma inicial y final de cada plano junto al episodio previo.
- **Semáforo de severidad:** **Rojo** (corregir siempre: identidad, ropa ancla, eje `180°`), **Amarillo** (evaluar/parchear: color leve, utilería secundaria, manos) y **Verde** (tolerar: hoja de planta lejana desenfocada).
- **Seis capas de auditoría:** Rostro/edad, vestuario ancla, manos/utilería, luz/temperatura, eje `180°`/escala y estabilidad de movimiento.
- **Reparación quirúrgica:** Elegir gradación de color, inserto detalle o *inpainting* antes que regenerar todo.
- **Memoria inter-episodio:** Anotar en 3 líneas cambios permanentes de utilería o entorno al cierre de cada capítulo.

| Categoría | Severidad | Síntoma | Causa probable | Corrección eficiente |
|---|---|---|---|---|
| **Identidad / edad** | Roja | Rostro más joven o distinta nariz | Frame secundario usado como ref. | Regenerar desde **Hoja Maestra** |
| **Vestuario ancla** | Roja | Cambia mandil o cruce de rebozo | Prompt vago o sobrepeso de estilo | *Inpainting* o regenerar con detalle fijo |
| **Eje de mirada `180°`** | Roja | Ambos miran hacia el mismo lado | Faltó dirección de mirada en prompt | Regenerar (espejar solo sin asimetrías) |
| **Salto de luz / color** | Amarilla-Roja | Toma cálida seguida de fría | Distinto prompt lumínico | Igualar temperatura en editor o regenerar |
| **Utilería / manos** | Amarilla | Desaparece mazorca o dedo extra | Movimiento brusco en clip | *Inpainting*, recorte o inserto detalle |
| **Fondo lejano** | Verde | Hoja movida en zona borrosa | Variación estocástica normal | Ignorar si no distrae |

#### 5. Ejemplo concreto
Auditoría de 4 planos (*«La Tanda de la Muerte»*):
- *Plano 1 (Martha, Patio):* Aprobado; se fija como referencia cromática.
- *Plano 2 (Muerte, contraplano):* Pared algo azulada (Amarilla). Solución: igualar temperatura en editor sin regenerar.
- *Plano 3 (Martha, plano medio):* Luce 15 años más joven y pierde botones del mandil (Roja). Solución: regenerar *keyframe* volviendo a `martha_3q_enojo.png` y explicitar edad y botones.
- *Plano 4 (Don Chuy, Sala):* Flecos nuevos en la carpeta desenfocada (Verde). Solución: aprobar para cuidar ritmo de producción.

#### Profundización aplicada: Orden operativo y transparencia ética en series semanales
La mayor enemiga de la continuidad en series de dos o tres entregas por semana no es la IA, sino la prisa de última hora. Establecer un **cierre de continuidad de tres minutos** al terminar cada episodio ahorra horas de confusión cuando llegues al capítulo ocho:
- **Nomenclatura estricta de archivos:** Usa etiquetas ordenadas (`Ep01_P01_Martha_kf_v2.png`, `Ep01_P01_Martha_clip_final.mp4`) en lugar de nombres caóticos como `final_final_bueno2.png` que llevan a reutilizar fotogramas descartados.
- **Bitácora de estado visual (3 líneas):** Registra cualquier alteración permanente ocurrida en pantalla («al cierre del Ep. 1 la silla blanca quedó astillada en el respaldo», «Martha guardó la libreta en el cajón superior derecho de la cocina») para que el episodio siguiente respete la memoria física del universo.
- **Transparencia editorial ante la audiencia:** Mantén activo y claro el etiquetado de contenido generado con IA conforme a las guías de TikTok Support y los principios de la *Recomendación sobre la ética de la IA* de la UNESCO. Cuando el público sabe que disfruta una ficción creativa realizada con IA, valora aún más el oficio de continuidad, dirección y escritura detrás de cada capítulo.

Si detectas que una toma de video falla solo en el último segundo (por ejemplo, una mano se deforma al soltar la taza), no descartes los cuatro segundos impecables previos: **corta en movimiento** un instante antes del artefacto o cubre el remate con un plano detalle limpio de la taza sobre la mesa. Ese criterio de montaje evita desperdiciar recursos y mantiene el ritmo ágil del episodio.

Además, al pasar del Episodio 1 al Episodio 2 realiza siempre una **comparación de anclaje inter-capítulo**: abre un fotograma aprobado del cierre anterior junto al *keyframe* de apertura del nuevo episodio y confirma en diez segundos que el tono de piel, la proporción de canas, el color del mandil y la saturación de la pared verde agua no hayan derivado lentamente. Si detectas una pequeña desviación progresiva, regresa de inmediato a la Hoja Maestra original antes de que el cambio se vuelva irreversible a mitad de la temporada.

#### Matriz comparativa y criterios de decisión: ¿Ajustar, ocultar o regenerar?

| Estrategia | Cuándo usarla | Costo | Precaución |
|---|---|---|---|
| **Editor (color / crop / espejo)** | Saltos leves de luz o encuadre | Muy bajo | No espejar si hay lunares, texto o rebozo asimétrico |
| **Inserto detalle puente** | Fallo de 1 s en manos o utilería | Bajo | Además dinamiza el montaje |
| ***Inpainting* localizado** | Error puntual en botón, manga o dedo | Bajo-medio | Preserva la expresión ya aprobada |
| **Regeneración desde Hoja Maestra** | Ruptura de rostro, edad, ropa o eje | Medio | Única solución real para fallos rojos |

#### Análisis paso a paso en la práctica: Checklist de 5 minutos antes de publicar
1. **Pasada muda en fila:** ¿Parecen la misma persona, ropa y casa?
2. **Pasada de luz:** ¿Sombras y temperatura mantienen coherencia?
3. **Pasada de eje `180°`:** ¿Los personajes se miran *entre sí* al cortar?
4. **Pasada de manos y utilería:** ¿Siguen presentes mazorca, taza o libreta?
5. **Pasada inter-episodio:** ¿Coincide con la Hoja Maestra y el episodio anterior?

#### Reflexión guiada y autochequeo
*Pregunta:* Si el mandil azul marino de Doña Martha se volvió azul eléctrico entre dos planos, ¿revisas primero la palabra «azul» en el prompt o el peso y saturación de tu referencia de estilo?

**Análisis guiado:** Casi siempre el culpable es una referencia de estilo saturada o el desbalance entre `Character` y `Style Reference`. Revisar insumos (o corregir tono con máscara en editor) resulta más rápido que acumular adjetivos.

#### 6. Errores frecuentes o confusiones
- Aplicar *flip horizontal* sin revisar lunares, pasadores, rebozos ni números del calendario.
- Invertir horas perfeccionando una maceta desenfocada irrelevante.
- Usar el último video exportado como referencia del próximo capítulo.
- Omitir la revisión final en tamaño real de teléfono móvil.

#### 7. Resumen de ideas esenciales
- Audita planos lado a lado en 6 capas aplicando el semáforo Rojo / Amarillo / Verde.
- Respeta siempre la regla de los `180°` y revisa asimetrías antes de espejar un plano.
- Prioriza reparaciones quirúrgicas y regresa siempre a la Hoja Maestra para errores rojos.

---

### Cuadro comparativo de referencia

| Pilar del Módulo 2 | Artefacto / técnica | Problema que resuelve | Señal de mala ejecución |
|---|---|---|---|
| **Hojas de personaje** (2.1) | Vistas + 3 gestos + vestuario ancla | Evita cambios de cara, edad y ropa | Texto incrustado, fondo ruidoso o luz dura |
| **Flujos 2026** (2.2) | `Character/Style Ref`, `Seed`, LoRA, *Keyframe→Video* | Identidad fiel sin fusión facial | Confiar solo en la semilla o saltar a texto-a-video |
| **Fotografía real `9:16`** (2.3) | Luz motivada, textura, `35–50 mm`, zona segura | Elimina look plástico o de anuncio | Piel cerosa, *bokeh* extremo o rostro tapado |
| **Diagnóstico *Visual QC*** (2.4) | Tira en fila, semáforo, eje `180°` | Detecta y repara sin rehacer todo | Regenerar a ciegas o espejar asimetrías |

---

## E. Evaluación del módulo

### Pregunta 1

En la Escena 1 (patio), Doña Martha lleva mandil azul marino de cuadros pequeños con dos botones blancos y un lunar izquierdo. En la Escena 2 (cocina), mantiene el rostro pero aparece con mandil floreado verde. El prompt decía: *«Doña Martha en cocina mexicana rústica, ropa de casa tradicional, mirando el comal»*. ¿Cuál es el diagnóstico y la corrección más precisa?
- A) Faltó añadir «8k hiperrealista» al final del prompt para fijar el color.
- B) La cocina mexicana bloquea el azul; conviene cambiar toda la serie a mandil verde.
- C) El prompt reemplazó el vestuario ancla específico por la frase vaga «ropa de casa tradicional», permitiendo al modelo reinventar la prenda; se corrige restituyendo la descripción fija junto al recorte de referencia y, si el resto del plano sirve, aplicando *inpainting* solo sobre el mandil.
- D) Es imposible fijar un mandil sin entrenar un LoRA de 500 fotografías.
**Respuesta correcta:** C
**Retroalimentación:** La expresión «ropa de casa tradicional» es estadísticamente ambigua y abre la puerta a inventar cualquier prenda típica. Al fijar de nuevo el vestuario ancla exacto («mandil azul marino de cuadros pequeños con dos botones blancos») junto con el recorte limpio de referencia, se blinda la identidad textil. Si la actuación, la cara y la luz de la Escena 2 ya son óptimas, el *inpainting* localizado solo sobre el mandil repara la continuidad en segundos sin rehacer todo el plano.

### Pregunta 2

En la Escena 1, Don Chuy recibe luz cálida lateral suave desde la ventana izquierda. En la Escena 2 (primer plano en la misma sala y minuto), luce iluminado de frente con luz azul brillante, piel completamente lisa sin arrugas y fondo borroso extremo. El prompt fue: *«Primer plano de Don Chuy, piel perfecta, 8k, iluminación cinematográfica épica, bokeh extremo, masterpiece»*. ¿Por qué se ve «plástico» y desconectado?
- A) Por usar etiquetas de «perfección y estudio» (`piel perfecta`, `iluminación cinematográfica épica`, `bokeh extremo`, `masterpiece`) y omitir la fuente motivada y dirección de sombra de la Escena 1, lo cual borró arrugas reales y rompió la temperatura/dirección de luz de la sala.
- B) Por no haber usado un lente ojo de pez en lugar de `50 mm`.
- C) Porque un primer plano requiere mostrar primero el exterior de la calle.
- D) Por no usar contrapicado extremo en la silla de Don Chuy.
**Respuesta correcta:** A
**Retroalimentación:** Las etiquetas de «perfección» y «épica» empujan al modelo hacia piel cerosa de anuncio comercial y rejuvenecimiento facial artificial. Al omitir la luz motivada izquierda y abusar del *bokeh* extremo, el corte rompe la física lumínica de la Escena 1 y borra la identidad reconocible de la sala ancla.

### Pregunta 3

Una creadora intenta sostener a la Muerte despistada entre Escena 1 (frontal en patio) y Escena 2 (perfil sentada frente a la puerta) usando *solo* la misma semilla bloqueada (*seed*), sin `Character Reference` ni hoja de perfil. El cráneo y el rebozo cambian por completo. ¿Por qué falló?
- A) Porque las semillas bloqueadas solo existen en animación estilizada de `AU-SA-101`.
- B) Porque la madera de la puerta altera numéricamente la semilla.
- C) Porque en `9:16` los modelos no admiten planos de perfil.
- D) Porque la semilla solo estabiliza micro-variaciones cuando pose y composición casi no cambian; al girar de frontal a perfil sin referencia visual de personaje ni vista de perfil en su hoja maestra, no puede sostener la identidad.
**Respuesta correcta:** D
**Retroalimentación:** Creer que el *seed* bloquea a un actor entre ángulos distintos es un mito frecuente: solo estabiliza el ruido base en composiciones muy similares. Para girar la cabeza de frontal a perfil conservando cráneo y rebozo se requieren referencias de personaje respaldadas por vistas `3/4` y perfil en la Hoja Maestra (o un LoRA ligero cuando el volumen de capítulos lo amerite).

### Pregunta 4

En la cocina aparecen Doña Martha (izquierda) y Don Chuy (derecha). El prompt omitió separación espacial: *«Dos adultos mayores mexicanos discutiendo, mujer con mandil y hombre con camisa de cuadros beige y bigote»*. En el resultado, Martha lleva camisa de cuadros beige y Don Chuy perdió el bigote. ¿Qué ocurrió y cómo se arregla?
- A) Falta subir fotos con texto encima diciendo «ELLA» y «ÉL».
- B) Es un caso de **fusión de identidades (*identity bleed*)** por mezclar ambos atributos sin asignación espacial estricta; se resuelve asignando tercios explícitos a cada referencia, usando plano/contraplano individual o insertando al segundo sujeto mediante *inpainting*.
- C) Es exclusivo del formato `9:16`; solo se arregla pasando a `16:9`.
- D) Basta cambiar el ángulo a una toma cenital desde el techo.
**Respuesta correcta:** B
**Retroalimentación:** Cuando dos sujetos compiten en un mismo pase sin anclaje espacial claro, el modelo cruza vestuario y rasgos (*identity bleed*). Asignar tercios explícitos a cada referencia, alternar plano y contraplano (muy efectivo en formato vertical `9:16`) o componer el segundo personaje mediante edición localizada elimina la fusión facial.

### Pregunta 5

Tu tira lado a lado detecta tres detalles entre Escena 1 y Escena 2: (1) Martha mira a la derecha y, en su contraplano, la Muerte *también* mira a la derecha; (2) el rebozo gris se volvió apenas más cálido; y (3) una maceta borrosa al fondo perdió una hoja. ¿Qué plan de control de calidad es profesional?
- A) Espejar la Escena 2 sin revisar nada y regenerar la Escena 1.
- B) Regenerar ambas escenas hasta que la maceta borrosa sea idéntica.
- C) Tratar la ruptura del eje `180°` como falla crítica (roja), pero antes de espejar revisar **asimetrías ancla** (cruce del rebozo, muesca del cráneo, fondo); si existen, regenerar pidiendo mirada a la izquierda; igualar el tono del rebozo en edición y tolerar la hoja de la maceta desenfocada (verde).
- D) Quitar los diálogos para que no importe hacia dónde miran.
**Respuesta correcta:** C
**Retroalimentación:** Aplicar el semáforo de severidad evita desperdiciar tiempo y créditos: se corrige la falla crítica del eje de mirada (`180°`) cuidando no invertir asimetrías ancla con un *flip* ciego, se resuelve el matiz cromático menor en edición rápida sin regenerar y se ignora la micro-deriva verde en un fondo desenfocado que no distrae de la historia.

---

## F. Cierre

- **Síntesis del módulo:** Mantener rostros, complexiones corporales, vestuarios y espacios creíbles en `AU-NV-101` exige reemplazar la improvisación textual por un sistema: Hojas de Personaje limpias que fijen **país/cultura cotidiana, somatotipo (complexión y estatura relativa), kit de 5 expresiones fotorrealistas y vestuario ancla**; flujos desacoplados (*Referencias → Keyframe aprobado → Imagen-a-Video*) con defensa contra *identity bleed* y promediado de cuerpos; fotografía doméstica o exterior motivada en `9:16` sin aspecto plástico; y auditorías *Visual QC* por severidad con reparaciones quirúrgicas.
- **Conceptos clave:** Hoja de personaje limpia; casting multicultural sin estereotipos; somatotipo y contraste físico de escalas; kit de 5 expresiones fotorrealistas; vestuario ancla y asimetrías; combate al sesgo de cuerpo estándar y al rejuvenecimiento silencioso; `Character Ref`, `Style Ref`, *seed* y LoRA ligero; *identity bleed* y *generation drift*; luz motivada, óptica `35–50 mm` y zona segura `9:16`; semáforo de continuidad y regla de los `180°`.
- **Qué debes dominar antes de avanzar:** Debes contar con las hojas de personaje limpias de tus 2–3 protagonistas (incluyendo cuerpo entero y 5 gestos clave), una placa limpia de luz y estilo de tu locación principal, la práctica del flujo en dos pasos (*keyframe* antes de animar) y la auditoría en fila de rostro, complexión, ropa, luz, manos y eje `180°`.
- **Referencias bibliográficas y recursos verificados (vigentes 2025–2026):**
  - Runway. *Runway Academy — Gen-4 References, Multi-Subject Consistency & Generative Video Workflows*. https://academy.runwayml.com/
  - Adobe. *Adobe Learn — Photography, Color Grading, Compositing & Vertical Video Tutorials*. https://helpx.adobe.com/creative-cloud/tutorials-explore.html
  - OpenAI. *OpenAI Help Center — Image Generation, Editing & Prompting Best Practices*. https://help.openai.com/
  - Pixar Animation Studios & Khan Academy. *Pixar in a Box: Visual Storytelling & Character Design* (siluetas, proporciones y expresividad). https://www.khanacademy.org/computing/pixar/storytelling
  - Paul Ekman Group. *Facial Action Coding System (FACS) & Universal Facial Expressions Reference* (anatomía muscular de asombro, ira/regaño y desprecio). https://www.paulekman.com/facial-action-coding-system/
  - TikTok. *TikTok Support — AI-Generated Content Labeling & Safe Zone / Creator Guidance*. https://support.tiktok.com/
  - UNESCO. *Recommendation on the Ethics of Artificial Intelligence* (representación cultural respetuosa y transparencia). https://www.unesco.org/en/artificial-intelligence/recommendation-ethics
