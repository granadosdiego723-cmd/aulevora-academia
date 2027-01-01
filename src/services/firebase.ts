import { initializeApp } from 'firebase/app';
import {
  browserLocalPersistence,
  getAuth,
  getRedirectResult,
  GoogleAuthProvider,
  setPersistence,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type User,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import type {
  AuditActionType,
  AuditLogRecord,
  ContactInquiryRecord,
  ContactTopic,
  CourseAuthorizationRecord,
  EnrollmentRecord,
  EnrollmentStatus,
  FacultyResourceRecord,
  FacultyResourceType,
  InstructorAssignmentRecord,
  Modality,
  PlatformSettingsRecord,
  SchoolId,
  UserProfileRecord,
  UserRole,
  WorkshopRegistrationRecord,
} from '../types/academy';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const persistenceReady = setPersistence(auth, browserLocalPersistence).catch(() => {});

function createGoogleProvider(forceSelectAccount = false): GoogleAuthProvider {
  const provider = new GoogleAuthProvider();
  if (forceSelectAccount) {
    provider.setCustomParameters({ prompt: 'select_account' });
  }
  return provider;
}

// Used solely to align initial profile document creation with Firestore Rules.
// Authoritative SUPER_ADMIN enforcement lives in Cloud Firestore Rules and Express JWT verification.
const AUTHORIZED_OWNER_EMAIL = 'granadosdiego723@gmail.com';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  correlationId: string;
  operationType: OperationType;
  collectionScope: string;
  errorCode: string;
}

