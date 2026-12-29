import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  BookmarkCheck,
  Clock,
  HelpCircle,
  Lightbulb,
  Loader2,
  RotateCcw,
  Save,
  Sparkles,
  Wrench,
} from 'lucide-react';
import type { ModuleLabConfig } from '../data/moduleLabs/types';
import {
  buildAdaptiveGuidance,
  buildContextualHelpText,
  buildSmartLabStarterTemplate,
  evaluateMicroPracticeDeterministic,
  resolveSmartLabDifficulty,
  type SmartLabFeedbackStructured,
  type SmartLabHelpLevel,
} from '../lib/smartLabEngine';
import {
  fetchSmartLabStatus,
  loadSmartLabWorkspace,
  requestSmartLabFeedbackApi,
  saveCreationWithHistory,
  upsertActivityDraft,
  type SmartLabStatusResponse,
} from '../services/smartLabWorkspaceService';
import { useOptionalAuth } from '../context/AuthContext';
import { AULEVORA_EASE } from '../lib/motionSystem';

interface SmartLabCompanionPanelProps {
  lab: ModuleLabConfig;
  accentHex: string;
}

const HELP_BUTTONS: Array<{ id: SmartLabHelpLevel; label: string }> = [
  { id: 'pista', label: 'Dame una pista' },
  { id: 'paso', label: 'Explícame el paso' },
  { id: 'ejemplo', label: 'Muéstrame un ejemplo' },
  { id: 'mejorar', label: 'Ayúdame a mejorar' },
];

