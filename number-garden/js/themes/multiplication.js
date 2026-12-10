/*
 * Number Garden · Multiplication themes
 * a × b is always shown as "a groups of b".
 */
(function (NG) {
  'use strict';

  NG.registerThemes([
    {
      id: 'orchard',
      operation: 'multiplication',
      emoji: '🌳',
      item: '🍎',
      container: '🌳',
      backdrop: 'orchard',
      colors: { sky: 0xe0f4ff, ground: 0xb3dc96, panel: 0xf7fff0, box: 0x8cc36d }
    },
    {
      id: 'rockets',
      operation: 'multiplication',
      emoji: '🚀',
      item: '⭐',
      container: '🚀',
      backdrop: 'space',
      colors: { sky: 0x1d2350, ground: 0x2c356e, panel: 0xf1efff, box: 0x8f84e0 }
    },
    {
      id: 'bakery',
      operation: 'multiplication',
      emoji: '🧁',
      item: '🧁',
      container: '🍽️',
      backdrop: 'bakery',
      colors: { sky: 0xffe4ec, ground: 0xc98b6b, panel: 0xfff8fb, box: 0xf09ab8 }
    }
  ]);
})(window.NumberGarden = window.NumberGarden || {});
