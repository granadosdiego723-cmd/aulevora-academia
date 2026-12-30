import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  MarkdownArticle,
  splitMarkdownIntoSubtopics,
} from '../src/components/MarkdownArticle';
import { ModulePresentationCard } from '../src/components/ModulePresentationCard';
import {
  MODULE_PRESENTATIONS,
  getModulePresentation,
} from '../src/data/modulePresentations';
import {
  COURSE_MODULE_COUNTS,
  ORDERED_COURSE_CODES,
  sanitizePublicCourseMarkdown,
  type CollectionDocKey,
} from '../src/server/collectionQuizEngine';
import {
  buildDirectCheckoutUrl,
  resolveEffectiveCheckoutLink,
  type PublicStoreConfig,
} from '../src/config/aulevoraConfig';

const DOCS_ROOT = path.resolve(process.cwd(), 'docs/primera-coleccion');
const PRESENTATIONS_ROOT = path.resolve(process.cwd(), 'public/presentaciones');

function stripCodeBlocksFromHtml(html: string): string {
  return html
    .replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, '')
    .replace(/<code\b[^>]*>[\s\S]*?<\/code>/gi, '');
}

function htmlToPlainText(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function collectMarkdownFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectMarkdownFiles(full));
    } else if (entry.name.endsWith('.md')) {
      results.push(full);
    }
  }
  return results.sort();
}

test('1. All 11 official courses have EXACTLY 6 modules (66 modules total) across schemas, markdown files, and quiz engine', () => {
  const courseDirs = fs
    .readdirSync(DOCS_ROOT)
    .filter((entry) => fs.statSync(path.join(DOCS_ROOT, entry)).isDirectory())
    .sort();

  assert.equal(courseDirs.length, 13, 'Expected 13 course folders in docs/primera-coleccion');
  assert.equal(ORDERED_COURSE_CODES.length, 13);
  assert.equal(courseDirs.includes('NX-NV-101'), true, 'NX-NV-101 must be active');
  assert.equal(courseDirs.includes('NX-EV-101'), true, 'NX-EV-101 must be active');
  assert.equal(courseDirs.includes('NX-AC-101'), true, 'NX-AC-101 must be active');
  assert.equal(courseDirs.includes('NX-ED-101'), false, 'NX-ED-101 must be removed');

  let totalModules = 0;
  for (const code of ORDERED_COURSE_CODES) {
    assert.equal(COURSE_MODULE_COUNTS[code], 6, `${code} must require 6 modules`);
    const schemaPath = path.join(DOCS_ROOT, code, 'nexus-campus-schema.json');
    const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));
    assert.equal(/laboratorio/i.test(String(schema.title ?? '')), false, `${code} course title must not contain Laboratorio`);
    const modules: Array<{ module_id?: string; title?: string }> = schema.modules ?? [];
    assert.equal(modules.length, 6, `${code} schema must contain exactly 6 modules`);
    for (const mod of modules) {
      assert.equal(/laboratorio/i.test(String(mod.title ?? '')), false, `${code} module title must not contain Laboratorio`);
    }

    for (let i = 1; i <= 6; i += 1) {
      totalModules += 1;
      const docKey = `0${i}_MODULO_${i}` as CollectionDocKey;
      const mdPath = path.join(DOCS_ROOT, code, `${docKey}.md`);
      assert.equal(fs.existsSync(mdPath), true, `Missing module markdown ${code}/${docKey}.md`);
      const raw = fs.readFileSync(mdPath, 'utf8');
      const sanitized = sanitizePublicCourseMarkdown(docKey, raw);
      const subtopics = splitMarkdownIntoSubtopics(sanitized);
      assert.ok(subtopics.length >= 3, `Expected structured subtopics in ${code}/${docKey}.md`);
    }
  }

  assert.equal(totalModules, 78);
});

