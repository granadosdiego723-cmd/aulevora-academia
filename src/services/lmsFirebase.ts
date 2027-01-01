import {
  collection,
  collectionGroup,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  Timestamp,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import type {
  AssessmentType,
  AttendanceStatus,
  CertificateRecord,
  CourseAssessmentRecord,
  CourseAuthorizationRecord,
  CourseGradeRecord,
  CourseInstructorProfileRecord,
  CourseLessonRecord,
  CourseLiveSessionRecord,
  FacultyResourceRecord,
  FacultyResourceType,
  InstructorInvitationRecord,
  LiveSessionStatus,
  LiveSessionType,
  ManagedCourseRecord,
  ManagedWorkshopRecord,
  MembershipRecord,
  MembershipStatus,
  Modality,
  PaymentRecord,
  PaymentStatus,
  SchoolId,
  StudentFeedbackRecord,
  WorkshopFormat,
} from '../types/academy';

function toDate(val: unknown): Date | null {
  if (val instanceof Timestamp) {
    return val.toDate();
  }
  return null;
}

function toNum(val: unknown, fallback = 0): number {
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
}

// =========================================================================
// SUPER_ADMIN: Owner Control Center & Nexus Admin Queries
// =========================================================================

export async function listInstructorInvitations(): Promise<InstructorInvitationRecord[]> {
  const path = 'instructorInvitations';
  try {
    const q = query(collection(db, path), limit(120));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          email: String(data.email ?? ''),
          fullName: String(data.fullName ?? ''),
          specialty: String(data.specialty ?? ''),
          status: (data.status === 'accepted' || data.status === 'revoked'
            ? data.status
            : 'pending') as 'pending' | 'accepted' | 'revoked',
          invitedBy: String(data.invitedBy ?? ''),
          acceptedByUid: typeof data.acceptedByUid === 'string' ? data.acceptedByUid : undefined,
          notes: typeof data.notes === 'string' ? data.notes : undefined,
          createdAt: toDate(data.createdAt),
          updatedAt: toDate(data.updatedAt),
        };
      })
      .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listPendingInvitationsForEmail(
  email: string
): Promise<InstructorInvitationRecord[]> {
  const normalized = email.trim().toLowerCase();
  if (!normalized) return [];
  const path = 'instructorInvitations';
  try {
    const q = query(
      collection(db, path),
      where('email', '==', normalized),
      limit(10)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          email: String(data.email ?? ''),
          fullName: String(data.fullName ?? ''),
          specialty: String(data.specialty ?? ''),
          status: (data.status === 'accepted' || data.status === 'revoked'
            ? data.status
            : 'pending') as 'pending' | 'accepted' | 'revoked',
          invitedBy: String(data.invitedBy ?? ''),
          acceptedByUid: typeof data.acceptedByUid === 'string' ? data.acceptedByUid : undefined,
          notes: typeof data.notes === 'string' ? data.notes : undefined,
          createdAt: toDate(data.createdAt),
          updatedAt: toDate(data.updatedAt),
        };
      })
      .filter((inv) => inv.status === 'pending');
  } catch {
    return [];
  }
}

