/* Section 12 of src/head.js: the cart snapshot sent to our server when an
 * order with online payment is submitted. Only the pure parts are checked
 * here — they are exposed on `window.__rbCartSnapshot`:
 *
 *   bareOrderId / orderIdFromDataLayer -> the order number Tilda announced
 *   parseTildaUtm / collectUtm         -> UTM tags from the TILDAUTM cookie
 *   collectProducts / buildBody        -> the cart lines and the request body
 *                                         (the photo comes from the cart or
 *                                          from the open cart window)
 *   readFormFields / readCartFields    -> the whitelist that makes up `details`
 *   collectDetails                     -> live values first, submit snapshot second
 *   payLinkFor                         -> the /payment-result token for this order
 *   orderSnapshotFor / parentOrderOf   -> rb_order_snapshot for the /thanks payment offer
 *
 * The block (from the section 12 header to the section 13 one) runs in
 * node:vm with a fake window, document and storage. The handler itself is
 * driven through the captured `tildaform:aftersuccess` listener. No
 * dependencies: `npm test`.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("../src/head.js", import.meta.url), "utf8");
const lines = source.split("\n");
const start = lines.findIndex((l) => l.startsWith("/* ===================== 12. Cart snapshot"));
const end = lines.findIndex((l) => l.startsWith("/* ===================== 13. Payment result link"));
const block = lines.slice(start, end).join("\n");

const asked = [];

class FakeFormData {
  constructor(form) {
    if (!form || !form.fields) throw new TypeError("not a form");
    this.fields = form.fields;
  }
  get(name) {
    asked.push(name);
    return name in this.fields ? this.fields[name] : null;
  }
}

/* Deterministic but different on every call, so two tokens never collide. */
let randomByte = 0;
const countingCrypto = {
  getRandomValues: (bytes) => {
    for (let i = 0; i < bytes.length; i++) bytes[i] = randomByte++ % 256;
    return bytes;
  },
};

const load = (opts = {}) => {
  const store = Object.assign({}, opts.store);
  const session = {};
  const sent = [];
  const localStorage = {
    getItem: (k) => (k in store ? store[k] : null),
    setItem: (k, v) => {
      store[k] = String(v);
    },
    removeItem: (k) => {
      delete store[k];
    },
  };
  const sessionStorage = {
    getItem: (k) => (k in session ? session[k] : null),
    setItem: (k, v) => {
      session[k] = String(v);
    },
  };
  const handlers = {};
  const window = {
    console,
    location: { href: "https://robeauty.me/cart", search: "" },
    btoa: "btoa" in opts ? opts.btoa : globalThis.btoa,
    crypto: "crypto" in opts ? opts.crypto : countingCrypto,
    dataLayer: opts.dataLayer,
    tildaForm: opts.tildaForm,
    tcart: opts.tcart,
  };
  const rows = (opts.cartRows ?? []).map((row, i) => ({
    getAttribute: (name) =>
      name === "data-cart-product-i" ? String(row.idx ?? i) : null,
    querySelector: (sel) => {
      if (sel === ".t706__product-title") return { textContent: row.title ?? "" };
      if (sel !== ".t706__product-imgdiv") return null;
      if (!("img" in row) && !("dataOriginal" in row)) return null;
      return {
        getAttribute: (name) => {
          if (name === "style") return row.img ? "background-image:url('" + row.img + "');" : "";
          if (name === "data-original") return row.dataOriginal ?? "";
          return null;
        },
      };
    },
  }));
  const document = {
    cookie: "",
    addEventListener: (name, fn) => { handlers[name] = fn; },
    querySelector: (sel) =>
      sel === ".t706__cartwin-products" && opts.cartRows ? { querySelectorAll: () => rows } : null,
  };
  const fetch = (url, init) => {
    sent.push({ url, init });
    return { catch: () => {} };
  };
  vm.runInNewContext(block, { window, document, localStorage, sessionStorage, fetch, console, JSON, Math, Number, RegExp, String, Date, Uint8Array, isFinite, parseInt, decodeURIComponent, FormData: FakeFormData });
  return { api: window.__rbCartSnapshot, store, handlers, sent, window };
};

const api = load().api;
// Objects built inside the vm have the vm's prototypes; compare plain copies.
const plain = (x) => JSON.parse(JSON.stringify(x));

/* How the cookie actually looks: Tilda lowercases the URL, joins the utm_*
 * pairs with "|||" and percent-encodes the whole string once more. */
