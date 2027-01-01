/**
 * ============================================================================
 * AULEVORA ACADEMIA DIGITAL — CONFIGURACIÓN CENTRALIZADA DE COHORTES (GENERACIONES)
 * ============================================================================
 *
 * CÓMO ACTUALIZAR LAS FECHAS DE CADA NUEVA GENERACIÓN:
 * 1. Edita únicamente las líneas de `DEFAULT_COHORT_CONFIG` abajo (líneas 45–68):
 *    - `cohortLabel`: Nombre visible de la generación (ej. 'Generación Mayo 2027').
 *    - `startDate`: Fecha y hora de arranque en CDMX con sufijo '-06:00'.
 *    - `class1Date`, `class2Date`, `class3Date`: Las 3 sesiones en vivo (2 módulos por clase).
 *    - `liveClassUrl`: Enlace de Google Meet / Zoom / Jitsi de la generación.
 *    - `whatsappGroupUrl`: Enlace de invitación al grupo de avisos de WhatsApp.
 *    - `unlockMode`:
 *        · 'progressive' -> Día 1 abre Módulos 1–2, Día 2 abre Módulos 3–4, Día 3 abre Módulos 5–6.
 *        · 'on_start'    -> Al llegar `startDate` se desbloquean los 6 módulos de inmediato.
 * 2. (Opcional) Si un curso específico tiene fechas o enlace propio, agrégalo en
 *    `COURSE_COHORT_OVERRIDES` usando su código oficial (ej. 'AU-AI-101') o interno ('NX-AI-101').
 *
 * NOTA TÉCNICA DE ZONA HORARIA:
 * Ciudad de México (America/Mexico_City) opera en UTC-6 todo el año ('-06:00').
 * Usar el sufijo '-06:00' garantiza desbloqueos exactos en el servidor y en cualquier navegador.
 */

export type CohortUnlockMode = 'on_start' | 'progressive';

export type CohortSimulationMode = 'live' | 'before_start' | 'day1' | 'day2' | 'day3';

export type CohortPhase = 'before_start' | 'day1' | 'day2' | 'day3' | 'completed';

export type CohortDayStatus = 'locked' | 'today' | 'available';

export interface CohortConfig {
  cohortId: string;
  cohortLabel: string;
  timezone: 'America/Mexico_City';
  startDate: string;
  class1Date: string;
  class2Date: string;
  class3Date: string;
  classDurationMinutes: number;
  scheduleLabel: string;
  liveClassUrl: string;
  liveClassUrlsByDay?: {
    1?: string;
    2?: string;
    3?: string;
  };
  whatsappGroupUrl: string;
  unlockMode: CohortUnlockMode;
}

export interface CohortDayBlock {
  dayNumber: 1 | 2 | 3;
  title: string;
  subtitle: string;
  modules: [number, number];
  dateIso: string;
  endDateIso: string;
  dateLabel: string;
  shortDateLabel: string;
  timeRangeLabel: string;
  liveUrl: string;
  status: CohortDayStatus;
  statusLabel: string;
  isContentUnlocked: boolean;
  includesClosingProject: boolean;
}

export interface CountdownParts {
  totalMs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isReached: boolean;
}

export const COHORT_TIMEZONE = 'America/Mexico_City' as const;

// ============================================================================
// EDITAR AQUÍ LAS FECHAS Y ENLACES DE CADA NUEVA GENERACIÓN (LÍNEAS 83–104)
// ============================================================================
export const DEFAULT_COHORT_CONFIG: CohortConfig = {
  cohortId: 'GEN-2027-01',
  cohortLabel: 'Generación Sabatina · Enero 2027',
  timezone: COHORT_TIMEZONE,
  // Fecha y hora de arranque — Sábado 1 (formato ISO con zona horaria CDMX -06:00)
  startDate: '2027-01-16T10:00:00-06:00',
  // Sábado 1 (Clase 1): Módulos 1 y 2
  class1Date: '2027-01-16T10:00:00-06:00',
  // Sábado 2 (Clase 2): Módulos 3 y 4
  class2Date: '2027-01-23T10:00:00-06:00',
  // Sábado 3 (Clase 3): Módulos 5 y 6 + cierre / proyecto final
  class3Date: '2027-01-30T10:00:00-06:00',
  classDurationMinutes: 90,
  scheduleLabel: '3 Sábados consecutivos · 10:00 a 11:30 hrs CDMX',
  // Reemplaza por tu enlace real de Google Meet / Zoom para las clases en vivo
  liveClassUrl: 'https://meet.google.com/',
  // Reemplaza por el enlace de invitación a tu grupo de avisos de WhatsApp
  whatsappGroupUrl:
    'https://wa.me/522204698077?text=Hola%2C%20ya%20estoy%20inscrito%20en%20la%20generaci%C3%B3n%20sabatina%20de%20AULEVORA%20y%20deseo%20unirme%20al%20grupo%20de%20avisos.',
  // 'progressive' = Mód. 1-2 Sábado 1, Mód. 3-4 Sábado 2, Mód. 5-6 Sábado 3 | 'on_start' = abre los 6 al iniciar
  unlockMode: 'progressive',
};