export function SmartLabCompanionPanel({ lab }: SmartLabCompanionPanelProps) {
  const auth = useOptionalAuth();
  const user = auth?.user ?? null;
  const prefersReduced = useReducedMotion();
  const workspaceUid = user?.uid ?? 'guest_local';
  const totalModules = lab.officialAuCode.includes('BI-102') ||
    lab.officialAuCode.includes('WR-101') ||
    lab.officialAuCode.includes('AV-101')
    ? 5
    : 6;

  const difficulty = useMemo(
    () => resolveSmartLabDifficulty(lab.moduleNumber, totalModules),
    [lab.moduleNumber, totalModules]
  );

  const starterTemplate = useMemo(() => buildSmartLabStarterTemplate(lab), [lab]);

  const [draftText, setDraftText] = useState(starterTemplate);
  const [guideStep, setGuideStep] = useState<1 | 2 | 3>(1);
  const [activeHelp, setActiveHelp] = useState<SmartLabHelpLevel | null>(null);
  const [feedback, setFeedback] = useState<SmartLabFeedbackStructured | null>(null);
  const [evaluating, setEvaluating] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [status, setStatus] = useState<SmartLabStatusResponse | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [hintsCount, setHintsCount] = useState(0);
  const [hasSavedCreation, setHasSavedCreation] = useState(false);
  const [versionsCount, setVersionsCount] = useState(0);

  // Hydrate existing draft / workspace signals per authenticated UID
  useEffect(() => {
    const ws = loadSmartLabWorkspace(workspaceUid);
    const existingAct = ws.activities[lab.activity.activityId];
    const existingCreation = ws.creations.find((c) => c.activityId === lab.activity.activityId);

    setDraftText(existingAct?.draftText || existingCreation?.currentText || starterTemplate);
    setAttempts(existingAct?.attempts ?? 0);
    setHintsCount(existingAct?.hintsConsulted ?? 0);
    setHasSavedCreation(Boolean(existingCreation));
    setVersionsCount(existingCreation?.versions.length ?? 0);
    setFeedback(null);
    setGuideStep(existingCreation ? 2 : 1);
    setActiveHelp(null);
    setSavedNotice(null);
  }, [workspaceUid, lab.activity.activityId, starterTemplate]);

  useEffect(() => {
    void fetchSmartLabStatus().then(setStatus);
  }, []);

  const helpContent = activeHelp ? buildContextualHelpText(lab, activeHelp) : null;
  const adaptiveSuggestion = buildAdaptiveGuidance({
    attempts,
    hintsConsulted: hintsCount,
    hasSavedCreation,
    versionsCount,
  });

  const handleOpenHelp = (level: SmartLabHelpLevel) => {
    setActiveHelp(level);
    setHintsCount((prev) => prev + 1);
    upsertActivityDraft(workspaceUid, {
      activityId: lab.activity.activityId,
      courseCode: lab.courseCode,
      officialAuCode: lab.officialAuCode,
      moduleDocKey: lab.moduleDocKey,
      moduleNumber: lab.moduleNumber,
      moduleTitle: lab.moduleTitle,
      activityTitle: lab.activity.title,
      difficultyLabel: difficulty.label,
      draftText,
      incrementHint: true,
    });
  };

  const handleEvaluate = async () => {
    if (!draftText.trim() || evaluating) return;
    setEvaluating(true);
    setSavedNotice(null);
    setAttempts((prev) => prev + 1);

    upsertActivityDraft(workspaceUid, {
      activityId: lab.activity.activityId,
      courseCode: lab.courseCode,
      officialAuCode: lab.officialAuCode,
      moduleDocKey: lab.moduleDocKey,
      moduleNumber: lab.moduleNumber,
      moduleTitle: lab.moduleTitle,
      activityTitle: lab.activity.title,
      difficultyLabel: difficulty.label,
      draftText,
      incrementAttempt: true,
    });

    try {
      let result: SmartLabFeedbackStructured | null = null;
      if (user) {
        const idToken = await user.getIdToken();
        result = await requestSmartLabFeedbackApi({
          idToken,
          courseCode: lab.officialAuCode,
          moduleDocKey: lab.moduleDocKey,
          activityId: lab.activity.activityId,
          objective: lab.moduleFocus,
          criteria: lab.reflectionChallenge.checklist,
          studentResponse: draftText,
          helpLevel: activeHelp ?? 'mejorar',
        });
      }

      if (result) {
        setFeedback(result);
      } else {
        setFeedback(
          evaluateMicroPracticeDeterministic({
            lab,
            studentResponse: draftText,
            aiAvailable: false,
          })
        );
      }
      setGuideStep(3);
    } finally {
      setEvaluating(false);
    }
  };

  const handleSaveToWorkspace = () => {
    const clean = draftText.trim();
    if (!clean) return;
    const ws = saveCreationWithHistory(workspaceUid, {
      activityId: lab.activity.activityId,
      courseCode: lab.courseCode,
      officialAuCode: lab.officialAuCode,
      moduleDocKey: lab.moduleDocKey,
      moduleNumber: lab.moduleNumber,
      moduleTitle: lab.moduleTitle,
      activityTitle: lab.activity.title,
      difficultyLabel: difficulty.label,
      text: clean,
      recommendationNote: feedback?.queMejorar ?? 'Versión guardada desde Smart Learning Lab',
    });
    const saved = ws.creations.find((c) => c.activityId === lab.activity.activityId);
    setHasSavedCreation(true);
    setVersionsCount(saved?.versions.length ?? 1);
    setSavedNotice(
      saved && saved.versions.length > 1
        ? `Versión ${saved.versions.length} guardada en Mi espacio de trabajo (la versión original se conserva intacta).`
        : 'Guardado en Mi espacio de trabajo (solo visible para ti).'
    );
  };

  const handleApplyGuidedReference = () => {
    setDraftText(
      `Ejemplo guiado (${lab.moduleTitle}):\n${lab.guidedCase.rightExample}\n\nMi ajuste personal: [cambia un detalle por tu caso real]`
    );
    setGuideStep(2);
    setSavedNotice(null);
  };

  const handleAppendChecklistTip = (tip: string) => {
    setDraftText((prev) => {
      const base = prev.trim();
      if (base.includes(tip)) return prev;
      return `${base}\n• ${tip}`.slice(0, 1500);
    });
    setGuideStep(2);
  };

  const handleResetTemplate = () => {
    setDraftText(starterTemplate);
    setFeedback(null);
    setSavedNotice(null);
    setGuideStep(1);
  };

  return (
    <div className="rounded-2xl border border-[#3B82F6]/30 bg-[#080E1E] p-5 sm:p-6 space-y-5">
      {/* Header: Smart Learning Labs Identity + Level + Duration */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-tabular">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#2563EB]/20 text-[#93C5FD] border border-[#3B82F6]/40 font-semibold">
              <Sparkles className="w-3 h-3 text-[#60A5FA]" />
              AULEVORA SMART LEARNING LABS
            </span>
            <span className={`px-2.5 py-0.5 rounded-full border font-semibold ${difficulty.badgeClasses}`}>
              {difficulty.label}
            </span>
            <span className="inline-flex items-center gap-1 text-[#9BA3BE]">
              <Clock className="w-3 h-3 text-[#60A5FA]" />
              {difficulty.estimatedMinutes}
            </span>
          </div>
          <p className="text-xs text-[#9BA3BE]">
            Aprende haciendo. Recibe orientación. Mejora continuamente. ·{' '}
            <span className="text-[#D2D7EA]">Práctica opcional sin entrega ni revisión humana.</span>
          </p>
        </div>

        <span className="font-mono-tabular text-[11px] text-[#93C5FD] shrink-0">
          {status?.aiConfigured ? 'Orientación IA + Reglas' : 'Orientación instantánea'}
        </span>
      </div>

      {/* 4-Level Voluntary Contextual Help */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-1.5 text-xs font-mono-tabular uppercase tracking-wider text-[#93C5FD]">
          <HelpCircle className="w-3.5 h-3.5" />
          Ayuda contextual opcional (4 niveles)
        </div>
        <div className="flex flex-wrap gap-2">
          {HELP_BUTTONS.map((btn) => {
            const active = activeHelp === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => handleOpenHelp(btn.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#2563EB]/25 text-[#FFFFFF] border-[#60A5FA]'
                    : 'bg-[#0C1428] text-[#C4CAD4] border-white/10 hover:border-[#3B82F6]/50 hover:text-[#FFFFFF]'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        {helpContent && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: AULEVORA_EASE }}
            className="rounded-xl bg-[#0D1630] border border-[#3B82F6]/35 p-4 space-y-1.5"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#93C5FD] flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5" />
                {helpContent.title}
              </p>
              <span className="font-mono-tabular text-[10px] text-[#9BA3BE]">
                {helpContent.sourceLabel}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#E2E8F5] whitespace-pre-line leading-relaxed">
              {helpContent.body}
            </p>
          </motion.div>
        )}
      </div>

      {/* Guided 3-Step Interactive Stepper */}
      <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="Pasos guiados de la micropráctica">
        {[
          { step: 1 as const, label: '1. Ve el ejemplo' },
          { step: 2 as const, label: '2. Ajusta con guía' },
          { step: 3 as const, label: '3. Revisa y guarda' },
        ].map((item) => {
          const active = guideStep === item.step;
          return (
            <button
              key={item.step}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setGuideStep(item.step)}
              className={`px-3 py-2 rounded-xl text-[11px] sm:text-xs font-semibold border transition-colors cursor-pointer text-center ${
                active
                  ? 'bg-[#2563EB]/25 text-[#FFFFFF] border-[#60A5FA]'
                  : 'bg-[#0C1428] text-[#9BA3BE] border-white/10 hover:text-[#FFFFFF]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Step 1: Side-by-side concrete example so the learner is never alone */}
      {guideStep === 1 && (
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: AULEVORA_EASE }}
          className="rounded-xl bg-[#0C1428] border border-white/10 p-4 space-y-3"
        >
          <p className="text-xs font-semibold text-[#93C5FD]">
            Paso 1 — Primero observa cómo se resuelve este caso en la vida real
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg bg-[#050814] border border-rose-500/25 p-3 space-y-1">
              <p className="font-semibold text-[#FCA5A5]">Evita esto ({lab.guidedCase.wrongLabel})</p>
              <p className="text-[#C4CAD4] leading-relaxed">{lab.guidedCase.wrongExample}</p>
            </div>
            <div className="rounded-lg bg-[#050814] border border-emerald-500/30 p-3 space-y-1">
              <p className="font-semibold text-[#34D399]">Mejor hazlo así ({lab.guidedCase.rightLabel})</p>
              <p className="text-[#E2E8F5] leading-relaxed">{lab.guidedCase.rightExample}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleApplyGuidedReference}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-xs font-semibold text-[#FFFFFF] transition-colors cursor-pointer"
            >
              Usar este ejemplo como guía →
            </button>
            <button
              type="button"
              onClick={() => setGuideStep(2)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl nexus-btn-secondary text-xs font-medium cursor-pointer"
            >
              Prefiero la plantilla corta
            </button>
          </div>
        </motion.div>
      )}

      {/* Step 2: Compact Guided Micro-Editor with 1-click starter chips */}
      <div className={`space-y-2.5 pt-2 border-t border-white/[0.08] ${guideStep === 1 ? 'opacity-80' : ''}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor={`smart-lab-editor-${lab.activity.activityId}`}
            className="inline-flex items-center gap-1.5 text-xs font-mono-tabular uppercase tracking-wider text-[#F4F5FA]"
          >
            <Wrench className="w-3.5 h-3.5 text-[#F87171]" />
            Paso 2 — Editor guiado (toca un atajo o edita 2 líneas)
          </label>
          <span className="font-mono-tabular text-[11px] text-[#9BA3BE]">
            {draftText.length}/1500 caracteres
          </span>
        </div>

        {/* 1-click guided chips from module checklist so nobody gets stuck */}
        <div className="flex flex-wrap gap-1.5">
          {lab.reflectionChallenge.checklist.map((criterion) => (
            <button
              key={criterion}
              type="button"
              onClick={() => handleAppendChecklistTip(criterion)}
              className="px-2.5 py-1 rounded-lg bg-[#0C1428] hover:bg-[#152242] border border-[#3B82F6]/30 text-[11px] text-[#93C5FD] transition-colors cursor-pointer text-left"
            >
              + {criterion}
            </button>
          ))}
        </div>

        <textarea
          id={`smart-lab-editor-${lab.activity.activityId}`}
          rows={4}
          maxLength={1500}
          value={draftText}
          onChange={(e) => setDraftText(e.target.value)}
          className="w-full rounded-xl bg-[#050814] border border-white/15 focus:border-[#60A5FA] focus:outline-none p-3.5 text-xs sm:text-sm text-[#F4F5FA] leading-relaxed resize-y"
          placeholder="Completa los espacios entre corchetes con tu ejemplo..."
        />

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={evaluating || !draftText.trim()}
            onClick={() => void handleEvaluate()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-xs font-semibold text-[#FFFFFF] transition-colors cursor-pointer disabled:opacity-50"
          >
            {evaluating ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Sparkles className="w-3.5 h-3.5" />
            )}
            {evaluating ? 'Analizando práctica...' : 'Evaluar mi práctica'}
          </button>

          <button
            type="button"
            onClick={handleSaveToWorkspace}
            disabled={!draftText.trim()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl nexus-btn-secondary text-xs font-semibold cursor-pointer disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5 text-[#60A5FA]" />
            Guardar en Mi espacio de trabajo
          </button>

          <button
            type="button"
            onClick={handleResetTemplate}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs text-[#9BA3BE] hover:text-[#FFFFFF] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restaurar plantilla
          </button>
        </div>

        {savedNotice && (
          <p className="inline-flex items-center gap-1.5 text-xs text-[#34D399]">
            <BookmarkCheck className="w-3.5 h-3.5" />
            {savedNotice}
          </p>
        )}
      </div>

      {/* Structured 6-Part Formative Feedback */}
      {feedback && (
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: AULEVORA_EASE }}
          className="rounded-xl bg-[#0B1426] border border-[#3B82F6]/35 p-4 sm:p-5 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#60A5FA] font-semibold">
              Retroalimentación formativa estructurada
            </p>
            <span className="font-mono-tabular text-[10px] px-2 py-0.5 rounded-full bg-[#050814] border border-white/10 text-[#93C5FD]">
              {feedback.source === 'gemini' ? 'Asistencia IA + reglas' : 'Orientación instantánea'}
            </span>
          </div>

          {feedback.notice && (
            <p className="text-[11px] text-[#FCD34D] bg-amber-500/10 border border-amber-400/25 rounded-lg px-3 py-2">
              {feedback.notice}
            </p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg bg-[#050814] border border-white/[0.07] p-3 space-y-1">
              <p className="font-semibold text-[#93C5FD]">1. Lo que hiciste</p>
              <p className="text-[#D2D7EA] leading-relaxed">{feedback.loQueHiciste}</p>
            </div>
            <div className="rounded-lg bg-[#050814] border border-emerald-500/20 p-3 space-y-1">
              <p className="font-semibold text-[#34D399]">2. Lo que está funcionando</p>
              <p className="text-[#D2D7EA] leading-relaxed">{feedback.loQueFunciona}</p>
            </div>
            <div className="rounded-lg bg-[#050814] border border-amber-400/20 p-3 space-y-1">
              <p className="font-semibold text-[#FCD34D]">3. Qué podrías mejorar</p>
              <p className="text-[#D2D7EA] leading-relaxed">{feedback.queMejorar}</p>
            </div>
            <div className="rounded-lg bg-[#050814] border border-white/[0.07] p-3 space-y-1">
              <p className="font-semibold text-[#93C5FD]">4. Por qué</p>
              <p className="text-[#D2D7EA] leading-relaxed">{feedback.porQue}</p>
            </div>
          </div>

          <div className="rounded-lg bg-[#050814] border border-[#3B82F6]/25 p-3 space-y-1 text-xs">
            <p className="font-semibold text-[#60A5FA]">5. Ejemplo mejorado de referencia</p>
            <p className="text-[#E2E8F5] leading-relaxed">{feedback.ejemploMejorado}</p>
          </div>

          <p className="text-xs text-[#C4CAD4]">
            <strong className="text-[#FFFFFF]">6. Siguiente paso:</strong> {feedback.siguientePaso}
          </p>
        </motion.div>
      )}

      {/* Optional Adaptive Guidance (Non-blocking, never infers personal traits) */}
      {adaptiveSuggestion && (
        <div className="rounded-xl bg-[#10182F] border border-[#F87171]/30 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
          <div className="space-y-0.5">
            <p className="font-semibold text-[#FCA5A5]">{adaptiveSuggestion.title}</p>
            <p className="text-[#C4CAD4]">{adaptiveSuggestion.message}</p>
          </div>
          {(adaptiveSuggestion.actionType === 'pista' ||
            adaptiveSuggestion.actionType === 'paso' ||
            adaptiveSuggestion.actionType === 'ejemplo') && (
            <button
              type="button"
              onClick={() => handleOpenHelp(adaptiveSuggestion.actionType as SmartLabHelpLevel)}
              className="px-3 py-1.5 rounded-lg bg-[#050814] border border-[#F87171]/40 text-[#FCA5A5] hover:text-white text-xs font-medium cursor-pointer shrink-0"
            >
              {adaptiveSuggestion.actionLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
