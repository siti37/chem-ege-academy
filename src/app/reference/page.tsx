'use client';

import React, { useState } from 'react';
import { Calculator, Table2, Zap, Droplets } from 'lucide-react';
import {
  ELEMENTS,
  INDICATORS,
  REACTIVITY_SERIES,
  SOLUBILITY_ANIONS,
  SOLUBILITY_CATIONS,
  primaryToTestScore,
  type ChemicalElement,
} from '@/data/reference';

const CATEGORY_COLORS: Record<ChemicalElement['category'], string> = {
  alkali: 'border-rose-500/50 bg-rose-500/15 text-rose-200',
  'alkaline-earth': 'border-orange-500/50 bg-orange-500/15 text-orange-200',
  transition: 'border-amber-500/50 bg-amber-500/15 text-amber-200',
  'post-transition': 'border-emerald-500/50 bg-emerald-500/15 text-emerald-200',
  metalloid: 'border-teal-500/50 bg-teal-500/15 text-teal-200',
  nonmetal: 'border-cyan-500/50 bg-cyan-500/15 text-cyan-200',
  halogen: 'border-indigo-500/50 bg-indigo-500/15 text-indigo-200',
  noble: 'border-purple-500/50 bg-purple-500/15 text-purple-200',
  lanthanide: 'border-pink-500/50 bg-pink-500/15 text-pink-200',
  actinide: 'border-fuchsia-500/50 bg-fuchsia-500/15 text-fuchsia-200',
};

