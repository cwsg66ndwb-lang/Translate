#!/usr/bin/env node
// Add a word to the translator library after checking it exists on Urban Dictionary.
// Usage: node add-word.js <style> "<english word or phrase>" "<slang term>" [--yes]
// Runs in Node because the Urban Dictionary API does not send CORS headers,
// so a browser page on GitHub Pages cannot call it directly.

const fs = require("fs");
const path = require("path");
const readline = require("readline");
const { STYLES } = require("./translator.js");

const FILE = path.join(__dirname, "custom-words.json");

async function lookup(term) {
  const res = await fetch("https://api.urbandictionary.com/v0/define?term=" + encodeURIComponent(term));
  if (!res.ok) throw new Error("Urban Dictionary returned HTTP " + res.status);
  const { list } = await res.json();
  const exact = list.filter((d) => d.word.toLowerCase() === term.toLowerCase());
  // Highest thumbs-up first.
  return exact.sort((a, b) => b.thumbs_up - a.thumbs_up);
}

const clean = (s) => s.replace(/[\[\]]/g, "").replace(/\s+/g, " ").trim();

function ask(q) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((r) => rl.question(q, (a) => { rl.close(); r(a); }));
}

async function main() {
  const args = process.argv.slice(2);
  const yes = args.includes("--yes");
  const [style, english, slang] = args.filter((a) => a !== "--yes");
  if (!style || !english || !slang) {
    console.error('Usage: node add-word.js <style> "<english>" "<slang>" [--yes]\nStyles: ' + Object.keys(STYLES).join(", "));
    process.exit(1);
  }
  if (!STYLES[style]) { console.error("Unknown style: " + style); process.exit(1); }

  const defs = await lookup(slang);
  if (!defs.length) {
    console.error(`"${slang}" was not found on Urban Dictionary. Not added.`);
    process.exit(2);
  }
  const top = defs[0];
  console.log(`Found "${top.word}" on Urban Dictionary (${defs.length} definition${defs.length > 1 ? "s" : ""}). Top definition:`);
  console.log("  " + clean(top.definition).slice(0, 300));
  console.log("  Source: " + top.permalink);
  console.log("Note: Urban Dictionary content is user-submitted and can be explicit. Check it fits your style.");

  if (!yes && !/^y/i.test(await ask(`Add "${english}" -> "${slang}" to ${style}? [y/N] `))) {
    console.log("Cancelled.");
    return;
  }

  const data = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : {};
  (data[style] ||= {})[english.toLowerCase()] = slang;
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2) + "\n");
  console.log(`Added to ${FILE}`);
}

main().catch((e) => { console.error(e.message); process.exit(1); });
