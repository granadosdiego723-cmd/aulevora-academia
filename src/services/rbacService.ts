import { auth } from './firebase';
import type {
  AssessmentType,
  AttendanceStatus,
  CourseStudentSummary,
  FacultyResourceType,
  LiveSessionStatus,
  LiveSessionType,
  MembershipStatus,
  Modality,
  PaymentStatus,
  PortalRoute,
  RbacSessionInfo,
  SchoolId,
  UserRole,
  WorkshopFormat,
} from '../types/academy';

async function getBearerHeaders(forceRefresh = false): Promise<Record<string, string>> {
  const currentUser = auth.currentUser;
  if (!currentUser) {
    throw new Error('Debes iniciar sesión con Google para realizar esta operación.');
  }
  const token = await currentUser.getIdToken(forceRefresh);
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

async function parseJsonResponse<T>(res: Response): Promise<T> {
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || `Error del servidor (${res.status}).`);
  }
  return data;
}

export async function fetchRbacSession(forceRefresh = false): Promise<RbacSessionInfo> {
  const headers = await getBearerHeaders(forceRefresh);
  const res = await fetch('/api/rbac/session', { method: 'GET', headers });
  return parseJsonResponse<RbacSessionInfo>(res);
}

export interface VerifyPortalResponse {
  authorized: boolean;
  role: UserRole;
  portal?: PortalRoute;
  redirectPortal?: PortalRoute;
  verifiedAt?: string;
  error?: string;
}

export async function verifyPortalAccess(
  portal: PortalRoute,
  forceRefresh = false
): Promise<VerifyPortalResponse> {
  const headers = await getBearerHeaders(forceRefresh);
  const res = await fetch('/api/rbac/verify-portal', {
    method: 'POST',
    headers,
    body: JSON.stringify({ portal }),
  });
  const data = (await res.json().catch(() => ({}))) as VerifyPortalResponse;
  if (res.status === 403) {
    return {
      authorized: false,
      role: data.role || 'STUDENT',
      redirectPortal: data.redirectPortal || 'campus',
      error: data.error || 'No tienes permisos para acceder a este portal.',
    };
  }
  if (!res.ok) {
    throw new Error(data.error || `No fue posible verificar permisos (${res.status}).`);
  }
  return data;
}

export async function updateUserRoleApi(payload: {
  targetUid: string;
  role: 'STUDENT' | 'INSTRUCTOR';
  status: 'active' | 'suspended';
}): Promise<{ ok: true; targetUid: string; role: string; status: string }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/control/roles', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

export async function updatePlatformSettingsApi(payload: {
  admissionsOpen: boolean;
  facultyPublishingEnabled: boolean;
  governanceNotice: string;
}): Promise<{ ok: true }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/control/settings', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

export async function createInstructorInvitationApi(payload: {
  email: string;
  fullName: string;
  specialty: string;
  notes?: string;
}): Promise<{ ok: true; id: string; email: string }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/control/invitations', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

export async function updateInstructorInvitationApi(
  inviteId: string,
  status: 'revoked' | 'pending'
): Promise<{ ok: true; inviteId: string; status: string }> {
  const headers = await getBearerHeaders();
  const res = await fetch(`/api/control/invitations/${encodeURIComponent(inviteId)}`, {
    method: 'PATCH',
    headers,
    body: JSON.stringify({ status }),
  });
  return parseJsonResponse(res);
}

export async function acceptInstructorInviteApi(
  inviteId: string
): Promise<{ ok: true; role: 'INSTRUCTOR'; defaultPortal: 'faculty' }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/rbac/accept-invite', {
    method: 'POST',
    headers,
    body: JSON.stringify({ inviteId }),
  });
  return parseJsonResponse(res);
}

export async function reviewEnrollmentApi(payload: {
  enrollmentId: string;
  decision: 'aprobada' | 'rechazada' | 'cancelada';
  reviewNote: string;
}): Promise<{ ok: true; enrollmentId: string; decision: string }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/admin/enrollments/review', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

