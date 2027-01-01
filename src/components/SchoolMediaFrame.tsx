import { useState } from 'react';

interface SchoolMediaFrameProps {
  src: string;
  alt: string;
  accentHex: string;
  title: string;
  className?: string;
}

export function SchoolMediaFrame({
  src,
  alt,
  accentHex,
  title,
  className = '',
}: SchoolMediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative overflow-hidden bg-[#101426] flex items-end p-6 ${className}`}
        style={{
          backgroundImage: `radial-gradient(circle at 75% 25%, ${accentHex}33, transparent 60%)`,
        }}
      >
        <div className="space-y-1">
          <p className="text-xs font-mono-tabular text-[#9BA3BE]">AULEVORA — Academia Digital</p>
          <p className="font-display text-lg text-[#F4F5FA]">{title}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#101426] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B14]/75 via-[#090B14]/15 to-transparent"
      />
    </div>
  );
}
