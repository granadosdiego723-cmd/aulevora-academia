import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardList,
  Code2,
  Copy,
  Download,
  FileText,
  GraduationCap,
  Layers,
  ShieldCheck,
  Table2,
} from 'lucide-react';
import {
  MarkdownArticle,
  extractMarkdownHeadings,
} from '../components/MarkdownArticle';
import type { PageRoute } from '../types/academy';

interface CollectionDocMeta {
  key: string;
  label: string;
  filename: string;
}

interface CollectionModuleSummary {
  moduleId: string;
  number: number;
  title: string;
  description: string;
  duration: string;
  docKey: string;
}

interface CollectionCourseSummary {
  code: string;
  courseId: string;
  title: string;
  school: string;
  schoolId: string;
  accentHex: string;
  level: string;
  modality: string;
  durationHours: number;
  description: string;
  outcomesCount: number;
  modulesCount: number;
  lessonsCount: number;
  activitiesCount: number;
  assessmentsCount: number;
  questionsCount: number;
  glossaryCount: number;
  referencesCount: number;
  finalProjectName: string;
  editorialStatus: string;
  modules: CollectionModuleSummary[];
  docs: CollectionDocMeta[];
}

interface CollectionIndexPayload {
  collectionTitle: string;
  editorialStatus: string;
  transparencyNotice: string;
  verificationDate: string;
  totals: {
    courses: number;
    hours: number;
    modules: number;
    lessons: number;
    activities: number;
    questions: number;
    glossaryTerms: number;
    references: number;
  };
  courses: CollectionCourseSummary[];
}

interface CollectionPageProps {
  initialCourseCode?: string | null;
  onSelectCourseCode: (code: string | null) => void;
  onNavigate: (route: PageRoute) => void;
}

type OverviewTab = 'cursos' | 'matriz';
type ActiveDocSelection = string | 'SCHEMA_JSON';

