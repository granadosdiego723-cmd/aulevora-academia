import crypto from 'node:crypto';
import type { Express, RequestHandler } from 'express';
import { getCourseById } from '../data/academyData.ts';
import {
  firestoreDocName,
  firestoreRestCommit,
  firestoreRestDelete,
  firestoreRestGet,
  firestoreRestGetPublic,
  firestoreRestList,
  makeAuditLogWrite,
  readFsBool,
  readFsNumber,
  readFsString,
  requireAuth as defaultRequireAuth,
  requireRoles as defaultRequireRoles,
  toFsBool,
  toFsNumber,
  toFsString,
  type AuthenticatedRequest,
  type FirestoreCommitWrite,
  type FirestoreRestDocument,
  type FirestoreRestValue,
} from './firebaseAuthVerify.ts';
import type {
  SalesAccessStatus,
  SalesPaymentMethod,
  SalesPaymentStatus,
} from '../types/academy.ts';

const SAFE_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;
const VALID_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VALID_HTTPS_URL_REGEX = /^https:\/\/[^\s]+$/i;
const CARD_PAN_PATTERN = /\b(?:\d[ -]*?){13,19}\b/;

const ALLOWED_PAYMENT_METHODS: SalesPaymentMethod[] = [
  'Tarjeta (enlace externo)',
  'Transferencia bancaria',
  'Exención autorizada',
  'Otro',
];

const ALLOWED_PAYMENT_STATUSES: SalesPaymentStatus[] = [
  'pending',
  'in_review',
  'confirmed',
  'rejected',
  'refunded',
];

export interface SalesRouteDeps {
  requireAuth?: RequestHandler;
  requireSuperAdmin?: RequestHandler;
  firestoreGet?: (relativePath: string, bearerToken: string) => Promise<FirestoreRestDocument | null>;
  firestoreGetPublic?: (relativePath: string) => Promise<FirestoreRestDocument | null>;
  firestoreList?: (collectionPath: string, bearerToken: string) => Promise<FirestoreRestDocument[]>;
  firestoreCommit?: (writes: FirestoreCommitWrite[], bearerToken: string) => Promise<void>;
  firestoreDelete?: (relativePath: string, bearerToken: string) => Promise<void>;
  webhookSecret?: string;
  onWebhookGrantAccess?: (params: {
    paymentId: string;
    studentUid: string;
    studentEmail: string;
    courseId: string;
    courseCode: string;
    amountMxn: number;
    provider: string;
  }) => Promise<{ duplicate?: boolean } | void>;
  onWebhookRevokeAccess?: (params: {
    paymentId: string;
    studentUid: string;
    studentEmail: string;
    courseId: string;
    courseCode: string;
    reason: string;
    provider: string;
  }) => Promise<void>;
}

interface RuntimeCheckoutLink {
  courseId: string;
  courseCode: string;
  courseTitle: string;
  providerName: string;
  paymentUrl: string;
  priceMxn: number;
  acceptedMethods: string;
}

interface RuntimeGeneralPaymentLink {
  providerName: string;
  paymentUrl: string;
  priceMxn: number;
  currency: 'MXN';
  acceptedMethods: string;
  status: 'active' | 'paused';
  supportsDynamicMetadata: boolean;
  description: string;
  updatedBy?: string;
}

const GENERAL_PAYMENT_LINK_DOC_ID = 'general_default';
const GENERAL_PAYMENT_LINK_COURSE_CODE = 'ALL_AU_8';
const GENERAL_PAYMENT_LINK_STORE_KEY = '__GENERAL__';

function encodeGeneralNotes(supportsDynamicMetadata: boolean, description: string): string {
  const prefix = supportsDynamicMetadata ? '[STRATEGY:A]' : '[STRATEGY:B]';
  const cleanDesc = description.trim();
  return `${prefix} ${cleanDesc}`.trim().slice(0, 400);
}

function decodeGeneralNotes(rawNotes: string | undefined): {
  supportsDynamicMetadata: boolean;
  description: string;
} {
  const text = (rawNotes || '').trim();
  if (text.startsWith('[STRATEGY:A]')) {
    return { supportsDynamicMetadata: true, description: text.slice(12).trim() };
  }
  if (text.startsWith('[STRATEGY:B]')) {
    return { supportsDynamicMetadata: false, description: text.slice(12).trim() };
  }
  return { supportsDynamicMetadata: false, description: text };
}

function isBlockedSsrfHost(hostname: string): boolean {
  const host = hostname.trim().toLowerCase().replace(/^\[|\]$/g, '');
  if (!host) return true;
  if (
    host === 'localhost' ||
    host === '0.0.0.0' ||
    host === '::1' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    host.endsWith('.internal')
  ) {
    return true;
  }
  const ipv4 = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4) {
    const [a, b] = [Number(ipv4[1]), Number(ipv4[2])];
    if (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 100 && b >= 64 && b <= 127)
    ) {
      return true;
    }
  }
  return false;
}

function verifyWebhookSignature(
  headers: Record<string, string | string[] | undefined>,
  rawPayload: Buffer | string,
  secret: string
): { valid: boolean; reason?: string } {
  const payloadBuf = Buffer.isBuffer(rawPayload) ? rawPayload : Buffer.from(rawPayload, 'utf8');

  // 1. Custom AULEVORA HMAC-SHA256 header
  const aulevoraSig = String(headers['x-aulevora-signature'] || '').trim();
  if (aulevoraSig) {
    const expected = crypto.createHmac('sha256', secret).update(payloadBuf).digest('hex');
    const a = Buffer.from(aulevoraSig, 'utf8');
    const b = Buffer.from(expected, 'utf8');
    if (a.length === b.length && crypto.timingSafeEqual(a, b)) {
      return { valid: true };
    }
    return { valid: false, reason: 'INVALID_SIGNATURE' };
  }

  // 2. Stripe standard header (t=timestamp,v1=hex)
  const stripeSig = String(headers['stripe-signature'] || '').trim();
  if (stripeSig) {
    const parts = Object.fromEntries(
      stripeSig.split(',').map((kv) => {
        const [k, v] = kv.split('=');
        return [k?.trim(), v?.trim()];
      })
    );
    if (!parts.t || !parts.v1) {
      return { valid: false, reason: 'INVALID_SIGNATURE' };
    }
    const tsSec = Number(parts.t);
    const nowSec = Math.floor(Date.now() / 1000);
    if (!Number.isInteger(tsSec) || tsSec <= 0 || Math.abs(nowSec - tsSec) > 300) {
      return { valid: false, reason: 'EXPIRED_SIGNATURE' };
    }
    const signedPayload = `${parts.t}.${payloadBuf.toString('utf8')}`;
    const expected = crypto.createHmac('sha256', secret).update(signedPayload).digest('hex');
    const a = Buffer.from(parts.v1, 'utf8');
    const b = Buffer.from(expected, 'utf8');
    if (a.length === b.length && crypto.timingSafeEqual(a, b)) {
      return { valid: true };
    }
    return { valid: false, reason: 'INVALID_SIGNATURE' };
  }

  // 3. Mercado Pago standard header (ts=...,v1=...)
  const mpSig = String(headers['x-signature'] || '').trim();
  if (mpSig) {
    const parts = Object.fromEntries(
      mpSig.split(',').map((kv) => {
        const [k, v] = kv.split('=');
        return [k?.trim(), v?.trim()];
      })
    );
    if (!parts.v1) {
      return { valid: false, reason: 'INVALID_SIGNATURE' };
    }
    const expected = crypto.createHmac('sha256', secret).update(payloadBuf).digest('hex');
    const a = Buffer.from(parts.v1, 'utf8');
    const b = Buffer.from(expected, 'utf8');
    if (a.length === b.length && crypto.timingSafeEqual(a, b)) {
      return { valid: true };
    }
    return { valid: false, reason: 'INVALID_SIGNATURE' };
  }

  return { valid: false, reason: 'MISSING_SIGNATURE' };
}

