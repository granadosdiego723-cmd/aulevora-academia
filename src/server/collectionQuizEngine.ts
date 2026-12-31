import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const COLLECTION_ROOT = path.resolve(__dirname, '../../docs/primera-coleccion');

export const ORDERED_COURSE_CODES = [
  'NX-AI-101',
  'NX-NV-101',
  'NX-DS-101',
  'NX-MP-101',
  'NX-BI-103',
  'NX-BI-102',
  'NX-WR-101',
  'NX-AV-101',
  'NX-TK-101',
  'NX-LR-101',
  'NX-EV-101',
  'NX-SA-101',
  'NX-AC-101',
] as const;

export type CollectionCourseCode = (typeof ORDERED_COURSE_CODES)[number];

export const ALLOWED_DOC_KEYS = [
  '00_MANUAL_GENERAL',
  '01_MODULO_1',
  '02_MODULO_2',
  '03_MODULO_3',
  '04_MODULO_4',
  '05_MODULO_5',
  '06_MODULO_6',
  '07_EVALUACIONES_Y_PROYECTO',
  '08_GLOSARIO_Y_BIBLIOGRAFIA',
] as const;

export type CollectionDocKey = (typeof ALLOWED_DOC_KEYS)[number];

export const ALLOWED_QUIZ_IDS = [
  '01_MODULO_1',
  '02_MODULO_2',
  '03_MODULO_3',
  '04_MODULO_4',
  '05_MODULO_5',
  '06_MODULO_6',
  'EXAMEN_FINAL',
] as const;

export type CollectionQuizId = (typeof ALLOWED_QUIZ_IDS)[number];

export type QuizOptionLetter = 'A' | 'B' | 'C' | 'D';

export const COLLECTION_TO_CATALOG_ID: Record<CollectionCourseCode, string> = {
  'NX-AI-101': 'ai-intro-ia-cero',
  'NX-NV-101': 'med-micro-novelas-ia',
  'NX-DS-101': 'des-intro-diseno-grafico',
  'NX-MP-101': 'med-edicion-principiantes',
  'NX-BI-103': 'biz-marketing-principiantes',
  'NX-BI-102': 'biz-emprendimiento-digital',
  'NX-WR-101': 'med-novelas-con-ia',
  'NX-AV-101': 'med-videos-ia-cero',
  'NX-TK-101': 'ai-tiktok-ia',
  'NX-LR-101': 'lit-literatura-redaccion-ia',
  'NX-EV-101': 'med-fotografia-digital',
  'NX-SA-101': 'med-series-animadas-ia',
  'NX-AC-101': 'med-stop-motion-ia',
};

export const COURSE_MODULE_COUNTS: Record<CollectionCourseCode, number> = {
  'NX-AI-101': 6,
  'NX-NV-101': 6,
  'NX-DS-101': 6,
  'NX-MP-101': 6,
  'NX-BI-103': 6,
  'NX-BI-102': 6,
  'NX-WR-101': 6,
  'NX-AV-101': 6,
  'NX-TK-101': 6,
  'NX-LR-101': 6,
  'NX-EV-101': 6,
  'NX-SA-101': 6,
  'NX-AC-101': 6,
};

export const OFFICIAL_AU_CODES: Record<CollectionCourseCode, string> = {
  'NX-AI-101': 'AU-AI-101',
  'NX-NV-101': 'AU-NV-101',
  'NX-DS-101': 'AU-DS-101',
  'NX-MP-101': 'AU-MP-101',
  'NX-BI-103': 'AU-BI-103',
  'NX-BI-102': 'AU-BI-102',
  'NX-WR-101': 'AU-WR-101',
  'NX-AV-101': 'AU-AV-101',
  'NX-TK-101': 'AU-TK-101',
  'NX-LR-101': 'AU-LR-101',
  'NX-EV-101': 'AU-EV-101',
  'NX-SA-101': 'AU-SA-101',
  'NX-AC-101': 'AU-AC-101',
};

export function getExpectedQuizQuestionCount(
  courseCode: CollectionCourseCode,
  quizId: CollectionQuizId
): number {
  if (quizId === 'EXAMEN_FINAL') return 20;
  if (courseCode === 'NX-NV-101') return 5;
  return 10;
}

export function resolveInternalCourseCode(raw: string): CollectionCourseCode | null {
  const upper = raw.trim().toUpperCase();
  const mapped = upper.startsWith('AU-') ? `NX-${upper.slice(3)}` : upper;
  return isAllowedCourseCode(mapped) ? mapped : null;
}

