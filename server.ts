import 'dotenv/config';
import crypto from 'node:crypto';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import {
  ACADEMIC_TRANSPARENCY_NOTICE,
  ADVANCED_PATHWAYS,
  COURSES,
  INSTITUTIONAL_FAQ,
  METHODOLOGY_STAGES,
  MODALITIES,
  SCHOOLS,
  WORKSHOPS,
  getCourseById,
} from './src/data/academyData.ts';
import type { PortalRoute } from './src/types/academy.ts';
import {
  ensureOwnerFirestoreProfile,
  firestoreDocName,
  firestoreRestCommit,
  firestoreRestDelete,
  firestoreRestGet,
  isAuthorizedOwnerEmail,
  makeAuditLogWrite,
  readFsString,
  requireAuth,
  requireRoles,
  toFsBool,
  toFsString,
  type AuthenticatedRequest,
  type FirestoreCommitWrite,
} from './src/server/firebaseAuthVerify.ts';
import { registerSprint4Routes } from './src/server/sprint4Routes.ts';
import { registerLegalRoutes } from './src/server/legalRoutes.ts';
import { registerCollectionRoutes } from './src/server/collectionRoutes.ts';
import {
  createDefaultRateLimitStore,
  createRateLimitMiddleware,
} from './src/server/rateLimiter.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const GEMINI_MODEL = 'gemini-helium';
const SAFE_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;

function hasConfiguredGeminiKey(): boolean {
  const key = process.env.GEMINI_API_KEY?.trim();
  return Boolean(key && key !== 'MY_GEMINI_API_KEY' && key.length > 10);
}

