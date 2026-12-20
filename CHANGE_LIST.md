# Change list: current plan (cleaned up 2026-12-19)

Read this together with `HANDOFF.md`. This file is the **single source of truth** for what's planned, decided, parked, and what to remind the owner about.

## How we work (owner's process)
- The owner collects changes here first. **Nothing is built until the owner says "go".** Then: build the whole batch, run the tests (syntax, load check, fairness sim, plus phone-size browser checks), push to `main` once, and report item by item.
- **Visual changes get a mockup first** (a picture, game untouched) for the owner to approve before building.
- Repeat each new request back in one line, save it here, and push to GitHub.
- **Keep replies short.** The owner often uses voice and can't interrupt long replies.
- Ask when unclear; never guess. Be blunt about problems.
- **Watch the chat's context size.** At the end of each batch (or sooner if the chat gets long), tell the owner if it's time to start a fresh chat, and make sure everything is saved here and in `HANDOFF.md` first.

## Long-term direction: check every new piece of work against this (owner, 2026-12-20, A01-08)
Not being built yet, but nothing we build now should make these harder:
- **Spanish will become its own app, "Word Road" (temp name, A02)**, after Batch 8. Games app keeps Overtake, Freestyle, Music, Math. The two apps link to each other from their menus. Word Road may add other languages later.
- **Rules for new work until then:**
  1. Keep new Spanish code grouped in the Spanish sections. Avoid adding more "is this Spanish?" checks inside shared game code (traffic, car, sound, controls).
  2. Keep word data language-neutral where it's cheap (a new language should mostly mean a new word file, not new code).
  3. Tracking sheet: only ADD columns, never rename or reorder them, so old rows and friends' sheets keep working.
  4. Never rename saved-data names on the phone (bests, settings, tracking link), so nothing is lost when the apps split.
  5. Keep recording each word right/wrong per run; a future in-app "words mastered" view would be built on that.
