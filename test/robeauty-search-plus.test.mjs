/* Section 19 of src/head.js: the search shows prices and bestsellers.
 *
 *   price  -> the number from RB_PRICES wins over the catalogue, different
 *             editions give «від», an unknown page gives nothing
 *   name   -> «| ROBEAUTY» is cut only from the end
 *   term   -> a phone or an e-mail never gets into dataLayer
 *   off    -> RB_SEARCH_PLUS_OFF leaves the page alone
 *
 * No dependencies: `npm test`.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("../src/head.js", import.meta.url), "utf8");
const start = source.indexOf("/* ===================== 19. Search shows prices");
assert.ok(start > -1, "no header 19");
const block = source.slice(start);

function load(flags) {
  const window = Object.assign({}, flags);
  vm.runInContext(block, vm.createContext({ window }));
  return window.rbSearchPlus;
}
const nb = (s) => s.replace(/\u00a0/g, " ");
const product = (over) => ({
  title: "Сироватка | ROBEAUTY",
  url: "https://robeauty.me/Serum/",
  buttonlink: "/serum?utm=1",
  gallery: '[{"img":"https://static.tildacdn.one/a.jpg"}]',
  editions: [{ sku: "A1", price: "1 290.00" }],
  ...over,
});

test("the catalogue is cut down to path, name, prices and picture", () => {
  const [p] = load().pack([product()]);
  assert.deepEqual(JSON.parse(JSON.stringify(p)), {
    u: "/serum",
    t: "Сироватка",
    e: [["A1", 1290]],
    i: "https://static.tildacdn.one/a.jpg",
  });
});

test("a broken gallery and a product without editions do not break the list", () => {
  const list = load().pack([product({ gallery: "{", editions: [], sku: "B", price: "499.0000" }), product({ title: "" }), product({ url: "", buttonlink: "" })]);
  assert.equal(list.length, 1);
  assert.equal(list[0].i, "");
  assert.equal(nb(load().priceOf(list[0])), "499 ₴");
});

test("the price of the page wins over the catalogue", () => {
  const api = load({ RB_PRICES: { A1: 1190 } });
  assert.equal(nb(api.priceOf(api.pack([product()])[0])), "1 190 ₴");
  const plain = load();
  assert.equal(nb(plain.priceOf(plain.pack([product()])[0])), "1 290 ₴");
});

test("different editions give «від», the same ones do not", () => {
  const api = load();
  const item = (a, b) => api.pack([product({ editions: [{ sku: "A", price: a }, { sku: "B", price: b }] })])[0];
  assert.equal(nb(api.priceOf(item("699", "399"))), "від 399 ₴");
  assert.equal(nb(api.priceOf(item("399", "399"))), "399 ₴");
});

test("no price, no guess", () => {
  const api = load();
  assert.equal(api.priceOf(null), "");
  assert.equal(api.priceOf(api.pack([product({ editions: [{ sku: "A", price: "" }] })])[0]), "");
  assert.equal(api.price("/unknown"), "");
});

test("the name loses only the ending", () => {
  const { cleanName } = load();
  assert.equal(cleanName("Крем | ROBEAUTY"), "Крем");
  assert.equal(cleanName("ROBEAUTY | Крем"), "ROBEAUTY | Крем");
});

test("a phone or an e-mail is hidden", () => {
  const { safeTerm } = load();
  assert.equal(safeTerm("  Крем  SPF 50 "), "крем spf 50");
  assert.equal(safeTerm("+38 050 000 00 00"), "(приховано)");
  assert.equal(safeTerm("0500000"), "(приховано)");
  assert.equal(safeTerm("a@b.ua"), "(приховано)");
  assert.equal(safeTerm("я".repeat(200)).length, 60);
});

test("the off switch", () => {
  assert.equal(load({ RB_SEARCH_PLUS_OFF: true }), undefined);
});
