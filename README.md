# Generation Translator

A comedic English-to-generation translator. Type a phrase, pick a style, and get a silly rewrite.

Styles: Old English, Victorian, Boomer, Gen X, Millennial, Gen Z, Gen Alpha.

## Run

No build step. Open `index.html` in a browser, or enable GitHub Pages (Settings > Pages > deploy from branch `main`, root).

## How it works

`translator.js` holds a word/phrase dictionary plus random openers and closers for each style. Click **Re-roll** for a different opener and closer. To add a style, add an entry to `STYLES` and an `<option>` in `index.html`.

## Adding words (Urban Dictionary check)

```
node add-word.js genz "awesome" "goated"
```

The script looks the slang term up on Urban Dictionary, shows the top definition, asks for confirmation (skip with `--yes`), then saves the mapping to `custom-words.json`. The page loads that file on start. Requires Node 18+. Terms not found on Urban Dictionary are rejected.

It runs in Node because the Urban Dictionary API sends no CORS headers, so a browser page cannot call it directly. Urban Dictionary content is user-submitted and can be explicit, so read the definition before confirming.

Styles: `oldEnglish`, `victorian`, `boomer`, `genx`, `millennial`, `genz`, `genalpha`.

### Adding words from GitHub (no terminal)

Go to **Actions > Add word > Run workflow**, pick the style, and enter the English word and slang term. The workflow checks Urban Dictionary, then opens a pull request that updates `custom-words.json`. Merge it to publish the word. If the term isn't on Urban Dictionary, the run fails and nothing is added.

One-time setup: **Settings > Actions > General > Workflow permissions**, select "Read and write permissions" and tick "Allow GitHub Actions to create and approve pull requests".
