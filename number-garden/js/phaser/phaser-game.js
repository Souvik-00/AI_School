/*
 * Number Garden · Phaser game board
 * ------------------------------------------------------------
 * Creates the Phaser game and exposes the same "renderer" interface
 * as the HTML fallback, so the game controller can use either:
 *
 *   showQuestion(question)        draw a new question
 *   markCorrect(value) / markWrong(value)
 *   setEnabled(boolean)           allow or block answering
 *   showMeHow(question, plan)     play the animated explanation (Promise)
 *   refresh()                     re-measure after the board is shown
 */
(function (NG) {
  'use strict';

  NG.PhaserRenderer = {
    /**
     * @param host      element that will hold the canvas
     * @param onChoose  called when the child picks an answer
     * @param onReady   called with the renderer once Phaser has started
     */
    create(host, { onChoose, onReady }) {
      const Phaser = window.Phaser;
      const K = NG.PhaserKit;
      const { BOARD } = NG.Layout;

      let scene = null;
      let questionToken = 0;
      let lessonToken = 0;
      let currentQuestion = null;
      let currentTheme = null;
      let model = null;
      let answer = null;
      let caption = null;

      /* ---------- board header: theme name and lesson caption ---------- */

      function drawThemeChip(theme) {
        const name = NG.I18n.themeText(theme.id, 'name');
        const text = K.text(scene, 30, 22, `${theme.emoji} ${name}`, 16, '#3d3366').setOrigin(0, 0.5).setDepth(9);
        const chip = scene.add.graphics().setDepth(8);
        K.roundedBox(chip, 16, 6, text.width + 28, 32, { fill: 0xffffff, alpha: 0.92, radius: 16 });
      }

      function createCaption() {
        const background = scene.add.graphics().setDepth(40).setVisible(false);
        const text = K.text(scene, BOARD.width / 2, 22, '', 18, '#ffffff').setDepth(41).setVisible(false);
        return {
          show(message) {
            text.setText(message).setVisible(true);
            const width = text.width + 36;
            background.clear();
            K.roundedBox(background, BOARD.width / 2 - width / 2, 5, width, 34, { fill: 0x6750b2, alpha: 0.96, radius: 17 });
            background.setVisible(true);
            NG.PhaserFx.pop(scene, text);
          }
        };
      }

      function drawModel(question, animateIn) {
        const layout = NG.Layout.compute(question, currentTheme);
        model = NG.PhaserModelView.draw(scene, question, currentTheme, layout);

        if (animateIn && !NG.Utils.reducedMotion) {
          model.items.forEach((view, index) => {
            view.view.setScale(0);
            scene.tweens.add({ targets: view.view, scale: 1, delay: Math.min(index * 22, 650), duration: 260, ease: 'Back.Out' });
          });
        }
      }

      /* ---------- the renderer interface ---------- */

      const renderer = {
        kind: 'phaser',
        game: null,

        showQuestion(question) {
          if (!scene) return;
          questionToken++;
          currentQuestion = question;
          currentTheme = NG.getTheme(question.themeId);

          scene.tweens.killAll();
          scene.time.removeAllEvents();
          scene.children.removeAll(true);

          NG.PhaserBackdrops.draw(scene, currentTheme);
          drawThemeChip(currentTheme);
          caption = createCaption();
          drawModel(question, true);
          answer = NG.PhaserAnswerModes[question.mode].create(scene, question, currentTheme, onChoose);
        },

        markCorrect(value) {
          if (answer) answer.markCorrect(value);
        },

        markWrong(value) {
          if (answer) answer.markWrong(value);
        },

        setEnabled(value) {
          if (answer) answer.setEnabled(value);
        },

        async showMeHow(question, plan) {
          if (!scene || question !== currentQuestion) return false;
          const myQuestion = questionToken;
          const myLesson = ++lessonToken;
          const isActive = () => myQuestion === questionToken && myLesson === lessonToken;

          // Start from a fresh picture so the lesson can be replayed.
          model.destroy();
          drawModel(question, false);
          return NG.PhaserShowMeHow.play(scene, model, plan, isActive, (text) => caption.show(text));
        },

        refresh() {
          if (renderer.game) renderer.game.scale.refresh();
        }
      };

      class GardenScene extends Phaser.Scene {
        constructor() {
          super('Garden');
        }

        create() {
          scene = this;
          this.input.dragDistanceThreshold = 8;
          onReady(renderer);
        }
      }

      host.replaceChildren();
      renderer.game = new Phaser.Game({
        type: Phaser.AUTO,
        parent: host,
        width: BOARD.width,
        height: BOARD.height,
        backgroundColor: '#dff3fc',
        scene: [GardenScene],
        scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
        render: { antialias: true },
        input: { activePointers: 2 },
        audio: { noAudio: true },
        banner: false
      });

      return renderer;
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
