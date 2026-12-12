import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Lang, Localized } from '@/types';
import { dict, type DictKey } from './dict';

type Ctx = {
  lang: Lang;
  dir: 'rtl' | 'ltr';
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  t: (key: DictKey, vars?: Record<string, string | number>) => string;
  L: (value: Localized) => string;
};

const LangContext = createContext<Ctx | null>(null);

const read = (): Lang => {
  try {
    const v = localStorage.getItem('heroes-lang');
    return v === 'en' ? 'en' : 'ar';
  } catch {
    return 'ar';
  }
};

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(read);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('heroes-lang', lang); } catch { /* private mode */ }
    document.title = lang === 'ar'
      ? 'HEROES — عالم جديد للأكل والتجارب'
      : 'HEROES — A New Universe of Food & Experiences';
  }, [lang]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const toggleLang = useCallback(() => setLangState(p => (p === 'ar' ? 'en' : 'ar')), []);

  const t = useCallback((key: DictKey, vars?: Record<string, string | number>) => {
    const entry = dict[key];
    let out = entry ? entry[lang] : key;
    if (vars) for (const k of Object.keys(vars)) out = out.split(`{${k}}`).join(String(vars[k]));
    return out;
  }, [lang]);

  const L = useCallback((value: Localized) => (value ? value[lang] : ''), [lang]);

  const value = useMemo<Ctx>(() => ({ lang, dir: lang === 'ar' ? 'rtl' : 'ltr', setLang, toggleLang, t, L }), [lang, setLang, toggleLang, t, L]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}
