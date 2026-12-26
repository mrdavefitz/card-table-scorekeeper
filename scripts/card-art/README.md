# How the card pictures are made

Each special card in "Look up a card" shows a small lit 3D scene in a printed gold frame. Dave approved this look for the
scorekeeper on Dec 26, 2026 (House Rules keeps its own cards). All of it is our own drawing, never a publisher's art.

A picture's file is `card-art/<icon>_<color>_<face>.webp`, 400 by 560. The icon, color and face come from the card's `art`
entry in `GAME_CARD_LOOKUP` (index.html). Marks that can't be in a file name are written as their code, so `+2` is `2b-2`.

## Adding a card

1. Give the card its `art` entry in index.html, then run `node scripts/card-art-check.mjs`. It names every missing picture.
2. Set up once: Python 3.13 with `pip install bpy fonttools brotli pillow`, then in this folder run `python font.py`.
3. Write the missing ones to a text file, one per line, as `icon|color|face` (for example `burst|red|K`).
4. Run `python art.py list.txt 4 400x560x40 out` (list, processor threads, width x height x quality, output folder).
   A picture takes one to three minutes. Try `200x280x10` first for a quick look, and `python sheet.py out sheet 10 40` to see them side by side.
5. Save each PNG as a WebP at quality 84 into `card-art/`, and run the check again.

A new icon needs a function of the same name in `art.py`. If you redraw a picture that is already live, raise
`CARD_ART_CACHE_NAME` in `sw.js`, or phones keep the old one.

`kit.py` holds the materials, shapes, lights and camera. `scenes.py` holds the first eight sample scenes; Freeze and ×2 are still used.
`card.html` and `bake.cjs` draw the frames (`frame-` for the opened card, `edge-` for the row), one per color.
