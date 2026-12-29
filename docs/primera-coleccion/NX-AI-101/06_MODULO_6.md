# AULEVORA — Academia Digital — PRIMERA COLECCIÓN ACADÉMICA
**Estado editorial:** BORRADOR ACADÉMICO — PENDIENTE DE REVISIÓN Y APROBACIÓN INSTITUCIONAL.

---

# MÓDULO 6: Limitaciones, Ética, Privacidad y Uso Responsable

---

## A. Identificación

- **Curso:** AU-AI-101 — Introducción a la Inteligencia Artificial desde Cero
- **Número y nombre del módulo:** Módulo 6 — Limitaciones, Ética, Privacidad y Uso Responsable
- **Duración total:** 2 horas (120 minutos)
  - Lección 6.1: 30 minutos
  - Lección 6.2: 30 minutos
  - Lección 6.3: 25 minutos
  - Actividad práctica: 20 minutos
  - Evaluación del módulo y cierre: 15 minutos
- **Objetivo particular:** Identificar las principales limitaciones técnicas y riesgos éticos de los sistemas de inteligencia artificial —incluyendo alucinaciones (confabulaciones), vulneraciones de privacidad, sesgos e impacto ambiental— y aplicar criterios internacionales de verificación y supervisión humana responsable.
- **Resultados de aprendizaje del módulo:**
  1. Explicar por qué ocurren las alucinaciones (confabulaciones) y otras limitaciones técnicas de la IA generativa, aplicando una rutina sistemática de verificación.
  2. Aplicar reglas prácticas de privacidad, protección de datos personales, seguridad básica y respeto a la autoría al utilizar herramientas de IA.
  3. Integrar principios internacionales de IA ética y responsable (UNESCO, OECD y NIST) en la toma de decisiones cotidianas y en el diseño del proyecto integrador.

---

## B. Introducción

Saber qué puede hacer la inteligencia artificial es solo la mitad de la alfabetización tecnológica; la otra mitad —igualmente decisiva— consiste en conocer **sus límites, fallos previsibles y responsabilidades éticas**. De nada sirve dominar la redacción de *prompts* (Módulo 5) si aceptas sin verificar una cita bibliográfica inventada, si subes datos confidenciales de tus clientes o compañeros a una herramienta externa, o si delegas una decisión crítica a un sistema sin revisión humana.

Los principales marcos internacionales coinciden en este punto. El **NIST AI RMF 1.0 (2023)** y su perfil específico para IA generativa **NIST AI 600-1 (2024)** destacan riesgos concretos como las confabulaciones, la pérdida de integridad de la información, la exposición de datos privados, los sesgos y la sobredependencia humana. Por su parte, la **UNESCO (2021; 2024)** y la **OECD (2019; actualizada en 2024)** insisten en que la tecnología debe servir a la dignidad humana, los derechos fundamentales, la transparencia, la equidad y la sostenibilidad ambiental.

**Relación con el recorrido del curso:** Este módulo culmina el ciclo formativo del curso en la transición **Aplicar → Crear**. Te dota del escudo crítico y ético indispensable para completar con excelencia el **Proyecto Integrador** y el **Examen Final** ubicados en el archivo de evaluaciones.

---

## C. Lecciones desarrolladas

### Lección 6.1: Limitaciones técnicas de la IA: alucinaciones (confabulaciones), errores de razonamiento y desactualización

#### 1. Título
Limitaciones técnicas de la IA: alucinaciones (confabulaciones), errores de razonamiento y desactualización.

#### 2. Objetivo
Comprender las causas técnicas de las limitaciones más frecuentes de la IA generativa —especialmente las alucinaciones o confabulaciones— y aplicar un protocolo sencillo de verificación de hechos antes de usar cualquier salida generada.

#### 3. Explicación conceptual completa
Uno de los fenómenos más importantes que todo principiante debe conocer sobre los modelos generativos se denomina popularmente **alucinación**, aunque en documentos técnicos rigurosos como **NIST AI 600-1 (2024)** se prefiere el término **confabulación** (*confabulation*). Una confabulación ocurre cuando un sistema de IA generativa produce contenido falso, inventado o infundado —como una fecha errónea, un artículo legal inexistente, una cita académica falsa o un enlace web que no existe— presentándolo con un tono completamente fluido, ordenado y seguro (NIST, 2024).

¿Por qué sucede esto? Como aprendiste en el Módulo 4, un Modelo Grande de Lenguaje no consulta una "tabla de verdades absolutas" ni posee conciencia para saber qué ignora. Su objetivo matemático fundamental es generar secuencias de tokens altamente probables y coherentes con tu instrucción. Si le pides cinco referencias bibliográficas sobre un tema muy específico y el modelo no cuenta con los datos exactos verificados, puede ensamblar nombres de autores reales, años plausibles y títulos que suenan académicos, produciendo una cita totalmente ficticia.

