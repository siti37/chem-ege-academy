// Dedicated Program: "От Базы (0) до 100 баллов ЕГЭ"
// Built directly on the 5-book V. V. Eremin textbook progression (8 -> 9 -> 10 -> 11 -> ЕГЭ 2020)

export interface DiagnosticQuestion {
  id: string;
  stageLevel: number; // 0..5
  topicLabel: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface RoadmapMilestone {
  id: string;
  title: string;
  textbookSource: string;
  theoryModuleIds: string[];
  animationIds: string[];
  fipiLines: number[];
  estimatedHours: number;
  outcome: string;
}

export interface RoadmapStage {
  id: string;
  stageNumber: number;
  title: string;
  subtitle: string;
  targetScoreRange: string;
  color: string;
  textbookSeries: string;
  description: string;
  milestones: RoadmapMilestone[];
}

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'diag-1',
    stageLevel: 0,
    topicLabel: 'База 8 класс • Вещества и формулы',
    question: 'Чему равна молярная масса серной кислоты H₂SO₄? (Ar: H=1, S=32, O=16)',
    options: ['64 г/моль', '98 г/моль', '82 г/моль', '100 г/моль'],
    correctIndex: 1,
    explanation: 'M(H₂SO₄) = 2·1 + 32 + 4·16 = 2 + 32 + 64 = 98 г/моль.',
  },
  {
    id: 'diag-2',
    stageLevel: 0,
    topicLabel: 'База 8 класс • Классы соединений',
    question: 'Какое из веществ относится к амфотерным оксидам?',
    options: ['CaO', 'SO₃', 'ZnO', 'CO'],
    correctIndex: 2,
    explanation: 'ZnO, Al₂O₃, BeO, Cr₂O₃, Fe₂O₃ — важнейшие амфотерные оксиды; CaO — основный, SO₃ — кислотный, CO — несолеобразующий.',
  },
  {
    id: 'diag-3',
    stageLevel: 1,
    topicLabel: 'База 9 класс • Электролиты и РИО',
    question: 'При сливании растворов BaCl₂ и Na₂SO₄ признаком реакции является:',
    options: ['Выделение газа', 'Выпадение белого осадка BaSO₄', 'Появление бурого окрашивания', 'Реакция не идёт'],
    correctIndex: 1,
    explanation: 'Ba²⁺ + SO₄²⁻ → BaSO₄↓ (белый кристаллический осадок, нерастворимый в кислотах).',
  },
  {
    id: 'diag-4',
    stageLevel: 1,
    topicLabel: 'База 9 класс • Степень окисления',
    question: 'Определите степень окисления марганца в перманганате калия KMnO₄:',
    options: ['+4', '+6', '+7', '+2'],
    correctIndex: 2,
    explanation: '+1 + x + 4·(-2) = 0 ⇒ x = +7.',
  },
  {
    id: 'diag-5',
    stageLevel: 2,
    topicLabel: 'Общая химия ЕГЭ • Строение атома (Линия №1)',
    question: 'У какого атома в основном состоянии наблюдается «проскок» электрона (конфигурация ...3d⁵ 4s¹)?',
    options: ['Mn', 'Cr', 'Fe', 'V'],
    correctIndex: 1,
    explanation: 'Хром (Z=24) имеет проскок электрона 4s²3d⁴ → 3d⁵4s¹ (6 неспаренных электронов).',
  },
  {
    id: 'diag-6',
    stageLevel: 2,
    topicLabel: 'Общая химия ЕГЭ • Принцип Ле Шателье (Линия №22)',
    question: 'Для реакции N₂(г) + 3H₂(г) ⇌ 2NH₃(г) + Q повышение давления сместит равновесие:',
    options: ['В сторону продуктов (вправо)', 'В сторону реагентов (влево)', 'Не сместит равновесие', 'Остановит реакцию'],
    correctIndex: 0,
    explanation: 'Слева 1+3=4 моль газов, справа 2 моль газов. Повышение давления смещает равновесие в сторону меньшего объёма газов — вправо.',
  },
  {
    id: 'diag-7',
    stageLevel: 3,
    topicLabel: 'Неорганика ЕГЭ • ОВР (Линия №29)',
    question: 'В какую частицу переходит MnO₄⁻ при восстановлении в кислой среде?',
    options: ['MnO₂↓', 'MnO₄²⁻', 'Mn²⁺', 'Mn'],
    correctIndex: 2,
    explanation: 'Запомни три среды для KMnO₄: H⁺ → Mn²⁺ (бесцв.), H₂O → MnO₂↓ (бурый), OH⁻ → MnO₄²⁻ (зелёный).',
  },
  {
    id: 'diag-8',
    stageLevel: 3,
    topicLabel: 'Неорганика ЕГЭ • Электролиз (Линия №20)',
    question: 'Какие вещества выделяются на инертных электродах при электролизе водного раствора NaCl?',
    options: ['Na и Cl₂', 'H₂ и Cl₂ (в растворе NaOH)', 'H₂ и O₂', 'Na и O₂'],
    correctIndex: 1,
    explanation: 'Na⁺ — активный металл (до Al), на катоде идёт восстановление воды → H₂↑; Cl⁻ — бескислородный анион → на аноде Cl₂↑.',
  },
  {
    id: 'diag-9',
    stageLevel: 4,
    topicLabel: 'Органика ЕГЭ • Алкены (Линия №12)',
    question: 'При присоединении HBr к пропену CH₂=CH–CH₃ по правилу Марковникова преимущественно образуется:',
    options: ['1-бромпропан', '2-бромпропан', '1,2-дибромпропан', 'Пропанол-2'],
    correctIndex: 1,
    explanation: 'Водород присоединяется к наиболее гидрированному атому углерода у двойной связи (CH₂), а Br — к наименее гидрированному (CH).',
  },
  {
    id: 'diag-10',
    stageLevel: 4,
    topicLabel: 'Органика ЕГЭ • Фенол и спирты (Линия №13)',
    question: 'Какое вещество реагирует с водным раствором NaOH?',
    options: ['Этанол', 'Фенол', 'Диэтиловый эфир', 'Бензол'],
    correctIndex: 1,
    explanation: 'Фенол C₆H₅OH проявляет слабые кислотные свойства (сильнее спиртов) и реагирует со щелочами: C₆H₅OH + NaOH → C₆H₅ONa + H₂O.',
  },
  {
    id: 'diag-11',
    stageLevel: 5,
    topicLabel: 'Задачи ЕГЭ • Растворы (Линия №26)',
    question: 'К 200 г 10%-го раствора соли добавили 50 г воды. Какова новая массовая доля соли?',
    options: ['8%', '12,5%', '5%', '7,5%'],
    correctIndex: 0,
    explanation: 'm(соли) = 200·0,10 = 20 г; m(нового р-ра) = 200 + 50 = 250 г; ω = 20 / 250 = 0,08 = 8%.',
  },
  {
    id: 'diag-12',
    stageLevel: 5,
    topicLabel: 'Задачи ЕГЭ • Линия №34 (Высокий уровень)',
    question: 'При полном разложении 20 г CaCO₃ выделился CO₂ (н.у.). Какой объём газа образовался? (M(CaCO₃)=100)',
    options: ['2,24 л', '4,48 л', '11,2 л', '22,4 л'],
    correctIndex: 1,
    explanation: 'n(CaCO₃) = 20 / 100 = 0,2 моль = n(CO₂); V(CO₂) = 0,2 · 22,4 = 4,48 л.',
  },
];

