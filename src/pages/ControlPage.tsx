import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Eye,
  Loader2,
  Lock,
  LogOut,
  MailPlus,
  RefreshCw,
  Scale,
  ScrollText,
  Search,
  Shield,
  Sliders,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { COURSES, SCHOOLS } from '../data/academyData';
import { PortalPreviewPanel } from '../components/PortalPreviewPanel';
import { ControlLegalModule } from '../components/ControlLegalModule';
import { NexusLoader } from '../components/MotionPrimitives';
import { useAuth } from '../context/AuthContext';
import {
  getPlatformSettings,
  listAllEnrollments,
  listAllInstructorAssignments,
  listAllUsers,
  listAuditLogs,
} from '../services/firebase';
import {
  listAllAssessmentsGroup,
  listAllCertificates,
  listAllCourseAuthorizationsGroup,
  listAllGradesGroup,
  listAllLiveSessionsGroup,
  listAllPayments,
  listAllResourcesGroup,
  listInstructorInvitations,
  listManagedCourses,
} from '../services/lmsFirebase';
import {
  createInstructorInvitationApi,
  manageInstructorAssignmentApi,
  updateInstructorInvitationApi,
  updatePlatformSettingsApi,
  updateUserRoleApi,
} from '../services/rbacService';
import type {
  AuditActionType,
  AuditLogRecord,
  CertificateRecord,
  CourseAssessmentRecord,
  CourseAuthorizationRecord,
  CourseGradeRecord,
  CourseLiveSessionRecord,
  EnrollmentRecord,
  FacultyResourceRecord,
  InstructorAssignmentRecord,
  InstructorInvitationRecord,
  ManagedCourseRecord,
  PageRoute,
  PaymentRecord,
  PlatformSettingsRecord,
  UserProfileRecord,
  UserRole,
} from '../types/academy';

interface ControlPageProps {
  onNavigate: (route: PageRoute) => void;
}

type ControlTab = 'overview' | 'instructors' | 'roles' | 'legal' | 'preview' | 'settings' | 'audit';

const AUDIT_ACTION_LABELS: Record<AuditActionType, string> = {
  ROLE_UPDATED: 'Cambio de rol / estado',
  INSTRUCTOR_INVITED: 'Invitación docente',
  INSTRUCTOR_INVITE_REVOKED: 'Invitación actualizada',
  ENROLLMENT_APPROVED: 'Admisión aprobada',
  ENROLLMENT_REJECTED: 'Admisión rechazada',
  INSTRUCTOR_ASSIGNED: 'Docente asignado',
  INSTRUCTOR_REVOKED: 'Asignación revocada',
  COURSE_AUTHORIZED: 'Curso autorizado',
  COURSE_REVOKED: 'Curso revocado',
  COURSE_MANAGED: 'Curso gestionado',
  WORKSHOP_MANAGED: 'Taller gestionado',
  MEMBERSHIP_MANAGED: 'Membresía gestionada',
  PAYMENT_RECORDED: 'Pago registrado',
  CERTIFICATE_ISSUED: 'Certificado gestionado',
  SETTINGS_UPDATED: 'Configuración actualizada',
  LEGAL_DRAFT_SAVED: 'Borrador legal guardado',
  LEGAL_PUBLISHED: 'Documento legal publicado',
  LEGAL_ENTITY_UPDATED: 'Datos legales actualizados',
  PRIVACY_REQUEST_UPDATED: 'Solicitud ARCO actualizada',
  PAYMENT_LINK_SAVED: 'Enlace de pago guardado',
  PAYMENT_LINK_DELETED: 'Enlace de pago eliminado',
  TRANSFER_SETTINGS_UPDATED: 'Instrucciones de transferencia actualizadas',
  SALES_REQUEST_CREATED: 'Solicitud de venta registrada',
  SALES_PAYMENT_UPDATED: 'Estado de pago actualizado (MXN)',
  SALES_ACCESS_GRANTED: 'Acceso a curso concedido',
  SALES_ACCESS_REVOKED: 'Acceso a curso revocado',
};

