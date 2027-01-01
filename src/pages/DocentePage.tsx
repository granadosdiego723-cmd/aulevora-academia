import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Bell,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Edit3,
  ExternalLink,
  FileText,
  GraduationCap,
  HeartHandshake,
  Image as ImageIcon,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MessageSquareHeart,
  Pin,
  PinOff,
  PlayCircle,
  Plus,
  RefreshCw,
  Save,
  Search,
  Sparkles,
  Trash2,
  Upload,
  UserCheck,
  Users,
  Video,
  X,
} from 'lucide-react';
import { COURSES } from '../data/academyData';
import { useAuth } from '../context/AuthContext';
import {
  createCourseAnnouncement,
  createOptionalLiveSession,
  deleteCourseAnnouncement,
  deleteOptionalLiveSession,
  getDocenteAccessibleCourseIds,
  listCourseAnnouncements,
  listCoursesWithDetectedInstructors,
  listCourseStudentsWithProgress,
  listOptionalLiveSessions,
  saveStudentFeedback,
  toggleAnnouncementPin,
  updateOptionalLiveSession,
  uploadCourseMaterialFile,
  type CourseAnnouncementRecord,
  type CourseGroupDirectoryRow,
  type OptionalLiveSessionRecord,
  type OptionalLiveSessionStatus,
  type StudentTrackingRow,
} from '../services/docenteService';
import type { PageRoute } from '../types/academy';
import { NexusLoader } from '../components/MotionPrimitives';
import { CourseAttachmentPreview } from '../components/CourseAttachmentPreview';

interface DocentePageProps {
  onNavigate: (route: PageRoute) => void;
}

type DocenteTab = 'live' | 'announcements' | 'students';

const STATUS_META: Record<
  OptionalLiveSessionStatus,
  { label: string; className: string }
> = {
  programada: {
    label: 'Programada',
    className: 'bg-[#1D4ED8]/20 text-[#93C5FD] border-[#3B82F6]/40',
  },
  en_vivo: {
    label: 'En vivo ahora',
    className: 'bg-red-500/20 text-red-300 border-red-400/50 animate-pulse',
  },
  finalizada: {
    label: 'Finalizada',
    className: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40',
  },
};

