/*
 * Number Garden · Ollie's voice
 * ------------------------------------------------------------
 * Uses the browser's built-in speech synthesis in the current game
 * language (en-IN, hi-IN, bn-IN…). The voice list often loads after
 * the page, so the voice is picked again on "voiceschanged".
 *
 * If the device has no voice for the chosen language, Ollie stays
 * quiet instead of reading Hindi or Bengali with an English voice;
 * all the text is still shown on screen.
 */
(function (NG) {
  'use strict';

  const supported = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

  let enabled = true;
  let speechLang = 'en-IN';
  let chosenVoice = null;
  let voiceCount = 0;
  let speakId = 0;
  let currentUtterance = null; // kept so some browsers don't garbage-collect it mid-sentence
  const listeners = [];

  const normalise = (lang) => String(lang || '').replace('_', '-').toLowerCase();

  function chooseVoice() {
    if (!supported) return;
    const voices = window.speechSynthesis.getVoices();
    const wanted = normalise(speechLang);
    const prefix = wanted.slice(0, 2);
    voiceCount = voices.length;
    chosenVoice =
      voices.find((voice) => normalise(voice.lang) === wanted) ||
      voices.find((voice) => normalise(voice.lang).startsWith(prefix + '-')) ||
      voices.find((voice) => normalise(voice.lang) === prefix) ||
      null;
    listeners.forEach((listener) => listener());
  }

  if (supported) {
    chooseVoice();
    window.speechSynthesis.addEventListener('voiceschanged', chooseVoice);
  }

  function setTalking(isTalking) {
    if (NG.Owl) NG.Owl.setTalking(isTalking);
  }

  NG.Speech = {
    supported,

    get enabled() {
      return enabled;
    },

    /**
     * True when Ollie can speak the current language on this device.
     * An empty voice list means the browser hasn't said yet, so we try.
     * English can always fall back to the device's default voice.
     */
    get hasVoice() {
      if (!supported) return false;
      if (chosenVoice || voiceCount === 0) return true;
      return normalise(speechLang).startsWith('en');
    },

    setEnabled(value) {
      enabled = Boolean(value);
      if (!enabled) this.stop();
    },

    /** Switches the voice language, e.g. "hi-IN". */
    setLanguage(lang) {
      this.stop();
      speechLang = lang;
      chooseVoice();
    },

    /** Runs a callback whenever the available voices change. */
    onVoicesChanged(listener) {
      listeners.push(listener);
    },

    stop() {
      speakId++;
      if (supported) window.speechSynthesis.cancel();
      currentUtterance = null;
      setTalking(false);
    },

    speak(text) {
      this.stop();
      if (!enabled || !this.hasVoice || !text) return;

      const id = speakId;
      try {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = speechLang;
        utterance.rate = 0.85;
        utterance.pitch = 1.08;
        if (chosenVoice) utterance.voice = chosenVoice;

        utterance.onstart = () => {
          if (id === speakId) setTalking(true);
        };
        utterance.onend = utterance.onerror = () => {
          if (id === speakId) {
            setTalking(false);
            currentUtterance = null;
          }
        };

        currentUtterance = utterance;
        window.speechSynthesis.speak(utterance);
      } catch (error) {
        setTalking(false);
      }
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
