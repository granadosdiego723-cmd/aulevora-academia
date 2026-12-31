# AULEVORA — Academia Digital — PRIMERA COLECCIÓN ACADÉMICA

---

# MÓDULO 4: Animación de Escenas (Image-to-Video) y Continuidad Cinematográfica
**Curso:** Producción de Micro-Novelas y Series Virales con IA (Formato Episódico) (`AU-NV-101`) | **Nivel:** AULEVORA Oficial | **Escuela:** AULEVORA Media & Production

---

## A. Identificación

- **Número y nombre del módulo:** Módulo 4 — Animación de Escenas (Image-to-Video) y Continuidad Cinematográfica.
- **Duración estimada:** 2 horas (120 minutos).
- **Objetivo particular:** Transformar fotogramas clave consistentes de micro-novelas fotorrealistas en secuencias animadas fluidas mediante flujos *Image-to-Video*, redactando *prompts* de movimiento precisos que separen acción del sujeto y movimiento de cámara, alternando escalas televisivas clásicas, rescatando errores frecuentes sin agotar créditos y asegurando continuidad de dirección, luz y ritmo entre clips consecutivos.
- **Resultados de aprendizaje del módulo:**
  1. Redactar *prompts* de movimiento controlados que separen claramente la acción física del personaje (señalar, comer, voltear a la TV) del comportamiento de cámara (fija documental, ligero *zoom in* dramático, plano-contraplano).
  2. Planificar y alternar escalas televisivas —plano general, plano medio y primer plano— para ubicar el espacio, conducir el diálogo y potenciar el remate cómico en pantalla vertical `9:16`.
  3. Diagnosticar y rescatar defectos frecuentes en video generado por IA (manos extrañas, objetos que desaparecen, física rota o parpadeo facial) aplicando correcciones económicas sin desperdiciar créditos en regeneraciones ciegas.
  4. Ejecutar un flujo de continuidad cinematográfica entre clips consecutivos respetando *raccord* de mirada, dirección, iluminación, ritmo de corte y extracción limpia desde el mejor fotograma útil.

---

## B. Introducción

Un guion con humor brillante y una galería de fotogramas impecables siguen siendo, hasta este punto, un álbum de fotografías silencioso. El salto definitivo de una micro-novela fotorrealista ocurre cuando Doña Martha baja despacio la taza de café sin que se le derrita la mano, Don Chuy voltea intrigado hacia la tele vieja iluminado por su resplandor azul y la Muerte despistada abre su libreta de espiral con una pausa torpe justo antes del remate. Ese movimiento sutil y creíble es lo que convence al espectador de que está frente a una escena viva y no frente a una presentación de diapositivas con voz encima.

Sin embargo, el flujo *Image-to-Video* (imagen a video) es también el punto donde más presupuestos se evaporan por falta de método. Muchos creadores copian la descripción visual completa que ya venía dentro de la foto, añaden adjetivos vagos como *«épico, cinemático, movimiento dinámico increíble»* y pulsan *generar* cinco veces seguidas cruzando los dedos. El resultado suele ser predecible: la cámara vuela sin necesidad, la cara de Doña Martha se rejuvenece diez años en el segundo tres, la taza se funde con el mantel y los créditos desaparecen antes de armar siquiera un episodio. Animar con criterio cinematográfico significa **decir menos, pero con precisión de director de piso**.

**Importancia del módulo:** En producción episódica profesional, cada generación de video cuesta tiempo y presupuesto real. Aprender a pedir exactamente una acción física simple, elegir la escala televisiva adecuada, reparar fallos con inteligencia editorial y encadenar clips usando el fotograma más estable marca la diferencia entre quien juega con demos aislados y quien entrega una serie completa, coherente y económicamente sostenible.

**Relación curricular:**
- **Módulo anterior:** En el **Módulo 3** construiste el guion episódico de 45 a 60 segundos en cuatro tiempos, afinaste diálogos naturales y ubicaste el disparador visual dentro de tu sala rústica fija.
- **Módulo siguiente:** En el **Módulo 5** integrarás los clips limpios y continuos de este módulo con voces actuadas, sincronización labial, efectos sonoros domésticos, cintillos de «Última Hora», música incidental y subtítulos optimizados para publicación vertical.

---

## C. Temas desarrollados

### Lección 4.1: Prompts de movimiento controlados: separar sujeto y cámara, y dirigir expresiones faciales (humor seco vs. comedia física con peso real)

#### 1. Título
Ingeniería de *prompts* de movimiento en *Image-to-Video*: separación de sujeto y cámara

#### 2. Objetivo
Redactar instrucciones de movimiento limpias y predecibles para herramientas de *Image-to-Video* que separen explícitamente la acción física del personaje del desplazamiento de cámara, respetando el fotograma inicial para evitar deformaciones, giros erráticos y movimientos antinaturales.

#### 3. Explicación conceptual completa
Existe una diferencia esencial entre escribir un *prompt* para crear una imagen desde cero y escribir un *prompt* para animar una imagen que ya aprobaste (*Image-to-Video*). En las plataformas modernas de video generativo —tal como ilustran las guías oficiales de *Runway Academy* y la documentación de capacidades de *Google DeepMind Veo*—, el fotograma inicial ya contiene casi toda la información estática: edad de Doña Martha, color del suéter vino, flores del sofá forrado con plástico, luz cálida lateral y textura de la tele vieja. Cuando el creador vuelve a repetir párrafos enteros describiendo la ropa y los muebles dentro del *prompt* de movimiento, compite con su propia imagen de referencia y aumenta la probabilidad de que el modelo redibuje objetos que deberían quedarse quietos.

La regla de oro en animación controlada es escribir **solamente el delta de cambio**, dividido en dos canales independientes: **1) acción física del sujeto** y **2) comportamiento de cámara**. Separar ambos canales evita que el modelo mezcle verbos y termine moviendo el cuarto entero cuando solo querías que Don Chuy levantara una ceja. Si le pides *«acción dramática rápida de Don Chuy asustado viendo la televisión»*, el modelo no sabe si debe correr el personaje, agitar la cámara en círculos o encender fuego en la pantalla. En cambio, si escribes dos oraciones cortas y separadas —una para el cuerpo y una para el lente—, el resultado se vuelve sorprendentemente obediente.

En el **canal del sujeto** conviene respetar el principio clásico de **una acción principal y un micro-gesto de apoyo** dentro de un clip de 4 a 6 segundos. En comedia costumbrista realista, las acciones cotidianas pequeñas rinden mucho mejor que las acrobacias: *señalar hacia la derecha con calma*, *llevarse una cucharada de caldo a la boca y detenerse*, *voltear despacio la cabeza hacia el televisor*, *acomodarse los lentes de lectura con un dedo*, *asentir con ironía*. Inspirándonos en los principios de anticipación y peso físico descritos en *The Illusion of Life* (Thomas y Johnston), indicar **velocidad y actitud** (*despacio*, *con incredulidad*, *firmeza cansada*, *respiración suave*) ayuda al modelo a generar inercia humana en lugar de movimientos flotantes tipo muñeco.

En el **canal de cámara**, la mejor amiga del realismo televisivo y viral es la **contención**. Una micro-novela de sala rústica respira credibilidad cuando la cámara se comporta como una grabación real: **cámara fija en tripié (estática documental)** para planos de diálogo limpio, **ligero *zoom in* dramático o *push-in* lento** para remarcar una sospecha o una noticia absurda de última hora, o **leve movimiento orgánico en mano** casi imperceptible para dar textura cercana. Reservar los paneos rápidos o los giros orbitales para momentos rarísimos mantiene intacta la sala, reduce parpadeos en los fondos y te permite cortar después en montaje tipo plano-contraplano con absoluta limpieza.

#### 4. Desarrollo de los conceptos principales
- **Principio de delta (no redescribas la foto):** Empieza el *prompt* asumiendo lo que ya existe. Solo nombra al sujeto por un rasgo inequívoco (*«la señora mayor con mandil»* o *«la figura esquelética con túnica negra»*) y describe únicamente **qué se mueve, cómo y en qué dirección**.
- **Una acción física por clip de 4–6 segundos:** Pedir *«se levanta, camina a la cocina, abre el refri, saca un limón y regresa molesta»* en cinco segundos garantiza extremidades deformes y objetos perdidos. Divide esa cadena en tomas separadas o reduce la toma a una acción en su sitio.
- **Separación explícita mediante etiquetas o punto aparte:** Escribir `Sujeto: ...` y `Cámara: ...` (o usar una frase para el actor y otra para el lente) clarifica prioridades. También conviene añadir un cierre breve de estabilidad cuando el plano es de reacción (*«El resto de la sala permanece quieto y la luz se mantiene constante»*).
- **Vocabulario de cámara televisiva fiable:** Prefiere términos concretos: *cámara fija en tripié*, *acercamiento óptico muy lento hacia el rostro (subtle slow push-in)*, *ligero alejamiento suave (subtle pull-back)*, *leve desplazamiento lateral estable*. Evita adjetivos vacíos como *«cinematográfico épico»* o *«ultra dinámico»*.
- **Dos registros de dirección facial y corporal (contención vs. comedia física fotorrealista):** En `AU-NV-101` no todas las escenas son quietas. Elige de forma consciente qué registro pide el plano y dirígelo con **anclas musculares concretas**:
  - *Registro A — Humor seco / costumbrista contenido:* micro-gestos, parpadeo natural, labios firmes, giro breve de ojos (*«sin abrir la boca en exceso, expresión seria cotidiana»*).
  - *Registro B — Expresión intensa y comedia física fotorrealista:* sobresalto cómico (ojos muy abiertos, cejas arriba, mano derecha llevada al pecho con tensión real), regaño frontal enérgico (ceño muy fruncido, cabeza ligeramente inclinada al frente, articulación firme) y **peso corporal fiel a la complexión** (un personaje corpulento se desplaza con inercia pesada y hombros densos; una abuela menuda hace gestos cortos y secos con brazos tensos). **Regla técnica clave:** para lograr una expresión intensa sin que la cara se derrita, parte siempre de un *keyframe* que ya tenga la postura y emoción base (de tu *Expression Sheet* del Módulo 2) en vez de exigirle al video saltar de cara neutra a shock extremo en dos segundos.

