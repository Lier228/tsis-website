import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import en from './locales/en';
import kk from './locales/kk';
import ru from './locales/ru';
import type { Dict, Locale } from './types';

const dicts: Record<Locale, Dict> = { kk, ru, en };
export const locales: Locale[] = ['kk', 'ru', 'en'];
const STORAGE_KEY = 'portfolio-locale';

function initialLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && Object.prototype.hasOwnProperty.call(dicts, saved)) return saved as Locale;
  } catch {
    // localStorage unavailable — fall through to default
  }
  return 'en';
}

interface LocaleContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: Dict;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: 'en',
  setLocale: () => {},
  t: en,
});

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      // ignore storage failures
    }
  };

  useEffect(() => {
    const t = dicts[locale];
    document.documentElement.lang = locale;
    document.title = t.meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t.meta.description);
  }, [locale]);

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t: dicts[locale] }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}

export type { Dict, Locale };

