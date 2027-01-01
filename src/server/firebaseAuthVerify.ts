import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Request, Response, NextFunction } from 'express';
import type { PortalRoute, UserRole } from '../types/academy.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface FirebaseConfigFile {
  projectId: string;
  firestoreDatabaseId: string;
}

const configPath = path.resolve(__dirname, '../../firebase-applet-config.json');
const firebaseConfig = JSON.parse(
  fs.readFileSync(configPath, 'utf-8')
) as FirebaseConfigFile;

export const FIREBASE_PROJECT_ID = firebaseConfig.projectId;
export const FIRESTORE_DATABASE_ID = firebaseConfig.firestoreDatabaseId || '(default)';
export const CANONICAL_OWNER_EMAIL = 'granadosdiego723@gmail.com';

function normalizeOwnerEmail(raw: string | undefined): string {
  const cleaned = (raw || '')
    .trim()
    .replace(/^['"]+|['"]+$/g, '')
    .trim()
    .toLowerCase();
  if (!cleaned || cleaned.includes('my_super_admin') || !cleaned.includes('@')) {
    return CANONICAL_OWNER_EMAIL;
  }
  return cleaned;
}

export const SUPER_ADMIN_EMAIL = normalizeOwnerEmail(process.env.SUPER_ADMIN_EMAIL);

export function isAuthorizedOwnerEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  const normalized = email.trim().toLowerCase();
  return normalized === CANONICAL_OWNER_EMAIL || normalized === SUPER_ADMIN_EMAIL;
}

const GOOGLE_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

let cachedCerts: Record<string, string> | null = null;
let certsExpiresAt = 0;

async function getGooglePublicCerts(forceRefresh = false): Promise<Record<string, string>> {
  const now = Date.now();
  if (!forceRefresh && cachedCerts && now < certsExpiresAt) {
    return cachedCerts;
  }

  const res = await fetch(GOOGLE_CERTS_URL);
  if (!res.ok) {
    throw new Error('No se pudieron obtener los certificados públicos de Firebase Auth.');
  }
  const cacheControl = res.headers.get('cache-control') || '';
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/);
  const maxAgeSec = maxAgeMatch ? Number(maxAgeMatch[1]) : 3600;
  const certs = (await res.json()) as Record<string, string>;

  cachedCerts = certs;
  certsExpiresAt = now + Math.max(maxAgeSec - 60, 300) * 1000;
  return certs;
}

function base64UrlDecode(str: string): Buffer {
  const normalized = str.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (normalized.length % 4)) % 4;
  return Buffer.from(normalized + '='.repeat(padLen), 'base64');
}

export interface VerifiedFirebaseToken {
  uid: string;
  email: string;
  emailVerified: boolean;
  name: string;
  picture?: string;
  tokenIssuedAt: string | null;
  customClaimsDetected: boolean;
}

