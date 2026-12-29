import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  Timestamp,
  where,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from './firebase';
import type {
  PaymentLinkRecord,
  PaymentLinkStatus,
  SalesAccessStatus,
  SalesPaymentMethod,
  SalesPaymentStatus,
  SalesRequestRecord,
  TransferInstructionsRecord,
} from '../types/academy';

function toDate(val: unknown): Date | null {
  if (val instanceof Timestamp) return val.toDate();
  return null;
}

function toNum(val: unknown, fallback = 0): number {
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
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

async function parseJson<T>(res: Response): Promise<T> {
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || `Error del servidor (${res.status}).`);
  }
  return data;
}

// =========================================================================
// FIRESTORE READS (SUPER_ADMIN)
// =========================================================================

export async function listPaymentLinks(): Promise<PaymentLinkRecord[]> {
  const path = 'paymentLinks';
  try {
    const snap = await getDocs(query(collection(db, path), limit(100)));
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          providerName: String(data.providerName ?? ''),
          paymentUrl: String(data.paymentUrl ?? ''),
          courseId: String(data.courseId ?? ''),
          courseCode: String(data.courseCode ?? ''),
          courseTitle: String(data.courseTitle ?? ''),
          priceMxn: toNum(data.priceMxn, 250),
          acceptedMethods: String(data.acceptedMethods ?? ''),
          status: (data.status === 'paused' ? 'paused' : 'active') as PaymentLinkStatus,
          notes: String(data.notes ?? ''),
          updatedBy: String(data.updatedBy ?? ''),
          createdAt: toDate(data.createdAt),
          updatedAt: toDate(data.updatedAt),
        };
      })
      .sort((a, b) => (b.updatedAt?.getTime() ?? 0) - (a.updatedAt?.getTime() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function getTransferInstructions(): Promise<TransferInstructionsRecord | null> {
  const path = 'paymentSettings/transferInstructions';
  try {
    const snap = await getDoc(doc(db, 'paymentSettings', 'transferInstructions'));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      enabled: Boolean(data.enabled),
      beneficiaryLabel: String(data.beneficiaryLabel ?? ''),
      bankName: String(data.bankName ?? ''),
      clabeOrAccount: String(data.clabeOrAccount ?? ''),
      contactChannel: String(data.contactChannel ?? ''),
      instructions: String(data.instructions ?? ''),
      updatedBy: String(data.updatedBy ?? ''),
      updatedAt: toDate(data.updatedAt),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

function mapSalesRequestDoc(id: string, data: Record<string, unknown>): SalesRequestRecord {
  return {
    id,
    studentName: String(data.studentName ?? ''),
    studentEmail: String(data.studentEmail ?? ''),
    linkedStudentUid:
      typeof data.linkedStudentUid === 'string' && data.linkedStudentUid
        ? data.linkedStudentUid
        : undefined,
    courseId: String(data.courseId ?? ''),
    courseCode: String(data.courseCode ?? ''),
    courseTitle: String(data.courseTitle ?? ''),
    agreedPriceMxn: toNum(data.agreedPriceMxn, 250),
    currency: 'MXN' as const,
    paymentMethod: (data.paymentMethod as SalesPaymentMethod) || 'Tarjeta (enlace externo)',
    paymentReference: String(data.paymentReference ?? ''),
    paymentStatus: (data.paymentStatus as SalesPaymentStatus) || 'pending',
    accessStatus: (data.accessStatus as SalesAccessStatus) || 'solicitud_recibida',
    exemptionAuthorized: Boolean(data.exemptionAuthorized),
    notes: String(data.notes ?? ''),
    createdBy: String(data.createdBy ?? ''),
    reviewedBy: typeof data.reviewedBy === 'string' ? data.reviewedBy : undefined,
    reviewedAt: toDate(data.reviewedAt),
    grantedBy: typeof data.grantedBy === 'string' ? data.grantedBy : undefined,
    grantedAt: toDate(data.grantedAt),
    revokedBy: typeof data.revokedBy === 'string' ? data.revokedBy : undefined,
    revokedAt: toDate(data.revokedAt),
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  };
}

export async function listSalesRequests(): Promise<SalesRequestRecord[]> {
  const path = 'salesRequests';
  try {
    const snap = await getDocs(query(collection(db, path), limit(300)));
    return snap.docs
      .map((d) => mapSalesRequestDoc(d.id, d.data() as Record<string, unknown>))
      .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listUserSalesRequests(uid: string): Promise<SalesRequestRecord[]> {
  const path = 'salesRequests';
  try {
    const snap = await getDocs(
      query(collection(db, path), where('linkedStudentUid', '==', uid), limit(100))
    );
    return snap.docs
      .map((d) => mapSalesRequestDoc(d.id, d.data() as Record<string, unknown>))
      .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// =========================================================================
// BACKEND RBAC API MUTATIONS (SUPER_ADMIN)
// =========================================================================

export interface GeneralPaymentLinkAdminRecord {
  providerName: string;
  paymentUrl: string;
  priceMxn: number;
  currency: 'MXN';
  acceptedMethods: string;
  status: PaymentLinkStatus;
  supportsDynamicMetadata: boolean;
  description: string;
  updatedBy?: string;
}

export async function getGeneralPaymentLinkAdminApi(): Promise<{
  generalPaymentLink: GeneralPaymentLinkAdminRecord | null;
}> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/admin/general-payment-link', {
    method: 'GET',
    headers,
  });
  return parseJson(res);
}

export async function saveGeneralPaymentLinkApi(payload: {
  providerName: string;
  paymentUrl: string;
  priceMxn: number;
  acceptedMethods: string;
  status: PaymentLinkStatus;
  supportsDynamicMetadata: boolean;
  description: string;
}): Promise<{ ok: true; generalPaymentLink: GeneralPaymentLinkAdminRecord }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/admin/general-payment-link', {
    method: 'PUT',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJson(res);
}

export async function savePaymentLinkApi(payload: {
  id?: string;
  providerName: string;
  paymentUrl: string;
  courseId: string;
  priceMxn: number;
  acceptedMethods: string;
  status: PaymentLinkStatus;
  notes: string;
}): Promise<{ ok: true; id: string; courseCode: string; status: string }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/admin/payment-links', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJson(res);
}

export async function deletePaymentLinkApi(linkId: string): Promise<{ ok: true; id: string }> {
  const headers = await getBearerHeaders();
  const res = await fetch(`/api/admin/payment-links/${encodeURIComponent(linkId)}`, {
    method: 'DELETE',
    headers,
  });
  return parseJson(res);
}

export async function saveTransferInstructionsApi(payload: {
  enabled: boolean;
  beneficiaryLabel: string;
  bankName: string;
  clabeOrAccount: string;
  contactChannel: string;
  instructions: string;
}): Promise<{ ok: true }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/admin/transfer-instructions', {
    method: 'PUT',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJson(res);
}

export async function createSalesRequestApi(payload: {
  studentName: string;
  studentEmail: string;
  courseId: string;
  agreedPriceMxn: number;
  paymentMethod: SalesPaymentMethod;
  paymentReference: string;
  exemptionAuthorized: boolean;
  notes: string;
  linkedStudentUid?: string;
}): Promise<{
  ok: true;
  id: string;
  studentEmail: string;
  courseCode: string;
  paymentStatus: SalesPaymentStatus;
  accessStatus: SalesAccessStatus;
}> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/admin/sales-requests', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJson(res);
}

export async function updateSalesPaymentApi(
  requestId: string,
  payload: {
    paymentStatus: SalesPaymentStatus;
    paymentReference?: string;
    paymentMethod?: SalesPaymentMethod;
    exemptionAuthorized?: boolean;
    notes?: string;
  }
): Promise<{
  ok: true;
  id: string;
  paymentStatus: SalesPaymentStatus;
  accessStatus: SalesAccessStatus;
  reviewedBy: string;
  accessRevoked?: boolean;
}> {
  const headers = await getBearerHeaders();
  const res = await fetch(`/api/admin/sales-requests/${encodeURIComponent(requestId)}/payment`, {
    method: 'PATCH',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJson(res);
}

export async function grantSalesAccessApi(
  requestId: string,
  studentUid?: string
): Promise<{
  ok: true;
  pendingAccount?: boolean;
  accessStatus: SalesAccessStatus;
  message?: string;
  studentUid?: string;
  courseCode?: string;
}> {
  const headers = await getBearerHeaders();
  const res = await fetch(
    `/api/admin/sales-requests/${encodeURIComponent(requestId)}/grant-access`,
    {
      method: 'POST',
      headers,
      body: JSON.stringify({ studentUid: studentUid || '' }),
    }
  );
  return parseJson(res);
}

export async function saveStoreConfigApi(payload: {
  whatsappNumber: string;
}): Promise<{ ok: true; whatsappNumber: string }> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/admin/store-config', {
    method: 'PUT',
    headers,
    body: JSON.stringify(payload),
  });
  return parseJson(res);
}

export async function checkPaymentLinkUrlApi(url: string): Promise<{
  ok: true;
  reachable: boolean;
  statusCode: number;
  checkedAt: string;
}> {
  const headers = await getBearerHeaders();
  const res = await fetch('/api/admin/payment-links/check-url', {
    method: 'POST',
    headers,
    body: JSON.stringify({ url }),
  });
  return parseJson(res);
}

export async function revokeSalesAccessApi(
  requestId: string,
  reason?: string
): Promise<{ ok: true; requestId: string; accessStatus: SalesAccessStatus; historicalProgressPreserved: true }> {
  const headers = await getBearerHeaders();
  const res = await fetch(
    `/api/admin/sales-requests/${encodeURIComponent(requestId)}/revoke-access`,
    {
      method: 'POST',
      headers,
      body: JSON.stringify({ reason: reason || '' }),
    }
  );
  return parseJson(res);
}