export async function manageInstructorAssignmentApi(payload: {
  instructorUid: string;
  courseId: string;
  status: 'active' | 'revoked';
}): Promise<{ ok: true; assignmentId: string; status: string }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/admin/assignments', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

export async function manageCourseAuthorizationApi(payload: {
  studentUid: string;
  courseId: string;
  status: 'active' | 'revoked';
}): Promise<{ ok: true; studentUid: string; courseId: string; status: string }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/admin/course-authorizations', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

export async function saveManagedCourseApi(payload: {
  id?: string;
  code: string;
  title: string;
  schoolId: SchoolId;
  level: string;
  durationLabel: string;
  totalHours: number;
  modality: Modality;
  publicationStatus: 'draft' | 'published' | 'archived';
  summary: string;
  description: string;
}): Promise<{ ok: true; id: string }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/admin/courses', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

export async function saveManagedWorkshopApi(payload: {
  id?: string;
  code: string;
  title: string;
  format: WorkshopFormat;
  schoolId: SchoolId;
  scheduleLabel: string;
  durationLabel: string;
  modality: 'Online en vivo' | 'Híbrido' | 'Streaming interactivo';
  publicationStatus: 'draft' | 'published' | 'archived';
  description: string;
}): Promise<{ ok: true; id: string }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/admin/workshops', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

export async function saveMembershipApi(payload: {
  id?: string;
  userId: string;
  planName: string;
  billingCycle: 'mensual' | 'trimestral' | 'anual';
  amountUsd: number;
  status: MembershipStatus;
}): Promise<{ ok: true; id: string }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/admin/memberships', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

export async function savePaymentApi(payload: {
  id?: string;
  userId?: string;
  concept?: string;
  courseId?: string;
  amountUsd?: number;
  paymentMethod?: 'Transferencia' | 'Tarjeta' | 'Beca / Exención' | 'Otro';
  referenceCode?: string;
  status: PaymentStatus;
}): Promise<{ ok: true; id: string }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/admin/payments', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

export async function saveCertificateApi(payload: {
  id?: string;
  userId?: string;
  courseId?: string;
  status?: 'issued' | 'revoked';
}): Promise<{ ok: true; id: string; verificationCode?: string }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/admin/certificates', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

export async function publishFacultyResourceApi(payload: {
  courseId: string;
  title: string;
  summary: string;
  resourceType: FacultyResourceType;
  resourceUrl?: string;
  pinned?: boolean;
}): Promise<{ ok: true; id: string; courseId: string; pinned?: boolean }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/faculty/resources', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

export async function togglePinFacultyResourceApi(
  courseId: string,
  resourceId: string,
  pinned: boolean
): Promise<{ ok: true; id: string; pinned: boolean }> {
  const headers = await getBearerHeaders();
  const res = await fetch(
    `/api/faculty/resources/${encodeURIComponent(courseId)}/${encodeURIComponent(resourceId)}/pin`,
    {
      method: 'PATCH',
      headers,
      body: JSON.stringify({ pinned }),
    }
  );
  return parseJsonResponse(res);
}

export async function deleteFacultyResourceApi(
  courseId: string,
  resourceId: string
): Promise<{ ok: true }> {
  const headers = await getBearerHeaders();
  const res = await fetch(
    `/api/faculty/resources/${encodeURIComponent(courseId)}/${encodeURIComponent(resourceId)}`,
    { method: 'DELETE', headers }
  );
  return parseJsonResponse(res);
}

export async function saveCourseLessonApi(payload: {
  id?: string;
  courseId: string;
  moduleCode: string;
  moduleTitle: string;
  title: string;
  content: string;
  orderIndex: number;
  durationMinutes: number;
  status: 'draft' | 'published';
}): Promise<{ ok: true; id: string }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/faculty/lessons', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

export async function deleteCourseLessonApi(
  courseId: string,
  lessonId: string
): Promise<{ ok: true }> {
  const headers = await getBearerHeaders();
  const res = await fetch(
    `/api/faculty/lessons/${encodeURIComponent(courseId)}/${encodeURIComponent(lessonId)}`,
    { method: 'DELETE', headers }
  );
  return parseJsonResponse(res);
}

