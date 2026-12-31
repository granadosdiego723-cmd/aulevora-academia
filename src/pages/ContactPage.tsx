import { useEffect, useState } from 'react';
import { ArrowRight, HelpCircle, ShieldCheck, ShoppingBag, Wrench } from 'lucide-react';
import {
  buildSupportWhatsAppMessage,
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  fetchPublicStoreConfig,
  OFFICIAL_WHATSAPP_DISPLAY,
  type SupportTopic,
} from '../config/aulevoraConfig';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { AulevoraLogo } from '../components/AulevoraLogo';
import type { PageRoute } from '../types/academy';
import { COURSES } from '../data/academyData';

interface ContactPageProps {
  onNavigate?: (route: PageRoute) => void;
}

const SUPPORT_CARDS: Array<{
  topic: SupportTopic;
  title: string;
  desc: string;
  icon: typeof HelpCircle;
}> = [
  {
    topic: 'general',
    title: 'Información sobre programas',
    desc: `Conoce los ${COURSES.length} programas oficiales ($250 MXN) y la modalidad 100 % asíncrona.`,
    icon: HelpCircle,
  },
  {
    topic: 'compras',
    title: 'Dudas sobre compras y pagos',
    desc: 'Consulta sobre enlaces de pago, tarjeta o transferencia bancaria en MXN.',
    icon: ShoppingBag,
  },
  {
    topic: 'acceso',
    title: 'Problemas de acceso al Campus',
    desc: 'Ayuda con tu cuenta de Google o la habilitación de tu programa comprado.',
    icon: ShieldCheck,
  },
  {
    topic: 'tecnico',
    title: 'Soporte técnico',
    desc: 'Incidencias con lecciones, actividades interactivas o progreso guardado.',
    icon: Wrench,
  },
];

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [waNumber, setWaNumber] = useState('');

  useEffect(() => {
    void fetchPublicStoreConfig().then((cfg) => setWaNumber(cfg.whatsappNumber));
  }, []);

  const mainWaUrl = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE, waNumber);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#060913] text-[#F5F7FA] py-14 sm:py-20">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 space-y-10">
        <header className="nexus-surface rounded-3xl p-8 sm:p-12 space-y-6">
          <AulevoraLogo size="sm" showText />
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
              Canal Oficial Único · Atención Directa
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#FFFFFF]">
              Contacto Oficial por WhatsApp
            </h1>
            <p className="text-base text-[#C4CAD4] leading-relaxed">
              Número oficial de AULEVORA:{' '}
              <strong className="text-[#FFFFFF] font-mono-tabular">{OFFICIAL_WHATSAPP_DISPLAY}</strong>.
              Atención directa sin formularios, sin tickets y sin registros previos.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={mainWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl nexus-btn-primary text-sm sm:text-base font-semibold"
            >
              <WhatsAppIcon className="w-5 h-5" />
              CONTACTAR POR WHATSAPP
              <ArrowRight className="w-4 h-4" />
            </a>

            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('catalogo')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl nexus-btn-secondary text-sm font-semibold cursor-pointer"
              >
                Explorar los 11 programas
              </button>
            )}
          </div>
        </header>

        {/* Direct WhatsApp Topic Cards (Zero Forms) */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SUPPORT_CARDS.map((card) => {
            const Icon = card.icon;
            const url = buildWhatsAppUrl(buildSupportWhatsAppMessage(card.topic), waNumber);
            return (
              <div
                key={card.topic}
                className="nexus-surface-interactive rounded-2xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#2563EB]/15 border border-[#3B82F6]/35 flex items-center justify-center text-[#60A5FA]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#FFFFFF]">{card.title}</h2>
                  <p className="text-sm text-[#C4CAD4] leading-relaxed">{card.desc}</p>
                </div>

                {url ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl nexus-btn-secondary text-xs font-semibold"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#60A5FA]" />
                    Abrir chat por WhatsApp
                  </a>
                ) : (
                  <span className="text-xs font-mono-tabular text-[#AEB8C6]">
                    WhatsApp oficial: {OFFICIAL_WHATSAPP_DISPLAY}
                  </span>
                )}
              </div>
            );
          })}
        </section>
      </div>
    </div>
  );
}