Además de las confabulaciones, existen otras limitaciones técnicas habituales que conviene anticipar:
- **Fecha de corte y desactualización:** Sin conexión verificada a fuentes actuales, un modelo desconoce eventos recientes, leyes modificadas o cambios de precios posteriores a su entrenamiento.
- **Errores en cálculo exacto y lógica rigurosa:** Aunque muchos asistentes actuales han mejorado y algunos ejecutan código interno para calcular, los modelos de lenguaje siguen siendo probabilísticos; confiar ciegamente en una operación financiera o estadística sin comprobarla en una calculadora o hoja de cálculo sigue siendo un riesgo.
- **Sycophancy (complacencia excesiva):** Algunos asistentes tienden a darle la razón al usuario cuando este insiste con una premisa equivocada (*"¿Verdad que X es cierto?"*), reforzando errores en lugar de corregirlos.
- **Sobredependencia humana (*over-reliance*):** NIST (2024) advierte que cuando las respuestas de la IA son rápidas y elocuentes, las personas tienden a bajar la guardia y dejar de revisar con rigor, aceptando fallos que habrían detectado fácilmente leyendo con calma.

#### 4. Desarrollo de los conceptos principales
*Recomendación práctica — Protocolo "V-E-R" de verificación rápida en 3 pasos:*
Antes de publicar, entregar o tomar una decisión con base en un texto generado por IA:
1. **Verifica hechos, cifras y enlaces en fuentes primarias:** Nunca copies una estadística, ley, dosis médica, cita bibliográfica o URL sin abrir directamente la fuente oficial original y confirmar que existe y dice exactamente eso.
2. **Evalúa premisas y posibles sesgos:** Pregúntate qué pudo haber omitido el modelo, si respondiste con una pregunta tendenciosa o si el resultado refleja estereotipos.
3. **Recalcula y reescribe con criterio propio:** Comprueba cálculos en una herramienta determinista (calculadora u hoja de cálculo) y edita el texto final para que responda exactamente a tu propósito y estándar de calidad.

#### 5. Ejemplos concretos
- *(Ejemplo didáctico)* **Confabulación bibliográfica:** Un estudiante pide a un asistente gratuito: *"Dame 3 libros con ISBN y año sobre historia de mi municipio"*. El asistente entrega tres títulos muy convincentes con nombres de editoriales reales. Al buscar los títulos en el catálogo de la biblioteca nacional o en internet, dos de los libros jamás existieron. El modelo combinó patrones frecuentes de fichas bibliográficas sin consultar un catálogo real.
- *(Ejemplo didáctico)* **Sesgo de complacencia:** Un usuario pregunta: *"¿Verdad que las vacunas se inventaron en el siglo XX?"* y un asistente demasiado complaciente empieza diciendo *"Sí, en gran medida..."* antes de matizar, cuando en realidad el primer hito clásico de vacunación (Edward Jenner contra la viruela) data de finales del siglo XVIII. Formular preguntas neutrales (*"¿En qué siglo se desarrolló la primera vacuna documentada?"*) y verificar en fuentes históricas reduce este fallo.

#### 6. Aplicaciones en situaciones reales
- **Ámbito académico y periodístico:** redacciones y universidades establecen políticas de verificación obligatoria de citas, datos y enlaces antes de publicar o entregar documentos donde se usó IA como apoyo.
- **Soporte técnico y legal:** los profesionales que usan herramientas de IA en borradores contrastan siempre cada norma, artículo o procedimiento técnico contra la documentación vigente oficial para evitar consecuencias graves por confabulaciones.
- **Salud y seguridad personal:** se evita utilizar chatbots de propósito general como sustitutos de diagnósticos médicos, asesoría legal vinculante o decisiones de emergencia.

#### 7. Errores frecuentes o confusiones
- **Confusión 1: "Si la respuesta está muy bien redactada y tiene subtítulos ordenados, entonces es verdadera."** Realidad: la calidad estilística no tiene relación directa con la veracidad factual.
- **Confusión 2: "Si le pregunto al mismo chatbot '¿estás seguro de que esto es verdad?', me dirá si inventó algo."** Realidad: un modelo puede confirmar con la misma seguridad una confabulación previa o, por el contrario, retractarse de un dato verdadero solo porque lo cuestionaste; la verificación debe hacerse **fuera del modelo**, contra fuentes confiables.
- **Confusión 3: "Las alucinaciones ya fueron eliminadas por completo en los modelos nuevos."** Realidad: aunque han disminuido con técnicas como texto de referencia (*grounding*) y búsqueda web, siguen siendo un riesgo inherente documentado por estándares vigentes (NIST, 2024).

#### 8. Resumen de ideas esenciales
- Las **alucinaciones o confabulaciones** son datos falsos o inventados presentados con alta fluidez y confianza debido a la naturaleza probabilística de la IA generativa (NIST, 2024).
- Otras limitaciones clave incluyen desactualización, errores aritméticos, complacencia ante premisas erróneas y riesgo de sobredependencia humana.
- Toda cifra, cita, enlace o afirmación relevante generada por IA debe verificarse siempre en fuentes primarias externas antes de utilizarse.

