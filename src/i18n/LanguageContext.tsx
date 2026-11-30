import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { LANGUAGES, type Lang } from '../data/types';
import { dictionaries, type Dictionary } from '../data/translations';

const STORAGE_KEY = 'nex4tech-lang';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** UI dictionary for the active language. */
  t: Dictionary;
  /** Pick the active-language value from a Localized content object. */
  l: <T extends string | string[]>(value: Record<Lang, T>) => T;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

const readStoredLang = (): Lang => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && (LANGUAGES as readonly string[]).includes(stored)) return stored as Lang;
  } catch {
    /* storage unavailable (private mode) — fall back to default */
  }
  return 'en';
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readStoredLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'km' ? 'km' : 'en';
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      t: dictionaries[lang],
      l: (v) => v[lang],
    }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