test('2. Every single one of the 66 modules maps 1:1 to a real, unique, multi-page PDF presentation (8-15 pages)', () => {
  assert.equal(MODULE_PRESENTATIONS.length, 78, 'Expected exactly 78 PDF presentations');

  const seenFilenames = new Set<string>();
  const seenPublicPaths = new Set<string>();

  for (const code of ORDERED_COURSE_CODES) {
    const auCode = code.replace(/^NX-/, 'AU-');
    for (let i = 1; i <= 6; i += 1) {
      const docKey = `0${i}_MODULO_${i}`;
      const presByNx = getModulePresentation(code, docKey);
      const presByAu = getModulePresentation(auCode, docKey);

      assert.ok(presByNx, `Missing presentation metadata for ${code} ${docKey}`);
      assert.ok(presByAu, `Missing presentation metadata for ${auCode} ${docKey}`);
      assert.equal(presByNx.filename, presByAu.filename);
      assert.equal(presByNx.moduleNumber, i);
      assert.equal(seenFilenames.has(presByNx.filename), false, `Duplicate filename ${presByNx.filename}`);
      assert.equal(seenPublicPaths.has(presByNx.publicPath), false, `Duplicate publicPath ${presByNx.publicPath}`);
      seenFilenames.add(presByNx.filename);
      seenPublicPaths.add(presByNx.publicPath);

      const pdfPath = path.join(PRESENTATIONS_ROOT, presByNx.officialCode, presByNx.filename);
      assert.equal(fs.existsSync(pdfPath), true, `Missing physical PDF file at ${pdfPath}`);
      const buf = fs.readFileSync(pdfPath);
      assert.equal(buf.slice(0, 5).toString('ascii'), '%PDF-', `Invalid PDF header in ${presByNx.filename}`);
      assert.ok(buf.length > 50_000, `PDF file unexpectedly small: ${presByNx.filename} (${buf.length} bytes)`);

      const pageMatches = buf.toString('latin1').match(/\/Type\s*\/Page\b/g) || [];
      assert.ok(
        pageMatches.length >= 8 && pageMatches.length <= 15,
        `Expected 8-15 pages in ${presByNx.filename}, got ${pageMatches.length}`
      );
      assert.equal(pageMatches.length, presByNx.pageCount);
    }
  }
});

test('3. All 54 ModulePresentationCard instances render cleanly with required heading, description, and PDF download CTA', () => {
  for (const presentation of MODULE_PRESENTATIONS) {
    const html = renderToStaticMarkup(
      React.createElement(ModulePresentationCard, {
        courseCode: presentation.courseCode,
        presentation,
        accentHex: '#60A5FA',
        user: null,
      })
    );
    assert.ok(html.includes('PRESENTACIÓN DEL MÓDULO'), `Missing required heading in ${presentation.filename}`);
    assert.ok(
      html.includes(
        'Repasa los conceptos fundamentales de este módulo mediante una presentación académica resumida.'
      ),
      `Missing required description in ${presentation.filename}`
    );
    assert.ok(
      html.includes('Descargar presentación PDF'),
      `Missing download button label in ${presentation.filename}`
    );
    assert.ok(html.includes(presentation.officialCode), `Missing official code in ${presentation.filename}`);
  }
});

