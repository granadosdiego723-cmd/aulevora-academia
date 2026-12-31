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
    `Hola, quiero recibir información sobre los ${COURSES.length} programas oficiales 100 % asíncronos de AULEVORA ($250 MXN).`
  );

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 space-y-12">
      {/* Official Asynchronous Model Banner */}
      <section className="relative rounded-2xl overflow-hidden hairline-border group">
        <EditorialImageFrame
          src={EDITORIAL_IMAGES.workshopsAuditorium}
          alt="AULEVORA — Academia Digital, formación 100 % asíncrona"
          title="AULEVORA — Academia Digital"
          accentHex="#3B82F6"
          priority
          scrimVariant="left"
          className="h-[320px] sm:h-[360px] w-full"
        />
        <div className="absolute inset-0 flex items-end p-6 sm:p-10 lg:p-12">
          <div className="space-y-4 max-w-3xl">
            <p className="font-mono-tabular text-xs text-[#60A5FA]">
              AULEVORA — ACADEMIA DIGITAL · MODALIDAD EXCLUSIVA 100 % ASÍNCRONA
            </p>
            <h1
              className="font-display font-bold tracking-tight text-[#FFFFFF] leading-[1.06]"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.3rem)' }}
            >
              No impartimos talleres ni sesiones en vivo
            </h1>
            <p className="text-sm sm:text-base text-[#E5E7EB] max-w-2xl leading-relaxed">
              Toda la oferta vigente de AULEVORA se concentra exclusivamente en nuestros{' '}
              <strong>{COURSES.length} programas oficiales 100 % asíncronos ($250 MXN cada uno)</strong>,
              diseñados para estudiar a tu propio ritmo sin horarios fijos.
            </p>
          </div>
        </div>
      </section>

      <section className="nexus-surface rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono-tabular text-[#60A5FA]">
            <Clock className="w-4 h-4" />
            Sin convocatorias ni formularios de talleres externos
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF]">
            Explora los {COURSES.length} programas activos disponibles hoy
          </h2>
          <p className="text-sm sm:text-base text-[#C4CAD4] leading-relaxed">
            Cada programa incluye temario modular completo (6 módulos), ejemplos prácticos, actividades opcionales y evaluación final calificada por el servidor, con acceso directo en AULEVORA CAMPUS al confirmar tu pago de $250 MXN.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('catalogo')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl nexus-btn-primary text-sm font-semibold cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                Ver los {COURSES.length} programas ($250 MXN)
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
