import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookCheck,
  Check,
  CheckCircle2,
  CheckSquare,
  ClipboardCheck,
  Clock,
  Copy,
  Download,
  FileCode2,
  Hammer,
  Lightbulb,
  ListChecks,
  RotateCcw,
  Save,
  ShieldCheck,
  Square,
  Wrench,
} from 'lucide-react';
import type { PracticalWorkshopConfig } from '../data/practicalWorkshops';

interface WorkshopSavedState {
  completedStepIds: string[];
  stepNotes: Record<string, string>;
  checkedChecklistIndices: number[];
  reflectionAnswers: Record<number, string>;
  activeStepIdx: number;
  updatedAtIso: string;
}

interface PracticalWorkshopViewProps {
  workshop: PracticalWorkshopConfig;
  userUid?: string | null;
  accentHex?: string;
  onSyncSummaryToProject?: (summaryText: string) => void;
}

function buildStorageKey(userUid: string | null | undefined, officialAuCode: string): string {
  const safeUser = (userUid || 'anon').replace(/[^a-zA-Z0-9_-]/g, '');
  const safeCode = officialAuCode.replace(/[^a-zA-Z0-9_-]/g, '');
  return `aulevora_workshop_v1_${safeUser}_${safeCode}`;
}

function createEmptyWorkshopState(): WorkshopSavedState {
  return {
    completedStepIds: [],
    stepNotes: {},
    checkedChecklistIndices: [],
    reflectionAnswers: {},
    activeStepIdx: 0,
    updatedAtIso: '',
  };
}

function loadWorkshopState(storageKey: string, maxStepIndex: number): WorkshopSavedState {
  if (typeof window === 'undefined') return createEmptyWorkshopState();
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return createEmptyWorkshopState();
    const parsed = JSON.parse(raw) as Partial<WorkshopSavedState>;
    const safeIdx =
      typeof parsed.activeStepIdx === 'number' && parsed.activeStepIdx >= 0
        ? Math.min(parsed.activeStepIdx, Math.max(0, maxStepIndex))
        : 0;
    return {
      completedStepIds: Array.isArray(parsed.completedStepIds)
        ? parsed.completedStepIds.filter((s): s is string => typeof s === 'string')
        : [],
      stepNotes:
        parsed.stepNotes && typeof parsed.stepNotes === 'object' ? parsed.stepNotes : {},
      checkedChecklistIndices: Array.isArray(parsed.checkedChecklistIndices)
        ? parsed.checkedChecklistIndices.filter((n): n is number => typeof n === 'number')
        : [],
      reflectionAnswers:
        parsed.reflectionAnswers && typeof parsed.reflectionAnswers === 'object'
          ? parsed.reflectionAnswers
          : {},
      activeStepIdx: safeIdx,
      updatedAtIso: typeof parsed.updatedAtIso === 'string' ? parsed.updatedAtIso : '',
    };
  } catch {
    return createEmptyWorkshopState();
  }
}