export const ROADMAP_STAGES: RoadmapStage[] = [
  {
    id: 'stage-0',
    stageNumber: 1,
    title: 'Ступень 1: Фундамент с полного нуля',
    subtitle: 'Азбука химии, атомы, моль и первые уравнения',
    targetScoreRange: '0 → 36 баллов (порог)',
    color: 'from-cyan-500 to-blue-500',
    textbookSeries: 'В. В. Еремин и др. — Химия. 8 класс (PDF 4)',
    description:
      'Идеальный старт, даже если вы никогда раньше не открывали учебник химии. Учимся читать таблицу Менделеева, считать моли, расставлять коэффициенты и отличать оксид от соли.',
    milestones: [
      {
        id: 'ms-1-1',
        title: 'Вещества, атомы, молекулы, валентность и формулы',
        textbookSource: 'Еремин 8 кл. Гл. 1–2; ЕГЭ 2020 §1.1–1.2',
        theoryModuleIds: ['base-basics'],
        animationIds: ['atom-orbitals'],
        fipiLines: [3],
        estimatedHours: 4,
        outcome: 'Умеете читать формулы, находить Mr, массовую долю элемента и валентность.',
      },
      {
        id: 'ms-1-2',
        title: 'Количество вещества (моль), закон Авогадро и стехиометрия',
        textbookSource: 'Еремин 8–9 кл. Гл. 1; ЕГЭ 2020 §1.3–1.4',
        theoryModuleIds: ['base-stoichiometry'],
        animationIds: ['collision-kinetics'],
        fipiLines: [27, 28],
        estimatedHours: 5,
        outcome: 'Свободно переходите между массой, молями, объёмом газа (22,4 л/моль) и числом молекул.',
      },
      {
        id: 'ms-1-3',
        title: '4 главных класса неорганики: оксиды, основания, кислоты, соли',
        textbookSource: 'Еремин 8 кл. Гл. 4–5; ЕГЭ 2020 Гл. 7',
        theoryModuleIds: ['base-classes'],
        animationIds: ['ion-exchange'],
        fipiLines: [5],
        estimatedHours: 6,
        outcome: 'Безошибочно классифицируете любое неорганическое вещество (задание №5 ФИПИ).',
      },
    ],
  },
  {
    id: 'stage-1',
    stageNumber: 2,
    title: 'Ступень 2: Общая химия — ядро теории ЕГЭ',
    subtitle: 'Электронные оболочки, связи, равновесие, электролиз и гидролиз',
    targetScoreRange: '36 → 58 баллов',
    color: 'from-indigo-500 to-purple-500',
    textbookSeries: 'Еремин 9 и 11 кл. (PDF 3, PDF 1) + ЕГЭ 2020 Ч. I (Гл. 2–6)',
    description:
      'Осваиваем всю теоретическую базу экзамена: линии №1–4 и №17–23. Эти задания приносят почти 40% первичных баллов и решаются по строгим алгоритмам без зубрёжки.',
    milestones: [
      {
        id: 'ms-2-1',
        title: 'Строение атома, проскок электрона и периодические тренды',
        textbookSource: 'Еремин 11 кл. + ЕГЭ 2020 Гл. 2 (§2.1–2.3)',
        theoryModuleIds: ['gen-atom-periodic'],
        animationIds: ['atom-orbitals'],
        fipiLines: [1, 2, 3],
        estimatedHours: 6,
        outcome: 'Решаете линии №1–3 на максимум, включая возбуждённые состояния и проскоки Cr/Cu.',
      },
      {
        id: 'ms-2-2',
        title: 'Химическая связь, кристаллические решётки и гибридизация',
        textbookSource: 'Еремин 11 кл. + ЕГЭ 2020 Гл. 3 (§3.1–3.4)',
        theoryModuleIds: ['gen-bonding'],
        animationIds: ['chemical-bonds'],
        fipiLines: [4],
        estimatedHours: 5,
        outcome: 'Видите донорно-акцепторные, водородные связи и типы кристаллических решёток.',
      },
      {
        id: 'ms-2-3',
        title: 'Скорость реакции, энергетика и равновесие (Ле Шателье)',
        textbookSource: 'Еремин 11 кл. + ЕГЭ 2020 Гл. 4 (§4.1–4.3)',
        theoryModuleIds: ['gen-kinetics-eq'],
        animationIds: ['collision-kinetics', 'le-chatelier'],
        fipiLines: [17, 18, 22, 23],
        estimatedHours: 6,
        outcome: 'Решаете задания №17, 18, 22 и расчётную таблицу равновесных концентраций №23.',
      },
      {
        id: 'ms-2-4',
        title: 'Растворы, РИО, гидролиз (pH) и электролиз',
        textbookSource: 'Еремин 9 и 11 кл. + ЕГЭ 2020 Гл. 5–6',
        theoryModuleIds: ['gen-electrolytes-hydrolysis', 'gen-redox-electrolysis'],
        animationIds: ['dissociation', 'hydrolysis', 'electrolysis'],
        fipiLines: [19, 20, 21, 30],
        estimatedHours: 8,
        outcome: 'Предсказываете pH растворов солей, продукты электролиза и пишете сокращённые ионные уравнения.',
      },
    ],
  },
  {
    id: 'stage-2',
    stageNumber: 3,
    title: 'Ступень 3: Неорганическая химия элементов',
    subtitle: 'Неметаллы, металлы, амфотерность, комплексы и ОВР',
    targetScoreRange: '58 → 74 балла',
    color: 'from-emerald-500 to-teal-500',
    textbookSeries: 'Еремин 9 и 11 кл. (PDF 3, PDF 1) + ЕГЭ 2020 Ч. II (Гл. 7–12)',
    description:
      'Самый объёмный блок неорганики: химия всех групп элементов, пассивация, двойной гидролиз, комплексные соли, качественные реакции и 4-стадийные цепочки №31.',
    milestones: [
      {
        id: 'ms-3-1',
        title: 'Химия неметаллов: H, галогены, S, N, P, C, Si',
        textbookSource: 'Еремин 11 кл. Гл. I + ЕГЭ 2020 Гл. 8 (§8.1–8.5)',
        theoryModuleIds: ['inorg-nonmetals'],
        animationIds: ['redox-transfer'],
        fipiLines: [6, 7, 8, 9],
        estimatedHours: 10,
        outcome: 'Знаете конц./разб. HNO₃ и H₂SO₄, диспропорционирование Cl₂/P/S, свойства NOx и силана.',
      },
      {
        id: 'ms-3-2',
        title: 'Металлы главных подгрупп (IA, IIA, Al) и переходные металлы (Fe, Cr, Mn, Cu, Zn, Ag)',
        textbookSource: 'Еремин 11 кл. + ЕГЭ 2020 Гл. 9–10',
        theoryModuleIds: ['inorg-metals', 'inorg-transition-metals'],
        animationIds: ['redox-transfer', 'ion-exchange'],
        fipiLines: [6, 7, 8, 9, 24],
        estimatedHours: 10,
        outcome: 'Уверенно пишете реакции с комплексными гидроксосолями, хроматами/дихроматами, перманганатом и солями Fe²⁺/Fe³⁺.',
      },
      {
        id: 'ms-3-3',
        title: 'Качественные реакции, промышленность и 2-я часть неорганики (№24, 25, 29, 30, 31)',
        textbookSource: 'Еремин ЕГЭ 2020 Гл. 11–12',
        theoryModuleIds: ['inorg-qualitative-industry'],
        animationIds: ['ion-exchange', 'redox-transfer'],
        fipiLines: [24, 25, 29, 30, 31],
        estimatedHours: 8,
        outcome: 'Забираете максимум баллов за ОВР (№29), РИО (№30) и мысленный эксперимент из 4 реакций (№31).',
      },
    ],
  },
  {
    id: 'stage-3',
    stageNumber: 4,
    title: 'Ступень 4: Органическая химия от алканов до белков',
    subtitle: 'Механизмы реакций, изомерия, именные синтезы и цепочки №32',
    targetScoreRange: '74 → 88 баллов',
    color: 'from-amber-500 to-orange-500',
    textbookSeries: 'Еремин 10 кл. (PDF 2) + ЕГЭ 2020 Ч. III (Гл. 13–17)',
    description:
      'Системная органика по МГУ-подходу: не заучиваем сотни уравнений, а понимаем электронные эффекты, гибридизацию, правило Марковникова/Зайцева и взаимные превращения классов.',
    milestones: [
      {
        id: 'ms-4-1',
        title: 'Теория Бутлерова, изомерия, номенклатура ИЮПАК и углеводороды',
        textbookSource: 'Еремин 10 кл. Гл. 1–4 + ЕГЭ 2020 Гл. 13–14',
        theoryModuleIds: ['org-hydrocarbons'],
        animationIds: ['organic-mechanisms'],
        fipiLines: [10, 11, 12, 14],
        estimatedHours: 9,
        outcome: 'Владеете реакциями алканов, циклоалканов, алкенов, алкадиенов, алкинов и аренов.',
      },
      {
        id: 'ms-4-2',
        title: 'Кислородсодержащая органика: спирты, фенолы, альдегиды, кислоты, эфиры, жиры, углеводы',
        textbookSource: 'Еремин 10 кл. Гл. 5–7 + ЕГЭ 2020 Гл. 15',
        theoryModuleIds: ['org-oxygen'],
        animationIds: ['organic-mechanisms'],
        fipiLines: [12, 13, 15, 16, 24],
        estimatedHours: 10,
        outcome: 'Решаете окисление с KMnO₄/K₂Cr₂O₇, качественные реакции («серебряное зеркало», Cu(OH)₂) и этерификацию.',
      },
      {
        id: 'ms-4-3',
        title: 'Азотсодержащая органика, полимеры, цепочки №32 и вывод формулы №33',
        textbookSource: 'Еремин 10 кл. Гл. 8–9 + ЕГЭ 2020 Гл. 16–17',
        theoryModuleIds: ['org-nitrogen-polymers'],
        animationIds: ['organic-mechanisms'],
        fipiLines: [13, 16, 25, 32, 33],
        estimatedHours: 9,
        outcome: 'Решаете 5-стадийные цепочки (№32) и вывод структурной формулы органического вещества (№33).',
      },
    ],
  },
  {
    id: 'stage-4',
    stageNumber: 5,
    title: 'Ступень 5: Расчётные задачи и выход на 90–100 баллов',
    subtitle: 'Задачи №26–28, олимпиадная комбинированная задача №34 и марафон ФИПИ',
    targetScoreRange: '88 → 100 баллов',
    color: 'from-rose-500 to-pink-500',
    textbookSeries: 'Еремин ЕГЭ 2020 §1.5, §5.1, §17.2 + Архив ФИПИ 2009–2026',
    description:
      'Финишная прямая на сотку: доводим до автоматизма расчётные задачи первой части и осваиваем все типы задачи №34 (атомистика, электролиз, растворимость, пластинки, кристаллогидраты, олеум).',
    milestones: [
      {
        id: 'ms-5-1',
        title: 'Задачи первой части: растворы (№26), термохимия (№27), выход и примеси (№28)',
        textbookSource: 'Еремин ЕГЭ 2020 §1.5, §4.1, §5.1',
        theoryModuleIds: ['calc-part1'],
        animationIds: ['dissociation'],
        fipiLines: [26, 27, 28],
        estimatedHours: 6,
        outcome: 'Стабильные 3/3 первичных балла без арифметических ошибок.',
      },
      {
        id: 'ms-5-2',
        title: 'Легендарная задача №34: смеси, атомистика, растворимость, электролиз, пластинка',
        textbookSource: 'Еремин ЕГЭ 2020 Гл. 12 + Архив ФИПИ 2018–2026',
        theoryModuleIds: ['calc-task34'],
        animationIds: ['electrolysis', 'le-chatelier'],
        fipiLines: [34],
        estimatedHours: 14,
        outcome: 'Умеете составлять системы уравнений для любых новинок ФИПИ и забирать 4/4 балла в №34.',
      },
      {
        id: 'ms-5-3',
        title: 'Генеральная репетиция: полные пробники КИМ ФИПИ на время',
        textbookSource: 'Все 34 линии КИМ ФИПИ (2009–2026)',
        theoryModuleIds: ['calc-task34'],
        animationIds: ['le-chatelier'],
        fipiLines: [1, 2, 3, 4, 5, 29, 30, 31, 32, 33, 34],
        estimatedHours: 10,
        outcome: 'Уверенно укладываетесь в 3 часа 30 минут с результатом 90–100 тестовых баллов.',
      },
    ],
  },
];

