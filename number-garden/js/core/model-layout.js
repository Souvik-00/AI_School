/*
 * Number Garden · Picture layout
 * ------------------------------------------------------------
 * Works out where every counted object (berry, frog, coin…) sits on
 * the 800 × 450 game board. Both the Phaser game and the plain HTML
 * fallback draw from this same layout, so they always match.
 *
 * Layout shape:
 *   panel        – the light picture panel at the top of the board
 *   boxes[]      – group boxes { x, y, w, h, tab }  (tab = emoji label)
 *   items[]      – objects { id, x, y, size, group, state }
 *                  state: 'normal' | 'removed' (crossed out) | 'ghost' (missing)
 *   signs[]      – "+" or "→" between boxes
 *   merged[]     – addition: where items go when the groups join
 *   dealTargets  – division: target spots inside each sharing box
 */
(function (NG) {
  'use strict';

  const { clamp } = NG.Utils;

  const BOARD = { width: 800, height: 450 };
  const PANEL = { x: 16, y: 44, w: 768, h: 190 };
  const BOX_TOP = 64;
  const BOX_HEIGHT = 150;
  const AREA_LEFT = 40;
  const AREA_WIDTH = 720;

  /** Space inside a box, leaving room for its emoji tab and count badge. */
  function inner(box) {
    return { x: box.x + 10, y: box.y + 16, w: box.w - 20, h: box.h - 28 };
  }

  const MAX_CELL = 52;
  const BLOCK_GAP = 14;

  /** Grid with the biggest possible objects (used for up to 20 objects). */
  function bestGrid(count, rect) {
    let best = { cols: 1, rows: count, cell: 0 };
    for (let cols = 1; cols <= count; cols++) {
      const rows = Math.ceil(count / cols);
      const cell = Math.min(rect.w / cols, rect.h / rows);
      if (cell > best.cell) best = { cols, rows, cell };
    }
    const cell = Math.min(best.cell, MAX_CELL);
    const startX = rect.x + (rect.w - best.cols * cell) / 2 + cell / 2;
    const startY = rect.y + (rect.h - best.rows * cell) / 2 + cell / 2;

    return Array.from({ length: count }, (_, index) => ({
      x: startX + (index % best.cols) * cell,
      y: startY + Math.floor(index / best.cols) * cell,
      size: Math.max(9, Math.round(cell * 0.78)),
      cell
    }));
  }

  /**
   * Rows of ten (each row is one "ten"), split into side-by-side blocks
   * when that makes the objects bigger. Lets children count in tens.
   */
  function tensGrid(count, rect) {
    const tens = Math.ceil(count / 10);
    let best = { blocks: 1, rowsPerBlock: tens, cell: 0 };
    for (let blocks = 1; blocks <= tens; blocks++) {
      const rowsPerBlock = Math.ceil(tens / blocks);
      const cell = Math.min((rect.w - (blocks - 1) * BLOCK_GAP) / (blocks * 10), rect.h / rowsPerBlock);
      if (cell > best.cell) best = { blocks, rowsPerBlock, cell };
    }
    const cell = Math.min(best.cell, MAX_CELL);
    const blockWidth = cell * 10;
    const totalWidth = best.blocks * blockWidth + (best.blocks - 1) * BLOCK_GAP;
    const startX = rect.x + (rect.w - totalWidth) / 2 + cell / 2;
    const startY = rect.y + (rect.h - best.rowsPerBlock * cell) / 2 + cell / 2;

    return Array.from({ length: count }, (_, index) => {
      const ten = Math.floor(index / 10);
      const block = Math.floor(ten / best.rowsPerBlock);
      const row = ten % best.rowsPerBlock;
      return {
        x: startX + block * (blockWidth + BLOCK_GAP) + (index % 10) * cell,
        y: startY + row * cell,
        size: Math.max(9, Math.round(cell * 0.78)),
        cell
      };
    });
  }

  /**
   * Positions for `count` objects inside a rectangle.
   * Up to 20 objects: the biggest grid. More than 20: rows of ten.
   */
  function collection(count, rect, options = {}) {
    if (count <= 0) return [];
    const inTens = options.tens !== undefined ? options.tens : count > 20;
    return inTens ? tensGrid(count, rect) : bestGrid(count, rect);
  }

  function addItems(layout, positions, extra) {
    positions.forEach((position) => {
      layout.items.push({ id: layout.items.length, ...position, ...extra });
    });
  }

  function layoutAddition(layout, q, theme) {
    const gap = 60;
    const share = clamp(q.a / (q.a + q.b), 0.3, 0.7);
    const widthA = Math.round((AREA_WIDTH - gap) * share);
    const widthB = AREA_WIDTH - gap - widthA;

    const boxA = { x: AREA_LEFT, y: BOX_TOP, w: widthA, h: BOX_HEIGHT, tab: theme.container };
    const boxB = { x: AREA_LEFT + widthA + gap, y: BOX_TOP, w: widthB, h: BOX_HEIGHT, tab: q.mode === 'missing' ? '❓' : theme.container };
    layout.boxes.push(boxA, boxB);
    layout.signs.push({ x: AREA_LEFT + widthA + gap / 2, y: BOX_TOP + BOX_HEIGHT / 2, text: '+' });

    addItems(layout, collection(q.a, inner(boxA)), { group: 0, state: 'normal' });
    addItems(layout, collection(q.b, inner(boxB)), { group: 1, state: q.mode === 'missing' ? 'ghost' : 'normal' });

    const wholeArea = { x: AREA_LEFT, y: BOX_TOP, w: AREA_WIDTH, h: BOX_HEIGHT };
    layout.merged = collection(q.result, inner(wholeArea));
  }

  function layoutSubtraction(layout, q, theme) {
    const box = { x: 100, y: BOX_TOP, w: 600, h: BOX_HEIGHT, tab: theme.container };
    layout.boxes.push(box);
    const takenAway = q.a - q.result;
    collection(q.a, inner(box)).forEach((position, index) => {
      addItems(layout, [position], { group: 0, state: index >= q.a - takenAway ? 'removed' : 'normal' });
    });
  }

  function layoutMultiplication(layout, q, theme) {
    const gap = 12;
    const groups = q.a;
    const width = Math.min(150, (AREA_WIDTH - (groups - 1) * gap) / groups);
    const total = groups * width + (groups - 1) * gap;
    const left = BOARD.width / 2 - total / 2;

    for (let g = 0; g < groups; g++) {
      const box = { x: left + g * (width + gap), y: BOX_TOP, w: width, h: BOX_HEIGHT, tab: theme.container };
      layout.boxes.push(box);
      addItems(layout, collection(q.b, inner(box), { tens: false }), { group: g, state: 'normal' });
    }
  }

  function layoutDivision(layout, q, theme) {
    const pile = { x: AREA_LEFT, y: BOX_TOP, w: 250, h: BOX_HEIGHT, tab: theme.item };
    layout.boxes.push(pile);
    layout.signs.push({ x: AREA_LEFT + 250 + 25, y: BOX_TOP + BOX_HEIGHT / 2, text: '→' });
    addItems(layout, collection(q.a, inner(pile), { tens: false }), { group: 'pile', state: 'normal' });

    const regionLeft = 340;
    const regionWidth = 420;
    const columnGap = 10;
    const rowGap = 16;
    const cols = Math.min(q.b, 5);
    const rows = Math.ceil(q.b / 5);
    const boxWidth = (regionWidth - (cols - 1) * columnGap) / cols;
    const boxHeight = (BOX_HEIGHT - (rows - 1) * rowGap) / rows;

    layout.dealTargets = [];
    for (let k = 0; k < q.b; k++) {
      const col = k % cols;
      const row = Math.floor(k / cols);
      const box = {
        x: regionLeft + col * (boxWidth + columnGap),
        y: BOX_TOP + row * (boxHeight + rowGap),
        w: boxWidth,
        h: boxHeight,
        tab: theme.container
      };
      layout.boxes.push(box);
      layout.dealTargets.push(collection(q.result, inner(box), { tens: false }));
    }
  }

  NG.Layout = {
    BOARD,
    PANEL,
    collection,

    /** Converts board coordinates to CSS percentages (used by the HTML fallback). */
    percentX: (x) => (x / BOARD.width) * 100 + '%',
    percentY: (y) => (y / BOARD.height) * 100 + '%',

    compute(question, theme) {
      const layout = { panel: PANEL, boxes: [], items: [], signs: [], merged: null, dealTargets: null };
      switch (question.operation) {
        case 'addition': layoutAddition(layout, question, theme); break;
        case 'subtraction': layoutSubtraction(layout, question, theme); break;
        case 'multiplication': layoutMultiplication(layout, question, theme); break;
        default: layoutDivision(layout, question, theme);
      }
      return layout;
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
