import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { dbQuery } from '@/lib/db';
import { computeBlindIndex, encryptJson } from '@/lib/crypto';
import { getFipiTaskById } from '@/data/fipi-tasks';
import { gradeTaskSubmission } from '@/lib/tutor';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const taskId = String(body.taskId || '');
    const userAnswer = String(body.userAnswer || '');

    const task = getFipiTaskById(taskId);
    if (!task) {
      return NextResponse.json({ ok: false, error: 'Задание не найдено' }, { status: 404 });
    }

    const grade = gradeTaskSubmission(task, userAnswer);
    const user = await getCurrentUser();
    let savedToEncryptedDb = false;

    if (user) {
      const taskBlind = computeBlindIndex(`${user.id}:${task.id}`, 'submission.task');
      const encryptedPayload = encryptJson(
        {
          taskId: task.id,
          fipiLine: task.fipiLine,
          era: task.era,
          userAnswer,
          isCorrect: grade.isCorrect,
          earnedPoints: grade.earnedPoints,
          maxPoints: grade.maxPoints,
          submittedAt: new Date().toISOString(),
        },
        'submissions.item',
        user.id
      );

      await dbQuery(
        `INSERT INTO user_submissions (user_id, task_blind_key, encrypted_payload)
         VALUES ($1, $2, $3)`,
        [user.id, taskBlind, encryptedPayload]
      );
      savedToEncryptedDb = true;
    }

    return NextResponse.json({
      ok: true,
      grade,
      savedToEncryptedDb,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'Ошибка проверки' },
      { status: 500 }
    );
  }
}
