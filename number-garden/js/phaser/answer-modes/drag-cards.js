/*
 * Number Garden · Draggable number cards (Phaser)
 * Shared by the "drag to basket" and "missing number" answer modes.
 * A card can be dragged onto the drop area or simply tapped.
 */
(function (NG) {
  'use strict';

  const CARD_COLORS = [0xffd98c, 0xb4dcff, 0xe5d5ff, 0xc9f0c0];
  const CARD_WIDTH = 132;
  const CARD_HEIGHT = 72;
  const TAP_DISTANCE = 10;

  NG.PhaserDragCards = {
    /**
     * @param values   numbers shown on the cards
     * @param dropRect { x, y, w, h } area that accepts a dropped card
     * @param onChoose called with the chosen value
     */
    create(scene, values, { dropRect, onChoose, y = 392 }) {
      const K = NG.PhaserKit;
      const spacing = 180;
      const startX = 400 - ((values.length - 1) * spacing) / 2;
      let enabled = true;
      let solved = false;

      const isOverDropArea = (card) =>
        card.x > dropRect.x - 30 && card.x < dropRect.x + dropRect.w + 30 &&
        card.y > dropRect.y - 30 && card.y < dropRect.y + dropRect.h + 40;

      const api = {
        cards: [],

        get solved() {
          return solved;
        },

        setEnabled(value) {
          enabled = Boolean(value) && !solved;
        },

        returnCard(card) {
          scene.tweens.killTweensOf(card);
          card.setDepth(10);
          K.tween(scene, { targets: card, x: card.homeX, y: card.homeY, scale: 1, duration: 220, ease: 'Back.Out' });
        },

        markCorrect(value) {
          solved = true;
          enabled = false;
          api.cards.forEach((card) => {
            card.disableInteractive();
            scene.tweens.killTweensOf(card);
            if (card.value === value) {
              card.setVisible(false);
            } else {
              card.setPosition(card.homeX, card.homeY).setScale(1).setAlpha(0.45);
            }
          });
        },

        markWrong(value) {
          const card = api.cards.find((c) => c.value === value);
          if (!card) return;
          api.returnCard(card);
          NG.PhaserFx.wobble(scene, card);
        }
      };

      api.cards = values.map((value, index) => {
        const x = startX + index * spacing;
        const background = scene.add.graphics();
        background.fillStyle(0x000000, 0.14);
        background.fillRoundedRect(-CARD_WIDTH / 2, -CARD_HEIGHT / 2 + 6, CARD_WIDTH, CARD_HEIGHT, 16);
        background.fillStyle(CARD_COLORS[index % CARD_COLORS.length]);
        background.fillRoundedRect(-CARD_WIDTH / 2, -CARD_HEIGHT / 2, CARD_WIDTH, CARD_HEIGHT, 16);
        background.lineStyle(3, 0xffffff);
        background.strokeRoundedRect(-CARD_WIDTH / 2, -CARD_HEIGHT / 2, CARD_WIDTH, CARD_HEIGHT, 16);

        const label = K.text(scene, 0, 0, NG.I18n.num(value), String(value).length > 2 ? 36 : 44);
        const card = scene.add.container(x, y, [background, label]).setSize(CARD_WIDTH, CARD_HEIGHT + 8).setDepth(10);
        card.setInteractive({ useHandCursor: true, draggable: true });
        Object.assign(card, { value, homeX: x, homeY: y, wasDragged: false, downX: 0, downY: 0 });

        // Cards slide up into place when the question appears.
        if (!NG.Utils.reducedMotion) {
          card.y = y + 90;
          scene.tweens.add({ targets: card, y, duration: 420, delay: 250 + index * 90, ease: 'Back.Out' });
        }

        card.on('pointerdown', (pointer) => {
          card.wasDragged = false;
          card.downX = pointer.x;
          card.downY = pointer.y;
        });

        card.on('dragstart', () => {
          if (!enabled) return;
          card.wasDragged = true;
          scene.tweens.killTweensOf(card);
          card.setDepth(30).setScale(1.08).setAngle(0);
          NG.Sound.play('click');
        });

        card.on('drag', (pointer, dragX, dragY) => {
          if (enabled && card.wasDragged) card.setPosition(dragX, dragY);
        });

        card.on('dragend', () => {
          if (!card.wasDragged) return;
          if (enabled && isOverDropArea(card)) {
            onChoose(value);
            // If the game ignored the answer, put the card back.
            if (!solved && !scene.tweens.isTweening(card)) api.returnCard(card);
          } else {
            api.returnCard(card);
          }
        });

        // A tap (press and release without dragging) also chooses the card.
        card.on('pointerup', (pointer) => {
          if (enabled && !card.wasDragged && Math.hypot(pointer.x - card.downX, pointer.y - card.downY) < TAP_DISTANCE) {
            onChoose(value);
          }
        });

        return card;
      });

      return api;
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
