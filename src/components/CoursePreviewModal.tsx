import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Award,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Layers,
  Lock,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import type { Course } from '../types/academy';
import { SCHOOLS } from '../data/academyData';
import { getPedagogicalKit } from '../data/pedagogicalVisuals';
import { FlashcardDeck } from './FlashcardDeck';
import { getCourseFlashcardDeck } from '../data/flashcards';

interface CoursePreviewModalProps {
  course: Course | null;
  onClose: () => void;
  onEnroll: (courseId: string) => void;
  onViewFullDetail: (courseId: string) => void;
}

type PreviewTab = 'syllabus' | 'sample' | 'flashcards';

export function CoursePreviewModal({
  course,
  onClose,
  onEnroll,
  onViewFullDetail,
}: CoursePreviewModalProps) {
  const [activeTab, setActiveTab] = useState<PreviewTab>('syllabus');
  const [openModuleIdx, setOpenModuleIdx] = useState<number>(0);

  useEffect(() => {
    if (!course) return;
    setActiveTab('syllabus');
    setOpenModuleIdx(0);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [course, onClose]);

  if (!course) return null;

  const school = SCHOOLS.find((s) => s.id === course.schoolId);
  const collectionCode = course.code.replace(/^AU-/, 'NX-');
  const kit = getPedagogicalKit(course.code);
  const flashcardDeck = getCourseFlashcardDeck(collectionCode);

  const modalContent = (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-5 bg-[#03060E]/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-preview-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-5xl max-h-[92vh] rounded-2xl border border-[rgba(244,245,250,0.14)] bg-[#080D1C] shadow-[0_32px_100px_-20px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden">
        {/* Top bar */}
        <div className="px-5 sm:px-7 py-4 border-b border-[rgba(244,245,250,0.09)] bg-[#0B1226] flex items-start justify-between gap-4 shrink-0">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-tabular">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/35 font-semibold">
                Vista previa gratuita · Sin registro
              </span>
              <span className="px-2 py-0.5 rounded-md bg-[#182242] text-[#93C5FD] border border-[#3B82F6]/30 font-semibold">
                {course.code}
              </span>
              <span className="text-[#9BA3BE] hidden sm:inline">
                {school?.shortName || 'AULEVORA'}
              </span>
            </div>
            <h2
              id="course-preview-title"
              className="font-display text-lg sm:text-2xl font-bold text-[#F4F5FA] leading-snug"
            >
              {course.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar vista previa"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-[#131C36] hover:bg-[#1E2B52] text-[#CBD2E8] hover:text-white border border-[rgba(244,245,250,0.12)] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 space-y-6">
          {/* Executive Summary */}
          <div className="space-y-4">
            <p className="text-sm sm:text-[15px] text-[#CBD2E8] leading-relaxed">
              {course.description || course.summary}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { icon: Clock, label: 'Duración', value: `${course.totalHours} horas` },
                { icon: Layers, label: 'Módulos', value: `${course.modules.length} módulos` },
                { icon: Brain, label: 'Repaso activo', value: `${flashcardDeck?.cards.length ?? 9} flashcards` },
                { icon: Award, label: 'Constancia', value: 'PDF verificable' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl bg-[#0D1429] border border-[rgba(244,245,250,0.09)] px-3.5 py-2.5 flex items-center gap-2.5"
                >
                  <stat.icon className="w-4 h-4 text-[#60A5FA] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] font-mono-tabular uppercase text-[#9BA3BE]">
                      {stat.label}
                    </p>
                    <p className="text-xs font-semibold text-[#F4F5FA] truncate">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Preview Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-[rgba(244,245,250,0.09)] pb-3">
            {[
              { id: 'syllabus' as PreviewTab, label: 'Temario completo', icon: Layers },
              { id: 'sample' as PreviewTab, label: 'Muestra Módulo 1', icon: BookOpen },
              { id: 'flashcards' as PreviewTab, label: 'Demo Flashcards de Repaso Activo', icon: Brain },
            ].map((t) => {
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer border ${
                    active
                      ? 'bg-[#2563EB] text-white border-[#60A5FA]/60'
                      : 'bg-[#0D1429] text-[#CBD2E8] border-[rgba(244,245,250,0.1)] hover:text-white hover:bg-[#141E3B]'
                  }`}
                >
                  <t.icon className="w-3.5 h-3.5 shrink-0" />
                  {t.label}
                </button>
              );
            })}
          </div>

          {/* Tab 1: Accordion Syllabus */}
          {activeTab === 'syllabus' && (
            <div className="space-y-2.5">
              {course.modules.map((mod, idx) => {
                const isFreeSample = idx === 0;
                const isOpen = openModuleIdx === idx;
                return (
                  <div
                    key={`${course.id}-prev-m${idx}`}
                    className={`rounded-xl border transition-colors overflow-hidden ${
                      isFreeSample
                        ? 'border-emerald-400/35 bg-[#0C1826]'
                        : 'border-[rgba(244,245,250,0.09)] bg-[#0C1326]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenModuleIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full min-h-[44px] px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-white/[0.02]"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono-tabular uppercase">
                          <span className="text-[#93C5FD]">Módulo {idx + 1}</span>
                          {isFreeSample ? (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/35 font-semibold">
                              Gratis / Vista previa
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#19213D] text-[#9BA3BE]">
                              <Lock className="w-2.5 h-2.5" />
                              Exclusivo alumnos
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-semibold text-[#F4F5FA] leading-snug">
                          {mod.title}
                        </p>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#9BA3BE] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#9BA3BE] shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-4 pb-4 pt-1 border-t border-[rgba(244,245,250,0.06)] space-y-2.5">
                        <ul className="space-y-1.5 text-xs text-[#CBD2E8]">
                          {(mod.topics || []).map((topic) => (
                            <li key={topic} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#60A5FA] shrink-0 mt-0.5" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                        {isFreeSample && (
                          <div className="flex flex-wrap items-center gap-3 pt-1">
                            <button
                              type="button"
                              onClick={() => setActiveTab('sample')}
                              className="min-h-[36px] inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 hover:text-emerald-200 cursor-pointer"
                            >
                              <Play className="w-3.5 h-3.5" />
                              Abrir muestra real del Módulo 1
                            </button>
                            <button
                              type="button"
                              onClick={() => setActiveTab('flashcards')}
                              className="min-h-[36px] inline-flex items-center gap-1.5 text-xs font-semibold text-[#93C5FD] hover:text-white cursor-pointer"
                            >
                              <Sparkles className="w-3.5 h-3.5" />
                              Probar 3 flashcards gratis
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Tab 2: Real Sample of Module 1 */}
          {activeTab === 'sample' && (
            <div className="space-y-4">
              <div className="rounded-xl bg-[#0D162E] border border-[#3B82F6]/30 p-5 space-y-3">
                <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#60A5FA]">
                  Muestra abierta · Módulo 1: {course.modules[0]?.title}
                </p>
                <h3 className="font-display text-lg font-bold text-[#FFFFFF]">
                  {kit?.diagramTitle || 'Qué lograrás desde el primer módulo'}
                </h3>
                {kit?.diagramSubtitle && (
                  <p className="text-sm text-[#CBD2E8]">{kit.diagramSubtitle}</p>
                )}
                <ul className="space-y-2 text-xs sm:text-sm text-[#E8ECFA]">
                  {(kit?.diagramTakeaways || course.objectives.slice(0, 3)).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {kit?.analogy && (
                <div className="rounded-xl bg-[#0D1429] border border-[rgba(244,245,250,0.09)] p-5 space-y-2">
                  <p className="text-xs font-semibold text-[#93C5FD]">{kit.analogy.title}</p>
                  <p className="text-sm text-[#E8ECFA] leading-relaxed">
                    {kit.analogy.everydayImage}
                  </p>
                  <p className="text-xs text-[#CBD2E8] leading-relaxed">
                    {kit.analogy.explanation}
                  </p>
                </div>
              )}

              {kit?.comparison && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="rounded-xl border border-rose-400/25 bg-rose-500/10 p-4 space-y-1.5">
                    <p className="text-[11px] font-mono-tabular uppercase text-rose-300 font-semibold">
                      Antes · {kit.comparison.wrongLabel}
                    </p>
                    <p className="text-xs text-[#F4F5FA] leading-relaxed">
                      {kit.comparison.wrongExample}
                    </p>
                    <p className="text-[11px] text-rose-200/90 leading-relaxed">
                      {kit.comparison.wrongWhy}
                    </p>
                  </div>
                  <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-4 space-y-1.5">
                    <p className="text-[11px] font-mono-tabular uppercase text-emerald-300 font-semibold">
                      Después · {kit.comparison.rightLabel}
                    </p>
                    <p className="text-xs text-[#F4F5FA] leading-relaxed">
                      {kit.comparison.rightExample}
                    </p>
                    <p className="text-[11px] text-emerald-200/90 leading-relaxed">
                      {kit.comparison.rightWhy}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tab 3: Live Active Recall Flashcards Demo (3 cards without registration) */}
          {activeTab === 'flashcards' && (
            <FlashcardDeck
              courseCode={collectionCode}
              accentHex={school?.accentHex || '#3B82F6'}
              demoLimit={3}
              onUnlockFullDeck={() => {
                onClose();
                onEnroll(course.id);
              }}
            />
          )}
        </div>

        {/* Sticky Footer CTA */}
        <div className="px-5 sm:px-7 py-4 border-t border-[rgba(244,245,250,0.1)] bg-[#0B1226] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div className="flex items-center justify-between sm:justify-start gap-3">
            <div>
              <p className="text-[11px] font-mono-tabular text-[#9BA3BE]">Acceso completo</p>
              <p className="font-display text-lg font-bold text-[#FFFFFF]">
                $250 MXN <span className="text-xs font-normal text-[#9BA3BE]">· pago único</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onViewFullDetail(course.id);
              }}
              className="min-h-[44px] px-2 text-xs font-medium text-[#93C5FD] hover:text-white underline underline-offset-4 cursor-pointer"
            >
              Ver ficha completa
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onEnroll(course.id);
            }}
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl au-btn-red text-sm font-semibold cursor-pointer shadow-lg transition-all duration-200"
          >
            Inscribirme / Desbloquear curso completo
          </button>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined'
    ? createPortal(modalContent, document.body)
    : modalContent;
}
