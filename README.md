# Sand Animation

**A sand art animation skill for AI agents.** A glass, an amber lamp below, and a hand that pours, draws and sweeps. The skill knows how much sand there is at each point of the glass: a finger moves it to the sides, and light comes through. All in code: no image generator and no footage.

<p align="center"><img src="media/demo.webp" width="300" alt="A hand throws sand on a lit glass and draws a moon and waves. A whale jumps over a robot in a boat, lifts it to the moon, and the hand sweeps everything away"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. A fist throws sand on an empty glass. A finger opens the moon, and then the waves. A handful becomes a robot in its boat, and the finger gives it a face. In the second row a whale jumps over the boat, comes back from below and lifts it to the moon. The hand sweeps the whole glass in three passes, and writes the signature on new sand.

## Install

```bash
npx skills add costacx/sand-animation
```

Or copy `skills/sand-animation/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the sand-animation skill. Vertical 6-second invitation: two trees grow and lean towards each other, a finger draws a heart between them, and writes "Ana & Leo" and "12 June".

> Use the sand-animation skill. The story of our bakery in three drawings that become each other: a field of wheat, a grandmother's hands with dough, and our shop. End with our name. 15 seconds, 1080x1920.

More prompts, and a step-by-step guide, in the [mini manual](skills/sand-animation/MANUAL.md).

## What it does

- **Real amounts of sand:** thin veils, thick black, and every tone between them.
- **A finger that opens light,** with a ridge of sand at both sides.
- **Grains** that fall from a fist, and jump when something hits them.
- **A hand against the light** that points, pours and sweeps, always on its line.
- **Drawings that are born** from start to end, and handwriting too.
- **The sweep,** with its scratches, to go to the next scene.
- **A lamp** that you can move, soften or make white.
- **MP4 export** in any size, with sand, strings and the song of a whale.

## Frames

| | | |
|---|---|---|
| ![A whale jumps over the robot and its boat](media/frame-1.jpg) | ![The open hand sweeps the glass](media/frame-2.jpg) | ![The signature, written with a finger](media/frame-3.jpg) |

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/sand-animation/scripts/requirements.txt
python3 skills/sand-animation/scripts/capture.py skills/sand-animation/assets sheet   # contact sheet
python3 skills/sand-animation/scripts/capture.py skills/sand-animation/assets video   # 1080x1920 MP4
```

To play it live, without sound, run `python3 -m http.server -d skills/sand-animation/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [linocut](https://github.com/costacx/linocut) | white cuts carved into black ink |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |
| [cardboard](https://github.com/costacx/cardboard) | boxes, tape and corrugated edges in 3D |
| [wooden-puppets](https://github.com/costacx/wooden-puppets) | carved blocks, chipped paint and twisted cord |
| [embroidery](https://github.com/costacx/embroidery) | satin stitch, frayed patches and a needle that sews |
| [cutout](https://github.com/costacx/cutout) | magazine cuttings, halftone dots and ransom-note letters |
| [origami](https://github.com/costacx/origami) | sheets that really fold, cranes and pleated forests |
| [surrealism](https://github.com/costacx/surrealism) | melting shapes, impossible objects and old varnish |
| [post-impressionism](https://github.com/costacx/post-impressionism) | thick strokes that follow a current, painted live |
| [pop-art](https://github.com/costacx/pop-art) | thick ink, dot screens and a big "POW!" |
| [bauhaus](https://github.com/costacx/bauhaus) | circles, squares and triangles that build a poster |
| [ukiyo-e](https://github.com/costacx/ukiyo-e) | a Japanese print, made colour by colour, that comes alive |
| [rubber-hose](https://github.com/costacx/rubber-hose) | a 1930s cartoon, with its worn film and its own band |
| [watercolor](https://github.com/costacx/watercolor) | a storybook page that takes colour where drops fall |
| [charcoal](https://github.com/costacx/charcoal) | a raw drawing that remembers every former pose |
| [shadow-puppetry](https://github.com/costacx/shadow-puppetry) | leather lace, a trembling flame and soft shadows |
| [german-expressionism](https://github.com/costacx/german-expressionism) | crooked painted streets and a shadow with its own will |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com).

MIT licensed. See [NOTICE](NOTICE.md) for the font and the CostaCX brand.