const tildaCookie = (pairs) => encodeURIComponent(pairs.map((p) => p + "|||").join(""));

test("order number: the digits of Tilda's stat id", () => {
  assert.equal(api.bareOrderId("T202609-1374965894"), "1374965894");
  assert.equal(api.bareOrderId(" 1158838403 "), "1158838403");
  assert.equal(api.bareOrderId(1158838403), "1158838403");
  assert.equal(api.bareOrderId(""), "");
  assert.equal(api.bareOrderId(null), "");
  assert.equal(api.bareOrderId("12345"), ""); // too short to be an order
  assert.equal(api.bareOrderId("1234567890123"), ""); // too long
  assert.equal(api.bareOrderId("T202609-abc"), "");
});

test("order number is read by field, not by event name", () => {
  // Section 9 renames the purchase push to rb_purchase_submitted.
  const held = {
    event: "rb_purchase_submitted",
    ecommerce: { purchase: { actionField: { id: "T202609-1158838403" } } },
  };
  assert.equal(api.orderIdFromDataLayer([{ event: "pageview" }, held]), "1158838403");
  assert.equal(api.orderIdFromDataLayer([{ ecommerce: { transaction_id: "1158838403" } }]), "1158838403");
  assert.equal(api.orderIdFromDataLayer([{ transaction_id: "1158838403" }]), "1158838403");
});

test("the latest order in dataLayer wins, junk is skipped", () => {
  const dl = [
    { ecommerce: { purchase: { actionField: { id: "1111111111" } } } },
    { event: "add_to_cart", ecommerce: { items: [] } },
    { transaction_id: "0" },
    { ecommerce: { purchase: { actionField: { id: "2222222222" } } } },
  ];
  assert.equal(api.orderIdFromDataLayer(dl), "2222222222");
  assert.equal(api.orderIdFromDataLayer([]), "");
  assert.equal(api.orderIdFromDataLayer(undefined), "");
});

test("TILDAUTM: every pair, decoded twice", () => {
  const utm = plain(api.parseTildaUtm(tildaCookie(["utm_source=instagram", "utm_medium=cpc", "utm_campaign=black%20friday"])));
  assert.deepEqual(utm, { utm_source: "instagram", utm_medium: "cpc", utm_campaign: "black friday" });
});

test("TILDAUTM: amp; prefix, plus signs, unknown keys, broken input", () => {
  const utm = plain(api.parseTildaUtm(tildaCookie(["utm_source=google", "amp;utm_medium=cpc", "utm_term=hair+oil", "gclid=xyz", "utm_content="])));
  assert.deepEqual(utm, { utm_source: "google", utm_medium: "cpc", utm_term: "hair oil" });
  assert.deepEqual(plain(api.parseTildaUtm("")), {});
  assert.deepEqual(plain(api.parseTildaUtm(null)), {});
  assert.deepEqual(plain(api.parseTildaUtm("utm_source")), {});
  assert.deepEqual(plain(api.parseTildaUtm("%E0%A4%A")), {}); // throws on decode
});

test("TILDAUTM: a value is cut to 200 characters", () => {
  const long = "a".repeat(250);
  const utm = plain(api.parseTildaUtm(tildaCookie(["utm_campaign=" + long])));
  assert.equal(utm.utm_campaign.length, 200);
});

test("UTM sources in priority order", () => {
  const cookie = tildaCookie(["utm_source=instagram", "utm_medium=cpc"]);
  const search = "?utm_source=google&utm_medium=organic&utm_campaign=autumn";

  // Tilda's cookie wins; the URL only fills what is missing.
  assert.deepEqual(plain(api.collectUtm(cookie, "facebook", search)), {
    utm_source: "instagram",
    utm_medium: "cpc",
    utm_campaign: "autumn",
  });
  // No Tilda cookie: the utm_source cookie from section 1, then the URL.
  assert.deepEqual(plain(api.collectUtm("", "facebook", search)), {
    utm_source: "facebook",
    utm_medium: "organic",
    utm_campaign: "autumn",
  });
  // Nothing anywhere.
  assert.deepEqual(plain(api.collectUtm("", "", "")), {});
});

