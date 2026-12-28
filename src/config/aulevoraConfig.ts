/**
 * Centralized global configuration for AULEVORA — Academia Digital.
 * Single source of truth for [NUMERO_WHATSAPP_OFICIAL], direct payment links,
 * and pending purchase return after Google Authentication.
 *
 * Never invent phone numbers or payment links: configure via VITE_WHATSAPP_NUMBER
 * or Admin -> Configuración / Enlaces de pago.
 */

export const OFFICIAL_WHATSAPP_NUMBER = '522204698077';
export const OFFICIAL_WHATSAPP_DISPLAY = '+52 220 469 8077';

export const PENDING_PURCHASE_STORAGE_KEY = 'aulevora_pending_purchase_course_id';

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hola, me interesa conocer los programas académicos de AULEVORA.';

export type SupportTopic = 'acceso' | 'compras' | 'tecnico' | 'general';

export interface PublicCheckoutLink {
  courseId: string;
  courseCode: string;
  courseTitle: string;
  providerName: string;
  paymentUrl: string;
  priceMxn: number;
  acceptedMethods: string;
}

export interface PublicStoreConfig {
  whatsappNumber: string;
  checkoutLinks: Record<string, PublicCheckoutLink>;
}

export function normalizeWhatsAppDigits(raw: string | undefined | null): string {
  if (!raw) return '';
  return raw.replace(/\D+/g, '');
}

const ENV_WHATSAPP_DIGITS = normalizeWhatsAppDigits(
  typeof import.meta !== 'undefined' && import.meta.env
    ? (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)
    : ''
);

let cachedStoreConfig: PublicStoreConfig | null = null;
let inflightStoreConfig: Promise<PublicStoreConfig> | null = null;

export function getConfiguredWhatsAppNumber(override?: string | null): string {
  const fromOverride = normalizeWhatsAppDigits(override);
  if (fromOverride.length >= 10) return fromOverride;
  const fromStore = normalizeWhatsAppDigits(cachedStoreConfig?.whatsappNumber);
  if (fromStore.length >= 10) return fromStore;
  if (ENV_WHATSAPP_DIGITS.length >= 10) return ENV_WHATSAPP_DIGITS;
  return OFFICIAL_WHATSAPP_NUMBER;
}

export function isWhatsAppConfigured(override?: string | null): boolean {
  return getConfiguredWhatsAppNumber(override).length >= 10;
}

export function buildCourseWhatsAppMessage(courseTitle: string): string {
  return `Hola, me interesa el programa ${courseTitle} de AULEVORA. ¿Podrían proporcionarme información?`;
}

export function buildSupportWhatsAppMessage(topic: SupportTopic): string {
  switch (topic) {
    case 'acceso':
      return 'Hola, necesito ayuda con el acceso a mis programas en el Campus de AULEVORA.';
    case 'compras':
      return 'Hola, tengo una duda sobre una compra o pago ($250 MXN) en AULEVORA.';
    case 'tecnico':
      return 'Hola, necesito soporte técnico dentro de la plataforma AULEVORA.';
    default:
      return DEFAULT_WHATSAPP_MESSAGE;
  }
}

export function buildWhatsAppUrl(
  message: string = DEFAULT_WHATSAPP_MESSAGE,
  overrideNumber?: string | null
): string {
  const digits = getConfiguredWhatsAppNumber(overrideNumber) || OFFICIAL_WHATSAPP_NUMBER;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export async function fetchPublicStoreConfig(forceRefresh = false): Promise<PublicStoreConfig> {
  if (!forceRefresh && cachedStoreConfig) return cachedStoreConfig;
  if (!forceRefresh && inflightStoreConfig) return inflightStoreConfig;

  inflightStoreConfig = fetch('/api/store/config')
    .then(async (res) => {
      if (!res.ok) {
        return { whatsappNumber: ENV_WHATSAPP_DIGITS, checkoutLinks: {} };
      }
      const data = (await res.json()) as Partial<PublicStoreConfig>;
      const merged: PublicStoreConfig = {
        whatsappNumber: normalizeWhatsAppDigits(data.whatsappNumber) || ENV_WHATSAPP_DIGITS,
        checkoutLinks: data.checkoutLinks && typeof data.checkoutLinks === 'object' ? data.checkoutLinks : {},
      };
      cachedStoreConfig = merged;
      return merged;
    })
    .catch(() => ({ whatsappNumber: ENV_WHATSAPP_DIGITS, checkoutLinks: {} }))
    .finally(() => {
      inflightStoreConfig = null;
    });

  return inflightStoreConfig;
}

export function savePendingPurchase(courseId: string): void {
  try {
    sessionStorage.setItem(PENDING_PURCHASE_STORAGE_KEY, courseId);
  } catch {
    // Ignore restricted storage environments
  }
}

export function peekPendingPurchase(): string | null {
  try {
    return sessionStorage.getItem(PENDING_PURCHASE_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function consumePendingPurchase(): string | null {
  try {
    const val = sessionStorage.getItem(PENDING_PURCHASE_STORAGE_KEY);
    if (val) sessionStorage.removeItem(PENDING_PURCHASE_STORAGE_KEY);
    return val;
  } catch {
    return null;
  }
}

/**
 * Builds an external checkout URL attaching non-sensitive reference metadata
 * (Firebase UID + Google email + AU course code) when supported by the provider URL.
 */
export function buildDirectCheckoutUrl(params: {
  basePaymentUrl: string;
  uid: string;
  email: string;
  courseCode: string;
}): string | null {
  try {
    const url = new URL(params.basePaymentUrl);
    if (url.protocol !== 'https:') return null;
    const orderRef = `${params.courseCode}_${params.uid}`;
    if (!url.searchParams.has('external_reference')) {
      url.searchParams.set('external_reference', orderRef);
    }
    if (params.email && !url.searchParams.has('prefilled_email')) {
      url.searchParams.set('prefilled_email', params.email.trim().toLowerCase());
    }
    return url.toString();
  } catch {
    return null;
  }
}
