import type { MutableRefObject } from 'react';

export function themeToggle(ref: MutableRefObject<HTMLHtmlElement>) {
  const themeMode = ref.current.classList.contains('dark') ? ref.current : null;
  
  if (themeMode) {
    ref.current.classList.remove('dark');
    return 'light';
  } else {
    ref.current.classList.add('dark');
    return 'dark';
  }
}
