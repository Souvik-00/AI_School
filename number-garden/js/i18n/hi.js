/*
 * Number Garden · हिन्दी (Hindi)
 * ------------------------------------------------------------
 * Same keys as en.js. Numbers appear in Devanagari digits (०१२…).
 * Sentences about Ollie use the "ने" form (ऑली ने कहा), which keeps
 * the verb neutral, so Ollie needs no grammatical gender.
 * Please have a native speaker review before classroom use.
 */
(function (NG) {
  'use strict';

  NG.I18n.register({
    code: 'hi',
    name: 'हिन्दी',
    htmlLang: 'hi',
    speechLang: 'hi-IN',
    speechRate: 0.8,
    speechPitch: 1.05,
    // Parts of voice names, best first (Windows/Edge, Chrome, macOS/iOS, Android).
    preferredVoices: ['Swara', 'Kalpana', 'Google हिन्दी', 'Lekha', 'Hindi India'],
    digits: '०१२३४५६७८९',
    listSeparator: ', ',

    strings: {
      page: { title: 'अंकों का बगीचा · गणित का रोमांच' },
      app: { name: 'अंकों का बगीचा', tagline: 'सीखने के छोटे-छोटे रोमांच' },

      settings: {
        language: 'भाषा',
        soundsOn: '🎵 धुनें चालू',
        soundsOff: '🎵 धुनें बंद',
        voiceOn: '🔊 आवाज़ चालू',
        voiceOff: '🔇 आवाज़ बंद',
        voiceMissing: '🔇 आवाज़ नहीं',
        voiceMissingNote: 'इस डिवाइस में {language} की आवाज़ नहीं है, इसलिए ऑली की आवाज़ नहीं आएगी। सारे शब्द स्क्रीन पर दिखते रहेंगे।',
        speedNormal: '🐇 सामान्य गति',
        speedSlow: '🐢 धीमी गति',
        speedLabel: 'आवाज़ की गति'
      },

      hero: {
        eyebrow: 'गणित का रोमांच · {levels} स्तर · {worlds} दुनिया',
        title: 'अपना गणित का जादू बढ़ाओ!',
        text: 'अंकों से खेलो, बगीचा उगाओ और ऑली के साथ स्टिकर इकट्ठा करो।'
      },

      operations: {
        addition: { name: 'जोड़', word: 'जमा' },
        subtraction: { name: 'घटाव', word: 'घटा' },
        multiplication: { name: 'गुणा', word: 'गुणा' },
        division: { name: 'भाग', word: 'भाग' }
      },

      hud: {
        ready: 'खेलने के लिए तैयार?',
        chooseLevel: 'स्तर चुनो',
        roundComplete: 'राउंड पूरा!',
        question: 'सवाल {n} / {total}',
        streak: '🔥 लगातार {n}',
        flowersTitle: 'तुम्हारे बगीचे के फूल',
        solvedTitle: 'इस राउंड में हल किए सवाल',
        levels: '🗺️ स्तर',
        progressLabel: 'हल किए सवाल'
      },

      owl: { name: 'ऑली' },

      welcome: {
        tag: 'चलो खोजें',
        prompt: 'नमस्ते, नन्हे खोजी!',
        hint: 'एक स्तर चुनो, अलग-अलग दुनिया में सवाल हल करो, और अपना खुद का अंकों का बगीचा उगाओ।'
      },

      bubble: { listen: '🔊 फिर से सुनो', showMe: '👀 मुझे दिखाओ' },

      start: {
        chooseLanguage: 'अपनी भाषा चुनो',
        heading: 'तैयार हो जाओ, गिनती शुरू!',
        text: 'कोई समय सीमा नहीं है। आराम से खेलो, जितनी बार चाहो फिर से कोशिश करो, और अटक जाओ तो “मुझे दिखाओ” दबाओ।',
        play: 'अभी खेलो ➜'
      },

      engine: {
        loading: 'खेल तैयार हो रहा है…',
        ready: 'खेल तैयार है।',
        failed: 'सरल संस्करण चल रहा है (गेम इंजन लोड नहीं हो सका)।'
      },

      levels: {
        heading: 'अपना स्तर चुनो',
        prompt: 'खेलने के लिए एक स्तर चुनो!',
        hint: 'अगला स्तर खोलने के लिए किसी स्तर में {n} सितारे जीतो।',
        label: 'स्तर {n} · {name}',
        new: 'नया!',
        stars: '⭐ {n}',
        lock: '{name} में {n} और ⭐ जीतो',
        ariaOpen: 'स्तर {n}, {name}, {ages}। {stars} सितारे मिले।',
        ariaLocked: 'स्तर {n}, {name}, अभी बंद है।',
        ages: 'उम्र {from}–{to} साल',
        names: { 1: 'बीज', 2: 'अंकुर', 3: 'फूल', 4: 'बड़ा पेड़' },
        summaries: {
          sharing: '{a} तक की संख्याएँ · {b} में बाँटना',
          threeTables: '{a} तक की संख्याएँ · {b}, {c} और {d} के पहाड़े',
          tablesTo: '{a} तक की संख्याएँ · {b} तक के पहाड़े'
        }
      },

      buttons: {
        garden: '🌻 मेरा बगीचा',
        stickers: '📒 स्टिकर बुक',
        again: 'फिर से खेलो ↻',
        nextLevel: 'स्तर {n}: {name} ➜',
        toLevels: '🗺️ स्तर चुनो',
        next: 'अगला सवाल ➜',
        seeStars: 'मेरे सितारे देखो ➜'
      },

      results: {
        titles: { 1: 'तुमने बगीचा उगाया!', 2: 'बहुत बढ़िया!', 3: 'सुपरस्टार माली!' },
        text: 'तुमने {total} में से {first} सवाल पहली बार में सही किए और {total} नए फूल उगाए।',
        unlocked: ' 🎉 तुमने स्तर {n}: {name} खोल लिया!',
        starsAria: '{max} में से {n} सितारे',
        firstTry: 'पहली बार में सही',
        extraTries: 'और कोशिशें',
        bestStreak: 'सबसे ज़्यादा लगातार सही',
        newStickers: 'नए स्टिकर!',
        tag: 'राउंड पूरा',
        prompt: 'तुमने कर दिखाया, नन्हे खोजी!',
        hint: 'हर कोशिश से दिमाग़ और तेज़ होता है।',
        spoken: { one: 'शाबाश! तुमने {n} सितारा जीता।', other: 'शाबाश! तुमने {n} सितारे जीते।' },
        spokenUnlocked: ' तुमने {name} स्तर खोल लिया!',
        spokenEnd: ' ऐसे ही खोजते और सीखते रहो!'
      },

      footer: {
        made: 'जिज्ञासु नन्हे दिमाग़ों के लिए 🌱',
        reset: 'नया बगीचा शुरू करो',
        phaser: 'Phaser {version} पर चल रहा है',
        fallback: 'सरल HTML संस्करण'
      },

      reset: {
        confirm: 'नया बगीचा शुरू करें? इससे इस डिवाइस पर सहेजे गए फूल, सितारे और स्टिकर मिट जाएँगे।',
        done: '🌱 नया बगीचा तैयार है!'
      },

      stickers: {
        title: '📒 मेरी स्टिकर बुक',
        summary: 'तुमने {total} में से {n} स्टिकर इकट्ठा किए हैं।',
        collected: 'मिल गया!',
        close: 'स्टिकर बुक बंद करो',
        ariaGot: '{name}: मिल गया',
        ariaNot: '{name}: अभी नहीं। {description}',
        toast: '{emoji} नया स्टिकर: {name}!',
        items: {
          'first-sprout': { name: 'पहला अंकुर', description: 'अपने पहले सवाल का जवाब दो।' },
          'hot-streak': { name: 'गरमागरम लड़ी', description: 'लगातार {n} सही जवाब दो।' },
          'lightning': { name: 'बिजली-सा दिमाग़', description: 'लगातार {n} सही जवाब दो।' },
          'rainbow': { name: 'इंद्रधनुष दौड़', description: 'लगातार {n} सही जवाब दो।' },
          'perfect': { name: 'परफ़ेक्ट राउंड', description: 'एक राउंड में हर जवाब पहली बार में सही दो।' },
          'adding-ace': { name: 'जोड़ का उस्ताद', description: 'जोड़ के {n} सवाल हल करो।' },
          'take-away-hero': { name: 'घटाव का हीरो', description: 'घटाव के {n} सवाल हल करो।' },
          'times-rocket': { name: 'पहाड़ों का रॉकेट', description: 'गुणा के {n} सवाल हल करो।' },
          'fair-sharer': { name: 'बराबर का बँटवारा', description: 'भाग के {n} सवाल हल करो।' },
          'curious-mind': { name: 'जिज्ञासु मन', description: '“मुझे दिखाओ” {n} बार देखो।' },
          'memory-star': { name: 'याददाश्त का सितारा', description: 'दोबारा आए सवाल का सही जवाब दो।' },
          'busy-gardener': { name: 'मेहनती माली', description: '{n} फूल उगाओ।' },
          'little-forest': { name: 'छोटा-सा जंगल', description: '{n} फूल उगाओ।' },
          'world-explorer': { name: 'दुनिया का खोजी', description: 'सभी {n} जगहें घूमो।' },
          'unlock': { name: '{name} खुल गया', description: '{name} स्तर खोलो।' }
        }
      },

      garden: {
        title: '🌻 मेरा बगीचा',
        close: 'बगीचा बंद करो',
        empty: '🌱 अपना पहला फूल उगाने के लिए सवाल हल करो!',
        summary: { one: 'तुमने {n} फूल उगाया है।', other: 'तुमने {n} फूल उगाए हैं।' },
        trees: { one: ' यानी {n} पेड़!', other: ' यानी {n} पेड़!' },
        rule: ' हर {n} फूल मिलकर एक पेड़ बन जाते हैं।'
      },

      streak: { banner: '{emoji} लगातार {n} सही!' },

      game: {
        remember: '🧠 ऑली को याद है · ',
        modes: {
          drag: 'सही संख्या को उत्तर वाले डिब्बे में खींचो, या उसे दबाओ।',
          missing: 'छूटी हुई संख्या को खाली डिब्बे में खींचो, या उसे दबाओ।',
          bubble: 'सही उत्तर वाला बुलबुला फोड़ो!',
          truefalse: 'क्या ऑली का उत्तर सही है? “सही” या “गलत” चुनो।'
        },
        nowTry: 'अब तुम कोशिश करो! {instruction}',
        watch: '👀 देखो और सुनो…',
        tapLabel: 'या दबाओ:',
        chooseLabel: 'चुनो:',
        answerButtons: 'उत्तर के बटन',
        answerAria: 'उत्तर {n}',
        trueLabel: '✔ सही',
        falseLabel: '✘ गलत',
        trueWord: 'सही',
        falseWord: 'गलत',
        truefalseAsk: 'ऑली के हिसाब से उत्तर {claim} है। क्या यह सही है?',
        praise: ['बहुत बढ़िया!', 'शाबाश!', 'कमाल कर दिया!', 'बिल्कुल सही!', 'वाह!', 'शानदार!', 'बहुत अच्छा सोचा!'],
        correct: {
          normal: '{praise} {equation}',
          tfTrue: '{praise} हाँ, यह सही है: {equation}',
          tfFalse: '{praise} यह गलत है — {equation}',
          remembered: ' 🧠 तुम्हें याद रहा!',
          flower: ' 🌼 एक नया फूल खिला!',
          spoken: '{praise} {spoken}।'
        },
        wrong: {
          text: 'अच्छी कोशिश! {hint}',
          soon: ' यह सवाल हम जल्दी फिर से करेंगे।',
          spoken: 'अच्छी कोशिश! {hint} फिर से कोशिश करो।',
          together: 'अच्छी कोशिश! चलो साथ में हल करते हैं।'
        },
        listenSolved: '{spoken}। शाबाश!'
      },

      hints: {
        truefalse: 'पहले {equation} हल करो, फिर ऑली का उत्तर जाँचो।',
        addition: 'दोनों समूहों को साथ में गिनो।',
        additionMissing: '{a} से शुरू करो और {result} तक आगे गिनो।',
        subtraction: 'सिर्फ़ उन्हें गिनो जिन पर क्रॉस नहीं लगा है।',
        subtractionMissing: 'क्रॉस लगे हुए को गिनो।',
        multiplication: '{a} समूह हैं, हर समूह में {b}। {b}-{b} करके गिनो।',
        division: '{a} को {b} बराबर समूहों में बाँटो। एक समूह में कितने हैं?'
      },

      speech: { equation: '{a} {word} {b} बराबर {result}' },

      board: {
        answer: 'उत्तर',
        wellDone: 'शाबाश!',
        tryAgain: 'फिर कोशिश करो',
        ollieSays: '🦉 ऑली ने कहा…',
        ollieRight: '✔ ऑली का उत्तर सही है!',
        notClaim: '{claim} नहीं! सही उत्तर है:',
        loading: 'बगीचा तैयार हो रहा है…',
        aria: 'खेल का मैदान: उत्तर देने के लिए खींचो, फोड़ो या दबाओ',
        cardAria: 'उत्तर {n}। उत्तर वाले डिब्बे में खींचो या दबाओ।',
        bubbleAria: 'बुलबुला {n} फोड़ो'
      },

      lesson: {
        captions: {
          countOn: '{a} से शुरू करो, फिर आगे गिनो',
          together: 'समूहों को मिलाओ',
          countAll: 'अब सबको गिनो',
          countGone: 'जो चले गए, उन्हें गिनो',
          takeAway: '{n} हटाओ',
          countLeft: 'जो बचे, उन्हें गिनो',
          groupsOf: '{a} समूह, हर एक में {b}',
          shareInto: '{n} बराबर समूहों में बाँटो',
          countOne: 'एक समूह गिनो'
        },
        speech: {
          addCountOn: '{a} से शुरू करो। {result} तक आगे गिनो: {counts}। हमने {b} और गिने, तो छूटी हुई संख्या {b} है।',
          addSpaces: '{a} से शुरू करो। अब {result} तक खाली जगहें गिनो: {counts}। ये {b} और हैं, तो छूटी हुई संख्या {b} है।',
          addTogether: 'दोनों समूहों को मिलाओ, फिर सबको गिनो। {counts}। तो {spoken}।',
          subMissing: 'जो चले गए, उन्हें गिनो: {counts}। {n} चले गए, तो छूटी हुई संख्या {n} है।',
          subTakeAway: '{n} {items} चले गए। जो बचे, उन्हें गिनो: {counts}। तो {spoken}।',
          multiply: '{a} समूह हैं, हर समूह में {b}। {b}-{b} करके गिनो: {counts}। तो {spoken}।',
          divide: '{a} {items}, {b} बराबर समूहों में एक-एक करके बाँटो। अब एक समूह गिनो: {counts}। हर समूह को {result} मिले, तो {spoken}।',
          tfRight: ' ऑली ने {claim} कहा था, तो ऑली का उत्तर सही है!',
          tfWrong: ' ऑली ने {claim} कहा था, तो यह गलत है।'
        }
      },

      themes: {
        berries: {
          name: 'बेरी का बगीचा', items: 'स्ट्रॉबेरी',
          story: 'ऑली ने {a} स्ट्रॉबेरी तोड़ीं, फिर {b} और तोड़ीं।', ask: 'कुल कितनी स्ट्रॉबेरी हैं?',
          storyMissing: 'ऑली के पास {a} स्ट्रॉबेरी हैं, पर पाई के लिए {result} चाहिए।', askMissing: 'ऑली को और कितनी स्ट्रॉबेरी चाहिए?'
        },
        bees: {
          name: 'मधुमक्खियों का मैदान', items: 'मधुमक्खियाँ',
          story: 'सूरजमुखी पर {a} मधुमक्खियाँ भिनभिना रही हैं। {b} और मधुमक्खियाँ उड़कर आईं।', ask: 'अब कितनी मधुमक्खियाँ हैं?',
          storyMissing: 'सूरजमुखी पर {a} मधुमक्खियाँ हैं। थोड़ी देर में {result} हो गईं।', askMissing: 'कितनी मधुमक्खियाँ उड़कर आईं?'
        },
        balloons: {
          name: 'गुब्बारों का मेला', items: 'गुब्बारे',
          story: 'जोकर के पास {a} गुब्बारे हैं और उसे {b} और मिलते हैं।', ask: 'कुल कितने गुब्बारे हुए?',
          storyMissing: 'जोकर के पास {a} गुब्बारे हैं और उसे {result} चाहिए।', askMissing: 'जोकर को और कितने गुब्बारे चाहिए?'
        },
        frogs: {
          name: 'मेंढकों का तालाब', items: 'मेंढक',
          story: '{a} मेंढक कमल के पत्तों पर बैठे हैं। {b} मेंढक कूदकर चले गए।', ask: 'कितने मेंढक बचे?',
          storyMissing: '{a} मेंढक कमल के पत्तों पर बैठे हैं। कुछ कूदकर चले गए और {result} बचे।', askMissing: 'कितने मेंढक कूदकर गए?'
        },
        cookies: {
          name: 'बिस्कुट की रसोई', items: 'बिस्कुट',
          story: 'डिब्बे में {a} बिस्कुट हैं। ऑली ने {b} खा लिए।', ask: 'कितने बिस्कुट बचे?',
          storyMissing: 'डिब्बे में {a} बिस्कुट हैं। ऑली ने कुछ खा लिए और {result} बचे।', askMissing: 'ऑली ने कितने बिस्कुट खाए?'
        },
        bus: {
          name: 'बस स्टॉप', items: 'बच्चे',
          story: 'बस में {a} बच्चे बैठे हैं। स्टॉप पर {b} बच्चे उतर गए।', ask: 'बस में अब कितने बच्चे हैं?',
          storyMissing: 'बस में {a} बच्चे बैठे हैं। कुछ उतर गए और {result} बचे।', askMissing: 'कितने बच्चे उतरे?'
        },
        orchard: {
          name: 'सेब का बाग़', items: 'सेब',
          story: 'सेब के {a} पेड़ हैं, हर पेड़ पर {b} सेब लगे हैं।', ask: 'कुल कितने सेब हैं?'
        },
        rockets: {
          name: 'अंतरिक्ष के रॉकेट', items: 'तारे',
          story: '{a} रॉकेट हैं, हर रॉकेट {b} तारे अंतरिक्ष में ले जा रहा है।', ask: 'कुल कितने तारे हैं?'
        },
        bakery: {
          name: 'कपकेक की बेकरी', items: 'कपकेक',
          story: 'बेकर ने {a} ट्रे भरीं, हर ट्रे में {b} कपकेक हैं।', ask: 'कुल कितने कपकेक हैं?'
        },
        pirates: {
          name: 'समुद्री डाकुओं का ख़ज़ाना', items: 'सोने के सिक्के',
          story: 'समुद्री डाकू {a} सोने के सिक्के {b} संदूकों में बराबर-बराबर बाँटते हैं।', ask: 'हर संदूक में कितने सिक्के जाएँगे?'
        },
        puppies: {
          name: 'पिल्लों का पार्क', items: 'हड्डियाँ',
          story: '{a} हड्डियाँ {b} भूखे पिल्लों में बराबर-बराबर बाँटी गईं।', ask: 'हर पिल्ले को कितनी हड्डियाँ मिलीं?'
        },
        pizza: {
          name: 'पिज़्ज़ा पार्टी', items: 'पिज़्ज़ा के टुकड़े',
          story: 'पिज़्ज़ा के {a} टुकड़े {b} प्लेटों में बराबर-बराबर रखे गए।', ask: 'हर प्लेट में कितने टुकड़े हैं?'
        }
      }
    }
  });
})(window.NumberGarden = window.NumberGarden || {});
