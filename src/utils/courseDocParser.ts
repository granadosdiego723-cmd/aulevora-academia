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
  const usedIds = new Set<string>();

  const claimByKeywordOrNum = (regex: RegExp, fallbackNum?: number): ParsedDocSection | undefined => {
    const byKeyword = sections.find((s) => !usedIds.has(s.id) && regex.test(s.heading));
    if (byKeyword) {
      usedIds.add(byKeyword.id);
      return byKeyword;
    }
    if (typeof fallbackNum === 'number') {
      const byNum = sections.find((s) => !usedIds.has(s.id) && s.number === fallbackNum);
      if (byNum) {
        usedIds.add(byNum.id);
        return byNum;
      }
    }
    return undefined;
  };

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
      source: claimByKeywordOrNum(/presentaci[oó]n/i, 2),
    },
    {
      key: 'descripcion',
      studentOrder: 2,
      label: '2. Descripción',
      shortLabel: 'Descripción',
      source: claimByKeywordOrNum(/descripci[oó]n/i, 3),
    },
    {
      key: 'objetivo',
      studentOrder: 3,
      label: '3. Objetivo general',
      shortLabel: 'Objetivo general',
      source: claimByKeywordOrNum(/objetivo general/i, 5),
    },
    {
      key: 'resultados',
      studentOrder: 4,
      label: '4. Resultados de aprendizaje',
      shortLabel: 'Resultados',
      source: claimByKeywordOrNum(/resultados de aprendizaje/i, 6),
    },
    {
      key: 'perfil_ingreso',
      studentOrder: 5,
      label: '5. Perfil de ingreso',
      shortLabel: 'Perfil de ingreso',
      source: claimByKeywordOrNum(/perfil de ingreso/i, 7),
    },
    {
      key: 'requisitos',
      studentOrder: 6,
      label: '6. Requisitos mínimos y herramientas',
      shortLabel: 'Requisitos',
      source: claimByKeywordOrNum(/requisitos/i, 9),
    },
    {
      key: 'programa',
      studentOrder: 7,
      label: '7. Programa de seis módulos',
      shortLabel: 'Programa (6 módulos)',
      source: claimByKeywordOrNum(/mapa curricular/i, 10),
    },
    {
      key: 'evaluacion',
      studentOrder: 8,
      label: '8. Sistema de evaluación',
      shortLabel: 'Evaluación',
      source: claimByKeywordOrNum(/sistema de evaluaci[oó]n/i, 11),
    },
    {
      key: 'competencias',
      studentOrder: 9,
      label: '9. Competencias que desarrollarás',
      shortLabel: 'Competencias',
      source: claimByKeywordOrNum(/competencias/i, 12),
    },
  ];

  return mapping
    .filter((item): item is typeof item & { source: ParsedDocSection } => Boolean(item.source))
    .map((item, idx) => ({
      key: item.key,
      studentOrder: idx + 1,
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
  const usedIds = new Set<string>();
  const findSec = (regex: RegExp, fallbackNum: number) => {
    const byKeyword = sections.find((s) => !usedIds.has(s.id) && regex.test(s.heading));
    if (byKeyword) {
      usedIds.add(byKeyword.id);
      return byKeyword;
    }
    const byNum = sections.find((s) => !usedIds.has(s.id) && s.number === fallbackNum);
    if (byNum) {
      usedIds.add(byNum.id);
      return byNum;
    }
    return undefined;
  };

  const diagnostic = findSec(/diagn[oó]stic/i, 1);
  const finalExam = findSec(/examen final/i, 4);

  const out: StudentEvaluationSection[] = [];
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
