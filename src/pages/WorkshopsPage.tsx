import { useEffect, useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { ACADEMIC_TRANSPARENCY_NOTICE, SCHOOLS, WORKSHOPS } from '../data/academyData';
import type {
  LegalDocSlug,
  WorkshopEvent,
  WorkshopFormat,
  WorkshopRegistrationRecord,
} from '../types/academy';
import { useAuth } from '../context/AuthContext';
import {
  listUserWorkshopRegistrations,
  registerForWorkshop,
} from '../services/firebase';
import {
  listMergedLegalDocuments,
  recordLegalConsentApi,
} from '../services/legalService';
import {
  INITIAL_LEGAL_ACCEPTANCE,
  LegalAcceptanceBox,
  validateLegalAcceptance,
  type LegalAcceptanceState,
} from '../components/LegalAcceptanceBox';
import { EDITORIAL_IMAGES, EditorialImageFrame } from '../components/MotionPrimitives';

const FORMATS: Array<WorkshopFormat | 'Todos'> = [
  'Todos',
  'Taller',
  'Seminario',
  'Masterclass',
  'Conferencia',
  'Evento online',
];

interface WorkshopsPageProps {
  onOpenLegalDoc?: (slug?: LegalDocSlug) => void;
}

export function WorkshopsPage({ onOpenLegalDoc }: WorkshopsPageProps) {
  const { user, authReady, authBusy, signIn } = useAuth();
  const [formatFilter, setFormatFilter] = useState<WorkshopFormat | 'Todos'>('Todos');
  const [registrations, setRegistrations] = useState<WorkshopRegistrationRecord[]>([]);
  const [loadingRegs, setLoadingRegs] = useState(false);
  const [activeWorkshop, setActiveWorkshop] = useState<WorkshopEvent | null>(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null
  );
  const [legalAcceptance, setLegalAcceptance] = useState<LegalAcceptanceState>(
    INITIAL_LEGAL_ACCEPTANCE
  );
  const [docVersions, setDocVersions] = useState({
    terms: '0.1-draft',
    privacy: '0.1-draft',
  });

  useEffect(() => {
    listMergedLegalDocuments()
      .then((docs) => {
        const findVer = (slug: LegalDocSlug) =>
          docs.find((d) => d.slug === slug)?.currentVersion || '0.1-draft';
        setDocVersions({
          terms: findVer('terminos-condiciones'),
          privacy: findVer('aviso-privacidad-integral'),
        });
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (user) {
      setFullName((prev) => prev || user.displayName || '');
      setEmail((prev) => prev || user.email || '');
    }
  }, [user]);

  useEffect(() => {
    if (!authReady || !user) {
      setRegistrations([]);
      return;
    }
    setLoadingRegs(true);
    listUserWorkshopRegistrations(user.uid)
      .then(setRegistrations)
      .catch((err) => {
        console.error('Error loading workshop registrations:', err);
      })
      .finally(() => setLoadingRegs(false));
  }, [authReady, user]);

  const filteredWorkshops =
    formatFilter === 'Todos'
      ? WORKSHOPS
      : WORKSHOPS.filter((w) => w.format === formatFilter);

  const registeredIds = new Set(
    registrations.filter((r) => r.status === 'registrada').map((r) => r.workshopId)
  );

  const handleOpenReserve = (ws: WorkshopEvent) => {
    setActiveWorkshop(ws);
    setFeedback(null);
    setLegalAcceptance(INITIAL_LEGAL_ACCEPTANCE);
    if (user) {
      setFullName(user.displayName || fullName);
      setEmail(user.email || email);
    }
  };

  const handleConfirmRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeWorkshop) return;
    setFeedback(null);

    const legalError = validateLegalAcceptance('workshop', legalAcceptance);
    if (legalError) {
      setFeedback({ type: 'error', message: legalError });
      return;
    }

    let currentUser = user;
    if (!currentUser) {
      currentUser = await signIn();
      if (!currentUser) return;
    }

    const cleanName = fullName.trim() || currentUser.displayName || '';
    const cleanEmail = email.trim() || currentUser.email || '';

    if (cleanName.length < 2) {
      setFeedback({ type: 'error', message: 'Ingresa tu nombre completo (mínimo 2 caracteres).' });
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cleanEmail)) {
      setFeedback({ type: 'error', message: 'Ingresa un correo electrónico válido.' });
      return;
    }

    setSubmitting(true);
    try {
      await recordLegalConsentApi({
        context: 'workshop',
        termsAccepted: legalAcceptance.termsAccepted,
        termsVersion: docVersions.terms,
        privacyNoticeAcknowledged: legalAcceptance.privacyNoticeAcknowledged,
        privacyVersion: docVersions.privacy,
        educationContractAccepted: false,
        educationContractVersion: 'n/a',
        marketingOptIn: legalAcceptance.marketingOptIn,
        ageDeclaration: 'adult_18_plus',
      });

      const result = await registerForWorkshop({
        workshopId: activeWorkshop.id,
        workshopTitle: activeWorkshop.title,
        fullName: cleanName,
        email: cleanEmail,
      });
      const updated = await listUserWorkshopRegistrations(currentUser.uid);
      setRegistrations(updated);
      setLegalAcceptance(INITIAL_LEGAL_ACCEPTANCE);
      setFeedback({
        type: 'success',
        message: `Pre-registro de interés y evidencia legal confirmados en servidor. Folio: ${result.id}`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'No se pudo completar el registro en el servidor. Intenta nuevamente.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 space-y-14">
      {/* Cinematic Architectural Workshops Hero */}
      <section className="relative rounded-2xl overflow-hidden hairline-border group">
        <EditorialImageFrame
          src={EDITORIAL_IMAGES.workshopsAuditorium}
          alt="Auditorio digital y estudio de NEXUS WORKSHOPS"
          title="NEXUS WORKSHOPS"
          accentHex="#C83DFF"
          priority
          scrimVariant="left"
          className="h-[340px] sm:h-[380px] w-full"
        />
        <div className="absolute inset-0 flex items-end p-6 sm:p-10 lg:p-12">
          <div className="space-y-4 max-w-3xl">
            <p className="font-mono-tabular text-xs text-[#C83DFF]">
              NEXUS WORKSHOPS · Sección independiente de talleres y sesiones prácticas
            </p>
            <h1
              className="font-display font-bold tracking-tight text-[#F4F5FA] leading-[1.06]"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.5rem)' }}
            >
              Talleres, masterclasses y sesiones abiertas desde cero
            </h1>
            <p className="text-sm sm:text-base text-[#F4F5FA]/82 max-w-2xl leading-relaxed">
              Espacios cortos independientes del catálogo regular para practicar una herramienta o habilidad puntual sin conocimientos previos. Las convocatorias no tienen fechas cerradas ni aranceles publicados; puedes dejar tu pre-registro de interés en Cloud Firestore.
            </p>
          </div>
        </div>
      </section>

      <p className="text-xs text-[#9BA3BE]/85 max-w-4xl leading-relaxed">
        {ACADEMIC_TRANSPARENCY_NOTICE}
      </p>

      {/* Format Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {FORMATS.map((fmt) => (
          <button
            key={fmt}
            type="button"
            onClick={() => setFormatFilter(fmt)}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              formatFilter === fmt
                ? 'nexus-btn-primary'
                : 'nexus-surface-interactive text-[#9BA3BE] hover:text-[#F4F5FA]'
            }`}
          >
            {fmt}
          </button>
        ))}
      </div>

      {/* Registration Inline Panel when workshop selected */}
      {activeWorkshop && (
        <section className="nexus-surface rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-[rgba(244,245,250,0.09)]">
            <div className="space-y-1">
              <p className="font-mono-tabular text-xs text-[#00E5FF]">
                Pre-registro de interés · {activeWorkshop.code} · {activeWorkshop.format}
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#F4F5FA]">
                {activeWorkshop.title}
              </h2>
              <p className="text-xs text-[#9BA3BE]">
                {activeWorkshop.scheduleLabel} · {activeWorkshop.durationLabel} ·{' '}
                {activeWorkshop.modality}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveWorkshop(null)}
              className="text-xs text-[#9BA3BE] hover:text-[#F4F5FA] cursor-pointer whitespace-nowrap"
            >
              Cerrar panel
            </button>
          </div>

          <form onSubmit={handleConfirmRegistration} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="ws-name" className="block text-xs text-[#9BA3BE]">
                  Nombre completo
                </label>
                <input
                  id="ws-name"
                  type="text"
                  required
                  maxLength={120}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Tu nombre y apellido"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="ws-email" className="block text-xs text-[#9BA3BE]">
                  Correo de contacto
                </label>
                <input
                  id="ws-email"
                  type="email"
                  required
                  maxLength={160}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nombre@correo.com"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
                />
              </div>
            </div>

            <LegalAcceptanceBox
              mode="workshop"
              value={legalAcceptance}
              onChange={setLegalAcceptance}
              onOpenLegalDoc={(slug) => onOpenLegalDoc?.(slug)}
              termsVersion={docVersions.terms}
              privacyVersion={docVersions.privacy}
            />

            <button
              type="submit"
              disabled={submitting || authBusy}
              className="w-full sm:w-auto py-3 px-6 text-sm font-medium rounded-lg nexus-btn-primary disabled:opacity-60 inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              {(submitting || authBusy) && <Loader2 className="w-4 h-4 animate-spin" />}
              {user ? 'Registrar interés en servidor' : 'Continuar con Google y registrar'}
            </button>
          </form>

          {feedback && (
            <div
              role="status"
              className={`text-sm p-4 rounded-lg hairline-border ${
                feedback.type === 'success'
                  ? 'bg-[#090B14] text-[#00E5FF]'
                  : 'bg-[#090B14] text-[#FF8A8A]'
              }`}
            >
              {feedback.message}
            </div>
          )}
        </section>
      )}

      {/* Workshops Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredWorkshops.map((ws) => {
          const school = SCHOOLS.find((s) => s.id === ws.schoolId);
          const isReserved = registeredIds.has(ws.id);
          const canPreRegister = ws.publicationStatus !== 'En preparación';

          return (
            <article
              key={ws.id}
              className="nexus-surface-interactive rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3 text-xs text-[#9BA3BE]">
                  <span className="font-mono-tabular text-[#C83DFF]">
                    {ws.code} · {ws.format} · {ws.modality}
                  </span>
                  <span className="font-mono-tabular text-[#F4F5FA]/80">{ws.durationLabel}</span>
                </div>
                <p className="text-xs text-[#9BA3BE]">{school?.name}</p>
                <h2 className="font-display text-xl font-semibold text-[#F4F5FA]">
                  {ws.title}
                </h2>
                <p className="text-sm text-[#9BA3BE] leading-relaxed">
                  {ws.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[rgba(244,245,250,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-0.5 text-xs">
                  <p className="text-[#F4F5FA]">{ws.scheduleLabel}</p>
                  <p className="text-[#9BA3BE]">
                    {ws.publicationStatus} · {ws.audienceNote}
                  </p>
                </div>

                {isReserved ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#00E5FF] whitespace-nowrap">
                    <CheckCircle2 className="w-4 h-4" />
                    Interés registrado
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={!canPreRegister}
                    onClick={() => handleOpenReserve(ws)}
                    className={`px-4 py-2.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap shrink-0 ${
                      canPreRegister
                        ? 'nexus-btn-primary cursor-pointer'
                        : 'bg-[#090B14] text-[#9BA3BE] hairline-border cursor-not-allowed'
                    }`}
                  >
                    {canPreRegister ? 'Registrar interés' : 'En preparación'}
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* User's Saved Workshop Registrations */}
      {user && (
        <section className="pt-8 border-t border-[rgba(244,245,250,0.09)] space-y-4">
          <h2 className="font-display text-xl font-semibold text-[#F4F5FA]">
            Tus pre-registros en NEXUS WORKSHOPS
          </h2>
          {loadingRegs ? (
            <p className="text-sm text-[#9BA3BE]">Cargando registros...</p>
          ) : registrations.length === 0 ? (
            <p className="text-sm text-[#9BA3BE]">
              Aún no has registrado interés en ningún taller o sesión con esta cuenta.
            </p>
          ) : (
            <div className="divide-y divide-[rgba(244,245,250,0.09)] border-y border-[rgba(244,245,250,0.09)]">
              {registrations.map((reg) => (
                <div
                  key={reg.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
                >
                  <div>
                    <p className="font-medium text-[#F4F5FA]">{reg.workshopTitle}</p>
                    <p className="text-xs font-mono-tabular text-[#9BA3BE]">
                      Folio: {reg.id} · {reg.email}
                    </p>
                  </div>
                  <span className="text-xs font-mono-tabular text-[#00E5FF]">
                    Estado: {reg.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
