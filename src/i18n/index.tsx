import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { STORAGE_KEYS, storage } from '@/lib/storage';
import { de } from './de';
import { en } from './en';
import { DEFAULT_LANG, LANGUAGES, type Lang, type Localized } from './types';

// eslint-disable-next-line react-refresh/only-export-components
export const dictionaries = { de, en } as const;

interface I18nValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (typeof dictionaries)[Lang];
  /** Pick the current language from a localized value. */
  l: <T>(value: Localized<T>) => T;
}

const I18nContext = createContext<I18nValue | null>(null);

const isLang = (value: string | null): value is Lang => LANGUAGES.includes(value as Lang);

function initialLang(): Lang {
  const stored = storage.get(STORAGE_KEYS.lang);
  return isLang(stored) ? stored : DEFAULT_LANG;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    storage.set(STORAGE_KEYS.lang, next);
    setLangState(next);
  }, []);

  const value = useMemo<I18nValue>(
    () => ({ lang, setLang, t: dictionaries[lang], l: (v) => v[lang] }),
    [lang, setLang],
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error('useI18n must be used inside I18nProvider');
  return value;
}
