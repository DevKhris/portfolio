import type { MutableRefObject } from 'react';
export type ThemeMode = 'light' | 'dark';

export function themeToggle(current: ThemeMode): ThemeMode {
  return current === 'light' ? 'dark' : 'light';
}

export function applyTheme(themeMode: ThemeMode): void {
  document.documentElement.classList.toggle('dark', themeMode === 'dark');
}