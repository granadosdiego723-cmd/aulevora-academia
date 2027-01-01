import { Eye, RotateCcw, SlidersHorizontal } from 'lucide-react';
import type { CohortSimulationMode, CohortUnlockMode } from '../config/cohortConfig';

interface CohortAdminSimulatorBarProps {
  canSimulate: boolean;
  simMode: CohortSimulationMode;
  onChangeSimMode: (mode: CohortSimulationMode) => void;
  effectiveUnlockMode: CohortUnlockMode;
  unlockOverride: CohortUnlockMode | null;
  onChangeUnlockOverride: (mode: CohortUnlockMode | null) => void;
}

const SIM_OPTIONS: Array<{ id: CohortSimulationMode; label: string }> = [
  { id: 'live', label: 'Tiempo real (Servidor)' },
  { id: 'before_start', label: 'Antes de iniciar' },
  { id: 'day1', label: 'Sábado 1 (Mód. 1–2)' },
  { id: 'day2', label: 'Sábado 2 (Mód. 3–4)' },
  { id: 'day3', label: 'Sábado 3 (Mód. 5–6)' },
];

export function CohortAdminSimulatorBar({
  canSimulate,
  simMode,
  onChangeSimMode,
  effectiveUnlockMode,
  unlockOverride,
  onChangeUnlockOverride,
}: CohortAdminSimulatorBarProps) {
  if (!canSimulate) return null;

  const isActivePreview = simMode !== 'live' || unlockOverride !== null;

  return (
    <aside
      aria-label="Modo vista previa de fechas para administrador"
      className={`rounded-2xl border px-4 py-3.5 space-y-3 ${
        isActivePreview
          ? 'border-amber-400/50 bg-[#1B160B]/95'
          : 'border-[#3B82F6]/30 bg-[#0B1224]/92'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Eye className="w-4 h-4 text-amber-300 shrink-0" />
          <span className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-amber-200">
            Modo Vista Previa (Solo Administrador)
          </span>
          <span className="text-[11px] text-[#B8C0DA] hidden sm:inline">
            · Simula fechas y candados sin alterar el reloj real del servidor
          </span>
        </div>

        {isActivePreview && (
          <button
            type="button"
            onClick={() => {
              onChangeSimMode('live');
              onChangeUnlockOverride(null);
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 border border-amber-400/35 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Volver a tiempo real
          </button>
        )}
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {SIM_OPTIONS.map((opt) => {
            const active = simMode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeSimMode(opt.id)}
                className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#2563EB] text-[#FFFFFF] font-semibold'
                    : 'bg-[#070B16] text-[#CBD2E8] hover:text-[#FFFFFF] border border-[#243049]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1 font-mono-tabular text-[11px] text-[#9BA3BE]">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#60A5FA]" />
            Desbloqueo:
          </span>
          <button
            type="button"
            onClick={() => onChangeUnlockOverride('progressive')}
            className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer transition-colors ${
              effectiveUnlockMode === 'progressive'
                ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/45'
                : 'bg-[#070B16] text-[#9BA3BE] border border-[#243049] hover:text-[#FFFFFF]'
            }`}
          >
            Progresivo (2/sábado)
          </button>
          <button
            type="button"
            onClick={() => onChangeUnlockOverride('on_start')}
            className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer transition-colors ${
              effectiveUnlockMode === 'on_start'
                ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/45'
                : 'bg-[#070B16] text-[#9BA3BE] border border-[#243049] hover:text-[#FFFFFF]'
            }`}
          >
            Todo al inicio
          </button>
        </div>
      </div>
    </aside>
  );
}
