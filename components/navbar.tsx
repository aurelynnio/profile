'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import ThemeToggle from './theme-toggle';
import { useUiStore, useTranslation } from '@/stores/ui-store';

const navItems = [
  { path: '/', labelKey: 'nav.home' },
  { path: '/works', labelKey: 'nav.works' },
  { path: '/experiments', labelKey: 'nav.experiments' },
  { path: '/writing', labelKey: 'nav.writing' },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const t = useTranslation();
  const language = useUiStore((s) => s.language);
  const toggleLanguage = useUiStore((s) => s.toggleLanguage);

  const isPathActive = (path: string) =>
    path === '/' ? pathname === '/' : pathname.startsWith(path);

  return (
    <div className="fixed top-5 w-full z-50 flex justify-center pointer-events-none px-4">
      <nav
        className="pointer-events-auto flex items-center gap-0.5 p-1 rounded-full bg-[#f0e7db]/25 dark:bg-[#191715]/85 backdrop-blur-md border border-white/20 dark:border-[#2e2a25] ring-1 ring-black/5 dark:ring-white/[0.03] dark:shadow-[0_8px_30px_rgba(0,0,0,0.45)] transition-colors duration-500 max-w-full overflow-hidden"
        style={{ transform: 'translateZ(0)', contain: 'layout style' }}
      >
        <div className="flex items-center">
          {navItems.map((item) => {
            const isActive = isPathActive(item.path);
            return (
              <Link
                key={item.path}
                href={item.path}
                className={clsx(
                  'relative px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-300 whitespace-nowrap',
                  isActive
                    ? 'text-cinnabar dark:text-[#df7265] font-serif font-bold'
                    : 'text-stone-500 dark:text-[#a89f93] hover:text-ink dark:hover:text-[#f2ece4] font-serif',
                )}
              >
                {t(item.labelKey)}
                {isActive && (
                  <motion.div
                    layoutId="navbar-bg"
                    className="absolute inset-0 bg-stone-100 dark:bg-[#26231f] rounded-full border border-stone-200 dark:border-[#38332d] z-[-1]"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        <div className="w-px h-4 bg-stone-300 dark:bg-[#2e2a25] mx-1 shrink-0" />

        <div className="flex items-center gap-1 pr-0.5 shrink-0">
          <button
            onClick={toggleLanguage}
            className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full text-stone-500 dark:text-[#a89f93] hover:bg-stone-200/50 dark:hover:bg-[#26231f] dark:hover:text-[#f2ece4] transition-colors"
            aria-label="Switch Language"
          >
            <span className="font-serif font-bold text-xs pt-0.5">
              {language === 'en' ? 'EN' : '中'}
            </span>
          </button>

          <ThemeToggle />
        </div>
      </nav>
    </div>
  );
}
