'use client';

import React, { useEffect, useRef } from 'react';

export interface AnimControlState {
  playing: boolean;
  speed: number;
  // Per-animation interactive controls
  atomElement: 'C' | 'N' | 'O' | 'Cl' | 'Cr' | 'Cu';
  atomExcited: boolean;
  bondType: 'nonpolar' | 'polar' | 'ionic' | 'donor' | 'metallic';
  temperature: number; // 1..100
  pressure: number; // 1..100
  catalyst: boolean;
  n2Boost: boolean;
  rioType: 'precipitate' | 'gas' | 'neutralization';
  redoxMode: 'zn-cu' | 'kmno4-acid' | 'kmno4-neutral' | 'kmno4-alkali';
  electrolyte: 'NaCl_aq' | 'CuSO4_aq' | 'AgNO3_aq' | 'K2SO4_aq' | 'NaCl_melt';
  voltage: number; // 0..100
  saltType: 'Na2CO3' | 'AlCl3' | 'NaCl' | 'CH3COONa';
  indicator: 'litmus' | 'methylorange' | 'phenolphthalein';
  orgMode: 'markovnikov' | 'radical' | 'polymer';
}

interface Props {
  animationId: string;
  state: AnimControlState;
}

const ATOM_CONFIGS: Record<
  AnimControlState['atomElement'],
  {
    z: number;
    name: string;
    shells: number[];
    groundBoxes: { label: string; cap: number; e: number }[];
    excitedBoxes: { label: string; cap: number; e: number }[];
    note: string;
  }
> = {
  C: {
    z: 6,
    name: 'Углерод C (Z=6)',
    shells: [2, 4],
    groundBoxes: [
      { label: '2s', cap: 2, e: 2 },
      { label: '2p', cap: 6, e: 2 },
    ],
    excitedBoxes: [
      { label: '2s', cap: 2, e: 1 },
      { label: '2p', cap: 6, e: 3 },
    ],
    note: 'В основном состоянии 2 неспаренных e⁻; при возбуждении (2s→2p) становится 4 неспаренных (валентность IV!).',
  },
  N: {
    z: 7,
    name: 'Азот N (Z=7)',
    shells: [2, 5],
    groundBoxes: [
      { label: '2s', cap: 2, e: 2 },
      { label: '2p', cap: 6, e: 3 },
    ],
    excitedBoxes: [
      { label: '2s', cap: 2, e: 2 },
      { label: '2p', cap: 6, e: 3 },
    ],
    note: 'У азота НЕТ 2d-подуровня! Возбуждение невозможно, поэтому максимальная валентность IV (за счёт пары 2s²).',
  },
  O: {
    z: 8,
    name: 'Кислород O (Z=8)',
    shells: [2, 6],
    groundBoxes: [
      { label: '2s', cap: 2, e: 2 },
      { label: '2p', cap: 6, e: 4 },
    ],
    excitedBoxes: [
      { label: '2s', cap: 2, e: 2 },
      { label: '2p', cap: 6, e: 4 },
    ],
    note: 'Два неспаренных 2p-электрона и две неподелённые пары; нет d-орбиталей.',
  },
  Cl: {
    z: 17,
    name: 'Хлор Cl (Z=17)',
    shells: [2, 8, 7],
    groundBoxes: [
      { label: '3s', cap: 2, e: 2 },
      { label: '3p', cap: 6, e: 5 },
      { label: '3d', cap: 10, e: 0 },
    ],
    excitedBoxes: [
      { label: '3s', cap: 2, e: 1 },
      { label: '3p', cap: 6, e: 3 },
      { label: '3d', cap: 10, e: 3 },
    ],
    note: 'Есть свободный 3d-подуровень! При возбуждении распаривается до 3, 5 или 7 неспаренных e⁻ (HClO₄, +7).',
  },
  Cr: {
    z: 24,
    name: 'Хром Cr (Z=24) — ПРОСКОК e⁻!',
    shells: [2, 8, 13, 1],
    groundBoxes: [
      { label: '3d', cap: 10, e: 5 },
      { label: '4s', cap: 2, e: 1 },
    ],
    excitedBoxes: [
      { label: '3d', cap: 10, e: 5 },
      { label: '4s', cap: 2, e: 1 },
    ],
    note: 'ПРОСКОК ЭЛЕКТРОНА! Вместо 3d⁴4s² реализуется устойчивая полузаполненная 3d⁵4s¹ — ровно 6 неспаренных e⁻!',
  },
  Cu: {
    z: 29,
    name: 'Медь Cu (Z=29) — ПРОСКОК e⁻!',
    shells: [2, 8, 18, 1],
    groundBoxes: [
      { label: '3d', cap: 10, e: 10 },
      { label: '4s', cap: 2, e: 1 },
    ],
    excitedBoxes: [
      { label: '3d', cap: 10, e: 10 },
      { label: '4s', cap: 2, e: 1 },
    ],
    note: 'ПРОСКОК ЭЛЕКТРОНА! Вместо 3d⁹4s² образуется полностью заполненная 3d¹⁰4s¹ — 1 неспаренный e⁻!',
  },
};

