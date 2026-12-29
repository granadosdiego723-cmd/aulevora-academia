import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  Compass,
  Eye,
  FlaskConical,
  Hammer,
  Layers,
  Lightbulb,
  Link2,
  ListOrdered,
  RefreshCw,
  RotateCcw,
  Scale,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import type {
  BeforeAfterLabActivity,
  BuilderLabActivity,
  ClassifyLabActivity,
  DecisionSimLabActivity,
  FlashcardsLabActivity,
  MatchPairsLabActivity,
  ModuleInteractiveActivity,
  ModuleLabConfig,
  ModuleVisualSchema,
  SequenceLabActivity,
  SpotErrorLabActivity,
} from '../data/moduleLabs/types';
import { SmartLabCompanionPanel } from './SmartLabCompanionPanel';

interface LessonVisualKitProps {
  lab: ModuleLabConfig;
  accentHex: string;
}

/** Deterministic non-identity permutation seeded by activityId so every lab has a stable scrambled order. */
function deterministicShuffle<T>(items: readonly T[], seed: string): T[] {
  const arr = [...items];
  if (arr.length <= 1) return arr;
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  for (let i = arr.length - 1; i > 0; i -= 1) {
    hash ^= hash << 13;
    hash ^= hash >>> 17;
    hash ^= hash << 5;
    const j = Math.abs(hash) % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  // Ensure order is actually different from original when length >= 2
  const isIdentical = arr.every((val, idx) => val === items[idx]);
  if (isIdentical) {
    const first = arr.shift();
    if (first !== undefined) arr.push(first);
  }
  return arr;
}

function getActivityMeta(kind: ModuleInteractiveActivity['kind']) {
  switch (kind) {
    case 'classify':
      return { label: 'Clasificación guiada', icon: Layers };
    case 'sequence':
      return { label: 'Ordenamiento secuencial', icon: ListOrdered };
    case 'decision_sim':
      return { label: 'Simulador de decisión', icon: Compass };
    case 'spot_error':
      return { label: 'Detector de errores', icon: AlertTriangle };
    case 'match_pairs':
      return { label: 'Relación de conceptos', icon: Link2 };
    case 'builder':
      return { label: 'Constructor práctico', icon: Hammer };
    case 'before_after':
      return { label: 'Transformación antes / después', icon: RefreshCw };
    case 'flashcards':
      return { label: 'Recuerdo activo', icon: Sparkles };
  }
}

function getArchetypeLabel(archetype: ModuleVisualSchema['archetype']): string {
  switch (archetype) {
    case 'explorable_flow':
      return 'Flujo interactivo';
    case 'layered_architecture':
      return 'Arquitectura por capas';
    case 'comparison_matrix':
      return 'Matriz comparativa';
    case 'curve_timeline':
      return 'Línea evolutiva';
    case 'funnel_pyramid':
      return 'Embudo estructural';
    case 'canvas_grid':
      return 'Tablero modular';
  }
}

// =========================================================================
// 1. EXPLORABLE VISUAL DIAGRAM (6 DISTINCT ARCHITECTURAL ARCHETYPES)
// =========================================================================

function ExplorableVisualDiagram({
  schema,
  accentHex,
  labId,
}: {
  schema: ModuleVisualSchema;
  accentHex: string;
  labId: string;
}) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(schema.nodes[0]?.id ?? '');

  useEffect(() => {
    setSelectedNodeId(schema.nodes[0]?.id ?? '');
  }, [labId, schema]);

  const activeNode =
    schema.nodes.find((n) => n.id === selectedNodeId) ?? schema.nodes[0] ?? null;

  const renderNodeButton = (
    node: ModuleVisualSchema['nodes'][number],
    idx: number,
    extraClass = ''
  ) => {
    const isSelected = activeNode?.id === node.id;
    return (
      <button
        key={node.id}
        type="button"
        onClick={() => setSelectedNodeId(node.id)}
        aria-pressed={isSelected}
        className={`text-left rounded-xl border p-3.5 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#22F3FF]/60 ${
          isSelected
            ? 'bg-[#142040] border-[#22F3FF]/70 shadow-[0_0_24px_-10px_rgba(34,243,255,0.65)]'
            : node.highlight
              ? 'bg-[#101831] border-[#38BDF8]/35 hover:border-[#22F3FF]/50'
              : 'bg-[#0A1022] border-[rgba(244,245,250,0.12)] hover:border-[rgba(244,245,250,0.28)]'
        } ${extraClass}`}
      >
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span
            className="font-mono-tabular text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-[#070B17] border"
            style={{
              color: isSelected ? '#22F3FF' : accentHex,
              borderColor: isSelected ? 'rgba(34,243,255,0.45)' : `${accentHex}44`,
            }}
          >
            {node.tag}
          </span>
          <span className="font-mono-tabular text-[11px] text-[#8E98B8]">
            {String(idx + 1).padStart(2, '0')}
          </span>
        </div>
        <h5 className="font-display font-semibold text-sm text-[#F4F5FA] leading-snug">
          {node.title}
        </h5>
        <p className="text-xs text-[#B8C0DA] mt-1 leading-relaxed">{node.shortDesc}</p>
      </button>
    );
  };

  return (
    <div className="rounded-xl border border-[rgba(244,245,250,0.12)] bg-[#080D1C] p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 text-[11px] font-mono-tabular uppercase tracking-wider px-2 py-0.5 rounded bg-[#0F172F] border"
              style={{ color: accentHex, borderColor: `${accentHex}44` }}
            >
              <Eye className="w-3 h-3" />
              {getArchetypeLabel(schema.archetype)}
            </span>
            <span className="text-[11px] text-[#9BA3BE]">
              Haz clic en cada bloque para explorar su función
            </span>
          </div>
          <h4 className="font-display font-semibold text-base sm:text-lg text-[#F4F5FA]">
            {schema.title}
          </h4>
          <p className="text-xs sm:text-sm text-[#B8C0DA]">{schema.subtitle}</p>
        </div>
      </div>

      {/* Archetype-specific visual layout */}
      {schema.archetype === 'explorable_flow' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 items-stretch">
          {schema.nodes.map((node, idx) => (
            <div key={node.id} className="relative flex flex-col">
              {renderNodeButton(node, idx, 'h-full')}
              {idx < schema.nodes.length - 1 && (
                <div className="hidden lg:flex items-center justify-center absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 w-5 h-5 rounded-full bg-[#080D1C] border border-[#22F3FF]/35 text-[#22F3FF]">
                  <ArrowRight className="w-3 h-3" />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {schema.archetype === 'layered_architecture' && (
        <div className="space-y-2.5">
          {schema.nodes.map((node, idx) => (
            <div key={node.id} className="flex items-stretch gap-3">
              <div className="hidden sm:flex flex-col items-center justify-center w-9 shrink-0 rounded-lg bg-[#0E152B] border border-[rgba(244,245,250,0.08)] font-mono-tabular text-xs text-[#9BA3BE]">
                N{idx + 1}
              </div>
              {renderNodeButton(node, idx, 'flex-1')}
            </div>
          ))}
        </div>
      )}

      {schema.archetype === 'comparison_matrix' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {schema.nodes.map((node, idx) => renderNodeButton(node, idx, 'h-full'))}
        </div>
      )}

      {schema.archetype === 'curve_timeline' && (
        <div className="space-y-3">
          <div className="hidden md:flex items-center gap-2 px-2">
            {schema.nodes.map((node, idx) => {
              const isSelected = activeNode?.id === node.id;
              return (
                <div key={node.id} className="flex-1 flex items-center">
                  <button
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`w-7 h-7 rounded-full flex items-center justify-center font-mono-tabular text-xs font-bold transition-all cursor-pointer shrink-0 ${
                      isSelected
                        ? 'bg-[#22F3FF] text-[#070B16] scale-110'
                        : 'bg-[#131C38] text-[#D2D7EA] border border-[rgba(244,245,250,0.2)] hover:border-[#22F3FF]/60'
                    }`}
                  >
                    {idx + 1}
                  </button>
                  {idx < schema.nodes.length - 1 && (
                    <div
                      className="h-0.5 flex-1 mx-1.5 rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${accentHex}99, rgba(34,243,255,0.25))`,
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {schema.nodes.map((node, idx) => renderNodeButton(node, idx, 'h-full'))}
          </div>
        </div>
      )}

      {schema.archetype === 'funnel_pyramid' && (
        <div className="flex flex-col items-center gap-2.5">
          {schema.nodes.map((node, idx) => {
            const widthClass =
              idx === 0
                ? 'w-full'
                : idx === 1
                  ? 'w-full md:w-[92%]'
                  : idx === 2
                    ? 'w-full md:w-[84%]'
                    : 'w-full md:w-[76%]';
            return (
              <div key={node.id} className={widthClass}>
                {renderNodeButton(node, idx, 'w-full')}
              </div>
            );
          })}
        </div>
      )}

      {schema.archetype === 'canvas_grid' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {schema.nodes.map((node, idx) =>
            renderNodeButton(
              node,
              idx,
              idx === 0 && schema.nodes.length % 2 === 1 ? 'sm:col-span-2' : 'h-full'
            )
          )}
        </div>
      )}

      {/* Active Node Explanation Panel */}
      {activeNode && (
        <div className="rounded-xl border border-[#22F3FF]/30 bg-[#0F1933]/90 p-4 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#22F3FF]">
              Detalle del elemento · {activeNode.tag}
            </span>
            <span className="text-xs font-semibold text-[#F4F5FA]">— {activeNode.title}</span>
          </div>
          <p className="text-sm text-[#E2E7F7] leading-relaxed">{activeNode.detail}</p>
        </div>
      )}

      <p className="text-xs text-[#9BA3BE] border-t border-[rgba(244,245,250,0.08)] pt-3">
        <strong className="text-[#D2D7EA]">Lectura clave:</strong> {schema.caption}
      </p>
    </div>
  );
}

// =========================================================================
// 2. EIGHT DISTINCT INTERACTIVE ACTIVITY ENGINES
// =========================================================================

function ClassifyEngine({
  activity,
  onCompleteChange,
}: {
  activity: ClassifyLabActivity;
  onCompleteChange: (done: boolean) => void;
}) {
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setSelections({});
    setChecked(false);
    onCompleteChange(false);
  }, [activity.activityId, onCompleteChange]);

  const allAnswered = activity.items.every((it) => Boolean(selections[it.id]));
  const correctCount = activity.items.filter(
    (it) => selections[it.id] === it.correctCategory
  ).length;

  const handleCheck = () => {
    setChecked(true);
    onCompleteChange(correctCount === activity.items.length);
  };

  const handleReset = () => {
    setSelections({});
    setChecked(false);
    onCompleteChange(false);
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-[#D2D7EA] leading-relaxed">{activity.instruction}</p>
      <div className="space-y-3">
        {activity.items.map((item, idx) => {
          const picked = selections[item.id];
          const isCorrect = checked && picked === item.correctCategory;
          const isWrong = checked && picked && picked !== item.correctCategory;

          return (
            <div
              key={item.id}
              className={`rounded-xl border p-4 space-y-3 transition-colors ${
                isCorrect
                  ? 'border-emerald-400/45 bg-emerald-500/8'
                  : isWrong
                    ? 'border-rose-400/45 bg-rose-500/8'
                    : 'border-[rgba(244,245,250,0.1)] bg-[#090F20]'
              }`}
            >
              <p className="text-sm text-[#F4F5FA] leading-relaxed">
                <span className="font-mono-tabular text-xs text-[#22F3FF] mr-2">
                  {idx + 1}.
                </span>
                {item.statement}
              </p>
              <div className="flex flex-wrap gap-2">
                {activity.categories.map((cat) => {
                  const active = picked === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setSelections((prev) => ({ ...prev, [item.id]: cat }));
                        if (checked) {
                          setChecked(false);
                          onCompleteChange(false);
                        }
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1D2B54] text-[#22F3FF] border-[#22F3FF]/60'
                          : 'bg-[#0E152B] text-[#B8C0DA] border-[rgba(244,245,250,0.12)] hover:text-[#F4F5FA] hover:border-[rgba(244,245,250,0.28)]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
              {checked && (
                <div
                  className={`flex items-start gap-2 text-xs leading-relaxed pt-1 ${
                    isCorrect ? 'text-emerald-300' : 'text-rose-200'
                  }`}
                >
                  {isCorrect ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                  ) : (
                    <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                  )}
                  <span>
                    {!isCorrect && (
                      <strong className="text-[#F4F5FA]">
                        Categoría correcta: {item.correctCategory}.{' '}
                      </strong>
                    )}
                    {item.explanation}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={!allAnswered}
            onClick={handleCheck}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold nexus-btn-primary disabled:opacity-45 cursor-pointer"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Comprobar clasificación
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium nexus-btn-secondary cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar
          </button>
        </div>
        {checked && (
          <span
            className={`font-mono-tabular text-xs font-semibold px-3 py-1 rounded-md border ${
              correctCount === activity.items.length
                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40'
                : 'bg-amber-500/15 text-amber-200 border-amber-400/40'
            }`}
          >
            Resultado: {correctCount} / {activity.items.length} aciertos
          </span>
        )}
      </div>
    </div>
  );
}

function SequenceEngine({
  activity,
  onCompleteChange,
}: {
  activity: SequenceLabActivity;
  onCompleteChange: (done: boolean) => void;
}) {
  const initialOrder = useMemo(
    () => deterministicShuffle(activity.steps, activity.activityId),
    [activity.steps, activity.activityId]
  );

  const [ordered, setOrdered] = useState(initialOrder);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setOrdered(initialOrder);
    setChecked(false);
    onCompleteChange(false);
  }, [initialOrder, onCompleteChange]);

  const moveItem = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= ordered.length) return;
    const next = [...ordered];
    const tmp = next[index];
    next[index] = next[target];
    next[target] = tmp;
    setOrdered(next);
    if (checked) {
      setChecked(false);
      onCompleteChange(false);
    }
  };

  const correctPositions = ordered.filter(
    (step, idx) => step.id === activity.steps[idx]?.id
  ).length;
  const isAllCorrect = correctPositions === activity.steps.length;

  const handleCheck = () => {
    setChecked(true);
    onCompleteChange(isAllCorrect);
  };

  const handleReset = () => {
    setOrdered(initialOrder);
    setChecked(false);
    onCompleteChange(false);
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-[#D2D7EA] leading-relaxed">{activity.instruction}</p>
      <div className="space-y-2.5">
        {ordered.map((step, idx) => {
          const isPositionRight = checked && step.id === activity.steps[idx]?.id;
          const isPositionWrong = checked && step.id !== activity.steps[idx]?.id;

          return (
            <div
              key={step.id}
              className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-colors ${
                isPositionRight
                  ? 'border-emerald-400/45 bg-emerald-500/8'
                  : isPositionWrong
                    ? 'border-rose-400/45 bg-rose-500/8'
                    : 'border-[rgba(244,245,250,0.1)] bg-[#090F20]'
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="font-mono-tabular text-xs font-bold px-2 py-1 rounded bg-[#111A36] text-[#22F3FF] shrink-0">
                  Paso {idx + 1}
                </span>
                <p className="text-sm text-[#F4F5FA] leading-relaxed">{step.text}</p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  aria-label={`Subir paso ${idx + 1}`}
                  disabled={idx === 0}
                  onClick={() => moveItem(idx, -1)}
                  className="p-1.5 rounded-lg bg-[#101831] border border-[rgba(244,245,250,0.14)] text-[#D2D7EA] hover:border-[#22F3FF]/50 hover:text-[#22F3FF] disabled:opacity-30 cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  aria-label={`Bajar paso ${idx + 1}`}
                  disabled={idx === ordered.length - 1}
                  onClick={() => moveItem(idx, 1)}
                  className="p-1.5 rounded-lg bg-[#101831] border border-[rgba(244,245,250,0.14)] text-[#D2D7EA] hover:border-[#22F3FF]/50 hover:text-[#22F3FF] disabled:opacity-30 cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {checked && (
        <div
          className={`rounded-xl border p-4 text-xs sm:text-sm leading-relaxed ${
            isAllCorrect
              ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-200'
              : 'border-amber-400/40 bg-amber-500/10 text-amber-100'
          }`}
        >
          {isAllCorrect ? (
            <p>
              <strong className="text-emerald-300">Secuencia correcta:</strong>{' '}
              {activity.successExplanation}
            </p>
          ) : (
            <p>
              <strong className="text-amber-300">
                {correctPositions} de {activity.steps.length} pasos en su posición exacta.
              </strong>{' '}
              Pista: {activity.retryHint}
            </p>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <button
          type="button"
          onClick={handleCheck}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold nexus-btn-primary cursor-pointer"
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          Validar secuencia
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium nexus-btn-secondary cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reordenar
        </button>
      </div>
    </div>
  );
}

function DecisionSimEngine({
  activity,
  onCompleteChange,
}: {
  activity: DecisionSimLabActivity;
  onCompleteChange: (done: boolean) => void;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedId(null);
    onCompleteChange(false);
  }, [activity.activityId, onCompleteChange]);

  const selectedChoice = activity.choices.find((c) => c.id === selectedId) ?? null;

  const handleSelect = (choiceId: string, isOptimal: boolean) => {
    setSelectedId(choiceId);
    onCompleteChange(isOptimal);
  };

  const handleReset = () => {
    setSelectedId(null);
    onCompleteChange(false);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[#38BDF8]/30 bg-[#0B142C] p-4 space-y-2">
        <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#38BDF8]">
          Propósito: {activity.purpose}
        </p>
        <p className="text-sm text-[#F4F5FA] leading-relaxed">{activity.scenario}</p>
      </div>

      <div className="space-y-2.5">
        {activity.choices.map((choice, idx) => {
          const isPicked = selectedId === choice.id;
          return (
            <button
              key={choice.id}
              type="button"
              onClick={() => handleSelect(choice.id, choice.isOptimal)}
              className={`w-full text-left rounded-xl border p-4 transition-all cursor-pointer ${
                isPicked
                  ? choice.isOptimal
                    ? 'border-emerald-400/60 bg-emerald-500/12'
                    : 'border-rose-400/60 bg-rose-500/12'
                  : 'border-[rgba(244,245,250,0.12)] bg-[#090F20] hover:border-[#22F3FF]/45 hover:bg-[#101936]'
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="font-mono-tabular text-xs font-bold px-2 py-0.5 rounded bg-[#121C3A] text-[#22F3FF] shrink-0">
                  Opción {String.fromCharCode(65 + idx)}
                </span>
                <span className="text-sm text-[#F4F5FA] leading-relaxed">{choice.label}</span>
              </div>
            </button>
          );
        })}
      </div>

      {selectedChoice && (
        <div
          className={`rounded-xl border p-4 space-y-2 ${
            selectedChoice.isOptimal
              ? 'border-emerald-400/45 bg-emerald-500/10'
              : 'border-rose-400/45 bg-rose-500/10'
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
            {selectedChoice.isOptimal ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-300">Decisión recomendada</span>
              </>
            ) : (
              <>
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                <span className="text-rose-300">Decisión riesgosa — analiza la consecuencia</span>
              </>
            )}
          </div>
          <p className="text-xs sm:text-sm text-[#F4F5FA]">
            <strong>Consecuencia probable:</strong> {selectedChoice.consequence}
          </p>
          <p className="text-xs sm:text-sm text-[#D2D7EA] leading-relaxed">
            {selectedChoice.feedback}
          </p>
        </div>
      )}

      {selectedChoice && (
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium nexus-btn-secondary cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Probar otra decisión
        </button>
      )}
    </div>
  );
}

function SpotErrorEngine({
  activity,
  onCompleteChange,
}: {
  activity: SpotErrorLabActivity;
  onCompleteChange: (done: boolean) => void;
}) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setSelectedIds([]);
    setChecked(false);
    onCompleteChange(false);
  }, [activity.activityId, onCompleteChange]);

  const toggleId = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    if (checked) {
      setChecked(false);
      onCompleteChange(false);
    }
  };

  const errorIds = activity.options.filter((o) => o.isError).map((o) => o.id);
  const exactMatch =
    selectedIds.length === errorIds.length &&
    errorIds.every((id) => selectedIds.includes(id));

  const handleCheck = () => {
    setChecked(true);
    onCompleteChange(exactMatch);
  };

  const handleReset = () => {
    setSelectedIds([]);
    setChecked(false);
    onCompleteChange(false);
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-[#D2D7EA] leading-relaxed">{activity.instruction}</p>

      <div className="rounded-xl border border-rose-400/30 bg-[#140E1D] p-4 space-y-1.5">
        <span className="text-[11px] font-mono-tabular uppercase tracking-wider text-rose-300">
          Caso por auditar · {activity.artifactTitle}
        </span>
        <p className="text-sm text-[#F4F5FA] leading-relaxed italic">
          “{activity.artifactExcerpt}”
        </p>
      </div>

      <div className="space-y-2.5">
        {activity.options.map((opt) => {
          const picked = selectedIds.includes(opt.id);
          const correctPick = checked && picked === opt.isError;
          return (
            <div
              key={opt.id}
              className={`rounded-xl border p-3.5 transition-colors ${
                checked
                  ? correctPick
                    ? 'border-emerald-400/45 bg-emerald-500/8'
                    : 'border-rose-400/45 bg-rose-500/8'
                  : picked
                    ? 'border-[#22F3FF]/55 bg-[#121D3A]'
                    : 'border-[rgba(244,245,250,0.1)] bg-[#090F20]'
              }`}
            >
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={picked}
                  onChange={() => toggleId(opt.id)}
                  className="mt-1 accent-[#22F3FF] w-4 h-4 shrink-0 cursor-pointer"
                />
                <span className="text-sm text-[#F4F5FA] leading-relaxed">{opt.label}</span>
              </label>
              {checked && (
                <p
                  className={`text-xs mt-2 pl-7 leading-relaxed ${
                    opt.isError ? 'text-rose-200' : 'text-emerald-200'
                  }`}
                >
                  <strong>{opt.isError ? 'Sí es un error:' : 'Elemento válido:'}</strong>{' '}
                  {opt.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={selectedIds.length === 0}
            onClick={handleCheck}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold nexus-btn-primary disabled:opacity-45 cursor-pointer"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Validar diagnóstico
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium nexus-btn-secondary cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Limpiar selección
          </button>
        </div>
        {checked && (
          <span
            className={`font-mono-tabular text-xs font-semibold px-3 py-1 rounded-md border ${
              exactMatch
                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40'
                : 'bg-amber-500/15 text-amber-200 border-amber-400/40'
            }`}
          >
            {exactMatch
              ? 'Diagnóstico exacto'
              : `Había ${errorIds.length} error(es) real(es) en el caso`}
          </span>
        )}
      </div>
    </div>
  );
}

function MatchPairsEngine({
  activity,
  onCompleteChange,
}: {
  activity: MatchPairsLabActivity;
  onCompleteChange: (done: boolean) => void;
}) {
  const shuffledRight = useMemo(
    () => deterministicShuffle(activity.pairs, `${activity.activityId}-right`),
    [activity.pairs, activity.activityId]
  );

  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(
    activity.pairs[0]?.id ?? null
  );
  // Maps leftPair.id -> chosenRightPair.id
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setSelectedLeftId(activity.pairs[0]?.id ?? null);
    setMatches({});
    setChecked(false);
    onCompleteChange(false);
  }, [activity.activityId, activity.pairs, onCompleteChange]);

  const handleAssignRight = (rightPairId: string) => {
    if (!selectedLeftId) return;
    setMatches((prev) => {
      const cleaned: Record<string, string> = {};
      for (const [k, v] of Object.entries(prev)) {
        if (v !== rightPairId) cleaned[k] = v;
      }
      cleaned[selectedLeftId] = rightPairId;
      return cleaned;
    });
    if (checked) {
      setChecked(false);
      onCompleteChange(false);
    }
    const nextUnmatched = activity.pairs.find(
      (p) => p.id !== selectedLeftId && !matches[p.id]
    );
    if (nextUnmatched) setSelectedLeftId(nextUnmatched.id);
  };

  const allMatched = activity.pairs.every((p) => Boolean(matches[p.id]));
  const correctCount = activity.pairs.filter((p) => matches[p.id] === p.id).length;

  const handleCheck = () => {
    setChecked(true);
    onCompleteChange(correctCount === activity.pairs.length);
  };

  const handleReset = () => {
    setSelectedLeftId(activity.pairs[0]?.id ?? null);
    setMatches({});
    setChecked(false);
    onCompleteChange(false);
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-[#D2D7EA] leading-relaxed">{activity.instruction}</p>
      <p className="text-xs text-[#9BA3BE]">
        1) Selecciona un elemento en la columna izquierda. 2) Haz clic en su pareja en la columna derecha.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#22F3FF]">
            {activity.leftHeading}
          </p>
          {activity.pairs.map((pair, idx) => {
            const isSelected = selectedLeftId === pair.id;
            const assignedRightId = matches[pair.id];
            const assignedIdx = shuffledRight.findIndex((r) => r.id === assignedRightId);
            const isRight = checked && assignedRightId === pair.id;
            const isWrong = checked && assignedRightId && assignedRightId !== pair.id;

            return (
              <button
                key={pair.id}
                type="button"
                onClick={() => setSelectedLeftId(pair.id)}
                className={`w-full text-left rounded-xl border p-3.5 transition-all cursor-pointer ${
                  isRight
                    ? 'border-emerald-400/50 bg-emerald-500/10'
                    : isWrong
                      ? 'border-rose-400/50 bg-rose-500/10'
                      : isSelected
                        ? 'border-[#22F3FF]/70 bg-[#142042]'
                        : 'border-[rgba(244,245,250,0.12)] bg-[#090F20] hover:border-[rgba(244,245,250,0.28)]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm text-[#F4F5FA]">
                    <strong className="font-mono-tabular text-xs text-[#22F3FF] mr-2">
                      {idx + 1}.
                    </strong>
                    {pair.left}
                  </span>
                  {assignedIdx >= 0 && (
                    <span className="font-mono-tabular text-[11px] px-2 py-0.5 rounded bg-[#1B2850] text-[#38BDF8] shrink-0">
                      → {String.fromCharCode(65 + assignedIdx)}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <div className="space-y-2">
          <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#38BDF8]">
            {activity.rightHeading}
          </p>
          {shuffledRight.map((rightItem, rIdx) => {
            const linkedLeftEntry = Object.entries(matches).find(
              ([, v]) => v === rightItem.id
            );
            const linkedLeftIdx = linkedLeftEntry
              ? activity.pairs.findIndex((p) => p.id === linkedLeftEntry[0])
              : -1;

            return (
              <button
                key={rightItem.id}
                type="button"
                onClick={() => handleAssignRight(rightItem.id)}
                className={`w-full text-left rounded-xl border p-3.5 transition-all cursor-pointer ${
                  linkedLeftIdx >= 0
                    ? 'border-[#38BDF8]/50 bg-[#0F1B3A]'
                    : 'border-[rgba(244,245,250,0.12)] bg-[#090F20] hover:border-[#22F3FF]/45'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm text-[#E2E7F7]">
                    <strong className="font-mono-tabular text-xs text-[#38BDF8] mr-2">
                      {String.fromCharCode(65 + rIdx)}.
                    </strong>
                    {rightItem.right}
                  </span>
                  {linkedLeftIdx >= 0 && (
                    <span className="font-mono-tabular text-[11px] px-2 py-0.5 rounded bg-[#102646] text-[#22F3FF] shrink-0">
                      #{linkedLeftIdx + 1}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {checked && (
        <div className="rounded-xl border border-[rgba(244,245,250,0.12)] bg-[#0A1022] p-4 space-y-2">
          <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#22F3FF]">
            Retroalimentación por pareja ({correctCount}/{activity.pairs.length})
          </p>
          {activity.pairs.map((p) => {
            const ok = matches[p.id] === p.id;
            return (
              <p
                key={p.id}
                className={`text-xs leading-relaxed ${ok ? 'text-emerald-200' : 'text-rose-200'}`}
              >
                <strong>{p.left}:</strong> {p.explanation}
              </p>
            );
          })}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <button
          type="button"
          disabled={!allMatched}
          onClick={handleCheck}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold nexus-btn-primary disabled:opacity-45 cursor-pointer"
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          Verificar parejas
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium nexus-btn-secondary cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reiniciar
        </button>
      </div>
    </div>
  );
}

function BuilderEngine({
  activity,
  onCompleteChange,
}: {
  activity: BuilderLabActivity;
  onCompleteChange: (done: boolean) => void;
}) {
  const [slotChoices, setSlotChoices] = useState<Record<string, string>>({});
  const [evaluated, setEvaluated] = useState(false);

  useEffect(() => {
    setSlotChoices({});
    setEvaluated(false);
    onCompleteChange(false);
  }, [activity.activityId, onCompleteChange]);

  const allSelected = activity.slots.every((s) => Boolean(slotChoices[s.id]));
  const selectedOptions = activity.slots.map((slot) => ({
    slot,
    option: slot.options.find((o) => o.id === slotChoices[slot.id]) ?? null,
  }));

  const strongCount = selectedOptions.filter((x) => x.option?.quality === 'strong').length;
  const allStrong = strongCount === activity.slots.length;

  const handleEvaluate = () => {
    setEvaluated(true);
    onCompleteChange(allStrong);
  };

  const handleReset = () => {
    setSlotChoices({});
    setEvaluated(false);
    onCompleteChange(false);
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-[#D2D7EA] leading-relaxed">{activity.instruction}</p>

      <div className="space-y-3">
        {activity.slots.map((slot, sIdx) => {
          const pickedId = slotChoices[slot.id];
          const pickedOpt = slot.options.find((o) => o.id === pickedId);
          return (
            <div
              key={slot.id}
              className="rounded-xl border border-[rgba(244,245,250,0.1)] bg-[#090F20] p-4 space-y-2.5"
            >
              <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#22F3FF]">
                Bloque {sIdx + 1}: {slot.label}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {slot.options.map((opt) => {
                  const active = pickedId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setSlotChoices((prev) => ({ ...prev, [slot.id]: opt.id }));
                        if (evaluated) {
                          setEvaluated(false);
                          onCompleteChange(false);
                        }
                      }}
                      className={`text-left rounded-lg border p-3 transition-all cursor-pointer ${
                        active
                          ? 'border-[#22F3FF]/65 bg-[#152246]'
                          : 'border-[rgba(244,245,250,0.12)] bg-[#0C1328] hover:border-[rgba(244,245,250,0.28)]'
                      }`}
                    >
                      <p className="text-xs font-semibold text-[#F4F5FA]">{opt.label}</p>
                      <p className="text-xs text-[#B8C0DA] mt-1 leading-relaxed">{opt.snippet}</p>
                    </button>
                  );
                })}
              </div>
              {evaluated && pickedOpt && (
                <p
                  className={`text-xs leading-relaxed pt-1 ${
                    pickedOpt.quality === 'strong' ? 'text-emerald-300' : 'text-amber-200'
                  }`}
                >
                  <strong>
                    {pickedOpt.quality === 'strong' ? 'Elección sólida:' : 'Área de mejora:'}
                  </strong>{' '}
                  {pickedOpt.feedback}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Live assembled artifact preview */}
      <div className="rounded-xl border border-[#38BDF8]/30 bg-[#070C1B] p-4 space-y-2">
        <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#38BDF8]">
          Vista previa · {activity.outputLabel}
        </p>
        <div className="text-xs sm:text-sm text-[#E2E7F7] leading-relaxed space-y-1.5">
          {selectedOptions.map(({ slot, option }) => (
            <p key={slot.id}>
              <strong className="text-[#9BA3BE]">{slot.label}:</strong>{' '}
              {option ? (
                <span className="text-[#F4F5FA]">{option.snippet}</span>
              ) : (
                <span className="text-[#6F7A9C] italic">[Selecciona una opción arriba]</span>
              )}
            </p>
          ))}
        </div>
      </div>

      {evaluated && (
        <div
          className={`rounded-xl border p-4 space-y-2 text-xs sm:text-sm ${
            allStrong
              ? 'border-emerald-400/45 bg-emerald-500/10 text-emerald-100'
              : 'border-amber-400/45 bg-amber-500/10 text-amber-100'
          }`}
        >
          <p className="font-semibold">
            {allStrong
              ? 'Construcción robusta completada'
              : `${strongCount} de ${activity.slots.length} bloques en nivel sólido — ajusta los marcados como área de mejora`}
          </p>
          <p className="text-[#D2D7EA] leading-relaxed">{activity.strongSynthesisNote}</p>
          <ul className="list-disc pl-5 text-xs text-[#D2D7EA] space-y-1 pt-1">
            {activity.rubricCriteria.map((criterion) => (
              <li key={criterion}>{criterion}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <button
          type="button"
          disabled={!allSelected}
          onClick={handleEvaluate}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold nexus-btn-primary disabled:opacity-45 cursor-pointer"
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          Evaluar construcción
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium nexus-btn-secondary cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reiniciar piezas
        </button>
      </div>
    </div>
  );
}

function BeforeAfterEngine({
  activity,
  onCompleteChange,
}: {
  activity: BeforeAfterLabActivity;
  onCompleteChange: (done: boolean) => void;
}) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    setSelectedIds([]);
    setApplied(false);
    onCompleteChange(false);
  }, [activity.activityId, onCompleteChange]);

  const toggleId = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    if (applied) {
      setApplied(false);
      onCompleteChange(false);
    }
  };

  const essentialIds = activity.improvements.filter((i) => i.isEssential).map((i) => i.id);
  const exactEssentials =
    selectedIds.length === essentialIds.length &&
    essentialIds.every((id) => selectedIds.includes(id));

  const handleApply = () => {
    setApplied(true);
    onCompleteChange(exactEssentials);
  };

  const handleReset = () => {
    setSelectedIds([]);
    setApplied(false);
    onCompleteChange(false);
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-[#D2D7EA] leading-relaxed">{activity.instruction}</p>

      <div className="rounded-xl border border-rose-400/30 bg-[#150E1D] p-4 space-y-1.5">
        <span className="text-[11px] font-mono-tabular uppercase tracking-wider text-rose-300">
          Antes · {activity.beforeTitle}
        </span>
        <p className="text-sm text-[#F4F5FA] leading-relaxed">{activity.beforeContent}</p>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#22F3FF]">
          Selecciona solo los ajustes esenciales para transformar esta versión:
        </p>
        {activity.improvements.map((imp) => {
          const picked = selectedIds.includes(imp.id);
          return (
            <div
              key={imp.id}
              className={`rounded-xl border p-3.5 transition-colors ${
                applied
                  ? imp.isEssential === picked
                    ? 'border-emerald-400/45 bg-emerald-500/8'
                    : 'border-amber-400/45 bg-amber-500/8'
                  : picked
                    ? 'border-[#22F3FF]/55 bg-[#121D3A]'
                    : 'border-[rgba(244,245,250,0.1)] bg-[#090F20]'
              }`}
            >
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={picked}
                  onChange={() => toggleId(imp.id)}
                  className="mt-1 accent-[#22F3FF] w-4 h-4 shrink-0 cursor-pointer"
                />
                <span className="text-sm text-[#F4F5FA] leading-relaxed">{imp.label}</span>
              </label>
              {applied && (
                <p
                  className={`text-xs mt-2 pl-7 leading-relaxed ${
                    imp.isEssential ? 'text-emerald-200' : 'text-amber-200'
                  }`}
                >
                  <strong>{imp.isEssential ? 'Mejora esencial:' : 'Ajuste innecesario:'}</strong>{' '}
                  {imp.feedback}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {applied && (
        <div className="rounded-xl border border-emerald-400/40 bg-emerald-500/10 p-4 space-y-2">
          <span className="text-[11px] font-mono-tabular uppercase tracking-wider text-emerald-300">
            Después · {activity.afterTitle}
          </span>
          <p className="text-sm text-[#F4F5FA] leading-relaxed">{activity.afterContent}</p>
          <p className="text-xs text-emerald-200 pt-1 border-t border-emerald-400/20">
            <strong>Conclusión práctica:</strong> {activity.takeaway}
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <button
          type="button"
          disabled={selectedIds.length === 0}
          onClick={handleApply}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold nexus-btn-primary disabled:opacity-45 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Aplicar mejoras y comparar
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium nexus-btn-secondary cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reiniciar
        </button>
      </div>
    </div>
  );
}

function FlashcardsEngine({
  activity,
  onCompleteChange,
}: {
  activity: FlashcardsLabActivity;
  onCompleteChange: (done: boolean) => void;
}) {
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [masteredIds, setMasteredIds] = useState<string[]>([]);

  useEffect(() => {
    setCardIdx(0);
    setFlipped(false);
    setShowHint(false);
    setMasteredIds([]);
    onCompleteChange(false);
  }, [activity.activityId, onCompleteChange]);

  const currentCard = activity.cards[cardIdx] ?? activity.cards[0];
  const isMastered = currentCard ? masteredIds.includes(currentCard.id) : false;

  const toggleMastered = () => {
    if (!currentCard) return;
    setMasteredIds((prev) => {
      const next = prev.includes(currentCard.id)
        ? prev.filter((id) => id !== currentCard.id)
        : [...prev, currentCard.id];
      onCompleteChange(next.length === activity.cards.length);
      return next;
    });
  };

  const goCard = (nextIdx: number) => {
    const safe = ((nextIdx % activity.cards.length) + activity.cards.length) % activity.cards.length;
    setCardIdx(safe);
    setFlipped(false);
    setShowHint(false);
  };

  const handleReset = () => {
    setCardIdx(0);
    setFlipped(false);
    setShowHint(false);
    setMasteredIds([]);
    onCompleteChange(false);
  };

  if (!currentCard) return null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-[#D2D7EA] leading-relaxed">{activity.instruction}</p>
        <span className="font-mono-tabular text-xs px-2.5 py-1 rounded bg-[#101831] border border-[rgba(244,245,250,0.12)] text-[#22F3FF]">
          Dominadas: {masteredIds.length} / {activity.cards.length}
        </span>
      </div>

      <div
        className={`rounded-xl border p-5 sm:p-6 min-h-[190px] flex flex-col justify-between gap-4 transition-colors ${
          flipped
            ? 'border-[#22F3FF]/50 bg-[#0F1B3B]'
            : 'border-[rgba(244,245,250,0.14)] bg-[#090F20]'
        }`}
      >
        <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular">
          <span className="text-[#9BA3BE]">
            Tarjeta {cardIdx + 1} de {activity.cards.length} ·{' '}
            {flipped ? 'Respuesta explicada' : 'Pregunta de recuerdo activo'}
          </span>
          {isMastered && (
            <span className="inline-flex items-center gap-1 text-emerald-300">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Dominada
            </span>
          )}
        </div>

        <p className="text-base sm:text-lg font-medium text-[#F4F5FA] leading-relaxed">
          {flipped ? currentCard.back : currentCard.front}
        </p>

        {!flipped && showHint && (
          <p className="text-xs text-[#38BDF8] bg-[#0C1732] border border-[#38BDF8]/30 rounded-lg px-3 py-2">
            <strong>Pista:</strong> {currentCard.hint}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[rgba(244,245,250,0.08)]">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold nexus-btn-primary cursor-pointer"
            >
              {flipped ? 'Ver pregunta' : 'Revelar respuesta'}
            </button>
            {!flipped && (
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="px-3 py-2 rounded-lg text-xs font-medium nexus-btn-secondary cursor-pointer"
              >
                {showHint ? 'Ocultar pista' : 'Ver pista'}
              </button>
            )}
            {flipped && (
              <button
                type="button"
                onClick={toggleMastered}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border cursor-pointer ${
                  isMastered
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/45'
                    : 'bg-[#101831] text-[#D2D7EA] border-[rgba(244,245,250,0.16)] hover:border-emerald-400/50'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {isMastered ? 'Marcada como dominada' : 'Marcar como dominada'}
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => goCard(cardIdx - 1)}
              className="px-3 py-1.5 rounded-lg text-xs nexus-btn-secondary cursor-pointer"
            >
              Anterior
            </button>
            <button
              type="button"
              onClick={() => goCard(cardIdx + 1)}
              className="px-3 py-1.5 rounded-lg text-xs nexus-btn-secondary cursor-pointer"
            >
              Siguiente
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reiniciar tarjetas"
              className="p-1.5 rounded-lg nexus-btn-secondary cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// 3. MAIN MODULE DIDACTIC LAB COMPONENT (UNIQUE PER MODULE, SINGLE INSTANCE)
// =========================================================================

export function LessonVisualKit({ lab, accentHex }: LessonVisualKitProps) {
  const [activityDone, setActivityDone] = useState(false);
  const [checkedCriteria, setCheckedCriteria] = useState<Record<number, boolean>>({});
  const [glossaryOpen, setGlossaryOpen] = useState(false);

  // Strict state isolation whenever the module lab changes
  useEffect(() => {
    setActivityDone(false);
    setCheckedCriteria({});
    setGlossaryOpen(false);
  }, [lab.id, lab.activity.activityId]);

  const activityMeta = getActivityMeta(lab.activity.kind);
  const ActivityIcon = activityMeta.icon;
  const completedCriteriaCount = Object.values(checkedCriteria).filter(Boolean).length;

  return (
    <section
      data-module-lab-id={lab.id}
      data-activity-id={lab.activity.activityId}
      aria-label={`Laboratorio didáctico del Módulo ${lab.moduleNumber}`}
      className="rounded-2xl border border-[#22F3FF]/25 bg-gradient-to-b from-[#0D152C] via-[#0A1023] to-[#080C1B] p-5 sm:p-7 space-y-6 shadow-[0_24px_60px_-32px_rgba(0,0,0,0.9)]"
    >
      {/* Header: Unambiguous Module Identity + Formative vs Graded Distinction */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[rgba(244,245,250,0.1)]">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-tabular">
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md font-semibold bg-[#070B16] border"
              style={{ color: accentHex, borderColor: `${accentHex}55` }}
            >
              <FlaskConical className="w-3.5 h-3.5" />
              LABORATORIO EXCLUSIVO · {lab.officialAuCode} · MÓDULO {lab.moduleNumber}
            </span>
            <span className="px-2.5 py-0.5 rounded-md bg-[#131D3A] text-[#38BDF8] border border-[#38BDF8]/30">
              {lab.pedagogicalType}
            </span>
            <span className="px-2.5 py-0.5 rounded-md bg-[#11172A] text-[#B8C0DA] border border-[rgba(244,245,250,0.1)]">
              Práctica formativa (no sustituye la evaluación calificada)
            </span>
          </div>

          <h3 className="font-display font-bold text-xl sm:text-2xl text-[#F4F5FA] tracking-tight">
            {lab.moduleTitle}
          </h3>
          <p className="text-xs sm:text-sm text-[#B8C0DA] leading-relaxed max-w-3xl">
            <strong className="text-[#E2E7F7]">Enfoque didáctico:</strong> {lab.moduleFocus}
          </p>
        </div>

        {activityDone && (
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500/15 border border-emerald-400/45 text-emerald-300 text-xs font-semibold shrink-0 self-start">
            <CheckCircle2 className="w-4 h-4" />
            Práctica completada
          </div>
        )}
      </div>

      {/* 1. Explorable Visual Diagram */}
      <ExplorableVisualDiagram
        schema={lab.visualSchema}
        accentHex={accentHex}
        labId={lab.id}
      />

      {/* 2. Everyday Analogy + Guided Case Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Everyday Analogy */}
        <div className="rounded-xl border border-[rgba(244,245,250,0.11)] bg-[#0A1023] p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-wider text-[#38BDF8]">
            <Lightbulb className="w-4 h-4 shrink-0" />
            Analogía cotidiana
          </div>
          <h4 className="font-display font-semibold text-base text-[#F4F5FA]">
            {lab.analogy.title}
          </h4>
          <p className="text-xs text-[#9BA3BE]">
            <strong className="text-[#D2D7EA]">Concepto:</strong> {lab.analogy.concept} ·{' '}
            <strong className="text-[#D2D7EA]">Imagen:</strong> {lab.analogy.everydayImage}
          </p>
          <p className="text-sm text-[#D2D7EA] leading-relaxed">{lab.analogy.explanation}</p>
          <div className="rounded-lg border border-amber-400/25 bg-amber-500/8 px-3.5 py-2.5 text-xs text-amber-100 leading-relaxed">
            <strong className="text-amber-300">Límite de la analogía:</strong>{' '}
            {lab.analogy.limitNote}
          </div>
        </div>

        {/* Guided Comparison */}
        <div className="rounded-xl border border-[rgba(244,245,250,0.11)] bg-[#0A1023] p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-wider text-[#FF5C8D]">
            <Scale className="w-4 h-4 shrink-0" />
            Caso práctico comparativo
          </div>
          <h4 className="font-display font-semibold text-base text-[#F4F5FA]">
            {lab.guidedCase.title}
          </h4>
          <p className="text-xs text-[#B8C0DA] leading-relaxed">{lab.guidedCase.scenario}</p>

          <div className="grid grid-cols-1 gap-2.5">
            <div className="rounded-lg border border-rose-400/30 bg-rose-500/8 p-3 space-y-1">
              <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-rose-300">
                {lab.guidedCase.wrongLabel}
              </p>
              <p className="text-xs text-[#F4F5FA] leading-relaxed">
                {lab.guidedCase.wrongExample}
              </p>
              <p className="text-xs text-rose-200/90 leading-relaxed">
                <strong>Por qué falla:</strong> {lab.guidedCase.wrongWhy}
              </p>
            </div>

            <div className="rounded-lg border border-emerald-400/30 bg-emerald-500/8 p-3 space-y-1">
              <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-emerald-300">
                {lab.guidedCase.rightLabel}
              </p>
              <p className="text-xs text-[#F4F5FA] leading-relaxed">
                {lab.guidedCase.rightExample}
              </p>
              <p className="text-xs text-emerald-200/90 leading-relaxed">
                <strong>Por qué funciona:</strong> {lab.guidedCase.rightWhy}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bespoke Interactive Activity (1 Unique Mechanic Per Module) */}
      <div className="rounded-xl border border-[#22F3FF]/30 bg-[#070C1B] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[rgba(244,245,250,0.08)]">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono-tabular uppercase tracking-wider text-[#22F3FF]">
              <ActivityIcon className="w-3.5 h-3.5" />
              {activityMeta.label} · ID {lab.activity.activityId}
            </div>
            <h4 className="font-display font-semibold text-base sm:text-lg text-[#F4F5FA]">
              {lab.activity.title}
            </h4>
          </div>
        </div>

        {lab.activity.kind === 'classify' && (
          <ClassifyEngine activity={lab.activity} onCompleteChange={setActivityDone} />
        )}
        {lab.activity.kind === 'sequence' && (
          <SequenceEngine activity={lab.activity} onCompleteChange={setActivityDone} />
        )}
        {lab.activity.kind === 'decision_sim' && (
          <DecisionSimEngine activity={lab.activity} onCompleteChange={setActivityDone} />
        )}
        {lab.activity.kind === 'spot_error' && (
          <SpotErrorEngine activity={lab.activity} onCompleteChange={setActivityDone} />
        )}
        {lab.activity.kind === 'match_pairs' && (
          <MatchPairsEngine activity={lab.activity} onCompleteChange={setActivityDone} />
        )}
        {lab.activity.kind === 'builder' && (
          <BuilderEngine activity={lab.activity} onCompleteChange={setActivityDone} />
        )}
        {lab.activity.kind === 'before_after' && (
          <BeforeAfterEngine activity={lab.activity} onCompleteChange={setActivityDone} />
        )}
        {lab.activity.kind === 'flashcards' && (
          <FlashcardsEngine activity={lab.activity} onCompleteChange={setActivityDone} />
        )}
      </div>

      {/* 4. Visual Summary + Mini Glossary + Independent Reflection Challenge */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Visual Summary & Collapsible Glossary */}
        <div className="rounded-xl border border-[rgba(244,245,250,0.1)] bg-[#0A1023] p-5 space-y-4">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-wider text-[#22F3FF]">
              <BookOpen className="w-4 h-4" />
              Resumen visual del módulo
            </div>
            <ul className="space-y-2">
              {lab.visualSummary.map((point, idx) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D2D7EA] leading-relaxed"
                >
                  <span
                    className="font-mono-tabular text-[11px] font-bold px-1.5 py-0.5 rounded bg-[#101833] shrink-0 mt-0.5"
                    style={{ color: accentHex }}
                  >
                    {idx + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-3 border-t border-[rgba(244,245,250,0.08)]">
            <button
              type="button"
              onClick={() => setGlossaryOpen((open) => !open)}
              className="w-full flex items-center justify-between gap-2 text-xs font-mono-tabular uppercase tracking-wider text-[#38BDF8] hover:text-[#22F3FF] cursor-pointer"
            >
              <span>Glosario clave del módulo ({lab.miniGlossary.length} términos)</span>
              <span>{glossaryOpen ? 'Ocultar' : 'Desplegar'}</span>
            </button>
            {glossaryOpen && (
              <dl className="mt-3 space-y-2.5">
                {lab.miniGlossary.map((entry) => (
                  <div
                    key={entry.term}
                    className="rounded-lg bg-[#070B17] border border-[rgba(244,245,250,0.08)] p-3"
                  >
                    <dt className="text-xs font-semibold text-[#F4F5FA]">{entry.term}</dt>
                    <dd className="text-xs text-[#B8C0DA] mt-1 leading-relaxed">
                      {entry.definition}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>

        {/* Independent Reflection Challenge + Self-Evaluation Checklist */}
        <div className="rounded-xl border border-[rgba(244,245,250,0.1)] bg-[#0A1023] p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-wider text-[#38BDF8]">
              <Target className="w-4 h-4" />
              Reto de aplicación independiente
            </div>
            <span className="font-mono-tabular text-[11px] text-[#9BA3BE]">
              Autochequeo {completedCriteriaCount}/{lab.reflectionChallenge.checklist.length}
            </span>
          </div>
          <h4 className="font-display font-semibold text-base text-[#F4F5FA]">
            {lab.reflectionChallenge.title}
          </h4>
          <p className="text-xs sm:text-sm text-[#D2D7EA] leading-relaxed">
            {lab.reflectionChallenge.prompt}
          </p>
          <div className="space-y-2 pt-1">
            {lab.reflectionChallenge.checklist.map((criterion, idx) => {
              const checked = Boolean(checkedCriteria[idx]);
              return (
                <label
                  key={criterion}
                  className={`flex items-start gap-2.5 rounded-lg border px-3 py-2 text-xs cursor-pointer transition-colors ${
                    checked
                      ? 'border-emerald-400/40 bg-emerald-500/8 text-emerald-100'
                      : 'border-[rgba(244,245,250,0.09)] bg-[#070B17] text-[#B8C0DA]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      setCheckedCriteria((prev) => ({ ...prev, [idx]: !prev[idx] }))
                    }
                    className="mt-0.5 accent-emerald-400 w-3.5 h-3.5 shrink-0 cursor-pointer"
                  />
                  <span className="leading-relaxed">{criterion}</span>
                </label>
              );
            })}
          </div>
        </div>
      </div>

      {/* AULEVORA SMART LEARNING LABS: 4-level help, guided micro-editor, structured 6-part feedback & workspace save */}
      <SmartLabCompanionPanel lab={lab} accentHex={accentHex} />
    </section>
  );
}
