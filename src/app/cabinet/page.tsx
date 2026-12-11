'use client';

import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Database,
  FileText,
  KeyRound,
  Lock,
  LogOut,
  Plus,
  ShieldCheck,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { THEORY_MODULES } from '@/data/theory';
import { ROADMAP_STAGES } from '@/data/roadmap';

interface CabinetData {
  user: {
    id: string;
    profile: {
      username: string;
      email: string;
      displayName: string;
      grade: string;
      targetScore: number;
      examDate: string;
      avatarColor: string;
      createdAt: string;
    };
  };
  progress: { topicId: string; completed: boolean; updatedAt: string }[];
  submissions: {
    id: string;
    taskId: string;
    fipiLine: number;
    era: string;
    userAnswer: string;
    isCorrect: boolean;
    earnedPoints: number;
    maxPoints: number;
    createdAt: string;
  }[];
  roadmap: {
    diagnosticScore?: number;
    recommendedStageId?: string;
    completedMilestones: string[];
    weeklyHours?: number;
  };
  notes: { id: string; title: string; content: string; tag: string; createdAt: string }[];
  encryptionAudit: {
    algorithm: string;
    postgresTablePreview: Record<string, string>;
  };
}

export default function CabinetPage() {
  const [loading, setLoading] = useState(true);
  const [cabinet, setCabinet] = useState<CabinetData | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('register');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Auth forms
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [grade, setGrade] = useState('11 класс');
  const [targetScore, setTargetScore] = useState(90);
  const [loginInput, setLoginInput] = useState('');

  // Cabinet tabs
  const [tab, setTab] = useState<'overview' | 'notes' | 'audit'>('overview');

  // New note form
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [noteTag, setNoteTag] = useState('ОВР и реакции');

  // Profile edit
  const [editName, setEditName] = useState('');
  const [editTarget, setEditTarget] = useState(90);
  const [profileSaved, setProfileSaved] = useState(false);

  const loadCabinet = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/cabinet');
      if (res.ok) {
        const d = await res.json();
        setCabinet(d);
        setEditName(d.user.profile.displayName);
        setEditTarget(d.user.profile.targetScore);
      } else {
        setCabinet(null);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCabinet();
  }, []);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password, displayName, grade, targetScore }),
      });
      const d = await res.json();
      if (!res.ok) {
        setError(d.error || 'Ошибка регистрации');
      } else {
        await loadCabinet();
      }
    } finally {
      setBusy(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ login: loginInput, password }),
      });
      const d = await res.json();
      if (!res.ok) {
        setError(d.error || 'Неверный логин или пароль');
      } else {
        await loadCabinet();
      }
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setCabinet(null);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/cabinet', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ displayName: editName, targetScore: editTarget }),
    });
    if (res.ok) {
      setProfileSaved(true);
      await loadCabinet();
      setTimeout(() => setProfileSaved(false), 2500);
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteContent.trim()) return;
    const res = await fetch('/api/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: noteTitle, content: noteContent, tag: noteTag }),
    });
    if (res.ok) {
      setNoteTitle('');
      setNoteContent('');
      await loadCabinet();
    }
  };

  const handleDeleteNote = async (id: string) => {
    await fetch(`/api/notes?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    await loadCabinet();
  };

  if (loading) {
    return <div className="p-10 text-center text-slate-400">Расшифровка защищённой сессии...</div>;
  }

  // ======================== AUTH VIEW (ZERO-PLAINTEXT REGISTRATION / LOGIN) ========================
  if (!cabinet) {
    return (
      <div className="mx-auto max-w-4xl grid gap-6 lg:grid-cols-12 items-start">
        {/* Left: Encryption Architecture Explanation */}
        <div className="lg:col-span-5 rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950/35 via-lab-900 to-lab-950 p-6 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
            <ShieldCheck className="h-4 w-4" />
            <span>Zero-Plaintext PostgreSQL</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white">
            Зашифрованный личный кабинет
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Ваша база данных спроектирована по принципу нулевого открытого текста: даже если кто-то получит прямой
            доступ к таблицам PostgreSQL, он увидит только криптографический шифртекст и слепые HMAC-индексы.
          </p>
          <ul className="space-y-2 text-xs text-slate-200">
            <li className="flex items-start gap-2">
              <Lock className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <span><strong>AES-256-GCM + AAD:</strong> имя, email, логин, ответы ФИПИ, заметки и дорожная карта шифруются с уникальным 96-битным IV и привязкой к UUID пользователя.</span>
            </li>
            <li className="flex items-start gap-2">
              <KeyRound className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
              <span><strong>HMAC-SHA256 Blind Index:</strong> поиск при входе работает за O(1) по слепому хэшу без хранения логина и email в открытом виде.</span>
            </li>
            <li className="flex items-start gap-2">
              <Database className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <span><strong>scrypt + pgcrypto:</strong> пароли хэшируются с уникальной солью и проверяются через timingSafeEqual.</span>
            </li>
          </ul>
        </div>

        {/* Right: Auth Card */}
        <div className="lg:col-span-7 rounded-3xl border border-slate-800 bg-lab-900/90 p-6 space-y-5">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setAuthMode('register');
                setError(null);
              }}
              className={`flex-1 rounded-xl py-2.5 text-sm font-bold border transition ${
                authMode === 'register'
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                  : 'bg-slate-800 text-slate-300 border-slate-700'
              }`}
            >
              Регистрация
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode('login');
                setError(null);
              }}
              className={`flex-1 rounded-xl py-2.5 text-sm font-bold border transition ${
                authMode === 'login'
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                  : 'bg-slate-800 text-slate-300 border-slate-700'
              }`}
            >
              Вход
            </button>
          </div>

          {error && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-950/40 px-4 py-2.5 text-xs font-semibold text-rose-200">
              ⚠️ {error}
            </div>
          )}

          {authMode === 'register' ? (
            <form onSubmit={handleRegister} className="space-y-3.5">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Логин *</label>
                  <input
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="chemist_2026"
                    className="w-full rounded-xl border border-slate-700 bg-lab-950 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Имя в кабинете</label>
                  <input
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Дмитрий Менделеев"
                    className="w-full rounded-xl border border-slate-700 bg-lab-950 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Email *</label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@example.com"
                  className="w-full rounded-xl border border-slate-700 bg-lab-950 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Пароль (от 8 символов) *</label>
                <input
                  required
                  type="password"
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-700 bg-lab-950 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Класс / уровень</label>
                  <select
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-lab-950 px-3.5 py-2.5 text-sm text-white"
                  >
                    <option>8 класс (База)</option>
                    <option>9 класс (ОГЭ / База)</option>
                    <option>10 класс (Органика)</option>
                    <option>11 класс (ЕГЭ)</option>
                    <option>Выпускник прошлых лет</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    Цель на ЕГЭ: {targetScore} баллов
                  </label>
                  <input
                    type="range"
                    min={50}
                    max={100}
                    value={targetScore}
                    onChange={(e) => setTargetScore(Number(e.target.value))}
                    className="w-full mt-2 accent-emerald-400"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 py-3 text-sm font-bold text-slate-950 hover:opacity-95 transition disabled:opacity-50"
              >
                {busy ? 'Шифрование и создание аккаунта...' : 'Создать зашифрованный аккаунт'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Логин или Email</label>
                <input
                  required
                  value={loginInput}
                  onChange={(e) => setLoginInput(e.target.value)}
                  placeholder="chemist_2026"
                  className="w-full rounded-xl border border-slate-700 bg-lab-950 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Пароль</label>
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-700 bg-lab-950 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 py-3 text-sm font-bold text-slate-950 hover:opacity-95 transition"
              >
                {busy ? 'Проверка слепого индекса и scrypt...' : 'Войти в личный кабинет'}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  // ======================== AUTHENTICATED CABINET DASHBOARD ========================
  const completedTopics = cabinet.progress.filter((p) => p.completed).length;
  const totalMilestones = ROADMAP_STAGES.reduce((a, s) => a + s.milestones.length, 0);
  const correctSubs = cabinet.submissions.filter((s) => s.isCorrect).length;

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="rounded-3xl border border-slate-800 bg-lab-900/90 p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div
            className="flex h-14 w-14 items-center justify-center rounded-2xl text-xl font-extrabold text-slate-950 shadow-lg"
            style={{ backgroundColor: cabinet.user.profile.avatarColor || '#06b6d4' }}
          >
            {cabinet.user.profile.displayName.slice(0, 1).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold text-white">
                {cabinet.user.profile.displayName}
              </h1>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                <Lock className="h-3 w-3" /> Зашифрован
              </span>
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              @{cabinet.user.profile.username} • {cabinet.user.profile.grade} • Цель ЕГЭ:{' '}
              <strong className="text-cyan-300">{cabinet.user.profile.targetScore} баллов</strong>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-rose-500/50 hover:text-rose-300 transition"
        >
          <LogOut className="h-4 w-4" />
          Выйти
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'overview', label: 'Прогресс и история ФИПИ', icon: UserCheck },
          { id: 'notes', label: `Зашифрованный конспект (${cabinet.notes.length})`, icon: FileText },
          { id: 'audit', label: '🔒 Инспектор шифрования PostgreSQL', icon: ShieldCheck },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as 'overview' | 'notes' | 'audit')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold border transition ${
                tab === t.id
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-cyan-500/40'
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW */}
      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border border-slate-800 bg-lab-900/80 p-4">
              <div className="text-xs text-slate-400">Изучено тем теории</div>
              <div className="mt-1 text-2xl font-extrabold text-cyan-300">
                {completedTopics} / {THEORY_MODULES.length}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-lab-900/80 p-4">
              <div className="text-xs text-slate-400">Дорожная карта (База→ЕГЭ)</div>
              <div className="mt-1 text-2xl font-extrabold text-emerald-400">
                {cabinet.roadmap.completedMilestones.length} / {totalMilestones}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-lab-900/80 p-4">
              <div className="text-xs text-slate-400">Решено заданий ФИПИ</div>
              <div className="mt-1 text-2xl font-extrabold text-white">
                {cabinet.submissions.length}{' '}
                <span className="text-xs text-emerald-400">({correctSubs} верно)</span>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-lab-900/80 p-4">
              <div className="text-xs text-slate-400">Цель ЕГЭ / Диагностика</div>
              <div className="mt-1 text-2xl font-extrabold text-amber-400">
                {cabinet.user.profile.targetScore} б.
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Profile Settings */}
            <form
              onSubmit={handleSaveProfile}
              className="lg:col-span-5 rounded-3xl border border-slate-800 bg-lab-900/85 p-5 space-y-4"
            >
              <h2 className="text-base font-bold text-white">Настройки профиля (шифруются при сохранении)</h2>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Отображаемое имя</label>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-lab-950 px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  Целевой балл ЕГЭ: {editTarget}
                </label>
                <input
                  type="range"
                  min={50}
                  max={100}
                  value={editTarget}
                  onChange={(e) => setEditTarget(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-cyan-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-400"
              >
                Сохранить изменения
              </button>
              {profileSaved && (
                <div className="text-xs text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Перешифровано с новым IV и сохранено в PostgreSQL!
                </div>
              )}
            </form>

            {/* Recent FIPI Submissions */}
            <div className="lg:col-span-7 rounded-3xl border border-slate-800 bg-lab-900/85 p-5 space-y-3">
              <h2 className="text-base font-bold text-white">История решений банка ФИПИ</h2>
              {cabinet.submissions.length === 0 ? (
                <p className="text-xs text-slate-400">
                  Вы ещё не отправляли ответы в банке ФИПИ. Решите первое задание — история появится здесь в зашифрованном виде!
                </p>
              ) : (
                <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                  {cabinet.submissions.map((sub) => (
                    <div
                      key={sub.id}
                      className="rounded-xl border border-slate-800 bg-lab-950 px-3.5 py-2.5 flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-mono font-bold text-cyan-300">Линия №{sub.fipiLine}</span>
                        <span className="text-slate-400 mx-2">•</span>
                        <span className="text-slate-300">Ответ: <strong className="font-mono">{sub.userAnswer.slice(0, 32)}</strong></span>
                      </div>
                      <span className={sub.isCorrect ? 'text-emerald-400 font-bold' : 'text-amber-300 font-bold'}>
                        {sub.earnedPoints}/{sub.maxPoints} б.
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ENCRYPTED NOTES */}
      {tab === 'notes' && (
        <div className="grid gap-6 lg:grid-cols-12 items-start">
          <form
            onSubmit={handleAddNote}
            className="lg:col-span-5 rounded-3xl border border-slate-800 bg-lab-900/90 p-5 space-y-3.5"
          >
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Plus className="h-4 w-4 text-cyan-400" />
              Новая зашифрованная заметка / реакция
            </h2>
            <input
              required
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              placeholder="Заголовок (например, Среды KMnO₄)"
              className="w-full rounded-xl border border-slate-700 bg-lab-950 px-3.5 py-2 text-sm text-white"
            />
            <input
              value={noteTag}
              onChange={(e) => setNoteTag(e.target.value)}
              placeholder="Тег"
              className="w-full rounded-xl border border-slate-700 bg-lab-950 px-3.5 py-2 text-xs text-slate-200"
            />
            <textarea
              required
              rows={4}
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              placeholder="Ваши личные записи, шпаргалки, сложные уравнения..."
              className="w-full rounded-xl border border-slate-700 bg-lab-950 px-3.5 py-2 text-sm text-white"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-emerald-500 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400"
            >
              Зашифровать (AES-256-GCM) и сохранить
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {cabinet.notes.length === 0 ? (
              <div className="rounded-2xl border border-slate-800 bg-lab-900/70 p-6 text-xs text-slate-400">
                Заметок пока нет. Добавьте первую — она сохранится в PostgreSQL исключительно в виде шифртекста `enc:v1:...`.
              </div>
            ) : (
              cabinet.notes.map((n) => (
                <div
                  key={n.id}
                  className="rounded-2xl border border-slate-800 bg-lab-900/85 p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white">{n.title}</span>
                      <span className="rounded bg-cyan-500/15 px-2 py-0.5 text-[10px] font-semibold text-cyan-300">
                        {n.tag}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteNote(n.id)}
                      className="text-slate-500 hover:text-rose-400"
                      title="Удалить заметку"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 whitespace-pre-wrap">{n.content}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 3: LIVE POSTGRESQL ENCRYPTION INSPECTOR */}
      {tab === 'audit' && (
        <div className="rounded-3xl border border-emerald-500/40 bg-lab-900/95 p-6 space-y-5">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
              <ShieldCheck className="h-4 w-4" />
              <span>Живой аудит базы данных PostgreSQL</span>
            </div>
            <h2 className="text-xl font-extrabold text-white mt-1">
              Что именно лежит в таблицах PostgreSQL прямо сейчас
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Алгоритм: <span className="font-mono text-cyan-300">{cabinet.encryptionAudit.algorithm}</span>.
              Ни ваш логин, ни email, ни имя, ни ответы ФИПИ, ни заметки НЕ хранятся в открытом виде!
            </p>
          </div>

          <div className="grid gap-3">
            {Object.entries(cabinet.encryptionAudit.postgresTablePreview).map(([col, val]) => (
              <div
                key={col}
                className="rounded-xl border border-slate-800 bg-lab-950 p-3.5 space-y-1"
              >
                <div className="text-[11px] font-mono font-bold text-emerald-400">{col}</div>
                <div className="text-xs font-mono text-slate-300 break-all">{val}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
