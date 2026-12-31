import { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  CheckCircle2,
  Loader2,
  Search,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import {
  verifyCertificateFolioApi,
  type PublicFolioVerificationResponse,
} from '../services/certificationService';
import { CERTIFICATE_INSTITUTIONAL_DISCLAIMER } from '../utils/certificatePdf';
import type { PageRoute } from '../types/academy';

interface VerifyCertificatePageProps {
  initialFolio?: string | null;
  onNavigate: (route: PageRoute, param?: string | null) => void;
}

function formatDateLong(iso?: string): string {
  if (!iso) return 'Fecha registrada';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Fecha registrada';
  return new Intl.DateTimeFormat('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d);
}

export function VerifyCertificatePage({
  initialFolio = null,
  onNavigate,
}: VerifyCertificatePageProps) {
  const [folioInput, setFolioInput] = useState(initialFolio ? initialFolio.toUpperCase() : '');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PublicFolioVerificationResponse | null>(null);
  const [searchedFolio, setSearchedFolio] = useState<string>('');

  const runVerification = useCallback(async (rawFolio: string) => {
    const clean = rawFolio.trim().toUpperCase();
    if (!clean) return;
    setLoading(true);
    setSearchedFolio(clean);
    try {
      const res = await verifyCertificateFolioApi(clean);
      setResult(res);
    } catch {
      setResult({
        valid: false,
        error: 'No fue posible consultar el registro de verificación en este momento.',
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (initialFolio && initialFolio.trim()) {
      const clean = initialFolio.trim().toUpperCase();
      setFolioInput(clean);
      void runVerification(clean);
    }
  }, [initialFolio, runVerification]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = folioInput.trim().toUpperCase();
    if (!clean) return;
    onNavigate('verificar', clean);
    void runVerification(clean);
  };

  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-8">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('inicio')}
          className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#AEB8C6] hover:text-[#FFFFFF] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al inicio
        </button>
        <span className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#60A5FA]">
          Registro público AULEVORA
        </span>
      </div>

      {/* Header */}
      <section className="nexus-surface rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-4">
          <img
            src="/aulevora-logo.jpg"
            alt="Logotipo oficial de AULEVORA Academia Digital"
            loading="lazy"
            decoding="async"
            className="h-12 w-auto object-contain rounded-lg border border-[rgba(244,245,250,0.12)] shrink-0"
          />
          <div className="space-y-1.5">
            <p className="font-mono-tabular text-xs uppercase tracking-wider text-[#60A5FA]">
              AULEVORA — Academia Digital
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF] tracking-tight">
              Verificación de constancias institucionales
            </h1>
            <p className="text-sm text-[#C4CAD4] leading-relaxed">
              Ingresa el folio impreso en la constancia institucional de finalización (por ejemplo{' '}
              <span className="font-mono-tabular text-[#60A5FA]">AUL-2026-AI101-1A2B3C4D</span>)
              para validar su autenticidad en el registro institucional de AULEVORA.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 pt-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#9BA3BE] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={folioInput}
              onChange={(e) => setFolioInput(e.target.value.toUpperCase())}
              placeholder="AUL-2026-AI101-XXXXXXXX"
              aria-label="Folio de constancia institucional"
              maxLength={40}
              required
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#090B14] border border-[rgba(244,245,250,0.16)] font-mono-tabular text-sm text-[#FFFFFF] placeholder:text-[#9BA3BE]/55 focus:outline-none focus:border-[#3B82F6]"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !folioInput.trim()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl nexus-btn-primary text-sm font-semibold cursor-pointer disabled:opacity-50 shrink-0"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Verificando...
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                Verificar folio
              </>
            )}
          </button>
        </form>
      </section>

      {/* Verification Result */}
      {result && !loading && (
        <section
          className={`rounded-2xl border p-6 sm:p-8 space-y-6 ${
            result.valid
              ? 'border-emerald-400/45 bg-[#0B1721]'
              : 'border-rose-400/40 bg-[#1B0D14]'
          }`}
        >
          {result.valid ? (
            <>
              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[rgba(244,245,250,0.1)]">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div className="space-y-1">
                    <span className="inline-block font-mono-tabular text-[11px] uppercase tracking-wider text-emerald-300">
                      Constancia institucional verificada
                    </span>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-[#FFFFFF]">
                      {result.studentName}
                    </h2>
                    <p className="text-xs text-[#AEB8C6]">
                      Documento emitido por {result.institution || 'AULEVORA — Academia Digital'}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/35 font-mono-tabular text-xs font-semibold text-emerald-300">
                  <Award className="w-3.5 h-3.5" />
                  Vigente · Emitida
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="rounded-xl bg-[#090B14] border border-[rgba(244,245,250,0.08)] p-4">
                  <p className="text-[11px] font-mono-tabular uppercase text-[#9BA3BE]">
                    Programa finalizado
                  </p>
                  <p className="font-display font-semibold text-[#FFFFFF] mt-1">
                    {result.courseTitle}
                  </p>
                  <p className="font-mono-tabular text-xs text-[#60A5FA] mt-0.5">
                    Código: {result.courseCode}
                  </p>
                </div>

                <div className="rounded-xl bg-[#090B14] border border-[rgba(244,245,250,0.08)] p-4">
                  <p className="text-[11px] font-mono-tabular uppercase text-[#9BA3BE]">
                    Folio institucional
                  </p>
                  <p className="font-mono-tabular font-bold text-[#60A5FA] mt-1 break-all">
                    {result.folio}
                  </p>
                  <p className="text-xs text-[#AEB8C6] mt-0.5">
                    Fecha de emisión: {formatDateLong(result.issuedAt)}
                  </p>
                </div>

                <div className="sm:col-span-2 rounded-xl bg-[#090B14] border border-[rgba(244,245,250,0.08)] p-4">
                  <p className="text-[11px] font-mono-tabular uppercase text-[#9BA3BE]">
                    Modalidad educativa
                  </p>
                  <p className="text-sm font-medium text-[#FFFFFF] mt-1">
                    {result.modality || '100 % en línea y autogestivo'}
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-[#090B14]/80 border border-[rgba(244,245,250,0.08)] p-4 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-[#AEB8C6] shrink-0 mt-0.5" />
                <p className="text-xs text-[#AEB8C6] leading-relaxed">
                  {result.disclaimer || CERTIFICATE_INSTITUTIONAL_DISCLAIMER}
                </p>
              </div>
            </>
          ) : (
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-400/35 flex items-center justify-center shrink-0">
                <XCircle className="w-5 h-5 text-rose-400" />
              </div>
              <div className="space-y-1.5">
                <p className="font-mono-tabular text-xs uppercase text-rose-300">
                  Verificación no encontrada
                </p>
                <h2 className="font-display text-lg font-bold text-[#FFFFFF]">
                  No se encontró una constancia activa para {searchedFolio}
                </h2>
                <p className="text-xs sm:text-sm text-[#D6C4CB] leading-relaxed">
                  {result.error ||
                    'Verifica que el folio esté escrito exactamente como aparece en el documento PDF (incluyendo guiones) o consulta con el titular de la constancia.'}
                </p>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
