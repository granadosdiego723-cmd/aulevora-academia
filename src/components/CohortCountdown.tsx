import { Calendar, Clock, Radio } from 'lucide-react';
import {
  formatCdmxFullDateTime,
  type CohortConfig,
  type CohortDayBlock,
  type CountdownParts,
} from '../config/cohortConfig';

interface CohortCountdownProps {
  cohort: CohortConfig;
  countdown: CountdownParts;
  hasStarted: boolean;
  activeTodayClass?: CohortDayBlock | null;
  nextUpcomingClass?: CohortDayBlock | null;
  variant?: 'hero' | 'banner';
}

function pad2(value: number): string {
  return String(Math.max(0, Math.floor(value))).padStart(2, '0');
}

export function CohortCountdown({
  cohort,
  countdown,
  hasStarted,
  activeTodayClass,
  nextUpcomingClass,
  variant = 'hero',
}: CohortCountdownProps) {
  const startLabel = formatCdmxFullDateTime(cohort.startDate);
  const units = [
    { label: 'Días', value: pad2(countdown.days) },
    { label: 'Horas', value: pad2(countdown.hours) },
    { label: 'Min', value: pad2(countdown.minutes) },
    { label: 'Seg', value: pad2(countdown.seconds) },
  ];

  if (hasStarted) {
    return (
      <div
        className={`rounded-2xl border border-emerald-400/35 bg-[#0A1822]/90 ${
          variant === 'banner' ? 'px-4 py-3.5' : 'p-4 sm:p-5'
        } space-y-2`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-emerald-300">
            <Radio className="w-4 h-4 shrink-0" />
            <span className="font-mono-tabular text-xs font-semibold uppercase tracking-wider">
              {cohort.cohortLabel} · En curso
            </span>
          </div>
          <span className="font-mono-tabular text-[11px] text-[#B8C0DA]">
            {cohort.scheduleLabel}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-[#E2E8F5] leading-relaxed">
          {activeTodayClass
            ? `Hoy corresponde la ${activeTodayClass.title} (${activeTodayClass.timeRangeLabel}) · Módulos ${activeTodayClass.modules[0]} y ${activeTodayClass.modules[1]} habilitados.`
            : nextUpcomingClass
            ? `Generación iniciada. Próxima sesión: ${nextUpcomingClass.title} (${nextUpcomingClass.shortDateLabel}).`
            : 'Los 6 módulos y materiales de respaldo de esta generación ya se encuentran desbloqueados en plataforma.'}
        </p>
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl border border-[#3B82F6]/35 bg-[#0A1124]/92 ${
        variant === 'banner' ? 'p-4' : 'p-4 sm:p-5'
      } space-y-3.5`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[#60A5FA]">
          <Clock className="w-4 h-4 shrink-0" />
          <span className="font-mono-tabular text-xs font-semibold uppercase tracking-wider">
            Inicio de {cohort.cohortLabel}
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono-tabular text-[11px] text-[#E2E8F5]">
          <Calendar className="w-3.5 h-3.5 text-[#F87171] shrink-0" />
          {startLabel}
        </span>
      </div>

      <div
        className="grid grid-cols-4 gap-2 sm:gap-3"
        role="timer"
        aria-live="off"
        aria-label={`Faltan ${countdown.days} días, ${countdown.hours} horas, ${countdown.minutes} minutos y ${countdown.seconds} segundos para iniciar`}
      >
        {units.map((u) => (
          <div
            key={u.label}
            className="rounded-xl bg-[#060913] border border-[#243049] px-2.5 py-2.5 sm:py-3 text-center"
          >
            <span className="block font-mono-tabular text-xl sm:text-2xl lg:text-3xl font-bold text-[#FFFFFF] leading-none">
              {u.value}
            </span>
            <span className="block mt-1 font-mono-tabular text-[10px] uppercase tracking-wider text-[#9BA3BE]">
              {u.label}
            </span>
          </div>
        ))}
      </div>

      <p className="text-[11px] sm:text-xs text-[#AEB8C6] flex flex-wrap items-center justify-between gap-2">
        <span>{cohort.scheduleLabel}</span>
        <span className="font-mono-tabular text-[#93C5FD]">Hora de Ciudad de México (UTC-6)</span>
      </p>
    </div>
  );
}