function drawGlowCircle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string,
  label?: string,
  textColor = '#070b14'
) {
  ctx.save();
  ctx.shadowBlur = 14;
  ctx.shadowColor = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();

  if (label) {
    ctx.fillStyle = textColor;
    ctx.font = `700 ${Math.max(10, Math.round(r * 0.72))}px Inter, system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x, y + 0.5);
  }
}

export default function ChemAnimationCanvas({ animationId, state }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let t = 0;

    // Seeded pseudo-random particle pool for smooth physics
    const particles = Array.from({ length: 34 }, (_, i) => ({
      x: ((i * 73) % 540) + 70,
      y: ((i * 119) % 240) + 60,
      vx: ((i % 5) - 2) * 1.15 || 0.9,
      vy: (((i + 2) % 5) - 2) * 1.05 || -0.8,
      kind: i % 3,
      phase: i * 0.7,
    }));

    const render = () => {
      const s = stateRef.current;
      const dpr = window.devicePixelRatio || 1;
      const W = 760;
      const H = 370;
      if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
        canvas.width = W * dpr;
        canvas.height = H * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (s.playing) {
        t += 0.018 * s.speed;
      }

      // Dark laboratory backdrop with subtle grid
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, '#091020');
      bg.addColorStop(1, '#0f1930');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.06)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < W; gx += 38) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, H);
        ctx.stroke();
      }
      for (let gy = 0; gy < H; gy += 38) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(W, gy);
        ctx.stroke();
      }

      // Dispatch to active process animation
      switch (animationId) {
        case 'atom-orbitals':
          drawAtomOrbitals(ctx, W, H, t, s);
          break;
        case 'chemical-bonds':
          drawChemicalBonds(ctx, W, H, t, s);
          break;
        case 'dissociation':
          drawDissociation(ctx, W, H, t, s);
          break;
        case 'ion-exchange':
          drawIonExchange(ctx, W, H, t, s, particles);
          break;
        case 'le-chatelier':
          drawLeChatelier(ctx, W, H, t, s, particles);
          break;
        case 'collision-kinetics':
          drawCollisionKinetics(ctx, W, H, t, s, particles);
          break;
        case 'redox-transfer':
          drawRedox(ctx, W, H, t, s);
          break;
        case 'electrolysis':
          drawElectrolysis(ctx, W, H, t, s);
          break;
        case 'hydrolysis':
          drawHydrolysis(ctx, W, H, t, s, particles);
          break;
        case 'organic-mechanisms':
          drawOrganicMechanisms(ctx, W, H, t, s);
          break;
        default:
          drawAtomOrbitals(ctx, W, H, t, s);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [animationId]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-auto rounded-xl border border-slate-700/80 shadow-inner bg-lab-950"
      style={{ aspectRatio: '760 / 370' }}
    />
  );
}

// =========================================================================
// 1. ATOM & ORBITALS (Hund's rule, excited state, Cr/Cu electron jump)
// =========================================================================
function drawAtomOrbitals(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  s: AnimControlState
) {
  const cfg = ATOM_CONFIGS[s.atomElement];
  const cx = 215;
  const cy = H / 2 + 6;

  // Header
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 15px Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(
    `${cfg.name} — ${s.atomExcited ? 'Возбуждённое состояние (*)' : 'Основное состояние'}`,
    22,
    28
  );

  // Orbit rings
  cfg.shells.forEach((count, shellIdx) => {
    const r = 42 + shellIdx * 34;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = shellIdx === cfg.shells.length - 1 ? 'rgba(34,211,238,0.45)' : 'rgba(148,163,184,0.22)';
    ctx.lineWidth = shellIdx === cfg.shells.length - 1 ? 1.8 : 1.1;
    ctx.stroke();

    const speedDir = shellIdx % 2 === 0 ? 1 : -1;
    const speedRate = 0.85 / (shellIdx + 1);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + t * speedDir * speedRate;
      const ex = cx + Math.cos(angle) * r;
      const ey = cy + Math.sin(angle) * r;
      const isJump = (s.atomElement === 'Cr' || s.atomElement === 'Cu') && shellIdx === 2 && i === count - 1;
      drawGlowCircle(ctx, ex, ey, 5.2, isJump ? '#f59e0b' : '#22d3ee');
    }
  });

  // Nucleus
  drawGlowCircle(ctx, cx, cy, 20, '#f43f5e', `+${cfg.z}`, '#ffffff');

  // Right Panel: Orbital Quantum Boxes (Hund's Rule!)
  const boxes = s.atomExcited ? cfg.excitedBoxes : cfg.groundBoxes;
  const rx = 420;
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 12px Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Квантовые ячейки (правило Хунда):', rx, 62);

  let yCursor = 90;
  let totalUnpaired = 0;

  boxes.forEach((sub) => {
    const numBoxes = sub.cap / 2;
    ctx.fillStyle = '#38bdf8';
    ctx.font = '700 13px JetBrains Mono, monospace';
    ctx.fillText(sub.label, rx, yCursor + 20);

    // Fill boxes by Hund's rule: first spin-up in each box, then pair spin-down
    const up = Math.min(numBoxes, sub.e);
    const down = Math.max(0, sub.e - numBoxes);
    totalUnpaired += up - down;

    for (let b = 0; b < numBoxes; b++) {
      const bx = rx + 36 + b * 44;
      const hasUp = b < up;
      const hasDown = b < down;
      const isUnpaired = hasUp && !hasDown;

      ctx.fillStyle = isUnpaired ? 'rgba(245,158,11,0.16)' : 'rgba(30,41,59,0.85)';
      ctx.strokeStyle = isUnpaired ? '#f59e0b' : '#475569';
      ctx.lineWidth = 1.6;
      ctx.fillRect(bx, yCursor, 36, 36);
      ctx.strokeRect(bx, yCursor, 36, 36);

      ctx.font = '700 18px Inter, sans-serif';
      ctx.textAlign = 'center';
      if (hasUp) {
        ctx.fillStyle = '#38bdf8';
        ctx.fillText('↑', bx + 12, yCursor + 24);
      }
      if (hasDown) {
        ctx.fillStyle = '#34d399';
        ctx.fillText('↓', bx + 24, yCursor + 24);
      }
    }
    ctx.textAlign = 'left';
    yCursor += 58;
  });

  // Badge: unpaired count & explanation
  ctx.fillStyle = 'rgba(16,185,129,0.14)';
  ctx.strokeStyle = 'rgba(16,185,129,0.5)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(rx, yCursor + 8, 315, 34, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#6ee7b7';
  ctx.font = '700 13px Inter, sans-serif';
  ctx.fillText(`Неспаренных электронов: ${totalUnpaired}`, rx + 12, yCursor + 30);

  // Bottom callout
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '500 12px Inter, sans-serif';
  ctx.fillText(cfg.note, 22, H - 18);
}

// =========================================================================
// 2. CHEMICAL BONDS (Nonpolar, Polar, Ionic, Donor-Acceptor, Metallic)
// =========================================================================
function drawChemicalBonds(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  s: AnimControlState
) {
  const cy = H / 2;
  const cycle = (Math.sin(t * 1.1 - Math.PI / 2) + 1) / 2; // 0..1 smooth approach

  ctx.textAlign = 'left';
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 15px Inter, sans-serif';

  if (s.bondType === 'nonpolar') {
    ctx.fillText('Ковалентная НЕПОЛЯРНАЯ связь: H· + ·H → H : H (ΔЭО = 0)', 24, 30);
    const dist = 125 - cycle * 65;
    // Electron cloud overlap
    ctx.fillStyle = 'rgba(34,211,238,0.16)';
    ctx.beginPath();
    ctx.ellipse(W / 2 - dist, cy, 72, 62, 0, 0, Math.PI * 2);
    ctx.ellipse(W / 2 + dist, cy, 72, 62, 0, 0, Math.PI * 2);
    ctx.fill();

    drawGlowCircle(ctx, W / 2 - dist, cy, 24, '#38bdf8', 'H');
    drawGlowCircle(ctx, W / 2 + dist, cy, 24, '#38bdf8', 'H');

    // Shared electron pair sits right in the middle!
    const osc = Math.sin(t * 4) * 14 * cycle;
    drawGlowCircle(ctx, W / 2 - (1 - cycle) * 45, cy - 12 + osc * 0.3, 6.5, '#facc15', 'e⁻');
    drawGlowCircle(ctx, W / 2 + (1 - cycle) * 45, cy + 12 - osc * 0.3, 6.5, '#facc15', 'e⁻');

    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 13px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Общая электронная пара расположена строго симметрично между ядрами!', W / 2, H - 26);
  } else if (s.bondType === 'polar') {
    ctx.fillText('Ковалентная ПОЛЯРНАЯ связь: H (ЭО=2.2) — Cl (ЭО=3.16)', 24, 30);
    const leftX = W / 2 - 90;
    const rightX = W / 2 + 85;

    // Asymmetric electron cloud pulled towards Cl
    const grad = ctx.createLinearGradient(leftX - 40, cy, rightX + 95, cy);
    grad.addColorStop(0, 'rgba(56,189,248,0.12)');
    grad.addColorStop(0.65, 'rgba(52,211,153,0.30)');
    grad.addColorStop(1, 'rgba(52,211,153,0.45)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(W / 2 + 30, cy, 175, 76, 0, 0, Math.PI * 2);
    ctx.fill();

    drawGlowCircle(ctx, leftX, cy, 22, '#38bdf8', 'H');
    drawGlowCircle(ctx, rightX, cy, 36, '#10b981', 'Cl');

    // Shared pair shifted heavily towards Cl!
    const shift = 42 * cycle;
    drawGlowCircle(ctx, W / 2 + shift, cy - 13, 6.5, '#facc15', 'e⁻');
    drawGlowCircle(ctx, W / 2 + shift, cy + 13, 6.5, '#facc15', 'e⁻');

    ctx.font = '700 18px Inter, sans-serif';
    ctx.fillStyle = '#fb7185';
    ctx.textAlign = 'center';
    ctx.fillText('δ⁺', leftX, cy - 42);
    ctx.fillStyle = '#34d399';
    ctx.fillText('δ⁻', rightX, cy - 52);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '500 13px Inter, sans-serif';
    ctx.fillText('Более электроотрицательный хлор оттягивает общую пару → возникает диполь δ⁺ → δ⁻', W / 2, H - 26);
  } else if (s.bondType === 'ionic') {
    ctx.fillText('ИОННАЯ связь: полный перенос электрона Na → Cl → [Na⁺][Cl⁻]', 24, 30);
    const naX = W / 2 - 120 + cycle * 45;
    const clX = W / 2 + 120 - cycle * 45;

    drawGlowCircle(ctx, naX, cy, 34 - cycle * 6, '#f59e0b', cycle > 0.65 ? 'Na⁺' : 'Na');
    drawGlowCircle(ctx, clX, cy, 34 + cycle * 6, '#10b981', cycle > 0.65 ? 'Cl⁻' : 'Cl');

    // Electron flies from Na to Cl
    const ex = naX + 36 + cycle * (clX - naX - 72);
    const ey = cy - Math.sin(cycle * Math.PI) * 65;
    drawGlowCircle(ctx, ex, ey, 7.5, '#facc15', 'e⁻');

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '500 13px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Металл отдаёт электрон (радиус уменьшается), неметалл принимает (радиус растёт) → электростатическое притяжение!', W / 2, H - 26);
  } else if (s.bondType === 'donor') {
    ctx.fillText('ДОНОРНО-АКЦЕПТОРНАЯ связь: :NH₃ (донор пары) + H⁺ (акцептор) → NH₄⁺', 24, 30);
    const nX = W / 2 - 60;
    const hX = W / 2 + 150 - cycle * 95;

    // 3 existing N-H bonds
    [
      [nX - 68, cy - 45],
      [nX - 78, cy + 5],
      [nX - 65, cy + 55],
    ].forEach(([hx, hy]) => {
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(nX, cy);
      ctx.lineTo(hx, hy);
      ctx.stroke();
      drawGlowCircle(ctx, hx, hy, 16, '#38bdf8', 'H');
    });

    // Donor arrow forming
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 3;
    ctx.setLineDash(cycle > 0.7 ? [] : [6, 5]);
    ctx.beginPath();
    ctx.moveTo(nX + 28, cy);
    ctx.lineTo(hX - 20, cy);
    ctx.stroke();
    ctx.setLineDash([]);

    drawGlowCircle(ctx, nX, cy, 28, '#8b5cf6', 'N', '#ffffff');
    drawGlowCircle(ctx, hX, cy, 18, '#fb7185', cycle > 0.75 ? 'H' : 'H⁺', '#ffffff');

    // Lone pair moving into the empty 1s box of H+
    drawGlowCircle(ctx, nX + 35 + cycle * 15, cy - 9, 5.5, '#facc15');
    drawGlowCircle(ctx, nX + 35 + cycle * 15, cy + 9, 5.5, '#facc15');

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '500 13px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Все 4 связи N–H в катионе аммония NH₄⁺ равноценны! Валентность N = IV, степень окисления = −3.', W / 2, H - 26);
  } else {
    ctx.fillText('МЕТАЛЛИЧЕСКАЯ связь: катионы Meⁿ⁺ в «море» свободных электронов', 24, 30);
    // Lattice of metal cations
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 6; c++) {
        const x = 155 + c * 90 + Math.sin(t * 3 + r + c) * 2.5;
        const y = 105 + r * 78 + Math.cos(t * 3 + c) * 2.5;
        drawGlowCircle(ctx, x, y, 22, '#64748b', 'Me⁺', '#f8fafc');
      }
    }
    // Delocalized electron gas zipping freely
    for (let i = 0; i < 18; i++) {
      const ex = ((i * 57 + t * 85) % 580) + 95;
      const ey = 80 + ((i * 41) % 210) + Math.sin(t * 4 + i) * 14;
      drawGlowCircle(ctx, ex, ey, 4.5, '#22d3ee');
    }
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '500 13px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Свободные электроны объясняют электропроводность, теплопроводность и ковкость металлов!', W / 2, H - 26);
  }
}

// =========================================================================
// 3. ELECTROLYTIC DISSOCIATION & HYDRATION (NaCl in H2O)
// =========================================================================
function drawDissociation(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  s: AnimControlState
) {
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 15px Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Электролитическая диссоциация NaCl под действием диполей H₂O', 22, 28);

  const progress = Math.min(1, ((t * (0.25 + s.temperature / 140)) % 3.4) / 2.2);

  // Left: NaCl crystal lattice eroding
  const latticeBaseX = 110;
  const latticeBaseY = 120;
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 3; col++) {
      const isNa = (row + col) % 2 === 0;
      const isOuter = col === 2;
      const detach = isOuter ? Math.max(0, Math.min(1, progress * 1.4 - row * 0.16)) : 0;

      const x = latticeBaseX + col * 48 + detach * (240 + row * 40);
      const y = latticeBaseY + row * 48 + Math.sin(t * 2 + row) * detach * 18;

      drawGlowCircle(ctx, x, y, isNa ? 16 : 20, isNa ? '#f59e0b' : '#10b981', isNa ? 'Na⁺' : 'Cl⁻');

      // Hydration water shell around detached ions!
      if (detach > 0.35) {
        for (let w = 0; w < 4; w++) {
          const ang = (w / 4) * Math.PI * 2 + t * 0.9;
          const dist = 36;
          const wx = x + Math.cos(ang) * dist;
          const wy = y + Math.sin(ang) * dist;
          // Water dipole oriented: O(red, δ-) faces Na+, H(blue, δ+) faces Cl-
          const oOffset = isNa ? -4 : 4;
          const ox = wx + Math.cos(ang) * oOffset;
          const oy = wy + Math.sin(ang) * oOffset;
          const hx = wx - Math.cos(ang) * oOffset;
          const hy = wy - Math.sin(ang) * oOffset;
          ctx.beginPath();
          ctx.arc(ox, oy, 7, 0, Math.PI * 2);
          ctx.fillStyle = '#ef4444';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(hx, hy, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = '#e0f2fe';
          ctx.fill();
        }
      }
    }
  }

  // Legend
  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 12px Inter, sans-serif';
  ctx.fillText('Кристалл NaCl', 110, 325);
  ctx.fillText('Гидратированные ионы в растворе: Na⁺(aq) окружён O(δ⁻), Cl⁻(aq) окружён H(δ⁺)', 290, 325);
}

// =========================================================================
// 4. ION EXCHANGE REACTIONS (Precipitate / Gas / Water)
// =========================================================================
function drawIonExchange(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  s: AnimControlState,
  particles: { x: number; y: number; vx: number; vy: number; kind: number; phase: number }[]
) {
  // Draw beaker
  ctx.strokeStyle = 'rgba(148,163,184,0.6)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(150, 75);
  ctx.lineTo(150, 325);
  ctx.lineTo(610, 325);
  ctx.lineTo(610, 75);
  ctx.stroke();

  // Liquid fill
  ctx.fillStyle = 'rgba(56,189,248,0.09)';
  ctx.fillRect(152, 110, 456, 213);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 15px Inter, sans-serif';

  const cycle = (t * 0.35) % 1;

  if (s.rioType === 'precipitate') {
    ctx.fillText('РИО с осадком: AgNO₃ + NaCl → AgCl↓ (белый) + NaNO₃  |  Ag⁺ + Cl⁻ → AgCl↓', 22, 28);
    // Spectator ions Na+ and NO3- stay swimming softly
    for (let i = 0; i < 6; i++) {
      const p = particles[i];
      const px = 190 + ((p.x + t * 35 * (i % 2 ? 1 : -1) + 400) % 380);
      const py = 135 + ((p.y + Math.sin(t * 2 + i) * 18) % 120);
      drawGlowCircle(ctx, px, py, 12, 'rgba(100,116,139,0.55)', i % 2 === 0 ? 'Na⁺' : 'NO₃⁻', '#cbd5e1');
    }
    // Ag+ and Cl- pair up and sink to form white AgCl precipitate!
    for (let i = 0; i < 6; i++) {
      const pairX = 215 + i * 65;
      const sinkY = 140 + Math.min(1, cycle * 1.35) * 155;
      const gap = Math.max(12, (1 - Math.min(1, cycle * 1.5)) * 45);
      drawGlowCircle(ctx, pairX - gap, sinkY, 13, '#e2e8f0', 'Ag⁺');
      drawGlowCircle(ctx, pairX + gap, sinkY, 14, '#34d399', 'Cl⁻');
    }
    ctx.fillStyle = '#f8fafc';
    ctx.font = '600 12px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Творожистый белый осадок AgCl↓ на дне пробирки', W / 2, 352);
  } else if (s.rioType === 'gas') {
    ctx.fillText('РИО с выделением газа: Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑  |  2H⁺ + CO₃²⁻ → H₂O + CO₂↑', 22, 28);
    // Rising CO2 bubbles
    for (let i = 0; i < 10; i++) {
      const bx = 200 + i * 40 + Math.sin(t * 3 + i) * 8;
      const by = 305 - ((t * 65 + i * 32) % 245);
      ctx.beginPath();
      ctx.arc(bx, by, 13, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(226,232,240,0.22)';
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.6;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f8fafc';
      ctx.font = '700 10px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('CO₂↑', bx, by + 3);
    }
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 12px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Неустойчивая H₂CO₃ мгновенно распадается на H₂O и пузырьки газа CO₂↑', W / 2, 352);
  } else {
    ctx.fillText('Реакция нейтрализации: HCl + NaOH → NaCl + H₂O  |  H⁺ + OH⁻ → H₂O', 22, 28);
    for (let i = 0; i < 5; i++) {
      const cx = 220 + i * 80;
      const cy = 215 + Math.sin(t * 2 + i) * 20;
      const gap = Math.max(0, (1 - Math.min(1, cycle * 1.4)) * 45);
      if (gap > 6) {
        drawGlowCircle(ctx, cx - gap, cy, 13, '#fb7185', 'H⁺', '#fff');
        drawGlowCircle(ctx, cx + gap, cy, 15, '#38bdf8', 'OH⁻', '#070b14');
      } else {
        drawGlowCircle(ctx, cx, cy, 18, '#60a5fa', 'H₂O', '#070b14');
      }
    }
    ctx.fillStyle = '#93c5fd';
    ctx.font = '600 12px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Малодиссоциирующая вода H₂O связывает H⁺ и OH⁻ — реакция необратима!', W / 2, 352);
  }
}

// =========================================================================
// 5. LE CHATELIER EQUILIBRIUM (N2 + 3H2 <=> 2NH3 + Q)
// =========================================================================
function drawLeChatelier(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  s: AnimControlState,
  particles: { x: number; y: number; vx: number; vy: number; kind: number; phase: number }[]
) {
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 15px Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Синтез аммиака: N₂(г) + 3H₂(г) ⇌ 2NH₃(г) + Q  (Принцип Ле Шателье)', 22, 28);

  // Calculate equilibrium NH3 fraction (0.1..0.9) from T, P, N2 boost
  // High P -> shifts RIGHT (more NH3); High T -> shifts LEFT (less NH3, endo!); Catalyst -> NO shift!
  const pEffect = (s.pressure - 50) * 0.006;
  const tEffect = -(s.temperature - 50) * 0.006;
  const n2Effect = s.n2Boost ? 0.18 : 0;
  const nh3Frac = Math.max(0.12, Math.min(0.88, 0.5 + pEffect + tEffect + n2Effect));

  // Piston chamber on the left (width 410)
  const boxX = 36;
  const boxW = 400;
  const pistonY = 66 + (s.pressure / 100) * 85; // higher pressure pushes piston down!
  const boxBottom = 320;

  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 3;
  ctx.strokeRect(boxX, 62, boxW, boxBottom - 62);

  // Moving metallic piston
  ctx.fillStyle = '#334155';
  ctx.fillRect(boxX + 2, 62, boxW - 4, pistonY - 62);
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(boxX + 2, pistonY - 8, boxW - 4, 8);
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '600 11px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`Поршень давления: P = ${Math.round(s.pressure * 0.3 + 5)} МПа`, boxX + boxW / 2, pistonY - 14);

  // Draw gas molecules inside compressed volume
  const speedMult = (0.5 + s.temperature / 45) * (s.catalyst ? 1.55 : 1);
  const nh3Count = Math.round(nh3Frac * 14);
  const totalShown = 18;

  for (let i = 0; i < totalShown; i++) {
    const p = particles[i];
    const spanY = Math.max(60, boxBottom - pistonY - 26);
    const px = boxX + 20 + (((p.x + t * p.vx * 36 * speedMult) % (boxW - 40)) + (boxW - 40)) % (boxW - 40);
    const py = pistonY + 18 + (((p.y + t * p.vy * 36 * speedMult) % spanY) + spanY) % spanY;

    if (i < nh3Count) {
      drawGlowCircle(ctx, px, py, 13, '#10b981', 'NH₃');
    } else if (i % 3 === 0) {
      drawGlowCircle(ctx, px, py, 12, '#38bdf8', 'N₂');
    } else {
      drawGlowCircle(ctx, px, py, 9, '#f59e0b', 'H₂');
    }
  }

  // Right Dashboard: Equilibrium Gauges
  const rx = 465;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '700 13px Inter, sans-serif';
  ctx.fillText('Выход аммиака NH₃:', rx, 90);

  // Progress bar
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(rx, 102, 260, 22);
  ctx.fillStyle = nh3Frac > 0.52 ? '#10b981' : nh3Frac < 0.48 ? '#f43f5e' : '#38bdf8';
  ctx.fillRect(rx, 102, 260 * nh3Frac, 22);
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 12px JetBrains Mono, monospace';
  ctx.fillText(`${Math.round(nh3Frac * 100)}%`, rx + 110, 118);

  const shiftLabel =
    nh3Frac > 0.55
      ? 'Смещено ВПРАВО (→ к NH₃)'
      : nh3Frac < 0.45
        ? 'Смещено ВЛЕВО (← к N₂ + H₂)'
        : 'Динамическое равновесие';
  ctx.fillStyle = nh3Frac > 0.55 ? '#34d399' : nh3Frac < 0.45 ? '#fb7185' : '#38bdf8';
  ctx.font = '700 14px Inter, sans-serif';
  ctx.fillText(shiftLabel, rx, 158);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 12px Inter, sans-serif';
  ctx.fillText(`• Температура: ${Math.round(250 + s.temperature * 4)} °C (${s.temperature > 55 ? 'влево, −Q' : 'вправо, +Q'})`, rx, 195);
  ctx.fillText(`• Давление: ${s.pressure > 55 ? 'вправо (4 → 2 моль)' : 'влево (2 → 4 моль)'}`, rx, 220);
  ctx.fillText(`• Катализатор Fe: ${s.catalyst ? 'ВКЛ (скорость ↑↑, сдвиг = 0!)' : 'ВЫКЛ'}`, rx, 245);
  ctx.fillText(`• Доп. [N₂]: ${s.n2Boost ? 'Добавлен → сдвиг вправо' : 'Норма'}`, rx, 270);
}

// =========================================================================
// 6. COLLISION KINETICS & ACTIVATION ENERGY
// =========================================================================
function drawCollisionKinetics(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  s: AnimControlState,
  particles: { x: number; y: number; vx: number; vy: number; kind: number; phase: number }[]
) {
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 15px Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Теория столкновений и энергетический профиль реакции (Ea)', 22, 28);

  // Left: Collision chamber
  const bx = 28;
  const by = 58;
  const bw = 310;
  const bh = 270;
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.strokeRect(bx, by, bw, bh);

  const vMult = 0.4 + (s.temperature / 100) * 2.1;
  for (let i = 0; i < 14; i++) {
    const p = particles[i];
    const px = bx + 16 + (((p.x + t * p.vx * 42 * vMult) % (bw - 32)) + (bw - 32)) % (bw - 32);
    const py = by + 16 + (((p.y + t * p.vy * 42 * vMult) % (bh - 32)) + (bh - 32)) % (bh - 32);
    const active = s.temperature > 55 || s.catalyst;
    drawGlowCircle(ctx, px, py, 9, i % 2 === 0 ? '#38bdf8' : active ? '#f59e0b' : '#94a3b8');
  }

  // Right: Activation Energy Diagram
  const gx = 375;
  const gy = 310;
  const gw = 350;
  const gh = 225;

  // Axes
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(gx, gy - gh);
  ctx.lineTo(gx, gy);
  ctx.lineTo(gx + gw, gy);
  ctx.stroke();

  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 11px Inter, sans-serif';
  ctx.fillText('Энергия E', gx - 10, gy - gh - 8);
  ctx.fillText('Ход реакции →', gx + gw - 85, gy + 18);

  // Uncatalyzed curve (dashed if catalyst ON)
  ctx.beginPath();
  ctx.moveTo(gx + 15, gy - 85);
  ctx.bezierCurveTo(gx + 100, gy - 85, gx + 125, gy - 215, gx + 175, gy - 215);
  ctx.bezierCurveTo(gx + 225, gy - 215, gx + 250, gy - 45, gx + 330, gy - 45);
  ctx.strokeStyle = s.catalyst ? 'rgba(244,63,94,0.35)' : '#f43f5e';
  ctx.lineWidth = 3;
  ctx.setLineDash(s.catalyst ? [6, 5] : []);
  ctx.stroke();
  ctx.setLineDash([]);

  // Catalyzed lower curve
  if (s.catalyst) {
    ctx.beginPath();
    ctx.moveTo(gx + 15, gy - 85);
    ctx.bezierCurveTo(gx + 100, gy - 85, gx + 125, gy - 140, gx + 175, gy - 140);
    ctx.bezierCurveTo(gx + 225, gy - 140, gx + 250, gy - 45, gx + 330, gy - 45);
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    ctx.fillStyle = '#34d399';
    ctx.font = '700 12px Inter, sans-serif';
    ctx.fillText('Ea (с катализатором ↓)', gx + 195, gy - 145);
  } else {
    ctx.fillStyle = '#fb7185';
    ctx.font = '700 12px Inter, sans-serif';
    ctx.fillText('Высокий барьер Ea', gx + 195, gy - 208);
  }

  // Animated dot riding the active curve
  const u = (t * (0.25 + (s.temperature / 120) * (s.catalyst ? 1.5 : 0.8))) % 1;
  const peakY = s.catalyst ? gy - 140 : gy - 215;
  const dotX = gx + 15 + u * 315;
  const dotY =
    u < 0.5
      ? gy - 85 + (peakY - (gy - 85)) * Math.sin(u * Math.PI)
      : gy - 45 + (peakY - (gy - 45)) * Math.sin(u * Math.PI);
  drawGlowCircle(ctx, dotX, dotY, 7, '#facc15');
}

// =========================================================================
// 7. REDOX TRANSFER (Zn + CuSO4 & KMnO4 chameleon environments)
// =========================================================================
function drawRedox(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  s: AnimControlState
) {
  ctx.textAlign = 'left';
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 15px Inter, sans-serif';

  if (s.redoxMode === 'zn-cu') {
    ctx.fillText('ОВР: Zn⁰ + Cu²⁺SO₄ → Zn²⁺SO₄ + Cu⁰  (перенос 2 электронов!)', 22, 28);
    const p = (t * 0.4) % 1;

    // Zinc strip
    ctx.fillStyle = '#64748b';
    ctx.fillRect(115, 78, 65, 225);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '700 13px Inter, sans-serif';
    ctx.fillText('Zn⁰', 135, 195);

    // Copper plating layer grows
    ctx.fillStyle = `rgba(217, 119, 6, ${0.3 + p * 0.65})`;
    ctx.fillRect(180, 110, 12, 165);

    // Solution fades from bright blue Cu2+ to pale
    ctx.fillStyle = `rgba(56, 189, 248, ${0.26 - p * 0.14})`;
    ctx.fillRect(192, 95, 450, 210);

    // Electron transfer arc Zn -> Cu2+
    const cuX = 390 - p * 165;
    const znX = 180 + p * 260;
    drawGlowCircle(ctx, cuX, 165, 22, p > 0.72 ? '#d97706' : '#0284c7', p > 0.72 ? 'Cu⁰' : 'Cu²⁺', '#fff');
    drawGlowCircle(ctx, znX, 245, 20, '#94a3b8', 'Zn²⁺', '#070b14');

    // 2 flying electrons
    const eProgress = Math.min(1, p * 1.4);
    const ex = 175 + eProgress * (cuX - 175);
    const ey = 165 - Math.sin(eProgress * Math.PI) * 55;
    drawGlowCircle(ctx, ex, ey, 8, '#facc15', '2e⁻');

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 12px Inter, sans-serif';
    ctx.fillText('Zn⁰ − 2e⁻ → Zn²⁺ (восстановитель, окисляется)   |   Cu²⁺ + 2e⁻ → Cu⁰ (окислитель, восстанавливается)', 45, 345);
  } else {
    const info =
      s.redoxMode === 'kmno4-acid'
        ? {
            title: 'KMnO₄ в КИСЛОЙ среде (H₂SO₄): Mn⁺⁷ + 5e⁻ → Mn⁺² (обесцвечивание!)',
            targetColor: 'rgba(226,232,240,0.12)',
            badge: 'Mn²⁺ (бесцветный р-р)',
            electrons: '5e⁻',
            precip: false,
          }
        : s.redoxMode === 'kmno4-neutral'
          ? {
              title: 'KMnO₄ в НЕЙТРАЛЬНОЙ среде (H₂O): Mn⁺⁷ + 3e⁻ → Mn⁺⁴O₂↓ (бурый осадок!)',
              targetColor: 'rgba(120,53,15,0.22)',
              badge: 'MnO₂↓ (бурый осадок)',
              electrons: '3e⁻',
              precip: true,
            }
          : {
              title: 'KMnO₄ в ЩЕЛОЧНОЙ среде (KOH): Mn⁺⁷ + 1e⁻ → Mn⁺⁶O₄²⁻ (зелёный раствор!)',
              targetColor: 'rgba(16,185,129,0.34)',
              badge: 'K₂MnO₄ (изумрудно-зелёный)',
              electrons: '1e⁻',
              precip: false,
            };

    ctx.fillText(info.title, 22, 28);
    const blend = (Math.sin(t * 1.1 - Math.PI / 2) + 1) / 2;

    // Left flask (Initial KMnO4 magenta)
    ctx.fillStyle = 'rgba(192,38,211,0.42)';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2.5;
    ctx.fillRect(75, 115, 190, 175);
    ctx.strokeRect(75, 115, 190, 175);
    drawGlowCircle(ctx, 170, 200, 32, '#c026d3', 'MnO₄⁻', '#fff');

    // Electron transfer arrow
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(295, 200);
    ctx.lineTo(445, 200);
    ctx.stroke();
    drawGlowCircle(ctx, 295 + blend * 150, 200, 14, '#facc15', `+${info.electrons}`);

    // Right flask (Product color)
    ctx.fillStyle = info.targetColor;
    ctx.fillRect(475, 115, 210, 175);
    ctx.strokeRect(475, 115, 210, 175);

    if (info.precip) {
      for (let i = 0; i < 8; i++) {
        drawGlowCircle(ctx, 505 + i * 21, 270 - (i % 2) * 10, 10, '#92400e', '', '#fff');
      }
    }
    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 13px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(info.badge, 580, 195);
    ctx.fillText('Исходный KMnO₄ (малиновый)', 170, 315);
    ctx.fillText('Конечное состояние раствора', 580, 315);
  }
}

// =========================================================================
// 8. ELECTROLYSIS CELL (Line №20)
// =========================================================================
function drawElectrolysis(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  s: AnimControlState
) {
  const configs: Record<
    AnimControlState['electrolyte'],
    { title: string; cathode: string; anode: string; catGas?: string; catPlate?: string; anGas: string; cation: string; anion: string }
  > = {
    NaCl_aq: {
      title: 'Электролиз водного р-ра NaCl → H₂↑(K) + Cl₂↑(A) + NaOH',
      cathode: 'Катод (−): 2H₂O + 2e⁻ → H₂↑ + 2OH⁻',
      anode: 'Анод (+): 2Cl⁻ − 2e⁻ → Cl₂↑',
      catGas: 'H₂',
      anGas: 'Cl₂',
      cation: 'Na⁺',
      anion: 'Cl⁻',
    },
    CuSO4_aq: {
      title: 'Электролиз водного р-ра CuSO₄ → Cu(K) + O₂↑(A) + H₂SO₄',
      cathode: 'Катод (−): Cu²⁺ + 2e⁻ → Cu⁰ (осаждение меди!)',
      anode: 'Анод (+): 2H₂O − 4e⁻ → O₂↑ + 4H⁺',
      catPlate: '#d97706',
      anGas: 'O₂',
      cation: 'Cu²⁺',
      anion: 'SO₄²⁻',
    },
    AgNO3_aq: {
      title: 'Электролиз водного р-ра AgNO₃ → Ag(K) + O₂↑(A) + HNO₃',
      cathode: 'Катод (−): Ag⁺ + e⁻ → Ag⁰ (серебрение!)',
      anode: 'Анод (+): 2H₂O − 4e⁻ → O₂↑ + 4H⁺',
      catPlate: '#e2e8f0',
      anGas: 'O₂',
      cation: 'Ag⁺',
      anion: 'NO₃⁻',
    },
    K2SO4_aq: {
      title: 'Электролиз р-ра K₂SO₄ (или KF) → 2H₂↑(K) + O₂↑(A) (электролиз воды!)',
      cathode: 'Катод (−): 2H₂O + 2e⁻ → H₂↑ + 2OH⁻',
      anode: 'Анод (+): 2H₂O − 4e⁻ → O₂↑ + 4H⁺',
      catGas: 'H₂',
      anGas: 'O₂',
      cation: 'K⁺',
      anion: 'SO₄²⁻',
    },
    NaCl_melt: {
      title: 'Электролиз РАСПЛАВА NaCl (воды нет!) → 2Na(K) + Cl₂↑(A)',
      cathode: 'Катод (−): Na⁺ + e⁻ → Na⁰ (расплав металла)',
      anode: 'Анод (+): 2Cl⁻ − 2e⁻ → Cl₂↑',
      catPlate: '#fbbf24',
      anGas: 'Cl₂',
      cation: 'Na⁺',
      anion: 'Cl⁻',
    },
  };

  const cfg = configs[s.electrolyte];
  const power = s.voltage / 100;

  ctx.textAlign = 'left';
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 15px Inter, sans-serif';
  ctx.fillText(cfg.title, 22, 26);

  // Tank
  ctx.fillStyle = s.electrolyte === 'CuSO4_aq' ? 'rgba(14,165,233,0.18)' : s.electrolyte === 'NaCl_melt' ? 'rgba(249,115,22,0.18)' : 'rgba(56,189,248,0.09)';
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 2.5;
  ctx.fillRect(115, 110, 530, 185);
  ctx.strokeRect(115, 110, 530, 185);

  // Power source & wires
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(205, 82);
  ctx.lineTo(205, 52);
  ctx.lineTo(555, 52);
  ctx.lineTo(555, 82);
  ctx.stroke();

  ctx.fillStyle = '#1e293b';
  ctx.strokeStyle = power > 0.05 ? '#facc15' : '#475569';
  ctx.fillRect(320, 38, 120, 28);
  ctx.strokeRect(320, 38, 120, 28);
  ctx.fillStyle = '#fde047';
  ctx.font = '700 12px JetBrains Mono, monospace';
  ctx.textAlign = 'center';
  ctx.fillText(`Ток: ${Math.round(s.voltage * 0.12)} В`, 380, 57);

  // Cathode (−) & Anode (+)
  ctx.fillStyle = '#334155';
  ctx.fillRect(190, 82, 30, 175);
  ctx.fillRect(540, 82, 30, 175);

  if (cfg.catPlate && power > 0.1) {
    ctx.fillStyle = cfg.catPlate;
    ctx.fillRect(220, 112, 8 * power, 145);
  }

  ctx.fillStyle = '#38bdf8';
  ctx.font = '700 13px Inter, sans-serif';
  ctx.fillText('КАТОД (−)', 205, 76);
  ctx.fillStyle = '#fb7185';
  ctx.fillText('АНОД (+)', 555, 76);

  // Ion drift & bubbles when voltage > 0
  if (power > 0.05) {
    for (let i = 0; i < 4; i++) {
      const catX = 480 - ((t * 55 * power + i * 75) % 240);
      drawGlowCircle(ctx, catX, 145 + i * 32, 13, '#38bdf8', cfg.cation);
      const anX = 270 + ((t * 55 * power + i * 75) % 240);
      drawGlowCircle(ctx, anX, 160 + i * 32, 13, '#fb7185', cfg.anion, '#fff');
    }

    // Gas bubbles at electrodes
    for (let b = 0; b < 5; b++) {
      if (cfg.catGas) {
        const by = 240 - ((t * 70 * power + b * 34) % 150);
        drawGlowCircle(ctx, 228 + (b % 2) * 12, by, 10, 'rgba(226,232,240,0.8)', cfg.catGas);
      }
      const aby = 240 - ((t * 70 * power + b * 34) % 150);
      const anCol = cfg.anGas === 'Cl₂' ? '#a3e635' : '#e0f2fe';
      drawGlowCircle(ctx, 526 - (b % 2) * 12, aby, 10, anCol, cfg.anGas);
    }
  }

  // Bottom half-reactions
  ctx.textAlign = 'left';
  ctx.fillStyle = '#7dd3fc';
  ctx.font = '600 12px JetBrains Mono, monospace';
  ctx.fillText(cfg.cathode, 45, 326);
  ctx.fillStyle = '#fda4af';
  ctx.fillText(cfg.anode, 45, 348);
}

// =========================================================================
// 9. SALT HYDROLYSIS & pH INDICATOR (Line №21)
// =========================================================================
function drawHydrolysis(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  s: AnimControlState,
  particles: { x: number; y: number; vx: number; vy: number; kind: number; phase: number }[]
) {
  const saltMap = {
    Na2CO3: { ph: 11.2, env: 'alkali' as const, eq: 'CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻ (гидролиз по аниону)', dominant: 'OH⁻' },
    AlCl3: { ph: 3.6, env: 'acid' as const, eq: 'Al³⁺ + H₂O ⇌ AlOH²⁺ + H⁺ (гидролиз по катиону)', dominant: 'H⁺' },
    NaCl: { ph: 7.0, env: 'neutral' as const, eq: 'Na⁺ и Cl⁻ сильные — гидролиз НЕ идёт (pH = 7)', dominant: 'H₂O' },
    CH3COONa: { ph: 8.8, env: 'alkali' as const, eq: 'CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ (слабощелочная)', dominant: 'OH⁻' },
  };
  const info = saltMap[s.saltType];

  const colorMap: Record<AnimControlState['indicator'], Record<'acid' | 'neutral' | 'alkali', { hex: string; label: string }>> = {
    litmus: {
      acid: { hex: 'rgba(239,68,68,0.34)', label: 'Красный (лакмус)' },
      neutral: { hex: 'rgba(139,92,246,0.32)', label: 'Фиолетовый (лакмус)' },
      alkali: { hex: 'rgba(59,130,246,0.34)', label: 'Синий (лакмус)' },
    },
    methylorange: {
      acid: { hex: 'rgba(244,63,94,0.36)', label: 'Розово-красный (метилоранж)' },
      neutral: { hex: 'rgba(249,115,22,0.32)', label: 'Оранжевый (метилоранж)' },
      alkali: { hex: 'rgba(234,179,8,0.32)', label: 'Жёлтый (метилоранж)' },
    },
    phenolphthalein: {
      acid: { hex: 'rgba(148,163,184,0.12)', label: 'Бесцветный (фенолфталеин)' },
      neutral: { hex: 'rgba(148,163,184,0.12)', label: 'Бесцветный (фенолфталеин)' },
      alkali: { hex: 'rgba(236,72,153,0.42)', label: 'Малиновый! (фенолфталеин)' },
    },
  };
  const ind = colorMap[s.indicator][info.env];

  ctx.textAlign = 'left';
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 15px Inter, sans-serif';
  ctx.fillText(`Гидролиз соли ${s.saltType}: ${info.eq}`, 22, 28);

  // Colored beaker on left
  ctx.fillStyle = ind.hex;
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2.5;
  ctx.fillRect(55, 82, 340, 220);
  ctx.strokeRect(55, 82, 340, 220);

  for (let i = 0; i < 12; i++) {
    const p = particles[i];
    const px = 80 + (((p.x + t * 28 * (i % 2 ? 1 : -1)) % 290) + 290) % 290;
    const py = 105 + (((p.y + Math.sin(t * 2 + i) * 20) % 175) + 175) % 175;
    if (i < 6) {
      const col = info.dominant === 'H⁺' ? '#fb7185' : info.dominant === 'OH⁻' ? '#38bdf8' : '#94a3b8';
      drawGlowCircle(ctx, px, py, 13, col, info.dominant, '#070b14');
    } else {
      drawGlowCircle(ctx, px, py, 10, 'rgba(148,163,184,0.35)', 'H₂O', '#e2e8f0');
    }
  }

  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 13px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(ind.label, 225, 326);

  // Right: Live pH Spectrum Scale (0..14)
  const sx = 435;
  const sw = 290;
  const grad = ctx.createLinearGradient(sx, 0, sx + sw, 0);
  grad.addColorStop(0, '#ef4444');
  grad.addColorStop(0.5, '#10b981');
  grad.addColorStop(1, '#3b82f6');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.roundRect(sx, 155, sw, 26, 8);
  ctx.fill();

  const needleX = sx + (info.ph / 14) * sw;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(needleX, 148);
  ctx.lineTo(needleX - 8, 132);
  ctx.lineTo(needleX + 8, 132);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 22px JetBrains Mono, monospace';
  ctx.fillText(`pH ≈ ${info.ph.toFixed(1)}`, sx + sw / 2, 112);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 11px Inter, sans-serif';
  ctx.fillText('0 (кислая)', sx + 30, 200);
  ctx.fillText('7 (нейтр.)', sx + sw / 2, 200);
  ctx.fillText('14 (щелоч.)', sx + sw - 34, 200);
}

// =========================================================================
// 10. ORGANIC REACTION MECHANISMS (Markovnikov / Radical / Polymerization)
// =========================================================================
function drawOrganicMechanisms(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  t: number,
  s: AnimControlState
) {
  ctx.textAlign = 'left';
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 15px Inter, sans-serif';
  const stage = (t * 0.32) % 3; // 0..1 attack, 1..2 intermediate, 2..3 product

  if (s.orgMode === 'markovnikov') {
    ctx.fillText('Электрофильное присоединение HBr к пропену (Правило Марковникова)', 22, 28);
    const cy = 195;

    // Carbon chain C1 = C2 - C3
    const c1 = 225;
    const c2 = 365;
    const c3 = 505;

    // Sigma bonds
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(c1, cy);
    ctx.lineTo(c3, cy);
    ctx.stroke();

    // Pi bond fades out as H+ attacks!
    const piAlpha = Math.max(0, 1 - stage);
    if (piAlpha > 0.05) {
      ctx.strokeStyle = `rgba(34,211,238,${piAlpha})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(c1, cy - 12);
      ctx.lineTo(c2, cy - 12);
      ctx.stroke();
    }

    drawGlowCircle(ctx, c1, cy, 24, '#334155', stage > 1 ? 'CH₃' : 'CH₂', '#f8fafc');
    drawGlowCircle(ctx, c2, cy, 24, stage > 0.9 && stage < 2.1 ? '#f59e0b' : '#334155', stage > 0.9 && stage < 2.1 ? 'C⁺H' : 'CH', '#f8fafc');
    drawGlowCircle(ctx, c3, cy, 24, '#334155', 'CH₃', '#f8fafc');

    // H+ moves to C1 (more hydrogenated!)
    const hProg = Math.min(1, stage);
    const hx = c1;
    const hy = 90 + hProg * 65;
    drawGlowCircle(ctx, hx, hy, 15, '#38bdf8', 'H⁺');

    // Br- attacks carbocation C2+ in stage 2
    const brProg = Math.max(0, Math.min(1, stage - 1.3));
    const brX = c2 + (1 - brProg) * 110;
    const brY = 92 + brProg * 60;
    drawGlowCircle(ctx, brX, brY, 18, '#f43f5e', 'Br⁻', '#fff');

    ctx.textAlign = 'center';
    ctx.fillStyle = '#fde047';
    ctx.font = '700 13px Inter, sans-serif';
    const caption =
      stage < 1
        ? 'Стадия 1: H⁺ атакует π-связь у крайнего CH₂ (где уже больше водородов!)'
        : stage < 2
          ? 'Стадия 2: Образуется устойчивый ВТОРИЧНЫЙ карбокатион CH₃–C⁺H–CH₃!'
          : 'Стадия 3: Анион Br⁻ присоединяется к C⁺ → 2-бромпропан (основной продукт)!';
    ctx.fillText(caption, W / 2, 330);
  } else if (s.orgMode === 'radical') {
    ctx.fillText('Свободнорадикальное замещение: CH₄ + Cl₂ —(hν)→ CH₃Cl + HCl', 22, 28);
    const cy = 195;
    const split = Math.min(1, stage);

    // UV wave hν
    ctx.strokeStyle = '#a855f7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let x = 0; x < 90; x++) {
      ctx.lineTo(130 + x, 85 + Math.sin(x * 0.35 + t * 8) * 10);
    }
    ctx.stroke();
    ctx.fillStyle = '#c084fc';
    ctx.font = '700 13px Inter, sans-serif';
    ctx.fillText('Свет hν', 150, 66);

    // Cl-Cl homolytic cleavage into two radicals Cl•
    const sep = split * 60;
    drawGlowCircle(ctx, 275 - sep, cy, 20, '#84cc16', 'Cl•');
    drawGlowCircle(ctx, 325 + sep, cy, 20, '#84cc16', 'Cl•');

    // CH4 -> CH3Cl + HCl
    drawGlowCircle(ctx, 545, cy, 28, '#38bdf8', stage > 1.8 ? 'CH₃Cl' : 'CH₄');
    if (stage > 1.8) {
      drawGlowCircle(ctx, 640, cy - 40, 18, '#facc15', 'HCl');
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 13px Inter, sans-serif';
    ctx.fillText('УФ-квант разрывает Cl–Cl гомолитически → цепная реакция даёт хлорметан CH₃Cl + HCl', W / 2, 330);
  } else {
    ctx.fillText('Полимеризация этилена: n CH₂=CH₂ → (–CH₂–CH₂–)ₙ (раскрытие π-связей!)', 22, 28);
    const join = Math.min(1, stage / 1.8);
    const cy = 195;

    for (let m = 0; m < 3; m++) {
      const base = 140 + m * (210 - join * 58);
      // Intra-monomer bond
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(base, cy);
      ctx.lineTo(base + 76, cy);
      ctx.stroke();

      // Pi bond shrinks as inter-monomer bonds appear
      if (join < 0.7) {
        ctx.strokeStyle = `rgba(34,211,238,${1 - join / 0.7})`;
        ctx.beginPath();
        ctx.moveTo(base, cy - 11);
        ctx.lineTo(base + 76, cy - 11);
        ctx.stroke();
      }

      if (m < 2 && join > 0.55) {
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(base + 76, cy);
        ctx.lineTo(base + 210 - join * 58, cy);
        ctx.stroke();
      }

      drawGlowCircle(ctx, base, cy, 20, '#38bdf8', 'CH₂');
      drawGlowCircle(ctx, base + 76, cy, 20, '#38bdf8', 'CH₂');
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = '#6ee7b7';
    ctx.font = '600 13px Inter, sans-serif';
    ctx.fillText('π-связи разрываются и сшивают мономеры в гигантскую цепь полиэтилена без побочных продуктов!', W / 2, 330);
  }
}
