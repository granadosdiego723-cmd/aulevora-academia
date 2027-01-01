import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  FilePlus2,
  Layers,
  LayoutDashboard,
  Loader2,
  LogOut,
  RefreshCw,
  Trash2,
  Users,
  Video,
} from 'lucide-react';
import { getCourseById, getSchoolById } from '../data/academyData';
import { FacultyCourseTools } from '../components/FacultyCourseTools';
import { CourseVisualBanner, NexusLoader } from '../components/MotionPrimitives';
import { useAuth } from '../context/AuthContext';
import {
  listCourseResources,
  listCourseRoster,
  listInstructorOwnAssignments,
} from '../services/firebase';
import {
  listCourseAssessments,
  listCourseGrades,
  listCourseLessons,
  listCourseLiveSessions,
} from '../services/lmsFirebase';
import {
  listCourseAnnouncements,
  listOptionalLiveSessions,
  mergeAnnouncementsWithFacultyResources,
  mergeOptionalWithCourseLiveSessions,
} from '../services/docenteService';
import {
  deleteFacultyResourceApi,
  publishFacultyResourceApi,
} from '../services/rbacService';
import type {
  CourseAssessmentRecord,
  CourseAuthorizationRecord,
  CourseGradeRecord,
  CourseLessonRecord,
  CourseLiveSessionRecord,
  FacultyResourceRecord,
  FacultyResourceType,
  InstructorAssignmentRecord,
  PageRoute,
} from '../types/academy';

interface FacultyPageProps {
  onNavigate: (route: PageRoute) => void;
}

type CourseSubTab = 'lessons' | 'resources' | 'assessments' | 'grades' | 'live' | 'students';

const RESOURCE_TYPES: FacultyResourceType[] = [
  'Guía de sesión',
  'Ejercicio práctico',
  'Aviso académico',
];

function formatDate(date: Date | null | undefined): string {
  if (!date) return '—';
  return new Intl.DateTimeFormat('es-ES', { dateStyle: 'short' }).format(date);
}