- If a request would break one of these, say so to the owner before building it.
- **Language order (owner, 2026-12-20, A01-08), for future reference:** 1 French, 2 German, 3 Swedish, 4 Korean, 5 Mandarin, 6 Swahili, 7 Tagalog, 8 Russian, 9 Portuguese. **Start with the first 4** (planning in A01-08).
- **Spain Spanish (owner, 2026-12-20, A01-08): also add a "Spanish (Spain)" option** next to today's Latin American Spanish. **Order decided (owner, 2026-12-20, A02-01): AFTER the first 4** (French, German, Swedish, Korean, then Spain Spanish). Likely built as a variant sharing the Spanish files: Spain words where they differ (coche, ordenador, zumo, patata…), vosotros in the verb questions, region tags flipped. Today the game is Latin American by default with [SPAIN] tags; the "carro/coche never right vs wrong" safety rule still applies.
- **WORD ROAD SPLIT PLAN (decided by the owner, 2026-12-20, A01-08). Do this NEXT, in a new chat `A02-01`.**
  - **Split LIVE (owner said "merge", 2026-12-20, A02-01).** Next per plan: French, German, Swedish, Korean (words only), then Spain Spanish. Friends' guide play link still to change to Word Road. Word Road's GitHub Pages is ON (https://mjmpercussion-s.github.io/word-road/); live links checked both ways, and an old Spanish best carried over (same github.io address).
  - **Owner likes the smooth/cartoony art (2026-12-20):** Word Road may switch to that look later; not yet.
  - **Smooth-art test (owner, 2026-12-20, A02-01):** make a simplified TEST version of Word Road with smooth, cartoony artwork (rounded, no square pixel edges), to see what it feels like. Separate test page; the real Word Road is unchanged until the owner decides.
  - **A02-01 (2026-12-20): owner approved the menu mockup and said "go".** Catch Me menu: SPANISH button becomes "WORD ROAD · LANGUAGES ↗". Word Road menu: WORD ROAD logo, START (shows language + best), a language button, a "GAMES · CATCH ME IF YOU CAN ↗" button, RESET HIGH SCORES. No stick man in Word Road. Built on test branches in both repos. Location tag (flag + place above LIVES) approved and live (A01-08), so Word Road copies from `main`.
  - **Order:** split first (on a test branch, owner tests), then French, German, Swedish, Korean.
  - **Repo:** a new repo `mjmpercussion-s/word-road` (owner creates it; must be PUBLIC for the free GitHub Pages play link). Play link will be `https://mjmpercussion-s.github.io/word-road/`. Same github.io address as this game, so saved bests and the tracking link should carry over (CHECK this).
  - **Word Road (A02)** = a copy of `index.html` trimmed to the road/car + Spanish, with a **language picker** built in from day one. Moves over whole: `words.csv`, `verbs.csv`, `questions.csv`, `tools/syncwords.py`, `tools/tracking/Code.gs`, tracking code + "i" buttons, places/scenery/flags, shuffled trip order, location tag, Explain lessons, Spanish setup screen.
  - **This game (A01)** then removes Spanish (keeps Overtake, Freestyle, Music, Math). Its SPANISH menu button becomes a link to Word Road; Word Road's menu links back. (On Google Play later: open the other app, or its store page.)
  - **Keep** the existing Spanish saved-data names (bests, settings, tracking link) so nothing is lost. New languages get new names.
  - **One word file per language** (e.g. `words-fr.csv`), same columns as `words.csv`.
  - **First 4 new languages: words only** (owner's choice): about 150 words each, same 10 categories, Easy/Medium/Hard/CLIMB, translate both ways, missed-words list. Question types, numbers, articles, trip stops come later, one language at a time.
  - **Korean:** Hangul + sound-out, e.g. 사과 (sagwa).
  - **Tracking sheet:** add a "Language" column (only ADD columns). Friends' guide: play link must change to Word Road's.
  - **Proofreading:** every new language needs a native speaker to check the words before friends use it.
  - Rough size (estimate, not measured): split ~3–4 h; each words-only language ~1 h.

- **Neon Sprint too easy (owner, 2026-12-20, reported in A02-01): BUILT on test branch `neon-pauses` (A01-09), waiting for the owner to test and say "merge".** Test link: https://raw.githack.com/mjmpercussion-s/catch-me-if-you-can/neon-pauses/index.html
  - Why the first fix idea didn't work (measured): every tap moves the car one lane, so in fast runs it's in the middle every other note (117 of 225 rows). An exact check of where the car can be still left room for only the same 7 middle cars.
  - Owner chose "new tune with pauses": Neon Sprint's tune is rewritten (same key, speed, chords and sections, plus a 1-note pickup at the start). Each burst of notes has an even number of taps, so it ends on a side lane, then 2+ rests, so a middle car fits.
  - Result: middle cars 7 → 51 (3% → 20%); all cars 218 → 259 (left 95, middle 51, right 113); taps 143 → 141 (2.6 per second, was 2.7); length 52.5 s → 54.4 s.
  - Song autopilot (now saved as `tools/sim/songmake.py` + `tools/sim/songpilot.js`): taps every note the right way, early or late at random. 0 crashes in 300 runs at each of: 1x ±0.05/0.10/0.11 s, 1.25x ±0.05/0.08 s, 1.5x ±0.05/0.07 s (the old tune also got 0). Syntax, load check and traffic sim (0 of 200) pass.
- **Music taps graded unfairly (owner, 2026-12-20, A01-09): NOT BUILT, waiting for "go".** Owner tested the new Neon Sprint: "works better", but some taps count as MISS even though the car dodges fine, and there's no sign of when exactly to tap. Cause (from the code): a tap is matched to the *closest note in time*. In fast runs the notes are 0.23 s apart, so a slightly late tap can be matched to the next note; if that note goes the other way it's a MISS (and the note you meant also runs out as a MISS). Plan: match a tap to the closest note going the *same way* (so a late/early right-way tap scores OFF or GOOD, not MISS). Optional later: a small on-road mark showing when to tap (visual, needs a mockup first).
  - **Owner follow-up (2026-12-20, A01-09):** not getting MISS isn't enough. Sometimes there's room to move on a different beat than the one the game picked, so you can't know when PERFECT is. You should be able to get PERFECT on every note without guessing. Owner prefers **tap marks on the road** (over changing the car paths). Mockup made (game untouched): A = thin cyan line across the road with an arrow in the lane you move into (tap when the line reaches your car); B = pink chevrons between your lane and the next. Waiting for the owner to pick A or B and say "go". Plan once approved: tap-matching fix + the chosen marks, on all three songs, on branch `neon-pauses`.
- **Music-mode crashes at 1.25x/1.5x (found in A01-09; owner said fix it): BUILT on test branch `neon-pauses`, waiting for "merge".** Before: with every tap the right way and within ±0.10 s (GOOD), Desert Drive at 1.5x crashed in 40 of 40 runs. Cause: the cars always came at the same speed, so at 1.25x/1.5x the rows were packed closer and the gap between taps got too short. Fix: (1) cars now approach faster at higher SPEED settings (115 × speed), so they stay as far apart as at 1x; (2) the "tight" rule now allows ±0.1 s of timing slack around every tap. Car counts at every speed are the same as at 1x. Song autopilot: 0 crashes in 300 runs for every song at 1x, 1.25x and 1.5x (±0.10 s; Neon at 1.25x/1.5x ±0.089/0.073 s, because a bigger random offset makes its fast taps swap order). Taps more than 0.1 s off (OFF) can still crash at 1.5x Desert; that's on purpose. Visible difference: at 1.25x/1.5x the cars and road scroll faster.

## Reminders for the owner (Claude must bring these up)
- **Batch 4:** tested by the owner on their phone and approved (2026-12-19), plus the × follow-up.
- **Batch 5 (reset high scores):** owner to test on their phone.
- **Batch 6 (words):** owner to test on their phone; then the Spanish-speaker proofread (list of choices to check is under Status → Batch 6).
- **Tracking sheet:** the game side is built (Batch 7). Owner still has to paste `tools/tracking/Code.gs` into the sheet, deploy it, and open their tracking link on their phone (steps in A01-06). The real end-to-end test can only happen then; until then it was tested with a fake sheet.
- **Batch 7:** owner to test on their phone (new pause icon, place words, and tracking once the sheet is deployed). Spanish speaker: also check the 19 new place words (especially cuy [PERU], manta, cumbre, aguas termales).
- **Batch 7 recap:** the owner asked (2026-12-20, while driving) to have the Batch 7 update read/shown again when they can look at the screen and test it. Bring it up at the start of the next batch review or when they say they're ready.
- **Batch 8 timing:** no estimate was saved before. A voice assistant guessed about 4–6 h for the whole batch (about 2 h for conjugation + tense spotting alone). Claude in A01-07 should give its own estimate and suggest splitting it if that's better.
- **Batch 3 to test on your phone:** the CLIMB explanation line, colours paired with colours (rojo vs azul; may change after testing, it's one setting: `PAIR_BY_GROUP`), the bigger arrival box.
- **Firebase leaderboard:** on hold (owner hasn't set up Firebase yet). Remind after each batch.
- **When Batch 3 is done:** ask about "missed words come up more often" (item 9b).
- **Later:** the voice test for items 10–11 (pronunciation, listening mode).
- **Word proofreading:** Batch 6 added the words (361 total). Ask the owner to have someone who speaks Spanish skim `words.csv`. **Also `verbs.csv` and `questions.csv` (Batch 8)**, especially the irregular verbs, the ser/estar sentences and the accent sentences.
- **Proofreading also covers the lessons** (`LESSONS` in `index.html`) and the `why` column in `questions.csv`.
- **Batch 8 + Batch 9 (Math): LIVE (2026-12-20, A01-08).** Owner tested "enough to send it live" and will keep testing while using it; report anything odd.
- **Batch 8a + 8b test:** owner to play the test link on their phone, look at the new screens (no mockups were shown), then say "merge" to make it live.

## Status
- **Batch 1: DONE, live.** Pause MAIN MENU button (quitting counts toward your best, every mode), wider road in Math/Spanish, clear bold text for questions and answers, reverse-translate switch (TO ESP / TO ENG), MPH hidden in Math/Spanish.
- **Batch 2: DONE, live.** Final answer layout (below), arrival scenes every 10 correct answers (México → Cusco → Aguas Calientes → Machu Picchu, loops), smooth roadside icons and flags, TEXT EN / TEXTO ES switch for Spanish mode, quiz buttons moved to the bottom right.
- **Batch 7: DONE, live (2026-12-19, A01-06)** (tracking can't be tested for real until the owner deploys the sheet script).
  - **Tracking (item 17), Spanish only:** a phone is linked once by opening `<play link>#track=<sheet's /exec link>&code=<private code>` (`#track=off` unlinks). On a linked phone, a Spanish run that reaches game over is sent to the sheet when you leave the screen, unless "Don't save this run" is ticked. Quitting from pause shows the "Save this run?" pop-up (even if not a new best); SAVE sends it (marked QUIT). Math/Overtake/Music never send. No signal or the sheet is down: the run waits on the phone and is sent later (on next start or when the signal returns). Wrong code: a warning, runs kept.
  - **"i" button** (approved mockup) on the pop-up and next to the save box, tracked phones only; the note pops up over the missed words so nothing is pushed off small screens.
  - **Location words (item 16):** new `place` column in `words.csv` (Mexico / Cusco / Aguas Calientes / Machu Picchu). 42 place words (23 existing + 19 new; **380 words total**). While at a place, about 1 question in 3 is a place word, from your difficulty only (option A). Measured: Hard ~30%, Easy in México/Cusco only ~8% (just 1 Easy place word each there).
  - **Pause icon:** two plain bars instead of the dog paws.
  - **Follow-up (owner, same day):** pause button hidden on the menus and the game-over/song-clear screens (it did nothing there); shows only while playing or paused. Also fixed an older bug: roadside icons and leftover answer boards were drawn ON TOP of the game-over screen (cluttered); now they sit behind it. **Decided (owner): also hide FREE STYLE, SCORE, POWER and MPH on the menu screens** (main menu, song picker, Spanish setup, high scores). Done: only the sound button stays there.
  - **Friends' guide upgraded (Google Doc, same link):** easiest route first (Prompt 1: paste into any AI and it walks you through), what you need, Steps 1–7 (Step 6 = phone link pattern, Step 7 = connect your AI: A Drive/Sheets connection, B upload .xlsx, C copy-paste), 5 copy-ready prompts in grey boxes, other options (no Google account: screenshots + Prompt 5), troubleshooting. Title still says (DRAFT) until the owner's own setup has been tested end to end.
  - Sheet script now has a "How it ended" column (OUT OF LIVES / QUIT); it adds the header itself on the owner's existing sheet.
- **Batch 6: DONE, live (2026-12-19, A01-05).** Big word expansion: 190 new words, **361 total**, every category 35–41 words (about 12 Easy / 13 Medium / 10 Hard each). New wrong-answer groups: months, ordinals (first–fifth), more colours, family, body, clothes, kitchenware, rooms, drinks, fruit & veg, weather, more greetings and transport. Words only, no look/gameplay changes. **For proofreading, choices worth a Spanish speaker's check** (Latin American default, no region tag added): jugo (juice), papa (potato), pastel (cake), fresa (strawberry), boleto (ticket), calcetín (sock), chaqueta (jacket), dormitorio (bedroom), marrón (brown; Mexico often says café), rosa (pink), naranja (orange colour), morning = mañana (same word as tomorrow; the game never shows them against each other).
- **Batch 5: DONE, live (2026-12-19, A01-05).** RESET HIGH SCORES link under the 3 mode buttons on the menu opens a HIGH SCORES screen: Overtake, Math, each song (score + grade), Spanish Easy/Medium/Hard/CLIMB, each with its own RESET + a "Reset this best?" confirm (RESET / CANCEL). No RESET ALL. Empty bests show "-" with a greyed-out button. Only clears this phone. **Owner to test on their phone.**
- **Batch 4: DONE, live (2026-12-19, A01-04).** "Don't save this run" box on the game-over and song-clear screens (every mode; a crashed song saves nothing, so no box there). Bests are saved when you leave the screen (retry, menu, or closing the app), not instantly. Quitting from pause no longer saves; a new best gets a "Save this run?" pop-up (SAVE / DON'T SAVE). Follow-up after the owner's phone test: an × in the pop-up's top-right goes back to the pause screen (so you can still resume).
- **Batch 3: DONE, live (2026-12-19).** Words now in `words.csv` (171 words, 39 new), new SPANISH setup screen (EASY / MEDIUM / HARD / CLIMB + 10 category checkboxes, remembered), a best score per difficulty (CLIMB keeps the old Spanish best), missed words on the game-over screen, region tags (e.g. [MEXICO], [SPAIN]), and the bigger framed arrival box with the game still moving around it (item 15).
- **New batch order (owner, 2026-12-19, A01-04):**
  - **Batch 4 (DONE): ONLY the "Don't save this run" box**, for every player, controlling whether the run counts toward the in-game best. No tracking export yet. **Decided: in EVERY mode** (Overtake, Music, Math, Spanish). Best is saved when leaving the game-over screen (retry/menu/app hidden), not instantly; ticked box shows NOT SAVED instead of NEW BEST. Box starts unticked each run; tapping it must not trigger retry.
  - **Decided (owner, 2026-12-19): quitting from the pause menu NO LONGER counts toward the best** (reverses the Batch 1 decision), so nothing gets saved or tracked by accident.
  - **Replaced (owner, same day): NO box on the pause screen.** Instead, tapping MAIN MENU from pause shows a pop-up (every mode) **only if it's a new best OR the phone is tracked** (owner, same day; tracked phones only exist from Batch 7, so in Batch 4 it's new bests only). Otherwise straight to the menu, nothing saved: "Save this run?" + the score + SAVE / DON'T SAVE, nothing else (owner wanted it short). A new best adds a "NEW BEST!" tag on top. No old-best line. SAVE = counts toward the best (and, from Batch 7, exported on tracked phones). DON'T SAVE = nothing saved. (Mockup shown.)
  - The game-over "Don't save this run" box (unticked = save) stays as planned.
  - **Renumbered (owner, 2026-12-19, A01-05):** the reset-scores screen goes FIRST as Batch 5; every later batch moves back by 1 (words = Batch 6, tracking = Batch 7, mixed question types = Batch 8).
  - **Batch 6: the big word expansion** on its own (~350 words, 30–40 per category; ~1.5 h). Reviewed with the owner in A01-05: about 35 words per category (~12 Easy / 13 Medium / 10 Hard), ~180 new words, new pairing groups (months, numbers, more family/body/clothes, food types), region tags, words only. **Owner rule: give a short review of the batch and how long it takes, and wait for "go".**
  - **New request (owner, 2026-12-19, A01-05): reset high scores in the app = Batch 5**, so players (and the owner while testing) can reset them themselves. Per mode AND per difficulty if it isn't clunky, else per mode only. Claude's proposal: a small RESET BESTS button on the main menu opens a list of every best (Overtake; Music × 3 songs; Math; Spanish Easy/Medium/Hard/CLIMB), each with its own RESET button and a "Reset this best? Yes / No" confirm. Only clears the phone's saved best, never the tracking sheet. Mockup shown in A01-05 (menu link "RESET HIGH SCORES" under the 3 mode buttons; list: Overtake, Math, MUSIC: 3 songs, SPANISH: Easy/Medium/Hard/CLIMB; empty bests show "-" with a greyed-out button; confirm pop-up names the score, RESET red / CANCEL). **Decided: no RESET ALL button** (owner, for now). **Decided: Music RESET clears both the score and the letter grade** (owner). **Decided: this is Batch 5** (before the words).
  - **Batch 7: the rest:** item 17 tracking export to Google Sheets + item 16 location words.
    - **Added (owner, 2026-12-19):** on tracked phones, the "Save this run?" pop-up (and the game-over save box) gets a small "i" info button explaining exactly what saving does, e.g. "Saves your best score and sends this run's words to your Spanish tracking sheet." Keep it small.
    - **Decided (owner, 2026-12-19, A01-06): only Spanish runs go to the sheet.** Owner hasn't deployed the sheet script yet; build everything that doesn't need the /exec link (test with a fake sheet).
    - "i" mockup shown in A01-06: a round "i" in the pop-up's top-left (× stays top-right) and next to the "Don't save this run" box; tapping it shows a short explanation. **Approved (owner).**
    - Location words proposal (A01-06): a new optional `place` column in words.csv; ~10 words per place (existing words tagged + 19 new); while at a place about 1 question in 3 uses its words. **Approved (owner)**, with **option A: difficulty stays strict** (place words only come from the difficulty you picked, so Easy sees fewer of them).
    - **Added (owner, 2026-12-19, A01-06): pause icon back to a normal pause icon** (two bars) instead of the dog paws (cute, but confusing for new players; keep the paws idea for something else). Mockup shown; building with Batch 7.
    - **Friends' setup guide upgrade (owner, 2026-12-19, A01-05):** make the Google Doc "Spanish Tracking – Setup Guide for Friends" as easy as possible, like the owner's own setup, and usable with most AIs (Claude, ChatGPT, Grok, others): (1) a recommended setup; (2) every prompt/instruction they paste into their AI, ready to copy; (3) a list of what their AI needs (e.g. connection to Google Drive / Sheets, file upload as a fallback); (4) other options if their AI or plan can't do that (e.g. download the sheet and upload it, or another way to track, with a prompt for it). **Decided (owner): do it WITH Batch 7** (option B), when the phone-connection step is real.
  - **Batch 8: later** (was Batch 4, then 7). Mixed question types etc. (see below).
  - **Decided (owner, 2026-12-19): the "Don't save this run" box is shown to EVERY player, in every mode.** For normal players it means "this run doesn't count toward my best". For tracked players it means: no best AND no export.
  - **Decided: one separate Google Sheet per tracked person** (own sheet, own script, own private code), so each can be shared, moved or deleted without touching anyone else's. The phone stores that person's script link + code (given once by a special link), so adding a friend needs no game change.
  - Sheet script: `tools/tracking/Code.gs` (Runs tab + Words tab; skips repeat sends; checks the code). The private code is NEVER put in the repo.
  - Owner setup steps for their own sheet: given in A01-04.
  - **Done in A01-04 (Google Drive):** folder `Matt > App Development` (owner may reorganize later) holds the owner's sheet "Spanish Tracking – Matt" (tabs Runs + Words with headers) and a Google Doc "Spanish Tracking – Setup Guide for Friends (DRAFT)": friends make their own sheet in their own account. Its Step 6 (connecting the phone) is a placeholder until Batch 7. Owner still has to paste the script + deploy (Apps Script can't be done by Claude's connectors).
- **Batch 8 split (owner, 2026-12-20, A01-07, while driving):** 8a = question-type system + conjugation + tense; 8b = the other types; 8c = visuals (item 14b). Owner couldn't look at mockups, so 8a + 8b were built with simple looks matching the Spanish setup screen (owner checks later and asks for changes); **8c waits until the owner can see a mockup.**
  - **New way of working (owner):** build on a **test branch** (`batch8`), not `main`, so the live game doesn't change until the owner says so. Save to GitHub after each step. Test copy link (plays on a phone): `https://raw.githack.com/mjmpercussion-s/catch-me-if-you-can/batch8/index.html` (it's a different web address, so it has its own bests and is never tracked).
- **Batch 8a + 8b: LIVE (2026-12-20, merged in A01-08).** Owner to test, then say "merge" to put it live.
  - 10 question types: TRANSLATE, CONJUGATE, WHICH TENSE?, OPPOSITES, SER OR ESTAR?, EL OR LA?, NUMBERS, QUESTION WORDS, PHRASES, ACCENTS. Each has its own colour (box border + big label on top of the question box; label only shows when 2+ types are on).
  - Settings: a "QUESTION TYPES" button on the SPANISH setup screen opens a pop-up with a checkbox per type (+ SELECT ALL, colour, one example each). Remembered. **Default: all types on** (also for players who already had saved settings). The word categories now only apply to TRANSLATE (greyed out when it's off).
  - Runs of 3–5 of the same type; a "NEXT: <type>" card (type colour + example) when it changes. Wrong answers always come from the same type.
  - **Verb defaults (proposed, owner said go):** 4 tenses: present, simple past (preterite), "used to" past (imperfect), future. No vosotros. Persons: yo, tú, él/ella, nosotros, ellos/ellas. CONJUGATE names the exact tense and person (e.g. "PRESENT: nosotros ___ (comer)"). WHICH TENSE? shows a form ("ella comió") and you pick its English ("SHE ATE" vs "SHE EATS"); never a pair that's spelled the same (hablamos = present AND past), and ser/estar never "was" vs "used to be".
  - **Difficulty decides the tenses (Claude's choice, owner can change):** Easy = present only (WHICH TENSE?: present vs future); Medium = present, past, future; Hard = all 4. Verbs: Easy = 11 regular; Medium adds ser, estar, tener, ir, hacer etc.; Hard adds decir, venir, saber, dormir, dar, salir, empezar, recibir. CLIMB moves up with the level.
  - NUMBERS: Spanish words → pick the digits. Easy 0–20, Medium 21–99, Hard 100–2030. Wrong answers are classic mix-ups (47/74, 60/70, 500/700) or near numbers.
  - New files: `verbs.csv` (38 verbs, every form written out: 20 per verb) and `questions.csv` (160 rows: opposites, ser/estar, el/la, question words, phrases, accents), both editable on GitHub like `words.csv`. `tools/syncwords.py` now copies all three into the game's backup lists.
  - Sentence questions get +1.2 s reading time, verb questions +0.6 s.
  - Tracking: each word row now has a "Question type" column, each run a "Question types" column (`tools/tracking/Code.gs` updated; the owner hasn't deployed it yet, so nothing to redo).
  - Tested: syntax, load check, traffic sim (0 crashes), 16,000 generated questions (no blanks, no duplicate answers, no ambiguous tense pairs), phone-size playthroughs with screenshots, settings pop-up, Math mode unchanged.
- **Batch 8c: LIVE (2026-12-20, merged in A01-08).** Owner said go without a mockup (driving); built as Claude's best guess, to review together with 8a + 8b before merging.
  - Two new trip stops after Machu Picchu: **SEVILLA, ESPAÑA** (white houses with tile roofs, a bell tower, orange and olive trees, Spanish flag) and **SAN JUAN, PUERTO RICO** (colourful houses, palm trees, beach and sea, the old fort's lookout tower, Puerto Rico flag). The trip now loops after 6 stops (every 10 right answers = next stop). `place` column accepts Sevilla / San Juan (no place words for them yet).
  - Roadside road signs with each country's real wording: **ALTO** + **TOPE** (speed bump) in Mexico, **PARE** in Peru and Puerto Rico, **STOP** in Spain, plus a yellow **CURVA** sign everywhere.
  - **Papel picado** (row of coloured cut-paper flags) along the top of the question box, Spanish mode only, all stops (it's Mexican; owner may want it only in Mexico).
  - Tested: syntax, load check, traffic sim (0 crashes), question check (0 problems), screenshots of both new arrival scenes, roadside signs and the trim.
- **Item 12 "Explain" button: LIVE (2026-12-20, merged in A01-08).** Owner said go (driving); Claude's best guess, to review with Batch 8.
  - Game-over MISSED WORDS list: a round "?" button on each missed question that has a lesson, plus "Tap ? to learn why." Tapping opens a lesson pop-up (GOT IT or tap outside to close); it never starts a retry.
  - 14 lessons: the 4 tenses (endings table + THAT verb's 5 forms, irregular forms in orange with "IRREGULAR, so learn these forms"), ser/estar, el/la, numbers, question words, accents, and for TRANSLATE: days, months, colours, family, verbs. Region-tagged words also get a line explaining the tag.
  - New optional `why` column in `questions.csv`: 67 one-line explanations for that exact question (all ser/estar and accent rows, the tricky el/la nouns, the hard question words), shown at the top of the lesson in gold.
  - No lesson yet for OPPOSITES, PHRASES or ordinary TRANSLATE words (no "?" button there). Lessons are in English only.
  - Tested: syntax, load check, traffic sim (0 crashes), question check, a forced game over with 7 missed types (6 "?" buttons, each opens, retry not triggered).

- **Batch 9 · Math levels + question types: DONE, LIVE (2026-12-20, A01-08), merged together with Batch 8.** Owner asked for it while Batch 8 waits for testing. No mockup: the new screen copies the Spanish setup look. Goes live only after Batch 8 is merged and the owner says "merge".
  - MATH on the menu now opens a **MATH setup screen**: EASY / MEDIUM / HARD / CLIMB (each with its own best; **CLIMB = the old Math mode and keeps the old Math best**) + 12 question-type checkboxes with SELECT ALL, remembered between visits.
  - Types: Add, Subtract, Times, Divide, Missing number, Fractions (of a number, which is bigger, add same bottom, simplest form), Percents, Order of operations, Squares & roots (cubes on Hard), Negatives, Decimals, Rounding. Each has Easy/Medium/Hard versions. Wrong answers are believable, often the classic mistake (e.g. 2+3×4 worked left to right, 0.3×0.4 = 1.2, n² = n×2).
  - **First time ticked: Add, Subtract, Times, Divide, Missing number** (close to the old Math). Owner can tick the rest.
  - Questions are mixed randomly (no runs/NEXT cards like Spanish); a coloured type label shows on the question when more than one type is ticked. Harder types get a little extra reading time.
  - **Extra (Claude's call, easy to remove):** Math game-over now lists MISSED QUESTIONS with the right answers, like Spanish.
  - HIGH SCORES screen: Math now has Easy/Medium/Hard/CLIMB rows.
  - Checked: 108,000 generated questions, every answer verified by a script (0 wrong); phone-size screenshots; syntax, load check, fairness sim (0 crashes in 20).

- **Shuffled trip order (owner, 2026-12-20, A01-08): LIVE.** Owner: Peru stops may be in any order (fine as is). Each Spanish run starts at a random stop and visits all 6 stops once in a random order before any repeats; then a new order (never the same stop twice in a row). Note: the run still starts at its first stop without a "BIENVENIDOS" scene (as before with México), and Cusco → Aguas Calientes → Machu Picchu is no longer always in travel order.

- **Location tag (owner, 2026-12-20, A01-08): LIVE.** First try (dim text on the LEVEL line) was too subtle; owner asked for slightly more noticeable, elsewhere, with a little flag. Now: a small dark tag above LIVES (bottom-left) with the country's flag + the stop's name (e.g. 🇵🇪 CUSCO / PERÚ), Spanish only, all run long, updates after each arrival.

## Final decisions already built (don't undo)
- **Answer layout (Math and Spanish):** 2 answers only. A narrow middle lane (just wider than the car), wide side lanes, rectangle boards centred on their lanes and spilling a little onto the desert, two-line wrap for long answers, and the barrier just **below** the boards.
  - Rejected after mockups: 3 answers (the car would start on the middle answer by default; "you must move first" was judged clunky), staggered boards, trapezoid boards.
- **Visual style for Spanish mode:** road, car and HUD stay **pixel**. Scenery is **smooth (non-pixel)**. Big scenery is shown during the ~3 s zoomed-out **arrival** moments ("BIENVENIDOS A …", questions paused); small icons sit in the side strips during play.
- **Spanish-mode text in Spanish** uses the clear font, because the pixel font can't show accented capitals (É, Ú).
- **Sombreros and ponchos are in**, shown as real clothing in real scenes, never as joke characters.
- **Flags so far:** Mexico, Peru (with scenery); Argentina, Chile, Colombia (roadside flags only). Brazil is left out (Portuguese-speaking); add it only if the owner asks.

## Batch 3: the word system (DONE, details kept for reference)
2. **Words in a CSV file** in the repo, editable on GitHub in the browser.
   - Columns: English, Spanish, category, difficulty (Easy/Medium/Hard), region (optional, e.g. SPAIN or MEXICO).
   - The game reads it at start. Bad rows are skipped. A built-in backup copy keeps the game working if the file can't load.
3. **Category picker:** a checkbox for each category plus SELECT ALL, remembered between visits. Approved categories:
   1. Animals
   2. Numbers
   3. Calendar & time (days, months, seasons, today/tomorrow, **holidays**)
   4. Colours & describing words
   5. Food & drink
   6. People & body
   7. Home & clothes
   8. Places & travel
   9. Nature & weather
   10. Actions (verbs)
   - **Batch 3 is shrunk (owner, 2026-12-19, to save usage). DECIDED: option B.** Add about 40 new words for the thinnest categories (Animals, Nature, Places, plus a few holidays). No other new words.
   - The 5 greetings (hello, thank you…) go in People.
   - Words per category today: Animals 6, Numbers 10, Calendar 18, Colours/describing 21, Food 11, People/body 15, Home/clothes 11, Places/travel 8, Nature 7, Actions 20.
4. **Easy / Medium / Hard**, based on the words themselves. The difficulty stays fixed for the run; only the reading time shrinks as you go. **Each difficulty has its own best score** (not per category).
9. **Mistake review:** the game-over screen lists the questions you got wrong, with the right answers. Just show them for now.
   - 9b, parked: missed words come up more often in later runs (remind the owner after Batch 3).
- **Which Spanish:** Latin American by default. A word specific to one place gets a small region tag, e.g. [SPAIN]. Safety rule: two answers that are each correct in different countries (carro / coche) must never appear as right vs wrong in the same question.
- Today's word list is still inside `index.html` (`ES`, 132 words with old tiers 1–5 and short group codes). Batch 3 converts it.
- Rough estimate: about 1.5 h (option B).
- **Decided (owner, 2026-12-19):** add a **4th difficulty that climbs** from easier to harder words, like the old mode. It keeps the old Spanish best. The new Easy, Medium and Hard start with no best. Name: **CLIMB** (approved). Proposed: a one-line explanation under the difficulty buttons that changes with the button picked (instead of an info button).
- **Decided:** wrong answers stay within a hidden sub-group (e.g. colours vs colours) so they stay believable. The owner will test this and may change it later, so build it as one easy-to-flip setting.
15. **Smoother arrival scene (new, owner 2026-12-19, after a test):** the switch from the moving game to the still "BIENVENIDOS A …" picture and back feels clunky. Options mocked up: A) see-through scene over the moving road, B) the scene in a framed box with the moving road visible around it. **Decided: option B, in Batch 3, with a bigger box** (about 85% of the screen; the player's car stays visible below it). The box fades and grows in gently instead of the big zoom.

## Batch 8: later (was Batch 4, then 7)
8. **Mixed Spanish question types** in one game, with a settings pop-up of checkboxes so players can switch types off:
   - translate, reverse translate (built in Batch 1)
   - conjugation, tense spotter (do these first)
   - opposites, ser vs estar, el/la, numbers as digits, question words

   Anti-confusion rules (approved):
   - a. Each type gets its own colour and a big label.
   - b. Questions come in short runs of the same type (3–5 in a row), with a "NEXT: …" card when the type changes.
   - c. Never a trap answer from another type.
   - Tense questions must name the exact tense and person (estuvo vs estaba).
13. **Also in the mix:** common phrases ("¿Cómo estás?"), and accent spotting (papa/papá, si/sí, tu/tú, el/él; only about 10–15 real pairs exist).
14b. **More visuals:** Spain and Caribbean scenery, Spanish road signs (ALTO, CURVA), papel picado trim around the question box.

## Parked ideas (not scheduled; owner decides later)
- **Split Spanish into its own app (owner, 2026-12-20, A01-08): UNDER DISCUSSION, nothing decided.** Reason: Spanish has grown into a learning app that only shares the moving car/road with the games. Claude's recommendation: don't split mid-Batch 8; split at the first quiet point after Batch 8 is live and tested, before more Spanish-only learning features (explain button, listening, pronunciation). Method: copy the one game file, trim each copy (Spanish app = road/car + Spanish; game app = Overtake/Freestyle/Music/Math), new app ID A02, own repo and play link. Rough size: one chat, about 2–4 h incl. testing (estimate, not measured). Keep both on the same github.io account so saved bests/tracking link likely carry over (to verify).   - **Decided (owner, 2026-12-20, A01-08):** Math STAYS with the games. The new app is for Spanish (and maybe other languages later). The two apps should be linked somehow (e.g. a button on each menu that opens the other). **Temporary name: "Word Road"** (A02), the real name is chosen later. Timing still: after Batch 8 is live and tested. Still open: how exactly the apps link (button/look).
  - **Split checklist (agreed, A01-08):** (1) tracking moves to Word Road whole: the phone link (`#track=…&code=…`), runs waiting to be sent, `tools/tracking/Code.gs` (incl. the question-type column A01-07 is adding), the "i" buttons and the friends' guide links (the guide's play link must change to Word Road's); test that a linked phone stays linked after the move. (2) one word file per language (e.g. `words-es.csv`), so a new language is mostly a new word list. (3) test that saved bests carry over before switching friends. (4) on Google Play the menu button opens the other app, or its store page if not installed.
- **16. Location words (new, owner 2026-12-19):** each place (México, Cusco, Aguas Calientes, Machu Picchu…) should bring up some words that fit that place and not the others, so the words and the trip feel like one game. Not every word has to match. Claude to propose word ideas per place. Needs planning (not in Batch 3).
- **17. Spanish progress tracking for the owner's Claude project (new, owner 2026-12-19):** a way to track the owner's Spanish progress from the game so it can feed the Claude project they use to learn Spanish. Owner-only first; maybe for all players later. Needs a plan (not in Batch 3).
  - Owner's idea: export every Spanish run (each word right/wrong) to an outside log that both Claude Code and the owner's Spanish Claude project can read, so the project can spot patterns. Owner asked Claude to advise where (GitHub, Google Sheet, or elsewhere).
  - **Choose per run whether it counts (owner, 2026-12-19):** some runs are just tests. Ideas: a small checkbox on the game-over screen, or casual vs competitive modes (like Rocket League), possibly with the checkbox as well. Must not be in the way for players who don't track. **Claude's recommendation:** one app, not two. The tracking parts only appear on a device that has been given a private tracking code. Runs are saved by default, with a small "don't save this run" switch on the game-over screen. **Decided by the owner (2026-12-19): the checkbox.** Unfinished runs are **never** tracked (quitting from pause to the main menu, or closing the app). Only runs that reach the game-over screen can be saved.
  - Other players: an "about this" option that explains the system and lets a player ask for it. OK to store results for a few close friends for now; it can't scale to the public (later: connect to each player's own storage, or something similar).
- **Big word expansion (KEEP; owner 2026-12-19: do it SOON, in one of the next batches, because one category alone repeats quickly, e.g. Animals):** the full plan of ~200–300 new words, so every category has plenty of words at every difficulty. Moved out of Batch 3 to save usage; do it in a later batch.
- **10. Pronunciation (hear the word):** test first. The owner worries it might feel clunky.
- **11. Listening mode:** its own separate mode, not mixed in. It needs a "turn your sound on" screen, because the game can't detect the phone's silent switch.
- **12. "Explain" button in the mistake review:** mini-lessons written **per concept** (about 15–30), shown in-game. The approach is approved; timing is after Batch 8 (mixed question types).
- **Whole game in Spanish** (main menu + every mode). For now only Spanish mode switches. Recommendation: keep the name "Catch Me If You Can" in English.
- **MIXED direction setting** (English→Spanish and Spanish→English in one run).
- **More flags later:** Spain, Bolivia, Ecuador, Venezuela, Uruguay, Paraguay, Cuba, Dominican Republic, Puerto Rico, Guatemala, Honduras, El Salvador, Nicaragua, Costa Rica, Panama, Equatorial Guinea.
- **Scenery art polish:** the current smooth art is simple, close to the mockups.
