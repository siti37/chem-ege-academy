import { cookies } from 'next/headers';
import { dbQuery } from './db';
import {
  computeBlindIndex,
  decryptJson,
  encryptJson,
  generateSessionToken,
  hashPassword,
  hashSessionToken,
  verifyPassword,
} from './crypto';

export const SESSION_COOKIE_NAME = 'chem_ege_session';
const SESSION_TTL_DAYS = 14;

export interface UserProfile {
  username: string;
  email: string;
  displayName: string;
  grade: string;
  targetScore: number;
  examDate: string;
  avatarColor: string;
  createdAt: string;
}

export interface AuthUser {
  id: string;
  profile: UserProfile;
}

export async function registerUser(input: {
  username: string;
  email: string;
  password: string;
  displayName?: string;
  grade?: string;
  targetScore?: number;
  examDate?: string;
}): Promise<AuthUser> {
  const username = input.username.trim();
  const email = input.email.trim().toLowerCase();

  if (username.length < 3 || username.length > 32) {
    throw new Error('Логин должен быть от 3 до 32 символов');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Введите корректный адрес электронной почты');
  }
  if (input.password.length < 8) {
    throw new Error('Пароль должен содержать минимум 8 символов');
  }

  const loginBlind = computeBlindIndex(username, 'login');
  const emailBlind = computeBlindIndex(email, 'email');

  const existing = await dbQuery<{ id: string }>(
    `SELECT id FROM users WHERE login_blind_index = $1 OR email_blind_index = $2 LIMIT 1`,
    [loginBlind, emailBlind]
  );
  if (existing.rows.length > 0) {
    throw new Error('Пользователь с таким логином или email уже зарегистрирован');
  }

  const passwordHash = hashPassword(input.password);
  const colors = ['#06b6d4', '#10b981', '#8b5cf6', '#f59e0b', '#ec4899', '#3b82f6'];
  const avatarColor = colors[Math.floor(Math.random() * colors.length)];

  const profile: UserProfile = {
    username,
    email,
    displayName: (input.displayName || username).trim(),
    grade: input.grade || '11 класс',
    targetScore: Math.min(100, Math.max(40, Number(input.targetScore) || 85)),
    examDate: input.examDate || '2027-05-25',
    avatarColor,
    createdAt: new Date().toISOString(),
  };

  // Pre-allocate UUID in Postgres or JS so AAD binds ciphertext to exact user ID
  const idRes = await dbQuery<{ id: string }>(`SELECT gen_random_uuid() AS id`);
  const userId = idRes.rows[0].id;
  const encryptedProfile = encryptJson(profile, 'users.profile', userId);

  await dbQuery(
    `INSERT INTO users (id, login_blind_index, email_blind_index, password_hash, encrypted_profile)
     VALUES ($1, $2, $3, $4, $5)`,
    [userId, loginBlind, emailBlind, passwordHash, encryptedProfile]
  );

  return { id: userId, profile };
}

export async function authenticateUser(
  loginOrEmail: string,
  password: string
): Promise<AuthUser | null> {
  const loginBlind = computeBlindIndex(loginOrEmail, 'login');
  const emailBlind = computeBlindIndex(loginOrEmail, 'email');

  const res = await dbQuery<{
    id: string;
    password_hash: string;
    encrypted_profile: string;
  }>(
    `SELECT id, password_hash, encrypted_profile
     FROM users
     WHERE login_blind_index = $1 OR email_blind_index = $2
     LIMIT 1`,
    [loginBlind, emailBlind]
  );

  if (res.rows.length === 0) return null;
  const row = res.rows[0];
  if (!verifyPassword(password, row.password_hash)) return null;

  const profile = decryptJson<UserProfile>(row.encrypted_profile, 'users.profile', row.id);
  return { id: row.id, profile };
}

export async function createSession(userId: string, userAgent = 'browser'): Promise<void> {
  const { rawToken, tokenHash } = generateSessionToken();
  const expiresAt = new Date(Date.now() + SESSION_TTL_DAYS * 86400 * 1000);
  const encryptedMeta = encryptJson(
    { userAgent: userAgent.slice(0, 120), createdAt: new Date().toISOString() },
    'sessions.meta',
    userId
  );

  await dbQuery(
    `INSERT INTO user_sessions (user_id, token_hash, encrypted_meta, expires_at)
     VALUES ($1, $2, $3, $4)`,
    [userId, tokenHash, encryptedMeta, expiresAt]
  );

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    expires: expiresAt,
  });
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (rawToken) {
    const tokenHash = hashSessionToken(rawToken);
    await dbQuery(`DELETE FROM user_sessions WHERE token_hash = $1`, [tokenHash]);
  }
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  try {
    const cookieStore = await cookies();
    const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!rawToken) return null;

    const tokenHash = hashSessionToken(rawToken);
    const res = await dbQuery<{
      user_id: string;
      encrypted_profile: string;
    }>(
      `SELECT u.id AS user_id, u.encrypted_profile
       FROM user_sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = $1 AND s.expires_at > NOW()
       LIMIT 1`,
      [tokenHash]
    );

    if (res.rows.length === 0) return null;
    const row = res.rows[0];
    const profile = decryptJson<UserProfile>(row.encrypted_profile, 'users.profile', row.user_id);
    return { id: row.user_id, profile };
  } catch {
    return null;
  }
}

export async function updateUserProfile(
  userId: string,
  patch: Partial<Pick<UserProfile, 'displayName' | 'grade' | 'targetScore' | 'examDate'>>
): Promise<UserProfile> {
  const res = await dbQuery<{ encrypted_profile: string }>(
    `SELECT encrypted_profile FROM users WHERE id = $1`,
    [userId]
  );
  if (res.rows.length === 0) {
    throw new Error('Пользователь не найден');
  }
  const current = decryptJson<UserProfile>(res.rows[0].encrypted_profile, 'users.profile', userId);
  const updated: UserProfile = {
    ...current,
    displayName: patch.displayName ? patch.displayName.trim() : current.displayName,
    grade: patch.grade || current.grade,
    targetScore:
      patch.targetScore !== undefined
        ? Math.min(100, Math.max(40, Number(patch.targetScore)))
        : current.targetScore,
    examDate: patch.examDate || current.examDate,
  };
  const encrypted = encryptJson(updated, 'users.profile', userId);
  await dbQuery(
    `UPDATE users SET encrypted_profile = $1, updated_at = NOW() WHERE id = $2`,
    [encrypted, userId]
  );
  return updated;
}
