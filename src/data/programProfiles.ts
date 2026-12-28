/**
 * Distinctive academic identity, verified current tooling (2026), and downloadable
 * practical templates for each of the 8 official AULEVORA programs (AU-*).
 *
 * Every tool explicitly states its real access tier:
 *   - 'Gratuita'
 *   - 'Gratuita con límites'
 *   - 'De pago (con alternativa gratuita)'
 * Zero invented prices, ratings, or unverified claims.
 */

export type ToolTier =
  | 'Gratuita'
  | 'Gratuita con límites'
  | 'De pago (con alternativa gratuita)';

export interface VerifiedToolItem {
  name: string;
  tier: ToolTier;
  role: string;
  alternative?: string;
}

export interface ProgramProfile {
  code: string;
  disciplineTag: string;
  accentVariant: 'blue' | 'red';
  heroFocus: string;
  deliverableLabel: string;
  transferablePrinciple: string;
  tools: VerifiedToolItem[];
  templateFilename: string;
  templateTitle: string;
  templateContent: string;
}

export const PROGRAM_PROFILES: Record<string, ProgramProfile> = {
  'AU-AI-101': {
    code: 'AU-AI-101',
    disciplineTag: 'Inteligencia Artificial Aplicada',
    accentVariant: 'blue',
    heroFocus: 'Domina modelos de lenguaje, diseño de prompts y verificación crítica sin saber programar.',
    deliverableLabel: 'Flujo práctico documentado con IA',
    transferablePrinciple:
      'Las interfaces de IA cambian cada mes; la estructura Contexto + Objetivo + Formato + Verificación Humana permanece vigente en cualquier modelo.',
    tools: [
      {
        name: 'ChatGPT / Claude / Gemini (web)',
        tier: 'Gratuita con límites',
        role: 'Práctica de prompts, síntesis y análisis asistido.',
      },
      {
        name: 'Google Docs / LibreOffice',
        tier: 'Gratuita',
        role: 'Documentación y verificación del proyecto integrador.',
      },
    ],
    templateFilename: 'AULEVORA_AU-AI-101_Plantilla_Prompt_y_Verificacion.md',
    templateTitle: 'Plantilla de Prompt Estructurado y Lista de Verificación',
    templateContent: `# AULEVORA — AU-AI-101 · Plantilla de Prompt y Verificación

## 1. Estructura de Prompt
- **Rol:** [Ej. Tutor de redacción / Analista de organización]
- **Contexto:** [Describe tu situación real sin incluir datos privados sensibles]
- **Objetivo concreto:** [Qué resultado necesitas lograr]
- **Formato de salida:** [Tabla, lista numerada, máximo 5 puntos, etc.]
- **Control anti-alucinación:** "Si no tienes certeza sobre un dato, indícalo explícitamente para que yo lo verifique."

## 2. Lista de Verificación Humana (Obligatoria)
- [ ] ¿Revisé fechas, cifras y nombres en una fuente oficial?
- [ ] ¿Evité compartir contraseñas, datos bancarios o información confidencial?
- [ ] ¿Adapté el resultado a mi propia voz y necesidad real?
`,
  },
  'AU-ED-101': {
    code: 'AU-ED-101',
    disciplineTag: 'Aprendizaje Basado en Evidencia',
    accentVariant: 'blue',
    heroFocus: 'Reemplaza la relectura pasiva por recuperación activa, repaso espaciado y organización realista.',
    deliverableLabel: 'Plan personal de estudio semanal',
    transferablePrinciple:
      'Sin importar la app que uses, recordar activamente (sin mirar tus apuntes) y espaciar los repasos supera consistentemente a releer o subrayar.',
    tools: [
      {
        name: 'Anki (tarjetas de repaso espaciado)',
        tier: 'Gratuita',
        role: 'Práctica de recuperación y calendarios automáticos de repaso (open-source en escritorio/Android).',
      },
      {
        name: 'Notion / Google Calendar',
        tier: 'Gratuita con límites',
        role: 'Planificación semanal por bloques de enfoque.',
        alternative: 'Cuaderno físico y método Cornell en papel (100 % gratuito).',
      },
    ],
    templateFilename: 'AULEVORA_AU-ED-101_Plan_Semanal_Estudio.md',
    templateTitle: 'Plantilla de Plan Semanal y Repaso Espaciado',
    templateContent: `# AULEVORA — AU-ED-101 · Plan Personal de Estudio

## 1. Meta de la semana
- **Tema principal:** [Ej. Módulo 1 de mi curso]
- **Tiempo realista diario:** [Ej. 45 minutos]

## 2. Calendario de Repaso Espaciado
- **Día 1 (Comprensión):** Leer + tomar apuntes propios (Método Cornell).
- **Día 3 (Recuperación 1):** Cerrar apuntes y explicar en voz alta 3 ideas clave.
- **Día 7 (Recuperación 2):** Responder 5 preguntas sin consultar material.
- **Día 14 (Consolidación):** Aplicar el concepto en un ejercicio práctico.
`,
  },
  'AU-DS-101': {
    code: 'AU-DS-101',
    disciplineTag: 'Comunicación y Diseño Visual',
    accentVariant: 'red',
    heroFocus: 'Aprende composición, jerarquía, color y tipografía transferibles a cualquier herramienta de diseño.',
    deliverableLabel: 'Sistema de identidad visual básica',
    transferablePrinciple:
      'Un buen diseño no depende del software: contraste legible, alineación limpia, regla 60-30-10 y máximo dos familias tipográficas funcionan en cualquier plataforma.',
    tools: [
      {
        name: 'Canva',
        tier: 'Gratuita con límites',
        role: 'Creación rápida de piezas digitales y práctica de composición.',
      },
      {
        name: 'Figma (plan Starter)',
        tier: 'Gratuita con límites',
        role: 'Retículas, jerarquía visual y diseño vectorial moderno.',
      },
      {
        name: 'Photopea (editor web)',
        tier: 'Gratuita',
        role: 'Edición de imágenes y exportación sin licencia de pago.',
      },
    ],
    templateFilename: 'AULEVORA_AU-DS-101_Brief_Identidad_Visual.md',
    templateTitle: 'Plantilla de Brief y Sistema de Identidad Visual',
    templateContent: `# AULEVORA — AU-DS-101 · Sistema de Identidad Visual Básica

## 1. Propósito de la pieza o marca
- **Nombre del proyecto:**
- **Mensaje principal en una frase:**
- **Dónde se publicará (formato):** [Ej. 1080×1080 px, 1080×1920 px, PDF]

## 2. Regla Cromática 60 · 30 · 10
- **60 % Fondo / Espacio de respiro:** [#HEX]
- **30 % Color base / Superficie:** [#HEX]
- **10 % Color de acento / Acción:** [#HEX]

## 3. Tipografía (Máximo 2 familias)
- **Títulos:** [Ej. Space Grotesk / Montserrat]
- **Lectura:** [Ej. Inter / Source Sans]
`,
  },
  'AU-MP-101': {
    code: 'AU-MP-101',
    disciplineTag: 'Producción Audiovisual',
    accentVariant: 'red',
    heroFocus: 'Planifica, graba con tu propio dispositivo, cuida audio e iluminación y edita con narrativa clara.',
    deliverableLabel: 'Video digital terminado y exportado',
    transferablePrinciple:
      'El orden de prioridad audiovisual no cambia: guion claro → audio limpio → luz frontal suave → montaje con ritmo.',
    tools: [
      {
        name: 'DaVinci Resolve (versión gratuita)',
        tier: 'Gratuita',
        role: 'Edición profesional, corrección de color y mezcla de audio.',
      },
      {
        name: 'CapCut (escritorio / móvil)',
        tier: 'Gratuita con límites',
        role: 'Montaje ágil y subtítulos para formatos cortos.',
      },
      {
        name: 'Adobe Premiere Pro',
        tier: 'De pago (con alternativa gratuita)',
        role: 'Referencia profesional de edición; todos los conceptos se aplican igual en DaVinci Resolve.',
        alternative: 'DaVinci Resolve (gratuita).',
      },
    ],
    templateFilename: 'AULEVORA_AU-MP-101_Guion_Dos_Columnas.md',
    templateTitle: 'Plantilla de Guion Audiovisual de Dos Columnas',
    templateContent: `# AULEVORA — AU-MP-101 · Guion de Dos Columnas

- **Título del video:**
- **Duración objetivo:** [Ej. 60–90 segundos]
- **Formato:** [9:16 vertical / 16:9 horizontal]

| Escena | Imagen / Plano / Encuadre | Audio / Voz / Música |
| --- | --- | --- |
| 1 (Gancho 0-5s) | Plano medio, luz frontal | Pregunta o problema directo |
| 2 (Desarrollo) | Plano detalle / demostración | Explicación paso a paso |
| 3 (Cierre) | Plano medio + texto en pantalla | Resumen y llamada a la acción |
`,
  },
  'AU-BI-103': {
    code: 'AU-BI-103',
    disciplineTag: 'Estrategia y Crecimiento Digital',
    accentVariant: 'blue',
    heroFocus: 'Construye presencia digital honesta, contenidos con propósito, SEO base y lectura real de métricas.',
    deliverableLabel: 'Estrategia básica de marketing digital',
    transferablePrinciple:
      'Los algoritmos cambian; entender a tu cliente real, comunicar una propuesta de valor clara y medir resultados reales siempre funciona.',
    tools: [
      {
        name: 'Google Search Console y Google Analytics 4',
        tier: 'Gratuita',
        role: 'Medición real de búsquedas orgánicas y comportamiento web.',
      },
      {
        name: 'Meta Business Suite',
        tier: 'Gratuita',
        role: 'Programación y métricas básicas en Facebook e Instagram.',
      },
      {
        name: 'Canva',
        tier: 'Gratuita con límites',
        role: 'Diseño de calendario visual de contenidos.',
      },
    ],
    templateFilename: 'AULEVORA_AU-BI-103_Plan_Marketing_Digital.md',
    templateTitle: 'Plantilla de Plan Básico de Marketing Digital',
    templateContent: `# AULEVORA — AU-BI-103 · Estrategia Básica de Marketing Digital

## 1. Cliente y Propuesta de Valor
- **Público objetivo:** [Quién es, qué problema resuelve]
- **Propuesta de valor en una oración:**

## 2. Pilares de Contenido (3 ejes)
1. Educativo (resuelve dudas reales)
2. Demostrativo (muestra cómo funciona tu producto/servicio)
3. Confianza (preguntas frecuentes, proceso transparente)

## 3. Métricas que SÍ importan
- Alcance / Clics al enlace / Mensajes recibidos / Ventas cerradas.
`,
  },
  'AU-BI-102': {
    code: 'AU-BI-102',
    disciplineTag: 'Emprendimiento y Modelo de Negocio',
    accentVariant: 'blue',
    heroFocus: 'Valida problemas reales, diseña tu Business Model Canvas y calcula precios y punto de equilibrio.',
    deliverableLabel: 'Plan de negocio digital viable',
    transferablePrinciple:
      'Validar la disposición de pago antes de gastar en herramientas caras reduce el riesgo y acelera el aprendizaje real del negocio.',
    tools: [
      {
        name: 'Google Sheets / LibreOffice Calc',
        tier: 'Gratuita',
        role: 'Presupuesto inicial, costos fijos/variables y punto de equilibrio.',
      },
      {
        name: 'Google Forms',
        tier: 'Gratuita',
        role: 'Encuestas breves de validación con clientes potenciales.',
      },
      {
        name: 'WhatsApp Business',
        tier: 'Gratuita',
        role: 'Atención comercial directa y catálogo inicial.',
      },
    ],
    templateFilename: 'AULEVORA_AU-BI-102_Canvas_y_Punto_Equilibrio.md',
    templateTitle: 'Plantilla de Modelo Canvas y Punto de Equilibrio',
    templateContent: `# AULEVORA — AU-BI-102 · Lienzo y Viabilidad Financiera

## 1. Problema y Solución
- **Problema concreto detectado:**
- **Cliente ideal:**
- **Producto o servicio mínimo viable (MVP):**

## 2. Cálculo de Punto de Equilibrio (MXN)
- **Costos fijos mensuales ($):**
- **Costo variable por unidad ($):**
- **Precio de venta ($):**
- **Margen unitario = Precio − Costo variable:**
- **Ventas mínimas al mes = Costos fijos / Margen unitario:**
`,
  },
  'AU-WR-101': {
    code: 'AU-WR-101',
    disciplineTag: 'Escritura Creativa Asistida por IA',
    accentVariant: 'red',
    heroFocus: 'Diseña personajes memorables, mundos coherentes y capítulos sólidos conservando tu voz literaria.',
    deliverableLabel: 'Novela corta o primer manuscrito organizado',
    transferablePrinciple:
      'La IA ayuda a desbloquear ideas y revisar continuidad, pero el conflicto emocional, la estructura y el estilo literario siempre pertenecen al autor.',
    tools: [
      {
        name: 'Google Docs / LibreOffice Writer',
        tier: 'Gratuita',
        role: 'Redacción, control de capítulos y revisión de estilo.',
      },
      {
        name: 'Modelos de lenguaje (ChatGPT / Claude / Gemini)',
        tier: 'Gratuita con límites',
        role: 'Lluvia de ideas, pruebas de conflicto y revisión de continuidad.',
      },
    ],
    templateFilename: 'AULEVORA_AU-WR-101_Ficha_Personaje_y_Escaleta.md',
    templateTitle: 'Plantilla de Ficha de Personaje y Escaleta de Novela',
    templateContent: `# AULEVORA — AU-WR-101 · Biblia Narrativa Inicial

## 1. Premisa en 2 líneas
[Protagonista] desea [meta concreta], pero [conflicto/antagonista] amenaza con [consecuencia].

## 2. Ficha del Protagonista
- **Nombre y edad:**
- **Deseo externo (lo que busca):**
- **Herida o miedo interno:**
- **Voz y forma de hablar:**

## 3. Estructura por Actos
- **Acto I (Detonante):**
- **Acto II (Complicaciones y punto medio):**
- **Acto III (Clímax y desenlace):**
`,
  },
  'AU-AV-101': {
    code: 'AU-AV-101',
    disciplineTag: 'Producción Audiovisual con IA',
    accentVariant: 'red',
    heroFocus: 'Crea guiones, storyboards, personajes consistentes y secuencias de video IA listas para publicar.',
    deliverableLabel: 'Video corto terminado con escenas IA',
    transferablePrinciple:
      'El secreto del video con IA no es generar una toma eterna, sino planear planos cortos (3–5 s) con ficha visual fija y ensamblarlos con buen sonido.',
    tools: [
      {
        name: 'Generadores de imagen y video con IA (planes gratuitos)',
        tier: 'Gratuita con límites',
        role: 'Creación de referencias visuales de personaje, escenarios y clips cortos.',
      },
      {
        name: 'DaVinci Resolve / CapCut',
        tier: 'Gratuita con límites',
        role: 'Montaje final, música, narración, subtítulos y exportación 9:16 o 16:9.',
      },
    ],
    templateFilename: 'AULEVORA_AU-AV-101_Storyboard_Continuidad_IA.md',
    templateTitle: 'Plantilla de Storyboard y Continuidad Visual para IA',
    templateContent: `# AULEVORA — AU-AV-101 · Storyboard y Ficha de Continuidad

## 1. Anclas Visuales Fijas (Repetir en cada prompt)
- **Personaje:** [Edad, rasgos, peinado, vestuario exacto]
- **Estilo visual:** [Ej. Cinematográfico realista, iluminación azul y roja suave]
- **Relación de aspecto:** [9:16 vertical / 16:9 horizontal]

## 2. Secuencia de Planos Cortos (3–5 segundos)
| Plano | Acción + Movimiento de cámara | Iluminación / Entorno | Audio / Subtítulo |
| --- | --- | --- | --- |
| 1 | Plano general, paneo lento | Interior nocturno | Narración apertura |
| 2 | Plano medio, cámara fija | Misma luz y vestuario | Idea principal |
| 3 | Primer plano, zoom suave | Mismo estilo visual | Cierre visual |
`,
  },
};

export function getProgramProfile(code: string): ProgramProfile | null {
  const upper = code.trim().toUpperCase();
  const normalized = upper.startsWith('NX-') ? `AU-${upper.slice(3)}` : upper;
  return PROGRAM_PROFILES[normalized] ?? null;
}

export function downloadProgramTemplate(profile: ProgramProfile): void {
  const blob = new Blob([profile.templateContent], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = profile.templateFilename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
