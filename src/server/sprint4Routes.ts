import crypto from 'node:crypto';
import type { Express } from 'express';
import { getCourseById } from '../data/academyData.ts';
import { getBridgeByCatalogCourseId } from '../data/collectionBridge.ts';
import type { AuditActionType } from '../types/academy.ts';
import {
  firestoreDocName,
  firestoreRestCommit,
  firestoreRestDelete,
  firestoreRestGet,
  firestoreRestList,
  makeAuditLogWrite,
  readFsMapNumber,
  readFsNumber,
  readFsString,
  readFsStringArray,
  readFsTimestamp,
  requireAuth,
  requireRoles,
  toFsNumber,
  toFsString,
  type AuthenticatedRequest,
  type FirestoreCommitWrite,
  type ResolvedAuthContext,
} from './firebaseAuthVerify.ts';

const SAFE_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;
const EMAIL_REGEX = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const SAFE_HTTPS_URL_REGEX = /^https:\/\/[^\s]+$/;
const VALID_SCHOOLS = new Set([
  'ai-technology',
  'education-human',
  'design-creative',
  'media-production',
  'business-innovation',
]);
const VALID_MODALITIES = new Set([
  'En vivo síncrono',
  'Híbrido interactivo',
  'A tu ritmo guiado',
  'Laboratorio intensivo',
]);
const VALID_WORKSHOP_FORMATS = new Set([
  'Taller',
  'Seminario',
  'Masterclass',
  'Conferencia',
  'Evento online',
]);
const VALID_WORKSHOP_MODALITIES = new Set([
  'Online en vivo',
  'Híbrido',
  'Streaming interactivo',
]);

async function resolveCourseMeta(
  courseId: string,
  bearerToken: string
): Promise<{ id: string; code: string; title: string; schoolId: string } | null> {
  const staticCourse = getCourseById(courseId);
  if (staticCourse) {
    return {
      id: staticCourse.id,
      code: staticCourse.code,
      title: staticCourse.title,
      schoolId: staticCourse.schoolId,
    };
  }
  const managedDoc = await firestoreRestGet(`managedCourses/${courseId}`, bearerToken);
  if (!managedDoc) return null;
  const code = readFsString(managedDoc, 'code');
  const title = readFsString(managedDoc, 'title');
  const schoolId = readFsString(managedDoc, 'schoolId');
  if (!code || !title || !schoolId) return null;
  return { id: courseId, code, title, schoolId };
}

async function verifyInstructorOwnsCourse(
  rbac: ResolvedAuthContext,
  courseId: string
): Promise<boolean> {
  if (rbac.role === 'SUPER_ADMIN') return true;
  if (rbac.role !== 'INSTRUCTOR') return false;
  const assignment = await firestoreRestGet(
    `instructorAssignments/${rbac.uid}_${courseId}`,
    rbac.bearerToken
  );
  if (assignment && readFsString(assignment, 'status') === 'active') return true;
  const userDoc = await firestoreRestGet(`users/${rbac.uid}`, rbac.bearerToken);
  const assignedCourses = readFsStringArray(userDoc, 'assignedCourses');
  return assignedCourses.includes(courseId);
}

function sanitizeOptionalHttpsUrl(raw: unknown): { ok: boolean; value: string } {
  if (raw === undefined || raw === null) return { ok: true, value: '' };
  if (typeof raw !== 'string') return { ok: false, value: '' };
  const trimmed = raw.trim().slice(0, 500);
  if (!trimmed) return { ok: true, value: '' };
  if (!SAFE_HTTPS_URL_REGEX.test(trimmed)) return { ok: false, value: '' };
  return { ok: true, value: trimmed };
}

