/*
 * Number Garden · Screens
 * ------------------------------------------------------------
 * Switches between the start screen, level map, game and results,
 * and fills the level map and results screen.
 */
(function (NG) {
  'use strict';

  const { byId, element } = NG.Utils;

  const PANELS = {
    start: 'startPanel',
    levels: 'levelPanel',
    play: 'playPanel',
    result: 'resultPanel'
  };

  const I18n = NG.I18n;
  const t = (key, params) => I18n.t(key, params);

  NG.Screens = {
    current: 'start',

    show(name) {
      Object.entries(PANELS).forEach(([key, id]) => {
        byId(id).hidden = key !== name;
      });
      this.current = name;
      document.body.dataset.screen = name;
    },

    renderLevels(onPick) {
      const list = byId('levelList');
      list.replaceChildren();

      NG.LEVELS.forEach((level, index) => {
        const unlocked = NG.Progress.isLevelUnlocked(level.id);
        const stars = NG.Progress.levelStars(level.id);

        const card = element('button', 'level-card' + (unlocked ? '' : ' locked'));
        card.type = 'button';
        card.disabled = !unlocked;
        card.style.setProperty('--delay', `${index * 80}ms`);

        const badge = element('span', 'level-emoji', unlocked ? level.emoji : '🔒');
        badge.setAttribute('aria-hidden', 'true');

        const name = I18n.levelName(level);
        const ages = I18n.levelAges(level);
        const text = element('span', 'level-text');
        text.append(
          element('strong', '', t('levels.label', { n: level.id, name })),
          element('small', 'level-ages', ages),
          element('small', '', I18n.levelSummary(level))
        );

        let status;
        if (unlocked) {
          status = element('span', 'level-stars', stars ? t('levels.stars', { n: stars }) : t('levels.new'));
        } else {
          const previous = NG.LEVELS[index - 1];
          const needed = NG.STARS_TO_UNLOCK_NEXT - NG.Progress.levelStars(previous.id);
          status = element('span', 'level-lock', t('levels.lock', { n: needed, name: I18n.levelName(previous) }));
        }

        card.append(badge, text, status);
        card.setAttribute('aria-label', unlocked
          ? t('levels.ariaOpen', { n: level.id, name, ages, stars })
          : t('levels.ariaLocked', { n: level.id, name }));
        card.addEventListener('click', () => onPick(level.id));

        const item = element('li');
        item.append(card);
        list.append(item);
      });
    },

    renderResults(round, outcome, newStickers) {
      byId('resultTitle').textContent = t(`results.titles.${outcome.stars}`);

      const starRow = byId('roundStars');
      starRow.replaceChildren();
      for (let i = 1; i <= 3; i++) {
        const star = element('span', i <= outcome.stars ? 'star earned' : 'star', '★');
        star.style.setProperty('--delay', `${300 + i * 250}ms`);
        starRow.append(star);
      }
      starRow.setAttribute('aria-label', t('results.starsAria', { n: outcome.stars, max: 3 }));

      let message = t('results.text', { first: round.firstTry, total: round.total });
      if (outcome.newlyUnlocked) {
        message += t('results.unlocked', { n: outcome.newlyUnlocked.id, name: I18n.levelName(outcome.newlyUnlocked) });
      }
      byId('resultText').textContent = message;

      byId('firstTry').textContent = `${I18n.num(round.firstTry)}/${I18n.num(round.total)}`;
      byId('retryCount').textContent = I18n.num(round.extraTries);
      byId('bestStreak').textContent = I18n.num(round.bestStreak);

      const nextButton = byId('nextLevel');
      nextButton.hidden = !outcome.nextLevel;
      if (outcome.nextLevel) {
        nextButton.textContent = t('buttons.nextLevel', { n: outcome.nextLevel.id, name: I18n.levelName(outcome.nextLevel) });
      }

      const stickerBox = byId('newStickers');
      stickerBox.replaceChildren();
      stickerBox.hidden = newStickers.length === 0;
      if (newStickers.length) {
        stickerBox.append(element('p', 'new-stickers-title', t('results.newStickers')));
        newStickers.forEach((sticker) => {
          const chip = element('span', 'sticker-chip', `${sticker.emoji} ${I18n.stickerText(sticker).name}`);
          stickerBox.append(chip);
        });
      }
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
