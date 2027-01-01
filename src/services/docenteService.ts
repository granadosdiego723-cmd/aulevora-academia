import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from './firebase';
import { COURSES } from '../data/academyData';
import { getBridgeByCatalogCourseId } from '../data/collectionBridge';
import type { CourseLiveSessionRecord, FacultyResourceRecord } from '../types/academy';

export type OptionalLiveSessionStatus = 'programada' | 'en_vivo' | 'finalizada';

export type CourseMaterialAttachmentType = '' | 'pdf' | 'image';

export interface CourseAnnouncementRecord {
  id: string;
  courseId: string;
  title: string;
  message: string;
  resourceUrl: string;
  attachmentId: string;
  attachmentUrl: string;
  attachmentName: string;
  attachmentType: CourseMaterialAttachmentType;
  pinned: boolean;
  authorUid: string;
  authorName: string;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export interface OptionalLiveSessionRecord {
  id: string;
  courseId: string;
  title: string;
  description: string;
  scheduledDate: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  meetingUrl: string;
  status: OptionalLiveSessionStatus;
  recordingUrl: string;
  instructorUid: string;
  instructorName: string;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export interface StudentFeedbackRecord {
  id: string;
  courseId: string;
  studentUid: string;
  studentName: string;
  message: string;
  instructorUid: string;
  instructorName: string;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export interface StudentTrackingRow {
  studentUid: string;
  studentName: string;
  studentEmail: string;
  progressPercent: number;
  completedModulesCount: number;
  finalScorePercent: number | null;
  lastActivityAt: Date | null;
  feedback: StudentFeedbackRecord | null;
}

export interface DetectedCourseInstructor {
  uid: string;
  name: string;
  email: string;
  source: 'assignment' | 'profile';
}

export interface CourseGroupDirectoryRow {
  courseId: string;
  courseCode: string;
  courseTitle: string;
  instructors: DetectedCourseInstructor[];
}

function toDate(val: unknown): Date | null {
  if (val instanceof Timestamp) return val.toDate();
  if (typeof val === 'string' && val.trim()) {
    const parsed = new Date(val);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }
  return null;
}

function sanitizeOptionalHttps(url: string | undefined): string {
  const trimmed = (url ?? '').trim();
  if (!trimmed) return '';
  if (!/^https:\/\/[^\s]+$/i.test(trimmed)) {
    throw new Error('Los enlaces deben comenzar con https:// y no contener espacios.');
  }
  return trimmed.slice(0, 500);
}

// =========================================================================
// 1. DOCENTE COURSE SCOPE RESOLUTION
// =========================================================================

export async function getDocenteAccessibleCourseIds(
  uid: string,
  isSuperAdmin: boolean
): Promise<string[]> {
  if (isSuperAdmin) {
    return COURSES.map((c) => c.id);
  }
  const allowed = new Set<string>();
  try {
    const userSnap = await getDoc(doc(db, 'users', uid));
    if (userSnap.exists()) {
      const data = userSnap.data();
      if (Array.isArray(data.assignedCourses)) {
        for (const cid of data.assignedCourses) {
          if (typeof cid === 'string' && cid.trim()) allowed.add(cid.trim());
        }
      }
    }
  } catch (err) {
    console.warn('Could not read users/{uid}.assignedCourses:', err);
  }

  try {
    const q = query(
      collection(db, 'instructorAssignments'),
      where('instructorUid', '==', uid),
      limit(60)
    );
    const snap = await getDocs(q);
    for (const d of snap.docs) {
      const data = d.data();
      if (data.status === 'active' && typeof data.courseId === 'string') {
        allowed.add(data.courseId);
      }
    }
  } catch (err) {
    console.warn('Could not read instructorAssignments:', err);
  }

  return Array.from(allowed);
}

/**
 * Intelligently detects which active docente(s) / maestro(s) are assigned to each course/group
 * by combining `instructorAssignments` (status === 'active') and `users.assignedCourses`.
 */
export async function listCoursesWithDetectedInstructors(
  uid: string,
  isSuperAdmin: boolean
): Promise<CourseGroupDirectoryRow[]> {
  const mapByCourse = new Map<string, Map<string, DetectedCourseInstructor>>();

  const addInstructor = (courseId: string, inst: DetectedCourseInstructor) => {
    if (!courseId || !inst.uid) return;
    let bucket = mapByCourse.get(courseId);
    if (!bucket) {
      bucket = new Map<string, DetectedCourseInstructor>();
      mapByCourse.set(courseId, bucket);
    }
    if (!bucket.has(inst.uid)) {
      bucket.set(inst.uid, inst);
    }
  };

  // 1. Read active instructorAssignments
  try {
    const q = isSuperAdmin
      ? query(collection(db, 'instructorAssignments'), limit(300))
      : query(
          collection(db, 'instructorAssignments'),
          where('instructorUid', '==', uid),
          limit(60)
        );
    const snap = await getDocs(q);
    for (const d of snap.docs) {
      const data = d.data();
      if (data.status !== 'active') continue;
      const cid = typeof data.courseId === 'string' ? data.courseId.trim() : '';
      const iUid = typeof data.instructorUid === 'string' ? data.instructorUid.trim() : '';
      if (!cid || !iUid) continue;
      addInstructor(cid, {
        uid: iUid,
        name: String(data.instructorName || 'Docente AULEVORA').trim(),
        email: typeof data.instructorEmail === 'string' ? data.instructorEmail.trim() : '',
        source: 'assignment',
      });
    }
  } catch (err) {
    console.warn('Could not scan instructorAssignments for directory:', err);
  }

  // 2. Read users with role INSTRUCTOR/docente and assignedCourses[]
  try {
    if (isSuperAdmin) {
      const uSnap = await getDocs(query(collection(db, 'users'), limit(300)));
      for (const d of uSnap.docs) {
        const data = d.data();
        const role = String(data.role ?? '');
        const status = String(data.status ?? '');
        if ((role !== 'INSTRUCTOR' && role !== 'docente') || status !== 'active') continue;
        if (!Array.isArray(data.assignedCourses)) continue;
        for (const rawCid of data.assignedCourses) {
          if (typeof rawCid !== 'string' || !rawCid.trim()) continue;
          addInstructor(rawCid.trim(), {
            uid: d.id,
            name: String(data.displayName || 'Docente AULEVORA').trim(),
            email: typeof data.email === 'string' ? data.email.trim() : '',
            source: 'profile',
          });
        }
      }
    } else {
      const selfSnap = await getDoc(doc(db, 'users', uid));
      if (selfSnap.exists()) {
        const data = selfSnap.data();
        if (Array.isArray(data.assignedCourses)) {
          for (const rawCid of data.assignedCourses) {
            if (typeof rawCid !== 'string' || !rawCid.trim()) continue;
            addInstructor(rawCid.trim(), {
              uid,
              name: String(data.displayName || 'Docente AULEVORA').trim(),
              email: typeof data.email === 'string' ? data.email.trim() : '',
              source: 'profile',
            });
          }
        }
      }
    }
  } catch (err) {
    console.warn('Could not scan users.assignedCourses for directory:', err);
  }

  const targetCourses = isSuperAdmin
    ? COURSES
    : COURSES.filter((c) => mapByCourse.has(c.id));

  return targetCourses.map((c) => ({
    courseId: c.id,
    courseCode: c.code,
    courseTitle: c.title,
    instructors: Array.from(mapByCourse.get(c.id)?.values() ?? []),
  }));
}

// =========================================================================
// 2. COURSE ANNOUNCEMENTS & DIRECT FIRESTORE ATTACHMENTS (PDF / PHOTOS)
// =========================================================================

const ALLOWED_UPLOAD_MIMES: Record<string, { ext: string; type: 'pdf' | 'image' }> = {
  'application/pdf': { ext: 'pdf', type: 'pdf' },
  'image/jpeg': { ext: 'jpg', type: 'image' },
  'image/png': { ext: 'png', type: 'image' },
  'image/webp': { ext: 'webp', type: 'image' },
};

const MAX_PDF_BYTES = 700 * 1024; // 700 KB (fits safely inside Firestore 1 MiB doc limit in base64)

function fileToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result ?? '');
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error('No se pudo leer el archivo seleccionado.'));
    reader.readAsDataURL(blob);
  });
}