export function registerSprint4Routes(app: Express): void {
  // =========================================================================
  // 1. INSTRUCTOR INVITATIONS (SUPER_ADMIN creates/revokes; invited user atomically accepts)
  // =========================================================================
  app.post(
    '/api/control/invitations',
    requireAuth,
    requireRoles('SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const email =
          typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
        const fullName =
          typeof req.body?.fullName === 'string' ? req.body.fullName.trim().slice(0, 120) : '';
        const specialty =
          typeof req.body?.specialty === 'string' ? req.body.specialty.trim().slice(0, 120) : '';
        const notes =
          typeof req.body?.notes === 'string' ? req.body.notes.trim().slice(0, 400) : '';

        if (!EMAIL_REGEX.test(email) || email.length > 160) {
          res.status(400).json({ error: 'Ingresa un correo electrónico válido para el docente.' });
          return;
        }
        if (fullName.length < 2 || specialty.length < 2) {
          res.status(400).json({
            error: 'Completa el nombre completo y la especialidad académica del docente.',
          });
          return;
        }

        const inviteId = `inv_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
        const writes: FirestoreCommitWrite[] = [
          {
            currentDocument: { exists: false },
            update: {
              name: firestoreDocName(`instructorInvitations/${inviteId}`),
              fields: {
                email: toFsString(email),
                fullName: toFsString(fullName),
                specialty: toFsString(specialty),
                status: toFsString('pending'),
                invitedBy: toFsString(rbac.email),
                notes: toFsString(notes),
              },
            },
            updateTransforms: [
              { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
              { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
            ],
          },
          makeAuditLogWrite({
            actorUid: rbac.uid,
            actorEmail: rbac.email,
            action: 'INSTRUCTOR_INVITED' as AuditActionType,
            targetCollection: 'instructorInvitations',
            targetId: inviteId,
            summary: `Invitación docente emitida para ${fullName} (${email}) — ${specialty}`,
          }),
        ];

        await firestoreRestCommit(writes, rbac.bearerToken);
        res.json({ ok: true, id: inviteId, email });
      } catch (err) {
        res.status(500).json({
          error: err instanceof Error ? err.message : 'Error creando invitación docente.',
        });
      }
    }
  );

  app.patch(
    '/api/control/invitations/:inviteId',
    requireAuth,
    requireRoles('SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const inviteId = String(req.params.inviteId || '').trim();
        const status = typeof req.body?.status === 'string' ? req.body.status.trim() : '';

        if (!SAFE_ID_REGEX.test(inviteId)) {
          res.status(400).json({ error: 'Identificador de invitación inválido.' });
          return;
        }
        if (status !== 'revoked' && status !== 'pending') {
          res.status(400).json({ error: 'Estado de invitación no válido.' });
          return;
        }

        const existing = await firestoreRestGet(
          `instructorInvitations/${inviteId}`,
          rbac.bearerToken
        );
        if (!existing) {
          res.status(404).json({ error: 'Invitación no encontrada.' });
          return;
        }
        const invitedEmail = readFsString(existing, 'email') || inviteId;

        const writes: FirestoreCommitWrite[] = [
          {
            currentDocument: { exists: true },
            update: {
              name: firestoreDocName(`instructorInvitations/${inviteId}`),
              fields: { status: toFsString(status) },
            },
            updateMask: { fieldPaths: ['status'] },
            updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
          },
          makeAuditLogWrite({
            actorUid: rbac.uid,
            actorEmail: rbac.email,
            action: 'INSTRUCTOR_INVITE_REVOKED' as AuditActionType,
            targetCollection: 'instructorInvitations',
            targetId: inviteId,
            summary: `Invitación docente ${status === 'revoked' ? 'revocada' : 'reactivada'} para ${invitedEmail}`,
          }),
        ];

        await firestoreRestCommit(writes, rbac.bearerToken);
        res.json({ ok: true, inviteId, status });
      } catch (err) {
        res.status(500).json({
          error: err instanceof Error ? err.message : 'Error actualizando invitación.',
        });
      }
    }
  );

  app.post('/api/rbac/accept-invite', requireAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const rbac = req.rbac!;
      if (rbac.role !== 'STUDENT') {
        res.status(400).json({ error: 'Tu cuenta ya posee permisos avanzados.' });
        return;
      }
      const inviteId = typeof req.body?.inviteId === 'string' ? req.body.inviteId.trim() : '';
      if (!SAFE_ID_REGEX.test(inviteId)) {
        res.status(400).json({ error: 'Código de invitación inválido.' });
        return;
      }

      const inviteDoc = await firestoreRestGet(
        `instructorInvitations/${inviteId}`,
        rbac.bearerToken
      );
      if (!inviteDoc) {
        res.status(404).json({ error: 'Invitación no encontrada o sin acceso autorizado.' });
        return;
      }
      const inviteEmail = (readFsString(inviteDoc, 'email') || '').toLowerCase();
      const inviteStatus = readFsString(inviteDoc, 'status');
      if (inviteEmail !== rbac.email || inviteStatus !== 'pending') {
        res.status(403).json({
          error: 'Esta invitación no corresponde a tu correo verificado o ya no está pendiente.',
        });
        return;
      }

      const writes: FirestoreCommitWrite[] = [
        {
          currentDocument: { exists: true },
          update: {
            name: firestoreDocName(`users/${rbac.uid}`),
            fields: {
              role: toFsString('INSTRUCTOR'),
              acceptedInviteId: toFsString(inviteId),
            },
          },
          updateMask: { fieldPaths: ['role', 'acceptedInviteId'] },
          updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
        },
        {
          currentDocument: { exists: true },
          update: {
            name: firestoreDocName(`instructorInvitations/${inviteId}`),
            fields: {
              status: toFsString('accepted'),
              acceptedByUid: toFsString(rbac.uid),
            },
          },
          updateMask: { fieldPaths: ['status', 'acceptedByUid'] },
          updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
        },
      ];

      await firestoreRestCommit(writes, rbac.bearerToken);
      res.json({ ok: true, role: 'INSTRUCTOR', defaultPortal: 'faculty' });
    } catch (err) {
      res.status(500).json({
        error: err instanceof Error ? err.message : 'No fue posible aceptar la invitación docente.',
      });
    }
  });

  // =========================================================================
  // 2. NEXUS ADMIN — MANAGED COURSES & WORKSHOPS
  // =========================================================================
  app.post(
    '/api/admin/courses',
    requireAuth,
    requireRoles('SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const requestedId =
          typeof req.body?.id === 'string' && req.body.id.trim() ? req.body.id.trim() : '';
        const code = typeof req.body?.code === 'string' ? req.body.code.trim().slice(0, 24) : '';
        const title = typeof req.body?.title === 'string' ? req.body.title.trim().slice(0, 140) : '';
        const schoolId = typeof req.body?.schoolId === 'string' ? req.body.schoolId.trim() : '';
        const level =
          typeof req.body?.level === 'string'
            ? req.body.level.trim().slice(0, 48)
            : 'AULEVORA 01 — STARTER';
        const durationLabel =
          typeof req.body?.durationLabel === 'string'
            ? req.body.durationLabel.trim().slice(0, 64)
            : '';
        const totalHours = Number(req.body?.totalHours ?? 0);
        const modality = typeof req.body?.modality === 'string' ? req.body.modality.trim() : '';
        const publicationStatus =
          typeof req.body?.publicationStatus === 'string'
            ? req.body.publicationStatus.trim()
            : 'draft';
        const summary =
          typeof req.body?.summary === 'string' ? req.body.summary.trim().slice(0, 400) : '';
        const description =
          typeof req.body?.description === 'string'
            ? req.body.description.trim().slice(0, 1200)
            : '';

        if (code.length < 3 || title.length < 3 || !VALID_SCHOOLS.has(schoolId)) {
          res.status(400).json({ error: 'Verifica código, título y escuela del curso.' });
          return;
        }
        if (
          !VALID_MODALITIES.has(modality) ||
          !Number.isFinite(totalHours) ||
          totalHours < 1 ||
          totalHours > 1000
        ) {
          res.status(400).json({ error: 'Modalidad o carga horaria inválida.' });
          return;
        }
        if (
          publicationStatus !== 'draft' &&
          publicationStatus !== 'published' &&
          publicationStatus !== 'archived'
        ) {
          res.status(400).json({ error: 'Estado de publicación inválido.' });
          return;
        }
        if (summary.length < 10 || description.length < 10 || durationLabel.length < 2) {
          res.status(400).json({
            error: 'Completa duración, resumen (mín. 10 caracteres) y descripción académica.',
          });
          return;
        }

        const courseId =
          requestedId && SAFE_ID_REGEX.test(requestedId)
            ? requestedId
            : `crs_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
        const existing = await firestoreRestGet(`managedCourses/${courseId}`, rbac.bearerToken);

        const writes: FirestoreCommitWrite[] = [];
        if (existing) {
          writes.push({
            currentDocument: { exists: true },
            update: {
              name: firestoreDocName(`managedCourses/${courseId}`),
              fields: {
                code: toFsString(code),
                title: toFsString(title),
                schoolId: toFsString(schoolId),
                level: toFsString(level),
                durationLabel: toFsString(durationLabel),
                totalHours: toFsNumber(totalHours),
                modality: toFsString(modality),
                publicationStatus: toFsString(publicationStatus),
                summary: toFsString(summary),
                description: toFsString(description),
              },
            },
            updateMask: {
              fieldPaths: [
                'code',
                'title',
                'schoolId',
                'level',
                'durationLabel',
                'totalHours',
                'modality',
                'publicationStatus',
                'summary',
                'description',
              ],
            },
            updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
          });
        } else {
          writes.push({
            currentDocument: { exists: false },
            update: {
              name: firestoreDocName(`managedCourses/${courseId}`),
              fields: {
                code: toFsString(code),
                title: toFsString(title),
                schoolId: toFsString(schoolId),
                level: toFsString(level),
                durationLabel: toFsString(durationLabel),
                totalHours: toFsNumber(totalHours),
                modality: toFsString(modality),
                publicationStatus: toFsString(publicationStatus),
                summary: toFsString(summary),
                description: toFsString(description),
                createdBy: toFsString(rbac.email),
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
            action: 'COURSE_MANAGED' as AuditActionType,
            targetCollection: 'managedCourses',
            targetId: courseId,
            summary: `${existing ? 'Actualizado' : 'Creado'} curso ${code} (${title}) — estado: ${publicationStatus}`,
          })
        );

        await firestoreRestCommit(writes, rbac.bearerToken);
        res.json({ ok: true, id: courseId });
      } catch (err) {
        res.status(500).json({
          error: err instanceof Error ? err.message : 'Error guardando curso administrado.',
        });
      }
    }
  );

  app.post(
    '/api/admin/workshops',
    requireAuth,
    requireRoles('SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const requestedId =
          typeof req.body?.id === 'string' && req.body.id.trim() ? req.body.id.trim() : '';
        const code = typeof req.body?.code === 'string' ? req.body.code.trim().slice(0, 24) : '';
        const title = typeof req.body?.title === 'string' ? req.body.title.trim().slice(0, 140) : '';
        const format = typeof req.body?.format === 'string' ? req.body.format.trim() : '';
        const schoolId = typeof req.body?.schoolId === 'string' ? req.body.schoolId.trim() : '';
        const scheduleLabel =
          typeof req.body?.scheduleLabel === 'string'
            ? req.body.scheduleLabel.trim().slice(0, 80)
            : '';
        const durationLabel =
          typeof req.body?.durationLabel === 'string'
            ? req.body.durationLabel.trim().slice(0, 64)
            : '';
        const modality = typeof req.body?.modality === 'string' ? req.body.modality.trim() : '';
        const publicationStatus =
          typeof req.body?.publicationStatus === 'string'
            ? req.body.publicationStatus.trim()
            : 'draft';
        const description =
          typeof req.body?.description === 'string'
            ? req.body.description.trim().slice(0, 1000)
            : '';

        if (
          code.length < 3 ||
          title.length < 3 ||
          !VALID_WORKSHOP_FORMATS.has(format) ||
          !VALID_SCHOOLS.has(schoolId) ||
          !VALID_WORKSHOP_MODALITIES.has(modality)
        ) {
          res.status(400).json({ error: 'Verifica los datos obligatorios del taller.' });
          return;
        }
        if (
          publicationStatus !== 'draft' &&
          publicationStatus !== 'published' &&
          publicationStatus !== 'archived'
        ) {
          res.status(400).json({ error: 'Estado de publicación inválido.' });
          return;
        }
        if (scheduleLabel.length < 2 || durationLabel.length < 2 || description.length < 10) {
          res.status(400).json({ error: 'Completa horario, duración y descripción del taller.' });
          return;
        }

        const workshopId =
          requestedId && SAFE_ID_REGEX.test(requestedId)
            ? requestedId
            : `ws_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
        const existing = await firestoreRestGet(
          `managedWorkshops/${workshopId}`,
          rbac.bearerToken
        );

        const writes: FirestoreCommitWrite[] = [];
        if (existing) {
          writes.push({
            currentDocument: { exists: true },
            update: {
              name: firestoreDocName(`managedWorkshops/${workshopId}`),
              fields: {
                code: toFsString(code),
                title: toFsString(title),
                format: toFsString(format),
                schoolId: toFsString(schoolId),
                scheduleLabel: toFsString(scheduleLabel),
                durationLabel: toFsString(durationLabel),
                modality: toFsString(modality),
                publicationStatus: toFsString(publicationStatus),
                description: toFsString(description),
              },
            },
            updateMask: {
              fieldPaths: [
                'code',
                'title',
                'format',
                'schoolId',
                'scheduleLabel',
                'durationLabel',
                'modality',
                'publicationStatus',
                'description',
              ],
            },
            updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
          });
        } else {
          writes.push({
            currentDocument: { exists: false },
            update: {
              name: firestoreDocName(`managedWorkshops/${workshopId}`),
              fields: {
                code: toFsString(code),
                title: toFsString(title),
                format: toFsString(format),
                schoolId: toFsString(schoolId),
                scheduleLabel: toFsString(scheduleLabel),
                durationLabel: toFsString(durationLabel),
                modality: toFsString(modality),
                publicationStatus: toFsString(publicationStatus),
                description: toFsString(description),
                createdBy: toFsString(rbac.email),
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
            action: 'WORKSHOP_MANAGED' as AuditActionType,
            targetCollection: 'managedWorkshops',
            targetId: workshopId,
            summary: `${existing ? 'Actualizado' : 'Creado'} taller ${code} (${title}) — estado: ${publicationStatus}`,
          })
        );

        await firestoreRestCommit(writes, rbac.bearerToken);
        res.json({ ok: true, id: workshopId });
      } catch (err) {
        res.status(500).json({
          error: err instanceof Error ? err.message : 'Error guardando taller.',
        });
      }
    }
  );

  // =========================================================================
  // 3. NEXUS ADMIN — MEMBERSHIPS, PAYMENTS & CERTIFICATES (SUPER_ADMIN exclusive)
  // =========================================================================
  app.post(
    '/api/admin/memberships',
    requireAuth,
    requireRoles('SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const requestedId =
          typeof req.body?.id === 'string' && req.body.id.trim() ? req.body.id.trim() : '';
        const userId = typeof req.body?.userId === 'string' ? req.body.userId.trim() : '';
        const planName =
          typeof req.body?.planName === 'string' ? req.body.planName.trim().slice(0, 80) : '';
        const billingCycle =
          typeof req.body?.billingCycle === 'string' ? req.body.billingCycle.trim() : 'mensual';
        const amountUsd = Number(req.body?.amountUsd ?? 0);
        const status = typeof req.body?.status === 'string' ? req.body.status.trim() : 'active';

        if (!SAFE_ID_REGEX.test(userId) || planName.length < 2) {
          res.status(400).json({ error: 'Selecciona estudiante y nombre de plan válido.' });
          return;
        }
        if (
          billingCycle !== 'mensual' &&
          billingCycle !== 'trimestral' &&
          billingCycle !== 'anual'
        ) {
          res.status(400).json({ error: 'Ciclo de facturación inválido.' });
          return;
        }
        if (!Number.isFinite(amountUsd) || amountUsd < 0 || amountUsd > 100000) {
          res.status(400).json({ error: 'Monto inválido.' });
          return;
        }
        if (status !== 'active' && status !== 'paused' && status !== 'cancelled') {
          res.status(400).json({ error: 'Estado de membresía inválido.' });
          return;
        }

        const userDoc = await firestoreRestGet(`users/${userId}`, rbac.bearerToken);
        if (!userDoc) {
          res.status(404).json({ error: 'Estudiante no encontrado.' });
          return;
        }
        const studentName = readFsString(userDoc, 'displayName') || 'Estudiante';
        const membershipId =
          requestedId && SAFE_ID_REGEX.test(requestedId)
            ? requestedId
            : `mem_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
        const existing = await firestoreRestGet(`memberships/${membershipId}`, rbac.bearerToken);

        const writes: FirestoreCommitWrite[] = [];
        if (existing) {
          writes.push({
            currentDocument: { exists: true },
            update: {
              name: firestoreDocName(`memberships/${membershipId}`),
              fields: {
                planName: toFsString(planName),
                billingCycle: toFsString(billingCycle),
                amountUsd: toFsNumber(amountUsd),
                status: toFsString(status),
                managedBy: toFsString(rbac.email),
              },
            },
            updateMask: {
              fieldPaths: ['planName', 'billingCycle', 'amountUsd', 'status', 'managedBy'],
            },
            updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
          });
        } else {
          writes.push({
            currentDocument: { exists: false },
            update: {
              name: firestoreDocName(`memberships/${membershipId}`),
              fields: {
                userId: toFsString(userId),
                studentName: toFsString(studentName.slice(0, 120)),
                planName: toFsString(planName),
                billingCycle: toFsString(billingCycle),
                amountUsd: toFsNumber(amountUsd),
                status: toFsString(status),
                managedBy: toFsString(rbac.email),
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
            action: 'MEMBERSHIP_MANAGED' as AuditActionType,
            targetCollection: 'memberships',
            targetId: membershipId,
            summary: `Membresía ${planName} (${status}, $${amountUsd} USD) para ${studentName}`,
          })
        );

        await firestoreRestCommit(writes, rbac.bearerToken);
        res.json({ ok: true, id: membershipId });
      } catch (err) {
        res.status(500).json({
          error: err instanceof Error ? err.message : 'Error gestionando membresía.',
        });
      }
    }
  );

  app.post(
    '/api/admin/payments',
    requireAuth,
    requireRoles('SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const requestedId =
          typeof req.body?.id === 'string' && req.body.id.trim() ? req.body.id.trim() : '';
        const status = typeof req.body?.status === 'string' ? req.body.status.trim() : 'confirmed';
        if (
          status !== 'pending' &&
          status !== 'confirmed' &&
          status !== 'refunded' &&
          status !== 'void'
        ) {
          res.status(400).json({ error: 'Estado de pago inválido.' });
          return;
        }

        if (requestedId && SAFE_ID_REGEX.test(requestedId)) {
          const existing = await firestoreRestGet(`payments/${requestedId}`, rbac.bearerToken);
          if (!existing) {
            res.status(404).json({ error: 'Registro de pago no encontrado.' });
            return;
          }
          const referenceCode =
            typeof req.body?.referenceCode === 'string' && req.body.referenceCode.trim()
              ? req.body.referenceCode.trim().slice(0, 64)
              : readFsString(existing, 'referenceCode') || requestedId;

          const writes: FirestoreCommitWrite[] = [
            {
              currentDocument: { exists: true },
              update: {
                name: firestoreDocName(`payments/${requestedId}`),
                fields: {
                  status: toFsString(status),
                  referenceCode: toFsString(referenceCode),
                  recordedBy: toFsString(rbac.email),
                },
              },
              updateMask: { fieldPaths: ['status', 'referenceCode', 'recordedBy'] },
              updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
            },
            makeAuditLogWrite({
              actorUid: rbac.uid,
              actorEmail: rbac.email,
              action: 'PAYMENT_RECORDED' as AuditActionType,
              targetCollection: 'payments',
              targetId: requestedId,
              summary: `Estado de pago ${referenceCode} actualizado a ${status}`,
            }),
          ];
          await firestoreRestCommit(writes, rbac.bearerToken);
          res.json({ ok: true, id: requestedId });
          return;
        }

        const userId = typeof req.body?.userId === 'string' ? req.body.userId.trim() : '';
        const concept =
          typeof req.body?.concept === 'string' ? req.body.concept.trim().slice(0, 160) : '';
        const courseId =
          typeof req.body?.courseId === 'string' ? req.body.courseId.trim().slice(0, 80) : '';
        const amountUsd = Number(req.body?.amountUsd ?? 0);
        const paymentMethod =
          typeof req.body?.paymentMethod === 'string'
            ? req.body.paymentMethod.trim()
            : 'Transferencia';
        const referenceCode =
          typeof req.body?.referenceCode === 'string' && req.body.referenceCode.trim()
            ? req.body.referenceCode.trim().slice(0, 64)
            : `AU-PAY-${Date.now().toString().slice(-6)}`;

        if (!SAFE_ID_REGEX.test(userId) || concept.length < 3) {
          res.status(400).json({ error: 'Selecciona estudiante y concepto de pago válido.' });
          return;
        }
        if (!Number.isFinite(amountUsd) || amountUsd < 0 || amountUsd > 500000) {
          res.status(400).json({ error: 'Monto de pago inválido.' });
          return;
        }
        if (
          paymentMethod !== 'Transferencia' &&
          paymentMethod !== 'Tarjeta' &&
          paymentMethod !== 'Beca / Exención' &&
          paymentMethod !== 'Otro'
        ) {
          res.status(400).json({ error: 'Método de pago inválido.' });
          return;
        }

        const userDoc = await firestoreRestGet(`users/${userId}`, rbac.bearerToken);
        if (!userDoc) {
          res.status(404).json({ error: 'Estudiante no encontrado.' });
          return;
        }
        const studentName = readFsString(userDoc, 'displayName') || 'Estudiante';
        const paymentId = `pay_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;

        const fields: Record<string, ReturnType<typeof toFsString> | ReturnType<typeof toFsNumber>> = {
          userId: toFsString(userId),
          studentName: toFsString(studentName.slice(0, 120)),
          concept: toFsString(concept),
          amountUsd: toFsNumber(amountUsd),
          currency: toFsString('USD'),
          paymentMethod: toFsString(paymentMethod),
          referenceCode: toFsString(referenceCode),
          status: toFsString(status),
          recordedBy: toFsString(rbac.email),
        };
        if (courseId) {
          fields.courseId = toFsString(courseId);
        }

        const writes: FirestoreCommitWrite[] = [
          {
            currentDocument: { exists: false },
            update: {
              name: firestoreDocName(`payments/${paymentId}`),
              fields,
            },
            updateTransforms: [
              { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
              { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
            ],
          },
          makeAuditLogWrite({
            actorUid: rbac.uid,
            actorEmail: rbac.email,
            action: 'PAYMENT_RECORDED' as AuditActionType,
            targetCollection: 'payments',
            targetId: paymentId,
            summary: `Pago ${status} de $${amountUsd} USD (${referenceCode}) registrado para ${studentName}`,
          }),
        ];

        await firestoreRestCommit(writes, rbac.bearerToken);
        res.json({ ok: true, id: paymentId });
      } catch (err) {
        res.status(500).json({
          error: err instanceof Error ? err.message : 'Error registrando pago.',
        });
      }
    }
  );

  app.post(
    '/api/admin/certificates',
    requireAuth,
    requireRoles('SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const requestedId =
          typeof req.body?.id === 'string' && req.body.id.trim() ? req.body.id.trim() : '';
        const status = typeof req.body?.status === 'string' ? req.body.status.trim() : 'issued';

        if (status !== 'issued' && status !== 'revoked') {
          res.status(400).json({ error: 'Estado de certificado inválido.' });
          return;
        }

        if (requestedId && SAFE_ID_REGEX.test(requestedId)) {
          const existing = await firestoreRestGet(`certificates/${requestedId}`, rbac.bearerToken);
          if (!existing) {
            res.status(404).json({ error: 'Certificado no encontrado.' });
            return;
          }
          const code = readFsString(existing, 'verificationCode') || requestedId;
          const writes: FirestoreCommitWrite[] = [
            {
              currentDocument: { exists: true },
              update: {
                name: firestoreDocName(`certificates/${requestedId}`),
                fields: {
                  status: toFsString(status),
                  issuedBy: toFsString(rbac.email),
                },
              },
              updateMask: { fieldPaths: ['status', 'issuedBy'] },
              updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
            },
            makeAuditLogWrite({
              actorUid: rbac.uid,
              actorEmail: rbac.email,
              action: 'CERTIFICATE_ISSUED' as AuditActionType,
              targetCollection: 'certificates',
              targetId: requestedId,
              summary: `Certificado ${code} actualizado a estado ${status}`,
            }),
          ];
          await firestoreRestCommit(writes, rbac.bearerToken);
          res.json({ ok: true, id: requestedId });
          return;
        }

        const userId = typeof req.body?.userId === 'string' ? req.body.userId.trim() : '';
        const courseId = typeof req.body?.courseId === 'string' ? req.body.courseId.trim() : '';
        if (!SAFE_ID_REGEX.test(userId) || !SAFE_ID_REGEX.test(courseId)) {
          res.status(400).json({ error: 'Selecciona estudiante y curso válidos.' });
          return;
        }

        const [userDoc, courseMeta] = await Promise.all([
          firestoreRestGet(`users/${userId}`, rbac.bearerToken),
          resolveCourseMeta(courseId, rbac.bearerToken),
        ]);
        if (!userDoc || !courseMeta) {
          res.status(404).json({ error: 'Estudiante o curso no encontrado.' });
          return;
        }

        const studentName = readFsString(userDoc, 'displayName') || 'Estudiante';
        const certId = `cert_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
        const verificationCode = `AU-CERT-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;

        const writes: FirestoreCommitWrite[] = [
          {
            currentDocument: { exists: false },
            update: {
              name: firestoreDocName(`certificates/${certId}`),
              fields: {
                userId: toFsString(userId),
                studentName: toFsString(studentName.slice(0, 120)),
                courseId: toFsString(courseMeta.id),
                courseCode: toFsString(courseMeta.code),
                courseTitle: toFsString(courseMeta.title),
                schoolId: toFsString(courseMeta.schoolId),
                verificationCode: toFsString(verificationCode),
                status: toFsString('issued'),
                issuedBy: toFsString(rbac.email),
              },
            },
            updateTransforms: [
              { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
              { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
            ],
          },
          makeAuditLogWrite({
            actorUid: rbac.uid,
            actorEmail: rbac.email,
            action: 'CERTIFICATE_ISSUED' as AuditActionType,
            targetCollection: 'certificates',
            targetId: certId,
            summary: `Certificado ${verificationCode} emitido a ${studentName} en ${courseMeta.code}`,
          }),
        ];

        await firestoreRestCommit(writes, rbac.bearerToken);
        res.json({ ok: true, id: certId, verificationCode });
      } catch (err) {
        res.status(500).json({
          error: err instanceof Error ? err.message : 'Error emitiendo certificado.',
        });
      }
    }
  );

  // =========================================================================
  // 4. NEXUS FACULTY — LESSONS, ASSESSMENTS, GRADES & LIVE SESSIONS
  // =========================================================================
  app.post(
    '/api/faculty/lessons',
    requireAuth,
    requireRoles('INSTRUCTOR', 'SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const courseId = typeof req.body?.courseId === 'string' ? req.body.courseId.trim() : '';
        const lessonIdInput =
          typeof req.body?.id === 'string' && req.body.id.trim() ? req.body.id.trim() : '';
        const moduleCode =
          typeof req.body?.moduleCode === 'string' ? req.body.moduleCode.trim().slice(0, 24) : '';
        const moduleTitle =
          typeof req.body?.moduleTitle === 'string'
            ? req.body.moduleTitle.trim().slice(0, 140)
            : '';
        const title = typeof req.body?.title === 'string' ? req.body.title.trim().slice(0, 140) : '';
        const content =
          typeof req.body?.content === 'string' ? req.body.content.trim().slice(0, 3000) : '';
        const orderIndex = Number(req.body?.orderIndex ?? 1);
        const durationMinutes = Number(req.body?.durationMinutes ?? 45);
        const status = typeof req.body?.status === 'string' ? req.body.status.trim() : 'published';

        if (!SAFE_ID_REGEX.test(courseId)) {
          res.status(400).json({ error: 'Curso inválido.' });
          return;
        }
        const allowed = await verifyInstructorOwnsCourse(rbac, courseId);
        if (!allowed) {
          res.status(403).json({ error: 'No tienes una asignación activa para gestionar este curso.' });
          return;
        }
        if (moduleCode.length < 2 || moduleTitle.length < 3 || title.length < 3 || content.length < 10) {
          res.status(400).json({ error: 'Completa módulo, título y contenido de la lección.' });
          return;
        }
        if (
          !Number.isFinite(orderIndex) ||
          orderIndex < 1 ||
          orderIndex > 200 ||
          !Number.isFinite(durationMinutes) ||
          durationMinutes < 5 ||
          durationMinutes > 600
        ) {
          res.status(400).json({ error: 'Orden o duración de lección fuera de rango.' });
          return;
        }
        if (status !== 'draft' && status !== 'published') {
          res.status(400).json({ error: 'Estado de lección inválido.' });
          return;
        }

        const lessonId =
          lessonIdInput && SAFE_ID_REGEX.test(lessonIdInput)
            ? lessonIdInput
            : `les_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
        const existing = await firestoreRestGet(
          `courses/${courseId}/lessons/${lessonId}`,
          rbac.bearerToken
        );

        const writes: FirestoreCommitWrite[] = existing
          ? [
              {
                currentDocument: { exists: true },
                update: {
                  name: firestoreDocName(`courses/${courseId}/lessons/${lessonId}`),
                  fields: {
                    moduleCode: toFsString(moduleCode),
                    moduleTitle: toFsString(moduleTitle),
                    title: toFsString(title),
                    content: toFsString(content),
                    orderIndex: toFsNumber(Math.round(orderIndex)),
                    durationMinutes: toFsNumber(Math.round(durationMinutes)),
                    status: toFsString(status),
                  },
                },
                updateMask: {
                  fieldPaths: [
                    'moduleCode',
                    'moduleTitle',
                    'title',
                    'content',
                    'orderIndex',
                    'durationMinutes',
                    'status',
                  ],
                },
                updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
              },
            ]
          : [
              {
                currentDocument: { exists: false },
                update: {
                  name: firestoreDocName(`courses/${courseId}/lessons/${lessonId}`),
                  fields: {
                    courseId: toFsString(courseId),
                    moduleCode: toFsString(moduleCode),
                    moduleTitle: toFsString(moduleTitle),
                    title: toFsString(title),
                    content: toFsString(content),
                    orderIndex: toFsNumber(Math.round(orderIndex)),
                    durationMinutes: toFsNumber(Math.round(durationMinutes)),
                    status: toFsString(status),
                    instructorUid: toFsString(rbac.uid),
                    instructorName: toFsString(rbac.displayName.slice(0, 120)),
                  },
                },
                updateTransforms: [
                  { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
                  { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
                ],
              },
            ];

        await firestoreRestCommit(writes, rbac.bearerToken);
        res.json({ ok: true, id: lessonId });
      } catch (err) {
        res.status(500).json({
          error: err instanceof Error ? err.message : 'Error guardando lección.',
        });
      }
    }
  );

  app.delete(
    '/api/faculty/lessons/:courseId/:lessonId',
    requireAuth,
    requireRoles('INSTRUCTOR', 'SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const courseId = String(req.params.courseId || '').trim();
        const lessonId = String(req.params.lessonId || '').trim();
        if (!SAFE_ID_REGEX.test(courseId) || !SAFE_ID_REGEX.test(lessonId)) {
          res.status(400).json({ error: 'Identificadores inválidos.' });
          return;
        }
        if (!(await verifyInstructorOwnsCourse(rbac, courseId))) {
          res.status(403).json({ error: 'Sin asignación activa en este curso.' });
          return;
        }
        await firestoreRestDelete(`courses/${courseId}/lessons/${lessonId}`, rbac.bearerToken);
        res.json({ ok: true });
      } catch (err) {
        res.status(500).json({
          error: err instanceof Error ? err.message : 'Error eliminando lección.',
        });
      }
    }
  );

  app.post(
    '/api/faculty/assessments',
    requireAuth,
    requireRoles('INSTRUCTOR', 'SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const courseId = typeof req.body?.courseId === 'string' ? req.body.courseId.trim() : '';
        const assessmentIdInput =
          typeof req.body?.id === 'string' && req.body.id.trim() ? req.body.id.trim() : '';
        const title = typeof req.body?.title === 'string' ? req.body.title.trim().slice(0, 140) : '';
        const assessmentType =
          typeof req.body?.assessmentType === 'string'
            ? req.body.assessmentType.trim()
            : 'Proyecto práctico';
        const instructions =
          typeof req.body?.instructions === 'string'
            ? req.body.instructions.trim().slice(0, 1500)
            : '';
        const maxScore = Number(req.body?.maxScore ?? 100);
        const dueDateLabel =
          typeof req.body?.dueDateLabel === 'string'
            ? req.body.dueDateLabel.trim().slice(0, 80)
            : '';
        const status = typeof req.body?.status === 'string' ? req.body.status.trim() : 'published';

        if (!SAFE_ID_REGEX.test(courseId)) {
          res.status(400).json({ error: 'Curso inválido.' });
          return;
        }
        const [allowed, courseMeta] = await Promise.all([
          verifyInstructorOwnsCourse(rbac, courseId),
          resolveCourseMeta(courseId, rbac.bearerToken),
        ]);
        if (!allowed) {
          res.status(403).json({ error: 'No tienes una asignación activa sobre este curso.' });
          return;
        }
        if (!courseMeta) {
          res.status(404).json({ error: 'Curso no encontrado.' });
          return;
        }
        if (
          title.length < 3 ||
          instructions.length < 10 ||
          dueDateLabel.length < 2 ||
          !Number.isFinite(maxScore) ||
          maxScore < 1 ||
          maxScore > 1000
        ) {
          res.status(400).json({ error: 'Completa título, instrucciones, puntaje y fecha de referencia.' });
          return;
        }
        if (
          assessmentType !== 'Quiz' &&
          assessmentType !== 'Proyecto práctico' &&
          assessmentType !== 'Entrega final' &&
          assessmentType !== 'Rúbrica'
        ) {
          res.status(400).json({ error: 'Tipo de evaluación no válido.' });
          return;
        }
        if (status !== 'draft' && status !== 'published') {
          res.status(400).json({ error: 'Estado de evaluación no válido.' });
          return;
        }

        const assessmentId =
          assessmentIdInput && SAFE_ID_REGEX.test(assessmentIdInput)
            ? assessmentIdInput
            : `asm_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
        const existing = await firestoreRestGet(
          `courses/${courseId}/assessments/${assessmentId}`,
          rbac.bearerToken
        );

        const writes: FirestoreCommitWrite[] = existing
          ? [
              {
                currentDocument: { exists: true },
                update: {
                  name: firestoreDocName(`courses/${courseId}/assessments/${assessmentId}`),
                  fields: {
                    title: toFsString(title),
                    assessmentType: toFsString(assessmentType),
                    instructions: toFsString(instructions),
                    maxScore: toFsNumber(maxScore),
                    dueDateLabel: toFsString(dueDateLabel),
                    status: toFsString(status),
                  },
                },
                updateMask: {
                  fieldPaths: [
                    'title',
                    'assessmentType',
                    'instructions',
                    'maxScore',
                    'dueDateLabel',
                    'status',
                  ],
                },
                updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
              },
            ]
          : [
              {
                currentDocument: { exists: false },
                update: {
                  name: firestoreDocName(`courses/${courseId}/assessments/${assessmentId}`),
                  fields: {
                    courseId: toFsString(courseMeta.id),
                    courseTitle: toFsString(courseMeta.title),
                    title: toFsString(title),
                    assessmentType: toFsString(assessmentType),
                    instructions: toFsString(instructions),
                    maxScore: toFsNumber(maxScore),
                    dueDateLabel: toFsString(dueDateLabel),
                    status: toFsString(status),
                    instructorUid: toFsString(rbac.uid),
                    instructorName: toFsString(rbac.displayName.slice(0, 120)),
                  },
                },
                updateTransforms: [
                  { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
                  { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
                ],
              },
            ];

        await firestoreRestCommit(writes, rbac.bearerToken);
        res.json({ ok: true, id: assessmentId });
      } catch (err) {
        res.status(500).json({
          error: err instanceof Error ? err.message : 'Error guardando evaluación.',
        });
      }
    }
  );

  app.delete(
    '/api/faculty/assessments/:courseId/:assessmentId',
    requireAuth,
    requireRoles('INSTRUCTOR', 'SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const courseId = String(req.params.courseId || '').trim();
        const assessmentId = String(req.params.assessmentId || '').trim();
        if (!SAFE_ID_REGEX.test(courseId) || !SAFE_ID_REGEX.test(assessmentId)) {
          res.status(400).json({ error: 'Identificadores inválidos.' });
          return;
        }
        if (!(await verifyInstructorOwnsCourse(rbac, courseId))) {
          res.status(403).json({ error: 'Sin asignación activa en este curso.' });
          return;
        }
        await firestoreRestDelete(
          `courses/${courseId}/assessments/${assessmentId}`,
          rbac.bearerToken
        );
        res.json({ ok: true });
      } catch (err) {
        res.status(500).json({
          error: err instanceof Error ? err.message : 'Error eliminando evaluación.',
        });
      }
    }
  );

  app.post(
    '/api/faculty/grades',
    requireAuth,
    requireRoles('INSTRUCTOR', 'SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const courseId = typeof req.body?.courseId === 'string' ? req.body.courseId.trim() : '';
        const assessmentId =
          typeof req.body?.assessmentId === 'string' ? req.body.assessmentId.trim() : '';
        const studentUid =
          typeof req.body?.studentUid === 'string' ? req.body.studentUid.trim() : '';
        const score = Number(req.body?.score ?? 0);
        const progressPercent = Number(req.body?.progressPercent ?? 0);
        const attendanceStatus =
          typeof req.body?.attendanceStatus === 'string'
            ? req.body.attendanceStatus.trim()
            : 'asistio';
        const feedback =
          typeof req.body?.feedback === 'string' ? req.body.feedback.trim().slice(0, 800) : '';

        if (
          !SAFE_ID_REGEX.test(courseId) ||
          !SAFE_ID_REGEX.test(assessmentId) ||
          !SAFE_ID_REGEX.test(studentUid)
        ) {
          res.status(400).json({ error: 'Identificadores inválidos.' });
          return;
        }
        if (!(await verifyInstructorOwnsCourse(rbac, courseId))) {
          res.status(403).json({ error: 'No tienes una asignación activa para calificar este curso.' });
          return;
        }
        if (
          attendanceStatus !== 'asistio' &&
          attendanceStatus !== 'pendiente' &&
          attendanceStatus !== 'ausente'
        ) {
          res.status(400).json({ error: 'Estado de asistencia inválido.' });
          return;
        }
        if (!Number.isFinite(progressPercent) || progressPercent < 0 || progressPercent > 100) {
          res.status(400).json({ error: 'El progreso académico debe estar entre 0 y 100.' });
          return;
        }

        const [assessmentDoc, studentAuthDoc] = await Promise.all([
          firestoreRestGet(`courses/${courseId}/assessments/${assessmentId}`, rbac.bearerToken),
          firestoreRestGet(`courses/${courseId}/authorizations/${studentUid}`, rbac.bearerToken),
        ]);
        if (!assessmentDoc) {
          res.status(404).json({ error: 'Evaluación no encontrada en este curso.' });
          return;
        }
        if (!studentAuthDoc || readFsString(studentAuthDoc, 'status') !== 'active') {
          res.status(400).json({
            error: 'El estudiante no posee una autorización activa en este curso.',
          });
          return;
        }

        const assessmentTitle = readFsString(assessmentDoc, 'title') || 'Evaluación';
        const maxScoreEntry = assessmentDoc.fields?.maxScore;
        const maxScore =
          maxScoreEntry && 'integerValue' in maxScoreEntry
            ? Number(maxScoreEntry.integerValue)
            : maxScoreEntry && 'doubleValue' in maxScoreEntry
            ? Number(maxScoreEntry.doubleValue)
            : 100;
        const studentName = readFsString(studentAuthDoc, 'studentName') || 'Estudiante';

        if (!Number.isFinite(score) || score < 0 || score > maxScore) {
          res.status(400).json({ error: `La calificación debe estar entre 0 y ${maxScore}.` });
          return;
        }

        const gradeId = `${assessmentId}_${studentUid}`;
        const existing = await firestoreRestGet(
          `courses/${courseId}/grades/${gradeId}`,
          rbac.bearerToken
        );

        const writes: FirestoreCommitWrite[] = existing
          ? [
              {
                currentDocument: { exists: true },
                update: {
                  name: firestoreDocName(`courses/${courseId}/grades/${gradeId}`),
                  fields: {
                    score: toFsNumber(score),
                    maxScore: toFsNumber(maxScore),
                    progressPercent: toFsNumber(Math.round(progressPercent)),
                    attendanceStatus: toFsString(attendanceStatus),
                    feedback: toFsString(feedback),
                    gradedByUid: toFsString(rbac.uid),
                    gradedByName: toFsString(rbac.displayName.slice(0, 120)),
                  },
                },
                updateMask: {
                  fieldPaths: [
                    'score',
                    'maxScore',
                    'progressPercent',
                    'attendanceStatus',
                    'feedback',
                    'gradedByUid',
                    'gradedByName',
                  ],
                },
                updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
              },
            ]
          : [
              {
                currentDocument: { exists: false },
                update: {
                  name: firestoreDocName(`courses/${courseId}/grades/${gradeId}`),
                  fields: {
                    courseId: toFsString(courseId),
                    assessmentId: toFsString(assessmentId),
                    assessmentTitle: toFsString(assessmentTitle.slice(0, 140)),
                    studentUid: toFsString(studentUid),
                    studentName: toFsString(studentName.slice(0, 120)),
                    score: toFsNumber(score),
                    maxScore: toFsNumber(maxScore),
                    progressPercent: toFsNumber(Math.round(progressPercent)),
                    attendanceStatus: toFsString(attendanceStatus),
                    feedback: toFsString(feedback),
                    gradedByUid: toFsString(rbac.uid),
                    gradedByName: toFsString(rbac.displayName.slice(0, 120)),
                  },
                },
                updateTransforms: [
                  { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
                  { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
                ],
              },
            ];

        await firestoreRestCommit(writes, rbac.bearerToken);
        res.json({ ok: true, id: gradeId });
      } catch (err) {
        res.status(500).json({
          error: err instanceof Error ? err.message : 'Error registrando calificación.',
        });
      }
    }
  );

  app.post(
    '/api/faculty/live-sessions',
    requireAuth,
    requireRoles('INSTRUCTOR', 'SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const courseId = typeof req.body?.courseId === 'string' ? req.body.courseId.trim() : '';
        const sessionIdInput =
          typeof req.body?.id === 'string' && req.body.id.trim() ? req.body.id.trim() : '';
        const title = typeof req.body?.title === 'string' ? req.body.title.trim().slice(0, 140) : '';
        const sessionType =
          typeof req.body?.sessionType === 'string' ? req.body.sessionType.trim() : 'Sesión LIVE';
        const scheduledDate =
          typeof req.body?.scheduledDate === 'string'
            ? req.body.scheduledDate.trim().slice(0, 32)
            : '';
        const startTime =
          typeof req.body?.startTime === 'string' ? req.body.startTime.trim().slice(0, 16) : '';
        const durationMinutes = Number(req.body?.durationMinutes ?? 60);
        const meetingCheck = sanitizeOptionalHttpsUrl(req.body?.meetingUrl);
        const recordingCheck = sanitizeOptionalHttpsUrl(req.body?.recordingUrl);
        const notes = typeof req.body?.notes === 'string' ? req.body.notes.trim().slice(0, 600) : '';
        const status = typeof req.body?.status === 'string' ? req.body.status.trim() : 'scheduled';

        if (!SAFE_ID_REGEX.test(courseId)) {
          res.status(400).json({ error: 'Curso inválido.' });
          return;
        }
        const [allowed, courseMeta] = await Promise.all([
          verifyInstructorOwnsCourse(rbac, courseId),
          resolveCourseMeta(courseId, rbac.bearerToken),
        ]);
        if (!allowed) {
          res.status(403).json({ error: 'No tienes una asignación activa sobre este curso.' });
          return;
        }
        if (!courseMeta) {
          res.status(404).json({ error: 'Curso no encontrado.' });
          return;
        }
        if (!meetingCheck.ok) {
          res.status(400).json({
            error: 'El enlace de sesión LIVE debe comenzar con https://.',
          });
          return;
        }
        if (!recordingCheck.ok) {
          res.status(400).json({
            error: 'El enlace de grabación debe comenzar con https://.',
          });
          return;
        }
        if (
          title.length < 3 ||
          scheduledDate.length < 8 ||
          startTime.length < 4 ||
          !Number.isFinite(durationMinutes) ||
          durationMinutes < 15 ||
          durationMinutes > 480
        ) {
          res.status(400).json({ error: 'Completa título, fecha, hora y duración de la sesión.' });
          return;
        }
        if (
          sessionType !== 'Clase regular' &&
          sessionType !== 'Sesión LIVE' &&
          sessionType !== 'Tutoría'
        ) {
          res.status(400).json({ error: 'Tipo de sesión inválido.' });
          return;
        }
        if (
          status !== 'scheduled' &&
          status !== 'live' &&
          status !== 'completed' &&
          status !== 'cancelled'
        ) {
          res.status(400).json({ error: 'Estado de sesión inválido.' });
          return;
        }

        const sessionId =
          sessionIdInput && SAFE_ID_REGEX.test(sessionIdInput)
            ? sessionIdInput
            : `sess_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
        const existing = await firestoreRestGet(
          `courses/${courseId}/liveSessions/${sessionId}`,
          rbac.bearerToken
        );

        const writes: FirestoreCommitWrite[] = existing
          ? [
              {
                currentDocument: { exists: true },
                update: {
                  name: firestoreDocName(`courses/${courseId}/liveSessions/${sessionId}`),
                  fields: {
                    title: toFsString(title),
                    sessionType: toFsString(sessionType),
                    scheduledDate: toFsString(scheduledDate),
                    startTime: toFsString(startTime),
                    durationMinutes: toFsNumber(Math.round(durationMinutes)),
                    meetingUrl: toFsString(meetingCheck.value),
                    recordingUrl: toFsString(recordingCheck.value),
                    notes: toFsString(notes),
                    status: toFsString(status),
                  },
                },
                updateMask: {
                  fieldPaths: [
                    'title',
                    'sessionType',
                    'scheduledDate',
                    'startTime',
                    'durationMinutes',
                    'meetingUrl',
                    'recordingUrl',
                    'notes',
                    'status',
                  ],
                },
                updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
              },
            ]
          : [
              {
                currentDocument: { exists: false },
                update: {
                  name: firestoreDocName(`courses/${courseId}/liveSessions/${sessionId}`),
                  fields: {
                    courseId: toFsString(courseMeta.id),
                    courseTitle: toFsString(courseMeta.title),
                    title: toFsString(title),
                    sessionType: toFsString(sessionType),
                    scheduledDate: toFsString(scheduledDate),
                    startTime: toFsString(startTime),
                    durationMinutes: toFsNumber(Math.round(durationMinutes)),
                    meetingUrl: toFsString(meetingCheck.value),
                    recordingUrl: toFsString(recordingCheck.value),
                    notes: toFsString(notes),
                    status: toFsString(status),
                    instructorUid: toFsString(rbac.uid),
                    instructorName: toFsString(rbac.displayName.slice(0, 120)),
                  },
                },
                updateTransforms: [
                  { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
                  { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
                ],
              },
            ];

        await firestoreRestCommit(writes, rbac.bearerToken);
        res.json({ ok: true, id: sessionId });
      } catch (err) {
        res.status(500).json({
          error: err instanceof Error ? err.message : 'Error programando sesión.',
        });
      }
    }
  );

  app.delete(
    '/api/faculty/live-sessions/:courseId/:sessionId',
    requireAuth,
    requireRoles('INSTRUCTOR', 'SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const courseId = String(req.params.courseId || '').trim();
        const sessionId = String(req.params.sessionId || '').trim();
        if (!SAFE_ID_REGEX.test(courseId) || !SAFE_ID_REGEX.test(sessionId)) {
          res.status(400).json({ error: 'Identificadores inválidos.' });
          return;
        }
        if (!(await verifyInstructorOwnsCourse(rbac, courseId))) {
          res.status(403).json({ error: 'Sin asignación activa en este curso.' });
          return;
        }
        await firestoreRestDelete(
          `courses/${courseId}/liveSessions/${sessionId}`,
          rbac.bearerToken
        );
        res.json({ ok: true });
      } catch (err) {
        res.status(500).json({
          error: err instanceof Error ? err.message : 'Error eliminando sesión.',
        });
      }
    }
  );

  // =========================================================================
  // 5. HUMAN ACCOMPANIMENT — PERSONALIZED STUDENT FEEDBACK & PROGRESS SUMMARY
  // =========================================================================
  app.get(
    '/api/faculty/course-students/:courseId',
    requireAuth,
    requireRoles('INSTRUCTOR', 'SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const courseId = String(req.params.courseId || '').trim();
        if (!SAFE_ID_REGEX.test(courseId)) {
          res.status(400).json({ error: 'Curso inválido.' });
          return;
        }
        if (!(await verifyInstructorOwnsCourse(rbac, courseId))) {
          res.status(403).json({ error: 'Sin asignación activa en este curso.' });
          return;
        }

        const bridge = getBridgeByCatalogCourseId(courseId);
        const collectionCode = bridge?.collectionCode ?? null;
        const [rosterDocs, feedbackDocs] = await Promise.all([
          firestoreRestList(`courses/${courseId}/authorizations`, rbac.bearerToken, 150).catch(
            () => []
          ),
          firestoreRestList(`courses/${courseId}/studentFeedback`, rbac.bearerToken, 150).catch(
            () => []
          ),
        ]);

        const feedbackByUid = new Map<
          string,
          { message: string; instructorName: string; updatedAt: string | null }
        >();
        for (const doc of feedbackDocs) {
          const sUid = readFsString(doc, 'studentUid');
          if (!sUid) continue;
          feedbackByUid.set(sUid, {
            message: readFsString(doc, 'message') ?? '',
            instructorName: readFsString(doc, 'instructorName') ?? 'Docente',
            updatedAt: readFsTimestamp(doc, 'updatedAt'),
          });
        }

        const students = await Promise.all(
          rosterDocs.map(async (authDoc) => {
            const studentUid = readFsString(authDoc, 'studentUid') ?? '';
            const studentName = readFsString(authDoc, 'studentName') || 'Estudiante';
            const status = readFsString(authDoc, 'status') === 'revoked' ? 'revoked' : 'active';
            const source = readFsString(authDoc, 'source') || 'direct';
            const authorizedAt = readFsTimestamp(authDoc, 'createdAt');

            let progressPercent = 0;
            let completedModulesCount = 0;
            let finalQuizScore: number | null = null;
            let lastActivityAt: string | null = authorizedAt;

            if (collectionCode && studentUid && SAFE_ID_REGEX.test(studentUid)) {
              const progDoc = await firestoreRestGet(
                `users/${studentUid}/courseProgress/${collectionCode}`,
                rbac.bearerToken
              ).catch(() => null);
              if (progDoc) {
                progressPercent = Math.round(readFsNumber(progDoc, 'progressPercent') || 0);
                completedModulesCount = readFsStringArray(progDoc, 'completedModules').length;
                finalQuizScore = readFsMapNumber(progDoc, 'quizScores', 'EXAMEN_FINAL');
                lastActivityAt = readFsTimestamp(progDoc, 'updatedAt') ?? lastActivityAt;
              }
            }

            return {
              studentUid,
              studentName,
              status,
              source,
              authorizedAt,
              progressPercent,
              completedModulesCount,
              totalModules: 6,
              finalQuizScore,
              lastActivityAt,
              feedback: studentUid ? feedbackByUid.get(studentUid) ?? null : null,
            };
          })
        );

        students.sort((a, b) => a.studentName.localeCompare(b.studentName));
        res.json({ ok: true, students });
      } catch (err) {
        res.status(500).json({
          error:
            err instanceof Error
              ? err.message
              : 'Error consultando el seguimiento de estudiantes del curso.',
        });
      }
    }
  );

  app.post(
    '/api/faculty/student-feedback',
    requireAuth,
    requireRoles('INSTRUCTOR', 'SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const courseId = typeof req.body?.courseId === 'string' ? req.body.courseId.trim() : '';
        const studentUid =
          typeof req.body?.studentUid === 'string' ? req.body.studentUid.trim() : '';
        const studentNameInput =
          typeof req.body?.studentName === 'string'
            ? req.body.studentName.trim().slice(0, 120)
            : '';
        const message =
          typeof req.body?.message === 'string' ? req.body.message.trim().slice(0, 1000) : '';

        if (!SAFE_ID_REGEX.test(courseId) || !SAFE_ID_REGEX.test(studentUid)) {
          res.status(400).json({ error: 'Identificadores de curso o estudiante inválidos.' });
          return;
        }
        if (message.length < 3) {
          res.status(400).json({
            error: 'Escribe un mensaje de acompañamiento de al menos 3 caracteres.',
          });
          return;
        }
        if (!(await verifyInstructorOwnsCourse(rbac, courseId))) {
          res.status(403).json({ error: 'Sin asignación activa en este curso.' });
          return;
        }

        const [rosterDoc, existing] = await Promise.all([
          firestoreRestGet(`courses/${courseId}/authorizations/${studentUid}`, rbac.bearerToken),
          firestoreRestGet(`courses/${courseId}/studentFeedback/${studentUid}`, rbac.bearerToken),
        ]);
        const resolvedStudentName =
          studentNameInput ||
          (rosterDoc ? readFsString(rosterDoc, 'studentName') : '') ||
          'Estudiante';

        const writes: FirestoreCommitWrite[] = existing
          ? [
              {
                currentDocument: { exists: true },
                update: {
                  name: firestoreDocName(`courses/${courseId}/studentFeedback/${studentUid}`),
                  fields: {
                    studentName: toFsString(resolvedStudentName.slice(0, 120)),
                    message: toFsString(message),
                    instructorUid: toFsString(rbac.uid),
                    instructorName: toFsString(rbac.displayName.slice(0, 120)),
                  },
                },
                updateMask: {
                  fieldPaths: ['studentName', 'message', 'instructorUid', 'instructorName'],
                },
                updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
              },
            ]
          : [
              {
                currentDocument: { exists: false },
                update: {
                  name: firestoreDocName(`courses/${courseId}/studentFeedback/${studentUid}`),
                  fields: {
                    courseId: toFsString(courseId),
                    studentUid: toFsString(studentUid),
                    studentName: toFsString(resolvedStudentName.slice(0, 120)),
                    message: toFsString(message),
                    instructorUid: toFsString(rbac.uid),
                    instructorName: toFsString(rbac.displayName.slice(0, 120)),
                  },
                },
                updateTransforms: [
                  { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
                  { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
                ],
              },
            ];

        await firestoreRestCommit(writes, rbac.bearerToken);
        res.json({ ok: true, id: studentUid });
      } catch (err) {
        res.status(500).json({
          error:
            err instanceof Error
              ? err.message
              : 'Error guardando retroalimentación personalizada.',
        });
      }
    }
  );

  app.delete(
    '/api/faculty/student-feedback/:courseId/:studentUid',
    requireAuth,
    requireRoles('INSTRUCTOR', 'SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const courseId = String(req.params.courseId || '').trim();
        const studentUid = String(req.params.studentUid || '').trim();
        if (!SAFE_ID_REGEX.test(courseId) || !SAFE_ID_REGEX.test(studentUid)) {
          res.status(400).json({ error: 'Identificadores inválidos.' });
          return;
        }
        if (!(await verifyInstructorOwnsCourse(rbac, courseId))) {
          res.status(403).json({ error: 'Sin asignación activa en este curso.' });
          return;
        }
        await firestoreRestDelete(
          `courses/${courseId}/studentFeedback/${studentUid}`,
          rbac.bearerToken
        );
        res.json({ ok: true });
      } catch (err) {
        res.status(500).json({
          error:
            err instanceof Error ? err.message : 'Error eliminando retroalimentación.',
        });
      }
    }
  );

  app.post(
    '/api/faculty/course-instructor',
    requireAuth,
    requireRoles('INSTRUCTOR', 'SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const courseId = typeof req.body?.courseId === 'string' ? req.body.courseId.trim() : '';
        const instructorName =
          typeof req.body?.instructorName === 'string'
            ? req.body.instructorName.trim().slice(0, 180)
            : '';
        const instructorTitle =
          typeof req.body?.instructorTitle === 'string'
            ? req.body.instructorTitle.trim().slice(0, 120)
            : '';
        const instructorBio =
          typeof req.body?.instructorBio === 'string'
            ? req.body.instructorBio.trim().slice(0, 400)
            : '';

        if (!SAFE_ID_REGEX.test(courseId) || courseId.length < 2 || courseId.length > 80) {
          res.status(400).json({ error: 'Identificador de curso inválido.' });
          return;
        }
        if (instructorName.length < 2) {
          res.status(400).json({
            error: 'Escribe el nombre completo del maestro (mínimo 2 caracteres).',
          });
          return;
        }
        if (!(await verifyInstructorOwnsCourse(rbac, courseId))) {
          res.status(403).json({ error: 'Sin asignación activa en este curso.' });
          return;
        }

        const docPath = `courses/${courseId}/instructorProfile/current`;
        const existing = await firestoreRestGet(docPath, rbac.bearerToken);

        const writes: FirestoreCommitWrite[] = existing
          ? [
              {
                currentDocument: { exists: true },
                update: {
                  name: firestoreDocName(docPath),
                  fields: {
                    instructorName: toFsString(instructorName),
                    instructorTitle: toFsString(instructorTitle),
                    instructorBio: toFsString(instructorBio),
                  },
                },
                updateMask: {
                  fieldPaths: ['instructorName', 'instructorTitle', 'instructorBio'],
                },
                updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
              },
            ]
          : [
              {
                currentDocument: { exists: false },
                update: {
                  name: firestoreDocName(docPath),
                  fields: {
                    courseId: toFsString(courseId),
                    instructorName: toFsString(instructorName),
                    instructorTitle: toFsString(instructorTitle),
                    instructorBio: toFsString(instructorBio),
                  },
                },
                updateTransforms: [
                  { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
                  { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
                ],
              },
            ];

        await firestoreRestCommit(writes, rbac.bearerToken);
        res.json({ ok: true, courseId, instructorName });
      } catch (err) {
        res.status(500).json({
          error:
            err instanceof Error
              ? err.message
              : 'Error guardando el nombre del maestro del curso.',
        });
      }
    }
  );

  // Backfill / sync all existing active instructorAssignments & users.assignedCourses into public courses/{courseId}/instructorProfile/current
  app.post(
    '/api/admin/sync-course-instructors',
    requireAuth,
    requireRoles('SUPER_ADMIN'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const rbac = req.rbac!;
        const forceOverwrite = Boolean(req.body?.forceOverwrite);

        const [assignmentDocs, userDocs, inviteDocs] = await Promise.all([
          firestoreRestList('instructorAssignments', rbac.bearerToken, 200).catch(() => []),
          firestoreRestList('users', rbac.bearerToken, 200).catch(() => []),
          firestoreRestList('instructorInvitations', rbac.bearerToken, 200).catch(() => []),
        ]);

        // Map email -> specialty from invitations for richer titles
        const specialtyByEmail = new Map<string, string>();
        for (const inv of inviteDocs) {
          const email = (readFsString(inv, 'email') ?? '').trim().toLowerCase();
          const specialty = (readFsString(inv, 'specialty') ?? '').trim();
          if (email && specialty) specialtyByEmail.set(email, specialty);
        }

        // Group active teachers by courseId from BOTH instructorAssignments and users.assignedCourses
        const teachersByCourse = new Map<
          string,
          Array<{ name: string; specialty?: string }>
        >();

        const addTeacherForCourse = (courseId: string, name: string, email?: string) => {
          const cleanCourseId = courseId.trim();
          const cleanName = name.trim();
          if (!SAFE_ID_REGEX.test(cleanCourseId) || cleanName.length < 2) return;
          const list = teachersByCourse.get(cleanCourseId) ?? [];
          if (!list.some((t) => t.name.toLowerCase() === cleanName.toLowerCase())) {
            const spec = email ? specialtyByEmail.get(email.trim().toLowerCase()) : undefined;
            list.push({ name: cleanName, specialty: spec });
            teachersByCourse.set(cleanCourseId, list);
          }
        };

        for (const docItem of assignmentDocs) {
          if (readFsString(docItem, 'status') !== 'active') continue;
          const courseId = readFsString(docItem, 'courseId') ?? '';
          const instructorName = readFsString(docItem, 'instructorName') ?? '';
          const instructorEmail = readFsString(docItem, 'instructorEmail') ?? '';
          addTeacherForCourse(courseId, instructorName, instructorEmail);
        }

        for (const userDoc of userDocs) {
          const roleUpper = (readFsString(userDoc, 'role') ?? '').trim().toUpperCase();
          const status = (readFsString(userDoc, 'status') ?? 'active').trim();
          if ((roleUpper !== 'INSTRUCTOR' && roleUpper !== 'DOCENTE') || status !== 'active') {
            continue;
          }
          const displayName = readFsString(userDoc, 'displayName') ?? '';
          const email = readFsString(userDoc, 'email') ?? '';
          const assignedCourses = readFsStringArray(userDoc, 'assignedCourses');
          for (const courseId of assignedCourses) {
            addTeacherForCourse(courseId, displayName, email);
          }
        }

        const writes: FirestoreCommitWrite[] = [];
        const syncedProfiles: Record<string, { instructorName: string; instructorTitle: string }> =
          {};

        for (const [courseId, teachers] of teachersByCourse.entries()) {
          const combinedName = teachers
            .map((t) => t.name)
            .join(' · ')
            .slice(0, 180);
          const specialties = Array.from(
            new Set(teachers.map((t) => t.specialty).filter(Boolean) as string[])
          );
          const combinedTitle = (
            specialties.length > 0
              ? specialties.join(' · ')
              : teachers.length > 1
              ? 'Docentes titulares'
              : 'Docente titular'
          ).slice(0, 120);

          const docPath = `courses/${courseId}/instructorProfile/current`;
          const existing = await firestoreRestGet(docPath, rbac.bearerToken);

          if (!existing) {
            writes.push({
              currentDocument: { exists: false },
              update: {
                name: firestoreDocName(docPath),
                fields: {
                  courseId: toFsString(courseId),
                  instructorName: toFsString(combinedName),
                  instructorTitle: toFsString(combinedTitle),
                  instructorBio: toFsString(''),
                },
              },
              updateTransforms: [
                { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
                { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
              ],
            });
            syncedProfiles[courseId] = {
              instructorName: combinedName,
              instructorTitle: combinedTitle,
            };
          } else if (forceOverwrite) {
            writes.push({
              currentDocument: { exists: true },
              update: {
                name: firestoreDocName(docPath),
                fields: {
                  instructorName: toFsString(combinedName),
                  instructorTitle: toFsString(combinedTitle),
                },
              },
              updateMask: { fieldPaths: ['instructorName', 'instructorTitle'] },
              updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
            });
            syncedProfiles[courseId] = {
              instructorName: combinedName,
              instructorTitle: combinedTitle,
            };
          }
        }

        if (writes.length > 0) {
          await firestoreRestCommit(writes, rbac.bearerToken);
        }

        res.json({
          ok: true,
          syncedCourses: Object.keys(syncedProfiles).length,
          totalCoursesWithTeachers: teachersByCourse.size,
          profiles: syncedProfiles,
        });
      } catch (err) {
        res.status(500).json({
          error:
            err instanceof Error
              ? err.message
              : 'Error sincronizando maestros asignados con los cursos.',
        });
      }
    }
  );
}
