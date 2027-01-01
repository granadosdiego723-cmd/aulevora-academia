import { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  LogOut,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  UserCheck,
  UserCircle,
  Video,
  XCircle,
} from 'lucide-react';
import { StudentWorkspaceTab } from '../components/StudentWorkspaceTab';
import { getCourseById, getSchoolById } from '../data/academyData';
import { buildSupportWhatsAppMessage, buildWhatsAppUrl } from '../config/aulevoraConfig';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import {
  COLLECTION_COURSE_BRIDGES,
  getBridgeByCatalogCourseId,
  type CollectionCourseCode,
} from '../data/collectionBridge';
import { getModuleCountForCourse } from '../utils/progressMerge';
import {
  listAllStudentCourseProgress,
  type StudentCourseProgressRecord,
} from '../services/studentProgressService';
import {
  fetchMyCertificatesApi,
  type InstitutionalCertificateDTO,
} from '../services/certificationService';
import {
  CERTIFICATE_INSTITUTIONAL_DISCLAIMER,
  downloadCertificatePdf,
} from '../utils/certificatePdf';
import { InstitutionalCertificateCard } from '../components/InstitutionalCertificateCard';
import { listUserSalesRequests } from '../services/salesService';
import {
  CourseVisualBanner,
  EDITORIAL_IMAGES,
  NexusLoader,
} from '../components/MotionPrimitives';
import { useAuth } from '../context/AuthContext';
import { updateProfile } from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  cancelEnrollmentApplication,
  db,
  listCourseResources,
  listStudentAuthorizedCourses,
  listUserContactInquiries,
  listUserEnrollments,
  syncUserProfile,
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
import {
  listCourseAnnouncements,
  listOptionalLiveSessions,
  mergeAnnouncementsWithFacultyResources,
  mergeOptionalWithCourseLiveSessions,
} from '../services/docenteService';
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
  SalesRequestRecord,
} from '../types/academy';

interface CampusPageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectCourse: (courseId: string) => void;
  onOpenCollectionCourse?: (code: CollectionCourseCode) => void;
  onVerifyFolio?: (folio: string) => void;
}

type CampusTab = 'courses' | 'workspace' | 'progress' | 'applications' | 'activity' | 'credentials' | 'profile';
type CourseViewTab = 'lessons' | 'notices' | 'resources' | 'assessments';

function formatDate(date: Date | null | undefined): string {
  if (!date) return '—';
  return new Intl.DateTimeFormat('es-ES', { dateStyle: 'short' }).format(date);
}

