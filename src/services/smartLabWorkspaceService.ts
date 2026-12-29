import type { SmartLabFeedbackStructured, SmartLabHelpLevel } from '../lib/smartLabEngine';

export interface SmartLabVersionEntry {
  versionNumber: number;
  text: string;
  note: string;
  savedAt: string;
}

export interface SmartLabCreationRecord {
  id: string;
  courseCode: string;
  officialAuCode: string;
  moduleDocKey: string;
  moduleNumber: number;
  moduleTitle: string;
  activityId: string;
  activityTitle: string;
  difficultyLabel: string;
  originalText: string;
  currentText: string;
  lastRecommendation: string;
  versions: SmartLabVersionEntry[];
  updatedAt: string;
}

export interface SmartLabActivityStatusRecord {
  activityId: string;
  courseCode: string;
  officialAuCode: string;
  moduleDocKey: string;
  moduleNumber: number;
  moduleTitle: string;
  activityTitle: string;
  difficultyLabel: string;
  status: 'en_progreso' | 'completada' | 'mejorada';
  attempts: number;
  hintsConsulted: number;
  draftText: string;
  updatedAt: string;
}

export interface SmartLabWorkspaceData {
  uid: string;
  activities: Record<string, SmartLabActivityStatusRecord>;
  creations: SmartLabCreationRecord[];
  updatedAt: string;
}

export interface SmartLabStatusResponse {
  aiConfigured: boolean;
  mode: 'gemini' | 'deterministic';
  model: string;
}

const STORAGE_PREFIX = 'aulevora_smart_lab_workspace_v1_';

function storageKey(uid: string): string {
  return `${STORAGE_PREFIX}${uid.trim() || 'guest'}`;
}

