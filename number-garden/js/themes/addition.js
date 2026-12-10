/*
 * Number Garden · Addition themes
 * In "missing" mode the question is a + ? = result.
 */
(function (NG) {
  'use strict';

  NG.registerThemes([
    {
      id: 'berries',
      operation: 'addition',
      emoji: '🍓',
      item: '🍓',
      container: '🧺',
      backdrop: 'meadow',
      colors: { sky: 0xdff3fc, ground: 0xc8e7b4, panel: 0xfff8dd, box: 0xe8b4bc }
    },
    {
      id: 'bees',
      operation: 'addition',
      emoji: '🐝',
      item: '🐝',
      container: '🌻',
      backdrop: 'sunflowers',
      colors: { sky: 0xe6f6ff, ground: 0xbfe3a0, panel: 0xfffbe6, box: 0xf2c94c }
    },
    {
      id: 'balloons',
      operation: 'addition',
      emoji: '🎈',
      item: '🎈',
      container: '🎪',
      backdrop: 'fair',
      colors: { sky: 0xe3efff, ground: 0xb8e0b0, panel: 0xfff6fa, box: 0xc9a7f0 }
    }
  ]);
})(window.NumberGarden = window.NumberGarden || {});
