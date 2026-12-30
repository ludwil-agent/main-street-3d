// Generates a plain, fast, printable HTML page for every demo shop
// (shops/<id>.html) plus shops/index.html and sitemap.xml, from the
// SAME shop data used by the 3D street in index.html, so the pages
// never diverge from the game. Run: node tools/build-shop-pages.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const html = readFileSync(new URL("index.html", root), "utf8");

// Extract the shop-data chunk (function P ... deepen() IIFE) and run
// only that, so we reuse the exact catalog the 3D street shows.
const start = html.indexOf("function P(");
const end = html.indexOf("const ALL_ITEMS=");
if (start < 0 || end < 0) throw new Error("shop data chunk not found in index.html");
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(html.slice(start, end) + "\nthis.SHOPS = SHOPS;", sandbox);
const SHOPS = sandbox.SHOPS;
if (!Array.isArray(SHOPS) || SHOPS.length !== 8) throw new Error("expected 8 shops");

const SITE = "https://ludwil-agent.github.io/main-street-3d/";
const esc = s => String(s).replace(/[&<>"']/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = n => "$" + n.toFixed(2);

const CSS = `*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:#f7e8d0;color:#2b2118;line-height:1.5}
main{max-width:720px;margin:0 auto;padding:20px 16px 48px}
h1{color:#1d4d3a;margin:6px 0 2px;font-size:30px}h2{color:#1d4d3a;margin:26px 0 6px;font-size:20px}
.tag{display:inline-block;background:#e8a33d;color:#3a2405;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:700;vertical-align:middle}
.sub{color:#7a5c38;margin:2px 0 14px}.card{background:#fffaf0;border:1px solid #e5d3ae;border-radius:14px;padding:14px 16px;margin:14px 0}
.big{display:block;text-align:center;background:#1d4d3a;color:#fff;text-decoration:none;font-weight:800;font-size:19px;border-radius:14px;padding:16px;margin:18px 0}
.big small{display:block;font-weight:600;font-size:13px;opacity:.85}
ul{list-style:none;margin:0;padding:0}li{display:flex;justify-content:space-between;gap:12px;padding:6px 2px;border-bottom:1px solid #efdfc6}
.price{font-weight:700;white-space:nowrap}.tools{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}
button,.tool{font:inherit;font-weight:700;border:1.5px solid #1d4d3a;background:#fff8ec;color:#1d4d3a;border-radius:10px;padding:9px 14px;cursor:pointer;text-decoration:none}
.url{word-break:break-all;background:#fff;border:1px dashed #c9a227;border-radius:10px;padding:10px 12px;font-size:14px}
footer{color:#8a6a45;font-size:13px;margin-top:30px}
@media print{.tools,.big{display:none}body{background:#fff}}`;

const T = {
  en: { demo: "DEMO SHOP", hours: "Hours", address: "Address", menu: "Menu & prices (demo)",
        enter: "🚶 Enter this shop on the 3D street", enterSub: "Walk Main Street 3D and step inside",
        share: "Print or share this page — it opens fast on any old phone, and search engines and AI assistants can read it.",
        copy: "🔗 Copy link", print: "🖨️ Print", all: "← All shops on the street",
        note: "Demo shop with demo prices on a stylized Bleecker Street — no real business, no real charge. Main Street 3D is a small open-source project by Wilson de Jesus (Ludwil Unity): walk your Main Street, order from your neighbors." },
  pt: { demo: "LOJA DEMO", hours: "Horários", address: "Endereço", menu: "Cardápio e preços (demo)",
        enter: "🚶 Entrar nesta loja na rua 3D", enterSub: "Ande pela Main Street 3D e entre na loja",
        share: "Imprima ou compartilhe esta página — ela abre rápido em qualquer celular velho, e buscadores e assistentes de IA conseguem lê-la.",
        copy: "🔗 Copiar link", print: "🖨️ Imprimir", all: "← Todas as lojas da rua",
        note: "Loja demo com preços demo numa Bleecker Street estilizada — nenhum negócio real, nenhuma cobrança real. Main Street 3D é um projeto pequeno e aberto de Wilson de Jesus (Ludwil Unity): ande pela sua rua principal, peça dos seus vizinhos." },
};

function shopPage(s) {
  const url = SITE + "shops/" + s.id + ".html";
  const items = s.aisles.flatMap(a => a.items);
  const desc = `${s.name} (${s.cat}) — demo shop on Main Street 3D, ${s.addr}. Hours: ${s.hours}. ${items.length} demo items with prices, plain text page that opens fast on any phone.`;
  const ld = {
    "@context": "https://schema.org", "@type": "Store", name: s.name + " (demo)",
    description: desc, url, address: s.addr, openingHours: s.hours,
    isPartOf: { "@type": "WebSite", name: "Main Street 3D", url: SITE },
  };
  const menu = s.aisles.map(a =>
    `<h2>📋 ${esc(a.name)} (${a.items.length})</h2><ul>` +
    a.items.map(it => `<li><span>${esc(it.emo)} ${esc(it.name)}</span><span class="price">${money(it.price)}</span></li>`).join("") +
    `</ul>`).join("\n");
  const block = lang => {
    const t = T[lang];
    return `<section lang="${lang === "pt" ? "pt-BR" : "en"}" data-lang="${lang}"${lang === "pt" ? " hidden" : ""}>
<p class="sub">${esc(s.cat)} · 📣 ${esc(s.alert)} · 🏷️ ${esc(s.offer)}</p>
<div class="card"><p><strong>${t.address}:</strong> ${esc(s.addr)}<br><strong>${t.hours}:</strong> ${esc(s.hours)}</p></div>
<a class="big" href="../index.html#shop=${s.id}">${t.enter}<small>${t.enterSub}</small></a>
<p>${t.share}</p><p class="url">${url}</p>
<div class="tools"><button type="button" onclick="navigator.clipboard&&navigator.clipboard.writeText('${url}');this.textContent='✓'">${t.copy}</button>
<button type="button" onclick="window.print()">${t.print}</button>
<a class="tool" href="index.html">${t.all}</a></div>
<h2>${t.menu}</h2>
${menu}
<footer>${t.note}</footer></section>`;
  };
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(s.name)} (demo) — Main Street 3D</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(s.name)} (demo) — Main Street 3D">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<link rel="icon" href="../icon.svg" type="image/svg+xml">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>${CSS}</style>
</head>
<body>
<main>
<div class="tools" role="group" aria-label="Language / Idioma">
<button type="button" onclick="setLang('en')">🇺🇸 English</button>
<button type="button" onclick="setLang('pt')">🇧🇷 Português</button>
</div>
<h1>${esc(s.name)} <span class="tag">DEMO</span></h1>
${block("en")}
${block("pt")}
</main>
<script>
function setLang(l){document.querySelectorAll("[data-lang]").forEach(function(el){el.hidden=el.dataset.lang!==l;});
document.documentElement.lang=l==="pt"?"pt-BR":"en";try{localStorage.setItem("ms3d-lang",l);}catch(e){}}
try{if(localStorage.getItem("ms3d-lang")==="pt")setLang("pt");}catch(e){}
</script>
</body>
</html>
`;
}

function indexPage() {
  const rows = SHOPS.map(s => {
    const n = s.aisles.flatMap(a => a.items).length;
    return `<li><span><a href="${s.id}.html"><strong>${esc(s.name)}</strong></a> <span class="tag">DEMO</span><br>
<span class="sub">${esc(s.cat)} · ${esc(s.addr)}<br>${esc(s.hours)} · ${n} demo items</span></span>
<span class="price"><a href="../index.html#shop=${s.id}">3D →</a></span></li>`;
  }).join("\n");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>All shops (demo) — Main Street 3D</title>
<meta name="description" content="Plain text pages for every demo shop on Main Street 3D, Bleecker Street, Greenwich Village, New York: address, hours, menu and demo prices, fast on any phone.">
<link rel="canonical" href="${SITE}shops/index.html">
<link rel="icon" href="../icon.svg" type="image/svg+xml">
<style>${CSS}</style>
</head>
<body>
<main>
<h1>Main Street 3D — all shops <span class="tag">DEMO</span></h1>
<p class="sub">Bleecker Street, Greenwich Village, New York · plain pages, fast on any old phone, readable by search engines and AI assistants.</p>
<a class="big" href="../index.html">🚶 Walk the 3D street<small>Main Street 3D — order from your neighbors</small></a>
<ul>
${rows}
</ul>
<footer>Demo shops with demo prices — no real business, no real charge. A small open-source project by Wilson de Jesus (Ludwil Unity).</footer>
</main>
</body>
</html>
`;
}

mkdirSync(new URL("shops/", root), { recursive: true });
for (const s of SHOPS) {
  writeFileSync(new URL(`shops/${s.id}.html`, root), shopPage(s));
  console.log("shops/" + s.id + ".html", s.aisles.flatMap(a => a.items).length, "items");
}
writeFileSync(new URL("shops/index.html", root), indexPage());
const urls = [SITE, SITE + "shops/index.html", ...SHOPS.map(s => SITE + "shops/" + s.id + ".html")];
writeFileSync(new URL("sitemap.xml", root),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map(u => `  <url><loc>${u}</loc></url>`).join("\n") + `\n</urlset>\n`);
console.log("shops/index.html + sitemap.xml (" + urls.length + " urls)");
