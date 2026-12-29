// Headless test runner: runs the app's inline script with DOM/Three stubs
// and executes the built-in ?test=1 suite. Usage: node tests/headless.mjs
import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const code = scripts[scripts.length - 1];

/* ---- THREE stub ---- */
class Fake {
  constructor(...a) {
    this.args = a; this.children = []; this.userData = {};
    this.position = { x: 0, y: 0, z: 0, set(x, y, z) { this.x = x; this.y = y; this.z = z; } };
    this.rotation = { x: 0, y: 0, z: 0 };
    this.scale = { x: 1, y: 1, z: 1, set(x, y, z) { this.x = x; this.y = y; this.z = z; }, setScalar(s) { this.x = this.y = this.z = s; } };
    this.material = Array.isArray(a[1]) ? a[1] : (a[1] || {});
    this.geometry = a[0] && a[0].isGeo ? a[0] : { translate() {} };
    this.shadow = { mapSize: { set() {} }, camera: {} };
    this.shadowMap = {}; this.outputEncoding = 0; this.toneMapping = 0;
    this.aspect = 1; this.map = null; this.needsUpdate = false; this.opacity = 1;
    this.repeat = { set() {} }; this.wrapS = 0; this.wrapT = 0; this.encoding = 0; this.anisotropy = 1;
    this.visible = true;
    return new Proxy(this, {
      get: (o, k) => k in o ? o[k] : (typeof k === "string" ? () => {} : undefined),
      set: (o, k, v) => (o[k] = v, true),
    });
  }
  add(...c) { this.children.push(...c); }
  setSize() {} render() {} setFromCamera() {}
  intersectObjects() { return []; }
  getHex() { return 0x14532d; }
}
const THREE = new Proxy({}, {
  get(_, k) {
    if (typeof k !== "string") return undefined;
    if (/^[A-Z]/.test(k)) return class extends Fake { constructor(...a) { super(...a); this.isGeo = /Geometry/.test(k); } };
    return 1; // constants: sRGBEncoding, RepeatWrapping, ...
  }
});

/* ---- DOM stub ---- */
function ctx2d() {
  return new Proxy({}, { get: (o, k) => k in o ? o[k] : () => {}, set: (o, k, v) => (o[k] = v, true) });
}
function makeEl(tag = "div") {
  const el = {
    tag, children: [], style: {}, dataset: {}, value: "", textContent: "",
    innerHTML: "", width: 300, height: 150, scrollTop: 0, scrollHeight: 0, isConnected: true,
    classList: { _s: new Set(), add(c) { this._s.add(c); }, remove(c) { this._s.delete(c); },
      toggle(c, f) { f ? this._s.add(c) : this._s.delete(c); }, contains(c) { return this._s.has(c); } },
    addEventListener() {}, appendChild(c) { this.children.push(c); return c; },
    querySelector() { return makeEl("span"); }, querySelectorAll() { return []; },
    getContext: () => ctx2d(), toDataURL: () => "data:image/png;base64,",
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100 }),
    setPointerCapture() {}, focus() {}, click() {},
  };
  return el;
}
const els = {};
const documentStub = {
  title: "", documentElement: { lang: "en" }, body: makeEl("body"),
  getElementById: id => els[id] || (els[id] = makeEl(id === "c" || id === "qrCv" || id === "mapCv" ? "canvas" : "div")),
  createElement: tag => makeEl(tag),
  querySelectorAll: () => [],
};
const storage = {};
const sandbox = {
  console, TextEncoder, TextDecoder, setTimeout, clearTimeout, setInterval, clearInterval,
  URLSearchParams, THREE,
  document: documentStub,
  localStorage: { getItem: k => storage[k] ?? null, setItem: (k, v) => storage[k] = v },
  location: { search: "?test=1", hash: "", origin: "http://localhost", pathname: "/index.html" },
  navigator: {}, innerWidth: 1280, innerHeight: 800,
  addEventListener() {}, requestAnimationFrame() {},
  prompt() {}, alert() {},
};
sandbox.window = sandbox; sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(code, sandbox, { filename: "index-inline.js" });

const pre = documentStub.body.children.find(c => c.id === "testResults");
console.log(documentStub.title);
console.log(pre ? pre.textContent : "NO TEST OUTPUT");
process.exit(pre && !/^FAIL/m.test(pre.textContent) ? 0 : 1);
