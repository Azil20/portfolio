import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import enTranslation from './locales/en.json';
import frTranslation from './locales/fr.json';
import { EMAIL, PHONE } from './data/profile';

const STORAGE_KEY = 'portfolio_lang';

function initialLanguage(): 'en' | 'fr' {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'fr') return saved;
  } catch {
    // storage blocked: use the browser language
  }
  return navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en';
}

const lng = initialLanguage();
document.documentElement.lang = lng;

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: enTranslation },
    fr: { translation: frTranslation }
  },
  lng,
  fallbackLng: 'en',
  interpolation: { escapeValue: false, defaultVariables: { email: EMAIL, phone: PHONE } }
});

i18n.on('languageChanged', (next) => {
  document.documentElement.lang = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // storage blocked: the choice lasts for this visit only
  }
});

export default i18n;
