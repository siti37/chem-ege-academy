'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { FlaskConical, ClipboardCheck } from 'lucide-react';
import { CHEM_ANIMATIONS } from '@/components/animations/catalog';
import ChemAnimationPlayer from '@/components/animations/ChemAnimationPlayer';

function AnimationsLabContent() {
  const searchParams = useSearchParams();
  const initialId = searchParams.get('id') || CHEM_ANIMATIONS[0].id;
  const [activeId, setActiveId] = useState(initialId);

  useEffect(() => {
    const id = searchParams.get('id');
    if (id && CHEM_ANIMATIONS.some((a) => a.id === id)) {
      setActiveId(id);
    }
  }, [searchParams]);

  const activeMeta = CHEM_ANIMATIONS.find((a) => a.id === activeId) || CHEM_ANIMATIONS[0];

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-800 bg-lab-900/90 p-6">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 uppercase tracking-wider">
          <FlaskConical className="h-3.5 w-3.5" />
          <span>Интерактивная визуальная лаборатория • 60fps Canvas</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
          Полные анимации химических процессов
        </h1>
        <p className="text-sm text-slate-300 mt-2 max-w-3xl">
          Управляйте температурой, давлением, напряжением электролиза, средой раствора и катализатором в реальном
          времени, чтобы понять механизмы химии визуально, а не заучивать формулы вслепую.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Catalog Selector */}
        <aside className="lg:col-span-4 space-y-2">
          {CHEM_ANIMATIONS.map((anim, idx) => {
            const active = anim.id === activeId;
            return (
              <button
                key={anim.id}
                type="button"
                onClick={() => setActiveId(anim.id)}
                className={`w-full text-left rounded-2xl border p-3.5 transition ${
                  active
                    ? 'border-cyan-400 bg-cyan-500/10 shadow-lg shadow-cyan-500/10'
                    : 'border-slate-800 bg-lab-900/70 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-amber-400">
                    {idx + 1}. {anim.category}
                  </span>
                  <span className="font-mono text-slate-400">
                    {anim.fipiLines.map((n) => `№${n}`).join(' ')}
                  </span>
                </div>
                <div className="text-sm font-bold text-white mt-0.5">{anim.shortTitle}</div>
                <div className="text-xs text-slate-400 mt-1 line-clamp-2">{anim.summary}</div>
              </button>
            );
          })}
        </aside>

        {/* Active Interactive Simulation */}
        <div className="lg:col-span-8 space-y-4">
          <ChemAnimationPlayer animationId={activeId} />

          <div className="rounded-2xl border border-slate-800 bg-lab-900/80 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-slate-300">
              Эта анимация напрямую объясняет линии ФИПИ:{' '}
              <strong className="text-cyan-300">
                {activeMeta.fipiLines.map((n) => `№${n}`).join(', ')}
              </strong>
            </div>
            <Link
              href={`/fipi?line=${activeMeta.fipiLines[0]}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-400 transition"
            >
              <ClipboardCheck className="h-4 w-4" />
              Отработать на заданиях ФИПИ №{activeMeta.fipiLines[0]}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AnimationsPage() {
  return (
    <Suspense fallback={<div className="text-slate-400 p-8">Загрузка лаборатории анимаций...</div>}>
      <AnimationsLabContent />
    </Suspense>
  );
}
