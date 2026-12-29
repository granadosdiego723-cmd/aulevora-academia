import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  Timestamp,
  where,
} from 'firebase/firestore';
import {
  DEFAULT_LEGAL_DOCUMENTS,
  DEFAULT_LEGAL_ENTITY_CONFIG,
} from '../data/legalCatalog';
import { auth, db, handleFirestoreError, OperationType } from './firebase';
import type {
  AgeDeclaration,
  ConsentContext,
  LegalConsentRecord,
  LegalDocCategory,
  LegalDocSlug,
  LegalDocStatus,
  LegalDocumentRecord,
  LegalDocumentVersionRecord,
  LegalEntityConfigRecord,
  PrivacyRequestRecord,
  PrivacyRequestStatus,
  PrivacyRequestType,
  TechProviderConnectionStatus,
} from '../types/academy';

function toDate(val: unknown): Date | null {
  if (val instanceof Timestamp) {
    return val.toDate();
  }
  return null;
}

async function getBearerHeaders(): Promise<Record<string, string>> {
  const currentUser = auth.currentUser;
  if (!currentUser) {
    throw new Error('Debes iniciar sesión con Google para realizar esta operación.');
  }
  const token = await currentUser.getIdToken();
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

async function parseJsonResponse<T>(res: Response): Promise<T> {
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || `Error del servidor (${res.status}).`);
  }
  return data;
}

// =========================================================================
// PUBLIC / SHARED FIRESTORE QUERIES (Non-PII Legal Docs & Entity Config)
// =========================================================================

export async function listMergedLegalDocuments(
  includeDrafts = false
): Promise<LegalDocumentRecord[]> {
  const path = 'legalDocuments';
  try {
    const q = includeDrafts
      ? query(collection(db, path), limit(30))
      : query(collection(db, path), where('status', '==', 'published'), limit(30));
    const snap = await getDocs(q);
    const storedMap = new Map<string, LegalDocumentRecord>();

    for (const d of snap.docs) {
      const data = d.data();
      const slug = String(data.slug ?? d.id) as LegalDocSlug;
      const fallback = DEFAULT_LEGAL_DOCUMENTS.find((item) => item.slug === slug);
      if (!fallback) continue;
      storedMap.set(slug, {
        slug,
        orderIndex: Number(data.orderIndex ?? fallback.orderIndex),
        title: String(data.title ?? fallback.title),
        shortTitle: String(data.shortTitle ?? fallback.shortTitle),
        category: (data.category as LegalDocCategory) || fallback.category,
        status:
          data.status === 'published' || data.status === 'in_review'
            ? (data.status as LegalDocStatus)
            : 'draft',
        currentVersion: String(data.currentVersion ?? fallback.currentVersion),
        summary: String(data.summary ?? fallback.summary),
        content: String(data.content ?? fallback.content),
        changeSummary: String(data.changeSummary ?? fallback.changeSummary),
        requiresLegalReview: data.requiresLegalReview !== false,
        updatedBy: String(data.updatedBy ?? fallback.updatedBy),
        publishedBy: typeof data.publishedBy === 'string' ? data.publishedBy : undefined,
        createdAt: toDate(data.createdAt),
        updatedAt: toDate(data.updatedAt),
        publishedAt: toDate(data.publishedAt),
        isPersistedInFirestore: true,
      });
    }

    return DEFAULT_LEGAL_DOCUMENTS.map(
      (base) => storedMap.get(base.slug) || { ...base, isPersistedInFirestore: false }
    ).sort((a, b) => a.orderIndex - b.orderIndex);
  } catch {
    return DEFAULT_LEGAL_DOCUMENTS.map((base) => ({ ...base, isPersistedInFirestore: false }));
  }
}

