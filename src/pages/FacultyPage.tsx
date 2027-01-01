import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  FilePlus2,
  GraduationCap,
  Layers,
  LayoutDashboard,
  Loader2,
  LogOut,
  MessageSquareHeart,
  Pin,
  RefreshCw,
  Save,
  Trash2,
  Users,
  Video,
} from 'lucide-react';
import { COURSES, getCourseById, getSchoolById } from '../data/academyData';
import { FacultyCourseTools } from '../components/FacultyCourseTools';
import { CourseVisualBanner, NexusLoader } from '../components/MotionPrimitives';
import { useAuth } from '../context/AuthContext';
import {
  listAllInstructorAssignments,
  listCourseResources,
  listCourseRoster,
  listInstructorOwnAssignments,
} from '../services/firebase';
import {
  getCourseInstructorProfile,
  listCourseAssessments,
  listCourseGrades,
  listCourseLessons,
  listCourseLiveSessions,
} from '../services/lmsFirebase';
import {
  deleteFacultyResourceApi,
  deleteStudentFeedbackApi,
  ensureCourseInstructorsSyncedOnce,
  fetchFacultyCourseStudentsApi,
  publishFacultyResourceApi,
  saveCourseInstructorProfileApi,
  saveStudentFeedbackApi,
  togglePinFacultyResourceApi,
} from '../services/rbacService';
import type {
  CourseAssessmentRecord,
  CourseAuthorizationRecord,
  CourseGradeRecord,
  CourseLessonRecord,
  CourseLiveSessionRecord,
  CourseStudentSummary,
  FacultyResourceRecord,
  FacultyResourceType,
  InstructorAssignmentRecord,
  PageRoute,
} from '../types/academy';

interface FacultyPageProps {
  onNavigate: (route: PageRoute) => void;
}

type CourseSubTab = 'live' | 'resources' | 'students' | 'lessons' | 'assessments' | 'grades';

const RESOURCE_TYPES: FacultyResourceType[] = [
  'Aviso académico',
  'Guía de sesión',
  'Ejercicio práctico',
];

function formatDate(date: Date | null | undefined): string {
  if (!date) return '—';
  return new Intl.DateTimeFormat('es-ES', { dateStyle: 'short' }).format(date);
}

function formatIsoDate(iso: string | null | undefined): string {
  if (!iso) return 'Sin actividad registrada';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Sin actividad registrada';
  return new Intl.DateTimeFormat('es-MX', { day: '2-digit', month: 'short', year: 'numeric' }).format(d);
}