export async function listManagedCourses(): Promise<ManagedCourseRecord[]> {
  const path = 'managedCourses';
  try {
    const q = query(collection(db, path), limit(120));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          code: String(data.code ?? ''),
          title: String(data.title ?? ''),
          schoolId: (data.schoolId as SchoolId) || 'ai-technology',
          level: String(data.level ?? 'AULEVORA 01 — STARTER'),
          durationLabel: String(data.durationLabel ?? ''),
          totalHours: toNum(data.totalHours, 20),
          modality: (data.modality as Modality) || 'En vivo síncrono',
          publicationStatus: (data.publicationStatus === 'published' ||
          data.publicationStatus === 'archived'
            ? data.publicationStatus
            : 'draft') as 'draft' | 'published' | 'archived',
          summary: String(data.summary ?? ''),
          description: String(data.description ?? ''),
          createdBy: String(data.createdBy ?? ''),
          createdAt: toDate(data.createdAt),
          updatedAt: toDate(data.updatedAt),
        };
      })
      .sort((a, b) => (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listManagedWorkshops(): Promise<ManagedWorkshopRecord[]> {
  const path = 'managedWorkshops';
  try {
    const q = query(collection(db, path), limit(120));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          code: String(data.code ?? ''),
          title: String(data.title ?? ''),
          format: (data.format as WorkshopFormat) || 'Taller',
          schoolId: (data.schoolId as SchoolId) || 'ai-technology',
          scheduleLabel: String(data.scheduleLabel ?? ''),
          durationLabel: String(data.durationLabel ?? ''),
          modality: (data.modality === 'Híbrido' || data.modality === 'Streaming interactivo'
            ? data.modality
            : 'Online en vivo') as 'Online en vivo' | 'Híbrido' | 'Streaming interactivo',
          publicationStatus: (data.publicationStatus === 'published' ||
          data.publicationStatus === 'archived'
            ? data.publicationStatus
            : 'draft') as 'draft' | 'published' | 'archived',
          description: String(data.description ?? ''),
          createdBy: String(data.createdBy ?? ''),
          createdAt: toDate(data.createdAt),
          updatedAt: toDate(data.updatedAt),
        };
      })
      .sort((a, b) => (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

function mapMembership(id: string, data: Record<string, unknown>): MembershipRecord {
  return {
    id,
    userId: String(data.userId ?? ''),
    studentName: String(data.studentName ?? ''),
    planName: String(data.planName ?? ''),
    billingCycle: (data.billingCycle === 'trimestral' || data.billingCycle === 'anual'
      ? data.billingCycle
      : 'mensual') as 'mensual' | 'trimestral' | 'anual',
    amountUsd: toNum(data.amountUsd, 0),
    status: (data.status === 'paused' || data.status === 'cancelled'
      ? data.status
      : 'active') as MembershipStatus,
    managedBy: String(data.managedBy ?? ''),
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  };
}

export async function listAllMemberships(): Promise<MembershipRecord[]> {
  const path = 'memberships';
  try {
    const snap = await getDocs(query(collection(db, path), limit(200)));
    return snap.docs
      .map((d) => mapMembership(d.id, d.data()))
      .sort((a, b) => (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listUserMemberships(userId: string): Promise<MembershipRecord[]> {
  const path = 'memberships';
  try {
    const q = query(collection(db, path), where('userId', '==', userId), limit(20));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapMembership(d.id, d.data()))
      .sort((a, b) => (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0));
  } catch {
    return [];
  }
}

function mapPayment(id: string, data: Record<string, unknown>): PaymentRecord {
  return {
    id,
    userId: String(data.userId ?? ''),
    studentName: String(data.studentName ?? ''),
    concept: String(data.concept ?? ''),
    courseId: typeof data.courseId === 'string' && data.courseId ? data.courseId : undefined,
    amountUsd: toNum(data.amountUsd, 0),
    currency: 'USD',
    paymentMethod: (data.paymentMethod === 'Tarjeta' ||
    data.paymentMethod === 'Beca / Exención' ||
    data.paymentMethod === 'Otro'
      ? data.paymentMethod
      : 'Transferencia') as PaymentRecord['paymentMethod'],
    referenceCode: String(data.referenceCode ?? ''),
    status: (data.status === 'confirmed' ||
    data.status === 'refunded' ||
    data.status === 'void'
      ? data.status
      : 'pending') as PaymentStatus,
    recordedBy: String(data.recordedBy ?? ''),
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  };
}

export async function listAllPayments(): Promise<PaymentRecord[]> {
  const path = 'payments';
  try {
    const snap = await getDocs(query(collection(db, path), limit(250)));
    return snap.docs
      .map((d) => mapPayment(d.id, d.data()))
      .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listUserPayments(userId: string): Promise<PaymentRecord[]> {
  const path = 'payments';
  try {
    const q = query(collection(db, path), where('userId', '==', userId), limit(40));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapPayment(d.id, d.data()))
      .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
  } catch {
    return [];
  }
}

function mapCertificate(id: string, data: Record<string, unknown>): CertificateRecord {
  return {
    id,
    userId: String(data.userId ?? ''),
    studentName: String(data.studentName ?? ''),
    courseId: String(data.courseId ?? ''),
    courseCode: String(data.courseCode ?? ''),
    courseTitle: String(data.courseTitle ?? ''),
    schoolId: (data.schoolId as SchoolId) || 'ai-technology',
    verificationCode: String(data.verificationCode ?? ''),
    status: data.status === 'revoked' ? 'revoked' : 'issued',
    issuedBy: String(data.issuedBy ?? ''),
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  };
}

export async function listAllCertificates(): Promise<CertificateRecord[]> {
  const path = 'certificates';
  try {
    const snap = await getDocs(query(collection(db, path), limit(200)));
    return snap.docs
      .map((d) => mapCertificate(d.id, d.data()))
      .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listUserCertificates(userId: string): Promise<CertificateRecord[]> {
  const path = 'certificates';
  try {
    const q = query(collection(db, path), where('userId', '==', userId), limit(40));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapCertificate(d.id, d.data()))
      .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
  } catch {
    return [];
  }
}

// =========================================================================
// SUPER_ADMIN: Cross-Course Analytics Collection Group Queries (Safe Fallback)
// =========================================================================

export async function listAllCourseAuthorizationsGroup(): Promise<CourseAuthorizationRecord[]> {
  try {
    const snap = await getDocs(query(collectionGroup(db, 'authorizations'), limit(300)));
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        studentUid: String(data.studentUid ?? ''),
        studentName: String(data.studentName ?? ''),
        courseId: String(data.courseId ?? ''),
        courseCode: String(data.courseCode ?? ''),
        courseTitle: String(data.courseTitle ?? ''),
        schoolId: (data.schoolId as SchoolId) || 'ai-technology',
        status: data.status === 'revoked' ? 'revoked' : 'active',
        source: data.source === 'enrollment' ? 'enrollment' : 'direct',
        grantedBy: String(data.grantedBy ?? ''),
        enrollmentId: typeof data.enrollmentId === 'string' ? data.enrollmentId : undefined,
        createdAt: toDate(data.createdAt),
        updatedAt: toDate(data.updatedAt),
      };
    });
  } catch {
    return [];
  }
}

function mapAssessment(id: string, data: Record<string, unknown>, fallbackCourseId = ''): CourseAssessmentRecord {
  return {
    id,
    courseId: String(data.courseId ?? fallbackCourseId),
    courseTitle: String(data.courseTitle ?? ''),
    title: String(data.title ?? ''),
    assessmentType: (data.assessmentType as AssessmentType) || 'Quiz',
    instructions: String(data.instructions ?? ''),
    maxScore: toNum(data.maxScore, 100),
    dueDateLabel: String(data.dueDateLabel ?? ''),
    status: data.status === 'published' ? 'published' : 'draft',
    instructorUid: String(data.instructorUid ?? ''),
    instructorName: String(data.instructorName ?? ''),
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  };
}

export async function listAllAssessmentsGroup(): Promise<CourseAssessmentRecord[]> {
  try {
    const snap = await getDocs(query(collectionGroup(db, 'assessments'), limit(200)));
    return snap.docs
      .map((d) => mapAssessment(d.id, d.data()))
      .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
  } catch {
    return [];
  }
}

function mapGrade(id: string, data: Record<string, unknown>, fallbackCourseId = ''): CourseGradeRecord {
  return {
    id,
    courseId: String(data.courseId ?? fallbackCourseId),
    assessmentId: String(data.assessmentId ?? ''),
    assessmentTitle: String(data.assessmentTitle ?? ''),
    studentUid: String(data.studentUid ?? ''),
    studentName: String(data.studentName ?? ''),
    score: toNum(data.score, 0),
    maxScore: toNum(data.maxScore, 100),
    progressPercent: toNum(data.progressPercent, 0),
    attendanceStatus: (data.attendanceStatus === 'asistio' || data.attendanceStatus === 'ausente'
      ? data.attendanceStatus
      : 'pendiente') as AttendanceStatus,
    feedback: String(data.feedback ?? ''),
    gradedByUid: String(data.gradedByUid ?? ''),
    gradedByName: String(data.gradedByName ?? ''),
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  };
}

export async function listAllGradesGroup(): Promise<CourseGradeRecord[]> {
  try {
    const snap = await getDocs(query(collectionGroup(db, 'grades'), limit(300)));
    return snap.docs
      .map((d) => mapGrade(d.id, d.data()))
      .sort((a, b) => (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0));
  } catch {
    return [];
  }
}

export async function listAllResourcesGroup(): Promise<FacultyResourceRecord[]> {
  try {
    const snap = await getDocs(query(collectionGroup(db, 'resources'), limit(200)));
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          courseId: String(data.courseId ?? ''),
          courseTitle: String(data.courseTitle ?? ''),
          instructorUid: String(data.instructorUid ?? ''),
          instructorName: String(data.instructorName ?? ''),
          title: String(data.title ?? ''),
          summary: String(data.summary ?? ''),
          resourceType: (data.resourceType as FacultyResourceType) || 'Guía de sesión',
          resourceUrl:
            typeof data.resourceUrl === 'string' && data.resourceUrl
              ? data.resourceUrl
              : undefined,
          pinned: Boolean(data.pinned),
          createdAt: toDate(data.createdAt),
          updatedAt: toDate(data.updatedAt),
        };
      })
      .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
  } catch {
    return [];
  }
}

function mapLiveSession(id: string, data: Record<string, unknown>, fallbackCourseId = ''): CourseLiveSessionRecord {
  return {
    id,
    courseId: String(data.courseId ?? fallbackCourseId),
    courseTitle: String(data.courseTitle ?? ''),
    title: String(data.title ?? ''),
    sessionType: (data.sessionType as LiveSessionType) || 'Sesión LIVE',
    scheduledDate: String(data.scheduledDate ?? ''),
    startTime: String(data.startTime ?? ''),
    durationMinutes: toNum(data.durationMinutes, 60),
    meetingUrl:
      typeof data.meetingUrl === 'string' && data.meetingUrl ? data.meetingUrl : undefined,
    recordingUrl:
      typeof data.recordingUrl === 'string' && data.recordingUrl ? data.recordingUrl : undefined,
    notes: typeof data.notes === 'string' && data.notes ? data.notes : undefined,
    status: (data.status === 'live' ||
    data.status === 'completed' ||
    data.status === 'cancelled'
      ? data.status
      : 'scheduled') as LiveSessionStatus,
    instructorUid: String(data.instructorUid ?? ''),
    instructorName: String(data.instructorName ?? ''),
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  };
}

export async function listAllLiveSessionsGroup(): Promise<CourseLiveSessionRecord[]> {
  try {
    const snap = await getDocs(query(collectionGroup(db, 'liveSessions'), limit(200)));
    return snap.docs
      .map((d) => mapLiveSession(d.id, d.data()))
      .sort((a, b) => `${b.scheduledDate} ${b.startTime}`.localeCompare(`${a.scheduledDate} ${a.startTime}`));
  } catch {
    return [];
  }
}

// =========================================================================
// COURSE-SCOPED QUERIES (INSTRUCTOR / SUPER_ADMIN / STUDENT)
// =========================================================================

export async function listCourseLessons(
  courseId: string,
  publishedOnly = false
): Promise<CourseLessonRecord[]> {
  const path = `courses/${courseId}/lessons`;
  try {
    const q = publishedOnly
      ? query(
          collection(db, 'courses', courseId, 'lessons'),
          where('status', '==', 'published'),
          limit(100)
        )
      : query(collection(db, 'courses', courseId, 'lessons'), limit(100));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          courseId: String(data.courseId ?? courseId),
          moduleCode: String(data.moduleCode ?? 'M1'),
          moduleTitle: String(data.moduleTitle ?? ''),
          title: String(data.title ?? ''),
          content: String(data.content ?? ''),
          orderIndex: toNum(data.orderIndex, 1),
          durationMinutes: toNum(data.durationMinutes, 30),
          status: (data.status === 'published' ? 'published' : 'draft') as 'draft' | 'published',
          instructorUid: String(data.instructorUid ?? ''),
          instructorName: String(data.instructorName ?? ''),
          createdAt: toDate(data.createdAt),
          updatedAt: toDate(data.updatedAt),
        };
      })
      .sort((a, b) => a.orderIndex - b.orderIndex || a.moduleCode.localeCompare(b.moduleCode));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listCourseAssessments(
  courseId: string,
  publishedOnly = false
): Promise<CourseAssessmentRecord[]> {
  const path = `courses/${courseId}/assessments`;
  try {
    const q = publishedOnly
      ? query(
          collection(db, 'courses', courseId, 'assessments'),
          where('status', '==', 'published'),
          limit(80)
        )
      : query(collection(db, 'courses', courseId, 'assessments'), limit(80));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapAssessment(d.id, d.data(), courseId))
      .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listCourseGrades(
  courseId: string,
  studentUid?: string
): Promise<CourseGradeRecord[]> {
  const path = `courses/${courseId}/grades`;
  try {
    const q = studentUid
      ? query(
          collection(db, 'courses', courseId, 'grades'),
          where('studentUid', '==', studentUid),
          limit(100)
        )
      : query(collection(db, 'courses', courseId, 'grades'), limit(200));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapGrade(d.id, d.data(), courseId))
      .sort((a, b) => (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listCourseLiveSessions(courseId: string): Promise<CourseLiveSessionRecord[]> {
  const path = `courses/${courseId}/liveSessions`;
  try {
    const snap = await getDocs(query(collection(db, 'courses', courseId, 'liveSessions'), limit(80)));
    return snap.docs
      .map((d) => mapLiveSession(d.id, d.data(), courseId))
      .sort((a, b) => `${a.scheduledDate} ${a.startTime}`.localeCompare(`${b.scheduledDate} ${b.startTime}`));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

function mapStudentFeedback(
  id: string,
  data: Record<string, unknown>,
  fallbackCourseId = ''
): StudentFeedbackRecord {
  return {
    id,
    courseId: String(data.courseId ?? fallbackCourseId),
    studentUid: String(data.studentUid ?? id),
    studentName: String(data.studentName ?? ''),
    message: String(data.message ?? ''),
    instructorUid: String(data.instructorUid ?? ''),
    instructorName: String(data.instructorName ?? ''),
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  };
}

export async function listCourseStudentFeedback(
  courseId: string
): Promise<StudentFeedbackRecord[]> {
  const path = `courses/${courseId}/studentFeedback`;
  try {
    const snap = await getDocs(
      query(collection(db, 'courses', courseId, 'studentFeedback'), limit(150))
    );
    return snap.docs
      .map((d) => mapStudentFeedback(d.id, d.data(), courseId))
      .sort((a, b) => (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0));
  } catch {
    return [];
  }
}

export async function getMyCourseStudentFeedback(
  courseId: string,
  studentUid: string
): Promise<StudentFeedbackRecord | null> {
  if (!courseId || !studentUid) return null;
  try {
    const snap = await getDoc(doc(db, 'courses', courseId, 'studentFeedback', studentUid));
    if (!snap.exists()) return null;
    return mapStudentFeedback(snap.id, snap.data(), courseId);
  } catch {
    return null;
  }
}

export async function getCourseInstructorProfile(
  courseId: string
): Promise<CourseInstructorProfileRecord | null> {
  if (!courseId) return null;
  try {
    const snap = await getDoc(doc(db, 'courses', courseId, 'instructorProfile', 'current'));
    if (!snap.exists()) return null;
    const data = snap.data();
    const name = String(data.instructorName ?? '').trim();
    if (!name) return null;
    return {
      courseId: String(data.courseId ?? courseId),
      instructorName: name,
      instructorTitle:
        typeof data.instructorTitle === 'string' && data.instructorTitle.trim()
          ? data.instructorTitle.trim()
          : undefined,
      instructorBio:
        typeof data.instructorBio === 'string' && data.instructorBio.trim()
          ? data.instructorBio.trim()
          : undefined,
      createdAt: toDate(data.createdAt),
      updatedAt: toDate(data.updatedAt),
    };
  } catch {
    return null;
  }
}
