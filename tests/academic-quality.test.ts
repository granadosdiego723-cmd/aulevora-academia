import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  ALL_MODULE_LABS,
  auditModuleLabsUniqueness,
  getModuleLab,
} from '../src/data/moduleLabs';
import { LessonVisualKit } from '../src/components/LessonVisualKit';
import {
  MarkdownArticle,
  splitMarkdownIntoSubtopics,
} from '../src/components/MarkdownArticle';
import {
  ALL_PRACTICAL_WORKSHOPS,
  auditPracticalWorkshops,
  getPracticalWorkshop,
} from '../src/data/practicalWorkshops';
import { PracticalWorkshopView } from '../src/components/PracticalWorkshopView';
import {
  buildDirectCheckoutUrl,
  resolveEffectiveCheckoutLink,
  type PublicStoreConfig,
} from '../src/config/aulevoraConfig';

const DOCS_ROOT = path.resolve(process.cwd(), 'docs/primera-coleccion');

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

test('1. Uniqueness audit across all 8 programs and 45 modules passes with 0 duplicates', () => {
  const report = auditModuleLabsUniqueness();
  assert.equal(report.coursesCovered, 8, 'Expected exactly 8 courses');
  assert.equal(report.totalLabs, 45, 'Expected exactly 45 module labs');
  assert.deepEqual(report.duplicateIds, []);
  assert.deepEqual(report.duplicateActivityIds, []);
  assert.deepEqual(report.duplicateDiagramTitles, []);
  assert.deepEqual(report.duplicateAnalogies, []);
  assert.deepEqual(report.duplicateComparisons, []);
  assert.deepEqual(report.duplicateActivityTitles, []);
  assert.deepEqual(report.duplicatePromptsOrItems, []);
  assert.deepEqual(report.adjacentSameMechanic, []);
  assert.equal(report.passed, true);
});

test('2. Every real module in all 8 course schemas maps 1:1 to a unique ModuleLabConfig', () => {
  const courseDirs = fs
    .readdirSync(DOCS_ROOT)
    .filter((entry) => fs.statSync(path.join(DOCS_ROOT, entry)).isDirectory())
    .sort();

  assert.equal(courseDirs.length, 8, 'Expected 8 course folders in docs/primera-coleccion');

  const seenLabIds = new Set<string>();
  let totalModulesChecked = 0;

  for (const dir of courseDirs) {
    const schemaPath = path.join(DOCS_ROOT, dir, 'nexus-campus-schema.json');
    const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));
    const nxCode: string = schema.course_code ?? dir;
    const auCode = nxCode.replace(/^NX-/, 'AU-');

    const modules: Array<{ module_id?: string; title?: string }> = schema.modules ?? [];
    for (let i = 0; i < modules.length; i += 1) {
      const modNum = i + 1;
      totalModulesChecked += 1;
      const docKey = `0${modNum}_MODULO_${modNum}`;
      const labByNx = getModuleLab(nxCode, docKey);
      const labByAu = getModuleLab(auCode, docKey);

      assert.ok(labByNx, `Missing lab for ${nxCode} ${docKey}`);
      assert.ok(labByAu, `Missing lab for ${auCode} ${docKey}`);
      assert.equal(labByNx.id, labByAu.id);
      assert.equal(labByNx.moduleNumber, modNum);
      assert.equal(seenLabIds.has(labByNx.id), false, `Duplicate lab ID ${labByNx.id}`);
      seenLabIds.add(labByNx.id);

      // Verify single deterministic lab target subtopic inside each module file
      const mdPath = path.join(DOCS_ROOT, dir, `${docKey}.md`);
      const md = fs.readFileSync(mdPath, 'utf8');
      const subtopics = splitMarkdownIntoSubtopics(md);
      assert.ok(subtopics.length > 0, `Expected subtopics for ${nxCode} ${docKey}`);

      const partDIdx = subtopics.findIndex((sub) =>
        /parte\s*d|actividad\s*pr[aá]ctica|taller/i.test(`${sub.badge} ${sub.fullTitle}`)
      );
      assert.ok(
        partDIdx >= 0,
        `Expected deterministic Parte D subtopic slot in ${nxCode} ${docKey}`
      );
    }
  }

  assert.equal(totalModulesChecked, 45);
  assert.equal(seenLabIds.size, 45);
});

