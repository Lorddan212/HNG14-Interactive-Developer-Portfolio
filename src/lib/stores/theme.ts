import { writable } from 'svelte/store';

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'daniel-portfolio-theme';

function applyTheme(theme: Theme) {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.theme = theme;
}

function createThemeStore() {
  const { subscribe, set, update } = writable<Theme>('dark');

  return {
    subscribe,
    init() {
      if (typeof window === 'undefined') return;
      const stored = window.localStorage.getItem(STORAGE_KEY) as Theme | null;
      const theme = stored === 'dark' || stored === 'light' ? stored : 'dark';
      set(theme);
      applyTheme(theme);
    },
    set(theme: Theme) {
      set(theme);
      applyTheme(theme);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(STORAGE_KEY, theme);
      }
    },
    toggle() {
      update((current) => {
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(STORAGE_KEY, next);
        }
        return next;
      });
    }
  };
}

export const theme = createThemeStore();
