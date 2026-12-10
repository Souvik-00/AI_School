/*
 * Number Garden · Shared helpers
 * ------------------------------------------------------------
 * Every script in the app attaches its parts to one shared object,
 * window.NumberGarden, so nothing leaks into the global scope.
 */
(function (NG) {
  'use strict';

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  NG.Utils = {
    /** Whole number between min and max (both included). */
    randomInt(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    },

    /** One random entry of a list. */
    pick(list) {
      return list[Math.floor(Math.random() * list.length)];
    },

    /** A shuffled copy of a list (Fisher–Yates). */
    shuffle(list) {
      const copy = list.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    },

    clamp(value, min, max) {
      return Math.min(max, Math.max(min, value));
    },

    /** Promise that resolves after the given milliseconds. */
    wait(ms) {
      return new Promise((resolve) => setTimeout(resolve, ms));
    },

    byId(id) {
      return document.getElementById(id);
    },

    /** Creates an element with optional class name and text. */
    element(tag, className, text) {
      const el = document.createElement(tag);
      if (className) el.className = className;
      if (text !== undefined) el.textContent = text;
      return el;
    },

    /** Converts a colour number such as 0xffd98c to a CSS string "#ffd98c". */
    cssColor(value) {
      return '#' + value.toString(16).padStart(6, '0');
    },

    get reducedMotion() {
      return reducedMotionQuery.matches;
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
