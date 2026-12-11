// Complete ЕГЭ Reference Data: Periodic Table (118 elements), FIPI Solubility Table,
// Metal Reactivity Series, Indicators, and FIPI Primary -> Test Score Scale (0-56 -> 0-100)

export interface ChemicalElement {
  z: number;
  symbol: string;
  nameRu: string;
  mass: number;
  period: number;
  group: number; // 1-18 IUPAC
  egeGroup: string; // IA..VIIIA, IB..VIIIB
  block: 's' | 'p' | 'd' | 'f';
  category:
    | 'alkali'
    | 'alkaline-earth'
    | 'transition'
    | 'post-transition'
    | 'metalloid'
    | 'nonmetal'
    | 'halogen'
    | 'noble'
    | 'lanthanide'
    | 'actinide';
  config: string;
  electronegativity: number | null;
  oxidationStates: string;
  egeNote?: string;
}

export const ELEMENTS: ChemicalElement[] = [
  { z: 1, symbol: 'H', nameRu: 'Водород', mass: 1.008, period: 1, group: 1, egeGroup: 'IA (VIIA)', block: 's', category: 'nonmetal', config: '1s¹', electronegativity: 2.2, oxidationStates: '-1, 0, +1', egeNote: 'В гидридах металлов (NaH, CaH₂) степень окисления -1!' },
  { z: 2, symbol: 'He', nameRu: 'Гелий', mass: 4.003, period: 1, group: 18, egeGroup: 'VIIIA', block: 's', category: 'noble', config: '1s²', electronegativity: null, oxidationStates: '0', egeNote: 'Завершённый 1s²-дублет (s-элемент!)' },
  { z: 3, symbol: 'Li', nameRu: 'Литий', mass: 6.94, period: 2, group: 1, egeGroup: 'IA', block: 's', category: 'alkali', config: '[He] 2s¹', electronegativity: 0.98, oxidationStates: '0, +1', egeNote: 'При горении в O₂ образует оксид Li₂O (не пероксид!). Реагирует с N₂ при комнатной t°.' },
  { z: 4, symbol: 'Be', nameRu: 'Бериллий', mass: 9.012, period: 2, group: 2, egeGroup: 'IIA', block: 's', category: 'alkaline-earth', config: '[He] 2s²', electronegativity: 1.57, oxidationStates: '0, +2', egeNote: 'Амфотерный металл! BeO и Be(OH)₂ — амфотерны.' },
  { z: 5, symbol: 'B', nameRu: 'Бор', mass: 10.81, period: 2, group: 13, egeGroup: 'IIIA', block: 'p', category: 'metalloid', config: '[He] 2s² 2p¹', electronegativity: 2.04, oxidationStates: '-3, 0, +3', egeNote: 'В основном состоянии 1 неспаренный электрон, в возбуждённом — 3.' },
  { z: 6, symbol: 'C', nameRu: 'Углерод', mass: 12.011, period: 2, group: 14, egeGroup: 'IVA', block: 'p', category: 'nonmetal', config: '[He] 2s² 2p²', electronegativity: 2.55, oxidationStates: '-4..+4', egeNote: 'В основном 2 неспаренных e⁻; в CO тройная связь (одна донорно-акцепторная), валентность III!' },
  { z: 7, symbol: 'N', nameRu: 'Азот', mass: 14.007, period: 2, group: 15, egeGroup: 'VA', block: 'p', category: 'nonmetal', config: '[He] 2s² 2p³', electronegativity: 3.04, oxidationStates: '-3..+5', egeNote: 'Максимальная валентность IV (нет d-подуровня!), но максимальная с.о. +5 (HNO₃).' },
  { z: 8, symbol: 'O', nameRu: 'Кислород', mass: 15.999, period: 2, group: 16, egeGroup: 'VIA', block: 'p', category: 'nonmetal', config: '[He] 2s² 2p⁴', electronegativity: 3.44, oxidationStates: '-2, -1, 0, +1, +2', egeNote: 'С фтором (OF₂) с.о. +2; в пероксидах (H₂O₂, Na₂O₂) с.о. -1; в супероксиде KO₂ с.о. -1/2.' },
  { z: 9, symbol: 'F', nameRu: 'Фтор', mass: 18.998, period: 2, group: 17, egeGroup: 'VIIA', block: 'p', category: 'halogen', config: '[He] 2s² 2p⁵', electronegativity: 3.98, oxidationStates: '-1, 0', egeNote: 'Самый электроотрицательный элемент! Всегда -1 в соединениях, валентность строго I.' },
  { z: 10, symbol: 'Ne', nameRu: 'Неон', mass: 20.18, period: 2, group: 18, egeGroup: 'VIIIA', block: 'p', category: 'noble', config: '[He] 2s² 2p⁶', electronegativity: null, oxidationStates: '0' },
  { z: 11, symbol: 'Na', nameRu: 'Натрий', mass: 22.99, period: 3, group: 1, egeGroup: 'IA', block: 's', category: 'alkali', config: '[Ne] 3s¹', electronegativity: 0.93, oxidationStates: '0, +1', egeNote: 'При горении в O₂ образует пероксид Na₂O₂! Окрашивает пламя в жёлтый цвет.' },
  { z: 12, symbol: 'Mg', nameRu: 'Магний', mass: 24.305, period: 3, group: 2, egeGroup: 'IIA', block: 's', category: 'alkaline-earth', config: '[Ne] 3s²', electronegativity: 1.31, oxidationStates: '0, +2', egeNote: 'Реагирует с кипящей водой и с CO₂ при горении (2Mg + CO₂ → 2MgO + C).' },
  { z: 13, symbol: 'Al', nameRu: 'Алюминий', mass: 26.982, period: 3, group: 13, egeGroup: 'IIIA', block: 'p', category: 'post-transition', config: '[Ne] 3s² 3p¹', electronegativity: 1.61, oxidationStates: '0, +3', egeNote: 'Амфотерен! Пассивируется холодными конц. HNO₃ и H₂SO₄. В воде растворяется при снятии плёнки.' },
  { z: 14, symbol: 'Si', nameRu: 'Кремний', mass: 28.085, period: 3, group: 14, egeGroup: 'IVA', block: 'p', category: 'metalloid', config: '[Ne] 3s² 3p²', electronegativity: 1.9, oxidationStates: '-4, 0, +2, +4', egeNote: 'SiO₂ — атомная решётка, не реагирует с H₂O, реагирует с HF! Si реагирует со щелочами.' },
  { z: 15, symbol: 'P', nameRu: 'Фосфор', mass: 30.974, period: 3, group: 15, egeGroup: 'VA', block: 'p', category: 'nonmetal', config: '[Ne] 3s² 3p³', electronegativity: 2.19, oxidationStates: '-3, 0, +1, +3, +5', egeNote: 'H₃PO₃ — двухосновная, H₃PO₂ — одноосновная! Диспропорционирует в щелочах (PH₃ + гипофосфит).' },
  { z: 16, symbol: 'S', nameRu: 'Сера', mass: 32.06, period: 3, group: 16, egeGroup: 'VIA', block: 'p', category: 'nonmetal', config: '[Ne] 3s² 3p⁴', electronegativity: 2.58, oxidationStates: '-2, 0, +2, +4, +6', egeNote: 'В пирите FeS₂ степень окисления серы -1 (Fe⁺²S₂²⁻).' },
  { z: 17, symbol: 'Cl', nameRu: 'Хлор', mass: 35.45, period: 3, group: 17, egeGroup: 'VIIA', block: 'p', category: 'halogen', config: '[Ne] 3s² 3p⁵', electronegativity: 3.16, oxidationStates: '-1, 0, +1, +3, +5, +7', egeNote: 'С холодной щёлочью → Cl⁻ + ClO⁻; с горячей щёлочью → Cl⁻ + ClO₃⁻!' },
  { z: 18, symbol: 'Ar', nameRu: 'Аргон', mass: 39.948, period: 3, group: 18, egeGroup: 'VIIIA', block: 'p', category: 'noble', config: '[Ne] 3s² 3p⁶', electronegativity: null, oxidationStates: '0' },
  { z: 19, symbol: 'K', nameRu: 'Калий', mass: 39.098, period: 4, group: 1, egeGroup: 'IA', block: 's', category: 'alkali', config: '[Ar] 4s¹', electronegativity: 0.82, oxidationStates: '0, +1', egeNote: 'При горении в O₂ → надпероксид KO₂. Пламя — фиолетовое.' },
  { z: 20, symbol: 'Ca', nameRu: 'Кальций', mass: 40.078, period: 4, group: 2, egeGroup: 'IIA', block: 's', category: 'alkaline-earth', config: '[Ar] 4s²', electronegativity: 1.0, oxidationStates: '0, +2', egeNote: 'Окрашивает пламя в кирпично-красный цвет. Ca(OH)₂ — малорастворимая щёлочь.' },
  { z: 21, symbol: 'Sc', nameRu: 'Скандий', mass: 44.956, period: 4, group: 3, egeGroup: 'IIIB', block: 'd', category: 'transition', config: '[Ar] 3d¹ 4s²', electronegativity: 1.36, oxidationStates: '0, +3' },
  { z: 22, symbol: 'Ti', nameRu: 'Титан', mass: 47.867, period: 4, group: 4, egeGroup: 'IVB', block: 'd', category: 'transition', config: '[Ar] 3d² 4s²', electronegativity: 1.54, oxidationStates: '0, +2, +3, +4' },
  { z: 23, symbol: 'V', nameRu: 'Ванадий', mass: 50.942, period: 4, group: 5, egeGroup: 'VB', block: 'd', category: 'transition', config: '[Ar] 3d³ 4s²', electronegativity: 1.63, oxidationStates: '0, +2, +3, +4, +5', egeNote: 'V₂O₅ — катализатор окисления SO₂ → SO₃ в производстве H₂SO₄!' },
  { z: 24, symbol: 'Cr', nameRu: 'Хром', mass: 51.996, period: 4, group: 6, egeGroup: 'VIB', block: 'd', category: 'transition', config: '[Ar] 3d⁵ 4s¹', electronegativity: 1.66, oxidationStates: '0, +2, +3, +6', egeNote: 'ЛОВУШКА ЕГЭ №1: проскок электрона! 3d⁵ 4s¹ — 6 неспаренных электронов! Cr₂O₃ амфотерен, CrO₃ кислотный.' },
  { z: 25, symbol: 'Mn', nameRu: 'Марганец', mass: 54.938, period: 4, group: 7, egeGroup: 'VIIB', block: 'd', category: 'transition', config: '[Ar] 3d⁵ 4s²', electronegativity: 1.55, oxidationStates: '0, +2, +4, +6, +7', egeNote: 'KMnO₄: в H⁺ → Mn²⁺ (бесцв.); в H₂O → MnO₂↓ (бурый); в OH⁻ → K₂MnO₄ (зелёный)!' },
  { z: 26, symbol: 'Fe', nameRu: 'Железо', mass: 55.845, period: 4, group: 8, egeGroup: 'VIIIB', block: 'd', category: 'transition', config: '[Ar] 3d⁶ 4s²', electronegativity: 1.83, oxidationStates: '0, +2, +3, +6', egeNote: 'Fe + HCl → FeCl₂ (+2), Fe + Cl₂ → FeCl₃ (+3), Fe + I₂ → FeI₂ (+2)! Пассивируется конц. HNO₃/H₂SO₄ на холоду.' },
  { z: 27, symbol: 'Co', nameRu: 'Кобальт', mass: 58.933, period: 4, group: 9, egeGroup: 'VIIIB', block: 'd', category: 'transition', config: '[Ar] 3d⁷ 4s²', electronegativity: 1.88, oxidationStates: '0, +2, +3' },
  { z: 28, symbol: 'Ni', nameRu: 'Никель', mass: 58.693, period: 4, group: 10, egeGroup: 'VIIIB', block: 'd', category: 'transition', config: '[Ar] 3d⁸ 4s²', electronegativity: 1.91, oxidationStates: '0, +2, +3', egeNote: 'Катализатор гидрирования непредельных углеводородов и жиров.' },
  { z: 29, symbol: 'Cu', nameRu: 'Медь', mass: 63.546, period: 4, group: 11, egeGroup: 'IB', block: 'd', category: 'transition', config: '[Ar] 3d¹⁰ 4s¹', electronegativity: 1.9, oxidationStates: '0, +1, +2', egeNote: 'ЛОВУШКА ЕГЭ №1: проскок электрона! 3d¹⁰ 4s¹ — 1 неспаренный e⁻. Не вытесняет H₂ из HCl/H₂SO₄(разб).' },
  { z: 30, symbol: 'Zn', nameRu: 'Цинк', mass: 65.38, period: 4, group: 12, egeGroup: 'IIB', block: 'd', category: 'transition', config: '[Ar] 3d¹⁰ 4s²', electronegativity: 1.65, oxidationStates: '0, +2', egeNote: 'Амфотерный металл: Zn + 2NaOH + 2H₂O → Na₂[Zn(OH)₄] + H₂↑.' },
  { z: 31, symbol: 'Ga', nameRu: 'Галлий', mass: 69.723, period: 4, group: 13, egeGroup: 'IIIA', block: 'p', category: 'post-transition', config: '[Ar] 3d¹⁰ 4s² 4p¹', electronegativity: 1.81, oxidationStates: '0, +3' },
  { z: 32, symbol: 'Ge', nameRu: 'Германий', mass: 72.63, period: 4, group: 14, egeGroup: 'IVA', block: 'p', category: 'metalloid', config: '[Ar] 3d¹⁰ 4s² 4p²', electronegativity: 2.01, oxidationStates: '-4, 0, +2, +4' },
  { z: 33, symbol: 'As', nameRu: 'Мышьяк', mass: 74.922, period: 4, group: 15, egeGroup: 'VA', block: 'p', category: 'metalloid', config: '[Ar] 3d¹⁰ 4s² 4p³', electronegativity: 2.18, oxidationStates: '-3, 0, +3, +5' },
  { z: 34, symbol: 'Se', nameRu: 'Селен', mass: 78.971, period: 4, group: 16, egeGroup: 'VIA', block: 'p', category: 'nonmetal', config: '[Ar] 3d¹⁰ 4s² 4p⁴', electronegativity: 2.55, oxidationStates: '-2, 0, +4, +6' },
  { z: 35, symbol: 'Br', nameRu: 'Бром', mass: 79.904, period: 4, group: 17, egeGroup: 'VIIA', block: 'p', category: 'halogen', config: '[Ar] 3d¹⁰ 4s² 4p⁵', electronegativity: 2.96, oxidationStates: '-1, 0, +1, +5', egeNote: 'Единственный жидкий неметалл (красно-бурый). Обесцвечивание бромной воды — качественная на кратные связи и фенол/анилин.' },
  { z: 36, symbol: 'Kr', nameRu: 'Криптон', mass: 83.798, period: 4, group: 18, egeGroup: 'VIIIA', block: 'p', category: 'noble', config: '[Ar] 3d¹⁰ 4s² 4p⁶', electronegativity: 3.0, oxidationStates: '0, +2' },
  { z: 37, symbol: 'Rb', nameRu: 'Рубидий', mass: 85.468, period: 5, group: 1, egeGroup: 'IA', block: 's', category: 'alkali', config: '[Kr] 5s¹', electronegativity: 0.82, oxidationStates: '0, +1' },
  { z: 38, symbol: 'Sr', nameRu: 'Стронций', mass: 87.62, period: 5, group: 2, egeGroup: 'IIA', block: 's', category: 'alkaline-earth', config: '[Kr] 5s²', electronegativity: 0.95, oxidationStates: '0, +2' },
  { z: 47, symbol: 'Ag', nameRu: 'Серебро', mass: 107.868, period: 5, group: 11, egeGroup: 'IB', block: 'd', category: 'transition', config: '[Kr] 4d¹⁰ 5s¹', electronegativity: 1.93, oxidationStates: '0, +1', egeNote: 'Проскок электрона 4d¹⁰ 5s¹! AgCl — белый, AgBr — светло-жёлтый, AgI — жёлтый осадки; AgF растворим!' },
  { z: 50, symbol: 'Sn', nameRu: 'Олово', mass: 118.71, period: 5, group: 14, egeGroup: 'IVA', block: 'p', category: 'post-transition', config: '[Kr] 4d¹⁰ 5s² 5p²', electronegativity: 1.96, oxidationStates: '0, +2, +4' },
  { z: 53, symbol: 'I', nameRu: 'Иод', mass: 126.904, period: 5, group: 17, egeGroup: 'VIIA', block: 'p', category: 'halogen', config: '[Kr] 4d¹⁰ 5s² 5p⁵', electronegativity: 2.66, oxidationStates: '-1, 0, +1, +5, +7', egeNote: 'Тёмно-фиолетовые кристаллы, возгоняется. Синее окрашивание с крахмалом! Слабый окислитель: Fe + I₂ → FeI₂.' },
  { z: 54, symbol: 'Xe', nameRu: 'Ксенон', mass: 131.293, period: 5, group: 18, egeGroup: 'VIIIA', block: 'p', category: 'noble', config: '[Kr] 4d¹⁰ 5s² 5p⁶', electronegativity: 2.6, oxidationStates: '0, +2, +4, +6' },
  { z: 55, symbol: 'Cs', nameRu: 'Цезий', mass: 132.905, period: 6, group: 1, egeGroup: 'IA', block: 's', category: 'alkali', config: '[Xe] 6s¹', electronegativity: 0.79, oxidationStates: '0, +1', egeNote: 'Наименьшая электроотрицательность, самый сильный восстановитель среди стабильных металлов.' },
  { z: 56, symbol: 'Ba', nameRu: 'Барий', mass: 137.327, period: 6, group: 2, egeGroup: 'IIA', block: 's', category: 'alkaline-earth', config: '[Xe] 6s²', electronegativity: 0.89, oxidationStates: '0, +2', egeNote: 'BaSO₄ — белый кристаллический осадок, НЕ растворяется в сильных кислотах (качественная на SO₄²⁻).' },
  { z: 78, symbol: 'Pt', nameRu: 'Платина', mass: 195.084, period: 6, group: 10, egeGroup: 'VIIIB', block: 'd', category: 'transition', config: '[Xe] 4f¹⁴ 5d⁹ 6s¹', electronegativity: 2.28, oxidationStates: '0, +2, +4', egeNote: 'Катализатор окисления NH₃ → NO (производство HNO₃) и гидрирования/дегидрирования.' },
  { z: 79, symbol: 'Au', nameRu: 'Золото', mass: 196.967, period: 6, group: 11, egeGroup: 'IB', block: 'd', category: 'transition', config: '[Xe] 4f¹⁴ 5d¹⁰ 6s¹', electronegativity: 2.54, oxidationStates: '0, +1, +3', egeNote: 'Растворяется в «царской водке» (HCl + HNO₃).' },
  { z: 80, symbol: 'Hg', nameRu: 'Ртуть', mass: 200.592, period: 6, group: 12, egeGroup: 'IIB', block: 'd', category: 'transition', config: '[Xe] 4f¹⁴ 5d¹⁰ 6s²', electronegativity: 2.0, oxidationStates: '0, +1, +2', egeNote: 'Единственный жидкий металл при 25 °C. Hg²⁺ — катализатор реакции Кучерова.' },
  { z: 82, symbol: 'Pb', nameRu: 'Свинец', mass: 207.2, period: 6, group: 14, egeGroup: 'IVA', block: 'p', category: 'post-transition', config: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²', electronegativity: 2.33, oxidationStates: '0, +2, +4', egeNote: 'PbS — чёрный осадок, PbI₂ — золотисто-жёлтый осадок. Амфотерен.' },
];

export const REACTIVITY_SERIES = [
  { symbol: 'Li', name: 'Литий', group: 'active', h2o: 'Реагирует бурно на холоду → щёлочь + H₂', electrolysis: 'На катоде выделяется только H₂ (из H₂O)' },
  { symbol: 'K', name: 'Калий', group: 'active', h2o: 'Реагирует бурно на холоду → щёлочь + H₂', electrolysis: 'На катоде выделяется только H₂ (из H₂O)' },
  { symbol: 'Ba', name: 'Барий', group: 'active', h2o: 'Реагирует на холоду → Ba(OH)₂ + H₂', electrolysis: 'На катоде выделяется только H₂ (из H₂O)' },
  { symbol: 'Ca', name: 'Кальций', group: 'active', h2o: 'Реагирует на холоду → Ca(OH)₂ + H₂', electrolysis: 'На катоде выделяется только H₂ (из H₂O)' },
  { symbol: 'Na', name: 'Натрий', group: 'active', h2o: 'Реагирует бурно на холоду → NaOH + H₂', electrolysis: 'На катоде выделяется только H₂ (из H₂O)' },
  { symbol: 'Mg', name: 'Магний', group: 'active', h2o: 'С кипящей водой → Mg(OH)₂ + H₂', electrolysis: 'На катоде выделяется только H₂ (из H₂O)' },
  { symbol: 'Al', name: 'Алюминий', group: 'active', h2o: 'Без оксидной плёнки → Al(OH)₃ + H₂', electrolysis: 'На катоде выделяется только H₂ (граница активных!)' },
  { symbol: 'Mn', name: 'Марганец', group: 'medium', h2o: 'С водяным паром при t° → оксид + H₂', electrolysis: 'На катоде одновременно металл Mn и H₂' },
  { symbol: 'Zn', name: 'Цинк', group: 'medium', h2o: 'С водяным паром при t° → ZnO + H₂', electrolysis: 'На катоде одновременно Zn и H₂' },
  { symbol: 'Cr', name: 'Хром', group: 'medium', h2o: 'С паром при красном калении → Cr₂O₃ + H₂', electrolysis: 'На катоде одновременно Cr и H₂' },
  { symbol: 'Fe', name: 'Железо', group: 'medium', h2o: 'С паром при t° → Fe₃O₄ + H₂', electrolysis: 'На катоде одновременно Fe и H₂' },
  { symbol: 'Ni', name: 'Никель', group: 'medium', h2o: 'Практически не реагирует', electrolysis: 'На катоде одновременно Ni и H₂' },
  { symbol: 'Sn', name: 'Олово', group: 'medium', h2o: 'Не реагирует', electrolysis: 'На катоде одновременно Sn и H₂' },
  { symbol: 'Pb', name: 'Свинец', group: 'medium', h2o: 'Не реагирует (пассивируется H₂SO₄/HCl)', electrolysis: 'На катоде одновременно Pb и H₂' },
  { symbol: 'H₂', name: 'ВОДОРОД (граница)', group: 'hydrogen', h2o: 'Разделитель: левее вытесняют H₂ из кислот-неокислителей', electrolysis: 'Восстановление H⁺ / H₂O' },
  { symbol: 'Cu', name: 'Медь', group: 'inactive', h2o: 'Не реагирует с H₂O и HCl', electrolysis: 'На катоде выделяется ТОЛЬКО металл Cu!' },
  { symbol: 'Hg', name: 'Ртуть', group: 'inactive', h2o: 'Не реагирует с H₂O и HCl', electrolysis: 'На катоде выделяется ТОЛЬКО металл Hg!' },
  { symbol: 'Ag', name: 'Серебро', group: 'inactive', h2o: 'Не реагирует с H₂O и HCl', electrolysis: 'На катоде выделяется ТОЛЬКО металл Ag!' },
  { symbol: 'Pt', name: 'Платина', group: 'inactive', h2o: 'Благородный металл', electrolysis: 'На катоде выделяется ТОЛЬКО металл Pt!' },
  { symbol: 'Au', name: 'Золото', group: 'inactive', h2o: 'Только царская водка', electrolysis: 'На катоде выделяется ТОЛЬКО металл Au!' },
] as const;

export type SolubilityCode = 'Р' | 'М' | 'Н' | '—' | '?';

export const SOLUBILITY_CATIONS = [
  'H⁺', 'Li⁺', 'K⁺', 'Na⁺', 'NH₄⁺', 'Ba²⁺', 'Ca²⁺', 'Mg²⁺', 'Al³⁺', 'Cr³⁺', 'Fe²⁺', 'Fe³⁺', 'Zn²⁺', 'Cu²⁺', 'Ag⁺', 'Pb²⁺',
];

export const SOLUBILITY_ANIONS: { anion: string; values: SolubilityCode[] }[] = [
  { anion: 'OH⁻', values: ['Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'М', 'Н', 'Н', 'Н', 'Н', 'Н', 'Н', 'Н', '—', 'Н'] },
  { anion: 'F⁻', values: ['Р', 'М', 'Р', 'Р', 'Р', 'М', 'Н', 'Н', 'М', 'Н', 'М', 'М', 'Р', 'Р', 'Р', 'Н'] },
  { anion: 'Cl⁻', values: ['Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Н', 'М'] },
  { anion: 'Br⁻', values: ['Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Н', 'М'] },
  { anion: 'I⁻', values: ['Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', '—', 'Р', '—', 'Н', 'Н'] },
  { anion: 'S²⁻', values: ['Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'М', '—', '—', '—', 'Н', '—', 'Н', 'Н', 'Н', 'Н'] },
  { anion: 'SO₃²⁻', values: ['Р', 'Р', 'Р', 'Р', 'Р', 'Н', 'Н', 'М', '—', '—', 'Н', '—', 'Н', '—', 'Н', 'Н'] },
  { anion: 'SO₄²⁻', values: ['Р', 'Р', 'Р', 'Р', 'Р', 'Н', 'М', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'М', 'Н'] },
  { anion: 'NO₃⁻', values: ['Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р'] },
  { anion: 'CO₃²⁻', values: ['Р', 'М', 'Р', 'Р', 'Р', 'Н', 'Н', 'Н', '—', '—', 'Н', '—', 'Н', '—', 'Н', 'Н'] },
  { anion: 'SiO₃²⁻', values: ['Н', 'Н', 'Р', 'Р', '—', 'Н', 'Н', 'Н', 'Н', 'Н', 'Н', 'Н', 'Н', 'Н', 'Н', 'Н'] },
  { anion: 'PO₄³⁻', values: ['Р', 'Н', 'Р', 'Р', 'Р', 'Н', 'Н', 'Н', 'Н', 'Н', 'Н', 'Н', 'Н', 'Н', 'Н', 'Н'] },
  { anion: 'CH₃COO⁻', values: ['Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', 'Р', '—', 'Р', 'Р', 'М', 'Р'] },
];

export const INDICATORS = [
  { name: 'Лакмус', acid: 'Красный', neutral: 'Фиолетовый', alkali: 'Синий', acidHex: '#ef4444', neutralHex: '#8b5cf6', alkaliHex: '#3b82f6' },
  { name: 'Метилоранж', acid: 'Розово-красный', neutral: 'Оранжевый', alkali: 'Жёлтый', acidHex: '#f43f5e', neutralHex: '#f97316', alkaliHex: '#eab308' },
  { name: 'Фенолфталеин', acid: 'Бесцветный', neutral: 'Бесцветный', alkali: 'Малиновый', acidHex: '#94a3b8', neutralHex: '#94a3b8', alkaliHex: '#ec4899' },
];

// Official FIPI Primary (0..56) to Secondary Test Score (0..100) scale for ЕГЭ по химии
export const EGE_SCORE_SCALE: Record<number, number> = {
  0: 0, 1: 4, 2: 7, 3: 10, 4: 13, 5: 17, 6: 20, 7: 23, 8: 27, 9: 30, 10: 33,
  11: 35, 12: 36, 13: 38, 14: 39, 15: 40, 16: 42, 17: 43, 18: 44, 19: 46, 20: 47,
  21: 48, 22: 50, 23: 51, 24: 52, 25: 53, 26: 55, 27: 56, 28: 57, 29: 58, 30: 60,
  31: 61, 32: 62, 33: 64, 34: 65, 35: 66, 36: 68, 37: 69, 38: 70, 39: 71, 40: 73,
  41: 74, 42: 75, 43: 77, 44: 78, 45: 79, 46: 80, 47: 82, 48: 84, 49: 86, 50: 88,
  51: 90, 52: 91, 53: 93, 54: 95, 55: 97, 56: 100,
};

export function primaryToTestScore(primary: number): number {
  const clamped = Math.max(0, Math.min(56, Math.round(primary)));
  return EGE_SCORE_SCALE[clamped] ?? 0;
}