export function CampusPage({
  onNavigate,
  onSelectCourse,
  onOpenCollectionCourse,
  onVerifyFolio,
}: CampusPageProps) {
  const { user, rbacSession, signOut, refreshSession } = useAuth();
  const [activeTab, setActiveTab] = useState<CampusTab>('courses');
  const [courseViewTab, setCourseViewTab] = useState<CourseViewTab>('lessons');

  const [authorizedCourses, setAuthorizedCourses] = useState<CourseAuthorizationRecord[]>([]);
  const [collectionProgress, setCollectionProgress] = useState<StudentCourseProgressRecord[]>([]);
  const [salesRequests, setSalesRequests] = useState<SalesRequestRecord[]>([]);
  const [enrollments, setEnrollments] = useState<EnrollmentRecord[]>([]);
  const [inquiries, setInquiries] = useState<ContactInquiryRecord[]>([]);
  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);
  const [institutionalCerts, setInstitutionalCerts] = useState<InstitutionalCertificateDTO[]>([]);
  const [memberships, setMemberships] = useState<MembershipRecord[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [pendingInvites, setPendingInvites] = useState<InstructorInvitationRecord[]>([]);

  // Course-scoped content
  const [selectedCourseId, setSelectedCourseId] = useState<string>('');
  const [courseLessons, setCourseLessons] = useState<CourseLessonRecord[]>([]);
  const [courseResources, setCourseResources] = useState<FacultyResourceRecord[]>([]);
  const [courseLiveSessions, setCourseLiveSessions] = useState<CourseLiveSessionRecord[]>([]);
  const [courseAssessments, setCourseAssessments] = useState<CourseAssessmentRecord[]>([]);
  const [courseGrades, setCourseGrades] = useState<CourseGradeRecord[]>([]);
  const [loadingCourseContent, setLoadingCourseContent] = useState(false);

  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);
  const [cancelingId, setCancelingId] = useState<string | null>(null);
  const [acceptingInviteId, setAcceptingInviteId] = useState<string | null>(null);
  const [profileNameDraft, setProfileNameDraft] = useState('');
  const [savingProfileName, setSavingProfileName] = useState(false);

  useEffect(() => {
    if (rbacSession?.displayName) {
      setProfileNameDraft(rbacSession.displayName);
    }
  }, [rbacSession?.displayName]);

  const handleSaveProfileName = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const trimmed = profileNameDraft.trim();
    if (trimmed.length < 3 || trimmed.includes('@')) {
      setErrorMsg('Escribe tu nombre completo real (sin correo electrónico, mínimo 3 caracteres).');
      return;
    }
    setSavingProfileName(true);
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      await updateProfile(user, { displayName: trimmed });
      await syncUserProfile(user).catch(() => undefined);
      await setDoc(
        doc(db, 'users', user.uid),
        {
          displayName: trimmed,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
      await refreshSession();
      setFeedbackMsg(
        'Nombre completo guardado en tu perfil. Tus próximas constancias se emitirán con este nombre.'
      );
    } catch {
      setErrorMsg('No se pudo actualizar tu nombre en este momento. Intenta nuevamente.');
    } finally {
      setSavingProfileName(false);
    }
  };
  const [downloadingFolio, setDownloadingFolio] = useState<string | null>(null);

  const loadCampusData = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const results = await Promise.allSettled([
        listStudentAuthorizedCourses(user.uid),
        listUserSalesRequests(user.uid),
        listUserEnrollments(user.uid),
        listUserContactInquiries(user.uid),
        listUserCertificates(user.uid),
        fetchMyCertificatesApi(),
        listUserMemberships(user.uid),
        listUserPayments(user.uid),
        user.email ? listPendingInvitationsForEmail(user.email) : Promise.resolve([]),
        listAllStudentCourseProgress(user.uid),
      ]);

      const [
        authRes,
        salesRes,
        enrRes,
        inqRes,
        certRes,
        apiCertsRes,
        memRes,
        payRes,
        invRes,
        progRes,
      ] = results;

      const authList = authRes.status === 'fulfilled' ? authRes.value : [];
      const salesList = salesRes.status === 'fulfilled' ? salesRes.value : [];
      const enrList = enrRes.status === 'fulfilled' ? enrRes.value : [];
      const inqList = inqRes.status === 'fulfilled' ? inqRes.value : [];
      const certList = certRes.status === 'fulfilled' ? certRes.value : [];
      const apiCerts = apiCertsRes.status === 'fulfilled' ? apiCertsRes.value : [];
      const memList = memRes.status === 'fulfilled' ? memRes.value : [];
      const payList = payRes.status === 'fulfilled' ? payRes.value : [];
      const invList = invRes.status === 'fulfilled' ? invRes.value : [];
      const progList = progRes.status === 'fulfilled' ? progRes.value : [];

      if (authRes.status === 'rejected' || progRes.status === 'rejected') {
        setErrorMsg(
          'No se pudo sincronizar todo tu avance desde la nube. Recarga la página o intenta de nuevo en unos segundos.'
        );
      }

      const activeAuth = authList.filter((item) => item.status === 'active');
      setAuthorizedCourses(activeAuth);
      setSalesRequests(salesList);
      setCollectionProgress(progList);
      setEnrollments(enrList);
      setInquiries(inqList);
      setCertificates(certList);
      // Merge API certificates with any Firestore certificates (deduping by verificationCode/folio)
      const byFolio = new Map<string, InstitutionalCertificateDTO>();
      for (const c of apiCerts) {
        const key = (c.folio || c.verificationCode || c.id).toUpperCase();
        byFolio.set(key, c);
      }
      for (const legacy of certList) {
        const key = (legacy.verificationCode || legacy.id).toUpperCase();
        if (!byFolio.has(key)) {
          byFolio.set(key, {
            id: legacy.id,
            folio: legacy.verificationCode,
            verificationCode: legacy.verificationCode,
            userId: legacy.userId,
            studentName: legacy.studentName,
            courseId: legacy.courseId,
            courseCode: legacy.courseCode,
            collectionCode: legacy.courseCode,
            courseTitle: legacy.courseTitle,
            schoolId: legacy.schoolId,
            modality: legacy.modality || 'Aprendizaje autogestivo en línea',
            quizCorrectCount: legacy.quizCorrectCount ?? 10,
            quizTotalQuestions: legacy.quizTotalQuestions ?? 10,
            quizScorePercent: legacy.quizScorePercent ?? 100,
            quizVersion: 'legacy',
            status: legacy.status,
            issuedAt:
              legacy.issuedAtIso ||
              (legacy.createdAt ? legacy.createdAt.toISOString() : new Date().toISOString()),
            issuedBy: legacy.issuedBy,
            disclaimer: CERTIFICATE_INSTITUTIONAL_DISCLAIMER,
          });
        }
      }
      setInstitutionalCerts(Array.from(byFolio.values()));
      setMemberships(memList);
      setPayments(payList);
      setPendingInvites(invList);
      setSelectedCourseId((prev) =>
        activeAuth.some((c) => c.courseId === prev) ? prev : activeAuth[0]?.courseId || ''
      );
    } catch {
      setErrorMsg('No fue posible cargar tus datos personales de AULEVORA CAMPUS.');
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
      setCourseLiveSessions([]);
      setCourseAssessments([]);
      setCourseGrades([]);
      return;
    }
    setLoadingCourseContent(true);
    Promise.all([
      listCourseLessons(selectedCourseId, true).catch(() => []),
      listCourseResources(selectedCourseId).catch(() => []),
      listCourseLiveSessions(selectedCourseId).catch(() => []),
      listCourseAssessments(selectedCourseId, true).catch(() => []),
      listCourseGrades(selectedCourseId, user.uid).catch(() => []),
      listCourseAnnouncements(selectedCourseId).catch(() => []),
      listOptionalLiveSessions(selectedCourseId).catch(() => []),
    ])
      .then(([les, res, live, ass, grd, annList, optLiveList]) => {
        setCourseLessons(les);
        setCourseResources(mergeAnnouncementsWithFacultyResources(annList, res));
        setCourseLiveSessions(mergeOptionalWithCourseLiveSessions(optLiveList, live));
        setCourseAssessments(ass);
        setCourseGrades(grd);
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
      setFeedbackMsg('Invitación docente aceptada. Redirigiendo a AULEVORA FACULTY...');
      onNavigate('faculty');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'No fue posible aceptar la invitación.');
    } finally {
      setAcceptingInviteId(null);
    }
  };

  const selectedCourse = selectedCourseId ? getCourseById(selectedCourseId) : undefined;
  const selectedSchool = selectedCourse ? getSchoolById(selectedCourse.schoolId) : undefined;

  const activeAuthorizedIds = new Set(
    authorizedCourses.filter((a) => a.status === 'active').map((a) => a.courseId)
  );
  const activeAuthorizedBridges = COLLECTION_COURSE_BRIDGES.filter((b) =>
    activeAuthorizedIds.has(b.catalogCourseId)
  );
  const campusOverallAvg =
    activeAuthorizedBridges.length > 0
      ? Math.round(
          activeAuthorizedBridges.reduce((sum, b) => {
            const saved = collectionProgress.find((p) => p.courseCode === b.collectionCode);
            return sum + (saved?.progressPercent ?? 0);
          }, 0) / activeAuthorizedBridges.length
        )
      : 0;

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

            <nav aria-label="Navegación AULEVORA CAMPUS" className="space-y-1">
              {[
                { id: 'courses' as CampusTab, label: 'Mis programas', icon: BookOpen },
                { id: 'workspace' as CampusTab, label: 'Mi espacio de trabajo', icon: Sparkles },
                { id: 'progress' as CampusTab, label: 'Mi progreso', icon: BarChart3 },
                { id: 'applications' as CampusTab, label: 'Historial de compras', icon: ShoppingBag },
                { id: 'activity' as CampusTab, label: 'Actividad', icon: Calendar },
                { id: 'credentials' as CampusTab, label: 'Mis constancias', icon: Award },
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
                        ? 'bg-[#090B14] text-[#60A5FA] hairline-border border-[#3B82F6]/45 shadow-[inset_2px_0_0_#3B82F6]'
                        : 'text-[#AEB8C6] hover:text-[#FFFFFF] hover:bg-[#090B14]/50'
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
              <div className="nexus-surface border-[#3B82F6]/50 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <UserCheck className="w-5 h-5 text-[#60A5FA] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-mono-tabular text-xs text-[#60A5FA] uppercase">
                      Invitación oficial a AULEVORA FACULTY
                    </p>
                    <p className="text-sm font-medium text-[#FFFFFF]">
                      El propietario de AULEVORA — Academia Digital te ha invitado como docente ({pendingInvites[0].specialty}).
                    </p>
                    <p className="text-xs text-[#C4CAD4]">
                      Al aceptar, tu cuenta pasará de forma verificada al rol INSTRUCTOR con acceso a AULEVORA FACULTY.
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
                <p className="font-mono-tabular text-xs text-[#60A5FA]">
                  Espacio personal aislado · Modalidad 100 % asíncrona
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#FFFFFF]">
                  {activeTab === 'courses'
                    ? 'MIS PROGRAMAS'
                    : activeTab === 'workspace'
                    ? 'Mi espacio de trabajo'
                    : activeTab === 'progress'
                    ? 'Mi progreso académico'
                    : activeTab === 'applications'
                    ? 'Historial de compras y accesos'
                    : activeTab === 'activity'
                    ? 'Actividad reciente'
                    : activeTab === 'credentials'
                    ? 'Mis constancias institucionales'
                    : 'Información de mi cuenta'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => void loadCampusData()}
                disabled={loading}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl nexus-btn-secondary text-xs cursor-pointer self-start sm:self-auto"
              >
                <RefreshCw className={`w-3.5 h-3.5 text-[#60A5FA] ${loading ? 'animate-spin' : ''}`} />
                Actualizar
              </button>
            </div>

            {/* 4-Metric Strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 nexus-surface rounded-2xl divide-y md:divide-y-0 md:divide-x divide-[rgba(244,245,250,0.09)] overflow-hidden">
              <div className="p-5 space-y-1.5">
                <p className="text-xs text-[#AEB8C6]">Programas autorizados</p>
                <p className="font-accent font-mono-tabular text-2xl sm:text-[1.75rem] font-semibold text-[#60A5FA]">
                  {authorizedCourses.length}
                </p>
              </div>
              <div className="p-5 space-y-1.5">
                <p className="text-xs text-[#AEB8C6]">Avance promedio</p>
                <p className="font-accent font-mono-tabular text-2xl sm:text-[1.75rem] font-semibold text-[#FFFFFF]">
                  {campusOverallAvg}%
                </p>
              </div>
              <div className="p-5 space-y-1.5">
                <p className="text-xs text-[#AEB8C6]">Compras MXN</p>
                <p className="font-accent font-mono-tabular text-2xl sm:text-[1.75rem] font-semibold text-[#F87171]">
                  {salesRequests.length}
                </p>
              </div>
              <div className="p-5 space-y-1.5">
                <p className="text-xs text-[#AEB8C6]">Constancias</p>
                <p className="font-accent font-mono-tabular text-2xl sm:text-[1.75rem] font-semibold text-[#60A5FA]">
                  {certificates.filter((c) => c.status === 'issued').length}
                </p>
              </div>
            </div>

            {errorMsg && (
              <div role="alert" className="p-4 rounded-xl nexus-surface border-[#EF4444]/40 text-sm text-[#FCA5A5]">
                {errorMsg}
              </div>
            )}

            {feedbackMsg && (
              <div
                role="status"
                className="p-4 rounded-xl nexus-surface border-[#3B82F6]/40 flex items-center gap-2.5 text-sm text-[#93C5FD]"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{feedbackMsg}</span>
              </div>
            )}

            {loading ? (
              <div className="nexus-surface rounded-2xl p-12 flex items-center justify-center">
                <NexusLoader label="Cargando tu AULEVORA CAMPUS..." />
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
                    (p) =>
                      p.completedModules.length >= getModuleCountForCourse(p.courseCode) &&
                      p.progressPercent >= 100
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
                      ? 'Evaluación final'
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
                            Solo se muestran los cursos confirmados y asignados a tu cuenta. Estudia los módulos a tu ritmo, aprueba el cuestionario final automático y descarga tu constancia institucional.
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                        {authorizedBridges.map((bridge) => {
                          const saved = collectionProgress.find(
                            (p) => p.courseCode === bridge.collectionCode
                          );
                          const totalMods = getModuleCountForCourse(bridge.collectionCode);
                          const percent = saved?.progressPercent ?? 0;
                          const modsDone = saved?.completedModules.length ?? 0;
                          const finalScore = saved?.quizScores.EXAMEN_FINAL;
                          const finalPassed = typeof finalScore === 'number' && finalScore >= 70;
                          const earnedCert =
                            finalPassed && modsDone >= totalMods
                              ? institutionalCerts.find(
                                  (c) =>
                                    c.status === 'issued' &&
                                    (c.courseId === bridge.catalogCourseId ||
                                      c.courseCode === bridge.officialCode ||
                                      c.collectionCode === bridge.collectionCode)
                                )
                              : undefined;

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

                                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[#AEB8C6]">
                                  <span>
                                    Módulos: {modsDone}/{totalMods}
                                  </span>
                                  <span>·</span>
                                  <span className={finalPassed ? 'text-emerald-400 font-medium' : ''}>
                                    {finalPassed
                                      ? `Cuestionario: ${finalScore}%`
                                      : modsDone >= totalMods
                                      ? 'Cuestionario desbloqueado'
                                      : 'Cuestionario pendiente'}
                                  </span>
                                </div>
                              </div>

                              <div className="space-y-2">
                                <button
                                  type="button"
                                  onClick={() =>
                                    onOpenCollectionCourse
                                      ? onOpenCollectionCourse(bridge.collectionCode)
                                      : onNavigate('coleccion')
                                  }
                                  className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg nexus-btn-secondary text-xs font-medium cursor-pointer"
                                >
                                  {percent >= 100
                                    ? 'Revisar programa'
                                    : percent > 0
                                    ? 'Continuar curso'
                                    : 'Abrir curso'}
                                  <ArrowRight className="w-3.5 h-3.5 text-[#00E5FF]" />
                                </button>
                                {earnedCert && (
                                  <button
                                    type="button"
                                    disabled={downloadingFolio === earnedCert.folio}
                                    onClick={() => {
                                      setDownloadingFolio(earnedCert.folio);
                                      void downloadCertificatePdf({
                                        folio: earnedCert.folio,
                                        studentName: earnedCert.studentName,
                                        courseTitle: earnedCert.courseTitle,
                                        courseCode: earnedCert.courseCode,
                                        modality: earnedCert.modality,
                                        issuedAt: earnedCert.issuedAt,
                                      }).finally(() => setDownloadingFolio(null));
                                    }}
                                    className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-400/35 text-xs font-medium cursor-pointer disabled:opacity-50"
                                  >
                                    <Download className="w-3.5 h-3.5" />
                                    {downloadingFolio === earnedCert.folio
                                      ? 'Generando PDF...'
                                      : 'Descargar constancia PDF'}
                                  </button>
                                )}
                              </div>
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
                      alt="Atrio digital de AULEVORA CAMPUS"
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
                    <form
                onSubmit={handleSaveProfileName}
                className="p-4 rounded-xl bg-[#090B14] hairline-border space-y-3"
              >
                <label
                  htmlFor="campus-profile-fullname"
                  className="block text-xs font-medium text-[#F4F5FA]"
                >
                  Nombre completo para tus constancias (autogestivo)
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    id="campus-profile-fullname"
                    type="text"
                    required
                    minLength={3}
                    maxLength={120}
                    value={profileNameDraft}
                    onChange={(e) => setProfileNameDraft(e.target.value)}
                    placeholder="Nombre(s) y Apellidos"
                    className="flex-1 px-3 py-2 text-sm rounded-lg border"
                  />
                  <button
                    type="submit"
                    disabled={savingProfileName}
                    className="px-4 py-2 rounded-lg nexus-btn-primary text-xs font-semibold cursor-pointer disabled:opacity-50 shrink-0"
                  >
                    {savingProfileName ? 'Guardando...' : 'Guardar mi nombre'}
                  </button>
                </div>
                <p className="text-[11px] text-[#AEB8C6]">
                  Este nombre aparecerá destacado en tus nuevas constancias. Las constancias emitidas anteriormente conservan el nombre con el que fueron expedidas.
                </p>
              </form>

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
                                      Abrir {getModuleCountForCourse(bridge.collectionCode)} módulos ({bridge.officialCode})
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
                                  <p className="font-mono-tabular text-[11px] text-[#60A5FA]">
                                    SEGUIMIENTO REAL EN AULEVORA CAMPUS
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
                                  <p className="text-[#9BA3BE]">Evaluación final</p>
                                  <p className="font-mono-tabular font-semibold text-[#F4F5FA] mt-1">
                                    {projectGrades.length > 0
                                      ? `${projectGrades[0].score}/${projectGrades[0].maxScore}`
                                      : 'Autogestiva'}
                                  </p>
                                  <p className="text-[10px] text-[#9BA3BE]/75">10 reactivos (7/10)</p>
                                </div>
                              </div>
                            </section>
                          );
                        })()}

                        {/* Highlight Banner when there is an active notice or upcoming LIVE class */}
                        {(() => {
                          const noticesOnly = courseResources.filter(
                            (r) => r.resourceType === 'Aviso académico'
                          );
                          const activeLive = courseLiveSessions.filter(
                            (s) => s.status === 'live' || s.status === 'scheduled'
                          );
                          const nextLive = activeLive[0];
                          const latestNotice = noticesOnly[0];
                          if (!nextLive && !latestNotice) return null;
                          return (
                            <div className="rounded-xl border border-[#00E5FF]/35 bg-[#0C172B] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                              <div className="flex items-start gap-2.5 min-w-0">
                                <Bell className="w-4 h-4 text-[#00E5FF] shrink-0 mt-0.5" />
                                <div className="min-w-0 space-y-0.5">
                                  {nextLive ? (
                                    <>
                                      <p className="font-mono-tabular text-[11px] text-[#00E5FF] uppercase tracking-wide">
                                        {nextLive.status === 'live'
                                          ? 'Clase en vivo ahora'
                                          : 'Próxima clase programada'}{' '}
                                        · {nextLive.scheduledDate} · {nextLive.startTime}
                                      </p>
                                      <p className="text-xs sm:text-sm font-medium text-[#F4F5FA] truncate">
                                        {nextLive.title} ({nextLive.instructorName})
                                      </p>
                                    </>
                                  ) : latestNotice ? (
                                    <>
                                      <p className="font-mono-tabular text-[11px] text-[#00E5FF] uppercase tracking-wide">
                                        Último aviso del docente · {formatDate(latestNotice.createdAt)}
                                      </p>
                                      <p className="text-xs sm:text-sm font-semibold text-[#F4F5FA]">
                                        {latestNotice.title}
                                      </p>
                                      {latestNotice.summary && (
                                        <p className="text-xs sm:text-sm text-[#D1D8E6] whitespace-pre-line leading-relaxed pt-0.5">
                                          {latestNotice.summary}
                                        </p>
                                      )}
                                    </>
                                  ) : null}
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => setCourseViewTab('notices')}
                                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#132645] hover:bg-[#1B3560] text-[#93C5FD] hover:text-[#FFFFFF] border border-[#00E5FF]/35 transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
                              >
                                Ver avisos y clases
                              </button>
                            </div>
                          );
                        })()}

                        {/* Course Inner Tabs */}
                        {(() => {
                          const noticesList = courseResources.filter(
                            (r) => r.resourceType === 'Aviso académico'
                          );
                          const studyMaterialsList = courseResources.filter(
                            (r) => r.resourceType !== 'Aviso académico'
                          );
                          const noticesAndLiveCount = noticesList.length + courseLiveSessions.length;
                          return (
                            <>
                              <div className="flex flex-wrap gap-1.5 nexus-surface rounded-2xl p-1.5">
                                {[
                                  { id: 'lessons' as CourseViewTab, label: `Temario y Lecciones (${courseLessons.length})`, icon: Layers },
                                  { id: 'notices' as CourseViewTab, label: `Avisos y Clases (${noticesAndLiveCount})`, icon: Bell },
                                  { id: 'resources' as CourseViewTab, label: `Materiales (${studyMaterialsList.length})`, icon: FileText },
                                  { id: 'assessments' as CourseViewTab, label: `Evaluaciones y Notas (${courseAssessments.length})`, icon: Award },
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
                              ) : courseViewTab === 'notices' ? (
                                <div className="space-y-4">
                                  {/* Scheduled & Live Classes */}
                                  <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                                    <div className="p-4 border-b border-[rgba(244,245,250,0.09)] flex items-center justify-between gap-2">
                                      <div className="flex items-center gap-2">
                                        <Video className="w-4 h-4 text-[#00E5FF]" />
                                        <h4 className="font-display text-sm font-semibold text-[#F4F5FA]">
                                          Clases en vivo y sesiones programadas ({courseLiveSessions.length})
                                        </h4>
                                      </div>
                                    </div>
                                    {courseLiveSessions.length === 0 ? (
                                      <div className="p-5 text-xs sm:text-sm text-[#9BA3BE]">
                                        No hay clases en vivo programadas por el momento. Recuerda que puedes avanzar a tu ritmo en los módulos del curso y, cuando tu docente agende una sesión LIVE, aparecerá aquí con su fecha, hora y enlace de acceso.
                                      </div>
                                    ) : (
                                      <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                                        {courseLiveSessions.map((ses) => {
                                          const statusBadge =
                                            ses.status === 'live'
                                              ? { label: 'EN VIVO AHORA', cls: 'text-[#34D399] border-[#34D399]/40 bg-[#34D399]/10' }
                                              : ses.status === 'scheduled'
                                                ? { label: 'PROGRAMADA', cls: 'text-[#00E5FF] border-[#00E5FF]/40 bg-[#00E5FF]/10' }
                                                : ses.status === 'completed'
                                                  ? { label: 'FINALIZADA', cls: 'text-[#9BA3BE] border-[#9BA3BE]/30 bg-[#9BA3BE]/10' }
                                                  : { label: 'CANCELADA', cls: 'text-[#FF8A8A] border-[#FF8A8A]/35 bg-[#FF8A8A]/10' };
                                          return (
                                            <div key={ses.id} className="p-5 space-y-2">
                                              <div className="flex flex-wrap items-center justify-between gap-2">
                                                <p className="font-mono-tabular text-[11px] text-[#00E5FF]">
                                                  {ses.sessionType} · {ses.scheduledDate} · {ses.startTime} ({ses.durationMinutes} min) · {ses.instructorName}
                                                </p>
                                                <span className={`px-2 py-0.5 rounded-md border text-[10px] font-mono-tabular font-semibold ${statusBadge.cls}`}>
                                                  {statusBadge.label}
                                                </span>
                                              </div>
                                              <p className="font-display text-sm font-semibold text-[#F4F5FA]">
                                                {ses.title}
                                              </p>
                                              {ses.notes && (
                                                <p className="text-xs text-[#9BA3BE] whitespace-pre-line">
                                                  {ses.notes}
                                                </p>
                                              )}
                                              {ses.meetingUrl &&
                                                ses.meetingUrl.startsWith('https://') &&
                                                ses.status !== 'cancelled' && (
                                                  <a
                                                    href={ses.meetingUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#132645] hover:bg-[#1B3560] text-[#93C5FD] hover:text-[#FFFFFF] border border-[#00E5FF]/35 transition-colors mt-1"
                                                  >
                                                    <Video className="w-3.5 h-3.5" />
                                                    {ses.status === 'completed'
                                                      ? 'Ver enlace / grabación'
                                                      : 'Entrar a la clase en vivo'}
                                                    <ExternalLink className="w-3 h-3" />
                                                  </a>
                                                )}
                                            </div>
                                          );
                                        })}
                                      </div>
                                    )}
                                  </section>

                                  {/* Academic Notices from Instructor */}
                                  <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                                    <div className="p-4 border-b border-[rgba(244,245,250,0.09)] flex items-center gap-2">
                                      <Bell className="w-4 h-4 text-[#C83DFF]" />
                                      <h4 className="font-display text-sm font-semibold text-[#F4F5FA]">
                                        Avisos académicos del docente ({noticesList.length})
                                      </h4>
                                    </div>
                                    {noticesList.length === 0 ? (
                                      <div className="p-5 text-xs sm:text-sm text-[#9BA3BE]">
                                        Tu docente aún no ha publicado avisos académicos para este programa.
                                      </div>
                                    ) : (
                                      <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                                        {noticesList.map((res) => (
                                          <div key={res.id} className="p-5 space-y-1.5">
                                            <p className="font-mono-tabular text-[11px] text-[#C83DFF]">
                                              Aviso académico · {res.instructorName} · {formatDate(res.createdAt)}
                                            </p>
                                            <p className="font-display text-sm font-semibold text-[#F4F5FA]">
                                              {res.title}
                                            </p>
                                            <p className="text-xs text-[#C4CAD4] whitespace-pre-line">
                                              {res.summary}
                                            </p>
                                            {res.resourceUrl && res.resourceUrl.startsWith('https://') && (
                                              <a
                                                href={res.resourceUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1 text-xs text-[#00E5FF] hover:underline pt-1"
                                              >
                                                Abrir enlace adjunto
                                                <ExternalLink className="w-3 h-3" />
                                              </a>
                                            )}
                                          </div>
                                        ))}
                                      </div>
                                    )}
                                  </section>
                                </div>
                              ) : courseViewTab === 'resources' ? (
                                <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                                  {studyMaterialsList.length === 0 ? (
                                    <div className="p-6 text-sm text-[#9BA3BE]">
                                      Tu docente aún no ha publicado guías ni ejercicios complementarios para este programa.
                                    </div>
                                  ) : (
                                    <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                                      {studyMaterialsList.map((res) => (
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
                              ) : (
                        <div className="space-y-4">
                          <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                            <div className="p-4 border-b border-[rgba(244,245,250,0.09)]">
                              <h4 className="font-display text-sm font-semibold text-[#F4F5FA]">
                                Evaluaciones publicadas ({courseAssessments.length})
                              </h4>
                            </div>
                            {courseAssessments.length === 0 ? (
                              <div className="p-6 text-xs text-[#AEB8C6]">
                                No hay evaluaciones adicionales del docente en este curso; las prácticas formativas y el examen integrador están integrados en cada módulo asíncrono.
                              </div>
                            ) : (
                              <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                                {courseAssessments.map((a) => {
                                  const myGrade = courseGrades.find((g) => g.assessmentId === a.id);
                                  return (
                                    <div key={a.id} className="p-5 space-y-2">
                                      <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div>
                                          <p className="font-mono-tabular text-[11px] text-[#60A5FA]">
                                            {a.assessmentType} · Máx {a.maxScore} pts · Entrega: {a.dueDateLabel}
                                          </p>
                                          <p className="text-sm font-semibold text-[#F4F5FA]">{a.title}</p>
                                        </div>
                                        {myGrade ? (
                                          <span className="font-mono-tabular text-xs text-[#60A5FA]">
                                            Calificación: {myGrade.score}/{myGrade.maxScore} ({myGrade.progressPercent}%)
                                          </span>
                                        ) : (
                                          <span className="font-mono-tabular text-xs text-[#AEB8C6]">
                                            Pendiente de calificación
                                          </span>
                                        )}
                                      </div>
                                      <p className="text-xs text-[#C4CAD4]">{a.instructions}</p>
                                      {myGrade?.feedback && (
                                        <p className="text-xs text-[#93C5FD] bg-[#090B14] p-3 rounded-lg hairline-border">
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
                      )}
                            </>
                          );
                        })()}
                    </>
                  )}
                </div>
              </div>
            )}
            </div>
          ) : activeTab === 'progress' ? (
            <div className="space-y-5">
              {activeAuthorizedBridges.length === 0 ? (
                <section className="nexus-surface rounded-2xl p-8 space-y-4">
                  <h3 className="font-display text-lg font-bold text-[#FFFFFF]">
                    Aún no tienes progreso registrado
                  </h3>
                  <p className="text-sm text-[#C4CAD4]">
                    Cuando tengas al menos un programa oficial habilitado en tu cuenta, verás aquí tu avance por módulo, estado de tu cuestionario final y acceso directo a tus constancias institucionales en PDF.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('catalogo')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl au-btn-red text-xs font-semibold cursor-pointer"
                  >
                    Explorar los 13 programas ($250 MXN)
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </section>
              ) : (
                <div className="space-y-4">
                  {activeAuthorizedBridges.map((bridge) => {
                    const saved = collectionProgress.find((p) => p.courseCode === bridge.collectionCode);
                    const totalMods = getModuleCountForCourse(bridge.collectionCode);
                    const modsDone = saved?.completedModules.length ?? 0;
                    const modsPending = Math.max(0, totalMods - modsDone);
                    const percent = saved?.progressPercent ?? 0;
                    const finalScore = saved?.quizScores.EXAMEN_FINAL;
                    const finalPassed = typeof finalScore === 'number' && finalScore >= 70;
                    const quizReady = modsDone >= totalMods;
                    const earnedCert =
                      finalPassed && modsDone >= totalMods
                        ? institutionalCerts.find(
                            (c) =>
                              c.status === 'issued' &&
                              (c.courseId === bridge.catalogCourseId ||
                                c.courseCode === bridge.officialCode ||
                                c.collectionCode === bridge.collectionCode)
                          )
                        : undefined;
                    return (
                      <section
                        key={bridge.collectionCode}
                        className="nexus-surface rounded-2xl p-6 space-y-4"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="space-y-1">
                            <span className="font-mono-tabular text-xs font-semibold text-[#60A5FA]">
                              {bridge.officialCode} · 100 % en línea y autogestivo
                            </span>
                            <h3 className="font-display text-lg font-bold text-[#FFFFFF]">
                              {bridge.title}
                            </h3>
                          </div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-mono-tabular text-xl font-bold text-[#60A5FA]">
                              {percent}%
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onOpenCollectionCourse
                                  ? onOpenCollectionCourse(bridge.collectionCode)
                                  : onNavigate('coleccion')
                              }
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl nexus-btn-primary text-xs font-semibold cursor-pointer"
                            >
                              {finalPassed
                                ? 'Repasar programa'
                                : quizReady
                                ? 'Ir al cuestionario final'
                                : percent > 0
                                ? 'Continuar'
                                : 'Comenzar'}
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="h-2 w-full rounded-full bg-[#090B14] overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${percent}%`,
                              background: 'linear-gradient(90deg, #2563EB 0%, #3B82F6 60%, #10B981 100%)',
                            }}
                          />
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                          <div className="rounded-xl bg-[#090B14] hairline-border p-3">
                            <span className="text-[#AEB8C6] block">Módulos completados</span>
                            <span className="font-mono-tabular font-semibold text-[#FFFFFF] mt-0.5 block">
                              {modsDone} de {totalMods}
                            </span>
                          </div>
                          <div className="rounded-xl bg-[#090B14] hairline-border p-3">
                            <span className="text-[#AEB8C6] block">Módulos pendientes</span>
                            <span className="font-mono-tabular font-semibold text-[#FFFFFF] mt-0.5 block">
                              {modsPending === 0 ? 'Ninguno (listo)' : `${modsPending} pendientes`}
                            </span>
                          </div>
                          <div className="rounded-xl bg-[#090B14] hairline-border p-3">
                            <span className="text-[#AEB8C6] block">Cuestionario final</span>
                            <span
                              className={`font-mono-tabular font-semibold mt-0.5 block ${
                                finalPassed
                                  ? 'text-emerald-400'
                                  : quizReady
                                  ? 'text-[#60A5FA]'
                                  : 'text-[#AEB8C6]'
                              }`}
                            >
                              {finalPassed
                                ? `Aprobado (${finalScore}%)`
                                : quizReady
                                ? typeof finalScore === 'number'
                                  ? `Último intento: ${finalScore}%`
                                  : 'Disponible ahora'
                                : 'Bloqueado'}
                            </span>
                          </div>
                          <div className="rounded-xl bg-[#090B14] hairline-border p-3">
                            <span className="text-[#AEB8C6] block">Constancia institucional</span>
                            <span
                              className={`font-mono-tabular font-semibold mt-0.5 block ${
                                earnedCert ? 'text-emerald-400' : 'text-[#AEB8C6]'
                              }`}
                            >
                              {earnedCert ? 'Emitida' : 'Al aprobar (mín. 7/10)'}
                            </span>
                          </div>
                        </div>

                        {earnedCert && (
                          <div className="pt-3 border-t border-[rgba(244,245,250,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="text-xs">
                              <span className="text-[#AEB8C6]">Folio institucional: </span>
                              <span className="font-mono-tabular font-semibold text-emerald-300">
                                {earnedCert.folio}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              <button
                                type="button"
                                disabled={downloadingFolio === earnedCert.folio}
                                onClick={() => {
                                  setDownloadingFolio(earnedCert.folio);
                                  void downloadCertificatePdf({
                                    folio: earnedCert.folio,
                                    studentName: earnedCert.studentName,
                                    courseTitle: earnedCert.courseTitle,
                                    courseCode: earnedCert.courseCode,
                                    modality: earnedCert.modality,
                                    issuedAt: earnedCert.issuedAt,
                                  }).finally(() => setDownloadingFolio(null));
                                }}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-400/35 text-xs font-semibold cursor-pointer disabled:opacity-50"
                              >
                                <Download className="w-3.5 h-3.5" />
                                {downloadingFolio === earnedCert.folio
                                  ? 'Generando PDF...'
                                  : 'Descargar constancia en PDF'}
                              </button>
                              {onVerifyFolio && (
                                <button
                                  type="button"
                                  onClick={() => onVerifyFolio(earnedCert.folio)}
                                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg nexus-btn-secondary text-xs font-medium cursor-pointer"
                                >
                                  Verificar folio
                                </button>
                              )}
                            </div>
                          </div>
                        )}
                      </section>
                    );
                  })}
                </div>
              )}
            </div>
          ) : activeTab === 'applications' ? (
            <div className="space-y-6">
              <section className="nexus-surface rounded-2xl overflow-hidden">
                <div className="p-5 border-b border-[rgba(244,245,250,0.09)] flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#FFFFFF]">
                      Compras y activaciones de acceso ({salesRequests.length})
                    </h3>
                    <p className="text-xs text-[#AEB8C6]">
                      Registro verificado de tus compras en pesos mexicanos ($250 MXN por programa).
                    </p>
                  </div>
                </div>
                {salesRequests.length === 0 ? (
                  <div className="p-8 space-y-4">
                    <p className="text-sm text-[#C4CAD4]">
                      Aún no tienes compras registradas asociadas a esta cuenta de Google.
                    </p>
                    <form
                onSubmit={handleSaveProfileName}
                className="p-4 rounded-xl bg-[#090B14] hairline-border space-y-3"
              >
                <label
                  htmlFor="campus-profile-fullname"
                  className="block text-xs font-medium text-[#F4F5FA]"
                >
                  Nombre completo para tus constancias (autogestivo)
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    id="campus-profile-fullname"
                    type="text"
                    required
                    minLength={3}
                    maxLength={120}
                    value={profileNameDraft}
                    onChange={(e) => setProfileNameDraft(e.target.value)}
                    placeholder="Nombre(s) y Apellidos"
                    className="flex-1 px-3 py-2 text-sm rounded-lg border"
                  />
                  <button
                    type="submit"
                    disabled={savingProfileName}
                    className="px-4 py-2 rounded-lg nexus-btn-primary text-xs font-semibold cursor-pointer disabled:opacity-50 shrink-0"
                  >
                    {savingProfileName ? 'Guardando...' : 'Guardar mi nombre'}
                  </button>
                </div>
                <p className="text-[11px] text-[#AEB8C6]">
                  Este nombre aparecerá destacado en tus nuevas constancias. Las constancias emitidas anteriormente conservan el nombre con el que fueron expedidas.
                </p>
              </form>

              <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => onNavigate('catalogo')}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl au-btn-red text-xs font-semibold cursor-pointer"
                      >
                        Explorar los 13 programas ($250 MXN)
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <a
                        href={buildWhatsAppUrl(buildSupportWhatsAppMessage('compras'))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl nexus-btn-primary text-xs font-semibold"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5" />
                        Validar pago por WhatsApp
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                    {salesRequests.map((sr) => {
                      const paymentLabel =
                        sr.paymentStatus === 'confirmed'
                          ? sr.exemptionAuthorized
                            ? 'Exención autorizada'
                            : 'Pago confirmado'
                          : sr.paymentStatus === 'rejected'
                          ? 'Pago rechazado'
                          : sr.paymentStatus === 'refunded'
                          ? 'Reembolsado'
                          : sr.paymentStatus === 'in_review'
                          ? 'En validación'
                          : 'Pendiente';
                      const accessLabel =
                        sr.accessStatus === 'acceso_concedido'
                          ? 'Acceso habilitado'
                          : sr.accessStatus === 'acceso_revocado'
                          ? 'Acceso revocado'
                          : sr.accessStatus === 'reembolso_registrado'
                          ? 'Reembolso registrado'
                          : sr.accessStatus === 'pago_confirmado'
                          ? 'Pago confirmado'
                          : sr.accessStatus === 'acceso_pendiente_cuenta'
                          ? 'Pendiente de vinculación'
                          : 'En proceso';
                      return (
                        <div key={sr.id} className="p-5 space-y-2">
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <p className="font-mono-tabular text-[11px] text-[#60A5FA]">
                                {sr.courseCode} · ${sr.agreedPriceMxn} MXN · {sr.paymentMethod}
                              </p>
                              <p className="font-display text-sm font-semibold text-[#FFFFFF]">
                                {sr.courseTitle}
                              </p>
                              <p className="text-xs text-[#AEB8C6]">
                                Fecha: {formatDate(sr.createdAt)}
                                {sr.paymentReference ? ` · Ref: ${sr.paymentReference}` : ''}
                              </p>
                            </div>
                            <div className="text-right space-y-1">
                              <span
                                className={`inline-block px-2.5 py-0.5 rounded-full font-mono-tabular text-[11px] font-semibold ${
                                  sr.accessStatus === 'acceso_concedido'
                                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/35'
                                    : sr.accessStatus === 'acceso_revocado' ||
                                      sr.accessStatus === 'reembolso_registrado'
                                    ? 'bg-rose-500/15 text-rose-300 border border-rose-500/35'
                                    : 'bg-blue-500/15 text-[#93C5FD] border border-blue-500/35'
                                }`}
                              >
                                {accessLabel}
                              </span>
                              <p className="font-mono-tabular text-[11px] text-[#AEB8C6]">
                                {paymentLabel}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>

              {enrollments.length > 0 && (
                <section className="nexus-surface rounded-2xl overflow-hidden">
                  <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
                    <h3 className="font-display text-sm font-bold text-[#FFFFFF]">
                      Solicitudes de admisión registradas ({enrollments.length})
                    </h3>
                  </div>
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
                          ? 'text-[#34D399]'
                          : item.status === 'rechazada'
                          ? 'text-[#F87171]'
                          : item.status === 'cancelada'
                          ? 'text-[#AEB8C6]'
                          : 'text-[#60A5FA]';
                      return (
                        <div key={item.id} className="p-5 space-y-2">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="font-display text-sm font-semibold text-[#F4F5FA]">
                                {item.programTitle}
                              </p>
                              <p className="text-xs text-[#AEB8C6]">
                                {item.modality} · {item.country} · {formatDate(item.createdAt)}
                              </p>
                            </div>
                            <span className={`font-mono-tabular text-xs shrink-0 ${statusColor}`}>
                              {statusLabel}
                            </span>
                          </div>
                          <p className="font-mono-tabular text-[11px] text-[#AEB8C6]/80">
                            Folio: {item.id}
                          </p>
                          {item.reviewNote && (
                            <p className="text-xs text-[#C4CAD4]">
                              Nota administrativa: {item.reviewNote}
                            </p>
                          )}
                          {item.status === 'recibida' && (
                            <button
                              type="button"
                              disabled={cancelingId === item.id}
                              onClick={() => void handleCancelEnrollment(item.id)}
                              className="inline-flex items-center gap-1.5 text-xs text-[#AEB8C6] hover:text-[#F87171] pt-1 cursor-pointer"
                            >
                              <XCircle className="w-3.5 h-3.5" />
                              {cancelingId === item.id ? 'Cancelando...' : 'Cancelar solicitud'}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}
            </div>
          ) : activeTab === 'activity' ? (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <section className="nexus-surface rounded-2xl overflow-hidden">
                <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
                  <h3 className="font-display text-base font-semibold text-[#FFFFFF]">
                    Actividad reciente de estudio ({collectionProgress.length})
                  </h3>
                </div>
                {collectionProgress.length === 0 ? (
                  <div className="p-6 text-sm text-[#AEB8C6]">
                    Cuando inicies tus módulos asíncronos verás aquí tu registro de sesiones de estudio guardadas.
                  </div>
                ) : (
                  <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                    {[...collectionProgress]
                      .sort((a, b) => (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0))
                      .map((p) => {
                        const bridge = COLLECTION_COURSE_BRIDGES.find(
                          (b) => b.collectionCode === p.courseCode
                        );
                        return (
                          <div key={p.courseCode} className="p-4 flex items-center justify-between gap-3">
                            <div>
                              <p className="text-sm font-medium text-[#FFFFFF]">
                                {bridge ? `${bridge.officialCode} — ${bridge.title}` : p.courseCode}
                              </p>
                              <p className="font-mono-tabular text-[11px] text-[#AEB8C6]">
                                Última actualización: {formatDate(p.updatedAt)} · Módulos:{' '}
                                {p.completedModules.length}/{getModuleCountForCourse(p.courseCode)}
                              </p>
                            </div>
                            <span className="font-mono-tabular text-xs font-semibold text-[#60A5FA]">
                              {p.progressPercent}%
                            </span>
                          </div>
                        );
                      })}
                  </div>
                )}
              </section>

              <section className="nexus-surface rounded-2xl overflow-hidden">
                <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
                  <h3 className="font-display text-base font-semibold text-[#FFFFFF]">
                    Mis consultas enviadas ({inquiries.length})
                  </h3>
                </div>
                {inquiries.length === 0 ? (
                  <div className="p-6 text-sm text-[#AEB8C6]">
                    Todavía no has enviado consultas desde la sección de Contacto. Para atención inmediata, usa nuestro WhatsApp oficial (+52 220 469 8077).
                  </div>
                ) : (
                  <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                    {inquiries.map((inq) => (
                      <div key={inq.id} className="p-4 space-y-1">
                        <div className="flex justify-between gap-2">
                          <p className="font-mono-tabular text-xs text-[#60A5FA]">{inq.topic}</p>
                          <span className="font-mono-tabular text-[11px] text-[#AEB8C6]">
                            {formatDate(inq.createdAt)}
                          </span>
                        </div>
                        <p className="text-xs text-[#C4CAD4]">{inq.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          ) : activeTab === 'workspace' && rbacSession ? (
            <StudentWorkspaceTab
              uid={rbacSession.uid}
              onOpenCourseCode={(code) =>
                onOpenCollectionCourse?.(code as CollectionCourseCode)
              }
            />
          ) : activeTab === 'credentials' ? (
            <div className="space-y-6">
              <section className="space-y-4">
                <div className="bg-[#101426] hairline-border rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                      Mis constancias institucionales ({institutionalCerts.length})
                    </h3>
                    <p className="text-xs text-[#AEB8C6] mt-0.5">
                      Se emiten automáticamente al completar todos los módulos y aprobar el cuestionario final (mínimo 7/10). Puedes volver a descargarlas en PDF cuando desees.
                    </p>
                  </div>
                </div>
                {institutionalCerts.length === 0 ? (
                  <div className="bg-[#101426] hairline-border rounded-xl p-6 space-y-3">
                    <p className="text-sm text-[#C4CAD4]">
                      Aún no tienes constancias institucionales emitidas en tu cuenta.
                    </p>
                    <p className="text-xs text-[#9BA3BE] leading-relaxed">
                      Completa los módulos de tu programa a tu propio ritmo y aprueba el cuestionario final de 10 reactivos (mínimo 7/10) para generarla automáticamente con folio único verificable.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {institutionalCerts.map((cert) => (
                      <InstitutionalCertificateCard
                        key={cert.id}
                        certificate={cert}
                        onVerifyFolio={onVerifyFolio}
                      />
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

              <form
                onSubmit={handleSaveProfileName}
                className="p-4 rounded-xl bg-[#090B14] hairline-border space-y-3"
              >
                <label
                  htmlFor="campus-profile-fullname"
                  className="block text-xs font-medium text-[#F4F5FA]"
                >
                  Nombre completo para tus constancias (autogestivo)
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    id="campus-profile-fullname"
                    type="text"
                    required
                    minLength={3}
                    maxLength={120}
                    value={profileNameDraft}
                    onChange={(e) => setProfileNameDraft(e.target.value)}
                    placeholder="Nombre(s) y Apellidos"
                    className="flex-1 px-3 py-2 text-sm rounded-lg border"
                  />
                  <button
                    type="submit"
                    disabled={savingProfileName}
                    className="px-4 py-2 rounded-lg nexus-btn-primary text-xs font-semibold cursor-pointer disabled:opacity-50 shrink-0"
                  >
                    {savingProfileName ? 'Guardando...' : 'Guardar mi nombre'}
                  </button>
                </div>
                <p className="text-[11px] text-[#AEB8C6]">
                  Este nombre aparecerá destacado en tus nuevas constancias. Las constancias emitidas anteriormente conservan el nombre con el que fueron expedidas.
                </p>
              </form>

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

              <p className="text-xs text-[#AEB8C6] leading-relaxed">
                Tus compras, progreso académico, constancias, consultas y programas autorizados están estrictamente aislados a tu cuenta y verificados en cada consulta por el servidor y las reglas de seguridad de la base de datos.
              </p>
            </section>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}