| Elemento del *prompt* | Instrucción ambigua / riesgosa | Instrucción controlada y precisa | Resultado esperado en video |
| :--- | :--- | :--- | :--- |
| **Acción contenida (Registro A)** | *«Doña Martha reacciona súper dramático y hace muchos gestos»* | *«La señora mayor frunce el ceño, señala con calma hacia el televisor a la derecha y luego baja el brazo con cansancio.»* | Movimiento humano verosímil, rostro reconocible |
| **Comedia física / shock (Registro B)** | *«El hombre gordo hace una cara súper graciosa exagerada de miedo y salta»* | *«Desde su postura en cuclillas, el hombre corpulento abre aún más los ojos mirando al perro en el suelo, presiona la mano derecha contra su pecho con respiración agitada y retrocede apenas unos centímetros manteniendo peso corporal real.»* | Expresión cómica intensa y viral sin cara de goma ni pérdida de complexión |
| **Regaño frontal intenso (Registro B)** | *«La abuela grita furiosa moviéndose por todos lados»* | *«La abuela menuda mantiene ambas manos firmes en la cadena, frunce el ceño con fuerza mirando hacia la izquierda e inclina levemente el mentón al hablar con energía, sin perder nitidez facial.»* | Fuerza actoral creíble lista para doblaje y *lip-sync* limpio |
| **Acción de objeto** | *«Don Chuy come una sopa deliciosa»* | *«El hombre mayor sostiene la cuchara sobre el plato, la acerca despacio a su boca y se detiene a medio camino mirando al frente.»* | Menor riesgo de cucharas deformadas o comida flotante |
| **Cámara fija / énfasis** | *«Cámara intensa con efecto de telenovela loca»* | *«Cámara fija en tripié durante el primer segundo, seguida de un ligero acercamiento lento hacia el rostro (slow push-in del 5 al 10 %) manteniendo el fondo estable.»* | Subida sutil de tensión cómica sin marear al público |

#### 5. Ejemplo concreto
Compara cómo funciona la separación *Sujeto / Cámara / Ambiente* tanto en **humor contenido** como en **comedia física expresiva** (clips de 5 segundos):

- **Ejemplo A — Humor seco en interior (Doña Martha en el sofá floral):**
  - *Prompt defectuoso:* *«Una mujer mexicana de 68 años con suéter vino y mandil de cuadros en una sala vieja, estilo fotorrealista 8k cinematográfico increíble, se sorprende muchísimo y grita mientras la cámara gira dinámicamente.»* (Redibuja cara y muebles).
  - *Prompt controlado:* *«Sujeto: La mujer mayor sentada en el sofá gira lentamente la cabeza y los ojos hacia la derecha fuera de cuadro, frunce ligeramente el ceño y sostiene la mirada seria en silencio; parpadeo natural y respiración suave. Cámara: Fija en tripié durante el primer segundo, seguida de un acercamiento lento y muy sutil (subtle slow push-in) hacia su rostro. Ambiente: Los muebles y la luz cálida permanecen estables, con un leve parpadeo azulado de la TV fuera de cuadro.»*

- **Ejemplo B — Expresión intensa y peso corporal real (dúo costeño en playa pesquera):**
  - *Prompt controlado (partiendo del keyframe ya expresivo):* *«Sujeto: En el tercio izquierdo, el hombre corpulento agachado mantiene los ojos muy abiertos mirando al chihuahua al centro, aprieta ligeramente los dedos contra el pecho y toma aire con sobresalto pesado; en el tercio derecho, la abuela menuda aferra la cadena oxidada con ambas manos y gesticula con ceño feroz hacia la izquierda sin mover los pies de la arena. El perro pequeño solo parpadea y ladea suavemente la cabeza. Cámara: Cámara fija en tripié a altura media, encuadre 9:16 estable sin paneos. Ambiente: Brisa costera sutil en las palmeras y el mar al fondo; luz solar nublada y proporciones físicas intactas.»*
  *(Resultado: comedia visual explosiva, expresiones virales 100 % fotorrealistas y cero deformación de cuerpos o manos).*

#### Profundización aplicada: Ahorro de tiempo en un micro-estudio de Tijuana al separar acción y cámara
Un pequeño dúo creativo en Tijuana decidió producir una serie semanal sobre un velador de museo y la estatua de un héroe distraído que bajaba a pedir café a medianoche. Durante su primer fin de semana quemaron casi la mitad de sus créditos mensuales intentando lograr una sola toma de 5 segundos en la que el velador caminaba, giraba con la linterna, hablaba y la cámara le daba la vuelta. En cada generación aparecían cuatro dedos extra en la linterna, el uniforme cambiaba de azul marino a gris o las vitrinas del fondo se doblaban como gelatina.

El lunes aplicaron una revisión sencilla: dejaron de pedir *«tomas maestras todo-en-uno»* y dividieron la escena en dos clips estáticos separados por *prompt*. El Clip A (5 s) usó cámara fija en tripié con el velador inmóvil en su silla y solo un micro-movimiento: *«alza despacio la linterna hacia la derecha y se queda mirando fijo»*. El Clip B (4 s) usó *push-in* muy lento sobre la estatua con un único parpadeo imposible y leve giro del cuello. Al unirlos en edición con el sonido metálico de una silla rechinando, la secuencia pareció rodada con dos cámaras reales y consumió exactamente **una tercera parte** de los intentos previos.

#### Matriz comparativa y criterios de decisión: Tipos de movimiento de cámara en micro-novela vertical

| Movimiento de cámara | Sensación narrativa que aporta | Riesgo técnico en IA | Cuándo elegirlo |
| :--- | :--- | :--- | :--- |
| **Fija en tripié (estática)** | Realismo documental, calma casera, claridad para diálogo | Muy bajo; conserva textura y muebles | Base del 65 % al 75 % de las tomas habladas |
| **Ligero *zoom in* / *push-in* lento** | Sospecha creciente, revelación o chiste seco | Bajo si es sutil y frontal | Disparadores visuales, remates y segundos finales |
| **Ligero *pull-back* (alejamiento suave)** | Descubrir a alguien detrás o ironía de soledad | Medio; el modelo debe inventar bordes del set | Revelar a la Muerte esperando tras el sillón |
| **Paneo o seguimiento en mano fuerte** | Caos físico o persecución urgente | Alto; suele deformar caras y romper la luz | Solo excepciones muy breves y recortadas |

#### Análisis paso a paso en la práctica: Redacción de un *prompt* de movimiento en 5 pasos
1. **Confirma que el fotograma inicial está aprobado al 100 %:** No animes una foto con dedos raros, ojos bizcos ni mala luz esperando que el video «lo arregle»; la animación suele amplificar los defectos del cuadro 0.
2. **Define la única acción del sujeto:** Pregúntate qué verbo físico simple cabe en 4 a 6 segundos (voltear, señalar, bajar la taza, abrir la libreta, asentir). Añade un matiz de actitud (*con flojera*, *incrédulo*, *sigiloso*).
3. **Escribe el comportamiento de cámara aparte:** Inicia otra línea u oración con *Cámara:* y elige entre *fija en tripié*, *acercamiento muy lento* o *sutil alejamiento*. Nunca pidas dos movimientos opuestos en el mismo clip.
4. **Cierra con el ancla de estabilidad:** Aclara en media línea que el vestuario, la disposición de la sala y la luz general se mantienen constantes (salvo el parpadeo azul de la TV si aplica).
5. **Revisa la extensión total:** Un *prompt* de movimiento efectivo suele rondar entre **35 y 75 palabras claras**. Si estás escribiendo un ensayo de 200 palabras, probablemente estás repitiendo la foto en vez de dirigir el movimiento.

#### Reflexión guiada y autochequeo
Un compañero prepara el clip donde Don Chuy escucha la noticia absurda en la tele vieja y escribe: *«Hombre mexicano bigotón en camisa azul sentado en sala rústica estilo cine vintage 4k, escucha sorprendido, se levanta rápido, camina hacia la tele, la golpea dos veces con rabia, regresa al sofá y se sienta enojado mientras la cámara da un giro épico de 360 grados»*. Identifica los tres problemas principales de ese *prompt* y propón cómo dividirlo en una orden realista.

**Análisis guiado:** Los tres problemas son: (1) redescribe toda la estética y ropa que ya están en la foto base, arriesgando mutaciones; (2) exige seis acciones físicas encadenadas en un solo clip corto (levantarse, caminar, golpear dos veces, regresar, sentarse, enojarse), lo cual rompe manos y anatomía; y (3) ordena un giro orbital de 360° en un cuarto cerrado que obligaría a la IA a inventar tres paredes invisibles. La solución es mantener la cámara fija en tripié con Don Chuy sentado, pidiendo solo que *baje el vaso, frunza el ceño mirando a la tele a la derecha y sacuda la cabeza con incredulidad*; si necesita golpear la tele, se resuelve aparte con un segundo clip corto de plano medio cercano junto al aparato.

