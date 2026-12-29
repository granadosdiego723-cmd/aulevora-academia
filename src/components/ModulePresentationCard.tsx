import { useState } from 'react';
import { CheckCircle2, Download, FileText, Loader2, Presentation } from 'lucide-react';
import type { User } from 'firebase/auth';
import type { ModulePresentationMeta } from '../data/modulePresentations';

interface ModulePresentationCardProps {
  courseCode: string;
  presentation: ModulePresentationMeta;
  accentHex?: string;
  user: User | null;
}

export function ModulePresentationCard({
  courseCode,
  presentation,
  accentHex = '#60A5FA',
  user,
}: ModulePresentationCardProps) {
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleDownloadPdf = async () => {
    if (downloading) return;
    setDownloading(true);
    setErrorMessage(null);

    try {
      const headers: Record<string, string> = {};
      if (user) {
        const token = await user.getIdToken();
        headers.Authorization = `Bearer ${token}`;
      }

      const response = await fetch(
        `/api/collection/${encodeURIComponent(courseCode)}/presentation/${encodeURIComponent(
          presentation.docKey
        )}`,
        { headers }
      );

      if (!response.ok) {
        let serverError = 'No se pudo descargar la presentación PDF en este momento.';
        try {
          const payload = (await response.json()) as { error?: string };
          if (payload.error) serverError = payload.error;
        } catch {
          // Use default fallback message
        }
        throw new Error(serverError);
      }

      const blob = await response.blob();
      const pdfBlob =
        blob.type === 'application/pdf'
          ? blob
          : new Blob([blob], { type: 'application/pdf' });
      const blobUrl = URL.createObjectURL(pdfBlob);

      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = presentation.filename;
      link.rel = 'noopener';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.setTimeout(() => {
        URL.revokeObjectURL(blobUrl);
      }, 4000);

      setDownloaded(true);
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'No se pudo descargar la presentación PDF. Intenta de nuevo.'
      );
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section
      aria-labelledby={`presentation-heading-${presentation.docKey}`}
      className="rounded-2xl border border-[#3B82F6]/35 bg-gradient-to-br from-[#0D162E] via-[#0B1225] to-[#0A1020] p-5 sm:p-6 space-y-5 shadow-[0_14px_36px_-22px_rgba(37,99,235,0.55)]"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono-tabular font-semibold uppercase tracking-wider bg-[#122042] border"
              style={{ color: accentHex, borderColor: `${accentHex}55` }}
            >
              <Presentation className="w-3.5 h-3.5" />
              PRESENTACIÓN DEL MÓDULO
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono-tabular text-[#CBD5E1] bg-[#090F1F] border border-white/10">
              <FileText className="w-3.5 h-3.5 text-[#F87171]" />
              PDF · {presentation.pageCount} láminas · {presentation.fileSizeKb} KB
            </span>
          </div>

          <h3
            id={`presentation-heading-${presentation.docKey}`}
            className="font-display text-lg sm:text-xl font-bold text-[#F8FAFC] leading-snug"
          >
            Módulo {presentation.moduleNumber}: {presentation.moduleTitle}
          </h3>

          <p className="text-xs sm:text-sm text-[#C4CAD4] leading-relaxed max-w-2xl">
            Repasa los conceptos fundamentales de este módulo mediante una presentación académica resumida.
          </p>
        </div>

        <div className="flex flex-col items-stretch sm:items-end gap-2 shrink-0">
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={downloading}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl nexus-btn-primary text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer disabled:opacity-60"
          >
            {downloading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Preparando PDF…
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                Descargar presentación PDF
              </>
            )}
          </button>
          <span className="text-[11px] font-mono-tabular text-[#9BA3BE] sm:text-right">
            {presentation.officialCode} · Recurso descargable de estudio
          </span>
        </div>
      </div>

      {presentation.highlights.length > 0 && (
        <div className="pt-4 border-t border-white/[0.08] grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {presentation.highlights.map((topic, idx) => (
            <div
              key={`${presentation.docKey}-topic-${idx}`}
              className="rounded-xl bg-[#080D1B]/90 border border-white/[0.07] px-3.5 py-2.5 flex items-start gap-2.5"
            >
              <span
                className="font-mono-tabular text-[11px] font-bold shrink-0 mt-0.5"
                style={{ color: accentHex }}
              >
                {presentation.moduleNumber}.{idx + 1}
              </span>
              <span className="text-xs text-[#D6DEEC] leading-snug">{topic}</span>
            </div>
          ))}
        </div>
      )}

      {downloaded && !errorMessage && (
        <div
          role="status"
          className="rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-2.5 flex items-center gap-2 text-xs text-emerald-200"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            Descarga iniciada: <strong className="text-white">{presentation.filename}</strong>.
            Puedes consultarla sin conexión en computadora, tableta o teléfono.
          </span>
        </div>
      )}

      {errorMessage && (
        <div
          role="alert"
          className="rounded-xl border border-red-400/35 bg-red-950/35 px-4 py-2.5 text-xs text-red-200"
        >
          {errorMessage}
        </div>
      )}
    </section>
  );
}
