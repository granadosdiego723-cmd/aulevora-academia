import { useEffect, useState } from 'react';
import { ArrowRight, HelpCircle, ShieldCheck, ShoppingBag, Wrench } from 'lucide-react';
import {
  buildSupportWhatsAppMessage,
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  fetchPublicStoreConfig,
  type SupportTopic,
} from '../config/aulevoraConfig';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { AulevoraLogo } from '../components/AulevoraLogo';
import type { PageRoute } from '../types/academy';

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
    desc: 'Conoce los 8 programas oficiales ($250 MXN) y la modalidad 100 % asíncrona.',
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
              Habla directamente por WhatsApp
            </h1>
            <p className="text-base text-[#C4CAD4] leading-relaxed">
              En AULEVORA eliminamos formularios largos y tickets. El único canal oficial de
              contacto y soporte es WhatsApp directo, sin registros previos.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            {mainWaUrl ? (
              <a
                href={mainWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl nexus-btn-primary text-sm sm:text-base font-semibold"
              >
                <WhatsAppIcon className="w-5 h-5" />
                HABLAR POR WHATSAPP
                <ArrowRight className="w-4 h-4" />
              </a>
            ) : (
              <div className="rounded-xl bg-[#0E1422] border border-[#EF4444]/40 px-5 py-3.5 text-xs sm:text-sm text-[#F5F7FA] space-y-1">
                <p className="font-semibold text-[#F87171]">
                  Número oficial de WhatsApp pendiente de configuración
                </p>
                <p className="text-[#C4CAD4]">
                  El administrador debe configurar <code className="text-[#60A5FA]">[NUMERO_WHATSAPP_OFICIAL]</code> en{' '}
                  <strong>AULEVORA ADMIN → Configuración</strong> o mediante la variable{' '}
                  <code className="text-[#60A5FA]">VITE_WHATSAPP_NUMBER</code>.
                </p>
              </div>
            )}

            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('catalogo')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl nexus-btn-secondary text-sm font-semibold cursor-pointer"
              >
                Explorar los 8 programas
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
                    Disponible al configurar [NUMERO_WHATSAPP_OFICIAL]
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