export async function getLegalEntityConfig(): Promise<LegalEntityConfigRecord> {
  try {
    const snap = await getDoc(doc(db, 'legalSettings', 'entityConfig'));
    if (!snap.exists()) {
      return DEFAULT_LEGAL_ENTITY_CONFIG;
    }
    const data = snap.data();
    return {
      id: snap.id,
      entityName: String(data.entityName ?? ''),
      commercialName: String(data.commercialName ?? 'AULEVORA — Academia Digital'),
      rfc: String(data.rfc ?? ''),
      address: String(data.address ?? ''),
      privacyEmail: String(data.privacyEmail ?? ''),
      supportEmail: String(data.supportEmail ?? ''),
      phone: String(data.phone ?? ''),
      websiteUrl: String(data.websiteUrl ?? ''),
      dataOfficerName: String(data.dataOfficerName ?? ''),
      jurisdiction: String(data.jurisdiction ?? ''),
      emailProviderStatus:
        data.emailProviderStatus === 'connected' ? 'connected' : 'not_connected',
      emailProviderName: String(data.emailProviderName ?? ''),
      paymentGatewayStatus:
        data.paymentGatewayStatus === 'connected' ? 'connected' : 'not_connected',
      paymentGatewayName: String(data.paymentGatewayName ?? ''),
      analyticsStatus: data.analyticsStatus === 'connected' ? 'connected' : 'not_connected',
      analyticsName: String(data.analyticsName ?? ''),
      hostingNotes: String(data.hostingNotes ?? DEFAULT_LEGAL_ENTITY_CONFIG.hostingNotes),
      updatedBy: String(data.updatedBy ?? DEFAULT_LEGAL_ENTITY_CONFIG.updatedBy),
      updatedAt: toDate(data.updatedAt),
    };
  } catch {
    return DEFAULT_LEGAL_ENTITY_CONFIG;
  }
}

// =========================================================================
// USER ISOLATED QUERIES (ARCO Privacy Requests & Legal Consents)
// =========================================================================

