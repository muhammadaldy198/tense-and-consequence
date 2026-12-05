# Tense & Consequence

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=makefun)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/muhammadaldy198/tense-and-consequence/rank.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=makefun)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/muhammadaldy198/tense-and-consequence/reward.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=makefun)

**18 sentences, 3 chapters, 1 lighthouse.** Grammar is physics: changing the
tense, modal, or voice in a sentence rewrites a lighthouse harbour. Ships live
or wreck on your verbs.

## How to play

Open `game/index.html` in any browser — the game is fully static and offline,
with no network requests and no external assets.

1. Read the **goals**: what must be true in the harbour.
2. Tap a glowing **slot** in the sentence, then pick a chip to rewrite it.
   The timeline ribbon (Past – Now – Soon – Never) shows where your verbs live.
3. **Commit the edit.** The scene obeys your sentence: lamp lit or dark, ship
   safe or wrecked, bell ringing, fog rolling, bridge standing or broken.
4. A wrong sentence burns **lantern oil** (3 per chapter) and keeps your draft
   for revision; run dry and the chapter restarts. Editing at or under **par**
   earns bonus points, and a first-try par edit counts as perfect.

The twist: every chip is grammatical English. Only one combination makes the
goals true — the rest are fluent ways to sink a ship.

Chapters: **I. Tense & Aspect**, **II. Modals & Negation**,
**III. Conditionals & Passive** — six sentences each, ending in a dawn finale
with a grade, perfect-edit count, and oil left.

Controls: mouse or touch; keyboard with `Tab`, `←`/`→` to switch slot,
`1`–`3` to pick a chip, and `C` to commit or continue.

## Layout

- `game/index.html` — page shell
- `game/style.css` — night-harbour styling
- `game/levels.js` — the 18 authored sentences, goals, and consequences
- `game/scene.js` — the harbour, drawn in code as inline SVG
- `game/game.js` — game logic
- `main.ts` — copies `game/` and `screenshots/` to `MAKEFUN_OUTPUT_DIR`
  (or `/output`) and writes `dossier.json`
