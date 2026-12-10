/*
 * Number Garden · Phaser drawing helpers
 * Small wrappers used by every Phaser file. Phaser itself is only
 * touched when these functions run, so this file can load before Phaser.
 */
(function (NG) {
  'use strict';

  // Includes Hindi (Devanagari) and Bengali fonts so local text and digits draw correctly.
  const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, "Noto Sans Devanagari", "Noto Sans Bengali", "Nirmala UI", "Kohinoor Devanagari", "Kohinoor Bangla", "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';

  NG.PhaserKit = {
    FONT,

    /** Centred bold text (also used for emoji). */
    text(scene, x, y, value, size = 22, color = '#29344e', extraStyle = {}) {
      return scene.add
        .text(x, y, String(value), {
          fontFamily: FONT,
          fontSize: `${size}px`,
          fontStyle: 'bold',
          color,
          align: 'center',
          padding: { x: 2, y: 4 },
          resolution: 2,
          ...extraStyle
        })
        .setOrigin(0.5);
    },

    /** Rounded rectangle with an optional soft shadow and outline. */
    roundedBox(graphics, x, y, w, h, options = {}) {
      const { fill = 0xffffff, alpha = 1, stroke = null, strokeWidth = 3, radius = 16, shadow = false } = options;
      if (shadow) {
        graphics.fillStyle(0x000000, 0.1);
        graphics.fillRoundedRect(x, y + 4, w, h, radius);
      }
      graphics.fillStyle(fill, alpha);
      graphics.fillRoundedRect(x, y, w, h, radius);
      if (stroke !== null) {
        graphics.lineStyle(strokeWidth, stroke, 1);
        graphics.strokeRoundedRect(x, y, w, h, radius);
      }
    },

    /** Runs a tween and resolves when it finishes (instantly with reduced motion). */
    tween(scene, config) {
      return new Promise((resolve) => {
        scene.tweens.add({
          ...config,
          duration: NG.Utils.reducedMotion ? 1 : config.duration,
          delay: NG.Utils.reducedMotion ? 0 : config.delay || 0,
          onComplete: () => resolve()
        });
      });
    },

    /**
     * Waits using the real clock, not Phaser's game clock. On slow devices
     * Phaser's clock can almost stop (it ignores very long frames), which
     * would make lessons crawl; the real clock keeps the pace steady.
     */
    delay(scene, ms) {
      return NG.Utils.wait(ms);
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