function makeDocId(prefix: string): string {
  return `${prefix}_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
}

function normalizeEmail(raw: unknown): string {
  return typeof raw === 'string' ? raw.trim().toLowerCase() : '';
}

function mapPaymentToAccessStatus(
  paymentStatus: SalesPaymentStatus,
  currentAccessStatus: string | undefined
): SalesAccessStatus {
  if (paymentStatus === 'refunded') return 'reembolso_registrado';
  if (paymentStatus === 'in_review') return 'pago_en_revision';
  if (paymentStatus === 'confirmed') {
    if (currentAccessStatus === 'acceso_concedido') return 'acceso_concedido';
    return 'pago_confirmado';
  }
  if (paymentStatus === 'rejected') {
    if (currentAccessStatus === 'acceso_concedido' || currentAccessStatus === 'acceso_revocado') {
      return 'acceso_revocado';
    }
    return 'pago_pendiente';
  }
  return 'pago_pendiente';
}

export function registerSalesRoutes(app: Express, deps: SalesRouteDeps = {}): void {
  const requireAuth = deps.requireAuth ?? defaultRequireAuth;
  const requireSuperAdmin = deps.requireSuperAdmin ?? defaultRequireRoles('SUPER_ADMIN');
  const fsGet = deps.firestoreGet ?? firestoreRestGet;
  const fsGetPublic = deps.firestoreGetPublic ?? firestoreRestGetPublic;
  const fsList = deps.firestoreList ?? firestoreRestList;
  const fsCommit = deps.firestoreCommit ?? firestoreRestCommit;
  const fsDelete = deps.firestoreDelete ?? firestoreRestDelete;

  // Runtime store config cache hydrated from Firestore `paymentSettings/publicStore`
  let runtimeWhatsAppNumber = (
    process.env.WHATSAPP_NUMBER ||
    process.env.VITE_WHATSAPP_NUMBER ||
    '522204698077'
  ).replace(/\D+/g, '');
  const runtimeCheckoutLinks = new Map<string, RuntimeCheckoutLink>();
  let runtimeGeneralPaymentLink: RuntimeGeneralPaymentLink | null = null;
  const processedWebhookIds = new Set<string>();
  let lastHydratedAtMs = 0;
  const STORE_CACHE_TTL_MS = 60_000;

  function serializeRuntimeCheckoutLinks(): string {
    const out: Record<string, unknown> = {};
    for (const [code, item] of runtimeCheckoutLinks.entries()) {
      out[code] = item;
    }
    if (runtimeGeneralPaymentLink && runtimeGeneralPaymentLink.status === 'active') {
      out[GENERAL_PAYMENT_LINK_STORE_KEY] = {
        providerName: runtimeGeneralPaymentLink.providerName,
        paymentUrl: runtimeGeneralPaymentLink.paymentUrl,
        priceMxn: runtimeGeneralPaymentLink.priceMxn,
        currency: 'MXN',
        acceptedMethods: runtimeGeneralPaymentLink.acceptedMethods,
        supportsDynamicMetadata: runtimeGeneralPaymentLink.supportsDynamicMetadata,
        description: runtimeGeneralPaymentLink.description,
      };
    }
    return JSON.stringify(out).slice(0, 16000);
  }

  function applyPublicStoreDoc(doc: FirestoreRestDocument | null): void {
    if (!doc) return;
    const savedWa = readFsString(doc, 'whatsappNumber');
    if (savedWa !== undefined && /^[0-9]{10,18}$/.test(savedWa)) {
      runtimeWhatsAppNumber = savedWa;
    }
    const rawLinksJson = readFsString(doc, 'checkoutLinksJson');
    if (rawLinksJson) {
      try {
        const parsed = JSON.parse(rawLinksJson) as Record<string, Record<string, unknown>>;
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          runtimeCheckoutLinks.clear();
          runtimeGeneralPaymentLink = null;
          for (const [code, entry] of Object.entries(parsed)) {
            if (!entry || typeof entry.paymentUrl !== 'string' || !VALID_HTTPS_URL_REGEX.test(entry.paymentUrl)) {
              continue;
            }
            if (code === GENERAL_PAYMENT_LINK_STORE_KEY) {
              runtimeGeneralPaymentLink = {
                providerName: String(entry.providerName || ''),
                paymentUrl: String(entry.paymentUrl),
                priceMxn: Number(entry.priceMxn) || 250,
                currency: 'MXN',
                acceptedMethods: String(entry.acceptedMethods || 'Tarjeta y Transferencia'),
                status: 'active',
                supportsDynamicMetadata: Boolean(entry.supportsDynamicMetadata),
                description: String(entry.description || ''),
              };
              continue;
            }
            if (typeof entry.courseCode === 'string' && entry.courseCode !== GENERAL_PAYMENT_LINK_COURSE_CODE) {
              runtimeCheckoutLinks.set(code, {
                courseId: String(entry.courseId || ''),
                courseCode: String(entry.courseCode || code),
                courseTitle: String(entry.courseTitle || ''),
                providerName: String(entry.providerName || ''),
                paymentUrl: String(entry.paymentUrl),
                priceMxn: Number(entry.priceMxn) || 250,
                acceptedMethods: String(entry.acceptedMethods || 'Tarjeta y Transferencia'),
              });
            }
          }
        }
      } catch {
        // Keep current cache if stored JSON is malformed
      }
    }
  }

  async function hydratePublicStoreFromFirestore(force = false): Promise<void> {
    const now = Date.now();
    if (!force && lastHydratedAtMs > 0 && now - lastHydratedAtMs < STORE_CACHE_TTL_MS) {
      return;
    }
    try {
      const doc = await fsGetPublic('paymentSettings/publicStore');
      applyPublicStoreDoc(doc);
      lastHydratedAtMs = now;
    } catch {
      // Non-fatal in offline/test contexts: retain existing runtime cache
    }
  }

  async function rebuildPublicStoreFromAdminLinks(
    bearerToken: string,
    override?: {
      upsert?: RuntimeCheckoutLink & { active: boolean };
      upsertGeneral?: RuntimeGeneralPaymentLink | null;
      deleteCourseCode?: string;
      skipId?: string;
    }
  ): Promise<void> {
    try {
      const docs = await fsList('paymentLinks', bearerToken);
      const rebuilt = new Map<string, RuntimeCheckoutLink>();
      let foundGeneral: RuntimeGeneralPaymentLink | null = null;
      for (const doc of docs) {
        const docId = (doc.name || '').split('/').pop() || '';
        if (override?.skipId && docId === override.skipId) continue;
        const st = readFsString(doc, 'status');
        const cCode = readFsString(doc, 'courseCode');
        const pUrl = readFsString(doc, 'paymentUrl');
        if (!pUrl || !VALID_HTTPS_URL_REGEX.test(pUrl)) continue;
        if (docId === GENERAL_PAYMENT_LINK_DOC_ID || cCode === GENERAL_PAYMENT_LINK_COURSE_CODE) {
          const decoded = decodeGeneralNotes(readFsString(doc, 'notes'));
          foundGeneral = {
            providerName: readFsString(doc, 'providerName') || '',
            paymentUrl: pUrl,
            priceMxn: readFsNumber(doc, 'priceMxn') ?? 250,
            currency: 'MXN',
            acceptedMethods: readFsString(doc, 'acceptedMethods') || 'Tarjeta y Transferencia',
            status: st === 'paused' ? 'paused' : 'active',
            supportsDynamicMetadata: decoded.supportsDynamicMetadata,
            description: decoded.description,
            updatedBy: readFsString(doc, 'updatedBy') || '',
          };
          continue;
        }
        if (st !== 'active' || !cCode) continue;
        rebuilt.set(cCode, {
          courseId: readFsString(doc, 'courseId') || '',
          courseCode: cCode,
          courseTitle: readFsString(doc, 'courseTitle') || '',
          providerName: readFsString(doc, 'providerName') || '',
          paymentUrl: pUrl,
          priceMxn: readFsNumber(doc, 'priceMxn') ?? 250,
          acceptedMethods: readFsString(doc, 'acceptedMethods') || 'Tarjeta y Transferencia',
        });
      }
      runtimeCheckoutLinks.clear();
      for (const [k, v] of rebuilt.entries()) {
        runtimeCheckoutLinks.set(k, v);
      }
      if (foundGeneral !== null || override?.upsertGeneral === undefined) {
        runtimeGeneralPaymentLink = foundGeneral;
      }
    } catch {
      // In unit tests with mocked fsList/no network, apply incremental mutation to runtime caches
      if (override?.deleteCourseCode) {
        if (override.deleteCourseCode === GENERAL_PAYMENT_LINK_COURSE_CODE) {
          runtimeGeneralPaymentLink = null;
        } else {
          runtimeCheckoutLinks.delete(override.deleteCourseCode);
        }
      }
    }
    if (override?.upsert) {
      if (override.upsert.active) {
        const { active: _active, ...item } = override.upsert;
        runtimeCheckoutLinks.set(item.courseCode, item);
      } else {
        runtimeCheckoutLinks.delete(override.upsert.courseCode);
      }
    }
    if (override && 'upsertGeneral' in override) {
      runtimeGeneralPaymentLink = override.upsertGeneral ?? null;
    }
  }

  function makePublicStoreWrite(actorEmail: string): FirestoreCommitWrite {
    return {
      update: {
        name: firestoreDocName('paymentSettings/publicStore'),
        fields: {
          whatsappNumber: toFsString(runtimeWhatsAppNumber),
          checkoutLinksJson: toFsString(serializeRuntimeCheckoutLinks()),
          updatedBy: toFsString(actorEmail.slice(0, 160)),
        },
      },
      updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
    };
  }

  // Public read-only store config (WhatsApp + active individual links + active general link)
  app.get('/api/store/config', async (_req, res) => {
    await hydratePublicStoreFromFirestore(false);
    const checkoutLinks: Record<string, RuntimeCheckoutLink> = {};
    for (const [code, item] of runtimeCheckoutLinks.entries()) {
      checkoutLinks[code] = item;
    }
    const activeGeneral =
      runtimeGeneralPaymentLink && runtimeGeneralPaymentLink.status === 'active'
        ? {
            providerName: runtimeGeneralPaymentLink.providerName,
            paymentUrl: runtimeGeneralPaymentLink.paymentUrl,
            priceMxn: runtimeGeneralPaymentLink.priceMxn,
            currency: 'MXN' as const,
            acceptedMethods: runtimeGeneralPaymentLink.acceptedMethods,
            supportsDynamicMetadata: runtimeGeneralPaymentLink.supportsDynamicMetadata,
            description: runtimeGeneralPaymentLink.description,
          }
        : null;
    res.json({
      whatsappNumber: runtimeWhatsAppNumber,
      checkoutLinks,
      generalPaymentLink: activeGeneral,
    });
  });

  // Admin: read general payment link config (including paused state)
  app.get(
    '/api/admin/general-payment-link',
    requireAuth,
    requireSuperAdmin,
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const doc = await fsGet(`paymentLinks/${GENERAL_PAYMENT_LINK_DOC_ID}`, rbac.bearerToken);
        if (doc) {
          const pUrl = readFsString(doc, 'paymentUrl') || '';
          const decoded = decodeGeneralNotes(readFsString(doc, 'notes'));
          runtimeGeneralPaymentLink = {
            providerName: readFsString(doc, 'providerName') || '',
            paymentUrl: pUrl,
            priceMxn: readFsNumber(doc, 'priceMxn') ?? 250,
            currency: 'MXN',
            acceptedMethods: readFsString(doc, 'acceptedMethods') || 'Tarjeta y Transferencia',
            status: readFsString(doc, 'status') === 'paused' ? 'paused' : 'active',
            supportsDynamicMetadata: decoded.supportsDynamicMetadata,
            description: decoded.description,
            updatedBy: readFsString(doc, 'updatedBy') || '',
          };
        }
        res.json({ generalPaymentLink: runtimeGeneralPaymentLink });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'No se pudo cargar el enlace general.';
        res.status(500).json({ error: msg });
      }
    }
  );

  // Admin: create / update / pause / activate centralized General Payment Link (SUPER_ADMIN exclusive)
  app.put(
    '/api/admin/general-payment-link',
    requireAuth,
    requireSuperAdmin,
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const providerName =
          typeof req.body?.providerName === 'string' ? req.body.providerName.trim().slice(0, 80) : '';
        const paymentUrl =
          typeof req.body?.paymentUrl === 'string' ? req.body.paymentUrl.trim().slice(0, 500) : '';
        const priceMxn = Number(req.body?.priceMxn ?? 250);
        const acceptedMethods =
          typeof req.body?.acceptedMethods === 'string'
            ? req.body.acceptedMethods.trim().slice(0, 120)
            : 'Tarjeta y Transferencia';
        const status = req.body?.status === 'paused' ? 'paused' : 'active';
        const supportsDynamicMetadata = Boolean(req.body?.supportsDynamicMetadata);
        const description =
          typeof req.body?.description === 'string' ? req.body.description.trim().slice(0, 360) : '';

        if (providerName.length < 2) {
          res.status(400).json({
            error: 'Indica el nombre del proveedor del enlace general (ej. Mercado Pago, Stripe, Clip).',
          });
          return;
        }
        if (!VALID_HTTPS_URL_REGEX.test(paymentUrl)) {
          res.status(400).json({
            error: 'La URL general de pago debe iniciar con https:// y no contener espacios.',
          });
          return;
        }
        let parsedUrl: URL;
        try {
          parsedUrl = new URL(paymentUrl);
        } catch {
          res.status(400).json({ error: 'La URL general de pago no tiene un formato válido.' });
          return;
        }
        if (parsedUrl.protocol !== 'https:' || isBlockedSsrfHost(parsedUrl.hostname)) {
          res.status(400).json({ error: 'La URL general de pago debe apuntar a un dominio HTTPS público.' });
          return;
        }
        if (!Number.isFinite(priceMxn) || priceMxn < 0 || priceMxn > 100000) {
          res.status(400).json({ error: 'El importe esperado en MXN debe ser un número válido.' });
          return;
        }
        if (acceptedMethods.length < 2) {
          res.status(400).json({ error: 'Indica los métodos de pago aceptados.' });
          return;
        }
        if (CARD_PAN_PATTERN.test(description) || /\bcvv\b|\bcvc\b/i.test(description)) {
          res.status(400).json({
            error: 'No guardes números de tarjeta ni códigos CVV en la descripción interna.',
          });
          return;
        }

        const existing = await fsGet(`paymentLinks/${GENERAL_PAYMENT_LINK_DOC_ID}`, rbac.bearerToken);
        const encodedNotes = encodeGeneralNotes(supportsDynamicMetadata, description);
        const fields = {
          providerName: toFsString(providerName),
          paymentUrl: toFsString(paymentUrl),
          courseId: toFsString(GENERAL_PAYMENT_LINK_DOC_ID),
          courseCode: toFsString(GENERAL_PAYMENT_LINK_COURSE_CODE),
          courseTitle: toFsString('Enlace General de Pago (11 programas AU)'),
          priceMxn: toFsNumber(Math.round(priceMxn)),
          acceptedMethods: toFsString(acceptedMethods),
          status: toFsString(status),
          notes: toFsString(encodedNotes),
          updatedBy: toFsString(rbac.email),
        };

        const generalRecord: RuntimeGeneralPaymentLink = {
          providerName,
          paymentUrl,
          priceMxn: Math.round(priceMxn),
          currency: 'MXN',
          acceptedMethods,
          status,
          supportsDynamicMetadata,
          description,
          updatedBy: rbac.email,
        };

        await rebuildPublicStoreFromAdminLinks(rbac.bearerToken, {
          skipId: GENERAL_PAYMENT_LINK_DOC_ID,
          upsertGeneral: generalRecord,
        });

        const writes: FirestoreCommitWrite[] = [
          existing
            ? {
                currentDocument: { exists: true },
                update: { name: firestoreDocName(`paymentLinks/${GENERAL_PAYMENT_LINK_DOC_ID}`), fields },
                updateMask: {
                  fieldPaths: [
                    'providerName',
                    'paymentUrl',
                    'courseId',
                    'courseCode',
                    'courseTitle',
                    'priceMxn',
                    'acceptedMethods',
                    'status',
                    'notes',
                    'updatedBy',
                  ],
                },
                updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
              }
            : {
                currentDocument: { exists: false },
                update: { name: firestoreDocName(`paymentLinks/${GENERAL_PAYMENT_LINK_DOC_ID}`), fields },
                updateTransforms: [
                  { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
                  { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
                ],
              },
          makePublicStoreWrite(rbac.email),
          makeAuditLogWrite({
            actorUid: rbac.uid,
            actorEmail: rbac.email,
            action: 'PAYMENT_LINK_SAVED',
            targetCollection: 'paymentLinks',
            targetId: GENERAL_PAYMENT_LINK_DOC_ID,
            summary: `Enlace general de pago ${status} (${providerName}, estrategia ${supportsDynamicMetadata ? 'A-metadatos' : 'B-conciliacion-manual'}) — $${Math.round(priceMxn)} MXN`,
          }),
        ];

        await fsCommit(writes, rbac.bearerToken);
        lastHydratedAtMs = Date.now();
        res.json({ ok: true, generalPaymentLink: generalRecord });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'No se pudo guardar el enlace general de pago.';
        res.status(500).json({ error: msg });
      }
    }
  );

  // Admin: update official WhatsApp number (SUPER_ADMIN exclusive, persisted to Firestore + audited)
  app.put(
    '/api/admin/store-config',
    requireAuth,
    requireSuperAdmin,
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const rawNumber = typeof req.body?.whatsappNumber === 'string' ? req.body.whatsappNumber : '';
        const digits = rawNumber.replace(/\D+/g, '').slice(0, 18);
        if (digits.length > 0 && digits.length < 10) {
          res.status(400).json({
            error: 'El número de WhatsApp debe incluir lada internacional (mínimo 10 dígitos, ej. 522204698077).',
          });
          return;
        }
        await hydratePublicStoreFromFirestore(false);
        runtimeWhatsAppNumber = digits || '522204698077';
        await fsCommit(
          [
            makePublicStoreWrite(rbac.email),
            makeAuditLogWrite({
              actorUid: rbac.uid,
              actorEmail: rbac.email,
              action: 'SETTINGS_UPDATED',
              targetCollection: 'paymentSettings',
              targetId: 'publicStore',
              summary: `WhatsApp oficial actualizado a +${runtimeWhatsAppNumber}`,
            }),
          ],
          rbac.bearerToken
        );
        lastHydratedAtMs = Date.now();
        res.json({ ok: true, whatsappNumber: runtimeWhatsAppNumber });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'No se pudo actualizar la configuración.';
        res.status(500).json({ error: msg });
      }
    }
  );

  // Admin: verify reachability of an external https:// payment link (SSRF-protected)
  app.post(
    '/api/admin/payment-links/check-url',
    requireAuth,
    requireSuperAdmin,
    async (req: AuthenticatedRequest, res) => {
      try {
        const rawUrl = typeof req.body?.url === 'string' ? req.body.url.trim().slice(0, 500) : '';
        if (!VALID_HTTPS_URL_REGEX.test(rawUrl)) {
          res.status(400).json({ error: 'Proporciona una URL válida que inicie con https://.' });
          return;
        }
        let parsed: URL;
        try {
          parsed = new URL(rawUrl);
        } catch {
          res.status(400).json({ error: 'La URL no tiene un formato válido.' });
          return;
        }
        if (parsed.protocol !== 'https:' || isBlockedSsrfHost(parsed.hostname)) {
          res.status(400).json({
            error: 'Solo se permiten destinos HTTPS públicos externos.',
          });
          return;
        }

        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);
        try {
          let probe = await fetch(parsed.toString(), {
            method: 'HEAD',
            redirect: 'manual',
            signal: controller.signal,
            headers: { 'User-Agent': 'AULEVORA-LinkVerifier/1.0' },
          });
          if (probe.status === 405 || probe.status === 501) {
            probe = await fetch(parsed.toString(), {
              method: 'GET',
              redirect: 'manual',
              signal: controller.signal,
              headers: { 'User-Agent': 'AULEVORA-LinkVerifier/1.0' },
            });
          }
          const reachable = probe.status >= 200 && probe.status < 400;
          res.json({
            ok: true,
            reachable,
            statusCode: probe.status,
            checkedAt: new Date().toISOString(),
          });
        } catch {
          res.json({
            ok: true,
            reachable: false,
            statusCode: 0,
            checkedAt: new Date().toISOString(),
          });
        } finally {
          clearTimeout(timeout);
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'No se pudo comprobar la URL.';
        res.status(500).json({ error: msg });
      }
    }
  );

  // Secure Payment Webhook (raw-body HMAC/Stripe/Mercado Pago verified + persistent idempotency + refund revocation)
  app.post('/api/webhooks/payments', async (req, res) => {
    try {
      const secret = deps.webhookSecret ?? process.env.PAYMENT_WEBHOOK_SECRET ?? '';
      if (!secret || secret.length < 16) {
        res.status(503).json({
          error:
            'Webhook de pagos no configurado en este entorno. Define PAYMENT_WEBHOOK_SECRET para habilitar confirmaciones automáticas.',
          code: 'WEBHOOK_NOT_CONFIGURED',
        });
        return;
      }

      const rawBody =
        (req as unknown as { rawBody?: Buffer }).rawBody ??
        Buffer.from(JSON.stringify(req.body ?? {}), 'utf8');
      const sigResult = verifyWebhookSignature(req.headers, rawBody, secret);
      if (!sigResult.valid) {
        res.status(401).json({
          error:
            sigResult.reason === 'MISSING_SIGNATURE'
              ? 'Firma de webhook ausente.'
              : 'Firma de webhook inválida.',
          code: sigResult.reason || 'INVALID_SIGNATURE',
        });
        return;
      }

      const paymentId = typeof req.body?.paymentId === 'string' ? req.body.paymentId.trim() : '';
      const status = typeof req.body?.status === 'string' ? req.body.status.trim().toLowerCase() : '';
      const currency = typeof req.body?.currency === 'string' ? req.body.currency.trim().toUpperCase() : '';
      const amountMxn = Number(req.body?.amountMxn ?? 0);
      const studentUid = typeof req.body?.studentUid === 'string' ? req.body.studentUid.trim() : '';
      const studentEmail = normalizeEmail(req.body?.studentEmail);
      const courseId = typeof req.body?.courseId === 'string' ? req.body.courseId.trim() : '';
      const provider = typeof req.body?.provider === 'string' ? req.body.provider.trim().slice(0, 60) : 'external';

      if (!SAFE_ID_REGEX.test(paymentId)) {
        res.status(400).json({ error: 'Identificador de pago inválido.' });
        return;
      }

      // Refund / chargeback handling: revoke active course access while preserving historical progress
      if (status === 'refunded' || status === 'chargeback' || status === 'cancelled') {
        const course = getCourseById(courseId);
        if (!course || !SAFE_ID_REGEX.test(studentUid) || !VALID_EMAIL_REGEX.test(studentEmail)) {
          res.status(400).json({ error: 'Datos de curso o identidad de estudiante inválidos.' });
          return;
        }
        if (!deps.onWebhookRevokeAccess) {
          res.status(503).json({
            error:
              'Persistencia de revocación por reembolso no configurada (define FIREBASE_SERVICE_ACCOUNT_JSON).',
            code: 'WEBHOOK_PERSISTENCE_UNCONFIGURED',
          });
          return;
        }
        await deps.onWebhookRevokeAccess({
          paymentId,
          studentUid,
          studentEmail,
          courseId: course.id,
          courseCode: course.code,
          reason: `Evento externo: ${status}`,
          provider,
        });
        res.status(200).json({
          ok: true,
          revoked: true,
          status,
          paymentId,
          studentUid,
          courseCode: course.code,
        });
        return;
      }

      // Fast-path idempotency guard (backed by persistent Firestore idempotency in onWebhookGrantAccess)
      if (processedWebhookIds.has(paymentId)) {
        res.status(200).json({ ok: true, duplicate: true, paymentId });
        return;
      }

      if (status !== 'approved' && status !== 'paid') {
        res.status(200).json({
          ok: true,
          granted: false,
          status,
          message: 'El pago no está aprobado; no se concede acceso.',
        });
        return;
      }

      if (currency !== 'MXN' || !Number.isFinite(amountMxn) || amountMxn < 250) {
        res.status(400).json({ error: 'Moneda o importe inválido (requiere >= $250 MXN).' });
        return;
      }

      const course = getCourseById(courseId);
      if (!course || !SAFE_ID_REGEX.test(studentUid) || !VALID_EMAIL_REGEX.test(studentEmail)) {
        res.status(400).json({ error: 'Datos de curso o identidad de estudiante inválidos.' });
        return;
      }

      // NEVER return granted: true without an active persistence handler
      if (!deps.onWebhookGrantAccess) {
        res.status(503).json({
          error:
            'Persistencia automática de webhook no configurada (define FIREBASE_SERVICE_ACCOUNT_JSON para registrar ventas y conceder accesos automáticamente).',
          code: 'WEBHOOK_PERSISTENCE_UNCONFIGURED',
        });
        return;
      }

      const grantOutcome = await deps.onWebhookGrantAccess({
        paymentId,
        studentUid,
        studentEmail,
        courseId: course.id,
        courseCode: course.code,
        amountMxn,
        provider,
      });

      if (processedWebhookIds.size >= 5000) {
        const oldestKey = processedWebhookIds.values().next().value;
        if (oldestKey !== undefined) {
          processedWebhookIds.delete(oldestKey);
        }
      }
      processedWebhookIds.add(paymentId);
      if (grantOutcome && grantOutcome.duplicate) {
        res.status(200).json({ ok: true, duplicate: true, paymentId });
        return;
      }

      res.status(200).json({
        ok: true,
        granted: true,
        duplicate: false,
        paymentId,
        studentUid,
        courseCode: course.code,
      });
    } catch {
      res.status(500).json({ error: 'Error procesando webhook de pago.' });
    }
  });

  // =========================================================================
  // 1. ENLACES DE PAGO EXTERNOS (SUPER_ADMIN exclusive)
  // =========================================================================
  app.post(
    '/api/admin/payment-links',
    requireAuth,
    requireSuperAdmin,
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const idRaw = typeof req.body?.id === 'string' ? req.body.id.trim() : '';
        const providerName =
          typeof req.body?.providerName === 'string' ? req.body.providerName.trim().slice(0, 80) : '';
        const paymentUrl =
          typeof req.body?.paymentUrl === 'string' ? req.body.paymentUrl.trim().slice(0, 500) : '';
        const courseId =
          typeof req.body?.courseId === 'string' ? req.body.courseId.trim() : '';
        const priceMxn = Number(req.body?.priceMxn ?? 250);
        const acceptedMethods =
          typeof req.body?.acceptedMethods === 'string'
            ? req.body.acceptedMethods.trim().slice(0, 120)
            : 'Tarjeta y Transferencia';
        const status = req.body?.status === 'paused' ? 'paused' : 'active';
        const notes =
          typeof req.body?.notes === 'string' ? req.body.notes.trim().slice(0, 400) : '';

        if (providerName.length < 2) {
          res.status(400).json({ error: 'Indica el nombre del proveedor de pago (ej. Mercado Pago, Stripe, Clip).' });
          return;
        }
        if (!VALID_HTTPS_URL_REGEX.test(paymentUrl)) {
          res.status(400).json({ error: 'El enlace de pago debe iniciar con https:// y no contener espacios.' });
          return;
        }
        let parsedUrl: URL;
        try {
          parsedUrl = new URL(paymentUrl);
        } catch {
          res.status(400).json({ error: 'El enlace de pago no tiene un formato de URL válido.' });
          return;
        }
        if (parsedUrl.protocol !== 'https:' || isBlockedSsrfHost(parsedUrl.hostname)) {
          res.status(400).json({ error: 'El enlace de pago debe apuntar a un dominio HTTPS público.' });
          return;
        }
        const course = getCourseById(courseId);
        if (!course) {
          res.status(400).json({ error: 'Selecciona un programa válido del catálogo activo.' });
          return;
        }
        if (!Number.isFinite(priceMxn) || priceMxn < 0 || priceMxn > 100000) {
          res.status(400).json({ error: 'El precio en MXN debe ser un número válido entre 0 y 100,000.' });
          return;
        }
        if (acceptedMethods.length < 2) {
          res.status(400).json({ error: 'Indica los métodos de pago admitidos.' });
          return;
        }
        if (CARD_PAN_PATTERN.test(notes) || /\bcvv\b|\bcvc\b/i.test(notes)) {
          res.status(400).json({
            error: 'No guardes números de tarjeta ni códigos CVV en las observaciones.',
          });
          return;
        }
        if (idRaw === GENERAL_PAYMENT_LINK_DOC_ID) {
          res.status(400).json({
            error: 'Usa el endpoint dedicado para gestionar el enlace general de pago.',
          });
          return;
        }

        const isUpdate = Boolean(idRaw && SAFE_ID_REGEX.test(idRaw));
        const linkId = isUpdate ? idRaw : makeDocId('plink');
        const existing = isUpdate ? await fsGet(`paymentLinks/${linkId}`, rbac.bearerToken) : null;

        const fields = {
          providerName: toFsString(providerName),
          paymentUrl: toFsString(paymentUrl),
          courseId: toFsString(course.id),
          courseCode: toFsString(course.code),
          courseTitle: toFsString(course.title.slice(0, 140)),
          priceMxn: toFsNumber(Math.round(priceMxn)),
          acceptedMethods: toFsString(acceptedMethods),
          status: toFsString(status),
          notes: toFsString(notes),
          updatedBy: toFsString(rbac.email),
        };

        const writes: FirestoreCommitWrite[] = [
          existing
            ? {
                currentDocument: { exists: true },
                update: { name: firestoreDocName(`paymentLinks/${linkId}`), fields },
                updateMask: {
                  fieldPaths: [
                    'providerName',
                    'paymentUrl',
                    'courseId',
                    'courseCode',
                    'courseTitle',
                    'priceMxn',
                    'acceptedMethods',
                    'status',
                    'notes',
                    'updatedBy',
                  ],
                },
                updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
              }
            : {
                currentDocument: { exists: false },
                update: { name: firestoreDocName(`paymentLinks/${linkId}`), fields },
                updateTransforms: [
                  { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
                  { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
                ],
              },
          makeAuditLogWrite({
            actorUid: rbac.uid,
            actorEmail: rbac.email,
            action: 'PAYMENT_LINK_SAVED',
            targetCollection: 'paymentLinks',
            targetId: linkId,
            summary: `Enlace de pago ${status} (${providerName}) para ${course.code} — $${Math.round(priceMxn)} MXN`,
          }),
        ];

        await rebuildPublicStoreFromAdminLinks(rbac.bearerToken, {
          skipId: linkId,
          upsert: {
            courseId: course.id,
            courseCode: course.code,
            courseTitle: course.title,
            providerName,
            paymentUrl,
            priceMxn: Math.round(priceMxn),
            acceptedMethods,
            active: status === 'active',
          },
        });
        writes.push(makePublicStoreWrite(rbac.email));

        await fsCommit(writes, rbac.bearerToken);
        lastHydratedAtMs = Date.now();
        res.json({ ok: true, id: linkId, courseCode: course.code, status });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'No se pudo guardar el enlace de pago.';
        res.status(500).json({ error: msg });
      }
    }
  );

  app.delete(
    '/api/admin/payment-links/:linkId',
    requireAuth,
    requireSuperAdmin,
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const linkId = String(req.params.linkId || '').trim();
        if (!SAFE_ID_REGEX.test(linkId)) {
          res.status(400).json({ error: 'Identificador de enlace inválido.' });
          return;
        }
        const existing = await fsGet(`paymentLinks/${linkId}`, rbac.bearerToken);
        const existingCourseCode = readFsString(existing, 'courseCode');

        await fsDelete(`paymentLinks/${linkId}`, rbac.bearerToken);
        await rebuildPublicStoreFromAdminLinks(rbac.bearerToken, {
          skipId: linkId,
          deleteCourseCode: existingCourseCode,
        });
        await fsCommit(
          [
            makePublicStoreWrite(rbac.email),
            makeAuditLogWrite({
              actorUid: rbac.uid,
              actorEmail: rbac.email,
              action: 'PAYMENT_LINK_DELETED',
              targetCollection: 'paymentLinks',
              targetId: linkId,
              summary: `Enlace de pago eliminado (${linkId}${existingCourseCode ? ` — ${existingCourseCode}` : ''})`,
            }),
          ],
          rbac.bearerToken
        );
        lastHydratedAtMs = Date.now();
        res.json({ ok: true, id: linkId });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'No se pudo eliminar el enlace de pago.';
        res.status(500).json({ error: msg });
      }
    }
  );

  // =========================================================================
  // 2. INSTRUCCIONES DE TRANSFERENCIA (Configuradas manualmente por Admin)
  // =========================================================================
  app.put(
    '/api/admin/transfer-instructions',
    requireAuth,
    requireSuperAdmin,
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const enabled = Boolean(req.body?.enabled);
        const beneficiaryLabel =
          typeof req.body?.beneficiaryLabel === 'string'
            ? req.body.beneficiaryLabel.trim().slice(0, 140)
            : '';
        const bankName =
          typeof req.body?.bankName === 'string' ? req.body.bankName.trim().slice(0, 100) : '';
        const clabeOrAccount =
          typeof req.body?.clabeOrAccount === 'string'
            ? req.body.clabeOrAccount.trim().slice(0, 80)
            : '';
        const contactChannel =
          typeof req.body?.contactChannel === 'string'
            ? req.body.contactChannel.trim().slice(0, 160)
            : '';
        const instructions =
          typeof req.body?.instructions === 'string'
            ? req.body.instructions.trim().slice(0, 1200)
            : '';

        // Guard against accidentally storing CVV/card credentials in free-text instructions
        if (/\bcvv\b|\bcvc\b|\bnip\b/i.test(instructions)) {
          res.status(400).json({
            error: 'Por seguridad, nunca almacenes códigos CVV, CVC ni credenciales bancarias.',
          });
          return;
        }

        const writes: FirestoreCommitWrite[] = [
          {
            update: {
              name: firestoreDocName('paymentSettings/transferInstructions'),
              fields: {
                enabled: toFsBool(enabled),
                beneficiaryLabel: toFsString(beneficiaryLabel),
                bankName: toFsString(bankName),
                clabeOrAccount: toFsString(clabeOrAccount),
                contactChannel: toFsString(contactChannel),
                instructions: toFsString(instructions),
                updatedBy: toFsString(rbac.email),
              },
            },
            updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
          },
          makeAuditLogWrite({
            actorUid: rbac.uid,
            actorEmail: rbac.email,
            action: 'TRANSFER_SETTINGS_UPDATED',
            targetCollection: 'paymentSettings',
            targetId: 'transferInstructions',
            summary: `Instrucciones de transferencia actualizadas (habilitadas=${enabled ? 'sí' : 'no'})`,
          }),
        ];

        await fsCommit(writes, rbac.bearerToken);
        res.json({ ok: true });
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : 'No se pudieron guardar las instrucciones de transferencia.';
        res.status(500).json({ error: msg });
      }
    }
  );

  // =========================================================================
  // 3. VENTAS E INSCRIPCIONES — Solicitudes, Verificación de Pagos y Accesos
  // =========================================================================
  app.post(
    '/api/admin/sales-requests',
    requireAuth,
    requireSuperAdmin,
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const studentName =
          typeof req.body?.studentName === 'string' ? req.body.studentName.trim().slice(0, 120) : '';
        const studentEmail = normalizeEmail(req.body?.studentEmail);
        const courseId =
          typeof req.body?.courseId === 'string' ? req.body.courseId.trim() : '';
        const agreedPriceMxn = Number(req.body?.agreedPriceMxn ?? 250);
        const paymentMethod = ALLOWED_PAYMENT_METHODS.includes(req.body?.paymentMethod)
          ? (req.body.paymentMethod as SalesPaymentMethod)
          : 'Tarjeta (enlace externo)';
        const paymentReference =
          typeof req.body?.paymentReference === 'string'
            ? req.body.paymentReference.trim().slice(0, 80)
            : '';
        const exemptionAuthorized = Boolean(req.body?.exemptionAuthorized);
        const notes =
          typeof req.body?.notes === 'string' ? req.body.notes.trim().slice(0, 600) : '';
        const linkedStudentUidRaw =
          typeof req.body?.linkedStudentUid === 'string' ? req.body.linkedStudentUid.trim() : '';

        if (studentName.length < 2) {
          res.status(400).json({ error: 'Indica el nombre del interesado (mínimo 2 caracteres).' });
          return;
        }
        if (!VALID_EMAIL_REGEX.test(studentEmail)) {
          res.status(400).json({ error: 'Indica un correo electrónico válido del estudiante.' });
          return;
        }
        const course = getCourseById(courseId);
        if (!course) {
          res.status(400).json({ error: 'Selecciona un programa válido del catálogo.' });
          return;
        }
        if (!Number.isFinite(agreedPriceMxn) || agreedPriceMxn < 0 || agreedPriceMxn > 100000) {
          res.status(400).json({ error: 'Precio acordado en MXN inválido.' });
          return;
        }
        if (CARD_PAN_PATTERN.test(paymentReference) || /\bcvv\b|\bcvc\b/i.test(notes)) {
          res.status(400).json({
            error: 'No registres números de tarjeta ni códigos CVV en la referencia o notas.',
          });
          return;
        }

        // If linkedStudentUid was provided, verify that the account email matches strictly
        let verifiedLinkedUid: string | undefined;
        if (linkedStudentUidRaw) {
          if (!SAFE_ID_REGEX.test(linkedStudentUidRaw)) {
            res.status(400).json({ error: 'UID de cuenta vinculada inválido.' });
            return;
          }
          const userDoc = await fsGet(`users/${linkedStudentUidRaw}`, rbac.bearerToken);
          if (!userDoc) {
            res.status(404).json({ error: 'La cuenta indicada para vincular no existe en el directorio.' });
            return;
          }
          const userEmail = normalizeEmail(readFsString(userDoc, 'email'));
          if (userEmail !== studentEmail) {
            res.status(409).json({
              error: `Advertencia de correo: la cuenta seleccionada (${userEmail}) no coincide con el correo de la solicitud (${studentEmail}).`,
            });
            return;
          }
          verifiedLinkedUid = linkedStudentUidRaw;
        }

        const requestId = makeDocId('sale');
        const fields: Record<string, ReturnType<typeof toFsString> | ReturnType<typeof toFsNumber> | ReturnType<typeof toFsBool>> = {
          studentName: toFsString(studentName),
          studentEmail: toFsString(studentEmail),
          courseId: toFsString(course.id),
          courseCode: toFsString(course.code),
          courseTitle: toFsString(course.title.slice(0, 140)),
          agreedPriceMxn: toFsNumber(Math.round(agreedPriceMxn)),
          currency: toFsString('MXN'),
          paymentMethod: toFsString(paymentMethod),
          paymentReference: toFsString(paymentReference),
          paymentStatus: toFsString('pending'),
          accessStatus: toFsString('solicitud_recibida'),
          exemptionAuthorized: toFsBool(exemptionAuthorized),
          notes: toFsString(notes),
          createdBy: toFsString(rbac.email),
        };
        if (verifiedLinkedUid) {
          fields.linkedStudentUid = toFsString(verifiedLinkedUid);
        }

        const writes: FirestoreCommitWrite[] = [
          {
            currentDocument: { exists: false },
            update: { name: firestoreDocName(`salesRequests/${requestId}`), fields },
            updateTransforms: [
              { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
              { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
            ],
          },
          makeAuditLogWrite({
            actorUid: rbac.uid,
            actorEmail: rbac.email,
            action: 'SALES_REQUEST_CREATED',
            targetCollection: 'salesRequests',
            targetId: requestId,
            summary: `Solicitud registrada para ${studentName} (${studentEmail}) en ${course.code} — $${Math.round(agreedPriceMxn)} MXN`,
          }),
        ];

        await fsCommit(writes, rbac.bearerToken);
        res.status(201).json({
          ok: true,
          id: requestId,
          studentEmail,
          courseCode: course.code,
          paymentStatus: 'pending',
          accessStatus: 'solicitud_recibida',
        });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'No se pudo registrar la solicitud de acceso.';
        res.status(500).json({ error: msg });
      }
    }
  );

  // B. Verificación manual de pagos (SUPER_ADMIN exclusive, audited who/when)
  app.patch(
    '/api/admin/sales-requests/:requestId/payment',
    requireAuth,
    requireSuperAdmin,
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const requestId = String(req.params.requestId || '').trim();
        if (!SAFE_ID_REGEX.test(requestId)) {
          res.status(400).json({ error: 'Identificador de solicitud inválido.' });
          return;
        }

        const existing = await fsGet(`salesRequests/${requestId}`, rbac.bearerToken);
        if (!existing) {
          res.status(404).json({ error: 'Solicitud de venta no encontrada.' });
          return;
        }

        const paymentStatus = req.body?.paymentStatus as SalesPaymentStatus;
        if (!ALLOWED_PAYMENT_STATUSES.includes(paymentStatus)) {
          res.status(400).json({ error: 'Estado de pago inválido.' });
          return;
        }

        const paymentReference =
          typeof req.body?.paymentReference === 'string'
            ? req.body.paymentReference.trim().slice(0, 80)
            : readFsString(existing, 'paymentReference') || '';
        const paymentMethod = ALLOWED_PAYMENT_METHODS.includes(req.body?.paymentMethod)
          ? (req.body.paymentMethod as SalesPaymentMethod)
          : ((readFsString(existing, 'paymentMethod') as SalesPaymentMethod) || 'Tarjeta (enlace externo)');
        const exemptionAuthorized =
          typeof req.body?.exemptionAuthorized === 'boolean'
            ? req.body.exemptionAuthorized
            : Boolean(readFsBool(existing, 'exemptionAuthorized'));
        const notes =
          typeof req.body?.notes === 'string'
            ? req.body.notes.trim().slice(0, 600)
            : readFsString(existing, 'notes') || '';

        if (CARD_PAN_PATTERN.test(paymentReference)) {
          res.status(400).json({ error: 'No almacenes números de tarjeta en la referencia de pago.' });
          return;
        }

        const currentAccessStatus = readFsString(existing, 'accessStatus');
        const nextAccessStatus = mapPaymentToAccessStatus(paymentStatus, currentAccessStatus);
        const studentEmail = readFsString(existing, 'studentEmail') || '';
        const courseCode = readFsString(existing, 'courseCode') || '';
        const linkedStudentUid = readFsString(existing, 'linkedStudentUid') || '';
        const courseId = readFsString(existing, 'courseId') || '';

        const shouldRevokeActiveAccess =
          paymentStatus === 'refunded' ||
          paymentStatus === 'rejected' ||
          ((paymentStatus === 'pending' || paymentStatus === 'in_review') &&
            currentAccessStatus === 'acceso_concedido');

        let accessRevoked = false;
        const revocationWrites: FirestoreCommitWrite[] = [];

        if (
          shouldRevokeActiveAccess &&
          linkedStudentUid &&
          courseId &&
          SAFE_ID_REGEX.test(linkedStudentUid) &&
          SAFE_ID_REGEX.test(courseId)
        ) {
          const existingAuth = await fsGet(
            `users/${linkedStudentUid}/authorizedCourses/${courseId}`,
            rbac.bearerToken
          );
          if (existingAuth && readFsString(existingAuth, 'status') === 'active') {
            accessRevoked = true;
            const revokeMask = { fieldPaths: ['status', 'grantedBy'] };
            revocationWrites.push(
              {
                currentDocument: { exists: true },
                update: {
                  name: firestoreDocName(`users/${linkedStudentUid}/authorizedCourses/${courseId}`),
                  fields: {
                    status: toFsString('revoked'),
                    grantedBy: toFsString(rbac.email),
                  },
                },
                updateMask: revokeMask,
                updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
              },
              {
                currentDocument: { exists: true },
                update: {
                  name: firestoreDocName(`courses/${courseId}/authorizations/${linkedStudentUid}`),
                  fields: {
                    status: toFsString('revoked'),
                    grantedBy: toFsString(rbac.email),
                  },
                },
                updateMask: revokeMask,
                updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
              }
            );
          }
        }

        const saleUpdateFields: Record<string, FirestoreRestValue> = {
          paymentStatus: toFsString(paymentStatus),
          accessStatus: toFsString(nextAccessStatus),
          paymentReference: toFsString(paymentReference),
          paymentMethod: toFsString(paymentMethod),
          exemptionAuthorized: toFsBool(exemptionAuthorized),
          notes: toFsString(notes),
          reviewedBy: toFsString(rbac.email),
        };
        const saleUpdateFieldPaths = [
          'paymentStatus',
          'accessStatus',
          'paymentReference',
          'paymentMethod',
          'exemptionAuthorized',
          'notes',
          'reviewedBy',
        ];
        const saleUpdateTransforms: Array<{ fieldPath: string; setToServerValue: 'REQUEST_TIME' }> =
          [
            { fieldPath: 'reviewedAt', setToServerValue: 'REQUEST_TIME' },
            { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
          ];

        if (accessRevoked) {
          saleUpdateFields.revokedBy = toFsString(rbac.email);
          saleUpdateFieldPaths.push('revokedBy');
          saleUpdateTransforms.push({ fieldPath: 'revokedAt', setToServerValue: 'REQUEST_TIME' });
        }

        const writes: FirestoreCommitWrite[] = [
          {
            currentDocument: { exists: true },
            update: {
              name: firestoreDocName(`salesRequests/${requestId}`),
              fields: saleUpdateFields,
            },
            updateMask: {
              fieldPaths: saleUpdateFieldPaths,
            },
            updateTransforms: saleUpdateTransforms,
          },
          ...revocationWrites,
          makeAuditLogWrite({
            actorUid: rbac.uid,
            actorEmail: rbac.email,
            action: 'SALES_PAYMENT_UPDATED',
            targetCollection: 'salesRequests',
            targetId: requestId,
            summary: `Pago ${paymentStatus} para ${studentEmail} en ${courseCode} (ref: ${paymentReference || 'sin ref'})${
              accessRevoked ? ' — acceso activo revocado automáticamente' : ''
            }`,
          }),
        ];

        if (accessRevoked) {
          writes.push(
            makeAuditLogWrite({
              actorUid: rbac.uid,
              actorEmail: rbac.email,
              action: 'SALES_ACCESS_REVOKED',
              targetCollection: 'salesRequests',
              targetId: requestId,
              summary: `Acceso revocado automáticamente tras pago "${paymentStatus}" para ${studentEmail} en ${courseCode} (progreso histórico preservado)`,
            })
          );
        }

        await fsCommit(writes, rbac.bearerToken);
        res.json({
          ok: true,
          id: requestId,
          paymentStatus,
          accessStatus: nextAccessStatus,
          reviewedBy: rbac.email,
          accessRevoked,
        });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'No se pudo actualizar el estado del pago.';
        res.status(500).json({ error: msg });
      }
    }
  );

  // C. Asignación individual de curso (CONCEDER ACCESO — vinculada a UID real + correo exacto + pago confirmado)
  app.post(
    '/api/admin/sales-requests/:requestId/grant-access',
    requireAuth,
    requireSuperAdmin,
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const requestId = String(req.params.requestId || '').trim();
        const studentUid = typeof req.body?.studentUid === 'string' ? req.body.studentUid.trim() : '';

        if (!SAFE_ID_REGEX.test(requestId)) {
          res.status(400).json({ error: 'Identificador de solicitud inválido.' });
          return;
        }

        const saleDoc = await fsGet(`salesRequests/${requestId}`, rbac.bearerToken);
        if (!saleDoc) {
          res.status(404).json({ error: 'Solicitud de venta no encontrada.' });
          return;
        }

        const paymentStatus = readFsString(saleDoc, 'paymentStatus') || 'pending';
        const exemptionAuthorized = Boolean(readFsBool(saleDoc, 'exemptionAuthorized'));

        // Scenario D: Block granting access if payment is not confirmed and no authorized exemption exists
        if (paymentStatus !== 'confirmed' && !exemptionAuthorized) {
          res.status(400).json({
            error:
              'Pago no confirmado: solo puedes conceder acceso después de confirmar externamente el pago o registrar una exención autorizada.',
          });
          return;
        }

        const requestEmail = normalizeEmail(readFsString(saleDoc, 'studentEmail'));
        const courseId = readFsString(saleDoc, 'courseId') || '';
        const paymentReference = readFsString(saleDoc, 'paymentReference') || '';
        const course = getCourseById(courseId);
        if (!course) {
          res.status(400).json({ error: 'El curso de esta solicitud no existe en el catálogo.' });
          return;
        }

        // Scenario B: Student has not yet registered with Google -> keep pending account linking
        if (!studentUid) {
          await fsCommit(
            [
              {
                currentDocument: { exists: true },
                update: {
                  name: firestoreDocName(`salesRequests/${requestId}`),
                  fields: {
                    accessStatus: toFsString('acceso_pendiente_cuenta'),
                  },
                },
                updateMask: { fieldPaths: ['accessStatus'] },
                updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
              },
            ],
            rbac.bearerToken
          );
          res.status(202).json({
            ok: true,
            pendingAccount: true,
            accessStatus: 'acceso_pendiente_cuenta',
            message:
              'Pago confirmado. La solicitud quedó en estado "Acceso pendiente de cuenta" hasta que el estudiante inicie sesión con Google usando su correo.',
          });
          return;
        }

        if (!SAFE_ID_REGEX.test(studentUid)) {
          res.status(400).json({ error: 'UID de estudiante inválido.' });
          return;
        }

        const userDoc = await fsGet(`users/${studentUid}`, rbac.bearerToken);
        if (!userDoc) {
          res.status(404).json({
            error:
              'Cuenta no encontrada. El estudiante debe iniciar sesión con Google primero para poder vincular su UID real.',
          });
          return;
        }

        const accountEmail = normalizeEmail(readFsString(userDoc, 'email'));
        const accountName =
          readFsString(userDoc, 'displayName') || readFsString(saleDoc, 'studentName') || 'Estudiante';

        // Scenario C: Strict lowercase email match enforcement (never auto-grant on mismatch)
        if (!accountEmail || accountEmail !== requestEmail) {
          res.status(409).json({
            code: 'EMAIL_MISMATCH',
            error: `Advertencia de correo: el correo de la cuenta seleccionada (${accountEmail || 'vacío'}) no coincide con el correo registrado en la compra (${requestEmail}). Aclara el correo antes de conceder acceso.`,
            accountEmail,
            requestEmail,
          });
          return;
        }

        // Dual-write student course authorization bound to real Firebase Auth UID
        const existingAuth = await fsGet(
          `users/${studentUid}/authorizedCourses/${course.id}`,
          rbac.bearerToken
        );

        const authFields = {
          studentUid: toFsString(studentUid),
          studentName: toFsString(accountName.slice(0, 120)),
          courseId: toFsString(course.id),
          courseCode: toFsString(course.code),
          courseTitle: toFsString(course.title.slice(0, 140)),
          schoolId: toFsString(course.schoolId),
          status: toFsString('active'),
          source: toFsString('manual_sale'),
          grantedBy: toFsString(rbac.email),
          salesRequestId: toFsString(requestId),
          paymentReference: toFsString(paymentReference.slice(0, 80)),
        };

        const patchFields = {
          status: toFsString('active'),
          source: toFsString('manual_sale'),
          grantedBy: toFsString(rbac.email),
          salesRequestId: toFsString(requestId),
          paymentReference: toFsString(paymentReference.slice(0, 80)),
          studentName: toFsString(accountName.slice(0, 120)),
        };
        const patchMask = {
          fieldPaths: ['status', 'source', 'grantedBy', 'salesRequestId', 'paymentReference', 'studentName'],
        };

        const writes: FirestoreCommitWrite[] = [
          existingAuth
            ? {
                currentDocument: { exists: true },
                update: {
                  name: firestoreDocName(`users/${studentUid}/authorizedCourses/${course.id}`),
                  fields: patchFields,
                },
                updateMask: patchMask,
                updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
              }
            : {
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
          existingAuth
            ? {
                currentDocument: { exists: true },
                update: {
                  name: firestoreDocName(`courses/${course.id}/authorizations/${studentUid}`),
                  fields: patchFields,
                },
                updateMask: patchMask,
                updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
              }
            : {
                currentDocument: { exists: false },
                update: {
                  name: firestoreDocName(`courses/${course.id}/authorizations/${studentUid}`),
                  fields: authFields,
                },
                updateTransforms: [
                  { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
                  { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
                ],
              },
          {
            currentDocument: { exists: true },
            update: {
              name: firestoreDocName(`salesRequests/${requestId}`),
              fields: {
                linkedStudentUid: toFsString(studentUid),
                accessStatus: toFsString('acceso_concedido'),
                grantedBy: toFsString(rbac.email),
              },
            },
            updateMask: { fieldPaths: ['linkedStudentUid', 'accessStatus', 'grantedBy'] },
            updateTransforms: [
              { fieldPath: 'grantedAt', setToServerValue: 'REQUEST_TIME' },
              { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
            ],
          },
          makeAuditLogWrite({
            actorUid: rbac.uid,
            actorEmail: rbac.email,
            action: 'SALES_ACCESS_GRANTED',
            targetCollection: 'salesRequests',
            targetId: requestId,
            summary: `Acceso concedido a ${accountName} (${accountEmail}) para ${course.code} — ref: ${paymentReference || 'exención'}`,
          }),
        ];

        await fsCommit(writes, rbac.bearerToken);
        res.json({
          ok: true,
          requestId,
          studentUid,
          studentEmail: accountEmail,
          courseId: course.id,
          courseCode: course.code,
          accessStatus: 'acceso_concedido',
        });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'No se pudo conceder el acceso al curso.';
        res.status(500).json({ error: msg });
      }
    }
  );

  // D. Revocación de acceso (Conserva historial de solicitud y progreso histórico en Firestore)
  app.post(
    '/api/admin/sales-requests/:requestId/revoke-access',
    requireAuth,
    requireSuperAdmin,
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const requestId = String(req.params.requestId || '').trim();
        const reason =
          typeof req.body?.reason === 'string' ? req.body.reason.trim().slice(0, 300) : '';

        if (!SAFE_ID_REGEX.test(requestId)) {
          res.status(400).json({ error: 'Identificador de solicitud inválido.' });
          return;
        }

        const saleDoc = await fsGet(`salesRequests/${requestId}`, rbac.bearerToken);
        if (!saleDoc) {
          res.status(404).json({ error: 'Solicitud de venta no encontrada.' });
          return;
        }

        const studentUid = readFsString(saleDoc, 'linkedStudentUid') || '';
        const courseId = readFsString(saleDoc, 'courseId') || '';
        const courseCode = readFsString(saleDoc, 'courseCode') || '';
        const studentEmail = readFsString(saleDoc, 'studentEmail') || '';
        const existingNotes = readFsString(saleDoc, 'notes') || '';
        const updatedNotes = reason
          ? `${existingNotes ? `${existingNotes} | ` : ''}Revocación: ${reason}`.slice(0, 600)
          : existingNotes;

        const writes: FirestoreCommitWrite[] = [
          {
            currentDocument: { exists: true },
            update: {
              name: firestoreDocName(`salesRequests/${requestId}`),
              fields: {
                accessStatus: toFsString('acceso_revocado'),
                revokedBy: toFsString(rbac.email),
                notes: toFsString(updatedNotes),
              },
            },
            updateMask: { fieldPaths: ['accessStatus', 'revokedBy', 'notes'] },
            updateTransforms: [
              { fieldPath: 'revokedAt', setToServerValue: 'REQUEST_TIME' },
              { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
            ],
          },
        ];

        // Revoke active course authorization WITHOUT deleting historical courseProgress
        if (studentUid && courseId && SAFE_ID_REGEX.test(studentUid) && SAFE_ID_REGEX.test(courseId)) {
          const existingAuth = await fsGet(
            `users/${studentUid}/authorizedCourses/${courseId}`,
            rbac.bearerToken
          );
          if (existingAuth) {
            const revokeMask = { fieldPaths: ['status', 'grantedBy'] };
            writes.push(
              {
                currentDocument: { exists: true },
                update: {
                  name: firestoreDocName(`users/${studentUid}/authorizedCourses/${courseId}`),
                  fields: {
                    status: toFsString('revoked'),
                    grantedBy: toFsString(rbac.email),
                  },
                },
                updateMask: revokeMask,
                updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
              },
              {
                currentDocument: { exists: true },
                update: {
                  name: firestoreDocName(`courses/${courseId}/authorizations/${studentUid}`),
                  fields: {
                    status: toFsString('revoked'),
                    grantedBy: toFsString(rbac.email),
                  },
                },
                updateMask: revokeMask,
                updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
              }
            );
          }
        }

        writes.push(
          makeAuditLogWrite({
            actorUid: rbac.uid,
            actorEmail: rbac.email,
            action: 'SALES_ACCESS_REVOKED',
            targetCollection: 'salesRequests',
            targetId: requestId,
            summary: `Acceso revocado para ${studentEmail} en ${courseCode} (progreso histórico preservado)${reason ? ` — ${reason}` : ''}`,
          })
        );

        await fsCommit(writes, rbac.bearerToken);
        res.json({
          ok: true,
          requestId,
          accessStatus: 'acceso_revocado',
          historicalProgressPreserved: true,
        });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'No se pudo revocar el acceso.';
        res.status(500).json({ error: msg });
      }
    }
  );
}
