import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'ChemEGE Academy — Химия с базы до 100 баллов ЕГЭ + Банк ФИПИ',
  description:
    'Интерактивная платформа подготовки к ЕГЭ по химии от базы (8–9 класс) до 100 баллов: учебная линия Еремина, банк ФИПИ всех лет (линии №1–34), пошаговый наставник-разборщик, 10 анимаций химических процессов и зашифрованный личный кабинет на PostgreSQL.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="min-h-screen bg-lab-950 text-slate-100 antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">{children}</main>
        <footer className="mt-16 border-t border-slate-800/80 bg-lab-900/50 py-8 text-center text-xs text-slate-400">
          <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
            <div>
              ChemEGE Academy • Программа по линии учебников В. В. Еремина (8–11 кл., ЕГЭ МГУ) и спецификации ФИПИ (№1–34)
            </div>
            <div className="text-emerald-400/90 font-mono">
              PostgreSQL Zero-Plaintext: AES-256-GCM + HKDF + HMAC-SHA256 Blind Index
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
