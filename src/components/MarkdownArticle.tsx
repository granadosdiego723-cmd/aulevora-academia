import React, { useMemo } from 'react';

export interface HeadingAnchor {
  id: string;
  level: 2 | 3;
  text: string;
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
    const rawText = match[2].replace(/\*\*/g, '').replace(/`/g, '').trim();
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
  // Handle safe <br> / <br/> line breaks inside Markdown table cells or paragraphs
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

  // Tokenize inline markdown: links [label](url), inline code `code`, bold **text**, italic *text*, bare https URLs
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
          className="text-[#00E5FF] underline decoration-[#00E5FF]/40 underline-offset-2 hover:decoration-[#00E5FF] break-words"
        >
          {match[2]}
        </a>
      );
    } else if (match[4]) {
      nodes.push(
        <code
          key={`${keyPrefix}-code-${idx++}`}
          className="px-1.5 py-0.5 rounded bg-[#161C33] text-[#00E5FF] font-mono-tabular text-[0.86em] border border-[rgba(244,245,250,0.08)]"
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
          className="text-[#00E5FF] underline decoration-[#00E5FF]/40 underline-offset-2 hover:decoration-[#00E5FF] break-all"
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

    // Blank line
    if (!line.trim()) {
      i++;
      continue;
    }

    // Fenced code block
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

    // Horizontal rule
    if (/^\s*(?:---+|___+|\*\*\*+)\s*$/.test(line)) {
      blocks.push({ type: 'hr' });
      i++;
      continue;
    }

    // Heading
    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const text = headingMatch[2].trim();
      let id: string | undefined;
      if (level === 2 || level === 3) {
        const clean = text.replace(/\*\*/g, '').replace(/`/g, '').trim();
        const baseId = slugifyHeading(clean) || `sec-${blocks.length + 1}`;
        const count = seenHeadingIds.get(baseId) ?? 0;
        seenHeadingIds.set(baseId, count + 1);
        id = count === 0 ? baseId : `${baseId}-${count + 1}`;
      }
      blocks.push({ type: 'heading', level, text, id });
      i++;
      continue;
    }

    // Markdown table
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

    // Blockquote
    if (/^\s*>\s?/.test(line)) {
      const quoteLines: string[] = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
        quoteLines.push(lines[i].replace(/^\s*>\s?/, ''));
        i++;
      }
      blocks.push({ type: 'blockquote', lines: quoteLines });
      continue;
    }

    // Unordered list
    if (/^\s*[-*•]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*•]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*•]\s+/, '').trim());
        i++;
      }
      blocks.push({ type: 'ul', items });
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, '').trim());
        i++;
      }
      blocks.push({ type: 'ol', items });
      continue;
    }

    // Paragraph (coalesce contiguous lines that don't start another block)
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

interface MarkdownArticleProps {
  markdown: string;
  accentHex?: string;
}

export function MarkdownArticle({ markdown, accentHex = '#00E5FF' }: MarkdownArticleProps) {
  const blocks = useMemo(() => parseMarkdownBlocks(markdown), [markdown]);

  return (
    <article className="space-y-5 text-[#D2D7EA] leading-[1.78] text-[15px] sm:text-base">
      {blocks.map((block, idx) => {
        const key = `blk-${idx}`;

        if (block.type === 'hr') {
          return (
            <hr
              key={key}
              className="my-8 border-0 h-px bg-[rgba(244,245,250,0.1)]"
            />
          );
        }

        if (block.type === 'heading') {
          if (block.level === 1) {
            return (
              <h1
                key={key}
                className="font-display font-bold text-2xl sm:text-3xl text-[#F4F5FA] tracking-tight pt-2 pb-3 border-b border-[rgba(244,245,250,0.1)]"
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
                className="scroll-mt-24 font-display font-semibold text-xl sm:text-2xl text-[#F4F5FA] tracking-tight pt-6 pb-2 border-b border-[rgba(244,245,250,0.08)]"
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
                className="scroll-mt-24 font-display font-semibold text-lg sm:text-xl text-[#F4F5FA] pt-4"
                style={{ color: accentHex }}
              >
                {renderInline(block.text, key)}
              </h3>
            );
          }
          return (
            <h4
              key={key}
              className="font-accent font-semibold text-base text-[#F4F5FA] pt-3"
            >
              {renderInline(block.text, key)}
            </h4>
          );
        }

        if (block.type === 'paragraph') {
          return (
            <p key={key} className="text-[#C8CEE3] leading-[1.8]">
              {renderInline(block.text, key)}
            </p>
          );
        }

        if (block.type === 'blockquote') {
          const combined = block.lines.join('\n');
          const isAnswerKey = /respuesta correcta/i.test(combined);
          return (
            <blockquote
              key={key}
              className={`rounded-xl px-5 py-4 border-l-2 space-y-2 text-sm sm:text-[15px] ${
                isAnswerKey
                  ? 'bg-[#0F1E28]/70 border-[#00E5FF] text-[#DCEBF2]'
                  : 'bg-[#12172B]/80 border-[#7653D6] text-[#C8CEE3]'
              }`}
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
          return (
            <ul key={key} className="space-y-2 pl-5 list-disc marker:text-[#7653D6]">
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
                            ? 'bg-[#00E5FF]/20 border-[#00E5FF] text-[#00E5FF]'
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
                  <li key={`${key}-li-${itemIdx}`} className="leading-relaxed text-[#C8CEE3]">
                    {renderInline(item, `${key}-li-${itemIdx}`)}
                  </li>
                );
              })}
            </ul>
          );
        }

        if (block.type === 'ol') {
          return (
            <ol key={key} className="space-y-2 pl-6 list-decimal marker:text-[#00E5FF] marker:font-mono-tabular">
              {block.items.map((item, itemIdx) => (
                <li key={`${key}-ol-${itemIdx}`} className="leading-relaxed text-[#C8CEE3] pl-1">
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
              className="my-6 overflow-x-auto rounded-xl border border-[rgba(244,245,250,0.1)] bg-[#0C1020]/80"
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
                    <tr
                      key={`${key}-tr-${rIdx}`}
                      className="hover:bg-[#141A33]/60 transition-colors"
                    >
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
      })}
    </article>
  );
}
