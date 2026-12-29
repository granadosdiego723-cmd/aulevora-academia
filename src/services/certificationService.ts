import { auth } from './firebase';

export type QuizLetter = 'A' | 'B' | 'C' | 'D';

export interface FinalQuizOptionClient {
  key: QuizLetter;
  text: string;
}

export interface FinalQuizQuestionClient {
  id: string;
  moduleRef: string;
  scenario: string;
  question: string;
  options: FinalQuizOptionClient[];
}

export interface InstitutionalCertificateDTO {
  id: string;
  folio: string;
  verificationCode: string;
  userId: string;
  studentName: string;
  courseId: string;
  courseCode: string;
  collectionCode: string;
  courseTitle: string;
  schoolId: string;
  modality: string;
  quizCorrectCount: number;
  quizTotalQuestions: number;
  quizScorePercent: number;
  quizVersion: string;
  status: 'issued' | 'revoked';
  issuedAt: string;
  issuedBy: string;
  disclaimer: string;
}

export interface FinalQuizFetchResponse {
  courseCode: string;
  officialCode: string;
  courseTitle: string;
  quizVersion: string;
  totalQuestions: number;
  passingMinCorrect: number;
  passingScorePercent: number;
  previousBestScorePercent: number | null;
  existingCertificate: InstitutionalCertificateDTO | null;
  questions: FinalQuizQuestionClient[];
}

export interface FinalQuizGradedItemClient {
  questionId: string;
  moduleRef: string;
  scenario: string;
  question: string;
  selectedKey: QuizLetter;
  selectedText: string;
  correctKey: QuizLetter;
  correctText: string;
  isCorrect: boolean;
  explanation: string;
}

export interface FinalQuizSubmitResponse {
  courseCode: string;
  officialCode: string;
  quizVersion: string;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  scorePercent: number;
  passingScorePercent: number;
  passingMinCorrect: number;
  passed: boolean;
  attemptNumber: number;
  gradedAt: string;
  persistedToFirestore: boolean;
  certificate: InstitutionalCertificateDTO | null;
  message: string;
  items: FinalQuizGradedItemClient[];
}

export interface PublicFolioVerificationResponse {
  valid: boolean;
  folio?: string;
  studentName?: string;
  courseCode?: string;
  courseTitle?: string;
  modality?: string;
  issuedAt?: string;
  status?: 'issued' | 'revoked';
  institution?: string;
  disclaimer?: string;
  error?: string;
}

export interface AdminStudentProgramOverview {
  courseId: string;
  courseCode: string;
  courseTitle: string;
  completedModulesCount: number;
  totalModulesCount: number;
  progressPercent: number;
  finalQuizAttemptsCount: number;
  finalQuizBestScore: number | null;
  finalQuizPassed: boolean;
  certificate: InstitutionalCertificateDTO | null;
  lastActivityAt: string | null;
}

export interface AdminStudentAcademicOverview {
  uid: string;
  displayName: string;
  email: string;
  role: string;
  status: string;
  enrolledProgramsCount: number;
  completedProgramsCount: number;
  certificatesCount: number;
  programs: AdminStudentProgramOverview[];
}

export interface AdminAcademicOverviewResponse {
  generatedAt: string;
  students: AdminStudentAcademicOverview[];
  certificates: InstitutionalCertificateDTO[];
}

async function getBearerToken(): Promise<string> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Debes iniciar sesión con tu cuenta de Google para continuar.');
  }
  return user.getIdToken();
}

export async function fetchFinalQuizApi(
  courseCode: string
): Promise<
  | { ok: true; data: FinalQuizFetchResponse }
  | {
      ok: false;
      code?: string;
      error: string;
      completedModulesCount?: number;
      requiredModulesCount?: number;
    }
> {
  const token = await getBearerToken();
  const res = await fetch(`/api/programs/${encodeURIComponent(courseCode)}/final-quiz`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const payload = (await res.json().catch(() => ({}))) as Partial<FinalQuizFetchResponse> & {
    code?: string;
    error?: string;
    completedModulesCount?: number;
    requiredModulesCount?: number;
  };
  if (!res.ok) {
    return {
      ok: false,
      code: payload.code,
      error: payload.error || 'No se pudo abrir el cuestionario final.',
      completedModulesCount: payload.completedModulesCount,
      requiredModulesCount: payload.requiredModulesCount,
    };
  }
  return { ok: true, data: payload as FinalQuizFetchResponse };
}

export async function submitFinalQuizApi(
  courseCode: string,
  answers: Record<string, QuizLetter>
): Promise<FinalQuizSubmitResponse> {
  const token = await getBearerToken();
  const res = await fetch(`/api/programs/${encodeURIComponent(courseCode)}/final-quiz/submit`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ answers }),
  });
  const payload = (await res.json().catch(() => ({}))) as Partial<FinalQuizSubmitResponse> & {
    error?: string;
  };
  if (!res.ok) {
    throw new Error(payload.error || 'No se pudo calificar tu cuestionario final.');
  }
  return payload as FinalQuizSubmitResponse;
}

export async function fetchMyCertificatesApi(): Promise<InstitutionalCertificateDTO[]> {
  const token = await getBearerToken();
  const res = await fetch('/api/certificates/my', {
    headers: { Authorization: `Bearer ${token}` },
  });
  const payload = (await res.json().catch(() => ({}))) as {
    certificates?: InstitutionalCertificateDTO[];
    error?: string;
  };
  if (!res.ok) {
    throw new Error(payload.error || 'No se pudieron consultar tus constancias.');
  }
  return Array.isArray(payload.certificates) ? payload.certificates : [];
}

export async function ensureMyCertificateApi(
  courseCode: string
): Promise<InstitutionalCertificateDTO> {
  const token = await getBearerToken();
  const res = await fetch('/api/certificates/ensure', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ courseCode }),
  });
  const payload = (await res.json().catch(() => ({}))) as {
    certificate?: InstitutionalCertificateDTO;
    error?: string;
  };
  if (!res.ok || !payload.certificate) {
    throw new Error(payload.error || 'No se pudo recuperar tu constancia institucional.');
  }
  return payload.certificate;
}

export async function verifyCertificateFolioApi(
  folio: string
): Promise<PublicFolioVerificationResponse> {
  const clean = folio.trim().toUpperCase();
  const res = await fetch(`/api/certificates/verify/${encodeURIComponent(clean)}`);
  const payload = (await res.json().catch(() => ({}))) as PublicFolioVerificationResponse;
  return payload;
}

export async function fetchAdminAcademicOverviewApi(): Promise<AdminAcademicOverviewResponse> {
  const token = await getBearerToken();
  const res = await fetch('/api/admin/academic-overview', {
    headers: { Authorization: `Bearer ${token}` },
  });
  const payload = (await res.json().catch(() => ({}))) as Partial<AdminAcademicOverviewResponse> & {
    error?: string;
  };
  if (!res.ok) {
    throw new Error(payload.error || 'No se pudo cargar el seguimiento académico de estudiantes.');
  }
  return {
    generatedAt: payload.generatedAt || new Date().toISOString(),
    students: Array.isArray(payload.students) ? payload.students : [],
    certificates: Array.isArray(payload.certificates) ? payload.certificates : [],
  };
}
