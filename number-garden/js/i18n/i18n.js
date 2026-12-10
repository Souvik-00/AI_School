/*
 * Number Garden · Languages (i18n)
 * ------------------------------------------------------------
 * Every piece of text the child sees or hears comes from a language
 * file in this folder (en.js, hi.js, bn.js…). This file picks the
 * language, looks text up and formats numbers in that language's digits.
 *
 *   NG.I18n.t('levels.heading')                 → "Choose your level"
 *   NG.I18n.t('hud.question', { n: 2, total: 10 }) → "Question 2 of 10"
 *   NG.I18n.num(25)                             → "25" / "२५" / "২৫"
 *
 * Text uses {name} placeholders. Numbers passed as placeholders are
 * written in the language's own digits automatically.
 *
 * To add a language: copy en.js, translate it, give it a new code,
 * and add a <script> tag for it in index.html. Nothing else changes.
 */
(function (NG) {
  'use strict';

  const STORAGE_KEY = 'numberGarden.language';
  const languages = {};
  let current = 'en';

  function lookup(path, pack) {
    if (!pack) return undefined;
    return path.split('.').reduce((node, part) => (node == null ? undefined : node[part]), pack.strings);
  }

  const I18n = {
    get code() {
      return current;
    },

    get pack() {
      return languages[current] || languages.en;
    },

    /** All registered languages, in the order they were added. */
    get list() {
      return Object.values(languages);
    },

    register(pack) {
      languages[pack.code] = pack;
    },

    /** Saved choice → browser language → English. */
    detect() {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved && languages[saved]) return saved;
      } catch (error) {
        /* storage blocked */
      }
      const browser = (navigator.languages || [navigator.language || 'en']).map((tag) => String(tag).slice(0, 2).toLowerCase());
      return browser.find((code) => languages[code]) || 'en';
    },

    setLanguage(code) {
      current = languages[code] ? code : 'en';
      try {
        window.localStorage.setItem(STORAGE_KEY, current);
      } catch (error) {
        /* storage blocked: the choice lasts for this visit */
      }
      document.documentElement.lang = this.pack.htmlLang;
      document.title = this.t('page.title');
      this.applyStatic();
    },

    /** Looks up text; falls back to English, then to the key itself. */
    t(key, params = {}) {
      let value = lookup(key, this.pack);
      if (value === undefined) value = lookup(key, languages.en);
      if (value === undefined) {
        console.warn(`Missing text: ${key}`);
        return key;
      }
      if (typeof value === 'function') return value(params, this);
      if (typeof value !== 'string') return value; // arrays, e.g. praise words
      return this.format(value, params);
    },

    /** Text with "one" / "other" forms, e.g. "1 star" / "2 stars". */
    plural(key, count, params = {}) {
      const value = lookup(key, this.pack) || lookup(key, languages.en);
      const form = value && typeof value === 'object' && !Array.isArray(value)
        ? value[count === 1 ? 'one' : 'other']
        : value;
      return this.format(String(form), { n: count, ...params });
    },

    format(text, params) {
      return text.replace(/\{(\w+)\}/g, (match, name) => {
        if (!(name in params)) return match;
        const value = params[name];
        return typeof value === 'number' ? this.num(value) : String(value);
      });
    },

    /** A number written in the current language's digits. */
    num(value) {
      const digits = this.pack.digits;
      return String(value).replace(/[0-9]/g, (digit) => digits[digit]);
    },

    /** "3 + 2 = 5" (or "3 + 2 = ?") in local digits. */
    equation(a, symbol, b, result) {
      const right = typeof result === 'number' ? this.num(result) : result;
      return `${this.num(a)} ${symbol} ${this.num(b)} = ${right}`;
    },

    /** How Ollie says an equation: "3 plus 2 is 5". */
    spokenEquation(question) {
      return this.t('speech.equation', {
        a: question.a,
        b: question.b,
        result: question.result,
        word: this.t(`operations.${question.operation}.word`)
      });
    },

    operationName(operation) {
      return this.t(`operations.${operation}.name`);
    },

    themeText(themeId, part, params = {}) {
      return this.t(`themes.${themeId}.${part}`, params);
    },

    levelName(level) {
      return this.t(`levels.names.${level.id}`);
    },

    levelAges(level) {
      return this.t('levels.ages', { from: level.ages[0], to: level.ages[1] });
    },

    levelSummary(level) {
      return this.t(`levels.summaries.${level.summary.key}`, level.summary.params);
    },

    stickerText(sticker) {
      const params = { ...(sticker.params || {}) };
      if (sticker.unlocksLevel) params.name = this.levelName(NG.getLevel(sticker.unlocksLevel));
      const key = sticker.unlocksLevel ? 'unlock' : sticker.id;
      return {
        name: this.t(`stickers.items.${key}.name`, params),
        description: this.t(`stickers.items.${key}.description`, params)
      };
    },

    /**
     * Fills the page's fixed text: elements with
     *   data-i18n="key"        → text content
     *   data-i18n-aria="key"   → aria-label
     *   data-i18n-title="key"  → title (tooltip)
     */
    applyStatic(root = document) {
      root.querySelectorAll('[data-i18n]').forEach((el) => {
        el.textContent = this.t(el.dataset.i18n);
      });
      root.querySelectorAll('[data-i18n-aria]').forEach((el) => {
        el.setAttribute('aria-label', this.t(el.dataset.i18nAria));
      });
      root.querySelectorAll('[data-i18n-title]').forEach((el) => {
        el.title = this.t(el.dataset.i18nTitle);
      });
    }
  };

  NG.I18n = I18n;
})(window.NumberGarden = window.NumberGarden || {});
