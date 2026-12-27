import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Eye, EyeOff } from 'lucide-react';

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
  return raw.replace(/\*\*/g, '').replace(/\*/g, '').replace(/`/g, '').trim();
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
      // Fallback: grab the line after "#### 1. Título"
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
  const numMatch = clean.match(/^(?:Secci[oó]n\s+)?(\d+)[\.:]\s*(.+)$/i);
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
    // Skip empty decorative subtitle H2s (e.g. module subtitle line right before "## A. Identificación")
    if (bodyText.length < 20) continue;

    // Check if this H2 contains "### Lección" chunks — if so, split into one subtopic per lesson!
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

  // Fallback if document has no H2 sections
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

function isSafeHttpUrl(url: string): boolean {
  return /^https?:\/\/[^\s<>"]+$/i.test(url.trim());
}

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  if (/<br\s*\/?>/i.test(text)) {
    const parts = text.split(/<br\s*\/?>/i);
    const out: React.ReactNode[] = [];
    parts.forEach((part, pIdx) => {
      if (pIdx > 0) {
        out.push(<br key={`${keyPrefix}-br-${pIdx}`} />);
      }
      out.push(...renderInline(part, `${keyPrefix}-p${pIdx}`));
    });
    return out;
  }

  const pattern =
    /(\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|`([^`]+)`|\*\*([^*]+)\*\*|\*([^*]+)\*|(https?:\/\/[^\s)>,;]+))/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    if (match[2] && match[3] && isSafeHttpUrl(match[3])) {
      nodes.push(
        <a
          key={`${keyPrefix}-lnk-${idx++}`}
          href={match[3]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#22F3FF] underline decoration-[#22F3FF]/40 underline-offset-2 hover:decoration-[#22F3FF] break-words"
        >
          {match[2]}
        </a>
      );
    } else if (match[4]) {
      nodes.push(
        <code
          key={`${keyPrefix}-code-${idx++}`}
          className="px-1.5 py-0.5 rounded bg-[#161C33] text-[#22F3FF] font-mono-tabular text-[0.86em] border border-[rgba(244,245,250,0.08)]"
        >
          {match[4]}
        </code>
      );
    } else if (match[5]) {
      nodes.push(
        <strong key={`${keyPrefix}-b-${idx++}`} className="font-semibold text-[#F4F5FA]">
          {renderInline(match[5], `${keyPrefix}-b-${idx}`)}
        </strong>
      );
    } else if (match[6]) {
      nodes.push(
        <em key={`${keyPrefix}-i-${idx++}`} className="italic text-[#D8DDF0]">
          {match[6]}
        </em>
      );
    } else if (match[7] && isSafeHttpUrl(match[7])) {
      nodes.push(
        <a
          key={`${keyPrefix}-url-${idx++}`}
          href={match[7]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#22F3FF] underline decoration-[#22F3FF]/40 underline-offset-2 hover:decoration-[#22F3FF] break-all"
        >
          {match[7]}
        </a>
      );
    } else {
      nodes.push(match[0]);
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

type Block =
  | { type: 'heading'; level: number; text: string; id?: string }
  | { type: 'paragraph'; text: string }
  | { type: 'hr' }
  | { type: 'code'; lang: string; code: string }
  | { type: 'blockquote'; lines: string[] }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] };

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes('|')) return false;
  const cells = splitTableRow(trimmed);
  return cells.length > 0 && cells.every((c) => /^:?-{3,}:?$/.test(c));
}

function parseMarkdownBlocks(markdown: string): Block[] {
  const lines = markdown.split(/\r?\n/);
  const blocks: Block[] = [];
  const seenHeadingIds = new Map<string, number>();

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i++;
      continue;
    }

    const fenceMatch = line.match(/^\s*```(\w*)\s*$/);
    if (fenceMatch) {
      const lang = fenceMatch[1] || '';
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      blocks.push({ type: 'code', lang, code: codeLines.join('\n') });
      continue;
    }

    if (/^\s*(?:---+|___+|\*\*\*+)\s*$/.test(line)) {
      blocks.push({ type: 'hr' });
      i++;
      continue;
    }

    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const text = headingMatch[2].trim();
      let id: string | undefined;
      if (level === 2 || level === 3) {
        const clean = cleanTitleText(text);
        const baseId = slugifyHeading(clean) || `sec-${blocks.length + 1}`;
        const count = seenHeadingIds.get(baseId) ?? 0;
        seenHeadingIds.set(baseId, count + 1);
        id = count === 0 ? baseId : `${baseId}-${count + 1}`;
      }
      blocks.push({ type: 'heading', level, text, id });
      i++;
      continue;
    }

    if (line.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = splitTableRow(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      blocks.push({ type: 'table', headers, rows });
      continue;
    }

    if (/^\s*>\s?/.test(line)) {
      const quoteLines: string[] = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
        quoteLines.push(lines[i].replace(/^\s*>\s?/, ''));
        i++;
      }
      blocks.push({ type: 'blockquote', lines: quoteLines });
      continue;
    }

    if (/^\s*[-*•]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*•]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*•]\s+/, '').trim());
        i++;
      }
      blocks.push({ type: 'ul', items });
      continue;
    }

    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, '').trim());
        i++;
      }
      blocks.push({ type: 'ol', items });
      continue;
    }

    const paraLines: string[] = [line.trim()];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,4})\s+/.test(lines[i]) &&
      !/^\s*```/.test(lines[i]) &&
      !/^\s*(?:---+|___+|\*\*\*+)\s*$/.test(lines[i]) &&
      !/^\s*>\s?/.test(lines[i]) &&
      !/^\s*[-*•]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !(lines[i].includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    blocks.push({ type: 'paragraph', text: paraLines.join(' ') });
  }

  return blocks;
}

