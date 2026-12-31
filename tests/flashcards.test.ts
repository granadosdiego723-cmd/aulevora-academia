import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { COURSES } from '../src/data/academyData';
import {
  COLLECTION_COURSE_BRIDGES,
  type CollectionCourseCode,
} from '../src/data/collectionBridge';
import {
  COURSE_FLASHCARD_DECKS,
  getCourseFlashcardDeck,
} from '../src/data/flashcards';
import { FlashcardDeck } from '../src/components/FlashcardDeck';
import { CoursePreviewModal } from '../src/components/CoursePreviewModal';
import { CourseFreePreviewModal } from '../src/components/CourseFreePreviewModal';
import {
  mergeCourseProgressSafely,
  sanitizeFlashcardProgressMap,
} from '../src/utils/progressMerge';
import {
  extractStudentEvaluationSections,
  extractStudentManualSections,
} from '../src/utils/courseDocParser';

const ROOT = process.cwd();
const ALL_COURSE_CODES: CollectionCourseCode[] = COLLECTION_COURSE_BRIDGES.map(
  (b) => b.collectionCode
);

test('1. Interactive labs directory is removed and zero dead lab imports remain in src/', () => {
  const labsDir = path.join(ROOT, 'src', 'components', 'labs');
  assert.equal(
    fs.existsSync(labsDir),
    false,
    'src/components/labs/ must be completely removed'
  );

  const srcFiles: string[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(ts|tsx)$/.test(entry.name)) srcFiles.push(full);
    }
  };
  walk(path.join(ROOT, 'src'));

  for (const file of srcFiles) {
    const content = fs.readFileSync(file, 'utf8');
    assert.ok(
      !/CourseLabRegistry|InteractiveLabShell|components\/labs|Demo Laboratorio Interactivo|Lab interactivo/i.test(
        content
      ),
      `Dead interactive lab reference found in ${path.relative(ROOT, file)}`
    );
  }
});

test('2. Every active course has a unique 2026 Active Recall Flashcard deck with 8-10 applied cards', () => {
  assert.equal(
    Object.keys(COURSE_FLASHCARD_DECKS).length,
    ALL_COURSE_CODES.length,
    'Flashcard deck registry must cover all active collection courses'
  );

  const seenCardIds = new Set<string>();
  const seenFronts = new Set<string>();

  for (const code of ALL_COURSE_CODES) {
    const deck = getCourseFlashcardDeck(code);
    assert.ok(deck, `Missing flashcard deck for ${code}`);
    assert.equal(deck.courseCode, code);
    assert.ok(
      deck.cards.length >= 8 && deck.cards.length <= 10,
      `${code} must have 8-10 flashcards (found ${deck.cards.length})`
    );

    const officialDeck = getCourseFlashcardDeck(deck.officialCode);
    assert.equal(
      officialDeck?.courseCode,
      code,
      `Official code ${deck.officialCode} must resolve to deck ${code}`
    );

    for (const card of deck.cards) {
      assert.ok(!seenCardIds.has(card.id), `Duplicate flashcard id: ${card.id}`);
      seenCardIds.add(card.id);

      const normalizedFront = card.front.trim().toLowerCase();
      assert.ok(
        !seenFronts.has(normalizedFront),
        `Duplicate flashcard prompt across courses: ${card.front}`
      );
      seenFronts.add(normalizedFront);

      assert.ok(card.front.trim().length >= 25, `${card.id} front prompt is too short`);
      assert.ok(card.back.trim().length >= 50, `${card.id} back answer is too short`);
      assert.ok(card.takeaway.trim().length >= 15, `${card.id} takeaway is too short`);
      assert.ok(card.moduleRef.trim().length >= 2, `${card.id} missing moduleRef`);
      assert.ok(
        !/GPT-3\.5|Google Bard|Midjourney v[34]|DALL-E 2/i.test(
          `${card.front} ${card.back} ${card.takeaway}`
        ),
        `${card.id} references obsolete AI model/tooling`
      );
    }
  }
});

