import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { ACADEMIC_TRANSPARENCY_NOTICE, COURSES } from '../data/academyData';
import type { LegalDocSlug, PageRoute } from '../types/academy';
import { EDITORIAL_IMAGES, EditorialImageFrame } from '../components/MotionPrimitives';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import {
  buildWhatsAppUrl,
  OFFICIAL_WHATSAPP_DISPLAY,
} from '../config/aulevoraConfig';

interface WorkshopsPageProps {
  onOpenLegalDoc?: (slug?: LegalDocSlug) => void;
  onNavigate?: (route: PageRoute) => void;
}

export function WorkshopsPage({ onNavigate }: WorkshopsPageProps) {
  const whatsappUrl = buildWhatsAppUrl(
    'Hola, quiero recibir información sobre los cursos de AULEVORA en modalidad de 3 sábados ($250 MXN).'
  );

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 space-y-12">
      {/* Official 3-Saturday Guided Model Banner */}
      <section className="relative rounded-2xl overflow-hidden hairline-border group">
        <EditorialImageFrame
          src={EDITORIAL_IMAGES.workshopsAuditorium}
          alt="AULEVORA — Academia Digital, formato guiado de 3 sábados"
          title="AULEVORA — Academia Digital"
          accentHex="#3B82F6"
          priority
          scrimVariant="left"
          className="h-[320px] sm:h-[360px] w-full"
        />
        <div className="absolute inset-0 flex items-end p-6 sm:p-10 lg:p-12">
          <div className="space-y-4 max-w-3xl">
            <p className="font-mono-tabular text-xs text-[#60A5FA]">
              MODALIDAD GUIADA · 3 SÁBADOS EN VIVO (2 MÓDULOS POR SÁBADO)
            </p>
            <h1
              className="font-display font-bold tracking-tight text-[#FFFFFF] leading-[1.06]"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.3rem)' }}
            >
              Programas guiados durante 3 sábados con respaldo en plataforma
            </h1>
            <p className="text-sm sm:text-base text-[#E5E7EB] max-w-2xl leading-relaxed">
              Toda la oferta vigente de AULEVORA ({COURSES.length} programas oficiales de{' '}
              <strong>$250 MXN cada uno</strong>) se cursa en 3 sábados consecutivos (2 módulos por sábado) con respaldo completo de materiales en plataforma.
            </p>
          </div>
        </div>
      </section>

      <section className="nexus-surface rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono-tabular text-[#60A5FA]">
            <Clock className="w-4 h-4" />
            3 Sábados consecutivos · Fecha de inicio al confirmar tu pago
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF]">
            Inscríbete y conoce tu fecha de inicio dentro del curso
          </h2>
          <p className="text-sm sm:text-base text-[#C4CAD4] leading-relaxed">
            Al confirmar tu pago ($250 MXN) se habilita tu programa, verás tu fecha de inicio exacta y accedes de inmediato al Módulo 0 de preparación previa; los 6 módulos, presentaciones PDF, flashcards y evaluación final se desbloquean automáticamente al arrancar tus clases.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('catalogo')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl nexus-btn-primary text-sm font-semibold cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                Ver los 13 programas ($250 MXN)
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl nexus-btn-secondary text-sm font-semibold"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#60A5FA]" />
              WhatsApp Oficial ({OFFICIAL_WHATSAPP_DISPLAY})
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#0E1422] border border-[#243049] rounded-xl p-5 space-y-3">
          <p className="font-mono-tabular text-xs text-[#60A5FA] uppercase">
            Catálogo Oficial Vigente ($250 MXN c/u)
          </p>
          <ul className="space-y-2 text-xs text-[#C4CAD4]">
            {COURSES.map((course) => (
              <li key={course.id} className="flex items-start gap-2">
                <span className="font-mono-tabular text-[#60A5FA] shrink-0">{course.code}</span>
                <span className="text-[#F5F7FA]">{course.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <p className="text-xs text-[#AEB8C6] max-w-4xl leading-relaxed">
        {ACADEMIC_TRANSPARENCY_NOTICE}
      </p>
    </div>
  );
}
