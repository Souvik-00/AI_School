/*
 * Number Garden · বাংলা (Bengali)
 * ------------------------------------------------------------
 * Same keys as en.js. Numbers appear in Bengali digits (০১২…), and
 * counted things use the classifier "টি" (৩টি ব্যাঙ).
 * Please have a native speaker review before classroom use.
 */
(function (NG) {
  'use strict';

  NG.I18n.register({
    code: 'bn',
    name: 'বাংলা',
    htmlLang: 'bn',
    speechLang: 'bn-IN',
    speechRate: 0.8,
    speechPitch: 1.05,
    // Parts of voice names, best first (Windows/Edge, Chrome, macOS/iOS, Android).
    preferredVoices: ['Tanishaa', 'Google বাংলা', 'Bangla India', 'Bengali India'],
    digits: '০১২৩৪৫৬৭৮৯',
    listSeparator: ', ',

    strings: {
      page: { title: 'সংখ্যার বাগান · অঙ্কের অভিযান' },
      app: { name: 'সংখ্যার বাগান', tagline: 'ছোট্ট শেখার অভিযান' },

      settings: {
        language: 'ভাষা',
        soundsOn: '🎵 সুর চালু',
        soundsOff: '🎵 সুর বন্ধ',
        voiceOn: '🔊 কণ্ঠ চালু',
        voiceOff: '🔇 কণ্ঠ বন্ধ',
        voiceMissing: '🔇 কণ্ঠ নেই',
        voiceMissingNote: 'এই ডিভাইসে {language} কণ্ঠ নেই, তাই অলি কথা বলতে পারবে না। সব লেখা পর্দায় থাকবে।',
        speedNormal: '🐇 স্বাভাবিক গতি',
        speedSlow: '🐢 ধীর গতি',
        speedLabel: 'কণ্ঠের গতি'
      },

      hero: {
        eyebrow: 'অঙ্কের অভিযান · {levels}টি স্তর · {worlds}টি জগৎ',
        title: 'তোমার অঙ্কের জাদু বাড়াও!',
        text: 'সংখ্যা নিয়ে খেলো, বাগান গড়ো আর অলির সঙ্গে স্টিকার জমাও।'
      },

      operations: {
        addition: { name: 'যোগ', word: 'যোগ' },
        subtraction: { name: 'বিয়োগ', word: 'বিয়োগ' },
        multiplication: { name: 'গুণ', word: 'গুণ' },
        division: { name: 'ভাগ', word: 'ভাগ' }
      },

      hud: {
        ready: 'খেলতে তৈরি?',
        chooseLevel: 'স্তর বেছে নাও',
        roundComplete: 'রাউন্ড শেষ!',
        question: 'প্রশ্ন {n} / {total}',
        streak: '🔥 পরপর {n}টি',
        flowersTitle: 'তোমার বাগানের ফুল',
        solvedTitle: 'এই রাউন্ডে সমাধান করা প্রশ্ন',
        levels: '🗺️ স্তর',
        progressLabel: 'সমাধান করা প্রশ্ন'
      },

      owl: { name: 'অলি' },

      welcome: {
        tag: 'চলো ঘুরে দেখি',
        prompt: 'নমস্কার, ছোট্ট অভিযাত্রী!',
        hint: 'একটা স্তর বেছে নাও, নানা জগতে প্রশ্নের উত্তর দাও, আর নিজের সংখ্যার বাগান গড়ে তোলো।'
      },

      bubble: { listen: '🔊 আবার শোনো', showMe: '👀 দেখিয়ে দাও' },

      start: {
        chooseLanguage: 'তোমার ভাষা বেছে নাও',
        heading: 'তৈরি হও, গোনা শুরু!',
        text: 'কোনো সময়ের তাড়া নেই। ধীরে-সুস্থে খেলো, যতবার ইচ্ছে আবার চেষ্টা করো, আর আটকে গেলে “দেখিয়ে দাও” টিপো।',
        play: 'এখনই খেলো ➜'
      },

      engine: {
        loading: 'খেলা তৈরি হচ্ছে…',
        ready: 'খেলা তৈরি।',
        failed: 'সহজ সংস্করণ চলছে (গেম ইঞ্জিন লোড হয়নি)।'
      },

      levels: {
        heading: 'তোমার স্তর বেছে নাও',
        prompt: 'খেলার জন্য একটা স্তর বেছে নাও!',
        hint: 'পরের স্তর খুলতে একটা স্তরে {n}টি তারা জেতো।',
        label: 'স্তর {n} · {name}',
        new: 'নতুন!',
        stars: '⭐ {n}',
        lock: '{name}-এ আরও {n}টি ⭐ জেতো',
        ariaOpen: 'স্তর {n}, {name}, {ages}। {stars}টি তারা পাওয়া গেছে।',
        ariaLocked: 'স্তর {n}, {name}, এখনও বন্ধ।',
        ages: 'বয়স {from}–{to} বছর',
        names: { 1: 'বীজ', 2: 'চারা', 3: 'ফুল', 4: 'বড় গাছ' },
        summaries: {
          sharing: '{a} পর্যন্ত সংখ্যা · {b} ভাগে ভাগ করা',
          threeTables: '{a} পর্যন্ত সংখ্যা · {b}, {c} ও {d}-এর নামতা',
          tablesTo: '{a} পর্যন্ত সংখ্যা · {b} পর্যন্ত নামতা'
        }
      },

      buttons: {
        garden: '🌻 আমার বাগান',
        stickers: '📒 স্টিকারের খাতা',
        again: 'আবার খেলো ↻',
        nextLevel: 'স্তর {n}: {name} ➜',
        toLevels: '🗺️ স্তর বেছে নাও',
        next: 'পরের প্রশ্ন ➜',
        seeStars: 'আমার তারা দেখো ➜'
      },

      results: {
        titles: { 1: 'তুমি বাগান গড়েছ!', 2: 'দারুণ হয়েছে!', 3: 'সুপারস্টার মালি!' },
        text: 'তুমি {total}টির মধ্যে {first}টি প্রশ্নের উত্তর প্রথমবারেই ঠিক দিয়েছ আর {total}টি নতুন ফুল ফুটিয়েছ।',
        unlocked: ' 🎉 তুমি স্তর {n}: {name} খুলে ফেলেছ!',
        starsAria: '{max}টির মধ্যে {n}টি তারা',
        firstTry: 'প্রথমবারেই ঠিক',
        extraTries: 'আরও চেষ্টা',
        bestStreak: 'সবচেয়ে বেশি পরপর ঠিক',
        newStickers: 'নতুন স্টিকার!',
        tag: 'রাউন্ড শেষ',
        prompt: 'তুমি পেরেছ, ছোট্ট অভিযাত্রী!',
        hint: 'প্রতিটি চেষ্টায় বুদ্ধি আরও বাড়ে।',
        spoken: { one: 'দারুণ কাজ! তুমি {n}টি তারা জিতেছ।', other: 'দারুণ কাজ! তুমি {n}টি তারা জিতেছ।' },
        spokenUnlocked: ' তুমি {name} স্তর খুলে ফেলেছ!',
        spokenEnd: ' এভাবেই ঘুরে দেখো আর শিখতে থাকো!'
      },

      footer: {
        made: 'কৌতূহলী ছোট্ট মনের জন্য 🌱',
        reset: 'নতুন বাগান শুরু করো',
        phaser: 'Phaser {version}-এ চলছে',
        fallback: 'সহজ HTML সংস্করণ'
      },

      reset: {
        confirm: 'নতুন বাগান শুরু করবে? এতে এই ডিভাইসে রাখা ফুল, তারা আর স্টিকার মুছে যাবে।',
        done: '🌱 নতুন বাগান তৈরি!'
      },

      stickers: {
        title: '📒 আমার স্টিকারের খাতা',
        summary: 'তুমি {total}টির মধ্যে {n}টি স্টিকার জমিয়েছ।',
        collected: 'পেয়ে গেছ!',
        close: 'স্টিকারের খাতা বন্ধ করো',
        ariaGot: '{name}: পেয়ে গেছ',
        ariaNot: '{name}: এখনও নয়। {description}',
        toast: '{emoji} নতুন স্টিকার: {name}!',
        items: {
          'first-sprout': { name: 'প্রথম অঙ্কুর', description: 'প্রথম প্রশ্নের উত্তর দাও।' },
          'hot-streak': { name: 'জ্বলন্ত ধারা', description: 'পরপর {n}টি ঠিক উত্তর দাও।' },
          'lightning': { name: 'বিদ্যুৎ-মগজ', description: 'পরপর {n}টি ঠিক উত্তর দাও।' },
          'rainbow': { name: 'রামধনু দৌড়', description: 'পরপর {n}টি ঠিক উত্তর দাও।' },
          'perfect': { name: 'নিখুঁত রাউন্ড', description: 'একটা রাউন্ডে সব উত্তর প্রথমবারেই ঠিক দাও।' },
          'adding-ace': { name: 'যোগের ওস্তাদ', description: 'যোগের {n}টি প্রশ্নের সমাধান করো।' },
          'take-away-hero': { name: 'বিয়োগের নায়ক', description: 'বিয়োগের {n}টি প্রশ্নের সমাধান করো।' },
          'times-rocket': { name: 'নামতার রকেট', description: 'গুণের {n}টি প্রশ্নের সমাধান করো।' },
          'fair-sharer': { name: 'ন্যায্য ভাগ', description: 'ভাগের {n}টি প্রশ্নের সমাধান করো।' },
          'curious-mind': { name: 'কৌতূহলী মন', description: '“দেখিয়ে দাও” {n} বার দেখো।' },
          'memory-star': { name: 'স্মৃতির তারা', description: 'আবার আসা প্রশ্নের ঠিক উত্তর দাও।' },
          'busy-gardener': { name: 'ব্যস্ত মালি', description: '{n}টি ফুল ফোটাও।' },
          'little-forest': { name: 'ছোট্ট বন', description: '{n}টি ফুল ফোটাও।' },
          'world-explorer': { name: 'জগৎ-অভিযাত্রী', description: 'সবগুলো {n}টি জায়গা ঘুরে দেখো।' },
          'unlock': { name: '{name} খুলেছে', description: '{name} স্তর খোলো।' }
        }
      },

      garden: {
        title: '🌻 আমার বাগান',
        close: 'বাগান বন্ধ করো',
        empty: '🌱 প্রথম ফুল ফোটাতে প্রশ্নের উত্তর দাও!',
        summary: { one: 'তুমি {n}টি ফুল ফুটিয়েছ।', other: 'তুমি {n}টি ফুল ফুটিয়েছ।' },
        trees: { one: ' মানে {n}টি গাছ!', other: ' মানে {n}টি গাছ!' },
        rule: ' প্রতি {n}টি ফুলে একটা গাছ হয়।'
      },

      streak: { banner: '{emoji} পরপর {n}টি ঠিক!' },

      game: {
        remember: '🧠 অলির মনে আছে · ',
        modes: {
          drag: 'ঠিক সংখ্যাটা টেনে উত্তরের বাক্সে আনো, অথবা সেটা টিপো।',
          missing: 'হারানো সংখ্যাটা টেনে খালি বাক্সে আনো, অথবা সেটা টিপো।',
          bubble: 'ঠিক উত্তরের বুদবুদটা ফাটাও!',
          truefalse: 'অলি কি ঠিক বলেছে? “ঠিক” বা “ভুল” বেছে নাও।'
        },
        nowTry: 'এবার তুমি চেষ্টা করো! {instruction}',
        watch: '👀 দেখো আর শোনো…',
        tapLabel: 'অথবা টিপো:',
        chooseLabel: 'বেছে নাও:',
        answerButtons: 'উত্তরের বোতাম',
        answerAria: 'উত্তর {n}',
        trueLabel: '✔ ঠিক',
        falseLabel: '✘ ভুল',
        trueWord: 'ঠিক',
        falseWord: 'ভুল',
        truefalseAsk: 'অলি বলছে উত্তর {claim}। এটা কি ঠিক?',
        praise: ['দারুণ!', 'সাবাশ!', 'চমৎকার!', 'একদম ঠিক!', 'বাহ্!', 'অসাধারণ!', 'খুব ভালো ভেবেছ!'],
        correct: {
          normal: '{praise} {equation}',
          tfTrue: '{praise} হ্যাঁ, এটা ঠিক: {equation}',
          tfFalse: '{praise} এটা ভুল — {equation}',
          remembered: ' 🧠 তোমার মনে ছিল!',
          flower: ' 🌼 একটা নতুন ফুল ফুটল!',
          spoken: '{praise} {spoken}।'
        },
        wrong: {
          text: 'ভালো চেষ্টা! {hint}',
          soon: ' এই প্রশ্নটা আমরা শিগগিরই আবার করব।',
          spoken: 'ভালো চেষ্টা! {hint} আবার চেষ্টা করো।',
          together: 'ভালো চেষ্টা! চলো একসঙ্গে করি।'
        },
        listenSolved: '{spoken}। সাবাশ!'
      },

      hints: {
        truefalse: 'আগে {equation} কষে দেখো, তারপর অলির উত্তর মিলিয়ে নাও।',
        addition: 'দুটো দলকে একসঙ্গে গোনো।',
        additionMissing: '{a} থেকে শুরু করে {result} পর্যন্ত গুনে যাও।',
        subtraction: 'শুধু যেগুলোতে কাটা দাগ নেই, সেগুলো গোনো।',
        subtractionMissing: 'কাটা দাগ দেওয়াগুলো গোনো।',
        multiplication: '{b}টি করে {a}টি দল আছে। {b} করে করে গোনো।',
        division: '{a}টি জিনিস {b}টি সমান দলে ভাগ করো। একটা দলে কতগুলো?'
      },

      speech: { equation: '{a} {word} {b} সমান {result}' },

      board: {
        answer: 'উত্তর',
        wellDone: 'সাবাশ!',
        tryAgain: 'আবার চেষ্টা করো',
        ollieSays: '🦉 অলি বলছে…',
        ollieRight: '✔ অলি ঠিক বলেছে!',
        notClaim: '{claim} নয়! ঠিক উত্তর হলো:',
        loading: 'বাগান তৈরি হচ্ছে…',
        aria: 'খেলার বোর্ড: উত্তর দিতে টানো, ফাটাও বা টিপো',
        cardAria: 'উত্তর {n}। টেনে উত্তরের বাক্সে আনো বা টিপো।',
        bubbleAria: 'বুদবুদ {n} ফাটাও'
      },

      lesson: {
        captions: {
          countOn: '{a} থেকে শুরু করে গুনে যাও',
          together: 'দলগুলো একসঙ্গে করো',
          countAll: 'এবার সবগুলো গোনো',
          countGone: 'যেগুলো চলে গেল, সেগুলো গোনো',
          takeAway: '{n}টি সরিয়ে দাও',
          countLeft: 'যা রইল, তা গোনো',
          groupsOf: '{b}টি করে {a}টি দল',
          shareInto: '{n}টি সমান দলে ভাগ করো',
          countOne: 'একটা দল গোনো'
        },
        speech: {
          addCountOn: '{a} থেকে শুরু করো। {result} পর্যন্ত গুনে যাও: {counts}। আমরা আরও {b}টি গুনলাম, তাই হারানো সংখ্যাটি {b}।',
          addSpaces: '{a} থেকে শুরু করো। এবার {result} পর্যন্ত ফাঁকা জায়গাগুলো গোনো: {counts}। এগুলো আরও {b}টি, তাই হারানো সংখ্যাটি {b}।',
          addTogether: 'দুটো দল একসঙ্গে করো, তারপর সবগুলো গোনো। {counts}। তাহলে {spoken}।',
          subMissing: 'যেগুলো চলে গেল, সেগুলো গোনো: {counts}। {n}টি চলে গেছে, তাই হারানো সংখ্যাটি {n}।',
          subTakeAway: '{n}টি {items} চলে গেল। যা রইল, তা গোনো: {counts}। তাহলে {spoken}।',
          multiply: '{b}টি করে {a}টি দল আছে। {b} করে করে গোনো: {counts}। তাহলে {spoken}।',
          divide: '{a}টি {items} {b}টি সমান দলে একটা একটা করে ভাগ করো। এবার একটা দল গোনো: {counts}। প্রতিটি দল পেল {result}টি, তাহলে {spoken}।',
          tfRight: ' অলি বলেছিল {claim}, তাই অলি ঠিক বলেছে!',
          tfWrong: ' অলি বলেছিল {claim}, তাই এটা ভুল।'
        }
      },

      themes: {
        berries: {
          name: 'বেরির বাগান', items: 'স্ট্রবেরি',
          story: 'অলি {a}টি স্ট্রবেরি তুলল, তারপর আরও {b}টি তুলল।', ask: 'মোট কতগুলো স্ট্রবেরি হলো?',
          storyMissing: 'অলির কাছে {a}টি স্ট্রবেরি আছে, কিন্তু পিঠের জন্য {result}টি লাগবে।', askMissing: 'অলির আর কতগুলো স্ট্রবেরি লাগবে?'
        },
        bees: {
          name: 'মৌমাছির মাঠ', items: 'মৌমাছি',
          story: 'সূর্যমুখীর ওপর {a}টি মৌমাছি গুনগুন করছে। আরও {b}টি মৌমাছি উড়ে এল।', ask: 'এখন কতগুলো মৌমাছি আছে?',
          storyMissing: 'সূর্যমুখীর ওপর {a}টি মৌমাছি আছে। একটু পরে হলো {result}টি।', askMissing: 'কতগুলো মৌমাছি উড়ে এল?'
        },
        balloons: {
          name: 'বেলুনের মেলা', items: 'বেলুন',
          story: 'জোকারের কাছে {a}টি বেলুন আছে, সে আরও {b}টি পেল।', ask: 'মোট কতগুলো বেলুন হলো?',
          storyMissing: 'জোকারের কাছে {a}টি বেলুন আছে, তার চাই {result}টি।', askMissing: 'জোকারের আর কতগুলো বেলুন লাগবে?'
        },
        frogs: {
          name: 'ব্যাঙের পুকুর', items: 'ব্যাঙ',
          story: '{a}টি ব্যাঙ শাপলা পাতায় বসে আছে। {b}টি ব্যাঙ লাফিয়ে চলে গেল।', ask: 'কতগুলো ব্যাঙ রইল?',
          storyMissing: '{a}টি ব্যাঙ শাপলা পাতায় বসে আছে। কয়েকটা লাফিয়ে চলে গেল, রইল {result}টি।', askMissing: 'কতগুলো ব্যাঙ লাফিয়ে চলে গেল?'
        },
        cookies: {
          name: 'বিস্কুটের রান্নাঘর', items: 'বিস্কুট',
          story: 'বয়ামে {a}টি বিস্কুট আছে। অলি {b}টি খেয়ে ফেলল।', ask: 'কতগুলো বিস্কুট রইল?',
          storyMissing: 'বয়ামে {a}টি বিস্কুট আছে। অলি কয়েকটা খেল, রইল {result}টি।', askMissing: 'অলি কতগুলো বিস্কুট খেল?'
        },
        bus: {
          name: 'বাস স্টপ', items: 'শিশু',
          story: 'বাসে {a}জন শিশু আছে। স্টপে {b}জন নেমে গেল।', ask: 'বাসে এখনও কতজন শিশু আছে?',
          storyMissing: 'বাসে {a}জন শিশু আছে। কয়েকজন নেমে গেল, রইল {result}জন।', askMissing: 'কতজন শিশু নেমে গেল?'
        },
        orchard: {
          name: 'আপেল বাগান', items: 'আপেল',
          story: '{a}টি আপেল গাছ আছে, প্রতিটি গাছে {b}টি করে আপেল।', ask: 'মোট কতগুলো আপেল?'
        },
        rockets: {
          name: 'মহাকাশের রকেট', items: 'তারা',
          story: '{a}টি রকেট, প্রতিটি রকেট মহাকাশে {b}টি করে তারা নিয়ে যাচ্ছে।', ask: 'মোট কতগুলো তারা?'
        },
        bakery: {
          name: 'কাপকেকের বেকারি', items: 'কাপকেক',
          story: 'বেকার {a}টি ট্রে সাজাল, প্রতিটি ট্রেতে {b}টি করে কাপকেক।', ask: 'মোট কতগুলো কাপকেক?'
        },
        pirates: {
          name: 'জলদস্যুর গুপ্তধন', items: 'সোনার মোহর',
          story: 'জলদস্যুরা {a}টি সোনার মোহর {b}টি সিন্দুকে সমান করে ভাগ করল।', ask: 'প্রতিটি সিন্দুকে কতগুলো মোহর যাবে?'
        },
        puppies: {
          name: 'কুকুরছানার পার্ক', items: 'হাড়',
          story: '{a}টি হাড় {b}টি ক্ষুধার্ত কুকুরছানার মধ্যে সমান ভাগ করা হলো।', ask: 'প্রতিটি কুকুরছানা কতগুলো হাড় পেল?'
        },
        pizza: {
          name: 'পিৎজা পার্টি', items: 'পিৎজার টুকরো',
          story: 'পিৎজার {a}টি টুকরো {b}টি প্লেটে সমান করে রাখা হলো।', ask: 'প্রতিটি প্লেটে কতগুলো টুকরো?'
        }
      }
    }
  });
})(window.NumberGarden = window.NumberGarden || {});
