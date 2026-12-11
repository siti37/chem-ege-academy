import { NextRequest, NextResponse } from 'next/server';
import { analyzeChemistryQuery } from '@/lib/tutor';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const query = String(body.query || '').trim();
    const mode = body.mode ? String(body.mode) : undefined;
    if (!query) {
      return NextResponse.json({ ok: false, error: 'Введите формулу, элемент или вопрос' }, { status: 400 });
    }
    const result = analyzeChemistryQuery(query, mode);
    return NextResponse.json({ ok: true, result });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Ошибка разбора' },
      { status: 500 }
    );
  }
}
