/*
 * Number Garden · Subtraction themes
 * In "missing" mode the question is a − ? = result.
 */
(function (NG) {
  'use strict';

  NG.registerThemes([
    {
      id: 'frogs',
      operation: 'subtraction',
      emoji: '🐸',
      item: '🐸',
      container: '🍃',
      backdrop: 'pond',
      colors: { sky: 0xdcf2ff, ground: 0xa9dba0, panel: 0xf2fff0, box: 0x7cc38a }
    },
    {
      id: 'cookies',
      operation: 'subtraction',
      emoji: '🍪',
      item: '🍪',
      container: '🏺',
      backdrop: 'kitchen',
      colors: { sky: 0xfff1d6, ground: 0xd9a066, panel: 0xfffaf0, box: 0xd9a066 }
    },
    {
      id: 'bus',
      operation: 'subtraction',
      emoji: '🚌',
      item: '🧒',
      container: '🚌',
      backdrop: 'street',
      colors: { sky: 0xd8ecff, ground: 0x9aa3ad, panel: 0xfffdf3, box: 0xf5b942 }
    }
  ]);
})(window.NumberGarden = window.NumberGarden || {});
