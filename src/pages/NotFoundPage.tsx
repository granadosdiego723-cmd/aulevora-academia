import { ArrowLeft, BookOpen, Compass, Home, LogIn } from 'lucide-react';
import type { PageRoute } from '../types/academy';

interface NotFoundPageProps {
  invalidPath: string;
  onNavigate: (route: PageRoute) => void;
}

export function NotFoundPage({ invalidPath, onNavigate }: NotFoundPageProps) {
  return (
    <div className="relative overflow-x-clip py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[680px] h-[340px] opacity-25 blur-[130px]"
        style={{
          background:
            'radial-gradient(ellipse, rgba(0,229,255,0.45) 0%, rgba(118,83,214,0.4) 55%, transparent 80%)',
        }}
      />

      <div className="relative max-w-[780px] mx-auto px-5 sm:px-8 text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#101426] border border-[#00E5FF]/35 font-mono-tabular text-xs text-[#00E5FF]">
          ERROR 404 · RUTA NO ENCONTRADA
        </div>

        <div className="space-y-4">
          <h1
            className="font-display font-bold tracking-tight nexus-neon-heading leading-[1.05]"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}
          >
            Esta página no existe en AULEVORA — Academia Digital
          </h1>
          <p className="text-sm sm:text-base text-[#9BA3BE] leading-relaxed max-w-xl mx-auto">
            La dirección solicitada no corresponde a ninguna sección pública ni portal autorizado de la plataforma. Verifica el enlace o continúa desde alguna de las áreas principales.
          </p>
          {invalidPath && (
            <p className="font-mono-tabular text-xs text-[#9BA3BE]/80 bg-[#0D1224] border border-[rgba(244,245,250,0.09)] rounded-lg px-3.5 py-2 inline-block max-w-full truncate">
              Ruta solicitada: {invalidPath}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('inicio')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl nexus-btn-primary text-sm font-medium cursor-pointer"
          >
            <Home className="w-4 h-4" />
            Volver al inicio
          </button>
          <button
            type="button"
            onClick={() => onNavigate('catalogo')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl nexus-btn-secondary text-sm font-medium cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-[#00E5FF]" />
            Programas Académicos (8)
          </button>
          <button
            type="button"
            onClick={() => onNavigate('inscripciones')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl nexus-btn-secondary text-sm cursor-pointer"
          >
            <Compass className="w-4 h-4 text-[#C83DFF]" />
            Comprar ($250 MXN)
          </button>
          <button
            type="button"
            onClick={() => onNavigate('acceso')}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm text-[#9BA3BE] hover:text-[#F4F5FA] transition-colors cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            Acceso unificado
          </button>
        </div>

        <div className="pt-4">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-1.5 text-xs text-[#9BA3BE] hover:text-[#00E5FF] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Regresar a la página anterior
          </button>
        </div>
      </div>
    </div>
  );
}