export function FacultyPage({ onNavigate }: FacultyPageProps) {
  const { user, rbacSession, signOut } = useAuth();

  const [assignments, setAssignments] = useState<InstructorAssignmentRecord[]>([]);
  const [selectedCourseId, setSelectedCourseId] = useState<string>('dashboard');
  const [courseSubTab, setCourseSubTab] = useState<CourseSubTab>('lessons');

  // Selected course workspace state
  const [roster, setRoster] = useState<CourseAuthorizationRecord[]>([]);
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

  // Publish resource form
  const [resourceType, setResourceType] = useState<FacultyResourceType>('Guía de sesión');
  const [title, setTitle] = useState('');
  const [resourceUrl, setResourceUrl] = useState('');
  const [summary, setSummary] = useState('');
  const [publishing, setPublishing] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadAssignments = useCallback(async () => {
    if (!user) return;
    setLoadingCourses(true);
    setErrorMsg(null);
    try {
      const all = await listInstructorOwnAssignments(user.uid);
      const activeOnly = all.filter((a) => a.status === 'active');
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
  }, [user]);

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
        annData,
        optLiveData,
      ] = await Promise.all([
        listCourseRoster(courseId),
        listCourseResources(courseId),
        listCourseLessons(courseId),
        listCourseAssessments(courseId),
        listCourseGrades(courseId),
        listCourseLiveSessions(courseId),
        listCourseAnnouncements(courseId).catch(() => []),
        listOptionalLiveSessions(courseId).catch(() => []),
      ]);
      setRoster(rosterData);
      setResources(mergeAnnouncementsWithFacultyResources(annData, resourceData));
      setLessons(lessonData);
      setAssessments(assessmentData);
      setGrades(gradeData);
      setLiveSessions(mergeOptionalWithCourseLiveSessions(optLiveData, liveData));
    } catch {
      setErrorMsg('No fue posible cargar los datos académicos de este curso asignado.');
    } finally {
      setLoadingWorkspace(false);
    }
  }, []);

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
      });
      setTitle('');
      setSummary('');
      setResourceUrl('');
      setFeedbackMsg(
        'Material publicado. Los estudiantes autorizados en este curso ya pueden consultarlo en AULEVORA CAMPUS.'
      );
      await loadCourseWorkspace(selectedCourseId);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error publicando el material docente.');
    } finally {
      setPublishing(false);
    }
  };

  const handleDeleteResource = async (resourceId: string) => {
    if (!selectedCourseId || selectedCourseId === 'dashboard') return;
    setDeletingId(resourceId);
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      await deleteFacultyResourceApi(selectedCourseId, resourceId);
      setFeedbackMsg('Material eliminado del curso.');
      await loadCourseWorkspace(selectedCourseId);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'No fue posible eliminar el recurso.');
    } finally {
      setDeletingId(null);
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
                  INSTRUCTOR
                </span>
              </div>
              <h1 className="font-display text-lg font-bold tracking-tight text-[#F4F5FA]">AULEVORA FACULTY</h1>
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

              {/* Sub-Navigation Tabs */}
              <div className="flex flex-wrap gap-1.5 bg-[#101426] hairline-border rounded-xl p-1.5">
                {[
                  { id: 'lessons' as CourseSubTab, label: `Módulos y Lecciones (${lessons.length})`, icon: Layers },
                  { id: 'resources' as CourseSubTab, label: `Avisos y Materiales (${resources.length})`, icon: FilePlus2 },
                  { id: 'assessments' as CourseSubTab, label: `Evaluaciones (${assessments.length})`, icon: FileCheck2 },
                  { id: 'grades' as CourseSubTab, label: `Calificaciones (${grades.length})`, icon: Award },
                  { id: 'live' as CourseSubTab, label: `Calendario y LIVE (${liveSessions.length})`, icon: Video },
                  { id: 'students' as CourseSubTab, label: `Estudiantes (${activeRoster.length})`, icon: Users },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = courseSubTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCourseSubTab(tab.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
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
                    <button
                      type="submit"
                      disabled={publishing}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] disabled:opacity-60 text-sm font-medium text-[#F4F5FA] cursor-pointer"
                    >
                      {publishing && <Loader2 className="w-4 h-4 animate-spin" />}
                      {publishing ? 'Publicando...' : 'Publicar en el curso'}
                    </button>
                  </form>

                  <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
                    <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
                      <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                        Materiales publicados ({resources.length})
                      </h3>
                    </div>
                    {resources.length === 0 ? (
                      <div className="p-6 text-sm text-[#9BA3BE]">
                        Todavía no has publicado guías, ejercicios o avisos en este curso.
                      </div>
                    ) : (
                      <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                        {resources.map((res) => (
                          <div key={res.id} className="p-5 space-y-2">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <p className="font-mono-tabular text-[11px] text-[#00E5FF]">
                                  {res.resourceType} · {formatDate(res.createdAt)}
                                </p>
                                <p className="font-display text-sm font-semibold text-[#F4F5FA]">
                                  {res.title}
                                </p>
                              </div>
                              {res.instructorUid === user?.uid && (
                                <button
                                  type="button"
                                  disabled={deletingId === res.id}
                                  onClick={() => void handleDeleteResource(res.id)}
                                  className="inline-flex items-center gap-1 text-xs text-[#9BA3BE] hover:text-[#FF8A8A] cursor-pointer shrink-0"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  {deletingId === res.id ? 'Eliminando...' : 'Eliminar'}
                                </button>
                              )}
                            </div>
                            <p className="text-xs text-[#9BA3BE] leading-relaxed whitespace-pre-line">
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
                    <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                      Estudiantes inscritos en este curso ({roster.length})
                    </h3>
                    <p className="text-xs text-[#9BA3BE]">
                      Listado aislado exclusivamente a este curso asignado. Los datos personales privados (correo, teléfono, pagos) permanecen protegidos.
                    </p>
                  </div>
                  {roster.length === 0 ? (
                    <div className="p-6 text-sm text-[#9BA3BE]">
                      Aún no hay estudiantes autorizados en este curso.
                    </div>
                  ) : (
                    <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                      {roster.map((student) => {
                        const studentGrades = grades.filter((g) => g.studentUid === student.studentUid);
                        const avgProgress =
                          studentGrades.length > 0
                            ? Math.round(
                                studentGrades.reduce((sum, g) => sum + g.progressPercent, 0) /
                                  studentGrades.length
                              )
                            : 0;
                        return (
                          <div
                            key={student.id}
                            className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          >
                            <div>
                              <p className="text-sm font-medium text-[#F4F5FA]">
                                {student.studentName}
                              </p>
                              <p className="font-mono-tabular text-[11px] text-[#9BA3BE]">
                                {student.source === 'enrollment' ? 'Admisión aprobada' : 'Acceso directo'} ·{' '}
                                {studentGrades.length} evaluaciones calificadas
                              </p>
                            </div>
                            <div className="flex items-center gap-4">
                              <span className="font-mono-tabular text-xs text-[#00E5FF]">
                                Avance {avgProgress}%
                              </span>
                              <span
                                className={`font-mono-tabular text-xs ${
                                  student.status === 'active' ? 'text-[#00E5FF]' : 'text-[#9BA3BE]'
                                }`}
                              >
                                {student.status === 'active' ? 'Activo' : 'Revocado'}
                              </span>
                            </div>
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
