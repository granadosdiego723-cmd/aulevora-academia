import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Clock,
  FileText,
  Layers,
  Loader2,
  Lock,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { MarkdownArticle } from './MarkdownArticle';
import { FlashcardDeck } from './FlashcardDeck';
import { getModuleVisualDiagram } from '../data/moduleVisuals';

interface PreviewPayload {
  code: string;
  officialCode: string;
  catalogCourseId: string;
  title: string;
  school: string;
  accentHex: string;
  moduleTitle: string;
  lessonTitle: string;
  estimatedReadMinutes: number;
  previewMarkdown: string;
  isFreePreview: boolean;
  totalModules: number;
  totalLessonsInModule: number;
  priceMxn: number;
}

interface CourseFreePreviewModalProps {
  courseCode: string | null;
  catalogCourseId: string | null;
  courseTitle?: string;
  onClose: () => void;
  onStartEnrollment: (catalogCourseId: string) => void;
}

export function CourseFreePreviewModal({
  courseCode,
  catalogCourseId,
  courseTitle,
  onClose,
  onStartEnrollment,
}: CourseFreePreviewModalProps) {
  const [data, setData] = useState<PreviewPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'lesson' | 'flashcards'>('lesson');

  useEffect(() => {
    setActiveTab('lesson');
    if (!courseCode) {
      setData(null);
      setError(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);
    setData(null);

    fetch(`/api/collection/${encodeURIComponent(courseCode)}/preview`)
      .then(async (res) => {
        if (!res.ok) {
          throw new Error('No se pudo cargar la muestra gratuita de este programa.');
        }
        return (await res.json()) as PreviewPayload;
      })
      .then((payload) => {
        if (!cancelled) {
          setData(payload);
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Ocurrió un error al cargar la muestra gratuita.'
          );
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [courseCode]);

  useEffect(() => {
    if (!courseCode) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [courseCode, onClose]);

  if (!courseCode) return null;

  const targetCatalogId = catalogCourseId || data?.catalogCourseId || '';
  const accentHex = data?.accentHex || '#38BDF8';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#030610]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="free-preview-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border border-[rgba(244,245,250,0.14)] bg-[#0A0F1F] text-[#F4F5FA] shadow-[0_24px_80px_-12px_rgba(0,0,0,0.85)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top accent hairline */}
        <div
          className="h-1 w-full shrink-0"
          style={{
            background: `linear-gradient(90deg, ${accentHex} 0%, #3B82F6 60%, #EF4444 100%)`,
          }}
        />

        {/* Header */}
        <header className="px-5 sm:px-7 py-4 sm:py-5 border-b border-[rgba(244,245,250,0.09)] bg-[#0D1326] space-y-3 shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-tabular">
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md font-semibold bg-[#091224] border"
                  style={{ color: accentHex, borderColor: `${accentHex}55` }}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  MUESTRA GRATUITA · LECCIÓN 1.1 + FLASHCARDS
                </span>
                {data?.officialCode && (
                  <span className="px-2 py-0.5 rounded-md bg-[#141D38] text-[#CBD2E8] border border-[rgba(244,245,250,0.08)]">
                    {data.officialCode}
                  </span>
                )}
                {data?.estimatedReadMinutes && (
                  <span className="inline-flex items-center gap-1 text-[#9BA3BE]">
                    <Clock className="w-3.5 h-3.5" />
                    Lectura aprox. {data.estimatedReadMinutes} min
                  </span>
                )}
              </div>
              <h2
                id="free-preview-modal-title"
                className="font-display text-lg sm:text-2xl font-bold text-[#FFFFFF] leading-snug"
              >
                {data?.title || courseTitle || 'Muestra gratuita del programa'}
              </h2>
              {data?.lessonTitle && (
                <p className="text-xs sm:text-sm text-[#9BA3BE] truncate">
                  {data.lessonTitle}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar vista previa gratuita"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-[#9BA3BE] hover:text-[#FFFFFF] hover:bg-[#17203D] border border-transparent hover:border-[rgba(244,245,250,0.12)] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Preview Mode Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setActiveTab('lesson')}
              className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer border ${
                activeTab === 'lesson'
                  ? 'bg-[#1D4ED8] text-[#FFFFFF] border-[#60A5FA]/50'
                  : 'bg-[#090F1F] text-[#CBD5E1] border-[rgba(244,245,250,0.12)] hover:text-[#FFFFFF]'
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              Lección 1.1 completa
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('flashcards')}
              className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer border ${
                activeTab === 'flashcards'
                  ? 'bg-[#1D4ED8] text-[#FFFFFF] border-[#60A5FA]/50'
                  : 'bg-[#090F1F] text-[#CBD5E1] border-[rgba(244,245,250,0.12)] hover:text-[#FFFFFF]'
              }`}
            >
              <Layers className="w-4 h-4 shrink-0" />
              Demo Flashcards de Repaso Activo (3 tarjetas)
            </button>
          </div>
        </header>

        {/* Scrollable Preview Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 space-y-6">
          {activeTab === 'flashcards' ? (
            <FlashcardDeck
              courseCode={courseCode}
              accentHex={accentHex}
              demoLimit={3}
              onUnlockFullDeck={
                targetCatalogId
                  ? () => {
                      onClose();
                      onStartEnrollment(targetCatalogId);
                    }
                  : undefined
              }
            />
          ) : (
            <>
              {loading && (
                <div className="py-16 flex flex-col items-center justify-center gap-3 text-center">
                  <Loader2 className="w-7 h-7 animate-spin text-[#38BDF8]" />
                  <p className="text-sm text-[#CBD2E8]">
                    Cargando Lección 1.1 de muestra gratuita…
                  </p>
                </div>
              )}

              {error && !loading && (
                <div className="rounded-xl border border-red-400/35 bg-red-950/30 p-5 text-sm text-red-200 space-y-2">
                  <p className="font-semibold">No se pudo mostrar la vista previa</p>
                  <p className="text-xs text-red-200/85">{error}</p>
                </div>
              )}

              {data && !loading && (
                <>
                  <div className="rounded-xl border border-[#38BDF8]/25 bg-[#0D1730] px-4 py-3 text-xs sm:text-sm text-[#CBD2E8] leading-relaxed">
                    Estás leyendo un fragmento real del <strong className="text-[#FFFFFF]">Módulo 1 (Lección 1.1)</strong> tal como aparece dentro del aula digital de AULEVORA. También puedes probar arriba nuestras <strong className="text-[#FFFFFF]">Flashcards de Repaso Activo</strong>.
                  </div>

                  {(() => {
                    const m1Diagram = getModuleVisualDiagram(courseCode, '01_MODULO_1');
                    if (!m1Diagram) return null;
                    const isPhotography =
                      courseCode.toUpperCase() === 'NX-EV-101' ||
                      courseCode.toUpperCase() === 'AU-EV-101';
                    return (
                      <section className="rounded-2xl border border-[#24325C] bg-[#0B1228] p-4 sm:p-5 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <p
                              className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] font-semibold"
                              style={{ color: accentHex }}
                            >
                              Esquema visual incluido · {m1Diagram.kicker}
                            </p>
                            <h3 className="font-display text-base sm:text-lg font-bold text-[#FFFFFF] mt-0.5">
                              {m1Diagram.title}
                            </h3>
                          </div>
                          <span className="font-mono-tabular text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md border border-[#24325C] bg-[#101A36] text-[#CBD2E8]">
                            Muestra real M1
                          </span>
                        </div>

                        {isPhotography && (
                          <div className="rounded-xl border border-[#F59E0B]/30 bg-[#080F22] p-3 sm:p-4">
                            <svg
                              viewBox="0 0 560 225"
                              className="w-full h-auto max-h-56 mx-auto"
                              role="img"
                              aria-label="Diagrama visual del Triángulo de Exposición: Apertura, Obturación e ISO"
                            >
                              <polygon
                                points="280,28 110,185 450,185"
                                fill="rgba(245, 158, 11, 0.08)"
                                stroke="#F59E0B"
                                strokeWidth="2.5"
                              />
                              <circle cx="280" cy="130" r="34" fill="#0F1B3A" stroke="#38BDF8" strokeWidth="1.5" />
                              <text x="280" y="126" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
                                EXPOSICIÓN
                              </text>
                              <text x="280" y="140" textAnchor="middle" fill="#93C5FD" fontSize="9">
                                Histograma
                              </text>

                              <circle cx="280" cy="28" r="10" fill="#F59E0B" />
                              <text x="280" y="14" textAnchor="middle" fill="#FCD34D" fontSize="11" fontWeight="700">
                                APERTURA (f/1.8 – f/16) · Profundidad de campo
                              </text>

                              <circle cx="110" cy="185" r="10" fill="#38BDF8" />
                              <text x="110" y="207" textAnchor="middle" fill="#7DD3FC" fontSize="11" fontWeight="700">
                                OBTURACIÓN (1/4000 – 1 s)
                              </text>
                              <text x="110" y="220" textAnchor="middle" fill="#CBD5E1" fontSize="9.5">
                                Congelar vs. barrido
                              </text>

                              <circle cx="450" cy="185" r="10" fill="#34D399" />
                              <text x="450" y="207" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="700">
                                ISO (100 – 6400+)
                              </text>
                              <text x="450" y="220" textAnchor="middle" fill="#CBD5E1" fontSize="9.5">
                                Sensibilidad y ruido
                              </text>
                            </svg>
                          </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {m1Diagram.nodes.map((node) => (
                            <div
                              key={node.id}
                              className="rounded-xl border border-[#1E2B52] bg-[#0F1833]/80 p-3 space-y-1"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono-tabular text-[11px] font-bold text-[#FFFFFF]">
                                  {node.code} · {node.label}
                                </span>
                                {node.shortMetric && (
                                  <span
                                    className="font-mono-tabular text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#142044]"
                                    style={{ color: accentHex }}
                                  >
                                    {node.shortMetric}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-[#C4CAD4] leading-relaxed">{node.summary}</p>
                            </div>
                          ))}
                        </div>
                      </section>
                    );
                  })()}

                  <MarkdownArticle
                    markdown={data.previewMarkdown}
                    accentHex={accentHex}
                    chunkSubcards
                  />

                  {/* Paywall Continuation Banner */}
                  <div className="rounded-2xl border border-[#3B82F6]/35 bg-gradient-to-br from-[#0F1833] via-[#0C1329] to-[#151226] p-5 sm:p-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 rounded-xl bg-[#19264B] border border-[#38BDF8]/35 text-[#38BDF8] shrink-0">
                        <Lock className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#60A5FA] font-semibold">
                          Fin de la muestra gratuita · Lección 1.1
                        </p>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[#FFFFFF]">
                          Desbloquea el programa completo a tu ritmo
                        </h3>
                        <p className="text-xs sm:text-sm text-[#C4CAD4] leading-relaxed">
                          Al adquirir este programa por <strong className="text-[#FFFFFF]">${data.priceMxn} MXN</strong> (pago único, modalidad 100 % asíncrona) obtienes acceso inmediato tras validación a:
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                      <div className="rounded-xl bg-[#090E1E] border border-[rgba(244,245,250,0.09)] p-3 flex items-start gap-2.5">
                        <Sparkles className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-[#FFFFFF]">{data.totalModules} módulos + Flashcards</p>
                          <p className="text-[#9BA3BE]">Lecciones completas, actividades y mazo de Repaso Activo</p>
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#090E1E] border border-[rgba(244,245,250,0.09)] p-3 flex items-start gap-2.5">
                        <FileText className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-[#FFFFFF]">6 presentaciones PDF</p>
                          <p className="text-[#9BA3BE]">Resúmenes ejecutivos descargables por módulo</p>
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#090E1E] border border-[rgba(244,245,250,0.09)] p-3 flex items-start gap-2.5">
                        <Award className="w-4 h-4 text-[#F87171] shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-[#FFFFFF]">Evaluación y constancia</p>
                          <p className="text-[#9BA3BE]">6 evaluaciones de 10 preguntas + examen final con folio</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </>
          )}
        </div>

        {/* Sticky Footer CTA */}
        <footer className="px-5 sm:px-7 py-4 border-t border-[rgba(244,245,250,0.09)] bg-[#0D1326] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 py-2.5 rounded-xl nexus-btn-secondary text-xs sm:text-sm font-medium cursor-pointer"
          >
            Seguir explorando catálogo
          </button>

          {targetCatalogId && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartEnrollment(targetCatalogId);
              }}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl au-btn-red text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              Inscribirme al programa ($250 MXN)
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </footer>
      </div>
    </div>
  );
}
