import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Brain,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Wrench,
} from 'lucide-react';

export type FeedbackTone = 'optimal' | 'good' | 'improve';

export interface LabFeedbackItem {
  tone: FeedbackTone;
  title: string;
  explanation: string;
}

export interface InteractiveLabShellProps {
  courseCode: string;
  labTitle: string;
  subtitle: string;
  instructions: string;
  pedagogicalPrinciple: string;
  pedagogicalExplanation: string;
  skillTrained: string;
  accentHex?: string;
  score?: number;
  scoreLabel?: string;
  copyButtonLabel?: string;
  outputTitle?: string;
  outputText?: string;
  feedbackItems: LabFeedbackItem[];
  onReset: () => void;
  children: ReactNode;
}

const TONE_STYLES: Record<
  FeedbackTone,
  { border: string; bg: string; dot: string; label: string; text: string }
> = {
  optimal: {
    border: 'border-emerald-400/35',
    bg: 'bg-emerald-500/10',
    dot: 'bg-emerald-400',
    label: 'Óptimo',
    text: 'text-emerald-200',
  },
  good: {
    border: 'border-sky-400/35',
    bg: 'bg-sky-500/10',
    dot: 'bg-sky-400',
    label: 'En camino',
    text: 'text-sky-200',
  },
  improve: {
    border: 'border-amber-400/35',
    bg: 'bg-amber-500/10',
    dot: 'bg-amber-400',
    label: 'Ajustable',
    text: 'text-amber-200',
  },
};