test("products: name, sku, quantity, price, url", () => {
  const cart = {
    products: [
      { name: "Сыворотка [sku:00-00003666]", quantity: "2", price: "890", url: "https://robeauty.me/serum", uid: "123" },
      { name: "Крем", sku: "00-00001111", quantity: 1, price: 1540.5, url: "" },
      { name: "Набор", uid: "777", quantity: "", price: "abc" },
    ],
  };
  assert.deepEqual(plain(api.collectProducts(cart)), [
    { name: "Сыворотка", sku: "00-00003666", quantity: 2, price: 890, url: "https://robeauty.me/serum" },
    { name: "Крем", sku: "00-00001111", quantity: 1, price: 1540.5, url: "" },
    { name: "Набор", sku: "777", quantity: 1, price: 0, url: "" },
  ]);
});

test("products: [sku:…] is cut from the name and kept in `sku`", () => {
  const names = (products) => plain(api.collectProducts({ products })).map((p) => [p.name, p.sku]);
  assert.deepEqual(
    names([
      { name: "Сироватка [sku:00-00003666]", quantity: 1, price: 1 },
      { name: "Крем [sku: KU-0003381 ]", quantity: 1, price: 1 },
      { name: "Набір [SKU:00-00001111]", quantity: 1, price: 1 },
      { name: "Маска[sku:00-00000026]", quantity: 1, price: 1 },
      // Nothing to cut: the name is sent as it is, `sku` comes from Tilda.
      { name: "Пінка", sku: "00-00002041", quantity: 1, price: 1 },
      { name: "Тонік", quantity: 1, price: 1 },
    ]),
    [
      ["Сироватка", "00-00003666"],
      ["Крем", "KU-0003381"],
      ["Набір", "00-00001111"],
      ["Маска", "00-00000026"],
      ["Пінка", "00-00002041"],
      ["Тонік", ""],
    ],
  );
});

test("products: an empty cart gives an empty list", () => {
  assert.deepEqual(plain(api.collectProducts(null)), []);
  assert.deepEqual(plain(api.collectProducts({})), []);
  assert.deepEqual(plain(api.collectProducts({ products: [] })), []);
});

test("products: 50 lines at most, strings cut to 200", () => {
  const products = [];
  for (let i = 0; i < 60; i++) products.push({ name: "x".repeat(250), quantity: 1, price: 1, url: "u".repeat(250) });
  const items = plain(api.collectProducts({ products }));
  assert.equal(items.length, 50);
  assert.equal(items[0].name.length, 200);
  assert.equal(items[0].url.length, 200);
});

test("body: fits as it is, or loses the tail of the cart", () => {
  const small = { order_no: "1158838403", products: [{ name: "Крем", sku: "1", quantity: 1, price: 10, url: "" }], utm: {} };
  assert.equal(api.buildBody(small), JSON.stringify(small));

  // 50 lines of 200-character strings stay around 33 KB, so the trimming below
  // never happens in a real cart — it is the belt for a payload that grows.
  const products = [];
  for (let i = 0; i < 300; i++) products.push({ name: "x".repeat(200), sku: "s".repeat(200), quantity: 1, price: 1, url: "u".repeat(200) });
  const big = { order_no: "1158838403", products, utm: { utm_source: "instagram" } };
  const body = api.buildBody(big);
  const sent = JSON.parse(body);
  assert.ok(body.length <= 60 * 1024);
  assert.ok(sent.products.length < 300 && sent.products.length > 0);
  assert.equal(sent.utm.utm_source, "instagram"); // the UTMs always survive
});

/* ---------- details: what the customer typed ---------- */

test("form fields: the whitelist only, trimmed", () => {
  asked.length = 0;
  const form = {
    fields: {
      name: " Анатолій ",
      surname: "Коротенко",
      city: "Київ",
      address: "Відділення №12",
      CallOption: "Можна без дзвінка",
      paymentsystem: "wayforpay",
      ab_variant: "bonus_50",
      // None of these may ever be read.
      phone: "+380991112233",
      Email: "a@b.c",
      "ma_name": "x",
      visited_pages: "[]",
      cart_products: "[]",
    },
  };
  assert.deepEqual(plain(api.readFormFields(form)), {
    name: "Анатолій",
    surname: "Коротенко",
    city: "Київ",
    address: "Відділення №12",
    call_option: "Можна без дзвінка",
    payment_system: "wayforpay",
    ab_variant: "bonus_50",
  });
  assert.deepEqual(asked, ["name", "surname", "city", "address", "CallOption", "paymentsystem", "ab_variant"]);
});

