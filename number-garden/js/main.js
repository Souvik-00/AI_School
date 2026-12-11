/*
 * Number Garden · Start-up
 * ------------------------------------------------------------
 * Wires the buttons, restores settings and the chosen language, and
 * loads Phaser from the CDN.
 * If Phaser can't load or start in time, the HTML fallback board plays
 * instead, so the game always works.
 */
(function (NG) {
  'use strict';

  const { byId, wait } = NG.Utils;
  const I18n = NG.I18n;
  const t = (key, params) => I18n.t(key, params);

  // Phaser is pinned to one version for reproducible behaviour.
  const PHASER_URL = 'https://cdnjs.cloudflare.com/ajax/libs/phaser/3.90.0/phaser.min.js';
  const PHASER_LOAD_WAIT = 5000;   // how long "Play" waits for a slow download
  const PHASER_START_WAIT = 6000;  // how long Phaser may take to boot

  /* ---------- Phaser loading ---------- */

  const phaserLoaded = new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = PHASER_URL;
    script.async = true;
    script.onload = () => resolve(Boolean(window.Phaser));
    script.onerror = () => resolve(false);
    document.head.append(script);
  });

  // 'loading' → 'ready' / 'failed'; kept so the text can be redrawn in a new language.
  let engineState = 'loading';
  // null until a board starts; then 'phaser' or 'fallback'.
  let runtimeKind = null;

  function showEngineText() {
    byId('engineStatus').textContent = t(`engine.${engineState}`);
    const runtime = byId('runtime');
    if (runtimeKind === 'phaser') runtime.textContent = t('footer.phaser', { version: window.Phaser.VERSION });
    else if (runtimeKind === 'fallback') runtime.textContent = t('footer.fallback');
    else runtime.textContent = 'HTML · CSS · JS · Phaser';
  }

  phaserLoaded.then((ok) => {
    engineState = ok ? 'ready' : 'failed';
    showEngineText();
  });

  function useFallback() {
    const renderer = NG.FallbackRenderer.create(byId('gameHost'), { onChoose: (value) => NG.Game.choose(value) });
    runtimeKind = 'fallback';
    showEngineText();
    NG.Game.setRenderer(renderer);
  }

  function startPhaser() {
    let started = false;
    let gaveUp = false;
    let phaserRenderer;

    try {
      phaserRenderer = NG.PhaserRenderer.create(byId('gameHost'), {
        onChoose: (value) => NG.Game.choose(value),
        onReady: (renderer) => {
          if (gaveUp) return;
          started = true;
          runtimeKind = 'phaser';
          showEngineText();
          NG.Game.setRenderer(renderer);
        }
      });
    } catch (error) {
      console.warn('Phaser could not start; using the HTML version.', error);
      useFallback();
      return;
    }

    setTimeout(() => {
      if (started) return;
      gaveUp = true;
      try {
        phaserRenderer.game.destroy(true);
      } catch (error) {
        /* already gone */
      }
      useFallback();
    }, PHASER_START_WAIT);
  }

  NG.Game.createRenderer = function () {
    Promise.race([phaserLoaded, wait(PHASER_LOAD_WAIT).then(() => false)]).then((ok) => {
      if (NG.Game.renderer) return;
      if (ok) startPhaser();
      else useFallback();
    });
  };

  /* ---------- settings ---------- */

  function showVoiceSetting() {
    const button = byId('voiceToggle');
    if (!NG.Speech.supported || !NG.Speech.hasVoice) {
      // No speech at all, or no voice for this language: Ollie stays quiet.
      button.textContent = t('settings.voiceMissing');
      button.title = t('settings.voiceMissingNote', { language: I18n.pack.name });
      button.disabled = true;
      button.setAttribute('aria-pressed', 'false');
      showSpeedSetting();
      return;
    }
    button.disabled = false;
    button.title = '';
    button.textContent = NG.Speech.enabled ? t('settings.voiceOn') : t('settings.voiceOff');
    button.setAttribute('aria-pressed', String(NG.Speech.enabled));
    showSpeedSetting();
  }

  // Multiplies the language's own speech rate.
  const VOICE_SPEEDS = { normal: 1, slow: 0.8 };

  function showSpeedSetting() {
    const button = byId('speedToggle');
    const slow = NG.Storage.data.settings.voiceSpeed === 'slow';
    button.textContent = slow ? t('settings.speedSlow') : t('settings.speedNormal');
    button.title = t('settings.speedLabel');
    button.setAttribute('aria-label', `${t('settings.speedLabel')}: ${button.textContent}`);
    button.setAttribute('aria-pressed', String(slow));
    // Speed means nothing when Ollie can't speak.
    button.disabled = !NG.Speech.supported || !NG.Speech.hasVoice || !NG.Speech.enabled;
  }

  function toggleSpeed() {
    const settings = NG.Storage.data.settings;
    settings.voiceSpeed = settings.voiceSpeed === 'slow' ? 'normal' : 'slow';
    NG.Storage.save();
    NG.Speech.setSpeed(VOICE_SPEEDS[settings.voiceSpeed]);
    showSpeedSetting();
    NG.Game.listenAgain();
  }

  function showSoundSetting() {
    const button = byId('soundToggle');
    button.textContent = NG.Sound.enabled ? t('settings.soundsOn') : t('settings.soundsOff');
    button.setAttribute('aria-pressed', String(NG.Sound.enabled));
  }

  function toggleVoice() {
    const settings = NG.Storage.data.settings;
    settings.voice = !settings.voice;
    NG.Storage.save();
    NG.Speech.setEnabled(settings.voice);
    showVoiceSetting();
    if (settings.voice) NG.Game.listenAgain();
  }

  function toggleSounds() {
    const settings = NG.Storage.data.settings;
    settings.sounds = !settings.sounds;
    NG.Storage.save();
    NG.Sound.setEnabled(settings.sounds);
    showSoundSetting();
    NG.Sound.play('click');
  }

  function resetProgress() {
    const ok = window.confirm(t('reset.confirm'));
    if (!ok) return;
    NG.Storage.reset();
    NG.Celebrations.toast(t('reset.done'));
    if (NG.Screens.current === 'levels') NG.Game.showLevels();
    else if (NG.Screens.current !== 'play') NG.Hud.idle(t('hud.ready'));
  }

  /* ---------- language ---------- */

  function buildLanguageControls() {
    const select = byId('languageSelect');
    const buttons = byId('languageButtons');
    I18n.list.forEach((pack) => {
      const option = document.createElement('option');
      option.value = pack.code;
      option.textContent = pack.name;
      option.lang = pack.htmlLang;
      select.append(option);

      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'lang-option';
      button.lang = pack.htmlLang;
      button.dataset.lang = pack.code;
      button.textContent = pack.name;
      button.addEventListener('click', () => changeLanguage(pack.code));
      buttons.append(button);
    });
    select.addEventListener('change', () => changeLanguage(select.value));
  }

  /** Text that is built from numbers or state, not a plain data-i18n key. */
  function showLanguageText() {
    const code = I18n.code;
    byId('languageSelect').value = code;
    document.querySelectorAll('.lang-option').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.lang === code));
    });
    byId('heroEyebrow').textContent = t('hero.eyebrow', { levels: NG.LEVELS.length, worlds: NG.THEMES.length });
    byId('topicChips').setAttribute('aria-label', [
      'addition', 'subtraction', 'multiplication', 'division'
    ].map((op) => I18n.operationName(op)).join(I18n.pack.listSeparator));
    byId('gameHost').dataset.loading = t('board.loading');
    showEngineText();
    showVoiceSetting();
    showSoundSetting();
  }

  function applyLanguage(code) {
    I18n.setLanguage(code);
    const pack = I18n.pack;
    NG.Speech.setLanguage(pack.speechLang, {
      rate: pack.speechRate,
      pitch: pack.speechPitch,
      preferredVoices: pack.preferredVoices
    });
    showLanguageText();
  }

  function changeLanguage(code) {
    if (code === I18n.code) return;
    NG.Sound.play('click');
    applyLanguage(code);
    NG.Game.refreshLanguage();
    if (NG.Speech.supported && !NG.Speech.hasVoice) {
      NG.Celebrations.toast(t('settings.voiceMissingNote', { language: I18n.pack.name }));
    }
  }

  /* ---------- wiring ---------- */

  function on(id, handler) {
    byId(id).addEventListener('click', handler);
  }

  function init() {
    NG.Owl.init();
    NG.Hud.init();

    const settings = NG.Storage.data.settings;
    NG.Speech.setEnabled(settings.voice);
    NG.Speech.setSpeed(VOICE_SPEEDS[settings.voiceSpeed] || 1);
    NG.Sound.setEnabled(settings.sounds);

    buildLanguageControls();
    applyLanguage(I18n.detect());
    // Voices often arrive a moment after the page loads.
    NG.Speech.onVoicesChanged(showVoiceSetting);

    on('start', () => {
      NG.Sound.play('click');
      NG.Game.showLevels();
    });
    on('again', () => NG.Game.startRound(NG.Game.levelId));
    on('nextLevel', () => NG.Game.startRound(NG.Game.levelId + 1));
    on('toLevels', () => NG.Game.showLevels());
    on('quit', () => NG.Game.showLevels());
    on('next', () => NG.Game.next());
    on('listen', () => NG.Game.listenAgain());
    on('showMe', () => NG.Game.showMeHow());
    on('voiceToggle', toggleVoice);
    on('speedToggle', toggleSpeed);
    on('soundToggle', toggleSounds);
    on('resetProgress', resetProgress);

    document.querySelectorAll('[data-open="garden"]').forEach((button) => button.addEventListener('click', () => NG.Garden.open()));
    document.querySelectorAll('[data-open="stickers"]').forEach((button) => button.addEventListener('click', () => NG.StickerBook.open()));

    document.querySelectorAll('dialog').forEach((dialog) => {
      dialog.querySelectorAll('[data-close]').forEach((button) => button.addEventListener('click', () => NG.Dialogs.close(dialog.id)));
      // Clicking the dimmed area outside the dialog closes it.
      dialog.addEventListener('click', (event) => {
        if (event.target === dialog) NG.Dialogs.close(dialog.id);
      });
    });

    NG.Game.showWelcome();
  }

  init();
})(window.NumberGarden = window.NumberGarden || {});
