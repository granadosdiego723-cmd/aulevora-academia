import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ALL_MODULE_LABS } from '../src/data/moduleLabs/index.ts';
import {
  buildAdaptiveGuidance,
  buildContextualHelpText,
  buildSmartLabStarterTemplate,
  evaluateMicroPracticeDeterministic,
  resolveSmartLabDifficulty,
  type SmartLabHelpLevel,
} from '../src/lib/smartLabEngine.ts';
import { SmartLabCompanionPanel } from '../src/components/SmartLabCompanionPanel.tsx';

test('1. All active module labs (39) map to progressive difficulty levels (1..3) and pre-filled starter templates', () => {
  assert.equal(ALL_MODULE_LABS.length, 39);
  const seenLevels = new Set<number>();

  for (const lab of ALL_MODULE_LABS) {
    const diff = resolveSmartLabDifficulty(lab.moduleNumber);
    seenLevels.add(diff.levelNumber);
    assert.ok(diff.label.startsWith('Nivel '));
    assert.ok(diff.estimatedMinutes.includes('min'));

    const template = buildSmartLabStarterTemplate(lab);
    assert.ok(template.length >= 40, `Template too short for ${lab.id}`);
  }

  assert.deepEqual([...seenLevels].sort(), [1, 2, 3]);
});

test('2. All 4 voluntary contextual help levels return module-grounded guidance', () => {
  const sample = ALL_MODULE_LABS[0];
  const levels: SmartLabHelpLevel[] = ['pista', 'paso', 'ejemplo', 'mejorar'];

  for (const level of levels) {
    const help = buildContextualHelpText(sample, level);
    assert.ok(help.title.length > 0);
    assert.ok(help.body.length > 25);
    assert.ok(help.sourceLabel.length > 0);
  }
});

test('3. Deterministic feedback engine produces 6-part feedback and detects placeholders honestly', () => {
  const sample = ALL_MODULE_LABS[0];
  const withPlaceholder = evaluateMicroPracticeDeterministic({
    lab: sample,
    studentResponse: 'Objetivo: [Escribe algo]',
  });
  assert.equal(withPlaceholder.source, 'deterministic');
  assert.equal(withPlaceholder.aiAvailable, false);
  assert.ok(withPlaceholder.queMejorar.toLowerCase().includes('corchetes'));

  const improved = evaluateMicroPracticeDeterministic({
    lab: sample,
    studentResponse:
      'Objetivo: resumir un documento técnico en cinco ideas claras.\nPúblico: estudiante principiante.\nRestricción: lenguaje cotidiano y verificar fechas.',
  });
  assert.equal(improved.source, 'deterministic');
  assert.ok(improved.strengthsCount >= 2);
  assert.ok(improved.loQueHiciste.length > 10);
  assert.ok(improved.loQueFunciona.length > 10);
  assert.ok(improved.porQue.length > 10);
  assert.ok(improved.ejemploMejorado.length > 10);
  assert.ok(improved.siguientePaso.length > 10);
});

test('4. Adaptive guidance reacts to real learning signals without blocking progress', () => {
  assert.equal(
    buildAdaptiveGuidance({ attempts: 0, hintsConsulted: 0, hasSavedCreation: false, versionsCount: 0 }),
    null
  );
  const afterHints = buildAdaptiveGuidance({
    attempts: 0,
    hintsConsulted: 3,
    hasSavedCreation: false,
    versionsCount: 0,
  });
  assert.ok(afterHints && afterHints.actionType === 'paso');

  const afterAttempts = buildAdaptiveGuidance({
    attempts: 3,
    hintsConsulted: 1,
    hasSavedCreation: false,
    versionsCount: 0,
  });
  assert.ok(afterAttempts && afterAttempts.actionType === 'ejemplo');

  const afterFirstSave = buildAdaptiveGuidance({
    attempts: 1,
    hintsConsulted: 0,
    hasSavedCreation: true,
    versionsCount: 1,
  });
  assert.ok(afterFirstSave && afterFirstSave.actionType === 'retry');
});

test('5. SmartLabCompanionPanel renders cleanly in SSR outside AuthProvider', () => {
  const html = renderToStaticMarkup(
    React.createElement(SmartLabCompanionPanel, {
      lab: ALL_MODULE_LABS[0],
      accentHex: '#60A5FA',
    })
  );
  assert.ok(html.includes('AULEVORA SMART LEARNING LABS'));
  assert.ok(html.includes('Dame una pista'));
  assert.ok(html.includes('Explícame el paso'));
  assert.ok(html.includes('Muéstrame un ejemplo'));
  assert.ok(html.includes('Ayúdame a mejorar'));
  assert.ok(html.includes('Guardar en Mi espacio de trabajo'));
});
