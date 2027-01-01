import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { AULEVORA_EASE, AULEVORA_FAST_SPRING } from '../lib/motionSystem';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  LayoutList,
  Layers,
  Loader2,
  Lock,
  RotateCcw,
  Send,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import {
  fetchFinalQuizApi,
  fetchMyCertificatesApi,
  submitFinalQuizApi,
  type FinalQuizFetchResponse,
  type FinalQuizSubmitResponse,
  type InstitutionalCertificateDTO,
  type QuizLetter,
} from '../services/certificationService';
import { InstitutionalCertificateCard } from './InstitutionalCertificateCard';

interface ModuleChecklistItem {
  docKey: string;
  number: number;
  title: string;
  completed: boolean;
}

interface FinalQuizExperienceProps {
  courseCode: string;
  officialCode: string;
  courseTitle: string;
  modules: ModuleChecklistItem[];
  allModulesCompleted: boolean;
  finalAssessmentUnlocked: boolean;
  finalUnlockDateLabel: string;
  previousFinalScore: number | null;
  onJumpToModule: (docKey: string) => void;
  onQuizCompleted: (scorePercent: number, passed: boolean) => void;
  onVerifyFolio?: (folio: string) => void;
}

type QuizStage = 'intro' | 'taking' | 'review' | 'result';

