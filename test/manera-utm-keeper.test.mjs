/* Section 1 of src/manera-head.js: the ad label (utm_*) survives a walk
 * through the site and a later visit, so Tilda can put it into the order.
 *
 * The block runs in node:vm against a fake browser: one cookie jar shared by
 * all tabs, one sessionStorage per tab, a location and history that record
 * replaceState. No dependencies: `npm test`.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(
  new URL("../src/manera-head.js", import.meta.url),
  "utf8",
);
const lines = source.split("\n");
const start = lines.findIndex((l) => l.startsWith("(function keepAdUtm()"));
const end = lines.findIndex((l, i) => i > start && l.startsWith("})();"));
const block = lines.slice(start, end + 1).join("\n");

const FBCLID = "PAZXh0bgNhZW0BMABhZGlkAasa";
const AD =
  "https://maneraparfum.com/all-eyes-on-me?utm_source=facebook&utm_medium=AEOM_6" +
  "&utm_campaign=TEST_FLAKONY_1612&utm_content=AEOM_111_komplim&utm_id=120249011575400129" +
  "&fbclid=" + FBCLID;
const AD2 =
  "https://maneraparfum.com/magnetic-aura?utm_source=facebook&utm_medium=MA_5" +
  "&utm_campaign=TEST_FLAKONY_1612&utm_content=MA_107&utm_id=120249012858300129&fbclid=IwNEWER";

function browser() {
  const jar = new Map();
  const writes = [];
  return {
    jar,
    writes,
    tab: () => new Map(),
    document: {
      get cookie() {
        return [...jar].map(([k, v]) => k + "=" + v).join("; ");
      },
      set cookie(line) {
        writes.push(line);
        const [pair, ...attrs] = line.split(";");
        const eq = pair.indexOf("=");
        const name = pair.slice(0, eq).trim();
        if (attrs.some((a) => a.trim() === "max-age=0")) jar.delete(name);
        else jar.set(name, pair.slice(eq + 1));
      },
    },
  };
}

/* One page load in tab `store` of browser `b`. */
function load(b, store, href, presetStat) {
  const before = b.writes.length;
  const replaced = [];
  const location = { href, pathname: new URL(href).pathname };
  const window = {
    location,
    history: {
      state: null,
      replaceState: (state, title, next) => {
        replaced.push(next);
        location.href = next;
      },
    },
    sessionStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k),
    },
  };
  if (presetStat !== undefined) window.tildastatcookie = presetStat;
  vm.runInNewContext(block, {
    window,
    document: b.document,
    Date,
    JSON,
    RegExp,
    encodeURIComponent,
  });
  return { window, replaced, href: location.href, writes: b.writes.slice(before) };
}

const tilda = (b) => decodeURIComponent(b.jar.get("TILDAUTM") || "");

test("landing from an ad: TILDAUTM in Tilda's format, case kept, 7 days", () => {
  const b = browser();
  const r = load(b, b.tab(), AD);
  assert.equal(r.writes.length, 1);
  assert.match(r.writes[0], /^TILDAUTM=.+; path=\/; max-age=604800; SameSite=Lax$/);
  assert.equal(
    tilda(b),
    "utm_source=facebook|||utm_medium=AEOM_6|||utm_campaign=TEST_FLAKONY_1612|||" +
      "utm_content=AEOM_111_komplim|||utm_id=120249011575400129|||",
  );
  assert.equal(r.replaced.length, 0, "the landing address is left alone");
  assert.equal(r.window.tildastatcookie, "no");
});

test("same tab, links inside the site: label, fbclid and marker go back into the address", () => {
  const b = browser();
  const tab = b.tab();
  load(b, tab, AD);
  const rev = load(b, tab, "https://maneraparfum.com/all-eyes-on-me-review");
  assert.equal(rev.replaced.length, 1);
  const u = new URL(rev.href);
  assert.equal(u.pathname, "/all-eyes-on-me-review");
  assert.equal(u.searchParams.get("utm_campaign"), "TEST_FLAKONY_1612");
  assert.equal(u.searchParams.get("utm_id"), "120249011575400129");
  assert.equal(u.searchParams.get("fbclid"), FBCLID);
  assert.equal(u.searchParams.get("mn_utm_back"), "1");
  assert.equal(rev.writes.length, 0, "a restored page does not rewrite the cookie");
  const back = load(b, tab, "https://maneraparfum.com/all-eyes-on-me#order");
  assert.equal(new URL(back.href).searchParams.get("utm_medium"), "AEOM_6");
  assert.ok(back.href.endsWith("#order"), "hash kept");
  // reload of a restored page: nothing to do
  const again = load(b, tab, back.href);
  assert.equal(again.replaced.length, 0);
  assert.equal(again.writes.length, 0);
});