// Overrides opcionales por código de curso (ej. 'AU-AI-101' o 'NX-AI-101')
export const COURSE_COHORT_OVERRIDES: Record<string, Partial<CohortConfig>> = {
  // Ejemplo:
  // 'AU-AI-101': {
  //   startDate: '2027-05-08T10:00:00-06:00',
  //   class1Date: '2027-05-08T10:00:00-06:00',
  //   class2Date: '2027-05-15T10:00:00-06:00',
  //   class3Date: '2027-05-22T10:00:00-06:00',
  //   liveClassUrl: 'https://meet.google.com/tu-sala-ia',
  //   unlockMode: 'progressive',
  // },
};

export function getCohortConfigForCourse(
  courseKey?: string | null,
  overrideUnlockMode?: CohortUnlockMode | null
): CohortConfig {
  const normalized = String(courseKey || '')
    .trim()
    .toUpperCase();
  const altCode = normalized.startsWith('NX-')
    ? normalized.replace(/^NX-/, 'AU-')
    : normalized.startsWith('AU-')
    ? normalized.replace(/^AU-/, 'NX-')
    : normalized;

  const override =
    COURSE_COHORT_OVERRIDES[normalized] ??
    COURSE_COHORT_OVERRIDES[altCode] ??
    undefined;

  const merged: CohortConfig = {
    ...DEFAULT_COHORT_CONFIG,
    ...(override ?? {}),
    liveClassUrlsByDay: {
      ...(DEFAULT_COHORT_CONFIG.liveClassUrlsByDay ?? {}),
      ...(override?.liveClassUrlsByDay ?? {}),
    },
  };

  if (overrideUnlockMode === 'on_start' || overrideUnlockMode === 'progressive') {
    merged.unlockMode = overrideUnlockMode;
  }

  return merged;
}

export function getModuleNumberFromDocKey(docKey: string): number | null {
  const m = String(docKey || '')
    .trim()
    .toUpperCase()
    .match(/^0([1-6])_MODULO_([1-6])$/);
  if (!m) return null;
  const num = Number(m[1]);
  return Number.isInteger(num) && num >= 1 && num <= 6 ? num : null;
}

export function getModuleClassNumber(moduleNumber: number): 1 | 2 | 3 {
  if (moduleNumber <= 2) return 1;
  if (moduleNumber <= 4) return 2;
  return 3;
}

export function getModuleUnlockDateIso(config: CohortConfig, moduleNumber: number): string {
  if (config.unlockMode === 'on_start') {
    return config.startDate;
  }
  const classNum = getModuleClassNumber(moduleNumber);
  if (classNum === 1) return config.class1Date;
  if (classNum === 2) return config.class2Date;
  return config.class3Date;
}

/**
 * The final assessment is always reserved for the last week (class 3),
 * even when a course override unlocks learning modules all at once.
 */
export function getFinalAssessmentUnlockDateIso(config: CohortConfig): string {
  return config.class3Date;
}

/**
 * Fail closed when the cohort schedule is missing or malformed.
 * The server and client use this same rule for the final assessment.
 */
export function isFinalAssessmentUnlockedAt(config: CohortConfig, nowMs: number): boolean {
  const unlockMs = Date.parse(getFinalAssessmentUnlockDateIso(config));
  return Number.isFinite(unlockMs) && Number.isFinite(nowMs) && nowMs >= unlockMs;
}

export function isCohortStartedAt(config: CohortConfig, nowMs: number): boolean {
  const startMs = Date.parse(config.startDate);
  if (!Number.isFinite(startMs)) return true;
  return nowMs >= startMs;
}

export function isModuleUnlockedAt(
  config: CohortConfig,
  moduleNumber: number,
  nowMs: number
): boolean {
  if (moduleNumber <= 0) return true;
  const unlockIso = getModuleUnlockDateIso(config, moduleNumber);
  const unlockMs = Date.parse(unlockIso);
  if (!Number.isFinite(unlockMs)) return true;
  return nowMs >= unlockMs;
}

export function getCohortPhase(config: CohortConfig, nowMs: number): CohortPhase {
  const c1 = Date.parse(config.class1Date);
  const c2 = Date.parse(config.class2Date);
  const c3 = Date.parse(config.class3Date);
  const c3End = c3 + config.classDurationMinutes * 60_000;

  if (nowMs < c1) return 'before_start';
  if (nowMs < c2) return 'day1';
  if (nowMs < c3) return 'day2';
  if (nowMs <= c3End + 12 * 3600_000) return 'day3';
  return 'completed';
}

