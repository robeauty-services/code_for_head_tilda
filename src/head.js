/* ===================== 1. UTM / SAuid cookies ===================== */

document.addEventListener("DOMContentLoaded", function () {
  (function () {
    function c(e) {
      var d = RegExp("[?&]" + e + "=([^&]*)").exec(window.location.search);
      return d && decodeURIComponent(d[1].replace(/\+/g, " "));
    }
    function a(f, g) {
      var e = new Date(new Date().getTime() + 1000 * 3600 * 24 * 30);
      var domain = window.location.hostname.replace(/^(www\.)?(.+)$/i, "$2");
      document.cookie =
        f +
        "=" +
        g +
        "; domain=." +
        domain +
        "; path=/; expires=" +
        e.toUTCString();
    }
    function b() {
      if (window.location.href) {
        var d = c("utm_source");
        var e = c("SAuid");
        if (d != null && d.length) a("utm_source", d);
        if (e != null && e.length) a("SAuid", e);
      }
    }
    b();
  })();
});

/* ===================== 3. Facebook Pixel + CAPI ===================== */

(function () {
  // =========================================================================
  // 1. НАСТРОЙКИ И ИНИЦИАЛИЗАЦИЯ ПИКСЕЛЯ
  // =========================================================================
  var PIXEL_ID = "532077894118910";
  var CAPI_URL = "https://payment-handler.site/fb_capi_service/api/fb/";
  var GOOGLE_URL = "https://payment-handler.site/fb_capi_service/api/google/";

  !(function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = !0;
    n.version = "2.0";
    n.queue = [];
    t = b.createElement(e);
    t.async = !0;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(
    window,
    document,
    "script",
    "https://connect.facebook.net/en_US/fbevents.js",
  );

  fbq("init", PIXEL_ID);

  if (window.fbq && window.fbq._isIntercepted) return;
  var originalFbq = window.fbq;

  var map_content_ids = {
    "00-00000114": "556889836181",
    "00-00000024": "503191444192",
    "00-00000026": "491614839172",
    "00-00000195": "829909190692",
    "00-00000196": "538222566772",
    "00-00000603": "131139448602",
    "00-00000197": "310348745282",
    "00-00000117": "209565419861",
    "00-00000204": "619174279971",
    "00-00000205": "544541218652",
    "00-00000206": "542455976412",
    "00-00000207": "534778232452",
    "00-00000605": "424863986752",
    "00-00000208": "236162840232",
    "00-00000088": "413707892991",
    "00-00000085": "948686175392",
    "00-00000089": "651924546462",
    "00-00000013": "239094177591",
    "00-00000198": "909812003182",
    "00-00000200": "352336375072",
    "00-00000103": "835597282412",
    "00-00000025": "497607469412",
    "00-00000101": "624323780862",
    "00-00000102": "446193110672",
    "00-00000100": "505001562522",
    "00-00000020": "794774402791",
    "00-00000037": "571167342521",
    "00-00000093": "942636082012",
    "00-00000076": "649814181142",
    "00-00000093": "680472011582",
    "00-00000076": "827709950862",
    "00-00000078": "333692312741",
    "00-00000078": "461817883112",
    "00-00000078": "529183644792",
    "00-00000077": "931790046321",
    "00-00000077": "390918189862",
    "00-00000077": "123594655332",
    "00-00000074": "125411414841",
    "00-00000175": "542221407911",
    "00-00000074": "505236807312",
    "00-00000175": "313818793592",
    "00-00000033": "567504993151",
    "00-00000033": "663262224272",
    "00-00000033": "586331472362",
    "00-00000032": "851649488531",
    "00-00000032": "931024551392",
    "00-00000032": "920235416552",
    "00-00000064": "705134421872",
    "00-00000023": "993337920222",
    "00-00003447": "213692931442",
    "00-00000038": "857010826932",
    "00-00000038": "842345944232",
    "00-00000017": "516450418172",
    "00-00000017": "314107995432",
    "00-00000029": "841655979411",
    "00-00000029": "276610184872",
    "00-00000108": "193806475052",
    "00-00000108": "622416358582",
    "00-00000022": "365054045312",
    "00-00000018": "457399131532",
    // "00-00000018": "438513527422", // дубль ключа; номера немає у feed-fb.csv, діє 457399131532 (є у фіді) — 05.11.2026
    "00-00000021": "230320967922",
    "00-00000098": "741402171492",
    "00-00000099": "971040557842",
    "00-00002556": "357979175422",
    "00-00002556": "440622966132",
    "00-00002556": "247375941742",
    "00-00002555": "903901889922",
    "00-00002555": "954283204172",
    "00-00002554": "952425012182",
    "00-00002553": "714021338212",
    "00-00002552": "333551494662",
    "00-00000082": "944701541962",
    "00-00000082": "723268353112",
    "00-00000002": "231325661692",
    "00-00000003": "814044459622",
    "00-00000003": "814804764652",
    "00-00003246": "991012571252",
    "00-00000001": "271212206752",
    "00-00002549": "166558435362",
    "00-00000120": "630908112712",
    "00-00002550": "684948354052",
    "00-00000080": "794718671332",
    "00-00000080": "702116260042",
    "00-00000079": "896488751502",
    "00-00000079": "167610055232",
    "00-00000006": "265458519502",
    "00-00000008": "582868608712",
    "00-00000008": "426245546652",
    "00-00000007": "229874527802",
    "00-00000009": "207531471402",
    "00-00000010": "704990764962",
    "00-00000010": "299483988572",
    "00-00000010": "547618513132",
    "00-00000220": "197253366962",
    "00-00000220": "685519470842",
    "00-00002524": "818647196762",
    "00-00002526": "857800697002",
    "00-00002526": "309171457132",
    "00-00002525": "446709245792",
    "00-00002523": "943775441262",
    "00-00002523": "544823460602",
    "00-00002527": "914538270982",
    "00-00000222": "353422803702",
    "00-00000222": "469724832252",
    "00-00000222": "932752988012",
    "00-00000222": "431792047532",
    "00-00000202": "700922247062",
    "00-00000202": "667320575742",
    "00-00000202": "814017912312",
    "00-00000202": "142868497602",
    "00-00002530": "317610299122",
    "00-00002530": "515837234692",
    "00-00002530": "224240567102",
    "00-00002533": "360533654942",
    "00-00002558": "441103754012",
    "00-00000596": "511253760122",
    "00-00000595": "714753318802",
    "00-00000598": "860829398982",
    "00-00000598": "683794614002",
    "00-00000734": "965583490282",
    "00-00000774": "437571504132",
    "00-00000602": "550854739792",
    "00-00002531": "335845811324",
    "00-00002528": "394285528132",
    "00-00002063": "841166203262",
    "00-00002040": "914222195554",
    "00-00002011": "667183539452",
    "00-00002041": "907210930632",
    "00-00002534": "521408201732",
    "00-00002536": "624341789722",
    "00-00002537": "993224509052",
    "00-00002538": "811279262472",
    "00-00002539": "298865237662",
    "00-00002044": "287587772892",
    "00-00002186": "196009602572",
    "00-00002183": "125582560152",
    "00-00002181": "393942464952",
    "00-00002184": "729918472852",
    "00-00002182": "783059467422",
    "00-00002185": "223275033932",
    "00-00002215": "562668093052",
    "00-00002216": "270609746012",
    "00-00002540": "463110989282",
    "00-00002542": "605464724392",
    "00-00002541": "940170870082",
    "00-00002543": "553266157292",
    "00-00002544": "841089129092",
    "00-00002293": "261485930812",
    "00-00002296": "824829693442",
    "00-00002546": "391102346342",
    "00-00002292": "212546773372",
    "00-00002295": "917973296002",
    "00-00002547": "360603941152",
    "00-00002294": "106984730402",
    "00-00002297": "489785459652",
    "00-00002548": "182890729782",
    "00-00002609": "201715861974",
    "00-00002611": "312222321994",
    "00-00002610": "891009586994",
    "00-00002572": "124202106742",
    "00-00002574": "346467527772",
    "00-00002607": "254734692132",
    "00-00002614": "267911545332",
    "00-00002623": "692348237012",
    "00-00002624": "940246165832",
    "00-00002625": "734368498872",
    "00-00002626": "377661761132",
    "00-00003079": "651519501322",
    "00-00003086": "584762254362",
    "00-00003113": "694245873222",
    "00-00002110": "437536271832",
    "00-00002111": "859337164982",
    "00-00002113": "731848384832",
    "00-00002112": "931592293072",
    "00-00002114": "265644413992",
    "00-00002115": "546382946332",
    "00-00003244": "436812235274",
    "00-00003351": "907229947994",
    "00-00003243": "725809781604",
    "00-00003661": "331376376534",
    "00-00003242": "538175096604",
    "00-00003403": "839144944974",
    "00-00003241": "997047369464",
    "00-00003487": "829534658724",
    // Дублі ключів 00-00003113 і 00-00002536: цих номерів немає у feed-fb.csv,
    // діють 694245873222 і 624341789722 вище (є у фіді) — 05.11.2026.
    // "00-00003113": "643302860924",
    // "00-00003113": "439681700564",
    // "00-00003113": "582701226804",
    // "00-00002536": "295050245394",
    // "00-00002536": "533585108994",
    // "00-00002536": "181040562504",
    "00-00003660": "443496223164",
    "00-00003257": "899642914484",
  };

  // Номери з map_content_ids, яких в об'єкті не видно: перекриті дублем ключа
  // (діє останній) або закоментовані. Лише для зворотного пошуку номер ->
  // артикул (editionuid в адресі), номер товару в подіях вони не змінюють.
  // Тест звіряє: кожен номер із map_content_ids має знаходити свій артикул.
  var sku_by_shadowed_content_id = {
    "942636082012": "00-00000093",
    "649814181142": "00-00000076",
    "333692312741": "00-00000078",
    "461817883112": "00-00000078",
    "931790046321": "00-00000077",
    "390918189862": "00-00000077",
    "125411414841": "00-00000074",
    "542221407911": "00-00000175",
    "567504993151": "00-00000033",
    "663262224272": "00-00000033",
    "851649488531": "00-00000032",
    "931024551392": "00-00000032",
    "857010826932": "00-00000038",
    "516450418172": "00-00000017",
    "841655979411": "00-00000029",
    "193806475052": "00-00000108",
    "438513527422": "00-00000018",
    "357979175422": "00-00002556",
    "440622966132": "00-00002556",
    "903901889922": "00-00002555",
    "944701541962": "00-00000082",
    "814044459622": "00-00000003",
    "794718671332": "00-00000080",
    "896488751502": "00-00000079",
    "582868608712": "00-00000008",
    "704990764962": "00-00000010",
    "299483988572": "00-00000010",
    "197253366962": "00-00000220",
    "857800697002": "00-00002526",
    "943775441262": "00-00002523",
    "353422803702": "00-00000222",
    "469724832252": "00-00000222",
    "932752988012": "00-00000222",
    "700922247062": "00-00000202",
    "667320575742": "00-00000202",
    "814017912312": "00-00000202",
    "317610299122": "00-00002530",
    "515837234692": "00-00002530",
    "860829398982": "00-00000598",
    "643302860924": "00-00003113",
    "439681700564": "00-00003113",
    "582701226804": "00-00003113",
    "295050245394": "00-00002536",
    "533585108994": "00-00002536",
    "181040562504": "00-00002536",
  };
  // =========================================================================
  // 2. ГЛОБАЛЬНЫЕ ФУНКЦИИ-ПОМОЩНИКИ (HELPERS)
  // =========================================================================

  // Генератор ID
  var generateEventId = (prefix) =>
    `${prefix}_${Math.floor(Date.now() / 1000)}_${Math.floor(Math.random() * 100000)}`;

  var getCookie = (name) => {
    var match = document.cookie.match(
      new RegExp(
        "(?:^|; )" +
          name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, "\\$1") +
          "=([^;]*)",
      ),
    );
    return match ? decodeURIComponent(match[1]) : null;
  };

  var getExternalId = (phone) => {
    if (!phone) return undefined;
    var digits = String(phone).replace(/\D/g, "");
    return digits.length > 10 ? digits.slice(-10) : digits;
  };

  // Единая функция отправки на сервер CAPI
  var sendToCapi = (endpoint, payload) => {
    fetch(CAPI_URL + endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch((err) => console.error(`[CAPI Error - ${endpoint}]`, err));
  };

  // Та же подія в TikTok, з тим самим event_id (секція 4). Секція 4 стоїть у
  // файлі нижче, але всі виклики відбуваються вже після завантаження файлу.
  var sendToTikTok = (eventName, data, opts) => {
    try {
      if (window.rbTikTok) window.rbTikTok.track(eventName, data, opts);
    } catch (e) {}
  };

  // Кошик Тільди -> contents для TikTok (ті самі номери товарів, що й у Meta).
  var tikTokContents = (parsedCart) =>
    parsedCart.ga_items.map((it) => ({
      content_id: it.item_id,
      content_name: it.item_name,
      price: it.price,
      quantity: it.quantity,
    }));

  var dispatchEvent = (method, eventName, params, options) => {
    if (window.fbq.callMethod)
      return window.fbq.callMethod.call(
        window.fbq,
        method,
        eventName,
        params,
        options,
      );
    return originalFbq(method, eventName, params, options);
  };

  // Единый сборщик данных пользователя
  var getUserDataFromStorage = () => {
    var email = null,
      phone = null;
    try {
      var udCart = JSON.parse(localStorage.getItem("user_data_cart") || "{}");
      email = udCart.email || null;
      phone = udCart.phone || null;

      if (!email || !phone) {
        var basket = JSON.parse(
          localStorage.getItem("basket_data_with_date") || "{}",
        );
        if (!email) email = basket.email || null;
        if (!phone) phone = basket.phone || null;
      }
    } catch (e) {
      console.warn("[Storage Parse Error]", e);
    }

    return {
      email,
      phone,
      fbc: getCookie("_fbc"),
      fbp: getCookie("_fbp"),
      client_user_agent: navigator.userAgent,
    };
  };

  // Артикул із назви товару: "[sku:00-00000114]" або "[sku:KU-0003382]" —
  // з літерами. Старий формат у дужках "(00-00000114)" — лише цифри: у дужках
  // бувають і "(medium)", "(light)", "(30мл)", вони не артикули.
  var skuFromName = (name) => {
    var s = String(name || "");
    var m =
      s.match(/\[sku:\s*([A-Za-z0-9-]+)\s*\]/) || s.match(/\(([0-9-]+)\)/);
    return m ? m[1] : null;
  };

  // Артикул -> номер товару в каталозі. Артикул, якого немає в map_content_ids
  // (напр. KU-0003413), лишається номером сам — раніше такий товар випадав із
  // contents, і серверна копія TikTok рахувала суму без нього.
  var contentIdForSku = (sku) => (sku ? map_content_ids[sku] || sku : null);

  // Артикул окремим токеном у полі SKU: "Код товару: 00-00000103" ->
  // "00-00000103", "KU-0003382" -> "KU-0003382". У блоках t744 поле SKU буває
  // просто підписом ("Об'єм: 250 ml") — тоді null, а не підпис як номер товару.
  var skuToken = (s) => {
    var m = /(?:^|[^A-Za-z0-9])([A-Za-z0-9]{2}-\d{5,})(?![A-Za-z0-9])/.exec(
      String(s || ""),
    );
    return m ? m[1] : null;
  };

  // Зворотний пошук: номер товару -> артикул (для editionuid=<номер> в адресі).
  // Спершу номери, перекриті дублем ключа в map_content_ids (діє останній) або
  // закоментовані, — їх в об'єкті не видно; далі сам map_content_ids.
  var skuForContentId = (id) => {
    if (!id) return null;
    id = String(id);
    if (sku_by_shadowed_content_id[id]) return sku_by_shadowed_content_id[id];
    for (var k in map_content_ids) if (map_content_ids[k] === id) return k;
    return null;
  };

  // Сума товарів, яку покупець справді платить: після промокоду, бонусів
  // (секція 10 кладе їх у той самий слот промокоду) і автознижок магазину,
  // без доставки. Раніше бралась `prodamount` — повні ціни, і Purchase
  // у Meta й TikTok ішов на суму до знижки (у листопаді 2026 — на 1,85 %
  // більше, ніж у Kommo). Поля рахує сама Тільда (tilda-cart-1.1):
  //   prodamount_withdyndiscount — після автознижок магазину;
  //   prodamount_withdiscount    — після промокоду, поверх автознижок; Тільда
  //                                стирає його, коли промокод знято, тож без
  //                                `promocode` це залишок і він не береться.
  // Значення поза 0…prodamount — помилка, тоді лишається prodamount.
  var cartGoodsValue = (cartObj) => {
    var full = Number(cartObj && cartObj.prodamount) || 0;
    var pick = (v) => {
      if (v === null || v === undefined || v === "") return null;
      var n = Number(v);
      return isFinite(n) && n >= 0 && n <= full + 0.01 ? n : null;
    };
    if (!cartObj || !(full > 0)) return full;
    var promo =
      cartObj.promocode && typeof cartObj.promocode === "object"
        ? pick(cartObj.prodamount_withdiscount)
        : null;
    if (promo !== null) return promo;
    var dyn = pick(cartObj.prodamount_withdyndiscount);
    return dyn !== null ? dyn : full;
  };

  // Единый парсер корзины Тильды (устраняет дублирование кода для IC и Purchase)
  var parseTildaCartData = (cartObj) => {
    var result = {
      content_ids: [],
      contents: [],
      ga_items: [],
      num_items: 0,
      value: cartGoodsValue(cartObj),
      currency: "UAH",
    };
    if (!cartObj || !cartObj.products) return result;

    cartObj.products.forEach((elem) => {
      if (!elem || elem.name === "empty" || elem.id === "delivery" || !elem.name)
        return;
      // Видалений з кошика товар Тільда не прибирає, а позначає
      // deleted: "yes" до наступної ініціалізації кошика; у суми він не йде.
      if (elem.deleted === "yes") return;

      var id = elem.uid;
      if (!id) {
        id = contentIdForSku(
          skuFromName(elem.name) || skuToken(elem.sku),
        );
      }

      if (id) {
        var qty = Number(elem.quantity) || 1;
        var itemPrice = Number(elem.price) || (Number(elem.amount) || 0) / qty;

        // Очищаем название для Google (отрезаем всё начиная с [sku: или =)
        var cleanName = elem.name.split(/(?:\[sku:|\(|(?:=\d+$))/)[0].trim();

        result.content_ids.push(String(id));
        result.contents.push({
          id: String(id),
          quantity: qty,
          item_price: itemPrice,
        });

        result.ga_items.push({
          item_id: String(id),
          item_name: cleanName,
          currency: "UAH",
          price: itemPrice,
          quantity: qty,
        });

        result.num_items += qty;
      }
    });
    return result;
  };

  // --- ДОПРОДАЖ НА /thanks: НЕ НОВА ПОКУПКА ---
  // На сторінці «дякуємо» стоїть окремий кошик Тільди (форма 2235408313),
  // і блок допродажу сам відправляє його. Тільда робить з цього окреме
  // замовлення з власним номером, а Kommo — сделку «Допродаж | …», яку
  // Авто ТТН зливає в основне замовлення й закриває 143. Покупка одна.
  // До 1.0.37 обробник нижче клав допродаж у rb_meta_pending, як звичайне
  // замовлення, і Meta та TikTok отримували другий Purchase з власним
  // event_id: 5–17.11.2026 — 1 716 допродажів на 14 394 замовлення (+11,9 %
  // покупок у кабінетах, так само в Meta і TikTok).
  // Тепер допродаж іде власною подією «Upsell» (Meta — trackCustom, TikTok —
  // нестандартна подія) лише з браузера: оптимізацію на покупку вона не
  // чіпає, а в Events Manager видно кількість і суму. Без серверної копії:
  // ретранслятор TikTok і сервер Meta приймають лише відомі події, а
  // оптимізувати на неї ніхто не буде. rb_meta_pending не чіпаємо: там може
  // чекати на підтвердження оплати основне замовлення.
  // Подія — як і покупка — не в мить відправки форми, а на наступній
  // сторінці: Тільда одразу після aftersuccess переходить на /thanks чи на
  // оплату, і запит пікселя не встигав піти (1.0.37: на живому /thanks код
  // кликав trackCustom, а в статистиці Meta «Upsell» не з'явився). Тому
  // запис rb_upsell_pending, а на наступному завантаженні: наложка — одразу,
  // картка — лише після того, як бекенд підтвердив оплату (секція 9), інакше
  // неоплачені допродажі завищували б саме ту суму, заради якої подія.
  // Ознака допродажу — форма кошика допродажу, або будь-який кошик на
  // сторінці «дякуємо» (/thanks…, /thx-claude…, як у секції 5), крім основного
  // кошика form665507684: він буває й там (підвал /thx-claude), і його
  // замовлення — завжди замовлення.
  var UPSELL_FORM_ID = "form2235408313";
  var MAIN_CART_FORM_ID = "form665507684";
  var UPSELL_PENDING_KEY = "rb_upsell_pending";
  var isThanksUpsellOrder = (formId, pathname) => {
    var id = String(formId || "");
    if (id === MAIN_CART_FORM_ID) return false;
    if (id === UPSELL_FORM_ID) return true;
    var p = String(pathname || "").toLowerCase();
    return p.indexOf("/thanks") !== -1 || p.indexOf("/thx-claude") !== -1;
  };

  var fireUpsell = (rec) => {
    dispatchEvent("trackCustom", "Upsell", rec.meta, { eventID: rec.eventId });
    sendToTikTok("Upsell", rec.tiktok, {
      eventId: rec.eventId,
      user: rec.user,
      server: false,
    });
  };

  var sendUpsellEvents = (cart, orderKey, phoneInput, form) => {
    try {
      var parsed = parseTildaCartData(cart || {});
      var field = (sel) =>
        (form && form.querySelector && form.querySelector(sel)?.value) || "";
      var payment = String(field('[name="paymentsystem"]:checked')).toLowerCase();
      var rec = {
        orderId: String(orderKey),
        eventId: String(orderKey) + "_upsell",
        payment: payment,
        ts: Date.now(),
        meta: {
          content_type: "product",
          content_ids: parsed.content_ids,
          contents: parsed.contents,
          value: parsed.value,
          currency: parsed.currency,
          num_items: parsed.num_items,
          payment: payment,
        },
        tiktok: {
          contents: tikTokContents(parsed),
          value: parsed.value,
          currency: parsed.currency,
        },
        user: {
          email: field("[type=email]"),
          phone: phoneInput,
          external_id: getExternalId(phoneInput),
        },
      };
      try {
        localStorage.setItem(UPSELL_PENDING_KEY, JSON.stringify(rec));
      } catch (e) {
        // Без сховища — хоча б спроба одразу (наложка), як було в 1.0.37.
        if (!payment || payment === "cash") fireUpsell(rec);
      }
    } catch (error) {
      console.error("[Upsell event error]", error);
    }
  };

  /* Відкладений допродаж. Викликається на кожній сторінці (DOMContentLoaded).
     Наложка — подія одразу. Картка — після підтвердженої оплати: на «дякуємо»
     rbPaidGate питає бекенд 5 хвилин, деінде — один раз; без секції 9 — лише
     на «дякуємо», як і покупка. Протухлий запис (секція 9: 24 год) —
     прибираємо мовчки. */
  var fireUpsellWhenPaid = (onThanksPage) => {
    var raw = null;
    try {
      raw = localStorage.getItem(UPSELL_PENDING_KEY);
    } catch (e) {
      return;
    }
    if (!raw) return;
    var rec = null;
    try {
      rec = JSON.parse(raw);
    } catch (e) {}
    var drop = () => {
      try {
        localStorage.removeItem(UPSELL_PENDING_KEY);
      } catch (e) {}
    };
    if (!rec || !rec.eventId) return drop();
    var gate = window.rbPaidGate;
    if (gate && gate.isExpired(rec.ts)) return drop();
    var fire = () => {
      // Інша вкладка могла вже відправити цей допродаж.
      if (localStorage.getItem(UPSELL_PENDING_KEY) !== raw) return;
      drop();
      try {
        fireUpsell(rec);
      } catch (error) {
        console.error("[Upsell event error]", error);
      }
    };
    if (!rec.payment || rec.payment === "cash") fire();
    else if (gate) gate.whenPaid(rec.orderId, fire);
    else if (onThanksPage) fire();
  };

  // --- GOOGLE ХЕЛПЕР ---
  var getGaClientId = () => {
    var gaCookie = getCookie("_ga");
    if (!gaCookie) return "unknown";
    var parts = gaCookie.split(".");
    return parts.length >= 4 ? parts.slice(2).join(".") : gaCookie;
  };

  // session_id из cookie потока G-GNEFTDXVHT — без него серверные события
  // (view_cart, begin_checkout, view_item…) не склеиваются с сессией в GA4 и
  // остаются без источника / лендинга. Форматы: GS1.1.<sid>.<n>… и
  // GS2.1.s<sid>$o<n>$g…
  var getGaSessionId = () => {
    var c = getCookie("_ga_GNEFTDXVHT");
    if (!c) return null;
    var m = /^GS2\.\d+\.(.*)$/.exec(c);
    if (m) {
      var seg = m[1].split("$").find((s) => s.charAt(0) === "s");
      var sid = seg ? seg.slice(1) : "";
      return /^\d+$/.test(sid) ? sid : null;
    }
    var parts = c.split(".");
    return parts.length > 2 && /^\d+$/.test(parts[2]) ? parts[2] : null;
  };

  var sendToGoogle = (endpoint, payload) => {
    var sessionId = getGaSessionId();
    if (sessionId && Array.isArray(payload.events)) {
      payload.events.forEach((ev) => {
        ev.params = ev.params || {};
        if (ev.params.session_id == null) ev.params.session_id = sessionId;
        if (ev.params.engagement_time_msec == null)
          ev.params.engagement_time_msec = 1;
      });
    }
    fetch(GOOGLE_URL + endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch((err) => console.error(`[Google Server Error]`, err));
  };

  // --- GOOGLE: view_item_list (каталог: season-sale или products?tfc…) ---
  var shouldSendViewItemList = () => {
    var u = window.location.href.toLowerCase();
    if (u.indexOf("season-sale") !== -1) return true;
    return u.indexOf("products") !== -1 && u.indexOf("tfc") !== -1;
  };

  /** item_list_id из data-elem-id, item_list_name из .tn-atom у активной вкладки (.activechange) */
  // var getViewItemListMetaFromDom = () => {
  //   var el = document.querySelector(
  //     ".t396__elem.tn-elem.activechange[data-elem-id]",
  //   );
  //   if (!el) {
  //     return { item_list_id: "sales", item_list_name: "sales" };
  //   }
  //   var listId = el.getAttribute("data-elem-id") || "sales";
  //   var atom = el.querySelector(".tn-atom");
  //   var listName = atom ? atom.textContent.trim() : "sales";
  //   if (!listName) listName = "sales";
  //   return { item_list_id: String(listId), item_list_name: listName };
  // };

  var getViewItemListMetaFromDom = () => {
    // Берем ID, который мы поймали в MutationObserver, или дефолтное значение
    var listId = lastActiveListId || "sales";

    // Ищем название в словаре. Если ID неизвестен — ставим "Other" или "sales"
    var listName = map_category_names[listId] || "sales";

    return {
      item_list_id: String(listId),
      item_list_name: listName,
    };
  };

  /** Карточки витрины Tilda: data-product-uid / SKU / название / цена */
  var collectStoreCardItemsForGa = () => {
    var items = [];
    var seen = {};
    var cards = document.querySelectorAll(".js-product.t-store__card");
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var uid =
        card.getAttribute("data-product-uid") ||
        card.getAttribute("data-product-lid") ||
        null;
      var skuEl = card.querySelector(".js-store-prod-sku, .js-product-sku");
      var skuRaw = skuEl ? skuEl.textContent : "";
      var skuMatch = String(skuRaw).match(/00-[\d-]+/);
      var sku = skuMatch ? skuMatch[0] : String(skuRaw).replace(/\s/g, "");

      var itemId = uid;
      if (!itemId && sku) {
        itemId = map_content_ids[sku] || sku;
      }
      if (!itemId) continue;

      var nameEl = card.querySelector(".js-store-prod-name, .js-product-name");
      var itemName = nameEl ? nameEl.textContent.trim() : "Product";

      var priceEl = card.querySelector(
        ".js-product-price, .js-store-prod-price-val",
      );
      var price = 0;
      if (priceEl) {
        var def = priceEl.getAttribute("data-product-price-def");
        if (def != null && def !== "") {
          price = Number(def) || 0;
        } else {
          var num = String(priceEl.textContent)
            .replace(/\s/g, "")
            .replace(",", ".");
          price = parseFloat(num) || 0;
        }
      }

      var key = String(itemId);
      if (seen[key]) continue;
      seen[key] = true;
      items.push({
        item_id: String(itemId),
        item_name: itemName,
        currency: "UAH",
        price: price,
        quantity: 1,
      });
    }
    return items;
  };

  var viewItemListDebounceTimer = null;
  var sendViewItemListToGoogle = () => {
    if (!shouldSendViewItemList()) return;
    var listMeta = getViewItemListMetaFromDom();
    var gaItems = collectStoreCardItemsForGa();
    if (gaItems.length === 0) return;
    var vilEventId = generateEventId("vil");
    // var listValue = gaItems.reduce(function (acc, it) {
    //   return acc + (Number(it.price) || 0);
    // }, 0);
    sendToGoogle("view_item_list", {
      client_id: getGaClientId(),
      event_id: vilEventId,
      event_time: Math.floor(Date.now() / 1000),
      event_source_url: window.location.href,
      action_source: "website",
      events: [
        {
          name: "view_item_list",
          params: {
            item_list_id: listMeta.item_list_id,
            item_list_name: listMeta.item_list_name,
            currency: "UAH",
            // value: listValue,
            items: gaItems,
          },
        },
      ],
    });
  };

  var scheduleViewItemList = () => {
    if (viewItemListDebounceTimer) {
      clearTimeout(viewItemListDebounceTimer);
    }
    viewItemListDebounceTimer = setTimeout(function () {
      viewItemListDebounceTimer = null;
      sendViewItemListToGoogle();
    }, 450);
  };

  var lastActiveListId = null; // Золотой стандарт: храним состояние (State) текущей вкладки
  var IGNORED_LIST_IDS = ["1721642533373", "1721642511756"]; // Базовые категории для исключения
  // Словарь категорий (Золотой стандарт: маппинг ID в названия)
  var map_category_names = {
    1721642633278: "обличчя",
    1721642633273: "обличчя",
    1721642670170: "сироватки",
    1721642670168: "сироватки",
    1721642670166: "крема",
    1721642670161: "крема",
    1721642652768: "під очі",
    1721642652766: "під очі",
    1721642652763: "Очищення та тонізація",
    1721642652759: "Очищення та тонізація",
    1721643384182: "НАБОРИ",
    1721643384178: "НАБОРИ",
    1721642670177: "тіло",
    1721642670176: "тіло",
    1721642823200: "скраби",
    1721642823197: "скраби",
    1721642823213: "антицелюліт",
    1721642823211: "антицелюліт",
    1721642823208: "зволоження",
    1721642823207: "зволоження",
    1721643384186: "сяйво",
    1721643384184: "сяйво",
    1721642823205: "Засмага",
    1721642823203: "Засмага",
    1721642670174: "волосся",
    1721642670172: "волосся",
  };
  /** Смена активной категории (класс activechange на вкладке T396) */
  var setupViewItemListActiveObserver = () => {
    if (!shouldSendViewItemList()) return;

    var obs = new MutationObserver(function (mutations) {
      for (var m = 0; m < mutations.length; m++) {
        var mu = mutations[m];
        if (mu.type !== "attributes" || mu.attributeName !== "class") {
          continue;
        }
        var t = mu.target;

        // Ловим элемент, который получил класс активности
        if (
          t &&
          t.classList &&
          t.classList.contains("t396__elem") &&
          t.classList.contains("tn-elem") &&
          t.classList.contains("activechange")
        ) {
          var currentListId = t.getAttribute("data-elem-id");

          // Проверяем: есть ли ID, изменился ли он с прошлого раза и не входит ли он в черный список
          if (
            currentListId &&
            currentListId !== lastActiveListId &&
            !IGNORED_LIST_IDS.includes(currentListId)
          ) {
            lastActiveListId = currentListId; // Запоминаем новую категорию

            // scheduleViewItemList использует debounce на 450мс.
            // Это нужно, чтобы дать скриптам Тильды время удалить старые товары из DOM и отрендерить новые.
            scheduleViewItemList();
          }
          return;
        }
      }
    });

    obs.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ["class"],
    });
  };

  // =========================================================================
  // 3. ПЕРЕХВАТЧИК PIXEL (INTERCEPTOR)
  // =========================================================================
  window.fbq = function (...args) {
    var [method, eventName, data = {}] = args;

    if (method === "track" && eventName === "AddToCart") {
      var content_id = null;
      if (data.content_ids) {
        var rawId = Array.isArray(data.content_ids)
          ? String(data.content_ids[0])
          : String(data.content_ids);
        content_id = /^\d+$/.test(rawId)
          ? rawId
          : contentIdForSku(skuFromName(rawId));
      }

      var itemValue = Number(data.value) || 0;
      var eventId = generateEventId("atc");

      sendToCapi("add_to_cart", {
        event_name: "AddToCart",
        event_time: Math.floor(Date.now() / 1000),
        event_id: eventId,
        event_source_url: window.location.href,
        action_source: "website",
        user_data: getUserDataFromStorage(),
        custom_data: {
          currency: "UAH",
          value: itemValue,
          content_type: "product",
          content_ids: content_id ? [content_id] : [],
          contents: content_id
            ? [{ id: content_id, quantity: 1, item_price: itemValue }]
            : [],
        },
      });

      var atcUser = getUserDataFromStorage();
      sendToTikTok(
        "AddToCart",
        {
          contents: content_id
            ? [
                {
                  content_id: content_id,
                  content_name: data.content_name || "",
                  price: itemValue,
                  quantity: 1,
                },
              ]
            : [],
          value: itemValue,
          currency: "UAH",
        },
        {
          eventId: eventId,
          user: {
            email: atcUser.email,
            phone: atcUser.phone,
            external_id: getExternalId(atcUser.phone),
          },
          server: true,
        },
      );

      return dispatchEvent(
        "track",
        "AddToCart",
        {
          content_type: "product",
          content_ids: content_id ? [content_id] : [],
          contents: content_id
            ? [{ id: content_id, quantity: 1, item_price: itemValue }]
            : [],
          value: itemValue,
          currency: "UAH",
        },
        { eventID: eventId },
      );
    }

    // Блокируем стандартный Lead и InitiateCheckout, так как мы обрабатываем его сами через Vanilla JS
    if (method === "track" && eventName === "Lead") return;
    if (method === "track" && eventName === "InitiateCheckout") return;

    if (window.fbq.callMethod)
      return window.fbq.callMethod.apply(window.fbq, args);
    return originalFbq.apply(this, args);
  };

  for (var prop in originalFbq) {
    if (Object.prototype.hasOwnProperty.call(originalFbq, prop))
      window.fbq[prop] = originalFbq[prop];
  }
  window.fbq._isIntercepted = true;

  // =========================================================================
  // 4. ОСНОВНЫЕ СОБЫТИЯ СТРАНИЦЫ (DOMContentLoaded)
  // =========================================================================
  document.addEventListener("DOMContentLoaded", () => {
    var serverUserData = getUserDataFromStorage();

    // --- PAGEVIEW ---
    var pvEventId = generateEventId("pv");
    dispatchEvent("track", "PageView", {}, { eventID: pvEventId });
    sendToCapi("page_view", {
      event_name: "PageView",
      event_time: Math.floor(Date.now() / 1000),
      event_id: pvEventId,
      event_source_url: window.location.href,
      action_source: "website",
      user_data: serverUserData,
    });

    if (shouldSendViewItemList()) {
      setTimeout(function () {
        sendViewItemListToGoogle();
        setupViewItemListActiveObserver();
      }, 800);
    }

    // --- VIEWCONTENT ---
    // Лише шлях адреси, по сегментах і цілих словах у них. Раніше перевірялась
    // уся адреса разом із query, тож utm_campaign=CBO_TEST чи CREO_TESTING
    // вимикали ViewContent (Meta, CAPI, TikTok, GA4) на будь-якій сторінці
    // товару. Слово може мати цифри в кінці: thanks1, footer1.
    var isProductPage = () => {
      var segments = String(window.location.pathname || "/")
        .toLowerCase()
        .split("/")
        .filter(Boolean);
      if (!segments.length) return false;
      // Каталог /products (з фільтрами ?tfc… чи без), але не /products/tproduct/…
      if (segments.length === 1 && segments[0] === "products") return false;
      var excludes = [
        "gift-certificates",
        "b2b-partners",
        "about-us",
        "season-sale",
        "morning",
        "test",
        "testboard",
        "cosmetics-testing",
        "footer",
        "header",
        "thanks",
        "thx-claude",
        "showtockers",
      ];
      return !segments.some((seg) =>
        excludes.some((ex) =>
          new RegExp("(^|[-_])" + ex + "\\d*($|[-_])").test(seg),
        ),
      );
    };

    // Кнопка "#order:Назва [sku:…]=ціна:::image=…" -> товар.
    var productFromOrderButton = (btn) => {
      var mainPart = (btn.getAttribute("href") || "").split("#order:")[1];
      mainPart = mainPart ? mainPart.split(":::")[0] : "";
      try {
        mainPart = decodeURIComponent(mainPart);
      } catch (e) {}
      if (!mainPart) return null;
      var lastEq = mainPart.lastIndexOf("=");
      var price =
        lastEq !== -1 ? Number(mainPart.substring(lastEq + 1)) || 0 : 0;
      var name = (lastEq !== -1 ? mainPart.substring(0, lastEq) : mainPart)
        .split(/(?:\[sku:|\()/)[0]
        .trim();
      var sku = skuFromName(mainPart);
      return {
        id: contentIdForSku(sku),
        sku: sku,
        price: price,
        name: name || "Unknown Product",
      };
    };

    // Картка товару Тільди (t-store, t744, t762, t766) -> товар. Поле SKU
    // у t744 буває підписом ("Об'єм: 250 ml") — береться лише артикул із нього.
    var productFromCard = (card) => {
      var skuEl = card.querySelector(".js-product-sku, .js-store-prod-sku");
      var sku = (skuEl && skuToken(skuEl.textContent)) || "";
      var id =
        (sku && map_content_ids[sku]) ||
        card.getAttribute("data-product-uid") ||
        sku;
      if (!id) return null;
      var nameEl = card.querySelector(".js-product-name, .js-store-prod-name");
      // Ціна: data-product-price-def, запасний варіант — текст.
      var priceEl = card.querySelector(
        ".js-product-price, .js-store-prod-price-val",
      );
      var price = 0;
      if (priceEl) {
        var defPrice = priceEl.getAttribute("data-product-price-def");
        price = defPrice
          ? Number(defPrice) || 0
          : parseFloat(
              priceEl.textContent.replace(/\s/g, "").replace(",", "."),
            ) || 0;
      }
      return {
        id: String(id),
        sku: sku || null,
        price: price,
        name: (nameEl && nameEl.textContent.trim()) || "Unknown Product",
      };
    };

    // Який товар дивляться. Перша кнопка "#order:" на сторінці часто —
    // допродаж (SPF, тонер), а не товар сторінки. Порядок:
    //   1. editionuid в адресі — це номер товару в каталозі;
    //   2. картка товару на самій сторінці (не в поп-апі);
    //   3. перша кнопка "#order:" поза блоком «Разом купують» (класи з
    //      fbt / xcard / pair / comp(s) у предків — там лежать допродажі);
    //   4. артикул, що трапляється в кнопках найчастіше; порівну — перший;
    //   5. картка в поп-апі (t766 «#popup:addproduct…» — часто допродаж,
    //      напр. «Набор 3-х», тому лише коли кнопок немає), далі перша кнопка.
    // Ціна й назва — того самого товару.
    var XSELL_CLASS = /(^|[-_])(fbt|xcard|pair|comps?)([-_]|$)/;
    var inCrossSell = (el) => {
      for (
        var e = el.parentElement;
        e && e !== document.body;
        e = e.parentElement
      ) {
        var cls =
          typeof e.className === "string" ? e.className.split(/\s+/) : [];
        if (cls.some((c) => XSELL_CLASS.test(c))) return true;
      }
      return false;
    };

    var pickViewedProduct = () => {
      var cards = [];
      document
        .querySelectorAll(
          [
            ".t-store__product-snippet",
            ".t744 .js-product",
            ".t762 .js-product",
            ".t766 .js-product",
            ".t766__container",
          ].join(", "),
        )
        .forEach((el) => {
          var p = productFromCard(el);
          if (p) cards.push({ el: el, p: p });
        });
      var inPage = cards.filter((c) => !c.el.closest(".t-popup"));

      var buttons = [];
      document.querySelectorAll('a[href^="#order:"]').forEach((btn) => {
        var p = productFromOrderButton(btn);
        if (p) {
          p.xsell = inCrossSell(btn);
          buttons.push(p);
        }
      });

      // editionuid: ціна й назва — лише цього товару (за номером, далі за
      // артикулом через зворотний пошук). Не знайшли — 0 і без назви, а не
      // ціна й назва іншого товару сторінки.
      var edition = /[?&]editionuid=(\d+)/.exec(window.location.search || "");
      if (edition) {
        var eid = edition[1];
        var eidSku = skuForContentId(eid);
        var cardWith = (test) => {
          var c = cards.find(test);
          return c ? c.p : null;
        };
        var same =
          cardWith(
            (c) =>
              c.p.id === eid || c.el.getAttribute("data-product-uid") === eid,
          ) ||
          buttons.find((b) => b.id === eid) ||
          (eidSku &&
            (cardWith((c) => c.p.sku === eidSku) ||
              buttons.find((b) => b.sku === eidSku))) ||
          null;
        return {
          id: eid,
          price: same ? same.price : 0,
          name: same ? same.name : "Unknown Product",
        };
      }

      var firstOwn = buttons.find((b) => b.id && !b.xsell) || null;
      var counts = {};
      var topButton = null;
      buttons.forEach((b) => {
        if (!b.id) return;
        counts[b.id] = (counts[b.id] || 0) + 1;
      });
      buttons.forEach((b) => {
        if (b.id && (!topButton || counts[b.id] > counts[topButton.id]))
          topButton = b;
      });

      return (
        (inPage[0] && inPage[0].p) ||
        firstOwn ||
        topButton ||
        (cards[0] && cards[0].p) ||
        buttons[0] || { id: null, price: 0, name: "Unknown Product" }
      );
    };

    if (isProductPage()) {
      setTimeout(() => {
        var viewed = pickViewedProduct();
        var id = viewed.id;
        var price = viewed.price;
        var itemName = viewed.name;

        var contentIds = id ? [String(id)] : [];
        var vcEventId = generateEventId("vc");

        dispatchEvent(
          "track",
          "ViewContent",
          {
            content_type: "product",
            content_ids: contentIds,
            value: price,
            currency: "UAH",
          },
          { eventID: vcEventId },
        );

        sendToCapi("view_content", {
          event_name: "ViewContent",
          event_time: Math.floor(Date.now() / 1000),
          event_id: vcEventId,
          event_source_url: window.location.href, // Не забудьте здесь (и ниже) использовать getCurrentUrl() если функция добавлена!
          action_source: "website",
          user_data: serverUserData,
          custom_data: {
            currency: "UAH",
            value: price,
            content_type: "product",
            content_ids: contentIds,
          },
        });

        if (id) {
          sendToTikTok(
            "ViewContent",
            {
              contents: [
                {
                  content_id: String(id),
                  content_name: itemName,
                  price: price,
                  quantity: 1,
                },
              ],
              value: price,
              currency: "UAH",
            },
            { eventId: vcEventId },
          );
        }

        // --- Отправка Google view_item ---
        var gViEventId = generateEventId("gvi");
        sendToGoogle("view_item", {
          client_id: getGaClientId(),
          event_id: gViEventId,
          event_time: Math.floor(Date.now() / 1000),
          event_source_url: window.location.href,
          action_source: "website",
          events: [
            {
              name: "view_item",
              params: {
                currency: "UAH",
                value: price,
                items: [
                  {
                    item_id: String(id), // Отправится "null", если товар не найден (соответствует fallback-логике)
                    item_name: itemName,
                    currency: "UAH",
                    price: price,
                    quantity: 1,
                  },
                ],
              },
            },
          ],
        });
      }, 500);
    }

    // --- INITIATE CHECKOUT (Focus Event) ---
    // Флаг «оформление уже начато» живёт 30 минут (как сессия GA4). Раньше он
    // хранил "true" до покупки: кто начал оформление, ушёл и вернулся через день,
    // больше не давал begin_checkout / InitiateCheckout, и шаг недосчитывал
    // возвраты (purchase / begin_checkout вырос с ~79% до 85–89% к 4.11.2026).
    // Старое значение "true" не число — считается протухшим.
    var CHECKOUT_FLAG_TTL_MS = 30 * 60 * 1000;
    var checkoutAlreadyStarted = () => {
      var ts = Number(localStorage.getItem("fb_capi_initial_checkout"));
      return ts > 0 && Date.now() - ts < CHECKOUT_FLAG_TTL_MS;
    };

    var handleCheckoutFocus = (e) => {
      if (checkoutAlreadyStarted()) return;
      if (e.target.closest(".t706__orderform")) {
        try {
          var cart = JSON.parse(localStorage.getItem("tcart") || "{}");
          if (!cart.products || cart.products.length === 0) return;

          localStorage.setItem("fb_capi_initial_checkout", String(Date.now()));
          document.removeEventListener("focusin", handleCheckoutFocus);

          var parsedCart = parseTildaCartData(cart);
          if (parsedCart.content_ids.length === 0) {
            localStorage.removeItem("fb_capi_initial_checkout");
            return;
          }

          var icEventId = generateEventId("ic");
          var payload = {
            content_type: "product",
            content_ids: parsedCart.content_ids,
            contents: parsedCart.contents,
            value: parsedCart.value,
            currency: parsedCart.currency,
            num_items: parsedCart.num_items,
          };

          dispatchEvent("track", "InitiateCheckout", payload, {
            eventID: icEventId,
          });
          sendToCapi("initiate_checkout", {
            event_name: "InitiateCheckout",
            event_time: Math.floor(Date.now() / 1000),
            event_id: icEventId,
            event_source_url: window.location.href,
            action_source: "website",
            user_data: serverUserData,
            custom_data: payload,
          });

          sendToTikTok(
            "InitiateCheckout",
            {
              contents: tikTokContents(parsedCart),
              value: parsedCart.value,
              currency: parsedCart.currency,
            },
            {
              eventId: icEventId,
              user: {
                email: serverUserData.email,
                phone: serverUserData.phone,
                external_id: getExternalId(serverUserData.phone),
              },
              server: true,
            },
          );

          // GOOGLE begin_checkout
          var gBcEventId = generateEventId("gbc");
          sendToGoogle("begin_checkout", {
            client_id: getGaClientId(),
            event_id: gBcEventId,
            event_time: Math.floor(Date.now() / 1000),
            event_source_url: window.location.href,
            action_source: "website",
            events: [
              {
                name: "begin_checkout",
                params: {
                  currency: parsedCart.currency,
                  value: parsedCart.value,
                  items: parsedCart.ga_items,
                },
              },
            ],
          });
        } catch (error) {
          localStorage.removeItem("fb_capi_initial_checkout");
        }
      }
    };
    document.addEventListener("focusin", handleCheckoutFocus);

    // --- GOOGLE VIEW_CART (Оптимальное решение: наблюдение за <body>) ---
    // Не на странице благодарности: там корзину открывает блок апсела, а не
    // покупатель, и view_cart завышал шаг воронки (255 событий за 4.11.2026).
    var skipViewCart =
      window.location.href.includes("thanks") ||
      window.location.href.includes("thx-claude");
    var isCartOpen = false;
    var bodyObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === "class") {
          var hasCartClass = document.body.classList.contains(
            "t706__body_cartwinshowed",
          );

          if (hasCartClass && !isCartOpen) {
            isCartOpen = true; // Корзина открылась
            if (skipViewCart) return;

            setTimeout(() => {
              // Ждем 300мс для финального обновления localStorage 'tcart'
              var cart = JSON.parse(localStorage.getItem("tcart") || "{}");
              if (!cart.products || cart.products.length === 0) return;
              var parsedCart = parseTildaCartData(cart);

              var gVcEventId = generateEventId("gvcart");
              sendToGoogle("view_cart", {
                client_id: getGaClientId(),
                event_id: gVcEventId,
                event_time: Math.floor(Date.now() / 1000),
                event_source_url: window.location.href,
                action_source: "website",
                events: [
                  {
                    name: "view_cart",
                    params: {
                      currency: "UAH",
                      value: parsedCart.value,
                      items: parsedCart.ga_items,
                    },
                  },
                ],
              });
            }, 300);
          } else if (!hasCartClass && isCartOpen) {
            isCartOpen = false; // Корзина закрылась
          }
        }
      });
    });
    // Наблюдаем только за атрибутами <body> (0% нагрузки на процессор)
    bodyObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // --- ФИНАЛИЗАЦИЯ PURCHASE ---
    // Заказ с оплатой при получении: Purchase уходит на странице thanks, как и
    // раньше. Заказ с онлайн-оплатой: только после того, как бэкенд подтвердил,
    // что оплаченный заказ дошёл (секция 9) — иначе Purchase получали и те, кто
    // вернулся с платёжной страницы, не заплатив (8.5% событий в сентябре 2026).
    var onThanksPage =
      window.location.href.includes("thanks") ||
      window.location.href.includes("thx-claude");

    var firePendingPurchase = function (data) {
      try {
        var parsedCart = parseTildaCartData(data.cart);

        // Advanced Matching
        var pixelUserDataPurchase = {};
        if (data.external_id)
          pixelUserDataPurchase.external_id = data.external_id;
        if (data.phoneInput)
          pixelUserDataPurchase.ph = data.phoneInput.replace(/\D/g, "");
        if (data.emailInput)
          pixelUserDataPurchase.em = data.emailInput.toLowerCase().trim();
        if (data.firstNameInput)
          pixelUserDataPurchase.fn = data.firstNameInput.toLowerCase().trim();
        if (data.lastNameInput)
          pixelUserDataPurchase.ln = data.lastNameInput.toLowerCase().trim();
        if (data.cityInput)
          pixelUserDataPurchase.ct = data.cityInput.toLowerCase().trim();

        if (Object.keys(pixelUserDataPurchase).length > 0) {
          fbq("init", PIXEL_ID, pixelUserDataPurchase);
        }

        var payload = {
          content_type: "product",
          content_ids: parsedCart.content_ids,
          contents: parsedCart.contents,
          value: parsedCart.value,
          currency: parsedCart.currency,
          num_items: parsedCart.num_items,
        };

        dispatchEvent("track", "Purchase", payload, {
          eventID: data.eventId,
        });

        sendToCapi("purchase", {
          event_name: "Purchase",
          event_time: data.event_time,
          event_id: data.eventId,
          event_source_url: data.event_source_url,
          action_source: "website",
          user_data: {
            first_name: data.firstNameInput,
            last_name: data.lastNameInput,
            city: data.cityInput,
            email: data.emailInput,
            phone: data.phoneInput,
            fbc: data.fbc,
            fbp: data.fbp,
            client_user_agent: data.client_user_agent,
          },
          // Сервер (fb_capi_service, tildaMapper) бере value з `prodamount`
          // (нуль — з `amount`), а contents — з усіх рядків кошика. Даємо йому
          // ту саму суму після знижок і ті самі рядки (без видалених), що й
          // пікселю, — інакше браузерна й серверна копії однієї покупки
          // розходились би.
          cart: Object.assign({}, data.cart, {
            prodamount: parsedCart.value,
            amount: parsedCart.value,
            products: ((data.cart && data.cart.products) || []).filter(
              (p) => !(p && p.deleted === "yes"),
            ),
          }),
        });

        sendToTikTok(
          "Purchase",
          {
            contents: tikTokContents(parsedCart),
            value: parsedCart.value,
            currency: parsedCart.currency,
          },
          {
            eventId: data.eventId,
            eventTime: data.event_time,
            pageUrl: data.event_source_url,
            // Номер замовлення Тільди — той самий transaction_id, що в GA4.
            orderId: data.orderId,
            // ttclid на момент оформлення: онлайн-оплата підтверджується
            // пізніше, коли кука пікселя TikTok (24 год) могла вже зникнути.
            ttclid: data.ttclid,
            user: {
              email: data.emailInput,
              phone: data.phoneInput,
              external_id: data.external_id || getExternalId(data.phoneInput),
            },
            server: true,
          },
        );
      } catch (error) {
        console.error("Purchase processing error:", error);
      } finally {
        localStorage.removeItem("rb_meta_pending");
        localStorage.removeItem("fb_capi_initial_checkout");
      }
    };

    /* Заказ, спасённый на /payment-result: післяплата или оплаченный повторный
       счёт. Тильда о таком заказе не узнаёт, поэтому бэкенд его не подтвердит
       никогда и запись ждала бы вечно. Секция 15 отпускает её через
       `rbPaidGate` — единственный объект, общий у секций 3 и 9. */
    var firePendingFor = function (orderId) {
      var id = String(orderId || "");
      if (!id) return;
      var raw = null;
      try {
        raw = localStorage.getItem("rb_meta_pending");
      } catch (error) {
        return;
      }
      if (!raw) return;
      var data = null;
      try {
        data = JSON.parse(raw);
      } catch (error) {
        return;
      }
      if (!data || String(data.orderId || "") !== id) return;
      firePendingPurchase(data);
    };
    if (window.rbPaidGate) {
      window.rbPaidGate.firePendingFor = firePendingFor;
    }

    var pendingDataStr = localStorage.getItem("rb_meta_pending");
    if (pendingDataStr) {
      var pendingData = null;
      try {
        pendingData = JSON.parse(pendingDataStr);
      } catch (error) {
        localStorage.removeItem("rb_meta_pending");
      }

      var gate = window.rbPaidGate;
      var paidOnline =
        pendingData && pendingData.payment && pendingData.payment !== "cash";

      if (pendingData && (!paidOnline || !gate)) {
        // Наложенный платёж, запись старого формата или секция 9 не загрузилась.
        if (onThanksPage) firePendingPurchase(pendingData);
      } else if (pendingData && gate.isExpired(pendingData.ts)) {
        localStorage.removeItem("rb_meta_pending");
      } else if (pendingData) {
        gate.whenPaid(pendingData.orderId, function () {
          // Другая вкладка могла отправить это же событие, пока шла проверка.
          if (localStorage.getItem("rb_meta_pending") !== pendingDataStr) return;
          firePendingPurchase(pendingData);
        });
      }
    }

    // Відкладений допродаж (наложка — одразу, картка — після оплати).
    fireUpsellWhenPaid(onThanksPage);
  });

  // =========================================================================
  // 5. ГЛОБАЛЬНЫЙ СЛУШАТЕЛЬ ФОРМ ТИЛЬДЫ (ДЕЛЕГИРОВАНИЕ)
  // =========================================================================
  // Работает без jQuery, ловит всплывающие события от любых форм
  document.addEventListener("tildaform:aftersuccess", (e) => {
    var form = e.target;
    if (!form) return;

    // А. ЛОГИКА PURCHASE (Сохранение корзины)
    if (form.closest(".t706__orderform")) {
      try {
        // Живий кошик сторінки, а не його копія в localStorage: Тільда
        // зберігає копію не після кожної зміни. Промокод із посилання ?promo=
        // (підвал rec976910646) живе лише в пам'яті — 17.11.2026 на живому
        // сайті window.tcart показував 1 901 ₴ з кодом CART5, а localStorage
        // 2 001 ₴ без коду. aftersuccess Тільда шле до successEnd, який чистить
        // кошик, тож товари тут ще на місці; копія — бо successEnd його зітре.
        var liveCart = window.tcart;
        var cart =
          liveCart && Array.isArray(liveCart.products) && liveCart.products.length
            ? JSON.parse(JSON.stringify(liveCart))
            : JSON.parse(localStorage.getItem("tcart") || "{}");

        // Ищем ID транзакции в DataLayer
        var dl = window.dataLayer || [];
        var txId = null;
        for (let i = dl.length - 1; i >= 0; i--) {
          var x = dl[i] || {};
          txId =
            x?.ecommerce?.purchase?.actionField?.id ||
            x?.ecommerce?.transaction_id ||
            x?.transaction_id;
          if (txId) break;
        }

        var fallbackUuid =
          window.crypto && crypto.randomUUID
            ? crypto.randomUUID()
            : String(Date.now());
        var orderKey = txId ? String(txId) : cart.orderid || fallbackUuid;

        var phoneInput = form.querySelector("[type=tel]")?.value || "";

        if (isThanksUpsellOrder(form.id, window.location.pathname)) {
          sendUpsellEvents(cart, orderKey, phoneInput, form);
          // Попытка оформления закончилась (см. ниже).
          localStorage.removeItem("fb_capi_initial_checkout");
          return;
        }

        var eventId = orderKey + "_purchase";

        var dataObj = {
          cart,
          eventId,
          // Для проверки оплаты на странице thanks (секция 9).
          orderId: txId ? String(txId) : "",
          payment: String(
            form.querySelector('[name="paymentsystem"]:checked')?.value || "",
          ).toLowerCase(),
          ts: Date.now(),
          phoneInput: phoneInput,
          firstNameInput: form.querySelector("[name=name]")?.value || "",
          lastNameInput: form.querySelector("[name=surname]")?.value || "",
          cityInput: form.querySelector("[name=city]")?.value || "",
          emailInput: form.querySelector("[type=email]")?.value || "",
          event_time: Math.floor(Date.now() / 1000),
          fbc: getCookie("_fbc"),
          fbp: getCookie("_fbp"),
          event_source_url: window.location.href,
          client_user_agent: navigator.userAgent,
          external_id: getExternalId(phoneInput), // Безопасный вызов (phoneInput уже объявлен)
          // Для відкладеного Purchase TikTok (секція 4).
          ttclid:
            (window.rbTikTok &&
              window.rbTikTok.getTtclid &&
              window.rbTikTok.getTtclid()) ||
            "",
        };

        localStorage.setItem("rb_meta_pending", JSON.stringify(dataObj));
      } catch (err) {
        console.error("[Purchase save error]", err);
      }

      // Попытка оформления закончилась — следующая снова даст InitiateCheckout.
      // Раньше флаг снимал только firePendingPurchase, а с секцией 9 он для
      // онлайн-оплаты срабатывает лишь после подтверждённой оплаты: кто вернулся
      // с WayForPay не заплатив, больше никогда не попадал в InitiateCheckout.
      localStorage.removeItem("fb_capi_initial_checkout");
    }

    // Б. ЛОГИКА LEAD (Только на страницах b2b-partners)
    else if (
      window.location.href.includes("b2b-partners") ||
      window.location.href.includes("showtockers")
    ) {
      if (form.dataset.leadSent) return;
      form.dataset.leadSent = "true";

      var phoneInput =
        form.querySelector(".js-phonemask-result")?.value ||
        form.querySelector('[name="Phone"]')?.value ||
        "";
      var nameInput =
        form.querySelector(
          'input[name="name"], input[name="Name"], input[name="Input"]',
        )?.value || "";

      var leadPhone = phoneInput.replace(/\D/g, "");
      var leadName = nameInput.trim().toLowerCase();
      var leadEventId = generateEventId("l");

      var pixelUserDataLead = {};
      if (leadPhone) pixelUserDataLead.ph = leadPhone;
      if (leadName) pixelUserDataLead.fn = leadName;

      if (Object.keys(pixelUserDataLead).length > 0)
        fbq("init", PIXEL_ID, pixelUserDataLead);
      dispatchEvent("track", "Lead", {}, { eventID: leadEventId });

      var serverPayload = {
        event_name: "Lead",
        event_time: Math.floor(Date.now() / 1000),
        event_id: leadEventId,
        event_source_url: window.location.href,
        action_source: "website",
        user_data: getUserDataFromStorage(),
      };
      if (leadPhone) serverPayload.user_data.phone = leadPhone;
      if (leadName) serverPayload.user_data.fn = leadName;

      sendToCapi("lead", serverPayload);
    }
  });
})();