test('3. FlashcardDeck SSR renders full and demo preview modes with all accessible controls and Roediger & Karpicke note', () => {
  for (const code of ALL_COURSE_CODES) {
    const deck = COURSE_FLASHCARD_DECKS[code];
    const fullHtml = renderToStaticMarkup(
      React.createElement(FlashcardDeck, { courseCode: code })
    );

    assert.ok(fullHtml.includes('Flashcards de Repaso Activo'), `${code} full render missing title`);
    assert.ok(fullHtml.includes('Voltear tarjeta'), `${code} full render missing flip control`);
    assert.ok(fullHtml.includes('Anterior'), `${code} full render missing Anterior button`);
    assert.ok(fullHtml.includes('Siguiente'), `${code} full render missing Siguiente button`);
    assert.ok(fullHtml.includes('Mezclar'), `${code} full render missing Shuffle button`);
    assert.ok(fullHtml.includes('Reiniciar mazo'), `${code} full render missing Reset button`);
    assert.ok(fullHtml.includes('La dominé'), `${code} full render missing mastery button`);
    assert.ok(fullHtml.includes('Repasar después'), `${code} full render missing review button`);
    assert.ok(
      fullHtml.includes(`Tarjeta 1 de ${deck.cards.length}`),
      `${code} full render missing progress counter`
    );
    assert.ok(
      fullHtml.includes('Práctica de Recuperación') && fullHtml.includes('Roediger'),
      `${code} missing retrieval practice pedagogical basis`
    );

    const demoHtml = renderToStaticMarkup(
      React.createElement(FlashcardDeck, { courseCode: code, demoLimit: 3 })
    );
    assert.ok(
      demoHtml.includes('Tarjeta 1 de 3'),
      `${code} demo render must cap cards to 3`
    );
    assert.ok(
      demoHtml.includes('Muestra gratuita'),
      `${code} demo render missing preview indicator`
    );
  }
});

test('4. Preview modals render Flashcards demo tab and zero legacy lab labels for every active course', () => {
  assert.equal(COURSES.length, COLLECTION_COURSE_BRIDGES.length);
  for (const course of COURSES) {
    const html = renderToStaticMarkup(
      React.createElement(CoursePreviewModal, {
        course,
        onClose: () => {},
        onEnroll: () => {},
        onViewFullDetail: () => {},
      })
    );

    assert.ok(
      html.includes('Demo Flashcards de Repaso Activo'),
      `${course.code} preview modal missing Flashcards demo tab`
    );
    assert.ok(
      !html.includes('Demo Laboratorio Interactivo'),
      `${course.code} preview modal still mentions Demo Laboratorio Interactivo`
    );
  }

  const freeModalHtml = renderToStaticMarkup(
    React.createElement(CourseFreePreviewModal, {
      courseCode: 'NX-AI-101',
      catalogCourseId: 'ai-intro-ia-cero',
      courseTitle: 'Introducción a la Inteligencia Artificial desde Cero',
      onClose: () => {},
      onStartEnrollment: () => {},
    })
  );
  assert.ok(
    freeModalHtml.includes('Demo Flashcards de Repaso Activo'),
    'CourseFreePreviewModal missing Flashcards demo tab'
  );
});

test('5. firestore.rules covers all 13 active course codes, FLASHCARDS area, and flashcardProgress field', () => {
  const rulesText = fs.readFileSync(path.join(ROOT, 'firestore.rules'), 'utf8');

  for (const code of ALL_COURSE_CODES) {
    assert.ok(
      rulesText.includes(`'${code}'`),
      `firestore.rules isValidCollectionCode() is missing active course code ${code}`
    );
  }
  assert.ok(
    rulesText.includes("'FLASHCARDS'"),
    'firestore.rules isValidCollectionArea() must allow FLASHCARDS'
  );
  assert.ok(
    rulesText.includes('isValidFlashcardProgressMap') &&
      rulesText.includes("'flashcardProgress'"),
    'firestore.rules must validate and allow flashcardProgress on student courseProgress writes'
  );
});

test('6. Flashcard mastery map sanitizes and merges cleanly for Firestore persistence', () => {
  const raw: Record<string, unknown> = {
    'nv-fc-1': 'mastered',
    'nv-fc-2': 'review',
    'bad-value': 'invalid_status',
    '': 'mastered',
  };
  for (let i = 0; i < 40; i++) {
    raw[`extra-card-${i}`] = i % 2 === 0 ? 'mastered' : 'review';
  }
  const sanitized = sanitizeFlashcardProgressMap(raw);
  assert.equal(sanitized['nv-fc-1'], 'mastered');
  assert.equal(sanitized['nv-fc-2'], 'review');
  assert.equal('bad-value' in sanitized, false);
  assert.equal('' in sanitized, false);
  assert.ok(Object.keys(sanitized).length <= 30, 'flashcardProgress must respect Firestore 30-entry cap');

  const merged = mergeCourseProgressSafely(
    {
      completedUnits: ['01_MODULO_1::u0'],
      visitedUnits: ['01_MODULO_1::u0'],
      completedModules: ['01_MODULO_1'],
      moduleCompletedAt: {},
      quizScores: { '01_MODULO_1': 90 },
      flashcardProgress: { 'nv-fc-1': 'review', 'nv-fc-2': 'mastered' },
      lastArea: '01_MODULO_1',
      lastSubtopicIndex: 0,
      readingMode: 'subtopics',
      projectNotes: '',
      projectSubmissionUrl: '',
      updatedAtMs: 1000,
    },
    {
      completedUnits: ['01_MODULO_1::u0'],
      visitedUnits: ['01_MODULO_1::u0'],
      completedModules: ['01_MODULO_1'],
      moduleCompletedAt: {},
      quizScores: {},
      flashcardProgress: { 'nv-fc-1': 'mastered', 'nv-fc-3': 'review' },
      lastArea: 'FLASHCARDS',
      lastSubtopicIndex: 0,
      readingMode: 'subtopics',
      projectNotes: '',
      projectSubmissionUrl: '',
      updatedAtMs: 2000,
    }
  );
  assert.equal(merged.lastArea, 'FLASHCARDS');
  assert.deepEqual(merged.flashcardProgress, {
    'nv-fc-1': 'mastered',
    'nv-fc-2': 'mastered',
    'nv-fc-3': 'review',
  });
});

