'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Circle,
  Compass,
  FlaskConical,
  BookOpen,
  ClipboardCheck,
  Sparkles,
  Target,
  Award,
} from 'lucide-react';
import {
  DIAGNOSTIC_QUESTIONS,
  ROADMAP_STAGES,
  evaluateDiagnostic,
} from '@/data/roadmap';

export default function RoadmapPage() {
  const [completed, setCompleted] = useState<string[]>([]);
  const [recommendedStageId, setRecommendedStageId] = useState<string | null>(null);
  const [diagnosticScore, setDiagnosticScore] = useState<number | null>(null);
  const [weeklyHours, setWeeklyHours] = useState<number>(6);
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

  // Diagnostic UI state
  const [showDiagnostic, setShowDiagnostic] = useState(false);
  const [diagAnswers, setDiagAnswers] = useState<Record<string, number>>({});
  const [diagResult, setDiagResult] = useState<ReturnType<typeof evaluateDiagnostic> | null>(null);

  useEffect(() => {
    fetch('/api/roadmap')
      .then((r) => r.json())
      .then((d) => {
        if (d.ok && d.plan) {
          setCompleted(d.plan.completedMilestones || []);
          if (d.plan.recommendedStageId) setRecommendedStageId(d.plan.recommendedStageId);
          if (d.plan.diagnosticScore !== undefined) setDiagnosticScore(d.plan.diagnosticScore);
          if (d.plan.weeklyHours) setWeeklyHours(d.plan.weeklyHours);
        }
      })
      .catch(() => {});
  }, []);

  const persistPlan = async (patch: {
    completedMilestones?: string[];
    diagnosticScore?: number;
    recommendedStageId?: string;
    weeklyHours?: number;
  }) => {
    try {
      const res = await fetch('/api/roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      if (res.ok) {
        setSavedBanner('Прогресс зашифрован (AES-256-GCM) и сохранён в PostgreSQL');
        setTimeout(() => setSavedBanner(null), 3000);
      }
    } catch {
      // Guest mode — still works locally
    }
  };

  const toggleMilestone = (id: string) => {
    const next = completed.includes(id)
      ? completed.filter((m) => m !== id)
      : [...completed, id];
    setCompleted(next);
    persistPlan({ completedMilestones: next });
  };

  const finishDiagnostic = () => {
    const result = evaluateDiagnostic(diagAnswers);
    setDiagResult(result);
    setRecommendedStageId(result.recommendedStageId);
    setDiagnosticScore(result.estimatedScore);
    persistPlan({
      diagnosticScore: result.estimatedScore,
      recommendedStageId: result.recommendedStageId,
    });
  };

  const totalMilestones = ROADMAP_STAGES.reduce((acc, s) => acc + s.milestones.length, 0);
  const totalHours = ROADMAP_STAGES.reduce(
    (acc, s) => acc + s.milestones.reduce((mAcc, m) => mAcc + m.estimatedHours, 0),
    0
  );
  const remainingHours = ROADMAP_STAGES.reduce(
    (acc, s) =>
      acc +
      s.milestones
        .filter((m) => !completed.includes(m.id))
        .reduce((mAcc, m) => mAcc + m.estimatedHours, 0),
    0
  );
  const estimatedWeeks = Math.max(1, Math.ceil(remainingHours / Math.max(1, weeklyHours)));
  const pct = Math.round((completed.length / totalMilestones) * 100);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-lab-900 to-slate-950 p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
              <Compass className="h-3.5 w-3.5" />
              <span>Отдельная пошаговая программа • Учебная линия В. В. Еремина (8→9→10→11→ЕГЭ)</span>
            </div>
            <h1 className="mt-3 text-2xl sm:text-4xl font-extrabold text-white">
              Дорожная карта: от Базы (0) до 100 баллов ЕГЭ
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-300">
              Пройдите входную диагностику из 12 вопросов — система определит вашу точную стартовую ступень
              и рассчитает персональный график подготовки до экзамена.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowDiagnostic((v) => !v)}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg hover:opacity-95 transition"
          >
            <Sparkles className="h-4 w-4" />
            {showDiagnostic ? 'Скрыть диагностику' : 'Пройти входную диагностику (12 вопросов)'}
          </button>
        </div>

        {/* Summary Metrics & Weekly Pace */}
        <div className="mt-6 grid gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-slate-800 bg-lab-950/70 p-4">
            <div className="text-xs text-slate-400">Выполнено этапов</div>
            <div className="mt-1 text-2xl font-extrabold text-white">
              {completed.length} / {totalMilestones} <span className="text-sm text-cyan-400">({pct}%)</span>
            </div>
            <div className="mt-2 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400" style={{ width: `${pct}%` }} />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-lab-950/70 p-4">
            <div className="text-xs text-slate-400">Стартовый прогноз (диагностика)</div>
            <div className="mt-1 text-2xl font-extrabold text-emerald-400">
              {diagnosticScore !== null ? `${diagnosticScore} баллов` : 'Не пройдена'}
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              {recommendedStageId ? `Рекомендуемая ступень подсвечена ниже` : 'Нажмите кнопку диагностики выше'}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-lab-950/70 p-4">
            <div className="text-xs text-slate-400">Ваш темп: {weeklyHours} ч / нед.</div>
            <input
              type="range"
              min={2}
              max={20}
              value={weeklyHours}
              onChange={(e) => {
                const v = Number(e.target.value);
                setWeeklyHours(v);
                persistPlan({ weeklyHours: v });
              }}
              className="mt-2 w-full accent-cyan-400"
            />
            <div className="text-[11px] text-slate-400 mt-1">Всего в программе: {totalHours} ч</div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-lab-950/70 p-4">
            <div className="text-xs text-slate-400">До полной готовности на 90–100</div>
            <div className="mt-1 text-2xl font-extrabold text-amber-400">~{estimatedWeeks} нед.</div>
            <div className="text-[11px] text-slate-400 mt-1">Осталось {remainingHours} учебных часов</div>
          </div>
        </div>

        {savedBanner && (
          <div className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300">
            🔒 {savedBanner}
          </div>
        )}
      </div>

      {/* Diagnostic Assessment Drawer */}
      {showDiagnostic && (
        <section className="rounded-3xl border border-cyan-500/40 bg-lab-900/95 p-6 space-y-6 shadow-2xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Target className="h-5 w-5 text-cyan-400" />
                Входная диагностика уровня (от 8 класса до задачи №34)
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Ответьте на 12 вопросов без подсказок — наставник определит пробелы и стартовую ступень.
              </p>
            </div>
            <div className="text-xs font-mono text-cyan-300">
              Отвечено: {Object.keys(diagAnswers).length} / {DIAGNOSTIC_QUESTIONS.length}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {DIAGNOSTIC_QUESTIONS.map((q, idx) => {
              const selected = diagAnswers[q.id];
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-800 bg-lab-950/80 p-4 space-y-2.5"
                >
                  <div className="text-[11px] font-semibold text-cyan-400">
                    Вопрос {idx + 1} • {q.topicLabel}
                  </div>
                  <div className="text-sm font-semibold text-white">{q.question}</div>
                  <div className="space-y-1.5">
                    {q.options.map((opt, optIdx) => {
                      const isChosen = selected === optIdx;
                      const isCorrect = diagResult && optIdx === q.correctIndex;
                      const isWrongChosen = diagResult && isChosen && optIdx !== q.correctIndex;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setDiagAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                          className={`w-full text-left rounded-xl border px-3 py-2 text-xs transition ${
                            isCorrect
                              ? 'border-emerald-500 bg-emerald-500/20 text-emerald-200 font-semibold'
                              : isWrongChosen
                                ? 'border-rose-500 bg-rose-500/20 text-rose-200'
                                : isChosen
                                  ? 'border-cyan-400 bg-cyan-500/15 text-cyan-200 font-semibold'
                                  : 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-600'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {diagResult && (
                    <div className="text-xs text-slate-400 pt-1 border-t border-slate-800">
                      💡 {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={finishDiagnostic}
              className="rounded-xl bg-cyan-500 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-400 transition"
            >
              Завершить диагностику и получить маршрут
            </button>

            {diagResult && (
              <div className="rounded-2xl border border-emerald-500/40 bg-emerald-950/40 p-4 flex-1 min-w-[260px]">
                <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
                  <Award className="h-4 w-4" />
                  <span>
                    Результат: {diagResult.correctCount}/{diagResult.totalCount} • Прогноз: ~{diagResult.estimatedScore} б.
                  </span>
                </div>
                <div className="text-xs text-white mt-1 font-semibold">{diagResult.levelTitle}</div>
                {diagResult.weakAreas.length > 0 && (
                  <div className="text-[11px] text-slate-300 mt-1.5">
                    Зоны роста: {diagResult.weakAreas.slice(0, 4).join(' • ')}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 5 Stages Roadmap */}
      <div className="space-y-6">
        {ROADMAP_STAGES.map((stage) => {
          const isRecommended = recommendedStageId === stage.id;
          const stageDone = stage.milestones.filter((m) => completed.includes(m.id)).length;
          return (
            <section
              key={stage.id}
              className={`rounded-3xl border p-6 transition ${
                isRecommended
                  ? 'border-cyan-400 bg-lab-900/95 shadow-xl shadow-cyan-500/10'
                  : 'border-slate-800 bg-lab-900/70'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex rounded-full bg-gradient-to-r ${stage.color} px-3 py-0.5 text-xs font-extrabold text-slate-950`}
                    >
                      {stage.targetScoreRange}
                    </span>
                    <span className="text-xs font-medium text-slate-400">{stage.textbookSeries}</span>
                    {isRecommended && (
                      <span className="rounded-full bg-cyan-500/20 border border-cyan-400/50 px-2.5 py-0.5 text-xs font-bold text-cyan-300">
                        ★ Ваша точка старта
                      </span>
                    )}
                  </div>
                  <h2 className="mt-2 text-xl font-extrabold text-white">{stage.title}</h2>
                  <p className="mt-1 text-sm text-slate-300 max-w-3xl">{stage.description}</p>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-400">Прогресс ступени</div>
                  <div className="text-lg font-extrabold text-cyan-300">
                    {stageDone} / {stage.milestones.length}
                  </div>
                </div>
              </div>

              <div className="mt-5 grid gap-3">
                {stage.milestones.map((ms) => {
                  const isDone = completed.includes(ms.id);
                  return (
                    <div
                      key={ms.id}
                      className={`rounded-2xl border p-4 transition ${
                        isDone
                          ? 'border-emerald-500/40 bg-emerald-950/20'
                          : 'border-slate-800 bg-lab-950/70 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          onClick={() => toggleMilestone(ms.id)}
                          className="mt-0.5 text-cyan-400 hover:scale-110 transition"
                          aria-label="Отметить этап"
                        >
                          {isDone ? (
                            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                          ) : (
                            <Circle className="h-5 w-5 text-slate-500" />
                          )}
                        </button>

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className={`text-sm sm:text-base font-bold ${isDone ? 'text-emerald-300 line-through' : 'text-white'}`}>
                              {ms.title}
                            </h3>
                            <span className="text-xs font-mono text-slate-400">~{ms.estimatedHours} ч</span>
                          </div>
                          <div className="text-xs text-slate-400 mt-0.5">📚 {ms.textbookSource}</div>
                          <div className="text-xs text-slate-300 mt-1.5">🎯 {ms.outcome}</div>

                          <div className="mt-3 flex flex-wrap gap-2">
                            {ms.theoryModuleIds[0] && (
                              <Link
                                href={`/theory?module=${ms.theoryModuleIds[0]}`}
                                className="inline-flex items-center gap-1 rounded-lg bg-indigo-500/15 border border-indigo-500/30 px-2.5 py-1 text-xs font-semibold text-indigo-300 hover:bg-indigo-500/25"
                              >
                                <BookOpen className="h-3.5 w-3.5" />
                                Учить теорию
                              </Link>
                            )}
                            {ms.animationIds[0] && (
                              <Link
                                href={`/animations?id=${ms.animationIds[0]}`}
                                className="inline-flex items-center gap-1 rounded-lg bg-amber-500/15 border border-amber-500/30 px-2.5 py-1 text-xs font-semibold text-amber-300 hover:bg-amber-500/25"
                              >
                                <FlaskConical className="h-3.5 w-3.5" />
                                Анимация процесса
                              </Link>
                            )}
                            {ms.fipiLines[0] && (
                              <Link
                                href={`/fipi?line=${ms.fipiLines[0]}`}
                                className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-1 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25"
                              >
                                <ClipboardCheck className="h-3.5 w-3.5" />
                                Практика ФИПИ ({ms.fipiLines.slice(0, 4).map((l) => `№${l}`).join(', ')})
                              </Link>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
