[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) [![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/y1923583740-gif/spot-difference-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) [![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/y1923583740-gif/spot-difference-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

# Double Take — Spot the Difference

A complete, original spot-the-difference game for make.fun's **"Make the best
spot the difference game"** bounty ($100, closes 2026-12-16 12:00 CST).
Static files only, plays offline in a desktop browser: open `game/index.html`.

**One line:** twelve hand-drawn scenes — a harbor at dawn, a snow village, a
coral reef, a night train — each shown twice side by side with six details
quietly changed; ring them all before the clock runs out, chain finds for
combo points, and never trust the cat.

## How to play

- **12 scenes, 6 real differences each:** every picture is painted by code
  (canvas, no image files, no stock or AI art) and the right-hand copy is
  re-rendered with six genuine mutations — things vanish, change colour,
  grow, move, or appear from nowhere.
- **Click either picture** to ring a difference; found ones get a green ring
  and check on both sides, and the big **STILL HIDING** counter ticks down.
- **Timer, score, combo:** consecutive finds raise the multiplier up to ×5;
  a wrong click costs seconds (more on Hard) and resets the combo.
- **Difficulty:** Easy 4:00 / Normal 3:00 / Hard 2:00, with tighter click
  tolerance and steeper mistake penalties as it rises.
- **Hint** pulses a golden ring around a hiding difference — for −150 points
  and −10 seconds. **Magnifier (Z)** gives a roaming 1.8× lens for fine detail.
- **Progression:** clearing a scene unlocks the next, earns 1–3 stars, and
  saves best scores in localStorage. The end screen is a share card with a
  copy-result button.
- **Sound:** synthesised WebAudio — find chimes that climb with your combo,
  a miss buzz, hint sparkle, win arpeggio. **M** mutes, **H** hints,
  **R** restarts, **Z** toggles the magnifier.

## Run / hand in

- Play: open `game/index.html`, or serve the folder with any static server.
- Hand-in program (Node 22): `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
  copies `game/` and `screenshots/` out and writes `dossier.json` with the
  vendored make.fun library (`vendor/makefun-game.ts`, copied unchanged).

MIT licensed. Original idea, art, sounds and names; no network requests.
