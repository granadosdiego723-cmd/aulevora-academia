import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Award, Check, Copy, Download, ExternalLink, Loader2, ShieldCheck } from 'lucide-react';
import { AULEVORA_FAST_SPRING, CERTIFICATE_UNLOCK_VARIANTS } from '../lib/motionSystem';
import { copyTextToClipboard } from '../utils/clipboard';
import {
  CERTIFICATE_INSTITUTIONAL_DISCLAIMER,
  downloadCertificatePdf,
} from '../utils/certificatePdf';
import type { InstitutionalCertificateDTO } from '../services/certificationService';

interface InstitutionalCertificateCardProps {
  certificate: InstitutionalCertificateDTO;
  onVerifyFolio?: (folio: string) => void;
  compact?: boolean;
}

function formatDateSpanish(raw: string): string {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return 'Fecha registrada';
  return new Intl.DateTimeFormat('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d);
}

export function InstitutionalCertificateCard({
  certificate,
  onVerifyFolio,
  compact = false,
}: InstitutionalCertificateCardProps) {
  const prefersReduced = useReducedMotion();
  const [downloading, setDownloading] = useState(false);
  const [downloadedRecently, setDownloadedRecently] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const downloadTimerRef = useRef<number | null>(null);
  const downloadLockRef = useRef(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const handleDownload = async () => {
    if (downloadLockRef.current) return;
    downloadLockRef.current = true;
    setDownloading(true);
    setDownloadError(null);
    try {
      await downloadCertificatePdf({
        folio: certificate.folio || certificate.verificationCode,
        studentName: certificate.studentName,
        courseTitle: certificate.courseTitle,
        courseCode: certificate.courseCode,
        modality: certificate.modality,
        issuedAt: certificate.issuedAt,
        quizCorrectCount: certificate.quizCorrectCount,
        quizTotalQuestions: certificate.quizTotalQuestions,
        quizScorePercent: certificate.quizScorePercent,
      });
      setDownloadedRecently(true);
      if (downloadTimerRef.current !== null) window.clearTimeout(downloadTimerRef.current);
      downloadTimerRef.current = window.setTimeout(() => {
        setDownloadedRecently(false);
        downloadTimerRef.current = null;
      }, 2600);
    } catch {
      setDownloadError('No se pudo generar el archivo PDF en este momento. Intenta nuevamente.');
    } finally {
      downloadLockRef.current = false;
      setDownloading(false);
    }
  };

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      if (downloadTimerRef.current !== null) window.clearTimeout(downloadTimerRef.current);
    };
  }, []);

  const handleCopyFolio = async () => {
    const success = await copyTextToClipboard(certificate.folio || certificate.verificationCode);
    setCopied(success);
    setCopyError(success ? null : 'No se pudo copiar el folio. Puedes seleccionarlo y copiarlo manualmente.');
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      setCopyError(null);
      copyTimerRef.current = null;
    }, 2200);
  };

  const folio = certificate.folio || certificate.verificationCode;

  return (
    <motion.div
      variants={prefersReduced ? undefined : CERTIFICATE_UNLOCK_VARIANTS}
      initial={prefersReduced ? false : 'hidden'}
      animate="visible"
      className="rounded-2xl bg-[#0D111D] border border-[#3B82F6]/45 overflow-hidden shadow-[0_22px_52px_-22px_rgba(37,99,235,0.48)]"
    >
      {/* Top Institutional Band */}
      <div className="bg-[#090B14] px-5 py-4 border-b border-[rgba(244,245,250,0.09)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src="/aulevora-logo.jpg"
            alt="Logotipo oficial de AULEVORA Academia Digital"
            className="h-9 w-auto object-contain rounded-md border border-[rgba(244,245,250,0.12)] shrink-0"
          />
          <div className="min-w-0">
            <p className="font-mono-tabular text-[10px] uppercase tracking-wider text-[#60A5FA]">
              AULEVORA Academia Digital
            </p>
            <h4 className="font-display text-sm sm:text-base font-bold text-[#FFFFFF] leading-tight">
              CONSTANCIA INSTITUCIONAL DE FINALIZACIÓN
            </h4>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span
            className={`inline-flex items-center gap-1.5 font-mono-tabular text-[11px] font-semibold px-2.5 py-1 rounded-md border ${
              certificate.status === 'issued'
                ? 'bg-[#10B981]/10 text-[#34D399] border-[#10B981]/35'
                : 'bg-[#EF4444]/10 text-[#FCA5A5] border-[#EF4444]/35'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            {certificate.status === 'issued' ? 'Folio activo' : 'Revocada'}
          </span>
        </div>
      </div>

      {/* Main Details */}
      <div className={`p-5 sm:p-6 ${compact ? 'space-y-4' : 'space-y-5'}`}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-8 space-y-1.5">
            <p className="text-xs text-[#9BA3BE]">Otorgada a</p>
            <p className="font-display text-lg sm:text-xl font-bold text-[#FFFFFF]">
              {certificate.studentName}
            </p>
            <p className="text-xs sm:text-sm text-[#D1D8E8]">
              <span className="font-mono-tabular text-[#60A5FA] font-semibold mr-2">
                {certificate.courseCode}
              </span>
              {certificate.courseTitle}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#9BA3BE] pt-1">
              <span>Modalidad: {certificate.modality || 'Aprendizaje autogestivo en línea'}</span>
              <span>·</span>
              <span>Emisión: {formatDateSpanish(certificate.issuedAt)}</span>
              {typeof certificate.quizScorePercent === 'number' && (
                <>
                  <span>·</span>
                  <span>
                    Evaluación final: {certificate.quizCorrectCount}/{certificate.quizTotalQuestions} (
                    {certificate.quizScorePercent} %)
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="md:col-span-4 rounded-xl bg-[#090B14] border border-[rgba(244,245,250,0.09)] p-3.5 space-y-1.5">
            <p className="font-mono-tabular text-[10px] uppercase tracking-wider text-[#9BA3BE]">
              Folio único de verificación
            </p>
            <div className="flex items-center justify-between gap-2">
              <code className="font-mono-tabular text-xs sm:text-sm font-semibold text-[#60A5FA] break-all">
                {folio}
              </code>
              <button
                type="button"
                onClick={() => void handleCopyFolio()}
                className="p-1.5 rounded-lg bg-[#101426] hover:bg-[#1A2138] text-[#AEB8C6] hover:text-[#FFFFFF] transition-colors cursor-pointer shrink-0"
                title="Copiar folio"
                aria-label={`Copiar folio ${folio}`}
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#34D399]" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
            {copyError && (
              <p role="status" className="text-[11px] text-amber-300">{copyError}</p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <motion.button
            type="button"
            disabled={downloading}
            whileHover={prefersReduced ? undefined : { scale: 1.02 }}
            whileTap={prefersReduced ? undefined : { scale: 0.98 }}
            transition={AULEVORA_FAST_SPRING}
            onClick={() => void handleDownload()}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-xs sm:text-sm font-semibold text-[#FFFFFF] transition-colors cursor-pointer disabled:opacity-60"
          >
            {downloading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : downloadedRecently ? (
              <Check className="w-4 h-4 text-[#34D399]" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            {downloading
              ? 'Generando constancia PDF...'
              : downloadedRecently
              ? 'Constancia PDF descargada'
              : 'Descargar constancia en PDF'}
          </motion.button>

          {onVerifyFolio && (
            <button
              type="button"
              onClick={() => onVerifyFolio(folio)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl nexus-btn-secondary text-xs font-medium cursor-pointer"
            >
              <Award className="w-3.5 h-3.5 text-[#60A5FA]" />
              Verificar folio
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {downloadError && (
          <p role="alert" className="text-xs text-[#FCA5A5]">
            {downloadError}
          </p>
        )}

        {/* Mandatory Institutional Non-Official Legal Notice */}
        <p className="text-[11px] leading-relaxed text-[#9BA3BE] pt-3 border-t border-[rgba(244,245,250,0.08)]">
          {certificate.disclaimer || CERTIFICATE_INSTITUTIONAL_DISCLAIMER}
        </p>
      </div>
    </motion.div>
  );
}
