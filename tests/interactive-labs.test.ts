import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ORDERED_COURSE_CODES } from '../src/server/collectionQuizEngine.ts';
import {
  COURSE_LAB_META,
  CourseInteractiveLab,
} from '../src/components/labs/CourseLabRegistry.tsx';
import { COURSES } from '../src/data/academyData.ts';
import { CoursePreviewModal } from '../src/components/CoursePreviewModal.tsx';

test('All 11 active courses map 1:1 to a unique interactive lab and render cleanly in SSR', () => {
  assert.equal(ORDERED_COURSE_CODES.length, 11, 'Expected 11 active courses');

  const seenTitles = new Set<string>();
  for (const code of ORDERED_COURSE_CODES) {
    const meta = COURSE_LAB_META[code];
    assert.ok(meta, `Missing lab metadata for ${code}`);
    assert.equal(seenTitles.has(meta.labTitle), false, `Duplicate lab title: ${meta.labTitle}`);
    seenTitles.add(meta.labTitle);

    const html = renderToStaticMarkup(createElement(CourseInteractiveLab, { courseCode: code }));
    assert.ok(html.length > 500, `${code} lab rendered suspiciously short HTML`);
    assert.ok(html.includes('Fundamento pedagógico'), `${code} missing Fundamento pedagógico badge`);
    assert.ok(
      html.includes('Copiar resultado') || html.includes('Copiar flujo de edición'),
      `${code} missing copy action button`
    );
    assert.ok(html.includes('Reiniciar práctica'), `${code} missing Reiniciar práctica button`);
    assert.ok(html.includes('Retroalimentación en tiempo real'), `${code} missing live feedback panel`);
  }
});

test('Interactive lab source files contain zero TODO/FIXME/Lorem ipsum placeholders', () => {
  const dir = path.resolve(process.cwd(), 'src/components/labs');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.tsx') || f.endsWith('.ts'));
  assert.ok(files.length >= 12, `Expected >= 12 files in src/components/labs, got ${files.length}`);

  for (const file of files) {
    const src = fs.readFileSync(path.join(dir, file), 'utf8');
    assert.equal(/\b(TODO|FIXME|LOREM IPSUM)\b/i.test(src), false, `Found placeholder in ${file}`);
  }
});

test('All 11 course previews render real executive summary, M1 free badge, locked M2-M6, and enroll CTA', () => {
  assert.equal(COURSES.length, 11, 'Expected 11 active courses');
  for (const course of COURSES) {
    const html = renderToStaticMarkup(
      createElement(CoursePreviewModal, {
        course,
        onClose: () => undefined,
        onEnroll: () => undefined,
        onViewFullDetail: () => undefined,
      })
    );
    assert.ok(html.includes(course.title), `Preview missing title for ${course.code}`);
    assert.ok(html.includes('Gratis / Vista previa'), `Preview missing free M1 badge for ${course.code}`);
    assert.ok(html.includes('Exclusivo alumnos'), `Preview missing locked modules label for ${course.code}`);
    assert.ok(html.includes('Inscribirme / Desbloquear curso completo'), `Preview missing CTA for ${course.code}`);
    assert.ok(html.includes('Demo Laboratorio Interactivo'), `Preview missing lab demo tab for ${course.code}`);
  }
});
