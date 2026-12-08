/* Section 17 of src/head.js: the cart price guard.
 *
 *   restore -> Tilda's price check rewrites the lines without uid/lid (#order
 *              buttons) -> their prices are put back
 *   check   -> during the check tcart.products holds only lines with uid/lid,
 *              after it the full cart is back
 *   heal    -> a line "Name [sku:X]" gets its price from RB_PRICES; upsell,
 *              constructor sets, promos and 1 ₴ gifts are left alone
 *   twice   -> the footer copy after the head copy does nothing
 *   off     -> RB_PRICE_GUARD_OFF and /thanks
 *
 * The block (header 17 to the end of the file) runs in node:vm with fake
 * timers and a fake tcart. No dependencies: `npm test`.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("../src/head.js", import.meta.url), "utf8");
const lines = source.split("\n");
const start = lines.findIndex((l) => l.startsWith("/* ===================== 17. Cart price guard"));
assert.ok(start > -1, "no header 17");
const block = lines.slice(start).join("\n");

const NOW = 1_700_000_000_000;

function line(name, price, extra) {
  return Object.assign({ name: name, price: price, quantity: 1, amount: price }, extra || {});
}

function makeCart() {
  return [
    line("Шампунь [sku:A]", 619),
    line("Маска [sku:B]", 699),
    line("Олія [sku:C]", 259),
    // A catalog product: Tilda checks it itself, the guard never touches it.
    line("Крем з каталогу", 450, { uid: "111", lid: "222" }),
  ];
}

/* A sandbox with the timers under the test's control. `tick(ms)` moves the
   clock and runs every live interval once; `flush()` runs the timeouts. */
function makeEnv(opts) {
  const o = opts || {};
  const clock = { now: NOW };
  const intervals = [];
  const timeouts = [];
  const calls = {};

  class FakeDate extends Date {
    constructor(...args) {
      super(...(args.length ? args : [clock.now]));
    }
    static now() {
      return clock.now;
    }
  }

  const ctx = {
    location: { pathname: o.path || "/" },
    console: { info() {} },
    dataLayer: [],
    tcart: { products: o.products || makeCart() },
    Date: FakeDate,
    setInterval: (fn, ms) => {
      intervals.push({ fn: fn, ms: ms, live: true });
      return intervals.length;
    },
    clearInterval: (id) => {
      if (intervals[id - 1]) intervals[id - 1].live = false;
    },
    setTimeout: (fn) => {
      timeouts.push(fn);
      return 0;
    },
  };
  ctx.window = ctx;
  if (o.prices) ctx.RB_PRICES = o.prices;
  if (o.off) ctx.RB_PRICE_GUARD_OFF = true;

  const counted = [
    "tcart__updateTotalProductsinCartObj",
    "tcart__saveLocalObj",
    "tcart__reDrawProducts",
    "tcart__reDrawTotal",
    "tcart__reDrawCartIcon",
  ];
  for (const name of counted) {
    calls[name] = 0;
    ctx[name] = () => {
      calls[name]++;
    };
  }

  /* Tilda's price check: the request goes out with whatever tcart.products
     holds now; the answer comes later (`answer()`) and writes 290 into every
     line without uid/lid — the bug from 27.11–01.12. */
  const check = { seen: [], pending: [], calls: 0 };
  ctx.tcart__updateProductsPrice = function () {
    check.calls++;
    check.seen.push(ctx.tcart.products.map((p) => p.name));
    check.pending.push(() => {
      for (const p of ctx.tcart.products) {
        if (!p.uid && !p.lid) {
          p.price = 290;
          p.amount = 290 * p.quantity;
        }
      }
    });
  };
  const origCheck = ctx.tcart__updateProductsPrice;

  vm.createContext(ctx);

  return {
    ctx,
    calls,
    check,
    origCheck,
    intervals,
    run: () => vm.runInContext(block, ctx),
    tick(ms) {
      clock.now += ms || 100;
      for (const iv of intervals.slice()) {
        if (iv.live) iv.fn();
      }
    },
    flush() {
      while (timeouts.length) timeouts.shift()();
    },
    answer() {
      while (check.pending.length) check.pending.shift()();
    },
    guardEvents: () => ctx.dataLayer.filter((e) => e.event === "rb_price_guard"),
  };
}

function prices(products) {
  return products.map((p) => p.price);
}

