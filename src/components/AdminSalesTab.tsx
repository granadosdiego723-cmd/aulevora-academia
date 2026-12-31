import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  KeyRound,
  MessageSquare,
  Plus,
  Search,
  ShieldCheck,
  UserCheck,
  XCircle,
} from 'lucide-react';
import { COURSES } from '../data/academyData';
import {
  createSalesRequestApi,
  grantSalesAccessApi,
  revokeSalesAccessApi,
  updateSalesPaymentApi,
} from '../services/salesService';
import { copyTextToClipboard } from '../utils/clipboard';
import type {
  CourseAuthorizationRecord,
  PaymentLinkRecord,
  SalesAccessStatus,
  SalesPaymentMethod,
  SalesPaymentStatus,
  SalesRequestRecord,
  UserProfileRecord,
} from '../types/academy';

interface AdminSalesTabProps {
  salesRequests: SalesRequestRecord[];
  paymentLinks: PaymentLinkRecord[];
  users: UserProfileRecord[];
  allAuthorizations: CourseAuthorizationRecord[];
  onReload: () => Promise<void>;
  onFeedback: (msg: string) => void;
  onError: (msg: string) => void;
}

type SalesSubTab = 'requests' | 'payments' | 'assign' | 'history' | 'templates';

const ACCESS_STATUS_LABELS: Record<SalesAccessStatus, string> = {
  solicitud_recibida: 'Solicitud recibida',
  pago_pendiente: 'Pago pendiente',
  pago_en_revision: 'Pago en revisión',
  pago_confirmado: 'Pago confirmado',
  acceso_pendiente_cuenta: 'Acceso pendiente de cuenta',
  acceso_concedido: 'Acceso concedido',
  acceso_revocado: 'Acceso revocado',
  reembolso_registrado: 'Reembolso registrado',
};

const PAYMENT_STATUS_LABELS: Record<SalesPaymentStatus, string> = {
  pending: 'Pendiente',
  in_review: 'En revisión',
  confirmed: 'Confirmado',
  rejected: 'Comprobante rechazado',
  refunded: 'Reembolsado',
};

function formatDate(d: Date | null | undefined): string {
  if (!d) return '—';
  return new Intl.DateTimeFormat('es-MX', { dateStyle: 'short', timeStyle: 'short' }).format(d);
}

