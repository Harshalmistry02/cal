'use client';

import * as React from 'react';
import { Moon, Sun } from 'lucide-react';

import { Button } from '@/components/ui/button';

export const THEME_STORAGE_KEY = 'educare-theme';

type Theme = 'light' | 'dark';

function getSystemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function ThemeToggle() {
  const [theme, setTheme] = React.useState<Theme>('light');
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    const initial: Theme =
      stored === 'light' || stored === 'dark'
        ? stored
        : document.documentElement.dataset.theme === 'dark'
          ? 'dark'
          : getSystemTheme();

    setTheme(initial);
    setMounted(true);

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      if (!window.localStorage.getItem(THEME_STORAGE_KEY)) {
        setTheme(media.matches ? 'dark' : 'light');
      }
    };

    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  const toggleTheme = () => {
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';

    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  };

  const isDark = mounted && theme === 'dark';
  const label = mounted
    ? isDark
      ? 'Switch to light theme'
      : 'Switch to dark theme'
    : 'Toggle color theme';

  return (
    <Button
      type='button'
      variant='ghost'
      size='icon'
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
    >
      <span className='relative block h-4 w-4' aria-hidden='true'>
        <Sun
          className={`absolute inset-0 h-4 w-4 transition-[opacity,transform] duration-200 ${
            isDark ? 'rotate-90 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100'
          }`}
        />
        <Moon
          className={`absolute inset-0 h-4 w-4 transition-[opacity,transform] duration-200 ${
            isDark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-75 opacity-0'
          }`}
        />
      </span>
    </Button>
  );
}