export function FinalQuizExperience({
  courseCode,
  officialCode,
  courseTitle,
  modules,
  allModulesCompleted,
  finalAssessmentUnlocked,
  finalUnlockDateLabel,
  previousFinalScore,
  onJumpToModule,
  onQuizCompleted,
  onVerifyFolio,
}: FinalQuizExperienceProps) {
  const prefersReduced = useReducedMotion();
  const [stage, setStage] = useState<QuizStage>('intro');
  const [loadingQuiz, setLoadingQuiz] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [quizData, setQuizData] = useState<FinalQuizFetchResponse | null>(null);
  const [answers, setAnswers] = useState<Record<string, QuizLetter>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [quizViewMode, setQuizViewMode] = useState<'single' | 'all'>('single');
  const [result, setResult] = useState<FinalQuizSubmitResponse | null>(null);
  const [existingCert, setExistingCert] = useState<InstitutionalCertificateDTO | null>(null);
  const [checkingExistingCert, setCheckingExistingCert] = useState(false);
  const startRequestRef = useRef(false);
  const submitRequestRef = useRef(false);
  const courseRequestIdRef = useRef(0);

  const goToQuestion = useCallback((nextIndex: number) => {
    setCurrentIdx(nextIndex);
  }, []);

  const completedCount = modules.filter((m) => m.completed).length;
  const totalModules = modules.length;
  const pendingModules = modules.filter((m) => !m.completed);

  // Reset state and invalidate pending requests when switching program.
  useEffect(() => {
    courseRequestIdRef.current += 1;
    startRequestRef.current = false;
    submitRequestRef.current = false;
    setStage('intro');
    setLoadingQuiz(false);
    setSubmitting(false);
    setQuizData(null);
    setAnswers({});
    setCurrentIdx(0);
    setQuizViewMode('single');
    setResult(null);
    setErrorMsg(null);
    setExistingCert(null);
    return () => {
      courseRequestIdRef.current += 1;
      startRequestRef.current = false;
      submitRequestRef.current = false;
    };
  }, [courseCode]);

  // Read-only lookup for an ALREADY-ISSUED certificate ONLY if the student previously passed the final exam.
  // NEVER mints or downloads a certificate automatically when modules are finished.
  useEffect(() => {
    if (!allModulesCompleted || (previousFinalScore ?? 0) < 70) {
      setExistingCert(null);
      return;
    }
    let active = true;
    setCheckingExistingCert(true);
    fetchMyCertificatesApi()
      .then((certs) => {
        if (!active) return;
        const match = certs.find(
          (c) =>
            c.status === 'issued' &&
            (c.collectionCode === courseCode || c.courseCode === officialCode)
        );
        setExistingCert(match ?? null);
      })
      .catch(() => {
        // Non-blocking: student can still open or retry the final exam
      })
      .finally(() => {
        if (active) setCheckingExistingCert(false);
      });
    return () => {
      active = false;
    };
  }, [allModulesCompleted, courseCode, officialCode, previousFinalScore]);

  const handleStartQuiz = useCallback(async () => {
    if (
      !allModulesCompleted ||
      !finalAssessmentUnlocked ||
      startRequestRef.current ||
      submitRequestRef.current
    ) {
      return;
    }

    startRequestRef.current = true;
    const requestId = ++courseRequestIdRef.current;
    setLoadingQuiz(true);
    setErrorMsg(null);
    setResult(null);
    try {
      const response = await fetchFinalQuizApi(officialCode);
      if (requestId !== courseRequestIdRef.current) return;
      if (!response.ok) {
        setErrorMsg(response.error);
        return;
      }
      setQuizData(response.data);
      if (response.data.existingCertificate) {
        setExistingCert(response.data.existingCertificate);
      }
      // A retake starts clean; old answers cannot leak into the new attempt.
      setAnswers({});
      setCurrentIdx(0);
      setStage('taking');
    } catch (err) {
      if (requestId === courseRequestIdRef.current) {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : 'No se pudo cargar el cuestionario final en este momento.'
        );
      }
    } finally {
      if (requestId === courseRequestIdRef.current) {
        startRequestRef.current = false;
        setLoadingQuiz(false);
      }
    }
  }, [officialCode, allModulesCompleted, finalAssessmentUnlocked]);

  const handleSelectOption = (questionId: string, key: QuizLetter) => {
    setAnswers((prev) => ({ ...prev, [questionId]: key }));
    setErrorMsg(null);
  };

  const handleSubmitFinalQuiz = async () => {
    if (
      !quizData ||
      !allModulesCompleted ||
      !finalAssessmentUnlocked ||
      submitRequestRef.current ||
      startRequestRef.current
    ) {
      return;
    }
    const unansweredCount = quizData.questions.filter((q) => !answers[q.id]).length;
    if (unansweredCount > 0) {
      setErrorMsg(
        `Aún tienes ${unansweredCount} ${
          unansweredCount === 1 ? 'pregunta sin responder' : 'preguntas sin responder'
        }. Responde las 10 preguntas antes de enviar.`
      );
      return;
    }

    submitRequestRef.current = true;
    const requestId = ++courseRequestIdRef.current;
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await submitFinalQuizApi(officialCode, answers);
      if (requestId !== courseRequestIdRef.current) return;
      if (!res.persistedToFirestore) {
        setErrorMsg(
          'La evaluación fue calificada, pero no pudimos confirmar el guardado de tu resultado. No cierres esta pantalla; vuelve a intentarlo en unos momentos.'
        );
        return;
      }
      setResult(res);
      if (res.certificate) {
        setExistingCert(res.certificate);
      }
      setStage('result');
      onQuizCompleted(res.scorePercent, res.passed);
    } catch (err) {
      if (requestId === courseRequestIdRef.current) {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : 'No se pudo calificar tu cuestionario final. Intenta nuevamente.'
        );
      }
    } finally {
      if (requestId === courseRequestIdRef.current) {
        submitRequestRef.current = false;
        setSubmitting(false);
      }
    }
  };

  // =========================================================================
  // LOCKED STATE: Pending modules remaining
  // =========================================================================
  if (!allModulesCompleted) {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl bg-[#101426] border border-[#F59E0B]/35 p-6 sm:p-8 space-y-5">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#F59E0B]/15 border border-[#F59E0B]/35 flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5 text-[#FBBF24]" />
            </div>
            <div className="space-y-2">
              <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#FBBF24]">
                Evaluación final bloqueada · {completedCount} de {totalModules} módulos completados
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#FFFFFF]">
                Evaluación final y Constancia institucional
              </h2>
              <p className="text-sm text-[#D1D8E8] leading-relaxed">
                La evaluación final estará disponible cuando hayas completado todos los módulos de
                este programa.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-[rgba(244,245,250,0.09)] space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9BA3BE]">
              Módulos pendientes ({pendingModules.length})
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {modules.map((m) => (
                <button
                  key={m.docKey}
                  type="button"
                  onClick={() => onJumpToModule(m.docKey)}
                  className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-left border transition-colors cursor-pointer ${
                    m.completed
                      ? 'bg-[#090B14]/70 border-[#10B981]/30 text-[#D1D8E8]'
                      : 'bg-[#090B14] border-[rgba(244,245,250,0.12)] hover:border-[#3B82F6]/50 text-[#FFFFFF]'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="font-mono-tabular text-[11px] text-[#60A5FA]">
                      Módulo {m.number}
                    </p>
                    <p className="text-xs sm:text-sm font-medium truncate">{m.title}</p>
                  </div>
                  {m.completed ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#34D399] shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      Completado
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#FBBF24] shrink-0">
                      Ir al módulo
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // LOCKED BY COHORT SCHEDULE: The final assessment opens only in the last week.
  // =========================================================================
  if (!finalAssessmentUnlocked) {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl bg-[#101426] border border-[#F59E0B]/35 p-6 sm:p-8 space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#F59E0B]/15 border border-[#F59E0B]/35 flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5 text-[#FBBF24]" />
            </div>
            <div className="space-y-2">
              <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#FBBF24]">
                Evaluación final · Disponible en la última semana
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#FFFFFF]">
                Evaluación final y Constancia institucional
              </h2>
              <p className="text-sm text-[#D1D8E8] leading-relaxed">
                La evaluación final se habilita durante la última semana del programa, después de la tercera sesión. Aunque hayas completado los seis módulos antes, el examen permanecerá bloqueado hasta esa fecha.
              </p>
              <p className="text-sm font-semibold text-[#FBBF24]">
                Apertura programada: {finalUnlockDateLabel}
              </p>
            </div>
          </div>
          <div className="pt-3 border-t border-[rgba(244,245,250,0.09)]">
            <p className="text-xs text-[#9BA3BE]">
              Los seis módulos seguirán guardando tu avance. Cuando llegue la fecha de apertura, podrás iniciar el examen desde esta misma sección.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // UNLOCKED: INTRO / ALREADY CERTIFIED VIEW
  // =========================================================================
  if (stage === 'intro') {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl bg-[#101426] border border-[#3B82F6]/35 p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-[#34D399]">
                <CheckCircle2 className="w-4 h-4" />
                <span className="font-mono-tabular text-xs uppercase tracking-wider">
                  Todos los módulos completados ({totalModules}/{totalModules})
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF]">
                Evaluación final · {officialCode}
              </h2>
              <p className="text-sm text-[#D1D8E8] leading-relaxed max-w-2xl">
                {existingCert
                  ? '¡Felicidades! Has completado satisfactoriamente tu programa en AULEVORA. Tu constancia institucional ya está disponible para descarga manual cuando la necesites.'
                  : 'Has completado todos los módulos. Para desbloquear tu constancia institucional debes presentar y aprobar este examen final de opción múltiple (10 preguntas con opciones A, B, C y D, mínimo 7/10).'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl bg-[#090B14] border border-[rgba(244,245,250,0.09)] p-4 space-y-1">
              <p className="text-[#9BA3BE]">Estructura del cuestionario</p>
              <p className="font-display text-base font-semibold text-[#FFFFFF]">
                10 preguntas de opción múltiple
              </p>
              <p className="text-[11px] text-[#9BA3BE]">
                Opciones A, B, C y D con casos prácticos de {courseTitle}.
              </p>
            </div>
            <div className="rounded-xl bg-[#090B14] border border-[rgba(244,245,250,0.09)] p-4 space-y-1">
              <p className="text-[#9BA3BE]">Criterio de aprobación</p>
              <p className="font-display text-base font-semibold text-[#60A5FA]">
                Mínimo 7 / 10 (70 %)
              </p>
              <p className="text-[11px] text-[#9BA3BE]">
                Calificación automática inmediata en el servidor de AULEVORA.
              </p>
            </div>
            <div className="rounded-xl bg-[#090B14] border border-[rgba(244,245,250,0.09)] p-4 space-y-1">
              <p className="text-[#9BA3BE]">Constancia institucional</p>
              <p className="font-display text-base font-semibold text-[#34D399]">
                Solo al aprobar el examen final
              </p>
              <p className="text-[11px] text-[#9BA3BE]">
                Intentos ilimitados gratis. La constancia se habilita únicamente tras aprobar.
              </p>
            </div>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="p-4 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/35 text-xs sm:text-sm text-[#FCA5A5] flex items-start gap-2.5"
            >
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              disabled={loadingQuiz}
              onClick={() => void handleStartQuiz()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-sm font-semibold text-[#FFFFFF] transition-colors cursor-pointer disabled:opacity-60"
            >
              {loadingQuiz ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <ClipboardCheck className="w-4 h-4" />
              )}
              {loadingQuiz
                ? 'Preparando Evaluación final...'
                : existingCert
                ? 'Realizar un nuevo intento de repaso'
                : 'Iniciar Examen final (opción múltiple)'}
            </button>

            {previousFinalScore !== null && (
              <span className="font-mono-tabular text-xs text-[#9BA3BE]">
                Mejor calificación registrada: <strong className="text-[#FFFFFF]">{previousFinalScore} %</strong>
              </span>
            )}
          </div>
        </div>

        {checkingExistingCert && (
          <div className="rounded-xl bg-[#101426] border border-[rgba(244,245,250,0.09)] p-4 flex items-center gap-2.5 text-xs text-[#9BA3BE]">
            <Loader2 className="w-4 h-4 animate-spin text-[#60A5FA]" />
            Verificando tu constancia institucional registrada...
          </div>
        )}

        {existingCert && (
          <InstitutionalCertificateCard
            certificate={existingCert}
            onVerifyFolio={onVerifyFolio}
          />
        )}
      </div>
    );
  }

  // =========================================================================
  // TAKING THE 10-QUESTION FINAL QUIZ
  // =========================================================================
  if (stage === 'taking' && quizData) {
    const questions = quizData.questions;
    const currentQ = questions[currentIdx];
    const answeredCount = questions.filter((q) => Boolean(answers[q.id])).length;
    const progressPct = Math.round(((currentIdx + 1) / questions.length) * 100);

    return (
      <div className="space-y-5">
        {/* Quiz Header & Progress Bar */}
        <div className="rounded-2xl bg-[#101426] border border-[rgba(244,245,250,0.1)] p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono-tabular text-[11px] text-[#60A5FA] uppercase">
                Evaluación final · {quizData.officialCode} — {quizData.courseTitle}
              </p>
              <p className="text-xs text-[#9BA3BE] mt-0.5">
                Lee cada situación práctica y elige la opción más acertada. Aprobación: mínimo 7/10.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center rounded-lg bg-[#090B14] border border-[rgba(244,245,250,0.1)] p-0.5">
                <button
                  type="button"
                  onClick={() => setQuizViewMode('single')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                    quizViewMode === 'single'
                      ? 'bg-[#2563EB] text-[#FFFFFF]'
                      : 'text-[#9BA3BE] hover:text-[#FFFFFF]'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  Una por una
                </button>
                <button
                  type="button"
                  onClick={() => setQuizViewMode('all')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                    quizViewMode === 'all'
                      ? 'bg-[#2563EB] text-[#FFFFFF]'
                      : 'text-[#9BA3BE] hover:text-[#FFFFFF]'
                  }`}
                >
                  <LayoutList className="w-3.5 h-3.5" />
                  Las 10 preguntas
                </button>
              </div>
              <span className="font-mono-tabular text-xs font-semibold text-[#FFFFFF] bg-[#090B14] px-3 py-1.5 rounded-lg border border-[rgba(244,245,250,0.1)]">
                {quizViewMode === 'single'
                  ? `Pregunta ${currentIdx + 1} de ${questions.length} · `
                  : ''}
                {answeredCount}/10 respondidas
              </span>
            </div>
          </div>

          <div className="h-2 w-full rounded-full bg-[#090B14] overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#EF4444]"
              initial={false}
              animate={{
                width: `${
                  quizViewMode === 'all'
                    ? Math.round((answeredCount / questions.length) * 100)
                    : progressPct
                }%`,
              }}
              transition={{ duration: prefersReduced ? 0 : 0.35, ease: AULEVORA_EASE }}
            />
          </div>

          {/* Question Quick-Jump Strip */}
          {quizViewMode === 'single' && (
            <div className="flex flex-wrap gap-1.5 pt-1" role="tablist" aria-label="Navegación de preguntas">
              {questions.map((q, idx) => {
                const isCurrent = idx === currentIdx;
                const isAnswered = Boolean(answers[q.id]);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => goToQuestion(idx)}
                    className={`w-8 h-8 rounded-lg font-mono-tabular text-xs font-semibold transition-colors cursor-pointer border ${
                      isCurrent
                        ? 'bg-[#2563EB] text-[#FFFFFF] border-[#60A5FA]'
                        : isAnswered
                        ? 'bg-[#10B981]/15 text-[#34D399] border-[#10B981]/40'
                        : 'bg-[#090B14] text-[#9BA3BE] border-[rgba(244,245,250,0.1)] hover:border-[#3B82F6]/40'
                    }`}
                    aria-label={`Ir a la pregunta ${idx + 1}${isAnswered ? ' (respondida)' : ' (pendiente)'}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {quizViewMode === 'all' ? (
          <div className="space-y-5">
            {questions.map((q, qIdx) => (
              <article
                key={q.id}
                className="rounded-2xl bg-[#101426] border border-[rgba(244,245,250,0.1)] p-6 sm:p-7 space-y-4"
              >
                <span className="font-mono-tabular text-xs text-[#60A5FA] uppercase block">
                  Pregunta {qIdx + 1} de {questions.length} · {q.moduleRef}
                </span>

                <div className="rounded-xl bg-[#090B14] border-l-2 border-[#3B82F6] p-4 space-y-1">
                  <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#9BA3BE]">
                    Situación práctica
                  </p>
                  <p className="text-sm text-[#E2E8F0] leading-relaxed">{q.scenario}</p>
                </div>

                <h3 className="font-display text-base sm:text-lg font-bold text-[#FFFFFF] leading-snug">
                  {q.question}
                </h3>

                <div
                  className="space-y-2.5"
                  role="radiogroup"
                  aria-label={`Opciones pregunta ${qIdx + 1}`}
                >
                  {q.options.map((opt, optIdx) => {
                    const displayLetter = ['A', 'B', 'C', 'D'][optIdx] ?? opt.key;
                    const selected = answers[q.id] === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => handleSelectOption(q.id, opt.key)}
                        className={`w-full flex items-start gap-3.5 p-4 rounded-xl text-left border transition-all cursor-pointer ${
                          selected
                            ? 'bg-[#2563EB]/18 border-[#60A5FA] text-[#FFFFFF] shadow-[0_0_24px_-10px_rgba(59,130,246,0.65)]'
                            : 'bg-[#090B14] border-[rgba(244,245,250,0.1)] hover:border-[#3B82F6]/45 text-[#D1D8E8]'
                        }`}
                      >
                        <span
                          className={`w-7 h-7 rounded-lg font-mono-tabular text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border ${
                            selected
                              ? 'bg-[#2563EB] text-[#FFFFFF] border-[#60A5FA]'
                              : 'bg-[#101426] text-[#9BA3BE] border-[rgba(244,245,250,0.12)]'
                          }`}
                        >
                          {displayLetter}
                        </span>
                        <span className="text-sm leading-relaxed">{opt.text}</span>
                      </button>
                    );
                  })}
                </div>
              </article>
            ))}

            {errorMsg && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/35 text-xs text-[#FCA5A5]"
              >
                {errorMsg}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span className="font-mono-tabular text-xs text-[#9BA3BE]">
                {answeredCount} de {questions.length} preguntas respondidas
              </span>
              <button
                type="button"
                onClick={() => setStage('review')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-xs sm:text-sm font-semibold text-[#FFFFFF] transition-colors cursor-pointer"
              >
                Revisar respuestas antes de enviar
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          /* Active Question Card (rock-solid transition without opacity-0 trap) */
          <motion.article
            key={currentQ.id}
            initial={prefersReduced ? false : { opacity: 0.35, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.18, ease: AULEVORA_EASE }}
            className="rounded-2xl bg-[#101426] border border-[rgba(244,245,250,0.1)] p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-tabular text-xs text-[#60A5FA] uppercase">
                {currentQ.moduleRef} · Caso práctico {currentIdx + 1}
              </span>
            </div>

            <div className="rounded-xl bg-[#090B14] border-l-2 border-[#3B82F6] p-4 sm:p-5 space-y-1.5">
              <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#9BA3BE]">
                Situación práctica
              </p>
              <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                {currentQ.scenario}
              </p>
            </div>

            <h3 className="font-display text-lg sm:text-xl font-bold text-[#FFFFFF] leading-snug">
              {currentQ.question}
            </h3>

            <div className="space-y-3" role="radiogroup" aria-label={`Opciones pregunta ${currentIdx + 1}`}>
              {currentQ.options.map((opt, optIdx) => {
                const displayLetter = ['A', 'B', 'C', 'D'][optIdx] ?? opt.key;
                const selected = answers[currentQ.id] === opt.key;
                return (
                  <motion.button
                    key={opt.key}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    whileTap={prefersReduced ? undefined : { scale: 0.99 }}
                    transition={AULEVORA_FAST_SPRING}
                    onClick={() => handleSelectOption(currentQ.id, opt.key)}
                    className={`w-full flex items-start gap-3.5 p-4 rounded-xl text-left border transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#2563EB]/18 border-[#60A5FA] text-[#FFFFFF] shadow-[0_0_24px_-10px_rgba(59,130,246,0.65)]'
                        : 'bg-[#090B14] border-[rgba(244,245,250,0.1)] hover:border-[#3B82F6]/45 text-[#D1D8E8]'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg font-mono-tabular text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border ${
                        selected
                          ? 'bg-[#2563EB] text-[#FFFFFF] border-[#60A5FA]'
                          : 'bg-[#101426] text-[#9BA3BE] border-[rgba(244,245,250,0.12)]'
                      }`}
                    >
                      {displayLetter}
                    </span>
                    <span className="text-sm leading-relaxed">{opt.text}</span>
                  </motion.button>
                );
              })}
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/35 text-xs text-[#FCA5A5]"
              >
                {errorMsg}
              </div>
            )}

            {/* Navigation Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[rgba(244,245,250,0.09)]">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => goToQuestion(Math.max(0, currentIdx - 1))}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl nexus-btn-secondary text-xs sm:text-sm font-medium cursor-pointer disabled:opacity-40"
              >
                <ArrowLeft className="w-4 h-4" />
                Anterior
              </button>

              <div className="flex items-center gap-2.5">
                {currentIdx < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => goToQuestion(Math.min(questions.length - 1, currentIdx + 1))}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-xs sm:text-sm font-semibold text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    Siguiente
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setStage('review')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-xs sm:text-sm font-semibold text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    Revisar respuestas antes de enviar
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </motion.article>
        )}
      </div>
    );
  }

  // =========================================================================
  // PRE-SUBMIT REVIEW SUMMARY (Blocks sending if any question is unanswered)
  // =========================================================================
  if (stage === 'review' && quizData) {
    const questions = quizData.questions;
    const answeredCount = questions.filter((q) => Boolean(answers[q.id])).length;
    const allAnswered = answeredCount === questions.length;

    return (
      <div className="rounded-2xl bg-[#101426] border border-[rgba(244,245,250,0.1)] p-6 sm:p-8 space-y-6">
        <div className="space-y-1.5">
          <p className="font-mono-tabular text-xs text-[#60A5FA] uppercase">
            Resumen previo al envío · {quizData.officialCode}
          </p>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#FFFFFF]">
            Verifica que tus 10 preguntas estén respondidas
          </h3>
          <p className="text-sm text-[#9BA3BE]">
            Has respondido <strong className="text-[#FFFFFF]">{answeredCount} de 10</strong>{' '}
            preguntas. Puedes volver a cualquier pregunta para cambiar tu respuesta antes de enviar.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {questions.map((q, idx) => {
            const chosenKey = answers[q.id];
            const chosenOptIdx = chosenKey
              ? q.options.findIndex((o) => o.key === chosenKey)
              : -1;
            const chosenDisplayLetter =
              chosenOptIdx >= 0 ? (['A', 'B', 'C', 'D'][chosenOptIdx] ?? chosenKey) : null;
            const chosenText = chosenOptIdx >= 0 ? q.options[chosenOptIdx]?.text : null;

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setCurrentIdx(idx);
                  setStage('taking');
                }}
                className={`flex items-start justify-between gap-3 p-3.5 rounded-xl border text-left cursor-pointer transition-colors ${
                  chosenKey
                    ? 'bg-[#090B14] border-[#10B981]/35 hover:border-[#3B82F6]/50'
                    : 'bg-[#EF4444]/10 border-[#EF4444]/40 hover:border-[#EF4444]'
                }`}
              >
                <div className="min-w-0 space-y-1">
                  <p className="font-mono-tabular text-[11px] text-[#9BA3BE]">
                    Pregunta {idx + 1} · {q.moduleRef}
                  </p>
                  <p className="text-xs text-[#FFFFFF] line-clamp-2">{q.question}</p>
                  {chosenDisplayLetter && chosenText && (
                    <p className="text-[11px] text-[#34D399] truncate">
                      Opción {chosenDisplayLetter}: {chosenText}
                    </p>
                  )}
                </div>
                {chosenKey ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#34D399] shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                    {chosenDisplayLetter}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#FCA5A5] shrink-0">
                    <AlertTriangle className="w-4 h-4" />
                    Pendiente
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {!allAnswered && (
          <div
            role="alert"
            className="p-4 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/40 text-xs sm:text-sm text-[#FCD34D] flex items-start gap-2.5"
          >
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              No puedes enviar un cuestionario incompleto. Selecciona cualquier pregunta marcada
              como «Pendiente» arriba para responderla.
            </span>
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="p-4 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/40 text-xs sm:text-sm text-[#FCA5A5]"
          >
            {errorMsg}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[rgba(244,245,250,0.09)]">
          <button
            type="button"
            onClick={() => setStage('taking')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl nexus-btn-secondary text-xs sm:text-sm font-medium cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver a las preguntas
          </button>

          <button
            type="button"
            disabled={!allAnswered || submitting}
            onClick={() => void handleSubmitFinalQuiz()}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-sm font-semibold text-[#FFFFFF] transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
          >
            {submitting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            {submitting ? 'Calificando en el servidor...' : 'Enviar Evaluación final'}
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // RESULTS & FEEDBACK + AUTOMATIC CERTIFICATE
  // =========================================================================
  if (stage === 'result' && result) {
    return (
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: AULEVORA_EASE }}
        className="space-y-6"
      >
        {/* Summary Banner */}
        <div
          className={`relative overflow-hidden rounded-2xl p-6 sm:p-8 border space-y-5 ${
            result.passed
              ? 'bg-[#0B171D] border-[#10B981]/50 shadow-[0_20px_50px_-22px_rgba(16,185,129,0.4)]'
              : 'bg-[#17111A] border-[#EF4444]/40'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-2">
              <div
                className={`inline-flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-wider ${
                  result.passed ? 'text-[#34D399]' : 'text-[#FCA5A5]'
                }`}
              >
                {result.passed ? (
                  <Award className="w-4 h-4" />
                ) : (
                  <RotateCcw className="w-4 h-4" />
                )}
                <span>
                  {result.passed
                    ? 'Programa aprobado · Evaluación verificada'
                    : 'Aún no aprobado · Puedes volver a intentarlo gratis'}
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF]">
                Resultado: {result.correctCount} / {result.totalQuestions} ({result.scorePercent} %)
              </h2>
              <p className="text-sm text-[#D1D8E8] leading-relaxed max-w-2xl">{result.message}</p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 shrink-0">
              <div className="rounded-xl bg-[#090B14] border border-[rgba(244,245,250,0.09)] px-4 py-3 text-center">
                <p className="text-[11px] text-[#9BA3BE]">Correctas</p>
                <p className="font-mono-tabular text-xl font-bold text-[#34D399]">
                  {result.correctCount}
                </p>
              </div>
              <div className="rounded-xl bg-[#090B14] border border-[rgba(244,245,250,0.09)] px-4 py-3 text-center">
                <p className="text-[11px] text-[#9BA3BE]">Incorrectas</p>
                <p className="font-mono-tabular text-xl font-bold text-[#FCA5A5]">
                  {result.incorrectCount}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              disabled={loadingQuiz}
              onClick={() => void handleStartQuiz()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl nexus-btn-secondary text-xs sm:text-sm font-medium cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-[#60A5FA]" />
              {result.passed ? 'Realizar otro intento de repaso' : 'Volver a intentar cuestionario'}
            </button>
          </div>
        </div>

        {/* Automatic Institutional Certificate Card (ONLY if passed >= 7/10) */}
        {result.passed && (result.certificate || existingCert) && (
          <InstitutionalCertificateCard
            certificate={(result.certificate || existingCert)!}
            onVerifyFolio={onVerifyFolio}
          />
        )}

        {/* Detailed Educational Explanations */}
        <section className="rounded-2xl bg-[#101426] border border-[rgba(244,245,250,0.1)] p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#60A5FA]">
            <ShieldCheck className="w-4 h-4" />
            <h3 className="font-display text-lg font-bold text-[#FFFFFF]">
              Retroalimentación detallada por pregunta
            </h3>
          </div>

          <div className="space-y-3">
            {(() => {
              const itemById = new Map(result.items.map((it) => [it.questionId, it]));
              const orderedItems =
                quizData && quizData.questions.length > 0
                  ? quizData.questions
                      .map((q) => ({
                        item: itemById.get(q.id),
                        presentedQuestion: q,
                      }))
                      .filter(
                        (entry): entry is {
                          item: (typeof result.items)[number];
                          presentedQuestion: NonNullable<typeof quizData>['questions'][number];
                        } => Boolean(entry.item)
                      )
                  : result.items.map((item) => ({ item, presentedQuestion: null }));

              return orderedItems.map(({ item, presentedQuestion }, idx) => {
                const selectedOptIdx = presentedQuestion
                  ? presentedQuestion.options.findIndex((o) => o.key === item.selectedKey)
                  : -1;
                const correctOptIdx = presentedQuestion
                  ? presentedQuestion.options.findIndex((o) => o.key === item.correctKey)
                  : -1;
                const selectedDisplayLetter =
                  selectedOptIdx >= 0 ? (['A', 'B', 'C', 'D'][selectedOptIdx] ?? '') : '';
                const correctDisplayLetter =
                  correctOptIdx >= 0 ? (['A', 'B', 'C', 'D'][correctOptIdx] ?? '') : '';

                return (
                  <div
                    key={item.questionId}
                    className={`rounded-xl p-4 sm:p-5 border space-y-2.5 ${
                      item.isCorrect
                        ? 'bg-[#090B14] border-[#10B981]/30'
                        : 'bg-[#090B14] border-[#EF4444]/30'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1.5">
                        <p className="font-mono-tabular text-[11px] text-[#9BA3BE]">
                          Pregunta {idx + 1} · {item.moduleRef}
                        </p>
                        {item.scenario && (
                          <p className="text-xs text-[#AEB8C6] bg-[#101426] border-l-2 border-[#3B82F6]/70 px-3 py-2 rounded-r-lg leading-relaxed">
                            {item.scenario}
                          </p>
                        )}
                        <p className="text-sm font-semibold text-[#FFFFFF]">{item.question}</p>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 font-mono-tabular text-xs font-semibold shrink-0 ${
                          item.isCorrect ? 'text-[#34D399]' : 'text-[#FCA5A5]'
                        }`}
                      >
                        {item.isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            Correcta
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" />
                            Incorrecta
                          </>
                        )}
                      </span>
                    </div>

                    <div className="text-xs space-y-1.5 text-[#CBD5E1]">
                      <p>
                        <span className="text-[#9BA3BE]">Tu respuesta:</span>{' '}
                        {selectedDisplayLetter ? (
                          <strong className="font-mono-tabular text-[#FFFFFF]">
                            {selectedDisplayLetter}){' '}
                          </strong>
                        ) : null}
                        {item.selectedText}
                      </p>
                      {!item.isCorrect && (
                        <p className="text-[#93C5FD]">
                          <span className="text-[#60A5FA] font-semibold">Respuesta correcta:</span>{' '}
                          {correctDisplayLetter ? (
                            <strong className="font-mono-tabular text-[#93C5FD]">
                              {correctDisplayLetter}){' '}
                            </strong>
                          ) : null}
                          {item.correctText}
                        </p>
                      )}
                    </div>

                    <p className="text-xs text-[#9BA3BE] leading-relaxed pt-2 border-t border-[rgba(244,245,250,0.07)]">
                      <strong className="text-[#E2E8F0]">Explicación:</strong> {item.explanation}
                    </p>
                  </div>
                );
              });
            })()}
          </div>
        </section>
      </motion.div>
    );
  }

  return null;
}
