import { useEffect, useMemo, useState } from 'react';
import {
  Bell,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  FileText,
  HeartHandshake,
  Pin,
  PlayCircle,
  Video,
  X,
} from 'lucide-react';
import {
  getStudentCourseFeedback,
  listCourseAnnouncements,
  listOptionalLiveSessions,
  type CourseAnnouncementRecord,
  type OptionalLiveSessionRecord,
  type StudentFeedbackRecord,
} from '../services/docenteService';
import type { CourseLiveSessionRecord, FacultyResourceRecord } from '../types/academy';

interface StudentDocenteCompanionProps {
  courseId: string;
  studentUid: string | null | undefined;
  legacyResources?: FacultyResourceRecord[];
  legacyLiveSessions?: CourseLiveSessionRecord[];
}

function formatDate(date: Date | null): string {
  if (!date) return '';
  return new Intl.DateTimeFormat('es-MX', {
    dateStyle: 'medium',
  }).format(date);
}

export function StudentDocenteCompanion({
  courseId,
  studentUid,
  legacyResources = [],
  legacyLiveSessions = [],
}: StudentDocenteCompanionProps) {
  const [announcements, setAnnouncements] = useState<CourseAnnouncementRecord[]>([]);
  const [liveSessions, setLiveSessions] = useState<OptionalLiveSessionRecord[]>([]);
  const [feedback, setFeedback] = useState<StudentFeedbackRecord | null>(null);
  const [loaded, setLoaded] = useState(false);

  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [showAllAnnouncements, setShowAllAnnouncements] = useState(false);
  const [liveExpanded, setLiveExpanded] = useState(false);

  useEffect(() => {
    if (!courseId || !studentUid) {
      setAnnouncements([]);
      setLiveSessions([]);
      setFeedback(null);
      setLoaded(true);
      return;
    }

    let cancelled = false;
    setLoaded(false);
    setBannerDismissed(false);
    setShowAllAnnouncements(false);

    Promise.all([
      listCourseAnnouncements(courseId),
      listOptionalLiveSessions(courseId),
      getStudentCourseFeedback(courseId, studentUid),
    ])
      .then(([annList, sessList, fb]) => {
        if (cancelled) return;
        setAnnouncements(annList);
        setLiveSessions(sessList);
        setFeedback(fb);
        const hasUpcomingOrLive = sessList.some(
          (s) => s.status === 'en_vivo' || s.status === 'programada'
        );
        setLiveExpanded(hasUpcomingOrLive);
      })
      .finally(() => {
        if (!cancelled) setLoaded(true);
      });

    return () => {
      cancelled = true;
    };
  }, [courseId, studentUid]);

  // Merge announcements from BOTH /docente (courseAnnouncements) AND /faculty (courses/{courseId}/resources)
  const mergedAnnouncements = useMemo<CourseAnnouncementRecord[]>(() => {
    const fromFaculty: CourseAnnouncementRecord[] = legacyResources
      .filter((r) => r.resourceType === 'Aviso académico' || Boolean(r.summary?.trim()))
      .map((r) => ({
        id: `faculty-${r.id}`,
        courseId: r.courseId,
        title: r.title,
        message: r.summary,
        resourceUrl: r.resourceUrl ?? '',
        attachmentUrl: '',
        attachmentName: '',
        attachmentType: '',
        pinned: r.resourceType === 'Aviso académico',
        authorUid: r.instructorUid,
        authorName: r.instructorName || 'Docente AULEVORA',
        createdAt: r.createdAt ?? null,
        updatedAt: r.createdAt ?? null,
      }));

    const seenKeys = new Set<string>();
    const combined: CourseAnnouncementRecord[] = [];
    for (const item of [...announcements, ...fromFaculty]) {
      const key = `${item.title.trim().toLowerCase()}::${item.message.trim().toLowerCase()}`;
      if (seenKeys.has(key)) continue;
      seenKeys.add(key);
      combined.push(item);
    }

    return combined.sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0);
    });
  }, [announcements, legacyResources]);

  // Merge live sessions from BOTH /docente (liveSessions) AND /faculty (courses/{courseId}/liveSessions)
  const mergedSessions = useMemo<OptionalLiveSessionRecord[]>(() => {
    const fromFaculty: OptionalLiveSessionRecord[] = legacyLiveSessions
      .filter((s) => s.status !== 'cancelled')
      .map((s) => ({
        id: `faculty-live-${s.id}`,
        courseId: s.courseId,
        title: s.title,
        description: s.notes ?? '',
        scheduledDate: s.scheduledDate,
        startTime: s.startTime,
        meetingUrl: s.meetingUrl ?? '',
        status:
          s.status === 'live'
            ? 'en_vivo'
            : s.status === 'completed'
            ? 'finalizada'
            : 'programada',
        recordingUrl: s.status === 'completed' ? s.meetingUrl ?? '' : '',
        instructorUid: s.instructorUid,
        instructorName: s.instructorName || 'Docente AULEVORA',
        createdAt: s.createdAt ?? null,
        updatedAt: s.updatedAt ?? null,
      }));

    const seenKeys = new Set<string>();
    const combined: OptionalLiveSessionRecord[] = [];
    for (const item of [...liveSessions, ...fromFaculty]) {
      const key = `${item.title.trim().toLowerCase()}::${item.scheduledDate}::${item.startTime}`;
      if (seenKeys.has(key)) continue;
      seenKeys.add(key);
      combined.push(item);
    }
    return combined;
  }, [liveSessions, legacyLiveSessions]);

  if (!loaded || !studentUid) return null;

  const primaryAnnouncement = mergedAnnouncements[0] ?? null;
  const extraAnnouncements = mergedAnnouncements.slice(1);
  const activeSessions = mergedSessions.filter(
    (s) => s.status === 'en_vivo' || s.status === 'programada'
  );
  const recordedSessions = mergedSessions.filter(
    (s) => s.status === 'finalizada' && Boolean(s.recordingUrl)
  );
  const hasAnyContent =
    Boolean(primaryAnnouncement && !bannerDismissed) ||
    Boolean(feedback) ||
    activeSessions.length > 0 ||
    recordedSessions.length > 0;

  if (!hasAnyContent) return null;

  return (
    <section
      aria-label="Acompañamiento docente y clases en vivo opcionales"
      className="space-y-3"
    >
      {/* 1. Explicit Teacher Announcement Banner (shows full message text) */}
      {primaryAnnouncement && !bannerDismissed && (
        <div className="rounded-2xl bg-[#131C33]/95 border border-amber-400/40 px-4 py-4 sm:px-5 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3 min-w-0 flex-1">
              <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-400/35 flex items-center justify-center shrink-0 mt-0.5">
                <Bell className="w-4 h-4 text-amber-300" />
              </div>
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                    <Pin className="w-3 h-3" />
                    Mensaje del docente
                  </span>
                  <span className="text-[11px] text-[#9BA3BE]">
                    · {primaryAnnouncement.authorName}
                    {primaryAnnouncement.createdAt
                      ? ` · ${formatDate(primaryAnnouncement.createdAt)}`
                      : ''}
                  </span>
                </div>
                <p className="text-sm sm:text-base font-bold text-white leading-snug">
                  {primaryAnnouncement.title}
                </p>
                {primaryAnnouncement.message && (
                  <p className="text-xs sm:text-sm text-[#E5ECF7] leading-relaxed whitespace-pre-line">
                    {primaryAnnouncement.message}
                  </p>
                )}
                {primaryAnnouncement.attachmentUrl &&
                  primaryAnnouncement.attachmentType === 'image' && (
                    <a
                      href={primaryAnnouncement.attachmentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block pt-2"
                    >
                      <img
                        src={primaryAnnouncement.attachmentUrl}
                        alt={primaryAnnouncement.attachmentName || primaryAnnouncement.title}
                        className="max-h-80 w-auto rounded-xl border border-[#243049] object-contain bg-[#060913]"
                        loading="lazy"
                      />
                    </a>
                  )}
                {primaryAnnouncement.attachmentUrl &&
                  primaryAnnouncement.attachmentType === 'pdf' && (
                    <div className="pt-2">
                      <a
                        href={primaryAnnouncement.attachmentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/15 hover:bg-red-500/25 border border-red-400/40 text-xs sm:text-sm font-semibold text-red-200"
                      >
                        <FileText className="w-4 h-4 shrink-0" />
                        <span className="truncate max-w-[260px]">
                          {primaryAnnouncement.attachmentName || 'Descargar guía PDF'}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </div>
                  )}
                {primaryAnnouncement.resourceUrl && (
                  <a
                    href={primaryAnnouncement.resourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-semibold text-[#60A5FA] hover:text-white"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Abrir recurso complementario
                  </a>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setBannerDismissed(true)}
              aria-label="Ocultar aviso del docente"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-[#9BA3BE] hover:text-white hover:bg-[#1E293B] shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {extraAnnouncements.length > 0 && (
            <div className="border-t border-amber-400/20 pt-2.5">
              <button
                type="button"
                onClick={() => setShowAllAnnouncements((prev) => !prev)}
                className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-semibold text-amber-200 hover:text-white cursor-pointer"
              >
                {showAllAnnouncements
                  ? 'Ocultar avisos anteriores'
                  : `Ver ${extraAnnouncements.length} aviso${extraAnnouncements.length > 1 ? 's' : ''} adicional${extraAnnouncements.length > 1 ? 'es' : ''}`}
                {showAllAnnouncements ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>

              {showAllAnnouncements && (
                <div className="mt-2.5 space-y-2.5">
                  {extraAnnouncements.map((ann) => (
                    <div
                      key={ann.id}
                      className="rounded-xl bg-[#0B1224]/90 border border-[#243049] p-3.5 space-y-1"
                    >
                      <p className="text-xs font-bold text-white">{ann.title}</p>
                      <p className="text-xs text-[#D1D8E6] whitespace-pre-line leading-relaxed">
                        {ann.message}
                      </p>
                      {ann.attachmentUrl && ann.attachmentType === 'image' && (
                        <a
                          href={ann.attachmentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block pt-1.5"
                        >
                          <img
                            src={ann.attachmentUrl}
                            alt={ann.attachmentName || ann.title}
                            className="max-h-64 w-auto rounded-lg border border-[#243049] object-contain bg-[#060913]"
                            loading="lazy"
                          />
                        </a>
                      )}
                      {ann.attachmentUrl && ann.attachmentType === 'pdf' && (
                        <a
                          href={ann.attachmentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-1.5 mt-1 rounded-lg bg-red-500/15 border border-red-400/35 text-xs font-semibold text-red-200"
                        >
                          <FileText className="w-3.5 h-3.5 shrink-0" />
                          {ann.attachmentName || 'Abrir guía PDF'}
                        </a>
                      )}
                      {ann.resourceUrl && (
                        <a
                          href={ann.resourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#60A5FA] hover:text-white pt-1"
                        >
                          <ExternalLink className="w-3 h-3" />
                          Abrir enlace
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 2. Warm Personal Feedback Card */}
      {feedback && (
        <div className="rounded-2xl bg-gradient-to-br from-[#161F38] via-[#131B31] to-[#1A1A36] border border-[#60A5FA]/40 p-4 sm:p-5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#93C5FD]">
              <HeartHandshake className="w-4 h-4 text-[#60A5FA]" />
              Seguimiento de tu docente
            </span>
            <span className="text-[11px] text-[#9BA3BE]">
              {feedback.instructorName}
              {feedback.updatedAt ? ` · ${formatDate(feedback.updatedAt)}` : ''}
            </span>
          </div>
          <p className="text-sm text-[#EEF2FA] leading-relaxed whitespace-pre-line">
            {feedback.message}
          </p>
        </div>
      )}

      {/* 3. Collapsible Optional Live Classes Section */}
      {(activeSessions.length > 0 || recordedSessions.length > 0) && (
        <div className="rounded-2xl bg-[#0F1629]/95 border border-[#243049] overflow-hidden">
          <button
            type="button"
            onClick={() => setLiveExpanded((prev) => !prev)}
            aria-expanded={liveExpanded}
            className="w-full min-h-[44px] px-4 py-3.5 sm:px-5 flex flex-wrap items-center justify-between gap-3 text-left hover:bg-[#141D35] transition-colors cursor-pointer"
          >
            <div className="flex flex-wrap items-center gap-2.5 min-w-0">
              <Video className="w-4 h-4 text-[#60A5FA] shrink-0" />
              <span className="text-sm font-bold text-white">
                Clases en Vivo (Opcionales)
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/35">
                100% Opcional · No afecta tu avance a tu ritmo
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#93C5FD] shrink-0">
              {liveExpanded ? 'Ocultar' : `Ver (${activeSessions.length + recordedSessions.length})`}
              {liveExpanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </span>
          </button>

          {liveExpanded && (
            <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-1 border-t border-[#243049]/70 space-y-3">
              {activeSessions.map((session) => (
                <div
                  key={session.id}
                  className="rounded-xl bg-[#0A1020] border border-[#243049] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                          session.status === 'en_vivo'
                            ? 'bg-red-500/20 text-red-300 border-red-400/50'
                            : 'bg-[#1D4ED8]/20 text-[#93C5FD] border-[#3B82F6]/40'
                        }`}
                      >
                        {session.status === 'en_vivo' ? 'En vivo ahora' : 'Próxima sesión'}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-[#9BA3BE]">
                        <CalendarDays className="w-3.5 h-3.5 text-[#60A5FA]" />
                        {session.scheduledDate}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-[#9BA3BE]">
                        <Clock className="w-3.5 h-3.5 text-[#60A5FA]" />
                        {session.startTime} h
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-white">{session.title}</h4>
                    {session.description && (
                      <p className="text-xs text-[#B8C2D4] leading-relaxed whitespace-pre-line">
                        {session.description}
                      </p>
                    )}
                  </div>

                  {session.meetingUrl && (
                    <a
                      href={session.meetingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl nexus-btn-primary text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Unirme a la clase
                    </a>
                  )}
                </div>
              ))}

              {recordedSessions.map((session) => (
                <div
                  key={session.id}
                  className="rounded-xl bg-[#0A1020] border border-[#243049] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/35">
                        Grabación disponible
                      </span>
                      <span className="text-xs text-[#9BA3BE]">
                        {session.scheduledDate} · {session.startTime} h
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-white">{session.title}</h4>
                  </div>

                  <a
                    href={session.recordingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-200 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0"
                  >
                    <PlayCircle className="w-4 h-4" />
                    Ver grabación
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
