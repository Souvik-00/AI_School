/*
 * Number Garden · HTML fallback board
 * ------------------------------------------------------------
 * Used when Phaser cannot load (offline, blocked CDN, very old device).
 * It draws the same layout with plain HTML elements and offers the
 * same renderer interface as phaser/phaser-game.js.
 *
 * Positions use percentages of the 800 × 450 board, and sizes use
 * container query units (cqw), so everything scales with the board.
 */
(function (NG) {
  'use strict';

  const { element, wait, cssColor } = NG.Utils;
  const I18n = NG.I18n;
  const t = (key, params) => I18n.t(key, params);
  const { BOARD, percentX, percentY } = NG.Layout;
  const CARD_COLORS = ['#ffd98c', '#b4dcff', '#e5d5ff', '#c9f0c0'];

  /** A board-unit size (e.g. 44 "pixels" at full size) as a scalable CSS length. */
  const size = (value) => `calc(${value} / ${BOARD.width} * 100cqw)`;

  function place(el, x, y, w, h) {
    el.style.left = percentX(x);
    el.style.top = percentY(y);
    if (w !== undefined) el.style.width = percentX(w);
    if (h !== undefined) el.style.height = percentY(h);
    return el;
  }

  /** Places an element centred on (x, y). */
  function placeCentered(el, x, y) {
    el.classList.add('fb-center');
    return place(el, x, y);
  }

  function restartAnimation(el, className) {
    el.classList.remove(className);
    void el.offsetWidth;
    el.classList.add(className);
  }

  NG.FallbackRenderer = {
    create(host, { onChoose }) {
      let questionToken = 0;
      let lessonToken = 0;
      let currentQuestion = null;
      let theme = null;
      let modelLayer = null;
      let answerLayer = null;
      let captionEl = null;
      let model = null;
      let answer = null;

      /* ---------- picture panel ---------- */

      function drawModel(question) {
        modelLayer.replaceChildren();
        const layout = NG.Layout.compute(question, theme);
        const P = layout.panel;

        const panel = place(element('div', 'fb-panel'), P.x, P.y, P.w, P.h);
        panel.style.background = cssColor(theme.colors.panel);
        modelLayer.append(panel);

        const boxes = layout.boxes.map((box) => {
          const el = place(element('div', 'fb-box'), box.x, box.y, box.w, box.h);
          el.style.borderColor = cssColor(theme.colors.box);
          const tab = placeCentered(element('span', 'fb-tab', box.tab), box.x + box.w / 2, box.y);
          tab.style.fontSize = size(16);
          tab.style.borderColor = cssColor(theme.colors.box);
          modelLayer.append(el, tab);
          return { box, el };
        });

        const signs = layout.signs.map((sign) => {
          const el = placeCentered(element('span', 'fb-sign', sign.text), sign.x, sign.y);
          el.style.fontSize = size(44);
          modelLayer.append(el);
          return el;
        });

        const items = layout.items.map((item) => {
          const el = placeCentered(element('span', `fb-item ${item.state}`, theme.item), item.x, item.y);
          el.style.fontSize = size(item.size);
          el.setAttribute('aria-hidden', 'true');
          modelLayer.append(el);
          return { item, el, x: item.x, y: item.y, size: item.size };
        });

        return { layout, boxes, signs, items };
      }

      /* ---------- answer modes ---------- */

      function makeCards(question, target, choose, isEnabled) {
        const count = question.options.length;
        return question.options.map((value, index) => {
          const card = element('button', 'fb-card', I18n.num(value));
          card.type = 'button';
          card.style.background = CARD_COLORS[index % CARD_COLORS.length];
          card.style.fontSize = size(String(value).length > 2 ? 34 : 42);
          card.setAttribute('aria-label', t('board.cardAria', { n: value }));
          placeCentered(card, 400 + (index - (count - 1) / 2) * 180, 392);
          card.value = value;

          let dragging = false;
          let startX = 0;
          let startY = 0;
          const reset = () => {
            card.style.transform = '';
            card.classList.remove('dragging');
          };

          card.addEventListener('pointerdown', (event) => {
            if (!isEnabled()) return;
            dragging = true;
            startX = event.clientX;
            startY = event.clientY;
            card.setPointerCapture(event.pointerId);
            card.classList.add('dragging');
          });
          card.addEventListener('pointermove', (event) => {
            if (dragging) card.style.transform = `translate(calc(-50% + ${event.clientX - startX}px), calc(-50% + ${event.clientY - startY}px))`;
          });
          card.addEventListener('pointerup', (event) => {
            if (!dragging) return;
            dragging = false;
            const t = target.getBoundingClientRect();
            const c = card.getBoundingClientRect();
            const overlaps = c.right > t.left && c.left < t.right && c.bottom > t.top && c.top < t.bottom;
            const tapped = Math.hypot(event.clientX - startX, event.clientY - startY) < 8;
            reset();
            if (overlaps || tapped) choose(value);
          });
          card.addEventListener('pointercancel', () => {
            dragging = false;
            reset();
          });
          card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              if (isEnabled()) choose(value);
            }
          });

          answerLayer.append(card);
          return card;
        });
      }

      function dragStyleAnswer(question, kind) {
        let enabled = true;
        let target;
        let valueEl;

        if (kind === 'drag') {
          target = place(element('div', 'fb-basket'), 280, 248, 240, 86);
          const icon = element('span', 'fb-basket-icon', theme.container);
          icon.style.fontSize = size(40);
          const label = element('span', 'fb-basket-label', t('board.answer'));
          label.style.fontSize = size(14);
          valueEl = element('span', 'fb-basket-value', '?');
          valueEl.style.fontSize = size(36);
          const text = element('span', 'fb-basket-text');
          text.append(label, valueEl);
          target.append(icon, text);
          answerLayer.append(target);
        } else {
          const equation = place(element('div', 'fb-equation'), 120, 250, 560, 80);
          equation.style.fontSize = size(44);
          [I18n.num(question.a), question.symbol, null, '=', I18n.num(question.result)].forEach((token) => {
            if (token === null) {
              valueEl = element('span', 'fb-slot', '?');
              equation.append(valueEl);
            } else {
              equation.append(element('span', '', token));
            }
          });
          target = valueEl;
          answerLayer.append(equation);
        }

        const cards = makeCards(question, target, onChoose, () => enabled);
        return {
          setEnabled(value) {
            enabled = Boolean(value);
          },
          markCorrect(value) {
            enabled = false;
            target.classList.add('good');
            valueEl.textContent = I18n.num(value);
            cards.forEach((card) => {
              card.disabled = true;
              if (card.value === value) card.style.visibility = 'hidden';
            });
          },
          markWrong(value) {
            restartAnimation(target, 'bad');
            const card = cards.find((c) => c.value === value);
            if (card) restartAnimation(card, 'wobble');
          }
        };
      }

      function bubbleAnswer(question) {
        let enabled = true;
        const pill = place(element('div', 'fb-pill', I18n.equation(question.a, question.symbol, question.b, '?')), 270, 246, 260, 58);
        pill.style.fontSize = size(30);
        answerLayer.append(pill);

        const count = question.options.length;
        const bubbles = question.options.map((value, index) => {
          const bubble = element('button', 'fb-bubble', I18n.num(value));
          bubble.type = 'button';
          bubble.style.fontSize = size(String(value).length > 2 ? 28 : 36);
          bubble.style.animationDelay = `${index * 0.25}s`;
          bubble.setAttribute('aria-label', t('board.bubbleAria', { n: value }));
          placeCentered(bubble, 400 + (index - (count - 1) / 2) * 170, 378);
          bubble.value = value;
          bubble.addEventListener('click', () => {
            if (enabled) onChoose(value);
          });
          answerLayer.append(bubble);
          return bubble;
        });

        return {
          setEnabled(value) {
            enabled = Boolean(value);
          },
          markCorrect(value) {
            enabled = false;
            pill.textContent = I18n.equation(question.a, question.symbol, question.b, value);
            pill.classList.add('good');
            NG.Sound.play('pop');
            bubbles.forEach((bubble) => {
              bubble.disabled = true;
              bubble.classList.add(bubble.value === value ? 'popped' : 'faded');
            });
          },
          markWrong(value) {
            const bubble = bubbles.find((b) => b.value === value);
            if (bubble) restartAnimation(bubble, 'wrong');
          }
        };
      }

      function trueFalseAnswer(question) {
        let enabled = true;
        const pill = place(element('div', 'fb-pill fb-claim'), 220, 244, 360, 84);
        const intro = element('small', '', t('board.ollieSays'));
        intro.style.fontSize = size(14);
        const equation = element('span', '', I18n.equation(question.a, question.symbol, question.b, question.claim));
        equation.style.fontSize = size(36);
        pill.append(intro, equation);
        answerLayer.append(pill);

        const buttons = [
          { value: true, label: t('game.trueLabel'), className: 'fb-true', x: 290 },
          { value: false, label: t('game.falseLabel'), className: 'fb-false', x: 510 }
        ].map((config) => {
          const button = element('button', `fb-choice ${config.className}`, config.label);
          button.type = 'button';
          button.style.fontSize = size(26);
          place(button, config.x - 95, 358, 190, 74);
          button.value = config.value;
          button.addEventListener('click', () => {
            if (enabled) onChoose(config.value);
          });
          answerLayer.append(button);
          return button;
        });

        return {
          setEnabled(value) {
            enabled = Boolean(value);
          },
          markCorrect(value) {
            enabled = false;
            buttons.forEach((button) => {
              button.disabled = true;
              if (button.value !== value) button.classList.add('faded');
            });
            if (question.claim === question.result) {
              intro.textContent = t('board.ollieRight');
            } else {
              intro.textContent = t('board.notClaim', { claim: question.claim });
              equation.textContent = I18n.equation(question.a, question.symbol, question.b, question.result);
            }
            pill.classList.add('good');
          },
          markWrong(value) {
            const button = buttons.find((b) => b.value === value);
            if (button) restartAnimation(button, 'wobble');
          }
        };
      }

      const ANSWER_MODES = {
        drag: (question) => dragStyleAnswer(question, 'drag'),
        missing: (question) => dragStyleAnswer(question, 'missing'),
        bubble: bubbleAnswer,
        truefalse: trueFalseAnswer
      };

      /* ---------- "show me how" ---------- */

      /** Objects smaller than this are too close together to keep every badge. */
      const KEEP_BADGES_SIZE = 24;

      function addBadge(x, y, label, small = false) {
        const badge = placeCentered(element('span', 'fb-badge' + (small ? ' small' : ''), I18n.num(label)), x, y);
        badge.style.fontSize = size(small ? 12 : 15);
        modelLayer.append(badge);
        return badge;
      }

      function bump(view) {
        restartAnimation(view.el, 'bump');
      }

      async function runStep(step) {
        switch (step.type) {
          case 'caption':
            captionEl.textContent = step.text;
            captionEl.hidden = false;
            restartAnimation(captionEl, 'pop');
            await wait(300);
            break;

          case 'hideSigns':
            model.signs.forEach((el) => { el.style.opacity = '0'; });
            break;

          case 'move':
            if (step.sound) NG.Sound.play(step.sound);
            step.moves.forEach((move) => {
              const view = model.items[move.id];
              Object.assign(view, { x: move.x, y: move.y, size: move.size });
              place(view.el, move.x, move.y);
              view.el.style.fontSize = size(move.size);
            });
            await wait(step.ms + 60);
            break;

          case 'flyAway':
            NG.Sound.play('whoosh');
            step.ids.forEach((id, index) => {
              const el = model.items[id].el;
              el.style.transitionDelay = `${Math.min(index * 40, 600)}ms`;
              el.classList.add('fly-away');
            });
            await wait(700 + Math.min(step.ids.length * 40, 600));
            break;

          case 'count': {
            const target = model.items[step.id];
            const group = (step.highlight || [step.id]).map((id) => model.items[id]);
            if (step.reveal) group.concat(target).forEach((view) => view.el.classList.remove('ghost'));
            group.forEach(bump);
            if (step.highlight) {
              // A whole ten was counted: label the end of its row.
              addBadge(target.x + target.size * 0.6 + 14, target.y, step.label, true);
            } else {
              if ((step.replace || target.size < KEEP_BADGES_SIZE) && model.lastBadge) model.lastBadge.remove();
              model.lastBadge = addBadge(target.x, target.y - target.size * 0.7 - 6, step.label);
            }
            NG.Sound.play('count');
            await wait(step.ms);
            break;
          }

          case 'boxLabel': {
            const { box, el } = model.boxes[step.box];
            el.classList.add('highlight');
            (step.highlight || []).forEach((id) => bump(model.items[id]));
            if (!step.noBadge) addBadge(box.x + box.w / 2, box.y + box.h, step.label);
            NG.Sound.play('count');
            await wait(step.ms);
            break;
          }

          case 'pause':
            await wait(step.ms);
            break;
        }
      }

      /* ---------- the renderer interface ---------- */

      return {
        kind: 'fallback',

        showQuestion(question) {
          questionToken++;
          currentQuestion = question;
          theme = NG.getTheme(question.themeId);

          host.replaceChildren();
          const board = element('div', 'fb-board');
          board.style.setProperty('--sky', cssColor(theme.colors.sky));
          board.style.setProperty('--ground', cssColor(theme.colors.ground));

          const chip = element('span', 'fb-chip', `${theme.emoji} ${I18n.themeText(theme.id, 'name')}`);
          chip.style.fontSize = size(16);
          captionEl = element('span', 'fb-caption');
          captionEl.style.fontSize = size(18);
          captionEl.hidden = true;
          modelLayer = element('div', 'fb-layer');
          answerLayer = element('div', 'fb-layer');

          board.append(modelLayer, answerLayer, chip, captionEl);
          host.append(board);

          model = drawModel(question);
          answer = ANSWER_MODES[question.mode](question);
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
          if (question !== currentQuestion) return false;
          const myQuestion = questionToken;
          const myLesson = ++lessonToken;
          const isActive = () => myQuestion === questionToken && myLesson === lessonToken;

          model = drawModel(question);
          await wait(50); // let the browser lay out before transitions start
          for (const step of plan.steps) {
            if (!isActive()) return false;
            await runStep(step);
          }
          return isActive();
        },

        refresh() {}
      };
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
