// i18n.js - Multi-language support (ar/en/ku)
const LANGUAGES = {
  ar: { code: 'ar', dir: 'rtl', font: 'Cairo', name: 'العربية' },
  en: { code: 'en', dir: 'ltr', font: 'Roboto', name: 'English' },
  ku: { code: 'ku', dir: 'rtl', font: 'NRT', name: 'Kurdî' }
};

let currentLang = localStorage.getItem('lang') || 'ar';
let translations = {};

function loadTranslations(lang) {
  // Load from translations.js - will be injected
  translations = window.translations[lang] || window.translations.ar;
  document.documentElement.setAttribute('lang', LANGUAGES[lang].code);
  document.documentElement.setAttribute('dir', LANGUAGES[lang].dir);
  
  // Update fonts
  const fontLink = document.querySelector('link[href*="fonts.googleapis"]') || 
                   document.createElement('link');
  fontLink.href = `https://fonts.googleapis.com/css2?family=${LANGUAGES[lang].font}:wght@300;400;600;700&display=swap`;
  fontLink.rel = 'stylesheet';
  document.head.appendChild(fontLink);
}

function t(key) {
  return translations[key] || key;
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  // Update placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
  });
  // Headers/titles
  document.title = t('app.title') || 'عراق تكنو';
}

function changeLang(lang) {
  if (!LANGUAGES[lang]) return;
  localStorage.setItem('lang', lang);
  currentLang = lang;
  loadTranslations(lang);
  applyTranslations();
  // Broadcast to other tabs
  window.dispatchEvent(new CustomEvent('langChange', { detail: lang }));
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  loadTranslations(currentLang);
  applyTranslations();
  
  // Listen for lang changes from other tabs
  window.addEventListener('storage', (e) => {
    if (e.key === 'lang') changeLang(e.newValue);
  });
  window.addEventListener('langChange', (e) => changeLang(e.detail));
});

// Export for global use
window.i18n = { t, changeLang, applyTranslations, loadTranslations };