export async function verifyFirebaseIdToken(
  rawToken: string
): Promise<VerifiedFirebaseToken> {
  const parts = rawToken.split('.');
  if (parts.length !== 3) {
    throw new Error('Token JWT inválido.');
  }

  const [headerB64, payloadB64, signatureB64] = parts;
  const header = JSON.parse(base64UrlDecode(headerB64).toString('utf-8')) as {
    alg?: string;
    kid?: string;
  };
  const payload = JSON.parse(base64UrlDecode(payloadB64).toString('utf-8')) as {
    aud?: string;
    iss?: string;
    sub?: string;
    exp?: number;
    iat?: number;
    auth_time?: number;
    email?: string;
    email_verified?: boolean;
    name?: string;
    picture?: string;
    role?: unknown;
    admin?: unknown;
    superAdmin?: unknown;
  };

  if (header.alg !== 'RS256' || !header.kid) {
    throw new Error('Algoritmo o identificador de clave no válido.');
  }

  let certs = await getGooglePublicCerts(false);
  let certPem = certs[header.kid];
  if (!certPem) {
    // Handle Google signing key rotation cleanly with a single forced refresh
    certs = await getGooglePublicCerts(true);
    certPem = certs[header.kid];
  }
  if (!certPem) {
    throw new Error('Certificado de firma Firebase no reconocido.');
  }

  const signature = base64UrlDecode(signatureB64);
  const signingInput = Buffer.from(`${headerB64}.${payloadB64}`, 'utf-8');
  const validSig = crypto.verify('RSA-SHA256', signingInput, certPem, signature);
  if (!validSig) {
    throw new Error('Firma criptográfica del token inválida.');
  }

  const nowSec = Math.floor(Date.now() / 1000);
  if (typeof payload.exp !== 'number' || payload.exp <= nowSec) {
    throw new Error('El token de sesión expiró. Inicia sesión nuevamente.');
  }
  if (typeof payload.iat !== 'number' || payload.iat > nowSec + 300) {
    throw new Error('Fecha de emisión del token inválida.');
  }
  if (payload.aud !== FIREBASE_PROJECT_ID) {
    throw new Error('Audiencia del token no corresponde al proyecto.');
  }
  if (payload.iss !== `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`) {
    throw new Error('Emisor del token inválido.');
  }
  if (!payload.sub || typeof payload.sub !== 'string' || payload.sub.length > 128) {
    throw new Error('Identificador de usuario inválido en el token.');
  }
  if (!payload.email || typeof payload.email !== 'string') {
    throw new Error('El token no incluye correo electrónico.');
  }
  if (payload.email_verified !== true) {
    throw new Error('Tu cuenta requiere correo electrónico verificado.');
  }

  const customClaimsDetected =
    payload.role !== undefined || payload.admin !== undefined || payload.superAdmin !== undefined;

  return {
    uid: payload.sub,
    email: payload.email.trim().toLowerCase(),
    emailVerified: true,
    name: typeof payload.name === 'string' && payload.name.trim()
      ? payload.name.trim().slice(0, 120)
      : payload.email.split('@')[0],
    picture: typeof payload.picture === 'string' ? payload.picture.slice(0, 500) : undefined,
    tokenIssuedAt:
      typeof payload.iat === 'number' ? new Date(payload.iat * 1000).toISOString() : null,
    customClaimsDetected,
  };
}

// Firestore REST API helpers acting strictly as the verified user (enforcing firestore.rules)
export type FirestoreRestValue =
  | { stringValue: string }
  | { booleanValue: boolean }
  | { integerValue: string }
  | { doubleValue: number }
  | { timestampValue: string }
  | { arrayValue: { values?: FirestoreRestValue[] } }
  | { mapValue: { fields?: Record<string, FirestoreRestValue> } }
  | { nullValue: null };

export interface FirestoreRestDocument {
  name?: string;
  fields?: Record<string, FirestoreRestValue>;
}

export function firestoreDocName(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '');
  return `projects/${FIREBASE_PROJECT_ID}/databases/${FIRESTORE_DATABASE_ID}/documents/${clean}`;
}

export function toFsString(val: string): FirestoreRestValue {
  return { stringValue: val };
}

export function toFsBool(val: boolean): FirestoreRestValue {
  return { booleanValue: val };
}

export function toFsNumber(val: number): FirestoreRestValue {
  if (Number.isInteger(val)) {
    return { integerValue: String(val) };
  }
  return { doubleValue: val };
}

export function readFsString(
  doc: FirestoreRestDocument | null,
  field: string
): string | undefined {
  const entry = doc?.fields?.[field];
  if (entry && 'stringValue' in entry) {
    return entry.stringValue;
  }
  return undefined;
}

export function readFsBool(
  doc: FirestoreRestDocument | null,
  field: string
): boolean | undefined {
  const entry = doc?.fields?.[field];
  if (entry && 'booleanValue' in entry) {
    return entry.booleanValue;
  }
  return undefined;
}

export function readFsNumber(
  doc: FirestoreRestDocument | null,
  field: string
): number | undefined {
  const entry = doc?.fields?.[field];
  if (!entry) return undefined;
  if ('integerValue' in entry) {
    const n = Number(entry.integerValue);
    return Number.isFinite(n) ? n : undefined;
  }
  if ('doubleValue' in entry) {
    return Number.isFinite(entry.doubleValue) ? entry.doubleValue : undefined;
  }
  return undefined;
}

