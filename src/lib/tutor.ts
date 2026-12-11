// Intelligent Deterministic Chemistry Tutor & Interactive Analyzer
// Provides:
// 1. Smart answer grading & personalized mistake diagnosis for every FIPI task
// 2. Free-form Chemistry Formula / Element / Hydrolysis / Electrolysis / Stoichiometry Tutor

import { ELEMENTS, REACTIVITY_SERIES } from '@/data/reference';
import type { FipiTask } from '@/data/fipi-tasks';

export interface GradeResult {
  isCorrect: boolean;
  earnedPoints: number;
  maxPoints: number;
  feedbackTitle: string;
  feedbackMessage: string;
  diagnosticTips: string[];
}

function normalizeAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/,/g, '.');
}

export function gradeTaskSubmission(task: FipiTask, userAnswer: string): GradeResult {
  const cleaned = normalizeAnswer(userAnswer);
  if (!cleaned) {
    return {
      isCorrect: false,
      earnedPoints: 0,
      maxPoints: task.maxPoints,
      feedbackTitle: 'Ответ пустой',
      feedbackMessage: 'Введите ответ или выберите вариант, чтобы наставник проверил ваше решение.',
      diagnosticTips: ['Воспользуйтесь пошаговой подсказкой («Шаг 1») — это поможет построить решение без зубрёжки.'],
    };
  }

  // Part 2 open-ended rubric grading
  if (task.format === 'open') {
    const rawLower = userAnswer.toLowerCase().replace(/\s+/g, ' ');
    const keywords = task.rubricKeywords || [];
    const matched = keywords.filter((kw) => rawLower.includes(kw.toLowerCase()));
    const ratio = keywords.length > 0 ? matched.length / keywords.length : 0;
    const earned = Math.min(task.maxPoints, Math.round(ratio * task.maxPoints));
    const isFull = earned === task.maxPoints && keywords.length > 0;
    const missing = keywords.filter((kw) => !rawLower.includes(kw.toLowerCase()));

    return {
      isCorrect: isFull,
      earnedPoints: earned,
      maxPoints: task.maxPoints,
      feedbackTitle: isFull
        ? `Отлично! Максимум (${earned}/${task.maxPoints} б.)`
        : earned > 0
          ? `Частичное совпадение (${earned}/${task.maxPoints} б.)`
          : `Требуется доработка (0/${task.maxPoints} б.)`,
      feedbackMessage: isFull
        ? 'Все ключевые продукты, формулы и элементы эталонного решения ФИПИ присутствуют!'
        : `В вашем развёрнутом ответе найдено ${matched.length} из ${keywords.length} ключевых элементов критериев ФИПИ.`,
      diagnosticTips:
        missing.length > 0
          ? [
              `Проверьте наличие ключевых элементов эталона: ${missing.slice(0, 4).join(', ')}`,
              'Сравните коэффициенты, заряды ионов и условия реакций в пошаговом разборе ниже.',
            ]
          : ['Сверьте расстановку коэффициентов и оформление баланса с образцом ФИПИ ниже.'],
    };
  }

  // Numeric tasks (26-28)
  if (task.format === 'number') {
    const numUser = parseFloat(cleaned.replace(/[^\d.-]/g, ''));
    const numExpected = parseFloat(normalizeAnswer(task.correctAnswer));
    const ok = !Number.isNaN(numUser) && Math.abs(numUser - numExpected) <= 0.051;
    return {
      isCorrect: ok,
      earnedPoints: ok ? task.maxPoints : 0,
      maxPoints: task.maxPoints,
      feedbackTitle: ok ? `Верно! (+${task.maxPoints} б.)` : 'Расчётная ошибка (0 б.)',
      feedbackMessage: ok
        ? `Точный расчёт! Ответ ${task.correctAnswer} совпадает с ключом ФИПИ.`
        : `Ваш ответ: ${userAnswer}. Правильный ответ: ${task.correctAnswer}.`,
      diagnosticTips: ok
        ? ['Отличная работа с молями и пропорциями!']
        : [
            'Проверьте, не забыли ли вы стехиометрический коэффициент перед веществом или округление.',
            'Откройте пошаговый разбор ниже, чтобы найти шаг, на котором разошлись числа.',
          ],
    };
  }

  // Digit sequence tasks (Part 1)
  const expected = normalizeAnswer(task.correctAnswer);
  const accepted = (task.acceptedAnswers || [task.correctAnswer]).map(normalizeAnswer);

  if (accepted.includes(cleaned)) {
    return {
      isCorrect: true,
      earnedPoints: task.maxPoints,
      maxPoints: task.maxPoints,
      feedbackTitle: `Абсолютно верно! (+${task.maxPoints} б.)`,
      feedbackMessage: `Ответ «${task.correctAnswer}» полностью соответствует ключу ФИПИ.`,
      diagnosticTips: ['Можете заглянуть в разбор дистракторов, чтобы закрепить, почему отброшены остальные варианты.'],
    };
  }

  // Check if unordered digits match when order DOES matter
  const sortedUser = cleaned.split('').sort().join('');
  const sortedExp = expected.split('').sort().join('');
  if (sortedUser === sortedExp && task.orderMatters) {
    return {
      isCorrect: false,
      earnedPoints: 0,
      maxPoints: task.maxPoints,
      feedbackTitle: 'Перепутан порядок цифр! (0 б.)',
      feedbackMessage: `Вы выбрали верные цифры (${cleaned}), но в линии №${task.fipiLine} порядок записи СТРОГО ВАЖЕН! Правильный порядок: ${task.correctAnswer}.`,
      diagnosticTips: [
        'В заданиях №2, №5–9, №14–16, №19–25 перестановка даже двух цифр обнуляет или снижает балл.',
        'Перечитайте требование порядка (например, «в порядке ВОЗРАСТАНИЯ» vs «УБЫВАНИЯ»).',
      ],
    };
  }

  // Partial credit for 2-point matching tasks (lines 6, 7, 8, 14, 15, 22, 23, 24)
  if (task.maxPoints === 2 && cleaned.length === expected.length) {
    let matches = 0;
    for (let i = 0; i < expected.length; i++) {
      if (cleaned[i] === expected[i]) matches++;
    }
    if (matches === expected.length - 1) {
      return {
        isCorrect: false,
        earnedPoints: 1,
        maxPoints: 2,
        feedbackTitle: 'Частично верно: 1 ошибка (+1 из 2 б.)',
        feedbackMessage: `По критериям ФИПИ за 1 ошибку в линии №${task.fipiLine} ставится 1 первичный балл. Ваш ответ: ${cleaned}, эталон: ${task.correctAnswer}.`,
        diagnosticTips: [
          'Найдите позицию, в которой цифра не совпала, и разберите её в блоке «Анализ ловушек» ниже.',
        ],
      };
    }
  }

  // General wrong answer with helpful diagnosis
  const extraDigits = cleaned.split('').filter((d) => !expected.includes(d));
  const missedDigits = expected.split('').filter((d) => !cleaned.includes(d));
  const tips: string[] = [];
  if (extraDigits.length > 0) {
    tips.push(`Лишние цифры в вашем ответе: ${extraDigits.join(', ')} — проверьте, почему они не подходят в разборе дистракторов.`);
  }
  if (missedDigits.length > 0) {
    tips.push(`Пропущенные верные позиции: ${missedDigits.join(', ')}.`);
  }
  tips.push('Пройдите пошаговый разбор («Шаг за шагом»), чтобы усвоить алгоритм линии №' + task.fipiLine + '.');

  return {
    isCorrect: false,
    earnedPoints: 0,
    maxPoints: task.maxPoints,
    feedbackTitle: `Есть ошибка (0/${task.maxPoints} б.)`,
    feedbackMessage: `Ваш ответ: ${userAnswer}. Эталон ФИПИ: ${task.correctAnswer}.`,
    diagnosticTips: tips,
  };
}

