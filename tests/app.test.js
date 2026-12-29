const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const vm = require("vm");
const path = require("path");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const code = html.split("<script>")[1].split("</script>")[0];

// Minimal fake DOM so the page script can run in Node
const fake = () => new Proxy(function () {}, {
  get: (t, k) => k === "length" ? 0 : k === Symbol.toPrimitive ? () => "" :
    ["style", "dataset"].includes(k) ? {} :
    k === "classList" ? { add() {}, remove() {}, toggle() {} } :
    ["children", "files"].includes(k) ? [] : k === "then" ? undefined : fake(),
  apply: () => fake(),
  set: () => true,
});
const ctx = vm.createContext({ document: fake(), navigator: {}, location: { protocol: "http:" }, console, setTimeout });
const app = vm.runInContext(code + "\n;({T,DOCS,SV,SVN,FAQ,CL,INS,G,GN,PR,span,HRS,SY})", ctx);

test("all four languages are present with the same keys", () => {
  const langs = ["fr", "ar", "en", "zh"];
  langs.forEach((l) => assert.ok(app.T[l], "missing language " + l));
  const base = Object.keys(app.T.en).sort();
  ["ar", "zh"].forEach((l) => assert.strictEqual(Object.keys(app.T[l]).sort().join(), base.join(), l + " keys differ from en"));
  base.forEach((k) => assert.ok(k in app.T.fr, "fr is missing " + k));
});

test("message builders are functions in every language", () => {
  ["fr", "ar", "en", "zh"].forEach((l) =>
    ["n", "cf", "wm", "rmm", "asR"].forEach((k) => assert.strictEqual(typeof app.T[l][k], "function", l + "." + k)));
});

test("4 dentists with names, specialties and bios in 4 languages", () => {
  assert.strictEqual(app.DOCS.length, 4);
  app.DOCS.forEach((d) => {
    assert.strictEqual(d.n.length, 4);
    assert.strictEqual(d.s.length, 4);
    assert.strictEqual(app.PR[d.id].b.length, 4);
  });
});

test("care types, FAQ, checklist and insurance are fully translated", () => {
  assert.strictEqual(app.SV.length, app.SVN.length);
  app.SVN.forEach((n) => assert.strictEqual(n.length, 4));
  app.FAQ.forEach((f) => assert.strictEqual(f.length, 8));
  app.CL.forEach((c) => assert.strictEqual(c.length, 4));
  app.INS.forEach((i) => assert.strictEqual(i.length, 4));
  app.SY.forEach((y) => assert.strictEqual(y[0].length, 4));
});

test("slot spans: lunch break and closing time are respected", () => {
  assert.strictEqual(JSON.stringify(app.span("09:00", 2)), '["09:00","09:30"]');
  assert.strictEqual(app.span("12:00", 2), null);
  assert.strictEqual(app.span("17:30", 2), null);
  assert.strictEqual(app.span("14:00", 1).length, 1);
  assert.strictEqual(app.span("13:00", 1), null);
});

test("page has SEO, PWA, accessibility and consent elements", () => {
  ["og:image", 'name="description"', 'rel="manifest"', 'class="skip"', 'id="cs"', 'lang="fr"'].forEach((s) =>
    assert.ok(html.includes(s), "missing " + s));
});
