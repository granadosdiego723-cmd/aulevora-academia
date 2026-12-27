import { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, MessageSquare } from 'lucide-react';
import type { ContactInquiryRecord, ContactTopic, LegalDocSlug } from '../types/academy';
import { useAuth } from '../context/AuthContext';
import { createContactInquiry, listUserContactInquiries } from '../services/firebase';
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

interface ContactPageProps {
  onOpenAssistant: (presetPrompt?: string) => void;
  onOpenLegalDoc?: (slug?: LegalDocSlug) => void;
}

const TOPICS: ContactTopic[] = [
  'Admisiones y programas',
  'Alianzas institucionales',
  'Talleres y eventos',
  'NEXUS Free Lab',
  'Soporte general',
];

export function ContactPage({ onOpenAssistant, onOpenLegalDoc }: ContactPageProps) {
  const { user, authReady, authBusy, signIn } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<ContactTopic>('Admisiones y programas');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedId, setConfirmedId] = useState<string | null>(null);
  const [inquiries, setInquiries] = useState<ContactInquiryRecord[]>([]);
  const [legalAcceptance, setLegalAcceptance] = useState<LegalAcceptanceState>(
    INITIAL_LEGAL_ACCEPTANCE
  );
  const [privacyVersion, setPrivacyVersion] = useState('0.1-draft');

  useEffect(() => {
    listMergedLegalDocuments()
      .then((docs) => {
        const ver =
          docs.find((d) => d.slug === 'aviso-privacidad-integral')?.currentVersion || '0.1-draft';
        setPrivacyVersion(ver);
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
      setInquiries([]);
      return;
    }
    listUserContactInquiries(user.uid)
      .then(setInquiries)
      .catch((err) => console.error('Error loading inquiries:', err));
  }, [authReady, user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setConfirmedId(null);

    if (fullName.trim().length < 2) {
      setError('Ingresa tu nombre completo.');
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      setError('Ingresa un correo electrónico válido.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Escribe un mensaje de al menos 10 caracteres.');
      return;
    }

    const legalError = validateLegalAcceptance('contact', legalAcceptance);
    if (legalError) {
      setError(legalError);
      return;
    }

    let activeUser = user;
    if (!activeUser) {
      activeUser = await signIn();
      if (!activeUser) return;
    }

    setSubmitting(true);
    try {
      await recordLegalConsentApi({
        context: 'contact',
        termsAccepted: false,
        termsVersion: 'n/a',
        privacyNoticeAcknowledged: legalAcceptance.privacyNoticeAcknowledged,
        privacyVersion,
        educationContractAccepted: false,
        educationContractVersion: 'n/a',
        marketingOptIn: legalAcceptance.marketingOptIn,
        ageDeclaration: 'adult_18_plus',
      });

      const created = await createContactInquiry({
        fullName: fullName.trim(),
        email: email.trim(),
        topic,
        message: message.trim(),
      });
      setConfirmedId(created.id);
      setMessage('');
      setLegalAcceptance(INITIAL_LEGAL_ACCEPTANCE);
      const refreshed = await listUserContactInquiries(activeUser.uid);
      setInquiries(refreshed);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudo registrar tu mensaje en el servidor. Intenta de nuevo.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-0 w-[560px] h-[340px] opacity-18 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(0,229,255,0.45) 0%, rgba(118,83,214,0.3) 60%, transparent 78%)',
        }}
      />
      <div className="relative max-w-[1320px] mx-auto px-5 sm:px-8 py-16 space-y-14">
        <section className="space-y-4 pb-10 border-b border-[rgba(244,245,250,0.09)]">
          <p className="font-mono-tabular text-xs text-[#00E5FF]">
            Contacto institucional · NEXUS ACADEMY
          </p>
          <h1
            className="font-display font-bold tracking-tight text-[#F4F5FA]"
            style={{ fontSize: 'clamp(2.35rem, 4.2vw, 3.65rem)' }}
          >
            Conversemos sobre programas, alianzas o admisiones
          </h1>
          <p className="text-sm sm:text-base text-[#9BA3BE] max-w-2xl leading-relaxed">
            Envía tu consulta directamente mediante este formulario respaldado en Cloud Firestore o obtén orientación inmediata con NEXUS AI Assistant.
          </p>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 nexus-surface rounded-2xl p-6 sm:p-8 space-y-6"
          >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label htmlFor="ct-name" className="block text-xs text-[#9BA3BE]">
                Nombre completo *
              </label>
              <input
                id="ct-name"
                type="text"
                required
                maxLength={120}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Tu nombre"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="ct-email" className="block text-xs text-[#9BA3BE]">
                Correo electrónico *
              </label>
              <input
                id="ct-email"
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

          <div className="space-y-1.5">
            <label htmlFor="ct-topic" className="block text-xs text-[#9BA3BE]">
              Tema de consulta *
            </label>
            <select
              id="ct-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value as ContactTopic)}
              className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
            >
              {TOPICS.map((t) => (
                <option key={t} value={t} className="bg-[#090B14]">
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <label htmlFor="ct-message" className="text-[#9BA3BE]">
                Mensaje *
              </label>
              <span className="font-mono-tabular text-[#9BA3BE]">
                {message.length}/1000
              </span>
            </div>
            <textarea
              id="ct-message"
              rows={5}
              required
              maxLength={1000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Escribe tu pregunta o propuesta..."
              className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#090B14] text-[#F4F5FA] hairline-border"
            />
          </div>

          <LegalAcceptanceBox
            mode="contact"
            value={legalAcceptance}
            onChange={setLegalAcceptance}
            onOpenLegalDoc={(slug) => onOpenLegalDoc?.(slug)}
            privacyVersion={privacyVersion}
          />

          {error && (
            <div role="alert" className="p-4 rounded-lg bg-[#090B14] hairline-border text-sm text-[#FF8A8A]">
              {error}
            </div>
          )}

          {confirmedId && (
            <div
              role="status"
              className="p-4 rounded-lg bg-[#090B14] hairline-border border-[#00E5FF]/40 space-y-1"
            >
              <p className="inline-flex items-center gap-2 text-sm font-medium text-[#00E5FF]">
                <CheckCircle2 className="w-4 h-4" />
                Consulta registrada correctamente en el servidor
              </p>
              <p className="font-mono-tabular text-xs text-[#9BA3BE]">
                Folio: {confirmedId}
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || authBusy}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium rounded-lg nexus-btn-primary disabled:opacity-60 cursor-pointer"
          >
            {(submitting || authBusy) && <Loader2 className="w-4 h-4 animate-spin" />}
            {user ? 'Enviar consulta institucional' : 'Continuar con Google y enviar'}
          </button>
        </form>

        <aside className="lg:col-span-5 space-y-6">
          <div className="nexus-surface rounded-2xl p-6 sm:p-7 space-y-4">
            <p className="font-mono-tabular text-xs text-[#C83DFF]">
              Respuesta inmediata
            </p>
            <h2 className="font-display text-xl font-semibold text-[#F4F5FA]">
              ¿Necesitas orientación ahora mismo?
            </h2>
            <p className="text-sm text-[#9BA3BE] leading-relaxed">
              NEXUS AI Assistant responde dudas sobre las cinco escuelas, requisitos, modalidades y programas demostrativos al instante.
            </p>
            <button
              type="button"
              onClick={() => onOpenAssistant('¿Cómo puedo elegir la escuela adecuada en NEXUS ACADEMY?')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-lg nexus-btn-secondary cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-[#00E5FF]" />
              Abrir NEXUS AI Assistant
            </button>
          </div>

          <div className="nexus-surface rounded-2xl p-6 sm:p-7 space-y-4">
            <h3 className="font-display text-lg font-semibold text-[#F4F5FA]">
              Privacidad y Derechos ARCO
            </h3>
            <p className="text-xs text-[#9BA3BE] leading-relaxed">
              Para ejercer tus derechos de Acceso, Rectificación, Cancelación, Oposición (ARCO) o revocar tu consentimiento sobre datos personales, utiliza el canal oficial del Centro Legal.
            </p>
            <div className="flex flex-wrap gap-3 text-xs">
              <button
                type="button"
                onClick={() => onOpenLegalDoc?.('contacto-privacidad')}
                className="text-[#00E5FF] hover:underline cursor-pointer"
              >
                Abrir formulario de Derechos ARCO
              </button>
              <span className="text-[#9BA3BE]" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onOpenLegalDoc?.('aviso-privacidad-integral')}
                className="text-[#00E5FF] hover:underline cursor-pointer"
              >
                Aviso de Privacidad Integral
              </button>
            </div>
          </div>

          <div className="nexus-surface rounded-2xl p-6 sm:p-7 space-y-4">
            <h3 className="font-display text-lg font-semibold text-[#F4F5FA]">
              Atención institucional
            </h3>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-xs font-mono-tabular text-[#9BA3BE]">Canal digital activo</dt>
                <dd className="text-[#F4F5FA]">Formulario respaldado en plataforma</dd>
              </div>
              <div>
                <dt className="text-xs font-mono-tabular text-[#9BA3BE]">Correos institucionales</dt>
                <dd className="text-[#9BA3BE]">
                  Pendientes de configuración oficial en el Centro Legal
                </dd>
              </div>
              <div>
                <dt className="text-xs font-mono-tabular text-[#9BA3BE]">Modalidad operativa</dt>
                <dd className="text-[#9BA3BE]">Digital · Horario base Zona Centro de México</dd>
              </div>
            </dl>
          </div>

          {user && inquiries.length > 0 && (
            <div className="nexus-surface rounded-2xl p-6 space-y-3">
              <p className="font-mono-tabular text-xs text-[#00E5FF]">
                Tus consultas enviadas ({inquiries.length})
              </p>
              <div className="space-y-3">
                {inquiries.slice(0, 4).map((inq) => (
                  <div key={inq.id} className="p-3 rounded-xl bg-[#090B14] hairline-border space-y-1">
                    <p className="text-xs font-medium text-[#F4F5FA]">{inq.topic}</p>
                    <p className="text-xs text-[#9BA3BE] line-clamp-2">{inq.message}</p>
                    <p className="font-mono-tabular text-[11px] text-[#9BA3BE]/75">
                      Folio: {inq.id}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>
        </section>
      </div>
    </div>
  );
}