// =========================================================================
// FREE-FORM INTERACTIVE CHEMISTRY TUTOR & FORMULA ANALYZER
// =========================================================================

export interface TutorAnalysisResult {
  query: string;
  mode: 'element' | 'formula' | 'hydrolysis' | 'electrolysis' | 'concept';
  title: string;
  summary: string;
  steps: { title: string; body: string }[];
  egeTip: string;
}

const ATOMIC_MASSES: Record<string, number> = Object.fromEntries(
  ELEMENTS.map((el) => [el.symbol, el.symbol === 'Cl' ? 35.5 : Math.round(el.mass)])
);

function parseFormula(formula: string): Record<string, number> | null {
  // Support hydrates like CuSO4*5H2O or CuSO4·5H2O
  const clean = formula.trim().replace(/\s+/g, '').replace(/[·•.]/g, '*');
  if (!clean) return null;

  const segments = clean.split('*');
  const total: Record<string, number> = {};

  for (const seg of segments) {
    const multMatch = seg.match(/^(\d+)(.+)$/);
    const segMult = multMatch ? parseInt(multMatch[1], 10) : 1;
    const expr = multMatch ? multMatch[2] : seg;

    const counts = parseGroup(expr);
    if (!counts) return null;
    for (const [el, cnt] of Object.entries(counts)) {
      total[el] = (total[el] || 0) + cnt * segMult;
    }
  }
  return Object.keys(total).length > 0 ? total : null;
}

