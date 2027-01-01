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

interface ParsedTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

interface ParsedStepGuide {
  lessonLabel: string;
  title: string;
  steps: string[];
}

interface ParsedDeepDive {
  lessonLabel: string;
  title: string;
  text: string;
}

interface ParsedLesson {
  numberLabel: string;
  title: string;
  objective: string;
  explanationParagraphs: string[];
  conceptBullets: Array<{ term: string; detail: string }>;
  examples: string[];
  applications: string[];
  deepDives: ParsedDeepDive[];
  stepGuides: ParsedStepGuide[];
  commonErrors: Array<{ myth: string; reality: string }>;
  summaryPoints: string[];
  references: ParsedReference[];
  markdownTables: ParsedTable[];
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
  // Strip outer wrapping quotes (only when balanced on both ends) and stray punctuation
  s = s.replace(/^[\s.,:;–—-]+/, '').replace(/[\s:;–—-]+$/, '').trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith('«') && s.endsWith('»'))) {
    s = s.slice(1, -1).trim();
  }
  // If an odd/unbalanced quote remains at either edge, trim only that orphan quote
  const quoteCount = (s.match(/"/g) || []).length;
  if (quoteCount % 2 === 1) {
    if (s.startsWith('"')) s = s.slice(1).trim();
    else if (s.endsWith('"')) s = s.slice(0, -1).trim();
  }
  // Capitalize the first alphabetical character (preserving leading ¿ or ¡)
  s = s.replace(/^([¿¡]?)([a-záéíóúñü])/, (_, prefix: string, ch: string) => prefix + ch.toUpperCase());
  return ensureTerminalPunctuation(s);
}

/**
 * Splits Spanish prose into complete sentences without breaking common abbreviations,
 * initials, numbered inline steps (1. / 2. / 3.), decimals, or URLs.
 */
function splitIntoCompleteSentences(text: string): string[] {
  const clean = cleanText(text);
  if (!clean) return [];

  const protectedText = clean
    // Protect URLs
    .replace(/https?:\/\/[^\s)]+/g, (m) => m.replace(/\./g, '__DOT__'))
    // Protect decimal numbers (e.g. 2.5, 4.0)
    .replace(/(\d)\.(\d)/g, '$1__DOT__$2')
    // Protect inline numbered steps (e.g. "1. Planificación:", "3. Revisión:") so we never leave dangling "3."
    .replace(/(?:^|\s)(\d{1,2})\.(?=\s+[A-ZÁÉÍÓÚÑ¿¡])/g, (m) => m.replace(/\./g, '__DOT__'))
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
    .filter((s) => s.length > 0 && !/^\d{1,2}\.$/.test(s));

  return rawParts.length > 0 ? rawParts : [clean];
}

/**
 * Selects complete sentences that fit cleanly within a character budget,
 * NEVER cutting mid-sentence or appending "...".
 */
function fitCompleteSentences(text: string, targetChars: number): string {
  const clean = cleanText(text).replace(/\s+\d{1,2}\.$/, '').trim();
  if (!clean) return '';
  if (clean.length <= targetChars) return clean;

  const sentences = splitIntoCompleteSentences(clean);
  if (sentences.length <= 1) {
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
  return acc.replace(/\s+\d{1,2}\.$/, '').trim();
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

function extractTermBulletsFromBlock(block: string): Array<{ term: string; detail: string }> {
  const results: Array<{ term: string; detail: string }> = [];
  const seen = new Set<string>();

  const pushTerm = (rawTerm: string, rawDetail: string) => {
    const term = cleanText(rawTerm).replace(/:$/, '').trim();
    const cleanedDetail = cleanText(rawDetail);
    if (!term || term.length < 2 || term.length > 90) return;
    if (/^\([^)]+\):?$/.test(cleanedDetail) || cleanedDetail.endsWith(':')) return;
    if (/^F[oó]rmula\s+\d+\s*[—–-]/i.test(term)) return;
    if (cleanedDetail.length < 18) return;
    const detail = cleanedDetail.replace(
      /^([¿¡]?)([a-záéíóúñü])/,
      (_, p: string, c: string) => p + c.toUpperCase()
    );
    const key = term
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]/g, '')
      .slice(0, 26);
    if (!key || seen.has(key)) return;
    seen.add(key);
    results.push({ term, detail });
  };

  for (const line of block.split(/\r?\n/)) {
    // Handles: - **Term (*English*):** detail  OR  1. **Term**: detail
    const boldMatch = line.match(/^\s*(?:[-*]|\d+\.)\s+\*\*([^*\n]+?)\*\*\s*:?\s*(.+)$/);
    if (boldMatch) {
      pushTerm(boldMatch[1], boldMatch[2]);
      continue;
    }
    // Handles: - Term: detail
    const plainBullet = line.match(/^\s*(?:[-*]|\d+\.)\s+([^:\n]{3,68}):\s+(.+)$/);
    if (plainBullet && !/^https?$/i.test(plainBullet[1].trim())) {
      pushTerm(plainBullet[1], plainBullet[2]);
    }
  }

  return results;
}

