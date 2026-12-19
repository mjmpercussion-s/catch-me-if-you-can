# Overtake: roadmap

## Done
- 3-lane traffic dodger, tap left/right side to change one lane
- Speed climbs over time; close calls (+50) fill a 10-block power meter
- Power-up: ~9 s invincible, 1.6x boost, original chiptune; speed resets ~2.7 s before invincibility ends
- Fairness rules: no unwinnable traffic (tested: 0 of 500 perfect-autopilot runs trapped; was 28 of 150)

- Wide screens (e.g. Z Fold): desert fills the screen, tap anywhere
- Offroad break (DIRT button): dirt track with ramps, tap to spin in the air, wipeouts, stunt points;
  speed stays, score/speed-up/power frozen; ROAD button clears nearby traffic + 1.5 s merge protection
  - Option to test later: no merge help (merging back is part of the challenge)
- Offroad v3: view zooms out (road stays centred, desert both sides), car becomes an offroad truck, drag to steer,
  wrap-around screen edges, ramps both sides; drive onto the road (or ROAD button) = RESUMING 3-2-1 countdown
  while zooming back in (nearby traffic cleared, rest frozen), tap-to-steer reminders on screen
- Offroad speed 2.5x road speed (cap 750), eases back during countdown; ~1/3 of ramps beside the road;
  jumping over the road doesn't resume, landing on it or driving onto it does
- Countdown is cancellable: keep full steering during it; drive off the road before 0 = back to offroading.
  Stay on the road until 0 = snap to nearest lane, clear nearby traffic, GO. ROAD button drives you onto the road.
- Triple-tap against the road edge (in an edge lane, taps <0.45 s apart) = OFFROAD IN 3-2-1 while the game keeps
  running; tap the opposite side to cancel (that tap also moves you a lane). Endless mode only.
- 4th tap toward the edge during that countdown = go offroad now ("TAP ONCE MORE TO GO NOW" blinks in the box).
- Offroad truck redrawn bigger (17x18, was 13x15) with chunky 3x5 tyres.
- Offroad extras: tyre tracks; truck leans/turns toward where it is heading; double tap = side flip (rolls
  ~44px toward that side, shows underside mid-roll, no points); HYPER speed = 2x offroad speed with flames and
  streaks (swipe up = on, swipe down = off, HYPER button, H key; ends when the resume countdown starts).
- Drag then hold still = keep turning that way (speed from your last drag, 50-220) until you move or let go.
  Lean works in the air too. Side flip fires on the 2nd press (not release), 0.45 s, fake-3D box roll
  (roof / side / underside / other side faces).
- Drag-hold kicks in after 35 ms (was 120) so turning feels continuous. No more wipeouts: messy landings
  score full turns completed and the truck settles straight.
- Countdown back to road: truck shrinks/fades into the car, zoom-in, speed and overlay all follow the countdown
  (weighted to the 2nd half: progress^2.2). Cancel eases back out. Countdown beeps start quiet.
- Dirt extras: mega ramps (blue, 12%, 1.9 s air), fire hoops after some ramps (+150 if airborne through),
  boost pads (1.6x for 1.3 s).
- Stick man: appears every 6-15 MIN of freestyle driving (timer resets each visit, so many players never see him) in line with the truck; runs off screaming "AAAH!" (synthesized vowel-filter scream);
  in HYPER he can be squished (lies face down, scrolls away). SECRET test trigger: two-finger double tap
  in dirt mode = he shows up in 1.5-3 s (faint click confirms).
- Modes named: OVERTAKE (road) and FREESTYLE (dirt). Fun title card + "TAP TO STEER"/"DRAG TO STEER" on
  endless start, entering freestyle, and at GO. Removed the TAP reminders from the resume overlay.