#### 9. Referencias de respaldo
- NIST (2024). *Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile (NIST AI 600-1)*.
- Microsoft Learn (s.f.). *Introduction to AI Literacy*.
- OpenAI (s.f.). *Prompt Engineering Guide*.

---

### Lección 6.2: Privacidad, protección de datos, propiedad intelectual y seguridad en el uso cotidiano

#### 1. Título
Privacidad, protección de datos, propiedad intelectual y seguridad en el uso cotidiano.

#### 2. Objetivo
Aplicar prácticas concretas de higiene digital para proteger datos personales, información confidencial y derechos de propiedad intelectual al interactuar con herramientas de IA generativa.

#### 3. Explicación conceptual completa
Cada vez que escribes un mensaje o subes un archivo a una plataforma de inteligencia artificial en línea, esa información viaja a servidores externos gestionados por un proveedor. Tanto la **Recomendación sobre la Ética de la IA de la UNESCO (2021)** como los **Principios de IA de la OECD (2019/2024)** y el **NIST AI RMF 1.0 (2023)** reconocen el **derecho a la privacidad y la protección de datos** como pilares innegociables de una IA confiable.

Muchos incidentes de privacidad no ocurren por ataques sofisticados, sino por descuidos cotidianos: pegar una lista de alumnos con nombres completos y calificaciones en un chat gratuito para pedir un análisis, subir una foto de una credencial o recibo médico para traducir un término, o copiar información confidencial de la empresa donde trabajas sin autorización.

Junto con la privacidad, el uso cotidiano de la IA plantea otras dos áreas prácticas de cuidado:
1. **Propiedad intelectual y honestidad autoral:** Los modelos generativos se entrenan con vastos conjuntos de obras y datos; además, sus salidas pueden incluir fragmentos similares a fuentes existentes o generar dudas sobre titularidad y atribución (NIST, 2024). En el plano práctico, debes respetar derechos de autor (no subir libros protegidos completos para reproducirlos sin permiso ni suplantar el estilo comercial protegido de un creador) y declarar con transparencia cuándo utilizaste IA como apoyo siguiendo las reglas de tu escuela o lugar de trabajo.
2. **Seguridad cotidiana y desinformación sintética:** Los Principios actualizados de la **OECD (2024)** y **NIST AI 600-1 (2024)** subrayan el riesgo creciente de desinformación, suplantación de voz o imagen (*deepfakes*) y correos de engaño (*phishing*) redactados con IA. Comprender cómo funciona la IA también te vuelve más resistente frente a estafas digitales.

#### 4. Desarrollo de los conceptos principales
*Recomendaciones prácticas — Regla del "Semáforo de Datos" al usar herramientas gratuitas de IA:*

| Nivel | Qué tipo de información incluye | Acción recomendada |
| :--- | :--- | :--- |
| **ROJO (Nunca ingresar)** | Contraseñas, números bancarios, documentos de identidad (CURP/INE/DNI/pasaporte), expedientes médicos, direcciones exactas, datos personales de menores, secretos laborales o contratos confidenciales | **No subir ni escribir jamás** en herramientas externas de IA. |
| **AMARILLO (Anonimizar primero)** | Apuntes con nombres reales de compañeros o clientes, correos reales recibidos, casos de estudio internos | **Reemplazar nombres, fechas sensibles y datos identificables** por etiquetas neutras (ej. `"Persona A"`, `"Empresa X"`) antes de consultar. |
| **VERDE (Apto para consulta)** | Apuntes temáticos propios sin datos personales, borradores genéricos, textos públicos abiertos, preguntas conceptuales | **Seguro de utilizar**, manteniendo siempre verificación de las respuestas y respeto a derechos de autor. |

- **Ajustes básicos de cuenta:** Revisa siempre la sección de *Configuración / Controles de datos* de cualquier herramienta gratuita para conocer cómo se almacenan los chats y si puedes desactivar el uso de tu historial para mejorar modelos.
- **Desconfianza saludable ante estafas asistidas por IA:** Si recibes una llamada con la voz aparente de un familiar pidiendo dinero urgente o un correo demasiado pulido solicitando contraseñas, verifica siempre por un canal independiente (por ejemplo, colgar y llamar directamente al número conocido de la persona).

