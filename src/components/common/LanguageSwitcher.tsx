import React from 'react';
import { useTranslation } from 'react-i18next';
import { setAppLanguage } from '../../i18n';
import { LanguageCode } from '../../types';
import { useAppStore } from '../../store/useAppStore';

const LANGUAGES: Array<{ code: LanguageCode; label: string }> = [
  { code: 'uz', label: 'UZ' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
];

export const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();
  const updatePreferredLanguageInProfile = useAppStore((s) => s.updatePreferredLanguageInProfile);
  const current = (i18n.language || 'uz').slice(0, 2) as LanguageCode;

  const handleSelect = (code: LanguageCode) => {
    setAppLanguage(code);
    updatePreferredLanguageInProfile(code);
  };

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex items-center rounded-lg border border-white/12 bg-[#121212] p-0.5 shrink-0"
    >
      {LANGUAGES.map((lang) => {
        const active = current === lang.code;
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => handleSelect(lang.code)}
            className={`px-2 py-1 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF641F] ${
              active
                ? 'bg-[#E52535] text-white'
                : 'text-[#A1A1A1] hover:text-white'
            }`}
          >
            {lang.label}
          </button>
        );
      })}
    </div>
  );
};
