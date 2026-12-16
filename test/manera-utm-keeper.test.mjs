/* Section 1 of src/manera-head.js: the ad label (utm_*) survives a walk
 * through the site and a later visit, so Tilda can put it into the order.
 *
 * The block runs in node:vm against a fake window with a real-looking
 * location, history, sessionStorage and cookie jar. No dependencies:
 * `npm test`.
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

const AD =
  "https://maneraparfum.com/all-eyes-on-me?utm_source=facebook&utm_medium=AEOM_6" +
  "&utm_campaign=TEST_FLAKONY_1612&utm_content=AEOM_111_komplim&utm_id=120249011575400129" +
  "&fbclid=PAZXh0bgNhZW0BMABhZGlkAasa";

/* One page load. `store` is the tab's sessionStorage, shared between loads of
   the same tab; a new Map is a new tab. */
function load(href, store = new Map(), presetStat) {
  const cookies = [];
  const replaced = [];
  const url = new URL(href);
  const location = { href, pathname: url.pathname };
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
  const document = {
    set cookie(v) {
      cookies.push(v);
    },
  };
  vm.runInNewContext(block, { window, document, Date, JSON, encodeURIComponent });
  return { window, cookies, replaced, store, href: location.href };
}

const tildaCookie = (cookieLine) =>
  decodeURIComponent(cookieLine.split(";")[0].slice("TILDAUTM=".length));

test("landing from an ad: TILDAUTM in Tilda's format, case kept, 7 days", () => {
  const r = load(AD);
  assert.equal(r.cookies.length, 1);
  assert.match(r.cookies[0], /^TILDAUTM=/);
  assert.match(r.cookies[0], /; path=\/; max-age=604800; SameSite=Lax$/);
  assert.equal(
    tildaCookie(r.cookies[0]),
    "utm_source=facebook|||utm_medium=AEOM_6|||utm_campaign=TEST_FLAKONY_1612|||" +
      "utm_content=AEOM_111_komplim|||utm_id=120249011575400129|||",
  );
  assert.equal(r.replaced.length, 0, "the landing address is left alone");
  assert.equal(r.window.tildastatcookie, "no");
});

test("same tab, link inside the site: label and fbclid go back into the address", () => {
  const tab = load(AD).store;
  const r = load("https://maneraparfum.com/all-eyes-on-me-review", tab);
  assert.equal(r.replaced.length, 1);
  const next = new URL(r.href);
  assert.equal(next.pathname, "/all-eyes-on-me-review");
  assert.equal(next.searchParams.get("utm_campaign"), "TEST_FLAKONY_1612");
  assert.equal(next.searchParams.get("utm_id"), "120249011575400129");
  assert.equal(next.searchParams.get("fbclid"), "PAZXh0bgNhZW0BMABhZGlkAasa");
  // and back to the aroma page, from where the order is sent
  const back = load("https://maneraparfum.com/all-eyes-on-me#order", r.store);
  assert.equal(new URL(back.href).searchParams.get("utm_medium"), "AEOM_6");
  assert.ok(back.href.endsWith("#order"), "hash kept");
});

test("own query of a page is kept, the label is appended", () => {
  const tab = load(AD).store;
  const r = load("https://maneraparfum.com/discovery-set?mn_gift=MA#rec1", tab);
  assert.equal(
    r.href,
    "https://maneraparfum.com/discovery-set?mn_gift=MA&" +
      AD.split("?")[1] +
      "#rec1",
  );
});

test("new tab: nothing in the address, Tilda reads the cookie", () => {
  load(AD);
  const r = load("https://maneraparfum.com/all-eyes-on-me", new Map());
  assert.equal(r.replaced.length, 0);
  assert.equal(r.cookies.length, 0, "the 7-day cookie is not touched");
});

test("thank-you pages are never rewritten", () => {
  const tab = load(AD).store;
  for (const path of ["/thanks", "/thanks-card", "/thanks?orderid=1"]) {
    const r = load("https://maneraparfum.com" + path, tab);
    assert.equal(r.replaced.length, 0, path);
  }
});

test("a Meta click without a label (link in bio) drops the tab's label", () => {
  const tab = load(AD).store;
  const bio = load("https://maneraparfum.com/?fbclid=PAZXh0bgNhZW0CMTEAAafdid", tab);
  assert.equal(bio.replaced.length, 0);
  assert.equal(bio.cookies.length, 0);
  const later = load("https://maneraparfum.com/magnetic-aura", tab);
  assert.equal(later.replaced.length, 0);
});

test("&amp;utm_ links are read like Tilda reads them", () => {
  const r = load(
    "https://maneraparfum.com/magnetic-aura?utm_source=sendpulse&amp;utm_medium=email&amp;utm_campaign=W5",
  );
  assert.equal(
    tildaCookie(r.cookies[0]),
    "utm_source=sendpulse|||utm_medium=email|||utm_campaign=W5|||",
  );
});

test("empty values and a lone utm_ key are not a label", () => {
  const r = load("https://maneraparfum.com/?utm_source=&utm_medium");
  assert.equal(r.cookies.length, 0);
});

test("a label older than 7 days is not put back", () => {
  const tab = new Map([
    [
      "mn_utm",
      JSON.stringify({ p: ["utm_source=facebook"], t: Date.now() - 8 * 864e5 }),
    ],
  ]);
  const r = load("https://maneraparfum.com/almost-naked", tab);
  assert.equal(r.replaced.length, 0);
});

test("a tildastatcookie already set by the page is left as it is", () => {
  const r = load("https://maneraparfum.com/", new Map(), "yes");
  assert.equal(r.window.tildastatcookie, "yes");
});
