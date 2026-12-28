import { useEffect, useState } from 'react';
import type { LegalDocSlug, PageRoute, SchoolId } from '../types/academy';
import { SCHOOLS } from '../data/academyData';
import { AulevoraLogo } from './AulevoraLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  fetchPublicStoreConfig,
} from '../config/aulevoraConfig';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onSelectSchool: (schoolId: SchoolId) => void;
  onOpenLegalDoc: (slug?: LegalDocSlug) => void;
}

const FOOTER_LEGAL_LINKS: Array<{ slug?: LegalDocSlug; label: string }> = [
  { label: 'Centro Legal y Privacidad' },
  { slug: 'aviso-privacidad-integral', label: 'Aviso de Privacidad Integral' },
  { slug: 'terminos-condiciones', label: 'Términos y Condiciones' },
  { slug: 'pagos-cancelaciones-reembolsos', label: 'Cancelación y Reembolsos' },
  { slug: 'contratacion-educativa', label: 'Condiciones de Acceso' },
  { slug: 'propiedad-intelectual', label: 'Propiedad Intelectual' },
  { slug: 'contacto-privacidad', label: 'Derechos ARCO y Privacidad' },
];

export function Footer({ onNavigate, onSelectSchool, onOpenLegalDoc }: FooterProps) {
  const [waUrl, setWaUrl] = useState<string | null>(() =>
    buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)
  );

  useEffect(() => {
    void fetchPublicStoreConfig().then((cfg) => {
      setWaUrl(buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE, cfg.whatsappNumber));
    });
  }, []);

  return (
    <footer className="relative bg-[#0E1422] border-t border-[#243049] mt-20 overflow-hidden text-[#F5F7FA]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[680px] h-[2px]"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, #3B82F6 35%, #EF4444 65%, transparent 100%)',
        }}
      />

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#243049]">
          <div className="md:col-span-4 space-y-4">
            <AulevoraLogo size="md" showText />
            <p className="font-accent text-xs font-semibold tracking-wider text-[#60A5FA] uppercase">
              Aprende. Crea. Transforma.
            </p>
            <p className="text-sm text-[#C4CAD4] leading-relaxed max-w-md">
              Academia digital con 8 programas académicos en modalidad <strong className="text-[#FFFFFF]">100 % asíncrona</strong>:
              sin clases en vivo ni horarios fijos. Aprende a tu propio ritmo desde cualquier dispositivo.
            </p>
            {waUrl ? (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl nexus-btn-primary text-xs font-semibold"
              >
                <WhatsAppIcon className="w-4 h-4" />
                HABLAR POR WHATSAPP
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('contacto')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl nexus-btn-primary text-xs font-semibold cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4" />
                HABLAR POR WHATSAPP
              </button>
            )}
          </div>

          <div className="md:col-span-2 space-y-3.5">
            <h2 className="text-xs font-mono-tabular font-semibold uppercase tracking-wider text-[#FFFFFF]">
              Plataforma
            </h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { route: 'inicio' as PageRoute, label: 'Inicio' },
                { route: 'catalogo' as PageRoute, label: 'Programas Académicos' },
                { route: 'escuelas' as PageRoute, label: 'Áreas de Formación' },
                { route: 'inscripciones' as PageRoute, label: 'Compra Directa' },
                { route: 'acceso' as PageRoute, label: 'Acceso con Google' },
                { route: 'contacto' as PageRoute, label: 'Contacto WhatsApp' },
              ].map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.route)}
                    className="text-[#C4CAD4] hover:text-[#60A5FA] transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3.5">
            <h2 className="text-xs font-mono-tabular font-semibold uppercase tracking-wider text-[#FFFFFF]">
              Áreas de Formación
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SCHOOLS.map((school) => (
                <li key={school.id}>
                  <button
                    type="button"
                    onClick={() => onSelectSchool(school.id)}
                    className="text-[#C4CAD4] hover:text-[#60A5FA] transition-colors cursor-pointer text-left"
                  >
                    <span className="font-mono-tabular text-xs font-semibold mr-2 text-[#60A5FA]">
                      {school.index}.
                    </span>
                    {school.shortName}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3.5">
            <h2 className="text-xs font-mono-tabular font-semibold uppercase tracking-wider text-[#60A5FA]">
              Información Legal
            </h2>
            <ul className="space-y-2 text-xs">
              {FOOTER_LEGAL_LINKS.map((item) => (
                <li key={item.slug ?? 'legal-center'}>
                  <button
                    type="button"
                    onClick={() => onOpenLegalDoc(item.slug)}
                    className="text-[#C4CAD4] hover:text-[#FFFFFF] transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
            <p className="text-[11px] font-mono-tabular text-[#AEB8C6] pt-2">
              Formación continua 100 % asíncrona · $250 MXN por programa · Sin RVOE.
            </p>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#AEB8C6]">
          <p>© 2027 AULEVORA — Academia Digital · Aprende. Crea. Transforma.</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenLegalDoc('aviso-privacidad-integral')}
              className="text-[#C4CAD4] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              Privacidad
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onOpenLegalDoc('terminos-condiciones')}
              className="text-[#C4CAD4] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              Términos
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate('contacto')}
              className="text-[#60A5FA] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              WhatsApp Oficial
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
