import { useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  ClipboardCheck,
  Cloud,
  Lightbulb,
  Link2,
  RotateCcw,
  Sparkles,
  Unlink,
  XCircle,
} from 'lucide-react';
import {
  ACTIVITY_KIND_META,
  deterministicScrambledOrder,
  evaluateLearningActivity,
  getActivityInstructions,
  isSubmissionComplete,
  type ActivityEvaluationResult,
  type ActivitySubmission,
  type ApplicationCaseActivity,
  type ClassifyConceptsActivity,
  type FillBlanksActivity,
  type IdentifyErrorActivity,
  type LearningActivity,
  type MatchColumnsActivity,
  type OrderSequenceActivity,
} from '../data/learningActivities';

import {
  loadFormativeActivitiesProgress,
  readLocalFormativeActivities,
  saveFormativeActivityAttempt,
  type ModuleActivityStore,
} from '../services/formativeActivitiesService';

function createInitialSubmission(activity: LearningActivity): ActivitySubmission {
  switch (activity.kind) {
    case 'fill_blanks':
      return { kind: 'fill_blanks', answers: {} };
    case 'match_columns':
      return { kind: 'match_columns', pairs: {} };
    case 'order_sequence': {
      const scrambled = deterministicScrambledOrder(
        `${activity.id}:seq`,
        activity.steps,
        (s) => s.id
      );
      return { kind: 'order_sequence', orderedIds: scrambled.map((s) => s.id) };
    }
    case 'classify_concepts':
      return { kind: 'classify_concepts', assignments: {} };
    case 'identify_error':
      return { kind: 'identify_error', selectedOptionId: '' };
    case 'application_case':
      return { kind: 'application_case', selectedOptionId: '' };
  }
}

interface ModuleLearningActivitiesProps {
  courseCode: string;
  moduleDocKey: string;
  moduleLabel: string;
  activities: LearningActivity[];
  accentHex: string;
  userId?: string;
  user?: User | null;
  onGoToEvaluation?: () => void;
}

