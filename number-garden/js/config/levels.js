/*
 * Number Garden · Levels and game settings
 * ------------------------------------------------------------
 * Edit this file to change difficulty. Level names, ages and summaries
 * are shown from the language files (js/i18n): "summary" picks the
 * sentence and fills in its numbers. Each level describes the
 * number ranges for the four operations and which answer styles
 * ("modes") it may use:
 *   drag      – drag the answer card into the answer box
 *   bubble    – pop the bubble with the right answer
 *   missing   – find the missing number (3 + ? = 5)
 *   truefalse – decide if Ollie's answer is right
 */
(function (NG) {
  'use strict';

  /** Questions in one round. */
  NG.QUESTIONS_PER_ROUND = 10;

  /** Stars a child needs in one level to unlock the next level. */
  NG.STARS_TO_UNLOCK_NEXT = 3;

  /** How many questions of each operation make up a round (must add up to QUESTIONS_PER_ROUND). */
  NG.ROUND_MIX = {
    addition: 3,
    subtraction: 3,
    multiplication: 2,
    division: 2
  };

  /** Maths symbols. Names and spoken words are in the language files (js/i18n). */
  NG.OPERATIONS = {
    addition: { symbol: '+' },
    subtraction: { symbol: '−' },
    multiplication: { symbol: '×' },
    division: { symbol: '÷' }
  };

  const ALL_MODES = ['drag', 'bubble', 'missing', 'truefalse'];

  NG.LEVELS = [
    {
      id: 1,
      emoji: '🌱',
      ages: [5, 6],
      summary: { key: 'sharing', params: { a: 10, b: 2 } },
      addition: { sumMin: 2, sumMax: 10, partMin: 1 },
      subtraction: { startMin: 3, startMax: 10 },
      multiplication: { tables: [2, 3], groupsMin: 2, groupsMax: 3 },
      division: { divisors: [2], quotientMin: 1, quotientMax: 4 },
      modes: ['drag', 'bubble', 'truefalse']
    },
    {
      id: 2,
      emoji: '🌿',
      ages: [6, 7],
      summary: { key: 'threeTables', params: { a: 20, b: 2, c: 5, d: 10 } },
      addition: { sumMin: 8, sumMax: 20, partMin: 2 },
      subtraction: { startMin: 8, startMax: 20 },
      multiplication: { tables: [2, 5, 10], groupsMin: 2, groupsMax: 5 },
      division: { divisors: [2, 5, 10], quotientMin: 2, quotientMax: 5 },
      modes: ALL_MODES
    },
    {
      id: 3,
      emoji: '🌸',
      ages: [7, 8],
      summary: { key: 'tablesTo', params: { a: 50, b: 5 } },
      addition: { sumMin: 20, sumMax: 50, partMin: 5 },
      subtraction: { startMin: 20, startMax: 50 },
      multiplication: { tables: [2, 3, 4, 5], groupsMin: 2, groupsMax: 10 },
      division: { divisors: [2, 3, 4, 5], quotientMin: 2, quotientMax: 10 },
      modes: ALL_MODES
    },
    {
      id: 4,
      emoji: '🌳',
      ages: [8, 9],
      summary: { key: 'tablesTo', params: { a: 100, b: 10 } },
      addition: { sumMin: 40, sumMax: 100, partMin: 10 },
      subtraction: { startMin: 40, startMax: 100 },
      multiplication: { tables: [2, 3, 4, 5, 6, 7, 8, 9, 10], groupsMin: 3, groupsMax: 10 },
      division: { divisors: [2, 3, 4, 5, 6, 7, 8, 9, 10], quotientMin: 3, quotientMax: 10 },
      modes: ALL_MODES
    }
  ];

  NG.getLevel = function (id) {
    return NG.LEVELS.find((level) => level.id === id) || NG.LEVELS[0];
  };
})(window.NumberGarden = window.NumberGarden || {});
