/**
 * Distinctive academic identity and verified current tooling (2026) for each of the
 * 9 official AULEVORA programs (AU-*), with a real printable/saveable PDF Tools Guide.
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
        name: 'ChatGPT (versión web)',
        tier: 'Gratuita con límites',
        role: 'Redacción asistida, práctica de prompts estructurados y análisis de textos.',
      },
      {
        name: 'Claude / Google Gemini',
        tier: 'Gratuita con límites',
        role: 'Comparación de respuestas entre distintos modelos de lenguaje y síntesis de documentos.',
      },
      {
        name: 'Google Docs / LibreOffice Writer',
        tier: 'Gratuita',
        role: 'Organización, verificación y preparación para la evaluación final.',
      },
    ],
  },
  'AU-NV-101': {
    code: 'AU-NV-101',
    disciplineTag: 'Micro-Novelas Fotorrealistas con IA',
    accentVariant: 'blue',
    heroFocus: 'Crea miniseries verticales fotorrealistas costumbristas/surrealistas con rostros estables, voces regionales y estructura Parte 1 / Parte 2.',
    deliverableLabel: 'Miniserie vertical episódica lista para publicar',
    transferablePrinciple:
      'La retención episódica nace del contraste entre entorno cotidiano realista y conflicto absurdo, sostenido con vestuario ancla, planos individuales para lip-sync y cortes J/L.',
    tools: [
      {
        name: 'ChatGPT / Gemini',
        tier: 'Gratuita con límites',
        role: 'Biblia de serie, escaleta de 4 tiempos y diálogos locales naturales.',
      },
      {
        name: 'Runway Gen-4 References / generadores con semilla',
        tier: 'Gratuita con límites',
        role: 'Character Sheets consistentes, vestuario ancla e iluminación fotorrealista 9:16.',
      },
      {
        name: 'ElevenLabs / voz propia (Speech-to-Speech)',
        tier: 'Gratuita con límites',
        role: 'Voces fijas regionales, actuación híbrida STS y lip-sync limpio.',
      },
      {
        name: 'DaVinci Resolve / Audacity / CapCut',
        tier: 'Gratuita',
        role: 'Cortes J/L, capas ambientales/foley, mezcla -14 LUFS y subtítulos en zona segura.',
      },
    ],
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
        role: 'Creación práctica de piezas gráficas, publicaciones y presentaciones.',
      },
      {
        name: 'Figma (plan Starter)',
        tier: 'Gratuita con límites',
        role: 'Retículas, jerarquía visual, diseño vectorial y sistemas de identidad.',
      },
      {
        name: 'Photopea (editor web)',
        tier: 'Gratuita',
        role: 'Edición de imágenes y exportación en PNG, JPG y PDF sin licencia de pago.',
      },
      {
        name: 'Google Fonts',
        tier: 'Gratuita',
        role: 'Selección de familias tipográficas legibles y libres de licencia.',
      },
    ],
  },
  'AU-EV-101': {
    code: 'AU-EV-101',
    disciplineTag: 'Fotografía Digital y Revelado',
    accentVariant: 'blue',
    heroFocus:
      'Domina el modo manual, el Triángulo de Exposición, la luz natural y LED, la composición óptica, el revelado RAW y la curaduría de portafolio con cámara o celular en modo Pro.',
    deliverableLabel: 'Miniserie fotográfica curada (5–8 imágenes) revelada en RAW y lista para web/impresión',
    transferablePrinciple:
      'El equipo no hace la fotografía: controlar la luz, la exposición y la intención compositiva antes del disparo produce imágenes profesionales tanto en cámara mirrorless/DSLR como en celular en modo Pro/RAW.',
    tools: [
      {
        name: 'Cámara mirrorless/DSLR o Celular en modo Pro/RAW',
        tier: 'Gratuita',
        role: 'Control manual de apertura, obturación, ISO, balance de blancos en Kelvin y captura RAW/DNG.',
      },
      {
        name: 'Darktable',
        tier: 'Gratuita',
        role: 'Revelado RAW no destructivo, curvas, HSL, reducción de ruido, metadatos y exportación sRGB/impresión en computadora.',
      },
      {
        name: 'Adobe Lightroom / Lightroom Mobile',
        tier: 'De pago (con alternativa gratuita)',
        role: 'Catálogo, culling, revelado RAW profesional, máscaras locales y presets de exportación.',
        alternative: 'Darktable (escritorio 100 % gratuito) o RawTherapee.',
      },
      {
        name: 'Snapseed',
        tier: 'Gratuita',
        role: 'Revelado móvil de archivos DNG/RAW, curvas tonales, balance de blancos y ajuste selectivo sin suscripción.',
      },
    ],
  },
  'AU-SA-101': {
    code: 'AU-SA-101',
    disciplineTag: 'Series Animadas y Narrativa Episódica',
    accentVariant: 'red',
    heroFocus:
      'Crea micro-series animadas verticales por capítulos (tipo frutinovelas): personajes fijos, cliffhangers, voces expresivas y lip-sync.',
    deliverableLabel: 'Mini-temporada vertical de capítulos animados',
    transferablePrinciple:
      'El éxito de una serie corta depende de personajes contrastados, continuidad entre capítulos, voces distintas y claridad de audio antes que de efectos complejos.',
    tools: [
      {
        name: 'ChatGPT / Gemini',
        tier: 'Gratuita con límites',
        role: 'Biblia de temporada, escaleta de 6 capítulos y guiones cortos con acotaciones.',
      },
      {
        name: 'Generadores de imagen IA',
        tier: 'Gratuita con límites',
        role: 'Hojas de personaje (turnaround), expresiones clave y locaciones fijas.',
      },
      {
        name: 'ElevenLabs / voz propia',
        tier: 'Gratuita con límites',
        role: 'Casting vocal contrastado y líneas numeradas por episodio.',
      },
      {
        name: 'CapCut / DaVinci Resolve',
        tier: 'Gratuita con límites',
        role: 'Montaje seriado, zoom dramático, subtítulos por personaje y cortinillas.',
      },
    ],
  },
  'AU-AC-101': {
    code: 'AU-AC-101',
    disciplineTag: 'Stop Motion e IA Híbrida',
    accentVariant: 'red',
    heroFocus:
      'Dirige cine stop motion táctil al estilo de Wildwood (LAIKA) combinando captura física a 12 fps con IA para previsualización, prototipado 3D, borrado de rigs y foley.',
    deliverableLabel: 'Microcorto Stop Motion híbrido (30–60 s) + Making-Of de estudio',
    transferablePrinciple:
      'La IA en stop motion potencia la preproducción, el prototipado 3D y la limpieza de rigs sin sustituir jamás la textura artesanal, la cadencia on twos (12 fps) ni la actuación física cuadro a cuadro.',
    tools: [
      {
        name: 'Dragonframe 5 / Stop Motion Studio Pro',
        tier: 'De pago (con alternativa gratuita)',
        role: 'Captura cuadro a cuadro con onion skinning, control manual anti-flicker, guías de arcos y Dope Sheet.',
        alternative: 'Stop Motion Studio (versión gratuita en móvil) o qStopMotion',
      },
      {
        name: 'IA Generativa 2D/3D (Meshy / Tripo3D) + Blender',
        tier: 'Gratuita con límites',
        role: 'Turnarounds táctiles, biblias visuales sin aspecto plástico y prototipado 3D de cabezas y caras de reemplazo.',
        alternative: 'Blender (100 % gratuito y código abierto)',
      },
      {
        name: 'DaVinci Resolve + Meta SAM 2 / Inpainting',
        tier: 'Gratuita con límites',
        role: 'Borrado de rigs con Clean Plate, composición práctico-digital, cuantización a 12 fps y grano fílmico unificador.',
        alternative: 'DaVinci Resolve Free + Blender Compositor',
      },
      {
        name: 'Foley Casero + SFX con IA (-16/-14 LUFS)',
        tier: 'Gratuita',
        role: 'Grabación de texturas físicas reales combinadas con atmósferas sonoras generativas y mezcla profesional.',
      },
    ],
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
        role: 'Edición profesional en línea de tiempo, corrección de color y mezcla de audio.',
      },
      {
        name: 'CapCut (escritorio / móvil)',
        tier: 'Gratuita con límites',
        role: 'Montaje ágil, subtítulos y adaptación a formatos verticales y horizontales.',
      },
      {
        name: 'Audacity',
        tier: 'Gratuita',
        role: 'Limpieza básica de ruido y nivelación de voz (open-source).',
      },
      {
        name: 'Adobe Premiere Pro',
        tier: 'De pago (con alternativa gratuita)',
        role: 'Referencia de industria; todos los principios del curso aplican igual en DaVinci Resolve.',
        alternative: 'DaVinci Resolve (gratuita).',
      },
    ],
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
        name: 'Google Search Console',
        tier: 'Gratuita',
        role: 'Diagnóstico de búsquedas orgánicas, indexación y palabras clave reales.',
      },
      {
        name: 'Google Analytics 4 (GA4)',
        tier: 'Gratuita',
        role: 'Medición de visitas, fuentes de tráfico y acciones de usuarios.',
      },
      {
        name: 'Meta Business Suite',
        tier: 'Gratuita',
        role: 'Programación de contenidos y análisis de alcance e interacción en Facebook e Instagram.',
      },
      {
        name: 'Canva',
        tier: 'Gratuita con límites',
        role: 'Creación de piezas visuales para campañas orgánicas y calendarios editoriales.',
      },
    ],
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
        role: 'Presupuesto inicial, costos fijos/variables, márgenes y punto de equilibrio.',
      },
      {
        name: 'Google Forms',
        tier: 'Gratuita',
        role: 'Encuestas de descubrimiento y validación de hipótesis con clientes potenciales.',
      },
      {
        name: 'WhatsApp Business',
        tier: 'Gratuita',
        role: 'Atención comercial directa, mensajes rápidos y catálogo inicial.',
      },
      {
        name: 'Canva',
        tier: 'Gratuita con límites',
        role: 'Diseño del Business Model Canvas y presentación del proyecto emprendedor.',
      },
    ],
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
        role: 'Redacción principal, organización de capítulos y exportación del manuscrito.',
      },
      {
        name: 'ChatGPT / Claude / Gemini',
        tier: 'Gratuita con límites',
        role: 'Exploración de premisas, alternativas de escenas y revisión de coherencia narrativa.',
      },
      {
        name: 'LanguageTool (versión web)',
        tier: 'Gratuita con límites',
        role: 'Apoyo en ortografía, puntuación y corrección de estilo en español.',
      },
    ],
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
        name: 'Generadores de imagen IA (planes gratuitos)',
        tier: 'Gratuita con límites',
        role: 'Creación de fichas visuales de personajes, escenarios y storyboards consistentes.',
      },
      {
        name: 'Generadores de video IA (planes gratuitos)',
        tier: 'Gratuita con límites',
        role: 'Generación de clips cortos (3–5 segundos) con control de cámara e iluminación.',
      },
      {
        name: 'DaVinci Resolve / CapCut',
        tier: 'Gratuita con límites',
        role: 'Montaje final, música, narración, subtítulos y exportación en 9:16 o 16:9.',
      },
    ],
  },
  'AU-LR-101': {
    code: 'AU-LR-101',
    disciplineTag: 'Humanidades, Literatura y Creatividad Digital',
    accentVariant: 'blue',
    heroFocus: 'Domina lectura crítica, análisis literario, géneros creativos y académicos, asistencia ética con IA y producción editorial digital.',
    deliverableLabel: 'Portafolio de escritura, reseña literaria o publicación digital PDF',
    transferablePrinciple:
      'La IA apoya la ideación y el diagnóstico estilístico, pero la lectura directa, el rigor documental y la voz literaria siempre pertenecen al autor humano.',
    tools: [
      {
        name: 'Diccionario panhispánico de dudas (RAE) y FundéuRAE',
        tier: 'Gratuita',
        role: 'Consulta normativa oficial de ortografía, puntuación, concordancia y ortotipografía del español.',
      },
      {
        name: 'Zotero / Biblioteca Virtual Miguel de Cervantes',
        tier: 'Gratuita',
        role: 'Lectura de obras primarias, gestión de fuentes verificadas y generación consistente de citas en formato APA 7.ª edición.',
      },
      {
        name: 'ChatGPT / Claude / Google Gemini',
        tier: 'Gratuita con límites',
        role: 'Lluvia de ideas, comparación de esquemas, diálogo analítico sobre textos ya leídos y diagnóstico de estilo con restricciones.',
      },
      {
        name: 'LibreOffice Writer / Google Docs / LanguageTool',
        tier: 'Gratuita con límites',
        role: 'Redacción limpia, revisión por capas, maquetación editorial con estilos y exportación de publicaciones en PDF.',
      },
    ],
  },
  'AU-TK-101': {
    code: 'AU-TK-101',
    disciplineTag: 'Creatividad Digital, IA y Economía de Creadores',
    accentVariant: 'red',
    heroFocus: 'Domina formatos para TikTok, consistencia visual con IA, TikTok Studio y estrategias verificadas de monetización 2027 en México.',
    deliverableLabel: 'Serie digital, plan TikTok Studio o estrategia de monetización 2027',
    transferablePrinciple:
      'La consistencia narrativa, la lectura rigurosa de retención en TikTok Studio y la diversificación de ingresos superan cualquier truco pasajero o promesa de viralidad.',
    tools: [
      {
        name: 'TikTok Studio / Creative Center / Creator Academy',
        tier: 'Gratuita',
        role: 'Gestión de publicaciones, programación, analítica de retención, detección de tendencias y requisitos oficiales vigentes.',
      },
      {
        name: 'ChatGPT / Claude / Google Gemini',
        tier: 'Gratuita con límites',
        role: 'Ideación de ganchos, desarrollo iterativo de guiones en tabla y apoyo editorial con verificación humana.',
      },
      {
        name: 'Generadores de imagen y video IA (capas gratuitas)',
        tier: 'Gratuita con límites',
        role: 'Creación consistente de personajes digitales, escenarios 9:16 y animaciones sutiles con transparencia AIGC.',
      },
      {
        name: 'DaVinci Resolve / Audacity / CapCut',
        tier: 'Gratuita con límites',
        role: 'Edición vertical 1080 × 1920, mezcla de voz y licencias musicales comerciales, subtítulos accesibles y exportación MP4.',
      },
    ],
  },
};

export function getProgramProfile(code: string): ProgramProfile | null {
  const upper = code.trim().toUpperCase();
  const normalized = upper.startsWith('NX-') ? `AU-${upper.slice(3)}` : upper;
  return PROGRAM_PROFILES[normalized] ?? null;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Generates a clean, printable/saveable PDF document ("Guardar como PDF") containing
 * the verified tools guide for a specific AULEVORA course. Zero extra dependencies.
 */
