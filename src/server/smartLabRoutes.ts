import type { Express, RequestHandler } from 'express';
import { GoogleGenAI } from '@google/genai';
import { getModuleLab } from '../data/moduleLabs/index.ts';
import {
  buildContextualHelpText,
  evaluateMicroPracticeDeterministic,
  type SmartLabHelpLevel,
} from '../lib/smartLabEngine.ts';
import {
  COLLECTION_TO_CATALOG_ID,
  resolveInternalCourseCode,
} from './collectionQuizEngine.ts';
import {
  firestoreRestGet,
  readFsString,
  requireAuth as defaultRequireAuth,
  type AuthenticatedRequest,
} from './firebaseAuthVerify.ts';

const SMART_LAB_GEMINI_MODEL = 'gemini-2.5-flash';

function hasRealGeminiKey(): boolean {
  const key = process.env.GEMINI_API_KEY?.trim();
  return Boolean(key && key !== 'MY_GEMINI_API_KEY' && key.length > 10);
}

const VALID_HELP_LEVELS = new Set<SmartLabHelpLevel>(['pista', 'paso', 'ejemplo', 'mejorar']);

export interface SmartLabRouteDeps {
  requireAuth?: RequestHandler;
  checkInstructorCourseAssignment?: (
    instructorUid: string,
    catalogCourseId: string,
    bearerToken: string
  ) => Promise<boolean>;
  checkStudentCourseAuthorization?: (
    studentUid: string,
    catalogCourseId: string,
    bearerToken: string
  ) => Promise<boolean>;
}

async function defaultCheckInstructorCourseAssignment(
  instructorUid: string,
  catalogCourseId: string,
  bearerToken: string
): Promise<boolean> {
  try {
    const assignmentDoc = await firestoreRestGet(
      `instructorAssignments/${instructorUid}_${catalogCourseId}`,
      bearerToken
    );
    return Boolean(assignmentDoc && readFsString(assignmentDoc, 'status') === 'active');
  } catch {
    return false;
  }
}

async function defaultCheckStudentCourseAuthorization(
  studentUid: string,
  catalogCourseId: string,
  bearerToken: string
): Promise<boolean> {
  try {
    const authDoc = await firestoreRestGet(
      `users/${studentUid}/authorizedCourses/${catalogCourseId}`,
      bearerToken
    );
    return Boolean(authDoc && readFsString(authDoc, 'status') === 'active');
  } catch {
    return false;
  }
}

export function registerSmartLabRoutes(app: Express, deps: SmartLabRouteDeps = {}): void {
  const requireAuth = deps.requireAuth ?? defaultRequireAuth;
  const checkInstructorCourseAssignment =
    deps.checkInstructorCourseAssignment ?? defaultCheckInstructorCourseAssignment;
  const checkStudentCourseAuthorization =
    deps.checkStudentCourseAuthorization ?? defaultCheckStudentCourseAuthorization;

  app.get('/api/smart-labs/status', (_req, res) => {
    const aiConfigured = hasRealGeminiKey();
    res.json({
      aiConfigured,
      mode: aiConfigured ? 'gemini' : 'deterministic',
      model: aiConfigured ? SMART_LAB_GEMINI_MODEL : 'deterministic-rules',
    });
  });

  app.post('/api/smart-labs/feedback', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const rbac = req.rbac!;
      if (rbac.status === 'suspended') {
        res.status(403).json({
          error: 'Tu cuenta se encuentra suspendida. Contacta a la administración de AULEVORA.',
          code: 'ACCOUNT_SUSPENDED',
        });
        return;
      }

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

      const internalCode = resolveInternalCourseCode(courseCode);
      if (!internalCode) {
        res.status(404).json({ error: 'Curso no encontrado en el catálogo oficial de AULEVORA.' });
        return;
      }

      // Per-course paywall & RBAC authorization check
      if (rbac.role !== 'SUPER_ADMIN') {
        const catalogCourseId = COLLECTION_TO_CATALOG_ID[internalCode];
        let authorized = false;

        if (rbac.role === 'INSTRUCTOR') {
          authorized = await checkInstructorCourseAssignment(
            rbac.uid,
            catalogCourseId,
            rbac.bearerToken
          );
        }
        if (!authorized) {
          authorized = await checkStudentCourseAuthorization(
            rbac.uid,
            catalogCourseId,
            rbac.bearerToken
          );
        }

        if (!authorized) {
          res.status(403).json({
            error:
              'Aún no tienes autorización activa en este curso para utilizar el laboratorio guiado.',
            code: 'COURSE_NOT_AUTHORIZED',
          });
          return;
        }
      }

      if (studentResponse.length > 1500) {
        res.status(400).json({
          error: 'Tu práctica es demasiado extensa para una micropráctica (máximo 1500 caracteres).',
        });
        return;
      }

      const lab = getModuleLab(internalCode, moduleDocKey);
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
