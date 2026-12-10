/*
 * Number Garden · Phaser effects
 * Star bursts, bubble pops, wobbles and bounces.
 */
(function (NG) {
  'use strict';

  const STAR_COLORS = ['#f0ac34', '#bd76d5', '#4d9a68', '#5aa9e6'];

  NG.PhaserFx = {
    starBurst(scene, x, y) {
      if (NG.Utils.reducedMotion) return;
      for (let i = 0; i < 14; i++) {
        const angle = (i / 14) * Math.PI * 2;
        const star = NG.PhaserKit.text(scene, x, y, '★', 22, STAR_COLORS[i % STAR_COLORS.length]).setDepth(50);
        scene.tweens.add({
          targets: star,
          x: x + Math.cos(angle) * 130,
          y: y + Math.sin(angle) * 90,
          alpha: 0,
          angle: 180,
          duration: 760,
          ease: 'Cubic.Out',
          onComplete: () => star.destroy()
        });
      }
    },

    popParticles(scene, x, y) {
      if (NG.Utils.reducedMotion) return;
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2;
        const drop = scene.add.circle(x, y, 6, 0x9fd8ff).setDepth(50);
        scene.tweens.add({
          targets: drop,
          x: x + Math.cos(angle) * 80,
          y: y + Math.sin(angle) * 80,
          scale: 0.2,
          alpha: 0,
          duration: 420,
          ease: 'Quad.Out',
          onComplete: () => drop.destroy()
        });
      }
    },

    /** Side-to-side wobble that never moves the object's position. */
    wobble(scene, target) {
      if (NG.Utils.reducedMotion || !target.active) return;
      scene.tweens.add({ targets: target, angle: { from: -10, to: 10 }, duration: 90, yoyo: true, repeat: 2, onComplete: () => target.setAngle(0) });
    },

    /** Quick grow-and-settle, e.g. when a value appears. */
    pop(scene, target) {
      if (NG.Utils.reducedMotion || !target.active) return;
      target.setScale(1.6);
      scene.tweens.add({ targets: target, scale: 1, duration: 380, ease: 'Back.Out' });
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
