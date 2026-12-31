import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FileText,
  Loader2,
  Printer,
  Scale,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  DEFAULT_LEGAL_DOCUMENTS,
  DEFAULT_LEGAL_ENTITY_CONFIG,
  DRAFT_LEGAL_BANNER_LABEL,
  getMissingLegalFieldsCount,
  getTechProvidersInventory,
  interpolateLegalContent,
  MISSING_LEGAL_FIELDS_SPEC,
} from '../data/legalCatalog';
import { useAuth } from '../context/AuthContext';
import {
  createPrivacyRequest,
  getLegalEntityConfig,
  listMergedLegalDocuments,
  listUserPrivacyRequests,
} from '../services/legalService';
import type {
  LegalDocSlug,
  LegalDocumentRecord,
  LegalEntityConfigRecord,
  PageRoute,
  PrivacyRequestRecord,
  PrivacyRequestType,
} from '../types/academy';

interface LegalCenterPageProps {
  initialSlug?: LegalDocSlug | null;
  onSelectSlug: (slug: LegalDocSlug) => void;
  onNavigate: (route: PageRoute) => void;
}

const PRIVACY_REQUEST_TYPES: PrivacyRequestType[] = [
  'Acceso (ARCO)',
  'Rectificación (ARCO)',
  'Cancelación (ARCO)',
  'Oposición (ARCO)',
  'Revocación de consentimiento',
  'Limitación de uso o divulgación',
  'Consulta general de privacidad',
];

function formatDate(date: Date | null | undefined): string {
  if (!date) return 'Borrador base · Sin publicación definitiva';
  return new Intl.DateTimeFormat('es-MX', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

function renderFormattedLine(line: string, index: number) {
  const trimmed = line.trim();
  if (!trimmed) {
    return <div key={index} className="h-2" aria-hidden="true" />;
  }

  // Highlight editable bracket placeholders clearly without raw HTML
  const parts = trimmed.split(/(\[[^\]]+\])/g);
  const renderSpans = () =>
    parts.map((part, idx) =>
      part.startsWith('[') && part.endsWith(']') ? (
        <span
          key={idx}
          className="font-mono-tabular text-[13px] text-[#00E5FF] print:text-black underline decoration-dotted underline-offset-4"
        >
          {part}
        </span>
      ) : (
        <span key={idx}>{part}</span>
      )
    );

  // Numbered major section heading (e.g. "1. IDENTIDAD Y DOMICILIO...")
  if (/^\d+\.\s+[A-ZÁÉÍÓÚÑ]/.test(trimmed)) {
    return (
      <h2
        key={index}
        className="font-display text-base sm:text-lg font-semibold text-[#F4F5FA] print:text-black pt-6 pb-1 border-t border-[rgba(244,245,250,0.08)] print:border-neutral-300"
      >
        {renderSpans()}
      </h2>
    );
  }

  // Subheading (e.g., "A) Finalidades Primarias..." or all-caps short heading)
  if (/^[A-Z]\)\s+/.test(trimmed) || (trimmed.length < 75 && trimmed === trimmed.toUpperCase() && /[A-ZÁÉÍÓÚÑ]/.test(trimmed))) {
    return (
      <h3
        key={index}
        className="font-display text-sm font-semibold text-[#00E5FF] print:text-black pt-3"
      >
        {renderSpans()}
      </h3>
    );
  }

  // Bullet point
  if (trimmed.startsWith('• ')) {
    return (
      <p
        key={index}
        className="text-sm sm:text-[15px] text-[#D8DDF0] print:text-neutral-900 leading-relaxed pl-4 relative"
      >
        <span className="absolute left-0 text-[#00E5FF] print:text-black" aria-hidden="true">
          ·
        </span>
        {renderSpans().slice(0)}
      </p>
    );
  }

  return (
    <p
      key={index}
      className="text-sm sm:text-[15px] text-[#D8DDF0] print:text-neutral-900 leading-relaxed"
    >
      {renderSpans()}
    </p>
  );
}