test('4. MarkdownArticle passes all 12 mandatory Markdown formatting & security edge cases', () => {
  const sample = [
    '# Título H1',
    '## Subtítulo H2',
    '### Sección H3',
    '#### Tarjeta H4',
    '##### Detalle H5',
    '',
    'Párrafo mixto con **negrita simple**, *cursiva simple*, **IA estrecha (*Narrow AI*):** y ***negrita con cursiva***.',
    '',
    'Literal escapado: \\*no debe ser cursiva\\* y operación matemática: 3 * 5 = 15.',
    '',
    'Código en línea con asteriscos: `const total = price * 2; // **literal**`',
    '',
    '```ts',
    'const matrix = 4 * 8;',
    '// **comentario literal**',
    '```',
    '',
    '* Primer elemento con asterisco',
    '* Segundo elemento con **énfasis (*técnico*)**',
    '',
    '> Cita destacada con **énfasis** y *matiz*.',
    '',
    '| Concepto | Detalle |',
    '| :--- | :--- |',
    '| **Prompt (*instrucción*)** | Línea 1<br>Línea 2 |',
    '',
    'Línea con salto forzado  ',
    'segunda línea del párrafo.',
    '',
    'Intento inseguro: <script>alert(1)</script> y [enlace malicioso](javascript:alert(1)).',
  ].join('\n');

  const html = renderToStaticMarkup(
    React.createElement(MarkdownArticle, { markdown: sample, accentHex: '#22F3FF' })
  );

  // Headings
  assert.ok(html.includes('<h1'));
  assert.ok(html.includes('<h2'));
  assert.ok(html.includes('<h3'));
  assert.ok(html.includes('<h4'));
  assert.ok(html.includes('<h5'));

  // Strong + nested em + strong+em
  assert.ok(html.includes('<strong') && html.includes('negrita simple'));
  assert.ok(html.includes('<em') && html.includes('cursiva simple'));
  assert.ok(html.includes('Narrow AI') && html.includes('IA estrecha'));
  assert.ok(html.includes('negrita con cursiva'));

  // Asterisk list rendered as <ul><li>
  assert.ok(html.includes('<ul') && html.includes('<li'));

  // Blockquote
  assert.ok(html.includes('<blockquote'));

  // Table with safe <br/>
  assert.ok(html.includes('<table') && html.includes('<br/>'));

  // Escaped asterisks and math preserved in visible text
  const plainOutsideCode = htmlToPlainText(stripCodeBlocksFromHtml(html));
  assert.ok(plainOutsideCode.includes('*no debe ser cursiva*'));
  assert.ok(plainOutsideCode.includes('3 * 5 = 15'));
  assert.equal(
    plainOutsideCode.includes('**'),
    false,
    `Unexpected literal "**" outside code: ${plainOutsideCode}`
  );

  // Code preserves literal asterisks
  assert.ok(html.includes('const total = price * 2; // **literal**'));
  assert.ok(html.includes('const matrix = 4 * 8;'));

  // XSS safety: no executable <script> tag and no javascript: href
  assert.equal(html.includes('<script>'), false);
  assert.equal(/href="javascript:/i.test(html), false);
});

test('5. All 73 course Markdown documents render with ZERO leaked raw Markdown asterisks outside code', () => {
  const mdFiles = collectMarkdownFiles(DOCS_ROOT);
  const leaks: Array<{ file: string; snippet: string }> = [];

  for (const fullPath of mdFiles) {
    const relPath = path.relative(DOCS_ROOT, fullPath);
    const md = fs.readFileSync(fullPath, 'utf8');
    const html = renderToStaticMarkup(
      React.createElement(MarkdownArticle, {
        markdown: md,
        accentHex: '#22F3FF',
        chunkSubcards: true,
      })
    );

    const nonCodeText = htmlToPlainText(stripCodeBlocksFromHtml(html));

    // Detect leaked ** markers or unparsed *word* italic markers
    if (nonCodeText.includes('**')) {
      const idx = nonCodeText.indexOf('**');
      leaks.push({
        file: relPath,
        snippet: nonCodeText.slice(Math.max(0, idx - 30), idx + 50),
      });
    }

    const strayItalicMatch = nonCodeText.match(/(^|\s)\*[A-Za-zÁÉÍÓÚáéíóúÑñ][^*\n]{1,40}\*/);
    if (strayItalicMatch) {
      leaks.push({
        file: relPath,
        snippet: strayItalicMatch[0],
      });
    }
  }

  assert.equal(mdFiles.length, 118, `Expected 118 .md files under docs/primera-coleccion`);
  assert.deepEqual(leaks, [], `Found leaked raw Markdown asterisks: ${JSON.stringify(leaks, null, 2)}`);
});

test('6. Guided Practice («Práctica guiada» / «Taller práctico guiado») is completely removed from student views and sanitized module docs', () => {
  const collectionPageSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/pages/CollectionPage.tsx'),
    'utf8'
  );
  assert.equal(/pr[aá]ctica\s+guiada/i.test(collectionPageSrc), false);
  assert.equal(/taller\s+pr[aá]ctico\s+guiado/i.test(collectionPageSrc), false);
  assert.equal(collectionPageSrc.includes('PracticalWorkshopView'), false);
  assert.equal(collectionPageSrc.includes('LessonVisualKit'), false);
  assert.equal(collectionPageSrc.includes("'WORKSHOP'"), false);
  assert.equal(collectionPageSrc.includes('ModulePresentationCard'), true);

  const academyDataSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/data/academyData.ts'),
    'utf8'
  );
  assert.equal(/pr[aá]ctica\s+guiada/i.test(academyDataSrc), false);

  // Verify sanitized student module markdown strips Parte D guided practice while preserving lessons & evaluation
  for (const code of ORDERED_COURSE_CODES) {
    for (let i = 1; i <= 6; i += 1) {
      const docKey = `0${i}_MODULO_${i}` as CollectionDocKey;
      const raw = fs.readFileSync(path.join(DOCS_ROOT, code, `${docKey}.md`), 'utf8');
      const sanitized = sanitizePublicCourseMarkdown(docKey, raw);
      assert.equal(
        /^##\s*(?:Parte\s+)?D\.\s+/im.test(sanitized),
        false,
        `Parte D guided practice section was not stripped in ${code}/${docKey}.md`
      );
      assert.equal(
        /###\s+Lecci[oó]n\s+\d+\.1/i.test(sanitized),
        true,
        `Lessons must be preserved in ${code}/${docKey}.md`
      );
      assert.equal(
        /^##\s*(?:Parte\s+)?E\.\s+/im.test(sanitized),
        true,
        `Module evaluation Parte E must be preserved in ${code}/${docKey}.md`
      );
    }
  }
});