export function openToolsGuidePdf(profile: ProgramProfile, courseTitle: string): void {
  const rowsHtml = profile.tools
    .map(
      (tool) => `
      <tr>
        <td style="padding:10px 12px;border:1px solid #cbd5e1;font-weight:600;color:#0f172a;">${escapeHtml(tool.name)}</td>
        <td style="padding:10px 12px;border:1px solid #cbd5e1;color:#1d4ed8;font-weight:600;white-space:nowrap;">${escapeHtml(tool.tier)}</td>
        <td style="padding:10px 12px;border:1px solid #cbd5e1;color:#334155;">
          ${escapeHtml(tool.role)}
          ${
            tool.alternative
              ? `<div style="margin-top:4px;font-size:12px;color:#0f172a;"><strong>Alternativa gratuita:</strong> ${escapeHtml(tool.alternative)}</div>`
              : ''
          }
        </td>
      </tr>`
    )
    .join('');

  const html = `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <title>AULEVORA — Herramientas ${escapeHtml(profile.code)}</title>
    <style>
      @page { margin: 18mm; }
      body { font-family: Inter, system-ui, -apple-system, sans-serif; color: #0f172a; background: #ffffff; margin: 0; padding: 24px; line-height: 1.5; }
      .header { border-bottom: 3px solid #2563eb; padding-bottom: 14px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; }
      .brand { font-size: 13px; font-weight: 700; letter-spacing: 0.14em; color: #2563eb; text-transform: uppercase; }
      .code { display: inline-block; margin-top: 6px; padding: 3px 10px; border-radius: 6px; background: #fee2e2; color: #b91c1c; font-weight: 700; font-size: 12px; }
      h1 { margin: 8px 0 4px; font-size: 22px; color: #0f172a; }
      .sub { margin: 0; font-size: 13px; color: #475569; }
      .callout { background: #f8fafc; border-left: 4px solid #2563eb; padding: 12px 14px; margin: 18px 0; font-size: 13px; color: #1e293b; }
      table { width: 100%; border-collapse: collapse; margin-top: 14px; font-size: 13px; }
      th { background: #0f172a; color: #ffffff; text-align: left; padding: 10px 12px; border: 1px solid #0f172a; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; }
      .footer { margin-top: 28px; padding-top: 12px; border-top: 1px solid #cbd5e1; font-size: 11px; color: #64748b; display: flex; justify-content: space-between; gap: 12px; }
      .no-print { margin-bottom: 16px; display: flex; gap: 10px; }
      .btn { padding: 8px 16px; border-radius: 8px; border: none; background: #2563eb; color: #ffffff; font-weight: 600; font-size: 13px; cursor: pointer; }
      @media print { .no-print { display: none; } body { padding: 0; } }
    </style>
  </head>
  <body>
    <div class="no-print">
      <button class="btn" onclick="window.print()">Guardar / Imprimir PDF</button>
    </div>
    <div class="header">
      <div>
        <div class="brand">AULEVORA — ACADEMIA DIGITAL · GUÍA DE HERRAMIENTAS</div>
        <h1>${escapeHtml(courseTitle)}</h1>
        <p class="sub">${escapeHtml(profile.disciplineTag)} · Modalidad 100 % Asíncrona · Enfoque práctico: ${escapeHtml(profile.deliverableLabel)}</p>
      </div>
      <div class="code">${escapeHtml(profile.code)}</div>
    </div>
    <div class="callout">
      <strong>Principio transferible:</strong> ${escapeHtml(profile.transferablePrinciple)}
    </div>
    <h2 style="font-size:15px;margin:18px 0 6px;color:#0f172a;">Herramientas recomendadas para este programa</h2>
    <table>
      <thead>
        <tr>
          <th style="width:26%;">Herramienta</th>
          <th style="width:22%;">Acceso</th>
          <th>Uso dentro del programa</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>
    <div class="footer">
      <span>AULEVORA — Aprende. Crea. Transforma. · WhatsApp oficial: +52 220 469 8077</span>
      <span>Precio individual: $250 MXN · Formación continua 100 % asíncrona</span>
    </div>
    <script>
      window.addEventListener('load', function () {
        setTimeout(function () { window.print(); }, 250);
      });
    </script>
  </body>
</html>`;

  const printWin = window.open('', '_blank', 'width=920,height=740');
  if (printWin) {
    printWin.document.open();
    printWin.document.write(html);
    printWin.document.close();
  } else {
    // Graceful fallback if browser blocks popups: open via Blob URL
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    window.location.href = url;
  }
}
