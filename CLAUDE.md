# Arcade Portal – project rules

This repo is a web arcade: a portal home page plus many small HTML5 games.
Every game must also be ready to submit to **YouTube Playables** later.

## Folder layout

```
/index.html                 portal home page (game grid)
/games.json                 list of games shown on the portal
/games/<game-slug>/index.html   one game = one self-contained file
/games/<game-slug>/thumb.png    512x512 card image (optional)
```

Use `games/zoom-zoom-racers/index.html` as the TEMPLATE for every new game.
Copy its structure: SDK bridge, store (save/load), TXT (English + Hindi),
resize(), synthesised audio, frame loop, boot sequence.

## Hard rules for every game (YouTube Playables requirements)

1. **One self-contained file.** No external requests at all: no CDNs, no web fonts,
   no images from URLs, no fetch(). Draw everything with Canvas 2D; make sounds
   with the Web Audio API (synthesised tones). Keep the file small (aim < 50 KB).
2. **SDK hooks**, exactly as in the template, guarded so the game also runs outside YouTube:
   - Detect: `typeof ytgame !== "undefined" && ytgame.IN_PLAYABLES_ENV`
   - Call `ytgame.game.firstFrameReady()` after the first frame is drawn.
   - Call `ytgame.game.gameReady()` only AFTER firstFrameReady, and only when the
     game is interactive (never while a loading screen shows).
   - Save with `ytgame.game.saveData(string)` / `loadData()`; fall back to
     localStorage (wrapped in try/catch) outside YouTube.
   - Audio: start from `ytgame.system.isAudioEnabled()` and follow
     `ytgame.system.onAudioEnabledChange(cb)`.
   - Pause: `ytgame.system.onPause(cb)` pauses the game and saves; `onResume(cb)` resumes.
   - Language: `ytgame.system.getLanguage()` (Hindi/Marathi → Hindi text, else English).
     Outside YouTube use navigator.language.
   - Score: `ytgame.engagement.sendScore({ value: integer })` at the end of each round.
   - Ads: `ytgame.ads.requestInterstitialAd()` at most after every 3rd round,
     never as a reward.
   - Never overwrite the global `ytgame`.
   - Leave the HTML comment where the official SDK <script> tag will go (before game code).
3. **Any screen size.** Works in portrait and landscape, phone to desktop.
   Must not crash when the viewport is 0x0 at start; handle resize.
4. **Controls:** touch first (tap/swipe/drag), plus mouse and keyboard.
5. **Kid-safe and friendly.** No violence, no scary content, no "Game Over" –
   use positive endings ("Great Drive!", "Well done!"). No real brands,
   logos or copyrighted characters.
6. **Bilingual UI** via a `TXT = { en: {...}, hi: {...} }` table.

## Look and feel

Bright, flat cartoon colours, rounded shapes, big readable text with a dark outline,
juicy feedback (particles, bounce, sound on every action), a title screen with a
big Play/GO button, and a finish screen showing score + best score.

## Testing (do this for every game before saying it is done)

Use Playwright with headless Chromium:
- Screenshot title, mid-game and finish screens at 390x844 (phone) and 1280x720.
- Inject a mock `window.ytgame` (IN_PLAYABLES_ENV: true) that records calls; check
  the order is firstFrameReady → gameReady and that no page errors occur.
- Load at a 1x1 viewport, then resize to 400x700: no errors.
- Look at the screenshots and fix anything unreadable, overlapping or off-screen.

## Adding a game to the portal

Add an entry to `/games.json`:
```json
{ "slug": "chai-tapri-tycoon", "title": "Chai Tapri Tycoon", "title_hi": "चाय टपरी टाइकून",
  "desc": "Serve chai and snacks, earn coins and grow your stall into a café.", "desc_hi": "चाय और नाश्ता परोसो, सिक्के कमाओ और टपरी को कैफ़े बनाओ।",
  "category": "Idle", "tags": ["kids","india"], "color": "#ff8a00", "emoji": "☕" }
```

Then, if `tools/build-portal.js` exists (the launch prompt in PROMPTS.md creates it), run
`node tools/build-portal.js`. It writes the game cards into index.html as plain links
(for search engines), updates sitemap.xml and the game count, and adds a meta description
(from games.json `desc`) to any game page that has none.