#### 5. Ejemplos concretos
- *(Ejemplo didáctico)* **Anonimización correcta antes de pedir ayuda:** En lugar de escribir: *"Redacta un correo cobrando 2,500 pesos a María López (tel. 55-1234-5678, domicilio Calle Norte 42) porque no ha pagado su consulta médica de alergias"*, escribes: *"Redacta un borrador de recordatorio de pago cordial y respetuoso para un cliente de un servicio profesional, dejando espacios entre corchetes `[Nombre]` y `[Monto]` para que yo los complete fuera del chat"*. Obtienes exactamente la misma ayuda sin exponer ningún dato personal ni médico.
- *(Ejemplo didáctico)* **Transparencia en un trabajo académico:** Un estudiante utiliza un asistente gratuito únicamente para revisar ortografía y recibir sugerencias de claridad sobre un ensayo redactado por él mismo, y agrega una nota breve al final conforme a las indicaciones de su docente: *"Se utilizó un asistente de IA generativa exclusivamente para revisión ortográfica y sugerencias de claridad; el análisis y la redacción son propios"*.

#### 6. Aplicaciones en situaciones reales
- **Escuelas y universidades:** establecimiento de normas claras de protección de datos estudiantiles y guías de uso transparente de IA (Microsoft Learn, s.f.; UNESCO, 2024).
- **Pequeñas organizaciones y profesionales independientes:** uso de plantillas con marcadores `[Cliente]`, `[Fecha]`, `[Proyecto]` para aprovechar la IA en comunicación sin filtrar datos protegidos por leyes de privacidad.
- **Ciudadanía digital:** verificación de imágenes, audios y noticias virales mediante búsqueda inversa, consulta de medios reconocidos y cautela ante mensajes urgentes que piden transferencias o claves.

#### 7. Errores frecuentes o confusiones
- **Confusión 1: "Si borro el chat de mi pantalla, la información nunca llegó a ningún servidor."** Realidad: al enviar el mensaje, este ya fue transmitido y procesado en servidores remotos según las políticas de retención del proveedor; la mejor protección es no ingresar el dato sensible desde el inicio.
- **Confusión 2: "Como estoy en modo incógnito del navegador, puedo pegar contraseñas o datos confidenciales en una IA sin riesgo."** Realidad: el modo incógnito solo evita guardar historial local en tu navegador; no cambia lo que envías al servidor de la plataforma.
- **Confusión 3: "Las imágenes o audios muy realistas en redes sociales ya son prueba suficiente de un hecho."** Realidad: la IA generativa facilita crear contenido sintético muy convincente; ante noticias impactantes o solicitudes urgentes, conviene verificar por múltiples fuentes confiables (OECD, 2024; NIST, 2024).

#### 8. Resumen de ideas esenciales
- Proteger la privacidad exige nunca introducir contraseñas, documentos de identidad, datos médicos, datos de menores ni secretos laborales en herramientas externas de IA (UNESCO, 2021; NIST, 2023).
- Anonimizar datos y usar marcadores (`[Nombre]`, `[Fecha]`) permite obtener apoyo útil sin exponer información personal.
- La transparencia sobre el uso de la IA, el respeto a la propiedad intelectual y la cautela frente a desinformación sintética son hábitos esenciales de ciudadanía digital (OECD, 2024; NIST, 2024).

#### 9. Referencias de respaldo
- Microsoft Learn (s.f.). *Introduction to AI Literacy*.
- NIST (2023). *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*.
- NIST (2024). *Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile (NIST AI 600-1)*.
- OECD (2019; actualizada en 2024). *OECD AI Principles / Recommendation of the Council on Artificial Intelligence*.
- UNESCO (2021). *Recommendation on the Ethics of Artificial Intelligence*.
- UNESCO (2024). *AI Competency Framework for Students*.

---

### Lección 6.3: Ética, sesgos, impacto ambiental y supervisión humana responsable

#### 1. Título
Ética, sesgos, impacto ambiental y supervisión humana responsable.

#### 2. Objetivo
Integrar los principios internacionales de ética en inteligencia artificial —equidad, transparencia, sostenibilidad ambiental y supervisión humana— para tomar decisiones responsables al utilizar y diseñar flujos de trabajo asistidos por IA.

#### 3. Explicación conceptual completa
Más allá de los errores técnicos individuales y de la privacidad de cada usuario, la inteligencia artificial tiene impactos colectivos sobre la sociedad, el empleo, la cultura y el planeta. Para orientar su desarrollo y uso de forma justa, organismos internacionales han construido consensos amplios que hoy sirven de brújula global:

- La **Recomendación sobre la Ética de la IA de la UNESCO (2021)** —adoptada por unanimidad por sus Estados Miembros— establece cuatro valores centrales (dignidad y derechos humanos, sociedades pacíficas y justas, diversidad e inclusión, y florecimiento del medio ambiente y los ecosistemas) y diez principios operativos, entre los que destacan **proporcionalidad y no dañar, equidad y no discriminación, transparencia y explicabilidad, sostenibilidad, responsabilidad y rendición de cuentas, y supervisión y determinación humanas**.
- Los **Principios de IA de la OECD (2019; actualizados en 2024)** promueven una IA confiable orientada al crecimiento inclusivo y el desarrollo sostenible, el respeto a los derechos humanos y valores democráticos, la transparencia, la robustez/seguridad y la rendición de cuentas, incorporando explícitamente en 2024 la protección de la integridad de la información y la capacidad de anular o detener de forma segura sistemas que presenten riesgos.
- El **NIST AI RMF 1.0 (2023)** traduce la gestión de riesgos en cuatro funciones continuas aplicables a cualquier escala: **Gobernar (*Govern*)**, **Mapear (*Map*)**, **Medir (*Measure*)** y **Gestionar (*Manage*)**.

