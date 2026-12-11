/*
 * Number Garden · Saved progress
 * ------------------------------------------------------------
 * Progress (garden, stickers, unlocked levels, settings) is kept in
 * localStorage on this device only. Every access is wrapped in
 * try/catch so the game still works in private windows or when
 * storage is blocked — it just won't remember anything.
 */
(function (NG) {
  'use strict';

  const STORAGE_KEY = 'numberGarden.progress.v1';

  function defaultProgress() {
    return {
      flowers: 0,
      totalCorrect: 0,
      operationCorrect: { addition: 0, subtraction: 0, multiplication: 0, division: 0 },
      levelStars: {},          // { levelId: stars earned in that level }
      bestStreak: 0,
      perfectRounds: 0,
      showMeHowUsed: 0,
      memoryWins: 0,
      themesSeen: [],
      stickers: [],            // ids of earned stickers
      settings: { voice: true, sounds: true, voiceSpeed: 'normal' }
    };
  }

  /** Merges saved data onto the defaults so older saves never miss a field. */
  function load() {
    const fresh = defaultProgress();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return fresh;
      const saved = JSON.parse(raw) || {};
      return {
        ...fresh,
        ...saved,
        operationCorrect: { ...fresh.operationCorrect, ...(saved.operationCorrect || {}) },
        levelStars: { ...(saved.levelStars || {}) },
        themesSeen: Array.isArray(saved.themesSeen) ? saved.themesSeen : [],
        stickers: Array.isArray(saved.stickers) ? saved.stickers : [],
        settings: { ...fresh.settings, ...(saved.settings || {}) }
      };
    } catch (error) {
      return fresh;
    }
  }

  NG.Storage = {
    data: load(),

    save() {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
      } catch (error) {
        /* Storage unavailable: progress lasts for this visit only. */
      }
    },

    /** Clears progress but keeps the voice, speed and sound settings. */
    reset() {
      const settings = this.data.settings;
      this.data = defaultProgress();
      this.data.settings = settings;
      this.save();
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
