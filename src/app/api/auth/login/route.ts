import { NextRequest, NextResponse } from 'next/server';
import { authenticateUser, createSession } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const login = String(body.login || '').trim();
    const password = String(body.password || '');

    if (!login || !password) {
      return NextResponse.json(
        { ok: false, error: 'Введите логин/email и пароль' },
        { status: 400 }
      );
    }

    const user = await authenticateUser(login, password);
    if (!user) {
      return NextResponse.json(
        { ok: false, error: 'Неверный логин или пароль' },
        { status: 401 }
      );
    }

    await createSession(user.id, req.headers.get('user-agent') || 'browser');
    return NextResponse.json({ ok: true, user });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Ошибка входа' },
      { status: 500 }
    );
  }
}