test('7. All 13 courses map student manual sections (1..9) and evaluations without swapping Resultados, Perfil de ingreso, Requisitos, or Programa', () => {
  const expectedKeys = [
    'presentacion',
    'descripcion',
    'objetivo',
    'resultados',
    'perfil_ingreso',
    'requisitos',
    'programa',
    'evaluacion',
    'competencias',
  ];

  for (const code of ALL_COURSE_CODES) {
    const manualPath = path.join(ROOT, 'docs', 'primera-coleccion', code, '00_MANUAL_GENERAL.md');
    const manualMd = fs.readFileSync(manualPath, 'utf8');
    const sections = extractStudentManualSections(manualMd);

    assert.deepEqual(
      sections.map((s) => s.key),
      expectedKeys,
      `${code} must map all 9 student manual sections in exact order`
    );

    const uniqueBodies = new Set(sections.map((s) => s.markdown.trim()));
    assert.equal(
      uniqueBodies.size,
      expectedKeys.length,
      `${code} must not duplicate any manual section body`
    );

    const byKey = Object.fromEntries(sections.map((s) => [s.key, s.markdown]));
    const visibleAll = sections.map((s) => s.markdown).join('\n');

    assert.ok(
      /m[oó]dulo|semana|horas|lecciones/i.test(byKey.programa),
      `${code} 'programa' section must contain curriculum modules`
    );
    assert.ok(
      /(\*\*6\*\*|\*\*M6\*\*|\*\*M[oó]dulo 6\*\*)/i.test(byKey.programa),
      `${code} 'programa' section must include Module 6`
    );
    assert.ok(
      /requisitos m[ií]nimos indispensables/i.test(byKey.requisitos) &&
        /(computadora|equipo|dispositivo|tel[eé]fono)/i.test(byKey.requisitos) &&
        /internet/i.test(byKey.requisitos) &&
        /navegador/i.test(byKey.requisitos) &&
        /conocimientos previos/i.test(byKey.requisitos),
      `${code} 'requisitos' section must list real minimum entry and technical requirements`
    );
    assert.ok(
      !/sistema de evaluaci[oó]n|peso \/ requisito|80 %|70 %/i.test(byKey.requisitos),
      `${code} 'requisitos' section must not accidentally show evaluation rules`
    );
    assert.ok(
      /conocimientos previos|principiante|ideal para|dirigido a|experiencia previa|estudiantes|creadores|p[uú]blico|emprendedor|docente|inter[eé]s/i.test(
        byKey.perfil_ingreso
      ),
      `${code} 'perfil_ingreso' section must describe learner entry profile`
    );
    assert.ok(
      !/\b(5|cinco)\s+m[oó]dulos?\b|\b10\s+horas\b|\b15\s+lecciones\b|\b600\s+minutos\b/i.test(
        visibleAll
      ),
      `${code} must not contain stale 5-module / 10-hour curriculum counts`
    );
    assert.ok(
      !/\b(1|un|3\.)\s+la\s+evaluaci[oó]n\b|elaborar\s+la\s+evaluaci[oó]n\s+final|AULEVORA\s*&\s*Technology/i.test(
        visibleAll
      ),
      `${code} must not contain corrupted evaluation or school-name text`
    );

    const evalPath = path.join(
      ROOT,
      'docs',
      'primera-coleccion',
      code,
      '07_EVALUACIONES_Y_PROYECTO.md'
    );
    const evalMd = fs.readFileSync(evalPath, 'utf8');
    const evalSections = extractStudentEvaluationSections(evalMd);
    assert.equal(evalSections.length, 2, `${code} must extract diagnostico + examen_final`);
    assert.equal(evalSections[0].key, 'diagnostico');
    assert.ok(
      /\?/.test(evalSections[0].markdown),
      `${code} diagnostico section must contain actual diagnostic questions`
    );
    assert.equal(evalSections[1].key, 'examen_final');
  }
});