export function isAllowedCourseCode(value: string): value is CollectionCourseCode {
  return (ORDERED_COURSE_CODES as readonly string[]).includes(value);
}

export function isAllowedDocKey(value: string): value is CollectionDocKey {
  return (ALLOWED_DOC_KEYS as readonly string[]).includes(value);
}

export function isAllowedQuizId(value: string): value is CollectionQuizId {
  return (ALLOWED_QUIZ_IDS as readonly string[]).includes(value);
}

export function isQuizOptionLetter(value: unknown): value is QuizOptionLetter {
  return value === 'A' || value === 'B' || value === 'C' || value === 'D';
}

/**
 * Removes inline answer-key paragraphs, bullet lists, and blockquotes inside
 * an assessment block so public/student responses NEVER expose answer keys.
 */
function stripInlineAnswerBlocks(sectionMarkdown: string): string {
  const lines = sectionMarkdown.split(/\r?\n/);
  const output: string[] = [];
  let skippingAnswerBlock = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Stop skipping when a new question heading, numbered question, or horizontal rule begins
    if (
      skippingAnswerBlock &&
      (/^#{2,4}\s+/.test(trimmed) ||
        /^\*\*\d+\.\s+/.test(trimmed) ||
        /^\d+\.\s+/.test(trimmed) ||
        /^---\s*$/.test(trimmed))
    ) {
      skippingAnswerBlock = false;
    }

    // Detect start of any inline answer/explanation/justification block
    if (
      /^(?:>\s*)?(?:[-*]\s*)?(?:\*\*|\*)?respuesta correcta\s*:?/i.test(trimmed) ||
      /^(?:>\s*)?(?:[-*]\s*)?(?:\*\*|\*)?(?:explicaci[oó]n de por qu[eé]|por qu[eé] es correcta|por qu[eé] son incorrectas|justificaci[oó]n\s*:|m[oó]dulo al que corresponde|errores de las opciones|distractores)/i.test(
        trimmed
      )
    ) {
      skippingAnswerBlock = true;
      continue;
    }

    if (skippingAnswerBlock) {
      // Blank line ends single-paragraph answer block ONLY if next non-empty line is a new question/option
      if (trimmed === '') {
        let nextIdx = i + 1;
        while (nextIdx < lines.length && lines[nextIdx].trim() === '') nextIdx++;
        const nextTrimmed = (lines[nextIdx] || '').trim();
        if (
          !nextTrimmed ||
          /^#{2,4}\s+/.test(nextTrimmed) ||
          /^\*\*\d+\.\s+/.test(nextTrimmed) ||
          /^\d+\.\s+/.test(nextTrimmed) ||
          /^---\s*$/.test(nextTrimmed)
        ) {
          skippingAnswerBlock = false;
          output.push('');
        }
      }
      continue;
    }

    output.push(line);
  }

  return output.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

/**
 * Strips internal-only administrative headings from 00_MANUAL_GENERAL for the public route.
 * Full manual remains available exclusively via the authenticated faculty/admin endpoint.
 */