export function readFsStringArray(
  doc: FirestoreRestDocument | null,
  field: string
): string[] {
  const entry = doc?.fields?.[field];
  if (!entry || !('arrayValue' in entry)) return [];
  const values = entry.arrayValue.values ?? [];
  const result: string[] = [];
  for (const v of values) {
    if (v && 'stringValue' in v) {
      result.push(v.stringValue);
    }
  }
  return result;
}

export function readFsTimestamp(
  doc: FirestoreRestDocument | null,
  field: string
): string | null {
  const entry = doc?.fields?.[field];
  if (entry && 'timestampValue' in entry) {
    return entry.timestampValue;
  }
  return null;
}

export function readFsMapNumber(
  doc: FirestoreRestDocument | null,
  mapField: string,
  key: string
): number | null {
  const entry = doc?.fields?.[mapField];
  if (!entry || !('mapValue' in entry)) return null;
  const sub = entry.mapValue.fields?.[key];
  if (!sub) return null;
  if ('integerValue' in sub) {
    const n = Number(sub.integerValue);
    return Number.isFinite(n) ? n : null;
  }
  if ('doubleValue' in sub) {
    return Number.isFinite(sub.doubleValue) ? sub.doubleValue : null;
  }
  return null;
}

export async function firestoreRestGetPublic(
  relativePath: string
): Promise<FirestoreRestDocument | null> {
  const url = `https://firestore.googleapis.com/v1/${firestoreDocName(relativePath)}`;
  const res = await fetch(url);
  if (res.status === 404 || res.status === 403) {
    return null;
  }
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Firestore public GET error (${res.status}): ${errText.slice(0, 200)}`);
  }
  return (await res.json()) as FirestoreRestDocument;
}

export async function firestoreRestList(
  collectionPath: string,
  bearerToken: string,
  pageSize = 100
): Promise<FirestoreRestDocument[]> {
  const clean = collectionPath.replace(/^\/+/, '');
  const url = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/${FIRESTORE_DATABASE_ID}/documents/${clean}?pageSize=${Math.min(Math.max(1, pageSize), 300)}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${bearerToken}` },
  });
  if (res.status === 404) return [];
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Firestore LIST error (${res.status}): ${errText.slice(0, 200)}`);
  }
  const data = (await res.json()) as { documents?: FirestoreRestDocument[] };
  return Array.isArray(data.documents) ? data.documents : [];
}

let cachedSaToken: { token: string; expiresAtMs: number } | null = null;

export function hasServiceAccountConfigured(): boolean {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON?.trim();
  return Boolean(raw && raw.startsWith('{') && raw.includes('private_key'));
}

export async function getServiceAccountAccessToken(): Promise<string | null> {
  if (!hasServiceAccountConfigured()) return null;
  const now = Date.now();
  if (cachedSaToken && now < cachedSaToken.expiresAtMs - 60_000) {
    return cachedSaToken.token;
  }

  const parsed = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON!.trim()) as {
    client_email?: string;
    private_key?: string;
    token_uri?: string;
  };
  if (!parsed.client_email || !parsed.private_key) {
    return null;
  }

  const tokenUri = parsed.token_uri || 'https://oauth2.googleapis.com/token';
  const iat = Math.floor(now / 1000);
  const exp = iat + 3600;
  const headerB64 = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url');
  const claimB64 = Buffer.from(
    JSON.stringify({
      iss: parsed.client_email,
      scope: 'https://www.googleapis.com/auth/datastore',
      aud: tokenUri,
      iat,
      exp,
    })
  ).toString('base64url');
  const signingInput = `${headerB64}.${claimB64}`;
  const sig = crypto
    .sign('RSA-SHA256', Buffer.from(signingInput, 'utf-8'), parsed.private_key)
    .toString('base64url');
  const assertion = `${signingInput}.${sig}`;

  const tokenRes = await fetch(tokenUri, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
  });
  if (!tokenRes.ok) {
    throw new Error(`No se pudo obtener token OAuth de cuenta de servicio (${tokenRes.status}).`);
  }
  const tokenJson = (await tokenRes.json()) as { access_token?: string; expires_in?: number };
  if (!tokenJson.access_token) {
    throw new Error('Respuesta OAuth de cuenta de servicio sin access_token.');
  }
  cachedSaToken = {
    token: tokenJson.access_token,
    expiresAtMs: now + (tokenJson.expires_in ?? 3600) * 1000,
  };
  return cachedSaToken.token;
}

export async function firestoreRestGet(
  relativePath: string,
  bearerToken: string
): Promise<FirestoreRestDocument | null> {
  const url = `https://firestore.googleapis.com/v1/${firestoreDocName(relativePath)}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${bearerToken}` },
  });
  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Firestore GET error (${res.status}): ${errText.slice(0, 200)}`);
  }
  return (await res.json()) as FirestoreRestDocument;
}

export async function firestoreRestDelete(
  relativePath: string,
  bearerToken: string
): Promise<void> {
  const url = `https://firestore.googleapis.com/v1/${firestoreDocName(relativePath)}`;
  const res = await fetch(url, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${bearerToken}` },
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Firestore DELETE error (${res.status}): ${errText.slice(0, 200)}`);
  }
}