async function compressImageForFirestore(file: File): Promise<{ blob: Blob; mimeType: string }> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('No se pudo procesar la imagen.'));
      el.src = objectUrl;
    });
    const maxDim = 1280;
    const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('No se pudo inicializar el compresor de imagen.');
    ctx.drawImage(img, 0, 0, width, height);

    let quality = 0.82;
    let blob: Blob | null = null;
    while (quality >= 0.45) {
      blob = await new Promise<Blob | null>((res) =>
        canvas.toBlob((b) => res(b), 'image/jpeg', quality)
      );
      if (blob && blob.size <= 680 * 1024) break;
      quality -= 0.12;
    }
    if (!blob || blob.size > 700 * 1024) {
      throw new Error('La imagen es demasiado grande incluso comprimida. Intenta con una foto más ligera.');
    }
    return { blob, mimeType: 'image/jpeg' };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function uploadCourseMaterialFile(
  courseId: string,
  uploaderUid: string,
  file: File
): Promise<{ attachmentId: string; url: string; name: string; type: 'pdf' | 'image' }> {
  const mimeRule = ALLOWED_UPLOAD_MIMES[file.type];
  if (!mimeRule) {
    throw new Error('Formato no permitido. Sube únicamente guías PDF o fotos (JPG, PNG, WEBP).');
  }

  let payloadBlob: Blob = file;
  let finalMime = file.type;

  if (mimeRule.type === 'image') {
    const compressed = await compressImageForFirestore(file);
    payloadBlob = compressed.blob;
    finalMime = compressed.mimeType;
  } else if (file.size > MAX_PDF_BYTES) {
    throw new Error(
      'Los PDF subidos directo deben pesar máximo 700 KB. Para PDFs más pesados, pégalo en el campo "Enlace externo" (Google Drive, Canva, etc.).'
    );
  }

  const dataBase64 = await fileToBase64(payloadBlob);
  if (dataBase64.length > 960000) {
    throw new Error('El archivo excede el tamaño máximo permitido (700 KB).');
  }

  const ref = await addDoc(collection(db, 'courseAttachments'), {
    courseId,
    uploaderUid,
    fileName: file.name.slice(0, 160),
    mimeType: finalMime,
    attachmentType: mimeRule.type,
    dataBase64,
    sizeBytes: Math.round(payloadBlob.size),
    createdAt: serverTimestamp(),
  });

  return {
    attachmentId: ref.id,
    url: '',
    name: file.name.slice(0, 160),
    type: mimeRule.type,
  };
}

