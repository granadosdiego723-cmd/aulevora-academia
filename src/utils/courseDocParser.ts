export interface ParsedDocSection {
  id: string;
  number: number | null;
  heading: string;
  markdown: string;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 64);
}

/**
 * Splits a Markdown document into its H2 (`## `) sections without modifying any content.
 */
export function parseH2Sections(markdown: string): ParsedDocSection[] {
  const lines = markdown.split(/\r?\n/);
  const sections: ParsedDocSection[] = [];
  let inFence = false;
  let currentHeading: string | null = null;
  let currentLines: string[] = [];

  const flush = () => {
    if (!currentHeading) return;
    const body = currentLines.join('\n').trim();
    if (body.length < 15) return;
    const numMatch = currentHeading.match(/^(?:Parte\s+|Secci[oó]n\s+)?(\d+)[\.:]/i);
    sections.push({
      id: slugify(currentHeading) || `sec-${sections.length + 1}`,
      number: numMatch ? Number(numMatch[1]) : null,
      heading: currentHeading,
      markdown: body,
    });
  };

  for (const line of lines) {
    if (/^\s*```/.test(line)) inFence = !inFence;
    const h2 = !inFence ? line.match(/^##\s+(.+)$/) : null;
    if (h2) {
      flush();
      currentHeading = h2[1].trim();
      currentLines = [];
    } else if (currentHeading !== null) {
      currentLines.push(line);
    }
  }
  flush();

  return sections;
}

export interface StudentManualSection {
  key:
    | 'presentacion'
    | 'descripcion'
    | 'objetivo'
    | 'resultados'
    | 'perfil_ingreso'
    | 'requisitos'
    | 'programa'
    | 'evaluacion'
    | 'competencias';
  studentOrder: number;
  label: string;
  shortLabel: string;
  markdown: string;
}

/**
 * Maps the unmodified `00_MANUAL_GENERAL.md` into ONLY the student-facing sections
 * (omitting internal ficha técnica, justificación académica, perfil de egreso,
 * manual tracking sheet, and internal academic summary — which remain intact in NEXUS ADMIN).
 */
export function extractStudentManualSections(manualMarkdown: string): StudentManualSection[] {
  const sections = parseH2Sections(manualMarkdown);

  const findByNumOrKeyword = (num: number, regex: RegExp): ParsedDocSection | undefined =>
    sections.find((s) => s.number === num) || sections.find((s) => regex.test(s.heading));

  const mapping: Array<{
    key: StudentManualSection['key'];
    studentOrder: number;
    label: string;
    shortLabel: string;
    source: ParsedDocSection | undefined;
  }> = [
    {
      key: 'presentacion',
      studentOrder: 1,
      label: '1. Presentación del curso',
      shortLabel: 'Presentación',
      source: findByNumOrKeyword(2, /presentaci[oó]n/i),
    },
    {
      key: 'descripcion',
      studentOrder: 2,
      label: '2. Descripción',
      shortLabel: 'Descripción',
      source: findByNumOrKeyword(3, /descripci[oó]n/i),
    },
    {
      key: 'objetivo',
      studentOrder: 3,
      label: '3. Objetivo general',
      shortLabel: 'Objetivo general',
      source: findByNumOrKeyword(5, /objetivo general/i),
    },
    {
      key: 'resultados',
      studentOrder: 4,
      label: '4. Resultados de aprendizaje',
      shortLabel: 'Resultados',
      source: findByNumOrKeyword(6, /resultados de aprendizaje/i),
    },
    {
      key: 'perfil_ingreso',
      studentOrder: 5,
      label: '5. Perfil de ingreso',
      shortLabel: 'Perfil de ingreso',
      source: findByNumOrKeyword(7, /perfil de ingreso/i),
    },
    {
      key: 'requisitos',
      studentOrder: 6,
      label: '6. Requisitos técnicos',
      shortLabel: 'Requisitos',
      source: findByNumOrKeyword(9, /requisitos t[eé]cnicos/i),
    },
    {
      key: 'programa',
      studentOrder: 7,
      label: '7. Programa de seis módulos',
      shortLabel: 'Programa (6 módulos)',
      source: findByNumOrKeyword(10, /mapa curricular/i),
    },
    {
      key: 'evaluacion',
      studentOrder: 8,
      label: '8. Sistema de evaluación',
      shortLabel: 'Evaluación',
      source: findByNumOrKeyword(11, /sistema de evaluaci[oó]n/i),
    },
    {
      key: 'competencias',
      studentOrder: 9,
      label: '9. Competencias que desarrollarás',
      shortLabel: 'Competencias',
      source: findByNumOrKeyword(12, /competencias/i),
    },
  ];

  return mapping
    .filter((item): item is typeof item & { source: ParsedDocSection } => Boolean(item.source))
    .map((item) => ({
      key: item.key,
      studentOrder: item.studentOrder,
      label: item.label,
      shortLabel: item.shortLabel,
      markdown: item.source.markdown,
    }));
}

export interface StudentEvaluationSection {
  key: 'proyecto' | 'diagnostico' | 'examen_final';
  badge: string;
  label: string;
  markdown: string;
}

/**
 * Extracts student-facing project & assessment sections from `07_EVALUACIONES_Y_PROYECTO.md`,
 * keeping the teacher answer key and internal rubric reserved for NEXUS ADMIN.
 */
export function extractStudentEvaluationSections(evalMarkdown: string): StudentEvaluationSection[] {
  const sections = parseH2Sections(evalMarkdown);
  const findSec = (num: number, regex: RegExp) =>
    sections.find((s) => s.number === num) || sections.find((s) => regex.test(s.heading));

  const project = findSec(2, /pr[aá]ctica integradora|proyecto integrador/i);
  const diagnostic = findSec(1, /diagn[oó]stico/i);
  const finalExam = findSec(4, /examen final/i);

  const out: StudentEvaluationSection[] = [];
  if (project) {
    out.push({
      key: 'proyecto',
      badge: 'Práctica opcional',
      label: 'Actividad práctica integradora (opcional)',
      markdown: project.markdown,
    });
  }
  if (diagnostic) {
    out.push({
      key: 'diagnostico',
      badge: 'Autoevaluación inicial',
      label: 'Examen diagnóstico (10 preguntas)',
      markdown: diagnostic.markdown,
    });
  }
  if (finalExam) {
    out.push({
      key: 'examen_final',
      badge: 'Evaluación final',
      label: 'Examen final integrador (20 preguntas)',
      markdown: finalExam.markdown,
    });
  }
  return out;
}
