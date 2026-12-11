import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { dbQuery } from '@/lib/db';
import { encryptJson } from '@/lib/crypto';

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Требуется авторизация' }, { status: 401 });
  }
  try {
    const body = await req.json();
    const title = String(body.title || '').trim();
    const content = String(body.content || '').trim();
    const tag = String(body.tag || 'Конспект').trim();

    if (!title || !content) {
      return NextResponse.json({ ok: false, error: 'Заполните заголовок и текст заметки' }, { status: 400 });
    }

    const encryptedNote = encryptJson({ title, content, tag }, 'notes.item', user.id);
    const res = await dbQuery<{ id: string; created_at: string }>(
      `INSERT INTO user_notes (user_id, encrypted_note) VALUES ($1, $2) RETURNING id, created_at`,
      [user.id, encryptedNote]
    );

    return NextResponse.json({
      ok: true,
      note: { id: res.rows[0].id, createdAt: res.rows[0].created_at, title, content, tag },
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Ошибка сохранения заметки' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Требуется авторизация' }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) {
    return NextResponse.json({ ok: false, error: 'Не указан id заметки' }, { status: 400 });
  }
  await dbQuery(`DELETE FROM user_notes WHERE id = $1 AND user_id = $2`, [id, user.id]);
  return NextResponse.json({ ok: true });
}
