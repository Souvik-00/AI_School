/*
 * Number Garden · Question generator
 * ------------------------------------------------------------
 * Makes random questions that fit a level, plus believable wrong
 * answers ("distractors") based on common mistakes.
 *
 * A question looks like:
 *   { operation, symbol, a, b, result,   // the maths: a (symbol) b = result
 *     mode, themeId, revisit,            // how it is shown
 *     correct,                           // what the child must choose
 *     options, claim }                   // answer choices; claim is for true/false
 */
(function (NG) {
  'use strict';

  const { randomInt, pick, shuffle } = NG.Utils;
  let nextQuestionId = 1;

  /** Picks the numbers for one question within the level's ranges. */
  function makeNumbers(operation, level) {
    const range = level[operation];

    switch (operation) {
      case 'addition': {
        const sum = randomInt(range.sumMin, range.sumMax);
        const a = randomInt(range.partMin, sum - range.partMin);
        return { a, b: sum - a, result: sum };
      }
      case 'subtraction': {
        const a = randomInt(range.startMin, range.startMax);
        const b = randomInt(1, a - 1);
        return { a, b, result: a - b };
      }
      case 'multiplication': {
        const b = pick(range.tables);                       // size of each group
        const a = randomInt(range.groupsMin, range.groupsMax); // number of groups
        return { a, b, result: a * b };
      }
      default: { // division
        const b = pick(range.divisors);
        const quotient = randomInt(range.quotientMin, range.quotientMax);
        return { a: b * quotient, b, result: quotient };
      }
    }
  }

  /** Wrong answers that are close to the right one or match a typical mistake. */
  function wrongAnswers(correct, numbers, kind) {
    const candidates = [correct + 1, correct - 1, correct + 2, correct - 2];
    if (correct >= 15) candidates.push(correct + 10, correct - 10);

    switch (kind) {
      case 'subtraction':
        candidates.push(numbers.a + numbers.b);           // added instead of took away
        break;
      case 'multiplication':
        candidates.push(numbers.a + numbers.b, numbers.result + numbers.b, numbers.result - numbers.b);
        break;
      case 'division':
        candidates.push(numbers.b, numbers.a - numbers.b);
        break;
      case 'missing':
        candidates.push(numbers.result);                  // gave the total instead of the gap
        break;
    }

    const unique = [...new Set(candidates)];
    return shuffle(unique.filter((value) => Number.isInteger(value) && value >= 0 && value !== correct));
  }

  function makeOptions(correct, count, numbers, kind) {
    const wrong = wrongAnswers(correct, numbers, kind).slice(0, count - 1);
    let filler = correct + 3;
    while (wrong.length < count - 1) {
      if (!wrong.includes(filler)) wrong.push(filler);
      filler++;
    }
    return shuffle([correct, ...wrong]);
  }

  NG.QuestionGenerator = {
    makeNumbers,

    /** Answer styles a level may use for an operation ("missing" suits + and − only). */
    allowedModes(operation, level) {
      return level.modes.filter(
        (mode) => mode !== 'missing' || operation === 'addition' || operation === 'subtraction'
      );
    },

    build({ operation, numbers, mode, themeId, revisit = false }) {
      const question = {
        id: nextQuestionId++,
        operation,
        symbol: NG.OPERATIONS[operation].symbol,
        a: numbers.a,
        b: numbers.b,
        result: numbers.result,
        mode,
        themeId,
        revisit,
        attempts: 0,
        solved: false,
        helped: false,
        firstTry: false
      };

      if (mode === 'missing') {
        question.correct = numbers.b;
        question.options = makeOptions(numbers.b, 3, numbers, 'missing');
      } else if (mode === 'truefalse') {
        const isTrue = Math.random() < 0.5;
        question.claim = isTrue ? numbers.result : pick(wrongAnswers(numbers.result, numbers, operation));
        question.correct = isTrue;
        question.options = [true, false];
      } else {
        question.correct = numbers.result;
        question.options = makeOptions(numbers.result, mode === 'bubble' ? 4 : 3, numbers, operation);
      }

      return question;
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