export function InteractiveLabShell({
  courseCode,
  labTitle,
  subtitle,
  instructions,
  pedagogicalPrinciple,
  pedagogicalExplanation,
  skillTrained,
  accentHex = '#00E5FF',
  score,
  scoreLabel = 'Calidad del ejercicio',
  copyButtonLabel = 'Copiar resultado',
  outputTitle = 'Resultado generado en vivo',
  outputText,
  feedbackItems,
  onReset,
  children,
}: InteractiveLabShellProps) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);
  const [foundationOpen, setFoundationOpen] = useState(true);
  const copyFeedbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyFeedbackTimerRef.current !== null) {
        window.clearTimeout(copyFeedbackTimerRef.current);
      }
    };
  }, []);

  const showCopyFeedback = (success: boolean) => {
    if (copyFeedbackTimerRef.current !== null) {
      window.clearTimeout(copyFeedbackTimerRef.current);
    }
    setCopied(success);
    setCopyError(
      success
        ? null
        : 'No se pudo copiar automáticamente. Selecciona el texto del resultado y cópialo manualmente.'
    );
    copyFeedbackTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      setCopyError(null);
      copyFeedbackTimerRef.current = null;
    }, 3200);
  };

  const tryLegacyClipboardCopy = (text: string): boolean => {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.readOnly = true;
    textarea.setAttribute('aria-hidden', 'true');
    textarea.tabIndex = -1;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '0';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    try {
      textarea.focus();
      textarea.select();
      textarea.setSelectionRange(0, textarea.value.length);
      return document.execCommand('copy') === true;
    } catch {
      return false;
    } finally {
      document.body.removeChild(textarea);
    }
  };

  const handleCopy = async () => {
    const textToCopy = outputText?.trim();
    if (!textToCopy) return;

    let copiedSuccessfully = false;
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(textToCopy);
        copiedSuccessfully = true;
      }
    } catch {
      // Continue with the legacy selection/execCommand fallback below.
    }

    if (!copiedSuccessfully && typeof document !== 'undefined') {
      copiedSuccessfully = tryLegacyClipboardCopy(textToCopy);
    }
    showCopyFeedback(copiedSuccessfully);
  };

  const scoreTone =
    score === undefined
      ? null
      : score >= 80
      ? '#34D399'
      : score >= 55
      ? '#38BDF8'
      : '#FBBF24';

  return (
    <section
      aria-label={`Laboratorio interactivo: ${labTitle}`}
      className="rounded-2xl border border-[rgba(244,245,250,0.12)] bg-[#0A0F1F]/95 shadow-[0_24px_80px_-30px_rgba(0,0,0,0.75)] overflow-hidden"
    >
      {/* Top accent strip */}
      <div
        className="h-1 w-full"
        style={{
          background: `linear-gradient(90deg, ${accentHex}, rgba(200,61,255,0.65), rgba(0,229,255,0.2))`,
        }}
      />

      {/* Header */}
      <div className="p-5 sm:p-7 border-b border-[rgba(244,245,250,0.08)] space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-tabular uppercase tracking-[0.14em]">
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#121933] border border-[rgba(244,245,250,0.14)]"
                style={{ color: accentHex }}
              >
                <Wrench className="w-3.5 h-3.5" />
                Laboratorio Interactivo · {courseCode}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#121933]/70 border border-[rgba(244,245,250,0.08)] text-[#CBD2E8]">
                <Sparkles className="w-3 h-3" />
                Actualizado 2026
              </span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F4F5FA] leading-snug">
              {labTitle}
            </h2>
            <p className="text-sm text-[#CBD2E8] max-w-3xl leading-relaxed">{subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {outputText !== undefined && (
              <>
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  disabled={!outputText.trim()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#162140] hover:bg-[#1D2B54] text-[#F4F5FA] border border-[rgba(244,245,250,0.16)] transition-colors cursor-pointer disabled:opacity-50"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ¡Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      {copyButtonLabel}
                    </>
                  )}
                </button>
                <span className="sr-only" role="status" aria-live="polite">
                  {copied ? 'Resultado copiado.' : copyError ?? ''}
                </span>
              </>
            )}
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-transparent hover:bg-[#141A33] text-[#CBD2E8] hover:text-[#F4F5FA] border border-[rgba(244,245,250,0.14)] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reiniciar práctica
            </button>
          </div>
        </div>

        {/* Brief instructions + collapsible Pedagogical Foundation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 pt-1">
          <div className="lg:col-span-6 rounded-xl bg-[#0D1429] border border-[rgba(244,245,250,0.08)] px-4 py-3 flex items-start gap-2.5">
            <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" />
            <p className="text-xs sm:text-sm text-[#CBD2E8] leading-relaxed">
              <strong className="text-[#F4F5FA]">Cómo practicar:</strong> {instructions}
            </p>
          </div>

          <div className="lg:col-span-6 rounded-xl bg-[#0E1630] border border-[#60A5FA]/25 overflow-hidden">
            <button
              type="button"
              onClick={() => setFoundationOpen((prev) => !prev)}
              aria-expanded={foundationOpen}
              className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-[#152042]/70 transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#F4F5FA]">
                <Brain className="w-4 h-4 text-[#60A5FA]" />
                Fundamento pedagógico ·{' '}
                <span className="font-normal text-[#93C5FD]">{pedagogicalPrinciple}</span>
              </span>
              {foundationOpen ? (
                <ChevronUp className="w-4 h-4 text-[#9BA3BE] shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#9BA3BE] shrink-0" />
              )}
            </button>
            {foundationOpen && (
              <div className="px-4 pb-3 pt-0.5 text-xs text-[#CBD2E8] leading-relaxed space-y-1 border-t border-[rgba(244,245,250,0.06)]">
                <p>
                  <strong className="text-[#F4F5FA]">Habilidad entrenada:</strong> {skillTrained}
                </p>
                <p>{pedagogicalExplanation}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main interactive workspace */}
      <div className="p-5 sm:p-7 space-y-6">
        {children}

        {/* Optional live output box */}
        {outputText !== undefined && (
          <div className="rounded-xl border border-[rgba(244,245,250,0.12)] bg-[#060913] overflow-hidden">
            <div className="px-4 py-2.5 bg-[#0D1326] border-b border-[rgba(244,245,250,0.08)] flex items-center justify-between gap-3">
              <span className="text-xs font-mono-tabular uppercase tracking-wider text-[#93C5FD]">
                {outputTitle}
              </span>
              <span className="text-[11px] font-mono-tabular text-[#9BA3BE]">
                {outputText.trim().length} caracteres
              </span>
            </div>
            <pre className="p-4 text-xs sm:text-sm font-mono text-[#E8ECFA] whitespace-pre-wrap break-words leading-relaxed max-h-72 overflow-y-auto">
              {outputText || 'Configura los controles superiores para generar el resultado en vivo.'}
            </pre>
          </div>
        )}

        {/* Real-time Feedback Panel */}
        <div className="rounded-xl border border-[rgba(244,245,250,0.1)] bg-[#0C1225] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-mono-tabular uppercase tracking-[0.14em] text-[#9BA3BE]">
                Retroalimentación en tiempo real
              </p>
              <p className="text-xs text-[#CBD2E8] mt-0.5">
                Cada cambio actualiza automáticamente este diagnóstico explicado.
              </p>
            </div>
            {score !== undefined && scoreTone && (
              <div className="flex items-center gap-3 min-w-[170px]">
                <div className="flex-1 h-2 rounded-full bg-[#1B2340] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.max(0, Math.min(100, Math.round(score)))}%`,
                      backgroundColor: scoreTone,
                    }}
                  />
                </div>
                <span
                  className="text-sm font-mono-tabular font-bold"
                  style={{ color: scoreTone }}
                  aria-label={`${scoreLabel}: ${Math.round(score)} de 100`}
                >
                  {Math.round(score)}/100
                </span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {feedbackItems.map((item, idx) => {
              const st = TONE_STYLES[item.tone];
              return (
                <div
                  key={`${item.title}-${idx}`}
                  className={`rounded-lg border ${st.border} ${st.bg} p-3.5 space-y-1`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full shrink-0 ${st.dot}`} />
                    <span className={`text-[11px] font-mono-tabular uppercase ${st.text}`}>
                      {st.label}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-[#F4F5FA] leading-snug">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#CBD2E8] leading-relaxed">{item.explanation}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