#### 6. Errores frecuentes o confusiones
- **Mito: «Para que el video sea de alta calidad debo repetir "8k, hiperrealista, lente 50mm" en el prompt de movimiento».** *Realidad:* Esas etiquetas pertenecen a la generación de imagen; en *Image-to-Video* restan foco al movimiento y a veces alteran el grano y la iluminación de tu foto original.
- **Mito: «Una cámara siempre quieta se ve aburrida o amateur».** *Realidad:* En comedia de situación y telenovela cotidiana, el tripié firme permite apreciar micro-gestos faciales, facilita cortes rápidos y hace que el ocasional *zoom in* dramático pegue el doble.
- **Mito: «Puedo pedir en un solo clip que dos personas se hablen, se abracen y cambien de lugar».** *Realidad:* Cuantos más cuerpos interactúen cruzando brazos o caras en el mismo clip, más riesgo de fusiones raras. Mantén acciones separadas y apóyate en el plano-contraplano.
- **Mito: «Más palabras garantizan mayor control sobre la IA».** *Realidad:* Instrucciones contradictorias o largas diluyen la atención del modelo; frases breves, físicas y ordenadas vencen siempre a párrafos sobrecargados.

#### 7. Resumen de ideas esenciales
- En *Image-to-Video* solo se escribe el **delta de cambio** respecto a la foto aprobada, sin redescribir todo el decorado.
- Separar explícitamente el canal del sujeto (*una acción + actitud*) del canal de cámara (*fija, push-in lento o pull-back sutil*) estabiliza drásticamente las generaciones.
- La contención de cámara protege el realismo costumbrista y reserva el énfasis visual para momentos narrativos clave.
- Dividir cadenas largas de acciones en clips cortos independientes ahorra créditos y permite editar con ritmo de televisión real.

---

### Lección 4.2: Control televisivo de escalas: plano general (ubicación), plano medio (diálogo) y primer plano (remate cómico)

#### 1. Título
Gramática televisiva de escalas para micro-novelas verticales: ubicación, diálogo y remate

#### 2. Objetivo
Alternar con intención dramática el plano general, el plano medio y el primer plano en formato vertical `9:16` para orientar espacialmente al espectador, sostener diálogos claros y maximizar la comicidad del remate sin depender de movimientos de cámara arriesgados.

#### 3. Explicación conceptual completa
Uno de los síntomas más comunes de los videos hechos por principiantes con inteligencia artificial es el **«síndrome de la misma distancia»**: todos los clips del episodio están generados en un plano medio casi idéntico, donde el personaje aparece siempre del pecho para arriba y con la misma proporción de fondo. Aunque cada clip aislado luzca bonito, al juntar diez tomas iguales el capítulo se siente plano, monótono y sin pulso cómico. La televisión clásica y la comedia doméstica llevan décadas resolviendo este problema con una herramienta elegante y gratuita: la **variación de escalas**.

En formato vertical `9:16` (pensado para sostenerse a pocos centímetros del ojo en un teléfono), cada escala cumple un trabajo psicológico irremplazable y exige una composición distinta que también se nota en los materiales formativos de *Adobe Learn* sobre encuadre y montaje. El **plano general (o plano de ubicación)** —de cuerpo entero o mostrando buena parte de la sala rústica— responde en 1.5 a 3 segundos a la pregunta *«¿dónde estamos y quién está con quién?»*: Doña Martha a la izquierda en el sofá floral, Don Chuy en el sillón reclinable y la tele vieja parpadeando en el costado derecho, o la Muerte despistada parada junto a la puerta abierta. En vertical no conviene abusar del plano generalísimo lejano (donde las caras parecen hormigas); el ideal es un **plano entero o conjunto cercano** donde aún se distinga la silueta y la relación entre personas y muebles.

El **plano medio (de cintura o pecho hacia arriba)** es el caballo de batalla del diálogo en micro-novelas. Muestra las manos lo justo para señalar o sostener la libreta vieja, conserva referencia del muro o cortina para que el espectador no se pierda, y deja ver con claridad los ojos y la boca para la actuación y el *lip-sync*. Por eso suele ocupar entre el 50 % y el 65 % del episodio, funcionando casi siempre en pares de **plano-contraplano**: cuando Doña Martha habla mirando ligeramente a la derecha, Don Chuy o la Muerte responden en el siguiente clip mirando ligeramente a la izquierda.

Por último, el **primer plano (y primerísimo primer plano / detalle)** es el bisturí del **remate cómico** y del disparador dramático. Llena el encuadre con el rostro de Doña Martha entrecerrando los ojos en silencio, la expresión pasmada de Don Chuy deteniendo el bocado o el objeto absurdo sobre el mantel de hule. Al acercarte justo en el momento de mayor tensión o ironía, obligas al espectador a compartir la emoción íntima del personaje y multiplicas el impacto de una pausa de un segundo. Como en toda buena regla de montaje televisivo, **reservar el primer plano para el giro o remate** evita gastarlo demasiado pronto y convierte el cierre en un golpe memorable.

#### 4. Desarrollo de los conceptos principales
- **Economía visual en `9:16`:** Un teléfono es estrecho y alto; colocar a tres personas alineadas horizontalmente en un plano general pequeño vuelve diminutos los rostros. Aprovecha la **profundidad vertical** (alguien sentado en primer término, otro de pie detrás junto a la puerta, la tele vieja en un segundo nivel) para que la escena respire con naturalidad.
- **El mapa de ubicación antes de cerrar:** Siempre que entre un personaje nuevo (como la Muerte despistada tocando la puerta) o cambie el punto de interés (aparece un paquete en la mesa), un plano conjunto de 2 segundos restablece la geografía de la casa y evita confusión durante los cortes cerrados.
- **Regla del 30 % en cortes consecutivos:** Si unes dos clips del mismo personaje con un ángulo y un tamaño casi idénticos, el corte se siente como un brinco accidental (*jump cut* torpe). Cambia notablemente la escala —por ejemplo, de plano medio a primer plano— o varía el ángulo de mirada para que la transición parezca natural y decidida.
- **Plano detalle como arma narrativa:** Un inserto de 1.5 a 2 segundos de la tele vieja, del reloj de pared, de la taza de atole temblando o de la libreta con un nombre tachado cuenta en silencio lo que ahorraría dos frases enteras de diálogo.
- **Margen seguro (*safe zones*) para subtítulos e interfaz:** En `9:16`, el tercio inferior suele ocuparse con subtítulos, usuario y descripción, y el borde derecho con botones. Encuadra los ojos de tus personajes en el **tercio superior o medio-alto** dentro de los planos medios y primeros planos para que ningún botón tape la boca ni la mirada cómica.

| Escala televisiva | Qué abarca en `9:16` | Función en micro-novela | Duración típica por corte | Proporción sugerida (55 s) |
| :--- | :--- | :--- | :--- | :--- |
| **Plano general / conjunto cercano** | Cuerpo completo o media sala con mobiliario clave | Establecer geografía, distancia entre personajes y entrada del disparador | 2 a 3.5 s | 10 % – 15 % del capítulo |
| **Plano medio** | Cintura/pecho hacia arriba con parte del hombro o manos | Conducir el diálogo, gestos cotidianos y plano-contraplano | 3 a 5 s | 50 % – 65 % del capítulo |
| **Primer plano (rostro)** | Hombros y cabeza llenando el centro-alto | Remate cómico, duda silenciosa, giro emocional o *cliffhanger* | 1.5 a 3.5 s | 15 % – 25 % del capítulo |
| **Plano detalle (inserto)** | Objeto clave (TV vieja, libreta, cuchara, mano) | Mostrar pista visual sin palabras y cubrir cortes limpios | 1.2 a 2.5 s | 5 % – 10 % del capítulo |

#### 5. Ejemplo concreto
Secuencia de **22 segundos (del segundo 32 al 54)** del episodio *«El citatorio equivocado»* mostrando cómo las escalas dirigen la risa **incluso antes de escuchar las voces**:

| Toma y duración | Escala | Contenido visual exacto | Por qué funciona esta escala aquí |
| :--- | :--- | :--- | :--- |
| **Toma A (32–35 s)** | **Plano general / conjunto** | Doña Martha de pie a la izquierda con los brazos cruzados; la Muerte despistada parada junto a la puerta derecha; Don Chuy asoma al fondo en su sillón. | Restablece el triángulo completo antes del remate para que sepamos qué tan cerca está cada quien. |
| **Toma B (35–40 s)** | **Plano medio (Doña Martha)** | Del pecho arriba, mirando hacia la derecha; señala con calma el muro que da hacia la casa de al lado. | Conduce la frase principal (*«Llévese a mi compadre, ese sí le debe a toda la cuadra»*) con mano visible y fondo fiel. |
| **Toma C (40–42 s)** | **Plano detalle (inserto)** | La libreta vieja de espiral abierta en manos esqueléticas; el lápiz chato se detiene y luego empieza a escribir rápido. | Comunica en silencio que la Muerte *sí tomó en serio* el chisme vecinal; además permite cubrir cualquier salto entre clips. |
| **Toma D (42–46 s)** | **Plano medio (Muerte)** | Vista media-corta mirando ligeramente a la izquierda; levanta la vista de la libreta con incomodidad y voltea hacia el televisor. | Prepara la desviación de atención hacia el disparador. |
| **Toma E (46–49 s)** | **Plano detalle (TV vieja)** | El televisor CRT mostrando pleca compuesta en edición: *«ÚLTIMA HORA: Buscan a empleado despistado con guadaña»*. | Paga el gag visual de forma legible en móvil. |
| **Toma F (49–54 s)** | **Primer plano (Muerte)** | Encuadre cerrado a cráneo y lentes colgados; ligera entrada lenta (*push-in*), se congela en silencio absoluto. | Máxima fuerza para el remate cómico y el corte a «Parte 2». |

