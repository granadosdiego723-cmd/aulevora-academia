import type { User } from 'firebase/auth';
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { db, syncUserProfile } from './firebase';
import {
  getBridgeByCollectionCode,
  isValidCollectionCourseCode,
  type CollectionCourseCode,
} from '../data/collectionBridge';

export interface StoredActivityAttempt {
  completed: boolean;
  bestScorePercent: number;
  passed: boolean;
}

export type ModuleActivityStore = Record<string, StoredActivityAttempt>;

const MAX_ACTIVITIES_PER_COURSE = 24;

function buildLegacyModuleKey(
  userId: string | undefined,
  courseCode: string,
  moduleDocKey: string
): string {
  return `aulevora_learning_activities_v1:${userId || 'guest'}:${courseCode}:${moduleDocKey}`;
}

function buildCourseCacheKey(userId: string | undefined, courseCode: string): string {
  return `aulevora_learning_activities_course_v1:${userId || 'guest'}:${courseCode}`;
}

function safeReadLocal(key: string): ModuleActivityStore {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const out: ModuleActivityStore = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (!k || k.length > 80 || !v || typeof v !== 'object') continue;
      const rec = v as Record<string, unknown>;
      const score = Number(rec.bestScorePercent);
      out[k] = {
        completed: Boolean(rec.completed),
        bestScorePercent: Number.isFinite(score)
          ? Math.max(0, Math.min(100, Math.round(score)))
          : 0,
        passed: Boolean(rec.passed),
      };
    }
    return out;
  } catch {
    return {};
  }
}

function safeWriteLocal(key: string, value: ModuleActivityStore): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore restricted/quota storage errors
  }
}

export function mergeFormativeActivityStores(
  a: ModuleActivityStore,
  b: ModuleActivityStore
): ModuleActivityStore {
  const merged: ModuleActivityStore = {};
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const key of keys) {
    if (!key || key.length > 80) continue;
    const itemA = a[key];
    const itemB = b[key];
    merged[key] = {
      completed: Boolean(itemA?.completed || itemB?.completed),
      bestScorePercent: Math.max(
        itemA?.bestScorePercent ?? 0,
        itemB?.bestScorePercent ?? 0
      ),
      passed: Boolean(itemA?.passed || itemB?.passed),
    };
  }
  return merged;
}

function deserializeFirestoreDoc(data: Record<string, unknown>): ModuleActivityStore {
  const completedIds = Array.isArray(data.completedIds)
    ? data.completedIds.filter((v): v is string => typeof v === 'string' && v.length > 0 && v.length <= 80)
    : [];
  const passedSet = new Set(
    Array.isArray(data.passedIds)
      ? data.passedIds.filter((v): v is string => typeof v === 'string' && v.length > 0 && v.length <= 80)
      : []
  );
  const scoresRaw =
    data.bestScores && typeof data.bestScores === 'object' && !Array.isArray(data.bestScores)
      ? (data.bestScores as Record<string, unknown>)
      : {};

  const allIds = new Set<string>([...completedIds, ...passedSet, ...Object.keys(scoresRaw)]);
  const store: ModuleActivityStore = {};
  for (const id of allIds) {
    const rawScore = Number(scoresRaw[id]);
    const bestScorePercent = Number.isFinite(rawScore)
      ? Math.max(0, Math.min(100, Math.round(rawScore)))
      : passedSet.has(id)
      ? 100
      : 0;
    store[id] = {
      completed: completedIds.includes(id) || passedSet.has(id) || bestScorePercent > 0,
      bestScorePercent,
      passed: passedSet.has(id),
    };
  }
  return store;
}

function serializeForFirestore(store: ModuleActivityStore): {
  completedIds: string[];
  passedIds: string[];
  bestScores: Record<string, number>;
} {
  const entries = Object.entries(store)
    .filter(([id]) => id.length > 0 && id.length <= 80)
    .slice(0, MAX_ACTIVITIES_PER_COURSE);

  const completedIds: string[] = [];
  const passedIds: string[] = [];
  const bestScores: Record<string, number> = {};

  for (const [id, item] of entries) {
    if (item.completed) completedIds.push(id);
    if (item.passed) passedIds.push(id);
    bestScores[id] = Math.max(0, Math.min(100, Math.round(item.bestScorePercent || 0)));
  }

  return { completedIds, passedIds, bestScores };
}

