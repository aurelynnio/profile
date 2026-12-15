'use client';

import { useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useUiStore } from '@/stores/ui-store';

export default function ThemeToggle() {
  const theme = useUiStore((s) => s.theme);
  const toggleTheme = useUiStore((s) => s.toggleTheme);
  // Keep server output stable, then enable the persisted client theme after hydration.
  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );

  return (
    <button
      onClick={toggleTheme}
      className="relative p-1.5 rounded-full text-stone-500 dark:text-stone-300 hover:bg-stone-200/50 dark:hover:bg-stone-700/50 transition-colors"
      aria-label="Toggle theme"
    >
      {mounted ? (
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={theme}
            initial={{ y: -20, opacity: 0, rotate: -90 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: 20, opacity: 0, rotate: 90 }}
            transition={{ duration: 0.2 }}
          >
            {theme === 'light' ? (
              <Sun size={16} className="text-orange-400" />
            ) : (
              <Moon size={16} className="text-indigo-300" />
            )}
          </motion.div>
        </AnimatePresence>
      ) : (
        <Sun size={16} />
      )}
    </button>
  );
}
