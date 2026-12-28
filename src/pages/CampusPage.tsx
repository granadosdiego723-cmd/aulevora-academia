import { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  Loader2,
  LogOut,
  RefreshCw,
  UserCheck,
  UserCircle,
  Video,
  XCircle,
} from 'lucide-react';
import { getCourseById, getSchoolById } from '../data/academyData';
import { buildSupportWhatsAppMessage, buildWhatsAppUrl } from '../config/aulevoraConfig';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import {
  COLLECTION_COURSE_BRIDGES,
  getBridgeByCatalogCourseId,
  type CollectionCourseCode,
} from '../data/collectionBridge';
import {
  listAllStudentCourseProgress,
  type StudentCourseProgressRecord,
} from '../services/studentProgressService';
import {
  CourseVisualBanner,
  EDITORIAL_IMAGES,
  NexusLoader,
} from '../components/MotionPrimitives';
import { useAuth } from '../context/AuthContext';
import {
  cancelEnrollmentApplication,
  listCourseResources,
  listStudentAuthorizedCourses,
  listUserContactInquiries,
  listUserEnrollments,
  listUserWorkshopRegistrations,
} from '../services/firebase';
import {
  listCourseAssessments,
  listCourseGrades,
  listCourseLessons,
  listCourseLiveSessions,
  listPendingInvitationsForEmail,
  listUserCertificates,
  listUserMemberships,
  listUserPayments,
} from '../services/lmsFirebase';
import { acceptInstructorInviteApi } from '../services/rbacService';
import type {
  CertificateRecord,
  ContactInquiryRecord,
  CourseAssessmentRecord,
  CourseAuthorizationRecord,
  CourseGradeRecord,
  CourseLessonRecord,
  CourseLiveSessionRecord,
  EnrollmentRecord,
  FacultyResourceRecord,
  InstructorInvitationRecord,
  MembershipRecord,
  PageRoute,
  PaymentRecord,
  WorkshopRegistrationRecord,
} from '../types/academy';

interface CampusPageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectCourse: (courseId: string) => void;
  onOpenCollectionCourse?: (code: CollectionCourseCode) => void;
}

type CampusTab = 'courses' | 'applications' | 'activity' | 'credentials' | 'profile';
type CourseViewTab = 'lessons' | 'resources' | 'assessments' | 'live';

function formatDate(date: Date | null | undefined): string {
  if (!date) return '—';
  return new Intl.DateTimeFormat('es-ES', { dateStyle: 'short' }).format(date);
}

