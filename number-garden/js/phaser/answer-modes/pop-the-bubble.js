/*
 * Number Garden · Answer mode "bubble" (Phaser)
 * Numbers float inside bubbles; tap the bubble with the answer to pop it.
 */
(function (NG) {
  'use strict';

  NG.PhaserAnswerModes = NG.PhaserAnswerModes || {};

  const RADIUS = 50;
  const SPACING = 170;
  const BUBBLE_Y = 378;

  function drawBubble(graphics, tint) {
    graphics.clear();
    graphics.fillStyle(tint, 0.6);
    graphics.fillCircle(0, 0, RADIUS);
    graphics.lineStyle(3, 0xffffff, 0.95);
    graphics.strokeCircle(0, 0, RADIUS);
    graphics.fillStyle(0xffffff, 0.85);
    graphics.fillEllipse(-18, -24, 24, 12);
  }

  NG.PhaserAnswerModes.bubble = {
    create(scene, question, theme, onChoose) {
      const K = NG.PhaserKit;
      let enabled = true;

      const pill = scene.add.graphics().setDepth(6);
      K.roundedBox(pill, 270, 246, 260, 58, { fill: 0xffffff, alpha: 0.94, stroke: 0xe3d7fa, radius: 29, shadow: true });
      const I18n = NG.I18n;
      const equation = K.text(scene, 400, 275, I18n.equation(question.a, question.symbol, question.b, '?'), 32, '#29344e').setDepth(7);

      const startX = 400 - ((question.options.length - 1) * SPACING) / 2;
      const bubbles = question.options.map((value, index) => {
        const x = startX + index * SPACING;
        const graphics = scene.add.graphics();
        drawBubble(graphics, 0xbfe6ff);
        const label = K.text(scene, 0, 0, I18n.num(value), String(value).length > 2 ? 30 : 38, '#21406b');
        const bubble = scene.add.container(x, BUBBLE_Y, [graphics, label]).setSize(RADIUS * 2, RADIUS * 2).setDepth(10);
        bubble.setInteractive({ useHandCursor: true });
        Object.assign(bubble, { value, graphics });

        bubble.on('pointerup', () => {
          if (enabled) onChoose(value);
        });

        if (!NG.Utils.reducedMotion) {
          bubble.setScale(0);
          scene.tweens.add({ targets: bubble, scale: 1, duration: 380, delay: 200 + index * 110, ease: 'Back.Out' });
          scene.tweens.add({ targets: bubble, y: BUBBLE_Y - 14, duration: 1300 + index * 260, delay: index * 150, yoyo: true, repeat: -1, ease: 'Sine.InOut' });
        }
        return bubble;
      });

      return {
        setEnabled(value) {
          enabled = Boolean(value);
        },

        markCorrect(value) {
          enabled = false;
          bubbles.forEach((bubble) => {
            bubble.disableInteractive();
            if (bubble.value === value) {
              scene.tweens.killTweensOf(bubble);
              NG.Sound.play('pop');
              NG.PhaserFx.popParticles(scene, bubble.x, bubble.y);
              K.tween(scene, { targets: bubble, scale: 1.6, alpha: 0, duration: 220 }).then(() => bubble.setVisible(false));
            } else {
              scene.tweens.add({ targets: bubble, alpha: 0.3, duration: 300 });
            }
          });
          equation.setText(I18n.equation(question.a, question.symbol, question.b, value)).setColor('#248050');
          NG.PhaserFx.pop(scene, equation);
          NG.PhaserFx.starBurst(scene, 400, 275);
        },

        markWrong(value) {
          const bubble = bubbles.find((b) => b.value === value);
          if (!bubble) return;
          drawBubble(bubble.graphics, 0xffb8a8);
          NG.PhaserFx.wobble(scene, bubble);
          scene.time.delayedCall(800, () => {
            if (bubble.active && enabled) drawBubble(bubble.graphics, 0xbfe6ff);
          });
        }
      };
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
