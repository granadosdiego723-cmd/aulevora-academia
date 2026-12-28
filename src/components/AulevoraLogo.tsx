import aulevoraLogo from '../assets/aulevora-logo.jpg';

interface AulevoraLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  showSlogan?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'w-10 h-10 p-1 rounded-xl',
  md: 'w-12 h-12 p-1 rounded-xl',
  lg: 'w-20 h-20 sm:w-24 sm:h-24 p-1.5 rounded-2xl',
};

/**
 * Official AULEVORA — Academia Digital logo component.
 * Uses exact original asset without altering proportions, colors, or graphic elements.
 */
export function AulevoraLogo({
  size = 'sm',
  showText = true,
  showSlogan = false,
  className = '',
}: AulevoraLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span
        className={`inline-flex items-center justify-center shrink-0 overflow-hidden bg-[#060919] border border-[#3B82F6]/40 shadow-[0_0_18px_-6px_rgba(59,130,246,0.55)] nexus-logo-glow ${SIZE_CLASSES[size]}`}
      >
        <img
          src={aulevoraLogo}
          alt="Logotipo oficial de AULEVORA — Academia Digital"
          className="w-full h-full object-contain"
        />
      </span>
      {showText && (
        <span className="flex flex-col leading-none text-left">
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#FFFFFF]">
            AULEVORA
          </span>
          <span className="font-mono-tabular text-[10px] tracking-[0.2em] text-[#60A5FA] font-semibold mt-0.5 uppercase">
            ACADEMIA DIGITAL
          </span>
          {showSlogan && (
            <span className="hidden xl:block font-mono-tabular text-[9px] tracking-[0.18em] text-[#C4CAD4] mt-1">
              APRENDE · CREA · TRANSFORMA
            </span>
          )}
        </span>
      )}
    </span>
  );
}