export function CampusPage({
  onNavigate,
  onSelectCourse,
  onOpenCollectionCourse,
}: CampusPageProps) {
  const { user, rbacSession, signOut, refreshSession } = useAuth();
  const [activeTab, setActiveTab] = useState<CampusTab>('courses');
  const [courseViewTab, setCourseViewTab] = useState<CourseViewTab>('lessons');

  const [authorizedCourses, setAuthorizedCourses] = useState<CourseAuthorizationRecord[]>([]);
  const [collectionProgress, setCollectionProgress] = useState<StudentCourseProgressRecord[]>([]);
  const [enrollments, setEnrollments] = useState<EnrollmentRecord[]>([]);
  const [workshops, setWorkshops] = useState<WorkshopRegistrationRecord[]>([]);
  const [inquiries, setInquiries] = useState<ContactInquiryRecord[]>([]);
  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);
  const [memberships, setMemberships] = useState<MembershipRecord[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [pendingInvites, setPendingInvites] = useState<InstructorInvitationRecord[]>([]);

  // Course-scoped content
  const [selectedCourseId, setSelectedCourseId] = useState<string>('');
  const [courseLessons, setCourseLessons] = useState<CourseLessonRecord[]>([]);
  const [courseResources, setCourseResources] = useState<FacultyResourceRecord[]>([]);
  const [courseAssessments, setCourseAssessments] = useState<CourseAssessmentRecord[]>([]);
  const [courseGrades, setCourseGrades] = useState<CourseGradeRecord[]>([]);
  const [courseLiveSessions, setCourseLiveSessions] = useState<CourseLiveSessionRecord[]>([]);
  const [loadingCourseContent, setLoadingCourseContent] = useState(false);

  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);
  const [cancelingId, setCancelingId] = useState<string | null>(null);
  const [acceptingInviteId, setAcceptingInviteId] = useState<string | null>(null);

  const loadCampusData = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const [authList, enrList, wsList, inqList, certList, memList, payList, invList, progList] =
        await Promise.all([
          listStudentAuthorizedCourses(user.uid),
          listUserEnrollments(user.uid),
          listUserWorkshopRegistrations(user.uid),
          listUserContactInquiries(user.uid),
          listUserCertificates(user.uid),
          listUserMemberships(user.uid),
          listUserPayments(user.uid),
          user.email ? listPendingInvitationsForEmail(user.email) : Promise.resolve([]),
          listAllStudentCourseProgress(user.uid),
        ]);
      const activeAuth = authList.filter((item) => item.status === 'active');
      setAuthorizedCourses(activeAuth);
      setCollectionProgress(progList);
      setEnrollments(enrList);
      setWorkshops(wsList);
      setInquiries(inqList);
      setCertificates(certList);
      setMemberships(memList);
      setPayments(payList);
      setPendingInvites(invList);
      setSelectedCourseId((prev) =>
        activeAuth.some((c) => c.courseId === prev) ? prev : activeAuth[0]?.courseId || ''
      );
    } catch {
      setErrorMsg('No fue posible cargar tus datos personales de NEXUS CAMPUS.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void loadCampusData();
  }, [loadCampusData]);

  useEffect(() => {
    if (!selectedCourseId || !user) {
      setCourseLessons([]);
      setCourseResources([]);
      setCourseAssessments([]);
      setCourseGrades([]);
      setCourseLiveSessions([]);
      return;
    }
    setLoadingCourseContent(true);
    Promise.all([
      listCourseLessons(selectedCourseId, true).catch(() => []),
      listCourseResources(selectedCourseId).catch(() => []),
      listCourseAssessments(selectedCourseId, true).catch(() => []),
      listCourseGrades(selectedCourseId, user.uid).catch(() => []),
      listCourseLiveSessions(selectedCourseId).catch(() => []),
    ])
      .then(([les, res, ass, grd, liv]) => {
        setCourseLessons(les);
        setCourseResources(res);
        setCourseAssessments(ass);
        setCourseGrades(grd);
        setCourseLiveSessions(liv);
      })
      .finally(() => setLoadingCourseContent(false));
  }, [selectedCourseId, user]);

  const handleCancelEnrollment = async (enrollmentId: string) => {
    setCancelingId(enrollmentId);
    setErrorMsg(null);
    try {
      await cancelEnrollmentApplication(enrollmentId);
      await loadCampusData();
    } catch {
      setErrorMsg('No fue posible cancelar tu solicitud en este momento.');
    } finally {
      setCancelingId(null);
    }
  };

  const handleAcceptInstructorInvite = async (invite: InstructorInvitationRecord) => {
    setAcceptingInviteId(invite.id);
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      await acceptInstructorInviteApi(invite.id);
      await refreshSession();
      setFeedbackMsg('Invitación docente aceptada. Redirigiendo a NEXUS FACULTY...');
      onNavigate('faculty');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'No fue posible aceptar la invitación.');
    } finally {
      setAcceptingInviteId(null);
    }
  };

  const selectedCourse = selectedCourseId ? getCourseById(selectedCourseId) : undefined;
  const selectedSchool = selectedCourse ? getSchoolById(selectedCourse.schoolId) : undefined;

  return (
    <div className="nexus-portal-campus min-h-[calc(100vh-4rem)]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* 256px Sticky Student Sidebar */}
          <aside className="w-full lg:w-[256px] shrink-0 lg:sticky lg:top-24 nexus-surface rounded-2xl p-5 space-y-6">
            <div className="space-y-1.5 pb-4 border-b border-[rgba(244,245,250,0.09)]">
              <div className="flex items-center gap-2 text-[#00E5FF]">
                <GraduationCap className="w-4 h-4" />
                <span className="font-mono-tabular text-[11px] uppercase tracking-wider">STUDENT</span>
              </div>
              <h1 className="font-display text-lg font-bold tracking-tight text-[#F4F5FA]">AULEVORA CAMPUS</h1>
              <p className="text-xs text-[#9BA3BE] truncate">{rbacSession?.displayName}</p>
              <p className="font-mono-tabular text-[11px] text-[#9BA3BE]/80 truncate">
                {rbacSession?.email}
              </p>
            </div>

            <nav aria-label="Navegación NEXUS CAMPUS" className="space-y-1">
              {[
                { id: 'courses' as CampusTab, label: 'Mis programas', icon: BookOpen },
                { id: 'applications' as CampusTab, label: 'Historial de compras', icon: FileText },
                { id: 'activity' as CampusTab, label: 'Actividad', icon: Calendar },
                { id: 'credentials' as CampusTab, label: 'Constancias', icon: Award },
                { id: 'profile' as CampusTab, label: 'Mi perfil', icon: UserCircle },
              ].map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer text-left ${
                      active
                        ? 'bg-[#090B14] text-[#00E5FF] hairline-border border-[#00E5FF]/40 shadow-[inset_2px_0_0_#00E5FF]'
                        : 'text-[#9BA3BE] hover:text-[#F4F5FA] hover:bg-[#090B14]/50'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="pt-4 border-t border-[rgba(244,245,250,0.09)] space-y-2">
              <a
                href={buildWhatsAppUrl(buildSupportWhatsAppMessage('acceso'))}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl nexus-btn-primary text-xs font-semibold"
              >
                <span className="inline-flex items-center gap-1.5">
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  Ayuda por WhatsApp
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('catalogo')}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl nexus-btn-secondary text-xs font-medium cursor-pointer"
              >
                <span>Explorar programas</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#60A5FA]" />
              </button>
              <button
                type="button"
                onClick={() => {
                  void signOut().then(() => onNavigate('acceso'));
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-[#9BA3BE] hover:text-[#F4F5FA] transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Cambiar cuenta / Cerrar sesión
              </button>
            </div>
          </aside>

          {/* Main Campus Canvas */}
          <div className="flex-1 min-w-0 w-full space-y-6">
            {/* Pending Instructor Invitation Banner (Issued exclusively by SUPER_ADMIN) */}
            {pendingInvites.length > 0 && (
              <div className="nexus-surface border-[#C83DFF]/50 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <UserCheck className="w-5 h-5 text-[#C83DFF] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-mono-tabular text-xs text-[#C83DFF] uppercase">
                      Invitación oficial a NEXUS FACULTY
                    </p>
                    <p className="text-sm font-medium text-[#F4F5FA]">
                      El propietario de NEXUS ACADEMY te ha invitado como docente ({pendingInvites[0].specialty}).
                    </p>
                    <p className="text-xs text-[#9BA3BE]">
                      Al aceptar, tu cuenta pasará de forma verificada al rol INSTRUCTOR con acceso a NEXUS FACULTY.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={acceptingInviteId === pendingInvites[0].id}
                  onClick={() => void handleAcceptInstructorInvite(pendingInvites[0])}
                  className="px-4 py-2.5 rounded-xl nexus-btn-primary text-xs font-medium shrink-0 cursor-pointer disabled:opacity-50"
                >
                  {acceptingInviteId === pendingInvites[0].id
                    ? 'Activando rol docente...'
                    : 'Aceptar invitación docente'}
                </button>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[rgba(244,245,250,0.09)]">
              <div className="space-y-1">
                <p className="font-mono-tabular text-xs text-[#00E5FF]">
                  Espacio personal aislado · Datos protegidos por cuenta
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#FFFFFF]">
                  {activeTab === 'courses'
                    ? 'MIS PROGRAMAS'
                    : activeTab === 'applications'
                    ? 'Historial de compras y accesos'
                    : activeTab === 'activity'
                    ? 'Actividad reciente'
                    : activeTab === 'credentials'
                    ? 'Constancias y comprobantes'
                    : 'Información de mi cuenta'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => void loadCampusData()}
                disabled={loading}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl nexus-btn-secondary text-xs cursor-pointer self-start sm:self-auto"
              >
                <RefreshCw className={`w-3.5 h-3.5 text-[#00E5FF] ${loading ? 'animate-spin' : ''}`} />
                Actualizar
              </button>
            </div>

            {/* 4-Metric Strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 nexus-surface rounded-2xl divide-y md:divide-y-0 md:divide-x divide-[rgba(244,245,250,0.09)] overflow-hidden">
              <div className="p-5 space-y-1.5">
                <p className="text-xs text-[#9BA3BE]">Cursos autorizados</p>
                <p className="font-accent font-mono-tabular text-2xl sm:text-[1.75rem] font-semibold text-[#00E5FF]">
                  {authorizedCourses.length}
                </p>
              </div>
              <div className="p-5 space-y-1.5">
                <p className="text-xs text-[#9BA3BE]">Solicitudes</p>
                <p className="font-accent font-mono-tabular text-2xl sm:text-[1.75rem] font-semibold text-[#F4F5FA]">
                  {enrollments.length}
                </p>
              </div>
              <div className="p-5 space-y-1.5">
                <p className="text-xs text-[#9BA3BE]">Workshops</p>
                <p className="font-accent font-mono-tabular text-2xl sm:text-[1.75rem] font-semibold text-[#C83DFF]">
                  {workshops.length}
                </p>
              </div>
              <div className="p-5 space-y-1.5">
                <p className="text-xs text-[#9BA3BE]">Certificados</p>
                <p className="font-accent font-mono-tabular text-2xl sm:text-[1.75rem] font-semibold text-[#00E5FF]">
                  {certificates.filter((c) => c.status === 'issued').length}
                </p>
              </div>
            </div>

            {errorMsg && (
              <div role="alert" className="p-4 rounded-xl nexus-surface border-[#FF8A8A]/40 text-sm text-[#FF8A8A]">
                {errorMsg}
              </div>
            )}

            {feedbackMsg && (
              <div
                role="status"
                className="p-4 rounded-xl nexus-surface border-[#00E5FF]/40 flex items-center gap-2.5 text-sm text-[#00E5FF]"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{feedbackMsg}</span>
              </div>
            )}

            {loading ? (
              <div className="nexus-surface rounded-2xl p-12 flex items-center justify-center">
                <NexusLoader label="Cargando tu NEXUS CAMPUS..." />
              </div>
            ) : activeTab === 'courses' ? (
              <div className="space-y-6">
                {/* Real Computed Student Summary & "Continuar aprendiendo" Banner — Strictly Authorized Courses Only */}
                {(() => {
                  const authorizedIds = new Set(
                    authorizedCourses
                      .filter((a) => a.status === 'active')
                      .map((a) => a.courseId)
                  );
                  const authorizedBridges = COLLECTION_COURSE_BRIDGES.filter((b) =>
                    authorizedIds.has(b.catalogCourseId)
                  );
                  const authorizedCodes = new Set(
                    authorizedBridges.map((b) => b.collectionCode)
                  );
                  const authorizedProgress = collectionProgress.filter((p) =>
                    authorizedCodes.has(p.courseCode as CollectionCourseCode)
                  );
                  const startedCourses = authorizedProgress.filter(
                    (p) =>
                      p.progressPercent > 0 ||
                      p.completedUnits.length > 0 ||
                      p.visitedUnits.length > 0 ||
                      Object.keys(p.quizScores).length > 0
                  );
                  const completedCourses = startedCourses.filter(
                    (p) => p.completedModules.length >= 5 && p.progressPercent >= 100
                  );
                  const inProgressCourses = startedCourses.filter(
                    (p) => p.progressPercent < 100
                  );
                  const overallAvg =
                    authorizedBridges.length > 0
                      ? Math.round(
                          authorizedBridges.reduce((sum, b) => {
                            const saved = authorizedProgress.find(
                              (p) => p.courseCode === b.collectionCode
                            );
                            return sum + (saved?.progressPercent ?? 0);
                          }, 0) / authorizedBridges.length
                        )
                      : 0;
                  const totalCompletedLessons = authorizedProgress.reduce(
                    (sum, p) => sum + p.completedUnits.length,
                    0
                  );
                  const totalVisitedLessons = authorizedProgress.reduce(
                    (sum, p) => sum + p.visitedUnits.length,
                    0
                  );
                  const latestActive = [...startedCourses].sort(
                    (a, b) => (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0)
                  )[0];
                  const resumeCourse =
                    inProgressCourses.sort(
                      (a, b) => (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0)
                    )[0] ?? latestActive;
                  const resumeBridge = resumeCourse
                    ? authorizedBridges.find(
                        (b) => b.collectionCode === resumeCourse.courseCode
                      )
                    : authorizedBridges[0] ?? null;
                  const resumeAreaLabel = resumeCourse
                    ? /^0([1-6])_MODULO_\d$/.test(resumeCourse.lastArea)
                      ? `Módulo ${resumeCourse.lastArea.slice(1, 2)} · Subtema ${
                          resumeCourse.lastSubtopicIndex + 1
                        }`
                      : resumeCourse.lastArea === 'PROJECT_EVAL'
                      ? 'Proyecto integrador y evaluaciones'
                      : 'Programa del curso'
                    : '';

                  if (authorizedBridges.length === 0) {
                    return null;
                  }

                  return (
                    <section
                      aria-label="Continuar aprendiendo y resumen real de avance"
                      className="nexus-surface rounded-2xl p-6 space-y-5 border border-[#00E5FF]/25"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="space-y-1.5">
                          <p className="font-mono-tabular text-[11px] text-[#00E5FF] uppercase">
                            Continuar aprendiendo · Acceso individual verificado
                          </p>
                          {resumeCourse && resumeBridge ? (
                            <>
                              <h3 className="font-display text-lg sm:text-xl font-bold text-[#F4F5FA]">
                                {resumeBridge.officialCode} — {resumeBridge.title}
                              </h3>
                              <p className="text-xs text-[#9BA3BE]">
                                Última posición: <span className="text-[#F4F5FA]">{resumeAreaLabel}</span> · Avance: <span className="text-[#00E5FF] font-semibold">{resumeCourse.progressPercent}%</span> · Última actividad: {formatDate(resumeCourse.updatedAt)}
                              </p>
                            </>
                          ) : resumeBridge ? (
                            <>
                              <h3 className="font-display text-lg sm:text-xl font-bold text-[#F4F5FA]">
                                {resumeBridge.officialCode} — {resumeBridge.title}
                              </h3>
                              <p className="text-xs text-[#9BA3BE]">
                                Tu programa ya está habilitado en tu campus personal. Comienza desde el Módulo 1 y tu avance se guardará automáticamente.
                              </p>
                            </>
                          ) : null}
                        </div>

                        {resumeBridge && (
                          <button
                            type="button"
                            onClick={() => {
                              if (onOpenCollectionCourse) {
                                onOpenCollectionCourse(resumeBridge.collectionCode);
                              } else {
                                onNavigate('coleccion');
                              }
                            }}
                            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl nexus-btn-primary text-xs sm:text-sm font-medium shrink-0 cursor-pointer"
                          >
                            {resumeCourse ? 'Continuar aprendiendo' : `Comenzar ${resumeBridge.officialCode}`}
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4 border-t border-[rgba(244,245,250,0.08)] text-xs">
                        <div className="rounded-xl bg-[#090B14] hairline-border p-3">
                          <span className="text-[#9BA3BE] block">Avance general</span>
                          <span className="font-mono-tabular text-base font-semibold text-[#00E5FF]">
                            {overallAvg}%
                          </span>
                        </div>
                        <div className="rounded-xl bg-[#090B14] hairline-border p-3">
                          <span className="text-[#9BA3BE] block">En progreso / Finalizados</span>
                          <span className="font-mono-tabular text-base font-semibold text-[#F4F5FA]">
                            {inProgressCourses.length} / {completedCourses.length}
                          </span>
                        </div>
                        <div className="rounded-xl bg-[#090B14] hairline-border p-3">
                          <span className="text-[#9BA3BE] block">Lecciones comp. / vistas</span>
                          <span className="font-mono-tabular text-base font-semibold text-[#F4F5FA]">
                            {totalCompletedLessons} / {totalVisitedLessons}
                          </span>
                        </div>
                        <div className="rounded-xl bg-[#090B14] hairline-border p-3">
                          <span className="text-[#9BA3BE] block">Última actividad</span>
                          <span className="font-mono-tabular text-base font-semibold text-[#F4F5FA]">
                            {latestActive ? formatDate(latestActive.updatedAt) : 'Sin actividad'}
                          </span>
                        </div>
                      </div>
                    </section>
                  );
                })()}

                {/* EXCLUSIVELY Authorized Programs for this Student UID */}
                {(() => {
                  const authorizedIds = new Set(
                    authorizedCourses
                      .filter((a) => a.status === 'active')
                      .map((a) => a.courseId)
                  );
                  const authorizedBridges = COLLECTION_COURSE_BRIDGES.filter((b) =>
                    authorizedIds.has(b.catalogCourseId)
                  );
                  if (authorizedBridges.length === 0) return null;

                  return (
                    <section
                      aria-label="Programas habilitados en tu campus personal"
                      className="nexus-surface rounded-2xl p-6 space-y-5"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[rgba(244,245,250,0.09)]">
                        <div className="space-y-1">
                          <p className="font-mono-tabular text-[11px] text-[#22F3FF] uppercase">
                            Campus personal · Acceso exclusivo a tus programas autorizados
                          </p>
                          <h3 className="font-display text-lg sm:text-xl font-bold text-[#F4F5FA]">
                            {authorizedBridges.length === 1
                              ? 'Tu programa habilitado'
                              : `Tus ${authorizedBridges.length} programas habilitados`}
                          </h3>
                          <p className="text-xs text-[#9BA3BE]">
                            Solo se muestran los cursos confirmados y asignados a tu cuenta. Cada módulo completado, práctica y proyecto se sincroniza automáticamente.
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                        {authorizedBridges.map((bridge) => {
                          const saved = collectionProgress.find(
                            (p) => p.courseCode === bridge.collectionCode
                          );
                          const percent = saved?.progressPercent ?? 0;
                          const modsDone = saved?.completedModules.length ?? 0;
                          const quizzesDone = saved ? Object.keys(saved.quizScores).length : 0;
                          const hasProject = Boolean(
                            saved &&
                              (saved.projectNotes.trim().length >= 20 ||
                                saved.projectSubmissionUrl.trim().length > 0)
                          );

                          return (
                            <div
                              key={bridge.collectionCode}
                              className="rounded-xl bg-[#090B14] hairline-border p-4 flex flex-col justify-between gap-4"
                            >
                              <div className="space-y-2.5">
                                <div className="flex items-center justify-between gap-2">
                                  <span
                                    className="font-mono-tabular text-[11px] font-semibold px-2 py-0.5 rounded bg-[#101426] border"
                                    style={{
                                      color: bridge.accentHex,
                                      borderColor: `${bridge.accentHex}44`,
                                    }}
                                  >
                                    {bridge.officialCode}
                                  </span>
                                  <span className="font-mono-tabular text-xs font-semibold text-[#F4F5FA]">
                                    {percent}%
                                  </span>
                                </div>

                                <h4 className="font-display text-sm font-semibold text-[#F4F5FA] leading-snug">
                                  {bridge.title}
                                </h4>

                                <div className="h-1.5 w-full rounded-full bg-[#101426] overflow-hidden">
                                  <div
                                    className="h-full rounded-full transition-all duration-300"
                                    style={{
                                      width: `${percent}%`,
                                      background: `linear-gradient(90deg, ${bridge.accentHex} 0%, #A855F7 70%, #FF3B7F 100%)`,
                                    }}
                                  />
                                </div>

                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#9BA3BE]">
                                  <span>Módulos: {modsDone}</span>
                                  <span>·</span>
                                  <span>Prácticas: {quizzesDone}</span>
                                  <span>·</span>
                                  <span>Proyecto: {hasProject ? 'Guardado' : 'Pendiente'}</span>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() =>
                                  onOpenCollectionCourse
                                    ? onOpenCollectionCourse(bridge.collectionCode)
                                    : onNavigate('coleccion')
                                }
                                className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg nexus-btn-secondary text-xs font-medium cursor-pointer"
                              >
                                {percent > 0 ? 'Continuar curso' : 'Abrir curso'}
                                <ArrowRight className="w-3.5 h-3.5 text-[#00E5FF]" />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  );
                })()}

                {authorizedCourses.length === 0 ? (
                <div className="nexus-surface rounded-2xl overflow-hidden">
                  <div className="relative h-44 sm:h-52 overflow-hidden border-b border-[rgba(244,245,250,0.08)]">
                    <img
                      src={EDITORIAL_IMAGES.campusAtrium}
                      alt="Atrio digital de NEXUS CAMPUS"
                      className="w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#101426] via-[#101426]/45 to-transparent"
                    />
                  </div>
                  <div className="p-8 sm:p-10 space-y-5">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#FFFFFF]">
                      Todavía no tienes programas en tu biblioteca
                    </h3>
                    <p className="text-sm text-[#C4CAD4] leading-relaxed max-w-2xl">
                      Todavía no tienes programas en tu biblioteca. Explora nuestra oferta académica
                      y encuentra el programa ideal para ti.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => onNavigate('catalogo')}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl au-btn-red text-sm font-semibold cursor-pointer"
                      >
                        Explorar programas
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('contacto')}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl nexus-btn-primary text-sm font-semibold cursor-pointer"
                      >
                        Soporte por WhatsApp
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                  {/* Course Selector */}
                  <div className="xl:col-span-4 space-y-2.5">
                    {authorizedCourses.map((authItem) => {
                      const active = selectedCourseId === authItem.courseId;
                      return (
                        <button
                          key={authItem.id}
                          type="button"
                          onClick={() => setSelectedCourseId(authItem.courseId)}
                          className={`w-full text-left p-4 rounded-2xl transition-all cursor-pointer ${
                            active
                              ? 'nexus-surface border-[#00E5FF]/50 shadow-[inset_2px_0_0_#00E5FF]'
                              : 'bg-[#101426]/60 hairline-border hover:bg-[#101426]'
                          }`}
                        >
                          <p className="font-mono-tabular text-[11px] text-[#00E5FF]">
                            {authItem.courseCode}
                          </p>
                          <p className="font-display text-sm font-semibold text-[#F4F5FA] mt-1">
                            {authItem.courseTitle}
                          </p>
                          <p className="text-[11px] text-[#9BA3BE] mt-1">
                            Autorizado el {formatDate(authItem.createdAt)}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Selected Course Workspace */}
                  <div className="xl:col-span-8 space-y-5">
                    {selectedCourse && (
                      <>
                        <section className="nexus-surface rounded-2xl overflow-hidden">
                          {selectedSchool && (
                            <CourseVisualBanner
                              imageUrl={selectedSchool.imageUrl}
                              imageAlt={selectedSchool.imageAlt}
                              accentHex={selectedSchool.accentHex}
                              courseCode={selectedCourse.code}
                              schoolShortName={selectedSchool.shortName}
                              level={selectedCourse.level}
                              title={selectedCourse.title}
                              className="h-40 sm:h-48"
                            />
                          )}
                          <div className="p-6 space-y-3">
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                              <div className="space-y-1">
                                <p className="font-mono-tabular text-xs text-[#00E5FF]">
                                  {selectedCourse.code} · {selectedSchool?.name}
                                </p>
                                <h3 className="font-display text-xl font-bold text-[#F4F5FA]">
                                  {selectedCourse.title}
                                </h3>
                              </div>
                              <div className="flex flex-wrap items-center gap-3 shrink-0">
                                {(() => {
                                  const bridge = getBridgeByCatalogCourseId(selectedCourse.id);
                                  if (!bridge || !onOpenCollectionCourse) return null;
                                  return (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onOpenCollectionCourse(bridge.collectionCode)
                                      }
                                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg nexus-btn-primary text-xs font-medium cursor-pointer"
                                    >
                                      <BookOpen className="w-3.5 h-3.5" />
                                      Abrir 6 módulos ({bridge.collectionCode})
                                    </button>
                                  );
                                })()}
                                <button
                                  type="button"
                                  onClick={() => onSelectCourse(selectedCourse.id)}
                                  className="text-xs text-[#00E5FF] hover:underline shrink-0 cursor-pointer"
                                >
                                  Ver ficha académica completa
                                </button>
                              </div>
                            </div>
                            <p className="text-xs text-[#9BA3BE] leading-relaxed">
                              {selectedCourse.description}
                            </p>
                          </div>
                        </section>

                        {/* Real-Data Student Course Progress Summary (Zero Fabricated Metrics) */}
                        {(() => {
                          const publishedLessonsCount = courseLessons.length;
                          const publishedAssessmentsCount = courseAssessments.length;
                          const gradedCount = courseGrades.length;
                          const avgScorePercent =
                            gradedCount > 0
                              ? Math.round(
                                  courseGrades.reduce(
                                    (acc, g) => acc + (g.maxScore > 0 ? (g.score / g.maxScore) * 100 : 0),
                                    0
                                  ) / gradedCount
                                )
                              : null;
                          const avgProgressPercent =
                            gradedCount > 0
                              ? Math.round(
                                  courseGrades.reduce((acc, g) => acc + (g.progressPercent || 0), 0) /
                                    gradedCount
                                )
                              : 0;
                          const projectAssessments = courseAssessments.filter(
                            (a) =>
                              a.assessmentType === 'Proyecto práctico' ||
                              a.assessmentType === 'Entrega final'
                          );
                          const projectGrades = courseGrades.filter((g) =>
                            projectAssessments.some((p) => p.id === g.assessmentId)
                          );
                          const activityAssessments = courseAssessments.filter(
                            (a) => a.assessmentType === 'Quiz' || a.assessmentType === 'Rúbrica'
                          );
                          const activityGrades = courseGrades.filter((g) =>
                            activityAssessments.some((a) => a.id === g.assessmentId)
                          );
                          const completedModulesSet = new Set(
                            courseLessons.map((l) => l.moduleCode).filter(Boolean)
                          );

                          return (
                            <section
                              aria-label="Seguimiento real del estudiante en este curso"
                              className="nexus-surface rounded-2xl p-5 space-y-4"
                            >
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <div>
                                  <p className="font-mono-tabular text-[11px] text-[#22F3FF]">
                                    SEGUIMIENTO REAL EN NEXUS CAMPUS
                                  </p>
                                  <p className="text-xs text-[#9BA3BE]">
                                    Datos calculados exclusivamente a partir de los registros reales de tu curso.
                                  </p>
                                </div>
                                <span className="font-mono-tabular text-xs font-semibold text-[#F4F5FA]">
                                  Progreso reportado: {avgProgressPercent}%
                                </span>
                              </div>

                              <div className="h-1.5 w-full rounded-full bg-[#090B14] overflow-hidden">
                                <div
                                  className="h-full rounded-full transition-all duration-300"
                                  style={{
                                    width: `${Math.min(100, Math.max(0, avgProgressPercent))}%`,
                                    background: 'linear-gradient(90deg, #22F3FF 0%, #A855F7 65%, #FF3B7F 100%)',
                                  }}
                                />
                              </div>

                              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
                                <div className="rounded-xl bg-[#090B14] hairline-border p-3">
                                  <p className="text-[#9BA3BE]">Módulos</p>
                                  <p className="font-mono-tabular font-semibold text-[#F4F5FA] mt-1">
                                    {completedModulesSet.size} / {selectedCourse.modules.length}
                                  </p>
                                  <p className="text-[10px] text-[#9BA3BE]/75">con lecciones activas</p>
                                </div>
                                <div className="rounded-xl bg-[#090B14] hairline-border p-3">
                                  <p className="text-[#9BA3BE]">Lecciones</p>
                                  <p className="font-mono-tabular font-semibold text-[#F4F5FA] mt-1">
                                    {publishedLessonsCount}
                                  </p>
                                  <p className="text-[10px] text-[#9BA3BE]/75">disponibles</p>
                                </div>
                                <div className="rounded-xl bg-[#090B14] hairline-border p-3">
                                  <p className="text-[#9BA3BE]">Actividades / Quiz</p>
                                  <p className="font-mono-tabular font-semibold text-[#F4F5FA] mt-1">
                                    {activityGrades.length} / {activityAssessments.length}
                                  </p>
                                  <p className="text-[10px] text-[#9BA3BE]/75">calificadas</p>
                                </div>
                                <div className="rounded-xl bg-[#090B14] hairline-border p-3">
                                  <p className="text-[#9BA3BE]">Evaluaciones</p>
                                  <p className="font-mono-tabular font-semibold text-[#F4F5FA] mt-1">
                                    {gradedCount} / {publishedAssessmentsCount}
                                  </p>
                                  <p className="text-[10px] text-[#9BA3BE]/75">registradas</p>
                                </div>
                                <div className="rounded-xl bg-[#090B14] hairline-border p-3">
                                  <p className="text-[#9BA3BE]">Calificación</p>
                                  <p className="font-mono-tabular font-semibold text-[#22F3FF] mt-1">
                                    {avgScorePercent !== null ? `${avgScorePercent}/100` : 'Sin notas'}
                                  </p>
                                  <p className="text-[10px] text-[#9BA3BE]/75">promedio real</p>
                                </div>
                                <div className="rounded-xl bg-[#090B14] hairline-border p-3">
                                  <p className="text-[#9BA3BE]">Proyecto final</p>
                                  <p className="font-mono-tabular font-semibold text-[#F4F5FA] mt-1">
                                    {projectGrades.length > 0
                                      ? `${projectGrades[0].score}/${projectGrades[0].maxScore}`
                                      : projectAssessments.length > 0
                                      ? 'Pendiente'
                                      : 'Sin publicar'}
                                  </p>
                                  <p className="text-[10px] text-[#9BA3BE]/75">estado real</p>
                                </div>
                              </div>
                            </section>
                          );
                        })()}

                        {/* Course Inner Tabs */}
                        <div className="flex flex-wrap gap-1.5 nexus-surface rounded-2xl p-1.5">
                          {[
                            { id: 'lessons' as CourseViewTab, label: `Temario y Lecciones (${courseLessons.length})`, icon: Layers },
                            { id: 'resources' as CourseViewTab, label: `Materiales (${courseResources.length})`, icon: FileText },
                            { id: 'assessments' as CourseViewTab, label: `Evaluaciones y Notas (${courseAssessments.length})`, icon: Award },
                            { id: 'live' as CourseViewTab, label: `Calendario LIVE (${courseLiveSessions.length})`, icon: Video },
                          ].map((t) => {
                            const Icon = t.icon;
                            return (
                              <button
                                key={t.id}
                                type="button"
                                onClick={() => setCourseViewTab(t.id)}
                                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium cursor-pointer transition-all ${
                                  courseViewTab === t.id
                                    ? 'nexus-btn-primary'
                                    : 'text-[#9BA3BE] hover:text-[#F4F5FA]'
                                }`}
                              >
                                <Icon className="w-3.5 h-3.5" />
                                {t.label}
                              </button>
                            );
                          })}
                        </div>

                        {loadingCourseContent ? (
                          <div className="nexus-surface rounded-2xl p-8 flex items-center justify-center">
                            <NexusLoader label="Cargando contenido del curso..." />
                          </div>
                        ) : courseViewTab === 'lessons' ? (
                          <section className="nexus-surface rounded-2xl p-5 space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {selectedCourse.modules.map((mod) => (
                              <div
                                key={mod.code}
                                className="p-3.5 rounded-lg bg-[#090B14] hairline-border space-y-1"
                              >
                                <p className="font-mono-tabular text-[11px] text-[#C83DFF]">
                                  {mod.code}
                                </p>
                                <p className="text-xs font-medium text-[#F4F5FA]">{mod.title}</p>
                              </div>
                            ))}
                          </div>
                          {courseLessons.length > 0 && (
                            <div className="space-y-3 pt-2 border-t border-[rgba(244,245,250,0.09)]">
                              <p className="font-mono-tabular text-xs text-[#00E5FF]">
                                LECCIONES PUBLICADAS POR TU DOCENTE
                              </p>
                              {courseLessons.map((les) => (
                                <div key={les.id} className="p-4 rounded-lg bg-[#090B14] hairline-border space-y-1.5">
                                  <p className="font-mono-tabular text-[11px] text-[#00E5FF]">
                                    {les.moduleCode} · {les.moduleTitle} · {les.durationMinutes} min
                                  </p>
                                  <p className="text-sm font-medium text-[#F4F5FA]">{les.title}</p>
                                  <p className="text-xs text-[#9BA3BE] whitespace-pre-line">{les.content}</p>
                                </div>
                              ))}
                            </div>
                          )}
                        </section>
                      ) : courseViewTab === 'resources' ? (
                        <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                          {courseResources.length === 0 ? (
                            <div className="p-6 text-sm text-[#9BA3BE]">
                              Tu docente aún no ha publicado guías ni avisos para este programa.
                            </div>
                          ) : (
                            <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                              {courseResources.map((res) => (
                                <div key={res.id} className="p-5 space-y-1.5">
                                  <p className="font-mono-tabular text-[11px] text-[#00E5FF]">
                                    {res.resourceType} · {res.instructorName} · {formatDate(res.createdAt)}
                                  </p>
                                  <p className="font-display text-sm font-semibold text-[#F4F5FA]">
                                    {res.title}
                                  </p>
                                  <p className="text-xs text-[#9BA3BE] whitespace-pre-line">
                                    {res.summary}
                                  </p>
                                  {res.resourceUrl && res.resourceUrl.startsWith('https://') && (
                                    <a
                                      href={res.resourceUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 text-xs text-[#00E5FF] hover:underline pt-1"
                                    >
                                      Abrir material externo
                                      <ExternalLink className="w-3 h-3" />
                                    </a>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </section>
                      ) : courseViewTab === 'assessments' ? (
                        <div className="space-y-4">
                          <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                            <div className="p-4 border-b border-[rgba(244,245,250,0.09)]">
                              <h4 className="font-display text-sm font-semibold text-[#F4F5FA]">
                                Evaluaciones publicadas ({courseAssessments.length})
                              </h4>
                            </div>
                            {courseAssessments.length === 0 ? (
                              <div className="p-6 text-xs text-[#9BA3BE]">
                                No hay evaluaciones publicadas en este curso todavía.
                              </div>
                            ) : (
                              <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                                {courseAssessments.map((a) => {
                                  const myGrade = courseGrades.find((g) => g.assessmentId === a.id);
                                  return (
                                    <div key={a.id} className="p-5 space-y-2">
                                      <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div>
                                          <p className="font-mono-tabular text-[11px] text-[#C83DFF]">
                                            {a.assessmentType} · Máx {a.maxScore} pts · Entrega: {a.dueDateLabel}
                                          </p>
                                          <p className="text-sm font-semibold text-[#F4F5FA]">{a.title}</p>
                                        </div>
                                        {myGrade ? (
                                          <span className="font-mono-tabular text-xs text-[#00E5FF]">
                                            Calificación: {myGrade.score}/{myGrade.maxScore} ({myGrade.progressPercent}%)
                                          </span>
                                        ) : (
                                          <span className="font-mono-tabular text-xs text-[#9BA3BE]">
                                            Pendiente de calificación
                                          </span>
                                        )}
                                      </div>
                                      <p className="text-xs text-[#9BA3BE]">{a.instructions}</p>
                                      {myGrade?.feedback && (
                                        <p className="text-xs text-[#00E5FF] bg-[#090B14] p-3 rounded-lg hairline-border">
                                          Retroalimentación ({myGrade.gradedByName}): {myGrade.feedback}
                                        </p>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </section>
                        </div>
                      ) : (
                        <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                          {courseLiveSessions.length === 0 ? (
                            <div className="p-6 text-sm text-[#9BA3BE]">
                              Tu docente aún no ha programado clases ni sesiones LIVE.
                            </div>
                          ) : (
                            <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                              {courseLiveSessions.map((s) => (
                                <div key={s.id} className="p-5 space-y-1.5">
                                  <p className="font-mono-tabular text-[11px] text-[#00E5FF]">
                                    {s.scheduledDate} · {s.startTime} ({s.durationMinutes} min) · {s.sessionType} ·{' '}
                                    <span className="uppercase">{s.status}</span>
                                  </p>
                                  <p className="font-display text-sm font-semibold text-[#F4F5FA]">
                                    {s.title}
                                  </p>
                                  {s.notes && <p className="text-xs text-[#9BA3BE]">{s.notes}</p>}
                                  {s.meetingUrl && s.meetingUrl.startsWith('https://') && (
                                    <a
                                      href={s.meetingUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 text-xs text-[#00E5FF] hover:underline pt-1"
                                    >
                                      Entrar a la sesión LIVE
                                      <ExternalLink className="w-3 h-3" />
                                    </a>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </section>
                      )}
                    </>
                  )}
                </div>
              </div>
            )}
            </div>
          ) : activeTab === 'applications' ? (
            <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
              {enrollments.length === 0 ? (
                <div className="p-8 space-y-4">
                  <p className="text-sm text-[#9BA3BE]">
                    No tienes solicitudes de inscripción registradas con esta cuenta.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('inscripciones')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] text-xs font-medium text-[#F4F5FA] cursor-pointer"
                  >
                    Registrar una solicitud
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                  {enrollments.map((item) => {
                    const statusLabel =
                      item.status === 'aprobada'
                        ? 'Aprobada'
                        : item.status === 'rechazada'
                        ? 'No aprobada'
                        : item.status === 'cancelada'
                        ? 'Cancelada'
                        : 'En revisión';
                    const statusColor =
                      item.status === 'aprobada'
                        ? 'text-[#00E5FF]'
                        : item.status === 'rechazada'
                        ? 'text-[#FF8A8A]'
                        : item.status === 'cancelada'
                        ? 'text-[#9BA3BE]'
                        : 'text-[#C83DFF]';
                    return (
                      <div key={item.id} className="p-5 space-y-2">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-display text-sm font-semibold text-[#F4F5FA]">
                              {item.programTitle}
                            </p>
                            <p className="text-xs text-[#9BA3BE]">
                              {item.modality} · {item.country} · {formatDate(item.createdAt)}
                            </p>
                          </div>
                          <span className={`font-mono-tabular text-xs shrink-0 ${statusColor}`}>
                            {statusLabel}
                          </span>
                        </div>
                        <p className="font-mono-tabular text-[11px] text-[#9BA3BE]/80">
                          Folio: {item.id}
                        </p>
                        {item.reviewNote && (
                          <p className="text-xs text-[#9BA3BE]">
                            Nota de admisiones: {item.reviewNote}
                          </p>
                        )}
                        {item.status === 'recibida' && (
                          <button
                            type="button"
                            disabled={cancelingId === item.id}
                            onClick={() => void handleCancelEnrollment(item.id)}
                            className="inline-flex items-center gap-1.5 text-xs text-[#9BA3BE] hover:text-[#FF8A8A] pt-1 cursor-pointer"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            {cancelingId === item.id ? 'Cancelando...' : 'Cancelar solicitud'}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          ) : activeTab === 'activity' ? (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
                  <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                    Mis pre-registros de Workshops ({workshops.length})
                  </h3>
                </div>
                {workshops.length === 0 ? (
                  <div className="p-6 text-sm text-[#9BA3BE]">
                    No te has pre-registrado en sesiones de NEXUS WORKSHOPS.
                  </div>
                ) : (
                  <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                    {workshops.map((w) => (
                      <div key={w.id} className="p-4 flex items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-medium text-[#F4F5FA]">{w.workshopTitle}</p>
                          <p className="font-mono-tabular text-[11px] text-[#9BA3BE]">
                            {formatDate(w.createdAt)}
                          </p>
                        </div>
                        <span className="font-mono-tabular text-xs text-[#00E5FF]">{w.status}</span>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
                  <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                    Mis consultas enviadas ({inquiries.length})
                  </h3>
                </div>
                {inquiries.length === 0 ? (
                  <div className="p-6 text-sm text-[#9BA3BE]">
                    Todavía no has enviado consultas desde la sección de Contacto.
                  </div>
                ) : (
                  <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                    {inquiries.map((inq) => (
                      <div key={inq.id} className="p-4 space-y-1">
                        <div className="flex justify-between gap-2">
                          <p className="font-mono-tabular text-xs text-[#00E5FF]">{inq.topic}</p>
                          <span className="font-mono-tabular text-[11px] text-[#9BA3BE]">
                            {formatDate(inq.createdAt)}
                          </span>
                        </div>
                        <p className="text-xs text-[#9BA3BE]">{inq.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          ) : activeTab === 'credentials' ? (
            <div className="space-y-6">
              <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
                  <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                    Mis certificados emitidos ({certificates.length})
                  </h3>
                </div>
                {certificates.length === 0 ? (
                  <div className="p-6 text-sm text-[#9BA3BE]">
                    Aún no tienes certificados emitidos en tu cuenta.
                  </div>
                ) : (
                  <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                    {certificates.map((c) => (
                      <div key={c.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <p className="font-mono-tabular text-xs text-[#00E5FF]">
                            Código de verificación: {c.verificationCode}
                          </p>
                          <p className="text-sm font-medium text-[#F4F5FA]">
                            {c.courseCode} — {c.courseTitle}
                          </p>
                        </div>
                        <span className="font-mono-tabular text-xs text-[#C83DFF]">
                          {c.status === 'issued' ? 'Emitido' : 'Revocado'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                  <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
                    <h3 className="font-display text-sm font-semibold text-[#F4F5FA]">
                      Mi membresía ({memberships.length})
                    </h3>
                  </div>
                  {memberships.length === 0 ? (
                    <div className="p-6 text-xs text-[#9BA3BE]">Sin membresías registradas.</div>
                  ) : (
                    <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                      {memberships.map((m) => (
                        <div key={m.id} className="p-4 flex justify-between gap-3">
                          <div>
                            <p className="text-sm font-medium text-[#F4F5FA]">{m.planName}</p>
                            <p className="text-xs text-[#9BA3BE]">
                              Ciclo {m.billingCycle} · ${m.amountUsd.toFixed(2)} USD
                            </p>
                          </div>
                          <span className="font-mono-tabular text-xs uppercase text-[#00E5FF]">
                            {m.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                  <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
                    <h3 className="font-display text-sm font-semibold text-[#F4F5FA]">
                      Mis comprobantes de pago ({payments.length})
                    </h3>
                  </div>
                  {payments.length === 0 ? (
                    <div className="p-6 text-xs text-[#9BA3BE]">Sin comprobantes registrados.</div>
                  ) : (
                    <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                      {payments.map((p) => (
                        <div key={p.id} className="p-4 flex justify-between gap-3">
                          <div>
                            <p className="text-sm font-medium text-[#F4F5FA]">{p.concept}</p>
                            <p className="font-mono-tabular text-[11px] text-[#9BA3BE]">
                              Ref. {p.referenceCode} · {formatDate(p.createdAt)}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-mono-tabular text-xs text-[#00E5FF]">
                              ${p.amountUsd.toFixed(2)} USD
                            </p>
                            <p className="font-mono-tabular text-[10px] uppercase text-[#9BA3BE]">
                              {p.status}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            </div>
          ) : (
            <section className="bg-[#101426] hairline-border rounded-xl p-6 sm:p-8 space-y-5 max-w-xl">
              <div className="space-y-1">
                <p className="font-mono-tabular text-xs text-[#00E5FF]">Perfil verificado</p>
                <h3 className="font-display text-xl font-semibold text-[#F4F5FA]">
                  {rbacSession?.displayName}
                </h3>
                <p className="text-sm text-[#9BA3BE]">{rbacSession?.email}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-lg bg-[#090B14] hairline-border text-xs">
                <div>
                  <p className="text-[#9BA3BE]">Rol asignado (servidor)</p>
                  <p className="font-mono-tabular text-[#00E5FF] mt-0.5">{rbacSession?.role}</p>
                </div>
                <div>
                  <p className="text-[#9BA3BE]">Estado de cuenta</p>
                  <p className="font-mono-tabular text-[#F4F5FA] mt-0.5">
                    {rbacSession?.status === 'active' ? 'Activa' : 'Suspendida'}
                  </p>
                </div>
                <div className="sm:col-span-2 pt-2 border-t border-[rgba(244,245,250,0.08)]">
                  <p className="text-[#9BA3BE]">UID de Firebase Auth</p>
                  <p className="font-mono-tabular text-[11px] text-[#F4F5FA] mt-0.5 break-all">
                    {rbacSession?.uid}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    void refreshSession().then((updated) => {
                      if (updated && updated.defaultPortal !== 'campus') {
                        onNavigate(updated.defaultPortal);
                      }
                    });
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#090B14] hover:bg-[#171E38] text-xs font-medium text-[#00E5FF] hairline-border cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Renovar token y revalidar rol
                </button>
              </div>

              <p className="text-xs text-[#9BA3BE] leading-relaxed">
                Tus solicitudes, certificados, pagos, registros de workshops y cursos autorizados están estrictamente aislados a tu cuenta y verificados en cada consulta por el servidor y las reglas de seguridad de la base de datos.
              </p>
            </section>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}