function parseGroup(expr: string): Record<string, number> | null {
  const stack: Record<string, number>[] = [{}];
  let i = 0;

  while (i < expr.length) {
    const ch = expr[i];
    if (ch === '(' || ch === '[') {
      stack.push({});
      i++;
    } else if (ch === ')' || ch === ']') {
      if (stack.length <= 1) return null;
      i++;
      let numStr = '';
      while (i < expr.length && /\d/.test(expr[i])) {
        numStr += expr[i++];
      }
      const mult = numStr ? parseInt(numStr, 10) : 1;
      const top = stack.pop()!;
      const cur = stack[stack.length - 1];
      for (const [el, cnt] of Object.entries(top)) {
        cur[el] = (cur[el] || 0) + cnt * mult;
      }
    } else if (/[A-Z]/.test(ch)) {
      let sym = ch;
      i++;
      if (i < expr.length && /[a-z]/.test(expr[i])) {
        sym += expr[i++];
      }
      if (!(sym in ATOMIC_MASSES)) return null;
      let numStr = '';
      while (i < expr.length && /\d/.test(expr[i])) {
        numStr += expr[i++];
      }
      const cnt = numStr ? parseInt(numStr, 10) : 1;
      const cur = stack[stack.length - 1];
      cur[sym] = (cur[sym] || 0) + cnt;
    } else {
      return null;
    }
  }
  if (stack.length !== 1) return null;
  return stack[0];
}

// Known salts for instant Hydrolysis & Electrolysis tutorial breakdown
const STRONG_BASES = new Set(['Li', 'Na', 'K', 'Rb', 'Cs', 'Ca', 'Sr', 'Ba']);
const WEAK_BASES = new Set(['NH4', 'Mg', 'Al', 'Cr', 'Fe', 'Zn', 'Cu', 'Ag', 'Pb', 'Ni', 'Mn']);
const STRONG_ACID_ANIONS = new Set(['Cl', 'Br', 'I', 'NO3', 'SO4', 'ClO4', 'ClO3', 'MnO4']);
const WEAK_ACID_ANIONS = new Set(['F', 'S', 'SO3', 'CO3', 'SiO3', 'PO4', 'NO2', 'CH3COO', 'HCO3', 'HS']);

function splitSalt(formula: string): { cation: string; anion: string } | null {
  const f = formula.trim();
  const patterns: { re: RegExp; cation: string; anion: string }[] = [
    { re: /^CH3COO(Na|K|Li|NH4)$/i, cation: 'Na', anion: 'CH3COO' },
    { re: /^(Na|K|Li|Rb|Cs)2?(CO3|SO4|SO3|S|SiO3|PO4|CrO4|Cr2O7)$/, cation: '$1', anion: '$2' },
    { re: /^(Na|K|Li)(Cl|Br|I|F|NO3|NO2|HCO3|HSO4|ClO4)$/, cation: '$1', anion: '$2' },
    { re: /^(NH4)2?(Cl|Br|I|NO3|SO4|CO3|S)$/, cation: 'NH4', anion: '$2' },
    { re: /^(Ba|Ca|Mg|Zn|Cu|Fe|Pb|Mn)(Cl|Br|I|NO3|SO4|CO3|S)2?$/, cation: '$1', anion: '$2' },
    { re: /^(Al|Cr|Fe)(Cl|Br|NO3)3$/, cation: '$1', anion: '$2' },
    { re: /^(Al|Cr|Fe)2\(SO4\)3$/, cation: '$1', anion: 'SO4' },
    { re: /^(Ag)(NO3|F)$/, cation: 'Ag', anion: '$2' },
    { re: /^(Cu|Zn|Fe|Mg|Ca|Ba)\(NO3\)2$/, cation: '$1', anion: 'NO3' },
  ];

  for (const p of patterns) {
    const m = f.match(p.re);
    if (m) {
      const cat = p.cation.startsWith('$') ? m[parseInt(p.cation.slice(1), 10)] : p.cation;
      const ani = p.anion.startsWith('$') ? m[parseInt(p.anion.slice(1), 10)] : p.anion;
      return { cation: cat, anion: ani };
    }
  }
  return null;
}

