import type { Express } from 'express';
import { GoogleGenAI } from '@google/genai';
import { getModuleLab } from '../data/moduleLabs/index.ts';
import {
  buildContextualHelpText,
  evaluateMicroPracticeDeterministic,
  type SmartLabHelpLevel,
} from '../lib/smartLabEngine.ts';
import { requireAuth } from './firebaseAuthVerify.ts';

const SMART_LAB_GEMINI_MODEL = 'gemini-2.5-flash';

function hasRealGeminiKey(): boolean {
  const key = process.env.GEMINI_API_KEY?.trim();
  return Boolean(key && key !== 'MY_GEMINI_API_KEY' && key.length > 10);
}

const VALID_HELP_LEVELS = new Set<SmartLabHelpLevel>(['pista', 'paso', 'ejemplo', 'mejorar']);

export function registerSmartLabRoutes(app: Express): void {
  app.get('/api/smart-labs/status', (_req, res) => {
    const aiConfigured = hasRealGeminiKey();
    res.json({
      aiConfigured,
      mode: aiConfigured ? 'gemini' : 'deterministic',
      model: aiConfigured ? SMART_LAB_GEMINI_MODEL : 'deterministic-rules',
    });
  });

  app.post('/api/smart-labs/feedback', requireAuth, async (req, res) => {
    try {
      const courseCode = typeof req.body?.courseCode === 'string' ? req.body.courseCode.trim() : '';
      const moduleDocKey =
        typeof req.body?.moduleDocKey === 'string' ? req.body.moduleDocKey.trim() : '';
      const studentResponse =
        typeof req.body?.studentResponse === 'string' ? req.body.studentResponse.trim() : '';
      const rawHelpLevel =
        typeof req.body?.helpLevel === 'string' ? req.body.helpLevel.trim() : 'mejorar';
      const helpLevel: SmartLabHelpLevel = VALID_HELP_LEVELS.has(rawHelpLevel as SmartLabHelpLevel)
        ? (rawHelpLevel as SmartLabHelpLevel)
        : 'mejorar';

      if (!courseCode || !moduleDocKey) {
        res.status(400).json({ error: 'Falta el identificador de curso o módulo.' });
        return;
      }

      if (studentResponse.length > 1500) {
        res.status(400).json({
          error: 'Tu práctica es demasiado extensa para una micropráctica (máximo 1500 caracteres).',
        });
        return;
      }

      const lab = getModuleLab(courseCode, moduleDocKey);
      if (!lab) {
        res.status(404).json({ error: 'Micropráctica no encontrada para ese módulo.' });
        return;
      }

      // Instant deterministic engine (zero API key required, zero latency, zero cost, zero PII)
      const deterministicFeedback = evaluateMicroPracticeDeterministic({
        lab,
        studentResponse: studentResponse || buildContextualHelpText(lab, helpLevel).body,
        aiAvailable: false,
      });

      if (!hasRealGeminiKey() || studentResponse.length < 4) {
        res.json(deterministicFeedback);
        return;
      }

      try {
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
        const prompt = [
          `Eres tutor formativo de AULEVORA SMART LEARNING LABS (principiantes, micropráctica de 5-10 min, SIN calificación oficial).`,
          `Programa: ${lab.officialAuCode} | Módulo ${lab.moduleNumber}: ${lab.moduleTitle}`,
          `Objetivo del módulo: ${lab.moduleFocus}`,
          `Nivel de ayuda solicitado: ${helpLevel}`,
          `Criterios formativos: ${lab.reflectionChallenge.checklist.join(' | ')}`,
          `Respuesta del estudiante (NO contiene datos personales):\n"""${studentResponse.slice(0, 1200)}"""`,
          `Responde ÚNICAMENTE en JSON válido con estas claves exactas en español claro y breve:`,
          `{"loQueHiciste":"...","loQueFunciona":"...","queMejorar":"...","porQue":"...","ejemploMejorado":"...","siguientePaso":"..."}`,
        ].join('\n');

        const result = await ai.models.generateContent({
          model: SMART_LAB_GEMINI_MODEL,
          contents: prompt,
          config: { responseMimeType: 'application/json' },
        });

        const text = result.text?.trim();
        if (!text) {
          res.json(deterministicFeedback);
          return;
        }

        const parsed = JSON.parse(text) as Record<string, unknown>;
        res.json({
          source: 'gemini',
          aiAvailable: true,
          loQueHiciste:
            typeof parsed.loQueHiciste === 'string'
              ? parsed.loQueHiciste.slice(0, 400)
              : deterministicFeedback.loQueHiciste,
          loQueFunciona:
            typeof parsed.loQueFunciona === 'string'
              ? parsed.loQueFunciona.slice(0, 400)
              : deterministicFeedback.loQueFunciona,
          queMejorar:
            typeof parsed.queMejorar === 'string'
              ? parsed.queMejorar.slice(0, 400)
              : deterministicFeedback.queMejorar,
          porQue:
            typeof parsed.porQue === 'string'
              ? parsed.porQue.slice(0, 400)
              : deterministicFeedback.porQue,
          ejemploMejorado:
            typeof parsed.ejemploMejorado === 'string'
              ? parsed.ejemploMejorado.slice(0, 450)
              : deterministicFeedback.ejemploMejorado,
          siguientePaso:
            typeof parsed.siguientePaso === 'string'
              ? parsed.siguientePaso.slice(0, 350)
              : deterministicFeedback.siguientePaso,
          strengthsCount: deterministicFeedback.strengthsCount,
        });
      } catch {
        res.json(deterministicFeedback);
      }
    } catch {
      res.status(500).json({ error: 'No se pudo procesar la orientación en este momento.' });
    }
  });
}
