# HANDOFF: Catch Me If You Can

This file is for the next chat or developer picking up the project. It was written on 2026-12-19, rebuilt from the actual code (`index.html`, read in full), the git history, the README and `ROADMAP.md`. Where the older notes disagreed with the code, the code was treated as correct and the disagreement is listed in section 10.

**About the owner (read this first):**
- New to coding. Explain every coding step as if to a beginner.
- Accuracy first, then speed. Ask rather than guess. Be blunt, with no sugarcoating.
- On tasks of 5+ minutes, send a progress update every 5–10 minutes with percent done and time left.
- Works as a remote restoration estimator. This game is a personal side project.
- GitHub account: `mjmpercussion-s`. Never put the owner's private email in commits or anywhere public. The commit identity is `mjmpercussion-s <mjmpercussion-s@users.noreply.github.com>`.

---

**Pending reminders and the current change list live in `CHANGE_LIST.md`. Read it too, and bring up its reminders at the right time.** `CHANGE_LIST.md` is newer than sections 7–8 below; where they disagree, it wins.

**WORD ROAD SPLIT (A02-01, 2026-12-20): LIVE. The owner said "merge"; both repos' `main` were updated together.** On the test branch this game no longer has Spanish: the SPANISH menu button is now "WORD ROAD · LANGUAGES ↗" (a link to https://mjmpercussion-s.github.io/word-road/); the Spanish code, `words.csv`, `verbs.csv`, `questions.csv`, `tools/syncwords.py` and `tools/tracking/Code.gs` moved to the word-road repo. An old tracking link (`#track=…`) opened here forwards to Word Road. Saved-data names are unchanged, and both apps are on the same github.io address, so bests and the tracking link carry over (tested on one local address; check again on the live links). Sections 3–4 below still describe the pre-split game where they mention Spanish. **Long-term direction (2026-12-20, A01-08):** Spanish will split into its own app after Batch 8. See "Long-term direction" at the top of CHANGE_LIST.md and follow its rules in every batch.