export function loadSmartLabWorkspace(uid: string): SmartLabWorkspaceData {
  if (typeof window === 'undefined' || !uid) {
    return {
      uid: uid || 'guest',
      activities: {},
      creations: [],
      updatedAt: new Date().toISOString(),
    };
  }
  try {
    const raw = window.localStorage.getItem(storageKey(uid));
    if (!raw) {
      return {
        uid,
        activities: {},
        creations: [],
        updatedAt: new Date().toISOString(),
      };
    }
    const parsed = JSON.parse(raw) as Partial<SmartLabWorkspaceData>;
    return {
      uid,
      activities: parsed.activities && typeof parsed.activities === 'object' ? parsed.activities : {},
      creations: Array.isArray(parsed.creations) ? parsed.creations : [],
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return {
      uid,
      activities: {},
      creations: [],
      updatedAt: new Date().toISOString(),
    };
  }
}

export function saveSmartLabWorkspace(uid: string, data: SmartLabWorkspaceData): void {
  if (typeof window === 'undefined' || !uid) return;
  try {
    const payload: SmartLabWorkspaceData = {
      ...data,
      uid,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(storageKey(uid), JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function upsertActivityDraft(
  uid: string,
  params: {
    activityId: string;
    courseCode: string;
    officialAuCode: string;
    moduleDocKey: string;
    moduleNumber: number;
    moduleTitle: string;
    activityTitle: string;
    difficultyLabel: string;
    draftText: string;
    incrementAttempt?: boolean;
    incrementHint?: boolean;
    markStatus?: SmartLabActivityStatusRecord['status'];
  }
): SmartLabWorkspaceData {
  const ws = loadSmartLabWorkspace(uid);
  const existing = ws.activities[params.activityId];
  const nextStatus: SmartLabActivityStatusRecord['status'] =
    params.markStatus ?? existing?.status ?? 'en_progreso';
  ws.activities[params.activityId] = {
    activityId: params.activityId,
    courseCode: params.courseCode,
    officialAuCode: params.officialAuCode,
    moduleDocKey: params.moduleDocKey,
    moduleNumber: params.moduleNumber,
    moduleTitle: params.moduleTitle,
    activityTitle: params.activityTitle,
    difficultyLabel: params.difficultyLabel,
    status: nextStatus,
    attempts: (existing?.attempts ?? 0) + (params.incrementAttempt ? 1 : 0),
    hintsConsulted: (existing?.hintsConsulted ?? 0) + (params.incrementHint ? 1 : 0),
    draftText: params.draftText.slice(0, 2000),
    updatedAt: new Date().toISOString(),
  };
  saveSmartLabWorkspace(uid, ws);
  return ws;
}

export function saveCreationWithHistory(
  uid: string,
  params: {
    activityId: string;
    courseCode: string;
    officialAuCode: string;
    moduleDocKey: string;
    moduleNumber: number;
    moduleTitle: string;
    activityTitle: string;
    difficultyLabel: string;
    text: string;
    recommendationNote: string;
  }
): SmartLabWorkspaceData {
  const ws = loadSmartLabWorkspace(uid);
  const cleanText = params.text.trim().slice(0, 2000);
  if (!cleanText) return ws;

  const nowIso = new Date().toISOString();
  const idx = ws.creations.findIndex((c) => c.activityId === params.activityId);

  if (idx >= 0) {
    const existing = ws.creations[idx];
    const nextVersionNumber = existing.versions.length + 1;
    const updated: SmartLabCreationRecord = {
      ...existing,
      currentText: cleanText,
      lastRecommendation: params.recommendationNote.slice(0, 600),
      updatedAt: nowIso,
      // Preserves originalText untouched!
      versions: [
        ...existing.versions.slice(-9),
        {
          versionNumber: nextVersionNumber,
          text: cleanText,
          note: params.recommendationNote.slice(0, 300) || `Versión ${nextVersionNumber} mejorada`,
          savedAt: nowIso,
        },
      ],
    };
    ws.creations[idx] = updated;
  } else {
    ws.creations.unshift({
      id: `cr-${params.activityId}-${Date.now()}`,
      courseCode: params.courseCode,
      officialAuCode: params.officialAuCode,
      moduleDocKey: params.moduleDocKey,
      moduleNumber: params.moduleNumber,
      moduleTitle: params.moduleTitle,
      activityId: params.activityId,
      activityTitle: params.activityTitle,
      difficultyLabel: params.difficultyLabel,
      originalText: cleanText,
      currentText: cleanText,
      lastRecommendation: params.recommendationNote.slice(0, 600),
      updatedAt: nowIso,
      versions: [
        {
          versionNumber: 1,
          text: cleanText,
          note: 'Versión inicial guardada',
          savedAt: nowIso,
        },
      ],
    });
  }

  // Update activity status
  const prevAct = ws.activities[params.activityId];
  ws.activities[params.activityId] = {
    activityId: params.activityId,
    courseCode: params.courseCode,
    officialAuCode: params.officialAuCode,
    moduleDocKey: params.moduleDocKey,
    moduleNumber: params.moduleNumber,
    moduleTitle: params.moduleTitle,
    activityTitle: params.activityTitle,
    difficultyLabel: params.difficultyLabel,
    status: idx >= 0 ? 'mejorada' : 'completada',
    attempts: prevAct?.attempts ?? 1,
    hintsConsulted: prevAct?.hintsConsulted ?? 0,
    draftText: cleanText,
    updatedAt: nowIso,
  };

  saveSmartLabWorkspace(uid, ws);
  return ws;
}

export function deleteCreationById(uid: string, creationId: string): SmartLabWorkspaceData {
  const ws = loadSmartLabWorkspace(uid);
  ws.creations = ws.creations.filter((c) => c.id !== creationId);
  saveSmartLabWorkspace(uid, ws);
  return ws;
}

export function downloadCreationAsTextFile(record: SmartLabCreationRecord): void {
  const lines = [
    `AULEVORA SMART LEARNING LABS — Resultado personal`,
    `Programa: ${record.officialAuCode} · Módulo ${record.moduleNumber}: ${record.moduleTitle}`,
    `Micropráctica: ${record.activityTitle} (${record.difficultyLabel})`,
    `Última actualización: ${new Date(record.updatedAt).toLocaleString('es-MX')}`,
    ``,
    `--- VERSIÓN ACTUAL ---`,
    record.currentText,
    ``,
    `--- VERSIÓN ORIGINAL ---`,
    record.originalText,
    ``,
    record.lastRecommendation
      ? `--- ÚLTIMA RECOMENDACIÓN RECIBIDA ---\n${record.lastRecommendation}`
      : '',
  ]
    .filter(Boolean)
    .join('\n');

  const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `AULEVORA_Practica_${record.officialAuCode}_M${record.moduleNumber}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function fetchSmartLabStatus(): Promise<SmartLabStatusResponse> {
  try {
    const res = await fetch('/api/smart-labs/status');
    if (!res.ok) throw new Error('status error');
    return (await res.json()) as SmartLabStatusResponse;
  } catch {
    return { aiConfigured: false, mode: 'deterministic', model: 'none' };
  }
}

export async function requestSmartLabFeedbackApi(params: {
  idToken: string;
  courseCode: string;
  moduleDocKey: string;
  activityId: string;
  objective: string;
  criteria: string[];
  studentResponse: string;
  helpLevel: SmartLabHelpLevel;
}): Promise<SmartLabFeedbackStructured | null> {
  try {
    const res = await fetch('/api/smart-labs/feedback', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${params.idToken}`,
      },
      body: JSON.stringify({
        courseCode: params.courseCode,
        moduleDocKey: params.moduleDocKey,
        activityId: params.activityId,
        objective: params.objective,
        criteria: params.criteria,
        studentResponse: params.studentResponse.slice(0, 1500),
        helpLevel: params.helpLevel,
      }),
    });
    if (!res.ok) return null;
    return (await res.json()) as SmartLabFeedbackStructured;
  } catch {
    return null;
  }
}
