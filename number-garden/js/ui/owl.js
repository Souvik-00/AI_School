/*
 * Number Garden · Ollie the owl
 * ------------------------------------------------------------
 * Ollie's moods are CSS classes on the #owl element
 * (see css/animations.css):
 *   talking  – beak moves while the voice speaks
 *   happy    – a little jump
 *   cheer    – wings flap
 *   thinking – head tilts and a "?" appears
 */
(function (NG) {
  'use strict';

  const MOODS = ['happy', 'cheer', 'thinking'];
  const MOOD_DURATION = { happy: 1200, cheer: 1600, thinking: 2600 };

  NG.Owl = {
    element: null,
    moodTimer: null,

    init() {
      this.element = NG.Utils.byId('owl');
    },

    setTalking(isTalking) {
      if (this.element) this.element.classList.toggle('talking', Boolean(isTalking));
    },

    setMood(mood) {
      const owl = this.element;
      if (!owl) return;

      owl.classList.remove(...MOODS);
      clearTimeout(this.moodTimer);
      if (!MOODS.includes(mood)) return;

      void owl.offsetWidth; // restart the CSS animation
      owl.classList.add(mood);
      this.moodTimer = setTimeout(() => owl.classList.remove(mood), MOOD_DURATION[mood]);
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
