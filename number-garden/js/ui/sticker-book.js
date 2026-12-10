/*
 * Number Garden · Sticker book
 * Shows every sticker; ones not yet earned appear faded with their goal.
 */
(function (NG) {
  'use strict';

  const { byId, element } = NG.Utils;

  NG.StickerBook = {
    open() {
      const earnedIds = NG.Storage.data.stickers;
      const grid = byId('stickerGrid');
      grid.replaceChildren();

      const I18n = NG.I18n;
      NG.STICKERS.forEach((sticker) => {
        const earned = earnedIds.includes(sticker.id);
        const { name, description } = I18n.stickerText(sticker);
        const card = element('li', 'sticker' + (earned ? ' earned' : ' locked'));
        const emoji = element('span', 'sticker-emoji', sticker.emoji);
        emoji.setAttribute('aria-hidden', 'true');
        card.append(
          emoji,
          element('strong', '', name),
          element('small', '', earned ? I18n.t('stickers.collected') : description)
        );
        card.setAttribute('aria-label', earned
          ? I18n.t('stickers.ariaGot', { name })
          : I18n.t('stickers.ariaNot', { name, description }));
        grid.append(card);
      });

      const count = NG.STICKERS.filter((sticker) => earnedIds.includes(sticker.id)).length;
      byId('stickerSummary').textContent = I18n.t('stickers.summary', { n: count, total: NG.STICKERS.length });
      NG.Dialogs.open('stickerDialog');
    }
  };

  /** Small helper for <dialog> elements, with a fallback for old browsers. */
  NG.Dialogs = {
    open(id) {
      const dialog = byId(id);
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    },

    close(id) {
      const dialog = byId(id);
      if (typeof dialog.close === 'function') dialog.close();
      else dialog.removeAttribute('open');
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
