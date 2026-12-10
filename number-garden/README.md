# Number Garden 🌱

A playful maths adventure for children aged 5–9. Ollie the owl guides children through
addition, subtraction, multiplication and division across 4 levels and 12 themed worlds.

## Running it

No install or build step is needed.

- **Quickest:** double-click `index.html`.
- **On a web server:** upload the whole `number-garden/` folder as it is.

Phaser 3.90.0 (the game engine) loads from cdnjs. If it can't load (for example offline or
blocked by a school network), a simpler HTML version of the board plays instead. It has the
same questions and lessons. The footer shows which version is running.

## What children get

| Feature | Where it lives |
|---|---|
| 4 levels (Seedling → Big Tree); 3 ⭐ in a level unlocks the next | `js/config/levels.js` |
| 12 themed worlds, 3 per operation, each with its own story and scenery | `js/themes/*.js`, `js/phaser/backdrops.js` |
| 4 answer styles: drag to the box, pop the bubble, missing number, true or false | `js/phaser/answer-modes/` |
| "Show me how" animated lessons (merge and count, take away, skip count, share out) | `js/core/show-me-how-steps.js` |
| Mistakes come back 3 questions later ("Ollie remembers!") | `js/core/progress.js` |
| Growing garden (1 flower per answer, 10 flowers = 1 tree) and 17 stickers | `js/ui/garden.js`, `js/config/stickers.js` |
| Streaks, confetti, sound effects, Ollie's moods | `js/ui/celebrations.js`, `js/services/sound.js`, `js/ui/owl.js` |
| Read-aloud voice (browser speech) | `js/services/speech.js` |
| English, Hindi and Bengali: all text, Ollie's voice and the numbers (१२३ / ১২৩) | `js/i18n/` |

Progress is saved in the browser on that device only (`localStorage`). "Start a new garden"
in the footer clears it.

## Folder structure

```
number-garden/
├── index.html                 Page layout and script order
├── css/
│   ├── base.css               Colours, layout, header, footer
│   ├── components.css         Buttons, Ollie, screens, level cards, dialogs
│   ├── game.css               Progress bar, game board, HTML fallback board
│   └── animations.css         Ollie's moods, confetti, keyframes, reduced motion
└── js/
    ├── core/
    │   ├── utils.js           Shared helpers (loads first)
    │   ├── question-generator.js  Random questions + believable wrong answers
    │   ├── model-layout.js    Where every object sits on the 800×450 board
    │   ├── show-me-how-steps.js   Lesson steps + what Ollie says
    │   ├── progress.js        Round rules (streaks, revisits) + saved progress
    │   └── game-controller.js The game flow: levels → questions → results
    ├── i18n/                  i18n.js (language engine) + en.js, hi.js, bn.js
    ├── config/                levels.js, stickers.js
    ├── themes/                registry.js + one file per operation
    ├── services/              storage.js, speech.js, sound.js
    ├── ui/                    owl, hud (progress), screens, sticker book, garden, celebrations
    ├── phaser/                Phaser board: helpers, backdrops, effects, picture panel,
    │                          lesson player, answer-modes/, phaser-game.js
    ├── fallback/              fallback-game.js (HTML board, same interface)
    └── main.js                Start-up: buttons, settings, loading Phaser
```

Every script attaches its parts to one shared object, `window.NumberGarden`. The scripts are
plain `<script defer>` tags (not ES modules), so the game also runs from a double-clicked
file. **Keep the script order in `index.html`**: each file may use the ones above it.

## Common changes

- **Difficulty:** edit the number ranges in `js/config/levels.js`.
- **Questions per round or operation mix:** `QUESTIONS_PER_ROUND` and `ROUND_MIX` in
  `js/config/levels.js` (the mix must add up to the round length).
- **New theme:** add an entry to the right `js/themes/<operation>.js` file and give it a
  `backdrop` that exists in `js/phaser/backdrops.js`. You can reuse an existing backdrop or
  add a new painter there.
- **New sticker:** add an entry to `js/config/stickers.js` and its name/description under
  `stickers.items` in each language file. Its `earned` test receives the saved progress
  object described in `js/services/storage.js`.
- **New theme or sticker text:** themes and stickers hold no words themselves; their text
  lives in the language files (`themes.<id>`, `stickers.items.<id>`).

## Languages

The player picks a language on the start screen (or from 🌐 in the header). All page text,
the board, Ollie's voice and the numbers change straight away, even mid-question, and the
choice is remembered on that device. The first visit uses the browser's language if it is
English, Hindi or Bengali, otherwise English.

- Every piece of text comes from `NG.I18n.t('key', { params })`. Number params are written
  in the language's own digits automatically; `NG.I18n.num(n)` does the same for one number.
- Fixed page text uses `data-i18n="key"` (text), `data-i18n-aria` and `data-i18n-title` in
  `index.html`.
- `en.js` is the reference: any key missing from another language falls back to English and
  logs `Missing text: key` in the console.
- **Adding a language:** copy `js/i18n/en.js` to e.g. `ta.js`, change `code`, `name`,
  `htmlLang`, `speechLang` (e.g. `ta-IN`) and `digits`, translate the strings, and add its
  `<script>` tag after `bn.js` in `index.html`. It appears in both language pickers.
- **Voice:** speech uses the device's own voices. If a device has no voice for the chosen
  language, the voice button shows "No voice", a note explains why, and every word stays on
  screen. Most Android phones and Windows/Chrome have Hindi; Bengali voices are less common
  (on Android, install them under Settings → Text-to-speech).
- Hindi and Bengali fonts load from Google Fonts; offline, the device's own fonts are used.

## How the two boards share work

`model-layout.js` calculates the picture once, and `show-me-how-steps.js` turns a question into
lesson steps. Both the Phaser board (`js/phaser/phaser-game.js`) and the HTML board
(`js/fallback/fallback-game.js`) draw from that same data and offer the same methods:
`showQuestion`, `markCorrect`, `markWrong`, `setEnabled`, `showMeHow` and `refresh`. The game
controller doesn't need to know which one is running.

## Accessibility

- Every board answer also has a normal button below the board (the "Or tap" row).
- Feedback is announced to screen readers through a live region.
- Keyboard focus is clearly visible.
- Animations are switched off when the device asks for reduced motion.
- No timers.
