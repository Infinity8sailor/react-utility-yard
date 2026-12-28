import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { safeStorage } from '../utils/storage';

export type Theme = 'dark' | 'light' | 'system';

export interface ThemeContextValue {
  /** The active resolved theme ('dark' or 'light') */
  theme: 'dark' | 'light';
  /** The raw setting including 'system' */
  themeSetting: Theme;
  /** Switch theme */
  setTheme: (theme: Theme) => void;
  /** Toggle between dark/light */
  toggleTheme: () => void;
  /** Override the accent color at runtime */
  setAccentColor: (color: string) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function isValidTheme(value: string | null): value is Theme {
  return value === 'dark' || value === 'light' || value === 'system';
}

function getSystemTheme(): 'dark' | 'light' {
  if (typeof window === 'undefined') return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function resolveTheme(setting: Theme): 'dark' | 'light' {
  if (setting === 'system') return getSystemTheme();
  return setting;
}

function applyThemeToDom(resolved: 'dark' | 'light'): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.setAttribute('data-theme', resolved);
  root.classList.toggle('dark', resolved === 'dark');
}

function applyAccentToDom(color: string): void {
  if (typeof document === 'undefined') return;
  const rootStyle = document.documentElement.style;
  rootStyle.setProperty('--ruy-accent', color);
  rootStyle.setProperty('--ruy-accent-hover', `color-mix(in srgb, ${color} 85%, white)`);
  rootStyle.setProperty('--ruy-accent-muted', `color-mix(in srgb, ${color} 15%, transparent)`);
}

function clearAccentFromDom(): void {
  if (typeof document === 'undefined') return;
  const rootStyle = document.documentElement.style;
  rootStyle.removeProperty('--ruy-accent');
  rootStyle.removeProperty('--ruy-accent-hover');
  rootStyle.removeProperty('--ruy-accent-muted');
}

export interface ThemeProviderProps {
  /** Initial theme setting. Defaults to 'dark'. */
  defaultTheme?: Theme;
  /** Optional localStorage key for persisting theme choice. Defaults to 'ruy-theme'. Pass null to disable persistence. */
  storageKey?: string | null;
  /** Accent color CSS value (e.g. '#6366f1' or 'hsl(239, 84%, 67%)'). */
  accentColor?: string;
  /** Children rendered inside the theme provider. */
  children: React.ReactNode;
}

export function ThemeProvider({
  defaultTheme = 'dark',
  storageKey = 'ruy-theme',
  accentColor,
  children,
}: ThemeProviderProps) {
  const [themeSetting, setThemeSetting] = useState<Theme>(() => {
    if (storageKey) {
      const stored = safeStorage.get(storageKey);
      if (isValidTheme(stored)) return stored;
    }
    return defaultTheme;
  });
  const [resolvedTheme, setResolvedTheme] = useState<'dark' | 'light'>(() =>
    resolveTheme(themeSetting),
  );

  // Sync with defaultTheme prop changes when persistence is disabled or unset
  useEffect(() => {
    if (storageKey && isValidTheme(safeStorage.get(storageKey))) return;
    setThemeSetting(defaultTheme);
  }, [defaultTheme, storageKey]);

  // Resolve theme and sync DOM attributes + Tailwind .dark class
  useEffect(() => {
    const resolved = resolveTheme(themeSetting);
    setResolvedTheme(resolved);
    applyThemeToDom(resolved);
    if (storageKey) {
      safeStorage.set(storageKey, themeSetting);
    }
  }, [themeSetting, storageKey]);

  // Listen for system theme changes when in 'system' mode
  useEffect(() => {
    if (themeSetting !== 'system' || typeof window === 'undefined') return;

    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => {
      const resolved = resolveTheme('system');
      setResolvedTheme(resolved);
      applyThemeToDom(resolved);
    };

    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [themeSetting]);

  // Apply accent color override and derived hover/muted tokens
  useEffect(() => {
    if (!accentColor) return;
    applyAccentToDom(accentColor);
    return () => {
      clearAccentFromDom();
    };
  }, [accentColor]);

  const setTheme = useCallback((theme: Theme) => {
    setThemeSetting(theme);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeSetting((prev) => {
      const current = resolveTheme(prev);
      return current === 'dark' ? 'light' : 'dark';
    });
  }, []);

  const setAccentColor = useCallback((color: string) => {
    applyAccentToDom(color);
  }, []);

  const value: ThemeContextValue = {
    theme: resolvedTheme,
    themeSetting,
    setTheme,
    toggleTheme,
    setAccentColor,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a <ThemeProvider>');
  }
  return ctx;
}
