import { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, LogIn, LogOut, XCircle } from 'lucide-react';
import {
  ACADEMIC_TRANSPARENCY_NOTICE,
  COURSES,
  MODALITIES,
  SCHOOLS,
} from '../data/academyData';
import type { EnrollmentRecord, LegalDocSlug, Modality } from '../types/academy';
import { useAuth } from '../context/AuthContext';
import {
  cancelEnrollmentApplication,
  createEnrollmentApplication,
  listUserEnrollments,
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

interface AdmissionsPageProps {
  preselectedCourseId?: string | null;
  onNavigate?: (route: import('../types/academy').PageRoute) => void;
  onOpenLegalDoc?: (slug?: LegalDocSlug) => void;
}

export function AdmissionsPage({
  preselectedCourseId,
  onNavigate,
  onOpenLegalDoc,
}: AdmissionsPageProps) {
  const { user, authReady, authBusy, authError, signIn, signOut, clearAuthError } = useAuth();

  const initialCourse =
    COURSES.find((c) => c.id === preselectedCourseId) ?? COURSES[0];

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [programId, setProgramId] = useState(initialCourse.id);
  const [modality, setModality] = useState<Modality>(initialCourse.modality);
  const [motivation, setMotivation] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedRecord, setConfirmedRecord] = useState<{
    id: string;
    programTitle: string;
  } | null>(null);

  const [enrollments, setEnrollments] = useState<EnrollmentRecord[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [cancelingId, setCancelingId] = useState<string | null>(null);
  const [legalAcceptance, setLegalAcceptance] = useState<LegalAcceptanceState>(
    INITIAL_LEGAL_ACCEPTANCE
  );
  const [docVersions, setDocVersions] = useState({
    terms: '0.1-draft',
    privacy: '0.1-draft',
    contract: '0.1-draft',
  });

  useEffect(() => {
    listMergedLegalDocuments()
      .then((docs) => {
        const findVer = (slug: LegalDocSlug) =>
          docs.find((d) => d.slug === slug)?.currentVersion || '0.1-draft';
        setDocVersions({
          terms: findVer('terminos-condiciones'),
          privacy: findVer('aviso-privacidad-integral'),
          contract: findVer('contratacion-educativa'),
        });
      })
      .catch(() => {
        // Fallback to 0.1-draft versions
      });
  }, []);

  useEffect(() => {
    if (preselectedCourseId) {
      const found = COURSES.find((c) => c.id === preselectedCourseId);
      if (found) {
        setProgramId(found.id);
        setModality(found.modality);
      }
    }
  }, [preselectedCourseId]);

  useEffect(() => {
    if (user) {
      setFullName((prev) => prev || user.displayName || '');
      setEmail((prev) => prev || user.email || '');
    }
  }, [user]);

  useEffect(() => {
    if (!authReady || !user) {
      setEnrollments([]);
      return;
    }
    setLoadingList(true);
    listUserEnrollments(user.uid)
      .then(setEnrollments)
      .catch((err) => {
        console.error('Error fetching enrollments:', err);
      })
      .finally(() => setLoadingList(false));
  }, [authReady, user]);

  const selectedCourse = COURSES.find((c) => c.id === programId) ?? COURSES[0];

  const validateFields = (): string | null => {
    if (fullName.trim().length < 2 || fullName.trim().length > 120) {
      return 'Ingresa tu nombre completo (entre 2 y 120 caracteres).';
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      return 'Ingresa un correo electrónico con formato válido.';
    }
    if (phone.trim().length < 6 || phone.trim().length > 32) {
      return 'Ingresa un teléfono o WhatsApp válido (entre 6 y 32 caracteres).';
    }
    if (country.trim().length < 2 || country.trim().length > 80) {
      return 'Indica tu país de residencia.';
    }
    if (motivation.trim().length < 10 || motivation.trim().length > 800) {
      return 'Cuéntanos brevemente tu objetivo de aprendizaje (entre 10 y 800 caracteres).';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setConfirmedRecord(null);
    clearAuthError();

    const validationError = validateFields();
    if (validationError) {
      setFormError(validationError);
      return;
    }

    const legalError = validateLegalAcceptance('enrollment', legalAcceptance);
    if (legalError) {
      setFormError(legalError);
      return;
    }

    let activeUser = user;
    if (!activeUser) {
      activeUser = await signIn();
      if (!activeUser) {
        return;
      }
    }

    setSubmitting(true);
    try {
      // Record immutable legal acceptance evidence (versions, date, age/guardian, explicit marketing flag)
      await recordLegalConsentApi({
        context: 'enrollment',
        termsAccepted: legalAcceptance.termsAccepted,
        termsVersion: docVersions.terms,
        privacyNoticeAcknowledged: legalAcceptance.privacyNoticeAcknowledged,
        privacyVersion: docVersions.privacy,
        educationContractAccepted: legalAcceptance.educationContractAccepted,
        educationContractVersion: docVersions.contract,
        marketingOptIn: legalAcceptance.marketingOptIn,
        ageDeclaration: legalAcceptance.ageDeclaration,
        guardianName:
          legalAcceptance.ageDeclaration === 'minor_with_guardian'
            ? legalAcceptance.guardianName.trim()
            : undefined,
        guardianEmail:
          legalAcceptance.ageDeclaration === 'minor_with_guardian'
            ? legalAcceptance.guardianEmail.trim()
            : undefined,
        guardianAuthorized:
          legalAcceptance.ageDeclaration === 'minor_with_guardian'
            ? legalAcceptance.guardianAuthorized
            : false,
      });

      // Never mark enrollment confirmed until Cloud Firestore confirms document creation
      const created = await createEnrollmentApplication({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        country: country.trim(),
        programId: selectedCourse.id,
        programTitle: selectedCourse.title,
        schoolId: selectedCourse.schoolId,
        modality,
        motivation: motivation.trim(),
      });

      setConfirmedRecord({
        id: created.id,
        programTitle: selectedCourse.title,
      });
      setMotivation('');
      setLegalAcceptance(INITIAL_LEGAL_ACCEPTANCE);

      const refreshed = await listUserEnrollments(activeUser.uid);
      setEnrollments(refreshed);
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : 'El servidor no pudo registrar tu solicitud en este momento. Verifica tu conexión o sesión e inténtalo de nuevo.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancelEnrollment = async (enrollmentId: string) => {
    if (!user) return;
    setCancelingId(enrollmentId);
    try {
      await cancelEnrollmentApplication(enrollmentId);
      const refreshed = await listUserEnrollments(user.uid);
      setEnrollments(refreshed);
    } catch {
      setFormError('No fue posible actualizar el estado de la solicitud.');
    } finally {
      setCancelingId(null);
    }
  };

  return (
    <div className="relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[640px] h-[360px] opacity-18 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(118,83,214,0.65) 0%, rgba(0,229,255,0.28) 55%, transparent 78%)',
        }}
      />
      <div className="relative max-w-[1320px] mx-auto px-5 sm:px-8 py-16 space-y-14">
        {/* Header + Auth Bar */}
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[rgba(244,245,250,0.09)]">
          <div className="space-y-4 max-w-2xl">
            <p className="font-mono-tabular text-xs text-[#00E5FF]">
              Admisiones · Registro verificado en Firebase
            </p>
            <h1
              className="font-display font-bold tracking-tight text-[#F4F5FA]"
              style={{ fontSize: 'clamp(2.35rem, 4.2vw, 3.65rem)' }}
            >
              Solicitud de inscripción
            </h1>
            <p className="text-sm sm:text-base text-[#9BA3BE] leading-relaxed">
              Completa tus datos y elige cualquiera de los {COURSES.length} programas activos de NEXUS ACADEMY (precio individual: <strong className="text-[#F4F5FA]">$250 MXN</strong> por programa). Tu solicitud se registra en Cloud Firestore vinculada a tu cuenta de Google y se confirma con su folio oficial.
            </p>
          </div>

          {/* Account Status Box */}
          <div className="nexus-surface rounded-2xl p-5 min-w-[280px] space-y-3">
            {!authReady ? (
              <p className="text-xs text-[#9BA3BE]">Verificando sesión...</p>
            ) : user ? (
              <>
                <div className="space-y-0.5">
                  <p className="text-xs font-mono-tabular text-[#00E5FF]">Sesión activa</p>
                  <p className="text-sm font-medium text-[#F4F5FA] truncate">
                    {user.displayName || user.email}
                  </p>
                  <p className="text-xs text-[#9BA3BE] truncate">{user.email}</p>
                </div>
                <button
                  type="button"
                  onClick={signOut}
                  disabled={authBusy}
                  className="inline-flex items-center gap-1.5 text-xs text-[#9BA3BE] hover:text-[#F4F5FA] cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Cerrar sesión
                </button>
              </>
            ) : (
              <>
                <p className="text-xs text-[#9BA3BE]">
                  Inicia sesión con Google para guardar y dar seguimiento a tus solicitudes.
                </p>
                <button
                  type="button"
                  onClick={signIn}
                  disabled={authBusy}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium rounded-lg nexus-btn-secondary cursor-pointer"
                >
                  {authBusy ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <LogIn className="w-3.5 h-3.5 text-[#00E5FF]" />
                  )}
                  Iniciar sesión con Google
                </button>
              </>
            )}
            {authError && <p className="text-xs text-[#FF8A8A]">{authError}</p>}
          </div>
        </section>

        {/* Main Split: Enrollment Form + User Applications Panel */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 nexus-surface rounded-2xl p-6 sm:p-8 space-y-6"
          >
          <div className="space-y-1">
            <h2 className="font-display text-xl font-semibold text-[#F4F5FA]">
              Datos del aspirante
            </h2>
            <p className="text-xs text-[#9BA3BE]">
              Precio único: <strong className="text-[#F4F5FA]">$250 MXN</strong> (precio individual por programa). Sin cargos automáticos en línea: al enviar tu solicitud, el equipo de admisiones te contactará para completar tu acceso.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label htmlFor="enr-name" className="block text-xs text-[#9BA3BE]">
                Nombre completo *
              </label>
              <input
                id="enr-name"
                type="text"
                required
                maxLength={120}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ej. Valeria Mendoza"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="enr-email" className="block text-xs text-[#9BA3BE]">
                Correo electrónico *
              </label>
              <input
                id="enr-email"
                type="email"
                required
                maxLength={160}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nombre@dominio.com"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="enr-phone" className="block text-xs text-[#9BA3BE]">
                Teléfono o WhatsApp *
              </label>
              <input
                id="enr-phone"
                type="tel"
                required
                maxLength={32}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+52 55 0000 0000"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="enr-country" className="block text-xs text-[#9BA3BE]">
                País / Zona horaria *
              </label>
              <input
                id="enr-country"
                type="text"
                required
                maxLength={80}
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="Ej. México, Colombia, España"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label htmlFor="enr-program" className="block text-xs text-[#9BA3BE]">
                Programa de interés *
              </label>
              <select
                id="enr-program"
                value={programId}
                onChange={(e) => {
                  const nextId = e.target.value;
                  setProgramId(nextId);
                  const found = COURSES.find((c) => c.id === nextId);
                  if (found) setModality(found.modality);
                }}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              >
                {SCHOOLS.map((school) => (
                  <optgroup
                    key={school.id}
                    label={school.name}
                    className="bg-[#090B14] text-[#00E5FF]"
                  >
                    {COURSES.filter((c) => c.schoolId === school.id).map((c) => (
                      <option
                        key={c.id}
                        value={c.id}
                        className="bg-[#090B14] text-[#F4F5FA]"
                      >
                        {c.code} — {c.title}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="enr-modality" className="block text-xs text-[#9BA3BE]">
                Modalidad preferida *
              </label>
              <select
                id="enr-modality"
                value={modality}
                onChange={(e) => setModality(e.target.value as Modality)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              >
                {MODALITIES.map((m) => (
                  <option key={m.id} value={m.name} className="bg-[#090B14]">
                    {m.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <label htmlFor="enr-motivation" className="text-[#9BA3BE]">
                Objetivo profesional y expectativas *
              </label>
              <span className="font-mono-tabular text-[#9BA3BE]">
                {motivation.length}/800
              </span>
            </div>
            <textarea
              id="enr-motivation"
              rows={4}
              required
              maxLength={800}
              value={motivation}
              onChange={(e) => setMotivation(e.target.value)}
              placeholder="Cuéntanos qué deseas construir o desarrollar con este programa..."
              className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
            />
          </div>

          <LegalAcceptanceBox
            mode="enrollment"
            value={legalAcceptance}
            onChange={setLegalAcceptance}
            onOpenLegalDoc={(slug) => onOpenLegalDoc?.(slug)}
            termsVersion={docVersions.terms}
            privacyVersion={docVersions.privacy}
            contractVersion={docVersions.contract}
          />

          <div className="p-3.5 rounded-lg bg-[#090B14] hairline-border text-xs text-[#9BA3BE] leading-relaxed">
            <strong className="text-[#F4F5FA] font-medium">
              Transparencia de checkout y pagos:
            </strong>{' '}
            NEXUS ACADEMY no procesa cobros ni cuenta con pasarela de pagos en línea activa actualmente. Cualquier contratación futura con costo mostrará precios, impuestos y condiciones antes del pago conforme a la{' '}
            <button
              type="button"
              onClick={() => onOpenLegalDoc?.('pagos-cancelaciones-reembolsos')}
              className="text-[#00E5FF] hover:underline cursor-pointer"
            >
              Política de Pagos, Cancelaciones y Reembolsos
            </button>
            .
          </div>

          {formError && (
            <div
              role="alert"
              className="p-4 rounded-lg bg-[#090B14] hairline-border text-sm text-[#FF8A8A]"
            >
              {formError}
            </div>
          )}

          {confirmedRecord && (
            <div
              role="status"
              className="p-5 rounded-lg bg-[#090B14] hairline-border border-[#00E5FF]/40 space-y-1.5"
            >
              <p className="inline-flex items-center gap-2 text-sm font-medium text-[#00E5FF]">
                <CheckCircle2 className="w-4 h-4" />
                Solicitud registrada y evidencia legal guardada en servidor
              </p>
              <p className="text-xs text-[#F4F5FA]">
                Programa: {confirmedRecord.programTitle}
              </p>
              <p className="font-mono-tabular text-xs text-[#9BA3BE]">
                Folio Firestore: {confirmedRecord.id}
              </p>
            </div>
          )}

          <div className="pt-2 space-y-3">
            <button
              type="submit"
              disabled={submitting || authBusy}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium rounded-lg nexus-btn-primary disabled:opacity-60 cursor-pointer"
            >
              {(submitting || authBusy) && <Loader2 className="w-4 h-4 animate-spin" />}
              {submitting
                ? 'Registrando en Cloud Firestore...'
                : user
                ? 'Enviar solicitud de inscripción'
                : 'Iniciar sesión con Google y enviar'}
            </button>
            <p className="text-xs text-[#9BA3BE]/80 leading-relaxed">
              {ACADEMIC_TRANSPARENCY_NOTICE}
            </p>
          </div>
        </form>

        {/* Right Column: User's Real Firestore Submissions */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="nexus-surface rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="space-y-1">
              <p className="font-mono-tabular text-xs text-[#00E5FF]">
                Seguimiento en Cloud Firestore
              </p>
              <h2 className="font-display text-xl font-semibold text-[#F4F5FA]">
                Mis solicitudes registradas
              </h2>
            </div>

            {!user ? (
              <p className="text-sm text-[#9BA3BE] leading-relaxed">
                Cuando inicies sesión con Google, aquí verás el historial real de tus solicitudes guardadas en el servidor con su folio y estado actual.
              </p>
            ) : loadingList ? (
              <div className="flex items-center gap-2 text-sm text-[#9BA3BE]">
                <Loader2 className="w-4 h-4 animate-spin" />
                Consultando tus solicitudes...
              </div>
            ) : enrollments.length === 0 ? (
              <p className="text-sm text-[#9BA3BE]">
                Todavía no has enviado solicitudes con esta cuenta.
              </p>
            ) : (
              <div className="space-y-4">
                {enrollments.map((item) => {
                  const statusMeta =
                    item.status === 'aprobada'
                      ? { label: 'Aprobada', color: 'text-[#00E5FF]' }
                      : item.status === 'rechazada'
                      ? { label: 'No aprobada', color: 'text-[#FF8A8A]' }
                      : item.status === 'cancelada'
                      ? { label: 'Cancelada', color: 'text-[#9BA3BE]' }
                      : { label: 'En revisión', color: 'text-[#C83DFF]' };
                  return (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-[#090B14] hairline-border space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="font-display text-sm font-semibold text-[#F4F5FA]">
                          {item.programTitle}
                        </p>
                        <span
                          className={`font-mono-tabular text-xs shrink-0 ${statusMeta.color}`}
                        >
                          {statusMeta.label}
                        </span>
                      </div>
                      <p className="text-xs text-[#9BA3BE]">
                        {item.modality} · {item.country}
                      </p>
                      <p className="font-mono-tabular text-[11px] text-[#9BA3BE]/80">
                        Folio: {item.id}
                      </p>
                      {item.reviewNote && (
                        <p className="text-xs text-[#9BA3BE] pt-1 border-t border-[rgba(244,245,250,0.08)]">
                          Nota de revisión: {item.reviewNote}
                        </p>
                      )}
                      {item.status === 'aprobada' && onNavigate && (
                        <button
                          type="button"
                          onClick={() => onNavigate('campus')}
                          className="inline-flex items-center gap-1.5 text-xs text-[#00E5FF] hover:underline pt-1 cursor-pointer"
                        >
                          Abrir curso en NEXUS CAMPUS
                        </button>
                      )}
                      {item.status === 'recibida' && (
                        <button
                          type="button"
                          disabled={cancelingId === item.id}
                          onClick={() => handleCancelEnrollment(item.id)}
                          className="inline-flex items-center gap-1.5 text-xs text-[#9BA3BE] hover:text-[#FF8A8A] transition-colors pt-1 cursor-pointer"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          {cancelingId === item.id
                            ? 'Cancelando...'
                            : 'Cancelar solicitud'}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </aside>
        </section>
      </div>
    </div>
  );
}