export function evaluateDiagnostic(answers: Record<string, number>): {
  correctCount: number;
  totalCount: number;
  recommendedStageId: string;
  levelTitle: string;
  estimatedScore: number;
  weakAreas: string[];
} {
  let correctCount = 0;
  const stageScores: Record<number, { ok: number; total: number }> = {};
  const weakAreas: string[] = [];

  for (const q of DIAGNOSTIC_QUESTIONS) {
    if (!stageScores[q.stageLevel]) stageScores[q.stageLevel] = { ok: 0, total: 0 };
    stageScores[q.stageLevel].total += 1;
    if (answers[q.id] === q.correctIndex) {
      correctCount += 1;
      stageScores[q.stageLevel].ok += 1;
    } else {
      weakAreas.push(q.topicLabel);
    }
  }

  let recommendedStageId = 'stage-0';
  let levelTitle = 'Стартовый (База 8–9 кл.)';

  if (correctCount <= 3) {
    recommendedStageId = 'stage-0';
    levelTitle = 'Новичок — начинаем с фундамента 8 класса';
  } else if (correctCount <= 6) {
    recommendedStageId = 'stage-1';
    levelTitle = 'Базовый — переходим к Общей химии ЕГЭ';
  } else if (correctCount <= 8) {
    recommendedStageId = 'stage-2';
    levelTitle = 'Уверенный — углубляем Неорганику и ОВР';
  } else if (correctCount <= 10) {
    recommendedStageId = 'stage-3';
    levelTitle = 'Продвинутый — дожимаем Органику и 2-ю часть';
  } else {
    recommendedStageId = 'stage-4';
    levelTitle = 'Высокий уровень — полировка задач №33–34 на 95–100 баллов';
  }

  const estimatedScore = Math.min(98, Math.max(15, Math.round((correctCount / DIAGNOSTIC_QUESTIONS.length) * 92 + 6)));

  return {
    correctCount,
    totalCount: DIAGNOSTIC_QUESTIONS.length,
    recommendedStageId,
    levelTitle,
    estimatedScore,
    weakAreas,
  };
}
