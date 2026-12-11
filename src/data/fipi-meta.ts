// Official FIPI ЕГЭ Chemistry Specification: All 34 Task Lines + Historical Evolution (2009–2026)

export type ExamEra = '2009-2016' | '2017-2021' | '2022-2024' | '2025-2026';

export interface EraInfo {
  id: ExamEra;
  label: string;
  title: string;
  description: string;
  taskCount: string;
}

export const EXAM_ERAS: EraInfo[] = [
  {
    id: '2009-2016',
    label: '2009–2016',
    title: 'Классическая эпоха (Части A, B, C)',
    description:
      'Первые общероссийские ЕГЭ по химии: задания с выбором 1 из 4 (A1–A28), соответствия (B1–B9) и развёрнутые задачи C1–C5 (ОВР, цепочки, органика и расчётная C4/C5).',
    taskCount: '40–42 задания',
  },
  {
    id: '2017-2021',
    label: '2017–2021',
    title: 'Реформа ФИПИ (отмена тестов A, 35 заданий)',
    description:
      'Полный отказ от угадывания 1 из 4. Появились единый ряд из 5 элементов для линий №1–3, сложные соответствия №7–9, задания №30–31 (ОВР и РИО из единого перечня) и атомистика в №34.',
    taskCount: '35 заданий (60 перв. баллов)',
  },
  {
    id: '2022-2024',
    label: '2022–2024',
    title: 'Современный стандарт (34 задания, pH и таблица №23)',
    description:
      'Введены задание №21 (шкала pH растворов), расчётная таблица равновесия №23, объединённый блок органики №10–16, усложнённые цепочки №32 и комбинированная задача №34 на 4 балла.',
    taskCount: '34 задания (56 перв. баллов)',
  },
  {
    id: '2025-2026',
    label: '2025–2026',
    title: 'Актуальная модель КИМ ФИПИ',
    description:
      'Актуальная демоверсия и досрочные/основные волны ФИПИ: повышенное внимание к комплексным солям, кислым солям, органическим механизмам и комбинированной стехиометрии №33–34.',
    taskCount: '34 задания (56 перв. баллов)',
  },
];

export interface FipiLineMeta {
  line: number;
  part: 1 | 2;
  title: string;
  section: 'general' | 'inorganic' | 'organic' | 'calculations';
  maxPoints: number;
  difficulty: 'Базовый' | 'Повышенный' | 'Высокий';
  orderMatters: boolean;
  algorithm: string[];
  linkedTheoryId: string;
  linkedAnimationId: string;
}

