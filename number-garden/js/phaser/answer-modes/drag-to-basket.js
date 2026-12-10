/*
 * Number Garden · Answer mode "drag" (Phaser)
 * Drag the right number card into the theme's answer box.
 */
(function (NG) {
  'use strict';

  NG.PhaserAnswerModes = NG.PhaserAnswerModes || {};

  NG.PhaserAnswerModes.drag = {
    create(scene, question, theme, onChoose) {
      const K = NG.PhaserKit;
      const rect = { x: 280, y: 248, w: 240, h: 86 };

      const box = scene.add.graphics().setDepth(6);
      const drawBox = (state) => {
        const fill = state === 'good' ? 0xd3f1c9 : 0xfffdf7;
        const line = state === 'good' ? 0x4f9d61 : state === 'bad' ? 0xe0864a : 0x947dce;
        box.clear();
        K.roundedBox(box, rect.x, rect.y, rect.w, rect.h, { fill, stroke: line, strokeWidth: 4, radius: 20, shadow: true });
      };
      drawBox('idle');

      const icon = K.text(scene, rect.x + 50, rect.y + rect.h / 2, theme.container, 42).setDepth(7);
      const t = (key) => NG.I18n.t(key);
      const label = K.text(scene, rect.x + 160, rect.y + 24, t('board.answer'), 14, '#6750b2').setDepth(7);
      const valueText = K.text(scene, rect.x + 160, rect.y + 57, '?', 38, '#6750b2').setDepth(7);

      if (!NG.Utils.reducedMotion) {
        scene.tweens.add({ targets: icon, scale: 1.12, duration: 700, yoyo: true, repeat: -1, ease: 'Sine.InOut' });
      }

      const cards = NG.PhaserDragCards.create(scene, question.options, { dropRect: rect, onChoose });

      return {
        setEnabled: (value) => cards.setEnabled(value),

        markCorrect(value) {
          drawBox('good');
          label.setText(t('board.wellDone')).setColor('#248050');
          valueText.setText(NG.I18n.num(value)).setColor('#248050');
          scene.tweens.killTweensOf(icon);
          icon.setScale(1);
          cards.markCorrect(value);
          NG.PhaserFx.pop(scene, valueText);
          NG.PhaserFx.starBurst(scene, rect.x + rect.w / 2, rect.y + rect.h / 2);
        },

        markWrong(value) {
          cards.markWrong(value);
          drawBox('bad');
          label.setText(t('board.tryAgain')).setColor('#9a531e');
          scene.time.delayedCall(900, () => {
            if (cards.solved || !label.active) return;
            drawBox('idle');
            label.setText(t('board.answer')).setColor('#6750b2');
          });
        }
      };
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
