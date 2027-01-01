import 'dotenv/config';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import {
  ACADEMIC_TRANSPARENCY_NOTICE,
  COURSES,
  INSTITUTIONAL_FAQ,
  METHODOLOGY_STAGES,
  SCHOOLS,
  getCourseById,
} from './src/data/academyData.ts';
import type { PortalRoute } from './src/types/academy.ts';
import {
  FIREBASE_PROJECT_ID,
  FIRESTORE_DATABASE_ID,
  ensureOwnerFirestoreProfile,
  firestoreDocName,
  firestoreRestCommit,
  firestoreRestDelete,
  firestoreRestGet,
  firestoreRestList,
  getServiceAccountAccessToken,
  hasServiceAccountConfigured,
  isAuthorizedOwnerEmail,
  makeAuditLogWrite,
  readFsString,
  readFsStringArray,
  requireAuth,
  requireRoles,
  toFsBool,
  toFsNumber,
  toFsString,
  type AuthenticatedRequest,
  type FirestoreCommitWrite,
} from './src/server/firebaseAuthVerify.ts';
import { registerSprint4Routes } from './src/server/sprint4Routes.ts';
import { registerLegalRoutes } from './src/server/legalRoutes.ts';
import { registerCollectionRoutes } from './src/server/collectionRoutes.ts';
import { registerFinalCertificationRoutes } from './src/server/finalCertificationRoutes.ts';
import { registerSmartLabRoutes } from './src/server/smartLabRoutes.ts';
import { registerSalesRoutes } from './src/server/salesRoutes.ts';
import {
  createDefaultRateLimitStore,
  createRateLimitMiddleware,
} from './src/server/rateLimiter.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const GEMINI_MODEL = 'gemini-2.5-flash';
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

  const methodologyText = METHODOLOGY_STAGES.map(
    (m) => `${m.step}. ${m.title}: ${m.summary}`
  ).join('\n');

  const faqText = INSTITUTIONAL_FAQ.map(
    (f) => `P: ${f.question}\nR: ${f.answer}`
  ).join('\n');

  const officialCodesList = COURSES.map((c) => c.code).join(', ');

  return [
    'Eres el asistente oficial de orientación académica de AULEVORA — Academia Digital (eslogan: "Aprende. Crea. Transforma.").',
    `La academia ofrece exclusivamente ${COURSES.length} programas académicos oficiales en modalidad 100 % asíncrona (sin horarios fijos ni clases en vivo), con un precio individual único de $250 MXN por programa.`,
    'Responde siempre en español con tono editorial, cercano, claro y profesional. Sé conciso (máximo 2-3 párrafos cortos o una lista breve fácil de leer).',
    'REGLAS ESTRICTAS DE VERACIDAD Y TRANSPARENCIA:',
    `1. Usa exclusivamente la información real del catálogo oficial de los ${COURSES.length} programas proporcionado abajo.`,
    '2. PROHIBIDO inventar certificaciones o acreditaciones oficiales (RVOE), clases en vivo, talleres síncronos, rutas inexistentes, descuentos o mensualidades.',
    `3. Recuerda con claridad cuando corresponda: ${ACADEMIC_TRANSPARENCY_NOTICE}`,
    '4. El precio único de cada programa es $250 MXN (precio individual por programa). Canal oficial de atención: WhatsApp +52 220 469 8077.',
    `5. Cuando recomiendes programas activos, incluye su código oficial exacto (${officialCodesList}).`,
    '',
    'CINCO ESCUELAS:',
    schoolsText,
    '',
    `CATÁLOGO ACTIVO — ${COURSES.length} PROGRAMAS OFICIALES AULEVORA ($250 MXN CADA UNO, 100 % ASÍNCRONOS):`,
    coursesText,
    '',
    'MODALIDAD ÚNICA Y EXPERIENCIA POR MÓDULO:',
    '- 100 % En línea y 100 % Autogestiva: cada programa incluye 6 módulos completos con lecciones desarrolladas, actividades interactivas de aprendizaje con retroalimentación inmediata, presentación resumida descargable en PDF y evaluación modular de opción múltiple.',
    '- Sin proyectos finales obligatorios ni espera de revisión docente: al completar los 6 módulos, el estudiante presenta el cuestionario final de 10 preguntas (aprobación con mínimo 7/10, intentos ilimitados gratuitos) y obtiene automáticamente su constancia institucional descargable en PDF con folio verificable.',
    '',
    'METODOLOGÍA AULEVORA:',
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

  if (q.includes('inscrip') || q.includes('admisi') || q.includes('precio') || q.includes('pago') || q.includes('costo')) {
    return {
      reply:
        `Cada uno de los ${COURSES.length} programas oficiales de AULEVORA — Academia Digital tiene un precio individual único de $250 MXN y se cursa en modalidad 100 % asíncrona (a tu propio ritmo). Incluye 6 módulos con lecciones, actividades interactivas, presentaciones PDF, cuestionario final y constancia institucional automática. Puedes adquirir tu programa en Comprar o escribirnos por WhatsApp al +52 220 469 8077.`,
      recommendedCourseIds: ['ai-intro-ia-cero', 'ai-tiktok-ia', 'med-series-animadas-ia'],
    };
  }

  if (q.includes('stop motion') || q.includes('stopmotion') || q.includes('wildwood') || q.includes('laika') || q.includes('dragonframe') || q.includes('plastilina') || q.includes('marionet') || q.includes('miniatura')) {
    return {
      reply:
        'Nuestro programa Cine Stop Motion e Inteligencia Artificial: De la Artesanía Táctil al Flujo Híbrido (AU-AC-101, $250 MXN, 100 % asíncrono) estudia casos reales como Wildwood (LAIKA), Pinocchio y Aardman, combinando captura física a 12 fps (Dragonframe o móvil), prototipado 3D con IA, mini-sets anti-flicker, borrado de rigs con Clean Plate + SAM 2 y foley táctil.',
      recommendedCourseIds: ['med-stop-motion-ia', 'med-series-animadas-ia'],
    };
  }

  if (q.includes('micro-novela') || q.includes('micronovela') || q.includes('episódic') || q.includes('episodic') || q.includes('serie') || q.includes('animad') || q.includes('frutinovela') || q.includes('caricatur')) {
    return {
      reply:
        'En producción episódica y animación con IA dispones de Producción de Micro-Novelas y Series Virales con IA (AU-NV-101), Creación de Series Animadas con IA para Redes Sociales (AU-SA-101) y Cine Stop Motion e Inteligencia Artificial (AU-AC-101), todos 100 % asíncronos por $250 MXN cada uno.',
      recommendedCourseIds: ['med-micro-novelas-ia', 'med-series-animadas-ia', 'med-stop-motion-ia'],
    };
  }

  if (q.includes('tiktok') || q.includes('viral') || q.includes('creador') || q.includes('monetiz')) {
    return {
      reply:
        'Nuestro programa Creación de Contenido para TikTok con Inteligencia Artificial (AU-TK-101, $250 MXN, 100 % asíncrono) cubre estrategia de nicho, guiones de alta retención, producción vertical 9:16 con IA, analítica en TikTok Studio y monetización real en México.',
      recommendedCourseIds: ['ai-tiktok-ia', 'med-micro-novelas-ia', 'med-series-animadas-ia'],
    };
  }

  if (q.includes('literatur') || q.includes('redacci') || q.includes('poes') || q.includes('ensayo') || q.includes('crónica') || q.includes('cronica')) {
    return {
      reply:
        'En Humanidades y Escritura dispones de Literatura y Redacción Creativa con Inteligencia Artificial (AU-LR-101, $250 MXN, 100 % asíncrono), que abarca análisis literario, poesía, cuento breve, ensayo, crónica, redacción profesional, edición y publicación asistida con IA.',
      recommendedCourseIds: ['lit-literatura-redaccion-ia', 'med-novelas-con-ia'],
    };
  }

  if (q.includes('novela') || q.includes('escritur') || q.includes('historia') || q.includes('libro')) {
    return {
      reply:
        'Para escribir ficción extensa te recomendamos Escritura de Novelas de Ficción con Inteligencia Artificial (AU-WR-101), Producción de Micro-Novelas y Series Virales con IA (AU-NV-101) y, para múltiples géneros literarios, Literatura y Redacción Creativa con IA (AU-LR-101). Cada uno cuesta $250 MXN en modalidad 100 % asíncrona.',
      recommendedCourseIds: ['med-novelas-con-ia', 'med-micro-novelas-ia', 'lit-literatura-redaccion-ia'],
    };
  }

  if (q.includes('foto') || q.includes('cámara') || q.includes('camara') || q.includes('revelado') || q.includes('raw') || q.includes('retrato')) {
    return {
      reply:
        'Para fotografía te recomendamos Fotografía Digital: Técnica, Composición y Revelado Profesional (AU-EV-101, $250 MXN, 100 % asíncrono): 6 módulos prácticos para cámara mirrorless/DSLR o celular en modo Pro/RAW, cubriendo Triángulo de Exposición, composición, luz natural y LED, géneros, revelado RAW y curaduría de portafolio.',
      recommendedCourseIds: ['med-fotografia-digital', 'des-intro-diseno-grafico', 'med-edicion-principiantes'],
    };
  }

  if (q.includes('media') || q.includes('video') || q.includes('edici') || q.includes('reel') || q.includes('youtube') || q.includes('guion') || q.includes('cine')) {
    return {
      reply:
        'En Producción Audiovisual y Medios de AULEVORA dispones de programas 100 % asíncronos ($250 MXN cada uno): Fotografía Digital: Técnica, Composición y Revelado Profesional (AU-EV-101), Producción de Micro-Novelas y Series Virales con IA (AU-NV-101), Cine Stop Motion e Inteligencia Artificial (AU-AC-101), Series Animadas con IA (AU-SA-101), Videos Digitales desde Cero (AU-MP-101) y Videos con Inteligencia Artificial (AU-AV-101).',
      recommendedCourseIds: ['med-fotografia-digital', 'med-micro-novelas-ia', 'med-videos-ia-cero'],
    };
  }

  if (q.includes('diseñ') || q.includes('canva') || q.includes('gráfic') || q.includes('grafic') || q.includes('marca')) {
    return {
      reply:
        'En el área de Diseño y Creatividad de AULEVORA puedes empezar sin experiencia previa con Fundamentos del Diseño Gráfico desde Cero (AU-DS-101, $250 MXN, 100 % asíncrono), donde aprenderás composición, jerarquía visual, tipografía, color accesible e identidad visual.',
      recommendedCourseIds: ['des-intro-diseno-grafico'],
    };
  }

  if (q.includes('negocio') || q.includes('business') || q.includes('emprend') || q.includes('marketing') || q.includes('redes')) {
    return {
      reply:
        'En el área de Negocios e Innovación de AULEVORA dispones de Marketing Digital para Principiantes (AU-BI-103) y Emprendimiento Digital desde Cero (AU-BI-102), ambos a $250 MXN por programa y en modalidad 100 % asíncrona.',
      recommendedCourseIds: ['biz-marketing-principiantes', 'biz-emprendimiento-digital'],
    };
  }

  if (q.includes('ia') || q.includes('inteligencia') || q.includes('prompt')) {
    return {
      reply:
        'Para comenzar con inteligencia artificial en AULEVORA te recomendamos Introducción a la Inteligencia Artificial desde Cero (AU-AI-101), Micro-Novelas con IA (AU-NV-101), Cine Stop Motion e IA (AU-AC-101), Videos con IA (AU-AV-101), TikTok con IA (AU-TK-101) o Series Animadas con IA (AU-SA-101), cada uno por $250 MXN.',
      recommendedCourseIds: ['ai-intro-ia-cero', 'med-micro-novelas-ia', 'med-videos-ia-cero'],
    };
  }

  return {
    reply:
      `AULEVORA — Academia Digital (Aprende. Crea. Transforma.) ofrece ${COURSES.length} programas oficiales 100 % asíncronos por un precio único de $250 MXN cada uno: Inteligencia Artificial (AU-AI-101), Micro-Novelas y Series Virales con IA (AU-NV-101), Fotografía Digital: Técnica, Composición y Revelado Profesional (AU-EV-101), Diseño Gráfico (AU-DS-101), Series Animadas con IA (AU-SA-101), Cine Stop Motion e IA (AU-AC-101), Videos Digitales (AU-MP-101), Marketing Digital (AU-BI-103), Emprendimiento Digital (AU-BI-102), Novelas con IA (AU-WR-101), Videos con IA (AU-AV-101), TikTok con IA (AU-TK-101) y Literatura y Redacción Creativa con IA (AU-LR-101). También puedes escribirnos por WhatsApp al +52 220 469 8077.`,
    recommendedCourseIds: ['ai-intro-ia-cero', 'med-fotografia-digital', 'med-micro-novelas-ia'],
  };
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(
    express.json({
      limit: '1mb',
      verify: (req, _res, buf) => {
        (req as express.Request & { rawBody?: Buffer }).rawBody = buf;
      },
    })
  );

  const isProd = process.env.NODE_ENV === 'production';

  // Production-grade HTTP security headers (preserves Firebase Google OAuth popup & Firestore/Fonts; allows dev preview iframe outside production)
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');

    const forwardedProto = String(req.headers['x-forwarded-proto'] || '').toLowerCase();
    if (req.secure || forwardedProto === 'https') {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }

    if (isProd) {
      res.setHeader('X-Frame-Options', 'DENY');
      res.setHeader(
        'Content-Security-Policy',
        [
          "default-src 'self'",
          "base-uri 'self'",
          "object-src 'none'",
          "frame-ancestors 'none'",
          "script-src 'self' 'unsafe-inline' https://apis.google.com https://accounts.google.com https://www.gstatic.com https://www.googletagmanager.com",
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "font-src 'self' data: https://fonts.gstatic.com",
          "img-src 'self' data: blob: https://*.googleusercontent.com https://www.gstatic.com https://www.googletagmanager.com https://www.google-analytics.com",
          "connect-src 'self' https://*.googleapis.com https://accounts.google.com https://*.firebaseio.com https://*.firebaseapp.com https://*.web.app https://securetoken.googleapis.com https://identitytoolkit.googleapis.com https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com wss://*.firebaseio.com",
          "frame-src 'self' https://*.firebaseapp.com https://*.web.app https://accounts.google.com https://www.googletagmanager.com",
          "form-action 'self'",
          'upgrade-insecure-requests',
        ].join('; ')
      );
    } else {
      res.setHeader(
        'Content-Security-Policy',
        "base-uri 'self'; object-src 'none'"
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
    '/api/programs/:courseCode/final-quiz/submit',
    createRateLimitMiddleware({
      store: rateLimitStore,
      bucket: 'final_quiz_submit',
      maxRequests: 25,
      windowMs: 60_000,
      methods: ['POST'],
    })
  );
  app.use(
    '/api/certificates/verify',
    createRateLimitMiddleware({
      store: rateLimitStore,
      bucket: 'certificate_verify',
      maxRequests: 40,
      windowMs: 60_000,
      methods: ['GET'],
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

  // Health check endpoint (used by Render & container HEALTHCHECK + Firebase/SEO readiness check)
  app.get('/api/health', (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      status: 'healthy',
      brand: 'AULEVORA',
      programs: COURSES.length,
      firebase: {
        projectId: FIREBASE_PROJECT_ID,
        databaseConfigured: Boolean(FIRESTORE_DATABASE_ID),
        serviceAccountConfigured: hasServiceAccountConfigured(),
      },
      seo: {
        publicBaseUrl: resolvePublicBaseUrl(req),
        googleVerificationConfigured: true,
      },
      uptimeSeconds: Math.floor(process.uptime()),
    });
  });

  const DEFAULT_PUBLIC_APP_URL = 'https://aulevora-academia-1.onrender.com';

  // Centralized public URL resolver: uses verified APP_URL when configured (rejecting legacy nexus-academy hosts),
  // otherwise derives the real active origin from the incoming HTTP/HTTPS request, falling back to AULEVORA's
  // verified Render URL in production if the request host is internal or legacy.
  const resolvePublicBaseUrl = (req: express.Request): string => {
    const isLegacyHost = (hostname: string): boolean => {
      const lower = hostname.toLowerCase();
      return (
        lower === 'nexus-academy-ceik.onrender.com' ||
        /^nexus-academy[a-z0-9-]*\.onrender\.com$/i.test(lower)
      );
    };

    const configured = process.env.APP_URL?.trim();
    if (configured && configured !== 'MY_APP_URL') {
      try {
        const parsed = new URL(configured);
        const isHttp = parsed.protocol === 'https:' || parsed.protocol === 'http:';
        if (isHttp && !isLegacyHost(parsed.hostname)) {
          return `${parsed.protocol}//${parsed.host}`.replace(/\/+$/, '');
        }
      } catch {
        // Fallback to live request origin below
      }
    }

    const rawProto = String(req.headers['x-forwarded-proto'] || req.protocol || 'https')
      .split(',')[0]
      .trim()
      .toLowerCase();
    const proto = rawProto === 'http' || rawProto === 'https' ? rawProto : 'https';
    const rawHost = String(req.headers['x-forwarded-host'] || req.get('host') || '')
      .split(',')[0]
      .trim();
    const safeHost = rawHost.replace(/[^a-zA-Z0-9.:-]/g, '');
    const hostOnly = safeHost.split(':')[0]?.toLowerCase() || '';

    if (isLegacyHost(hostOnly)) {
      return DEFAULT_PUBLIC_APP_URL;
    }
    if (!safeHost || (isProd && (hostOnly === 'localhost' || hostOnly === '127.0.0.1'))) {
      return isProd ? DEFAULT_PUBLIC_APP_URL : `http://localhost:${PORT}`;
    }
    return `${proto}://${safeHost}`.replace(/\/+$/, '');
  };

  const buildStructuredDataScript = (baseUrl: string): string => {
    const safeBase = baseUrl.replace(/["<>]/g, '');
    const courseItems = COURSES.map((course, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Course',
        name: course.title,
        courseCode: course.code,
        description: course.summary,
        inLanguage: 'es',
        educationalLevel: course.level,
        url: `${safeBase}/#/curso/${encodeURIComponent(course.id)}`,
        provider: {
          '@type': 'EducationalOrganization',
          name: 'AULEVORA — Academia Digital',
          sameAs: `${safeBase}/`,
        },
        offers: {
          '@type': 'Offer',
          price: '250',
          priceCurrency: 'MXN',
          availability: 'https://schema.org/InStock',
          category: 'Curso digital 100 % asíncrono',
        },
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'online',
          courseWorkload: `PT${course.totalHours}H`,
        },
      },
    }));

    const graphPayload = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${safeBase}/#website`,
          name: 'AULEVORA — Academia Digital',
          alternateName: 'Aulevora',
          url: `${safeBase}/`,
          inLanguage: 'es-MX',
        },
        {
          '@type': 'ItemList',
          '@id': `${safeBase}/#catalog`,
          name: 'Catálogo de 13 Cursos Online — AULEVORA Academia Digital',
          numberOfItems: COURSES.length,
          itemListElement: courseItems,
        },
      ],
    };

    const safeJson = JSON.stringify(graphPayload).replace(/</g, '\\u003c');
    return `<script type="application/ld+json">${safeJson}</script>`;
  };

  const injectPublicBaseUrlIntoHtml = (
    html: string,
    baseUrl: string,
    options?: { canonicalPath?: string; noindex?: boolean }
  ): string => {
    const safeBase = baseUrl.replace(/["<>]/g, '');
    const rawPath = options?.canonicalPath || '/';
    const canonicalPath = rawPath.startsWith('/verificar') ? '/verificar' : '/';
    const canonicalHref = `${safeBase}${canonicalPath}`;

    const envVerificationRaw = (process.env.GOOGLE_SITE_VERIFICATION || '').trim();
    const envVerificationSafe = envVerificationRaw.replace(/[^a-zA-Z0-9_-]/g, '');
    const extraVerificationTag =
      envVerificationSafe &&
      envVerificationSafe !== 'r2MwzQcQOgNtEA2_y7Lhge7UNrNaIirtlVWG5TNE69c'
        ? `<meta name="google-site-verification" content="${envVerificationSafe}" />`
        : '';

    const robotsTag = options?.noindex
      ? '<meta name="robots" content="noindex, nofollow" />'
      : '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />';

    return html
      .replace('<!-- AULEVORA_GOOGLE_VERIFICATION_TAG -->', extraVerificationTag)
      .replace('<!-- AULEVORA_ROBOTS_TAG -->', robotsTag)
      .replace('<!-- AULEVORA_CANONICAL_TAG -->', `<link rel="canonical" href="${canonicalHref}" />`)
      .replace('<meta property="og:url" content="" />', `<meta property="og:url" content="${canonicalHref}" />`)
      .replace(
        '<meta property="og:image" content="/aulevora-og-v2.jpg" />',
        `<meta property="og:image" content="${safeBase}/aulevora-og-v2.jpg" />`
      )
      .replace(
        '<meta name="twitter:image" content="/aulevora-og-v2.jpg" />',
        `<meta name="twitter:image" content="${safeBase}/aulevora-og-v2.jpg" />`
      )
      .replace('<!-- AULEVORA_STRUCTURED_DATA -->', buildStructuredDataScript(safeBase))
      .replace('"url": "/"', `"url": "${safeBase}/"`)
      .replace('"logo": "/aulevora-icon-512-v2.png"', `"logo": "${safeBase}/aulevora-icon-512-v2.png"`)
      .replace('"image": "/aulevora-og-v2.jpg"', `"image": "${safeBase}/aulevora-og-v2.jpg"`);
  };

  // SEO: robots.txt & sitemap.xml for Google Search Console indexing
  app.get('/robots.txt', (req, res) => {
    const baseUrl = resolvePublicBaseUrl(req);
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.type('text/plain; charset=utf-8').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        'Disallow: /docs/',
        'Disallow: /presentaciones/',
        `Sitemap: ${baseUrl}/sitemap.xml`,
        '',
      ].join('\n')
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = resolvePublicBaseUrl(req).replace(/[&<>'"]/g, '');
    const today = new Date().toISOString().slice(0, 10);
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.type('application/xml; charset=utf-8').send(
      [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        '  <url>',
        `    <loc>${baseUrl}/</loc>`,
        `    <lastmod>${today}</lastmod>`,
        '    <changefreq>weekly</changefreq>',
        '    <priority>1.0</priority>',
        '  </url>',
        '  <url>',
        `    <loc>${baseUrl}/verificar</loc>`,
        `    <lastmod>${today}</lastmod>`,
        '    <changefreq>monthly</changefreq>',
        '    <priority>0.6</priority>',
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
        error: `Acceso denegado a AULEVORA ${portal.toUpperCase()}. Tu rol (${rbac.role}) solo tiene acceso autorizado a ${rbac.allowedPortals.map((p) => `AULEVORA ${p.toUpperCase()}`).join(' y ')}.`,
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
            error: 'La solicitud no corresponde a un programa activo del catálogo oficial de AULEVORA.',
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
          res.status(400).json({ error: 'El curso no pertenece al catálogo oficial de AULEVORA.' });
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
        if (status === 'active' && instructorRole !== 'INSTRUCTOR' && instructorRole !== 'docente') {
          res.status(400).json({
            error: 'El usuario debe tener rol INSTRUCTOR antes de asignarle cursos.',
          });
          return;
        }

        const instructorName = readFsString(instructorDoc, 'displayName') || 'Docente';
        const instructorEmail = readFsString(instructorDoc, 'email') || '';
        const assignmentId = `${instructorUid}_${course.id}`;
        const [existingAssignment, allAssignmentsDocs, existingProfile] = await Promise.all([
          firestoreRestGet(`instructorAssignments/${assignmentId}`, rbac.bearerToken),
          firestoreRestList('instructorAssignments', rbac.bearerToken, 200).catch(() => []),
          firestoreRestGet(`courses/${course.id}/instructorProfile/current`, rbac.bearerToken),
        ]);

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

        // Compute combined active teachers for this course so multiple assigned teachers stay visible
        const activeNames = new Set<string>();
        for (const docItem of allAssignmentsDocs) {
          if (readFsString(docItem, 'courseId') !== course.id) continue;
          const uid = readFsString(docItem, 'instructorUid');
          if (uid === instructorUid) continue;
          if (readFsString(docItem, 'status') === 'active') {
            const name = readFsString(docItem, 'instructorName')?.trim();
            if (name) activeNames.add(name);
          }
        }
        if (status === 'active') {
          activeNames.add(instructorName.trim());
        }

        if (activeNames.size > 0) {
          const combinedName = Array.from(activeNames).join(' · ').slice(0, 180);
          const profilePath = `courses/${course.id}/instructorProfile/current`;
          if (existingProfile) {
            writes.push({
              currentDocument: { exists: true },
              update: {
                name: firestoreDocName(profilePath),
                fields: {
                  instructorName: toFsString(combinedName),
                },
              },
              updateMask: { fieldPaths: ['instructorName'] },
              updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
            });
          } else {
            writes.push({
              currentDocument: { exists: false },
              update: {
                name: firestoreDocName(profilePath),
                fields: {
                  courseId: toFsString(course.id),
                  instructorName: toFsString(combinedName),
                  instructorTitle: toFsString(
                    activeNames.size > 1 ? 'Docentes titulares' : 'Docente titular'
                  ),
                  instructorBio: toFsString(''),
                },
              },
              updateTransforms: [
                { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
                { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
              ],
            });
          }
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
          let hasAccess = Boolean(assignment && readFsString(assignment, 'status') === 'active');
          if (!hasAccess) {
            const userDoc = await firestoreRestGet(`users/${rbac.uid}`, rbac.bearerToken);
            const assignedCourses = readFsStringArray(userDoc, 'assignedCourses');
            hasAccess = assignedCourses.includes(course.id);
          }
          if (!hasAccess) {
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
        const pinned = Boolean(req.body?.pinned);

        const resourceId = `res_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
        const resourceFields: Record<string, unknown> = {
          courseId: toFsString(course.id),
          courseTitle: toFsString(course.title),
          instructorUid: toFsString(rbac.uid),
          instructorName: toFsString(rbac.displayName.slice(0, 120)),
          title: toFsString(title),
          summary: toFsString(summary),
          resourceType: toFsString(resourceType),
          pinned: toFsBool(pinned),
        };
        if (resourceUrlRaw) {
          resourceFields.resourceUrl = toFsString(resourceUrlRaw);
        }

        const writes: FirestoreCommitWrite[] = [
          {
            currentDocument: { exists: false },
            update: {
              name: firestoreDocName(`courses/${course.id}/resources/${resourceId}`),
              fields: resourceFields as Record<string, ReturnType<typeof toFsString>>,
            },
            updateTransforms: [
              { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
              { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
            ],
          },
        ];

        await firestoreRestCommit(writes, rbac.bearerToken);
        res.json({ ok: true, id: resourceId, courseId: course.id, pinned });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Error publicando material docente.';
        res.status(500).json({ error: msg });
      }
    }
  );

  // 8b. NEXUS FACULTY — Pin / Unpin Course Resource or Announcement
  app.patch(
    '/api/faculty/resources/:courseId/:resourceId/pin',
    requireAuth,
    requireRoles('INSTRUCTOR', 'SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const courseId = String(req.params.courseId || '').trim();
        const resourceId = String(req.params.resourceId || '').trim();
        const pinned = Boolean(req.body?.pinned);
        if (!SAFE_ID_REGEX.test(courseId) || !SAFE_ID_REGEX.test(resourceId)) {
          res.status(400).json({ error: 'Identificadores inválidos.' });
          return;
        }
        if (rbac.role === 'INSTRUCTOR') {
          const assignment = await firestoreRestGet(
            `instructorAssignments/${rbac.uid}_${courseId}`,
            rbac.bearerToken
          );
          let hasAccess = Boolean(assignment && readFsString(assignment, 'status') === 'active');
          if (!hasAccess) {
            const userDoc = await firestoreRestGet(`users/${rbac.uid}`, rbac.bearerToken);
            const assignedCourses = readFsStringArray(userDoc, 'assignedCourses');
            hasAccess = assignedCourses.includes(courseId);
          }
          if (!hasAccess) {
            res.status(403).json({ error: 'No tienes una asignación docente activa para este curso.' });
            return;
          }
        }
        const writes: FirestoreCommitWrite[] = [
          {
            currentDocument: { exists: true },
            update: {
              name: firestoreDocName(`courses/${courseId}/resources/${resourceId}`),
              fields: { pinned: toFsBool(pinned) },
            },
            updateMask: { fieldPaths: ['pinned'] },
            updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
          },
        ];
        await firestoreRestCommit(writes, rbac.bearerToken);
        res.json({ ok: true, id: resourceId, pinned });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Error actualizando aviso fijado.';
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
  // Mount AULEVORA Sales, Persistent Payment Links & Verified Webhook routes
  const webhookPersistenceDeps = hasServiceAccountConfigured()
    ? {
        onWebhookGrantAccess: async (params: {
          paymentId: string;
          studentUid: string;
          studentEmail: string;
          courseId: string;
          courseCode: string;
          amountMxn: number;
          provider: string;
        }) => {
          const saToken = await getServiceAccountAccessToken();
          if (!saToken) {
            throw new Error('Cuenta de servicio no disponible para registrar pago.');
          }
          const saleDocId = `wh_${params.paymentId.slice(0, 120)}`;
          const existingSale = await firestoreRestGet(`salesRequests/${saleDocId}`, saToken);
          if (existingSale) {
            return { duplicate: true };
          }
          const course = getCourseById(params.courseId);
          if (!course) {
            throw new Error('Curso inválido en webhook.');
          }
          const userDoc = await firestoreRestGet(`users/${params.studentUid}`, saToken);
          if (!userDoc) {
            throw new Error('Cuenta de estudiante no registrada para el UID indicado en webhook.');
          }
          const registeredEmail = (readFsString(userDoc, 'email') || '').trim().toLowerCase();
          if (!registeredEmail || registeredEmail !== params.studentEmail.trim().toLowerCase()) {
            throw new Error('El correo del pago no coincide con la cuenta Google registrada.');
          }
          const studentName =
            readFsString(userDoc, 'displayName') || params.studentEmail.split('@')[0] || 'Estudiante';
          const existingAuth = await firestoreRestGet(
            `users/${params.studentUid}/authorizedCourses/${course.id}`,
            saToken
          );
          const authUpdateFields = {
            studentName: toFsString(studentName.slice(0, 120)),
            status: toFsString('active'),
            source: toFsString('manual_sale'),
            grantedBy: toFsString(`webhook:${params.provider}`),
            salesRequestId: toFsString(saleDocId),
            paymentReference: toFsString(params.paymentId.slice(0, 80)),
          };
          const authCreateFields = {
            studentUid: toFsString(params.studentUid),
            courseId: toFsString(course.id),
            courseCode: toFsString(course.code),
            courseTitle: toFsString(course.title.slice(0, 140)),
            schoolId: toFsString(course.schoolId),
            ...authUpdateFields,
          };
          const authUpdateMask = {
            fieldPaths: [
              'studentName',
              'status',
              'source',
              'grantedBy',
              'salesRequestId',
              'paymentReference',
            ],
          };
          const writes: FirestoreCommitWrite[] = [
            {
              currentDocument: { exists: false },
              update: {
                name: firestoreDocName(`salesRequests/${saleDocId}`),
                fields: {
                  studentName: toFsString(studentName.slice(0, 120)),
                  studentEmail: toFsString(params.studentEmail),
                  linkedStudentUid: toFsString(params.studentUid),
                  courseId: toFsString(course.id),
                  courseCode: toFsString(course.code),
                  courseTitle: toFsString(course.title.slice(0, 140)),
                  agreedPriceMxn: toFsNumber(Math.round(params.amountMxn)),
                  currency: toFsString('MXN'),
                  paymentMethod: toFsString('Tarjeta (enlace externo)'),
                  paymentReference: toFsString(params.paymentId.slice(0, 80)),
                  paymentStatus: toFsString('confirmed'),
                  accessStatus: toFsString('acceso_concedido'),
                  exemptionAuthorized: toFsBool(false),
                  notes: toFsString(`Confirmado automáticamente vía webhook (${params.provider})`),
                  createdBy: toFsString(`webhook:${params.provider}`),
                  reviewedBy: toFsString(`webhook:${params.provider}`),
                  grantedBy: toFsString(`webhook:${params.provider}`),
                },
              },
              updateTransforms: [
                { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
                { fieldPath: 'reviewedAt', setToServerValue: 'REQUEST_TIME' },
                { fieldPath: 'grantedAt', setToServerValue: 'REQUEST_TIME' },
                { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
              ],
            },
            existingAuth
              ? {
                  currentDocument: { exists: true },
                  update: {
                    name: firestoreDocName(`users/${params.studentUid}/authorizedCourses/${course.id}`),
                    fields: authUpdateFields,
                  },
                  updateMask: authUpdateMask,
                  updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
                }
              : {
                  currentDocument: { exists: false },
                  update: {
                    name: firestoreDocName(`users/${params.studentUid}/authorizedCourses/${course.id}`),
                    fields: authCreateFields,
                  },
                  updateTransforms: [
                    { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
                    { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
                  ],
                },
            existingAuth
              ? {
                  currentDocument: { exists: true },
                  update: {
                    name: firestoreDocName(`courses/${course.id}/authorizations/${params.studentUid}`),
                    fields: authUpdateFields,
                  },
                  updateMask: authUpdateMask,
                  updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
                }
              : {
                  currentDocument: { exists: false },
                  update: {
                    name: firestoreDocName(`courses/${course.id}/authorizations/${params.studentUid}`),
                    fields: authCreateFields,
                  },
                  updateTransforms: [
                    { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
                    { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
                  ],
                },
            makeAuditLogWrite({
              actorUid: 'system_webhook',
              actorEmail: `webhook@${params.provider.toLowerCase().replace(/[^a-z0-9]/g, '') || 'aulevora'}.internal`,
              action: 'SALES_ACCESS_GRANTED',
              targetCollection: 'salesRequests',
              targetId: saleDocId,
              summary: `Acceso automático por pago ${params.paymentId} ($${Math.round(params.amountMxn)} MXN) para ${params.studentEmail} en ${course.code}`,
            }),
          ];
          await firestoreRestCommit(writes, saToken);
          return { duplicate: false };
        },
        onWebhookRevokeAccess: async (params: {
          paymentId: string;
          studentUid: string;
          studentEmail: string;
          courseId: string;
          courseCode: string;
          reason: string;
          provider: string;
        }) => {
          const saToken = await getServiceAccountAccessToken();
          if (!saToken) {
            throw new Error('Cuenta de servicio no disponible para revocar pago.');
          }
          const saleDocId = `wh_${params.paymentId.slice(0, 120)}`;
          const existingAuth = await firestoreRestGet(
            `users/${params.studentUid}/authorizedCourses/${params.courseId}`,
            saToken
          );
          const writes: FirestoreCommitWrite[] = [];
          const existingSale = await firestoreRestGet(`salesRequests/${saleDocId}`, saToken);
          if (existingSale) {
            writes.push({
              currentDocument: { exists: true },
              update: {
                name: firestoreDocName(`salesRequests/${saleDocId}`),
                fields: {
                  paymentStatus: toFsString('refunded'),
                  accessStatus: toFsString('reembolso_registrado'),
                  revokedBy: toFsString(`webhook:${params.provider}`),
                  notes: toFsString(`Revocación automática por ${params.reason}`.slice(0, 600)),
                },
              },
              updateMask: { fieldPaths: ['paymentStatus', 'accessStatus', 'revokedBy', 'notes'] },
              updateTransforms: [
                { fieldPath: 'revokedAt', setToServerValue: 'REQUEST_TIME' },
                { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
              ],
            });
          }
          if (existingAuth) {
            writes.push(
              {
                currentDocument: { exists: true },
                update: {
                  name: firestoreDocName(`users/${params.studentUid}/authorizedCourses/${params.courseId}`),
                  fields: {
                    status: toFsString('revoked'),
                    grantedBy: toFsString(`webhook:${params.provider}`),
                  },
                },
                updateMask: { fieldPaths: ['status', 'grantedBy'] },
                updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
              },
              {
                currentDocument: { exists: true },
                update: {
                  name: firestoreDocName(`courses/${params.courseId}/authorizations/${params.studentUid}`),
                  fields: {
                    status: toFsString('revoked'),
                    grantedBy: toFsString(`webhook:${params.provider}`),
                  },
                },
                updateMask: { fieldPaths: ['status', 'grantedBy'] },
                updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
              }
            );
          }
          writes.push(
            makeAuditLogWrite({
              actorUid: 'system_webhook',
              actorEmail: `webhook@${params.provider.toLowerCase().replace(/[^a-z0-9]/g, '') || 'aulevora'}.internal`,
              action: 'SALES_ACCESS_REVOKED',
              targetCollection: 'salesRequests',
              targetId: saleDocId,
              summary: `Acceso revocado automáticamente (${params.reason}) para ${params.studentEmail} en ${params.courseCode}`,
            })
          );
          await firestoreRestCommit(writes, saToken);
        },
      }
    : {};

  registerSalesRoutes(app, webhookPersistenceDeps);
  // Mount Course Collection & Server Quiz Grading routes (strict per-course authorization)
  registerCollectionRoutes(app);
  // Mount Self-Paced Final Quiz, Automatic Institutional Certification & Folio Verification routes
  registerFinalCertificationRoutes(app);
  // Mount AULEVORA Smart Learning Labs hybrid feedback routes (rules + optional Gemini AI)
  registerSmartLabRoutes(app);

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
          `${turn.role === 'user' ? 'Usuario' : 'Asistente AULEVORA'}: ${turn.content}`
        )
        .join('\n');

      const promptInput = conversationContext
        ? `Historial reciente:\n${conversationContext}\n\nNueva consulta del usuario:\n${rawMessage}`
        : rawMessage;

      const interaction = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: `${systemInstruction}\n\n${promptInput}`,
      });

      const replyText =
        interaction.text?.trim() || buildExplicitDemoReply(rawMessage).reply;

      res.json({
        reply: replyText,
        mode: 'gemini',
        recommendedCourseIds: extractRecommendedCourseIds(replyText),
      });
    } catch (error) {
      const errMessage = error instanceof Error ? error.message : 'Error desconocido en Gemini API';
      console.error('[AULEVORA Assistant] Fallback to guided local reply:', errMessage);
      const fallback = buildExplicitDemoReply(
        typeof req.body?.message === 'string' ? req.body.message.trim() : ''
      );
      res.json({
        reply: fallback.reply,
        mode: 'demo',
        recommendedCourseIds: fallback.recommendedCourseIds,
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
        `[AULEVORA Server Error] requestId=${requestId} method=${req.method} path=${req.path} status=${status}`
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

  // Protect paid module presentation PDFs from unauthenticated direct static bypass;
  // authorized downloads are served via GET /api/collection/:code/presentation/:docKey
  app.use('/presentaciones', (_req, res) => {
    res.status(403).json({
      error:
        'Acceso restringido: descarga las presentaciones académicas PDF desde tu aula autorizada en AULEVORA.',
      code: 'PRESENTATION_AUTH_REQUIRED',
    });
  });

  // Protect raw course Markdown modules, answer keys, and internal operational files
  // from direct dev/static bypass; authorized students read via /api/collection/:code/doc/:docKey
  app.use(
    [
      '/docs',
      '/scripts',
      '/tests',
      '/firestore.rules',
      '/firebase-blueprint.json',
      '/security_spec.md',
      '/storage.rules',
    ],
    (_req, res) => {
      res.status(403).json({
        error:
          'Acceso restringido: el material académico oficial solo está disponible dentro de tu aula autorizada en AULEVORA.',
        code: 'DIRECT_RESOURCE_AUTH_REQUIRED',
      });
    }
  );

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

    app.get(['/', '/index.html', '/verificar', '/verificar/:folio'], async (req, res, next) => {
      try {
        const rawHtml = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);
        const hydrated = injectPublicBaseUrlIntoHtml(transformed, resolvePublicBaseUrl(req), {
          canonicalPath: req.path,
          noindex: false,
        });
        res.status(200).type('text/html; charset=utf-8').send(hydrated);
      } catch (err) {
        next(err);
      }
    });

    app.use(vite.middlewares);
  } else if (fs.existsSync(distPath)) {
    const prodIndexPath = path.join(distPath, 'index.html');
    const prodHtmlTemplate = fs.existsSync(prodIndexPath)
      ? fs.readFileSync(prodIndexPath, 'utf8')
      : '';
    const distAssetsDir = path.resolve(distPath, 'assets');
    const compressedAssetCache = new Map<string, { body: Buffer; contentType: string }>();
    const MAX_COMPRESSED_CACHE_ENTRIES = 120;

    const pickEncoding = (acceptEncodingHeader: string | string[] | undefined): 'br' | 'gzip' | null => {
      const raw = Array.isArray(acceptEncodingHeader)
        ? acceptEncodingHeader.join(',')
        : String(acceptEncodingHeader || '');
      const lower = raw.toLowerCase();
      if (lower.includes('br')) return 'br';
      if (lower.includes('gzip')) return 'gzip';
      return null;
    };

    const compressBuffer = (buf: Buffer, encoding: 'br' | 'gzip'): Buffer => {
      if (encoding === 'br') {
        return zlib.brotliCompressSync(buf, {
          params: {
            [zlib.constants.BROTLI_PARAM_QUALITY]: 4,
          },
        });
      }
      return zlib.gzipSync(buf, { level: 6 });
    };

    // Compress immutable hashed JS/CSS/SVG build assets with bounded in-memory cache
    app.get('/assets/:assetFile', (req, res, next) => {
      const encoding = pickEncoding(req.headers['accept-encoding']);
      if (!encoding) {
        next();
        return;
      }
      const assetFile = req.params.assetFile || '';
      if (!/^[a-zA-Z0-9._-]+\.(js|css|svg)$/.test(assetFile)) {
        next();
        return;
      }
      const resolvedFile = path.resolve(distAssetsDir, assetFile);
      if (!resolvedFile.startsWith(`${distAssetsDir}${path.sep}`) || !fs.existsSync(resolvedFile)) {
        next();
        return;
      }

      const contentType = assetFile.endsWith('.js')
        ? 'application/javascript; charset=utf-8'
        : assetFile.endsWith('.css')
        ? 'text/css; charset=utf-8'
        : 'image/svg+xml; charset=utf-8';
      const cacheKey = `${encoding}:${assetFile}`;
      let cached = compressedAssetCache.get(cacheKey);
      if (!cached) {
        const rawBuf = fs.readFileSync(resolvedFile);
        if (rawBuf.length < 1024) {
          next();
          return;
        }
        const compressed = compressBuffer(rawBuf, encoding);
        if (compressedAssetCache.size >= MAX_COMPRESSED_CACHE_ENTRIES) {
          const oldestKey = compressedAssetCache.keys().next().value;
          if (oldestKey) compressedAssetCache.delete(oldestKey);
        }
        cached = { body: compressed, contentType };
        compressedAssetCache.set(cacheKey, cached);
      }

      res.setHeader('Content-Type', cached.contentType);
      res.setHeader('Content-Encoding', encoding);
      res.setHeader('Vary', 'Accept-Encoding');
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      res.status(200).send(cached.body);
    });

    app.use(
      express.static(distPath, {
        index: false,
        maxAge: '7d',
        setHeaders(res, filePath) {
          if (filePath.includes(`${path.sep}assets${path.sep}`)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      })
    );
    app.get('*', (req, res) => {
      const normalizedPath = req.path.replace(/\/+$/, '') || '/';
      const isKnownEntry =
        normalizedPath === '/' ||
        normalizedPath === '/index.html' ||
        normalizedPath === '/verificar' ||
        normalizedPath.startsWith('/verificar/');
      const hydrated = prodHtmlTemplate
        ? injectPublicBaseUrlIntoHtml(prodHtmlTemplate, resolvePublicBaseUrl(req), {
            canonicalPath: isKnownEntry ? normalizedPath : '/',
            noindex: !isKnownEntry,
          })
        : '';
      res.setHeader('Cache-Control', 'no-cache');
      if (hydrated) {
        const statusCode = isKnownEntry ? 200 : 404;
        const encoding = pickEncoding(req.headers['accept-encoding']);
        const rawBuf = Buffer.from(hydrated, 'utf8');
        if (encoding && rawBuf.length >= 1024) {
          const compressed = compressBuffer(rawBuf, encoding);
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.setHeader('Content-Encoding', encoding);
          res.setHeader('Vary', 'Accept-Encoding');
          res.status(statusCode).send(compressed);
          return;
        }
        res.status(statusCode).type('text/html; charset=utf-8').send(hydrated);
        return;
      }
      res.status(isKnownEntry ? 200 : 404).sendFile(prodIndexPath);
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`AULEVORA — Academia Digital server running at http://0.0.0.0:${PORT}`);
  });

  const gracefulShutdown = (signal: string) => {
    console.log(`Received ${signal}. Closing AULEVORA server gracefully...`);
    server.close(() => {
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 10000).unref();
  };

  process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
  process.on('SIGINT', () => gracefulShutdown('SIGINT'));
}

void startServer();
