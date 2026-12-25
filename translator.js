// Rule-based comedic translator. Each style has word/phrase replacements,
// optional openers/closers, and an optional final transform.

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const STYLES = {
  oldEnglish: {
    open: ["Hark!", "Hwæt!", "Lo,", "Prithee,"],
    close: ["Forsooth.", "So mote it be.", "By my troth.", "Amen."],
    words: {
      "hello": "hail", "hi": "well met", "hey": "ho there", "friend": "good fellow",
      "friends": "companions", "you": "thou", "your": "thy", "yours": "thine",
      "are": "art", "have": "hast", "do": "dost", "does": "doth", "is": "be",
      "very": "most", "yes": "aye", "no": "nay", "my": "mine own", "the": "ye",
      "good": "goodly", "great": "most excellent", "party": "feast", "drink": "ale",
      "beer": "mead", "money": "coin", "food": "victuals", "tired": "weary",
      "mother": "dame", "father": "sire", "phone": "scrying stone", "car": "steed",
      "friend's": "fellow's", "why": "wherefore", "where": "whither", "here": "hither",
      "there": "yonder", "stop": "cease", "thanks": "gramercy", "thank you": "gramercy",
      "sorry": "pardon me", "goodbye": "fare thee well", "bye": "fare thee well",
      "i am": "I be", "i'm": "I be", "was": "wast", "what": "what manner of", "kill": "slay",
      "house": "manor", "bathroom": "privy", "idiot": "knave", "boss": "liege",
    },
  },
  victorian: {
    open: ["I dare say,", "Good heavens,", "My dear sir or madam,", "Pray, forgive me, but"],
    close: ["How utterly scandalous.", "I shall retire to my chaise longue.", "Most improper.", "Fetch the smelling salts."],
    words: {
      "hello": "good day to you", "hi": "how do you do", "hey": "I say", "friend": "dear acquaintance",
      "friends": "esteemed acquaintances", "great": "positively splendid", "good": "capital",
      "bad": "most disagreeable", "very": "exceedingly", "party": "soirée", "tired": "fatigued to the marrow",
      "awesome": "marvellous", "cool": "most agreeable", "money": "funds", "food": "supper",
      "drunk": "in one's cups", "angry": "vexed", "crazy": "positively unhinged", "phone": "telegram apparatus",
      "car": "carriage", "yes": "indubitably", "no": "I must decline", "thanks": "I am most obliged",
      "thank you": "I am most obliged", "sorry": "I beg your pardon", "wow": "good gracious",
      "bathroom": "water closet", "work": "toil", "job": "occupation", "boss": "employer",
      "kid": "young scamp", "kids": "young scamps", "dog": "faithful hound", "stupid": "rather dim",
      "love": "have a tender regard for", "hate": "abhor", "i am": "I find myself", "i'm": "I find myself",
    },
  },
  boomer: {
    open: ["Back in my day,", "Well,", "Listen here,", "Now,"],
    close: ["Nobody wants to work anymore.", "Put down the phone.", "Go get a haircut.", "Kids these days.", "We walked uphill both ways."],
    words: {
      "hello": "well hello there", "hi": "howdy", "hey": "hey there, sport", "friend": "pal",
      "friends": "buddies", "great": "swell", "awesome": "groovy", "cool": "neat", "party": "shindig",
      "phone": "telephone", "job": "career", "work": "work hard", "money": "hard-earned dollars",
      "tired": "plum tuckered out", "very": "darn", "really": "darn", "computer": "the computer thingy",
      "internet": "the information superhighway", "avocado toast": "why you can't buy a house",
      "bad": "no good", "crazy": "nuts", "kid": "youngster", "kids": "youngsters", "food": "a square meal",
      "yes": "you bet", "no": "not on your life", "thanks": "much obliged", "text": "call me",
      "email": "fax", "wow": "gosh darn", "mad": "fit to be tied",
    },
  },
  genx: {
    open: ["Whatever,", "Ugh, fine.", "Eh,", "Oh great,"],
    close: ["Not that I care.", "Wake me when it's over.", "Cowabunga, I guess.", "Don't @ me. Actually, nobody does.", "Latchkey kid out."],
    words: {
      "hello": "sup", "hi": "yeah, hey", "hey": "yeah, hey", "friend": "dude", "friends": "dudes",
      "great": "totally tubular", "awesome": "gnarly", "cool": "radical", "very": "like, totally",
      "really": "like, totally", "good": "decent, I guess", "bad": "bogus", "party": "kegger",
      "tired": "burnt out", "money": "cash", "job": "McJob", "work": "sell out", "angry": "pissed (but ironic)",
      "yes": "sure", "no": "as if", "thanks": "yeah, thanks", "music": "mixtape", "boring": "so lame",
      "stupid": "lame", "crazy": "mental", "sad": "grungy", "i am": "I'm just", "wow": "no way",
    },
  },
  millennial: {
    open: ["Okay, so,", "Honestly?", "Adulting is hard, but", "Not to be dramatic, but"],
    close: ["I'm so done. 😭", "Send help and oat milk.", "#blessed", "Anyway, my therapist says that's valid.", "Also, I'm broke."],
    words: {
      "hello": "heyyy", "hi": "heyyy", "friend": "bestie", "friends": "squad", "great": "amazing",
      "good": "on point", "awesome": "epic", "very": "literally so", "really": "literally", "tired": "dead inside",
      "party": "brunch", "drink": "latte", "coffee": "my personality", "money": "avocado toast budget",
      "job": "side hustle", "work": "hustle", "house": "rental I'll never leave", "bad": "a mood",
      "yes": "yaaas", "no": "nope, can't, anxiety", "thanks": "you're the best", "sad": "in my feels",
      "funny": "I can't even", "love": "obsessed with", "like": "kinda love", "wow": "I can't even",
      "phone": "iPhone", "sleep": "nap goals", "i am": "I'm literally", "i'm": "I'm literally",
    },
  },
  genz: {
    open: ["Bro,", "No cap,", "Bestie,", "Not gonna lie,"],
    close: ["It's giving main character.", "Slay.", "Rent free in my head.", "No cap fr fr.", "Lowkey iconic, ngl.", "Ate and left no crumbs."],
    words: {
      "hello": "yo", "hi": "yo", "hey": "yo", "friend": "bestie", "friends": "the girlies",
      "great": "bussin", "good": "fire", "awesome": "slaps", "cool": "lit", "very": "lowkey", "really": "deadass",
      "bad": "mid", "tired": "cooked", "party": "function", "money": "bag", "food": "grub", "job": "the grind",
      "yes": "bet", "no": "nah", "thanks": "ty fr", "thank you": "ty fr", "true": "facts", "truth": "no cap",
      "lying": "capping", "lie": "cap", "embarrassing": "cringe", "weird": "sus", "suspicious": "sus",
      "angry": "pressed", "crazy": "unhinged", "love": "am obsessed with", "stylish": "drippy",
      "i am": "I'm lowkey", "i'm": "I'm lowkey", "wow": "bro what", "boring": "mid", "dead": "deceased",
    },
  },
  genalpha: {
    open: ["Skibidi,", "Bruh,", "Yo chat,", "Sigma alert:"],
    close: ["That's so Ohio.", "Rizz level: infinite.", "Gyatt.", "Fanum tax applied.", "Mewing rn.", "Skibidi toilet fr."],
    words: {
      "hello": "yo chat", "hi": "yo chat", "friend": "sigma", "friends": "the chat", "great": "W",
      "good": "W rizz", "awesome": "goated", "cool": "sigma", "bad": "L", "very": "mad", "really": "hella",
      "tired": "brainrotted", "party": "lobby", "food": "Fanum tax", "money": "V-Bucks", "weird": "so Ohio",
      "strange": "so Ohio", "boring": "NPC behavior", "stupid": "NPC", "person": "NPC", "boss": "final boss",
      "yes": "fr fr", "no": "nuh uh", "thanks": "ty king", "attractive": "high rizz", "charm": "rizz",
      "phone": "iPad", "school": "the grind lobby", "teacher": "final boss", "i am": "I'm giving", "wow": "no way gyatt",
      "game": "Roblox", "dance": "do the griddy", "mother": "mom (she's cooking)",
    },
  },
};

