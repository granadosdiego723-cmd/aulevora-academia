import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import express, { type NextFunction, type Request, type Response } from 'express';
import {
  DEFAULT_COHORT_CONFIG,
  buildCohortCalendarIcs,
  buildGoogleCalendarUrl,
  getCohortConfigForCourse,
  getCohortDayBlocks,
  getCohortPhase,
  getSimulatedNowMs,
  isModuleUnlockedAt,
} from '../src/config/cohortConfig.ts';
import { registerCollectionRoutes } from '../src/server/collectionRoutes.ts';
import type {
  AuthenticatedRequest,
  ResolvedAuthContext,
} from '../src/server/firebaseAuthVerify.ts';

const STUDENT_USER: ResolvedAuthContext = {
  uid: 'uid_cohort_student',
  email: 'student.cohort@test.invalid',
  emailVerified: true,
  displayName: 'Alumno Cohorte',
  role: 'STUDENT',
  roleSource: 'default_student',
  firestoreProfileRole: 'STUDENT',
  customClaimsDetected: false,
  tokenIssuedAt: new Date().toISOString(),
  status: 'active',
  defaultPortal: 'campus',
  allowedPortals: ['campus'],
  bearerToken: 'token_cohort_student',
};

const ADMIN_USER: ResolvedAuthContext = {
  uid: 'uid_cohort_admin',
  email: 'admin.cohort@test.invalid',
  emailVerified: true,
  displayName: 'Admin Cohorte',
  role: 'SUPER_ADMIN',
  roleSource: 'server_owner_policy',
  firestoreProfileRole: 'SUPER_ADMIN',
  customClaimsDetected: false,
  tokenIssuedAt: new Date().toISOString(),
  status: 'active',
  defaultPortal: 'control',
  allowedPortals: ['control', 'admin'],
  bearerToken: 'token_cohort_admin',
};

function createCohortTestApp(getNow: () => Date) {
  const app = express();
  app.use(express.json());

  const mockAuth = (req: Request, res: Response, next: NextFunction) => {
    const token = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '').trim();
    const match = [STUDENT_USER, ADMIN_USER].find((u) => u.bearerToken === token);
    if (!match) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    (req as AuthenticatedRequest).rbac = match;
    next();
  };

  registerCollectionRoutes(app, {
    requireAuth: mockAuth,
    requireFacultyOrAdmin: mockAuth,
    getCohortNow: getNow,
    checkStudentCourseAuthorization: async () => true,
    checkInstructorCourseAssignment: async () => true,
    persistQuizAttempt: async () => ({ persisted: true, attemptNumber: 1 }),
  });

  return app;
}