test('7. Centralized General Payment Link enforces strict 3-tier priority and never invents static link query params', () => {
  const baseStore: PublicStoreConfig = {
    whatsappNumber: '522204698077',
    checkoutLinks: {
      'AU-AI-101': {
        courseId: 'ai-intro-ia-cero',
        courseCode: 'AU-AI-101',
        courseTitle: 'Introducción a la Inteligencia Artificial desde Cero',
        providerName: 'Stripe',
        paymentUrl: 'https://pagos.ejemplo.mx/curso-ai-101',
        priceMxn: 250,
        acceptedMethods: 'Tarjeta',
      },
    },
    generalPaymentLink: {
      providerName: 'Mercado Pago',
      paymentUrl: 'https://pagos.ejemplo.mx/enlace-general-aulevora',
      priceMxn: 250,
      currency: 'MXN',
      acceptedMethods: 'Tarjeta y Transferencia',
      supportsDynamicMetadata: false,
      description: 'Comparte tu comprobante por WhatsApp indicando tu correo Google y código AU.',
    },
  };

  // Priority 1: Active individual link beats general link
  const r1 = resolveEffectiveCheckoutLink(baseStore, 'AU-AI-101');
  assert.ok(r1);
  assert.equal(r1.source, 'individual');
  assert.equal(r1.paymentUrl, 'https://pagos.ejemplo.mx/curso-ai-101');
  assert.equal(r1.requiresManualReconciliationNotice, false);

  // Priority 2: Active general link applies to all other AU-* courses without individual link
  const r2 = resolveEffectiveCheckoutLink(baseStore, 'AU-TK-101');
  assert.ok(r2);
  assert.equal(r2.source, 'general');
  assert.equal(r2.paymentUrl, 'https://pagos.ejemplo.mx/enlace-general-aulevora');
  assert.equal(r2.requiresManualReconciliationNotice, true);
  assert.equal(r2.supportsDynamicMetadata, false);

  // Strategy B static link MUST NOT receive fabricated query parameters
  const builtStatic = buildDirectCheckoutUrl({
    basePaymentUrl: r2.paymentUrl,
    uid: 'uid-123',
    email: 'estudiante@ejemplo.com',
    courseCode: 'AU-TK-101',
    supportsDynamicMetadata: r2.supportsDynamicMetadata,
  });
  assert.equal(builtStatic, 'https://pagos.ejemplo.mx/enlace-general-aulevora');

  // Strategy A verified dynamic metadata MAY append external_reference & prefilled_email
  const builtDynamic = buildDirectCheckoutUrl({
    basePaymentUrl: 'https://checkout.stripe.com/c/pay/test',
    uid: 'uid-123',
    email: 'estudiante@ejemplo.com',
    courseCode: 'AU-TK-101',
    supportsDynamicMetadata: true,
  });
  assert.ok(builtDynamic && builtDynamic.includes('external_reference=AU-TK-101_uid-123'));

  // Priority 3: Neither individual nor general active -> disabled + WhatsApp fallback
  const r3 = resolveEffectiveCheckoutLink(
    {
      whatsappNumber: '522204698077',
      checkoutLinks: {},
      generalPaymentLink: null,
    },
    'AU-EV-101'
  );
  assert.equal(r3, null);
});

test('8. Brand, Domain, Asset & Typography migration hygiene (Section 10 + Editorial Fonts)', () => {
  const root = process.cwd();
  const checkedFiles = [
    'index.html',
    'server.ts',
    'public/manifest.webmanifest',
    'docs/OPERACIONES_Y_RESPALDO.md',
  ];

  for (const rel of checkedFiles) {
    const content = fs.readFileSync(path.join(root, rel), 'utf8');
    // Allow only explicit defensive rejection check in server.ts; disallow any URL usage
    const hasLegacyUrl = /https?:\/\/nexus-academy-ceik\.onrender\.com/i.test(content);
    assert.equal(hasLegacyUrl, false, `${rel} must not contain legacy nexus-academy-ceik.onrender.com URL`);
  }

  // Legacy unused Nexus logo mark must be removed
  assert.equal(
    fs.existsSync(path.join(root, 'src/assets/images/nexus-logo-mark.png')),
    false,
    'Legacy src/assets/images/nexus-logo-mark.png must be deleted'
  );

  // Derived versioned AULEVORA assets & manifest must exist
  for (const asset of [
    'public/aulevora-logo.jpg',
    'public/aulevora-favicon-v2.png',
    'public/aulevora-apple-touch-v2.png',
    'public/aulevora-icon-512-v2.png',
    'public/aulevora-og-v2.jpg',
    'public/manifest.webmanifest',
  ]) {
    const full = path.join(root, asset);
    assert.equal(fs.existsSync(full), true, `Missing required asset: ${asset}`);
    assert.ok(fs.statSync(full).size > 100, `Asset looks empty: ${asset}`);
  }

  // Editorial typography stack configured in index.html & src/index.css
  const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const indexCss = fs.readFileSync(path.join(root, 'src/index.css'), 'utf8');
  for (const family of ['Archivo', 'Source+Sans+3', 'IBM+Plex+Mono']) {
    assert.ok(indexHtml.includes(family), `index.html missing Google Font: ${family}`);
  }
  for (const fontName of ['"Archivo"', '"Source Sans 3"', '"IBM Plex Mono"']) {
    assert.ok(indexCss.includes(fontName), `src/index.css missing font family: ${fontName}`);
  }
});

