/*
 * Number Garden · Division themes
 * a ÷ b is always shown as "share a things into b equal groups".
 */
(function (NG) {
  'use strict';

  NG.registerThemes([
    {
      id: 'pirates',
      operation: 'division',
      emoji: '🏴‍☠️',
      item: '🪙',
      container: '🧰',
      backdrop: 'sea',
      colors: { sky: 0xd6f0ff, ground: 0x4aa3d8, panel: 0xfffbea, box: 0xc9973f }
    },
    {
      id: 'puppies',
      operation: 'division',
      emoji: '🐶',
      item: '🦴',
      container: '🐶',
      backdrop: 'park',
      colors: { sky: 0xe2f5ff, ground: 0xa8d98a, panel: 0xfffdf5, box: 0xc8a27a }
    },
    {
      id: 'pizza',
      operation: 'division',
      emoji: '🍕',
      item: '🍕',
      container: '🍽️',
      backdrop: 'party',
      colors: { sky: 0xf1e6ff, ground: 0xc58b5b, panel: 0xfffaf2, box: 0xe2a14b }
    }
  ]);
})(window.NumberGarden = window.NumberGarden || {});
