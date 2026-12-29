import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Download,
  GraduationCap,
  Loader2,
  RefreshCw,
  Search,
} from 'lucide-react';
import {
  fetchAdminAcademicOverviewApi,
  type AdminAcademicOverviewResponse,
  type InstitutionalCertificateDTO,
} from '../services/certificationService';
import { downloadCertificatePdf } from '../utils/certificatePdf';

function formatShortDate(iso: string | null | undefined): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return new Intl.DateTimeFormat('es-MX', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(d);
}

interface AdminAcademicProgressTabProps {
  onFeedback?: (msg: string) => void;
  onError?: (msg: string) => void;
}

export function AdminAcademicProgressTab({
  onFeedback,
  onError,
}: AdminAcademicProgressTabProps) {
  const [data, setData] = useState<AdminAcademicOverviewResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [programFilter, setProgramFilter] = useState<string>('ALL');
  const [downloadingFolio, setDownloadingFolio] = useState<string | null>(null);

  const loadOverview = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchAdminAcademicOverviewApi();
      setData(res);
    } catch (err) {
      onError?.(
        err instanceof Error
          ? err.message
          : 'No se pudo cargar el seguimiento académico autogestivo.'
      );
    } finally {
      setLoading(false);
    }
  }, [onError]);

  useEffect(() => {
    void loadOverview();
  }, [loadOverview]);

  const handleDownloadCert = async (cert: InstitutionalCertificateDTO) => {
    setDownloadingFolio(cert.folio);
    try {
      await downloadCertificatePdf({
        folio: cert.folio || cert.verificationCode,
        studentName: cert.studentName,
        courseTitle: cert.courseTitle,
        courseCode: cert.courseCode,
        modality: cert.modality,
        issuedAt: cert.issuedAt,
      });
      onFeedback?.(`Constancia ${cert.folio} descargada en PDF.`);
    } catch {
      onError?.('No fue posible generar el PDF de la constancia.');
    } finally {
      setDownloadingFolio(null);
    }
  };

  const flattenedRows = useMemo(() => {
    if (!data) return [];
    const term = search.trim().toLowerCase();
    const rows: Array<{
      uid: string;
      studentName: string;
      email: string;
      courseCode: string;
      courseTitle: string;
      completedModulesCount: number;
      totalModulesCount: number;
      progressPercent: number;
      finalQuizAttemptsCount: number;
      finalQuizBestScore: number | null;
      finalQuizPassed: boolean;
      certificate: InstitutionalCertificateDTO | null;
      lastActivityAt: string | null;
    }> = [];

    for (const student of data.students) {
      for (const prog of student.programs) {
        if (programFilter !== 'ALL' && prog.courseCode !== programFilter) continue;
        if (term) {
          const hay = `${student.displayName} ${student.email} ${prog.courseCode} ${prog.courseTitle} ${prog.certificate?.folio || ''}`.toLowerCase();
          if (!hay.includes(term)) continue;
        }
        rows.push({
          uid: student.uid,
          studentName: student.displayName,
          email: student.email,
          courseCode: prog.courseCode,
          courseTitle: prog.courseTitle,
          completedModulesCount: prog.completedModulesCount,
          totalModulesCount: prog.totalModulesCount,
          progressPercent: prog.progressPercent,
          finalQuizAttemptsCount: prog.finalQuizAttemptsCount,
          finalQuizBestScore: prog.finalQuizBestScore,
          finalQuizPassed: prog.finalQuizPassed,
          certificate: prog.certificate,
          lastActivityAt: prog.lastActivityAt,
        });
      }
    }
    return rows;
  }, [data, search, programFilter]);

  const summary = useMemo(() => {
    const enrolledStudents = data?.students.filter((s) => s.enrolledProgramsCount > 0).length ?? 0;
    const totalEnrollments = data?.students.reduce((acc, s) => acc + s.enrolledProgramsCount, 0) ?? 0;
    const totalCompleted = data?.students.reduce((acc, s) => acc + s.completedProgramsCount, 0) ?? 0;
    const totalCertificates = data?.certificates.filter((c) => c.status === 'issued').length ?? 0;
    return { enrolledStudents, totalEnrollments, totalCompleted, totalCertificates };
  }, [data]);

  const availablePrograms = useMemo(() => {
    const map = new Map<string, string>();
    for (const s of data?.students ?? []) {
      for (const p of s.programs) {
        if (!map.has(p.courseCode)) map.set(p.courseCode, p.courseTitle);
      }
    }
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [data]);

  return (
    <div className="space-y-6">
      {/* Self-Paced Info Header */}
      <div className="rounded-2xl border border-[#3B82F6]/35 bg-[#0C1428] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#60A5FA]">
            <GraduationCap className="w-4 h-4" />
            <span className="font-mono-tabular text-xs uppercase tracking-wider">
              Seguimiento académico autogestivo en tiempo real
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#C4CAD4] leading-relaxed">
            AULEVORA evalúa los cuestionarios finales y emite las constancias institucionales automáticamente al completar los módulos y aprobar con mínimo 7/10. No se requiere revisión manual de proyectos.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void loadOverview()}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl nexus-btn-secondary text-xs font-medium cursor-pointer shrink-0 disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Actualizar datos
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Estudiantes con programa', value: summary.enrolledStudents, accent: '#60A5FA' },
          { label: 'Inscripciones activas', value: summary.totalEnrollments, accent: '#F4F5FA' },
          { label: 'Programas aprobados', value: summary.totalCompleted, accent: '#34D399' },
          { label: 'Constancias emitidas', value: summary.totalCertificates, accent: '#F59E0B' },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-[#101426] hairline-border rounded-xl p-4 space-y-1">
            <p className="text-xs text-[#9BA3BE]">{kpi.label}</p>
            <p
              className="font-mono-tabular text-2xl font-bold"
              style={{ color: kpi.accent }}
            >
              {loading ? '—' : kpi.value}
            </p>
          </div>
        ))}
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#9BA3BE] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar estudiante, correo, programa o folio AUL-2026-..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#090B14] hairline-border text-xs sm:text-sm text-[#F4F5FA] placeholder:text-[#9BA3BE]/55 focus:outline-none focus:border-[#3B82F6]"
          />
        </div>
        <select
          value={programFilter}
          onChange={(e) => setProgramFilter(e.target.value)}
          aria-label="Filtrar por programa"
          className="px-3.5 py-2.5 rounded-xl bg-[#090B14] hairline-border text-xs sm:text-sm text-[#F4F5FA]"
        >
          <option value="ALL" className="bg-[#090B14]">
            Todos los programas
          </option>
          {availablePrograms.map(([code, title]) => (
            <option key={code} value={code} className="bg-[#090B14]">
              {code} — {title}
            </option>
          ))}
        </select>
      </div>

      {/* Academic Progress Table */}
      <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
        <div className="p-5 border-b border-[rgba(244,245,250,0.09)] flex items-center justify-between gap-2">
          <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
            Progreso por estudiante y programa ({flattenedRows.length})
          </h3>
          {data?.generatedAt && (
            <span className="font-mono-tabular text-[11px] text-[#9BA3BE]">
              Corte: {formatShortDate(data.generatedAt)}
            </span>
          )}
        </div>

        {loading ? (
          <div className="p-10 flex items-center justify-center gap-2 text-sm text-[#9BA3BE]">
            <Loader2 className="w-4 h-4 animate-spin text-[#60A5FA]" />
            Consultando progreso académico real en Firestore...
          </div>
        ) : flattenedRows.length === 0 ? (
          <div className="p-8 text-sm text-[#9BA3BE]">
            No hay registros de estudiantes inscritos que coincidan con el filtro actual.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[rgba(244,245,250,0.09)] text-[11px] font-mono-tabular uppercase text-[#9BA3BE]">
                  <th className="py-3 px-4 font-medium">Estudiante</th>
                  <th className="py-3 px-4 font-medium">Programa</th>
                  <th className="py-3 px-4 font-medium">Módulos</th>
                  <th className="py-3 px-4 font-medium">Avance</th>
                  <th className="py-3 px-4 font-medium">Cuestionario final</th>
                  <th className="py-3 px-4 font-medium">Constancia</th>
                  <th className="py-3 px-4 font-medium text-right">PDF</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(244,245,250,0.07)] text-xs sm:text-sm">
                {flattenedRows.map((row) => (
                  <tr key={`${row.uid}-${row.courseCode}`} className="hover:bg-[#141A32]/50">
                    <td className="py-3.5 px-4">
                      <p className="font-medium text-[#F4F5FA]">{row.studentName}</p>
                      <p className="font-mono-tabular text-[11px] text-[#9BA3BE]">{row.email}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-mono-tabular text-[11px] text-[#60A5FA] block">
                        {row.courseCode}
                      </span>
                      <span className="text-xs text-[#D2D7EA] line-clamp-1">
                        {row.courseTitle}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono-tabular text-xs text-[#F4F5FA]">
                      {row.completedModulesCount}/{row.totalModulesCount}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 rounded-full bg-[#090B14] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#3B82F6]"
                            style={{ width: `${row.progressPercent}%` }}
                          />
                        </div>
                        <span className="font-mono-tabular text-xs text-[#60A5FA]">
                          {row.progressPercent}%
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono-tabular text-xs">
                      {row.finalQuizBestScore !== null ? (
                        <div>
                          <span
                            className={
                              row.finalQuizPassed
                                ? 'text-emerald-400 font-semibold'
                                : 'text-amber-300 font-semibold'
                            }
                          >
                            {row.finalQuizBestScore}% ({row.finalQuizPassed ? 'Aprobado' : 'En progreso'})
                          </span>
                          <span className="block text-[10px] text-[#9BA3BE]">
                            {row.finalQuizAttemptsCount}{' '}
                            {row.finalQuizAttemptsCount === 1 ? 'intento' : 'intentos'}
                          </span>
                        </div>
                      ) : (
                        <span className="text-[#9BA3BE]">Sin presentar</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      {row.certificate ? (
                        <div className="space-y-0.5">
                          <span className="inline-flex items-center gap-1 font-mono-tabular text-[11px] text-emerald-300">
                            <CheckCircle2 className="w-3 h-3" />
                            {row.certificate.folio}
                          </span>
                          <span className="block text-[10px] text-[#9BA3BE]">
                            Emitida: {formatShortDate(row.certificate.issuedAt)}
                          </span>
                        </div>
                      ) : (
                        <span className="font-mono-tabular text-[11px] text-[#9BA3BE]">
                          Pendiente
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {row.certificate ? (
                        <button
                          type="button"
                          disabled={downloadingFolio === row.certificate.folio}
                          onClick={() => row.certificate && void handleDownloadCert(row.certificate)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#090B14] hover:bg-[#192345] text-xs font-medium text-[#60A5FA] hairline-border cursor-pointer disabled:opacity-50"
                        >
                          {downloadingFolio === row.certificate.folio ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Download className="w-3.5 h-3.5" />
                          )}
                          PDF
                        </button>
                      ) : (
                        <span className="text-[11px] text-[#9BA3BE]/60">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Direct Certificates Ledger */}
      {data && data.certificates.length > 0 && (
        <section className="bg-[#101426] hairline-border rounded-xl overflow-hidden">
          <div className="p-5 border-b border-[rgba(244,245,250,0.09)] flex items-center gap-2">
            <Award className="w-4 h-4 text-[#60A5FA]" />
            <h3 className="font-display text-base font-semibold text-[#F4F5FA]">
              Constancias institucionales emitidas automáticamente ({data.certificates.length})
            </h3>
          </div>
          <div className="divide-y divide-[rgba(244,245,250,0.08)]">
            {data.certificates.map((cert) => (
              <div
                key={cert.id}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <p className="font-mono-tabular text-xs text-[#60A5FA]">
                    {cert.folio} · Emitida el {formatShortDate(cert.issuedAt)}
                  </p>
                  <p className="text-sm font-medium text-[#F4F5FA]">
                    {cert.studentName} — {cert.courseCode} {cert.courseTitle}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={downloadingFolio === cert.folio}
                  onClick={() => void handleDownloadCert(cert)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg nexus-btn-secondary text-xs font-medium cursor-pointer shrink-0 disabled:opacity-50"
                >
                  <Download className="w-3.5 h-3.5" />
                  Descargar PDF
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