export interface FirestoreCommitWrite {
  update?: {
    name: string;
    fields: Record<string, FirestoreRestValue>;
  };
  updateMask?: {
    fieldPaths: string[];
  };
  updateTransforms?: Array<{
    fieldPath: string;
    setToServerValue: 'REQUEST_TIME';
  }>;
  currentDocument?: {
    exists?: boolean;
  };
}

export async function firestoreRestCommit(
  writes: FirestoreCommitWrite[],
  bearerToken: string
): Promise<void> {
  const url = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/${FIRESTORE_DATABASE_ID}/documents:commit`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${bearerToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ writes }),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Firestore COMMIT error (${res.status}): ${errText.slice(0, 260)}`);
  }
}

export interface ResolvedAuthContext {
  uid: string;
  email: string;
  emailVerified: boolean;
  displayName: string;
  picture?: string;
  role: UserRole;
  roleSource: 'server_owner_policy' | 'firestore_profile' | 'default_student';
  firestoreProfileRole: string | null;
  customClaimsDetected: boolean;
  tokenIssuedAt: string | null;
  status: 'active' | 'suspended';
  defaultPortal: PortalRoute;
  allowedPortals: PortalRoute[];
  bearerToken: string;
}

export interface AuthenticatedRequest extends Request {
  rbac?: ResolvedAuthContext;
}

export function getPortalsForRole(role: UserRole): {
  defaultPortal: PortalRoute;
  allowedPortals: PortalRoute[];
} {
  if (role === 'SUPER_ADMIN') {
    return { defaultPortal: 'control', allowedPortals: ['control', 'admin', 'faculty'] };
  }
  if (role === 'INSTRUCTOR') {
    return { defaultPortal: 'faculty', allowedPortals: ['faculty'] };
  }
  return { defaultPortal: 'campus', allowedPortals: ['campus'] };
}

