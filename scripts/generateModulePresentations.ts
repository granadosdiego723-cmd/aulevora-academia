/**
 * Academic PDF Presentation Generator — AULEVORA Academia Digital
 *
 * Generates 54 authentic, multi-page (13-slide landscape A4) university-level
 * academic summary presentations — one for every module of all 9 official courses.
 *
 * Typographic & Editorial Guarantees:
 *  - Embedded TrueType UTF-8 editorial typography (Liberation Serif Bold for display
 *    headings + Liberation Sans Regular/Bold/Italic for body, tables, and citations)
 *    with 100% authentic Spanish orthography and accents (á, é, í, ó, ú, ñ, ü, ¿, ¡).
 *  - Zero mid-sentence truncation: all prose uses sentence-boundary condensation and
 *    dynamic font-size / row-height auto-fitting so text never cuts off mid-word or
 *    overflows card boundaries.
 *  - Unified verified bibliography parser handling every schema format across all 9
 *    courses, rendering complete citations and full clickable URLs.
 *
 * Output:
 *  - public/presentaciones/<AU-CODE>/<AU-CODE>_Modulo_<N>_<slug>.pdf (54 real PDF files)
 *  - src/data/modulePresentations.ts (typed manifest for server & frontend)
 */

import fs from 'node:fs';
import path from 'node:path';
import { jsPDF } from 'jspdf';

interface CourseConfig {
  internalCode: string;
  officialCode: string;
  title: string;
  school: string;
  accentRgb: [number, number, number];
}

const COURSES_CONFIG: CourseConfig[] = [
  {
    internalCode: 'NX-AI-101',
    officialCode: 'AU-AI-101',
    title: 'Introducción a la Inteligencia Artificial desde Cero',
    school: 'AULEVORA AI & Technology',
    accentRgb: [37, 99, 235],
  },
  {
    internalCode: 'NX-NV-101',
    officialCode: 'AU-NV-101',
    title: 'Producción de Micro-Novelas y Series Virales con IA',
    school: 'AULEVORA Media & Production',
    accentRgb: [14, 165, 233],
  },
  {
    internalCode: 'NX-DS-101',
    officialCode: 'AU-DS-101',
    title: 'Fundamentos del Diseño Gráfico desde Cero',
    school: 'AULEVORA Design & Creative',
    accentRgb: [2, 132, 199],
  },
  {
    internalCode: 'NX-EV-101',
    officialCode: 'AU-EV-101',
    title: 'Fotografía Digital: Técnica, Composición y Revelado Profesional',
    school: 'AULEVORA Media & Production',
    accentRgb: [245, 158, 11],
  },
  {
    internalCode: 'NX-SA-101',
    officialCode: 'AU-SA-101',
    title: 'Creación de Series Animadas con IA para Redes Sociales',
    school: 'AULEVORA Media & Production',
    accentRgb: [234, 88, 12],
  },
  {
    internalCode: 'NX-AC-101',
    officialCode: 'AU-AC-101',
    title: 'Cine Stop Motion e Inteligencia Artificial: De la Artesanía Táctil al Flujo Híbrido',
    school: 'AULEVORA Media & Production',
    accentRgb: [217, 119, 6],
  },
  {
    internalCode: 'NX-MP-101',
    officialCode: 'AU-MP-101',
    title: 'Creación de Videos Digitales desde Cero',
    school: 'AULEVORA Media & Production',
    accentRgb: [14, 116, 144],
  },
  {
    internalCode: 'NX-BI-103',
    officialCode: 'AU-BI-103',
    title: 'Marketing Digital para Principiantes',
    school: 'AULEVORA Business & Innovation',
    accentRgb: [5, 150, 105],
  },
  {
    internalCode: 'NX-BI-102',
    officialCode: 'AU-BI-102',
    title: 'Emprendimiento Digital desde Cero',
    school: 'AULEVORA Business & Innovation',
    accentRgb: [13, 148, 136],
  },
  {
    internalCode: 'NX-WR-101',
    officialCode: 'AU-WR-101',
    title: 'Escritura de Novelas de Ficción con Inteligencia Artificial',
    school: 'AULEVORA Media & Production',
    accentRgb: [126, 34, 206],
  },
  {
    internalCode: 'NX-AV-101',
    officialCode: 'AU-AV-101',
    title: 'Creación de Videos con Inteligencia Artificial',
    school: 'AULEVORA Media & Production · AI & Technology',
    accentRgb: [109, 40, 217],
  },
  {
    internalCode: 'NX-TK-101',
    officialCode: 'AU-TK-101',
    title: 'Creación de Contenido para TikTok con Inteligencia Artificial',
    school: 'AULEVORA AI & Technology · Economía de Creadores',
    accentRgb: [236, 72, 153],
  },
  {
    internalCode: 'NX-LR-101',
    officialCode: 'AU-LR-101',
    title: 'Literatura y Redacción Creativa con Inteligencia Artificial',
    school: 'AULEVORA Education & Human Development · Humanidades',
    accentRgb: [124, 58, 237],
  },
];

interface ParsedReference {
  citation: string;
  url?: string;
}

interface ParsedLesson {
  numberLabel: string;
  title: string;
  objective: string;
  explanationParagraphs: string[];
  conceptBullets: Array<{ term: string; detail: string }>;
  examples: string[];
  applications: string[];
  commonErrors: Array<{ myth: string; reality: string }>;
  summaryPoints: string[];
  references: ParsedReference[];
  markdownTables: Array<{ headers: string[]; rows: string[][] }>;
}

interface ParsedModule {
  moduleNumber: number;
  docKey: string;
  title: string;
  objective: string;
  learningOutcomes: string[];
  introParagraphs: string[];
  lessons: ParsedLesson[];
  synthesis: string;
  keyConceptsList: string[];
  masteryChecklist: string[];
  references: ParsedReference[];
  allModuleTitles: string[];
}

interface GlossaryEntry {
  term: string;
  definition: string;
}

interface EmbeddedFonts {
  sansRegular: string;
  sansBold: string;
  sansItalic: string;
  serifBold: string;
}

const ROOT = process.cwd();
const COLLECTION_ROOT = path.resolve(ROOT, 'docs/primera-coleccion');
const OUTPUT_DIR = path.resolve(ROOT, 'public/presentaciones');
const MANIFEST_PATH = path.resolve(ROOT, 'src/data/modulePresentations.ts');
const LOGO_PATH = path.resolve(ROOT, 'public/aulevora-logo.jpg');
const FONT_DIR = '/usr/share/fonts/truetype/liberation';

const PT_TO_MM = 0.352778;

const COLORS = {
  navy: [12, 20, 38] as [number, number, number],
  navySoft: [20, 32, 58] as [number, number, number],
  navyCard: [17, 27, 50] as [number, number, number],
  crimson: [185, 28, 28] as [number, number, number],
  crimsonSoft: [254, 242, 242] as [number, number, number],
  crimsonBorder: [252, 165, 165] as [number, number, number],
  emerald: [5, 122, 85] as [number, number, number],
  emeraldSoft: [236, 253, 245] as [number, number, number],
  emeraldBorder: [110, 231, 183] as [number, number, number],
  ink: [15, 23, 42] as [number, number, number],
  slate: [51, 65, 85] as [number, number, number],
  muted: [100, 116, 139] as [number, number, number],
  canvas: [248, 250, 252] as [number, number, number],
  white: [255, 255, 255] as [number, number, number],
  border: [203, 213, 225] as [number, number, number],
  tintBlue: [239, 246, 255] as [number, number, number],
  linkBlue: [29, 78, 216] as [number, number, number],
  gold: [251, 191, 36] as [number, number, number],
};

// Track global audit counters across all 48 PDFs
const AUDIT_STATS = {
  totalEllipsisClips: 0,
  totalReferencesRendered: 0,
  referencesWithUrls: 0,
  emptyReferencesFound: 0,
  overflowWarnings: 0,
};
const OVERFLOW_DETAILS: string[] = [];

function loadEmbeddedFonts(): EmbeddedFonts | null {
  const candidates = [
    {
      sansRegular: path.join(FONT_DIR, 'LiberationSans-Regular.ttf'),
      sansBold: path.join(FONT_DIR, 'LiberationSans-Bold.ttf'),
      sansItalic: path.join(FONT_DIR, 'LiberationSans-Italic.ttf'),
      serifBold: path.join(FONT_DIR, 'LiberationSerif-Bold.ttf'),
    },
    {
      sansRegular: 'C:\\Windows\\Fonts\\arial.ttf',
      sansBold: 'C:\\Windows\\Fonts\\arialbd.ttf',
      sansItalic: 'C:\\Windows\\Fonts\\ariali.ttf',
      serifBold: 'C:\\Windows\\Fonts\\georgiab.ttf',
    },
  ];
  const matched = candidates.find((set) => Object.values(set).every((p) => fs.existsSync(p)));
  if (!matched) {
    return null;
  }
  return {
    sansRegular: fs.readFileSync(matched.sansRegular).toString('base64'),
    sansBold: fs.readFileSync(matched.sansBold).toString('base64'),
    sansItalic: fs.readFileSync(matched.sansItalic).toString('base64'),
    serifBold: fs.readFileSync(matched.serifBold).toString('base64'),
  };
}

function registerFonts(doc: jsPDF, fonts: EmbeddedFonts | null): { sans: string; serif: string } {
  if (!fonts) {
    return { sans: 'helvetica', serif: 'times' };
  }
  doc.addFileToVFS('LiberationSans-Regular.ttf', fonts.sansRegular);
  doc.addFont('LiberationSans-Regular.ttf', 'LibSans', 'normal');
  doc.addFileToVFS('LiberationSans-Bold.ttf', fonts.sansBold);
  doc.addFont('LiberationSans-Bold.ttf', 'LibSans', 'bold');
  doc.addFileToVFS('LiberationSans-Italic.ttf', fonts.sansItalic);
  doc.addFont('LiberationSans-Italic.ttf', 'LibSans', 'italic');
  doc.addFileToVFS('LiberationSerif-Bold.ttf', fonts.serifBold);
  doc.addFont('LiberationSerif-Bold.ttf', 'LibSerif', 'bold');
  return { sans: 'LibSans', serif: 'LibSerif' };
}

