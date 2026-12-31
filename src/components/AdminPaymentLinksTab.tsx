import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Globe,
  HelpCircle,
  Landmark,
  Link2,
  Pause,
  Pencil,
  Play,
  Plus,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { COURSES } from '../data/academyData';
import {
  checkPaymentLinkUrlApi,
  deletePaymentLinkApi,
  getGeneralPaymentLinkAdminApi,
  saveGeneralPaymentLinkApi,
  savePaymentLinkApi,
  saveStoreConfigApi,
  saveTransferInstructionsApi,
} from '../services/salesService';
import { fetchPublicStoreConfig, OFFICIAL_WHATSAPP_NUMBER } from '../config/aulevoraConfig';
import { copyTextToClipboard } from '../utils/clipboard';
import type {
  PaymentLinkRecord,
  PaymentLinkStatus,
  TransferInstructionsRecord,
} from '../types/academy';

interface AdminPaymentLinksTabProps {
  paymentLinks: PaymentLinkRecord[];
  transferInstructions: TransferInstructionsRecord | null;
  onReload: () => Promise<void>;
  onFeedback: (msg: string) => void;
  onError: (msg: string) => void;
}

export function AdminPaymentLinksTab({
  paymentLinks,
  transferInstructions,
  onReload,
  onFeedback,
  onError,
}: AdminPaymentLinksTabProps) {
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [providerName, setProviderName] = useState('');
  const [paymentUrl, setPaymentUrl] = useState('');
  const [courseId, setCourseId] = useState(COURSES[0]?.id || '');
  const [priceMxn, setPriceMxn] = useState('250');
  const [acceptedMethods, setAcceptedMethods] = useState('Tarjeta y Transferencia');
  const [status, setStatus] = useState<PaymentLinkStatus>('active');
  const [notes, setNotes] = useState('');
  const [savingLink, setSavingLink] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [checkingId, setCheckingId] = useState<string | null>(null);
  const [linkHealth, setLinkHealth] = useState<
    Record<string, { reachable: boolean; statusCode: number }>
  >({});
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  useEffect(() => () => {
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
  }, []);

  // Transfer instructions state
  const [tEnabled, setTEnabled] = useState(transferInstructions?.enabled ?? false);
  const [tBeneficiary, setTBeneficiary] = useState(transferInstructions?.beneficiaryLabel ?? '');
  const [tBank, setTBank] = useState(transferInstructions?.bankName ?? '');
  const [tClabe, setTClabe] = useState(transferInstructions?.clabeOrAccount ?? '');
  const [tChannel, setTChannel] = useState(transferInstructions?.contactChannel ?? '');
  const [tInstructions, setTInstructions] = useState(transferInstructions?.instructions ?? '');
  const [savingTransfer, setSavingTransfer] = useState(false);

  // Official WhatsApp config state (auto-hydrated from persisted store config)
  const [waNumberInput, setWaNumberInput] = useState(OFFICIAL_WHATSAPP_NUMBER);
  const [savingWa, setSavingWa] = useState(false);

  // Centralized General Payment Link state (Priority 2 fallback for all AU courses)
  const [gProvider, setGProvider] = useState('');
  const [gUrl, setGUrl] = useState('');
  const [gPriceMxn, setGPriceMxn] = useState('250');
  const [gMethods, setGMethods] = useState('Tarjeta de crédito/débito y transferencia bancaria');
  const [gStatus, setGStatus] = useState<PaymentLinkStatus>('paused');
  const [gSupportsMetadata, setGSupportsMetadata] = useState(false);
  const [gDescription, setGDescription] = useState('');
  const [gHasSavedRecord, setGHasSavedRecord] = useState(false);
  const [savingGeneral, setSavingGeneral] = useState(false);
  const [showGeneralGuide, setShowGeneralGuide] = useState(false);

  const individualLinks = useMemo(
    () =>
      paymentLinks.filter(
        (l) => l.id !== 'general_default' && l.courseId !== 'general_default' && l.courseCode !== 'ALL_AU_8'
      ),
    [paymentLinks]
  );

  const generalActive = gHasSavedRecord && gStatus === 'active' && /^https:\/\/[^\s]+$/i.test(gUrl.trim());

  useEffect(() => {
    void fetchPublicStoreConfig(true).then((cfg) => {
      if (cfg.whatsappNumber) {
        setWaNumberInput(cfg.whatsappNumber);
      }
    });
    void getGeneralPaymentLinkAdminApi()
      .then((res) => {
        const gl = res.generalPaymentLink;
        if (gl) {
          setGProvider(gl.providerName);
          setGUrl(gl.paymentUrl);
          setGPriceMxn(String(gl.priceMxn || 250));
          setGMethods(gl.acceptedMethods || 'Tarjeta de crédito/débito y transferencia bancaria');
          setGStatus(gl.status === 'active' ? 'active' : 'paused');
          setGSupportsMetadata(Boolean(gl.supportsDynamicMetadata));
          setGDescription(gl.description || '');
          setGHasSavedRecord(true);
        }
      })
      .catch(() => {
        // Admin will configure when ready
      });
  }, []);

  const handleSaveGeneralLink = async (e: React.FormEvent, overrideStatus?: PaymentLinkStatus) => {
    e.preventDefault();
    const targetStatus = overrideStatus ?? gStatus;
    setSavingGeneral(true);
    try {
      const res = await saveGeneralPaymentLinkApi({
        providerName: gProvider.trim(),
        paymentUrl: gUrl.trim(),
        priceMxn: Number(gPriceMxn) || 250,
        acceptedMethods: gMethods.trim(),
        status: targetStatus,
        supportsDynamicMetadata: gSupportsMetadata,
        description: gDescription.trim(),
      });
      setGStatus(res.generalPaymentLink.status);
      setGHasSavedRecord(true);
      await fetchPublicStoreConfig(true);
      onFeedback(
        res.generalPaymentLink.status === 'active'
          ? 'Enlace general de pago guardado y ACTIVADO. Los programas sin enlace individual ya utilizan este enlace.'
          : 'Enlace general de pago guardado en estado PAUSADO (retirado de la tienda pública).'
      );
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'No se pudo guardar el enlace general de pago.');
    } finally {
      setSavingGeneral(false);
    }
  };

  const handleSaveWhatsApp = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingWa(true);
    try {
      const res = await saveStoreConfigApi({ whatsappNumber: waNumberInput });
      await fetchPublicStoreConfig(true);
      setWaNumberInput(res.whatsappNumber);
      onFeedback(
        `Número oficial de WhatsApp guardado y persistido en Firestore (+${res.whatsappNumber}).`
      );
    } catch (err) {
      onError(err instanceof Error ? err.message : 'No se pudo actualizar WhatsApp.');
    } finally {
      setSavingWa(false);
    }
  };

  const handleToggleLinkStatus = async (item: PaymentLinkRecord) => {
    const nextStatus: PaymentLinkStatus = item.status === 'active' ? 'paused' : 'active';
    setTogglingId(item.id);
    try {
      await savePaymentLinkApi({
        id: item.id,
        providerName: item.providerName,
        paymentUrl: item.paymentUrl,
        courseId: item.courseId,
        priceMxn: item.priceMxn,
        acceptedMethods: item.acceptedMethods,
        status: nextStatus,
        notes: item.notes,
      });
      await fetchPublicStoreConfig(true);
      onFeedback(
        nextStatus === 'active'
          ? `Enlace activado para ${item.courseCode}. Ya está visible en la tienda.`
          : `Enlace pausado para ${item.courseCode}. Se retiró de la tienda pública.`
      );
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'No se pudo cambiar el estado del enlace.');
    } finally {
      setTogglingId(null);
    }
  };

  const handleCheckUrl = async (id: string, url: string) => {
    setCheckingId(id);
    try {
      const res = await checkPaymentLinkUrlApi(url);
      setLinkHealth((prev) => ({
        ...prev,
        [id]: { reachable: res.reachable, statusCode: res.statusCode },
      }));
      onFeedback(
        res.reachable
          ? `Enlace verificado: responde correctamente (HTTP ${res.statusCode}).`
          : `Advertencia: el enlace no respondió como disponible (HTTP ${res.statusCode || 'sin respuesta'}).`
      );
    } catch (err) {
      onError(err instanceof Error ? err.message : 'No se pudo comprobar disponibilidad.');
    } finally {
      setCheckingId(null);
    }
  };

  const resetLinkForm = () => {
    setEditingId(undefined);
    setProviderName('');
    setPaymentUrl('');
    setCourseId(COURSES[0]?.id || '');
    setPriceMxn('250');
    setAcceptedMethods('Tarjeta y Transferencia');
    setStatus('active');
    setNotes('');
  };

  const handleEditLink = (item: PaymentLinkRecord) => {
    setEditingId(item.id);
    setProviderName(item.providerName);
    setPaymentUrl(item.paymentUrl);
    setCourseId(item.courseId);
    setPriceMxn(String(item.priceMxn));
    setAcceptedMethods(item.acceptedMethods);
    setStatus(item.status);
    setNotes(item.notes);
  };

  const handleSaveLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingLink(true);
    try {
      await savePaymentLinkApi({
        id: editingId,
        providerName: providerName.trim(),
        paymentUrl: paymentUrl.trim(),
        courseId,
        priceMxn: Number(priceMxn) || 250,
        acceptedMethods: acceptedMethods.trim(),
        status,
        notes: notes.trim(),
      });
      await fetchPublicStoreConfig(true);
      onFeedback(
        editingId
          ? 'Enlace externo de pago actualizado y sincronizado con la tienda.'
          : 'Enlace externo de pago guardado y sincronizado con la tienda.'
      );
      resetLinkForm();
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'No se pudo guardar el enlace de pago.');
    } finally {
      setSavingLink(false);
    }
  };

  const handleDeleteLink = async (item: PaymentLinkRecord) => {
    setDeletingId(item.id);
    try {
      await deletePaymentLinkApi(item.id);
      await fetchPublicStoreConfig(true);
      onFeedback(`Enlace de pago eliminado y retirado de la tienda (${item.providerName} — ${item.courseCode}).`);
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'No se pudo eliminar el enlace.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleCopy = async (id: string, text: string) => {
    const copied = await copyTextToClipboard(text);
    if (!copied) {
      onError('No se pudo copiar al portapapeles. Cópialo manualmente.');
      return;
    }
    setCopiedId(id);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
      copyTimerRef.current = null;
    }, 2000);
  };

  const handleSaveTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingTransfer(true);
    try {
      await saveTransferInstructionsApi({
        enabled: tEnabled,
        beneficiaryLabel: tBeneficiary.trim(),
        bankName: tBank.trim(),
        clabeOrAccount: tClabe.trim(),
        contactChannel: tChannel.trim(),
        instructions: tInstructions.trim(),
      });
      onFeedback('Instrucciones de transferencia guardadas correctamente.');
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error guardando instrucciones de transferencia.');
    } finally {
      setSavingTransfer(false);
    }
  };

  const copyTransferSnippet = () => {
    const snippet = [
      'Datos para pago por transferencia bancaria ($250 MXN):',
      tBeneficiary ? `• Beneficiario: ${tBeneficiary}` : null,
      tBank ? `• Banco: ${tBank}` : null,
      tClabe ? `• CLABE / Cuenta: ${tClabe}` : null,
      tChannel ? `• Envía tu comprobante y tu correo de Google a: ${tChannel}` : null,
      tInstructions ? `• Indicaciones: ${tInstructions}` : null,
      'Nota: El acceso al curso se habilita manualmente una vez verificado el depósito.',
    ]
      .filter(Boolean)
      .join('\n');
    void handleCopy('transfer-snippet', snippet);
  };

  const coursesUsingGeneral = useMemo(
    () =>
      COURSES.filter((c) => {
        const indiv = individualLinks.find((l) => l.courseId === c.id && l.status === 'active');
        return !indiv && generalActive;
      }),
    [individualLinks, generalActive]
  );

  return (
    <div className="space-y-8">
      {/* CENTRALIZED GENERAL PAYMENT LINK (PRIORITY 2 FALLBACK FOR ALL AU PROGRAMS) */}
      <section className="bg-[#10162B] border border-[#3B82F6]/45 rounded-2xl p-6 space-y-5 shadow-[0_0_32px_-16px_rgba(59,130,246,0.45)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Globe className="w-4 h-4 text-[#60A5FA]" />
              <h3 className="font-display text-lg font-bold text-[#FFFFFF]">
                ENLACE GENERAL DE PAGO (Todos los programas AU)
              </h3>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono-tabular uppercase border ${
                  generalActive
                    ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40'
                    : 'bg-amber-500/15 text-amber-200 border-amber-400/35'
                }`}
              >
                {generalActive ? 'Activo en tienda' : gHasSavedRecord ? 'Pausado' : 'Sin configurar'}
              </span>
            </div>
            <p className="text-xs text-[#C4CAD4] max-w-3xl leading-relaxed">
              Prioridad estricta: <strong className="text-white">1) Enlace individual activo</strong> del curso →{' '}
              <strong className="text-[#93C5FD]">2) Enlace general activo</strong> →{' '}
              <strong className="text-[#FCA5A5]">3) Compra deshabilitada y atención por WhatsApp (+52 220 469 8077)</strong>.
              Solo cuentas <code className="text-[#60A5FA]">SUPER_ADMIN</code> pueden modificar este enlace.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowGeneralGuide((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#090F20] border border-[#3B82F6]/40 text-xs font-medium text-[#93C5FD] hover:text-white cursor-pointer self-start shrink-0"
          >
            <HelpCircle className="w-4 h-4" />
            ¿Cómo agrego mi enlace general de pago?
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform ${showGeneralGuide ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        {/* 13-Step Operational Help Guide */}
        {showGeneralGuide && (
          <div className="rounded-xl bg-[#090F20] border border-[#3B82F6]/30 p-5 space-y-3 text-xs text-[#D6DEEC]">
            <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#60A5FA] font-semibold">
              Guía paso a paso: ¿Cómo agrego mi enlace general de pago?
            </p>
            <ol className="space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Ingresa a tu cuenta de propietario con rol <strong className="text-white">SUPER_ADMIN</strong>.</li>
              <li>Abre el panel <strong className="text-white">ADMINISTRACIÓN → ENLACES DE PAGO</strong>.</li>
              <li>En tu pasarela externa (Mercado Pago, Stripe, Clip, etc.) crea un enlace de pago en pesos mexicanos por <strong className="text-white">$250 MXN</strong>.</li>
              <li>Copia la dirección completa que inicie con <code className="text-[#93C5FD]">https://</code> (nunca uses direcciones locales ni con espacios).</li>
              <li>Pega el nombre del proveedor y la URL en la sección <strong className="text-white">ENLACE GENERAL DE PAGO</strong>.</li>
              <li>Verifica que el importe esperado muestre <strong className="text-white">$250 MXN</strong> y moneda <strong className="text-white">MXN</strong>.</li>
              <li>Indica los métodos aceptados (ej. Tarjeta de crédito/débito y transferencia bancaria).</li>
              <li>Selecciona la <strong className="text-white">Estrategia B (conciliación manual)</strong> si tu enlace es estático y no devuelve metadatos verificados de curso por webhook.</li>
              <li>Agrega una descripción interna clara para tu control administrativo (sin datos de tarjeta ni CVV).</li>
              <li>Pulsa <strong className="text-white">Probar enlace</strong> para confirmar respuesta HTTPS y ábrelo en una nueva pestaña para revisar el monto.</li>
              <li>Cambia el estado a <strong className="text-white">Activo</strong> y pulsa <strong className="text-white">Guardar enlace general</strong>.</li>
              <li>Comprueba en la tabla inferior qué programas heredan automáticamente el enlace general y cuáles mantienen enlace individual.</li>
              <li>Cuando un estudiante pague con enlace general estático, verifica su comprobante y correo de Google y habilita su programa desde <strong className="text-white">VENTAS Y ACCESOS → CONCEDER ACCESO</strong>.</li>
            </ol>
            <p className="rounded-lg bg-amber-950/35 border border-amber-400/35 px-3.5 py-2.5 text-amber-200 leading-relaxed">
              <strong>Advertencia de seguridad:</strong> Activar el enlace general de pago solo habilita el botón de redirección a tu pasarela externa. <strong>No verifica pagos automáticamente ni concede acceso automático</strong> sin verificación de pago real y coincidencia de curso y cuenta de Google.
            </p>
          </div>
        )}

        <form onSubmit={(e) => void handleSaveGeneralLink(e)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="gen-provider" className="block text-xs text-[#C4CAD4]">
                Nombre del proveedor *
              </label>
              <input
                id="gen-provider"
                type="text"
                required
                maxLength={80}
                placeholder="Ej. Mercado Pago, Stripe, Clip"
                value={gProvider}
                onChange={(e) => setGProvider(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F8FAFC] hairline-border"
              />
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <label htmlFor="gen-url" className="block text-xs text-[#C4CAD4]">
                URL general de pago (https://...) *
              </label>
              <input
                id="gen-url"
                type="url"
                required
                maxLength={500}
                placeholder="https://mpago.la/... o https://buy.stripe.com/..."
                value={gUrl}
                onChange={(e) => setGUrl(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F8FAFC] hairline-border"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="gen-price" className="block text-xs text-[#C4CAD4]">
                Importe esperado (MXN) *
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="gen-price"
                  type="number"
                  min={0}
                  max={100000}
                  required
                  value={gPriceMxn}
                  onChange={(e) => setGPriceMxn(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F8FAFC] hairline-border"
                />
                <span className="px-2.5 py-2 rounded-lg bg-[#090B14] border border-white/10 text-xs font-mono-tabular text-[#60A5FA] shrink-0">
                  MXN
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="gen-methods" className="block text-xs text-[#C4CAD4]">
                Métodos aceptados *
              </label>
              <input
                id="gen-methods"
                type="text"
                required
                maxLength={120}
                value={gMethods}
                onChange={(e) => setGMethods(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F8FAFC] hairline-border"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="gen-status" className="block text-xs text-[#C4CAD4]">
                Estado del enlace general
              </label>
              <select
                id="gen-status"
                value={gStatus}
                onChange={(e) => setGStatus(e.target.value as PaymentLinkStatus)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F8FAFC] hairline-border"
              >
                <option value="active">Activo (respaldo automático para cursos sin enlace propio)</option>
                <option value="paused">Pausado (oculto en la tienda pública)</option>
              </select>
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <label htmlFor="gen-strategy" className="block text-xs text-[#C4CAD4]">
                Identificación de curso y conciliación
              </label>
              <select
                id="gen-strategy"
                value={gSupportsMetadata ? 'A' : 'B'}
                onChange={(e) => setGSupportsMetadata(e.target.value === 'A')}
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F8FAFC] hairline-border"
              >
                <option value="B">
                  Estrategia B (Recomendada): Enlace estático sin parámetros inventados — conciliación manual antes de habilitar acceso
                </option>
                <option value="A">
                  Estrategia A: Proveedor compatible con external_reference y prefilled_email verificados por webhook
                </option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="gen-desc" className="block text-xs text-[#C4CAD4]">
                Descripción interna
              </label>
              <input
                id="gen-desc"
                type="text"
                maxLength={320}
                placeholder="Ej. Checkout general $250 MXN para programas AU"
                value={gDescription}
                onChange={(e) => setGDescription(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F8FAFC] hairline-border"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="submit"
              disabled={savingGeneral}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl nexus-btn-primary text-xs sm:text-sm font-semibold cursor-pointer disabled:opacity-50"
            >
              {savingGeneral ? 'Guardando...' : 'Guardar enlace general'}
            </button>

            {gHasSavedRecord && (
              <button
                type="button"
                disabled={savingGeneral}
                onClick={(e) => void handleSaveGeneralLink(e, gStatus === 'active' ? 'paused' : 'active')}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-medium cursor-pointer border disabled:opacity-50 ${
                  gStatus === 'active'
                    ? 'bg-amber-500/15 text-amber-200 border-amber-400/40 hover:bg-amber-500/25'
                    : 'bg-emerald-500/15 text-emerald-200 border-emerald-400/40 hover:bg-emerald-500/25'
                }`}
              >
                {gStatus === 'active' ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    Pausar enlace general
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    Activar enlace general
                  </>
                )}
              </button>
            )}

            {gUrl.trim() && (
              <>
                <button
                  type="button"
                  disabled={checkingId === 'general_default'}
                  onClick={() => void handleCheckUrl('general_default', gUrl.trim())}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#090B14] hairline-border text-xs text-[#C4CAD4] hover:text-white cursor-pointer disabled:opacity-50"
                >
                  <Activity className="w-3.5 h-3.5 text-[#60A5FA]" />
                  {checkingId === 'general_default'
                    ? 'Probando...'
                    : linkHealth['general_default']
                    ? linkHealth['general_default'].reachable
                      ? `Probar enlace: OK (${linkHealth['general_default'].statusCode})`
                      : `Fallo (${linkHealth['general_default'].statusCode || 'ERR'})`
                    : 'Probar enlace'}
                </button>
                <button
                  type="button"
                  onClick={() => void handleCopy('general_default', gUrl.trim())}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#090B14] hairline-border text-xs text-[#60A5FA] hover:text-white cursor-pointer"
                >
                  {copiedId === 'general_default' ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copiar enlace
                    </>
                  )}
                </button>
                <a
                  href={gUrl.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#090B14] hairline-border text-xs text-[#C4CAD4] hover:text-white"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Abrir
                </a>
              </>
            )}
          </div>
        </form>

        {/* Live list of programs inheriting General Link */}
        <div className="rounded-xl bg-[#090F20] border border-white/10 p-4 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-mono-tabular uppercase text-[#93C5FD]">
              Programas que usan actualmente el enlace general ({coursesUsingGeneral.length}/{COURSES.length})
            </span>
            <span className="text-[#AEB8C6]">
              Los programas con enlace individual activo siempre tienen prioridad.
            </span>
          </div>
          {coursesUsingGeneral.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {coursesUsingGeneral.map((c) => (
                <span
                  key={c.id}
                  className="px-2.5 py-1 rounded-md bg-[#132245] border border-[#3B82F6]/35 text-[11px] font-mono-tabular text-[#E2E8F5]"
                >
                  {c.code} · {c.title}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#9BA8C7]">
              {generalActive
                ? 'Todos los programas cuentan con un enlace individual activo.'
                : 'El enlace general está pausado o sin configurar; actualmente solo los cursos con enlace individual activo tienen compra directa.'}
            </p>
          )}
        </div>
      </section>

      {/* Official WhatsApp Configuration + Course Link Coverage */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form
          onSubmit={handleSaveWhatsApp}
          className="bg-[#101426] hairline-border rounded-2xl p-6 space-y-4"
        >
          <h3 className="font-display text-base font-semibold text-[#FFFFFF]">
            Configuración de WhatsApp oficial
          </h3>
          <p className="text-xs text-[#C4CAD4]">
            Número oficial actual en formato internacional sin espacios ni signos (ej.{' '}
            <code className="text-[#60A5FA]">522204698077</code>). Se guarda en Firestore y se
            refleja en encabezado, pie de página, tarjetas, Campus y botón flotante.
          </p>
          <input
            type="text"
            maxLength={18}
            placeholder="522204698077"
            value={waNumberInput}
            onChange={(e) => setWaNumberInput(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg border bg-[#090B14] text-[#FFFFFF]"
          />
          <button
            type="submit"
            disabled={savingWa}
            className="px-4 py-2 rounded-xl nexus-btn-primary text-xs font-semibold cursor-pointer disabled:opacity-50"
          >
            {savingWa ? 'Guardando...' : 'Guardar número de WhatsApp'}
          </button>
        </form>

        <div className="bg-[#101426] hairline-border rounded-2xl p-6 space-y-3">
          <h3 className="font-display text-base font-semibold text-[#FFFFFF]">
            Cobertura efectiva de pago (11 programas AU)
          </h3>
          <p className="text-xs text-[#C4CAD4]">
            Haz clic en cualquier programa para crear o editar su enlace individual ($250 MXN).
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {COURSES.map((c) => {
              const existingForCourse = individualLinks.find((l) => l.courseId === c.id);
              const activeIndiv = existingForCourse?.status === 'active';
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    if (existingForCourse) {
                      handleEditLink(existingForCourse);
                    } else {
                      resetLinkForm();
                      setCourseId(c.id);
                    }
                  }}
                  className="px-3 py-2 rounded-lg bg-[#0E1422] hover:bg-[#162038] border border-[#243049] hover:border-[#3B82F6]/60 flex items-center justify-between gap-2 text-left cursor-pointer transition-colors"
                >
                  <span className="font-mono-tabular text-[#FFFFFF]">{c.code}</span>
                  <span
                    className={
                      activeIndiv
                        ? 'text-[#34D399] font-semibold'
                        : generalActive
                        ? 'text-[#60A5FA] font-semibold'
                        : 'text-[#F87171]'
                    }
                  >
                    {activeIndiv ? 'Individual' : generalActive ? 'General' : existingForCourse ? 'Pausado' : 'WhatsApp'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Security reminder */}
      <div className="p-4 rounded-xl bg-[#101426] hairline-border border-[#3B82F6]/35 flex items-start gap-3">
        <ShieldAlert className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
        <p className="text-xs text-[#C4CAD4] leading-relaxed">
          Los pagos con tarjeta se procesan exclusivamente en el proveedor externo (ej. Mercado Pago,
          Stripe, Clip). <strong className="text-[#FFFFFF]">Nunca almacenes números de tarjeta, códigos CVV ni credenciales bancarias.</strong>{' '}
          Enviar un comprobante no concede acceso automático: confirma siempre el depósito antes de habilitar un curso.
        </p>
      </div>

      {/* Form: Add / Edit Payment Link */}
      <form
        onSubmit={handleSaveLink}
        className="bg-[#101426] hairline-border rounded-2xl p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Link2 className="w-4 h-4 text-[#60A5FA]" />
            <h3 className="font-display text-base font-semibold text-[#FFFFFF]">
              {editingId ? 'Editar enlace externo de pago' : 'Registrar enlace externo de pago'}
            </h3>
          </div>
          {editingId && (
            <button
              type="button"
              onClick={resetLinkForm}
              className="text-xs text-[#9BA3BE] hover:text-[#F4F5FA] cursor-pointer"
            >
              Cancelar edición
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="pl-provider" className="block text-xs text-[#9BA3BE]">
              Nombre del proveedor *
            </label>
            <input
              id="pl-provider"
              type="text"
              required
              maxLength={80}
              placeholder="Ej. Mercado Pago, Stripe, Clip"
              value={providerName}
              onChange={(e) => setProviderName(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="pl-course" className="block text-xs text-[#9BA3BE]">
              Programa correspondiente *
            </label>
            <select
              id="pl-course"
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
            >
              {COURSES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.code} — {c.title}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="pl-price" className="block text-xs text-[#9BA3BE]">
              Precio en MXN *
            </label>
            <input
              id="pl-price"
              type="number"
              min={0}
              max={100000}
              required
              value={priceMxn}
              onChange={(e) => setPriceMxn(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
            />
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <label htmlFor="pl-url" className="block text-xs text-[#9BA3BE]">
              Enlace de pago (https://...) *
            </label>
            <input
              id="pl-url"
              type="url"
              required
              maxLength={500}
              placeholder="https://mpago.la/..."
              value={paymentUrl}
              onChange={(e) => setPaymentUrl(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="pl-status" className="block text-xs text-[#9BA3BE]">
              Estado del enlace
            </label>
            <select
              id="pl-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as PaymentLinkStatus)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
            >
              <option value="active">Activo (listo para compartir)</option>
              <option value="paused">Pausado</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="pl-methods" className="block text-xs text-[#9BA3BE]">
              Métodos admitidos *
            </label>
            <input
              id="pl-methods"
              type="text"
              required
              maxLength={120}
              value={acceptedMethods}
              onChange={(e) => setAcceptedMethods(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
            />
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <label htmlFor="pl-notes" className="block text-xs text-[#9BA3BE]">
              Observaciones administrativas
            </label>
            <input
              id="pl-notes"
              type="text"
              maxLength={400}
              placeholder="Notas internas sobre comisiones, vigencia o referencia..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={savingLink}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl nexus-btn-primary text-sm font-medium cursor-pointer disabled:opacity-50"
        >
          <Plus className="w-4 h-4" />
          {savingLink ? 'Guardando...' : editingId ? 'Actualizar enlace' : 'Guardar enlace de pago'}
        </button>
      </form>

      {/* Saved Individual Payment Links List */}
      <section className="bg-[#101426] hairline-border rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-[rgba(244,245,250,0.09)] flex items-center justify-between gap-3">
          <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
            Enlaces individuales por programa ({individualLinks.length})
          </h3>
          <span className="font-mono-tabular text-[11px] text-[#00E5FF]">
            Prioridad 1 · Precio referencia: $250 MXN
          </span>
        </div>

        {individualLinks.length === 0 ? (
          <div className="p-8 text-sm text-[#9BA3BE]">
            Aún no has registrado enlaces individuales por programa. Puedes usar el Enlace General superior o registrar enlaces dedicados por curso cuando desees sobrescribirlo.
          </div>
        ) : (
          <div className="divide-y divide-[rgba(244,245,250,0.08)]">
            {individualLinks.map((item) => (
              <div
                key={item.id}
                className="p-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-tabular text-xs text-[#00E5FF]">
                      {item.courseCode}
                    </span>
                    <span className="text-sm font-semibold text-[#F4F5FA]">{item.courseTitle}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono-tabular uppercase ${
                        item.status === 'active'
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                          : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                      }`}
                    >
                      {item.status === 'active' ? 'Activo' : 'Pausado'}
                    </span>
                  </div>
                  <p className="text-xs text-[#9BA3BE]">
                    Proveedor: <span className="text-[#F4F5FA]">{item.providerName}</span> ·{' '}
                    <span className="text-[#00E5FF] font-semibold">${item.priceMxn} MXN</span> ·
                    Métodos: {item.acceptedMethods}
                  </p>
                  <p className="font-mono-tabular text-[11px] text-[#9BA3BE]/90 truncate">
                    {item.paymentUrl}
                  </p>
                  {item.notes && <p className="text-xs text-[#9BA3BE]/80">{item.notes}</p>}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={togglingId === item.id}
                    onClick={() => void handleToggleLinkStatus(item)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium cursor-pointer disabled:opacity-50 border ${
                      item.status === 'active'
                        ? 'bg-amber-500/10 text-amber-200 border-amber-500/35 hover:bg-amber-500/20'
                        : 'bg-emerald-500/10 text-emerald-200 border-emerald-500/35 hover:bg-emerald-500/20'
                    }`}
                  >
                    {item.status === 'active' ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        Pausar
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        Activar
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    disabled={checkingId === item.id}
                    onClick={() => void handleCheckUrl(item.id, item.paymentUrl)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#090B14] hairline-border text-xs text-[#C4CAD4] hover:text-[#FFFFFF] hover:border-[#3B82F6]/60 cursor-pointer disabled:opacity-50"
                    title="Comprobar disponibilidad HTTP del enlace"
                  >
                    <Activity className="w-3.5 h-3.5 text-[#60A5FA]" />
                    {checkingId === item.id
                      ? 'Probando...'
                      : linkHealth[item.id]
                        ? linkHealth[item.id].reachable
                          ? `OK (${linkHealth[item.id].statusCode})`
                          : `Fallo (${linkHealth[item.id].statusCode || 'ERR'})`
                        : 'Comprobar'}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleCopy(item.id, item.paymentUrl)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#090B14] hairline-border text-xs text-[#60A5FA] hover:border-[#3B82F6]/60 cursor-pointer"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copiar
                      </>
                    )}
                  </button>
                  <a
                    href={item.paymentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-[#090B14] hairline-border text-xs text-[#C4CAD4] hover:text-[#FFFFFF]"
                    title="Abrir enlace"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleEditLink(item)}
                    className="p-2 rounded-lg bg-[#090B14] hairline-border text-[#C4CAD4] hover:text-[#FFFFFF] cursor-pointer"
                    aria-label="Editar enlace"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={deletingId === item.id}
                    onClick={() => void handleDeleteLink(item)}
                    className="p-2 rounded-lg bg-[#090B14] hairline-border text-[#C4CAD4] hover:text-[#F87171] cursor-pointer disabled:opacity-50"
                    aria-label="Eliminar enlace"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Manual Transfer Instructions Configuration */}
      <form
        onSubmit={handleSaveTransfer}
        className="bg-[#101426] hairline-border rounded-2xl p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Landmark className="w-4 h-4 text-[#60A5FA]" />
            <h3 className="font-display text-base font-semibold text-[#FFFFFF]">
              Instrucciones de pago por transferencia bancaria
            </h3>
          </div>
          <button
            type="button"
            onClick={copyTransferSnippet}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#090B14] hairline-border text-xs text-[#60A5FA] cursor-pointer"
          >
            {copiedId === 'transfer-snippet' ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Instrucciones copiadas
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copiar datos para cliente
              </>
            )}
          </button>
        </div>

        <label className="inline-flex items-center gap-2 text-xs text-[#F4F5FA] cursor-pointer">
          <input
            type="checkbox"
            checked={tEnabled}
            onChange={(e) => setTEnabled(e.target.checked)}
            className="rounded"
          />
          Habilitar instrucciones de transferencia para uso administrativo
        </label>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="tr-ben" className="block text-xs text-[#9BA3BE]">
              Beneficiario (configurado por el administrador)
            </label>
            <input
              id="tr-ben"
              type="text"
              maxLength={140}
              value={tBeneficiary}
              onChange={(e) => setTBeneficiary(e.target.value)}
              placeholder="Nombre o razón social configurada por ti"
              className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="tr-bank" className="block text-xs text-[#9BA3BE]">
              Banco
            </label>
            <input
              id="tr-bank"
              type="text"
              maxLength={100}
              value={tBank}
              onChange={(e) => setTBank(e.target.value)}
              placeholder="Ej. BBVA, Nu, STP..."
              className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="tr-clabe" className="block text-xs text-[#9BA3BE]">
              CLABE o número de cuenta (opcional)
            </label>
            <input
              id="tr-clabe"
              type="text"
              maxLength={80}
              value={tClabe}
              onChange={(e) => setTClabe(e.target.value)}
              placeholder="18 dígitos CLABE"
              className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="tr-channel" className="block text-xs text-[#9BA3BE]">
              Canal donde el cliente envía su comprobante
            </label>
            <input
              id="tr-channel"
              type="text"
              maxLength={160}
              value={tChannel}
              onChange={(e) => setTChannel(e.target.value)}
              placeholder="Ej. WhatsApp oficial o Instagram DM"
              className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
            />
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <label htmlFor="tr-inst" className="block text-xs text-[#9BA3BE]">
              Indicaciones adicionales
            </label>
            <textarea
              id="tr-inst"
              rows={3}
              maxLength={1200}
              value={tInstructions}
              onChange={(e) => setTInstructions(e.target.value)}
              placeholder="Ej. Coloca tu nombre y código del curso en el concepto. Envía comprobante junto con el correo de Google que usarás para entrar."
              className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={savingTransfer}
          className="px-5 py-2.5 rounded-xl nexus-btn-primary text-sm font-medium text-[#FFFFFF] cursor-pointer disabled:opacity-50"
        >
          {savingTransfer ? 'Guardando...' : 'Guardar instrucciones de transferencia'}
        </button>
      </form>
    </div>
  );
}
