// Run after adding or changing a game in games.json:   node tools/build-portal.js
// 1. Writes every game card into index.html as a plain link (between <!--cards:start--> and <!--cards:end-->),
//    so search engines can find all games even without running JavaScript.
// 2. Updates the game count in index.html's description and share tags (between <!--seo:start--> and <!--seo:end-->).
//    Also updates the game count in about.html.
// 3. Writes sitemap.xml.
// 4. Adds a <meta name="description"> to any game page that has none (taken from games.json). Nothing else in a game file changes.
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, ".."), SITE = "https://play.analaska.com/", NAME = "AnAlaska Play";
const PAGES = ["about.html", "privacy.html", "terms.html", "contact.html"];

const games = JSON.parse(fs.readFileSync(path.join(ROOT, "games.json"), "utf8"));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const between = (text, name, body) => {
  const a = `<!--${name}:start-->`, b = `<!--${name}:end-->`, i = text.indexOf(a), j = text.indexOf(b);
  if (i < 0 || j < i) throw new Error(`index.html is missing ${a} … ${b}`);
  return text.slice(0, i + a.length) + body + text.slice(j);
};

// ---- 1 + 2: index.html ----
const indexFile = path.join(ROOT, "index.html");
let html = fs.readFileSync(indexFile, "utf8");
const n = games.length;
const desc = `${n} free games for kids and families in English and Hindi: racing, cricket, puzzles, board games, Indian festivals and more. No download, no sign-up – play in your browser.`;
const seo = `
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="icon" href="favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="manifest" href="manifest.json">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${NAME}">
<meta property="og:title" content="${NAME} – ${n} free games for the whole family">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}">
<meta property="og:image" content="${SITE}og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${NAME}: a collage of colourful game pictures">
<meta property="og:locale" content="en_IN">
<meta property="og:locale:alternate" content="hi_IN">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${NAME} – ${n} free games for the whole family">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${SITE}og-image.png">
`;
const cards = "\n" + games.map((g) => {
  const s = encodeURIComponent(g.slug), t = esc(g.title), c = esc(g.category);
  return `<a class="tile card" href="games/${s}/" data-slug="${esc(g.slug)}" aria-label="Play: ${t}, ${c}"><span class="pic"><img src="games/${s}/thumb.png" alt="" loading="lazy" width="512" height="512"></span><span class="info"><span><b class="t">${t}</b><small>${c}</small></span></span></a>`;
}).join("\n") + "\n";
html = between(between(html, "seo", seo), "cards", cards);
fs.writeFileSync(indexFile, html);

// the game count written in the other pages (<!--count-->98<!--/count-->)
for (const p of PAGES) {
  const f = path.join(ROOT, p); if (!fs.existsSync(f)) continue;
  const t = fs.readFileSync(f, "utf8"), u = t.replace(/<!--count-->\d+<!--\/count-->/g, `<!--count-->${n}<!--/count-->`);
  if (u !== t) fs.writeFileSync(f, u);
}

// ---- 3: sitemap.xml ----
const urls = ["", ...PAGES.filter((p) => fs.existsSync(path.join(ROOT, p))).map((p) => p.replace(/\.html$/, "")),   // Cloudflare serves /about.html at /about
  ...games.map((g) => `games/${encodeURIComponent(g.slug)}/`)];
fs.writeFileSync(path.join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n") + `\n</urlset>\n`);

// ---- 4: game descriptions ----
let added = 0;
for (const g of games) {
  const f = path.join(ROOT, "games", g.slug, "index.html");
  if (!fs.existsSync(f)) { console.log("missing game file:", g.slug); continue; }
  const page = fs.readFileSync(f, "utf8");
  if (/<meta\s+name="description"/i.test(page)) continue;
  const at = page.indexOf("</title>");
  if (at < 0) { console.log("no <title> in", g.slug); continue; }
  const end = page.indexOf("\n", at), line = `<meta name="description" content="${esc(g.desc + " Free to play on " + NAME + ".")}">`;
  fs.writeFileSync(f, page.slice(0, end + 1) + line + "\n" + page.slice(end + 1));
  added++;
}
console.log(`${n} cards in index.html, ${urls.length} URLs in sitemap.xml, descriptions added to ${added} game pages`);
