/** localStorage access that never throws (private mode, blocked storage). */
export const storage = {
  get(key: string): string | null {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string): void {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      /* storage unavailable: preference simply isn't persisted */
    }
  },
};

export const STORAGE_KEYS = { lang: 'yl-lang', theme: 'yl-theme' } as const;
