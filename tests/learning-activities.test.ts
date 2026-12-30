import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ACADEMY_LEARNING_ACTIVITIES,
  LEARNING_ACTIVITY_COURSE_CODES,
  MODULE_DOC_KEYS,
  auditAcademyLearningActivities,
  deterministicScrambledOrder,
  evaluateLearningActivity,
  getModuleLearningActivities,
  isSubmissionComplete,
  type ActivitySubmission,
  type LearningActivity,
} from '../src/data/learningActivities';

function buildPerfectSubmission(activity: LearningActivity): ActivitySubmission {
  switch (activity.kind) {
    case 'fill_blanks':
      return {
        kind: 'fill_blanks',
        answers: Object.fromEntries(activity.sentences.map((s) => [s.id, s.correctAnswer])),
      };
    case 'match_columns':
      return {
        kind: 'match_columns',
        pairs: Object.fromEntries(activity.pairs.map((p) => [p.id, p.id])),
      };
    case 'order_sequence':
      return {
        kind: 'order_sequence',
        orderedIds: activity.steps.map((s) => s.id),
      };
    case 'classify_concepts':
      return {
        kind: 'classify_concepts',
        assignments: Object.fromEntries(activity.items.map((i) => [i.id, i.correctCategoryId])),
      };
    case 'identify_error':
      return { kind: 'identify_error', selectedOptionId: activity.correctOptionId };
    case 'application_case':
      return { kind: 'application_case', selectedOptionId: activity.correctOptionId };
  }
}

function buildWrongSubmission(activity: LearningActivity): ActivitySubmission {
  switch (activity.kind) {
    case 'fill_blanks':
      return {
        kind: 'fill_blanks',
        answers: Object.fromEntries(activity.sentences.map((s) => [s.id, 'respuesta_incorrecta'])),
      };
    case 'match_columns': {
      const shifted = [...activity.pairs.slice(1), activity.pairs[0]];
      return {
        kind: 'match_columns',
        pairs: Object.fromEntries(activity.pairs.map((p, idx) => [p.id, shifted[idx].id])),
      };
    }
    case 'order_sequence': {
      const ids = activity.steps.map((s) => s.id);
      return {
        kind: 'order_sequence',
        orderedIds: [...ids.slice(1), ids[0]],
      };
    }
    case 'classify_concepts':
      return {
        kind: 'classify_concepts',
        assignments: Object.fromEntries(
          activity.items.map((item) => {
            const wrongCat = activity.categories.find((c) => c.id !== item.correctCategoryId)!;
            return [item.id, wrongCat.id];
          })
        ),
      };
    case 'identify_error': {
      const wrong = activity.options.find((o) => o.id !== activity.correctOptionId)!;
      return { kind: 'identify_error', selectedOptionId: wrong.id };
    }
    case 'application_case': {
      const wrong = activity.options.find((o) => o.id !== activity.correctOptionId)!;
      return { kind: 'application_case', selectedOptionId: wrong.id };
    }
  }
}

test('All 11 courses x 6 modules (66 modules) have >= 2 unique interactive activities with zero audit issues', () => {
  const audit = auditAcademyLearningActivities();
  assert.equal(audit.totalCourses, 11);
  assert.equal(audit.totalModulesCovered, 66);
  assert.equal(audit.totalActivities, 132);
  assert.deepEqual(audit.issues, []);

  // All 6 interactive modalities must be substantially represented across AULEVORA
  for (const [kind, count] of Object.entries(audit.modalityCounts)) {
    assert.ok(count >= 10, `Modality ${kind} should have >= 10 activities, got ${count}`);
  }

  // Defensive lookup never throws for invalid or unknown codes
  assert.deepEqual(getModuleLearningActivities('NX-UNKNOWN-999', '01_MODULO_1'), []);
});

