/* Chrome condiviso Testimone: tema chiaro/scuro, lingua, menu mobile.
   Un solo file per landing e pagine legali: niente logica duplicata. */
(function () {
  'use strict';

  var THEME_KEY = 'testimone.theme';
  var LANG_KEY = 'testimone.lang';

  // --- tema -----------------------------------------------------------------------------------
  var root = document.documentElement;

  function resolveTheme(saved) {
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
      ? 'light' : 'dark';
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f8fafc' : '#0B0F14');
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-label', theme === 'light' ? 'Passa al tema scuro' : 'Passa al tema chiaro');
      btn.setAttribute('title', btn.getAttribute('aria-label'));
    });
  }

  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    applyTheme(resolveTheme(saved));
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
        applyTheme(next);
      });
    });
  }

  // --- lingua: 36 lingue in elenco, attive solo IT ed EN ---------------------------------------
  var SPECIAL = {
    it: 'Italiano', en: 'English', de: 'Deutsch', fr: 'Fran\u00e7ais', es: 'Espa\u00f1ol',
    pt: 'Portugu\u00eas', nl: 'Nederlands', pl: 'Polski', sv: 'Svenska', no: 'Norsk',
    da: 'Dansk', fi: 'Suomi', cs: '\u010ce\u0161tina', el: '\u0395\u03bb\u03bb\u03b7\u03bd\u03b9\u03ba\u03ac',
    ro: 'Rom\u00e2n\u0103', hu: 'Magyar', bg: '\u0411\u044a\u043b\u0433\u0430\u0440\u0441\u043a\u0438',
    hr: 'Hrvatski', sk: 'Sloven\u010dina', sr: 'Srpski', lt: 'Lietuvi\u0173', lv: 'Latvie\u0161u',
    et: 'Eesti', sl: 'Sloven\u0161\u010dina', uk: '\u0423\u043a\u0440\u0430\u0457\u043d\u0441\u044c\u043a\u0430',
    zh: '\u4e2d\u6587', ja: '\u65e5\u672c\u8a9e', ko: '\ud55c\uad6d\uc5b4', hi: '\u0939\u093f\u0928\u094d\u0926\u0940',
    th: '\u0e44\u0e17\u0e22', vi: 'Ti\u1ebfng Vi\u1ec7t', id: 'Bahasa Indonesia', ar: '\u0627\u0644\u0639\u0631\u0628\u064a\u0629',
    he: '\u05e2\u05d1\u05e8\u05d9\u05ea', tr: 'T\u00fcrk\u00e7e', ru: '\u0420\u0443\u0441\u0441\u043a\u0438\u0439'
  };
  var ORDER = ['it','en','de','fr','es','pt','nl','pl','sv','no','da','fi','cs','el','ro','hu','bg','hr','sk','sr','lt','lv','et','sl','uk','zh','ja','ko','hi','th','vi','id','ar','he','tr','ru'];
  var ENABLED = { it: true, en: true };

  function buildLanguageSelects() {
    document.querySelectorAll('select[data-lang-select]').forEach(function (select) {
      if (select.options.length) return;
      ORDER.forEach(function (code) {
        var opt = document.createElement('option');
        opt.value = code;
        opt.textContent = SPECIAL[code] + (ENABLED[code] ? '' : ' \u00b7 in arrivo');
        if (!ENABLED[code]) opt.disabled = true;
        select.appendChild(opt);
      });
    });
  }

  function applyLanguage(lang) {
    if (!ENABLED[lang]) lang = 'it';
    document.querySelectorAll('[data-it]').forEach(function (node) {
      var value = node.getAttribute('data-' + lang);
      if (value) node.textContent = value;
    });
    document.querySelectorAll('select[data-lang-select]').forEach(function (select) {
      if (select.value !== lang) select.value = lang;
    });
    document.documentElement.lang = lang;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  }

  function initLanguage() {
    buildLanguageSelects();
    document.querySelectorAll('select[data-lang-select]').forEach(function (select) {
      select.addEventListener('change', function () { applyLanguage(select.value); });
    });
    var initial = 'it';
    try {
      initial = localStorage.getItem(LANG_KEY) || ((navigator.language || 'it').slice(0, 2) === 'it' ? 'it' : 'en');
    } catch (e) {}
    applyLanguage(initial);
  }

  // --- menu mobile: si chiude col bottone, toccando fuori e con Escape --------------------------
  function initNav() {
    document.querySelectorAll('[data-nav-toggle]').forEach(function (toggle) {
      var panel = document.getElementById(toggle.getAttribute('aria-controls'));
      if (!panel) return;
      function close() {
        panel.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.removeProperty('overflow');
      }
      function open() {
        panel.classList.add('open');
        toggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
      }
      toggle.addEventListener('click', function () {
        if (panel.classList.contains('open')) close(); else open();
      });
      panel.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', close); });
      document.addEventListener('pointerdown', function (e) {
        if (!panel.classList.contains('open')) return;
        if (panel.contains(e.target) || toggle.contains(e.target)) return;
        close();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && panel.classList.contains('open')) { close(); toggle.focus(); }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initLanguage();
    initNav();
    var year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
  });
})();