async function withServer<T>(
  app: express.Express,
  fn: (baseUrl: string) => Promise<T>
): Promise<T> {
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', () => resolve()));
  const address = server.address();
  if (!address || typeof address === 'string') {
    server.close();
    throw new Error('Could not bind test server');
  }
  const baseUrl = `http://127.0.0.1:${address.port}`;
  try {
    return await fn(baseUrl);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
}

test('Cohort engine: progressive mode unlocks 2 modules per live class day (CDMX timezone)', () => {
  const progressive = getCohortConfigForCourse('AU-AI-101', 'progressive');

  const beforeStart = getSimulatedNowMs(progressive, 'before_start', Date.now());
  assert.equal(getCohortPhase(progressive, beforeStart), 'before_start');
  for (let m = 1; m <= 6; m++) {
    assert.equal(isModuleUnlockedAt(progressive, m, beforeStart), false, `M${m} locked before start`);
  }

  const day1 = getSimulatedNowMs(progressive, 'day1', Date.now());
  assert.equal(getCohortPhase(progressive, day1), 'day1');
  assert.equal(isModuleUnlockedAt(progressive, 1, day1), true);
  assert.equal(isModuleUnlockedAt(progressive, 2, day1), true);
  assert.equal(isModuleUnlockedAt(progressive, 3, day1), false);
  assert.equal(isModuleUnlockedAt(progressive, 6, day1), false);

  const day2 = getSimulatedNowMs(progressive, 'day2', Date.now());
  assert.equal(getCohortPhase(progressive, day2), 'day2');
  assert.equal(isModuleUnlockedAt(progressive, 3, day2), true);
  assert.equal(isModuleUnlockedAt(progressive, 4, day2), true);
  assert.equal(isModuleUnlockedAt(progressive, 5, day2), false);

  const day3 = getSimulatedNowMs(progressive, 'day3', Date.now());
  assert.equal(getCohortPhase(progressive, day3), 'day3');
  for (let m = 1; m <= 6; m++) {
    assert.equal(isModuleUnlockedAt(progressive, m, day3), true, `M${m} unlocked on Day 3`);
  }
});

test('Cohort engine: on_start mode unlocks all 6 modules simultaneously at startDate', () => {
  const onStart = getCohortConfigForCourse('AU-AI-101', 'on_start');
  const beforeStart = Date.parse(onStart.startDate) - 1000;
  const atStart = Date.parse(onStart.startDate);

  for (let m = 1; m <= 6; m++) {
    assert.equal(isModuleUnlockedAt(onStart, m, beforeStart), false);
    assert.equal(isModuleUnlockedAt(onStart, m, atStart), true);
  }
});

test('Cohort calendar helpers: generates Google Calendar URL and 3-session ICS file', () => {
  const blocks = getCohortDayBlocks(DEFAULT_COHORT_CONFIG, Date.parse(DEFAULT_COHORT_CONFIG.startDate) - 86_400_000);
  assert.equal(blocks.length, 3);
  assert.deepEqual(blocks[0].modules, [1, 2]);
  assert.deepEqual(blocks[1].modules, [3, 4]);
  assert.deepEqual(blocks[2].modules, [5, 6]);

  const gcalUrl = buildGoogleCalendarUrl('Introducción a la IA', blocks[0], DEFAULT_COHORT_CONFIG);
  assert.ok(gcalUrl.startsWith('https://calendar.google.com/calendar/render?'));
  assert.ok(gcalUrl.includes('ctz=America%2FMexico_City'));

  const ics = buildCohortCalendarIcs('Introducción a la IA', DEFAULT_COHORT_CONFIG);
  const eventCount = (ics.match(/BEGIN:VEVENT/g) || []).length;
  assert.equal(eventCount, 3, 'ICS must contain all 3 class sessions');
});

test('Server-side cohort enforcement: blocks locked modules, PDF presentations & quizzes for students before unlock date while allowing Module 0 manual and SUPER_ADMIN', async () => {
  let currentTime = new Date(
    getSimulatedNowMs(DEFAULT_COHORT_CONFIG, 'before_start', Date.now())
  );

  const app = createCohortTestApp(() => currentTime);

  await withServer(app, async (baseUrl) => {
    // 1. /api/cohort/status returns server clock and locked states
    const statusRes = await fetch(`${baseUrl}/api/cohort/status/NX-AI-101`);
    assert.equal(statusRes.status, 200);
    const statusData = (await statusRes.json()) as {
      phase: string;
      timezone: string;
      moduleLocks: Record<string, { unlocked: boolean }>;
    };
    assert.equal(statusData.phase, 'before_start');
    assert.equal(statusData.timezone, 'America/Mexico_City');
    assert.equal(statusData.moduleLocks['1'].unlocked, false);

    // 2. Before start: Student can load 00_MANUAL_GENERAL (for Module 0 / Overview), but M1 doc, M1 PDF & M1 quiz are 403 COHORT_MODULE_LOCKED
    const manualRes = await fetch(`${baseUrl}/api/collection/NX-AI-101/doc/00_MANUAL_GENERAL`, {
      headers: { Authorization: `Bearer ${STUDENT_USER.bearerToken}` },
    });
    assert.equal(manualRes.status, 200);

    const m1BeforeRes = await fetch(`${baseUrl}/api/collection/NX-AI-101/doc/01_MODULO_1`, {
      headers: { Authorization: `Bearer ${STUDENT_USER.bearerToken}` },
    });
    assert.equal(m1BeforeRes.status, 403);
    const m1Err = (await m1BeforeRes.json()) as { code: string; error: string };
    assert.equal(m1Err.code, 'COHORT_MODULE_LOCKED');
    assert.match(m1Err.error, /al iniciar la Clase 1/i);

    const pdfBeforeRes = await fetch(
      `${baseUrl}/api/collection/NX-AI-101/presentation/01_MODULO_1`,
      { headers: { Authorization: `Bearer ${STUDENT_USER.bearerToken}` } }
    );
    assert.equal(pdfBeforeRes.status, 403);

    const quizBeforeRes = await fetch(`${baseUrl}/api/collection/NX-AI-101/submit-quiz`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${STUDENT_USER.bearerToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ quizId: '01_MODULO_1', answers: Array(10).fill('A') }),
    });
    assert.equal(quizBeforeRes.status, 403);

    // SUPER_ADMIN can still preview M1 before cohort start
    const adminM1Res = await fetch(`${baseUrl}/api/collection/NX-AI-101/doc/01_MODULO_1`, {
      headers: { Authorization: `Bearer ${ADMIN_USER.bearerToken}` },
    });
    assert.equal(adminM1Res.status, 200);

    // 3. Advance server clock to Day 1 -> M1 & M2 unlock, M3 stays locked
    currentTime = new Date(getSimulatedNowMs(DEFAULT_COHORT_CONFIG, 'day1', Date.now()));
    const m1Day1 = await fetch(`${baseUrl}/api/collection/NX-AI-101/doc/01_MODULO_1`, {
      headers: { Authorization: `Bearer ${STUDENT_USER.bearerToken}` },
    });
    assert.equal(m1Day1.status, 200);

    const pdfDay1 = await fetch(`${baseUrl}/api/collection/NX-AI-101/presentation/02_MODULO_2`, {
      headers: { Authorization: `Bearer ${STUDENT_USER.bearerToken}` },
    });
    assert.equal(pdfDay1.status, 200);

    const m3Day1 = await fetch(`${baseUrl}/api/collection/NX-AI-101/doc/03_MODULO_3`, {
      headers: { Authorization: `Bearer ${STUDENT_USER.bearerToken}` },
    });
    assert.equal(m3Day1.status, 403);

    // 4. Advance server clock to Day 3 -> M6 unlocks
    currentTime = new Date(getSimulatedNowMs(DEFAULT_COHORT_CONFIG, 'day3', Date.now()));
    const m6Day3 = await fetch(`${baseUrl}/api/collection/NX-AI-101/doc/06_MODULO_6`, {
      headers: { Authorization: `Bearer ${STUDENT_USER.bearerToken}` },
    });
    assert.equal(m6Day3.status, 200);
  });
});
