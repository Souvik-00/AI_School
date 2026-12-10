/*
 * Number Garden · Progress bar ("garden path")
 * ------------------------------------------------------------
 * One slot per question: a seed (·), the current question (🌱),
 * and a flower once it is solved.
 */
(function (NG) {
  'use strict';

  const { byId, element } = NG.Utils;
  const FLOWERS = ['🌷', '🌻', '🌼', '🌸', '🌺'];

  NG.Hud = {
    init() {
      this.path = byId('gardenPath');
      this.label = byId('progressLabel');
      this.starCount = byId('starCount');
      this.streak = byId('streakCount');
      this.slots = [];
    },

    build(total) {
      this.path.replaceChildren();
      this.slots = [];
      for (let i = 0; i < total; i++) {
        const slot = element('span', 'slot', '·');
        this.path.append(slot);
        this.slots.push(slot);
      }
      this.path.setAttribute('aria-valuemax', String(total));
    },

    /** Shows a resting state outside of a round. */
    idle(text) {
      this.label.textContent = text;
      this.starCount.textContent = `🌼 ${NG.I18n.num(NG.Storage.data.flowers)}`;
      this.starCount.title = NG.I18n.t('hud.flowersTitle');
      this.streak.hidden = true;
      this.path.hidden = true;
    },

    update(round) {
      if (this.slots.length !== round.total) this.build(round.total);
      this.path.hidden = false;

      const solved = round.solvedCount;
      const I18n = NG.I18n;
      this.label.textContent = I18n.t('hud.question', { n: round.index + 1, total: round.total });
      this.starCount.textContent = `⭐ ${I18n.num(solved)} / ${I18n.num(round.total)}`;
      this.starCount.title = I18n.t('hud.solvedTitle');
      this.path.setAttribute('aria-valuenow', String(solved));

      this.streak.hidden = round.streak < 2;
      this.streak.textContent = I18n.t('hud.streak', { n: round.streak });

      this.slots.forEach((slot, i) => {
        const question = round.questions[i];
        if (question && question.solved) {
          slot.textContent = FLOWERS[i % FLOWERS.length];
          slot.className = 'slot bloom' + (question.firstTry ? '' : ' helped');
        } else if (i === round.index) {
          slot.textContent = '🌱';
          slot.className = 'slot current';
        } else {
          slot.textContent = '·';
          slot.className = 'slot';
        }
      });
    },

    /** Plays the "flower grows" animation on one slot. */
    grow(index) {
      const slot = this.slots[index];
      if (!slot) return;
      slot.classList.remove('grow');
      void slot.offsetWidth;
      slot.classList.add('grow');
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
