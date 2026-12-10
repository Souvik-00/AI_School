/*
 * Number Garden · Backgrounds
 * ------------------------------------------------------------
 * One painter per theme (theme.backdrop). The picture panel covers
 * the middle of the board, so scenery sits along the top edge and in
 * the lower half around the answer area.
 */
(function (NG) {
  'use strict';

  const W = 800;
  const H = 450;

  /* ---------- shared pieces ---------- */

  function fill(g, color) {
    g.fillStyle(color);
    g.fillRect(0, 0, W, H);
  }

  function sun(g, x, y, r = 22) {
    g.fillStyle(0xffe27a, 0.45);
    g.fillCircle(x, y, r + 10);
    g.fillStyle(0xffd75e);
    g.fillCircle(x, y, r);
  }

  function cloud(g, x, y, scale = 1) {
    g.fillStyle(0xffffff, 0.92);
    g.fillEllipse(x, y, 70 * scale, 24 * scale);
    g.fillCircle(x - 12 * scale, y - 9 * scale, 15 * scale);
    g.fillCircle(x + 10 * scale, y - 12 * scale, 18 * scale);
  }

  function hills(g, front, back) {
    g.fillStyle(back);
    g.fillEllipse(650, 480, 660, 220);
    g.fillStyle(front);
    g.fillEllipse(160, 485, 640, 210);
  }

  function darker(color, amount = 0.85) {
    const r = Math.round(((color >> 16) & 0xff) * amount);
    const gr = Math.round(((color >> 8) & 0xff) * amount);
    const b = Math.round((color & 0xff) * amount);
    return (r << 16) | (gr << 8) | b;
  }

  /** Same "random" pattern every time, so scenery doesn't jump around. */
  function seededRandom(seed) {
    let value = seed;
    return () => {
      value = (value * 16807) % 2147483647;
      return value / 2147483647;
    };
  }

  function bunting(g, y, colors) {
    for (let x = 0, i = 0; x < W; x += 40, i++) {
      g.fillStyle(colors[i % colors.length]);
      g.fillTriangle(x, y, x + 34, y, x + 17, y + 20);
    }
  }

  function tree(g, x, y, scale = 1, fruit = null) {
    g.fillStyle(0x8b5a33);
    g.fillRect(x - 7 * scale, y - 10 * scale, 14 * scale, 50 * scale);
    g.fillStyle(0x5fae5a);
    g.fillCircle(x, y - 30 * scale, 34 * scale);
    g.fillCircle(x - 26 * scale, y - 12 * scale, 24 * scale);
    g.fillCircle(x + 26 * scale, y - 12 * scale, 24 * scale);
    if (fruit) {
      g.fillStyle(fruit);
      [[-14, -34], [12, -22], [-24, -8], [22, -4], [2, -50]].forEach(([dx, dy]) => g.fillCircle(x + dx * scale, y + dy * scale, 5 * scale));
    }
  }

  /* ---------- one painter per theme ---------- */

  const PAINTERS = {
    meadow(g, c) {
      fill(g, c.sky);
      sun(g, 745, 268);
      cloud(g, 90, 266);
      cloud(g, 610, 292, 0.8);
      hills(g, c.ground, darker(c.ground, 0.92));
      const flowerColors = [0xf29ab1, 0xffffff, 0xffd75e];
      [[60, 420], [130, 400], [250, 430], [520, 420], [700, 410], [760, 436]].forEach(([x, y], i) => {
        g.fillStyle(flowerColors[i % 3]);
        g.fillCircle(x, y, 5);
      });
    },

    sunflowers(g, c) {
      fill(g, c.sky);
      cloud(g, 400, 262, 0.9);
      hills(g, c.ground, darker(c.ground, 0.9));
      [[48, 330], [752, 320]].forEach(([x, y]) => {
        g.lineStyle(8, 0x4f8f3a);
        g.lineBetween(x, y, x, H);
        g.fillStyle(0xf7c531);
        for (let i = 0; i < 10; i++) {
          const angle = (i / 10) * Math.PI * 2;
          g.fillCircle(x + Math.cos(angle) * 26, y + Math.sin(angle) * 26, 13);
        }
        g.fillStyle(0x7a4a1f);
        g.fillCircle(x, y, 18);
      });
    },

    fair(g, c) {
      fill(g, c.sky);
      bunting(g, 0, [0xf2789f, 0xffd66c, 0x5aa9e6, 0x7cc38a]);
      g.fillStyle(c.ground);
      g.fillRect(0, 410, W, 40);
      // striped tent
      for (let i = 0; i < 6; i++) {
        g.fillStyle(i % 2 ? 0xffffff : 0xe8505b);
        g.fillRect(690 + i * 16, 330, 16, 80);
      }
      g.fillStyle(0xe8505b);
      g.fillTriangle(682, 332, 794, 332, 738, 270);
      g.fillStyle(0xffd66c);
      g.fillCircle(738, 266, 6);
    },

    pond(g, c) {
      fill(g, c.sky);
      cloud(g, 120, 262);
      g.fillStyle(c.ground);
      g.fillRect(0, 330, W, 120);
      g.fillStyle(0x7cc7e8);
      g.fillEllipse(400, 430, 780, 150);
      g.fillStyle(0x5fae5a);
      [[150, 420], [620, 428], [400, 446]].forEach(([x, y]) => g.fillEllipse(x, y, 60, 20));
      g.lineStyle(4, 0x4f8f3a);
      [20, 34, 48].forEach((x, i) => g.lineBetween(x, 440, x + 4, 360 + i * 10));
    },

    kitchen(g, c) {
      fill(g, c.sky);
      g.lineStyle(1, 0xe2c79a, 0.6);
      for (let x = 0; x <= W; x += 40) g.lineBetween(x, 236, x, 370);
      for (let y = 236; y <= 370; y += 40) g.lineBetween(0, y, W, y);
      g.fillStyle(c.ground);
      g.fillRect(0, 370, W, 80);
      g.fillStyle(darker(c.ground, 0.8));
      g.fillRect(0, 366, W, 8);
    },

    street(g, c) {
      fill(g, c.sky);
      cloud(g, 680, 262, 0.8);
      const buildings = [[0, 270, 0xf4c6a4], [110, 250, 0xb9d3f0], [220, 285, 0xf7e1a1], [560, 260, 0xc9b6e4], [670, 245, 0xf4c6a4]];
      buildings.forEach(([x, top, color]) => {
        g.fillStyle(color);
        g.fillRect(x, top, 105, 365 - top);
        g.fillStyle(0xffffff, 0.75);
        for (let wy = top + 14; wy < 340; wy += 30) {
          g.fillRect(x + 16, wy, 22, 16);
          g.fillRect(x + 64, wy, 22, 16);
        }
      });
      g.fillStyle(0xd7d3c8);
      g.fillRect(0, 360, W, 22);
      g.fillStyle(c.ground);
      g.fillRect(0, 382, W, 68);
      g.fillStyle(0xffffff);
      for (let x = 10; x < W; x += 70) g.fillRect(x, 414, 40, 6);
    },

    orchard(g, c) {
      fill(g, c.sky);
      sun(g, 600, 262, 18);
      hills(g, c.ground, darker(c.ground, 0.9));
      tree(g, 60, 360, 1, 0xe8505b);
      tree(g, 740, 352, 1.1, 0xe8505b);
    },

    space(g, c) {
      fill(g, c.sky);
      const random = seededRandom(42);
      g.fillStyle(0xffffff);
      for (let i = 0; i < 80; i++) {
        g.fillCircle(random() * W, random() * H, random() < 0.85 ? 1.3 : 2.4);
      }
      g.fillStyle(0xf6a5c0);
      g.fillCircle(735, 335, 38);
      g.lineStyle(5, 0xffd66c, 0.9);
      g.strokeEllipse(735, 335, 120, 26);
      g.fillStyle(0xc9cde0);
      g.fillCircle(70, 300, 22);
      g.fillStyle(0xa9aec4);
      g.fillCircle(62, 294, 5);
      g.fillCircle(78, 308, 4);
    },

    bakery(g, c) {
      fill(g, c.sky);
      g.fillStyle(0xffd3e0);
      for (let x = 0; x < W; x += 50) g.fillRect(x, 0, 25, H);
      for (let x = 0, i = 0; x < W + 40; x += 40, i++) {
        g.fillStyle(i % 2 ? 0xffffff : 0xf09ab8);
        g.fillCircle(x, 0, 22);
      }
      g.fillStyle(c.ground);
      g.fillRect(0, 372, W, 78);
      g.fillStyle(darker(c.ground, 0.8));
      g.fillRect(0, 368, W, 8);
    },

    sea(g, c) {
      fill(g, c.sky);
      cloud(g, 520, 260);
      g.fillStyle(c.ground);
      g.fillRect(0, 300, W, 150);
      g.lineStyle(3, 0xffffff, 0.7);
      for (let y = 330; y < H; y += 38) {
        for (let x = (y / 38) % 2 ? 0 : 30; x < W; x += 80) {
          g.beginPath();
          g.arc(x + 20, y, 16, Math.PI * 1.1, Math.PI * 1.9);
          g.strokePath();
        }
      }
      g.fillStyle(0xf2d59b);
      g.fillEllipse(70, 440, 220, 70);
      g.lineStyle(8, 0x8b5a33);
      g.lineBetween(60, 430, 76, 350);
      g.fillStyle(0x4f9d4a);
      g.fillEllipse(52, 348, 56, 16);
      g.fillEllipse(100, 350, 56, 16);
    },

    park(g, c) {
      fill(g, c.sky);
      sun(g, 740, 266);
      cloud(g, 130, 264, 0.9);
      g.fillStyle(c.ground);
      g.fillRect(0, 336, W, 114);
      g.fillStyle(0xffffff);
      for (let x = 8; x < W; x += 46) g.fillRect(x, 300, 10, 46);
      g.fillRect(0, 312, W, 7);
      g.fillRect(0, 330, W, 7);
      g.fillStyle(0xe9d8b4);
      g.fillEllipse(400, 452, 520, 60);
    },

    party(g, c) {
      fill(g, c.sky);
      bunting(g, 0, [0xbd76d5, 0xffd66c, 0xf2789f, 0x5aa9e6]);
      const random = seededRandom(7);
      const colors = [0xf0ac34, 0xbd76d5, 0x4d9a68, 0xf2789f];
      for (let i = 0; i < 40; i++) {
        g.fillStyle(colors[i % 4], 0.7);
        g.fillCircle(random() * W, 240 + random() * 130, 3);
      }
      g.fillStyle(c.ground);
      g.fillRect(0, 380, W, 70);
      g.fillStyle(0xffffff, 0.5);
      for (let x = 0; x < W; x += 40) g.fillRect(x, 380, 20, 70);
    }
  };

  NG.PhaserBackdrops = {
    draw(scene, theme) {
      const graphics = scene.add.graphics().setDepth(0);
      const painter = PAINTERS[theme.backdrop] || PAINTERS.meadow;
      painter(graphics, theme.colors);
      return graphics;
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
