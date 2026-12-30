import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_MODULE_VISUAL_DIAGRAMS,
  auditModuleVisualDiagrams,
  getModuleVisualDiagram,
} from '../src/data/moduleVisuals';
import { COLLECTION_COURSE_BRIDGES } from '../src/data/collectionBridge';

describe('Module Pedagogical Visual Diagrams (78 Unique Diagrams across 13 Courses)', () => {
  it('passes complete academic QA audit with 78 unique diagrams and zero repeated engines per course', () => {
    const report = auditModuleVisualDiagrams();
    assert.equal(report.totalDiagrams, 78);
    assert.equal(report.expectedDiagrams, 78);
    assert.deepEqual(report.missingKeys, []);
    assert.deepEqual(report.duplicateIds, []);
    assert.deepEqual(report.duplicateTitles, []);
    assert.deepEqual(report.coursesWithRepeatedEngines, []);
    assert.deepEqual(report.diagramsWithTooFewNodes, []);
    assert.equal(report.passed, true);
  });

  it('every course has 6 distinct visual diagrams matching its exact curriculum', () => {
    for (const course of COLLECTION_COURSE_BRIDGES) {
      const seenEngines = new Set<string>();
      for (let i = 1; i <= 6; i++) {
        const key = `0${i}_MODULO_${i}` as const;
        const diagram = getModuleVisualDiagram(course.collectionCode, key);
        assert.ok(diagram, `Missing visual diagram for ${course.collectionCode} ${key}`);
        assert.ok(diagram.nodes.length >= 4, `Diagram ${diagram.id} should have at least 4 nodes`);
        assert.ok(diagram.realWorldAnchor.trim().length > 5, `Diagram ${diagram.id} needs realWorldAnchor`);
        assert.ok(diagram.pedagogicalGoal.trim().length > 15, `Diagram ${diagram.id} needs pedagogicalGoal`);
        assert.ok(diagram.takeaway.trim().length > 15, `Diagram ${diagram.id} needs takeaway`);
        seenEngines.add(diagram.engine);
      }
      assert.equal(
        seenEngines.size,
        6,
        `Course ${course.collectionCode} should use 6 distinct diagram engines across M1..M6`
      );
    }
  });

  it('contains authentic Wildwood/LAIKA stop motion diagrams for NX-AC-101 without legacy Python/Playwright artifacts', () => {
    const stopMotionDiagrams = ALL_MODULE_VISUAL_DIAGRAMS.filter(
      (d) => d.courseCode === 'NX-AC-101'
    );
    assert.equal(stopMotionDiagrams.length, 6);
    const serialized = JSON.stringify(stopMotionDiagrams).toLowerCase();
    assert.ok(serialized.includes('wildwood'));
    assert.ok(serialized.includes('dragonframe'));
    assert.ok(serialized.includes('clean plate'));
    assert.ok(serialized.includes('foley'));
    assert.equal(serialized.includes('playwright'), false);
    assert.equal(serialized.includes('capcut'), false);
  });
});
