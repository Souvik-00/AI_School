/*
 * Number Garden · Answer mode "missing" (Phaser)
 * Shows "a + [ ] = result" and the child drags the missing number in.
 */
(function (NG) {
  'use strict';

  NG.PhaserAnswerModes = NG.PhaserAnswerModes || {};

  const SLOT_WIDTH = 96;
  const SLOT_HEIGHT = 68;
  const GAP = 18;
  const CENTER_Y = 290;

  NG.PhaserAnswerModes.missing = {
    create(scene, question, theme, onChoose) {
      const K = NG.PhaserKit;
      const num = (value) => NG.I18n.num(value);
      const tokens = [num(question.a), question.symbol, null, '=', num(question.result)];
      const texts = tokens.map((token) => (token === null ? null : K.text(scene, 0, CENTER_Y, token, 46, '#29344e').setDepth(7)));

      const totalWidth = texts.reduce((sum, text) => sum + (text ? text.width : SLOT_WIDTH), 0) + GAP * (tokens.length - 1);
      let cursor = 400 - totalWidth / 2;

      const background = scene.add.graphics().setDepth(6);
      K.roundedBox(background, cursor - 24, CENTER_Y - 42, totalWidth + 48, 84, { fill: 0xffffff, alpha: 0.94, stroke: 0xe3d7fa, radius: 22, shadow: true });

      let slot = null;
      texts.forEach((text) => {
        if (text) {
          text.x = cursor + text.width / 2;
          cursor += text.width + GAP;
        } else {
          slot = { x: cursor, y: CENTER_Y - SLOT_HEIGHT / 2, w: SLOT_WIDTH, h: SLOT_HEIGHT };
          cursor += SLOT_WIDTH + GAP;
        }
      });

      const slotGraphics = scene.add.graphics().setDepth(7);
      const drawSlot = (state) => {
        const fill = state === 'good' ? 0xd3f1c9 : 0xf4efff;
        const line = state === 'good' ? 0x4f9d61 : state === 'bad' ? 0xe0864a : 0x947dce;
        slotGraphics.clear();
        K.roundedBox(slotGraphics, slot.x, slot.y, slot.w, slot.h, { fill, stroke: line, strokeWidth: 4, radius: 14 });
      };
      drawSlot('idle');
      const slotText = K.text(scene, slot.x + slot.w / 2, CENTER_Y, '?', 42, '#6750b2').setDepth(8);

      if (!NG.Utils.reducedMotion) {
        scene.tweens.add({ targets: slotText, scale: 1.15, duration: 650, yoyo: true, repeat: -1, ease: 'Sine.InOut' });
      }

      const cards = NG.PhaserDragCards.create(scene, question.options, { dropRect: slot, onChoose });

      return {
        setEnabled: (value) => cards.setEnabled(value),

        markCorrect(value) {
          drawSlot('good');
          scene.tweens.killTweensOf(slotText);
          slotText.setText(num(value)).setColor('#248050').setScale(1);
          cards.markCorrect(value);
          NG.PhaserFx.pop(scene, slotText);
          NG.PhaserFx.starBurst(scene, slot.x + slot.w / 2, CENTER_Y);
        },

        markWrong(value) {
          cards.markWrong(value);
          drawSlot('bad');
          scene.time.delayedCall(900, () => {
            if (!cards.solved && slotGraphics.active) drawSlot('idle');
          });
        }
      };
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