export const FIPI_LINES: FipiLineMeta[] = [
  { line: 1, part: 1, title: 'Строение электронных оболочек атомов и ионов', section: 'general', maxPoints: 1, difficulty: 'Базовый', orderMatters: false, algorithm: ['Выпишите конфигурации всех 5 элементов из ряда', 'Проверьте проскоки электронов (Cr, Cu) и возбуждённое состояние', 'Сверьте точный вопрос: внешний слой vs валентные электроны vs неспаренные e⁻'], linkedTheoryId: 'gen-atom-periodic', linkedAnimationId: 'atom-orbitals' },
  { line: 2, part: 1, title: 'Периодический закон и изменение свойств элементов', section: 'general', maxPoints: 1, difficulty: 'Базовый', orderMatters: true, algorithm: ['Выберите 3 элемента из одного периода или одной главной подгруппы (или s/p-элементы)', 'Определите направление усиления/ослабления свойства по таблице Менделеева', 'Запишите номера строго в указанном порядке (возрастания или убывания!)'], linkedTheoryId: 'gen-atom-periodic', linkedAnimationId: 'atom-orbitals' },
  { line: 3, part: 1, title: 'Валентность и степень окисления элементов', section: 'general', maxPoints: 1, difficulty: 'Базовый', orderMatters: false, algorithm: ['Для каждого из 5 элементов определите высшую (+N группы) и низшую (N−8 для неметаллов) с.о.', 'Вспомните исключения: F (всегда −1), O (макс +2), N (макс. валентность IV)', 'Проверьте, какие элементы образуют указанный анион ЭOₓⁿ⁻'], linkedTheoryId: 'base-basics', linkedAnimationId: 'atom-orbitals' },
  { line: 4, part: 1, title: 'Химическая связь и кристаллические решётки', section: 'general', maxPoints: 1, difficulty: 'Базовый', orderMatters: false, algorithm: ['Определите строение: молекулярное vs немолекулярное (ионная, атомная, металлическая)', 'Проверьте скрытые связи: NH₄⁺/CO/HNO₃ (донорно-акцепторная), Na₂O₂/CaC₂/FeS₂ (ионная + неполярная)'], linkedTheoryId: 'gen-bonding', linkedAnimationId: 'chemical-bonds' },
  { line: 5, part: 1, title: 'Классификация неорганических веществ', section: 'inorganic', maxPoints: 1, difficulty: 'Базовый', orderMatters: true, algorithm: ['Разберите формулу каждого из 9 веществ в таблице (учтите тривиальные названия!)', 'Помните про NaH₂PO₂ / Na₂HPO₃ (средние соли!), CO/NO/N₂O (несолеобразующие) и амфотерные Zn/Al/Be/Cr(III)', 'Запишите 3 цифры строго для А, Б, В'], linkedTheoryId: 'base-classes', linkedAnimationId: 'ion-exchange' },
  { line: 6, part: 1, title: 'Химические свойства неорганических веществ (эксперимент в 2 пробирках)', section: 'inorganic', maxPoints: 2, difficulty: 'Повышенный', orderMatters: true, algorithm: ['Учтите агрегатное состояние (нерастворимые соли/гидроксиды реагируют только с сильными кислотами/щелочами)', 'Внимательно читайте признаки: осадок, газ, растворение осадка, изменение окраски', 'Проверьте обе пробирки X и Y'], linkedTheoryId: 'inorg-nonmetals', linkedAnimationId: 'ion-exchange' },
  { line: 7, part: 1, title: 'Соответствие: неорганическое вещество — набор реагентов', section: 'inorganic', maxPoints: 2, difficulty: 'Повышенный', orderMatters: true, algorithm: ['Для каждого вещества А–Г исключайте строки, где есть заведомо НЕ реагирующее вещество', 'Проверьте ряд активности металлов, пассивацию и растворимость солей', 'Убедитесь, что вещество реагирует со ВСЕМИ тремя реагентами выбранной строки'], linkedTheoryId: 'inorg-metals', linkedAnimationId: 'redox-transfer' },
  { line: 8, part: 1, title: 'Соответствие: реагирующие вещества — продукты реакции', section: 'inorganic', maxPoints: 2, difficulty: 'Повышенный', orderMatters: true, algorithm: ['Определите тип реакции: обмен, ОВР, совместный гидролиз или образование комплексов/кислых солей', 'Следите за средой, температурой (Cl₂ + KOH холод./гор.) и концентрацией кислоты (HNO₃/H₂SO₄)'], linkedTheoryId: 'inorg-transition-metals', linkedAnimationId: 'redox-transfer' },
  { line: 9, part: 1, title: 'Взаимосвязь неорганических веществ (схема X → Y)', section: 'inorganic', maxPoints: 1, difficulty: 'Базовый', orderMatters: true, algorithm: ['Двигайтесь с обоих концов цепочки: найдите общий элемент и изменение его степени окисления', 'Проверьте, можно ли осуществить оба перехода в одну стадию'], linkedTheoryId: 'inorg-transition-metals', linkedAnimationId: 'redox-transfer' },
  { line: 10, part: 1, title: 'Классификация и номенклатура органических веществ', section: 'organic', maxPoints: 1, difficulty: 'Базовый', orderMatters: true, algorithm: ['Переведите тривиальные названия (кумол, стирол, анилин, изопрен, аланин, ацетон) в формулы', 'Соотнесите с классом или общей формулой CₙH₂ₙ₊₂ / CₙH₂ₙ / CₙH₂ₙ₋₆ и др.'], linkedTheoryId: 'org-hydrocarbons', linkedAnimationId: 'organic-mechanisms' },
  { line: 11, part: 1, title: 'Теория строения, изомерия, гибридизация и σ/π-связи', section: 'organic', maxPoints: 1, difficulty: 'Базовый', orderMatters: false, algorithm: ['Нарисуйте структурную формулу каждого варианта', 'Проверьте наличие цис-/транс-изомерии (разные заместители у каждого C=C) и число атомов в sp³/sp²/sp'], linkedTheoryId: 'org-hydrocarbons', linkedAnimationId: 'organic-mechanisms' },
  { line: 12, part: 1, title: 'Химические свойства углеводородов и кислородсодержащих веществ', section: 'organic', maxPoints: 1, difficulty: 'Базовый', orderMatters: false, algorithm: ['Вспомните реакции с Br₂(водн.), KMnO₄, [Ag(NH₃)₂]OH, Cu(OH)₂, Na и NaOH', 'Выберите все подходящие вещества (от 2 до 4 цифр!)'], linkedTheoryId: 'org-oxygen', linkedAnimationId: 'organic-mechanisms' },
  { line: 13, part: 1, title: 'Свойства азотсодержащих веществ (амины, аминокислоты, белки)', section: 'organic', maxPoints: 1, difficulty: 'Базовый', orderMatters: false, algorithm: ['Проверьте основность аминов (анилин — самый слабый!), амфотерность аминокислот и гидролиз пептидов'], linkedTheoryId: 'org-nitrogen-polymers', linkedAnimationId: 'organic-mechanisms' },
  { line: 14, part: 1, title: 'Соответствие: реакции углеводородов и их продукты', section: 'organic', maxPoints: 2, difficulty: 'Повышенный', orderMatters: true, algorithm: ['Учтите правила Марковникова и Зайцева, условия (H₂SO₄ t°, KOH спирт. vs водн., hν vs AlCl₃)'], linkedTheoryId: 'org-hydrocarbons', linkedAnimationId: 'organic-mechanisms' },
  { line: 15, part: 1, title: 'Соответствие: реакции кислородсодержащих веществ и продукты', section: 'organic', maxPoints: 2, difficulty: 'Повышенный', orderMatters: true, algorithm: ['Отличайте мягкое и жёсткое окисление, гидролиз эфиров (кислый vs щелочной) и дегидратацию спиртов (<140° vs >170°)'], linkedTheoryId: 'org-oxygen', linkedAnimationId: 'organic-mechanisms' },
  { line: 16, part: 1, title: 'Взаимосвязь органических веществ (схема X → Y)', section: 'organic', maxPoints: 1, difficulty: 'Базовый', orderMatters: true, algorithm: ['Сравните углеродный скелет и функциональные группы на каждом шаге схемы'], linkedTheoryId: 'org-oxygen', linkedAnimationId: 'organic-mechanisms' },
  { line: 17, part: 1, title: 'Классификация химических реакций', section: 'general', maxPoints: 1, difficulty: 'Базовый', orderMatters: false, algorithm: ['Проверьте 5 критериев: число реагентов/продуктов, изменение с.о. (ОВР?), тепловой эффект, обратимость, фаза (гомо-/гетерогенная)'], linkedTheoryId: 'gen-kinetics-eq', linkedAnimationId: 'collision-kinetics' },
  { line: 18, part: 1, title: 'Скорость химических реакций', section: 'general', maxPoints: 1, difficulty: 'Базовый', orderMatters: false, algorithm: ['Выпишите фазы реагентов (г, ж, р-р, тв)', 'Помните: добавление твёрдого вещества и продуктов не влияет на скорость прямой реакции!'], linkedTheoryId: 'gen-kinetics-eq', linkedAnimationId: 'collision-kinetics' },
  { line: 19, part: 1, title: 'Окислительно-восстановительные реакции (определение роли элемента)', section: 'general', maxPoints: 1, difficulty: 'Базовый', orderMatters: true, algorithm: ['Расставьте степени окисления всех элементов', 'с.о. выросла → восстановитель; с.о. упала → окислитель; оба сразу → диспропорционирование'], linkedTheoryId: 'gen-redox-electrolysis', linkedAnimationId: 'redox-transfer' },
  { line: 20, part: 1, title: 'Электролиз расплавов и водных растворов', section: 'general', maxPoints: 1, difficulty: 'Базовый', orderMatters: true, algorithm: ['Для катода посмотрите на положение металла в ряду активности (до Al / Mn–Pb / после H)', 'Для анода проверьте, бескислородный ли анион (кроме F⁻!)'], linkedTheoryId: 'gen-redox-electrolysis', linkedAnimationId: 'electrolysis' },
  { line: 21, part: 1, title: 'Гидролиз солей и среда водных растворов (шкала pH)', section: 'general', maxPoints: 1, difficulty: 'Базовый', orderMatters: true, algorithm: ['Определите тип среды для каждого из 4 растворов', 'Упорядочьте по шкале pH: сильные кислоты → слабые/гидролиз по катиону → нейтр. → гидролиз по аниону → щёлочи'], linkedTheoryId: 'gen-electrolytes-hydrolysis', linkedAnimationId: 'hydrolysis' },
  { line: 22, part: 1, title: 'Химическое равновесие и принцип Ле Шателье', section: 'general', maxPoints: 2, difficulty: 'Повышенный', orderMatters: true, algorithm: ['Оцените знак теплового эффекта (+Q / −Q) и число моль ГАЗОВ слева и справа', 'Проверьте влияние каждого воздействия на прямую/обратную реакцию'], linkedTheoryId: 'gen-kinetics-eq', linkedAnimationId: 'le-chatelier' },
  { line: 23, part: 1, title: 'Расчёт равновесных и исходных концентраций (таблица)', section: 'general', maxPoints: 2, difficulty: 'Повышенный', orderMatters: true, algorithm: ['Постройте таблицу из 3 строк: Исходная / Изменение (ΔC) / Равновесная', 'Найдите ΔC по веществу с двумя известными числами, затем пересчитайте ΔC остальных по коэффициентам уравнения'], linkedTheoryId: 'gen-kinetics-eq', linkedAnimationId: 'le-chatelier' },
  { line: 24, part: 1, title: 'Качественные реакции на неорганические и органические вещества', section: 'inorganic', maxPoints: 2, difficulty: 'Повышенный', orderMatters: true, algorithm: ['Для каждой пары найдите реактив, дающий разный ВИДИМЫЙ признак (осадок, цвет, газ, растворение)'], linkedTheoryId: 'inorg-qualitative-industry', linkedAnimationId: 'ion-exchange' },
  { line: 25, part: 1, title: 'Правила работы в лаборатории, промышленные производства и полимеры', section: 'inorganic', maxPoints: 1, difficulty: 'Базовый', orderMatters: true, algorithm: ['Соотнесите вещество и область применения / мономер и полимер / аппарат и процесс'], linkedTheoryId: 'inorg-qualitative-industry', linkedAnimationId: 'organic-mechanisms' },
  { line: 26, part: 1, title: 'Расчёты массовой доли вещества в растворе', section: 'calculations', maxPoints: 1, difficulty: 'Базовый', orderMatters: true, algorithm: ['Нарисуйте схему «стаканчиков»: числитель = масса чистого вещества, знаменатель = масса всего раствора', 'Запишите уравнение для ω и округлите точно по требованию условия'], linkedTheoryId: 'calc-part1', linkedAnimationId: 'dissociation' },
  { line: 27, part: 1, title: 'Термохимические расчёты (тепловой эффект реакции)', section: 'calculations', maxPoints: 1, difficulty: 'Базовый', orderMatters: true, algorithm: ['Найдите n вещества (m/M или V/22,4)', 'Составьте пропорцию с учётом стехиометрического коэффициента перед веществом в уравнении'], linkedTheoryId: 'calc-part1', linkedAnimationId: 'collision-kinetics' },
  { line: 28, part: 1, title: 'Расчёты по уравнениям с примесями или выходом продукта', section: 'calculations', maxPoints: 1, difficulty: 'Базовый', orderMatters: true, algorithm: ['Переходите от массы сырья к массе чистого вещества, затем в моли', 'Учтите выход продукта η = n(практ) / n(теор)'], linkedTheoryId: 'calc-part1', linkedAnimationId: 'collision-kinetics' },
  { line: 29, part: 2, title: 'Окислительно-восстановительная реакция из перечня веществ (Часть 2)', section: 'inorganic', maxPoints: 2, difficulty: 'Повышенный', orderMatters: true, algorithm: ['Выберите окислитель, восстановитель и среду строго из данного перечня под указанный признак', 'Составьте уравнение, электронный баланс и укажите окислитель и восстановитель'], linkedTheoryId: 'gen-redox-electrolysis', linkedAnimationId: 'redox-transfer' },
  { line: 30, part: 2, title: 'Реакция ионного обмена из перечня веществ (Часть 2)', section: 'inorganic', maxPoints: 2, difficulty: 'Повышенный', orderMatters: true, algorithm: ['Выберите 2 сильных электролита (или указанные классы), дающие осадок/газ/воду или кислую соль', 'Запишите молекулярное, полное ионное и сокращённое ионное уравнения (сократите коэффициенты!)'], linkedTheoryId: 'gen-electrolytes-hydrolysis', linkedAnimationId: 'ion-exchange' },
  { line: 31, part: 2, title: 'Мысленный эксперимент: 4 последовательные неорганические реакции', section: 'inorganic', maxPoints: 4, difficulty: 'Высокий', orderMatters: true, algorithm: ['Разбейте текст на 4 отдельные операции', 'Для каждой напишите уравнение и тщательно проверьте коэффициенты и продукты (осадки, газы, комплексы)'], linkedTheoryId: 'inorg-transition-metals', linkedAnimationId: 'redox-transfer' },
  { line: 32, part: 2, title: 'Органическая цепочка из 5 превращений (Часть 2)', section: 'organic', maxPoints: 5, difficulty: 'Высокий', orderMatters: true, algorithm: ['Определите все неизвестные X₁–X₃ по числу атомов C и условиям над стрелками', 'Запишите все 5 уравнений со СТРУКТУРНЫМИ формулами органических веществ и точными коэффициентами'], linkedTheoryId: 'org-oxygen', linkedAnimationId: 'organic-mechanisms' },
  { line: 33, part: 2, title: 'Установление молекулярной и структурной формулы органического вещества', section: 'organic', maxPoints: 3, difficulty: 'Высокий', orderMatters: true, algorithm: ['1) Найдите простейшую и молекулярную формулу CₓHᵧO_zN_k (по продуктам сгорания или массовым долям)', '2) По описанию хим. свойств установите точную структурную формулу', '3) Запишите уравнение указанной реакции'], linkedTheoryId: 'org-nitrogen-polymers', linkedAnimationId: 'organic-mechanisms' },
  { line: 34, part: 2, title: 'Комбинированная расчётная задача по неорганической химии', section: 'calculations', maxPoints: 4, difficulty: 'Высокий', orderMatters: true, algorithm: ['Запишите все уравнения реакций (вкл. побочные и электролиз воды / растворимость)', 'Введите переменные x, y и решите систему по стехиометрии/атомистике', 'Найдите массу конечного раствора (вычтите ушедшие осадки и газы) и искомую долю'], linkedTheoryId: 'calc-task34', linkedAnimationId: 'electrolysis' },
];