test("form fields: empty and missing ones are left out, a broken form gives nothing", () => {
  assert.deepEqual(plain(api.readFormFields({ fields: { name: "Іван", surname: "   ", city: "" } })), { name: "Іван" });
  assert.deepEqual(plain(api.readFormFields({ fields: {} })), {});
  assert.deepEqual(plain(api.readFormFields(null)), {}); // FormData throws
});

test("cart fields: promo code, delivery name, total from tcart.amount", () => {
  const cart = {
    promocode: { promocode: "SALE10", discountpercent: "10" },
    delivery: { name: "Нова Пошта: відділення", price: 70 },
    total: 2, // the number of items, not money
    amount: 1540,
  };
  assert.deepEqual(plain(api.readCartFields(cart)), {
    promocode: "SALE10",
    delivery: "Нова Пошта: відділення",
    total: 1540,
  });
  // Both fields can also come as plain strings.
  assert.deepEqual(plain(api.readCartFields({ promocode: "SALE10", delivery: "Самовивіз", amount: "890" })), {
    promocode: "SALE10",
    delivery: "Самовивіз",
    total: 890,
  });
});

test("cart fields: a BONUS- pseudo code is not a promo code", () => {
  // Section 10 puts bonuses into the same slot to show them in the cart.
  const cart = { promocode: { promocode: "BONUS-ABCDEF123456", discountsum: 99.5 }, amount: 1900.5 };
  assert.deepEqual(plain(api.readCartFields(cart)), { total: 1900.5 });
});

test("cart fields: nothing to report", () => {
  assert.deepEqual(plain(api.readCartFields(null)), {});
  assert.deepEqual(plain(api.readCartFields({})), {});
  assert.deepEqual(plain(api.readCartFields({ amount: 0, promocode: {}, delivery: {} })), {});
  assert.deepEqual(plain(api.readCartFields({ amount: "abc" })), {});
});

test("details: live values win, the submit snapshot fills the gaps", () => {
  const live = { name: "Іван", city: "Київ" };
  const saved = { name: "Старе", surname: "Петренко", city: "", promocode: "SALE10", total: 1540 };
  assert.deepEqual(plain(api.collectDetails(live, saved)), {
    name: "Іван",
    surname: "Петренко",
    city: "Київ",
    promocode: "SALE10",
    total: 1540,
  });
  assert.deepEqual(plain(api.collectDetails({}, null)), {});
  assert.deepEqual(plain(api.collectDetails(null, null)), {});
});

/* ---------- the /payment-result token ---------- */

const payRecord = (store) => JSON.parse(store.rb_pay_link);

test("pay link: a new order gets a token and a record", () => {
  const { api: a, store } = load();
  const t = a.payLinkFor("1158838403", 1_700_000_000_000);
  assert.match(t, /^[A-Za-z0-9_-]{22}$/); // 16 bytes, base64url, no padding
  assert.deepEqual(payRecord(store), {
    v: 1,
    ref: "2095616_1158838403",
    order: "1158838403",
    t,
    ts: 1_700_000_000_000,
  });
});

test("pay link: the same order keeps its token", () => {
  const now = 1_700_000_000_000;
  const record = { v: 1, ref: "2095616_1158838403", order: "1158838403", t: "oldtoken", ts: now - 3600 * 1000 };
  const { api: a, store } = load({ store: { rb_pay_link: JSON.stringify(record) } });
  assert.equal(a.payLinkFor("1158838403", now), "oldtoken");
  assert.deepEqual(payRecord(store), record); // untouched
});

test("pay link: an expired record or another order gives a new token", () => {
  const now = 1_700_000_000_000;
  const old = { v: 1, ref: "2095616_1158838403", order: "1158838403", t: "oldtoken", ts: now - 73 * 3600 * 1000 };

  let r = load({ store: { rb_pay_link: JSON.stringify(old) } });
  let t = r.api.payLinkFor("1158838403", now);
  assert.notEqual(t, "oldtoken");
  assert.equal(payRecord(r.store).ts, now);

  const fresh = Object.assign({}, old, { ts: now - 1000 });
  r = load({ store: { rb_pay_link: JSON.stringify(fresh) } });
  t = r.api.payLinkFor("2222222222", now);
  assert.notEqual(t, "oldtoken");
  assert.equal(payRecord(r.store).ref, "2095616_2222222222");
});

