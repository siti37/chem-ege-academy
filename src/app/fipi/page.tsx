'use client';

import React, { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  AlertCircle,
  BookOpen,
  Bot,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Clock,
  FlaskConical,
  HelpCircle,
  Send,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { EXAM_ERAS, FIPI_LINES, type ExamEra } from '@/data/fipi-meta';
import { FIPI_TASKS, type FipiTask } from '@/data/fipi-tasks';
import { primaryToTestScore } from '@/data/reference';
import type { GradeResult, TutorAnalysisResult } from '@/lib/tutor';

function FipiBankContent() {
  const searchParams = useSearchParams();
  const initialLineParam = searchParams.get('line');

  const [activeTab, setActiveTab] = useState<'bank' | 'tutor' | 'exam'>('bank');

  // Filters
  const [selectedEra, setSelectedEra] = useState<ExamEra | 'all'>('all');
  const [selectedLine, setSelectedLine] = useState<number | 'all'>(
    initialLineParam ? Number(initialLineParam) : 'all'
  );
  const [selectedSection, setSelectedSection] = useState<string>('all');
  const [activeTaskId, setActiveTaskId] = useState<string>(FIPI_TASKS[0].id);

  // Per-task interactive state
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [grades, setGrades] = useState<Record<string, GradeResult & { saved?: boolean }>>({});
  const [revealedSteps, setRevealedSteps] = useState<Record<string, number>>({});
  const [showDistractors, setShowDistractors] = useState<Record<string, boolean>>({});
  const [showModelSolution, setShowModelSolution] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);

  // Free-form Chemistry Tutor state
  const [tutorQuery, setTutorQuery] = useState('Cr');
  const [tutorMode, setTutorMode] = useState<'auto' | 'hydrolysis' | 'electrolysis'>('auto');
  const [tutorResult, setTutorResult] = useState<TutorAnalysisResult | null>(null);
  const [tutorLoading, setTutorLoading] = useState(false);

  // Timed Express Exam Simulator (10 tasks across Part 1 & Part 2)
  const examTasks = useMemo(() => {
    const pickedLines = [1, 2, 4, 5, 7, 12, 20, 21, 22, 23, 26, 29];
    return pickedLines
      .map((l) => FIPI_TASKS.find((t) => t.fipiLine === l))
      .filter((t): t is FipiTask => Boolean(t));
  }, []);
  const [examStarted, setExamStarted] = useState(false);
  const [examSeconds, setExamSeconds] = useState(45 * 60);
  const [examFinished, setExamFinished] = useState(false);
  const [examSummary, setExamSummary] = useState<{
    earned: number;
    max: number;
    scaledTestScore: number;
  } | null>(null);

  useEffect(() => {
    if (initialLineParam) {
      const n = Number(initialLineParam);
      if (n >= 1 && n <= 34) {
        setSelectedLine(n);
        const match = FIPI_TASKS.find((t) => t.fipiLine === n);
        if (match) setActiveTaskId(match.id);
      }
    }
  }, [initialLineParam]);

  useEffect(() => {
    if (!examStarted || examFinished) return;
    const id = setInterval(() => {
      setExamSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [examStarted, examFinished]);

  const filteredTasks = useMemo(() => {
    return FIPI_TASKS.filter((t) => {
      if (selectedEra !== 'all' && t.era !== selectedEra) return false;
      if (selectedLine !== 'all' && t.fipiLine !== selectedLine) return false;
      if (selectedSection !== 'all' && t.section !== selectedSection) return false;
      return true;
    });
  }, [selectedEra, selectedLine, selectedSection]);

  const activeTask =
    filteredTasks.find((t) => t.id === activeTaskId) || filteredTasks[0] || FIPI_TASKS[0];
  const activeLineMeta = FIPI_LINES.find((l) => l.line === activeTask.fipiLine);

  const checkAnswer = async (task: FipiTask) => {
    setSubmitting(true);
    try {
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          taskId: task.id,
          userAnswer: answers[task.id] || '',
        }),
      });
      const data = await res.json();
      if (data.ok) {
        setGrades((prev) => ({
          ...prev,
          [task.id]: { ...data.grade, saved: data.savedToEncryptedDb },
        }));
      }
    } finally {
      setSubmitting(false);
    }
  };

  const runFreeTutor = async (customQuery?: string, customMode?: 'auto' | 'hydrolysis' | 'electrolysis') => {
    const q = (customQuery ?? tutorQuery).trim();
    const m = customMode ?? tutorMode;
    if (!q) return;
    setTutorLoading(true);
    try {
      const res = await fetch('/api/tutor/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: q, mode: m === 'auto' ? undefined : m }),
      });
      const data = await res.json();
      if (data.ok) setTutorResult(data.result);
    } finally {
      setTutorLoading(false);
    }
  };

  const finishExam = async () => {
    let earned = 0;
    let max = 0;
    for (const task of examTasks) {
      max += task.maxPoints;
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taskId: task.id, userAnswer: answers[task.id] || '' }),
      });
      const d = await res.json();
      if (d.ok) {
        earned += d.grade.earnedPoints;
        setGrades((prev) => ({
          ...prev,
          [task.id]: { ...d.grade, saved: d.savedToEncryptedDb },
        }));
      }
    }
    // Scale proportionally to 56 primary points -> official FIPI 100 scale
    const projectedPrimary = Math.round((earned / Math.max(1, max)) * 56);
    setExamSummary({
      earned,
      max,
      scaledTestScore: primaryToTestScore(projectedPrimary),
    });
    setExamFinished(true);
  };

  const revealedCount = revealedSteps[activeTask.id] || 0;
  const activeGrade = grades[activeTask.id];

  return (
    <div className="space-y-6">
      {/* Header & Mode Switcher */}
      <div className="rounded-3xl border border-slate-800 bg-lab-900/90 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
              <ClipboardCheck className="h-3.5 w-3.5" />
              <span>Все 34 линии КИМ ФИПИ (№1–№34) • Архив всех эпох ЕГЭ 2009–2026</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Банк заданий ФИПИ и Умный пошаговый разборщик
            </h1>
            <p className="text-sm text-slate-300 mt-1.5 max-w-3xl">
              Решайте задания по линиям №1–34 и эпохам экзамена (от классических A/B/C 2009–2016 до актуальных КИМ 2025–2026),
              разбирайте каждое решение шаг за шагом с наставником и тренируйтесь в режиме пробника.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {[
            { id: 'bank', label: 'Банк заданий ФИПИ (№1–34)', icon: ClipboardCheck },
            { id: 'tutor', label: 'Свободный разборщик по химии', icon: Bot },
            { id: 'exam', label: 'Пробник КИМ ЕГЭ на время', icon: Clock },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as 'bank' | 'tutor' | 'exam')}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold border transition ${
                  activeTab === tab.id
                    ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                    : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:border-cyan-500/40'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ======================== TAB 1: FIPI BANK + STEP TUTOR ======================== */}
      {activeTab === 'bank' && (
        <div className="space-y-6">
          {/* Historical Eras Strip */}
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            <button
              type="button"
              onClick={() => setSelectedEra('all')}
              className={`rounded-2xl border p-3 text-left transition ${
                selectedEra === 'all'
                  ? 'border-cyan-400 bg-cyan-500/15'
                  : 'border-slate-800 bg-lab-900/70 hover:border-slate-700'
              }`}
            >
              <div className="text-xs font-bold text-cyan-300">2009–2026</div>
              <div className="text-xs font-semibold text-white mt-0.5">Все годы ЕГЭ</div>
              <div className="text-[11px] text-slate-400 mt-0.5">Полный архив ({FIPI_TASKS.length} заданий)</div>
            </button>
            {EXAM_ERAS.map((era) => (
              <button
                key={era.id}
                type="button"
                onClick={() => setSelectedEra(era.id)}
                className={`rounded-2xl border p-3 text-left transition ${
                  selectedEra === era.id
                    ? 'border-cyan-400 bg-cyan-500/15'
                    : 'border-slate-800 bg-lab-900/70 hover:border-slate-700'
                }`}
              >
                <div className="text-xs font-bold text-emerald-400">{era.label}</div>
                <div className="text-xs font-semibold text-white mt-0.5 line-clamp-1">{era.title}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">{era.taskCount}</div>
              </button>
            ))}
          </div>

          {/* All 34 FIPI Lines Selector Matrix */}
          <div className="rounded-2xl border border-slate-800 bg-lab-900/80 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold text-slate-300">
                Быстрый выбор линии КИМ ФИПИ (№1–28 Часть 1 • №29–34 Часть 2):
              </div>
              <div className="flex flex-wrap gap-1.5 text-xs">
                {[
                  ['all', 'Все разделы'],
                  ['general', 'Общая'],
                  ['inorganic', 'Неорганика'],
                  ['organic', 'Органика'],
                  ['calculations', 'Задачи'],
                ].map(([sec, lbl]) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => setSelectedSection(sec)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold border ${
                      selectedSection === sec
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                        : 'bg-slate-800 text-slate-300 border-slate-700'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedLine('all')}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold border ${
                  selectedLine === 'all'
                    ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                    : 'bg-slate-800 text-slate-300 border-slate-700'
                }`}
              >
                Все 34
              </button>
              {FIPI_LINES.map((fl) => {
                const isPart2 = fl.part === 2;
                const active = selectedLine === fl.line;
                return (
                  <button
                    key={fl.line}
                    type="button"
                    onClick={() => {
                      setSelectedLine(fl.line);
                      const first = FIPI_TASKS.find((t) => t.fipiLine === fl.line);
                      if (first) setActiveTaskId(first.id);
                    }}
                    title={`Линия №${fl.line}: ${fl.title}`}
                    className={`h-7 min-w-[34px] rounded-lg px-1.5 text-xs font-mono font-bold border transition ${
                      active
                        ? 'bg-cyan-500 text-slate-950 border-cyan-300'
                        : isPart2
                          ? 'bg-rose-950/50 text-rose-300 border-rose-500/30 hover:border-rose-400'
                          : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:border-cyan-500/40'
                    }`}
                  >
                    {fl.line}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Task List + Interactive Solving & Tutor Workspace */}
          <div className="grid gap-6 lg:grid-cols-12 items-start">
            {/* Left List */}
            <aside className="lg:col-span-4 space-y-2 max-h-[75vh] overflow-y-auto pr-1">
              {filteredTasks.length === 0 ? (
                <div className="rounded-2xl border border-slate-800 bg-lab-900 p-4 text-xs text-slate-400">
                  По выбранным фильтрам заданий нет. Нажмите «Все годы ЕГЭ» или «Все 34».
                </div>
              ) : (
                filteredTasks.map((task) => {
                  const active = task.id === activeTask.id;
                  const g = grades[task.id];
                  return (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => setActiveTaskId(task.id)}
                      className={`w-full text-left rounded-2xl border p-3.5 transition ${
                        active
                          ? 'border-cyan-400 bg-cyan-500/10'
                          : 'border-slate-800 bg-lab-900/70 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span
                          className={`font-mono font-bold px-2 py-0.5 rounded ${
                            task.part === 2
                              ? 'bg-rose-500/20 text-rose-300'
                              : 'bg-cyan-500/20 text-cyan-300'
                          }`}
                        >
                          Линия №{task.fipiLine} • {task.year}
                        </span>
                        <span className="text-slate-400">
                          {g ? (g.isCorrect ? '✅ Верно' : `⚠️ ${g.earnedPoints}/${g.maxPoints} б.`) : `${task.maxPoints} б.`}
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-white mt-1.5 line-clamp-2">
                        {task.prompt}
                      </div>
                    </button>
                  );
                })
              )}
            </aside>

            {/* Right Active Task & Step-by-Step Tutor */}
            <div className="lg:col-span-8 space-y-5">
              <div className="rounded-3xl border border-slate-800 bg-lab-900/90 p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-cyan-500/20 border border-cyan-500/40 px-2.5 py-1 text-xs font-bold text-cyan-300">
                      {activeTask.sourceBadge}
                    </span>
                    <span className="rounded-lg bg-slate-800 px-2.5 py-1 text-xs text-slate-300">
                      {activeTask.difficulty} • макс. {activeTask.maxPoints} б.
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/theory?module=${activeTask.linkedTheoryId}`}
                      className="text-xs font-semibold text-indigo-300 hover:underline inline-flex items-center gap-1"
                    >
                      <BookOpen className="h-3.5 w-3.5" /> Теория
                    </Link>
                    <Link
                      href={`/animations?id=${activeTask.linkedAnimationId}`}
                      className="text-xs font-semibold text-amber-300 hover:underline inline-flex items-center gap-1"
                    >
                      <FlaskConical className="h-3.5 w-3.5" /> Анимация
                    </Link>
                  </div>
                </div>

                {/* Task Prompt */}
                <div className="text-sm sm:text-base text-white leading-relaxed whitespace-pre-line font-medium">
                  {activeTask.prompt}
                </div>

                {/* Items List */}
                {activeTask.items && (
                  <div className="grid sm:grid-cols-2 gap-2 rounded-2xl border border-slate-800 bg-lab-950/80 p-4 text-sm font-mono text-slate-200">
                    {activeTask.items.map((it) => (
                      <div key={it} className="py-0.5">
                        {it}
                      </div>
                    ))}
                  </div>
                )}

                {/* Matching Columns */}
                {activeTask.matchLeft && activeTask.matchRight && (
                  <div className="grid sm:grid-cols-2 gap-4 rounded-2xl border border-slate-800 bg-lab-950/80 p-4 text-xs sm:text-sm">
                    <div className="space-y-1.5">
                      <div className="font-bold text-cyan-400 uppercase text-[11px]">Условие (А, Б, В...)</div>
                      {activeTask.matchLeft.map((l) => (
                        <div key={l} className="font-mono text-white">
                          {l}
                        </div>
                      ))}
                    </div>
                    <div className="space-y-1.5">
                      <div className="font-bold text-emerald-400 uppercase text-[11px]">Варианты (1, 2, 3...)</div>
                      {activeTask.matchRight.map((r) => (
                        <div key={r} className="font-mono text-slate-200">
                          {r}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Answer Input */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-semibold text-slate-400">
                    {activeTask.format === 'open'
                      ? 'Ваш развёрнутый ответ (уравнения, баланс, расчёт — наставник проверит по критериям ФИПИ):'
                      : activeTask.format === 'number'
                        ? 'Введите числовой ответ:'
                        : `Введите последовательность цифр без пробелов (${activeTask.orderMatters ? 'порядок СТРОГО важен!' : 'порядок не важен'}):`}
                  </label>
                  {activeTask.format === 'open' ? (
                    <textarea
                      rows={4}
                      value={answers[activeTask.id] || ''}
                      onChange={(e) =>
                        setAnswers((prev) => ({ ...prev, [activeTask.id]: e.target.value }))
                      }
                      placeholder="Запишите уравнения реакций, электронный баланс или итоговый ответ..."
                      className="w-full rounded-xl border border-slate-700 bg-lab-950 px-4 py-3 text-sm font-mono text-white focus:border-cyan-400 focus:outline-none"
                    />
                  ) : (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={answers[activeTask.id] || ''}
                        onChange={(e) =>
                          setAnswers((prev) => ({ ...prev, [activeTask.id]: e.target.value }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') checkAnswer(activeTask);
                        }}
                        placeholder="Например: 13 или 1234"
                        className="flex-1 rounded-xl border border-slate-700 bg-lab-950 px-4 py-2.5 text-sm font-mono text-white focus:border-cyan-400 focus:outline-none"
                      />
                      <button
                        type="button"
                        disabled={submitting}
                        onClick={() => checkAnswer(activeTask)}
                        className="rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:opacity-95 transition disabled:opacity-50"
                      >
                        Проверить
                      </button>
                    </div>
                  )}
                  {activeTask.format === 'open' && (
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => checkAnswer(activeTask)}
                      className="rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:opacity-95 transition"
                    >
                      Проверить по критериям ФИПИ
                    </button>
                  )}
                </div>

                {/* Grading & Diagnostic Feedback */}
                {activeGrade && (
                  <div
                    className={`rounded-2xl border p-4 space-y-2 ${
                      activeGrade.isCorrect
                        ? 'border-emerald-500/50 bg-emerald-950/30'
                        : 'border-rose-500/50 bg-rose-950/30'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="font-bold text-sm text-white flex items-center gap-2">
                        {activeGrade.isCorrect ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                        ) : (
                          <AlertCircle className="h-5 w-5 text-rose-400" />
                        )}
                        {activeGrade.feedbackTitle}
                      </div>
                      {activeGrade.saved && (
                        <span className="text-[11px] font-mono text-emerald-300">
                          🔒 Зашифровано в PostgreSQL
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-200">{activeGrade.feedbackMessage}</p>
                    <ul className="list-disc pl-5 text-xs text-slate-300 space-y-1">
                      {activeGrade.diagnosticTips.map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* ================= INTERACTIVE STEP-BY-STEP TUTOR ================= */}
                <div className="rounded-2xl border border-cyan-500/30 bg-lab-950/90 p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-cyan-300">
                      <Bot className="h-4 w-4" />
                      <span>Наставник: пошаговый разбор задания</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedSteps((prev) => ({
                            ...prev,
                            [activeTask.id]: Math.min(
                              activeTask.tutorSteps.length,
                              (prev[activeTask.id] || 0) + 1
                            ),
                          }))
                        }
                        disabled={revealedCount >= activeTask.tutorSteps.length}
                        className="inline-flex items-center gap-1 rounded-lg bg-cyan-500/20 border border-cyan-500/40 px-3 py-1.5 text-xs font-bold text-cyan-300 hover:bg-cyan-500/30 disabled:opacity-40"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        {revealedCount === 0
                          ? 'Открыть Шаг 1'
                          : revealedCount < activeTask.tutorSteps.length
                            ? `Следующий шаг (${revealedCount + 1}/${activeTask.tutorSteps.length})`
                            : 'Все шаги открыты'}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedSteps((prev) => ({
                            ...prev,
                            [activeTask.id]: activeTask.tutorSteps.length,
                          }))
                        }
                        className="rounded-lg bg-slate-800 border border-slate-700 px-2.5 py-1.5 text-xs text-slate-300 hover:text-white"
                      >
                        Весь разбор
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setShowDistractors((prev) => ({
                            ...prev,
                            [activeTask.id]: !prev[activeTask.id],
                          }))
                        }
                        className="inline-flex items-center gap-1 rounded-lg bg-amber-500/15 border border-amber-500/40 px-2.5 py-1.5 text-xs font-semibold text-amber-300"
                      >
                        <HelpCircle className="h-3.5 w-3.5" />
                        Почему не другие?
                      </button>
                      {activeTask.modelSolution && (
                        <button
                          type="button"
                          onClick={() =>
                            setShowModelSolution((prev) => ({
                              ...prev,
                              [activeTask.id]: !prev[activeTask.id],
                            }))
                          }
                          className="rounded-lg bg-emerald-500/15 border border-emerald-500/40 px-2.5 py-1.5 text-xs font-semibold text-emerald-300"
                        >
                          Эталон ФИПИ
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Universal Algorithm for this FIPI Line */}
                  {activeLineMeta && (
                    <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3 text-xs">
                      <div className="font-semibold text-slate-400 mb-1">
                        Алгоритм линии №{activeLineMeta.line} ({activeLineMeta.title}):
                      </div>
                      <ol className="list-decimal pl-4 text-slate-300 space-y-0.5">
                        {activeLineMeta.algorithm.map((a) => (
                          <li key={a}>{a}</li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {/* Progressive Steps */}
                  {revealedCount > 0 && (
                    <div className="space-y-2.5">
                      {activeTask.tutorSteps.slice(0, revealedCount).map((step, idx) => (
                        <div
                          key={step.title}
                          className="rounded-xl border border-slate-800 bg-slate-900/90 p-3.5 space-y-1"
                        >
                          <div className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                            <ChevronRight className="h-3.5 w-3.5" />
                            Шаг {idx + 1}. {step.title}
                          </div>
                          <div className="text-xs text-amber-300/90">💡 Подсказка: {step.hint}</div>
                          <div className="text-xs text-slate-200 leading-relaxed">{step.detail}</div>
                        </div>
                      ))}
                      {revealedCount === activeTask.tutorSteps.length && (
                        <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 px-3.5 py-2 text-xs font-bold text-emerald-300">
                          Ключ ФИПИ: <span className="font-mono">{activeTask.correctAnswer}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Distractor Analysis */}
                  {showDistractors[activeTask.id] && (
                    <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-3.5 space-y-1">
                      <div className="text-xs font-bold text-amber-300">
                        Анализ ловушек и неверных вариантов:
                      </div>
                      <ul className="list-disc pl-4 text-xs text-slate-200 space-y-1">
                        {activeTask.distractorAnalysis.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Model Part 2 Solution */}
                  {showModelSolution[activeTask.id] && activeTask.modelSolution && (
                    <pre className="rounded-xl border border-emerald-500/30 bg-slate-950 p-4 text-xs font-mono text-emerald-200 whitespace-pre-wrap overflow-x-auto leading-relaxed">
                      {activeTask.modelSolution}
                    </pre>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================== TAB 2: FREE CHEMISTRY TUTOR ======================== */}
      {activeTab === 'tutor' && (
        <div className="rounded-3xl border border-slate-800 bg-lab-900/90 p-6 space-y-5">
          <div>
            <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
              <Bot className="h-5 w-5 text-cyan-400" />
              Свободный химический разборщик (формулы, атомы, гидролиз, электролиз)
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Введите формулу любого вещества, элемент, соль или правило — наставник разберёт его по шагам по стандартам ЕГЭ.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                ['auto', 'Авто-разбор (элемент / формула / тема)'],
                ['hydrolysis', 'Разбор гидролиза соли (pH, №21)'],
                ['electrolysis', 'Разбор электролиза раствора (№20)'],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => setTutorMode(m)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold border ${
                  tutorMode === m
                    ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                    : 'bg-slate-800 text-slate-300 border-slate-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={tutorQuery}
              onChange={(e) => setTutorQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') runFreeTutor();
              }}
              placeholder="Например: Cr, H2SO4, CuSO4*5H2O, Na2CO3, Марковников, KMnO4..."
              className="flex-1 rounded-xl border border-slate-700 bg-lab-950 px-4 py-3 text-sm font-mono text-white focus:border-cyan-400 focus:outline-none"
            />
            <button
              type="button"
              disabled={tutorLoading}
              onClick={() => runFreeTutor()}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 hover:opacity-95"
            >
              <Send className="h-4 w-4" />
              Разобрать
            </button>
          </div>

          {/* Quick Examples */}
          <div className="flex flex-wrap gap-1.5 text-xs">
            <span className="text-slate-400 py-1">Быстрые примеры:</span>
            {[
              { q: 'Cr', m: 'auto' as const, label: 'Атом Cr (проскок)' },
              { q: 'CuSO4*5H2O', m: 'auto' as const, label: 'M(CuSO₄·5H₂O)' },
              { q: 'Na2CO3', m: 'hydrolysis' as const, label: 'Гидролиз Na₂CO₃' },
              { q: 'AlCl3', m: 'hydrolysis' as const, label: 'Гидролиз AlCl₃' },
              { q: 'CuSO4', m: 'electrolysis' as const, label: 'Электролиз CuSO₄' },
              { q: 'KF', m: 'electrolysis' as const, label: 'Электролиз KF' },
              { q: 'KMnO4', m: 'auto' as const, label: 'Среды KMnO₄' },
              { q: 'Марковников', m: 'auto' as const, label: 'Правило Марковникова' },
            ].map((ex) => (
              <button
                key={ex.label}
                type="button"
                onClick={() => {
                  setTutorQuery(ex.q);
                  setTutorMode(ex.m);
                  runFreeTutor(ex.q, ex.m);
                }}
                className="rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-slate-200 hover:border-cyan-400"
              >
                {ex.label}
              </button>
            ))}
          </div>

          {tutorResult && (
            <div className="rounded-2xl border border-cyan-500/40 bg-lab-950/90 p-5 space-y-4">
              <div>
                <h3 className="text-lg font-extrabold text-cyan-300">{tutorResult.title}</h3>
                <p className="text-sm text-white mt-1">{tutorResult.summary}</p>
              </div>
              <div className="space-y-2.5">
                {tutorResult.steps.map((s) => (
                  <div key={s.title} className="rounded-xl border border-slate-800 bg-slate-900/90 p-3.5">
                    <div className="text-xs font-bold text-emerald-400">{s.title}</div>
                    <div className="text-xs sm:text-sm text-slate-200 mt-1">{s.body}</div>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-amber-500/30 bg-amber-950/25 p-3 text-xs text-amber-200">
                ⚡ Совет для ЕГЭ: {tutorResult.egeTip}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ======================== TAB 3: TIMED EXPRESS EXAM SIMULATOR ======================== */}
      {activeTab === 'exam' && (
        <div className="rounded-3xl border border-slate-800 bg-lab-900/90 p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
                <Trophy className="h-5 w-5 text-amber-400" />
                Экспресс-пробник КИМ ФИПИ ({examTasks.length} ключевых линий)
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Решите вариант на время и получите перевод баллов по официальной 100-балльной шкале ФИПИ.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-xl border border-slate-700 bg-lab-950 px-4 py-2 font-mono text-sm font-bold text-cyan-300">
                ⏱ {Math.floor(examSeconds / 60)}:{String(examSeconds % 60).padStart(2, '0')}
              </div>
              {!examStarted ? (
                <button
                  type="button"
                  onClick={() => {
                    setExamStarted(true);
                    setExamFinished(false);
                    setExamSummary(null);
                  }}
                  className="rounded-xl bg-emerald-500 px-5 py-2 text-sm font-bold text-slate-950 hover:bg-emerald-400"
                >
                  Начать пробник
                </button>
              ) : (
                !examFinished && (
                  <button
                    type="button"
                    onClick={finishExam}
                    className="rounded-xl bg-amber-500 px-5 py-2 text-sm font-bold text-slate-950 hover:bg-amber-400"
                  >
                    Сдать вариант
                  </button>
                )
              )}
            </div>
          </div>

          {examSummary && (
            <div className="rounded-2xl border border-emerald-500/50 bg-emerald-950/30 p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs text-emerald-300 font-bold uppercase">Результат пробного КИМ ЕГЭ</div>
                <div className="text-2xl font-extrabold text-white mt-1">
                  Набрано {examSummary.earned} из {examSummary.max} перв. баллов → Прогноз: {examSummary.scaledTestScore} / 100 тестовых!
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('bank')}
                className="rounded-xl bg-cyan-500 px-4 py-2 text-xs font-bold text-slate-950"
              >
                Перейти к разбору ошибок
              </button>
            </div>
          )}

          {examStarted && (
            <div className="space-y-4">
              {examTasks.map((t, idx) => (
                <div key={t.id} className="rounded-2xl border border-slate-800 bg-lab-950/80 p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-cyan-400">
                      Задание {idx + 1} (Линия №{t.fipiLine} ФИПИ, {t.maxPoints} б.)
                    </span>
                    {examFinished && grades[t.id] && (
                      <span
                        className={
                          grades[t.id].isCorrect ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'
                        }
                      >
                        {grades[t.id].earnedPoints}/{t.maxPoints} б. (ключ: {t.correctAnswer})
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-white whitespace-pre-line">{t.prompt}</div>
                  {t.items && (
                    <div className="text-xs font-mono text-slate-300 grid sm:grid-cols-2 gap-1">
                      {t.items.map((it) => (
                        <div key={it}>{it}</div>
                      ))}
                    </div>
                  )}
                  {t.matchLeft && t.matchRight && (
                    <div className="grid sm:grid-cols-2 gap-2 text-xs font-mono text-slate-300">
                      <div>{t.matchLeft.map((l) => <div key={l}>{l}</div>)}</div>
                      <div>{t.matchRight.map((r) => <div key={r}>{r}</div>)}</div>
                    </div>
                  )}
                  <input
                    type="text"
                    disabled={examFinished}
                    value={answers[t.id] || ''}
                    onChange={(e) => setAnswers((p) => ({ ...p, [t.id]: e.target.value }))}
                    placeholder="Ваш ответ..."
                    className="w-full sm:w-80 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm font-mono text-white"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function FipiPage() {
  return (
    <Suspense fallback={<div className="text-slate-400 p-8">Загрузка банка заданий ФИПИ...</div>}>
      <FipiBankContent />
    </Suspense>
  );
}
