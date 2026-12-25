const $ = (id) => document.getElementById(id);

// Load words added with add-word.js. Fails quietly (e.g. when opened from file://).
fetch("custom-words.json")
  .then((r) => (r.ok ? r.json() : {}))
  .then(addCustomWords)
  .catch(() => {});

function run() {
  const text = $("input").value.trim();
  $("output").textContent = text
    ? translate(text, $("style").value)
    : "Type a phrase first.";
}

$("go").addEventListener("click", run);
$("reroll").addEventListener("click", run);
$("style").addEventListener("change", () => { if ($("input").value.trim()) run(); });
$("input").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) run();
});
$("copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText($("output").textContent);
    $("copy").textContent = "Copied!";
    setTimeout(() => ($("copy").textContent = "Copy"), 1200);
  } catch (_) { /* clipboard unavailable */ }
});
