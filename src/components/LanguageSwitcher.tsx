import { Globe } from 'lucide-react';
import { LANGUAGES } from '../data/types';
import { dictionaries } from '../data/translations';
import { useLanguage } from '../hooks/useLanguage';

export function LanguageSwitcher({ dark = false }: { dark?: boolean }) {
  const { lang, setLang, t } = useLanguage();
  return (
    <div
      role="group"
      aria-label={t.a11y.language}
      className={`inline-flex items-center rounded-lg border p-0.5 text-xs font-semibold ${dark ? 'border-white/20' : 'border-slate-200'}`}
    >
      <Globe className={`mx-1.5 h-3.5 w-3.5 ${dark ? 'text-brand-silver' : 'text-slate-400'}`} aria-hidden />
      {LANGUAGES.map((code) => {
        const active = code === lang;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            lang={code}
            title={dictionaries[code].meta.langName}
            className={`rounded-md px-2 py-1 transition ${
              active
                ? 'bg-navy text-white'
                : dark
                  ? 'text-brand-silver hover:text-white'
                  : 'text-slate-500 hover:text-navy'
            }`}
          >
            {dictionaries[code].meta.short}
          </button>
        );
      })}
    </div>
  );
}
