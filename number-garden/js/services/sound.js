/*
 * Number Garden · Sound effects
 * ------------------------------------------------------------
 * All sounds are generated with the Web Audio API, so the game
 * needs no audio files. The audio context is created on the first
 * sound, which always follows a tap or click (browsers require that).
 */
(function (NG) {
  'use strict';

  let audioContext = null;
  let enabled = true;

  function getContext() {
    if (!audioContext) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return null;
      try {
        audioContext = new AudioContextClass();
      } catch (error) {
        return null;
      }
    }
    if (audioContext.state === 'suspended') audioContext.resume().catch(() => {});
    return audioContext;
  }

  /**
   * Plays one short note.
   * @param {number} frequency  pitch in Hz
   * @param {number} startAfter seconds from now
   * @param {number} duration   seconds
   */
  function tone(frequency, startAfter, duration, options = {}) {
    const context = getContext();
    if (!context) return;

    const { type = 'sine', volume = 0.16, slideTo } = options;
    const start = context.currentTime + startAfter;
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    if (slideTo) oscillator.frequency.exponentialRampToValueAtTime(slideTo, start + duration);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    oscillator.connect(gain).connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.05);
  }

  function melody(notes, gap, duration, options) {
    notes.forEach((frequency, index) => tone(frequency, index * gap, duration, options));
  }

  const EFFECTS = {
    click: () => tone(660, 0, 0.08, { type: 'triangle', volume: 0.08 }),
    correct: () => melody([523, 659, 784, 1047], 0.08, 0.22, { type: 'triangle' }),
    wrong: () => tone(330, 0, 0.3, { slideTo: 220, volume: 0.12 }),
    pop: () => tone(900, 0, 0.1, { type: 'square', slideTo: 1600, volume: 0.06 }),
    count: () => tone(740, 0, 0.08, { volume: 0.07 }),
    whoosh: () => tone(420, 0, 0.32, { type: 'sawtooth', slideTo: 1300, volume: 0.035 }),
    streak: () => melody([587, 740, 880, 1175], 0.06, 0.18, { type: 'square', volume: 0.05 }),
    sticker: () => melody([1047, 1319, 1568, 2093], 0.07, 0.25, { volume: 0.09 }),
    fanfare: () => {
      [[523, 0], [523, 0.12], [523, 0.24], [659, 0.36], [784, 0.6], [659, 0.84], [784, 1.0]]
        .forEach(([frequency, at]) => tone(frequency, at, 0.3, { type: 'triangle', volume: 0.13 }));
    }
  };

  NG.Sound = {
    get enabled() {
      return enabled;
    },

    setEnabled(value) {
      enabled = Boolean(value);
    },

    play(name) {
      if (!enabled || !EFFECTS[name]) return;
      try {
        EFFECTS[name]();
      } catch (error) {
        /* Audio is a nice extra; never let it break the game. */
      }
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