test("pay link: no crypto means no token and no record", () => {
  const { api: a, store } = load({ crypto: null });
  assert.equal(a.payLinkFor("1158838403", 1_700_000_000_000), "");
  assert.equal(store.rb_pay_link, undefined);
});

test("pay link: without btoa the token is hex", () => {
  const { api: a } = load({ btoa: undefined });
  assert.match(a.payLinkFor("1158838403", 1), /^[0-9a-f]{32}$/);
});

/* ---------- the request the handler actually sends ---------- */

const cartForm = (payment = "wayforpay", id = "form665507684") => ({
  id,
  fields: { name: "Іван", paymentsystem: payment },
  closest: (sel) => (sel === ".t706__orderform" ? {} : null),
  querySelector: (sel) => (sel === 'input[name="paymentsystem"]:checked' ? { value: payment } : null),
});
const orderSnap = (store) => JSON.parse(store.rb_order_snapshot);

test("the sent body carries the order number and the token", () => {
  const dataLayer = [{ ecommerce: { purchase: { actionField: { id: "T202609-1158838403" } } } }];
  const r = load({ dataLayer, store: { tcart: JSON.stringify({ amount: 1540, products: [] }) } });

  r.handlers["tildaform:aftersuccess"]({ target: cartForm() });

  assert.equal(r.sent.length, 1);
  assert.equal(r.sent[0].url, "https://payment-handler.site/api/tilda-orders/cart-snapshot");
  const body = JSON.parse(r.sent[0].init.body);
  assert.equal(body.order_no, "1158838403");
  assert.equal(body.t, payRecord(r.store).t);
  assert.equal(body.amount, 1540);

  // A second success for the same order sends nothing more.
  r.handlers["tildaform:aftersuccess"]({ target: cartForm() });
  assert.equal(r.sent.length, 1);
});

test("without a token the body simply has no `t`", () => {
  const dataLayer = [{ transaction_id: "1158838403" }];
  const r = load({ crypto: null, dataLayer });
  r.handlers["tildaform:aftersuccess"]({ target: cartForm() });
  const body = JSON.parse(r.sent[0].init.body);
  assert.equal(body.order_no, "1158838403");
  assert.equal("t" in body, false);
});

/* ---------- the product photo ---------- */

const imgOf = (cart, cartRows) => plain(load({ cartRows }).api.collectProducts(cart));

test("photo: taken from the cart line itself", () => {
  const img = "https://optim.tildacdn.net/tild3637-3530/-/resize/320x/-/format/webp/serum.jpg.webp";
  const items = imgOf({ products: [{ name: "Сироватка", quantity: 1, price: 890, img }] });
  assert.equal(items[0].img, img);
});

test("photo: anything but https is left out", () => {
  const products = [
    { name: "A", quantity: 1, price: 1, img: "http://optim.tildacdn.net/a.jpg" },
    { name: "B", quantity: 1, price: 1, img: "//optim.tildacdn.net/b.jpg" },
    { name: "C", quantity: 1, price: 1, img: "" },
    { name: "D", quantity: 1, price: 1 },
  ];
  for (const item of imgOf({ products })) assert.equal("img" in item, false);
});

test("photo: a long address is cut to 500 characters", () => {
  const img = "https://optim.tildacdn.net/" + "x".repeat(600) + ".jpg";
  const items = imgOf({ products: [{ name: "A", quantity: 1, price: 1, img }] });
  assert.equal(items[0].img.length, 500);
  assert.equal(items[0].img, img.slice(0, 500));
});

test("photo: from the open cart window, matched by SKU", () => {
  // The cart rows are in another order than the stored cart.
  const cartRows = [
    { title: "Крем [sku:00-00001111]", img: "https://static.tildacdn.net/krem.jpg" },
    { title: "Сироватка [sku:00-00003666]", img: "https://static.tildacdn.net/serum.jpg" },
  ];
  const products = [
    { name: "Сироватка [sku:00-00003666]", quantity: 1, price: 890 },
    { name: "Крем [sku:00-00001111]", quantity: 1, price: 650 },
  ];
  const items = imgOf({ products }, cartRows);
  assert.equal(items[0].img, "https://static.tildacdn.net/serum.jpg");
  assert.equal(items[1].img, "https://static.tildacdn.net/krem.jpg");
});

