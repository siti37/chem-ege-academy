import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser, updateUserProfile } from '@/lib/auth';
import { dbQuery } from '@/lib/db';
import { decryptJson } from '@/lib/crypto';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Требуется авторизация' }, { status: 401 });
  }

  const [rawUserRes, progressRes, subsRes, roadmapRes, notesRes] = await Promise.all([
    dbQuery<{
      id: string;
      login_blind_index: string;
      email_blind_index: string;
      password_hash: string;
      encrypted_profile: string;
    }>(
      `SELECT id, login_blind_index, email_blind_index, password_hash, encrypted_profile
       FROM users WHERE id = $1`,
      [user.id]
    ),
    dbQuery<{ id: string; topic_blind_key: string; encrypted_payload: string; updated_at: string }>(
      `SELECT id, topic_blind_key, encrypted_payload, updated_at FROM user_progress WHERE user_id = $1`,
      [user.id]
    ),
    dbQuery<{ id: string; task_blind_key: string; encrypted_payload: string; created_at: string }>(
      `SELECT id, task_blind_key, encrypted_payload, created_at
       FROM user_submissions WHERE user_id = $1 ORDER BY created_at DESC LIMIT 100`,
      [user.id]
    ),
    dbQuery<{ encrypted_plan: string; updated_at: string }>(
      `SELECT encrypted_plan, updated_at FROM user_roadmap WHERE user_id = $1`,
      [user.id]
    ),
    dbQuery<{ id: string; encrypted_note: string; created_at: string }>(
      `SELECT id, encrypted_note, created_at FROM user_notes WHERE user_id = $1 ORDER BY created_at DESC`,
      [user.id]
    ),
  ]);

  const progress = progressRes.rows.map((r) =>
    decryptJson<{ topicId: string; completed: boolean; quizScore?: number; updatedAt: string }>(
      r.encrypted_payload,
      'progress.topic',
      user.id
    )
  );

  const submissions = subsRes.rows.map((r) => ({
    id: r.id,
    createdAt: r.created_at,
    ...decryptJson<{
      taskId: string;
      fipiLine: number;
      era: string;
      userAnswer: string;
      isCorrect: boolean;
      earnedPoints: number;
      maxPoints: number;
    }>(r.encrypted_payload, 'submissions.item', user.id),
  }));

  const roadmap = roadmapRes.rows[0]
    ? decryptJson<{
        diagnosticScore?: number;
        recommendedStageId?: string;
        completedMilestones: string[];
        weeklyHours?: number;
      }>(roadmapRes.rows[0].encrypted_plan, 'roadmap.plan', user.id)
    : { completedMilestones: [], weeklyHours: 6 };

  const notes = notesRes.rows.map((r) => ({
    id: r.id,
    createdAt: r.created_at,
    ...decryptJson<{ title: string; content: string; tag: string }>(
      r.encrypted_note,
      'notes.item',
      user.id
    ),
  }));

  const rawRow = rawUserRes.rows[0];
  // Live Encryption Audit Proof: shows the exact ciphertext stored in PostgreSQL
  const encryptionAudit = {
    algorithm: 'AES-256-GCM + HKDF-SHA256 + AAD + HMAC-SHA256 Blind Index + scrypt',
    postgresTablePreview: {
      user_id_uuid: rawRow.id,
      login_blind_index_hmac: rawRow.login_blind_index,
      email_blind_index_hmac: rawRow.email_blind_index,
      password_hash_scrypt: rawRow.password_hash.slice(0, 44) + '...',
      encrypted_profile_ciphertext: rawRow.encrypted_profile.slice(0, 88) + '...',
      latest_submission_ciphertext: subsRes.rows[0]?.encrypted_payload.slice(0, 88)
        ? subsRes.rows[0].encrypted_payload.slice(0, 88) + '...'
        : 'Нет записей (будет enc:v1:...)',
      latest_note_ciphertext: notesRes.rows[0]?.encrypted_note.slice(0, 88)
        ? notesRes.rows[0].encrypted_note.slice(0, 88) + '...'
        : 'Нет заметок (будет enc:v1:...)',
    },
  };

  return NextResponse.json({
    ok: true,
    user,
    progress,
    submissions,
    roadmap,
    notes,
    encryptionAudit,
  });
}

export async function PATCH(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Требуется авторизация' }, { status: 401 });
  }
  try {
    const body = await req.json();
    const updated = await updateUserProfile(user.id, {
      displayName: body.displayName,
      grade: body.grade,
      targetScore: body.targetScore !== undefined ? Number(body.targetScore) : undefined,
      examDate: body.examDate,
    });
    return NextResponse.json({ ok: true, profile: updated });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Ошибка обновления' },
      { status: 400 }
    );
  }
}
