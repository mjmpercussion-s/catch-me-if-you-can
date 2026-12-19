# Change list (batch in progress)

The owner is collecting changes here. **Nothing is built until the owner says "go".**
Then: build everything, run the tests (syntax, load check, fairness sim), push to `main` once, and report item by item.

## Reminders for the owner (Claude must bring these up)
- **When Batch 3 is done:** remind the owner about the "missed words come up more often" idea (item 9) and ask if they want it now.
- **After this batch of changes:** remind the owner about Firebase / the leaderboard (on hold).
- **Later:** the voice test for items 10–11 (pronunciation, listening mode).

## Batch split (APPROVED by owner, 2026-12-19). Don't start Batch 1 until the owner says go.
- **Batch 1: DONE and live (2026-12-19).** items 1, 5 (wider road only), 6, 15, 17 — pause MAIN MENU button, wider road (still 2 choices + middle barrier), clearer text, reverse translate toggle, hide MPH in Spanish and Math modes. Uses the existing 132 words.
- **Batch 2: DONE and live (2026-12-19).** Was: item 14, part 1 — Spanish-mode visuals: Mexican desert (with snakes and lizards), Peru route (Cusco → Aguas Calientes → Machu Picchu, alpacas, ponchos), the 5 starting flags; plus item 16 (Spanish-mode text option) the **third answer choice** from item 5, and item 7 (staggered boards / two-line wrap / minimum text size) — both moved from Batch 1 by the owner. Moved up by the owner to come right after Batch 1.
- **Batch 3:** items 2, 3, 4, 9 — CSV word file, category picker, Easy/Medium/Hard, ~200–300 new words, mistake review.
- **Batch 4:** item 14, part 2 (Spain and Caribbean scenery, Spanish road signs, papel picado trim; owner OK'd these) plus items 8 and 13 — mixed Spanish question types (conjugation, tense spotter, reverse translate first; plus phrases and accent spotting).

## Batch 2 board layout: LOCKED IN (owner, 2026-12-19), replaces items 5's third choice and item 7
- **2 answers only** (third choice dropped: with 3 lanes the car would start on the middle answer by default).
- **Narrow middle lane** (just wider than the car), **wide side lanes**, Math and Spanish.
- **Rectangle boards centred on their lanes**, wider, spilling a little onto the desert; **two-line wrap** for the longest answers.
- **Barrier sits just below the boards** in the middle lane, so it doesn't take board space.
- Rejected after mockups: staggered boards, trapezoid boards, 3 boards in a row.

## Batch 2 visual style: APPROVED (owner, 2026-12-19, after mockups)
- **Arrival moments:** when you reach a new country/stop, the camera zooms out ~3 s (questions paused) with a "BIENVENIDOS A …" banner and big **smooth (non-pixel) scenery**; then it zooms back in to play.
- During play: road, car and HUD stay **pixel**; small **smooth** scenery icons in the thin side strips.
- DECIDED (owner): a **new place arrives every 10 correct answers**. Argentina, Chile and Colombia appear as **roadside flags only** for now (no scenery yet).
- Spanish-mode text uses the clear font (the pixel font can't show accented capitals like É, Ú).

## Items

1. **Pause menu: add a "MAIN MENU" button.** Takes you back to the main menu from the pause screen. Works in every mode.
   - Today the pause screen has no buttons; tapping anywhere resumes. The new button must not also trigger a resume.
   - DECIDED (owner): quitting mid-run **does** count toward your best, in every mode. An accidental quit shouldn't lose a new high score.

2. **Spanish words in their own editable file** instead of buried in the game code, so the owner can add words themselves or ask Claude to.
   - Each word has 4 columns: English, Spanish, category, difficulty (Easy / Medium / Hard). Wrong answers come from the same category (see items 3–4).
   - The game reads the file when it starts. Rows with mistakes (a missing column, a level that isn't 1–5) are skipped, not allowed to break the game.
   - A built-in backup copy of the list stays in the game, so it still works if the file can't load (e.g. opening `index.html` straight from your computer).
   - DECIDED (owner): a **CSV file in the GitHub repo**, editable in the browser.

3. **Spanish category picker.** Before starting, the player ticks boxes for which categories to include (any number), plus a SELECT ALL button. Claude organises the categories, **10 or fewer**. APPROVED by the owner (with holidays added to Calendar & time):
   1 Animals · 2 Numbers · 3 Calendar & time (days, months, seasons, today/tomorrow, **holidays**) · 4 Colours & describing words (big, small, hot, cold, happy…) · 5 Food & drink · 6 People & body (family, jobs, body parts) · 7 Home & clothes (everyday things) · 8 Places & travel (town, school, transport) · 9 Nature & weather · 10 Actions (verbs)
   - Needs more words: today's 132 aren't enough for every category at every difficulty. Claude will add words; the owner should proofread new ones.
   - Remember the player's ticked categories between visits.
4. **Spanish difficulty modes (Easy / Medium / Hard)** based on the words themselves (how common, how long, how tricky), not car speed. Separate from the existing speed button.
   - DECIDED (owner): words stay at the chosen difficulty for the whole run; only the reading time shrinks as you go.
   - DECIDED (owner): Easy, Medium and Hard each have their own best score (not per category combination).
5. **Three answer choices instead of two, on a wider road.** SPLIT (owner, 2026-12-19): the **wider road** is Batch 1 (keeping 2 choices + the middle barrier for now); the **third choice** is Batch 2. No barrier in the middle; each lane holds a word. The road is widened in this mode so the words fit.
   - DECIDED (owner): Math gets three choices and the wider road too.
6. **Clearer, less pixelly text** for the English prompt and the Spanish answer words. Smooth, bold, easy to read.
   - DECIDED (owner): Math gets the clearer text too.
7. **Long answers: keep text big.** The owner doesn't want words shrunk too small. Plan:
   - Boards can be wider than their lane, with the middle board staggered up or down so neighbours can overlap a little, within a set limit so it doesn't look cluttered.
   - Long answers can wrap onto two lines (e.g. "Día de Acción / de Gracias").
   - Only a little shrinking, with a minimum text size. A word that still won't fit at the minimum is flagged when the list is checked, not shown tiny.
8. **More Spanish question types, mixed into one game** (owner's direction, 2026-12-19), not lots of separate modes.
   - Question types (owner likes these ideas): translate, reverse translate, conjugation, tense spotter, opposites, ser vs estar, el/la, numbers as digits, question words.
   - A settings pop-up with a checkbox per question type, so players can turn off what they haven't learned yet (e.g. tenses).
   - Must not get confusing when types switch (e.g. opposites then translate). Fixes APPROVED by owner:
     a. Each type has its own colour and a big label ("OPPOSITE OF:", "TRANSLATE:", "PAST — ÉL —").
     b. Questions come in short runs of the same type (3–5 in a row) with a quick "NEXT: OPPOSITES" card when it changes, not a random switch every question.
     c. Wrong answers never include a "trap" from another type (e.g. for "opposite of GRANDE", never offer "big").
   - Tense questions must name the exact tense and person (Spanish has two common past tenses: estuvo vs estaba).
9. **Mistake review after a run** (owner likes it). The game-over screen shows the questions you got wrong with the right answers. Batch 3.
   - DECIDED (owner): for now, **just show** the missed questions after the run.
   - IDEA KEPT FOR LATER (not to be built now): missed words come up more often in later runs until you get them right.
10. **Hear the word spoken (pronunciation).** Owner unsure whether it would feel clunky or annoying. **Not to be built yet**: do a small test first, then the owner decides. (Would use the phone's built-in voice, so quality varies by phone and it needs sound on.)
11. **Listening mode:** hear a Spanish word, steer to its meaning, nothing written on screen. Owner leans toward its **own separate mode, not mixed in** (not 100% sure). Reason: a player with sound off could ruin a run without realising.
   - Depends on the item 10 voice test; decide after that. Not scheduled.
   - Note: the game can see its own mute button, but **can't reliably detect the phone's silent switch**, so a "turn your sound on" warning before the mode starts would be needed.
12. **"Explain" in the mistake review.** Tap a missed question → a pop-up explains the right answer and gives a mini-lesson. Owner is curious; knows it may be big.
   - Plan to keep it manageable: lessons are written **per concept, not per word** (e.g. one "past tense: completed vs ongoing" lesson, one "el/la genders" lesson), about 15–30 in total. The pop-up fills in the specific word (e.g. "ESTAR → ÉL → estuvo") and links to the concept lesson.
   - Translation mistakes get a short card: the word, its gender (el/la), an example sentence.
   - Explanations live inside the game (work offline, can be proofread), not links to outside websites.
   - Proposed timing: after Batch 3 (the grammar lessons need the grammar question types to exist). Not scheduled; owner to decide.
   - Owner APPROVED the manageable approach above (concept lessons, in-game, proofreadable).
13. **Two more question types for Batch 3** (owner approved, 2026-12-19), each with its own checkbox in the settings pop-up:
   - **Common phrases:** e.g. "¿Cómo estás?" = "How are you?", "Tengo hambre" = "I'm hungry". Long text, so it relies on item 7 (wrap/stagger).
   - **Accent spotting:** pick the right spelling where the accent changes the meaning (papa = potato / papá = dad; si = if / sí = yes; tu = your / tú = you; el = the / él = he). Only about 10–15 genuine pairs exist, so it's a small set that mixes in with the others.
14. **Make Spanish mode look Spanish-speaking** (owner, 2026-12-19). Flags, alpacas, landscape like the Mexican (Baja) desert, etc. Claude to propose ideas. Spanish mode only; other modes keep the current desert. PENDING: owner to pick ideas and a batch. Ideas proposed:
   - Scenery that changes by region as you play: Mexican desert (agave, cardón cactus, colourful adobe village, papel picado banners) → Andes (alpacas/llamas, mountains) → Spain (olive trees, white village, windmills) → Caribbean (palm trees, beach).
   - **Peru/Andes section (owner wants this):** a Machu Picchu section (stone terraces, ruins, the tall green peak behind) and the nearby town where visitors stay. DECIDED (owner): the drive follows the real route **Cusco** (old Inca capital, stone streets, colonial churches) → **Aguas Calientes** (small river-valley town, train) → **Machu Picchu** (terraces, ruins, green peak).
   - Roadside flags with the country name in Spanish. Flags must be accurate.
     - **Start with (owner):** Mexico, Peru, Argentina, Chile, Colombia. Brazil left out for now (it speaks Portuguese, not Spanish); the owner can ask to add it back.
     - **Later list:** Spain, Bolivia, Ecuador, Venezuela, Uruguay, Paraguay, Cuba, Dominican Republic, Puerto Rico, Guatemala, Honduras, El Salvador, Nicaragua, Costa Rica, Panama, Equatorial Guinea.
   - **Desert wildlife (owner):** snakes and lizards in the Mexican desert scenery (e.g. a rattlesnake, iguanas or geckos on rocks).
   - Spanish road signs: ALTO, CURVA, km markers, town signs.
   - Papel picado trim around the question box; Spanish-styled title card.
   - DECIDED (owner): **include sombreros and ponchos.** They're real, everyday clothing (owner saw them all over Peru). Show them as part of real scenes (e.g. an Andean farmer in a poncho and hat herding alpacas, hats at a Mexican roadside market stall), not as joke characters.

## Decided for the word list (Batch 3)
- **Which Spanish? DECIDED (owner):** **Latin American Spanish** by default. Words specific to one place (e.g. coche, Spain) are allowed when there's a good reason, shown with a small **region tag box** under the word, e.g. [SPAIN] or [MEXICO].
  - The CSV gets an optional 5th column, **region**. Blank = used everywhere / Latin American.
  - Safety rule: two answers that are both correct in different countries (carro / coche) must never appear in the same question as right vs wrong.
15. **Reverse translate in Batch 1** (owner moved it up from Batch 4). A toggle on the Spanish mode: English → Spanish (today) or Spanish → English. Uses the same words; answers become English. When Batch 4's mixed types arrive, this becomes one of the checkboxes. IDEA FOR LATER (owner, not now): a MIXED setting with both directions in one run.
16. **Spanish menus/text option. DECIDED (owner): Spanish mode only for now.** An ENGLISH / ESPAÑOL switch that changes the Spanish mode's own screens, labels, pop-ups, pause and game-over text. ~20–40 min. DECIDED (owner): **Batch 2**.
   - **Whole-game version** (main menu + all modes in Spanish): IDEA FOR A LATER BATCH (owner). Also decide then whether the game and mode names get translated (Claude recommends keeping "Catch Me If You Can" in English).
17. **Hide the MPH speedometer (bottom right) in Spanish and Math modes** (owner, 2026-12-19). Not relevant there. The SPEED button stays. Batch 1 (a few minutes).
   - DECIDED (owner): hide it in **Math mode too**.