function formatDateTime(date: Date | null | undefined): string {
  if (!date) return '—';
  return new Intl.DateTimeFormat('es-ES', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(date);
}

function monthKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

function monthLabel(key: string): string {
  const [y, m] = key.split('-').map(Number);
  if (!y || !m) return key;
  return new Intl.DateTimeFormat('es-ES', { month: 'short', year: '2-digit' }).format(
    new Date(y, m - 1, 1)
  );
}

const CHART_TOOLTIP_STYLE = {
  backgroundColor: 'rgba(9, 11, 20, 0.96)',
  border: '1px solid rgba(0, 229, 255, 0.25)',
  borderRadius: '12px',
  color: '#F4F5FA',
  fontSize: '12px',
  boxShadow: '0 14px 36px rgba(0, 0, 0, 0.5)',
};

export function ControlPage({ onNavigate }: ControlPageProps) {
  const { rbacSession, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState<ControlTab>('overview');

  // Real Firestore datasets
  const [users, setUsers] = useState<UserProfileRecord[]>([]);
  const [enrollments, setEnrollments] = useState<EnrollmentRecord[]>([]);
  const [assignments, setAssignments] = useState<InstructorAssignmentRecord[]>([]);
  const [invitations, setInvitations] = useState<InstructorInvitationRecord[]>([]);
  const [managedCourses, setManagedCourses] = useState<ManagedCourseRecord[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);
  const [authorizations, setAuthorizations] = useState<CourseAuthorizationRecord[]>([]);
  const [assessments, setAssessments] = useState<CourseAssessmentRecord[]>([]);
  const [grades, setGrades] = useState<CourseGradeRecord[]>([]);
  const [resources, setResources] = useState<FacultyResourceRecord[]>([]);
  const [liveSessions, setLiveSessions] = useState<CourseLiveSessionRecord[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogRecord[]>([]);
  const [settings, setSettings] = useState<PlatformSettingsRecord | null>(null);

  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  // Instructor invitation & quick assignment state
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteFullName, setInviteFullName] = useState('');
  const [inviteSpecialty, setInviteSpecialty] = useState('');
  const [inviteNotes, setInviteNotes] = useState('');
  const [submittingInvite, setSubmittingInvite] = useState(false);
  const [quickAssignInstructorUid, setQuickAssignInstructorUid] = useState('');
  const [quickAssignCourseId, setQuickAssignCourseId] = useState(COURSES[0].id);
  const [busyActionId, setBusyActionId] = useState<string | null>(null);

  // Role filter & action state
  const [userSearch, setUserSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | UserRole>('all');
  const [updatingUid, setUpdatingUid] = useState<string | null>(null);

  // Settings form state
  const [admissionsOpen, setAdmissionsOpen] = useState(true);
  const [facultyPublishingEnabled, setFacultyPublishingEnabled] = useState(true);
  const [governanceNotice, setGovernanceNotice] = useState('');
  const [savingSettings, setSavingSettings] = useState(false);

  // Audit filter state
  const [auditSearch, setAuditSearch] = useState('');
  const [auditActionFilter, setAuditActionFilter] = useState<'all' | AuditActionType>('all');

  const loadData = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const results = await Promise.allSettled([
        listAllUsers(),
        listAllEnrollments(),
        listAllInstructorAssignments(),
        listInstructorInvitations(),
        listManagedCourses(),
        listAllPayments(),
        listAllCertificates(),
        listAllCourseAuthorizationsGroup(),
        listAllAssessmentsGroup(),
        listAllGradesGroup(),
        listAllResourcesGroup(),
        listAllLiveSessionsGroup(),
        listAuditLogs(),
        getPlatformSettings(),
      ]);

      const [
        usersRes,
        enrollmentsRes,
        assignmentsRes,
        invitationsRes,
        managedCoursesRes,
        paymentsRes,
        certificatesRes,
        authorizationsRes,
        assessmentsRes,
        gradesRes,
        resourcesRes,
        liveSessionsRes,
        logsRes,
        settingsRes,
      ] = results;

      const failedSections: string[] = [];

      if (usersRes.status === 'fulfilled') setUsers(usersRes.value);
      else failedSections.push('usuarios');

      if (enrollmentsRes.status === 'fulfilled') setEnrollments(enrollmentsRes.value);
      else failedSections.push('inscripciones');

      if (assignmentsRes.status === 'fulfilled') setAssignments(assignmentsRes.value);
      else failedSections.push('asignaciones');

      if (invitationsRes.status === 'fulfilled') setInvitations(invitationsRes.value);
      else failedSections.push('invitaciones');

      if (managedCoursesRes.status === 'fulfilled') setManagedCourses(managedCoursesRes.value);
      else failedSections.push('cursos');

      if (paymentsRes.status === 'fulfilled') setPayments(paymentsRes.value);
      else failedSections.push('pagos');

      if (certificatesRes.status === 'fulfilled') setCertificates(certificatesRes.value);
      else failedSections.push('constancias');

      if (authorizationsRes.status === 'fulfilled') setAuthorizations(authorizationsRes.value);
      else failedSections.push('autorizaciones');

      if (assessmentsRes.status === 'fulfilled') setAssessments(assessmentsRes.value);
      else failedSections.push('evaluaciones');

      if (gradesRes.status === 'fulfilled') setGrades(gradesRes.value);
      else failedSections.push('calificaciones');

      if (resourcesRes.status === 'fulfilled') setResources(resourcesRes.value);
      else failedSections.push('recursos');

      if (liveSessionsRes.status === 'fulfilled') setLiveSessions(liveSessionsRes.value);
      else failedSections.push('sesiones');

      if (logsRes.status === 'fulfilled') setAuditLogs(logsRes.value);
      else failedSections.push('auditoría');

      if (settingsRes.status === 'fulfilled') {
        const settingsData = settingsRes.value;
        setSettings(settingsData);
        setAdmissionsOpen(settingsData.admissionsOpen);
        setFacultyPublishingEnabled(settingsData.facultyPublishingEnabled);
        setGovernanceNotice(settingsData.governanceNotice);
      } else {
        failedSections.push('configuración');
      }

      if (failedSections.length > 0) {
        setErrorMsg(
          `Algunos indicadores no respondieron desde Cloud Firestore (${failedSections.join(', ')}). El resto del tablero se cargó correctamente.`
        );
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const activeInstructors = useMemo(
    () => users.filter((u) => u.role === 'INSTRUCTOR' && u.status === 'active'),
    [users]
  );

  const allInstructors = useMemo(
    () => users.filter((u) => u.role === 'INSTRUCTOR'),
    [users]
  );

  useEffect(() => {
    if (!quickAssignInstructorUid && activeInstructors.length > 0) {
      setQuickAssignInstructorUid(activeInstructors[0].uid);
    }
  }, [activeInstructors, quickAssignInstructorUid]);

  // =========================================================================
  // 9 REAL FIREBASE KPIs (Zero Fabricated Numbers)
  // =========================================================================
  const metrics = useMemo(() => {
    const totalStudents = users.filter((u) => u.role === 'STUDENT').length;
    const totalInstructors = users.filter((u) => u.role === 'INSTRUCTOR').length;
    const totalCourses = COURSES.length + managedCourses.length;
    const publishedBaseCourses = COURSES.filter(
      (c) => c.publicationStatus === 'Publicado — Catálogo Inicial'
    ).length;
    const publishedManagedCourses = managedCourses.filter(
      (c) => c.publicationStatus === 'published'
    ).length;
    const publishedCourses = publishedBaseCourses + publishedManagedCourses;
    const pendingEnrollments = enrollments.filter((e) => e.status === 'recibida').length;
    const confirmedEnrollments = enrollments.filter((e) => e.status === 'aprobada').length;
    const realRevenueUsd = payments
      .filter((p) => p.status === 'confirmed')
      .reduce((acc, p) => acc + (Number.isFinite(p.amountUsd) ? p.amountUsd : 0), 0);

    const activeCourseIds = new Set<string>();
    authorizations
      .filter((a) => a.status === 'active')
      .forEach((a) => activeCourseIds.add(a.courseId));
    assignments
      .filter((a) => a.status === 'active')
      .forEach((a) => activeCourseIds.add(a.courseId));
    const activeCourses = activeCourseIds.size;

    const activeAuthCount = authorizations.filter((a) => a.status === 'active').length;
    const issuedCerts = certificates.filter((c) => c.status === 'issued').length;
    const completionRate =
      activeAuthCount > 0 ? Math.min(100, Math.round((issuedCerts / activeAuthCount) * 100)) : 0;

    return {
      totalStudents,
      totalInstructors,
      totalCourses,
      publishedCourses,
      pendingEnrollments,
      confirmedEnrollments,
      realRevenueUsd,
      activeCourses,
      completionRate,
      issuedCerts,
      activeAuthCount,
    };
  }, [users, managedCourses, enrollments, payments, authorizations, assignments, certificates]);

  // =========================================================================
  // 5 REAL FIREBASE CHARTS DATA
  // =========================================================================
  const studentsByMonthData = useMemo(() => {
    const counts = new Map<string, number>();
    users
      .filter((u) => u.role === 'STUDENT' && u.createdAt)
      .forEach((u) => {
        const key = monthKey(u.createdAt!);
        counts.set(key, (counts.get(key) ?? 0) + 1);
      });
    return Array.from(counts.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, count]) => ({ mes: monthLabel(k), estudiantes: count }));
  }, [users]);

  const enrollmentsBySchoolData = useMemo(() => {
    const counts = new Map<string, number>();
    SCHOOLS.forEach((s) => counts.set(s.id, 0));
    enrollments.forEach((e) => {
      counts.set(e.schoolId, (counts.get(e.schoolId) ?? 0) + 1);
    });
    return SCHOOLS.map((s) => ({
      escuela: s.shortName.replace(/^(AULEVORA|NEXUS)\s+/, ''),
      inscripciones: counts.get(s.id) ?? 0,
    }));
  }, [enrollments]);

  const studentsByCourseData = useMemo(() => {
    const counts = new Map<string, { label: string; estudiantes: number }>();
    authorizations
      .filter((a) => a.status === 'active')
      .forEach((a) => {
        const current = counts.get(a.courseId);
        if (current) {
          current.estudiantes += 1;
        } else {
          counts.set(a.courseId, {
            label: a.courseCode || a.courseTitle.slice(0, 14),
            estudiantes: 1,
          });
        }
      });
    return Array.from(counts.values())
      .sort((a, b) => b.estudiantes - a.estudiantes)
      .slice(0, 8);
  }, [authorizations]);

  const revenueByPeriodData = useMemo(() => {
    const sums = new Map<string, number>();
    payments
      .filter((p) => p.status === 'confirmed' && p.createdAt)
      .forEach((p) => {
        const key = monthKey(p.createdAt!);
        sums.set(key, Number(((sums.get(key) ?? 0) + p.amountUsd).toFixed(2)));
      });
    return Array.from(sums.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, total]) => ({ periodo: monthLabel(k), ingresos: total }));
  }, [payments]);

  const academicActivityData = useMemo(
    () => [
      { categoria: 'Registros', total: users.length },
      { categoria: 'Inscripciones', total: enrollments.length },
      { categoria: 'Recursos', total: resources.length },
      { categoria: 'Evaluaciones', total: assessments.length },
      { categoria: 'Calificaciones', total: grades.length },
      { categoria: 'LIVE', total: liveSessions.length },
    ],
    [users.length, enrollments.length, resources.length, assessments.length, grades.length, liveSessions.length]
  );

  // =========================================================================
  // RECENT ACTIVITY FEED (Real Firestore Timeline)
  // =========================================================================
  const recentActivity = useMemo(() => {
    type ActivityEvent = {
      id: string;
      category: 'Nuevo registro' | 'Nueva inscripción' | 'Curso publicado' | 'Evaluación calificada' | 'Pago confirmado';
      title: string;
      detail: string;
      date: Date | null;
      accent: string;
    };
    const items: ActivityEvent[] = [];

    users.forEach((u) => {
      items.push({
        id: `usr-${u.uid}`,
        category: 'Nuevo registro',
        title: u.displayName,
        detail: `${u.email} · Rol ${u.role}`,
        date: u.createdAt ?? null,
        accent: 'text-[#00E5FF]',
      });
    });

    enrollments.forEach((e) => {
      items.push({
        id: `enr-${e.id}`,
        category: 'Nueva inscripción',
        title: `${e.fullName} — ${e.programTitle}`,
        detail: `Estado: ${e.status} · ${e.modality}`,
        date: e.createdAt ?? null,
        accent: 'text-[#C83DFF]',
      });
    });

    managedCourses
      .filter((c) => c.publicationStatus === 'published')
      .forEach((c) => {
        items.push({
          id: `crs-${c.id}`,
          category: 'Curso publicado',
          title: `${c.code} — ${c.title}`,
          detail: `${c.level} · Publicado por ${c.createdBy}`,
          date: c.updatedAt ?? c.createdAt ?? null,
          accent: 'text-[#7653D6]',
        });
      });

    grades.forEach((g) => {
      items.push({
        id: `grd-${g.id}`,
        category: 'Evaluación calificada',
        title: `${g.studentName} · ${g.assessmentTitle}`,
        detail: `Puntaje ${g.score}/${g.maxScore} · Avance ${g.progressPercent}%`,
        date: g.updatedAt ?? g.createdAt ?? null,
        accent: 'text-[#00E5FF]',
      });
    });

    payments
      .filter((p) => p.status === 'confirmed')
      .forEach((p) => {
        items.push({
          id: `pay-${p.id}`,
          category: 'Pago confirmado',
          title: `${p.studentName} — $${p.amountUsd.toFixed(2)} USD`,
          detail: `${p.concept} · Ref. ${p.referenceCode}`,
          date: p.createdAt ?? null,
          accent: 'text-[#00E5FF]',
        });
      });

    return items
      .sort((a, b) => (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0))
      .slice(0, 15);
  }, [users, enrollments, managedCourses, grades, payments]);

  // =========================================================================
  // MUTATIONS (Protected Express Backend + Audit Logs)
  // =========================================================================
  const handleCreateInvitation = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setFeedbackMsg(null);
    if (!inviteEmail.trim() || !inviteFullName.trim() || !inviteSpecialty.trim()) {
      setErrorMsg('Completa correo, nombre completo y especialidad del docente.');
      return;
    }
    setSubmittingInvite(true);
    try {
      await createInstructorInvitationApi({
        email: inviteEmail.trim(),
        fullName: inviteFullName.trim(),
        specialty: inviteSpecialty.trim(),
        notes: inviteNotes.trim(),
      });
      setInviteEmail('');
      setInviteFullName('');
      setInviteSpecialty('');
      setInviteNotes('');
      setFeedbackMsg(
        'Invitación docente creada y registrada en auditoría. Cuando la persona inicie sesión con ese correo de Google verificado, podrá aceptar la invitación de forma atómica desde AULEVORA CAMPUS.'
      );
      await loadData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'No fue posible crear la invitación.');
    } finally {
      setSubmittingInvite(false);
    }
  };

  const handleToggleInvitation = async (inv: InstructorInvitationRecord) => {
    if (inv.status === 'accepted') return;
    setBusyActionId(inv.id);
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      const nextStatus = inv.status === 'pending' ? 'revoked' : 'pending';
      await updateInstructorInvitationApi(inv.id, nextStatus);
      setFeedbackMsg(
        nextStatus === 'revoked'
          ? `Invitación revocada para ${inv.email}.`
          : `Invitación reactivada para ${inv.email}.`
      );
      await loadData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error actualizando invitación.');
    } finally {
      setBusyActionId(null);
    }
  };

  const handleQuickAssignCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickAssignInstructorUid || !quickAssignCourseId) return;
    setBusyActionId('quick-assign');
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      await manageInstructorAssignmentApi({
        instructorUid: quickAssignInstructorUid,
        courseId: quickAssignCourseId,
        status: 'active',
      });
      setFeedbackMsg('Curso asignado al docente y registrado en bitácora.');
      await loadData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'No fue posible asignar el curso.');
    } finally {
      setBusyActionId(null);
    }
  };

  const handleUpdateUser = async (
    target: UserProfileRecord,
    nextRole: 'STUDENT' | 'INSTRUCTOR',
    nextStatus: 'active' | 'suspended'
  ) => {
    setUpdatingUid(target.uid);
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      await updateUserRoleApi({
        targetUid: target.uid,
        role: nextRole,
        status: nextStatus,
      });
      setFeedbackMsg(
        `Permisos actualizados para ${target.displayName}: ${nextRole} (${
          nextStatus === 'active' ? 'Activo' : 'Suspendido'
        }). Operación registrada en auditoría.`
      );
      await loadData();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'No fue posible actualizar los permisos del usuario.'
      );
    } finally {
      setUpdatingUid(null);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      await updatePlatformSettingsApi({
        admissionsOpen,
        facultyPublishingEnabled,
        governanceNotice,
      });
      setFeedbackMsg(
        'Controles de plataforma guardados y registrados en la bitácora de auditoría.'
      );
      await loadData();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'No fue posible guardar la configuración.'
      );
    } finally {
      setSavingSettings(false);
    }
  };

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    return users.filter((u) => {
      if (roleFilter !== 'all' && u.role !== roleFilter) return false;
      if (!q) return true;
      return (
        u.displayName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.uid.toLowerCase().includes(q)
      );
    });
  }, [users, userSearch, roleFilter]);

  const filteredLogs = useMemo(() => {
    const q = auditSearch.trim().toLowerCase();
    return auditLogs.filter((log) => {
      if (auditActionFilter !== 'all' && log.action !== auditActionFilter) return false;
      if (!q) return true;
      return (
        log.summary.toLowerCase().includes(q) ||
        log.actorEmail.toLowerCase().includes(q) ||
        log.targetId.toLowerCase().includes(q)
      );
    });
  }, [auditLogs, auditSearch, auditActionFilter]);

  const tabHeading: Record<ControlTab, string> = {
    overview: 'Owner Control Center — Analítica e indicadores reales',
    instructors: 'Gestión de docentes, invitaciones y actividad académica',
    roles: 'Directorio de cuentas y asignación de roles',
    legal: 'Legal & Compliance — Borradores, versiones y Derechos ARCO',
    preview: 'Portal Preview — Previsualización en modo solo lectura',
    settings: 'Controles institucionales de plataforma',
    audit: 'Bitácora inmutable de operaciones administrativas',
  };

  return (
    <div className="nexus-portal-control min-h-[calc(100vh-4rem)]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* 256px Sticky Sidebar Navigation */}
          <aside className="w-full lg:w-[256px] shrink-0 lg:sticky lg:top-24 nexus-surface rounded-2xl p-5 space-y-6">
            <div className="space-y-1.5 pb-4 border-b border-[rgba(244,245,250,0.09)]">
              <div className="flex items-center gap-2 text-[#00E5FF]">
                <Shield className="w-4 h-4" />
                <span className="font-mono-tabular text-[11px] uppercase tracking-wider">
                  SUPER_ADMIN
                </span>
              </div>
              <h1 className="font-display text-lg font-bold tracking-tight text-[#F4F5FA]">
                AULEVORA CONTROL
              </h1>
              <p className="text-xs text-[#9BA3BE] truncate">{rbacSession?.email}</p>
            </div>

            <nav aria-label="Navegación AULEVORA CONTROL" className="space-y-1">
              {[
                { id: 'overview' as ControlTab, label: 'Resumen Ejecutivo', icon: BarChart3 },
                { id: 'instructors' as ControlTab, label: 'Gestión de Docentes', icon: UserCheck },
                { id: 'roles' as ControlTab, label: 'Gobernanza y Roles', icon: Users },
                { id: 'legal' as ControlTab, label: 'Legal & Compliance', icon: Scale },
                { id: 'preview' as ControlTab, label: 'Portal Preview', icon: Eye },
                { id: 'settings' as ControlTab, label: 'Controles de Plataforma', icon: Sliders },
                { id: 'audit' as ControlTab, label: 'Bitácora de Auditoría', icon: ScrollText },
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
              <button
                type="button"
                onClick={() => onNavigate('coleccion')}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl nexus-btn-secondary text-xs font-semibold text-[#93C5FD] cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-[#60A5FA]" />
                  Probar los {COURSES.length} cursos
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#60A5FA]" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('admin')}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl nexus-btn-primary text-xs font-medium cursor-pointer"
              >
                <span>Abrir AULEVORA ADMIN</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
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

          {/* Main Workspace Canvas */}
          <div className="flex-1 min-w-0 w-full space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[rgba(244,245,250,0.09)]">
              <div className="space-y-1">
                <p className="font-mono-tabular text-xs text-[#00E5FF]">
                  Consola privada de gobierno · Exclusiva del propietario
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F4F5FA]">
                  {tabHeading[activeTab]}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => void loadData()}
                disabled={loading}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl nexus-btn-secondary text-xs cursor-pointer self-start sm:self-auto"
              >
                <RefreshCw className={`w-3.5 h-3.5 text-[#00E5FF] ${loading ? 'animate-spin' : ''}`} />
                Actualizar datos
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
                <NexusLoader label="Consultando indicadores reales de AULEVORA CONTROL desde Firebase..." />
              </div>
            ) : activeTab === 'overview' ? (
              <div className="space-y-6">
                {/* 9 Real Firebase Indicators */}
                <section aria-label="Indicadores principales de plataforma">
                  <div className="grid grid-cols-2 sm:grid-cols-3 nexus-surface rounded-2xl overflow-hidden">
                    {[
                      {
                        label: 'Total de estudiantes',
                        value: String(metrics.totalStudents),
                        accent: 'text-[#00E5FF]',
                      },
                      {
                        label: 'Total de docentes',
                        value: String(metrics.totalInstructors),
                        accent: 'text-[#C83DFF]',
                      },
                      {
                        label: 'Total de cursos',
                        value: String(metrics.totalCourses),
                        accent: 'text-[#F4F5FA]',
                      },
                      {
                        label: 'Cursos publicados',
                        value: String(metrics.publishedCourses),
                        accent: 'text-[#F4F5FA]',
                      },
                      {
                        label: 'Inscripciones pendientes',
                        value: String(metrics.pendingEnrollments),
                        accent: 'text-[#C83DFF]',
                      },
                      {
                        label: 'Inscripciones confirmadas',
                        value: String(metrics.confirmedEnrollments),
                        accent: 'text-[#00E5FF]',
                      },
                      {
                        label: 'Ingresos reales (USD)',
                        value: `$${metrics.realRevenueUsd.toLocaleString('en-US', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}`,
                        accent: 'text-[#00E5FF]',
                      },
                      {
                        label: 'Cursos activos',
                        value: String(metrics.activeCourses),
                        accent: 'text-[#F4F5FA]',
                      },
                      {
                        label: 'Tasa de finalización',
                        value: `${metrics.completionRate}%`,
                        accent: 'text-[#C83DFF]',
                      },
                    ].map((kpi) => (
                      <div
                        key={kpi.label}
                        className="p-5 sm:p-6 border-b border-r border-[rgba(244,245,250,0.08)] space-y-1.5 hover:bg-[rgba(244,245,250,0.02)] transition-colors"
                      >
                        <p className="text-xs text-[#9BA3BE]">{kpi.label}</p>
                        <p className={`font-accent font-mono-tabular text-2xl sm:text-[1.75rem] font-semibold ${kpi.accent}`}>
                          {kpi.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 5 Professional Recharts Analytics Panels */}
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                  {/* 1. Registro de estudiantes por mes */}
                  <section className="nexus-surface rounded-2xl p-6 space-y-4">
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                        Registro de estudiantes por mes
                      </h3>
                      <p className="text-xs text-[#9BA3BE]">
                        Cuentas STUDENT registradas en Cloud Firestore
                      </p>
                    </div>
                    {studentsByMonthData.length === 0 ? (
                      <div className="h-[220px] flex items-center justify-center text-xs text-[#9BA3BE] bg-[#090B14] rounded-xl hairline-border">
                        Sin registros de estudiantes en Firebase todavía (0).
                      </div>
                    ) : (
                      <div className="h-[220px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={studentsByMonthData}>
                            <CartesianGrid stroke="rgba(244,245,250,0.06)" vertical={false} />
                            <XAxis dataKey="mes" stroke="#9BA3BE" fontSize={11} />
                            <YAxis allowDecimals={false} stroke="#9BA3BE" fontSize={11} />
                            <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
                            <Area
                              type="monotone"
                              dataKey="estudiantes"
                              stroke="#00E5FF"
                              fill="#00E5FF"
                              fillOpacity={0.16}
                              strokeWidth={2}
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    )}
                  </section>

                  {/* 2. Inscripciones por escuela */}
                  <section className="nexus-surface rounded-2xl p-6 space-y-4">
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                        Inscripciones por escuela
                      </h3>
                      <p className="text-xs text-[#9BA3BE]">
                        Distribución de solicitudes en las 5 escuelas de AULEVORA
                      </p>
                    </div>
                    {enrollments.length === 0 ? (
                      <div className="h-[220px] flex items-center justify-center text-xs text-[#9BA3BE] bg-[#090B14] rounded-xl hairline-border">
                        Aún no existen solicitudes de inscripción registradas (0).
                      </div>
                    ) : (
                      <div className="h-[220px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={enrollmentsBySchoolData}>
                            <CartesianGrid stroke="rgba(244,245,250,0.06)" vertical={false} />
                            <XAxis dataKey="escuela" stroke="#9BA3BE" fontSize={10} />
                            <YAxis allowDecimals={false} stroke="#9BA3BE" fontSize={11} />
                            <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
                            <Bar dataKey="inscripciones" fill="#7653D6" radius={[6, 6, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    )}
                  </section>

                  {/* 3. Distribución de estudiantes por curso */}
                  <section className="nexus-surface rounded-2xl p-6 space-y-4">
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                        Distribución de estudiantes por curso
                      </h3>
                      <p className="text-xs text-[#9BA3BE]">
                        Cursos con autorizaciones activas en AULEVORA CAMPUS
                      </p>
                    </div>
                    {studentsByCourseData.length === 0 ? (
                      <div className="h-[220px] flex items-center justify-center text-xs text-[#9BA3BE] bg-[#090B14] rounded-xl hairline-border">
                        Todavía no hay estudiantes autorizados en cursos (0).
                      </div>
                    ) : (
                      <div className="h-[220px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={studentsByCourseData}>
                            <CartesianGrid stroke="rgba(244,245,250,0.06)" vertical={false} />
                            <XAxis dataKey="label" stroke="#9BA3BE" fontSize={10} />
                            <YAxis allowDecimals={false} stroke="#9BA3BE" fontSize={11} />
                            <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
                            <Bar dataKey="estudiantes" fill="#00E5FF" radius={[6, 6, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    )}
                  </section>

                  {/* 4. Ingresos por periodo */}
                  <section className="nexus-surface rounded-2xl p-6 space-y-4">
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                        Ingresos reales por periodo (USD)
                      </h3>
                      <p className="text-xs text-[#9BA3BE]">
                        Suma de pagos confirmados en la colección payments
                      </p>
                    </div>
                    {revenueByPeriodData.length === 0 ? (
                      <div className="h-[220px] flex items-center justify-center text-xs text-[#9BA3BE] bg-[#090B14] rounded-xl hairline-border">
                        Sin pagos confirmados registrados todavía ($0.00 USD).
                      </div>
                    ) : (
                      <div className="h-[220px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={revenueByPeriodData}>
                            <CartesianGrid stroke="rgba(244,245,250,0.06)" vertical={false} />
                            <XAxis dataKey="periodo" stroke="#9BA3BE" fontSize={11} />
                            <YAxis stroke="#9BA3BE" fontSize={11} />
                            <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
                            <Area
                              type="monotone"
                              dataKey="ingresos"
                              stroke="#C83DFF"
                              fill="#C83DFF"
                              fillOpacity={0.18}
                              strokeWidth={2}
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    )}
                  </section>
                </div>

                {/* 5. Actividad académica + Actividad Reciente */}
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                  <section className="xl:col-span-6 nexus-surface rounded-2xl p-6 space-y-4">
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                        Actividad académica consolidada
                      </h3>
                      <p className="text-xs text-[#9BA3BE]">
                        Volumen real de registros, materiales, evaluaciones, notas y sesiones LIVE
                      </p>
                    </div>
                    <div className="h-[250px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={academicActivityData}>
                          <CartesianGrid stroke="rgba(244,245,250,0.06)" vertical={false} />
                          <XAxis dataKey="categoria" stroke="#9BA3BE" fontSize={10} />
                          <YAxis allowDecimals={false} stroke="#9BA3BE" fontSize={11} />
                          <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
                          <Bar dataKey="total" fill="#7653D6" radius={[6, 6, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </section>

                  <section className="xl:col-span-6 nexus-surface rounded-2xl overflow-hidden">
                    <div className="p-5 border-b border-[rgba(244,245,250,0.09)] flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-[#00E5FF]" />
                        <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                          Actividad reciente en Firebase
                        </h3>
                      </div>
                      <span className="font-mono-tabular text-[11px] text-[#9BA3BE]">
                        Últimos {recentActivity.length} eventos
                      </span>
                    </div>
                    {recentActivity.length === 0 ? (
                      <div className="p-8 text-xs text-[#9BA3BE]">
                        Todavía no hay registros de actividad reciente en la base de datos.
                      </div>
                    ) : (
                      <div className="divide-y divide-[rgba(244,245,250,0.07)] max-h-[290px] overflow-y-auto">
                        {recentActivity.map((ev) => (
                          <div key={ev.id} className="px-5 py-3 flex items-start justify-between gap-3 hover:bg-[rgba(244,245,250,0.02)] transition-colors">
                            <div className="min-w-0 space-y-0.5">
                              <p className={`font-mono-tabular text-[10px] uppercase ${ev.accent}`}>
                                {ev.category}
                              </p>
                              <p className="text-xs font-medium text-[#F4F5FA] truncate">
                                {ev.title}
                              </p>
                              <p className="text-[11px] text-[#9BA3BE] truncate">{ev.detail}</p>
                            </div>
                            <span className="font-mono-tabular text-[10px] text-[#9BA3BE] shrink-0">
                              {formatDateTime(ev.date)}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                </div>
              </div>
          ) : activeTab === 'instructors' ? (
            <div className="space-y-6">
              {/* Invite New Instructor Form */}
              <form
                onSubmit={handleCreateInvitation}
                className="bg-[#101426] hairline-border rounded-xl p-6 space-y-5"
              >
                <div className="flex items-start gap-3">
                  <MailPlus className="w-5 h-5 text-[#00E5FF] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                      Registrar e invitar docente autorizado
                    </h3>
                    <p className="text-xs text-[#9BA3BE]">
                      Solo el propietario puede emitir invitaciones docentes. Ningún usuario puede convertirse en docente editando su perfil: el rol se otorga exclusivamente al aceptar una invitación emitida aquí o mediante promoción directa en Gobernanza.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="inv-name" className="block text-xs text-[#9BA3BE]">
                      Nombre completo *
                    </label>
                    <input
                      id="inv-name"
                      type="text"
                      required
                      maxLength={120}
                      value={inviteFullName}
                      onChange={(e) => setInviteFullName(e.target.value)}
                      placeholder="Ej. Dra. Sofía Morales"
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="inv-email" className="block text-xs text-[#9BA3BE]">
                      Correo Google del docente *
                    </label>
                    <input
                      id="inv-email"
                      type="email"
                      required
                      maxLength={160}
                      value={inviteEmail}
                      onChange={(e) => setInviteEmail(e.target.value)}
                      placeholder="docente@dominio.com"
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="inv-spec" className="block text-xs text-[#9BA3BE]">
                      Especialidad / Escuela *
                    </label>
                    <input
                      id="inv-spec"
                      type="text"
                      required
                      maxLength={120}
                      value={inviteSpecialty}
                      onChange={(e) => setInviteSpecialty(e.target.value)}
                      placeholder="Ej. IA aplicada y Prompting"
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
                  <div className="flex-1 space-y-1.5">
                    <label htmlFor="inv-notes" className="block text-xs text-[#9BA3BE]">
                      Notas internas (opcional)
                    </label>
                    <input
                      id="inv-notes"
                      type="text"
                      maxLength={400}
                      value={inviteNotes}
                      onChange={(e) => setInviteNotes(e.target.value)}
                      placeholder="Programa propuesto o disponibilidad..."
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submittingInvite}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] disabled:opacity-60 text-sm font-medium text-[#F4F5FA] transition-colors cursor-pointer shrink-0"
                  >
                    {submittingInvite && <Loader2 className="w-4 h-4 animate-spin" />}
                    {submittingInvite ? 'Registrando...' : 'Emitir invitación docente'}
                  </button>
                </div>
              </form>

              {/* Quick Course Assignment for Active Instructors */}
              <form
                onSubmit={handleQuickAssignCourse}
                className="bg-[#101426] hairline-border rounded-xl p-6 space-y-4"
              >
                <div className="flex items-center gap-2 text-[#C83DFF]">
                  <BookOpen className="w-4 h-4" />
                  <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                    Asignar curso rápidamente a un docente activo
                  </h3>
                </div>
                {activeInstructors.length === 0 ? (
                  <p className="text-xs text-[#9BA3BE]">
                    No hay docentes activos aún. Emite una invitación arriba o promueve una cuenta en Gobernanza y Roles.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                    <div className="md:col-span-5 space-y-1.5">
                      <label htmlFor="qa-inst" className="block text-xs text-[#9BA3BE]">
                        Docente activo
                      </label>
                      <select
                        id="qa-inst"
                        value={quickAssignInstructorUid}
                        onChange={(e) => setQuickAssignInstructorUid(e.target.value)}
                        className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                      >
                        {activeInstructors.map((inst) => (
                          <option key={inst.uid} value={inst.uid} className="bg-[#090B14]">
                            {inst.displayName} ({inst.email})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="md:col-span-5 space-y-1.5">
                      <label htmlFor="qa-course" className="block text-xs text-[#9BA3BE]">
                        Curso del catálogo
                      </label>
                      <select
                        id="qa-course"
                        value={quickAssignCourseId}
                        onChange={(e) => setQuickAssignCourseId(e.target.value)}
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
                        disabled={busyActionId === 'quick-assign'}
                        className="w-full px-4 py-2 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] text-sm font-medium text-[#F4F5FA] transition-colors cursor-pointer disabled:opacity-50"
                      >
                        {busyActionId === 'quick-assign' ? 'Asignando...' : 'Asignar'}
                      </button>
                    </div>
                  </div>
                )}
              </form>

              {/* Active Instructors + Activity Metrics */}
              <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
                  <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                    Claustro docente y actividad registrada ({allInstructors.length})
                  </h3>
                </div>
                {allInstructors.length === 0 ? (
                  <div className="p-8 text-sm text-[#9BA3BE]">
                    Todavía no hay cuentas con rol INSTRUCTOR registradas.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[rgba(244,245,250,0.09)] text-xs font-mono-tabular text-[#9BA3BE]">
                          <th className="py-3 px-5 font-medium">Docente</th>
                          <th className="py-3 px-4 font-medium">Cursos</th>
                          <th className="py-3 px-4 font-medium">Materiales</th>
                          <th className="py-3 px-4 font-medium">Evaluaciones / LIVE</th>
                          <th className="py-3 px-4 font-medium">Estado</th>
                          <th className="py-3 px-5 font-medium text-right">Control de acceso</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[rgba(244,245,250,0.07)] text-sm">
                        {allInstructors.map((inst) => {
                          const assignedCount = assignments.filter(
                            (a) => a.instructorUid === inst.uid && a.status === 'active'
                          ).length;
                          const resCount = resources.filter((r) => r.instructorUid === inst.uid).length;
                          const assCount = assessments.filter((a) => a.instructorUid === inst.uid).length;
                          const liveCount = liveSessions.filter((s) => s.instructorUid === inst.uid).length;
                          const busy = updatingUid === inst.uid;
                          return (
                            <tr key={inst.uid} className="hover:bg-[#090B14]/40 transition-colors">
                              <td className="py-3.5 px-5">
                                <p className="font-medium text-[#F4F5FA]">{inst.displayName}</p>
                                <p className="text-xs text-[#9BA3BE]">{inst.email}</p>
                              </td>
                              <td className="py-3.5 px-4 font-mono-tabular text-xs text-[#00E5FF]">
                                {assignedCount}
                              </td>
                              <td className="py-3.5 px-4 font-mono-tabular text-xs text-[#F4F5FA]">
                                {resCount}
                              </td>
                              <td className="py-3.5 px-4 font-mono-tabular text-xs text-[#9BA3BE]">
                                {assCount} / {liveCount}
                              </td>
                              <td className="py-3.5 px-4 font-mono-tabular text-xs">
                                <span
                                  className={
                                    inst.status === 'active' ? 'text-[#00E5FF]' : 'text-[#FF8A8A]'
                                  }
                                >
                                  {inst.status === 'active' ? 'Activo' : 'Suspendido'}
                                </span>
                              </td>
                              <td className="py-3.5 px-5 text-right">
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={() =>
                                    void handleUpdateUser(
                                      inst,
                                      'INSTRUCTOR',
                                      inst.status === 'active' ? 'suspended' : 'active'
                                    )
                                  }
                                  className="px-3 py-1.5 rounded-lg bg-[#090B14] hover:bg-[#171E38] text-xs text-[#F4F5FA] hairline-border transition-colors cursor-pointer disabled:opacity-50"
                                >
                                  {busy
                                    ? 'Guardando...'
                                    : inst.status === 'active'
                                    ? 'Suspender acceso'
                                    : 'Reactivar acceso'}
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>

              {/* Invitations Table */}
              <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
                  <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                    Invitaciones docentes emitidas ({invitations.length})
                  </h3>
                </div>
                {invitations.length === 0 ? (
                  <div className="p-8 text-sm text-[#9BA3BE]">
                    No se han emitido invitaciones docentes todavía.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[rgba(244,245,250,0.09)] text-xs font-mono-tabular text-[#9BA3BE]">
                          <th className="py-3 px-5 font-medium">Candidato</th>
                          <th className="py-3 px-4 font-medium">Especialidad</th>
                          <th className="py-3 px-4 font-medium">Estado</th>
                          <th className="py-3 px-4 font-medium">Emitida</th>
                          <th className="py-3 px-5 font-medium text-right">Acción</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[rgba(244,245,250,0.07)] text-sm">
                        {invitations.map((inv) => (
                          <tr key={inv.id}>
                            <td className="py-3.5 px-5">
                              <p className="font-medium text-[#F4F5FA]">{inv.fullName}</p>
                              <p className="text-xs text-[#9BA3BE]">{inv.email}</p>
                            </td>
                            <td className="py-3.5 px-4 text-xs text-[#9BA3BE]">{inv.specialty}</td>
                            <td className="py-3.5 px-4 font-mono-tabular text-xs">
                              <span
                                className={
                                  inv.status === 'accepted'
                                    ? 'text-[#00E5FF]'
                                    : inv.status === 'pending'
                                    ? 'text-[#C83DFF]'
                                    : 'text-[#9BA3BE]'
                                }
                              >
                                {inv.status === 'accepted'
                                  ? 'Aceptada'
                                  : inv.status === 'pending'
                                  ? 'Pendiente'
                                  : 'Revocada'}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 font-mono-tabular text-xs text-[#9BA3BE]">
                              {formatDateTime(inv.createdAt)}
                            </td>
                            <td className="py-3.5 px-5 text-right">
                              {inv.status === 'accepted' ? (
                                <span className="font-mono-tabular text-xs text-[#9BA3BE]">
                                  Consumida
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  disabled={busyActionId === inv.id}
                                  onClick={() => void handleToggleInvitation(inv)}
                                  className="px-3 py-1.5 rounded-lg bg-[#090B14] hover:bg-[#171E38] text-xs text-[#F4F5FA] hairline-border transition-colors cursor-pointer disabled:opacity-50"
                                >
                                  {inv.status === 'pending' ? 'Revocar' : 'Reactivar'}
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </div>
          ) : activeTab === 'roles' ? (
            <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
              <div className="p-5 border-b border-[rgba(244,245,250,0.09)] flex flex-col sm:flex-row gap-3 justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-[#9BA3BE] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    placeholder="Buscar por nombre, correo o UID..."
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                  />
                </div>
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value as 'all' | UserRole)}
                  className="px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                  aria-label="Filtrar por rol"
                >
                  <option value="all" className="bg-[#090B14]">Todos los roles</option>
                  <option value="SUPER_ADMIN" className="bg-[#090B14]">SUPER_ADMIN</option>
                  <option value="INSTRUCTOR" className="bg-[#090B14]">INSTRUCTOR</option>
                  <option value="STUDENT" className="bg-[#090B14]">STUDENT</option>
                </select>
              </div>

              {filteredUsers.length === 0 ? (
                <div className="p-8 text-sm text-[#9BA3BE]">
                  No se encontraron cuentas con el criterio actual.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[rgba(244,245,250,0.09)] text-xs font-mono-tabular text-[#9BA3BE]">
                        <th className="py-3 px-5 font-medium">Usuario</th>
                        <th className="py-3 px-4 font-medium">Rol</th>
                        <th className="py-3 px-4 font-medium">Estado</th>
                        <th className="py-3 px-5 font-medium text-right">Gestión de acceso</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[rgba(244,245,250,0.07)] text-sm">
                      {filteredUsers.map((u) => {
                        const isOwner = u.role === 'SUPER_ADMIN' || u.uid === rbacSession?.uid;
                        const busy = updatingUid === u.uid;
                        return (
                          <tr key={u.uid} className="hover:bg-[#090B14]/40 transition-colors">
                            <td className="py-3.5 px-5">
                              <p className="font-medium text-[#F4F5FA]">{u.displayName}</p>
                              <p className="text-xs text-[#9BA3BE]">{u.email}</p>
                            </td>
                            <td className="py-3.5 px-4 font-mono-tabular text-xs">
                              <span
                                className={
                                  u.role === 'SUPER_ADMIN'
                                    ? 'text-[#00E5FF]'
                                    : u.role === 'INSTRUCTOR'
                                    ? 'text-[#C83DFF]'
                                    : 'text-[#F4F5FA]'
                                }
                              >
                                {u.role}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 font-mono-tabular text-xs">
                              <span
                                className={
                                  u.status === 'active' ? 'text-[#00E5FF]' : 'text-[#FF8A8A]'
                                }
                              >
                                {u.status === 'active' ? 'Activo' : 'Suspendido'}
                              </span>
                            </td>
                            <td className="py-3.5 px-5 text-right">
                              {isOwner ? (
                                <span className="inline-flex items-center gap-1.5 font-mono-tabular text-xs text-[#9BA3BE]">
                                  <Lock className="w-3.5 h-3.5 text-[#00E5FF]" />
                                  Propietario exclusivo
                                </span>
                              ) : (
                                <div className="inline-flex items-center gap-2 justify-end flex-wrap">
                                  <button
                                    type="button"
                                    disabled={busy}
                                    onClick={() =>
                                      void handleUpdateUser(
                                        u,
                                        u.role === 'INSTRUCTOR' ? 'STUDENT' : 'INSTRUCTOR',
                                        u.status
                                      )
                                    }
                                    className="px-3 py-1.5 rounded-lg bg-[#090B14] hover:bg-[#171E38] text-xs text-[#F4F5FA] hairline-border transition-colors cursor-pointer disabled:opacity-50"
                                  >
                                    {busy
                                      ? 'Guardando...'
                                      : u.role === 'INSTRUCTOR'
                                      ? 'Cambiar a STUDENT'
                                      : 'Promover a INSTRUCTOR'}
                                  </button>
                                  <button
                                    type="button"
                                    disabled={busy}
                                    onClick={() =>
                                      void handleUpdateUser(
                                        u,
                                        u.role === 'INSTRUCTOR' ? 'INSTRUCTOR' : 'STUDENT',
                                        u.status === 'active' ? 'suspended' : 'active'
                                      )
                                    }
                                    className="px-3 py-1.5 rounded-lg bg-[#090B14] hover:bg-[#171E38] text-xs text-[#9BA3BE] hover:text-[#FF8A8A] hairline-border transition-colors cursor-pointer disabled:opacity-50"
                                  >
                                    {u.status === 'active' ? 'Suspender' : 'Reactivar'}
                                  </button>
                                </div>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ) : activeTab === 'preview' ? (
            <PortalPreviewPanel
              users={users}
              enrollments={enrollments}
              assignments={assignments}
              authorizations={authorizations}
              managedCourses={managedCourses}
              resources={resources}
              assessments={assessments}
              liveSessions={liveSessions}
              certificatesCount={metrics.issuedCerts}
              confirmedRevenueUsd={metrics.realRevenueUsd}
              onNavigate={onNavigate}
            />
          ) : activeTab === 'legal' ? (
            <ControlLegalModule onAuditUpdated={() => void loadData()} />
          ) : activeTab === 'settings' ? (
            <section className="bg-[#101426] hairline-border rounded-xl p-6 sm:p-8 space-y-6">
              <form onSubmit={handleSaveSettings} className="space-y-6 max-w-2xl">
                <div className="space-y-4">
                  <label className="flex items-start justify-between gap-4 p-4 rounded-lg bg-[#090B14] hairline-border cursor-pointer">
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-[#F4F5FA]">
                        Admisiones habilitadas para el catálogo inicial
                      </p>
                      <p className="text-xs text-[#9BA3BE]">
                        Controla el estado institucional de recepción de solicitudes para programas AULEVORA 01 — STARTER.
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={admissionsOpen}
                      onChange={(e) => setAdmissionsOpen(e.target.checked)}
                      className="mt-1 w-4 h-4 accent-[#7653D6]"
                    />
                  </label>

                  <label className="flex items-start justify-between gap-4 p-4 rounded-lg bg-[#090B14] hairline-border cursor-pointer">
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-[#F4F5FA]">
                        Publicación de materiales en AULEVORA FACULTY
                      </p>
                      <p className="text-xs text-[#9BA3BE]">
                        Permite que los docentes asignados publiquen lecciones, guías, evaluaciones y avisos en sus cursos autorizados.
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={facultyPublishingEnabled}
                      onChange={(e) => setFacultyPublishingEnabled(e.target.checked)}
                      className="mt-1 w-4 h-4 accent-[#7653D6]"
                    />
                  </label>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <label htmlFor="gov-notice" className="text-[#9BA3BE]">
                      Nota interna de gobierno
                    </label>
                    <span className="font-mono-tabular text-[#9BA3BE]">
                      {governanceNotice.length}/400
                    </span>
                  </div>
                  <textarea
                    id="gov-notice"
                    rows={3}
                    maxLength={400}
                    value={governanceNotice}
                    onChange={(e) => setGovernanceNotice(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                  />
                </div>

                {settings && (
                  <p className="font-mono-tabular text-xs text-[#9BA3BE]">
                    Última actualización: {settings.updatedBy} · {formatDateTime(settings.updatedAt)}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={savingSettings}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] disabled:opacity-60 text-sm font-medium text-[#F4F5FA] transition-colors cursor-pointer"
                >
                  {savingSettings && <Loader2 className="w-4 h-4 animate-spin" />}
                  {savingSettings ? 'Guardando...' : 'Guardar controles de plataforma'}
                </button>
              </form>
            </section>
          ) : (
            <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
              <div className="p-5 border-b border-[rgba(244,245,250,0.09)] flex flex-col sm:flex-row gap-3 justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-[#9BA3BE] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={auditSearch}
                    onChange={(e) => setAuditSearch(e.target.value)}
                    placeholder="Buscar en resumen, actor o destino..."
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                  />
                </div>
                <select
                  value={auditActionFilter}
                  onChange={(e) =>
                    setAuditActionFilter(e.target.value as 'all' | AuditActionType)
                  }
                  className="px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                  aria-label="Filtrar acción de auditoría"
                >
                  <option value="all" className="bg-[#090B14]">Todas las operaciones</option>
                  {(Object.keys(AUDIT_ACTION_LABELS) as AuditActionType[]).map((key) => (
                    <option key={key} value={key} className="bg-[#090B14]">
                      {AUDIT_ACTION_LABELS[key]}
                    </option>
                  ))}
                </select>
              </div>

              {filteredLogs.length === 0 ? (
                <div className="p-8 text-sm text-[#9BA3BE]">
                  Aún no hay operaciones administrativas registradas con ese filtro.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[rgba(244,245,250,0.09)] text-xs font-mono-tabular text-[#9BA3BE]">
                        <th className="py-3 px-5 font-medium">Fecha</th>
                        <th className="py-3 px-4 font-medium">Operación</th>
                        <th className="py-3 px-4 font-medium">Resumen</th>
                        <th className="py-3 px-5 font-medium">Actor</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[rgba(244,245,250,0.07)] text-sm">
                      {filteredLogs.map((log) => (
                        <tr key={log.id} className="hover:bg-[#090B14]/40 transition-colors">
                          <td className="py-3 px-5 font-mono-tabular text-xs text-[#9BA3BE] whitespace-nowrap">
                            {formatDateTime(log.createdAt)}
                          </td>
                          <td className="py-3 px-4 font-mono-tabular text-xs text-[#00E5FF] whitespace-nowrap">
                            {AUDIT_ACTION_LABELS[log.action] || log.action}
                          </td>
                          <td className="py-3 px-4 text-xs text-[#F4F5FA]">{log.summary}</td>
                          <td className="py-3 px-5 font-mono-tabular text-xs text-[#9BA3BE] whitespace-nowrap">
                            {log.actorEmail}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}