export function FacultyPage({ onNavigate }: FacultyPageProps) {
  const { user, rbacSession, signOut } = useAuth();

  const [assignments, setAssignments] = useState<InstructorAssignmentRecord[]>([]);
  const [selectedCourseId, setSelectedCourseId] = useState<string>('dashboard');
  const [courseSubTab, setCourseSubTab] = useState<CourseSubTab>('live');

  // Selected course workspace state
  const [roster, setRoster] = useState<CourseAuthorizationRecord[]>([]);
  const [studentSummaries, setStudentSummaries] = useState<CourseStudentSummary[]>([]);
  const [resources, setResources] = useState<FacultyResourceRecord[]>([]);
  const [lessons, setLessons] = useState<CourseLessonRecord[]>([]);
  const [assessments, setAssessments] = useState<CourseAssessmentRecord[]>([]);
  const [grades, setGrades] = useState<CourseGradeRecord[]>([]);
  const [liveSessions, setLiveSessions] = useState<CourseLiveSessionRecord[]>([]);

  // Aggregated dashboard state across instructor's assigned courses
  const [dashboardStats, setDashboardStats] = useState({
    students: 0,
    lessons: 0,
    resources: 0,
    assessments: 0,
    grades: 0,
    upcomingSessions: [] as CourseLiveSessionRecord[],
  });

  const [loadingCourses, setLoadingCourses] = useState(true);
  const [loadingWorkspace, setLoadingWorkspace] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  // Publish resource / announcement form
  const [resourceType, setResourceType] = useState<FacultyResourceType>('Aviso académico');
  const [title, setTitle] = useState('');
  const [resourceUrl, setResourceUrl] = useState('');
  const [summary, setSummary] = useState('');
  const [pinned, setPinned] = useState(true);
  const [publishing, setPublishing] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [pinningId, setPinningId] = useState<string | null>(null);

  // Personalized human feedback editor state
  const [editingFeedbackUid, setEditingFeedbackUid] = useState<string | null>(null);
  const [feedbackDraft, setFeedbackDraft] = useState('');
  const [savingFeedbackUid, setSavingFeedbackUid] = useState<string | null>(null);

  // Course public instructor display card state (visible inside the course)
  const [instructorNameDraft, setInstructorNameDraft] = useState('');
  const [instructorTitleDraft, setInstructorTitleDraft] = useState('');
  const [instructorBioDraft, setInstructorBioDraft] = useState('');
  const [savingInstructorProfile, setSavingInstructorProfile] = useState(false);
  const [allCourseAssignments, setAllCourseAssignments] = useState<InstructorAssignmentRecord[]>([]);

  const isOwnerAdmin = rbacSession?.role === 'SUPER_ADMIN';

  const loadAssignments = useCallback(async () => {
    if (!user) return;
    setLoadingCourses(true);
    setErrorMsg(null);
    try {
      let activeOnly: InstructorAssignmentRecord[] = [];
      if (rbacSession?.role === 'SUPER_ADMIN') {
        await ensureCourseInstructorsSyncedOnce();
        const existingAssignments = await listAllInstructorAssignments().catch(() => []);
        setAllCourseAssignments(existingAssignments.filter((a) => a.status === 'active'));
        activeOnly = COURSES.map((c) => ({
          id: `owner_${c.id}`,
          instructorUid: user.uid,
          instructorName: rbacSession.displayName || 'Propietario',
          instructorEmail: rbacSession.email || user.email || '',
          courseId: c.id,
          courseCode: c.code,
          courseTitle: c.title,
          schoolId: c.schoolId,
          status: 'active' as const,
          assignedBy: 'SUPER_ADMIN',
        }));
      } else {
        const all = await listInstructorOwnAssignments(user.uid);
        activeOnly = all.filter((a) => a.status === 'active');
        setAllCourseAssignments(activeOnly);
      }
      setAssignments(activeOnly);

      if (activeOnly.length > 0) {
        const summaries = await Promise.all(
          activeOnly.map(async (a) => {
            const [rList, resList, lesList, assList, grdList, livList] = await Promise.all([
              listCourseRoster(a.courseId).catch(() => []),
              listCourseResources(a.courseId).catch(() => []),
              listCourseLessons(a.courseId).catch(() => []),
              listCourseAssessments(a.courseId).catch(() => []),
              listCourseGrades(a.courseId).catch(() => []),
              listCourseLiveSessions(a.courseId).catch(() => []),
            ]);
            return {
              students: rList.filter((s) => s.status === 'active').length,
              resources: resList.length,
              lessons: lesList.length,
              assessments: assList.length,
              grades: grdList.length,
              sessions: livList.filter((s) => s.status === 'scheduled' || s.status === 'live'),
            };
          })
        );
        setDashboardStats({
          students: summaries.reduce((acc, s) => acc + s.students, 0),
          lessons: summaries.reduce((acc, s) => acc + s.lessons, 0),
          resources: summaries.reduce((acc, s) => acc + s.resources, 0),
          assessments: summaries.reduce((acc, s) => acc + s.assessments, 0),
          grades: summaries.reduce((acc, s) => acc + s.grades, 0),
          upcomingSessions: summaries
            .flatMap((s) => s.sessions)
            .sort((a, b) => `${a.scheduledDate} ${a.startTime}`.localeCompare(`${b.scheduledDate} ${b.startTime}`))
            .slice(0, 8),
        });
      }
    } catch {
      setErrorMsg('No fue posible cargar tus cursos asignados.');
    } finally {
      setLoadingCourses(false);
    }
  }, [user, rbacSession?.role, rbacSession?.displayName, rbacSession?.email]);

  useEffect(() => {
    void loadAssignments();
  }, [loadAssignments]);

  const loadCourseWorkspace = useCallback(async (courseId: string) => {
    if (!courseId || courseId === 'dashboard') return;
    setLoadingWorkspace(true);
    setErrorMsg(null);
    try {
      const [
        rosterData,
        resourceData,
        lessonData,
        assessmentData,
        gradeData,
        liveData,
        enrichedRes,
        instructorProfileData,
      ] = await Promise.all([
        listCourseRoster(courseId),
        listCourseResources(courseId),
        listCourseLessons(courseId),
        listCourseAssessments(courseId),
        listCourseGrades(courseId),
        listCourseLiveSessions(courseId),
        fetchFacultyCourseStudentsApi(courseId).catch(() => ({ ok: true as const, students: [] })),
        getCourseInstructorProfile(courseId).catch(() => null),
      ]);
      setRoster(rosterData);
      setResources(resourceData);
      setLessons(lessonData);
      setAssessments(assessmentData);
      setGrades(gradeData);
      setLiveSessions(liveData);
      setStudentSummaries(enrichedRes.students);
      const assignedNames = allCourseAssignments
        .filter((a) => a.courseId === courseId && a.status === 'active')
        .map((a) => a.instructorName.trim())
        .filter(Boolean);
      const fallbackAssignedName = Array.from(new Set(assignedNames)).join(' · ');
      setInstructorNameDraft(instructorProfileData?.instructorName || fallbackAssignedName);
      setInstructorTitleDraft(instructorProfileData?.instructorTitle ?? '');
      setInstructorBioDraft(instructorProfileData?.instructorBio ?? '');
    } catch {
      setErrorMsg('No fue posible cargar los datos académicos de este curso asignado.');
    } finally {
      setLoadingWorkspace(false);
    }
  }, [allCourseAssignments]);

  useEffect(() => {
    if (selectedCourseId && selectedCourseId !== 'dashboard') {
      void loadCourseWorkspace(selectedCourseId);
    }
  }, [selectedCourseId, loadCourseWorkspace]);

  const selectedAssignment = useMemo(
    () => assignments.find((a) => a.courseId === selectedCourseId),
    [assignments, selectedCourseId]
  );

  const selectedCourse = useMemo(
    () =>
      selectedCourseId && selectedCourseId !== 'dashboard'
        ? getCourseById(selectedCourseId)
        : undefined,
    [selectedCourseId]
  );

  const selectedSchool = selectedCourse ? getSchoolById(selectedCourse.schoolId) : undefined;
  const activeRoster = useMemo(() => roster.filter((r) => r.status === 'active'), [roster]);

  const handleSaveInstructorProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourseId || selectedCourseId === 'dashboard') return;
    setErrorMsg(null);
    setFeedbackMsg(null);

    const trimmedName = instructorNameDraft.trim();
    if (trimmedName.length < 2) {
      setErrorMsg('Escribe el nombre del maestro del curso (mínimo 2 caracteres).');
      return;
    }

    setSavingInstructorProfile(true);
    try {
      await saveCourseInstructorProfileApi({
        courseId: selectedCourseId,
        instructorName: trimmedName,
        instructorTitle: instructorTitleDraft.trim(),
        instructorBio: instructorBioDraft.trim(),
      });
      setFeedbackMsg(`Nombre del maestro actualizado (${trimmedName}) y visible dentro del curso.`);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'No se pudo guardar el nombre del maestro.'
      );
    } finally {
      setSavingInstructorProfile(false);
    }
  };

  const handlePublishResource = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourseId || selectedCourseId === 'dashboard') return;
    setErrorMsg(null);
    setFeedbackMsg(null);

    if (title.trim().length < 3 || summary.trim().length < 10) {
      setErrorMsg('Completa un título (mín. 3 caracteres) y un contenido de al menos 10 caracteres.');
      return;
    }

    setPublishing(true);
    try {
      await publishFacultyResourceApi({
        courseId: selectedCourseId,
        title: title.trim(),
        summary: summary.trim(),
        resourceType,
        resourceUrl: resourceUrl.trim() || undefined,
        pinned,
      });
      setTitle('');
      setSummary('');
      setResourceUrl('');
      setPinned(resourceType === 'Aviso académico');
      setFeedbackMsg(
        pinned
          ? 'Aviso fijado y publicado. Ya aparece destacado arriba en el visor del curso.'
          : 'Recurso publicado. Los estudiantes autorizados ya pueden consultarlo.'
      );
      await loadCourseWorkspace(selectedCourseId);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error publicando el material docente.');
    } finally {
      setPublishing(false);
    }
  };

  const handleTogglePinResource = async (res: FacultyResourceRecord) => {
    if (!selectedCourseId || selectedCourseId === 'dashboard') return;
    setPinningId(res.id);
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      const nextPinned = !res.pinned;
      await togglePinFacultyResourceApi(selectedCourseId, res.id, nextPinned);
      setFeedbackMsg(nextPinned ? 'Aviso fijado en la parte superior del curso.' : 'Aviso desfijado.');
      await loadCourseWorkspace(selectedCourseId);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'No fue posible actualizar el estado fijado.');
    } finally {
      setPinningId(null);
    }
  };

  const handleDeleteResource = async (resourceId: string) => {
    if (!selectedCourseId || selectedCourseId === 'dashboard') return;
    setDeletingId(resourceId);
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      await deleteFacultyResourceApi(selectedCourseId, resourceId);
      setFeedbackMsg('Elemento eliminado del curso.');
      await loadCourseWorkspace(selectedCourseId);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'No fue posible eliminar el recurso.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleSaveStudentFeedback = async (student: CourseStudentSummary) => {
    if (!selectedCourseId || selectedCourseId === 'dashboard') return;
    const msg = feedbackDraft.trim();
    if (msg.length < 3) {
      setErrorMsg('Escribe una nota de retroalimentación de al menos 3 caracteres.');
      return;
    }
    setSavingFeedbackUid(student.studentUid);
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      await saveStudentFeedbackApi({
        courseId: selectedCourseId,
        studentUid: student.studentUid,
        studentName: student.studentName,
        message: msg,
      });
      setEditingFeedbackUid(null);
      setFeedbackDraft('');
      setFeedbackMsg(`Seguimiento personalizado guardado para ${student.studentName}.`);
      await loadCourseWorkspace(selectedCourseId);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error guardando seguimiento personalizado.');
    } finally {
      setSavingFeedbackUid(null);
    }
  };

  const handleDeleteStudentFeedback = async (student: CourseStudentSummary) => {
    if (!selectedCourseId || selectedCourseId === 'dashboard') return;
    setSavingFeedbackUid(student.studentUid);
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      await deleteStudentFeedbackApi(selectedCourseId, student.studentUid);
      setEditingFeedbackUid(null);
      setFeedbackDraft('');
      setFeedbackMsg(`Nota de seguimiento eliminada para ${student.studentName}.`);
      await loadCourseWorkspace(selectedCourseId);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error eliminando seguimiento.');
    } finally {
      setSavingFeedbackUid(null);
    }
  };

  return (
    <div className="nexus-portal-faculty min-h-[calc(100vh-4rem)]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* 256px Sticky Instructor Sidebar */}
          <aside className="w-full lg:w-[256px] shrink-0 lg:sticky lg:top-24 nexus-surface rounded-2xl p-5 space-y-6">
            <div className="space-y-1.5 pb-4 border-b border-[rgba(244,245,250,0.09)]">
              <div className="flex items-center gap-2 text-[#C83DFF]">
                <BookOpen className="w-4 h-4" />
                <span className="font-mono-tabular text-[11px] uppercase tracking-wider">
                  {isOwnerAdmin ? 'SUPER_ADMIN · DOCENTE' : 'DOCENTE'}
                </span>
              </div>
              <h1 className="font-display text-lg font-bold tracking-tight text-[#F4F5FA]">PANEL DOCENTE</h1>
              <p className="text-xs text-[#9BA3BE] truncate">{rbacSession?.displayName}</p>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setSelectedCourseId('dashboard')}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-medium transition-all cursor-pointer text-left ${
                  selectedCourseId === 'dashboard'
                    ? 'bg-[#090B14] text-[#00E5FF] hairline-border border-[#C83DFF]/45 shadow-[inset_2px_0_0_#C83DFF]'
                    : 'text-[#9BA3BE] hover:text-[#F4F5FA] hover:bg-[#090B14]/50'
                }`}
              >
                <LayoutDashboard className="w-4 h-4 shrink-0" />
                <span>Dashboard Docente</span>
              </button>

              <p className="font-mono-tabular text-[10px] uppercase tracking-wider text-[#9BA3BE] pt-2 px-1">
                Cursos asignados ({assignments.length})
              </p>
              {loadingCourses ? (
                <p className="text-xs text-[#9BA3BE] px-1">Cargando...</p>
              ) : assignments.length === 0 ? (
                <p className="text-xs text-[#9BA3BE] leading-relaxed px-1">
                  Sin cursos asignados por el momento.
                </p>
              ) : (
                <nav aria-label="Cursos asignados al docente" className="space-y-1">
                  {assignments.map((item) => {
                    const active = selectedCourseId === item.courseId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSelectedCourseId(item.courseId);
                          setFeedbackMsg(null);
                          setErrorMsg(null);
                        }}
                        className={`w-full text-left px-3 py-2.5 rounded-xl transition-all cursor-pointer ${
                          active
                            ? 'bg-[#090B14] text-[#00E5FF] hairline-border border-[#C83DFF]/45 shadow-[inset_2px_0_0_#C83DFF]'
                            : 'text-[#9BA3BE] hover:text-[#F4F5FA] hover:bg-[#090B14]/50'
                        }`}
                      >
                        <p className="font-mono-tabular text-[10px]">{item.courseCode}</p>
                        <p className="text-xs font-medium line-clamp-2">{item.courseTitle}</p>
                      </button>
                    );
                  })}
                </nav>
              )}
            </div>

            <div className="pt-4 border-t border-[rgba(244,245,250,0.09)]">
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

          {/* Main Faculty Workspace */}
          <div className="flex-1 min-w-0 w-full space-y-6">
            {loadingCourses ? (
              <div className="nexus-surface rounded-2xl p-12 flex items-center justify-center">
                <NexusLoader label="Consultando tus asignaciones docentes..." />
              </div>
            ) : assignments.length === 0 ? (
              <div className="nexus-surface rounded-2xl p-8 sm:p-10 space-y-4">
                <p className="font-mono-tabular text-xs text-[#C83DFF]">
                  Portal docente · Acceso restringido a cursos asignados
                </p>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#F4F5FA]">
                  Aún no tienes cursos asignados en AULEVORA FACULTY
                </h2>
                <p className="text-sm text-[#9BA3BE] leading-relaxed max-w-2xl">
                  Tu cuenta está verificada con rol docente. En cuanto el propietario te asigne programas desde AULEVORA CONTROL o AULEVORA ADMIN, aparecerán aquí automáticamente con sus herramientas de lecciones, materiales, evaluaciones, calificaciones y sesiones LIVE.
                </p>
              </div>
            ) : selectedCourseId === 'dashboard' ? (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[rgba(244,245,250,0.09)]">
                  <div className="space-y-1">
                    <p className="font-mono-tabular text-xs text-[#C83DFF]">
                      Dashboard Docente · Alcance exclusivo a cursos asignados
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F4F5FA]">
                      Resumen de actividad académica
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => void loadAssignments()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl nexus-btn-secondary text-xs cursor-pointer self-start sm:self-auto"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-[#00E5FF]" />
                    Actualizar
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 nexus-surface rounded-2xl overflow-hidden">
                  {[
                    { label: 'Cursos asignados', value: assignments.length, accent: 'text-[#C83DFF]' },
                    { label: 'Estudiantes activos', value: dashboardStats.students, accent: 'text-[#00E5FF]' },
                    { label: 'Lecciones creadas', value: dashboardStats.lessons, accent: 'text-[#F4F5FA]' },
                    { label: 'Materiales publicados', value: dashboardStats.resources, accent: 'text-[#F4F5FA]' },
                    { label: 'Evaluaciones', value: dashboardStats.assessments, accent: 'text-[#C83DFF]' },
                    { label: 'Calificaciones registradas', value: dashboardStats.grades, accent: 'text-[#00E5FF]' },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="p-5 sm:p-6 border-b border-r border-[rgba(244,245,250,0.08)] space-y-1.5"
                    >
                      <p className="text-xs text-[#9BA3BE]">{stat.label}</p>
                      <p className={`font-accent font-mono-tabular text-2xl sm:text-[1.75rem] font-semibold ${stat.accent}`}>
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                  <section className="xl:col-span-6 nexus-surface rounded-2xl overflow-hidden">
                    <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
                      <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                        Tus cursos asignados
                      </h3>
                    </div>
                    <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                      {assignments.map((a) => (
                        <div key={a.id} className="p-4 flex items-center justify-between gap-3 hover:bg-[rgba(244,245,250,0.02)] transition-colors">
                          <div>
                            <p className="font-mono-tabular text-xs text-[#00E5FF]">{a.courseCode}</p>
                            <p className="text-sm font-medium text-[#F4F5FA]">{a.courseTitle}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setSelectedCourseId(a.courseId)}
                            className="px-3.5 py-2 rounded-lg nexus-btn-primary text-xs font-medium cursor-pointer shrink-0"
                          >
                            Gestionar curso
                          </button>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="xl:col-span-6 nexus-surface rounded-2xl overflow-hidden">
                    <div className="p-5 border-b border-[rgba(244,245,250,0.09)] flex items-center gap-2">
                      <CalendarDays className="w-4 h-4 text-[#00E5FF]" />
                      <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                        Próximas clases y sesiones LIVE
                      </h3>
                    </div>
                    {dashboardStats.upcomingSessions.length === 0 ? (
                      <div className="p-6 text-sm text-[#9BA3BE]">
                        No tienes clases o sesiones LIVE programadas aún. Selecciona uno de tus cursos para agendarlas.
                      </div>
                    ) : (
                      <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                        {dashboardStats.upcomingSessions.map((s) => (
                          <div key={`${s.courseId}-${s.id}`} className="p-4 space-y-1">
                            <p className="font-mono-tabular text-[11px] text-[#00E5FF]">
                              {s.scheduledDate} · {s.startTime} · {s.sessionType}
                            </p>
                            <p className="text-sm font-medium text-[#F4F5FA]">{s.title}</p>
                            <p className="text-xs text-[#9BA3BE]">{s.courseTitle}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                </div>
              </div>
            ) : selectedAssignment ? (
              <>
                {selectedCourse && selectedSchool && (
                  <div className="rounded-2xl overflow-hidden hairline-border">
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
                  </div>
                )}
                {/* Course Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[rgba(244,245,250,0.09)]">
                  <div className="space-y-1">
                    <p className="font-mono-tabular text-xs text-[#00E5FF]">
                      {selectedAssignment.courseCode} · {selectedSchool?.name || 'AULEVORA — Academia Digital'}
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F4F5FA]">
                      {selectedAssignment.courseTitle}
                    </h2>
                    {selectedCourse && (
                      <p className="text-xs text-[#9BA3BE]">
                        {selectedCourse.level} · {selectedCourse.durationLabel} · {selectedCourse.modality}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => void loadCourseWorkspace(selectedAssignment.courseId)}
                  disabled={loadingWorkspace}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#101426] hover:bg-[#171E38] text-xs text-[#F4F5FA] hairline-border cursor-pointer self-start sm:self-auto"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingWorkspace ? 'animate-spin' : ''}`} />
                  Actualizar curso
                </button>
              </div>

              {/* Editable Course Instructor Card (displayed inside the course for students) */}
              <form
                onSubmit={handleSaveInstructorProfile}
                className="bg-[#101426] hairline-border rounded-xl p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[#00E5FF]">
                    <GraduationCap className="w-4 h-4 shrink-0" />
                    <h3 className="font-display text-sm font-semibold text-[#F4F5FA]">
                      Maestro titular visible dentro del curso
                    </h3>
                  </div>
                  <span className="text-[11px] text-[#9BA3BE]">
                    Se muestra en la cabecera del curso y en Mi Campus
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                  <div className="md:col-span-5 space-y-1">
                    <label htmlFor="course-instructor-name" className="block text-[11px] text-[#9BA3BE]">
                      Nombre del maestro (o maestros) *
                    </label>
                    <input
                      id="course-instructor-name"
                      type="text"
                      required
                      maxLength={180}
                      value={instructorNameDraft}
                      onChange={(e) => setInstructorNameDraft(e.target.value)}
                      placeholder="Ej. Mtro. Diego Granados · Mtra. Laura Méndez"
                      className="w-full min-h-[44px] px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border focus:outline-none focus:border-[#00E5FF]"
                    />
                  </div>
                  <div className="md:col-span-4 space-y-1">
                    <label htmlFor="course-instructor-title" className="block text-[11px] text-[#9BA3BE]">
                      Especialidad / cargo (opcional)
                    </label>
                    <input
                      id="course-instructor-title"
                      type="text"
                      maxLength={120}
                      value={instructorTitleDraft}
                      onChange={(e) => setInstructorTitleDraft(e.target.value)}
                      placeholder="Ej. Docente titular · IA Aplicada"
                      className="w-full min-h-[44px] px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border focus:outline-none focus:border-[#00E5FF]"
                    />
                  </div>
                  <div className="md:col-span-3 flex items-end">
                    <button
                      type="submit"
                      disabled={savingInstructorProfile}
                      className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg nexus-btn-primary text-xs font-semibold cursor-pointer disabled:opacity-50"
                    >
                      {savingInstructorProfile ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Save className="w-3.5 h-3.5" />
                      )}
                      {savingInstructorProfile ? 'Guardando...' : 'Guardar maestro'}
                    </button>
                  </div>
                </div>
                <div className="space-y-1">
                  <label htmlFor="course-instructor-bio" className="block text-[11px] text-[#9BA3BE]">
                    Mensaje breve o semblanza (opcional, máx. 400 caracteres)
                  </label>
                  <input
                    id="course-instructor-bio"
                    type="text"
                    maxLength={400}
                    value={instructorBioDraft}
                    onChange={(e) => setInstructorBioDraft(e.target.value)}
                    placeholder="Ej. Acompañamiento académico en proyectos prácticos y resolución de dudas."
                    className="w-full min-h-[44px] px-3 py-2 text-xs sm:text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border focus:outline-none focus:border-[#00E5FF]"
                  />
                </div>
              </form>

              {/* Sub-Navigation Tabs — 3 Core Accompaniment Tabs First + Extended Tools */}
              <div className="flex flex-wrap gap-1.5 bg-[#101426] hairline-border rounded-xl p-1.5">
                {[
                  { id: 'live' as CourseSubTab, label: `Clases en Vivo (${liveSessions.length})`, icon: Video },
                  { id: 'resources' as CourseSubTab, label: `Avisos y Recursos (${resources.length})`, icon: FilePlus2 },
                  { id: 'students' as CourseSubTab, label: `Seguimiento Alumnos (${studentSummaries.length || activeRoster.length})`, icon: Users },
                  { id: 'lessons' as CourseSubTab, label: `Lecciones (${lessons.length})`, icon: Layers },
                  { id: 'assessments' as CourseSubTab, label: `Evaluaciones (${assessments.length})`, icon: FileCheck2 },
                  { id: 'grades' as CourseSubTab, label: `Calificaciones (${grades.length})`, icon: Award },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = courseSubTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCourseSubTab(tab.id)}
                      className={`min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#7653D6] text-[#F4F5FA]'
                          : 'text-[#9BA3BE] hover:text-[#F4F5FA] hover:bg-[#090B14]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {errorMsg && (
                <div role="alert" className="p-4 rounded-lg bg-[#101426] hairline-border text-sm text-[#FF8A8A]">
                  {errorMsg}
                </div>
              )}

              {feedbackMsg && (
                <div
                  role="status"
                  className="p-4 rounded-lg bg-[#101426] hairline-border border-[#00E5FF]/40 flex items-center gap-2.5 text-sm text-[#00E5FF]"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{feedbackMsg}</span>
                </div>
              )}

              {loadingWorkspace ? (
                <div className="bg-[#101426] hairline-border rounded-xl p-10 flex items-center gap-3 text-sm text-[#9BA3BE]">
                  <Loader2 className="w-4 h-4 animate-spin text-[#00E5FF]" />
                  Cargando espacio docente del curso...
                </div>
              ) : courseSubTab === 'resources' ? (
                <div className="space-y-6">
                  <form
                    onSubmit={handlePublishResource}
                    className="bg-[#101426] hairline-border rounded-xl p-6 space-y-4"
                  >
                    <div className="flex items-center gap-2 text-[#00E5FF]">
                      <FilePlus2 className="w-4 h-4" />
                      <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                        Subir / publicar material para este curso
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="res-type" className="block text-xs text-[#9BA3BE]">
                          Tipo de material
                        </label>
                        <select
                          id="res-type"
                          value={resourceType}
                          onChange={(e) => setResourceType(e.target.value as FacultyResourceType)}
                          className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                        >
                          {RESOURCE_TYPES.map((type) => (
                            <option key={type} value={type} className="bg-[#090B14]">
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="res-title" className="block text-xs text-[#9BA3BE]">
                          Título *
                        </label>
                        <input
                          id="res-title"
                          type="text"
                          required
                          maxLength={140}
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          placeholder="Ej. Guía práctica y plantilla de la sesión 1"
                          className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="res-url" className="block text-xs text-[#9BA3BE]">
                        Enlace externo al documento o carpeta HTTPS (opcional)
                      </label>
                      <input
                        id="res-url"
                        type="url"
                        maxLength={500}
                        value={resourceUrl}
                        onChange={(e) => setResourceUrl(e.target.value)}
                        placeholder="https://drive.google.com/... o https://notion.so/..."
                        className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <label htmlFor="res-summary" className="text-[#9BA3BE]">
                          Indicaciones o contenido académico *
                        </label>
                        <span className="font-mono-tabular text-[#9BA3BE]">
                          {summary.length}/1200
                        </span>
                      </div>
                      <textarea
                        id="res-summary"
                        rows={4}
                        required
                        maxLength={1200}
                        value={summary}
                        onChange={(e) => setSummary(e.target.value)}
                        placeholder="Describe el ejercicio, pautas de estudio o aviso para los estudiantes..."
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                      />
                    </div>
                    <label className="flex items-center gap-2.5 text-xs sm:text-sm text-[#D6DEEC] cursor-pointer select-none pt-1">
                      <input
                        type="checkbox"
                        checked={pinned}
                        onChange={(e) => setPinned(e.target.checked)}
                        className="w-4 h-4 rounded accent-[#7653D6]"
                      />
                      <span>
                        Fijar este aviso arriba (se mostrará como banner discreto destacado dentro del curso)
                      </span>
                    </label>
                    <button
                      type="submit"
                      disabled={publishing}
                      className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] disabled:opacity-60 text-sm font-medium text-[#F4F5FA] cursor-pointer"
                    >
                      {publishing && <Loader2 className="w-4 h-4 animate-spin" />}
                      {publishing ? 'Publicando...' : 'Publicar en el curso'}
                    </button>
                  </form>

                  <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                    <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
                      <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                        Avisos y recursos publicados ({resources.length})
                      </h3>
                    </div>
                    {resources.length === 0 ? (
                      <div className="p-6 text-sm text-[#9BA3BE]">
                        Todavía no has publicado avisos, guías o ejercicios en este curso.
                      </div>
                    ) : (
                      <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                        {resources.map((res) => (
                          <div key={res.id} className="p-5 space-y-2">
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                              <div className="space-y-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <p className="font-mono-tabular text-[11px] text-[#00E5FF]">
                                    {res.resourceType} · {formatDate(res.createdAt)}
                                  </p>
                                  {res.pinned && (
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono-tabular font-semibold bg-[#7653D6]/20 text-[#D8B4FE] border border-[#7653D6]/40">
                                      <Pin className="w-3 h-3" />
                                      FIJADO ARRIBA
                                    </span>
                                  )}
                                </div>
                                <p className="font-display text-sm font-semibold text-[#F4F5FA]">
                                  {res.title}
                                </p>
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                <button
                                  type="button"
                                  disabled={pinningId === res.id}
                                  onClick={() => void handleTogglePinResource(res)}
                                  className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs bg-[#090B14] hover:bg-[#171E38] text-[#D8B4FE] hairline-border cursor-pointer"
                                >
                                  <Pin className="w-3.5 h-3.5" />
                                  {pinningId === res.id
                                    ? '...'
                                    : res.pinned
                                    ? 'Desfijar'
                                    : 'Fijar arriba'}
                                </button>
                                {(isOwnerAdmin || res.instructorUid === user?.uid) && (
                                  <button
                                    type="button"
                                    disabled={deletingId === res.id}
                                    onClick={() => void handleDeleteResource(res.id)}
                                    className="min-h-[44px] inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs bg-[#090B14] hairline-border text-[#9BA3BE] hover:text-[#FF8A8A] cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    {deletingId === res.id ? 'Eliminando...' : 'Eliminar'}
                                  </button>
                                )}
                              </div>
                            </div>
                            <p className="text-xs sm:text-sm text-[#9BA3BE] leading-relaxed whitespace-pre-line">
                              {res.summary}
                            </p>
                            {res.resourceUrl && res.resourceUrl.startsWith('https://') && (
                              <a
                                href={res.resourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs text-[#00E5FF] hover:underline"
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
              ) : courseSubTab === 'students' ? (
                <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                  <div className="p-5 border-b border-[rgba(244,245,250,0.09)] space-y-1">
                    <div className="flex items-center gap-2 text-[#00E5FF]">
                      <MessageSquareHeart className="w-4 h-4" />
                      <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                        Seguimiento humano de alumnos ({studentSummaries.length || roster.length})
                      </h3>
                    </div>
                    <p className="text-xs text-[#9BA3BE]">
                      Consulta el avance autogestivo, calificación de evaluación final y última actividad de cada alumno inscrito, y deja una nota personalizada de acompañamiento visible solo para ese estudiante.
                    </p>
                  </div>
                  {(studentSummaries.length === 0 && roster.length === 0) ? (
                    <div className="p-6 text-sm text-[#9BA3BE]">
                      Aún no hay estudiantes autorizados en este curso.
                    </div>
                  ) : (
                    <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                      {(studentSummaries.length > 0
                        ? studentSummaries
                        : roster.map((r) => ({
                            studentUid: r.studentUid,
                            studentName: r.studentName,
                            status: r.status,
                            source: r.source,
                            authorizedAt: r.createdAt ? r.createdAt.toISOString() : null,
                            progressPercent: 0,
                            completedModulesCount: 0,
                            totalModules: 6,
                            finalQuizScore: null,
                            lastActivityAt: r.createdAt ? r.createdAt.toISOString() : null,
                            feedback: null,
                          }))
                      ).map((student) => {
                        const isEditing = editingFeedbackUid === student.studentUid;
                        const isSaving = savingFeedbackUid === student.studentUid;
                        return (
                          <div key={student.studentUid} className="p-5 space-y-3">
                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                              <div className="space-y-1.5 min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <p className="text-sm sm:text-base font-semibold text-[#F4F5FA]">
                                    {student.studentName}
                                  </p>
                                  <span
                                    className={`px-2 py-0.5 rounded-md text-[10px] font-mono-tabular uppercase border ${
                                      student.status === 'active'
                                        ? 'text-emerald-300 border-emerald-400/35 bg-emerald-500/10'
                                        : 'text-[#9BA3BE] border-white/15 bg-white/5'
                                    }`}
                                  >
                                    {student.status === 'active' ? 'Activo' : 'Revocado'}
                                  </span>
                                </div>
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono-tabular text-[#9BA3BE]">
                                  <span className="text-[#00E5FF]">
                                    Avance: {student.progressPercent}% ({student.completedModulesCount}/{student.totalModules} mód.)
                                  </span>
                                  <span>
                                    Evaluación final:{' '}
                                    <strong className="text-[#F4F5FA]">
                                      {student.finalQuizScore !== null ? `${student.finalQuizScore}/100` : 'Pendiente'}
                                    </strong>
                                  </span>
                                  <span>Última actividad: {formatIsoDate(student.lastActivityAt)}</span>
                                </div>
                                <div className="h-1.5 w-full max-w-md rounded-full bg-[#090B14] overflow-hidden">
                                  <div
                                    className="h-full rounded-full bg-gradient-to-r from-[#00E5FF] to-[#7653D6]"
                                    style={{ width: `${Math.min(100, Math.max(0, student.progressPercent))}%` }}
                                  />
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => {
                                  if (isEditing) {
                                    setEditingFeedbackUid(null);
                                    setFeedbackDraft('');
                                  } else {
                                    setEditingFeedbackUid(student.studentUid);
                                    setFeedbackDraft(student.feedback?.message || '');
                                  }
                                }}
                                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-medium bg-[#132645] hover:bg-[#1B3560] text-[#93C5FD] hover:text-white border border-[#3B82F6]/40 transition-colors cursor-pointer shrink-0 self-start lg:self-center"
                              >
                                <MessageSquareHeart className="w-3.5 h-3.5" />
                                {isEditing
                                  ? 'Cerrar editor'
                                  : student.feedback
                                  ? 'Editar seguimiento'
                                  : 'Escribir retroalimentación'}
                              </button>
                            </div>

                            {student.feedback && !isEditing && (
                              <div className="rounded-xl bg-[#0B1426] border border-[#7653D6]/35 p-3.5 space-y-1">
                                <p className="font-mono-tabular text-[10px] uppercase tracking-wider text-[#D8B4FE]">
                                  Nota actual · {student.feedback.instructorName} · {formatIsoDate(student.feedback.updatedAt)}
                                </p>
                                <p className="text-xs sm:text-sm text-[#E2E8F5] whitespace-pre-line">
                                  {student.feedback.message}
                                </p>
                              </div>
                            )}

                            {isEditing && (
                              <div className="rounded-xl bg-[#090B14] border border-[#3B82F6]/40 p-4 space-y-3">
                                <label
                                  htmlFor={`fb-${student.studentUid}`}
                                  className="block text-xs font-medium text-[#D6DEEC]"
                                >
                                  Mensaje personalizado de acompañamiento para {student.studentName}
                                </label>
                                <textarea
                                  id={`fb-${student.studentUid}`}
                                  rows={3}
                                  maxLength={1000}
                                  value={feedbackDraft}
                                  onChange={(e) => setFeedbackDraft(e.target.value)}
                                  placeholder="Ej. ¡Excelente avance en los primeros módulos! Te recomiendo repasar las flashcards del Módulo 3 antes del examen final."
                                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#101426] text-[#F4F5FA] hairline-border"
                                />
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="font-mono-tabular text-[11px] text-[#9BA3BE]">
                                    {feedbackDraft.length}/1000 · Visible solo para este alumno en su curso
                                  </span>
                                  <div className="flex flex-wrap items-center gap-2">
                                    {student.feedback && (
                                      <button
                                        type="button"
                                        disabled={isSaving}
                                        onClick={() => void handleDeleteStudentFeedback(student)}
                                        className="min-h-[44px] px-3.5 py-2 rounded-lg text-xs text-[#FF8A8A] bg-[#101426] hairline-border cursor-pointer disabled:opacity-50"
                                      >
                                        Eliminar nota
                                      </button>
                                    )}
                                    <button
                                      type="button"
                                      disabled={isSaving}
                                      onClick={() => void handleSaveStudentFeedback(student)}
                                      className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#7653D6] hover:bg-[#8765E5] text-white cursor-pointer disabled:opacity-50"
                                    >
                                      {isSaving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                                      {isSaving ? 'Guardando...' : 'Guardar retroalimentación'}
                                    </button>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>
              ) : (
                <FacultyCourseTools
                  courseId={selectedAssignment.courseId}
                  activeSubTab={courseSubTab}
                  lessons={lessons}
                  assessments={assessments}
                  grades={grades}
                  liveSessions={liveSessions}
                  activeRoster={activeRoster}
                  onReload={() => loadCourseWorkspace(selectedAssignment.courseId)}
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
            </>
          ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
