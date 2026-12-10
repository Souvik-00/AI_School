/*
 * Number Garden · Progress
 * ------------------------------------------------------------
 * NG.Round    – one round of 10 questions: streaks, first-try answers,
 *               and mistakes that come back later ("Ollie remembers!").
 * NG.Progress – long-term progress saved on the device: flowers,
 *               level stars, unlocked levels and stickers.
 */
(function (NG) {
  'use strict';

  const { shuffle, pick } = NG.Utils;

  /** A mistake comes back this many questions later. */
  const REVISIT_GAP = 3;
  const MAX_REVISITS_PER_ROUND = 3;

  /** Mixes the operations so the same one rarely appears twice in a row. */
  function buildOperationOrder() {
    const bag = [];
    Object.entries(NG.ROUND_MIX).forEach(([operation, count]) => {
      for (let i = 0; i < count; i++) bag.push(operation);
    });

    let best = bag;
    let bestRepeats = Infinity;
    for (let attempt = 0; attempt < 30 && bestRepeats > 0; attempt++) {
      const order = shuffle(bag);
      const repeats = order.filter((op, i) => i > 0 && op === order[i - 1]).length;
      if (repeats < bestRepeats) {
        best = order;
        bestRepeats = repeats;
      }
    }
    return best;
  }

  class Round {
    constructor(level) {
      this.level = level;
      this.total = NG.QUESTIONS_PER_ROUND;
      this.index = 0;
      this.questions = [];
      this.firstTry = 0;
      this.extraTries = 0;
      this.streak = 0;
      this.bestStreak = 0;
      this.revisitQueue = [];
      this.revisitsAdded = 0;
      this.operationOrder = buildOperationOrder();
      this.usedNumbers = new Set();
      this.themeQueues = {};
      this.lastThemeByOperation = {};
    }

    get current() {
      return this.questions[this.index];
    }

    get isLastQuestion() {
      return this.index >= this.total - 1;
    }

    get solvedCount() {
      return this.questions.filter((q) => q && q.solved).length;
    }

    /** 1–3 stars for the round, based on first-try answers. */
    get stars() {
      if (this.firstTry >= this.total - 1) return 3;
      if (this.firstTry >= Math.ceil(this.total * 0.6)) return 2;
      return 1;
    }

    /** Cycles through an operation's themes so the scenery keeps changing. */
    nextTheme(operation) {
      let queue = this.themeQueues[operation];
      if (!queue || queue.length === 0) {
        queue = shuffle(NG.themesFor(operation).map((theme) => theme.id));
        if (queue.length > 1 && queue[0] === this.lastThemeByOperation[operation]) queue.push(queue.shift());
        this.themeQueues[operation] = queue;
      }
      const themeId = queue.shift();
      this.lastThemeByOperation[operation] = themeId;
      return themeId;
    }

    freshNumbers(operation) {
      let numbers;
      for (let attempt = 0; attempt < 12; attempt++) {
        numbers = NG.QuestionGenerator.makeNumbers(operation, this.level);
        const key = `${operation}:${numbers.a}:${numbers.b}`;
        if (!this.usedNumbers.has(key)) {
          this.usedNumbers.add(key);
          break;
        }
      }
      return numbers;
    }

    /** Creates the question for the current position in the round. */
    prepareQuestion() {
      const previous = this.questions[this.index - 1];
      let operation;
      let numbers;
      let revisit = false;

      const dueIndex = this.revisitQueue.findIndex((item) => item.dueIndex <= this.index);
      if (dueIndex !== -1) {
        ({ operation, numbers } = this.revisitQueue.splice(dueIndex, 1)[0]);
        revisit = true;
      } else {
        operation = this.operationOrder[this.index];
        numbers = this.freshNumbers(operation);
      }

      // Never use the same answer style twice in a row.
      const modes = NG.QuestionGenerator.allowedModes(operation, this.level);
      const freshModes = modes.filter((mode) => !previous || mode !== previous.mode);
      const mode = pick(freshModes.length ? freshModes : modes);

      const question = NG.QuestionGenerator.build({
        operation,
        numbers,
        mode,
        themeId: this.nextTheme(operation),
        revisit
      });
      this.questions[this.index] = question;
      return question;
    }

    advance() {
      this.index++;
      return this.prepareQuestion();
    }

    recordWrong(question) {
      question.attempts++;
      this.extraTries++;
      this.streak = 0;

      const canComeBack =
        question.attempts === 1 &&
        !question.revisit &&
        this.revisitsAdded < MAX_REVISITS_PER_ROUND &&
        this.index + REVISIT_GAP < this.total;

      if (canComeBack) {
        this.revisitQueue.push({
          operation: question.operation,
          numbers: { a: question.a, b: question.b, result: question.result },
          dueIndex: this.index + REVISIT_GAP
        });
        this.revisitsAdded++;
        question.willReturn = true;
      }
    }

    /** Returns true when the answer was right first time without help. */
    recordCorrect(question) {
      question.solved = true;
      question.firstTry = question.attempts === 0 && !question.helped;
      if (question.firstTry) {
        this.firstTry++;
        this.streak++;
        this.bestStreak = Math.max(this.bestStreak, this.streak);
      } else {
        this.streak = 0;
      }
      return question.firstTry;
    }
  }

  NG.Round = Round;

  NG.Progress = {
    get data() {
      return NG.Storage.data;
    },

    levelStars(levelId) {
      return this.data.levelStars[levelId] || 0;
    },

    isLevelUnlocked(levelId) {
      return levelId === 1 || this.levelStars(levelId - 1) >= NG.STARS_TO_UNLOCK_NEXT;
    },

    recordThemeSeen(themeId) {
      if (!this.data.themesSeen.includes(themeId)) {
        this.data.themesSeen.push(themeId);
        NG.Storage.save();
      }
    },

    recordCorrect(question, round) {
      const data = this.data;
      data.flowers++;
      data.totalCorrect++;
      data.operationCorrect[question.operation] = (data.operationCorrect[question.operation] || 0) + 1;
      data.bestStreak = Math.max(data.bestStreak, round.streak);
      if (question.revisit && question.firstTry) data.memoryWins++;
      NG.Storage.save();
    },

    recordShowMeHow() {
      this.data.showMeHowUsed++;
      NG.Storage.save();
    },

    /** Saves the round's stars and reports any level that just unlocked. */
    finishRound(round) {
      const levelId = round.level.id;
      const nextLevel = NG.LEVELS.find((level) => level.id === levelId + 1) || null;
      const wasUnlocked = nextLevel ? this.isLevelUnlocked(nextLevel.id) : true;

      this.data.levelStars[levelId] = this.levelStars(levelId) + round.stars;
      if (round.firstTry === round.total) this.data.perfectRounds++;
      NG.Storage.save();

      const unlockedNow = Boolean(nextLevel && this.isLevelUnlocked(nextLevel.id));
      return {
        stars: round.stars,
        newlyUnlocked: unlockedNow && !wasUnlocked ? nextLevel : null,
        nextLevel: unlockedNow ? nextLevel : null
      };
    },

    /** Awards any stickers whose goal is now reached; returns the new ones. */
    collectNewStickers() {
      const data = this.data;
      const fresh = NG.STICKERS.filter((sticker) => !data.stickers.includes(sticker.id) && sticker.earned(data));
      if (fresh.length) {
        data.stickers.push(...fresh.map((sticker) => sticker.id));
        NG.Storage.save();
      }
      return fresh;
    }
  };
})(window.NumberGarden = window.NumberGarden || {});
