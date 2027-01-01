import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Lock,
  Radio,
  Sparkles,
} from 'lucide-react';
import type { CourseModule } from '../types/academy';
import type { CohortConfig, CohortDayBlock } from '../config/cohortConfig';
import { NEXUS_EASE } from './MotionPrimitives';

interface CohortWeekScheduleProps {
  modules: CourseModule[];
  dayBlocks: CohortDayBlock[];
  cohort: CohortConfig;
  courseLevel: string;
}

export function CohortWeekSchedule({
  modules,
  dayBlocks,
  cohort,
  courseLevel,
}: CohortWeekScheduleProps) {
  const [openModuleCode, setOpenModuleCode] = useState<string | null>(
    modules[0]?.code ?? null
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-xs font-mono-tabular text-[#9BA3BE]">
          {cohort.cohortLabel} · {cohort.scheduleLabel}
        </p>
        <p className="text-xs text-[#93C5FD]">
          {cohort.unlockMode === 'progressive'
            ? 'Desbloqueo progresivo: 2 módulos por sábado'
            : 'Los 6 módulos se desbloquean juntos al iniciar el Sábado 1'}
        </p>
      </div>

      <div className="space-y-5">
        {dayBlocks.map((block) => {
          const blockModules = block.modules
            .map((modNum) => modules[modNum - 1])
            .filter((m): m is CourseModule => Boolean(m));

          const statusStyles =
            block.status === 'today'
              ? {
                  border: 'border-emerald-400/45',
                  headerBg: 'bg-emerald-500/10',
                  badge: 'text-emerald-300',
                  Icon: Radio,
                }
              : block.status === 'available'
              ? {
                  border: 'border-[#3B82F6]/40',
                  headerBg: 'bg-[#101B36]/80',
                  badge: 'text-[#60A5FA]',
                  Icon: CheckCircle2,
                }
              : {
                  border: 'border-[#243049]',
                  headerBg: 'bg-[#0B1020]/90',
                  badge: 'text-[#AEB8C6]',
                  Icon: Lock,
                };

          const StatusIcon = statusStyles.Icon;

          return (
            <div
              key={block.dayNumber}
              className={`rounded-2xl border ${statusStyles.border} bg-[#0E1422]/85 overflow-hidden`}
            >
              {/* Day Header */}
              <div
                className={`${statusStyles.headerBg} px-5 py-4 border-b border-[rgba(244,245,250,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-3`}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono-tabular text-xs">
                    <span className="font-bold text-[#FFFFFF]">{block.title}</span>
                    <span aria-hidden="true" className="text-[#4B5578]">
                      ·
                    </span>
                    <span className="text-[#93C5FD]">
                      Módulos {block.modules[0]} y {block.modules[1]}
                      {block.includesClosingProject ? ' + Cierre y Proyecto Final' : ''}
                    </span>
                  </div>
                  <p className="text-xs text-[#C4CAD4] flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#60A5FA]" />
                      {block.dateLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono-tabular">
                      <Clock className="w-3.5 h-3.5 text-[#F87171]" />
                      {block.timeRangeLabel}
                    </span>
                  </p>
                </div>

                <div
                  className={`inline-flex items-center gap-1.5 font-mono-tabular text-xs font-semibold shrink-0 ${statusStyles.badge}`}
                >
                  <StatusIcon className="w-4 h-4 shrink-0" />
                  <span>{block.statusLabel}</span>
                </div>
              </div>

              {/* 2 Modules for this Day */}
              <div className="divide-y divide-[rgba(244,245,250,0.07)]">
                {blockModules.map((mod, idxInBlock) => {
                  const modNumber = block.modules[idxInBlock];
                  const isOpen = openModuleCode === mod.code;
                  return (
                    <div
                      key={mod.code}
                      className={`px-5 py-4 transition-opacity ${
                        block.isContentUnlocked ? 'opacity-100' : 'opacity-85'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenModuleCode(isOpen ? null : mod.code)}
                        aria-expanded={isOpen}
                        className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left cursor-pointer group"
                      >
                        <div className="space-y-1 min-w-0">
                          <p className="font-mono-tabular text-[11px] text-[#9BA3BE] flex flex-wrap items-center gap-x-2 gap-y-0.5">
                            <span className="text-[#60A5FA] font-semibold">
                              Módulo {modNumber}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{mod.code}</span>
                            <span aria-hidden="true">·</span>
                            <span>{courseLevel}</span>
                          </p>
                          <h3 className="font-display text-base sm:text-lg font-semibold text-[#F4F5FA] group-hover:text-[#60A5FA] transition-colors">
                            {mod.title}
                          </h3>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-[#9BA3BE] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#60A5FA]' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.ul
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.2, ease: NEXUS_EASE }}
                            className="mt-3.5 space-y-2 pl-2 text-sm text-[#C4CAD4]"
                          >
                            {mod.topics.map((topic) => (
                              <li key={topic} className="flex items-start gap-2.5">
                                <span className="text-[#60A5FA] mt-0.5">·</span>
                                <span>{topic}</span>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {block.includesClosingProject && (
                <div className="px-5 py-3 bg-[#090F1E] border-t border-[rgba(244,245,250,0.07)] flex items-center gap-2 text-xs text-[#C4CAD4]">
                  <Sparkles className="w-3.5 h-3.5 text-[#F87171] shrink-0" />
                  <span>
                    Al concluir el Sábado 3 se habilita la <strong className="text-[#FFFFFF]">evaluación final integradora</strong> y la descarga de tu constancia institucional PDF.
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