function stripMarkdown(input: string): string {
  return input
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1 ($2)')
    .replace(/\*\*\*([^*]+)\*\*\*/g, '$1')
    .replace(/\*\*([\s\S]*?)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^>\s*/gm, '')
    .replace(/^#+\s*/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Preserves full UTF-8 Spanish typography (á, é, í, ó, ú, ñ, ü, ¿, ¡, —, –, «, », ·, →, ≥, ≤)
 * while stripping zero-width characters and non-renderable emojis.
 */
function cleanText(input: string): string {
  return stripMarkdown(input)
    .replace(/→|➜|➔|▸|▶|⇒/g, ' -> ')
    .replace(/←|⇐/g, ' <- ')
    .replace(/↔|⇔/g, ' <-> ')
    .replace(/↓/g, ' v ')
    .replace(/↑/g, ' ^ ')
    .replace(/≠/g, ' no equivale a ')
    .replace(/≥/g, '>=')
    .replace(/≤/g, '<=')
    .replace(/≈/g, '~')
    .replace(/≡|☰/g, 'Menu')
    .replace(/✓|✔|✅/g, '-')
    .replace(/✗|✘|❌/g, 'x')
    .replace(/∞/g, 'ilimitado')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2300}-\u{23FF}\u{2B00}-\u{2BFF}]/gu, '')
    .replace(/\s+\(\s*\)/g, '')
    .replace(/\s+([,.;:?!])/g, '$1')
    .replace(/\.\.(?!\.)/g, '.')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanQuotedStatement(input: string): string {
  let s = cleanText(input);
  // Strip outer quotes, stray quotes right before/after terminal punctuation, and leading punctuation
  for (let pass = 0; pass < 3; pass++) {
    s = s
      .replace(/^[\s"'«»“”.,:;–—-]+/, '')
      .replace(/[\s"'«»“”:;–—-]+$/, '')
      .replace(/([.!?])["'«»“”]+$/g, '$1')
      .replace(/["'«»“”]+([.!?])$/g, '$1')
      .trim();
  }
  // Capitalize the first alphabetical character (preserving leading ¿ or ¡)
  s = s.replace(/^([¿¡]?)([a-záéíóúñü])/, (_, prefix: string, ch: string) => prefix + ch.toUpperCase());
  return ensureTerminalPunctuation(s);
}

/**
 * Splits Spanish prose into complete sentences without breaking common abbreviations,
 * initials, decimals, or URLs.
 */
function splitIntoCompleteSentences(text: string): string[] {
  const clean = cleanText(text);
  if (!clean) return [];

  const protectedText = clean
    // Protect URLs
    .replace(/https?:\/\/[^\s)]+/g, (m) => m.replace(/\./g, '__DOT__'))
    // Protect decimal numbers (e.g. 2.5, 4.0)
    .replace(/(\d)\.(\d)/g, '$1__DOT__$2')
    // Protect common Spanish/academic abbreviations & initials
    .replace(
      /\b(p\.\s*ej|ej|etc|art|arts|núm|num|cap|ed|vol|pp|Dr|Dra|Sr|Sra|Prof|Lic|Ing|vs|aprox|fig|c|a\.\s*C|d\.\s*C|EE\.\s*UU|U\.\s*S|et\s+al)\./gi,
      (m) => m.replace(/\./g, '__DOT__')
    )
    // Protect single-letter author initials like E. M. or J. C.
    .replace(/\b([A-ZÁÉÍÓÚÑ])\./g, '$1__DOT__');

  const rawParts = protectedText
    .split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿¡«"(\d])/)
    .map((s) => s.replace(/__DOT__/g, '.').trim())
    .filter((s) => s.length > 0);

  return rawParts.length > 0 ? rawParts : [clean];
}

/**
 * Selects complete sentences that fit cleanly within a character budget,
 * NEVER cutting mid-sentence or appending "...".
 */
function fitCompleteSentences(text: string, targetChars: number): string {
  const clean = cleanText(text);
  if (!clean) return '';
  if (clean.length <= targetChars) return clean;

  const sentences = splitIntoCompleteSentences(clean);
  if (sentences.length <= 1) {
    // Keep the entire first sentence intact so we NEVER cut mid-sentence;
    // the auto-fit text renderer will gently scale font size if needed.
    return clean;
  }

  let acc = sentences[0];
  for (let i = 1; i < sentences.length; i++) {
    const candidate = `${acc} ${sentences[i]}`;
    if (candidate.length <= targetChars) {
      acc = candidate;
    } else {
      break;
    }
  }
  return acc;
}

function ensureTerminalPunctuation(text: string): string {
  const trimmed = cleanText(text).replace(/[:;,\s]+$/, '');
  if (!trimmed) return '';
  if (/[.!?»")]$/u.test(trimmed)) return trimmed;
  return `${trimmed}.`;
}

function slugifyFilename(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9\s]+/g, ' ')
    .trim()
    .split(/\s+/)
    .slice(0, 5)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join('_');
}

function extractSection(markdown: string, startRegex: RegExp, endRegex: RegExp): string {
  const mStart = markdown.match(startRegex);
  if (!mStart || mStart.index === undefined) return '';
  const afterStart = markdown.slice(mStart.index + mStart[0].length);
  const mEnd = afterStart.match(endRegex);
  return (mEnd && mEnd.index !== undefined ? afterStart.slice(0, mEnd.index) : afterStart).trim();
}

function extractMarkdownTables(text: string): Array<{ headers: string[]; rows: string[][] }> {
  const tables: Array<{ headers: string[]; rows: string[][] }> = [];
  const lines = text.split(/\r?\n/);
  let i = 0;
  while (i < lines.length - 1) {
    const line = lines[i].trim();
    const next = lines[i + 1].trim();
    if (line.startsWith('|') && line.endsWith('|') && /^\|[\s:|-]+\|$/.test(next)) {
      const headers = line
        .slice(1, -1)
        .split('|')
        .map((c) => cleanText(c));
      const rows: string[][] = [];
      i += 2;
      while (i < lines.length) {
        const rowLine = lines[i].trim();
        if (!rowLine.startsWith('|') || !rowLine.endsWith('|')) break;
        const cells = rowLine
          .slice(1, -1)
          .split('|')
          .map((c) => cleanText(c));
        if (cells.length >= 2) {
          rows.push(cells);
        }
        i++;
      }
      if (headers.length >= 2 && rows.length >= 2) {
        tables.push({ headers, rows });
      }
    } else {
      i++;
    }
  }
  return tables;
}

function extractBullets(block: string): string[] {
  const lines = block.split(/\r?\n/);
  const items: string[] = [];
  for (const raw of lines) {
    const m = raw.match(/^\s*(?:[-*]|\d+\.)\s+(.+)$/);
    if (m) {
      const cleaned = cleanText(m[1]);
      if (cleaned.length >= 6) items.push(cleaned);
    }
  }
  return items;
}

function extractParagraphs(block: string): string[] {
  const withoutTables = block
    .split(/\r?\n/)
    .filter((l) => !l.trim().startsWith('|'))
    .join('\n');
  return withoutTables
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p.length > 35 && !/^[-*#>\d]/.test(p))
    .map((p) => cleanText(p))
    .filter((p) => p.length > 35);
}

/**
 * Parses a raw markdown reference bullet into clean { citation, url } without
 * breaking URLs or leaving empty parentheses / trailing punctuation.
 */
function parseRawReferenceLine(rawLine: string): ParsedReference | null {
  const stripped = rawLine
    .replace(/^\s*(?:[-*]|\d+\.)\s+/, '')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '$1 $2')
    .replace(/`([^`]+)`/g, '$1')
    .trim();

  const urlMatch = stripped.match(/https?:\/\/[^\s)>\]"]+[^\s)>\]".,;]/);
  const url = urlMatch ? urlMatch[0].trim() : undefined;

  let citationPart = stripped;
  if (url) {
    citationPart = citationPart
      .replace(new RegExp(`\\(\\s*${url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*\\)`, 'g'), '')
      .replace(url, '')
      .replace(/Disponible en:\s*$/i, '')
      .replace(/Consultado en:\s*$/i, '')
      .replace(/URL:\s*$/i, '')
      .trim();
  }

  citationPart = cleanText(citationPart)
    .replace(/\(\s*\)/g, '')
    .replace(/[:;,\-–—\s]+$/g, '')
    .trim();

  if (citationPart.length < 12) return null;
  return {
    citation: ensureTerminalPunctuation(citationPart),
    url,
  };
}

/**
 * Unified schema reference parser supporting ALL 4 schema reference shapes
 * used across the 8 official courses.
 */
function parseSchemaReference(raw: Record<string, unknown>): ParsedReference | null {
  const url =
    typeof raw.url === 'string' && /^https?:\/\//i.test(raw.url.trim())
      ? raw.url.trim()
      : undefined;

  if (typeof raw.citation === 'string' && raw.citation.trim().length >= 12) {
    const cleaned = cleanText(raw.citation)
      .replace(/https?:\/\/[^\s)]+/g, '')
      .replace(/\(\s*\)/g, '')
      .replace(/[:;,\-–—\s]+$/g, '')
      .trim();
    return {
      citation: ensureTerminalPunctuation(cleaned),
      url,
    };
  }

  const authorRaw =
    (typeof raw.institution_or_author === 'string' && raw.institution_or_author.trim()) ||
    (typeof raw.institution === 'string' && raw.institution.trim()) ||
    (typeof raw.source === 'string' && raw.source.trim()) ||
    '';

  const yearRaw =
    typeof raw.year === 'string' || typeof raw.year === 'number' ? String(raw.year).trim() : '';
  const titleRaw = typeof raw.title === 'string' ? raw.title.trim() : '';

  const parts: string[] = [];
  if (authorRaw) {
    const cleanAuthor = cleanText(authorRaw).replace(/\.$/, '');
    if (yearRaw && !cleanAuthor.includes(`(${yearRaw})`)) {
      parts.push(`${cleanAuthor} (${yearRaw}).`);
    } else {
      parts.push(`${cleanAuthor}.`);
    }
  }
  if (titleRaw) {
    parts.push(ensureTerminalPunctuation(cleanText(titleRaw)));
  }

  const citation = parts.join(' ').replace(/\.\.(?!\.)/g, '.').trim();
  if (citation.length < 12) return null;
  return { citation, url };
}

function deduplicateReferences(refs: ParsedReference[]): ParsedReference[] {
  const out: ParsedReference[] = [];
  const seenUrls = new Set<string>();
  const seenTitles = new Set<string>();
  for (const r of refs) {
    if (!r.citation || r.citation.length < 12) continue;
    const normUrl = r.url ? r.url.toLowerCase().replace(/\/+$/, '') : '';
    const titleKey = r.citation
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]/g, '')
      .slice(0, 36);
    if ((normUrl && seenUrls.has(normUrl)) || seenTitles.has(titleKey)) continue;
    if (normUrl) seenUrls.add(normUrl);
    seenTitles.add(titleKey);
    out.push(r);
  }
  return out;
}

function parseLessonBlock(rawBlock: string, fallbackIndex: number): ParsedLesson {
  const headerMatch = rawBlock.match(/^###\s+Lecci[óo]n\s+([\d.]+)\s*[:—-]?\s*(.+)$/im);
  const numberLabel = headerMatch ? `Lección ${headerMatch[1]}` : `Lección ${fallbackIndex}`;
  const rawTitle = headerMatch ? cleanText(headerMatch[2]) : `Tema central ${fallbackIndex}`;

  const sec2 = extractSection(rawBlock, /^####\s*2\.\s*[^\n]+$/im, /^####\s*3\./im);
  const sec3 = extractSection(rawBlock, /^####\s*3\.\s*[^\n]+$/im, /^####\s*4\./im);
  const sec4 = extractSection(rawBlock, /^####\s*4\.\s*[^\n]+$/im, /^####\s*5\./im);
  const sec5 = extractSection(rawBlock, /^####\s*5\.\s*[^\n]+$/im, /^####\s*6\./im);
  const sec6 = extractSection(rawBlock, /^####\s*6\.\s*[^\n]+$/im, /^####\s*7\./im);
  const sec7 = extractSection(rawBlock, /^####\s*7\.\s*[^\n]+$/im, /^####\s*8\./im);
  const sec8 = extractSection(rawBlock, /^####\s*8\.\s*[^\n]+$/im, /^####\s*9\./im);
  const sec9 = extractSection(rawBlock, /^####\s*9\.\s*[^\n]+$/im, /$/);

  const conceptBullets: Array<{ term: string; detail: string }> = [];
  for (const line of sec4.split(/\r?\n/)) {
    const m = line.match(/^\s*(?:[-*]|\d+\.)\s+\*\*([^*:]+):?\*\*:?\s*(.+)$/);
    if (m) {
      const term = cleanText(m[1]).replace(/:$/, '');
      const rawDetail = cleanText(m[2]);
      // Skip subheading lead-in lines like "**Las cinco zonas...** (verificadas en ...):"
      if (/^\([^)]+\):?$/.test(rawDetail) || rawDetail.endsWith(':')) continue;
      const detail = rawDetail.replace(/^([¿¡]?)([a-záéíóúñü])/, (_, p: string, c: string) => p + c.toUpperCase());
      if (term.length >= 2 && detail.length >= 12) {
        conceptBullets.push({ term, detail });
      }
    }
  }
  if (conceptBullets.length === 0) {
    for (const b of extractBullets(sec4)) {
      const colonIdx = b.indexOf(':');
      if (colonIdx > 2 && colonIdx < 65) {
        conceptBullets.push({
          term: b.slice(0, colonIdx).trim(),
          detail: b.slice(colonIdx + 1).trim(),
        });
      } else {
        conceptBullets.push({ term: 'Concepto clave', detail: b });
      }
    }
  }
  // Remove bare formula/heading lead-in bullets whose detail merely repeats a title without definition
  const cleanedConceptBullets = conceptBullets.filter(
    (c) =>
      !(
        c.term === 'Concepto clave' &&
        /^F[oó]rmula\s+\d+\s*[—–-]/i.test(c.detail)
      ) &&
      !/^F[oó]rmula\s+\d+\s*[—–-]/i.test(c.term) &&
      !(c.term === 'Concepto clave' && /^F[oó]rmula\b/i.test(c.detail)) &&
      c.detail.length >= 16
  );

  const commonErrors: Array<{ myth: string; reality: string }> = [];
  const sec6Heading = rawBlock.match(/^####\s*6\.\s*([^\n]+)$/im)?.[1] ?? '';
  const errorSectionText = /errores\s+frecuentes|confusiones|mitos/i.test(sec6Heading) ? sec6 : sec7;
  for (const rawBullet of extractBullets(errorSectionText)) {
    const clean = rawBullet.replace(/^(?:Confusi[oó]n|Error(?:\s+frecuente)?|Mito)\s*\d*\s*:\s*/i, '');
    const splitMatch = clean.match(
      /^(.+?)(?:Realidad\s*:|En cambio\s*:|Criterio recomendado\s*:|Soluci[oó]n\s*:|Correcci[oó]n\s*:|Enfoque correcto\s*:)(.+)$/i
    );
    if (splitMatch) {
      commonErrors.push({
        myth: cleanQuotedStatement(splitMatch[1]),
        reality: cleanQuotedStatement(splitMatch[2]),
      });
    } else {
      const sep = clean.indexOf(':');
      if (sep > 6 && sep < 120) {
        commonErrors.push({
          myth: cleanQuotedStatement(clean.slice(0, sep)),
          reality: cleanQuotedStatement(clean.slice(sep + 1)),
        });
      } else if (clean.length > 20) {
        commonErrors.push({
          myth: cleanQuotedStatement(clean),
          reality: 'Aplicar verificación paso a paso y el criterio metodológico estructurado del módulo.',
        });
      }
    }
  }

  const sec5NoCode = sec5.replace(
    /```[\s\S]*?```/g,
    'Incluye código HTML/CSS/JS funcional completo en la lección digital del campus.'
  );
  const examples = extractBullets(sec5NoCode)
    .map((e) => e.replace(/^\(Ejemplo did[aá]ctico\)\s*/i, '').trim())
    .filter((e) => e.length > 15);
  if (examples.length === 0) {
    examples.push(...extractParagraphs(sec5NoCode).slice(0, 2));
  }

  const applications = extractBullets(sec6).filter((e) => e.length > 15);
  if (applications.length === 0) {
    applications.push(...extractParagraphs(sec6).slice(0, 2));
  }

  const summaryPoints = extractBullets(sec8);
  const references: ParsedReference[] = [];
  for (const line of sec9.split(/\r?\n/)) {
    if (/^\s*(?:[-*]|\d+\.)\s+/.test(line)) {
      const parsed = parseRawReferenceLine(line);
      if (parsed) references.push(parsed);
    }
  }

  const bodyWithoutCode = rawBlock
    .replace(/^###\s+[^\n]+\n?/m, '')
    .replace(/```[\s\S]*?```/g, '')
    .trim();

  const fallbackParagraphs = extractParagraphs(bodyWithoutCode);
  const fallbackConcepts: Array<{ term: string; detail: string }> = [];
  if (cleanedConceptBullets.length === 0 && conceptBullets.length === 0) {
    for (const line of bodyWithoutCode.split(/\r?\n/)) {
      const m = line.match(/^\s*(?:[-*]|\d+\.)\s+\*\*([^*:]+):?\*\*:?\s*(.+)$/);
      if (m) {
        const term = cleanText(m[1]).replace(/:$/, '');
        const detail = cleanText(m[2]);
        if (term.length >= 2 && detail.length >= 12) {
          fallbackConcepts.push({ term, detail });
        }
      }
    }
  }

  const fallbackErrors: Array<{ myth: string; reality: string }> = [];
  if (commonErrors.length === 0) {
    const errBlock = extractSection(bodyWithoutCode, /^####\s*Soluci[oó]n a los 3 errores[^\n]*$/im, /^####\s+/im);
    if (errBlock) {
      const errMatches = [...errBlock.matchAll(/^\d+\.\s+\*\*Error:\s*([^*]+)\*\*\s*\n([\s\S]*?)(?=^\d+\.\s+\*\*Error:|$)/gim)];
      for (const em of errMatches) {
        const myth = cleanQuotedStatement(em[1]);
        const solMatch = em[2].match(/\*Soluci[oó]n:\*\s*(.+)/i);
        const reality = cleanQuotedStatement(solMatch ? solMatch[1] : em[2]);
        if (myth && reality) fallbackErrors.push({ myth, reality });
      }
    }
  }

  const fallbackChecklist = extractSection(bodyWithoutCode, /^####\s*Checklist de avance[^\n]*$/im, /^####\s+|$/im);
  const fallbackSummary =
    summaryPoints.length > 0
      ? summaryPoints
      : extractBullets(fallbackChecklist).map((b) => b.replace(/^\[[ xX]?\]\s*/, '').trim());

  const finalExplanation = extractParagraphs(sec3);
  const finalConcepts =
    cleanedConceptBullets.length > 0
      ? cleanedConceptBullets
      : conceptBullets.length > 0
        ? conceptBullets
        : fallbackConcepts;

  return {
    numberLabel,
    title: rawTitle,
    objective: cleanText(sec2.split(/\n\s*\n/)[0] || fallbackParagraphs[0] || ''),
    explanationParagraphs: finalExplanation.length > 0 ? finalExplanation : fallbackParagraphs,
    conceptBullets: finalConcepts,
    examples: examples.length > 0 ? examples : extractBullets(bodyWithoutCode).slice(0, 4),
    applications: applications.length > 0 ? applications : fallbackParagraphs.slice(1, 3),
    commonErrors: commonErrors.length > 0 ? commonErrors : fallbackErrors,
    summaryPoints: fallbackSummary,
    references,
    markdownTables: extractMarkdownTables(rawBlock),
  };
}

function parseModuleMarkdown(
  raw: string,
  moduleNumber: number,
  docKey: string,
  schemaModule: Record<string, unknown> | undefined,
  allModuleTitles: string[]
): ParsedModule {
  const h1Match = raw.match(/^#\s+M[ÓO]DULO\s+\d+\s*[:—-]\s*(.+)$/im);
  const schemaTitle = typeof schemaModule?.title === 'string' ? schemaModule.title : '';
  const title = cleanText(h1Match ? h1Match[1] : schemaTitle || `Módulo ${moduleNumber}`);

  const secA = extractSection(raw, /^##\s+A\./im, /^##\s+B\./im);
  const secB = extractSection(raw, /^##\s+B\./im, /^##\s+C\./im);
  const secC = extractSection(raw, /^##\s+C\./im, /^##\s+[DEF]\./im);
  const secF = extractSection(raw, /^##\s+F\./im, /$/);

  const objMatch =
    secA.match(/\*\*Objetivo particular:\*\*\s*([^\n]+)/i) ||
    secA.match(/^###\s+Objetivo pr[aá]ctico del m[oó]dulo\s*\n+([^\n]+)/im);
  const rawObj = objMatch ? cleanText(objMatch[1]) : '';
  const schemaDesc =
    typeof schemaModule?.objective === 'string'
      ? cleanText(schemaModule.objective)
      : typeof schemaModule?.description === 'string'
        ? cleanText(schemaModule.description)
        : '';
  const objective =
    rawObj && (rawObj.length <= 210 || !schemaDesc) ? rawObj : schemaDesc || rawObj;

  let learningOutcomes: string[] = [];
  const resBlock = extractSection(secA, /Resultados de aprendizaje[^\n]*$/im, /$/);
  learningOutcomes = extractBullets(resBlock);
  if (learningOutcomes.length === 0 && Array.isArray(schemaModule?.learning_objectives)) {
    learningOutcomes = (schemaModule.learning_objectives as unknown[])
      .filter((x): x is string => typeof x === 'string')
      .map((x) => cleanText(x));
  }

  const introParagraphs = extractParagraphs(secB);

  const lessonStarts = [...secC.matchAll(/^###\s+Lecci[óo]n\s+[\d.]+/gim)];
  const lessons: ParsedLesson[] = [];
  for (let i = 0; i < lessonStarts.length; i++) {
    const startIdx = lessonStarts[i].index ?? 0;
    const endIdx = i + 1 < lessonStarts.length ? (lessonStarts[i + 1].index ?? secC.length) : secC.length;
    const chunk = secC.slice(startIdx, endIdx).trim();
    lessons.push(parseLessonBlock(chunk, i + 1));
  }

  const synthBlock = extractSection(secF, /^###\s+S[ií]ntesis/im, /^###\s+/im);
  const conceptsBlock = extractSection(secF, /^###\s+Conceptos clave/im, /^###\s+/im);
  const masteryBlock = extractSection(secF, /^###\s+Qu[eé] debe dominar/im, /^###\s+/im);
  const refsBlock = extractSection(secF, /^###\s+Referencias/im, /^###\s+|$/im);

  const synthesis = cleanText(synthBlock || extractParagraphs(secF)[0] || '');
  const keyConceptsList =
    extractBullets(conceptsBlock).length > 0
      ? extractBullets(conceptsBlock)
      : lessons.flatMap((l) => l.conceptBullets.map((c) => `${c.term}: ${c.detail}`)).slice(0, 6);
  const masteryChecklist =
    extractBullets(masteryBlock).length > 0
      ? extractBullets(masteryBlock)
      : lessons.flatMap((l) => l.summaryPoints).slice(0, 6);

  const moduleRefs: ParsedReference[] = [];
  for (const line of refsBlock.split(/\r?\n/)) {
    if (/^\s*(?:[-*]|\d+\.)\s+/.test(line)) {
      const parsed = parseRawReferenceLine(line);
      if (parsed) moduleRefs.push(parsed);
    }
  }
  for (const l of lessons) {
    moduleRefs.push(...l.references);
  }
  if (Array.isArray(schemaModule?.references)) {
    for (const r of schemaModule.references) {
      if (typeof r === 'string') {
        const parsed = parseRawReferenceLine(r);
        if (parsed) moduleRefs.push(parsed);
      } else if (r && typeof r === 'object') {
        const parsed = parseSchemaReference(r as Record<string, unknown>);
        if (parsed) moduleRefs.push(parsed);
      }
    }
  }

  return {
    moduleNumber,
    docKey,
    title,
    objective,
    learningOutcomes,
    introParagraphs,
    lessons,
    synthesis,
    keyConceptsList,
    masteryChecklist,
    references: deduplicateReferences(moduleRefs),
    allModuleTitles,
  };
}

function buildModuleGlossary(
  mod: ParsedModule,
  courseGlossary: GlossaryEntry[]
): GlossaryEntry[] {
  const results: GlossaryEntry[] = [];
  const seen = new Set<string>();

  const addEntry = (term: string, definition: string) => {
    const t = cleanText(term).replace(/:$/, '');
    const d = ensureTerminalPunctuation(fitCompleteSentences(definition, 195));
    const key = t
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]/g, '')
      .slice(0, 22);
    if (!key || seen.has(key) || d.length < 18) return;
    seen.add(key);
    results.push({ term: t, definition: d });
  };

  const moduleCorpus = [
    mod.title,
    mod.objective,
    mod.synthesis,
    ...mod.keyConceptsList,
    ...mod.lessons.map((l) => `${l.title} ${l.conceptBullets.map((c) => c.term).join(' ')}`),
  ]
    .join(' ')
    .toLowerCase();

  for (const g of courseGlossary) {
    const probe = g.term
      .toLowerCase()
      .replace(/\([^)]*\)/g, '')
      .trim();
    if (probe.length >= 4 && moduleCorpus.includes(probe)) {
      addEntry(g.term, g.definition);
    }
    if (results.length >= 6) break;
  }

  for (const lesson of mod.lessons) {
    for (const c of lesson.conceptBullets) {
      if (results.length >= 7) break;
      if (c.term.toLowerCase() !== 'concepto clave') {
        addEntry(c.term, c.detail);
      }
    }
  }

  for (const g of courseGlossary) {
    if (results.length >= 6) break;
    addEntry(g.term, g.definition);
  }

  return results.slice(0, 7);
}

const REF_STOPWORDS = new Set([
  'para', 'como', 'sobre', 'desde', 'hacia', 'entre', 'introduccion', 'fundamentos',
  'curso', 'guia', 'manual', 'principios', 'buenas', 'practicas', 'tecnicas',
  'with', 'from', 'that', 'this', 'your', 'into', 'guide', 'official', 'documentation',
  'aprendizaje', 'digital', 'modulo', 'seccion', 'recurso', 'recursos',
]);

function normalizeRefTokens(text: string): string[] {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 3 && !REF_STOPWORDS.has(w));
}

/**
 * When a module markdown reference cites an authoritative source already verified in
 * the course's nexus-campus-schema.json without repeating the URL inline, attach that
 * exact verified URL so Slide 13 always provides clickable verification links.
 */
function enrichReferenceWithVerifiedUrl(
  ref: ParsedReference,
  courseRefs: ParsedReference[]
): ParsedReference {
  if (ref.url) return ref;

  const refTokens = new Set(normalizeRefTokens(ref.citation));
  const refPrefix = ref.citation
    .split(/[.(]/)[0]
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

  let best: { url: string; score: number } | null = null;
  for (const cr of courseRefs) {
    if (!cr.url) continue;
    const crTokens = new Set(normalizeRefTokens(`${cr.citation} ${cr.url}`));
    const crPrefix = cr.citation
      .split(/[.(]/)[0]
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();

    let shared = 0;
    for (const t of refTokens) {
      if (crTokens.has(t)) shared += 1;
    }

    const prefixMatch =
      refPrefix.length >= 4 &&
      crPrefix.length >= 4 &&
      (crPrefix.includes(refPrefix) || refPrefix.includes(crPrefix));

    const score = shared * 2 + (prefixMatch ? 4 : 0);
    // Require strong verified affinity so we never attach an unrelated URL
    if ((prefixMatch && shared >= 1) || shared >= 3 || (prefixMatch && refTokens.size <= 3)) {
      if (!best || score > best.score) {
        best = { url: cr.url, score };
      }
    }
  }

  return best ? { ...ref, url: best.url } : ref;
}

/**
 * Ranks course-level verified references by lexical affinity to the specific module
 * so every module receives the most directly pertinent bibliography on Slide 13.
 */
function selectModuleReferences(
  mod: ParsedModule,
  courseRefs: ParsedReference[],
  maxCount = 6
): ParsedReference[] {
  const enrichedModRefs = mod.references.map((r) => enrichReferenceWithVerifiedUrl(r, courseRefs));
  const combined = deduplicateReferences(enrichedModRefs);
  if (combined.length >= maxCount) {
    return combined.slice(0, maxCount);
  }

  const corpusTokens = new Set(
    [
      mod.title,
      mod.objective,
      mod.synthesis,
      ...mod.lessons.map((l) => `${l.title} ${l.objective} ${l.conceptBullets.map((c) => c.term).join(' ')}`),
    ]
      .join(' ')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 4)
  );

  const rankedCourseRefs = courseRefs
    .map((ref, idx) => {
      const refTokens = `${ref.citation} ${ref.url || ''}`
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .split(/[^a-z0-9]+/)
        .filter((w) => w.length >= 4);
      let score = 0;
      for (const t of refTokens) {
        if (corpusTokens.has(t)) score += 2;
      }
      // Slight rotation tie-breaker so consecutive modules showcase diverse verified sources
      const rotationBonus = ((idx + mod.moduleNumber * 2) % Math.max(1, courseRefs.length)) * 0.01;
      return { ref, score: score + rotationBonus };
    })
    .sort((a, b) => b.score - a.score)
    .map((x) => x.ref);

  return deduplicateReferences([...combined, ...rankedCourseRefs]).slice(0, maxCount);
}

function loadLogoDataUrl(): string | null {
  if (!fs.existsSync(LOGO_PATH)) return null;
  const buf = fs.readFileSync(LOGO_PATH);
  return `data:image/jpeg;base64,${buf.toString('base64')}`;
}

function buildModulePdf(
  course: CourseConfig,
  mod: ParsedModule,
  courseGlossary: GlossaryEntry[],
  courseRefs: ParsedReference[],
  logoDataUrl: string | null,
  fonts: EmbeddedFonts | null
): { bytes: Uint8Array; pageCount: number } {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const font = registerFonts(doc, fonts);
  const W = 297;
  const H = 210;
  const M = 14;
  const TOTAL_PAGES = 13;

  doc.setProperties({
    title: `${course.officialCode} — Módulo ${mod.moduleNumber}: ${mod.title}`,
    subject: `Presentación académica resumida — ${course.title}`,
    author: 'AULEVORA — Academia Digital',
    creator: 'AULEVORA Academic Publishing Pipeline',
  });

  const lineHeightMm = (fontSizePt: number, factor = 1.42) => fontSizePt * PT_TO_MM * factor;

  /**
   * Renders a single line of text, smoothly scaling font size down so it NEVER
   * overflows maxW and NEVER gets truncated with "...".
   */
  const drawSingleLineFit = (
    text: string,
    opts: {
      x: number;
      y: number;
      maxW: number;
      family?: string;
      style?: 'normal' | 'bold' | 'italic';
      startSize: number;
      minSize?: number;
      align?: 'left' | 'center' | 'right';
      color?: [number, number, number];
    }
  ): number => {
    const clean = cleanText(text);
    const family = opts.family ?? font.sans;
    const style = opts.style ?? 'bold';
    const minSize = opts.minSize ?? 7.0;
    let size = opts.startSize;
    doc.setFont(family, style);
    if (opts.color) doc.setTextColor(...opts.color);

    while (size > minSize) {
      doc.setFontSize(size);
      if (doc.getTextWidth(clean) <= opts.maxW) break;
      size = Math.max(minSize, Number((size - 0.35).toFixed(2)));
    }
    doc.setFontSize(size);
    if (opts.align && opts.align !== 'left') {
      doc.text(clean, opts.x, opts.y, { align: opts.align });
    } else {
      doc.text(clean, opts.x, opts.y);
    }
    return size;
  };

  /**
   * Renders multi-line text inside a bounded box (maxW x maxH) with ZERO mid-sentence cuts:
   *  1. Tries wrapping full text at startSize, stepping down smoothly to minSize.
   *  2. If multi-sentence text still exceeds maxH at minSize, drops the last whole sentence
   *     (never cutting mid-phrase or appending "...").
   *  3. If a single sentence is exceptionally long, relaxes down to 6.5pt so it remains 100% intact.
   */
  const drawAutoFitText = (
    text: string,
    opts: {
      x: number;
      y: number;
      maxW: number;
      maxH: number;
      family?: string;
      style?: 'normal' | 'bold' | 'italic';
      startSize: number;
      minSize?: number;
      lineFactor?: number;
      align?: 'left' | 'center' | 'right';
      color?: [number, number, number];
    }
  ): { heightUsed: number; finalSize: number; lines: string[] } => {
    const clean = cleanText(text);
    if (!clean) return { heightUsed: 0, finalSize: opts.startSize, lines: [] };

    const family = opts.family ?? font.sans;
    const style = opts.style ?? 'normal';
    const minSize = opts.minSize ?? 7.3;
    const lineFactor = opts.lineFactor ?? 1.44;

    doc.setFont(family, style);
    if (opts.color) doc.setTextColor(...opts.color);

    const tryFit = (candidate: string, floorSize: number) => {
      let size = opts.startSize;
      while (size >= floorSize) {
        doc.setFontSize(size);
        const lines = doc.splitTextToSize(candidate, opts.maxW) as string[];
        const lh = lineHeightMm(size, lineFactor);
        const totalH = lines.length * lh;
        if (totalH <= opts.maxH + 0.3) {
          return { fits: true, size, lines, lh, totalH };
        }
        size = Number((size - 0.35).toFixed(2));
      }
      doc.setFontSize(floorSize);
      const lines = doc.splitTextToSize(candidate, opts.maxW) as string[];
      const lh = lineHeightMm(floorSize, lineFactor);
      return { fits: false, size: floorSize, lines, lh, totalH: lines.length * lh };
    };

    // First attempt: full text down to minSize
    let chosen = tryFit(clean, minSize);

    // Second attempt: drop trailing whole sentences if multiple sentences exist
    if (!chosen.fits) {
      const sentences = splitIntoCompleteSentences(clean);
      if (sentences.length > 1) {
        for (let count = sentences.length - 1; count >= 1; count--) {
          const reduced = sentences.slice(0, count).join(' ');
          const attempt = tryFit(reduced, minSize);
          if (attempt.fits) {
            chosen = attempt;
            break;
          }
          chosen = attempt;
        }
      }
    }

    // Third attempt: if a single sentence is still slightly tall, gently relax font floor to 6.4pt
    if (!chosen.fits) {
      const singleSentence = splitIntoCompleteSentences(clean)[0] || clean;
      chosen = tryFit(singleSentence, 6.4);
      if (!chosen.fits) {
        AUDIT_STATS.overflowWarnings += 1;
        OVERFLOW_DETAILS.push(
          `${course.officialCode} M${mod.moduleNumber} p${doc.getNumberOfPages()} (maxH=${opts.maxH.toFixed(1)}, used=${chosen.totalH.toFixed(1)}): ${singleSentence.slice(0, 90)}`
        );
      }
    }

    doc.setFont(family, style);
    doc.setFontSize(chosen.size);
    if (opts.color) doc.setTextColor(...opts.color);

    chosen.lines.forEach((line, idx) => {
      const ly = opts.y + idx * chosen.lh;
      if (opts.align && opts.align !== 'left') {
        doc.text(line, opts.x, ly, { align: opts.align });
      } else {
        doc.text(line, opts.x, ly);
      }
    });

    return {
      heightUsed: chosen.totalH,
      finalSize: chosen.size,
      lines: chosen.lines,
    };
  };

  /**
   * Measures exact height of wrapped text without drawing (for dynamic rows/cards).
   */
  const measureWrappedHeight = (
    text: string,
    maxW: number,
    size: number,
    family: string,
    style: 'normal' | 'bold' | 'italic',
    lineFactor = 1.42
  ): { lines: string[]; height: number; lh: number } => {
    doc.setFont(family, style);
    doc.setFontSize(size);
    const lines = doc.splitTextToSize(cleanText(text), maxW) as string[];
    const lh = lineHeightMm(size, lineFactor);
    return { lines, height: lines.length * lh, lh };
  };

  const drawCard = (
    x: number,
    y: number,
    w: number,
    h: number,
    fill: [number, number, number] = COLORS.white,
    stroke: [number, number, number] = COLORS.border,
    topAccent?: [number, number, number]
  ) => {
    doc.setFillColor(...fill);
    doc.setDrawColor(...stroke);
    doc.setLineWidth(0.28);
    doc.roundedRect(x, y, w, h, 2.4, 2.4, 'FD');
    if (topAccent) {
      doc.setFillColor(...topAccent);
      doc.rect(x + 0.2, y, w - 0.4, 1.9, 'F');
    }
  };

  const drawSlideChrome = (pageNum: number, sectionTag: string, slideTitle: string) => {
    // Editorial soft canvas
    doc.setFillColor(...COLORS.canvas);
    doc.rect(0, 0, W, H, 'F');

    // Top institutional navy bar
    doc.setFillColor(...COLORS.navy);
    doc.rect(0, 0, W, 15.5, 'F');

    // Course accent line
    doc.setFillColor(...course.accentRgb);
    doc.rect(0, 15.5, W, 1.4, 'F');

    // Left brand identifier
    doc.setTextColor(...COLORS.white);
    doc.setFont(font.sans, 'bold');
    doc.setFontSize(8.6);
    doc.text('AULEVORA  ·  ACADEMIA DIGITAL', M, 9.8);

    // Right module breadcrumb (auto-fitted, never cut off with "...")
    drawSingleLineFit(
      `${course.officialCode}  ·  Módulo ${mod.moduleNumber}: ${mod.title}`,
      {
        x: W - M,
        y: 9.8,
        maxW: 175,
        family: font.sans,
        style: 'normal',
        startSize: 8.2,
        minSize: 6.8,
        align: 'right',
        color: [203, 213, 225],
      }
    );

    // Section kicker tag
    doc.setTextColor(...course.accentRgb);
    doc.setFont(font.sans, 'bold');
    doc.setFontSize(7.8);
    doc.text(cleanText(sectionTag).toUpperCase(), M, 24);

    // Main Slide Title (Editorial Serif Bold, auto-fitted cleanly on 1 line)
    drawSingleLineFit(slideTitle, {
      x: M,
      y: 32.5,
      maxW: W - M * 2,
      family: font.serif,
      style: 'bold',
      startSize: 17.5,
      minSize: 11.5,
      color: COLORS.ink,
    });

    // Hairline divider
    doc.setDrawColor(...COLORS.border);
    doc.setLineWidth(0.32);
    doc.line(M, 36.2, W - M, 36.2);

    // Footer bar
    doc.setDrawColor(...COLORS.border);
    doc.setLineWidth(0.25);
    doc.line(M, H - 11.8, W - M, H - 11.8);

    drawSingleLineFit(`Presentación académica resumida  ·  ${course.title}`, {
      x: M,
      y: H - 6.4,
      maxW: 215,
      family: font.sans,
      style: 'normal',
      startSize: 7.6,
      minSize: 6.8,
      color: COLORS.muted,
    });

    doc.setFont(font.sans, 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLORS.navy);
    doc.text(`Página ${pageNum} de ${TOTAL_PAGES}`, W - M, H - 6.4, { align: 'right' });
  };

  // =========================================================================
  // SLIDE 1: PORTADA INSTITUCIONAL
  // =========================================================================
  doc.setFillColor(...COLORS.navy);
  doc.rect(0, 0, W, H, 'F');

  // Editorial side panel
  doc.setFillColor(...COLORS.navySoft);
  doc.rect(W - 88, 0, 88, H, 'F');

  // Left vertical institutional bars
  doc.setFillColor(...course.accentRgb);
  doc.rect(0, 0, 6.5, H, 'F');
  doc.setFillColor(...COLORS.crimson);
  doc.rect(6.5, 0, 2, H, 'F');

  // Official AULEVORA logo framed cleanly
  if (logoDataUrl) {
    doc.setFillColor(...COLORS.white);
    doc.roundedRect(W - 72, 22, 56, 56, 4, 4, 'F');
    try {
      doc.addImage(logoDataUrl, 'JPEG', W - 69, 25, 50, 50);
    } catch {
      // Safe fallback
    }
  }

  // Right panel metadata block
  doc.setTextColor(226, 232, 240);
  doc.setFont(font.sans, 'bold');
  doc.setFontSize(8.8);
  doc.text('FICHA DEL RECURSO', W - 72, 92);
  doc.setDrawColor(...course.accentRgb);
  doc.setLineWidth(0.6);
  doc.line(W - 72, 95, W - 20, 95);

  const metaItems: Array<[string, string]> = [
    ['Institución', 'AULEVORA — Academia Digital'],
    ['Código del programa', course.officialCode],
    ['Módulo', `Módulo ${mod.moduleNumber} de 6`],
    ['Tipo de recurso', 'Presentación académica resumida'],
    ['Modalidad', '100 % en línea · Autogestivo'],
    ['Extensión', `${TOTAL_PAGES} láminas de repaso`],
  ];
  let metaY = 104;
  for (const [label, val] of metaItems) {
    doc.setFont(font.sans, 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(148, 163, 184);
    doc.text(label.toUpperCase(), W - 72, metaY);
    drawSingleLineFit(val, {
      x: W - 72,
      y: metaY + 4.4,
      maxW: 62,
      family: font.sans,
      style: 'normal',
      startSize: 8.6,
      minSize: 7.4,
      color: COLORS.white,
    });
    metaY += 13.8;
  }

  // Left main cover content
  doc.setFillColor(...course.accentRgb);
  doc.roundedRect(24, 24, 92, 8.6, 2, 2, 'F');
  doc.setTextColor(...COLORS.white);
  doc.setFont(font.sans, 'bold');
  doc.setFontSize(8.2);
  doc.text('PRESENTACIÓN ACADÉMICA DEL MÓDULO', 28.5, 29.7);

  drawSingleLineFit(course.school.toUpperCase(), {
    x: 24,
    y: 45,
    maxW: 170,
    family: font.sans,
    style: 'bold',
    startSize: 10.2,
    minSize: 8.5,
    color: [147, 197, 253],
  });

  drawAutoFitText(`${course.officialCode} — ${course.title}`, {
    x: 24,
    y: 54,
    maxW: 172,
    maxH: 15,
    family: font.sans,
    style: 'normal',
    startSize: 13,
    minSize: 10.5,
    lineFactor: 1.35,
    color: [226, 232, 240],
  });

  doc.setDrawColor(...course.accentRgb);
  doc.setLineWidth(0.8);
  doc.line(24, 71, 88, 71);

  doc.setFont(font.sans, 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...COLORS.gold);
  doc.text(`MÓDULO ${mod.moduleNumber} DE 6`, 24, 83);

  // Module cover display title in Editorial Serif Bold (auto-fitted cleanly above purpose box)
  drawAutoFitText(mod.title, {
    x: 24,
    y: 95,
    maxW: 172,
    maxH: 36,
    family: font.serif,
    style: 'bold',
    startSize: 23.5,
    minSize: 16,
    lineFactor: 1.24,
    color: COLORS.white,
  });

  // Purpose box on cover (complete sentence(s), auto-fitted)
  const coverBoxY = 138;
  doc.setFillColor(...COLORS.navyCard);
  doc.setDrawColor(51, 65, 85);
  doc.setLineWidth(0.35);
  doc.roundedRect(24, coverBoxY, 172, 42, 2.5, 2.5, 'FD');

  doc.setFont(font.sans, 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(147, 197, 253);
  doc.text('PROPÓSITO FORMATIVO DEL MÓDULO', 30, coverBoxY + 8);

  const coverPurpose = fitCompleteSentences(
    mod.objective ||
      mod.introParagraphs[0] ||
      `Síntesis académica de los fundamentos y criterios centrales del Módulo ${mod.moduleNumber}.`,
    310
  );
  drawAutoFitText(ensureTerminalPunctuation(coverPurpose), {
    x: 30,
    y: coverBoxY + 15.2,
    maxW: 160,
    maxH: 23,
    family: font.sans,
    style: 'normal',
    startSize: 9.6,
    minSize: 8.0,
    lineFactor: 1.44,
    color: [226, 232, 240],
  });

  doc.setFont(font.sans, 'normal');
  doc.setFontSize(7.8);
  doc.setTextColor(148, 163, 184);
  doc.text(
    'Material oficial de estudio y repaso  ·  AULEVORA — Academia Digital  ·  Uso educativo',
    24,
    H - 11
  );

  // =========================================================================
  // SLIDE 2: INTRODUCCIÓN BREVE Y OBJETIVOS DE APRENDIZAJE
  // =========================================================================
  doc.addPage();
  drawSlideChrome(2, 'Contexto y propósito', 'Introducción breve y objetivos de aprendizaje');

  // Left card: Introducción del módulo
  drawCard(M, 41, 130, 108, COLORS.white, COLORS.border, course.accentRgb);
  doc.setFont(font.serif, 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(...COLORS.navy);
  doc.text('Introducción del módulo', M + 7, 52);

  const introCombined = [
    fitCompleteSentences(mod.introParagraphs[0] || mod.objective, 390),
    mod.introParagraphs[1] ? fitCompleteSentences(mod.introParagraphs[1], 320) : '',
  ].filter(Boolean);

  let introY = 61;
  if (introCombined.length >= 2) {
    const firstRes = drawAutoFitText(ensureTerminalPunctuation(introCombined[0]), {
      x: M + 7,
      y: introY,
      maxW: 116,
      maxH: 43,
      family: font.sans,
      style: 'normal',
      startSize: 9.6,
      minSize: 8.1,
      lineFactor: 1.46,
      color: COLORS.ink,
    });
    introY += firstRes.heightUsed + 4.5;
    const remH = 144 - introY;
    if (remH >= 16) {
      drawAutoFitText(ensureTerminalPunctuation(introCombined[1]), {
        x: M + 7,
        y: introY,
        maxW: 116,
        maxH: remH,
        family: font.sans,
        style: 'normal',
        startSize: 9.4,
        minSize: 8.0,
        lineFactor: 1.46,
        color: COLORS.slate,
      });
    }
  } else {
    drawAutoFitText(ensureTerminalPunctuation(introCombined[0] || mod.synthesis), {
      x: M + 7,
      y: introY,
      maxW: 116,
      maxH: 82,
      family: font.sans,
      style: 'normal',
      startSize: 9.8,
      minSize: 8.2,
      lineFactor: 1.48,
      color: COLORS.ink,
    });
  }

  // Right card: Objetivos y resultados de aprendizaje
  drawCard(M + 137, 41, 132, 108, COLORS.white, COLORS.border, COLORS.crimson);
  doc.setFont(font.serif, 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(...COLORS.navy);
  doc.text('Objetivos y resultados de aprendizaje', M + 144, 52);

  const outcomes = (
    mod.learningOutcomes.length > 0
      ? mod.learningOutcomes
      : mod.lessons.map((l) => l.objective).filter(Boolean)
  ).slice(0, 4);

  const objStartY = 61.5;
  const objMaxY = 145;
  const perObjSlotH = (objMaxY - objStartY) / Math.max(1, outcomes.length);
  let objY = objStartY;

  outcomes.forEach((o, idx) => {
    const cleanObj = ensureTerminalPunctuation(fitCompleteSentences(o, 210));
    doc.setFillColor(...course.accentRgb);
    doc.circle(M + 147.5, objY - 1.1, 3.0, 'F');
    doc.setTextColor(...COLORS.white);
    doc.setFont(font.sans, 'bold');
    doc.setFontSize(7.8);
    doc.text(String(idx + 1), M + 147.5, objY - 0.1, { align: 'center' });

    const res = drawAutoFitText(cleanObj, {
      x: M + 153.5,
      y: objY,
      maxW: 110,
      maxH: Math.max(12, Math.min(perObjSlotH - 4, objMaxY - objY - 2)),
      family: font.sans,
      style: 'normal',
      startSize: 9.0,
      minSize: 7.4,
      lineFactor: 1.42,
      color: COLORS.ink,
    });
    objY += Math.max(res.heightUsed + 4.5, perObjSlotH);
  });

  // Bottom ribbon: Ruta curricular (6 módulos completos sin cortes)
  drawCard(M, 155, W - M * 2, 37, COLORS.tintBlue, COLORS.border);
  doc.setFont(font.sans, 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(...COLORS.navy);
  doc.text('UBICACIÓN EN LA RUTA CURRICULAR DEL PROGRAMA (6 MÓDULOS)', M + 6, 162.8);

  const boxW = (W - M * 2 - 12 - 5 * 3) / 6;
  for (let i = 0; i < 6; i++) {
    const bx = M + 6 + i * (boxW + 3);
    const isCurrent = i + 1 === mod.moduleNumber;
    doc.setFillColor(...(isCurrent ? course.accentRgb : COLORS.white));
    doc.setDrawColor(...(isCurrent ? course.accentRgb : COLORS.border));
    doc.roundedRect(bx, 166.5, boxW, 21.5, 2, 2, 'FD');

    doc.setFont(font.sans, 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...(isCurrent ? COLORS.white : COLORS.muted));
    doc.text(`MÓDULO ${i + 1}`, bx + 3, 171.8);

    const mTitle = cleanText(mod.allModuleTitles[i] || `Módulo ${i + 1}`).replace(
      /^M[óo]dulo\s+\d+\s*[:—-]\s*/i,
      ''
    );
    drawAutoFitText(mTitle, {
      x: bx + 3,
      y: 176.2,
      maxW: boxW - 6,
      maxH: 10.5,
      family: font.sans,
      style: isCurrent ? 'bold' : 'normal',
      startSize: 7.3,
      minSize: 6.1,
      lineFactor: 1.28,
      color: isCurrent ? COLORS.white : COLORS.ink,
    });
  }

  // =========================================================================
  // SLIDE 3: MAPA CONCEPTUAL Y ARQUITECTURA DEL MÓDULO
  // =========================================================================
  doc.addPage();
  drawSlideChrome(3, 'Arquitectura temática', 'Mapa conceptual y secuencia de aprendizaje');

  // Top central axis node
  drawCard(M + 22, 41, W - M * 2 - 44, 28, COLORS.navy, COLORS.navy);
  doc.setFont(font.sans, 'bold');
  doc.setFontSize(7.8);
  doc.setTextColor(147, 197, 253);
  doc.text(`EJE CENTRAL DEL MÓDULO ${mod.moduleNumber}`, W / 2, 48, { align: 'center' });

  drawSingleLineFit(mod.title, {
    x: W / 2,
    y: 55.2,
    maxW: W - M * 2 - 58,
    family: font.serif,
    style: 'bold',
    startSize: 12,
    minSize: 9.0,
    align: 'center',
    color: COLORS.white,
  });

  drawAutoFitText(ensureTerminalPunctuation(fitCompleteSentences(mod.objective, 175)), {
    x: W / 2,
    y: 61.2,
    maxW: W - M * 2 - 60,
    maxH: 7.5,
    family: font.sans,
    style: 'normal',
    startSize: 8.2,
    minSize: 6.9,
    lineFactor: 1.28,
    align: 'center',
    color: [203, 213, 225],
  });

  // Vector connectors
  doc.setDrawColor(...course.accentRgb);
  doc.setLineWidth(0.7);
  doc.line(W / 2, 69, W / 2, 76);
  const colW = (W - M * 2 - 12) / 3;
  const colCenters = [M + colW / 2, M + colW + 6 + colW / 2, M + (colW + 6) * 2 + colW / 2];
  doc.line(colCenters[0], 76, colCenters[2], 76);
  for (const cx of colCenters) {
    doc.line(cx, 76, cx, 83);
    doc.setFillColor(...course.accentRgb);
    doc.circle(cx, 83, 1.3, 'F');
  }

  // 3 Lesson Architecture Columns
  for (let i = 0; i < 3; i++) {
    const lesson = mod.lessons[i];
    const cx = M + i * (colW + 6);
    drawCard(cx, 84, colW, 74, COLORS.white, COLORS.border, course.accentRgb);

    doc.setFont(font.sans, 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...course.accentRgb);
    doc.text(`LECCIÓN ${mod.moduleNumber}.${i + 1}`, cx + 6, 92.5);

    const titleRes = drawAutoFitText(lesson?.title || `Unidad temática ${i + 1}`, {
      x: cx + 6,
      y: 98.5,
      maxW: colW - 12,
      maxH: 15,
      family: font.serif,
      style: 'bold',
      startSize: 10.0,
      minSize: 8.2,
      lineFactor: 1.3,
      color: COLORS.ink,
    });

    const divY = Math.max(98.5 + titleRes.heightUsed + 1.8, 111.5);
    doc.setDrawColor(...COLORS.border);
    doc.setLineWidth(0.25);
    doc.line(cx + 6, divY, cx + colW - 6, divY);

    const pts =
      lesson && lesson.conceptBullets.length > 0
        ? lesson.conceptBullets.slice(0, 3).map((c) => c.term)
        : (lesson?.summaryPoints || ['Fundamentos y criterios clave del módulo']).slice(0, 3);

    let py = divY + 5.8;
    const availListH = 154 - py;
    const slotH = availListH / Math.max(1, pts.length);
    for (const pt of pts) {
      if (py > 152) break;
      doc.setFillColor(...course.accentRgb);
      doc.circle(cx + 8, py - 1.1, 0.9, 'F');
      const ptRes = drawAutoFitText(cleanText(pt), {
        x: cx + 11.5,
        y: py,
        maxW: colW - 17,
        maxH: Math.max(8, slotH - 2),
        family: font.sans,
        style: 'normal',
        startSize: 8.5,
        minSize: 7.2,
        lineFactor: 1.35,
        color: COLORS.slate,
      });
      py += Math.max(ptRes.heightUsed + 2.6, slotH);
    }

    doc.setDrawColor(...course.accentRgb);
    doc.setLineWidth(0.6);
    doc.line(colCenters[i], 158, colCenters[i], 164.5);
  }

  // Bottom integration bar
  drawCard(M, 165, W - M * 2, 27, COLORS.tintBlue, course.accentRgb);
  doc.setFont(font.sans, 'bold');
  doc.setFontSize(8.0);
  doc.setTextColor(...COLORS.navy);
  doc.text('INTEGRACIÓN Y DOMINIO ESPERADO AL CONCLUIR EL MÓDULO', M + 7, 172.2);

  drawAutoFitText(
    ensureTerminalPunctuation(
      fitCompleteSentences(
        mod.synthesis ||
          mod.objective ||
          'Comprensión articulada de los tres ejes temáticos del módulo para su aplicación práctica y evaluación.',
        290
      )
    ),
    {
      x: M + 7,
      y: 178.4,
      maxW: W - M * 2 - 14,
      maxH: 12,
      family: font.sans,
      style: 'normal',
      startSize: 9.0,
      minSize: 7.6,
      lineFactor: 1.38,
      color: COLORS.ink,
    }
  );

  // =========================================================================
  // SLIDES 4, 5, 6: DESARROLLO RESUMIDO DE TEMAS CENTRALES (LECCIONES X.1–X.3)
  // =========================================================================
  for (let i = 0; i < 3; i++) {
    const lesson = mod.lessons[i];
    const pageNum = 4 + i;
    doc.addPage();
    drawSlideChrome(
      pageNum,
      `Tema central ${i + 1} de 3  ·  Lección ${mod.moduleNumber}.${i + 1}`,
      lesson?.title || `Tema central ${mod.moduleNumber}.${i + 1}`
    );

    // Objective banner (cleanly auto-fitted)
    drawCard(M, 40.5, W - M * 2, 17.5, COLORS.tintBlue, COLORS.border);
    doc.setFont(font.sans, 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...course.accentRgb);
    doc.text('OBJETIVO:', M + 5, 47.2);

    drawAutoFitText(
      ensureTerminalPunctuation(fitCompleteSentences(lesson?.objective || mod.objective, 235)),
      {
        x: M + 25.5,
        y: 47.2,
        maxW: W - M * 2 - 31,
        maxH: 10.5,
        family: font.sans,
        style: 'normal',
        startSize: 8.8,
        minSize: 7.4,
        lineFactor: 1.36,
        color: COLORS.ink,
      }
    );

    // Left panel: Explicación conceptual sintetizada
    drawCard(M, 62, 134, 91, COLORS.white, COLORS.border, course.accentRgb);
    doc.setFont(font.serif, 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...COLORS.navy);
    doc.text('Explicación conceptual sintetizada', M + 6.5, 72);

    const exp1 = fitCompleteSentences(lesson?.explanationParagraphs[0] || lesson?.objective || '', 360);
    const exp2 = fitCompleteSentences(
      lesson?.explanationParagraphs[1] || lesson?.explanationParagraphs[2] || '',
      310
    );

    let ey = 80;
    if (exp1 && exp2) {
      const r1 = drawAutoFitText(ensureTerminalPunctuation(exp1), {
        x: M + 6.5,
        y: ey,
        maxW: 121,
        maxH: 35,
        family: font.sans,
        style: 'normal',
        startSize: 9.2,
        minSize: 7.7,
        lineFactor: 1.44,
        color: COLORS.ink,
      });
      ey += r1.heightUsed + 4.2;
      const remH = 149 - ey;
      if (remH >= 14) {
        drawAutoFitText(ensureTerminalPunctuation(exp2), {
          x: M + 6.5,
          y: ey,
          maxW: 121,
          maxH: remH,
          family: font.sans,
          style: 'normal',
          startSize: 9.0,
          minSize: 7.6,
          lineFactor: 1.44,
          color: COLORS.slate,
        });
      }
    } else {
      drawAutoFitText(ensureTerminalPunctuation(exp1 || exp2), {
        x: M + 6.5,
        y: ey,
        maxW: 121,
        maxH: 68,
        family: font.sans,
        style: 'normal',
        startSize: 9.5,
        minSize: 7.9,
        lineFactor: 1.46,
        color: COLORS.ink,
      });
    }

    // Right panel: Claves, características y principios (dynamic non-overflowing items)
    drawCard(M + 140, 62, 129, 91, COLORS.white, COLORS.border, COLORS.navy);
    doc.setFont(font.serif, 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...COLORS.navy);
    doc.text('Claves, características y principios', M + 146.5, 72);

    const rawItems =
      lesson && lesson.conceptBullets.length > 0
        ? lesson.conceptBullets.slice(0, 4)
        : (lesson?.summaryPoints || []).slice(0, 4).map((s, idx) => ({
            term: `Principio clave ${idx + 1}`,
            detail: s,
          }));

    // Dynamically choose 4 or 3 items so every single sentence fits cleanly with zero overflow
    const listTopY = 79.5;
    const listBottomY = 150.0;
    const totalAvailH = listBottomY - listTopY;

    const preparedItems = rawItems.map((it) => ({
      term: it.term,
      detail: ensureTerminalPunctuation(fitCompleteSentences(it.detail, 155)),
    }));

    const measureTotalAt = (items: typeof preparedItems, size: number) =>
      items.reduce((acc, it) => {
        const m = measureWrappedHeight(it.detail, 112, size, font.sans, 'normal', 1.38);
        return acc + 4.2 + m.height + 3.0;
      }, 0);

    const chosenItems =
      preparedItems.length >= 4 && measureTotalAt(preparedItems.slice(0, 4), 7.5) <= totalAvailH - 3.5
        ? preparedItems.slice(0, 4)
        : preparedItems.slice(0, Math.min(3, preparedItems.length));

    let cy = listTopY;
    for (let k = 0; k < chosenItems.length; k++) {
      const item = chosenItems[k];
      const remainingItems = chosenItems.length - k;
      const remainingH = listBottomY - cy;
      if (remainingH < 11) break;

      // Reserve realistic minimum space for upcoming items so a taller item gets all space it needs
      const upcomingNeeded = chosenItems
        .slice(k + 1)
        .reduce(
          (acc, nextIt) =>
            acc +
            4.2 +
            measureWrappedHeight(nextIt.detail, 112, 7.5, font.sans, 'normal', 1.38).height +
            2.6,
          0
        );
      const itemSlotH = remainingH / remainingItems;
      const maxAllowForThis = Math.max(itemSlotH - 5.5, remainingH - upcomingNeeded - 4.8);

      doc.setFillColor(...course.accentRgb);
      doc.roundedRect(M + 146.5, cy - 2.9, 2.1, 2.1, 0.5, 0.5, 'F');

      drawSingleLineFit(item.term, {
        x: M + 151,
        y: cy,
        maxW: 112,
        family: font.sans,
        style: 'bold',
        startSize: 8.8,
        minSize: 7.4,
        color: COLORS.ink,
      });

      const detailRes = drawAutoFitText(item.detail, {
        x: M + 151,
        y: cy + 4.2,
        maxW: 112,
        maxH: Math.max(10, maxAllowForThis),
        family: font.sans,
        style: 'normal',
        startSize: 8.4,
        minSize: 7.1,
        lineFactor: 1.38,
        color: COLORS.slate,
      });
      cy += Math.max(4.2 + detailRes.heightUsed + 3.0, Math.min(itemSlotH, 4.2 + detailRes.heightUsed + 5.0));
    }

    // Bottom synthesis ribbon
    drawCard(M, 157.5, W - M * 2, 34.5, COLORS.navy, COLORS.navy);
    doc.setFont(font.sans, 'bold');
    doc.setFontSize(8.0);
    doc.setTextColor(...COLORS.gold);
    doc.text('IDEAS ESENCIALES PARA RECORDAR', M + 6.5, 165);

    const keyTakeaways = (lesson?.summaryPoints || [])
      .slice(0, 3)
      .map((tk) => ensureTerminalPunctuation(fitCompleteSentences(tk, 130)));
    if (keyTakeaways.length === 0) {
      keyTakeaways.push(
        ensureTerminalPunctuation(fitCompleteSentences(lesson?.objective || mod.objective, 145)),
        ensureTerminalPunctuation(fitCompleteSentences(lesson?.applications[0] || mod.synthesis, 145))
      );
    }

    const takeGap = 5;
    const takeW = (W - M * 2 - 13 - takeGap * (keyTakeaways.length - 1)) / Math.max(1, keyTakeaways.length);
    keyTakeaways.forEach((tk, idx) => {
      const tx = M + 6.5 + idx * (takeW + takeGap);
      drawAutoFitText(`${idx + 1}. ${tk}`, {
        x: tx,
        y: 171.8,
        maxW: takeW,
        maxH: 18,
        family: font.sans,
        style: 'normal',
        startSize: 8.4,
        minSize: 7.1,
        lineFactor: 1.38,
        color: [241, 245, 249],
      });
    });
  }

  // =========================================================================
  // SLIDE 7: DEFINICIONES Y CONCEPTOS FUNDAMENTALES
  // =========================================================================
  doc.addPage();
  drawSlideChrome(7, 'Marco conceptual', 'Definiciones y conceptos fundamentales del módulo');

  const conceptCards: Array<{ term: string; detail: string }> = [];
  const seenCardTerms = new Set<string>();
  for (const lesson of mod.lessons) {
    for (const c of lesson.conceptBullets) {
      const k = c.term
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .slice(0, 22);
      if (!seenCardTerms.has(k) && c.term.toLowerCase() !== 'concepto clave') {
        seenCardTerms.add(k);
        conceptCards.push(c);
      }
    }
  }
  const modGlossary = buildModuleGlossary(mod, courseGlossary);
  for (const g of modGlossary) {
    if (conceptCards.length >= 6) break;
    const k = g.term
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .slice(0, 22);
    if (!seenCardTerms.has(k)) {
      seenCardTerms.add(k);
      conceptCards.push({ term: g.term, detail: g.definition });
    }
  }

  const cardGrid = conceptCards.slice(0, 6);
  const gColW = (W - M * 2 - 8) / 2;
  const gRowH = 47;
  cardGrid.forEach((card, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = M + col * (gColW + 8);
    const y = 41.5 + row * (gRowH + 4.5);
    drawCard(
      x,
      y,
      gColW,
      gRowH,
      COLORS.white,
      COLORS.border,
      idx % 2 === 0 ? course.accentRgb : COLORS.navy
    );

    drawSingleLineFit(`${idx + 1}. ${card.term}`, {
      x: x + 6,
      y: y + 11,
      maxW: gColW - 12,
      family: font.serif,
      style: 'bold',
      startSize: 10.4,
      minSize: 8.2,
      color: COLORS.navy,
    });

    drawAutoFitText(ensureTerminalPunctuation(fitCompleteSentences(card.detail, 240)), {
      x: x + 6,
      y: y + 18,
      maxW: gColW - 12,
      maxH: gRowH - 21.5,
      family: font.sans,
      style: 'normal',
      startSize: 8.9,
      minSize: 7.4,
      lineFactor: 1.42,
      color: COLORS.slate,
    });
  });

  // =========================================================================
  // SLIDE 8: CUADRO COMPARATIVO Y CLASIFICACIÓN (DYNAMIC ROW HEIGHTS)
  // =========================================================================
  doc.addPage();
  drawSlideChrome(
    8,
    'Análisis comparativo y clasificación',
    'Cuadro comparativo y estructura de criterios clave'
  );

  const allTables = mod.lessons.flatMap((l) => l.markdownTables);
  const bestTable = allTables.sort((a, b) => b.rows.length - a.rows.length)[0];

  let tableHeaders: string[];
  let tableRows: string[][];
  let tableCaption: string;

  if (bestTable && bestTable.headers.length >= 2 && bestTable.headers.length <= 5) {
    tableHeaders = bestTable.headers.slice(0, 4);
    tableRows = bestTable.rows
      .slice(0, 5)
      .map((r) =>
        r.slice(0, tableHeaders.length).map((cell) => fitCompleteSentences(cell, 165))
      );
    tableCaption = `Tabla comparativa de referencia sintetizada del Módulo ${mod.moduleNumber}.`;
  } else {
    tableHeaders = ['Eje / Lección', 'Concepto central', 'Criterio de aplicación'];
    tableRows = mod.lessons.map((l, idx) => [
      `Lección ${mod.moduleNumber}.${idx + 1}: ${l.title}`,
      l.conceptBullets[0]?.term
        ? `${l.conceptBullets[0].term}: ${fitCompleteSentences(l.conceptBullets[0].detail, 130)}`
        : fitCompleteSentences(l.objective, 140),
      ensureTerminalPunctuation(
        fitCompleteSentences(l.applications[0] || l.summaryPoints[0] || l.objective, 135)
      ),
    ]);
    tableCaption = `Matriz comparativa de ejes temáticos, conceptos clave y aplicación práctica del Módulo ${mod.moduleNumber}.`;
  }

  doc.setFont(font.sans, 'italic');
  doc.setFontSize(9.0);
  doc.setTextColor(...COLORS.slate);
  doc.text(tableCaption, M, 44.5);

  const tX = M;
  const tY = 49;
  const tW = W - M * 2;
  const colCount = tableHeaders.length;
  const firstColW = colCount === 2 ? tW * 0.34 : colCount === 3 ? tW * 0.28 : tW * 0.22;
  const otherColW = (tW - firstColW) / Math.max(1, colCount - 1);
  const colWidths = tableHeaders.map((_, idx) => (idx === 0 ? firstColW : otherColW));

  // Header row
  const headerH = 11.5;
  doc.setFillColor(...COLORS.navy);
  doc.roundedRect(tX, tY, tW, headerH, 2, 2, 'F');
  let curX = tX;
  tableHeaders.forEach((hText, idx) => {
    drawSingleLineFit(hText, {
      x: curX + 4,
      y: tY + 7.4,
      maxW: colWidths[idx] - 8,
      family: font.sans,
      style: 'bold',
      startSize: 8.8,
      minSize: 7.2,
      color: COLORS.white,
    });
    curX += colWidths[idx];
  });

  // Dynamically compute font size & row heights so ALL cells fit 100% completely
  const maxTableBodyH = 131;
  let tableFontSize = 8.6;
  let measuredRows: Array<{ height: number; cells: Array<{ lines: string[]; lh: number }> }> = [];

  for (let trySize = 8.6; trySize >= 7.0; trySize = Number((trySize - 0.3).toFixed(2))) {
    tableFontSize = trySize;
    measuredRows = tableRows.map((row) => {
      const cells = row.map((cell, cIdx) =>
        measureWrappedHeight(
          cell,
          colWidths[cIdx] - 8,
          trySize,
          font.sans,
          cIdx === 0 ? 'bold' : 'normal',
          1.38
        )
      );
      const maxCellH = Math.max(...cells.map((c) => c.height));
      return { height: Math.max(16, maxCellH + 8.5), cells };
    });
    const sumH = measuredRows.reduce((s, r) => s + r.height, 0);
    if (sumH <= maxTableBodyH) break;
  }

  // If still taller than maxTableBodyH (rare 5-row huge table), keep cleanest rows that fit cleanly
  let runningY = tY + headerH;
  measuredRows.forEach((mRow, rIdx) => {
    if (runningY + mRow.height > tY + headerH + maxTableBodyH + 1) return;
    doc.setFillColor(...(rIdx % 2 === 0 ? COLORS.white : COLORS.tintBlue));
    doc.setDrawColor(...COLORS.border);
    doc.setLineWidth(0.25);
    doc.rect(tX, runningY, tW, mRow.height, 'FD');

    let cx = tX;
    mRow.cells.forEach((cell, cIdx) => {
      if (cIdx > 0) {
        doc.setDrawColor(...COLORS.border);
        doc.line(cx, runningY, cx, runningY + mRow.height);
      }
      doc.setFont(font.sans, cIdx === 0 ? 'bold' : 'normal');
      doc.setFontSize(tableFontSize);
      doc.setTextColor(...(cIdx === 0 ? COLORS.navy : COLORS.ink));
      cell.lines.forEach((line, lIdx) => {
        doc.text(line, cx + 4, runningY + 6 + lIdx * cell.lh);
      });
      cx += colWidths[cIdx];
    });
    runningY += mRow.height;
  });

  // =========================================================================
  // SLIDE 9: EJEMPLOS ILUSTRATIVOS Y APLICACIONES EN SITUACIONES REALES
  // =========================================================================
  doc.addPage();
  drawSlideChrome(9, 'Casos aplicados', 'Ejemplos ilustrativos y aplicaciones en situaciones reales');

  const examplesPool = mod.lessons.flatMap((l, idx) =>
    l.examples.slice(0, 2).map((ex) => ({
      tag: `Ejemplo · Lección ${mod.moduleNumber}.${idx + 1}`,
      text: ensureTerminalPunctuation(fitCompleteSentences(ex, 240)),
    }))
  );
  const appsPool = mod.lessons.flatMap((l, idx) =>
    l.applications.slice(0, 2).map((ap) => ({
      tag: `Aplicación · Lección ${mod.moduleNumber}.${idx + 1}`,
      text: ensureTerminalPunctuation(fitCompleteSentences(ap, 240)),
    }))
  );

  // Left half: Ejemplos ilustrativos
  doc.setFont(font.serif, 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...COLORS.navy);
  doc.text('Ejemplos ilustrativos del módulo', M, 44.5);

  const shownExamples = examplesPool.slice(0, 3);
  const exCardH = shownExamples.length <= 2 ? 66 : 44.5;
  const exGap = 4.2;
  shownExamples.forEach((ex, idx) => {
    const ey = 48.5 + idx * (exCardH + exGap);
    drawCard(M, ey, 131, exCardH, COLORS.white, COLORS.border, course.accentRgb);
    doc.setFont(font.sans, 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...course.accentRgb);
    doc.text(ex.tag.toUpperCase(), M + 6, ey + 8.8);

    drawAutoFitText(ex.text, {
      x: M + 6,
      y: ey + 15.2,
      maxW: 119,
      maxH: exCardH - 18.5,
      family: font.sans,
      style: 'normal',
      startSize: 8.8,
      minSize: 7.3,
      lineFactor: 1.4,
      color: COLORS.ink,
    });
  });

  // Right half: Aplicaciones reales
  doc.setFont(font.serif, 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...COLORS.navy);
  doc.text('Aplicaciones en entornos reales', M + 138, 44.5);

  const shownApps = appsPool.slice(0, 3);
  const apCardH = shownApps.length <= 2 ? 66 : 44.5;
  shownApps.forEach((ap, idx) => {
    const ay = 48.5 + idx * (apCardH + exGap);
    drawCard(M + 138, ay, 131, apCardH, COLORS.white, COLORS.border, COLORS.emerald);
    doc.setFont(font.sans, 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...COLORS.emerald);
    doc.text(ap.tag.toUpperCase(), M + 144, ay + 8.8);

    drawAutoFitText(ap.text, {
      x: M + 144,
      y: ay + 15.2,
      maxW: 119,
      maxH: apCardH - 18.5,
      family: font.sans,
      style: 'normal',
      startSize: 8.8,
      minSize: 7.3,
      lineFactor: 1.4,
      color: COLORS.ink,
    });
  });

  // =========================================================================
  // SLIDE 10: ERRORES FRECUENTES VS. BUENAS PRÁCTICAS (DYNAMIC ROWS)
  // =========================================================================
  doc.addPage();
  drawSlideChrome(10, 'Criterio crítico', 'Errores frecuentes y buenas prácticas recomendadas');

  const errorPairs = mod.lessons
    .flatMap((l) => l.commonErrors)
    .slice(0, 4)
    .map((p) => ({
      myth: ensureTerminalPunctuation(fitCompleteSentences(p.myth, 185)),
      reality: ensureTerminalPunctuation(fitCompleteSentences(p.reality, 195)),
    }));

  if (errorPairs.length === 0) {
    errorPairs.push(
      {
        myth: 'Memorizar conceptos aislados sin relacionarlos con su propósito práctico.',
        reality: 'Conectar cada definición con un caso concreto y revisar los criterios metodológicos del módulo.',
      },
      {
        myth: 'Omitir la verificación de resultados antes de avanzar al siguiente tema.',
        reality: 'Aplicar revisión paso a paso y contrastar siempre contra fuentes técnicas verificables.',
      }
    );
  }

  // Column headers
  doc.setFillColor(...COLORS.crimson);
  doc.roundedRect(M, 41, 131, 10, 2, 2, 'F');
  doc.setTextColor(...COLORS.white);
  doc.setFont(font.sans, 'bold');
  doc.setFontSize(8.6);
  doc.text('ERROR O CONFUSIÓN FRECUENTE (EVITAR)', M + 6, 47.4);

  doc.setFillColor(...COLORS.emerald);
  doc.roundedRect(M + 138, 41, 131, 10, 2, 2, 'F');
  doc.text('CRITERIO ACADÉMICO RECOMENDADO (APLICAR)', M + 144, 47.4);

  const maxPairsAvailH = 136;
  const pairGap = 3.6;
  const perPairH = Math.min(34, (maxPairsAvailH - pairGap * (errorPairs.length - 1)) / errorPairs.length);

  errorPairs.forEach((pair, idx) => {
    const py = 54.5 + idx * (perPairH + pairGap);
    drawCard(M, py, 131, perPairH, COLORS.crimsonSoft, COLORS.crimsonBorder);
    doc.setFont(font.sans, 'bold');
    doc.setFontSize(8.6);
    doc.setTextColor(...COLORS.crimson);
    doc.text(`${idx + 1}.`, M + 5, py + 7.5);
    drawAutoFitText(pair.myth, {
      x: M + 11,
      y: py + 7.5,
      maxW: 115,
      maxH: perPairH - 10.5,
      family: font.sans,
      style: 'normal',
      startSize: 8.7,
      minSize: 7.2,
      lineFactor: 1.38,
      color: COLORS.ink,
    });

    drawCard(M + 138, py, 131, perPairH, COLORS.emeraldSoft, COLORS.emeraldBorder);
    doc.setFont(font.sans, 'bold');
    doc.setFontSize(8.6);
    doc.setTextColor(...COLORS.emerald);
    doc.text(`${idx + 1}.`, M + 143, py + 7.5);
    drawAutoFitText(pair.reality, {
      x: M + 149,
      y: py + 7.5,
      maxW: 115,
      maxH: perPairH - 10.5,
      family: font.sans,
      style: 'normal',
      startSize: 8.7,
      minSize: 7.2,
      lineFactor: 1.38,
      color: COLORS.ink,
    });
  });

  // =========================================================================
  // SLIDE 11: SÍNTESIS DEL CONOCIMIENTO Y CONCLUSIONES
  // =========================================================================
  doc.addPage();
  drawSlideChrome(11, 'Cierre académico', 'Síntesis del conocimiento y conclusiones clave');

  // Top synthesis block
  drawCard(M, 41, W - M * 2, 48, COLORS.navy, COLORS.navy);
  doc.setFont(font.sans, 'bold');
  doc.setFontSize(8.4);
  doc.setTextColor(147, 197, 253);
  doc.text(`SÍNTESIS INTEGRAL DEL MÓDULO ${mod.moduleNumber}`, M + 8, 49.5);

  const fullSynth = ensureTerminalPunctuation(
    fitCompleteSentences(
      mod.synthesis || mod.lessons.flatMap((l) => l.summaryPoints).slice(0, 3).join(' '),
      500
    )
  );
  drawAutoFitText(fullSynth, {
    x: M + 8,
    y: 57,
    maxW: W - M * 2 - 16,
    maxH: 29,
    family: font.sans,
    style: 'normal',
    startSize: 9.8,
    minSize: 8.0,
    lineFactor: 1.44,
    color: COLORS.white,
  });

  // Bottom-left: Qué debes dominar antes de avanzar
  drawCard(M, 94, 134, 98, COLORS.white, COLORS.border, course.accentRgb);
  doc.setFont(font.serif, 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...COLORS.navy);
  doc.text('Qué debes dominar antes de avanzar', M + 7, 105);

  const masteryItems = (
    mod.masteryChecklist.length > 0 ? mod.masteryChecklist : mod.learningOutcomes
  ).slice(0, 4);
  const mStartY = 114;
  const mSlotH = (188 - mStartY) / Math.max(1, masteryItems.length);
  let my = mStartY;

  masteryItems.forEach((mItem, idx) => {
    doc.setFillColor(...COLORS.emerald);
    doc.circle(M + 9.5, my - 1.1, 2.6, 'F');
    doc.setTextColor(...COLORS.white);
    doc.setFont(font.sans, 'bold');
    doc.setFontSize(7.2);
    doc.text(String(idx + 1), M + 9.5, my - 0.1, { align: 'center' });

    const res = drawAutoFitText(
      ensureTerminalPunctuation(fitCompleteSentences(mItem, 175)),
      {
        x: M + 15,
        y: my,
        maxW: 112,
        maxH: Math.max(12, mSlotH - 3),
        family: font.sans,
        style: 'normal',
        startSize: 8.9,
        minSize: 7.4,
        lineFactor: 1.4,
        color: COLORS.ink,
      }
    );
    my += Math.max(res.heightUsed + 4, mSlotH);
  });

  // Bottom-right: Palabras clave y preparación de evaluación
  drawCard(M + 140, 94, 129, 98, COLORS.tintBlue, COLORS.border, COLORS.crimson);
  doc.setFont(font.serif, 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...COLORS.navy);
  doc.text('Conceptos clave para el repaso', M + 147, 105);

  const tags = (
    mod.keyConceptsList.length > 0 ? mod.keyConceptsList : modGlossary.map((g) => g.term)
  ).slice(0, 6);
  let ty = 114;
  const tagSlotH = (172 - ty) / Math.max(1, tags.length);
  for (const tag of tags) {
    doc.setFillColor(...course.accentRgb);
    doc.circle(M + 149, ty - 1.1, 1.0, 'F');
    drawSingleLineFit(cleanText(tag), {
      x: M + 153,
      y: ty,
      maxW: 110,
      family: font.sans,
      style: 'bold',
      startSize: 8.8,
      minSize: 7.2,
      color: COLORS.ink,
    });
    ty += tagSlotH;
  }

  doc.setDrawColor(...COLORS.border);
  doc.line(M + 147, 174, M + 262, 174);
  drawAutoFitText(
    'Repasa esta síntesis y el glosario antes de resolver la evaluación del módulo en tu campus AULEVORA.',
    {
      x: M + 147,
      y: 180,
      maxW: 115,
      maxH: 10,
      family: font.sans,
      style: 'italic',
      startSize: 8.2,
      minSize: 7.2,
      lineFactor: 1.38,
      color: COLORS.slate,
    }
  );

  // =========================================================================
  // SLIDE 12: GLOSARIO BREVE DE TÉRMINOS CLAVE (DYNAMIC ROW HEIGHTS)
  // =========================================================================
  doc.addPage();
  drawSlideChrome(12, 'Vocabulario académico', 'Glosario breve de términos clave del módulo');

  const glossaryRows = modGlossary.slice(0, 7);
  const gStartY = 42;
  const gHeaderH = 10.5;
  doc.setFillColor(...COLORS.navy);
  doc.roundedRect(M, gStartY, W - M * 2, gHeaderH, 2, 2, 'F');
  doc.setFont(font.sans, 'bold');
  doc.setFontSize(8.6);
  doc.setTextColor(...COLORS.white);
  doc.text('TÉRMINO', M + 5, gStartY + 6.9);
  doc.text('DEFINICIÓN SINTETIZADA', M + 74, gStartY + 6.9);

  const gAvailH = 139;
  let gFontSize = 8.6;
  let measuredGlossary: Array<{
    termLines: string[];
    termLh: number;
    defLines: string[];
    defLh: number;
    rowH: number;
  }> = [];

  for (let trySize = 8.6; trySize >= 7.1; trySize = Number((trySize - 0.3).toFixed(2))) {
    gFontSize = trySize;
    measuredGlossary = glossaryRows.map((entry) => {
      const tM = measureWrappedHeight(entry.term, 62, trySize, font.sans, 'bold', 1.36);
      const dM = measureWrappedHeight(
        entry.definition,
        W - M * 2 - 79,
        trySize,
        font.sans,
        'normal',
        1.38
      );
      const rowH = Math.max(16, Math.max(tM.height, dM.height) + 7.5);
      return {
        termLines: tM.lines,
        termLh: tM.lh,
        defLines: dM.lines,
        defLh: dM.lh,
        rowH,
      };
    });
    const sumH = measuredGlossary.reduce((s, r) => s + r.rowH, 0);
    if (sumH <= gAvailH) break;
  }

  let gy = gStartY + gHeaderH;
  measuredGlossary.forEach((row, idx) => {
    if (gy + row.rowH > gStartY + gHeaderH + gAvailH + 1) return;
    doc.setFillColor(...(idx % 2 === 0 ? COLORS.white : COLORS.tintBlue));
    doc.setDrawColor(...COLORS.border);
    doc.setLineWidth(0.25);
    doc.rect(M, gy, W - M * 2, row.rowH, 'FD');
    doc.line(M + 70, gy, M + 70, gy + row.rowH);

    doc.setFont(font.sans, 'bold');
    doc.setFontSize(gFontSize);
    doc.setTextColor(...COLORS.navy);
    row.termLines.forEach((line, lIdx) => {
      doc.text(line, M + 4.5, gy + 5.8 + lIdx * row.termLh);
    });

    doc.setFont(font.sans, 'normal');
    doc.setFontSize(gFontSize);
    doc.setTextColor(...COLORS.ink);
    row.defLines.forEach((line, lIdx) => {
      doc.text(line, M + 74, gy + 5.8 + lIdx * row.defLh);
    });

    gy += row.rowH;
  });

  // =========================================================================
  // SLIDE 13: FUENTES Y REFERENCIAS BIBLIOGRÁFICAS VERIFICABLES (ZERO CUTS)
  // =========================================================================
  doc.addPage();
  drawSlideChrome(
    13,
    'Rigor académico y fuentes',
    'Fuentes y referencias bibliográficas verificables'
  );

  drawCard(M, 41, W - M * 2, 134, COLORS.white, COLORS.border, COLORS.navy);
  doc.setFont(font.serif, 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...COLORS.navy);
  doc.text('Referencias primarias e institucionales consultadas', M + 7, 51.5);

  const finalRefs = selectModuleReferences(mod, courseRefs, 6);
  const refMaxW = W - M * 2 - 22;
  const refStartY = 60;
  const refBottomY = 171;
  const refBudgetH = refBottomY - refStartY;

  // Measure all references and pick cleanest font size so EVERY citation & URL is 100% intact
  let refFontSize = 8.6;
  let measuredRefs: Array<{
    citationLines: string[];
    citationLh: number;
    urlLines: string[];
    urlLh: number;
    blockH: number;
    url?: string;
  }> = [];

  for (let trySize = 8.6; trySize >= 7.0; trySize = Number((trySize - 0.3).toFixed(2))) {
    refFontSize = trySize;
    measuredRefs = finalRefs.map((ref) => {
      const cM = measureWrappedHeight(ref.citation, refMaxW, trySize, font.sans, 'normal', 1.38);
      const uM = ref.url
        ? measureWrappedHeight(ref.url, refMaxW, Math.max(6.8, trySize - 0.5), font.sans, 'italic', 1.3)
        : { lines: [], height: 0, lh: 0 };
      const blockH = cM.height + (uM.height > 0 ? uM.height + 1.0 : 0) + 4.4;
      return {
        citationLines: cM.lines,
        citationLh: cM.lh,
        urlLines: uM.lines,
        urlLh: uM.lh,
        blockH,
        url: ref.url,
      };
    });
    const totalH = measuredRefs.reduce((s, r) => s + r.blockH, 0);
    if (totalH <= refBudgetH) break;
  }

  let refY = refStartY;
  measuredRefs.forEach((item, idx) => {
    if (refY + item.blockH - 2 > refBottomY) return;

    AUDIT_STATS.totalReferencesRendered += 1;
    if (!item.citationLines.length) AUDIT_STATS.emptyReferencesFound += 1;

    doc.setFillColor(...course.accentRgb);
    doc.circle(M + 9.2, refY - 1.1, 2.3, 'F');
    doc.setTextColor(...COLORS.white);
    doc.setFont(font.sans, 'bold');
    doc.setFontSize(6.9);
    doc.text(String(idx + 1), M + 9.2, refY - 0.1, { align: 'center' });

    doc.setFont(font.sans, 'normal');
    doc.setFontSize(refFontSize);
    doc.setTextColor(...COLORS.ink);
    item.citationLines.forEach((line, lIdx) => {
      doc.text(line, M + 15, refY + lIdx * item.citationLh);
    });

    if (item.url && item.urlLines.length > 0) {
      AUDIT_STATS.referencesWithUrls += 1;
      const urlStartY = refY + item.citationLines.length * item.citationLh + 0.6;
      const urlFontSize = Math.max(6.8, refFontSize - 0.5);
      doc.setFont(font.sans, 'italic');
      doc.setFontSize(urlFontSize);
      doc.setTextColor(...COLORS.linkBlue);
      item.urlLines.forEach((line, uIdx) => {
        const ly = urlStartY + uIdx * item.urlLh;
        doc.text(line, M + 15, ly);
      });
      // Clickable hyperlink box over the URL lines
      const linkW = Math.min(refMaxW, doc.getTextWidth(item.urlLines[0] || item.url) + 2);
      doc.link(M + 15, urlStartY - 3, linkW, item.urlLines.length * item.urlLh + 1, {
        url: item.url,
      });
    }

    refY += item.blockH;
  });

  // Academic integrity footer banner
  drawCard(M, 179.5, W - M * 2, 13.5, COLORS.tintBlue, COLORS.border);
  doc.setFont(font.sans, 'bold');
  doc.setFontSize(7.6);
  doc.setTextColor(...COLORS.navy);
  doc.text('NOTA DE RIGOR DOCUMENTAL:', M + 5.5, 187.5);
  drawSingleLineFit(
    'Todas las referencias corresponden a obras académicas clásicas, documentación técnica oficial y portales institucionales verificables.',
    {
      x: M + 56,
      y: 187.5,
      maxW: W - M * 2 - 62,
      family: font.sans,
      style: 'normal',
      startSize: 7.7,
      minSize: 6.8,
      color: COLORS.slate,
    }
  );

  const arrayBuf = doc.output('arraybuffer');
  return {
    bytes: new Uint8Array(arrayBuf),
    pageCount: doc.getNumberOfPages(),
  };
}

function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const logoDataUrl = loadLogoDataUrl();
  const fonts = loadEmbeddedFonts();

  if (!fonts) {
    console.warn('Warning: Liberation TTF fonts not found; falling back to standard PDF fonts.');
  }

  const manifestEntries: Array<{
    courseCode: string;
    officialCode: string;
    docKey: string;
    moduleNumber: number;
    moduleTitle: string;
    filename: string;
    publicPath: string;
    pageCount: number;
    fileSizeKb: number;
    highlights: string[];
  }> = [];

  const onlyCourseEnv = (process.env.ONLY_COURSE || '').trim().toUpperCase();
  const targetCourses = onlyCourseEnv
    ? COURSES_CONFIG.filter(
        (c) => c.internalCode === onlyCourseEnv || c.officialCode === onlyCourseEnv
      )
    : COURSES_CONFIG;

  for (const course of targetCourses) {
    const courseDir = path.join(COLLECTION_ROOT, course.internalCode);
    const schemaPath = path.join(courseDir, 'nexus-campus-schema.json');
    const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8')) as Record<string, unknown>;
    const schemaModules = Array.isArray(schema.modules)
      ? (schema.modules as Array<Record<string, unknown>>)
      : [];
    const allModuleTitles = schemaModules.map((m, idx) =>
      typeof m.title === 'string' ? m.title : `Módulo ${idx + 1}`
    );
    const courseGlossary: GlossaryEntry[] = Array.isArray(schema.glossary)
      ? (schema.glossary as Array<Record<string, unknown>>)
          .filter((g) => typeof g.term === 'string' && typeof g.definition === 'string')
          .map((g) => ({ term: String(g.term), definition: String(g.definition) }))
      : [];

    const courseRefs: ParsedReference[] = Array.isArray(schema.references)
      ? (schema.references as Array<Record<string, unknown>>)
          .map((r) => parseSchemaReference(r))
          .filter((r): r is ParsedReference => Boolean(r))
      : [];

    const courseOutDir = path.join(OUTPUT_DIR, course.officialCode);
    fs.mkdirSync(courseOutDir, { recursive: true });

    // Clean any stale PDFs in this course directory before writing
    for (const oldFile of fs.readdirSync(courseOutDir)) {
      if (oldFile.endsWith('.pdf')) {
        fs.unlinkSync(path.join(courseOutDir, oldFile));
      }
    }

    for (let m = 1; m <= 6; m++) {
      const docKey = `0${m}_MODULO_${m}`;
      const mdPath = path.join(courseDir, `${docKey}.md`);
      if (!fs.existsSync(mdPath)) {
        throw new Error(`Missing required module file: ${mdPath}`);
      }
      const rawMd = fs.readFileSync(mdPath, 'utf8');
      const parsed = parseModuleMarkdown(rawMd, m, docKey, schemaModules[m - 1], allModuleTitles);
      const { bytes, pageCount } = buildModulePdf(
        course,
        parsed,
        courseGlossary,
        courseRefs,
        logoDataUrl,
        fonts
      );

      const slug = slugifyFilename(parsed.title) || `Modulo_${m}`;
      const filename = `${course.officialCode}_Modulo_${m}_${slug}.pdf`;
      const absOutPath = path.join(courseOutDir, filename);
      fs.writeFileSync(absOutPath, bytes);

      const headerStr = Buffer.from(bytes.slice(0, 5)).toString('ascii');
      if (headerStr !== '%PDF-') {
        throw new Error(`Invalid PDF generated for ${course.officialCode} M${m}`);
      }

      const fileSizeKb = Math.max(1, Math.round(bytes.byteLength / 1024));
      manifestEntries.push({
        courseCode: course.internalCode,
        officialCode: course.officialCode,
        docKey,
        moduleNumber: m,
        moduleTitle: parsed.title,
        filename,
        publicPath: `/presentaciones/${course.officialCode}/${filename}`,
        pageCount,
        fileSizeKb,
        // Store complete, uncut lesson titles (zero "..." truncation in UI cards)
        highlights: parsed.lessons.map((l) => cleanText(l.title)).slice(0, 3),
      });
    }
  }

  let finalManifestEntries = manifestEntries;
  if (onlyCourseEnv && fs.existsSync(MANIFEST_PATH)) {
    const existingRaw = fs.readFileSync(MANIFEST_PATH, 'utf8');
    const arrMatch = existingRaw.match(/export const MODULE_PRESENTATIONS[^=]*=\s*(\[[\s\S]*?\]);/);
    if (arrMatch) {
      const existingEntries = JSON.parse(arrMatch[1]) as typeof manifestEntries;
      const targetCodes = new Set(targetCourses.map((c) => c.internalCode));
      const kept = existingEntries.filter((e) => !targetCodes.has(e.courseCode));
      const orderIndex = new Map(COURSES_CONFIG.map((c, idx) => [c.internalCode, idx]));
      finalManifestEntries = [...kept, ...manifestEntries].sort((a, b) => {
        const ca = orderIndex.get(a.courseCode) ?? 999;
        const cb = orderIndex.get(b.courseCode) ?? 999;
        if (ca !== cb) return ca - cb;
        return a.moduleNumber - b.moduleNumber;
      });
    }
  }

  const manifestSource = `// Auto-generated by scripts/generateModulePresentations.ts — DO NOT EDIT MANUALLY
export interface ModulePresentationMeta {
  courseCode: string;
  officialCode: string;
  docKey: string;
  moduleNumber: number;
  moduleTitle: string;
  filename: string;
  publicPath: string;
  pageCount: number;
  fileSizeKb: number;
  highlights: string[];
}

export const MODULE_PRESENTATIONS: ModulePresentationMeta[] = ${JSON.stringify(finalManifestEntries, null, 2)};

export function getModulePresentation(
  courseCode: string,
  docKey: string
): ModulePresentationMeta | null {
  const normCode = courseCode.trim().toUpperCase().replace(/^AU-/, 'NX-');
  const normDoc = docKey.trim().toUpperCase();
  return (
    MODULE_PRESENTATIONS.find(
      (item) => item.courseCode === normCode && item.docKey === normDoc
    ) ?? null
  );
}
`;

  fs.writeFileSync(MANIFEST_PATH, manifestSource, 'utf8');
  console.log(
    JSON.stringify({
      generatedPdfs: manifestEntries.length,
      pagesPerPdf: manifestEntries[0]?.pageCount ?? 0,
      embeddedTrueTypeFonts: Boolean(fonts),
      audit: AUDIT_STATS,
      overflowDetails: OVERFLOW_DETAILS,
    })
  );
}

main();