#### Profundización aplicada: Reencuadre de una serie de telenovela cómica en Bogotá
Una productora independiente de Bogotá creó una serie vertical fotorrealista protagonizada por dos hermanas que atendían una papelería de barrio donde llegaba gente pidiendo certificados imposibles (como un permiso para no asistir a la cena de Navidad). Sus primeros dos episodios se sentían extrañamente rígidos aunque los diálogos tenían muy buen sabor local. Al revisar la línea de tiempo con un colega editor, descubrieron que **11 de las 12 tomas del capítulo estaban en exactamente la misma escala**: plano medio frontal de las hermanas detrás del mostrador. Cuando la escena pedía un chiste seco o un silencio incómodo, la cámara seguía a la misma distancia fría.

Sin regenerar todo el capítulo, rearmaron su lista de planos para el episodio 3: abrieron con un conjunto cercano que mostraba el mostrador, los estantes de cartulinas y el cliente entrando por la derecha; condujeron el intercambio en planos medios cruzados; intercalaron un plano detalle de un sello de madera con tinta roja golpeando la hoja en el giro; y cerraron con dos **primeros planos muy cerrados** (solo cejas, lentes y sonrisa contenida) para el remate final. El cambio convirtió una grabación rígida en un episodio con verdadero ritmo televisivo, y de paso resolvió el espacio de subtítulos porque los rostros dejaron de chocar con el borde inferior.

#### Matriz comparativa y criterios de decisión: Cuándo acercarte y cuándo abrir el plano

| Situación dramática | Escala errónea frecuente | Escala televisiva correcta | Efecto en el espectador |
| :--- | :--- | :--- | :--- |
| **Llega una visita nueva a la sala** | Primer plano apretado sin mostrar puerta ni casa | Plano conjunto / general cercano (2–3 s) | Orienta al instante y evita desorientación |
| **Discusión ágil de tres réplicas** | Alternar dos planos generales donde no se ven ojos | Plano medio en plano-contraplano | Conexión clara con expresiones y mejor lectura de labios |
| **Alguien descubre un objeto extraño** | Describirlo de lejos sin acercarse | Plano detalle (1.5 s) + primer plano de reacción | Humor visual instantáneo incluso sin sonido |
| **Remate sarcástico final** | Plano lejano con toda la sala vacía alrededor | Primer plano cerrado con *push-in* sutil | Multiplica el peso cómico del gesto y la pausa |

#### Análisis paso a paso en la práctica: Cómo planear las escalas de un guion antes de generar imágenes
1. **Imprime o copia tu guion con una columna llamada `Escala`:** Antes de abrir cualquier generador, etiqueta cada réplica con `PG` (general/conjunto), `PM` (medio), `PP` (primer plano) o `PD` (detalle).
2. **Asegura un ancla visual al inicio o en cada cambio de estado:** Verifica que en los primeros 5 segundos exista al menos una toma que muestre la relación espacial entre el personaje y el disparador (por ejemplo, Martha + tele vieja).
3. **Aplica la escalera de tensión:** Empieza más abierto (`PG`/`PM`), conversa en `PM` y cierra los últimos 8 segundos bajando a `PD` y `PP` para rematar con fuerza.
4. **Comprueba la regla del cambio del 30 %:** Si ves dos `PM` seguidos del mismo personaje, funde ambos en un solo clip o convierte el segundo en `PP` para que el corte se sienta intencional.
5. **Revisa las zonas seguras de `9:16`:** Antes de aprobar una imagen base para animar, imagina una franja de subtítulos en el tercio inferior y asegúrate de que ni la barbilla ni la mano protagonista queden tapadas.

#### Reflexión guiada y autochequeo
Un estudiante decide que, como quiere ahorrar pasos, generará **una sola toma muy abierta** de la sala rústica con los tres personajes sentados a lo lejos y dejará correr ese plano durante 25 segundos completos de diálogo cómico antes de hacer un pequeño recorte digital. ¿Por qué esa decisión debilita tanto el humor como el aspecto profesional, incluso si los personajes se ven bien?

**Análisis guiado:** En una pantalla vertical de teléfono, un plano lejano sostenido por 25 segundos vuelve minúsculas las expresiones faciales, mata el ritmo televisivo y dificulta la lectura de labios y reacciones de sorpresa. Además, al hacer recorte digital profundo sobre una sola toma de IA de resolución estándar, la imagen pierde nitidez y evidencia bordes blandos. Lo correcto es combinar el conjunto breve (2–3 s) con planos medios y primeros planos nativos para que cada chiste aterrice cerca de los ojos del público.

#### 6. Errores frecuentes o confusiones
- **Mito: «Entre más cerca esté la cámara todo el video, mejor se ve en móvil».** *Realidad:* Abusar del primer plano desde el segundo 0 hasta el 60 ahoga la escena, impide ubicar dónde está la tele o quién entró por la puerta y gasta el impacto dramático antes del remate.
- **Mito: «Para hacer un plano general en vertical debo alejarme veinte metros».** *Realidad:* Un plano general televisivo de sala (`PG` cercano) solo necesita abarcar los cuerpos y los muebles clave usando profundidad vertical.
- **Mito: «Un plano detalle de un objeto es relleno innecesario».** *Realidad:* En edición con IA, los insertos de objetos (libreta, cuchara, perillas de la tele) son los mejores aliados para cubrir cortes, reforzar chistes visuales y ahorrar animaciones complejas de manos.
- **Mito: «Si las caras se ven parecidas en dos planos seguidos ya hay variedad».** *Realidad:* Si no varía claramente la escala o el ángulo (regla del 30 %), el espectador percibe un brinco visual incómodo.

#### 7. Resumen de ideas esenciales
- Alternar plano general cercano (ubicación), plano medio (diálogo) y primer plano (remate) da ritmo televisivo real sin exigir cámara frenética.
- El plano medio conduce entre la mitad y dos tercios de la micro-novela; el primer plano se guarda como arma de impacto para los giros y remates.
- Los planos detalle resuelven pistas en silencio y permiten transiciones limpias entre dos clips de actuación.
- Respetar las zonas seguras de `9:16` mantiene rostros y gestos libres de subtítulos y botones de plataforma.

---

### Lección 4.3: Diagnóstico y rescate de errores frecuentes en video IA (manos extrañas, objetos que desaparecen, física rota) sin quemar créditos

#### 1. Título
Diagnóstico técnico y rescate editorial de artefactos en video IA sin agotar créditos

#### 2. Objetivo
Identificar con precisión los defectos típicos del *Image-to-Video* —dedos deformes, objetos que desaparecen o mutan, física imposible y parpadeo facial— y aplicar una escalera de rescate de menor a mayor costo para salvar escenas útiles antes de volver a regenerar.

#### 3. Explicación conceptual completa
Incluso con *prompts* limpios y buenas fotografías base, la generación de video con inteligencia artificial conserva un margen inevitable de imperfección probabilística. Quien trabaja sin criterio suele responder de la única forma cara que conoce: ve un parpadeo raro en el segundo 4.2, borra el clip entero, pulsa *regenerar* seis veces con el mismo texto y se sorprende al descubrir que agotó los créditos de toda una semana en una sola toma de Don Chuy tomando café. Un productor disciplinado piensa distinto: **primero diagnostica dónde y por qué ocurrió el fallo, luego intenta rescatarlo en edición o con un recorte limpio, y solo regenera cuando el error destruye el centro narrativo**.

Los errores frecuentes en micro-novelas fotorrealistas se agrupan en cuatro familias reconocibles:
1. **Anatomía y manos extrañas:** Aparecen seis dedos al señalar la tele, una mano cambia de tamaño cuando se acerca al rostro o dos brazos se fusionan al sostener un plato. Ocurre casi siempre cuando las manos se cruzan frente a la cara, sostienen objetos pequeños muy detallados o salen de cuadro y vuelven a entrar rápido.
2. **Desaparición o mutación de objetos (*object drift*):** La taza de peltre que estaba en la mesa se desvanece en el segundo 3, los lentes de lectura de la Muerte despistada se convierten en bigote o una cuchara se vuelve tenedor al llegar a la boca. Suele nacer de tapar el objeto brevemente con el cuerpo o pedir demasiados elementos interactuando en el mismo cuadro.
3. **Física rota y gravedad falsa:** El agua se vierte hacia arriba, el humo del caldo cae como hielo, una silla se mueve como tela elástica o la puerta se abre hacia el marco sin respetar las bisagras. El modelo prioriza continuidad de textura antes que leyes mecánicas reales cuando se le piden interacciones de líquidos, telas complejas o bisagras rápidas.
4. **Identidad inestable y parpadeo (*morphing* / *flicker*):** Doña Martha cambia sutilmente de edad al girar demasiado la cabeza o el empapelado del fondo respira y ondula como si hubiera viento bajo el techo.