export function PracticalWorkshopView({
  workshop,
  userUid,
  accentHex = '#3B82F6',
  onSyncSummaryToProject,
}: PracticalWorkshopViewProps) {
  const storageKey = useMemo(
    () => buildStorageKey(userUid, workshop.officialAuCode),
    [userUid, workshop.officialAuCode]
  );

  const [state, setState] = useState<WorkshopSavedState>(() =>
    loadWorkshopState(storageKey, workshop.steps.length - 1)
  );
  const [copiedTemplate, setCopiedTemplate] = useState(false);
  const [copiedExample, setCopiedExample] = useState(false);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);
  const stepPanelRef = useRef<HTMLDivElement>(null);

  // Reload state cleanly when switching course or signed-in user
  useEffect(() => {
    setState(loadWorkshopState(storageKey, workshop.steps.length - 1));
    setSyncNotice(null);
  }, [storageKey, workshop.steps.length]);

  const persistState = useCallback(
    (updater: (prev: WorkshopSavedState) => WorkshopSavedState) => {
      setState((prev) => {
        const next: WorkshopSavedState = {
          ...updater(prev),
          updatedAtIso: new Date().toISOString(),
        };
        if (typeof window !== 'undefined') {
          try {
            window.localStorage.setItem(storageKey, JSON.stringify(next));
          } catch {
            // Storage quota fallback: state stays active in memory
          }
        }
        return next;
      });
    },
    [storageKey]
  );

  const totalSteps = workshop.steps.length;
  const safeStepIdx = Math.min(state.activeStepIdx, Math.max(0, totalSteps - 1));
  const currentStep = workshop.steps[safeStepIdx];
  const completedSet = useMemo(() => new Set(state.completedStepIds), [state.completedStepIds]);
  const completedCount = workshop.steps.filter((s) => completedSet.has(s.id)).length;
  const completionPercent = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;
  const isCurrentStepDone = currentStep ? completedSet.has(currentStep.id) : false;

  const checkedChecklistSet = useMemo(
    () => new Set(state.checkedChecklistIndices),
    [state.checkedChecklistIndices]
  );

  const scrollToStepPanel = useCallback(() => {
    if (typeof window === 'undefined' || !stepPanelRef.current) return;
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    stepPanelRef.current.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'nearest',
    });
  }, []);

  const handleSelectStep = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(idx, totalSteps - 1));
      persistState((prev) => ({ ...prev, activeStepIdx: clamped }));
      scrollToStepPanel();
    },
    [persistState, totalSteps, scrollToStepPanel]
  );

  const handleToggleStepComplete = useCallback(
    (stepId: string) => {
      persistState((prev) => {
        const exists = prev.completedStepIds.includes(stepId);
        return {
          ...prev,
          completedStepIds: exists
            ? prev.completedStepIds.filter((id) => id !== stepId)
            : [...prev.completedStepIds, stepId],
        };
      });
    },
    [persistState]
  );

  const handleStepNoteChange = useCallback(
    (stepId: string, value: string) => {
      persistState((prev) => ({
        ...prev,
        stepNotes: {
          ...prev.stepNotes,
          [stepId]: value.slice(0, 3000),
        },
      }));
    },
    [persistState]
  );

  const handleToggleChecklist = useCallback(
    (idx: number) => {
      persistState((prev) => {
        const exists = prev.checkedChecklistIndices.includes(idx);
        return {
          ...prev,
          checkedChecklistIndices: exists
            ? prev.checkedChecklistIndices.filter((i) => i !== idx)
            : [...prev.checkedChecklistIndices, idx],
        };
      });
    },
    [persistState]
  );

  const handleReflectionChange = useCallback(
    (idx: number, value: string) => {
      persistState((prev) => ({
        ...prev,
        reflectionAnswers: {
          ...prev.reflectionAnswers,
          [idx]: value.slice(0, 1500),
        },
      }));
    },
    [persistState]
  );

  const handleCopyTemplate = useCallback(async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(workshop.downloadableTemplateMarkdown);
      setCopiedTemplate(true);
      setTimeout(() => setCopiedTemplate(false), 2000);
    } catch {
      // Clipboard blocked
    }
  }, [workshop.downloadableTemplateMarkdown]);

  const handleDownloadTemplate = useCallback(() => {
    if (typeof window === 'undefined') return;
    const blob = new Blob([workshop.downloadableTemplateMarkdown], {
      type: 'text/markdown;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = workshop.downloadableTemplateName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [workshop.downloadableTemplateMarkdown, workshop.downloadableTemplateName]);

  const handleCopyVisualExample = useCallback(async (text: string) => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedExample(true);
      setTimeout(() => setCopiedExample(false), 1800);
    } catch {
      // Clipboard blocked
    }
  }, []);

  const handleSendSummaryToProject = useCallback(() => {
    if (!onSyncSummaryToProject) return;
    const notesLines = workshop.steps
      .map((s) => {
        const note = (state.stepNotes[s.id] || '').trim();
        const doneMark = completedSet.has(s.id) ? '[Completado]' : '[En proceso]';
        return note
          ? `Paso ${s.stepNumber} (${s.title}) ${doneMark}: ${note}`
          : `Paso ${s.stepNumber} (${s.title}) ${doneMark}`;
      })
      .join('\n');
    const summary = [
      `=== RESUMEN DEL TALLER PRÁCTICO: ${workshop.projectName} (${workshop.officialAuCode}) ===`,
      `Pasos completados manualmente: ${completedCount}/${totalSteps} (${completionPercent}%)`,
      `Lista de verificación marcada: ${checkedChecklistSet.size}/${workshop.checklist.length}`,
      notesLines,
    ].join('\n');
    onSyncSummaryToProject(summary.slice(0, 3800));
    setSyncNotice(
      'Resumen enviado a tu bitácora del Proyecto Integrador. Guarda tu entrega en la sección "Proyecto y evaluaciones" para sincronizarlo en Firestore.'
    );
  }, [
    onSyncSummaryToProject,
    workshop,
    state.stepNotes,
    completedSet,
    completedCount,
    totalSteps,
    completionPercent,
    checkedChecklistSet.size,
  ]);

  const handleResetWorkshop = useCallback(() => {
    persistState(() => createEmptyWorkshopState());
    setSyncNotice('Progreso local del taller reiniciado. Puedes volver a practicar paso a paso.');
  }, [persistState]);

  return (
    <div className="space-y-8" data-workshop-id={workshop.id}>
      {/* 1. HEADER & OVERVIEW */}
      <section className="rounded-2xl border border-[#3B82F6]/30 bg-[#0D1428] p-6 sm:p-8 space-y-5 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1"
          style={{
            background: `linear-gradient(90deg, ${accentHex} 0%, #3B82F6 55%, #DC2626 100%)`,
          }}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#132245] text-[#93C5FD] border border-[#3B82F6]/40 font-semibold">
              <Hammer className="w-3.5 h-3.5" />
              TALLER PRÁCTICO — APRENDE HACIENDO
            </span>
            <span className="px-2.5 py-1 rounded-md bg-[#090E1C] text-[#E2E8F5] border border-white/10">
              {workshop.officialAuCode}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#090E1C] text-[#B8C4DF] border border-white/10">
              <Clock className="w-3.5 h-3.5 text-[#60A5FA]" />
              {workshop.estimatedTime}
            </span>
          </div>
          <span className="text-xs font-mono-tabular text-[#93C5FD]">
            {completedCount}/{totalSteps} pasos completados ({completionPercent}%)
          </span>
        </div>

        <div className="space-y-2.5 max-w-[72ch]">
          <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#9BA8C7]">
            {workshop.curricularPlacement}
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#F8FAFC] leading-tight">
            {workshop.projectName}
          </h2>
          <p className="text-sm sm:text-base text-[#D6DEEC] leading-[1.68]">
            {workshop.whatYouWillBuild}
          </p>
        </div>

        {/* Progress bar — strictly reflects manual student step completions */}
        <div className="space-y-2 pt-1">
          <div className="h-2 w-full rounded-full bg-[#090E1C] overflow-hidden border border-white/10">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${completionPercent}%`,
                background: 'linear-gradient(90deg, #2563EB 0%, #38BDF8 65%, #DC2626 100%)',
              }}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A9B4CE]">
            <span>
              Tu avance en los pasos y notas se guarda automáticamente en este dispositivo para retomarlo cuando quieras. Ningún paso se marca terminado hasta que tú lo confirmes.
            </span>
            {completedCount > 0 && (
              <button
                type="button"
                onClick={handleResetWorkshop}
                className="inline-flex items-center gap-1 text-[#9BA8C7] hover:text-[#F8FAFC] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reiniciar avance del taller
              </button>
            )}
          </div>
        </div>

        {/* Objective & Expected Outcome */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="rounded-xl bg-[#090F20] border border-white/10 p-4 space-y-1.5">
            <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#60A5FA]">
              Objetivo práctico
            </p>
            <p className="text-sm text-[#E2E8F5] leading-[1.65]">{workshop.practicalObjective}</p>
          </div>
          <div className="rounded-xl bg-[#090F20] border border-white/10 p-4 space-y-1.5">
            <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#F87171]">
              Resultado esperado
            </p>
            <p className="text-sm text-[#E2E8F5] leading-[1.65]">{workshop.expectedOutcome}</p>
          </div>
        </div>
      </section>

      {/* 2. TOOLS & PREREQUISITES */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#0D1428]/90 p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Wrench className="w-4 h-4 text-[#60A5FA]" />
            <h3 className="font-display font-bold text-lg text-[#F8FAFC]">
              Herramientas necesarias (prioridad gratuita)
            </h3>
          </div>
          <div className="space-y-3">
            {workshop.tools.map((tool) => {
              const isPaid = tool.tier === 'Opcional de pago';
              return (
                <div
                  key={tool.name}
                  className="rounded-xl bg-[#090F20] border border-white/10 p-3.5 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-[#F8FAFC]">{tool.name}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] font-mono-tabular border ${
                        isPaid
                          ? 'bg-amber-500/15 text-amber-200 border-amber-400/35'
                          : 'bg-emerald-500/15 text-emerald-200 border-emerald-400/35'
                      }`}
                    >
                      {tool.tier}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#C7D1E6] leading-relaxed">
                    {tool.purpose}
                  </p>
                  {tool.freeAlternative && (
                    <p className="text-xs text-[#93C5FD]">
                      Alternativa gratuita recomendada: {tool.freeAlternative}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#0D1428]/90 p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <BookCheck className="w-4 h-4 text-[#60A5FA]" />
            <h3 className="font-display font-bold text-lg text-[#F8FAFC]">
              Requisitos previos
            </h3>
          </div>
          <ul className="space-y-2.5 text-sm text-[#D6DEEC] leading-relaxed">
            {workshop.prerequisites.map((req, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-md bg-[#132245] text-[#93C5FD] border border-[#3B82F6]/35 flex items-center justify-center text-xs font-mono-tabular shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{req}</span>
              </li>
            ))}
          </ul>
          <div className="rounded-xl bg-[#090F20] border border-[#3B82F6]/25 p-3.5 text-xs text-[#B8C4DF] leading-relaxed">
            Puedes completar este taller al 100 % con herramientas gratuitas. No necesitas tarjetas ni suscripciones de pago para construir y entregar tu proyecto.
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE STEP-BY-STEP GUIDE (10-12 STEPS) */}
      <section
        ref={stepPanelRef}
        className="rounded-2xl border border-[#3B82F6]/30 bg-[#0C1224] p-5 sm:p-7 space-y-6 scroll-mt-24"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
          <div>
            <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#60A5FA]">
              Guía práctica paso a paso · {totalSteps} pasos accionables
            </p>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#F8FAFC] mt-0.5">
              Construye tu proyecto paso a paso
            </h3>
          </div>
          <span className="text-xs font-mono-tabular px-3 py-1.5 rounded-lg bg-[#090E1C] border border-white/10 text-[#E2E8F5] self-start sm:self-auto">
            Paso {safeStepIdx + 1} de {totalSteps}
          </span>
        </div>

        {/* Step selector pills */}
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Pasos del taller práctico">
          {workshop.steps.map((step, idx) => {
            const active = idx === safeStepIdx;
            const done = completedSet.has(step.id);
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectStep(idx)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono-tabular transition-colors cursor-pointer border ${
                  active
                    ? 'bg-[#2563EB] text-white border-[#60A5FA] font-semibold'
                    : done
                    ? 'bg-emerald-500/15 text-emerald-200 border-emerald-400/40 hover:bg-emerald-500/25'
                    : 'bg-[#090E1C] text-[#C7D1E6] border-white/10 hover:bg-[#141D38] hover:text-white'
                }`}
              >
                {done && <Check className="w-3.5 h-3.5 shrink-0" />}
                <span>Paso {step.stepNumber}</span>
              </button>
            );
          })}
        </div>

        {/* Active Step Card */}
        {currentStep && (
          <div className="rounded-xl bg-[#090F20] border border-white/12 p-5 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="text-xs font-mono-tabular text-[#60A5FA]">
                  PASO {currentStep.stepNumber} DE {totalSteps}
                </span>
                <h4 className="font-display font-bold text-xl text-[#F8FAFC] leading-snug">
                  {currentStep.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => handleToggleStepComplete(currentStep.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors cursor-pointer shrink-0 ${
                  isCurrentStepDone
                    ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/50 hover:bg-emerald-500/30'
                    : 'bg-[#132245] text-[#F8FAFC] border-[#3B82F6]/45 hover:bg-[#1D356B]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {isCurrentStepDone ? 'Paso completado (desmarcar)' : 'Marcar paso completado'}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#0D1428] border border-white/10 p-4 space-y-1.5">
                <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#60A5FA]">
                  1. Qué hacer
                </p>
                <p className="text-sm text-[#E2E8F5] leading-[1.68]">{currentStep.whatToDo}</p>
              </div>
              <div className="rounded-xl bg-[#0D1428] border border-white/10 p-4 space-y-1.5">
                <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#93C5FD]">
                  2. Cómo hacerlo
                </p>
                <p className="text-sm text-[#E2E8F5] leading-[1.68]">{currentStep.howToDoIt}</p>
              </div>
            </div>

            <div className="rounded-xl bg-emerald-950/25 border border-emerald-400/30 p-4 space-y-1.5">
              <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                3. Qué verificar antes de continuar
              </p>
              <p className="text-sm text-[#E2E8F5] leading-[1.65]">
                {currentStep.verifyBeforeContinuing}
              </p>
            </div>

            {currentStep.visualExample && (
              <div className="rounded-xl bg-[#060A16] border border-[#3B82F6]/30 overflow-hidden">
                <div className="px-4 py-2.5 bg-[#101A36] border-b border-white/10 flex items-center justify-between gap-2">
                  <span className="text-xs font-mono-tabular text-[#93C5FD] flex items-center gap-1.5">
                    <FileCode2 className="w-3.5 h-3.5" />
                    {currentStep.visualExample.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleCopyVisualExample(currentStep.visualExample!.content)}
                    className="inline-flex items-center gap-1 text-[11px] font-mono-tabular text-[#C7D1E6] hover:text-white cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    {copiedExample ? 'Copiado' : 'Copiar ejemplo'}
                  </button>
                </div>
                <pre className="p-4 text-xs sm:text-[13px] font-mono-tabular text-[#E2E8F5] whitespace-pre-wrap leading-relaxed overflow-x-auto">
                  {currentStep.visualExample.content}
                </pre>
              </div>
            )}

            {/* Student working notes for this step */}
            <div className="space-y-2">
              <label
                htmlFor={`workshop-note-${currentStep.id}`}
                className="block text-xs font-mono-tabular uppercase tracking-wider text-[#9BA8C7]"
              >
                Tu bitácora o borrador para este paso (se guarda automáticamente)
              </label>
              <textarea
                id={`workshop-note-${currentStep.id}`}
                rows={4}
                value={state.stepNotes[currentStep.id] || ''}
                onChange={(e) => handleStepNoteChange(currentStep.id, e.target.value)}
                placeholder={currentStep.workspacePlaceholder}
                className="w-full rounded-xl bg-[#060A16] border border-white/15 focus:border-[#3B82F6] focus:outline-none px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#7E8AA8] leading-relaxed"
              />
            </div>

            {/* Step Prev / Next Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
              <button
                type="button"
                disabled={safeStepIdx === 0}
                onClick={() => handleSelectStep(safeStepIdx - 1)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium nexus-btn-secondary disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-4 h-4" />
                Paso anterior
              </button>
              <span className="text-xs text-[#9BA8C7] font-mono-tabular">
                {isCurrentStepDone ? 'Paso verificado' : 'Pendiente de confirmar'}
              </span>
              <button
                type="button"
                disabled={safeStepIdx >= totalSteps - 1}
                onClick={() => handleSelectStep(safeStepIdx + 1)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium nexus-btn-primary disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                Siguiente paso
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* 4. FEATURED WORKED VISUAL EXAMPLES */}
      {workshop.featuredArtifacts.length > 0 && (
        <section className="space-y-4">
          {workshop.featuredArtifacts.map((artifact) => (
            <div
              key={artifact.title}
              className="rounded-2xl border border-white/10 bg-[#0D1428]/90 p-5 sm:p-6 space-y-4"
            >
              <div>
                <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#60A5FA]">
                  Ejemplo resuelto de referencia
                </p>
                <h3 className="font-display font-bold text-lg sm:text-xl text-[#F8FAFC] mt-0.5">
                  {artifact.title}
                </h3>
                <p className="text-sm text-[#B8C4DF] mt-1">{artifact.subtitle}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {artifact.blocks.map((block) => {
                  const toneClasses =
                    block.tone === 'error'
                      ? 'border-red-500/35 bg-red-950/20'
                      : block.tone === 'success'
                      ? 'border-emerald-500/35 bg-emerald-950/20'
                      : block.tone === 'info'
                      ? 'border-[#3B82F6]/35 bg-[#101C3A]/70'
                      : 'border-white/10 bg-[#090F20]';
                  const badgeClasses =
                    block.tone === 'error'
                      ? 'bg-red-500/20 text-red-200 border-red-400/35'
                      : block.tone === 'success'
                      ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/35'
                      : 'bg-[#132245] text-[#93C5FD] border-[#3B82F6]/35';
                  return (
                    <div
                      key={block.heading}
                      className={`rounded-xl border p-4 space-y-2.5 ${toneClasses}`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-semibold text-sm text-[#F8FAFC]">{block.heading}</h4>
                        {block.badge && (
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-mono-tabular border ${badgeClasses}`}
                          >
                            {block.badge}
                          </span>
                        )}
                      </div>
                      <pre className="text-xs sm:text-[13px] font-mono-tabular text-[#D6DEEC] whitespace-pre-wrap leading-relaxed">
                        {block.body}
                      </pre>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* 5. DOWNLOADABLE TEMPLATE & APPLICATION GUIDE */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#0D1428]/90 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#60A5FA]">
                Plantilla descargable
              </p>
              <h3 className="font-display font-bold text-lg text-[#F8FAFC]">
                {workshop.downloadableTemplateName}
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void handleCopyTemplate()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium nexus-btn-secondary cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                {copiedTemplate ? 'Plantilla copiada' : 'Copiar texto'}
              </button>
              <button
                type="button"
                onClick={handleDownloadTemplate}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium nexus-btn-primary cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Descargar .md
              </button>
            </div>
          </div>
          <pre className="rounded-xl bg-[#060A16] border border-white/10 p-4 text-xs font-mono-tabular text-[#D6DEEC] whitespace-pre-wrap max-h-64 overflow-y-auto leading-relaxed">
            {workshop.downloadableTemplateMarkdown}
          </pre>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#0D1428]/90 p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-[#60A5FA]" />
            <h3 className="font-display font-bold text-lg text-[#F8FAFC]">
              Guía de aplicación real
            </h3>
          </div>
          <p className="text-sm text-[#D6DEEC] leading-[1.7]">{workshop.applicationGuide}</p>
        </div>
      </section>

      {/* 6. COMMON ERRORS & SOLUTIONS */}
      <section className="rounded-2xl border border-white/10 bg-[#0D1428]/90 p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-[#F87171]" />
          <h3 className="font-display font-bold text-lg sm:text-xl text-[#F8FAFC]">
            Errores comunes y cómo corregirlos
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {workshop.commonErrors.map((err, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-[#090F20] border border-white/10 p-4 space-y-2"
            >
              <p className="text-sm font-semibold text-[#FCA5A5]">Error frecuente: {err.mistake}</p>
              <p className="text-sm text-[#D6DEEC] leading-relaxed">
                <strong className="text-[#93C5FD]">Corrección:</strong> {err.solution}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. INTERACTIVE CHECKLIST & DELIVERABLE SUMMARY */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#0D1428]/90 p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ListChecks className="w-4 h-4 text-[#60A5FA]" />
              <h3 className="font-display font-bold text-lg text-[#F8FAFC]">
                Lista de verificación del entregable
              </h3>
            </div>
            <span className="text-xs font-mono-tabular text-[#93C5FD]">
              {checkedChecklistSet.size}/{workshop.checklist.length}
            </span>
          </div>
          <div className="space-y-2">
            {workshop.checklist.map((item, idx) => {
              const checked = checkedChecklistSet.has(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleToggleChecklist(idx)}
                  className={`w-full text-left rounded-xl border px-3.5 py-2.5 flex items-start gap-2.5 text-sm transition-colors cursor-pointer ${
                    checked
                      ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-100'
                      : 'bg-[#090F20] border-white/10 text-[#D6DEEC] hover:bg-[#131D38]'
                  }`}
                >
                  {checked ? (
                    <CheckSquare className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-4 h-4 text-[#7E8AA8] shrink-0 mt-0.5" />
                  )}
                  <span className="leading-relaxed">{item}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#3B82F6]/30 bg-[#0D1428] p-5 sm:p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="w-4 h-4 text-[#60A5FA]" />
              <h3 className="font-display font-bold text-lg text-[#F8FAFC]">
                Entregable final del taller
              </h3>
            </div>
            <p className="text-sm text-[#D6DEEC] leading-[1.68]">{workshop.deliverableSummary}</p>
          </div>

          {onSyncSummaryToProject && (
            <div className="space-y-2.5 pt-3 border-t border-white/10">
              <button
                type="button"
                onClick={handleSendSummaryToProject}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium nexus-btn-primary cursor-pointer"
              >
                <Save className="w-4 h-4" />
                Transferir resumen a mi Proyecto Integrador
              </button>
              {syncNotice && (
                <p role="status" className="text-xs text-emerald-300 leading-relaxed">
                  {syncNotice}
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 8. EVALUATION RUBRIC */}
      <section className="rounded-2xl border border-white/10 bg-[#0D1428]/90 p-5 sm:p-6 space-y-4">
        <h3 className="font-display font-bold text-lg sm:text-xl text-[#F8FAFC]">
          Criterios de evaluación práctica
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-white/15 text-xs font-mono-tabular uppercase text-[#93C5FD]">
                <th className="py-2.5 pr-4">Criterio</th>
                <th className="py-2.5 pr-4 whitespace-nowrap">Peso</th>
                <th className="py-2.5">Evidencia verificable</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {workshop.evaluationCriteria.map((row) => (
                <tr key={row.criterion}>
                  <td className="py-3 pr-4 font-medium text-[#F8FAFC] align-top">
                    {row.criterion}
                  </td>
                  <td className="py-3 pr-4 font-mono-tabular text-[#60A5FA] whitespace-nowrap align-top">
                    {row.weight}
                  </td>
                  <td className="py-3 text-[#D6DEEC] leading-relaxed align-top">
                    {row.evidenceRequired}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 9. REFLECTION PROMPTS */}
      <section className="rounded-2xl border border-white/10 bg-[#0D1428]/90 p-5 sm:p-6 space-y-4">
        <h3 className="font-display font-bold text-lg sm:text-xl text-[#F8FAFC]">
          Reflexión guiada de cierre
        </h3>
        <div className="space-y-4">
          {workshop.reflectionPrompts.map((prompt, idx) => (
            <div key={idx} className="space-y-1.5">
              <label
                htmlFor={`workshop-reflect-${workshop.id}-${idx}`}
                className="block text-sm font-medium text-[#E2E8F5]"
              >
                {idx + 1}. {prompt}
              </label>
              <textarea
                id={`workshop-reflect-${workshop.id}-${idx}`}
                rows={2}
                value={state.reflectionAnswers[idx] || ''}
                onChange={(e) => handleReflectionChange(idx, e.target.value)}
                placeholder="Escribe tu respuesta breve y concreta..."
                className="w-full rounded-xl bg-[#060A16] border border-white/15 focus:border-[#3B82F6] focus:outline-none px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#7E8AA8]"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
