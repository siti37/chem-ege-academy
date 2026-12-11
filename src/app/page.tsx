import Link from 'next/link';
import {
  ArrowRight,
  Atom,
  BookOpen,
  ClipboardCheck,
  Compass,
  FlaskConical,
  ShieldCheck,
  Sparkles,
  Table2,
} from 'lucide-react';
import { THEORY_MODULES } from '@/data/theory';
import { FIPI_TASKS } from '@/data/fipi-tasks';
import { CHEM_ANIMATIONS } from '@/components/animations/catalog';
import ChemAnimationPlayer from '@/components/animations/ChemAnimationPlayer';

export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-lab-900 via-lab-950 to-slate-950 p-6 sm:p-10 shadow-2xl">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-300 mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Линия учебников В. В. Еремина (8–11 кл., МГУ) • Все 34 линии ФИПИ (2009–2026)</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Химия с полного нуля до{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
              100 баллов ЕГЭ
            </span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            Учите теорию с наглядными <strong className="text-white">живыми анимациями химических процессов</strong>,
            решайте задания <strong className="text-white">ФИПИ всех лет ЕГЭ (№1–№34)</strong> с умным пошаговым
            наставником-разборщиком и идите по персональной программе с базы до экзамена. Все данные вашего личного
            кабинета в PostgreSQL полностью зашифрованы (AES-256-GCM).
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/roadmap"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 hover:opacity-95 transition"
            >
              <Compass className="h-4 w-4" />
              Начать с базы до ЕГЭ
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/fipi"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-lab-800/90 px-5 py-3 text-sm font-semibold text-white hover:border-cyan-500/50 transition"
            >
              <ClipboardCheck className="h-4 w-4 text-cyan-400" />
              Банк ФИПИ + Разборщик
            </Link>
            <Link
              href="/animations"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-lab-800/90 px-5 py-3 text-sm font-semibold text-white hover:border-emerald-500/50 transition"
            >
              <FlaskConical className="h-4 w-4 text-emerald-400" />
              Лаборатория анимаций
            </Link>
          </div>
        </div>

        {/* Live Platform Stats */}
        <div className="relative z-10 mt-9 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { value: `${THEORY_MODULES.length} модулей`, label: 'Теория: 8 кл. → ЕГЭ 100' },
            { value: `34 линии (${FIPI_TASKS.length} заданий)`, label: 'Архив ФИПИ 2009–2026' },
            { value: `${CHEM_ANIMATIONS.length} симуляций`, label: 'Полные анимации 60fps' },
            { value: 'AES-256-GCM', label: 'Зашифрованная БД PostgreSQL' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-800 bg-lab-900/70 p-4"
            >
              <div className="text-lg sm:text-xl font-extrabold text-white">{stat.value}</div>
              <div className="text-xs text-slate-400 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Cards Grid */}
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[
          {
            href: '/roadmap',
            icon: Compass,
            accent: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
            title: 'Программа: от Базы (0) до ЕГЭ',
            desc: 'Входная диагностика из 12 вопросов определит ваш уровень и построит пошаговый маршрут по учебникам Еремина (8→9→10→11→ЕГЭ).',
          },
          {
            href: '/theory',
            icon: BookOpen,
            accent: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30',
            title: 'Теория с ловушками ФИПИ',
            desc: 'Общая, неорганическая, органическая химия и задачи №26–34: таблицы, уравнения, встроенные анимации и мини-тесты в каждой главе.',
          },
          {
            href: '/fipi',
            icon: ClipboardCheck,
            accent: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
            title: 'Банк ФИПИ 2009–2026 + Разбор',
            desc: 'Все 34 линии КИМ ЕГЭ, исторический архив (A/B/C → 35 → 34 задания), режим пробника и пошаговый наставник-разборщик.',
          },
          {
            href: '/animations',
            icon: FlaskConical,
            accent: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
            title: '10 живых анимаций процессов',
            desc: 'Орбитали и проскок e⁻, химсвязи, диссоциация, РИО, поршень Ле Шателье, катализ, хамелеон KMnO₄, электролиз, гидролиз, Марковников.',
          },
          {
            href: '/reference',
            icon: Table2,
            accent: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
            title: 'Интерактивный справочник ЕГЭ',
            desc: 'Таблица Менделеева с подсказками по элементам, таблица растворимости ФИПИ, ряд активности металлов и конвертер баллов 0–56 → 0–100.',
          },
          {
            href: '/cabinet',
            icon: ShieldCheck,
            accent: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
            title: 'Зашифрованный кабинет (PostgreSQL)',
            desc: 'Zero-Plaintext БД: логин и email через HMAC-SHA256 blind-индексы, профиль, ответы и заметки зашифрованы AES-256-GCM + AAD.',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.href}
              href={card.href}
              className="group rounded-2xl border border-slate-800 bg-lab-900/75 p-5 hover:border-cyan-500/40 hover:bg-lab-800/70 transition flex flex-col justify-between"
            >
              <div>
                <div className={`inline-flex rounded-xl border p-2.5 ${card.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-base font-bold text-white group-hover:text-cyan-300 transition">
                  {card.title}
                </h2>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{card.desc}</p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-cyan-400">
                Открыть раздел <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition" />
              </div>
            </Link>
          );
        })}
      </section>

      {/* Live Embedded Interactive Chemistry Process Preview */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
              <Atom className="h-3.5 w-3.5" />
              <span>Попробуйте прямо сейчас</span>
            </div>
            <h2 className="text-2xl font-extrabold text-white mt-1">
              Интерактивная симуляция: Принцип Ле Шателье (Линия №22 ФИПИ)
            </h2>
          </div>
          <Link
            href="/animations"
            className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1"
          >
            Все 10 анимаций химических процессов <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <ChemAnimationPlayer animationId="le-chatelier" />
      </section>
    </div>
  );
}