**Starting a new chat:** clone `mjmpercussion-s/catch-me-if-you-can`, read `HANDOFF.md` and `CHANGE_LIST.md`, then say what's next. **Latest (end of A01-06, 2026-12-20): Batch 7 is DONE and live** (tracking export to Google Sheets + "i" buttons, 380 words with place words, plain pause icon, pause/FREE STYLE/score/power/mph hidden on menus, icons behind the game-over screen, friends' guide rewritten in Drive). **Next: Batch 8 (mixed Spanish question types) in A01-07.** Start with a short review of Batch 8 + time estimate and wait for "go"; mockups first for visual parts. The owner also wants the **Batch 7 recap repeated** when they can look at their screen and test (it's in CHANGE_LIST.md under Status → Batch 7). The tracking sheet script is still NOT deployed by the owner, so tracking has only been tested against a fake sheet. (Older notes: as of 2026-12-19 in A01-05: Batches 5 (reset high scores) and 6 (361 words) are DONE and live; next is Batch 7, tracking + location words + the friends' guide upgrade (needs the owner's /exec link first). Batches renumbered; Batch 5 = reset high scores screen, Batch 6 = big word expansion, Batch 7 = tracking + location words, Batch 8 = mixed question types. Earlier, A01-04: Batch 4 (save box + pause pop-up) is done and live; next is Batch 5, the big word expansion, in a NEW chat. Older note, end of A01-03: Batch 3 is done and live. Next: **plan** item 17 (Spanish progress tracking: Google Sheet via a private Apps Script link, private code per phone, "don't save this run" checkbox, unfinished runs never saved) and the **big word expansion** (about 30–40 words per category), plus item 16 (location words). Plan with the owner before building).

---

## 0. Chat naming rule and chat log
- This app's permanent ID is **A01** (it never changes, even if the game is renamed).
- Every chat is named `A01-<number> · <what it's for>`. The number goes up by 1 for each new chat.
- When a chat hands off, the old chat is renamed `<its own ID> ✅ DONE → <new ID> · …` (e.g. `A01-01 ✅ DONE → A01-02 · …`), keeping its own ID at the front.
- The full rule is in CLAUDE.md (Claude Code reads it automatically in every new chat).

Chat log:
- A01-01: "Vibe coding": original build, wrote HANDOFF.md (handed off to A01-02)
- A01-02: Batches 1–2 + Spanish planning (handed off to A01-03)
- A01-03: Batch 3 · Spanish words: Batch 3 built and live; planned tracking (handed off to A01-04)
- A01-04: Plan tracking + more words: planned Batches 4–6, made the tracking sheet + friends' guide in Drive, built Batch 4 (save box)
- A01-05: Batches 5–6 · Reset bests + more words: built Batch 5 (reset high scores) and Batch 6 (361 words); handed off to A01-06 for Batch 7
- A01-06: Batch 7 · Tracking + location words: built Batch 7 (tracking export + "i" buttons, place words, pause icon, menu clean-up, icons behind overlays) and rewrote the friends' guide; handed off to A01-07
- A01-07: Batch 8 · Mixed question types
- A02-01 (in the word-road repo's chat log): Word Road split; this repo's changes are on branch `wordroad-split`
- A01-08: Spanish split plan, Batch 9 (Math levels + 12 question types), merged Batch 8 + Math live, shuffled trip order (live), location tag (live); handed off to A02-01 (Word Road split, new app)
- A01-09: Neon Sprint middle-lane cars: new Neon tune, music speed fix, tap matching + orchid tap chevrons, new player car + headlights/tail glow, Math answer-box fix, Freestyle countdown steering fix (all live 2026-12-22); song autopilot saved in tools/sim
- A01-10: Math answers hidden by question box

## 1. What the app is

**Catch Me If You Can** is a retro pixel-art arcade driving game for phones, held upright and played with taps and drags.

**Main game ("OVERTAKE")**
- You drive a blue car up a 3‑lane desert highway.
- Tap the left or right half of the screen to move one lane.
- Traffic gets faster over time.
- Close calls fill a 10‑block power bar. When it's full you get ~9 s of invincibility with a speed boost and its own chiptune.

**Freestyle (off-road)**
- Jump the curb (the FREE STYLE button, or tap against the road edge 3 times) and the view zooms out.
- The car becomes a monster truck on a wrap-around desert, with ramps, spins, side flips, chains, fire hoops, boost pads and hyper speed.
- Road traffic keeps driving, and you can flatten it.
- Drive back onto the road and stay there through a countdown to return to Overtake.

**The stick man (the "catch me" joke)**
- He waves on the menu and runs away when you hit START.
- He very rarely peeks into the screen, and very rarely shows up in freestyle, where you can squish him in hyper mode.

**Alternate modes (deliberately secondary on the menu)**
- **Music:** a rhythm game. Tap on the beat to play a song while dodging car rows. 3 songs.
- **Math:** steer into the right answer of a question.
- **Spanish:** steer into the right Spanish translation of an English word.

**Who it's for**
- The owner and a few friends who are testing it now.
- Long-term goal: Google Play (Android) first, iPhone later.
- The target age range has not been decided yet. It matters for ads and leaderboards (COPPA, Google Families).

**Where it lives**
- **GitHub repo:** https://github.com/mjmpercussion-s/catch-me-if-you-can (branch `main`).
- **Play link (GitHub Pages):** https://mjmpercussion-s.github.io/catch-me-if-you-can/. Confirmed working by the owner on 2026-12-19 (the game opens at this link).
- **Claude artifact copy (private to the owner):** https://claude.ai/artifact/DUMrDoJjhYyjppccP8PtdZ
  - slug `64ff9819-4a79-4d82-a7ba-9e2eefb09454`
  - last version `1797624198-a3a5`
  - read mode `owner`
  - When talking to the owner, say "updated the artifact", never "published".

---

## 2. How to run and test it (beginner steps)

The whole game is **one file: `index.html`**. There is no build step, no install and no server needed.

### Play it on a computer
1. Download or clone the repo. On GitHub: green **Code** button → **Download ZIP**, then unzip it.
2. Double-click `index.html`. It opens in your web browser.
3. **Keyboard controls (desktop testing):**
   - Left/Right arrows or A/D change lanes (or steer in freestyle).
   - Space/Enter start or retry.
   - M opens the song list on the menu.
   - P or Esc pause.
   - O toggles freestyle.
   - H toggles hyper.
4. To see it like a phone: Chrome → right-click → **Inspect** → click the phone/tablet icon (device toolbar) → pick e.g. "Pixel 7".

### Play it on a phone
- Open the GitHub Pages link above.
- On iPhone, **Add to Home Screen** gives a full-screen feel.
- iPhone notes (UNVERIFIED, never tested on a real iPhone):
  - The silent switch mutes all game sound.
  - There is no vibration on iPhone.
  - Needs iOS 15.4 or newer.

### Test branch (owner's choice from Batch 8 on)
- Work happens on a branch (e.g. `batch8`), pushed after each step. The live game (`main`) only changes when the owner says "merge".
- Test copy on a phone: `https://raw.githack.com/mjmpercussion-s/catch-me-if-you-can/<branch>/index.html` (separate bests, never tracked; may take a few minutes to show a new push).

### Update the live game after a change
1. Edit `index.html`.
2. Save it and test it (below).
3. Commit and push to `main` on GitHub. GitHub Pages republishes automatically within a minute or two.
4. Optionally update the Claude artifact with the same file. This needs the `claude-artifacts` tools, with slug and base version from section 1.

### Automated tests (in `tools/`; need Node.js plus the Playwright library with Chromium)
Claude's cloud machine already has Node and Playwright. On your own computer you'd need `npm i playwright` and `npx playwright install chromium`. Run these from the repo folder:

1. **Syntax check.** Catches typos that would stop the game loading.
   ```
   sed -n '/<script>/,/<\/script>/p' index.html | sed '1d;$d' > /tmp/chk.js && node --check /tmp/chk.js && echo SYNTAX_OK
   ```
2. **Load check.** Opens the page in a headless browser and prints any errors. `[]` means no errors.
   ```
   node tools/loadcheck.js index.html
   ```
3. **Traffic fairness simulation.**
   - A perfect-reflex autopilot plays Overtake many times. Any crash means the game created an unescapable trap.
   - Expected result: `"crash":0`.
   - `make.py` makes a test copy with a hook (`window.__g`) injected; it doesn't change `index.html`.
   ```
   python3 tools/sim/make.py index.html /tmp/game.html
   node tools/sim/run.js /tmp/game.html 200
   ```
   The last run (2026-12-19) passed: 0 crashes in 20 runs. On 2026-12-18 it passed 0 in 200.

4. **Song autopilot (A01-09).** Plays the music songs with every tap the right way but early/late at random. Expected: `"crash":0` on every line.
   ```
   python3 tools/sim/songmake.py index.html /tmp/song.html
   node tools/sim/songpilot.js /tmp/song.html 300
   ```

Other one-off autopilot scripts used during development were **not saved**: math/Spanish answer tests, the speed-button test, tip timing, freestyle return and flatten. They lived in a temporary folder that gets wiped. Ask Claude to write a new one if needed.

---

## 3. File and code map

| File | What it is |
|---|---|
| `index.html` | **The entire game.** HTML layout + CSS + one `<script>` (~1,960 lines). |
| `README.md` | Two-line description + play link. |
| `ROADMAP.md` | Running log of "Done" batches and the "Next" list. Written as work happened, so a few older lines are out of date (see section 10). |
| `HANDOFF.md` | This file. |
| `words.csv` | **The Spanish word list** (english, spanish, category, difficulty, region). Editable on GitHub. The game loads it at start; bad rows are skipped. |
| `verbs.csv` | **Verb forms** for CONJUGATE and WHICH TENSE? (Batch 8): spanish, english, english_he, english_past, difficulty, then 20 forms (present, preterite, imperfect, future × yo, tú, él, nosotros, ellos). |
| `questions.csv` | **Other question types** (Batch 8): type (opposite, serestar, ella, qword, phrase, accent), shown, answer, wrong, hint (English), difficulty, why (optional one-line explanation for the Explain pop-up). Use ___ for the gap. |
| `tools/syncwords.py` | Copies `words.csv`, `verbs.csv` and `questions.csv` into the backup lists inside `index.html` (`WORDS_BACKUP`, `VERBS_BACKUP`, `QS_BACKUP`). Run after editing any of them. |
| `tools/loadcheck.js` | Load-error check (Playwright). |
| `tools/sim/make.py`, `tools/sim/run.js` | Traffic fairness simulation. |
| `tools/songmaker/index.html` | Separate "Overtake song maker" page: a note grid, chords per bar and tempo. **COPY SONG** exports text (`OVERTAKE SONG / name / bpm / melody / chords`) that the owner can paste to Claude to turn into a song. Not linked from the game. It uses one note per beat, so it can't express Neon Sprint's eighth-note grid. |

**Not in the repo (lost when the cloud machine is wiped):**
- 5 trimmed scream MP3 options (the chosen one is embedded in `index.html`).
- A scream preview WAV.
- Comparison screenshots.
- Backup copies `backup-v5…v35.html`. Git history from the first commit replaces them.

### Inside `index.html`
Search for these names (Ctrl+F) to find each part. The script is wrapped in one `{ ... }` block, so nothing is global except the optional test hook.

**HTML elements** (top of the file)
- `#stage`, `canvas#c`: the screen.
- `#hud`: score, STUNTS and the right-hand buttons:
  - `#pause` (pause icon; was two dog paws until Batch 7)
  - `#snd` (speaker icon)
  - `#dirt` (FREE STYLE / OVER TAKE)
  - `#hyper`
  - `#spd` (quiz speed)
- `#hud2`: power bar `#segs`, `#comboBox` (music), `#mathBox` (lives), MPH.
- `#boards`: HTML answer boards for math/Spanish.
- `#mathQ`: question box (`#mty` = coloured question-type label, Batch 8).
- `#typeCard`: the "NEXT: <type>" card. `#esTypes`: question-types pop-up on the SPANISH setup screen.
- **Question types code** (`// ---------- Question types (Batch 8)`): `QTYPES` (names, colours, examples), `loadVerbs`, `loadQs`, `makeCj`, `makeTs`, `makeNu`/`numEs`, `makeList`, `makeTypedQ`, `nextType`, `showTypeCard`. `mth.type` / `mth.runLeft` drive the runs; the card is `mth.card` in `updateMath`.
- **Explain button** (`// ---------- Explain button`): `LESSONS`, `lessonOf(q)`, `showLesson(q)`; pop-up `#lesson`, buttons `.exb` in the missed list (`showMissed`).
- `#pop`: centre pop-up text.
- `#edgeCount`: "1/3".
- `#offTip`: the tips.
- `#modeCard`: big mode title.
- `#hint`: freestyle controls list.
- `#dirtOv`: "FREESTYLE IN 3" countdown.
- `#resumeOv`: "RESUMING" countdown.
- Overlays: `#ovTitle` (menu), `#ovOver` (game over), `#ovSongs` (song picker), `#ovDone` (song clear), `#ovPause`.

**Script sections, in order**

1. **World layout** (`// ---------- World layout`)
   - `W=96` game-pixels wide.
   - Road edges `RL=24`, `RR=72`; `LANES=[32,48,64]`.
   - `TRAFFIC_SPD=30`, `V0=70`, `ACC=3`, `VMAX=340`.
   - `S` = screen px per game px, `OX` = extra desert on wide screens.
2. **Sprites** (`// ---------- Pixel sprites`)
   - Text-art sprites drawn by `spr(rows, palette)`.
   - `CAR`, `TRUCK` (traffic); `PCAR` (player car); `TRUCK4` (freestyle truck); `TRUCK_UNDER`, `TRUCK_SIDE` (flip faces); `RAMP`; deco (cactus, rock, bush).
   - Colours: `COLS` (traffic), `ME_PAL` (player blues), `goldS` (invincible car), `truckMe`.
3. **Game state** (`// ---------- Game state`): all the `let` variables, freestyle tuning, stick man timers, `menuMan`, `py()` (car's screen height), `score()`, `fit()` (screen sizing), `reset()`, `show()` (switch overlay), `pop()`.
4. **Traffic** (`// ---------- Traffic`):
   - `laneClear`
   - `laneChangeOk` (fairness for lane-changing cars)
   - `spawnRow` (the fairness rules that guarantee a reachable gap)
   - `spawnOffRow` (freestyle traffic)
   - `flattenCars` (truck squashes cars)
   - `updateCars` (movement, signals, collision, close calls)
5. **Power-up** (`// ---------- Power-up`): `activate`, `smash`, `drawMeter`, `crash` (game over and best-score saving for Overtake and Music).
6. **Freestyle (still called "Offroad" in the code)** (`// ---------- Offroad break`)
   - `offUI` (button labels and overlays)
   - `steerHold`, `joyMove` (MIX steering)
   - `secretStep` (secret stick-man code)
   - `sideFlip`
   - **Tips:** `TIPS`, `showOffTip`, `tipTick`
   - `showCard` (mode titles), `toggleHyper`, `toggleOff` (enter freestyle / head to road)
   - **Return to road:** `startResume`, `cancelResume`, `endResume`
   - `wrapDist`, `wrapShift` (wrap-around)
   - `updateOff`: ramps, pads, hoops, flips, lean, tyre tracks, chains, return trigger
   - `land`: stunt scoring
7. **Speed settings** (`SPEEDS`, `spd`, `mK`, `cycleSpeed`), just before the music section.
8. **Music mode** (`// ---------- Music mode`)
   - `SONGS` (song data), `pickSong`, `openSongs` (picker)
   - `setupSong` (turns the melody into tap slots and car rows)
   - `updateMusic`, `musicTap` (timing grades), `finishSong`
9. **Spanish words** (`// ---------- Spanish words`): the `ES` word list, `makeWordQ`.
10. **Math mode** (`// ---------- Math mode`)
    - `makeQ` (question generator)
    - `mathGate`, `setupMath`, `updateMath`, `mathOver`
    - `drawGate` (barrier), `placeBoards` (HTML answer boards)
    - Spanish uses the same mode with `pack='es'`.
11. **Main update** (`function update(dt)`): menu-man animation, per-mode updates, speed and boost, freestyle blend (`morph`), zoom, scrolling, deco, and the sound ticks.
12. **Drawing**
    - `drawPlayer` (car/truck, shadow, flames, flip), `drawHoop`, `drawPad`
    - Stick man: `SCREAM_MP3` (embedded base64 clip), `playScream`, `scream` (synth fallback), `updateMan`, `drawMan`
    - `drawRoll` (3D flip), `draw()` (the whole frame)
13. **Sound** (`// ---------- Sound`). All sound is generated in code except the scream.
    - `audio()` creates the AudioContext.
    - `engine`, `beep`, `noise`.
    - Invincibility song: `MEL`, `BAS`, `musicTick`.
    - `hit`, `songTick` (music-mode drums and bass, 3 styles), `playNote`, `wrongNote`, `crashSnd`, `setMuted`.
14. **Controls** (`// ---------- Controls`)
    - `startMode` (start any mode; menu-man run-off), `toMenu`, `startOrResume`
    - `shift(d)`: **every tap goes through here**, with per-mode behaviour and the edge triple-tap.
    - Pointer events: drag, double-tap flip, swipe hyper.
    - Keyboard, `togglePause`, button wiring.
15. **Start** (`// ---------- Start`)
    - `frame` (game loop; dt capped at 0.05 s).
    - `start()` loads saved bests and mute.
    - `window.claude?.hot` lines are for the Claude artifact viewer; harmless elsewhere.

---

## 4. Current features (as the code works right now)

### Menu (`#ovTitle`)
- **Logo:** gold slanted "CATCH ME" plus a smaller "IF YOU CAN!" with speed lines; tagline "WEAVE THROUGH TRAFFIC".
- **Buttons:**
  - Big gold **START** (shows the Overtake best).
  - A row of three small buttons: **♪ MUSIC** ("3 SONGS"), **÷ MATH** (best) and **¡ SPANISH** (best).
- **Stick man on the menu:**
  - He stands in the desert at the bottom-left, waving, with a light outline so he shows up.
  - On START he does a startled hop, then an accelerating, bouncy sprint across the road with dust puffs.
  - He shouts "AAAH!" and plays the real scream **only the very first time ever** (`overtake-menuscream`). After that he shouts "CATCH ME!" silently.
  - He disappears (`menuMan = null`) when you open the song list or start Math/Spanish/Music. Going back to the menu brings him back.

### Overtake (main game, `mode='endless'`)
- **Controls:** tap the left/right half of the screen to move one lane.
- **Speed:** starts at 70, +3 per second, cap 340 (game units). MPH shown = v/2.2+30. A "SPEED UP!" pop appears every 25 mph.
- **Traffic:**
  - Rows of 1 car at first; 50% chance of 2 after 12 s; 60% after 35 s.
  - 20% are trucks. 6 colours (red, yellow, white, purple, teal, orange; no blue, since blue is the player).
  - After 20 s, cars may signal (0.6 s) and change lanes. The chance grows to a maximum of 60%.
- **Fairness rules:**
  - `spawnRow` only creates a row if you can physically reach an open lane in time.
  - `laneChangeOk` only lets a car change lanes if it finishes well before reaching you.
  - Simulation: 0 traps.
- **Scoring:**
  - Distance/8.
  - +50 per close call. A close call is passing within 13 px sideways, or leaving a lane just before hitting the car ahead.
  - +25 per car smashed while invincible.
- **Close calls → power-up:**
  - Each one pops "CLOSE CALL! n/10". At 10: "INVINCIBLE!".
  - Lasts `PDUR=9` s. Speed ×1.6 (`BOOST`) until 3.6 s remain (`SLOW_AT`; "SLOWING DOWN").
  - The bar blinks under 2.8 s (`WARN_AT`). The car turns gold with a rainbow exhaust and the invincibility chiptune plays. Hitting cars smashes them.
- **Crash:** "WRECKED" screen with score, NEW BEST, passed, close calls, stunts. "TAP TO RETRY" after 0.9 s. MENU button.
- **Going to freestyle:**
  - Press **FREE STYLE**, or tap 3 times quickly (<0.45 s apart) against the road edge while in an edge lane. The tap counter "1/3 2/3 3/3" shows.
  - That starts a "FREESTYLE IN 3‑2‑1" countdown (2.4 s) while the game keeps running.
  - Tapping the opposite side cancels it ("STAYING ON ROAD"). A 4th tap toward the edge goes immediately.
- **Tips** (gold boxes in the desert strip beside the road, never over traffic, auto-sized font):
  - Each tip shows at most 3 times ever (`overtake-tips`). Each lasts 4.5 s. Overtake only.
  - Road:
    - 8 s: "▲ READY TO GO OFF-ROAD?"
    - 18 s: "GET 10 CLOSE CALLS FOR A REWARD! ▼" (bottom-left, above the power bar)
    - 32 s: "TAP THE ROAD EDGE 3 TIMES TO JUMP THE CURB"
  - Freestyle (timed by freestyle time):
    - 9 s: "▲ SWIPE UP FOR HYPER SPEED"
    - 20 s: "DOUBLE TAP TO SIDE FLIP"
    - 31 s: "HIT RAMPS IN A ROW FOR A CHAIN COMBO"
    - 42 s: "STAY ON THE ROAD TO GO BACK"
- **Mode title cards:** "OVERTAKE / TAP TO STEER" when the run starts and on return from freestyle.

### Freestyle (off-road, part of Overtake)
- **Camera:** zooms out to 0.4 (`ZOFF`). The car morphs into a bigger blue monster truck (`TS=2.25`) and moves up to ~60% screen height.
- **Frozen while in freestyle:** score distance, game clock, speed-up and power-up. MPH shows the freestyle speed.
- **Speed:** ~3.1× road speed (`OFF_SPD`), capped at 940. Hyper doubles it (`HYPER_X=2`). Boost pads give ×1.6 for 1.3 s.
- **Steering ("MIX", the owner's choice):**
  - Finger movement moves the truck directly: 0.7× when slow, up to 3.2× for fast swipes.
  - Holding your thumb off to one side keeps turning (joystick part: dead zone 4, full at 18 game px, curve 2.6). Reversing direction counts 2.2× so turns are sharp.
  - Arrow keys also steer.
- **Wrap-around:** drive off one side and you appear on the other.
- **Ramps:**
  - Small (58%, 0.85 s air), big (30%, 1.25 s), mega (blue, 12%, 1.9 s, "MEGA JUMP!").
  - Drawn 30% bigger (`RAMP_K=1.3`). About 35% of non-mega ramps sit right beside the road so you can jump over it.
  - 18% spawn as a line of 3–4 spaced for chaining.
- **In the air:**
  - Tap left/right to spin 360° that way.
  - Landing scores 50 + 100×(full turns)², or "NICE AIR +50". No wipeouts; messy landings just straighten out.
  - Landing on another ramp in the 2nd half of a jump = **CHAIN** (each jump's points × its place in the chain).
- **Fire hoops:** after some ramps. Being airborne as one passes you = +150.
- **Double tap** on one side = **side flip**: a 0.45 s fake-3D barrel roll, about 44 px sideways. No points.
- **Swipe up / down** = hyper on / off (also the HYPER button, or H). Hyper shows flames and streaks.
- **Stunt points** count toward the **score** (owner's decision, 2026-12-19). The **STUNTS** counter still shows the stunt total separately.
- **Traffic** (newest feature):
  - Cars keep driving on the road during freestyle.
  - Driving over one on the ground squashes it: a flat dark sprite, "CRUNCH! +10" (added to the **score**) and a crunch sound. No slowdown.
  - Doesn't happen in the air or mid-flip. No collisions or crashes in freestyle.
  - No new cars spawn during the return countdown. Every car is removed (with a dust puff) at GO.
- **Going back to the road:**
  - Drive back onto the road after having been well off it (`armed`). Or press OVER TAKE, which steers you toward the road.
  - A 2.4 s "RESUMING" countdown starts. The truck shrinks into the car, the camera zooms in and speed eases down.
  - The overlay fades in after ~0.25 s; only the last second ticks.
  - Driving off the road cancels it quietly (hyper comes back if it was on). During the countdown, taps hop one lane.
  - A held finger no longer keeps steering during the countdown (fixed 2026-12-18).
  - At GO: snap to the nearest lane, clear all cars, 1 s blink of merge protection (`grace`), "OVERTAKE" title card.
- **Controls list `#hint`:** fades in for 6 s after the FREESTYLE title, only the first 3 times (`overtake-hints`). It's always listed on the pause screen while in freestyle.

### Stick man
- **Real appearance (freestyle only):**
  - Every 6–15 minutes of freestyle driving (`MAN_MIN=360`, `MAN_MAX=900`). The timer only runs in freestyle.
  - He appears ahead in line with the truck. When you get close he screams (embedded Pixabay clip, ~1.4 s) and runs off sideways.
  - **Only in hyper** can you squish him ("SQUISH!"; he lies face down).
- **Peek:**
  - On its own 6–15 min timer, he peeks in from a screen edge for 1.4 s. Silent, can't be hit.
  - Normally freestyle only.
- **First-timer intro** (`overtake-manintro`, 0 → 1 → 2):
  - A new player gets a peek within 40–180 s of Overtake play (can happen on the road).
  - Then the real one within 30–180 s of freestyle.
  - Then normal rarity.
- **Secret test trigger** (freestyle): swipe up, swipe down, then a right side flip within 5 s. He appears in 1.5–3 s; a faint click confirms.
- **Never appears in Music/Math/Spanish.**

### Music mode (`mode='music'`)
- The song picker shows each song's name, difficulty and BPM (at the current speed), plus its best grade and score.
- **SPEED row:** 1× / 1.25× / 1.5×. Raises tempo; points × speed. Saved.
- **Songs** (all original):

  | Song | Difficulty | BPM | Grid | Drum style |
  |---|---|---|---|---|
  | Lazy Lagoon | EASY | 80 | 1 note per beat | 'chill' |
  | Desert Drive | MEDIUM | 96 | 1 note per beat | 'rock' |
  | Neon Sprint | HARD | 128 | eighth notes, 143 notes, form A B A B C C A2 | 'drive' (four-on-the-floor) |

- **Gameplay:**
  - Count-in 3‑2‑1‑GO. Every melody note is a lane change (up = right, down = left; bounces at the edges).
  - Car rows block every lane except the open one. In fast runs, every lane the car passes through stays open.
  - Timing: **PERFECT** <0.05 s (in tune), **GOOD** <0.1 s (slightly off-key), **OFF** (sour). A wrong direction or no note = MISS sound.
  - Hitting a car = crash. Combo counter.
  - Score: (100/50/10 + combo×5) × speed.
  - Speaker latency is auto-compensated via `outputLatency`; there's no manual calibration.
- **SONG CLEAR screen:** grade S/A/B/C/D (accuracy ≥95/85/70/50%), score, counts, best combo.
- No power bar, freestyle, tips or lane-changing traffic in this mode.

### Batch 1 changes (2026-12-19)
- **Pause screen** has a **MAIN MENU** button (`#pMenu`, `quitToMenu()`). ~~Quitting counts toward your best in every mode~~ (changed in Batch 4: only via the SAVE pop-up on a new best). For music, an unfinished song keeps the grade from a finished run, or shows "-".
- **Math and Spanish use a wider road:** `setRoad(true)` sets `RL=8, RR=88, LANES=[24,48,72], LG=24`. `startMode` and `toMenu` switch it. `RL`/`RR`/`LANES` are now `let`, not `const`. Still 2 answers + the middle barrier.
- **Clearer text:** the question (`#mathQ b`) and answer boards use a bold system font (`--clear`) instead of the pixel font. `fitFont()` sizes each board's text to fit (measured once). The smallest current word is 16px on a 320px-wide phone.
- **MPH is hidden** in Math and Spanish (`#mphBox`).
- **Reverse translate:** a HUD button `#dir` (TO ESP / TO ENG), Spanish only. It takes effect from the next question and is saved in `overtake-esdir`. The prompt label reads "IN SPANISH:" or "IN ENGLISH:".
- Answer boards are hidden while paused (they used to cover the pause screen).

### Batch 2 changes (2026-12-19)
- **Answer layout (Math and Spanish):** narrow middle lane (lane lines `DIVS=[41,55]`), wide boards (`BOARD_W=43` game px) centred on lanes 0 and 2. The barrier sits just **below** the boards (`drawGate` uses `gt.bhG`). `boardLayout()` picks one line or two lines (whichever gives bigger text). Measured once per gate (`gt._S`).
- **Quiz buttons** (`#spd`, `#dir`, `#lang`) now sit in a row at the **bottom right** (`#qbtns`), where MPH used to be; MPH is hidden in Math/Spanish.
- **Spanish text switch** (`#lang`, TEXT EN / TEXTO ES, saved in `overtake-eslang`). `L(en, es)` returns the right string; `applyLang()` updates the HUD, pause and game-over text. Spanish text uses the clear font (`#stage.es`), because the pixel font can't show accented capitals. Only Spanish mode switches; the main menu stays English.
- **Places (Spanish only):** `PLACES` = México → Cusco → Aguas Calientes → Machu Picchu (loops). Every 10 correct answers `arrive(i)` plays a 3.2 s zoomed-out scene (`#arrive`, SVG symbols `s-MX/s-CU/s-AC/s-MP`) with a "BIENVENIDOS A …" banner. Questions are held while `mth.arr > 0`. Peru uses the `grass` ground.
- **Roadside icons (Spanish only):** smooth SVG icons in `#scen` (`spawnIcon`/`placeIcons`). Pixel deco is off in Spanish mode. The flags of Argentina, Chile and Colombia show up 15% of the time (no scenery for them yet).

### Batch 3 changes (2026-12-19)
- **Words in `words.csv`** (171 words). `loadWords()` parses it (`parseCSV`), skips bad/repeated rows. Fetched at start (not on `file://`); `WORDS_BACKUP` (same CSV text inside `index.html`) is used until/unless the file loads. Keep them in sync with `tools/syncwords.py`.
- **Categories** `CATS` (10). The CSV category column only needs the first word (Animals, Numbers, Calendar, Colours/Colors, Food, People, Home, Places, Nature, Actions).
- **Wrong answers** come from the same pairing group (`PAIR_GROUPS`: colours, days, seasons, holidays, greetings, family, body, clothes, transport), else the same category. `PAIR_BY_GROUP = false` switches to "any word in the category". A wrong answer never has the same English or Spanish as the right one (carro/coche safety rule).
- **Setup screen** `#ovEs` (`openEsSetup`, `drawEsSetup`, `esStart`): EASY / MEDIUM / HARD / CLIMB, explanation line `ES_INFO`, category buttons with word counts, SELECT ALL, warnings when too few words (`fixedPool` borrows the nearest difficulty if under 6 words).
- **CLIMB** (`climbDs`): level 1 easy, 2 easy+medium, 3 medium, 4 medium+hard, 5 hard, 6+ all. Levels are every 5 right answers in every difficulty (reading time shrinks per level).
- **Missed words** on game over (`mth.missed`, `showMissed`, `#missed`). Spanish only.
- **Region tag** under the question (`#mathQ .rg`), e.g. [MEXICO]. `fitQ()` shrinks long questions to fit.
- **Arrival** is now a framed box (`#arrive`) over most of the screen; its bottom is set in `arrive()` so the player's car stays visible below. Fade + slight grow instead of the big zoom. Roadside icons are no longer cleared at arrival (old ones scroll away).

### Batch 4 changes (2026-12-19, A01-04)
- **Saving a run** (`// ---------- Saving a run`): `offerSave()` holds a finished run's best in `pendingSave`; `commitSave()` writes it when you leave the game-over/song-clear screen (`startOrResume` retry, `toMenu`, `visibilitychange`/`pagehide`). The box `#noSave` (game over) / `#mNoSave` (song clear) sets `noSave`; ticked = nothing saved, NEW BEST! reads NOT SAVED. Helpers `saveBest`, `saveXBest`. A crashed song shows no box (it never saved anything).
- **Quitting from pause** (`quitToMenu`): no longer saves automatically. Not a new best = straight to the menu. New best = pop-up `#qsave` ("Save this run?", score, SAVE `#qYes` / DON'T SAVE `#qNo`). An × (`#qX`) closes it and returns to the pause screen. Taps on the pop-up never resume the game (pointerdown ignores `#qsave`); resuming hides it. This replaces the Batch 1 rule below.
- Batch 7 (tracking; renumbered from 6) will reuse these: tracked phones export on save, and the pop-up also shows for non-best Spanish runs on tracked phones.

### Batch 5 changes (2026-12-19, A01-05)
- **Reset high scores** (`// ---------- Reset high scores`): menu link `#bReset` opens `#ovReset` (`openReset`, `drawReset`). `RESETS` lists every best with `get()` and `clear()`: Overtake (`overtake-best`), Math (`overtake-xbest`), each song in `mBests` (score AND grade; resetting Desert Drive also removes the old `overtake-mbest` key, or it would be migrated back on reload), Spanish Easy/Medium/Hard (`overtake-esbests`) and CLIMB (`overtake-esbest`). Confirm pop-up `#rcf` (`position:fixed` so it stays centred when the list is scrolled on small phones). No RESET ALL (owner). Space/M keys are ignored while the screen is open.

### Batch 6 changes (2026-12-19, A01-05)
- **Words:** `words.csv` now has **361 words** (190 new), 35–41 per category, about 12 Easy / 13 Medium / 10 Hard each. Backup synced with `tools/syncwords.py`.
- **`PAIR_GROUPS`** extended: months, ordinals, colours (+orange, pink, purple, brown, gray), family, body, clothes, kitchenware, rooms, drinks, fruitveg, weather, greetings, transport. Group words must match the CSV's English exactly (lowercase).
- Two rows share an English word on purpose (car = carro / coche [SPAIN]) and two share a Spanish word (tomorrow / morning = mañana); `makeWordQ`'s safety rule keeps them apart.
- Tested: 27,000 generated questions (every category × difficulty × direction) with no clashes, every grouped word's wrong answer from its own group; smallest answer text 15px on a 320px-wide phone ("NEIGHBORHOOD").

### Batch 7 changes (2026-12-19, A01-06)
- **Tracking** (`// ---------- Spanish tracking`, right after "Saving a run"): `linkFromAddress()` reads `#track=<url>&code=<code>` once (URL must match `TRACK_URL`, a script.google.com /exec link), stores `overtake-track` and clears the address bar. `logQ()` records every Spanish question into `mth.log`; `trackRun(ended)` builds the payload for `tools/tracking/Code.gs`. `pendingTrack` is set in `mathOver` and sent by `commitSave` unless `noSave`; `quitToMenu` shows the pop-up on tracked Spanish runs. `queueRun`/`sendQueue`: queue in `overtake-trackq` (last 40), POST as plain text; if the reply can't be read but the phone is online, it sends once with `no-cors` (the sheet skips repeat run IDs). Retries at start and on `online`.
- **"i" buttons** `#qI`/`#qIT` (pop-up) and `#iSave`/`#iSaveT` (game over), tracked phones only. `.iinfo` taps never count as a retry tap.
- **Place words:** `words.csv` column 6 `place` → `w.place` (`placeOf`, ids MX/CU/AC/MP). `makeWordQ` uses that place's words for `PLACE_SHARE` (1/3) of questions, only from the normal pool (difficulty + categories). Questions now carry `w` (the word).
- **Pause icon** `#pause` is a plain two-bar SVG. It starts `hidden`; `show(id)` shows it only while playing (`show(null)`) or paused. `show()` also sets `#stage.onmenu` on the menu screens, which hides SCORE, POWER, MPH and FREE STYLE there (CSS).
- Overlays `.ov` now have `z-index:1` so `#scen` icons and `#boards` (also z-index 1, earlier in the page) stay behind them.

### Math mode (`mode='math'`, `pack='math'`)
- **Gates:**
  - Each gate has a red/white barrier in the middle lane and two answer boards (crisp HTML text) in the side lanes. Question box at the top.
  - Steer into the right answer. The middle lane = "BONK!", wrong = "NOPE!". Both cost a life and show the right answer.
  - 3 lives (hearts).
- **Points:** +10 × streak multiplier (×2 at 3 in a row … max ×5) × speed.
- **Levels** every 5 correct (max 8):
  1. single-digit +
  2. −
  3. 2-digit + and −
  4. × 2–5
  5. × 3–12 and 2-digit −
  6. ÷ and ×
  7–8. everything mixed, including 3-digit sums
- **Wrong answers** are believable: close by, ±10, or a neighbouring times-table row.
- **Reading time:** 5.4 s per gate at level 1 (+1 s on the first), −0.35 s per level, minimum 2.6 s.
- **Between gates:** after each gate the car glides back to the middle. A tap during the glide takes over (0.12 s lock).
- **SPEED button in the HUD:** 1× / 1.5× / 2× (points × speed). Saved separately for Math and Spanish.
- **Game over:** "OUT OF LIVES" with correct/asked, best streak and level.

### Spanish mode (`mode='math'`, `pack='es'`)
- **Prompt:** "TRANSLATE:" + an English word (capitals). Answers are lowercase Spanish (e.g. perro / gato).
- **132 words** in 5 tiers:
  1. basics (35 words)
  2. home, food, body, etc. (26)
  3. verbs (20)
  4. adjectives and time words (22)
  5. people, places, transport, clothes, seasons, days (29)
- **Word choice:**
  - Levels 1–5 focus on that tier, with ~30% review of easier tiers. Level 6+ mixes everything.
  - The wrong answer comes from the same group (e.g. another colour).
  - No repeats within the last 10 words.
- Wider answer boards with a narrower barrier.
- Best is saved separately.

### Other
- **Pause** (two-paw button, P/Esc, or switching apps) freezes everything, including the song clock.
- **Mute button.** Saved.
- **Phone vibration** on crash, bonk and wrong answer. Android only.
- **Wide screens** (e.g. Galaxy Z Fold open) get extra desert on both sides; you can tap anywhere.

### Saved data (browser localStorage; per device, per browser)

| Key | Holds |
|---|---|
| `overtake-best` | Overtake best score |
| `overtake-mbests` | Music bests per song `{lagoon,desert,neon}: {score, grade}` (old `overtake-mbest` is migrated to `desert`) |
| `overtake-xbest` | Math best |
| `overtake-esbest` | Spanish best |
| `overtake-speed` | `{math, es, music}` speed choices |
| `overtake-muted` | Mute |
| `overtake-tips` | Tip show counts |
| `overtake-offtip` | Old key, merged into tips |
| `overtake-hints` | Freestyle controls hint count |
| `overtake-menuscream` | Menu scream already played |
| `overtake-manintro` | First-timer stick man progress |
| `overtake-esdir` | Spanish direction: `es` (answer in Spanish) or `en` (answer in English) |
| `overtake-esbest` | Spanish **CLIMB** best (the old single Spanish best, kept) |
| `overtake-esbests` | Spanish bests `{easy, medium, hard}` |
| `overtake-esset` | Spanish setup `{diff, cats}` |
| `overtake-track` | Tracked phone only: `{url, code}` for the person's sheet |
| `overtake-trackq` | Tracked phone only: Spanish runs waiting to be sent |

Bests are **not** split by speed setting yet.

---

## 5. Change history (plain English, in order)

There are only **10 git commits** (all on 2026-12-18), because the game was built for hours inside a Claude artifact before the GitHub repo existed. The first commit (`775c98a`) contains everything up to the rename. The earlier steps below come from `ROADMAP.md` and the chat notes, not from git.

**Before git (inside the Claude artifact, originally named "Overtake")**
1. 3-lane traffic dodger with tap left/right, rising speed, close calls (+50) filling a 10-block power bar, and an invincibility power-up with its own chiptune. Speed drops back before invincibility ends, so the end isn't a sudden trap.
2. **Fairness rules:** the owner asked whether traffic could trap you. Testing showed 28 of 150 perfect-autopilot runs trapped, so rules were added. Now 0 of 500.
3. **Wide-screen support:** a Galaxy Z Fold tap issue.
4. **Off-road break** (first a "DIRT" button and dirt track), then v3:
   - zoom-out, offroad truck, drag steering, wrap-around edges (the owner's "Doodle Jump" idea)
   - ramps, a resume countdown
   - jumping over the road doesn't resume; landing on or driving onto it does
5. **Countdown changes:**
   - The countdown became cancellable.
   - Edge triple-tap to go off-road, with cancel and a 4th tap to go now.
   - Bigger truck.
6. **Freestyle extras:**
   - tyre tracks, lean, double-tap side flip, hyper speed (swipe up)
   - hold-to-keep-turning
   - faster drag response
   - no crash on messy landings
   - car-to-truck morph during the countdown
   - mega ramps, fire hoops, boost pads
7. **Stick man:**
   - Made very rare (6–15 min) at the owner's request.
   - Scream: first synthesized, then the owner supplied a Pixabay scream. The owner picked option "B", then asked for it ~75% length (now 1.4 s, embedded).
   - Squishable in hyper.
   - Secret trigger changed from a two-finger tap to swipe up, swipe down, right flip.
8. **Modes named:** OVERTAKE / FREESTYLE, with title cards. Freestyle car moved higher on screen.
9. **Steering experiments:**
   - Joystick tuning, then sensitivity levels (removed: the owner felt little difference).
   - Then **MIX** steering, chosen by the owner. The test toggles were removed.
10. **Jump chains.** Quieter road crossings. The controls hint fades and shows only 3 times.
11. **Music mode** (Desert Drive, rhythm grading) and a separate **song maker** page.
12. **Polish batch:**
    - paw pause icon, speaker icon
    - FREE STYLE button label, edge-tap 1/3 counter
    - more zoom-out (and faster to match)
    - hyper returns after a cancelled countdown
    - cleaner menu and logo (the owner said the old one looked like a game-over screen)
    - "Ready to go off-road?" tip
13. **Bigger, more visible jump shadows** that shrink and offset as the truck rises: the owner wanted to judge height.
14. **Renamed "Catch Me If You Can"**, with the stick man on the menu running off at START:
    - Peeks added (twice as often seen, same hit chance).
    - Music made clearly secondary.
    - First-minute tips added.
    - Bigger paws.

**Git commits**

- **`775c98a` Add Catch Me If You Can game.** First upload to GitHub. Also in this state:
  - Jumps 30% bigger (they looked small after the zoom-out).
  - Scream only on the very first START.
  - Smoother menu-man run (the old one was "quick and clunky").
  - Tips moved beside the road (they blocked oncoming cars).
  - More obvious Music button.
  - First-timer stick-man intro (seen within 3 min, catchable within 3 more).
- **`304655d` Add math mode.** The owner's "brain game" idea: lanes as answers, an obstacle in the middle, the screen recentres.
- **`9644cba` Add Spanish translation mode.** "Translate: xxxx" → pick the Spanish word, starting with common words. Answer boards became crisp HTML text.
- **`1089aa8` Add two songs and a song picker to music mode.** Lazy Lagoon (easy) and Neon Sprint (hard).
- **`121bc7c` Add speed settings to math, Spanish and music modes.** The owner said they start off really slow.
- **`c5271b2` Harder Neon Sprint, no stick man in alternate modes.**
  - The owner cleared the hard song on the first try. It's now 128 BPM eighth notes, 143 notes.
  - Car rows keep the lanes you pass through open, so a perfect run is possible but a wrong tap still crashes.
  - The owner didn't want the stick man in the alternate modes.
- **`a3aadfd` Add close-call reward tip.** "GET 10 CLOSE CALLS FOR A REWARD!"
- **`6e9a93d` Blue player car redesign, close-call progress pop-up.**
  - The owner asked for the car to be blue and look better: new sprite with mirrors and spoiler.
  - Traffic's blue became red so the player stands out.
  - "CLOSE CALL! n/10" pop-up.
- **`034bdd4` Simplify player car to two tones of blue.** The owner: too many colours, "just two tones of blue with no white on top".
- **`5c7ba3e` Fix freestyle return to road; traffic stays in freestyle and gets flattened.**
  - Bug: a held finger kept steering the truck off the far side of the road during the countdown, which cancelled it, and the countdown was invisible at first.
  - Fixed. Also added freestyle traffic you can flatten.
- **(this commit)** Added `HANDOFF.md`, plus `ROADMAP.md`, `tools/` (tests) and `tools/songmaker/` (previously only on the temporary machine). No game code changed.

---

## 6. Decisions and preferences (the owner's)

**Explicit likes and choices**
- Retro pixel art for this game. Themes later don't have to be pixel art.
- Phone-only, portrait.
- 3 lanes, one tap = one lane.
- Game name **"Catch Me If You Can"**. Keep the mode names **Overtake** (road) and **Freestyle** (off-road).
- **MIX steering** for freestyle (chosen over pure joystick and drag).
- Freestyle has **no time limit**. Keep the pause button available. Ramps and stunts.
- Scream: option **B, shortened to ~75%**. "Mix is much better".
- Stick man: **rare**. He screams **only the first time** someone plays. Peeks are quick, silent and unhittable.
- **First-time players** must see him within ~3 min, and be able to hit him within ~3 more min. Then default rarity.
- Main game is START. Music/Math/Spanish are **secondary** buttons. The Music button should still be obvious enough.
- **Tips must never cover the road or cars.**
- **Player car:** blue, **two tones of blue only, no white on top**. Traffic is not blue.
- **Pause icon:** two little dog paws. **Sound icon:** a speaker 🔊.
- Freestyle traffic gets flattened, with **no effect on truck speed**.
- **Leaderboard:**
  - Firebase.
  - Separate boards for **every mode, every song and every speed** (16 boards: Overtake 1, Music 3 songs × 3 speeds, Math 3, Spanish 3).
  - Each with **All-time + This week**.
- Android first, Mac/iPhone later.
- Ads: wants "earnable" reductions (fewer ads for achievements/high scores) and a Remove Ads purchase. Wants control over ad types.

**Things the owner asked NOT to do or removed**
- No stick man in Music/Math/Spanish.
- No road-crossing sound, no "back to freestyle" pop, no TAP reminders on the resume overlay.
- No multiple steering-sensitivity levels, and no STEER/joystick test toggles (removed).
- The logo must not look like a "game over" screen.
- No wipeouts or crashes on messy landings.
- Don't make the hard song beatable on a first try.
- Don't overload the small car with colours.

**Working preferences**
- **Short replies.** The owner often uses voice and can't interrupt long answers.
- **Mockups before visual changes:** show a picture first, then build once it's approved.
- **Batch workflow:** collect changes in `CHANGE_LIST.md`, build only on "go", push to `main` once per batch.
- **Context watch:** at the end of each batch, or when the chat gets long, tell the owner if it's time to start a fresh chat, after making sure everything is saved in these two files.
- Explain simply.
- Ask before guessing.
- Give honest bad news.
- Progress updates on long tasks.
- Say "updated the artifact", not "published".
- **Pushing to `main`:** the owner allows Claude to push finished, **tested** changes straight to `main` (given 2026-12-19), so they go live at the play link. Run the syntax check, load check and fairness sim first.

---

## 7. Known bugs and quirks

- **Music game-over screen shows the wrong "BEST".** `crash()` in music mode never updates `#best2`, so it shows the Overtake best (or the last math/Spanish best).
- **Keyboard O / H work in every mode.** `toggleOff()` doesn't check the mode, so pressing O on a keyboard during Music/Math could enter freestyle in a broken state. Phones are unaffected (the button is hidden). Not tested.
- **`wipe` variable is dead code.** Wipeouts were removed but `wipe` is still checked everywhere (always 0). Harmless clutter.
- **The page description is outdated.** The hidden `<meta name="claude:search">` text still says "red car", "DIRT button" and "Overtake". Only used for search in Claude; invisible to players.
- **Code comments are stale in places:** "offroad"/"dirt" naming, and "racing stripe" in the `PCAR` comment (the stripe colour now equals the body).
- **Flattening while airborne is untested.** The code skips flattening when `air > 0`, but no test checked a jump over a car.
- **Freestyle traffic is only removed at GO.** If you cancel the countdown, the remaining cars resume moving. That's intended, but worth knowing.
- **Bests aren't per speed.** Math/Spanish/Music bests ignore the speed setting, even though faster = more points. The leaderboard plan needs per-speed bests.
- **Music latency:** there's no manual calibration. Bluetooth headphones may feel late.
- **iPhone/Safari untested.** No WebKit test was possible.
- **Tip auto-sizing:** on very narrow screens the desert strip is small; the font shrinks to 6 px minimum and may be hard to read. Checked on Pixel 7 and Galaxy S9 emulation only.
- **The song maker** writes one note per beat only, and its song format isn't loaded by the game automatically. Songs are hand-copied into `SONGS`.

---

## 8. Open to-do list (priority order where known)

1. **Public leaderboard (ON HOLD: the owner asked to hold off on 2026-12-19; remind them later).**
   - **Waiting for:** the owner to create the Firebase project and paste the `firebaseConfig` snippet:
     - Analytics off
     - Firestore in production mode
     - Anonymous sign-in enabled
     - a Web app registered
   - **Plan:**
     - Use REST calls, not the Firebase SDK: `identitytoolkit.googleapis.com` anonymous signUp, `securetoken.googleapis.com` refresh, `firestore.googleapis.com`.
     - One entry per player per board (doc id = uid), only allowed to increase.
     - 16 boards (see section 6), each with All-time and This-week views.
     - Nickname 3–12 characters with a bad-word filter; no emails or real names.
     - A LEADERBOARD screen reachable from the menu and game-over screens.
     - Firestore security rules for the owner to paste; delete entries via the Firebase console.
     - Make local bests per speed too.
   - **Caveat:** the Claude artifact sandbox may block outside connections, so the leaderboard may only work on the GitHub Pages link.
2. Fix the music "BEST" display (section 7). (Stunts now count toward the score: done 2026-12-19.)
3. **Check the Pixabay scream licence** before any public or store release ("universfield male horror scream 08").
4. **Themes:** same gameplay, swappable look. Penguin sledding past trees; sea turtle dodging jellyfish. Original characters only.
5. **Android app via Capacitor**, plus a tilt (gyro) steering toggle for freestyle. Gyro doesn't work inside the Claude artifact.
6. Ads + "Remove Ads" + earn-fewer-ads. **Decide the target age range first** (COPPA, Google Families).
7. **Google Play launch.** A personal account needs 12 testers for 14 days.
8. iPhone version (on a Mac).
9. **More modes and packs:**
   - more-lanes mode
   - question packs: matching pairs, periodic table (need checked question banks)
10. **Music:**
    - audio latency calibration
    - more songs
    - load the song maker's format directly
11. **Offered, not yet answered by the owner:**
    - Send the Spanish list for the owner to proofread.
    - Tighter timing windows on Neon Sprint if it's still too easy.
12. Tidy-ups: remove the dead `wipe` code, update the meta description, block keyboard O/H outside Overtake.

---

## 9. Gotchas for the next developer

- **One file, one block.**
  - All script code is inside `{ ... }`. Variables like `ac`, `cars` and `mth` are not on `window`.
  - Tests inject a hook (`window.__g = {...}`) just before the `window.claude?.hot?.snapshot` line (see `tools/sim/make.py`). If you rename or move that line, the test tools break.
- **`let`/`const` order matters.** A function called during startup must not use a `let` declared further down (temporal dead zone). This bit us once: `spd` was used in `pickSong(1)` before it was declared. The speed block must stay **above** `// ---------- Music mode`.
- **Coordinate system.**
  - Everything is in game pixels: 96 wide, road 24–72, lanes 32/48/64.
  - The canvas is drawn at `RES=2` and scaled by `S`. `OX` is the extra side desert on wide screens.
  - HTML overlays (tips, answer boards) convert with `(OX + x) * S`.
- **Road width changes by mode** (`setRoad`). Use `RL`, `RR`, `LANES` and `LG`, never fixed numbers like 32/48/64 or a 16 px lane gap.
- **`py()` changes in freestyle** (the car rises with `morph`). Use `py()`, never a fixed number.
- **Zoom.** Freestyle draws around `(CX, py())` scaled by `zoom`. The visible top is `P - P/zoom` and the bottom is `P + (H-P)/zoom`. Spawns and clean-up use those values; get them wrong and things pop in visibly or vanish early.
- **`v` already includes the freestyle multiplier** (`offBoost`, hyper, pads). Traffic moves at `v - TRAFFIC_SPD`; flattened cars move at `v` (they're stuck to the ground).
- **Freestyle state flags interact:**
  - `off` = in freestyle; `resume > 0` = returning countdown; `armed` = allowed to trigger a return.
  - `air` = jump time left; `roll` = flipping.
  - `morph` 0 = truck, 1 = car; `zoomed()` = fully zoomed out (wrap-around active).
  - Changing `startResume`/`cancelResume`/`endResume` or `updateOff` can easily reintroduce the "can't get back on the road" bug. The cancel check is `px < RL-6 || px > RR+6`. The held-finger fix is in `startResume` and the `steerHold` condition (`!resume`) in `update`.
- **Fairness is fragile.** Any change to traffic spawning, speeds, lane-change timing, `py()` or car sizes in Overtake should be followed by the fairness sim (expect `crash: 0`).
- **Music timing** uses the audio clock (`ac.currentTime`). Car positions are computed from song time, not moved per frame. Pausing suspends the AudioContext. Changing `BPM` must go through `pickSong()`, which applies the speed setting.
- **Neon Sprint rows:** the `tight` / `open` logic in `setupSong` is what keeps fast eighth-note runs possible. Removing it makes the song impossible; opening more lanes makes it too easy (both happened).
- **Math and Spanish share one mode** (`mode === 'math'`) and are told apart by `pack` (`'math'` / `'es'`). Their speed setting is per pack: `spd.math` and `spd.es`.
- **Answer boards are HTML elements**, created per gate and removed when the gate leaves the screen. `toMenu()` clears `#boards`. If you add a new exit path, clear them too or they'll linger.
- **Tips** only run in `mode === 'endless'`, and only when no title card, countdown or edge-countdown is showing.
- **Audio** must start from a user tap (browser rule). `audio()` is called on taps and buttons. The scream decodes in the background; `playScream` retries briefly and then falls back to the synth scream.
- **localStorage keys all start with `overtake-`** (the old name). Don't rename them, or existing players lose their bests, tips and intro progress.
- **The Claude artifact copy** needs `base_version` equal to the live version, or the update is rejected. Re-read it with `get_artifact` first.
- **Commit attribution:** commit messages from Claude end with the `Co-Authored-By` and `Claude-Session` lines. Never use the owner's private email as the git author.

---

## 10. Unverified items and memory-vs-code disagreements

- ~~GitHub Pages~~: now VERIFIED. The owner confirmed on 2026-12-19 that the game opens at the play link.
- **iPhone/Safari behaviour:** UNVERIFIED. Never tested.
- **Flattening while the truck is airborne** correctly not happening: UNVERIFIED by a test (code reads correctly).
- **Pixabay scream licence terms:** UNVERIFIED. Must be checked by the owner.
- **Firebase:** the owner hasn't started it yet (confirmed 2026-12-19) and asked to hold off. **Remind the owner about it later**, e.g. after the current batch of changes.
- **Exact wording of the owner's early requests** (before the GitHub repo existed): reconstructed from the roadmap and chat summaries, not the original chat. Details in section 5 items 1–14 may be slightly imprecise.

**Where older notes disagree with the code (the code is correct)**

| Topic | `ROADMAP.md` says | Code says |
|---|---|---|
| Neon Sprint | "120 bpm, four-on-the-floor" | 128 BPM eighth-note version (a later ROADMAP entry agrees with the code) |
| Road tips | "8 s off-road ▶ / 22 s edge / 36 s power bar ▼" | 8 s off-road ▲, **18 s close-call reward ▼**, 32 s edge triple-tap; no separate power-bar tip |
| Boost ending | "speed resets ~2.7 s before invincibility ends" | Boost ends when **3.6 s** remain (`SLOW_AT`); the bar blinks under 2.8 s (`WARN_AT`) |
| Freestyle speed | "2.5× (cap 750)" | **3.1× (cap 940)** (a later ROADMAP entry agrees with the code) |
| Return to road | "clears nearby traffic + 1.5 s merge protection" | Clears **all** cars and gives **1 s** of protection (`grace = 1`) |
| Music button | "Music Mode is a small link underneath" | A row of three small buttons: MUSIC, MATH, SPANISH |

Also: the hidden page description calls the car red and the mode "DIRT"; the car is blue and the mode is Freestyle.
