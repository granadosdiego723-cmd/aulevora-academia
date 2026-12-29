> **Aviso institucional:** Este módulo forma parte de la propuesta académica interna de **AULEVORA — Academia Digital** para el curso `AU-SA-101`. No cuenta con Registro de Validez Oficial de Estudios (RVOE).

# MÓDULO 4: Hojas de Personaje, Expresiones y Continuidad Entre Capítulos

## A. Ficha del módulo

- **Programa:** AU-SA-101 — Creación de Series Animadas con IA para Redes Sociales
- **Módulo:** Módulo 4 de 6
- **Duración estimada:** 2 horas (120 minutos)
- **Objetivo particular:** Diseñar hojas de personaje consistentes (frente, perfil y expresiones dramáticas) y aplicar técnicas de prompts modulares para evitar que el elenco se deforme entre capítulos.

## B. Introducción y propósito

El mayor problema técnico de las series animadas con IA es la pérdida de consistencia: la fresa tiene ojos grandes en la escena uno y rasgos realistas distintos en la escena tres. Eso rompe de inmediato el efecto de serie profesional.

En este módulo aprenderás a crear hojas de referencia reutilizables, paletas bloqueadas y un kit mínimo de expresiones (sorpresa, enojo, risa, sospecha) para que tus personajes se mantengan fieles de principio a fin.

### Resultados de aprendizaje

1. Redactar un prompt maestro modular con estilo, personaje fijo, paleta e iluminación separados por bloques.
2. Crear una hoja de expresiones básicas reutilizables para escenas de reacción tipo telenovela.
3. Auditar imágenes generadas para detectar deformaciones y errores de continuidad antes de animarlas.

## C. Desarrollo temático

### Lección 4.1: Prompt maestro modular para mantener el mismo estilo visual

**Objetivo de la lección:** Separar lo que nunca cambia de lo que cambia en cada plano.

Organiza tus prompts en dos zonas: BLOQUE FIJO (estilo de animación 3D/2D estilizado, textura, iluminación, rasgos y color del personaje) y BLOQUE VARIABLE (acción, emoción, plano y ángulo de cámara).

Nunca reescribas el bloque fijo desde cero en cada escena: copiarlo exactamente reduce drásticamente las variaciones aleatorias.

#### Conceptos clave

- **Bloque fijo de identidad:** Descripción literal invariable del personaje, su accesorio y el estilo de render.
- **Bloque variable de plano:** Únicamente la acción, la emoción y el encuadre que cambian en esa toma específica.

#### Ejemplos ilustrativos

- FIJO: «Animación 3D estilizada tipo caricatura cinematográfica, fresa roja brillante con moño blanco y ojos grandes expresivos...» | VARIABLE: «primer plano, cejas fruncidas, mirando hacia la izquierda».

#### Aplicaciones en situaciones reales

- Guardar el bloque fijo de cada personaje en un documento de notas listo para reutilizar en todos los episodios.

#### Errores frecuentes y criterio recomendado

- **Error frecuente:** Usar sinónimos creativos para describir al protagonista en cada plano mejora el resultado. **Criterio recomendado:** Los sinónimos suelen activar estilos o proporciones distintas en el generador.

#### Ideas esenciales para recordar

- Separa siempre bloque fijo (identidad) y bloque variable (acción).
- Repite exactamente los mismos términos de estilo y color.

### Lección 4.2: Hojas de personaje y kit de 5 expresiones dramáticas

**Objetivo de la lección:** Cubrir la mayoría de las escenas episódicas con un conjunto controlado de gestos.

Las frutinovelas viven de las caras de impacto. Generar de antemano cinco expresiones clave (neutra, sorprendida, enojada, sospechando y dramática/llorosa) te da material de reacción confiable para muchos capítulos.

#### Conceptos clave

- **Hoja de referencia (Turnaround):** Vista frontal, tres cuartos y lateral del mismo personaje sobre fondo liso.
- **Kit de reacciones:** Banco de expresiones fuertes listas para recortar o animar en momentos clave.

#### Ejemplos ilustrativos

- Un primer plano de «sospecha» con ojos entrecerrados que puedes reutilizar en tres capítulos distintos.

#### Aplicaciones en situaciones reales

