// Tests for the plain shop pages (shops/<id>.html).
// Usage: node tests/shop-pages.mjs  (run tools/build-shop-pages.mjs first)
import { readFileSync, existsSync, statSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const index = readFileSync(new URL("index.html", root), "utf8");
const start = index.indexOf("function P("), end = index.indexOf("const ALL_ITEMS=");
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(index.slice(start, end) + "\nthis.SHOPS = SHOPS;", sandbox);
const SHOPS = sandbox.SHOPS;

let pass = 0, fail = 0;
const ok = (name, cond) => { cond ? pass++ : fail++; console.log((cond ? "ok   " : "FAIL ") + name); };

ok("8 demo shops in data", SHOPS.length === 8);
ok("every shop has address and hours", SHOPS.every(s => s.addr && s.hours));

for (const s of SHOPS) {
  const file = new URL(`shops/${s.id}.html`, root);
  ok(`${s.id}: page exists`, existsSync(file));
  if (!existsSync(file)) continue;
  const page = readFileSync(file, "utf8");
  const items = s.aisles.flatMap(a => a.items);
  ok(`${s.id}: light for old phones (<150KB)`, statSync(file).size < 150 * 1024);
  ok(`${s.id}: name, address, hours in plain text`,
    page.includes(s.name) && page.includes(s.addr) && page.includes(s.hours));
  ok(`${s.id}: marked demo, no real partnership claim`,
    page.includes("DEMO") && /no real business/i.test(page));
  ok(`${s.id}: meta description + canonical + JSON-LD`,
    page.includes('name="description"') &&
    page.includes(`rel="canonical" href="https://ludwil-agent.github.io/main-street-3d/shops/${s.id}.html"`) &&
    page.includes("application/ld+json"));
  const ld = page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  let ldOk = false;
  try { const j = JSON.parse(ld[1]); ldOk = j.name.includes(s.name) && j.address === s.addr; } catch {}
  ok(`${s.id}: JSON-LD parses with name/address`, ldOk);
  ok(`${s.id}: every item name+price in text (same data as 3D)`,
    items.every(it => page.includes(it.name) && page.includes("$" + it.price.toFixed(2))));
  ok(`${s.id}: big button enters 3D in front of this shop`,
    page.includes(`href="../index.html#shop=${s.id}"`));
  ok(`${s.id}: EN default + PT block present`,
    page.includes('data-lang="en"') && page.includes('data-lang="pt"') && page.includes("Entrar nesta loja"));
  ok(`${s.id}: no external scripts/styles (fast, offline-friendly)`,
    !/<script[^>]+src=/.test(page) && !/<link[^>]+stylesheet/.test(page));
  ok(`${s.id}: index links to this plain page`, index.includes("shops/${") && index.includes("plainPage"));
}

const listFile = new URL("shops/index.html", root);
ok("shops/index.html exists and links every shop",
  existsSync(listFile) && SHOPS.every(s => readFileSync(listFile, "utf8").includes(`href="${s.id}.html"`)));
const sm = readFileSync(new URL("sitemap.xml", root), "utf8");
ok("sitemap lists street + all shop pages",
  SHOPS.every(s => sm.includes(`shops/${s.id}.html`)) && sm.includes("shops/index.html"));
ok("3D street untouched: enterShop + deep link still present",
  index.includes("function enterShop") && index.includes("#shop=") || index.includes("shop=([\\w-]+)"));

console.log(`\n${pass}/${pass + fail} shop-page tests passed`);
process.exit(fail ? 1 : 0);
