import { Globe } from 'lucide-react';
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { SUPPORTED_LANGUAGES } from '../i18n/domainTranslations';

export const LanguageSwitcher: React.FC<{ compact?: boolean }> = ({
  compact = false,
}) => {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      dir="ltr"
      className="inline-flex items-center rounded-md border border-[#D8D2C7] bg-white p-0.5 shrink-0"
    >
      {!compact && (
        <Globe
          className="mx-1.5 h-3.5 w-3.5 text-[#5C635C] shrink-0"
          aria-hidden="true"
        />
      )}
      {SUPPORTED_LANGUAGES.map((item) => {
        const active = item.code === lang;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => setLang(item.code)}
            title={item.nativeLabel}
            aria-label={item.nativeLabel}
            aria-pressed={active}
            className={`rounded px-1.5 py-1 font-mono text-[11px] font-semibold transition-colors whitespace-nowrap ${
              active
                ? 'bg-[#1B4332] text-white'
                : 'text-[#4E544E] hover:bg-[#FAF9F6] hover:text-[#1A1D1A]'
            }`}
          >
            {item.shortLabel}
          </button>
        );
      })}
    </div>
  );
};
