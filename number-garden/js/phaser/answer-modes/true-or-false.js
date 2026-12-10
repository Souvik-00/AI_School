/*
 * Number Garden · Answer mode "truefalse" (Phaser)
 * Ollie suggests an answer; the child decides if it is true.
 */
(function (NG) {
  'use strict';

  NG.PhaserAnswerModes = NG.PhaserAnswerModes || {};

  const BUTTONS = [
    { value: true, labelKey: 'game.trueLabel', color: 0xb9ecc0, x: 290 },
    { value: false, labelKey: 'game.falseLabel', color: 0xffd0b0, x: 510 }
  ];
  const BUTTON_WIDTH = 190;
  const BUTTON_HEIGHT = 74;

  NG.PhaserAnswerModes.truefalse = {
    create(scene, question, theme, onChoose) {
      const K = NG.PhaserKit;
      let enabled = true;

      const pill = scene.add.graphics().setDepth(6);
      K.roundedBox(pill, 220, 244, 360, 84, { fill: 0xffffff, alpha: 0.95, stroke: 0xe3d7fa, radius: 22, shadow: true });
      const I18n = NG.I18n;
      const intro = K.text(scene, 400, 262, I18n.t('board.ollieSays'), 14, '#6750b2').setDepth(7);
      const equation = K.text(scene, 400, 298, I18n.equation(question.a, question.symbol, question.b, question.claim), 38, '#29344e').setDepth(7);

      const buttons = BUTTONS.map((config, index) => {
        const graphics = scene.add.graphics();
        K.roundedBox(graphics, -BUTTON_WIDTH / 2, -BUTTON_HEIGHT / 2, BUTTON_WIDTH, BUTTON_HEIGHT, { fill: config.color, stroke: 0xffffff, radius: 18, shadow: true });
        const label = K.text(scene, 0, 0, I18n.t(config.labelKey), 28, '#29344e');
        const button = scene.add.container(config.x, 395, [graphics, label]).setSize(BUTTON_WIDTH, BUTTON_HEIGHT).setDepth(10);
        button.setInteractive({ useHandCursor: true });
        button.value = config.value;
        button.on('pointerup', () => {
          if (enabled) onChoose(config.value);
        });

        if (!NG.Utils.reducedMotion) {
          button.setScale(0);
          scene.tweens.add({ targets: button, scale: 1, duration: 380, delay: 250 + index * 120, ease: 'Back.Out' });
        }
        return button;
      });

      return {
        setEnabled(value) {
          enabled = Boolean(value);
        },

        markCorrect(value) {
          enabled = false;
          buttons.forEach((button) => {
            button.disableInteractive();
            if (button.value === value) NG.PhaserFx.pop(scene, button);
            else scene.tweens.add({ targets: button, alpha: 0.4, duration: 300 });
          });

          if (question.claim === question.result) {
            intro.setText(I18n.t('board.ollieRight')).setColor('#248050');
          } else {
            intro.setText(I18n.t('board.notClaim', { claim: question.claim })).setColor('#248050');
            equation.setText(I18n.equation(question.a, question.symbol, question.b, question.result));
          }
          equation.setColor('#248050');
          NG.PhaserFx.pop(scene, equation);
          NG.PhaserFx.starBurst(scene, 400, 286);
        },

        markWrong(value) {
          const button = buttons.find((b) => b.value === value);
          if (button) NG.PhaserFx.wobble(scene, button);
        }
      };
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