export function ModuleLearningActivities({
  courseCode,
  moduleDocKey,
  moduleLabel,
  activities,
  accentHex,
  userId,
  user,
  onGoToEvaluation,
}: ModuleLearningActivitiesProps) {
  const effectiveUserId = user?.uid ?? userId;

  const [activeIndex, setActiveIndex] = useState(0);
  const [storedProgress, setStoredProgress] = useState<ModuleActivityStore>(() =>
    readLocalFormativeActivities(effectiveUserId, courseCode, moduleDocKey)
  );
  const [cloudSynced, setCloudSynced] = useState(false);
  const [submissions, setSubmissions] = useState<Record<string, ActivitySubmission>>({});
  const [results, setResults] = useState<Record<string, ActivityEvaluationResult | null>>({});

  // Sync local + Firestore progress & reset local interaction state whenever module or user changes
  useEffect(() => {
    let cancelled = false;
    setActiveIndex(0);
    setStoredProgress(readLocalFormativeActivities(effectiveUserId, courseCode, moduleDocKey));
    setCloudSynced(false);

    const initialMap: Record<string, ActivitySubmission> = {};
    for (const act of activities) {
      initialMap[act.id] = createInitialSubmission(act);
    }
    setSubmissions(initialMap);
    setResults({});

    if (effectiveUserId) {
      void loadFormativeActivitiesProgress(effectiveUserId, courseCode, moduleDocKey).then(
        (loaded) => {
          if (cancelled) return;
          setStoredProgress(loaded.store);
          setCloudSynced(loaded.syncedToCloud);
        }
      );
    }

    return () => {
      cancelled = true;
    };
  }, [effectiveUserId, courseCode, moduleDocKey, activities]);

  if (activities.length === 0) return null;

  const safeIndex = Math.min(activeIndex, activities.length - 1);
  const activeActivity = activities[safeIndex];
  const currentSubmission =
    submissions[activeActivity.id] ?? createInitialSubmission(activeActivity);
  const currentResult = results[activeActivity.id] ?? null;
  const canSubmit = isSubmissionComplete(activeActivity, currentSubmission);

  const practicedCount = activities.filter((a) => storedProgress[a.id]?.completed).length;
  const masteredCount = activities.filter((a) => storedProgress[a.id]?.passed).length;
  const progressPercent = Math.round((practicedCount / activities.length) * 100);

  const updateSubmission = (next: ActivitySubmission) => {
    setSubmissions((prev) => ({ ...prev, [activeActivity.id]: next }));
  };

  const handleEvaluate = () => {
    if (!canSubmit) return;
    const evalResult = evaluateLearningActivity(activeActivity, currentSubmission);
    setResults((prev) => ({ ...prev, [activeActivity.id]: evalResult }));

    const existing = storedProgress[activeActivity.id];
    const optimistic: ModuleActivityStore = {
      ...storedProgress,
      [activeActivity.id]: {
        completed: true,
        bestScorePercent: Math.max(existing?.bestScorePercent ?? 0, evalResult.scorePercent),
        passed: Boolean(existing?.passed || evalResult.isCorrect),
      },
    };
    setStoredProgress(optimistic);

    void saveFormativeActivityAttempt({
      user,
      courseCode,
      moduleDocKey,
      activityId: activeActivity.id,
      scorePercent: evalResult.scorePercent,
      passed: evalResult.isCorrect,
      currentStore: storedProgress,
    }).then((saved) => {
      setStoredProgress(saved.store);
      if (saved.syncedToCloud) setCloudSynced(true);
    });
  };

  const handleRetry = () => {
    setSubmissions((prev) => ({
      ...prev,
      [activeActivity.id]: createInitialSubmission(activeActivity),
    }));
    setResults((prev) => ({ ...prev, [activeActivity.id]: null }));
  };

  const kindMeta = ACTIVITY_KIND_META[activeActivity.kind];

  return (
    <section
      aria-labelledby={`learning-activities-heading-${moduleDocKey}`}
      className="rounded-2xl border border-[rgba(244,245,250,0.12)] bg-[#0A0F20]/95 overflow-hidden"
    >
      {/* Editorial Section Header */}
      <div className="px-5 sm:px-7 py-6 border-b border-[rgba(244,245,250,0.09)] bg-[#0C1328]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-mono-tabular uppercase tracking-[0.14em] text-[#9BA3BE]">
              <span style={{ color: accentHex }} className="font-semibold">
                PRÁCTICA FORMATIVA · {moduleLabel}
              </span>
              <span aria-hidden="true" className="text-[#4B5578]">·</span>
              <span>{activities.length} actividades interactivas</span>
              <span aria-hidden="true" className="text-[#4B5578]">·</span>
              <span>No afecta tu calificación oficial</span>
            </div>
            <h2
              id={`learning-activities-heading-${moduleDocKey}`}
              className="font-display font-bold text-2xl sm:text-[1.7rem] text-[#F4F5FA] tracking-tight"
            >
              ACTIVIDADES DE APRENDIZAJE
            </h2>
            <p className="text-sm text-[#B8C0D9] max-w-2xl leading-relaxed">
              Refuerza los conceptos clave de este módulo, detecta errores frecuentes y comprueba tu
              comprensión con retroalimentación inmediata antes de presentar la evaluación.
            </p>
          </div>

          {/* Compact Progress Summary */}
          <div className="w-full md:w-auto md:min-w-[210px] space-y-2">
            <div className="flex items-center justify-between text-xs font-mono-tabular">
              <span className="text-[#CBD2E8]">
                Avance formativo: <strong className="text-[#F4F5FA]">{practicedCount}/{activities.length}</strong>
              </span>
              <span className="text-[#9BA3BE]">
                {masteredCount} dominada{masteredCount === 1 ? '' : 's'}
              </span>
            </div>
            <div
              className="h-1.5 w-full rounded-full bg-[#151E3B] overflow-hidden"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Avance en actividades de aprendizaje del módulo"
            >
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${progressPercent}%`,
                  backgroundColor: masteredCount === activities.length ? '#10B981' : accentHex,
                }}
              />
            </div>
            {cloudSynced && effectiveUserId && (
              <p className="inline-flex items-center gap-1.5 text-[11px] text-[#9BA3BE]">
                <Cloud className="w-3 h-3 text-[#38BDF8]" />
                Sincronizado en tu cuenta
              </p>
            )}
          </div>
        </div>

        {/* Activity Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Seleccionar actividad de aprendizaje"
          className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5"
        >
          {activities.map((activity, idx) => {
            const isSelected = idx === safeIndex;
            const meta = ACTIVITY_KIND_META[activity.kind];
            const attempt = storedProgress[activity.id];
            return (
              <button
                key={activity.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={`min-h-[56px] px-4 py-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                  isSelected
                    ? 'bg-[#131C3A] border-[#38BDF8]/55 text-[#F4F5FA]'
                    : 'bg-[#090E1E] border-[rgba(244,245,250,0.09)] text-[#9BA3BE] hover:text-[#F4F5FA] hover:border-[rgba(244,245,250,0.22)]'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-mono-tabular uppercase tracking-wider">
                    <span style={{ color: isSelected ? accentHex : '#8B95B8' }}>
                      Actividad {idx + 1} · {meta.shortLabel}
                    </span>
                    <span aria-hidden="true" className="text-[#4B5578]">·</span>
                    <span className="text-[#9BA3BE]">{activity.difficulty}</span>
                  </div>
                  <p className="text-sm font-medium text-[#F4F5FA] truncate mt-0.5">
                    {activity.title}
                  </p>
                </div>

                <div className="shrink-0 flex items-center gap-1.5 text-xs font-mono-tabular">
                  {attempt?.passed ? (
                    <span className="inline-flex items-center gap-1 text-emerald-300">
                      <CheckCircle2 className="w-4 h-4" />
                      <span className="hidden sm:inline">100%</span>
                    </span>
                  ) : attempt?.completed ? (
                    <span className="inline-flex items-center gap-1 text-amber-300">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{attempt.bestScorePercent}%</span>
                    </span>
                  ) : (
                    <span className="text-[#647096] text-[11px]">Pendiente</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Interactive Stage */}
      <div className="px-5 sm:px-7 py-6 space-y-6">
        {/* Activity Objective & Instructions */}
        <div className="space-y-2.5 pb-5 border-b border-[rgba(244,245,250,0.08)]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono-tabular">
            <span style={{ color: accentHex }} className="uppercase tracking-[0.12em] font-semibold">
              Modalidad {kindMeta.code}: {kindMeta.label}
            </span>
            <span aria-hidden="true" className="text-[#4B5578]">·</span>
            <span className="text-[#CBD2E8]">Nivel {activeActivity.difficulty}</span>
          </div>

          <h3 className="font-display font-bold text-xl text-[#F4F5FA] leading-snug">
            {activeActivity.title}
          </h3>

          <p className="text-sm text-[#CBD2E8] leading-relaxed">
            <span className="font-semibold text-[#F4F5FA]">Objetivo: </span>
            {activeActivity.objective}
          </p>

          <p className="text-sm text-[#9BA3BE] leading-relaxed">
            <span className="font-medium text-[#D8DFF2]">Instrucciones: </span>
            {getActivityInstructions(activeActivity)}
          </p>
        </div>

        {/* Modality Renderer */}
        <div>
          {activeActivity.kind === 'fill_blanks' && currentSubmission.kind === 'fill_blanks' && (
            <FillBlanksStage
              activity={activeActivity}
              answers={currentSubmission.answers}
              disabled={Boolean(currentResult)}
              accentHex={accentHex}
              onChange={(answers) => updateSubmission({ kind: 'fill_blanks', answers })}
            />
          )}

          {activeActivity.kind === 'match_columns' &&
            currentSubmission.kind === 'match_columns' && (
              <MatchColumnsStage
                activity={activeActivity}
                pairs={currentSubmission.pairs}
                disabled={Boolean(currentResult)}
                accentHex={accentHex}
                onChange={(pairs) => updateSubmission({ kind: 'match_columns', pairs })}
              />
            )}

          {activeActivity.kind === 'order_sequence' &&
            currentSubmission.kind === 'order_sequence' && (
              <OrderSequenceStage
                activity={activeActivity}
                orderedIds={currentSubmission.orderedIds}
                disabled={Boolean(currentResult)}
                accentHex={accentHex}
                onChange={(orderedIds) => updateSubmission({ kind: 'order_sequence', orderedIds })}
              />
            )}

          {activeActivity.kind === 'classify_concepts' &&
            currentSubmission.kind === 'classify_concepts' && (
              <ClassifyConceptsStage
                activity={activeActivity}
                assignments={currentSubmission.assignments}
                disabled={Boolean(currentResult)}
                accentHex={accentHex}
                onChange={(assignments) =>
                  updateSubmission({ kind: 'classify_concepts', assignments })
                }
              />
            )}

          {activeActivity.kind === 'identify_error' &&
            currentSubmission.kind === 'identify_error' && (
              <IdentifyErrorStage
                activity={activeActivity}
                selectedOptionId={currentSubmission.selectedOptionId}
                disabled={Boolean(currentResult)}
                accentHex={accentHex}
                onChange={(selectedOptionId) =>
                  updateSubmission({ kind: 'identify_error', selectedOptionId })
                }
              />
            )}

          {activeActivity.kind === 'application_case' &&
            currentSubmission.kind === 'application_case' && (
              <ApplicationCaseStage
                activity={activeActivity}
                selectedOptionId={currentSubmission.selectedOptionId}
                disabled={Boolean(currentResult)}
                accentHex={accentHex}
                onChange={(selectedOptionId) =>
                  updateSubmission({ kind: 'application_case', selectedOptionId })
                }
              />
            )}
        </div>

        {/* Action Controls (before feedback) */}
        {!currentResult && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <p className="text-xs text-[#9BA3BE]">
              {canSubmit
                ? 'Todo listo: comprueba tu respuesta para ver la retroalimentación pedagógica.'
                : 'Completa todos los elementos de la actividad para habilitar la verificación.'}
            </p>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleRetry}
                className="min-h-[44px] px-4 py-2 rounded-xl text-xs font-medium text-[#CBD2E8] bg-[#0F162B] border border-[rgba(244,245,250,0.12)] hover:border-[rgba(244,245,250,0.28)] transition-colors cursor-pointer inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reiniciar
              </button>
              <button
                type="button"
                disabled={!canSubmit}
                onClick={handleEvaluate}
                className="min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer inline-flex items-center gap-2 disabled:opacity-45 disabled:cursor-not-allowed bg-[#1E3A8A] hover:bg-[#2549AD] text-[#F8FAFC] border border-[#60A5FA]/45"
              >
                <ClipboardCheck className="w-4 h-4" />
                Comprobar respuesta
              </button>
            </div>
          </div>
        )}

        {/* Automatic Feedback Panel (ONLY shown after student submits) */}
        {currentResult && (
          <div
            role="status"
            aria-live="polite"
            className={`rounded-2xl border p-5 sm:p-6 space-y-5 ${
              currentResult.isCorrect
                ? 'border-emerald-400/40 bg-emerald-950/25'
                : 'border-amber-400/40 bg-amber-950/20'
            }`}
          >
            {/* Status Header (Icon + Explicit Text, never hue-only) */}
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[rgba(244,245,250,0.1)]">
              <div className="flex items-start gap-3">
                {currentResult.isCorrect ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1">
                  <p className="text-base font-display font-bold text-[#F4F5FA]">
                    {currentResult.isCorrect
                      ? 'Respuesta correcta: concepto comprendido'
                      : 'Respuesta incorrecta o parcial: revisa el diagnóstico'}
                  </p>
                  <p className="text-xs font-mono-tabular text-[#CBD2E8]">
                    Resultado: {currentResult.earnedPoints} de {currentResult.totalPoints} aciertos (
                    {currentResult.scorePercent}%)
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleRetry}
                className="min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold bg-[#101830] hover:bg-[#192448] text-[#F4F5FA] border border-[rgba(244,245,250,0.18)] transition-colors cursor-pointer inline-flex items-center gap-2"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Volver a intentarlo
              </button>
            </div>

            {/* Per-item evaluation breakdown when multiple items exist */}
            {currentResult.itemFeedback.length > 1 && (
              <div className="space-y-2">
                <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#9BA3BE]">
                  Detalle por elemento
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {currentResult.itemFeedback.map((item) => (
                    <div
                      key={item.id}
                      className={`rounded-xl border px-3.5 py-2.5 text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                        item.isCorrect
                          ? 'border-emerald-400/25 bg-[#091519]/70'
                          : 'border-rose-400/30 bg-[#1B0E17]/70'
                      }`}
                    >
                      <div className="flex items-start gap-2 min-w-0">
                        {item.isCorrect ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        )}
                        <div className="min-w-0">
                          <p className="text-[#F4F5FA] font-medium">{item.label}</p>
                          <p className="text-xs text-[#B8C0D9]">
                            Tu respuesta: <span className="text-[#F4F5FA]">{item.userAnswer}</span>
                          </p>
                        </div>
                      </div>
                      {!item.isCorrect && (
                        <p className="text-xs text-emerald-300 sm:text-right shrink-0 max-w-md">
                          Correcta: <span className="font-semibold">{item.expectedAnswer}</span>
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Correct Answer Summary */}
            <div className="rounded-xl bg-[#090F21]/90 border border-[rgba(244,245,250,0.09)] p-4 space-y-2">
              <p className="text-xs font-mono-tabular uppercase tracking-wider text-emerald-300">
                Respuesta correcta
              </p>
              <ul className="space-y-1.5 text-sm text-[#E5E9F6]">
                {currentResult.correctAnswerSummary.map((line, i) => (
                  <li key={i} className="leading-relaxed">
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            {/* Concept Explanation + Pedagogical Justification */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#0B1226]/90 border border-[rgba(244,245,250,0.09)] p-4 space-y-1.5">
                <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#60A5FA] inline-flex items-center gap-1.5">
                  <Lightbulb className="w-3.5 h-3.5" />
                  Explicación del concepto
                </p>
                <p className="text-sm text-[#D6DCF0] leading-relaxed">
                  {currentResult.conceptExplanation}
                </p>
              </div>

              <div className="rounded-xl bg-[#0B1226]/90 border border-[rgba(244,245,250,0.09)] p-4 space-y-1.5">
                <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#C084FC]">
                  Justificación pedagógica
                </p>
                <p className="text-sm text-[#D6DCF0] leading-relaxed">
                  {currentResult.pedagogicalJustification}
                </p>
              </div>
            </div>

            {/* Progression Footer */}
            <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
              {safeIndex < activities.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setActiveIndex(safeIndex + 1)}
                  className="min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold bg-[#1B2B5C] hover:bg-[#253B7D] text-[#F4F5FA] border border-[#60A5FA]/40 transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  Continuar a la Actividad {safeIndex + 2}
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                onGoToEvaluation && (
                  <button
                    type="button"
                    onClick={onGoToEvaluation}
                    className="min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600/25 hover:bg-emerald-600/35 text-emerald-200 border border-emerald-400/45 transition-colors cursor-pointer inline-flex items-center gap-2"
                  >
                    Ir a la evaluación del módulo
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ============================================================================
 * MODALITY A: FILL IN THE BLANKS (Selectable word bank + direct typing)
 * ==========================================================================*/
function FillBlanksStage({
  activity,
  answers,
  disabled,
  accentHex,
  onChange,
}: {
  activity: FillBlanksActivity;
  answers: Record<string, string>;
  disabled: boolean;
  accentHex: string;
  onChange: (next: Record<string, string>) => void;
}) {
  const [focusedId, setFocusedId] = useState<string>(activity.sentences[0]?.id ?? '');
  const shuffledBank = useMemo(
    () => deterministicScrambledOrder(`${activity.id}:bank`, activity.wordBank),
    [activity.id, activity.wordBank]
  );

  const handleBankPick = (word: string) => {
    if (disabled) return;
    const targetId =
      focusedId && activity.sentences.some((s) => s.id === focusedId)
        ? focusedId
        : activity.sentences.find((s) => !(answers[s.id] ?? '').trim())?.id ??
          activity.sentences[0]?.id;
    if (!targetId) return;

    const updated = { ...answers, [targetId]: word };
    onChange(updated);

    // Move focus automatically to next empty blank for smooth flow
    const nextEmpty = activity.sentences.find((s) => !(updated[s.id] ?? '').trim());
    if (nextEmpty) setFocusedId(nextEmpty.id);
  };

  return (
    <div className="space-y-5">
      {/* Clickable Word Bank */}
      <div className="rounded-xl bg-[#0D142B] border border-[rgba(244,245,250,0.1)] p-4 space-y-2.5">
        <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#9BA3BE]">
          Banco de conceptos (selecciona un espacio y haz clic en el término, o escríbelo)
        </p>
        <div className="flex flex-wrap gap-2">
          {shuffledBank.map((word) => {
            const isUsed = Object.values(answers).some(
              (val) => val.trim().toLowerCase() === word.trim().toLowerCase()
            );
            return (
              <button
                key={word}
                type="button"
                disabled={disabled}
                onClick={() => handleBankPick(word)}
                className={`min-h-[40px] px-3.5 py-2 rounded-lg text-sm font-medium border transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                  isUsed
                    ? 'bg-[#172347] border-[#38BDF8]/40 text-[#93C5FD]'
                    : 'bg-[#090F20] border-[rgba(244,245,250,0.15)] text-[#F4F5FA] hover:border-[#38BDF8]/60 hover:bg-[#121D3D]'
                }`}
              >
                {word}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sentences with Inline Inputs */}
      <div className="space-y-3">
        {activity.sentences.map((sentence, idx) => {
          const isFocused = focusedId === sentence.id && !disabled;
          const value = answers[sentence.id] ?? '';
          return (
            <div
              key={sentence.id}
              onClick={() => !disabled && setFocusedId(sentence.id)}
              className={`rounded-xl border p-4 transition-colors ${
                isFocused
                  ? 'bg-[#101936] border-[#38BDF8]/55'
                  : 'bg-[#0B1124] border-[rgba(244,245,250,0.09)]'
              }`}
            >
              <div className="flex items-start gap-3">
                <span
                  className="font-mono-tabular text-xs font-bold mt-1 shrink-0"
                  style={{ color: accentHex }}
                >
                  0{idx + 1}
                </span>
                <p className="text-sm sm:text-[15px] text-[#E4E8F5] leading-loose flex-1">
                  <span>{sentence.before} </span>
                  <input
                    type="text"
                    value={value}
                    disabled={disabled}
                    onFocus={() => setFocusedId(sentence.id)}
                    onChange={(e) => onChange({ ...answers, [sentence.id]: e.target.value })}
                    aria-label={`Respuesta para enunciado ${idx + 1}`}
                    placeholder="Escribe o elige..."
                    className="inline-block w-48 sm:w-56 max-w-full mx-1 px-3 py-1.5 min-h-[40px] rounded-lg bg-[#070B18] border border-[rgba(244,245,250,0.22)] focus:border-[#38BDF8] focus:outline-none text-sm font-medium text-[#F4F5FA] placeholder:text-[#647096] align-baseline"
                  />
                  <span> {sentence.after}</span>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
 * MODALITY B: MATCH COLUMNS (Accessible click-to-pair, zero drag-only)
 * ==========================================================================*/
function MatchColumnsStage({
  activity,
  pairs,
  disabled,
  accentHex,
  onChange,
}: {
  activity: MatchColumnsActivity;
  pairs: Record<string, string>;
  disabled: boolean;
  accentHex: string;
  onChange: (next: Record<string, string>) => void;
}) {
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(
    activity.pairs[0]?.id ?? null
  );

  const scrambledRight = useMemo(
    () => deterministicScrambledOrder(`${activity.id}:right`, activity.pairs, (p) => p.id),
    [activity.id, activity.pairs]
  );

  const pairIndexByLeft = useMemo(() => {
    const map = new Map<string, number>();
    activity.pairs.forEach((p, idx) => map.set(p.id, idx + 1));
    return map;
  }, [activity.pairs]);

  const handleRightClick = (rightId: string) => {
    if (disabled) return;
    const targetLeft =
      selectedLeftId ?? activity.pairs.find((p) => !pairs[p.id])?.id ?? null;
    if (!targetLeft) return;

    const updated: Record<string, string> = { ...pairs };
    // Ensure one-to-one mapping: remove rightId if previously assigned to another left item
    for (const [k, v] of Object.entries(updated)) {
      if (v === rightId) delete updated[k];
    }
    updated[targetLeft] = rightId;
    onChange(updated);

    // Advance automatically to the next unpaired left item
    const nextUnpaired = activity.pairs.find((p) => !updated[p.id]);
    setSelectedLeftId(nextUnpaired ? nextUnpaired.id : null);
  };

  const handleUnpair = (leftId: string) => {
    if (disabled) return;
    const updated = { ...pairs };
    delete updated[leftId];
    onChange(updated);
    setSelectedLeftId(leftId);
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-[#9BA3BE]">
        Paso 1: selecciona un elemento de la columna <strong className="text-[#E4E8F5]">{activity.leftHeader}</strong>.
        Paso 2: haz clic en su pareja en <strong className="text-[#E4E8F5]">{activity.rightHeader}</strong>.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left Column */}
        <div className="space-y-2.5">
          <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#9BA3BE]">
            {activity.leftHeader}
          </p>
          {activity.pairs.map((item, idx) => {
            const isSelected = selectedLeftId === item.id && !disabled;
            const pairedRightId = pairs[item.id];
            const pairedRight = activity.pairs.find((p) => p.id === pairedRightId);

            return (
              <div
                key={item.id}
                className={`rounded-xl border transition-all ${
                  isSelected
                    ? 'bg-[#131F42] border-[#38BDF8]/70'
                    : pairedRight
                    ? 'bg-[#0E1833] border-emerald-400/35'
                    : 'bg-[#0B1124] border-[rgba(244,245,250,0.1)]'
                }`}
              >
                <div className="flex items-start justify-between gap-2 p-3.5">
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => setSelectedLeftId(item.id)}
                    className="flex-1 text-left cursor-pointer disabled:cursor-not-allowed min-h-[36px]"
                  >
                    <div className="flex items-start gap-2.5">
                      <span
                        className="font-mono-tabular text-xs font-bold mt-0.5 shrink-0"
                        style={{ color: accentHex }}
                      >
                        {idx + 1}.
                      </span>
                      <span className="text-sm font-semibold text-[#F4F5FA] leading-snug">
                        {item.left}
                      </span>
                    </div>
                  </button>
                  {pairedRight && !disabled && (
                    <button
                      type="button"
                      onClick={() => handleUnpair(item.id)}
                      aria-label={`Quitar relación de ${item.left}`}
                      className="min-h-[36px] px-2.5 py-1 rounded-lg text-[11px] text-[#CBD2E8] hover:text-white bg-[#172140] border border-[rgba(244,245,250,0.14)] cursor-pointer inline-flex items-center gap-1 shrink-0"
                    >
                      <Unlink className="w-3 h-3" />
                      Quitar
                    </button>
                  )}
                </div>
                {pairedRight && (
                  <div className="px-3.5 pb-3 pt-0 text-xs text-emerald-300 flex items-start gap-1.5">
                    <Link2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{pairedRight.right}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right Column (Scrambled) */}
        <div className="space-y-2.5">
          <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#9BA3BE]">
            {activity.rightHeader}
          </p>
          {scrambledRight.map((item) => {
            const pairedLeftEntry = Object.entries(pairs).find(([, rId]) => rId === item.id);
            const pairedLeftNumber = pairedLeftEntry
              ? pairIndexByLeft.get(pairedLeftEntry[0])
              : undefined;

            return (
              <button
                key={item.id}
                type="button"
                disabled={disabled}
                onClick={() => handleRightClick(item.id)}
                className={`w-full min-h-[56px] rounded-xl border p-3.5 text-left transition-all cursor-pointer disabled:cursor-not-allowed flex items-start justify-between gap-3 ${
                  pairedLeftNumber
                    ? 'bg-[#0F1B33] border-emerald-400/35 text-[#E5EBF9]'
                    : selectedLeftId
                    ? 'bg-[#0C1429] border-[rgba(244,245,250,0.14)] hover:border-[#38BDF8]/65 hover:bg-[#131F40] text-[#D7DDF0]'
                    : 'bg-[#0B1124] border-[rgba(244,245,250,0.1)] text-[#CBD2E8]'
                }`}
              >
                <span className="text-sm leading-relaxed">{item.right}</span>
                {pairedLeftNumber && (
                  <span className="shrink-0 font-mono-tabular text-xs font-semibold text-emerald-300">
                    → #{pairedLeftNumber}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * MODALITY C: ORDER SEQUENCE (Accessible Up/Down + Position Selector)
 * ==========================================================================*/
function OrderSequenceStage({
  activity,
  orderedIds,
  disabled,
  accentHex,
  onChange,
}: {
  activity: OrderSequenceActivity;
  orderedIds: string[];
  disabled: boolean;
  accentHex: string;
  onChange: (next: string[]) => void;
}) {
  const stepMap = useMemo(
    () => new Map(activity.steps.map((s) => [s.id, s.text])),
    [activity.steps]
  );

  const moveItem = (fromIndex: number, toIndex: number) => {
    if (disabled || toIndex < 0 || toIndex >= orderedIds.length || fromIndex === toIndex) return;
    const next = [...orderedIds];
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    onChange(next);
  };

  return (
    <ol className="space-y-2.5">
      {orderedIds.map((id, idx) => {
        const text = stepMap.get(id) ?? '';
        return (
          <li
            key={id}
            className="rounded-xl border border-[rgba(244,245,250,0.11)] bg-[#0C1328] p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-start gap-3 flex-1 min-w-0">
              <span
                className="w-7 h-7 rounded-lg bg-[#141F42] border border-[rgba(244,245,250,0.12)] flex items-center justify-center font-mono-tabular text-xs font-bold shrink-0 mt-0.5"
                style={{ color: accentHex }}
              >
                {idx + 1}
              </span>
              <p className="text-sm sm:text-[15px] text-[#E6EBF8] leading-relaxed">{text}</p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
              <label className="sr-only" htmlFor={`pos-${activity.id}-${id}`}>
                Posición para el paso actual
              </label>
              <select
                id={`pos-${activity.id}-${id}`}
                disabled={disabled}
                value={idx}
                onChange={(e) => moveItem(idx, Number(e.target.value))}
                className="min-h-[40px] px-2.5 py-1.5 rounded-lg bg-[#080D1D] border border-[rgba(244,245,250,0.16)] text-xs font-mono-tabular text-[#CBD2E8] cursor-pointer disabled:opacity-50"
              >
                {orderedIds.map((_, posIdx) => (
                  <option key={posIdx} value={posIdx}>
                    Pos. {posIdx + 1}
                  </option>
                ))}
              </select>

              <button
                type="button"
                disabled={disabled || idx === 0}
                onClick={() => moveItem(idx, idx - 1)}
                aria-label={`Subir paso ${idx + 1}`}
                className="min-h-[40px] min-w-[40px] rounded-lg bg-[#101936] hover:bg-[#192752] border border-[rgba(244,245,250,0.14)] text-[#E5E9F6] flex items-center justify-center cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
              >
                <ArrowUp className="w-4 h-4" />
              </button>

              <button
                type="button"
                disabled={disabled || idx === orderedIds.length - 1}
                onClick={() => moveItem(idx, idx + 1)}
                aria-label={`Bajar paso ${idx + 1}`}
                className="min-h-[40px] min-w-[40px] rounded-lg bg-[#101936] hover:bg-[#192752] border border-[rgba(244,245,250,0.14)] text-[#E5E9F6] flex items-center justify-center cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* ============================================================================
 * MODALITY D: CLASSIFY CONCEPTS (Accessible segmented radio controls)
 * ==========================================================================*/
function ClassifyConceptsStage({
  activity,
  assignments,
  disabled,
  accentHex,
  onChange,
}: {
  activity: ClassifyConceptsActivity;
  assignments: Record<string, string>;
  disabled: boolean;
  accentHex: string;
  onChange: (next: Record<string, string>) => void;
}) {
  return (
    <div className="space-y-3">
      {activity.items.map((item, idx) => {
        const chosen = assignments[item.id] ?? '';
        return (
          <div
            key={item.id}
            className="rounded-xl border border-[rgba(244,245,250,0.1)] bg-[#0B1226] p-4 space-y-3"
          >
            <div className="flex items-start gap-2.5">
              <span
                className="font-mono-tabular text-xs font-bold mt-0.5 shrink-0"
                style={{ color: accentHex }}
              >
                0{idx + 1}
              </span>
              <p className="text-sm sm:text-[15px] text-[#E6EBF8] leading-relaxed">{item.text}</p>
            </div>

            <div
              role="radiogroup"
              aria-label={`Clasificar elemento ${idx + 1}`}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2"
            >
              {activity.categories.map((cat) => {
                const isActive = chosen === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    disabled={disabled}
                    onClick={() => onChange({ ...assignments, [item.id]: cat.id })}
                    className={`min-h-[44px] px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm font-medium text-left transition-all cursor-pointer disabled:cursor-not-allowed flex items-center gap-2 ${
                      isActive
                        ? 'bg-[#172652] border-[#38BDF8]/70 text-[#F4F5FA]'
                        : 'bg-[#080D1D] border-[rgba(244,245,250,0.12)] text-[#9BA3BE] hover:text-[#F4F5FA] hover:border-[rgba(244,245,250,0.26)]'
                    }`}
                  >
                    <span
                      className={`w-3.5 h-3.5 rounded-full border shrink-0 flex items-center justify-center ${
                        isActive ? 'border-[#38BDF8] bg-[#38BDF8]' : 'border-[#5B678C]'
                      }`}
                    >
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#070B18]" />}
                    </span>
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * MODALITY E: IDENTIFY ERROR
 * ==========================================================================*/
function IdentifyErrorStage({
  activity,
  selectedOptionId,
  disabled,
  accentHex,
  onChange,
}: {
  activity: IdentifyErrorActivity;
  selectedOptionId: string;
  disabled: boolean;
  accentHex: string;
  onChange: (optionId: string) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-amber-400/25 bg-[#15121F] p-4 sm:p-5 space-y-2">
        <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-amber-300">
          {activity.contextLabel || 'Afirmación para analizar'}
        </p>
        <blockquote className="text-sm sm:text-base text-[#F4F5FA] leading-relaxed font-medium">
          {activity.statement}
        </blockquote>
      </div>

      <SingleChoiceOptionsList
        options={activity.options}
        selectedOptionId={selectedOptionId}
        disabled={disabled}
        accentHex={accentHex}
        groupLabel="Selecciona el diagnóstico del error conceptual"
        onChange={onChange}
      />
    </div>
  );
}

/* ============================================================================
 * MODALITY F: APPLICATION CASE
 * ==========================================================================*/
function ApplicationCaseStage({
  activity,
  selectedOptionId,
  disabled,
  accentHex,
  onChange,
}: {
  activity: ApplicationCaseActivity;
  selectedOptionId: string;
  disabled: boolean;
  accentHex: string;
  onChange: (optionId: string) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[rgba(244,245,250,0.12)] bg-[#0D152E] p-4 sm:p-5 space-y-2.5">
        <p
          className="text-[11px] font-mono-tabular uppercase tracking-wider font-semibold"
          style={{ color: accentHex }}
        >
          Escenario aplicado
        </p>
        <p className="text-sm sm:text-[15px] text-[#E3E8F6] leading-relaxed">
          {activity.scenario}
        </p>
        <p className="text-sm sm:text-base font-semibold text-[#F4F5FA] pt-1">
          {activity.question}
        </p>
      </div>

      <SingleChoiceOptionsList
        options={activity.options}
        selectedOptionId={selectedOptionId}
        disabled={disabled}
        accentHex={accentHex}
        groupLabel="Selecciona el procedimiento más adecuado"
        onChange={onChange}
      />
    </div>
  );
}

function SingleChoiceOptionsList({
  options,
  selectedOptionId,
  disabled,
  accentHex,
  groupLabel,
  onChange,
}: {
  options: { id: string; text: string }[];
  selectedOptionId: string;
  disabled: boolean;
  accentHex: string;
  groupLabel: string;
  onChange: (optionId: string) => void;
}) {
  const letters = ['A', 'B', 'C', 'D'];
  return (
    <div role="radiogroup" aria-label={groupLabel} className="space-y-2.5">
      {options.map((opt, idx) => {
        const isSelected = selectedOptionId === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            disabled={disabled}
            onClick={() => onChange(opt.id)}
            className={`w-full min-h-[52px] px-4 py-3.5 rounded-xl border text-left transition-all cursor-pointer disabled:cursor-not-allowed flex items-start gap-3 ${
              isSelected
                ? 'bg-[#152248] border-[#38BDF8]/75 text-[#F4F5FA]'
                : 'bg-[#0A1022] border-[rgba(244,245,250,0.11)] text-[#CBD2E8] hover:text-[#F4F5FA] hover:border-[rgba(244,245,250,0.26)]'
            }`}
          >
            <span
              className={`w-7 h-7 rounded-lg font-mono-tabular text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border ${
                isSelected
                  ? 'bg-[#1E3A8A] border-[#60A5FA]/70 text-white'
                  : 'bg-[#0F1730] border-[rgba(244,245,250,0.14)]'
              }`}
              style={!isSelected ? { color: accentHex } : undefined}
            >
              {letters[idx] ?? idx + 1}
            </span>
            <span className="text-sm sm:text-[15px] leading-relaxed">{opt.text}</span>
          </button>
        );
      })}
    </div>
  );
}
