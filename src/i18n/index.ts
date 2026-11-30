import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import uz from './locales/uz';
import ru from './locales/ru';
import en from './locales/en';
import { LanguageCode } from '../types';

const LANG_STORAGE_KEY = 'medicare3d_lang';

function getInitialLanguage(): LanguageCode {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'uz' || saved === 'ru' || saved === 'en') {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'uz';
}

const initialLng = getInitialLanguage();

i18n.use(initReactI18next).init({
  resources: {
    uz: { translation: uz },
    ru: { translation: ru },
    en: { translation: en },
  },
  lng: initialLng,
  fallbackLng: 'uz',
  interpolation: {
    escapeValue: false,
  },
});

export function setAppLanguage(lang: LanguageCode) {
  i18n.changeLanguage(lang);
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // ignore
  }
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
  }
}

if (typeof document !== 'undefined') {
  document.documentElement.lang = initialLng;
}

export default i18n;