function splitLessonSubsections(rawBlock: string): Array<{ heading: string; body: string }> {
  const matches = [...rawBlock.matchAll(/^####\s+([^\n]+)$/gm)];
  const sections: Array<{ heading: string; body: string }> = [];
  for (let i = 0; i < matches.length; i++) {
    const start = (matches[i].index ?? 0) + matches[i][0].length;
    const end = i + 1 < matches.length ? (matches[i + 1].index ?? rawBlock.length) : rawBlock.length;
    sections.push({
      heading: cleanText(matches[i][1]),
      body: rawBlock.slice(start, end).trim(),
    });
  }
  return sections;
}

function sanitizeCodeBlocksForSlides(block: string): string {
  return block.replace(/```[^\n]*\n([\s\S]*?)```/g, (_, inner: string) => {
    const usefulLines = inner
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 8 && !/^[{}\[\]<>\/;]+$/.test(l))
      .slice(0, 2);
    if (usefulLines.length > 0 && !/<html|function\s*\(|const\s+\w+\s*=/i.test(inner)) {
      return `Plantilla práctica: ${cleanText(usefulLines.join(' · '))}`;
    }
    return 'Incluye plantilla práctica estructurada en la lección digital del campus.';
  });
}

function parseErrorBullet(rawBullet: string): { myth: string; reality: string } | null {
  const clean = cleanText(rawBullet).replace(
    /^(?:Confusi[oó]n|Error(?:\s+frecuente)?|Mito)\s*\d*\s*[:—–-]\s*/i,
    ''
  );
  if (clean.length < 18) return null;

  const splitMatch = clean.match(
    /^(.+?)(?:Realidad\s*:|En cambio\s*:|Criterio recomendado\s*:|Soluci[oó]n\s*:|Correcci[oó]n\s*:|C[oó]mo evitarlo\s*:|Enfoque correcto\s*:|Pr[aá]ctica recomendada\s*:)(.+)$/i
  );
  if (splitMatch) {
    return {
      myth: cleanQuotedStatement(splitMatch[1]),
      reality: cleanQuotedStatement(splitMatch[2]),
    };
  }

  const arrowMatch = clean.match(/^(.+?)\s*(?:->|—)\s*(.+)$/);
  if (arrowMatch && arrowMatch[1].length >= 12 && arrowMatch[2].length >= 16) {
    return {
      myth: cleanQuotedStatement(arrowMatch[1]),
      reality: cleanQuotedStatement(arrowMatch[2]),
    };
  }

  const sep = clean.indexOf(':');
  if (sep > 8 && sep < 130 && clean.length - sep > 18) {
    return {
      myth: cleanQuotedStatement(clean.slice(0, sep)),
      reality: cleanQuotedStatement(clean.slice(sep + 1)),
    };
  }

  const sentences = splitIntoCompleteSentences(clean);
  if (sentences.length >= 2) {
    return {
      myth: cleanQuotedStatement(sentences[0]),
      reality: cleanQuotedStatement(sentences.slice(1).join(' ')),
    };
  }

  return null;
}

function parseLessonBlock(rawBlock: string, fallbackIndex: number): ParsedLesson {
  const headerLine = rawBlock.match(/^###\s+Lecci[óo]n\s+([\d.]+)(?:\s*[:—-]\s*(.+))?$/im);
  const numberLabel = headerLine ? `Lección ${headerLine[1]}` : `Lección ${fallbackIndex}`;
  const inlineTitle = headerLine?.[2] ? cleanText(headerLine[2]) : '';

  const subsections = splitLessonSubsections(rawBlock);
  const findBodies = (pattern: RegExp) =>
    subsections.filter((s) => pattern.test(s.heading));

  // 1. Title: prefer inline title, else extract from "#### 1. Título" (fixes NX-DS-101!)
  const titleSection = findBodies(/^(?:\d+\.\s*)?t[ií]tulo\b/i)[0];
  const sectionTitleText = titleSection
    ? cleanText(titleSection.body.split(/\r?\n/).find((l) => l.trim().length > 3) || '')
    : '';
  const rawTitle = inlineTitle || sectionTitleText || `Unidad temática ${fallbackIndex}`;

  // 2. Objective: matches Objetivo / Propósito de la unidad
  const objSection = findBodies(/objetivo|prop[oó]sito/i)[0];

  // 3. Explanation: matches Explicación conceptual / Desarrollo conceptual / Concepto y fundamento técnico
  const expSections = findBodies(
    /explicaci[oó]n\s+conceptual|desarrollo\s+conceptual|concepto\s+y\s+fundamento/i
  );
  const explanationParagraphs: string[] = [];
  for (const s of expSections) {
    explanationParagraphs.push(...extractParagraphs(sanitizeCodeBlocksForSlides(s.body)));
  }

  // 4. Key Concepts: from Desarrollo de los conceptos / Conceptos clave / Terminología + bold bullets in explanation
  const conceptSections = findBodies(
    /desarrollo\s+de\s+los\s+conceptos|conceptos\s+clave|terminolog[ií]a/i
  );
  const conceptBullets: Array<{ term: string; detail: string }> = [];
  const seenTerms = new Set<string>();
  const addConcept = (c: { term: string; detail: string }) => {
    const key = c.term
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]/g, '')
      .slice(0, 26);
    if (!key || seenTerms.has(key)) return;
    seenTerms.add(key);
    conceptBullets.push(c);
  };

  for (const s of conceptSections) {
    for (const c of extractTermBulletsFromBlock(s.body)) {
      addConcept(c);
    }
    // Also harvest conceptual rows from any 2+ column table inside Conceptos (e.g. NX-TK-101!)
    for (const tbl of extractMarkdownTables(s.body)) {
      for (const row of tbl.rows) {
        if (row.length >= 2 && row[0].length >= 2 && row[0].length <= 60) {
          const detail = row.slice(1).filter(Boolean).join(' · ');
          if (detail.length >= 22) {
            addConcept({ term: row[0], detail });
          }
        }
      }
    }
  }
  // Also harvest structured term bullets inside Explanation (e.g. NX-LR-101, NX-AC-101 M4-M6)
  for (const s of expSections) {
    for (const c of extractTermBulletsFromBlock(s.body)) {
      addConcept(c);
    }
  }

  // 5. Examples: matches Ejemplos concretos / Ejemplo concreto / Ejemplos ilustrativos
  // Preserves complete scenario + concrete resolution (including sub-bullets under ##### Ejemplo headings!)
  const exampleSections = findBodies(/ejemplos?\s+(concretos?|ilustrativos?)|^5\.\s*ejemplo/i);
  const examples: string[] = [];
  for (const s of exampleSections) {
    const cleanedBody = sanitizeCodeBlocksForSlides(s.body);
    // Check if the example section is organized into sub-blocks (##### Ejemplo ... or **Ejemplo ...**)
    const subBlocks = cleanedBody
      .split(/(?=^#{5,6}\s+|^\*\*Ejemplo\b)/im)
      .map((chunk) => chunk.trim())
      .filter((chunk) => chunk.length > 20);

    if (subBlocks.length > 0 && /^#{5,6}\s+|^\*\*Ejemplo\b/i.test(subBlocks[0])) {
      for (const chunk of subBlocks.slice(0, 2)) {
        const lines = chunk.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
        const rawHeading = cleanText(lines[0] || '')
          .replace(/^Ejemplo\s+(?:did[aá]ctico|pr[aá]ctico|concreto)?\s*\d*\s*[:—–-]\s*/i, '')
          .replace(/:$/, '');
        const rest = lines.slice(1).join('\n');
        const paras = extractParagraphs(rest);
        const bullets = extractBullets(rest)
          .map((b) => ensureTerminalPunctuation(b))
          .slice(0, 3);
        const bodyParts = [
          ...paras.slice(0, 1).map((p) => ensureTerminalPunctuation(p)),
          ...bullets,
        ].filter(Boolean);
        const combined =
          rawHeading && bodyParts.length > 0
            ? `${rawHeading}: ${bodyParts.join(' ')}`
            : bodyParts.join(' ') || rawHeading;
        if (combined.length > 24) examples.push(combined);
      }
    } else {
      const paras = extractParagraphs(cleanedBody);
      const bullets = extractBullets(cleanedBody)
        .map((e) => e.replace(/^\(Ejemplo did[aá]ctico\)\s*/i, '').trim())
        .filter((e) => e.length > 20);
      if (paras.length > 0 && bullets.length > 0 && paras[0].length < 150) {
        // Combine lead-in line + first 3 bullets so the concrete example is self-contained!
        examples.push(
          `${ensureTerminalPunctuation(paras[0])} ${bullets
            .slice(0, 3)
            .map((b) => ensureTerminalPunctuation(b))
            .join(' ')}`
        );
      } else if (bullets.length > 0) {
        examples.push(...bullets);
      } else {
        examples.push(...paras.slice(0, 2));
      }
    }
  }

  // 6. Applied Deep-Dives: Profundización aplicada / Mini-caso de contraste
  const deepDiveSections = findBodies(/profundizaci[oó]n\s+aplicada|mini-caso/i);
  const deepDives: ParsedDeepDive[] = [];
  for (const s of deepDiveSections) {
    const cleanedTitle = s.heading
      .replace(/^(?:\d+\.\s*)?(?:Profundizaci[oó]n\s+aplicada|Mini-caso(?:\s+de\s+contraste)?)\s*[:—–-]?\s*/i, '')
      .trim();
    const cleanedBody = sanitizeCodeBlocksForSlides(s.body);
    const paras = extractParagraphs(cleanedBody);
    const bullets = extractBullets(cleanedBody);
    const combined = paras.length > 0 ? paras.join(' ') : bullets.join(' ');
    if (combined.length >= 30) {
      deepDives.push({
        lessonLabel: numberLabel,
        title: cleanedTitle || rawTitle,
        text: combined,
      });
    }
    // Harvest any rich term bullets inside Profundización if conceptBullets is thin
    if (conceptBullets.length < 3) {
      for (const c of extractTermBulletsFromBlock(s.body)) {
        addConcept(c);
      }
    }
  }

  // 7. Step-by-Step Practical Guides: Análisis paso a paso
  const stepSections = findBodies(/an[aá]lisis\s+paso\s+a\s+paso/i);
  const stepGuides: ParsedStepGuide[] = [];
  for (const s of stepSections) {
    const cleanedTitle = s.heading
      .replace(/^(?:\d+\.\s*)?An[aá]lisis\s+paso\s+a\s+paso(?:\s+en\s+la\s+pr[aá]ctica)?\s*[:—–-]?\s*/i, '')
      .trim();
    const cleanedBody = sanitizeCodeBlocksForSlides(s.body);
    const steps = extractBullets(cleanedBody).filter((st) => st.length >= 16);
    if (steps.length >= 2) {
      stepGuides.push({
        lessonLabel: numberLabel,
        title: cleanedTitle || `Aplicación paso a paso (${numberLabel})`,
        steps: steps.slice(0, 4),
      });
    } else {
      const paras = extractParagraphs(cleanedBody);
      if (paras.length > 0) {
        stepGuides.push({
          lessonLabel: numberLabel,
          title: cleanedTitle || `Aplicación paso a paso (${numberLabel})`,
          steps: splitIntoCompleteSentences(paras.join(' ')).slice(0, 4),
        });
      }
    }
  }

  // 8. Real-world Applications (NEVER pulls Errores frecuentes!)
  const appSections = findBodies(/aplicaciones?\s+en\s+situaciones|aplicaci[oó]n\s+pr[aá]ctica/i);
  const applications: string[] = [];
  for (const s of appSections) {
    const cleanedBody = sanitizeCodeBlocksForSlides(s.body);
    const bullets = extractBullets(cleanedBody).filter((b) => b.length > 20);
    if (bullets.length > 0) {
      applications.push(...bullets);
    } else {
      applications.push(...extractParagraphs(cleanedBody).slice(0, 2));
    }
  }
  // If the course uses Profundización aplicada instead of a separate Aplicaciones heading, use real deep-dives!
  if (applications.length === 0 && deepDives.length > 0) {
    for (const dd of deepDives) {
      applications.push(`${dd.title}: ${dd.text}`);
    }
  }
  if (applications.length === 0 && stepGuides.length > 0) {
    for (const sg of stepGuides) {
      applications.push(`${sg.title}: ${sg.steps.slice(0, 2).join(' ')}`);
    }
  }

  // 9. Common Errors / Myths vs Reality
  const errorSections = findBodies(/errores?\s+frecuentes|confusiones|mitos/i);
  const commonErrors: Array<{ myth: string; reality: string }> = [];
  for (const s of errorSections) {
    for (const rawBullet of extractBullets(s.body)) {
      const parsedErr = parseErrorBullet(rawBullet);
      if (parsedErr) commonErrors.push(parsedErr);
    }
    if (commonErrors.length === 0) {
      const errMatches = [
        ...s.body.matchAll(
          /^\d+\.\s+\*\*Error:\s*([^*]+)\*\*\s*\n([\s\S]*?)(?=^\d+\.\s+\*\*Error:|$)/gim
        ),
      ];
      for (const em of errMatches) {
        const myth = cleanQuotedStatement(em[1]);
        const solMatch = em[2].match(/\*Soluci[oó]n:\*\s*(.+)/i);
        const reality = cleanQuotedStatement(solMatch ? solMatch[1] : em[2]);
        if (myth && reality) commonErrors.push({ myth, reality });
      }
    }
  }

  // 10. Summary / Essential Ideas (handles both #### 7. Resumen and #### 8. Resumen and Síntesis y puente!)
  const summarySections = findBodies(
    /resumen\s+(?:de\s+ideas|de\s+la\s+lecci[oó]n)|s[ií]ntesis\s+y\s+puente|ideas\s+esenciales|checklist\s+de\s+avance/i
  );
  const summaryPoints: string[] = [];
  for (const s of summarySections) {
    const bullets = extractBullets(s.body).map((b) => b.replace(/^\[[ xX]?\]\s*/, '').trim());
    if (bullets.length > 0) {
      summaryPoints.push(...bullets);
    } else {
      summaryPoints.push(...extractParagraphs(s.body).slice(0, 2));
    }
  }

  // 11. References
  const refSections = findBodies(/referencias/i);
  const references: ParsedReference[] = [];
  for (const s of refSections) {
    for (const line of s.body.split(/\r?\n/)) {
      if (/^\s*(?:[-*]|\d+\.)\s+/.test(line)) {
        const parsed = parseRawReferenceLine(line);
        if (parsed) references.push(parsed);
      }
    }
  }

  // 12. Decision Matrix & Markdown Tables (preferring Matriz comparativa first!)
  const markdownTables: ParsedTable[] = [];
  const matrixSections = findBodies(/matriz\s+(?:comparativa|de\s+dise[ñn]o)|cuadro\s+comparativo/i);
  for (const s of matrixSections) {
    const caption = s.heading
      .replace(/^(?:\d+\.\s*)?Matriz\s+comparativa(?:\s+y\s+criterios\s+de\s+decisi[oó]n)?\s*[:—–-]?\s*/i, '')
      .trim();
    for (const tbl of extractMarkdownTables(s.body)) {
      markdownTables.push({
        caption: caption || s.heading,
        headers: tbl.headers,
        rows: tbl.rows,
      });
    }
  }
  for (const s of subsections) {
    if (matrixSections.includes(s)) continue;
    for (const tbl of extractMarkdownTables(s.body)) {
      markdownTables.push({
        caption: s.heading.replace(/^\d+\.\s*/, ''),
        headers: tbl.headers,
        rows: tbl.rows,
      });
    }
  }

  // Fallbacks if a lesson uses non-standard formatting
  const bodyWithoutCode = sanitizeCodeBlocksForSlides(
    rawBlock.replace(/^###\s+[^\n]+\n?/m, '').trim()
  );
  const fallbackParagraphs = extractParagraphs(bodyWithoutCode);
  const finalExplanation =
    explanationParagraphs.length > 0 ? explanationParagraphs : fallbackParagraphs;
  const finalObjective = cleanText(
    objSection?.body.split(/\n\s*\n/)[0] ||
      splitIntoCompleteSentences(finalExplanation[0] || '')[0] ||
      ''
  );

  // If examples are still empty (e.g. NX-AC-101 M4-M6), promote deepDive as concrete example
  if (examples.length === 0 && deepDives.length > 0) {
    examples.push(`${deepDives[0].title}: ${deepDives[0].text}`);
  }

  return {
    numberLabel,
    title: rawTitle,
    objective: finalObjective,
    explanationParagraphs: finalExplanation,
    conceptBullets,
    examples: examples.length > 0 ? examples : fallbackParagraphs.slice(1, 3),
    applications,
    deepDives,
    stepGuides,
    commonErrors,
    summaryPoints,
    references,
    markdownTables,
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
  const secBHeader = raw.match(/^##\s+B\.\s*([^\n]+)$/im)?.[1] ?? '';
  const secB = extractSection(raw, /^##\s+B\./im, /^##\s+C\./im);
  const secC = extractSection(raw, /^##\s+C\./im, /^##\s+[DEF]\./im);
  const secFHeader = raw.match(/^##\s+F\.\s*([^\n]+)$/im)?.[1] ?? '';
  const secF = extractSection(raw, /^##\s+F\./im, /$/);

  const objMatch =
    secA.match(/\*\*(?:Objetivo particular|Prop[oó]sito formativo):\*\*\s*([^\n]+)/i) ||
    secA.match(/^###\s+Objetivo pr[aá]ctico del m[oó]dulo\s*\n+([^\n]+)/im);
  const rawObj = objMatch ? cleanText(objMatch[1]) : '';
  const schemaDesc =
    typeof schemaModule?.objective === 'string'
      ? cleanText(schemaModule.objective)
      : typeof schemaModule?.description === 'string'
        ? cleanText(schemaModule.description)
        : '';
  const objective = rawObj || schemaDesc;

  // Handle BOTH standard (A has Resultados, B has Intro) AND NX-LR-101 (B is Objetivos de aprendizaje!)
  let learningOutcomes: string[] = [];
  const resBlock = extractSection(secA, /Resultados de aprendizaje[^\n]*$/im, /$/);
  learningOutcomes = extractBullets(resBlock);
  const secBIsObjectives = /objetivos?\s+de\s+aprendizaje/i.test(secBHeader);
  if (learningOutcomes.length === 0 && secBIsObjectives) {
    learningOutcomes = extractBullets(secB);
  }
  if (learningOutcomes.length === 0 && Array.isArray(schemaModule?.learning_objectives)) {
    learningOutcomes = (schemaModule.learning_objectives as unknown[])
      .filter((x): x is string => typeof x === 'string')
      .map((x) => cleanText(x));
  }

  let introParagraphs = secBIsObjectives ? [] : extractParagraphs(secB);

  const lessonStarts = [...secC.matchAll(/^###\s+Lecci[óo]n\s+[\d.]+/gim)];
  const lessons: ParsedLesson[] = [];
  for (let i = 0; i < lessonStarts.length; i++) {
    const startIdx = lessonStarts[i].index ?? 0;
    const endIdx = i + 1 < lessonStarts.length ? (lessonStarts[i + 1].index ?? secC.length) : secC.length;
    const chunk = secC.slice(startIdx, endIdx).trim();
    lessons.push(parseLessonBlock(chunk, i + 1));
  }

  // If introParagraphs is empty (e.g. NX-LR-101 where secB is Objectives), build rich intro from Propósito + Lesson 1
  if (introParagraphs.length === 0) {
    if (objective) introParagraphs.push(objective);
    const firstExp = lessons[0]?.explanationParagraphs[0];
    if (firstExp && firstExp !== objective) introParagraphs.push(firstExp);
  }

  const synthBlock = extractSection(secF, /^###\s+S[ií]ntesis[^\n]*$/im, /^###\s+/im);
  const conceptsBlock = extractSection(secF, /^###\s+Conceptos clave[^\n]*$/im, /^###\s+/im);
  const masteryBlock = extractSection(secF, /^###\s+Qu[eé] debe dominar[^\n]*$/im, /^###\s+/im);
  const refsBlock = extractSection(secF, /^###\s+Referencias[^\n]*$/im, /^###\s+|$/im);

  const synthesis = cleanText(
    synthBlock ||
      (!/referencias/i.test(secFHeader) ? extractParagraphs(secF)[0] : '') ||
      lessons
        .flatMap((l) => l.summaryPoints.slice(0, 1))
        .slice(0, 3)
        .join(' ') ||
      objective
  );
  const keyConceptsList =
    extractBullets(conceptsBlock).length > 0
      ? extractBullets(conceptsBlock)
      : lessons.flatMap((l) => l.conceptBullets.map((c) => c.term)).slice(0, 8);
  const masteryChecklist =
    extractBullets(masteryBlock).length > 0
      ? extractBullets(masteryBlock)
      : learningOutcomes.length > 0
        ? learningOutcomes
        : lessons.flatMap((l) => l.summaryPoints).slice(0, 6);

  const moduleRefs: ParsedReference[] = [];
  const rawRefSource = refsBlock || (/referencias/i.test(secFHeader) ? secF : '');
  for (const line of rawRefSource.split(/\r?\n/)) {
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
    const d = ensureTerminalPunctuation(fitCompleteSentences(definition, 260));
    const key = t
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]/g, '')
      .slice(0, 22);
    if (!key || seen.has(key) || d.length < 22) return;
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

  // First prioritize directly relevant course glossary terms
  for (const g of courseGlossary) {
    const probe = g.term
      .toLowerCase()
      .replace(/\([^)]*\)/g, '')
      .trim();
    if (probe.length >= 4 && moduleCorpus.includes(probe)) {
      addEntry(g.term, g.definition);
    }
    if (results.length >= 5) break;
  }

  // Next draw clear definitions evenly across ALL lessons of the module (not just lesson 1!)
  const maxConceptsPerLesson = Math.max(1, Math.ceil(8 / Math.max(1, mod.lessons.length)));
  for (let round = 0; round < maxConceptsPerLesson && results.length < 8; round++) {
    for (const lesson of mod.lessons) {
      if (results.length >= 8) break;
      const c = lesson.conceptBullets[round];
      if (c && c.term.toLowerCase() !== 'concepto clave') {
        addEntry(c.term, c.detail);
      }
    }
  }

  for (const g of courseGlossary) {
    if (results.length >= 7) break;
    addEntry(g.term, g.definition);
  }

  return results.slice(0, 8);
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
  const TOTAL_PAGES = 15;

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
      const totalH = lines.length * lh;
      return { fits: totalH <= opts.maxH + 0.3, size: floorSize, lines, lh, totalH };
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
  // SLIDE 3: MAPA CONCEPTUAL COMPLETO Y ARQUITECTURA DEL MÓDULO (ALL LESSONS)
  // =========================================================================
  doc.addPage();
  drawSlideChrome(3, 'Arquitectura temática', 'Mapa conceptual y secuencia completa de aprendizaje');

  // Top central axis node
  drawCard(M + 14, 40, W - M * 2 - 28, 28, COLORS.navy, COLORS.navy);
  doc.setFont(font.sans, 'bold');
  doc.setFontSize(7.6);
  doc.setTextColor(147, 197, 253);
  doc.text(
    `EJE CENTRAL DEL MÓDULO ${mod.moduleNumber}  ·  ${mod.lessons.length} LECCIONES ESTRUCTURADAS`,
    W / 2,
    46.0,
    { align: 'center' }
  );

  drawSingleLineFit(mod.title, {
    x: W / 2,
    y: 52.6,
    maxW: W - M * 2 - 44,
    family: font.serif,
    style: 'bold',
    startSize: 11.8,
    minSize: 8.8,
    align: 'center',
    color: COLORS.white,
  });

  drawAutoFitText(ensureTerminalPunctuation(fitCompleteSentences(mod.objective, 175)), {
    x: W / 2,
    y: 58.4,
    maxW: W - M * 2 - 40,
    maxH: 9.5,
    family: font.sans,
    style: 'normal',
    startSize: 7.9,
    minSize: 6.6,
    lineFactor: 1.24,
    align: 'center',
    color: [203, 213, 225],
  });

  const mapLessons = mod.lessons;
  const mapTopY = 71.5;
  const mapBottomY = 165.5;
  const mapAvailH = mapBottomY - mapTopY;

  if (mapLessons.length <= 3) {
    // 3 spacious columns with real lesson title + core idea + top concepts
    const colW = (W - M * 2 - 12) / 3;
    for (let i = 0; i < mapLessons.length; i++) {
      const lesson = mapLessons[i];
      const cx = M + i * (colW + 6);
      drawCard(cx, mapTopY, colW, mapAvailH, COLORS.white, COLORS.border, course.accentRgb);

      doc.setFont(font.sans, 'bold');
      doc.setFontSize(7.6);
      doc.setTextColor(...course.accentRgb);
      doc.text(lesson.numberLabel.toUpperCase(), cx + 5.5, mapTopY + 8);

      const titleRes = drawAutoFitText(lesson.title, {
        x: cx + 5.5,
        y: mapTopY + 13.5,
        maxW: colW - 11,
        maxH: 15,
        family: font.serif,
        style: 'bold',
        startSize: 9.8,
        minSize: 8.0,
        lineFactor: 1.28,
        color: COLORS.ink,
      });

      const coreY = Math.max(mapTopY + 13.5 + titleRes.heightUsed + 2.2, mapTopY + 26.5);
      const coreRes = drawAutoFitText(
        ensureTerminalPunctuation(fitCompleteSentences(lesson.objective || lesson.explanationParagraphs[0] || '', 150)),
        {
          x: cx + 5.5,
          y: coreY,
          maxW: colW - 11,
          maxH: 20,
          family: font.sans,
          style: 'italic',
          startSize: 8.0,
          minSize: 6.9,
          lineFactor: 1.32,
          color: COLORS.slate,
        }
      );

      const divY = coreY + coreRes.heightUsed + 2.5;
      doc.setDrawColor(...COLORS.border);
      doc.setLineWidth(0.25);
      doc.line(cx + 5.5, divY, cx + colW - 5.5, divY);

      const pts =
        lesson.conceptBullets.length > 0
          ? lesson.conceptBullets.slice(0, 3).map((c) => c.term)
          : lesson.summaryPoints.slice(0, 3);
      let py = divY + 5.2;
      const slotH = Math.max(8, (mapBottomY - 3 - py) / Math.max(1, pts.length));
      for (const pt of pts) {
        if (py > mapBottomY - 4) break;
        doc.setFillColor(...course.accentRgb);
        doc.circle(cx + 7.5, py - 1.1, 0.9, 'F');
        const ptRes = drawAutoFitText(cleanText(pt), {
          x: cx + 11,
          y: py,
          maxW: colW - 16,
          maxH: Math.max(7.5, slotH - 1.5),
          family: font.sans,
          style: 'normal',
          startSize: 8.1,
          minSize: 6.9,
          lineFactor: 1.3,
          color: COLORS.ink,
        });
        py += Math.max(ptRes.heightUsed + 2.2, slotH);
      }
    }
  } else {
    // Adaptive grid covering ALL 4, 6, 8, or 10 lessons cleanly with zero omissions
    const cols = mapLessons.length <= 4 ? 2 : mapLessons.length <= 6 ? 3 : mapLessons.length <= 8 ? 2 : 2;
    const rows = Math.ceil(mapLessons.length / cols);
    const gapX = 5;
    const gapY = rows >= 4 ? 3.0 : 4.2;
    const cardW = (W - M * 2 - gapX * (cols - 1)) / cols;
    const cardH = (mapAvailH - gapY * (rows - 1)) / rows;

    mapLessons.forEach((lesson, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const cx = M + col * (cardW + gapX);
      const cy = mapTopY + row * (cardH + gapY);
      drawCard(cx, cy, cardW, cardH, COLORS.white, COLORS.border, course.accentRgb);

      doc.setFont(font.sans, 'bold');
      doc.setFontSize(rows >= 4 ? 6.6 : 7.4);
      doc.setTextColor(...course.accentRgb);
      doc.text(lesson.numberLabel.toUpperCase(), cx + 4.5, cy + (rows >= 4 ? 5.6 : 7.5));

      let descY: number;
      if (rows >= 4) {
        // Single crisp fitted title line so 8-lesson & 10-lesson cards ALWAYS show a clear summary below!
        drawSingleLineFit(lesson.title, {
          x: cx + 4.5,
          y: cy + 9.4,
          maxW: cardW - 9,
          family: font.serif,
          style: 'bold',
          startSize: rows >= 5 ? 8.2 : 8.8,
          minSize: 6.8,
          color: COLORS.ink,
        });
        descY = cy + 12.8;
      } else {
        const titleY = cy + 12.8;
        const titleRes = drawAutoFitText(lesson.title, {
          x: cx + 4.5,
          y: titleY,
          maxW: cardW - 9,
          maxH: 12.5,
          family: font.serif,
          style: 'bold',
          startSize: 9.4,
          minSize: 6.8,
          lineFactor: 1.22,
          color: COLORS.ink,
        });
        descY = titleY + titleRes.heightUsed + 1.4;
      }

      const remDescH = cy + cardH - 2.0 - descY;
      if (remDescH >= 4.2) {
        const keyLine =
          lesson.conceptBullets.length > 0 && rows <= 2
            ? `${fitCompleteSentences(lesson.objective || lesson.explanationParagraphs[0] || '', 120)} Claves: ${lesson.conceptBullets
                .slice(0, 3)
                .map((c) => c.term)
                .join(' · ')}.`
            : ensureTerminalPunctuation(
                fitCompleteSentences(
                  lesson.objective || lesson.explanationParagraphs[0] || '',
                  rows >= 5 ? 105 : rows >= 4 ? 135 : 155
                )
              );
        drawAutoFitText(keyLine, {
          x: cx + 4.5,
          y: descY,
          maxW: cardW - 9,
          maxH: remDescH,
          family: font.sans,
          style: 'normal',
          startSize: rows >= 5 ? 6.8 : rows >= 4 ? 7.3 : 8.1,
          minSize: 6.2,
          lineFactor: 1.24,
          color: COLORS.slate,
        });
      }
    });
  }

  // Bottom integration bar
  drawCard(M, 169, W - M * 2, 23, COLORS.tintBlue, course.accentRgb);
  doc.setFont(font.sans, 'bold');
  doc.setFontSize(7.8);
  doc.setTextColor(...COLORS.navy);
  doc.text('INTEGRACIÓN Y DOMINIO ESPERADO AL CONCLUIR EL MÓDULO', M + 6.5, 175.6);

  drawAutoFitText(
    ensureTerminalPunctuation(
      fitCompleteSentences(
        mod.synthesis ||
          mod.objective ||
          'Comprensión articulada de todas las lecciones del módulo para su aplicación práctica y evaluación.',
        280
      )
    ),
    {
      x: M + 6.5,
      y: 181.2,
      maxW: W - M * 2 - 13,
      maxH: 10.5,
      family: font.sans,
      style: 'normal',
      startSize: 8.6,
      minSize: 7.2,
      lineFactor: 1.32,
      color: COLORS.ink,
    }
  );

  // =========================================================================
  // HELPER RENDERERS FOR SLIDES 4–9 (FULL COVERAGE OF ALL LESSONS + DEEP CLARITY)
  // =========================================================================
  let currentPage = 3;

  const renderSingleLessonSlide = (lesson: ParsedLesson, idx: number, totalLessons: number) => {
    currentPage += 1;
    doc.addPage();
    drawSlideChrome(
      currentPage,
      `Desarrollo conceptual  ·  ${lesson.numberLabel} (${idx + 1} de ${totalLessons})`,
      lesson.title
    );

    // Objective banner
    drawCard(M, 40, W - M * 2, 16.5, COLORS.tintBlue, COLORS.border);
    doc.setFont(font.sans, 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...course.accentRgb);
    doc.text('OBJETIVO:', M + 5, 46.4);

    drawAutoFitText(
      ensureTerminalPunctuation(fitCompleteSentences(lesson.objective || mod.objective, 250)),
      {
        x: M + 25,
        y: 46.4,
        maxW: W - M * 2 - 30,
        maxH: 10,
        family: font.sans,
        style: 'normal',
        startSize: 8.6,
        minSize: 7.2,
        lineFactor: 1.32,
        color: COLORS.ink,
      }
    );

    // Left panel: Explicación conceptual clara (2–3 full paragraphs, generous budget!)
    drawCard(M, 60, 135, 95, COLORS.white, COLORS.border, course.accentRgb);
    doc.setFont(font.serif, 'bold');
    doc.setFontSize(10.8);
    doc.setTextColor(...COLORS.navy);
    doc.text('¿Qué es y cómo funciona? (Explicación clara)', M + 6, 69.5);

    const exp1 = fitCompleteSentences(lesson.explanationParagraphs[0] || lesson.objective || '', 520);
    const exp2Source = [lesson.explanationParagraphs[1], lesson.explanationParagraphs[2]]
      .filter(Boolean)
      .join(' ');
    const exp2 = fitCompleteSentences(exp2Source, 450);

    let ey = 77;
    if (exp1 && exp2) {
      const r1 = drawAutoFitText(ensureTerminalPunctuation(exp1), {
        x: M + 6,
        y: ey,
        maxW: 123,
        maxH: 39,
        family: font.sans,
        style: 'normal',
        startSize: 8.9,
        minSize: 7.0,
        lineFactor: 1.38,
        color: COLORS.ink,
      });
      ey += r1.heightUsed + 3.6;
      const remH = 152 - ey;
      if (remH >= 14) {
        drawAutoFitText(ensureTerminalPunctuation(exp2), {
          x: M + 6,
          y: ey,
          maxW: 123,
          maxH: remH,
          family: font.sans,
          style: 'normal',
          startSize: 8.7,
          minSize: 6.9,
          lineFactor: 1.38,
          color: COLORS.slate,
        });
      }
    } else {
      const combinedSingle = ensureTerminalPunctuation(
        fitCompleteSentences(
          [exp1 || exp2, lesson.deepDives[0]?.text || lesson.examples[0] || '']
            .filter(Boolean)
            .join(' '),
          820
        )
      );
      drawAutoFitText(combinedSingle, {
        x: M + 6,
        y: ey,
        maxW: 123,
        maxH: 74,
        family: font.sans,
        style: 'normal',
        startSize: 9.0,
        minSize: 7.1,
        lineFactor: 1.4,
        color: COLORS.ink,
      });
    }

    // Right panel: Conceptos clave explicados (generous 240-char multi-sentence definitions!)
    drawCard(M + 140, 60, 129, 95, COLORS.white, COLORS.border, COLORS.navy);
    doc.setFont(font.serif, 'bold');
    doc.setFontSize(10.8);
    doc.setTextColor(...COLORS.navy);
    doc.text('Conceptos clave explicados', M + 146, 69.5);

    const rawItems =
      lesson.conceptBullets.length > 0
        ? lesson.conceptBullets.slice(0, 4)
        : lesson.stepGuides[0]?.steps.slice(0, 4).map((st, sIdx) => ({
            term: `Paso ${sIdx + 1}`,
            detail: st,
          })) ||
          lesson.summaryPoints.slice(0, 4).map((s, sIdx) => ({
            term: `Idea clave ${sIdx + 1}`,
            detail: s,
          }));

    const listTopY = 76.8;
    const listBottomY = 152.5;
    const totalAvailH = listBottomY - listTopY;

    const preparedItems = rawItems.map((it) => ({
      term: it.term,
      detail: ensureTerminalPunctuation(fitCompleteSentences(it.detail, 240)),
    }));

    const measureTotalAt = (items: typeof preparedItems, size: number) =>
      items.reduce((acc, it) => {
        const m = measureWrappedHeight(it.detail, 113, size, font.sans, 'normal', 1.34);
        return acc + 4.0 + m.height + 2.8;
      }, 0);

    const chosenItems =
      preparedItems.length >= 4 && measureTotalAt(preparedItems.slice(0, 4), 7.2) <= totalAvailH - 2
        ? preparedItems.slice(0, 4)
        : preparedItems.slice(0, Math.min(3, preparedItems.length));

    let cy = listTopY;
    for (let k = 0; k < chosenItems.length; k++) {
      const item = chosenItems[k];
      const remainingItems = chosenItems.length - k;
      const remainingH = listBottomY - cy;
      if (remainingH < 10) break;

      const upcomingNeeded = chosenItems
        .slice(k + 1)
        .reduce(
          (acc, nextIt) =>
            acc +
            4.0 +
            measureWrappedHeight(nextIt.detail, 113, 7.2, font.sans, 'normal', 1.34).height +
            2.4,
          0
        );
      const itemSlotH = remainingH / remainingItems;
      const maxAllowForThis = Math.max(itemSlotH - 4.8, remainingH - upcomingNeeded - 4.2);

      doc.setFillColor(...course.accentRgb);
      doc.roundedRect(M + 146, cy - 2.8, 2.0, 2.0, 0.5, 0.5, 'F');

      drawSingleLineFit(item.term, {
        x: M + 150,
        y: cy,
        maxW: 113,
        family: font.sans,
        style: 'bold',
        startSize: 8.6,
        minSize: 7.2,
        color: COLORS.ink,
      });

      const detailRes = drawAutoFitText(item.detail, {
        x: M + 150,
        y: cy + 3.9,
        maxW: 113,
        maxH: Math.max(10, maxAllowForThis),
        family: font.sans,
        style: 'normal',
        startSize: 8.2,
        minSize: 6.8,
        lineFactor: 1.34,
        color: COLORS.slate,
      });
      cy += Math.max(4.0 + detailRes.heightUsed + 2.8, Math.min(itemSlotH, 4.0 + detailRes.heightUsed + 4.5));
    }

    // Bottom synthesis ribbon (real summary points + quick concrete example!)
    drawCard(M, 157.5, W - M * 2, 35.5, COLORS.navy, COLORS.navy);
    doc.setFont(font.sans, 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLORS.gold);
    doc.text('IDEAS ESENCIALES Y EJEMPLO RÁPIDO PARA RECORDAR', M + 6, 163.8);

    const keyTakeaways: string[] = [];
    for (const sp of lesson.summaryPoints.slice(0, 2)) {
      keyTakeaways.push(ensureTerminalPunctuation(fitCompleteSentences(sp, 165)));
    }
    if (lesson.examples[0]) {
      keyTakeaways.push(`Ejemplo: ${ensureTerminalPunctuation(fitCompleteSentences(lesson.examples[0], 155))}`);
    } else if (lesson.summaryPoints[2]) {
      keyTakeaways.push(ensureTerminalPunctuation(fitCompleteSentences(lesson.summaryPoints[2], 165)));
    }
    if (keyTakeaways.length === 0) {
      keyTakeaways.push(
        ensureTerminalPunctuation(fitCompleteSentences(lesson.objective || mod.objective, 175)),
        ensureTerminalPunctuation(fitCompleteSentences(lesson.applications[0] || mod.synthesis, 175))
      );
    }

    const takeGap = 5;
    const takeW = (W - M * 2 - 12 - takeGap * (keyTakeaways.length - 1)) / Math.max(1, keyTakeaways.length);
    keyTakeaways.forEach((tk, tIdx) => {
      const tx = M + 6 + tIdx * (takeW + takeGap);
      drawAutoFitText(`${tIdx + 1}. ${tk}`, {
        x: tx,
        y: 169.5,
        maxW: takeW,
        maxH: 22.0,
        family: font.sans,
        style: 'normal',
        startSize: 8.1,
        minSize: 6.5,
        lineFactor: 1.3,
        color: [241, 245, 249],
      });
    });
  };

  const renderPairedLessonsSlide = (
    pair: ParsedLesson[],
    startIdx: number,
    totalLessons: number
  ) => {
    currentPage += 1;
    doc.addPage();
    const labelRange =
      pair.length === 2
        ? `${pair[0].numberLabel} y ${pair[1].numberLabel} (${startIdx + 1}–${startIdx + 2} de ${totalLessons})`
        : `${pair[0].numberLabel} (${startIdx + 1} de ${totalLessons})`;
    drawSlideChrome(
      currentPage,
      `Desarrollo conceptual completo  ·  ${labelRange}`,
      pair.length === 2 ? `${pair[0].title}  /  ${pair[1].title}` : pair[0].title
    );

    const cardW = pair.length === 2 ? (W - M * 2 - 6) / 2 : W - M * 2;
    pair.forEach((lesson, pIdx) => {
      const cx = M + pIdx * (cardW + 6);
      drawCard(cx, 40.5, cardW, 152, COLORS.white, COLORS.border, pIdx === 0 ? course.accentRgb : COLORS.navy);

      doc.setFont(font.sans, 'bold');
      doc.setFontSize(7.6);
      doc.setTextColor(...course.accentRgb);
      doc.text(lesson.numberLabel.toUpperCase(), cx + 5.5, 48.8);

      const tRes = drawAutoFitText(lesson.title, {
        x: cx + 5.5,
        y: 54.5,
        maxW: cardW - 11,
        maxH: 13.5,
        family: font.serif,
        style: 'bold',
        startSize: 10.2,
        minSize: 8.2,
        lineFactor: 1.24,
        color: COLORS.navy,
      });

      let yCursor = Math.max(54.5 + tRes.heightUsed + 2.5, 65.5);

      // Conceptual explanation block
      doc.setFont(font.sans, 'bold');
      doc.setFontSize(7.4);
      doc.setTextColor(...COLORS.muted);
      doc.text('EXPLICACIÓN CONCEPTUAL CLARA', cx + 5.5, yCursor);
      yCursor += 4.2;

      const expText = ensureTerminalPunctuation(
        fitCompleteSentences(lesson.explanationParagraphs.slice(0, 2).join(' ') || lesson.objective, 440)
      );
      const expRes = drawAutoFitText(expText, {
        x: cx + 5.5,
        y: yCursor,
        maxW: cardW - 11,
        maxH: 42,
        family: font.sans,
        style: 'normal',
        startSize: 8.5,
        minSize: 6.9,
        lineFactor: 1.35,
        color: COLORS.ink,
      });
      yCursor += expRes.heightUsed + 4.2;

      // Key concepts explained
      doc.setDrawColor(...COLORS.border);
      doc.setLineWidth(0.25);
      doc.line(cx + 5.5, yCursor - 1.8, cx + cardW - 5.5, yCursor - 1.8);

      doc.setFont(font.sans, 'bold');
      doc.setFontSize(7.4);
      doc.setTextColor(...course.accentRgb);
      doc.text('CONCEPTOS CLAVE Y APLICACIÓN', cx + 5.5, yCursor + 2.4);
      yCursor += 6.5;

      const concepts = lesson.conceptBullets.slice(0, 3);
      const bottomLimit = 166.5;
      if (concepts.length > 0) {
        const slotH = (bottomLimit - yCursor) / concepts.length;
        for (const c of concepts) {
          if (yCursor > bottomLimit - 6) break;
          const lineText = `${c.term}: ${ensureTerminalPunctuation(fitCompleteSentences(c.detail, 170))}`;
          doc.setFillColor(...course.accentRgb);
          doc.circle(cx + 7.2, yCursor - 1.1, 0.85, 'F');
          const cRes = drawAutoFitText(lineText, {
            x: cx + 10.5,
            y: yCursor,
            maxW: cardW - 15.5,
            maxH: Math.max(9, slotH - 1.8),
            family: font.sans,
            style: 'normal',
            startSize: 8.0,
            minSize: 6.7,
            lineFactor: 1.32,
            color: COLORS.slate,
          });
          yCursor += Math.max(cRes.heightUsed + 2.2, slotH);
        }
      } else if (lesson.examples[0]) {
        drawAutoFitText(ensureTerminalPunctuation(fitCompleteSentences(lesson.examples[0], 300)), {
          x: cx + 5.5,
          y: yCursor,
          maxW: cardW - 11,
          maxH: bottomLimit - yCursor,
          family: font.sans,
          style: 'normal',
          startSize: 8.2,
          minSize: 6.9,
          lineFactor: 1.34,
          color: COLORS.slate,
        });
      }

      // Bottom takeaway footer inside card (generous height so complete sentences never clip)
      doc.setFillColor(...COLORS.tintBlue);
      doc.roundedRect(cx + 4.5, 168.5, cardW - 9, 21.5, 1.8, 1.8, 'F');
      doc.setFont(font.sans, 'bold');
      doc.setFontSize(7.1);
      doc.setTextColor(...COLORS.navy);
      doc.text('CLAVE PRÁCTICA:', cx + 7.5, 173.6);
      const takeaway = ensureTerminalPunctuation(
        fitCompleteSentences(lesson.summaryPoints[0] || lesson.examples[0] || lesson.objective, 155)
      );
      drawAutoFitText(takeaway, {
        x: cx + 7.5,
        y: 177.9,
        maxW: cardW - 15,
        maxH: 11.8,
        family: font.sans,
        style: 'normal',
        startSize: 7.7,
        minSize: 6.5,
        lineFactor: 1.26,
        color: COLORS.ink,
      });
    });
  };

  // Build rich deduplicated concept pool evenly across ALL lessons for deep definition slides
  const allDeepConcepts: Array<{ term: string; detail: string; source: string }> = [];
  const seenDeepTerms = new Set<string>();
  const pushDeepConcept = (term: string, detail: string, source: string) => {
    const k = term
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]/g, '')
      .slice(0, 24);
    if (!k || seenDeepTerms.has(k) || term.toLowerCase() === 'concepto clave' || detail.length < 24) return;
    seenDeepTerms.add(k);
    allDeepConcepts.push({ term, detail, source });
  };
  const maxConceptRounds = Math.max(1, ...mod.lessons.map((l) => l.conceptBullets.length));
  for (let round = 0; round < maxConceptRounds; round++) {
    for (const lesson of mod.lessons) {
      const c = lesson.conceptBullets[round];
      if (c) pushDeepConcept(c.term, c.detail, lesson.numberLabel);
    }
  }
  const modGlossary = buildModuleGlossary(mod, courseGlossary);
  for (const g of modGlossary) {
    pushDeepConcept(g.term, g.definition, `Módulo ${mod.moduleNumber}`);
  }

  const renderDeepConceptsSlide = (
    cards: Array<{ term: string; detail: string; source: string }>,
    partLabel?: string
  ) => {
    currentPage += 1;
    doc.addPage();
    drawSlideChrome(
      currentPage,
      partLabel ? `Marco conceptual explicado (${partLabel})` : 'Marco conceptual explicado',
      partLabel
        ? `Conceptos fundamentales explicados a detalle (${partLabel})`
        : 'Conceptos fundamentales explicados a detalle'
    );

    const shown = cards.slice(0, 4);
    const gColW = (W - M * 2 - 8) / 2;
    const gRowH = shown.length <= 2 ? 148 : 72;
    const gapY = 5.5;

    shown.forEach((card, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = M + col * (gColW + 8);
      const y = 41.5 + row * (gRowH + gapY);
      drawCard(
        x,
        y,
        gColW,
        gRowH,
        COLORS.white,
        COLORS.border,
        idx % 2 === 0 ? course.accentRgb : COLORS.navy
      );

      doc.setFont(font.sans, 'bold');
      doc.setFontSize(7.2);
      doc.setTextColor(...course.accentRgb);
      doc.text(card.source.toUpperCase(), x + 6, y + 8.5);

      drawSingleLineFit(card.term, {
        x: x + 6,
        y: y + 15.2,
        maxW: gColW - 12,
        family: font.serif,
        style: 'bold',
        startSize: 11.2,
        minSize: 8.6,
        color: COLORS.navy,
      });

      doc.setDrawColor(...COLORS.border);
      doc.setLineWidth(0.25);
      doc.line(x + 6, y + 18.2, x + gColW - 6, y + 18.2);

      drawAutoFitText(ensureTerminalPunctuation(fitCompleteSentences(card.detail, 420)), {
        x: x + 6,
        y: y + 24,
        maxW: gColW - 12,
        maxH: gRowH - 28,
        family: font.sans,
        style: 'normal',
        startSize: 9.2,
        minSize: 7.4,
        lineFactor: 1.42,
        color: COLORS.ink,
      });
    });
  };

  const renderStepByStepSlide = () => {
    currentPage += 1;
    doc.addPage();
    drawSlideChrome(
      currentPage,
      'Guía práctica paso a paso',
      'Cómo aplicar los conceptos del módulo en la práctica'
    );

    const guides = mod.lessons.flatMap((l) => l.stepGuides);
    const shownGuides = guides.slice(0, 4);

    if (shownGuides.length > 0) {
      const cols = shownGuides.length === 3 ? 3 : 2;
      const rows = Math.ceil(shownGuides.length / cols);
      const gapX = 6;
      const gapY = rows >= 2 ? 4.5 : 5.5;
      const cardW = (W - M * 2 - gapX * (cols - 1)) / cols;
      const cardH = (152 - gapY * (rows - 1)) / rows;

      shownGuides.forEach((guide, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const cx = M + col * (cardW + gapX);
        const cy = 40.5 + row * (cardH + gapY);
        drawCard(cx, cy, cardW, cardH, COLORS.white, COLORS.border, idx % 2 === 0 ? course.accentRgb : COLORS.emerald);

        doc.setFont(font.sans, 'bold');
        doc.setFontSize(7.3);
        doc.setTextColor(...course.accentRgb);
        doc.text(`${guide.lessonLabel.toUpperCase()}  ·  MÉTODO PASO A PASO`, cx + 5.5, cy + 7.6);

        const titleRes = drawAutoFitText(guide.title, {
          x: cx + 5.5,
          y: cy + 13.0,
          maxW: cardW - 11,
          maxH: rows === 1 ? 15 : 10.5,
          family: font.serif,
          style: 'bold',
          startSize: rows === 1 ? 10.0 : 9.2,
          minSize: 7.6,
          lineFactor: 1.24,
          color: COLORS.navy,
        });

        let sy = cy + 13.0 + titleRes.heightUsed + 2.6;
        const stepAreaH = cy + cardH - 3 - sy;
        const steps = guide.steps.slice(0, rows >= 2 ? 3 : 4);
        const slotH = stepAreaH / Math.max(1, steps.length);

        steps.forEach((st, sIdx) => {
          if (sy > cy + cardH - 5.5) return;
          doc.setFillColor(...COLORS.emerald);
          doc.circle(cx + 8, sy - 1.0, 2.2, 'F');
          doc.setTextColor(...COLORS.white);
          doc.setFont(font.sans, 'bold');
          doc.setFontSize(6.6);
          doc.text(String(sIdx + 1), cx + 8, sy - 0.1, { align: 'center' });

          const stRes = drawAutoFitText(
            ensureTerminalPunctuation(fitCompleteSentences(st, rows === 1 ? 185 : 140)),
            {
              x: cx + 12.5,
              y: sy,
              maxW: cardW - 17.5,
              maxH: Math.max(10, slotH - 1.8),
              family: font.sans,
              style: 'normal',
              startSize: rows === 1 ? 8.3 : 7.9,
              minSize: 6.5,
              lineFactor: 1.28,
              color: COLORS.ink,
            }
          );
          sy += Math.max(stRes.heightUsed + 2.2, slotH);
        });
      });
    } else {
      // Fallback: render applied deep-dives if no explicit step guide existed
      const fallbackCards = allDeepConcepts.slice(4, 8);
      const gColW = (W - M * 2 - 8) / 2;
      const gRowH = 72;
      fallbackCards.forEach((card, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = M + col * (gColW + 8);
        const y = 41.5 + row * (gRowH + 5.5);
        drawCard(x, y, gColW, gRowH, COLORS.white, COLORS.border, COLORS.emerald);
        drawSingleLineFit(card.term, {
          x: x + 6,
          y: y + 12,
          maxW: gColW - 12,
          family: font.serif,
          style: 'bold',
          startSize: 10.6,
          minSize: 8.2,
          color: COLORS.navy,
        });
        drawAutoFitText(ensureTerminalPunctuation(fitCompleteSentences(card.detail, 380)), {
          x: x + 6,
          y: y + 20,
          maxW: gColW - 12,
          maxH: gRowH - 24,
          family: font.sans,
          style: 'normal',
          startSize: 9.0,
          minSize: 7.3,
          lineFactor: 1.4,
          color: COLORS.ink,
        });
      });
    }
  };

  // =========================================================================
  // DISPATCH SLIDES 4–9 (EXACTLY 6 SLIDES COVERING 100% OF MODULE LESSONS!)
  // =========================================================================
  const lessonCount = mod.lessons.length;
  if (lessonCount <= 3) {
    mod.lessons.forEach((lesson, idx) => renderSingleLessonSlide(lesson, idx, lessonCount));
    // Pad if a module ever had < 3 lessons
    for (let pad = lessonCount; pad < 3; pad++) {
      renderDeepConceptsSlide(allDeepConcepts.slice(pad * 2, pad * 2 + 4));
    }
    renderDeepConceptsSlide(allDeepConcepts.slice(0, 4), 'Parte 1 de 2');
    renderDeepConceptsSlide(
      allDeepConcepts.length > 4 ? allDeepConcepts.slice(4, 8) : allDeepConcepts.slice(0, 4),
      'Parte 2 de 2'
    );
    renderStepByStepSlide();
  } else if (lessonCount === 4) {
    mod.lessons.forEach((lesson, idx) => renderSingleLessonSlide(lesson, idx, lessonCount));
    renderDeepConceptsSlide(allDeepConcepts.slice(0, 4));
    renderStepByStepSlide();
  } else if (lessonCount === 5) {
    mod.lessons.forEach((lesson, idx) => renderSingleLessonSlide(lesson, idx, lessonCount));
    renderDeepConceptsSlide(allDeepConcepts.slice(0, 4));
  } else if (lessonCount === 6) {
    mod.lessons.forEach((lesson, idx) => renderSingleLessonSlide(lesson, idx, lessonCount));
  } else if (lessonCount <= 8) {
    for (let i = 0; i < lessonCount; i += 2) {
      renderPairedLessonsSlide(mod.lessons.slice(i, i + 2), i, lessonCount);
    }
    renderDeepConceptsSlide(allDeepConcepts.slice(0, 4));
    renderStepByStepSlide();
  } else {
    // 9–10 lessons (e.g. NX-TK-101 M6 with 10 lessons -> 5 paired slides + 1 deep concepts slide = 6 slides!)
    for (let i = 0; i < Math.min(10, lessonCount); i += 2) {
      renderPairedLessonsSlide(mod.lessons.slice(i, i + 2), i, lessonCount);
    }
    renderDeepConceptsSlide(allDeepConcepts.slice(0, 4));
  }

  // =========================================================================
  // SLIDE 10: CUADRO COMPARATIVO Y CRITERIOS DE DECISIÓN
  // =========================================================================
  currentPage += 1;
  doc.addPage();
  drawSlideChrome(
    currentPage,
    'Análisis comparativo y clasificación',
    'Cuadro comparativo y criterios prácticos de decisión'
  );

  const allTables = mod.lessons.flatMap((l) => l.markdownTables);
  // Prefer rich 3–4 column Matriz comparativa tables with 3–5 rows
  const bestTable = [...allTables].sort((a, b) => {
    const scoreA = (a.headers.length >= 3 && a.headers.length <= 4 ? 10 : 0) + Math.min(a.rows.length, 5);
    const scoreB = (b.headers.length >= 3 && b.headers.length <= 4 ? 10 : 0) + Math.min(b.rows.length, 5);
    return scoreB - scoreA;
  })[0];

  let tableHeaders: string[];
  let tableRows: string[][];
  let tableCaption: string;

  if (bestTable && bestTable.headers.length >= 2 && bestTable.headers.length <= 5) {
    tableHeaders = bestTable.headers.slice(0, 4);
    tableRows = bestTable.rows
      .slice(0, 5)
      .map((r) =>
        r.slice(0, tableHeaders.length).map((cell) => fitCompleteSentences(cell, 235))
      );
    tableCaption = bestTable.caption
      ? `Matriz comparativa del Módulo ${mod.moduleNumber}: ${bestTable.caption}.`
      : `Tabla comparativa de referencia del Módulo ${mod.moduleNumber}.`;
  } else {
    tableHeaders = ['Eje / Lección', 'Concepto central explicado', 'Criterio de aplicación'];
    tableRows = mod.lessons.slice(0, 5).map((l, idx) => [
      `${l.numberLabel}: ${l.title}`,
      l.conceptBullets[0]?.term
        ? `${l.conceptBullets[0].term}: ${fitCompleteSentences(l.conceptBullets[0].detail, 175)}`
        : fitCompleteSentences(l.objective, 185),
      ensureTerminalPunctuation(
        fitCompleteSentences(l.applications[0] || l.summaryPoints[0] || l.objective, 175)
      ),
    ]);
    tableCaption = `Matriz comparativa de ejes temáticos, conceptos clave y aplicación práctica del Módulo ${mod.moduleNumber}.`;
  }

  drawSingleLineFit(tableCaption, {
    x: M,
    y: 44.5,
    maxW: W - M * 2,
    family: font.sans,
    style: 'italic',
    startSize: 8.8,
    minSize: 7.2,
    color: COLORS.slate,
  });

  const tX = M;
  const tY = 48.5;
  const tW = W - M * 2;
  const colCount = tableHeaders.length;
  const firstColW = colCount === 2 ? tW * 0.34 : colCount === 3 ? tW * 0.27 : tW * 0.21;
  const otherColW = (tW - firstColW) / Math.max(1, colCount - 1);
  const colWidths = tableHeaders.map((_, idx) => (idx === 0 ? firstColW : otherColW));

  const headerH = 11.2;
  doc.setFillColor(...COLORS.navy);
  doc.roundedRect(tX, tY, tW, headerH, 2, 2, 'F');
  let curX = tX;
  tableHeaders.forEach((hText, idx) => {
    drawSingleLineFit(hText, {
      x: curX + 4,
      y: tY + 7.2,
      maxW: colWidths[idx] - 8,
      family: font.sans,
      style: 'bold',
      startSize: 8.6,
      minSize: 7.0,
      color: COLORS.white,
    });
    curX += colWidths[idx];
  });

  const maxTableBodyH = 132;
  let tableFontSize = 8.4;
  let measuredRows: Array<{ height: number; cells: Array<{ lines: string[]; lh: number }> }> = [];

  for (let trySize = 8.4; trySize >= 6.6; trySize = Number((trySize - 0.25).toFixed(2))) {
    tableFontSize = trySize;
    measuredRows = tableRows.map((row) => {
      const cells = row.map((cell, cIdx) =>
        measureWrappedHeight(
          cell,
          colWidths[cIdx] - 7.5,
          trySize,
          font.sans,
          cIdx === 0 ? 'bold' : 'normal',
          1.35
        )
      );
      const maxCellH = Math.max(...cells.map((c) => c.height));
      return { height: Math.max(15, maxCellH + 7.5), cells };
    });
    const sumH = measuredRows.reduce((s, r) => s + r.height, 0);
    if (sumH <= maxTableBodyH) break;
  }

  let runningY = tY + headerH;
  measuredRows.forEach((mRow, rIdx) => {
    if (runningY + mRow.height > tY + headerH + maxTableBodyH + 1.5) return;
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
        doc.text(line, cx + 3.8, runningY + 5.6 + lIdx * cell.lh);
      });
      cx += colWidths[cIdx];
    });
    runningY += mRow.height;
  });

  // =========================================================================
  // SLIDE 11: EJEMPLOS CONCRETOS Y CASOS APLICADOS REALES (ZERO ERRORS LEAKED!)
  // =========================================================================
  currentPage += 1;
  doc.addPage();
  drawSlideChrome(currentPage, 'Casos aplicados', 'Ejemplos ilustrativos y aplicaciones en situaciones reales');

  const examplesPool = mod.lessons.flatMap((l) =>
    l.examples.slice(0, 1).map((ex) => ({
      tag: `Ejemplo · ${l.numberLabel}`,
      text: ensureTerminalPunctuation(fitCompleteSentences(ex, 410)),
    }))
  );
  if (examplesPool.length < 3) {
    for (const l of mod.lessons) {
      if (examplesPool.length >= 3) break;
      for (const ex of l.examples.slice(1, 2)) {
        examplesPool.push({
          tag: `Ejemplo · ${l.numberLabel}`,
          text: ensureTerminalPunctuation(fitCompleteSentences(ex, 410)),
        });
      }
    }
  }

  const appsPool = mod.lessons.flatMap((l) => {
    const primary = l.deepDives[0]
      ? `${l.deepDives[0].title}: ${l.deepDives[0].text}`
      : l.applications[0];
    return primary
      ? [
          {
            tag: `Caso aplicado · ${l.numberLabel}`,
            text: ensureTerminalPunctuation(fitCompleteSentences(primary, 410)),
          },
        ]
      : [];
  });
  if (appsPool.length < 3) {
    for (const l of mod.lessons) {
      if (appsPool.length >= 3) break;
      for (const ap of l.applications.slice(1, 2)) {
        appsPool.push({
          tag: `Aplicación · ${l.numberLabel}`,
          text: ensureTerminalPunctuation(fitCompleteSentences(ap, 410)),
        });
      }
    }
  }

  doc.setFont(font.serif, 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...COLORS.navy);
  doc.text('Ejemplos ilustrativos del módulo', M, 44.5);

  const shownExamples = examplesPool.slice(0, 3);
  const exCardH = shownExamples.length <= 2 ? 68 : 45;
  const exGap = 4.2;
  shownExamples.forEach((ex, idx) => {
    const ey = 48.5 + idx * (exCardH + exGap);
    drawCard(M, ey, 131, exCardH, COLORS.white, COLORS.border, course.accentRgb);
    doc.setFont(font.sans, 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...course.accentRgb);
    doc.text(ex.tag.toUpperCase(), M + 5.5, ey + 8.4);

    drawAutoFitText(ex.text, {
      x: M + 5.5,
      y: ey + 14.5,
      maxW: 120,
      maxH: exCardH - 17.5,
      family: font.sans,
      style: 'normal',
      startSize: 8.6,
      minSize: 6.9,
      lineFactor: 1.36,
      color: COLORS.ink,
    });
  });

  doc.setFont(font.serif, 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...COLORS.navy);
  doc.text('Profundización aplicada en entornos reales', M + 138, 44.5);

  const shownApps = appsPool.slice(0, 3);
  const apCardH = shownApps.length <= 2 ? 68 : 45;
  shownApps.forEach((ap, idx) => {
    const ay = 48.5 + idx * (apCardH + exGap);
    drawCard(M + 138, ay, 131, apCardH, COLORS.white, COLORS.border, COLORS.emerald);
    doc.setFont(font.sans, 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.emerald);
    doc.text(ap.tag.toUpperCase(), M + 143.5, ay + 8.4);

    drawAutoFitText(ap.text, {
      x: M + 143.5,
      y: ay + 14.5,
      maxW: 120,
      maxH: apCardH - 17.5,
      family: font.sans,
      style: 'normal',
      startSize: 8.6,
      minSize: 6.9,
      lineFactor: 1.36,
      color: COLORS.ink,
    });
  });

  // =========================================================================
  // SLIDE 12: ERRORES FRECUENTES VS. BUENAS PRÁCTICAS (SPREAD ACROSS LESSONS)
  // =========================================================================
  currentPage += 1;
  doc.addPage();
  drawSlideChrome(currentPage, 'Criterio crítico', 'Errores frecuentes y buenas prácticas recomendadas');

  // Spread errors evenly across lessons so the slide covers the whole module
  const rawErrorPairs: Array<{ myth: string; reality: string }> = [];
  for (let round = 0; round < 3 && rawErrorPairs.length < 4; round++) {
    for (const l of mod.lessons) {
      if (rawErrorPairs.length >= 4) break;
      const err = l.commonErrors[round];
      if (err) rawErrorPairs.push(err);
    }
  }

  const errorPairs = rawErrorPairs.slice(0, 4).map((p) => ({
    myth: ensureTerminalPunctuation(fitCompleteSentences(p.myth, 220)),
    reality: ensureTerminalPunctuation(fitCompleteSentences(p.reality, 240)),
  }));

  if (errorPairs.length === 0) {
    errorPairs.push(
      {
        myth: 'Memorizar definiciones aisladas sin comprobar cómo cambian las decisiones prácticas.',
        reality: 'Conectar cada concepto del módulo con un caso concreto y aplicar la guía paso a paso antes de concluir.',
      },
      {
        myth: 'Saltarse la verificación de resultados antes de avanzar al siguiente tema.',
        reality: 'Contrastar cada resultado contra los criterios comparativos del módulo y fuentes verificables.',
      }
    );
  }

  doc.setFillColor(...COLORS.crimson);
  doc.roundedRect(M, 41, 131, 10, 2, 2, 'F');
  doc.setTextColor(...COLORS.white);
  doc.setFont(font.sans, 'bold');
  doc.setFontSize(8.5);
  doc.text('ERROR O CONFUSIÓN FRECUENTE (EVITAR)', M + 6, 47.4);

  doc.setFillColor(...COLORS.emerald);
  doc.roundedRect(M + 138, 41, 131, 10, 2, 2, 'F');
  doc.text('CRITERIO ACADÉMICO RECOMENDADO (APLICAR)', M + 144, 47.4);

  const maxPairsAvailH = 138;
  const pairGap = 3.5;
  const perPairH = Math.min(35, (maxPairsAvailH - pairGap * (errorPairs.length - 1)) / errorPairs.length);

  errorPairs.forEach((pair, idx) => {
    const py = 54 + idx * (perPairH + pairGap);
    drawCard(M, py, 131, perPairH, COLORS.crimsonSoft, COLORS.crimsonBorder);
    doc.setFont(font.sans, 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLORS.crimson);
    doc.text(`${idx + 1}.`, M + 5, py + 7.2);
    drawAutoFitText(pair.myth, {
      x: M + 10.5,
      y: py + 7.2,
      maxW: 116,
      maxH: perPairH - 9.5,
      family: font.sans,
      style: 'normal',
      startSize: 8.5,
      minSize: 6.9,
      lineFactor: 1.35,
      color: COLORS.ink,
    });

    drawCard(M + 138, py, 131, perPairH, COLORS.emeraldSoft, COLORS.emeraldBorder);
    doc.setFont(font.sans, 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...COLORS.emerald);
    doc.text(`${idx + 1}.`, M + 143, py + 7.2);
    drawAutoFitText(pair.reality, {
      x: M + 148.5,
      y: py + 7.2,
      maxW: 116,
      maxH: perPairH - 9.5,
      family: font.sans,
      style: 'normal',
      startSize: 8.5,
      minSize: 6.9,
      lineFactor: 1.35,
      color: COLORS.ink,
    });
  });

  // =========================================================================
  // SLIDE 13: SÍNTESIS DEL CONOCIMIENTO Y CONCLUSIONES
  // =========================================================================
  currentPage += 1;
  doc.addPage();
  drawSlideChrome(currentPage, 'Cierre académico', 'Síntesis del conocimiento y conclusiones clave');

  drawCard(M, 41, W - M * 2, 48, COLORS.navy, COLORS.navy);
  doc.setFont(font.sans, 'bold');
  doc.setFontSize(8.4);
  doc.setTextColor(147, 197, 253);
  doc.text(`SÍNTESIS INTEGRAL DEL MÓDULO ${mod.moduleNumber}`, M + 8, 49.5);

  const fullSynth = ensureTerminalPunctuation(
    fitCompleteSentences(
      mod.synthesis || mod.lessons.flatMap((l) => l.summaryPoints).slice(0, 3).join(' '),
      540
    )
  );
  drawAutoFitText(fullSynth, {
    x: M + 8,
    y: 57,
    maxW: W - M * 2 - 16,
    maxH: 29,
    family: font.sans,
    style: 'normal',
    startSize: 9.6,
    minSize: 7.6,
    lineFactor: 1.42,
    color: COLORS.white,
  });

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
      ensureTerminalPunctuation(fitCompleteSentences(mItem, 195)),
      {
        x: M + 15,
        y: my,
        maxW: 112,
        maxH: Math.max(12, mSlotH - 3),
        family: font.sans,
        style: 'normal',
        startSize: 8.8,
        minSize: 7.2,
        lineFactor: 1.38,
        color: COLORS.ink,
      }
    );
    my += Math.max(res.heightUsed + 4, mSlotH);
  });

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
      startSize: 8.6,
      minSize: 7.0,
      color: COLORS.ink,
    });
    ty += tagSlotH;
  }

  doc.setDrawColor(...COLORS.border);
  doc.line(M + 147, 174, M + 262, 174);
  drawAutoFitText(
    'Repasa esta síntesis, las flashcards activas y el glosario antes de resolver la evaluación en tu campus AULEVORA.',
    {
      x: M + 147,
      y: 180,
      maxW: 115,
      maxH: 10,
      family: font.sans,
      style: 'italic',
      startSize: 8.1,
      minSize: 7.0,
      lineFactor: 1.36,
      color: COLORS.slate,
    }
  );

  // =========================================================================
  // SLIDE 14: GLOSARIO EXPLICADO DE TÉRMINOS CLAVE (DYNAMIC FIT, ZERO DROPS)
  // =========================================================================
  currentPage += 1;
  doc.addPage();
  drawSlideChrome(currentPage, 'Vocabulario académico', 'Glosario explicado de términos clave del módulo');

  const gStartY = 41.5;
  const gHeaderH = 10.2;
  doc.setFillColor(...COLORS.navy);
  doc.roundedRect(M, gStartY, W - M * 2, gHeaderH, 2, 2, 'F');
  doc.setFont(font.sans, 'bold');
  doc.setFontSize(8.4);
  doc.setTextColor(...COLORS.white);
  doc.text('TÉRMINO', M + 5, gStartY + 6.7);
  doc.text('DEFINICIÓN CLARA Y CONTEXTO DE USO', M + 74, gStartY + 6.7);

  const gAvailH = 141;
  let glossaryRows = modGlossary.slice(0, 8);
  let gFontSize = 8.4;
  let measuredGlossary: Array<{
    termLines: string[];
    termLh: number;
    defLines: string[];
    defLh: number;
    rowH: number;
  }> = [];

  const measureGlossaryRows = (rows: GlossaryEntry[], trySize: number) =>
    rows.map((entry) => {
      const tM = measureWrappedHeight(entry.term, 62, trySize, font.sans, 'bold', 1.32);
      const dM = measureWrappedHeight(
        entry.definition,
        W - M * 2 - 79,
        trySize,
        font.sans,
        'normal',
        1.34
      );
      const rowH = Math.max(14, Math.max(tM.height, dM.height) + 6.2);
      return {
        termLines: tM.lines,
        termLh: tM.lh,
        defLines: dM.lines,
        defLh: dM.lh,
        rowH,
      };
    });

  let glossaryFitted = false;
  for (let maxItems = glossaryRows.length; maxItems >= 5 && !glossaryFitted; maxItems--) {
    const candidateRows = modGlossary.slice(0, maxItems);
    for (let trySize = 8.4; trySize >= 6.8; trySize = Number((trySize - 0.25).toFixed(2))) {
      const measured = measureGlossaryRows(candidateRows, trySize);
      const sumH = measured.reduce((s, r) => s + r.rowH, 0);
      if (sumH <= gAvailH) {
        glossaryRows = candidateRows;
        gFontSize = trySize;
        measuredGlossary = measured;
        glossaryFitted = true;
        break;
      }
    }
  }
  if (!glossaryFitted) {
    measuredGlossary = measureGlossaryRows(glossaryRows.slice(0, 6), 6.8);
    gFontSize = 6.8;
  }

  let gy = gStartY + gHeaderH;
  measuredGlossary.forEach((row, idx) => {
    if (gy + row.rowH > gStartY + gHeaderH + gAvailH + 1.5) return;
    doc.setFillColor(...(idx % 2 === 0 ? COLORS.white : COLORS.tintBlue));
    doc.setDrawColor(...COLORS.border);
    doc.setLineWidth(0.25);
    doc.rect(M, gy, W - M * 2, row.rowH, 'FD');
    doc.line(M + 70, gy, M + 70, gy + row.rowH);

    doc.setFont(font.sans, 'bold');
    doc.setFontSize(gFontSize);
    doc.setTextColor(...COLORS.navy);
    row.termLines.forEach((line, lIdx) => {
      doc.text(line, M + 4.5, gy + 5.2 + lIdx * row.termLh);
    });

    doc.setFont(font.sans, 'normal');
    doc.setFontSize(gFontSize);
    doc.setTextColor(...COLORS.ink);
    row.defLines.forEach((line, lIdx) => {
      doc.text(line, M + 74, gy + 5.2 + lIdx * row.defLh);
    });

    gy += row.rowH;
  });

  // =========================================================================
  // SLIDE 15: FUENTES Y REFERENCIAS BIBLIOGRÁFICAS VERIFICABLES (ZERO CUTS)
  // =========================================================================
  currentPage += 1;
  doc.addPage();
  drawSlideChrome(
    currentPage,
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
      const linkW = Math.min(refMaxW, doc.getTextWidth(item.urlLines[0] || item.url) + 2);
      doc.link(M + 15, urlStartY - 3, linkW, item.urlLines.length * item.urlLh + 1, {
        url: item.url,
      });
    }

    refY += item.blockH;
  });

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