test("photo: without a SKU the cart window is read by position", () => {
  const cartRows = [
    { title: "Набір", img: "https://static.tildacdn.one/set.jpg" },
    { title: "Крем", dataOriginal: "https://static.tildacdn.one/krem.jpg" },
  ];
  const products = [
    { name: "Набір", quantity: 1, price: 1200 },
    { name: "Крем", quantity: 1, price: 650 },
  ];
  const items = imgOf({ products }, cartRows);
  assert.equal(items[0].img, "https://static.tildacdn.one/set.jpg");
  // The lazyload attribute is read when the row has no background image yet.
  assert.equal(items[1].img, "https://static.tildacdn.one/krem.jpg");
});

test("photo: the line's own address wins over the cart window", () => {
  const cartRows = [{ title: "Крем", img: "https://static.tildacdn.net/dom.jpg" }];
  const items = imgOf(
    { products: [{ name: "Крем", quantity: 1, price: 1, img: "https://static.tildacdn.net/own.jpg" }] },
    cartRows,
  );
  assert.equal(items[0].img, "https://static.tildacdn.net/own.jpg");
});

test("photo: no cart window and no photo means no field", () => {
  const items = imgOf({ products: [{ name: "Крем", quantity: 1, price: 1 }] });
  assert.equal("img" in items[0], false);
});

test("photo: the cart row is found by Tilda's index, not by DOM order", () => {
  // The page adds rows of its own (a gift, a set), so the third DOM row is
  // the second line of the cart.
  const cartRows = [
    { title: "Крем", img: "https://static.tildacdn.com/krem.jpg", idx: 0 },
    { title: "Подарунок", img: "https://static.tildacdn.com/gift.jpg", idx: -1 },
    { title: "Сироватка", img: "https://static.tildacdn.com/serum.jpg", idx: 1 },
  ];
  const products = [
    { name: "Крем", quantity: 1, price: 490 },
    { name: "Сироватка", quantity: 1, price: 890 },
  ];
  const items = imgOf({ products }, cartRows);
  assert.equal(items[0].img, "https://static.tildacdn.com/krem.jpg");
  assert.equal(items[1].img, "https://static.tildacdn.com/serum.jpg");
});

/* ---------- rb_order_snapshot: the /thanks payment offer ---------- */

const purchase = (id) => [{ ecommerce: { purchase: { actionField: { id } } } }];

test("order snapshot: a cash order gets a token, is sent with it, and gets no pay link", () => {
  const r = load({
    dataLayer: purchase("T202612-1111111111"),
    tildaForm: { tildapayment: { amount: "1301.5" } },
    store: { rb_pay_link: JSON.stringify({ v: 1, ref: "2095616_9", order: "9", t: "x".repeat(22), ts: Date.now() }) },
  });
  const before = Date.now();
  r.handlers["tildaform:aftersuccess"]({ target: cartForm("cash") });

  const snap = orderSnap(r.store);
  assert.equal(snap.v, 1);
  assert.equal(snap.order, "1111111111");
  assert.equal(snap.payment, "cash");
  assert.equal(snap.amount, 1301.5);
  assert.match(snap.token, /^[A-Za-z0-9_-]{22}$/);
  assert.ok(snap.ts >= before && snap.ts <= Date.now());
  assert.equal("parent" in snap, false);
  assert.equal("rb_pay_link" in r.store, false); // the old card record is dropped, as before

  assert.equal(r.sent.length, 1);
  const body = JSON.parse(r.sent[0].init.body);
  assert.equal(body.order_no, "1111111111");
  assert.equal(body.t, snap.token);
});

test("order snapshot: an online order shares its token with the pay link", () => {
  const r = load({ dataLayer: purchase("T202612-2222222222"), store: { tcart: JSON.stringify({ amount: 990, products: [] }) } });
  r.handlers["tildaform:aftersuccess"]({ target: cartForm("wayforpay") });
  const snap = orderSnap(r.store);
  assert.equal(snap.payment, "wayforpay");
  assert.equal(snap.token, payRecord(r.store).t);
  assert.equal(JSON.parse(r.sent[0].init.body).t, snap.token);
});

test("order snapshot: a repeated success keeps the token and the time", () => {
  const r = load({ dataLayer: purchase("T202612-3333333333") });
  r.handlers["tildaform:aftersuccess"]({ target: cartForm("cash") });
  const first = orderSnap(r.store);
  r.handlers["tildaform:aftersuccess"]({ target: cartForm("cash") });
  assert.deepEqual(orderSnap(r.store), first);
  assert.equal(r.sent.length, 1);
});