export function readLocalFormativeActivities(
  userId: string | undefined,
  courseCode: string,
  moduleDocKey: string
): ModuleActivityStore {
  const legacy = safeReadLocal(buildLegacyModuleKey(userId, courseCode, moduleDocKey));
  const courseWide = safeReadLocal(buildCourseCacheKey(userId, courseCode));
  return mergeFormativeActivityStores(legacy, courseWide);
}

export async function loadFormativeActivitiesProgress(
  userId: string | undefined,
  courseCode: string,
  moduleDocKey: string
): Promise<{ store: ModuleActivityStore; syncedToCloud: boolean }> {
  const localMerged = readLocalFormativeActivities(userId, courseCode, moduleDocKey);

  if (!userId || !isValidCollectionCourseCode(courseCode)) {
    return { store: localMerged, syncedToCloud: false };
  }

  try {
    const ref = doc(db, 'users', userId, 'formativeActivities', courseCode);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      return { store: localMerged, syncedToCloud: true };
    }
    const cloudStore = deserializeFirestoreDoc(snap.data() as Record<string, unknown>);
    const merged = mergeFormativeActivityStores(localMerged, cloudStore);
    safeWriteLocal(buildCourseCacheKey(userId, courseCode), merged);
    safeWriteLocal(buildLegacyModuleKey(userId, courseCode, moduleDocKey), merged);
    return { store: merged, syncedToCloud: true };
  } catch {
    return { store: localMerged, syncedToCloud: false };
  }
}

export async function saveFormativeActivityAttempt(params: {
  user: User | null | undefined;
  courseCode: string;
  moduleDocKey: string;
  activityId: string;
  scorePercent: number;
  passed: boolean;
  currentStore: ModuleActivityStore;
}): Promise<{ store: ModuleActivityStore; syncedToCloud: boolean }> {
  const { user, courseCode, moduleDocKey, activityId, scorePercent, passed, currentStore } = params;
  const userId = user?.uid;

  const existing = currentStore[activityId];
  const nextLocal = mergeFormativeActivityStores(
    readLocalFormativeActivities(userId, courseCode, moduleDocKey),
    {
      ...currentStore,
      [activityId]: {
        completed: true,
        bestScorePercent: Math.max(existing?.bestScorePercent ?? 0, Math.round(scorePercent)),
        passed: Boolean(existing?.passed || passed),
      },
    }
  );

  safeWriteLocal(buildCourseCacheKey(userId, courseCode), nextLocal);
  safeWriteLocal(buildLegacyModuleKey(userId, courseCode, moduleDocKey), nextLocal);

  if (!user || !isValidCollectionCourseCode(courseCode)) {
    return { store: nextLocal, syncedToCloud: false };
  }

  const typedCode = courseCode as CollectionCourseCode;
  const bridge = getBridgeByCollectionCode(typedCode);
  if (!bridge) {
    return { store: nextLocal, syncedToCloud: false };
  }

  try {
    const ref = doc(db, 'users', user.uid, 'formativeActivities', typedCode);
    const snap = await getDoc(ref);

    if (snap.exists()) {
      const cloudStore = deserializeFirestoreDoc(snap.data() as Record<string, unknown>);
      const merged = mergeFormativeActivityStores(nextLocal, cloudStore);
      const serialized = serializeForFirestore(merged);
      await updateDoc(ref, {
        completedIds: serialized.completedIds,
        passedIds: serialized.passedIds,
        bestScores: serialized.bestScores,
        updatedAt: serverTimestamp(),
      });
      safeWriteLocal(buildCourseCacheKey(user.uid, typedCode), merged);
      safeWriteLocal(buildLegacyModuleKey(user.uid, typedCode, moduleDocKey), merged);
      return { store: merged, syncedToCloud: true };
    }

    // Ensure user profile doc exists before creating subcollection document
    try {
      await syncUserProfile(user);
    } catch {
      // Proceed even if profile sync was skipped/already present
    }

    const serialized = serializeForFirestore(nextLocal);
    await setDoc(ref, {
      userId: user.uid,
      courseCode: typedCode,
      catalogCourseId: bridge.catalogCourseId,
      completedIds: serialized.completedIds,
      passedIds: serialized.passedIds,
      bestScores: serialized.bestScores,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return { store: nextLocal, syncedToCloud: true };
  } catch {
    return { store: nextLocal, syncedToCloud: false };
  }
}
