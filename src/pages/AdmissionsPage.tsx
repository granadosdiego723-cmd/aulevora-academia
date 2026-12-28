import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ExternalLink, ShieldCheck, ShoppingBag } from 'lucide-react';
import { COURSES, getCourseById } from '../data/academyData';
import { useAuth } from '../context/AuthContext';
import {
  buildCourseWhatsAppMessage,
  buildDirectCheckoutUrl,
  buildWhatsAppUrl,
  fetchPublicStoreConfig,
  savePendingPurchase,
  type PublicStoreConfig,
} from '../config/aulevoraConfig';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import type { LegalDocSlug, PageRoute } from '../types/academy';

interface AdmissionsPageProps {
  preselectedCourseId?: string | null;
  onNavigate: (route: PageRoute) => void;
  onOpenLegalDoc?: (slug?: LegalDocSlug) => void;
}

/**
 * Direct Purchase & WhatsApp Hub — Zero manual enrollment forms.
 * Option A: Buy directly with Google Auth + course payment link ($250 MXN).
 * Option B: Talk directly on WhatsApp.
 */
export function AdmissionsPage({
  preselectedCourseId = null,
  onNavigate,
  onOpenLegalDoc,
}: AdmissionsPageProps) {
  const { user, rbacSession } = useAuth();
  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    preselectedCourseId && getCourseById(preselectedCourseId)
      ? preselectedCourseId
      : COURSES[0]?.id || ''
  );
  const [storeConfig, setStoreConfig] = useState<PublicStoreConfig>({
    whatsappNumber: '',
    checkoutLinks: {},
  });

  useEffect(() => {
    if (preselectedCourseId && getCourseById(preselectedCourseId)) {
      setSelectedCourseId(preselectedCourseId);
    }
  }, [preselectedCourseId]);

  useEffect(() => {
    void fetchPublicStoreConfig().then(setStoreConfig);
  }, []);

  const course = getCourseById(selectedCourseId) ?? COURSES[0];
  const checkoutLink = course ? storeConfig.checkoutLinks[course.code] : undefined;
  const waUrl = course
    ? buildWhatsAppUrl(buildCourseWhatsAppMessage(course.title), storeConfig.whatsappNumber)
    : null;

  const handleBuyNow = () => {
    if (!course) return;
    if (!user || !rbacSession) {
      savePendingPurchase(course.id);
      onNavigate('acceso');
      return;
    }
    if (!checkoutLink?.paymentUrl) return;
    const directUrl = buildDirectCheckoutUrl({
      basePaymentUrl: checkoutLink.paymentUrl,
      uid: rbacSession.uid,
      email: rbacSession.email,
      courseCode: course.code,
    });
    if (directUrl) {
      window.open(directUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#060913] text-[#F5F7FA] py-14 sm:py-20">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 space-y-10">
        <header className="nexus-surface rounded-3xl p-8 sm:p-10 space-y-4">
          <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
            Compra directa · Sin formularios de inscripción
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#FFFFFF]">
            Adquiere tu programa en AULEVORA ($250 MXN)
          </h1>
          <p className="text-sm sm:text-base text-[#C4CAD4] max-w-2xl leading-relaxed">
            No necesitas llenar solicitudes ni crear contraseñas. Inicia sesión con tu cuenta de
            Google, paga de forma segura mediante el proveedor externo o contáctanos por WhatsApp.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Course Selector */}
          <section className="lg:col-span-5 nexus-surface rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#FFFFFF]">
              1. Selecciona tu programa
            </h2>
            <div className="space-y-2">
              {COURSES.map((item) => {
                const active = item.id === course?.id;
                const hasLink = Boolean(storeConfig.checkoutLinks[item.code]?.paymentUrl);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedCourseId(item.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#1A2540] border-[#3B82F6] shadow-[0_0_20px_-10px_rgba(59,130,246,0.6)]'
                        : 'bg-[#0E1422] border-[#243049] hover:border-[#3B82F6]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tabular text-xs font-semibold text-[#60A5FA]">
                        {item.code}
                      </span>
                      <span className="font-mono-tabular text-xs font-bold text-[#FFFFFF]">
                        $250 MXN
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#FFFFFF] mt-1">{item.title}</p>
                    <p className="text-[11px] text-[#AEB8C6] mt-0.5">
                      {item.modules.length} módulos · 100 % Asíncrona ·{' '}
                      {hasLink ? 'Pago directo activo' : 'Disponible vía WhatsApp'}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Direct Purchase & WhatsApp Panel */}
          {course && (
            <section className="lg:col-span-7 nexus-surface rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2 pb-5 border-b border-[#243049]">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular">
                  <span className="px-2.5 py-1 rounded-md bg-[#2563EB]/20 text-[#60A5FA] font-semibold">
                    {course.code}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-[#DC2626]/20 text-[#F87171] font-semibold">
                    $250 MXN
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-[#0E1422] text-[#C4CAD4] border border-[#243049]">
                    100 % Asíncrona
                  </span>
                </div>
                <h2 className="font-display text-2xl font-bold text-[#FFFFFF]">{course.title}</h2>
                <p className="text-sm text-[#C4CAD4] leading-relaxed">{course.summary}</p>
              </div>

              {/* Google identity status */}
              <div className="rounded-xl bg-[#0E1422] border border-[#243049] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-xs font-mono-tabular uppercase text-[#60A5FA]">
                    Identidad del estudiante (Google)
                  </p>
                  {user && rbacSession ? (
                    <p className="text-sm text-[#FFFFFF] font-medium flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-[#34D399]" />
                      Conectado como {rbacSession.email}
                    </p>
                  ) : (
                    <p className="text-xs text-[#C4CAD4]">
                      Al pulsar &laquo;Comprar ahora&raquo; iniciarás sesión con Google y volverás
                      directamente a este programa.
                    </p>
                  )}
                </div>
                {!user && (
                  <button
                    type="button"
                    onClick={() => {
                      savePendingPurchase(course.id);
                      onNavigate('acceso');
                    }}
                    className="px-4 py-2 rounded-xl au-google-btn text-xs font-semibold shrink-0 cursor-pointer"
                  >
                    Continuar con Google
                  </button>
                )}
              </div>

              {/* Option A: Direct Purchase */}
              <div className="space-y-3">
                <p className="text-xs font-mono-tabular uppercase text-[#AEB8C6]">
                  Opción A — Compra directa
                </p>
                {checkoutLink?.paymentUrl ? (
                  <button
                    type="button"
                    onClick={handleBuyNow}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl au-btn-red text-sm sm:text-base font-semibold cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    {user
                      ? `Comprar ahora con ${checkoutLink.providerName} ($250 MXN)`
                      : 'Continuar con Google para Comprar ahora ($250 MXN)'}
                    <ExternalLink className="w-4 h-4" />
                  </button>
                ) : (
                  <div className="rounded-xl bg-[#0E1422] border border-[#243049] p-4 text-xs text-[#C4CAD4] space-y-1">
                    <p className="font-semibold text-[#FFFFFF]">
                      Enlace de pago directo pendiente de configuración para {course.code}
                    </p>
                    <p>
                      Por seguridad no mostramos enlaces vacíos. Puedes completar tu compra
                      directamente por WhatsApp o el administrador puede configurar el enlace en{' '}
                      <strong>AULEVORA ADMIN → Enlaces de pago</strong>.
                    </p>
                  </div>
                )}
              </div>

              {/* Option B: Direct WhatsApp */}
              <div className="space-y-3 pt-2 border-t border-[#243049]">
                <p className="text-xs font-mono-tabular uppercase text-[#AEB8C6]">
                  Opción B — Atención directa por WhatsApp
                </p>
                {waUrl ? (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl nexus-btn-primary text-sm font-semibold"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    HABLAR POR WHATSAPP SOBRE ESTE PROGRAMA
                    <ArrowRight className="w-4 h-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('contacto')}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl nexus-btn-secondary text-sm font-semibold cursor-pointer"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#60A5FA]" />
                    Ver canal de WhatsApp
                  </button>
                )}
              </div>

              <div className="pt-3 border-t border-[#243049] flex flex-wrap items-center justify-between gap-2 text-xs text-[#AEB8C6]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#60A5FA]" />
                  El acceso se activa tras verificar el pago real. Sin datos de tarjeta en AULEVORA.
                </span>
                {onOpenLegalDoc && (
                  <button
                    type="button"
                    onClick={() => onOpenLegalDoc('pagos-cancelaciones-reembolsos')}
                    className="text-[#60A5FA] hover:underline cursor-pointer"
                  >
                    Política de pagos y reembolsos
                  </button>
                )}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