export function analyzeChemistryQuery(rawQuery: string, requestedMode?: string): TutorAnalysisResult {
  const q = rawQuery.trim();
  const qLower = q.toLowerCase();

  // 1. Check if query is a chemical element (symbol, Russian name, or atomic number Z)
  const zNum = /^\d+$/.test(q) ? parseInt(q, 10) : null;
  const matchedEl = ELEMENTS.find(
    (e) =>
      e.symbol.toLowerCase() === qLower ||
      e.nameRu.toLowerCase() === qLower ||
      (zNum !== null && e.z === zNum)
  );

  if (matchedEl) {
    return {
      query: q,
      mode: 'element',
      title: `Полный разбор элемента: ${matchedEl.nameRu} (${matchedEl.symbol}, Z = ${matchedEl.z})`,
      summary: `Период ${matchedEl.period}, группа ${matchedEl.egeGroup}, ${matchedEl.block}-элемент, Ar ≈ ${matchedEl.mass}.`,
      steps: [
        {
          title: 'Шаг 1. Электронная конфигурация в основном состоянии',
          body: `${matchedEl.symbol} (Z=${matchedEl.z}): ${matchedEl.config}. Число протонов и электронов = ${matchedEl.z}.`,
        },
        {
          title: 'Шаг 2. Характерные степени окисления и электроотрицательность',
          body: `Степени окисления: ${matchedEl.oxidationStates}. Электроотрицательность по Полингу: ${matchedEl.electronegativity ?? 'инертный газ (не образует обычных связей)'}.`,
        },
        {
          title: 'Шаг 3. Положение в ЕГЭ и важные особенности',
          body: matchedEl.egeNote || `Типичный ${matchedEl.block}-элемент ${matchedEl.egeGroup} группы. Помните правило: в периоде слева направо ЭО растёт, радиус убывает.`,
        },
      ],
      egeTip:
        matchedEl.symbol === 'Cr' || matchedEl.symbol === 'Cu' || matchedEl.symbol === 'Ag'
          ? 'ВНИМАНИЕ (Линия №1 ФИПИ): у этого элемента в основном состоянии происходит ПРОСКОК электрона с внешнего s-подуровня на d-подуровень!'
          : 'Для задания №1 ФИПИ всегда различайте электроны ВНЕШНЕГО уровня и ВАЛЕНТНЫЕ электроны (для d-элементов валентные = ns + (n−1)d).',
    };
  }

  // 2. Salt analysis for Hydrolysis or Electrolysis
  const salt = splitSalt(q);
  if (salt && (requestedMode === 'hydrolysis' || requestedMode === 'electrolysis')) {
    if (requestedMode === 'hydrolysis') {
      const strongCat = STRONG_BASES.has(salt.cation);
      const strongAni = STRONG_ACID_ANIONS.has(salt.anion);
      let type = 'Гидролиз НЕ идёт';
      let ph = 'pH = 7 (нейтральная)';
      let indicator = 'Лакмус — фиолетовый, метилоранж — оранжевый, фенолфталеин — бесцветный.';
      let mechanism = 'Оба иона образованы сильным основанием и сильной кислотой — с водой не связываются.';

      if (salt.anion === 'HSO4') {
        type = 'Диссоциация кислой соли сильной кислоты';
        ph = 'pH < 7 (сильнокислая)';
        indicator = 'Лакмус — красный, метилоранж — розовый.';
        mechanism = 'HSO₄⁻ ⇌ H⁺ + SO₄²⁻ — кислая соль сильной серной кислоты диссоциирует с отщеплением H⁺.';
      } else if (salt.anion === 'HCO3') {
        type = 'Гидролиз по аниону преобладает над диссоциацией';
        ph = 'pH > 7 (слабощелочная, ≈ 8,3)';
        indicator = 'Лакмус — синий, фенолфталеин — бледно-малиновый.';
        mechanism = 'HCO₃⁻ + H₂O ⇌ H₂CO₃ + OH⁻.';
      } else if (strongCat && !strongAni) {
        type = 'Гидролиз по АНИОНУ';
        ph = 'pH > 7 (щелочная)';
        indicator = 'Лакмус — синий, фенолфталеин — малиновый, метилоранж — жёлтый.';
        mechanism = `Слабый анион ${salt.anion} связывает H⁺ из воды, освобождая избыток OH⁻.`;
      } else if (!strongCat && strongAni) {
        type = 'Гидролиз по КАТИОНУ';
        ph = 'pH < 7 (кислая)';
        indicator = 'Лакмус — красный, метилоранж — розовый, фенолфталеин — бесцветный.';
        mechanism = `Слабый катион ${salt.cation} связывает OH⁻ из воды, освобождая избыток H⁺.`;
      } else if (!strongCat && !strongAni) {
        type = 'Гидролиз по КАТИОНУ И АНИОНУ (часто необратимый!)';
        ph = 'Зависит от силы (около pH ≈ 7 или выпадает осадок + газ)';
        indicator = 'Проверьте таблицу растворимости на прочерк «—» (совместный гидролиз).';
        mechanism = 'Оба иона слабые — взаимно усиливают гидролиз друг друга.';
      }

      return {
        query: q,
        mode: 'hydrolysis',
        title: `Разбор гидролиза соли ${q} (Линия №21 ФИПИ)`,
        summary: `${type} → ${ph}`,
        steps: [
          {
            title: 'Шаг 1. Определяем силу основания и кислоты',
            body: `Катион ${salt.cation} — ${strongCat ? 'от СИЛЬНОГО основания (щёлочи)' : 'от СЛАБОГО основания'}. Анион ${salt.anion} — ${strongAni ? 'от СИЛЬНОЙ кислоты' : 'от СЛАБОЙ кислоты'}.`,
          },
          {
            title: 'Шаг 2. Правило ЕГЭ: гидролиз по слабому, среда по сильному',
            body: mechanism,
          },
          {
            title: 'Шаг 3. Среда и окраска индикаторов',
            body: `${ph}. ${indicator}`,
          },
        ],
        egeTip: 'В линии №21 сравнивайте не только среду, но и силу: H₂SO₄ кислее HCl, а Ba(OH)₂ щелочнее NaOH при равных молярных концентрациях!',
      };
    }

    if (requestedMode === 'electrolysis') {
      const idx = REACTIVITY_SERIES.findIndex((r) => r.symbol === salt.cation);
      const alIdx = REACTIVITY_SERIES.findIndex((r) => r.symbol === 'Al');
      const hIdx = REACTIVITY_SERIES.findIndex((r) => r.symbol === 'H₂');

      let cathode = '2H₂O + 2e⁻ → H₂↑ + 2OH⁻ (выделяется только водород H₂)';
      if (salt.cation === 'NH4') {
        cathode = '2H₂O + 2e⁻ → H₂↑ + 2OH⁻ (выделяется водород H₂)';
      } else if (idx > alIdx && idx < hIdx) {
        cathode = `Металл средней активности (${salt.cation}): на катоде одновременно выделяются металл ${salt.cation} и H₂↑!`;
      } else if (idx > hIdx) {
        cathode = `Малоактивный металл (после H): на катоде выделяется ТОЛЬКО чистый металл ${salt.cation}!`;
      }

      const oxygenFree = ['Cl', 'Br', 'I', 'S'].includes(salt.anion);
      let anode = '2H₂O − 4e⁻ → O₂↑ + 4H⁺ (кислородсодержащий анион или F⁻ → выделяется кислород O₂)';
      if (oxygenFree) {
        anode = `Бескислородный анион ${salt.anion} → окисляется сам анион: выделяется ${salt.anion === 'S' ? 'S↓' : salt.anion + '₂↑'}`;
      } else if (salt.anion === 'CH3COO') {
        anode = 'Синтез Кольбе! 2CH₃COO⁻ − 2e⁻ → C₂H₆↑ + 2CO₂↑ (этан и углекислый газ)';
      }

      return {
        query: q,
        mode: 'electrolysis',
        title: `Разбор электролиза водного раствора ${q} (Линия №20 ФИПИ)`,
        summary: `Инертные электроды (графит/Pt), водный раствор ${q}.`,
        steps: [
          { title: 'Шаг 1. Катодный процесс (−, восстановление)', body: cathode },
          { title: 'Шаг 2. Анодный процесс (+, окисление)', body: anode },
          {
            title: 'Шаг 3. Что остаётся в растворе?',
            body:
              WEAK_BASES.has(salt.cation) && !oxygenFree
                ? 'У катода расходуется катион металла, у анода накапливаются H⁺ → раствор подкисляется (образуется кислота).'
                : STRONG_BASES.has(salt.cation) && oxygenFree
                  ? 'У катода образуются OH⁻, у анода уходит галоген → в растворе накапливается щёлочь!'
                  : STRONG_BASES.has(salt.cation) && !oxygenFree
                    ? 'И на катоде, и на аноде разлагается только вода (2H₂O → 2H₂↑ + O₂↑) — концентрация соли растёт!'
                    : 'Соль полностью расходуется с выделением простых веществ на обоих электродах.',
          },
        ],
        egeTip: 'Запомните границу на катоде: до Al включительно — ТОЛЬКО H₂; от Mn до Pb — металл + H₂; после H (Cu, Hg, Ag, Au) — ТОЛЬКО металл. На аноде F⁻ НЕ окисляется (идёт O₂)!',
      };
    }
  }

  // 3. Parse chemical formula for Molar Mass, Elemental Composition, Mass %
  const parsed = parseFormula(q);
  if (parsed) {
    let molarMass = 0;
    const parts: string[] = [];
    const percents: string[] = [];

    for (const [sym, cnt] of Object.entries(parsed)) {
      const ar = ATOMIC_MASSES[sym];
      molarMass += ar * cnt;
      parts.push(`${cnt}·Ar(${sym}) = ${cnt}·${ar} = ${cnt * ar}`);
    }
    for (const [sym, cnt] of Object.entries(parsed)) {
      const ar = ATOMIC_MASSES[sym];
      const w = ((ar * cnt) / molarMass) * 100;
      percents.push(`ω(${sym}) = ${w.toFixed(2)}%`);
    }

    const extraSteps: { title: string; body: string }[] = [
      {
        title: 'Шаг 1. Атомный состав и молярная масса M (г/моль)',
        body: `M(${q}) = ${parts.join(' + ')} = ${molarMass} г/моль.`,
      },
      {
        title: 'Шаг 2. Массовые доли элементов (для №33 и №34)',
        body: percents.join('  |  '),
      },
    ];

    if (salt) {
      const strongCat = STRONG_BASES.has(salt.cation);
      const strongAni = STRONG_ACID_ANIONS.has(salt.anion);
      extraSteps.push({
        title: 'Шаг 3. Среда водного раствора (гидролиз)',
        body:
          strongCat && !strongAni
            ? 'Щелочная среда (pH > 7, гидролиз по аниону).'
            : !strongCat && strongAni
              ? 'Кислая среда (pH < 7, гидролиз по катиону).'
              : strongCat && strongAni
                ? 'Нейтральная среда (pH = 7, гидролиз не идёт).'
                : 'Двойной гидролиз (проверьте таблицу растворимости).',
      });
    }

    return {
      query: q,
      mode: 'formula',
      title: `Химический разбор формулы ${q}`,
      summary: `Молярная масса M(${q}) = ${molarMass} г/моль (по округлённым атомным массам ЕГЭ, Cl = 35,5).`,
      steps: extraSteps,
      egeTip: 'На ЕГЭ по химии ВСЕ атомные массы округляют до целых чисел, КРОМЕ хлора: Ar(Cl) = 35,5!',
    };
  }

  // 4. Conceptual chemistry keywords tutor
  if (qLower.includes('марковников') || qLower.includes('алкен')) {
    return {
      query: q,
      mode: 'concept',
      title: 'Правило Марковникова и присоединение к алкенам',
      summary: 'Электрофильное присоединение (AdE) полярных молекул HX / H₂O к несимметричным алкенам.',
      steps: [
        { title: 'Шаг 1. Суть правила', body: 'При присоединении HX к несимметричному алкену водород идёт к более гидрированному атому углерода у двойной связи, а галоген/OH — к менее гидрированному.' },
        { title: 'Шаг 2. Механизм (почему так?)', body: 'Протон H⁺ атакует π-связь так, чтобы образовался наиболее устойчивый карбокатион (третичный > вторичный > первичный).' },
        { title: 'Шаг 3. Исключения ЕГЭ (против правила!)', body: '1) HBr в присутствии пероксидов H₂O₂ (эффект Хараша); 2) Наличие сильных акцепторов рядом с двойной связью (–CF₃, –COOH, –CHO, –NO₂).' },
      ],
      egeTip: 'Посмотрите интерактивную анимацию «Механизмы органических реакций» в разделе Лаборатория!',
    };
  }

  if (qLower.includes('ле шателье') || qLower.includes('равновес')) {
    return {
      query: q,
      mode: 'concept',
      title: 'Принцип Ле Шателье — алгоритм для линии №22',
      summary: 'Система всегда стремится ослабить оказанное на неё внешнее воздействие.',
      steps: [
        { title: 'Температура', body: 'Нагрев (+T) смещает в сторону ЭНДОтермической реакции (−Q). Охлаждение (−T) — в сторону ЭКЗО (+Q).' },
        { title: 'Давление (только для газов!)', body: 'Повышение давления (+P) смещает туда, где МЕНЬШЕ молей газообразных веществ.' },
        { title: 'Концентрация и катализатор', body: 'Добавление реагента толкает равновесие вправо. Твёрдые вещества и катализатор равновесие НЕ смещают!' },
      ],
      egeTip: 'Поэкспериментируйте с ползунками T, P и катализатора в живой анимации «Принцип Ле Шателье»!',
    };
  }

  if (qLower.includes('kmno4') || qLower.includes('перманганат') || qLower.includes('овр')) {
    return {
      query: q,
      mode: 'concept',
      title: 'Памятка по ОВР с перманганатом калия KMnO₄ (Линия №29)',
      summary: 'Продукт восстановления Mn(+7) полностью зависит от среды раствора.',
      steps: [
        { title: 'Кислая среда (H₂SO₄)', body: 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O (малиновый раствор ОБЕСЦВЕЧИВАЕТСЯ!)' },
        { title: 'Нейтральная среда (H₂O)', body: 'MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂↓ + 4OH⁻ (выпадает БУРЫЙ осадок MnO₂!)' },
        { title: 'Щелочная среда (KOH)', body: 'MnO₄⁻ + 1e⁻ → MnO₄²⁻ (раствор становится ЗЕЛЁНЫМ — манганат K₂MnO₄!)' },
      ],
      egeTip: 'Для подкисления KMnO₄ на ЕГЭ обычно берут H₂SO₄, а не HCl (потому что Cl⁻ сам окисляется перманганатом до хлора Cl₂↑!).',
    };
  }

  return {
    query: q,
    mode: 'concept',
    title: `Подсказка наставника по запросу «${q}»`,
    summary: 'Введите химическую формулу (например, KMnO4, Al2(SO4)3, CuSO4*5H2O), символ элемента (Cr, Fe, 24), соль для гидролиза/электролиза (Na2CO3, CuSO4) или термин (Марковников, Ле Шателье, KMnO4).',
    steps: [
      { title: 'Разбор формулы', body: 'Напишите «H2SO4», «Ca(OH)2» или «CuSO4*5H2O» — наставник вычислит молярную массу и массовые доли.' },
      { title: 'Разбор элемента', body: 'Напишите «Cr», «Cu», «Fe» или «24» — получите электронную конфигурацию, проскоки и ловушки №1–3.' },
      { title: 'Гидролиз и электролиз', body: 'Переключите режим на «Гидролиз» или «Электролиз» и введите соль (например, «Na2CO3», «AlCl3», «CuSO4», «NaCl»).' },
    ],
    egeTip: 'В банке заданий ФИПИ у КАЖДОГО из 34 типов заданий также есть встроенный пошаговый разбор с анализом всех ловушек!',
  };
}