function formatShortDate(date: Date | null): string {
  if (!date) return 'Sin actividad registrada';
  return new Intl.DateTimeFormat('es-MX', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

export function DocentePage({ onNavigate }: DocentePageProps) {
  const { user, authReady, rbacSession, sessionLoading, signOut } = useAuth();
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await signOut();
      onNavigate('inicio');
    } finally {
      setSigningOut(false);
    }
  };

  const isAuthorizedDocente =
    Boolean(user && rbacSession) &&
    rbacSession?.status === 'active' &&
    (rbacSession.role === 'SUPER_ADMIN' || rbacSession.role === 'INSTRUCTOR');

  const isSuperAdmin = rbacSession?.role === 'SUPER_ADMIN';

  const [accessibleCourseIds, setAccessibleCourseIds] = useState<string[]>([]);
  const [groupDirectory, setGroupDirectory] = useState<CourseGroupDirectoryRow[]>([]);
  const [directoryExpanded, setDirectoryExpanded] = useState(true);
  const [directorySearch, setDirectorySearch] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState<string>('');
  const [activeTab, setActiveTab] = useState<DocenteTab>('live');

  const [loadingCourses, setLoadingCourses] = useState(true);
  const [loadingData, setLoadingData] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Course data
  const [liveSessions, setLiveSessions] = useState<OptionalLiveSessionRecord[]>([]);
  const [announcements, setAnnouncements] = useState<CourseAnnouncementRecord[]>([]);
  const [students, setStudents] = useState<StudentTrackingRow[]>([]);

  // Live session form state
  const [editingSessionId, setEditingSessionId] = useState<string | null>(null);
  const [sessionTitle, setSessionTitle] = useState('');
  const [sessionDesc, setSessionDesc] = useState('');
  const [sessionDate, setSessionDate] = useState('');
  const [sessionTime, setSessionTime] = useState('19:00');
  const [sessionMeetingUrl, setSessionMeetingUrl] = useState('');
  const [sessionStatus, setSessionStatus] = useState<OptionalLiveSessionStatus>('programada');
  const [sessionRecordingUrl, setSessionRecordingUrl] = useState('');
  const [savingSession, setSavingSession] = useState(false);

  // Announcement form state
  const [annTitle, setAnnTitle] = useState('');
  const [annMessage, setAnnMessage] = useState('');
  const [annResourceUrl, setAnnResourceUrl] = useState('');
  const [annPinned, setAnnPinned] = useState(true);
  const [annFile, setAnnFile] = useState<File | null>(null);
  const [annFilePreviewUrl, setAnnFilePreviewUrl] = useState<string | null>(null);
  const [savingAnn, setSavingAnn] = useState(false);

  // Student feedback inline editor state
  const [editingStudentUid, setEditingStudentUid] = useState<string | null>(null);
  const [feedbackDraft, setFeedbackDraft] = useState('');
  const [savingFeedback, setSavingFeedback] = useState(false);

  const availableCourses = useMemo(() => {
    const idSet = new Set(accessibleCourseIds);
    return COURSES.filter((c) => idSet.has(c.id));
  }, [accessibleCourseIds]);

  const selectedCourse = useMemo(
    () => availableCourses.find((c) => c.id === selectedCourseId) ?? null,
    [availableCourses, selectedCourseId]
  );

  // Resolve docente accessible courses & smart teacher-by-group directory
  useEffect(() => {
    if (!user || !isAuthorizedDocente) {
      setLoadingCourses(false);
      return;
    }
    let cancelled = false;
    setLoadingCourses(true);
    Promise.all([
      getDocenteAccessibleCourseIds(user.uid, isSuperAdmin),
      listCoursesWithDetectedInstructors(user.uid, isSuperAdmin),
    ])
      .then(([ids, dirRows]) => {
        if (cancelled) return;
        setAccessibleCourseIds(ids);
        setGroupDirectory(dirRows);
        setSelectedCourseId((prev) => (prev && ids.includes(prev) ? prev : ids[0] ?? ''));
      })
      .finally(() => {
        if (!cancelled) setLoadingCourses(false);
      });
    return () => {
      cancelled = true;
    };
  }, [user, isAuthorizedDocente, isSuperAdmin]);

  const filteredDirectory = useMemo(() => {
    const q = directorySearch.trim().toLowerCase();
    if (!q) return groupDirectory;
    return groupDirectory.filter(
      (row) =>
        row.courseCode.toLowerCase().includes(q) ||
        row.courseTitle.toLowerCase().includes(q) ||
        row.instructors.some(
          (i) =>
            i.name.toLowerCase().includes(q) ||
            i.email.toLowerCase().includes(q)
        )
    );
  }, [groupDirectory, directorySearch]);

  const selectedGroupRow = useMemo(
    () => groupDirectory.find((r) => r.courseId === selectedCourseId) ?? null,
    [groupDirectory, selectedCourseId]
  );

  const loadCourseWorkspace = useCallback(async (courseId: string) => {
    if (!courseId) return;
    setLoadingData(true);
    setErrorMsg(null);
    try {
      const [sessionsList, annList, studentList] = await Promise.all([
        listOptionalLiveSessions(courseId),
        listCourseAnnouncements(courseId),
        listCourseStudentsWithProgress(courseId),
      ]);
      setLiveSessions(sessionsList);
      setAnnouncements(annList);
      setStudents(studentList);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'No fue posible cargar los datos del curso.'
      );
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (selectedCourseId && isAuthorizedDocente) {
      void loadCourseWorkspace(selectedCourseId);
    }
  }, [selectedCourseId, isAuthorizedDocente, loadCourseWorkspace]);

  const resetSessionForm = () => {
    setEditingSessionId(null);
    setSessionTitle('');
    setSessionDesc('');
    setSessionDate('');
    setSessionTime('19:00');
    setSessionMeetingUrl('');
    setSessionStatus('programada');
    setSessionRecordingUrl('');
  };

  const handleEditSession = (session: OptionalLiveSessionRecord) => {
    setEditingSessionId(session.id);
    setSessionTitle(session.title);
    setSessionDesc(session.description);
    setSessionDate(session.scheduledDate);
    setSessionTime(session.startTime);
    setSessionMeetingUrl(session.meetingUrl);
    setSessionStatus(session.status);
    setSessionRecordingUrl(session.recordingUrl);
    setSuccessMsg(null);
    setErrorMsg(null);
  };

  const handleSaveSession = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !selectedCourseId) return;
    setSavingSession(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      if (editingSessionId) {
        await updateOptionalLiveSession(editingSessionId, {
          title: sessionTitle,
          description: sessionDesc,
          scheduledDate: sessionDate,
          startTime: sessionTime,
          meetingUrl: sessionMeetingUrl,
          status: sessionStatus,
          recordingUrl: sessionRecordingUrl,
        });
        setSuccessMsg('Sesión en vivo actualizada correctamente.');
      } else {
        await createOptionalLiveSession({
          courseId: selectedCourseId,
          title: sessionTitle,
          description: sessionDesc,
          scheduledDate: sessionDate,
          startTime: sessionTime,
          meetingUrl: sessionMeetingUrl,
          status: sessionStatus,
          recordingUrl: sessionRecordingUrl,
          instructorUid: user.uid,
          instructorName: user.displayName || 'Docente AULEVORA',
        });
        setSuccessMsg('Sesión en vivo opcional creada y publicada.');
      }
      resetSessionForm();
      await loadCourseWorkspace(selectedCourseId);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error al guardar la sesión en vivo.');
    } finally {
      setSavingSession(false);
    }
  };

  const handleDeleteSession = async (sessionId: string) => {
    if (!selectedCourseId) return;
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      await deleteOptionalLiveSession(sessionId);
      setSuccessMsg('Sesión eliminada.');
      if (editingSessionId === sessionId) resetSessionForm();
      await loadCourseWorkspace(selectedCourseId);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'No se pudo eliminar la sesión.');
    }
  };

  const handleSelectAnnFile = (file: File | null) => {
    if (annFilePreviewUrl) {
      URL.revokeObjectURL(annFilePreviewUrl);
      setAnnFilePreviewUrl(null);
    }
    if (!file) {
      setAnnFile(null);
      return;
    }
    const allowed = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) {
      setErrorMsg('Solo se permiten archivos PDF o imágenes (JPG, PNG, WEBP).');
      return;
    }
    if (file.type === 'application/pdf' && file.size > 700 * 1024) {
      setErrorMsg(
        'Para subir un PDF directo el límite es 700 KB. Si tu guía pesa más, súbela a Google Drive y pega el enlace arriba.'
      );
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setErrorMsg('La imagen excede el límite de 15 MB antes de comprimir.');
      return;
    }
    setErrorMsg(null);
    setAnnFile(file);
    if (file.type.startsWith('image/')) {
      setAnnFilePreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleCreateAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !selectedCourseId) return;
    setSavingAnn(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      let uploaded: { attachmentId: string; url: string; name: string; type: 'pdf' | 'image' } | null = null;
      if (annFile) {
        uploaded = await uploadCourseMaterialFile(selectedCourseId, user.uid, annFile);
      }
      await createCourseAnnouncement({
        courseId: selectedCourseId,
        title: annTitle,
        message: annMessage,
        resourceUrl: annResourceUrl,
        attachmentId: uploaded?.attachmentId ?? '',
        attachmentUrl: uploaded?.url ?? '',
        attachmentName: uploaded?.name ?? '',
        attachmentType: uploaded?.type ?? '',
        pinned: annPinned,
        authorUid: user.uid,
        authorName: user.displayName || 'Docente AULEVORA',
      });
      setAnnTitle('');
      setAnnMessage('');
      setAnnResourceUrl('');
      handleSelectAnnFile(null);
      setAnnPinned(true);
      setSuccessMsg(
        uploaded
          ? `Aviso con ${uploaded.type === 'pdf' ? 'guía PDF' : 'foto'} publicado para los alumnos del curso.`
          : 'Aviso publicado para los alumnos del curso.'
      );
      await loadCourseWorkspace(selectedCourseId);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error al publicar el aviso.');
    } finally {
      setSavingAnn(false);
    }
  };

  const handleTogglePin = async (ann: CourseAnnouncementRecord) => {
    if (!selectedCourseId) return;
    try {
      await toggleAnnouncementPin(ann.id, !ann.pinned);
      await loadCourseWorkspace(selectedCourseId);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'No se pudo actualizar el fijado.');
    }
  };

  const handleDeleteAnnouncement = async (annId: string) => {
    if (!selectedCourseId) return;
    try {
      await deleteCourseAnnouncement(annId);
      setSuccessMsg('Aviso eliminado.');
      await loadCourseWorkspace(selectedCourseId);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'No se pudo eliminar el aviso.');
    }
  };

  const handleOpenFeedbackEditor = (row: StudentTrackingRow) => {
    setEditingStudentUid(row.studentUid);
    setFeedbackDraft(row.feedback?.message ?? '');
    setErrorMsg(null);
    setSuccessMsg(null);
  };

  const handleSaveFeedback = async (row: StudentTrackingRow) => {
    if (!user || !selectedCourseId) return;
    setSavingFeedback(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      await saveStudentFeedback({
        courseId: selectedCourseId,
        studentUid: row.studentUid,
        studentName: row.studentName,
        message: feedbackDraft,
        instructorUid: user.uid,
        instructorName: user.displayName || 'Docente AULEVORA',
      });
      setEditingStudentUid(null);
      setFeedbackDraft('');
      setSuccessMsg(`Seguimiento guardado para ${row.studentName}.`);
      await loadCourseWorkspace(selectedCourseId);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error al guardar retroalimentación.');
    } finally {
      setSavingFeedback(false);
    }
  };

  if (!authReady || sessionLoading || loadingCourses) {
    return (
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-24">
        <div className="max-w-lg mx-auto nexus-surface rounded-2xl p-8">
          <NexusLoader label="Cargando Panel de Acompañamiento Docente..." />
        </div>
      </div>
    );
  }

  if (!isAuthorizedDocente) {
    return (
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-20">
        <div className="max-w-xl mx-auto rounded-2xl bg-[#101628] border border-[#243049] p-8 text-center space-y-5">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-red-500/15 border border-red-400/35 flex items-center justify-center">
            <Lock className="w-7 h-7 text-red-400" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-white">Acceso exclusivo para Docentes y Administración</h1>
            <p className="text-sm text-[#B8C2D4] leading-relaxed">
              Esta sección está reservada para cuentas con rol <code className="text-[#93C5FD]">docente</code>,{' '}
              <code className="text-[#93C5FD]">INSTRUCTOR</code> o propietario administrador.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate(user ? 'campus' : 'acceso')}
              className="min-h-[44px] px-5 py-2.5 rounded-xl nexus-btn-primary text-sm font-semibold cursor-pointer"
            >
              {user ? 'Ir a Mi Campus' : 'Iniciar sesión con Google'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('inicio')}
              className="min-h-[44px] px-5 py-2.5 rounded-xl nexus-btn-secondary text-sm font-semibold cursor-pointer"
            >
              Volver al inicio
            </button>
            {user && (
              <button
                type="button"
                disabled={signingOut}
                onClick={() => void handleSignOut()}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-500/15 hover:bg-red-500/25 border border-red-400/40 text-red-200 text-sm font-semibold cursor-pointer disabled:opacity-50"
              >
                <LogOut className="w-4 h-4" />
                {signingOut ? 'Saliendo...' : 'Cerrar sesión'}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-6">
      {/* Header */}
      <header className="rounded-2xl bg-[#0F1629]/95 border border-[#243049] p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1D4ED8]/20 border border-[#3B82F6]/35 text-[11px] font-semibold uppercase tracking-wider text-[#93C5FD]">
            <GraduationCap className="w-3.5 h-3.5" />
            Panel Docente · Acompañamiento Opcional
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Control de Cursos, Clases en Vivo y Seguimiento Humano
          </h1>
          <p className="text-xs sm:text-sm text-[#AEB8C6] max-w-2xl leading-relaxed">
            Publica avisos, programa sesiones en vivo opcionales y envía notas de acompañamiento.
            <span className="text-emerald-300 font-medium">
              {' '}La plataforma sigue siendo 100% autogestiva: ninguna clase en vivo bloquea módulos, flashcards ni constancias.
            </span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
          <label className="sr-only" htmlFor="docente-course-select">
            Seleccionar curso
          </label>
          <select
            id="docente-course-select"
            value={selectedCourseId}
            onChange={(e) => {
              setSelectedCourseId(e.target.value);
              resetSessionForm();
              setEditingStudentUid(null);
            }}
            className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#0A1020] border border-[#2A3958] text-sm text-white focus:outline-none focus:border-[#60A5FA] max-w-full sm:max-w-[300px]"
          >
            {availableCourses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.code} · {c.title}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => selectedCourseId && void loadCourseWorkspace(selectedCourseId)}
            disabled={loadingData || !selectedCourseId}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl nexus-btn-secondary text-sm font-semibold cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loadingData ? 'animate-spin' : ''}`} />
            Actualizar
          </button>

          <button
            type="button"
            disabled={signingOut}
            onClick={() => void handleSignOut()}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/15 hover:bg-red-500/25 border border-red-400/40 text-red-200 text-sm font-semibold cursor-pointer whitespace-nowrap disabled:opacity-50"
          >
            <LogOut className="w-4 h-4" />
            {signingOut ? 'Saliendo...' : 'Cerrar sesión'}
          </button>
        </div>
      </header>

      {availableCourses.length === 0 ? (
        <div className="rounded-2xl bg-[#101628] border border-[#243049] p-8 text-center space-y-3">
          <p className="text-base font-semibold text-white">No tienes cursos asignados todavía</p>
          <p className="text-sm text-[#AEB8C6]">
            Solicita al propietario administrador que agregue los identificadores de curso en tu campo{' '}
            <code className="text-[#93C5FD]">assignedCourses</code> o en <code className="text-[#93C5FD]">instructorAssignments</code>.
          </p>
        </div>
      ) : (
        <>
          {/* Smart Teacher-by-Group Directory List */}
          {groupDirectory.length > 0 && (
            <section
              aria-label="Lista inteligente de maestros por grupo"
              className="rounded-2xl bg-[#0F1629]/95 border border-[#243049] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setDirectoryExpanded((prev) => !prev)}
                aria-expanded={directoryExpanded}
                className="w-full min-h-[44px] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-left hover:bg-[#141D35] transition-colors cursor-pointer"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <UserCheck className="w-4 h-4 text-[#60A5FA]" />
                  <span className="text-sm font-bold text-white">
                    Maestros detectados por grupo ({groupDirectory.length}{' '}
                    {groupDirectory.length === 1 ? 'curso' : 'cursos'})
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#1D4ED8]/20 text-[#93C5FD] border border-[#3B82F6]/35">
                    Detección automática en tiempo real
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#93C5FD]">
                  {directoryExpanded ? 'Ocultar lista' : 'Ver lista'}
                  {directoryExpanded ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </span>
              </button>

              {directoryExpanded && (
                <div className="px-5 pb-5 pt-2 border-t border-[#243049]/70 space-y-3">
                  {groupDirectory.length > 3 && (
                    <div className="relative max-w-md">
                      <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="search"
                        value={directorySearch}
                        onChange={(e) => setDirectorySearch(e.target.value)}
                        placeholder="Buscar por curso, código o nombre de maestro..."
                        className="w-full min-h-[44px] pl-10 pr-3.5 py-2 rounded-xl bg-[#0A1020] border border-[#243049] text-xs sm:text-sm text-white placeholder-[#64748B] focus:outline-none focus:border-[#60A5FA]"
                      />
                    </div>
                  )}

                  <div className="divide-y divide-[#243049]/70 rounded-xl border border-[#243049] bg-[#0A1020]/80 overflow-hidden">
                    {filteredDirectory.map((row) => {
                      const isCurrent = row.courseId === selectedCourseId;
                      return (
                        <div
                          key={row.courseId}
                          className={`px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                            isCurrent ? 'bg-[#13203B]/90' : 'hover:bg-[#10192E]'
                          }`}
                        >
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#1D4ED8]/25 text-[#93C5FD] border border-[#3B82F6]/35">
                                {row.courseCode}
                              </span>
                              <span className="text-xs sm:text-sm font-semibold text-white truncate">
                                {row.courseTitle}
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                              {row.instructors.length > 0 ? (
                                row.instructors.map((inst) => (
                                  <span
                                    key={inst.uid}
                                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/15 text-emerald-200 border border-emerald-400/35"
                                  >
                                    <GraduationCap className="w-3 h-3 text-emerald-300" />
                                    {inst.name}
                                    {isSuperAdmin && inst.email ? (
                                      <span className="text-emerald-300/75 hidden sm:inline">
                                        ({inst.email})
                                      </span>
                                    ) : null}
                                  </span>
                                ))
                              ) : (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] text-[#9BA3BE] bg-[#161F36] border border-[#243049]">
                                  Sin maestro asignado (solo administración)
                                </span>
                              )}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setSelectedCourseId(row.courseId);
                              resetSessionForm();
                              setEditingStudentUid(null);
                            }}
                            className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                              isCurrent
                                ? 'bg-[#1D4ED8]/35 text-white border border-[#60A5FA]'
                                : 'nexus-btn-secondary text-[#93C5FD]'
                            }`}
                          >
                            {isCurrent ? 'Grupo seleccionado' : 'Gestionar grupo'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Selected Group Active Teacher Strip */}
          {selectedGroupRow && (
            <div className="rounded-xl bg-[#101628] border border-[#243049] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[#9BA3BE]">Grupo activo:</span>
                <span className="font-bold text-white">
                  {selectedGroupRow.courseCode} · {selectedGroupRow.courseTitle}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[#9BA3BE]">Maestro(s):</span>
                {selectedGroupRow.instructors.length > 0 ? (
                  selectedGroupRow.instructors.map((inst) => (
                    <span
                      key={inst.uid}
                      className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-200 border border-emerald-400/30 font-semibold"
                    >
                      {inst.name}
                    </span>
                  ))
                ) : (
                  <span className="text-[#AEB8C6]">Administración general</span>
                )}
              </div>
            </div>
          )}
          {/* Alerts */}
          {errorMsg && (
            <div className="rounded-xl bg-red-500/15 border border-red-400/40 px-4 py-3 text-sm text-red-200 flex items-center justify-between gap-3">
              <span>{errorMsg}</span>
              <button
                type="button"
                onClick={() => setErrorMsg(null)}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-red-300 hover:text-white cursor-pointer"
                aria-label="Cerrar error"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {successMsg && (
            <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/40 px-4 py-3 text-sm text-emerald-200 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {successMsg}
              </span>
              <button
                type="button"
                onClick={() => setSuccessMsg(null)}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-emerald-300 hover:text-white cursor-pointer"
                aria-label="Cerrar aviso"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* KPI Summary */}
          {selectedCourse && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl bg-[#101628] border border-[#243049] p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#1D4ED8]/20 border border-[#3B82F6]/30 flex items-center justify-center shrink-0">
                  <Video className="w-5 h-5 text-[#60A5FA]" />
                </div>
                <div>
                  <p className="text-xs text-[#9BA3BE]">Clases en vivo opcionales</p>
                  <p className="text-xl font-bold text-white">{liveSessions.length}</p>
                </div>
              </div>
              <div className="rounded-xl bg-[#101628] border border-[#243049] p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center shrink-0">
                  <Bell className="w-5 h-5 text-amber-300" />
                </div>
                <div>
                  <p className="text-xs text-[#9BA3BE]">Avisos publicados</p>
                  <p className="text-xl font-bold text-white">{announcements.length}</p>
                </div>
              </div>
              <div className="rounded-xl bg-[#101628] border border-[#243049] p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5 text-emerald-300" />
                </div>
                <div>
                  <p className="text-xs text-[#9BA3BE]">Alumnos inscritos activos</p>
                  <p className="text-xl font-bold text-white">{students.length}</p>
                </div>
              </div>
            </div>
          )}

          {/* 3-Section Navigation Tabs */}
          <div
            role="tablist"
            aria-label="Secciones del panel docente"
            className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'live'}
              onClick={() => setActiveTab('live')}
              className={`min-h-[44px] px-4 py-3 rounded-xl border text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeTab === 'live'
                  ? 'bg-[#1D4ED8]/25 border-[#60A5FA] text-white'
                  : 'bg-[#0F1629] border-[#243049] text-[#B8C2D4] hover:border-[#3B82F6]/50 hover:text-white'
              }`}
            >
              <Video className="w-4 h-4" />
              1. Clases en Vivo Opcionales
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'announcements'}
              onClick={() => setActiveTab('announcements')}
              className={`min-h-[44px] px-4 py-3 rounded-xl border text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeTab === 'announcements'
                  ? 'bg-[#1D4ED8]/25 border-[#60A5FA] text-white'
                  : 'bg-[#0F1629] border-[#243049] text-[#B8C2D4] hover:border-[#3B82F6]/50 hover:text-white'
              }`}
            >
              <Bell className="w-4 h-4" />
              2. Avisos y Recursos
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'students'}
              onClick={() => setActiveTab('students')}
              className={`min-h-[44px] px-4 py-3 rounded-xl border text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all cursor-pointer ${
                activeTab === 'students'
                  ? 'bg-[#1D4ED8]/25 border-[#60A5FA] text-white'
                  : 'bg-[#0F1629] border-[#243049] text-[#B8C2D4] hover:border-[#3B82F6]/50 hover:text-white'
              }`}
            >
              <HeartHandshake className="w-4 h-4" />
              3. Seguimiento de Alumnos
            </button>
          </div>

          {/* SECTION 1: OPTIONAL LIVE SESSIONS */}
          {activeTab === 'live' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleSaveSession}
                className="lg:col-span-5 rounded-2xl bg-[#101628] border border-[#243049] p-5 sm:p-6 space-y-4 h-fit"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-white flex items-center gap-2">
                    <Plus className="w-4 h-4 text-[#60A5FA]" />
                    {editingSessionId ? 'Editar sesión en vivo' : 'Programar clase en vivo'}
                  </h2>
                  {editingSessionId && (
                    <button
                      type="button"
                      onClick={resetSessionForm}
                      className="min-h-[44px] px-3 text-xs text-[#93C5FD] hover:text-white cursor-pointer"
                    >
                      Cancelar edición
                    </button>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#C4CAD4]" htmlFor="live-title">
                    Título de la sesión *
                  </label>
                  <input
                    id="live-title"
                    type="text"
                    required
                    value={sessionTitle}
                    onChange={(e) => setSessionTitle(e.target.value)}
                    placeholder="Ej. Sesión Q&A: Dudas de Módulo 1 y 2"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#0A1020] border border-[#243049] text-sm text-white placeholder-[#64748B] focus:outline-none focus:border-[#60A5FA]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#C4CAD4]" htmlFor="live-desc">
                    Descripción breve
                  </label>
                  <textarea
                    id="live-desc"
                    rows={2}
                    value={sessionDesc}
                    onChange={(e) => setSessionDesc(e.target.value)}
                    placeholder="Temas a repasar o dinámica de preguntas abiertas..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A1020] border border-[#243049] text-sm text-white placeholder-[#64748B] focus:outline-none focus:border-[#60A5FA]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#C4CAD4]" htmlFor="live-date">
                      Fecha *
                    </label>
                    <input
                      id="live-date"
                      type="date"
                      required
                      value={sessionDate}
                      onChange={(e) => setSessionDate(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#0A1020] border border-[#243049] text-sm text-white focus:outline-none focus:border-[#60A5FA]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#C4CAD4]" htmlFor="live-time">
                      Hora *
                    </label>
                    <input
                      id="live-time"
                      type="time"
                      required
                      value={sessionTime}
                      onChange={(e) => setSessionTime(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#0A1020] border border-[#243049] text-sm text-white focus:outline-none focus:border-[#60A5FA]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#C4CAD4]" htmlFor="live-url">
                    Enlace de transmisión (Google Meet / Zoom / YouTube Live) *
                  </label>
                  <input
                    id="live-url"
                    type="url"
                    required
                    value={sessionMeetingUrl}
                    onChange={(e) => setSessionMeetingUrl(e.target.value)}
                    placeholder="https://meet.google.com/xxx-xxxx-xxx"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#0A1020] border border-[#243049] text-sm text-white placeholder-[#64748B] focus:outline-none focus:border-[#60A5FA]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#C4CAD4]" htmlFor="live-status">
                      Estado
                    </label>
                    <select
                      id="live-status"
                      value={sessionStatus}
                      onChange={(e) => setSessionStatus(e.target.value as OptionalLiveSessionStatus)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#0A1020] border border-[#243049] text-sm text-white focus:outline-none focus:border-[#60A5FA]"
                    >
                      <option value="programada">Programada</option>
                      <option value="en_vivo">En vivo ahora</option>
                      <option value="finalizada">Finalizada</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#C4CAD4]" htmlFor="live-rec">
                      Enlace de grabación (opcional)
                    </label>
                    <input
                      id="live-rec"
                      type="url"
                      value={sessionRecordingUrl}
                      onChange={(e) => setSessionRecordingUrl(e.target.value)}
                      placeholder="https://youtube.com/..."
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#0A1020] border border-[#243049] text-sm text-white placeholder-[#64748B] focus:outline-none focus:border-[#60A5FA]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={savingSession}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl nexus-btn-primary text-sm font-semibold cursor-pointer disabled:opacity-50"
                >
                  {savingSession ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  {editingSessionId ? 'Guardar cambios' : 'Publicar clase opcional'}
                </button>
              </form>

              <div className="lg:col-span-7 space-y-3">
                <h2 className="text-base font-bold text-white">
                  Sesiones del curso ({liveSessions.length})
                </h2>

                {loadingData ? (
                  <div className="rounded-2xl bg-[#101628] border border-[#243049] p-8">
                    <NexusLoader label="Cargando sesiones..." />
                  </div>
                ) : liveSessions.length === 0 ? (
                  <div className="rounded-2xl bg-[#101628] border border-[#243049] p-8 text-center text-sm text-[#9BA3BE]">
                    Aún no hay clases en vivo programadas para este curso. Los alumnos continúan avanzando 100% a su ritmo.
                  </div>
                ) : (
                  liveSessions.map((s) => {
                    const meta = STATUS_META[s.status];
                    return (
                      <article
                        key={s.id}
                        className="rounded-2xl bg-[#101628] border border-[#243049] p-5 space-y-3"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="space-y-1">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${meta.className}`}
                            >
                              {meta.label}
                            </span>
                            <h3 className="text-base font-bold text-white">{s.title}</h3>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleEditSession(s)}
                              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-[#0A1020] border border-[#243049] text-[#93C5FD] hover:text-white hover:border-[#60A5FA] cursor-pointer"
                              aria-label="Editar sesión"
                              title="Editar sesión o agregar grabación"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleDeleteSession(s.id)}
                              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-[#0A1020] border border-[#243049] text-red-300 hover:text-white hover:border-red-400 cursor-pointer"
                              aria-label="Eliminar sesión"
                              title="Eliminar sesión"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {s.description && (
                          <p className="text-sm text-[#B8C2D4] leading-relaxed">{s.description}</p>
                        )}

                        <div className="flex flex-wrap items-center gap-4 text-xs text-[#9BA3BE]">
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarDays className="w-3.5 h-3.5 text-[#60A5FA]" />
                            {s.scheduledDate}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-[#60A5FA]" />
                            {s.startTime} h
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-1">
                          {s.meetingUrl && (
                            <a
                              href={s.meetingUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1D4ED8]/20 hover:bg-[#1D4ED8]/35 border border-[#3B82F6]/40 text-xs font-semibold text-[#93C5FD]"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              Enlace de transmisión
                            </a>
                          )}
                          {s.recordingUrl && (
                            <a
                              href={s.recordingUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-xs font-semibold text-emerald-300"
                            >
                              <PlayCircle className="w-3.5 h-3.5" />
                              Ver grabación
                            </a>
                          )}
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* SECTION 2: ANNOUNCEMENTS & RESOURCES */}
          {activeTab === 'announcements' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleCreateAnnouncement}
                className="lg:col-span-5 rounded-2xl bg-[#101628] border border-[#243049] p-5 sm:p-6 space-y-4 h-fit"
              >
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  Publicar aviso o recurso extra
                </h2>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#C4CAD4]" htmlFor="ann-title">
                    Título del aviso *
                  </label>
                  <input
                    id="ann-title"
                    type="text"
                    required
                    value={annTitle}
                    onChange={(e) => setAnnTitle(e.target.value)}
                    placeholder="Ej. Tip de la semana: cómo practicar el Módulo 2"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#0A1020] border border-[#243049] text-sm text-white placeholder-[#64748B] focus:outline-none focus:border-[#60A5FA]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#C4CAD4]" htmlFor="ann-msg">
                    Mensaje *
                  </label>
                  <textarea
                    id="ann-msg"
                    rows={4}
                    required
                    value={annMessage}
                    onChange={(e) => setAnnMessage(e.target.value)}
                    placeholder="Escribe una recomendación, recordatorio amable o guía complementaria..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A1020] border border-[#243049] text-sm text-white placeholder-[#64748B] focus:outline-none focus:border-[#60A5FA]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#C4CAD4]" htmlFor="ann-url">
                    Enlace externo (opcional)
                  </label>
                  <input
                    id="ann-url"
                    type="url"
                    value={annResourceUrl}
                    onChange={(e) => setAnnResourceUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#0A1020] border border-[#243049] text-sm text-white placeholder-[#64748B] focus:outline-none focus:border-[#60A5FA]"
                  />
                </div>

                {/* Upload PDF guide or Photo */}
                <div className="space-y-2">
                  <label className="text-xs font-medium text-[#C4CAD4] block" htmlFor="ann-file">
                    Subir foto (se comprime sola) o guía PDF (hasta 700 KB directo · o enlace Drive arriba)
                  </label>
                  <label
                    htmlFor="ann-file"
                    className="min-h-[44px] w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-dashed border-[#3B82F6]/50 bg-[#0A1020] hover:bg-[#111B33] text-xs sm:text-sm font-medium text-[#93C5FD] cursor-pointer transition-colors"
                  >
                    <Upload className="w-4 h-4 shrink-0" />
                    {annFile ? 'Cambiar archivo adjunto' : 'Seleccionar PDF o imagen (JPG, PNG, WEBP)'}
                  </label>
                  <input
                    id="ann-file"
                    type="file"
                    accept="application/pdf,image/jpeg,image/png,image/webp"
                    onChange={(e) => handleSelectAnnFile(e.target.files?.[0] ?? null)}
                    className="sr-only"
                  />

                  {annFile && (
                    <div className="rounded-xl bg-[#0A1020] border border-[#243049] p-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        {annFilePreviewUrl ? (
                          <img
                            src={annFilePreviewUrl}
                            alt="Vista previa"
                            className="w-12 h-12 rounded-lg object-cover border border-[#243049] shrink-0"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-red-500/15 border border-red-400/35 flex items-center justify-center shrink-0">
                            <FileText className="w-5 h-5 text-red-300" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-white truncate">{annFile.name}</p>
                          <p className="text-[11px] text-[#9BA3BE]">
                            {(annFile.size / (1024 * 1024)).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSelectAnnFile(null)}
                        aria-label="Quitar archivo adjunto"
                        className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg text-[#9BA3BE] hover:text-white cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                <label className="flex items-center gap-3 min-h-[44px] cursor-pointer text-sm text-[#D1D8E6]">
                  <input
                    type="checkbox"
                    checked={annPinned}
                    onChange={(e) => setAnnPinned(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#3B82F6]"
                  />
                  Fijar aviso arriba en el visor del curso
                </label>

                <button
                  type="submit"
                  disabled={savingAnn}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl nexus-btn-primary text-sm font-semibold cursor-pointer disabled:opacity-50"
                >
                  {savingAnn ? <Loader2 className="w-4 h-4 animate-spin" /> : <Bell className="w-4 h-4" />}
                  Publicar aviso
                </button>
              </form>

              <div className="lg:col-span-7 space-y-3">
                <h2 className="text-base font-bold text-white">
                  Avisos publicados ({announcements.length})
                </h2>

                {announcements.length === 0 ? (
                  <div className="rounded-2xl bg-[#101628] border border-[#243049] p-8 text-center text-sm text-[#9BA3BE]">
                    No hay avisos publicados para este curso todavía.
                  </div>
                ) : (
                  announcements.map((a) => (
                    <article
                      key={a.id}
                      className={`rounded-2xl border p-5 space-y-2.5 ${
                        a.pinned
                          ? 'bg-[#131C33] border-amber-400/40'
                          : 'bg-[#101628] border-[#243049]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          {a.pinned && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-300 border border-amber-400/35">
                              <Pin className="w-3 h-3" />
                              Fijado arriba
                            </span>
                          )}
                          <h3 className="text-base font-bold text-white">{a.title}</h3>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => void handleTogglePin(a)}
                            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-[#0A1020] border border-[#243049] text-amber-300 hover:border-amber-400 cursor-pointer"
                            title={a.pinned ? 'Desfijar aviso' : 'Fijar arriba'}
                            aria-label={a.pinned ? 'Desfijar aviso' : 'Fijar arriba'}
                          >
                            {a.pinned ? <PinOff className="w-4 h-4" /> : <Pin className="w-4 h-4" />}
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDeleteAnnouncement(a.id)}
                            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-[#0A1020] border border-[#243049] text-red-300 hover:border-red-400 cursor-pointer"
                            title="Eliminar aviso"
                            aria-label="Eliminar aviso"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <p className="text-sm text-[#D1D8E6] whitespace-pre-line leading-relaxed">
                        {a.message}
                      </p>

                      <CourseAttachmentPreview
                        attachmentId={a.attachmentId}
                        attachmentUrl={a.attachmentUrl}
                        attachmentName={a.attachmentName}
                        attachmentType={a.attachmentType}
                        altFallback={a.title}
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[#9BA3BE]">
                        <span className="inline-flex items-center gap-1.5">
                          {a.attachmentType === 'image' && <ImageIcon className="w-3.5 h-3.5 text-[#60A5FA]" />}
                          {a.authorName} · {formatShortDate(a.createdAt)}
                        </span>
                        {a.resourceUrl && (
                          <a
                            href={a.resourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1D4ED8]/20 border border-[#3B82F6]/35 text-[#93C5FD] font-semibold"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Abrir recurso
                          </a>
                        )}
                      </div>
                    </article>
                  ))
                )}
              </div>
            </div>
          )}

          {/* SECTION 3: HUMAN STUDENT TRACKING & FEEDBACK */}
          {activeTab === 'students' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-bold text-white">
                  Alumnos inscritos en {selectedCourse?.code} ({students.length})
                </h2>
                <p className="text-xs text-[#9BA3BE]">
                  Envía notas cálidas de acompañamiento visibles únicamente para cada estudiante en su curso.
                </p>
              </div>

              {loadingData ? (
                <div className="rounded-2xl bg-[#101628] border border-[#243049] p-8">
                  <NexusLoader label="Cargando avance de estudiantes..." />
                </div>
              ) : students.length === 0 ? (
                <div className="rounded-2xl bg-[#101628] border border-[#243049] p-8 text-center text-sm text-[#9BA3BE]">
                  Aún no hay alumnos con acceso activo en este curso.
                </div>
              ) : (
                <div className="space-y-3">
                  {students.map((row) => {
                    const isEditing = editingStudentUid === row.studentUid;
                    return (
                      <article
                        key={row.studentUid}
                        className="rounded-2xl bg-[#101628] border border-[#243049] p-5 space-y-4"
                      >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="space-y-1 min-w-0">
                            <h3 className="text-base font-bold text-white truncate">
                              {row.studentName}
                            </h3>
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#9BA3BE]">
                              {row.studentEmail && <span>{row.studentEmail}</span>}
                              <span>Última actividad: {formatShortDate(row.lastActivityAt)}</span>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-3">
                            <div className="min-w-[140px]">
                              <div className="flex items-center justify-between text-xs mb-1">
                                <span className="text-[#9BA3BE]">Avance</span>
                                <span className="font-semibold text-white">
                                  {row.progressPercent}% ({row.completedModulesCount}/6)
                                </span>
                              </div>
                              <div className="h-2 rounded-full bg-[#1C2640] overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-gradient-to-r from-[#3B82F6] to-[#38BDF8]"
                                  style={{ width: `${row.progressPercent}%` }}
                                />
                              </div>
                            </div>

                            <div className="px-3 py-1.5 rounded-xl bg-[#0A1020] border border-[#243049] text-xs">
                              <span className="text-[#9BA3BE] block text-[10px]">Evaluación</span>
                              <span className="font-bold text-white">
                                {row.finalScorePercent !== null ? `${row.finalScorePercent}%` : 'Pendiente'}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() =>
                                isEditing
                                  ? setEditingStudentUid(null)
                                  : handleOpenFeedbackEditor(row)
                              }
                              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl nexus-btn-primary text-xs font-semibold cursor-pointer"
                            >
                              <MessageSquareHeart className="w-4 h-4" />
                              {row.feedback ? 'Editar nota' : 'Escribir seguimiento'}
                            </button>

                            {row.studentEmail && (
                              <a
                                href={`mailto:${row.studentEmail}?subject=${encodeURIComponent(
                                  `Acompañamiento AULEVORA — ${selectedCourse?.title ?? ''}`
                                )}`}
                                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-[#0A1020] border border-[#243049] text-[#93C5FD] hover:text-white hover:border-[#60A5FA]"
                                title="Contactar por correo"
                                aria-label={`Contactar por correo a ${row.studentName}`}
                              >
                                <Mail className="w-4 h-4" />
                              </a>
                            )}
                          </div>
                        </div>

                        {row.feedback && !isEditing && (
                          <div className="rounded-xl bg-[#131F36] border border-[#3B82F6]/30 p-3.5 text-xs sm:text-sm text-[#D8E2F3] space-y-1">
                            <p className="text-[11px] font-semibold text-[#93C5FD]">
                              Nota actual ({row.feedback.instructorName} ·{' '}
                              {formatShortDate(row.feedback.updatedAt ?? row.feedback.createdAt)}):
                            </p>
                            <p className="whitespace-pre-line">{row.feedback.message}</p>
                          </div>
                        )}

                        {isEditing && (
                          <div className="rounded-xl bg-[#0A1020] border border-[#3B82F6]/45 p-4 space-y-3">
                            <label
                              htmlFor={`fb-${row.studentUid}`}
                              className="text-xs font-semibold text-[#93C5FD] block"
                            >
                              Nota personalizada de acompañamiento para {row.studentName}
                            </label>
                            <textarea
                              id={`fb-${row.studentUid}`}
                              rows={3}
                              value={feedbackDraft}
                              onChange={(e) => setFeedbackDraft(e.target.value)}
                              placeholder="Ej. ¡Excelente avance en el Módulo 2! Te sugiero repasar las flashcards antes de presentar tu evaluación final."
                              className="w-full px-3.5 py-2.5 rounded-xl bg-[#101628] border border-[#243049] text-sm text-white placeholder-[#64748B] focus:outline-none focus:border-[#60A5FA]"
                            />
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                disabled={savingFeedback}
                                onClick={() => void handleSaveFeedback(row)}
                                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl nexus-btn-primary text-xs font-semibold cursor-pointer disabled:opacity-50"
                              >
                                {savingFeedback ? (
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                  <Save className="w-4 h-4" />
                                )}
                                Guardar retroalimentación
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingStudentUid(null)}
                                className="min-h-[44px] px-4 py-2 rounded-xl nexus-btn-secondary text-xs font-semibold cursor-pointer"
                              >
                                Cancelar
                              </button>
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
