import { useEffect, useState } from 'react';
import {
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  fetchPublicStoreConfig,
} from '../config/aulevoraConfig';
import { WhatsAppIcon } from './WhatsAppIcon';
import type { PageRoute } from '../types/academy';

interface WhatsAppFloatingButtonProps {
  onNavigate: (route: PageRoute) => void;
}

export function WhatsAppFloatingButton({ onNavigate }: WhatsAppFloatingButtonProps) {
  const [waUrl, setWaUrl] = useState<string | null>(() =>
    buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)
  );

  useEffect(() => {
    void fetchPublicStoreConfig().then((cfg) => {
      setWaUrl(buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE, cfg.whatsappNumber));
    });
  }, []);

  if (waUrl) {
    return (
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Hablar por WhatsApp con AULEVORA"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#141B2D] hover:bg-[#1B253D] text-[#FFFFFF] border border-[#3B82F6]/60 shadow-[0_14px_34px_-10px_rgba(37,99,235,0.65)] transition-all hover:-translate-y-0.5"
      >
        <span className="w-7 h-7 rounded-full bg-[#2563EB] flex items-center justify-center text-white shrink-0">
          <WhatsAppIcon className="w-4 h-4" />
        </span>
        <span className="hidden sm:inline text-xs font-semibold tracking-wide text-[#FFFFFF]">
          Hablar por WhatsApp
        </span>
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onNavigate('contacto')}
      aria-label="Contacto por WhatsApp de AULEVORA"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#141B2D] hover:bg-[#1B253D] text-[#FFFFFF] border border-[#3B82F6]/60 shadow-[0_14px_34px_-10px_rgba(37,99,235,0.65)] transition-all hover:-translate-y-0.5 cursor-pointer"
    >
      <span className="w-7 h-7 rounded-full bg-[#2563EB] flex items-center justify-center text-white shrink-0">
        <WhatsAppIcon className="w-4 h-4" />
      </span>
      <span className="hidden sm:inline text-xs font-semibold tracking-wide text-[#FFFFFF]">
        WhatsApp
      </span>
    </button>
  );
}