- Freestyle car sits at ~60% screen height (eases there / back with the transition).
- Freestyle steering = JOYSTICK (chosen). Thumb distance from anchor sets turn rate: dead zone 3, full lock at 18 game px
  (~80 css px), curve power 2.2 (gentle small moves), moving back toward centre counts 2.2x (sharp reversals),
  anchor follows thumb past full lock. Wobble under 3 css px ignored. STEER test button removed.
- Sensitivity levels didn't help (user felt little difference) -> removed.
- MIX steering (default): finger movement moves the truck directly, gain 0.7x (slow) up to 3.2x (fast swipes),
  plus the joystick hold part (dead 4, curve 2.6) so holding off to one side keeps turning. Truck lateral speed
  cap raised to 420 + v*0.3. MIX chosen by user; STEER toggle removed.
- Road crossings are quiet: no start/cancel beep or 'back to freestyle' pop; overlay opacity = min(1, 2.5*progress^2.2)
  so a quick crossing barely shows; only the last countdown second ticks.
- Freestyle controls hint fades in after the title card, stays 6 s, fades out; auto-shows only the first 3 times
  (localStorage 'overtake-hints'). Full freestyle controls list on the PAUSE screen while in freestyle.
- Scream: user's clip = Pixabay 'universfield male horror scream 08' (check license). 4 trimmed options made in
  scream-options/ (A trim+fade, B start+real ending, C faster same pitch, D faster+higher). User picked B; final = B shortened to 1.4 s (B-short.mp3), embedded
  as base64 in index.html (synth scream kept as fallback).
- Jump chains: landing on another ramp in the 2nd half of a jump relaunches you (CHAIN x2, x3...). Each jump's
  points x its place in the chain. 18% of ramps spawn as a line of 3-4 spaced for chaining.
- NEXT: user is picking a human scream sound file to replace the synthesized one.
- Stick man SECRET trigger (replaces two-finger tap): swipe up, swipe down, then a RIGHT side flip, within 5 s.
- Title screen with ENDLESS and MUSIC modes
- Music mode: original 96 BPM song (~1 min) with drums + bass; rows of cars leave a one-lane path, taps play
  the melody; PERFECT <0.05 s (in tune), GOOD <0.1 s (slightly off), OFF <~0.18 s (sour), beyond = crash;
  combo, letter grade S-D, saved song best. No power-up / DIRT / lane-changers in music mode.
  - Ideas: more songs + song select, difficulty levels, audio delay calibration (Bluetooth headphones)
- Song maker page (separate): note grid (1 note per beat), chords per bar, tempo, playback with game sounds,
  bar tools, undo; COPY SONG exports text ("OVERTAKE SONG / name / bpm / melody / chords") to paste to Claude
  - To do in game: load songs in that format, support each song's own tempo, song select screen

## Next
1. Theme system (same gameplay, swappable look); themes do not have to be pixel art
   - Penguin sledding, dodging trees
   - Sea turtle in the ocean current, dodging jellyfish (original characters only)
2. Package as an Android app (Capacitor) and run it on a phone
   - Add tilt (gyro) steering toggle for the offroad field; it's blocked inside the claude.ai page, but an app can use it
3. Leaderboard (Google Play Games or Firebase)
4. Ads + "Remove Ads" purchase + earn fewer ads (high scores, achievements; sharing rewards need a policy check)
   - Decide the target age range first: kids' policies (Google Families, COPPA) limit ads and leaderboards
5. Google Play launch (needs 12 testers for 14 days on a personal account)
6. iPhone version (on the Mac)
7. Second game mode / app: more lanes, drag to steer, jumps, more obstacle and power-up types

## Idea: "brain game" mode
- Each lane ahead is an answer; an obstacle in the middle forces a choice before it arrives
- After you choose, the screen recentres so your lane becomes the middle, and a new question appears
- Question packs: math, word translations, matching pairs, periodic table
- Slower speeds so there is time to read

