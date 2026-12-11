'use client';

import React, { useState } from 'react';
import { Play, Pause, RotateCcw, Sparkles, Sliders } from 'lucide-react';
import ChemAnimationCanvas, { type AnimControlState } from './ChemAnimationCanvas';
import { getAnimationMeta } from './catalog';

const DEFAULT_STATE: AnimControlState = {
  playing: true,
  speed: 1,
  atomElement: 'Cr',
  atomExcited: false,
  bondType: 'polar',
  temperature: 50,
  pressure: 55,
  catalyst: false,
  n2Boost: false,
  rioType: 'precipitate',
  redoxMode: 'kmno4-acid',
  electrolyte: 'NaCl_aq',
  voltage: 75,
  saltType: 'Na2CO3',
  indicator: 'litmus',
  orgMode: 'markovnikov',
};

interface Props {
  animationId: string;
  compact?: boolean;
}

export default function ChemAnimationPlayer({ animationId, compact = false }: Props) {
  const [state, setState] = useState<AnimControlState>(DEFAULT_STATE);
  const meta = getAnimationMeta(animationId);

  const patch = (p: Partial<AnimControlState>) => setState((prev) => ({ ...prev, ...p }));

  return (
    <div className="rounded-2xl border border-slate-700/80 bg-lab-900/90 p-4 sm:p-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Интерактивная анимация • Линии ФИПИ: {meta.fipiLines.map((n) => `№${n}`).join(', ')}</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">{meta.title}</h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => patch({ playing: !state.playing })}
            className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500/20 border border-cyan-500/40 px-3 py-1.5 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/30 transition"
          >
            {state.playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {state.playing ? 'Пауза' : 'Старт'}
          </button>
          <button
            type="button"
            onClick={() => setState(DEFAULT_STATE)}
            className="inline-flex items-center gap-1 rounded-lg bg-slate-800 border border-slate-700 px-2.5 py-1.5 text-xs text-slate-300 hover:text-white transition"
            title="Сбросить параметры"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive 60fps Canvas */}
      <ChemAnimationCanvas animationId={animationId} state={state} />

      {/* Process-Specific Live Interactive Controls */}
      <div className="mt-4 rounded-xl bg-lab-950/80 border border-slate-800 p-3.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 mb-2.5">
          <Sliders className="w-3.5 h-3.5 text-cyan-400" />
          <span>Интерактивное управление химическим процессом</span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {animationId === 'atom-orbitals' && (
            <>
              <div className="flex flex-wrap gap-1.5">
                {(['C', 'N', 'O', 'Cl', 'Cr', 'Cu'] as const).map((el) => (
                  <button
                    key={el}
                    type="button"
                    onClick={() => patch({ atomElement: el })}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition ${
                      state.atomElement === el
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                        : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:border-cyan-500/50'
                    }`}
                  >
                    {el}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => patch({ atomExcited: !state.atomExcited })}
                className={`px-3 py-1 rounded-lg text-xs font-semibold border transition ${
                  state.atomExcited
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                    : 'bg-slate-800 text-slate-300 border-slate-700'
                }`}
              >
                {state.atomExcited ? 'Состояние: Возбуждённое (*)' : 'Перевести в возбуждённое (*)'}
              </button>
            </>
          )}

          {animationId === 'chemical-bonds' && (
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['nonpolar', 'Ковал. неполярная (H₂)'],
                  ['polar', 'Ковал. полярная (HCl)'],
                  ['ionic', 'Ионная (NaCl)'],
                  ['donor', 'Донорно-акцепторная (NH₄⁺)'],
                  ['metallic', 'Металлическая'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => patch({ bondType: id })}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                    state.bondType === id
                      ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-cyan-500/50'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          {animationId === 'dissociation' && (
            <label className="flex items-center gap-2 text-xs text-slate-300">
              <span>Температура воды ({Math.round(10 + state.temperature * 0.8)} °C):</span>
              <input
                type="range"
                min={10}
                max={100}
                value={state.temperature}
                onChange={(e) => patch({ temperature: Number(e.target.value) })}
                className="accent-cyan-400"
              />
            </label>
          )}

          {animationId === 'ion-exchange' && (
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['precipitate', 'Осадок (AgCl↓)'],
                  ['gas', 'Выделение газа (CO₂↑)'],
                  ['neutralization', 'Вода (H⁺ + OH⁻ → H₂O)'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => patch({ rioType: id })}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold border transition ${
                    state.rioType === id
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                      : 'bg-slate-800 text-slate-300 border-slate-700'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          {animationId === 'le-chatelier' && (
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
              <label className="flex items-center gap-2">
                <span>Температура (T):</span>
                <input
                  type="range"
                  min={5}
                  max={100}
                  value={state.temperature}
                  onChange={(e) => patch({ temperature: Number(e.target.value) })}
                  className="accent-rose-400 w-24"
                />
              </label>
              <label className="flex items-center gap-2">
                <span>Давление (P):</span>
                <input
                  type="range"
                  min={5}
                  max={100}
                  value={state.pressure}
                  onChange={(e) => patch({ pressure: Number(e.target.value) })}
                  className="accent-cyan-400 w-24"
                />
              </label>
              <button
                type="button"
                onClick={() => patch({ catalyst: !state.catalyst })}
                className={`px-2.5 py-1 rounded-lg font-semibold border ${
                  state.catalyst ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50' : 'bg-slate-800 border-slate-700'
                }`}
              >
                Катализатор Fe: {state.catalyst ? 'ВКЛ' : 'ВЫКЛ'}
              </button>
              <button
                type="button"
                onClick={() => patch({ n2Boost: !state.n2Boost })}
                className={`px-2.5 py-1 rounded-lg font-semibold border ${
                  state.n2Boost ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50' : 'bg-slate-800 border-slate-700'
                }`}
              >
                +Добавить N₂: {state.n2Boost ? 'ДА' : 'НЕТ'}
              </button>
            </div>
          )}

          {animationId === 'collision-kinetics' && (
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
              <label className="flex items-center gap-2">
                <span>Температура:</span>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={state.temperature}
                  onChange={(e) => patch({ temperature: Number(e.target.value) })}
                  className="accent-amber-400 w-28"
                />
              </label>
              <button
                type="button"
                onClick={() => patch({ catalyst: !state.catalyst })}
                className={`px-3 py-1 rounded-lg font-semibold border ${
                  state.catalyst ? 'bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-slate-800 border-slate-700'
                }`}
              >
                Катализатор (снизить Ea): {state.catalyst ? 'ВКЛ' : 'ВЫКЛ'}
              </button>
            </div>
          )}

          {animationId === 'redox-transfer' && (
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['kmno4-acid', 'KMnO₄ + H⁺ (обесцв.)'],
                  ['kmno4-neutral', 'KMnO₄ + H₂O (бурый осадок)'],
                  ['kmno4-alkali', 'KMnO₄ + OH⁻ (зелёный)'],
                  ['zn-cu', 'Перенос 2e⁻: Zn + CuSO₄'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => patch({ redoxMode: id })}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                    state.redoxMode === id
                      ? 'bg-purple-500 text-white border-purple-400'
                      : 'bg-slate-800 text-slate-300 border-slate-700'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          {animationId === 'electrolysis' && (
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ['NaCl_aq', 'NaCl (р-р)'],
                    ['CuSO4_aq', 'CuSO₄ (р-р)'],
                    ['AgNO3_aq', 'AgNO₃ (р-р)'],
                    ['K2SO4_aq', 'K₂SO₄ / KF (р-р)'],
                    ['NaCl_melt', 'NaCl (РАСПЛАВ)'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => patch({ electrolyte: id })}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                      state.electrolyte === id
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                        : 'bg-slate-800 text-slate-300 border-slate-700'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <label className="flex items-center gap-2 text-xs text-slate-300">
                <span>Напряжение:</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={state.voltage}
                  onChange={(e) => patch({ voltage: Number(e.target.value) })}
                  className="accent-yellow-400 w-24"
                />
              </label>
            </div>
          )}

          {animationId === 'hydrolysis' && (
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-wrap gap-1.5">
                {(['Na2CO3', 'AlCl3', 'NaCl', 'CH3COONa'] as const).map((salt) => (
                  <button
                    key={salt}
                    type="button"
                    onClick={() => patch({ saltType: salt })}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border ${
                      state.saltType === salt
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                        : 'bg-slate-800 text-slate-300 border-slate-700'
                    }`}
                  >
                    {salt}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ['litmus', 'Лакмус'],
                    ['methylorange', 'Метилоранж'],
                    ['phenolphthalein', 'Фенолфталеин'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => patch({ indicator: id })}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                      state.indicator === id
                        ? 'bg-pink-500 text-white border-pink-400'
                        : 'bg-slate-800 text-slate-300 border-slate-700'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {animationId === 'organic-mechanisms' && (
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['markovnikov', 'Правило Марковникова (HBr + пропен)'],
                  ['radical', 'Радикальное хлорирование CH₄ (hν)'],
                  ['polymer', 'Полимеризация этилена (π → σ)'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => patch({ orgMode: id })}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                    state.orgMode === id
                      ? 'bg-amber-500 text-slate-950 border-amber-400'
                      : 'bg-slate-800 text-slate-300 border-slate-700'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {!compact && (
        <div className="mt-3 grid sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl bg-slate-800/60 border border-slate-700/70 p-3">
            <div className="text-slate-400 font-semibold mb-1">Ключевое уравнение / схема</div>
            <div className="font-mono text-cyan-300 leading-relaxed">{meta.keyEquation}</div>
          </div>
          <div className="rounded-xl bg-emerald-950/40 border border-emerald-800/50 p-3">
            <div className="text-emerald-400 font-semibold mb-1">Что запомнить для ЕГЭ</div>
            <div className="text-slate-200 leading-relaxed">{meta.takeaway}</div>
          </div>
        </div>
      )}
    </div>
  );
}
