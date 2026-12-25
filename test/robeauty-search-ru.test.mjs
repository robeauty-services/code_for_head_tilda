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
    return this;
  };
  const window = Object.assign({}, flags);
  const context = vm.createContext({ window, XMLHttpRequest });
  vm.runInContext(block, context);
  const send = (url) => {
    new XMLHttpRequest().open("GET", url, true);
    return opened[opened.length - 1];
  };
  const reload = () => vm.runInContext(block, context);
  return { api: window.rbSearchRu, send, opened, reload, XMLHttpRequest };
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
    "витамин с": "вітамін c",
    "витамин с для лица": "вітамін c для обличчя",
    "от акне": "від акне",
    "крем для век": "крем для повік",
    "подарочный набор": "подарунковий набір",
    "подарочный сертификат": "подарунковий сертифікат",
    "крем для лица и шеи": "крем для обличчя і шиї",
    "гидрофильное масло": "гідрофільна олія",
    "Вітамін С для обличчя": "Вітамін c для обличчя",
    "вітамін с": "вітамін c",
    "автозагар для тела": "автозасмага для тіла",
    "уход за кожей": "догляд за шкіри",
    спф50: "spf 50",
    "СПФ-50": "spf-50",
    "крем-сыворотка": "крем-сироватка",
    "сыворотка/крем": "сироватка/крем",
    "«пенка»": "«пінка»",
    "набор с ретинолом": "набір з ретинолом",
    "набор для лица": "набір для обличчя",
    "гиалуроновая кислота": "гіалуронова кислота",
    "сыворотка с гиалуроновой кислотой": "сироватка з гіалуроновою кислотой",
    гиалурон: "гіалурон",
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
    "кожний день", "набори", "масло", "масло ши", "сироватка с", "авто", "автоза",
    "автозасмага", "глазур", "телогенове випадіння", "кругові рухи", "вектор", "об'єм", "spf 50", "Argireline 2%", "max", "1=3", "retinol",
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
  // A space can come as «+».
  assert.equal(
    send(`https://search.tildacdn.com/search/?q=${q("крем")}+${q("под")}+${q("глаза")}`)[1],
    `https://search.tildacdn.com/search/?q=${q("крем під очі")}`
  );
  // The spare server of the catalogue.
  assert.equal(
    send(`https://store2.tildaapi.com/api/getproductslist/?filters[query]=${q("пенка")}`)[1],
    `https://store2.tildaapi.com/api/getproductslist/?filters[query]=${q("пінка")}`
  );
  for (const url of [
    `https://example.com/api/getproductslist/?filters[query]=${q("пенка")}`,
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

test("a request is opened exactly as the page asked", () => {
  const { opened, reload, XMLHttpRequest } = load();
  const url = `https://search.tildacdn.com/search/?q=${encodeURIComponent("пенка")}`;
  const request = new XMLHttpRequest();
  // Two arguments stay two: open(method, url, undefined) would be synchronous.
  assert.equal(request.open("GET", url), request);
  assert.equal(opened.pop().length, 2);
  request.open("POST", url, true, "u", "p");
  assert.deepEqual(opened.pop().slice(2), [true, "u", "p"]);
  const wrapped = XMLHttpRequest.prototype.open;
  reload();
  assert.equal(XMLHttpRequest.prototype.open, wrapped);
});

test("the off switch leaves requests alone", () => {
  const { api, send } = load({ RB_SEARCH_RU_OFF: true });
  assert.equal(api, undefined);
  const url = `https://search.tildacdn.com/search/?q=${encodeURIComponent("сыворотка")}`;
  assert.equal(send(url)[1], url);
});