const ATTACHMENT_CACHE = new Map<string, { blobUrl: string; mimeType: string; fileName: string }>();

export async function resolveCourseAttachmentUrl(
  attachmentId: string
): Promise<{ blobUrl: string; mimeType: string; fileName: string } | null> {
  if (!attachmentId) return null;
  const cached = ATTACHMENT_CACHE.get(attachmentId);
  if (cached) return cached;
  try {
    const snap = await getDoc(doc(db, 'courseAttachments', attachmentId));
    if (!snap.exists()) return null;
    const data = snap.data();
    const b64 = String(data.dataBase64 ?? '');
    const mimeType = String(data.mimeType ?? 'application/octet-stream');
    const fileName = String(data.fileName ?? 'archivo');
    if (!b64) return null;
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const blob = new Blob([bytes], { type: mimeType });
    const blobUrl = URL.createObjectURL(blob);
    const entry = { blobUrl, mimeType, fileName };
    ATTACHMENT_CACHE.set(attachmentId, entry);
    return entry;
  } catch (err) {
    console.warn('resolveCourseAttachmentUrl warning:', err);
    return null;
  }
}

export async function listCourseAnnouncements(
  courseId: string
): Promise<CourseAnnouncementRecord[]> {
  if (!courseId) return [];
  try {
    const q = query(
      collection(db, 'courseAnnouncements'),
      where('courseId', '==', courseId),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        const rawAttType = String(data.attachmentType ?? '');
        const attachmentType: CourseMaterialAttachmentType =
          rawAttType === 'pdf' || rawAttType === 'image' ? rawAttType : '';
        return {
          id: d.id,
          courseId: String(data.courseId ?? courseId),
          title: String(data.title ?? ''),
          message: String(data.message ?? ''),
          resourceUrl: typeof data.resourceUrl === 'string' ? data.resourceUrl : '',
          attachmentId: typeof data.attachmentId === 'string' ? data.attachmentId : '',
          attachmentUrl: typeof data.attachmentUrl === 'string' ? data.attachmentUrl : '',
          attachmentName: typeof data.attachmentName === 'string' ? data.attachmentName : '',
          attachmentType,
          pinned: Boolean(data.pinned),
          authorUid: String(data.authorUid ?? ''),
          authorName: String(data.authorName ?? 'Docente AULEVORA'),
          createdAt: toDate(data.createdAt),
          updatedAt: toDate(data.updatedAt),
        };
      })
      .sort((a, b) => {
        if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
        return (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0);
      });
  } catch (err) {
    console.warn('listCourseAnnouncements warning:', err);
    return [];
  }
}

