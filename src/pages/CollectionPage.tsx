import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  Brain,
  CalendarPlus,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Clock,
  Cloud,
  CloudOff,
  Compass,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  LayoutGrid,
  List,
  Loader2,
  Lock,
  MessageSquareHeart,
  PanelLeftClose,
  PanelLeftOpen,
  Pin,
  Play,
  PlayCircle,
  Radio,
  ShieldCheck,
  Sparkles,
  Video,
} from 'lucide-react';
import { FlashcardDeck } from '../components/FlashcardDeck';
import { getCourseFlashcardDeck } from '../data/flashcards';
import {
  getSubtopicDidacticAngles,
  MarkdownArticle,
  splitMarkdownIntoSubtopics,
} from '../components/MarkdownArticle';
import { RevealBlock } from '../components/MotionPrimitives';
import { DisciplineVisualArtwork } from '../components/DisciplineVisualArtwork';
import { SpotlightTiltCard } from '../components/CinematicPrimitives';
import { useAuth } from '../context/AuthContext';
import {
  getBridgeByCollectionCode,
  isValidCollectionCourseCode,
  toOfficialAuCode,
  type CollectionCourseCode,
} from '../data/collectionBridge';
import {
  calculateStudentProgressPercent,
  createEmptyCourseProgress,
  flushPendingCourseProgress,
  getModuleCountForCourse,
  getModuleStudyState,
  getStudentCourseProgress,
  makeCanonicalUnitKey,
  saveStudentCourseProgress,
  type CollectionQuizId,
  type ProgressSyncStatus,
  type ReadingModePreference,
  type ServerQuizSubmissionResponse,
  type StudentCourseProgressRecord,
} from '../services/studentProgressService';
import { ServerGradedQuizWidget } from '../components/ServerGradedQuizWidget';
import { FinalQuizExperience } from '../components/FinalQuizExperience';
import { ModulePresentationCard } from '../components/ModulePresentationCard';
import { ModuleLearningActivities } from '../components/ModuleLearningActivities';
import { ModuleVisualDiagramCard } from '../components/ModuleVisualDiagramCard';
import { getModulePresentation } from '../data/modulePresentations';
import { getModuleLearningActivities } from '../data/learningActivities';
import { getModuleVisualDiagram } from '../data/moduleVisuals';
import { extractStudentManualSections } from '../utils/courseDocParser';
import {
  parseModuleQuizFromMarkdown,
  splitModuleDocumentAroundPartE,
} from '../utils/moduleQuizParser';
import { listCourseResources } from '../services/firebase';
import {
  getCourseInstructorProfile,
  getMyCourseStudentFeedback,
  listCourseLiveSessions,
} from '../services/lmsFirebase';
import { ensureCourseInstructorsSyncedOnce } from '../services/rbacService';
import { CohortCountdown } from '../components/CohortCountdown';
import { CohortAdminSimulatorBar } from '../components/CohortAdminSimulatorBar';
import { CohortPrepModuleZero } from '../components/CohortPrepModuleZero';
import { useCohortClock } from '../hooks/useCohortClock';
import {
  buildGoogleCalendarUrl,
  buildModuleLockedMessage,
  downloadCohortCalendarIcs,
  formatCdmxDayAndTime,
  formatCdmxFullDateTime,
  getFinalAssessmentUnlockDateIso,
  getModuleClassNumber,
  getModuleNumberFromDocKey,
  getModuleUnlockDateIso,
  isFinalAssessmentUnlockedAt,
} from '../config/cohortConfig';
import type {
  CourseInstructorProfileRecord,
  CourseLiveSessionRecord,
  FacultyResourceRecord,
  PageRoute,
  StudentFeedbackRecord,
} from '../types/academy';

interface CollectionDocMeta {
  key: string;
  label: string;
  filename: string;
}

interface CollectionModuleSummary {
  moduleId: string;
  number: number;
  title: string;
  description: string;
  duration: string;
  docKey: string;
}

interface CollectionCourseSummary {
  code: string;
  officialCode?: string;
  courseId: string;
  catalogCourseId?: string;
  title: string;
  school: string;
  schoolId: string;
  accentHex: string;
  level: string;
  modality: string;
  durationHours: number;
  description: string;
  outcomesCount: number;
  modulesCount: number;
  lessonsCount: number;
  activitiesCount: number;
  assessmentsCount: number;
  questionsCount: number;
  glossaryCount: number;
  referencesCount: number;
  finalProjectName: string;
  editorialStatus: string;
  modules: CollectionModuleSummary[];
  docs: CollectionDocMeta[];
}

interface CollectionIndexPayload {
  collectionTitle: string;
  editorialStatus: string;
  transparencyNotice: string;
  verificationDate: string;
  totals: {
    courses: number;
    hours: number;
    modules: number;
    lessons: number;
    activities: number;
    questions: number;
    glossaryTerms: number;
    references: number;
  };
  courses: CollectionCourseSummary[];
}

interface CollectionPageProps {
  initialCourseCode?: string | null;
  onSelectCourseCode: (code: string | null) => void;
  onNavigate: (route: PageRoute) => void;
  onVerifyFolio?: (folio: string) => void;
}

type StudentViewArea =
  | 'PREP'
  | 'OVERVIEW'
  | 'NOTICES'
  | '01_MODULO_1'
  | '02_MODULO_2'
  | '03_MODULO_3'
  | '04_MODULO_4'
  | '05_MODULO_5'
  | '06_MODULO_6'
  | 'FLASHCARDS'
  | 'PROJECT_EVAL'
  | 'RESOURCES';

const MODULE_AREA_ORDER: StudentViewArea[] = [
  'PREP',
  'OVERVIEW',
  'NOTICES',
  '01_MODULO_1',
  '02_MODULO_2',
  '03_MODULO_3',
  '04_MODULO_4',
  '05_MODULO_5',
  '06_MODULO_6',
  'FLASHCARDS',
  'PROJECT_EVAL',
  'RESOURCES',
];

function isModuleArea(area: StudentViewArea): boolean {
  return /^0[1-6]_MODULO_\d$/.test(area);
}

function isLessonSubtopic(badge?: string | null): boolean {
  if (!badge) return false;
  return /^Lecci[oó]n\s+\d/i.test(badge.trim());
}

function getLessonOrdinalIndex(badge?: string | null): number {
  if (!badge) return 0;
  const match = badge.match(/Lecci[oó]n\s+\d+\.(\d+)/i);
  if (!match) return 0;
  const num = Number.parseInt(match[1], 10);
  return Number.isFinite(num) && num > 0 ? num - 1 : 0;
}