Antes de pagar otra generación, aplica la **escalera de rescate en cuatro peldaños**. Primero, **revisa la ventana temporal útil**: si un clip dura 5 segundos y la mano se deforma recién en el 3.7, quizá los primeros 3.5 segundos están perfectos y bastan para la réplica. Segundo, **cubre el tramo fallido con un inserto o contraplano** (un plano detalle de la tele vieja, de la libreta o la cara de escucha de Don Chuy) sin botar el audio ni la actuación facial buena. Tercero, **aplica un leve reencuadre o recorte digital (10 %–15 %)** que saque fuera de borde la mano problemática si no es esencial para la acción. Cuarto, y solo si ninguno de los tres pasos sirve, **regenera corrigiendo la causa raíz** (simplificando la acción, sacando las manos del cuadro o cambiando a una foto base más despejada).

#### 4. Desarrollo de los conceptos principales
- **Regla del 70 % útil en montaje:** Casi ningún clip de 5 segundos de IA tiene que ser impecable del fotograma 0 al 120. Si contiene entre 2.5 y 3.5 segundos limpios que encajan con la frase del guion, el clip ya cumplió su trabajo y está aprobado.
- **Táctica de cobertura (*L-cut / cutaway*):** Igual que los editores de televisión salvan una mala mirada del actor cortando 1.5 segundos a quien escucha o al objeto mencionado, tú puedes dejar correr la voz de Doña Martha sobre un plano detalle limpio de la tele vieja mientras evitas el segundo donde su mano falló.
- **Diagnóstico por causa raíz antes de regenerar:** Volver a pulsar *generar* con exactamente el mismo *prompt* que provocó seis dedos es apostar a la ruleta. Cambia al menos una variable física: quita el objeto pequeño, pide un plano medio donde las manos estén apoyadas sobre la mesa o describe un movimiento más lento y breve.
- **Prevención desde la fotografía base:** Un personaje con los dedos ya escondidos en el mandil, apoyados con naturalidad o fuera de plano en un primer plano cerrado jamás generará manos mutantes al hablar.
- **Cuidado con el *mirroring* descuidado:** Voltear horizontalmente un clip para salvar una mirada funciona a veces, pero solo si no existen letreros legibles, cuadros asimétricos ni objetos distintivos (como la tele vieja que siempre vive a la derecha de la sala).

| Artefacto frecuente | Causa habitual | Rescate económico sin regenerar | Ajuste si toca regenerar |
| :--- | :--- | :--- | :--- |
| **Manos o dedos extraños** | Cruzar dedos frente a la cara o señalar rápido | Recortar antes del segundo de fallo o encuadrar un 12 % más cerrado si la mano queda abajo | Pedir manos quietas apoyadas en el regazo/mesa o cambiar a primer plano de reacción |
| **Objeto desaparece / muta** | Quedó tapado por un brazo o había demasiados ítems | Cubrir ese 1.5 s con un inserto del objeto real (foto estática con *push-in* suave en edición) | Reducir a un solo objeto grande y bien separado del rostro en la foto base |
| **Física rota (agua, puertas, telas)** | Verter líquidos o abrir puertas rápido desde cámara lejana | Cortar la acción *in medias res* (antes de abrir y luego ya abierta) usando efecto sonoro real | Evitar simular la física entera; usar el sonido de puerta o agua fuera de cuadro |
| **Identidad / edad inestable** | Giro extremo de cabeza (>60°) o *prompt* recargado | Usar únicamente el tramo donde el rostro mira casi frontal | Limitar el giro a 15°–30°, reforzar suavemente la descripción de quietud y bajar dinamismo |
| **Parpadeo en fondo / tele** | Cámara en movimiento con líneas finas o texto en la pantalla | Estabilizar sutilmente en edición o superponer el cintillo fijo sobre la TV | Fijar cámara en tripié y generar la TV sin texto detallado |

#### 5. Ejemplo concreto
Caso práctico en la sala rústica: generaste un clip de **5.0 segundos** de Don Chuy diciendo *«Eso no es asunto mío, vieja... yo ni salí hoy»* con la mano derecha sosteniendo su taza de café. Revisas cuadro por cuadro:
- `0.0 – 3.1 s`: Rostro impecable, ceja levantada con ironía natural, camisa intacta y taza estable.
- `3.2 – 5.0 s`: Al bajar la mano hacia la mesa, el asa de la taza se separa y aparecen dos dedos extra pegados al plato.

**Decisión cara (mal hábito):** Borrar el clip y lanzar 4 regeneraciones nuevas intentando arreglar la bajada de la taza.
**Decisión profesional de rescate (0 créditos extra):**
1. Conservas `0.0 – 3.0 s` intactos (justo cuando dice *«Eso no es asunto mío, vieja...»*).
2. Mientras suena el resto de la frase en *off* (*«...yo ni salí hoy»*, `3.0 – 4.6 s`), colocas en la línea de tiempo un **inserto de 1.6 s** de la foto nítida de sus zapatos llenos de lodo junto a la puerta (con un micro *zoom in* del 4 % hecho en el editor, ¡incluso mejora el chiste porque lo desmiente visualmente!).
3. Ahorraste créditos, eliminaste el defecto al 100 % y **el montaje se volvió más gracioso que la idea original**.

#### Profundización aplicada: Salvamento de un piloto de 56 segundos en Oaxaca con presupuesto ajustado
Un docente y creador de Oaxaca realizó un proyecto piloto fotorrealista sobre un abuelo artesano que recibía la visita nocturna de un alebrije tamaño real que le pedía consejos de amor. Contaba con un límite mensual estricto de créditos de video y, al generar los 12 clips necesarios para su primer capítulo, cuatro salieron con defectos molestos: en uno el alebrije perdía un ala al moverse; en otro la taza de chocolate se derramaba de lado; y en dos el abuelo terminaba con la boca entreabierta de más durante el último segundo. En vez de entrar en pánico y pagar un paquete extra, revisó todos los clips en una hoja de control anotando **segundos limpios** por archivo.

Descartó solo un clip donde el defecto arrancaba en el segundo 0.4 y salvó los otros tres combinando tijera y narrativa: cortó las salidas de boca abierta medio segundo antes, resolvió la taza de chocolate usando el sonido real del vertido sobre un plano medio del alebrije escuchando muy serio, y disimuló el error del ala cambiando al plano de reacción del abuelo justo cuando iba a doblarse. Al final solo regeneró **un clip** (y con un *prompt* mucho más simple en plano cerrado), completando el episodio entero dentro del presupuesto original y con un ritmo más dinámico gracias a los cortes rápidos.

#### Matriz comparativa y criterios de decisión: ¿Recortar, cubrir, encuadrar o regenerar?

| Diagnóstico del defecto | ¿Afecta el corazón del chiste/diálogo? | Mejor decisión inmediata | Costo en créditos |
| :--- | :--- | :--- | :--- |
| **Fallo ocurre en los últimos 1–2 s** | No; la idea ya quedó clara antes | Cortar el final malo (*trim*) | **0 créditos** |
| **Fallo en la mano/objeto mientras sigue la voz** | Sí, distrae si se deja a la vista | Cubrir con inserto (foto con micro-movimiento) o contraplano de reacción | **0 créditos** |
| **Fallo pequeño pegado al borde del encuadre** | No si se retira del borde | Reencuadre digital moderado (máx. 10 %–15 % para no perder nitidez) | **0 créditos** |
| **Fallo arranca en el segundo 0.2 en rostro protagonista** | Sí; no hay tramo utilizable | Revisar foto base, simplificar *prompt* (menos movimiento) y regenerar | **1 generación nueva dirigida** |

#### Análisis paso a paso en la práctica: Protocolo de revisión antes de regenerar un clip
1. **Reproduce el clip en silencio y luego con audio a velocidad normal:** Muchas micro-imperfecciones en esquinas pasan invisibles para el espectador, pero un rostro deformado o una mano rara en el centro saltan al instante.
2. **Marca el rango limpio (`In` / `Out`) en segundos exactos:** Anota en el nombre del archivo o tu hoja de montaje, por ejemplo, `E01_C04_Chuy_OK_0a3.1s.mp4`. No juzgues el clip entero por un último segundo desastroso.
3. **Pregúntate si el *audio* necesita que se vea ese cuadro:** Casi siempre el diálogo puede continuar *en off* sobre un plano detalle del objeto, la TV vieja o la mirada de quien escucha.
4. **Si decides regenerar, escribe primero qué cambió:** Nunca repitas el mismo *prompt* a ciegas; reduce el ángulo de giro, esconde las manos, baja la complejidad del objeto o cambia a un plano más cercano y estable.
5. **Registra tus fallos recurrentes en una nota corta:** Si notas que tu modelo siempre rompe las manos al sostener cubiertos, ya sabes que en futuros capítulos conviene planear las escenas con platos ya servidos y reacciones faciales sin cubiertos cruzando la cara.

#### Reflexión guiada y autochequeo
Un alumno genera un clip de 5 segundos donde la Muerte despistada gira la cabeza para ver la puerta, y justo en el segundo 3.8 sus lentes de lectura desaparecen mágicamente. El alumno te pregunta si debería lanzar seis regeneraciones seguidas hasta que «la IA aprenda a no borrar los lentes». ¿Qué le aconsejarías paso a paso?

**Análisis guiado:** Le recomendaría no gastar seis regeneraciones idénticas. Primero debe revisar si los primeros **3.5 segundos** alcanzan para cubrir la pausa o réplica —si es así, corta en 3.5 s y pasa a la puerta abriéndose (0 créditos). Si el clip requiere durar 5 segundos, puede cubrir del 3.5 al 5.0 con un plano detalle de la perilla o la reacción de Doña Martha. Solo si el momento es irreemplazable y necesita los 5 segundos completos con la Muerte en cuadro, le conviene regenerar **una sola vez** simplificando el giro (máximo 15°–20°) y dejando los lentes quietos sobre la clavícula o ya puestos desde el fotograma inicial.

