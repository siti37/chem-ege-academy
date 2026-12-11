import crypto from 'crypto';

/**
 * Zero-Plaintext Application-Layer Encryption Engine for PostgreSQL
 *
 * Security Guarantees:
 * 1. AES-256-GCM authenticated encryption with fresh 96-bit random IV per write.
 * 2. HKDF-SHA256 domain-separated subkeys per data domain (profile, submission, note, etc.).
 * 3. AAD (Additional Authenticated Data) binds every ciphertext to its table + owner/row ID
 *    so ciphertexts cannot be transplanted between users or rows.
 * 4. Blind Indexing (HMAC-SHA256 with separate pepper key) enables O(1) login/email uniqueness
 *    checks in PostgreSQL without storing plaintext usernames or emails.
 * 5. Passwords hashed with Node scrypt (N=16384, r=8, p=1) + 16-byte random salt + timingSafeEqual.
 */

const ENVELOPE_PREFIX = 'enc:v1:';
const IV_LENGTH = 12; // 96-bit GCM nonce
const AUTH_TAG_LENGTH = 16;

function requireHexKey(envName: string): Buffer {
  const raw = process.env[envName];
  if (!raw || raw.length < 64) {
    throw new Error(
      `Missing or invalid ${envName}. Must be at least 64 hex chars (32 bytes). Check .env`
    );
  }
  return Buffer.from(raw.slice(0, 64), 'hex');
}

function deriveDomainKey(domain: string): Buffer {
  const masterKey = requireHexKey('DB_ENCRYPTION_KEY');
  const salt = Buffer.from('chem-ege-academy-hkdf-v1', 'utf8');
  const info = Buffer.from(`domain:${domain}`, 'utf8');
  return Buffer.from(crypto.hkdfSync('sha256', masterKey, salt, info, 32));
}

export function encryptJson<T>(data: T, domain: string, aadContext: string): string {
  const key = deriveDomainKey(domain);
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv, {
    authTagLength: AUTH_TAG_LENGTH,
  });
  cipher.setAAD(Buffer.from(`${domain}:${aadContext}`, 'utf8'));

  const plaintext = Buffer.from(JSON.stringify(data), 'utf8');
  const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const authTag = cipher.getAuthTag();

  return `${ENVELOPE_PREFIX}${iv.toString('base64url')}:${authTag.toString('base64url')}:${encrypted.toString('base64url')}`;
}

export function decryptJson<T>(envelope: string, domain: string, aadContext: string): T {
  if (!envelope.startsWith(ENVELOPE_PREFIX)) {
    throw new Error('Invalid encrypted payload format');
  }
  const rest = envelope.slice(ENVELOPE_PREFIX.length);
  const parts = rest.split(':');
  if (parts.length !== 3) {
    throw new Error('Malformed encrypted envelope');
  }

  const [ivB64, tagB64, ctB64] = parts;
  const key = deriveDomainKey(domain);
  const iv = Buffer.from(ivB64, 'base64url');
  const authTag = Buffer.from(tagB64, 'base64url');
  const ciphertext = Buffer.from(ctB64, 'base64url');

  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv, {
    authTagLength: AUTH_TAG_LENGTH,
  });
  decipher.setAAD(Buffer.from(`${domain}:${aadContext}`, 'utf8'));
  decipher.setAuthTag(authTag);

  const decrypted = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
  return JSON.parse(decrypted.toString('utf8')) as T;
}

/**
 * Deterministic HMAC-SHA256 blind index for exact-match lookups (login, email, composite keys)
 * without exposing plaintext values in PostgreSQL.
 */
export function computeBlindIndex(value: string, namespace: string): string {
  const pepper = requireHexKey('DB_BLIND_INDEX_KEY');
  const normalized = value.trim().toLowerCase();
  return crypto
    .createHmac('sha256', pepper)
    .update(`${namespace}:${normalized}`, 'utf8')
    .digest('hex');
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 });
  return `scrypt:v1:${salt}:${derived.toString('hex')}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 4 || parts[0] !== 'scrypt' || parts[1] !== 'v1') {
    return false;
  }
  const [, , salt, keyHex] = parts;
  const expected = Buffer.from(keyHex, 'hex');
  const actual = crypto.scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 });
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

export function generateSessionToken(): { rawToken: string; tokenHash: string } {
  const rawToken = crypto.randomBytes(32).toString('base64url');
  const tokenHash = hashSessionToken(rawToken);
  return { rawToken, tokenHash };
}

export function hashSessionToken(rawToken: string): string {
  const secret = requireHexKey('SESSION_SECRET');
  return crypto.createHmac('sha256', secret).update(rawToken, 'utf8').digest('hex');
}