Como usuario inicial, dos temas éticos adicionales merecen atención especial:
1. **Sesgos culturales, lingüísticos y de representación:** Incluso en tareas cotidianas, un modelo puede reproducir estereotipos (por ejemplo, representar automáticamente ciertos oficios solo con un género o priorizar referencias de una sola región geográfica). La supervisión humana permite detectar esos sesgos y corregirlos activamente en los *prompts* y en la edición final.
2. **Sostenibilidad e impacto ambiental:** Entrenar y operar grandes modelos de IA requiere centros de datos que consumen cantidades considerables de electricidad y agua para refrigeración, además de hardware con huella de fabricación (UNESCO, 2021; NIST, 2024). Usar la IA con **proporcionalidad** —es decir, elegir una herramienta simple o una búsqueda directa cuando no hace falta ejecutar decenas de generaciones innecesarias— es una forma concreta de responsabilidad ambiental.

#### 4. Desarrollo de los conceptos principales
- **Supervisión y determinación humanas (*Human-in-the-loop*):** Según la UNESCO (2021), la responsabilidad ética y legal nunca puede transferirse a una máquina. El ser humano debe conservar siempre la autoridad final para revisar, modificar, rechazar o detener el resultado de un sistema de IA, especialmente en decisiones que afectan derechos, calificaciones, salud, empleo o bienestar de personas.
- **Principio de proporcionalidad:** Utilizar la herramienta adecuada al tamaño del problema. No necesitas un modelo generativo masivo para sumar dos precios o saber qué hora es; la proporcionalidad reduce errores, ahorra tiempo y disminuye consumo innecesario de recursos computacionales (UNESCO, 2021).
- **Lista de verificación ética de 5 preguntas para cualquier uso de IA:**
  1. *Propósito:* ¿Realmente aporta valor usar IA aquí o conviene un método tradicional?
  2. *Privacidad:* ¿Eliminé todo dato personal, sensible o confidencial?
  3. *Veracidad:* ¿Verifiqué hechos, cifras y fuentes en referencias primarias confiables?
  4. *Equidad:* ¿Revisé que la salida no contenga estereotipos, exclusiones ni sesgos dañinos?
  5. *Transparencia y autoría:* ¿Asumo responsabilidad humana sobre el resultado final y soy transparente sobre el apoyo recibido cuando corresponde?

#### 5. Ejemplos concretos
- *(Ejemplo didáctico)* **Corrección activa de sesgo en un material educativo:** Un estudiante pide ideas de personajes históricos para una exposición sobre inventores y nota que la lista generada incluye únicamente hombres de un solo país. Aplicando criterio de diversidad e inclusión (UNESCO, 2021), reformula el prompt pidiendo inventoras e inventores de distintas regiones —incluyendo América Latina—, verifica las biografías en fuentes enciclopédicas confiables y construye una presentación más justa y completa.
- *(Ejemplo didáctico)* **Uso proporcional y sostenible:** Para convertir 15 fechas de formato `DD/MM/AAAA` a `AAAA-MM-DD`, alguien iba a hacer diez intentos en un asistente generativo y además tendría que revisarlos todos. Aplicando proporcionalidad, usa el formato de fecha nativo de su hoja de cálculo en 10 segundos: resultado 100% exacto y sin consumo innecesario de cómputo en servidores remotos.

#### 6. Aplicaciones en situaciones reales
- **Educación responsable:** integración del marco UNESCO (2024) para que los estudiantes desarrollen criterio propio, reconozcan cuándo la IA apoya su aprendizaje y cuándo lo empobrece, y participen como ciudadanos informados.
- **Evaluación organizacional de riesgos:** uso del ciclo *Govern–Map–Measure–Manage* (NIST, 2023) por instituciones educativas, gobiernos y empresas para auditar herramientas antes de adoptarlas.
- **Diseño inclusivo:** revisión humana de materiales asistidos por IA para asegurar accesibilidad, lenguaje respetuoso y pertinencia cultural local.

#### 7. Errores frecuentes o confusiones
- **Confusión 1: "Si la IA comete un error en un documento que yo entregué, la culpa es de la IA y no mía."** Realidad: la rendición de cuentas siempre recae en las personas y organizaciones que deciden usar y publicar el resultado (UNESCO, 2021; OECD, 2019/2024).
- **Confusión 2: "La ética en IA es un tema teórico que solo interesa a políticos o abogados."** Realidad: cada decisión cotidiana —qué datos compartes, qué verificas, qué compartes en redes y cómo atribuyes tu trabajo— es una práctica ética concreta.
- **Confusión 3: "El impacto ambiental de la IA no existe porque todo ocurre 'en la nube'."** Realidad: "la nube" está formada por servidores físicos reales que demandan energía eléctrica, agua de enfriamiento y minerales para su hardware (UNESCO, 2021; NIST, 2024).

