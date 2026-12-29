import { useState } from 'react';
import { Award, CreditCard, DollarSign, Download, Loader2 } from 'lucide-react';
import { COURSES, SCHOOLS } from '../data/academyData';
import { downloadCertificatePdf } from '../utils/certificatePdf';
import {
  saveCertificateApi,
  saveMembershipApi,
  savePaymentApi,
} from '../services/rbacService';
import type {
  CertificateRecord,
  ManagedCourseRecord,
  MembershipRecord,
  MembershipStatus,
  PaymentRecord,
  PaymentStatus,
  UserProfileRecord,
} from '../types/academy';

interface AdminFinanceTabsProps {
  activeSection: 'memberships' | 'payments' | 'certificates';
  students: UserProfileRecord[];
  managedCourses: ManagedCourseRecord[];
  memberships: MembershipRecord[];
  payments: PaymentRecord[];
  certificates: CertificateRecord[];
  onReload: () => Promise<void>;
  onFeedback: (msg: string) => void;
  onError: (msg: string) => void;
}

function formatDate(date: Date | null | undefined): string {
  if (!date) return '—';
  return new Intl.DateTimeFormat('es-ES', { dateStyle: 'short' }).format(date);
}

export function AdminFinanceTabs({
  activeSection,
  students,
  managedCourses,
  memberships,
  payments,
  certificates,
  onReload,
  onFeedback,
  onError,
}: AdminFinanceTabsProps) {
  const [busyId, setBusyId] = useState<string | null>(null);

  // Membership form
  const [memUserId, setMemUserId] = useState(students[0]?.uid || '');
  const [memPlanName, setMemPlanName] = useState('AULEVORA Starter Pass');
  const [memCycle, setMemCycle] = useState<'mensual' | 'trimestral' | 'anual'>('mensual');
  const [memAmount, setMemAmount] = useState('0');
  const [memStatus, setMemStatus] = useState<MembershipStatus>('active');

  // Payment form
  const [payUserId, setPayUserId] = useState(students[0]?.uid || '');
  const [payConcept, setPayConcept] = useState('');
  const [payCourseId, setPayCourseId] = useState('');
  const [payAmount, setPayAmount] = useState('0');
  const [payMethod, setPayMethod] = useState<PaymentRecord['paymentMethod']>('Transferencia');
  const [payRef, setPayRef] = useState('');
  const [payStatus, setPayStatus] = useState<PaymentStatus>('confirmed');

  // Certificate form
  const [certUserId, setCertUserId] = useState(students[0]?.uid || '');
  const [certCourseId, setCertCourseId] = useState(COURSES[0].id);

  const effectiveMemUid = memUserId || students[0]?.uid || '';
  const effectivePayUid = payUserId || students[0]?.uid || '';
  const effectiveCertUid = certUserId || students[0]?.uid || '';

  const confirmedRevenueUsd = payments
    .filter((p) => p.status === 'confirmed')
    .reduce((sum, p) => sum + p.amountUsd, 0);

  const handleSaveMembership = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!effectiveMemUid) return;
    setBusyId('save-mem');
    try {
      await saveMembershipApi({
        userId: effectiveMemUid,
        planName: memPlanName.trim(),
        billingCycle: memCycle,
        amountUsd: Math.max(0, Number(memAmount) || 0),
        status: memStatus,
      });
      onFeedback('Membresía guardada y auditada correctamente.');
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error guardando membresía.');
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleMembership = async (m: MembershipRecord, status: MembershipStatus) => {
    setBusyId(m.id);
    try {
      await saveMembershipApi({
        id: m.id,
        userId: m.userId,
        planName: m.planName,
        billingCycle: m.billingCycle,
        amountUsd: m.amountUsd,
        status,
      });
      onFeedback(`Membresía de ${m.studentName} actualizada a ${status}.`);
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error actualizando membresía.');
    } finally {
      setBusyId(null);
    }
  };

  const handleCreatePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!effectivePayUid || !payConcept.trim() || !payRef.trim()) {
      onError('Completa estudiante, concepto y código de referencia del pago.');
      return;
    }
    setBusyId('save-pay');
    try {
      await savePaymentApi({
        userId: effectivePayUid,
        concept: payConcept.trim(),
        courseId: payCourseId || undefined,
        amountUsd: Math.max(0, Number(payAmount) || 0),
        paymentMethod: payMethod,
        referenceCode: payRef.trim(),
        status: payStatus,
      });
      setPayConcept('');
      setPayRef('');
      setPayAmount('0');
      onFeedback('Pago registrado y auditado en el libro financiero.');
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error registrando el pago.');
    } finally {
      setBusyId(null);
    }
  };

  const handleUpdatePaymentStatus = async (p: PaymentRecord, status: PaymentStatus) => {
    setBusyId(p.id);
    try {
      await savePaymentApi({ id: p.id, status });
      onFeedback(`Estado del pago ${p.referenceCode} actualizado a ${status}.`);
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error actualizando el pago.');
    } finally {
      setBusyId(null);
    }
  };

  const handleIssueCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!effectiveCertUid || !certCourseId) return;
    setBusyId('save-cert');
    try {
      const res = await saveCertificateApi({
        userId: effectiveCertUid,
        courseId: certCourseId,
        status: 'issued',
      });
      onFeedback(
        `Certificado emitido correctamente${res.verificationCode ? ` (Código ${res.verificationCode})` : ''}.`
      );
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error emitiendo el certificado.');
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleCertificate = async (c: CertificateRecord) => {
    setBusyId(c.id);
    try {
      const nextStatus = c.status === 'issued' ? 'revoked' : 'issued';
      await saveCertificateApi({ id: c.id, status: nextStatus });
      onFeedback(
        nextStatus === 'issued'
          ? `Certificado ${c.verificationCode} reactivado.`
          : `Certificado ${c.verificationCode} revocado.`
      );
      await onReload();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Error actualizando certificado.');
    } finally {
      setBusyId(null);
    }
  };

  if (activeSection === 'memberships') {
    return (
      <div className="space-y-6">
        <form
          onSubmit={handleSaveMembership}
          className="bg-[#101426] hairline-border rounded-xl p-6 space-y-4"
        >
          <div className="flex items-center gap-2 text-[#00E5FF]">
            <CreditCard className="w-4 h-4" />
            <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
              Asignar o actualizar membresía de estudiante
            </h3>
          </div>
          {students.length === 0 ? (
            <p className="text-xs text-[#9BA3BE]">
              Aún no hay cuentas de estudiantes registradas para asignar membresías.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-4 space-y-1.5">
                <label htmlFor="mem-student" className="block text-xs text-[#9BA3BE]">
                  Estudiante
                </label>
                <select
                  id="mem-student"
                  value={effectiveMemUid}
                  onChange={(e) => setMemUserId(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                >
                  {students.map((s) => (
                    <option key={s.uid} value={s.uid} className="bg-[#090B14]">
                      {s.displayName} ({s.email})
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-3 space-y-1.5">
                <label htmlFor="mem-plan" className="block text-xs text-[#9BA3BE]">
                  Plan / Membresía
                </label>
                <input
                  id="mem-plan"
                  type="text"
                  required
                  maxLength={80}
                  value={memPlanName}
                  onChange={(e) => setMemPlanName(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                />
              </div>
              <div className="md:col-span-2 space-y-1.5">
                <label htmlFor="mem-cycle" className="block text-xs text-[#9BA3BE]">
                  Ciclo
                </label>
                <select
                  id="mem-cycle"
                  value={memCycle}
                  onChange={(e) =>
                    setMemCycle(e.target.value as 'mensual' | 'trimestral' | 'anual')
                  }
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                >
                  <option value="mensual" className="bg-[#090B14]">Mensual</option>
                  <option value="trimestral" className="bg-[#090B14]">Trimestral</option>
                  <option value="anual" className="bg-[#090B14]">Anual</option>
                </select>
              </div>
              <div className="md:col-span-1 space-y-1.5">
                <label htmlFor="mem-amt" className="block text-xs text-[#9BA3BE]">
                  USD
                </label>
                <input
                  id="mem-amt"
                  type="number"
                  min={0}
                  step="0.01"
                  value={memAmount}
                  onChange={(e) => setMemAmount(e.target.value)}
                  className="w-full px-2.5 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border font-mono-tabular"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  disabled={busyId === 'save-mem'}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] text-sm font-medium text-[#F4F5FA] cursor-pointer disabled:opacity-50"
                >
                  {busyId === 'save-mem' && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  Guardar
                </button>
              </div>
            </div>
          )}
        </form>

        <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
          <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
            <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
              Membresías registradas ({memberships.length})
            </h3>
          </div>
          {memberships.length === 0 ? (
            <div className="p-8 text-sm text-[#9BA3BE]">
              No hay membresías activas ni históricas registradas todavía.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[rgba(244,245,250,0.09)] text-xs font-mono-tabular text-[#9BA3BE]">
                    <th className="py-3 px-5 font-medium">Estudiante</th>
                    <th className="py-3 px-4 font-medium">Plan</th>
                    <th className="py-3 px-4 font-medium">Monto</th>
                    <th className="py-3 px-4 font-medium">Estado</th>
                    <th className="py-3 px-5 font-medium text-right">Gestión</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(244,245,250,0.07)] text-sm">
                  {memberships.map((m) => (
                    <tr key={m.id}>
                      <td className="py-3 px-5 font-medium text-[#F4F5FA]">{m.studentName}</td>
                      <td className="py-3 px-4 text-xs text-[#9BA3BE]">
                        {m.planName} · {m.billingCycle}
                      </td>
                      <td className="py-3 px-4 font-mono-tabular text-xs text-[#00E5FF]">
                        ${m.amountUsd.toFixed(2)} USD
                      </td>
                      <td className="py-3 px-4 font-mono-tabular text-xs uppercase text-[#F4F5FA]">
                        {m.status}
                      </td>
                      <td className="py-3 px-5 text-right">
                        <div className="inline-flex gap-2">
                          {m.status !== 'active' && (
                            <button
                              type="button"
                              disabled={busyId === m.id}
                              onClick={() => void handleToggleMembership(m, 'active')}
                              className="px-2.5 py-1 rounded bg-[#090B14] text-xs text-[#00E5FF] hairline-border cursor-pointer"
                            >
                              Activar
                            </button>
                          )}
                          {m.status === 'active' && (
                            <button
                              type="button"
                              disabled={busyId === m.id}
                              onClick={() => void handleToggleMembership(m, 'paused')}
                              className="px-2.5 py-1 rounded bg-[#090B14] text-xs text-[#9BA3BE] hairline-border cursor-pointer"
                            >
                              Pausar
                            </button>
                          )}
                          {m.status !== 'cancelled' && (
                            <button
                              type="button"
                              disabled={busyId === m.id}
                              onClick={() => void handleToggleMembership(m, 'cancelled')}
                              className="px-2.5 py-1 rounded bg-[#090B14] text-xs text-[#FF8A8A] hairline-border cursor-pointer"
                            >
                              Cancelar
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    );
  }

  if (activeSection === 'payments') {
    return (
      <div className="space-y-6">
        <div className="bg-[#101426] hairline-border rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="font-mono-tabular text-xs text-[#00E5FF]">
              LIBRO FINANCIERO PROTEGIDO · SOLO SUPER_ADMIN
            </p>
            <p className="text-xs text-[#9BA3BE]">
              Los pagos confirmados alimentan directamente el KPI de Ingresos Reales en AULEVORA CONTROL.
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-[#9BA3BE]">Ingresos confirmados acumulados</p>
            <p className="font-mono-tabular text-2xl font-semibold text-[#00E5FF]">
              ${confirmedRevenueUsd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD
            </p>
          </div>
        </div>

        <form
          onSubmit={handleCreatePayment}
          className="bg-[#101426] hairline-border rounded-xl p-6 space-y-4"
        >
          <div className="flex items-center gap-2 text-[#00E5FF]">
            <DollarSign className="w-4 h-4" />
            <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
              Registrar pago o comprobante verificado
            </h3>
          </div>
          {students.length === 0 ? (
            <p className="text-xs text-[#9BA3BE]">
              No hay cuentas de estudiantes registradas aún.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-4 space-y-1.5">
                <label htmlFor="pay-student" className="block text-xs text-[#9BA3BE]">
                  Estudiante *
                </label>
                <select
                  id="pay-student"
                  value={effectivePayUid}
                  onChange={(e) => setPayUserId(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                >
                  {students.map((s) => (
                    <option key={s.uid} value={s.uid} className="bg-[#090B14]">
                      {s.displayName} ({s.email})
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-4 space-y-1.5">
                <label htmlFor="pay-concept" className="block text-xs text-[#9BA3BE]">
                  Concepto *
                </label>
                <input
                  id="pay-concept"
                  type="text"
                  required
                  maxLength={140}
                  value={payConcept}
                  onChange={(e) => setPayConcept(e.target.value)}
                  placeholder="Ej. Matrícula Ingeniería de Prompts"
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                />
              </div>
              <div className="md:col-span-4 space-y-1.5">
                <label htmlFor="pay-course" className="block text-xs text-[#9BA3BE]">
                  Curso asociado (opcional)
                </label>
                <select
                  id="pay-course"
                  value={payCourseId}
                  onChange={(e) => setPayCourseId(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                >
                  <option value="" className="bg-[#090B14]">General / Membresía</option>
                  {COURSES.map((c) => (
                    <option key={c.id} value={c.id} className="bg-[#090B14]">
                      {c.code} — {c.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2 space-y-1.5">
                <label htmlFor="pay-amt" className="block text-xs text-[#9BA3BE]">
                  Monto (USD) *
                </label>
                <input
                  id="pay-amt"
                  type="number"
                  min={0}
                  step="0.01"
                  required
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border font-mono-tabular"
                />
              </div>
              <div className="md:col-span-3 space-y-1.5">
                <label htmlFor="pay-method" className="block text-xs text-[#9BA3BE]">
                  Método
                </label>
                <select
                  id="pay-method"
                  value={payMethod}
                  onChange={(e) =>
                    setPayMethod(e.target.value as PaymentRecord['paymentMethod'])
                  }
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                >
                  <option value="Transferencia" className="bg-[#090B14]">Transferencia</option>
                  <option value="Tarjeta" className="bg-[#090B14]">Tarjeta</option>
                  <option value="Beca / Exención" className="bg-[#090B14]">Beca / Exención</option>
                  <option value="Otro" className="bg-[#090B14]">Otro</option>
                </select>
              </div>
              <div className="md:col-span-3 space-y-1.5">
                <label htmlFor="pay-ref" className="block text-xs text-[#9BA3BE]">
                  Referencia / Folio *
                </label>
                <input
                  id="pay-ref"
                  type="text"
                  required
                  maxLength={64}
                  value={payRef}
                  onChange={(e) => setPayRef(e.target.value)}
                  placeholder="Ej. TX-2026-001"
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border font-mono-tabular"
                />
              </div>
              <div className="md:col-span-2 space-y-1.5">
                <label htmlFor="pay-status" className="block text-xs text-[#9BA3BE]">
                  Estado
                </label>
                <select
                  id="pay-status"
                  value={payStatus}
                  onChange={(e) => setPayStatus(e.target.value as PaymentStatus)}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                >
                  <option value="confirmed" className="bg-[#090B14]">Confirmado</option>
                  <option value="pending" className="bg-[#090B14]">Pendiente</option>
                </select>
              </div>
              <div className="md:col-span-2 flex items-end">
                <button
                  type="submit"
                  disabled={busyId === 'save-pay'}
                  className="w-full px-4 py-2 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] text-sm font-medium text-[#F4F5FA] cursor-pointer disabled:opacity-50"
                >
                  {busyId === 'save-pay' ? 'Guardando...' : 'Registrar'}
                </button>
              </div>
            </div>
          )}
        </form>

        <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
          <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
            <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
              Historial de pagos ({payments.length})
            </h3>
          </div>
          {payments.length === 0 ? (
            <div className="p-8 text-sm text-[#9BA3BE]">
              No hay pagos registrados en Firebase todavía ($0.00 USD).
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[rgba(244,245,250,0.09)] text-xs font-mono-tabular text-[#9BA3BE]">
                    <th className="py-3 px-5 font-medium">Fecha / Ref</th>
                    <th className="py-3 px-4 font-medium">Estudiante y Concepto</th>
                    <th className="py-3 px-4 font-medium">Monto</th>
                    <th className="py-3 px-4 font-medium">Estado</th>
                    <th className="py-3 px-5 font-medium text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[rgba(244,245,250,0.07)] text-sm">
                  {payments.map((p) => (
                    <tr key={p.id}>
                      <td className="py-3 px-5 font-mono-tabular text-xs">
                        <p className="text-[#F4F5FA]">{p.referenceCode}</p>
                        <p className="text-[11px] text-[#9BA3BE]">{formatDate(p.createdAt)}</p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-medium text-[#F4F5FA]">{p.studentName}</p>
                        <p className="text-xs text-[#9BA3BE]">
                          {p.concept} · {p.paymentMethod}
                        </p>
                      </td>
                      <td className="py-3 px-4 font-mono-tabular text-xs text-[#00E5FF]">
                        ${p.amountUsd.toFixed(2)} USD
                      </td>
                      <td className="py-3 px-4 font-mono-tabular text-xs uppercase">
                        <span
                          className={
                            p.status === 'confirmed'
                              ? 'text-[#00E5FF]'
                              : p.status === 'pending'
                              ? 'text-[#C83DFF]'
                              : 'text-[#9BA3BE]'
                          }
                        >
                          {p.status}
                        </span>
                      </td>
                      <td className="py-3 px-5 text-right">
                        <div className="inline-flex gap-1.5">
                          {p.status !== 'confirmed' && (
                            <button
                              type="button"
                              disabled={busyId === p.id}
                              onClick={() => void handleUpdatePaymentStatus(p, 'confirmed')}
                              className="px-2.5 py-1 rounded bg-[#090B14] text-xs text-[#00E5FF] hairline-border cursor-pointer"
                            >
                              Confirmar
                            </button>
                          )}
                          {p.status === 'confirmed' && (
                            <button
                              type="button"
                              disabled={busyId === p.id}
                              onClick={() => void handleUpdatePaymentStatus(p, 'refunded')}
                              className="px-2.5 py-1 rounded bg-[#090B14] text-xs text-[#9BA3BE] hairline-border cursor-pointer"
                            >
                              Reembolsar
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    );
  }

  // Certificates section
  return (
    <div className="space-y-6">
      <form
        onSubmit={handleIssueCertificate}
        className="bg-[#101426] hairline-border rounded-xl p-6 space-y-4"
      >
        <div className="flex items-center gap-2 text-[#C83DFF]">
          <Award className="w-4 h-4" />
          <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
            Emitir constancia / certificado de finalización
          </h3>
        </div>
        {students.length === 0 ? (
          <p className="text-xs text-[#9BA3BE]">
            No hay cuentas de estudiantes registradas aún.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-5 space-y-1.5">
              <label htmlFor="cert-student" className="block text-xs text-[#9BA3BE]">
                Estudiante
              </label>
              <select
                id="cert-student"
                value={effectiveCertUid}
                onChange={(e) => setCertUserId(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              >
                {students.map((s) => (
                  <option key={s.uid} value={s.uid} className="bg-[#090B14]">
                    {s.displayName} ({s.email})
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-5 space-y-1.5">
              <label htmlFor="cert-course" className="block text-xs text-[#9BA3BE]">
                Programa completado
              </label>
              <select
                id="cert-course"
                value={certCourseId}
                onChange={(e) => setCertCourseId(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              >
                {SCHOOLS.map((school) => (
                  <optgroup key={school.id} label={school.name} className="bg-[#090B14]">
                    {COURSES.filter((c) => c.schoolId === school.id).map((c) => (
                      <option key={c.id} value={c.id} className="bg-[#090B14]">
                        {c.code} — {c.title}
                      </option>
                    ))}
                  </optgroup>
                ))}
                {managedCourses.length > 0 && (
                  <optgroup label="Cursos gestionados en Admin" className="bg-[#090B14]">
                    {managedCourses.map((mc) => (
                      <option key={mc.id} value={mc.id} className="bg-[#090B14]">
                        {mc.code} — {mc.title}
                      </option>
                    ))}
                  </optgroup>
                )}
              </select>
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={busyId === 'save-cert'}
                className="w-full px-4 py-2 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] text-sm font-medium text-[#F4F5FA] cursor-pointer disabled:opacity-50"
              >
                {busyId === 'save-cert' ? 'Emitiendo...' : 'Emitir'}
              </button>
            </div>
          </div>
        )}
      </form>

      <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
        <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
          <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
            Certificados emitidos ({certificates.length})
          </h3>
        </div>
        {certificates.length === 0 ? (
          <div className="p-8 text-sm text-[#9BA3BE]">
            Todavía no se han emitido certificados de finalización.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[rgba(244,245,250,0.09)] text-xs font-mono-tabular text-[#9BA3BE]">
                  <th className="py-3 px-5 font-medium">Código</th>
                  <th className="py-3 px-4 font-medium">Estudiante</th>
                  <th className="py-3 px-4 font-medium">Programa</th>
                  <th className="py-3 px-4 font-medium">Estado</th>
                  <th className="py-3 px-5 font-medium text-right">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(244,245,250,0.07)] text-sm">
                {certificates.map((c) => (
                  <tr key={c.id}>
                    <td className="py-3 px-5 font-mono-tabular text-xs text-[#00E5FF]">
                      {c.verificationCode}
                    </td>
                    <td className="py-3 px-4 font-medium text-[#F4F5FA]">{c.studentName}</td>
                    <td className="py-3 px-4 text-xs text-[#9BA3BE]">
                      {c.courseCode} — {c.courseTitle}
                    </td>
                    <td className="py-3 px-4 font-mono-tabular text-xs">
                      <span className={c.status === 'issued' ? 'text-[#00E5FF]' : 'text-[#9BA3BE]'}>
                        {c.status === 'issued' ? 'Emitido' : 'Revocado'}
                      </span>
                    </td>
                    <td className="py-3 px-5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            void downloadCertificatePdf({
                              folio: c.verificationCode,
                              studentName: c.studentName,
                              courseTitle: c.courseTitle,
                              courseCode: c.courseCode,
                              modality: c.modality || 'Aprendizaje autogestivo en línea',
                              issuedAt:
                                c.issuedAtIso ||
                                (c.createdAt ? c.createdAt.toISOString() : new Date().toISOString()),
                            }).then(() => onFeedback(`Constancia ${c.verificationCode} descargada en PDF.`));
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#090B14] hover:bg-[#192345] text-xs text-[#60A5FA] hairline-border cursor-pointer"
                        >
                          <Download className="w-3 h-3" />
                          PDF
                        </button>
                        <button
                          type="button"
                          disabled={busyId === c.id}
                          onClick={() => void handleToggleCertificate(c)}
                          className="px-3 py-1 rounded bg-[#090B14] text-xs text-[#F4F5FA] hairline-border cursor-pointer"
                        >
                          {c.status === 'issued' ? 'Revocar' : 'Reactivar'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