- Asegurarte de que el formato de tus referencias respete la orientación vertical 9:16 antes de pasar a video.

#### Errores frecuentes y criterio recomendado

- **Error frecuente:** Intentar generar una expresión diferente con prompts totalmente nuevos cada vez. **Criterio recomendado:** Partir siempre de la imagen de referencia base mantiene el parecido facial y corporal.

#### Ideas esenciales para recordar

- Prepara un kit de 5 expresiones fuertes por protagonista.
- Usa la imagen base como referencia visual en herramientas que lo permitan.

### Lección 4.3: Control de continuidad: eje de mirada, accesorios y deformaciones

**Objetivo de la lección:** Detectar fallos visuales antes de gastar tiempo en animación.

Si el personaje A habla mirando a la derecha y el personaje B responde también mirando a la derecha, parece que ambos ignoran al otro. Respetar la dirección de mirada (eje de diálogo) hace que parezca una conversación real.

Revisa siempre ojos, manos/brazos, accesorios y fondo antes de animar cualquier fotograma.

#### Conceptos clave

- **Dirección de mirada:** Si A mira hacia la derecha en su plano, B debe mirar hacia la izquierda en el contraplano.
- **Filtro previo de calidad:** Descartar o regenerar imágenes con accesorios duplicados o extremidades deformadas antes de animar.

#### Ejemplos ilustrativos

- Detectar que el moño blanco de la protagonista desapareció en el plano 4 y regenerarlo antes de crear el video.

#### Aplicaciones en situaciones reales

- Revisar la galería completa del capítulo en fila para comprobar colores, tamaño de ojos y orientación de mirada.

#### Errores frecuentes y criterio recomendado

- **Error frecuente:** Los errores de la imagen fija se arreglan solos al animarla. **Criterio recomendado:** La animación suele exagerar las deformaciones existentes en el fotograma inicial.

#### Ideas esenciales para recordar

- Cuida que las miradas se crucen en plano y contraplano.
- Corrige fallos en imagen fija antes de pasar a animación.

### Cuadro comparativo de referencia

| Bloque del prompt | Contenido | ¿Se modifica entre planos? |
| --- | --- | --- |
| Estilo global | Estética 3D/2D, texturas, lentes e iluminación | No (fijo toda la temporada) |
| Identidad del personaje | Especie/objeto, color, proporciones y accesorio | No (fijo toda la temporada) |
| Acción y emoción | Gesto facial, postura y dirección de mirada | Sí (cambia por escena) |
| Encuadre vertical | Plano medio, primer plano dramático, ángulo | Sí (cambia por escena) |

## E. Evaluación del módulo

Responde las siguientes 10 preguntas de opción múltiple (4 opciones, 1 respuesta correcta):

### Pregunta 1

¿Qué ventaja ofrece dividir el prompt en Bloque Fijo y Bloque Variable?
- A) Permite cambiar el diseño del personaje en cada plano.
- B) Estabiliza la identidad y el estilo mientras solo varían acción, emoción y encuadre.
- C) Elimina la necesidad de revisar las imágenes.
- D) Convierte video horizontal en audio.
**Respuesta correcta:** B
**Retroalimentación:** Mantener fijo el núcleo descriptivo reduce la variación aleatoria.

### Pregunta 2

¿Qué incluye una hoja de referencia (turnaround) básica?
- A) Solo un párrafo sin imagen.
- B) Vistas frontal, tres cuartos y lateral del mismo personaje sobre fondo limpio.
- C) El archivo final de música.
- D) Una tabla de costos mensuales.
**Respuesta correcta:** B
**Retroalimentación:** Sirve como guía visual coherente para futuras escenas.

### Pregunta 3

¿Por qué conviene crear un kit de 5 expresiones dramáticas?
- A) Cubre rápidamente las reacciones clave típicas de comedia y melodrama corto.
- B) Para evitar escribir guiones.
- C) Porque las plataformas exigen 5 caras por segundo.
- D) Para ocultar la iluminación.
**Respuesta correcta:** A
**Retroalimentación:** Acelera la producción manteniendo gestos consistentes.

### Pregunta 4

