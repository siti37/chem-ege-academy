import type { ExamEra } from './fipi-meta';

export interface TutorStep {
  title: string;
  hint: string;
  detail: string;
}

export interface FipiTask {
  id: string;
  fipiLine: number; // 1..34
  part: 1 | 2;
  era: ExamEra;
  year: number;
  sourceBadge: string;
  section: 'general' | 'inorganic' | 'organic' | 'calculations';
  difficulty: 'Базовый' | 'Повышенный' | 'Высокий';
  maxPoints: number;
  format: 'digits' | 'number' | 'open';
  orderMatters: boolean;
  prompt: string;
  items?: string[];
  matchLeft?: string[];
  matchRight?: string[];
  correctAnswer: string;
  acceptedAnswers?: string[];
  rubricKeywords?: string[];
  modelSolution?: string;
  tutorSteps: TutorStep[];
  distractorAnalysis: string[];
  linkedTheoryId: string;
  linkedAnimationId: string;
}

export const FIPI_TASKS_PART1: FipiTask[] = [
  // ===================== LINE 1 =====================
  {
    id: 'fipi-01-2025',
    fipiLine: 1,
    part: 1,
    era: '2025-2026',
    year: 2025,
    sourceBadge: 'ФИПИ Основная волна 2025 (Линия №1)',
    section: 'general',
    difficulty: 'Базовый',
    maxPoints: 1,
    format: 'digits',
    orderMatters: false,
    prompt:
      'Для выполнения задания используйте ряд химических элементов. Определите, атомы каких двух из указанных элементов в основном состоянии имеют на внешнем энергетическом уровне ровно один электрон (ns¹).',
    items: ['1) Cr', '2) Mn', '3) Na', '4) Mg', '5) Si'],
    correctAnswer: '13',
    acceptedAnswers: ['13', '31'],
    tutorSteps: [
      { title: 'Запишите электронные конфигурации', hint: 'Вспомните про проскок электрона у d-элементов!', detail: 'Cr (Z=24): [Ar] 3d⁵ 4s¹; Mn (Z=25): [Ar] 3d⁵ 4s²; Na (Z=11): [Ne] 3s¹; Mg (Z=12): [Ne] 3s²; Si (Z=14): [Ne] 3s² 3p².' },
      { title: 'Посчитайте электроны на внешнем уровне', hint: 'Внешний уровень — это максимальное значение главного квантового числа n.', detail: 'У Cr внешний уровень 4s¹ (1 e⁻ благодаря проскоку!); у Na внешний уровень 3s¹ (1 e⁻).' },
      { title: 'Сформируйте ответ', hint: 'Порядок цифр в линии №1 не важен.', detail: 'Подходят 1 (Cr) и 3 (Na) → ответ 13 (или 31).' },
    ],
    distractorAnalysis: [
      'Mn (2) — 4s² (два электрона на внешнем уровне, проскока нет).',
      'Mg (4) — 3s² (два электрона на внешнем уровне).',
      'Si (5) — 3s²3p² (четыре электрона на внешнем уровне).',
    ],
    linkedTheoryId: 'gen-atom-periodic',
    linkedAnimationId: 'atom-orbitals',
  },
  {
    id: 'fipi-01-2019',
    fipiLine: 1,
    part: 1,
    era: '2017-2021',
    year: 2019,
    sourceBadge: 'ФИПИ Архив 2019 (Линия №1)',
    section: 'general',
    difficulty: 'Базовый',
    maxPoints: 1,
    format: 'digits',
    orderMatters: false,
    prompt:
      'Определите, атомы каких двух из указанных элементов в основном состоянии имеют электронную конфигурацию внешнего энергетического уровня ns²np³.',
    items: ['1) N', '2) S', '3) P', '4) Al', '5) Cl'],
    correctAnswer: '13',
    acceptedAnswers: ['13', '31'],
    tutorSteps: [
      { title: 'Свяжите конфигурацию с номером группы', hint: 'ns²np³ — это 5 валентных электронов (VA группа).', detail: 'Главная подгруппа V группы (VA) содержит азот N и фосфор P.' },
      { title: 'Проверьте конфигурации', hint: 'Сверьте число p-электронов.', detail: 'N: 2s²2p³; P: 3s²3p³. Оба подходят.' },
    ],
    distractorAnalysis: [
      'S (2) — 3s²3p⁴ (VIA группа).',
      'Al (4) — 3s²3p¹ (IIIA группа).',
      'Cl (5) — 3s²3p⁵ (VIIA группа).',
    ],
    linkedTheoryId: 'gen-atom-periodic',
    linkedAnimationId: 'atom-orbitals',
  },

  // ===================== LINE 2 =====================
  {
    id: 'fipi-02-2025',
    fipiLine: 2,
    part: 1,
    era: '2025-2026',
    year: 2025,
    sourceBadge: 'ФИПИ 2025 (Линия №2)',
    section: 'general',
    difficulty: 'Базовый',
    maxPoints: 1,
    format: 'digits',
    orderMatters: true,
    prompt:
      'Из указанных в ряду химических элементов выберите три p-элемента. Расположите выбранные элементы в порядке УСИЛЕНИЯ кислотных свойств их высших гидроксидов. (Порядок цифр важен!)',
    items: ['1) Si', '2) Mg', '3) S', '4) P', '5) Na'],
    correctAnswer: '143',
    acceptedAnswers: ['143'],
    tutorSteps: [
      { title: 'Отберите три p-элемента', hint: 'Na и Mg — это s-элементы IA и IIA групп.', detail: 'p-элементы в ряду: Si (1), S (3), P (4) — все из 3-го периода.' },
      { title: 'Определите тренд кислотности высших гидроксидов', hint: 'Слева направо по периоду неметаллические свойства и кислотность растут.', detail: 'H₂SiO₃ (слабая) < H₃PO₄ (средняя) < H₂SO₄ (сильная).' },
      { title: 'Запишите номера строго в порядке усиления', hint: 'Сначала самый слабый, затем сильнее.', detail: 'Si (1) → P (4) → S (3) ⇒ 143.' },
    ],
    distractorAnalysis: [
      'Mg (2) и Na (5) — s-элементы, не подходят по первому условию.',
      'Ошибка 341 возникает, если записать в порядке ослабления вместо усиления.',
    ],
    linkedTheoryId: 'gen-atom-periodic',
    linkedAnimationId: 'atom-orbitals',
  },
  {
    id: 'fipi-02-2013',
    fipiLine: 2,
    part: 1,
    era: '2009-2016',
    year: 2013,
    sourceBadge: 'ФИПИ Архив 2013 (Ретро-линия A2 → №2)',
    section: 'general',
    difficulty: 'Базовый',
    maxPoints: 1,
    format: 'digits',
    orderMatters: true,
    prompt:
      'Выберите три элемента, находящиеся в одной главной подгруппе (VIIA), и расположите их в порядке ВОЗРАСТАНИЯ кислотных свойств их водородных соединений (HЭ).',
    items: ['1) Cl', '2) F', '3) O', '4) Br', '5) S'],
    correctAnswer: '214',
    acceptedAnswers: ['214'],
    tutorSteps: [
      { title: 'Найдите элементы VIIA группы', hint: 'Галогены: F, Cl, Br.', detail: 'Выбираем F (2), Cl (1), Br (4).' },
      { title: 'Вспомните ловушку бескислородных кислот!', hint: 'Вниз по группе радиус растёт → связь H–Hal слабее → H⁺ отрывается легче!', detail: 'Сила кислот растёт вниз по группе: HF (слабая!) < HCl (сильная) < HBr (ещё сильнее).' },
      { title: 'Запишите порядок возрастания', hint: 'От самой слабой HF к самой сильной HBr.', detail: 'F (2) → Cl (1) → Br (4) ⇒ 214.' },
    ],
    distractorAnalysis: [
      'Ловушка: многие по ошибке пишут 412, думая, что раз F самый электроотрицательный, то HF самая сильная кислота. На самом деле HF — СЛАБАЯ кислота!',
    ],
    linkedTheoryId: 'gen-atom-periodic',
    linkedAnimationId: 'atom-orbitals',
  },

  // ===================== LINE 3 =====================
  {
    id: 'fipi-03-2024',
    fipiLine: 3,
    part: 1,
    era: '2022-2024',
    year: 2024,
    sourceBadge: 'ФИПИ 2024 (Линия №3)',
    section: 'general',
    difficulty: 'Базовый',
    maxPoints: 1,
    format: 'digits',
    orderMatters: false,
    prompt:
      'Из указанных в ряду элементов выберите два элемента, которые образуют устойчивые анионы состава ЭO₄²⁻ с одинаковой степенью окисления центрального атома.',
    items: ['1) Cr', '2) Mn', '3) S', '4) P', '5) N'],
    correctAnswer: '13',
    acceptedAnswers: ['13', '31', '12', '21', '23', '32'],
    tutorSteps: [
      { title: 'Определите степень окисления Э в ЭO₄²⁻', hint: 'x + 4·(−2) = −2.', detail: 'x = +6. Нужны элементы, образующие оксоанион ЭO₄²⁻ в с.о. +6.' },
      { title: 'Проверьте все 5 элементов', hint: 'Вспомните хромат, сульфат и манганат.', detail: 'Cr → CrO₄²⁻ (+6, хромат), S → SO₄²⁻ (+6, сульфат). У Mn тоже есть MnO₄²⁻ (+6, манганат), но в классическом ряду ЕГЭ пара Cr и S — самые устойчивые (мы принимаем 13, а также пары с Mn!).' },
    ],
    distractorAnalysis: [
      'P (4) образует PO₄³⁻ (заряд 3−, с.о. +5).',
      'N (5) образует NO₃⁻ (заряд 1−, с.о. +5).',
    ],
    linkedTheoryId: 'base-basics',
    linkedAnimationId: 'atom-orbitals',
  },

  // ===================== LINE 4 =====================
  {
    id: 'fipi-04-2026',
    fipiLine: 4,
    part: 1,
    era: '2025-2026',
    year: 2026,
    sourceBadge: 'ФИПИ Демо 2026 (Линия №4)',
    section: 'general',
    difficulty: 'Базовый',
    maxPoints: 1,
    format: 'digits',
    orderMatters: false,
    prompt:
      'Из предложенного перечня выберите два вещества немолекулярного строения, в которых присутствует ковалентная неполярная химическая связь.',
    items: ['1) Na₂O₂', '2) NH₄Cl', '3) CaC₂', '4) H₂O₂', '5) SiO₂'],
    correctAnswer: '13',
    acceptedAnswers: ['13', '31'],
    tutorSteps: [
      { title: 'Отсейте вещества молекулярного строения', hint: 'Пероксид водорода — жидкость, молекулярная решётка.', detail: 'H₂O₂ (4) имеет молекулярное строение — сразу вычёркиваем.' },
      { title: 'Найдите ковалентную неполярную связь (одинаковые атомы неметаллов)', hint: 'Ищите пероксид-ион [O–O]²⁻ и ацетиленид-ион [C≡C]²⁻.', detail: 'В Na₂O₂ (1) — ионная решётка + неполярная связь O–O. В CaC₂ (3) — ионная решётка + неполярная связь C≡C.' },
    ],
    distractorAnalysis: [
      'NH₄Cl (2) — немолекулярное, но ковалентные связи только полярные (N–H).',
      'H₂O₂ (4) — есть неполярная связь O–O, но строение МОЛЕКУЛЯРНОЕ!',
      'SiO₂ (5) — атомная решётка, связи только ковалентные полярные (Si–O).',
    ],
    linkedTheoryId: 'gen-bonding',
    linkedAnimationId: 'chemical-bonds',
  },

  // ===================== LINE 5 =====================
  {
    id: 'fipi-05-2025',
    fipiLine: 5,
    part: 1,
    era: '2025-2026',
    year: 2025,
    sourceBadge: 'ФИПИ 2025 (Линия №5)',
    section: 'inorganic',
    difficulty: 'Базовый',
    maxPoints: 1,
    format: 'digits',
    orderMatters: true,
    prompt:
      'Среди предложенных формул веществ выберите: А) среднюю соль; Б) несолеобразующий оксид; В) амфотерный гидроксид. Запишите три цифры в порядке АБВ.',
    items: [
      '1) NaH₂PO₂',
      '2) NaHCO₃',
      '3) N₂O',
      '4) NO₂',
      '5) Be(OH)₂',
      '6) Ba(OH)₂',
      '7) Fe(OH)₂',
      '8) CO₂',
      '9) MgOHCl',
    ],
    correctAnswer: '135',
    acceptedAnswers: ['135'],
    tutorSteps: [
      { title: 'А) Ищем среднюю соль (ловушка!)', hint: 'Вспомните основность фосфорноватистой кислоты H₃PO₂.', detail: 'H₃PO₂ — одноосновная кислота, поэтому NaH₂PO₂ (1) — СРЕДНЯЯ соль! NaHCO₃ (2) — кислая, MgOHCl (9) — основная.' },
      { title: 'Б) Ищем несолеобразующий оксид', hint: 'Их 4 в ЕГЭ: CO, NO, N₂O, SiO.', detail: 'N₂O (3) — несолеобразующий оксид. NO₂ и CO₂ — кислотные.' },
      { title: 'В) Ищем амфотерный гидроксид', hint: 'Be, Zn, Al, Cr(III), Fe(III).', detail: 'Be(OH)₂ (5) — амфотерный гидроксид. Ba(OH)₂ — щёлочь, Fe(OH)₂ — основание.' },
    ],
    distractorAnalysis: [
      'NaHCO₃ (2) — кислая соль; MgOHCl (9) — основная соль.',
      'NO₂ (4) — кислотный оксид (с NaOH даёт NaNO₂ + NaNO₃).',
      'Fe(OH)₂ (7) — проявляет преимущественно основные свойства (в ЕГЭ амфотерным считается Fe(OH)₃!).',
    ],
    linkedTheoryId: 'base-classes',
    linkedAnimationId: 'ion-exchange',
  },

  // ===================== LINE 6 =====================
  {
    id: 'fipi-06-2024',
    fipiLine: 6,
    part: 1,
    era: '2022-2024',
    year: 2024,
    sourceBadge: 'ФИПИ 2024 (Линия №6)',
    section: 'inorganic',
    difficulty: 'Повышенный',
    maxPoints: 2,
    format: 'digits',
    orderMatters: true,
    prompt:
      'Даны две пробирки с осадком гидроксида алюминия Al(OH)₃. В первую пробирку добавили раствор вещества X, при этом осадок полностью растворился. Во вторую пробирку добавили раствор вещества Y — осадок также растворился. Выберите X и Y (X — сильная кислота, Y — щёлочь). Запишите две цифры XY.',
    items: ['1) NH₃·H₂O', '2) H₂S', '3) HNO₃', '4) KOH', '5) NaCl'],
    correctAnswer: '34',
    acceptedAnswers: ['34'],
    tutorSteps: [
      { title: 'Вспомните амфотерность Al(OH)₃', hint: 'Амфотерный гидроксид растворяется в сильных кислотах и щелочах.', detail: 'С сильной кислотой HNO₃ (3): Al(OH)₃ + 3HNO₃ → Al(NO₃)₃ + 3H₂O.' },
      { title: 'Проверьте щёлочь vs аммиак', hint: 'Растворяется ли Al(OH)₃ в водном аммиаке?', detail: 'Al(OH)₃ растворяется в KOH (4): Al(OH)₃ + KOH → K[Al(OH)₄], но НЕ растворяется в слабом NH₃·H₂O!' },
    ],
    distractorAnalysis: [
      'NH₃·H₂O (1) — слишком слабое основание, Al(OH)₃ в нём не растворяется (в отличие от Zn(OH)₂ и Cu(OH)₂!).',
      'H₂S (2) — слабая кислота, не растворяет Al(OH)₃.',
    ],
    linkedTheoryId: 'inorg-metals',
    linkedAnimationId: 'ion-exchange',
  },

  // ===================== LINE 7 =====================
  {
    id: 'fipi-07-2025',
    fipiLine: 7,
    part: 1,
    era: '2025-2026',
    year: 2025,
    sourceBadge: 'ФИПИ 2025 (Линия №7)',
    section: 'inorganic',
    difficulty: 'Повышенный',
    maxPoints: 2,
    format: 'digits',
    orderMatters: true,
    prompt:
      'Установите соответствие между формулой вещества и реагентами, с КАЖДЫМ из которых это вещество может взаимодействовать. Запишите 4 цифры для АБВГ.',
    matchLeft: ['А) SiO₂', 'Б) ZnO', 'В) Cu', 'Г) BaCl₂'],
    matchRight: [
      '1) HF, NaOH, CaCO₃',
      '2) HCl, KOH, Na₂CO₃',
      '3) HNO₃(конц), FeCl₃, AgNO₃',
      '4) H₂SO₄, AgNO₃, Na₂CO₃',
      '5) H₂O, O₂, HCl',
    ],
    correctAnswer: '1234',
    acceptedAnswers: ['1234'],
    tutorSteps: [
      { title: 'А) SiO₂ — кислотный оксид с атомной решёткой', hint: 'С какой единственной кислотой реагирует SiO₂?', detail: 'SiO₂ реагирует с HF (→ SiF₄), NaOH и CaCO₃ (сплавление → CaSiO₃ + CO₂) ⇒ А = 1.' },
      { title: 'Б) ZnO — амфотерный оксид', hint: 'Реагирует и с кислотами, и со щелочами, и с карбонатами при сплавлении.', detail: 'ZnO + HCl, ZnO + KOH, ZnO + Na₂CO₃(сплавл. → Na₂ZnO₂ + CO₂) ⇒ Б = 2.' },
      { title: 'В) Cu — малоактивный металл', hint: 'Не реагирует с HCl, но реагирует с HNO₃, солями Fe³⁺ и Ag⁺!', detail: 'Cu + HNO₃(конц), Cu + 2FeCl₃ → CuCl₂ + 2FeCl₂, Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag ⇒ В = 3.' },
      { title: 'Г) BaCl₂ — растворимая соль', hint: 'Ищем осадки BaSO₄↓, AgCl↓, BaCO₃↓.', detail: 'С H₂SO₄ → BaSO₄↓, с AgNO₃ → AgCl↓, с Na₂CO₃ → BaCO₃↓ ⇒ Г = 4.' },
    ],
    distractorAnalysis: [
      'Строка 5 не подходит никому: SiO₂, ZnO и Cu не реагируют с H₂O, а BaCl₂ не реагирует с O₂ и HCl.',
    ],
    linkedTheoryId: 'inorg-nonmetals',
    linkedAnimationId: 'redox-transfer',
  },

  // ===================== LINE 8 =====================
  {
    id: 'fipi-08-2023',
    fipiLine: 8,
    part: 1,
    era: '2022-2024',
    year: 2023,
    sourceBadge: 'ФИПИ 2023 (Линия №8)',
    section: 'inorganic',
    difficulty: 'Повышенный',
    maxPoints: 2,
    format: 'digits',
    orderMatters: true,
    prompt:
      'Установите соответствие между реагирующими веществами и продуктами их взаимодействия. Запишите 4 цифры для АБВГ.',
    matchLeft: [
      'А) Fe + Cl₂ (t°)',
      'Б) Fe + HCl (р-р)',
      'В) Fe + I₂ (t°)',
      'Г) Fe₂O₃ + HI (р-р)',
    ],
    matchRight: [
      '1) FeCl₃',
      '2) FeCl₂ + H₂',
      '3) FeI₂',
      '4) FeI₂ + I₂ + H₂O',
      '5) FeI₃ + H₂O',
      '6) FeCl₃ + H₂',
    ],
    correctAnswer: '1234',
    acceptedAnswers: ['1234'],
    tutorSteps: [
      { title: 'А) Fe + Cl₂', hint: 'Хлор — сильный окислитель.', detail: '2Fe + 3Cl₂ → 2FeCl₃ (+3) ⇒ А = 1.' },
      { title: 'Б) Fe + HCl', hint: 'Протон H⁺ — слабый окислитель.', detail: 'Fe + 2HCl → FeCl₂ (+2) + H₂↑ ⇒ Б = 2.' },
      { title: 'В) Fe + I₂', hint: 'Йод — слабый окислитель, FeI₃ не существует!', detail: 'Fe + I₂ → FeI₂ (+2) ⇒ В = 3.' },
      { title: 'Г) Fe₂O₃ + HI', hint: 'Ловушка ЕГЭ! Идёт ОВР между Fe³⁺ и I⁻!', detail: 'Fe₂O₃ + 6HI → 2FeI₂ + I₂↓ + 3H₂O ⇒ Г = 4.' },
    ],
    distractorAnalysis: [
      'Вариант 5 (FeI₃ + H₂O) — главная ловушка: йодид железа(III) мгновенно разлагается на FeI₂ и I₂!',
      'Вариант 6 неверен: HCl окисляет железо только до +2.',
    ],
    linkedTheoryId: 'inorg-transition-metals',
    linkedAnimationId: 'redox-transfer',
  },

  // ===================== LINE 9 =====================
  {
    id: 'fipi-09-2025',
    fipiLine: 9,
    part: 1,
    era: '2025-2026',
    year: 2025,
    sourceBadge: 'ФИПИ 2025 (Линия №9)',
    section: 'inorganic',
    difficulty: 'Базовый',
    maxPoints: 1,
    format: 'digits',
    orderMatters: true,
    prompt:
      'Задана схема превращений: Fe →(+X)→ FeCl₃ →(+Y)→ FeCl₂. Определите, какие из указанных веществ являются веществами X и Y. Запишите две цифры XY.',
    items: ['1) HCl', '2) Cl₂', '3) Cu', '4) NaOH', '5) O₂'],
    correctAnswer: '23',
    acceptedAnswers: ['23'],
    tutorSteps: [
      { title: 'Первый переход Fe → FeCl₃', hint: 'Нужен сильный окислитель, чтобы окислить Fe до +3.', detail: '2Fe + 3Cl₂ → 2FeCl₃ ⇒ X = 2 (Cl₂).' },
      { title: 'Второй переход FeCl₃ → FeCl₂', hint: 'Нужен восстановитель, который восстановит Fe³⁺ до Fe²⁺ без образования осадка.', detail: '2FeCl₃ + Cu → 2FeCl₂ + CuCl₂ ⇒ Y = 3 (Cu).' },
    ],
    distractorAnalysis: [
      'HCl (1) окислит Fe только до FeCl₂, а не FeCl₃.',
      'NaOH (4) осадит бурый Fe(OH)₃↓.',
    ],
    linkedTheoryId: 'inorg-transition-metals',
    linkedAnimationId: 'redox-transfer',
  },

  // ===================== LINE 10 =====================
  {
    id: 'fipi-10-2024',
    fipiLine: 10,
    part: 1,
    era: '2022-2024',
    year: 2024,
    sourceBadge: 'ФИПИ 2024 (Линия №10)',
    section: 'organic',
    difficulty: 'Базовый',
    maxPoints: 1,
    format: 'digits',
    orderMatters: true,
    prompt:
      'Установите соответствие между тривиальным названием органического вещества и классом/группой, к которому оно принадлежит. Запишите 3 цифры для АБВ.',
    matchLeft: ['А) Кумол (изопропилбензол)', 'Б) Анилин', 'В) Изопрен'],
    matchRight: ['1) Арены', '2) Амины', '3) Алкадиены', '4) Фенолы'],
    correctAnswer: '123',
    acceptedAnswers: ['123'],
    tutorSteps: [
      { title: 'Расшифруйте тривиальные названия', hint: 'Кумол = C₆H₅–CH(CH₃)₂, анилин = C₆H₅NH₂, изопрен = 2-метилбутадиен-1,3.', detail: 'Кумол — арен (1); анилин — ароматический амин (2); изопрен — сопряжённый алкадиен (3).' },
    ],
    distractorAnalysis: [
      'Кумол используется в промышленности для получения фенола и ацетона (кумольный метод), но сам кумол — это арен, а не фенол (4)!',
    ],
    linkedTheoryId: 'org-hydrocarbons',
    linkedAnimationId: 'organic-mechanisms',
  },

  // ===================== LINE 11 =====================
  {
    id: 'fipi-11-2025',
    fipiLine: 11,
    part: 1,
    era: '2025-2026',
    year: 2025,
    sourceBadge: 'ФИПИ 2025 (Линия №11)',
    section: 'organic',
    difficulty: 'Базовый',
    maxPoints: 1,
    format: 'digits',
    orderMatters: false,
    prompt:
      'Из предложенного перечня выберите два вещества, для которых возможна геометрическая (цис-/транс-) изомерия.',
    items: ['1) бутен-1', '2) бутен-2', '3) 2-метилпропен', '4) пентен-2', '5) этен'],
    correctAnswer: '24',
    acceptedAnswers: ['24', '42'],
    tutorSteps: [
      { title: 'Вспомните условие цис-/транс-изомерии', hint: 'У КАЖДОГО из двух атомов C при двойной связи C=C должны быть ДВА РАЗНЫХ заместителя!', detail: 'Если есть группа =CH₂ или =C(CH₃)₂ — цис-/транс-изомерии НЕТ.' },
      { title: 'Проверьте каждый алкен', hint: 'Бутен-2: CH₃–CH=CH–CH₃; пентен-2: CH₃–CH=CH–C₂H₅.', detail: 'У бутена-2 (2) и пентена-2 (4) при каждом атоме двойной связи разные заместители (H и алкил) ⇒ 24.' },
    ],
    distractorAnalysis: [
      'Бутен-1 (1), 2-метилпропен (3) и этен (5) содержат концевую группу =CH₂ (два одинаковых H).',
    ],
    linkedTheoryId: 'org-hydrocarbons',
    linkedAnimationId: 'organic-mechanisms',
  },

  // ===================== LINE 12 =====================
  {
    id: 'fipi-12-2025',
    fipiLine: 12,
    part: 1,
    era: '2025-2026',
    year: 2025,
    sourceBadge: 'ФИПИ 2025 (Линия №12)',
    section: 'organic',
    difficulty: 'Базовый',
    maxPoints: 1,
    format: 'digits',
    orderMatters: false,
    prompt:
      'Из предложенного перечня выберите ВСЕ вещества, которые реагируют с аммиачным раствором оксида серебра [Ag(NH₃)₂]OH.',
    items: ['1) муравьиная кислота', '2) бутин-2', '3) пропина (пропин)', '4) ацетон', '5) глюкоза'],
    correctAnswer: '135',
    acceptedAnswers: ['135', '153', '315', '351', '513', '531'],
    tutorSteps: [
      { title: 'Кто реагирует с [Ag(NH₃)₂]OH?', hint: '1) Альдегиды, муравьиная к-та, её соли/эфиры и глюкоза («серебряное зеркало»); 2) ТЕРМИНАЛЬНЫЕ алкины (R–C≡CH)!', detail: 'Муравьиная кислота (1) и глюкоза (5) имеют альдегидную группу. Пропин CH₃–C≡CH (3) — терминальный алкин (выпадает белый осадок ацетиленида серебра!).' },
    ],
    distractorAnalysis: [
      'Бутин-2 (2) — внутренний алкин (CH₃–C≡C–CH₃), нет кислого H при тройной связи → НЕ реагирует!',
      'Ацетон (4) — кетон, реакцию «серебряного зеркала» НЕ даёт.',
    ],
    linkedTheoryId: 'org-oxygen',
    linkedAnimationId: 'organic-mechanisms',
  },

  // ===================== LINE 13 =====================
  {
    id: 'fipi-13-2024',
    fipiLine: 13,
    part: 1,
    era: '2022-2024',
    year: 2024,
    sourceBadge: 'ФИПИ 2024 (Линия №13)',
    section: 'organic',
    difficulty: 'Базовый',
    maxPoints: 1,
    format: 'digits',
    orderMatters: false,
    prompt:
      'Из предложенного перечня выберите два вещества, с которыми взаимодействует глицин (аминоуксусная кислота H₂N–CH₂–COOH).',
    items: ['1) CH₄', '2) HCl', '3) NaOH', '4) C₆H₆', '5) Cu'],
    correctAnswer: '23',
    acceptedAnswers: ['23', '32'],
    tutorSteps: [
      { title: 'Вспомните амфотерность аминокислот', hint: 'Есть основная группа –NH₂ и кислотная группа –COOH.', detail: 'По –NH₂ реагирует с HCl (2) → [H₃N⁺–CH₂–COOH]Cl⁻. По –COOH реагирует с NaOH (3) → H₂N–CH₂–COONa + H₂O.' },
    ],
    distractorAnalysis: [
      'Метан (1), бензол (4) и медь (5 — стоит после H в ряду активности) с глицином не взаимодействуют.',
    ],
    linkedTheoryId: 'org-nitrogen-polymers',
    linkedAnimationId: 'organic-mechanisms',
  },

  // ===================== LINE 14 =====================
  {
    id: 'fipi-14-2025',
    fipiLine: 14,
    part: 1,
    era: '2025-2026',
    year: 2025,
    sourceBadge: 'ФИПИ 2025 (Линия №14)',
    section: 'organic',
    difficulty: 'Повышенный',
    maxPoints: 2,
    format: 'digits',
    orderMatters: true,
    prompt:
      'Установите соответствие между реакцией и преимущественным органическим продуктом. Запишите 4 цифры для АБВГ.',
    matchLeft: [
      'А) CH₂=CH–CH₃ + HBr →',
      'Б) CH≡CH + H₂O (Hg²⁺, H⁺) →',
      'В) C₆H₅–CH₃ + Cl₂ (hν, свет) →',
      'Г) CH₃–CHBr–CH₂–CH₃ + KOH (спирт., t°) →',
    ],
    matchRight: [
      '1) 2-бромпропан',
      '2) этаналь (ацетальдегид)',
      '3) бензилхлорид (C₆H₅CH₂Cl)',
      '4) бутен-2',
      '5) 1-бромпропан',
      '6) бутен-1',
    ],
    correctAnswer: '1234',
    acceptedAnswers: ['1234'],
    tutorSteps: [
      { title: 'А) Правило Марковникова', hint: 'H идёт к CH₂, Br к CH.', detail: 'CH₃–CHBr–CH₃ (2-бромпропан) ⇒ А = 1.' },
      { title: 'Б) Реакция Кучерова', hint: 'Гидратация ацетилена даёт альдегид.', detail: 'CH₃CHO (этаналь) ⇒ Б = 2.' },
      { title: 'В) Хлорирование толуола на СВЕТУ', hint: 'На свету — радикальное замещение в боковой цепи CH₃!', detail: 'C₆H₅CH₂Cl (бензилхлорид) ⇒ В = 3.' },
      { title: 'Г) Дегидрогалогенирование по правилу Зайцева', hint: 'Водород отщепляется от наименее гидрированного соседнего атома C.', detail: 'Отщепляется H от CH₂ → преимущественно бутен-2 ⇒ Г = 4.' },
    ],
    distractorAnalysis: [
      '1-бромпропан (5) получился бы только в присутствии пероксида H₂O₂.',
      'Бутен-1 (6) — минорный продукт (против правила Зайцева).',
    ],
    linkedTheoryId: 'org-hydrocarbons',
    linkedAnimationId: 'organic-mechanisms',
  },

  // ===================== LINE 15 =====================
  {
    id: 'fipi-15-2024',
    fipiLine: 15,
    part: 1,
    era: '2022-2024',
    year: 2024,
    sourceBadge: 'ФИПИ 2024 (Линия №15)',
    section: 'organic',
    difficulty: 'Повышенный',
    maxPoints: 2,
    format: 'digits',
    orderMatters: true,
    prompt:
      'Установите соответствие между реагирующими веществами и основным органическим продуктом. Запишите 4 цифры для АБВГ.',
    matchLeft: [
      'А) CH₃CH₂OH (H₂SO₄, 180 °C)',
      'Б) CH₃CH₂OH (H₂SO₄, 130 °C)',
      'В) CH₃CH₂OH + CuO (t°)',
      'Г) CH₃COOC₂H₅ + NaOH (t°)',
    ],
    matchRight: [
      '1) этен (этилен)',
      '2) диэтиловый эфир',
      '3) этаналь',
      '4) ацетат натрия и этанол',
      '5) уксусная кислота',
    ],
    correctAnswer: '1234',
    acceptedAnswers: ['1234'],
    tutorSteps: [
      { title: 'А и Б) Внутримолекулярная vs межмолекулярная дегидратация', hint: '>170 °C → алкен, <140 °C → простой эфир.', detail: 'А = 1 (этен), Б = 2 (диэтиловый эфир).' },
      { title: 'В) Окисление первичного спирта оксидом меди(II)', hint: 'Первичный спирт + CuO → альдегид + Cu + H₂O.', detail: 'В = 3 (этаналь).' },
      { title: 'Г) Щелочной гидролиз (омыление) сложного эфира', hint: 'В щелочной среде образуется соль кислоты и спирт.', detail: 'CH₃COONa + C₂H₅OH ⇒ Г = 4.' },
    ],
    distractorAnalysis: [
      'Уксусная кислота (5) образуется при КИСЛОМ, а не щелочном гидролизе этилацетата.',
    ],
    linkedTheoryId: 'org-oxygen',
    linkedAnimationId: 'organic-mechanisms',
  },

  // ===================== LINE 16 =====================
  {
    id: 'fipi-16-2025',
    fipiLine: 16,
    part: 1,
    era: '2025-2026',
    year: 2025,
    sourceBadge: 'ФИПИ 2025 (Линия №16)',
    section: 'organic',
    difficulty: 'Базовый',
    maxPoints: 1,
    format: 'digits',
    orderMatters: true,
    prompt:
      'Задана схема превращений: CH₃CH₂Br →(+X)→ CH₂=CH₂ →(+Y)→ HO–CH₂–CH₂–OH. Выберите реагенты X и Y. Запишите две цифры XY.',
    items: ['1) KOH (водн.)', '2) KOH (спирт., t°)', '3) KMnO₄ (H₂O, 0 °C)', '4) H₂O (H⁺)', '5) Br₂ (CCl₄)'],
    correctAnswer: '23',
    acceptedAnswers: ['23'],
    tutorSteps: [
      { title: 'Переход бромэтан → этен', hint: 'Отщепление HBr требует СПИРТОВОГО раствора щёлочи!', detail: 'CH₃CH₂Br + KOH(спирт.) → CH₂=CH₂ + KBr + H₂O ⇒ X = 2.' },
      { title: 'Переход этен → этиленгликоль (реакция Вагнера)', hint: 'Мягкое окисление алкена водным раствором KMnO₄ на холоду даёт двухатомный спирт.', detail: '3CH₂=CH₂ + 2KMnO₄ + 4H₂O → 3HOCH₂CH₂OH + 2MnO₂↓ + 2KOH ⇒ Y = 3.' },
    ],
    distractorAnalysis: [
      'KOH водн. (1) даст спирт этанол, а не этилен!',
      'H₂O (H⁺) (4) также даст одноатомный этанол, а не этиленгликоль.',
    ],
    linkedTheoryId: 'org-hydrocarbons',
    linkedAnimationId: 'organic-mechanisms',
  },

  // ===================== LINE 17 =====================
  {
    id: 'fipi-17-2024',
    fipiLine: 17,
    part: 1,
    era: '2022-2024',
    year: 2024,
    sourceBadge: 'ФИПИ 2024 (Линия №17)',
    section: 'general',
    difficulty: 'Базовый',
    maxPoints: 1,
    format: 'digits',
    orderMatters: false,
    prompt:
      'Из предложенного перечня выберите ВСЕ реакции, которые являются окислительно-восстановительными (ОВР).',
    items: [
      '1) CaCO₃ → CaO + CO₂',
      '2) 2KMnO₄ → K₂MnO₄ + MnO₂ + O₂',
      '3) NH₄Cl → NH₃ + HCl',
      '4) 2NO₂ + 2NaOH → NaNO₂ + NaNO₃ + H₂O',
      '5) Fe₂O₃ + 6HCl → 2FeCl₃ + 3H₂O',
    ],
    correctAnswer: '24',
    acceptedAnswers: ['24', '42'],
    tutorSteps: [
      { title: 'Ищите изменение степеней окисления', hint: 'Если появилось простое вещество (O₂) или произошло диспропорционирование — это точно ОВР!', detail: 'В (2) Mn(+7) → Mn(+6) и Mn(+4), O(−2) → O₂(0). В (4) N(+4) → N(+3) и N(+5). Оба — ОВР.' },
    ],
    distractorAnalysis: [
      'В (1), (3) и (5) ни один элемент не меняет степень окисления.',
    ],
    linkedTheoryId: 'gen-kinetics-eq',
    linkedAnimationId: 'redox-transfer',
  },

  // ===================== LINE 18 =====================
  {
    id: 'fipi-18-2025',
    fipiLine: 18,
    part: 1,
    era: '2025-2026',
    year: 2025,
    sourceBadge: 'ФИПИ 2025 (Линия №18)',
    section: 'general',
    difficulty: 'Базовый',
    maxPoints: 1,
    format: 'digits',
    orderMatters: false,
    prompt:
      'Из предложенного перечня выберите ВСЕ внешние воздействия, которые приводят к УВЕЛИЧЕНИЮ скорости реакции: Zn(тв) + 2HCl(р-р) → ZnCl₂(р-р) + H₂(г) + Q.',
    items: [
      '1) повышение температуры',
      '2) повышение давления',
      '3) измельчение цинка',
      '4) повышение концентрации HCl',
      '5) добавление кусочка цинка (без измельчения)',
    ],
    correctAnswer: '134',
    acceptedAnswers: ['134', '143', '314', '341', '413', '431'],
    tutorSteps: [
      { title: 'Проверьте фазы реагентов', hint: 'Реагенты: твёрдый Zn и раствор HCl. Газов среди РЕАГЕНТОВ нет!', detail: 'Повышение давления (2) не влияет на скорость (H₂ — продукт, а не реагент!).' },
      { title: 'Выберите верные факторы', hint: 'Температура, площадь поверхности твёрдого тела и концентрация растворённого реагента.', detail: 'Повышение температуры (1), измельчение Zn (3), рост концентрации HCl (4) ⇒ 134.' },
    ],
    distractorAnalysis: [
      'Давление (2) влияет на скорость ТОЛЬКО если среди реагентов есть газы.',
      'Добавление твёрдого вещества (5) без увеличения площади соприкосновения не ускоряет реакцию.',
    ],
    linkedTheoryId: 'gen-kinetics-eq',
    linkedAnimationId: 'collision-kinetics',
  },
];
