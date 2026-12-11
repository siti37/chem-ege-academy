import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { dbQuery } from '@/lib/db';
import { decryptJson, encryptJson } from '@/lib/crypto';

interface RoadmapState {
  diagnosticScore?: number;
  recommendedStageId?: string;
  completedMilestones: string[];
  weeklyHours?: number;
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ ok: true, plan: null });
  }
  const res = await dbQuery<{ encrypted_plan: string }>(
    `SELECT encrypted_plan FROM user_roadmap WHERE user_id = $1`,
    [user.id]
  );
  const plan = res.rows[0]
    ? decryptJson<RoadmapState>(res.rows[0].encrypted_plan, 'roadmap.plan', user.id)
    : { completedMilestones: [], weeklyHours: 6 };
  return NextResponse.json({ ok: true, plan });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: 'Войдите, чтобы сохранить план подготовки' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const existingRes = await dbQuery<{ encrypted_plan: string }>(
      `SELECT encrypted_plan FROM user_roadmap WHERE user_id = $1`,
      [user.id]
    );
    const prev: RoadmapState = existingRes.rows[0]
      ? decryptJson<RoadmapState>(existingRes.rows[0].encrypted_plan, 'roadmap.plan', user.id)
      : { completedMilestones: [], weeklyHours: 6 };

    const nextPlan: RoadmapState = {
      diagnosticScore:
        body.diagnosticScore !== undefined ? Number(body.diagnosticScore) : prev.diagnosticScore,
      recommendedStageId: body.recommendedStageId || prev.recommendedStageId,
      completedMilestones: Array.isArray(body.completedMilestones)
        ? body.completedMilestones.map(String)
        : prev.completedMilestones,
      weeklyHours: body.weeklyHours !== undefined ? Number(body.weeklyHours) : prev.weeklyHours,
    };

    const encrypted = encryptJson(nextPlan, 'roadmap.plan', user.id);
    await dbQuery(
      `INSERT INTO user_roadmap (user_id, encrypted_plan, updated_at)
       VALUES ($1, $2, NOW())
       ON CONFLICT (user_id)
       DO UPDATE SET encrypted_plan = EXCLUDED.encrypted_plan, updated_at = NOW()`,
      [user.id, encrypted]
    );

    return NextResponse.json({ ok: true, plan: nextPlan });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Ошибка сохранения плана' },
      { status: 500 }
    );
  }
}