## Done (batch: paws / freestyle button / onboarding)
- Pause = two dog paws icon; SND = speaker icon (shows X when muted)
- Mode button reads FREE STYLE / OVER TAKE
- Edge triple-tap shows 1/3, 2/3, 3/3 counter on the tapped side
- Freestyle zooms out further (ZOFF .4) and top speed scaled up to match (3.1x, cap 940)
- Hyper comes back if you cancel a resume countdown by leaving the road
- Cleaner menu: gold slanted logo with speed lines, ENDLESS/MUSIC buttons with best score inside
- "Ready to go off-road?" tip points at FREESTYLE ~10 s into an endless run (first 3 runs only)

## Done (batch: Catch Me If You Can)
- Game renamed "Catch Me If You Can" (mode names Overtake / Freestyle kept)
- Stick man waves on the main menu, screams and dashes across the road when you hit START
- Freestyle: stick man also peeks in from a screen edge on his own 6-15 min timer (1.4 s, can't be hit, silent)
- Menu: one big gold START button; Music Mode is a small link underneath
- First-minute tips (each shown max 3 times ever, stored in 'overtake-tips'):
  road 8s off-road ▶ / 22s edge triple-tap / 36s power bar ▼; freestyle 9s hyper ▶ / 20s flip / 31s chains / 42s back to road
- Pause paws ~25% bigger

## Done (batch: hosting + first-timer polish)
- Ramps 30% bigger (RAMP_K); menu man: startle hop + accelerating bouncy sprint + dust; scream only first START ever ('overtake-menuscream'), later "CATCH ME!"
- Tips moved into the desert strip beside the road (auto font size to fit), never over traffic
- Music Mode is a real secondary button under START
- First-timer stick man ('overtake-manintro'): peek within 40-180 s of play (can be on the road), then the real one within 30-180 s of freestyle; then normal rarity
- GitHub repo mjmpercussion-s/catch-me-if-you-can holds index.html (Pages must be switched on in repo Settings)

## Done: Math mode
- Menu: small MUSIC and MATH buttons side by side under START; math best in 'overtake-xbest'
- Each gate: barrier in middle lane, answer boards in left/right lanes; question box at top; 3 lives
- Right = +10 x streak multiplier (x2 at 3 in a row ... max x5); wrong or barrier = lose a life (shows the right answer)
- Car glides back to the middle after each gate (a tap during the glide takes over)
- Levels every 5 correct: +1-9, minus, 2-digit +, times 2-5, times 3-12 & 2-digit minus, divide, then mixed incl. 3-digit sums
- Reading time per gate 5.4 s (first 6.4) down to 2.6 s at level 8+
- Next: other question packs (translations, pairs, periodic table) - need checked question banks

## Done: Spanish mode + songs
- Spanish pack (menu: ¡ SPANISH): "TRANSLATE: DOG" -> pick perro/gato; 132 common words in 5 tiers by level, wrong answer from same group; best in 'overtake-esbest'
- Answer boards are now sharp HTML text over the canvas (math + Spanish)
- Music: song picker (PICK A SONG) - Lazy Lagoon (easy, 80 bpm, chill drums), Desert Drive (medium, 96), Neon Sprint (hard, 120, four-on-the-floor); best per song in 'overtake-mbests'

## Done: speed settings
- Math/Spanish: SPEED button in HUD cycles 1x/1.5x/2x (points x speed), saved per mode
- Music: SPEED 1x/1.25x/1.5x row in song picker (tempo + points), saved

## Done
- Stick man removed from alternate modes (menu man vanishes on MUSIC/MATH/SPANISH; BACK brings him back)
- Neon Sprint v2: 128 bpm eighth-note grid, 143 notes, extra climax; car rows in fast runs keep every lane the car passes open (wrong direction still crashes)

## Done (batch: blue car + freestyle traffic)
- Player car redesigned in two blues; traffic blues turned red
- Fix: held finger no longer steers the truck off the road during the return countdown; countdown shows sooner
- Freestyle: traffic keeps driving on the road; driving over a car flattens it (CRUNCH +10, no slowdown); cars cleared on return