#### 8. Resumen de ideas esenciales
- Los marcos internacionales (UNESCO, 2021/2024; OECD, 2019/2024; NIST, 2023/2024) coinciden en situar la dignidad humana, la equidad, la privacidad, la transparencia, la sostenibilidad y la rendición de cuentas en el centro de la IA.
- La **supervisión humana** garantiza que ninguna máquina sustituya la responsabilidad moral y legal de las personas.
- El **uso proporcional**, la revisión de sesgos y la verificación sistemática convierten a cualquier principiante en un usuario verdaderamente responsable y preparado para crear su proyecto integrador.

#### 9. Referencias de respaldo
- NIST (2023). *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*.
- NIST (2024). *Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile (NIST AI 600-1)*.
- OECD (2019; actualizada en 2024). *OECD AI Principles / Recommendation of the Council on Artificial Intelligence*.
- UNESCO (2021). *Recommendation on the Ethics of Artificial Intelligence*.
- UNESCO (2024). *AI Competency Framework for Students*.

---

## D. Actividad práctica

### Nombre
**Auditoría ética y de verificación: Rescate de un caso riesgoso con IA**

### Propósito
Aplicar el protocolo **V-E-R**, el **Semáforo de Datos** y la **lista ética de 5 preguntas** para diagnosticar y corregir un caso realista con múltiples errores de privacidad, verificación y ética.

### Materiales necesarios (gratuitos y accesibles)
- Cuaderno o editor de texto gratuito (Google Docs, LibreOffice Writer o Bloc de notas).

### Instrucciones paso a paso
1. **Lee cuidadosamente el siguiente escenario didáctico:**
   > Un joven voluntario de un centro comunitario desea redactar un informe sobre un taller de salud preventiva y compartir recomendaciones nutricionales para adultos mayores. Para ahorrar tiempo, sube a un chatbot gratuito una tabla con los nombres completos, edades, teléfonos y diagnósticos médicos de los 18 asistentes del taller. Luego pide al asistente: *"Dame 5 datos estadísticos impactantes con sus enlaces y crea una dieta médica estricta para el Sr. Roberto, que tiene diabetes"*. El asistente responde con gran fluidez, incluye cifras y dos enlaces web, y el voluntario copia todo directamente en un folleto impreso sin abrir los enlaces ni consultar a ningún profesional de salud.
2. **Identifica todos los riesgos presentes en el caso**, clasificándolos en cuatro bloques:
   - *Riesgos de privacidad y datos personales* (qué datos debieron ser "ROJO" según el Semáforo).
   - *Riesgos de confabulación y falta de verificación* (qué faltó comprobar).
   - *Riesgos de alcance / daño potencial* (por qué prescribir una dieta médica estricta mediante un chatbot general es peligroso).
   - *Riesgos de responsabilidad y transparencia* (quién responde por el folleto).
3. **Rediseña el flujo de trabajo seguro:** explica en 5 pasos concretos cómo podría el voluntario aprovechar una herramienta gratuita de IA de forma útil, ética y sin riesgos para apoyar el informe comunitario (por ejemplo, redactando una estructura general del informe con datos anónimos y dejando toda indicación médica a personal de salud acreditado).

### Producto esperado
Un informe breve de diagnóstico y rediseño seguro (media a una página) que cubra los cuatro bloques de riesgo y los 5 pasos del flujo corregido.

### Criterios de revisión (5 puntos en total)
- Identifica correctamente las violaciones graves de privacidad (nombres, teléfonos y diagnósticos médicos) (1.5 puntos).
- Señala el riesgo de confabulaciones en estadísticas y enlaces no verificados (1 punto).
- Reconoce el peligro de usar un chatbot para prescripción médica sin supervisión profesional y la responsabilidad humana (1 punto).
- Propone un rediseño práctico, anónimo, verificado y ético en 5 pasos claros (1.5 puntos).

### Solución orientativa (síntesis de puntos clave esperados)
- **Privacidad (ROJO):** Jamás debieron subirse nombres, teléfonos ni diagnósticos médicos de personas reales a un chat externo.
- **Confabulación / verificación:** Las estadísticas y los enlaces generados pueden ser inventados o desactualizados; se debieron consultar directamente organismos oficiales de salud y abrir cada fuente primaria.
- **Alcance / daño:** Un chatbot general no sustituye a médicos ni nutriólogos; emitir dietas clínicas para pacientes con diabetes sin evaluación profesional viola el principio de *no dañar* (UNESCO, 2021).
- **Rediseño seguro:** (1) Eliminar todo dato personal y trabajar solo con totales anónimos (ej. "18 participantes"); (2) usar IA únicamente para proponer un índice claro o mejorar la redacción del informe de actividades; (3) obtener información preventiva exclusivamente de guías oficiales verificadas de salud pública; (4) canalizar cualquier recomendación clínica a profesionales de la salud; (5) revisar y aprobar el folleto con firma responsable humana.

