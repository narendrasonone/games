# Prompts for Claude Code

Open this folder in Claude Code first (it reads CLAUDE.md automatically).
Paste ONE prompt at a time. Wait until it finishes and you have tested it.

---

## Prompt 1 – Portal home page

```
Build the arcade portal home page for this repo, following CLAUDE.md.

Create /index.html and /games.json.

games.json: add entries for the two existing games:
- zoom-zoom-racers, "Zoom Zoom Racers" / "ज़ूम ज़ूम रेसर्स", category "Racing", tags kids, colour #2f8cff, emoji 🏎️
- pushp-varsha, "Pushp Varsha" / "पुष्प वर्षा", category "Devotional", tags family, colour #ff9f1c, emoji 🌼

index.html:
- Name of the portal: "Beyond Me Arcade" (I may change it later – keep it in one variable).
- Bright, friendly, kid-safe design. Big header with the portal name and a short tagline
  in English and Hindi ("Free games for the whole family" / "पूरे परिवार के लिए मुफ़्त गेम").
- Category filter chips: All, Kids, Racing, Puzzle, Idle, Festival, Devotional.
- A responsive grid of game cards built from games.json (fetch it). Each card: coloured
  background from "color", big emoji (or thumb.png if it exists), title, category,
  and a big "Play" button.
- Clicking Play opens the game full-screen inside the page in an <iframe>
  (games/<slug>/index.html) with a clear Close (X) button; Esc also closes.
- "Recently played" row at the top using localStorage (try/catch).
- Language toggle EN / हिं that switches all portal text and card titles.
- Footer: "Made in India 🇮🇳", a link to my YouTube channel https://www.youtube.com/@Beyond-me-connect
- Must work well on phones (one or two columns) and desktop (four columns).
- No external libraries or fonts.

Then test it with Playwright at 390x844 and 1280x720: open the portal, filter by Kids,
open Zoom Zoom Racers, close it. Fix anything that looks wrong. Tell me how to open it locally.
```

---

## Prompt 2 – New game: Chai Tapri Tycoon

```
Create a new game in games/chai-tapri-tycoon/index.html, using
games/zoom-zoom-racers/index.html as the template and following every rule in CLAUDE.md.

Game: "Chai Tapri Tycoon" / "चाय टपरी टाइकून" – a cute idle / management game.
- The player runs a small roadside chai stall. Customers (cute round cartoon people,
  different colours) walk up and wait with a speech bubble showing their order:
  cutting chai, masala chai, or chai + biscuit.
- Tap the matching item on the counter to serve them. Correct = coins + happy emoji
  + coin sound. If they wait too long they leave sad (no penalty except lost coins).
- Coins buy upgrades from an Upgrade panel: faster kettle, second kettle,
  new items (samosa, vada pav, bun maska), a helper who auto-serves slowly,
  a bigger stall look (tapri → kiosk → café). Show the stall visibly changing.
- Idle income: the helper keeps earning while the player watches; when the game
  reopens, show "While you were away you earned X coins" (cap at 2 hours, use saved timestamp).
- A day lasts 90 seconds; end of day shows coins earned, customers served, best day.
  Send coins earned that day as the score.
- Cheerful synthesised sounds: kettle whistle, coin clink, bell when a customer arrives.
- Kid-friendly: no real brands, everyone is happy and polite.

Add it to games.json (category "Idle", tags kids, india, colour #ff8a00, emoji ☕).
Test it exactly as described in CLAUDE.md and show me the screenshots.
```

---

## Prompt 3 onwards – any game from the list

```
Create a new game in games/<slug>/index.html, using games/zoom-zoom-racers/index.html
as the template and following every rule in CLAUDE.md.

Game: "<TITLE>" / "<HINDI TITLE>"
How it plays: <2–4 sentences: goal, controls, what you collect/avoid, how a round ends>
Fun extras: <power-ups, funny reactions, sounds>
Score sent to YouTube: <what number>

Add it to games.json (category "<Category>", tags <tags>, colour <#hex>, emoji <emoji>).
Test it exactly as described in CLAUDE.md and show me the screenshots.
```

### Ready-made descriptions to paste into Prompt 3

- **Cricket Super Over** – Bowler runs in, ball comes down the pitch; tap when the ball reaches the glowing zone. Perfect timing = SIX, good = FOUR, early/late = single or miss. 6 balls per over, 3 overs. Crowd cheers, fireworks on a six. Score = runs.
- **Laddoo Stack** – A laddoo swings left-right at the top; tap to drop it on the stack. Overhanging part falls off, so the next laddoo is smaller. Perfect drops make it shine and grow back. Score = height.
- **Jungle Jump** – A cute monkey runs along branches; tap to jump, hold to jump higher. Collect bananas, avoid gaps and sleepy snakes (they just hiss, no harm except losing a life). Score = distance.
- **Draw the Bridge** – A toy car waits at the edge of a gap. Draw a line with your finger; then the car drives over it with simple physics. Use as little ink as possible for 3 stars. 30 hand-made levels. Score = total stars.
- **Kite Fight (Patang)** – Drag to steer your kite in the sky; touch another kite's string with yours to cut it. Avoid birds and trees. Festival sky with many colourful kites. Score = kites cut.
