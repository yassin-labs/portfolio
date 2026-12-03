import { useI18n } from '@/i18n';
import { LANGUAGES } from '@/i18n/types';

export function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n();
  return (
    <div
      role="group"
      aria-label={t.controls.language}
      className="inline-flex rounded-xl border border-line bg-surface p-0.5"
    >
      {LANGUAGES.map((code) => {
        const active = code === lang;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={active}
            aria-label={`${code.toUpperCase()}: ${t.controls.languageName[code]}`}
            onClick={() => setLang(code)}
            className={`min-h-9 min-w-9 rounded-[0.6rem] px-2 font-mono text-xs font-medium uppercase transition-colors duration-200 sm:min-h-10 sm:min-w-10 sm:px-2.5 ${
              active ? 'bg-surface-2 text-fg' : 'text-muted hover:text-fg'
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