export function AdminSalesTab({
  salesRequests,
  paymentLinks,
  users,
  allAuthorizations,
  onReload,
  onFeedback,
  onError,
}: AdminSalesTabProps) {
  const [subTab, setSubTab] = useState<SalesSubTab>('requests');
  const [searchQuery, setSearchQuery] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);

  // New sales request form
  const [reqName, setReqName] = useState('');
  const [reqEmail, setReqEmail] = useState('');
  const [reqCourseId, setReqCourseId] = useState(COURSES[0]?.id || '');
  const [reqPriceMxn, setReqPriceMxn] = useState('250');
  const [reqMethod, setReqMethod] = useState<SalesPaymentMethod>('Tarjeta (enlace externo)');
  const [reqRef, setReqRef] = useState('');
  const [reqExemption, setReqExemption] = useState(false);
  const [reqNotes, setReqNotes] = useState('');

  // Payment reference inline edits
  const [refDrafts, setRefDrafts] = useState<Record<string, string>>({});

  // Assign course section state
  const [accountEmailSearch, setAccountEmailSearch] = useState('');
  const [selectedUserUid, setSelectedUserUid] = useState('');
  const [selectedRequestId, setSelectedRequestId] = useState('');
  const [confirmingGrantId, setConfirmingGrantId] = useState<string | null>(null);

  // Revoke reason draft
  const [revokeReasonDraft, setRevokeReasonDraft] = useState<Record<string, string>>({});

  // Editable message templates
  const [templateCourseId, setTemplateCourseId] = useState(COURSES[0]?.id || '');
  const [templateStudentName, setTemplateStudentName] = useState('[Nombre]');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  useEffect(() => () => {
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
  }, []);

  const selectedTemplateCourse = useMemo(
    () => COURSES.find((c) => c.id === templateCourseId) ?? COURSES[0],
    [templateCourseId]
  );
  const matchingPayLink = useMemo(
    () =>
      paymentLinks.find((l) => l.courseId === templateCourseId && l.status === 'active')
        ?.paymentUrl || '[PEGAR ENLACE DE PAGO EXTERNO]',
    [paymentLinks, templateCourseId]
  );

  const platformUrl =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://aulevora.com';

  const defaultTemplates = useMemo(
    () => ({
      info: `Hola ${templateStudentName}, gracias por tu interés en AULEVORA.\n\nPrograma: ${selectedTemplateCourse?.title || ''} (${selectedTemplateCourse?.code || ''})\nDescripción: ${selectedTemplateCourse?.summary || ''}\nPrecio individual: $250 MXN (pago único por programa).\n\nEnlace de pago: ${matchingPayLink}\n\nUna vez realizado tu pago, envíame el comprobante o referencia junto con el correo electrónico de Google que usarás para entrar a tu campus.`,
      confirm: `Hola ${templateStudentName}, confirmamos la recepción y verificación de tu pago ($250 MXN) para ${selectedTemplateCourse?.title || ''}.\n\nPara habilitar tu curso, ingresa a la plataforma y regístrate o inicia sesión con tu cuenta de Google usando exactamente el correo que nos indicaste:\n${platformUrl}/#/acceso\n\nAvísame en cuanto inicies sesión para activar tu acceso.`,
      enabled: `Hola ${templateStudentName}, ¡listo! Tu acceso al programa "${selectedTemplateCourse?.title || ''}" (${selectedTemplateCourse?.code || ''}) ya está habilitado en tu campus personal de AULEVORA.\n\nIngresa aquí con tu cuenta de Google:\n${platformUrl}/#/campus\n\nTu progreso, lecciones y actividades se guardarán automáticamente en tu cuenta.`,
    }),
    [templateStudentName, selectedTemplateCourse, matchingPayLink, platformUrl]
  );

  const [customTemplates, setCustomTemplates] = useState<Partial<Record<'info' | 'confirm' | 'enabled', string>>>({});

  // Summary metrics
  const metrics = useMemo(() => {
    const nuevas = salesRequests.filter((r) => r.accessStatus === 'solicitud_recibida' || r.paymentStatus === 'pending').length;
    const enRevision = salesRequests.filter((r) => r.paymentStatus === 'in_review').length;
    const confirmados = salesRequests.filter((r) => r.paymentStatus === 'confirmed').length;
    const pendientesCuenta = salesRequests.filter(
      (r) =>
        r.accessStatus === 'acceso_pendiente_cuenta' ||
        (r.paymentStatus === 'confirmed' && r.accessStatus !== 'acceso_concedido' && r.accessStatus !== 'acceso_revocado')
    ).length;
    const estudiantesActivos = users.filter((u) => u.role === 'STUDENT' && u.status === 'active').length;
    const cursosVendidos = salesRequests.filter((r) => r.accessStatus === 'acceso_concedido').length;
    return { nuevas, enRevision, confirmados, pendientesCuenta, estudiantesActivos, cursosVendidos };
  }, [salesRequests, users]);

  const filteredRequests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return salesRequests;
    return salesRequests.filter(
      (r) =>
        r.studentName.toLowerCase().includes(q) ||
        r.studentEmail.toLowerCase().includes(q) ||
        r.courseCode.toLowerCase().includes(q) ||
        r.courseTitle.toLowerCase().includes(q) ||
        r.paymentReference.toLowerCase().includes(q)
    );
  }, [salesRequests, searchQuery]);

  const matchingAccounts = useMemo(() => {
    const q = accountEmailSearch.trim().toLowerCase();
    const candidates = users.filter((u) => u.role === 'STUDENT' || u.role === 'INSTRUCTOR');
    if (!q) return candidates.slice(0, 20);
    return candidates.filter(
      (u) => u.email.toLowerCase().includes(q) || u.displayName.toLowerCase().includes(q)
    );
  }, [users, accountEmailSearch]);

  const selectedAccount = useMemo(
    () => users.find((u) => u.uid === selectedUserUid) ?? null,
    [users, selectedUserUid]
  );

  const selectedRequest = useMemo(
    () => salesRequests.find((r) => r.id === selectedRequestId) ?? null,
    [salesRequests, selectedRequestId]
  );

  const emailMismatch = Boolean(
    selectedAccount &&
      selectedRequest &&
      selectedAccount.email.trim().toLowerCase() !== selectedRequest.studentEmail.trim().toLowerCase()
  );

  const handleCreateRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyId('create-sale');
    try {
      const normalized = reqEmail.trim().toLowerCase();
      const matchedUser = users.find((u) => u.email.trim().toLowerCase() === normalized);
      await createSalesRequestApi({
        studentName: reqName.trim(),
        studentEmail: normalized,
        courseId: reqCourseId,
        agreedPriceMxn: Number(reqPriceMxn) || 250,
        paymentMethod: reqMethod,
        paymentReference: reqRef.trim(),
        exemptionAuthorized: reqExemption,
        notes: reqNotes.trim(),
        linkedStudentUid: matchedUser?.uid,
      });
      setReqName('');
      setReqEmail('');
      setReqRef('');
      setReqNotes('');
      setReqExemption(false);
      onFeedback('Solicitud de acceso registrada en MXN. Verifica el pago antes de conceder acceso.');
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'No se pudo registrar la solicitud.');
    } finally {
      setBusyId(null);
    }
  };

  const handleUpdatePayment = async (
    reqItem: SalesRequestRecord,
    nextStatus: SalesPaymentStatus
  ) => {
    setBusyId(`pay-${reqItem.id}`);
    try {
      const ref = refDrafts[reqItem.id] ?? reqItem.paymentReference;
      const result = await updateSalesPaymentApi(reqItem.id, {
        paymentStatus: nextStatus,
        paymentReference: ref,
      });
      onFeedback(
        result.accessRevoked
          ? `Pago actualizado a "${PAYMENT_STATUS_LABELS[nextStatus]}" para ${reqItem.studentEmail} (${reqItem.courseCode}). El acceso activo al curso fue revocado automáticamente (progreso histórico preservado).`
          : `Pago actualizado a "${PAYMENT_STATUS_LABELS[nextStatus]}" para ${reqItem.studentEmail} (${reqItem.courseCode}).`
      );
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error actualizando el estado de pago.');
    } finally {
      setBusyId(null);
    }
  };

  const handleGrantAccess = async (requestId: string, studentUid?: string) => {
    setBusyId(`grant-${requestId}`);
    try {
      const result = await grantSalesAccessApi(requestId, studentUid);
      setConfirmingGrantId(null);
      if (result.pendingAccount) {
        onFeedback(result.message || 'Solicitud marcada como Acceso pendiente de cuenta.');
      } else {
        onFeedback(
          `Acceso concedido en ${result.courseCode || 'el programa'} y vinculado al UID real del estudiante.`
        );
      }
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'No se pudo conceder el acceso.');
    } finally {
      setBusyId(null);
    }
  };

  const handleRevokeAccess = async (reqItem: SalesRequestRecord) => {
    setBusyId(`revoke-${reqItem.id}`);
    try {
      await revokeSalesAccessApi(reqItem.id, revokeReasonDraft[reqItem.id] || '');
      onFeedback(
        `Acceso revocado para ${reqItem.studentEmail} en ${reqItem.courseCode}. Su progreso histórico fue preservado.`
      );
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'No se pudo revocar el acceso.');
    } finally {
      setBusyId(null);
    }
  };

  const handleCopyTemplate = async (key: 'info' | 'confirm' | 'enabled') => {
    const text = customTemplates[key] ?? defaultTemplates[key];
    const copied = await copyTextToClipboard(text);
    if (!copied) {
      onError('No se pudo copiar la plantilla.');
      return;
    }
    setCopiedKey(key);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
      copyTimerRef.current = null;
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Quick Dashboard Summary */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: 'Solicitudes nuevas', value: metrics.nuevas, accent: 'text-[#F4F5FA]' },
          { label: 'Pagos en revisión', value: metrics.enRevision, accent: 'text-amber-300' },
          { label: 'Pagos confirmados', value: metrics.confirmados, accent: 'text-emerald-300' },
          { label: 'Accesos pendientes', value: metrics.pendientesCuenta, accent: 'text-[#C83DFF]' },
          { label: 'Estudiantes activos', value: metrics.estudiantesActivos, accent: 'text-[#00E5FF]' },
          { label: 'Cursos habilitados', value: metrics.cursosVendidos, accent: 'text-[#00E5FF]' },
        ].map((m) => (
          <div key={m.label} className="bg-[#101426] hairline-border rounded-xl p-4 space-y-1">
            <p className="text-[11px] text-[#9BA3BE]">{m.label}</p>
            <p className={`font-mono-tabular text-2xl font-bold ${m.accent}`}>{m.value}</p>
          </div>
        ))}
      </div>

      {/* Sub-navigation for the 4 AULEVORA sections + Templates */}
      <div className="flex flex-wrap gap-2 border-b border-[rgba(244,245,250,0.09)] pb-4">
        {[
          { id: 'requests' as SalesSubTab, label: 'A. Solicitudes recibidas' },
          { id: 'payments' as SalesSubTab, label: 'B. Verificación de pagos (MXN)' },
          { id: 'assign' as SalesSubTab, label: 'C. Asignación de cursos' },
          { id: 'history' as SalesSubTab, label: 'D. Historial de accesos' },
          { id: 'templates' as SalesSubTab, label: 'Plantillas de mensajes' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSubTab(t.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
              subTab === t.id
                ? 'bg-[#00E5FF]/15 text-[#00E5FF] border border-[#00E5FF]/40'
                : 'bg-[#101426] text-[#9BA3BE] hairline-border hover:text-[#F4F5FA]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ================================================================= */}
      {/* A. SOLICITUDES RECIBIDAS                                          */}
      {/* ================================================================= */}
      {subTab === 'requests' && (
        <div className="space-y-6">
          <form
            onSubmit={handleCreateRequest}
            className="bg-[#101426] hairline-border rounded-2xl p-6 space-y-4"
          >
            <div className="flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#00E5FF]" />
              <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                Registrar nueva solicitud de acceso ($250 MXN)
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label htmlFor="sr-name" className="block text-xs text-[#9BA3BE]">
                  Nombre del interesado *
                </label>
                <input
                  id="sr-name"
                  type="text"
                  required
                  maxLength={120}
                  value={reqName}
                  onChange={(e) => setReqName(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="sr-email" className="block text-xs text-[#9BA3BE]">
                  Correo de Google que usará para entrar *
                </label>
                <input
                  id="sr-email"
                  type="email"
                  required
                  maxLength={160}
                  value={reqEmail}
                  onChange={(e) => setReqEmail(e.target.value)}
                  placeholder="estudiante@gmail.com"
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="sr-course" className="block text-xs text-[#9BA3BE]">
                  Programa solicitado *
                </label>
                <select
                  id="sr-course"
                  value={reqCourseId}
                  onChange={(e) => setReqCourseId(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                >
                  {COURSES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.code} — {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="sr-price" className="block text-xs text-[#9BA3BE]">
                  Precio acordado (MXN) *
                </label>
                <input
                  id="sr-price"
                  type="number"
                  min={0}
                  max={100000}
                  value={reqPriceMxn}
                  onChange={(e) => setReqPriceMxn(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="sr-method" className="block text-xs text-[#9BA3BE]">
                  Método de pago
                </label>
                <select
                  id="sr-method"
                  value={reqMethod}
                  onChange={(e) => setReqMethod(e.target.value as SalesPaymentMethod)}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                >
                  <option value="Tarjeta (enlace externo)">Tarjeta (enlace externo)</option>
                  <option value="Transferencia bancaria">Transferencia bancaria</option>
                  <option value="Exención autorizada">Exención autorizada</option>
                  <option value="Otro">Otro</option>
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="sr-ref" className="block text-xs text-[#9BA3BE]">
                  Referencia de pago (opcional)
                </label>
                <input
                  id="sr-ref"
                  type="text"
                  maxLength={80}
                  value={reqRef}
                  onChange={(e) => setReqRef(e.target.value)}
                  placeholder="Ej. MP-12345 o folio SPEI"
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                />
              </div>

              <div className="space-y-1 md:col-span-2">
                <label htmlFor="sr-notes" className="block text-xs text-[#9BA3BE]">
                  Observaciones administrativas
                </label>
                <input
                  id="sr-notes"
                  type="text"
                  maxLength={600}
                  value={reqNotes}
                  onChange={(e) => setReqNotes(e.target.value)}
                  placeholder="Canal de contacto (WhatsApp/Instagram), notas de seguimiento..."
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                />
              </div>

              <div className="flex items-end pb-1">
                <label className="inline-flex items-center gap-2 text-xs text-[#F4F5FA] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={reqExemption}
                    onChange={(e) => setReqExemption(e.target.checked)}
                  />
                  Exención autorizada (beca / cortesía)
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={busyId === 'create-sale'}
              className="px-5 py-2.5 rounded-xl nexus-btn-primary text-sm font-medium cursor-pointer disabled:opacity-50"
            >
              {busyId === 'create-sale' ? 'Registrando...' : 'Registrar solicitud'}
            </button>
          </form>

          {/* Searchable Requests Table */}
          <section className="bg-[#101426] hairline-border rounded-2xl overflow-hidden">
            <div className="p-5 border-b border-[rgba(244,245,250,0.09)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                Solicitudes recibidas ({filteredRequests.length})
              </h3>
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-[#9BA3BE] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar por nombre o correo..."
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                />
              </div>
            </div>

            {filteredRequests.length === 0 ? (
              <div className="p-8 text-sm text-[#9BA3BE]">
                No hay solicitudes que coincidan con tu búsqueda.
              </div>
            ) : (
              <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                {filteredRequests.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-[#F4F5FA]">
                          {item.studentName}
                        </span>
                        <span className="font-mono-tabular text-xs text-[#00E5FF]">
                          {item.studentEmail}
                        </span>
                      </div>
                      <p className="text-xs text-[#9BA3BE]">
                        {item.courseCode} — {item.courseTitle} ·{' '}
                        <strong className="text-[#F4F5FA]">${item.agreedPriceMxn} MXN</strong> ·{' '}
                        {formatDate(item.createdAt)}
                      </p>
                      {item.notes && <p className="text-xs text-[#9BA3BE]/80">{item.notes}</p>}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-mono-tabular bg-[#090B14] hairline-border text-[#F4F5FA]">
                        {ACCESS_STATUS_LABELS[item.accessStatus]}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSubTab('payments');
                          setSearchQuery(item.studentEmail);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-[#090B14] hairline-border text-xs text-[#00E5FF] cursor-pointer"
                      >
                        Verificar pago
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* ================================================================= */}
      {/* B. VERIFICACIÓN DE PAGOS (MXN)                                    */}
      {/* ================================================================= */}
      {subTab === 'payments' && (
        <section className="bg-[#101426] hairline-border rounded-2xl overflow-hidden">
          <div className="p-5 border-b border-[rgba(244,245,250,0.09)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                Verificación manual de pagos (MXN)
              </h3>
              <p className="text-xs text-[#9BA3BE]">
                Confirma únicamente después de verificar el depósito en tu banco o proveedor externo.
                Los registros históricos en USD permanecen separados en la pestaña Pagos.
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-[#9BA3BE] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filtrar correo o referencia..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              />
            </div>
          </div>

          {filteredRequests.length === 0 ? (
            <div className="p-8 text-sm text-[#9BA3BE]">No hay operaciones registradas aún.</div>
          ) : (
            <div className="divide-y divide-[rgba(244,245,250,0.08)]">
              {filteredRequests.map((item) => (
                <div key={item.id} className="p-5 space-y-3">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-[#F4F5FA]">
                        {item.studentName}{' '}
                        <span className="font-mono-tabular text-xs text-[#00E5FF]">
                          ({item.studentEmail})
                        </span>
                      </p>
                      <p className="text-xs text-[#9BA3BE]">
                        {item.courseCode} — {item.courseTitle} ·{' '}
                        <strong className="text-[#F4F5FA]">${item.agreedPriceMxn} MXN</strong> ·{' '}
                        {item.paymentMethod}
                        {item.exemptionAuthorized ? ' · Exención autorizada' : ''}
                      </p>
                      {item.reviewedBy && (
                        <p className="font-mono-tabular text-[11px] text-[#9BA3BE]/80">
                          Última revisión por {item.reviewedBy} · {formatDate(item.reviewedAt)}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-mono-tabular ${
                          item.paymentStatus === 'confirmed'
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                            : item.paymentStatus === 'in_review'
                            ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                            : item.paymentStatus === 'refunded' || item.paymentStatus === 'rejected'
                            ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                            : 'bg-[#090B14] text-[#9BA3BE] hairline-border'
                        }`}
                      >
                        {PAYMENT_STATUS_LABELS[item.paymentStatus]}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 pt-1">
                    <input
                      type="text"
                      maxLength={80}
                      placeholder="Referencia de transacción..."
                      value={refDrafts[item.id] ?? item.paymentReference}
                      onChange={(e) =>
                        setRefDrafts((prev) => ({ ...prev, [item.id]: e.target.value }))
                      }
                      className="sm:w-64 px-3 py-1.5 text-xs rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={busyId === `pay-${item.id}`}
                        onClick={() => void handleUpdatePayment(item, 'in_review')}
                        className="px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-200 text-xs cursor-pointer disabled:opacity-50"
                      >
                        En revisión
                      </button>
                      <button
                        type="button"
                        disabled={busyId === `pay-${item.id}`}
                        onClick={() => void handleUpdatePayment(item, 'confirmed')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 text-xs font-medium cursor-pointer disabled:opacity-50"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Confirmar pago
                      </button>
                      <button
                        type="button"
                        disabled={busyId === `pay-${item.id}`}
                        onClick={() => void handleUpdatePayment(item, 'rejected')}
                        className="px-3 py-1.5 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-200 text-xs cursor-pointer disabled:opacity-50"
                      >
                        Rechazar comprobante
                      </button>
                      <button
                        type="button"
                        disabled={busyId === `pay-${item.id}`}
                        onClick={() => void handleUpdatePayment(item, 'refunded')}
                        className="px-3 py-1.5 rounded-lg bg-[#090B14] hairline-border text-[#9BA3BE] hover:text-[#F4F5FA] text-xs cursor-pointer disabled:opacity-50"
                      >
                        Registrar reembolso
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* ================================================================= */}
      {/* C. ASIGNACIÓN DE CURSOS (CONCEDER ACCESO)                         */}
      {/* ================================================================= */}
      {subTab === 'assign' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Step 1: Locate Google account by email */}
          <section className="bg-[#101426] hairline-border rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-[#00E5FF]" />
              <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                1. Localizar cuenta de Google por correo
              </h3>
            </div>
            <div className="relative">
              <Search className="w-4 h-4 text-[#9BA3BE] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={accountEmailSearch}
                onChange={(e) => setAccountEmailSearch(e.target.value)}
                placeholder="Escribe el correo electrónico del estudiante..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              />
            </div>

            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {matchingAccounts.length === 0 ? (
                <p className="text-xs text-[#9BA3BE] p-3 rounded-lg bg-[#090B14] hairline-border">
                  No se encontró ninguna cuenta registrada con ese correo. Si el estudiante aún no
                  inicia sesión con Google, puedes marcar su solicitud como{' '}
                  <strong className="text-[#F4F5FA]">Acceso pendiente de cuenta</strong>.
                </p>
              ) : (
                matchingAccounts.map((acc) => {
                  const selected = acc.uid === selectedUserUid;
                  return (
                    <button
                      key={acc.uid}
                      type="button"
                      onClick={() => {
                        setSelectedUserUid(acc.uid);
                        const autoReq = salesRequests.find(
                          (r) =>
                            r.studentEmail.toLowerCase() === acc.email.toLowerCase() &&
                            r.accessStatus !== 'acceso_concedido'
                        );
                        if (autoReq) setSelectedRequestId(autoReq.id);
                      }}
                      className={`w-full text-left p-3 rounded-xl transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#00E5FF]/10 border border-[#00E5FF]/50'
                          : 'bg-[#090B14] hairline-border hover:border-[#00E5FF]/30'
                      }`}
                    >
                      <p className="text-sm font-medium text-[#F4F5FA]">{acc.displayName}</p>
                      <p className="font-mono-tabular text-xs text-[#00E5FF]">{acc.email}</p>
                      <p className="font-mono-tabular text-[10px] text-[#9BA3BE]">
                        UID: {acc.uid} · Rol: {acc.role}
                      </p>
                    </button>
                  );
                })
              )}
            </div>
          </section>

          {/* Step 2: Select verified request & CONCEDER ACCESO */}
          <section className="bg-[#101426] hairline-border rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-[#C83DFF]" />
              <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                2. Seleccionar solicitud verificada y conceder acceso
              </h3>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="assign-req" className="block text-xs text-[#9BA3BE]">
                Solicitud / pago relacionado *
              </label>
              <select
                id="assign-req"
                value={selectedRequestId}
                onChange={(e) => {
                  setSelectedRequestId(e.target.value);
                  setConfirmingGrantId(null);
                }}
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              >
                <option value="">— Selecciona una solicitud —</option>
                {salesRequests.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.courseCode} · {r.studentEmail} · {PAYMENT_STATUS_LABELS[r.paymentStatus]} (
                    {ACCESS_STATUS_LABELS[r.accessStatus]})
                  </option>
                ))}
              </select>
            </div>

            {selectedRequest && (
              <div className="p-4 rounded-xl bg-[#090B14] hairline-border space-y-2 text-xs">
                <p className="text-[#F4F5FA] font-medium">
                  Curso: {selectedRequest.courseCode} — {selectedRequest.courseTitle}
                </p>
                <p className="text-[#9BA3BE]">
                  Correo en solicitud:{' '}
                  <span className="font-mono-tabular text-[#00E5FF]">
                    {selectedRequest.studentEmail}
                  </span>
                </p>
                <p className="text-[#9BA3BE]">
                  Estado del pago:{' '}
                  <strong className="text-[#F4F5FA]">
                    {PAYMENT_STATUS_LABELS[selectedRequest.paymentStatus]}
                  </strong>{' '}
                  · Importe: ${selectedRequest.agreedPriceMxn} MXN · Ref:{' '}
                  {selectedRequest.paymentReference || '—'}
                </p>
              </div>
            )}

            {/* Warnings & Validations */}
            {selectedRequest &&
              selectedRequest.paymentStatus !== 'confirmed' &&
              !selectedRequest.exemptionAuthorized && (
                <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/40 text-xs text-rose-200 flex items-start gap-2">
                  <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Pago no confirmado. Confirma el pago en el apartado B o registra una exención
                    autorizada antes de conceder acceso.
                  </span>
                </div>
              )}

            {emailMismatch && selectedAccount && selectedRequest && (
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/40 text-xs text-amber-200 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  <strong>Advertencia de correo distinto:</strong> la cuenta seleccionada (
                  {selectedAccount.email}) no coincide con el correo de la compra (
                  {selectedRequest.studentEmail}). No se concederá acceso automático; aclara el
                  correo primero.
                </span>
              </div>
            )}

            {selectedRequest && !selectedAccount && (
              <div className="p-3.5 rounded-xl bg-[#090B14] hairline-border text-xs text-[#9BA3BE] flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#C83DFF] shrink-0 mt-0.5" />
                <span>
                  Si la persona aún no inicia sesión con Google, puedes marcar la solicitud como{' '}
                  <strong className="text-[#F4F5FA]">Acceso pendiente de cuenta</strong> y
                  vincularla en cuanto se registre.
                </span>
              </div>
            )}

            {/* Action buttons */}
            {selectedRequest && (
              <div className="flex flex-wrap gap-3 pt-2">
                {!selectedAccount ? (
                  <button
                    type="button"
                    disabled={
                      busyId === `grant-${selectedRequest.id}` ||
                      (selectedRequest.paymentStatus !== 'confirmed' &&
                        !selectedRequest.exemptionAuthorized)
                    }
                    onClick={() => void handleGrantAccess(selectedRequest.id, '')}
                    className="px-4 py-2.5 rounded-xl bg-[#7653D6] hover:bg-[#8765E5] text-xs font-medium text-[#F4F5FA] cursor-pointer disabled:opacity-40"
                  >
                    Marcar acceso pendiente de cuenta
                  </button>
                ) : confirmingGrantId === selectedRequest.id ? (
                  <div className="w-full p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/40 space-y-3">
                    <p className="text-xs text-emerald-100">
                      ¿Confirmas habilitar <strong>{selectedRequest.courseCode}</strong> para{' '}
                      <strong>{selectedAccount.displayName}</strong> ({selectedAccount.email})?
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        disabled={busyId === `grant-${selectedRequest.id}`}
                        onClick={() =>
                          void handleGrantAccess(selectedRequest.id, selectedAccount.uid)
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500 text-[#090B14] text-xs font-bold cursor-pointer disabled:opacity-50"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        Confirmar y CONCEDER ACCESO
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmingGrantId(null)}
                        className="px-3 py-2 rounded-lg bg-[#090B14] text-xs text-[#9BA3BE] cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={
                      emailMismatch ||
                      (selectedRequest.paymentStatus !== 'confirmed' &&
                        !selectedRequest.exemptionAuthorized)
                    }
                    onClick={() => setConfirmingGrantId(selectedRequest.id)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl nexus-btn-primary text-xs font-semibold cursor-pointer disabled:opacity-40"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    CONCEDER ACCESO
                  </button>
                )}
              </div>
            )}
          </section>
        </div>
      )}

      {/* ================================================================= */}
      {/* D. HISTORIAL DE ACCESOS                                           */}
      {/* ================================================================= */}
      {subTab === 'history' && (
        <section className="bg-[#101426] hairline-border rounded-2xl overflow-hidden">
          <div className="p-5 border-b border-[rgba(244,245,250,0.09)] flex items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                Historial de accesos concedidos y revocados
              </h3>
              <p className="text-xs text-[#9BA3BE]">
                Revocar un acceso bloquea el curso en el campus y backend, pero conserva el
                historial administrativo y el progreso guardado del estudiante.
              </p>
            </div>
            <span className="font-mono-tabular text-xs text-[#00E5FF]">
              Autorizaciones totales: {allAuthorizations.length}
            </span>
          </div>

          {salesRequests.filter(
            (r) =>
              r.accessStatus === 'acceso_concedido' ||
              r.accessStatus === 'acceso_revocado' ||
              r.accessStatus === 'reembolso_registrado'
          ).length === 0 ? (
            <div className="p-8 text-sm text-[#9BA3BE]">
              Aún no se han concedido accesos desde el flujo de ventas manuales.
            </div>
          ) : (
            <div className="divide-y divide-[rgba(244,245,250,0.08)]">
              {salesRequests
                .filter(
                  (r) =>
                    r.accessStatus === 'acceso_concedido' ||
                    r.accessStatus === 'acceso_revocado' ||
                    r.accessStatus === 'reembolso_registrado'
                )
                .map((item) => (
                  <div
                    key={item.id}
                    className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-[#F4F5FA]">
                          {item.studentName}
                        </span>
                        <span className="font-mono-tabular text-xs text-[#00E5FF]">
                          {item.studentEmail}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-mono-tabular ${
                            item.accessStatus === 'acceso_concedido'
                              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                              : 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                          }`}
                        >
                          {ACCESS_STATUS_LABELS[item.accessStatus]}
                        </span>
                      </div>
                      <p className="text-xs text-[#9BA3BE]">
                        Curso: <strong className="text-[#F4F5FA]">{item.courseCode}</strong> —{' '}
                        {item.courseTitle} · Ref: {item.paymentReference || 'Exención'}
                      </p>
                      <p className="font-mono-tabular text-[11px] text-[#9BA3BE]/80">
                        Concedido por {item.grantedBy || '—'} ({formatDate(item.grantedAt)})
                        {item.revokedBy
                          ? ` · Revocado por ${item.revokedBy} (${formatDate(item.revokedAt)})`
                          : ''}
                      </p>
                    </div>

                    {item.accessStatus === 'acceso_concedido' && (
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          type="text"
                          maxLength={200}
                          placeholder="Motivo de revocación..."
                          value={revokeReasonDraft[item.id] ?? ''}
                          onChange={(e) =>
                            setRevokeReasonDraft((prev) => ({ ...prev, [item.id]: e.target.value }))
                          }
                          className="px-3 py-1.5 text-xs rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                        />
                        <button
                          type="button"
                          disabled={busyId === `revoke-${item.id}`}
                          onClick={() => void handleRevokeAccess(item)}
                          className="px-3 py-1.5 rounded-lg bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs font-medium cursor-pointer disabled:opacity-50"
                        >
                          Revocar acceso
                        </button>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          )}
        </section>
      )}

      {/* ================================================================= */}
      {/* PLANTILLAS DE MENSAJES (EDITABLES Y COPIABLES — NUNCA AUTOMÁTICAS)*/}
      {/* ================================================================= */}
      {subTab === 'templates' && (
        <div className="space-y-5">
          <div className="bg-[#101426] hairline-border rounded-2xl p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label htmlFor="tpl-course" className="block text-xs text-[#9BA3BE]">
                Programa para rellenar las plantillas
              </label>
              <select
                id="tpl-course"
                value={templateCourseId}
                onChange={(e) => {
                  setTemplateCourseId(e.target.value);
                  setCustomTemplates({});
                }}
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              >
                {COURSES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code} — {c.title}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label htmlFor="tpl-name" className="block text-xs text-[#9BA3BE]">
                Nombre del cliente / estudiante
              </label>
              <input
                id="tpl-name"
                type="text"
                value={templateStudentName}
                onChange={(e) => {
                  setTemplateStudentName(e.target.value);
                  setCustomTemplates({});
                }}
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              />
            </div>
          </div>

          {(
            [
              { key: 'info' as const, title: 'Mensaje 1 — Información del curso y enlace de pago ($250 MXN)' },
              { key: 'confirm' as const, title: 'Mensaje 2 — Confirmación de pago e instrucciones de registro' },
              { key: 'enabled' as const, title: 'Mensaje 3 — Acceso habilitado en el campus' },
            ] as const
          ).map((tpl) => (
            <div
              key={tpl.key}
              className="bg-[#101426] hairline-border rounded-2xl p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-[#00E5FF]" />
                  <h4 className="font-display text-sm font-semibold text-[#F4F5FA]">{tpl.title}</h4>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopyTemplate(tpl.key)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#090B14] hairline-border text-xs text-[#00E5FF] cursor-pointer"
                >
                  {copiedKey === tpl.key ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copiar mensaje
                    </>
                  )}
                </button>
              </div>
              <textarea
                rows={6}
                value={customTemplates[tpl.key] ?? defaultTemplates[tpl.key]}
                onChange={(e) =>
                  setCustomTemplates((prev) => ({ ...prev, [tpl.key]: e.target.value }))
                }
                className="w-full p-3 text-xs leading-relaxed rounded-xl bg-[#090B14] text-[#F4F5FA] hairline-border"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