/* ===================== 4. TikTok Pixel ===================== */

!(function (w, d, t) {
  w.TiktokAnalyticsObject = t;
  var ttq = (w[t] = w[t] || []);
  ((ttq.methods = [
    "page",
    "track",
    "identify",
    "instances",
    "debug",
    "on",
    "off",
    "once",
    "ready",
    "alias",
    "group",
    "enableCookie",
    "disableCookie",
    "holdConsent",
    "revokeConsent",
    "grantConsent",
  ]),
    (ttq.setAndDefer = function (t, e) {
      t[e] = function () {
        t.push([e].concat(Array.prototype.slice.call(arguments, 0)));
      };
    }));
  for (var i = 0; i < ttq.methods.length; i++)
    ttq.setAndDefer(ttq, ttq.methods[i]);
  ((ttq.instance = function (t) {
    for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++)
      ttq.setAndDefer(e, ttq.methods[n]);
    return e;
  }),
    (ttq.load = function (e, n) {
      var r = "https://analytics.tiktok.com/i18n/pixel/events.js",
        o = n && n.partner;
      ((ttq._i = ttq._i || {}),
        (ttq._i[e] = []),
        (ttq._i[e]._u = r),
        (ttq._t = ttq._t || {}),
        (ttq._t[e] = +new Date()),
        (ttq._o = ttq._o || {}),
        (ttq._o[e] = n || {}));
      n = document.createElement("script");
      ((n.type = "text/javascript"),
        (n.async = !0),
        (n.src = r + "?sdkid=" + e + "&lib=" + t));
      e = document.getElementsByTagName("script")[0];
      e.parentNode.insertBefore(n, e);
    }));

  ttq.load("CVSFT93C77UF96PLUHKG");
  ttq.page();
})(window, document, "ttq");

/* TikTok events ride on section 3: every TikTok event is sent from the spot
   where the matching Meta event is sent, at the same moment and with the same
   event_id. So Purchase inherits the section 9 payment check — cash on the
   thank-you page, online only after the backend confirmed the paid order —
   instead of firing at cart submit for every order, paid or not, as the old
   Tilda block rec1285753511 did.

   AddToCart, InitiateCheckout and Purchase also get a server copy through the
   relay on our VPS (/var/www/webhooks/tiktok_capi/tt_capi.php, which holds the
   Events API token). TikTok merges the two copies by event_id. ViewContent is
   browser-only: it is the high-volume one and nobody optimises on it.

   The relay body carries what the pixel got: explicit value and currency (the
   relay used to sum contents, and contents can miss items or ignore cart
   discounts), the hashed external_id that Meta gets (last 10 phone digits),
   ttclid, and for Purchase the Tilda order number GA4 uses as transaction_id.

   ttclid: the TikTok pixel keeps its own `ttclid` cookie for 24 hours only, and
   an online payment can be confirmed later than that. So every page that opens
   with ?ttclid= saves it first-party for 28 days (cookie rb_ttclid +
   localStorage), and section 3 copies it into rb_meta_pending at checkout.

   GTM tag «ATC_TT» skips itself once `window.rbTikTok` exists. */
