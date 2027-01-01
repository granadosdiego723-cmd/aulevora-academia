import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  getActiveOrNextClassBlock,
  getCohortConfigForCourse,
  getCohortDayBlocks,
  getCohortPhase,
  getCountdownParts,
  getSimulatedNowMs,
  isCohortStartedAt,
  isModuleUnlockedAt,
  type CohortConfig,
  type CohortDayBlock,
  type CohortPhase,
  type CohortSimulationMode,
  type CohortUnlockMode,
  type CountdownParts,
} from '../config/cohortConfig';
import { useAuth } from '../context/AuthContext';

const SIM_STORAGE_KEY = 'aulevora_admin_cohort_sim_mode';
const UNLOCK_STORAGE_KEY = 'aulevora_admin_cohort_unlock_mode';
const SIM_SYNC_EVENT = 'aulevora:cohort-sim-change';

// Module-level cache of server clock offset so multiple mounted components share 1 server sync
let cachedServerOffsetMs: number | null = null;
let serverSyncPromise: Promise<number> | null = null;

async function syncServerOffsetMs(): Promise<number> {
  if (cachedServerOffsetMs !== null) return cachedServerOffsetMs;
  if (!serverSyncPromise) {
    serverSyncPromise = (async () => {
      try {
        const startedAt = Date.now();
        const res = await fetch('/api/cohort/status', { cache: 'no-store' });
        if (!res.ok) return 0;
        const data = (await res.json()) as { serverNowMs?: number };
        const finishedAt = Date.now();
        if (typeof data.serverNowMs === 'number' && Number.isFinite(data.serverNowMs)) {
          const rttHalf = Math.round((finishedAt - startedAt) / 2);
          cachedServerOffsetMs = data.serverNowMs + rttHalf - finishedAt;
          return cachedServerOffsetMs;
        }
      } catch {
        // Offline fallback: 0 offset
      }
      return 0;
    })();
  }
  return serverSyncPromise;
}

function readStoredSimMode(): CohortSimulationMode {
  if (typeof window === 'undefined') return 'live';
  try {
    const raw = window.sessionStorage.getItem(SIM_STORAGE_KEY);
    if (
      raw === 'live' ||
      raw === 'before_start' ||
      raw === 'day1' ||
      raw === 'day2' ||
      raw === 'day3'
    ) {
      return raw;
    }
  } catch {
    // ignore storage errors
  }
  return 'live';
}

function readStoredUnlockOverride(): CohortUnlockMode | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(UNLOCK_STORAGE_KEY);
    if (raw === 'progressive' || raw === 'on_start') return raw;
  } catch {
    // ignore storage errors
  }
  return null;
}

export interface UseCohortClockResult {
  cohort: CohortConfig;
  effectiveNowMs: number;
  serverSynced: boolean;
  phase: CohortPhase;
  hasStarted: boolean;
  countdownToStart: CountdownParts;
  dayBlocks: CohortDayBlock[];
  activeTodayClass: CohortDayBlock | null;
  nextUpcomingClass: CohortDayBlock | null;
  isModuleUnlocked: (moduleNumber: number) => boolean;
  canSimulate: boolean;
  simMode: CohortSimulationMode;
  setSimMode: (mode: CohortSimulationMode) => void;
  unlockOverride: CohortUnlockMode | null;
  setUnlockOverride: (mode: CohortUnlockMode | null) => void;
  isSimulating: boolean;
}

export function useCohortClock(courseKey?: string | null): UseCohortClockResult {
  const { rbacSession } = useAuth();
  const canSimulate = Boolean(
    rbacSession?.role === 'SUPER_ADMIN' || import.meta.env.DEV
  );

  const [serverOffsetMs, setServerOffsetMs] = useState<number>(cachedServerOffsetMs ?? 0);
  const [serverSynced, setServerSynced] = useState<boolean>(cachedServerOffsetMs !== null);
  const [tickNowMs, setTickNowMs] = useState<number>(() => Date.now());
  const [simModeState, setSimModeState] = useState<CohortSimulationMode>(() =>
    readStoredSimMode()
  );
  const [unlockOverrideState, setUnlockOverrideState] = useState<CohortUnlockMode | null>(() =>
    readStoredUnlockOverride()
  );

  useEffect(() => {
    let active = true;
    void syncServerOffsetMs().then((offset) => {
      if (!active) return;
      setServerOffsetMs(offset);
      setServerSynced(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTickNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const handleSync = () => {
      setSimModeState(readStoredSimMode());
      setUnlockOverrideState(readStoredUnlockOverride());
    };
    window.addEventListener(SIM_SYNC_EVENT, handleSync);
    return () => window.removeEventListener(SIM_SYNC_EVENT, handleSync);
  }, []);

  const setSimMode = useCallback(
    (mode: CohortSimulationMode) => {
      if (!canSimulate) return;
      try {
        window.sessionStorage.setItem(SIM_STORAGE_KEY, mode);
      } catch {
        // ignore
      }
      setSimModeState(mode);
      window.dispatchEvent(new CustomEvent(SIM_SYNC_EVENT));
    },
    [canSimulate]
  );

  const setUnlockOverride = useCallback(
    (mode: CohortUnlockMode | null) => {
      if (!canSimulate) return;
      try {
        if (mode) {
          window.sessionStorage.setItem(UNLOCK_STORAGE_KEY, mode);
        } else {
          window.sessionStorage.removeItem(UNLOCK_STORAGE_KEY);
        }
      } catch {
        // ignore
      }
      setUnlockOverrideState(mode);
      window.dispatchEvent(new CustomEvent(SIM_SYNC_EVENT));
    },
    [canSimulate]
  );

  const effectiveSimMode: CohortSimulationMode = canSimulate ? simModeState : 'live';
  const effectiveUnlockOverride: CohortUnlockMode | null = canSimulate
    ? unlockOverrideState
    : null;

  const cohort = useMemo(
    () => getCohortConfigForCourse(courseKey, effectiveUnlockOverride),
    [courseKey, effectiveUnlockOverride]
  );

  const realServerNowMs = tickNowMs + serverOffsetMs;
  const effectiveNowMs = useMemo(
    () => getSimulatedNowMs(cohort, effectiveSimMode, realServerNowMs),
    [cohort, effectiveSimMode, realServerNowMs]
  );

  const hasStarted = isCohortStartedAt(cohort, effectiveNowMs);
  const phase = getCohortPhase(cohort, effectiveNowMs);
  const countdownToStart = getCountdownParts(Date.parse(cohort.startDate), effectiveNowMs);
  const dayBlocks = useMemo(
    () => getCohortDayBlocks(cohort, effectiveNowMs),
    [cohort, effectiveNowMs]
  );
  const { activeToday, nextUpcoming } = useMemo(
    () => getActiveOrNextClassBlock(cohort, effectiveNowMs),
    [cohort, effectiveNowMs]
  );

  const isModuleUnlocked = useCallback(
    (moduleNumber: number) => isModuleUnlockedAt(cohort, moduleNumber, effectiveNowMs),
    [cohort, effectiveNowMs]
  );

  return {
    cohort,
    effectiveNowMs,
    serverSynced,
    phase,
    hasStarted,
    countdownToStart,
    dayBlocks,
    activeTodayClass: activeToday,
    nextUpcomingClass: nextUpcoming,
    isModuleUnlocked,
    canSimulate,
    simMode: effectiveSimMode,
    setSimMode,
    unlockOverride: effectiveUnlockOverride,
    setUnlockOverride,
    isSimulating: canSimulate && (effectiveSimMode !== 'live' || effectiveUnlockOverride !== null),
  };
}