test('3. All 45 LessonVisualKit instances render cleanly with distinct IDs and interactive content', () => {
  for (const lab of ALL_MODULE_LABS) {
    const html = renderToStaticMarkup(
      React.createElement(LessonVisualKit, { lab, accentHex: '#22F3FF' })
    );
    assert.ok(html.includes(`data-module-lab-id="${lab.id}"`), `Missing lab id ${lab.id}`);
    assert.ok(
      html.includes(`data-activity-id="${lab.activity.activityId}"`),
      `Missing activity id ${lab.activity.activityId}`
    );
    assert.ok(html.includes(lab.visualSchema.title), `Missing visual schema title in ${lab.id}`);
    assert.ok(html.includes(lab.analogy.title), `Missing analogy title in ${lab.id}`);
    assert.ok(html.includes(lab.guidedCase.title), `Missing comparison title in ${lab.id}`);
    assert.ok(html.includes(lab.activity.title), `Missing activity title in ${lab.id}`);
    assert.ok(
      html.includes('Práctica formativa'),
      `Missing formative-vs-graded notice in ${lab.id}`
    );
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

test('5. All 70 course Markdown documents render with ZERO leaked raw Markdown asterisks outside code', () => {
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

  assert.equal(mdFiles.length, 70, `Expected 70 .md files under docs/primera-coleccion`);
  assert.deepEqual(leaks, [], `Found leaked raw Markdown asterisks: ${JSON.stringify(leaks, null, 2)}`);
});

test('6. Practical Workshops (Aprende Haciendo) exist for all 8 AU-* programs with 10-12 steps, 14 sections, and clean SSR', () => {
  const report = auditPracticalWorkshops();
  assert.equal(report.totalWorkshops, 8);
  assert.deepEqual(report.duplicateIds, []);
  assert.deepEqual(report.duplicateProjectNames, []);
  assert.deepEqual(report.missingMandatoryFields, []);
  assert.equal(report.passed, true);

  for (const workshop of ALL_PRACTICAL_WORKSHOPS) {
    assert.ok(workshop.steps.length >= 10 && workshop.steps.length <= 12);
    const byAu = getPracticalWorkshop(workshop.officialAuCode);
    const byNx = getPracticalWorkshop(workshop.courseCode);
    assert.ok(byAu && byNx && byAu.officialAuCode === byNx.officialAuCode);

    const html = renderToStaticMarkup(
      React.createElement(PracticalWorkshopView, {
        workshop,
        accentHex: '#3B82F6',
      })
    );
    assert.ok(html.includes(workshop.projectName), `Missing projectName in SSR for ${workshop.officialAuCode}`);
    assert.ok(
      html.includes('TALLER PRÁCTICO — APRENDE HACIENDO'),
      `Missing header badge for ${workshop.officialAuCode}`
    );
    assert.ok(
      html.includes(workshop.featuredArtifacts[0].title),
      `Missing featured artifact for ${workshop.officialAuCode}`
    );
    assert.ok(
      html.includes('Descargar .md'),
      `Missing downloadable template button for ${workshop.officialAuCode}`
    );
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
  const r2 = resolveEffectiveCheckoutLink(baseStore, 'AU-ED-101');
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
    courseCode: 'AU-ED-101',
    supportsDynamicMetadata: r2.supportsDynamicMetadata,
  });
  assert.equal(builtStatic, 'https://pagos.ejemplo.mx/enlace-general-aulevora');

  // Strategy A verified dynamic metadata MAY append external_reference & prefilled_email
  const builtDynamic = buildDirectCheckoutUrl({
    basePaymentUrl: 'https://checkout.stripe.com/c/pay/test',
    uid: 'uid-123',
    email: 'estudiante@ejemplo.com',
    courseCode: 'AU-ED-101',
    supportsDynamicMetadata: true,
  });
  assert.ok(builtDynamic && builtDynamic.includes('external_reference=AU-ED-101_uid-123'));

  // Priority 3: Neither individual nor general active -> disabled + WhatsApp fallback
  const r3 = resolveEffectiveCheckoutLink(
    {
      whatsappNumber: '522204698077',
      checkoutLinks: {},
      generalPaymentLink: null,
    },
    'AU-DS-101'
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

