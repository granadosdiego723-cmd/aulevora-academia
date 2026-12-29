import crypto from 'node:crypto';
import type { Express } from 'express';
import {
  DEFAULT_LEGAL_DOCUMENTS,
  LEGAL_DOC_SLUGS,
} from '../data/legalCatalog.ts';
import type {
  AgeDeclaration,
  ConsentContext,
  LegalDocSlug,
  PrivacyRequestStatus,
  TechProviderConnectionStatus,
} from '../types/academy.ts';
import {
  firestoreDocName,
  firestoreRestCommit,
  firestoreRestGet,
  makeAuditLogWrite,
  readFsString,
  requireAuth,
  requireRoles,
  toFsBool,
  toFsNumber,
  toFsString,
  type AuthenticatedRequest,
  type FirestoreCommitWrite,
} from './firebaseAuthVerify.ts';

const SAFE_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;
const EMAIL_REGEX = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const ALLOWED_CONTEXTS: ConsentContext[] = [
  'access',
  'enrollment',
  'workshop',
  'contact',
  'checkout_preview',
];

const ALLOWED_PROVIDER_STATUSES: TechProviderConnectionStatus[] = [
  'connected',
  'not_connected',
];

const ALLOWED_PRIVACY_STATUSES: PrivacyRequestStatus[] = [
  'recibida',
  'en_revision',
  'atendida',
  'rechazada',
];

function isValidLegalSlug(val: unknown): val is LegalDocSlug {
  return typeof val === 'string' && LEGAL_DOC_SLUGS.includes(val as LegalDocSlug);
}

function cleanText(val: unknown, maxLen: number): string {
  return typeof val === 'string' ? val.trim().slice(0, maxLen) : '';
}

