import crypto from 'node:crypto';
import { FIREBASE_PROJECT_ID } from './firebaseAuthVerify.ts';

const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token';
const FIRESTORE_SCOPE = 'https://www.googleapis.com/auth/datastore';
type ServiceAccountCredentials = { project_id: string; private_key: string; client_email: string };
type CachedToken = { accessToken: string; expiresAtMs: number };
let cachedToken: CachedToken | null = null;

function readCredentials(): ServiceAccountCredentials {
  const json = process.env.FIREBASE_SERVICE_ACCOUNT_JSON?.trim();
  const encoded = process.env.FIREBASE_SERVICE_ACCOUNT_BASE64?.trim();
  const raw = json || (encoded ? Buffer.from(encoded, 'base64').toString('utf8') : '');
  if (!raw) throw new Error('FIREBASE_ADMIN_CREDENTIALS_MISSING');
  let parsed: Partial<ServiceAccountCredentials>;
  try { parsed = JSON.parse(raw) as Partial<ServiceAccountCredentials>; }
  catch { throw new Error('FIREBASE_ADMIN_CREDENTIALS_INVALID_JSON'); }
  if (parsed.project_id !== FIREBASE_PROJECT_ID ||
      typeof parsed.client_email !== 'string' ||
      !parsed.client_email.endsWith('.iam.gserviceaccount.com') ||
      typeof parsed.private_key !== 'string' ||
      !parsed.private_key.includes('PRIVATE KEY')) {
    throw new Error('FIREBASE_ADMIN_CREDENTIALS_INVALID');
  }
  return {
    project_id: parsed.project_id,
    client_email: parsed.client_email,
    private_key: parsed.private_key,
  };
}
function base64Url(value: string | Buffer): string {
  return Buffer.from(value).toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

/** Obtains a short-lived Firestore OAuth token from a Render-only service-account secret. */
export async function getFirebaseAdminAccessToken(): Promise<string> {
  if (cachedToken && cachedToken.expiresAtMs > Date.now() + 60_000) return cachedToken.accessToken;
  const credentials = readCredentials();
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claims = base64Url(JSON.stringify({
    iss: credentials.client_email, scope: FIRESTORE_SCOPE, aud: GOOGLE_TOKEN_URL, iat: now, exp: now + 3600,
  }));
  const signingInput = `${header}.${claims}`;
  const signature = crypto.sign('RSA-SHA256', Buffer.from(signingInput), credentials.private_key)
    .toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
  const assertion = `${signingInput}.${signature}`;
  const response = await fetch(GOOGLE_TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion }),
  });
  if (!response.ok) throw new Error('FIREBASE_ADMIN_TOKEN_REQUEST_FAILED');
  const payload = await response.json() as { access_token?: string; expires_in?: number; token_type?: string };
  if (typeof payload.access_token !== 'string' || typeof payload.expires_in !== 'number' ||
      payload.token_type?.toLowerCase() !== 'bearer') throw new Error('FIREBASE_ADMIN_TOKEN_RESPONSE_INVALID');
  cachedToken = { accessToken: payload.access_token, expiresAtMs: Date.now() + payload.expires_in * 1000 };
  return cachedToken.accessToken;
}
