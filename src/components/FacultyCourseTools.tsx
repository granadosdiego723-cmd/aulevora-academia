import { useState } from 'react';
import {
  Award,
  CalendarDays,
  Edit3,
  ExternalLink,
  FileCheck2,
  Layers,
  Loader2,
  PlayCircle,
  Trash2,
  Video,
} from 'lucide-react';
import {
  deleteCourseAssessmentApi,
  deleteCourseLessonApi,
  deleteLiveSessionApi,
  saveCourseAssessmentApi,
  saveCourseGradeApi,
  saveCourseLessonApi,
  saveLiveSessionApi,
} from '../services/rbacService';
import type {
  AssessmentType,
  AttendanceStatus,
  CourseAssessmentRecord,
  CourseAuthorizationRecord,
  CourseGradeRecord,
  CourseLessonRecord,
  CourseLiveSessionRecord,
  LiveSessionStatus,
  LiveSessionType,
} from '../types/academy';

interface FacultyCourseToolsProps {
  courseId: string;
  activeSubTab: 'lessons' | 'assessments' | 'grades' | 'live';
  lessons: CourseLessonRecord[];
  assessments: CourseAssessmentRecord[];
  grades: CourseGradeRecord[];
  liveSessions: CourseLiveSessionRecord[];
  activeRoster: CourseAuthorizationRecord[];
  onReload: () => Promise<void>;
  onFeedback: (msg: string) => void;
  onError: (msg: string) => void;
}

const ASSESSMENT_TYPES: AssessmentType[] = [
  'Quiz',
  'Proyecto práctico',
  'Entrega final',
  'Rúbrica',
];

const SESSION_TYPES: LiveSessionType[] = ['Sesión LIVE', 'Clase regular', 'Tutoría'];

