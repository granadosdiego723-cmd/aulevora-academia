import React, { useMemo, useState } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Eye,
  EyeOff,
  HelpCircle,
  Layers,
  Scale,
  Target,
} from 'lucide-react';

export interface HeadingAnchor {
  id: string;
  level: 2 | 3;
  text: string;
}

export interface MarkdownSubtopic {
  id: string;
  badge: string;
  shortTitle: string;
  fullTitle: string;
  estimatedMinutes: number;
  markdown: string;
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 64);
}

function estimateMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 185));
}

function cleanTitleText(raw: string): string {
  return raw
    .replace(/\\([*_`[\]])/g, '$1')
    .replace(/\*\*\*([^*]+)\*\*\*/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`/g, '')
    .trim();
}

function deriveShortBadgeAndTitle(rawHeading: string, body: string): {
  badge: string;
  shortTitle: string;
  fullTitle: string;
} {
  const clean = cleanTitleText(rawHeading);

  // Module lessons: "Lección 1.1: ..." or "Lección 1.1 — ..." or just "Lección 1.1"
  const lessonMatch = clean.match(/^Lecci[oó]n\s+(\d+\.\d+)(?:\s*[:—–-]\s*(.+))?$/i);
  if (lessonMatch) {
    const code = lessonMatch[1];
    let title = lessonMatch[2]?.trim() || '';
    if (!title) {
      const tMatch = body.match(/####\s+1\.\s*T[ií]tulo[^\r\n]*\r?\n+([^\r\n#]+)/i);
      if (tMatch) title = cleanTitleText(tMatch[1]);
    }
    const short = title ? title.slice(0, 42) + (title.length > 42 ? '…' : '') : `Lección ${code}`;
    return {
      badge: `Lección ${code}`,
      shortTitle: short,
      fullTitle: title ? `Lección ${code}: ${title}` : `Lección ${code}`,
    };
  }

  // Lettered module sections: "A. Identificación", "B. Introducción", "D. Actividad práctica", etc.
  const letterMatch = clean.match(/^([A-F])\.\s*(.+)$/);
  if (letterMatch) {
    const letter = letterMatch[1];
    const rest = letterMatch[2].trim();
    return {
      badge: `Parte ${letter}`,
      shortTitle: rest.slice(0, 34) + (rest.length > 34 ? '…' : ''),
      fullTitle: `${letter}. ${rest}`,
    };
  }

  // Numbered manual/evaluation sections: "1. Ficha técnica", "Sección 1: Examen Diagnóstico", etc.
  const numMatch = clean.match(/^(?:Secci[oó]n\s+)?(\d+)[.:]\s*(.+)$/i);
  if (numMatch) {
    const num = numMatch[1];
    const rest = numMatch[2].trim();
    return {
      badge: `Tema ${num}`,
      shortTitle: rest.slice(0, 34) + (rest.length > 34 ? '…' : ''),
      fullTitle: `${num}. ${rest}`,
    };
  }

  return {
    badge: 'Sección',
    shortTitle: clean.slice(0, 34) + (clean.length > 34 ? '…' : ''),
    fullTitle: clean,
  };
}

/**
 * Splits a full course Markdown document into bite-sized, independently readable subtopics.
 * Automatically promotes "### Lección X.Y" blocks inside "## C. Lecciones desarrolladas"
 * into dedicated subtopics so learners never face an overwhelming wall of text.
 */
export function splitMarkdownIntoSubtopics(markdown: string): MarkdownSubtopic[] {
  const lines = markdown.split(/\r?\n/);
  const h2Blocks: Array<{ heading: string; bodyLines: string[] }> = [];
  let inFence = false;
  let current: { heading: string; bodyLines: string[] } | null = null;

  for (const line of lines) {
    if (/^\s*```/.test(line)) inFence = !inFence;
    const h2 = !inFence ? line.match(/^##\s+(.+)$/) : null;
    if (h2) {
      if (current) h2Blocks.push(current);
      current = { heading: h2[1].trim(), bodyLines: [] };
    } else if (current) {
      current.bodyLines.push(line);
    }
  }
  if (current) h2Blocks.push(current);

  const subtopics: MarkdownSubtopic[] = [];

  for (const block of h2Blocks) {
    const bodyText = block.bodyLines.join('\n').trim();
    if (bodyText.length < 20) continue;

    const hasLessons = /^###\s+Lecci[oó]n\s+\d/mi.test(bodyText);
    if (hasLessons) {
      const lessonParts = bodyText.split(/(?=^###\s+Lecci[oó]n\s+)/mi);
      for (const part of lessonParts) {
        const trimmed = part.trim();
        const lMatch = trimmed.match(/^###\s+(Lecci[oó]n[^\r\n]*)\r?\n?([\s\S]*)$/i);
        if (!lMatch) continue;
        const lessonHeading = lMatch[1].trim();
        const lessonBody = lMatch[2].trim();
        const meta = deriveShortBadgeAndTitle(lessonHeading, lessonBody);
        subtopics.push({
          id: slugifyHeading(meta.fullTitle) || `sub-${subtopics.length + 1}`,
          badge: meta.badge,
          shortTitle: meta.shortTitle,
          fullTitle: meta.fullTitle,
          estimatedMinutes: estimateMinutes(lessonBody),
          markdown: lessonBody,
        });
      }
      continue;
    }

    const meta = deriveShortBadgeAndTitle(block.heading, bodyText);
    subtopics.push({
      id: slugifyHeading(meta.fullTitle) || `sub-${subtopics.length + 1}`,
      badge: meta.badge,
      shortTitle: meta.shortTitle,
      fullTitle: meta.fullTitle,
      estimatedMinutes: estimateMinutes(bodyText),
      markdown: bodyText,
    });
  }

  if (subtopics.length === 0 && markdown.trim()) {
    subtopics.push({
      id: 'documento-completo',
      badge: 'Lectura',
      shortTitle: 'Contenido',
      fullTitle: 'Contenido del documento',
      estimatedMinutes: estimateMinutes(markdown),
      markdown,
    });
  }

  return subtopics;
}

export function extractMarkdownHeadings(markdown: string): HeadingAnchor[] {
  const lines = markdown.split(/\r?\n/);
  const result: HeadingAnchor[] = [];
  const seen = new Map<string, number>();
  let inCodeFence = false;

  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;

    const match = line.match(/^(#{2,3})\s+(.+)$/);
    if (!match) continue;
    const level = match[1].length as 2 | 3;
    const rawText = cleanTitleText(match[2]);
    const baseId = slugifyHeading(rawText) || `sec-${result.length + 1}`;
    const count = seen.get(baseId) ?? 0;
    seen.set(baseId, count + 1);
    const id = count === 0 ? baseId : `${baseId}-${count + 1}`;
    result.push({ id, level, text: rawText });
  }
  return result;
}

function isSafeHttpUrl(url: string | undefined): url is string {
  return typeof url === 'string' && /^https?:\/\/[^\s<>"]+$/i.test(url.trim());
}

/**
 * Minimal, XSS-safe Remark plugin:
 * Converts ONLY literal `<br>`, `<br/>`, `<br />` HTML AST nodes (used inside GFM syllabus tables)
 * into native mdast `break` nodes. All other HTML remains completely disabled/unrendered.
 */
interface MdastNode {
  type: string;
  value?: string;
  children?: MdastNode[];
}

function remarkSafeLineBreak() {
  const visit = (node: MdastNode) => {
    if (!node.children || !Array.isArray(node.children)) return;
    for (let i = 0; i < node.children.length; i++) {
      const child = node.children[i];
      if (child.type === 'html' && typeof child.value === 'string' && /^<br\s*\/?>$/i.test(child.value.trim())) {
        node.children[i] = { type: 'break' };
      } else {
        visit(child);
      }
    }
  };
  return (tree: MdastNode) => {
    visit(tree);
  };
}

function extractPlainText(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(extractPlainText).join('');
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return extractPlainText(node.props.children);
  }
  return '';
}

function CollapsibleAnswerBox({ children }: { children: React.ReactNode }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="my-3 rounded-xl border border-[#22F3FF]/25 bg-[#0C1726]/80 overflow-hidden">
      <button
        type="button"
        onClick={() => setRevealed((prev) => !prev)}
        className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-medium text-[#22F3FF] hover:bg-[#122238]/80 transition-colors cursor-pointer"
      >
        <span className="inline-flex items-center gap-2">
          {revealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          {revealed ? 'Ocultar respuesta y explicación' : 'Ver respuesta correcta y explicación'}
        </span>
        {revealed ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>
      {revealed && (
        <div className="px-5 pb-4 pt-2 border-t border-[#22F3FF]/15 space-y-2 text-sm text-[#DCEBF2]">
          {children}
        </div>
      )}
    </div>
  );
}

interface MarkdownSubCard {
  heading: string | null;
  markdown: string;
  variant:
    | 'default'
    | 'objective'
    | 'examples'
    | 'caseStudy'
    | 'comparison'
    | 'analysis'
    | 'reflection'
    | 'warning'
    | 'summary'
    | 'references';
}

function classifySubCard(heading: string): MarkdownSubCard['variant'] {
  const h = heading.toLowerCase();
  if (
    h.includes('reflexión') ||
    h.includes('reflexion') ||
    h.includes('autochequeo') ||
    h.includes('pausa activa') ||
    h.includes('piensa antes')
  ) {
    return 'reflection';
  }
  if (
    h.includes('caso aplicado') ||
    h.includes('escenario real') ||
    h.includes('estudio de caso') ||
    h.includes('caso práctico') ||
    h.includes('caso practico') ||
    h.includes('profundización aplicada') ||
    h.includes('profundizacion aplicada')
  ) {
    return 'caseStudy';
  }
  if (
    h.includes('matriz') ||
    h.includes('comparativ') ||
    h.includes('contraste') ||
    h.includes('criterios de decisión') ||
    h.includes('criterios de decision')
  ) {
    return 'comparison';
  }
  if (
    h.includes('anatomía') ||
    h.includes('anatomia') ||
    h.includes('paso a paso') ||
    h.includes('desglose') ||
    h.includes('mecánica aplicada') ||
    h.includes('mecanica aplicada') ||
    h.includes('arquitectura aplicada')
  ) {
    return 'analysis';
  }
  if (h.includes('objetivo') || h.includes('propósito') || h.includes('proposito')) return 'objective';
  if (h.includes('ejemplo') || h.includes('aplicacion') || h.includes('solución') || h.includes('solucion')) {
    return 'examples';
  }
  if (h.includes('error') || h.includes('confusi') || h.includes('cuidado')) return 'warning';
  if (h.includes('resumen') || h.includes('síntesis') || h.includes('sintesis') || h.includes('clave')) {
    return 'summary';
  }
  if (h.includes('referencia') || h.includes('bibliograf')) return 'references';
  return 'default';
}

export function getSubtopicDidacticAngles(markdown: string): string[] {
  const cards = splitMarkdownIntoSubCards(markdown);
  const labels: string[] = [];
  const pushUnique = (label: string) => {
    if (!labels.includes(label)) labels.push(label);
  };
  for (const card of cards) {
    if (card.variant === 'caseStudy') pushUnique('Caso aplicado');
    else if (card.variant === 'comparison') pushUnique('Matriz comparativa');
    else if (card.variant === 'analysis') pushUnique('Análisis paso a paso');
    else if (card.variant === 'reflection') pushUnique('Reflexión guiada');
  }
  return labels;
}

function splitMarkdownIntoSubCards(markdown: string): MarkdownSubCard[] {
  const lines = markdown.split(/\r?\n/);
  const cards: MarkdownSubCard[] = [];
  let inFence = false;
  let currentHeading: string | null = null;
  let currentLines: string[] = [];

  const flush = () => {
    const body = currentLines.join('\n').trim();
    if (currentHeading !== null || body.length > 0) {
      cards.push({
        heading: currentHeading,
        markdown: body,
        variant: currentHeading ? classifySubCard(currentHeading) : 'default',
      });
    }
  };

  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      currentLines.push(line);
      continue;
    }
    const h4Match = !inFence ? line.match(/^####\s+(.+)$/) : null;
    if (h4Match) {
      flush();
      currentHeading = h4Match[1].trim();
      currentLines = [];
    } else {
      currentLines.push(line);
    }
  }
  flush();

  return cards;
}

const SUBCARD_STYLES: Record<
  MarkdownSubCard['variant'],
  { container: string; title: string; eyebrow?: string; icon?: React.ComponentType<{ className?: string }> }
> = {
  default: {
    container:
      'rounded-xl border border-[rgba(244,245,250,0.08)] bg-[#0C1124]/65 p-5 sm:p-6 space-y-4',
    title: 'text-[#F4F5FA]',
  },
  objective: {
    container:
      'rounded-xl border border-[#22F3FF]/25 bg-gradient-to-br from-[#0D1E2E]/80 to-[#0C1124]/70 p-5 sm:p-6 space-y-3',
    title: 'text-[#22F3FF]',
    eyebrow: 'Propósito formativo',
    icon: Target,
  },
  examples: {
    container:
      'rounded-xl border border-[#3B82F6]/30 bg-gradient-to-br from-[#101A36]/85 to-[#0C1124]/75 p-5 sm:p-6 space-y-4',
    title: 'text-[#93C5FD]',
    eyebrow: 'Ejemplos y aplicación',
    icon: BookOpen,
  },
  caseStudy: {
    container:
      'rounded-xl border border-[#38BDF8]/30 bg-gradient-to-br from-[#0D1F35]/85 to-[#0C1124]/80 p-5 sm:p-6 space-y-4',
    title: 'text-[#7DD3FC]',
    eyebrow: 'Escenario profesional',
    icon: Compass,
  },
  comparison: {
    container:
      'rounded-xl border border-[#A855F7]/28 bg-gradient-to-br from-[#1A1334]/80 to-[#0C1124]/80 p-5 sm:p-6 space-y-4',
    title: 'text-[#D8B4FE]',
    eyebrow: 'Contraste y criterios',
    icon: Scale,
  },
  analysis: {
    container:
      'rounded-xl border border-[#F59E0B]/28 bg-gradient-to-br from-[#211A10]/75 to-[#0C1124]/80 p-5 sm:p-6 space-y-4',
    title: 'text-[#FCD34D]',
    eyebrow: 'Desglose técnico',
    icon: Layers,
  },
  reflection: {
    container:
      'rounded-xl border border-[#22F3FF]/30 bg-gradient-to-br from-[#0D212F]/85 to-[#0B1222]/85 p-5 sm:p-6 space-y-4',
    title: 'text-[#67E8F9]',
    eyebrow: 'Pausa activa y análisis guiado',
    icon: HelpCircle,
  },
  warning: {
    container:
      'rounded-xl border border-[#EF4444]/30 bg-gradient-to-br from-[#28121B]/75 to-[#0C1124]/75 p-5 sm:p-6 space-y-4',
    title: 'text-[#FCA5A5]',
    eyebrow: 'Errores frecuentes',
    icon: AlertTriangle,
  },
  summary: {
    container:
      'rounded-xl border border-[#34D399]/25 bg-gradient-to-br from-[#0D2120]/75 to-[#0C1124]/70 p-5 sm:p-6 space-y-4',
    title: 'text-[#34D399]',
    eyebrow: 'Síntesis clave',
    icon: CheckCircle2,
  },
  references: {
    container:
      'rounded-xl border border-[rgba(244,245,250,0.07)] bg-[#090D1B]/80 p-4 sm:p-5 space-y-3 text-sm opacity-95',
    title: 'text-[#9BA3BE]',
  },
};

function createMarkdownComponents(accentHex: string): Components {
  const seenHeadingIds = new Map<string, number>();

  const nextHeadingId = (children: React.ReactNode): string => {
    const base = slugifyHeading(cleanTitleText(extractPlainText(children))) || 'seccion';
    const count = seenHeadingIds.get(base) ?? 0;
    seenHeadingIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  };

  return {
    h1: ({ children }) => (
      <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#F4F5FA] tracking-tight pt-1 pb-3 border-b border-[rgba(244,245,250,0.1)]">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2
        id={nextHeadingId(children)}
        className="scroll-mt-24 font-display font-semibold text-xl sm:text-2xl text-[#F4F5FA] tracking-tight pt-4 pb-2 border-b border-[rgba(244,245,250,0.08)]"
      >
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3
        id={nextHeadingId(children)}
        className="scroll-mt-24 font-display font-semibold text-lg sm:text-xl pt-3"
        style={{ color: accentHex }}
      >
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="font-accent font-semibold text-base text-[#F4F5FA] pt-2">{children}</h4>
    ),
    h5: ({ children }) => (
      <h5 className="font-accent font-semibold text-sm text-[#93C5FD] pt-2 uppercase tracking-wide">
        {children}
      </h5>
    ),
    h6: ({ children }) => (
      <h6 className="font-mono-tabular text-xs font-semibold text-[#9BA3BE] pt-1 uppercase">
        {children}
      </h6>
    ),
    p: ({ children }) => (
      <p className="text-[#CBD2E8] leading-[1.82] max-w-[74ch]">{children}</p>
    ),
    strong: ({ children }) => <strong className="font-semibold text-[#F4F5FA]">{children}</strong>,
    em: ({ children }) => <em className="italic text-[#DCE3F7]">{children}</em>,
    del: ({ children }) => <del className="line-through text-[#9BA3BE]">{children}</del>,
    hr: () => <hr className="my-6 border-0 h-px bg-[rgba(244,245,250,0.09)]" />,
    a: ({ href, children }) => {
      if (!isSafeHttpUrl(href)) {
        return <span className="text-[#D2D7EA]">{children}</span>;
      }
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#60A5FA] underline decoration-[#60A5FA]/45 underline-offset-2 hover:text-[#93C5FD] hover:decoration-[#93C5FD] break-words"
        >
          {children}
        </a>
      );
    },
    blockquote: ({ children }) => {
      const plain = extractPlainText(children);
      if (/respuesta correcta/i.test(plain)) {
        return <CollapsibleAnswerBox>{children}</CollapsibleAnswerBox>;
      }
      return (
        <blockquote className="rounded-xl px-5 py-4 border border-[#3B82F6]/30 bg-[#12172B]/85 text-[#CBD2E8] space-y-2 text-sm sm:text-[15px] max-w-[74ch]">
          {children}
        </blockquote>
      );
    },
    ul: ({ children, className }) => {
      const plain = extractPlainText(children).trim();
      if (/^respuesta correcta\s*:/i.test(plain)) {
        return <CollapsibleAnswerBox>{children}</CollapsibleAnswerBox>;
      }
      const isTaskList = typeof className === 'string' && className.includes('contains-task-list');
      return (
        <ul
          className={`space-y-2.5 max-w-[74ch] ${
            isTaskList ? 'pl-1 list-none' : 'pl-5 list-disc marker:text-[#60A5FA]'
          }`}
        >
          {children}
        </ul>
      );
    },
    ol: ({ children }) => (
      <ol className="space-y-2.5 pl-6 list-decimal marker:text-[#60A5FA] marker:font-mono-tabular max-w-[74ch]">
        {children}
      </ol>
    ),
    li: ({ children, className }) => {
      const isTask = typeof className === 'string' && className.includes('task-list-item');
      return (
        <li
          className={`leading-relaxed text-[#CBD2E8] ${
            isTask ? 'list-none flex items-start gap-2.5' : 'pl-0.5'
          }`}
        >
          {children}
        </li>
      );
    },
    input: ({ type, checked }) => {
      if (type !== 'checkbox') return null;
      return (
        <span
          aria-hidden="true"
          className={`mt-1 inline-flex items-center justify-center w-4 h-4 rounded border text-[10px] shrink-0 ${
            checked
              ? 'bg-[#22F3FF]/20 border-[#22F3FF] text-[#22F3FF]'
              : 'border-[rgba(244,245,250,0.3)] bg-[#0C1020]'
          }`}
        >
          {checked ? '✓' : ''}
        </span>
      );
    },
    pre: ({ children }) => (
      <pre className="rounded-xl bg-[#070911] border border-[rgba(244,245,250,0.12)] p-4 overflow-x-auto text-xs sm:text-sm font-mono-tabular text-[#D8E2FF] leading-relaxed">
        {children}
      </pre>
    ),
    code: ({ className, children }) => {
      const isBlock = typeof className === 'string' && className.includes('language-');
      if (isBlock) {
        return <code className="font-mono-tabular text-[#D8E2FF]">{children}</code>;
      }
      return (
        <code className="px-1.5 py-0.5 rounded bg-[#161C33] text-[#93C5FD] font-mono-tabular text-[0.86em] border border-[rgba(244,245,250,0.08)] break-words">
          {children}
        </code>
      );
    },
    table: ({ children }) => (
      <div className="my-5 overflow-x-auto rounded-xl border border-[rgba(244,245,250,0.12)] bg-[#0B1020]/90">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">{children}</table>
      </div>
    ),
    thead: ({ children }) => (
      <thead className="bg-[#131932] border-b border-[rgba(244,245,250,0.12)]">{children}</thead>
    ),
    tbody: ({ children }) => (
      <tbody className="divide-y divide-[rgba(244,245,250,0.07)]">{children}</tbody>
    ),
    tr: ({ children }) => (
      <tr className="hover:bg-[#141A33]/60 transition-colors">{children}</tr>
    ),
    th: ({ children }) => (
      <th className="px-3 sm:px-4 py-3 font-semibold text-[#F4F5FA] whitespace-normal sm:whitespace-nowrap">{children}</th>
    ),
    td: ({ children }) => (
      <td className="px-3 sm:px-4 py-3 text-[#CBD2E8] align-top leading-relaxed">{children}</td>
    ),
  };
}

function MarkdownBody({ markdown, accentHex }: { markdown: string; accentHex: string }) {
  const components = useMemo(() => createMarkdownComponents(accentHex), [accentHex]);
  return (
    <div className="space-y-4">
      <ReactMarkdown remarkPlugins={[remarkGfm, remarkSafeLineBreak]} components={components}>
        {markdown}
      </ReactMarkdown>
    </div>
  );
}

function CollapsibleReferencesCard({
  heading,
  markdown,
  accentHex,
}: {
  heading: string;
  markdown: string;
  accentHex: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className={SUBCARD_STYLES.references.container}>
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
      >
        <span className="font-mono-tabular text-xs uppercase tracking-wider text-[#C4CAD4]">
          {cleanTitleText(heading)} ({open ? 'ocultar fuentes' : 'ver fuentes'})
        </span>
        {open ? (
          <ChevronUp className="w-4 h-4 text-[#9BA3BE]" />
        ) : (
          <ChevronDown className="w-4 h-4 text-[#9BA3BE]" />
        )}
      </button>
      {open && (
        <div className="pt-2 border-t border-[rgba(244,245,250,0.07)]">
          <MarkdownBody markdown={markdown} accentHex={accentHex} />
        </div>
      )}
    </div>
  );
}

function splitReflectionGuidance(markdown: string): {
  promptMarkdown: string;
  guidanceMarkdown: string | null;
} {
  const match = markdown.match(
    /(?:^|\r?\n)\s*(?:>\s*)?\*\*(?:An[áa]lisis guiado|Orientaci[óo]n anal[íi]tica|Clave de interpretaci[óo]n|Gu[íi]a de an[áa]lisis)\s*:\*\*/i
  );
  if (!match || match.index === undefined) {
    return { promptMarkdown: markdown, guidanceMarkdown: null };
  }
  const promptMarkdown = markdown.slice(0, match.index).trim();
  const guidanceMarkdown = markdown.slice(match.index).trim();
  return {
    promptMarkdown: promptMarkdown || markdown,
    guidanceMarkdown: guidanceMarkdown || null,
  };
}

function CollapsibleReflectionCard({
  heading,
  markdown,
  accentHex,
}: {
  heading: string;
  markdown: string;
  accentHex: string;
}) {
  const [revealed, setRevealed] = useState(false);
  const { promptMarkdown, guidanceMarkdown } = useMemo(
    () => splitReflectionGuidance(markdown),
    [markdown]
  );
  const style = SUBCARD_STYLES.reflection;
  const Icon = style.icon;

  return (
    <section className={style.container}>
      <div className="space-y-1">
        {style.eyebrow && (
          <p className="inline-flex items-center gap-1.5 font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#67E8F9]/85">
            {Icon && <Icon className="w-3.5 h-3.5" />}
            {style.eyebrow}
          </p>
        )}
        <h4 className={`font-display font-semibold text-base sm:text-lg ${style.title}`}>
          {cleanTitleText(heading)}
        </h4>
      </div>

      <MarkdownBody markdown={promptMarkdown} accentHex={accentHex} />

      {guidanceMarkdown && (
        <div className="pt-1">
          <button
            type="button"
            onClick={() => setRevealed((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#22F3FF]/35 bg-[#0A1826] hover:bg-[#102438] text-xs sm:text-sm font-medium text-[#67E8F9] transition-colors cursor-pointer"
          >
            {revealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {revealed ? 'Ocultar análisis guiado' : 'Revelar análisis guiado'}
            {revealed ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {revealed && (
            <div className="mt-4 pt-4 border-t border-[#22F3FF]/18">
              <MarkdownBody markdown={guidanceMarkdown} accentHex={accentHex} />
            </div>
          )}
        </div>
      )}
    </section>
  );
}

interface MarkdownArticleProps {
  markdown: string;
  accentHex?: string;
  chunkSubcards?: boolean;
}

export function MarkdownArticle({
  markdown,
  accentHex = '#60A5FA',
  chunkSubcards = false,
}: MarkdownArticleProps) {
  const subcards = useMemo(
    () => (chunkSubcards ? splitMarkdownIntoSubCards(markdown) : null),
    [markdown, chunkSubcards]
  );

  if (subcards && subcards.some((g) => g.heading !== null)) {
    return (
      <article className="space-y-5 text-[#D2D7EA] leading-[1.8] text-[15px] sm:text-base">
        {subcards.map((group, gIdx) => {
          const gKey = `sc-${gIdx}`;
          if (group.heading && /^1\.\s*T[ií]tulo$/i.test(cleanTitleText(group.heading))) {
            return null;
          }
          if (!group.heading) {
            return <MarkdownBody key={gKey} markdown={group.markdown} accentHex={accentHex} />;
          }
          if (group.variant === 'references') {
            return (
              <CollapsibleReferencesCard
                key={gKey}
                heading={group.heading}
                markdown={group.markdown}
                accentHex={accentHex}
              />
            );
          }
          if (group.variant === 'reflection') {
            return (
              <CollapsibleReflectionCard
                key={gKey}
                heading={group.heading}
                markdown={group.markdown}
                accentHex={accentHex}
              />
            );
          }
          const style = SUBCARD_STYLES[group.variant];
          const Icon = style.icon;
          return (
            <section key={gKey} className={style.container}>
              <div className="space-y-1">
                {style.eyebrow && (
                  <p className={`inline-flex items-center gap-1.5 font-mono-tabular text-[11px] uppercase tracking-[0.14em] opacity-85 ${style.title}`}>
                    {Icon && <Icon className="w-3.5 h-3.5" />}
                    {style.eyebrow}
                  </p>
                )}
                <h4 className={`font-display font-semibold text-base sm:text-lg ${style.title}`}>
                  {cleanTitleText(group.heading)}
                </h4>
              </div>
              <MarkdownBody markdown={group.markdown} accentHex={accentHex} />
            </section>
          );
        })}
      </article>
    );
  }

  return (
    <article className="space-y-5 text-[#D2D7EA] leading-[1.8] text-[15px] sm:text-base">
      <MarkdownBody markdown={markdown} accentHex={accentHex} />
    </article>
  );
}
