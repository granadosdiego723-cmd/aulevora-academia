import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Landmark,
  Link2,
  Pencil,
  Plus,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { COURSES } from '../data/academyData';
import {
  deletePaymentLinkApi,
  savePaymentLinkApi,
  saveStoreConfigApi,
  saveTransferInstructionsApi,
} from '../services/salesService';
import { fetchPublicStoreConfig } from '../config/aulevoraConfig';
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
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Transfer instructions state
  const [tEnabled, setTEnabled] = useState(transferInstructions?.enabled ?? false);
  const [tBeneficiary, setTBeneficiary] = useState(transferInstructions?.beneficiaryLabel ?? '');
  const [tBank, setTBank] = useState(transferInstructions?.bankName ?? '');
  const [tClabe, setTClabe] = useState(transferInstructions?.clabeOrAccount ?? '');
  const [tChannel, setTChannel] = useState(transferInstructions?.contactChannel ?? '');
  const [tInstructions, setTInstructions] = useState(transferInstructions?.instructions ?? '');
  const [savingTransfer, setSavingTransfer] = useState(false);

  // Official WhatsApp config state
  const [waNumberInput, setWaNumberInput] = useState('');
  const [savingWa, setSavingWa] = useState(false);

  const handleSaveWhatsApp = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingWa(true);
    try {
      const res = await saveStoreConfigApi({ whatsappNumber: waNumberInput });
      await fetchPublicStoreConfig(true);
      onFeedback(
        res.whatsappNumber
          ? `Número oficial de WhatsApp actualizado (${res.whatsappNumber}).`
          : 'Número oficial de WhatsApp limpiado.'
      );
    } catch (err) {
      onError(err instanceof Error ? err.message : 'No se pudo actualizar WhatsApp.');
    } finally {
      setSavingWa(false);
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
      onFeedback(
        editingId
          ? 'Enlace externo de pago actualizado correctamente.'
          : 'Enlace externo de pago guardado y listo para compartir.'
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
      onFeedback(`Enlace de pago eliminado (${item.providerName} — ${item.courseCode}).`);
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'No se pudo eliminar el enlace.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      onError('No se pudo copiar al portapapeles. Cópialo manualmente.');
    }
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

  return (
    <div className="space-y-8">
      {/* Official WhatsApp Configuration + 8-Course Link Coverage */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form
          onSubmit={handleSaveWhatsApp}
          className="bg-[#101426] hairline-border rounded-2xl p-6 space-y-4"
        >
          <h3 className="font-display text-base font-semibold text-[#FFFFFF]">
            Configuración de WhatsApp oficial
          </h3>
          <p className="text-xs text-[#C4CAD4]">
            Centraliza <code className="text-[#60A5FA]">[NUMERO_WHATSAPP_OFICIAL]</code> en formato
            internacional sin espacios ni signos (ej. <code>5215512345678</code>). Se reflejará en
            encabezado, pie de página, tarjetas y botón flotante.
          </p>
          <input
            type="text"
            maxLength={18}
            placeholder="521XXXXXXXXXX"
            value={waNumberInput}
            onChange={(e) => setWaNumberInput(e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg border"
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
            Estado de enlaces de compra directa (8 programas AU)
          </h3>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {COURSES.map((c) => {
              const active = paymentLinks.some(
                (l) => l.courseId === c.id && l.status === 'active'
              );
              return (
                <div
                  key={c.id}
                  className="px-3 py-2 rounded-lg bg-[#0E1422] border border-[#243049] flex items-center justify-between gap-2"
                >
                  <span className="font-mono-tabular text-[#FFFFFF]">{c.code}</span>
                  <span className={active ? 'text-[#34D399] font-semibold' : 'text-[#F87171]'}>
                    {active ? 'Activo' : 'Falta enlace'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Security reminder */}
      <div className="p-4 rounded-xl bg-[#101426] hairline-border border-[#00E5FF]/30 flex items-start gap-3">
        <ShieldAlert className="w-4 h-4 text-[#00E5FF] shrink-0 mt-0.5" />
        <p className="text-xs text-[#9BA3BE] leading-relaxed">
          Los pagos con tarjeta se procesan exclusivamente en el proveedor externo (ej. Mercado Pago,
          Stripe, Clip). <strong className="text-[#F4F5FA]">Nunca almacenes números de tarjeta, códigos CVV ni credenciales bancarias.</strong>{' '}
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
            <Link2 className="w-4 h-4 text-[#00E5FF]" />
            <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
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

      {/* Saved Payment Links List */}
      <section className="bg-[#101426] hairline-border rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-[rgba(244,245,250,0.09)] flex items-center justify-between gap-3">
          <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
            Enlaces de pago guardados ({paymentLinks.length})
          </h3>
          <span className="font-mono-tabular text-[11px] text-[#00E5FF]">
            Precio referencia: $250 MXN
          </span>
        </div>

        {paymentLinks.length === 0 ? (
          <div className="p-8 text-sm text-[#9BA3BE]">
            Aún no has registrado enlaces externos de pago. Agrega los enlaces de tu pasarela (Mercado
            Pago, Stripe, Clip, etc.) para copiarlos y enviarlos por WhatsApp, Instagram o correo.
          </div>
        ) : (
          <div className="divide-y divide-[rgba(244,245,250,0.08)]">
            {paymentLinks.map((item) => (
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
                    onClick={() => void handleCopy(item.id, item.paymentUrl)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#090B14] hairline-border text-xs text-[#00E5FF] hover:border-[#00E5FF]/60 cursor-pointer"
                  >
                    {copiedId === item.id ? (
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
                    href={item.paymentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-[#090B14] hairline-border text-xs text-[#9BA3BE] hover:text-[#F4F5FA]"
                    title="Abrir enlace"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleEditLink(item)}
                    className="p-2 rounded-lg bg-[#090B14] hairline-border text-[#9BA3BE] hover:text-[#F4F5FA] cursor-pointer"
                    aria-label="Editar enlace"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={deletingId === item.id}
                    onClick={() => void handleDeleteLink(item)}
                    className="p-2 rounded-lg bg-[#090B14] hairline-border text-[#9BA3BE] hover:text-[#FF8A8A] cursor-pointer disabled:opacity-50"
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
            <Landmark className="w-4 h-4 text-[#C83DFF]" />
            <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
              Instrucciones de pago por transferencia bancaria
            </h3>
          </div>
          <button
            type="button"
            onClick={copyTransferSnippet}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#090B14] hairline-border text-xs text-[#00E5FF] cursor-pointer"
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
          className="px-5 py-2.5 rounded-xl bg-[#7653D6] hover:bg-[#8765E5] text-sm font-medium text-[#F4F5FA] cursor-pointer disabled:opacity-50"
        >
          {savingTransfer ? 'Guardando...' : 'Guardar instrucciones de transferencia'}
        </button>
      </form>
    </div>
  );
}
