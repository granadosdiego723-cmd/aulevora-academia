import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  Code2,
  Copy,
  Download,
  FileText,
  ShieldCheck,
  Table2,
} from 'lucide-react';
import { MarkdownArticle } from './MarkdownArticle';
import { NexusLoader } from './MotionPrimitives';
import { copyTextToClipboard } from '../utils/clipboard';
import { auth } from '../services/firebase';

interface AdminCourseMeta {
  code: string;
  title: string;
  school: string;
  accentHex: string;
  durationHours: number;
  modulesCount: number;
  lessonsCount: number;
  glossaryCount: number;
  referencesCount: number;
  editorialStatus: string;
}

interface AdminCollectionPayload {
  collectionTitle: string;
  editorialStatus: string;
  verificationDate: string;
  courses: AdminCourseMeta[];
}

type InternalDocTab =
  | '00_MANUAL_GENERAL'
  | '07_EVALUACIONES_Y_PROYECTO'
  | '08_GLOSARIO_Y_BIBLIOGRAFIA'
  | 'SCHEMA_JSON'
  | 'MATRIX';

const INTERNAL_DOC_TABS: Array<{ id: InternalDocTab; label: string; subtitle: string }> = [
  {
    id: '00_MANUAL_GENERAL',
    label: 'Manual completo y ficha técnica',
    subtitle:
      'Ficha técnica, justificación académica, perfil de ingreso y egreso, mapa curricular, distribución horaria, competencias, hoja de seguimiento y resumen académico',
  },
  {
    id: '07_EVALUACIONES_Y_PROYECTO',
    label: 'Evaluación final, prácticas opcionales y clave docente',
    subtitle:
      'Examen diagnóstico, prácticas opcionales sin entrega obligatoria, evaluación final y clave de respuestas separada para el equipo docente',
  },
  {
    id: '08_GLOSARIO_Y_BIBLIOGRAFIA',
    label: 'Glosario y bibliografía verificada',
    subtitle: 'Glosario completo, fuentes primarias verificadas con fecha de consulta y continuidad',
  },
  {
    id: 'SCHEMA_JSON',
    label: 'Esquema AULEVORA CAMPUS (JSON)',
    subtitle: 'Estructura de datos conceptual lista para revisión e integración',
  },
  {
    id: 'MATRIX',
    label: 'Matriz comparativa e informe',
    subtitle: 'Comparativo integral de los 5 cursos y auditoría de control de calidad académica',
  },
];

