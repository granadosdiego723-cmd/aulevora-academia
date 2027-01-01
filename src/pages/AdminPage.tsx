import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BarChart3,
  BookOpen,
  BookUser,
  Building2,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  CreditCard,
  Database,
  DollarSign,
  ExternalLink,
  FileCheck2,
  FolderOpen,
  GraduationCap,
  Link2,
  Loader2,
  LogOut,
  RefreshCw,
  Search,
  Shield,
  ShoppingBag,
  Trash2,
  type LucideIcon,
} from 'lucide-react';
import { COURSES, SCHOOLS, WORKSHOPS } from '../data/academyData';
import { AdminFinanceTabs } from '../components/AdminFinanceTabs';
import { AdminAcademicDocsTab } from '../components/AdminAcademicDocsTab';
import { AdminAcademicProgressTab } from '../components/AdminAcademicProgressTab';
import { AdminBackupTab } from '../components/AdminBackupTab';
import { AdminPaymentLinksTab } from '../components/AdminPaymentLinksTab';
import { AdminSalesTab } from '../components/AdminSalesTab';
import { AulevoraLogo } from '../components/AulevoraLogo';
import {
  getTransferInstructions,
  listPaymentLinks,
  listSalesRequests,
} from '../services/salesService';
import { NexusLoader } from '../components/MotionPrimitives';
import { useAuth } from '../context/AuthContext';
import {
  listAllContactInquiries,
  listAllEnrollments,
  listAllInstructorAssignments,
  listAllUsers,
  listAllWorkshopRegistrations,
  listStudentAuthorizedCourses,
} from '../services/firebase';
import {
  listAllAssessmentsGroup,
  listAllCertificates,
  listAllCourseAuthorizationsGroup,
  listAllMemberships,
  listAllPayments,
  listAllResourcesGroup,
  listInstructorInvitations,
  listManagedCourses,
  listManagedWorkshops,
} from '../services/lmsFirebase';
import {
  deleteCourseAssessmentApi,
  deleteFacultyResourceApi,
  ensureCourseInstructorsSyncedOnce,
  manageCourseAuthorizationApi,
  manageInstructorAssignmentApi,
  publishFacultyResourceApi,
  reviewEnrollmentApi,
  saveCourseAssessmentApi,
  saveManagedCourseApi,
  saveManagedWorkshopApi,
  syncCourseInstructorsApi,
} from '../services/rbacService';
import type {
  AssessmentType,
  CertificateRecord,
  ContactInquiryRecord,
  CourseAssessmentRecord,
  CourseAuthorizationRecord,
  EnrollmentRecord,
  EnrollmentStatus,
  FacultyResourceRecord,
  FacultyResourceType,
  InstructorAssignmentRecord,
  InstructorInvitationRecord,
  ManagedCourseRecord,
  ManagedWorkshopRecord,
  MembershipRecord,
  Modality,
  PageRoute,
  PaymentLinkRecord,
  PaymentRecord,
  SalesRequestRecord,
  SchoolId,
  TransferInstructionsRecord,
  UserProfileRecord,
  WorkshopFormat,
  WorkshopRegistrationRecord,
} from '../types/academy';

interface AdminPageProps {
  onNavigate: (route: PageRoute) => void;
}

type AdminTab =
  | 'sales'
  | 'payment_links'
  | 'students'
  | 'instructors'
  | 'enrollments'
  | 'schools'
  | 'courses'
  | 'academic_progress'
  | 'academic_docs'
  | 'workshops'
  | 'assessments'
  | 'resources'
  | 'memberships'
  | 'payments'
  | 'certificates'
  | 'backup';

const MODALITIES: Modality[] = [
  'En vivo síncrono',
  'Híbrido interactivo',
  'A tu ritmo guiado',
  'Laboratorio intensivo',
];

const WORKSHOP_FORMATS: WorkshopFormat[] = [
  'Taller',
  'Seminario',
  'Masterclass',
  'Conferencia',
  'Evento online',
];

const ASSESSMENT_TYPES: AssessmentType[] = [
  'Quiz',
  'Proyecto práctico',
  'Entrega final',
  'Rúbrica',
];

const RESOURCE_TYPES: FacultyResourceType[] = [
  'Guía de sesión',
  'Ejercicio práctico',
  'Aviso académico',
];

function formatDate(date: Date | null | undefined): string {
  if (!date) return '—';
  return new Intl.DateTimeFormat('es-ES', { dateStyle: 'short' }).format(date);
}