export default function ReferencePage() {
  const [selectedEl, setSelectedEl] = useState<ChemicalElement>(
    ELEMENTS.find((e) => e.symbol === 'Cr') || ELEMENTS[0]
  );
  const [primaryScore, setPrimaryScore] = useState(48);

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-800 bg-lab-900/90 p-6">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-400 uppercase tracking-wider">
          <Table2 className="h-3.5 w-3.5" />
          <span>Официальные справочные материалы ЕГЭ по химии</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
          Интерактивный справочник: Менделеев, Растворимость, Ряд активности и Шкала ФИПИ
        </h1>
      </div>

      {/* 1. Interactive Periodic Table */}
      <section className="rounded-3xl border border-slate-800 bg-lab-900/85 p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-white">
            1. Таблица Д. И. Менделеева (нажмите на любой элемент для ЕГЭ-карточки)
          </h2>
          <span className="text-xs text-slate-400">Ключевые элементы ЕГЭ (1–38 + Ag, Sn, I, Xe, Cs, Ba, Pt, Au, Hg, Pb)</span>
        </div>

        {/* Selected Element Spotlight */}
        <div className="rounded-2xl border border-cyan-500/40 bg-lab-950/90 p-4 grid gap-4 sm:grid-cols-12 items-center">
          <div className="sm:col-span-2 flex flex-col items-center justify-center rounded-xl border border-cyan-500/40 bg-cyan-500/10 py-3">
            <div className="text-xs font-mono text-cyan-300">Z = {selectedEl.z}</div>
            <div className="text-3xl font-extrabold text-white">{selectedEl.symbol}</div>
            <div className="text-xs font-semibold text-slate-300">{selectedEl.nameRu}</div>
          </div>
          <div className="sm:col-span-10 space-y-1.5 text-xs sm:text-sm">
            <div className="flex flex-wrap gap-3 font-mono text-cyan-300">
              <span>Конфигурация: <strong>{selectedEl.config}</strong></span>
              <span>• Ar ≈ {selectedEl.mass}</span>
              <span>• Группа: {selectedEl.egeGroup}</span>
              <span>• {selectedEl.block}-элемент</span>
            </div>
            <div className="text-slate-200">
              Степени окисления: <strong className="font-mono text-emerald-300">{selectedEl.oxidationStates}</strong>
              {selectedEl.electronegativity !== null && (
                <span> • Электроотрицательность (Полинг): <strong>{selectedEl.electronegativity}</strong></span>
              )}
            </div>
            {selectedEl.egeNote && (
              <div className="text-amber-300 bg-amber-950/30 border border-amber-500/30 rounded-lg px-3 py-1.5 text-xs">
                ⚡ ЕГЭ-факт: {selectedEl.egeNote}
              </div>
            )}
          </div>
        </div>

        {/* Elements Grid */}
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-9 lg:grid-cols-12 gap-2">
          {ELEMENTS.map((el) => (
            <button
              key={el.z}
              type="button"
              onClick={() => setSelectedEl(el)}
              className={`rounded-xl border p-2 text-left transition hover:scale-105 ${
                CATEGORY_COLORS[el.category]
              } ${selectedEl.z === el.z ? 'ring-2 ring-white shadow-lg' : ''}`}
            >
              <div className="flex justify-between text-[10px] font-mono opacity-80">
                <span>{el.z}</span>
                <span>{el.block}</span>
              </div>
              <div className="text-base font-extrabold leading-tight mt-0.5">{el.symbol}</div>
              <div className="text-[10px] truncate opacity-90">{el.nameRu}</div>
            </button>
          ))}
        </div>
      </section>

      {/* 2. Official FIPI Solubility Table */}
      <section className="rounded-3xl border border-slate-800 bg-lab-900/85 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Droplets className="h-5 w-5 text-cyan-400" />
            2. Таблица растворимости кислот, оснований и солей (формат КИМ ФИПИ)
          </h2>
          <div className="flex gap-2 text-[11px] font-bold">
            <span className="rounded bg-emerald-500/20 text-emerald-300 px-2 py-0.5">Р — растворимо</span>
            <span className="rounded bg-amber-500/20 text-amber-300 px-2 py-0.5">М — малорастворимо</span>
            <span className="rounded bg-rose-500/20 text-rose-300 px-2 py-0.5">Н — нерастворимо (осадок↓)</span>
            <span className="rounded bg-purple-500/20 text-purple-300 px-2 py-0.5">— разлагается водой (гидролиз!)</span>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-800">
          <table className="w-full text-center text-xs font-mono">
            <thead className="bg-slate-800/90 text-cyan-300">
              <tr>
                <th className="px-2 py-2.5 text-left sticky left-0 bg-slate-800">Анион \ Катион</th>
                {SOLUBILITY_CATIONS.map((c) => (
                  <th key={c} className="px-2 py-2.5 font-bold">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-lab-950/90">
              {SOLUBILITY_ANIONS.map((row) => (
                <tr key={row.anion}>
                  <td className="px-2.5 py-2 text-left font-bold text-cyan-300 sticky left-0 bg-lab-950">
                    {row.anion}
                  </td>
                  {row.values.map((val, idx) => (
                    <td
                      key={idx}
                      className={`px-2 py-2 font-bold ${
                        val === 'Р'
                          ? 'text-emerald-400'
                          : val === 'М'
                            ? 'text-amber-300 bg-amber-500/10'
                            : val === 'Н'
                              ? 'text-rose-400 bg-rose-500/15'
                              : 'text-purple-300 bg-purple-500/15'
                      }`}
                    >
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Metal Reactivity Series + Indicators + Score Converter */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="lg:col-span-7 rounded-3xl border border-slate-800 bg-lab-900/85 p-5 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Zap className="h-5 w-5 text-amber-400" />
            3. Электрохимический ряд напряжений металлов (Ряд Бекетова)
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {REACTIVITY_SERIES.map((m) => (
              <div
                key={m.symbol}
                title={`${m.name}: ${m.h2o} | Электролиз: ${m.electrolysis}`}
                className={`rounded-xl border px-2.5 py-1.5 text-xs font-mono font-bold cursor-help ${
                  m.group === 'active'
                    ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                    : m.group === 'medium'
                      ? 'border-amber-500/40 bg-amber-500/15 text-amber-300'
                      : m.group === 'hydrogen'
                        ? 'border-cyan-400 bg-cyan-500 text-slate-950'
                        : 'border-rose-500/40 bg-rose-500/15 text-rose-300'
                }`}
              >
                {m.symbol}
              </div>
            ))}
          </div>
          <div className="grid sm:grid-cols-3 gap-2 text-[11px]">
            <div className="rounded-xl bg-emerald-950/30 border border-emerald-500/30 p-2.5 text-emerald-200">
              <strong>Li – Al (активные):</strong> на катоде при электролизе раствора выделяется только H₂↑.
            </div>
            <div className="rounded-xl bg-amber-950/30 border border-amber-500/30 p-2.5 text-amber-200">
              <strong>Mn – Pb (средние):</strong> на катоде одновременно выделяются металл и H₂↑.
            </div>
            <div className="rounded-xl bg-rose-950/30 border border-rose-500/30 p-2.5 text-rose-200">
              <strong>Cu – Au (после H₂):</strong> не вытесняют H₂ из HCl; на катоде выделяется только металл!
            </div>
          </div>

          {/* Indicators mini-table */}
          <div className="pt-2">
            <div className="text-xs font-bold text-slate-300 mb-2">Окраска кислотно-основных индикаторов:</div>
            <div className="grid sm:grid-cols-3 gap-2 text-xs">
              {INDICATORS.map((ind) => (
                <div key={ind.name} className="rounded-xl border border-slate-800 bg-lab-950 p-3 space-y-1">
                  <div className="font-bold text-white">{ind.name}</div>
                  <div className="text-rose-300">Кислая: {ind.acid}</div>
                  <div className="text-slate-300">Нейтр.: {ind.neutral}</div>
                  <div className="text-cyan-300">Щелоч.: {ind.alkali}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Official FIPI Score Converter */}
        <section className="lg:col-span-5 rounded-3xl border border-slate-800 bg-lab-900/85 p-5 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Calculator className="h-5 w-5 text-cyan-400" />
            4. Калькулятор баллов ЕГЭ ФИПИ
          </h2>
          <p className="text-xs text-slate-400">
            Официальная шкала перевода первичных баллов (0–56) во вторичные тестовые (0–100). Порог — 12 перв. (36 тест.).
          </p>

          <div className="rounded-2xl border border-cyan-500/40 bg-lab-950 p-5 text-center space-y-3">
            <div className="flex items-center justify-around">
              <div>
                <div className="text-xs text-slate-400">Первичные (из 56)</div>
                <div className="text-4xl font-extrabold text-cyan-400 font-mono">{primaryScore}</div>
              </div>
              <div className="text-2xl text-slate-600">→</div>
              <div>
                <div className="text-xs text-slate-400">Тестовые ЕГЭ</div>
                <div className="text-4xl font-extrabold text-emerald-400 font-mono">
                  {primaryToTestScore(primaryScore)}
                </div>
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={56}
              value={primaryScore}
              onChange={(e) => setPrimaryScore(Number(e.target.value))}
              className="w-full accent-emerald-400"
            />
            <div className="text-xs font-semibold text-slate-300">
              {primaryScore < 12
                ? '⚠️ Ниже минимального порога (36 б.)'
                : primaryScore < 35
                  ? '✅ Порог пройден — идём к 70+!'
                  : primaryScore < 49
                    ? '🔥 Уверенный уровень для поступления!'
                    : '🏆 Топовый результат (бюджет МГУ / Сеченовка / РХТУ)!'}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