Si en un diálogo el personaje A mira hacia la derecha, ¿hacia dónde debe mirar B en su contraplano?
- A) Hacia la derecha también.
- B) Hacia la izquierda para simular que se miran entre sí.
- C) Directo al piso en todo el capítulo.
- D) No importa nunca la dirección de mirada.
**Respuesta correcta:** B
**Retroalimentación:** Mantiene la coherencia espacial de una conversación.

### Pregunta 5

¿Cuándo conviene corregir un accesorio faltante o mano deformada?
- A) En la imagen fija antes de animarla.
- B) Después de publicar el episodio.
- C) Subiendo el volumen de la música.
- D) Nunca, los errores se borran solos al animar.
**Respuesta correcta:** A
**Retroalimentación:** Animar un fotograma con defectos suele amplificar el fallo.

### Pregunta 6

¿Por qué no conviene cambiar sinónimos clave al describir al mismo personaje?
- A) Porque puede inducir interpretaciones visuales distintas del modelo.
- B) Porque los sinónimos están prohibidos en español.
- C) Porque duplica el tiempo de descarga.
- D) Porque bloquea el micrófono.
**Respuesta correcta:** A
**Retroalimentación:** La repetición textual exacta estabiliza los rasgos.

### Pregunta 7

¿Qué relación de aspecto se recomienda cuidar desde las imágenes de referencia para redes verticales?
- A) 9:16 vertical.
- B) 32:9 ultra panorámico.
- C) 1:100.
- D) Formato postal horizontal sin recorte.
**Respuesta correcta:** A
**Retroalimentación:** Evita recortes bruscos que corten accesorios o caras.

### Pregunta 8

¿Qué revisión rápida ayuda a detectar saltos de estilo antes de animar?
- A) Ver todas las imágenes del capítulo juntas en fila.
- B) Cerrar la pantalla sin revisar.
- C) Convertir todo a blanco y negro.
- D) Borrar la mitad de las escenas.
**Respuesta correcta:** A
**Retroalimentación:** La comparación simultánea revela cambios de paleta o proporciones.

### Pregunta 9

¿Qué dato pertenece al bloque variable del prompt?
- A) La textura global 3D de la temporada.
- B) La emoción específica y el encuadre del plano actual.
- C) El color insignia fijo del protagonista.
- D) El accesorio ancla del personaje.
**Respuesta correcta:** B
**Retroalimentación:** Solo cambia lo que pide la acción de esa toma.

### Pregunta 10

¿Cuál es una práctica ética al diseñar personajes animados?
- A) Crear diseños originales propios en vez de clonar personajes protegidos de terceros.
- B) Copiar exactamente logotipos y personajes de estudios famosos.
- C) Ocultar siempre que el contenido fue generado con herramientas de IA.
- D) Usar el rostro real de personas sin su consentimiento.
**Respuesta correcta:** A
**Retroalimentación:** Evita infracciones de propiedad intelectual y construye una marca propia.

## F. Cierre

- **Síntesis del módulo:** La magia visual de una serie animada no está en un prompt milagroso sino en la disciplina de bloques fijos, referencias claras y revisión previa antes de animar.
- **Conceptos clave:** Prompt maestro modular, Turnaround, Kit de reacciones, Eje de mirada, Filtro previo de calidad, Consistencia entre capítulos.
- **Qué debes dominar antes de avanzar:**
  - Construir prompts modulares (bloque fijo + bloque variable).
  - Armar un kit de 5 expresiones clave por protagonista.
  - Verificar eje de mirada y defectos antes de animar.
- **Referencias utilizadas:**
  - Pixar in a Box / Khan Academy. (s. f.). The Art of Storytelling. https://www.khanacademy.org/computing/pixar/storytelling
  - Runway Research & Academy. (s. f.). Gen-3 & Character Consistency Guides. https://academy.runwayml.com/
  - ElevenLabs Documentation. (s. f.). Voice Design & Expressive Speech Best Practices. https://elevenlabs.io/docs
  - OpenAI Help Center. (s. f.). Prompt Engineering & Safety Practices for Creative Media. https://help.openai.com/
  - YouTube Help. (s. f.). Disclosing altered or synthetic content. https://support.google.com/youtube/
  - TikTok Support. (s. f.). Labeling AI-generated content. https://support.tiktok.com/
