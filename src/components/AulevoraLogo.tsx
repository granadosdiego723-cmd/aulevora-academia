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
 * Preserves original aspect ratio, colors, and graphic elements without cropping or distortion.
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
        className={`aulevora-dark-surface inline-flex items-center justify-center shrink-0 overflow-hidden border border-[#7653D6]/30 shadow-sm nexus-logo-glow ${SIZE_CLASSES[size]}`}
      >
        <img
          src={aulevoraLogo}
          alt="Logotipo oficial de AULEVORA — Academia Digital"
          className="w-full h-full object-contain"
        />
      </span>
      {showText && (
        <span className="flex flex-col leading-none text-left">
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0F172A]">
            AULEVORA
          </span>
          <span className="font-mono-tabular text-[10px] tracking-[0.2em] text-[#7653D6] font-semibold mt-0.5 uppercase">
            ACADEMIA DIGITAL
          </span>
          {showSlogan && (
            <span className="hidden xl:block font-mono-tabular text-[9px] tracking-[0.18em] text-[#475569] mt-1">
              APRENDE · CREA · TRANSFORMA
            </span>
          )}
        </span>
      )}
    </span>
  );
}