#### 6. Errores frecuentes o confusiones
- **Mito: «Un clip de IA con 1 segundo feo al final es basura total».** *Realidad:* En edición profesional los clips se recortan; aprovechar 2.5 a 3.5 segundos limpios de una generación de 5 segundos es completamente normal y muy rentable.
- **Mito: «Si regenero el mismo texto tres veces seguro sale perfecto».** *Realidad:* Cuando un *prompt* induce una física imposible o cruces de manos difíciles, repetirlo sin simplificar solo quema créditos repitiendo el mismo defecto.
- **Mito: «Para que se note el realismo debo animar acciones como servir café caliente en primer plano».** *Realidad:* Los líquidos vertidos y objetos pequeños cruzándose son la principal fuente de física rota; muestra la taza lista o apoya la acción fuera de cuadro con sonido real.
- **Mito: «Hacer zoom del 50 % en edición arregla cualquier error lateral».** *Realidad:* Un recorte agresivo pixeliza el clip y delata baja resolución; limita el reencuadre digital a un máximo cómodo de 10 % a 15 % y prefiere cubrir con un plano detalle limpio.

#### 7. Resumen de ideas esenciales
- Diagnosticar primero la familia del error (anatomía, mutación de objetos, física rota o parpadeo facial) evita regeneraciones impulsivas.
- La escalera de rescate económica prioriza: (1) recortar tramo útil, (2) cubrir con inserto o contraplano, (3) leve reencuadre y (4) regenerar **solo** tras corregir la causa raíz.
- Apoyarse en sonido fuera de cuadro (*J-cuts / L-cuts*) y en fotos fijas con micro-movimiento salva escenas complejas y muchas veces mejora el ritmo cómico.
- Mantener la acción contenida y la foto base impecable previene la mayoría de artefactos antes de pulsar *generar*.

---

### Lección 4.4: Flujo de continuidad entre clips consecutivos (raccord de dirección, luz, ritmo y corte desde el mejor fotograma)

#### 1. Título
Continuidad cinematográfica (*raccord*) entre clips consecutivos y encadenamiento por mejor fotograma

#### 2. Objetivo
Construir un flujo confiable para unir clips independientes de *Image-to-Video* asegurando continuidad de mirada y eje de cámara, coherencia de luz y color, ritmo de montaje ágil y encadenamiento limpio mediante la extracción del mejor fotograma (*last-frame chaining*).

#### 3. Explicación conceptual completa
Incluso cuando cada clip de 4 segundos luce fotorrealista por separado, una micro-novela fracasa si al unirlos parece una colcha de retazos: en un plano Doña Martha mira hacia la derecha y en el siguiente parece estar dándole la espalda al televisor; una toma tiene sol naranja de las cinco de la tarde y dos segundos después la sala parece iluminada por lámpara fría de hospital; o el brazo izquierdo de la Muerte brinca mágicamente de arriba abajo en cada corte. La disciplina que evita esa sensación de desorden se llama **continuidad cinematográfica o *raccord***.

En el flujo *Image-to-Video* existen tres pilares de *raccord* esenciales. El primero es el **eje de acción y dirección de mirada** (la conocida regla de los 180°). Imagina una línea invisible trazada entre Doña Martha y Don Chuy —o entre Don Chuy y la tele vieja—. Si te mantienes siempre de ese mismo lado de la línea, Doña Martha (sentada a la izquierda) mirará hacia la **derecha** para hablarle a Don Chuy o a la tele, y en el contraplano Don Chuy o la Muerte (en el lado derecho) mirarán hacia la **izquierda**. Cuando respetas esa dirección cruzada, el cerebro del espectador siente que ambos están realmente sentados en la misma habitación; cuando la rompes, ambos parecen mirar hacia el mismo vacío y la conversación pierde sentido espacial.

El segundo pilar es la **continuidad de luz, color y vestuario**. Si el clip A muestra la luz cálida de una lámpara lateral entrando por la izquierda y un ligero tinte azul proveniente de la TV vieja a la derecha, el clip B del contraplano debe respetar la dirección coherente de esas sombras (un lado cálido, el lado que mira al televisor más frío). Por eso conviene no generar cada escena como isla, sino apoyar las tomas siguientes sobre fotogramas hermanos de la misma sesión de imagen o igualar ligeramente temperatura y contraste en edición para que toda la sala respire bajo el mismo foco.

El tercer pilar técnico propio de la IA es el **encadenamiento desde el mejor fotograma** (una variante controlada de *last-frame chaining*). Muchas herramientas permiten extraer el fotograma final de un clip aprobado para usarlo como punto de partida del clip siguiente y extender la toma. Sin embargo, el último fotograma exacto no siempre es el mejor: a veces justo en el último medio segundo la imagen acumula leve desenfoque de movimiento, parpadeo cerrado o micro-deformación. En vez de arrastrar ese defecto como bola de nieve hacia el siguiente clip, **inspecciona los últimos 15 fotogramas, exporta manualmente el más nítido y fiel a la identidad (con ojos abiertos y pose relajada)** y úsalo como nueva imagen inicial. Ese simple cuidado preserva nitidez, rostro y luz a lo largo de toda la secuencia.

Finalmente, todo este trabajo cobra vida mediante el **ritmo de corte**. En comedia costumbrista vertical, cortar justo *sobre* la intención —o un par de fotogramas antes de que termine el aire muerto al final de un clip— acelera el pulso del episodio. Además, los **cortes con audio adelantado o prolongado** (*J-cuts*, donde escuchas el timbre o la voz de la Muerte medio segundo antes de verla, y *L-cuts*, donde la reacción seria de Doña Martha sigue en pantalla mientras Don Chuy ya empezó su excusa) cosen los clips independientes con suavidad profesional, disimulando cualquier pequeña diferencia visual entre generaciones.

#### 4. Desarrollo de los conceptos principales
- **Regla de las miradas cruzadas (eje de 180°):** Dibuja un croquis de arriba con una cruz por cada personaje y un rectángulo para la tele vieja antes de generar tomas. Anota la dirección de mirada de cada clip (`mira derecha`, `mira izquierda`, `mira abajo-derecha`) y respétala en toda la escena salvo que exista un plano neutro frontal o un plano general que reubique el eje.
- **Extensión por *mejor fotograma*, no por último fotograma ciego:** Al extender una toma larga (por ejemplo, 5 s + 4 s), elige el fotograma más nítido, sin movimiento borroso y con postura neutra dentro de los últimos instantes. Eso evita que la degradación visual se acumule (*generation drift*).
- **Control de degradación tras 2 o 3 encadenamientos:** Si encadenas diez clips seguidos partiendo siempre del cuadro generado anterior, los poros de la piel, la luz y los colores suelen degradarse y perder fidelidad respecto a la biblia original. Cada dos o tres clips vuelve a una **imagen maestra de referencia** o a un contraplano fresco generado desde tu hoja de personaje.
- **Coherencia lumínica mínima en edición:** Antes de exportar el episodio, alinea el balance de blanco y la exposición entre clips consecutivos (por ejemplo, enfriando un punto un clip que salió demasiado amarillo) para que parezcan grabados con la misma cámara en la misma tarde.
- **Cortes *J-cut* y *L-cut* para coser ritmo:** Evita los cortes «cuadrados» donde terminan al mismo tiempo imagen y voz con medio segundo de silencio accidental en cada unión. Adelanta 0.2 a 0.5 segundos el sonido del siguiente plano o sostén la cara de reacción mientras entra la próxima frase.

| Aspecto de continuidad | Fallo típico entre clips de IA | Práctica de *raccord* recomendada | Beneficio visible en el episodio |
| :--- | :--- | :--- | :--- |
| **Dirección de mirada** | Ambos personajes miran hacia la derecha en plano-contraplano | Miradas opuestas respetando el eje de 180° (izq.→der. / der.→izq.) | Sensación auténtica de que ocupan la misma sala |
| **Extracción de fotograma** | Usar el último cuadro borroso o con ojos a medio cerrar | Seleccionar el fotograma más nítido y fiel del último tramo | Rostros y texturas limpias al encadenar clips |
| **Cadena larga de video** | Encadenar 8 clips seguidos degradando piel y paredes | Máximo 2–3 saltos consecutivos; luego cortar a contraplano o imagen maestra | Consistencia idéntica del inicio al segundo 60 |
| **Luz y temperatura** | Clip A cálido de atardecer, Clip B gris y frío sin motivo | Igualar temperatura/exposición básica en edición + respetar lado de la TV | Atmósfera unificada de producción profesional |
| **Ritmo en las uniones** | Pausa muerta de 0.8 s al principio y final de cada clip | Recortar tiempos muertos + usar *J-cuts / L-cuts* breves | Fluidez cómica y mayor retención vertical |

#### 5. Ejemplo concreto
Flujo completo de **encadenamiento y corte** para tres clips consecutivos (11.5 segundos en total) dentro de la sala rústica:

1. **Clip 1 (`0.0 – 4.0 s`, Plano medio — Doña Martha a la izquierda):** Mira hacia la **derecha** (donde está la tele vieja y la puerta) y dice: *«Oye, Chuy... ¿esa no es la del recibo?»*. Termina en el segundo `3.8` sosteniendo una pose firme mirando a la derecha.
   - *Acción de continuidad:* No usas el cuadro `4.0` porque parpadeó; exportas el cuadro `3.6` (ojos abiertos, expresión serena) solo si planeas extenderla más adelante. En cambio, para el contraplano cortas directo al Clip 2.