export async function createPrivacyRequest(input: {
  fullName: string;
  email: string;
  requestType: PrivacyRequestType;
  details: string;
}): Promise<{ id: string }> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('Debes iniciar sesión con Google para registrar tu solicitud ARCO.');
  }
  const path = 'privacyRequests';
  try {
    const docRef = await addDoc(collection(db, path), {
      userId: user.uid,
      fullName: input.fullName.trim().slice(0, 120),
      email: input.email.trim().slice(0, 160),
      requestType: input.requestType,
      details: input.details.trim().slice(0, 1500),
      status: 'recibida',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { id: docRef.id };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

function mapPrivacyRequest(id: string, data: Record<string, unknown>): PrivacyRequestRecord {
  return {
    id,
    userId: String(data.userId ?? ''),
    fullName: String(data.fullName ?? ''),
    email: String(data.email ?? ''),
    requestType: data.requestType as PrivacyRequestType,
    details: String(data.details ?? ''),
    status: (data.status as PrivacyRequestStatus) || 'recibida',
    responseNote: typeof data.responseNote === 'string' ? data.responseNote : undefined,
    handledBy: typeof data.handledBy === 'string' ? data.handledBy : undefined,
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  };
}

export async function listUserPrivacyRequests(userId: string): Promise<PrivacyRequestRecord[]> {
  const path = 'privacyRequests';
  try {
    const q = query(collection(db, path), where('userId', '==', userId), limit(30));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapPrivacyRequest(d.id, d.data()))
      .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function recordLegalConsentApi(payload: {
  context: ConsentContext;
  termsAccepted: boolean;
  termsVersion: string;
  privacyNoticeAcknowledged: boolean;
  privacyVersion: string;
  educationContractAccepted: boolean;
  educationContractVersion: string;
  marketingOptIn: boolean;
  ageDeclaration: AgeDeclaration;
  guardianName?: string;
  guardianEmail?: string;
  guardianAuthorized?: boolean;
}): Promise<{ ok: true; consentId: string; recordedAt: string; marketingOptIn: boolean }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/legal/consents', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

// =========================================================================
// SUPER_ADMIN EXCLUSIVE LEGAL GOVERNANCE QUERIES & API CALLS
// =========================================================================

export async function listDocumentVersions(
  slug: LegalDocSlug
): Promise<LegalDocumentVersionRecord[]> {
  const path = `legalDocuments/${slug}/versions`;
  try {
    const snap = await getDocs(query(collection(db, 'legalDocuments', slug, 'versions'), limit(60)));
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          docSlug: slug,
          version: String(data.version ?? ''),
          status: (data.status as LegalDocStatus) || 'draft',
          title: String(data.title ?? ''),
          content: String(data.content ?? ''),
          changeSummary: String(data.changeSummary ?? ''),
          authorUid: String(data.authorUid ?? ''),
          authorEmail: String(data.authorEmail ?? ''),
          createdAt: toDate(data.createdAt),
        };
      })
      .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listAllPrivacyRequests(): Promise<PrivacyRequestRecord[]> {
  const path = 'privacyRequests';
  try {
    const snap = await getDocs(query(collection(db, path), limit(150)));
    return snap.docs
      .map((d) => mapPrivacyRequest(d.id, d.data()))
      .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listAllLegalConsents(): Promise<LegalConsentRecord[]> {
  const path = 'legalConsents';
  try {
    const snap = await getDocs(query(collection(db, path), limit(200)));
    return snap.docs
      .map((d): LegalConsentRecord => {
        const data = d.data();
        const ageDeclaration: AgeDeclaration =
          data.ageDeclaration === 'minor_with_guardian'
            ? 'minor_with_guardian'
            : 'adult_18_plus';
        return {
          id: d.id,
          userId: String(data.userId ?? ''),
          userEmail: String(data.userEmail ?? ''),
          context: (data.context as ConsentContext) || 'enrollment',
          termsAccepted: data.termsAccepted === true,
          termsVersion: String(data.termsVersion ?? ''),
          privacyNoticeAcknowledged: data.privacyNoticeAcknowledged === true,
          privacyVersion: String(data.privacyVersion ?? ''),
          educationContractAccepted: data.educationContractAccepted === true,
          educationContractVersion: String(data.educationContractVersion ?? ''),
          marketingOptIn: data.marketingOptIn === true,
          ageDeclaration,
          guardianName: typeof data.guardianName === 'string' ? data.guardianName : undefined,
          guardianEmail: typeof data.guardianEmail === 'string' ? data.guardianEmail : undefined,
          createdAt: toDate(data.createdAt),
        };
      })
      .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveLegalDraftApi(payload: {
  slug: LegalDocSlug;
  title: string;
  summary: string;
  content: string;
  version: string;
  status: 'draft' | 'in_review';
  changeSummary: string;
}): Promise<{ ok: true; slug: LegalDocSlug; version: string; status: string; versionId: string }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/control/legal/documents', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

export async function publishLegalDocumentApi(
  slug: LegalDocSlug,
  payload: {
    title: string;
    summary: string;
    content: string;
    version: string;
    changeSummary: string;
    legalReviewConfirmed: boolean;
  }
): Promise<{ ok: true; slug: LegalDocSlug; version: string; status: 'published'; versionId: string }> {
  const headers = await getBearerHeaders();
  const res = await fetch(`/api/control/legal/documents/${encodeURIComponent(slug)}/publish`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

export async function saveLegalEntityConfigApi(payload: {
  entityName: string;
  commercialName: string;
  rfc: string;
  address: string;
  privacyEmail: string;
  supportEmail: string;
  phone: string;
  websiteUrl: string;
  dataOfficerName: string;
  jurisdiction: string;
  emailProviderStatus: TechProviderConnectionStatus;
  emailProviderName: string;
  paymentGatewayStatus: TechProviderConnectionStatus;
  paymentGatewayName: string;
  analyticsStatus: TechProviderConnectionStatus;
  analyticsName: string;
  hostingNotes: string;
}): Promise<{ ok: true }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/control/legal/entity', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}

export async function updatePrivacyRequestApi(
  requestId: string,
  payload: {
    status: PrivacyRequestStatus;
    responseNote: string;
  }
): Promise<{ ok: true; requestId: string; status: PrivacyRequestStatus }> {
  const headers = await getBearerHeaders();
  const res = await fetch(`/api/control/legal/privacy-requests/${encodeURIComponent(requestId)}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJsonResponse(res);
}