---

## E. Evaluación del módulo

Selecciona la única opción correcta (A, B, C o D) para cada pregunta.

### Pregunta 1
Según el perfil de IA generativa **NIST AI 600-1 (2024)**, ¿qué es una **alucinación o confabulación** en un modelo generativo?
- A) Un fallo físico de la pantalla de la computadora cuando se sobrecalienta.
- B) Una función de seguridad diseñada para cifrar contraseñas automáticamente.
- C) La generación de información falsa, inventada o infundada presentada con un tono fluido y convincente.
- D) El tiempo de espera necesario para descargar un archivo de internet.

- **Respuesta correcta:** **C**
- **Explicación de por qué es correcta:** Las confabulaciones (alucinaciones) consisten en salidas falsas o inventadas producidas de forma probabilística con apariencia altamente plausible (NIST, 2024).
- **Por qué son incorrectas las demás opciones:**
  - *A es incorrecta:* no es un fallo físico de pantalla sino un comportamiento estadístico del modelo.
  - *B es incorrecta:* no tiene relación con cifrado de seguridad.
  - *D es incorrecta:* describe latencia de red, no confabulación.

### Pregunta 2
Un asistente de IA incluye en su respuesta una cita académica con autor, año y URL sobre un tema que necesitas entregar mañana. ¿Cuál es la forma correcta de verificar esa referencia?
- A) Buscar y abrir directamente la fuente primaria original fuera del asistente para confirmar que la obra existe y respalda realmente lo afirmado.
- B) Preguntarle al mismo chatbot *"¿estás seguro de que esa cita es real?"* y confiar en su respuesta afirmativa.
- C) Aceptar la cita sin revisar porque tiene formato académico muy ordenado.
- D) Cambiar el año de la cita por el año actual para que parezca más reciente.

- **Respuesta correcta:** **A**
- **Explicación de por qué es correcta:** La verificación eficaz siempre se realiza contra fuentes primarias externas independientes, pues el modelo puede reafirmar una confabulación propia.
- **Por qué son incorrectas las demás opciones:**
  - *B es incorrecta:* preguntar al mismo modelo no constituye verificación independiente y suele perpetuar errores.
  - *C es incorrecta:* el formato ordenado nunca garantiza existencia ni veracidad.
  - *D es incorrecta:* alterar fechas bibliográficas introduce falsificación académica.

### Pregunta 3
De acuerdo con el **Semáforo de Datos** y los principios de privacidad de la UNESCO (2021), ¿qué acción resulta **segura y adecuada** al usar una herramienta gratuita de IA en línea?
- A) Pegar los datos médicos y teléfonos de un grupo de estudiantes para generar un resumen rápido.
- B) Escribir tus contraseñas bancarias para pedirle que evalúe si son fuertes.
- C) Subir contratos confidenciales de una empresa activando el modo incógnito del navegador.
- D) Anonimizar un caso reemplazando nombres reales por etiquetas neutras (`[Persona A]`) y trabajar solo con información no sensible.

- **Respuesta correcta:** **D**
- **Explicación de por qué es correcta:** Retirar datos identificables y sensibles mediante anonimización protege la privacidad propia y de terceros al interactuar con plataformas externas.
- **Por qué son incorrectas las demás opciones:**
  - *A es incorrecta:* expone datos personales y sensibles de salud de terceros.
  - *B es incorrecta:* jamás deben ingresarse contraseñas reales en servicios externos.
  - *C es incorrecta:* el modo incógnito no impide que los datos confidenciales se envíen a los servidores del proveedor.

### Pregunta 4
¿Qué exige el principio de **supervisión y determinación humanas** destacado en la *Recomendación sobre la Ética de la IA* de la UNESCO (2021)?
- A) Que las personas dejen de utilizar cualquier computadora en actividades escolares.
- B) Que los seres humanos mantengan siempre la autoridad final para supervisar, modificar o rechazar decisiones asistidas por IA, conservando la responsabilidad ética y legal.
- C) Que la IA tenga personalidad jurídica propia para hacerse cargo de sus errores ante tribunales.
- D) Que solo los fabricantes de hardware puedan revisar los textos generados por usuarios.

- **Respuesta correcta:** **B**
- **Explicación de por qué es correcta:** La UNESCO (2021) establece que la responsabilidad última no puede delegarse a máquinas y que las personas deben conservar el control y la capacidad de intervención.
- **Por qué son incorrectas las demás opciones:**
  - *A es incorrecta:* el principio promueve el uso responsable bajo control humano, no el rechazo de la tecnología.
  - *C es incorrecta:* los sistemas de IA no son sujetos morales ni pueden sustituir la responsabilidad humana.
  - *D es incorrecta:* la supervisión corresponde a quienes despliegan y utilizan los sistemas en cada contexto, no exclusivamente a fabricantes de hardware.