export function CollectionPage({
  initialCourseCode = null,
  onSelectCourseCode,
  onNavigate,
}: CollectionPageProps) {
  const [indexData, setIndexData] = useState<CollectionIndexPayload | null>(null);
  const [indexLoading, setIndexLoading] = useState(true);
  const [indexError, setIndexError] = useState<string | null>(null);

  const [overviewTab, setOverviewTab] = useState<OverviewTab>('cursos');
  const [matrixMarkdown, setMatrixMarkdown] = useState<string>('');
  const [matrixLoading, setMatrixLoading] = useState(false);

  const [selectedCode, setSelectedCode] = useState<string | null>(
    initialCourseCode ? initialCourseCode.toUpperCase() : null
  );
  const [activeDoc, setActiveDoc] = useState<ActiveDocSelection>('00_MANUAL_GENERAL');
  const [docMarkdown, setDocMarkdown] = useState<string>('');
  const [schemaJsonText, setSchemaJsonText] = useState<string>('');
  const [docLoading, setDocLoading] = useState(false);
  const [docError, setDocError] = useState<string | null>(null);
  const [copiedJson, setCopiedJson] = useState(false);

  // Keep local state in sync when hash param changes
  useEffect(() => {
    const normalized = initialCourseCode ? initialCourseCode.toUpperCase() : null;
    setSelectedCode(normalized);
    if (normalized) {
      setActiveDoc('00_MANUAL_GENERAL');
    }
  }, [initialCourseCode]);

  // Fetch collection index
  useEffect(() => {
    let cancelled = false;
    setIndexLoading(true);
    setIndexError(null);
    fetch('/api/collection')
      .then(async (res) => {
        if (!res.ok) throw new Error('No se pudo cargar el índice de la Primera Colección.');
        return (await res.json()) as CollectionIndexPayload;
      })
      .then((data) => {
        if (!cancelled) {
          setIndexData(data);
          setIndexLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setIndexError(err instanceof Error ? err.message : 'Error cargando colección.');
          setIndexLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Fetch comparative matrix markdown when matrix tab is selected
  useEffect(() => {
    if (overviewTab !== 'matriz' || matrixMarkdown) return;
    let cancelled = false;
    setMatrixLoading(true);
    fetch('/api/collection/matrix')
      .then(async (res) => {
        if (!res.ok) throw new Error('No se pudo cargar la matriz comparativa.');
        return (await res.json()) as { markdown: string };
      })
      .then((data) => {
        if (!cancelled) {
          setMatrixMarkdown(data.markdown);
          setMatrixLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setMatrixLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [overviewTab, matrixMarkdown]);

  const selectedCourse = useMemo(() => {
    if (!indexData || !selectedCode) return null;
    return indexData.courses.find((c) => c.code === selectedCode) || null;
  }, [indexData, selectedCode]);

  // Fetch active course document or schema
  useEffect(() => {
    if (!selectedCourse) return;
    let cancelled = false;
    setDocLoading(true);
    setDocError(null);

    if (activeDoc === 'SCHEMA_JSON') {
      fetch(`/api/collection/${selectedCourse.code}/schema`)
        .then(async (res) => {
          if (!res.ok) throw new Error('No se pudo cargar el esquema JSON de NEXUS CAMPUS.');
          return (await res.json()) as { schema: Record<string, unknown> };
        })
        .then((data) => {
          if (!cancelled) {
            setSchemaJsonText(JSON.stringify(data.schema, null, 2));
            setDocLoading(false);
          }
        })
        .catch((err: unknown) => {
          if (!cancelled) {
            setDocError(err instanceof Error ? err.message : 'Error cargando esquema.');
            setDocLoading(false);
          }
        });
    } else {
      fetch(`/api/collection/${selectedCourse.code}/doc/${activeDoc}`)
        .then(async (res) => {
          if (!res.ok) throw new Error('No se pudo cargar el contenido del documento.');
          return (await res.json()) as { markdown: string };
        })
        .then((data) => {
          if (!cancelled) {
            setDocMarkdown(data.markdown);
            setDocLoading(false);
          }
        })
        .catch((err: unknown) => {
          if (!cancelled) {
            setDocError(err instanceof Error ? err.message : 'Error cargando contenido.');
            setDocLoading(false);
          }
        });
    }

    return () => {
      cancelled = true;
    };
  }, [selectedCourse, activeDoc]);

  const headings = useMemo(() => {
    if (activeDoc === 'SCHEMA_JSON' || !docMarkdown) return [];
    return extractMarkdownHeadings(docMarkdown).filter((h) => h.level === 2);
  }, [activeDoc, docMarkdown]);

  const handleOpenCourse = useCallback(
    (code: string, docKey: ActiveDocSelection = '00_MANUAL_GENERAL') => {
      setSelectedCode(code);
      setActiveDoc(docKey);
      onSelectCourseCode(code);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [onSelectCourseCode]
  );

  const handleBackToOverview = useCallback(() => {
    setSelectedCode(null);
    onSelectCourseCode(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [onSelectCourseCode]);

  const handleSelectDoc = useCallback((docKey: ActiveDocSelection) => {
    setActiveDoc(docKey);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleDownloadActive = useCallback(() => {
    if (!selectedCourse) return;
    const isJson = activeDoc === 'SCHEMA_JSON';
    const content = isJson ? schemaJsonText : docMarkdown;
    if (!content) return;
    const filename = isJson
      ? `${selectedCourse.code}_nexus-campus-schema.json`
      : `${selectedCourse.code}_${activeDoc}.md`;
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
  }, [selectedCourse, activeDoc, schemaJsonText, docMarkdown]);

  const handleCopyJson = useCallback(async () => {
    if (!schemaJsonText) return;
    try {
      await navigator.clipboard.writeText(schemaJsonText);
      setCopiedJson(true);
      window.setTimeout(() => setCopiedJson(false), 1800);
    } catch {
      setCopiedJson(false);
    }
  }, [schemaJsonText]);

  // Previous / Next doc navigation inside course reader
  const docSequence: ActiveDocSelection[] = useMemo(() => {
    if (!selectedCourse) return [];
    return [...selectedCourse.docs.map((d) => d.key), 'SCHEMA_JSON'];
  }, [selectedCourse]);

  const activeDocIdx = docSequence.indexOf(activeDoc);
  const prevDocKey = activeDocIdx > 0 ? docSequence[activeDocIdx - 1] : null;
  const nextDocKey =
    activeDocIdx >= 0 && activeDocIdx < docSequence.length - 1
      ? docSequence[activeDocIdx + 1]
      : null;

  const getDocShortLabel = (key: ActiveDocSelection): string => {
    if (key === 'SCHEMA_JSON') return 'Esquema JSON';
    if (key === '00_MANUAL_GENERAL') return 'Manual General';
    if (key === '07_EVALUACIONES_Y_PROYECTO') return 'Evaluaciones y Proyecto';
    if (key === '08_GLOSARIO_Y_BIBLIOGRAFIA') return 'Glosario y Bibliografía';
    const m = key.match(/^0([1-6])_MODULO_\d$/);
    if (m) return `Módulo ${m[1]}`;
    return key;
  };

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-10">
      {/* Persistent Editorial Status Banner */}
      <div className="rounded-xl border border-[#00E5FF]/25 bg-[#0E152B]/90 px-5 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono-tabular bg-[#00E5FF]/15 text-[#00E5FF] border border-[#00E5FF]/30">
              <ShieldCheck className="w-3.5 h-3.5" />
              ACCESO PÚBLICO ABIERTO
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono-tabular bg-[#7653D6]/20 text-[#D4C5FF] border border-[#7653D6]/35">
              BORRADOR ACADÉMICO — PENDIENTE DE REVISIÓN Y APROBACIÓN INSTITUCIONAL
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#B8C0DA] leading-relaxed">
            Propuesta formativa interna de <strong>NEXUS ACADEMY</strong> (evaluación propuesta: 30 % actividades, 30 % cuestionarios, 40 % proyecto integrador; mínimo sugerido 70/100). Sin RVOE, acreditación oficial ni reconocimiento externo. Fuentes verificadas el{' '}
            <span className="font-mono-tabular text-[#F4F5FA]">
              {indexData?.verificationDate || '2026-12-26'}
            </span>
            .
          </p>
        </div>

        {selectedCourse && (
          <button
            type="button"
            onClick={handleBackToOverview}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium nexus-btn-secondary whitespace-nowrap self-start lg:self-center cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Ver los 5 cursos
          </button>
        )}
      </div>

      {/* Loading / Error State */}
      {indexLoading && (
        <div className="rounded-2xl border border-[rgba(244,245,250,0.09)] bg-[#101426]/80 p-10 text-center space-y-3">
          <p className="font-display text-lg text-[#F4F5FA]">
            Cargando Primera Colección Académica…
          </p>
          <p className="text-sm text-[#9BA3BE]">
            Obteniendo los 5 cursos completos, 30 módulos y 90 lecciones desarrolladas.
          </p>
        </div>
      )}

      {indexError && !indexLoading && (
        <div className="rounded-2xl border border-red-400/30 bg-red-950/30 p-8 text-center space-y-3">
          <p className="font-display text-lg text-red-200">{indexError}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-4 py-2 rounded-lg text-sm nexus-btn-secondary cursor-pointer"
          >
            Reintentar
          </button>
        </div>
      )}

      {/* ================================================================= */}
      {/* VIEW 1: COLLECTION OVERVIEW (5 COURSES + COMPARATIVE MATRIX)       */}
      {/* ================================================================= */}
      {indexData && !selectedCourse && (
        <>
          <section className="space-y-6 pb-8 border-b border-[rgba(244,245,250,0.09)]">
            <div className="space-y-4 max-w-4xl">
              <p className="font-mono-tabular text-xs sm:text-sm nexus-neon-cyan tracking-wide">
                NEXUS ACADEMY · PRIMERA COLECCIÓN ACADÉMICA · NIVEL NEXUS 01 STARTER
              </p>
              <h1
                className="font-display font-bold tracking-tight nexus-neon-heading leading-[1.06]"
                style={{ fontSize: 'clamp(2rem, 4.2vw, 3.5rem)' }}
              >
                Cinco cursos completos abiertos para{' '}
                <span className="nexus-text-gradient">aprender desde cero</span>
              </h1>
              <p className="text-base sm:text-lg text-[#9BA3BE] leading-relaxed max-w-3xl">
                Explora y lee gratuitamente el desarrollo educativo íntegro de la Primera Colección de NEXUS ACADEMY siguiendo el método{' '}
                <span className="text-[#F4F5FA] font-medium">Aprender → Aplicar → Crear</span>: manuales generales, 30 módulos, 90 lecciones autosuficientes, actividades prácticas sin costo, evaluaciones con retroalimentación, proyectos integradores, rúbricas de 100 puntos, glosarios y bibliografía verificada.
              </p>
            </div>

            {/* Collection Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
              {[
                { label: 'Cursos completos', value: String(indexData.totals.courses), accent: '#00E5FF' },
                { label: 'Horas totales', value: `${indexData.totals.hours} h`, accent: '#F4F5FA' },
                { label: 'Módulos (2 h c/u)', value: String(indexData.totals.modules), accent: '#A78BFA' },
                { label: 'Lecciones completas', value: String(indexData.totals.lessons), accent: '#C83DFF' },
                { label: 'Reactivos evaluativos', value: String(indexData.totals.questions), accent: '#38BDF8' },
                { label: 'Fuentes verificadas', value: String(indexData.totals.references), accent: '#34D399' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[rgba(244,245,250,0.09)] bg-[#101426]/85 px-4 py-3.5"
                >
                  <p
                    className="font-mono-tabular font-bold text-xl sm:text-2xl"
                    style={{ color: stat.accent }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-xs text-[#9BA3BE] mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* View Tabs: 5 Courses vs Comparative Matrix */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setOverviewTab('cursos')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  overviewTab === 'cursos'
                    ? 'nexus-btn-primary'
                    : 'nexus-btn-secondary text-[#9BA3BE] hover:text-[#F4F5FA]'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                Los 5 Cursos Completos
              </button>
              <button
                type="button"
                onClick={() => setOverviewTab('matriz')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  overviewTab === 'matriz'
                    ? 'nexus-btn-primary'
                    : 'nexus-btn-secondary text-[#9BA3BE] hover:text-[#F4F5FA]'
                }`}
              >
                <Table2 className="w-4 h-4" />
                Matriz Comparativa e Informe de Calidad
              </button>
            </div>
          </section>

          {overviewTab === 'cursos' ? (
            <section className="space-y-6">
              <div className="grid grid-cols-1 gap-6">
                {indexData.courses.map((course, idx) => (
                  <article
                    key={course.code}
                    className="rounded-2xl border border-[rgba(244,245,250,0.1)] bg-[#101426]/85 hover:border-[rgba(244,245,250,0.22)] transition-all overflow-hidden"
                  >
                    <div
                      className="h-1 w-full"
                      style={{
                        background: `linear-gradient(90deg, ${course.accentHex} 0%, rgba(118,83,214,0.35) 100%)`,
                      }}
                    />
                    <div className="p-6 sm:p-8 space-y-6">
                      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                        <div className="space-y-3 max-w-3xl">
                          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono-tabular">
                            <span
                              className="px-2.5 py-1 rounded-md font-semibold bg-[#090B14] border"
                              style={{
                                color: course.accentHex,
                                borderColor: `${course.accentHex}44`,
                              }}
                            >
                              CURSO {idx + 1} · {course.code}
                            </span>
                            <span className="text-[#9BA3BE]">{course.school}</span>
                            <span className="text-[#9BA3BE]">·</span>
                            <span className="text-[#D2D7EA]">
                              {course.durationHours} horas · {course.modality}
                            </span>
                          </div>

                          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#F4F5FA] tracking-tight">
                            {course.title}
                          </h2>

                          <p className="text-sm sm:text-base text-[#B8C0DA] leading-relaxed">
                            {course.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap lg:flex-col gap-2.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleOpenCourse(course.code, '00_MANUAL_GENERAL')}
                            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-medium nexus-btn-primary whitespace-nowrap cursor-pointer"
                          >
                            Leer curso completo
                            <ArrowRight className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleOpenCourse(course.code, '07_EVALUACIONES_Y_PROYECTO')
                            }
                            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium nexus-btn-secondary whitespace-nowrap cursor-pointer"
                          >
                            <ClipboardList className="w-3.5 h-3.5" />
                            Evaluaciones y Proyecto
                          </button>
                        </div>
                      </div>

                      {/* Quick metrics strip */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
                        <div className="rounded-lg bg-[#0A0E1C] border border-[rgba(244,245,250,0.07)] px-3 py-2">
                          <span className="text-[#9BA3BE] block">Módulos</span>
                          <span className="font-mono-tabular font-semibold text-[#F4F5FA]">
                            {course.modulesCount} módulos (2 h c/u)
                          </span>
                        </div>
                        <div className="rounded-lg bg-[#0A0E1C] border border-[rgba(244,245,250,0.07)] px-3 py-2">
                          <span className="text-[#9BA3BE] block">Lecciones</span>
                          <span className="font-mono-tabular font-semibold text-[#F4F5FA]">
                            {course.lessonsCount} desarrolladas
                          </span>
                        </div>
                        <div className="rounded-lg bg-[#0A0E1C] border border-[rgba(244,245,250,0.07)] px-3 py-2">
                          <span className="text-[#9BA3BE] block">Actividades</span>
                          <span className="font-mono-tabular font-semibold text-[#F4F5FA]">
                            {course.activitiesCount} prácticas + 1 proyecto
                          </span>
                        </div>
                        <div className="rounded-lg bg-[#0A0E1C] border border-[rgba(244,245,250,0.07)] px-3 py-2">
                          <span className="text-[#9BA3BE] block">Evaluaciones</span>
                          <span className="font-mono-tabular font-semibold text-[#F4F5FA]">
                            {course.questionsCount} reactivos A–D
                          </span>
                        </div>
                        <div className="rounded-lg bg-[#0A0E1C] border border-[rgba(244,245,250,0.07)] px-3 py-2">
                          <span className="text-[#9BA3BE] block">Glosario</span>
                          <span className="font-mono-tabular font-semibold text-[#F4F5FA]">
                            {course.glossaryCount} términos
                          </span>
                        </div>
                        <div className="rounded-lg bg-[#0A0E1C] border border-[rgba(244,245,250,0.07)] px-3 py-2">
                          <span className="text-[#9BA3BE] block">Bibliografía</span>
                          <span className="font-mono-tabular font-semibold text-[#34D399]">
                            {course.referencesCount} fuentes verificadas
                          </span>
                        </div>
                      </div>

                      {/* Module Quick-Jump Pills */}
                      <div className="space-y-2.5 pt-1 border-t border-[rgba(244,245,250,0.07)]">
                        <p className="text-xs font-mono-tabular text-[#9BA3BE]">
                          Acceso directo a los 6 módulos:
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                          {course.modules.map((mod) => (
                            <button
                              key={mod.moduleId}
                              type="button"
                              onClick={() => handleOpenCourse(course.code, mod.docKey)}
                              className="text-left rounded-lg px-3.5 py-2.5 bg-[#0A0E1C] hover:bg-[#161D38] border border-[rgba(244,245,250,0.07)] hover:border-[rgba(244,245,250,0.2)] transition-colors cursor-pointer group"
                            >
                              <span
                                className="text-[11px] font-mono-tabular block"
                                style={{ color: course.accentHex }}
                              >
                                Módulo {mod.number} · {mod.duration}
                              </span>
                              <span className="text-xs sm:text-sm text-[#E2E6F5] group-hover:text-white line-clamp-1 font-medium">
                                {mod.title.replace(/^Módulo\s+\d+\s*[:—-]\s*/i, '')}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Final Project Highlight */}
                      <div className="rounded-xl bg-[#0B1020] border border-[rgba(244,245,250,0.07)] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
                        <div className="flex items-start sm:items-center gap-2.5">
                          <GraduationCap
                            className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0"
                            style={{ color: course.accentHex }}
                          />
                          <span className="text-[#9BA3BE]">
                            <strong className="text-[#F4F5FA]">Proyecto integrador (40 % · rúbrica 100 pts):</strong>{' '}
                            {course.finalProjectName}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleOpenCourse(course.code, 'SCHEMA_JSON')}
                          className="inline-flex items-center gap-1.5 text-xs font-mono-tabular text-[#00E5FF] hover:underline whitespace-nowrap cursor-pointer"
                        >
                          <Code2 className="w-3.5 h-3.5" />
                          Ver JSON NEXUS CAMPUS
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ) : (
            <section className="rounded-2xl border border-[rgba(244,245,250,0.1)] bg-[#101426]/85 p-6 sm:p-10 space-y-6">
              {matrixLoading ? (
                <p className="text-sm text-[#9BA3BE]">Cargando matriz comparativa…</p>
              ) : (
                <MarkdownArticle markdown={matrixMarkdown} accentHex="#00E5FF" />
              )}
            </section>
          )}
        </>
      )}

      {/* ================================================================= */}
      {/* VIEW 2: FULL INTERACTIVE COURSE READER (ALL 10 FILES PER COURSE)   */}
      {/* ================================================================= */}
      {selectedCourse && (
        <div className="space-y-6">
          {/* Course Header Bar */}
          <div className="rounded-2xl border border-[rgba(244,245,250,0.1)] bg-[#101426]/90 p-6 sm:p-7 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular">
                  <span
                    className="px-2.5 py-1 rounded-md font-semibold bg-[#090B14] border"
                    style={{
                      color: selectedCourse.accentHex,
                      borderColor: `${selectedCourse.accentHex}44`,
                    }}
                  >
                    {selectedCourse.code}
                  </span>
                  <span className="text-[#9BA3BE]">{selectedCourse.school}</span>
                  <span className="text-[#9BA3BE]">·</span>
                  <span className="text-[#D2D7EA]">
                    {selectedCourse.level} · {selectedCourse.durationHours} h ·{' '}
                    {selectedCourse.modality}
                  </span>
                </div>
                <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#F4F5FA] tracking-tight">
                  {selectedCourse.title}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleDownloadActive}
                  disabled={docLoading}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium nexus-btn-secondary cursor-pointer disabled:opacity-50"
                >
                  <Download className="w-4 h-4" />
                  Descargar {activeDoc === 'SCHEMA_JSON' ? 'JSON' : 'Markdown'}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('inscripciones')}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium nexus-btn-primary cursor-pointer"
                >
                  Solicitar inscripción
                </button>
              </div>
            </div>

            {/* Quick Course Switcher */}
            {indexData && (
              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[rgba(244,245,250,0.08)]">
                <span className="text-xs font-mono-tabular text-[#9BA3BE] mr-1">
                  Cambiar de curso:
                </span>
                {indexData.courses.map((c) => {
                  const isCurrent = c.code === selectedCourse.code;
                  return (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => handleOpenCourse(c.code, '00_MANUAL_GENERAL')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono-tabular transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-[#1A2242] text-[#F4F5FA] border border-[#00E5FF]/45'
                          : 'bg-[#090B14] text-[#9BA3BE] hover:text-[#F4F5FA] border border-[rgba(244,245,250,0.08)]'
                      }`}
                    >
                      {c.code}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* 2-Column Reader Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Sidebar: Full 10-Document Course Navigator */}
            <aside className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-20 space-y-4">
              <div className="rounded-2xl border border-[rgba(244,245,250,0.1)] bg-[#101426]/90 p-4 space-y-2">
                <div className="flex items-center gap-2 px-2 pb-2 border-b border-[rgba(244,245,250,0.08)]">
                  <Layers className="w-4 h-4 text-[#00E5FF]" />
                  <h2 className="text-xs font-mono-tabular uppercase tracking-wider text-[#F4F5FA]">
                    Contenido del curso (10 archivos)
                  </h2>
                </div>

                <nav aria-label="Documentos del curso" className="space-y-1">
                  {selectedCourse.docs.map((doc) => {
                    const isActive = activeDoc === doc.key;
                    const isMod = /^0[1-6]_MODULO_/.test(doc.key);
                    return (
                      <button
                        key={doc.key}
                        type="button"
                        onClick={() => handleSelectDoc(doc.key)}
                        className={`w-full text-left px-3 py-2.5 rounded-lg text-xs sm:text-sm transition-colors flex items-start gap-2.5 cursor-pointer ${
                          isActive
                            ? 'bg-[#192142] text-[#F4F5FA] border border-[#00E5FF]/40 font-medium'
                            : 'text-[#B8C0DA] hover:bg-[#141A33] hover:text-[#F4F5FA] border border-transparent'
                        }`}
                      >
                        {isMod ? (
                          <BookOpen
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: isActive ? selectedCourse.accentHex : '#7653D6' }}
                          />
                        ) : (
                          <FileText
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: isActive ? selectedCourse.accentHex : '#9BA3BE' }}
                          />
                        )}
                        <span className="leading-snug">{doc.label}</span>
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => handleSelectDoc('SCHEMA_JSON')}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-xs sm:text-sm transition-colors flex items-start gap-2.5 cursor-pointer ${
                      activeDoc === 'SCHEMA_JSON'
                        ? 'bg-[#192142] text-[#F4F5FA] border border-[#00E5FF]/40 font-medium'
                        : 'text-[#B8C0DA] hover:bg-[#141A33] hover:text-[#F4F5FA] border border-transparent'
                    }`}
                  >
                    <Code2 className="w-4 h-4 shrink-0 mt-0.5 text-[#00E5FF]" />
                    <span className="leading-snug">Esquema NEXUS CAMPUS (JSON)</span>
                  </button>
                </nav>
              </div>

              {/* Section Jump Index (H2 headings in current document) */}
              {headings.length > 0 && !docLoading && (
                <div className="rounded-2xl border border-[rgba(244,245,250,0.09)] bg-[#0C1020]/90 p-4 space-y-2 hidden lg:block">
                  <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#9BA3BE] px-2">
                    En este documento
                  </p>
                  <ul className="space-y-1 max-h-[300px] overflow-y-auto pr-1">
                    {headings.map((h) => (
                      <li key={h.id}>
                        <button
                          type="button"
                          onClick={() => {
                            const el = document.getElementById(h.id);
                            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }}
                          className="w-full text-left px-2 py-1.5 rounded text-xs text-[#9BA3BE] hover:text-[#00E5FF] hover:bg-[#141A33] transition-colors cursor-pointer leading-snug"
                        >
                          {h.text}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>

            {/* Right Main Reading Pane */}
            <section className="lg:col-span-8 xl:col-span-9 rounded-2xl border border-[rgba(244,245,250,0.1)] bg-[#101426]/85 p-6 sm:p-10 space-y-8 min-w-0">
              {docLoading ? (
                <div className="py-16 text-center space-y-2">
                  <p className="font-display text-lg text-[#F4F5FA]">Cargando material…</p>
                  <p className="text-xs text-[#9BA3BE]">
                    Preparando el documento completo para lectura en pantalla.
                  </p>
                </div>
              ) : docError ? (
                <div className="rounded-xl border border-red-400/30 bg-red-950/30 p-6 text-sm text-red-200">
                  {docError}
                </div>
              ) : activeDoc === 'SCHEMA_JSON' ? (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[rgba(244,245,250,0.09)]">
                    <div>
                      <h2 className="font-display font-bold text-xl text-[#F4F5FA]">
                        Esquema conceptual para NEXUS CAMPUS
                      </h2>
                      <p className="text-xs text-[#9BA3BE] mt-1">
                        Archivo validado <code className="text-[#00E5FF]">nexus-campus-schema.json</code> — listo para revisión académica antes de publicación.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyJson}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium nexus-btn-secondary cursor-pointer self-start"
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
                  </div>
                  <pre className="rounded-xl bg-[#070911] border border-[rgba(244,245,250,0.1)] p-4 overflow-x-auto text-xs font-mono-tabular text-[#D8E2FF] leading-relaxed max-h-[720px]">
                    <code>{schemaJsonText}</code>
                  </pre>
                </div>
              ) : (
                <MarkdownArticle
                  markdown={docMarkdown}
                  accentHex={selectedCourse.accentHex}
                />
              )}

              {/* Bottom Prev / Next Module Navigation */}
              {!docLoading && !docError && (
                <div className="pt-6 border-t border-[rgba(244,245,250,0.1)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  {prevDocKey ? (
                    <button
                      type="button"
                      onClick={() => handleSelectDoc(prevDocKey)}
                      className="inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium nexus-btn-secondary cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Anterior: {getDocShortLabel(prevDocKey)}
                    </button>
                  ) : (
                    <div />
                  )}

                  {nextDocKey ? (
                    <button
                      type="button"
                      onClick={() => handleSelectDoc(nextDocKey)}
                      className="inline-flex items-center justify-center sm:justify-end gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium nexus-btn-primary cursor-pointer"
                    >
                      Siguiente: {getDocShortLabel(nextDocKey)}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleBackToOverview}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium nexus-btn-primary cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Volver a los 5 cursos
                    </button>
                  )}
                </div>
              )}
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