function getGeminiClient(): GoogleGenAI | null {
  if (!hasConfiguredGeminiKey()) return null;
  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function buildSystemInstruction(): string {
  const schoolsText = SCHOOLS.map(
    (s) => `- ${s.name} (${s.id}): ${s.tagline} Competencias: ${s.competencies.join(', ')}.`
  ).join('\n');

  const coursesText = COURSES.map(
    (c) =>
      `- [${c.id}] ${c.code} | ${c.title} | Escuela: ${c.schoolId} | Nivel: ${c.level} | Duración propuesta: ${c.durationLabel} (${c.totalHours}h) | Modalidad: ${c.modality} | Estado de publicación: ${c.publicationStatus} | Resumen: ${c.summary}`
  ).join('\n');

  const advancedText = ADVANCED_PATHWAYS.map(
    (p) =>
      `- ${p.code} | ${p.title} | Escuela: ${p.schoolId} | Etapa futura: ${p.targetLevel} | Estado: ${p.statusLabel} | Resumen: ${p.summary}`
  ).join('\n');

  const workshopsText = WORKSHOPS.map(
    (w) =>
      `- ${w.code} | ${w.title} (${w.format}) | Calendario: ${w.scheduleLabel} | Duración: ${w.durationLabel} | Modalidad: ${w.modality} | Estado: ${w.publicationStatus}`
  ).join('\n');

  const modalitiesText = MODALITIES.map(
    (m) => `- ${m.name}: ${m.description} (${m.cadence})`
  ).join('\n');

  const methodologyText = METHODOLOGY_STAGES.map(
    (m) => `${m.step}. ${m.title}: ${m.summary}`
  ).join('\n');

  const faqText = INSTITUTIONAL_FAQ.map(
    (f) => `P: ${f.question}\nR: ${f.answer}`
  ).join('\n');

  return [
    'Eres NEXUS AI Assistant, el asistente oficial de orientación académica de NEXUS ACADEMY (slogan: "Aprende. Desarrolla. Transforma.").',
    'La academia está dirigida al público general y todos sus programas iniciales (40 cursos en total, 8 por escuela) son de nivel NEXUS 01 — STARTER, accesibles para personas sin conocimientos previos.',
    'Responde siempre en español con tono editorial, cercano, claro y profesional. Sé conciso (máximo 2-3 párrafos cortos o una lista breve fácil de leer).',
    'REGLAS ESTRICTAS DE VERACIDAD Y TRANSPARENCIA:',
    '1. Usa exclusivamente la información real del catálogo institucional proporcionado abajo.',
    '2. PROHIBIDO inventar certificaciones o acreditaciones oficiales, nombres de docentes, precios/aranceles o fechas exactas de calendario.',
    `3. Recuerda con claridad cuando corresponda: ${ACADEMIC_TRANSPARENCY_NOTICE}`,
    '4. Los programas de NEXUS ADVANCED PATHWAYS son rutas futuras que NO están disponibles para inscripción. Nunca los ofrezcas como cursos inscribibles.',
    '5. Si el usuario pregunta por inscripciones o acceso a portales, explica que al iniciar sesión con Google el sistema redirige automáticamente a su portal autorizado (NEXUS CAMPUS para estudiantes, NEXUS FACULTY para docentes asignados).',
    '6. Cuando recomiendes programas iniciales del catálogo NEXUS 01 — STARTER, incluye su código (ej. NX-AI-0101) o título exacto.',
    '',
    'CINCO ESCUELAS:',
    schoolsText,
    '',
    'CATÁLOGO INICIAL — 40 PROGRAMAS NEXUS 01 — STARTER (SIN CONOCIMIENTOS PREVIOS):',
    coursesText,
    '',
    'NEXUS ADVANCED PATHWAYS (SOLO REFERENCIA FUTURA — NO DISPONIBLES PARA INSCRIPCIÓN):',
    advancedText,
    '',
    'NEXUS WORKSHOPS (SECCIÓN INDEPENDIENTE DE TALLERES Y SESIONES CORTAS):',
    workshopsText,
    '',
    'MODALIDADES:',
    modalitiesText,
    '',
    'METODOLOGÍA NEXUS:',
    methodologyText,
    '',
    'PREGUNTAS FRECUENTES:',
    faqText,
  ].join('\n');
}

function extractRecommendedCourseIds(text: string): string[] {
  const lower = text.toLowerCase();
  const matched: string[] = [];
  for (const course of COURSES) {
    if (
      lower.includes(course.title.toLowerCase()) ||
      lower.includes(course.code.toLowerCase()) ||
      lower.includes(course.id.toLowerCase())
    ) {
      matched.push(course.id);
    }
  }
  return matched.slice(0, 3);
}

function buildExplicitDemoReply(message: string): { reply: string; recommendedCourseIds: string[] } {
  const q = message.toLowerCase();
  const prefix =
    'Modo demostrativo (la clave de Gemini API no está configurada en el servidor). ';

  if (q.includes('inscrip') || q.includes('admisi') || q.includes('precio') || q.includes('pago') || q.includes('fecha')) {
    return {
      reply:
        prefix +
        'Para registrar tu solicitud en cualquiera de los 40 programas iniciales NEXUS 01 — STARTER, ingresa a la sección Inscripciones, elige tu programa y modalidad preferida e inicia sesión con Google. Cuando tu solicitud sea aprobada, el curso se habilitará automáticamente en tu NEXUS CAMPUS personal. No se publican precios ni fechas cerradas.',
      recommendedCourseIds: [],
    };
  }

  if (q.includes('avanzad') || q.includes('pathway') || q.includes('especializ')) {
    return {
      reply:
        prefix +
        'Las rutas especializadas pertenecen a NEXUS ADVANCED PATHWAYS y están reservadas para futuras fases académicas; por el momento no están disponibles para inscripción. Te recomendamos iniciar con el catálogo NEXUS 01 — STARTER diseñado para comenzar desde cero.',
      recommendedCourseIds: ['ai-intro-ia-cero', 'des-intro-ux-ui', 'biz-negocios-con-ia'],
    };
  }

  if (q.includes('ia') || q.includes('inteligencia') || q.includes('chatgpt') || q.includes('prompt') || q.includes('program')) {
    return {
      reply:
        prefix +
        'En NEXUS AI & Technology puedes iniciar desde cero con Introducción a la Inteligencia Artificial desde Cero (NX-AI-0101), ChatGPT para Principiantes (NX-AI-0102) o Ingeniería de Prompts (NX-AI-0103). Todos son nivel NEXUS 01 — STARTER y no requieren conocimientos técnicos previos.',
      recommendedCourseIds: ['ai-intro-ia-cero', 'ai-chatgpt-principiantes', 'ai-ingenieria-prompts'],
    };
  }

  if (q.includes('media') || q.includes('video') || q.includes('foto') || q.includes('tiktok') || q.includes('reel') || q.includes('animaci') || q.includes('guion')) {
    return {
      reply:
        prefix +
        'En NEXUS Media & Production destacan Creación de Videos con IA desde Cero (NX-MD-0101), Edición de Video para Principiantes (NX-MD-0103) y Videos para TikTok, Reels y YouTube (NX-MD-0104), todos orientados a principiantes con enfoque práctico.',
      recommendedCourseIds: ['med-videos-ia-cero', 'med-edicion-principiantes', 'med-tiktok-reels-youtube'],
    };
  }

  if (q.includes('diseñ') || q.includes('canva') || q.includes('ux') || q.includes('ui') || q.includes('ilustraci') || q.includes('marca')) {
    return {
      reply:
        prefix +
        'En NEXUS Design & Creative puedes empezar sin experiencia previa con Introducción al Diseño Gráfico (NX-DS-0101), Canva desde Cero (NX-DS-0102) o Introducción al UX/UI (NX-DS-0105).',
      recommendedCourseIds: ['des-intro-diseno-grafico', 'des-canva-cero', 'des-intro-ux-ui'],
    };
  }

  if (q.includes('educa') || q.includes('human') || q.includes('psicolog') || q.includes('estudio') || q.includes('lider') || q.includes('comunicaci')) {
    return {
      reply:
        prefix +
        'NEXUS Education & Human Development ofrece programas accesibles como Técnicas de Estudio (NX-ED-0101), Inteligencia Emocional (NX-ED-0103) y Comunicación Asertiva (NX-ED-0104), ideales para potenciar tu aprendizaje y habilidades personales.',
      recommendedCourseIds: ['edu-tecnicas-estudio', 'edu-inteligencia-emocional', 'edu-comunicacion-asertiva'],
    };
  }

  if (q.includes('negocio') || q.includes('business') || q.includes('emprend') || q.includes('marketing') || q.includes('redes') || q.includes('comercio')) {
    return {
      reply:
        prefix +
        'En NEXUS Business & Innovation puedes comenzar con Emprendimiento Digital (NX-BI-0101), Negocios con IA (NX-BI-0102) o Marketing Digital para Principiantes (NX-BI-0103), diseñados paso a paso para lanzar y organizar tu proyecto.',
      recommendedCourseIds: ['biz-emprendimiento-digital', 'biz-negocios-con-ia', 'biz-marketing-principiantes'],
    };
  }

  if (q.includes('taller') || q.includes('workshop') || q.includes('evento') || q.includes('masterclass') || q.includes('conferencia')) {
    return {
      reply:
        prefix +
        'En nuestra sección independiente NEXUS WORKSHOPS encontrarás 8 sesiones prácticas cortas para principiantes. No tienen fechas cerradas ni precios publicados; puedes dejar tu pre-registro de interés con tu cuenta de Google.',
      recommendedCourseIds: [],
    };
  }

  return {
    reply:
      prefix +
      'NEXUS ACADEMY cuenta con 5 escuelas y 40 programas iniciales de nivel NEXUS 01 — STARTER abiertos al público general sin conocimientos previos: AI & Technology, Media & Production, Design & Creative, Education & Human Development y Business & Innovation. Cuéntame qué tema te interesa para recomendarte tu punto de partida.',
    recommendedCourseIds: ['ai-intro-ia-cero', 'des-intro-diseno-grafico', 'biz-emprendimiento-digital'],
  };
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  const isProd = process.env.NODE_ENV === 'production';

  // Production-grade HTTP security headers (preserves Firebase Google OAuth popup & Firestore/Fonts)
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');

    const forwardedProto = String(req.headers['x-forwarded-proto'] || '').toLowerCase();
    if (req.secure || forwardedProto === 'https') {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }

    if (isProd) {
      res.setHeader(
        'Content-Security-Policy',
        [
          "default-src 'self'",
          "base-uri 'self'",
          "object-src 'none'",
          "frame-ancestors 'none'",
          "script-src 'self' https://apis.google.com https://accounts.google.com",
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "font-src 'self' data: https://fonts.gstatic.com",
          "img-src 'self' data: blob: https://*.googleusercontent.com https://www.gstatic.com",
          "connect-src 'self' https://*.googleapis.com https://*.firebaseio.com https://*.firebaseapp.com https://securetoken.googleapis.com https://identitytoolkit.googleapis.com wss://*.firebaseio.com",
          "frame-src 'self' https://*.firebaseapp.com https://accounts.google.com",
          "form-action 'self'",
          'upgrade-insecure-requests',
        ].join('; ')
      );
    } else {
      res.setHeader(
        'Content-Security-Policy',
        "base-uri 'self'; object-src 'none'; frame-ancestors 'none'"
      );
    }
    next();
  });

  // Pluggable rate limiter (shared Redis REST when configured, bounded memory fallback otherwise)
  // Cleanly separates GET status checks (exempt), AI POST generation, quiz grading, and general writes.
  const rateLimitStore = createDefaultRateLimitStore();
  app.use(
    '/api/assistant',
    createRateLimitMiddleware({
      store: rateLimitStore,
      bucket: 'ai_generation',
      maxRequests: 20,
      windowMs: 60_000,
      methods: ['POST'],
    })
  );
  app.use(
    '/api/collection/:courseCode/submit-quiz',
    createRateLimitMiddleware({
      store: rateLimitStore,
      bucket: 'quiz_submit',
      maxRequests: 30,
      windowMs: 60_000,
      methods: ['POST'],
    })
  );
  app.use(
    '/api',
    createRateLimitMiddleware({
      store: rateLimitStore,
      bucket: 'api_write',
      maxRequests: 60,
      windowMs: 60_000,
      methods: ['POST', 'PUT', 'PATCH', 'DELETE'],
    })
  );

  const systemInstruction = buildSystemInstruction();

  // =========================================================================
  // RBAC VERIFICATION & PROTECTED BACKEND API ROUTES
  // =========================================================================

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // SEO: robots.txt & sitemap.xml for Google Search Console indexing
  const publicBaseUrl = (
    process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL'
      ? process.env.APP_URL
      : 'https://nexus-academy-ceik.onrender.com'
  ).replace(/\/+$/, '');

  app.get('/robots.txt', (_req, res) => {
    res.type('text/plain; charset=utf-8').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        `Sitemap: ${publicBaseUrl}/sitemap.xml`,
        '',
      ].join('\n')
    );
  });

  app.get('/sitemap.xml', (_req, res) => {
    const today = new Date().toISOString().slice(0, 10);
    res.type('application/xml; charset=utf-8').send(
      [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        '  <url>',
        `    <loc>${publicBaseUrl}/</loc>`,
        `    <lastmod>${today}</lastmod>`,
        '    <changefreq>weekly</changefreq>',
        '    <priority>1.0</priority>',
        '  </url>',
        '</urlset>',
        '',
      ].join('\n')
    );
  });

  // 1. Authoritative RBAC Session Verification
  app.get('/api/rbac/session', requireAuth, async (req: AuthenticatedRequest, res) => {
    const rbac = req.rbac!;
    const syncResult = await ensureOwnerFirestoreProfile(rbac);

    res.json({
      uid: rbac.uid,
      email: rbac.email,
      emailVerified: rbac.emailVerified,
      displayName: rbac.displayName,
      role: rbac.role,
      roleSource: rbac.roleSource,
      firestoreProfileRole: syncResult.firestoreProfileRole,
      firestoreProfileSynced: syncResult.synced,
      customClaimsDetected: rbac.customClaimsDetected,
      tokenIssuedAt: rbac.tokenIssuedAt,
      status: rbac.status,
      defaultPortal: rbac.defaultPortal,
      allowedPortals: rbac.allowedPortals,
      verifiedAt: new Date().toISOString(),
      ownerProtected: rbac.role === 'SUPER_ADMIN',
    });
  });

  // 2. Backend Portal Access Gate Verification
  app.post('/api/rbac/verify-portal', requireAuth, (req: AuthenticatedRequest, res) => {
    const rbac = req.rbac!;
    const portal = typeof req.body?.portal === 'string' ? req.body.portal.trim() : '';
    const validPortals: PortalRoute[] = ['control', 'admin', 'faculty', 'campus'];

    if (!validPortals.includes(portal as PortalRoute)) {
      res.status(400).json({ error: 'Portal solicitado no reconocido.' });
      return;
    }

    const authorized = rbac.allowedPortals.includes(portal as PortalRoute);
    if (!authorized) {
      res.status(403).json({
        authorized: false,
        role: rbac.role,
        redirectPortal: rbac.defaultPortal,
        error: `Acceso denegado a NEXUS ${portal.toUpperCase()}. Tu rol (${rbac.role}) solo tiene acceso autorizado a ${rbac.allowedPortals.map((p) => `NEXUS ${p.toUpperCase()}`).join(' y ')}.`,
      });
      return;
    }

    res.json({
      authorized: true,
      role: rbac.role,
      portal,
      verifiedAt: new Date().toISOString(),
    });
  });

  // 3. NEXUS CONTROL — Update User Role / Status (SUPER_ADMIN exclusive + atomic audit log)
  app.post(
    '/api/control/roles',
    requireAuth,
    requireRoles('SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const targetUid = typeof req.body?.targetUid === 'string' ? req.body.targetUid.trim() : '';
        const newRole = typeof req.body?.role === 'string' ? req.body.role.trim() : '';
        const newStatus = typeof req.body?.status === 'string' ? req.body.status.trim() : 'active';

        if (!SAFE_ID_REGEX.test(targetUid)) {
          res.status(400).json({ error: 'Identificador de usuario inválido.' });
          return;
        }
        if (targetUid === rbac.uid) {
          res.status(403).json({
            error: 'No se permite modificar el rol o estado de la cuenta propietaria SUPER_ADMIN.',
          });
          return;
        }
        if (newRole !== 'STUDENT' && newRole !== 'INSTRUCTOR') {
          res.status(403).json({
            error: 'Solo se permite asignar STUDENT o INSTRUCTOR. El rol SUPER_ADMIN es exclusivo del propietario.',
          });
          return;
        }
        if (newStatus !== 'active' && newStatus !== 'suspended') {
          res.status(400).json({ error: 'Estado de cuenta inválido.' });
          return;
        }

        const existingUser = await firestoreRestGet(`users/${targetUid}`, rbac.bearerToken);
        if (!existingUser) {
          res.status(404).json({ error: 'Usuario no encontrado en el directorio.' });
          return;
        }
        const targetEmail = (readFsString(existingUser, 'email') || '').toLowerCase();
        if (isAuthorizedOwnerEmail(targetEmail)) {
          res.status(403).json({
            error: 'La cuenta del propietario exclusivo está protegida contra cambios de rol.',
          });
          return;
        }

        const writes: FirestoreCommitWrite[] = [
          {
            currentDocument: { exists: true },
            update: {
              name: firestoreDocName(`users/${targetUid}`),
              fields: {
                role: toFsString(newRole),
                status: toFsString(newStatus),
              },
            },
            updateMask: { fieldPaths: ['role', 'status'] },
            updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
          },
          makeAuditLogWrite({
            actorUid: rbac.uid,
            actorEmail: rbac.email,
            action: 'ROLE_UPDATED',
            targetCollection: 'users',
            targetId: targetUid,
            summary: `Rol actualizado a ${newRole} (${newStatus}) para ${targetEmail || targetUid}`,
          }),
        ];

        await firestoreRestCommit(writes, rbac.bearerToken);
        res.json({ ok: true, targetUid, role: newRole, status: newStatus });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Error actualizando rol.';
        res.status(500).json({ error: msg });
      }
    }
  );

  // 4. NEXUS CONTROL — Update Platform Governance Settings (SUPER_ADMIN exclusive + atomic audit log)
  app.post(
    '/api/control/settings',
    requireAuth,
    requireRoles('SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const admissionsOpen = Boolean(req.body?.admissionsOpen);
        const facultyPublishingEnabled = Boolean(req.body?.facultyPublishingEnabled);
        const governanceNotice =
          typeof req.body?.governanceNotice === 'string'
            ? req.body.governanceNotice.trim().slice(0, 400)
            : '';

        const writes: FirestoreCommitWrite[] = [
          {
            update: {
              name: firestoreDocName('platformSettings/governance'),
              fields: {
                admissionsOpen: toFsBool(admissionsOpen),
                facultyPublishingEnabled: toFsBool(facultyPublishingEnabled),
                governanceNotice: toFsString(governanceNotice),
                updatedBy: toFsString(rbac.email),
              },
            },
            updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
          },
          makeAuditLogWrite({
            actorUid: rbac.uid,
            actorEmail: rbac.email,
            action: 'SETTINGS_UPDATED',
            targetCollection: 'platformSettings',
            targetId: 'governance',
            summary: `Controles actualizados: admisiones=${admissionsOpen ? 'abiertas' : 'pausadas'}, publicación docente=${facultyPublishingEnabled ? 'activa' : 'pausada'}`,
          }),
        ];

        await firestoreRestCommit(writes, rbac.bearerToken);
        res.json({ ok: true });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Error guardando configuración.';
        res.status(500).json({ error: msg });
      }
    }
  );

  // 5. NEXUS ADMIN — Review Enrollment Application (SUPER_ADMIN exclusive + atomic student course auth + audit log)
  app.post(
    '/api/admin/enrollments/review',
    requireAuth,
    requireRoles('SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const enrollmentId =
          typeof req.body?.enrollmentId === 'string' ? req.body.enrollmentId.trim() : '';
        const decision =
          typeof req.body?.decision === 'string' ? req.body.decision.trim() : '';
        const reviewNote =
          typeof req.body?.reviewNote === 'string'
            ? req.body.reviewNote.trim().slice(0, 400)
            : '';

        if (!SAFE_ID_REGEX.test(enrollmentId)) {
          res.status(400).json({ error: 'Identificador de solicitud inválido.' });
          return;
        }
        if (decision !== 'aprobada' && decision !== 'rechazada' && decision !== 'cancelada') {
          res.status(400).json({ error: 'Decisión de revisión inválida.' });
          return;
        }

        const enrollmentDoc = await firestoreRestGet(`enrollments/${enrollmentId}`, rbac.bearerToken);
        if (!enrollmentDoc) {
          res.status(404).json({ error: 'Solicitud de inscripción no encontrada.' });
          return;
        }

        const studentUid = readFsString(enrollmentDoc, 'userId') || '';
        const studentName = readFsString(enrollmentDoc, 'fullName') || 'Estudiante';
        const courseId = readFsString(enrollmentDoc, 'programId') || '';
        const course = getCourseById(courseId);

        if (!SAFE_ID_REGEX.test(studentUid) || !course) {
          res.status(400).json({
            error: 'La solicitud no corresponde a un programa activo del catálogo NEXUS 01 — STARTER.',
          });
          return;
        }

        const writes: FirestoreCommitWrite[] = [
          {
            currentDocument: { exists: true },
            update: {
              name: firestoreDocName(`enrollments/${enrollmentId}`),
              fields: {
                status: toFsString(decision),
                reviewedBy: toFsString(rbac.email),
                reviewNote: toFsString(reviewNote),
              },
            },
            updateMask: { fieldPaths: ['status', 'reviewedBy', 'reviewNote'] },
            updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
          },
        ];

        if (decision === 'aprobada') {
          const existingAuth = await firestoreRestGet(
            `users/${studentUid}/authorizedCourses/${course.id}`,
            rbac.bearerToken
          );
          const authFields = {
            studentUid: toFsString(studentUid),
            studentName: toFsString(studentName.slice(0, 120)),
            courseId: toFsString(course.id),
            courseCode: toFsString(course.code),
            courseTitle: toFsString(course.title),
            schoolId: toFsString(course.schoolId),
            status: toFsString('active'),
            source: toFsString('enrollment'),
            grantedBy: toFsString(rbac.email),
            enrollmentId: toFsString(enrollmentId),
          };

          if (existingAuth) {
            const patchMask = {
              fieldPaths: ['status', 'source', 'grantedBy', 'enrollmentId', 'studentName'],
            };
            writes.push(
              {
                currentDocument: { exists: true },
                update: {
                  name: firestoreDocName(`users/${studentUid}/authorizedCourses/${course.id}`),
                  fields: {
                    status: toFsString('active'),
                    source: toFsString('enrollment'),
                    grantedBy: toFsString(rbac.email),
                    enrollmentId: toFsString(enrollmentId),
                    studentName: toFsString(studentName.slice(0, 120)),
                  },
                },
                updateMask: patchMask,
                updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
              },
              {
                currentDocument: { exists: true },
                update: {
                  name: firestoreDocName(`courses/${course.id}/authorizations/${studentUid}`),
                  fields: {
                    status: toFsString('active'),
                    source: toFsString('enrollment'),
                    grantedBy: toFsString(rbac.email),
                    enrollmentId: toFsString(enrollmentId),
                    studentName: toFsString(studentName.slice(0, 120)),
                  },
                },
                updateMask: patchMask,
                updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
              }
            );
          } else {
            writes.push(
              {
                currentDocument: { exists: false },
                update: {
                  name: firestoreDocName(`users/${studentUid}/authorizedCourses/${course.id}`),
                  fields: authFields,
                },
                updateTransforms: [
                  { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
                  { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
                ],
              },
              {
                currentDocument: { exists: false },
                update: {
                  name: firestoreDocName(`courses/${course.id}/authorizations/${studentUid}`),
                  fields: authFields,
                },
                updateTransforms: [
                  { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
                  { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
                ],
              }
            );
          }
        }

        writes.push(
          makeAuditLogWrite({
            actorUid: rbac.uid,
            actorEmail: rbac.email,
            action: decision === 'aprobada' ? 'ENROLLMENT_APPROVED' : 'ENROLLMENT_REJECTED',
            targetCollection: 'enrollments',
            targetId: enrollmentId,
            summary: `Solicitud ${decision} para ${studentName} en ${course.code} (${course.title})`,
          })
        );

        await firestoreRestCommit(writes, rbac.bearerToken);
        res.json({ ok: true, enrollmentId, decision });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Error revisando solicitud.';
        res.status(500).json({ error: msg });
      }
    }
  );

  // 6. NEXUS ADMIN — Assign or Revoke Instructor Course Assignment (SUPER_ADMIN exclusive + atomic audit log)
  app.post(
    '/api/admin/assignments',
    requireAuth,
    requireRoles('SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const instructorUid =
          typeof req.body?.instructorUid === 'string' ? req.body.instructorUid.trim() : '';
        const courseId =
          typeof req.body?.courseId === 'string' ? req.body.courseId.trim() : '';
        const status =
          typeof req.body?.status === 'string' ? req.body.status.trim() : 'active';

        if (!SAFE_ID_REGEX.test(instructorUid)) {
          res.status(400).json({ error: 'Identificador de docente inválido.' });
          return;
        }
        const course = getCourseById(courseId);
        if (!course) {
          res.status(400).json({ error: 'El curso no pertenece al catálogo NEXUS 01 — STARTER.' });
          return;
        }
        if (status !== 'active' && status !== 'revoked') {
          res.status(400).json({ error: 'Estado de asignación inválido.' });
          return;
        }

        const instructorDoc = await firestoreRestGet(`users/${instructorUid}`, rbac.bearerToken);
        if (!instructorDoc) {
          res.status(404).json({ error: 'Docente no encontrado.' });
          return;
        }
        const instructorRole = readFsString(instructorDoc, 'role');
        if (status === 'active' && instructorRole !== 'INSTRUCTOR') {
          res.status(400).json({
            error: 'El usuario debe tener rol INSTRUCTOR antes de asignarle cursos.',
          });
          return;
        }

        const instructorName = readFsString(instructorDoc, 'displayName') || 'Docente';
        const instructorEmail = readFsString(instructorDoc, 'email') || '';
        const assignmentId = `${instructorUid}_${course.id}`;
        const existingAssignment = await firestoreRestGet(
          `instructorAssignments/${assignmentId}`,
          rbac.bearerToken
        );

        const writes: FirestoreCommitWrite[] = [];
        if (existingAssignment) {
          writes.push({
            currentDocument: { exists: true },
            update: {
              name: firestoreDocName(`instructorAssignments/${assignmentId}`),
              fields: {
                status: toFsString(status),
                assignedBy: toFsString(rbac.email),
                instructorName: toFsString(instructorName.slice(0, 120)),
                instructorEmail: toFsString(instructorEmail.slice(0, 160)),
              },
            },
            updateMask: {
              fieldPaths: ['status', 'assignedBy', 'instructorName', 'instructorEmail'],
            },
            updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
          });
        } else {
          writes.push({
            currentDocument: { exists: false },
            update: {
              name: firestoreDocName(`instructorAssignments/${assignmentId}`),
              fields: {
                instructorUid: toFsString(instructorUid),
                instructorName: toFsString(instructorName.slice(0, 120)),
                instructorEmail: toFsString(instructorEmail.slice(0, 160)),
                courseId: toFsString(course.id),
                courseCode: toFsString(course.code),
                courseTitle: toFsString(course.title),
                schoolId: toFsString(course.schoolId),
                status: toFsString(status),
                assignedBy: toFsString(rbac.email),
              },
            },
            updateTransforms: [
              { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
              { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
            ],
          });
        }

        writes.push(
          makeAuditLogWrite({
            actorUid: rbac.uid,
            actorEmail: rbac.email,
            action: status === 'active' ? 'INSTRUCTOR_ASSIGNED' : 'INSTRUCTOR_REVOKED',
            targetCollection: 'instructorAssignments',
            targetId: assignmentId,
            summary: `${status === 'active' ? 'Asignado' : 'Revocado'} ${course.code} (${course.title}) para docente ${instructorName}`,
          })
        );

        await firestoreRestCommit(writes, rbac.bearerToken);
        res.json({ ok: true, assignmentId, status });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Error gestionando asignación docente.';
        res.status(500).json({ error: msg });
      }
    }
  );

  // 7. NEXUS ADMIN — Directly Authorize or Revoke Student Course Access (SUPER_ADMIN exclusive + atomic audit log)
  app.post(
    '/api/admin/course-authorizations',
    requireAuth,
    requireRoles('SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const studentUid =
          typeof req.body?.studentUid === 'string' ? req.body.studentUid.trim() : '';
        const courseId =
          typeof req.body?.courseId === 'string' ? req.body.courseId.trim() : '';
        const status =
          typeof req.body?.status === 'string' ? req.body.status.trim() : 'active';

        if (!SAFE_ID_REGEX.test(studentUid)) {
          res.status(400).json({ error: 'Identificador de estudiante inválido.' });
          return;
        }
        const course = getCourseById(courseId);
        if (!course) {
          res.status(400).json({ error: 'Programa no válido dentro del catálogo inicial.' });
          return;
        }
        if (status !== 'active' && status !== 'revoked') {
          res.status(400).json({ error: 'Estado de autorización inválido.' });
          return;
        }

        const studentDoc = await firestoreRestGet(`users/${studentUid}`, rbac.bearerToken);
        if (!studentDoc) {
          res.status(404).json({ error: 'Cuenta de estudiante no encontrada.' });
          return;
        }
        const studentName = readFsString(studentDoc, 'displayName') || 'Estudiante';

        const existingAuth = await firestoreRestGet(
          `users/${studentUid}/authorizedCourses/${course.id}`,
          rbac.bearerToken
        );

        const writes: FirestoreCommitWrite[] = [];
        if (existingAuth) {
          const patchMask = { fieldPaths: ['status', 'source', 'grantedBy', 'studentName'] };
          const patchFields = {
            status: toFsString(status),
            source: toFsString('direct'),
            grantedBy: toFsString(rbac.email),
            studentName: toFsString(studentName.slice(0, 120)),
          };
          writes.push(
            {
              currentDocument: { exists: true },
              update: {
                name: firestoreDocName(`users/${studentUid}/authorizedCourses/${course.id}`),
                fields: patchFields,
              },
              updateMask: patchMask,
              updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
            },
            {
              currentDocument: { exists: true },
              update: {
                name: firestoreDocName(`courses/${course.id}/authorizations/${studentUid}`),
                fields: patchFields,
              },
              updateMask: patchMask,
              updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
            }
          );
        } else {
          const createFields = {
            studentUid: toFsString(studentUid),
            studentName: toFsString(studentName.slice(0, 120)),
            courseId: toFsString(course.id),
            courseCode: toFsString(course.code),
            courseTitle: toFsString(course.title),
            schoolId: toFsString(course.schoolId),
            status: toFsString(status),
            source: toFsString('direct'),
            grantedBy: toFsString(rbac.email),
          };
          writes.push(
            {
              currentDocument: { exists: false },
              update: {
                name: firestoreDocName(`users/${studentUid}/authorizedCourses/${course.id}`),
                fields: createFields,
              },
              updateTransforms: [
                { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
                { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
              ],
            },
            {
              currentDocument: { exists: false },
              update: {
                name: firestoreDocName(`courses/${course.id}/authorizations/${studentUid}`),
                fields: createFields,
              },
              updateTransforms: [
                { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
                { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
              ],
            }
          );
        }

        writes.push(
          makeAuditLogWrite({
            actorUid: rbac.uid,
            actorEmail: rbac.email,
            action: status === 'active' ? 'COURSE_AUTHORIZED' : 'COURSE_REVOKED',
            targetCollection: 'courseAuthorizations',
            targetId: `${studentUid}_${course.id}`,
            summary: `${status === 'active' ? 'Autorizado' : 'Revocado'} acceso a ${course.code} (${course.title}) para ${studentName}`,
          })
        );

        await firestoreRestCommit(writes, rbac.bearerToken);
        res.json({ ok: true, studentUid, courseId: course.id, status });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Error gestionando autorización de curso.';
        res.status(500).json({ error: msg });
      }
    }
  );

  // 8. NEXUS FACULTY — Publish Course Resource (INSTRUCTOR assigned to courseId OR SUPER_ADMIN)
  app.post(
    '/api/faculty/resources',
    requireAuth,
    requireRoles('INSTRUCTOR', 'SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const courseId = typeof req.body?.courseId === 'string' ? req.body.courseId.trim() : '';
        const title = typeof req.body?.title === 'string' ? req.body.title.trim().slice(0, 140) : '';
        const summary =
          typeof req.body?.summary === 'string' ? req.body.summary.trim().slice(0, 1200) : '';
        const resourceType =
          typeof req.body?.resourceType === 'string' ? req.body.resourceType.trim() : '';

        const course = getCourseById(courseId);
        if (!course) {
          res.status(400).json({ error: 'Programa no válido.' });
          return;
        }
        if (title.length < 3 || summary.length < 10) {
          res.status(400).json({
            error: 'Ingresa un título (mín. 3 caracteres) y un contenido claro (mín. 10 caracteres).',
          });
          return;
        }
        if (
          resourceType !== 'Guía de sesión' &&
          resourceType !== 'Ejercicio práctico' &&
          resourceType !== 'Aviso académico'
        ) {
          res.status(400).json({ error: 'Tipo de recurso docente no válido.' });
          return;
        }

        // Strict backend verification: INSTRUCTOR must hold an active assignment for THIS exact courseId
        if (rbac.role === 'INSTRUCTOR') {
          const assignment = await firestoreRestGet(
            `instructorAssignments/${rbac.uid}_${course.id}`,
            rbac.bearerToken
          );
          if (!assignment || readFsString(assignment, 'status') !== 'active') {
            res.status(403).json({
              error: 'No tienes una asignación docente activa para este curso.',
            });
            return;
          }
        }

        const resourceUrlRaw =
          typeof req.body?.resourceUrl === 'string' ? req.body.resourceUrl.trim().slice(0, 500) : '';
        if (resourceUrlRaw && !/^https:\/\/[^\s]+$/.test(resourceUrlRaw)) {
          res.status(400).json({ error: 'El enlace del recurso debe comenzar con https://.' });
          return;
        }

        const resourceId = `res_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
        const resourceFields: Record<string, ReturnType<typeof toFsString>> = {
          courseId: toFsString(course.id),
          courseTitle: toFsString(course.title),
          instructorUid: toFsString(rbac.uid),
          instructorName: toFsString(rbac.displayName.slice(0, 120)),
          title: toFsString(title),
          summary: toFsString(summary),
          resourceType: toFsString(resourceType),
        };
        if (resourceUrlRaw) {
          resourceFields.resourceUrl = toFsString(resourceUrlRaw);
        }

        const writes: FirestoreCommitWrite[] = [
          {
            currentDocument: { exists: false },
            update: {
              name: firestoreDocName(`courses/${course.id}/resources/${resourceId}`),
              fields: resourceFields,
            },
            updateTransforms: [
              { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
              { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
            ],
          },
        ];

        await firestoreRestCommit(writes, rbac.bearerToken);
        res.json({ ok: true, id: resourceId, courseId: course.id });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Error publicando material docente.';
        res.status(500).json({ error: msg });
      }
    }
  );

  // 9. NEXUS FACULTY — Delete Course Resource (owner INSTRUCTOR actively assigned OR SUPER_ADMIN)
  app.delete(
    '/api/faculty/resources/:courseId/:resourceId',
    requireAuth,
    requireRoles('INSTRUCTOR', 'SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const courseId = String(req.params.courseId || '').trim();
        const resourceId = String(req.params.resourceId || '').trim();
        if (!SAFE_ID_REGEX.test(courseId) || !SAFE_ID_REGEX.test(resourceId)) {
          res.status(400).json({ error: 'Identificadores inválidos.' });
          return;
        }

        if (rbac.role === 'INSTRUCTOR') {
          const assignment = await firestoreRestGet(
            `instructorAssignments/${rbac.uid}_${courseId}`,
            rbac.bearerToken
          );
          if (!assignment || readFsString(assignment, 'status') !== 'active') {
            res.status(403).json({ error: 'No tienes asignación activa sobre este curso.' });
            return;
          }
        }

        await firestoreRestDelete(`courses/${courseId}/resources/${resourceId}`, rbac.bearerToken);
        res.json({ ok: true });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Error eliminando recurso.';
        res.status(500).json({ error: msg });
      }
    }
  );

  // Mount Sprint 4 LMS, Owner Control, Admin & Faculty protected routes
  registerSprint4Routes(app);
  // Mount Legal & Compliance Center routes
  registerLegalRoutes(app);
  // Mount Public Read-Only First Academic Collection routes
  registerCollectionRoutes(app);

  // =========================================================================
  // NEXUS AI ASSISTANT ROUTES
  // =========================================================================

  app.get('/api/assistant/status', (_req, res) => {
    const configured = hasConfiguredGeminiKey();
    res.json({
      configured,
      mode: configured ? 'gemini' : 'demo',
      model: GEMINI_MODEL,
    });
  });

  app.post('/api/assistant/chat', async (req, res) => {
    try {
      const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
      if (!rawMessage || rawMessage.length > 1200) {
        res.status(400).json({
          error: 'Escribe una consulta válida de entre 1 y 1200 caracteres.',
        });
        return;
      }

      const rawHistory = Array.isArray(req.body?.history) ? req.body.history : [];
      const sanitizedHistory = rawHistory
        .slice(-8)
        .filter(
          (item: unknown): item is { role: 'user' | 'assistant'; content: string } =>
            typeof item === 'object' &&
            item !== null &&
            ('role' in item && (item.role === 'user' || item.role === 'assistant')) &&
            'content' in item &&
            typeof item.content === 'string' &&
            item.content.trim().length > 0
        )
        .map((item: { role: 'user' | 'assistant'; content: string }) => ({
          role: item.role,
          content: item.content.trim().slice(0, 1000),
        }));

      const ai = getGeminiClient();
      if (!ai) {
        const demo = buildExplicitDemoReply(rawMessage);
        res.json({
          reply: demo.reply,
          mode: 'demo',
          recommendedCourseIds: demo.recommendedCourseIds,
        });
        return;
      }

      const conversationContext = sanitizedHistory
        .map((turn: { role: 'user' | 'assistant'; content: string }) =>
          `${turn.role === 'user' ? 'Usuario' : 'NEXUS AI Assistant'}: ${turn.content}`
        )
        .join('\n');

      const promptInput = conversationContext
        ? `Historial reciente:\n${conversationContext}\n\nNueva consulta del usuario:\n${rawMessage}`
        : rawMessage;

      const interaction = await ai.interactions.create({
        model: GEMINI_MODEL,
        input: promptInput,
        system_instruction: systemInstruction,
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const replyText =
        interaction.output_text?.trim() ||
        'No recibí texto de respuesta del modelo en este intento. Intenta reformular tu pregunta.';

      res.json({
        reply: replyText,
        mode: 'gemini',
        recommendedCourseIds: extractRecommendedCourseIds(replyText),
      });
    } catch (error) {
      const errMessage = error instanceof Error ? error.message : 'Error desconocido en Gemini API';
      console.error('[NEXUS AI Assistant] Error:', errMessage);
      res.status(502).json({
        error:
          'No se pudo completar la consulta con Gemini API en este momento. Verifica la configuración del servicio o intenta nuevamente.',
      });
    }
  });

  // Explicit 404 JSON for unknown /api/* paths so API requests never fall through to HTML
  app.all('/api/*', (_req, res) => {
    res.status(404).json({ error: 'Endpoint de API no encontrado.', code: 'NOT_FOUND' });
  });

  // Global error handler: guarantees structured JSON for API errors (4xx/5xx) with zero stack leaks
  app.use(
    (
      err: unknown,
      req: express.Request,
      res: express.Response,
      next: express.NextFunction
    ) => {
      if (res.headersSent) {
        next(err);
        return;
      }
      const requestId = `req_${Date.now().toString(36)}_${crypto.randomBytes(3).toString('hex')}`;
      const isJsonSyntaxError =
        err instanceof SyntaxError &&
        typeof err === 'object' &&
        err !== null &&
        'status' in err &&
        (err as { status?: number }).status === 400;

      if (isJsonSyntaxError) {
        res.status(400).json({
          error: 'El cuerpo JSON de la solicitud es inválido.',
          code: 'INVALID_JSON',
          requestId,
        });
        return;
      }

      const status =
        typeof err === 'object' &&
        err !== null &&
        'status' in err &&
        typeof (err as { status?: unknown }).status === 'number' &&
        (err as { status: number }).status >= 400 &&
        (err as { status: number }).status < 500
          ? (err as { status: number }).status
          : 500;

      console.error(
        `[NEXUS Server Error] requestId=${requestId} method=${req.method} path=${req.path} status=${status}`
      );

      if (req.path.startsWith('/api/')) {
        res.status(status).json({
          error:
            status >= 500
              ? 'Error interno del servidor. Intenta nuevamente.'
              : 'La solicitud no pudo procesarse.',
          code: status >= 500 ? 'INTERNAL_ERROR' : 'BAD_REQUEST',
          requestId,
        });
        return;
      }

      res.status(status).type('text/plain; charset=utf-8').send('Error en la solicitud.');
    }
  );

  const distPath = path.resolve(__dirname, 'dist');

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const disableHmr = process.env.DISABLE_HMR === 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: !disableHmr,
        watch: disableHmr ? null : {},
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      const normalizedPath = req.path.replace(/\/+$/, '') || '/';
      const isRootEntry = normalizedPath === '/' || normalizedPath === '/index.html';
      res.status(isRootEntry ? 200 : 404).sendFile(path.join(distPath, 'index.html'));
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`NEXUS ACADEMY server running at http://0.0.0.0:${PORT}`);
  });

  const gracefulShutdown = (signal: string) => {
    console.log(`Received ${signal}. Closing NEXUS ACADEMY server gracefully...`);
    server.close(() => {
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 10000).unref();
  };

  process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
  process.on('SIGINT', () => gracefulShutdown('SIGINT'));
}

void startServer();
