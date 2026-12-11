/*
 * Number Garden · English
 * ------------------------------------------------------------
 * This is the reference language: every key used in the game exists
 * here. Other language files use the same keys; anything they leave
 * out falls back to this English text.
 *
 * {name} placeholders are filled in by the game. Numbers in them are
 * shown in the language's own digits automatically.
 * Entries with "one" / "other" are used for singular and plural.
 */
(function (NG) {
  'use strict';

  NG.I18n.register({
    code: 'en',
    name: 'English',
    htmlLang: 'en',
    speechLang: 'en-IN',
    speechRate: 0.85,
    speechPitch: 1.08,
    // Parts of voice names, best first (Windows/Edge, Chrome, macOS/iOS, Android).
    preferredVoices: ['Neerja', 'Heera', 'Google English (India)', 'Veena', 'Rishi', 'English India'],
    digits: '0123456789',
    listSeparator: ', ',

    strings: {
      page: { title: 'Number Garden · Maths Adventure' },
      app: { name: 'Number Garden', tagline: 'Little learning adventures' },

      settings: {
        language: 'Language',
        soundsOn: '🎵 Sounds on',
        soundsOff: '🎵 Sounds off',
        voiceOn: '🔊 Voice on',
        voiceOff: '🔇 Voice off',
        voiceMissing: '🔇 No voice',
        voiceMissingNote: 'This device has no {language} voice, so Ollie can’t speak. All the words are still on screen.',
        speedNormal: '🐇 Normal speed',
        speedSlow: '🐢 Slow speed',
        speedLabel: 'Voice speed'
      },

      hero: {
        eyebrow: 'MATHS ADVENTURE · {levels} LEVELS · {worlds} WORLDS',
        title: 'Grow your maths magic!',
        text: 'Play with numbers, grow a garden and collect stickers with Ollie.'
      },

      operations: {
        addition: { name: 'Addition', word: 'plus' },
        subtraction: { name: 'Subtraction', word: 'minus' },
        multiplication: { name: 'Multiplication', word: 'times' },
        division: { name: 'Division', word: 'divided by' }
      },

      hud: {
        ready: 'Ready to play?',
        chooseLevel: 'Choose a level',
        roundComplete: 'Round complete!',
        question: 'Question {n} of {total}',
        streak: '🔥 {n} in a row',
        flowersTitle: 'Flowers in your garden',
        solvedTitle: 'Questions solved this round',
        levels: '🗺️ Levels',
        progressLabel: 'Questions solved'
      },

      owl: { name: 'OLLIE' },

      welcome: {
        tag: "LET'S EXPLORE",
        prompt: 'Hello, little explorer!',
        hint: 'Pick a level, answer questions in lots of different worlds, and grow your very own number garden.'
      },

      bubble: { listen: '🔊 Listen again', showMe: '👀 Show me how' },

      start: {
        chooseLanguage: 'Choose your language',
        heading: 'Ready, set, count!',
        text: 'There’s no timer. Take your time, try again whenever you need, and tap “Show me how” if you get stuck.',
        play: 'Play now ➜'
      },

      engine: {
        loading: 'Loading the game engine…',
        ready: 'Game engine ready.',
        failed: 'Playing the simple version (the game engine could not load).'
      },

      levels: {
        heading: 'Choose your level',
        prompt: 'Pick a level to play!',
        hint: 'Earn {n} stars in a level to unlock the next one.',
        label: 'Level {n} · {name}',
        new: 'New!',
        stars: '⭐ {n}',
        lock: 'Earn {n} more ⭐ in {name}',
        ariaOpen: 'Level {n}, {name}, {ages}. {stars} stars earned.',
        ariaLocked: 'Level {n}, {name}, locked.',
        ages: 'Ages {from}–{to}',
        names: { 1: 'Seedling', 2: 'Sprout', 3: 'Bloom', 4: 'Big Tree' },
        summaries: {
          sharing: 'Numbers up to {a} · sharing into {b}',
          threeTables: 'Numbers up to {a} · {b}, {c} and {d} times tables',
          tablesTo: 'Numbers up to {a} · times tables to {b}'
        }
      },

      buttons: {
        garden: '🌻 My garden',
        stickers: '📒 Sticker book',
        again: 'Play again ↻',
        nextLevel: 'Level {n}: {name} ➜',
        toLevels: '🗺️ Choose level',
        next: 'Next question ➜',
        seeStars: 'See my stars ➜'
      },

      results: {
        titles: { 1: 'You grew a garden!', 2: 'Great growing!', 3: 'Superstar gardener!' },
        text: 'You answered {first} of {total} questions right first time and grew {total} new flowers.',
        unlocked: ' 🎉 You unlocked Level {n}: {name}!',
        starsAria: '{n} out of {max} stars',
        firstTry: 'Right first time',
        extraTries: 'Extra tries',
        bestStreak: 'Best streak',
        newStickers: 'New stickers!',
        tag: 'ROUND COMPLETE',
        prompt: 'You did it, little explorer!',
        hint: 'Every try helps your brain grow.',
        spoken: { one: 'Fantastic work! You earned {n} star.', other: 'Fantastic work! You earned {n} stars.' },
        spokenUnlocked: ' You unlocked the {name} level!',
        spokenEnd: ' Keep exploring and learning!'
      },

      footer: {
        made: 'Made for curious little minds 🌱',
        reset: 'Start a new garden',
        phaser: 'Running on Phaser {version}',
        fallback: 'Simple HTML version'
      },

      reset: {
        confirm: 'Start a new garden? This clears flowers, stars and stickers saved on this device.',
        done: '🌱 A fresh garden is ready!'
      },

      stickers: {
        title: '📒 My sticker book',
        summary: 'You have collected {n} of {total} stickers.',
        collected: 'Collected!',
        close: 'Close sticker book',
        ariaGot: '{name}: collected',
        ariaNot: '{name}: not yet. {description}',
        toast: '{emoji} New sticker: {name}!',
        items: {
          'first-sprout': { name: 'First Sprout', description: 'Answer your first question.' },
          'hot-streak': { name: 'Hot Streak', description: 'Get {n} right in a row.' },
          'lightning': { name: 'Lightning Brain', description: 'Get {n} right in a row.' },
          'rainbow': { name: 'Rainbow Run', description: 'Get {n} right in a row.' },
          'perfect': { name: 'Perfect Round', description: 'Get every answer right first time in a round.' },
          'adding-ace': { name: 'Adding Ace', description: 'Solve {n} addition questions.' },
          'take-away-hero': { name: 'Take-Away Hero', description: 'Solve {n} subtraction questions.' },
          'times-rocket': { name: 'Times Table Rocket', description: 'Solve {n} multiplication questions.' },
          'fair-sharer': { name: 'Fair Sharer', description: 'Solve {n} division questions.' },
          'curious-mind': { name: 'Curious Mind', description: 'Watch “Show me how” {n} times.' },
          'memory-star': { name: 'Memory Star', description: 'Get a “try again later” question right.' },
          'busy-gardener': { name: 'Busy Gardener', description: 'Grow {n} flowers.' },
          'little-forest': { name: 'Little Forest', description: 'Grow {n} flowers.' },
          'world-explorer': { name: 'World Explorer', description: 'Visit all {n} places.' },
          'unlock': { name: '{name} Unlocked', description: 'Unlock the {name} level.' }
        }
      },

      garden: {
        title: '🌻 My garden',
        close: 'Close garden',
        empty: '🌱 Answer questions to grow your first flower!',
        summary: { one: 'You have grown {n} flower.', other: 'You have grown {n} flowers.' },
        trees: { one: ' That’s {n} tree!', other: ' That’s {n} trees!' },
        rule: ' Every {n} flowers become a tree.'
      },

      streak: { banner: '{emoji} {n} in a row!' },

      game: {
        remember: '🧠 OLLIE REMEMBERS · ',
        modes: {
          drag: 'Drag the right number into the answer box, or tap it.',
          missing: 'Drag the missing number into the empty box, or tap it.',
          bubble: 'Pop the bubble with the right answer!',
          truefalse: 'Is Ollie right? Choose True or Not true.'
        },
        nowTry: 'Now you try! {instruction}',
        watch: '👀 Watch and listen…',
        tapLabel: 'Or tap:',
        chooseLabel: 'Choose:',
        answerButtons: 'Answer buttons',
        answerAria: 'Answer {n}',
        trueLabel: '✔ True',
        falseLabel: '✘ Not true',
        trueWord: 'True',
        falseWord: 'Not true',
        truefalseAsk: 'Ollie thinks the answer is {claim}. Is that true?',
        praise: ['Wonderful!', 'Super!', 'Brilliant!', 'You got it!', 'Amazing!', 'Fantastic!', 'Great thinking!'],
        correct: {
          normal: '{praise} {equation}.',
          tfTrue: '{praise} Yes, it’s true: {equation}.',
          tfFalse: '{praise} It’s not true — {equation}.',
          remembered: ' 🧠 You remembered!',
          flower: ' 🌼 A new flower grew!',
          spoken: '{praise} {spoken}.'
        },
        wrong: {
          text: 'Good try! {hint}',
          soon: ' We’ll practise this one again soon.',
          spoken: 'Good try! {hint} Try again.',
          together: 'Good try! Let’s work it out together.'
        },
        listenSolved: '{spoken}. Well done!'
      },

      hints: {
        truefalse: 'Work out {equation} first, then check Ollie’s answer.',
        addition: 'Count both groups together.',
        additionMissing: 'Start at {a} and count on to {result}.',
        subtraction: 'Count only the ones that are not crossed out.',
        subtractionMissing: 'Count the crossed-out ones.',
        multiplication: 'There are {a} groups of {b}. Skip count by {b}.',
        division: 'Share {a} equally into {b} groups. How many are in one group?'
      },

      speech: { equation: '{a} {word} {b} is {result}' },

      board: {
        answer: 'ANSWER',
        wellDone: 'WELL DONE!',
        tryAgain: 'TRY AGAIN',
        ollieSays: '🦉 Ollie says…',
        ollieRight: '✔ Ollie was right!',
        notClaim: 'Not {claim}! The answer is:',
        loading: 'Loading the garden…',
        aria: 'Game board: drag, pop or tap to answer',
        cardAria: 'Answer {n}. Drag to the answer box or tap.',
        bubbleAria: 'Pop bubble {n}'
      },

      lesson: {
        captions: {
          countOn: 'Start at {a}, then count on',
          together: 'Put the groups together',
          countAll: 'Now count them all',
          countGone: 'Count the ones that went away',
          takeAway: 'Take away {n}',
          countLeft: 'Count what is left',
          groupsOf: '{a} groups of {b}',
          shareInto: 'Share into {n} equal groups',
          countOne: 'Count one group'
        },
        speech: {
          addCountOn: 'Start at {a}. Count on to {result}: {counts}. We counted on {b}, so the missing number is {b}.',
          addSpaces: 'Start at {a}. Now count the empty spaces up to {result}: {counts}. That is {b} more, so the missing number is {b}.',
          addTogether: 'Put the two groups together, then count them all. {counts}. So {spoken}.',
          subMissing: 'Count the ones that went away: {counts}. {n} went away, so the missing number is {n}.',
          subTakeAway: '{n} {items} go away. Count what is left: {counts}. So {spoken}.',
          multiply: 'There are {a} groups of {b}. Skip count by {b}: {counts}. So {spoken}.',
          divide: 'Share {a} {items} into {b} equal groups, one at a time. Now count one group: {counts}. Each group gets {result}, so {spoken}.',
          tfRight: ' Ollie said {claim}, so Ollie was right!',
          tfWrong: ' Ollie said {claim}, so that is not true.'
        }
      },

      themes: {
        berries: {
          name: 'Berry Garden', items: 'strawberries',
          story: 'Ollie picks {a} strawberries, then {b} more.', ask: 'How many strawberries are there in all?',
          storyMissing: 'Ollie has {a} strawberries but needs {result} for a pie.', askMissing: 'How many more strawberries does Ollie need?'
        },
        bees: {
          name: 'Bee Meadow', items: 'bees',
          story: '{a} bees buzz on the sunflower. {b} more bees fly in.', ask: 'How many bees are there now?',
          storyMissing: '{a} bees are buzzing on the sunflower. Soon there are {result}.', askMissing: 'How many bees flew in?'
        },
        balloons: {
          name: 'Balloon Fair', items: 'balloons',
          story: 'The clown has {a} balloons and gets {b} more.', ask: 'How many balloons are there in all?',
          storyMissing: 'The clown has {a} balloons and wants {result}.', askMissing: 'How many more balloons does the clown need?'
        },
        frogs: {
          name: 'Frog Pond', items: 'frogs',
          story: '{a} frogs sit on lily pads. {b} frogs hop away.', ask: 'How many frogs are left?',
          storyMissing: '{a} frogs sit on lily pads. Some hop away and {result} are left.', askMissing: 'How many frogs hopped away?'
        },
        cookies: {
          name: 'Cookie Kitchen', items: 'cookies',
          story: 'There are {a} cookies in the jar. Ollie eats {b}.', ask: 'How many cookies are left?',
          storyMissing: 'There are {a} cookies in the jar. Ollie eats some and {result} are left.', askMissing: 'How many cookies did Ollie eat?'
        },
        bus: {
          name: 'Bus Stop', items: 'children',
          story: '{a} children ride the bus. {b} get off at the stop.', ask: 'How many children are still on the bus?',
          storyMissing: '{a} children ride the bus. Some get off and {result} stay on.', askMissing: 'How many children got off?'
        },
        orchard: {
          name: 'Apple Orchard', items: 'apples',
          story: 'There are {a} apple trees with {b} apples on each tree.', ask: 'How many apples are there altogether?'
        },
        rockets: {
          name: 'Space Rockets', items: 'stars',
          story: '{a} rockets each carry {b} stars into space.', ask: 'How many stars are there in total?'
        },
        bakery: {
          name: 'Cupcake Bakery', items: 'cupcakes',
          story: 'The baker fills {a} trays with {b} cupcakes on each tray.', ask: 'How many cupcakes are there?'
        },
        pirates: {
          name: 'Pirate Treasure', items: 'gold coins',
          story: 'The pirates share {a} gold coins equally between {b} treasure chests.', ask: 'How many coins go in each chest?'
        },
        puppies: {
          name: 'Puppy Park', items: 'bones',
          story: '{a} bones are shared equally between {b} hungry puppies.', ask: 'How many bones does each puppy get?'
        },
        pizza: {
          name: 'Pizza Party', items: 'pizza slices',
          story: '{a} pizza slices are shared equally onto {b} plates.', ask: 'How many slices go on each plate?'
        }
      }
    }
  });
})(window.NumberGarden = window.NumberGarden || {});
