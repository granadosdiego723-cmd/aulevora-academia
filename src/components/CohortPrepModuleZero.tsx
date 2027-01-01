import {
  Calendar,
  CalendarPlus,
  CheckCircle2,
  Download,
  ExternalLink,
  FileDown,
  Lock,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  buildGoogleCalendarUrl,
  downloadCohortCalendarIcs,
  formatCdmxFullDateTime,
  type CohortConfig,
  type CohortDayBlock,
} from '../config/cohortConfig';
import { getCourseById } from '../data/academyData';
import { getProgramProfile, openToolsGuidePdf } from '../data/programProfiles';
import { WhatsAppIcon } from './WhatsAppIcon';

interface CohortPrepModuleZeroProps {
  catalogCourseId?: string;
  officialCode: string;
  courseTitle: string;
  cohort: CohortConfig;
  dayBlocks: CohortDayBlock[];
  hasStarted: boolean;
}

export function CohortPrepModuleZero({
  catalogCourseId,
  officialCode,
  courseTitle,
  cohort,
  dayBlocks,
  hasStarted,
}: CohortPrepModuleZeroProps) {
  const catalogCourse = catalogCourseId ? getCourseById(catalogCourseId) : undefined;
  const profile = getProgramProfile(officialCode);

  const prerequisites = catalogCourse?.prerequisites ?? [
    'Computadora o laptop con conexión estable a internet para las sesiones guiadas.',
    'Navegador web actualizado (Chrome, Edge, Firefox o Safari) y micrófono opcional.',
    'Disposición para dedicar 90 minutos en cada uno de los 3 sábados de clase.',
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-3 pb-5 border-b border-[rgba(244,245,250,0.09)]">
        <p className="font-mono-tabular text-xs text-emerald-300 uppercase tracking-wider flex flex-wrap items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Módulo 0 · Desbloqueado antes del inicio</span>
          <span aria-hidden="true" className="text-[#4B5578]">
            ·
          </span>
          <span className="text-[#93C5FD]">{cohort.cohortLabel}</span>
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F5FA] tracking-tight">
          Bienvenida y Preparación Previa
        </h2>
        <p className="text-sm sm:text-base text-[#CBD2E8] leading-relaxed max-w-3xl">
          Tu lugar en <strong className="text-[#FFFFFF]">{courseTitle}</strong> está confirmado. Tu fecha de inicio es el <strong className="text-[#FFFFFF]">{formatCdmxFullDateTime(cohort.startDate)}</strong>. Antes de arrancar, completa estos 3 pasos para llegar con todo listo a tus 3 sábados de clases guiadas.
        </p>
      </div>

      {/* Step 1: Calendar & 3 Saturday Dates */}
      <section className="rounded-2xl border border-[#3B82F6]/30 bg-[#0B1224]/90 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <p className="font-mono-tabular text-xs text-[#60A5FA] uppercase tracking-wider">
              Paso 1 · Agenda tus 3 sábados en vivo
            </p>
            <h3 className="font-display text-lg font-bold text-[#FFFFFF]">
              Calendario de tus 3 sábados (Hora CDMX)
            </h3>
          </div>
          <button
            type="button"
            onClick={() => downloadCohortCalendarIcs(courseTitle, cohort)}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl nexus-btn-primary text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4 shrink-0" />
            Descargar los 3 sábados (.ics)
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {dayBlocks.map((block) => (
            <div
              key={block.dayNumber}
              className="rounded-xl bg-[#070B16] border border-[#243049] p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <p className="font-mono-tabular text-[11px] font-semibold text-[#60A5FA]">
                  {block.title}
                </p>
                <p className="text-sm font-semibold text-[#FFFFFF]">{block.dateLabel}</p>
                <p className="font-mono-tabular text-xs text-[#F87171]">{block.timeRangeLabel}</p>
                <p className="text-xs text-[#9BA3BE]">
                  Módulos {block.modules[0]} y {block.modules[1]}
                  {block.includesClosingProject ? ' + Cierre / Proyecto final' : ''}
                </p>
              </div>
              <a
                href={buildGoogleCalendarUrl(courseTitle, block, cohort)}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium nexus-btn-secondary hover:text-[#FFFFFF]"
              >
                <CalendarPlus className="w-3.5 h-3.5 text-[#60A5FA]" />
                Agregar a Google Calendar
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Step 2: WhatsApp Announcements Group */}
      <section className="rounded-2xl border border-emerald-400/30 bg-[#0A181F]/90 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <p className="font-mono-tabular text-xs text-emerald-300 uppercase tracking-wider">
            Paso 2 · Canal oficial de avisos
          </p>
          <h3 className="font-display text-lg font-bold text-[#FFFFFF]">
            Únete al grupo de avisos por WhatsApp
          </h3>
          <p className="text-xs sm:text-sm text-[#CBD2E8] leading-relaxed">
            Ahí compartiremos el recordatorio 15 minutos antes de cada sesión, el enlace directo de la sala en vivo y las indicaciones de tu docente.
          </p>
        </div>
        <a
          href={cohort.whatsappGroupUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-[#FFFFFF] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          Unirme al grupo de avisos
          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
        </a>
      </section>

      {/* Step 3: Prerequisites & Tools to Install */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 rounded-2xl border border-[#243049] bg-[#0B1020]/90 p-5 space-y-4">
          <div className="space-y-1">
            <p className="font-mono-tabular text-xs text-[#60A5FA] uppercase tracking-wider">
              Paso 3 · Requisitos previos
            </p>
            <h3 className="font-display text-lg font-bold text-[#FFFFFF]">
              Qué necesitas antes de iniciar
            </h3>
          </div>
          <ul className="space-y-2.5 text-xs sm:text-sm text-[#CBD2E8] leading-relaxed">
            {prerequisites.map((req) => (
              <li key={req} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-[#243049] bg-[#0B1020]/90 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Wrench className="w-4 h-4 text-[#60A5FA]" />
              <h3 className="font-display text-lg font-bold text-[#FFFFFF]">
                Herramientas a preparar
              </h3>
            </div>
            {profile && (
              <button
                type="button"
                onClick={() => openToolsGuidePdf(profile, courseTitle)}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold nexus-btn-secondary cursor-pointer"
              >
                <FileDown className="w-3.5 h-3.5 text-[#60A5FA]" />
                Guía PDF de herramientas
              </button>
            )}
          </div>

          {profile ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {profile.tools.map((tool) => (
                <div
                  key={tool.name}
                  className="rounded-xl bg-[#070B16] border border-[#243049] p-3.5 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs sm:text-sm font-semibold text-[#FFFFFF]">{tool.name}</p>
                    <span className="font-mono-tabular text-[10px] text-[#93C5FD]">
                      {tool.tier}
                    </span>
                  </div>
                  <p className="text-xs text-[#AEB8C6] leading-relaxed">{tool.role}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs sm:text-sm text-[#AEB8C6] leading-relaxed">
              Las herramientas prácticas del programa se indicarán paso a paso durante la Clase 1. Todas cuentan con opción gratuita o acceso web directo.
            </p>
          )}
        </div>
      </section>

      {/* Lock Notice Reminder */}
      {!hasStarted && (
        <div className="rounded-xl border border-[#243049] bg-[#080C18] p-4 flex items-start gap-3 text-xs text-[#AEB8C6] leading-relaxed">
          <Lock className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[#FFFFFF]">¿Cuándo se abren los Módulos 1 al 6?</strong>{' '}
            {cohort.unlockMode === 'progressive'
              ? 'El desbloqueo es automático al llegar cada sábado: Módulos 1 y 2 el Sábado 1, Módulos 3 y 4 el Sábado 2, y Módulos 5 y 6 el Sábado 3. Una vez desbloqueados, permanecen disponibles en plataforma para repasarlos cuando quieras.'
              : `Todos los módulos y descargables se abrirán automáticamente el ${formatCdmxFullDateTime(
                  cohort.startDate
                )} al arrancar el Sábado 1.`}
          </p>
        </div>
      )}

      {hasStarted && (
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-4 flex items-center gap-3 text-xs text-emerald-200">
          <Sparkles className="w-4 h-4 text-emerald-300 shrink-0" />
          <span>
            Tu generación ya inició. Puedes abrir los módulos habilitados desde el menú lateral o entrar directamente a la clase de hoy.
          </span>
        </div>
      )}
    </div>
  );
}