function buildCorrelationId(): string {
  return `nx_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function sanitizePathForLog(path: string | null): string {
  if (!path) return 'unknown';
  // Keep collection names while redacting document IDs (which may include UIDs or compound IDs)
  return path
    .split('/')
    .map((segment, index) => (index % 2 === 1 ? ':id' : segment))
    .join('/');
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const correlationId = buildCorrelationId();
  const errorCode =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : 'firestore_operation_failed';

  const minimizedLog: FirestoreErrorInfo = {
    correlationId,
    operationType,
    collectionScope: sanitizePathForLog(path),
    errorCode,
  };

  // Minimized diagnostic log: strictly zero emails, zero UIDs, zero tokens, zero identity metadata
  console.error('[AULEVORA Data Error]', JSON.stringify(minimizedLog));

  const friendlyMessage =
    errorCode === 'permission-denied'
      ? `No cuentas con permisos para realizar esta operación (ref: ${correlationId}).`
      : `No fue posible completar la operación de datos en este momento (ref: ${correlationId}).`;

  throw new Error(friendlyMessage);
}

// Connectivity is verified naturally through legitimate authorized queries.
// Removed unconditional denied probe against /test/connection to avoid unnecessary rule rejections on boot.

function sanitizeText(val: string, maxLength: number): string {
  return val.trim().slice(0, maxLength);
}

function toDate(val: unknown): Date | null {
  if (val instanceof Timestamp) {
    return val.toDate();
  }
  return null;
}

function normalizeEnrollmentStatus(val: unknown): EnrollmentStatus {
  if (val === 'aprobada' || val === 'rechazada' || val === 'cancelada') {
    return val;
  }
  return 'recibida';
}

function normalizeUserRole(val: unknown): UserRole {
  const upper = String(val ?? '').trim().toUpperCase();
  if (upper === 'SUPER_ADMIN') {
    return 'SUPER_ADMIN';
  }
  if (upper === 'INSTRUCTOR' || upper === 'DOCENTE') {
    return 'INSTRUCTOR';
  }
  return 'STUDENT';
}

export async function signInWithGoogle(options?: {
  forceSelectAccount?: boolean;
}): Promise<User | null> {
  await persistenceReady;
  const provider = createGoogleProvider(Boolean(options?.forceSelectAccount));
  try {
    const credential = await signInWithPopup(auth, provider);
    return credential.user;
  } catch (err) {
    const code =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code?: unknown }).code)
        : '';
    // Automatic graceful fallback to redirect when popups are blocked (common on mobile browsers)
    if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
      await signInWithRedirect(auth, provider);
      return null;
    }
    throw err;
  }
}

export async function switchGoogleAccount(): Promise<User | null> {
  return signInWithGoogle({ forceSelectAccount: true });
}

export async function completeGoogleRedirectSignIn(): Promise<{
  user: User | null;
  errorCode?: string;
}> {
  try {
    const result = await getRedirectResult(auth);
    return { user: result?.user ?? null };
  } catch (err) {
    const errorCode =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code?: unknown }).code)
        : 'auth/redirect-failed';
    return { user: null, errorCode };
  }
}

export async function signOutUser(): Promise<void> {
  syncedProfileSignatures.clear();
  await signOut(auth);
}

const inFlightProfileSyncs = new Map<string, Promise<void>>();
const syncedProfileSignatures = new Map<string, string>();

async function performUserProfileSync(user: User): Promise<void> {
  if (!user.uid || !user.email) return;
  const path = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);
  const displayName = sanitizeText(
    user.displayName || user.email.split('@')[0] || 'Estudiante',
    120
  );
  const email = sanitizeText(user.email, 160).toLowerCase();
  const photoURL = user.photoURL ? sanitizeText(user.photoURL, 500) : '';
  const isVerifiedOwner =
    user.emailVerified === true && email === AUTHORIZED_OWNER_EMAIL;
  const initialRole: UserRole = isVerifiedOwner ? 'SUPER_ADMIN' : 'STUDENT';

  const applyUpdateForExisting = async (existingData: Record<string, unknown>) => {
    const missingUid = typeof existingData.uid !== 'string' || existingData.uid !== user.uid;
    const missingCreatedAt = !(existingData.createdAt instanceof Timestamp);
    const missingRoleOrStatus =
      typeof existingData.role !== 'string' || typeof existingData.status !== 'string';
    const needsOwnerHeal =
      isVerifiedOwner &&
      (existingData.role !== 'SUPER_ADMIN' || existingData.status !== 'active');

    const basePatch: Record<string, unknown> = {
      displayName,
      email,
      photoURL,
      updatedAt: serverTimestamp(),
    };
    if (missingUid) {
      basePatch.uid = user.uid;
    }
    if (missingCreatedAt) {
      basePatch.createdAt = serverTimestamp();
    }

    if (needsOwnerHeal) {
      await setDoc(
        ref,
        {
          ...basePatch,
          role: 'SUPER_ADMIN',
          status: 'active',
        },
        { merge: true }
      );
      return;
    }

    if (missingRoleOrStatus) {
      await setDoc(
        ref,
        {
          ...basePatch,
          role: initialRole,
          status: 'active',
        },
        { merge: true }
      );
      return;
    }

    const unchanged =
      !missingUid &&
      !missingCreatedAt &&
      existingData.displayName === displayName &&
      String(existingData.email ?? '').toLowerCase() === email &&
      (existingData.photoURL ?? '') === photoURL;
    if (unchanged) {
      return;
    }

    await setDoc(ref, basePatch, { merge: true });
  };

  try {
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      await applyUpdateForExisting(existingSnap.data());
    } else {
      try {
        await setDoc(
          ref,
          {
            uid: user.uid,
            displayName,
            email,
            photoURL,
            role: initialRole,
            status: 'active',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );
      } catch (createErr) {
        // Recover cleanly if another tab/callback or backend session created the profile in the same moment
        const serverSnap = await getDocFromServer(ref).catch(() => null);
        if (serverSnap && serverSnap.exists()) {
          await applyUpdateForExisting(serverSnap.data());
        } else {
          throw createErr;
        }
      }
    }
  } catch (error) {
    syncedProfileSignatures.delete(user.uid);
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function syncUserProfile(user: User): Promise<void> {
  if (!user.uid || !user.email) return;
  const signature = `${user.uid}|${user.displayName || ''}|${user.email}|${user.photoURL || ''}`;
  if (syncedProfileSignatures.get(user.uid) === signature) {
    return;
  }
  const existingPromise = inFlightProfileSyncs.get(user.uid);
  if (existingPromise) {
    return existingPromise;
  }
  const syncPromise = performUserProfileSync(user)
    .then(() => {
      syncedProfileSignatures.set(user.uid, signature);
    })
    .finally(() => {
      inFlightProfileSyncs.delete(user.uid);
    });
  inFlightProfileSyncs.set(user.uid, syncPromise);
  return syncPromise;
}

export interface CreateEnrollmentInput {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  programId: string;
  programTitle: string;
  schoolId: SchoolId;
  modality: Modality;
  motivation: string;
}

function mapEnrollmentDoc(id: string, data: Record<string, unknown>): EnrollmentRecord {
  return {
    id,
    userId: String(data.userId ?? ''),
    fullName: String(data.fullName ?? ''),
    email: String(data.email ?? ''),
    phone: String(data.phone ?? ''),
    country: String(data.country ?? ''),
    programId: String(data.programId ?? ''),
    programTitle: String(data.programTitle ?? ''),
    schoolId: data.schoolId as SchoolId,
    modality: data.modality as Modality,
    motivation: String(data.motivation ?? ''),
    status: normalizeEnrollmentStatus(data.status),
    reviewedBy: typeof data.reviewedBy === 'string' ? data.reviewedBy : undefined,
    reviewNote: typeof data.reviewNote === 'string' ? data.reviewNote : undefined,
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  };
}

export async function createEnrollmentApplication(
  input: CreateEnrollmentInput
): Promise<{ id: string }> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Debes iniciar sesión con Google para registrar tu solicitud.');
  }

  const path = 'enrollments';
  const payload = {
    userId: user.uid,
    fullName: sanitizeText(input.fullName, 120),
    email: sanitizeText(input.email, 160),
    phone: sanitizeText(input.phone, 32),
    country: sanitizeText(input.country, 80),
    programId: sanitizeText(input.programId, 80),
    programTitle: sanitizeText(input.programTitle, 140),
    schoolId: input.schoolId,
    modality: input.modality,
    motivation: sanitizeText(input.motivation, 800),
    status: 'recibida' as const,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    const docRef = await addDoc(collection(db, path), payload);
    return { id: docRef.id };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function listUserEnrollments(userId: string): Promise<EnrollmentRecord[]> {
  const path = 'enrollments';
  try {
    const q = query(
      collection(db, path),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc'),
      limit(30)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => mapEnrollmentDoc(d.id, d.data()));
  } catch (error) {
    if (error instanceof Error && error.message.toLowerCase().includes('index')) {
      try {
        const fallbackQ = query(
          collection(db, path),
          where('userId', '==', userId),
          limit(30)
        );
        const snap = await getDocs(fallbackQ);
        return snap.docs
          .map((d) => mapEnrollmentDoc(d.id, d.data()))
          .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
      } catch (fallbackErr) {
        handleFirestoreError(fallbackErr, OperationType.LIST, path);
      }
    }
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function cancelEnrollmentApplication(enrollmentId: string): Promise<void> {
  const path = `enrollments/${enrollmentId}`;
  try {
    await updateDoc(doc(db, 'enrollments', enrollmentId), {
      status: 'cancelada',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function registerForWorkshop(input: {
  workshopId: string;
  workshopTitle: string;
  fullName: string;
  email: string;
}): Promise<{ id: string }> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Debes iniciar sesión con Google para reservar cupo.');
  }

  const path = 'workshopRegistrations';
  try {
    const docRef = await addDoc(collection(db, path), {
      userId: user.uid,
      workshopId: sanitizeText(input.workshopId, 80),
      workshopTitle: sanitizeText(input.workshopTitle, 140),
      fullName: sanitizeText(input.fullName, 120),
      email: sanitizeText(input.email, 160),
      status: 'registrada',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { id: docRef.id };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function listUserWorkshopRegistrations(
  userId: string
): Promise<WorkshopRegistrationRecord[]> {
  const path = 'workshopRegistrations';
  try {
    const q = query(
      collection(db, path),
      where('userId', '==', userId),
      limit(30)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          userId: String(data.userId ?? ''),
          workshopId: String(data.workshopId ?? ''),
          workshopTitle: String(data.workshopTitle ?? ''),
          fullName: String(data.fullName ?? ''),
          email: String(data.email ?? ''),
          status: (data.status === 'cancelada' ? 'cancelada' : 'registrada') as
            | 'registrada'
            | 'cancelada',
          createdAt: toDate(data.createdAt),
        };
      })
      .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createContactInquiry(input: {
  fullName: string;
  email: string;
  topic: ContactTopic;
  message: string;
}): Promise<{ id: string }> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Inicia sesión con Google para enviar tu consulta institucional.');
  }
  const path = 'contactInquiries';
  try {
    const docRef = await addDoc(collection(db, path), {
      userId: user.uid,
      fullName: sanitizeText(input.fullName, 120),
      email: sanitizeText(input.email, 160),
      topic: input.topic,
      message: sanitizeText(input.message, 1000),
      createdAt: serverTimestamp(),
    });
    return { id: docRef.id };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function listUserContactInquiries(
  userId: string
): Promise<ContactInquiryRecord[]> {
  const path = 'contactInquiries';
  try {
    const q = query(
      collection(db, path),
      where('userId', '==', userId),
      limit(25)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          userId: String(data.userId ?? ''),
          fullName: String(data.fullName ?? ''),
          email: String(data.email ?? ''),
          topic: data.topic as ContactTopic,
          message: String(data.message ?? ''),
          createdAt: toDate(data.createdAt),
        };
      })
      .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// =========================================================================
// RBAC PORTAL QUERIES (Enforced by Cloud Firestore Security Rules)
// =========================================================================

// SUPER_ADMIN: List all registered platform users
export async function listAllUsers(): Promise<UserProfileRecord[]> {
  const path = 'users';
  try {
    const q = query(collection(db, path), limit(200));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          uid: String(data.uid ?? d.id),
          displayName: String(data.displayName ?? 'Usuario'),
          email: String(data.email ?? ''),
          photoURL: typeof data.photoURL === 'string' ? data.photoURL : undefined,
          role: normalizeUserRole(data.role),
          status: (data.status === 'suspended' ? 'suspended' : 'active') as
            | 'active'
            | 'suspended',
          createdAt: toDate(data.createdAt),
          updatedAt: toDate(data.updatedAt),
        };
      })
      .sort((a, b) => {
        const rank = (r: UserRole) => (r === 'SUPER_ADMIN' ? 0 : r === 'INSTRUCTOR' ? 1 : 2);
        const diff = rank(a.role) - rank(b.role);
        if (diff !== 0) return diff;
        return (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0);
      });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// SUPER_ADMIN: List all enrollment applications
export async function listAllEnrollments(): Promise<EnrollmentRecord[]> {
  const path = 'enrollments';
  try {
    const q = query(collection(db, path), limit(200));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapEnrollmentDoc(d.id, d.data()))
      .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// SUPER_ADMIN: List all workshop pre-registrations
export async function listAllWorkshopRegistrations(): Promise<WorkshopRegistrationRecord[]> {
  const path = 'workshopRegistrations';
  try {
    const q = query(collection(db, path), limit(200));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          userId: String(data.userId ?? ''),
          workshopId: String(data.workshopId ?? ''),
          workshopTitle: String(data.workshopTitle ?? ''),
          fullName: String(data.fullName ?? ''),
          email: String(data.email ?? ''),
          status: (data.status === 'cancelada' ? 'cancelada' : 'registrada') as
            | 'registrada'
            | 'cancelada',
          createdAt: toDate(data.createdAt),
        };
      })
      .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// SUPER_ADMIN: List all institutional contact inquiries
export async function listAllContactInquiries(): Promise<ContactInquiryRecord[]> {
  const path = 'contactInquiries';
  try {
    const q = query(collection(db, path), limit(200));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          userId: String(data.userId ?? ''),
          fullName: String(data.fullName ?? ''),
          email: String(data.email ?? ''),
          topic: data.topic as ContactTopic,
          message: String(data.message ?? ''),
          createdAt: toDate(data.createdAt),
        };
      })
      .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// SUPER_ADMIN: Immutable administrative audit logs
export async function listAuditLogs(): Promise<AuditLogRecord[]> {
  const path = 'auditLogs';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(120));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        actorUid: String(data.actorUid ?? ''),
        actorEmail: String(data.actorEmail ?? ''),
        actorRole: 'SUPER_ADMIN',
        action: data.action as AuditActionType,
        targetCollection: String(data.targetCollection ?? ''),
        targetId: String(data.targetId ?? ''),
        summary: String(data.summary ?? ''),
        createdAt: toDate(data.createdAt),
      };
    });
  } catch (error) {
    if (error instanceof Error && error.message.toLowerCase().includes('index')) {
      try {
        const fallbackQ = query(collection(db, path), limit(120));
        const snap = await getDocs(fallbackQ);
        return snap.docs
          .map((d) => {
            const data = d.data();
            return {
              id: d.id,
              actorUid: String(data.actorUid ?? ''),
              actorEmail: String(data.actorEmail ?? ''),
              actorRole: 'SUPER_ADMIN' as const,
              action: data.action as AuditActionType,
              targetCollection: String(data.targetCollection ?? ''),
              targetId: String(data.targetId ?? ''),
              summary: String(data.summary ?? ''),
              createdAt: toDate(data.createdAt),
            };
          })
          .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
      } catch (fallbackErr) {
        handleFirestoreError(fallbackErr, OperationType.LIST, path);
      }
    }
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// SUPER_ADMIN: Read NEXUS CONTROL governance settings
export async function getPlatformSettings(): Promise<PlatformSettingsRecord> {
  const path = 'platformSettings/governance';
  try {
    const snap = await getDoc(doc(db, 'platformSettings', 'governance'));
    if (!snap.exists()) {
      return {
        id: 'governance',
        admissionsOpen: true,
        facultyPublishingEnabled: true,
        governanceNotice:
          'Catálogo oficial AULEVORA (13 programas 100 % asíncronos, $250 MXN) activo con acceso controlado por rol.',
        updatedBy: 'Sin modificar aún',
        updatedAt: null,
      };
    }
    const data = snap.data();
    return {
      id: snap.id,
      admissionsOpen: data.admissionsOpen !== false,
      facultyPublishingEnabled: data.facultyPublishingEnabled !== false,
      governanceNotice: String(data.governanceNotice ?? ''),
      updatedBy: String(data.updatedBy ?? ''),
      updatedAt: toDate(data.updatedAt),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

function mapAssignmentDoc(id: string, data: Record<string, unknown>): InstructorAssignmentRecord {
  return {
    id,
    instructorUid: String(data.instructorUid ?? ''),
    instructorName: String(data.instructorName ?? ''),
    instructorEmail: String(data.instructorEmail ?? ''),
    courseId: String(data.courseId ?? ''),
    courseCode: String(data.courseCode ?? ''),
    courseTitle: String(data.courseTitle ?? ''),
    schoolId: data.schoolId as SchoolId,
    status: data.status === 'revoked' ? 'revoked' : 'active',
    assignedBy: String(data.assignedBy ?? ''),
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  };
}

// SUPER_ADMIN: List all instructor course assignments
export async function listAllInstructorAssignments(): Promise<InstructorAssignmentRecord[]> {
  const path = 'instructorAssignments';
  try {
    const q = query(collection(db, path), limit(200));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapAssignmentDoc(d.id, d.data()))
      .sort((a, b) => (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// INSTRUCTOR: List ONLY own assigned courses (query strictly matches Firestore Rules)
export async function listInstructorOwnAssignments(
  instructorUid: string
): Promise<InstructorAssignmentRecord[]> {
  const path = 'instructorAssignments';
  try {
    const q = query(
      collection(db, path),
      where('instructorUid', '==', instructorUid),
      limit(60)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapAssignmentDoc(d.id, d.data()))
      .sort((a, b) => a.courseCode.localeCompare(b.courseCode));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

function mapCourseAuthDoc(id: string, data: Record<string, unknown>): CourseAuthorizationRecord {
  return {
    id,
    studentUid: String(data.studentUid ?? ''),
    studentName: String(data.studentName ?? ''),
    courseId: String(data.courseId ?? ''),
    courseCode: String(data.courseCode ?? ''),
    courseTitle: String(data.courseTitle ?? ''),
    schoolId: data.schoolId as SchoolId,
    status: data.status === 'revoked' ? 'revoked' : 'active',
    source: data.source === 'enrollment' ? 'enrollment' : 'direct',
    grantedBy: String(data.grantedBy ?? ''),
    enrollmentId: typeof data.enrollmentId === 'string' ? data.enrollmentId : undefined,
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  };
}

// STUDENT (own UID) or SUPER_ADMIN: List student's authorized courses
export async function listStudentAuthorizedCourses(
  studentUid: string
): Promise<CourseAuthorizationRecord[]> {
  const path = `users/${studentUid}/authorizedCourses`;
  try {
    const q = query(collection(db, 'users', studentUid, 'authorizedCourses'), limit(60));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapCourseAuthDoc(d.id, d.data()))
      .sort((a, b) => (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// INSTRUCTOR (assigned to courseId) or SUPER_ADMIN: List course-scoped roster (no private PII)
export async function listCourseRoster(courseId: string): Promise<CourseAuthorizationRecord[]> {
  const path = `courses/${courseId}/authorizations`;
  try {
    const q = query(collection(db, 'courses', courseId, 'authorizations'), limit(150));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapCourseAuthDoc(d.id, d.data()))
      .sort((a, b) => a.studentName.localeCompare(b.studentName));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// SUPER_ADMIN, assigned INSTRUCTOR, or authorized STUDENT: List course resources
export async function listCourseResources(courseId: string): Promise<FacultyResourceRecord[]> {
  const path = `courses/${courseId}/resources`;
  try {
    const q = query(collection(db, 'courses', courseId, 'resources'), limit(80));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          courseId: String(data.courseId ?? courseId),
          courseTitle: String(data.courseTitle ?? ''),
          instructorUid: String(data.instructorUid ?? ''),
          instructorName: String(data.instructorName ?? ''),
          title: String(data.title ?? ''),
          summary: String(data.summary ?? ''),
          resourceType: (data.resourceType as FacultyResourceType) || 'Guía de sesión',
          resourceUrl: typeof data.resourceUrl === 'string' && data.resourceUrl ? data.resourceUrl : undefined,
          pinned: Boolean(data.pinned),
          createdAt: toDate(data.createdAt),
          updatedAt: toDate(data.updatedAt),
        };
      })
      .sort((a, b) => {
        if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
        return (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0);
      });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}
