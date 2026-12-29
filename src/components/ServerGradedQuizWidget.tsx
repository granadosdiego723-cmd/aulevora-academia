import { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, ShieldCheck, XCircle } from 'lucide-react';
import type { CollectionCourseCode } from '../data/collectionBridge';
import {
  submitQuizAnswersToServer,
  type CollectionQuizId,
  type QuizOptionLetter,
  type ServerQuizSubmissionResponse,
} from '../services/studentProgressService';

interface ServerGradedQuizWidgetProps {
  courseCode: CollectionCourseCode;
  quizId: CollectionQuizId;
  title: string;
  questionCount: 5 | 10 | 20;
  isSignedIn: boolean;
  savedScore?: number;
  onGoToSignIn: () => void;
  onGraded: (result: ServerQuizSubmissionResponse) => void;
}

const OPTIONS: QuizOptionLetter[] = ['A', 'B', 'C', 'D'];

export function ServerGradedQuizWidget({
  courseCode,
  quizId,
  title,
  questionCount,
  isSignedIn,
  savedScore,
  onGoToSignIn,
  onGraded,
}: ServerGradedQuizWidgetProps) {
  const [answers, setAnswers] = useState<Array<QuizOptionLetter | ''>>(() =>
    Array(questionCount).fill('')
  );
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastResult, setLastResult] = useState<ServerQuizSubmissionResponse | null>(null);

  useEffect(() => {
    setAnswers(Array(questionCount).fill(''));
    setErrorMsg(null);
    setLastResult(null);
  }, [courseCode, quizId, questionCount]);

  const answeredCount = answers.filter(Boolean).length;
  const allAnswered = answeredCount === questionCount;

  const handleSelectOption = (idx: number, opt: QuizOptionLetter) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[idx] = opt;
      return next;
    });
    setErrorMsg(null);
  };

  const handleSubmit = async () => {
    if (!allAnswered) {
      setErrorMsg(`Responde las ${questionCount} preguntas antes de enviar tu evaluación.`);
      return;
    }
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const result = await submitQuizAnswersToServer(
        courseCode,
        quizId,
        answers as QuizOptionLetter[]
      );
      setLastResult(result);
      onGraded(result);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'No fue posible evaluar tu intento en el servidor.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-xl border border-[#22F3FF]/30 bg-[#0A0F20]/95 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[rgba(244,245,250,0.08)]">
        <div className="space-y-0.5">
          <div className="inline-flex items-center gap-1.5 font-mono-tabular text-[11px] text-[#22F3FF] uppercase">
            <ShieldCheck className="w-3.5 h-3.5" />
            Práctica formativa de autoevaluación · {title}
          </div>
          <p className="text-xs text-[#9BA3BE]">
            Tus respuestas se revisan en el servidor para mantener protegidas las claves. Es una práctica formativa (no sustituye calificaciones oficiales ni acreditación RVOE).
          </p>
        </div>
        {savedScore !== undefined && (
          <span className="font-mono-tabular text-xs font-semibold px-2.5 py-1 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-400/35">
            Último puntaje: {savedScore}%
          </span>
        )}
      </div>

      {!isSignedIn ? (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-1">
          <p className="text-xs text-[#B8C0DA]">
            Inicia sesión con tu cuenta para enviar tus respuestas (A, B, C o D), recibir tu puntaje verificado por el servidor y guardarlo en tu progreso.
          </p>
          <button
            type="button"
            onClick={onGoToSignIn}
            className="px-4 py-2 rounded-lg nexus-btn-primary text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
          >
            Iniciar sesión para evaluarme
          </button>
        </div>
      ) : (
        <>
          <div
            className={`grid gap-2.5 ${
              questionCount === 20
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                : questionCount === 10
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5'
                  : 'grid-cols-1 sm:grid-cols-5'
            }`}
          >
            {answers.map((selected, idx) => {
              const itemRes = lastResult?.itemResults.find(
                (r) => r.questionNumber === idx + 1
              );
              return (
                <div
                  key={idx}
                  className="rounded-lg bg-[#090B14] border border-[rgba(244,245,250,0.09)] p-2.5 space-y-2"
                >
                  <div className="flex items-center justify-between text-[11px] font-mono-tabular">
                    <span className="text-[#D2D7EA]">Pregunta {idx + 1}</span>
                    {itemRes &&
                      (itemRes.isCorrect ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5 text-rose-400" />
                      ))}
                  </div>
                  <div className="grid grid-cols-4 gap-1">
                    {OPTIONS.map((opt) => {
                      const isPicked = selected === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleSelectOption(idx, opt)}
                          className={`py-1 rounded text-xs font-mono-tabular transition-colors cursor-pointer ${
                            isPicked
                              ? 'bg-[#22F3FF]/25 text-[#22F3FF] border border-[#22F3FF]/60 font-semibold'
                              : 'bg-[#101426] text-[#9BA3BE] border border-transparent hover:text-[#F4F5FA] hover:border-[rgba(244,245,250,0.18)]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="font-mono-tabular text-xs text-[#9BA3BE]">
              Respondidas: {answeredCount} / {questionCount}
            </span>
            <button
              type="button"
              disabled={submitting || !allAnswered}
              onClick={() => void handleSubmit()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg nexus-btn-primary text-xs font-medium cursor-pointer disabled:opacity-50"
            >
              {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              {submitting ? 'Evaluando en servidor...' : 'Enviar y calificar en servidor'}
            </button>
          </div>

          {errorMsg && (
            <p role="alert" className="text-xs text-[#FF8A8A]">
              {errorMsg}
            </p>
          )}

          {lastResult && (
            <div
              role="status"
              className={`rounded-lg p-3.5 border text-xs space-y-1 ${
                lastResult.passed
                  ? 'bg-emerald-500/10 border-emerald-400/35 text-emerald-200'
                  : 'bg-amber-500/10 border-amber-400/35 text-amber-200'
              }`}
            >
              <p className="font-semibold">
                Resultado verificado: {lastResult.correctCount}/{lastResult.totalQuestions} aciertos (
                {lastResult.scorePercent}%) —{' '}
                {lastResult.passed
                  ? 'Supera el mínimo formativo sugerido (70%)'
                  : 'Te sugerimos repasar los reactivos marcados en rojo e intentar nuevamente'}
              </p>
              <p className="text-[11px] opacity-85">
                Práctica formativa revisada en servidor ·{' '}
                {lastResult.persistedToFirestore
                  ? 'Guardada en tu progreso en Firestore'
                  : lastResult.storageNotice || 'Visible en esta sesión (sincronización en la nube pendiente)'}
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