function splitBeforePartEAtLessons(beforePartE: string): {
  beforeLessons: string;
  lessonsAndPractice: string;
} | null {
  const match = beforePartE.match(/^##\s+C\.\s+[^\r\n]*/m);
  if (!match || match.index === undefined) return null;
  const headingEnd = match.index + match[0].length;
  return {
    beforeLessons: beforePartE.slice(0, headingEnd).trim(),
    lessonsAndPractice: beforePartE.slice(headingEnd).trim(),
  };
}

function formatShortCompletionDate(iso?: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat('es-MX', { day: '2-digit', month: 'short', year: 'numeric' }).format(d);
}

export function CollectionPage({
  initialCourseCode = null,
  onSelectCourseCode,
  onNavigate,
  onVerifyFolio,
}: CollectionPageProps) {
  const { user, rbacSession } = useAuth();
  const [indexData, setIndexData] = useState<CollectionIndexPayload | null>(null);
  const [indexLoading, setIndexLoading] = useState(true);
  const [indexError, setIndexError] = useState<string | null>(null);

  const [selectedCode, setSelectedCode] = useState<string | null>(
    initialCourseCode ? initialCourseCode.toUpperCase() : null
  );
  const [activeArea, setActiveArea] = useState<StudentViewArea>('PREP');
  const [lastModuleVisited, setLastModuleVisited] = useState<StudentViewArea>('01_MODULO_1');

  // Loaded raw markdown per active area
  const [docMarkdown, setDocMarkdown] = useState<string>('');
  const [docLoading, setDocLoading] = useState(false);
  const [docError, setDocError] = useState<string | null>(null);
  const [accessLocked, setAccessLocked] = useState<'none' | 'auth_required' | 'not_authorized'>('none');
  const [serverCohortLockNotice, setServerCohortLockNotice] = useState<string | null>(null);

  // Student section selectors inside Overview and Modules
  const [activeOverviewIdx, setActiveOverviewIdx] = useState(0);
  const [readingMode, setReadingMode] = useState<'subtopics' | 'full'>('subtopics');
  const [activeSubtopicIdx, setActiveSubtopicIdx] = useState(0);
  const [showActivitiesView, setShowActivitiesView] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const contentPanelRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Course-scoped instructor profile, live sessions, notices/materials & personalized feedback
  const [courseInstructorProfile, setCourseInstructorProfile] =
    useState<CourseInstructorProfileRecord | null>(null);
  const [courseLiveSessions, setCourseLiveSessions] = useState<CourseLiveSessionRecord[]>([]);
  const [courseFacultyResources, setCourseFacultyResources] = useState<FacultyResourceRecord[]>([]);
  const [myStudentFeedback, setMyStudentFeedback] = useState<StudentFeedbackRecord | null>(null);
  const [livePanelOpen, setLivePanelOpen] = useState(false);
  const [loadingNotices, setLoadingNotices] = useState(false);

  // Real Firestore student progress state (owner-scoped under users/{uid}/courseProgress/{code})
  const [progress, setProgress] = useState<StudentCourseProgressRecord | null>(null);
  const [progressLoading, setProgressLoading] = useState(false);
  const [progressSaving, setProgressSaving] = useState(false);
  const [syncStatus, setSyncStatus] = useState<ProgressSyncStatus>('idle');
  const [progressNotice, setProgressNotice] = useState<{
    type: 'ok' | 'warn';
    text: string;
  } | null>(null);

  useEffect(() => {
    const normalized = initialCourseCode ? initialCourseCode.toUpperCase() : null;
    setSelectedCode(normalized);
    if (normalized) {
      // Support optional direct URL deep-link (?modulo=0X_MODULO_X) while preserving cohort lock guard
      const params =
        typeof window !== 'undefined'
          ? new URLSearchParams(window.location.search)
          : null;
      const requestedArea = (params?.get('modulo') || '').trim().toUpperCase();
      if (MODULE_AREA_ORDER.includes(requestedArea as StudentViewArea)) {
        setActiveArea(requestedArea as StudentViewArea);
      } else {
        setActiveArea('PREP');
      }
      setActiveOverviewIdx(0);
      setActiveSubtopicIdx(0);
      setShowActivitiesView(false);
    }
  }, [initialCourseCode]);

  // Load persisted progress from Firestore (and flush any pending offline delta safely)
  useEffect(() => {
    if (!user || !selectedCode || !isValidCollectionCourseCode(selectedCode)) {
      setProgress(null);
      setSyncStatus('idle');
      setProgressNotice(null);
      return;
    }
    let cancelled = false;
    setProgressLoading(true);
    setProgressNotice(null);
    getStudentCourseProgress(user.uid, selectedCode)
      .then(async (loaded) => {
        if (cancelled) return;
        const record = loaded ?? createEmptyCourseProgress(user.uid, selectedCode);
        setProgress(record);
        setReadingMode(record.readingMode);
        if (isModuleArea(record.lastArea as StudentViewArea)) {
          setLastModuleVisited(record.lastArea as StudentViewArea);
        }
        if (record.hasPendingLocalChanges) {
          setSyncStatus('pending_offline');
          if (typeof navigator === 'undefined' || navigator.onLine !== false) {
            const flushed = await flushPendingCourseProgress(user, selectedCode);
            if (!cancelled && flushed) {
              setProgress(flushed.record);
              setSyncStatus(flushed.syncStatus);
              if (flushed.syncedToCloud) {
                setProgressNotice({
                  type: 'ok',
                  text: 'Cambios pendientes sincronizados automáticamente con Firestore.',
                });
              }
            }
          }
        } else if (loaded) {
          setSyncStatus('saved');
        } else {
          setSyncStatus('idle');
        }
      })
      .finally(() => {
        if (!cancelled) setProgressLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [user, selectedCode]);

  // Automatically sync pending offline progress when browser reconnects
  useEffect(() => {
    if (!user || !selectedCode || !isValidCollectionCourseCode(selectedCode)) return;
    const handleOnline = () => {
      void flushPendingCourseProgress(user, selectedCode).then((flushed) => {
        if (!flushed) return;
        setProgress(flushed.record);
        setSyncStatus(flushed.syncStatus);
        if (flushed.syncedToCloud) {
          setProgressNotice({
            type: 'ok',
            text: 'Conexión restablecida: tu avance se sincronizó con Firestore.',
          });
        }
      });
    };
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, [user, selectedCode]);

  const persistProgressUpdate = useCallback(
    async (
      nextValues: Partial<{
        completedUnits: string[];
        visitedUnits: string[];
        completedModules: string[];
        moduleCompletedAt: Record<string, string>;
        flashcardProgress: Record<string, 'mastered' | 'review'>;
        lastArea: string;
        lastSubtopicIndex: number;
        readingMode: ReadingModePreference;
        projectNotes: string;
        projectSubmissionUrl: string;
      }>,
      successLabel?: string
    ) => {
      if (!user || !selectedCode || !isValidCollectionCourseCode(selectedCode)) return;
      const base = progress ?? createEmptyCourseProgress(user.uid, selectedCode);
      const merged = {
        completedUnits: nextValues.completedUnits ?? base.completedUnits,
        visitedUnits: nextValues.visitedUnits ?? base.visitedUnits,
        completedModules: nextValues.completedModules ?? base.completedModules,
        moduleCompletedAt: nextValues.moduleCompletedAt ?? base.moduleCompletedAt ?? {},
        flashcardProgress: nextValues.flashcardProgress ?? base.flashcardProgress ?? {},
        lastArea: nextValues.lastArea ?? activeArea,
        lastSubtopicIndex: nextValues.lastSubtopicIndex ?? activeSubtopicIdx,
        readingMode: nextValues.readingMode ?? readingMode,
        projectNotes: nextValues.projectNotes ?? base.projectNotes,
        projectSubmissionUrl: nextValues.projectSubmissionUrl ?? base.projectSubmissionUrl,
      };
      const optimisticPercent = calculateStudentProgressPercent(
        merged.completedModules,
        base.quizScores,
        merged.projectNotes,
        merged.projectSubmissionUrl,
        getModuleCountForCourse(selectedCode)
      );
      setProgress({
        ...base,
        ...merged,
        progressPercent: optimisticPercent,
        updatedAt: new Date(),
      });
      setProgressSaving(true);
      setSyncStatus('saving');
      const result = await saveStudentCourseProgress(
        user,
        selectedCode as CollectionCourseCode,
        merged,
        base.quizScores
      );
      setProgressSaving(false);
      setSyncStatus(result.syncStatus);
      if (result.syncedToCloud) {
        setProgress(result.record);
        if (successLabel) {
          setProgressNotice({ type: 'ok', text: successLabel });
        }
      } else {
        setProgress(result.record);
        setProgressNotice({
          type: 'warn',
          text:
            result.errorMessage ||
            'Avance conservado temporalmente en este dispositivo; sincronización con Firestore pendiente.',
        });
      }
    },
    [user, selectedCode, progress, activeArea, activeSubtopicIdx, readingMode]
  );

  // Idempotent visit tracking: records consulted subtopic ONLY once (no duplicate Firestore writes)
  useEffect(() => {
    if (!user || !progress || progressLoading || accessLocked !== 'none' || !isModuleArea(activeArea))
      return;
    const unitKey = makeCanonicalUnitKey(activeArea, activeSubtopicIdx);
    if (!unitKey || progress.visitedUnits.includes(unitKey)) return;
    void persistProgressUpdate({
      visitedUnits: [...progress.visitedUnits, unitKey],
      lastArea: activeArea,
      lastSubtopicIndex: activeSubtopicIdx,
    });
  }, [
    user,
    progress,
    progressLoading,
    accessLocked,
    activeArea,
    activeSubtopicIdx,
    persistProgressUpdate,
  ]);

  const handleToggleSubtopicComplete = useCallback(
    (area: StudentViewArea, subtopicIndex: number) => {
      if (!progress) return;
      const unitKey = makeCanonicalUnitKey(area, subtopicIndex);
      if (!unitKey) return;
      const exists = progress.completedUnits.includes(unitKey);
      const nextUnits = exists
        ? progress.completedUnits.filter((u) => u !== unitKey)
        : [...progress.completedUnits, unitKey];
      void persistProgressUpdate(
        { completedUnits: nextUnits, lastArea: area, lastSubtopicIndex: subtopicIndex },
        exists ? 'Subtema desmarcado.' : 'Subtema guardado como completado en tu cuenta.'
      );
    },
    [progress, persistProgressUpdate]
  );

  const handleToggleModuleComplete = useCallback(
    (moduleArea: StudentViewArea) => {
      if (!progress || !selectedCode || !isModuleArea(moduleArea)) return;
      const exists = progress.completedModules.includes(moduleArea);
      const nextMods = exists
        ? progress.completedModules.filter((m) => m !== moduleArea)
        : [...progress.completedModules, moduleArea];
      const nextCompletedAt = { ...(progress.moduleCompletedAt ?? {}) };
      if (exists) {
        delete nextCompletedAt[moduleArea];
      } else {
        nextCompletedAt[moduleArea] = new Date().toISOString();
      }

      const requiredTotal = getModuleCountForCourse(selectedCode);
      const nowAllDone = !exists && nextMods.length >= requiredTotal;
      const noticeMessage = exists
        ? 'Módulo marcado como pendiente.'
        : nowAllDone
        ? '¡Has terminado todos los módulos! Ahora puedes realizar tu cuestionario final.'
        : '¡Módulo completado! Tu progreso ha sido guardado.';

      void persistProgressUpdate(
        {
          completedModules: nextMods,
          moduleCompletedAt: nextCompletedAt,
          lastArea: moduleArea,
          lastSubtopicIndex: activeSubtopicIdx,
        },
        noticeMessage
      );
    },
    [progress, selectedCode, persistProgressUpdate, activeSubtopicIdx]
  );

  const handleServerQuizGraded = useCallback(
    (graded: ServerQuizSubmissionResponse) => {
      setProgress((prev) => {
        if (!prev) return prev;
        const nextScores = { ...prev.quizScores, [graded.quizId]: graded.scorePercent };
        return {
          ...prev,
          quizScores: nextScores,
          progressPercent: calculateStudentProgressPercent(
            prev.completedModules,
            nextScores,
            prev.projectNotes,
            prev.projectSubmissionUrl,
            getModuleCountForCourse(prev.courseCode)
          ),
          updatedAt: new Date(),
        };
      });
      setProgressNotice({
        type: graded.persistedToFirestore ? 'ok' : 'warn',
        text: graded.persistedToFirestore
          ? `Práctica de módulo calificada (${graded.scorePercent}%) y guardada en tu cuenta.`
          : graded.storageNotice || `Práctica de módulo calificada (${graded.scorePercent}%).`,
      });
    },
    []
  );

  const handleFinalQuizCompleted = useCallback((scorePercent: number, passed: boolean) => {
    setProgress((prev) => {
      if (!prev) return prev;
      const prevBest = prev.quizScores.EXAMEN_FINAL ?? 0;
      const nextScores = {
        ...prev.quizScores,
        EXAMEN_FINAL: Math.max(prevBest, scorePercent),
      };
      return {
        ...prev,
        quizScores: nextScores,
        progressPercent: calculateStudentProgressPercent(
          prev.completedModules,
          nextScores,
          prev.projectNotes,
          prev.projectSubmissionUrl,
          getModuleCountForCourse(prev.courseCode)
        ),
        updatedAt: new Date(),
      };
    });
    if (passed) {
      setProgressNotice({
        type: 'ok',
        text: '¡Felicidades! Has completado satisfactoriamente tu programa en AULEVORA. Tu constancia institucional ya está disponible.',
      });
    } else {
      setProgressNotice({
        type: 'warn',
        text: `Obtuviste ${scorePercent}%. Puedes repasar tus módulos y volver a presentar el cuestionario final sin límite de intentos.`,
      });
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    setIndexLoading(true);
    setIndexError(null);
    fetch('/api/collection')
      .then(async (res) => {
        if (!res.ok) throw new Error('No se pudo cargar el índice de cursos.');
        return (await res.json()) as CollectionIndexPayload;
      })
      .then((data) => {
        if (!cancelled) {
          setIndexData(data);
          setIndexLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setIndexError(err instanceof Error ? err.message : 'Error cargando colección.');
          setIndexLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const selectedCourse = useMemo(() => {
    if (!indexData || !selectedCode) return null;
    return indexData.courses.find((c) => c.code === selectedCode) || null;
  }, [indexData, selectedCode]);

  const cohortClock = useCohortClock(
    selectedCourse?.officialCode || selectedCourse?.code || null
  );

  const getAreaCohortLock = useCallback(
    (
      area: StudentViewArea
    ): {
      locked: boolean;
      moduleNumber: number | null;
      classNumber: 1 | 2 | 3;
      unlockIso: string;
      unlockShortLabel: string;
      message: string;
    } => {
      if (area === 'PREP' || area === 'OVERVIEW' || area === 'NOTICES') {
        return {
          locked: false,
          moduleNumber: null,
          classNumber: 1,
          unlockIso: cohortClock.cohort.startDate,
          unlockShortLabel: '',
          message: '',
        };
      }

      const modNum = getModuleNumberFromDocKey(area);
      if (modNum !== null) {
        const unlocked = cohortClock.isModuleUnlocked(modNum);
        const unlockIso = getModuleUnlockDateIso(cohortClock.cohort, modNum);
        const classNumber =
          cohortClock.cohort.unlockMode === 'on_start'
            ? 1
            : getModuleClassNumber(modNum);
        return {
          locked: !unlocked,
          moduleNumber: modNum,
          classNumber,
          unlockIso,
          unlockShortLabel: formatCdmxDayAndTime(unlockIso),
          message: buildModuleLockedMessage(cohortClock.cohort, modNum),
        };
      }

      if (area === 'PROJECT_EVAL') {
        // The final assessment is always a last-week activity, even if modules
        // were configured to unlock together at the start of the cohort.
        const unlockIso = getFinalAssessmentUnlockDateIso(cohortClock.cohort);
        const unlocked = isFinalAssessmentUnlockedAt(
          cohortClock.cohort,
          cohortClock.effectiveNowMs
        );
        const classNumber = 3;
        return {
          locked: !unlocked,
          moduleNumber: 6,
          classNumber,
          unlockIso,
          unlockShortLabel: formatCdmxDayAndTime(unlockIso),
          message: `La evaluación final se habilitará durante la última semana, el ${formatCdmxFullDateTime(
            unlockIso
          )} al iniciar la Clase ${classNumber}.`,
        };
      }

      // FLASHCARDS and RESOURCES unlock at cohort start
      if (!cohortClock.hasStarted) {
        const unlockIso = cohortClock.cohort.startDate;
        return {
          locked: true,
          moduleNumber: null,
          classNumber: 1,
          unlockIso,
          unlockShortLabel: formatCdmxDayAndTime(unlockIso),
          message: `Este recurso se habilitará el ${formatCdmxFullDateTime(
            unlockIso
          )} al iniciar la Clase 1.`,
        };
      }

      return {
        locked: false,
        moduleNumber: null,
        classNumber: 1,
        unlockIso: cohortClock.cohort.startDate,
        unlockShortLabel: '',
        message: '',
      };
    },
    [cohortClock]
  );

  const activeAreaLock = useMemo(
    () => getAreaCohortLock(activeArea),
    [getAreaCohortLock, activeArea]
  );

  const backendDocKey = useMemo(() => {
    if (
      activeArea === 'PREP' ||
      activeArea === 'OVERVIEW' ||
      activeArea === 'NOTICES' ||
      activeArea === 'FLASHCARDS' ||
      activeArea === 'PROJECT_EVAL'
    ) {
      return '00_MANUAL_GENERAL';
    }
    if (activeArea === 'RESOURCES') return '08_GLOSARIO_Y_BIBLIOGRAFIA';
    return activeArea;
  }, [activeArea]);

  // Canonical Firestore courseId (matches Panel Docente, Admin, Mi Campus & firestore.rules)
  const firestoreCourseId = useMemo(() => {
    if (!selectedCourse) return '';
    return (
      selectedCourse.catalogCourseId ||
      getBridgeByCollectionCode(selectedCourse.code)?.catalogCourseId ||
      selectedCourse.courseId
    );
  }, [selectedCourse]);

  // Load public course instructor profile (zero PII, always visible inside the course)
  useEffect(() => {
    if (!firestoreCourseId) {
      setCourseInstructorProfile(null);
      return;
    }
    let cancelled = false;
    const loadProfile = async () => {
      if (rbacSession?.role === 'SUPER_ADMIN') {
        await ensureCourseInstructorsSyncedOnce();
      }
      const profile = await getCourseInstructorProfile(firestoreCourseId).catch(() => null);
      if (!cancelled) setCourseInstructorProfile(profile);
    };
    void loadProfile();
    return () => {
      cancelled = true;
    };
  }, [firestoreCourseId, rbacSession?.role]);

  // Load instructor notices, complementary materials, optional live classes & personal feedback
  useEffect(() => {
    if (!firestoreCourseId || !user) {
      setCourseLiveSessions([]);
      setCourseFacultyResources([]);
      setMyStudentFeedback(null);
      setLivePanelOpen(false);
      return;
    }
    let cancelled = false;
    setLoadingNotices(true);
    setLivePanelOpen(false);
    Promise.all([
      listCourseLiveSessions(firestoreCourseId).catch(() => []),
      listCourseResources(firestoreCourseId).catch(() => []),
      getMyCourseStudentFeedback(firestoreCourseId, user.uid).catch(() => null),
    ])
      .then(([liveList, resList, feedbackDoc]) => {
        if (cancelled) return;
        setCourseLiveSessions(liveList);
        setCourseFacultyResources(resList);
        setMyStudentFeedback(feedbackDoc);
      })
      .finally(() => {
        if (!cancelled) setLoadingNotices(false);
      });
    return () => {
      cancelled = true;
    };
  }, [firestoreCourseId, user]);

  useEffect(() => {
    if (!selectedCourse) return;
    let cancelled = false;
    setDocLoading(true);
    setDocError(null);
    setAccessLocked('none');
    setServerCohortLockNotice(null);

    if (!user) {
      setDocMarkdown('');
      setAccessLocked('auth_required');
      setDocLoading(false);
      return;
    }

    // Direct-access client guard: never load or display locked module content before unlock time
    if (activeAreaLock.locked) {
      setDocMarkdown('');
      setDocLoading(false);
      return;
    }

    user
      .getIdToken()
      .then((token) =>
        fetch(`/api/collection/${selectedCourse.code}/doc/${backendDocKey}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
      )
      .then(async (res) => {
        if (res.status === 401) {
          if (!cancelled) {
            setDocMarkdown('');
            setAccessLocked('auth_required');
            setDocLoading(false);
          }
          return null;
        }
        if (res.status === 403) {
          const errPayload = (await res.json().catch(() => null)) as {
            code?: string;
            error?: string;
          } | null;
          if (!cancelled) {
            setDocMarkdown('');
            if (errPayload?.code === 'COHORT_MODULE_LOCKED') {
              setServerCohortLockNotice(
                errPayload.error ||
                  activeAreaLock.message ||
                  'Este módulo aún no se encuentra habilitado para tu generación.'
              );
              setAccessLocked('none');
            } else {
              setAccessLocked('not_authorized');
            }
            setDocLoading(false);
          }
          return null;
        }
        if (!res.ok) throw new Error('No se pudo cargar el contenido del curso.');
        return (await res.json()) as { markdown: string };
      })
      .then((data) => {
        if (!cancelled && data) {
          setAccessLocked('none');
          setServerCohortLockNotice(null);
          setDocMarkdown(data.markdown);
          setActiveSubtopicIdx(0);
          setActiveOverviewIdx(0);
          setShowActivitiesView(false);
          setDocLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setDocError(err instanceof Error ? err.message : 'Error cargando contenido.');
          setDocLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [
    selectedCourse,
    backendDocKey,
    user,
    activeAreaLock.locked,
    activeAreaLock.message,
  ]);

  // Student-filtered sections (omitting internal ficha técnica, justificación, resumen interno, manual tracking & teacher key)
  const studentOverviewSections = useMemo(() => {
    if (activeArea !== 'OVERVIEW' || !docMarkdown) return [];
    return extractStudentManualSections(docMarkdown);
  }, [activeArea, docMarkdown]);

  const moduleSubtopics = useMemo(() => {
    if (
      !docMarkdown ||
      activeArea === 'OVERVIEW' ||
      activeArea === 'PROJECT_EVAL'
    ) {
      return [];
    }
    return splitMarkdownIntoSubtopics(docMarkdown);
  }, [activeArea, docMarkdown]);

  const safeOverviewIdx =
    studentOverviewSections.length > 0
      ? Math.min(activeOverviewIdx, studentOverviewSections.length - 1)
      : 0;
  const activeOverviewSection = studentOverviewSections[safeOverviewIdx] ?? null;

  const safeSubtopicIdx =
    moduleSubtopics.length > 0 ? Math.min(activeSubtopicIdx, moduleSubtopics.length - 1) : 0;
  const activeSubtopic = moduleSubtopics[safeSubtopicIdx] ?? null;

  const allModulesCompleted = useMemo(() => {
    if (!selectedCourse || !progress) return false;
    return selectedCourse.modules.every((mod) => progress.completedModules.includes(mod.docKey));
  }, [selectedCourse, progress]);

  const finalQuizPassed = (progress?.quizScores.EXAMEN_FINAL ?? 0) >= 70;

  // Academic summary presentation PDF keyed by (courseCode, moduleDocKey)
  const activeModulePresentation = useMemo(() => {
    if (!selectedCourse || !isModuleArea(activeArea)) return null;
    return getModulePresentation(selectedCourse.code, activeArea);
  }, [selectedCourse, activeArea]);

  // Unique interactive pedagogical visual diagram keyed by (courseCode, moduleDocKey)
  const activeModuleVisualDiagram = useMemo(() => {
    if (!selectedCourse || !isModuleArea(activeArea)) return null;
    return getModuleVisualDiagram(selectedCourse.code, activeArea);
  }, [selectedCourse, activeArea]);

  // Interactive formative learning activities keyed by (courseCode, moduleDocKey)
  const activeModuleActivities = useMemo(() => {
    if (!selectedCourse || !isModuleArea(activeArea)) return [];
    return getModuleLearningActivities(selectedCourse.code, activeArea);
  }, [selectedCourse, activeArea]);

  const partESubtopicIdx = useMemo(() => {
    return moduleSubtopics.findIndex((sub) =>
      /parte\s*e|evaluaci/i.test(`${sub.badge} ${sub.fullTitle}`)
    );
  }, [moduleSubtopics]);

  const hasModuleActivities = isModuleArea(activeArea) && activeModuleActivities.length > 0;

  const handleOpenCourse = useCallback(
    (code: string, area: StudentViewArea = 'OVERVIEW') => {
      setSelectedCode(code);
      setActiveArea(area);
      setShowActivitiesView(false);
      if (isModuleArea(area)) setLastModuleVisited(area);
      onSelectCourseCode(code);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [onSelectCourseCode]
  );

  const handleBackToOverview = useCallback(() => {
    setSelectedCode(null);
    setShowActivitiesView(false);
    onSelectCourseCode(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [onSelectCourseCode]);

  const scrollToContentPanel = useCallback(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth';
    window.requestAnimationFrame(() => {
      const panel = contentPanelRef.current;
      if (panel) {
        const top = Math.max(0, panel.getBoundingClientRect().top + window.scrollY - 88);
        window.scrollTo({ top, behavior });
      } else {
        window.scrollTo({ top: 0, behavior });
      }
    });
  }, []);

  const handleSelectArea = useCallback(
    (area: StudentViewArea) => {
      if (area !== activeArea) {
        setActiveSubtopicIdx(0);
        setShowActivitiesView(false);
        const nextLock = getAreaCohortLock(area);
        const nextDocKey =
          area === 'PREP' ||
          area === 'OVERVIEW' ||
          area === 'NOTICES' ||
          area === 'FLASHCARDS' ||
          area === 'PROJECT_EVAL'
            ? '00_MANUAL_GENERAL'
            : area === 'RESOURCES'
            ? '08_GLOSARIO_Y_BIBLIOGRAFIA'
            : area;
        if (!nextLock.locked && nextDocKey !== backendDocKey) {
          setDocLoading(true);
          setDocMarkdown('');
        }
      }
      setActiveArea(area);
      if (isModuleArea(area)) setLastModuleVisited(area);
      scrollToContentPanel();
    },
    [activeArea, backendDocKey, getAreaCohortLock, scrollToContentPanel]
  );

  const courseAreaOrder = useMemo<StudentViewArea[]>(() => {
    const modCount = selectedCourse?.modulesCount ?? 6;
    const modAreas = MODULE_AREA_ORDER.filter((area) => {
      const m = area.match(/^0([1-6])_MODULO_\d$/);
      return !m || Number(m[1]) <= modCount;
    });
    return modAreas;
  }, [selectedCourse]);

  const activeAreaIdx = courseAreaOrder.indexOf(activeArea);
  const prevArea = activeAreaIdx > 0 ? courseAreaOrder[activeAreaIdx - 1] : null;
  const nextArea =
    activeAreaIdx >= 0 && activeAreaIdx < courseAreaOrder.length - 1
      ? courseAreaOrder[activeAreaIdx + 1]
      : null;

  const getAreaShortLabel = (area: StudentViewArea): string => {
    if (area === 'PREP') return 'Módulo 0 · Preparación previa';
    if (area === 'OVERVIEW') return 'Ficha del curso';
    if (area === 'NOTICES') return 'Avisos y Clases en Vivo';
    if (area === 'FLASHCARDS') return 'Flashcards de Repaso Activo';
    if (area === 'PROJECT_EVAL') return 'Evaluación final y Constancia';
    if (area === 'RESOURCES') return 'Bibliografía y recursos';
    const m = area.match(/^0([1-6])_MODULO_\d$/);
    return m ? `Módulo ${m[1]}` : area;
  };

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-10">
      {/* Compact Institutional Transparency Bar */}
      <div className="rounded-xl border border-[#22F3FF]/20 bg-[#0E152B]/85 px-5 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#B8C0DA]">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono-tabular bg-[#00E5FF]/15 text-[#22F3FF] border border-[#00E5FF]/30">
            <ShieldCheck className="w-3.5 h-3.5" />
            AULA DE ESTUDIO · $250 MXN POR PROGRAMA
          </span>
          <span>
            Oferta Académica <strong className="text-[#F4F5FA]">AULEVORA 01 — STARTER</strong> · {indexData?.courses.length ?? 13} programas prácticos de formación continua (sin RVOE ni acreditación universitaria oficial).
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {rbacSession?.role === 'SUPER_ADMIN' && (
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono-tabular text-[#D8B4FE] bg-[#7653D6]/15 border border-[#7653D6]/35 hover:bg-[#7653D6]/25 transition-colors cursor-pointer"
            >
              Documentación interna (ADMIN)
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
          {selectedCourse && (
            <button
              type="button"
              onClick={handleBackToOverview}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium nexus-btn-secondary whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Ver los {indexData?.courses.length ?? 13} programas
            </button>
          )}
        </div>
      </div>

      {rbacSession?.role === 'SUPER_ADMIN' && (
        <div className="rounded-xl border border-[#3B82F6]/40 bg-[#0C152B]/90 px-5 py-4 space-y-3.5 overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="space-y-1 min-w-0">
              <p className="text-xs font-mono-tabular font-semibold text-[#60A5FA] uppercase tracking-wider">
                Modo prueba del propietario activo (SUPER_ADMIN)
              </p>
              <p className="text-xs sm:text-sm text-[#D6DEEC] leading-relaxed max-w-4xl">
                Tienes acceso completo a los <strong className="text-[#FFFFFF]">{indexData?.courses.length ?? 13} programas</strong>, sus 6 módulos por curso, lecciones, presentaciones académicas PDF descargables, cuestionarios calificados en servidor y guardado de avance en Firestore. Las cuentas estudiantiles siguen protegidas y requieren pago verificado.
              </p>
            </div>
          </div>
          {indexData && !selectedCourse && (
            <div className="pt-3 border-t border-[#3B82F6]/20 space-y-2">
              <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#93C5FD]/80">
                Acceso rápido a módulos
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {indexData.courses.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    title={c.title}
                    onClick={() => handleOpenCourse(c.code, '01_MODULO_1')}
                    className="px-2.5 py-1.5 rounded-lg text-[11px] font-mono-tabular font-semibold bg-[#13203D] hover:bg-[#1D3260] text-[#93C5FD] hover:text-[#FFFFFF] border border-[#3B82F6]/35 hover:border-[#60A5FA]/70 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {c.officialCode || toOfficialAuCode(c.code)}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {indexLoading && (
        <div className="rounded-2xl border border-[rgba(244,245,250,0.09)] bg-[#101426]/80 p-10 text-center space-y-3">
          <p className="font-display text-lg text-[#F4F5FA]">Cargando cursos…</p>
          <p className="text-sm text-[#9BA3BE]">
            Preparando el catálogo académico de AULEVORA — Academia Digital.
          </p>
        </div>
      )}

      {indexError && !indexLoading && (
        <div className="rounded-2xl border border-red-400/30 bg-red-950/30 p-8 text-center space-y-3">
          <p className="font-display text-lg text-red-200">{indexError}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-4 py-2 rounded-lg text-sm nexus-btn-secondary cursor-pointer"
          >
            Reintentar
          </button>
        </div>
      )}

      {/* ================================================================= */}
      {/* VIEW 1: STUDENT COLLECTION OVERVIEW (5 CLEAN COURSE CARDS)        */}
      {/* ================================================================= */}
      {indexData && !selectedCourse && (
        <>
          <section className="space-y-6 pb-8 border-b border-[rgba(244,245,250,0.09)]">
            <div className="space-y-4 max-w-4xl">
              <p className="font-mono-tabular text-xs sm:text-sm nexus-neon-cyan tracking-wide">
                MODALIDAD GUIADA · 3 SÁBADOS EN VIVO (2 MÓDULOS POR SÁBADO)
              </p>
              <h1
                className="font-display font-bold tracking-tight nexus-neon-heading leading-[1.06]"
                style={{ fontSize: 'clamp(2rem, 4.2vw, 3.5rem)' }}
              >
                {indexData.totals.courses} programas guiados durante{' '}
                <span className="nexus-text-gradient">3 sábados</span>
              </h1>
              <p className="text-base sm:text-lg text-[#9BA3BE] leading-relaxed max-w-3xl">
                Avanza acompañado durante 3 sábados (2 módulos por sábado) con respaldo permanente en plataforma. Dentro de cada curso verás tu fecha exacta de inicio, el Módulo 0 de preparación y el desbloqueo automático de módulos, presentaciones PDF y evaluaciones.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1 max-w-3xl">
              {[
                { label: 'Programas oficiales', value: String(indexData.totals.courses), accent: '#60A5FA' },
                { label: 'Duración estimada', value: '12 h', accent: '#F4F5FA' },
                { label: 'Módulos prácticos', value: String(indexData.totals.modules), accent: '#3B82F6' },
                { label: 'Lecciones paso a paso', value: String(indexData.totals.lessons), accent: '#F87171' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[rgba(244,245,250,0.09)] bg-[#101426]/85 px-4 py-3.5"
                >
                  <p
                    className="font-mono-tabular font-bold text-xl sm:text-2xl"
                    style={{ color: stat.accent }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-xs text-[#9BA3BE] mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {indexData.courses.map((course, idx) => (
                <RevealBlock key={course.code} delay={idx * 0.05}>
                  <SpotlightTiltCard
                    accentHex={course.accentHex}
                    className="rounded-2xl nexus-surface-interactive overflow-hidden"
                  >
                    <div
                      className="h-1 w-full"
                      style={{
                        background: `linear-gradient(90deg, ${course.accentHex} 0%, rgba(118,83,214,0.35) 100%)`,
                      }}
                    />
                    <div className="relative z-10 p-6 sm:p-8 space-y-6">
                      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                        <div className="space-y-3 max-w-3xl">
                          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono-tabular">
                            <span
                              className="px-2.5 py-1 rounded-md font-semibold bg-[#090B14] border"
                              style={{
                                color: course.accentHex,
                                borderColor: `${course.accentHex}44`,
                              }}
                            >
                              {course.officialCode || toOfficialAuCode(course.code)}
                            </span>
                            <span className="text-[#9BA3BE]">{course.school}</span>
                            <span className="text-[#9BA3BE]">·</span>
                            <span className="text-[#D2D7EA]">
                              {course.level} · {course.durationHours} h · {course.modality}
                            </span>
                          </div>

                          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#F4F5FA] tracking-tight">
                            {course.title}
                          </h2>

                          <p className="text-sm sm:text-base text-[#B8C0DA] leading-relaxed">
                            {course.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap lg:flex-col gap-2.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleOpenCourse(course.code, '01_MODULO_1')}
                            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-medium nexus-btn-primary whitespace-nowrap cursor-pointer"
                          >
                            <Play className="w-4 h-4" />
                            Continuar aprendiendo
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenCourse(course.code, 'OVERVIEW')}
                            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium nexus-btn-secondary whitespace-nowrap cursor-pointer"
                          >
                            Ver ficha del curso
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Clean 6-Module Program Strip */}
                      <div className="space-y-2.5 pt-3 border-t border-[rgba(244,245,250,0.08)]">
                        <p className="text-xs font-mono-tabular text-[#9BA3BE]">
                          Programa de {course.modulesCount} módulos ({course.lessonsCount} lecciones):
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                          {course.modules.map((mod) => (
                            <button
                              key={mod.moduleId}
                              type="button"
                              onClick={() =>
                                handleOpenCourse(course.code, mod.docKey as StudentViewArea)
                              }
                              className="text-left rounded-lg px-3.5 py-2.5 bg-[#0A0E1C] hover:bg-[#161D38] border border-[rgba(244,245,250,0.07)] hover:border-[rgba(244,245,250,0.22)] transition-colors cursor-pointer group"
                            >
                              <span
                                className="text-[11px] font-mono-tabular block"
                                style={{ color: course.accentHex }}
                              >
                                Módulo {mod.number} · {mod.duration}
                              </span>
                              <span className="text-xs sm:text-sm text-[#E2E6F5] group-hover:text-white line-clamp-1 font-medium">
                                {mod.title.replace(/^Módulo\s+\d+\s*[:—-]\s*/i, '')}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Self-paced Completion & Certification Summary */}
                      <div className="rounded-xl bg-[#0B1020] border border-[rgba(244,245,250,0.07)] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
                        <div className="flex items-start sm:items-center gap-2.5">
                          <GraduationCap
                            className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0"
                            style={{ color: course.accentHex }}
                          />
                          <span className="text-[#9BA3BE]">
                            <strong className="text-[#F4F5FA]">Acreditación automática:</strong>{' '}
                            Completa los {course.modulesCount} módulos + Evaluación final (10 reactivos, mín. 7/10) y descarga tu constancia institucional en PDF.
                          </span>
                        </div>
                        <span className="font-mono-tabular text-xs text-[#9BA3BE] whitespace-nowrap shrink-0">
                          3 sábados en vivo · 2 mód./sábado
                        </span>
                      </div>
                    </div>
                  </SpotlightTiltCard>
                </RevealBlock>
              ))}
            </div>
          </section>
        </>
      )}

      {/* ================================================================= */}
      {/* VIEW 2: STUDENT COURSE SHEET & LEARNING WORKSPACE                 */}
      {/* ================================================================= */}
      {selectedCourse && (
        <div className="space-y-6">
          {/* Modern Course Sheet Hero Header (Section 4 — Experiencia Visual) */}
          <section className="nexus-surface rounded-2xl p-6 sm:p-8 space-y-5 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-1"
              style={{
                background: `linear-gradient(90deg, ${selectedCourse.accentHex} 0%, #3B82F6 55%, #EF4444 100%)`,
              }}
            />
            <DisciplineVisualArtwork
              courseCode={selectedCourse.officialCode || selectedCourse.code}
              accentHex={selectedCourse.accentHex}
              variant="header"
              className="hidden sm:block absolute right-0 top-0 h-full w-72 md:w-96 opacity-45"
            />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-start justify-between gap-6">
              <div className="space-y-3 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular">
                  <span
                    className="px-2.5 py-1 rounded-md font-semibold bg-[#090B14] border"
                    style={{
                      color: selectedCourse.accentHex,
                      borderColor: `${selectedCourse.accentHex}44`,
                    }}
                  >
                    {selectedCourse.officialCode || toOfficialAuCode(selectedCourse.code)}
                  </span>
                  <span className="text-[#9BA3BE]">{selectedCourse.school}</span>
                  <span className="text-[#9BA3BE]">·</span>
                  <span className="text-[#D2D7EA]">{selectedCourse.level}</span>
                  <span className="text-[#9BA3BE]">·</span>
                  <span className="text-[#D2D7EA]">
                    {selectedCourse.durationHours} horas ({selectedCourse.modulesCount} módulos)
                  </span>
                </div>

                <h1 className="font-display font-bold text-2xl sm:text-4xl text-[#F4F5FA] tracking-tight leading-tight">
                  {selectedCourse.title}
                </h1>

                <p className="text-sm sm:text-base text-[#B8C0DA] leading-relaxed">
                  {selectedCourse.description}
                </p>
              </div>

              <div className="flex flex-wrap lg:flex-col gap-2.5 shrink-0">
                {!cohortClock.hasStarted ? (
                  <button
                    type="button"
                    onClick={() => handleSelectArea('PREP')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-medium nexus-btn-primary whitespace-nowrap cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    Módulo 0: Preparación previa
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      const targetArea: StudentViewArea =
                        activeArea === 'OVERVIEW' || activeArea === 'PREP'
                          ? progress?.lastArea &&
                            isModuleArea(progress.lastArea as StudentViewArea) &&
                            !getAreaCohortLock(progress.lastArea as StudentViewArea).locked
                            ? (progress.lastArea as StudentViewArea)
                            : !getAreaCohortLock(lastModuleVisited).locked
                            ? lastModuleVisited
                            : '01_MODULO_1'
                          : '01_MODULO_1';
                      handleSelectArea(targetArea);
                      if (
                        (activeArea === 'OVERVIEW' || activeArea === 'PREP') &&
                        progress &&
                        progress.lastArea === targetArea &&
                        progress.lastSubtopicIndex > 0
                      ) {
                        setTimeout(() => setActiveSubtopicIdx(progress.lastSubtopicIndex), 200);
                      }
                    }}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-medium nexus-btn-primary whitespace-nowrap cursor-pointer"
                  >
                    <Play className="w-4 h-4" />
                    {activeArea === 'OVERVIEW' || activeArea === 'PREP'
                      ? 'Continuar aprendiendo'
                      : 'Ir al Módulo 1'}
                  </button>
                )}
                {user && rbacSession ? (
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(rbacSession.role === 'SUPER_ADMIN' ? 'control' : 'campus')
                    }
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium nexus-btn-secondary whitespace-nowrap cursor-pointer"
                  >
                    <Award className="w-3.5 h-3.5 text-[#22F3FF]" />
                    {rbacSession.role === 'SUPER_ADMIN'
                      ? 'Volver a AULEVORA CONTROL'
                      : 'Ver mi seguimiento en CAMPUS'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('inscripciones')}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium nexus-btn-secondary whitespace-nowrap cursor-pointer"
                  >
                    Inscribirme ahora
                  </button>
                )}
              </div>
            </div>

            {/* Clean Visual Metrics + Course Switcher */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[rgba(244,245,250,0.08)] text-xs">
              <div className="rounded-xl bg-[#0A0E1C]/90 border border-[rgba(244,245,250,0.07)] px-3.5 py-2.5">
                <span className="text-[#9BA3BE] block">Modelo educativo</span>
                <span className="font-medium text-[#F4F5FA]">
                  3 sábados en vivo · Respaldo en plataforma
                </span>
              </div>
              <div className="rounded-xl bg-[#0A0E1C]/90 border border-[rgba(244,245,250,0.07)] px-3.5 py-2.5">
                <span className="text-[#9BA3BE] block">Ritmo del curso</span>
                <span className="font-medium text-[#F4F5FA]">
                  2 módulos por sábado ({selectedCourse.modulesCount} módulos)
                </span>
              </div>
              <div className="rounded-xl bg-[#0A0E1C]/90 border border-[rgba(244,245,250,0.07)] px-3.5 py-2.5">
                <span className="text-[#9BA3BE] block">Desbloqueo actual</span>
                <span className="font-medium text-[#F4F5FA]">
                  {cohortClock.cohort.unlockMode === 'progressive'
                    ? 'Progresivo (Sábado 1, 2 y 3)'
                    : 'Completo al iniciar'}
                </span>
              </div>
              <div className="rounded-xl bg-[#0A0E1C]/90 border border-[rgba(244,245,250,0.07)] px-3.5 py-2.5">
                <span className="text-[#9BA3BE] block">Constancia institucional</span>
                <span className="font-medium text-[#22F3FF]">Automática en PDF con folio</span>
              </div>
            </div>

            {/* Real Student Progress Bar (Firestore-Synced when Signed In) */}
            <div className="rounded-xl bg-[#0A0E1C]/95 border border-[rgba(244,245,250,0.1)] p-4 space-y-3">
              {user ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      {syncStatus === 'saving' || progressSaving ? (
                        <Loader2 className="w-3.5 h-3.5 text-[#22F3FF] animate-spin" />
                      ) : syncStatus === 'pending_offline' || syncStatus === 'error' ? (
                        <CloudOff className="w-3.5 h-3.5 text-amber-300" />
                      ) : (
                        <Cloud className="w-3.5 h-3.5 text-[#22F3FF]" />
                      )}
                      <span className="font-mono-tabular text-[#22F3FF] uppercase">
                        Tu avance en este curso
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono-tabular border ${
                          syncStatus === 'saving'
                            ? 'bg-[#192142] text-[#22F3FF] border-[#22F3FF]/35'
                            : syncStatus === 'saved'
                            ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35'
                            : syncStatus === 'pending_offline'
                            ? 'bg-amber-500/15 text-amber-300 border-amber-400/35'
                            : syncStatus === 'error'
                            ? 'bg-rose-500/15 text-rose-300 border-rose-400/35'
                            : 'bg-[#090B14] text-[#9BA3BE] border-[rgba(244,245,250,0.1)]'
                        }`}
                      >
                        {syncStatus === 'saving'
                          ? 'Guardando...'
                          : syncStatus === 'saved'
                          ? 'Guardado en Firestore'
                          : syncStatus === 'pending_offline'
                          ? 'Pendiente (cola local)'
                          : syncStatus === 'error'
                          ? 'Error de sincronización'
                          : 'Listo para guardar'}
                      </span>
                      {(syncStatus === 'pending_offline' || syncStatus === 'error') &&
                        selectedCode &&
                        isValidCollectionCourseCode(selectedCode) && (
                          <button
                            type="button"
                            disabled={progressSaving}
                            onClick={() => {
                              void persistProgressUpdate(
                                {},
                                'Progreso sincronizado con Firestore.'
                              );
                            }}
                            className="text-[11px] text-[#22F3FF] hover:underline cursor-pointer"
                          >
                            Reintentar
                          </button>
                        )}
                    </div>
                    <div className="flex flex-wrap items-center gap-3 font-mono-tabular text-[#D2D7EA]">
                      <span>
                        Módulos: {progress?.completedModules.length ?? 0}/{selectedCourse.modulesCount}
                      </span>
                      <span>·</span>
                      <span>
                        Lecciones: {progress?.completedUnits.length ?? 0} comp. / {progress?.visitedUnits.length ?? 0} vistas
                      </span>
                      <span>·</span>
                      <span>
                        Prácticas: {progress ? Object.keys(progress.quizScores).length : 0}
                      </span>
                      <span>·</span>
                      <span className="font-semibold text-[#22F3FF]">
                        {progressLoading ? '...' : `${progress?.progressPercent ?? 0}%`}
                      </span>
                    </div>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#090B14] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${progress?.progressPercent ?? 0}%`,
                        background: `linear-gradient(90deg, ${selectedCourse.accentHex} 0%, #A855F7 65%, #FF3B7F 100%)`,
                      }}
                    />
                  </div>
                  {progressNotice && (
                    <p
                      role="status"
                      className={`text-xs ${
                        progressNotice.type === 'ok' ? 'text-emerald-300' : 'text-amber-300'
                      }`}
                    >
                      {progressNotice.text}
                    </p>
                  )}
                </>
              ) : (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <p className="font-mono-tabular text-[11px] text-[#60A5FA] uppercase">
                      Acceso para estudiantes inscritos · Inicia sesión con Google
                    </p>
                    <p className="text-xs text-[#C4CAD4]">
                      Inicia sesión con tu cuenta de Google autorizada para estudiar los módulos a tu ritmo, guardar tu progreso, presentar el cuestionario final automático y descargar tu constancia institucional.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('acceso')}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg nexus-btn-primary text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Iniciar sesión para guardar avance
                  </button>
                </div>
              )}
            </div>

            {indexData && (
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="text-xs font-mono-tabular text-[#9BA3BE] mr-1">
                  Otros cursos:
                </span>
                {indexData.courses.map((c) => {
                  const isCurrent = c.code === selectedCourse.code;
                  return (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => handleOpenCourse(c.code, 'PREP')}
                      className={`px-3 py-1 rounded-lg text-xs font-mono-tabular transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-[#1A2242] text-[#22F3FF] border border-[#22F3FF]/45'
                          : 'bg-[#090B14] text-[#9BA3BE] hover:text-[#F4F5FA] border border-[rgba(244,245,250,0.08)]'
                      }`}
                    >
                      {c.officialCode || toOfficialAuCode(c.code)}
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* Admin-only Time & Unlock Simulator Bar */}
          <CohortAdminSimulatorBar
            canSimulate={cohortClock.canSimulate}
            simMode={cohortClock.simMode}
            onChangeSimMode={cohortClock.setSimMode}
            effectiveUnlockMode={cohortClock.cohort.unlockMode}
            unlockOverride={cohortClock.unlockOverride}
            onChangeUnlockOverride={cohortClock.setUnlockOverride}
          />

          {/* Cohort Classroom Top Banner (Countdown + Google Calendar BEFORE start | Live Class CTA AFTER start) */}
          {(() => {
            const firestoreLiveUrl =
              courseLiveSessions.find(
                (s) =>
                  (s.status === 'live' || s.status === 'scheduled') &&
                  s.meetingUrl &&
                  s.meetingUrl.startsWith('https://')
              )?.meetingUrl || null;
            const currentClassBlock =
              cohortClock.activeTodayClass ??
              cohortClock.nextUpcomingClass ??
              cohortClock.dayBlocks[2];
            const liveJoinUrl =
              firestoreLiveUrl ||
              currentClassBlock?.liveUrl ||
              cohortClock.cohort.liveClassUrl;

            if (!cohortClock.hasStarted) {
              return (
                <section
                  aria-label="Cuenta regresiva de inicio de generación"
                  className="rounded-2xl border border-[#3B82F6]/40 bg-[#0A1124]/95 p-5 space-y-4"
                >
                  <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
                    <div className="space-y-1.5 max-w-2xl">
                      <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#60A5FA] flex items-center gap-2">
                        <Lock className="w-3.5 h-3.5 text-[#F87171]" />
                        Fecha de inicio confirmada · {formatCdmxFullDateTime(cohortClock.cohort.startDate)}
                      </p>
                      <h2 className="font-display text-lg sm:text-xl font-bold text-[#FFFFFF]">
                        Mientras arranca el Sábado 1, completa el Módulo 0 de Preparación previa
                      </h2>
                      <p className="text-xs sm:text-sm text-[#CBD2E8] leading-relaxed">
                        Tus clases serán durante 3 sábados ({cohortClock.cohort.scheduleLabel}). Los módulos y descargables se desbloquearán automáticamente al llegar cada fecha.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {cohortClock.dayBlocks.map((block) => (
                        <a
                          key={block.dayNumber}
                          href={buildGoogleCalendarUrl(
                            selectedCourse.title,
                            block,
                            cohortClock.cohort
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[40px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl nexus-btn-primary text-xs font-semibold whitespace-nowrap"
                          title={`Agregar Sábado ${block.dayNumber} (${block.dateLabel}) a Google Calendar`}
                        >
                          <CalendarPlus className="w-3.5 h-3.5 shrink-0" />
                          Google Calendar · Sábado {block.dayNumber}
                        </a>
                      ))}
                      <button
                        type="button"
                        onClick={() =>
                          downloadCohortCalendarIcs(selectedCourse.title, cohortClock.cohort)
                        }
                        className="min-h-[40px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl nexus-btn-secondary text-xs font-semibold cursor-pointer whitespace-nowrap"
                      >
                        <Download className="w-3.5 h-3.5 text-[#60A5FA] shrink-0" />
                        Los 3 sábados (.ics)
                      </button>
                    </div>
                  </div>
                  <CohortCountdown
                    cohort={cohortClock.cohort}
                    countdown={cohortClock.countdownToStart}
                    hasStarted={false}
                    variant="banner"
                  />
                </section>
              );
            }

            return (
              <section
                aria-label="Acceso a la clase en vivo de hoy"
                className="rounded-2xl border border-emerald-400/40 bg-gradient-to-r from-[#091A22]/95 via-[#0B1428]/95 to-[#0D162C]/95 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-emerald-300 flex items-center gap-2">
                    <Radio className="w-4 h-4 shrink-0" />
                    {cohortClock.activeTodayClass
                      ? `En curso hoy · ${cohortClock.activeTodayClass.title}`
                      : `${cohortClock.cohort.cohortLabel} · Módulos activos`}
                  </p>
                  <p className="font-display text-base sm:text-lg font-bold text-[#FFFFFF]">
                    {cohortClock.activeTodayClass
                      ? `Módulos ${cohortClock.activeTodayClass.modules[0]} y ${cohortClock.activeTodayClass.modules[1]} habilitados · ${cohortClock.activeTodayClass.timeRangeLabel}`
                      : currentClassBlock
                      ? `Próxima sesión: ${currentClassBlock.title} (${currentClassBlock.shortDateLabel})`
                      : 'Los 6 módulos y descargables ya se encuentran disponibles.'}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href={liveJoinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-[#FFFFFF] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <Video className="w-4 h-4 shrink-0" />
                    Entrar a la clase de hoy
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </section>
            );
          })()}

          {/* Maestro titular del curso */}
          {(() => {
            const resolvedInstructorName =
              courseInstructorProfile?.instructorName ||
              courseFacultyResources.find((r) => r.instructorName)?.instructorName ||
              courseLiveSessions.find((s) => s.instructorName)?.instructorName ||
              myStudentFeedback?.instructorName ||
              'Equipo Docente Aulevora';
            const resolvedInstructorTitle =
              courseInstructorProfile?.instructorTitle ||
              'Docente titular · Aulevora Academia Digital';
            const resolvedInstructorBio = courseInstructorProfile?.instructorBio;
            const hasMultipleTeachers = resolvedInstructorName.includes(' · ');
            const initials = resolvedInstructorName
              .split(/\s+/)
              .filter((p) => p && p !== '·')
              .slice(0, 2)
              .map((part) => part[0]?.toUpperCase() ?? '')
              .join('');

            return (
              <section
                aria-label={hasMultipleTeachers ? 'Maestros del curso' : 'Maestro del curso'}
                className="nexus-surface rounded-2xl px-4 sm:px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 font-display text-sm font-bold text-[#F4F5FA] border border-white/15"
                    style={{
                      background: `linear-gradient(135deg, ${selectedCourse.accentHex}33, rgba(168, 85, 247, 0.28))`,
                    }}
                    aria-hidden="true"
                  >
                    {initials || <GraduationCap className="w-5 h-5 text-[#00E5FF]" />}
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-tabular text-[10px] uppercase tracking-wider text-[#00E5FF]">
                        {hasMultipleTeachers ? 'Maestros del curso' : 'Maestro del curso'}
                      </span>
                      <span className="text-[11px] text-[#9BA3BE]">· {resolvedInstructorTitle}</span>
                    </div>
                    <p className="font-display text-sm sm:text-base font-semibold text-[#F4F5FA]">
                      {resolvedInstructorName}
                    </p>
                    {resolvedInstructorBio && (
                      <p className="text-xs text-[#C4CAD4] leading-relaxed">
                        {resolvedInstructorBio}
                      </p>
                    )}
                  </div>
                </div>
                {(rbacSession?.role === 'SUPER_ADMIN' || rbacSession?.role === 'INSTRUCTOR') && (
                  <button
                    type="button"
                    onClick={() => onNavigate('faculty')}
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium nexus-btn-secondary shrink-0 cursor-pointer self-start sm:self-center"
                  >
                    <GraduationCap className="w-3.5 h-3.5 text-[#00E5FF]" />
                    Editar maestro
                  </button>
                )}
              </section>
            );
          })()}

          {/* Phase 3: Clean, Collapsible Instructor Accompaniment Strip (100% Self-Paced Friendly) */}
          {user && accessLocked === 'none' && activeArea !== 'NOTICES' && (() => {
            const pinnedNotice =
              courseFacultyResources.find((r) => r.pinned && r.resourceType === 'Aviso académico') ??
              courseFacultyResources.find((r) => r.pinned) ??
              null;
            const upcomingSessions = courseLiveSessions.filter(
              (s) => s.status === 'live' || s.status === 'scheduled'
            );
            const recordedSessions = courseLiveSessions.filter(
              (s) =>
                s.status === 'completed' &&
                Boolean(s.recordingUrl && s.recordingUrl.startsWith('https://'))
            );
            const visibleLiveCount = upcomingSessions.length + recordedSessions.length;

            return (
              <div className="space-y-3">
                {/* 1. Discreet Banner for Latest Pinned Notice */}
                {pinnedNotice && (
                  <div className="rounded-xl border border-[#C83DFF]/30 bg-[#12112B]/90 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <Pin className="w-4 h-4 text-[#D8B4FE] shrink-0 mt-0.5" />
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono-tabular text-[10px] uppercase tracking-wider text-[#D8B4FE] px-1.5 py-0.5 rounded bg-[#C83DFF]/15 border border-[#C83DFF]/30">
                            Aviso fijado del docente
                          </span>
                          <span className="text-[11px] text-[#9BA3BE]">
                            {pinnedNotice.instructorName}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-semibold text-[#F4F5FA]">
                          {pinnedNotice.title}
                        </p>
                        <p className="text-xs text-[#C4CAD4] line-clamp-2">
                          {pinnedNotice.summary}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {pinnedNotice.resourceUrl && pinnedNotice.resourceUrl.startsWith('https://') && (
                        <a
                          href={pinnedNotice.resourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#1B1740] hover:bg-[#272059] text-[#E9D5FF] border border-[#C83DFF]/35 transition-colors"
                        >
                          Recurso
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => handleSelectArea('NOTICES')}
                        className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium nexus-btn-secondary cursor-pointer"
                      >
                        Ver avisos
                      </button>
                    </div>
                  </div>
                )}

                {/* 2. Warm Highlight Card for Personalized Instructor Feedback */}
                {myStudentFeedback && (
                  <div className="rounded-xl border border-amber-400/35 bg-gradient-to-r from-[#231914]/95 via-[#1C1726]/95 to-[#13182E]/95 px-4 sm:px-5 py-4 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-amber-300">
                        <MessageSquareHeart className="w-4 h-4 shrink-0" />
                        <span className="font-mono-tabular text-xs font-semibold uppercase tracking-wider">
                          Seguimiento de tu docente
                        </span>
                      </div>
                      <span className="font-mono-tabular text-[11px] text-amber-200/80">
                        {myStudentFeedback.instructorName}
                        {myStudentFeedback.updatedAt
                          ? ` · ${formatShortCompletionDate(myStudentFeedback.updatedAt.toISOString())}`
                          : ''}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#F8F3E8] leading-relaxed whitespace-pre-line">
                      {myStudentFeedback.message}
                    </p>
                  </div>
                )}

                {/* 3. Collapsible "Clases en Vivo (Opcionales)" Panel */}
                {visibleLiveCount > 0 && (
                  <div className="rounded-xl border border-[#00E5FF]/25 bg-[#0B1224]/92 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setLivePanelOpen((prev) => !prev)}
                      aria-expanded={livePanelOpen}
                      className="w-full min-h-[44px] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-left hover:bg-[#101B36]/80 transition-colors cursor-pointer"
                    >
                      <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                        <Video className="w-4 h-4 text-[#00E5FF] shrink-0" />
                        <span className="font-display text-xs sm:text-sm font-semibold text-[#F4F5FA]">
                          Clases en Vivo (Opcionales)
                        </span>
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-mono-tabular font-semibold bg-emerald-500/12 text-emerald-300 border border-emerald-400/30">
                          100% Opcional · No afecta tu avance a tu ritmo
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-[#93C5FD] shrink-0">
                        <span className="font-mono-tabular text-[11px]">
                          {upcomingSessions.length > 0
                            ? `${upcomingSessions.length} próxima${upcomingSessions.length === 1 ? '' : 's'}`
                            : `${recordedSessions.length} grabación${recordedSessions.length === 1 ? '' : 'es'}`}
                        </span>
                        {livePanelOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </div>
                    </button>

                    {livePanelOpen && (
                      <div className="px-4 pb-4 pt-2 border-t border-[rgba(244,245,250,0.08)] space-y-3">
                        <div className="divide-y divide-[rgba(244,245,250,0.07)]">
                          {[...upcomingSessions, ...recordedSessions].map((ses) => {
                            const isLiveNow = ses.status === 'live';
                            const isScheduled = ses.status === 'scheduled';
                            const hasMeeting = Boolean(
                              ses.meetingUrl && ses.meetingUrl.startsWith('https://')
                            );
                            const hasRecording = Boolean(
                              ses.recordingUrl && ses.recordingUrl.startsWith('https://')
                            );
                            return (
                              <div
                                key={ses.id}
                                className="py-3 first:pt-1 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                              >
                                <div className="space-y-1 min-w-0">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span
                                      className={`px-2 py-0.5 rounded text-[10px] font-mono-tabular font-semibold border ${
                                        isLiveNow
                                          ? 'text-emerald-300 border-emerald-400/40 bg-emerald-500/15'
                                          : isScheduled
                                          ? 'text-[#00E5FF] border-[#00E5FF]/35 bg-[#00E5FF]/10'
                                          : 'text-[#D8B4FE] border-[#C83DFF]/35 bg-[#C83DFF]/10'
                                      }`}
                                    >
                                      {isLiveNow
                                        ? 'EN VIVO AHORA'
                                        : isScheduled
                                        ? 'PRÓXIMA SESIÓN'
                                        : 'GRABACIÓN DISPONIBLE'}
                                    </span>
                                    <span className="font-mono-tabular text-[11px] text-[#9BA3BE]">
                                      {ses.scheduledDate} · {ses.startTime} ({ses.durationMinutes} min)
                                    </span>
                                  </div>
                                  <p className="text-xs sm:text-sm font-semibold text-[#F4F5FA]">
                                    {ses.title}
                                  </p>
                                  {ses.notes && (
                                    <p className="text-xs text-[#9BA3BE] line-clamp-2">{ses.notes}</p>
                                  )}
                                </div>
                                <div className="flex flex-wrap items-center gap-2 shrink-0">
                                  {(isLiveNow || isScheduled) && hasMeeting && (
                                    <a
                                      href={ses.meetingUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold nexus-btn-primary whitespace-nowrap"
                                    >
                                      <Video className="w-3.5 h-3.5" />
                                      Unirme a la clase
                                      <ExternalLink className="w-3 h-3" />
                                    </a>
                                  )}
                                  {hasRecording && (
                                    <a
                                      href={ses.recordingUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium bg-[#1C1638] hover:bg-[#271F4F] text-[#E9D5FF] border border-[#C83DFF]/40 whitespace-nowrap transition-colors"
                                    >
                                      <PlayCircle className="w-3.5 h-3.5" />
                                      Ver grabación
                                      <ExternalLink className="w-3 h-3" />
                                    </a>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        <div className="pt-2 border-t border-[rgba(244,245,250,0.06)] flex justify-end">
                          <button
                            type="button"
                            onClick={() => handleSelectArea('NOTICES')}
                            className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-[#93C5FD] hover:text-white cursor-pointer"
                          >
                            Ver tablón completo de avisos y sesiones
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })()}

          {/* Compact Sticky Mobile/Tablet Module Switcher (preserves reading space & 1-tap switching) */}
          <div className="lg:hidden sticky top-16 sm:top-[72px] z-30 px-3 py-2 rounded-xl border border-[#3B82F6]/30 bg-[#0A1022]/95 backdrop-blur-md flex items-center gap-2 shadow-lg">
            <label htmlFor="mobile-module-switcher" className="sr-only">
              Cambiar sección o módulo del curso
            </label>
            <select
              id="mobile-module-switcher"
              value={activeArea}
              onChange={(e) => handleSelectArea(e.target.value as StudentViewArea)}
              className="flex-1 min-w-0 min-h-[40px] rounded-lg bg-[#111933] border border-white/15 px-3 py-2 text-xs sm:text-sm font-medium text-[#F8FAFC] focus:outline-none focus:border-[#3B82F6]"
            >
              <option value="PREP">✓ Módulo 0: Preparación previa</option>
              <option value="OVERVIEW">Ficha del curso</option>
              <option value="NOTICES">
                Avisos y Clases en Vivo ({courseLiveSessions.length + courseFacultyResources.length})
              </option>
              {selectedCourse.modules.map((mod) => {
                const modLock = getAreaCohortLock(mod.docKey as StudentViewArea);
                const modState = progress
                  ? getModuleStudyState(
                      mod.docKey,
                      progress.completedModules,
                      progress.completedUnits,
                      progress.visitedUnits
                    )
                  : 'not_started';
                const statePrefix = modLock.locked
                  ? '🔒 '
                  : modState === 'completed'
                  ? '✓ '
                  : modState === 'in_progress'
                  ? '◐ '
                  : '';
                return (
                  <option key={mod.moduleId} value={mod.docKey}>
                    {statePrefix}Módulo {mod.number}:{' '}
                    {mod.title.replace(/^Módulo\s+\d+\s*[:—-]\s*/i, '')}
                    {modLock.locked ? ` (Abre ${modLock.unlockShortLabel})` : ''}
                  </option>
                );
              })}
              <option value="FLASHCARDS">
                {getAreaCohortLock('FLASHCARDS').locked
                  ? '🔒 Flashcards de Repaso Activo'
                  : '★ Flashcards de Repaso Activo'}
              </option>
              <option value="PROJECT_EVAL">
                {getAreaCohortLock('PROJECT_EVAL').locked
                  ? '🔒 Evaluación final y Constancia (Sábado 3)'
                  : finalQuizPassed
                  ? '✓ Evaluación final y Constancia'
                  : allModulesCompleted
                  ? '★ Evaluación final (Desbloqueada)'
                  : '🔒 Evaluación final y Constancia'}
              </option>
              <option value="RESOURCES">
                {getAreaCohortLock('RESOURCES').locked
                  ? '🔒 Bibliografía y recursos'
                  : 'Bibliografía y recursos'}
              </option>
            </select>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                disabled={!prevArea}
                onClick={() => prevArea && handleSelectArea(prevArea)}
                aria-label="Sección anterior"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg bg-[#111933] border border-white/15 text-[#E2E8F5] disabled:opacity-35 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={!nextArea}
                onClick={() => nextArea && handleSelectArea(nextArea)}
                aria-label="Siguiente sección"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg bg-[#111933] border border-white/15 text-[#E2E8F5] disabled:opacity-35 cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 2-Column Smart Student Workspace (Collapsible Independent-Scroll Sidebar on Desktop) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {!sidebarCollapsed ? (
              <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto pr-1 space-y-4">
                <div className="rounded-2xl border border-[rgba(244,245,250,0.1)] bg-[#101426]/92 p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2 px-1.5 pb-2.5 border-b border-[rgba(244,245,250,0.08)]">
                    <div className="flex items-center gap-2 min-w-0">
                      <Layers className="w-4 h-4 text-[#60A5FA] shrink-0" />
                      <div className="min-w-0 flex-1">
                        <h2 className="text-xs font-mono-tabular uppercase tracking-wider text-[#F4F5FA] truncate">
                          Ruta del curso
                        </h2>
                        {user && (
                          <div className="space-y-1.5 mt-0.5">
                            <p className="text-[11px] font-mono-tabular text-[#93C5FD]">
                              Avance: {progress?.progressPercent ?? 0}% · {progress?.completedModules.length ?? 0}/{selectedCourse.modulesCount} mód.
                            </p>
                            <div className="h-1 w-full rounded-full bg-[#090B14] overflow-hidden">
                              <motion.div
                                className="h-full rounded-full origin-left"
                                initial={false}
                                animate={{ width: `${Math.min(100, Math.max(0, progress?.progressPercent ?? 0))}%` }}
                                transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
                                style={{
                                  background: `linear-gradient(90deg, ${selectedCourse.accentHex} 0%, #3B82F6 60%, #EF4444 100%)`,
                                }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSidebarCollapsed(true)}
                      title="Ocultar barra lateral para ampliar lectura"
                      aria-label="Ocultar barra lateral de módulos"
                      className="p-1.5 rounded-lg text-[#9BA3BE] hover:text-white hover:bg-[#192142] transition-colors cursor-pointer shrink-0"
                    >
                      <PanelLeftClose className="w-4 h-4" />
                    </button>
                  </div>

                  <nav aria-label="Navegación del curso" className="space-y-1">
                    {/* Módulo 0: Única sección de bienvenida desbloqueada antes del inicio */}
                    <button
                      type="button"
                      onClick={() => handleSelectArea('PREP')}
                      className={`w-full text-left px-3 py-2.5 rounded-lg text-xs sm:text-sm transition-colors flex items-start gap-2.5 cursor-pointer ${
                        activeArea === 'PREP'
                          ? 'bg-[#192142] text-[#F4F5FA] border border-emerald-400/55 font-medium'
                          : 'text-[#E8ECFA] hover:bg-[#141D38] border border-emerald-400/25 bg-emerald-500/8'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                      <span className="leading-snug min-w-0 flex-1">
                        <span className="font-mono-tabular text-[10px] text-emerald-300 block">
                          Módulo 0 · Disponible ahora
                        </span>
                        <span className="block">Bienvenida y Preparación previa</span>
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectArea('OVERVIEW')}
                      className={`w-full text-left px-3 py-2.5 rounded-lg text-xs sm:text-sm transition-colors flex items-start gap-2.5 cursor-pointer ${
                        activeArea === 'OVERVIEW'
                          ? 'bg-[#192142] text-[#F4F5FA] border border-[#60A5FA]/50 font-medium'
                          : 'text-[#B8C0DA] hover:bg-[#141A33] hover:text-[#F4F5FA] border border-transparent'
                      }`}
                    >
                      <Compass
                        className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: activeArea === 'OVERVIEW' ? selectedCourse.accentHex : '#9BA3BE' }}
                      />
                      <span className="leading-snug">Información y programa del curso</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectArea('NOTICES')}
                      className={`w-full text-left px-3 py-2.5 rounded-lg text-xs sm:text-sm transition-colors flex items-start gap-2.5 cursor-pointer ${
                        activeArea === 'NOTICES'
                          ? 'bg-[#192142] text-[#F4F5FA] border border-[#00E5FF]/55 font-medium'
                          : 'text-[#E2E8F5] hover:bg-[#141D38] border border-[#00E5FF]/20 bg-[#0B1426]/65'
                      }`}
                    >
                      <Bell
                        className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: activeArea === 'NOTICES' ? '#00E5FF' : '#60A5FA' }}
                      />
                      <span className="leading-snug min-w-0 flex-1">
                        <span className="font-mono-tabular text-[10px] text-[#00E5FF] block">
                          Docente · {courseLiveSessions.length} LIVE · {courseFacultyResources.filter((r) => r.resourceType === 'Aviso académico').length} avisos
                        </span>
                        <span className="block">Avisos y Clases en Vivo</span>
                      </span>
                    </button>

                    <div className="pt-2 pb-1 px-2">
                      <p className="text-[10px] font-mono-tabular uppercase tracking-wider text-[#9BA3BE]/80">
                        Módulos del curso ({selectedCourse.modulesCount})
                      </p>
                    </div>
                    {selectedCourse.modules.map((mod) => {
                      const areaKey = mod.docKey as StudentViewArea;
                      const isActive = activeArea === areaKey;
                      const modLock = getAreaCohortLock(areaKey);
                      const classDayNum = getModuleClassNumber(mod.number);
                      const studyState = progress
                        ? getModuleStudyState(
                            areaKey,
                            progress.completedModules,
                            progress.completedUnits,
                            progress.visitedUnits
                          )
                        : 'not_started';
                      const completedDateStr = formatShortCompletionDate(
                        progress?.moduleCompletedAt?.[areaKey]
                      );
                      const statusLabel = modLock.locked
                        ? `Se desbloquea el ${modLock.unlockShortLabel}`
                        : studyState === 'completed'
                        ? completedDateStr
                          ? `Completado · ${completedDateStr}`
                          : 'Completado'
                        : studyState === 'in_progress'
                        ? 'En progreso'
                        : 'Disponible';
                      const statusColor = modLock.locked
                        ? 'text-amber-300/90'
                        : studyState === 'completed'
                        ? 'text-emerald-400'
                        : studyState === 'in_progress'
                        ? 'text-[#60A5FA]'
                        : 'text-[#93C5FD]';
                      return (
                        <button
                          key={mod.moduleId}
                          type="button"
                          onClick={() => handleSelectArea(areaKey)}
                          className={`w-full text-left px-3 py-2.5 rounded-lg text-xs sm:text-sm transition-all flex items-start gap-2.5 cursor-pointer ${
                            modLock.locked ? 'opacity-60 hover:opacity-80' : 'opacity-100'
                          } ${
                            isActive
                              ? 'bg-[#192142] text-[#F4F5FA] border border-[#60A5FA]/50 font-medium opacity-100'
                              : 'text-[#B8C0DA] hover:bg-[#141A33] hover:text-[#F4F5FA] border border-transparent'
                          }`}
                        >
                          {modLock.locked ? (
                            <Lock className="w-4 h-4 shrink-0 mt-0.5 text-amber-300/85" />
                          ) : studyState === 'completed' ? (
                            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                          ) : (
                            <BookOpen
                              className="w-4 h-4 shrink-0 mt-0.5"
                              style={{ color: isActive ? selectedCourse.accentHex : '#60A5FA' }}
                            />
                          )}
                          <span className="leading-snug min-w-0">
                            <span className="font-mono-tabular text-[10px] text-[#9BA3BE] block">
                              Sábado {classDayNum} · Módulo {mod.number}
                            </span>
                            <span className="block">
                              {mod.title.replace(/^Módulo\s+\d+\s*[:—-]\s*/i, '')}
                            </span>
                            <span className={`font-mono-tabular text-[10px] block mt-0.5 ${statusColor}`}>
                              {statusLabel}
                            </span>
                          </span>
                        </button>
                      );
                    })}

                    <div className="pt-2 pb-1 px-2">
                      <p className="text-[10px] font-mono-tabular uppercase tracking-wider text-[#9BA3BE]/80">
                        Repaso activo y evaluación
                      </p>
                    </div>
                    {(() => {
                      const flashcardsLock = getAreaCohortLock('FLASHCARDS');
                      const evalLock = getAreaCohortLock('PROJECT_EVAL');
                      const resourcesLock = getAreaCohortLock('RESOURCES');
                      return (
                        <>
                          <button
                            type="button"
                            onClick={() => handleSelectArea('FLASHCARDS')}
                            className={`w-full min-h-[44px] text-left px-3 py-2.5 rounded-lg text-xs sm:text-sm transition-colors flex items-start gap-2.5 cursor-pointer ${
                              flashcardsLock.locked ? 'opacity-60 hover:opacity-80' : ''
                            } ${
                              activeArea === 'FLASHCARDS'
                                ? 'bg-[#192142] text-[#F4F5FA] border border-[#60A5FA]/60 font-medium opacity-100'
                                : 'text-[#E8ECFA] hover:bg-[#141D38] border border-[#3B82F6]/25 bg-[#0B1426]/70'
                            }`}
                          >
                            {flashcardsLock.locked ? (
                              <Lock className="w-4 h-4 shrink-0 mt-0.5 text-amber-300/85" />
                            ) : (
                              <Brain
                                className="w-4 h-4 shrink-0 mt-0.5"
                                style={{ color: selectedCourse.accentHex }}
                              />
                            )}
                            <span className="leading-snug min-w-0">
                              <span className="font-mono-tabular text-[10px] text-[#60A5FA] block">
                                {flashcardsLock.locked
                                  ? `Se desbloquea el ${flashcardsLock.unlockShortLabel}`
                                  : `Práctica de recuperación · ${getCourseFlashcardDeck(selectedCourse.code)?.cards.length ?? 9} tarjetas`}
                              </span>
                              <span className="block">Flashcards de Repaso Activo</span>
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleSelectArea('PROJECT_EVAL')}
                            className={`w-full text-left px-3 py-2.5 rounded-lg text-xs sm:text-sm transition-colors flex items-start gap-2.5 cursor-pointer ${
                              evalLock.locked ? 'opacity-60 hover:opacity-80' : ''
                            } ${
                              activeArea === 'PROJECT_EVAL'
                                ? 'bg-[#192142] text-[#F4F5FA] border border-[#60A5FA]/60 font-medium opacity-100'
                                : !evalLock.locked && allModulesCompleted
                                ? 'text-[#F4F5FA] hover:bg-[#141D38] border border-emerald-400/35 bg-emerald-500/10'
                                : 'text-[#B8C0DA] hover:bg-[#141A33] hover:text-[#F4F5FA] border border-transparent'
                            }`}
                          >
                            {evalLock.locked ? (
                              <Lock className="w-4 h-4 shrink-0 mt-0.5 text-amber-300/85" />
                            ) : allModulesCompleted && finalQuizPassed ? (
                              <Award className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                            ) : allModulesCompleted ? (
                              <ClipboardList className="w-4 h-4 shrink-0 mt-0.5 text-[#60A5FA]" />
                            ) : (
                              <Lock className="w-4 h-4 shrink-0 mt-0.5 text-[#9BA3BE]" />
                            )}
                            <span className="leading-snug">
                              <span
                                className={`font-mono-tabular text-[10px] block ${
                                  evalLock.locked
                                    ? 'text-amber-300/90'
                                    : allModulesCompleted && finalQuizPassed
                                    ? 'text-emerald-400'
                                    : allModulesCompleted
                                    ? 'text-[#60A5FA]'
                                    : 'text-[#9BA3BE]'
                                }`}
                              >
                                {evalLock.locked
                                  ? `Se desbloquea el ${evalLock.unlockShortLabel}`
                                  : allModulesCompleted && finalQuizPassed
                                  ? `Aprobado (${progress?.quizScores.EXAMEN_FINAL}%) · Constancia lista`
                                  : allModulesCompleted
                                  ? 'Desbloqueado · 10 preguntas (opción múltiple)'
                                  : `Bloqueado (${progress?.completedModules.length ?? 0}/${selectedCourse.modulesCount} mód.)`}
                              </span>
                              Evaluación final y Constancia
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleSelectArea('RESOURCES')}
                            className={`w-full text-left px-3 py-2.5 rounded-lg text-xs sm:text-sm transition-colors flex items-start gap-2.5 cursor-pointer ${
                              resourcesLock.locked ? 'opacity-60 hover:opacity-80' : ''
                            } ${
                              activeArea === 'RESOURCES'
                                ? 'bg-[#192142] text-[#F4F5FA] border border-[#60A5FA]/50 font-medium opacity-100'
                                : 'text-[#B8C0DA] hover:bg-[#141A33] hover:text-[#F4F5FA] border border-transparent'
                            }`}
                          >
                            {resourcesLock.locked ? (
                              <Lock className="w-4 h-4 shrink-0 mt-0.5 text-amber-300/85" />
                            ) : (
                              <FileText
                                className="w-4 h-4 shrink-0 mt-0.5"
                                style={{
                                  color:
                                    activeArea === 'RESOURCES'
                                      ? selectedCourse.accentHex
                                      : '#9BA3BE',
                                }}
                              />
                            )}
                            <span className="leading-snug min-w-0">
                              <span className="block">Bibliografía y recursos</span>
                              {resourcesLock.locked && (
                                <span className="font-mono-tabular text-[10px] text-amber-300/90 block">
                                  Se desbloquea el {resourcesLock.unlockShortLabel}
                                </span>
                              )}
                            </span>
                          </button>
                        </>
                      );
                    })()}
                  </nav>
                </div>

                {/* Subtopic Quick Index when inside an UNLOCKED Module or Resources */}
                {moduleSubtopics.length > 1 && !docLoading && !activeAreaLock.locked && (
                  <div className="rounded-2xl border border-[rgba(244,245,250,0.09)] bg-[#0C1020]/90 p-4 space-y-2">
                    <div className="flex items-center justify-between px-2">
                      <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#9BA3BE]">
                        Subtemas ({moduleSubtopics.length})
                      </p>
                      {readingMode === 'subtopics' && (
                        <span className="font-mono-tabular text-[11px] text-[#60A5FA]">
                          {safeSubtopicIdx + 1}/{moduleSubtopics.length}
                        </span>
                      )}
                    </div>
                    <ul className="space-y-1 max-h-[260px] overflow-y-auto pr-1">
                      {moduleSubtopics.map((sub, idx) => {
                        const isCurrentSub = readingMode === 'subtopics' && idx === safeSubtopicIdx;
                        return (
                          <li key={sub.id}>
                            <button
                              type="button"
                              onClick={() => {
                                if (readingMode === 'subtopics') {
                                  setActiveSubtopicIdx(idx);
                                  scrollToContentPanel();
                                } else {
                                  const el = document.getElementById(sub.id);
                                  if (el) {
                                    el.scrollIntoView({
                                      behavior: prefersReducedMotion ? 'auto' : 'smooth',
                                      block: 'start',
                                    });
                                  }
                                }
                              }}
                              className={`w-full text-left px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer leading-snug ${
                                isCurrentSub
                                  ? 'bg-[#192142] text-[#93C5FD] font-medium border border-[#60A5FA]/40'
                                  : 'text-[#9BA3BE] hover:text-[#F4F5FA] hover:bg-[#141A33] border border-transparent'
                              }`}
                            >
                              <span className="font-mono-tabular text-[10px] opacity-75 block">
                                {sub.badge} · ~{sub.estimatedMinutes} min
                              </span>
                              <span className="line-clamp-1">{sub.shortTitle}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </aside>
            ) : null}

            {/* Right Main Student Content Pane */}
            <section
              ref={contentPanelRef}
              className={`${
                sidebarCollapsed ? 'lg:col-span-12' : 'lg:col-span-8 xl:col-span-9'
              } rounded-2xl border border-[rgba(244,245,250,0.1)] bg-[#101426]/85 p-5 sm:p-9 space-y-8 min-w-0 scroll-mt-24`}
            >
              {sidebarCollapsed && (
                <div className="hidden lg:flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                  <button
                    type="button"
                    onClick={() => setSidebarCollapsed(false)}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium nexus-btn-secondary cursor-pointer"
                  >
                    <PanelLeftOpen className="w-4 h-4" />
                    Mostrar índice de módulos
                  </button>
                  <span className="text-xs font-mono-tabular text-[#93C5FD]">
                    Viendo: {getAreaShortLabel(activeArea)}
                  </span>
                </div>
              )}

              <motion.div
                key={`${selectedCourse.code}-${activeArea}-${readingMode === 'subtopics' ? safeSubtopicIdx : 'full'}`}
                initial={false}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.14 }}
                className="space-y-8"
              >
              {/* Clear Breadcrumbs: Inicio > Curso > Sección */}
              <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono-tabular text-[#9BA3BE] pb-2 border-b border-[rgba(244,245,250,0.06)]">
                <button
                  type="button"
                  onClick={() => onNavigate('inicio')}
                  className="hover:text-[#F4F5FA] transition-colors cursor-pointer"
                >
                  Inicio
                </button>
                <span aria-hidden="true">›</span>
                <button
                  type="button"
                  onClick={() => handleSelectArea('OVERVIEW')}
                  className="hover:text-[#F4F5FA] transition-colors cursor-pointer truncate max-w-[200px]"
                >
                  {selectedCourse.officialCode || toOfficialAuCode(selectedCourse.code)}
                </button>
                <span aria-hidden="true">›</span>
                <span className="text-[#93C5FD] font-semibold">
                  {getAreaShortLabel(activeArea)}
                </span>
              </nav>
              {docLoading ? (
                <div className="py-8 space-y-5 animate-pulse" role="status" aria-label="Cargando contenido del módulo">
                  <div className="h-4 w-40 rounded bg-[#1A2444]" />
                  <div className="h-8 w-3/4 rounded-lg bg-[#1A2444]" />
                  <div className="h-4 w-full rounded bg-[#141D38]" />
                  <div className="h-4 w-5/6 rounded bg-[#141D38]" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="h-28 rounded-xl bg-[#111932]" />
                    <div className="h-28 rounded-xl bg-[#111932]" />
                  </div>
                  <div className="h-4 w-2/3 rounded bg-[#141D38]" />
                </div>
              ) : accessLocked !== 'none' ? (
                <div className="rounded-2xl border border-[#00E5FF]/30 bg-[#0B1020] p-6 sm:p-8 space-y-6">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#00E5FF]/10 border border-[#00E5FF]/35 flex items-center justify-center shrink-0">
                      <Lock className="w-5 h-5 text-[#00E5FF]" />
                    </div>
                    <div className="space-y-1.5">
                      <p className="font-mono-tabular text-xs uppercase text-[#00E5FF]">
                        {accessLocked === 'auth_required'
                          ? 'Inicia sesión para acceder a tu programa'
                          : 'Acceso individual restringido'}
                      </p>
                      <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F4F5FA]">
                        {selectedCourse.officialCode || toOfficialAuCode(selectedCourse.code)} — {selectedCourse.title}
                      </h2>
                      <p className="text-sm text-[#9BA3BE] leading-relaxed">
                        {accessLocked === 'auth_required'
                          ? 'El contenido académico completo, lecciones, actividades y evaluaciones están disponibles exclusivamente para estudiantes con acceso habilitado en su cuenta de Google.'
                          : 'Tu cuenta actual no tiene acceso activo a este programa. Si ya realizaste tu pago ($250 MXN), verifica que iniciaste sesión con el mismo correo de Google proporcionado al administrador.'}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="rounded-xl bg-[#101426] hairline-border p-3.5">
                      <span className="text-[#9BA3BE] block">Precio individual</span>
                      <span className="font-mono-tabular text-base font-bold text-[#00E5FF]">
                        $250 MXN
                      </span>
                    </div>
                    <div className="rounded-xl bg-[#101426] hairline-border p-3.5">
                      <span className="text-[#9BA3BE] block">Estructura</span>
                      <span className="font-mono-tabular text-sm font-semibold text-[#F4F5FA]">
                        {selectedCourse.modulesCount} módulos · {selectedCourse.lessonsCount} lecciones
                      </span>
                    </div>
                    <div className="rounded-xl bg-[#101426] hairline-border p-3.5">
                      <span className="text-[#9BA3BE] block">Modalidad</span>
                      <span className="font-mono-tabular text-sm font-semibold text-[#F4F5FA]">
                        {selectedCourse.modality}
                      </span>
                    </div>
                  </div>

                  {selectedCourse.modules.length > 0 && (
                    <div className="space-y-2">
                      <p className="font-mono-tabular text-[11px] uppercase text-[#9BA3BE]">
                        Temario general del programa
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {selectedCourse.modules.map((mod) => (
                          <div
                            key={mod.moduleId}
                            className="rounded-lg bg-[#101426]/80 hairline-border px-3.5 py-2.5 text-xs text-[#F4F5FA]"
                          >
                            <span className="font-mono-tabular text-[#00E5FF] mr-1.5">
                              M{mod.number}.
                            </span>
                            {mod.title.replace(/^Módulo\s+\d+\s*[:—-]\s*/i, '')}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-3 pt-2">
                    {accessLocked === 'auth_required' ? (
                      <button
                        type="button"
                        onClick={() => onNavigate('acceso')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl nexus-btn-primary text-xs sm:text-sm font-medium cursor-pointer"
                      >
                        Iniciar sesión con Google
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onNavigate('campus')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl nexus-btn-primary text-xs sm:text-sm font-medium cursor-pointer"
                      >
                        Ir a mi Campus personal
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onNavigate('inscripciones')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl nexus-btn-secondary text-xs sm:text-sm font-medium cursor-pointer"
                    >
                      Comprar programa ($250 MXN)
                    </button>
                  </div>
                </div>
              ) : docError ? (
                <div className="rounded-xl border border-red-400/30 bg-red-950/30 p-6 text-sm text-red-200">
                  {docError}
                </div>
              ) : activeAreaLock.locked || serverCohortLockNotice ? (
                /* DIRECT-ACCESS PROTECTION: LOCKED MODULE / RESOURCE VIEW (ZERO CONTENT OR DOWNLOADS EXPOSED) */
                <div className="rounded-2xl border border-amber-400/35 bg-[#0B1020] p-6 sm:p-8 space-y-6">
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-amber-500/12 border border-amber-400/40 flex items-center justify-center shrink-0">
                      <Lock className="w-5 h-5 text-amber-300" />
                    </div>
                    <div className="space-y-2">
                      <p className="font-mono-tabular text-xs uppercase tracking-wider text-amber-300">
                        {activeArea === 'PROJECT_EVAL'
                          ? 'Evaluación final bloqueada · última semana'
                          : `Contenido bloqueado hasta la fecha de clase · ${cohortClock.cohort.cohortLabel}`}
                      </p>
                      <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F4F5FA]">
                        {getAreaShortLabel(activeArea)}
                      </h2>
                      <p className="text-sm sm:text-base text-[#E2E8F5] leading-relaxed">
                        {serverCohortLockNotice || activeAreaLock.message}
                      </p>
                    </div>
                  </div>

                  <CohortCountdown
                    cohort={cohortClock.cohort}
                    countdown={cohortClock.countdownToStart}
                    hasStarted={cohortClock.hasStarted}
                    activeTodayClass={cohortClock.activeTodayClass}
                    nextUpcomingClass={cohortClock.nextUpcomingClass}
                    variant="banner"
                  />

                  <div className="rounded-xl bg-[#070B16] border border-[#243049] p-4 text-xs sm:text-sm text-[#CBD2E8] leading-relaxed">
                    {activeArea === 'PROJECT_EVAL'
                      ? 'La evaluación final y la emisión de nuevas constancias permanecen protegidas hasta la última semana del programa: '
                      : 'Las lecciones, presentaciones PDF descargables y actividades de esta sesión permanecen protegidas hasta que inicie el '}
                    <strong className="text-[#FFFFFF]">Sábado {activeAreaLock.classNumber}</strong> (validado con la hora oficial del servidor en CDMX). Mientras tanto puedes continuar con tu preparación.
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleSelectArea('PREP')}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl nexus-btn-primary text-xs sm:text-sm font-semibold cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 shrink-0" />
                      Ir al Módulo 0: Preparación previa
                    </button>
                    {cohortClock.dayBlocks[activeAreaLock.classNumber - 1] && (
                      <a
                        href={buildGoogleCalendarUrl(
                          selectedCourse.title,
                          cohortClock.dayBlocks[activeAreaLock.classNumber - 1],
                          cohortClock.cohort
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl nexus-btn-secondary text-xs sm:text-sm font-semibold"
                      >
                        <CalendarPlus className="w-4 h-4 text-[#60A5FA] shrink-0" />
                        Agregar Sábado {activeAreaLock.classNumber} a Google Calendar
                      </a>
                    )}
                  </div>
                </div>
              ) : activeArea === 'PREP' ? (
                <CohortPrepModuleZero
                  catalogCourseId={firestoreCourseId}
                  officialCode={selectedCourse.officialCode || toOfficialAuCode(selectedCourse.code)}
                  courseTitle={selectedCourse.title}
                  cohort={cohortClock.cohort}
                  dayBlocks={cohortClock.dayBlocks}
                  hasStarted={cohortClock.hasStarted}
                />
              ) : activeArea === 'OVERVIEW' ? (
                /* CLEAN STUDENT OVERVIEW: ONLY SECTIONS 1–8 & 11 (ZERO INTERNAL ADMIN BLOAT) */
                <div className="space-y-7">
                  <div className="space-y-3 pb-5 border-b border-[rgba(244,245,250,0.09)]">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-mono-tabular text-xs text-[#22F3FF]">
                        INFORMACIÓN DEL CURSO · VISTA DEL ESTUDIANTE
                      </span>
                      <button
                        type="button"
                        onClick={() => handleSelectArea('01_MODULO_1')}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#22F3FF] hover:underline cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        Ir directo al Módulo 1
                      </button>
                    </div>

                    {/* Clean Student Section Pills (1-8 & 11) */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {studentOverviewSections.map((sec, idx) => {
                        const isCurrent = idx === safeOverviewIdx;
                        return (
                          <button
                            key={sec.key}
                            type="button"
                            onClick={() => setActiveOverviewIdx(idx)}
                            className={`px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
                              isCurrent
                                ? 'bg-[#1B2348] text-[#F4F5FA] border border-[#22F3FF]/50 shadow-[0_0_16px_-6px_rgba(34,243,255,0.45)] font-medium'
                                : 'bg-[#0A0E1E] text-[#9BA3BE] hover:text-[#F4F5FA] border border-[rgba(244,245,250,0.08)]'
                            }`}
                          >
                            <span
                              className="font-mono-tabular mr-1.5 font-semibold"
                              style={{ color: isCurrent ? selectedCourse.accentHex : '#7653D6' }}
                            >
                              {sec.studentOrder}.
                            </span>
                            {sec.shortLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {activeOverviewSection && (
                    <div className="space-y-6">
                      <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#F4F5FA] tracking-tight">
                        {activeOverviewSection.label}
                      </h2>

                      {/* Interactive 6-Module visual grid when viewing Section 7 (Programa) */}
                      {activeOverviewSection.key === 'programa' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2">
                          {selectedCourse.modules.map((mod) => {
                            const modLock = getAreaCohortLock(mod.docKey as StudentViewArea);
                            return (
                              <button
                                key={mod.moduleId}
                                type="button"
                                onClick={() => handleSelectArea(mod.docKey as StudentViewArea)}
                                className={`text-left rounded-xl p-4 bg-[#0B1020] hover:bg-[#151D3A] border border-[rgba(244,245,250,0.09)] hover:border-[#22F3FF]/40 transition-all cursor-pointer group space-y-1.5 ${
                                  modLock.locked ? 'opacity-65' : ''
                                }`}
                              >
                                <div className="flex items-center justify-between text-xs font-mono-tabular">
                                  <span
                                    className="inline-flex items-center gap-1.5"
                                    style={{ color: modLock.locked ? '#FCD34D' : selectedCourse.accentHex }}
                                  >
                                    {modLock.locked && <Lock className="w-3.5 h-3.5" />}
                                    Día {getModuleClassNumber(mod.number)} · Módulo {mod.number}
                                  </span>
                                  <span className="text-[#9BA3BE]">
                                    {modLock.locked ? modLock.unlockShortLabel : mod.duration}
                                  </span>
                                </div>
                                <p className="font-display text-sm font-semibold text-[#F4F5FA] group-hover:text-[#22F3FF] transition-colors">
                                  {mod.title.replace(/^Módulo\s+\d+\s*[:—-]\s*/i, '')}
                                </p>
                                <p className="text-xs text-[#9BA3BE] line-clamp-2 leading-relaxed">
                                  {modLock.locked
                                    ? `Se desbloquea el ${modLock.unlockShortLabel}`
                                    : mod.description}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      )}

                      <MarkdownArticle
                        markdown={activeOverviewSection.markdown}
                        accentHex={selectedCourse.accentHex}
                        chunkSubcards
                      />
                    </div>
                  )}

                  {/* Active Recall Flashcards Callout */}
                  <div className="rounded-xl border border-[#3B82F6]/35 bg-gradient-to-r from-[#0B152A] to-[#111A36] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <p className="font-mono-tabular text-xs text-[#60A5FA]">
                        PRÁCTICA DE RECUPERACIÓN · FLASHCARDS INTERACTIVAS
                      </p>
                      <p className="text-sm font-semibold text-[#F4F5FA]">
                        {getCourseFlashcardDeck(selectedCourse.code)?.deckTitle ??
                          'Flashcards de Repaso Activo del programa'}
                      </p>
                      <p className="text-xs text-[#CBD2E8] leading-relaxed">
                        Entrena tu memoria a largo plazo con escenarios reales, errores comunes y decisiones técnicas antes de presentar la evaluación final.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectArea('FLASHCARDS')}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold nexus-btn-primary whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Brain className="w-3.5 h-3.5" />
                      Practicar flashcards
                    </button>
                  </div>

                  <div className="rounded-xl border border-[#22F3FF]/20 bg-[#0B1426]/85 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <p className="font-mono-tabular text-xs text-[#22F3FF]">
                        SEGUIMIENTO AUTOMÁTICO EN AULEVORA CAMPUS
                      </p>
                      <p className="text-xs sm:text-sm text-[#B8C0DA] leading-relaxed">
                        Tu avance real en módulos, lecciones publicadas, actividades, evaluaciones y calificaciones se consulta directamente desde tu panel personal en AULEVORA CAMPUS.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate(user ? 'campus' : 'acceso')}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-medium nexus-btn-secondary whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {user ? 'Ir a AULEVORA CAMPUS' : 'Iniciar sesión en CAMPUS'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ) : activeArea === 'NOTICES' ? (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[rgba(244,245,250,0.1)]">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-mono-tabular text-xs text-[#00E5FF] uppercase tracking-wider">
                          Tablón del curso · {selectedCourse.officialCode || toOfficialAuCode(selectedCourse.code)}
                        </p>
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-mono-tabular font-semibold bg-emerald-500/12 text-emerald-300 border border-emerald-400/30">
                          {cohortClock.cohort.cohortLabel} · 3 clases en vivo
                        </span>
                      </div>
                      <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F4F5FA]">
                        Avisos del Docente y Clases en Vivo
                      </h2>
                      <p className="text-xs sm:text-sm text-[#9BA3BE]">
                        Consulta los enlaces de tus sesiones guiadas, grabaciones de respaldo, avisos fijados y notas de acompañamiento de tu generación.
                      </p>
                    </div>
                    {(rbacSession?.role === 'INSTRUCTOR' || rbacSession?.role === 'SUPER_ADMIN') && (
                      <button
                        type="button"
                        onClick={() => onNavigate('faculty')}
                        className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium nexus-btn-primary whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
                      >
                        <Bell className="w-3.5 h-3.5" />
                        Abrir Panel Docente
                      </button>
                    )}
                  </div>

                  {loadingNotices ? (
                    <div className="py-10 flex items-center justify-center gap-2 text-sm text-[#9BA3BE]">
                      <Loader2 className="w-4 h-4 animate-spin text-[#00E5FF]" />
                      Cargando avisos, acompañamiento y sesiones...
                    </div>
                  ) : (
                    <div className="space-y-5">
                      {/* Personalized Feedback Card if instructor left one */}
                      {myStudentFeedback && (
                        <section className="rounded-xl border border-amber-400/40 bg-gradient-to-r from-[#231914]/95 via-[#1C1726]/95 to-[#13182E]/95 p-5 space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2 text-amber-300">
                              <MessageSquareHeart className="w-4 h-4 shrink-0" />
                              <h3 className="font-display text-sm sm:text-base font-semibold">
                                Seguimiento de tu docente
                              </h3>
                            </div>
                            <span className="font-mono-tabular text-[11px] text-amber-200/80">
                              {myStudentFeedback.instructorName}
                              {myStudentFeedback.updatedAt
                                ? ` · ${formatShortCompletionDate(myStudentFeedback.updatedAt.toISOString())}`
                                : ''}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-[#F8F3E8] leading-relaxed whitespace-pre-line">
                            {myStudentFeedback.message}
                          </p>
                        </section>
                      )}

                      {/* Optional Live Classes */}
                      <section className="rounded-xl border border-[rgba(244,245,250,0.1)] bg-[#0A0E1C]/90 overflow-hidden">
                        <div className="px-5 py-3.5 border-b border-[rgba(244,245,250,0.08)] flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Video className="w-4 h-4 text-[#00E5FF]" />
                            <h3 className="font-display text-sm sm:text-base font-semibold text-[#F4F5FA]">
                              Clases en Vivo (Opcionales) ({courseLiveSessions.length})
                            </h3>
                          </div>
                          <span className="font-mono-tabular text-[10px] text-emerald-300">
                            No bloquea módulos, flashcards ni constancia
                          </span>
                        </div>
                        {courseLiveSessions.length === 0 ? (
                          <div className="p-5 text-xs sm:text-sm text-[#9BA3BE] leading-relaxed">
                            No hay sesiones en vivo programadas por el momento. Tu curso sigue 100% disponible a tu ritmo; cuando tu docente programe una sesión opcional o suba una grabación, aparecerá aquí.
                          </div>
                        ) : (
                          <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                            {courseLiveSessions.map((ses) => {
                              const badge =
                                ses.status === 'live'
                                  ? { label: 'EN VIVO AHORA', cls: 'text-emerald-300 border-emerald-400/40 bg-emerald-500/10' }
                                  : ses.status === 'scheduled'
                                  ? { label: 'PROGRAMADA', cls: 'text-[#00E5FF] border-[#00E5FF]/40 bg-[#00E5FF]/10' }
                                  : ses.status === 'completed'
                                  ? { label: 'FINALIZADA', cls: 'text-[#9BA3BE] border-[#9BA3BE]/30 bg-[#9BA3BE]/10' }
                                  : { label: 'CANCELADA', cls: 'text-rose-300 border-rose-400/35 bg-rose-500/10' };
                              const canJoin =
                                (ses.status === 'live' || ses.status === 'scheduled') &&
                                Boolean(ses.meetingUrl && ses.meetingUrl.startsWith('https://'));
                              const hasRecording =
                                ses.status !== 'cancelled' &&
                                Boolean(ses.recordingUrl && ses.recordingUrl.startsWith('https://'));
                              return (
                                <div key={ses.id} className="p-5 space-y-2.5">
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <p className="font-mono-tabular text-[11px] text-[#00E5FF]">
                                      {ses.sessionType} · {ses.scheduledDate} · {ses.startTime} ({ses.durationMinutes} min) · {ses.instructorName}
                                    </p>
                                    <span className={`px-2 py-0.5 rounded-md border text-[10px] font-mono-tabular font-semibold ${badge.cls}`}>
                                      {badge.label}
                                    </span>
                                  </div>
                                  <p className="font-display text-sm sm:text-base font-semibold text-[#F4F5FA]">
                                    {ses.title}
                                  </p>
                                  {ses.notes && (
                                    <p className="text-xs sm:text-sm text-[#C4CAD4] whitespace-pre-line">
                                      {ses.notes}
                                    </p>
                                  )}
                                  {(canJoin || hasRecording) && (
                                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                                      {canJoin && (
                                        <a
                                          href={ses.meetingUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold nexus-btn-primary"
                                        >
                                          <Video className="w-3.5 h-3.5" />
                                          Unirme a la clase
                                          <ExternalLink className="w-3 h-3" />
                                        </a>
                                      )}
                                      {hasRecording && (
                                        <a
                                          href={ses.recordingUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium bg-[#1C1638] hover:bg-[#271F4F] text-[#E9D5FF] border border-[#C83DFF]/40 transition-colors"
                                        >
                                          <PlayCircle className="w-3.5 h-3.5" />
                                          Ver grabación
                                          <ExternalLink className="w-3 h-3" />
                                        </a>
                                      )}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </section>

                      {/* Academic Notices & Complementary Materials */}
                      {(() => {
                        const academicNotices = courseFacultyResources.filter(
                          (r) => r.resourceType === 'Aviso académico'
                        );
                        const extraMaterials = courseFacultyResources.filter(
                          (r) => r.resourceType !== 'Aviso académico'
                        );
                        return (
                          <>
                            <section className="rounded-xl border border-[rgba(244,245,250,0.1)] bg-[#0A0E1C]/90 overflow-hidden">
                              <div className="px-5 py-3.5 border-b border-[rgba(244,245,250,0.08)] flex items-center gap-2">
                                <Bell className="w-4 h-4 text-[#C83DFF]" />
                                <h3 className="font-display text-sm sm:text-base font-semibold text-[#F4F5FA]">
                                  Avisos del docente ({academicNotices.length})
                                </h3>
                              </div>
                              {academicNotices.length === 0 ? (
                                <div className="p-5 text-xs sm:text-sm text-[#9BA3BE]">
                                  El docente aún no ha publicado avisos para este curso.
                                </div>
                              ) : (
                                <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                                  {academicNotices.map((item) => (
                                    <div key={item.id} className="p-5 space-y-1.5">
                                      <div className="flex flex-wrap items-center gap-2">
                                        {item.pinned && (
                                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#C83DFF]/15 border border-[#C83DFF]/40 font-mono-tabular text-[10px] font-semibold text-[#E9D5FF]">
                                            <Pin className="w-3 h-3" />
                                            FIJADO
                                          </span>
                                        )}
                                        <p className="font-mono-tabular text-[11px] text-[#C83DFF]">
                                          Aviso académico · {item.instructorName}
                                          {item.createdAt
                                            ? ` · ${new Intl.DateTimeFormat('es-MX', { dateStyle: 'medium' }).format(item.createdAt)}`
                                            : ''}
                                        </p>
                                      </div>
                                      <p className="font-display text-sm sm:text-base font-semibold text-[#F4F5FA]">
                                        {item.title}
                                      </p>
                                      <p className="text-xs sm:text-sm text-[#C4CAD4] whitespace-pre-line">
                                        {item.summary}
                                      </p>
                                      {item.resourceUrl && item.resourceUrl.startsWith('https://') && (
                                        <div className="pt-1">
                                          <a
                                            href={item.resourceUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#132645] hover:bg-[#1B3560] text-[#93C5FD] border border-[#00E5FF]/30 transition-colors"
                                          >
                                            Abrir recurso adjunto
                                            <ExternalLink className="w-3 h-3" />
                                          </a>
                                        </div>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </section>

                            <section className="rounded-xl border border-[rgba(244,245,250,0.1)] bg-[#0A0E1C]/90 overflow-hidden">
                              <div className="px-5 py-3.5 border-b border-[rgba(244,245,250,0.08)] flex items-center gap-2">
                                <FileText className="w-4 h-4 text-[#60A5FA]" />
                                <h3 className="font-display text-sm sm:text-base font-semibold text-[#F4F5FA]">
                                  Guías y recursos complementarios ({extraMaterials.length})
                                </h3>
                              </div>
                              {extraMaterials.length === 0 ? (
                                <div className="p-5 text-xs sm:text-sm text-[#9BA3BE]">
                                  Sin guías o ejercicios complementarios publicados todavía.
                                </div>
                              ) : (
                                <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                                  {extraMaterials.map((item) => (
                                    <div key={item.id} className="p-5 space-y-1.5">
                                      <div className="flex flex-wrap items-center gap-2">
                                        {item.pinned && (
                                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#C83DFF]/15 border border-[#C83DFF]/40 font-mono-tabular text-[10px] font-semibold text-[#E9D5FF]">
                                            <Pin className="w-3 h-3" />
                                            FIJADO
                                          </span>
                                        )}
                                        <p className="font-mono-tabular text-[11px] text-[#60A5FA]">
                                          {item.resourceType} · {item.instructorName}
                                        </p>
                                      </div>
                                      <p className="font-display text-sm sm:text-base font-semibold text-[#F4F5FA]">
                                        {item.title}
                                      </p>
                                      <p className="text-xs sm:text-sm text-[#C4CAD4] whitespace-pre-line">
                                        {item.summary}
                                      </p>
                                      {item.resourceUrl && item.resourceUrl.startsWith('https://') && (
                                        <div className="pt-1">
                                          <a
                                            href={item.resourceUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#132645] hover:bg-[#1B3560] text-[#93C5FD] border border-[#00E5FF]/30 transition-colors"
                                          >
                                            Abrir material externo
                                            <ExternalLink className="w-3 h-3" />
                                          </a>
                                        </div>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </section>
                          </>
                        );
                      })()}
                    </div>
                  )}
                </div>
              ) : activeArea === 'FLASHCARDS' ? (
                <FlashcardDeck
                  courseCode={selectedCourse.code}
                  accentHex={selectedCourse.accentHex}
                  initialConfidenceMap={progress?.flashcardProgress}
                  onConfidenceChange={(nextMap) => {
                    void persistProgressUpdate({
                      flashcardProgress: nextMap,
                      lastArea: 'FLASHCARDS',
                    });
                  }}
                  syncLabel={
                    user
                      ? syncStatus === 'saving'
                        ? 'Guardando...'
                        : syncStatus === 'saved'
                        ? 'Sincronizado en la nube'
                        : syncStatus === 'pending_offline'
                        ? 'Pendiente de conexión'
                        : null
                      : null
                  }
                  onGoToEvaluation={() => handleSelectArea('PROJECT_EVAL')}
                />
              ) : activeArea === 'PROJECT_EVAL' ? (
                <FinalQuizExperience
                  courseCode={selectedCourse.code}
                  officialCode={selectedCourse.officialCode || toOfficialAuCode(selectedCourse.code)}
                  courseTitle={selectedCourse.title}
                  modules={selectedCourse.modules.map((mod) => ({
                    docKey: mod.docKey,
                    number: mod.number,
                    title: mod.title.replace(/^Módulo\s+\d+\s*[:—-]\s*/i, ''),
                    completed: Boolean(progress?.completedModules.includes(mod.docKey)),
                  }))}
                  allModulesCompleted={allModulesCompleted}
                  finalAssessmentUnlocked={!activeAreaLock.locked}
                  finalUnlockDateLabel={formatCdmxFullDateTime(
                    getFinalAssessmentUnlockDateIso(cohortClock.cohort)
                  )}
                  previousFinalScore={progress?.quizScores.EXAMEN_FINAL ?? null}
                  onJumpToModule={(docKey) => handleSelectArea(docKey as StudentViewArea)}
                  onQuizCompleted={handleFinalQuizCompleted}
                  onVerifyFolio={onVerifyFolio}
                />
              ) : (
                /* SECTION 9 (MODULES 1–6) & SECTION 12 (BIBLIOGRAPHY & RESOURCES) IN SUBTOPICS */
                <div className="space-y-7">
                  {moduleSubtopics.length > 1 && (
                    <div className="space-y-4 pb-6 border-b border-[rgba(244,245,250,0.09)]">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 text-xs font-mono-tabular">
                          <span className="px-2.5 py-1 rounded-md bg-[#0A0F20] border border-[#22F3FF]/30 text-[#22F3FF]">
                            {readingMode === 'subtopics'
                              ? showActivitiesView && hasModuleActivities
                                ? 'Actividades de aprendizaje'
                                : `Subtema ${safeSubtopicIdx + 1} de ${moduleSubtopics.length}`
                              : `${moduleSubtopics.length} subtemas en vista continua`}
                          </span>
                          {readingMode === 'subtopics' && !showActivitiesView && activeSubtopic && (
                            <span className="inline-flex items-center gap-1.5 text-[#9BA3BE]">
                              <Clock className="w-3.5 h-3.5" />
                              Lectura aprox. {activeSubtopic.estimatedMinutes} min
                            </span>
                          )}
                          {readingMode === 'subtopics' && showActivitiesView && hasModuleActivities && (
                            <span className="inline-flex items-center gap-1.5 text-[#9BA3BE]">
                              <Sparkles className="w-3.5 h-3.5" />
                              {activeModuleActivities.length} actividades interactivas
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <div className="inline-flex items-center rounded-lg bg-[#090D1B] border border-[rgba(244,245,250,0.1)] p-1 text-xs">
                            <button
                              type="button"
                              onClick={() => setReadingMode('subtopics')}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                                readingMode === 'subtopics'
                                  ? 'bg-[#1D264C] text-[#22F3FF] font-medium'
                                  : 'text-[#9BA3BE] hover:text-[#F4F5FA]'
                              }`}
                            >
                              <LayoutGrid className="w-3.5 h-3.5" />
                              Por subtemas
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setShowActivitiesView(false);
                                setReadingMode('full');
                              }}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                                readingMode === 'full'
                                  ? 'bg-[#1D264C] text-[#22F3FF] font-medium'
                                  : 'text-[#9BA3BE] hover:text-[#F4F5FA]'
                              }`}
                            >
                              <List className="w-3.5 h-3.5" />
                              Todo junto
                            </button>
                          </div>
                        </div>
                      </div>

                      {readingMode === 'subtopics' && (
                        <div className="h-1.5 w-full rounded-full bg-[#090D1B] overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${
                                ((showActivitiesView && partESubtopicIdx >= 0
                                  ? partESubtopicIdx
                                  : safeSubtopicIdx + 1) /
                                  moduleSubtopics.length) *
                                100
                              }%`,
                              background: `linear-gradient(90deg, ${selectedCourse.accentHex} 0%, #A855F7 60%, #FF3B7F 100%)`,
                            }}
                          />
                        </div>
                      )}

                      {readingMode === 'subtopics' && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {moduleSubtopics.map((sub, idx) => {
                            const isCurrent = !showActivitiesView && idx === safeSubtopicIdx;
                            const shouldInsertActivitiesBefore =
                              hasModuleActivities && partESubtopicIdx === idx;
                            return (
                              <div key={sub.id} className="contents">
                                {shouldInsertActivitiesBefore && (
                                  <button
                                    type="button"
                                    onClick={() => setShowActivitiesView(true)}
                                    className={`px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer text-left inline-flex items-center gap-1.5 ${
                                      showActivitiesView
                                        ? 'bg-[#1B2348] text-[#F4F5FA] border border-[#22F3FF]/60 shadow-[0_0_16px_-6px_rgba(34,243,255,0.45)]'
                                        : 'bg-[#0C142B] text-[#CBD2E8] hover:text-[#F4F5FA] border border-[#38BDF8]/30 hover:border-[#22F3FF]/55'
                                    }`}
                                  >
                                    <Sparkles
                                      className="w-3.5 h-3.5 shrink-0"
                                      style={{ color: selectedCourse.accentHex }}
                                    />
                                    <span className="font-semibold">Actividades</span>
                                    <span className="hidden sm:inline text-[#9BA3BE]">
                                      de aprendizaje
                                    </span>
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => {
                                    setShowActivitiesView(false);
                                    setActiveSubtopicIdx(idx);
                                  }}
                                  className={`px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer text-left ${
                                    isCurrent
                                      ? 'bg-[#1B2348] text-[#F4F5FA] border border-[#22F3FF]/50 shadow-[0_0_16px_-6px_rgba(34,243,255,0.45)]'
                                      : 'bg-[#0A0E1E] text-[#9BA3BE] hover:text-[#F4F5FA] border border-[rgba(244,245,250,0.08)] hover:border-[rgba(244,245,250,0.2)]'
                                  }`}
                                >
                                  <span
                                    className="font-mono-tabular mr-1.5 font-semibold"
                                    style={{ color: isCurrent ? selectedCourse.accentHex : '#7653D6' }}
                                  >
                                    {sub.badge}
                                  </span>
                                  <span className="hidden sm:inline">{sub.shortTitle}</span>
                                </button>
                              </div>
                            );
                          })}
                          {hasModuleActivities && partESubtopicIdx === -1 && (
                            <button
                              type="button"
                              onClick={() => setShowActivitiesView(true)}
                              className={`px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer text-left inline-flex items-center gap-1.5 ${
                                showActivitiesView
                                  ? 'bg-[#1B2348] text-[#F4F5FA] border border-[#22F3FF]/60 shadow-[0_0_16px_-6px_rgba(34,243,255,0.45)]'
                                  : 'bg-[#0C142B] text-[#CBD2E8] hover:text-[#F4F5FA] border border-[#38BDF8]/30 hover:border-[#22F3FF]/55'
                              }`}
                            >
                              <Sparkles
                                className="w-3.5 h-3.5 shrink-0"
                                style={{ color: selectedCourse.accentHex }}
                              />
                              <span className="font-semibold">Actividades de aprendizaje</span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Academic Summary Presentation PDF Card (Replaces Guided Practice in every module) */}
                  {isModuleArea(activeArea) && activeModulePresentation && (
                    <ModulePresentationCard
                      courseCode={selectedCourse.code}
                      presentation={activeModulePresentation}
                      accentHex={selectedCourse.accentHex}
                      user={user}
                    />
                  )}

                  {readingMode === 'subtopics' && showActivitiesView && hasModuleActivities ? (
                    <ModuleLearningActivities
                      key={`${selectedCourse.code}-${activeArea}-activities-subtopics`}
                      courseCode={selectedCourse.code}
                      moduleDocKey={activeArea}
                      moduleLabel={getAreaShortLabel(activeArea)}
                      activities={activeModuleActivities}
                      accentHex={selectedCourse.accentHex}
                      userId={user?.uid}
                      user={user}
                      onGoToEvaluation={
                        partESubtopicIdx >= 0
                          ? () => {
                              setShowActivitiesView(false);
                              setActiveSubtopicIdx(partESubtopicIdx);
                              scrollToContentPanel();
                            }
                          : undefined
                      }
                    />
                  ) : readingMode === 'subtopics' && activeSubtopic ? (
                    <div className="space-y-6">
                      {(() => {
                        const didacticAngles = getSubtopicDidacticAngles(activeSubtopic.markdown);
                        return (
                          <div className="space-y-2.5 pb-4 border-b border-[rgba(244,245,250,0.08)]">
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono-tabular">
                              <span
                                className="uppercase tracking-[0.14em] font-semibold"
                                style={{ color: selectedCourse.accentHex }}
                              >
                                {activeSubtopic.badge}
                              </span>
                              <span className="text-[#4B5578]" aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1 text-[#CBD2E8]">
                                <Clock className="w-3.5 h-3.5 text-[#9BA3BE]" />
                                ~{activeSubtopic.estimatedMinutes} min de lectura
                              </span>
                              {didacticAngles.length > 0 && (
                                <>
                                  <span className="text-[#4B5578]" aria-hidden="true">·</span>
                                  <span className="text-[#9BA3BE]">
                                    {didacticAngles.join(' · ')}
                                  </span>
                                </>
                              )}
                            </div>
                            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#F4F5FA] tracking-tight leading-snug">
                              {activeSubtopic.fullTitle}
                            </h2>
                          </div>
                        );
                      })()}

                      {(() => {
                        const isPartEHeading = /parte\s*e|evaluaci/i.test(
                          `${activeSubtopic.badge} ${activeSubtopic.fullTitle}`
                        );
                        if (
                          !isModuleArea(activeArea) ||
                          !isValidCollectionCourseCode(selectedCourse.code) ||
                          !isPartEHeading
                        ) {
                          const showLessonDiagram =
                            isModuleArea(activeArea) &&
                            isLessonSubtopic(activeSubtopic.badge) &&
                            Boolean(activeModuleVisualDiagram);
                          const lessonNodeIdx =
                            showLessonDiagram && activeModuleVisualDiagram
                              ? getLessonOrdinalIndex(activeSubtopic.badge) %
                                activeModuleVisualDiagram.nodes.length
                              : 0;
                          return (
                            <>
                              {showLessonDiagram && activeModuleVisualDiagram && (
                                <ModuleVisualDiagramCard
                                  key={`${activeModuleVisualDiagram.id}-${activeSubtopic.badge}`}
                                  diagram={activeModuleVisualDiagram}
                                  accentHex={selectedCourse.accentHex}
                                  initialNodeIndex={lessonNodeIdx}
                                  lessonContextLabel={activeSubtopic.badge}
                                />
                              )}
                              <MarkdownArticle
                                markdown={activeSubtopic.markdown}
                                accentHex={selectedCourse.accentHex}
                                chunkSubcards
                              />
                            </>
                          );
                        }
                        const courseCode = selectedCourse.code;
                        const modQuizCount = 10;
                        const parsedQuiz = parseModuleQuizFromMarkdown(activeSubtopic.markdown);
                        const hasCleanMultipleChoice =
                          parsedQuiz.questions.length === modQuizCount;

                        return (
                          <div className="space-y-6">
                            {hasModuleActivities && (
                              <div className="rounded-xl border border-[rgba(244,245,250,0.12)] bg-[#0B1226] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div className="space-y-0.5">
                                  <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#9BA3BE]">
                                    Recomendación previa a la evaluación
                                  </p>
                                  <p className="text-sm text-[#E2E8F5]">
                                    ¿Quieres repasar antes de responder? Practica las{' '}
                                    <strong className="text-[#F4F5FA]">
                                      {activeModuleActivities.length} actividades interactivas
                                    </strong>{' '}
                                    de este módulo con retroalimentación inmediata.
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setShowActivitiesView(true);
                                    scrollToContentPanel();
                                  }}
                                  className="min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#131F42] hover:bg-[#1B2B5C] text-[#F4F5FA] border border-[#38BDF8]/40 transition-colors cursor-pointer inline-flex items-center gap-1.5 shrink-0"
                                >
                                  <Sparkles
                                    className="w-3.5 h-3.5"
                                    style={{ color: selectedCourse.accentHex }}
                                  />
                                  Ir a Actividades de aprendizaje
                                </button>
                              </div>
                            )}
                            {hasCleanMultipleChoice ? (
                              <>
                                {parsedQuiz.introMarkdown && (
                                  <MarkdownArticle
                                    markdown={parsedQuiz.introMarkdown}
                                    accentHex={selectedCourse.accentHex}
                                  />
                                )}
                                <ServerGradedQuizWidget
                                  key={`${courseCode}-${activeArea}-subtopics`}
                                  courseCode={courseCode}
                                  quizId={activeArea as CollectionQuizId}
                                  title={`Evaluación ${getAreaShortLabel(activeArea)} (${modQuizCount} preguntas de opción múltiple)`}
                                  questionCount={modQuizCount}
                                  questions={parsedQuiz.questions}
                                  isSignedIn={Boolean(user)}
                                  savedScore={progress?.quizScores[activeArea]}
                                  onGoToSignIn={() => onNavigate('acceso')}
                                  onGraded={handleServerQuizGraded}
                                />
                                {parsedQuiz.outroMarkdown && (
                                  <MarkdownArticle
                                    markdown={parsedQuiz.outroMarkdown}
                                    accentHex={selectedCourse.accentHex}
                                  />
                                )}
                              </>
                            ) : (
                              <>
                                <MarkdownArticle
                                  markdown={activeSubtopic.markdown}
                                  accentHex={selectedCourse.accentHex}
                                  chunkSubcards
                                />
                                <ServerGradedQuizWidget
                                  key={`${courseCode}-${activeArea}-subtopics-fallback`}
                                  courseCode={courseCode}
                                  quizId={activeArea as CollectionQuizId}
                                  title={`Evaluación ${getAreaShortLabel(activeArea)} (${modQuizCount} preguntas de opción múltiple)`}
                                  questionCount={modQuizCount}
                                  isSignedIn={Boolean(user)}
                                  savedScore={progress?.quizScores[activeArea]}
                                  onGoToSignIn={() => onNavigate('acceso')}
                                  onGraded={handleServerQuizGraded}
                                />
                              </>
                            )}
                          </div>
                        );
                      })()}

                      {/* Subtopic completion toggle inside subtopics mode */}
                      {user && isModuleArea(activeArea) && (() => {
                        const canonicalKey = makeCanonicalUnitKey(activeArea, safeSubtopicIdx);
                        const isUnitDone = Boolean(
                          canonicalKey && progress?.completedUnits.includes(canonicalKey)
                        );
                        return (
                          <div className="flex justify-end">
                            <button
                              type="button"
                              disabled={progressSaving || !canonicalKey}
                              onClick={() =>
                                handleToggleSubtopicComplete(activeArea, safeSubtopicIdx)
                              }
                              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                                isUnitDone
                                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/40'
                                  : 'bg-[#101426] text-[#D2D7EA] border border-[rgba(244,245,250,0.12)] hover:border-[#22F3FF]/45'
                              }`}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              {isUnitDone ? 'Subtema completado' : 'Marcar subtema completado'}
                            </button>
                          </div>
                        );
                      })()}
                    </div>
                  ) : (
                    <div className="space-y-8">
                      {(() => {
                        if (
                          isModuleArea(activeArea) &&
                          isValidCollectionCourseCode(selectedCourse.code)
                        ) {
                          const splitDoc = splitModuleDocumentAroundPartE(docMarkdown);
                          const modQuizCount = 10;
                          if (splitDoc) {
                            const parsedQuiz = parseModuleQuizFromMarkdown(splitDoc.partEMarkdown);
                            const hasCleanMultipleChoice =
                              parsedQuiz.questions.length === modQuizCount;
                            return (
                              <>
                                {splitDoc.beforePartE && (() => {
                                  const lessonsSplit = activeModuleVisualDiagram
                                    ? splitBeforePartEAtLessons(splitDoc.beforePartE)
                                    : null;
                                  if (lessonsSplit && activeModuleVisualDiagram) {
                                    return (
                                      <>
                                        <MarkdownArticle
                                          markdown={lessonsSplit.beforeLessons}
                                          accentHex={selectedCourse.accentHex}
                                          chunkSubcards
                                        />
                                        <ModuleVisualDiagramCard
                                          key={`${activeModuleVisualDiagram.id}-full`}
                                          diagram={activeModuleVisualDiagram}
                                          accentHex={selectedCourse.accentHex}
                                          lessonContextLabel="Lecciones del módulo"
                                        />
                                        <MarkdownArticle
                                          markdown={lessonsSplit.lessonsAndPractice}
                                          accentHex={selectedCourse.accentHex}
                                          chunkSubcards
                                        />
                                      </>
                                    );
                                  }
                                  return (
                                    <MarkdownArticle
                                      markdown={splitDoc.beforePartE}
                                      accentHex={selectedCourse.accentHex}
                                      chunkSubcards
                                    />
                                  );
                                })()}
                                {hasModuleActivities && (
                                  <ModuleLearningActivities
                                    key={`${selectedCourse.code}-${activeArea}-activities-full`}
                                    courseCode={selectedCourse.code}
                                    moduleDocKey={activeArea}
                                    moduleLabel={getAreaShortLabel(activeArea)}
                                    activities={activeModuleActivities}
                                    accentHex={selectedCourse.accentHex}
                                    userId={user?.uid}
                                    user={user}
                                  />
                                )}
                                <div className="space-y-4">
                                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#F4F5FA] tracking-tight">
                                    E. Evaluación del módulo
                                  </h2>
                                  {hasCleanMultipleChoice ? (
                                    <>
                                      {parsedQuiz.introMarkdown && (
                                        <MarkdownArticle
                                          markdown={parsedQuiz.introMarkdown}
                                          accentHex={selectedCourse.accentHex}
                                        />
                                      )}
                                      <ServerGradedQuizWidget
                                        key={`${selectedCourse.code}-${activeArea}-full`}
                                        courseCode={selectedCourse.code}
                                        quizId={activeArea as CollectionQuizId}
                                        title={`Evaluación ${getAreaShortLabel(activeArea)} (${modQuizCount} preguntas de opción múltiple)`}
                                        questionCount={modQuizCount}
                                        questions={parsedQuiz.questions}
                                        isSignedIn={Boolean(user)}
                                        savedScore={progress?.quizScores[activeArea]}
                                        onGoToSignIn={() => onNavigate('acceso')}
                                        onGraded={handleServerQuizGraded}
                                      />
                                    </>
                                  ) : (
                                    <>
                                      <MarkdownArticle
                                        markdown={splitDoc.partEMarkdown}
                                        accentHex={selectedCourse.accentHex}
                                      />
                                      <ServerGradedQuizWidget
                                        key={`${selectedCourse.code}-${activeArea}-full-fallback`}
                                        courseCode={selectedCourse.code}
                                        quizId={activeArea as CollectionQuizId}
                                        title={`Evaluación ${getAreaShortLabel(activeArea)} (${modQuizCount} preguntas de opción múltiple)`}
                                        questionCount={modQuizCount}
                                        isSignedIn={Boolean(user)}
                                        savedScore={progress?.quizScores[activeArea]}
                                        onGoToSignIn={() => onNavigate('acceso')}
                                        onGraded={handleServerQuizGraded}
                                      />
                                    </>
                                  )}
                                </div>
                                {splitDoc.afterPartE && (
                                  <MarkdownArticle
                                    markdown={splitDoc.afterPartE}
                                    accentHex={selectedCourse.accentHex}
                                    chunkSubcards
                                  />
                                )}
                              </>
                            );
                          }
                        }
                        return (
                          <MarkdownArticle
                            markdown={docMarkdown}
                            accentHex={selectedCourse.accentHex}
                            chunkSubcards
                          />
                        );
                      })()}
                    </div>
                  )}

                  {/* Explicit Self-Paced Module Completion Bar (shown in BOTH subtopics AND full reading modes) */}
                  {user && isModuleArea(activeArea) && (() => {
                    const isModCompleted = Boolean(progress?.completedModules.includes(activeArea));
                    const completedDateLabel = formatShortCompletionDate(
                      progress?.moduleCompletedAt?.[activeArea]
                    );
                    const currentModIdx = selectedCourse.modules.findIndex(
                      (m) => m.docKey === activeArea
                    );
                    const nextMod =
                      currentModIdx >= 0 && currentModIdx < selectedCourse.modules.length - 1
                        ? selectedCourse.modules[currentModIdx + 1]
                        : null;
                    return (
                      <div
                        className={`rounded-2xl border p-5 space-y-4 ${
                          isModCompleted
                            ? 'border-emerald-400/40 bg-emerald-500/10'
                            : 'border-[#3B82F6]/35 bg-[#0C1428]'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="space-y-1">
                            <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#60A5FA]">
                              {isModCompleted
                                ? completedDateLabel
                                  ? `Módulo completado el ${completedDateLabel}`
                                  : 'Módulo completado'
                                : `Cierre de ${getAreaShortLabel(activeArea)}`}
                            </p>
                            <p className="text-sm text-[#E2E8F0]">
                              {isModCompleted
                                ? allModulesCompleted
                                  ? '¡Has terminado todos los módulos! Ahora puedes realizar tu cuestionario final.'
                                  : '¡Módulo completado! Tu progreso ha sido guardado.'
                                : 'Cuando termines de estudiar este módulo, márcalo como completado para desbloquear tu cuestionario final.'}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                            <button
                              type="button"
                              disabled={progressSaving}
                              onClick={() => handleToggleModuleComplete(activeArea)}
                              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer transition-colors disabled:opacity-50 ${
                                isModCompleted
                                  ? 'bg-[#090B14] text-emerald-300 border border-emerald-400/45 hover:bg-emerald-500/15'
                                  : 'nexus-btn-primary'
                              }`}
                            >
                              <CheckCircle2 className="w-4 h-4" />
                              {isModCompleted
                                ? 'Módulo completado'
                                : 'Marcar módulo como completado'}
                            </button>

                            {isModCompleted && allModulesCompleted ? (
                              <button
                                type="button"
                                disabled={progressSaving}
                                onClick={() => handleSelectArea('PROJECT_EVAL')}
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl au-btn-red text-xs sm:text-sm font-semibold cursor-pointer disabled:opacity-55"
                              >
                                {progressSaving ? (
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                  <Award className="w-4 h-4" />
                                )}
                                {progressSaving ? 'Guardando avance...' : 'Ir a la Evaluación final'}
                                {!progressSaving && <ArrowRight className="w-4 h-4" />}
                              </button>
                            ) : isModCompleted && nextMod ? (
                              <button
                                type="button"
                                onClick={() => handleSelectArea(nextMod.docKey as StudentViewArea)}
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl nexus-btn-secondary text-xs sm:text-sm font-semibold cursor-pointer"
                              >
                                Continuar al Módulo {nextMod.number}
                                <ArrowRight className="w-4 h-4" />
                              </button>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}

              {/* Bottom Prev / Next Stepper */}
              {!docLoading && !docError && accessLocked === 'none' && (
                <div className="pt-6 border-t border-[rgba(244,245,250,0.1)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  {activeArea === 'OVERVIEW' && safeOverviewIdx > 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveOverviewIdx((i) => Math.max(0, i - 1));
                        scrollToContentPanel();
                      }}
                      className="inline-flex items-center justify-center sm:justify-start gap-2 min-h-[44px] px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium nexus-btn-secondary cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4 shrink-0" />
                      Anterior: {studentOverviewSections[safeOverviewIdx - 1]?.shortLabel}
                    </button>
                  ) : moduleSubtopics.length > 0 &&
                    readingMode === 'subtopics' &&
                    showActivitiesView &&
                    hasModuleActivities ? (
                    <button
                      type="button"
                      onClick={() => {
                        setShowActivitiesView(false);
                        if (partESubtopicIdx > 0) {
                          setActiveSubtopicIdx(partESubtopicIdx - 1);
                        }
                        scrollToContentPanel();
                      }}
                      className="inline-flex items-center justify-center sm:justify-start gap-2 min-h-[44px] px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium nexus-btn-secondary cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4 shrink-0" />
                      Anterior:{' '}
                      {partESubtopicIdx > 0
                        ? moduleSubtopics[partESubtopicIdx - 1]?.badge
                        : moduleSubtopics[safeSubtopicIdx]?.badge}
                    </button>
                  ) : moduleSubtopics.length > 0 &&
                    readingMode === 'subtopics' &&
                    hasModuleActivities &&
                    partESubtopicIdx >= 0 &&
                    safeSubtopicIdx === partESubtopicIdx ? (
                    <button
                      type="button"
                      onClick={() => {
                        setShowActivitiesView(true);
                        scrollToContentPanel();
                      }}
                      className="inline-flex items-center justify-center sm:justify-start gap-2 min-h-[44px] px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium nexus-btn-secondary cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4 shrink-0" />
                      Anterior: Actividades de aprendizaje
                    </button>
                  ) : moduleSubtopics.length > 0 && readingMode === 'subtopics' && safeSubtopicIdx > 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setShowActivitiesView(false);
                        setActiveSubtopicIdx((i) => Math.max(0, i - 1));
                        scrollToContentPanel();
                      }}
                      className="inline-flex items-center justify-center sm:justify-start gap-2 min-h-[44px] px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium nexus-btn-secondary cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4 shrink-0" />
                      Anterior: {moduleSubtopics[safeSubtopicIdx - 1]?.badge}
                    </button>
                  ) : prevArea ? (
                    <button
                      type="button"
                      onClick={() => handleSelectArea(prevArea)}
                      className="inline-flex items-center justify-center sm:justify-start gap-2 min-h-[44px] px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium nexus-btn-secondary cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4 shrink-0" />
                      Anterior: {getAreaShortLabel(prevArea)}
                    </button>
                  ) : (
                    <div />
                  )}

                  {activeArea === 'OVERVIEW' && safeOverviewIdx < studentOverviewSections.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveOverviewIdx((i) => Math.min(studentOverviewSections.length - 1, i + 1));
                        scrollToContentPanel();
                      }}
                      className="inline-flex items-center justify-center sm:justify-end gap-2 min-h-[44px] px-5 py-2.5 rounded-lg text-xs sm:text-sm font-medium nexus-btn-primary cursor-pointer"
                    >
                      Siguiente: {studentOverviewSections[safeOverviewIdx + 1]?.shortLabel}
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  ) : moduleSubtopics.length > 0 &&
                    readingMode === 'subtopics' &&
                    showActivitiesView &&
                    hasModuleActivities &&
                    partESubtopicIdx >= 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setShowActivitiesView(false);
                        setActiveSubtopicIdx(partESubtopicIdx);
                        scrollToContentPanel();
                      }}
                      className="inline-flex items-center justify-center sm:justify-end gap-2 min-h-[44px] px-5 py-2.5 rounded-lg text-xs sm:text-sm font-medium nexus-btn-primary cursor-pointer"
                    >
                      Siguiente: {moduleSubtopics[partESubtopicIdx]?.badge} (
                      {moduleSubtopics[partESubtopicIdx]?.shortTitle})
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  ) : moduleSubtopics.length > 0 &&
                    readingMode === 'subtopics' &&
                    !showActivitiesView &&
                    hasModuleActivities &&
                    partESubtopicIdx > 0 &&
                    safeSubtopicIdx === partESubtopicIdx - 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setShowActivitiesView(true);
                        scrollToContentPanel();
                      }}
                      className="inline-flex items-center justify-center sm:justify-end gap-2 min-h-[44px] px-5 py-2.5 rounded-lg text-xs sm:text-sm font-medium nexus-btn-primary cursor-pointer"
                    >
                      Siguiente: Actividades de aprendizaje
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  ) : moduleSubtopics.length > 0 &&
                    readingMode === 'subtopics' &&
                    !showActivitiesView &&
                    safeSubtopicIdx < moduleSubtopics.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setShowActivitiesView(false);
                        setActiveSubtopicIdx((i) => Math.min(moduleSubtopics.length - 1, i + 1));
                        scrollToContentPanel();
                      }}
                      className="inline-flex items-center justify-center sm:justify-end gap-2 min-h-[44px] px-5 py-2.5 rounded-lg text-xs sm:text-sm font-medium nexus-btn-primary cursor-pointer"
                    >
                      Siguiente: {moduleSubtopics[safeSubtopicIdx + 1]?.badge} (
                      {moduleSubtopics[safeSubtopicIdx + 1]?.shortTitle})
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  ) : nextArea ? (
                    <button
                      type="button"
                      onClick={() => handleSelectArea(nextArea)}
                      className="inline-flex items-center justify-center sm:justify-end gap-2 min-h-[44px] px-5 py-2.5 rounded-lg text-xs sm:text-sm font-medium nexus-btn-primary cursor-pointer"
                    >
                      Continuar a {getAreaShortLabel(nextArea)}
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleBackToOverview}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg text-xs sm:text-sm font-medium nexus-btn-primary cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      Volver a los {indexData?.courses.length ?? 13} programas
                    </button>
                  )}
                </div>
              )}
              </motion.div>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
