import crypto from 'node:crypto';
import type { Express, RequestHandler } from 'express';
import { getCourseById } from '../data/academyData.ts';
import {
  firestoreDocName,
  firestoreRestCommit,
  firestoreRestDelete,
  firestoreRestGet,
  makeAuditLogWrite,
  readFsBool,
  readFsString,
  requireAuth as defaultRequireAuth,
  requireRoles as defaultRequireRoles,
  toFsBool,
  toFsNumber,
  toFsString,
  type AuthenticatedRequest,
  type FirestoreCommitWrite,
  type FirestoreRestDocument,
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
  if (paymentStatus === 'rejected') return 'pago_pendiente';
  return 'pago_pendiente';
}

export function registerSalesRoutes(app: Express, deps: SalesRouteDeps = {}): void {
  const requireAuth = deps.requireAuth ?? defaultRequireAuth;
  const requireSuperAdmin = deps.requireSuperAdmin ?? defaultRequireRoles('SUPER_ADMIN');
  const fsGet = deps.firestoreGet ?? firestoreRestGet;
  const fsCommit = deps.firestoreCommit ?? firestoreRestCommit;
  const fsDelete = deps.firestoreDelete ?? firestoreRestDelete;

  // Runtime store config cache (centralized official AULEVORA WhatsApp + active checkout links)
  let runtimeWhatsAppNumber = (
    process.env.WHATSAPP_NUMBER ||
    process.env.VITE_WHATSAPP_NUMBER ||
    '522204698077'
  ).replace(/\D+/g, '');
  const runtimeCheckoutLinks = new Map<string, RuntimeCheckoutLink>();
  const processedWebhookIds = new Set<string>();

  // Public read-only store config (WhatsApp number + active https:// checkout links only)
  app.get('/api/store/config', (_req, res) => {
    const checkoutLinks: Record<string, RuntimeCheckoutLink> = {};
    for (const [code, item] of runtimeCheckoutLinks.entries()) {
      checkoutLinks[code] = item;
    }
    res.json({
      whatsappNumber: runtimeWhatsAppNumber,
      checkoutLinks,
    });
  });

  // Admin: update official WhatsApp number (SUPER_ADMIN exclusive)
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
            error: 'El número de WhatsApp debe incluir lada internacional (mínimo 10 dígitos, ej. 521XXXXXXXXXX).',
          });
          return;
        }
        runtimeWhatsAppNumber = digits;
        res.json({ ok: true, whatsappNumber: runtimeWhatsAppNumber });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'No se pudo actualizar la configuración.';
        res.status(500).json({ error: msg });
      }
    }
  );

  // Secure Payment Webhook (HMAC-SHA256 verified + strict idempotency + MXN amount/status validation)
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

      const providedSig = String(req.headers['x-aulevora-signature'] || '').trim();
      if (!providedSig) {
        res.status(401).json({ error: 'Firma de webhook ausente.', code: 'MISSING_SIGNATURE' });
        return;
      }

      const rawPayload = JSON.stringify(req.body ?? {});
      const expectedSig = crypto
        .createHmac('sha256', secret)
        .update(rawPayload)
        .digest('hex');

      const sigBuf = Buffer.from(providedSig, 'utf8');
      const expBuf = Buffer.from(expectedSig, 'utf8');
      if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
        res.status(401).json({ error: 'Firma de webhook inválida.', code: 'INVALID_SIGNATURE' });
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

      // Idempotency guard: never process the same payment twice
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

      if (deps.onWebhookGrantAccess) {
        await deps.onWebhookGrantAccess({
          paymentId,
          studentUid,
          studentEmail,
          courseId: course.id,
          courseCode: course.code,
          amountMxn,
          provider,
        });
      }

      processedWebhookIds.add(paymentId);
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

        await fsCommit(writes, rbac.bearerToken);
        if (status === 'active') {
          runtimeCheckoutLinks.set(course.code, {
            courseId: course.id,
            courseCode: course.code,
            courseTitle: course.title,
            providerName,
            paymentUrl,
            priceMxn: Math.round(priceMxn),
            acceptedMethods,
          });
        } else {
          runtimeCheckoutLinks.delete(course.code);
        }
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
        await fsDelete(`paymentLinks/${linkId}`, rbac.bearerToken);
        await fsCommit(
          [
            makeAuditLogWrite({
              actorUid: rbac.uid,
              actorEmail: rbac.email,
              action: 'PAYMENT_LINK_DELETED',
              targetCollection: 'paymentLinks',
              targetId: linkId,
              summary: `Enlace de pago eliminado (${linkId})`,
            }),
          ],
          rbac.bearerToken
        );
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

        const writes: FirestoreCommitWrite[] = [
          {
            currentDocument: { exists: true },
            update: {
              name: firestoreDocName(`salesRequests/${requestId}`),
              fields: {
                paymentStatus: toFsString(paymentStatus),
                accessStatus: toFsString(nextAccessStatus),
                paymentReference: toFsString(paymentReference),
                paymentMethod: toFsString(paymentMethod),
                exemptionAuthorized: toFsBool(exemptionAuthorized),
                notes: toFsString(notes),
                reviewedBy: toFsString(rbac.email),
              },
            },
            updateMask: {
              fieldPaths: [
                'paymentStatus',
                'accessStatus',
                'paymentReference',
                'paymentMethod',
                'exemptionAuthorized',
                'notes',
                'reviewedBy',
              ],
            },
            updateTransforms: [
              { fieldPath: 'reviewedAt', setToServerValue: 'REQUEST_TIME' },
              { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
            ],
          },
          makeAuditLogWrite({
            actorUid: rbac.uid,
            actorEmail: rbac.email,
            action: 'SALES_PAYMENT_UPDATED',
            targetCollection: 'salesRequests',
            targetId: requestId,
            summary: `Pago ${paymentStatus} para ${studentEmail} en ${courseCode} (ref: ${paymentReference || 'sin ref'})`,
          }),
        ];

        await fsCommit(writes, rbac.bearerToken);
        res.json({
          ok: true,
          id: requestId,
          paymentStatus,
          accessStatus: nextAccessStatus,
          reviewedBy: rbac.email,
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
