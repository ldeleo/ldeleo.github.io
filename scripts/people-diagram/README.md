Generator for the landing diagram ("One system, anchored by criteria").

    npm i --no-save roughjs opentype.js
    node scripts/people-diagram/build-diagram.mjs <outdir>

Writes people-wide.svg and people-stack.svg (hand-drawn rough.js paths, Caveat
glyph outlines, no runtime font or JS). Paste them into src/lib/people-diagram-svg.mjs
(or regenerate that module with the same two strings). Font: Caveat (OFL) via the path in FONT.