2. **Clip 2 (`4.0 – 7.5 s`, Plano medio — La Muerte a la derecha):** Mira hacia la **izquierda** (encontrando la mirada de Martha). Usas un *J-cut* de `0.3 s` donde se escucha el crujido de su libreta vieja *antes* del corte visual. Dice: *«No señora, vengo por otro asunto...»* con iluminación cálida tocando su lado izquierdo y el ligero resplandor de la TV en el derecho.
3. **Clip 3 (`7.5 – 11.5 s`, Primer plano — Don Chuy extendido):** Queremos que primero escuche pasmado (`7.5 – 9.0 s`) y luego se encoja nervioso (`9.0 – 11.5 s`). Extraes el **mejor fotograma** nítido cerca del `2.8 s` de una toma limpia de reacción previa (con la mano aún sin tocar la taza) y generas el nuevo micro-clip *«encoge despacio los hombros mirando hacia la izquierda»*. En edición cierras el corte sobre la mirada en silencio justo antes de entrar al remate.

#### Profundización aplicada: Consistencia de eje y luz en un micro-serial de cafetería en Medellín
Un realizador de Medellín que producía episodios verticales ambientados en una cafetería de barrio donde un gato negro se comportaba como gerente estricto descubrió un defecto silencioso al mostrar su cuarto episodio a un grupo de amigos: todos entendían los chistes, pero varios dijeron que *«sentían algo raro, como si la mesa se moviera de lugar en cada frase»*. Al auditar los clips, el editor detectó dos errores de continuidad: primero, en tres clips consecutivos tanto el mesero como el cliente miraban hacia la izquierda de la pantalla (violación del eje de 180°); segundo, habían encadenado cinco extensiones seguidas tomando siempre el último fotograma automático, lo cual provocó que en el segundo 40 la taza de tinto cambiara de cerámica blanca a vidrio verdoso y el rostro del mesero luciera borroso.

Para el episodio cinco aplicaron una **plantilla de mapa de mesa** dibujada a mano en una tarjeta antes de generar: el mesero siempre a la izquierda mirando a la derecha, el cliente y el gato gerente a la derecha mirando a la izquierda. Limitaron las extensiones por fotograma a **máximo dos eslabones** antes de cortar al plano detalle de la registradora o a una imagen maestra limpia, y emparejaron en edición el tono cálido de la luz de ventana en todos los clips. Al revisar el montaje final con *L-cuts* sutiles en el tintineo de las tazas, el salto visual desapareció por completo y los mismos amigos comentaron que el capítulo *«por fin parecía grabado en un solo día de rodaje»*.

#### Matriz comparativa y criterios de decisión: Extender desde mejor fotograma vs. cortar a plano nuevo

| Situación en tu montaje | ¿Extender desde el mejor fotograma? | ¿Generar contraplano / inserto nuevo? | Por qué |
| :--- | :--- | :--- | :--- |
| **El mismo personaje sigue una acción simple (+2–4 s)** | **Sí** (eligiendo un cuadro nítido sin desenfoque) | No necesario | Mantiene pose, fondo y luz exactos sin salto |
| **Ya llevas 2–3 clips encadenados de la misma toma** | No; empieza degradación visual (*drift*) | **Sí** (regresar a imagen maestra o inserto) | Restablece nitidez de rostro y textura de vestuario |
| **Ahora responde otro personaje distinto** | No aplica | **Sí**, respetando eje opuesto y luz coherente | Construye ritmo televisivo de plano-contraplano |
| **El último segundo del clip salió con artefacto** | **No**; nunca heredes un fallo | Retrocede al último cuadro sano o corta a inserto | Evita multiplicar manos o rostros deformes |

#### Análisis paso a paso en la práctica: Flujo completo de continuidad antes de exportar
1. **Dibuja el croquis de eje (1 minuto):** Marca con flechas quién está a la izquierda, quién a la derecha y dónde vive la tele vieja o la puerta. Mantén esa geografía durante toda la escena.
2. **Nombra y clasifica cada clip por eje y escala:** Por ejemplo: `E02_C03_PM_Martha_MiraDer_OK.mp4`. Ese hábito evita confundir tomas espejo al montar con prisa.
3. **Al necesitar extender, revisa cuadro por cuadro:** Nunca uses a ciegas el último fotograma del archivo; escoge el cuadro más nítido con ojos abiertos, mano estable y luz fiel.
4. **Corta los tiempos muertos y aplica *J/L-cuts*:** Elimina las pausas vacías de inicio/fin en la línea de tiempo (salvo las pausas cómicas intencionales) y solapa el sonido de reacciones o efectos entre `0.2` y `0.5` segundos.
5. **Haz una pasada final de color y luz en silencio:** Mira todo el episodio sin audio una vez. Si un clip salta por parecer mucho más frío, brillante o desordenado que su vecino, ajústalo levemente en temperatura y exposición antes de pasar al módulo de diseño sonoro.

#### Reflexión guiada y autochequeo
Un creador extiende el plano medio de Doña Martha cuatro veces consecutivas tomando siempre el *último fotograma exacto* de cada clip generado, sin regresar nunca a la foto maestra ni intercalar planos de reacción. Para el segundo 18, la piel se ve plástica, las flores del sofá cambiaron de color y hay un ligero parpadeo en su suéter. ¿Qué dos fallos de continuidad cometió y cuál es el remedio correcto?

**Análisis guiado:** Cometió dos fallos típicos: (1) arrastró encadenamientos excesivos sin intercalar cortes o regresar a la imagen maestra original, provocando degradación acumulativa (*drift*); y (2) tomó el último fotograma exacto a ciegas en vez de seleccionar el cuadro más nítido y estable de cada tramo. El remedio correcto es cortar la secuencia después de un máximo de dos extensiones, intercalar un plano detalle (la tele o la mesa) o un contraplano de otro personaje, y cuando sea necesario extender, elegir manualmente un fotograma con foco limpio y rasgos intactos.

#### 6. Errores frecuentes o confusiones
- **Mito: «Como los clips son de IA, la gente no nota si las miradas van al revés».** *Realidad:* El espectador quizá no conozca el término *eje de 180°*, pero sí siente incomodidad instantánea cuando dos personajes hablan sin parecer verse frente a frente.
- **Mito: «El mejor fotograma para extender siempre es literalmente el último del video».** *Realidad:* El último cuadro suele coincidir con final de respiración, parpadeo o leve desenfoque; retroceder unos fotogramas para exportar uno nítido mejora drásticamente el siguiente clip.
- **Mito: «Encadenar un clip entero de 60 segundos con *extend* se ve más profesional que hacer cortes».** *Realidad:* En comedia episódica, los cortes limpios de 2 a 5 segundos entre escalas y contraplanos mantienen la energía alta, disimulan errores y evitan la degradación de textura.
- **Mito: «El audio se pega después en bloque y no influye en el corte visual».** *Realidad:* Los *J-cuts* y *L-cuts* de apenas medio segundo son uno de los secretos más eficaces para lograr transiciones invisibles entre clips independientes.

#### 7. Resumen de ideas esenciales
- Respetar el eje de 180° (miradas cruzadas), la luz coherente y el vestuario constante hace que clips generados por separado parezcan rodados en la misma tarde.
- La extensión por *mejor fotograma* —nítido, estable y limitado a 2–3 eslabones antes de regresar a referencia o contraplano— frena la degradación visual.
- Un breve ajuste de temperatura y exposición al final unifica el acabado cinematográfico de la sala rústica.
- Cortar los tiempos muertos y usar *J-cuts / L-cuts* da fluidez televisiva profesional al montaje vertical.

---

### Cuadro comparativo de referencia

| Etapa del flujo *Image-to-Video* | Práctica costosa o deficiente | Estándar profesional de `AU-NV-101` | Efecto directo en tu serie |
| :--- | :--- | :--- | :--- |
| **Redacción del *prompt* de movimiento** | Repetir toda la foto + adjetivos vagos + varias acciones | Solo delta de cambio, separando `Sujeto` (1 acción + actitud) de `Cámara` | Mayor obediencia del modelo y caras fieles |
| **Diseño de cámara** | Giros orbitales, sacudidas y movimientos fuertes continuos | Base estática en tripié (65 %–75 %) + *push-in* sutil solo para énfasis | Realismo doméstico y menor deformación de fondos |
| **Escalas televisivas (`9:16`)** | Todos los clips en plano medio idéntico | Alternar `PG` cercano (ubicación), `PM` (diálogo), `PD` (pista) y `PP` (remate) | Ritmo cómico vivo y respeto de zonas seguras |
| **Manejo de errores IA** | Borrar y regenerar a ciegas 5 veces con el mismo texto | Escalera: recortar tramo útil → cubrir con inserto → reencuadre ≤15 % → regenerar cambiando causa | Ahorro drástico de créditos mensuales |
| **Encadenamiento y *raccord*** | Miradas sin eje + último cuadro borroso + 8 extensiones | Eje de 180°, mejor fotograma nítido, máx. 2–3 extensiones, *J/L-cuts* y ajuste de luz | Continuidad cinematográfica entre clips |

---

## E. Evaluación del módulo

Responde las siguientes 5 preguntas seleccionando una sola opción (A, B, C o D).

### Pregunta 1

