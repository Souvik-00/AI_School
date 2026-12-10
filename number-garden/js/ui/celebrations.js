/*
 * Number Garden · Celebrations
 * Confetti, pop-up messages (toasts) and the streak banner.
 * All of them are skipped or kept simple when reduced motion is on.
 */
(function (NG) {
  'use strict';

  const { byId, element } = NG.Utils;
  const CONFETTI_COLORS = ['#f0ac34', '#bd76d5', '#4d9a68', '#5aa9e6', '#f2789f', '#ffd66c'];

  NG.Celebrations = {
    /** Shows a short message at the bottom of the screen. */
    toast(message) {
      const area = byId('toastArea');
      const toast = element('div', 'toast', message);
      area.append(toast);
      setTimeout(() => toast.classList.add('leaving'), 3200);
      setTimeout(() => toast.remove(), 3700);
    },

    stickers(list) {
      list.forEach((sticker, index) => {
        setTimeout(() => {
          NG.Sound.play('sticker');
          this.toast(NG.I18n.t('stickers.toast', { emoji: sticker.emoji, name: NG.I18n.stickerText(sticker).name }));
        }, index * 900);
      });
    },

    /** Big "3 in a row!" message over the game board. */
    banner(text) {
      const banner = byId('streakBanner');
      banner.textContent = text;
      banner.hidden = false;
      banner.classList.remove('show');
      void banner.offsetWidth;
      banner.classList.add('show');
      clearTimeout(this.bannerTimer);
      this.bannerTimer = setTimeout(() => {
        banner.hidden = true;
        banner.classList.remove('show');
      }, 1700);
    },

    confetti() {
      if (NG.Utils.reducedMotion) return;
      const layer = byId('confetti');
      layer.replaceChildren();

      for (let i = 0; i < 90; i++) {
        const piece = element('span', 'confetti-piece');
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
        piece.style.setProperty('--delay', `${Math.random() * 0.8}s`);
        piece.style.setProperty('--drift', `${(Math.random() - 0.5) * 160}px`);
        piece.style.setProperty('--spin', `${Math.random() * 720 - 360}deg`);
        layer.append(piece);
      }
      setTimeout(() => layer.replaceChildren(), 4200);
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
