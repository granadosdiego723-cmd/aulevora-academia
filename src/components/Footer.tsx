import type { LegalDocSlug, PageRoute, SchoolId } from '../types/academy';
import { SCHOOLS } from '../data/academyData';
import { AulevoraLogo } from './AulevoraLogo';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onSelectSchool: (schoolId: SchoolId) => void;
  onOpenLegalDoc: (slug?: LegalDocSlug) => void;
}

const FOOTER_LEGAL_LINKS: Array<{ slug?: LegalDocSlug; label: string }> = [
  { label: 'Centro Legal y Privacidad' },
  { slug: 'aviso-privacidad-integral', label: 'Aviso de Privacidad Integral' },
  { slug: 'aviso-privacidad-simplificado', label: 'Aviso de Privacidad Simplificado' },
  { slug: 'terminos-condiciones', label: 'Términos y Condiciones' },
  { slug: 'contratacion-educativa', label: 'Contratación Educativa' },
  { slug: 'pagos-cancelaciones-reembolsos', label: 'Pagos, Cancelaciones y Reembolsos' },
  { slug: 'politica-cookies', label: 'Política de Cookies' },
  { slug: 'propiedad-intelectual', label: 'Propiedad Intelectual' },
  { slug: 'uso-aceptable', label: 'Uso Aceptable' },
  { slug: 'aviso-inteligencia-artificial', label: 'Aviso de Uso de IA' },
  { slug: 'certificados-constancias', label: 'Certificados y Constancias' },
  { slug: 'contacto-privacidad', label: 'Derechos ARCO y Privacidad' },
];

export function Footer({ onNavigate, onSelectSchool, onOpenLegalDoc }: FooterProps) {
  return (
    <footer className="relative bg-[#F8FAFC] border-t border-slate-200 mt-20 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[620px] h-[2px]"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, #7653D6 35%, #00B8D9 65%, transparent 100%)',
        }}
      />

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
          <div className="md:col-span-4 space-y-4">
            <AulevoraLogo size="md" showText />
            <p className="font-accent text-xs font-semibold tracking-wider text-[#7653D6] uppercase">
              Aprende. Crea. Transforma.
            </p>
            <p className="text-sm text-[#475569] leading-relaxed max-w-md">
              Academia digital con 8 programas académicos en modalidad <strong>100 % asíncrona</strong>:
              sin horarios fijos ni clases en vivo, diseñados para aprender a tu propio ritmo.
            </p>
            <p className="text-xs text-[#64748B] leading-relaxed max-w-md pt-2 border-t border-slate-200">
              Formación continua digital ($250 MXN por programa). No cuenta con RVOE ni representa
              acreditaciones universitarias oficiales.
            </p>
          </div>

          <div className="md:col-span-2 space-y-3.5">
            <h2 className="text-xs font-mono-tabular font-semibold uppercase tracking-wider text-[#0F172A]">
              Academia
            </h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { route: 'inicio' as PageRoute, label: 'Inicio' },
                { route: 'catalogo' as PageRoute, label: 'Programas Académicos' },
                { route: 'escuelas' as PageRoute, label: 'Áreas de Formación' },
                { route: 'inscripciones' as PageRoute, label: 'Inscripciones' },
                { route: 'acceso' as PageRoute, label: 'Acceso al Campus' },
                { route: 'contacto' as PageRoute, label: 'Contacto' },
              ].map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.route)}
                    className="text-[#475569] hover:text-[#7653D6] transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3.5">
            <h2 className="text-xs font-mono-tabular font-semibold uppercase tracking-wider text-[#0F172A]">
              Áreas de Formación
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SCHOOLS.map((school) => (
                <li key={school.id}>
                  <button
                    type="button"
                    onClick={() => onSelectSchool(school.id)}
                    className="text-[#475569] hover:text-[#7653D6] transition-colors cursor-pointer text-left"
                  >
                    <span
                      className="font-mono-tabular text-xs font-semibold mr-2"
                      style={{ color: school.accentHex }}
                    >
                      {school.index}.
                    </span>
                    {school.shortName}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3.5">
            <h2 className="text-xs font-mono-tabular font-semibold uppercase tracking-wider text-[#7653D6]">
              Legal y Privacidad
            </h2>
            <ul className="space-y-2 text-xs">
              {FOOTER_LEGAL_LINKS.map((item) => (
                <li key={item.slug ?? 'legal-center'}>
                  <button
                    type="button"
                    onClick={() => onOpenLegalDoc(item.slug)}
                    className="text-[#475569] hover:text-[#7653D6] transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
            <p className="text-[11px] font-mono-tabular text-[#64748B] pt-2">
              Modalidad 100 % Asíncrona · $250 MXN por programa.
            </p>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>© 2027 AULEVORA — Academia Digital · Aprende. Crea. Transforma.</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenLegalDoc('aviso-privacidad-integral')}
              className="hover:text-[#0F172A] transition-colors cursor-pointer"
            >
              Privacidad
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onOpenLegalDoc('terminos-condiciones')}
              className="hover:text-[#0F172A] transition-colors cursor-pointer"
            >
              Términos
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onOpenLegalDoc('contacto-privacidad')}
              className="hover:text-[#0F172A] transition-colors cursor-pointer"
            >
              Derechos ARCO
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate('contacto')}
              className="hover:text-[#0F172A] transition-colors cursor-pointer"
            >
              Contacto
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
