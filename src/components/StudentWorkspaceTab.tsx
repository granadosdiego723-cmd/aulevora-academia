import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Download,
  History,
  Lock,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  deleteCreationById,
  downloadCreationAsTextFile,
  loadSmartLabWorkspace,
  type SmartLabCreationRecord,
  type SmartLabWorkspaceData,
} from '../services/smartLabWorkspaceService';

interface StudentWorkspaceTabProps {
  uid: string;
  onOpenCourseCode?: (courseCode: string) => void;
}

export function StudentWorkspaceTab({ uid, onOpenCourseCode }: StudentWorkspaceTabProps) {
  const [workspace, setWorkspace] = useState<SmartLabWorkspaceData>(() =>
    loadSmartLabWorkspace(uid)
  );
  const [selectedHistoryId, setSelectedHistoryId] = useState<string | null>(null);

  useEffect(() => {
    setWorkspace(loadSmartLabWorkspace(uid));
  }, [uid]);

  const activities = Object.values(workspace.activities).sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );

  const handleDelete = (creationId: string) => {
    const next = deleteCreationById(uid, creationId);
    setWorkspace({ ...next });
    if (selectedHistoryId === creationId) setSelectedHistoryId(null);
  };

  const selectedCreation: SmartLabCreationRecord | undefined = workspace.creations.find(
    (c) => c.id === selectedHistoryId
  );

  return (
    <div className="space-y-6">
      {/* Privacy Header */}
      <section className="nexus-surface rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono-tabular uppercase tracking-wider text-[#60A5FA]">
            <Lock className="w-3.5 h-3.5" />
            Privado · Solo visible para tu cuenta
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#FFFFFF]">
            Mi espacio de trabajo
          </h2>
          <p className="text-xs sm:text-sm text-[#C4CAD4] max-w-2xl">
            Conserva tus microprácticas, prompts, respuestas mejoradas y versiones guardadas en{' '}
            <strong>AULEVORA SMART LEARNING LABS</strong>. No es un apartado de entregas ni se
            comparte con profesores ni con otros estudiantes.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 shrink-0 text-center">
          <div className="rounded-xl bg-[#050814] border border-white/10 px-4 py-3">
            <p className="font-display text-xl font-bold text-[#60A5FA]">{activities.length}</p>
            <p className="text-[11px] text-[#9BA3BE]">Actividades</p>
          </div>
          <div className="rounded-xl bg-[#050814] border border-white/10 px-4 py-3">
            <p className="font-display text-xl font-bold text-[#F87171]">
              {workspace.creations.length}
            </p>
            <p className="text-[11px] text-[#9BA3BE]">Creaciones</p>
          </div>
        </div>
      </section>

      {/* A. Mis creaciones + C. Historial de mejoras */}
      <section className="nexus-surface rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-wider text-[#93C5FD]">
          <Sparkles className="w-4 h-4" />
          Mis creaciones e historial de mejoras ({workspace.creations.length})
        </div>

        {workspace.creations.length === 0 ? (
          <div className="rounded-xl bg-[#050814] border border-white/[0.08] p-6 text-xs sm:text-sm text-[#9BA3BE]">
            Aún no has guardado resultados personales. Abre cualquier módulo de tus programas,
            prueba el editor guiado breve de <strong>Smart Learning Labs</strong> y pulsa{' '}
            <em>«Guardar en Mi espacio de trabajo»</em>.
          </div>
        ) : (
          <div className="space-y-3">
            {workspace.creations.map((item) => {
              const showingHistory = selectedHistoryId === item.id;
              return (
                <article
                  key={item.id}
                  className="rounded-xl bg-[#050814] border border-white/10 p-4 sm:p-5 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="font-mono-tabular text-[11px] text-[#60A5FA]">
                        {item.officialAuCode} · Módulo {item.moduleNumber} · {item.difficultyLabel}
                      </p>
                      <h3 className="font-display text-sm sm:text-base font-semibold text-[#FFFFFF]">
                        {item.activityTitle}
                      </h3>
                      <p className="text-[11px] text-[#9BA3BE]">
                        Actualizado: {new Date(item.updatedAt).toLocaleString('es-MX')} ·{' '}
                        {item.versions.length}{' '}
                        {item.versions.length === 1 ? 'versión' : 'versiones'}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setSelectedHistoryId(showingHistory ? null : item.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg nexus-btn-secondary text-xs cursor-pointer"
                      >
                        <History className="w-3.5 h-3.5 text-[#60A5FA]" />
                        {showingHistory ? 'Ocultar historial' : 'Historial'}
                      </button>
                      <button
                        type="button"
                        onClick={() => downloadCreationAsTextFile(item)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2563EB]/20 border border-[#3B82F6]/40 text-xs text-[#93C5FD] hover:text-white cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Descargar
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        aria-label={`Eliminar creación ${item.activityTitle}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#EF4444]/10 border border-[#EF4444]/30 text-xs text-[#FCA5A5] hover:bg-[#EF4444]/20 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#E2E8F5] whitespace-pre-line bg-[#0B1120] border border-white/[0.06] rounded-lg p-3 leading-relaxed">
                    {item.currentText}
                  </p>

                  {showingHistory && selectedCreation && (
                    <div className="pt-3 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="rounded-lg bg-[#0B1120] border border-white/[0.08] p-3 space-y-1">
                        <p className="font-mono-tabular text-[10px] uppercase text-[#9BA3BE]">
                          Versión original (conservada)
                        </p>
                        <p className="text-[#C4CAD4] whitespace-pre-line leading-relaxed">
                          {selectedCreation.originalText}
                        </p>
                      </div>
                      <div className="rounded-lg bg-[#0B1120] border border-[#3B82F6]/30 p-3 space-y-1">
                        <p className="font-mono-tabular text-[10px] uppercase text-[#60A5FA]">
                          Última recomendación aplicada
                        </p>
                        <p className="text-[#E2E8F5] leading-relaxed">
                          {selectedCreation.lastRecommendation || 'Sin recomendaciones registradas.'}
                        </p>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* B. Mis actividades */}
      <section className="nexus-surface rounded-2xl p-6 space-y-4">
        <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#9BA3BE]">
          Mis actividades recientes ({activities.length})
        </p>

        {activities.length === 0 ? (
          <p className="text-xs text-[#9BA3BE]">
            Aquí aparecerán las microprácticas que consultes o intentes en tus módulos.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {activities.map((act) => (
              <div
                key={act.activityId}
                className="rounded-xl bg-[#050814] border border-white/[0.08] p-4 flex items-center justify-between gap-3"
              >
                <div className="min-w-0 space-y-0.5">
                  <p className="font-mono-tabular text-[10px] text-[#60A5FA]">
                    {act.officialAuCode} · M{act.moduleNumber} · {act.status.replace('_', ' ')}
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-[#FFFFFF] truncate">
                    {act.activityTitle}
                  </p>
                  <p className="text-[11px] text-[#9BA3BE]">
                    Intentos: {act.attempts} · Pistas: {act.hintsConsulted}
                  </p>
                </div>
                {onOpenCourseCode && (
                  <button
                    type="button"
                    onClick={() => onOpenCourseCode(act.courseCode)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg nexus-btn-secondary text-[11px] cursor-pointer shrink-0"
                  >
                    Continuar
                    <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