function CollapsibleAnswerBox({ lines, keyPrefix }: { lines: string[]; keyPrefix: string }) {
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
          {lines
            .filter((l) => l.trim().length > 0)
            .map((qLine, qIdx) => (
              <p key={`${keyPrefix}-ans-${qIdx}`} className="leading-relaxed">
                {renderInline(qLine.replace(/^\s*[-*]\s+/, '• '), `${keyPrefix}-ans-${qIdx}`)}
              </p>
            ))}
        </div>
      )}
    </div>
  );
}

function renderBlock(block: Block, key: string, accentHex: string): React.ReactNode {
  if (block.type === 'hr') {
    return <hr key={key} className="my-6 border-0 h-px bg-[rgba(244,245,250,0.09)]" />;
  }

  if (block.type === 'heading') {
    if (block.level === 1) {
      return (
        <h1
          key={key}
          className="font-display font-bold text-2xl sm:text-3xl text-[#F4F5FA] tracking-tight pt-1 pb-3 border-b border-[rgba(244,245,250,0.1)]"
        >
          {renderInline(block.text, key)}
        </h1>
      );
    }
    if (block.level === 2) {
      return (
        <h2
          key={key}
          id={block.id}
          className="scroll-mt-24 font-display font-semibold text-xl sm:text-2xl text-[#F4F5FA] tracking-tight pt-4 pb-2 border-b border-[rgba(244,245,250,0.08)]"
        >
          {renderInline(block.text, key)}
        </h2>
      );
    }
    if (block.level === 3) {
      return (
        <h3
          key={key}
          id={block.id}
          className="scroll-mt-24 font-display font-semibold text-lg sm:text-xl pt-3"
          style={{ color: accentHex }}
        >
          {renderInline(block.text, key)}
        </h3>
      );
    }
    return (
      <h4 key={key} className="font-accent font-semibold text-base text-[#F4F5FA] pt-2">
        {renderInline(block.text, key)}
      </h4>
    );
  }

  if (block.type === 'paragraph') {
    return (
      <p key={key} className="text-[#CBD2E8] leading-[1.82] max-w-[72ch]">
        {renderInline(block.text, key)}
      </p>
    );
  }

  if (block.type === 'blockquote') {
    const combined = block.lines.join('\n');
    const isAnswerKey = /respuesta correcta/i.test(combined);
    if (isAnswerKey) {
      return <CollapsibleAnswerBox key={key} lines={block.lines} keyPrefix={key} />;
    }
    return (
      <blockquote
        key={key}
        className="rounded-xl px-5 py-4 border-l-2 bg-[#12172B]/80 border-[#7653D6] text-[#C8CEE3] space-y-2 text-sm sm:text-[15px] max-w-[72ch]"
      >
        {block.lines
          .filter((l) => l.trim().length > 0)
          .map((qLine, qIdx) => (
            <p key={`${key}-q-${qIdx}`} className="leading-relaxed">
              {renderInline(qLine.replace(/^\s*[-*]\s+/, '• '), `${key}-q-${qIdx}`)}
            </p>
          ))}
      </blockquote>
    );
  }

  if (block.type === 'ul') {
    if (
      block.items.length > 0 &&
      /^(?:\*\*)?respuesta correcta\s*:/i.test(block.items[0].trim())
    ) {
      return <CollapsibleAnswerBox key={key} lines={block.items} keyPrefix={key} />;
    }
    return (
      <ul key={key} className="space-y-2.5 pl-5 list-disc marker:text-[#7653D6] max-w-[72ch]">
        {block.items.map((item, itemIdx) => {
          const checkboxMatch = item.match(/^\[([ xX])\]\s+(.+)$/);
          if (checkboxMatch) {
            const checked = checkboxMatch[1].toLowerCase() === 'x';
            return (
              <li key={`${key}-li-${itemIdx}`} className="list-none -ml-5 flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className={`mt-1 inline-flex items-center justify-center w-4 h-4 rounded border text-[10px] shrink-0 ${
                    checked
                      ? 'bg-[#22F3FF]/20 border-[#22F3FF] text-[#22F3FF]'
                      : 'border-[rgba(244,245,250,0.28)] bg-[#0C1020]'
                  }`}
                >
                  {checked ? '✓' : ''}
                </span>
                <span>{renderInline(checkboxMatch[2], `${key}-li-${itemIdx}`)}</span>
              </li>
            );
          }
          return (
            <li key={`${key}-li-${itemIdx}`} className="leading-relaxed text-[#CBD2E8]">
              {renderInline(item, `${key}-li-${itemIdx}`)}
            </li>
          );
        })}
      </ul>
    );
  }

  if (block.type === 'ol') {
    return (
      <ol
        key={key}
        className="space-y-2.5 pl-6 list-decimal marker:text-[#22F3FF] marker:font-mono-tabular max-w-[72ch]"
      >
        {block.items.map((item, itemIdx) => (
          <li key={`${key}-ol-${itemIdx}`} className="leading-relaxed text-[#CBD2E8] pl-1">
            {renderInline(item, `${key}-ol-${itemIdx}`)}
          </li>
        ))}
      </ol>
    );
  }

  if (block.type === 'code') {
    return (
      <pre
        key={key}
        className="rounded-xl bg-[#070911] border border-[rgba(244,245,250,0.1)] p-4 overflow-x-auto text-xs sm:text-sm font-mono-tabular text-[#D8E2FF] leading-relaxed"
      >
        <code>{block.code}</code>
      </pre>
    );
  }

  if (block.type === 'table') {
    return (
      <div
        key={key}
        className="my-5 overflow-x-auto rounded-xl border border-[rgba(244,245,250,0.1)] bg-[#0B1020]/85"
      >
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-[#131932] border-b border-[rgba(244,245,250,0.1)]">
              {block.headers.map((header, hIdx) => (
                <th
                  key={`${key}-th-${hIdx}`}
                  className="px-4 py-3 font-semibold text-[#F4F5FA] whitespace-nowrap"
                >
                  {renderInline(header, `${key}-th-${hIdx}`)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[rgba(244,245,250,0.07)]">
            {block.rows.map((row, rIdx) => (
              <tr key={`${key}-tr-${rIdx}`} className="hover:bg-[#141A33]/60 transition-colors">
                {block.headers.map((_h, cIdx) => (
                  <td
                    key={`${key}-td-${rIdx}-${cIdx}`}
                    className="px-4 py-3 text-[#C8CEE3] align-top leading-relaxed"
                  >
                    {renderInline(row[cIdx] || '', `${key}-td-${rIdx}-${cIdx}`)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return null;
}

interface SubCardGroup {
  heading: string | null;
  blocks: Block[];
  variant: 'default' | 'objective' | 'examples' | 'warning' | 'summary' | 'references';
}

function classifySubCard(heading: string): SubCardGroup['variant'] {
  const h = heading.toLowerCase();
  if (h.includes('objetivo') || h.includes('propósito') || h.includes('proposito')) return 'objective';
  if (h.includes('ejemplo') || h.includes('aplicacion') || h.includes('solución') || h.includes('solucion'))
    return 'examples';
  if (h.includes('error') || h.includes('confusi') || h.includes('cuidado')) return 'warning';
  if (h.includes('resumen') || h.includes('síntesis') || h.includes('sintesis') || h.includes('clave'))
    return 'summary';
  if (h.includes('referencia') || h.includes('bibliograf')) return 'references';
  return 'default';
}

function groupIntoSubCards(blocks: Block[]): SubCardGroup[] {
  const groups: SubCardGroup[] = [];
  let current: SubCardGroup = { heading: null, blocks: [], variant: 'default' };

  for (const b of blocks) {
    if (b.type === 'heading' && b.level === 4) {
      if (current.heading || current.blocks.length > 0) {
        groups.push(current);
      }
      current = {
        heading: b.text,
        blocks: [],
        variant: classifySubCard(b.text),
      };
    } else {
      current.blocks.push(b);
    }
  }
  if (current.heading || current.blocks.length > 0) {
    groups.push(current);
  }
  return groups;
}

const SUBCARD_STYLES: Record<SubCardGroup['variant'], { container: string; title: string }> = {
  default: {
    container:
      'rounded-xl border border-[rgba(244,245,250,0.08)] bg-[#0C1124]/65 p-5 sm:p-6 space-y-4',
    title: 'text-[#F4F5FA]',
  },
  objective: {
    container:
      'rounded-xl border border-[#22F3FF]/25 bg-gradient-to-br from-[#0D1E2E]/80 to-[#0C1124]/70 p-5 sm:p-6 space-y-3',
    title: 'text-[#22F3FF]',
  },
  examples: {
    container:
      'rounded-xl border border-[#A855F7]/25 bg-gradient-to-br from-[#171230]/80 to-[#0C1124]/70 p-5 sm:p-6 space-y-4',
    title: 'text-[#D8B4FE]',
  },
  warning: {
    container:
      'rounded-xl border border-[#FF5CA8]/25 bg-gradient-to-br from-[#261124]/75 to-[#0C1124]/70 p-5 sm:p-6 space-y-4',
    title: 'text-[#FF7EB3]',
  },
  summary: {
    container:
      'rounded-xl border border-[#34D399]/25 bg-gradient-to-br from-[#0D2120]/75 to-[#0C1124]/70 p-5 sm:p-6 space-y-4',
    title: 'text-[#34D399]',
  },
  references: {
    container:
      'rounded-xl border border-[rgba(244,245,250,0.07)] bg-[#090D1B]/80 p-4 sm:p-5 space-y-3 text-sm opacity-90',
    title: 'text-[#9BA3BE]',
  },
};

function CollapsibleReferencesCard({
  heading,
  blocks,
  groupKey,
  accentHex,
}: {
  heading: string;
  blocks: Block[];
  groupKey: string;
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
        <span className="font-mono-tabular text-xs uppercase tracking-wider text-[#9BA3BE]">
          {cleanTitleText(heading)} ({blocks.length > 0 ? 'ver fuentes' : 'fuentes'})
        </span>
        {open ? (
          <ChevronUp className="w-4 h-4 text-[#9BA3BE]" />
        ) : (
          <ChevronDown className="w-4 h-4 text-[#9BA3BE]" />
        )}
      </button>
      {open && (
        <div className="pt-2 border-t border-[rgba(244,245,250,0.07)] space-y-3">
          {blocks.map((b, bIdx) => renderBlock(b, `${groupKey}-r-${bIdx}`, accentHex))}
        </div>
      )}
    </div>
  );
}

interface MarkdownArticleProps {
  markdown: string;
  accentHex?: string;
  chunkSubcards?: boolean;
}

export function MarkdownArticle({
  markdown,
  accentHex = '#00E5FF',
  chunkSubcards = false,
}: MarkdownArticleProps) {
  const blocks = useMemo(() => parseMarkdownBlocks(markdown), [markdown]);
  const subcards = useMemo(
    () => (chunkSubcards ? groupIntoSubCards(blocks) : null),
    [blocks, chunkSubcards]
  );

  // When rendering a focused lesson/subtopic, group H4 subsections into clean, airy visual cards
  if (subcards && subcards.some((g) => g.heading !== null)) {
    return (
      <article className="space-y-5 text-[#D2D7EA] leading-[1.8] text-[15px] sm:text-base">
        {subcards.map((group, gIdx) => {
          const gKey = `sc-${gIdx}`;
          // Skip redundant "1. Título" tiny card when the subtopic banner already displays the lesson title
          if (group.heading && /^1\.\s*T[ií]tulo$/i.test(cleanTitleText(group.heading))) {
            return null;
          }
          if (!group.heading) {
            return (
              <div key={gKey} className="space-y-4">
                {group.blocks.map((b, bIdx) => renderBlock(b, `${gKey}-b-${bIdx}`, accentHex))}
              </div>
            );
          }
          if (group.variant === 'references') {
            return (
              <CollapsibleReferencesCard
                key={gKey}
                heading={group.heading}
                blocks={group.blocks}
                groupKey={gKey}
                accentHex={accentHex}
              />
            );
          }
          const style = SUBCARD_STYLES[group.variant];
          return (
            <section key={gKey} className={style.container}>
              <h4 className={`font-display font-semibold text-base sm:text-lg ${style.title}`}>
                {renderInline(group.heading, `${gKey}-h`)}
              </h4>
              <div className="space-y-4">
                {group.blocks.map((b, bIdx) => renderBlock(b, `${gKey}-b-${bIdx}`, accentHex))}
              </div>
            </section>
          );
        })}
      </article>
    );
  }

  return (
    <article className="space-y-5 text-[#D2D7EA] leading-[1.8] text-[15px] sm:text-base">
      {blocks.map((block, idx) => renderBlock(block, `blk-${idx}`, accentHex))}
    </article>
  );
}