export async function createCourseAnnouncement(input: {
  courseId: string;
  title: string;
  message: string;
  resourceUrl?: string;
  attachmentId?: string;
  attachmentUrl?: string;
  attachmentName?: string;
  attachmentType?: CourseMaterialAttachmentType;
  pinned: boolean;
  authorUid: string;
  authorName: string;
}): Promise<string> {
  const cleanTitle = input.title.trim();
  const cleanMsg = input.message.trim();
  if (cleanTitle.length < 3) throw new Error('El título del aviso debe tener al menos 3 caracteres.');
  if (cleanMsg.length < 5) throw new Error('El mensaje del aviso debe tener al menos 5 caracteres.');
  const safeUrl = sanitizeOptionalHttps(input.resourceUrl);
  const safeAttId = (input.attachmentId ?? '').trim().slice(0, 128);
  const safeAttUrl = sanitizeOptionalHttps(input.attachmentUrl);
  const hasAttachment = Boolean(safeAttId || safeAttUrl);
  const safeAttType: CourseMaterialAttachmentType =
    hasAttachment && (input.attachmentType === 'pdf' || input.attachmentType === 'image')
      ? input.attachmentType
      : '';
  const safeAttName = hasAttachment
    ? (input.attachmentName ?? 'Archivo adjunto').trim().slice(0, 160)
    : '';

  const ref = await addDoc(collection(db, 'courseAnnouncements'), {
    courseId: input.courseId,
    title: cleanTitle.slice(0, 140),
    message: cleanMsg.slice(0, 1500),
    resourceUrl: safeUrl,
    attachmentId: safeAttId,
    attachmentUrl: safeAttUrl,
    attachmentName: safeAttName,
    attachmentType: safeAttType,
    pinned: Boolean(input.pinned),
    authorUid: input.authorUid,
    authorName: (input.authorName || 'Docente AULEVORA').trim().slice(0, 120),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function toggleAnnouncementPin(
  announcementId: string,
  nextPinned: boolean
): Promise<void> {
  await updateDoc(doc(db, 'courseAnnouncements', announcementId), {
    pinned: Boolean(nextPinned),
    updatedAt: serverTimestamp(),
  });
}

export async function deleteCourseAnnouncement(announcementId: string): Promise<void> {
  await deleteDoc(doc(db, 'courseAnnouncements', announcementId));
}

// =========================================================================
// 3. OPTIONAL LIVE SESSIONS (liveSessions)
// =========================================================================

export async function listOptionalLiveSessions(
  courseId: string
): Promise<OptionalLiveSessionRecord[]> {
  if (!courseId) return [];
  try {
    const q = query(
      collection(db, 'liveSessions'),
      where('courseId', '==', courseId),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        const rawStatus = String(data.status ?? 'programada');
        const status: OptionalLiveSessionStatus =
          rawStatus === 'en_vivo' || rawStatus === 'finalizada' ? rawStatus : 'programada';
        return {
          id: d.id,
          courseId: String(data.courseId ?? courseId),
          title: String(data.title ?? ''),
          description: String(data.description ?? ''),
          scheduledDate: String(data.scheduledDate ?? ''),
          startTime: String(data.startTime ?? ''),
          meetingUrl: typeof data.meetingUrl === 'string' ? data.meetingUrl : '',
          status,
          recordingUrl: typeof data.recordingUrl === 'string' ? data.recordingUrl : '',
          instructorUid: String(data.instructorUid ?? ''),
          instructorName: String(data.instructorName ?? 'Docente AULEVORA'),
          createdAt: toDate(data.createdAt),
          updatedAt: toDate(data.updatedAt),
        };
      })
      .sort((a, b) => {
        const order = { en_vivo: 0, programada: 1, finalizada: 2 };
        if (order[a.status] !== order[b.status]) return order[a.status] - order[b.status];
        const da = `${a.scheduledDate}T${a.startTime}`;
        const dbStr = `${b.scheduledDate}T${b.startTime}`;
        return a.status === 'finalizada'
          ? dbStr.localeCompare(da)
          : da.localeCompare(dbStr);
      });
  } catch (err) {
    console.warn('listOptionalLiveSessions warning:', err);
    return [];
  }
}

export async function createOptionalLiveSession(input: {
  courseId: string;
  title: string;
  description: string;
  scheduledDate: string;
  startTime: string;
  meetingUrl: string;
  status: OptionalLiveSessionStatus;
  recordingUrl?: string;
  instructorUid: string;
  instructorName: string;
}): Promise<string> {
  const cleanTitle = input.title.trim();
  const cleanDesc = input.description.trim();
  if (cleanTitle.length < 3) throw new Error('El título de la clase debe tener al menos 3 caracteres.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.scheduledDate.trim())) {
    throw new Error('Selecciona una fecha válida (AAAA-MM-DD).');
  }
  if (!/^\d{2}:\d{2}$/.test(input.startTime.trim())) {
    throw new Error('Selecciona una hora válida (HH:MM).');
  }
  const safeMeetingUrl = sanitizeOptionalHttps(input.meetingUrl);
  if (!safeMeetingUrl) {
    throw new Error('Ingresa el enlace HTTPS de transmisión (Google Meet, Zoom o YouTube Live).');
  }
  const safeRecordingUrl = sanitizeOptionalHttps(input.recordingUrl);

  const ref = await addDoc(collection(db, 'liveSessions'), {
    courseId: input.courseId,
    title: cleanTitle.slice(0, 140),
    description: cleanDesc.slice(0, 600),
    scheduledDate: input.scheduledDate.trim(),
    startTime: input.startTime.trim(),
    meetingUrl: safeMeetingUrl,
    status: input.status,
    recordingUrl: safeRecordingUrl,
    instructorUid: input.instructorUid,
    instructorName: (input.instructorName || 'Docente AULEVORA').trim().slice(0, 120),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateOptionalLiveSession(
  sessionId: string,
  input: {
    title: string;
    description: string;
    scheduledDate: string;
    startTime: string;
    meetingUrl: string;
    status: OptionalLiveSessionStatus;
    recordingUrl?: string;
  }
): Promise<void> {
  const cleanTitle = input.title.trim();
  if (cleanTitle.length < 3) throw new Error('El título de la clase debe tener al menos 3 caracteres.');
  const safeMeetingUrl = sanitizeOptionalHttps(input.meetingUrl);
  if (!safeMeetingUrl) {
    throw new Error('El enlace de transmisión debe iniciar con https://');
  }
  const safeRecordingUrl = sanitizeOptionalHttps(input.recordingUrl);

  await updateDoc(doc(db, 'liveSessions', sessionId), {
    title: cleanTitle.slice(0, 140),
    description: input.description.trim().slice(0, 600),
    scheduledDate: input.scheduledDate.trim(),
    startTime: input.startTime.trim(),
    meetingUrl: safeMeetingUrl,
    status: input.status,
    recordingUrl: safeRecordingUrl,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteOptionalLiveSession(sessionId: string): Promise<void> {
  await deleteDoc(doc(db, 'liveSessions', sessionId));
}

// =========================================================================
// 4. HUMAN STUDENT FEEDBACK (studentFeedback)
// =========================================================================

export function buildStudentFeedbackDocId(courseId: string, studentUid: string): string {
  return `${courseId}_${studentUid}`;
}

export async function getStudentCourseFeedback(
  courseId: string,
  studentUid: string
): Promise<StudentFeedbackRecord | null> {
  if (!courseId || !studentUid) return null;
  try {
    const ref = doc(db, 'studentFeedback', buildStudentFeedbackDocId(courseId, studentUid));
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      id: snap.id,
      courseId: String(data.courseId ?? courseId),
      studentUid: String(data.studentUid ?? studentUid),
      studentName: String(data.studentName ?? ''),
      message: String(data.message ?? ''),
      instructorUid: String(data.instructorUid ?? ''),
      instructorName: String(data.instructorName ?? 'Tu docente AULEVORA'),
      createdAt: toDate(data.createdAt),
      updatedAt: toDate(data.updatedAt),
    };
  } catch (err) {
    console.warn('getStudentCourseFeedback warning:', err);
    return null;
  }
}

export async function listCourseStudentFeedback(
  courseId: string
): Promise<StudentFeedbackRecord[]> {
  if (!courseId) return [];
  try {
    const q = query(
      collection(db, 'studentFeedback'),
      where('courseId', '==', courseId),
      limit(200)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        courseId: String(data.courseId ?? courseId),
        studentUid: String(data.studentUid ?? ''),
        studentName: String(data.studentName ?? ''),
        message: String(data.message ?? ''),
        instructorUid: String(data.instructorUid ?? ''),
        instructorName: String(data.instructorName ?? 'Docente AULEVORA'),
        createdAt: toDate(data.createdAt),
        updatedAt: toDate(data.updatedAt),
      };
    });
  } catch (err) {
    console.warn('listCourseStudentFeedback warning:', err);
    return [];
  }
}

export async function saveStudentFeedback(input: {
  courseId: string;
  studentUid: string;
  studentName: string;
  message: string;
  instructorUid: string;
  instructorName: string;
}): Promise<void> {
  const cleanMessage = input.message.trim();
  if (cleanMessage.length < 3) {
    throw new Error('Escribe una nota de seguimiento de al menos 3 caracteres.');
  }
  const docId = buildStudentFeedbackDocId(input.courseId, input.studentUid);
  const ref = doc(db, 'studentFeedback', docId);
  const existing = await getDoc(ref).catch(() => null);

  if (existing?.exists()) {
    await updateDoc(ref, {
      message: cleanMessage.slice(0, 1200),
      instructorUid: input.instructorUid,
      instructorName: (input.instructorName || 'Docente AULEVORA').trim().slice(0, 120),
      updatedAt: serverTimestamp(),
    });
  } else {
    await setDoc(
      ref,
      {
        courseId: input.courseId,
        studentUid: input.studentUid,
        studentName: (input.studentName || 'Estudiante').trim().slice(0, 120),
        message: cleanMessage.slice(0, 1200),
        instructorUid: input.instructorUid,
        instructorName: (input.instructorName || 'Docente AULEVORA').trim().slice(0, 120),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  }
}

// =========================================================================
// 5. ENROLLED STUDENTS + PROGRESS MERGE FOR DOCENTE TRACKING
// =========================================================================

export async function listCourseStudentsWithProgress(
  courseId: string
): Promise<StudentTrackingRow[]> {
  if (!courseId) return [];
  const bridge = getBridgeByCatalogCourseId(courseId);
  const courseCode = bridge?.collectionCode ?? null;

  const [authSnap, feedbackList] = await Promise.all([
    getDocs(query(collection(db, 'courses', courseId, 'authorizations'), limit(200))).catch(
      () => null
    ),
    listCourseStudentFeedback(courseId),
  ]);

  const feedbackByUid = new Map<string, StudentFeedbackRecord>();
  for (const fb of feedbackList) {
    feedbackByUid.set(fb.studentUid, fb);
  }

  if (!authSnap) return [];

  const activeStudents = authSnap.docs
    .map((d) => ({ uid: d.id, data: d.data() }))
    .filter((item) => item.data.status === 'active');

  const rows = await Promise.all(
    activeStudents.map(async ({ uid, data }) => {
      let progressPercent = 0;
      let completedModulesCount = 0;
      let finalScorePercent: number | null = null;
      let lastActivityAt: Date | null = toDate(data.updatedAt) ?? toDate(data.createdAt);
      let studentEmail = typeof data.studentEmail === 'string' ? data.studentEmail : '';

      if (courseCode) {
        try {
          const progSnap = await getDoc(doc(db, 'users', uid, 'courseProgress', courseCode));
          if (progSnap.exists()) {
            const p = progSnap.data();
            const rawPct = Number(p.progressPercent ?? 0);
            progressPercent = Number.isFinite(rawPct) ? Math.min(100, Math.max(0, Math.round(rawPct))) : 0;
            if (Array.isArray(p.completedModules)) {
              completedModulesCount = p.completedModules.length;
            }
            if (p.quizScores && typeof p.quizScores === 'object') {
              const exam = (p.quizScores as Record<string, { scorePercent?: number }>).EXAMEN_FINAL;
              if (exam && typeof exam.scorePercent === 'number') {
                finalScorePercent = Math.round(exam.scorePercent);
              }
            }
            const progDate = toDate(p.updatedAt);
            if (progDate) lastActivityAt = progDate;
          }
        } catch {
          // Non-blocking if progress doc doesn't exist yet
        }
      }

      if (!studentEmail) {
        try {
          const userSnap = await getDoc(doc(db, 'users', uid));
          if (userSnap.exists() && typeof userSnap.data().email === 'string') {
            studentEmail = userSnap.data().email;
          }
        } catch {
          // Optional email lookup
        }
      }

      return {
        studentUid: uid,
        studentName: String(data.studentName ?? 'Estudiante AULEVORA'),
        studentEmail,
        progressPercent,
        completedModulesCount,
        finalScorePercent,
        lastActivityAt,
        feedback: feedbackByUid.get(uid) ?? null,
      };
    })
  );

  return rows.sort((a, b) => b.progressPercent - a.progressPercent);
}

// =========================================================================
// 6. UNIFIED MERGE HELPERS FOR TABLÓN (CollectionPage & CampusPage)
// =========================================================================

export function mergeAnnouncementsWithFacultyResources(
  announcements: CourseAnnouncementRecord[],
  legacyResources: FacultyResourceRecord[]
): FacultyResourceRecord[] {
  const fromDocente: FacultyResourceRecord[] = announcements.map((ann) => ({
    id: `docente-ann-${ann.id}`,
    courseId: ann.courseId,
    courseTitle: COURSES.find((c) => c.id === ann.courseId)?.title ?? ann.courseId,
    title: ann.title,
    summary: ann.message,
    resourceType: ann.attachmentType === 'pdf' ? 'Guía de sesión' : 'Aviso académico',
    resourceUrl: ann.attachmentUrl || ann.resourceUrl || undefined,
    instructorUid: ann.authorUid,
    instructorName: ann.authorName || 'Docente AULEVORA',
    createdAt: ann.createdAt ?? undefined,
  }));

  const seen = new Set<string>();
  const merged: FacultyResourceRecord[] = [];
  for (const item of [...fromDocente, ...legacyResources]) {
    const key = `${item.resourceType}::${item.title.trim().toLowerCase()}::${item.summary.trim().toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    merged.push(item);
  }
  return merged.sort(
    (a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0)
  );
}

export function mergeOptionalWithCourseLiveSessions(
  optionalSessions: OptionalLiveSessionRecord[],
  legacySessions: CourseLiveSessionRecord[]
): CourseLiveSessionRecord[] {
  const fromDocente: CourseLiveSessionRecord[] = optionalSessions.map((s) => ({
    id: `docente-live-${s.id}`,
    courseId: s.courseId,
    courseTitle: COURSES.find((c) => c.id === s.courseId)?.title ?? s.courseId,
    title: s.title,
    sessionType: 'Sesión LIVE',
    scheduledDate: s.scheduledDate,
    startTime: s.startTime,
    durationMinutes: 60,
    meetingUrl:
      s.status === 'finalizada' && s.recordingUrl ? s.recordingUrl : s.meetingUrl,
    notes: s.description || 'Sesión 100% opcional · No afecta tu avance a tu ritmo.',
    status:
      s.status === 'en_vivo'
        ? 'live'
        : s.status === 'finalizada'
        ? 'completed'
        : 'scheduled',
    instructorUid: s.instructorUid,
    instructorName: s.instructorName || 'Docente AULEVORA',
    createdAt: s.createdAt,
    updatedAt: s.updatedAt,
  }));

  const seen = new Set<string>();
  const merged: CourseLiveSessionRecord[] = [];
  for (const item of [...fromDocente, ...legacySessions]) {
    const key = `${item.title.trim().toLowerCase()}::${item.scheduledDate}::${item.startTime}`;
    if (seen.has(key)) continue;
    seen.add(key);
    merged.push(item);
  }
  return merged;
}