export async function resolveAuthoritativeSession(
  bearerToken: string
): Promise<ResolvedAuthContext> {
  const verified = await verifyFirebaseIdToken(bearerToken);

  // Single authoritative owner rule: verified owner email ALWAYS resolves to SUPER_ADMIN.
  // Never downgraded to STUDENT by missing/stale Firestore profile or absent Custom Claims.
  if (verified.emailVerified && isAuthorizedOwnerEmail(verified.email)) {
    const portals = getPortalsForRole('SUPER_ADMIN');
    return {
      uid: verified.uid,
      email: verified.email,
      emailVerified: true,
      displayName: verified.name,
      picture: verified.picture,
      role: 'SUPER_ADMIN',
      roleSource: 'server_owner_policy',
      firestoreProfileRole: 'SUPER_ADMIN',
      customClaimsDetected: verified.customClaimsDetected,
      tokenIssuedAt: verified.tokenIssuedAt,
      status: 'active',
      ...portals,
      bearerToken,
    };
  }

  let role: UserRole = 'STUDENT';
  let roleSource: 'firestore_profile' | 'default_student' = 'default_student';
  let firestoreProfileRole: string | null = null;
  let status: 'active' | 'suspended' = 'active';
  let displayName = verified.name;

  try {
    const userDoc = await firestoreRestGet(`users/${verified.uid}`, bearerToken);
    if (userDoc) {
      const storedRole = readFsString(userDoc, 'role');
      const storedStatus = readFsString(userDoc, 'status');
      const storedName = readFsString(userDoc, 'displayName');
      firestoreProfileRole = storedRole || null;
      if (storedName) displayName = storedName;
      if (storedStatus === 'suspended') {
        status = 'suspended';
      }
      // Never allow SUPER_ADMIN via Firestore document alone; only INSTRUCTOR/docente or STUDENT
      if ((storedRole === 'INSTRUCTOR' || storedRole === 'docente') && status === 'active') {
        role = 'INSTRUCTOR';
        roleSource = 'firestore_profile';
      } else if (storedRole === 'STUDENT') {
        role = 'STUDENT';
        roleSource = 'firestore_profile';
      }
    }
  } catch {
    role = 'STUDENT';
    roleSource = 'default_student';
  }

  const portals = getPortalsForRole(role);
  return {
    uid: verified.uid,
    email: verified.email,
    emailVerified: verified.emailVerified,
    displayName,
    picture: verified.picture,
    role,
    roleSource,
    firestoreProfileRole,
    customClaimsDetected: verified.customClaimsDetected,
    tokenIssuedAt: verified.tokenIssuedAt,
    status,
    ...portals,
    bearerToken,
  };
}