test("order snapshot: the amount is Tilda's final sum, else the cart total, else null", () => {
  assert.equal(api.toPayOf({ amount: "1435" }, { amount: 1500 }), 1435);
  assert.equal(api.toPayOf({ amount: "" }, { amount: 1500 }), 1500);
  assert.equal(api.toPayOf(null, null), null);
  assert.equal(api.toPayOf({ amount: "abc" }, { amount: 0 }), null);
});

test("order snapshot: no crypto means no record and no `t`", () => {
  const r = load({ crypto: null, dataLayer: purchase("T202612-4444444444") });
  r.handlers["tildaform:aftersuccess"]({ target: cartForm("cash") });
  assert.equal("rb_order_snapshot" in r.store, false);
  assert.equal("t" in JSON.parse(r.sent[0].init.body), false);
});

test("order snapshot: /thanks upsells chain to the main order and send a short body", () => {
  const now = Date.now();
  const main = { v: 1, token: "m".repeat(22), order: "5555555555", payment: "cash", amount: 1301, ts: now - 60_000 };
  const r = load({ dataLayer: purchase("T202612-6666666666"), store: { rb_order_snapshot: JSON.stringify(main) } });
  r.handlers["tildaform:aftersuccess"]({ target: cartForm("cash", "form2235408313") });

  const up = orderSnap(r.store);
  assert.equal(up.order, "6666666666");
  assert.equal(up.parent, "5555555555");
  assert.notEqual(up.token, main.token);
  const body = JSON.parse(r.sent[0].init.body);
  assert.deepEqual(Object.keys(body).sort(), ["details", "order_no", "page_url", "t"]);
  assert.equal(body.details.parent_order, "5555555555");
  assert.equal(body.t, up.token);

  // A second upsell still belongs to the main order.
  const r2 = load({ dataLayer: purchase("T202612-7777777777"), store: { rb_order_snapshot: JSON.stringify(up) } });
  r2.handlers["tildaform:aftersuccess"]({ target: cartForm("cash", "form2235408313") });
  assert.equal(orderSnap(r2.store).parent, "5555555555");
});

test("order snapshot: an upsell long after the main order has no parent", () => {
  const old = { v: 1, token: "m".repeat(22), order: "5555555555", ts: 1_700_000_000_000 };
  assert.equal(api.parentOrderOf(old, "6666666666", 1_700_000_000_000 + 91 * 60_000), "");
  assert.equal(api.parentOrderOf(old, "6666666666", 1_700_000_000_000 + 89 * 60_000), "5555555555");
  assert.equal(api.parentOrderOf(old, "5555555555", 1_700_000_000_000), "");
  assert.equal(api.parentOrderOf(null, "6666666666", 1_700_000_000_000), "");
});

test("order snapshot: an upsell never touches the pay link", () => {
  const link = JSON.stringify({ v: 1, ref: "2095616_9", order: "9", t: "x".repeat(22), ts: Date.now() });
  const r = load({ dataLayer: purchase("T202612-8888888888"), store: { rb_pay_link: link } });
  r.handlers["tildaform:aftersuccess"]({ target: cartForm("cash", "form2235408313") });
  assert.equal(r.store.rb_pay_link, link);
});

test("order snapshot: other forms are ignored", () => {
  const r = load({ dataLayer: purchase("T202612-9999999999") });
  r.handlers["tildaform:aftersuccess"]({ target: cartForm("cash", "form123") });
  assert.equal("rb_order_snapshot" in r.store, false);
  assert.equal(r.sent.length, 0);
});

/* ---------- promo code and total: live objects only (16.12.2026) ----------
   Order 1185578644: goods 2078, a 2000 ₴ certificate, 78 to pay. The cart
   copy in localStorage has no promo code and the sum before it; the snapshot
   sent total 2078 and no promo code. */

const certLine = { name: "Набір [sku:A]", price: 2078, quantity: 1 };
// The localStorage copy: the lines, but no promo code and the sum before it.
const storedCopy = (extra) => JSON.stringify(Object.assign({ amount: 2078, products: [certLine] }, extra));
const liveCert = () => ({
  amount: 78,
  prodamount: 2078,
  promocode: { promocode: "CERT2000", discountsum: 2000 },
  products: [certLine],
});