function getCdmxDateKey(ms: number): string {
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: COHORT_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return fmt.format(new Date(ms));
}

function capitalizeFirst(value: string): string {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function formatCdmxFullDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const datePart = new Intl.DateTimeFormat('es-MX', {
    timeZone: COHORT_TIMEZONE,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d);
  const timePart = new Intl.DateTimeFormat('es-MX', {
    timeZone: COHORT_TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(d);
  return `${capitalizeFirst(datePart)}, ${timePart} hrs CDMX`;
}

export function formatCdmxShortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat('es-MX', {
    timeZone: COHORT_TIMEZONE,
    day: 'numeric',
    month: 'long',
  }).format(d);
}

export function formatCdmxDayAndTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const dayPart = new Intl.DateTimeFormat('es-MX', {
    timeZone: COHORT_TIMEZONE,
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })
    .format(d)
    .replace(/\./g, '');
  const timePart = new Intl.DateTimeFormat('es-MX', {
    timeZone: COHORT_TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(d);
  return `${capitalizeFirst(dayPart)} · ${timePart} hrs CDMX`;
}

export function formatCdmxTimeRange(startIso: string, durationMinutes: number): string {
  const start = new Date(startIso);
  if (Number.isNaN(start.getTime())) return '';
  const end = new Date(start.getTime() + durationMinutes * 60_000);
  const fmt = new Intl.DateTimeFormat('es-MX', {
    timeZone: COHORT_TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  return `${fmt.format(start)} a ${fmt.format(end)} hrs CDMX`;
}

export function getCohortDayBlocks(config: CohortConfig, nowMs: number): CohortDayBlock[] {
  const todayKey = getCdmxDateKey(nowMs);
  const defs: Array<{
    dayNumber: 1 | 2 | 3;
    title: string;
    subtitle: string;
    modules: [number, number];
    dateIso: string;
    includesClosingProject: boolean;
  }> = [
    {
      dayNumber: 1,
      title: 'Sábado 1 · Clase 1 en Vivo',
      subtitle: 'Fundamentos y primera práctica guiada',
      modules: [1, 2],
      dateIso: config.class1Date,
      includesClosingProject: false,
    },
    {
      dayNumber: 2,
      title: 'Sábado 2 · Clase 2 en Vivo',
      subtitle: 'Aplicación intermedia y construcción práctica',
      modules: [3, 4],
      dateIso: config.class2Date,
      includesClosingProject: false,
    },
    {
      dayNumber: 3,
      title: 'Sábado 3 · Clase 3 en Vivo + Cierre',
      subtitle: 'Integración avanzada, proyecto final y evaluación',
      modules: [5, 6],
      dateIso: config.class3Date,
      includesClosingProject: true,
    },
  ];

  return defs.map((def) => {
    const startMs = Date.parse(def.dateIso);
    const endMs = startMs + config.classDurationMinutes * 60_000;
    const dayKey = getCdmxDateKey(startMs);
    const isContentUnlocked = isModuleUnlockedAt(config, def.modules[0], nowMs);

    let status: CohortDayStatus;
    let statusLabel: string;

    if (dayKey === todayKey && nowMs <= endMs + 4 * 3600_000) {
      status = 'today';
      statusLabel = 'En curso / Hoy';
    } else if (nowMs >= startMs || isContentUnlocked) {
      status = 'available';
      statusLabel = 'Completado / Disponible';
    } else {
      status = 'locked';
      statusLabel = 'Próximamente / Bloqueado';
    }

    const liveUrl = config.liveClassUrlsByDay?.[def.dayNumber] || config.liveClassUrl;

    return {
      dayNumber: def.dayNumber,
      title: def.title,
      subtitle: def.subtitle,
      modules: def.modules,
      dateIso: def.dateIso,
      endDateIso: new Date(endMs).toISOString(),
      dateLabel: capitalizeFirst(
        new Intl.DateTimeFormat('es-MX', {
          timeZone: COHORT_TIMEZONE,
          weekday: 'long',
          day: 'numeric',
          month: 'long',
        }).format(new Date(startMs))
      ),
      shortDateLabel: formatCdmxDayAndTime(def.dateIso),
      timeRangeLabel: formatCdmxTimeRange(def.dateIso, config.classDurationMinutes),
      liveUrl,
      status,
      statusLabel,
      isContentUnlocked,
      includesClosingProject: def.includesClosingProject,
    };
  });
}

export function getActiveOrNextClassBlock(
  config: CohortConfig,
  nowMs: number
): { activeToday: CohortDayBlock | null; nextUpcoming: CohortDayBlock | null } {
  const blocks = getCohortDayBlocks(config, nowMs);
  const activeToday = blocks.find((b) => b.status === 'today') ?? null;
  const nextUpcoming = blocks.find((b) => Date.parse(b.endDateIso) > nowMs) ?? null;
  return { activeToday, nextUpcoming };
}

export function getSimulatedNowMs(
  config: CohortConfig,
  simMode: CohortSimulationMode,
  realServerNowMs: number
): number {
  if (simMode === 'live') return realServerNowMs;
  if (simMode === 'before_start') {
    const startMs = Date.parse(config.startDate);
    return startMs - (4 * 86_400_000 + 3 * 3_600_000 + 25 * 60_000);
  }
  if (simMode === 'day1') {
    return Date.parse(config.class1Date) + 15 * 60_000;
  }
  if (simMode === 'day2') {
    return Date.parse(config.class2Date) + 15 * 60_000;
  }
  return Date.parse(config.class3Date) + 15 * 60_000;
}

export function getCountdownParts(targetMs: number, nowMs: number): CountdownParts {
  const diff = Math.max(0, targetMs - nowMs);
  if (diff <= 0) {
    return { totalMs: 0, days: 0, hours: 0, minutes: 0, seconds: 0, isReached: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { totalMs: diff, days, hours, minutes, seconds, isReached: false };
}

export function buildModuleLockedMessage(config: CohortConfig, moduleNumber: number): string {
  const unlockIso = getModuleUnlockDateIso(config, moduleNumber);
  const classNum = config.unlockMode === 'on_start' ? 1 : getModuleClassNumber(moduleNumber);
  return `Este módulo se habilitará el ${formatCdmxFullDateTime(unlockIso)} al iniciar la Clase ${classNum}.`;
}

function toIcsUtcStamp(isoOrMs: string | number): string {
  const d = new Date(isoOrMs);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(
    d.getUTCHours()
  )}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;
}

export function buildGoogleCalendarUrl(
  courseTitle: string,
  dayBlock: CohortDayBlock,
  config: CohortConfig
): string {
  const startUtc = toIcsUtcStamp(dayBlock.dateIso);
  const endUtc = toIcsUtcStamp(dayBlock.endDateIso);
  const text = `AULEVORA · Sábado ${dayBlock.dayNumber}: ${courseTitle} (Módulos ${dayBlock.modules[0]} y ${dayBlock.modules[1]})`;
  const details = [
    `${config.cohortLabel} — Modalidad Guiada · 3 Sábados en Vivo (2 módulos por sábado).`,
    `Sábado ${dayBlock.dayNumber} (Clase ${dayBlock.dayNumber}): Módulos ${dayBlock.modules[0]} y ${dayBlock.modules[1]}${
      dayBlock.includesClosingProject ? ' + cierre y proyecto final' : ''
    }.`,
    `Horario: ${dayBlock.timeRangeLabel}.`,
    `Enlace de la clase en vivo: ${dayBlock.liveUrl}`,
  ].join('\n');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text,
    dates: `${startUtc}/${endUtc}`,
    details,
    location: dayBlock.liveUrl,
    ctz: COHORT_TIMEZONE,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

export function buildCohortCalendarIcs(courseTitle: string, config: CohortConfig): string {
  const blocks = getCohortDayBlocks(config, Date.parse(config.startDate) - 86_400_000);
  const dtstamp = toIcsUtcStamp(Date.now());
  const events = blocks.map((block) => {
    const uid = `${config.cohortId.toLowerCase()}-day${block.dayNumber}@aulevora.academy`;
    const summary = `AULEVORA · Sábado ${block.dayNumber}: ${courseTitle} (Mód. ${block.modules[0]} y ${block.modules[1]})`;
    const description = [
      `${config.cohortLabel} — Modalidad Guiada · 3 Sábados en Vivo.`,
      `Sábado ${block.dayNumber} (Clase ${block.dayNumber}): Módulos ${block.modules[0]} y ${block.modules[1]}${
        block.includesClosingProject ? ' + cierre / proyecto final' : ''
      }.`,
      `Enlace de acceso: ${block.liveUrl}`,
    ].join('\n');

    return [
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${dtstamp}`,
      `DTSTART:${toIcsUtcStamp(block.dateIso)}`,
      `DTEND:${toIcsUtcStamp(block.endDateIso)}`,
      `SUMMARY:${escapeIcsText(summary)}`,
      `DESCRIPTION:${escapeIcsText(description)}`,
      `LOCATION:${escapeIcsText(block.liveUrl)}`,
      'END:VEVENT',
    ].join('\r\n');
  });

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//AULEVORA Academia Digital//Cohortes Intensivas//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    ...events,
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}

export function downloadCohortCalendarIcs(courseTitle: string, config: CohortConfig): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const ics = buildCohortCalendarIcs(courseTitle, config);
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const slug = courseTitle
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
  const a = document.createElement('a');
  a.href = url;
  a.download = `aulevora-${slug || 'cohorte'}-3-sabados.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