export async function ensureUserFirestoreProfile(
  rbac: ResolvedAuthContext
): Promise<{ synced: boolean; firestoreProfileRole: string | null; repaired: boolean }> {
  const targetRole: UserRole = rbac.role === 'SUPER_ADMIN' ? 'SUPER_ADMIN' : 'STUDENT';
  const cleanName = (rbac.displayName || rbac.email.split('@')[0] || 'Estudiante')
    .trim()
    .slice(0, 120);
  const cleanEmail = rbac.email.trim().toLowerCase().slice(0, 160);
  const cleanPhoto = (rbac.picture || '').trim().slice(0, 500);

  try {
    const existingDoc = await firestoreRestGet(`users/${rbac.uid}`, rbac.bearerToken);
    if (!existingDoc) {
      const fields: Record<string, FirestoreRestValue> = {
        uid: toFsString(rbac.uid),
        displayName: toFsString(cleanName),
        email: toFsString(cleanEmail),
        photoURL: toFsString(cleanPhoto),
        role: toFsString(targetRole),
        status: toFsString('active'),
      };
      await firestoreRestCommit(
        [
          {
            currentDocument: { exists: false },
            update: {
              name: firestoreDocName(`users/${rbac.uid}`),
              fields,
            },
            updateTransforms: [
              { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
              { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
            ],
          },
        ],
        rbac.bearerToken
      );
      return { synced: true, firestoreProfileRole: targetRole, repaired: true };
    }

    const currentRole = readFsString(existingDoc, 'role') || null;
    const currentStatus = readFsString(existingDoc, 'status') || null;
    const currentUid = readFsString(existingDoc, 'uid') || null;
    const hasCreatedAt = Boolean(existingDoc.fields?.createdAt);
    const currentDisplayName = readFsString(existingDoc, 'displayName') || '';
    const currentEmail = (readFsString(existingDoc, 'email') || '').toLowerCase();

    const needsOwnerHeal =
      rbac.role === 'SUPER_ADMIN' && (currentRole !== 'SUPER_ADMIN' || currentStatus !== 'active');
    const needsBaseHeal =
      !currentRole || !currentStatus || currentUid !== rbac.uid || !hasCreatedAt || !currentDisplayName || !currentEmail;

    if (needsOwnerHeal || needsBaseHeal) {
      const fields: Record<string, FirestoreRestValue> = {
        uid: toFsString(rbac.uid),
        displayName: toFsString(currentDisplayName || cleanName),
        email: toFsString(cleanEmail),
        photoURL: toFsString(readFsString(existingDoc, 'photoURL') ?? cleanPhoto),
      };
      const maskPaths = ['uid', 'displayName', 'email', 'photoURL'];
      const transforms: Array<{ fieldPath: string; setToServerValue: 'REQUEST_TIME' }> = [
        { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
      ];
      if (!hasCreatedAt) {
        transforms.push({ fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' });
      }
      if (needsOwnerHeal) {
        fields.role = toFsString('SUPER_ADMIN');
        fields.status = toFsString('active');
        maskPaths.push('role', 'status');
      } else if (!currentRole || !currentStatus) {
        fields.role = toFsString(currentRole || targetRole);
        fields.status = toFsString(currentStatus || 'active');
        maskPaths.push('role', 'status');
      }

      await firestoreRestCommit(
        [
          {
            currentDocument: { exists: true },
            update: {
              name: firestoreDocName(`users/${rbac.uid}`),
              fields,
            },
            updateMask: { fieldPaths: maskPaths },
            updateTransforms: transforms,
          },
        ],
        rbac.bearerToken
      );
      return {
        synced: true,
        firestoreProfileRole: needsOwnerHeal ? 'SUPER_ADMIN' : currentRole || targetRole,
        repaired: true,
      };
    }

    return { synced: true, firestoreProfileRole: currentRole || targetRole, repaired: false };
  } catch {
    // Non-blocking: authoritative session role is already enforced cryptographically via JWT
    return { synced: false, firestoreProfileRole: rbac.firestoreProfileRole, repaired: false };
  }
}

// Backwards-compatible alias
export const ensureOwnerFirestoreProfile = ensureUserFirestoreProfile;

export function requireAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization || '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match || !match[1]) {
    res.status(401).json({
      error: 'Autenticación requerida. Inicia sesión con Google para acceder.',
    });
    return;
  }

  const token = match[1].trim();
  void resolveAuthoritativeSession(token)
    .then((session) => {
      if (session.status === 'suspended' && session.role !== 'SUPER_ADMIN') {
        res.status(403).json({
          error: 'Tu cuenta se encuentra temporalmente suspendida por administración.',
        });
        return;
      }
      req.rbac = session;
      next();
    })
    .catch((err) => {
      const msg = err instanceof Error ? err.message : 'Sesión inválida.';
      res.status(401).json({ error: msg });
    });
}

export function requireRoles(...allowedRoles: UserRole[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    const session = req.rbac;
    if (!session) {
      res.status(401).json({ error: 'Sesión no verificada.' });
      return;
    }
    if (!allowedRoles.includes(session.role)) {
      res.status(403).json({
        error: `Acceso denegado. Tu rol actual (${session.role}) no tiene permisos para esta operación.`,
        role: session.role,
        redirectPortal: session.defaultPortal,
      });
      return;
    }
    next();
  };
}

export function makeAuditLogWrite(params: {
  actorUid: string;
  actorEmail: string;
  action: import('../types/academy.ts').AuditActionType;
  targetCollection: string;
  targetId: string;
  summary: string;
}): FirestoreCommitWrite {
  const logId = `audit_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
  return {
    currentDocument: { exists: false },
    update: {
      name: firestoreDocName(`auditLogs/${logId}`),
      fields: {
        actorUid: toFsString(params.actorUid),
        actorEmail: toFsString(params.actorEmail),
        actorRole: toFsString('SUPER_ADMIN'),
        action: toFsString(params.action),
        targetCollection: toFsString(params.targetCollection.slice(0, 64)),
        targetId: toFsString(params.targetId.slice(0, 160)),
        summary: toFsString(params.summary.slice(0, 400)),
      },
    },
    updateTransforms: [{ fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' }],
  };
}
