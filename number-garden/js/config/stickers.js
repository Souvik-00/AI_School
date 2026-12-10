/*
 * Number Garden · Stickers
 * ------------------------------------------------------------
 * Each sticker has a test that receives the saved progress
 * (see services/storage.js) and returns true once it is earned.
 * Names and descriptions are in the language files (js/i18n, under
 * stickers.items); "params" fills the numbers in those sentences and
 * "unlocksLevel" marks the level-unlock stickers.
 */
(function (NG) {
  'use strict';

  NG.STICKERS = [
    { id: 'first-sprout', emoji: '🌱', earned: (p) => p.totalCorrect >= 1 },
    { id: 'hot-streak', params: { n: 3 }, emoji: '🔥', earned: (p) => p.bestStreak >= 3 },
    { id: 'lightning', params: { n: 5 }, emoji: '⚡', earned: (p) => p.bestStreak >= 5 },
    { id: 'rainbow', params: { n: 10 }, emoji: '🌈', earned: (p) => p.bestStreak >= 10 },
    { id: 'perfect', emoji: '💎', earned: (p) => p.perfectRounds >= 1 },
    { id: 'adding-ace', params: { n: 15 }, emoji: '🍓', earned: (p) => p.operationCorrect.addition >= 15 },
    { id: 'take-away-hero', params: { n: 15 }, emoji: '🐸', earned: (p) => p.operationCorrect.subtraction >= 15 },
    { id: 'times-rocket', params: { n: 10 }, emoji: '🚀', earned: (p) => p.operationCorrect.multiplication >= 10 },
    { id: 'fair-sharer', params: { n: 10 }, emoji: '🪙', earned: (p) => p.operationCorrect.division >= 10 },
    { id: 'curious-mind', params: { n: 3 }, emoji: '🔍', earned: (p) => p.showMeHowUsed >= 3 },
    { id: 'memory-star', emoji: '🧠', earned: (p) => p.memoryWins >= 1 },
    { id: 'busy-gardener', params: { n: 25 }, emoji: '🌻', earned: (p) => p.flowers >= 25 },
    { id: 'little-forest', params: { n: 100 }, emoji: '🌳', earned: (p) => p.flowers >= 100 },
    { id: 'world-explorer', params: { n: 12 }, emoji: '🗺️', earned: (p) => p.themesSeen.length >= 12 },
    { id: 'sprout-unlocked', unlocksLevel: 2, emoji: '🌿', earned: (p) => (p.levelStars[1] || 0) >= NG.STARS_TO_UNLOCK_NEXT },
    { id: 'bloom-unlocked', unlocksLevel: 3, emoji: '🌸', earned: (p) => (p.levelStars[2] || 0) >= NG.STARS_TO_UNLOCK_NEXT },
    { id: 'big-tree-unlocked', unlocksLevel: 4, emoji: '🏆', earned: (p) => (p.levelStars[3] || 0) >= NG.STARS_TO_UNLOCK_NEXT }
  ];
})(window.NumberGarden = window.NumberGarden || {});
