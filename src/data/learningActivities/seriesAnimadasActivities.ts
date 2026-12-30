import type { CourseLearningActivitiesMap } from './types';

export const NX_SA_101_ACTIVITIES: CourseLearningActivitiesMap = {
  '01_MODULO_1': [
    {
      id: 'nx-sa-101-m1-a1',
      kind: 'match_columns',
      title: 'Claves del formato de micro-series animadas verticales (9:16)',
      objective:
        'Relacionar los principios estéticos y de atención que hacen rentables y memorables a las micro-series antropomórficas en redes sociales.',
      difficulty: 'Inicial',
      instructions:
        'Empareja cada concepto clave de las series animadas verticales con su función práctica.',
      leftHeader: 'Concepto de serie vertical',
      rightHeader: 'Función narrativa o productiva',
      pairs: [
        {
          id: 'p1',
          left: 'Economía visual antropomórfica',
          right: 'Personajes sencillos con rasgos expresivos claros (frutas, objetos o mascotas) que reducen complejidad y aceleran la producción.',
        },
        {
          id: 'p2',
          left: 'Elenco reducido de arquetipos',
          right: 'Mantiene de 2 a 4 personajes contrastantes para que la audiencia los reconozca en segundos y el presupuesto de consistencia sea sostenible.',
        },
        {
          id: 'p3',
          left: 'Contrapunto dramático',
          right: 'Contraste cómico entre personajes caricaturescos tiernos y conflictos intensos tratados con seriedad melodramática.',
        },
        {
          id: 'p4',
          left: 'Micro-recompensas de ritmo',
          right: 'Cambios de plano, reacciones o remates breves cada pocos segundos para sostener la retención en pantalla móvil.',
        },
      ],
      conceptExplanation:
        'Las micro-series antropomórficas (como las «frutinovelas») funcionan porque combinan siluetas fáciles de reconocer, elencos pequeños bien contrastados y alto contraste emocional en formato vertical.',
      pedagogicalJustification:
        'Comprender la economía visual antes de animar evita proyectos sobredimensionados que se abandonan tras el primer episodio.',
    },
    {
      id: 'nx-sa-101-m1-a2',
      kind: 'identify_error',
      title: 'Errores de planeación en una temporada piloto',
      objective:
        'Detectar decisiones de alcance que hacen inviable producir una temporada piloto con herramientas de IA.',
      difficulty: 'Intermedia',
      contextLabel: 'Propuesta inicial de un creador',
      statement:
        '«Mi primera temporada piloto tendrá 18 personajes principales, 25 escenarios distintos y episodios diarios de 5 minutos, porque cuanto más grande sea el elenco desde el capítulo 1, más fácil será mantener consistencia visual y controlar el presupuesto de créditos».',
      options: [
        {
          id: 'o1',
          text: 'El error es sobredimensionar el piloto: un elenco enorme y demasiados escenarios multiplican los costos de generación, rompen la consistencia visual y dificultan que la audiencia recuerde a los personajes en 9:16.',
        },
        {
          id: 'o2',
          text: 'El error es producir en formato vertical; las micro-series animadas solo funcionan en pantallas de cine.',
        },
        {
          id: 'o3',
          text: 'No hay error alguno porque 18 personajes consumen menos créditos de IA que un elenco de 3 personajes.',
        },
        {
          id: 'o4',
          text: 'El único problema es no haber añadido 10 escenarios adicionales desde el episodio 1.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Una temporada piloto sostenible comienza con un elenco acotado (2–4 personajes), pocos escenarios recurrentes y episodios breves (40–65 s) que permiten medir retención real antes de escalar.',
      pedagogicalJustification:
        'Ajustar la escala creativa al presupuesto de herramientas y tiempo real es la diferencia entre publicar una serie completa o frustrarse en la semana uno.',
    },
  ],

  '02_MODULO_2': [
    {
      id: 'nx-sa-101-m2-a1',
      kind: 'classify_concepts',
      title: 'Biblia de serie operativa, fichas de personaje y continuidad',
      objective:
        'Clasificar correctamente cada elemento de diseño narrativo dentro de la arquitectura de una serie animada.',
      difficulty: 'Inicial',
      instructions:
        'Clasifica cada definición según pertenezca a la «Ficha de personaje» o a la «Biblia de universo y escenarios».',
      categories: [
        { id: 'pers', label: 'Ficha visual y psicológica de personaje' },
        { id: 'univ', label: 'Biblia de universo, relaciones y escenarios' },
      ],
      items: [
        {
          id: 'i1',
          text: 'Silueta inconfundible, paleta cromática fija, defecto cómico y muletilla o firma verbal propia.',
          correctCategoryId: 'pers',
        },
        {
          id: 'i2',
          text: 'Reglas del mundo, tono general de la serie y ubicación fija de la cocina donde ocurren los conflictos.',
          correctCategoryId: 'univ',
        },
        {
          id: 'i3',
          text: 'Mapa de secretos cruzados entre tres personajes que genera tensión recurrente episodio tras episodio.',
          correctCategoryId: 'univ',
        },
        {
          id: 'i4',
          text: 'Expresión facial dominante, accesorio ancla (lentes o moño) y reacción impulsiva ante críticas.',
          correctCategoryId: 'pers',
        },
      ],
      conceptExplanation:
        'La biblia de una página establece las leyes del universo y sus escenarios fijos, mientras cada ficha define identidad visual (silueta y paleta) y psicológica (defecto y firma verbal) para que el personaje sea reconocible al instante.',
      pedagogicalJustification:
        'Separar reglas de mundo de rasgos individuales de personaje mantiene intacta la continuidad a lo largo de toda la temporada.',
    },
    {
      id: 'nx-sa-101-m2-a2',
      kind: 'fill_blanks',
      title: 'Elementos ancla para continuidad entre capítulos',
      objective:
        'Consolidar los conceptos que garantizan identidad visual y motores de conflicto duraderos en una micro-serie.',
      difficulty: 'Intermedia',
      instructions:
        'Completa las frases con el término correcto del banco de conceptos.',
      wordBank: [
        'silueta',
        'firma verbal',
        'utilería ancla',
        'motor de conflicto',
        'compresión',
      ],
      sentences: [
        {
          id: 'f1',
          before: 'Un personaje bien diseñado puede distinguirse incluso en sombra gracias a una',
          after: 'clara e inconfundible.',
          correctAnswer: 'silueta',
        },
        {
          id: 'f2',
          before: 'La expresión o frase recurrente que vuelve reconocible el modo de hablar de un personaje se llama',
          after: '.',
          correctAnswer: 'firma verbal',
        },
        {
          id: 'f3',
          before: 'Objetos fijos del escenario que permanecen siempre en el mismo lugar entre episodios funcionan como',
          after: 'para sostener la continuidad ambiental.',
          correctAnswer: 'utilería ancla',
        },
      ],
      conceptExplanation:
        'Silueta distinta, firma verbal y utilería ancla ayudan a que la audiencia se sumerja de inmediato en cada nuevo capítulo sin necesidad de explicaciones repetitivas.',
      pedagogicalJustification:
        'En pantallas móviles pequeñas, la lectura instantánea de siluetas y objetos ancla evita confusiones durante los cortes rápidos.',
    },
  ],

  '03_MODULO_3': [
    {
      id: 'nx-sa-101-m3-a1',
      kind: 'order_sequence',
      title: 'Estructura narrativa de 4 tiempos para capítulos de 40–65 segundos',
      objective:
        'Organizar la progresión dramática exacta de un episodio breve diseñado para alta retención vertical.',
      difficulty: 'Inicial',
      instructions:
        'Ordena los 4 tiempos de un capítulo breve desde el arranque (1) hasta el remate final (4).',
      steps: [
        {
          id: 's1',
          text: 'Gancho de apertura (0–3 s): irrupción directa en conflicto, pregunta tensa o gesto visual que frena el scroll.',
        },
        {
          id: 's2',
          text: 'Escalada rápida: réplicas ágiles entre personajes que elevan el enredo o revelan subtexto cómico/dramático.',
        },
        {
          id: 's3',
          text: 'Giro o clímax del episodio: revelación o decisión que resuelve la micro-promesa principal del capítulo.',
        },
        {
          id: 's4',
          text: 'Remate o cliffhanger honesto: cierre satisfactorio del episodio que abre una nueva incógnita genuina para el siguiente.',
        },
      ],
      conceptExplanation:
        'La estructura de 4 tiempos comprime el arco clásico en menos de un minuto: entra tarde en la escena, escala sin paja, cumple la promesa del episodio y deja un puente honesto al próximo.',
      pedagogicalJustification:
        'Cumplir la micro-promesa de cada capítulo evita que los espectadores perciban engaño y fomenta que regresen voluntariamente a ver la continuación.',
    },
    {
      id: 'nx-sa-101-m3-a2',
      kind: 'application_case',
      title: 'Corrección de un cliffhanger frustrante en una mini-temporada',
      objective:
        'Distinguir un cliffhanger narrativo honesto de un corte artificial que genera comentarios negativos.',
      difficulty: 'Aplicación',
      scenario:
        'En el episodio 2 de tu serie animada prometiste en el segundo 1: «Hoy descubrimos quién se comió el pastel de la boda». Sin embargo, tras 45 segundos de charla vacía, cortas justo cuando el testigo abre la boca sin revelar nada y pones «Parte 3 en mi perfil».',
      question: '¿Cómo debes reescribir el guion para lograr un cliffhanger honesto que fidelice audiencia?',
      options: [
        {
          id: 'o1',
          text: 'Cumplir la promesa revelando quién se comió el pastel en el clímax del episodio 2 y usar los últimos 4 segundos para introducir una consecuencia inesperada que impulse el episodio 3.',
        },
        {
          id: 'o2',
          text: 'Alargar la charla vacía a 2 minutos y volver a cortar antes de responder la pregunta inicial.',
        },
        {
          id: 'o3',
          text: 'Cerrar completamente todas las tramas de la mini-temporada en el episodio 2 para no dejar ningún hilo abierto.',
        },
        {
          id: 'o4',
          text: 'Eliminar el gancho inicial para que nadie espere ninguna revelación.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Un cliffhanger honesto cierra la pregunta del episodio actual (entregando satisfacción real) y abre una nueva pregunta superior para el capítulo siguiente.',
      pedagogicalJustification:
        'Respetar al espectador construye confianza en la serie, eleva los guardados y mejora las tasas de seguimiento a lo largo de los 6 capítulos.',
    },
  ],

  '04_MODULO_4': [
    {
      id: 'nx-sa-101-m4-a1',
      kind: 'classify_concepts',
      title: 'Arquitectura de prompts modulares: Bloque Fijo vs. Bloque Variable',
      objective:
        'Separar correctamente los descriptores invariables que evitan deriva visual (drift) de los parámetros que cambian en cada plano.',
      difficulty: 'Inicial',
      instructions:
        'Clasifica cada fragmento de prompt según pertenezca al «Bloque Fijo (identidad estable)» o al «Bloque Variable (acción del plano)».',
      categories: [
        { id: 'fijo', label: 'Bloque Fijo (evita drift visual)' },
        { id: 'var', label: 'Bloque Variable (cambia por plano)' },
      ],
      items: [
        {
          id: 'i1',
          text: '«Fresa antropomórfica 3D estilo plastilina mate, hojas verdes cortas como flequillo, delantal beige con botón rojo, ojos grandes expresivos».',
          correctCategoryId: 'fijo',
        },
        {
          id: 'i2',
          text: '«Expresión de asombro con cejas alzadas, señalando hacia la izquierda en plano medio corto».',
          correctCategoryId: 'var',
        },
        {
          id: 'i3',
          text: '«Iluminación cálida de cocina vintage, render suave de estudio, relación vertical 9:16».',
          correctCategoryId: 'fijo',
        },
        {
          id: 'i4',
          text: '«Sosteniendo una cuchara de madera mientras mira de reojo hacia la puerta entreabierta».',
          correctCategoryId: 'var',
        },
      ],
      conceptExplanation:
        'Mantener intacto el Bloque Fijo (personaje, estilo, paleta y render) y editar únicamente el Bloque Variable (expresión, pose, encuadre) minimiza la deriva visual entre escenas.',
      pedagogicalJustification:
        'Combinar prompts modulares con hojas de personaje (turnarounds frontales y 3/4) convierte la generación visual con IA en un sistema reproducible.',
    },
    {
      id: 'nx-sa-101-m4-a2',
      kind: 'match_columns',
      title: 'Principios clásicos de animación y continuidad espacial en IA',
      objective:
        'Asociar principios de animación y puesta en escena con su aplicación directa en planos generados con IA.',
      difficulty: 'Intermedia',
      instructions:
        'Empareja cada principio visual con su efecto práctico en un episodio animado.',
      leftHeader: 'Principio visual',
      rightHeader: 'Aplicación práctica en la escena',
      pairs: [
        {
          id: 'p1',
          left: 'Staging (puesta en escena)',
          right: 'Dirige la mirada del espectador hacia una sola acción clara sin fondos ruidosos que distraigan.',
        },
        {
          id: 'p2',
          left: 'Exaggeration (exageración)',
          right: 'Amplifica gestos y expresiones faciales para que la emoción se lea con claridad en una pantalla pequeña.',
        },
        {
          id: 'p3',
          left: 'Regla de los 180° y eje de mirada',
          right: 'Mantiene coherente la dirección hacia donde miran dos personajes que dialogan para no desorientar al espectador.',
        },
        {
          id: 'p4',
          left: 'Character Turnaround (hoja de personaje)',
          right: 'Muestra vistas frontal y 3/4 del mismo personaje como referencia maestra antes de generar planos de episodio.',
        },
      ],
      conceptExplanation:
        'Los principios clásicos de la animación (Staging, Solid Drawing, Exaggeration, Appeal) y la regla de los 180° siguen gobernando la claridad narrativa aunque las imágenes se generen con IA.',
      pedagogicalJustification:
        'Aplicar dirección cinematográfica clásica evita que un diálogo parezca dos imágenes inconexas mirando en direcciones absurdas.',
    },
  ],

  '05_MODULO_5': [
    {
      id: 'nx-sa-101-m5-a1',
      kind: 'fill_blanks',
      title: 'Dirección vocal, animación controlada y lip-sync focal',
      objective:
        'Dominar las técnicas de interpretación vocal y movimiento contenido que evitan distorsiones en clips animados con IA.',
      difficulty: 'Inicial',
      instructions:
        'Completa las oraciones utilizando el concepto técnico adecuado.',
      wordBank: [
        'Speech-to-Speech',
        'contraste tímbrico',
        'un solo gesto',
        'planos de reacción',
        'sobreexposición',
      ],
      sentences: [
        {
          id: 'f1',
          before: 'Asignar voces con distinto registro, ritmo y tono crea',
          after: 'para que la audiencia distinga al instante quién habla sin ver los labios.',
          correctAnswer: 'contraste tímbrico',
        },
        {
          id: 'f2',
          before: 'Grabar primero tu propia intención actoral y transformarla a la voz del personaje mediante',
          after: 'transfiere pausas y énfasis humanos mucho más creíbles.',
          correctAnswer: 'Speech-to-Speech',
        },
        {
          id: 'f3',
          before: 'Al animar de imagen a video, aplicar la regla de',
          after: 'por plano evita deformaciones físicas y conserva la nitidez del personaje.',
          correctAnswer: 'un solo gesto',
        },
      ],
      conceptExplanation:
        'El contraste tímbrico, la dirección actoral (Speech-to-Speech y etiquetas expresivas) y limitar cada clip a un gesto claro multiplican el realismo cómico de una micro-serie.',
      pedagogicalJustification:
        'Además, alternar lip-sync focal con planos de reacción silenciosos reduce artefactos bucales y aporta ritmo humorístico profesional.',
    },
    {
      id: 'nx-sa-101-m5-a2',
      kind: 'application_case',
      title: 'Solución de animación sobrecargada en una escena de discusión',
      objective:
        'Aplicar la regla de un solo gesto y planos de reacción para rescatar una escena con artefactos de movimiento.',
      difficulty: 'Aplicación',
      scenario:
        'Intentaste generar un clip de 5 segundos donde un personaje corre, da un giro de 360°, lanza un sombrero y pronuncia una frase larga con lip-sync mientras otro personaje grita detrás. El resultado salió completamente deformado.',
      question: '¿Qué replanteamiento técnico resuelve la escena con acabado limpio y cómico?',
      options: [
        {
          id: 'o1',
          text: 'Dividir la acción en 2 o 3 planos cortos (un solo gesto claro por clip), aplicar lip-sync focal únicamente al hablante en plano cercano y cortar a un plano de reacción silencioso del segundo personaje.',
        },
        {
          id: 'o2',
          text: 'Agregar dos personajes más saltando en el fondo dentro del mismo clip de 5 segundos.',
        },
        {
          id: 'o3',
          text: 'Dejar el clip deformado y explicar en la descripción que es un efecto surrealista.',
        },
        {
          id: 'o4',
          text: 'Eliminar por completo las voces y reemplazar todo el diálogo por texto estático sin animación.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'Los modelos actuales de imagen-a-video y lip-sync rinden al máximo con encuadres enfocados y acciones simples ensambladas mediante montaje rítmico.',
      pedagogicalJustification:
        'Pensar en planos cortos y reacciones silenciosas ahorra créditos de generación y entrega comedia mucho más expresiva.',
    },
  ],

  '06_MODULO_6': [
    {
      id: 'nx-sa-101-m6-a1',
      kind: 'order_sequence',
      title: 'Postproducción, mezcla normalizada y publicación transparente de temporada',
      objective:
        'Secuenciar las fases finales de montaje vertical, mezcla sonora estandarizada, subtítulos accesibles y cumplimiento legal.',
      difficulty: 'Inicial',
      instructions:
        'Ordena del 1 al 4 el flujo profesional de acabado antes de publicar un episodio de la serie.',
      steps: [
        {
          id: 's1',
          text: 'Ensamblar el montaje vertical con cortes en reacción, J-cut/L-cut y ritmo visual ágil.',
        },
        {
          id: 's2',
          text: 'Mezclar voces, música con ducking y efectos normalizando la sonoridad a -14 LUFS y -1.0 dBTP a 48 kHz.',
        },
        {
          id: 's3',
          text: 'Añadir subtítulos diferenciados por personaje con alto contraste dentro de la zona segura 9:16.',
        },
        {
          id: 's4',
          text: 'Activar la divulgación de contenido con IA según la plataforma, documentar autoría humana y archivar la temporada.',
        },
      ],
      conceptExplanation:
        'El acabado profesional une montaje fluido (J-cut/L-cut), audio normalizado conforme a ITU-R BS.1770 / EBU R128 (-14 LUFS), subtítulos accesibles y transparencia editorial.',
      pedagogicalJustification:
        'Seguir este orden evita distorsiones de volumen en celulares, textos tapados por la interfaz y sanciones por falta de etiquetado de IA.',
    },
    {
      id: 'nx-sa-101-m6-a2',
      kind: 'identify_error',
      title: 'Transparencia de IA y derechos de autor en series animadas',
      objective:
        'Identificar imprecisiones técnicas y legales sobre mezcla de audio, etiquetas de IA y criterios autorales vigentes (USCO / SCJN–INDAUTOR).',
      difficulty: 'Intermedia',
      contextLabel: 'Lista de cierre de un productor novel',
      statement:
        '«Para publicar la serie basta subir las voces saturando a 0 dB sin subtítulos, desactivar siempre el aviso de contenido con IA para evitar bajar vistas y asumir que cualquier imagen generada automáticamente sin intervención creativa humana tiene registro automático de derechos de autor en México».',
      options: [
        {
          id: 'o1',
          text: 'Reúne tres errores críticos: el audio debe normalizarse con margen (-14 LUFS / -1.0 dBTP) y llevar subtítulos accesibles; ocultar etiquetas requeridas viola políticas de plataformas; y los criterios vigentes (USCO / SCJN–INDAUTOR) exigen aportación creativa humana original para protección autoral.',
        },
        {
          id: 'o2',
          text: 'El único error es no incluir subtítulos; saturar el audio a 0 dB mejora siempre la claridad en teléfonos.',
        },
        {
          id: 'o3',
          text: 'La afirmación es correcta porque las obras creadas de forma 100 % autónoma por algoritmos se registran automáticamente como autoría humana.',
        },
        {
          id: 'o4',
          text: 'El error está en usar formato vertical 9:16 para redes sociales.',
        },
      ],
      correctOptionId: 'o1',
      conceptExplanation:
        'El estándar de entrega digital cuida sonoridad (-14 LUFS / -1.0 dBTP), accesibilidad (W3C WAI), divulgación honesta (etiquetas y credenciales C2PA cuando apliquen) y respaldo de la autoría humana sobre guion, dirección, edición y selección creativa.',
      pedagogicalJustification:
        'Dominar los criterios técnicos y jurídicos protege tu proyecto a largo plazo y te distingue como creador profesional responsable.',
    },
  ],
};