test('Every one of the 132 activities evaluates 100% on correct input and 0% on wrong input with full feedback', () => {
  let checked = 0;

  for (const courseCode of LEARNING_ACTIVITY_COURSE_CODES) {
    for (const modKey of MODULE_DOC_KEYS) {
      const list = getModuleLearningActivities(courseCode, modKey);
      assert.ok(list.length >= 2, `${courseCode} ${modKey} must have >= 2 activities`);

      for (const activity of list) {
        checked += 1;

        const perfect = buildPerfectSubmission(activity);
        assert.equal(isSubmissionComplete(activity, perfect), true, `${activity.id} complete check`);
        const passRes = evaluateLearningActivity(activity, perfect);
        assert.equal(passRes.isCorrect, true, `${activity.id} must pass on perfect submission`);
        assert.equal(passRes.scorePercent, 100);
        assert.ok(passRes.correctAnswerSummary.length >= 1);
        assert.ok(passRes.conceptExplanation.length >= 20);
        assert.ok(passRes.pedagogicalJustification.length >= 20);

        const wrong = buildWrongSubmission(activity);
        const failRes = evaluateLearningActivity(activity, wrong);
        assert.equal(failRes.isCorrect, false, `${activity.id} must fail on wrong submission`);
        assert.equal(failRes.scorePercent, 0, `${activity.id} wrong submission should score 0%`);
        assert.ok(failRes.correctAnswerSummary.length >= 1);
      }
    }
  }

  assert.equal(checked, 132);
});

test('Fill-in-the-blanks accepts accent-insensitive and case-insensitive typed answers', () => {
  const act = ACADEMY_LEARNING_ACTIVITIES['NX-AI-101']['06_MODULO_6'][0];
  assert.equal(act.kind, 'fill_blanks');

  const res = evaluateLearningActivity(act, {
    kind: 'fill_blanks',
    answers: {
      f1: '  ALUCINACIONES ',
      f2: 'Privacidad',
      f3: 'supervision humana',
    },
  });
  assert.equal(res.isCorrect, true);
  assert.equal(res.scorePercent, 100);
});

test('Deterministic scrambling never presents order_sequence or match_columns pre-solved', () => {
  for (const courseCode of LEARNING_ACTIVITY_COURSE_CODES) {
    for (const modKey of MODULE_DOC_KEYS) {
      for (const act of getModuleLearningActivities(courseCode, modKey)) {
        if (act.kind === 'order_sequence') {
          const scrambled = deterministicScrambledOrder(`${act.id}:seq`, act.steps, (s) => s.id);
          assert.equal(scrambled.length, act.steps.length);
          const identical = scrambled.every((s, i) => s.id === act.steps[i].id);
          assert.equal(identical, false, `${act.id} sequence must not start pre-solved`);
        }
        if (act.kind === 'match_columns') {
          const scrambled = deterministicScrambledOrder(`${act.id}:right`, act.pairs, (p) => p.id);
          assert.equal(scrambled.length, act.pairs.length);
          const identical = scrambled.every((p, i) => p.id === act.pairs[i].id);
          assert.equal(identical, false, `${act.id} right column must not start pre-aligned`);
        }
      }
    }
  }
});

test('Formative activities store merges local and cloud progress monotonically across devices', async () => {
  const { mergeFormativeActivityStores } = await import('../src/services/formativeActivitiesService');
  const local = {
    'act-1': { completed: true, bestScorePercent: 60, passed: false },
    'act-2': { completed: true, bestScorePercent: 100, passed: true },
  };
  const cloud = {
    'act-1': { completed: true, bestScorePercent: 100, passed: true },
    'act-3': { completed: true, bestScorePercent: 80, passed: true },
  };
  const merged = mergeFormativeActivityStores(local, cloud);
  assert.deepEqual(merged, {
    'act-1': { completed: true, bestScorePercent: 100, passed: true },
    'act-2': { completed: true, bestScorePercent: 100, passed: true },
    'act-3': { completed: true, bestScorePercent: 80, passed: true },
  });
});
