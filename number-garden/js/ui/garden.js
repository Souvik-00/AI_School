/*
 * Number Garden · My garden
 * Every correct answer grows a flower. Every 10 flowers become a tree.
 */
(function (NG) {
  'use strict';

  const { byId, element } = NG.Utils;
  const FLOWERS = ['🌷', '🌻', '🌼', '🌸', '🌺', '🌹', '💐'];
  const FLOWERS_PER_TREE = 10;

  NG.Garden = {
    open() {
      const flowers = NG.Storage.data.flowers;
      const trees = Math.floor(flowers / FLOWERS_PER_TREE);
      const looseFlowers = flowers % FLOWERS_PER_TREE;
      const view = byId('gardenView');
      view.replaceChildren();

      if (flowers === 0) {
        view.append(element('p', 'garden-empty', NG.I18n.t('garden.empty')));
      } else {
        for (let i = 0; i < trees; i++) {
          const tree = element('span', 'garden-plant tree', '🌳');
          tree.style.setProperty('--delay', `${Math.min(i, 30) * 40}ms`);
          view.append(tree);
        }
        for (let i = 0; i < looseFlowers; i++) {
          const flower = element('span', 'garden-plant', FLOWERS[i % FLOWERS.length]);
          flower.style.setProperty('--delay', `${(Math.min(trees, 30) + i) * 40}ms`);
          view.append(flower);
        }
      }

      const I18n = NG.I18n;
      byId('gardenSummary').textContent =
        I18n.plural('garden.summary', flowers) +
        (trees ? I18n.plural('garden.trees', trees) : '') +
        I18n.t('garden.rule', { n: FLOWERS_PER_TREE });

      NG.Dialogs.open('gardenDialog');
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
