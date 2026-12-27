import type { LegalDocSlug, PageRoute, SchoolId } from '../types/academy';
import { SCHOOLS } from '../data/academyData';
import nexusLogoMark from '../assets/images/nexus-logo-mark.png';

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
    <footer className="relative bg-[#080A12] border-t border-[rgba(244,245,250,0.09)] mt-24 overflow-hidden">
      {/* Subtle architectural top light accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[620px] h-[1px]"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(118,83,214,0.65) 35%, rgba(0,229,255,0.65) 65%, transparent 100%)',
        }}
      />

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[rgba(244,245,250,0.08)]">
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={nexusLogoMark}
                alt="Logo de NEXUS ACADEMY"
                width={44}
                height={44}
                className="w-11 h-11 rounded-full object-cover shrink-0 nexus-logo-glow"
              />
              <div>
                <p className="font-display text-xl font-bold tracking-tight nexus-neon-brand">
                  NEXUS ACADEMY
                </p>
                <p className="font-accent text-xs sm:text-sm nexus-neon-cyan tracking-wide">
                  Aprende. Desarrolla. Transforma.
                </p>
              </div>
            </div>
            <p className="text-sm text-[#9BA3BE] leading-relaxed max-w-md">
              Academia digital multidisciplinaria enfocada en nuevas tecnologías, educación, creatividad, desarrollo humano e innovación.
            </p>
            <p className="text-xs text-[#9BA3BE]/75 leading-relaxed max-w-md pt-2 border-t border-[rgba(244,245,250,0.06)]">
              Catálogo inicial NEXUS 01 — STARTER dirigido al público general sin conocimientos previos. No cuenta con RVOE ni representa acreditaciones universitarias oficiales y actualmente no procesa pagos en línea.
            </p>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h2 className="text-xs font-mono-tabular text-[#9BA3BE] tracking-wide">Plataforma</h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { route: 'inicio' as PageRoute, label: 'Inicio' },
                { route: 'coleccion' as PageRoute, label: 'Primera Colección Académica' },
                { route: 'academia' as PageRoute, label: 'Nosotros y Metodología' },
                { route: 'catalogo' as PageRoute, label: 'Catálogo Inicial' },
                { route: 'talleres' as PageRoute, label: 'NEXUS WORKSHOPS' },
                { route: 'freelab' as PageRoute, label: 'NEXUS Free Lab' },
                { route: 'asistente' as PageRoute, label: 'NEXUS AI Assistant' },
                { route: 'inscripciones' as PageRoute, label: 'Inscripciones' },
                { route: 'acceso' as PageRoute, label: 'Acceso a Portales' },
                { route: 'contacto' as PageRoute, label: 'Contacto' },
              ].map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.route)}
                    className="text-[#F4F5FA]/78 hover:text-[#00E5FF] transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h2 className="text-xs font-mono-tabular text-[#9BA3BE] tracking-wide">Cinco escuelas</h2>
            <ul className="space-y-2.5 text-sm">
              {SCHOOLS.map((school) => (
                <li key={school.id}>
                  <button
                    type="button"
                    onClick={() => onSelectSchool(school.id)}
                    className="text-[#F4F5FA]/78 hover:text-[#00E5FF] transition-colors cursor-pointer text-left group"
                  >
                    <span
                      className="font-mono-tabular text-xs mr-2 transition-colors"
                      style={{ color: school.accentHex }}
                    >
                      {school.index}.
                    </span>
                    {school.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h2 className="text-xs font-mono-tabular text-[#00E5FF] tracking-wide">
              Legal y Privacidad
            </h2>
            <ul className="space-y-2 text-xs">
              {FOOTER_LEGAL_LINKS.map((item) => (
                <li key={item.slug ?? 'legal-center'}>
                  <button
                    type="button"
                    onClick={() => onOpenLegalDoc(item.slug)}
                    className="text-[#F4F5FA]/78 hover:text-[#00E5FF] transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
            <p className="text-[11px] font-mono-tabular text-[#9BA3BE]/75 pt-2">
              Formación continua digital · Precio único: $250 MXN por programa.
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9BA3BE]">
          <p>© 2027 NEXUS ACADEMY · Oferta Académica NEXUS 01 — STARTER.</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenLegalDoc('aviso-privacidad-integral')}
              className="hover:text-[#F4F5FA] transition-colors cursor-pointer"
            >
              Privacidad
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onOpenLegalDoc('terminos-condiciones')}
              className="hover:text-[#F4F5FA] transition-colors cursor-pointer"
            >
              Términos
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onOpenLegalDoc('contacto-privacidad')}
              className="hover:text-[#F4F5FA] transition-colors cursor-pointer"
            >
              Derechos ARCO
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate('contacto')}
              className="hover:text-[#F4F5FA] transition-colors cursor-pointer"
            >
              Contacto institucional
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