// Merge user-added words ({ style: { english: slang } }) from custom-words.json.
function addCustomWords(custom) {
  for (const [style, words] of Object.entries(custom || {})) {
    if (!STYLES[style]) continue;
    for (const [en, slang] of Object.entries(words)) {
      if (typeof slang === "string") STYLES[style].words[en.toLowerCase()] = slang;
    }
  }
}

function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

function matchCase(src, out) {
  if (src.length > 1 && src === src.toUpperCase()) return out.toUpperCase();
  if (src[0] === src[0].toUpperCase() && src[0] !== src[0].toLowerCase()) {
    return out[0].toUpperCase() + out.slice(1);
  }
  return out;
}

function translate(text, styleKey) {
  const style = STYLES[styleKey];
  if (!style) return text;

  // Single pass, longest phrases first, so replaced output is never re-translated.
  const keys = Object.keys(style.words).sort((a, b) => b.length - a.length);
  const re = new RegExp("(?<![\\w'])(" + keys.map(escapeRe).join("|") + ")(?![\\w'])", "gi");
  let body = text.replace(re, (m) => matchCase(m, style.words[m.toLowerCase()]));

  // Tidy: collapse doubled words ("literally literally") and fix a/an.
  body = body.replace(/\b([\w']+)\s+\1\b/gi, "$1");
  body = body.replace(/\b(a|A)\s+(?=[aeiouAEIOU])/g, "$1n ");
  if (styleKey === "genz" || styleKey === "genalpha") {
    body = body.replace(/[.!]+$/, "").toLowerCase();
  }
  if (styleKey === "millennial") body = body.replace(/\.$/, "!");

  const open = pick(style.open);
  const close = pick(style.close);
  const first = body.charAt(0).toLowerCase() + body.slice(1);
  const needsStop = /[.!?…]$/.test(body) ? "" : ".";
  return `${open} ${first}${needsStop} ${close}`;
}

if (typeof module !== "undefined") module.exports = { translate, STYLES, addCustomWords };
