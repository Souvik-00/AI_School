/*
 * Number Garden · Picture panel (Phaser)
 * Draws the layout from core/model-layout.js: the panel, group boxes
 * with their emoji tabs, "+" / "→" signs, and every counted object.
 */
(function (NG) {
  'use strict';

  function drawBox(graphics, box, color, highlighted) {
    graphics.clear();
    graphics.fillStyle(highlighted ? 0xfff3b0 : 0xffffff, highlighted ? 1 : 0.82);
    graphics.fillRoundedRect(box.x, box.y, box.w, box.h, 14);
    graphics.lineStyle(highlighted ? 4 : 2.5, highlighted ? 0xf0ac34 : color, 1);
    graphics.strokeRoundedRect(box.x, box.y, box.w, box.h, 14);
  }

  NG.PhaserModelView = {
    drawBox,

    draw(scene, question, theme, layout) {
      const K = NG.PhaserKit;
      const objects = [];
      const keep = (object) => {
        objects.push(object);
        return object;
      };

      const panel = keep(scene.add.graphics().setDepth(1));
      const P = layout.panel;
      K.roundedBox(panel, P.x, P.y, P.w, P.h, { fill: theme.colors.panel, alpha: 0.95, stroke: 0xffffff, radius: 20, shadow: true });

      const boxes = layout.boxes.map((box) => {
        const graphics = keep(scene.add.graphics().setDepth(2));
        drawBox(graphics, box, theme.colors.box, false);

        const tabBackground = keep(scene.add.graphics().setDepth(3));
        tabBackground.fillStyle(0xffffff);
        tabBackground.fillCircle(box.x + box.w / 2, box.y, 15);
        tabBackground.lineStyle(2, theme.colors.box);
        tabBackground.strokeCircle(box.x + box.w / 2, box.y, 15);
        keep(K.text(scene, box.x + box.w / 2, box.y, box.tab, 16).setDepth(4));

        return { box, graphics };
      });

      const signs = layout.signs.map((sign) => keep(K.text(scene, sign.x, sign.y, sign.text, 44, '#6750b2').setDepth(3)));

      const items = layout.items.map((item) => {
        const emoji = K.text(scene, 0, 0, theme.item, item.size);
        const parts = [emoji];
        let cross = null;

        if (item.state === 'removed') {
          emoji.setAlpha(0.5);
          cross = K.text(scene, 0, 0, '✕', Math.round(item.size * 0.95), '#d1495b');
          parts.push(cross);
        } else if (item.state === 'ghost') {
          emoji.setAlpha(0.22);
        }

        const view = keep(scene.add.container(item.x, item.y, parts).setDepth(5));
        return { item, view, emoji, cross, baseScale: 1 };
      });

      return {
        layout,
        theme,
        boxes,
        signs,
        items,
        add: keep,
        destroy() {
          objects.forEach((object) => {
            scene.tweens.killTweensOf(object);
            object.destroy();
          });
          objects.length = 0;
        }
      };
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