test("restore: prices Tilda wrote over the #order lines are put back", () => {
  // No RB_PRICES: only the restore part can bring the prices back.
  const env = makeEnv();
  env.run();
  env.tick();
  assert.equal(env.ctx.rbPriceGuard.report().wrapped, true);

  env.ctx.tcart__updateProductsPrice();
  env.answer();
  assert.deepEqual(prices(env.ctx.tcart.products), [290, 290, 290, 450], "the bug itself");

  env.tick();
  assert.deepEqual(prices(env.ctx.tcart.products), [619, 699, 259, 450]);
  assert.deepEqual(
    env.ctx.tcart.products.map((p) => p.amount),
    [619, 699, 259, 450],
  );
  assert.ok(env.calls.tcart__reDrawProducts > 0, "the cart is redrawn");

  const events = env.guardEvents();
  assert.equal(events.length, 1);
  assert.equal(events[0].rb_price_guard_action, "restore");
  assert.equal(events[0].rb_price_guard_lines, 3);
  assert.equal(env.ctx.rbPriceGuard.report().events[0].action, "restore");
});

test("restore: stops 15 s after the check", () => {
  const env = makeEnv();
  env.run();
  env.tick();
  env.ctx.tcart__updateProductsPrice();
  env.tick(15_001);
  env.answer();
  env.tick();
  assert.deepEqual(prices(env.ctx.tcart.products), [290, 290, 290, 450]);
});

test("check: Tilda sees only lines with uid/lid, the full cart comes back after", () => {
  const env = makeEnv();
  const full = env.ctx.tcart.products;
  env.run();
  env.tick();

  env.ctx.tcart__updateProductsPrice();
  assert.equal(env.check.calls, 1);
  assert.deepEqual(env.check.seen[0], ["Крем з каталогу"]);
  assert.equal(env.ctx.tcart.products, full, "the same array is back");
  assert.equal(full.length, 4);
  assert.ok(env.calls.tcart__saveLocalObj > 0, "the full cart is saved");
});

test("heal: a line off the price list gets the RB_PRICES price; the rest is left alone", () => {
  const products = [
    line("Шампунь [sku:A]", 290, { quantity: 2, amount: 580 }),
    line("Маска [sku:B]", 699),
    line(". Допродаж [sku:D]", 290),
    line("Маска (у наборі) [sku:E]", 290),
    line("Набір 1+1 [sku:F]", 290),
    line("Крем 3=1 [sku:G]", 290),
    line("Олія [sku:H]", 1),
    line("Крем з каталогу [sku:A]", 290, { uid: "111", lid: "222" }),
  ];
  const env = makeEnv({
    products: products,
    prices: { A: 619, B: 699, D: 500, E: 400, F: 300, G: 350, H: 200 },
  });
  env.run();
  env.tick();

  assert.deepEqual(prices(products), [619, 699, 290, 290, 290, 290, 1, 290]);
  assert.equal(products[0].amount, 1238, "amount = price × quantity");

  const events = env.guardEvents();
  assert.equal(events.length, 1);
  assert.equal(events[0].rb_price_guard_action, "heal");
  assert.equal(events[0].rb_price_guard_lines, 1);
  assert.ok(env.calls.tcart__saveLocalObj > 0);

  // Nothing left to heal: no new events on the next ticks.
  env.tick(1000);
  env.tick(1000);
  assert.equal(env.guardEvents().length, 1);
});

test("twice: the footer copy after the head copy does not wrap again", () => {
  const env = makeEnv();
  env.run();
  env.tick();
  const wrapped = env.ctx.tcart__updateProductsPrice;
  const guard = env.ctx.rbPriceGuard;
  assert.notEqual(wrapped, env.origCheck);
  const timersBefore = env.intervals.length;

  env.run(); // the footer block
  env.tick();
  assert.equal(env.intervals.length, timersBefore, "the second copy starts no timers");
  assert.equal(env.ctx.tcart__updateProductsPrice, wrapped);
  assert.equal(env.ctx.rbPriceGuard, guard);

  env.ctx.tcart__updateProductsPrice();
  assert.equal(env.check.calls, 1, "Tilda's check runs once");
  env.answer();
  env.tick();
  assert.deepEqual(prices(env.ctx.tcart.products), [619, 699, 259, 450]);
  assert.equal(env.guardEvents().length, 1, "one restore, not two");
});

for (const [title, opts] of [
  ["off: RB_PRICE_GUARD_OFF = true does nothing", { off: true }],
  ["off: /thanks does nothing", { path: "/thanks" }],
]) {
  test(title, () => {
    const env = makeEnv(Object.assign({ prices: { A: 619 } }, opts));
    env.ctx.tcart.products[0].price = 290;
    env.run();
    env.tick();
    env.flush();
    assert.equal(env.intervals.length, 0);
    assert.equal(env.ctx.rbPriceGuard, undefined);
    assert.equal(env.ctx.tcart__updateProductsPrice, env.origCheck);
    assert.equal(env.ctx.tcart.products[0].price, 290);
    assert.equal(env.guardEvents().length, 0);
  });
}
