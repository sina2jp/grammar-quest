# Grammar & Spelling Quest

A calm, adventure-themed spelling and grammar app for a 4th grader, with Grade 3 foundations and a Grade 5 stretch
(Common Core / California ELA Language standards L.3.1–3.2, L.4.1–4.3, L.5.1–5.2). It is the fifth family app and
follows the same rules as Math Arena, Language Quest, Code Quest and Music Quest.

## For grown-ups: the short version
- **Home:** one big **Continue** (today's quest, then the next lesson step), three doors (**Spelling**, **Grammar**,
  **Games**) and **More**. The top bar is the same in every family app: ← · title · ⏱ Today chip · wallet · ⚙ grown-ups.
- **Today's quest (15–20 minutes):** a warm-up review (missed words and memory checks), one lesson, a game and a quick
  write. Learning time earns tokens through the shared Family Wallet: every 10 minutes = 1 🪙 (up to 6 a day; under
  20 minutes in a day: −2 🪙; the numbers come from the wallet's settings, which you can change in the Family Hub).
- **Spelling** works as word study: about 20 words a week, all from one pattern (vowel teams, r-controlled vowels,
  silent letters, -tion/-sion, doubling, drop-e, y-to-i, plurals, prefixes, suffixes, homophones, compounds,
  contractions, schwa, Greek and Latin roots, and commonly misspelled words). Each list opens with a tiny picture of
  its rule: example words with the pattern letters lit up, one short sentence, and the full rule behind **More**
  (the teacher code, like VCCV, is shown small for grown-ups). Pretest → word study (pattern sort,
  look-say-cover-write-check, build the word, the spelling arcade) → posttest (80% graduates the list) → memory checks
  after 1, 3 and 7 days → Mastered → your paper check (PIN) → Confirmed. Missed words come back in his warm-up on a
  spaced schedule (1, 3, 7, 14, 30 days). Words are spoken by a recorded voice; the device voice fills in for anything else.
- **Grammar:** every skill starts with a quick check (he can test out), then a picture-first lesson with a story
  sentence (I do), two questions together (we do) and practice (you do). The check has 5 questions: 4 right with no
  hints graduates, and it always includes a question in a new context and an explain-why question. A miss means the
  skill is taught again another way, then a fresh check. Memory checks after 1, 3 and 7 days lead to Mastered; you can
  confirm with the PIN. Practice: **Fix the sign**, **Build sentences**, **Dictation**, **Quick write**.
- **Games:** **Hookshot Speller** (hear a word, catch its letters in order), **Grammar Gauntlet** (run through the gate
  with the right word or punctuation), **Goron Word Forge** (prefix + root + suffix), and **temple bosses** (mixed review
  battles). Every game has a visible **▶ Play / 👀 Watch demo** toggle that keeps his place; the demo never earns
  anything. Difficulty follows what he has mastered.
- **Help, never a dead end:** 💡 hint → a narrower hint → after 2 tries the answer appears with its reason. Feedback is
  always kind. **🔊** reads any card aloud and lights up each word as it is read. More → Look and reading has an
  easy-read font (Atkinson Hyperlegible) and **OpenDyslexic**.
- **No farming:** a graduated list or skill pays once; retakes use fresh items and pay nothing; a grown-up can unlock
  review (24 hours, no rewards). Rupees pay only for an item's first correct answer in 30 days.
- **Secret Treasures:** 18 Gold Skulltulas (6 hidden finds, 12 for effort), like the other apps.

## Grown-ups corner (⚙, family PIN)
- **This week:** paste his school spelling list (one word per line or comma-separated; "word - sentence" keeps your
  sentence). It becomes this week's list (pretest, study, posttest, games). Words not in the app's bank are spoken by
  the device voice and have no definition.
- **Mastery:** every grammar skill and spelling list with its status, pre-check, last check and memory checks;
  confirm mastery or unlock review.
- **Missed words** and his quick writes. **Paper test:** prints his answer sheet and your word list with sentences.
- **Rewards, Family sync, Settings** (level, PIN, open all bosses, reset).
- **Grown-up player:** ⚙ or More → Grown-up player (family PIN) starts your own separate run. It never earns
  shards, rupees or tokens and never touches his progress. "Back to …" is one tap. Grown-up progress is saved on
  this device only.

## Family modules
`family-wallet.js` 1.4.1 and `family-sync.js` 1.3.3 are the shared files, unchanged (sha256 pinned in
`tools/build.mjs`; swap both files and the two pins for a newer version). App id `grammar`; this app's own keys
use the prefix `grammarQuest.` (`grammarQuest.v1` progress — synced; `grammarQuest.pin.v1`, `grammarQuest.archive.v1`
local). The grown-up player's copy is `grammarQuest.v1@gp` (local only). Other apps' keys are never touched.

## Content
1,500 spelling words in 75 weekly lists (25 per grade), each with a pattern tag, a kid-friendly definition, a
kid-safe sentence, syllables and an origin for Spelling Bee mode; 935 grammar items in 41 skills, each with an
explanation and hints. Painted pictures for about 290 everyday words appear on word cards, rule cards, lesson
stories and questions. Every answer key was checked twice: by code (word in sentence, syllables, patterns, word
parts, tokens, kid-safety) and by an independent AI model from a different model family that solved every grammar
item without seeing the key and reviewed every spelling entry; each flag was fixed, replaced, or kept with a written
reason, then everything was checked again (record: `content/CHECK.json`). Content lives in `content/` as JSON.

## Technical
- Static site: GitHub Pages, a local folder (file://) or offline (service worker on http/https: fresh precache with
  `cache: 'reload'`, network-first `index.html` / `app.js` / `app.css`, versioned cache name). No eval. CSP like the
  sibling apps; `connect-src` allows Family Sync (script.google.com, script.googleusercontent.com).
- Files: `index.html`, `app.js`, `app.css`, `data.js` (content), `games.js`, `kit.js` (shared Hyrule kit),
  `art-N.js` (images), `audio-N.js` (recorded words and sentences, loaded on demand), the two family modules,
  `sw.js`, `manifest.webmanifest`, `icon-256.webp`, `source.zip` (everything needed to rebuild), `SHA256SUMS`.
- Build: `python3 tools/sync_content.py && python3 tools/prep_art.py && python3 tools/tts.py && node tools/build.mjs`.
- Tests (headless Chromium via playwright-core + @sparticuz/chromium): `tests/smoke.mjs`, `tests/walk.mjs`,
  `tests/preview.mjs` and the others listed in `tests/`.
- Theme: fan art inspired by The Legend of Zelda: Ocarina of Time; not affiliated with or endorsed by Nintendo.
  The original "Starlit Grove" look (hero Wren, firefly Glim) uses no game names.
