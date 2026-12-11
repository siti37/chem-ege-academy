import { NextRequest, NextResponse } from 'next/server';
import { createSession, registerUser } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const user = await registerUser({
      username: String(body.username || ''),
      email: String(body.email || ''),
      password: String(body.password || ''),
      displayName: body.displayName ? String(body.displayName) : undefined,
      grade: body.grade ? String(body.grade) : undefined,
      targetScore: body.targetScore ? Number(body.targetScore) : undefined,
      examDate: body.examDate ? String(body.examDate) : undefined,
    });
    await createSession(user.id, req.headers.get('user-agent') || 'browser');
    return NextResponse.json({ ok: true, user });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Ошибка регистрации' },
      { status: 400 }
    );
  }
}
