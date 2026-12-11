'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Atom,
  BookOpen,
  ClipboardCheck,
  Compass,
  FlaskConical,
  Lock,
  Menu,
  Table2,
  User,
  X,
} from 'lucide-react';

interface NavUser {
  id: string;
  profile: {
    displayName: string;
    username: string;
    avatarColor: string;
    targetScore: number;
  };
}

const NAV_ITEMS = [
  { href: '/roadmap', label: 'С базы до ЕГЭ', icon: Compass },
  { href: '/theory', label: 'Теория', icon: BookOpen },
  { href: '/fipi', label: 'Банк ФИПИ + Разбор', icon: ClipboardCheck },
  { href: '/animations', label: 'Анимации', icon: FlaskConical },
  { href: '/reference', label: 'Справочник', icon: Table2 },
];

export default function Navbar() {
  const pathname = usePathname();
  const [user, setUser] = useState<NavUser | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => r.json())
      .then((d) => {
        if (d.ok && d.user) setUser(d.user);
        else setUser(null);
      })
      .catch(() => {});
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-lab-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500 text-slate-950 shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition">
            <Atom className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-extrabold tracking-tight text-white leading-none">
              ChemEGE <span className="text-cyan-400">Academy</span>
            </div>
            <div className="text-[10px] font-medium text-slate-400 mt-0.5">
              Химия: База → 100 баллов ФИПИ
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white border border-transparent'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/cabinet"
            className={`inline-flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-semibold border transition ${
              pathname === '/cabinet'
                ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300'
                : 'bg-lab-800/90 border-slate-700 text-slate-200 hover:border-cyan-500/50'
            }`}
          >
            {user ? (
              <>
                <span
                  className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-slate-950"
                  style={{ backgroundColor: user.profile.avatarColor || '#06b6d4' }}
                >
                  {user.profile.displayName.slice(0, 1).toUpperCase()}
                </span>
                <span className="hidden sm:inline max-w-[110px] truncate">{user.profile.displayName}</span>
                <Lock className="h-3 w-3 text-emerald-400" />
              </>
            ) : (
              <>
                <User className="h-3.5 w-3.5 text-cyan-400" />
                <span>Личный кабинет</span>
              </>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden rounded-lg border border-slate-700 bg-slate-800/80 p-2 text-slate-300"
            aria-label="Меню"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-lab-900 px-4 py-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${
                  active ? 'bg-cyan-500/15 text-cyan-300' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
