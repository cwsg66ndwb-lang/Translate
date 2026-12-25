# Generation Translator

A comedic English-to-generation translator. Type a phrase, pick a style, and get a silly rewrite.

Styles: Old English, Victorian, Boomer, Gen X, Millennial, Gen Z, Gen Alpha.

## Run

No build step. Open `index.html` in a browser, or enable GitHub Pages (Settings > Pages > deploy from branch `main`, root).

## How it works

`translator.js` holds a word/phrase dictionary plus random openers and closers for each style. Click **Re-roll** for a different opener and closer. To add a style, add an entry to `STYLES` and an `<option>` in `index.html`.
