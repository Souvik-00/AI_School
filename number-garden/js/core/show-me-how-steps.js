/*
 * Number Garden · "Show me how" lesson plans
 * ------------------------------------------------------------
 * Turns a question into a list of animation steps plus the sentence
 * Ollie says (in the current language). The Phaser game and the HTML
 * fallback each play these steps in their own way.
 *
 * Step types:
 *   caption   { text }                       – headline at the top of the board
 *   move      { moves:[{id,x,y,size}], ms }  – slide objects to new spots
 *   flyAway   { ids }                        – objects leave the picture
 *   count     { id, label, ms, reveal, highlight, replace }
 *                                            – number badge on an object (highlight = a whole ten;
 *                                              replace = remove the previous badge first)
 *   boxLabel  { box, label, ms, highlight, noBadge } – highlight a group box, with a number badge
 *   hideSigns {}                             – hide "+" / "→" signs
 *   pause     { ms }
 *
 * Badge labels are plain numbers; the boards show them in local digits.
 */
(function (NG) {
  'use strict';

  const I18n = NG.I18n;
  const caption = (key, params) => ({ type: 'caption', text: I18n.t(`lesson.captions.${key}`, params) });
  const pause = (ms) => ({ type: 'pause', ms });
  const say = (key, params) => I18n.t(`lesson.speech.${key}`, params);

  /**
   * Count objects one by one. Large amounts (over 20) are counted in
   * tens first (10, 20, 30…) and then in ones, like place value.
   * Returns the steps plus the spoken list ("1, 2, 3") in local digits.
   */
  function countSteps(ids, startAt, options = {}) {
    const reveal = Boolean(options.reveal);
    const steps = [];
    const spoken = [];
    const total = ids.length;

    if (total > 20) {
      for (let i = 9; i < total; i += 10) {
        const label = startAt + i;
        steps.push({ type: 'count', id: ids[i], label, ms: 650, reveal, highlight: ids.slice(i - 9, i + 1) });
        spoken.push(label);
      }
      // The ones after the tens: show only the latest number to keep it tidy.
      for (let i = total - (total % 10); i < total; i++) {
        steps.push({ type: 'count', id: ids[i], label: startAt + i, ms: 380, reveal, replace: true });
        spoken.push(startAt + i);
      }
    } else {
      const ms = total > 12 ? 320 : 460;
      ids.forEach((id, i) => {
        steps.push({ type: 'count', id, label: startAt + i, ms, reveal });
        spoken.push(startAt + i);
      });
    }

    return { steps, counts: spoken.map((n) => I18n.num(n)).join(I18n.pack.listSeparator) };
  }

  const idsWhere = (layout, test) => layout.items.filter(test).map((item) => item.id);

  function planAddition(q, layout, common) {
    const { equationCaption, spoken } = common;

    if (q.mode === 'missing') {
      const ghostIds = idsWhere(layout, (item) => item.group === 1);
      const countOn = q.b <= 12;
      const counted = countSteps(ghostIds, countOn ? q.a + 1 : 1, { reveal: true });
      return {
        steps: [
          caption('countOn', { a: q.a }),
          { type: 'boxLabel', box: 0, label: q.a, ms: 900 },
          ...counted.steps,
          equationCaption
        ],
        speech: say(countOn ? 'addCountOn' : 'addSpaces', { a: q.a, b: q.b, result: q.result, counts: counted.counts })
      };
    }

    const allIds = layout.items.map((item) => item.id);
    const counted = countSteps(allIds, 1);
    return {
      steps: [
        caption('together'),
        { type: 'hideSigns' },
        { type: 'move', moves: layout.items.map((item, i) => ({ id: item.id, ...layout.merged[i] })), ms: 850 },
        pause(250),
        caption('countAll'),
        ...counted.steps,
        equationCaption
      ],
      speech: say('addTogether', { counts: counted.counts, spoken })
    };
  }

  function planSubtraction(q, layout, common) {
    const { equationCaption, spoken, items } = common;
    const removedIds = idsWhere(layout, (item) => item.state === 'removed');
    const keptIds = idsWhere(layout, (item) => item.state !== 'removed');
    const takenAway = removedIds.length;

    if (q.mode === 'missing') {
      const counted = countSteps(removedIds, 1);
      return {
        steps: [caption('countGone'), ...counted.steps, pause(400), { type: 'flyAway', ids: removedIds }, equationCaption],
        speech: say('subMissing', { counts: counted.counts, n: takenAway })
      };
    }

    const counted = countSteps(keptIds, 1);
    return {
      steps: [caption('takeAway', { n: takenAway }), { type: 'flyAway', ids: removedIds }, pause(300), caption('countLeft'), ...counted.steps, equationCaption],
      speech: say('subTakeAway', { n: takenAway, items, counts: counted.counts, spoken })
    };
  }

  function planMultiplication(q, layout, common) {
    const { equationCaption, spoken } = common;
    const steps = [caption('groupsOf', { a: q.a, b: q.b })];
    const skipCount = [];
    for (let g = 0; g < q.a; g++) {
      const label = (g + 1) * q.b;
      skipCount.push(I18n.num(label));
      steps.push({ type: 'boxLabel', box: g, label, ms: 800, highlight: idsWhere(layout, (item) => item.group === g) });
    }
    steps.push(equationCaption);
    return {
      steps,
      speech: say('multiply', { a: q.a, b: q.b, counts: skipCount.join(I18n.pack.listSeparator), spoken })
    };
  }

  function planDivision(q, layout, common) {
    const { equationCaption, spoken, items } = common;
    const steps = [caption('shareInto', { n: q.b })];
    // Deal one object to every group, round after round, like dealing cards.
    for (let round = 0; round < q.result; round++) {
      const moves = [];
      for (let k = 0; k < q.b; k++) {
        moves.push({ id: round * q.b + k, ...layout.dealTargets[k][round] });
      }
      steps.push({ type: 'move', moves, ms: 420, sound: 'count' });
    }

    const firstGroupIds = Array.from({ length: q.result }, (_, round) => round * q.b);
    const counted = countSteps(firstGroupIds, 1);
    steps.push(pause(300), caption('countOne'), { type: 'boxLabel', box: 1, label: q.result, ms: 300, noBadge: true }, ...counted.steps, equationCaption);

    return {
      steps,
      speech: say('divide', { a: q.a, b: q.b, result: q.result, items, counts: counted.counts, spoken })
    };
  }

  NG.ShowMeHow = {
    plan(question) {
      const common = {
        equationCaption: { type: 'caption', text: I18n.equation(question.a, question.symbol, question.b, question.result) },
        spoken: I18n.spokenEquation(question),
        items: I18n.themeText(question.themeId, 'items')
      };
      const theme = NG.getTheme(question.themeId);
      const layout = NG.Layout.compute(question, theme);
      const planners = {
        addition: planAddition,
        subtraction: planSubtraction,
        multiplication: planMultiplication,
        division: planDivision
      };
      const plan = planners[question.operation](question, layout, common);

      if (question.mode === 'truefalse') {
        plan.speech += say(question.claim === question.result ? 'tfRight' : 'tfWrong', { claim: question.claim });
      }
      return plan;
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
