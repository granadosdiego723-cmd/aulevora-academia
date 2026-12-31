import React, { useState, useEffect, useRef } from 'react';
import {
  CheckCircle2,
  XCircle,
  Loader2,
  ShieldCheck,
  RotateCcw,
  Lock,
  ListChecks,
} from 'lucide-react';
import type { CollectionCourseCode } from '../data/collectionBridge';
import {
  submitQuizAnswersToServer,
  type CollectionQuizId,
  type QuizOptionLetter,
  type ServerQuizSubmissionResponse,
} from '../services/studentProgressService';
import type { ParsedModuleQuizQuestion } from '../utils/moduleQuizParser';

interface ServerGradedQuizWidgetProps {
  courseCode: CollectionCourseCode;
  quizId: CollectionQuizId;
  title: string;
  questionCount: number;
  questions?: ParsedModuleQuizQuestion[];
  isSignedIn: boolean;
  savedScore?: number;
  onGoToSignIn: () => void;
  onGraded: (result: ServerQuizSubmissionResponse) => void;
}

const LETTERS: QuizOptionLetter[] = ['A', 'B', 'C', 'D'];

export function ServerGradedQuizWidget({
  courseCode,
  quizId,
  title,
  questionCount,
  questions,
  isSignedIn,
  savedScore,
  onGoToSignIn,
  onGraded,
}: ServerGradedQuizWidgetProps) {
  const hasRichQuestions = Boolean(questions && questions.length === questionCount);
  const [answers, setAnswers] = useState<Array<QuizOptionLetter | null>>(() =>
    Array.from({ length: questionCount }, () => null)
  );
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<ServerQuizSubmissionResponse | null>(null);
  const submitRequestRef = useRef(false);
  const requestIdRef = useRef(0);

  useEffect(() => {
    requestIdRef.current += 1;
    submitRequestRef.current = false;
    setSubmitting(false);
    setAnswers(Array.from({ length: questionCount }, () => null));
    setResult(null);
    setErrorMsg(null);
    return () => {
      requestIdRef.current += 1;
      submitRequestRef.current = false;
    };
  }, [courseCode, quizId, questionCount]);

  const answeredCount = answers.filter(Boolean).length;
  const allAnswered = answeredCount === questionCount;

  const handleSelect = (qIdx: number, letter: QuizOptionLetter) => {
    if (submitRequestRef.current) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[qIdx] = letter;
      return next;
    });
    if (result) {
      setResult(null);
    }
    setErrorMsg(null);
  };

  const handleSubmit = async () => {
    if (!allAnswered || submitRequestRef.current) return;
    submitRequestRef.current = true;
    const requestId = ++requestIdRef.current;
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const graded = await submitQuizAnswersToServer(
        courseCode,
        quizId,
        answers as QuizOptionLetter[]
      );
      if (requestId !== requestIdRef.current) return;
      setResult(graded);
      onGraded(graded);
    } catch (err) {
      if (requestId === requestIdRef.current) {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : 'No se pudo calificar el cuestionario en el servidor.'
        );
      }
    } finally {
      if (requestId === requestIdRef.current) {
        submitRequestRef.current = false;
        setSubmitting(false);
      }
    }
  };

  const handleReset = () => {
    if (submitRequestRef.current) return;
    setAnswers(Array.from({ length: questionCount }, () => null));
    setResult(null);
    setErrorMsg(null);
  };

  return (
    <div className="rounded-2xl bg-[#0D1326] border border-[#22F3FF]/30 p-5 sm:p-7 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-[#22F3FF]">
            <ListChecks className="w-4 h-4" />
            <span className="font-mono-tabular text-[11px] uppercase tracking-wider">
              Cuestionario de opción múltiple · Calificación en servidor
            </span>
          </div>
          <h3 className="font-display font-bold text-lg sm:text-xl text-[#F4F5FA]">{title}</h3>
          <p className="text-xs text-[#9BA3BE]">
            Elige una opción (A, B, C o D) para cada pregunta. Tus respuestas se evalúan de forma
            segura en el servidor sin exponer claves en el navegador.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1.5 rounded-lg bg-[#080C18] border border-[rgba(244,245,250,0.12)] font-mono-tabular text-xs text-[#D2D7EA]">
            {answeredCount}/{questionCount} respondidas
          </span>
          {typeof savedScore === 'number' && (
            <div className="px-3 py-1.5 rounded-lg bg-emerald-500/12 border border-emerald-400/35 font-mono-tabular text-xs text-emerald-300">
              Último resultado: {savedScore}%
            </div>
          )}
        </div>
      </div>

      {!isSignedIn ? (
        <div className="rounded-xl bg-[#080C18] border border-[rgba(244,245,250,0.1)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 text-xs text-[#D2D7EA]">
            <Lock className="w-4 h-4 text-[#22F3FF] shrink-0 mt-0.5" />
            <span>
              Inicia sesión con tu cuenta de Google en AULEVORA para enviar tus respuestas y guardar
              tu calificación oficial en tu historial académico.
            </span>
          </div>
          <button
            type="button"
            onClick={onGoToSignIn}
            className="nexus-btn-primary px-4 py-2 rounded-lg text-xs font-semibold shrink-0 cursor-pointer"
          >
            Iniciar sesión
          </button>
        </div>
      ) : (
        <>
          {hasRichQuestions && questions ? (
            <div className="space-y-5">
              {questions.map((q, qIdx) => {
                const selected = answers[qIdx];
                const feedback = result?.itemResults?.[qIdx];
                const cardBorder = feedback
                  ? feedback.isCorrect
                    ? 'border-emerald-400/45 bg-emerald-500/5'
                    : 'border-rose-400/45 bg-rose-500/5'
                  : selected
                  ? 'border-[#3B82F6]/45 bg-[#080C18]'
                  : 'border-[rgba(244,245,250,0.1)] bg-[#080C18]';

                return (
                  <div
                    key={`q-${q.number}-${qIdx}`}
                    className={`rounded-xl border p-4 sm:p-5 space-y-3.5 transition-colors ${cardBorder}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <span className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#60A5FA]">
                          Pregunta {qIdx + 1} de {questionCount}
                        </span>
                        <p className="text-sm sm:text-base font-semibold text-[#F4F5FA] leading-snug">
                          {q.prompt}
                        </p>
                      </div>
                      {feedback &&
                        (feedback.isCorrect ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-500/15 border border-emerald-400/40 text-[11px] font-medium text-emerald-300 shrink-0">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Correcta
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-rose-500/15 border border-rose-400/40 text-[11px] font-medium text-rose-300 shrink-0">
                            <XCircle className="w-3.5 h-3.5" />
                            Revisar
                          </span>
                        ))}
                    </div>

                    <div
                      className="space-y-2"
                      role="radiogroup"
                      aria-label={`Opciones de la pregunta ${qIdx + 1}`}
                    >
                      {q.options.map((opt) => {
                        const isSelected = selected === opt.key;
                        let optionStyle =
                          'bg-[#0D1326] border-[rgba(244,245,250,0.1)] text-[#D2D7EA] hover:border-[#22F3FF]/45 hover:text-[#F4F5FA]';
                        let badgeStyle =
                          'bg-[#10162B] text-[#9BA3BE] border-[rgba(244,245,250,0.14)]';

                        if (feedback && isSelected) {
                          if (feedback.isCorrect) {
                            optionStyle =
                              'bg-emerald-500/15 border-emerald-400/60 text-[#FFFFFF]';
                            badgeStyle =
                              'bg-emerald-500 text-[#041019] border-emerald-300';
                          } else {
                            optionStyle =
                              'bg-rose-500/15 border-rose-400/60 text-[#FFFFFF]';
                            badgeStyle = 'bg-rose-500 text-[#FFFFFF] border-rose-300';
                          }
                        } else if (isSelected) {
                          optionStyle =
                            'bg-[#2563EB]/20 border-[#60A5FA] text-[#FFFFFF] shadow-[0_0_20px_-10px_rgba(59,130,246,0.7)]';
                          badgeStyle = 'bg-[#2563EB] text-[#FFFFFF] border-[#60A5FA]';
                        }

                        return (
                          <button
                            key={opt.key}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() => handleSelect(qIdx, opt.key)}
                            className={`w-full flex items-start gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${optionStyle}`}
                          >
                            <span
                              className={`w-7 h-7 rounded-lg font-mono-tabular text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border ${badgeStyle}`}
                            >
                              {opt.key}
                            </span>
                            <span className="text-xs sm:text-sm leading-relaxed">{opt.text}</span>
                          </button>
                        );
                      })}
                    </div>

                    {feedback && (
                      <p
                        className={`text-xs pt-2 border-t border-[rgba(244,245,250,0.08)] ${
                          feedback.isCorrect ? 'text-emerald-300' : 'text-rose-200'
                        }`}
                      >
                        {feedback.isCorrect
                          ? `Tu respuesta (${feedback.selected}) es correcta.`
                          : `Tu respuesta (${feedback.selected}) no coincide con la clave del módulo. Repasa las lecciones de este módulo y vuelve a intentarlo.`}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {answers.map((selected, qIdx) => {
                const feedback = result?.itemResults?.[qIdx];
                return (
                  <div
                    key={qIdx}
                    className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#080C18] border ${
                      feedback
                        ? feedback.isCorrect
                          ? 'border-emerald-400/45'
                          : 'border-rose-400/45'
                        : 'border-[rgba(244,245,250,0.09)]'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono-tabular text-xs text-[#9BA3BE]">
                        Pregunta {qIdx + 1}
                      </span>
                      {feedback &&
                        (feedback.isCorrect ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        ) : (
                          <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                        ))}
                    </div>
                    <div className="flex items-center gap-1">
                      {LETTERS.map((letter) => {
                        const isSelected = selected === letter;
                        return (
                          <button
                            key={letter}
                            type="button"
                            onClick={() => handleSelect(qIdx, letter)}
                            className={`w-9 h-9 rounded-lg font-mono-tabular text-xs font-semibold transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#22F3FF] text-[#050814]'
                                : 'bg-[#10162B] text-[#9BA3BE] hover:text-[#F4F5FA] border border-[rgba(244,245,250,0.1)]'
                            }`}
                          >
                            {letter}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {errorMsg && (
            <div className="rounded-xl bg-rose-500/10 border border-rose-400/35 px-4 py-3 text-xs text-rose-200">
              {errorMsg}
            </div>
          )}

          {result && (
            <div
              className={`rounded-xl px-4 py-3.5 border text-xs space-y-1.5 ${
                result.passed
                  ? 'bg-emerald-500/12 border-emerald-400/40 text-emerald-200'
                  : 'bg-amber-500/12 border-amber-400/40 text-amber-200'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-sm flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  Resultado verificado: {result.correctCount} de {result.totalQuestions} aciertos (
                  {result.scorePercent}%) — {result.passed ? 'Aprobado' : 'Requiere repaso'}
                </p>
                <span className="font-mono-tabular text-[11px] opacity-85">
                  Intento #{result.attemptNumber}
                </span>
              </div>
              {result.storageNotice && <p className="text-[11px] opacity-90">{result.storageNotice}</p>}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[rgba(244,245,250,0.08)]">
            <span className="font-mono-tabular text-xs text-[#9BA3BE]">
              Respondidas: {answeredCount} / {questionCount}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {answeredCount > 0 && (
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs text-[#9BA3BE] hover:text-[#F4F5FA] border border-[rgba(244,245,250,0.12)] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reiniciar respuestas
                </button>
              )}
              <button
                type="button"
                disabled={!allAnswered || submitting}
                onClick={() => void handleSubmit()}
                className="nexus-btn-primary px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 disabled:opacity-45 cursor-pointer"
              >
                {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                {submitting ? 'Calificando en servidor...' : 'Calificar cuestionario'}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
