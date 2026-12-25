/* Section 18 of src/head.js: the search understands Russian.
 *
 *   translate -> Russian words become the Ukrainian ones, Ukrainian and Latin
 *                queries go out untouched, unfinished words count too
 *   request   -> only the query of the two search requests is changed, every
 *                other request keeps its address
 *   off       -> RB_SEARCH_RU_OFF leaves XMLHttpRequest alone
 *
 * No dependencies: `npm test`.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("../src/head.js", import.meta.url), "utf8");
const start = source.indexOf("/* ===================== 18. Search understands Russian");
assert.ok(start > -1, "no header 18");
const block = source.slice(start);

function load(flags) {
  const opened = [];
  function XMLHttpRequest() {}
  XMLHttpRequest.prototype.open = function (...args) {
    opened.push(args);
  };
  const window = Object.assign({}, flags);
  vm.runInNewContext(block, { window, XMLHttpRequest });
  const send = (url) => {
    new XMLHttpRequest().open("GET", url, true);
    return opened[opened.length - 1];
  };
  return { api: window.rbSearchRu, send };
}

test("Russian words become Ukrainian", () => {
  const { api } = load();
  const cases = {
    сыворотка: "сироватка",
    Сыворотка: "сироватка",
    сиворотка: "сироватка",
    пенка: "пінка",
    "пенка для умывания": "пінка для вмивання",
    спф: "spf",
    "спф 50": "spf 50",
    тоник: "тонік",
    "крем под глаза": "крем під очі",
    "вокруг глаз": "навколо очей",
    "от морщин": "від зморшок",
    "крем для лица": "крем для обличчя",
    "от темных кругов": "від темних кіл",
    "ночная сыворотка": "нічна сироватка",
    "для чувствительной кожи": "для чутливої шкіри",
    "витамин с": "вітамін с",
    "витамин с для лица": "вітамін с для обличчя",
    "от акне": "від акне",
  };
  for (const [ru, uk] of Object.entries(cases)) assert.equal(api.translate(ru), uk);
});

test("an unfinished Russian word already finds something", () => {
  const { api } = load();
  assert.equal(api.translate("сыв"), "сир");
  assert.equal(api.translate("сывор"), "сиров");
  assert.equal(api.translate("гиал"), "гіал");
});

test("Ukrainian and Latin queries go out untouched", () => {
  const { api } = load();
  for (const q of [
    "", "с", "от", "тон", "тонік", "тонер", "сироватка", "сироватка для обличчя", "пінка",
    "зморшки", "під очі", "набір", "набір ранок і вечір", "глибокі зморшки", "подарунок",
    "темні кола", "очищення", "крем для рук", "крем для шиї", "захист", "шампунь", "пензлик",
    "кожний день", "spf 50", "Argireline 2%", "max", "1=3", "retinol",
  ]) assert.equal(api.translate(q), q);
});

test("only the query of the two search requests is changed", () => {
  const { send } = load();
  const q = encodeURIComponent;
  assert.equal(
    send(`https://search.tildacdn.com/search/?p=1&q=${q("сыворотка")}&page=1&st=all`)[1],
    `https://search.tildacdn.com/search/?p=1&q=${q("сироватка")}&page=1&st=all`
  );
  const store = "https://store.tildaapi.one/api/getproductslist/?storepartuid=1&filters[storepartuid][0]=";
  assert.equal(
    send(`${store}${q("пенка")}&filters[query]=${q("пенка")}&size=20`)[1],
    `${store}${q("пенка")}&filters[query]=${q("пінка")}&size=20`
  );
  assert.equal(
    send(`${store}x&filters%5Bquery%5D=${q("крем под глаза")}`)[1],
    `${store}x&filters%5Bquery%5D=${q("крем під очі")}`
  );
  for (const url of [
    `https://search.tildacdn.com/search/?p=1&q=${q("сироватка")}&page=1`,
    `https://example.com/search/?q=${q("сыворотка")}`,
    "https://search.tildacdn.com/search/?q=%E0%A4%A",
    "/api/anything?q=1",
  ]) assert.equal(send(url)[1], url);
  // The other arguments and a URL object are passed on as they were.
  const url = new URL("https://example.com/");
  const args = send(url);
  assert.equal(args[1], url);
  assert.equal(args[2], true);
});

test("the off switch leaves requests alone", () => {
  const { api, send } = load({ RB_SEARCH_RU_OFF: true });
  assert.equal(api, undefined);
  const url = `https://search.tildacdn.com/search/?q=${encodeURIComponent("сыворотка")}`;
  assert.equal(send(url)[1], url);
});