function stripInternalManualSections(markdown: string): string {
  const lines = markdown.split(/\r?\n/);
  const out: string[] = [];
  let skipping = false;

  for (const line of lines) {
    if (/^##\s+/.test(line)) {
      const heading = line.replace(/^##\s+/, '').trim();
      skipping =
        /^(?:1\.\s*)?ficha t[eé]cnica/i.test(heading) ||
        /^(?:4\.\s*)?justificaci[oó]n acad[eé]mica/i.test(heading) ||
        /^(?:13\.\s*)?hoja de seguimiento/i.test(heading) ||
        /^(?:14\.\s*)?resumen acad[eé]mico/i.test(heading);
    }
    if (!skipping) {
      out.push(line);
    }
  }

  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

/**
 * Server-side sanitizer applied to ALL public/student document responses.
 * Guarantees that teacher answer keys and internal administrative blocks are NEVER
 * transmitted over public HTTP endpoints.
 */
export function sanitizePublicCourseMarkdown(
  docKey: CollectionDocKey,
  rawMarkdown: string
): string {
  if (docKey === '00_MANUAL_GENERAL') {
    return stripInternalManualSections(rawMarkdown);
  }

  if (docKey === '07_EVALUACIONES_Y_PROYECTO') {
    // Hard-cut Section 5 (Clave de respuestas separada para el equipo docente)
    const keyIdx = rawMarkdown.search(/^##\s+(?:5\.|parte\s*5\b).*clave/im);
    const withoutKeySection =
      keyIdx >= 0 ? rawMarkdown.slice(0, keyIdx).trim() : rawMarkdown;

    // Also strip any inline answer blocks from Diagnostic & Final Exam sections
    const lines = withoutKeySection.split(/\r?\n/);
    const sections: Array<{ heading: string; bodyLines: string[] }> = [];
    let current = { heading: '', bodyLines: [] as string[] };

    for (const line of lines) {
      if (/^##\s+/.test(line)) {
        if (current.heading || current.bodyLines.length > 0) {
          sections.push(current);
        }
        current = { heading: line, bodyLines: [] };
      } else {
        current.bodyLines.push(line);
      }
    }
    if (current.heading || current.bodyLines.length > 0) {
      sections.push(current);
    }

    return sections
      .map((sec) => {
        const isExamSection = /diagn[oó]stico|examen\s+final/i.test(sec.heading);
        const body = sec.bodyLines.join('\n');
        const cleanedBody = isExamSection ? stripInlineAnswerBlocks(body) : body;
        return sec.heading ? `${sec.heading}\n${cleanedBody}` : cleanedBody;
      })
      .join('\n\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  if (/^0[1-6]_MODULO_\d$/.test(docKey)) {
    // 1. Remove Section D (Práctica guiada / Actividad práctica) from student-facing view
    //    while keeping ALL academic lessons (A, B, C), evaluation (E), and closure (F) 100% intact.
    let working = rawMarkdown.replace(
      /^(\s*-\s*)Actividad pr[aá]ctica(?:\s+guiada)?\s*:\s*([^\n]+)$/gim,
      '$1Presentación académica del módulo (PDF descargable): $2'
    );
    const dIdx = working.search(/^##\s+D\.\s*(?:actividad\s+pr[aá]ctica|pr[aá]ctica\s+guiada|pr[aá]ctica\s+autogestiva)/im);
    if (dIdx >= 0) {
      const nextSecRel = working.slice(dIdx + 4).search(/^##\s+[EF]\./im);
      if (nextSecRel >= 0) {
        working = `${working.slice(0, dIdx).trimEnd()}\n\n---\n\n${working.slice(dIdx + 4 + nextSecRel)}`;
      }
    }

    // 2. Strip answer-key blocks inside Parte E (Evaluación del módulo) ONLY; keep all lesson content intact
    const eIdx = working.search(/^##\s+E\./im);
    if (eIdx < 0) return working;
    const fRelIdx = working.slice(eIdx).search(/^##\s+F\./im);
    const fIdx = fRelIdx >= 0 ? eIdx + fRelIdx : working.length;

    const beforeE = working.slice(0, eIdx);
    const partE = working.slice(eIdx, fIdx);
    const fromF = working.slice(fIdx);

    const sanitizedPartE =
      stripInlineAnswerBlocks(partE) +
      '\n\n> **Evaluación en servidor:** Selecciona tus respuestas (A, B, C o D) en el formulario de evaluación interactiva al final de esta sección para calificar tu intento en el servidor de AULEVORA — Academia Digital.\n\n';

    return `${beforeE}${sanitizedPartE}${fromF}`;
  }

  return rawMarkdown;
}

/**
 * Server-only answer-key extractor reading authoritative Markdown files on disk.
 * NEVER exposed through any public HTTP endpoint.
 */
export function extractQuizAnswerKey(
  courseCode: CollectionCourseCode,
  quizId: CollectionQuizId
): QuizOptionLetter[] {
  if (/^0[1-6]_MODULO_\d$/.test(quizId)) {
    const filePath = path.join(COLLECTION_ROOT, courseCode, `${quizId}.md`);
    if (!fs.existsSync(filePath)) return [];
    const raw = fs.readFileSync(filePath, 'utf8');
    const eIdx = raw.search(/^##\s+E\./im);
    if (eIdx < 0) return [];
    const fRelIdx = raw.slice(eIdx).search(/^##\s+F\./im);
    const partE = raw.slice(eIdx, fRelIdx >= 0 ? eIdx + fRelIdx : raw.length);

    const answers = [
      ...partE.matchAll(/respuesta correcta\s*:?\*?\*?\s*\*?\*?\s*([A-D])\b/gi),
    ].map((m) => m[1].toUpperCase() as QuizOptionLetter);
    return answers.slice(0, getExpectedQuizQuestionCount(courseCode, quizId));
  }

  // EXAMEN_FINAL (20 questions)
  const evalPath = path.join(COLLECTION_ROOT, courseCode, '07_EVALUACIONES_Y_PROYECTO.md');
  if (!fs.existsSync(evalPath)) return [];
  const raw = fs.readFileSync(evalPath, 'utf8');

  const exIdx = raw.search(/^##\s+(?:4\.|parte\s*4\b).*examen\s+final/im);
  const keyIdx = raw.search(/^##\s+(?:5\.|parte\s*5\b).*clave/im);

  // Strategy 1: Inline answers inside Section 4 (NX-AI-101, NX-DS-101)
  if (exIdx >= 0) {
    const exSection = raw.slice(exIdx, keyIdx > exIdx ? keyIdx : raw.length);
    const inlineAnswers = [
      ...exSection.matchAll(/respuesta correcta\s*:?\*?\*?\s*\*?\*?\s*([A-D])\b/gi),
    ].map((m) => m[1].toUpperCase() as QuizOptionLetter);
    if (inlineAnswers.length === 20) {
      return inlineAnswers;
    }
  }

  // Strategy 2: Structured table inside Section 5 (NX-ED-101, NX-MP-101, NX-BI-103)
  if (keyIdx >= 0) {
    const section5 = raw.slice(keyIdx);
    // Focus specifically on the Examen Final sub-table if multiple tables exist
    const finalSubIdx = section5.search(/^###\s+.*examen\s+final/im);
    const targetSlice = finalSubIdx >= 0 ? section5.slice(finalSubIdx) : section5;

    const tableAnswers: QuizOptionLetter[] = [];
    for (const line of targetSlice.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed.startsWith('|')) continue;
      const cells = trimmed
        .split('|')
        .map((c) => c.replace(/\*\*/g, '').trim())
        .filter((c) => c.length > 0);
      if (cells.length < 3) continue;
      const qNum = Number(cells[0]);
      if (!Number.isInteger(qNum) || qNum < 1 || qNum > 20) continue;
      // Answer letter sits in column 2 or column 3 depending on table layout
      const letterCell = cells.slice(1, 4).find((c) => /^[A-D]$/i.test(c));
      if (letterCell) {
        tableAnswers[qNum - 1] = letterCell.toUpperCase() as QuizOptionLetter;
      }
    }
    if (tableAnswers.filter(Boolean).length === 20) {
      return tableAnswers;
    }
  }

  return [];
}

export interface QuizItemEvaluation {
  questionNumber: number;
  selected: QuizOptionLetter;
  isCorrect: boolean;
}

export interface ServerQuizGradingResult {
  courseCode: CollectionCourseCode;
  quizId: CollectionQuizId;
  totalQuestions: number;
  correctCount: number;
  scorePercent: number;
  passingScore: number;
  passed: boolean;
  itemResults: QuizItemEvaluation[];
}

/**
 * Evaluates a student's quiz submission strictly on the server.
 * NEVER includes the correct answer letters in the returned payload.
 */
export function gradeQuizSubmission(
  courseCode: CollectionCourseCode,
  quizId: CollectionQuizId,
  submittedAnswers: unknown
): { ok: true; result: ServerQuizGradingResult } | { ok: false; error: string } {
  const answerKey = extractQuizAnswerKey(courseCode, quizId);
  const expectedCount = getExpectedQuizQuestionCount(courseCode, quizId);

  if (answerKey.length !== expectedCount) {
    return {
      ok: false,
      error: 'El instrumento de evaluación no está disponible en este momento.',
    };
  }

  if (!Array.isArray(submittedAnswers) || submittedAnswers.length !== expectedCount) {
    return {
      ok: false,
      error: `Debes responder las ${expectedCount} preguntas (opciones A, B, C o D) antes de enviar.`,
    };
  }

  const normalized: QuizOptionLetter[] = [];
  for (let i = 0; i < expectedCount; i++) {
    const val = typeof submittedAnswers[i] === 'string' ? submittedAnswers[i].trim().toUpperCase() : '';
    if (!isQuizOptionLetter(val)) {
      return {
        ok: false,
        error: `La respuesta de la pregunta ${i + 1} debe ser A, B, C o D.`,
      };
    }
    normalized.push(val);
  }

  let correctCount = 0;
  const itemResults: QuizItemEvaluation[] = normalized.map((selected, idx) => {
    const isCorrect = selected === answerKey[idx];
    if (isCorrect) correctCount += 1;
    return {
      questionNumber: idx + 1,
      selected,
      isCorrect,
    };
  });

  const scorePercent = Math.round((correctCount / expectedCount) * 100);
  const passingScore = 70;

  return {
    ok: true,
    result: {
      courseCode,
      quizId,
      totalQuestions: expectedCount,
      correctCount,
      scorePercent,
      passingScore,
      passed: scorePercent >= passingScore,
      itemResults,
    },
  };
}

const EPHEMERAL_SIGNING_SECRET =
  process.env.QUIZ_SIGNING_SECRET?.trim() || crypto.randomBytes(32).toString('hex');

export function signQuizAttemptRecord(payload: {
  uid: string;
  courseCode: CollectionCourseCode;
  quizId: CollectionQuizId;
  scorePercent: number;
  correctCount: number;
  totalQuestions: number;
  attemptNumber: number;
  gradedAtIso: string;
}): string {
  const canonical = [
    payload.uid,
    payload.courseCode,
    payload.quizId,
    payload.scorePercent,
    payload.correctCount,
    payload.totalQuestions,
    payload.attemptNumber,
    payload.gradedAtIso,
  ].join('|');
  return crypto
    .createHmac('sha256', EPHEMERAL_SIGNING_SECRET)
    .update(canonical)
    .digest('hex')
    .slice(0, 48);
}

export function calculateCanonicalProgressPercent(
  completedModules: string[],
  quizScores: Record<string, number>,
  _projectNotes = '',
  _projectSubmissionUrl = '',
  totalModules = 6
): number {
  const modTotal = Math.max(1, Math.min(6, Math.round(totalModules)));

  const validModKeys = new Set([
    '01_MODULO_1',
    '02_MODULO_2',
    '03_MODULO_3',
    '04_MODULO_4',
    '05_MODULO_5',
    '06_MODULO_6',
  ]);
  const uniqueMods = new Set(completedModules.filter((m) => validModKeys.has(m)));
  const modulesPart = (Math.min(modTotal, uniqueMods.size) / modTotal) * 80;

  const finalScore = quizScores.EXAMEN_FINAL;
  const finalQuizPassed =
    typeof finalScore === 'number' && Number.isFinite(finalScore) && finalScore >= 70;
  const finalQuizPart = finalQuizPassed ? 20 : 0;

  return Math.max(0, Math.min(100, Math.round(modulesPart + finalQuizPart)));
}

export interface FreeLessonPreviewData {
  moduleTitle: string;
  lessonTitle: string;
  estimatedReadMinutes: number;
  previewMarkdown: string;
}

/**
 * Extracts ONLY Parte A (ficha/objetivos), Parte B (introducción/mapa si existe),
 * and Lección 1.1 from 01_MODULO_1.md for the public free-preview modal.
 * Strictly cuts off before Lección 1.2, Parte D, Parte E, or Parte F so zero paid
 * lessons, zero quiz items, and zero answer keys are ever exposed.
 */
export function extractFreeLessonPreview(rawMarkdown: string): FreeLessonPreviewData {
  const sanitized = sanitizePublicCourseMarkdown('01_MODULO_1', rawMarkdown);
  const lines = sanitized.split(/\r?\n/);

  const h1Match = lines.find((l) => /^#\s+/.test(l));
  const moduleTitle = h1Match ? h1Match.replace(/^#\s+/, '').trim() : 'Módulo 1';

  const output: string[] = [];
  let seenLesson11 = false;
  let lessonTitle = 'Lección 1.1';

  for (const line of lines) {
    const trimmed = line.trim();

    // Hard stop at Lección 1.2 (or any second lesson heading) or Parte D/E/F
    if (
      /^###\s+(?:Lecci[oó]n\s+1\.[2-9]|Tema\s+1\.[2-9]|1\.[2-9]\b)/i.test(trimmed) ||
      /^##\s+[DEF]\./i.test(trimmed)
    ) {
      break;
    }

    if (/^###\s+(?:Lecci[oó]n\s+1\.1|Tema\s+1\.1|1\.1\b)/i.test(trimmed)) {
      seenLesson11 = true;
      lessonTitle = trimmed.replace(/^###\s+/, '').trim();
    } else if (seenLesson11 && /^###\s+/.test(trimmed)) {
      // Stop if a new ### heading appears after Lección 1.1 that isn't a subheading
      if (/^(?:###\s+Lecci[oó]n|###\s+Tema|###\s+Pregunta)/i.test(trimmed)) {
        break;
      }
    }

    output.push(line);
  }

  const previewMarkdown = stripInlineAnswerBlocks(output.join('\n'))
    .replace(/\n---\s*$/, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  const words = previewMarkdown.split(/\s+/).filter(Boolean).length;
  const estimatedReadMinutes = Math.max(3, Math.min(15, Math.round(words / 180)));

  return {
    moduleTitle,
    lessonTitle,
    estimatedReadMinutes,
    previewMarkdown,
  };
}