export function AdminAcademicDocsTab() {
  const [collection, setCollection] = useState<AdminCollectionPayload | null>(null);
  const [loadingIndex, setLoadingIndex] = useState(true);
  const [indexError, setIndexError] = useState<string | null>(null);

  const [selectedCode, setSelectedCode] = useState<string>('NX-AI-101');
  const [activeDoc, setActiveDoc] = useState<InternalDocTab>('00_MANUAL_GENERAL');
  const [markdown, setMarkdown] = useState<string>('');
  const [schemaText, setSchemaText] = useState<string>('');
  const [loadingDoc, setLoadingDoc] = useState(false);
  const [docError, setDocError] = useState<string | null>(null);
  const [copiedJson, setCopiedJson] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  useEffect(() => () => {
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoadingIndex(true);
    fetch('/api/collection')
      .then(async (res) => {
        if (!res.ok) throw new Error('No se pudo cargar la documentación académica interna.');
        return (await res.json()) as AdminCollectionPayload;
      })
      .then((data) => {
        if (!cancelled) {
          setCollection(data);
          if (data.courses.length > 0) {
            setSelectedCode(data.courses[0].code);
          }
          setLoadingIndex(false);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setIndexError(err instanceof Error ? err.message : 'Error cargando documentación.');
          setLoadingIndex(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const currentCourse = useMemo(
    () => collection?.courses.find((c) => c.code === selectedCode) ?? null,
    [collection, selectedCode]
  );

  useEffect(() => {
    if (!selectedCode) return;
    let cancelled = false;
    setLoadingDoc(true);
    setDocError(null);

    const endpoint =
      activeDoc === 'MATRIX'
        ? '/api/faculty/collection/matrix'
        : activeDoc === 'SCHEMA_JSON'
        ? `/api/faculty/collection/${selectedCode}/schema`
        : `/api/faculty/collection/${selectedCode}/doc/${activeDoc}`;

    (async () => {
      try {
        const token = await auth.currentUser?.getIdToken();
        if (!token) {
          throw new Error('Se requiere sesión autorizada para consultar documentación académica interna.');
        }
        const res = await fetch(endpoint, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          const payload = (await res.json().catch(() => ({}))) as { error?: string };
          throw new Error(
            payload.error || 'No se pudo cargar el documento académico interno seleccionado.'
          );
        }
        const data = (await res.json()) as {
          markdown?: string;
          schema?: Record<string, unknown>;
        };
        if (!cancelled) {
          if (activeDoc === 'SCHEMA_JSON') {
            setSchemaText(JSON.stringify(data.schema ?? {}, null, 2));
          } else {
            setMarkdown(data.markdown ?? '');
          }
          setLoadingDoc(false);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setDocError(err instanceof Error ? err.message : 'Error cargando documento interno.');
          setLoadingDoc(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [selectedCode, activeDoc]);

  const handleDownload = () => {
    const isJson = activeDoc === 'SCHEMA_JSON';
    const content = isJson ? schemaText : markdown;
    if (!content) return;
    const filename =
      activeDoc === 'MATRIX'
        ? '00_INDICE_Y_MATRIZ_COMPARATIVA.md'
        : isJson
        ? `${selectedCode}_nexus-campus-schema.json`
        : `${selectedCode}_${activeDoc}.md`;
    const blob = new Blob([content], {
      type: isJson ? 'application/json;charset=utf-8' : 'text/markdown;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleCopyJson = async () => {
    if (!schemaText) return;
    const copied = await copyTextToClipboard(schemaText);
    setCopiedJson(copied);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    if (copied) {
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedJson(false);
        copyTimerRef.current = null;
      }, 1800);
    }
  };

  const activeTabMeta = INTERNAL_DOC_TABS.find((t) => t.id === activeDoc);

  if (loadingIndex) {
    return (
      <div className="nexus-surface rounded-2xl p-10 flex items-center justify-center">
        <NexusLoader label="Cargando repositorio de documentación académica interna..." />
      </div>
    );
  }

  if (indexError || !collection) {
    return (
      <div className="rounded-2xl border border-red-400/30 bg-red-950/30 p-6 text-sm text-red-200">
        {indexError || 'No hay documentación académica disponible.'}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Admin-only Internal Academic Governance Banner */}
      <section className="nexus-surface rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono-tabular bg-[#7653D6]/20 text-[#D8B4FE] border border-[#7653D6]/40">
                <ShieldCheck className="w-3.5 h-3.5" />
                USO INTERNO — AULEVORA ADMIN
              </span>
              <span className="font-mono-tabular text-[11px] text-[#9BA3BE]">
                Verificación documental: {collection.verificationDate}
              </span>
            </div>
            <h2 className="font-display text-lg sm:text-xl font-semibold text-[#F4F5FA]">
              Documentación académica interna completa — Oferta Oficial (11 programas)
            </h2>
            <p className="text-xs sm:text-sm text-[#9BA3BE] leading-relaxed max-w-3xl">
              Conserva íntegros la ficha técnica, justificación académica, perfil de egreso, mapa curricular con distribución horaria, evaluación final, clave de respuestas docente, hoja de seguimiento, resumen académico, bibliografía completa y esquemas JSON sin exponer apartados administrativos en la vista del estudiante.
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownload}
            disabled={loadingDoc}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium nexus-btn-secondary whitespace-nowrap shrink-0 self-start lg:self-center cursor-pointer disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            Descargar {activeDoc === 'SCHEMA_JSON' ? 'JSON' : 'Markdown'}
          </button>
        </div>

        {/* Course Selector */}
        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[rgba(244,245,250,0.08)]">
          <span className="text-xs font-mono-tabular text-[#9BA3BE] mr-1">Curso:</span>
          {collection.courses.map((c) => {
            const active = c.code === selectedCode && activeDoc !== 'MATRIX';
            return (
              <button
                key={c.code}
                type="button"
                onClick={() => {
                  setSelectedCode(c.code);
                  if (activeDoc === 'MATRIX') setActiveDoc('00_MANUAL_GENERAL');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono-tabular transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1D264C] text-[#22F3FF] border border-[#22F3FF]/45 font-semibold'
                    : 'bg-[#090B14] text-[#9BA3BE] hover:text-[#F4F5FA] border border-[rgba(244,245,250,0.09)]'
                }`}
              >
                {c.code}
              </button>
            );
          })}
        </div>

        {/* Document Type Tabs */}
        <div className="flex flex-wrap gap-2">
          {INTERNAL_DOC_TABS.map((tab) => {
            const active = activeDoc === tab.id;
            const Icon =
              tab.id === 'SCHEMA_JSON'
                ? Code2
                : tab.id === 'MATRIX'
                ? Table2
                : tab.id === '00_MANUAL_GENERAL'
                ? BookOpen
                : FileText;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveDoc(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'nexus-btn-primary'
                    : 'bg-[#0A0E1E] text-[#B8C0DA] hover:text-[#F4F5FA] border border-[rgba(244,245,250,0.09)]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Internal Document Viewer */}
      <section className="nexus-surface rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[rgba(244,245,250,0.09)]">
          <div className="space-y-1">
            <p className="font-mono-tabular text-xs text-[#22F3FF]">
              {activeDoc === 'MATRIX'
                ? 'PRIMERA COLECCIÓN · AUDITORÍA INTEGRAL'
                : `${currentCourse?.code || selectedCode} · ${currentCourse?.title || ''}`}
            </p>
            <p className="text-xs text-[#9BA3BE]">{activeTabMeta?.subtitle}</p>
          </div>
          {activeDoc === 'SCHEMA_JSON' && (
            <button
              type="button"
              onClick={handleCopyJson}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs nexus-btn-secondary cursor-pointer shrink-0 self-start"
            >
              {copiedJson ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#34D399]" />
                  Copiado
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copiar JSON
                </>
              )}
            </button>
          )}
        </div>

        {loadingDoc ? (
          <div className="py-12 flex items-center justify-center">
            <NexusLoader label="Cargando documentación académica..." />
          </div>
        ) : docError ? (
          <div className="rounded-xl border border-red-400/30 bg-red-950/30 p-5 text-sm text-red-200">
            {docError}
          </div>
        ) : activeDoc === 'SCHEMA_JSON' ? (
          <pre className="rounded-xl bg-[#070911] border border-[rgba(244,245,250,0.1)] p-4 overflow-x-auto text-xs font-mono-tabular text-[#D8E2FF] leading-relaxed max-h-[680px]">
            <code>{schemaText}</code>
          </pre>
        ) : (
          <MarkdownArticle
            markdown={markdown}
            accentHex={currentCourse?.accentHex || '#22F3FF'}
            chunkSubcards
          />
        )}
      </section>
    </div>
  );
}
