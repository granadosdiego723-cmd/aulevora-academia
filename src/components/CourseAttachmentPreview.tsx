import { useEffect, useState } from 'react';
import { ExternalLink, FileText, Loader2 } from 'lucide-react';
import {
  resolveCourseAttachmentUrl,
  type CourseMaterialAttachmentType,
} from '../services/docenteService';

interface CourseAttachmentPreviewProps {
  attachmentId?: string;
  attachmentUrl?: string;
  attachmentName?: string;
  attachmentType?: CourseMaterialAttachmentType;
  altFallback?: string;
  compact?: boolean;
}

export function CourseAttachmentPreview({
  attachmentId,
  attachmentUrl,
  attachmentName,
  attachmentType,
  altFallback = 'Material del docente',
  compact = false,
}: CourseAttachmentPreviewProps) {
  const [resolvedUrl, setResolvedUrl] = useState<string>(attachmentUrl || '');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (attachmentUrl) {
      setResolvedUrl(attachmentUrl);
      return;
    }
    if (!attachmentId || attachmentType !== 'image') {
      setResolvedUrl('');
      return;
    }
    let cancelled = false;
    setLoading(true);
    resolveCourseAttachmentUrl(attachmentId)
      .then((entry) => {
        if (!cancelled && entry) setResolvedUrl(entry.blobUrl);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [attachmentId, attachmentUrl, attachmentType]);

  if (!attachmentId && !attachmentUrl) return null;

  if (attachmentType === 'image') {
    if (loading) {
      return (
        <div className="pt-2 inline-flex items-center gap-2 text-xs text-[#9BA3BE]">
          <Loader2 className="w-3.5 h-3.5 animate-spin text-[#60A5FA]" />
          Cargando imagen...
        </div>
      );
    }
    if (!resolvedUrl) return null;
    return (
      <a
        href={resolvedUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block pt-2"
      >
        <img
          src={resolvedUrl}
          alt={attachmentName || altFallback}
          className={`${compact ? 'max-h-60' : 'max-h-80'} w-auto rounded-xl border border-[#243049] object-contain bg-[#060913]`}
          loading="lazy"
        />
      </a>
    );
  }

  if (attachmentType === 'pdf') {
    const handleOpenPdf = async () => {
      if (attachmentUrl) {
        window.open(attachmentUrl, '_blank', 'noopener,noreferrer');
        return;
      }
      if (!attachmentId) return;
      setLoading(true);
      try {
        const entry = await resolveCourseAttachmentUrl(attachmentId);
        if (entry?.blobUrl) {
          window.open(entry.blobUrl, '_blank', 'noopener,noreferrer');
        }
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="pt-2">
        <button
          type="button"
          onClick={() => void handleOpenPdf()}
          disabled={loading}
          className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/15 hover:bg-red-500/25 border border-red-400/40 text-xs sm:text-sm font-semibold text-red-200 cursor-pointer disabled:opacity-50"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin shrink-0" />
          ) : (
            <FileText className="w-4 h-4 shrink-0" />
          )}
          <span className="truncate max-w-[260px]">
            {attachmentName || 'Abrir / Descargar guía PDF'}
          </span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
        </button>
      </div>
    );
  }

  return null;
}
