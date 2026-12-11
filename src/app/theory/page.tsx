'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { THEORY_MODULES, TRACK_LABELS, type TheoryTrack } from '@/data/theory';
import ChemAnimationPlayer from '@/components/animations/ChemAnimationPlayer';

function TheoryContent() {
  const searchParams = useSearchParams();
  const initialId = searchParams.get('module') || THEORY_MODULES[0].id;

  const [selectedTrack, setSelectedTrack] = useState<TheoryTrack | 'all'>('all');
  const [activeId, setActiveId] = useState<string>(initialId);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [quizState, setQuizState] = useState<Record<string, number>>({});
  const [saveMsg, setSaveMsg] = useState<string | null>(null);

  useEffect(() => {
    const m = searchParams.get('module');
    if (m && THEORY_MODULES.some((t) => t.id === m)) {
      setActiveId(m);
    }
  }, [searchParams]);

  useEffect(() => {
    fetch('/api/cabinet')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.ok && Array.isArray(d.progress)) {
          setCompletedIds(
            d.progress
              .filter((p: { completed: boolean }) => p.completed)
              .map((p: { topicId: string }) => p.topicId)
          );
        }
      })
      .catch(() => {});
  }, []);

  const filteredModules =
    selectedTrack === 'all'
      ? THEORY_MODULES
      : THEORY_MODULES.filter((m) => m.track === selectedTrack);

  const activeModule = THEORY_MODULES.find((m) => m.id === activeId) || THEORY_MODULES[0];
  const isCompleted = completedIds.includes(activeModule.id);

  const toggleCompleted = async () => {
    const nextDone = !isCompleted;
    setCompletedIds((prev) =>
      nextDone ? [...new Set([...prev, activeModule.id])] : prev.filter((id) => id !== activeModule.id)
    );
    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topicId: activeModule.id, completed: nextDone }),
      });
      if (res.ok) {
        setSaveMsg(nextDone ? 'Тема сохранена в зашифрованный профиль PostgreSQL' : 'Статус темы обновлён');
        setTimeout(() => setSaveMsg(null), 2800);
      } else {
        setSaveMsg('Локально отмечено (войдите в кабинет для сохранения в зашифрованной БД)');
        setTimeout(() => setSaveMsg(null), 3200);
      }
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      {/* Header + Track Filter */}
      <div className="rounded-3xl border border-slate-800 bg-lab-900/90 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 uppercase">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Полный учебник: В. В. Еремин (8–11 кл., ЕГЭ МГУ 2020)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Теория по химии: от Базы до 100 баллов ЕГЭ
            </h1>
          </div>
          <div className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-3 py-1.5">
            Изучено тем: {completedIds.length} / {THEORY_MODULES.length}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedTrack('all')}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold border transition ${
              selectedTrack === 'all'
                ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:border-cyan-500/40'
            }`}
          >
            Все 17 модулей
          </button>
          {(Object.keys(TRACK_LABELS) as TheoryTrack[]).map((tr) => (
            <button
              key={tr}
              type="button"
              onClick={() => {
                setSelectedTrack(tr);
                const first = THEORY_MODULES.find((m) => m.track === tr);
                if (first) setActiveId(first.id);
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold border transition ${
                selectedTrack === tr
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                  : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:border-cyan-500/40'
              }`}
            >
              {TRACK_LABELS[tr].label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split Layout: Module Sidebar + Lesson Content */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-2 lg:sticky lg:top-20 max-h-[78vh] overflow-y-auto pr-1">
          {filteredModules.map((mod) => {
            const active = mod.id === activeModule.id;
            const done = completedIds.includes(mod.id);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setActiveId(mod.id)}
                className={`w-full text-left rounded-2xl border p-3.5 transition ${
                  active
                    ? 'border-cyan-400 bg-cyan-500/10 shadow-lg shadow-cyan-500/10'
                    : 'border-slate-800 bg-lab-900/70 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-cyan-400">{mod.level}</span>
                  {done && <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />}
                </div>
                <div className="text-sm font-bold text-white mt-0.5 leading-snug">{mod.title}</div>
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {mod.fipiLines.slice(0, 5).map((l) => (
                    <span
                      key={l}
                      className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-mono text-slate-300"
                    >
                      №{l}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </aside>

        {/* Active Theory Lesson */}
        <article className="lg:col-span-8 space-y-6">
          <div className="rounded-3xl border border-slate-800 bg-lab-900/85 p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-cyan-400">
                  {activeModule.level} • 📚 {activeModule.textbookRef}
                </div>
                <h2 className="text-2xl font-extrabold text-white mt-1">{activeModule.title}</h2>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">{activeModule.summary}</p>
              </div>
              <button
                type="button"
                onClick={toggleCompleted}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold border transition shrink-0 ${
                  isCompleted
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                    : 'bg-slate-800 border-slate-700 text-slate-200 hover:border-cyan-400'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {isCompleted ? 'Тема изучена ✓' : 'Отметить изученной'}
              </button>
            </div>

            {saveMsg && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
                🔒 {saveMsg}
              </div>
            )}

            {/* Key Formulas Cards */}
            <div className="grid gap-3 sm:grid-cols-2">
              {activeModule.keyFormulas.map((kf) => (
                <div
                  key={kf.label}
                  className="rounded-2xl border border-slate-800 bg-lab-950/90 p-3.5"
                >
                  <div className="text-[11px] font-semibold text-slate-400">{kf.label}</div>
                  <div className="mt-1 font-mono text-xs sm:text-sm font-semibold text-cyan-300">
                    {kf.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Sections */}
            <div className="space-y-6 pt-2">
              {activeModule.sections.map((sec) => (
                <div key={sec.heading} className="space-y-3">
                  <h3 className="text-lg font-bold text-white border-l-4 border-cyan-500 pl-3">
                    {sec.heading}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{sec.content}</p>

                  {sec.equations && (
                    <div className="rounded-2xl border border-slate-800 bg-lab-950 p-4 space-y-1.5 font-mono text-xs sm:text-sm text-emerald-300 overflow-x-auto">
                      {sec.equations.map((eq) => (
                        <div key={eq}>{eq}</div>
                      ))}
                    </div>
                  )}

                  {sec.table && (
                    <div className="overflow-x-auto rounded-2xl border border-slate-800">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-800/80 text-cyan-300">
                          <tr>
                            {sec.table.headers.map((h) => (
                              <th key={h} className="px-3 py-2.5 font-bold">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800 bg-lab-950/70 text-slate-200">
                          {sec.table.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="px-3 py-2.5 align-top">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {sec.callout && (
                    <div
                      className={`rounded-2xl border p-4 text-xs leading-relaxed ${
                        sec.callout.type === 'trap'
                          ? 'border-rose-500/40 bg-rose-950/30 text-rose-100'
                          : sec.callout.type === 'rule'
                            ? 'border-cyan-500/40 bg-cyan-950/30 text-cyan-100'
                            : 'border-amber-500/40 bg-amber-950/30 text-amber-100'
                      }`}
                    >
                      <div className="font-bold flex items-center gap-1.5 mb-1">
                        {sec.callout.type === 'trap' ? (
                          <AlertTriangle className="h-4 w-4 text-rose-400" />
                        ) : (
                          <Lightbulb className="h-4 w-4 text-amber-400" />
                        )}
                        {sec.callout.title}
                      </div>
                      <div>{sec.callout.text}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Embedded Live Animation Directly Inside Lesson! */}
            <div className="pt-2">
              <ChemAnimationPlayer animationId={activeModule.animationId} compact />
            </div>

            {/* FIPI Traps */}
            <div className="rounded-2xl border border-amber-500/30 bg-amber-950/20 p-4 space-y-2">
              <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5 uppercase tracking-wider">
                <AlertTriangle className="h-4 w-4" />
                <span>Ловушки ФИПИ по этой теме (на чём чаще всего теряют баллы)</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-200 list-disc pl-5">
                {activeModule.egeTraps.map((trap) => (
                  <li key={trap}>{trap}</li>
                ))}
              </ul>
            </div>

            {/* Interactive Mini-Quiz */}
            <div className="rounded-2xl border border-slate-800 bg-lab-950/90 p-5 space-y-4">
              <div className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-cyan-400" />
                <span>Мини-проверка понимания темы</span>
              </div>
              {activeModule.miniQuiz.map((q, qIdx) => {
                const key = `${activeModule.id}-${qIdx}`;
                const picked = quizState[key];
                return (
                  <div key={key} className="space-y-2">
                    <div className="text-sm font-semibold text-slate-100">{q.question}</div>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const isPicked = picked === optIdx;
                        const revealed = picked !== undefined;
                        const isRight = optIdx === q.correctIndex;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setQuizState((p) => ({ ...p, [key]: optIdx }))}
                            className={`rounded-xl border px-3 py-2 text-left text-xs transition ${
                              revealed && isRight
                                ? 'border-emerald-500 bg-emerald-500/20 text-emerald-200 font-bold'
                                : revealed && isPicked && !isRight
                                  ? 'border-rose-500 bg-rose-500/20 text-rose-200'
                                  : 'border-slate-800 bg-slate-900 text-slate-300 hover:border-cyan-500/50'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {picked !== undefined && (
                      <div className="text-xs text-cyan-200 bg-cyan-950/40 border border-cyan-500/30 rounded-xl p-3">
                        {picked === q.correctIndex ? '✅ Верно! ' : '❌ Неверно. '}
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Practice CTA */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
              <div className="text-xs text-slate-400">
                Закрепите тему на реальных заданиях ФИПИ ({activeModule.fipiLines.map((l) => `№${l}`).join(', ')})
              </div>
              <Link
                href={`/fipi?line=${activeModule.fipiLines[0] || 1}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400 transition"
              >
                <ClipboardCheck className="h-4 w-4" />
                Решать задания ФИПИ по этой теме
              </Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

export default function TheoryPage() {
  return (
    <Suspense fallback={<div className="text-slate-400 p-8">Загрузка курса теории...</div>}>
      <TheoryContent />
    </Suspense>
  );
}