export function FacultyCourseTools({
  courseId,
  activeSubTab,
  lessons,
  assessments,
  grades,
  liveSessions,
  activeRoster,
  onReload,
  onFeedback,
  onError,
}: FacultyCourseToolsProps) {
  const [busyId, setBusyId] = useState<string | null>(null);

  // Lesson form
  const [moduleCode, setModuleCode] = useState('M1');
  const [moduleTitle, setModuleTitle] = useState('');
  const [lessonTitle, setLessonTitle] = useState('');
  const [lessonContent, setLessonContent] = useState('');
  const [lessonOrder, setLessonOrder] = useState('1');
  const [lessonDuration, setLessonDuration] = useState('35');
  const [lessonStatus, setLessonStatus] = useState<'draft' | 'published'>('published');

  // Assessment form
  const [assTitle, setAssTitle] = useState('');
  const [assType, setAssType] = useState<AssessmentType>('Proyecto práctico');
  const [assMaxScore, setAssMaxScore] = useState('100');
  const [assDueDate, setAssDueDate] = useState('Semana 2');
  const [assStatus, setAssStatus] = useState<'draft' | 'published'>('published');
  const [assInstructions, setAssInstructions] = useState('');

  // Grade form
  const [gradeAssessmentId, setGradeAssessmentId] = useState('');
  const [gradeStudentUid, setGradeStudentUid] = useState('');
  const [gradeScore, setGradeScore] = useState('90');
  const [gradeProgress, setGradeProgress] = useState('50');
  const [gradeAttendance, setGradeAttendance] = useState<AttendanceStatus>('asistio');
  const [gradeFeedback, setGradeFeedback] = useState('');

  // Live session form (supports creating & editing + recordingUrl)
  const [editingSessionId, setEditingSessionId] = useState<string | null>(null);
  const [sessTitle, setSessTitle] = useState('');
  const [sessType, setSessType] = useState<LiveSessionType>('Sesión LIVE');
  const [sessDate, setSessDate] = useState('');
  const [sessTime, setSessTime] = useState('19:00');
  const [sessDuration, setSessDuration] = useState('60');
  const [sessUrl, setSessUrl] = useState('');
  const [sessRecordingUrl, setSessRecordingUrl] = useState('');
  const [sessNotes, setSessNotes] = useState('');
  const [sessStatus, setSessStatus] = useState<LiveSessionStatus>('scheduled');

  const effectiveAssessmentId = gradeAssessmentId || assessments[0]?.id || '';
  const effectiveStudentUid = gradeStudentUid || activeRoster[0]?.studentUid || '';

  const handleSaveLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyId('save-lesson');
    try {
      await saveCourseLessonApi({
        courseId,
        moduleCode: moduleCode.trim().toUpperCase(),
        moduleTitle: moduleTitle.trim(),
        title: lessonTitle.trim(),
        content: lessonContent.trim(),
        orderIndex: Math.max(1, Number(lessonOrder) || 1),
        durationMinutes: Math.max(5, Number(lessonDuration) || 30),
        status: lessonStatus,
      });
      setLessonTitle('');
      setLessonContent('');
      onFeedback('Lección guardada en el curso asignado.');
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error guardando lección.');
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleLesson = async (lesson: CourseLessonRecord) => {
    setBusyId(lesson.id);
    try {
      const nextStatus = lesson.status === 'published' ? 'draft' : 'published';
      await saveCourseLessonApi({
        id: lesson.id,
        courseId,
        moduleCode: lesson.moduleCode,
        moduleTitle: lesson.moduleTitle,
        title: lesson.title,
        content: lesson.content,
        orderIndex: lesson.orderIndex,
        durationMinutes: lesson.durationMinutes,
        status: nextStatus,
      });
      onFeedback(`Lección actualizada a ${nextStatus === 'published' ? 'Publicada' : 'Borrador'}.`);
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error actualizando lección.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteLesson = async (lessonId: string) => {
    setBusyId(lessonId);
    try {
      await deleteCourseLessonApi(courseId, lessonId);
      onFeedback('Lección eliminada.');
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error eliminando lección.');
    } finally {
      setBusyId(null);
    }
  };

  const handleSaveAssessment = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyId('save-ass');
    try {
      await saveCourseAssessmentApi({
        courseId,
        title: assTitle.trim(),
        assessmentType: assType,
        instructions: assInstructions.trim(),
        maxScore: Math.max(1, Number(assMaxScore) || 100),
        dueDateLabel: assDueDate.trim(),
        status: assStatus,
      });
      setAssTitle('');
      setAssInstructions('');
      onFeedback('Evaluación creada en el curso.');
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error creando evaluación.');
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleAssessment = async (ass: CourseAssessmentRecord) => {
    setBusyId(ass.id);
    try {
      const nextStatus = ass.status === 'published' ? 'draft' : 'published';
      await saveCourseAssessmentApi({
        id: ass.id,
        courseId,
        title: ass.title,
        assessmentType: ass.assessmentType,
        instructions: ass.instructions,
        maxScore: ass.maxScore,
        dueDateLabel: ass.dueDateLabel,
        status: nextStatus,
      });
      onFeedback(`Evaluación actualizada a ${nextStatus === 'published' ? 'Publicada' : 'Borrador'}.`);
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error actualizando evaluación.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteAssessment = async (assessmentId: string) => {
    setBusyId(assessmentId);
    try {
      await deleteCourseAssessmentApi(courseId, assessmentId);
      onFeedback('Evaluación eliminada.');
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error eliminando evaluación.');
    } finally {
      setBusyId(null);
    }
  };

  const handleSaveGrade = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!effectiveAssessmentId || !effectiveStudentUid) {
      onError('Necesitas al menos una evaluación y un estudiante autorizado para calificar.');
      return;
    }
    setBusyId('save-grade');
    try {
      await saveCourseGradeApi({
        courseId,
        assessmentId: effectiveAssessmentId,
        studentUid: effectiveStudentUid,
        score: Math.max(0, Number(gradeScore) || 0),
        progressPercent: Math.min(100, Math.max(0, Number(gradeProgress) || 0)),
        attendanceStatus: gradeAttendance,
        feedback: gradeFeedback.trim(),
      });
      setGradeFeedback('');
      onFeedback('Calificación y seguimiento académico guardados. Visible para el estudiante en AULEVORA CAMPUS.');
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error guardando calificación.');
    } finally {
      setBusyId(null);
    }
  };

  const handleStartEditSession = (s: CourseLiveSessionRecord) => {
    setEditingSessionId(s.id);
    setSessTitle(s.title);
    setSessType(s.sessionType);
    setSessDate(s.scheduledDate);
    setSessTime(s.startTime);
    setSessDuration(String(s.durationMinutes || 60));
    setSessUrl(s.meetingUrl || '');
    setSessRecordingUrl(s.recordingUrl || '');
    setSessNotes(s.notes || '');
    setSessStatus(s.status);
  };

  const handleCancelEditSession = () => {
    setEditingSessionId(null);
    setSessTitle('');
    setSessType('Sesión LIVE');
    setSessDate('');
    setSessTime('19:00');
    setSessDuration('60');
    setSessUrl('');
    setSessRecordingUrl('');
    setSessNotes('');
    setSessStatus('scheduled');
  };

  const handleSaveSession = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyId('save-session');
    try {
      const wasEditing = Boolean(editingSessionId);
      await saveLiveSessionApi({
        id: editingSessionId || undefined,
        courseId,
        title: sessTitle.trim(),
        sessionType: sessType,
        scheduledDate: sessDate.trim(),
        startTime: sessTime.trim(),
        durationMinutes: Math.max(15, Number(sessDuration) || 60),
        meetingUrl: sessUrl.trim() || undefined,
        recordingUrl: sessRecordingUrl.trim() || undefined,
        notes: sessNotes.trim() || undefined,
        status: sessStatus,
      });
      handleCancelEditSession();
      onFeedback(
        wasEditing
          ? 'Sesión en vivo actualizada (incluyendo estado y grabación).'
          : 'Sesión en vivo opcional agendada. Ya es visible para los alumnos del curso.'
      );
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error guardando sesión.');
    } finally {
      setBusyId(null);
    }
  };

  const handleUpdateSessionStatus = async (
    s: CourseLiveSessionRecord,
    nextStatus: LiveSessionStatus
  ) => {
    setBusyId(s.id);
    try {
      await saveLiveSessionApi({
        id: s.id,
        courseId,
        title: s.title,
        sessionType: s.sessionType,
        scheduledDate: s.scheduledDate,
        startTime: s.startTime,
        durationMinutes: s.durationMinutes,
        meetingUrl: s.meetingUrl,
        recordingUrl: s.recordingUrl,
        notes: s.notes,
        status: nextStatus,
      });
      const label =
        nextStatus === 'live'
          ? 'En vivo'
          : nextStatus === 'completed'
          ? 'Finalizada'
          : nextStatus === 'scheduled'
          ? 'Programada'
          : 'Cancelada';
      onFeedback(`Estado de "${s.title}" actualizado a ${label}.`);
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error actualizando sesión.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteSession = async (sessionId: string) => {
    setBusyId(sessionId);
    try {
      await deleteLiveSessionApi(courseId, sessionId);
      onFeedback('Sesión eliminada del calendario.');
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error eliminando sesión.');
    } finally {
      setBusyId(null);
    }
  };

  if (activeSubTab === 'lessons') {
    return (
      <div className="space-y-6">
        <form
          onSubmit={handleSaveLesson}
          className="bg-[#101426] hairline-border rounded-xl p-6 space-y-4"
        >
          <div className="flex items-center gap-2 text-[#00E5FF]">
            <Layers className="w-4 h-4" />
            <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
              Crear módulo / lección del curso
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-2 space-y-1.5">
              <label htmlFor="les-mcode" className="block text-xs text-[#9BA3BE]">Módulo *</label>
              <input
                id="les-mcode"
                type="text"
                required
                maxLength={16}
                value={moduleCode}
                onChange={(e) => setModuleCode(e.target.value)}
                placeholder="M1"
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border font-mono-tabular"
              />
            </div>
            <div className="md:col-span-4 space-y-1.5">
              <label htmlFor="les-mtitle" className="block text-xs text-[#9BA3BE]">Nombre del módulo *</label>
              <input
                id="les-mtitle"
                type="text"
                required
                maxLength={140}
                value={moduleTitle}
                onChange={(e) => setModuleTitle(e.target.value)}
                placeholder="Ej. Fundamentos prácticos"
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              />
            </div>
            <div className="md:col-span-6 space-y-1.5">
              <label htmlFor="les-title" className="block text-xs text-[#9BA3BE]">Título de la lección *</label>
              <input
                id="les-title"
                type="text"
                required
                maxLength={140}
                value={lessonTitle}
                onChange={(e) => setLessonTitle(e.target.value)}
                placeholder="Ej. Sesión 1: Tu primer flujo paso a paso"
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              />
            </div>
            <div className="md:col-span-2 space-y-1.5">
              <label htmlFor="les-ord" className="block text-xs text-[#9BA3BE]">Orden</label>
              <input
                id="les-ord"
                type="number"
                min={1}
                value={lessonOrder}
                onChange={(e) => setLessonOrder(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border font-mono-tabular"
              />
            </div>
            <div className="md:col-span-2 space-y-1.5">
              <label htmlFor="les-dur" className="block text-xs text-[#9BA3BE]">Minutos</label>
              <input
                id="les-dur"
                type="number"
                min={5}
                value={lessonDuration}
                onChange={(e) => setLessonDuration(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border font-mono-tabular"
              />
            </div>
            <div className="md:col-span-3 space-y-1.5">
              <label htmlFor="les-st" className="block text-xs text-[#9BA3BE]">Estado</label>
              <select
                id="les-st"
                value={lessonStatus}
                onChange={(e) => setLessonStatus(e.target.value as 'draft' | 'published')}
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              >
                <option value="published" className="bg-[#090B14]">Publicada (visible en Campus)</option>
                <option value="draft" className="bg-[#090B14]">Borrador (solo docente)</option>
              </select>
            </div>
            <div className="md:col-span-12 space-y-1.5">
              <label htmlFor="les-content" className="block text-xs text-[#9BA3BE]">
                Contenido y objetivos de la lección *
              </label>
              <textarea
                id="les-content"
                rows={3}
                required
                maxLength={2500}
                value={lessonContent}
                onChange={(e) => setLessonContent(e.target.value)}
                placeholder="Explica los temas clave y ejercicios prácticos opcionales de esta lección..."
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={busyId === 'save-lesson'}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] text-sm font-medium text-[#F4F5FA] cursor-pointer disabled:opacity-50"
          >
            {busyId === 'save-lesson' && <Loader2 className="w-4 h-4 animate-spin" />}
            Guardar lección
          </button>
        </form>

        <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
          <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
            <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
              Lecciones creadas ({lessons.length})
            </h3>
          </div>
          {lessons.length === 0 ? (
            <div className="p-6 text-sm text-[#9BA3BE]">
              Aún no has creado lecciones personalizadas en este curso.
            </div>
          ) : (
            <div className="divide-y divide-[rgba(244,245,250,0.08)]">
              {lessons.map((les) => (
                <div key={les.id} className="p-5 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                      <p className="font-mono-tabular text-[11px] text-[#00E5FF]">
                        {les.moduleCode} · {les.moduleTitle} · #{les.orderIndex} · {les.durationMinutes} min
                      </p>
                      <p className="font-display text-sm font-semibold text-[#F4F5FA]">{les.title}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={busyId === les.id}
                        onClick={() => void handleToggleLesson(les)}
                        className="px-2.5 py-1 rounded bg-[#090B14] text-xs text-[#F4F5FA] hairline-border cursor-pointer"
                      >
                        {les.status === 'published' ? 'Publicada (ocultar)' : 'Borrador (publicar)'}
                      </button>
                      <button
                        type="button"
                        disabled={busyId === les.id}
                        onClick={() => void handleDeleteLesson(les.id)}
                        className="p-1.5 text-[#9BA3BE] hover:text-[#FF8A8A] cursor-pointer"
                        aria-label={`Eliminar ${les.title}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-[#9BA3BE] whitespace-pre-line">{les.content}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    );
  }

  if (activeSubTab === 'assessments') {
    return (
      <div className="space-y-6">
        <form
          onSubmit={handleSaveAssessment}
          className="bg-[#101426] hairline-border rounded-xl p-6 space-y-4"
        >
          <div className="flex items-center gap-2 text-[#C83DFF]">
            <FileCheck2 className="w-4 h-4" />
            <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
              Crear evaluación para este curso
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-5 space-y-1.5">
              <label htmlFor="f-ass-t" className="block text-xs text-[#9BA3BE]">Título *</label>
              <input
                id="f-ass-t"
                type="text"
                required
                maxLength={140}
                value={assTitle}
                onChange={(e) => setAssTitle(e.target.value)}
                placeholder="Ej. Taller evaluado: Prompt estructurado"
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              />
            </div>
            <div className="md:col-span-3 space-y-1.5">
              <label htmlFor="f-ass-type" className="block text-xs text-[#9BA3BE]">Tipo</label>
              <select
                id="f-ass-type"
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
              <label htmlFor="f-ass-max" className="block text-xs text-[#9BA3BE]">Puntaje máx.</label>
              <input
                id="f-ass-max"
                type="number"
                min={1}
                max={1000}
                value={assMaxScore}
                onChange={(e) => setAssMaxScore(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border font-mono-tabular"
              />
            </div>
            <div className="md:col-span-2 space-y-1.5">
              <label htmlFor="f-ass-st" className="block text-xs text-[#9BA3BE]">Estado</label>
              <select
                id="f-ass-st"
                value={assStatus}
                onChange={(e) => setAssStatus(e.target.value as 'draft' | 'published')}
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              >
                <option value="published" className="bg-[#090B14]">Publicada</option>
                <option value="draft" className="bg-[#090B14]">Borrador</option>
              </select>
            </div>
            <div className="md:col-span-4 space-y-1.5">
              <label htmlFor="f-ass-due" className="block text-xs text-[#9BA3BE]">Fecha / Semana límite *</label>
              <input
                id="f-ass-due"
                type="text"
                required
                maxLength={48}
                value={assDueDate}
                onChange={(e) => setAssDueDate(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              />
            </div>
            <div className="md:col-span-8 space-y-1.5">
              <label htmlFor="f-ass-ins" className="block text-xs text-[#9BA3BE]">Instrucciones y criterios *</label>
              <input
                id="f-ass-ins"
                type="text"
                required
                maxLength={1500}
                value={assInstructions}
                onChange={(e) => setAssInstructions(e.target.value)}
                placeholder="Detalla qué debe entregar el estudiante y cómo se calificará..."
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={busyId === 'save-ass'}
            className="px-5 py-2.5 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] text-sm font-medium text-[#F4F5FA] cursor-pointer disabled:opacity-50"
          >
            {busyId === 'save-ass' ? 'Guardando...' : 'Crear evaluación'}
          </button>
        </form>

        <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
          <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
            <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
              Evaluaciones del curso ({assessments.length})
            </h3>
          </div>
          {assessments.length === 0 ? (
            <div className="p-6 text-sm text-[#9BA3BE]">Sin evaluaciones creadas todavía.</div>
          ) : (
            <div className="divide-y divide-[rgba(244,245,250,0.08)]">
              {assessments.map((a) => (
                <div key={a.id} className="p-5 space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="font-mono-tabular text-[11px] text-[#00E5FF]">
                        {a.assessmentType} · Máx {a.maxScore} pts · Entrega: {a.dueDateLabel}
                      </p>
                      <p className="font-display text-sm font-semibold text-[#F4F5FA]">{a.title}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={busyId === a.id}
                        onClick={() => void handleToggleAssessment(a)}
                        className="px-2.5 py-1 rounded bg-[#090B14] text-xs text-[#F4F5FA] hairline-border cursor-pointer"
                      >
                        {a.status === 'published' ? 'Publicada' : 'Borrador'}
                      </button>
                      <button
                        type="button"
                        disabled={busyId === a.id}
                        onClick={() => void handleDeleteAssessment(a.id)}
                        className="p-1.5 text-[#9BA3BE] hover:text-[#FF8A8A] cursor-pointer"
                        aria-label={`Eliminar ${a.title}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-[#9BA3BE]">{a.instructions}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    );
  }

  if (activeSubTab === 'grades') {
    return (
      <div className="space-y-6">
        <form
          onSubmit={handleSaveGrade}
          className="bg-[#101426] hairline-border rounded-xl p-6 space-y-4"
        >
          <div className="flex items-center gap-2 text-[#00E5FF]">
            <Award className="w-4 h-4" />
            <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
              Registrar calificación y seguimiento académico
            </h3>
          </div>
          {assessments.length === 0 || activeRoster.length === 0 ? (
            <p className="text-xs text-[#9BA3BE]">
              Para registrar calificaciones necesitas al menos una evaluación creada y un estudiante autorizado en este curso.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-6 space-y-1.5">
                <label htmlFor="gr-ass" className="block text-xs text-[#9BA3BE]">Evaluación</label>
                <select
                  id="gr-ass"
                  value={effectiveAssessmentId}
                  onChange={(e) => setGradeAssessmentId(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                >
                  {assessments.map((a) => (
                    <option key={a.id} value={a.id} className="bg-[#090B14]">
                      {a.title} (Máx {a.maxScore})
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-6 space-y-1.5">
                <label htmlFor="gr-stu" className="block text-xs text-[#9BA3BE]">Estudiante autorizado</label>
                <select
                  id="gr-stu"
                  value={effectiveStudentUid}
                  onChange={(e) => setGradeStudentUid(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                >
                  {activeRoster.map((s) => (
                    <option key={s.studentUid} value={s.studentUid} className="bg-[#090B14]">
                      {s.studentName}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2 space-y-1.5">
                <label htmlFor="gr-score" className="block text-xs text-[#9BA3BE]">Puntaje</label>
                <input
                  id="gr-score"
                  type="number"
                  min={0}
                  step="0.5"
                  value={gradeScore}
                  onChange={(e) => setGradeScore(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border font-mono-tabular"
                />
              </div>
              <div className="md:col-span-2 space-y-1.5">
                <label htmlFor="gr-prog" className="block text-xs text-[#9BA3BE]">Avance %</label>
                <input
                  id="gr-prog"
                  type="number"
                  min={0}
                  max={100}
                  value={gradeProgress}
                  onChange={(e) => setGradeProgress(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border font-mono-tabular"
                />
              </div>
              <div className="md:col-span-3 space-y-1.5">
                <label htmlFor="gr-att" className="block text-xs text-[#9BA3BE]">Asistencia</label>
                <select
                  id="gr-att"
                  value={gradeAttendance}
                  onChange={(e) => setGradeAttendance(e.target.value as AttendanceStatus)}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                >
                  <option value="asistio" className="bg-[#090B14]">Asistió</option>
                  <option value="pendiente" className="bg-[#090B14]">Pendiente</option>
                  <option value="ausente" className="bg-[#090B14]">Ausente</option>
                </select>
              </div>
              <div className="md:col-span-5 space-y-1.5">
                <label htmlFor="gr-fb" className="block text-xs text-[#9BA3BE]">Retroalimentación docente</label>
                <input
                  id="gr-fb"
                  type="text"
                  maxLength={600}
                  value={gradeFeedback}
                  onChange={(e) => setGradeFeedback(e.target.value)}
                  placeholder="Comentarios breves de mejora o reconocimiento..."
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                />
              </div>
            </div>
          )}
          {assessments.length > 0 && activeRoster.length > 0 && (
            <button
              type="submit"
              disabled={busyId === 'save-grade'}
              className="px-5 py-2.5 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] text-sm font-medium text-[#F4F5FA] cursor-pointer disabled:opacity-50"
            >
              {busyId === 'save-grade' ? 'Guardando...' : 'Guardar calificación'}
            </button>
          )}
        </form>

        <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
          <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
            <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
              Registro de calificaciones y seguimiento ({grades.length})
            </h3>
          </div>
          {grades.length === 0 ? (
            <div className="p-6 text-sm text-[#9BA3BE]">No hay calificaciones registradas aún.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[rgba(244,245,250,0.09)] text-xs font-mono-tabular text-[#9BA3BE]">
                    <th className="py-3 px-5 font-medium">Estudiante</th>
                    <th className="py-3 px-4 font-medium">Evaluación</th>
                    <th className="py-3 px-4 font-medium">Nota</th>
                    <th className="py-3 px-4 font-medium">Avance / Asistencia</th>
                    <th className="py-3 px-5 font-medium">Retroalimentación</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(244,245,250,0.07)] text-sm">
                  {grades.map((g) => (
                    <tr key={g.id}>
                      <td className="py-3 px-5 font-medium text-[#F4F5FA]">{g.studentName}</td>
                      <td className="py-3 px-4 text-xs text-[#9BA3BE]">{g.assessmentTitle}</td>
                      <td className="py-3 px-4 font-mono-tabular text-xs text-[#00E5FF]">
                        {g.score}/{g.maxScore}
                      </td>
                      <td className="py-3 px-4 font-mono-tabular text-xs text-[#F4F5FA]">
                        {g.progressPercent}% · {g.attendanceStatus}
                      </td>
                      <td className="py-3 px-5 text-xs text-[#9BA3BE]">{g.feedback || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    );
  }

  // Live Sessions & Class Calendar (100% Optional Accompaniment)
  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSaveSession}
        className="bg-[#101426] hairline-border rounded-xl p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#00E5FF]">
              <Video className="w-4 h-4" />
              <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                {editingSessionId
                  ? 'Editar clase en vivo / agregar grabación'
                  : 'Programar clase en vivo opcional'}
              </h3>
            </div>
            <p className="text-xs text-[#9BA3BE]">
              Las sesiones en vivo son 100 % opcionales: enriquecen el acompañamiento pero nunca bloquean el avance, las flashcards ni la constancia del alumno.
            </p>
          </div>
          {editingSessionId && (
            <button
              type="button"
              onClick={handleCancelEditSession}
              className="min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-medium bg-[#090B14] text-[#9BA3BE] hover:text-white hairline-border cursor-pointer self-start sm:self-auto"
            >
              Cancelar edición
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-5 space-y-1.5">
            <label htmlFor="ls-title" className="block text-xs text-[#9BA3BE]">Título de la sesión *</label>
            <input
              id="ls-title"
              type="text"
              required
              maxLength={140}
              value={sessTitle}
              onChange={(e) => setSessTitle(e.target.value)}
              placeholder="Ej. Sesión de dudas y práctica guiada — Módulo 1"
              className="w-full min-h-[44px] px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
            />
          </div>
          <div className="md:col-span-3 space-y-1.5">
            <label htmlFor="ls-type" className="block text-xs text-[#9BA3BE]">Tipo</label>
            <select
              id="ls-type"
              value={sessType}
              onChange={(e) => setSessType(e.target.value as LiveSessionType)}
              className="w-full min-h-[44px] px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
            >
              {SESSION_TYPES.map((t) => (
                <option key={t} value={t} className="bg-[#090B14]">{t}</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2 space-y-1.5">
            <label htmlFor="ls-date" className="block text-xs text-[#9BA3BE]">Fecha *</label>
            <input
              id="ls-date"
              type="date"
              required
              value={sessDate}
              onChange={(e) => setSessDate(e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border font-mono-tabular"
            />
          </div>
          <div className="md:col-span-2 space-y-1.5">
            <label htmlFor="ls-time" className="block text-xs text-[#9BA3BE]">Hora *</label>
            <input
              id="ls-time"
              type="time"
              required
              value={sessTime}
              onChange={(e) => setSessTime(e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border font-mono-tabular"
            />
          </div>
          <div className="md:col-span-2 space-y-1.5">
            <label htmlFor="ls-dur" className="block text-xs text-[#9BA3BE]">Duración (min)</label>
            <input
              id="ls-dur"
              type="number"
              min={15}
              max={360}
              value={sessDuration}
              onChange={(e) => setSessDuration(e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border font-mono-tabular"
            />
          </div>
          <div className="md:col-span-5 space-y-1.5">
            <label htmlFor="ls-url" className="block text-xs text-[#9BA3BE]">
              Enlace en vivo (Google Meet / Zoom / YouTube Live)
            </label>
            <input
              id="ls-url"
              type="url"
              maxLength={500}
              value={sessUrl}
              onChange={(e) => setSessUrl(e.target.value)}
              placeholder="https://meet.google.com/... o https://zoom.us/..."
              className="w-full min-h-[44px] px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
            />
          </div>
          <div className="md:col-span-5 space-y-1.5">
            <label htmlFor="ls-rec" className="block text-xs text-[#9BA3BE]">
              Enlace de grabación HTTPS (opcional, al terminar)
            </label>
            <input
              id="ls-rec"
              type="url"
              maxLength={500}
              value={sessRecordingUrl}
              onChange={(e) => setSessRecordingUrl(e.target.value)}
              placeholder="https://youtu.be/... o https://drive.google.com/..."
              className="w-full min-h-[44px] px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
            />
          </div>
          <div className="md:col-span-3 space-y-1.5">
            <label htmlFor="ls-st" className="block text-xs text-[#9BA3BE]">Estado</label>
            <select
              id="ls-st"
              value={sessStatus}
              onChange={(e) => setSessStatus(e.target.value as LiveSessionStatus)}
              className="w-full min-h-[44px] px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
            >
              <option value="scheduled" className="bg-[#090B14]">Programada</option>
              <option value="live" className="bg-[#090B14]">En vivo</option>
              <option value="completed" className="bg-[#090B14]">Finalizada</option>
              <option value="cancelled" className="bg-[#090B14]">Cancelada</option>
            </select>
          </div>
          <div className="md:col-span-9 space-y-1.5">
            <label htmlFor="ls-notes" className="block text-xs text-[#9BA3BE]">Descripción breve / temas a tratar</label>
            <input
              id="ls-notes"
              type="text"
              maxLength={600}
              value={sessNotes}
              onChange={(e) => setSessNotes(e.target.value)}
              placeholder="Resumen rápido de la sesión o materiales recomendados"
              className="w-full min-h-[44px] px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={busyId === 'save-session'}
          className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] text-sm font-medium text-[#F4F5FA] cursor-pointer disabled:opacity-50"
        >
          {busyId === 'save-session'
            ? 'Guardando...'
            : editingSessionId
            ? 'Guardar cambios de sesión'
            : 'Agendar clase en vivo'}
        </button>
      </form>

      <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
        <div className="p-5 border-b border-[rgba(244,245,250,0.09)] flex items-center gap-2">
          <CalendarDays className="w-4 h-4 text-[#00E5FF]" />
          <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
            Clases en vivo opcionales ({liveSessions.length})
          </h3>
        </div>
        {liveSessions.length === 0 ? (
          <div className="p-6 text-sm text-[#9BA3BE]">
            No hay sesiones agendadas aún. El curso funciona 100 % a tu ritmo mientras no haya sesiones programadas.
          </div>
        ) : (
          <div className="divide-y divide-[rgba(244,245,250,0.08)]">
            {liveSessions.map((s) => {
              const statusLabel =
                s.status === 'live'
                  ? 'En vivo'
                  : s.status === 'scheduled'
                  ? 'Programada'
                  : s.status === 'completed'
                  ? 'Finalizada'
                  : 'Cancelada';
              return (
                <div key={s.id} className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <p className="font-mono-tabular text-[11px] text-[#00E5FF]">
                      {s.scheduledDate} · {s.startTime} ({s.durationMinutes} min) · {s.sessionType} ·{' '}
                      <span className="uppercase">{statusLabel}</span>
                    </p>
                    <p className="font-display text-sm sm:text-base font-semibold text-[#F4F5FA]">{s.title}</p>
                    {s.notes && <p className="text-xs text-[#9BA3BE]">{s.notes}</p>}
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {s.meetingUrl && s.meetingUrl.startsWith('https://') && (
                        <a
                          href={s.meetingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-[#00E5FF] hover:underline"
                        >
                          <Video className="w-3.5 h-3.5" />
                          Enlace en vivo
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {s.recordingUrl && s.recordingUrl.startsWith('https://') && (
                        <a
                          href={s.recordingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-emerald-300 hover:underline"
                        >
                          <PlayCircle className="w-3.5 h-3.5" />
                          Ver grabación
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={busyId === s.id}
                      onClick={() => handleStartEditSession(s)}
                      className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#090B14] hover:bg-[#171E38] text-xs text-[#E2E8F5] hairline-border cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Editar / Grabación
                    </button>
                    {s.status === 'scheduled' && (
                      <button
                        type="button"
                        disabled={busyId === s.id}
                        onClick={() => void handleUpdateSessionStatus(s, 'live')}
                        className="min-h-[44px] px-3 py-2 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] text-xs font-medium text-[#F4F5FA] cursor-pointer"
                      >
                        Iniciar LIVE
                      </button>
                    )}
                    {s.status === 'live' && (
                      <button
                        type="button"
                        disabled={busyId === s.id}
                        onClick={() => void handleUpdateSessionStatus(s, 'completed')}
                        className="min-h-[44px] px-3 py-2 rounded-lg bg-[#090B14] text-xs text-[#00E5FF] hairline-border cursor-pointer"
                      >
                        Finalizar
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={busyId === s.id}
                      onClick={() => void handleDeleteSession(s.id)}
                      className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg bg-[#090B14] hairline-border text-[#9BA3BE] hover:text-[#FF8A8A] cursor-pointer"
                      aria-label={`Eliminar ${s.title}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