(function () {
  var RELAY_URL =
    "https://payment-handler.site/webhooks/tiktok_capi/tt_capi.php";
  var TTCLID_KEY = "rb_ttclid";
  var TTCLID_DAYS = 28;

  var sha256 = function (str) {
    try {
      if (!str || !window.crypto || !crypto.subtle) return Promise.resolve("");
      return crypto.subtle
        .digest("SHA-256", new TextEncoder().encode(str))
        .then(function (buf) {
          return Array.from(new Uint8Array(buf))
            .map(function (b) {
              return b.toString(16).padStart(2, "0");
            })
            .join("");
        })
        .catch(function () {
          return "";
        });
    } catch (e) {
      return Promise.resolve("");
    }
  };

  var normEmail = function (email) {
    var s = String(email || "")
      .trim()
      .toLowerCase();
    return s.indexOf("@") > 0 ? s : "";
  };

  /* TikTok wants E.164. Customers type 0671234567 or 380671234567. */
  var normPhone = function (phone) {
    var d = String(phone || "").replace(/\D/g, "");
    if (d.length === 10 && d.charAt(0) === "0") d = "38" + d;
    else if (d.length === 9) d = "380" + d;
    return d.length >= 11 ? "+" + d : "";
  };

  var getCookie = function (name) {
    var m = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
    if (!m) return undefined;
    try {
      return decodeURIComponent(m[1]);
    } catch (e) {
      return m[1];
    }
  };

  /* Meta's external_id (section 3: last 10 phone digits), hashed. A value that
     already is a SHA-256 hex stays as it is. */
  var hashExternalId = function (id) {
    var s = String(id == null ? "" : id).trim();
    if (/^[a-f0-9]{64}$/i.test(s)) return Promise.resolve(s.toLowerCase());
    return sha256(s);
  };

  var hashUser = function (user) {
    user = user || {};
    return Promise.all([
      sha256(normEmail(user.email)),
      sha256(normPhone(user.phone)),
      hashExternalId(user.external_id),
    ]).then(function (h) {
      return { email: h[0], phone: h[1], external_id: h[2] };
    });
  };

  /* ---------- ttclid ---------- */

  var cleanTtclid = function (v) {
    var s = String(v == null ? "" : v).trim();
    return s && s.length <= 500 && /^[^\s;,"'\\<>]+$/.test(s) ? s : "";
  };

  /* .robeauty.me for robeauty.me and www.robeauty.me; nothing on localhost or
     an IP, where a domain attribute would make the browser drop the cookie. */
  var cookieDomain = function () {
    var loc = window.location || {};
    var fromHref = /^https?:\/\/([^\/?#:]+)/i.exec(loc.href || "");
    var host = String(
      loc.hostname || (fromHref && fromHref[1]) || "",
    ).toLowerCase();
    if (host.indexOf(".") < 0 || /^[\d.]+$/.test(host)) return "";
    var p = host.split(".");
    var n =
      p.length > 2 &&
      p[p.length - 1].length === 2 &&
      /^(com|net|org|co|gov|edu)$/.test(p[p.length - 2])
        ? 3
        : 2;
    return "." + p.slice(-n).join(".");
  };

  var saveTtclid = function (v) {
    try {
      var domain = cookieDomain();
      document.cookie =
        TTCLID_KEY +
        "=" +
        encodeURIComponent(v) +
        "; max-age=" +
        TTCLID_DAYS * 24 * 60 * 60 +
        "; path=/; SameSite=Lax" +
        (domain ? "; domain=" + domain : "");
    } catch (e) {}
    try {
      window.localStorage.setItem(
        TTCLID_KEY,
        JSON.stringify({ v: v, ts: Date.now() }),
      );
    } catch (e) {}
  };

  /* A fresh click (?ttclid= in this page's address) wins over a stored one. */
  var captureTtclid = function () {
    try {
      var loc = window.location || {};
      var query =
        loc.search != null
          ? loc.search
          : String(loc.href || "").replace(/^[^?]*/, "").replace(/#.*$/, "");
      var m = /[?&]ttclid=([^&#]*)/.exec(query);
      if (!m) return;
      var v = m[1];
      try {
        v = decodeURIComponent(v);
      } catch (e) {}
      v = cleanTtclid(v);
      if (v) saveTtclid(v);
    } catch (e) {}
  };

  /* rb_ttclid (cookie, then localStorage) -> the pixel's own ttclid cookie ->
     sessionStorage tt_adInfo, which the pixel fills from the ad click. */
  var getTtclid = function () {
    var v = cleanTtclid(getCookie(TTCLID_KEY));
    if (v) return v;
    try {
      var saved = JSON.parse(
        window.localStorage.getItem(TTCLID_KEY) || "null",
      );
      if (
        saved &&
        typeof saved.ts === "number" &&
        Date.now() - saved.ts < TTCLID_DAYS * 24 * 60 * 60 * 1000
      ) {
        v = cleanTtclid(saved.v);
        if (v) return v;
      }
    } catch (e) {}
    v = cleanTtclid(getCookie("ttclid"));
    if (v) return v;
    try {
      var info = JSON.parse(
        window.sessionStorage.getItem("tt_adInfo") || "null",
      );
      if (info && typeof info === "object") {
        v = cleanTtclid(info.ttclid || info.callback);
        if (v) return v;
      }
    } catch (e) {}
    return "";
  };

  captureTtclid();

  /* data:  { contents: [{ content_id, content_name, price, quantity }],
              value, currency }
     opts:  { eventId, user: { email, phone, external_id } (plain), server,
              eventTime, pageUrl, orderId, ttclid } */
  var track = function (event, data, opts) {
    data = data || {};
    opts = opts || {};
    var contents = (data.contents || []).filter(function (c) {
      return c && c.content_id;
    });
    var currency = data.currency || "UAH";
    var eventTime = opts.eventTime || Math.floor(Date.now() / 1000);
    var pageUrl = opts.pageUrl || window.location.href;

    return hashUser(opts.user)
      .then(function (hashed) {
        var identity = {};
        if (hashed.email) identity.email = hashed.email;
        if (hashed.phone) identity.phone_number = hashed.phone;
        if (hashed.external_id) identity.external_id = hashed.external_id;
        if (identity.email || identity.phone_number || identity.external_id) {
          ttq.identify(identity);
        }

        var props = { contents: contents, currency: currency };
        if (contents.length) props.content_type = "product";
        if (typeof data.value === "number" && data.value >= 0) {
          props.value = data.value;
        }
        ttq.track(event, props, { event_id: opts.eventId });

        if (!opts.server) return;
        var ttclid = cleanTtclid(opts.ttclid) || getTtclid();
        // value / currency: the same numbers the pixel got. The relay sums
        // contents only when value is missing (older bundles).
        fetch(RELAY_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            event: event,
            event_id: opts.eventId,
            event_time: eventTime,
            value: props.value,
            currency: currency,
            order_id: opts.orderId ? String(opts.orderId) : undefined,
            ttclid: ttclid || undefined,
            context: {
              page: { url: pageUrl },
              user_agent: navigator.userAgent,
            },
            user: {
              email: hashed.email || undefined,
              phone: hashed.phone || undefined,
              external_id: hashed.external_id || undefined,
              ttp: getCookie("_ttp"),
              ttclid: ttclid || undefined,
            },
            contents: contents.map(function (c) {
              return {
                content_id: String(c.content_id),
                content_name: c.content_name || "",
                price: Number(c.price) || 0,
                quantity: Number(c.quantity) || 1,
                currency: currency,
              };
            }),
          }),
          keepalive: true,
        }).catch(function () {});
      })
      .catch(function (e) {
        console.error("[TikTok]", event, e);
      });
  };

  window.rbTikTok = { track: track, getTtclid: getTtclid };
})();

/* ===================== 5. Save basket and user data ===================== */

(function () {
  var LS_KEY = "user_purchase_info";
  var TCART_KEY = "tcart";
  /** Основна корзина сайту (суфікс form…). */
  var MAIN_CART_FORM_NUMID = "665507684";
  /** Допродаж: сторінка з фрагментом у pathname; UTM ігноруються. */
  var UPSELL_PAGE_PATH_SNIPPETS = ["/thanks", "/thx-claude"];
  /** Форма окремої корзини допродажу (суфікс id="form…"). */
  var UPSELL_CART_FORM_NUMID = "2235408313";

  /* ===== UTILS ===== */
  function safeParse(s) {
    try {
      return JSON.parse(s);
    } catch (e) {
      return null;
    }
  }
  function deepClone(o) {
    if (!o || typeof o !== "object") return null;
    try {
      return JSON.parse(JSON.stringify(o));
    } catch (e) {
      return null;
    }
  }
  function shallowExtend(target, src) {
    if (!target) target = {};
    if (src) {
      for (var k in src) {
        if (Object.prototype.hasOwnProperty.call(src, k)) target[k] = src[k];
      }
    }
    return target;
  }
  function escName(name) {
    return String(name || "")
      .replace(/\\/g, "\\\\")
      .replace(/"/g, '\\"');
  }

  /* ===== STORAGE ===== */
  function readBundle() {
    var raw = safeParse(localStorage.getItem(LS_KEY));
    return raw && typeof raw === "object" ? raw : {};
  }
  function readTcart() {
    return safeParse(localStorage.getItem(TCART_KEY));
  }
  function notifyUpdated() {
    try {
      document.dispatchEvent(new CustomEvent("upi:user_purchase_updated"));
    } catch (e) {}
  }
  //   временная функция для тех у кого уже сохранено в локальном хранилище способ оплаты (добавлено 22.05.26)
  function migrateRemovePaymentOption() {
    try {
      var b = readBundle();
      if (b.user_info && "payment_option" in b.user_info) {
        delete b.user_info.payment_option;
        localStorage.setItem(LS_KEY, JSON.stringify(b));
      }
    } catch (e) {}
  }

  /* ===== TRANSACTION ID =====
     Беремо з dataLayer останній покупковий ID.
     Формат від нашого GTM: "123456:0123456789".
     Фолбек — tcart.orderid. */
  function getGtmTransactionId() {
    try {
      var dl = window.dataLayer || [];
      for (var i = dl.length - 1; i >= 0; i--) {
        var x = dl[i];
        if (!x || typeof x !== "object") continue;
        var eco = x.ecommerce;
        var id =
          (eco &&
            eco.purchase &&
            eco.purchase.actionField &&
            eco.purchase.actionField.id) ||
          (eco && eco.transaction_id) ||
          (eco && eco.transactionId) ||
          x.transaction_id ||
          x.transactionId;
        if (
          String(x.event || "").toLowerCase() === "purchase" &&
          eco &&
          eco.transaction_id
        ) {
          id = eco.transaction_id;
        }
        if (id) return String(id);
      }
    } catch (e) {}
    return "";
  }
  function buildOrderMeta(tcart) {
    var txFull =
      getGtmTransactionId() ||
      (tcart && tcart.orderid ? String(tcart.orderid) : "");
    var orderIdVisible = "";
    if (txFull) {
      var parts = txFull.split("-");
      orderIdVisible = parts.length > 1 ? parts[1] : parts[0];
    }
    return { transaction_id: txFull, order_id_visible: orderIdVisible };
  }

  /* ===== DOM ENRICHMENT =====
     tcart не містить img/url, тому докручуємо їх з відкритої корзини
     на момент aftersuccess: знаходимо рядок за SKU (в назві в [sku:…]). */
  function extractSkuFromTitle(text) {
    if (!text || typeof text !== "string") return "";
    var m = text.match(/\[sku:\s*([^\]]+)\]/i);
    return m && m[1] ? String(m[1]).trim() : "";
  }
  function parseBgImageUrl(style) {
    if (!style || typeof style !== "string") return "";
    var m = style.match(/background-image\s*:\s*url\s*\(\s*['"]?([^'")]+)/i);
    return m && m[1]
      ? String(m[1])
          .replace(/^['"]|['"]$/g, "")
          .trim()
      : "";
  }
  function extractRecid(href) {
    if (!href || typeof href !== "string") return "";
    var m = href.match(/#rec(\d+)/i) || href.match(/[?&#]rec[=:/]?(\d+)/i);
    return m && m[1] ? m[1] : "";
  }
  function collectMainCartDomRows() {
    var box = document.querySelector(".t706__cartwin-products");
    if (!box) return [];
    var nodes = box.querySelectorAll(".t706__product");
    var out = [];
    for (var i = 0; i < nodes.length; i++) {
      var row = nodes[i];
      var a = row.querySelector(".t706__product-title a[href]");
      var imgEl = row.querySelector(".t706__product-imgdiv");
      var href = a ? (a.getAttribute("href") || "").trim() : "";
      var title = a ? String(a.textContent || "").trim() : "";
      var img = "";
      if (imgEl) {
        img = parseBgImageUrl(imgEl.getAttribute("style") || "");
        if (!img) img = (imgEl.getAttribute("data-original") || "").trim();
      }
      out.push({
        url: href,
        img: img,
        title: title,
        sku: extractSkuFromTitle(title),
      });
    }
    return out;
  }
  function mergeRow(product, dom) {
    if (!product) return product;
    var p = deepClone(product) || product;
    if (!dom) return p;
    if (dom.img) p.img = dom.img;
    if (dom.url) {
      p.url = dom.url;
      var rid = extractRecid(dom.url);
      if (rid) p.recid = rid;
    }
    if (dom.title && !p.name) p.name = dom.title;
    return p;
  }
  function enrichProductsInfo(productsInfo) {
    if (
      !productsInfo ||
      !productsInfo.products ||
      !productsInfo.products.length
    )
      return productsInfo;
    var rows = collectMainCartDomRows();
    if (!rows.length) return productsInfo;
    var merged = deepClone(productsInfo);
    if (!merged || !merged.products) return productsInfo;
    var used = {};
    for (var i = 0; i < merged.products.length; i++) {
      var p = merged.products[i];
      var sku = extractSkuFromTitle(p.name);
      var idx = -1;
      if (sku) {
        for (var j = 0; j < rows.length; j++) {
          if (!used[j] && rows[j].sku === sku) {
            idx = j;
            break;
          }
        }
      }
      if (idx < 0) {
        for (var k = 0; k < rows.length; k++) {
          if (!used[k]) {
            idx = k;
            break;
          }
        }
      }
      if (idx >= 0) {
        used[idx] = true;
        merged.products[i] = mergeRow(p, rows[idx]);
      }
    }
    return merged;
  }

  /* ===== FORM READ ===== */
  function getField(form, name) {
    var sel = '[name="' + escName(name) + '"]';
    var els = form.querySelectorAll(sel);
    if (!els.length) return "";
    var el = els[0];
    if (el.type === "radio") {
      var c = form.querySelector(sel + ":checked");
      return c ? (c.value || "").trim() : "";
    }
    if (el.type === "checkbox") {
      var out = [];
      var boxes = form.querySelectorAll(sel + ":checked");
      for (var i = 0; i < boxes.length; i++) out.push(boxes[i].value);
      return out.join(", ");
    }
    return (el.value || "").trim();
  }
  function buildUserInfo(form) {
    if (!form) return null;
    var callOpt = getField(form, "CallOption");
    var cityEl = form.querySelector('[name="city"]');
    var addrEl = form.querySelector('[name="address"]');
    return {
      name: getField(form, "name"),
      surname: getField(form, "surname"),
      city: getField(form, "city"),
      city_ref: cityEl ? cityEl.getAttribute("data-ref") || "" : "",
      post_office: getField(form, "address"),
      post_office_ref: addrEl ? addrEl.getAttribute("data-ref") || "" : "",
      email: getField(form, "Email"),
      phone: getField(form, "phone"),
      call_user: callOpt.indexOf("Передзвоніть") !== -1,
    };
  }

  /* ===== PERSIST =====
     Запис відбувається лише після завершеного замовлення основної корзини. */
  function saveOrder(userInfo, productsInfo, orderMeta) {
    var prev = readBundle();
    var hasLines =
      productsInfo && productsInfo.products && productsInfo.products.length > 0;

    var next = {
      user_info: shallowExtend(
        shallowExtend({}, prev.user_info || {}),
        userInfo || {},
      ),
      last_purchase: deepClone(prev.last_purchase) || null,
    };

    if (hasLines) {
      next.last_purchase = {
        savedAt: new Date().getTime(),
        products_info: productsInfo,
        transaction_id: (orderMeta && orderMeta.transaction_id) || "",
        order_id_visible: (orderMeta && orderMeta.order_id_visible) || "",
      };
      next.products_info = deepClone(productsInfo);
    } else if (next.last_purchase && orderMeta) {
      next.last_purchase.transaction_id =
        orderMeta.transaction_id || next.last_purchase.transaction_id || "";
      next.last_purchase.order_id_visible =
        orderMeta.order_id_visible || next.last_purchase.order_id_visible || "";
    }

    localStorage.setItem(LS_KEY, JSON.stringify(next));
    notifyUpdated();
  }

  function isMainForm(form) {
    if (!form || form.tagName !== "FORM") return false;
    if (form.id === "form" + MAIN_CART_FORM_NUMID) return true;
    return false;
  }
  function mainForm() {
    return document.getElementById("form" + MAIN_CART_FORM_NUMID);
  }
  function resolveForm(e, jqData) {
    var d = e && e.detail && typeof e.detail === "object" ? e.detail : {};
    if (jqData && typeof jqData === "object")
      d = shallowExtend(shallowExtend({}, d), jqData);
    var fid = d.formId || d.formid || d.id || "";
    if (fid) {
      var byId = document.getElementById(
        "form" + String(fid).replace(/^form/i, ""),
      );
      if (byId) return byId;
    }
    if (e && e.target && e.target.closest) {
      var f = e.target.closest("form");
      if (f) return f;
    }
    return mainForm();
  }

  function pathnameLc() {
    try {
      return String(location.pathname || "").toLowerCase();
    } catch (e) {
      return "";
    }
  }
  function isThanksUpsellPage() {
    var p = pathnameLc();
    for (var i = 0; i < UPSELL_PAGE_PATH_SNIPPETS.length; i++) {
      var frag = String(UPSELL_PAGE_PATH_SNIPPETS[i] || "").toLowerCase();
      if (frag && p.indexOf(frag) !== -1) return true;
    }
    return false;
  }
  function isUpsellCartForm(form) {
    if (!form || form.tagName !== "FORM") return false;
    return form.id === "form" + UPSELL_CART_FORM_NUMID;
  }

  var _lastUpsellMergeAt = 0;
  var _lastUpsellMergeSig = "";

  /** Для допродажу — лише поточний tcart (останнє допзамовлення), без підмішування старих рядків. */
  function snapshotUpsellCartOnly() {
    var tc = deepClone(readTcart());
    if (!tc || !tc.products || !tc.products.length) return null;
    return enrichProductsInfo(tc);
  }

  function fingerprintProducts(products) {
    if (!products || !products.length) return "";
    var chunks = [];
    for (var i = 0; i < products.length; i++) {
      var p = products[i];
      chunks.push(
        String(p.name || "") +
          "|" +
          String(p.quantity != null ? p.quantity : 1) +
          "|" +
          String(p.amount != null ? p.amount : "") +
          "|" +
          String(p.price != null ? p.price : ""),
      );
    }
    return chunks.join("#");
  }

  /** Обʼєднати два products_info (рядики з addon додаються в хвіст), перерахувати суми та total. */
  function mergeUpsellIntoBase(basePi, addonPi) {
    var merged = deepClone(basePi);
    if (!merged) merged = {};
    var list =
      merged.products && merged.products.length
        ? deepClone(merged.products)
        : [];
    var add = addonPi && addonPi.products ? addonPi.products : [];
    for (var i = 0; i < add.length; i++) {
      var row = deepClone(add[i]);
      if (row) list.push(row);
    }
    merged.products = list;

    var t = 0;
    var j;
    for (j = 0; j < list.length; j++) {
      var pr = list[j];
      var q = pr.quantity != null ? Number(pr.quantity) : 1;
      if (isNaN(q) || q < 1) q = 1;
      var lineAmt = pr.amount != null ? Number(pr.amount) : NaN;
      if (isNaN(lineAmt)) lineAmt = pr.price != null ? Number(pr.price) * q : 0;
      if (isNaN(lineAmt)) lineAmt = 0;
      t += lineAmt;
    }
    merged.prodamount = t;
    merged.amount = t;
    merged.total = list.length;
    merged.updated = Math.floor(Date.now() / 1000);

    if (addonPi) {
      if (addonPi.currency) merged.currency = addonPi.currency;
      if (addonPi.currency_txt) merged.currency_txt = addonPi.currency_txt;
      if (addonPi.currency_txt_r)
        merged.currency_txt_r = addonPi.currency_txt_r;
      if (addonPi.currency_txt_l)
        merged.currency_txt_l = addonPi.currency_txt_l;
      if (addonPi.currency_sep) merged.currency_sep = addonPi.currency_sep;
      if (addonPi.currency_dec != null)
        merged.currency_dec = addonPi.currency_dec;
      if (addonPi.currency_side) merged.currency_side = addonPi.currency_side;
      if (!merged.settings && addonPi.settings)
        merged.settings = addonPi.settings;
    }

    return merged;
  }

  /**
   * Після успішного оформлення допродажу на pathname з /thanks.
   * user_info, savedAt, transaction_id / order_id_visible не змінюються.
   */
  function flushUpsellAppend() {
    var addon = snapshotUpsellCartOnly();
    if (!addon || !addon.products || !addon.products.length) return;

    var sig = fingerprintProducts(addon.products);
    var now = Date.now();
    if (sig && sig === _lastUpsellMergeSig && now - _lastUpsellMergeAt < 1200) {
      return;
    }
    _lastUpsellMergeSig = sig || String(now);
    _lastUpsellMergeAt = now;

    var prev = readBundle();
    var basePi = null;
    if (prev.last_purchase && prev.last_purchase.products_info) {
      basePi = deepClone(prev.last_purchase.products_info);
    } else if (prev.products_info) {
      basePi = deepClone(prev.products_info);
    }

    var mergedPi = mergeUpsellIntoBase(basePi || { products: [] }, addon);
    if (!mergedPi || !mergedPi.products || !mergedPi.products.length) return;

    var lpPrev = prev.last_purchase || {};
    var savedAtKeep =
      lpPrev.savedAt != null ? lpPrev.savedAt : new Date().getTime();

    var next = {
      user_info: shallowExtend({}, prev.user_info || {}),
      last_purchase: {
        savedAt: savedAtKeep,
        products_info: mergedPi,
        transaction_id:
          lpPrev.transaction_id != null ? String(lpPrev.transaction_id) : "",
        order_id_visible:
          lpPrev.order_id_visible != null
            ? String(lpPrev.order_id_visible)
            : "",
      },
      products_info: deepClone(mergedPi),
    };

    localStorage.setItem(LS_KEY, JSON.stringify(next));
    notifyUpdated();
  }

  function flushUpsellAppendChain() {
    flushUpsellAppend();
    setTimeout(flushUpsellAppend, 0);
    setTimeout(flushUpsellAppend, 150);
  }

  /** Знімок корзини для products_info: спочатку tcart, інакше попередній запис (Tilda часто очищує tcart до/в момент колбека). */
  function snapshotProductsInfo() {
    var pi = deepClone(readTcart());
    if (pi && pi.products && pi.products.length > 0)
      return enrichProductsInfo(pi);
    var prev = readBundle();
    if (prev.last_purchase && prev.last_purchase.products_info) {
      pi = deepClone(prev.last_purchase.products_info);
      if (pi && pi.products && pi.products.length > 0)
        return enrichProductsInfo(pi);
    }
    if (prev.products_info) {
      pi = deepClone(prev.products_info);
      if (pi && pi.products && pi.products.length > 0)
        return enrichProductsInfo(pi);
    }
    return null;
  }

  /** dataLayer / orderid у tcart зʼявляються після відправки форми — дописуємо ID кількома затримками. */
  function scheduleTransactionIdPatches() {
    var delays = [50, 250, 900, 2800];
    for (var k = 0; k < delays.length; k++) {
      (function (ms) {
        setTimeout(function () {
          try {
            var b = readBundle();
            var lp = b.last_purchase;
            if (!lp) return;
            var tc = readTcart();
            var meta = buildOrderMeta(tc);
            var tx = meta.transaction_id ? String(meta.transaction_id) : "";
            if (!tx) return;
            var vis = meta.order_id_visible
              ? String(meta.order_id_visible)
              : "";
            var needTx = tx !== String(lp.transaction_id || "");
            var needVis =
              !String(lp.order_id_visible || "") &&
              !!(vis || tx.indexOf("-") >= 0);
            if (!needTx && !needVis) return;
            lp.transaction_id = tx;
            if (vis) lp.order_id_visible = vis;
            else if (
              !String(lp.order_id_visible || "") &&
              tx.indexOf("-") >= 0
            ) {
              var p = tx.split("-");
              lp.order_id_visible = p.length > 1 ? p[1] : p[0];
            }
            b.last_purchase = lp;
            localStorage.setItem(LS_KEY, JSON.stringify(b));
            notifyUpdated();
          } catch (err) {}
        }, ms);
      })(delays[k]);
    }
  }

  /** Один цикл збереження: user_info + знімок корзини + мета замовлення (з dataLayer / tcart.orderid). */
  function flushOrderToStorage(form) {
    var userInfo = buildUserInfo(form);
    if (!userInfo) return;
    var tc = readTcart();
    var pi = snapshotProductsInfo();
    saveOrder(userInfo, pi, buildOrderMeta(tc));
  }

  function onAfterSuccess(form) {
    if (!form) return;

    if (isUpsellCartForm(form)) {
      if (isThanksUpsellPage()) {
        flushUpsellAppendChain();
      }
      return;
    }

    if (!isMainForm(form)) {
      return;
    }

    flushOrderToStorage(form);
    setTimeout(function () {
      flushOrderToStorage(form);
    }, 0);
    setTimeout(function () {
      flushOrderToStorage(form);
    }, 150);
    scheduleTransactionIdPatches();
  }

  /* ===== WIRING ===== */
  function bindJq() {
    if (typeof window.jQuery === "undefined") return;
    window
      .jQuery(document)
      .on(
        "tildaform:aftersuccess tildaform:afterpaymentsuccess",
        function (_e, data) {
          onAfterSuccess(resolveForm({ detail: data || {} }, data));
        },
      );
  }
  function init() {
    // migrateRemovePaymentOption(); // добавлено временно для пользователй у которых сохранена оплата (22.05.2026)
    bindJq();
    document.addEventListener("tildaform:aftersuccess", function (e) {
      onAfterSuccess(resolveForm(e));
    });
    document.addEventListener("tildaform:afterpaymentsuccess", function (e) {
      onAfterSuccess(resolveForm(e));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

/* ===================== 6. Visited pages -> webhook (product remarketing) ===================== */
/* Accumulates the pages a visitor viewed into a cookie, and pushes that list
   into a hidden `visited_pages` field on the cart forms so it rides along in
   the Tilda webhook. The backend matches it against product_mailing_rules:
   viewed a product page but didn't buy -> added to a SendPulse book. */
(function () {
  try {
    var COOKIE = "rb_vp";
    var FIELD = "visited_pages";
    var MAX_PAGES = 50; // keep the cookie small
    var TTL_DAYS = 30; // rolling window, matches remarketing intent
    // Main cart + thank-you-page upsell cart (see section 5).
    var CART_FORM_IDS = ["form665507684", "form2235408313"];

    function readCookie() {
      var m = document.cookie.match(/(?:^|;\s*)rb_vp=([^;]*)/);
      if (!m) return [];
      try {
        return decodeURIComponent(m[1]).split("|").filter(Boolean);
      } catch (e) {
        return [];
      }
    }
    function writeCookie(list) {
      var d = new Date();
      d.setDate(d.getDate() + TTL_DAYS);
      document.cookie =
        COOKIE +
        "=" +
        encodeURIComponent(list.join("|")) +
        ";path=/;expires=" +
        d.toUTCString() +
        ";SameSite=Lax";
    }
    function currentPage() {
      var host = "";
      var path = "";
      try {
        host = location.host || "";
      } catch (e) {}
      try {
        path = (location.pathname || "").replace(/\/+$/, "");
      } catch (e) {}
      return (host + path).toLowerCase();
    }

    // 1) Record the current page (deduped, capped). Runs on every page load.
    var page = currentPage();
    if (page) {
      var pages = readCookie();
      if (pages.indexOf(page) === -1) {
        pages.push(page);
        while (pages.length > MAX_PAGES) pages.shift();
        writeCookie(pages);
      }
    }

    // 2) Keep the hidden field on the cart forms in sync with the cookie, so
    //    Tilda serializes it into the webhook when the form is submitted.
    function ensureField() {
      var value = readCookie().join("|");
      for (var i = 0; i < CART_FORM_IDS.length; i++) {
        var f = document.getElementById(CART_FORM_IDS[i]);
        if (!f) continue;
        var input = f.querySelector('input[name="' + FIELD + '"]');
        if (!input) {
          input = document.createElement("input");
          input.type = "hidden";
          input.name = FIELD;
          f.appendChild(input);
        }
        input.value = value;
      }
    }

    function start() {
      ensureField();
      // The cart form markup is (re)rendered when the cart opens; refresh then.
      try {
        var mo = new MutationObserver(function () {
          ensureField();
        });
        mo.observe(document.body, {
          attributes: true,
          attributeFilter: ["class"],
        });
      } catch (e) {}
      // Safety net for any dynamic re-render the observer misses.
      setInterval(ensureField, 1000);
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", start);
    } else {
      start();
    }
  } catch (e) {}
})();

/* ===================== 7. Cart product links -> webhook (order email) ===================== */
/* Tilda's order webhook carries a product's name, image, price and quantity,
   but not its page URL — that only exists on `window.tcart.products[].url` in
   the browser. The order-confirmation email is sent server-side from that
   webhook (adblockers used to eat the /thanks fetch), so the missing links are
   pushed into a hidden `cart_products` field on the cart forms, exactly like
   `visited_pages` above. Backend: tilda-orders/src/order-email. */
(function () {
  try {
    var FIELD = "cart_products";
    // Main cart + thank-you-page upsell cart (see section 6).
    var CART_FORM_IDS = ["form665507684", "form2235408313"];

    function utmFrom(url) {
      if (!url) return "";
      var m = String(url).match(/[?&]utm_source=([^&#]+)/);
      return m ? m[1] : "";
    }

    /* Only what the webhook lacks — name/img/price all come from Tilda itself,
       so there is no point paying for them twice in a hidden field. */
    function buildPayload() {
      var cart = window.tcart;
      if (!cart || !cart.products || !cart.products.length) return "";
      var pageUtm = utmFrom(window.location.href);
      var items = [];
      for (var i = 0; i < cart.products.length; i++) {
        var p = cart.products[i] || {};
        items.push({
          id: p.sku || p.uid || "",
          link: p.url || "",
          utm: utmFrom(p.url) || pageUtm,
        });
      }
      try {
        return JSON.stringify(items);
      } catch (e) {
        return "";
      }
    }

    function ensureField() {
      var value = buildPayload();
      if (!value) return;
      for (var i = 0; i < CART_FORM_IDS.length; i++) {
        var f = document.getElementById(CART_FORM_IDS[i]);
        if (!f) continue;
        var input = f.querySelector('input[name="' + FIELD + '"]');
        if (!input) {
          input = document.createElement("input");
          input.type = "hidden";
          input.name = FIELD;
          f.appendChild(input);
        }
        input.value = value;
      }
    }

    function start() {
      ensureField();
      try {
        var mo = new MutationObserver(function () {
          ensureField();
        });
        mo.observe(document.body, {
          attributes: true,
          attributeFilter: ["class"],
        });
      } catch (e) {}
      // The cart contents can change without a class flip; same safety net as
      // section 6.
      setInterval(ensureField, 1000);
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", start);
    } else {
      start();
    }
  } catch (e) {}
})();

/* ===================== 9. Paid-only purchase events ===================== */
/* Tilda announces a purchase the moment the cart form is submitted — before the
   redirect to the payment page. GTM turns that announcement into the GA4
   purchase and the Google Ads conversions, so every abandoned or declined
   online payment was counted as a sale: 22% of GA4 purchases in September 2026
   had no order behind them.

   For online payment this section holds the announcement back and replays it,
   unchanged, once the backend confirms the paid order arrived (Tilda only
   delivers such an order to tilda-orders after payment). Cash-on-delivery
   orders are not touched: they always become orders, and they fire at submit
   exactly as before.

   Everything here fails open. If the hold cannot be set up, the payment method
   cannot be read or the held event cannot be stored, Tilda's announcement goes
   through at submit as it always did — a missed hold costs accuracy, a wrong
   one would cost a real purchase.

   Section 3 uses `window.rbPaidGate` to put the Meta Purchase behind the same
   confirmation. Backend: tilda-orders/src/order-status. */
(function () {
  try {
    var STATUS_URL =
      "https://payment-handler.site/api/tilda-orders/order-status";
    var HELD_KEY = "rb_held_purchase";
    // What the held announcement is called in dataLayer meanwhile. It keeps its
    // `ecommerce` payload — section 3 reads the order id from there — but no
    // GTM trigger listens for this name.
    var HELD_EVENT = "rb_purchase_submitted";
    // An unpaid WayForPay invoice expires well inside a day.
    var TTL_MS = 24 * 60 * 60 * 1000;
    // Seconds between checks while a thank-you page is open: 15 checks over
    // five minutes. 96% of paid orders reach the backend within 5 s of the
    // customer landing here, 98% within two minutes.
    var THANKS_SCHEDULE = [0, 2, 2, 2, 4, 5, 5, 10, 15, 15, 30, 30, 60, 60, 60];
    // This many failed checks with no answer at all means the backend cannot be
    // reached from this browser (adblock, outage).
    var UNREACHABLE_AFTER = 3;

    function isThanksPage() {
      var href = window.location.href;
      return href.indexOf("thanks") > -1 || href.indexOf("thx-claude") > -1;
    }

    function isExpired(ts) {
      return typeof ts === "number" && Date.now() - ts > TTL_MS;
    }

    /* Tilda's stat id is `T202609-1374965894`; the order itself is the digits. */
    function bareOrderId(raw) {
      var id = String(raw || "")
        .trim()
        .replace(/^T\d+-/i, "");
      return /^\d{6,12}$/.test(id) ? id : "";
    }

    /* One question to the backend: "paid", "unpaid" or "error". */
    function ask(id, cb) {
      var settled = false;
      var finish = function (answer) {
        if (settled) return;
        settled = true;
        cb(answer);
      };
      try {
        var ctl =
          typeof AbortController === "function" ? new AbortController() : null;
        var timer = setTimeout(function () {
          if (ctl) ctl.abort();
          finish("error");
        }, 8000);
        fetch(STATUS_URL + "?id=" + encodeURIComponent(id), {
          credentials: "omit",
          cache: "no-store",
          signal: ctl ? ctl.signal : undefined,
        })
          .then(function (r) {
            return r.ok ? r.json() : null;
          })
          .then(function (j) {
            clearTimeout(timer);
            if (!j || j.ok !== true) return finish("error");
            finish(j.exists ? "paid" : "unpaid");
          })
          .catch(function () {
            clearTimeout(timer);
            finish("error");
          });
      } catch (e) {
        finish("error");
      }
    }

    /* Calls `onPaid` once the order is confirmed, and otherwise never.

       On a thank-you page it keeps asking for five minutes; anywhere else it
       asks once, which is how a customer who paid but came back to another
       page still gets counted.

       Two cases cannot be verified, and on a thank-you page both let the
       purchase through, because that is what happened before this section
       existed: an order id that is not an order id, and a backend that never
       answered. A backend that did answer "unpaid" is never overridden. */
    // One poll per order, however many callers wait on it — the GTM release
    // below and the Meta Purchase in section 3 ask about the same order.
    var polls = {};

    function whenPaid(rawId, onPaid) {
      var onThanks = isThanksPage();
      var id = bareOrderId(rawId);
      if (!id) {
        if (onThanks) onPaid("unverifiable");
        return;
      }
      if (polls[id]) {
        polls[id].push(onPaid);
        return;
      }

      var waiting = (polls[id] = [onPaid]);
      var settle = function (how) {
        delete polls[id];
        for (var i = 0; i < waiting.length; i++) {
          try {
            waiting[i](how);
          } catch (e) {}
        }
      };

      var schedule = onThanks ? THANKS_SCHEDULE : [0];
      var attempt = 0;
      var errors = 0;
      var step = function () {
        ask(id, function (answer) {
          if (answer === "paid") return settle("paid");
          if (answer === "error") errors++;
          attempt++;
          if (onThanks && errors === attempt && errors >= UNREACHABLE_AFTER) {
            return settle("unverified");
          }
          if (attempt < schedule.length) {
            setTimeout(step, schedule[attempt] * 1000);
          } else {
            delete polls[id];
          }
        });
      };
      setTimeout(step, schedule[0] * 1000);
    }

    window.rbPaidGate = {
      whenPaid: whenPaid,
      isExpired: isExpired,
      releaseHeldFor: releaseHeldFor,
    };

    /* ---------- hold: Tilda's announcement at submit ---------- */

    function paysOnline() {
      var el =
        document.querySelector('.t706 input[name="paymentsystem"]:checked') ||
        document.querySelector('input[name="paymentsystem"]:checked');
      var value = el && el.value ? String(el.value).toLowerCase() : "";
      return value !== "" && value !== "cash";
    }

    /* The condition under which Tilda.sendEventToStatistics builds the
       `purchase` push (tilda-events-1.0), plus ours: paid online. */
    function shouldHold(page, price) {
      return (
        parseFloat(price) > 0 &&
        typeof page === "string" &&
        page.indexOf("/tilda/") > -1 &&
        page.indexOf("/payment/") > -1 &&
        !!window.tildaForm &&
        window.tildaForm.orderIdForStat > "" &&
        paysOnline()
      );
    }

    function storeHeld(push) {
      try {
        var id = push.ecommerce.purchase.actionField.id;
        if (!bareOrderId(id)) return false;
        localStorage.setItem(
          HELD_KEY,
          JSON.stringify({ id: String(id), ts: Date.now(), push: push }),
        );
        return true;
      } catch (e) {
        return false;
      }
    }

    /* Tilda pushes with `window.dataLayer.push(...)`, looked up at call time,
       so for the length of one synchronous call the pushes can be collected in
       a stand-in array and forwarded afterwards — with the purchase renamed.
       That avoids competing with GTM over `dataLayer.push`, which GTM replaces
       with its own function whenever it loads. */
    function wrap(original) {
      var wrapped = function (page, title, product, price) {
        var hold = false;
        try {
          hold = shouldHold(page, price);
        } catch (e) {}
        if (!hold) return original.apply(this, arguments);

        var real = window.dataLayer;
        var collected = [];
        window.dataLayer = collected;
        try {
          return original.apply(this, arguments);
        } finally {
          window.dataLayer = real || [];
          for (var i = 0; i < collected.length; i++) {
            var item = collected[i];
            var isPurchase =
              item &&
              item.event === "purchase" &&
              item.ecommerce &&
              item.ecommerce.purchase;
            if (isPurchase && storeHeld(item)) {
              var renamed = {};
              for (var k in item) {
                if (Object.prototype.hasOwnProperty.call(item, k)) {
                  renamed[k] = item[k];
                }
              }
              renamed.event = HELD_EVENT;
              window.dataLayer.push(renamed);
            } else {
              window.dataLayer.push(item);
            }
          }
        }
      };
      wrapped.__rbPaidGate = true;
      return wrapped;
    }

    /* tilda-events may load before or after this file, and assigns
       `Tilda.sendEventToStatistics = function…` either way. An accessor on the
       shared `window.Tilda` object wraps whatever is assigned, whenever. */
    function installHold() {
      var tilda = (window.Tilda = window.Tilda || {});
      var current = tilda.sendEventToStatistics;
      if (typeof current === "function" && current.__rbPaidGate) return;
      var active = typeof current === "function" ? wrap(current) : current;
      try {
        Object.defineProperty(tilda, "sendEventToStatistics", {
          configurable: true,
          enumerable: true,
          get: function () {
            return active;
          },
          set: function (fn) {
            active =
              typeof fn === "function" && !fn.__rbPaidGate ? wrap(fn) : fn;
          },
        });
      } catch (e) {
        if (typeof current === "function") {
          tilda.sendEventToStatistics = wrap(current);
        }
      }
    }

    /* ---------- release: once the order is confirmed ---------- */

    function readHeld() {
      try {
        var held = JSON.parse(localStorage.getItem(HELD_KEY) || "null");
        return held && held.id && held.push ? held : null;
      } catch (e) {
        return null;
      }
    }

    /* Tilda's announcement, pushed unchanged. The record is re-read first:
       another tab may have released it while this one was asking. */
    function pushHeld(id) {
      var now = readHeld();
      if (!now || now.id !== id) return;
      localStorage.removeItem(HELD_KEY);
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(now.push);
    }

    function releaseHeld() {
      var held = readHeld();
      if (!held) return;
      if (isExpired(held.ts)) {
        localStorage.removeItem(HELD_KEY);
        return;
      }
      whenPaid(held.id, function () {
        pushHeld(held.id);
      });
    }

    /* Released without asking the backend, for one order only. An order
       rescued on /payment-result — cash on delivery, or a retry invoice paid
       at WayForPay — never reaches tilda-orders, so `whenPaid` would wait for
       it forever. Section 15 is the only caller, and it asks only when it
       already knows this order is settled. */
    function releaseHeldFor(rawId) {
      var id = bareOrderId(rawId);
      if (!id) return;
      var held = readHeld();
      if (!held || bareOrderId(held.id) !== id) return;
      if (isExpired(held.ts)) {
        localStorage.removeItem(HELD_KEY);
        return;
      }
      pushHeld(held.id);
    }

    installHold();

    var onReady = function () {
      // In case something replaced the whole `window.Tilda` object meanwhile.
      installHold();
      releaseHeld();
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", onReady);
    } else {
      onReady();
    }
  } catch (e) {}
})();

/* ===================== 10. Bonus redemption in cart ===================== */
/* Дозволяє покупцеві списати власні бонуси просто в кошику, без дзвінка
   менеджеру — саме це досі пропонував telegram-бот.

   Знижка йде через `tcart.promocode.discountsum`, а не через ціни позицій.
   Тільда вміє абсолютну знижку сама: `tcart__calcPromocode` розмазує її по
   позиціях, рахує `prodamount_withdiscount` і кладе підсумок у `tcart.amount`,
   який і йде на оплату. Ціни товарів при цьому лишаються повними, тож
   аналітика по SKU не псується, а скрипт наборів (який переписує `p.price`
   з конфігу) нам не заважає і ми не заважаємо йому.

   Наслідок, який нам і потрібен: слот `tcart.promocode` один, тому бонуси і
   промокод взаємно виключні без жодного окремого правила.

   Бекенд: robeauty-api/services/kommo-service (`/bonus/request-code`,
   `/bonus/verify`). Сума знижки, яку бачить сервер, перераховується там
   заново — те, що лежить у `tcart`, редагується з консолі. */
(function () {
  try {
    var API = "https://payment-handler.site/kommo_service/bonus";
    var MIN_ORDER = 1500;
    var RESEND_SEC = 60;
    var LS_KEY = "robeauty_bonus_hold";

    /* Увімкнено для всіх з 22.10.2026. Вимикається на сервері
       (BONUS_REDEMPTION_ENABLED=false у kommo-service: кошик сам покаже
       «тимчасово недоступне»), а блок цілком ховається через
       `window.ROBEAUTY_BONUS_ENABLED = false` у коді сторінки Тільди. */
    function enabled() {
      return window.ROBEAUTY_BONUS_ENABLED !== false;
    }

    /* { id, amount: <грн>, code: "BONUS-<ref>", phone: <цифри номера> } або null.
       ref — випадковий, його видає сервер лише на правильний код: за
       порядковим id чужий кошик міг би послатися на чужий резерв.
       Тримаємо і в пам'яті, і в localStorage: `t_cart__applyPageSettings`
       обнуляє `tcart.promocode` на кожній ініціалізації кошика, тож знижку
       треба вміти наклеїти назад, а не поставити один раз. */
    var hold = null;
    var timer = null;
    var resendLeft = 0;
    /* Скільки кошик показує знижку після підтвердження коду. Сервер з
       19.10.2026 тримає резерв 48 годин (kommo-service, holdTtlMs) — щоб
       пізня оплата карткою ще знайшла його, — а кошик навмисно забуває свою
       копію за 44 хвилини, щоб ніхто не бачив знижку за резервом, який тим
       часом могли замінити чи використати. */
    var HOLD_MS = 44 * 60 * 1000;
    /* Наш показовий код у слоті промокоду. Строгий шаблон, а не /^BONUS-/:
       справжній промокод Тільди не мусить потрапити під зачистку. */
    var BONUS_CODE_RE = /^BONUS-[0-9A-Z]{12}$/i;
    function isBonusCode(code) {
      return BONUS_CODE_RE.test(String(code == null ? "" : code).trim());
    }
    var EXPIRED_NOTE = "Час резерву минув — підтвердьте номер ще раз.";
    /* Сума кошика нижче 1500 ₴ (або половина замало) — бонуси не діють, але
       резерв не знімаємо: покупець міг прибрати товар на мить. */
    var suspended = false;

    function num(v) {
      var n = parseFloat(String(v == null ? "" : v).replace(/\s/g, "").replace(",", "."));
      return isFinite(n) ? n : 0;
    }
    function round2(n) {
      return Math.round(n * 100) / 100;
    }

    function lsLoad() {
      try {
        var raw = localStorage.getItem(LS_KEY);
        if (!raw) return null;
        var v = JSON.parse(raw);
        // Резерви з 1.0.10 і раніше мали код BONUS-<id>, а до 1.0.14 — не
        // мали строку дії; такі просто забуваємо.
        if (!(v && v.id && v.amount > 0 && isBonusCode(v.code))) return null;
        if (!v.expiresAt || v.expiresAt < Date.now()) return null;
        // Замовлення з цим резервом уже пішло, і Тільда очистила кошик —
        // резерв належить замовленню, у новому кошику його не показуємо.
        if (v.submitted && storedCartEmpty()) return null;
        return v;
      } catch (e) {
        return null;
      }
    }
    function storedCartEmpty() {
      try {
        var c = JSON.parse(localStorage.getItem("tcart") || "null");
        if (!c || !c.products) return true;
        for (var i = 0; i < c.products.length; i++) {
          var p = c.products[i];
          if (p && p.deleted !== "yes" && p.name) return false;
        }
        return true;
      } catch (e) {
        return false;
      }
    }

    function lsSave(v) {
      try {
        if (v) localStorage.setItem(LS_KEY, JSON.stringify(v));
        else localStorage.removeItem(LS_KEY);
      } catch (e) {}
    }

    function cartWin() {
      return document.querySelector(".t706__cartwin");
    }
    /* Не через offsetParent: вікно кошика `position: fixed`, а в fixed-елемента
       offsetParent завжди null — така перевірка вважала кошик закритим
       назавжди, і блок не з'являвся ніколи. Тільда показує вікно класом
       `t706__cartwin_showed`; computed display — запасний варіант. */
    function cartOpen() {
      var w = cartWin();
      if (!w) return false;
      if (w.classList && w.classList.contains("t706__cartwin_showed")) return true;
      return window.getComputedStyle(w).display !== "none";
    }
    /* Усі пошуки — всередині вікна кошика: на сторінці «дякуємо» є ще одна
       форма кошика, і document.querySelector міг би взяти її поле. */
    function inCart(selector) {
      var w = cartWin();
      return w ? w.querySelector(selector) : null;
    }
    function prodAmount() {
      var c = window.tcart;
      return c && c.prodamount ? Number(c.prodamount) : 0;
    }
    function phoneValue() {
      var w = cartWin();
      var el = w && (w.querySelector('input[name="phone"]') || w.querySelector('input[type="tel"]'));
      return el ? String(el.value || "").trim() : "";
    }

    /* Лише цифри: маска показує той самий номер то з дужками, то без. */
    function phoneDigits() {
      return phoneValue().replace(/\D/g, "");
    }

    function call(name) {
      if (typeof window[name] === "function") {
        try {
          window[name]();
        } catch (e) {}
      }
    }
    /* Та сама послідовність, що й у скрипті наборів. Саме
       `tcart__updateTotalProductsinCartObj` викликає `tcart__calcPromocode`,
       тобто застосовує знижку й перераховує `tcart.amount`. */
    function redrawCart() {
      call("tcart__updateTotalProductsinCartObj");
      call("tcart__saveLocalObj");
      call("tcart__reDrawProducts");
      call("tcart__reDrawTotal");
      call("tcart__reDrawCartIcon");
    }

    /* Тільда не приймає незнайомий промокод — її сервер викидає його і
       рахує суму заново з цін товарів. Ціни товарів він бере з браузера
       (так працюють ціни наборів), тож бонус потрапляє в замовлення як
       знижені ціни позицій у момент оформлення (див. checkoutHook).

       Розкладаємо цілими гривнями, від найдорожчої позиції, не нижче
       1 ₴ за одиницю. Позиції на вагу (portion) і подарунки по 1 ₴ не
       чіпаємо. Якщо точно розкласти не виходить (усі позиції по 2+ шт.),
       знижка буде на кілька гривень меншою — і саме її показуємо, щоб
       кошик і оплата сходились до копійки. */
    /* Товари каталогу Тільди (картки магазину) сервер Тільди при оформленні
       звіряє з каталогом за `uid`/`lid` і відхиляє замовлення з іншою ціною:
       «The price of a product … has been changed» (22–25.10.2026). Позиції з
       кнопок «#order:… [sku:…]» таких id не мають і не звіряються ніколи
       (34 345 з 34 345 за 30 днів).

       Тож знижку кладемо спершу на «#order»-позиції, а якщо її треба
       покласти на позицію каталогу — у момент оформлення відправляємо таку
       позицію так само, як «#order»: без id каталогу, з SKU в назві
       (див. asOrderLine). Позицію каталогу без SKU не чіпаємо: без нього
       замовлення в Kommo не впізнало б товар. */
    function isCatalogueLine(p) {
      return !!(p && (p.uid || p.lid || p.gen_uid));
    }
    function priceIsOurs(p) {
      if (!p) return false;
      if (/sku:/i.test(String(p.name || ""))) return true;
      return isCatalogueLine(p) && !!String(p.sku || "").trim();
    }
    /* Позиція каталогу → вигляд «#order»-позиції. Тільки в tildapayment, у
       момент оформлення, і тільки для позицій, на які лягла знижка. */
    function asOrderLine(p) {
      if (!isCatalogueLine(p) || /sku:/i.test(String(p.name || ""))) return;
      var sku = String(p.sku || "").trim();
      if (!sku) return;
      p.name = String(p.name || "") + " [sku:" + sku + "]";
      p.lid = "";
      p.gen_uid = "";
      delete p.uid;
      delete p.part_uids;
      delete p.sku;
    }
    function cuttableLines(products) {
      var out = [];
      for (var i = 0; i < (products || []).length; i++) {
        var p = products[i];
        if (!p || p.deleted === "yes" || p.portion) continue;
        if (!priceIsOurs(p)) continue;
        var q = parseInt(p.quantity, 10) || 0;
        var price = num(p.price);
        if (q <= 0 || price <= 1) continue;
        out.push({ p: p, q: q, price: price });
      }
      /* Спершу «#order»-позиції (їх не треба перетворювати), далі за сумою. */
      out.sort(function (a, b) {
        var ca = isCatalogueLine(a.p) && !/sku:/i.test(String(a.p.name || "")) ? 1 : 0;
        var cb = isCatalogueLine(b.p) && !/sku:/i.test(String(b.p.name || "")) ? 1 : 0;
        return ca - cb || b.price * b.q - a.price * a.q;
      });
      return out;
    }
    function plan(products, want) {
      var target = Math.max(0, Math.floor(want));
      var rem = target;
      var cuts = [];
      var ls = cuttableLines(products);
      var byLine = [];
      for (var i = 0; i < ls.length && rem > 0; i++) {
        var unit = Math.min(Math.floor(ls[i].price - 1), Math.floor(rem / ls[i].q));
        byLine[i] = unit > 0 ? unit : 0;
        if (unit > 0) rem -= unit * ls[i].q;
      }
      /* Залишок, менший за кількість штук (7 ₴ на 3 тонери), кладемо на ОДНУ
         штуку: при оформленні вона йде окремим рядком (див. checkoutHook).
         Інакше покупець бачив «Списано 6 ₴, залишиться 1 бонус». */
      var extraAt = -1;
      if (rem > 0) {
        for (var j = 0; j < ls.length; j++) {
          if (Math.floor(ls[j].price - 1) - (byLine[j] || 0) >= rem) {
            extraAt = j;
            break;
          }
        }
      }
      for (var k = 0; k < ls.length; k++) {
        var u = byLine[k] || 0;
        var x = k === extraAt ? rem : 0;
        if (u > 0 || x > 0) cuts.push({ p: ls[k].p, unit: u, extra: x });
      }
      if (extraAt >= 0) rem = 0;
      return { applied: target - rem, cuts: cuts };
    }
    /* Набори «1=2» і «3=1» вже за ціною одного — бонуси на них не діють.
       Список SKU тримає сервер (kommo-service, BONUS_EXCLUDED_SKUS) і віддає
       в /availability уже нормалізованим. Половину рахуємо від решти
       кошика і знижку розкладаємо тільки по ній; поріг 1500 ₴ — від усього.
       Поки список не прийшов, вважаємо порожнім: сервер однаково не дасть
       більше, ніж належить, на підтвердженні коду. */
    var excludedSkus = {};
    /* `00-0003330` і `00-00003330` — той самий товар: нулі після дефіса не рахуються. */
    function normSku(raw) {
      var s = String(raw || "").replace(/\s+/g, "").toUpperCase();
      var m = s.match(/^([A-Z0-9]+)-0*(\d+)$/);
      return m ? m[1] + "-" + m[2] : s;
    }
    /* SKU позиції: поле `sku`, а якщо порожнє — з назви («… sku:00-00003666»). */
    function lineSku(p) {
      if (p && p.sku) return String(p.sku);
      var name = String((p && p.name) || "");
      var m = name.match(/sku:\s*([A-Za-z0-9-]+)/i) || name.match(/\(((?:KU|\d{2})-\d+)\)/i);
      return m ? m[1] : "";
    }
    function isExcluded(p) {
      var sku = lineSku(p);
      return !!sku && excludedSkus[normSku(sku)] === true;
    }
    function eligibleLines(products) {
      var out = [];
      for (var i = 0; i < (products || []).length; i++) {
        if (products[i] && !isExcluded(products[i])) out.push(products[i]);
      }
      return out;
    }
    /* Позиції для сервера: він сам відкидає набори і бере половину від решти. */
    function cartItems() {
      var c = window.tcart;
      var out = [];
      var ps = (c && c.products) || [];
      for (var i = 0; i < ps.length; i++) {
        var p = ps[i];
        if (!p || p.deleted === "yes") continue;
        out.push({ sku: lineSku(p), amount: num(p.amount) || num(p.price) * (parseInt(p.quantity, 10) || 0) });
      }
      return out;
    }

    function productsTotal(products) {
      var t = 0;
      for (var i = 0; i < (products || []).length; i++) {
        var p = products[i];
        if (!p || p.deleted === "yes") continue;
        t += num(p.amount) || num(p.price) * (parseInt(p.quantity, 10) || 0);
      }
      return round2(t);
    }
    /* Ті самі правила, що на сервері, але від поточного кошика: від 1500 ₴ і
       не більше половини того, що не набори. Повертає, скільки реально
       спишеться, або 0. */
    function planFor(products, amount) {
      if (productsTotal(products) < MIN_ORDER) return { applied: 0, cuts: [] };
      var ok = eligibleLines(products);
      return plan(ok, Math.min(amount, Math.floor(productsTotal(ok) * 0.5)));
    }
    function wanted(products) {
      if (!hold) return 0;
      return planFor(products, hold.amount).applied;
    }

    function clearSlot() {
      try {
        delete window.tcart.promocode;
      } catch (e) {
        window.tcart.promocode = undefined;
      }
    }
    /* Калькулятор знижок Тільди (`window.cartCalculator`, кошик 1.1) при
       активній знижці магазину й правилі «не сумувати з промокодом» ховає наш
       код у `appliedPromocode`, а коли знижка магазину стає меншою, сам
       повертає його в слот. Тож код треба знімати і звідти — так само робить
       скрипт промо-посилань сторінки. Сьогодні знижок магазину немає, але їх
       можуть увімкнути на розпродаж. */
    function forgetParked(test) {
      var cc = window.cartCalculator;
      var ap = cc && cc.appliedPromocode;
      if (!ap || !test(ap.promocode)) return false;
      cc.appliedPromocode = null;
      return true;
    }
    function slotHasBonus() {
      var pc = window.tcart && window.tcart.promocode;
      return !!(pc && isBonusCode(pc.promocode));
    }

    function dropDisplayedDiscount() {
      if (!hold) return;
      var code = hold.code;
      forgetParked(function (c) {
        return c === code;
      });
      var pc = window.tcart && window.tcart.promocode;
      if (pc && pc.promocode === code) {
        clearSlot();
        redrawCart();
      }
    }

    /* Резерв живий: є, і кошиковий строк ще не минув. */
    function liveHold() {
      return !!hold && !!hold.expiresAt && hold.expiresAt >= Date.now();
    }

    /* Наш код у слоті без живого резерву. Так буває, коли резерв минув, поки
       кошик був відкритий (раніше сторож обнуляв hold до того, як знімати
       код, і код лишався), або hold зник іншим шляхом. Тільда шле такий код
       на свій сервер, той відповідає «Promocode not found», і замовлення не
       проходить (7–8.11.2026, дві клієнтки). Знімаємо код і перемальовуємо:
       покупець бачить справжню суму. Повертає true, якщо щось зняли.
         quiet — лише перерахувати й зберегти кошик, без перемальовування
                 (у момент оформлення);
         any   — зняти й код живого резерву (бонуси в це замовлення не йдуть). */
    function dropDeadBonusCode(quiet, any) {
      var keep = !any && liveHold() ? hold.code : null;
      var dead = function (c) {
        return isBonusCode(c) && c !== keep;
      };
      forgetParked(dead);
      var pc = window.tcart && window.tcart.promocode;
      if (!pc || !dead(pc.promocode)) return false;
      clearSlot();
      if (quiet) {
        call("tcart__updateTotalProductsinCartObj");
        call("tcart__saveLocalObj");
      } else {
        redrawCart();
      }
      return true;
    }

    /* Кошиковий строк резерву минув: знімаємо знижку (поки hold ще стоїть —
       dropDisplayedDiscount звіряє код саме з ним), потім забуваємо резерв.
       На сервері не скасовуємо: новий підтверджений код однаково його замінить.
       Повертає true, якщо знижка була в кошику. */
    function expireHold(isErr) {
      var shown = slotHasBonus();
      dropDisplayedDiscount();
      hold = null;
      lsSave(null);
      view = "idle";
      suspended = false;
      if (dropDeadBonusCode()) shown = true;
      var f = inCart("form");
      if (f) setHiddenFields(f, null);
      setNote(EXPIRED_NOTE, !!isErr);
      return shown;
    }

    /* Показує знижку в кошику через `tcart.promocode` — тільки для показу:
       «Сума знижки» і «Сума до оплати» Тільда малює сама. До сервера
       Тільди цей промокод не доходить (див. checkoutHook). */
    function applyHold() {
      if (!hold || !window.tcart) return;
      var applied = wanted(window.tcart.products);
      if (applied <= 0) {
        if (!suspended) {
          suspended = true;
          dropDisplayedDiscount();
          render();
        }
        return;
      }
      suspended = false;
      hold.applied = applied;
      window.tcart.promocode = { promocode: hold.code, discountsum: applied };
      redrawCart();
      render();
    }

    /* ---------- перевірка резерву на сервері ---------- */

    /* Чи можна ще витратити цей резерв: живий і жодне замовлення його не
       забрало. Резерв зникає, коли покупець підтвердив код на іншому
       пристрої чи вкладці (новий код замінює старий) або вже оформив з ним
       замовлення. Кошик про це сам не знає — тож питаємо сервер.
       Відповідь: true / false, або null, якщо перевірити не вдалося. */
    function checkUsable(h, timeoutMs) {
      if (!h || !h.code) return Promise.resolve(false);
      var done = false;
      return new Promise(function (resolve) {
        var t = setTimeout(function () {
          if (!done) {
            done = true;
            resolve(null);
          }
        }, timeoutMs);
        post("/status", { ref: h.code })
          .then(function (res) {
            if (done) return;
            done = true;
            clearTimeout(t);
            resolve(res && res.ok ? !!res.usable : null);
          })
          .catch(function () {
            if (done) return;
            done = true;
            clearTimeout(t);
            resolve(null);
          });
      });
    }

    /* Резерв уже недійсний: прибираємо знижку, кажемо чому. На сервер нічого
       не шлемо — там його вже немає. */
    function dropStaleHold() {
      dropDisplayedDiscount();
      hold = null;
      suspended = false;
      lsSave(null);
      var f = inCart("form");
      if (f) setHiddenFields(f, null);
      view = "idle";
      setNote(
        "Бонуси вже використано або підтверджено на іншому пристрої — підтвердьте ще раз.",
        true,
      );
      render();
    }

    /* Тиха перевірка: коли кошик відкрили і коли вкладка знову на екрані. */
    var lastBackgroundCheck = 0;
    function backgroundCheck() {
      if (!hold || Date.now() - lastBackgroundCheck < 5000) return;
      lastBackgroundCheck = Date.now();
      var h = hold;
      checkUsable(h, 8000).then(function (usable) {
        if (usable === false && hold === h) dropStaleHold();
      });
    }

    /* Чи списання взагалі ввімкнене (на розпродаж його вимикають на сервері).
       Питаємо, коли кошик відкрили, не частіше ніж раз на хвилину. Вимкнене —
       показуємо «тимчасово недоступне» одразу, а не після того, як покупець
       ввів номер. Збій зв'язку вважаємо «ввімкнено»: сервер усе одно
       відповість «недоступне» на запит коду. */
    var available = true;
    var lastAvailabilityCheck = 0;
    function availabilityCheck() {
      if (Date.now() - lastAvailabilityCheck < 60000) return;
      lastAvailabilityCheck = Date.now();
      post("/availability", {})
        .then(function (res) {
          if (res && res.ok && res.excludedSkus && res.excludedSkus.length) {
            var next = {};
            for (var i = 0; i < res.excludedSkus.length; i++) next[normSku(res.excludedSkus[i])] = true;
            excludedSkus = next;
            if (hold) applyHold();
          }
          setAvailable(!(res && res.ok && res.enabled === false));
        })
        .catch(function () {});
    }
    function setAvailable(v) {
      if (v === available) return;
      available = v;
      if (!v && view === "code") view = "idle";
      if (!v) setNote("");
      render();
    }

    /* Перевірка на кнопці «Оформити». Ловимо клік (і submit — на випадок Enter)
       у фазі захоплення на document, тобто раніше за будь-які обробники
       Тільди; притримуємо, питаємо сервер і далі:
         - резерв живий → повторюємо клік, він проходить як звичайно;
         - резерв зник → не оформлюємо, прибираємо знижку, покупець бачить
           справжню суму і вирішує сам;
         - перевірити не вдалося → пропускаємо: блокувати покупку через збій
           зв'язку гірше, а такий рідкісний випадок сервер підхопить сам
           (резерв новішого коду або сповіщення менеджерам). */
    var passThroughUntil = 0;
    var checking = false;
    function stopEvent(e) {
      e.preventDefault();
      e.stopImmediatePropagation();
      e.stopPropagation();
    }
    function showBlock() {
      var el = inCart(".rb-redeem");
      if (el && el.scrollIntoView) el.scrollIntoView({ block: "center", behavior: "smooth" });
    }
    function interceptCheckout(e) {
      if (Date.now() < passThroughUntil) return;
      var t = e.target;
      var form = t && t.closest ? t.closest(".t706__orderform form") : null;
      if (!form) return;
      if (e.type === "click" && !(t.closest && t.closest(".t-submit"))) return;

      /* Живого резерву немає, а знижка ще в кошику: сторож не встиг (вкладка
         у фоні пригальмовує таймери, а сервер, що тримає резерв 48 годин,
         на /status відповів би «живий»). Не оформлюємо зі знижкою, за яку
         ніхто не спише бонуси: знімаємо її і кажемо чому. Наступний клік
         проходить зі справжньою сумою, або покупець підтверджує код ще раз.
         Зупиняємо, лише якщо код справді зійшов зі слоту: якби Тільда
         повернула його назад, кожен клік блокувався б і покупець не міг би
         оформити зовсім. Тоді клік іде далі, а код знімає обгортка оплати. */
      if (hold && !liveHold()) {
        if (expireHold(true) && !slotHasBonus()) {
          stopEvent(e);
          render();
          showBlock();
          return;
        }
        render();
      } else if (!hold && dropDeadBonusCode() && !slotHasBonus()) {
        stopEvent(e);
        setNote(EXPIRED_NOTE, true);
        render();
        showBlock();
        return;
      }
      if (!hold || suspended) return;

      e.preventDefault();
      e.stopImmediatePropagation();
      e.stopPropagation();
      if (checking) return;
      checking = true;

      var btn = form.querySelector(".t-submit");
      if (btn) btn.style.opacity = "0.6";
      var h = hold;
      checkUsable(h, 4000).then(function (usable) {
        checking = false;
        if (btn) btn.style.opacity = "";
        if (usable === false) {
          if (hold === h) dropStaleHold();
          showBlock();
          return;
        }
        /* Поки чекали на сервер (до 4 с), минув кошиковий строк резерву, з
           яким покупець натиснув «Оформити». Не повторюємо клік: знижку, яку
           він бачив, уже знято (тут або сторожем), і замовлення пішло б за
           повною ціною без жодного слова. Дивимось на сам h: сторож міг
           устигнути обнулити hold раніше за нас. */
        if (!(h.expiresAt >= Date.now())) {
          if (hold === h) expireHold(true);
          else setNote(EXPIRED_NOTE, true);
          render();
          showBlock();
          return;
        }
        // Живий (або не вдалося перевірити): пропускаємо саме цей повтор.
        passThroughUntil = Date.now() + 3000;
        if (btn) btn.click();
        else if (form.requestSubmit) form.requestSubmit();
      });
    }

    /* ---------- оформлення: знижка йде в ціни позицій ---------- */

    var HIDDEN_FIELDS = ["bonus_ref", "bonus_applied"];
    function formEl(f) {
      return f && f.nodeType === 1 ? f : f && f[0] && f[0].nodeType === 1 ? f[0] : null;
    }
    function setHiddenFields(form, values) {
      for (var i = 0; i < HIDDEN_FIELDS.length; i++) {
        var name = HIDDEN_FIELDS[i];
        var el = form.querySelector('input[name="' + name + '"]');
        if (values && values[name] != null) {
          if (!el) {
            el = document.createElement("input");
            el.type = "hidden";
            el.name = name;
            form.appendChild(el);
          }
          el.value = String(values[name]);
        } else if (el && el.parentNode) {
          el.parentNode.removeChild(el);
        }
      }
    }

    /* Чи піде в це замовлення бонусна знижка: живий резерв, не пауза, і є
       на що її покласти. Ті самі умови, що в applyToPayment нижче. */
    function willApply(tp) {
      if (!liveHold() || suspended || !tp || !tp.products || !tp.products.length) return false;
      return planFor(tp.products, hold.amount).applied > 0;
    }

    /* Остання страховка: бонусів у цьому замовленні не буде, а в копії кошика
       для сервера Тільди лишився наш код. Тільда переносить у tildapayment
       `tcart.promocode.promocode` і суму вже зі знижкою (`tcart.amount`);
       незнайомий код її сервер відхиляє — «Promocode not found», — і покупець
       застрягає на оформленні. Знімаємо код і знижку і повертаємо суму до
       оплати до повної: без цього Тільда відхилила б замовлення через суму
       або пропустила б знижку, за яку ніхто не спише бонуси. Зазвичай сюди не
       доходить: interceptCheckout зупиняє такий клік ще до Тільди, а обгортка
       оплати (wrapPayment) перебудовує tildapayment уже без коду. */
    function stripDeadBonusCode(tp) {
      if (!tp || !isBonusCode(tp.promocode)) return false;
      var disc = num(tp.discount);
      if (!(disc > 0) && tp.prodamount_withdiscount != null) {
        disc = Math.max(0, round2(num(tp.prodamount) - num(tp.prodamount_withdiscount)));
      }
      if (disc > 0) tp.amount = round2(num(tp.amount) + disc);
      else if (num(tp.amount_withoutdiscount) > num(tp.amount)) tp.amount = round2(num(tp.amount_withoutdiscount));
      delete tp.promocode;
      delete tp.discount;
      delete tp.prodamount_withdiscount;
      delete tp.amount_withoutdiscount;
      // Сума покупки для аналітики (dataLayer purchase) — та, що пішла.
      if (window.tildaForm) window.tildaForm.amountForStat = tp.amount;
      return true;
    }

    /* Викликається одразу після того, як Тільда зібрала
       `tildaForm.tildapayment` — копію кошика, яку вона серіалізує й шле на
       свій сервер. Міняємо саме цю копію, а не `tcart`: кошик, скрипт наборів
       і аналітика до останньої миті бачать звичайні ціни, а Тільда між збиранням
       і відправкою `tcart` більше не читає. */
    function applyToPayment(form) {
      form = formEl(form);
      if (!form) return;
      setHiddenFields(form, null);

      var tp = window.tildaForm && window.tildaForm.tildapayment;
      if (!tp) return;
      /* Сторож знімає прострочений резерв двічі на секунду, але вкладка у фоні
         пригальмовує таймери — тож перевіряємо ще раз у сам момент оформлення,
         щоб замовлення не пішло зі знижкою за резервом, якого вже немає. */
      if (!liveHold() || suspended || !tp.products || !tp.products.length) {
        stripDeadBonusCode(tp);
        return;
      }

      var prodBefore = productsTotal(tp.products);
      var pl = planFor(tp.products, hold.amount);
      if (pl.applied <= 0) {
        stripDeadBonusCode(tp);
        return;
      }

      // Усе, що в сумі до оплати понад товари (доставка), — до змін.
      var extra = round2(num(tp.amount) - (prodBefore - num(tp.discount)));

      for (var i = 0; i < pl.cuts.length; i++) {
        var c = pl.cuts[i];
        var p = c.p;
        var q = parseInt(p.quantity, 10) || 0;
        var base = round2(num(p.price) - c.unit);
        if (c.extra > 0 && q > 1) {
          // Одна штука з додатковою знижкою — окремим рядком того ж товару.
          var one = JSON.parse(JSON.stringify(p));
          one.quantity = 1;
          one.price = round2(base - c.extra);
          one.amount = one.price;
          asOrderLine(one);
          tp.products.splice(tp.products.indexOf(p) + 1, 0, one);
          p.quantity = q - 1;
          q = q - 1;
        } else if (c.extra > 0) {
          base = round2(base - c.extra);
        }
        p.price = base;
        p.amount = round2(base * q);
        asOrderLine(p);
      }
      var prodAfter = round2(prodBefore - pl.applied);
      tp.prodamount = prodAfter;
      tp.amount = round2(prodAfter + Math.max(0, extra));
      // Наш показовий промокод сервер Тільди однаково викине.
      delete tp.promocode;
      delete tp.discount;
      delete tp.prodamount_withdiscount;
      delete tp.amount_withoutdiscount;

      setHiddenFields(form, { bonus_ref: hold.code, bonus_applied: pl.applied });
      hold.submitted = true;
      lsSave(hold);
    }

    function markWrapped(fn) {
      fn.__rbRedeem = true;
      return fn;
    }
    function wrapPayment(orig) {
      return markWrapped(function () {
        var r = orig.apply(this, arguments);
        /* Тільда зібрала оплату з нашим кодом, а бонуси в це замовлення не
           підуть: прибираємо код із кошика (без перемальовування) і даємо
           Тільді зібрати оплату ще раз — суми, знижки магазину, доставку й
           суму для аналітики вона порахує сама, без нашої арифметики. Функція
           Тільди лише заново збирає tildapayment, тож другий виклик безпечний. */
        try {
          var tp = window.tildaForm && window.tildaForm.tildapayment;
          if (tp && isBonusCode(tp.promocode) && !willApply(tp)) {
            dropDeadBonusCode(true, true);
            r = orig.apply(this, arguments);
            /* Вікно кошика перемальовуємо вже після відправки: якщо Тільда
               відхилить замовлення з іншої причини, покупець має бачити
               справжню суму, а не стару знижку. */
            setTimeout(function () {
              call("tcart__reDrawProducts");
              call("tcart__reDrawTotal");
              call("tcart__reDrawCartIcon");
              if (!liveHold()) setNote(EXPIRED_NOTE, false);
              render();
            }, 0);
          }
        } catch (e) {
          if (window.console && console.warn) console.warn("[bonus] rebuild", e);
        }
        try {
          applyToPayment(arguments[0]);
        } catch (e) {
          if (window.console && console.warn) console.warn("[bonus] checkout", e);
        }
        try { if (typeof window.__rbPaymentSnapshot === "function") window.__rbPaymentSnapshot(arguments[0]); } catch (e) {}
        return r;
      });
    }
    /* `addPaymentInfoToForm` живе в tilda-forms-payments, який Тільда
       підвантажує ліниво — його може ще не бути, коли покупець натискає
       «Оформити». Тому, якщо функції ще немає, ловимо саме присвоєння. */
    function checkoutHook() {
      var tf = window.tildaForm;
      if (!tf) return;
      /* Перевіряємо саму властивість, а не прапорець «уже встановлено»:
         якщо Тільда перестворить tildaForm або перезапише властивість,
         пастку треба поставити знову, інакше оплата піде за повною ціною. */
      var d = Object.getOwnPropertyDescriptor(tf, "addPaymentInfoToForm");
      var cur = tf.addPaymentInfoToForm;
      if (typeof cur === "function") {
        if (!cur.__rbRedeem) tf.addPaymentInfoToForm = wrapPayment(cur);
      } else if (!(d && d.get && d.get.__rbRedeem)) {
        var held = cur;
        try {
          Object.defineProperty(tf, "addPaymentInfoToForm", {
            configurable: true,
            enumerable: true,
            get: markWrapped(function () {
              return held;
            }),
            set: function (fn) {
              held = typeof fn === "function" && !fn.__rbRedeem ? wrapPayment(fn) : fn;
            },
          });
        } catch (e) {}
      }
      /* Тільда кличе clearTCart, коли замовлення прийнято. Резерв тепер
         належить замовленню — у кошику його більше не показуємо (і на
         сервері не скасовуємо). */
      var clr = tf.clearTCart;
      if (typeof clr === "function" && !clr.__rbRedeem) {
        tf.clearTCart = markWrapped(function () {
          try {
            if (hold && hold.submitted) {
              hold = null;
              lsSave(null);
              view = "idle";
              suspended = false;
              setNote("");
            }
          } catch (e) {}
          return clr.apply(this, arguments);
        });
      }
    }

    /* Повідомляє сервер, що резерв більше не потрібен, — щоб бали одразу
       знову пропонувались на наступній спробі, а не через години. keepalive — щоб запит долетів, навіть якщо вкладку
       закривають. Відповідь не чекаємо: якщо запит загубиться, новий
       підтверджений код однаково замінить старий резерв. */
    function releaseOnServer(h) {
      if (!h || !h.code) return;
      try {
        fetch(API + "/cancel", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ref: h.code }),
          keepalive: true,
        }).catch(function () {});
      } catch (e) {}
    }

    function clearHold() {
      hold = null;
      suspended = false;
      lsSave(null);
      var f = inCart("form");
      if (f) setHiddenFields(f, null);
      if (window.tcart && window.tcart.promocode) {
        try {
          delete window.tcart.promocode;
        } catch (e) {
          window.tcart.promocode = undefined;
        }
        redrawCart();
      }
      render();
    }

    /* Промокод і бонуси живуть в одному слоті, тому поле промокоду при
       застосованих бонусах блокуємо — інакше Тільда просто перезапише нашу
       знижку своєю і покупець побачить не те, що очікував. */
    function syncPromoInput() {
      var input = inCart(".t-inputpromocode");
      var btn = inCart(".t-inputpromocode__btn");
      // Поки бонуси на паузі (кошик замалий), знижки немає — промокод можна.
      var lock = !!hold && !suspended;
      if (input) {
        input.disabled = lock;
        input.style.opacity = lock ? "0.5" : "";
        if (lock) input.value = "";
      }
      if (btn) {
        btn.style.pointerEvents = lock ? "none" : "";
        btn.style.opacity = lock ? "0.5" : "";
      }
    }

    function post(path, body) {
      return fetch(API + path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }).then(function (r) {
        return r.json();
      });
    }

    var REFUSAL_TEXT = {
      disabled: "Списання бонусів тимчасово недоступне.",
      bad_phone: "Перевірте номер телефону.",
      cart_too_small: "Бонуси діють від суми замовлення " + MIN_ORDER + " ₴.",
      only_excluded: "Бонуси не діють на набори «1=2» і «3=1».",
      no_bonuses: "На цьому номері немає доступних бонусів.",
      cooldown: "Новий код можна запросити за хвилину.",
      rate_limited: "Забагато спроб. Спробуйте пізніше.",
      send_failed: "Не вдалося надіслати код. Спробуйте ще раз.",
      bad_code: "Невірний код.",
      expired: "Термін дії коду закінчився — запросіть новий.",
      burned: "Забагато невірних спроб. Запросіть новий код.",
      not_found: "Спочатку запросіть код.",
      verify_failed: "Не вдалося перевірити код. Спробуйте ще раз за хвилину.",
    };
    function refusalText(key) {
      return REFUSAL_TEXT[key] || "Щось пішло не так. Спробуйте ще раз.";
    }

    /* ---------- інтерфейс ---------- */

    /* Префікс `rb-redeem`, не `rb-bonus`: `rb-bonus` уже зайнятий шкалою
       «До подарунка … залишилось» з іншого скрипту сайту. З тим самим
       класом ми знаходили її блок замість свого, писали в нього і
       перевизначали її стилі. Так само `data-rbr`, бо `data-rb` теж
       уже є на сторінці. */
    var STYLE_ID = "robeauty-redeem-style";
    function ensureStyle() {
      if (document.getElementById(STYLE_ID)) return;
      var s = document.createElement("style");
      s.id = STYLE_ID;
      s.textContent =
        ".rb-redeem{margin:0 0 15px;font-family:'CenturyGothic',Arial,sans-serif}" +
        ".rb-redeem *{box-sizing:border-box}" +
        ".rb-redeem__btn{display:block;width:100%;padding:14px 20px;border:1px solid #2e2e2e;" +
        "border-radius:15px;background:#fff;color:#2e2e2e;font:inherit;font-size:15px;cursor:pointer;" +
        "-webkit-appearance:none;appearance:none}" +
        ".rb-redeem__btn:disabled{opacity:.5;cursor:default}" +
        ".rb-redeem__btn--primary{background:#2e2e2e;color:#fff}" +
        ".rb-redeem__row{display:flex;gap:8px;margin-top:8px}" +
        ".rb-redeem__row .rb-redeem__btn{width:auto;flex:0 0 auto;padding:14px 18px}" +
        ".rb-redeem__input{flex:1 1 auto;min-width:0;padding:14px 20px;border:1px solid #2e2e2e;" +
        "border-radius:15px;font:inherit;font-size:15px;-webkit-appearance:none;appearance:none}" +
        /* Як примітка до промокоду («*промокоди дійсні…»): чорна, по центру,
           12px, 10px зверху — щоб тексти під полями не різнились. */
        ".rb-redeem__note{margin:10px 0 0;font-size:12px;line-height:normal;color:#000;text-align:center}" +
        ".rb-redeem__num{color:#1f8a3b;font-weight:700}" +
        ".rb-redeem__note--err{color:#d0021b}" +
        ".rb-redeem__applied{display:flex;align-items:center;justify-content:space-between;gap:10px;" +
        "padding:13px 18px;border:1px solid #2e2e2e;border-radius:15px;font-size:15px}" +
        ".rb-redeem__link{background:none;border:0;padding:0;font:inherit;font-size:13px;" +
        "color:#8c8c8c;text-decoration:underline;cursor:pointer}";
      document.head.appendChild(s);
    }

    function mount() {
      var wrap = inCart(".t-inputpromocode__wrapper");
      if (!wrap) return null;
      var el = inCart(".rb-redeem");
      if (!el) {
        ensureStyle();
        el = document.createElement("div");
        el.className = "rb-redeem";
        // Тільда перебудовує вікно кошика при кожному відкритті, тож блок тут
        // новий і порожній — забуваємо попередню розмітку, інакше перевірка
        // «html не змінився» лишила б його порожнім назавжди.
        lastHtml = null;
      }
      /* Окремим рядком форми над полем промокоду: перед його
         `.t-input-group`, а не всередині, щоб примітка «*промокоди дійсні…»
         лишалась під своїм полем, а відступи були як між полями (15px).
         Місце перевіряємо на кожному такті, а не лише при створенні:
         `t_input_promocode_init` переносить поле промокоду у форму вже
         після того, як ми вставились, і без цього блок лишався нагорі
         кошика, над товарами. Переносимо тільки коли стоїмо не там, тож
         фокус у полі коду не збивається. */
      var anchor = (wrap.closest && wrap.closest(".t-input-group")) || wrap;
      if (anchor.previousSibling !== el) {
        anchor.parentNode.insertBefore(el, anchor);
      }
      return el;
    }

    var view = "idle"; // idle | code | applied
    var lastHtml = null;
    var note = "";
    var noteErr = false;
    var busy = false;

    function setNote(text, isErr) {
      note = text || "";
      noteErr = !!isErr;
    }

    /* Підказка, коли код підтверджено, але кошик зараз не підходить: скільки
       саме додати. Сума рахується від поточного кошика, тож зменшується, поки
       покупець додає товари, і блок сам повертає знижку, щойно вистачить. */
    function pausedHint() {
      var c = window.tcart;
      var gap = Math.ceil(MIN_ORDER - productsTotal(c && c.products));
      if (gap <= 0) return "*на ці товари бонуси не діють — додайте інші товари";
      var base = "*бонуси діють від суми замовлення <strong>" + MIN_ORDER + " ₴</strong>";
      return gap > 0 ? base + " — додайте товарів ще на <strong>" + gap + " ₴</strong>" : base;
    }

    /* «Залишиться 450 бонусів, з них 120 діють до 24.10».
       Сервер віддає живі нарахування з датами згоряння, найстаріші першими;
       списання бере з найстаріших — так само, як правило згоряння. Тож
       віднімаємо знижку з початку списку, і перше, що лишилось, згорить
       найраніше. Нічого не лишилось або сервер дат не дав — рядка нема. */
    function plural(n, one, few, many) {
      var m10 = n % 10, m100 = n % 100;
      if (m10 === 1 && m100 !== 11) return one;
      if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few;
      return many;
    }
    function remainingNote() {
      if (!hold || !hold.credits || !hold.credits.length) return "";
      var spend = hold.applied || hold.amount || 0;
      var left = [];
      for (var i = 0; i < hold.credits.length; i++) {
        var c = hold.credits[i];
        var amt = Math.max(0, Math.floor(num(c.amount)));
        var take = Math.min(amt, spend);
        spend -= take;
        if (amt - take > 0 && c.expiresOn) left.push({ amount: amt - take, on: String(c.expiresOn) });
      }
      var total = 0;
      for (var j = 0; j < left.length; j++) total += left[j].amount;
      if (total <= 0) return "";
      var first = left[0];
      var day = first.on.slice(8, 10) + "." + first.on.slice(5, 7);
      var n = function (v) { return '<span class="rb-redeem__num">' + v + "</span>"; };
      var head = "Залишиться " + n(total) + " " + plural(total, "бонус", "бонуси", "бонусів");
      var tail = first.amount === total
        ? ", " + plural(total, "діє", "діють", "діють") + " до " + day
        : ", з них " + n(first.amount) + " " + plural(first.amount, "діє", "діють", "діють") + " до " + day;
      return '<div class="rb-redeem__note">' + head + tail + "</div>";
    }

    function render() {
      var el = mount();
      if (!el) return;
      syncPromoInput();

      var html = "";
      if (hold) {
        html =
          '<div class="rb-redeem__applied"><span>' +
          (suspended
            ? "Бонуси поки не застосовано"
            : "Списано " + (hold.applied || hold.amount) + " ₴ бонусами") +
          "</span>" +
          '<button type="button" class="rb-redeem__link" data-rbr="cancel">Скасувати</button></div>' +
          (suspended
            ? '<div class="rb-redeem__note">' + pausedHint() + "</div>"
            : remainingNote());
      } else if (!available) {
        html =
          '<button type="button" class="rb-redeem__btn" disabled>Використати бонуси</button>' +
          '<div class="rb-redeem__note">' + REFUSAL_TEXT.disabled + "</div>";
      } else if (view === "code") {
        html =
          '<div class="rb-redeem__row">' +
          '<input class="rb-redeem__input" data-rbr="code" inputmode="numeric" ' +
          'autocomplete="one-time-code" maxlength="6" placeholder="Код із повідомлення">' +
          '<button type="button" class="rb-redeem__btn rb-redeem__btn--primary" data-rbr="confirm"' +
          (busy ? " disabled" : "") +
          ">Підтвердити</button></div>" +
          '<div class="rb-redeem__note">' +
          (resendLeft > 0
            ? 'Надіслати код ще раз можна за <span data-rbr-left></span> с'
            : '<button type="button" class="rb-redeem__link" data-rbr="resend">Надіслати код ще раз</button>') +
          "</div>";
      } else {
        html =
          '<button type="button" class="rb-redeem__btn" data-rbr="send"' +
          (busy ? " disabled" : "") +
          ">" +
          (busy ? "Надсилаємо…" : "Використати бонуси") +
          "</button>" +
          '<div class="rb-redeem__note">*бонуси діють від суми замовлення <strong>' +
          MIN_ORDER +
          " ₴</strong> і покривають до <strong>50%</strong> замовлення</div>";
      }

      if (note) {
        html +=
          '<div class="rb-redeem__note' +
          (noteErr ? " rb-redeem__note--err" : "") +
          '">' +
          note +
          "</div>";
      }

      /* Сторож смикає render() двічі на секунду. Розмітку переписуємо лише
         коли вона справді змінилась — і зворотний відлік у неї навмисно не
         входить: число оновлюється окремо, нижче. Інакше блок
         перебудовувався б щосекунди протягом хвилини, саме коли покупець
         набирає код: натискання «Підтвердити», що припало на перебудову,
         губилось, а на телефоні заміна поля у фокусі ховає клавіатуру. */
      if (html !== lastHtml) {
        lastHtml = html;
        replaceHtml(el, html);
      }
      var left = el.querySelector("[data-rbr-left]");
      if (left) left.textContent = String(resendLeft);
    }

    /* Переносить введене і фокус у нову розмітку — на випадок, коли вона
       таки змінюється під покупцем (зайнятий/вільний, повідомлення). */
    function replaceHtml(el, html) {
      var prev = el.querySelector('[data-rbr="code"]');
      var typed = prev ? prev.value : null;
      var hadFocus = prev && document.activeElement === prev;

      el.innerHTML = html;

      if (typed !== null) {
        var next = el.querySelector('[data-rbr="code"]');
        if (next) {
          next.value = typed;
          if (hadFocus) {
            next.focus();
            try {
              next.setSelectionRange(typed.length, typed.length);
            } catch (e) {}
          }
        }
      }
    }

    function startResendCountdown() {
      resendLeft = RESEND_SEC;
      if (timer) clearInterval(timer);
      timer = setInterval(function () {
        resendLeft -= 1;
        if (resendLeft <= 0) {
          clearInterval(timer);
          timer = null;
          resendLeft = 0;
        }
        if (view === "code") render();
      }, 1000);
    }

    function requestCode() {
      var phone = phoneValue();
      if (!phone) {
        setNote("Спочатку введіть номер телефону.", true);
        render();
        return;
      }
      /* Нема на що покласти знижку (лише набори або лише товари каталогу) —
         не шлемо SMS даремно. */
      var cp = window.tcart && window.tcart.products;
      if (productsTotal(cp) >= MIN_ORDER && planFor(cp, Infinity).applied <= 0) {
        setNote("На ці товари бонуси не діють.", true);
        render();
        return;
      }
      busy = true;
      setNote("");
      render();

      post("/request-code", { phone: phone, cartTotal: prodAmount(), items: cartItems() })
        .then(function (res) {
          busy = false;
          if (res && res.refusal === "disabled") {
            setAvailable(false);
            render();
            return;
          }
          if (!res || !res.ok) {
            setNote(refusalText(res && res.refusal), true);
            render();
            return;
          }
          view = "code";
          setNote("Код надіслано на ваш номер.", false);
          startResendCountdown();
          render();
        })
        .catch(function () {
          busy = false;
          setNote(refusalText("send_failed"), true);
          render();
        });
    }

    function confirmCode() {
      var el = inCart('[data-rbr="code"]');
      var code = el ? String(el.value || "").replace(/\D/g, "") : "";
      if (code.length !== 6) {
        setNote("Введіть 6 цифр коду.", true);
        render();
        return;
      }
      busy = true;
      setNote("");
      render();

      post("/verify", {
        phone: phoneValue(),
        code: code,
        cartTotal: prodAmount(),
        items: cartItems(),
      })
        .then(function (res) {
          busy = false;
          if (res && res.refusal === "disabled") {
            setAvailable(false);
            render();
            return;
          }
          if (!res || !res.ok) {
            setNote(refusalText(res && res.refusal), true);
            render();
            return;
          }
          if (!res.ref) {
            setNote(refusalText(), true);
            render();
            return;
          }
          hold = {
            id: res.redemptionId,
            amount: res.amount,
            code: "BONUS-" + res.ref,
            phone: phoneDigits(),
            expiresAt: Date.now() + HOLD_MS,
            // [{ amount, expiresOn: "YYYY-MM-DD" }], найстаріші першими.
            credits: Array.isArray(res.credits) ? res.credits : null,
          };
          lsSave(hold);
          view = "applied";
          setNote("");
          applyHold();
          render();
        })
        .catch(function () {
          /* Сервер не відповів (мережа, 502) — код міг бути правильним, і
             спроба не зарахована, тож «Невірний код» тут неправда. */
          busy = false;
          setNote(refusalText("verify_failed"), true);
          render();
        });
    }

    /* Enter у полі коду з SMS — це «Підтвердити», а не оформлення: поле стоїть
       у формі кошика, і браузер на Enter відправляв усе замовлення без бонусів
       (клік «Оформити» без резерву ми не тримаємо). */
    document.addEventListener(
      "keydown",
      function (e) {
        if (e.key !== "Enter" && e.keyCode !== 13) return;
        var t = e.target;
        if (!t || !t.getAttribute || t.getAttribute("data-rbr") !== "code") return;
        e.preventDefault();
        e.stopPropagation();
        if (!busy) confirmCode();
      },
      true,
    );

    document.addEventListener("click", function (e) {
      var t = e.target;
      if (!t || !t.getAttribute) return;
      var action = t.getAttribute("data-rbr");
      if (!action) return;
      e.preventDefault();
      if (action === "send" || action === "resend") requestCode();
      else if (action === "confirm") confirmCode();
      else if (action === "cancel") {
        releaseOnServer(hold);
        view = "idle";
        setNote("");
        clearHold();
      }
    });

    /* Сторож. Робить дві речі, і обидві потрібні саме через те, як поводиться
       кошик Тільди:
         - вставляє блок, коли кошик щойно відкрили (DOM створюється на льоту);
         - наклеює знижку назад після кожної ініціалізації кошика, бо
           `t_cart__applyPageSettings` щоразу ставить `tcart.promocode`
           в undefined.
       Якщо в слоті опинився не наш код — покупець ввів справжній промокод,
       і тоді відступаємо: знижка одна, і обрав її він. */
    var wasOpen = false;
    function guard() {
      checkoutHook();
      var open = cartOpen();
      if (open && !wasOpen) {
        backgroundCheck();
        availabilityCheck();
      }
      wasOpen = open;
      if (!open) return;
      // Спершу знімаємо код (поки hold ще стоїть), потім забуваємо резерв.
      if (hold && !liveHold()) expireHold(false);
      // Живого резерву немає — наш код у слоті мертвий, Тільда його відхилить.
      if (!hold) dropDeadBonusCode();
      render();
      if (!hold) return;

      var pc = window.tcart && window.tcart.promocode;
      // Чужий BONUS-… — не промокод покупця: свій резерв не знімаємо, нижче
      // applyHold покладе в слот наш код.
      if (pc && pc.promocode && pc.promocode !== hold.code && !isBonusCode(pc.promocode)) {
        releaseOnServer(hold);
        hold = null;
        lsSave(null);
        view = "idle";
        setNote("Бонуси скасовано — застосовано промокод.", false);
        render();
        return;
      }
      /* Бонуси підтверджено для конкретного номера. Якщо номер у формі
         змінили, замовлення піде на інший — і сервер усе одно не спише за
         нього бали, а знижку покупець уже бачив. Тож знімаємо одразу.
         Порожнє поле не рахуємо: Тільда очищає форму при перемальовуванні. */
      var now = phoneDigits();
      if (hold.phone && now && now !== hold.phone) {
        releaseOnServer(hold);
        hold = null;
        lsSave(null);
        view = "idle";
        if (window.tcart && window.tcart.promocode) {
          try {
            delete window.tcart.promocode;
          } catch (e) {
            window.tcart.promocode = undefined;
          }
          redrawCart();
        }
        setNote("Номер змінено — бонуси скасовано. Підтвердьте новий номер.", false);
        render();
        return;
      }

      var applied = wanted(window.tcart && window.tcart.products);
      if (applied <= 0) {
        if (!suspended) applyHold();
      } else if (suspended || !pc || pc.promocode !== hold.code || Number(pc.discountsum) !== applied) {
        applyHold();
      }
    }

    function boot() {
      if (!enabled()) return;
      hold = lsLoad();
      if (!hold) lsSave(null);
      if (hold) view = "applied";
      checkoutHook();
      document.addEventListener("click", interceptCheckout, true);
      document.addEventListener("submit", interceptCheckout, true);
      document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "visible" && cartOpen()) {
          // Таймери у фоновій вкладці пригальмовані — строк резерву
          // перевіряємо одразу, а не на наступному такті сторожа.
          guard();
          backgroundCheck();
          availabilityCheck();
        }
      });
      setInterval(guard, 500);
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", boot);
    } else {
      boot();
    }
  } catch (e) {
    if (window.console && console.warn) console.warn("[bonus]", e);
  }
})();

/* ===================== 11. Payment snapshot ===================== */
/* Saves what the customer actually pays for each main-cart order, so the
   /thanks page can show "goods / discount / total". `user_purchase_info`
   (section 5) is built from `tcart`, which keeps full prices, so it cannot
   tell what was paid after bonuses or a promo code.

   Called by section 10 from the `addPaymentInfoToForm` wrapper, right after
   `applyToPayment`: at that moment `tildaForm.tildapayment` holds the final
   amounts and `tcart` still holds the full prices and the promo code. If the
   page sets `window.ROBEAUTY_BONUS_ENABLED = false`, section 10 does not boot,
   the wrapper is never installed and no snapshot is written.

   Writes `localStorage.rb_order_payment`. Nothing else in the head clears it,
   including the clearTCart wrapper. Any failure is swallowed: the order must
   go through even if the snapshot does not.
   Off switch: `window.RB_PAY_SNAPSHOT_ENABLED = false` in the page code. */
(function () {
  try {
    var LS_KEY = "rb_order_payment";
    // Only the main cart: the upsell cart on /thanks goes through the same
    // Tilda function and would overwrite the main order's snapshot.
    var MAIN_CART_FORM_ID = "form665507684";

    function round2(n) {
      return Math.round(n * 100) / 100;
    }

    // null / "" would become 0 with Number(); treat them as missing instead.
    function toAmount(v) {
      if (v === null || v === undefined || v === "") return NaN;
      return Number(v);
    }

    /* Pure calculation, no DOM or storage. Returns null when the data is
       missing or broken, so nothing is written. */
    function computeSnapshot(tp, tc, bonusApplied, now) {
      if (!tp || !tc) return null;

      var goodsFull = toAmount(tc.prodamount);
      var goodsAfter;
      if (tp.prodamount_withdiscount != null) {
        goodsAfter = toAmount(tp.prodamount_withdiscount);
      } else {
        goodsAfter = toAmount(tp.prodamount);
      }
      var toPay = toAmount(tp.amount);
      if (isNaN(goodsFull) || isNaN(goodsAfter) || isNaN(toPay)) return null;

      goodsFull = round2(goodsFull);
      goodsAfter = round2(goodsAfter);
      toPay = round2(toPay);
      var discount = Math.max(0, round2(goodsFull - goodsAfter));
      var delivery = Math.max(0, round2(toPay - goodsAfter));

      var promoCode = "";
      if (tc.promocode && typeof tc.promocode === "object" && tc.promocode.promocode) {
        promoCode = String(tc.promocode.promocode);
      }
      // Section 10 shows bonuses through tcart.promocode as "BONUS-<ref>";
      // that is not a real promo code.
      var isBonusCode = /^BONUS-/i.test(promoCode);

      var discountType = null;
      var discountCode = null;
      if (discount > 0) {
        if (bonusApplied > 0) {
          discountType = "bonus";
        } else if (promoCode && !isBonusCode) {
          discountType = "promo";
          discountCode = promoCode;
        } else {
          discountType = "other";
        }
      }

      return {
        v: 1,
        savedAt: now,
        goods_full: goodsFull,
        goods_after: goodsAfter,
        discount: discount,
        discount_type: discountType,
        discount_code: discountCode,
        delivery: delivery,
        to_pay: toPay,
        currency: "UAH",
        raw: {
          tp: {
            amount: tp.amount,
            prodamount: tp.prodamount,
            prodamount_withdiscount: tp.prodamount_withdiscount,
            promocode: tp.promocode,
            discount: tp.discount,
          },
          tcart: {
            amount: tc.amount,
            prodamount: tc.prodamount,
            prodamount_withdiscount: tc.prodamount_withdiscount,
            promocode: tc.promocode,
          },
        },
      };
    }

    // Tilda passes either the form element or a jQuery wrapper around it.
    function formEl(f) {
      if (f && f.nodeType === 1) return f;
      if (f && f[0] && f[0].nodeType === 1) return f[0];
      return null;
    }

    /* Section 10 sets this hidden field in the same call, just before us, and
       removes it at the start of every call — so it describes this order only. */
    function bonusAppliedIn(form) {
      var el = form.querySelector('input[name="bonus_applied"]');
      if (!el) return 0;
      var n = Number(el.value);
      if (isNaN(n)) return 0;
      return n;
    }

    function saveSnapshot(form) {
      try {
        // Checked per call, so the page code can set it after this script loads.
        if (window.RB_PAY_SNAPSHOT_ENABLED === false) return;
        form = formEl(form);
        if (!form || form.id !== MAIN_CART_FORM_ID) return;

        var tp = window.tildaForm && window.tildaForm.tildapayment;
        var tc = window.tcart;
        var snap = computeSnapshot(tp, tc, bonusAppliedIn(form), Date.now());
        if (!snap) return;
        localStorage.setItem(LS_KEY, JSON.stringify(snap));
      } catch (e) {
        if (window.console && console.warn) console.warn("[rb-pay]", e);
      }
    }

    saveSnapshot.compute = computeSnapshot; // for tests
    window.__rbPaymentSnapshot = saveSnapshot;
  } catch (e) {
    if (window.console && console.warn) console.warn("[rb-pay]", e);
  }
})();

/* ===================== 12. Cart snapshot ===================== */
/* Sends the cart contents, the UTM tags and what the customer typed into the
   cart form to our server the moment an order is submitted, before the
   customer leaves for WayForPay or /thanks — whatever the payment.
   The `unpaidLeads` cron in kommo-service appends that snapshot to the deal
   note when an online order is never paid: by then the browser is long gone
   and nothing on our side knows what was in the cart or where the customer
   came from. Backend: tilda-orders, POST /api/tilda-orders/cart-snapshot.

   Every order of the main cart and of the /thanks upsell cart also gets
   `localStorage.rb_order_snapshot` — what the /thanks payment offer (a T123
   block) reads:
     { v: 1, token, order, payment, amount, ts, parent? }
   token   — random, 16 bytes base64url; its sha256 is stored with the
             snapshot, so the token leads to exactly this order. An online
             main order reuses its /payment-result token (one per order).
   payment — Tilda's `paymentsystem`, as the deal gets it: cash / wayforpay.
   amount  — the sum to pay after the promo code and bonuses, for display
             only (null when Tilda gave none); the server uses the deal's.
   ts      — creation time, ms; the same order keeps its first token and ts.
   parent  — upsells only: the main order made up to 90 minutes earlier.
   The upsell cart sends only { order_no, t, page_url, details.parent_order }.

   `details` carries a whitelist and nothing else: the name, the delivery
   address, the chosen call option and payment system, the promo code, the
   delivery method and the total. The phone, the email and the `ma_*` fields
   are never read — the form is asked for named fields, never iterated.

   The promo code and the total come only from the live objects
   (`window.tcart`, `tildaForm.tildapayment`), never from the cart copy in
   localStorage: that copy has no promo code and its `amount` is the sum
   before the discount — Tilda keeps the code in the live cart only. Reading
   the copy sent 2078 instead of 78 for a 2000 ₴ gift certificate, with no
   promo code (48 orders in 14 days, found 16.12.2026). The top-level
   `amount` is the goods before the promo code: `prodamount` of whichever
   cart is read, `amount` only when there is no `prodamount`.

   The one thing it writes is `localStorage.rb_pay_link`: the token of the
   /payment-result link for this order, which also goes to the server as `t`.
   A customer who comes back from a failed payment lands on /payment-result
   with no parameters, and section 13 rebuilds the address from that record.

   Apart from that key the block only reads. It never touches the DOM, the
   form fields, `tcart`, `dataLayer` or anybody else's localStorage, and it
   never cancels an event.
   The request is fire-and-forget with `keepalive`, so the cart and the
   redirect to payment behave exactly as before even when our server is down
   or blocked by an adblocker. Every failure is swallowed; `console.debug`
   output only appears with `window.RB_CART_SNAPSHOT_DEBUG = true`.

   Off switch is the server — the endpoint can be disabled. A full rollback is
   repinning the bundle to @robeauty-v1.0.26. GrowthBook is loaded on the site,
   but no section reads a feature flag and its auto bundle fetches features
   asynchronously, so a flag read at submit time would not be reliable. */
(function () {
  try {
    var SNAPSHOT_URL =
      "https://payment-handler.site/api/tilda-orders/cart-snapshot";
    // The main cart sends the full snapshot. The upsell cart on /thanks is a
    // separate order: it sends only its number, token and parent order, so
    // the /thanks payment offer can add it to the main order's sum.
    var MAIN_CART_FORM_ID = "form665507684";
    var UPSELL_CART_FORM_ID = "form2235408313";
    var SENT_PREFIX = "rb_cart_snapshot_sent:";
    // What the /thanks payment offer reads: { v, token, order, payment,
    // amount, ts }. Written for every order of both carts, whatever the payment.
    var ORDER_SNAPSHOT_KEY = "rb_order_snapshot";
    // An upsell is chained to the main order only if it follows it this soon
    // (the same window as the offer block's CHAIN_MIN).
    var PARENT_ORDER_MS = 90 * 60 * 1000;
    // The /payment-result token: section 13 reads it, the server gets it too.
    var PAY_LINK_KEY = "rb_pay_link";
    // The server gives the token exactly a day (TOKEN_TTL_HOURS in
    // kommo-service/paymentRescue/token.ts), counted from the snapshot it is
    // stored with. A record kept longer would only rebuild a dead link.
    var PAY_LINK_TTL_MS = 24 * 60 * 60 * 1000;
    var TILDA_PROJECT = "2095616";
    var MAX_PRODUCTS = 50;
    var MAX_TEXT = 200;
    // A Tilda image URL carries resize/format steps, so it outgrows a field.
    var MAX_IMG = 500;
    // Browsers cap a `keepalive` body at 64 KB and drop the request silently.
    var MAX_BODY = 60 * 1024;
    var UTM_KEYS = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_content",
      "utm_term",
    ];
    /* What may leave the cart form, as [key in `details`, field name]. The
       form is only ever asked for these names, so the phone, the email and
       the `ma_*` fields cannot end up in the request by accident. */
    var DETAIL_FIELDS = [
      ["name", "name"],
      ["surname", "surname"],
      ["city", "city"],
      ["address", "address"],
      ["call_option", "CallOption"],
      ["payment_system", "paymentsystem"],
      // The A/B group of section 16; absent outside the test.
      ["ab_variant", "ab_variant"],
    ];
    // The rest of `details`: the delivery from the cart object, the promo
    // code and the total from the live cart (readLiveCartFields).
    var CART_DETAIL_KEYS = ["promocode", "delivery", "total"];

    function debug(msg, data) {
      if (window.RB_CART_SNAPSHOT_DEBUG !== true) return;
      if (window.console && console.debug) {
        console.debug("[rb-cart]", msg, data);
      }
    }

    function cut(value) {
      if (value === null || value === undefined) return "";
      return String(value).trim().slice(0, MAX_TEXT);
    }

    // A malformed percent sequence throws; the raw value beats nothing.
    function safeDecode(value) {
      try {
        return decodeURIComponent(value);
      } catch (e) {
        return String(value);
      }
    }

    function readCookie(name) {
      var match = document.cookie.match(
        new RegExp("(?:^|; )" + name + "=([^;]*)"),
      );
      return match ? match[1] : "";
    }

    /* Tilda's stat id is `T202609-1374965894`; the order itself is the digits.
       Same normalisation as section 9, so both mean the same order — and the
       same number WayForPay shows as `2095616_<order>`. */
    function bareOrderId(raw) {
      var id = String(raw || "")
        .trim()
        .replace(/^T\d+-/i, "");
      return /^\d{6,12}$/.test(id) ? id : "";
    }

    /* The order id as Tilda announced it, looked up by field and not by event
       name: section 9 renames the purchase push while it holds it back. */
    function orderIdFromDataLayer(dl) {
      if (!dl || !dl.length) return "";
      for (var i = dl.length - 1; i >= 0; i--) {
        var item = dl[i] || {};
        var ecommerce = item.ecommerce || {};
        var purchase = ecommerce.purchase;
        var raw =
          (purchase && purchase.actionField && purchase.actionField.id) ||
          ecommerce.transaction_id ||
          item.transaction_id ||
          "";
        var id = bareOrderId(raw);
        if (id) return id;
      }
      return "";
    }

    /* Tilda keeps every `utm_*` pair of the landing URL in one cookie: it
       lowercases the URL, joins the pairs with `|||` and percent-encodes the
       whole string once more (`Tilda.saveUTM` in tilda-events-1.0). So a value
       is decoded twice — once as the cookie, once as the pair. */
    function parseTildaUtm(rawCookie) {
      var found = {};
      if (!rawCookie) return found;
      var pairs = safeDecode(String(rawCookie)).split("|||");
      for (var i = 0; i < pairs.length; i++) {
        var eq = pairs[i].indexOf("=");
        if (eq < 1) continue;
        // Tilda's own parser strips this prefix, left by `&amp;utm_…` links.
        var key = pairs[i].slice(0, eq).replace(/^amp;/, "");
        if (UTM_KEYS.indexOf(key) < 0) continue;
        var value = cut(safeDecode(pairs[i].slice(eq + 1).replace(/\+/g, " ")));
        if (value) found[key] = value;
      }
      return found;
    }

    function parseUtmFromQuery(search) {
      var found = {};
      if (!search) return found;
      for (var i = 0; i < UTM_KEYS.length; i++) {
        var match = new RegExp("[?&]" + UTM_KEYS[i] + "=([^&#]*)", "i").exec(
          search,
        );
        if (!match) continue;
        var value = cut(safeDecode(match[1].replace(/\+/g, " ")));
        if (value) found[UTM_KEYS[i]] = value;
      }
      return found;
    }

    /* Priority: Tilda's cookie, then the `utm_source` cookie from section 1,
       then the current URL. A later source only fills a key still missing. */
    function collectUtm(tildaUtmCookie, utmSourceCookie, search) {
      var utm = parseTildaUtm(tildaUtmCookie);
      if (!utm.utm_source) {
        var source = cut(safeDecode(String(utmSourceCookie || "")));
        if (source) utm.utm_source = source;
      }
      var fromQuery = parseUtmFromQuery(search);
      for (var i = 0; i < UTM_KEYS.length; i++) {
        var key = UTM_KEYS[i];
        if (!utm[key] && fromQuery[key]) utm[key] = fromQuery[key];
      }
      return utm;
    }

    function skuFromName(text) {
      var match = String(text || "").match(/\[sku:\s*([^\]]+)\]/i);
      return match && match[1] ? cut(match[1]) : "";
    }

    /* The article travels inside the name — Tilda's order buttons put it
       there, and section 10 appends it when a discount lands on a catalogue
       line — but /payment-result shows that name to the customer. It goes in
       `sku` instead, and `tcart` itself is left alone. */
    function cleanName(text) {
      return String(text || "").replace(/\s*\[sku:[^\]]*\]/i, "");
    }

    /* SKU of a line: `[sku:…]` in the name, which is how the order buttons put
       it there, otherwise Tilda's own fields. Same source as section 5. */
    function skuOf(product) {
      return skuFromName(product.name) || cut(product.sku || product.uid || "");
    }

    // Only https: the page shows the photo, and a http one would be blocked.
    function httpsUrl(value) {
      var url = String(value == null ? "" : value).trim();
      if (!/^https:\/\//i.test(url)) return "";
      return url.slice(0, MAX_IMG);
    }

    function bgImageUrl(style) {
      var match = String(style || "").match(
        /background-image\s*:\s*url\s*\(\s*['"]?([^'")]+)/i,
      );
      if (!match || !match[1]) return "";
      return match[1].replace(/^['"]|['"]$/g, "").trim();
    }

    /* The rows of the open cart window, as [{sku, img, idx}]. Tilda draws
       them from the same `tcart.products[].img`, so this is the fallback for
       a stored cart without the field — and on this site it is the main
       source, because `localStorage.tcart` comes back with no products.

       `idx` is Tilda's own `data-cart-product-i`, the line's index in
       `tcart.products`. Page scripts add rows of their own to this list
       (gifts, sets), so the position in the DOM is not the position in the
       cart; the attribute is. */
    function cartDomRows() {
      var rows = [];
      try {
        var box = document.querySelector(".t706__cartwin-products");
        if (!box) return rows;
        var nodes = box.querySelectorAll(".t706__product");
        for (var i = 0; i < nodes.length; i++) {
          var titleEl = nodes[i].querySelector(".t706__product-title");
          var imgEl = nodes[i].querySelector(".t706__product-imgdiv");
          var img = "";
          if (imgEl) {
            img = bgImageUrl(imgEl.getAttribute("style"));
            if (!img) img = (imgEl.getAttribute("data-original") || "").trim();
          }
          var idx = parseInt(nodes[i].getAttribute("data-cart-product-i"), 10);
          rows.push({
            sku: skuFromName(titleEl ? titleEl.textContent : ""),
            img: img,
            idx: isNaN(idx) ? -1 : idx,
          });
        }
      } catch (e) {}
      return rows;
    }

    /* The line's own photo, else the open cart's row: by SKU, then by Tilda's
       index, and only then by position. */
    function imgFor(product, domRows, index) {
      var own = httpsUrl(product.img);
      if (own) return own;
      if (!domRows.length) return "";
      var sku = skuFromName(product.name);
      var i;
      if (sku) {
        for (i = 0; i < domRows.length; i++) {
          if (domRows[i].sku === sku) return httpsUrl(domRows[i].img);
        }
      }
      for (i = 0; i < domRows.length; i++) {
        if (domRows[i].idx === index) return httpsUrl(domRows[i].img);
      }
      var row = domRows[index];
      return row ? httpsUrl(row.img) : "";
    }

    function toNumber(value) {
      var n = Number(value);
      return isFinite(n) ? n : 0;
    }

    function collectProducts(cart) {
      var items = [];
      if (!cart || !cart.products || !cart.products.length) return items;
      var products = cart.products;
      var domRows = cartDomRows();
      for (var i = 0; i < products.length; i++) {
        if (items.length >= MAX_PRODUCTS) break;
        var product = products[i] || {};
        var item = {
          name: cut(cleanName(product.name)),
          sku: skuOf(product),
          quantity: parseInt(product.quantity, 10) || 1,
          price: toNumber(product.price),
          url: cut(product.url),
        };
        // No photo found: the field is left out, not sent empty.
        var img = imgFor(product, domRows, i);
        if (img) item.img = img;
        items.push(item);
      }
      return items;
    }

    /* Tilda clears `tcart` around the success callback, so localStorage is
       read first and the live object is the fallback. An empty cart is still
       worth sending — the UTM tags are the other half of the note — but a
       previous order is never substituted for it, as section 5 does.
       The copy knows the lines but not the promo code, and its `amount` is
       before the discount: only the products and the delivery are taken
       from what this returns (see readLiveCartFields). */
    function readCart() {
      var stored = null;
      try {
        stored = JSON.parse(localStorage.getItem("tcart") || "null");
      } catch (e) {}
      if (stored && stored.products && stored.products.length) return stored;
      var live = window.tcart;
      if (live && live.products && live.products.length) return live;
      return stored || live || null;
    }

    /* The whitelisted form values. FormData returns the checked radio of a
       group and nothing at all for an empty field. */
    function readFormFields(form) {
      var fields = {};
      var data;
      try {
        data = new FormData(form);
      } catch (e) {
        return fields;
      }
      for (var i = 0; i < DETAIL_FIELDS.length; i++) {
        var value = cut(data.get(DETAIL_FIELDS[i][1]));
        if (value) fields[DETAIL_FIELDS[i][0]] = value;
      }
      return fields;
    }

    /* What the cart itself knows about the order. `tcart.total` is the number
       of items and not money (`tcart__updateTotalProductsinCartObj` sums the
       quantities into it), so the total with discounts and delivery comes from
       `tcart.amount` — the same number the top-level `amount` carries. */
    function readCartFields(cart) {
      var fields = {};
      if (!cart) return fields;

      var code = cart.promocode;
      if (code && typeof code === "object") code = code.promocode;
      code = cut(code);
      // Section 10 shows bonuses through the same slot as `BONUS-<ref>`. That
      // is not a code the customer entered, and it only confuses a manager.
      if (code && !/^BONUS-/i.test(code)) fields.promocode = code;

      var delivery = cart.delivery;
      if (delivery && typeof delivery === "object") delivery = delivery.name;
      delivery = cut(delivery);
      if (delivery) fields.delivery = delivery;

      var total = Number(cart.amount);
      if (isFinite(total) && total > 0) fields.total = total;

      return fields;
    }

    /* The form fields and the delivery. The promo code and the total of
       `cart` are left out on purpose: `cart` may be the localStorage copy,
       which has no promo code and the sum before it (readLiveCartFields). */
    function readDetails(form, cart) {
      var fields = readFormFields(form);
      var cartFields = readCartFields(cart);
      if (cartFields.delivery) fields.delivery = cartFields.delivery;
      return fields;
    }

    /* Tilda's final sum to pay — what WayForPay gets — or 0 without one. */
    function paymentTotal(tildaPayment) {
      if (!tildaPayment) return 0;
      var total = Number(tildaPayment.amount);
      if (isFinite(total) && total > 0) return total;
      return 0;
    }

    /* The promo code and the total from the live objects only. Tilda keeps
       the promo code in `window.tcart` and nowhere in localStorage (and
       `t_cart__applyPageSettings` empties it on every cart init), and
       `tcart.amount` is the sum after it. `tildaPayment` is the payment Tilda
       has built for this order; pass null while it is not built yet. */
    function readLiveCartFields(tildaPayment) {
      var fields = {};
      var live = window.tcart;

      var code = "";
      if (live && live.promocode && typeof live.promocode === "object") {
        code = cut(live.promocode.promocode);
      }
      if (!code && tildaPayment && typeof tildaPayment.promocode === "string") {
        code = cut(tildaPayment.promocode);
      }
      // Section 10's `BONUS-<ref>` is not a code the customer entered.
      if (code && !/^BONUS-/i.test(code)) fields.promocode = code;

      var total = paymentTotal(tildaPayment);
      if (!total && live) {
        var liveAmount = Number(live.amount);
        if (isFinite(liveAmount) && liveAmount > 0) total = liveAmount;
      }
      if (total) fields.total = total;

      return fields;
    }

    /* The goods before the promo code. The live cart's `amount` is already
       after it, so `prodamount` comes first; it has no delivery in it. */
    function subtotalOf(cart) {
      if (!cart) return 0;
      var sub = Number(cart.prodamount);
      if (isFinite(sub) && sub > 0) return sub;
      var amount = Number(cart.amount);
      if (isFinite(amount) && amount > 0) return amount;
      return 0;
    }

    function pickDetail(details, key, live, saved) {
      var value = live ? live[key] : undefined;
      if (value === undefined || value === "") value = saved ? saved[key] : undefined;
      if (value === undefined || value === null || value === "") return;
      details[key] = value;
    }

    /* Live values win; the submit snapshot only fills what is already gone. */
    function collectDetails(live, saved) {
      var details = {};
      for (var i = 0; i < DETAIL_FIELDS.length; i++) {
        pickDetail(details, DETAIL_FIELDS[i][0], live, saved);
      }
      for (var j = 0; j < CART_DETAIL_KEYS.length; j++) {
        pickDetail(details, CART_DETAIL_KEYS[j], live, saved);
      }
      return details;
    }

    function hasAnyKey(obj) {
      for (var key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) return true;
      }
      return false;
    }

    /* Drops the tail of a cart that would not fit into a `keepalive` body. */
    function buildBody(payload) {
      var body = JSON.stringify(payload);
      while (body.length > MAX_BODY && payload.products.length > 1) {
        var half = Math.floor(payload.products.length / 2);
        payload.products = payload.products.slice(0, half);
        body = JSON.stringify(payload);
      }
      if (body.length > MAX_BODY) return "";
      return body;
    }

    function readPayLink() {
      try {
        return JSON.parse(localStorage.getItem(PAY_LINK_KEY) || "null");
      } catch (e) {
        return null;
      }
    }

    function base64url(bytes) {
      var chars = [];
      for (var i = 0; i < bytes.length; i++) {
        chars.push(String.fromCharCode(bytes[i]));
      }
      if (window.btoa) {
        return window
          .btoa(chars.join(""))
          .replace(/\+/g, "-")
          .replace(/\//g, "_")
          .replace(/=+$/, "");
      }
      // Without btoa hex keeps the token usable, just longer.
      var hex = "";
      for (var j = 0; j < bytes.length; j++) {
        hex += (bytes[j] < 16 ? "0" : "") + bytes[j].toString(16);
      }
      return hex;
    }

    function newToken() {
      var cryptoApi = window.crypto;
      if (!cryptoApi || !cryptoApi.getRandomValues) return "";
      var bytes = new Uint8Array(16);
      cryptoApi.getRandomValues(bytes);
      return base64url(bytes);
    }

    /* The token of the /payment-result link for this order. The same order
       keeps its token, so a repeated success or a reload does not invalidate a
       link the customer may already have been given. Returns "" when there is
       no crypto or no storage — then nothing is written and no `t` is sent. */
    function payLinkFor(orderNo, now) {
      try {
        var stored = readPayLink();
        if (
          stored &&
          stored.v === 1 &&
          stored.order === orderNo &&
          stored.t &&
          typeof stored.ts === "number" &&
          now - stored.ts <= PAY_LINK_TTL_MS
        ) {
          return stored.t;
        }
        var token = newToken();
        if (!token) return "";
        localStorage.setItem(
          PAY_LINK_KEY,
          JSON.stringify({
            v: 1,
            ref: TILDA_PROJECT + "_" + orderNo,
            order: orderNo,
            t: token,
            ts: now,
          }),
        );
        return token;
      } catch (e) {
        return "";
      }
    }

    /* The payment system as Tilda sends it to the deal (`cash`, `wayforpay`),
       lowercased; "" when nothing is picked. */
    function paymentOf(form) {
      var el =
        form.querySelector('input[name="paymentsystem"]:checked') ||
        document.querySelector('.t706 input[name="paymentsystem"]:checked') ||
        document.querySelector('input[name="paymentsystem"]:checked');
      return el && el.value ? String(el.value).toLowerCase() : "";
    }

    /* Same rule as section 9: an empty value or `cash` is not an online
       payment, and only an online payment can stay unpaid. */
    function isOnline(payment) {
      return payment !== "" && payment !== "cash";
    }

    function readOrderSnapshot() {
      try {
        var s = JSON.parse(localStorage.getItem(ORDER_SNAPSHOT_KEY) || "null");
        return s && s.v === 1 && s.token && s.order ? s : null;
      } catch (e) {
        return null;
      }
    }

    /* The sum to pay after the promo code and bonuses, for the offer's first
       render only (the server takes the deal's own sum). Tilda's final
       payment amounts first, the cart total as the fallback. */
    function toPayOf(tildaPayment, cart) {
      var tp = tildaPayment && Number(tildaPayment.amount);
      if (isFinite(tp) && tp > 0) return Math.round(tp * 100) / 100;
      var c = cart && Number(cart.amount);
      if (isFinite(c) && c > 0) return Math.round(c * 100) / 100;
      return null;
    }

    /* The record the /thanks payment offer reads. The same order keeps its
       token and its first `ts`, so a repeated success changes nothing.
       `knownToken` — the /payment-result token of an online main order, so
       one order has one token on the server. Returns null without a token. */
    function orderSnapshotFor(prev, orderNo, payment, amount, knownToken, now) {
      if (prev && prev.order === orderNo) {
        return {
          v: 1,
          token: prev.token,
          order: orderNo,
          payment: prev.payment || payment,
          amount: prev.amount != null ? prev.amount : amount,
          ts: prev.ts,
        };
      }
      var token = knownToken || newToken();
      if (!token) return null;
      return { v: 1, token: token, order: orderNo, payment: payment, amount: amount, ts: now };
    }

    function writeOrderSnapshot(snap) {
      try {
        localStorage.setItem(ORDER_SNAPSHOT_KEY, JSON.stringify(snap));
      } catch (e) {}
    }

    /* The main order an upsell belongs to: the previous snapshot, if it is a
       different order made shortly before. */
    function parentOrderOf(prev, orderNo, now) {
      if (!prev || prev.order === orderNo) return "";
      if (typeof prev.ts !== "number" || now - prev.ts > PARENT_ORDER_MS || now < prev.ts) return "";
      // A second upsell belongs to the same main order as the first one.
      return prev.parent || prev.order;
    }

    /* Tilda can empty `tcart` and the form fields by the time it calls back,
       so the same whitelist is also read while the order is still being sent.
       Passive on purpose: it reads, stores and lets the submit go on.
       The live cart is still whole here, so this is where the promo code and
       the total are read. `tildapayment` is not: in the capture phase Tilda
       has not built it yet, and what is there may be a previous attempt's. */
    var savedDetails = null;

    function onSubmitCapture(e) {
      try {
        var form = e && e.target;
        if (!form || form.id !== MAIN_CART_FORM_ID) return;
        var saved = readDetails(form, readCart());
        var live = readLiveCartFields(null);
        if (live.promocode) saved.promocode = live.promocode;
        if (live.total) saved.total = live.total;
        savedDetails = saved;
      } catch (err) {
        debug("submit read failed", err);
      }
    }

    /* Tilda sets `tildaForm.orderIdForStat` and pushes the purchase to
       `dataLayer` in the same success handler, both before it triggers
       `tildaform:aftersuccess` — so the order number is already there. */
    function onSuccess(e) {
      try {
        var form = e && e.target;
        if (!form || !form.closest) return;
        if (!form.closest(".t706__orderform")) return;
        var isMain = form.id === MAIN_CART_FORM_ID;
        if (!isMain && form.id !== UPSELL_CART_FORM_ID) return;
        var payment = paymentOf(form);
        var online = isOnline(payment);
        if (isMain && !online) {
          // A newer order paid on delivery: the record of an older failed card
          // order must not send this customer to /payment-result (section 14).
          try {
            localStorage.removeItem(PAY_LINK_KEY);
          } catch (err) {}
        }

        var tildaForm = window.tildaForm;
        var orderNo =
          orderIdFromDataLayer(window.dataLayer) ||
          bareOrderId(tildaForm && tildaForm.orderIdForStat);
        if (!orderNo) {
          debug("no order id");
          return;
        }

        // The record for the /thanks payment offer, before the redirect.
        var now = Date.now();
        var prev = readOrderSnapshot();
        var parentOrder = isMain ? "" : parentOrderOf(prev, orderNo, now);
        var snap = orderSnapshotFor(
          prev,
          orderNo,
          payment,
          toPayOf(tildaForm && tildaForm.tildapayment, window.tcart),
          isMain && online ? payLinkFor(orderNo, now) : "",
          now,
        );
        if (snap) {
          if (parentOrder) snap.parent = parentOrder;
          else if (prev && prev.order === orderNo && prev.parent) snap.parent = prev.parent;
          writeOrderSnapshot(snap);
        }

        // One snapshot per order, however often the form reports success.
        var sentKey = SENT_PREFIX + orderNo;
        try {
          if (sessionStorage.getItem(sentKey)) return;
          sessionStorage.setItem(sentKey, "1");
        } catch (err) {}

        var payToken = snap ? snap.token : "";
        if (!isMain) {
          // The upsell: number, token and parent only — its cart lines are not
          // in the main cart's storage, and nothing needs them.
          var upsell = { order_no: orderNo, page_url: String(window.location.href).slice(0, 500) };
          if (payToken) upsell.t = payToken;
          if (parentOrder) upsell.details = { parent_order: parentOrder };
          var upsellBody = buildBody(upsell);
          if (!upsellBody) return;
          fetch(SNAPSHOT_URL, {
            method: "POST",
            keepalive: true,
            credentials: "omit",
            headers: { "Content-Type": "application/json" },
            body: upsellBody,
          }).catch(function () {});
          debug("sent upsell", upsell);
          return;
        }

        var cart = readCart();
        var payload = { order_no: orderNo };
        if (payToken) payload.t = payToken;
        var amount = subtotalOf(cart);
        if (amount) payload.amount = amount;
        payload.products = collectProducts(cart);
        payload.utm = collectUtm(
          readCookie("TILDAUTM"),
          readCookie("utm_source"),
          window.location.search,
        );
        // `readDetails` has no promo code or total, so these two come from
        // the submit-time read; Tilda may have emptied `tcart` by now.
        var details = collectDetails(readDetails(form, cart), savedDetails);
        var tildaPayment = tildaForm && tildaForm.tildapayment;
        var liveNow = readLiveCartFields(tildaPayment);
        if (!details.promocode && liveNow.promocode) {
          details.promocode = liveNow.promocode;
        }
        // Tilda's built payment is the sum WayForPay gets, after the promo
        // code and section 10's bonuses, so it beats the submit-time cart.
        var paid = paymentTotal(tildaPayment);
        if (paid) details.total = paid;
        else if (!details.total && liveNow.total) details.total = liveNow.total;
        if (hasAnyKey(details)) payload.details = details;
        // A URL outgrows a text field, but is still bounded.
        payload.page_url = String(window.location.href).slice(0, 500);

        var body = buildBody(payload);
        if (!body) {
          debug("body too big");
          return;
        }

        // No `await`, no reading the answer: the redirect to payment must not
        // wait for us, and there is nothing in the reply we could use.
        fetch(SNAPSHOT_URL, {
          method: "POST",
          keepalive: true,
          credentials: "omit",
          headers: { "Content-Type": "application/json" },
          body: body,
        }).catch(function () {});
        debug("sent", payload);
      } catch (err) {
        debug("failed", err);
      }
    }

    // Capture phase: the values are read before Tilda's own submit handler.
    document.addEventListener("submit", onSubmitCapture, true);
    document.addEventListener("tildaform:aftersuccess", onSuccess);

    // The pure parts, so `npm test` can check them without a browser.
    window.__rbCartSnapshot = {
      bareOrderId: bareOrderId,
      orderIdFromDataLayer: orderIdFromDataLayer,
      parseTildaUtm: parseTildaUtm,
      collectUtm: collectUtm,
      collectProducts: collectProducts,
      readFormFields: readFormFields,
      readCartFields: readCartFields,
      readLiveCartFields: readLiveCartFields,
      subtotalOf: subtotalOf,
      collectDetails: collectDetails,
      payLinkFor: payLinkFor,
      buildBody: buildBody,
      toPayOf: toPayOf,
      orderSnapshotFor: orderSnapshotFor,
      parentOrderOf: parentOrderOf,
    };
  } catch (e) {}
})();

/* ===================== 13. Payment result link ===================== */
/* The /payment-result page takes the order it should ask about from the
   address only — `?ref=…` (or `?order=…`) plus `?t=…` — and does nothing
   without it. A customer who comes back from a failed WayForPay payment lands
   there with no parameters at all and sees an empty page. This block puts the
   parameters back from the record section 12 wrote when the order was
   submitted (`localStorage.rb_pay_link`).

   It runs while this file is being loaded, not on DOMContentLoaded: the bundle
   is a plain synchronous <script> in the <head>, so the address is already
   complete by the time the page blocks start and read it.

   It stays out of the way. An address that already carries `ref` or `order` is
   left exactly as it is — the links from Viber and SMS, and the demo links,
   must keep working — and `history.replaceState` keeps the history entry and
   its state, so Back behaves as before. Nothing else on the page is touched
   and the record is left in place, so a reload works the same; it ages out on
   its own after 24 hours, when the token dies on the server too. Every failure
   is swallowed; `console.debug` output only appears with
   `window.RB_PAY_LINK_DEBUG = true`.

   Rollback: repin the bundle to @robeauty-v1.0.30. */
(function () {
  try {
    var PAGE_PATH = "/payment-result";
    var PAY_LINK_KEY = "rb_pay_link";
    // As long as the server honours the token: TOKEN_TTL_HOURS = 24.
    var PAY_LINK_TTL_MS = 24 * 60 * 60 * 1000;

    function debug(msg, data) {
      if (window.RB_PAY_LINK_DEBUG !== true) return;
      if (window.console && console.debug) {
        console.debug("[rb-pay-link]", msg, data);
      }
    }

    // `/payment-result/` and `/payment-result` are the same page.
    function samePage(pathname) {
      var path = String(pathname || "");
      if (path.length > 1) path = path.replace(/\/+$/, "");
      return path === PAGE_PATH;
    }

    function parseRecord(raw) {
      var record;
      try {
        record = JSON.parse(raw || "null");
      } catch (e) {
        return null;
      }
      if (!record || record.v !== 1) return null;
      if (!record.ref || !record.t) return null;
      if (typeof record.ts !== "number") return null;
      return record;
    }

    // A record from the future is as useless as an expired one.
    function isFresh(record, now) {
      if (!record) return false;
      var age = now - record.ts;
      return age >= 0 && age <= PAY_LINK_TTL_MS;
    }

    function hasOrderParam(search) {
      return /[?&](ref|order)=/.test(String(search || ""));
    }

    /* `ref` and `t` first, then whatever the page already carried. */
    function buildUrl(pathname, search, hash, record) {
      var query =
        "?ref=" +
        encodeURIComponent(record.ref) +
        "&t=" +
        encodeURIComponent(record.t);
      var rest = String(search || "").replace(/^\?/, "");
      if (rest) query += "&" + rest;
      return String(pathname || "") + query + String(hash || "");
    }

    function readRaw() {
      try {
        return localStorage.getItem(PAY_LINK_KEY);
      } catch (e) {
        return null;
      }
    }

    // The pure parts, so `npm test` can check them without a browser.
    window.__rbPayLink = {
      samePage: samePage,
      parseRecord: parseRecord,
      isFresh: isFresh,
      hasOrderParam: hasOrderParam,
      buildUrl: buildUrl,
    };

    var loc = window.location;
    var hist = window.history;
    if (!loc || !hist || !hist.replaceState) return;
    if (!samePage(loc.pathname)) return;
    if (hasOrderParam(loc.search)) {
      debug("address already carries the order");
      return;
    }

    var record = parseRecord(readRaw());
    if (!isFresh(record, Date.now())) {
      debug("no usable record", record);
      return;
    }

    var url = buildUrl(loc.pathname, loc.search, loc.hash, record);
    hist.replaceState(hist.state, "", url);
    debug("address restored", url);
  } catch (e) {}
})();

/* ===================== 14. Failed payment -> /payment-result ===================== */
/* WayForPay has one return address for every outcome, and in Tilda it is
   /thanks. A customer whose card was declined landed on "thank you" and never
   saw the page with "pay on delivery" / "try the card again" — she only found
   it later through Viber or SMS.

   On /thanks this block asks the payment-rescue backend about the order
   section 12 recorded at submit (`localStorage.rb_pay_link`). Only a confirmed
   refusal — `declined` or `expired` — moves the customer, with
   location.replace, to /payment-result?ref=…&t=…. Everything else keeps her on
   /thanks exactly as before: `approved`, `cod`, `reordered`, `pending` that
   does not settle within about a minute, any HTTP error, no record, no answer.
   A paid order is never redirected, so section 9 still fires its Purchase.

   While the checks run the page is hidden behind a white screen with
   "Перевіряємо оплату…" and a spinner: a customer whose card was refused used
   to read "Замовлення прийнято" and see the upsell block for about three
   seconds before being moved. The screen is a class on <html> plus one
   <style>, so nothing has to be built inside the hidden <body> and there is
   no flash of content. It comes off on the first answer that is not a
   refusal, at the end of the schedule, on any error caught here, and in any
   case after LOADER_MAX_MS — the checks carry on after that ceiling, and a
   late refusal still moves the customer. A confirmed refusal keeps the screen
   on until /payment-result paints. Its own off switch is
   `window.RB_PAY_LOADER_OFF = true`: the checks and the redirect stay, the
   screen does not appear.

   It only acts on a fresh record (section 12 wrote it within the last two
   hours) and once per order per tab. Section 12 removes the record when a newer
   order is paid on delivery, so an old failed order cannot hijack a new
   /thanks. Every failure is swallowed; `console.debug` output only appears
   with `window.RB_PAY_REDIRECT_DEBUG = true`.

   Off switch: `window.RB_PAY_REDIRECT_OFF = true` before the bundle, or the
   backend answering 404 for /status. Rollback: repin the bundle to the
   previous tag. */
(function () {
  try {
    var STATUS_URL =
      "https://payment-handler.site/kommo_service/payment-rescue/status";
    var THANKS_PATH = "/thanks";
    var PAGE_PATH = "/payment-result";
    var PAY_LINK_KEY = "rb_pay_link";
    var DONE_PREFIX = "rb_pay_redirect:";
    // A record older than this is not a return from the payment page.
    var FRESH_MS = 2 * 60 * 60 * 1000;
    // Seconds before each check: about a minute in all. WayForPay usually
    // reports a refusal within seconds; slower cases are left to Viber/SMS.
    var SCHEDULE = [0, 3, 4, 5, 8, 10, 15, 15];
    var REQUEST_TIMEOUT_MS = 8000;
    // The class is on <html>, so the loader itself lives outside the hidden
    // <body> — see LOADER_CSS, where the same name is spelled out.
    var LOADER_CLASS = "rb-pay-checking";
    var LOADER_STYLE_ID = "robeauty-pay-loader-style";
    // However the checks end, the page is never hidden for longer than this.
    var LOADER_MAX_MS = 8000;
    var LOADER_CSS =
      "html.rb-pay-checking body{visibility:hidden}" +
      "html.rb-pay-checking::before{content:'Перевіряємо оплату…';" +
      "position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483646;" +
      "display:flex;align-items:center;justify-content:center;" +
      "padding-top:52px;background:#fff;color:#2d2d2d;text-align:center;" +
      "font:400 17px/1.4 'CenturyGothic',Arial,sans-serif}" +
      "html.rb-pay-checking::after{content:'';position:fixed;top:50%;left:50%;" +
      "z-index:2147483647;width:28px;height:28px;margin:-48px 0 0 -14px;" +
      "border:3px solid rgba(0,0,0,.15);border-top-color:#1a1a1a;" +
      "border-radius:50%;animation:rb-pay-spin .8s linear infinite}" +
      "@keyframes rb-pay-spin{to{transform:rotate(360deg)}}" +
      "@media (prefers-reduced-motion:reduce){" +
      "html.rb-pay-checking::after{animation:none}}";

    function debug(msg, data) {
      if (window.RB_PAY_REDIRECT_DEBUG !== true) return;
      if (window.console && console.debug) {
        console.debug("[rb-pay-redirect]", msg, data);
      }
    }

    /* ---------- the white screen shown while the checks run ---------- */

    var loaderOn = false;
    /* Set the moment a refusal is confirmed. After that the page must stay
       hidden until /payment-result paints: unhiding it — the ceiling below is
       the only candidate — would flash exactly the "order accepted" this
       block exists to hide. */
    var redirecting = false;

    function setLoaderClass(on) {
      var root = document.documentElement;
      if (!root) return;
      if (root.classList) {
        if (on) root.classList.add(LOADER_CLASS);
        else root.classList.remove(LOADER_CLASS);
        return;
      }
      // Safari before 5.1 has no classList, and className is a plain string.
      var names = (" " + String(root.className || "") + " ").replace(
        " " + LOADER_CLASS + " ",
        " ",
      );
      if (on) names += LOADER_CLASS;
      root.className = names.replace(/^\s+|\s+$/g, "");
    }

    /* One <style> with an id, inserted once — the same shape as the cart
       styles in section 10. The bundle is a synchronous script in <head>, so
       this runs before <body> exists and nothing is ever painted unhidden. */
    function showLoader() {
      if (window.RB_PAY_LOADER_OFF === true) return;
      try {
        var head = document.head || document.getElementsByTagName("head")[0];
        if (!head || !document.documentElement) return;
        if (!document.getElementById(LOADER_STYLE_ID)) {
          var style = document.createElement("style");
          style.id = LOADER_STYLE_ID;
          style.textContent = LOADER_CSS;
          head.appendChild(style);
        }
        setLoaderClass(true);
        loaderOn = true;
      } catch (e) {}
    }

    /* The <style> is left in place: without the class it matches nothing. */
    function hideLoader() {
      if (!loaderOn || redirecting) return;
      loaderOn = false;
      try {
        setLoaderClass(false);
      } catch (e) {}
      debug("page shown");
    }

    // `/thanks/` and `/thanks` are the same page; thanks1, thx-claude are not.
    function isThanks(pathname) {
      var path = String(pathname || "");
      if (path.length > 1) path = path.replace(/\/+$/, "");
      return path === THANKS_PATH;
    }

    function parseRecord(raw) {
      var record;
      try {
        record = JSON.parse(raw || "null");
      } catch (e) {
        return null;
      }
      if (!record || record.v !== 1) return null;
      if (!record.ref || !record.t) return null;
      if (typeof record.ts !== "number") return null;
      return record;
    }

    function isFresh(record, now) {
      if (!record) return false;
      var age = now - record.ts;
      return age >= 0 && age <= FRESH_MS;
    }

    /* What one answer of /status means here: "go", "stop" or "wait". */
    function decide(httpStatus, body) {
      if (httpStatus === 409 || httpStatus === 429 || httpStatus >= 500) {
        return "wait";
      }
      if (httpStatus !== 200) return "stop";
      var st = body && body.status;
      if (st === "declined" || st === "expired") return "go";
      if (st === "pending") return "wait";
      return "stop";
    }

    function targetUrl(record) {
      return (
        PAGE_PATH +
        "?ref=" +
        encodeURIComponent(record.ref) +
        "&t=" +
        encodeURIComponent(record.t)
      );
    }

    function statusUrl(record) {
      return (
        STATUS_URL +
        "?ref=" +
        encodeURIComponent(record.ref) +
        "&t=" +
        encodeURIComponent(record.t)
      );
    }

    // The pure parts, so `npm test` can check them without a browser.
    window.__rbPayRedirect = {
      isThanks: isThanks,
      parseRecord: parseRecord,
      isFresh: isFresh,
      decide: decide,
      targetUrl: targetUrl,
      SCHEDULE: SCHEDULE,
    };

    if (window.RB_PAY_REDIRECT_OFF === true) return;
    var loc = window.location;
    if (!loc || !loc.replace || !isThanks(loc.pathname)) return;
    if (typeof fetch !== "function") return;

    var record;
    try {
      record = parseRecord(localStorage.getItem(PAY_LINK_KEY));
    } catch (e) {
      record = null;
    }
    if (!isFresh(record, Date.now())) {
      debug("no fresh record", record);
      return;
    }

    var doneKey = DONE_PREFIX + record.ref;
    try {
      if (sessionStorage.getItem(doneKey)) {
        debug("already redirected once for", record.ref);
        return;
      }
    } catch (e) {}

    function ask(cb) {
      var settled = false;
      var finish = function (code, body) {
        if (settled) return;
        settled = true;
        cb(code, body);
      };
      var timer = setTimeout(function () {
        finish(0, null);
      }, REQUEST_TIMEOUT_MS);
      fetch(statusUrl(record), { credentials: "omit", cache: "no-store" })
        .then(function (r) {
          if (r.status !== 200) return finish(r.status, null);
          return r.json().then(
            function (j) {
              finish(200, j);
            },
            function () {
              finish(200, null);
            },
          );
        })
        .catch(function () {
          finish(0, null);
        })
        .then(function () {
          clearTimeout(timer);
        });
    }

    var step = 0;
    function next() {
      if (step >= SCHEDULE.length) {
        hideLoader();
        debug("no refusal within the schedule, staying on /thanks");
        return;
      }
      var delay = SCHEDULE[step] * 1000;
      step += 1;
      setTimeout(function () {
        ask(function (code, body) {
          try {
            // No answer at all (network, adblock, timeout) is worth a retry.
            var verdict = code === 0 ? "wait" : decide(code, body);
            debug("answer", { code: code, body: body, verdict: verdict });
            if (verdict === "go") {
              redirecting = true;
              try {
                sessionStorage.setItem(doneKey, "1");
              } catch (e) {}
              loc.replace(targetUrl(record));
              return;
            }
            if (verdict === "wait") {
              next();
              return;
            }
            hideLoader();
          } catch (e) {
            hideLoader();
          }
        });
      }, delay);
    }

    showLoader();
    /* The ceiling is armed before the first request on purpose: a blocked
       fetch, a request that never answers or an exception must not be able to
       leave the customer looking at a white screen. */
    setTimeout(hideLoader, LOADER_MAX_MS);
    next();
  } catch (e) {}
})();

/* ===================== 15. Rescued payment -> purchase events ===================== */
/* A refused card leaves the purchase events held: the GA4 purchase and the
   Google Ads conversions wait in `rb_held_purchase` (section 9), the Meta and
   TikTok Purchase in `rb_meta_pending` (section 3). Both wait for tilda-orders
   to confirm a paid order, and for a rescued order that confirmation never
   comes: Tilda learns nothing about the switch to cash on delivery or about
   the retry invoice, so the order never reaches our backend and the purchase
   was lost for good.

   This block releases what is held, in the two places where the rescue shows:

   - on /payment-result, where the page block announces it in `dataLayer` as
     `cod_switch_success` or `payment_retry_success`;
   - on any page, when the retry invoice was paid: WayForPay returns to the
     site root, not to /payment-result, so that announcement never happens.
     The marker the block leaves behind (`rb_pay_result`) says which order it
     was, and one question to /payment-rescue/status says whether it was paid.
     Only "approved" releases anything.

   The order number must match the one in the record, and sections 3 and 9
   delete their record as they send it, so a purchase goes out once. Nothing
   held on this device — she opened the Viber link on her phone — means nothing
   is sent: this block never builds a purchase of its own.

   `dataLayer.push` is not replaced: GTM swaps it for its own function whenever
   it loads. The array is read with a cursor instead, which also picks up an
   announcement pushed before this block started looking.

   Apart from the two records, cleared through sections 3 and 9, it only reads.
   Every failure is swallowed; `console.debug` output only appears with
   `window.RB_RESCUE_DEBUG = true`.

   Rollback: repin the bundle to @robeauty-v1.0.33. */
(function () {
  try {
    var PAGE_PATH = "/payment-result";
    var STATUS_URL =
      "https://payment-handler.site/kommo_service/payment-rescue/status";
    // What the page block pushes once the rescue went through.
    var EVENTS = ["cod_switch_success", "payment_retry_success"];
    var HELD_KEY = "rb_held_purchase";
    var PENDING_KEY = "rb_meta_pending";
    // The page block writes this one, not us: {ref, result, ts}.
    var RESULT_KEY = "rb_pay_result";
    var PAY_LINK_KEY = "rb_pay_link";
    // The link and its token die with the snapshot, a day after the order.
    var FRESH_MS = 24 * 60 * 60 * 1000;
    var POLL_MS = 300;
    // The page is open for minutes; after that no announcement is coming.
    var MAX_MS = 15 * 60 * 1000;
    var REQUEST_TIMEOUT_MS = 8000;

    function debug(msg, data) {
      if (window.RB_RESCUE_DEBUG !== true) return;
      if (window.console && console.debug) {
        console.debug("[rb-rescue]", msg, data);
      }
    }

    function readJson(key) {
      try {
        return JSON.parse(localStorage.getItem(key) || "null");
      } catch (e) {
        return null;
      }
    }

    /* Tilda's stat id is `T202609-1374965894`; the order is the digits. */
    function bareOrderId(raw) {
      var id = String(raw == null ? "" : raw)
        .trim()
        .replace(/^T\d+-/i, "");
      return /^\d{6,12}$/.test(id) ? id : "";
    }

    /* The WayForPay reference is `<project>_<order>`. */
    function orderFromRef(ref) {
      var match = String(ref == null ? "" : ref).match(/(\d{6,12})$/);
      return match ? match[1] : "";
    }

    // `/payment-result/` and `/payment-result` are the same page.
    function samePage(pathname) {
      var path = String(pathname || "");
      if (path.length > 1) path = path.replace(/\/+$/, "");
      return path === PAGE_PATH;
    }

    /* The order a held record belongs to, "" when there is no record. */
    function heldOrder() {
      var held = readJson(HELD_KEY);
      return held ? bareOrderId(held.id) : "";
    }

    function pendingOrder() {
      var pending = readJson(PENDING_KEY);
      return pending ? bareOrderId(pending.orderId) : "";
    }

    function hasRecordFor(order) {
      if (!order) return false;
      return heldOrder() === order || pendingOrder() === order;
    }

    /* Is anything held here at all? A raw look, without parsing: the watcher
       below asks three times a second, and a held GA4 push is not small. */
    function anyRecordStored() {
      try {
        return !!(
          localStorage.getItem(HELD_KEY) || localStorage.getItem(PENDING_KEY)
        );
      } catch (e) {
        return false;
      }
    }

    /* Sections 9 and 3 do the sending, each from its own record, and each
       deletes that record — so this cannot send the same purchase twice. */
    function release(order) {
      var gate = window.rbPaidGate;
      if (!gate) return;
      try {
        if (gate.releaseHeldFor) gate.releaseHeldFor(order);
      } catch (e) {}
      try {
        if (gate.firePendingFor) gate.firePendingFor(order);
      } catch (e) {}
      debug("released", order);
    }

    /* ---------- on /payment-result: the announcement in dataLayer ---------- */

    var seen = 0;

    function scan() {
      var dl = window.dataLayer;
      if (!dl || !dl.length) return;
      while (seen < dl.length) {
        var item = dl[seen] || {};
        seen++;
        var name = String(item.event || "");
        if (!name) continue;
        var known = false;
        for (var i = 0; i < EVENTS.length; i++) {
          if (EVENTS[i] === name) known = true;
        }
        if (!known) continue;
        var order = orderFromRef(item.order_ref);
        debug("announcement", name);
        // Somebody else's order: her records stay where they are.
        if (hasRecordFor(order)) release(order);
      }
    }

    function watchAnnouncements() {
      var started = Date.now();
      scan();
      var timer = setInterval(function () {
        try {
          scan();
          if (!anyRecordStored() || Date.now() - started > MAX_MS) {
            clearInterval(timer);
          }
        } catch (e) {
          clearInterval(timer);
        }
      }, POLL_MS);
    }

    /* ---------- anywhere: the retry invoice paid at WayForPay ---------- */

    /* The order to ask about, or null. The marker must be a retry of this
       day, it must point at the same order as our own record of the link, and
       there must be something held for that order — otherwise there is no
       reason to ask anybody anything. */
    function retryTarget(now) {
      var result = readJson(RESULT_KEY);
      if (!result || String(result.result || "") !== "retry") return null;
      var age = now - (typeof result.ts === "number" ? result.ts : 0);
      if (age < 0 || age > FRESH_MS) return null;
      var link = readJson(PAY_LINK_KEY);
      if (!link || link.v !== 1 || !link.ref || !link.t) return null;
      if (String(link.ref) !== String(result.ref)) return null;
      var order = bareOrderId(link.order) || orderFromRef(link.ref);
      if (!hasRecordFor(order)) return null;
      return { ref: String(link.ref), t: String(link.t), order: order };
    }

    /* One question per page load. Only "approved" releases anything; every
       other answer, and every failure, leaves the records as they are. */
    function askStatus(target) {
      var url =
        STATUS_URL +
        "?ref=" +
        encodeURIComponent(target.ref) +
        "&t=" +
        encodeURIComponent(target.t);
      var ctl =
        typeof AbortController === "function" ? new AbortController() : null;
      var timer = setTimeout(function () {
        if (ctl) ctl.abort();
      }, REQUEST_TIMEOUT_MS);
      fetch(url, {
        credentials: "omit",
        cache: "no-store",
        signal: ctl ? ctl.signal : undefined,
      })
        .then(function (r) {
          return r && r.ok ? r.json() : null;
        })
        .then(function (body) {
          clearTimeout(timer);
          var status = body ? String(body.status || "").toLowerCase() : "";
          debug("retry status", status);
          if (status !== "approved") return;
          if (!hasRecordFor(target.order)) return;
          release(target.order);
        })
        .catch(function () {
          clearTimeout(timer);
          debug("retry status failed");
        });
    }

    // The pure parts, so `npm test` can check them without a browser.
    window.__rbRescue = {
      samePage: samePage,
      orderFromRef: orderFromRef,
      retryTarget: retryTarget,
      hasRecordFor: hasRecordFor,
    };

    var onReady = function () {
      try {
        if (!anyRecordStored()) {
          debug("nothing held on this device");
          return;
        }
        if (samePage(window.location.pathname)) watchAnnouncements();
        var target = retryTarget(Date.now());
        if (target) askStatus(target);
      } catch (e) {}
    };

    // Section 3 installs `firePendingFor` on DOMContentLoaded, and its
    // listener was registered before this one, so by now the gate is whole.
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", onReady);
    } else {
      onReady();
    }
  } catch (e) {}
})();

/* ===================== 16. Card payment incentive A/B ===================== */
/* A/B "+50 ₴ in bonuses for paying by card" in the main cart (Vlad, CRO,
   19.11.2026). Two groups from the GrowthBook feature `card_pay_incentive`:
   `control` — the cart as it is; `bonus_50` — the card option reads
   "Карткою онлайн / +50 ₴ бонусами", a note under the payment block says when
   the bonus is credited, and a line under the cashback row shows it while the
   card is the chosen payment. The default payment method, the total, the
   button and the order of the blocks are not touched, and nothing is removed.

   The group is read from GrowthBook only while the main cart is open, so
   GrowthBook's `experiment_viewed` (the trackingCallback in the site head)
   counts cart openers and not every visitor. The split is by `gbuuid`, so a
   returning visitor keeps her group. A feature GrowthBook does not know —
   before the launch, after the feature is archived, or when its CDN is
   blocked — means no group: the cart stays as it is and no field is written.

   In both groups the group goes into a hidden `ab_variant` field of the main
   cart form, the same way as `visited_pages` (section 6), so Tilda carries it
   into the Kommo deal (field AB_VARIANT) and into our webhook. kommo-service
   credits the 50 ₴ from that field once the deal is won. Section 12 sends the
   same field with the cart snapshot.

   On /thanks, after a card order of the `bonus_50` group, a line above the
   upsell block says the bonus comes after the parcel is received. "A card
   order" is the record section 12 wrote at submit (`localStorage.rb_pay_link`,
   removed by a newer order paid on delivery); a refused card never gets to
   read it, because section 14 moves that customer to /payment-result.

   By hand: `?rbpay=bonus_50` or `?rbpay=control` holds a group until the tab
   is closed, without asking GrowthBook; `?rbpay=reset` lets go of it.

   Off switches: stop the experiment or archive the feature in GrowthBook (no
   release needed); `window.RB_CARD_BONUS_OFF = true` in the page code before
   the cart opens; or repin the bundle to @robeauty-v1.0.38. */
(function () {
  try {
    var FEATURE = "card_pay_incentive";
    var VARIANT_A = "control";
    var VARIANT_B = "bonus_50";
    var FIELD = "ab_variant";
    // Only the main cart: the upsell cart on /thanks is a separate order.
    var MAIN_CART_FORM_ID = "form665507684";
    var PREVIEW_PARAM = "rbpay";
    var PREVIEW_KEY = "rb_pay_preview";
    var GROUP_KEY = "rb_pay_ab";
    var PAY_LINK_KEY = "rb_pay_link";
    var CARD_VALUE = "wayforpay";
    var THANKS_PATH = "/thanks";
    // A card order older than this is not the one she has just paid for.
    var THANKS_FRESH_MS = 2 * 60 * 60 * 1000;
    var ROOT_CLASS = "rb-pay-b";
    var STYLE_ID = "rb-pay-b-css";
    var TEXT = {
      labelTop: "Карткою онлайн",
      labelBonus: "+50 ₴ бонусами",
      note: "Бонус нарахуємо на бонусний рахунок після отримання замовлення.",
      line: "+50 ₴ бонусами за оплату карткою онлайн",
      thanks: "+50 ₴ бонусами нарахуємо після отримання посилки",
    };
    var CSS =
      ".rb-pay-b .t706 .paylabel .rb-pay-b__bonus{display:block;font-weight:700;" +
      "color:#1a1a1a;white-space:nowrap}" +
      ".rb-pay-b .t706 .rb-pay-b__note{font-size:11px;line-height:1.35;" +
      "color:#6a6a6a;margin:6px 2px 0}" +
      ".rb-pay-b .t706 .rb-pay-b__line{font-size:12px;line-height:1.4;" +
      "color:#1a1a1a;font-weight:700;margin-top:4px}" +
      ".rb-pay-b .t706 .rb-pay-b__line[hidden]{display:none}" +
      ".rb-pay-b__thanks{box-sizing:border-box;width:calc(100% - 32px);" +
      "max-width:560px;margin:12px auto 0;padding:10px 14px;" +
      "border-radius:12px;background:#f4f4f4;color:#1a1a1a;text-align:center;" +
      "font:700 13px/1.4 'CenturyGothic',Arial,sans-serif}";

    function debug(msg, data) {
      if (window.RB_CARD_BONUS_DEBUG !== true) return;
      if (window.console && console.debug) {
        console.debug("[rb-pay-ab]", msg, data);
      }
    }

    function isVariant(value) {
      return value === VARIANT_A || value === VARIANT_B;
    }

    /* The group held by hand, or null. `?rbpay=` wins over what the tab holds;
       an unknown value changes nothing. */
    function previewVariant(search, storage) {
      var held = null;
      try {
        var m = String(search || "").match(/[?&]rbpay=([^&#]*)/);
        var asked = m ? decodeURIComponent(m[1]) : null;
        if (asked === "reset") storage.removeItem(PREVIEW_KEY);
        else if (isVariant(asked)) storage.setItem(PREVIEW_KEY, asked);
        held = storage.getItem(PREVIEW_KEY);
      } catch (e) {}
      return isVariant(held) ? held : null;
    }

    /* What GrowthBook says, or null while it has no such feature (not loaded
       yet, not created, archived) or the value is not one of the two groups.
       `evalFeature` is also what makes GrowthBook report the exposure. */
    function featureVariant(gb) {
      if (!gb || typeof gb.evalFeature !== "function") return null;
      var result = gb.evalFeature(FEATURE);
      if (!result || result.source === "unknownFeature") return null;
      return isVariant(result.value) ? result.value : null;
    }

    // "+50 ₴ …" is promised for the card only, so the line follows the choice.
    function lineShown(variant, paymentValue) {
      return variant === VARIANT_B && paymentValue === CARD_VALUE;
    }

    function parseJson(raw) {
      try {
        return JSON.parse(raw || "null");
      } catch (e) {
        return null;
      }
    }

    /* /thanks: the group this browser was last shown, and a card order placed
       from it a moment ago. Both records are ours (this section, section 12). */
    function thanksLineDue(groupRaw, payLinkRaw, now) {
      var group = parseJson(groupRaw);
      if (!group || group.v !== 1 || group.variant !== VARIANT_B) return false;
      var link = parseJson(payLinkRaw);
      if (!link || link.v !== 1 || typeof link.ts !== "number") return false;
      var age = now - link.ts;
      if (age < 0 || age > THANKS_FRESH_MS) return false;
      // The group must have been known when that order was placed.
      return typeof group.ts === "number" && group.ts <= link.ts;
    }

    // The pure parts, so `npm test` can check them without a browser.
    window.__rbCardBonus = {
      previewVariant: previewVariant,
      featureVariant: featureVariant,
      lineShown: lineShown,
      thanksLineDue: thanksLineDue,
    };

    var gbInstance = null;
    var variant = null;

    function off() {
      return window.RB_CARD_BONUS_OFF === true;
    }

    function cartOpen() {
      var body = document.body;
      if (body && body.classList.contains("t706__body_cartwinshowed")) return true;
      return !!document.querySelector(".t706__cartwin_showed");
    }

    function ensureCss() {
      if (document.getElementById(STYLE_ID)) return;
      var st = document.createElement("style");
      st.id = STYLE_ID;
      st.textContent = CSS;
      document.head.appendChild(st);
    }

    /* Once known, the group stays for this page: the cart must not change
       under her hands if the experiment is stopped while she is ordering. */
    function resolveVariant() {
      if (variant) return variant;
      var held = null;
      try {
        held = previewVariant(window.location.search, sessionStorage);
      } catch (e) {}
      var found = held;
      // GrowthBook is asked only with the cart open — see the header.
      if (!found && cartOpen()) found = featureVariant(gbInstance);
      if (!found) return null;
      variant = found;
      // For the /thanks line. Kept with its first date while the group is
      // the same: /thanks asks whether it was known before the order.
      try {
        var stored = parseJson(localStorage.getItem(GROUP_KEY));
        if (!stored || stored.v !== 1 || stored.variant !== variant) {
          localStorage.setItem(
            GROUP_KEY,
            JSON.stringify({ v: 1, variant: variant, ts: Date.now() }),
          );
        }
      } catch (e) {}
      debug("group", { variant: variant, by: held ? "preview" : "growthbook" });
      return variant;
    }

    function stampForm(value) {
      var form = document.getElementById(MAIN_CART_FORM_ID);
      if (!form) return;
      var input = form.querySelector('input[name="' + FIELD + '"]');
      if (!input) {
        input = document.createElement("input");
        input.type = "hidden";
        input.name = FIELD;
        form.appendChild(input);
      }
      if (input.value !== value) input.value = value;
    }

    /* Group B on top of whatever cart is drawn (the compact one or Tilda's
       own). Every step checks before it writes, so a second run changes
       nothing — which is also what stops the observer below from looping. */
    function drawGroupB() {
      var cart = document.querySelector(".t706");
      if (!cart) return;
      var card = cart.querySelector(
        'input[name="paymentsystem"][value="' + CARD_VALUE + '"]',
      );
      if (!card) return;

      document.documentElement.classList.add(ROOT_CLASS);
      ensureCss();

      var label = card.closest("label");
      var wrap = label && label.parentElement;

      // 1) the card option's caption; the footer block redraws it at times
      var caption = label && label.querySelector(".paylabel");
      if (caption && !caption.querySelector(".rb-pay-b__bonus")) {
        caption.textContent = TEXT.labelTop + " ";
        var bonus = document.createElement("span");
        bonus.className = "rb-pay-b__bonus";
        bonus.textContent = TEXT.labelBonus;
        caption.appendChild(bonus);
      }

      // 2) the note under the payment block
      if (wrap && !cart.querySelector(".rb-pay-b__note")) {
        var note = document.createElement("div");
        note.className = "rb-pay-b__note";
        note.textContent = TEXT.note;
        wrap.insertAdjacentElement("afterend", note);
      }

      // 3) the line under the cashback row — only while the card is chosen.
      // The cashback row and the totals are drawn by footer blocks, sometimes
      // after the payment block; the line moves under them once they exist.
      var line = cart.querySelector(".rb-pay-b__line");
      if (!line) {
        line = document.createElement("div");
        line.className = "rb-pay-b__line";
        line.textContent = TEXT.line;
      }
      var anchor =
        cart.querySelector(".rbc-cashback-line") ||
        cart.querySelector(".rb-totals") ||
        cart.querySelector(".rb-pay-b__note");
      if (!anchor) return;
      if (line.previousElementSibling !== anchor) {
        anchor.insertAdjacentElement("afterend", line);
      }
      var hide = !lineShown(VARIANT_B, card.checked ? CARD_VALUE : "");
      if (line.hidden !== hide) line.hidden = hide;
    }

    function tick() {
      try {
        if (off()) return;
        var v = resolveVariant();
        if (!v) return;
        stampForm(v);
        if (v === VARIANT_B) drawGroupB();
      } catch (e) {
        debug("tick failed", e);
      }
    }

    var scheduled = false;
    function schedule() {
      if (scheduled) return;
      scheduled = true;
      setTimeout(function () {
        scheduled = false;
        tick();
      }, 60);
    }

    function showThanksLine() {
      try {
        if (off()) return;
        var path = String(window.location.pathname || "").replace(/\/+$/, "");
        if (path !== THANKS_PATH) return;
        var due = thanksLineDue(
          localStorage.getItem(GROUP_KEY),
          localStorage.getItem(PAY_LINK_KEY),
          Date.now(),
        );
        if (!due) return;
        var anchor = document.getElementById("rbt");
        if (!anchor || !anchor.parentNode) return;
        if (document.querySelector(".rb-pay-b__thanks")) return;
        ensureCss();
        var box = document.createElement("div");
        box.className = "rb-pay-b__thanks";
        box.textContent = TEXT.thanks;
        anchor.parentNode.insertBefore(box, anchor);
      } catch (e) {
        debug("thanks line failed", e);
      }
    }

    function start() {
      showThanksLine();
      tick();
      document.addEventListener(
        "change",
        function (e) {
          if (e.target && e.target.name === "paymentsystem") schedule();
        },
        true,
      );
      // GrowthBook loads its features after the page; this is its "ready".
      document.addEventListener("growthbookdata", schedule);
      try {
        // Tilda flips a class on <body> when the cart opens or closes.
        new MutationObserver(schedule).observe(document.body, {
          attributes: true,
          attributeFilter: ["class"],
        });
        // The cart is redrawn (products, the compact cart, the payment
        // captions) — the group B texts go back in after each redraw.
        var cart = document.querySelector(".t706");
        if (cart) {
          new MutationObserver(schedule).observe(cart, {
            childList: true,
            subtree: true,
          });
        }
      } catch (e) {}
      // Safety net for a redraw the observers miss; same as sections 6 and 7.
      setInterval(tick, 1000);
    }

    // The GrowthBook bundle hands its instance to everything queued here —
    // at once if it is already loaded, on load otherwise.
    window.growthbook_queue = window.growthbook_queue || [];
    window.growthbook_queue.push(function (gb) {
      gbInstance = gb;
      schedule();
    });

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", start);
    } else {
      start();
    }
  } catch (e) {}
})();

/* ===================== 17. Cart price guard ===================== */
/* Keeps Tilda's price check from rewriting the prices of cart lines that came
   from the #order buttons (reproduced 01.12.2026).

   Why: tilda-cart-1.1 -> tcart__updateProductsPrice. When the cart is opened
   3+ hours after its last change, Tilda asks /api/getpriceproducts/ and gets
   PRICE_CHANGED with the old prices of the page blocks. The answer is matched
   to the cart lines by uid||lid; lines from #order buttons have both empty, so
   the price of EVERY such product in the answer lands on ALL such lines (the
   last one wins). Result: orders of 27.11–01.12 with prices 690, 430, 389…

   What the section does:
    1) wraps tcart__updateProductsPrice: lines without uid/lid (#order buttons,
       upsell) are not sent to the check; just in case, their prices are
       remembered and put back for 15 s after the call if Tilda rewrote them.
       (Without this, an upsell line in the cart makes the server answer
       NOT_FOUND_PRODUCT and Tilda deletes ALL such lines — the cart empties.)
    2) heals carts that are already broken: lines "Name [sku:X]" without
       uid/lid (except upsell ".", constructor sets "(у наборі)", promos
       "1+1", "3=1"… and 1 ₴ gifts) get the price from window.RB_PRICES (the
       single price list in the footer) — on load, when the cart opens and
       once a second.

   Diagnostics: rbPriceGuard.report() in the console; dataLayer event
   rb_price_guard (action: restore / heal).
   Off switch: window.RB_PRICE_GUARD_OFF = true before this script.

   Moved from the Tilda footer block rec6410013903 (01.12.2026). While that
   block is still in the footer, it sees window.rbPriceGuard from the head and
   does nothing. */
(function () {
  'use strict';
  if (window.rbPriceGuard || window.RB_PRICE_GUARD_OFF) return;
  if (/^\/thanks/.test(location.pathname)) return;

  var PROMO = /(1\s*[=+]\s*[1-4]|[2-4]\s*(?:=|за)\s*(?:ціною\s*|ціну\s*)?1(?![0-9])|(?:^|[^a-zа-яіїє])[xх×]\s*[2-4](?![0-9])|[2-4]\s*[xх×](?![a-zа-я])|[2-4]\s*шт|[2-4]\s*по\s*ціні|[2-4]\s*бокс|подарун|друг[аи]\s*в\s*подар)/i;
  var RESTORE_MS = 15000;
  var events = [];

  function num(v) { var n = parseFloat(String(v == null ? '' : v).replace(/\s/g, '').replace(',', '.')); return isFinite(n) ? n : 0; }
  function qty(v) { var n = parseInt(v, 10); return isNaN(n) || n < 1 ? 1 : n; }
  function dec(s) { try { return decodeURIComponent(s); } catch (e) { return s; } }
  function live() { var t = window.tcart; return t && Array.isArray(t.products) ? t.products : []; }
  function idless(p) { return !!p && p.deleted !== 'yes' && !p.uid && !p.lid; }
  function skuOf(p) { var m = dec(String((p && p.name) || '')).match(/\[sku:([^\]]+)\]/); return m ? m[1].trim() : ''; }
  function short(p) { return dec(String(p.name || '')).replace(/\s*\[sku:[^\]]*\]/, '').slice(0, 60); }
  function call(name) { if (typeof window[name] === 'function') { try { window[name](); } catch (e) {} } }
  function commit() {
    call('tcart__updateTotalProductsinCartObj');
    call('tcart__saveLocalObj');
    call('tcart__reDrawProducts');
    call('tcart__reDrawTotal');
    call('tcart__reDrawCartIcon');
  }
  function note(action, list) {
    events.push({ at: new Date().toISOString(), action: action, lines: list });
    if (events.length > 50) events.shift();
    try { (window.dataLayer = window.dataLayer || []).push({ event: 'rb_price_guard', rb_price_guard_action: action, rb_price_guard_lines: list.length }); } catch (e) {}
    try { if (window.console && console.info) console.info('[rb-price-guard] ' + action, list); } catch (e) {}
  }

  /* The price the line must have by the single price list, or null — the line is not ours (upsell, constructor, promo, gift) */
  function rightPrice(p) {
    if (!idless(p)) return null;
    var name = dec(String(p.name || ''));
    if (/^\s*\./.test(name) || /\(у наборі\)/i.test(name) || PROMO.test(name)) return null;
    var sku = skuOf(p); if (!sku) return null;
    var rb = window.RB_PRICES && window.RB_PRICES[sku];
    if (!(rb > 1)) return null;
    if (num(p.price) <= 1) return null;
    return Math.round(rb);
  }

  /* 2) Healing: a line "Name [sku:X]" with a price not from the price list */
  function heal(reason) {
    var fixed = [];
    var ps = live();
    for (var i = 0; i < ps.length; i++) {
      var p = ps[i], want = rightPrice(p);
      if (want === null || Math.round(num(p.price)) === want) continue;
      fixed.push({ name: short(p), sku: skuOf(p), from: num(p.price), to: want, reason: reason });
      p.price = want;
      p.amount = want * qty(p.quantity);
    }
    if (fixed.length) { commit(); note('heal', fixed); }
    return fixed.length;
  }

  /* 1) Wrapper around Tilda's price check: put back the prices of lines without uid/lid that it rewrote */
  function wrapCheck() {
    var orig = window.tcart__updateProductsPrice;
    if (typeof orig !== 'function' || orig.__rbGuard) return !!(orig && orig.__rbGuard);
    var wrapped = function () {
      var snap = [];
      var ps = live();
      for (var i = 0; i < ps.length; i++) {
        var p = ps[i];
        if (!idless(p) || /\(у наборі\)/i.test(dec(String(p.name || '')))) continue;
        snap.push({ p: p, name: p.name, price: num(p.price) });
      }
      /* Lines without uid/lid are not sent to the check: for the call, tcart.products holds only catalog products.
         Otherwise the server answers PRICE_CHANGED / NOT_FOUND_PRODUCT for them, and Tilda rewrites the price or DELETES
         all such lines at once (the cart empties if it has an upsell). Tilda handles the answer with the full cart. */
      var t = window.tcart, full = t && Array.isArray(t.products) ? t.products : null, res;
      if (full) t.products = full.filter(function (p) { return p && (p.uid || p.lid); });
      try { res = orig.apply(this, arguments); }
      finally { if (full && t.products !== full) { t.products = full; call('tcart__saveLocalObj'); } }
      if (snap.length) {
        var until = Date.now() + RESTORE_MS;
        var iv = setInterval(function () {
          var back = [];
          var cur = live();
          for (var j = 0; j < snap.length; j++) {
            var e = snap[j], q = e.p;
            if (cur.indexOf(q) === -1) { // the cart was re-read from localStorage — find the line by name
              q = null;
              for (var k = 0; k < cur.length; k++) if (idless(cur[k]) && cur[k].name === e.name) { q = cur[k]; break; }
            }
            if (!q || q.deleted === 'yes') continue;
            if (num(q.price) !== e.price) {
              back.push({ name: short(q), sku: skuOf(q), tilda: num(q.price), kept: e.price });
              q.price = e.price;
              q.amount = e.price * qty(q.quantity);
            }
          }
          if (back.length) { commit(); note('restore', back); }
          if (Date.now() > until) clearInterval(iv);
        }, 100);
      }
      return res;
    };
    wrapped.__rbGuard = true;
    window.tcart__updateProductsPrice = wrapped;
    return true;
  }

  function wrapOpen() {
    var orig = window.tcart__openCart;
    if (typeof orig !== 'function' || orig.__rbGuard) return;
    var w = function () { heal('open'); var r = orig.apply(this, arguments); setTimeout(function () { heal('open+'); }, 600); return r; };
    for (var k in orig) { if (Object.prototype.hasOwnProperty.call(orig, k)) w[k] = orig[k]; }
    w.__rbGuard = true;
    window.tcart__openCart = w;
  }

  var tries = 0;
  var boot = setInterval(function () {
    tries++;
    var ok = wrapCheck();
    wrapOpen();
    if (window.RB_PRICES && live().length) heal('load');
    if ((ok && window.RB_PRICES) || tries > 600) clearInterval(boot); // up to 60 s
  }, 100);
  setInterval(function () { try { wrapCheck(); wrapOpen(); heal('tick'); } catch (e) {} }, 1000);

  window.rbPriceGuard = {
    heal: heal,
    report: function () { return { wrapped: !!(window.tcart__updateProductsPrice && window.tcart__updateProductsPrice.__rbGuard), events: events.slice() }; }
  };
})();

/* ===================== 18. Search understands Russian ===================== */
/* The site is indexed in Ukrainian only, so «сыворотка», «пенка», «спф» gave an
   empty search screen while «сироватка» finds 65 results (checked 25.12.2026).

   What the section does: the words of the query are swapped for the Ukrainian
   ones in the REQUEST, just before it leaves the page. What the customer typed
   stays in the field. Two requests are covered:
     - the search in the header: search.tildacdn.com/search/?q=…
     - the search inside the catalogue: store.tildaapi.one/api/getproductslist/
       ?…filters[query]=…

   A word is swapped only when it starts like a Russian word from the list. The
   search runs on every letter, so an unfinished word counts too: from 4
   letters, or from 3 when it has a letter Ukrainian does not have (ы, э, ъ,
   ё). Everything else goes out untouched.

   Diagnostics: rbSearchRu.translate("сыворотка") in the console.
   Off switch: window.RB_SEARCH_RU_OFF = true before this script. */
(function () {
  try {
    if (window.rbSearchRu || window.RB_SEARCH_RU_OFF) return;

    // [start of the Russian word, Ukrainian word]. The first match wins, so a
    // longer start goes before a shorter one. Whole words, not stems: both
    // searches know the forms of a word and find more by «сироватка» (57 in the
    // catalogue) than by «сироват» (22).
    var STEMS = [
      ["глазами", "очима"],
      ["глаза", "очі"],
      ["сыворот", "сироватка"],
      ["сиворот", "сироватка"],
      ["сироворот", "сироватка"],
      ["сыров", "сироватка"],
      ["сывар", "сироватка"],
      ["сывро", "сироватка"],
      ["пенк", "пінка"],
      ["умыван", "вмивання"],
      ["умывалк", "вмивання"],
      ["очищени", "очищення"],
      ["очищающ", "очищення"],
      ["тоник", "тонік"],
      ["пилинг", "пілінг"],
      ["патчи", "патчі"],
      ["патчей", "патчі"],
      ["морщины", "зморшки"],
      ["морщин", "зморшок"],
      ["лица", "обличчя"],
      ["лицо", "обличчя"],
      ["лицу", "обличчя"],
      ["шеи", "шиї"],
      ["шея", "шиї"],
      ["шею", "шиї"],
      ["веки", "повік"],
      ["веко", "повік"],
      ["отеков", "набряків"],
      ["отёков", "набряків"],
      ["отеки", "набряки"],
      ["отёки", "набряки"],
      ["отечн", "набряки"],
      ["отёчн", "набряки"],
      ["увлажнени", "зволоження"],
      ["увлажн", "зволож"],
      ["восстан", "відновлення"],
      ["питател", "жив"],
      ["гиалуроновая", "гіалуронова"],
      ["гиалуроновой", "гіалуроновою"],
      ["гиалур", "гіалурон"],
      ["гидрофил", "гідрофільна"],
      ["коллаген", "колаген"],
      ["микроигл", "мікроголками"],
      ["керамид", "кераміди"],
      ["бакучиол", "бакучіол"],
      ["ниацинамид", "ніацинамід"],
      ["витамин", "вітамін"],
      ["пигментации", "пігментації"],
      ["пигмент", "пігментація"],
      ["осветл", "освітлення"],
      ["отбел", "освітлення"],
      ["лифтинг", "ліфтинг"],
      ["омолаж", "омолодження"],
      ["омолож", "омолодження"],
      ["подбород", "підборіддя"],
      ["подтяж", "підтяж"],
      ["подтяг", "підтяг"],
      ["прыщ", "акне"],
      ["антицеллюлит", "антицелюліт"],
      ["целлюлит", "целюліт"],
      ["ночной", "нічний"],
      ["ночн", "нічна"],
      ["дневной", "денний"],
      ["дневн", "денна"],
      ["подароч", "подарунковий"],
      ["сертификат", "сертифікат"],
      ["подарок", "подарунок"],
      ["подарк", "подарунок"],
      ["автозагар", "автозасмага"],
      ["темных", "темних"],
      ["тёмных", "темних"],
      ["темные", "темні"],
      ["тёмные", "темні"],
      ["солнцезащит", "сонцезахисний"],
      ["солнц", "сонця"],
      ["защит", "захист"],
      ["сухой", "сухої"],
      ["сухая", "суха"],
      ["жирной", "жирної"],
      ["жирная", "жирна"],
      ["чувствительной", "чутливої"],
      ["чувствит", "чутлива"],
      ["кожи", "шкіри"],
      ["кожа", "шкіра"],
      ["уход", "догляд"],
      ["мужск", "чоловічий"],
      ["мужчин", "чоловічий"],
      ["спф", "spf"],
      ["аргирелин", "argireline"],
      ["аргірелін", "argireline"],
    ];

    // These are swapped only as whole words: Ukrainian words start the same way
    // («глазур», «телогенове», «кругові»).
    var WHOLE = {
      глаз: "очей",
      век: "повік",
      тела: "тіла",
      тело: "тіла",
      кожу: "шкіри",
      кожей: "шкіри",
      загар: "засмага",
      загара: "засмага",
      круги: "кола",
      кругов: "кіл",
      набор: "набір",
      наборы: "набір",
      волос: "волосся",
      волосы: "волосся",
    };

    // And these only next to another word.
    var WORDS = {
      под: "під",
      от: "від",
      против: "проти",
      вокруг: "навколо",
      и: "і",
    };

    function has(list, key) {
      return Object.prototype.hasOwnProperty.call(list, key);
    }

    function translateWord(part) {
      // «спф50»: the number stays.
      var word = part.replace(/\d.*$/, "");
      if (!word) return part;
      // The site writes «SPF 50», and «spf50» finds six times less.
      if (word.toLowerCase() === "спф" && word !== part) {
        return "spf " + part.slice(word.length);
      }
      return translateLetters(word) + part.slice(word.length);
    }

    function translateLetters(word) {
      var low = word.toLowerCase();
      var i;
      if (has(WHOLE, low)) return WHOLE[low];
      for (i = 0; i < STEMS.length; i++) {
        if (low.indexOf(STEMS[i][0]) === 0) return STEMS[i][1];
      }
      var foreign = /[ыэъё]/.test(low);
      if (low.length < (foreign ? 3 : 4)) return word;
      for (i = 0; i < STEMS.length; i++) {
        if (STEMS[i][0].indexOf(low) !== 0) continue;
        // «темн», «пигм»…: a start that is the same in both languages stays.
        if (STEMS[i][1].indexOf(low) === 0) return word;
        return STEMS[i][1].slice(0, Math.max(3, low.length));
      }
      return word;
    }

    function translate(query) {
      var text = String(query || "");
      var swapped = false;
      // Words are at even places, what stands between them is at odd ones.
      var parts = text.split(/([\s\-\/,.+"«»()!?]+)/);
      var out = parts.map(function (part, i) {
        var next = i % 2 ? part : translateWord(part);
        if (next !== part) swapped = true;
        return next;
      });
      // «под» and «от» are swapped only when there is something else in the
      // query («от акне»): alone they are an unfinished word.
      if (swapped || parts.length > 1) {
        out = out.map(function (part, i) {
          var low = part.toLowerCase();
          if (has(WORDS, low)) return WORDS[low];
          if (swapped && low === "масло") return "олія";
          if (low === "с") {
            // The vitamin is written with the Latin C on the site, so «вітамін
            // с» finds 2 results and «вітамін c» finds 10.
            if (part === "С" || /^в[іи]т/i.test(out[i - 2] || "")) return "c";
            // «набор с ретинолом».
            if (out[i + 2]) return "з";
          }
          return part;
        });
      }
      return out.join("");
    }

    var TARGETS = [
      { url: /^https?:\/\/search\.tilda[a-z]*\.[a-z]+\/search\//i, key: "q" },
      {
        // store2 is the spare server the catalogue goes to after a timeout.
        url: /^https?:\/\/store\d*\.tilda[a-z]*\.[a-z]+\/api\/getproductslist\//i,
        key: "filters[query]",
      },
    ];

    function safeDecode(value) {
      try {
        return decodeURIComponent(value.replace(/\+/g, " "));
      } catch (e) {
        return null;
      }
    }

    function rewriteUrl(url) {
      if (typeof url !== "string") return url;
      for (var i = 0; i < TARGETS.length; i++) {
        if (!TARGETS[i].url.test(url)) continue;
        var cut = url.indexOf("?");
        if (cut < 0) return url;
        var key = TARGETS[i].key;
        return (
          url.slice(0, cut + 1) +
          url
            .slice(cut + 1)
            .split("&")
            .map(function (pair) {
              var eq = pair.indexOf("=");
              if (eq < 0 || safeDecode(pair.slice(0, eq)) !== key) return pair;
              var query = safeDecode(pair.slice(eq + 1));
              if (query === null) return pair;
              var next = translate(query);
              return next === query
                ? pair
                : pair.slice(0, eq + 1) + encodeURIComponent(next);
            })
            .join("&")
        );
      }
      return url;
    }

    window.rbSearchRu = { translate: translate, rewriteUrl: rewriteUrl };

    if (typeof XMLHttpRequest === "undefined") return;
    var open = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (method, url) {
      var args = Array.prototype.slice.call(arguments);
      try {
        args[1] = rewriteUrl(url);
      } catch (e) {}
      return open.apply(this, args);
    };
  } catch (e) {}
})();


/* ===================== 19. Search shows prices and bestsellers ===================== */
/* The search in the header (block T985) gives a picture and a name «… | ROBEAUTY»,
   but no price: Tilda sends `price` empty. And an empty answer is a dead end.

   What the section does, only after the customer has searched for something:
     1. a price under every result that is in the catalogue. The number is the
        one the page shows: RB_PRICES from the footer, then the catalogue;
     2. «| ROBEAUTY» is cut from the names, the picture is the one from the
        catalogue;
     3. nothing found -> four first products of the catalogue and a button to
        Instagram Direct;
     4. one dataLayer event per query, `rb_search`, and `rb_search_click` when a
        result is opened. A phone or an e-mail typed into the field never leaves
        the page: the event says «(приховано)».

   The catalogue is asked once and kept for 30 minutes in sessionStorage. If it
   does not answer, the search stays as Tilda made it.

   Diagnostics: rbSearchPlus.price("/fast-result-serum-new2024") in the console.
   Off switch: window.RB_SEARCH_PLUS_OFF = true before this script. */
(function () {
  try {
    if (window.rbSearchPlus || window.RB_SEARCH_PLUS_OFF) return;

    var LIST =
      "https://store.tildaapi.one/api/getproductslist/?storepartuid=835858024320" +
      "&recid=742448472&getparts=true&getoptions=true&slice=1&size=500";
    var DIRECT = "https://ig.me/m/robeauty_me";
    var KEY = "rb_search_v1";
    var TTL = 30 * 60 * 1000;
    var HITS = 4;
    var MARK = "data-rb-sp";

    var items = null;
    var waiting = null;

    function pathOf(url) {
      return String(url || "")
        .replace(/^https?:\/\/[^\/]+/i, "")
        .replace(/[?#].*$/, "")
        .replace(/\/+$/, "")
        .toLowerCase();
    }

    // «1 290.00» -> 1290
    function toNumber(value) {
      var n = parseFloat(String(value == null ? "" : value).replace(/[^\d.,]/g, "").replace(",", "."));
      return n > 0 ? n : 0;
    }

    function cleanName(name) {
      return String(name || "").replace(/\s*\|\s*ROBEAUTY\s*$/i, "");
    }

    // The catalogue, cut down to what the search needs.
    function pack(products) {
      return (products || [])
        .map(function (p) {
          var editions = (p.editions && p.editions.length ? p.editions : [p]).map(function (e) {
            return [String(e.sku || "").trim(), toNumber(e.price)];
          });
          var img = "";
          try {
            img = (JSON.parse(p.gallery || "[]")[0] || {}).img || "";
          } catch (e) {}
          return { u: pathOf(p.buttonlink || p.url), t: cleanName(p.title), e: editions, i: img };
        })
        .filter(function (p) {
          return p.u && p.t;
        });
    }

    function format(n) {
      var s = (Math.round(n * 100) / 100).toFixed(2).replace(/\.00$/, "").replace(".", ",");
      return s.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") + "\u00a0₴";
    }

    function priceOf(item) {
      if (!item) return "";
      var now = window.RB_PRICES || {};
      var all = item.e
        .map(function (e) {
          return toNumber(now[e[0]]) || e[1];
        })
        .filter(Boolean);
      if (!all.length) return "";
      var min = Math.min.apply(null, all);
      return (Math.max.apply(null, all) > min ? "від " : "") + format(min);
    }

    function find(url) {
      var path = pathOf(url);
      for (var i = 0; path && i < (items || []).length; i++) {
        if (items[i].u === path) return items[i];
      }
      return null;
    }

    function fromCache() {
      try {
        var c = JSON.parse(sessionStorage.getItem(KEY) || "null");
        return c && c.p && c.p.length && Date.now() - c.t < TTL ? c.p : null;
      } catch (e) {
        return null;
      }
    }

    function load(done) {
      if (!items) items = fromCache();
      if (items) return done();
      if (waiting) return waiting.push(done);
      waiting = [done];
      var finish = function () {
        var all = waiting;
        waiting = null;
        if (items)
          all.forEach(function (f) {
            f();
          });
      };
      var x = new XMLHttpRequest();
      x.open("GET", LIST, true);
      x.timeout = 10000;
      x.onload = function () {
        try {
          var p = pack(JSON.parse(x.responseText).products);
          if (p.length) {
            items = p;
            sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), p: p }));
          }
        } catch (e) {}
        finish();
      };
      x.onerror = x.ontimeout = finish;
      x.send();
    }

    // Digits of a phone and e-mails are nobody's business.
    function safeTerm(value) {
      var s = String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
      if (s.indexOf("@") > -1 || s.replace(/\D/g, "").length > 6) return "(приховано)";
      return s.slice(0, 60);
    }

    window.rbSearchPlus = {
      price: function (url) {
        return priceOf(find(url));
      },
      pack: pack,
      priceOf: priceOf,
      safeTerm: safeTerm,
      cleanName: cleanName,
    };

    if (typeof MutationObserver === "undefined") return;

    function el(tag, cls, text) {
      var n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text) n.textContent = text;
      return n;
    }

    function addPrice(link) {
      var item = find(link.getAttribute("href"));
      var price = priceOf(item);
      var pic = link.querySelector(".t-search-widget__result_product-img");
      // Tilda takes the first picture of the page, and for some it is the logo.
      if (pic && item && item.i) pic.style.backgroundImage = "url('" + item.i.replace(/['\\]/g, "") + "')";
      var title = link.querySelector(".t-search-widget__result_product-title");
      if (!price || !title || link.querySelector(".rb-sp-price")) return;
      title.parentNode.insertBefore(el("div", "rb-sp-price t-name t-name_xs", price), title.nextSibling);
    }

    function card(item) {
      var a = el("a", "t-search-widget__result_product-link");
      a.href = item.u;
      a.target = "_blank";
      a.setAttribute(MARK, "1");
      var pic = el("div", "t-search-widget__thubmnail");
      var img = el("div", "t-search-widget__result_product-img");
      pic.appendChild(img);
      var text = el("div", "t-search-widget__result_product-text");
      text.appendChild(el("div", "t-search-widget__result_product-title t-name t-name_xs", item.t));
      a.appendChild(pic);
      a.appendChild(text);
      addPrice(a);
      var box = el("div", "t-search-widget__result t-search-widget__result_product");
      box.appendChild(a);
      return box;
    }

    function fillEmpty(empty) {
      var box = el("div", "rb-sp-empty");
      var ask = el("a", "rb-sp-ask t-btn t-btn_sm", "Написати нам");
      ask.href = DIRECT;
      ask.target = "_blank";
      ask.rel = "noopener";
      box.appendChild(el("div", "rb-sp-help t-text", "Підкажемо, що підійде саме вам"));
      box.appendChild(ask);
      empty.parentNode.insertBefore(box, empty.nextSibling);
      load(function () {
        if (!box.parentNode) return;
        box.appendChild(el("div", "rb-sp-head t-name t-name_md", "Часто обирають"));
        items.slice(0, HITS).forEach(function (item) {
          box.appendChild(card(item));
        });
      });
    }

    var sent = {};
    var timer = null;

    function report(root) {
      clearTimeout(timer);
      timer = null;
      var input = root.querySelector(".t-search-widget__input");
      var term = safeTerm(input && input.value);
      if (term.length < 3 || sent[term]) return term;
      var head = root.querySelector(".t-search-widget__query-result");
      var empty = root.querySelector(".t-search-widget__notfound");
      if (!head && !empty) return term;
      sent[term] = 1;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "rb_search",
        search_term: term,
        search_results: empty ? 0 : parseInt(head.textContent, 10) || 0,
      });
      return term;
    }

    function look(root) {
      var links = root.querySelectorAll(".t-search-widget__result_product-link:not([" + MARK + "])");
      var fresh = [];
      for (var i = 0; i < links.length; i++) {
        links[i].setAttribute(MARK, "1");
        fresh.push(links[i]);
        var title = links[i].querySelector(".t-search-widget__result_product-title");
        // Only a plain name: a highlighted one has <b> inside.
        if (title && !title.children.length) title.textContent = cleanName(title.textContent);
      }
      if (fresh.length)
        load(function () {
          fresh.forEach(addPrice);
        });
      var empty = root.querySelector(".t-search-widget__notfound:not([" + MARK + "])");
      if (empty) {
        empty.setAttribute(MARK, "1");
        fillEmpty(empty);
      }
      if (fresh.length || empty) {
        // The search runs on every letter: count the word, not its letters.
        clearTimeout(timer);
        timer = setTimeout(function () {
          report(root);
        }, 1500);
      }
    }

    function start() {
      var roots = document.querySelectorAll(".t985");
      if (!roots.length) return;
      var css = el("style");
      css.textContent =
        ".rb-sp-price{margin:4px 0 2px;white-space:nowrap}" +
        ".rb-sp-empty{padding:0 0 32px;text-align:center}" +
        ".rb-sp-help{margin:0 0 16px}" +
        ".rb-sp-ask{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 28px;" +
        "background:#000;color:#fff;border-radius:0;text-decoration:none}" +
        ".rb-sp-head{margin:36px 0 20px;text-align:left}" +
        ".rb-sp-empty .t-search-widget__result{text-align:left}";
      document.head.appendChild(css);
      Array.prototype.forEach.call(roots, function (root) {
        new MutationObserver(function () {
          try {
            look(root);
          } catch (e) {}
        }).observe(root, { childList: true, subtree: true });
        root.addEventListener(
          "click",
          function (event) {
            try {
              var a = event.target.closest && event.target.closest(".t-search-widget__popup a");
              if (!a) return;
              var term = report(root);
              window.dataLayer = window.dataLayer || [];
              window.dataLayer.push({
                event: "rb_search_click",
                search_term: term,
                search_target: a.classList.contains("rb-sp-ask") ? "direct" : pathOf(a.getAttribute("href")),
              });
            } catch (e) {}
          },
          true
        );
      });
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
  } catch (e) {}
})();