export function AdminPage({ onNavigate }: AdminPageProps) {
  const { rbacSession, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState<AdminTab>('sales');

  // Real Firestore datasets
  const [users, setUsers] = useState<UserProfileRecord[]>([]);
  const [salesRequests, setSalesRequests] = useState<SalesRequestRecord[]>([]);
  const [paymentLinks, setPaymentLinks] = useState<PaymentLinkRecord[]>([]);
  const [transferInstructions, setTransferInstructions] =
    useState<TransferInstructionsRecord | null>(null);
  const [enrollments, setEnrollments] = useState<EnrollmentRecord[]>([]);
  const [assignments, setAssignments] = useState<InstructorAssignmentRecord[]>([]);
  const [instructorInvitations, setInstructorInvitations] = useState<InstructorInvitationRecord[]>([]);
  const [workshopRegs, setWorkshopRegs] = useState<WorkshopRegistrationRecord[]>([]);
  const [inquiries, setInquiries] = useState<ContactInquiryRecord[]>([]);
  const [managedCourses, setManagedCourses] = useState<ManagedCourseRecord[]>([]);
  const [managedWorkshops, setManagedWorkshops] = useState<ManagedWorkshopRecord[]>([]);
  const [allAuthorizations, setAllAuthorizations] = useState<CourseAuthorizationRecord[]>([]);
  const [allAssessments, setAllAssessments] = useState<CourseAssessmentRecord[]>([]);
  const [allResources, setAllResources] = useState<FacultyResourceRecord[]>([]);
  const [memberships, setMemberships] = useState<MembershipRecord[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);

  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [usersLoadError, setUsersLoadError] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  // Enrollments state
  const [enrollmentFilter, setEnrollmentFilter] = useState<'all' | EnrollmentStatus>('recibida');
  const [enrollmentSearch, setEnrollmentSearch] = useState('');
  const [reviewNotes, setReviewNotes] = useState<Record<string, string>>({});

  // Students & Direct Authorizations state
  const [studentSearch, setStudentSearch] = useState('');
  const [directoryScope, setDirectoryScope] = useState<'students' | 'all'>('students');
  const [selectedStudentUid, setSelectedStudentUid] = useState('');
  const [selectedStudentCourseId, setSelectedStudentCourseId] = useState(COURSES[0].id);
  const [studentAuthorizations, setStudentAuthorizations] = useState<CourseAuthorizationRecord[]>([]);
  const [loadingStudentAuths, setLoadingStudentAuths] = useState(false);

  // Instructor Assignments state
  const [selectedInstructorUid, setSelectedInstructorUid] = useState('');
  const [selectedInstructorCourseId, setSelectedInstructorCourseId] = useState(COURSES[0].id);

  // Managed Course Form state
  const [courseCode, setCourseCode] = useState('');
  const [courseTitle, setCourseTitle] = useState('');
  const [courseSchool, setCourseSchool] = useState<SchoolId>('ai-technology');
  const [courseLevel, setCourseLevel] = useState('AULEVORA 01 — STARTER');
  const [courseDuration, setCourseDuration] = useState('4 semanas');
  const [courseHours, setCourseHours] = useState('12');
  const [courseModality, setCourseModality] = useState<Modality>('A tu ritmo guiado');
  const [coursePubStatus, setCoursePubStatus] = useState<'draft' | 'published' | 'archived'>('draft');
  const [courseSummary, setCourseSummary] = useState('');
  const [courseDesc, setCourseDesc] = useState('');

  // Managed Workshop Form state
  const [wsCode, setWsCode] = useState('');
  const [wsTitle, setWsTitle] = useState('');
  const [wsFormat, setWsFormat] = useState<WorkshopFormat>('Taller');
  const [wsSchool, setWsSchool] = useState<SchoolId>('ai-technology');
  const [wsSchedule, setWsSchedule] = useState('Convocatoria por definir');
  const [wsDuration, setWsDuration] = useState('2 horas');
  const [wsModality, setWsModality] = useState<'Online en vivo' | 'Híbrido' | 'Streaming interactivo'>('Online en vivo');
  const [wsPubStatus, setWsPubStatus] = useState<'draft' | 'published' | 'archived'>('draft');
  const [wsDesc, setWsDesc] = useState('');

  // Admin Assessment creation state
  const [assCourseId, setAssCourseId] = useState(COURSES[0].id);
  const [assTitle, setAssTitle] = useState('');
  const [assType, setAssType] = useState<AssessmentType>('Proyecto práctico');
  const [assMaxScore, setAssMaxScore] = useState('100');
  const [assDueDate, setAssDueDate] = useState('Semana 4');
  const [assStatus, setAssStatus] = useState<'draft' | 'published'>('published');
  const [assInstructions, setAssInstructions] = useState('');

  // Admin Resource creation state
  const [resCourseId, setResCourseId] = useState(COURSES[0].id);
  const [resType, setResType] = useState<FacultyResourceType>('Guía de sesión');
  const [resTitle, setResTitle] = useState('');
  const [resUrl, setResUrl] = useState('');
  const [resSummary, setResSummary] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    setUsersLoadError(null);
    try {
      void ensureCourseInstructorsSyncedOnce();
      const results = await Promise.allSettled([
        listAllUsers(),
        listAllEnrollments(),
        listAllInstructorAssignments(),
        listAllWorkshopRegistrations(),
        listAllContactInquiries(),
        listManagedCourses(),
        listManagedWorkshops(),
        listAllCourseAuthorizationsGroup(),
        listAllAssessmentsGroup(),
        listAllResourcesGroup(),
        listAllMemberships(),
        listAllPayments(),
        listAllCertificates(),
        listSalesRequests(),
        listPaymentLinks(),
        getTransferInstructions(),
        listInstructorInvitations(),
      ]);

      const [
        uRes,
        eRes,
        aRes,
        wRes,
        cRes,
        mcRes,
        mwRes,
        authRes,
        assRes,
        resRes,
        memRes,
        payRes,
        certRes,
        salesRes,
        pLinksRes,
        tInstRes,
        invRes,
      ] = results;

      const failedSections: string[] = [];

      if (uRes.status === 'fulfilled') {
        setUsers(uRes.value);
      } else {
        const reason = uRes.reason;
        const code =
          reason && typeof reason === 'object' && 'code' in reason
            ? String((reason as { code?: unknown }).code || '')
            : '';
        setUsersLoadError(
          code === 'permission-denied'
            ? 'Firestore rechazó la lectura de la colección users (permission-denied). Verifica que tu sesión sea SUPER_ADMIN y que las reglas firestore.rules estén desplegadas.'
            : 'No fue posible consultar el directorio de usuarios en Cloud Firestore. Intenta recargar con el botón Actualizar.'
        );
        failedSections.push('usuarios');
      }

      if (eRes.status === 'fulfilled') setEnrollments(eRes.value);
      else failedSections.push('inscripciones');

      if (aRes.status === 'fulfilled') setAssignments(aRes.value);
      else failedSections.push('asignaciones docentes');

      if (wRes.status === 'fulfilled') setWorkshopRegs(wRes.value);
      else failedSections.push('registros de talleres');

      if (cRes.status === 'fulfilled') setInquiries(cRes.value);
      else failedSections.push('consultas');

      if (mcRes.status === 'fulfilled') setManagedCourses(mcRes.value);
      else failedSections.push('cursos gestionados');

      if (mwRes.status === 'fulfilled') setManagedWorkshops(mwRes.value);
      else failedSections.push('talleres gestionados');

      if (authRes.status === 'fulfilled') setAllAuthorizations(authRes.value);
      else failedSections.push('autorizaciones de cursos');

      if (assRes.status === 'fulfilled') setAllAssessments(assRes.value);
      else failedSections.push('evaluaciones');

      if (resRes.status === 'fulfilled') setAllResources(resRes.value);
      else failedSections.push('recursos');

      if (memRes.status === 'fulfilled') setMemberships(memRes.value);
      else failedSections.push('membresías');

      if (payRes.status === 'fulfilled') setPayments(payRes.value);
      else failedSections.push('pagos');

      if (certRes.status === 'fulfilled') setCertificates(certRes.value);
      else failedSections.push('constancias');

      if (salesRes.status === 'fulfilled') setSalesRequests(salesRes.value);
      if (pLinksRes.status === 'fulfilled') setPaymentLinks(pLinksRes.value);
      if (tInstRes.status === 'fulfilled') setTransferInstructions(tInstRes.value);
      if (invRes.status === 'fulfilled') setInstructorInvitations(invRes.value);

      if (failedSections.length > 0) {
        setErrorMsg(
          `Algunos módulos secundarios no respondieron al cargar (${failedSections.join(', ')}). El resto del panel opera con normalidad.`
        );
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const instructors = useMemo(
    () => users.filter((u) => u.role === 'INSTRUCTOR' && u.status === 'active'),
    [users]
  );

  const students = useMemo(() => users.filter((u) => u.role === 'STUDENT'), [users]);

  useEffect(() => {
    if (!selectedInstructorUid && instructors.length > 0) {
      setSelectedInstructorUid(instructors[0].uid);
    }
  }, [instructors, selectedInstructorUid]);

  useEffect(() => {
    if (!selectedStudentUid) {
      if (students.length > 0) {
        setSelectedStudentUid(students[0].uid);
      } else if (users.length > 0) {
        setSelectedStudentUid(users[0].uid);
      }
    }
  }, [students, users, selectedStudentUid]);

  const loadSelectedStudentAuths = useCallback(async (uid: string) => {
    if (!uid) {
      setStudentAuthorizations([]);
      return;
    }
    setLoadingStudentAuths(true);
    try {
      const list = await listStudentAuthorizedCourses(uid);
      setStudentAuthorizations(list);
    } catch {
      setStudentAuthorizations([]);
    } finally {
      setLoadingStudentAuths(false);
    }
  }, []);

  useEffect(() => {
    if (activeTab === 'students' && selectedStudentUid) {
      void loadSelectedStudentAuths(selectedStudentUid);
    }
  }, [activeTab, selectedStudentUid, loadSelectedStudentAuths]);

  // =========================================================================
  // MUTATION HANDLERS
  // =========================================================================
  const handleReviewEnrollment = async (
    enrollment: EnrollmentRecord,
    decision: 'aprobada' | 'rechazada'
  ) => {
    setBusyId(enrollment.id);
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      await reviewEnrollmentApi({
        enrollmentId: enrollment.id,
        decision,
        reviewNote: reviewNotes[enrollment.id] ?? '',
      });
      setFeedbackMsg(
        decision === 'aprobada'
          ? `Solicitud aprobada para ${enrollment.fullName}. Curso "${enrollment.programTitle}" habilitado en AULEVORA CAMPUS.`
          : `Solicitud marcada como no aprobada para ${enrollment.fullName}.`
      );
      await loadData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error revisando la solicitud.');
    } finally {
      setBusyId(null);
    }
  };

  const handleAssignInstructor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInstructorUid || !selectedInstructorCourseId) return;
    setBusyId('assign-instructor');
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      await manageInstructorAssignmentApi({
        instructorUid: selectedInstructorUid,
        courseId: selectedInstructorCourseId,
        status: 'active',
      });
      setFeedbackMsg('Asignación docente registrada y auditada correctamente.');
      await loadData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error asignando curso.');
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleAssignment = async (item: InstructorAssignmentRecord) => {
    setBusyId(item.id);
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      const nextStatus = item.status === 'active' ? 'revoked' : 'active';
      await manageInstructorAssignmentApi({
        instructorUid: item.instructorUid,
        courseId: item.courseId,
        status: nextStatus,
      });
      setFeedbackMsg(`Asignación ${nextStatus === 'active' ? 'reactivada' : 'revocada'} correctamente.`);
      await loadData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error actualizando asignación.');
    } finally {
      setBusyId(null);
    }
  };

  const handleAuthorizeStudentCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentUid || !selectedStudentCourseId) return;
    setBusyId('authorize-student');
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      await manageCourseAuthorizationApi({
        studentUid: selectedStudentUid,
        courseId: selectedStudentCourseId,
        status: 'active',
      });
      setFeedbackMsg('Curso autorizado en AULEVORA CAMPUS y registrado en auditoría.');
      await loadSelectedStudentAuths(selectedStudentUid);
      await loadData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error autorizando curso.');
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleStudentAuth = async (item: CourseAuthorizationRecord) => {
    setBusyId(`${item.studentUid}_${item.courseId}`);
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      const nextStatus = item.status === 'active' ? 'revoked' : 'active';
      await manageCourseAuthorizationApi({
        studentUid: item.studentUid,
        courseId: item.courseId,
        status: nextStatus,
      });
      setFeedbackMsg(`Acceso ${nextStatus === 'active' ? 'reactivado' : 'revocado'} para ${item.courseCode}.`);
      await loadSelectedStudentAuths(item.studentUid);
      await loadData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error actualizando autorización.');
    } finally {
      setBusyId(null);
    }
  };

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyId('create-course');
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      await saveManagedCourseApi({
        code: courseCode.trim().toUpperCase(),
        title: courseTitle.trim(),
        schoolId: courseSchool,
        level: courseLevel.trim(),
        durationLabel: courseDuration.trim(),
        totalHours: Math.max(1, Number(courseHours) || 12),
        modality: courseModality,
        publicationStatus: coursePubStatus,
        summary: courseSummary.trim(),
        description: courseDesc.trim(),
      });
      setCourseCode('');
      setCourseTitle('');
      setCourseSummary('');
      setCourseDesc('');
      setFeedbackMsg('Curso registrado en Firestore y auditado correctamente.');
      await loadData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error creando el curso.');
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleCourseStatus = async (
    course: ManagedCourseRecord,
    nextStatus: 'draft' | 'published' | 'archived'
  ) => {
    setBusyId(course.id);
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      await saveManagedCourseApi({
        ...course,
        publicationStatus: nextStatus,
      });
      setFeedbackMsg(`Estado del curso ${course.code} actualizado a ${nextStatus}.`);
      await loadData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error actualizando estado del curso.');
    } finally {
      setBusyId(null);
    }
  };

  const handleCreateWorkshop = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyId('create-ws');
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      await saveManagedWorkshopApi({
        code: wsCode.trim().toUpperCase(),
        title: wsTitle.trim(),
        format: wsFormat,
        schoolId: wsSchool,
        scheduleLabel: wsSchedule.trim(),
        durationLabel: wsDuration.trim(),
        modality: wsModality,
        publicationStatus: wsPubStatus,
        description: wsDesc.trim(),
      });
      setWsCode('');
      setWsTitle('');
      setWsDesc('');
      setFeedbackMsg('Taller registrado en Firestore y auditado correctamente.');
      await loadData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error creando el taller.');
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleWorkshopStatus = async (
    ws: ManagedWorkshopRecord,
    nextStatus: 'draft' | 'published' | 'archived'
  ) => {
    setBusyId(ws.id);
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      await saveManagedWorkshopApi({
        ...ws,
        publicationStatus: nextStatus,
      });
      setFeedbackMsg(`Estado del taller ${ws.code} actualizado a ${nextStatus}.`);
      await loadData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error actualizando estado del taller.');
    } finally {
      setBusyId(null);
    }
  };

  const handleCreateAssessment = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyId('create-ass');
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      await saveCourseAssessmentApi({
        courseId: assCourseId,
        title: assTitle.trim(),
        assessmentType: assType,
        instructions: assInstructions.trim(),
        maxScore: Math.max(1, Number(assMaxScore) || 100),
        dueDateLabel: assDueDate.trim(),
        status: assStatus,
      });
      setAssTitle('');
      setAssInstructions('');
      setFeedbackMsg('Evaluación académica registrada en Firestore.');
      await loadData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error creando evaluación.');
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleAssessment = async (ass: CourseAssessmentRecord) => {
    setBusyId(ass.id);
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      const nextStatus = ass.status === 'published' ? 'draft' : 'published';
      await saveCourseAssessmentApi({
        id: ass.id,
        courseId: ass.courseId,
        title: ass.title,
        assessmentType: ass.assessmentType,
        instructions: ass.instructions,
        maxScore: ass.maxScore,
        dueDateLabel: ass.dueDateLabel,
        status: nextStatus,
      });
      setFeedbackMsg(`Evaluación "${ass.title}" actualizada a ${nextStatus === 'published' ? 'Publicada' : 'Borrador'}.`);
      await loadData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error actualizando evaluación.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteAssessment = async (ass: CourseAssessmentRecord) => {
    setBusyId(ass.id);
    try {
      await deleteCourseAssessmentApi(ass.courseId, ass.id);
      setFeedbackMsg('Evaluación eliminada.');
      await loadData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error eliminando evaluación.');
    } finally {
      setBusyId(null);
    }
  };

  const handleCreateResource = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyId('create-res');
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      await publishFacultyResourceApi({
        courseId: resCourseId,
        title: resTitle.trim(),
        summary: resSummary.trim(),
        resourceType: resType,
        resourceUrl: resUrl.trim() || undefined,
      });
      setResTitle('');
      setResSummary('');
      setResUrl('');
      setFeedbackMsg('Recurso educativo publicado en el curso seleccionado.');
      await loadData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error publicando recurso.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteResource = async (r: FacultyResourceRecord) => {
    setBusyId(r.id);
    try {
      await deleteFacultyResourceApi(r.courseId, r.id);
      setFeedbackMsg('Recurso educativo eliminado.');
      await loadData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error eliminando recurso.');
    } finally {
      setBusyId(null);
    }
  };

  const filteredEnrollments = useMemo(() => {
    const q = enrollmentSearch.trim().toLowerCase();
    return enrollments.filter((item) => {
      if (enrollmentFilter !== 'all' && item.status !== enrollmentFilter) return false;
      if (!q) return true;
      return (
        item.fullName.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.programTitle.toLowerCase().includes(q)
      );
    });
  }, [enrollments, enrollmentFilter, enrollmentSearch]);

  const filteredDirectoryUsers = useMemo(() => {
    const base = directoryScope === 'all' ? users : students;
    const q = studentSearch.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (s) =>
        s.displayName.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.role.toLowerCase().includes(q)
    );
  }, [directoryScope, users, students, studentSearch]);

  const navGroups: { group: string; items: { id: AdminTab; label: string; icon: LucideIcon }[] }[] = [
    {
      group: 'Ventas y Accesos',
      items: [
        { id: 'sales', label: 'Ventas e inscripciones', icon: ShoppingBag },
        { id: 'payment_links', label: 'Enlaces de pago', icon: Link2 },
      ],
    },
    {
      group: 'Personas y Admisiones',
      items: [
        { id: 'enrollments', label: 'Inscripciones', icon: ClipboardCheck },
        { id: 'students', label: 'Estudiantes', icon: GraduationCap },
        { id: 'instructors', label: 'Docentes', icon: BookUser },
      ],
    },
    {
      group: 'Gestión Académica',
      items: [
        { id: 'academic_progress', label: 'Progreso y constancias', icon: BarChart3 },
        { id: 'schools', label: 'Escuelas', icon: Building2 },
        { id: 'courses', label: 'Cursos', icon: BookOpen },
        { id: 'academic_docs', label: 'Documentación académica', icon: FileCheck2 },
        { id: 'workshops', label: 'Talleres', icon: CalendarDays },
        { id: 'assessments', label: 'Evaluaciones', icon: ClipboardCheck },
        { id: 'resources', label: 'Recursos educativos', icon: FolderOpen },
      ],
    },
    {
      group: 'Finanzas y Certificación',
      items: [
        { id: 'memberships', label: 'Membresías', icon: CreditCard },
        { id: 'payments', label: 'Pagos', icon: DollarSign },
        { id: 'certificates', label: 'Certificados', icon: Award },
        { id: 'backup', label: 'Respaldo (JSON)', icon: Database },
      ],
    },
  ];

  const tabTitles: Record<AdminTab, string> = {
    sales: 'Ventas e inscripciones — Verificación manual de pagos (MXN) y asignación individual',
    payment_links: 'Enlaces externos de pago e instrucciones de transferencia',
    students: 'Gestión de estudiantes y autorizaciones de Campus',
    instructors: 'Gestión de docentes y asignación de cursos',
    enrollments: 'Revisión y confirmación de inscripciones',
    academic_progress: 'Seguimiento académico autogestivo, cuestionarios finales y constancias',
    schools: 'Las cinco áreas académicas de AULEVORA — Academia Digital',
    courses: 'Catálogo académico y creación de cursos',
    academic_docs: 'Documentación académica interna completa (Primera Colección)',
    workshops: 'Gestión de talleres, pre-registros y consultas',
    assessments: 'Gestión de evaluaciones académicas',
    resources: 'Repositorio de recursos educativos por curso',
    memberships: 'Gestión de membresías estudiantiles',
    payments: 'Control de pagos e ingresos reales',
    certificates: 'Emisión y verificación de certificados',
    backup: 'Respaldo manual y verificación de integridad (JSON)',
  };

  return (
    <div className="nexus-portal-admin min-h-[calc(100vh-4rem)]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* 256px Sticky Grouped Sidebar */}
          <aside className="w-full lg:w-[256px] shrink-0 lg:sticky lg:top-24 nexus-surface rounded-2xl p-5 space-y-5">
            <div className="space-y-1.5 pb-4 border-b border-[rgba(244,245,250,0.09)]">
              <AulevoraLogo size="sm" showText={false} className="mb-1" />
              <div className="flex items-center gap-2 text-[#C83DFF]">
                <Shield className="w-4 h-4" />
                <span className="font-mono-tabular text-[11px] uppercase tracking-wider">
                  SUPER_ADMIN
                </span>
              </div>
              <h1 className="font-display text-lg font-bold tracking-tight text-[#F4F5FA]">AULEVORA ADMIN</h1>
              <p className="text-xs text-[#9BA3BE] truncate">{rbacSession?.email}</p>
            </div>

            <nav aria-label="Módulos AULEVORA ADMIN" className="space-y-4">
              {navGroups.map((group) => (
                <div key={group.group} className="space-y-1">
                  <p className="font-mono-tabular text-[10px] uppercase tracking-wider text-[#9BA3BE] px-2">
                    {group.group}
                  </p>
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer text-left ${
                          active
                            ? 'bg-[#090B14] text-[#60A5FA] hairline-border border-[#3B82F6]/60 shadow-[inset_2px_0_0_#3B82F6]'
                            : 'text-[#C4CAD4] hover:text-[#F4F5FA] hover:bg-[#090B14]/50'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </nav>

            <div className="pt-4 border-t border-[rgba(244,245,250,0.09)] space-y-2">
              <button
                type="button"
                onClick={() => onNavigate('coleccion')}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl nexus-btn-primary text-xs font-semibold cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5" />
                  Probar los {COURSES.length} cursos
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('control')}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl nexus-btn-secondary text-xs font-medium cursor-pointer"
              >
                <span>Volver a AULEVORA CONTROL</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#60A5FA]" />
              </button>
              <button
                type="button"
                onClick={() => {
                  void signOut().then(() => onNavigate('inicio'));
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-[#9BA3BE] hover:text-[#F4F5FA] transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Cerrar sesión
              </button>
            </div>
          </aside>

          {/* Main Workspace */}
          <div className="flex-1 min-w-0 w-full space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[rgba(244,245,250,0.09)]">
              <div className="space-y-1">
                <p className="font-mono-tabular text-xs text-[#C83DFF]">
                  Operación académica y financiera · {COURSES.length} programas verificados en backend
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F4F5FA]">
                  {tabTitles[activeTab]}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => void loadData()}
                disabled={loading}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl nexus-btn-secondary text-xs cursor-pointer self-start sm:self-auto"
              >
                <RefreshCw className={`w-3.5 h-3.5 text-[#00E5FF] ${loading ? 'animate-spin' : ''}`} />
                Actualizar
              </button>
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
                <NexusLoader label="Cargando módulos operativos de AULEVORA ADMIN..." />
              </div>
            ) : activeTab === 'enrollments' ? (
              <section className="nexus-surface rounded-2xl overflow-hidden">
              <div className="p-5 border-b border-[rgba(244,245,250,0.09)] flex flex-col sm:flex-row gap-3 justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-[#9BA3BE] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={enrollmentSearch}
                    onChange={(e) => setEnrollmentSearch(e.target.value)}
                    placeholder="Buscar por aspirante, correo o programa..."
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                  />
                </div>
                <select
                  value={enrollmentFilter}
                  onChange={(e) => setEnrollmentFilter(e.target.value as 'all' | EnrollmentStatus)}
                  className="px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                  aria-label="Filtrar estado de solicitud"
                >
                  <option value="recibida" className="bg-[#090B14]">Pendientes (recibida)</option>
                  <option value="aprobada" className="bg-[#090B14]">Aprobadas</option>
                  <option value="rechazada" className="bg-[#090B14]">No aprobadas</option>
                  <option value="cancelada" className="bg-[#090B14]">Canceladas</option>
                  <option value="all" className="bg-[#090B14]">Todas</option>
                </select>
              </div>
              {filteredEnrollments.length === 0 ? (
                <div className="p-8 text-sm text-[#9BA3BE]">
                  No hay solicitudes en esta categoría.
                </div>
              ) : (
                <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                  {filteredEnrollments.map((item) => {
                    const busy = busyId === item.id;
                    return (
                      <div key={item.id} className="p-5 sm:p-6 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                          <div className="space-y-1">
                            <p className="font-display text-base font-semibold text-[#F4F5FA]">
                              {item.fullName} ·{' '}
                              <span className="text-[#00E5FF] font-normal">{item.programTitle}</span>
                            </p>
                            <p className="text-xs text-[#9BA3BE]">
                              {item.email} · {item.phone} · {item.country} · {item.modality}
                            </p>
                          </div>
                          <div className="text-left sm:text-right shrink-0">
                            <p className="font-mono-tabular text-xs text-[#F4F5FA] uppercase">
                              {item.status}
                            </p>
                            <p className="font-mono-tabular text-[11px] text-[#9BA3BE]">
                              {formatDate(item.createdAt)} · Folio {item.id.slice(0, 8)}
                            </p>
                          </div>
                        </div>
                        <p className="text-xs text-[#9BA3BE] leading-relaxed bg-[#090B14] p-3.5 rounded-lg hairline-border">
                          {item.motivation}
                        </p>
                        {item.status === 'recibida' ? (
                          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                            <input
                              type="text"
                              maxLength={400}
                              value={reviewNotes[item.id] ?? ''}
                              onChange={(e) =>
                                setReviewNotes((prev) => ({ ...prev, [item.id]: e.target.value }))
                              }
                              placeholder="Nota opcional para el aspirante..."
                              className="flex-1 px-3 py-2 text-xs rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                            />
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => void handleReviewEnrollment(item, 'aprobada')}
                                className="px-4 py-2 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] text-xs font-medium text-[#F4F5FA] cursor-pointer disabled:opacity-50"
                              >
                                {busy ? 'Procesando...' : 'Aprobar y habilitar Campus'}
                              </button>
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => void handleReviewEnrollment(item, 'rechazada')}
                                className="px-3.5 py-2 rounded-lg bg-[#090B14] hover:bg-[#171E38] text-xs text-[#9BA3BE] hover:text-[#FF8A8A] hairline-border cursor-pointer disabled:opacity-50"
                              >
                                Rechazar
                              </button>
                            </div>
                          </div>
                        ) : (
                          item.reviewNote && (
                            <p className="text-xs text-[#9BA3BE]">
                              Nota registrada ({item.reviewedBy || 'Admin'}): {item.reviewNote}
                            </p>
                          )
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          ) : activeTab === 'students' ? (
            <div className="space-y-6">
              {usersLoadError && (
                <div
                  role="alert"
                  className="p-4 rounded-xl bg-[#FF6B6B]/10 border border-[#FF8A8A]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#FFB3B3]"
                >
                  <span>{usersLoadError}</span>
                  <button
                    type="button"
                    onClick={() => void loadData()}
                    className="px-3.5 py-2 min-h-[40px] rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border hover:border-[#00E5FF]/50 cursor-pointer shrink-0"
                  >
                    Reintentar consulta
                  </button>
                </div>
              )}

              <form
                onSubmit={handleAuthorizeStudentCourse}
                className="bg-[#101426] hairline-border rounded-xl p-6 space-y-4"
              >
                <div className="space-y-1">
                  <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                    Autorizar curso directamente a un estudiante
                  </h3>
                  <p className="text-xs text-[#9BA3BE]">
                    Habilita o revoca acceso a programas en AULEVORA CAMPUS con registro en auditoría.
                  </p>
                </div>
                {users.length === 0 ? (
                  <p className="text-xs text-[#9BA3BE]">
                    No hay cuentas registradas en Cloud Firestore todavía. Cuando un alumno cree su cuenta o inicie sesión aparecerá aquí automáticamente.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {students.length === 0 && (
                      <p className="text-xs text-[#FFB84D]">
                        Actualmente solo existen cuentas administrativas o docentes ({users.length}). En cuanto se registre un nuevo alumno aparecerá con rol Estudiante.
                      </p>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                      <div className="md:col-span-5 space-y-1.5">
                        <label htmlFor="auth-student" className="block text-xs text-[#9BA3BE]">
                          Cuenta ({students.length > 0 ? `${students.length} estudiantes` : `${users.length} cuentas`})
                        </label>
                        <select
                          id="auth-student"
                          value={selectedStudentUid}
                          onChange={(e) => setSelectedStudentUid(e.target.value)}
                          className="w-full px-3 py-2.5 min-h-[44px] text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                        >
                          {(students.length > 0 ? students : users).map((stu) => (
                            <option key={stu.uid} value={stu.uid} className="bg-[#090B14]">
                              {stu.displayName} ({stu.email}){stu.role !== 'STUDENT' ? ` · ${stu.role}` : ''}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="md:col-span-5 space-y-1.5">
                        <label htmlFor="auth-course" className="block text-xs text-[#9BA3BE]">
                          Programa
                        </label>
                        <select
                          id="auth-course"
                          value={selectedStudentCourseId}
                          onChange={(e) => setSelectedStudentCourseId(e.target.value)}
                          className="w-full px-3 py-2.5 min-h-[44px] text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                        >
                          {SCHOOLS.map((school) => (
                            <optgroup key={school.id} label={school.name} className="bg-[#090B14]">
                              {COURSES.filter((c) => c.schoolId === school.id).map((course) => (
                                <option key={course.id} value={course.id} className="bg-[#090B14]">
                                  {course.code} — {course.title}
                                </option>
                              ))}
                            </optgroup>
                          ))}
                        </select>
                      </div>
                      <div className="md:col-span-2">
                        <button
                          type="submit"
                          disabled={busyId === 'authorize-student'}
                          className="w-full px-4 py-2.5 min-h-[44px] rounded-lg bg-[#7653D6] hover:bg-[#8765E5] text-sm font-medium text-[#F4F5FA] cursor-pointer disabled:opacity-50"
                        >
                          {busyId === 'authorize-student' ? 'Guardando...' : 'Autorizar'}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </form>

              {selectedStudentUid && (
                <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                  <div className="p-5 border-b border-[rgba(244,245,250,0.09)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                      Cursos autorizados de la cuenta seleccionada
                    </h3>
                    <span className="font-mono-tabular text-xs text-[#9BA3BE]">
                      {users.find((u) => u.uid === selectedStudentUid)?.email ?? ''}
                    </span>
                  </div>
                  {loadingStudentAuths ? (
                    <div className="p-6 text-sm text-[#9BA3BE]">Consultando autorizaciones...</div>
                  ) : studentAuthorizations.length === 0 ? (
                    <div className="p-6 text-sm text-[#9BA3BE]">Sin cursos autorizados aún.</div>
                  ) : (
                    <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                      {studentAuthorizations.map((item) => (
                        <div
                          key={item.id}
                          className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div>
                            <p className="font-mono-tabular text-xs text-[#00E5FF]">
                              {item.courseCode} · {item.source === 'enrollment' ? 'Por admisión' : 'Directa'}
                            </p>
                            <p className="text-sm font-medium text-[#F4F5FA]">{item.courseTitle}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-mono-tabular text-xs text-[#9BA3BE]">
                              {item.status === 'active' ? 'Activo' : 'Revocado'}
                            </span>
                            <button
                              type="button"
                              disabled={busyId === `${item.studentUid}_${item.courseId}`}
                              onClick={() => void handleToggleStudentAuth(item)}
                              className="px-3.5 py-2 min-h-[40px] rounded-lg bg-[#090B14] text-xs text-[#F4F5FA] hairline-border hover:border-[#00E5FF]/50 cursor-pointer"
                            >
                              {item.status === 'active' ? 'Revocar' : 'Reactivar'}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}

              <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                <div className="p-5 border-b border-[rgba(244,245,250,0.09)] flex flex-col lg:flex-row lg:items-center gap-3 justify-between">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-base font-semibold text-[#F4F5FA] mr-2">
                      Directorio de estudiantes
                    </h3>
                    <button
                      type="button"
                      onClick={() => setDirectoryScope('students')}
                      className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                        directoryScope === 'students'
                          ? 'bg-[#7653D6]/25 text-[#F4F5FA] border border-[#7653D6]/60'
                          : 'bg-[#090B14] text-[#9BA3BE] hairline-border hover:text-[#F4F5FA]'
                      }`}
                    >
                      Solo estudiantes ({students.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setDirectoryScope('all')}
                      className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                        directoryScope === 'all'
                          ? 'bg-[#00E5FF]/15 text-[#00E5FF] border border-[#00E5FF]/50'
                          : 'bg-[#090B14] text-[#9BA3BE] hairline-border hover:text-[#F4F5FA]'
                      }`}
                    >
                      Todas las cuentas ({users.length})
                    </button>
                  </div>
                  <div className="relative w-full lg:w-64">
                    <Search className="w-3.5 h-3.5 text-[#9BA3BE] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={studentSearch}
                      onChange={(e) => setStudentSearch(e.target.value)}
                      placeholder="Buscar por nombre o correo..."
                      className="w-full pl-8 pr-3 py-2 min-h-[40px] text-xs rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                  </div>
                </div>
                {filteredDirectoryUsers.length === 0 ? (
                  <div className="p-6 space-y-2 text-sm text-[#9BA3BE]">
                    <p>
                      {directoryScope === 'students' && users.length > 0
                        ? `No hay cuentas con rol Estudiante todavía (${users.length} cuenta${users.length === 1 ? '' : 's'} con otro rol en Firestore).`
                        : 'Sin cuentas que coincidan con el filtro actual.'}
                    </p>
                    {directoryScope === 'students' && users.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setDirectoryScope('all')}
                        className="text-xs text-[#00E5FF] hover:underline cursor-pointer"
                      >
                        Ver todas las cuentas registradas ({users.length})
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[rgba(244,245,250,0.09)] text-xs font-mono-tabular text-[#9BA3BE]">
                          <th className="py-3 px-5 font-medium">Cuenta</th>
                          <th className="py-3 px-4 font-medium">Rol</th>
                          <th className="py-3 px-4 font-medium">Cursos activos</th>
                          <th className="py-3 px-4 font-medium">Estado</th>
                          <th className="py-3 px-5 font-medium text-right">Registro</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[rgba(244,245,250,0.07)] text-sm">
                        {filteredDirectoryUsers.map((stu) => {
                          const activeCount = allAuthorizations.filter(
                            (a) => a.studentUid === stu.uid && a.status === 'active'
                          ).length;
                          const isSelected = selectedStudentUid === stu.uid;
                          const roleLabel =
                            stu.role === 'SUPER_ADMIN'
                              ? 'Super Admin'
                              : stu.role === 'INSTRUCTOR'
                                ? 'Docente'
                                : 'Estudiante';
                          return (
                            <tr
                              key={stu.uid}
                              onClick={() => setSelectedStudentUid(stu.uid)}
                              className={`cursor-pointer transition-colors ${
                                isSelected
                                  ? 'bg-[#7653D6]/15'
                                  : 'hover:bg-[rgba(244,245,250,0.03)]'
                              }`}
                            >
                              <td className="py-3 px-5">
                                <p className="font-medium text-[#F4F5FA]">{stu.displayName}</p>
                                <p className="text-xs text-[#9BA3BE]">{stu.email}</p>
                              </td>
                              <td className="py-3 px-4 font-mono-tabular text-xs text-[#C83DFF]">
                                {roleLabel}
                              </td>
                              <td className="py-3 px-4 font-mono-tabular text-xs text-[#00E5FF]">
                                {activeCount}
                              </td>
                              <td className="py-3 px-4 font-mono-tabular text-xs text-[#F4F5FA]">
                                {stu.status === 'active' ? 'Activo' : 'Suspendido'}
                              </td>
                              <td className="py-3 px-5 text-right font-mono-tabular text-xs text-[#9BA3BE]">
                                {formatDate(stu.createdAt)}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </div>
          ) : activeTab === 'instructors' ? (
            <div className="space-y-6">
              <form
                onSubmit={handleAssignInstructor}
                className="bg-[#101426] hairline-border rounded-xl p-6 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-1">
                    <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                      Asignar curso a un docente
                    </h3>
                    <p className="text-xs text-[#9BA3BE]">
                      Para invitar nuevos docentes o suspender cuentas, utiliza Gestión de Docentes en AULEVORA CONTROL.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <button
                      type="button"
                      disabled={busyId === 'sync-instructors'}
                      onClick={async () => {
                        setBusyId('sync-instructors');
                        setErrorMsg(null);
                        setFeedbackMsg(null);
                        try {
                          const res = await syncCourseInstructorsApi(true);
                          setFeedbackMsg(
                            `Sincronizados ${res.totalCoursesWithTeachers} curso(s) con sus maestros asignados.`
                          );
                        } catch (err) {
                          setErrorMsg(
                            err instanceof Error
                              ? err.message
                              : 'No se pudo sincronizar el nombre de los maestros.'
                          );
                        } finally {
                          setBusyId(null);
                        }
                      }}
                      className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#090B14] hover:bg-[#171E38] text-xs text-[#00E5FF] hairline-border cursor-pointer disabled:opacity-50"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${busyId === 'sync-instructors' ? 'animate-spin' : ''}`} />
                      {busyId === 'sync-instructors'
                        ? 'Sincronizando...'
                        : 'Sincronizar maestros con cursos'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('control')}
                      className="text-xs text-[#00E5FF] hover:underline shrink-0 cursor-pointer"
                    >
                      Gestionar invitaciones en CONTROL
                    </button>
                  </div>
                </div>
                {instructors.length === 0 ? (
                  <p className="text-xs text-[#9BA3BE]">
                    Todavía no hay usuarios con rol INSTRUCTOR activo.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                    <div className="md:col-span-5 space-y-1.5">
                      <label htmlFor="assign-instructor" className="block text-xs text-[#9BA3BE]">
                        Docente autorizado
                      </label>
                      <select
                        id="assign-instructor"
                        value={selectedInstructorUid}
                        onChange={(e) => setSelectedInstructorUid(e.target.value)}
                        className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                      >
                        {instructors.map((inst) => (
                          <option key={inst.uid} value={inst.uid} className="bg-[#090B14]">
                            {inst.displayName} ({inst.email})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="md:col-span-5 space-y-1.5">
                      <label htmlFor="assign-course" className="block text-xs text-[#9BA3BE]">
                        Curso asignado
                      </label>
                      <select
                        id="assign-course"
                        value={selectedInstructorCourseId}
                        onChange={(e) => setSelectedInstructorCourseId(e.target.value)}
                        className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                      >
                        {SCHOOLS.map((school) => (
                          <optgroup key={school.id} label={school.name} className="bg-[#090B14]">
                            {COURSES.filter((c) => c.schoolId === school.id).map((course) => (
                              <option key={course.id} value={course.id} className="bg-[#090B14]">
                                {course.code} — {course.title}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <button
                        type="submit"
                        disabled={busyId === 'assign-instructor'}
                        className="w-full px-4 py-2 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] text-sm font-medium text-[#F4F5FA] cursor-pointer disabled:opacity-50"
                      >
                        {busyId === 'assign-instructor' ? 'Asignando...' : 'Asignar'}
                      </button>
                    </div>
                  </div>
                )}
              </form>

              <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
                  <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                    Asignaciones registradas ({assignments.length})
                  </h3>
                </div>
                {assignments.length === 0 ? (
                  <div className="p-8 text-sm text-[#9BA3BE]">
                    No existen asignaciones de cursos a docentes todavía.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[rgba(244,245,250,0.09)] text-xs font-mono-tabular text-[#9BA3BE]">
                          <th className="py-3 px-5 font-medium">Docente</th>
                          <th className="py-3 px-4 font-medium">Programa</th>
                          <th className="py-3 px-4 font-medium">Estado</th>
                          <th className="py-3 px-5 font-medium text-right">Acción</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[rgba(244,245,250,0.07)] text-sm">
                        {assignments.map((item) => (
                          <tr key={item.id}>
                            <td className="py-3 px-5">
                              <p className="font-medium text-[#F4F5FA]">{item.instructorName}</p>
                              <p className="text-xs text-[#9BA3BE]">{item.instructorEmail}</p>
                            </td>
                            <td className="py-3 px-4">
                              <p className="font-mono-tabular text-xs text-[#00E5FF]">{item.courseCode}</p>
                              <p className="text-xs text-[#F4F5FA]">{item.courseTitle}</p>
                            </td>
                            <td className="py-3 px-4 font-mono-tabular text-xs">
                              {item.status === 'active' ? 'Activa' : 'Revocada'}
                            </td>
                            <td className="py-3 px-5 text-right">
                              <button
                                type="button"
                                disabled={busyId === item.id}
                                onClick={() => void handleToggleAssignment(item)}
                                className="px-3 py-1 rounded bg-[#090B14] text-xs text-[#F4F5FA] hairline-border cursor-pointer"
                              >
                                {item.status === 'active' ? 'Revocar' : 'Reactivar'}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>

              {instructorInvitations.length > 0 && (
                <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                  <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
                    <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                      Docentes invitados ({instructorInvitations.length})
                    </h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[rgba(244,245,250,0.09)] text-xs font-mono-tabular text-[#9BA3BE]">
                          <th className="py-3 px-5 font-medium">Docente</th>
                          <th className="py-3 px-4 font-medium">Especialidad</th>
                          <th className="py-3 px-5 font-medium">Estado</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[rgba(244,245,250,0.07)] text-sm">
                        {instructorInvitations.map((inv) => (
                          <tr key={inv.id}>
                            <td className="py-3 px-5">
                              <p className="font-medium text-[#F4F5FA]">{inv.fullName}</p>
                              <p className="text-xs text-[#9BA3BE]">{inv.email}</p>
                            </td>
                            <td className="py-3 px-4 text-xs text-[#C4CAD4]">{inv.specialty}</td>
                            <td className="py-3 px-5 font-mono-tabular text-xs">
                              {inv.status === 'accepted'
                                ? 'Aceptada'
                                : inv.status === 'pending'
                                ? 'Pendiente de ingreso'
                                : 'Revocada'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}
            </div>
          ) : activeTab === 'schools' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {SCHOOLS.map((school) => {
                const baseCount = COURSES.filter((c) => c.schoolId === school.id).length;
                const managedCount = managedCourses.filter((c) => c.schoolId === school.id).length;
                const enrCount = enrollments.filter((e) => e.schoolId === school.id).length;
                const activeAuths = allAuthorizations.filter(
                  (a) => a.schoolId === school.id && a.status === 'active'
                ).length;
                return (
                  <div
                    key={school.id}
                    className="bg-[#101426] hairline-border rounded-xl p-6 space-y-4"
                  >
                    <div className="space-y-1">
                      <p className="font-mono-tabular text-xs text-[#00E5FF]">
                        ESCUELA {school.index}
                      </p>
                      <h3 className="font-display text-lg font-semibold text-[#F4F5FA]">
                        {school.name}
                      </h3>
                      <p className="text-xs text-[#9BA3BE] leading-relaxed">{school.tagline}</p>
                    </div>
                    <div className="grid grid-cols-3 bg-[#090B14] hairline-border rounded-lg divide-x divide-[rgba(244,245,250,0.08)]">
                      <div className="p-3">
                        <p className="text-[11px] text-[#9BA3BE]">Cursos</p>
                        <p className="font-mono-tabular text-base font-semibold text-[#F4F5FA]">
                          {baseCount + managedCount}
                        </p>
                      </div>
                      <div className="p-3">
                        <p className="text-[11px] text-[#9BA3BE]">Solicitudes</p>
                        <p className="font-mono-tabular text-base font-semibold text-[#C83DFF]">
                          {enrCount}
                        </p>
                      </div>
                      <div className="p-3">
                        <p className="text-[11px] text-[#9BA3BE]">Activos</p>
                        <p className="font-mono-tabular text-base font-semibold text-[#00E5FF]">
                          {activeAuths}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : activeTab === 'courses' ? (
            <div className="space-y-6">
              <form
                onSubmit={handleCreateCourse}
                className="bg-[#101426] hairline-border rounded-xl p-6 space-y-4"
              >
                <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                  Crear y publicar nuevo curso gestionado
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-3 space-y-1.5">
                    <label htmlFor="c-code" className="block text-xs text-[#9BA3BE]">Código *</label>
                    <input
                      id="c-code"
                      type="text"
                      required
                      maxLength={32}
                      value={courseCode}
                      onChange={(e) => setCourseCode(e.target.value)}
                      placeholder="AU-AI-109"
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border font-mono-tabular"
                    />
                  </div>
                  <div className="md:col-span-5 space-y-1.5">
                    <label htmlFor="c-title" className="block text-xs text-[#9BA3BE]">Título *</label>
                    <input
                      id="c-title"
                      type="text"
                      required
                      maxLength={140}
                      value={courseTitle}
                      onChange={(e) => setCourseTitle(e.target.value)}
                      placeholder="Nombre del programa"
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                  </div>
                  <div className="md:col-span-4 space-y-1.5">
                    <label htmlFor="c-school" className="block text-xs text-[#9BA3BE]">Escuela</label>
                    <select
                      id="c-school"
                      value={courseSchool}
                      onChange={(e) => setCourseSchool(e.target.value as SchoolId)}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    >
                      {SCHOOLS.map((s) => (
                        <option key={s.id} value={s.id} className="bg-[#090B14]">{s.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-3 space-y-1.5">
                    <label htmlFor="c-level" className="block text-xs text-[#9BA3BE]">Nivel</label>
                    <input
                      id="c-level"
                      type="text"
                      required
                      maxLength={48}
                      value={courseLevel}
                      onChange={(e) => setCourseLevel(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                  </div>
                  <div className="md:col-span-3 space-y-1.5">
                    <label htmlFor="c-dur" className="block text-xs text-[#9BA3BE]">Duración</label>
                    <input
                      id="c-dur"
                      type="text"
                      required
                      maxLength={48}
                      value={courseDuration}
                      onChange={(e) => setCourseDuration(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-1.5">
                    <label htmlFor="c-hrs" className="block text-xs text-[#9BA3BE]">Horas</label>
                    <input
                      id="c-hrs"
                      type="number"
                      min={1}
                      max={600}
                      value={courseHours}
                      onChange={(e) => setCourseHours(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border font-mono-tabular"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-1.5">
                    <label htmlFor="c-mod" className="block text-xs text-[#9BA3BE]">Modalidad</label>
                    <select
                      id="c-mod"
                      value={courseModality}
                      onChange={(e) => setCourseModality(e.target.value as Modality)}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    >
                      {MODALITIES.map((m) => (
                        <option key={m} value={m} className="bg-[#090B14]">{m}</option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-2 space-y-1.5">
                    <label htmlFor="c-pub" className="block text-xs text-[#9BA3BE]">Estado</label>
                    <select
                      id="c-pub"
                      value={coursePubStatus}
                      onChange={(e) =>
                        setCoursePubStatus(e.target.value as 'draft' | 'published' | 'archived')
                      }
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    >
                      <option value="draft" className="bg-[#090B14]">Borrador</option>
                      <option value="published" className="bg-[#090B14]">Publicado</option>
                      <option value="archived" className="bg-[#090B14]">Archivado</option>
                    </select>
                  </div>
                  <div className="md:col-span-6 space-y-1.5">
                    <label htmlFor="c-sum" className="block text-xs text-[#9BA3BE]">Resumen *</label>
                    <input
                      id="c-sum"
                      type="text"
                      required
                      maxLength={320}
                      value={courseSummary}
                      onChange={(e) => setCourseSummary(e.target.value)}
                      placeholder="Resumen conciso de 1-2 líneas..."
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                  </div>
                  <div className="md:col-span-6 space-y-1.5">
                    <label htmlFor="c-desc" className="block text-xs text-[#9BA3BE]">Descripción académica *</label>
                    <input
                      id="c-desc"
                      type="text"
                      required
                      maxLength={1200}
                      value={courseDesc}
                      onChange={(e) => setCourseDesc(e.target.value)}
                      placeholder="Enfoque práctico y alcance del curso..."
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={busyId === 'create-course'}
                  className="px-5 py-2.5 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] text-sm font-medium text-[#F4F5FA] cursor-pointer disabled:opacity-50"
                >
                  {busyId === 'create-course' ? 'Guardando...' : 'Guardar curso'}
                </button>
              </form>

              <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                <div className="p-5 border-b border-[rgba(244,245,250,0.09)] flex justify-between items-center">
                  <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                    Cursos gestionados en Firestore ({managedCourses.length})
                  </h3>
                  <span className="font-mono-tabular text-xs text-[#C4CAD4]">
                    + {COURSES.length} programas oficiales AULEVORA activos ($250 MXN)
                  </span>
                </div>
                {managedCourses.length === 0 ? (
                  <div className="p-6 text-sm text-[#9BA3BE]">
                    No has creado cursos adicionales en Firestore todavía. Los {COURSES.length} programas activos ($250 MXN) permanecen publicados en el catálogo y los 35 programas anteriores se conservan en archivo histórico.
                  </div>
                ) : (
                  <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                    {managedCourses.map((mc) => (
                      <div key={mc.id} className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <p className="font-mono-tabular text-xs text-[#00E5FF]">
                            {mc.code} · {mc.level} · {mc.durationLabel}
                          </p>
                          <p className="text-sm font-medium text-[#F4F5FA]">{mc.title}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono-tabular text-xs uppercase text-[#9BA3BE]">
                            {mc.publicationStatus}
                          </span>
                          {mc.publicationStatus !== 'published' && (
                            <button
                              type="button"
                              disabled={busyId === mc.id}
                              onClick={() => void handleToggleCourseStatus(mc, 'published')}
                              className="px-2.5 py-1 rounded bg-[#090B14] text-xs text-[#00E5FF] hairline-border cursor-pointer"
                            >
                              Publicar
                            </button>
                          )}
                          {mc.publicationStatus === 'published' && (
                            <button
                              type="button"
                              disabled={busyId === mc.id}
                              onClick={() => void handleToggleCourseStatus(mc, 'draft')}
                              className="px-2.5 py-1 rounded bg-[#090B14] text-xs text-[#9BA3BE] hairline-border cursor-pointer"
                            >
                              Borrador
                            </button>
                          )}
                          {mc.publicationStatus !== 'archived' && (
                            <button
                              type="button"
                              disabled={busyId === mc.id}
                              onClick={() => void handleToggleCourseStatus(mc, 'archived')}
                              className="px-2.5 py-1 rounded bg-[#090B14] text-xs text-[#9BA3BE] hairline-border cursor-pointer"
                            >
                              Archivar
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          ) : activeTab === 'workshops' ? (
            <div className="space-y-6">
              <form
                onSubmit={handleCreateWorkshop}
                className="bg-[#101426] hairline-border rounded-xl p-6 space-y-4"
              >
                <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                  Archivo interno de talleres AULEVORA (inactivos en catálogo público)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-3 space-y-1.5">
                    <label htmlFor="ws-code" className="block text-xs text-[#9BA3BE]">Código *</label>
                    <input
                      id="ws-code"
                      type="text"
                      required
                      maxLength={32}
                      value={wsCode}
                      onChange={(e) => setWsCode(e.target.value)}
                      placeholder="AU-WS-09"
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border font-mono-tabular"
                    />
                  </div>
                  <div className="md:col-span-5 space-y-1.5">
                    <label htmlFor="ws-title" className="block text-xs text-[#9BA3BE]">Título *</label>
                    <input
                      id="ws-title"
                      type="text"
                      required
                      maxLength={140}
                      value={wsTitle}
                      onChange={(e) => setWsTitle(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                  </div>
                  <div className="md:col-span-4 space-y-1.5">
                    <label htmlFor="ws-school" className="block text-xs text-[#9BA3BE]">Escuela</label>
                    <select
                      id="ws-school"
                      value={wsSchool}
                      onChange={(e) => setWsSchool(e.target.value as SchoolId)}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    >
                      {SCHOOLS.map((s) => (
                        <option key={s.id} value={s.id} className="bg-[#090B14]">{s.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-3 space-y-1.5">
                    <label htmlFor="ws-fmt" className="block text-xs text-[#9BA3BE]">Formato</label>
                    <select
                      id="ws-fmt"
                      value={wsFormat}
                      onChange={(e) => setWsFormat(e.target.value as WorkshopFormat)}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    >
                      {WORKSHOP_FORMATS.map((f) => (
                        <option key={f} value={f} className="bg-[#090B14]">{f}</option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-3 space-y-1.5">
                    <label htmlFor="ws-sched" className="block text-xs text-[#9BA3BE]">Horario</label>
                    <input
                      id="ws-sched"
                      type="text"
                      required
                      maxLength={80}
                      value={wsSchedule}
                      onChange={(e) => setWsSchedule(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-1.5">
                    <label htmlFor="ws-dur" className="block text-xs text-[#9BA3BE]">Duración</label>
                    <input
                      id="ws-dur"
                      type="text"
                      required
                      maxLength={48}
                      value={wsDuration}
                      onChange={(e) => setWsDuration(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-1.5">
                    <label htmlFor="ws-mod" className="block text-xs text-[#9BA3BE]">Modalidad</label>
                    <select
                      id="ws-mod"
                      value={wsModality}
                      onChange={(e) =>
                        setWsModality(
                          e.target.value as 'Online en vivo' | 'Híbrido' | 'Streaming interactivo'
                        )
                      }
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    >
                      <option value="Online en vivo" className="bg-[#090B14]">Online en vivo</option>
                      <option value="Híbrido" className="bg-[#090B14]">Híbrido</option>
                      <option value="Streaming interactivo" className="bg-[#090B14]">Streaming interactivo</option>
                    </select>
                  </div>
                  <div className="md:col-span-2 space-y-1.5">
                    <label htmlFor="ws-pub" className="block text-xs text-[#9BA3BE]">Estado</label>
                    <select
                      id="ws-pub"
                      value={wsPubStatus}
                      onChange={(e) =>
                        setWsPubStatus(e.target.value as 'draft' | 'published' | 'archived')
                      }
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    >
                      <option value="draft" className="bg-[#090B14]">Borrador</option>
                      <option value="published" className="bg-[#090B14]">Publicado</option>
                      <option value="archived" className="bg-[#090B14]">Archivado</option>
                    </select>
                  </div>
                  <div className="md:col-span-12 space-y-1.5">
                    <label htmlFor="ws-desc" className="block text-xs text-[#9BA3BE]">Descripción *</label>
                    <input
                      id="ws-desc"
                      type="text"
                      required
                      maxLength={1000}
                      value={wsDesc}
                      onChange={(e) => setWsDesc(e.target.value)}
                      placeholder="Objetivos prácticos y dinámica de la sesión..."
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={busyId === 'create-ws'}
                  className="px-5 py-2.5 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] text-sm font-medium text-[#F4F5FA] cursor-pointer disabled:opacity-50"
                >
                  {busyId === 'create-ws' ? 'Guardando...' : 'Guardar taller'}
                </button>
              </form>

              <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                <div className="p-5 border-b border-[rgba(244,245,250,0.09)] flex justify-between items-center">
                  <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                    Talleres gestionados ({managedWorkshops.length})
                  </h3>
                  <span className="font-mono-tabular text-xs text-[#C4CAD4]">
                    + {WORKSHOPS.length} registros históricos en archivo
                  </span>
                </div>
                {managedWorkshops.length === 0 ? (
                  <div className="p-6 text-sm text-[#9BA3BE]">Sin talleres adicionales creados aún.</div>
                ) : (
                  <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                    {managedWorkshops.map((w) => (
                      <div key={w.id} className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <p className="font-mono-tabular text-xs text-[#00E5FF]">
                            {w.code} · {w.format} · {w.durationLabel}
                          </p>
                          <p className="text-sm font-medium text-[#F4F5FA]">{w.title}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono-tabular text-xs uppercase text-[#9BA3BE]">
                            {w.publicationStatus}
                          </span>
                          <button
                            type="button"
                            disabled={busyId === w.id}
                            onClick={() =>
                              void handleToggleWorkshopStatus(
                                w,
                                w.publicationStatus === 'published' ? 'draft' : 'published'
                              )
                            }
                            className="px-2.5 py-1 rounded bg-[#090B14] text-xs text-[#00E5FF] hairline-border cursor-pointer"
                          >
                            {w.publicationStatus === 'published' ? 'Pasar a borrador' : 'Publicar'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                  <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
                    <h3 className="font-display text-sm font-semibold text-[#F4F5FA]">
                      Pre-registros de talleres ({workshopRegs.length})
                    </h3>
                  </div>
                  {workshopRegs.length === 0 ? (
                    <div className="p-6 text-xs text-[#9BA3BE]">Sin pre-registros aún.</div>
                  ) : (
                    <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                      {workshopRegs.map((w) => (
                        <div key={w.id} className="p-4 space-y-0.5">
                          <p className="text-xs font-medium text-[#F4F5FA]">{w.workshopTitle}</p>
                          <p className="text-[11px] text-[#9BA3BE]">
                            {w.fullName} · {w.email} · {formatDate(w.createdAt)}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
                <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                  <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
                    <h3 className="font-display text-sm font-semibold text-[#F4F5FA]">
                      Consultas institucionales ({inquiries.length})
                    </h3>
                  </div>
                  {inquiries.length === 0 ? (
                    <div className="p-6 text-xs text-[#9BA3BE]">Sin consultas recibidas aún.</div>
                  ) : (
                    <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                      {inquiries.map((inq) => (
                        <div key={inq.id} className="p-4 space-y-1">
                          <p className="font-mono-tabular text-[11px] text-[#00E5FF]">{inq.topic}</p>
                          <p className="text-xs text-[#F4F5FA]">{inq.message}</p>
                          <p className="text-[11px] text-[#9BA3BE]">{inq.fullName} · {inq.email}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            </div>
          ) : activeTab === 'assessments' ? (
            <div className="space-y-6">
              <form
                onSubmit={handleCreateAssessment}
                className="bg-[#101426] hairline-border rounded-xl p-6 space-y-4"
              >
                <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                  Crear evaluación académica en cualquier curso
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-5 space-y-1.5">
                    <label htmlFor="ass-c" className="block text-xs text-[#9BA3BE]">Curso</label>
                    <select
                      id="ass-c"
                      value={assCourseId}
                      onChange={(e) => setAssCourseId(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    >
                      {COURSES.map((c) => (
                        <option key={c.id} value={c.id} className="bg-[#090B14]">
                          {c.code} — {c.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-4 space-y-1.5">
                    <label htmlFor="ass-t" className="block text-xs text-[#9BA3BE]">Título *</label>
                    <input
                      id="ass-t"
                      type="text"
                      required
                      maxLength={140}
                      value={assTitle}
                      onChange={(e) => setAssTitle(e.target.value)}
                      placeholder="Ej. Cuestionario de práctica Módulo 2"
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                  </div>
                  <div className="md:col-span-3 space-y-1.5">
                    <label htmlFor="ass-type" className="block text-xs text-[#9BA3BE]">Tipo</label>
                    <select
                      id="ass-type"
                      value={assType}
                      onChange={(e) => setAssType(e.target.value as AssessmentType)}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    >
                      {ASSESSMENT_TYPES.map((t) => (
                        <option key={t} value={t} className="bg-[#090B14]">{t}</option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-2 space-y-1.5">
                    <label htmlFor="ass-max" className="block text-xs text-[#9BA3BE]">Puntaje máx.</label>
                    <input
                      id="ass-max"
                      type="number"
                      min={1}
                      max={1000}
                      value={assMaxScore}
                      onChange={(e) => setAssMaxScore(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border font-mono-tabular"
                    />
                  </div>
                  <div className="md:col-span-3 space-y-1.5">
                    <label htmlFor="ass-due" className="block text-xs text-[#9BA3BE]">Entrega</label>
                    <input
                      id="ass-due"
                      type="text"
                      required
                      maxLength={48}
                      value={assDueDate}
                      onChange={(e) => setAssDueDate(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-1.5">
                    <label htmlFor="ass-st" className="block text-xs text-[#9BA3BE]">Estado</label>
                    <select
                      id="ass-st"
                      value={assStatus}
                      onChange={(e) => setAssStatus(e.target.value as 'draft' | 'published')}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    >
                      <option value="published" className="bg-[#090B14]">Publicada</option>
                      <option value="draft" className="bg-[#090B14]">Borrador</option>
                    </select>
                  </div>
                  <div className="md:col-span-5 space-y-1.5">
                    <label htmlFor="ass-ins" className="block text-xs text-[#9BA3BE]">Instrucciones *</label>
                    <input
                      id="ass-ins"
                      type="text"
                      required
                      maxLength={1500}
                      value={assInstructions}
                      onChange={(e) => setAssInstructions(e.target.value)}
                      placeholder="Criterios de entrega y evaluación..."
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={busyId === 'create-ass'}
                  className="px-5 py-2.5 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] text-sm font-medium text-[#F4F5FA] cursor-pointer disabled:opacity-50"
                >
                  {busyId === 'create-ass' ? 'Guardando...' : 'Guardar evaluación'}
                </button>
              </form>

              <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
                  <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                    Evaluaciones registradas en la plataforma ({allAssessments.length})
                  </h3>
                </div>
                {allAssessments.length === 0 ? (
                  <div className="p-8 text-sm text-[#9BA3BE]">Sin evaluaciones registradas aún.</div>
                ) : (
                  <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                    {allAssessments.map((a) => (
                      <div key={`${a.courseId}-${a.id}`} className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <p className="font-mono-tabular text-[11px] text-[#00E5FF]">
                            {a.courseTitle || a.courseId} · {a.assessmentType} · Máx {a.maxScore} pts
                          </p>
                          <p className="text-sm font-medium text-[#F4F5FA]">{a.title}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={busyId === a.id}
                            onClick={() => void handleToggleAssessment(a)}
                            className="px-2.5 py-1 rounded bg-[#090B14] text-xs text-[#F4F5FA] hairline-border cursor-pointer"
                          >
                            {a.status === 'published' ? 'Pasar a borrador' : 'Publicar'}
                          </button>
                          <button
                            type="button"
                            disabled={busyId === a.id}
                            onClick={() => void handleDeleteAssessment(a)}
                            className="p-1.5 text-[#9BA3BE] hover:text-[#FF8A8A] cursor-pointer"
                            aria-label={`Eliminar ${a.title}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          ) : activeTab === 'resources' ? (
            <div className="space-y-6">
              <form
                onSubmit={handleCreateResource}
                className="bg-[#101426] hairline-border rounded-xl p-6 space-y-4"
              >
                <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                  Publicar recurso educativo en cualquier curso
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-5 space-y-1.5">
                    <label htmlFor="res-c" className="block text-xs text-[#9BA3BE]">Curso</label>
                    <select
                      id="res-c"
                      value={resCourseId}
                      onChange={(e) => setResCourseId(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    >
                      {COURSES.map((c) => (
                        <option key={c.id} value={c.id} className="bg-[#090B14]">
                          {c.code} — {c.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-3 space-y-1.5">
                    <label htmlFor="res-type" className="block text-xs text-[#9BA3BE]">Tipo</label>
                    <select
                      id="res-type"
                      value={resType}
                      onChange={(e) => setResType(e.target.value as FacultyResourceType)}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    >
                      {RESOURCE_TYPES.map((t) => (
                        <option key={t} value={t} className="bg-[#090B14]">{t}</option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-4 space-y-1.5">
                    <label htmlFor="res-t" className="block text-xs text-[#9BA3BE]">Título *</label>
                    <input
                      id="res-t"
                      type="text"
                      required
                      maxLength={140}
                      value={resTitle}
                      onChange={(e) => setResTitle(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                  </div>
                  <div className="md:col-span-5 space-y-1.5">
                    <label htmlFor="res-url" className="block text-xs text-[#9BA3BE]">
                      Enlace externo HTTPS (opcional)
                    </label>
                    <input
                      id="res-url"
                      type="url"
                      maxLength={500}
                      value={resUrl}
                      onChange={(e) => setResUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                  </div>
                  <div className="md:col-span-7 space-y-1.5">
                    <label htmlFor="res-sum" className="block text-xs text-[#9BA3BE]">
                      Contenido / Indicaciones *
                    </label>
                    <input
                      id="res-sum"
                      type="text"
                      required
                      maxLength={1200}
                      value={resSummary}
                      onChange={(e) => setResSummary(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={busyId === 'create-res'}
                  className="px-5 py-2.5 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] text-sm font-medium text-[#F4F5FA] cursor-pointer disabled:opacity-50"
                >
                  {busyId === 'create-res' ? 'Publicando...' : 'Publicar recurso'}
                </button>
              </form>

              <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
                  <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                    Recursos publicados en la plataforma ({allResources.length})
                  </h3>
                </div>
                {allResources.length === 0 ? (
                  <div className="p-8 text-sm text-[#9BA3BE]">Sin recursos publicados aún.</div>
                ) : (
                  <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                    {allResources.map((r) => (
                      <div key={`${r.courseId}-${r.id}`} className="p-4 sm:px-6 flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <p className="font-mono-tabular text-[11px] text-[#00E5FF]">
                            {r.courseTitle || r.courseId} · {r.resourceType} · {r.instructorName}
                          </p>
                          <p className="text-sm font-medium text-[#F4F5FA]">{r.title}</p>
                          <p className="text-xs text-[#9BA3BE]">{r.summary}</p>
                          {r.resourceUrl && r.resourceUrl.startsWith('https://') && (
                            <a
                              href={r.resourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs text-[#00E5FF] hover:underline"
                            >
                              Abrir enlace del recurso
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                        <button
                          type="button"
                          disabled={busyId === r.id}
                          onClick={() => void handleDeleteResource(r)}
                          className="p-1.5 text-[#9BA3BE] hover:text-[#FF8A8A] cursor-pointer shrink-0"
                          aria-label={`Eliminar ${r.title}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          ) : activeTab === 'sales' ? (
            <AdminSalesTab
              salesRequests={salesRequests}
              paymentLinks={paymentLinks}
              users={users}
              allAuthorizations={allAuthorizations}
              onReload={loadData}
              onFeedback={(msg) => {
                setErrorMsg(null);
                setFeedbackMsg(msg);
              }}
              onError={(msg) => {
                setFeedbackMsg(null);
                setErrorMsg(msg);
              }}
            />
          ) : activeTab === 'payment_links' ? (
            <AdminPaymentLinksTab
              paymentLinks={paymentLinks}
              transferInstructions={transferInstructions}
              onReload={loadData}
              onFeedback={(msg) => {
                setErrorMsg(null);
                setFeedbackMsg(msg);
              }}
              onError={(msg) => {
                setFeedbackMsg(null);
                setErrorMsg(msg);
              }}
            />
          ) : activeTab === 'academic_progress' ? (
            <AdminAcademicProgressTab
              onFeedback={(msg) => {
                setErrorMsg(null);
                setFeedbackMsg(msg);
              }}
              onError={(msg) => {
                setFeedbackMsg(null);
                setErrorMsg(msg);
              }}
            />
          ) : activeTab === 'academic_docs' ? (
            <AdminAcademicDocsTab />
          ) : activeTab === 'backup' ? (
            <AdminBackupTab
              users={users}
              salesRequests={salesRequests}
              paymentLinks={paymentLinks}
              transferInstructions={transferInstructions}
              enrollments={enrollments}
              assignments={assignments}
              workshopRegs={workshopRegs}
              inquiries={inquiries}
              managedCourses={managedCourses}
              managedWorkshops={managedWorkshops}
              allAuthorizations={allAuthorizations}
              allAssessments={allAssessments}
              allResources={allResources}
              memberships={memberships}
              payments={payments}
              certificates={certificates}
            />
          ) : (
            <AdminFinanceTabs
              activeSection={activeTab}
              students={students}
              managedCourses={managedCourses}
              memberships={memberships}
              payments={payments}
              certificates={certificates}
              onReload={loadData}
              onFeedback={(msg) => {
                setErrorMsg(null);
                setFeedbackMsg(msg);
              }}
              onError={(msg) => {
                setFeedbackMsg(null);
                setErrorMsg(msg);
              }}
            />
          )}
          </div>
        </div>
      </div>
    </div>
  );
}