export async function saveCourseAssessmentApi(payload: {
  id?: string;
  courseId: string;
  title: string;
  assessmentType: AssessmentType;
  instructions: string;
  maxScore: number;
  dueDateLabel: string;
  status: 'draft' | 'published';
}): Promise<{ ok: true; id: string }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/faculty/assessments', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

export async function deleteCourseAssessmentApi(
  courseId: string,
  assessmentId: string
): Promise<{ ok: true }> {
  const headers = await getBearerHeaders();
  const res = await fetch(
    `/api/faculty/assessments/${encodeURIComponent(courseId)}/${encodeURIComponent(assessmentId)}`,
    { method: 'DELETE', headers }
  );
  return parseJsonResponse(res);
}

export async function saveCourseGradeApi(payload: {
  courseId: string;
  assessmentId: string;
  studentUid: string;
  score: number;
  progressPercent: number;
  attendanceStatus: AttendanceStatus;
  feedback: string;
}): Promise<{ ok: true; id: string }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/faculty/grades', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

export async function saveLiveSessionApi(payload: {
  id?: string;
  courseId: string;
  title: string;
  sessionType: LiveSessionType;
  scheduledDate: string;
  startTime: string;
  durationMinutes: number;
  meetingUrl?: string;
  recordingUrl?: string;
  notes?: string;
  status: LiveSessionStatus;
}): Promise<{ ok: true; id: string }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/faculty/live-sessions', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

export async function deleteLiveSessionApi(
  courseId: string,
  sessionId: string
): Promise<{ ok: true }> {
  const headers = await getBearerHeaders();
  const res = await fetch(
    `/api/faculty/live-sessions/${encodeURIComponent(courseId)}/${encodeURIComponent(sessionId)}`,
    { method: 'DELETE', headers }
  );
  return parseJsonResponse(res);
}

export async function fetchFacultyCourseStudentsApi(
  courseId: string
): Promise<{ ok: true; students: CourseStudentSummary[] }> {
  const headers = await getBearerHeaders();
  const res = await fetch(`/api/faculty/course-students/${encodeURIComponent(courseId)}`, {
    headers,
  });
  return parseJsonResponse(res);
}

export async function saveStudentFeedbackApi(payload: {
  courseId: string;
  studentUid: string;
  studentName?: string;
  message: string;
}): Promise<{ ok: true; id: string }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/faculty/student-feedback', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

export async function deleteStudentFeedbackApi(
  courseId: string,
  studentUid: string
): Promise<{ ok: true }> {
  const headers = await getBearerHeaders();
  const res = await fetch(
    `/api/faculty/student-feedback/${encodeURIComponent(courseId)}/${encodeURIComponent(studentUid)}`,
    { method: 'DELETE', headers }
  );
  return parseJsonResponse(res);
}

export async function saveCourseInstructorProfileApi(payload: {
  courseId: string;
  instructorName: string;
  instructorTitle?: string;
  instructorBio?: string;
}): Promise<{ ok: true; courseId: string; instructorName: string }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/faculty/course-instructor', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

export async function syncCourseInstructorsApi(
  forceOverwrite = false
): Promise<{
  ok: true;
  syncedCourses: number;
  totalCoursesWithTeachers: number;
  profiles: Record<string, { instructorName: string; instructorTitle: string }>;
}> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/admin/sync-course-instructors', {
    method: 'POST',
    headers,
    body: JSON.stringify({ forceOverwrite }),
  });
  return parseJsonResponse(res);
}

let autoSyncPromise: Promise<void> | null = null;

export function ensureCourseInstructorsSyncedOnce(): Promise<void> {
  if (!autoSyncPromise) {
    autoSyncPromise = syncCourseInstructorsApi(false)
      .then(() => undefined)
      .catch(() => {
        autoSyncPromise = null;
      });
  }
  return autoSyncPromise;
}
