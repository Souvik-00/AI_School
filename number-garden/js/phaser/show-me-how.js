/*
 * Number Garden · "Show me how" player (Phaser)
 * Plays the steps from core/show-me-how-steps.js with tweens.
 */
(function (NG) {
  'use strict';

  function bump(scene, view) {
    scene.tweens.killTweensOf(view.view);
    view.view.setScale(view.baseScale);
    if (NG.Utils.reducedMotion) return;
    scene.tweens.add({ targets: view.view, scale: view.baseScale * 1.3, duration: 140, yoyo: true, ease: 'Quad.Out' });
  }

  /** Objects smaller than this are too close together to keep every badge. */
  const KEEP_BADGES_SIZE = 24;

  function addBadge(scene, model, x, y, label, small = false) {
    const K = NG.PhaserKit;
    const radius = small ? 12 : String(label).length > 2 ? 18 : 15;
    const circle = scene.add.graphics();
    circle.fillStyle(0x6750b2);
    circle.fillCircle(0, 0, radius);
    circle.lineStyle(2, 0xffffff);
    circle.strokeCircle(0, 0, radius);
    const text = K.text(scene, 0, 0, NG.I18n.num(label), small ? 12 : 15, '#ffffff');
    const badge = model.add(scene.add.container(x, y, [circle, text]).setDepth(20));
    NG.PhaserFx.pop(scene, badge);
    return badge;
  }

  async function runStep(scene, model, step, showCaption) {
    const K = NG.PhaserKit;

    switch (step.type) {
      case 'caption':
        showCaption(step.text);
        await K.delay(scene, 300);
        break;

      case 'hideSigns':
        model.signs.forEach((sign) => scene.tweens.add({ targets: sign, alpha: 0, duration: 300 }));
        break;

      case 'move': {
        if (step.sound) NG.Sound.play(step.sound);
        await Promise.all(step.moves.map((move) => {
          const view = model.items[move.id];
          view.baseScale = move.size / view.item.size;
          return K.tween(scene, { targets: view.view, x: move.x, y: move.y, scale: view.baseScale, duration: step.ms, ease: 'Sine.InOut' });
        }));
        break;
      }

      case 'flyAway':
        NG.Sound.play('whoosh');
        await Promise.all(step.ids.map((id, index) => K.tween(scene, {
          targets: model.items[id].view,
          y: '-=170',
          alpha: 0,
          angle: 25,
          delay: Math.min(index * 40, 600),
          duration: 650,
          ease: 'Back.In'
        })));
        break;

      case 'count': {
        const target = model.items[step.id];
        const group = (step.highlight || [step.id]).map((id) => model.items[id]);
        if (step.reveal) group.concat(target).forEach((view) => view.emoji.setAlpha(1));
        group.forEach((view) => bump(scene, view));
        const size = target.item.size * target.baseScale;
        if (step.highlight) {
          // A whole ten was counted: label the end of its row.
          addBadge(scene, model, target.view.x + size * 0.6 + 14, target.view.y, step.label, true);
        } else {
          if ((step.replace || size < KEEP_BADGES_SIZE) && model.lastBadge) model.lastBadge.destroy();
          model.lastBadge = addBadge(scene, model, target.view.x, target.view.y - size * 0.7 - 6, step.label);
        }
        NG.Sound.play('count');
        await K.delay(scene, step.ms);
        break;
      }

      case 'boxLabel': {
        const box = model.boxes[step.box];
        NG.PhaserModelView.drawBox(box.graphics, box.box, model.theme.colors.box, true);
        (step.highlight || []).forEach((id) => bump(scene, model.items[id]));
        if (!step.noBadge) addBadge(scene, model, box.box.x + box.box.w / 2, box.box.y + box.box.h, step.label);
        NG.Sound.play('count');
        await K.delay(scene, step.ms);
        break;
      }

      case 'pause':
        await K.delay(scene, step.ms);
        break;
    }
  }

  NG.PhaserShowMeHow = {
    /**
     * @param isActive    returns false once the board moved on (stop playing)
     * @param showCaption shows a headline at the top of the board
     */
    async play(scene, model, plan, isActive, showCaption) {
      for (const step of plan.steps) {
        if (!isActive()) return false;
        await runStep(scene, model, step, showCaption);
      }
      return isActive();
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
