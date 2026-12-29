export type ModuleQuizLetter = 'A' | 'B' | 'C' | 'D';

export interface ParsedModuleQuizOption {
  key: ModuleQuizLetter;
  text: string;
}

export interface ParsedModuleQuizQuestion {
  number: number;
  prompt: string;
  options: ParsedModuleQuizOption[];
}

export interface ParsedModuleQuizBlock {
  introMarkdown: string;
  questions: ParsedModuleQuizQuestion[];
  outroMarkdown: string;
}

export interface SplitModuleDocumentPartE {
  beforePartE: string;
  partEMarkdown: string;
  afterPartE: string;
}

function cleanPromptText(raw: string): string {
  return raw
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/\*(.+?)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanOptionText(raw: string): string {
  return raw
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/\*(.+?)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Splits a sanitized module document around Section E (`## E. ...`) and Section F (`## F. ...`)
 * so both "Por subtemas" and "Todo junto" reading modes can render an interactive multiple-choice
 * quiz instead of static unclickable bullet lists.
 */
export function splitModuleDocumentAroundPartE(
  fullMarkdown: string
): SplitModuleDocumentPartE | null {
  if (!fullMarkdown) return null;
  const eIdx = fullMarkdown.search(/^##\s+E\./im);
  if (eIdx < 0) return null;

  const afterEStart = fullMarkdown.slice(eIdx);
  const fRel = afterEStart.search(/^##\s+F\./im);
  const fIdx = fRel >= 0 ? eIdx + fRel : fullMarkdown.length;

  return {
    beforePartE: fullMarkdown.slice(0, eIdx).trim(),
    partEMarkdown: fullMarkdown.slice(eIdx, fIdx).trim(),
    afterPartE: fullMarkdown.slice(fIdx).trim(),
  };
}

/**
 * Parses Parte E Markdown (across all 3 formatting styles used in AULEVORA courses:
 * `### Pregunta N`, `**N. ...**`, and plain `N. ...`) into structured multiple-choice questions
 * with full option text (A, B, C, D).
 */
export function parseModuleQuizFromMarkdown(partEMarkdown: string): ParsedModuleQuizBlock {
  const lines = partEMarkdown.split(/\r?\n/);
  const introLines: string[] = [];
  const outroLines: string[] = [];
  const questions: ParsedModuleQuizQuestion[] = [];

  let currentQ: {
    number: number;
    promptLines: string[];
    options: ParsedModuleQuizOption[];
  } | null = null;
  let inOutro = false;

  const flushCurrent = () => {
    if (!currentQ) return;
    const prompt = cleanPromptText(currentQ.promptLines.join(' '));
    if (prompt && currentQ.options.length === 4) {
      questions.push({
        number: currentQ.number,
        prompt,
        options: currentQ.options,
      });
    }
    currentQ = null;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Stop collecting questions when the server evaluation callout or horizontal rule after questions appears
    if (
      currentQ &&
      (/^>\s*\*\*Evaluaci[oó]n en servidor:/i.test(trimmed) ||
        (/^---\s*$/.test(trimmed) && currentQ.options.length === 4))
    ) {
      flushCurrent();
      inOutro = true;
      if (!/^>\s*\*\*Evaluaci[oó]n en servidor:/i.test(trimmed) && !/^---\s*$/.test(trimmed)) {
        outroLines.push(line);
      }
      continue;
    }

    if (inOutro) {
      if (!/^>\s*\*\*Evaluaci[oó]n en servidor:/i.test(trimmed)) {
        outroLines.push(line);
      }
      continue;
    }

    // Format 1: `### Pregunta 1` (or `### 1. ...`)
    const headingQMatch = trimmed.match(/^#{3,4}\s+(?:Pregunta\s+)?(\d+)(?:[.)]\s*(.*))?$/i);
    if (headingQMatch) {
      flushCurrent();
      const num = Number(headingQMatch[1]);
      const inlinePrompt = (headingQMatch[2] || '').trim();
      currentQ = {
        number: num,
        promptLines: inlinePrompt ? [inlinePrompt] : [],
        options: [],
      };
      continue;
    }

    // Format 2: `**1. Prompt text...**` or `**1. Prompt text...`
    const boldNumMatch = trimmed.match(/^\*\*(\d+)\.\s+(.+?)(?:\*\*)?$/);
    if (boldNumMatch) {
      flushCurrent();
      currentQ = {
        number: Number(boldNumMatch[1]),
        promptLines: [boldNumMatch[2].replace(/\*\*$/, '').trim()],
        options: [],
      };
      continue;
    }

    // Format 3: plain `1. Prompt text...`
    const plainNumMatch = trimmed.match(/^(\d+)\.\s+(.+)$/);
    if (plainNumMatch) {
      // Only treat as a new question if we're not inside an option list or if it matches expected sequence
      const num = Number(plainNumMatch[1]);
      const expectedNext: number = questions.length + (currentQ !== null ? 2 : 1);
      if (num === expectedNext || num === 1 || (currentQ !== null && currentQ.options.length === 4)) {
        flushCurrent();
        currentQ = {
          number: num,
          promptLines: [plainNumMatch[2].trim()],
          options: [],
        };
        continue;
      }
    }

    // Multiple-choice option line: `- A) ...`, `* A) ...`, `A) ...`, `- **A)** ...`
    const optMatch = trimmed.match(/^(?:[-*]\s*)?(?:\*\*)?([A-D])\)(?:\*\*)?\s+(.+)$/);
    if (optMatch && currentQ) {
      const key = optMatch[1].toUpperCase() as ModuleQuizLetter;
      const text = cleanOptionText(optMatch[2]);
      const existingIdx = currentQ.options.findIndex((o) => o.key === key);
      if (existingIdx >= 0) {
        currentQ.options[existingIdx] = { key, text };
      } else {
        currentQ.options.push({ key, text });
      }
      continue;
    }

    // Skip server callout before/after
    if (/^>\s*\*\*Evaluaci[oó]n en servidor:/i.test(trimmed)) {
      continue;
    }

    if (!currentQ) {
      // Skip top-level `## E. ...` heading inside intro since subtopic header already displays it
      if (!/^##\s+E\./i.test(trimmed)) {
        introLines.push(line);
      }
    } else if (trimmed.length > 0) {
      if (currentQ.options.length === 0) {
        currentQ.promptLines.push(trimmed);
      } else {
        // Multi-line continuation of last option
        const lastOpt = currentQ.options[currentQ.options.length - 1];
        lastOpt.text = cleanOptionText(`${lastOpt.text} ${trimmed}`);
      }
    }
  }

  flushCurrent();

  return {
    introMarkdown: introLines.join('\n').replace(/\n{3,}/g, '\n\n').trim(),
    questions,
    outroMarkdown: outroLines.join('\n').replace(/\n{3,}/g, '\n\n').trim(),
  };
}
