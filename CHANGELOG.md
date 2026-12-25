# Changelog — code_for_head_tilda

Журнал змін скриптів `<head>` Тільди. Одна зміна — один рядок.

Формат:

```
## РРРР-ММ
### ДД.ММ.РРРР
- **сайт** — що змінилось і навіщо ([#номер](посилання на PR)) · вставлено в Тільду ДД.ММ
```

Нові записи — зверху. Дата — день мерджу (Київ). ` · вставлено в Тільду ДД.ММ` дописується, коли HEAD реально вставлено і опубліковано на Тільді.

Сайт: `robeauty.me`, `maneraparfum.com`, `pl.robeauty.me`, або `infra` для скриптів/тестів репо. Реліз — окремий рядок `Реліз <site>-vX.Y.Z`.

> Історія до 08.12.2026 відновлена автоматично з назв змерджених PR (з 07.09.2026).

## 2026-12

### 25.12.2026

- **robeauty.me** — Пошук у шапці показує ціну під кожним товаром (ту саму, що на сторінці) і фото з каталогу; якщо нічого не знайдено — чотири перші товари каталогу і кнопка «Написати нам»; кожен запит рахується подією `rb_search`, телефон і пошта з поля нікуди не йдуть ([#82](https://github.com/robeauty-services/code_for_head_tilda/pull/82))
- **robeauty.me** — Пошук розуміє російські слова: «сыворотка», «пенка», «спф», «под глаза», «крем для век» дають ті самі товари, що й українською (було порожньо), а «вітамін с» знаходить 10 результатів замість 2. Слова замінюються лише в запиті пошуку в шапці та в каталозі /products, у полі лишається те, що ввела клієнтка (секція 18) ([#81](https://github.com/robeauty-services/code_for_head_tilda/pull/81))

### 22.12.2026

- **robeauty.me** — Safari 27.3 з темною темою не перефарбовує сайт у темний: `<meta name="color-scheme" content="light only">` на початку HEAD. На сайті стоїть із 17.12, у шаблоні її не було — наступна вставка HEAD стерла б її ([#80](https://github.com/robeauty-services/code_for_head_tilda/pull/80)) · вставлено в Тільду 17.12

### 21.12.2026

- **robeauty.me** — Перше натискання «Забрати» / «До кошика», поки кошик Тільди ще вантажиться, більше не губиться: на кнопці «Додаємо в кошик…», а щойно кошик готовий — товар додається один раз (кошик не готовий 30 с — підпис повертається, далі сторінка як раніше). Журнал оформлення бачить «Оформити», погашене раніше за нього (вимкнена Тільдою кнопка, «@» в полі відділення): подія `click` без полів форми з причиною в `d` «stopped before journal…» ([#79](https://github.com/robeauty-services/code_for_head_tilda/pull/79)) · вставлено в Тільду 21.12

### 20.12.2026

- **robeauty.me** — Кошик запам’ятовує помилку поля під час натискання. Після виправлення поля та під час тривалої відправки не з’являється хибне повідомлення про неоформлене замовлення ([#78](https://github.com/robeauty-services/code_for_head_tilda/pull/78)) · перевірено на /products 20.12

### 16.12.2026

- **maneraparfum.com** — Мітка реклами (utm) більше не губиться дорогою до замовлення: нова секція 1 сама пише cookie `TILDAUTM` (формат Тільди, регістр зберігається, 7 днів) і в тій самій вкладці повертає utm (і fbclid, якщо `_fbc` — той самий клік) в адресу після переходів сайтом (аромат → відгуки → назад) з маркером `mn_utm_back=1` — лише поки cookie тримає саме цю мітку; клік Meta без мітки (посилання в профілі) мітку стирає; /thanks, /review, /rate не чіпає; Тільда на Manera працює без cookie статистики й `TILDAUTM` не писала, тож замовлення після переходу сайтом або з нової вкладки йшли в Kommo без мітки. Перевірено пробним замовленням 78947204 (мітка лише в cookie → усі 5 полів utm у угоді) ([#76](https://github.com/robeauty-services/code_for_head_tilda/pull/76)), реліз manera-v1.0.5 · вставлено в Тільду 16.12 (27 сторінок перепубліковано, `*-301-old` — ні)
- **robeauty.me** — Неоплачені замовлення: у знімку кошика тепер є промокод/сертифікат і сума після нього — у заметці й PRICE угоди більше не сума до знижки; `amount` знімка — сума товарів до промокоду, навіть коли копія кошика в localStorage прийшла без товарів (секція 12)

### 14.12.2026

- **maneraparfum.com** — AddToCart: SKU без запису в словнику (All Eyes on Me — KU-0003710, KU-0003482) іде в Meta як є, а не з порожнім `content_ids`; новий аромат досить завести в каталозі Meta з `retailer_id` = SKU сайту ([#74](https://github.com/robeauty-services/code_for_head_tilda/pull/74)), реліз manera-v1.0.4

### 10.12.2026

- **robeauty.me** — Блок «Оплата після оформлення»: група з GrowthBook більше не губиться — GrowthBook викликав блок ще до завантаження прапорців, і ~2/3 замовлень лишались без групи (без пропозиції й мітки); тепер блок чекає прапорець до 2,5 с ([#73](https://github.com/robeauty-services/code_for_head_tilda/pull/73))
- **robeauty.me** — Блок «Оплата після оформлення» — версія Влада 09.12: третя група `below` (форма після кнопок допродажу) для тесту control / below / variant; допродаж без основного замовлення-післяплати оплату окремо не пропонує; шрифт сайту для смуги й шторки збережено; `CFG.FOR_ALL` — одна група для всіх після тесту (зараз null) ([#72](https://github.com/robeauty-services/code_for_head_tilda/pull/72))

### 09.12.2026

- **robeauty.me** — Блок «Оплата після оформлення»: смуга й шторка (варіант variant) — шрифтом сайту, а не системним ([#71](https://github.com/robeauty-services/code_for_head_tilda/pull/71))
- **robeauty.me** — Блок T123 «Оплата після оформлення» для /thanks (`tilda_blocks/robeauty-thanks-pay.html`): підключено до бекенду (післяплата = `cash`, мітка групи `thanks_pay:*` в угоді для обох груп, недійсне посилання статусу не крутить 40 с); без прапорця GrowthBook `thanks-pay-offer` — нічого не показує й не мітить ([#69](https://github.com/robeauty-services/code_for_head_tilda/pull/69))

### 08.12.2026

- **robeauty.me** — Кожне замовлення (основний кошик і допродаж на /thanks, будь-яка оплата) пише `localStorage.rb_order_snapshot` {token, order, payment, amount, ts, parent} і шле знімок кошика з токеном — для блоку «Оплата після оформлення» на /thanks ([#66](https://github.com/robeauty-services/code_for_head_tilda/pull/66)), реліз robeauty-v1.0.41 · вставлено в Тільду 08.12
- **robeauty.me** — Cart price guard moved from the Tilda footer block rec6410013903 into the head (section 17): Tilda's price check no longer rewrites the prices of #order lines

### 04.12.2026

- **robeauty.me** — Checkout guard popup and false alarms ([#63](https://github.com/robeauty-services/code_for_head_tilda/pull/63))

### 03.12.2026

- **robeauty.me** — Checkout guard in the site head ([#62](https://github.com/robeauty-services/code_for_head_tilda/pull/62))

## 2026-11

### 25.11.2026

- **robeauty.me** — Bring tilda_head.html in line with the live head ([#61](https://github.com/robeauty-services/code_for_head_tilda/pull/61))
- **robeauty.me** — Реліз robeauty-v1.0.39 ([#60](https://github.com/robeauty-services/code_for_head_tilda/pull/60))
- **robeauty.me** — A/B «+50 ₴ бонусами за оплату карткою» in the cart (section 16) ([#59](https://github.com/robeauty-services/code_for_head_tilda/pull/59))

### 17.11.2026

- **robeauty.me** — Реліз robeauty-v1.0.38 ([#58](https://github.com/robeauty-services/code_for_head_tilda/pull/58))
- **robeauty.me** — Send the Upsell event on the next page load, like Purchase (section 3) ([#57](https://github.com/robeauty-services/code_for_head_tilda/pull/57))
- **robeauty.me** — Реліз robeauty-v1.0.37 ([#56](https://github.com/robeauty-services/code_for_head_tilda/pull/56))
- **robeauty.me** — /thanks upsell is not a Purchase; Purchase value after discounts (section 3) ([#55](https://github.com/robeauty-services/code_for_head_tilda/pull/55))

### 13.11.2026

- **robeauty.me** — Release/robeauty v1.0.36 ([#54](https://github.com/robeauty-services/code_for_head_tilda/pull/54))

### 12.11.2026

- **robeauty.me** — Release/robeauty v1.0.35 ([#53](https://github.com/robeauty-services/code_for_head_tilda/pull/53))
- **robeauty.me** — Реліз robeauty-v1.0.34 ([#52](https://github.com/robeauty-services/code_for_head_tilda/pull/52))
- **robeauty.me** — Drop a dead BONUS-… code from the cart instead of sending it to Tilda (section 10) ([#51](https://github.com/robeauty-services/code_for_head_tilda/pull/51))
- **robeauty.me** — Release/robeauty v1.0.33 ([#50](https://github.com/robeauty-services/code_for_head_tilda/pull/50))

### 11.11.2026

- **robeauty.me** — Release/robeauty v1.0.32 ([#49](https://github.com/robeauty-services/code_for_head_tilda/pull/49))

### 09.11.2026

- **robeauty.me** — Release/robeauty v1.0.31 ([#48](https://github.com/robeauty-services/code_for_head_tilda/pull/48))

### 06.11.2026

- **robeauty.me** — Реліз robeauty-v1.0.30 ([#47](https://github.com/robeauty-services/code_for_head_tilda/pull/47))

### 05.11.2026

- **robeauty.me** — Keep the cart CallOption switcher in tilda_head.html ([#46](https://github.com/robeauty-services/code_for_head_tilda/pull/46))
- **robeauty.me** — Реліз robeauty-v1.0.29 ([#45](https://github.com/robeauty-services/code_for_head_tilda/pull/45))
- **robeauty.me** — TikTok events — ttclid, external_id, explicit value, ViewContent product, isProductPage by path ([#44](https://github.com/robeauty-services/code_for_head_tilda/pull/44))

### 04.11.2026

- **robeauty.me** — Реліз robeauty-v1.0.28 ([#43](https://github.com/robeauty-services/code_for_head_tilda/pull/43))
- **robeauty.me** — Send customer and delivery details with the cart snap… ([#42](https://github.com/robeauty-services/code_for_head_tilda/pull/42))
- **robeauty.me** — Release/robeauty v1.0.27 ([#41](https://github.com/robeauty-services/code_for_head_tilda/pull/41))

## 2026-10

### 27.10.2026

- **robeauty.me** — Release/robeauty v1.0.26 ([#40](https://github.com/robeauty-services/code_for_head_tilda/pull/40))
- **robeauty.me** — Реліз robeauty-v1.0.25 ([#39](https://github.com/robeauty-services/code_for_head_tilda/pull/39))

### 26.10.2026

- **robeauty.me** — Реліз robeauty-v1.0.24 ([#38](https://github.com/robeauty-services/code_for_head_tilda/pull/38))

### 25.10.2026

- **robeauty.me** — Реліз robeauty-v1.0.23 ([#37](https://github.com/robeauty-services/code_for_head_tilda/pull/37))
- **robeauty.me** — Реліз robeauty-v1.0.22 ([#36](https://github.com/robeauty-services/code_for_head_tilda/pull/36))
- **robeauty.me** — Реліз robeauty-v1.0.21 ([#35](https://github.com/robeauty-services/code_for_head_tilda/pull/35))

### 24.10.2026

- **robeauty.me** — Реліз robeauty-v1.0.20 ([#34](https://github.com/robeauty-services/code_for_head_tilda/pull/34))

### 23.10.2026

- **robeauty.me** — Реліз robeauty-v1.0.19 ([#33](https://github.com/robeauty-services/code_for_head_tilda/pull/33))

### 22.10.2026

- **robeauty.me** — Реліз robeauty-v1.0.18 ([#32](https://github.com/robeauty-services/code_for_head_tilda/pull/32))

### 20.10.2026

- **maneraparfum.com** — Clarity xym8cht64o → z0or0wxctl в head Тильды ([#31](https://github.com/robeauty-services/code_for_head_tilda/pull/31))
- **robeauty.me** — Реліз robeauty-v1.0.17 ([#30](https://github.com/robeauty-services/code_for_head_tilda/pull/30))
- **robeauty.me** — Реліз robeauty-v1.0.16 ([#29](https://github.com/robeauty-services/code_for_head_tilda/pull/29))
- **robeauty.me** — Реліз robeauty-v1.0.15 ([#28](https://github.com/robeauty-services/code_for_head_tilda/pull/28))

### 19.10.2026

- **robeauty.me** — Реліз robeauty-v1.0.14 ([#27](https://github.com/robeauty-services/code_for_head_tilda/pull/27))
- **robeauty.me** — Реліз robeauty-v1.0.13 ([#26](https://github.com/robeauty-services/code_for_head_tilda/pull/26))
- **robeauty.me** — Реліз robeauty-v1.0.12 ([#25](https://github.com/robeauty-services/code_for_head_tilda/pull/25))
- **robeauty.me** — Реліз robeauty-v1.0.11 ([#24](https://github.com/robeauty-services/code_for_head_tilda/pull/24))
- **robeauty.me** — Реліз robeauty-v1.0.10 ([#23](https://github.com/robeauty-services/code_for_head_tilda/pull/23))
- **robeauty.me** — Реліз robeauty-v1.0.9 ([#22](https://github.com/robeauty-services/code_for_head_tilda/pull/22))

### 13.10.2026

- **maneraparfum.com** — Реліз manera-v1.0.3 ([#20](https://github.com/robeauty-services/code_for_head_tilda/pull/20))
- **maneraparfum.com** — Send checkout context to the server for online payments ([#19](https://github.com/robeauty-services/code_for_head_tilda/pull/19))

### 10.10.2026

- **maneraparfum.com** — Реліз manera-v1.0.2 ([#18](https://github.com/robeauty-services/code_for_head_tilda/pull/18))
- **maneraparfum.com** — Give 30 ml bottles their Meta content id ([#17](https://github.com/robeauty-services/code_for_head_tilda/pull/17))

### 09.10.2026

- **robeauty.me** — Реліз robeauty-v1.0.8 ([#16](https://github.com/robeauty-services/code_for_head_tilda/pull/16))
- **robeauty.me** — Clear the InitiateCheckout flag once the order form is sent ([#15](https://github.com/robeauty-services/code_for_head_tilda/pull/15))

### 02.10.2026

- **maneraparfum.com** — Реліз manera-v1.0.1 ([#14](https://github.com/robeauty-services/code_for_head_tilda/pull/14))
- **maneraparfum.com** — Send our Meta Purchase only for cash orders ([#13](https://github.com/robeauty-services/code_for_head_tilda/pull/13))

### 01.10.2026

- **robeauty.me** — Реліз robeauty-v1.0.7 ([#12](https://github.com/robeauty-services/code_for_head_tilda/pull/12))
- **robeauty.me** — Count a purchase only once the order is paid ([#11](https://github.com/robeauty-services/code_for_head_tilda/pull/11))

## 2026-09

### 10.09.2026

- **pl.robeauty.me, maneraparfum.com** — Винести інлайн pl.robeauty.me у власний бандл ([#10](https://github.com/robeauty-services/code_for_head_tilda/pull/10))
- **pl.robeauty.me** — Head Тільди для pl.robeauty.me ([#9](https://github.com/robeauty-services/code_for_head_tilda/pull/9))
- **maneraparfum.com** — GrowthBook у head Тільди ([#8](https://github.com/robeauty-services/code_for_head_tilda/pull/8))
- **infra, docs** — One release command per site ([#7](https://github.com/robeauty-services/code_for_head_tilda/pull/7))
- **docs, infra** — Run the bump script through npm ([#6](https://github.com/robeauty-services/code_for_head_tilda/pull/6))
- **docs** — Describe the two-bundle layout and the release steps ([#5](https://github.com/robeauty-services/code_for_head_tilda/pull/5))
- **maneraparfum.com, robeauty.me** — Build the Manera head from source like robeauty's ([#4](https://github.com/robeauty-services/code_for_head_tilda/pull/4))

### 07.09.2026

- **maneraparfum.com** — Recover product sku and image from the buy links ([#3](https://github.com/robeauty-services/code_for_head_tilda/pull/3))
- **maneraparfum.com** — Drop the HTML tag from the cart_products comment ([#2](https://github.com/robeauty-services/code_for_head_tilda/pull/2))
- **robeauty.me** — Push cart product links into the order webhook ([#1](https://github.com/robeauty-services/code_for_head_tilda/pull/1))
