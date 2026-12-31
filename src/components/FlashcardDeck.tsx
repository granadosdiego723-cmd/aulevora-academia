import { useCallback, useEffect, useMemo, useState, type KeyboardEvent } from 'react';
import {
  Bookmark,
  Brain,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Layers,
  Lock,
  RotateCcw,
  RotateCw,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import {
  getCourseFlashcardDeck,
  type CourseFlashcardDeck,
  type FlashcardCategory,
  type FlashcardItem,
} from '../data/flashcards';

export interface FlashcardDeckProps {
  courseCode: string;
  accentHex?: string;
  /** Optional card cap for free previews (e.g., 3 cards without registration). */
  demoLimit?: number;
  /** Optional persisted card confidence ratings loaded from Firestore. */
  initialConfidenceMap?: Record<string, CardConfidence>;
  /** Optional callback invoked whenever the student rates a card or resets the deck. */
  onConfidenceChange?: (nextMap: Record<string, CardConfidence>) => void;
  /** Optional subtle cloud sync label (e.g., 'Guardado en la nube'). */
  syncLabel?: string | null;
  /** Optional callback for the CTA shown in demo mode when more cards exist. */
  onUnlockFullDeck?: () => void;
  /** Optional callback to jump straight into the final evaluation after review. */
  onGoToEvaluation?: () => void;
}

export type CardConfidence = 'mastered' | 'review';

const CATEGORY_STYLES: Record<FlashcardCategory, string> = {
  'Escenario real': 'bg-[#2563EB]/20 text-[#93C5FD] border-[#3B82F6]/35',
  'Error común': 'bg-[#DC2626]/20 text-[#FCA5A5] border-[#EF4444]/35',
  'Decisión técnica': 'bg-emerald-500/15 text-[#6EE7B7] border-emerald-400/35',
  'Concepto clave': 'bg-[#7653D6]/20 text-[#D8B4FE] border-[#A78BFA]/35',
};

function shuffleCards(cards: FlashcardItem[]): FlashcardItem[] {
  const next = [...cards];
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

export function FlashcardDeck({
  courseCode,
  accentHex = '#3B82F6',
  demoLimit,
  initialConfidenceMap,
  onConfidenceChange,
  syncLabel,
  onUnlockFullDeck,
  onGoToEvaluation,
}: FlashcardDeckProps) {
  const deck: CourseFlashcardDeck | null = useMemo(
    () => getCourseFlashcardDeck(courseCode),
    [courseCode]
  );

  const sourceCards = useMemo(() => {
    if (!deck) return [];
    return demoLimit && demoLimit > 0 ? deck.cards.slice(0, demoLimit) : deck.cards;
  }, [deck, demoLimit]);

  const [orderedCards, setOrderedCards] = useState<FlashcardItem[]>(sourceCards);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [confidenceMap, setConfidenceMap] = useState<Record<string, CardConfidence>>(
    () => initialConfidenceMap ?? {}
  );
  const [reviewOnlyMode, setReviewOnlyMode] = useState(false);
  const [pedagogyOpen, setPedagogyOpen] = useState(false);
  const [shuffleCount, setShuffleCount] = useState(0);

  // Sync deck order when switching courses or demoLimit
  useEffect(() => {
    setOrderedCards(sourceCards);
    setCurrentIdx(0);
    setIsFlipped(false);
    setConfidenceMap(initialConfidenceMap ?? {});
    setReviewOnlyMode(false);
    setShuffleCount(0);
  }, [sourceCards]);

  // Hydrate persisted confidence ratings once loaded asynchronously from Firestore
  const initialConfidenceKey = useMemo(
    () =>
      initialConfidenceMap
        ? Object.entries(initialConfidenceMap)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([k, v]) => `${k}:${v}`)
            .join('|')
        : '',
    [initialConfidenceMap]
  );

  useEffect(() => {
    if (initialConfidenceMap) {
      setConfidenceMap(initialConfidenceMap);
    }
  }, [initialConfidenceKey]);

  const visibleCards = useMemo(() => {
    if (!reviewOnlyMode) return orderedCards;
    const flagged = orderedCards.filter((card) => confidenceMap[card.id] === 'review');
    return flagged.length > 0 ? flagged : orderedCards;
  }, [orderedCards, reviewOnlyMode, confidenceMap]);

  const safeIdx = visibleCards.length > 0 ? Math.min(currentIdx, visibleCards.length - 1) : 0;
  const activeCard = visibleCards[safeIdx] ?? null;

  const masteredCount = useMemo(
    () => sourceCards.filter((c) => confidenceMap[c.id] === 'mastered').length,
    [sourceCards, confidenceMap]
  );
  const reviewCount = useMemo(
    () => sourceCards.filter((c) => confidenceMap[c.id] === 'review').length,
    [sourceCards, confidenceMap]
  );

  // Automatically exit review-only filter if user clears all flagged cards
  useEffect(() => {
    if (reviewOnlyMode && reviewCount === 0) {
      setReviewOnlyMode(false);
    }
  }, [reviewOnlyMode, reviewCount]);

  const handleFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
  }, []);

  const handlePrev = useCallback(() => {
    setIsFlipped(false);
    setCurrentIdx((idx) => Math.max(0, idx - 1));
  }, []);

  const handleNext = useCallback(() => {
    setIsFlipped(false);
    setCurrentIdx((idx) => Math.min(visibleCards.length - 1, idx + 1));
  }, [visibleCards.length]);

  const handleShuffle = useCallback(() => {
    setOrderedCards((prev) => shuffleCards(prev));
    setCurrentIdx(0);
    setIsFlipped(false);
    setShuffleCount((n) => n + 1);
  }, []);

  const handleReset = useCallback(() => {
    setOrderedCards(sourceCards);
    setCurrentIdx(0);
    setIsFlipped(false);
    setConfidenceMap({});
    setReviewOnlyMode(false);
    setShuffleCount(0);
    onConfidenceChange?.({});
  }, [sourceCards, onConfidenceChange]);

  const handleRateCard = useCallback(
    (rating: CardConfidence) => {
      if (!activeCard) return;
      const nextMap: Record<string, CardConfidence> = {
        ...confidenceMap,
        [activeCard.id]: rating,
      };
      setConfidenceMap(nextMap);
      onConfidenceChange?.(nextMap);
      if (safeIdx < visibleCards.length - 1) {
        setIsFlipped(false);
        setCurrentIdx((idx) => Math.min(visibleCards.length - 1, idx + 1));
      }
    },
    [activeCard, confidenceMap, onConfidenceChange, safeIdx, visibleCards.length]
  );

  const handleCardKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      handleFlip();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  if (!deck || !activeCard) {
    return (
      <div className="rounded-2xl border border-[#243049] bg-[#0B1226] p-6 text-sm text-[#C4CAD4]">
        No hay tarjetas de repaso activo disponibles para este programa en este momento.
      </div>
    );
  }

  const totalFullCount = deck.cards.length;
  const isDemoMode = Boolean(demoLimit && demoLimit > 0 && demoLimit < totalFullCount);
  const progressPercent = Math.round(((safeIdx + 1) / visibleCards.length) * 100);
  const currentStatus = confidenceMap[activeCard.id];
  const allMastered = masteredCount === sourceCards.length && sourceCards.length > 0;

  return (
    <section
      aria-label={deck.deckTitle}
      className="rounded-2xl border border-[rgba(244,245,250,0.12)] bg-[#0A1021] overflow-hidden shadow-[0_20px_50px_-28px_rgba(0,0,0,0.9)]"
    >
      {/* Top hairline accent */}
      <div
        aria-hidden="true"
        className="h-1 w-full"
        style={{
          background: `linear-gradient(90deg, ${accentHex} 0%, #3B82F6 55%, #EF4444 100%)`,
        }}
      />

      <div className="p-4 sm:p-6 lg:p-7 space-y-5">
        {/* Header + Pedagogical Basis */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-mono-tabular">
                <span className="inline-flex items-center gap-1.5 text-[#60A5FA] font-semibold uppercase tracking-wider">
                  <Brain className="w-3.5 h-3.5" />
                  Flashcards de Repaso Activo
                </span>
                <span className="text-[#4B5578]" aria-hidden="true">·</span>
                <span className="text-[#CBD2E8]">{deck.officialCode}</span>
                {isDemoMode && (
                  <>
                    <span className="text-[#4B5578]" aria-hidden="true">·</span>
                    <span className="text-emerald-300 font-semibold">
                      Muestra gratuita ({sourceCards.length} de {totalFullCount} tarjetas)
                    </span>
                  </>
                )}
              </div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#FFFFFF] leading-snug">
                {deck.deckTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#C4CAD4] leading-relaxed max-w-3xl">
                {deck.deckSubtitle}
              </p>
            </div>

            {/* Mastery Stats Summary */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular shrink-0">
              {!isDemoMode && syncLabel && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#0F1A36] border border-[#3B82F6]/30 text-[#93C5FD]">
                  {syncLabel}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-500/12 border border-emerald-400/30 text-emerald-300">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Dominadas: {masteredCount}/{sourceCards.length}
              </span>
              {reviewCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setReviewOnlyMode((prev) => !prev);
                    setCurrentIdx(0);
                    setIsFlipped(false);
                  }}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer min-h-[36px] ${
                    reviewOnlyMode
                      ? 'bg-amber-500/25 border-amber-400/60 text-amber-200 font-semibold'
                      : 'bg-amber-500/10 border-amber-400/30 text-amber-300 hover:bg-amber-500/20'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  {reviewOnlyMode ? 'Viendo repaso' : `Por repasar: ${reviewCount}`}
                </button>
              )}
            </div>
          </div>

          {/* Discrete 2-line pedagogical accordion (Retrieval Practice) */}
          <div className="rounded-xl border border-[#243049] bg-[#0D1429]/90 overflow-hidden">
            <button
              type="button"
              onClick={() => setPedagogyOpen((prev) => !prev)}
              aria-expanded={pedagogyOpen}
              className="w-full px-3.5 py-2.5 min-h-[44px] flex items-center justify-between gap-3 text-left text-xs text-[#CBD2E8] hover:text-[#FFFFFF] hover:bg-white/[0.02] transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 font-medium">
                <Sparkles className="w-3.5 h-3.5 text-[#60A5FA] shrink-0" />
                <span>
                  Fundamento pedagógico: <strong className="text-[#FFFFFF]">Práctica de Recuperación</strong> (Roediger y Karpicke)
                </span>
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#9BA3BE] shrink-0 transition-transform duration-200 ${
                  pedagogyOpen ? 'rotate-180 text-[#60A5FA]' : ''
                }`}
              />
            </button>
            {pedagogyOpen && (
              <p className="px-3.5 pb-3 pt-1 border-t border-[#243049]/80 text-xs text-[#C4CAD4] leading-relaxed">
                Estas flashcards entrenan la <strong className="text-[#FFFFFF]">Práctica de Recuperación (Retrieval Practice / Efecto de Prueba de Roediger y Karpicke, 2006)</strong>: intentar evocar la respuesta antes de voltear la tarjeta fortalece la memoria a largo plazo mucho más que releer apuntes, preparándote para la evaluación final.
              </p>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tabular">
            <span className="text-[#FFFFFF] font-semibold">
              Tarjeta {safeIdx + 1} de {visibleCards.length}
              {reviewOnlyMode ? ' (Filtro: Repasar después)' : ''}
            </span>
            <span className="text-[#9BA3BE]">
              Clic o <kbd className="px-1.5 py-0.5 rounded bg-[#141E38] border border-[#2A3856] text-[#E2E8F0]">Espacio</kbd> / <kbd className="px-1.5 py-0.5 rounded bg-[#141E38] border border-[#2A3856] text-[#E2E8F0]">Enter</kbd> para voltear
            </span>
          </div>
          <div
            className="h-2 w-full rounded-full bg-[#131B33] overflow-hidden"
            role="progressbar"
            aria-valuenow={safeIdx + 1}
            aria-valuemin={1}
            aria-valuemax={visibleCards.length}
            aria-label={`Progreso del mazo: tarjeta ${safeIdx + 1} de ${visibleCards.length}`}
          >
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${progressPercent}%`,
                background: `linear-gradient(90deg, ${accentHex} 0%, #3B82F6 60%, #34D399 100%)`,
              }}
            />
          </div>
        </div>

        {/* Interactive 3D Flip Card */}
        <div className="au-flashcard-scene">
          <div
            role="button"
            tabIndex={0}
            aria-pressed={isFlipped}
            aria-label={
              isFlipped
                ? `Reverso de la tarjeta ${safeIdx + 1}: ${activeCard.back}. Presiona Espacio o Enter para volver a la pregunta.`
                : `Pregunta de la tarjeta ${safeIdx + 1}: ${activeCard.front}. Presiona Espacio o Enter para voltear.`
            }
            onClick={handleFlip}
            onKeyDown={handleCardKeyDown}
            className={`au-flashcard-inner cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-[#60A5FA] focus-visible:outline-offset-2 ${
              isFlipped ? 'au-flashcard-flipped' : ''
            }`}
          >
            {/* FRONT FACE — QUESTION / SCENARIO */}
            <div className="au-flashcard-face au-flashcard-front rounded-2xl border border-[#2A3B61] bg-gradient-to-br from-[#131C35] via-[#0F172C] to-[#0B1122] p-5 sm:p-7 flex flex-col justify-between gap-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-tabular">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`px-2.5 py-1 rounded-md border font-semibold ${CATEGORY_STYLES[activeCard.category]}`}
                  >
                    {activeCard.category}
                  </span>
                  <span className="px-2 py-1 rounded-md bg-[#0A1021] border border-[#243049] text-[#93C5FD]">
                    {activeCard.moduleRef}
                  </span>
                  {currentStatus && (
                    <span
                      className={`px-2 py-1 rounded-md border font-semibold ${
                        currentStatus === 'mastered'
                          ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                          : 'bg-amber-500/15 border-amber-400/40 text-amber-300'
                      }`}
                    >
                      {currentStatus === 'mastered' ? 'Dominada' : 'Repasar después'}
                    </span>
                  )}
                </div>
                <span className="text-[#9BA3BE] uppercase tracking-wider">Pregunta · Frente</span>
              </div>

              <div className="my-auto py-3 space-y-3">
                <p className="font-display text-lg sm:text-xl lg:text-[1.35rem] font-bold text-[#FFFFFF] leading-snug">
                  {activeCard.front}
                </p>
                <p className="text-xs text-[#9BA3BE]">
                  Tómate 5 segundos para formular tu respuesta mentalmente antes de voltear.
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/10 text-xs text-[#93C5FD]">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <RotateCw className="w-3.5 h-3.5" />
                  Toca la tarjeta para ver la respuesta
                </span>
                {shuffleCount > 0 && (
                  <span className="font-mono-tabular text-[11px] text-[#9BA3BE]">
                    Orden mezclado
                  </span>
                )}
              </div>
            </div>

            {/* BACK FACE — APPLIED ANSWER & RULE OF THUMB */}
            <div className="au-flashcard-face au-flashcard-back rounded-2xl border border-[#3B82F6]/55 bg-gradient-to-br from-[#10203E] via-[#0D1932] to-[#0B1326] p-5 sm:p-7 flex flex-col justify-between gap-5 shadow-[inset_0_1px_0_rgba(96,165,250,0.2)]">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-tabular">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 font-semibold">
                    Respuesta aplicada
                  </span>
                  <span className="px-2 py-1 rounded-md bg-[#0A1021] border border-[#243049] text-[#93C5FD]">
                    {activeCard.moduleRef}
                  </span>
                </div>
                <span className="text-[#93C5FD] uppercase tracking-wider">Reverso</span>
              </div>

              <div className="my-auto py-2 space-y-4">
                <p className="text-sm sm:text-base text-[#F5F7FA] leading-relaxed font-medium">
                  {activeCard.back}
                </p>
                <div className="rounded-xl border border-[#3B82F6]/35 bg-[#091224]/90 px-4 py-3 text-xs sm:text-sm text-[#CBD2E8]">
                  <span className="font-mono-tabular text-[10px] uppercase tracking-wider text-[#60A5FA] font-semibold block mb-1">
                    Regla práctica para recordar
                  </span>
                  <span className="text-[#FFFFFF] font-medium">{activeCard.takeaway}</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/10 text-xs text-[#9BA3BE]">
                <span className="inline-flex items-center gap-1.5 text-[#93C5FD] font-medium">
                  <RotateCw className="w-3.5 h-3.5" />
                  Toca para volver a la pregunta
                </span>
                <span>Autoevalúa tu dominio abajo</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Self-Assessment Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => handleRateCard('mastered')}
            className={`min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 border transition-all cursor-pointer ${
              currentStatus === 'mastered'
                ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                : 'bg-emerald-500/12 hover:bg-emerald-500/22 border-emerald-400/35 text-emerald-300'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            La dominé
          </button>
          <button
            type="button"
            onClick={() => handleRateCard('review')}
            className={`min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 border transition-all cursor-pointer ${
              currentStatus === 'review'
                ? 'bg-amber-500/25 border-amber-400 text-amber-200'
                : 'bg-amber-500/12 hover:bg-amber-500/22 border-amber-400/35 text-amber-300'
            }`}
          >
            <Bookmark className="w-4 h-4 shrink-0" />
            Repasar después
          </button>
        </div>

        {/* Main Navigation & Deck Controls (all >= 44px touch targets) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-2 border-t border-[#1E2942]">
          <div className="grid grid-cols-2 sm:flex items-center gap-2">
            <button
              type="button"
              onClick={handleFlip}
              className="col-span-2 sm:col-span-1 sm:order-2 min-h-[44px] px-4 py-2.5 rounded-xl nexus-btn-primary text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <RotateCw className="w-4 h-4 shrink-0" />
              <span>Voltear tarjeta</span>
            </button>

            <button
              type="button"
              onClick={handlePrev}
              disabled={safeIdx === 0}
              className="sm:order-1 min-h-[44px] px-3.5 py-2.5 rounded-xl nexus-btn-secondary text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4 shrink-0" />
              <span>Anterior</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={safeIdx >= visibleCards.length - 1}
              className="sm:order-3 min-h-[44px] px-3.5 py-2.5 rounded-xl nexus-btn-secondary text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
            >
              <span>Siguiente</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:flex items-center gap-2">
            <button
              type="button"
              onClick={handleShuffle}
              className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#0F172C] hover:bg-[#192545] text-[#CBD2E8] hover:text-[#FFFFFF] border border-[#243049] hover:border-[#60A5FA]/50 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5 shrink-0" />
              <span>Mezclar</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#0F172C] hover:bg-[#192545] text-[#CBD2E8] hover:text-[#FFFFFF] border border-[#243049] hover:border-[#60A5FA]/50 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" />
              <span>Reiniciar mazo</span>
            </button>
          </div>
        </div>

        {/* Completion Banner (Full Course Mode) */}
        {!isDemoMode && allMastered && (
          <div className="rounded-xl border border-emerald-400/40 bg-emerald-500/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-xs font-mono-tabular uppercase tracking-wider text-emerald-300 font-semibold">
                Mazo dominado al 100 %
              </p>
              <p className="text-xs sm:text-sm text-[#F5F7FA]">
                Completaste el repaso activo de todas las tarjetas de <strong>{deck.officialCode}</strong>. Ya estás listo para presentar tu evaluación final.
              </p>
            </div>
            {onGoToEvaluation && (
              <button
                type="button"
                onClick={onGoToEvaluation}
                className="min-h-[44px] px-4 py-2.5 rounded-xl au-btn-red text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                Ir a Evaluación final
              </button>
            )}
          </div>
        )}

        {/* Demo Mode Upgrade Notice */}
        {isDemoMode && (
          <div className="rounded-xl border border-[#3B82F6]/35 bg-[#0D162E] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <Lock className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
              <p className="text-xs text-[#CBD2E8] leading-relaxed">
                Estás probando <strong className="text-[#FFFFFF]">{sourceCards.length} de {totalFullCount} flashcards</strong> de repaso activo de <strong>{deck.officialCode}</strong>. Al inscribirte desbloqueas el mazo completo, los 6 módulos y la evaluación certificable.
              </p>
            </div>
            {onUnlockFullDeck && (
              <button
                type="button"
                onClick={onUnlockFullDeck}
                className="min-h-[44px] px-4 py-2.5 rounded-xl nexus-btn-primary text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5" />
                Desbloquear {totalFullCount} tarjetas
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
