// NIDINET - Main JS: Responsive Navigation + Multi-language
(function () {
  const state = {
    messages: null,
    currentLang: localStorage.getItem('nidinet_lang') || (document.documentElement.lang || 'id')
  };

  // Toggle Mobile Navigation
  function initNavToggle() {
    const toggleBtn = document.getElementById('nav-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    if (!toggleBtn || !mobileMenu) return;
    toggleBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden');
      mobileMenu.classList.toggle('flex', isHidden);
      toggleBtn.setAttribute('aria-expanded', String(isHidden));
    });
  }

  // Language switching
  async function loadMessages() {
    if (state.messages) return state.messages;
    try {
      const res = await fetch('./lang.json');
      state.messages = await res.json();
      return state.messages;
    } catch (err) {
      console.error('Failed to load lang.json', err);
      state.messages = { id: {}, en: {} };
      return state.messages;
    }
  }

  function applyTranslations(lang) {
    const dict = (state.messages && state.messages[lang]) || {};
    Object.keys(dict).forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const val = dict[id];
      // If input-like, set placeholder, else textContent
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = val;
      } else {
        el.textContent = val;
      }
    });
  }

  async function setLanguage(lang) {
    await loadMessages();
    state.currentLang = lang;
    localStorage.setItem('nidinet_lang', lang);
    applyTranslations(lang);
    // Update <html lang>
    document.documentElement.lang = lang === 'id' ? 'id' : 'en';
    // Update active state on buttons (optional subtle UI)
    document.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.classList.toggle('bg-earth-100', btn.dataset.lang === lang);
    });
  }

  function initLangButtons() {
    document.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
    });
  }

  // Initialize
  document.addEventListener('DOMContentLoaded', async () => {
    initNavToggle();
    initLangButtons();
    await setLanguage(state.currentLang);
  });
})();