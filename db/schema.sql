-- ChemEGE Academy — Zero-Plaintext Encrypted PostgreSQL Schema
-- Every personal detail, login, email, answer, note, roadmap plan, and progress record
-- is stored strictly as AES-256-GCM authenticated ciphertext + HMAC-SHA256 blind indexes.
-- A DBA inspecting PostgreSQL directly sees ZERO plaintext usernames, emails, answers, or notes.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Users table: zero plaintext PII
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  login_blind_index CHAR(64) NOT NULL UNIQUE,
  email_blind_index CHAR(64) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  encrypted_profile TEXT NOT NULL, -- AES-256-GCM envelope (username, email, displayName, targetScore, examDate, grade)
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_login_blind ON users (login_blind_index);
CREATE INDEX IF NOT EXISTS idx_users_email_blind ON users (email_blind_index);

-- 2. Sessions table: opaque HMAC-hashed tokens + encrypted metadata
CREATE TABLE IF NOT EXISTS user_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash CHAR(64) NOT NULL UNIQUE,
  encrypted_meta TEXT NOT NULL, -- AES-256-GCM envelope (userAgent, createdAtLabel)
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_sessions_token_hash ON user_sessions (token_hash);
CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON user_sessions (user_id);

-- 3. Theory & Topic progress: blind-indexed by user+topic, payload fully encrypted
CREATE TABLE IF NOT EXISTS user_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  topic_blind_key CHAR(64) NOT NULL,
  encrypted_payload TEXT NOT NULL, -- AES-256-GCM envelope (topicId, status, masteryPercent, completedSections, updatedAt)
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, topic_blind_key)
);

CREATE INDEX IF NOT EXISTS idx_progress_user ON user_progress (user_id);

-- 4. FIPI task submissions & exam attempts: fully encrypted answers & scores
CREATE TABLE IF NOT EXISTS user_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  task_blind_key CHAR(64) NOT NULL,
  encrypted_payload TEXT NOT NULL, -- AES-256-GCM envelope (taskId, fipiLine, era, userAnswer, isCorrect, earnedPoints, maxPoints, submittedAt)
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_submissions_user ON user_submissions (user_id);
CREATE INDEX IF NOT EXISTS idx_submissions_task_blind ON user_submissions (user_id, task_blind_key);

-- 5. Roadmap & Diagnostic plan (Base -> EGE 100): encrypted JSON plan
CREATE TABLE IF NOT EXISTS user_roadmap (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  encrypted_plan TEXT NOT NULL, -- AES-256-GCM envelope (diagnosticScore, startStageId, completedMilestoneIds, targetScore, examDate, weeklyHours)
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Personal chemistry notes, bookmarks & saved reactions: fully encrypted
CREATE TABLE IF NOT EXISTS user_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  encrypted_note TEXT NOT NULL, -- AES-256-GCM envelope (title, content, tag, reactionFormula, createdAt)
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_notes_user ON user_notes (user_id);
