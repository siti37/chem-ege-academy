import type { FipiTask } from './fipi-tasks-part1';

// Curated Historical FIPI ЕГЭ Archive Tasks (2009–2021):
// Classic A/B/C format tasks (2009–2016) & Reformed 35-task era (2017–2021) mapped to modern FIPI lines
export const FIPI_TASKS_ARCHIVE: FipiTask[] = [
  {
    id: 'fipi-arch-2009-a4',
    fipiLine: 4,
    part: 1,
    era: '2009-2016',
    year: 2009,
    sourceBadge: 'ФИПИ Архив 2009 (A4 → Линия №4)',
    section: 'general',
    difficulty: 'Базовый',
    maxPoints: 1,
    format: 'digits',
    orderMatters: false,
    prompt:
      'В каких двух веществах из предложенного перечня присутствует ДОНОРНО-АКЦЕПТОРНАЯ ковалентная связь?',
    items: ['1) NH₄NO₃', '2) CH₄', '3) CO', '4) NaCl', '5) O₂'],
    correctAnswer: '13',
    acceptedAnswers: ['13', '31'],
    tutorSteps: [
      { title: 'Вспомните список соединений ЕГЭ с донорно-акцепторной связью', hint: 'NH₄⁺, CO, O₃, HNO₃, H₃O⁺, комплексы.', detail: 'В катионе аммония NH₄⁺ (в NH₄NO₃) и в угарном газе CO третья связь образована за счёт неподелённой электронной пары.' },
    ],
    distractorAnalysis: [
      'CH₄ (2) и O₂ (5) — только обменный механизм; NaCl (4) — ионная связь.',
    ],
    linkedTheoryId: 'gen-bonding',
    linkedAnimationId: 'chemical-bonds',
  },
  {
    id: 'fipi-arch-2011-a18',
    fipiLine: 12,
    part: 1,
    era: '2009-2016',
    year: 2011,
    sourceBadge: 'ФИПИ Архив 2011 (A18 → Линия №12)',
    section: 'organic',
    difficulty: 'Базовый',
    maxPoints: 1,
    format: 'digits',
    orderMatters: false,
    prompt:
      'Выберите два вещества, которые ОБЕСЦВЕЧИВАЮТ бромную воду при комнатной температуре.',
    items: ['1) бензол', '2) бутадиен-1,3', '3) этан', '4) стирол (винилбензол)', '5) циклогексан'],
    correctAnswer: '24',
    acceptedAnswers: ['24', '42'],
    tutorSteps: [
      { title: 'Ищите неароматические кратные связи C=C или C≡C', hint: 'Бензольное кольцо НЕ обесцвечивает бромную воду, а вот винильная группа –CH=CH₂ в стироле — да!', detail: 'Бутадиен-1,3 (2) и стирол C₆H₅–CH=CH₂ (4) мгновенно обесцвечивают бромную воду.' },
    ],
    distractorAnalysis: [
      'Бензол (1) реагирует с чистым Br₂ только в присутствии катализатора FeBr₃!',
      'Этан (3) и циклогексан (5) — предельные, бромную воду не обесцвечивают.',
    ],
    linkedTheoryId: 'org-hydrocarbons',
    linkedAnimationId: 'organic-mechanisms',
  },
  {
    id: 'fipi-arch-2014-b4',
    fipiLine: 20,
    part: 1,
    era: '2009-2016',
    year: 2014,
    sourceBadge: 'ФИПИ Архив 2014 (B4 → Линия №20)',
    section: 'general',
    difficulty: 'Базовый',
    maxPoints: 1,
    format: 'digits',
    orderMatters: true,
    prompt:
      'Установите соответствие между формулой соли и продуктом, выделяющимся на КАТОДЕ при электролизе её водного раствора. Запишите 3 цифры для АБВ.',
    matchLeft: ['А) AgNO₃', 'Б) ZnCl₂', 'В) BaCl₂'],
    matchRight: ['1) только металл', '2) металл и водород', '3) только водород', '4) кислород'],
    correctAnswer: '123',
    acceptedAnswers: ['123'],
    tutorSteps: [
      { title: 'Сверьте положение металлов в ряду активности', hint: 'Ba (до Al) → только H₂; Zn (Mn–Pb) → Zn + H₂; Ag (после H) → только Ag.', detail: 'А = 1, Б = 2, В = 3 ⇒ 123.' },
    ],
    distractorAnalysis: [
      'Кислород (4) выделяется на АНОДЕ, а не на катоде!',
    ],
    linkedTheoryId: 'gen-redox-electrolysis',
    linkedAnimationId: 'electrolysis',
  },
  {
    id: 'fipi-arch-2017-07',
    fipiLine: 7,
    part: 1,
    era: '2017-2021',
    year: 2017,
    sourceBadge: 'ФИПИ Архив 2017 (Реформа 35 заданий • Линия №7)',
    section: 'inorganic',
    difficulty: 'Повышенный',
    maxPoints: 2,
    format: 'digits',
    orderMatters: true,
    prompt:
      'Установите соответствие между формулой вещества и набором реагентов, с каждым из которых оно взаимодействует. Запишите 3 цифры для АБВ.',
    matchLeft: ['А) Al(OH)₃', 'Б) NH₃', 'В) Cl₂'],
    matchRight: [
      '1) HCl, NaOH, HNO₃',
      '2) HCl, CuO, O₂',
      '3) KOH, Fe, KBr',
      '4) NaCl, H₂O, O₂',
    ],
    correctAnswer: '123',
    acceptedAnswers: ['123'],
    tutorSteps: [
      { title: 'А) Амфотерный Al(OH)₃', hint: 'Растворяется в сильных кислотах и щелочах.', detail: 'HCl, NaOH, HNO₃ ⇒ А = 1.' },
      { title: 'Б) Аммиак NH₃', hint: 'Реагирует с кислотами, восстанавливает CuO до Cu и горит в O₂.', detail: 'HCl, CuO, O₂ ⇒ Б = 2.' },
      { title: 'В) Хлор Cl₂', hint: 'Диспропорционирует в KOH, окисляет Fe до FeCl₃ и вытесняет Br₂ из KBr.', detail: 'KOH, Fe, KBr ⇒ В = 3.' },
    ],
    distractorAnalysis: [
      'Хлор НЕ реагирует с кислородом O₂ напрямую — поэтому строка 4 для Cl₂ не подходит!',
    ],
    linkedTheoryId: 'inorg-nonmetals',
    linkedAnimationId: 'redox-transfer',
  },
  {
    id: 'fipi-arch-2018-23',
    fipiLine: 21,
    part: 1,
    era: '2017-2021',
    year: 2018,
    sourceBadge: 'ФИПИ Архив 2018 (Гидролиз → Линия №21)',
    section: 'general',
    difficulty: 'Базовый',
    maxPoints: 1,
    format: 'digits',
    orderMatters: true,
    prompt:
      'Расположите водные растворы одинаковой молярной концентрации в порядке УБЫВАНИЯ pH (от самого щелочного к самому кислому).',
    items: ['1) Ba(OH)₂', '2) K₂S', '3) NaNO₃', '4) NH₄Cl'],
    correctAnswer: '1234',
    acceptedAnswers: ['1234'],
    tutorSteps: [
      { title: 'Определите среду каждого раствора', hint: 'Щёлочь → гидролиз по аниону → нейтр. → гидролиз по катиону.', detail: 'Ba(OH)₂ (pH≈14) > K₂S (pH≈12) > NaNO₃ (pH=7) > NH₄Cl (pH≈5) ⇒ 1234.' },
    ],
    distractorAnalysis: [
      'Внимательно следите за словом УБЫВАНИЕ vs ВОЗРАСТАНИЕ pH!',
    ],
    linkedTheoryId: 'gen-electrolytes-hydrolysis',
    linkedAnimationId: 'hydrolysis',
  },
  {
    id: 'fipi-arch-2021-33',
    fipiLine: 33,
    part: 2,
    era: '2017-2021',
    year: 2021,
    sourceBadge: 'ФИПИ Архив 2021 • Часть 2 (Линия №33, 3 балла)',
    section: 'organic',
    difficulty: 'Высокий',
    maxPoints: 3,
    format: 'open',
    orderMatters: true,
    prompt:
      'Органическое вещество содержит 40,0% углерода, 6,67% водорода и 53,33% кислорода по массе. Относительная плотность паров этого вещества по водороду равна 30. Вещество реагирует с раствором гидрокарбоната натрия с выделением газа. Установите молекулярную и структурную формулу вещества и запишите уравнение его реакции с NaHCO₃.',
    correctAnswer: 'C2H4O2; CH3COOH; CH3COOH + NaHCO3 = CH3COONa + CO2 + H2O',
    rubricKeywords: ['C2H4O2', 'CH3COOH', 'NaHCO3', 'CH3COONa', 'CO2'],
    modelSolution: `1) Находим молярную массу и молекулярную формулу:
M = 2 · D(H₂) = 2 · 30 = 60 г/моль.
n(C) : n(H) : n(O) = (40/12) : (6,67/1) : (53,33/16) = 3,33 : 6,67 : 3,33 = 1 : 2 : 1 ⇒ простейшая CH₂O (M = 30).
Так как M = 60 = 2 · 30, истинная молекулярная формула: C₂H₄O₂!

2) Структурная формула:
Реагирует с NaHCO₃ с выделением CO₂ ⇒ это карбоновая кислота (а не метилформиат HCOOCH₃!).
Структурная формула: CH₃–COOH (уксусная кислота).

3) Уравнение реакции:
CH₃COOH + NaHCO₃ = CH₃COONa + CO₂↑ + H₂O`,
    tutorSteps: [
      { title: 'Шаг 1. Найдите M из D(H₂)', hint: 'M = D(H₂) · 2.', detail: 'M = 30 · 2 = 60 г/моль.' },
      { title: 'Шаг 2. Найдите простейшую и истинную формулу', hint: 'Поделите массовые доли на Ar: 12, 1, 16.', detail: 'CH₂O (M=30) × 2 = C₂H₄O₂.' },
      { title: 'Шаг 3. Выберите между изомерами CH₃COOH и HCOOCH₃', hint: 'С NaHCO₃ газ CO₂ выделяет только карбоновая кислота!', detail: 'CH₃COOH + NaHCO₃ → CH₃COONa + CO₂↑ + H₂O.' },
    ],
    distractorAnalysis: [
      'Сложный эфир HCOOCH₃ имеет ту же формулу C₂H₄O₂, но с NaHCO₃ НЕ реагирует!',
    ],
    linkedTheoryId: 'org-oxygen',
    linkedAnimationId: 'organic-mechanisms',
  },
];
