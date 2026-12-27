import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  History,
  Loader2,
  Save,
  Scale,
  Server,
  ShieldCheck,
} from 'lucide-react';
import {
  DEFAULT_LEGAL_ENTITY_CONFIG,
  DRAFT_LEGAL_BANNER_LABEL,
  getMissingLegalFieldsCount,
  getTechProvidersInventory,
  MISSING_LEGAL_FIELDS_SPEC,
} from '../data/legalCatalog';
import {
  getLegalEntityConfig,
  listAllLegalConsents,
  listAllPrivacyRequests,
  listDocumentVersions,
  listMergedLegalDocuments,
  publishLegalDocumentApi,
  saveLegalDraftApi,
  saveLegalEntityConfigApi,
  updatePrivacyRequestApi,
} from '../services/legalService';
import type {
  LegalConsentRecord,
  LegalDocSlug,
  LegalDocumentRecord,
  LegalDocumentVersionRecord,
  LegalEntityConfigRecord,
  PrivacyRequestRecord,
  PrivacyRequestStatus,
  TechProviderConnectionStatus,
} from '../types/academy';

interface ControlLegalModuleProps {
  onAuditUpdated?: () => void;
}

type LegalSubTab = 'documents' | 'history' | 'entity' | 'requests';

function formatDateTime(date: Date | null | undefined): string {
  if (!date) return 'Sin guardar aún';
  return new Intl.DateTimeFormat('es-MX', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(date);
}

export function ControlLegalModule({ onAuditUpdated }: ControlLegalModuleProps) {
  const [subTab, setSubTab] = useState<LegalSubTab>('documents');
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const [documents, setDocuments] = useState<LegalDocumentRecord[]>([]);
  const [entityConfig, setEntityConfig] = useState<LegalEntityConfigRecord>(
    DEFAULT_LEGAL_ENTITY_CONFIG
  );
  const [privacyRequests, setPrivacyRequests] = useState<PrivacyRequestRecord[]>([]);
  const [consents, setConsents] = useState<LegalConsentRecord[]>([]);

  // Active document editor state
  const [selectedSlug, setSelectedSlug] = useState<LegalDocSlug>('aviso-privacidad-integral');
  const [editTitle, setEditTitle] = useState('');
  const [editSummary, setEditSummary] = useState('');
  const [editVersion, setEditVersion] = useState('0.2-draft');
  const [editDraftStatus, setEditDraftStatus] = useState<'draft' | 'in_review'>('draft');
  const [editContent, setEditContent] = useState('');
  const [changeSummary, setChangeSummary] = useState('');
  const [legalReviewConfirmed, setLegalReviewConfirmed] = useState(false);
  const [savingDoc, setSavingDoc] = useState(false);

  // Version history state
  const [historySlug, setHistorySlug] = useState<LegalDocSlug>('aviso-privacidad-integral');
  const [versions, setVersions] = useState<LegalDocumentVersionRecord[]>([]);
  const [loadingVersions, setLoadingVersions] = useState(false);
  const [expandedVersionId, setExpandedVersionId] = useState<string | null>(null);

  // Entity config form state
  const [entityForm, setEntityForm] = useState<LegalEntityConfigRecord>(
    DEFAULT_LEGAL_ENTITY_CONFIG
  );
  const [savingEntity, setSavingEntity] = useState(false);

  // ARCO inline update state
  const [updatingReqId, setUpdatingReqId] = useState<string | null>(null);
  const [reqNotes, setReqNotes] = useState<Record<string, string>>({});
  const [reqStatuses, setReqStatuses] = useState<Record<string, PrivacyRequestStatus>>({});

  const loadAll = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const [docs, cfg, reqs, cons] = await Promise.all([
        listMergedLegalDocuments(true),
        getLegalEntityConfig(),
        listAllPrivacyRequests().catch(() => []),
        listAllLegalConsents().catch(() => []),
      ]);
      setDocuments(docs);
      setEntityConfig(cfg);
      setEntityForm(cfg);
      setPrivacyRequests(reqs);
      setConsents(cons);

      const notesMap: Record<string, string> = {};
      const statusMap: Record<string, PrivacyRequestStatus> = {};
      for (const r of reqs) {
        notesMap[r.id] = r.responseNote || '';
        statusMap[r.id] = r.status;
      }
      setReqNotes(notesMap);
      setReqStatuses(statusMap);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'No fue posible cargar el módulo Legal & Compliance.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const activeDoc = useMemo(
    () => documents.find((d) => d.slug === selectedSlug) ?? documents[0] ?? null,
    [documents, selectedSlug]
  );

  useEffect(() => {
    if (!activeDoc) return;
    setEditTitle(activeDoc.title);
    setEditSummary(activeDoc.summary);
    setEditVersion(activeDoc.currentVersion);
    setEditDraftStatus(activeDoc.status === 'in_review' ? 'in_review' : 'draft');
    setEditContent(activeDoc.content);
    setChangeSummary('');
    setLegalReviewConfirmed(false);
  }, [activeDoc]);

  const loadVersions = useCallback(async (slug: LegalDocSlug) => {
    setLoadingVersions(true);
    try {
      const list = await listDocumentVersions(slug);
      setVersions(list);
    } catch {
      setVersions([]);
    } finally {
      setLoadingVersions(false);
    }
  }, []);

  useEffect(() => {
    if (subTab === 'history') {
      void loadVersions(historySlug);
    }
  }, [subTab, historySlug, loadVersions]);

  const missingCount = useMemo(() => getMissingLegalFieldsCount(entityConfig), [entityConfig]);
  const providersInventory = useMemo(() => getTechProvidersInventory(entityForm), [entityForm]);

  const handleSaveDraft = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeDoc) return;
    setErrorMsg(null);
    setFeedbackMsg(null);

    if (changeSummary.trim().length < 3) {
      setErrorMsg('Indica un resumen breve de los cambios realizados (mínimo 3 caracteres).');
      return;
    }

    setSavingDoc(true);
    try {
      const result = await saveLegalDraftApi({
        slug: activeDoc.slug,
        title: editTitle.trim(),
        summary: editSummary.trim(),
        content: editContent.trim(),
        version: editVersion.trim(),
        status: editDraftStatus,
        changeSummary: changeSummary.trim(),
      });
      setFeedbackMsg(
        `Borrador guardado en Firestore (${result.slug} · v${result.version} · estado ${result.status}). Instantánea inmutable registrada en historial y bitácora.`
      );
      setChangeSummary('');
      await loadAll();
      onAuditUpdated?.();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'No fue posible guardar el borrador.');
    } finally {
      setSavingDoc(false);
    }
  };

  const handlePublishDocument = async () => {
    if (!activeDoc) return;
    setErrorMsg(null);
    setFeedbackMsg(null);

    if (!legalReviewConfirmed) {
      setErrorMsg(
        'Debes confirmar explícitamente que el documento completó revisión jurídica antes de publicarlo.'
      );
      return;
    }
    if (editVersion.trim().toLowerCase().includes('draft')) {
      setErrorMsg(
        'Para publicar una versión aprobada, asigna un número de versión definitivo sin la palabra "draft" (ej. 1.0).'
      );
      return;
    }
    if (changeSummary.trim().length < 3) {
      setErrorMsg('Registra el motivo de publicación o aprobación jurídica (mínimo 3 caracteres).');
      return;
    }

    setSavingDoc(true);
    try {
      const result = await publishLegalDocumentApi(activeDoc.slug, {
        title: editTitle.trim(),
        summary: editSummary.trim(),
        content: editContent.trim(),
        version: editVersion.trim(),
        changeSummary: changeSummary.trim(),
        legalReviewConfirmed: true,
      });
      setFeedbackMsg(
        `Documento publicado oficialmente (${result.slug} · v${result.version}). Se guardó versión inmutable y registro en auditoría.`
      );
      setLegalReviewConfirmed(false);
      setChangeSummary('');
      await loadAll();
      onAuditUpdated?.();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'No fue posible publicar el documento.');
    } finally {
      setSavingDoc(false);
    }
  };

  const handleSaveEntity = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setFeedbackMsg(null);
    setSavingEntity(true);
    try {
      await saveLegalEntityConfigApi({
        entityName: entityForm.entityName,
        commercialName: entityForm.commercialName,
        rfc: entityForm.rfc,
        address: entityForm.address,
        privacyEmail: entityForm.privacyEmail,
        supportEmail: entityForm.supportEmail,
        phone: entityForm.phone,
        websiteUrl: entityForm.websiteUrl,
        dataOfficerName: entityForm.dataOfficerName,
        jurisdiction: entityForm.jurisdiction,
        emailProviderStatus: entityForm.emailProviderStatus,
        emailProviderName: entityForm.emailProviderName,
        paymentGatewayStatus: entityForm.paymentGatewayStatus,
        paymentGatewayName: entityForm.paymentGatewayName,
        analyticsStatus: entityForm.analyticsStatus,
        analyticsName: entityForm.analyticsName,
        hostingNotes: entityForm.hostingNotes,
      });
      setFeedbackMsg(
        'Datos institucionales y catálogo de proveedores actualizados. Los campos completados se interpolan automáticamente en los 11 documentos.'
      );
      await loadAll();
      onAuditUpdated?.();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'No fue posible guardar la configuración legal.'
      );
    } finally {
      setSavingEntity(false);
    }
  };

  const handleUpdatePrivacyRequest = async (reqId: string) => {
    setUpdatingReqId(reqId);
    setErrorMsg(null);
    setFeedbackMsg(null);
    try {
      await updatePrivacyRequestApi(reqId, {
        status: reqStatuses[reqId] || 'en_revision',
        responseNote: reqNotes[reqId] || '',
      });
      setFeedbackMsg(`Solicitud ARCO ${reqId} actualizada y registrada en bitácora.`);
      await loadAll();
      onAuditUpdated?.();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error actualizando solicitud ARCO.');
    } finally {
      setUpdatingReqId(null);
    }
  };

  if (loading) {
    return (
      <div className="bg-[#101426] hairline-border rounded-xl p-10 flex items-center gap-3 text-sm text-[#9BA3BE]">
        <Loader2 className="w-4 h-4 animate-spin text-[#00E5FF]" />
        Cargando documentos legales, proveedores, solicitudes ARCO y evidencias...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Compliance Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 bg-[#101426] hairline-border rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-[rgba(244,245,250,0.09)]">
        <div className="p-4 space-y-1">
          <p className="text-xs text-[#9BA3BE]">Documentos legales</p>
          <p className="font-mono-tabular text-2xl font-semibold text-[#F4F5FA]">
            {documents.length}
          </p>
          <p className="text-[11px] text-[#C83DFF]">
            {documents.filter((d) => d.status === 'published').length} publicados ·{' '}
            {documents.filter((d) => d.status !== 'published').length} en borrador/revisión
          </p>
        </div>
        <div className="p-4 space-y-1">
          <p className="text-xs text-[#9BA3BE]">Datos legales faltantes</p>
          <p className="font-mono-tabular text-2xl font-semibold text-[#C83DFF]">
            {missingCount}/{MISSING_LEGAL_FIELDS_SPEC.length}
          </p>
          <p className="text-[11px] text-[#9BA3BE]">Campos editables pendientes</p>
        </div>
        <div className="p-4 space-y-1">
          <p className="text-xs text-[#9BA3BE]">Solicitudes ARCO</p>
          <p className="font-mono-tabular text-2xl font-semibold text-[#00E5FF]">
            {privacyRequests.length}
          </p>
          <p className="text-[11px] text-[#9BA3BE]">
            {privacyRequests.filter((r) => r.status === 'recibida').length} recibidas pendientes
          </p>
        </div>
        <div className="p-4 space-y-1">
          <p className="text-xs text-[#9BA3BE]">Evidencias de aceptación</p>
          <p className="font-mono-tabular text-2xl font-semibold text-[#00E5FF]">
            {consents.length}
          </p>
          <p className="text-[11px] text-[#9BA3BE]">Consentimientos inmutables</p>
        </div>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2 bg-[#101426] hairline-border rounded-xl p-1.5">
        {[
          { id: 'documents' as LegalSubTab, label: 'Documentos y Borradores (11)', icon: FileText },
          { id: 'history' as LegalSubTab, label: 'Historial de Versiones', icon: History },
          { id: 'entity' as LegalSubTab, label: 'Datos Faltantes y Proveedores', icon: Server },
          { id: 'requests' as LegalSubTab, label: 'Solicitudes ARCO y Evidencias', icon: ClipboardCheck },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-[#7653D6] text-[#F4F5FA]'
                  : 'text-[#9BA3BE] hover:text-[#F4F5FA] hover:bg-[#090B14]/60'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {errorMsg && (
        <div role="alert" className="p-4 rounded-lg bg-[#101426] hairline-border text-sm text-[#FF8A8A]">
          {errorMsg}
        </div>
      )}

      {feedbackMsg && (
        <div
          role="status"
          className="p-4 rounded-lg bg-[#101426] hairline-border border-[#00E5FF]/40 flex items-center gap-2.5 text-sm text-[#00E5FF]"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{feedbackMsg}</span>
        </div>
      )}

      {/* TAB 1: DOCUMENTS & DRAFT EDITOR */}
      {subTab === 'documents' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Document Selector List */}
          <div className="xl:col-span-4 bg-[#101426] hairline-border rounded-xl overflow-hidden">
            <div className="p-4 border-b border-[rgba(244,245,250,0.09)] flex items-center gap-2">
              <Scale className="w-4 h-4 text-[#00E5FF]" />
              <h3 className="font-display text-sm font-semibold text-[#F4F5FA]">
                11 Documentos Institucionales
              </h3>
            </div>
            <div className="divide-y divide-[rgba(244,245,250,0.07)]">
              {documents.map((docItem) => {
                const selected = docItem.slug === selectedSlug;
                const statusColor =
                  docItem.status === 'published'
                    ? 'text-[#00E5FF]'
                    : docItem.status === 'in_review'
                    ? 'text-[#7653D6]'
                    : 'text-[#C83DFF]';
                const statusLabel =
                  docItem.status === 'published'
                    ? 'PUBLICADO'
                    : docItem.status === 'in_review'
                    ? 'EN REVISIÓN'
                    : 'DRAFT';
                return (
                  <button
                    key={docItem.slug}
                    type="button"
                    onClick={() => setSelectedSlug(docItem.slug)}
                    className={`w-full text-left p-3.5 transition-colors cursor-pointer ${
                      selected ? 'bg-[#090B14] border-l-2 border-[#00E5FF]' : 'hover:bg-[#090B14]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tabular">
                      <span className="text-[#9BA3BE]">
                        {String(docItem.orderIndex).padStart(2, '0')} · v{docItem.currentVersion}
                      </span>
                      <span className={statusColor}>{statusLabel}</span>
                    </div>
                    <p className="text-xs font-medium text-[#F4F5FA] mt-1">{docItem.shortTitle}</p>
                    <p className="text-[11px] text-[#9BA3BE] mt-0.5">
                      Actualizado: {formatDateTime(docItem.updatedAt)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Document Editor */}
          {activeDoc && (
            <div className="xl:col-span-8 space-y-5">
              <form
                onSubmit={handleSaveDraft}
                className="bg-[#101426] hairline-border rounded-xl p-6 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-[rgba(244,245,250,0.09)]">
                  <div className="space-y-1">
                    <p className="font-mono-tabular text-xs text-[#C83DFF]">
                      {activeDoc.status === 'published'
                        ? `PUBLICADO · v${activeDoc.currentVersion}`
                        : `${DRAFT_LEGAL_BANNER_LABEL} · v${activeDoc.currentVersion}`}
                    </p>
                    <h3 className="font-display text-lg font-semibold text-[#F4F5FA]">
                      Editar: {activeDoc.title}
                    </h3>
                    <p className="text-xs text-[#9BA3BE]">
                      Última actualización: {formatDateTime(activeDoc.updatedAt)} · Por:{' '}
                      {activeDoc.updatedBy}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2 space-y-1.5">
                    <label htmlFor="leg-title" className="block text-xs text-[#9BA3BE]">
                      Título del documento
                    </label>
                    <input
                      id="leg-title"
                      type="text"
                      required
                      maxLength={160}
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="leg-ver" className="block text-xs text-[#9BA3BE]">
                      Versión (ej. 0.2-draft o 1.0)
                    </label>
                    <input
                      id="leg-ver"
                      type="text"
                      required
                      maxLength={32}
                      value={editVersion}
                      onChange={(e) => setEditVersion(e.target.value)}
                      className="w-full px-3 py-2 text-sm font-mono-tabular rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2 space-y-1.5">
                    <label htmlFor="leg-sum" className="block text-xs text-[#9BA3BE]">
                      Resumen ejecutivo
                    </label>
                    <input
                      id="leg-sum"
                      type="text"
                      required
                      maxLength={500}
                      value={editSummary}
                      onChange={(e) => setEditSummary(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="leg-status" className="block text-xs text-[#9BA3BE]">
                      Estado de borrador
                    </label>
                    <select
                      id="leg-status"
                      value={editDraftStatus}
                      onChange={(e) =>
                        setEditDraftStatus(e.target.value as 'draft' | 'in_review')
                      }
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    >
                      <option value="draft" className="bg-[#090B14]">
                        DRAFT — Pendiente de revisión
                      </option>
                      <option value="in_review" className="bg-[#090B14]">
                        En revisión jurídica
                      </option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <label htmlFor="leg-content" className="text-[#9BA3BE]">
                      Texto completo (admite variables {'{{entityName}}'}, {'{{rfc}}'}, {'{{address}}'}, {'{{privacyEmail}}'}, {'{{supportEmail}}'}, {'{{phone}}'}, {'{{websiteUrl}}'}, {'{{dataOfficerName}}'}, {'{{jurisdiction}}'})
                    </label>
                    <span className="font-mono-tabular text-[#9BA3BE]">
                      {editContent.length}/24000
                    </span>
                  </div>
                  <textarea
                    id="leg-content"
                    rows={14}
                    required
                    maxLength={24000}
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs font-mono leading-relaxed rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="leg-change" className="block text-xs text-[#9BA3BE]">
                    Registro de cambios (obligatorio para historial inmutable) *
                  </label>
                  <input
                    id="leg-change"
                    type="text"
                    maxLength={400}
                    value={changeSummary}
                    onChange={(e) => setChangeSummary(e.target.value)}
                    placeholder="Ej. Actualización de cláusula de Derechos ARCO y proveedor de correo"
                    className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                  />
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="submit"
                    disabled={savingDoc}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] disabled:opacity-60 text-xs font-medium text-[#F4F5FA] cursor-pointer"
                  >
                    {savingDoc ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Save className="w-3.5 h-3.5" />
                    )}
                    Guardar nueva versión borrador
                  </button>
                </div>
              </form>

              {/* Guarded Explicit Publication Box */}
              <section className="bg-[#101426] hairline-border border-[#C83DFF]/35 rounded-xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-[#C83DFF] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h4 className="font-display text-sm font-semibold text-[#F4F5FA]">
                      Publicación explícita de documento aprobado jurídicamente
                    </h4>
                    <p className="text-xs text-[#9BA3BE] leading-relaxed">
                      Ningún documento se publica automáticamente. Solo publica este documento después de completar los datos legales faltantes y obtener revisión jurídica profesional.
                    </p>
                  </div>
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[#D8DDF0] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={legalReviewConfirmed}
                    onChange={(e) => setLegalReviewConfirmed(e.target.checked)}
                    className="mt-0.5 accent-[#C83DFF]"
                  />
                  <span>
                    Confirmo que este documento completó revisión jurídica en México, que no contiene datos inventados y que la versión asignada ({editVersion}) está lista para publicación oficial.
                  </span>
                </label>

                <button
                  type="button"
                  disabled={savingDoc || !legalReviewConfirmed}
                  onClick={() => void handlePublishDocument()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#090B14] hover:bg-[#171E38] disabled:opacity-45 text-xs font-medium text-[#00E5FF] hairline-border cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Publicar documento aprobado
                </button>
              </section>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: IMMUTABLE VERSION HISTORY */}
      {subTab === 'history' && (
        <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
          <div className="p-5 border-b border-[rgba(244,245,250,0.09)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                Historial inmutable de versiones por documento
              </h3>
              <p className="text-xs text-[#9BA3BE]">
                Cada guardado o publicación genera una instantánea auditable que no puede editarse ni borrarse.
              </p>
            </div>
            <select
              value={historySlug}
              onChange={(e) => setHistorySlug(e.target.value as LegalDocSlug)}
              className="px-3 py-2 text-xs rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              aria-label="Seleccionar documento para historial"
            >
              {documents.map((d) => (
                <option key={d.slug} value={d.slug} className="bg-[#090B14]">
                  {String(d.orderIndex).padStart(2, '0')}. {d.shortTitle}
                </option>
              ))}
            </select>
          </div>

          {loadingVersions ? (
            <div className="p-8 text-xs text-[#9BA3BE]">Consultando versiones en Firestore...</div>
          ) : versions.length === 0 ? (
            <div className="p-8 text-sm text-[#9BA3BE]">
              Aún no se han guardado versiones personalizadas en Firestore para este documento (se muestra el borrador base v0.1-draft).
            </div>
          ) : (
            <div className="divide-y divide-[rgba(244,245,250,0.08)]">
              {versions.map((ver) => (
                <div key={ver.id} className="p-5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="space-y-0.5">
                      <p className="font-mono-tabular text-xs text-[#00E5FF]">
                        v{ver.version} · {ver.status.toUpperCase()} · {formatDateTime(ver.createdAt)}
                      </p>
                      <p className="text-sm font-medium text-[#F4F5FA]">{ver.title}</p>
                      <p className="text-xs text-[#9BA3BE]">
                        Cambio: {ver.changeSummary} · Autor: {ver.authorEmail}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedVersionId((prev) => (prev === ver.id ? null : ver.id))
                      }
                      className="text-xs text-[#00E5FF] hover:underline cursor-pointer"
                    >
                      {expandedVersionId === ver.id ? 'Ocultar texto' : 'Ver instantánea'}
                    </button>
                  </div>
                  {expandedVersionId === ver.id && (
                    <pre className="mt-2 p-4 rounded-lg bg-[#090B14] hairline-border text-xs text-[#D8DDF0] whitespace-pre-wrap max-h-[320px] overflow-y-auto">
                      {ver.content}
                    </pre>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 3: MISSING LEGAL DATA & TECH PROVIDERS */}
      {subTab === 'entity' && (
        <form onSubmit={handleSaveEntity} className="space-y-6">
          <section className="bg-[#101426] hairline-border rounded-xl p-6 space-y-5">
            <div className="space-y-1">
              <p className="font-mono-tabular text-xs text-[#C83DFF]">
                Campos editables del responsable ({missingCount} pendientes)
              </p>
              <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                Identidad legal, domicilio y canales oficiales en México
              </h3>
              <p className="text-xs text-[#9BA3BE]">
                Deja vacío cualquier dato que aún no exista formalmente; los documentos mostrarán automáticamente un marcador de pendiente sin inventar información.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MISSING_LEGAL_FIELDS_SPEC.map((spec) => {
                const val = String(entityForm[spec.key] ?? '');
                const isMissing = val.trim().length === 0;
                return (
                  <div key={String(spec.key)} className="space-y-1.5">
                    <label
                      htmlFor={`ent-${String(spec.key)}`}
                      className="flex items-center justify-between gap-2 text-xs text-[#9BA3BE]"
                    >
                      <span>{spec.label}</span>
                      <span
                        className={`font-mono-tabular text-[10px] ${
                          isMissing ? 'text-[#C83DFF]' : 'text-[#00E5FF]'
                        }`}
                      >
                        {isMissing ? 'PENDIENTE' : 'COMPLETO'}
                      </span>
                    </label>
                    <input
                      id={`ent-${String(spec.key)}`}
                      type="text"
                      maxLength={320}
                      value={val}
                      onChange={(e) =>
                        setEntityForm((prev) => ({ ...prev, [spec.key]: e.target.value }))
                      }
                      placeholder={spec.placeholder}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                    />
                    <p className="text-[11px] text-[#9BA3BE]/75">Requerido en: {spec.requiredFor}</p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="bg-[#101426] hairline-border rounded-xl p-6 space-y-5">
            <div className="space-y-1">
              <p className="font-mono-tabular text-xs text-[#00E5FF]">
                Declaración transparente de proveedores tecnológicos (7 categorías)
              </p>
              <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                Estado real de integraciones conectadas vs. pendientes
              </h3>
              <p className="text-xs text-[#9BA3BE]">
                Nunca marques como conectado un servicio que todavía no esté operando realmente en la plataforma.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-[#090B14] hairline-border space-y-3">
                <p className="text-xs font-medium text-[#F4F5FA]">Proveedor de correo</p>
                <select
                  value={entityForm.emailProviderStatus}
                  onChange={(e) =>
                    setEntityForm((prev) => ({
                      ...prev,
                      emailProviderStatus: e.target.value as TechProviderConnectionStatus,
                    }))
                  }
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#101426] text-[#F4F5FA] hairline-border"
                >
                  <option value="not_connected">No conectado aún</option>
                  <option value="connected">Conectado y activo</option>
                </select>
                <input
                  type="text"
                  maxLength={120}
                  value={entityForm.emailProviderName}
                  onChange={(e) =>
                    setEntityForm((prev) => ({ ...prev, emailProviderName: e.target.value }))
                  }
                  placeholder="Nombre del proveedor (si aplica)"
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#101426] text-[#F4F5FA] hairline-border"
                />
              </div>

              <div className="p-4 rounded-lg bg-[#090B14] hairline-border space-y-3">
                <p className="text-xs font-medium text-[#F4F5FA]">Pasarela de pagos</p>
                <select
                  value={entityForm.paymentGatewayStatus}
                  onChange={(e) =>
                    setEntityForm((prev) => ({
                      ...prev,
                      paymentGatewayStatus: e.target.value as TechProviderConnectionStatus,
                    }))
                  }
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#101426] text-[#F4F5FA] hairline-border"
                >
                  <option value="not_connected">No conectada aún</option>
                  <option value="connected">Conectada y activa</option>
                </select>
                <input
                  type="text"
                  maxLength={120}
                  value={entityForm.paymentGatewayName}
                  onChange={(e) =>
                    setEntityForm((prev) => ({ ...prev, paymentGatewayName: e.target.value }))
                  }
                  placeholder="Nombre de la pasarela (si aplica)"
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#101426] text-[#F4F5FA] hairline-border"
                />
              </div>

              <div className="p-4 rounded-lg bg-[#090B14] hairline-border space-y-3">
                <p className="text-xs font-medium text-[#F4F5FA]">Herramientas de analítica</p>
                <select
                  value={entityForm.analyticsStatus}
                  onChange={(e) =>
                    setEntityForm((prev) => ({
                      ...prev,
                      analyticsStatus: e.target.value as TechProviderConnectionStatus,
                    }))
                  }
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#101426] text-[#F4F5FA] hairline-border"
                >
                  <option value="not_connected">No conectadas aún</option>
                  <option value="connected">Conectadas y activas</option>
                </select>
                <input
                  type="text"
                  maxLength={120}
                  value={entityForm.analyticsName}
                  onChange={(e) =>
                    setEntityForm((prev) => ({ ...prev, analyticsName: e.target.value }))
                  }
                  placeholder="Herramienta de analítica (si aplica)"
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#101426] text-[#F4F5FA] hairline-border"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="ent-hosting" className="block text-xs text-[#9BA3BE]">
                Notas de hosting e infraestructura
              </label>
              <input
                id="ent-hosting"
                type="text"
                maxLength={320}
                value={entityForm.hostingNotes}
                onChange={(e) =>
                  setEntityForm((prev) => ({ ...prev, hostingNotes: e.target.value }))
                }
                className="w-full px-3 py-2 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              />
            </div>

            <div className="divide-y divide-[rgba(244,245,250,0.08)] border-y border-[rgba(244,245,250,0.08)]">
              {providersInventory.map((p) => (
                <div key={p.id} className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div>
                    <span className="font-medium text-[#F4F5FA]">{p.name}</span>
                    <span className="text-[#9BA3BE]"> · {p.category}</span>
                  </div>
                  <span
                    className={`font-mono-tabular ${
                      p.connectionStatus === 'connected' ? 'text-[#00E5FF]' : 'text-[#9BA3BE]'
                    }`}
                  >
                    {p.connectionStatus === 'connected' ? 'CONECTADO' : 'NO CONECTADO'}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="submit"
              disabled={savingEntity}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] disabled:opacity-60 text-xs font-medium text-[#F4F5FA] cursor-pointer"
            >
              {savingEntity && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              Guardar datos legales y proveedores
            </button>
          </section>
        </form>
      )}

      {/* TAB 4: ARCO REQUESTS & CONSENT EVIDENCES */}
      {subTab === 'requests' && (
        <div className="space-y-6">
          <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
            <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
              <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                Solicitudes de Derechos ARCO y Privacidad ({privacyRequests.length})
              </h3>
            </div>
            {privacyRequests.length === 0 ? (
              <div className="p-6 text-sm text-[#9BA3BE]">
                No hay solicitudes ARCO registradas en Cloud Firestore todavía (0).
              </div>
            ) : (
              <div className="divide-y divide-[rgba(244,245,250,0.08)]">
                {privacyRequests.map((req) => (
                  <div key={req.id} className="p-5 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-mono-tabular text-xs text-[#00E5FF]">
                          {req.requestType} · Folio {req.id}
                        </p>
                        <p className="text-sm font-medium text-[#F4F5FA]">
                          {req.fullName} ({req.email})
                        </p>
                        <p className="text-xs text-[#9BA3BE] mt-1">{req.details}</p>
                      </div>
                      <span className="font-mono-tabular text-xs text-[#9BA3BE]">
                        {formatDateTime(req.createdAt)}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center pt-2">
                      <select
                        value={reqStatuses[req.id] || req.status}
                        onChange={(e) =>
                          setReqStatuses((prev) => ({
                            ...prev,
                            [req.id]: e.target.value as PrivacyRequestStatus,
                          }))
                        }
                        className="md:col-span-3 px-3 py-2 text-xs rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                      >
                        <option value="recibida">Recibida</option>
                        <option value="en_revision">En revisión</option>
                        <option value="atendida">Atendida</option>
                        <option value="rechazada">Improcedente / Rechazada</option>
                      </select>
                      <input
                        type="text"
                        maxLength={800}
                        value={reqNotes[req.id] ?? ''}
                        onChange={(e) =>
                          setReqNotes((prev) => ({ ...prev, [req.id]: e.target.value }))
                        }
                        placeholder="Nota de seguimiento o resolución (visible para el titular)..."
                        className="md:col-span-6 px-3 py-2 text-xs rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                      />
                      <button
                        type="button"
                        disabled={updatingReqId === req.id}
                        onClick={() => void handleUpdatePrivacyRequest(req.id)}
                        className="md:col-span-3 px-4 py-2 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] disabled:opacity-50 text-xs font-medium text-[#F4F5FA] cursor-pointer"
                      >
                        {updatingReqId === req.id ? 'Guardando...' : 'Guardar respuesta'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
            <div className="p-5 border-b border-[rgba(244,245,250,0.09)]">
              <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
                Registro inmutable de evidencias de aceptación ({consents.length})
              </h3>
              <p className="text-xs text-[#9BA3BE]">
                Acredita versiones aceptadas, fecha exacta, mayoría de edad o autorización de tutor y consentimiento opcional de marketing (solo cuando el titular marcó la casilla).
              </p>
            </div>
            {consents.length === 0 ? (
              <div className="p-6 text-sm text-[#9BA3BE]">
                Todavía no hay evidencias de aceptación registradas en Cloud Firestore (0).
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-[rgba(244,245,250,0.09)] font-mono-tabular text-[#9BA3BE]">
                      <th className="py-3 px-4 font-medium">Fecha</th>
                      <th className="py-3 px-4 font-medium">Titular</th>
                      <th className="py-3 px-4 font-medium">Contexto</th>
                      <th className="py-3 px-4 font-medium">Versiones aceptadas</th>
                      <th className="py-3 px-4 font-medium">Edad / Tutor</th>
                      <th className="py-3 px-4 font-medium">Marketing</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[rgba(244,245,250,0.07)]">
                    {consents.map((c) => (
                      <tr key={c.id} className="hover:bg-[#090B14]/40">
                        <td className="py-3 px-4 font-mono-tabular text-[#9BA3BE] whitespace-nowrap">
                          {formatDateTime(c.createdAt)}
                        </td>
                        <td className="py-3 px-4 text-[#F4F5FA]">{c.userEmail}</td>
                        <td className="py-3 px-4 font-mono-tabular text-[#00E5FF]">{c.context}</td>
                        <td className="py-3 px-4 text-[#9BA3BE]">
                          Priv: {c.privacyVersion} · Términos: {c.termsAccepted ? c.termsVersion : 'N/A'} · Contrato:{' '}
                          {c.educationContractAccepted ? c.educationContractVersion : 'N/A'}
                        </td>
                        <td className="py-3 px-4 text-[#9BA3BE]">
                          {c.ageDeclaration === 'minor_with_guardian'
                            ? `Menor · Tutor: ${c.guardianName} (${c.guardianEmail})`
                            : 'Mayor de 18'}
                        </td>
                        <td className="py-3 px-4 font-mono-tabular">
                          {c.marketingOptIn ? (
                            <span className="text-[#00E5FF]">Otorgado</span>
                          ) : (
                            <span className="text-[#9BA3BE]">No otorgado</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