// The real order of events: submit (capture), then Tilda's success.
const placeOrder = (r, beforeSuccess) => {
  r.handlers.submit({ target: cartForm() });
  if (beforeSuccess) beforeSuccess(r.window);
  r.handlers["tildaform:aftersuccess"]({ target: cartForm() });
  assert.equal(r.sent.length, 1);
  return JSON.parse(r.sent[0].init.body);
};

test("promo code: the certificate and the sum after it come from the live cart", () => {
  const r = load({
    dataLayer: purchase("T202612-1185578644"),
    store: { tcart: storedCopy() },
    tcart: liveCert(),
  });
  const body = placeOrder(r);
  assert.equal(body.details.promocode, "CERT2000");
  assert.equal(body.details.total, 78);
  assert.equal(body.amount, 2078, "amount stays the goods before the code");
});

test("promo code: Tilda's built payment gives the total", () => {
  const r = load({
    dataLayer: purchase("T202612-1185578644"),
    store: { tcart: storedCopy() },
    tcart: liveCert(),
    tildaForm: { tildapayment: { amount: "98", promocode: "CERT2000" } },
  });
  const body = placeOrder(r);
  assert.equal(body.details.total, 98);
  assert.equal(body.details.promocode, "CERT2000");
});

test("promo code: an emptied live cart on success keeps the submit values", () => {
  const r = load({
    dataLayer: purchase("T202612-1185578644"),
    store: { tcart: storedCopy() },
    tcart: liveCert(),
  });
  const body = placeOrder(r, (window) => {
    window.tcart = { amount: 0, products: [], promocode: "" };
  });
  assert.equal(body.details.promocode, "CERT2000");
  assert.equal(body.details.total, 78);
  assert.equal(body.amount, 2078);
});

test("promo code: section 10's BONUS- code is still not a promo code", () => {
  const r = load({
    dataLayer: purchase("T202612-1185578644"),
    store: { tcart: storedCopy() },
    tcart: Object.assign(liveCert(), {
      amount: 1978,
      promocode: { promocode: "BONUS-ABCDEF123456", discountsum: 100 },
    }),
    tildaForm: { tildapayment: { amount: 1978, promocode: "BONUS-ABCDEF123456" } },
  });
  const body = placeOrder(r);
  assert.equal("promocode" in body.details, false);
  assert.equal(body.details.total, 1978);
});

test("promo code: none — the same as before, and the copy never supplies one", () => {
  const r = load({
    dataLayer: purchase("T202612-1185578644"),
    // Whatever the copy says about a code or a total, it is not read.
    store: { tcart: storedCopy({ amount: 1540, promocode: { promocode: "OLD" } }) },
    tcart: { amount: 1540, prodamount: 1540, products: [certLine] },
  });
  const body = placeOrder(r);
  assert.equal("promocode" in body.details, false);
  assert.equal(body.details.total, 1540);
  assert.equal(body.details.name, "Іван");
  assert.equal(body.amount, 1540);
});

test("amount: a copy without lines falls back to the live cart's goods, not its total", () => {
  const r = load({
    dataLayer: purchase("T202612-1185578644"),
    store: { tcart: JSON.stringify({ amount: 0, products: [] }) },
    tcart: liveCert(),
  });
  const body = placeOrder(r);
  assert.equal(body.amount, 2078);
  assert.equal(body.details.total, 78);
  assert.equal(body.products.length, 1);
});

test("live cart fields: sources in order, nothing when there is nothing", () => {
  const read = (tcart, tp) => plain(load({ tcart }).api.readLiveCartFields(tp));
  assert.deepEqual(read(liveCert(), null), { promocode: "CERT2000", total: 78 });
  // No code in the cart: Tilda's payment string is the fallback.
  assert.deepEqual(read({ amount: 78, promocode: "" }, { amount: "78.5", promocode: " CERT2000 " }), {
    promocode: "CERT2000",
    total: 78.5,
  });
  assert.deepEqual(read(undefined, { amount: 0, promocode: { promocode: "X" } }), {});
  assert.deepEqual(read(undefined, null), {});
});

test("subtotal: prodamount first, else amount, else nothing", () => {
  assert.equal(api.subtotalOf({ prodamount: "2078", amount: 78 }), 2078);
  assert.equal(api.subtotalOf({ amount: 1540 }), 1540);
  assert.equal(api.subtotalOf({ prodamount: 0, amount: "x" }), 0);
  assert.equal(api.subtotalOf(null), 0);
});
