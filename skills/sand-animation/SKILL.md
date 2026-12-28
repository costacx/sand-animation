---
name: sand-animation
description: >-
  Builds sand animations, videos and lettering in code: sand poured on a glass with an amber lamp below, lines opened by
  a finger with ridges at both sides, falling grains, a hand against the light that draws and sweeps, and scenes that
  turn into the next one, exported as MP4 (vertical 9:16 or any size). Use when something should look like sand art, a
  light table or a story drawn by hand in sand, for weddings, tributes and brand tales, or when the user asks for
  animación con arena or arte con arena. Not for beach sandcastles, deserts in 3D, or physics simulations.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.1.0"
---

# Sand Animation

There is one material and one lamp. **Where there is sand it is dark, and where you take it away there is light.** `assets/sand.js` has the glass, the tools and the hand, `assets/stage.js` the clock, and `assets/scene.js` a finished example.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **Two gestures only:** pour, and take away. If a tool cannot be explained with a hand, do not use it.
2. **One colour.** Amber light through brown sand. Never add colours, outlines or gradients of another kind.
3. **Big dark shapes, thin light lines.** Pour the silhouette first. Then open its eye, its smile and its folds with a finger.
4. **Light is in the middle,** and sand gathers at the edges of the glass.
5. **The hand is seen** when something important is drawn, and it goes away when the story moves.
6. **Nothing is cut.** A scene ends because the hand sweeps it, or because one shape becomes another.
7. **Round and simple.** Fingers do not make small corners. No detail is thinner than 4 units.

## Steps

1. **Write the tale in three drawings,** and decide what changes one into the next.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the drawings, the words and the signature.
3. **Start with light.** An empty glass, and a fist that throws the first sand.
4. **Every picture is drawn from nothing,** in this order: sky, far things, characters, ground or sea, words. What you `wipe` or open with a `finger` erases all that is already there.
5. **Keep in a `piece`** what does not change of shape. A character made in a piece does not erase what is behind it.
6. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
7. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts.

`references/style.md` has the numbers behind the look, a palette, times and five subjects: read it before you choose colours and speeds. `examples/trees.js` is a second, shorter scene.

## How it moves

- **Lines are born** from their start to their end, with the fingertip on them. Use `k` and `tip`.
- **Shapes arrive as a loose cloud** that becomes sharp: from `soft: 10` to `2`, while grains fall.
- **Then they live,** a little: waves go up and down, a boat rocks, somebody waves.
- **One big moment.** Something large crosses the glass, and sand jumps where it touches.
- **The sweep** takes one second, in three passes. It is the best cut that exists.

## Before rendering

- [ ] Each silhouette is clear when it is only a dark stain.
- [ ] The fingertip is on the line that it draws, never beside it.
- [ ] A dark hand is not on dark sand when it matters.
- [ ] There is clean light somewhere in every picture.
- [ ] For vertical social video: nothing important against the right edge or in the bottom fifth, except the signature.

## Do not

- Copy the pieces of known sand artists, or say that a real artist made it.
- Draw real people from a photo without asking the user if they have permission.
- Fill the glass with small things. Grain needs room.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The font is included, so it works offline. It has the letters of the western European languages.