### Pregunta 5
¿Qué relación existe entre el principio de **proporcionalidad** y la **sostenibilidad ambiental** en el uso cotidiano de la IA?
- A) Ninguna, porque los modelos en la nube no consumen electricidad ni recursos físicos.
- B) Usar siempre el modelo más grande posible para cualquier suma simple reduce el impacto ambiental.
- C) Elegir herramientas simples para tareas simples y reservar la IA generativa para tareas donde aporta valor real ayuda a evitar consumo innecesario de energía y cómputo.
- D) La sostenibilidad solo se refiere a la duración de la batería del teléfono móvil del usuario.

- **Respuesta correcta:** **C**
- **Explicación de por qué es correcta:** Los grandes modelos operan en centros de datos con demanda relevante de energía y refrigeración; aplicar proporcionalidad evita gasto computacional innecesario y mejora la precisión en tareas deterministas (UNESCO, 2021; NIST, 2024).
- **Por qué son incorrectas las demás opciones:**
  - *A es incorrecta:* los servidores en la nube consumen electricidad, agua y recursos materiales reales.
  - *B es incorrecta:* usar modelos masivos para tareas triviales incrementa el gasto energético sin beneficio.
  - *D es incorrecta:* el mayor consumo ocurre en la infraestructura de centros de datos, no solo en el dispositivo del usuario.

---

## F. Cierre

### Síntesis
En este sexto y último módulo completaste tu formación inicial en inteligencia artificial integrando el criterio técnico con la responsabilidad humana. Comprendiste por qué ocurren las **confabulaciones (alucinaciones)** y cómo neutralizarlas con el protocolo **V-E-R**, aplicaste el **Semáforo de Datos** para resguardar privacidad y seguridad digital, y asumiste los principios internacionales de **ética, equidad, proporcionalidad ambiental y supervisión humana** (UNESCO, 2021/2024; OECD, 2019/2024; NIST, 2023/2024).

### Conceptos clave
- Alucinación / confabulación (*confabulation*)
- Sobredependencia humana (*over-reliance*) y complacencia (*sycophancy*)
- Verificación en fuentes primarias (Protocolo V-E-R)
- Privacidad, protección de datos y anonimización (Semáforo de Datos)
- Propiedad intelectual, transparencia y contenido sintético
- Principios internacionales de IA responsable (UNESCO, OECD, NIST)
- Sostenibilidad ambiental y proporcionalidad
- Supervisión y rendición de cuentas humanas

### Qué debe dominar el estudiante al finalizar el curso
Antes de presentar tu **Examen Final** y desarrollar el **Proyecto Integrador** (en `07_EVALUACIONES_Y_PROYECTO.md`), confirma que puedes:
- Explicar qué es una confabulación y cómo verificar cualquier dato o cita producida por una IA.
- Decidir en segundos qué información nunca debe ingresarse en un chat de IA y cómo anonimizar un caso.
- Aplicar la lista ética de 5 preguntas antes de entregar o publicar un producto asistido por IA.

### Actividad breve de reflexión (5 minutos)
Redacta tu propio **"Compromiso de Uso Responsable de la IA"** en 4 reglas personales breves (una sobre verificación, una sobre privacidad, una sobre honestidad/transparencia y una sobre aprendizaje propio) que aplicarás desde hoy en tu vida académica y profesional.

### Referencias utilizadas
- Microsoft Learn (s.f.). *Introduction to AI Literacy*. `https://learn.microsoft.com/en-us/training/paths/introduction-ai-literacy/` (Consultado: 2026-12-26).
- NIST (2023). *Artificial Intelligence Risk Management Framework (AI RMF 1.0)*. `https://doi.org/10.6028/NIST.AI.100-1` (Consultado: 2026-12-26).
- NIST (2024). *Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile (NIST AI 600-1)*. `https://airc.nist.gov/` (Consultado: 2026-12-26).
- OECD (2019; actualizada en 2024). *OECD AI Principles / Recommendation of the Council on Artificial Intelligence*. `https://www.oecd.org/en/topics/ai-principles.html` y `https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0449` (Consultado: 2026-12-26).
- OpenAI (s.f.). *Prompt Engineering Guide*. `https://platform.openai.com/docs/guides/prompt-engineering` (Consultado: 2026-12-26).
- UNESCO (2021). *Recommendation on the Ethics of Artificial Intelligence*. `https://digitallibrary.un.org/record/4062376` (Consultado: 2026-12-26).
- UNESCO (2024). *AI Competency Framework for Students*. `https://www.unesco.org/en/articles/ai-competency-framework-students` (Consultado: 2026-12-26).
