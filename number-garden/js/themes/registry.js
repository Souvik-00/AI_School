/*
 * Number Garden · Theme registry
 * ------------------------------------------------------------
 * The theme files (addition.js, subtraction.js, …) add their themes here.
 *
 * A theme describes one little story world:
 *   id, operation, emoji         – identity shown in the game header
 *   item                         – emoji of the counted object
 *   container                    – emoji for the answer box / groups
 *   backdrop                     – background painter in phaser/backdrops.js
 *   colors                       – sky, ground, panel and box colours
 *
 * The theme's name and stories are in the language files
 * (js/i18n, under themes.<id>).
 */
(function (NG) {
  'use strict';

  NG.THEMES = [];

  NG.registerThemes = function (themes) {
    NG.THEMES.push(...themes);
  };

  NG.getTheme = function (id) {
    return NG.THEMES.find((theme) => theme.id === id) || NG.THEMES[0];
  };

  NG.themesFor = function (operation) {
    return NG.THEMES.filter((theme) => theme.operation === operation);
  };
})(window.NumberGarden = window.NumberGarden || {});