export function LegalCenterPage({
  initialSlug,
  onSelectSlug,
  onNavigate,
}: LegalCenterPageProps) {
  const { user, authReady, authBusy, signIn } = useAuth();

  const [documents, setDocuments] = useState<LegalDocumentRecord[]>(DEFAULT_LEGAL_DOCUMENTS);
  const [entityConfig, setEntityConfig] =
    useState<LegalEntityConfigRecord>(DEFAULT_LEGAL_ENTITY_CONFIG);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSlug, setSelectedSlug] = useState<LegalDocSlug>(
    initialSlug || 'aviso-privacidad-integral'
  );

  // ARCO Privacy Request form state (shown on contacto-privacidad)
  const [arcoName, setArcoName] = useState('');
  const [arcoEmail, setArcoEmail] = useState('');
  const [arcoType, setArcoType] = useState<PrivacyRequestType>('Acceso (ARCO)');
  const [arcoDetails, setArcoDetails] = useState('');
  const [submittingArco, setSubmittingArco] = useState(false);
  const [arcoError, setArcoError] = useState<string | null>(null);
  const [arcoFolio, setArcoFolio] = useState<string | null>(null);
  const [userRequests, setUserRequests] = useState<PrivacyRequestRecord[]>([]);

  useEffect(() => {
    if (initialSlug) {
      setSelectedSlug(initialSlug);
    }
  }, [initialSlug]);

  useEffect(() => {
    if (user) {
      setArcoName((prev) => prev || user.displayName || '');
      setArcoEmail((prev) => prev || user.email || '');
    }
  }, [user]);

  const loadLegalData = useCallback(async () => {
    setLoading(true);
    try {
      const [docs, cfg] = await Promise.all([
        listMergedLegalDocuments(),
        getLegalEntityConfig(),
      ]);
      setDocuments(docs);
      setEntityConfig(cfg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadLegalData();
  }, [loadLegalData]);

  useEffect(() => {
    if (!authReady || !user) {
      setUserRequests([]);
      return;
    }
    listUserPrivacyRequests(user.uid)
      .then(setUserRequests)
      .catch(() => {
        setUserRequests([]);
      });
  }, [authReady, user]);

  const filteredDocs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return documents;
    return documents.filter((doc) => {
      const interpolated = interpolateLegalContent(doc.content, entityConfig).toLowerCase();
      return (
        doc.title.toLowerCase().includes(q) ||
        doc.shortTitle.toLowerCase().includes(q) ||
        doc.summary.toLowerCase().includes(q) ||
        doc.category.toLowerCase().includes(q) ||
        interpolated.includes(q)
      );
    });
  }, [documents, searchQuery, entityConfig]);

  const activeDoc = useMemo(
    () => documents.find((d) => d.slug === selectedSlug) || documents[0],
    [documents, selectedSlug]
  );

  const interpolatedContent = useMemo(
    () => interpolateLegalContent(activeDoc.content, entityConfig),
    [activeDoc.content, entityConfig]
  );

  const techProviders = useMemo(
    () => getTechProvidersInventory(entityConfig),
    [entityConfig]
  );

  const missingFieldsCount = useMemo(
    () => getMissingLegalFieldsCount(entityConfig),
    [entityConfig]
  );

  const handleChooseDoc = (slug: LegalDocSlug) => {
    setSelectedSlug(slug);
    onSelectSlug(slug);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleArcoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setArcoError(null);
    setArcoFolio(null);

    if (arcoName.trim().length < 2) {
      setArcoError('Ingresa tu nombre completo.');
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(arcoEmail.trim())) {
      setArcoError('Ingresa un correo electrónico válido.');
      return;
    }
    if (arcoDetails.trim().length < 10) {
      setArcoError('Describe tu solicitud ARCO o de privacidad (mínimo 10 caracteres).');
      return;
    }

    let activeUser = user;
    if (!activeUser) {
      activeUser = await signIn();
      if (!activeUser) return;
    }

    setSubmittingArco(true);
    try {
      const created = await createPrivacyRequest({
        fullName: arcoName.trim(),
        email: arcoEmail.trim(),
        requestType: arcoType,
        details: arcoDetails.trim(),
      });
      setArcoFolio(created.id);
      setArcoDetails('');
      const refreshed = await listUserPrivacyRequests(activeUser.uid);
      setUserRequests(refreshed);
    } catch {
      setArcoError('No fue posible registrar tu solicitud en el servidor. Intenta nuevamente.');
    } finally {
      setSubmittingArco(false);
    }
  };

  const statusText =
    activeDoc.status === 'published'
      ? 'Documento publicado y aprobado'
      : activeDoc.status === 'in_review'
      ? 'EN REVISIÓN JURÍDICA — NO PUBLICADO'
      : DRAFT_LEGAL_BANNER_LABEL;

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-10 legal-print-root">
      {/* Editorial Top Header */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[rgba(244,245,250,0.09)] print:border-neutral-300">
        <div className="space-y-3 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-mono-tabular text-[#00E5FF] print:text-black">
            <Scale className="w-3.5 h-3.5" />
            <span>Legal &amp; Privacy Center · Marco normativo México</span>
          </div>
          <h1
            className="font-display font-bold tracking-tight text-[#F4F5FA] print:text-black leading-[1.06]"
            style={{ fontSize: 'clamp(2.15rem, 4vw, 3.25rem)' }}
          >
            Centro Legal, Privacidad y Cumplimiento
          </h1>
          <p className="text-sm sm:text-base text-[#9BA3BE] print:text-neutral-700 leading-relaxed">
            Consulta los 11 documentos institucionales, el inventario real de proveedores tecnológicos, los alcances educativos y el canal verificado para ejercer Derechos ARCO.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 no-print">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg nexus-btn-secondary text-xs font-medium cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-4 h-4 text-[#00E5FF]" />
            Versión imprimible
          </button>
          <button
            type="button"
            onClick={() => handleChooseDoc('contacto-privacidad')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg nexus-btn-primary text-xs font-medium cursor-pointer whitespace-nowrap"
          >
            <ShieldCheck className="w-4 h-4" />
            Solicitudes ARCO
          </button>
        </div>
      </section>

      {/* Main Split: Index Sidebar (no-print) + Editorial Document Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sidebar: Search + 11 Document Index */}
        <aside className="lg:col-span-4 xl:col-span-3 space-y-5 lg:sticky lg:top-24 lg:self-start lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:overscroll-contain no-print">
          {/* Policy Search */}
          <div className="nexus-surface rounded-2xl p-4 space-y-3">
            <label
              htmlFor="legal-search"
              className="block font-mono-tabular text-xs text-[#9BA3BE]"
            >
              Buscador de políticas ({documents.length} documentos)
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#9BA3BE] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="legal-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar ARCO, cookies, RVOE, IA..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg bg-[#090B14] text-[#F4F5FA] placeholder:text-[#9BA3BE]/70 hairline-border"
              />
            </div>
            {searchQuery.trim() && (
              <p className="font-mono-tabular text-[11px] text-[#00E5FF]">
                {filteredDocs.length} coincidencia(s) encontrada(s)
              </p>
            )}
          </div>

          {/* 11-Document Index */}
          <nav
            aria-label="Índice de documentos legales"
            className="nexus-surface rounded-2xl p-3 space-y-1"
          >
            {filteredDocs.length === 0 ? (
              <p className="p-3 text-xs text-[#9BA3BE]">
                No se encontraron documentos para &ldquo;{searchQuery}&rdquo;.
              </p>
            ) : (
              filteredDocs.map((doc) => {
                const isActive = doc.slug === activeDoc.slug;
                return (
                  <button
                    key={doc.slug}
                    type="button"
                    onClick={() => handleChooseDoc(doc.slug)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl transition-colors cursor-pointer space-y-0.5 ${
                      isActive
                        ? 'bg-[#090B14] text-[#00E5FF] hairline-border border-[#00E5FF]/35'
                        : 'text-[#F4F5FA]/85 hover:bg-[#090B14]/60 hover:text-[#F4F5FA]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tabular text-[11px] text-[#9BA3BE]">
                        {String(doc.orderIndex).padStart(2, '0')}.
                      </span>
                      <span className="font-mono-tabular text-[10px] text-[#9BA3BE]">
                        {doc.status === 'published' ? `v${doc.currentVersion}` : 'DRAFT'}
                      </span>
                    </div>
                    <p className="text-xs font-medium leading-snug">{doc.title}</p>
                  </button>
                );
              })
            )}
          </nav>

          {/* Compact Inventory Transparency Box */}
          <div className="nexus-surface rounded-2xl p-4 space-y-2 text-xs">
            <p className="font-mono-tabular text-[11px] text-[#C83DFF]">
              Estado de revisión jurídica
            </p>
            <p className="text-[#9BA3BE] leading-relaxed">
              Datos del responsable pendientes por completar:{' '}
              <span className="font-mono-tabular text-[#F4F5FA]">
                {missingFieldsCount}/{MISSING_LEGAL_FIELDS_SPEC.length}
              </span>
              . Los campos entre corchetes se completan exclusivamente desde AULEVORA CONTROL.
            </p>
          </div>
        </aside>

        {/* Right Document Reading Column */}
        <article className="lg:col-span-8 xl:col-span-9 space-y-6">
          {/* Mandatory Draft / Review Warning Notice */}
          {activeDoc.status !== 'published' && (
            <div
              role="note"
              className="bg-[#101426] hairline-border rounded-xl p-5 flex items-start gap-3.5 print:bg-neutral-100 print:border-neutral-400"
            >
              <AlertTriangle className="w-5 h-5 text-[#C83DFF] print:text-black shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-mono-tabular text-xs font-semibold text-[#C83DFF] print:text-black">
                  {statusText}
                </p>
                <p className="text-xs text-[#9BA3BE] print:text-neutral-800 leading-relaxed">
                  Este texto es un borrador institucional sujeto a revisión, personalización de campos pendientes y aprobación jurídica formal antes de su publicación definitiva. No inventa razón social, RFC, domicilio ni registros oficiales.
                </p>
              </div>
            </div>
          )}

          {/* Document Header & Metadata */}
          <div className="bg-[#101426] hairline-border rounded-xl p-6 sm:p-10 space-y-6 print:bg-white print:border-0 print:p-0">
            <header className="space-y-3 pb-6 border-b border-[rgba(244,245,250,0.09)] print:border-neutral-300">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono-tabular text-[#9BA3BE] print:text-neutral-700">
                <span className="text-[#00E5FF] print:text-black">
                  Documento {String(activeDoc.orderIndex).padStart(2, '0')} de {documents.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeDoc.category}</span>
                <span aria-hidden="true">·</span>
                <span>Versión {activeDoc.currentVersion}</span>
                <span aria-hidden="true">·</span>
                <span>Actualización: {formatDate(activeDoc.updatedAt)}</span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F5FA] print:text-black leading-tight">
                {activeDoc.title}
              </h1>

              <p className="text-sm text-[#9BA3BE] print:text-neutral-700 leading-relaxed max-w-3xl">
                {activeDoc.summary}
              </p>
            </header>

            {loading ? (
              <div className="py-10 flex items-center gap-3 text-sm text-[#9BA3BE]">
                <Loader2 className="w-4 h-4 animate-spin text-[#00E5FF]" />
                Cargando versión más reciente del documento...
              </div>
            ) : (
              <div className="max-w-3xl space-y-2.5">
                {interpolatedContent
                  .split('\n')
                  .map((line, idx) => renderFormattedLine(line, idx))}
              </div>
            )}

            {/* Structured Live Technology Providers Inventory on Privacy & Cookies Docs */}
            {(activeDoc.slug === 'aviso-privacidad-integral' ||
              activeDoc.slug === 'politica-cookies') && (
              <section className="pt-8 mt-8 border-t border-[rgba(244,245,250,0.09)] print:border-neutral-300 space-y-4">
                <div className="space-y-1">
                  <p className="font-mono-tabular text-xs text-[#00E5FF] print:text-black">
                    Transparencia tecnológica verificable
                  </p>
                  <h2 className="font-display text-lg font-semibold text-[#F4F5FA] print:text-black">
                    Inventario de proveedores tecnológicos (Estado real de conexión)
                  </h2>
                  <p className="text-xs text-[#9BA3BE] print:text-neutral-700">
                    Declaramos únicamente los servicios realmente conectados en la plataforma; los servicios pendientes se identifican expresamente como no conectados.
                  </p>
                </div>

                <div className="overflow-x-auto hairline-border rounded-lg">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#090B14] print:bg-neutral-100 text-[#9BA3BE] print:text-black font-mono-tabular border-b border-[rgba(244,245,250,0.09)]">
                      <tr>
                        <th className="py-3 px-4">Proveedor</th>
                        <th className="py-3 px-4">Estado real</th>
                        <th className="py-3 px-4">Finalidad / Datos tratados</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[rgba(244,245,250,0.08)] print:divide-neutral-300">
                      {techProviders.map((prov) => (
                        <tr key={prov.id} className="align-top">
                          <td className="py-3.5 px-4">
                            <p className="font-medium text-[#F4F5FA] print:text-black">
                              {prov.name}
                            </p>
                            <p className="text-[11px] text-[#9BA3BE] print:text-neutral-600">
                              {prov.category}
                            </p>
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap font-mono-tabular">
                            <span
                              className={
                                prov.connectionStatus === 'connected'
                                  ? 'text-[#00E5FF] print:text-black'
                                  : 'text-[#9BA3BE] print:text-neutral-600'
                              }
                            >
                              {prov.connectionStatus === 'connected'
                                ? 'Conectado actualmente'
                                : 'No conectado'}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 space-y-1 text-[#D8DDF0] print:text-neutral-900">
                            <p>{prov.purpose}</p>
                            <p className="text-[11px] text-[#9BA3BE] print:text-neutral-700">
                              Datos: {prov.dataProcessed}
                            </p>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Interactive ARCO & Privacy Requests Form on Document 11 */}
            {activeDoc.slug === 'contacto-privacidad' && (
              <section className="pt-8 mt-8 border-t border-[rgba(244,245,250,0.09)] space-y-6 no-print">
                <div className="space-y-1">
                  <p className="font-mono-tabular text-xs text-[#00E5FF]">
                    Formulario verificado · Registro en Cloud Firestore
                  </p>
                  <h2 className="font-display text-xl font-semibold text-[#F4F5FA]">
                    Registrar solicitud de Derechos ARCO o Privacidad
                  </h2>
                  <p className="text-xs text-[#9BA3BE] leading-relaxed">
                    Tu solicitud queda aislada exclusivamente a tu cuenta y al responsable de AULEVORA CONTROL, con folio y seguimiento de estado.
                  </p>
                </div>

                <form
                  onSubmit={handleArcoSubmit}
                  noValidate
                  className="bg-[#090B14] hairline-border rounded-xl p-5 sm:p-6 space-y-5 max-w-2xl"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="arco-name" className="block text-xs text-[#9BA3BE]">
                        Nombre completo del titular o tutor *
                      </label>
                      <input
                        id="arco-name"
                        type="text"
                        required
                        maxLength={120}
                        value={arcoName}
                        onChange={(e) => setArcoName(e.target.value)}
                        placeholder="Nombre completo"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#101426] text-[#F4F5FA] hairline-border"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="arco-email" className="block text-xs text-[#9BA3BE]">
                        Correo electrónico para notificaciones *
                      </label>
                      <input
                        id="arco-email"
                        type="email"
                        required
                        maxLength={160}
                        value={arcoEmail}
                        onChange={(e) => setArcoEmail(e.target.value)}
                        placeholder="correo@ejemplo.com"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#101426] text-[#F4F5FA] hairline-border"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="arco-type" className="block text-xs text-[#9BA3BE]">
                      Tipo de derecho o solicitud *
                    </label>
                    <select
                      id="arco-type"
                      value={arcoType}
                      onChange={(e) => setArcoType(e.target.value as PrivacyRequestType)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#101426] text-[#F4F5FA] hairline-border"
                    >
                      {PRIVACY_REQUEST_TYPES.map((t) => (
                        <option key={t} value={t} className="bg-[#090B14]">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <label htmlFor="arco-details" className="text-[#9BA3BE]">
                        Descripción clara de los datos y derecho a ejercer *
                      </label>
                      <span className="font-mono-tabular text-[#9BA3BE]">
                        {arcoDetails.length}/1500
                      </span>
                    </div>
                    <textarea
                      id="arco-details"
                      rows={4}
                      required
                      maxLength={1500}
                      value={arcoDetails}
                      onChange={(e) => setArcoDetails(e.target.value)}
                      placeholder="Indica qué datos deseas consultar, rectificar, cancelar u oponerte a su tratamiento, o si revocas un consentimiento opcional..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#101426] text-[#F4F5FA] hairline-border"
                    />
                  </div>

                  {arcoError && (
                    <div role="alert" className="p-3.5 rounded-lg bg-[#101426] hairline-border text-xs text-[#FF8A8A]">
                      {arcoError}
                    </div>
                  )}

                  {arcoFolio && (
                    <div
                      role="status"
                      className="p-4 rounded-lg bg-[#101426] hairline-border border-[#00E5FF]/40 space-y-1"
                    >
                      <p className="inline-flex items-center gap-2 text-xs font-medium text-[#00E5FF]">
                        <CheckCircle2 className="w-4 h-4" />
                        Solicitud de privacidad registrada correctamente
                      </p>
                      <p className="font-mono-tabular text-[11px] text-[#9BA3BE]">
                        Folio ARCO: {arcoFolio}
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submittingArco || authBusy}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#7653D6] hover:bg-[#8765E5] disabled:opacity-60 text-xs font-medium text-[#F4F5FA] transition-colors cursor-pointer"
                  >
                    {(submittingArco || authBusy) && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    {user ? 'Registrar solicitud ARCO' : 'Iniciar sesión con Google y registrar'}
                  </button>
                </form>

                {user && userRequests.length > 0 && (
                  <div className="space-y-3 max-w-2xl">
                    <p className="font-mono-tabular text-xs text-[#00E5FF]">
                      Mis solicitudes de privacidad registradas ({userRequests.length})
                    </p>
                    <div className="divide-y divide-[rgba(244,245,250,0.08)] bg-[#090B14] hairline-border rounded-xl overflow-hidden">
                      {userRequests.map((req) => (
                        <div key={req.id} className="p-4 space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-semibold text-[#F4F5FA]">{req.requestType}</p>
                            <span className="font-mono-tabular text-[11px] uppercase text-[#00E5FF]">
                              {req.status}
                            </span>
                          </div>
                          <p className="text-xs text-[#9BA3BE]">{req.details}</p>
                          <p className="font-mono-tabular text-[11px] text-[#9BA3BE]/75">
                            Folio: {req.id} · {formatDate(req.createdAt)}
                          </p>
                          {req.responseNote && (
                            <p className="text-xs text-[#00E5FF] pt-1">
                              Respuesta institucional: {req.responseNote}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* Document Footer Metadata */}
            <footer className="pt-6 mt-8 border-t border-[rgba(244,245,250,0.09)] print:border-neutral-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#9BA3BE] print:text-neutral-700">
              <div className="flex items-center gap-2">
                <FileText className="w-3.5 h-3.5 text-[#00E5FF] print:hidden" />
                <span>
                  Último cambio: {activeDoc.changeSummary} · Responsable: {activeDoc.updatedBy}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contacto')}
                className="text-[#00E5FF] hover:underline cursor-pointer no-print self-start sm:self-auto"
              >
                Solicitar atención humana
              </button>
            </footer>
          </div>
        </article>
      </div>
    </div>
  );
}