Tienes aprobada la fotografía de Doña Martha sentada en el sofá floral y necesitas un clip de 5 segundos donde escuche una noticia absurda en la televisión fuera de cuadro. ¿Qué *prompt* de movimiento presenta el mejor control técnico en *Image-to-Video*?
- A) *«Mujer mayor mexicana con suéter vino y mandil de cuadros en sala rústica 8k hiperrealista, se asusta muchísimo, se levanta, camina a la tele y la apaga mientras la cámara da una vuelta completa muy dinámica.»*
- B) *«Sujeto: La mujer mayor gira despacio la cabeza hacia la derecha fuera de cuadro, frunce ligeramente el ceño y mantiene la mirada fija en silencio; parpadeo natural. Cámara: Fija en tripié con un acercamiento muy lento y sutil hacia su rostro. Ambiente: Muebles y luz cálida estables.»*
- C) *«Video súper épico cinemático viral de telenovela con muchas emociones intensas y efecto espectacular.»*
- D) *«No pongas ninguna indicación de cámara ni de acción para que el modelo improvise toda la escena desde cero.»*
**Respuesta correcta:** B
**Retroalimentación:** La opción B describe únicamente el delta de cambio, separa explícitamente acción física simple del sujeto y movimiento contenido de cámara, e incluye un ancla de estabilidad del ambiente. A repite la foto y acumula demasiadas acciones con un giro extremo; C usa adjetivos vacíos y D cede el control al azar.

### Pregunta 2

Generaste un clip de 5.0 segundos en el que Don Chuy dice su réplica de forma impecable entre los segundos `0.0` y `3.2`, pero entre `3.3` y `5.0` la cuchara que sostenía se deforma y desaparece en el plato. No quieres gastar créditos extra si es evitable. ¿Cuál es la mejor solución técnica de rescate?
- A) Borrar el archivo de inmediato y lanzar cinco regeneraciones consecutivas con exactamente el mismo *prompt*.
- B) Dejar el clip entero porque al espectador le gusta reírse de los fallos de IA en una serie seria de costumbrismo.
- C) Aplicar un recorte digital del 60 % solo a la nariz de Don Chuy durante todo el video.
- D) Conservar intactos los segundos `0.0 – 3.1`, dejar continuar la voz restante *en off* y cubrir `3.1 – 5.0` con un plano detalle limpio (foto fija del objeto o reacción silenciosa de Doña Martha con sutil *zoom in* en edición).
**Respuesta correcta:** D
**Retroalimentación:** La escalera de rescate económica prioriza aprovechar el tramo útil y cubrir el segmento fallido mediante *cutaway* o plano detalle sin perder audio ni actuación, gastando 0 créditos adicionales. A quema presupuesto sin corregir causa raíz, B arruina la inmersión fotorrealista y C destruye la nitidez y el encuadre.

### Pregunta 3

Al unir dos clips consecutivos en la sala rústica, notas que en el Clip A Doña Martha (ubicada a la izquierda) habla mirando hacia la derecha, y en el Clip B la Muerte despistada (supuestamente sentada frente a ella) *también* mira hacia la derecha de la pantalla. Además, el Clip B salió notablemente más azulado y frío que el A. ¿Qué dos fallos técnicos ocurrieron?
- A) Ruptura del eje de 180° (dirección de mirada incoherente) e inconsistencia de temperatura/luz entre planos.
- B) Falta de filtros de cámara lenta y ausencia de subtítulos en color amarillo.
- C) Exceso de resolución en el televisor viejo y música incidental demasiado corta.
- D) Uso correcto del plano-contraplano y falta de un giro orbital de 360 grados.
**Respuesta correcta:** A
**Retroalimentación:** Para que dos personajes parezcan conversar frente a frente, sus miradas deben cruzarse respetando el eje de 180° (izq.→der. y der.→izq.); al mismo tiempo, ambos planos deben compartir una lógica lumínica y de balance de color consistente. B, C y D confunden conceptos básicos de continuidad cinematográfica.

### Pregunta 4

Necesitas extender un plano medio de la Muerte despistada para que dure 8 segundos en total (4 s + 4 s). El primer clip quedó muy bien en general, pero en los últimos cuatro fotogramas exactos la Muerte tiene los ojos medio cerrados y hay leve desenfoque por movimiento de cabeza. ¿Cuál es el procedimiento correcto para generar la segunda mitad?
- A) Exportar forzosamente el último fotograma exacto aunque esté borroso porque la herramienta lo exige siempre.
- B) Encadenar diez extensiones seguidas desde ese cuadro para ver si se aclara en el segundo 35.
- C) Retroceder unos fotogramas dentro del tramo final, exportar manualmente el cuadro más nítido y fiel (ojos abiertos y postura estable) y usarlo como imagen inicial del siguiente clip, limitando la cadena a 2 o 3 saltos antes de cortar a otro ángulo.
- D) Cambiar el vestuario y la edad del personaje en la segunda mitad sin avisar.
**Respuesta correcta:** C
**Retroalimentación:** Usar el *mejor fotograma* nítido y sin desenfoque evita arrastrar artefactos y protege la identidad del personaje al extender un clip; además, alternar con contraplanos o imágenes maestras tras 2–3 eslabones frena la degradación visual (*drift*). A y B amplifican el defecto y D rompe la continuidad.

### Pregunta 5

En tu montaje vertical `9:16`, acabas de grabar y animar 12 tomas de diálogo, todas en **exactamente la misma distancia de plano medio**, y sientes que el remate cómico final no golpea con fuerza y el capítulo se ve monótono. ¿Qué ajuste de escalas y montaje solucionaría el problema con mayor eficacia?
- A) Aplicar el mismo zoom constante de ida y vuelta en las doce tomas sin cambiar de encuadre.
- B) Establecer el espacio con un plano general cercano al inicio, sostener el diálogo ágil en plano medio y reservar un primer plano cerrado (junto con un breve plano detalle del disparador si aporta claridad) para el giro y el remate final, sumando cortes *J/L-cut* breves.
- C) Alejar todas las tomas veinte metros para que los tres personajes midan una décima parte de la pantalla.
- D) Eliminar toda la mitad central del episodio y dejar únicamente un solo plano congelado durante 50 segundos.
**Respuesta correcta:** B
**Retroalimentación:** La variación televisiva clásica (general cercano → medio → detalle/primer plano) aporta profundidad dramática, destaca la emoción del remate en pantalla móvil y mejora la fluidez cuando se apoya en cortes de audio solapados (*J/L-cuts*). A marea sin criterio, C empequeñece expresiones y D elimina la narrativa visual.

---

## F. Cierre

- **Síntesis del módulo:** En este módulo aprendiste a convertir tus fotogramas aprobados en secuencias animadas profesionales mediante flujos *Image-to-Video*. Dominaste la separación entre acción física del sujeto y movimiento contenido de cámara —dirigiendo con precisión tanto el **Registro A (humor seco contenido)** como el **Registro B (expresiones faciales intensas y comedia física con peso corporal acorde a la complexión)** partiendo de *keyframes* expresivos—, organizaste las escenas con la gramática televisiva de escalas (general cercano, medio, detalle y primer plano) adaptada a `9:16`, incorporaste una escalera práctica para rescatar errores sin quemar créditos y consolidaste la continuidad cinematográfica (*raccord* de eje de 180°, coherencia lumínica, mejor fotograma y cortes *J/L-cut*).
- **Conceptos clave:** Delta de movimiento en *Image-to-Video*, separación sujeto/cámara, Registro A (contención) vs. Registro B (expresión intensa fotorrealista), anclaje muscular y peso corporal real, cámara fija en tripié, *push-in* sutil, plano general cercano, plano medio, primer plano, plano detalle (*inserto*), zonas seguras `9:16`, regla del 30 %, *object drift*, escalera de rescate editorial, *raccord* de mirada (eje de 180°), mejor fotograma, *generation drift*, *J-cut* y *L-cut*.
- **Qué debes dominar antes de avanzar:**
  - Escribir *prompts* de 35 a 75 palabras que separen acción física concreta (contenida o expresiva con peso real), actitud, cámara sobria y estabilidad del fondo.
  - Etiquetar cada toma de tu guion con su escala correcta respetando espacio para subtítulos en pantalla vertical.
  - Recortar tramos limpios y cubrir defectos puntuales con insertos o contraplanos antes de gastar créditos regenerando.
  - Verificar miradas cruzadas, complexión, balance de luz y nitidez del fotograma elegido antes de unir tus clips en el editor.
- **Referencias bibliográficas y recursos verificados (vigentes 2025–2026):**
  - Runway Academy. *Gen-4, Act-Two & Controlled Video Generation Guides*. https://academy.runwayml.com/
  - Google DeepMind. *Veo — Generative Video Capabilities and Motion Control*. https://deepmind.google/technologies/veo/
  - Thomas, F., & Johnston, O. *The Illusion of Life: Disney Animation* (principios de anticipación, peso físico y lenguaje corporal). https://www.frankanollie.com/
  - Paul Ekman Group. *Facial Action Coding System (FACS)* (referencia anatómica de micro-expresiones y expresiones intensas verosímiles). https://www.paulekman.com/facial-action-coding-system/
  - Adobe Learn. *Video Framing, Editing Continuity & Creative Cloud Tutorials*. https://helpx.adobe.com/creative-cloud/tutorials-explore.html
  - Pixar in a Box / Khan Academy. *The Art of Storytelling* (lenguaje de cámara y composición narrativa). https://www.khanacademy.org/computing/pixar/storytelling
  - OpenAI Help Center. *Structured Prompting & Iterative Workflow Guidance*. https://help.openai.com/
