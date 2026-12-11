import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { dbQuery } from '@/lib/db';
import { computeBlindIndex, encryptJson } from '@/lib/crypto';

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Войдите, чтобы сохранить прогресс' }, { status: 401 });
  }
  try {
    const body = await req.json();
    const topicId = String(body.topicId || '').trim();
    if (!topicId) {
      return NextResponse.json({ ok: false, error: 'Укажите topicId' }, { status: 400 });
    }

    const topicBlind = computeBlindIndex(`${user.id}:${topicId}`, 'progress.topic');
    const payload = {
      topicId,
      completed: Boolean(body.completed),
      quizScore: body.quizScore !== undefined ? Number(body.quizScore) : undefined,
      updatedAt: new Date().toISOString(),
    };
    const encrypted = encryptJson(payload, 'progress.topic', user.id);

    await dbQuery(
      `INSERT INTO user_progress (user_id, topic_blind_key, encrypted_payload, updated_at)
       VALUES ($1, $2, $3, NOW())
       ON CONFLICT (user_id, topic_blind_key)
       DO UPDATE SET encrypted_payload = EXCLUDED.encrypted_payload, updated_at = NOW()`,
      [user.id, topicBlind, encrypted]
    );

    return NextResponse.json({ ok: true, saved: true });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Ошибка сохранения' },
      { status: 500 }
    );
  }
}
