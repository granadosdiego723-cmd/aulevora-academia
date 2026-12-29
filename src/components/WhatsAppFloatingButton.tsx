import { useEffect, useState } from 'react';
import {
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  fetchPublicStoreConfig,
} from '../config/aulevoraConfig';
import { WhatsAppIcon } from './WhatsAppIcon';
import type { PageRoute } from '../types/academy';

interface WhatsAppFloatingButtonProps {
  onNavigate?: (route: PageRoute) => void;
}

export function WhatsAppFloatingButton(_props: WhatsAppFloatingButtonProps) {
  const [waUrl, setWaUrl] = useState<string>(() =>
    buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)
  );

  useEffect(() => {
    void fetchPublicStoreConfig().then((cfg) => {
      setWaUrl(buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE, cfg.whatsappNumber));
    });
  }, []);

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp con AULEVORA (+52 220 469 8077)"
      className="fixed bottom-4 right-3 sm:right-4 z-40 no-print inline-flex items-center gap-2 px-3 py-2 rounded-full bg-[#141B2D] hover:bg-[#1B253D] text-[#FFFFFF] border border-[#3B82F6]/70 shadow-[0_12px_28px_-10px_rgba(37,99,235,0.7)] transition-all hover:-translate-y-0.5"
    >
      <span className="w-6 h-6 rounded-full bg-[#2563EB] flex items-center justify-center text-[#FFFFFF] shrink-0">
        <WhatsAppIcon className="w-3.5 h-3.5" />
      </span>
      <span className="hidden sm:inline xl:hidden text-[11px] font-semibold tracking-wide text-[#FFFFFF]">
        WhatsApp
      </span>
      <span className="hidden xl:inline text-xs font-semibold tracking-wide text-[#FFFFFF]">
        CONTACTAR POR WHATSAPP
      </span>
    </a>
  );
}