export function registerLegalRoutes(app: Express): void {
  // 1. SUPER_ADMIN: Save or edit a legal document draft / review version (NEVER auto-publishes)
  app.post(
    '/api/control/legal/documents',
    requireAuth,
    requireRoles('SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      const rbac = req.rbac!;
      const rawSlug = req.body?.slug;
      if (!isValidLegalSlug(rawSlug)) {
        res.status(400).json({ error: 'Identificador de documento legal no válido.' });
        return;
      }

      const defaultDoc =
        DEFAULT_LEGAL_DOCUMENTS.find((d) => d.slug === rawSlug) || DEFAULT_LEGAL_DOCUMENTS[0];
      const title = cleanText(req.body?.title, 160) || defaultDoc.title;
      const summary = cleanText(req.body?.summary, 500) || defaultDoc.summary;
      const content = cleanText(req.body?.content, 24000);
      const version = cleanText(req.body?.version, 32) || '0.2-draft';
      const changeSummary =
        cleanText(req.body?.changeSummary, 400) || 'Actualización de borrador en revisión jurídica.';
      const requestedStatus = req.body?.status === 'in_review' ? 'in_review' : 'draft';

      if (title.length < 3 || summary.length < 10 || content.length < 20 || version.length < 2) {
        res.status(400).json({
          error: 'Completa título, resumen, versión y contenido válido (mínimo 20 caracteres).',
        });
        return;
      }

      try {
        const existingDoc = await firestoreRestGet(`legalDocuments/${rawSlug}`, rbac.bearerToken);
        const versionId = `ver_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
        const writes: FirestoreCommitWrite[] = [];

        if (existingDoc) {
          writes.push({
            currentDocument: { exists: true },
            update: {
              name: firestoreDocName(`legalDocuments/${rawSlug}`),
              fields: {
                title: toFsString(title),
                shortTitle: toFsString(defaultDoc.shortTitle),
                category: toFsString(defaultDoc.category),
                orderIndex: toFsNumber(defaultDoc.orderIndex),
                status: toFsString(requestedStatus),
                currentVersion: toFsString(version),
                summary: toFsString(summary),
                content: toFsString(content),
                changeSummary: toFsString(changeSummary),
                requiresLegalReview: toFsBool(true),
                updatedBy: toFsString(rbac.email),
              },
            },
            updateMask: {
              fieldPaths: [
                'title',
                'shortTitle',
                'category',
                'orderIndex',
                'status',
                'currentVersion',
                'summary',
                'content',
                'changeSummary',
                'requiresLegalReview',
                'updatedBy',
              ],
            },
            updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
          });
        } else {
          writes.push({
            currentDocument: { exists: false },
            update: {
              name: firestoreDocName(`legalDocuments/${rawSlug}`),
              fields: {
                slug: toFsString(rawSlug),
                orderIndex: toFsNumber(defaultDoc.orderIndex),
                title: toFsString(title),
                shortTitle: toFsString(defaultDoc.shortTitle),
                category: toFsString(defaultDoc.category),
                status: toFsString(requestedStatus),
                currentVersion: toFsString(version),
                summary: toFsString(summary),
                content: toFsString(content),
                changeSummary: toFsString(changeSummary),
                requiresLegalReview: toFsBool(true),
                updatedBy: toFsString(rbac.email),
              },
            },
            updateTransforms: [
              { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
              { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
            ],
          });
        }

        // Immutable version snapshot
        writes.push({
          currentDocument: { exists: false },
          update: {
            name: firestoreDocName(`legalDocuments/${rawSlug}/versions/${versionId}`),
            fields: {
              docSlug: toFsString(rawSlug),
              version: toFsString(version),
              status: toFsString(requestedStatus),
              title: toFsString(title),
              content: toFsString(content),
              changeSummary: toFsString(changeSummary),
              authorUid: toFsString(rbac.uid),
              authorEmail: toFsString(rbac.email),
            },
          },
          updateTransforms: [{ fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' }],
        });

        writes.push(
          makeAuditLogWrite({
            actorUid: rbac.uid,
            actorEmail: rbac.email,
            action: 'LEGAL_DRAFT_SAVED',
            targetCollection: 'legalDocuments',
            targetId: rawSlug,
            summary: `Borrador legal guardado (${title}, v${version}, estado ${requestedStatus}): ${changeSummary}`,
          })
        );

        await firestoreRestCommit(writes, rbac.bearerToken);
        res.json({ ok: true, slug: rawSlug, version, status: requestedStatus, versionId });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'No fue posible guardar el borrador legal.';
        res.status(500).json({ error: msg });
      }
    }
  );

  // 2. SUPER_ADMIN: Explicitly publish a legally reviewed document
  app.post(
    '/api/control/legal/documents/:slug/publish',
    requireAuth,
    requireRoles('SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      const rbac = req.rbac!;
      const rawSlug = req.params.slug;
      if (!isValidLegalSlug(rawSlug)) {
        res.status(400).json({ error: 'Documento legal no reconocido.' });
        return;
      }

      if (req.body?.legalReviewConfirmed !== true) {
        res.status(400).json({
          error:
            'Debes confirmar explícitamente que el documento completó revisión jurídica antes de publicarlo.',
        });
        return;
      }

      const defaultDoc =
        DEFAULT_LEGAL_DOCUMENTS.find((d) => d.slug === rawSlug) || DEFAULT_LEGAL_DOCUMENTS[0];
      const title = cleanText(req.body?.title, 160) || defaultDoc.title;
      const summary = cleanText(req.body?.summary, 500) || defaultDoc.summary;
      const content = cleanText(req.body?.content, 24000) || defaultDoc.content;
      const version = cleanText(req.body?.version, 32) || '1.0';
      const changeSummary =
        cleanText(req.body?.changeSummary, 400) ||
        'Publicación aprobada tras revisión jurídica por el propietario.';

      if (version.toLowerCase().includes('draft')) {
        res.status(400).json({
          error: 'Asigna un número de versión definitivo (por ejemplo 1.0) antes de publicar.',
        });
        return;
      }

      try {
        const existingDoc = await firestoreRestGet(`legalDocuments/${rawSlug}`, rbac.bearerToken);
        const versionId = `pub_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
        const writes: FirestoreCommitWrite[] = [];

        if (existingDoc) {
          writes.push({
            currentDocument: { exists: true },
            update: {
              name: firestoreDocName(`legalDocuments/${rawSlug}`),
              fields: {
                title: toFsString(title),
                shortTitle: toFsString(defaultDoc.shortTitle),
                category: toFsString(defaultDoc.category),
                orderIndex: toFsNumber(defaultDoc.orderIndex),
                status: toFsString('published'),
                currentVersion: toFsString(version),
                summary: toFsString(summary),
                content: toFsString(content),
                changeSummary: toFsString(changeSummary),
                requiresLegalReview: toFsBool(false),
                updatedBy: toFsString(rbac.email),
                publishedBy: toFsString(rbac.email),
              },
            },
            updateMask: {
              fieldPaths: [
                'title',
                'shortTitle',
                'category',
                'orderIndex',
                'status',
                'currentVersion',
                'summary',
                'content',
                'changeSummary',
                'requiresLegalReview',
                'updatedBy',
                'publishedBy',
              ],
            },
            updateTransforms: [
              { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
              { fieldPath: 'publishedAt', setToServerValue: 'REQUEST_TIME' },
            ],
          });
        } else {
          writes.push({
            currentDocument: { exists: false },
            update: {
              name: firestoreDocName(`legalDocuments/${rawSlug}`),
              fields: {
                slug: toFsString(rawSlug),
                orderIndex: toFsNumber(defaultDoc.orderIndex),
                title: toFsString(title),
                shortTitle: toFsString(defaultDoc.shortTitle),
                category: toFsString(defaultDoc.category),
                status: toFsString('published'),
                currentVersion: toFsString(version),
                summary: toFsString(summary),
                content: toFsString(content),
                changeSummary: toFsString(changeSummary),
                requiresLegalReview: toFsBool(false),
                updatedBy: toFsString(rbac.email),
                publishedBy: toFsString(rbac.email),
              },
            },
            updateTransforms: [
              { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
              { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
              { fieldPath: 'publishedAt', setToServerValue: 'REQUEST_TIME' },
            ],
          });
        }

        writes.push({
          currentDocument: { exists: false },
          update: {
            name: firestoreDocName(`legalDocuments/${rawSlug}/versions/${versionId}`),
            fields: {
              docSlug: toFsString(rawSlug),
              version: toFsString(version),
              status: toFsString('published'),
              title: toFsString(title),
              content: toFsString(content),
              changeSummary: toFsString(changeSummary),
              authorUid: toFsString(rbac.uid),
              authorEmail: toFsString(rbac.email),
            },
          },
          updateTransforms: [{ fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' }],
        });

        writes.push(
          makeAuditLogWrite({
            actorUid: rbac.uid,
            actorEmail: rbac.email,
            action: 'LEGAL_PUBLISHED',
            targetCollection: 'legalDocuments',
            targetId: rawSlug,
            summary: `Documento legal publicado oficialmente (${title}, v${version}): ${changeSummary}`,
          })
        );

        await firestoreRestCommit(writes, rbac.bearerToken);
        res.json({ ok: true, slug: rawSlug, version, status: 'published', versionId });
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'No fue posible publicar el documento.';
        res.status(500).json({ error: msg });
      }
    }
  );

  // 3. SUPER_ADMIN: Save editable legal entity identity & tech provider inventory
  app.post(
    '/api/control/legal/entity',
    requireAuth,
    requireRoles('SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      const rbac = req.rbac!;
      const body = req.body ?? {};

      const entityName = cleanText(body.entityName, 200);
      const commercialName = cleanText(body.commercialName, 120) || 'AULEVORA — Academia Digital';
      const rfc = cleanText(body.rfc, 24).toUpperCase();
      const address = cleanText(body.address, 320);
      const privacyEmail = cleanText(body.privacyEmail, 160);
      const supportEmail = cleanText(body.supportEmail, 160);
      const phone = cleanText(body.phone, 40);
      const websiteUrl = cleanText(body.websiteUrl, 240);
      const dataOfficerName = cleanText(body.dataOfficerName, 160);
      const jurisdiction = cleanText(body.jurisdiction, 160);
      const emailProviderStatus = ALLOWED_PROVIDER_STATUSES.includes(body.emailProviderStatus)
        ? (body.emailProviderStatus as TechProviderConnectionStatus)
        : 'not_connected';
      const emailProviderName = cleanText(body.emailProviderName, 120);
      const paymentGatewayStatus = ALLOWED_PROVIDER_STATUSES.includes(body.paymentGatewayStatus)
        ? (body.paymentGatewayStatus as TechProviderConnectionStatus)
        : 'not_connected';
      const paymentGatewayName = cleanText(body.paymentGatewayName, 120);
      const analyticsStatus = ALLOWED_PROVIDER_STATUSES.includes(body.analyticsStatus)
        ? (body.analyticsStatus as TechProviderConnectionStatus)
        : 'not_connected';
      const analyticsName = cleanText(body.analyticsName, 120);
      const hostingNotes =
        cleanText(body.hostingNotes, 320) ||
        'Entorno gestionado en Google Cloud / AI Studio (dominio propio pendiente de definir)';

      try {
        const existingCfg = await firestoreRestGet('legalSettings/entityConfig', rbac.bearerToken);
        const fields = {
          entityName: toFsString(entityName),
          commercialName: toFsString(commercialName),
          rfc: toFsString(rfc),
          address: toFsString(address),
          privacyEmail: toFsString(privacyEmail),
          supportEmail: toFsString(supportEmail),
          phone: toFsString(phone),
          websiteUrl: toFsString(websiteUrl),
          dataOfficerName: toFsString(dataOfficerName),
          jurisdiction: toFsString(jurisdiction),
          emailProviderStatus: toFsString(emailProviderStatus),
          emailProviderName: toFsString(emailProviderName),
          paymentGatewayStatus: toFsString(paymentGatewayStatus),
          paymentGatewayName: toFsString(paymentGatewayName),
          analyticsStatus: toFsString(analyticsStatus),
          analyticsName: toFsString(analyticsName),
          hostingNotes: toFsString(hostingNotes),
          updatedBy: toFsString(rbac.email),
        };

        const write: FirestoreCommitWrite = existingCfg
          ? {
              currentDocument: { exists: true },
              update: { name: firestoreDocName('legalSettings/entityConfig'), fields },
              updateMask: { fieldPaths: Object.keys(fields) },
              updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
            }
          : {
              currentDocument: { exists: false },
              update: { name: firestoreDocName('legalSettings/entityConfig'), fields },
              updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
            };

        const audit = makeAuditLogWrite({
          actorUid: rbac.uid,
          actorEmail: rbac.email,
          action: 'LEGAL_ENTITY_UPDATED',
          targetCollection: 'legalSettings',
          targetId: 'entityConfig',
          summary: `Datos legales del responsable y proveedores tecnológicos actualizados (${entityName || 'Razón social pendiente'})`,
        });

        await firestoreRestCommit([write, audit], rbac.bearerToken);
        res.json({ ok: true });
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : 'No fue posible guardar los datos legales.';
        res.status(500).json({ error: msg });
      }
    }
  );

  // 4. SUPER_ADMIN: Update ARCO / Privacy request status & response note
  app.post(
    '/api/control/legal/privacy-requests/:requestId',
    requireAuth,
    requireRoles('SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      const rbac = req.rbac!;
      const requestId = typeof req.params.requestId === 'string' ? req.params.requestId.trim() : '';
      const status = req.body?.status;
      const responseNote = cleanText(req.body?.responseNote, 800);

      if (!SAFE_ID_REGEX.test(requestId) || !ALLOWED_PRIVACY_STATUSES.includes(status)) {
        res.status(400).json({ error: 'Folio o estado de solicitud ARCO inválido.' });
        return;
      }

      try {
        const existingReq = await firestoreRestGet(`privacyRequests/${requestId}`, rbac.bearerToken);
        if (!existingReq) {
          res.status(404).json({ error: 'Solicitud de privacidad no encontrada.' });
          return;
        }
        const applicantEmail = readFsString(existingReq, 'email') || requestId;

        await firestoreRestCommit(
          [
            {
              currentDocument: { exists: true },
              update: {
                name: firestoreDocName(`privacyRequests/${requestId}`),
                fields: {
                  status: toFsString(status),
                  responseNote: toFsString(responseNote),
                  handledBy: toFsString(rbac.email),
                },
              },
              updateMask: { fieldPaths: ['status', 'responseNote', 'handledBy'] },
              updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
            },
            makeAuditLogWrite({
              actorUid: rbac.uid,
              actorEmail: rbac.email,
              action: 'PRIVACY_REQUEST_UPDATED',
              targetCollection: 'privacyRequests',
              targetId: requestId,
              summary: `Solicitud ARCO de ${applicantEmail} actualizada a estado "${status}"`,
            }),
          ],
          rbac.bearerToken
        );

        res.json({ ok: true, requestId, status });
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : 'No fue posible actualizar la solicitud ARCO.';
        res.status(500).json({ error: msg });
      }
    }
  );

  // 5. Verified User: Record immutable evidence of legal acceptance (never fabricates ungranted consents)
  app.post('/api/legal/consents', requireAuth, async (req: AuthenticatedRequest, res) => {
    const rbac = req.rbac!;
    const body = req.body ?? {};
    const context = body.context as ConsentContext;

    if (!ALLOWED_CONTEXTS.includes(context)) {
      res.status(400).json({ error: 'Contexto de aceptación legal no válido.' });
      return;
    }

    const termsAccepted = body.termsAccepted === true;
    const privacyNoticeAcknowledged = body.privacyNoticeAcknowledged === true;
    const educationContractAccepted = body.educationContractAccepted === true;
    // Never record marketing consent unless explicitly granted as boolean true
    const marketingOptIn = body.marketingOptIn === true;
    const ageDeclaration: AgeDeclaration =
      body.ageDeclaration === 'minor_with_guardian' ? 'minor_with_guardian' : 'adult_18_plus';
    const guardianName = cleanText(body.guardianName, 120);
    const guardianEmail = cleanText(body.guardianEmail, 160).toLowerCase();

    if (!privacyNoticeAcknowledged) {
      res.status(400).json({
        error: 'Debes confirmar que el Aviso de Privacidad fue puesto a tu disposición.',
      });
      return;
    }

    if ((context === 'enrollment' || context === 'workshop' || context === 'checkout_preview') && !termsAccepted) {
      res.status(400).json({
        error: 'Debes aceptar explícitamente los Términos y Condiciones para continuar.',
      });
      return;
    }

    if ((context === 'enrollment' || context === 'checkout_preview') && !educationContractAccepted) {
      res.status(400).json({
        error: 'Debes aceptar las Condiciones de Contratación Educativa para continuar.',
      });
      return;
    }

    if (ageDeclaration === 'minor_with_guardian') {
      if (guardianName.length < 2 || !EMAIL_REGEX.test(guardianEmail)) {
        res.status(400).json({
          error:
            'Para participantes menores de 18 años es obligatorio registrar el nombre completo y correo electrónico válido de madre, padre o tutor legal.',
        });
        return;
      }
      if (body.guardianAuthorized !== true) {
        res.status(400).json({
          error:
            'Un menor de edad no puede aceptar contratos por sí solo. Se requiere la confirmación expresa del padre, madre o tutor.',
        });
        return;
      }
    }

    const termsVersion = cleanText(body.termsVersion, 32) || '0.1-draft';
    const privacyVersion = cleanText(body.privacyVersion, 32) || '0.1-draft';
    const educationContractVersion = cleanText(body.educationContractVersion, 32) || '0.1-draft';
    const consentId = `consent_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;

    const fields: Record<string, import('./firebaseAuthVerify.ts').FirestoreRestValue> = {
      userId: toFsString(rbac.uid),
      userEmail: toFsString(rbac.email),
      context: toFsString(context),
      termsAccepted: toFsBool(termsAccepted),
      termsVersion: toFsString(termsVersion),
      privacyNoticeAcknowledged: toFsBool(privacyNoticeAcknowledged),
      privacyVersion: toFsString(privacyVersion),
      educationContractAccepted: toFsBool(educationContractAccepted),
      educationContractVersion: toFsString(educationContractVersion),
      marketingOptIn: toFsBool(marketingOptIn),
      ageDeclaration: toFsString(ageDeclaration),
    };

    if (ageDeclaration === 'minor_with_guardian') {
      fields.guardianName = toFsString(guardianName);
      fields.guardianEmail = toFsString(guardianEmail);
    }

    try {
      await firestoreRestCommit(
        [
          {
            currentDocument: { exists: false },
            update: {
              name: firestoreDocName(`legalConsents/${consentId}`),
              fields,
            },
            updateTransforms: [{ fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' }],
          },
        ],
        rbac.bearerToken
      );

      res.json({
        ok: true,
        consentId,
        recordedAt: new Date().toISOString(),
        marketingOptIn,
      });
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'No fue posible registrar la evidencia de aceptación legal.';
      res.status(500).json({ error: msg });
    }
  });
}
