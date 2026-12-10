/*
 * Number Garden · Game controller
 * ------------------------------------------------------------
 * The game flow: choose a level → play 10 questions → see results.
 * It connects the round rules (core/progress.js), the page (ui/*),
 * Ollie's voice and the game board renderer (Phaser or fallback).
 * All words come from the language files through NG.I18n.
 */
(function (NG) {
  'use strict';

  const { byId, element, pick, wait } = NG.Utils;
  const I18n = NG.I18n;
  const t = (key, params) => I18n.t(key, params);

  const STREAK_EMOJI = { 3: '🔥', 5: '⚡', 7: '🌟', 10: '🌈' };

  /* ---------- text helpers ---------- */

  function promptText(q) {
    if (q.mode === 'missing') return I18n.equation(q.a, q.symbol, '?', q.result);
    if (q.mode === 'truefalse') return `${I18n.equation(q.a, q.symbol, q.b, q.claim)} ?`;
    return I18n.equation(q.a, q.symbol, q.b, '?');
  }

  const fullEquation = (q) => I18n.equation(q.a, q.symbol, q.b, q.result);

  function hintFor(q) {
    if (q.mode === 'truefalse') return t('hints.truefalse', { equation: `${I18n.num(q.a)} ${q.symbol} ${I18n.num(q.b)}` });
    const params = { a: q.a, b: q.b, result: q.result };
    const missing = q.mode === 'missing';
    switch (q.operation) {
      case 'addition': return t(missing ? 'hints.additionMissing' : 'hints.addition', params);
      case 'subtraction': return t(missing ? 'hints.subtractionMissing' : 'hints.subtraction', params);
      case 'multiplication': return t('hints.multiplication', params);
      default: return t('hints.division', params);
    }
  }

  const modeInstruction = (q) => t(`game.modes.${q.mode}`);

  function storyText(q) {
    const params = { a: q.a, b: q.b, result: q.result };
    const missing = q.mode === 'missing';
    const setup = I18n.themeText(q.themeId, missing ? 'storyMissing' : 'story', params);
    const ask = q.mode === 'truefalse'
      ? t('game.truefalseAsk', { claim: q.claim })
      : I18n.themeText(q.themeId, missing ? 'askMissing' : 'ask', params);
    return `${setup} ${ask}`;
  }

  function answerLabel(q, value) {
    if (q.mode === 'truefalse') return value ? t('game.trueLabel') : t('game.falseLabel');
    return I18n.num(value);
  }

  function correctMessage(q, praise, firstTry) {
    const equation = fullEquation(q);
    let key = 'game.correct.normal';
    if (q.mode === 'truefalse') key = q.claim === q.result ? 'game.correct.tfTrue' : 'game.correct.tfFalse';
    return t(key, { praise, equation }) + t(q.revisit && firstTry ? 'game.correct.remembered' : 'game.correct.flower');
  }

  /* ---------- controller ---------- */

  NG.Game = {
    renderer: null,
    round: null,
    levelId: 1,
    explaining: false,
    roundStickers: [],
    lastResult: null,

    /** Set by main.js: creates the Phaser board, or the fallback board. */
    createRenderer: null,

    setRenderer(renderer) {
      this.renderer = renderer;
      const q = this.round && this.round.current;
      if (q && NG.Screens.current === 'play') {
        renderer.showQuestion(q);
        if (q.solved) renderer.markCorrect(q.correct);
      }
    },

    /* ----- page text ----- */

    setBubble(tag, prompt, hint) {
      byId('operation').textContent = tag;
      byId('prompt').textContent = prompt;
      byId('hint').textContent = hint;
    },

    setFeedback(text, kind = '') {
      const feedback = byId('feedback');
      feedback.textContent = text;
      feedback.className = kind;
    },

    /* ----- screens ----- */

    showWelcome() {
      NG.Screens.show('start');
      NG.Hud.idle(t('hud.ready'));
      this.setBubble(t('welcome.tag'), t('welcome.prompt'), t('welcome.hint'));
    },

    showLevels() {
      NG.Speech.stop();
      this.round = null;
      this.explaining = false;
      NG.Screens.show('levels');
      NG.Screens.renderLevels((levelId) => this.startRound(levelId));
      NG.Hud.idle(t('hud.chooseLevel'));
      this.setBubble(t('welcome.tag'), t('levels.prompt'), t('levels.hint', { n: NG.STARS_TO_UNLOCK_NEXT }));
      NG.Speech.speak(t('levels.prompt'));
    },

    startRound(levelId) {
      if (!NG.Progress.isLevelUnlocked(levelId)) return;
      NG.Sound.play('click');
      this.levelId = levelId;
      this.round = new NG.Round(NG.getLevel(levelId));
      this.round.prepareQuestion();
      this.roundStickers = [];
      NG.Hud.build(this.round.total);
      NG.Screens.show('play');

      if (!this.renderer && this.createRenderer) this.createRenderer();
      else if (this.renderer) this.renderer.refresh();

      this.presentQuestion();
    },

    /**
     * Shows the current question. With { quiet: true } (used after a
     * language change) it redraws in place, keeps a solved question
     * solved, and does not repeat the spoken question.
     */
    presentQuestion(options = {}) {
      const q = this.round.current;
      this.explaining = false;
      NG.Progress.recordThemeSeen(q.themeId);

      const tag = `${q.revisit ? t('game.remember') : ''}${I18n.operationName(q.operation)} · ${I18n.themeText(q.themeId, 'name')}`;
      this.setBubble(tag.toLocaleUpperCase(I18n.pack.htmlLang), promptText(q), storyText(q));
      this.renderTapOptions(q);
      this.setFeedback(modeInstruction(q));

      byId('next').hidden = true;
      byId('listen').disabled = false;
      const showMe = byId('showMe');
      showMe.disabled = false;
      showMe.classList.remove('pulse');

      NG.Hud.update(this.round);
      if (this.renderer) this.renderer.showQuestion(q);

      if (q.solved) {
        if (this.renderer) this.renderer.markCorrect(q.correct);
        this.showSolvedState(q, pick(t('game.praise')), q.firstTry);
      } else {
        // Wrong answers already tried stay crossed out.
        (q.tried || []).forEach((value) => this.markTried(q, value));
      }

      if (!options.quiet) {
        NG.Speech.speak(storyText(q));
        this.awardStickers();
      }
    },

    renderTapOptions(q) {
      const row = byId('tapOptions');
      row.replaceChildren(element('span', '', q.mode === 'truefalse' ? t('game.chooseLabel') : t('game.tapLabel')));
      q.options.forEach((value) => {
        const button = element('button', 'tap-option', answerLabel(q, value));
        button.type = 'button';
        button.dataset.value = String(value);
        button.setAttribute('aria-label', q.mode === 'truefalse'
          ? t(value ? 'game.trueWord' : 'game.falseWord')
          : t('game.answerAria', { n: value }));
        button.addEventListener('click', () => this.choose(value));
        row.append(button);
      });
    },

    markTried(q, value) {
      if (q.mode === 'truefalse') return;
      const button = byId('tapOptions').querySelector(`button[data-value="${String(value)}"]`);
      if (button) {
        button.classList.add('tried');
        button.disabled = true;
      }
    },

    setControlsEnabled(enabled) {
      if (this.renderer) this.renderer.setEnabled(enabled);
      byId('tapOptions').querySelectorAll('button').forEach((button) => {
        button.disabled = !enabled || button.classList.contains('tried');
      });
      byId('showMe').disabled = !enabled && this.explaining;
    },

    /* ----- answering ----- */

    choose(value) {
      if (!this.round || this.explaining) return;
      const q = this.round.current;
      if (!q || q.solved) return;
      if (value === q.correct) this.handleCorrect(q, value);
      else this.handleWrong(q, value);
    },

    /** Feedback text, disabled buttons and the "Next" button for a solved question. */
    showSolvedState(q, praise, firstTry) {
      this.setFeedback(correctMessage(q, praise, firstTry), 'good');
      byId('tapOptions').querySelectorAll('button').forEach((button) => { button.disabled = true; });
      const next = byId('next');
      next.textContent = this.round.isLastQuestion ? t('buttons.seeStars') : t('buttons.next');
      next.hidden = false;
      byId('showMe').classList.remove('pulse');
    },

    handleCorrect(q, value) {
      const round = this.round;
      const firstTry = round.recordCorrect(q);
      NG.Progress.recordCorrect(q, round);
      if (this.renderer) this.renderer.markCorrect(value);

      NG.Hud.update(round);
      NG.Hud.grow(round.index);
      NG.Sound.play('correct');

      const streakEmoji = firstTry && STREAK_EMOJI[round.streak];
      if (streakEmoji) {
        NG.Celebrations.banner(t('streak.banner', { emoji: streakEmoji, n: round.streak }));
        setTimeout(() => NG.Sound.play('streak'), 450);
        NG.Owl.setMood('cheer');
      } else {
        NG.Owl.setMood('happy');
      }

      const praise = pick(t('game.praise'));
      this.showSolvedState(q, praise, firstTry);
      NG.Speech.speak(t('game.correct.spoken', { praise, spoken: I18n.spokenEquation(q) }));
      this.awardStickers();
    },

    handleWrong(q, value) {
      this.round.recordWrong(q);
      q.tried = (q.tried || []).concat(value);
      if (this.renderer) this.renderer.markWrong(value);
      NG.Sound.play('wrong');
      NG.Owl.setMood('thinking');
      NG.Hud.update(this.round);
      this.markTried(q, value);

      let message = t('game.wrong.text', { hint: hintFor(q) });
      if (q.willReturn && q.attempts === 1) message += t('game.wrong.soon');
      this.setFeedback(message, 'retry');
      byId('showMe').classList.add('pulse');

      if (q.attempts >= 2) {
        // After two tries Ollie shows the way automatically.
        setTimeout(() => {
          if (this.round && this.round.current === q && !q.solved) this.showMeHow();
        }, 900);
        NG.Speech.speak(t('game.wrong.together'));
      } else {
        NG.Speech.speak(t('game.wrong.spoken', { hint: hintFor(q) }));
      }
    },

    /* ----- show me how ----- */

    async showMeHow() {
      const q = this.round && this.round.current;
      if (!q || this.explaining) return;

      const plan = NG.ShowMeHow.plan(q);
      if (!q.solved) q.helped = true;
      NG.Progress.recordShowMeHow();

      this.explaining = true;
      this.setControlsEnabled(false);
      byId('showMe').classList.remove('pulse');
      if (!q.solved) this.setFeedback(t('game.watch'));
      NG.Speech.speak(plan.speech);

      try {
        if (this.renderer) await this.renderer.showMeHow(q, plan);
        else await wait(1500);
      } catch (error) {
        // A failed animation must never leave the game stuck.
        console.error('Show me how could not finish.', error);
      }

      if (!this.round || this.round.current !== q || !this.explaining) return; // the child moved on
      this.explaining = false;
      this.setControlsEnabled(!q.solved);
      byId('showMe').disabled = false;
      if (!q.solved) this.setFeedback(t('game.nowTry', { instruction: modeInstruction(q) }));
      this.awardStickers();
    },

    listenAgain() {
      const q = this.round && this.round.current;
      if (q && NG.Screens.current === 'play') {
        NG.Speech.speak(q.solved ? t('game.listenSolved', { spoken: I18n.spokenEquation(q) }) : storyText(q));
      } else {
        NG.Speech.speak(`${byId('prompt').textContent} ${byId('hint').textContent}`);
      }
    },

    next() {
      const q = this.round && this.round.current;
      if (!q || !q.solved) return;
      NG.Sound.play('click');
      if (this.round.isLastQuestion) {
        this.finish();
      } else {
        this.round.advance();
        this.presentQuestion();
      }
    },

    finish() {
      const round = this.round;
      const outcome = NG.Progress.finishRound(round);
      this.awardStickers(false);
      this.explaining = false;
      this.lastResult = { round, outcome, stickers: this.roundStickers };

      this.showResults();
      NG.Celebrations.confetti();
      NG.Sound.play('fanfare');
      NG.Owl.setMood('cheer');

      let spoken = I18n.plural('results.spoken', outcome.stars);
      if (outcome.newlyUnlocked) spoken += t('results.spokenUnlocked', { name: I18n.levelName(outcome.newlyUnlocked) });
      NG.Speech.speak(spoken + t('results.spokenEnd'));
    },

    showResults() {
      const { round, outcome, stickers } = this.lastResult;
      NG.Screens.show('result');
      NG.Screens.renderResults(round, outcome, stickers);
      NG.Hud.idle(t('hud.roundComplete'));
      this.setBubble(t('results.tag'), t('results.prompt'), t('results.hint'));
    },

    /** Redraws whatever is on screen after the language changes. */
    refreshLanguage() {
      NG.Speech.stop();
      switch (NG.Screens.current) {
        case 'levels':
          this.showLevels();
          break;
        case 'play':
          if (this.round) this.presentQuestion({ quiet: true });
          break;
        case 'result':
          if (this.lastResult) this.showResults();
          break;
        default:
          this.showWelcome();
      }
    },

    /** Checks sticker goals; new ones get a toast and are listed on the results screen. */
    awardStickers(announce = true) {
      const fresh = NG.Progress.collectNewStickers();
      if (!fresh.length) return;
      this.roundStickers.push(...fresh);
      if (announce) NG.Celebrations.stickers(fresh);
      else setTimeout(() => NG.Celebrations.stickers(fresh), 1200);
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