test("own query of a page is kept, the label is appended", () => {
  const b = browser();
  const tab = b.tab();
  load(b, tab, AD);
  const r = load(b, tab, "https://maneraparfum.com/discovery-set?mn_gift=MA#rec1");
  assert.equal(
    r.href,
    "https://maneraparfum.com/discovery-set?mn_gift=MA&" + AD.split("?")[1] + "&mn_utm_back=1#rec1",
  );
});

test("new tab: address left alone, Tilda reads the cookie", () => {
  const b = browser();
  load(b, b.tab(), AD);
  const r = load(b, b.tab(), "https://maneraparfum.com/all-eyes-on-me");
  assert.equal(r.replaced.length, 0);
  assert.equal(r.writes.length, 0);
  assert.match(tilda(b), /utm_campaign=TEST_FLAKONY_1612/);
});

test("an old tab does not bring back an older label over a newer ad", () => {
  const b = browser();
  const old = b.tab();
  load(b, old, AD);
  load(b, b.tab(), AD2); // newer ad, other tab
  const r = load(b, old, "https://maneraparfum.com/all-eyes-on-me");
  assert.equal(r.replaced.length, 0);
  assert.match(tilda(b), /utm_medium=MA_5/, "the newer label stays");
});

test("fbclid goes back only if _fbc is the same click", () => {
  const b = browser();
  const tab = b.tab();
  load(b, tab, AD);
  b.jar.set("_fbc", "fb.1.1797450000000." + FBCLID);
  const same = load(b, tab, "https://maneraparfum.com/almost-naked");
  assert.equal(new URL(same.href).searchParams.get("fbclid"), FBCLID);
  b.jar.set("_fbc", "fb.1.1797460000000.IwSomethingElse");
  const other = load(b, tab, "https://maneraparfum.com/magnetic-aura");
  const u = new URL(other.href);
  assert.equal(u.searchParams.get("fbclid"), null);
  assert.equal(u.searchParams.get("utm_campaign"), "TEST_FLAKONY_1612");
});

test("a Meta click without a label (link in the profile) drops cookie and tab label", () => {
  const b = browser();
  const tab = b.tab();
  load(b, tab, AD);
  const bio = load(b, tab, "https://maneraparfum.com/?fbclid=PAZXh0bgNhZW0CMTEAAafdid");
  assert.equal(bio.replaced.length, 0);
  assert.equal(b.jar.has("TILDAUTM"), false, "cookie dropped");
  const later = load(b, tab, "https://maneraparfum.com/magnetic-aura");
  assert.equal(later.replaced.length, 0);
});

test("thank-you pages and review forms are never rewritten", () => {
  const b = browser();
  const tab = b.tab();
  load(b, tab, AD);
  for (const path of ["/thanks", "/thanks-card", "/thanks?orderid=1", "/review", "/rate?x=1"]) {
    const r = load(b, tab, "https://maneraparfum.com" + path);
    assert.equal(r.replaced.length, 0, path);
  }
});

test("a restored address opened in another browser is a landing there", () => {
  const b = browser();
  const tab = b.tab();
  load(b, tab, AD);
  const restored = load(b, tab, "https://maneraparfum.com/all-eyes-on-me-review").href;
  const safari = browser();
  const r = load(safari, safari.tab(), restored);
  assert.equal(r.writes.length, 1);
  assert.match(tilda(safari), /utm_id=120249011575400129/);
  assert.doesNotMatch(tilda(safari), /mn_utm_back/);
});

test("&amp;utm_ links are read like Tilda reads them", () => {
  const b = browser();
  load(b, b.tab(), "https://maneraparfum.com/magnetic-aura?utm_source=sendpulse&amp;utm_medium=email&amp;utm_campaign=W5");
  assert.equal(tilda(b), "utm_source=sendpulse|||utm_medium=email|||utm_campaign=W5|||");
});

test("empty values and a lone utm_ key are not a label", () => {
  const b = browser();
  const r = load(b, b.tab(), "https://maneraparfum.com/?utm_source=&utm_medium");
  assert.equal(r.writes.length, 0);
});

test("a tab label older than 7 days is not put back", () => {
  const b = browser();
  const tab = new Map([
    ["mn_utm", JSON.stringify({ u: ["utm_source=facebook"], f: "", t: Date.now() - 8 * 864e5 })],
  ]);
  b.jar.set("TILDAUTM", encodeURIComponent("utm_source=facebook|||"));
  const r = load(b, tab, "https://maneraparfum.com/almost-naked");
  assert.equal(r.replaced.length, 0);
});

test("a tildastatcookie already set by the page is left as it is", () => {
  const b = browser();
  const r = load(b, b.tab(), "https://maneraparfum.com/", "yes");
  assert.equal(r.window.tildastatcookie, "yes");
});
