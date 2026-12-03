# Изменения лендинга за сессию — 3 декабря 2026

## Уточнения после сверки со свежими макетами

- В «В прошлый раз мы задали планку» использован снимок звезды из `scale-crystal.webp`. Коллаж стоит рядом с текстом на десктопе и перед цитатой на мобильном. Групповой кадр уже содержит наклон и рамку.
- На мобильном подпись в блоке «Масштаб» въезжает поверх портрета. В блоке «Где встречаемся?» заголовок въезжает целой строкой.
- В мобильной билетной секции семь пунктов выстроены над билетом и появляются по очереди. Горизонтальный сдвиг билета действует на десктопе.

Этот файл описывает все правки, сделанные в рабочем дереве проекта `landing` за сессию 2026-12-03.

Правки 1–5 (шрифт, боковой скролл программы, затемнение, адаптив кнопок, сам документ) уже зафиксированы
коммитом `feat: v2`. Правки 6–7 (переделка `#plan` по новому макету и анимации по комментариям дизайнера)
сделаны после него и пока не закоммичены.

Изменён `index.html`. Добавлены два новых файла: `img/landing/plan-group.webp` и `img/landing/plan-sparkles.webp`
(untracked). `fonts/fonts.css` в этой части правок не менялся — изменения шрифта из задачи 1 уже были закоммичены.

Неотслеживаемые (untracked) файлы `fonts/font/` и `fonts/font.zip` — это скачанные пользователем файлы шрифта,
они не являются правками лендинга; входят в изменения только их подключение в `fonts/fonts.css`.

---

## Итог

1. **Шрифт.** Дисплейный шрифт переключён с Unbounded на дизайн-гарнитуру Normalidad (широкое начертание UltraExtended), отрицательный трекинг сброшен, вес 500 имитирован обводкой, горизонтальная подгонка приведена к единому коэффициенту `scale: 1.095 1`.
2. **Боковой скролл программы.** Пункты 03–07 больше не скрыты на десктопе — все 7 карточек лежат в один горизонтальный ряд с ширинами по экспорту Figma и промежутком 159px; на мобильном ряд превращается в колонку из 7 пунктов.
3. **Затемнение.** В секции `.dress` добавлен второй слой градиента (Rectangle 141 из Figma) поверх прежнего нижнего затемнения.
4. **Средние экраны.** Кнопки CTA перестали переносить подписи, подпись CTA в hero переведена на автоширину с `nowrap`, на мобильном сброшены `scale` у заголовков программы.
5. **Документация.** Создан этот файл с описанием всех правок.
6. **Переделка `#plan`.** Секция «В прошлый раз мы задали планку» собрана заново по обновлённому макету Figma: заголовок разбит на две строки с разным выравниванием (110 px, #F2F2F2), вместо четырёх разрозненных абзацев — два блока по 36 px (белый обычным регистром + бирюзовый капсом, gap 13 px), цитата перестроена в 40 px слева и 64 px справа, добавлены две фотографии в белых рамках с наклонами, кнопка «Хочу к вам» получила сплошную заливку #00FFFF с подписью #2B2B2B.
7. **Анимации по комментариям дизайнера.** Фотоколлаж в `#scale` теперь «въезжает» сбоку (`data-photo-from` + `--photo-x`), заголовок «Где встречаемся?» в `#venue» получил горизонтальное появление на десктопе (`data-reveal="left"` + `data-reveal-distance`), пункты «Что входит в билет» в `#tickets` появляются по очереди при прокрутке, метрики в «Первый сезон в цифрах» получили нормальный каскад (`data-stagger`).
8. **Новые ассеты и мобильная проверка.** Добавлены `img/landing/plan-group.webp` и `img/landing/plan-sparkles.webp`; обновлён этот документ. Аудит мобильного макета выполняется — правки по его находкам будут следующим шагом.

---

## Подробный разбор

### 1. Замена шрифта на Normalidad

**`fonts/fonts.css`** — в конец файла добавлен блок `/* ===== Normalidad ===== */` (80 строк):

- Семейство `Normalidad` — один `@font-face`, вес 500, `font-display: swap`, файл `font/NormalidadUltraExtended-Thin.woff2`.
  Это широкое начертание из макета, но в комплекте оно отдаётся одним статическим Thin.
- Семейство `Normalidad Compact` — запасной вариант, шесть `@font-face` на веса 100/300/400/500/700/900
  (`NormalidadCompact-{Thin,Light,Regular,Medium,Bold,Black}.woff2`).
- `unicode-range` не указан: шрифт покрывает кириллицу и латиницу целиком.

**`index.html`**:

| Селектор | Было | Стало |
|---|---|---|
| `:root` → `--display` | `"Unbounded", Arial, sans-serif` | `"Normalidad", Arial, sans-serif` |
| `.display` | `letter-spacing: -.048em` | `letter-spacing: 0` |
| `.small-display` | `letter-spacing: -.035em` | `letter-spacing: 0` |
| `.nav-links a` | `letter-spacing: -.035em` | `letter-spacing: 0` |
| `.metric dt` | `letter-spacing: -.06em` | `letter-spacing: 0` |
| `.metric dd` | `letter-spacing: -.04em` | `letter-spacing: 0` |
| `.program__card h3` | `letter-spacing: -.045em` | `letter-spacing: 0` |
| `.ticket-benefits` | `letter-spacing: -.03em` | `letter-spacing: 0` |

Отрицательный трекинг сброшен в ноль по экспорту Figma: в макете у Normalidad разрядка нулевая, а отрицательные
значения были подобраны под старую гарнитуру Unbounded и с новым шрифтом «съедали» ширину строк.

**Имитация веса 500 через обводку** (новые правила сразу после `.small-display`):

```css
.display, .ticker-track span, .nav-links a, .cta, .metric dt, .metric dd,
.program__card h3 { -webkit-text-stroke: .1em; paint-order: stroke fill; }
.small-display, .ticket-benefits { -webkit-text-stroke: .04em; paint-order: stroke fill; }
```

- `paint-order: stroke fill` — чтобы обводка ложилась под заливку, а не поверх неё.
- Капитали обводятся сильнее (`.1em`), строчные — слабее (`.04em`), потому что в макете прописные заметно плотнее строчных.
- Значения `.1em` / `.04em` подобраны **на глаз** по рендеру, а не взяты из экспорта Figma.

Дополнительно:
- `.silver` — добавлено `-webkit-text-stroke-color: #c9cdd5` (иначе обводка наследовала бы цвет заливки и ломала серебристый градиент).
- `.tickets__title` — обводка отключена (`-webkit-text-stroke: none`): у элемента `color: transparent` + `background-clip: text`, и обводка поверх градиентной заливки делала буквы полыми (проверено в браузере: с обводкой заголовок не читался, без неё — сплошная заливка, как до замены шрифта).

**Горизонтальная подгонка (`scale`)** — индивидуальные коэффициенты, подобранные под Unbounded, заменены на единый `1.095 1`:

| Селектор | Было | Стало |
|---|---|---|
| `.hero__title span` | `scale: 1.24 1` | `scale: 1.095 1` |
| `.meet__title` | `scale: 1.18 1` | `scale: 1.095 1` |
| `.hall__title` | `scale: 1.15 1` | `scale: 1.095 1` |
| `.scale__title` | `scale: 1.15 1` | `scale: 1.095 1` |
| `.numbers__title` | `scale: 1.25 1` | `scale: 1.095 1` |
| `.forwhom__title` | `scale: 1.17 1` | `scale: 1.095 1` |
| `.plan__title` | `scale: 1.22 1` | `scale: 1.095 1` |
| `.plan__lead` | `scale: 1.21 1` | `scale: 1.095 1` |
| `.plan__lead-big` | `scale: 1.18 1` | `scale: 1.095 1` |
| `.plan__year, .plan__rest` | `scale: 1.2 1` | `scale: 1.095 1` |
| `.tickets__title` | `scale: 1.22 1` | `scale: 1.095 1` |
| `.finale__title span` | `scale: 1.07 1` | `scale: 1.095 1` |

Коэффициент `1.095` посчитан по ширинам текстов из экспорта Figma: Normalidad UltraExtended уже шире Unbounded,
поэтому растягивать строки сильнее не требуется. На мобильном (`@media` для `--m`) для `.hero__title span` — `scale: 1.02 1`.

---

### 2. Боковой скролл программы — все 7 пунктов в ряд

**Разметка (`index.html`, секция `.program`)**: с карточек 03–07 убран класс `program__card--mobile`
(`class="program__card program__card--mobile"` → `class="program__card"`).

**CSS**:

- Удалено правило `.program__card--mobile { display: none; }` — оно скрывало пункты 03–07 на десктопе.
- В мобильном медиазапросе удалено `.program__card--mobile { display: grid; }`.
- `.program__track` — промежуток между карточками `gap: calc(125 * var(--u))` → `gap: calc(159 * var(--u))` (159px по макету при `--u` = 1px на 1920).
- `.program__card` — добавлены `justify-items: end` и ширина через переменную:
  `width: var(--card-w, calc(900 * var(--u)))`.
- `.program__card h3` — `width: min(var(--head-w, 100%), 100%)`, добавлен `scale: 1.095 1` + `transform-origin: right center`.
- `.program__card p` — `width: var(--text-w, 100%)`, `margin-inline-start: auto`, `text-align: right`.

**Ширины по экспорту Figma** (новые правила `.program__card:nth-child(N)`):

| № | `--card-w` | `--head-w` | `--text-w` |
|---|---|---|---|
| 1 | 900 | 900 | 793 |
| 2 | 1013 | 1013 | 859 |
| 3 | 900 | 882 | 793 |
| 4 | 900 | 1027 | 835 |
| 5 | 900 | 560 | 732 |
| 6 | 900 | 627 | 860 |
| 7 | 900 | 923 | 900 |

Значения — в единицах `--u` (`calc(N * var(--u))`), то есть масштабируются вместе с макетом.

**Скорость сцены**: `.scroll-scene[data-scroll-scene]` в секции `.program` — `data-pace="1.8"` → `data-pace="1.1"`
(длинный ряд из 7 карточек иначе прокручивается слишком быстро).

**Мобильная версия**: ряд становится колонкой — `.program__track { display: grid; width: 100%; gap: calc(47 * var(--m)); }`,
`.program__card { width: min(100%, calc(327 * var(--m))); gap: 10px; justify-items: stretch; }`,
`.program__card h3 { width: 100%; text-align: inherit; }`, `.program__card p { width: 100%; text-align: inherit; }`,
`.program__card > div { width: 100%; }`.

---

### 3. Затемнение в секции `.dress`

**Десктоп** — `.dress::after` переписан с одного градиента на два слоя:

```css
.dress::after {
  content: ""; position: absolute; z-index: 0; inset: 0; pointer-events: none;
  background:
    linear-gradient(transparent 27%, #07070755 67%, #111) 0 100% / 100% 62% no-repeat,
    linear-gradient(134.42deg, rgba(17,17,17,.9) 4.76%, rgba(0,0,0,0) 35.44%, rgba(0,0,0,.9) 83.37%) 0 0 / 100% 100% no-repeat;
}
```

- Первый слой — прежнее нижнее затемнение, но теперь оно занимает 100% ширины × 62% высоты **снизу** (`0 100% / 100% 62%`) вместо `inset: 38% 0 0`.
- Второй слой — диагональный градиент Rectangle 141 из экспорта Figma, во всю площадь секции.
- `inset` изменён с `38% 0 0` на `0` (затемнение теперь на всю секцию), добавлен `pointer-events: none`.

**Мобильный медиазапрос** — `.dress::after` получил тот же диагональный слой поверх мобильного градиента:

```css
.dress::after {
  inset: 0;
  background:
    linear-gradient(#0009 0%, transparent 15%, transparent 51%, #0a0a0a 70%) 0 0 / 100% 100% no-repeat,
    linear-gradient(134.42deg, rgba(17,17,17,.9) 4.76%, rgba(0,0,0,0) 83.37%) 0 0 / 100% 100% no-repeat;
}
```

---

### 4. Адаптив на средних экранах

**`.cta`** (десктопное правило кнопки):

```css
/* было */
font: 500 clamp(11px, .729vw, 14px)/1.2 var(--display); letter-spacing: .02em; text-transform: uppercase; text-align: center;

/* стало */
font: 500 clamp(12px, .6vw + 6px, 14px)/1.2 var(--display); letter-spacing: .02em; text-transform: uppercase; text-align: center;
white-space: nowrap;
```

- Новая формула `clamp(12px, .6vw + 6px, 14px)` даёт на 1920px те же 14px (видимое на макете не изменилось),
  но на 768–1440px кегль заметно крупнее: 12px вместо 11px, и подписи кнопок перестают переноситься.
- `white-space: nowrap` запрещает перенос строки внутри кнопки.

**`.hero__detail .cta-label`** — фиксированная ширина заменена на автоширину с минимальной шириной по макету:

```css
/* было */
.hero__detail .cta-label { flex: 0 0 auto; width: clamp(107px, 7.5vw, 144px); }

/* стало */
.hero__detail .cta-label { flex: 0 0 auto; width: auto; min-width: clamp(107px, 7.5vw, 144px); white-space: nowrap; }
```

На 1920px ширина осталась 144px (значение из макета), но на средних экранах подпись растягивается по содержимому и не переносится.

**Мобильный медиазапрос** — в список элементов со сбросом `scale` добавлены `.program__title` и `.program__card h3`
(растягивать их по горизонтали на телефоне не нужно):

```css
.hero__title span, .meet__title, .hall__title, .scale__title, .numbers__title,
.forwhom__title, .tickets__title, .finale__title span, .program__title,
.program__card h3 { scale: none; }
```

---

### 5. Этот файл

Создан `CHANGELOG-2026-12-03.md` в корне проекта. Он не меняет работу лендинга — только документирует правки.
Позже документ дополнен описанием правок 6–7 (переделка `#plan` и анимации по комментариям дизайнера).

---

### 6. Переделка блока «В прошлый раз мы задали планку» (`#plan`)

Секция пересобрана по обновлённому макету Figma: вместо четырёх разрозненных абзацев и двух строк заголовка
с серебристым градиентом получился один связный блок — две строки заголовка, два целых текста, крупная цитата
и две фотографии в рамках.

**Заголовок**

| Селектор | Было | Стало | Зачем |
|---|---|---|---|
| `.plan__title` | блочный элемент, `text-align: right`, класс `.silver` (серебристый градиент + `background-clip: text`), текст `В прошлый раз мы<br>задали планку` | `display: grid`, `color: #f2f2f2`, `line-height: 1.1`, текст разбит на два `<span>`: `.plan__title-line--top` «В прошлый раз» и `.plan__title-line--bottom` «мы задали планку» | В макете заголовок — две самостоятельные строки с разным выравниванием; серебристый градиент убран, заливка #F2F2F2 |
| `.plan__title-line` | — | `display: block; width: fit-content; white-space: nowrap; scale: 1.095 1` | Каждая строка подгоняется под свою ширину макета; `nowrap` запрещает перенос на десктопе |
| `.plan__title-line--top` | — | `margin-inline-start: auto; transform-origin: right center` | «В прошлый раз» прижата к правому краю колонки |
| `.plan__title-line--bottom` | — | `transform-origin: left center` | «Мы задали планку» прижата к левому краю |

Замер в браузере на 1920 px: кегль 110 px, цвет `rgb(242, 242, 242)`, первая строка — 1411 px (правый край 1860 px,
это правый край колонки), вторая — 1737 px от левого края.

**Текстовый блок**

| Селектор | Было | Стало | Зачем |
|---|---|---|---|
| `.plan__row`, `.plan__lead`, `.plan__lead-big`, `.plan__year`, `.plan__rest` | grid из двух колонок с четырьмя абзацами: «Первый выпускной проекта стал одним из…», «самых масштабных событий brow-индустрии.», «В 2027 году», «мы намерены превзойти самих себя.»; кегль до 72 px | блок удалён целиком | Четыре разрозненных обрывка заменены двумя целыми фразами по макету |
| `.plan__texts` | — | `display: grid; gap: calc(13 * var(--u)); width: min(100%, calc(1323 * var(--u))); margin-top: calc(82 * var(--u))` | Новый контейнер двух абзацев, зазор между ними 13 px |
| `.plan__copy` | — | `font: 500 clamp(17px, 1.875vw, 36px)/1.1 var(--display)`, `letter-spacing: 0`, `-webkit-text-stroke: .04em`, `scale: 1.095 1` | Общий кегль 36 px на 1920, обводка как у строчных в разделе 1 |
| `.plan__copy--lead` | — | `width: min(100%, calc(785 * var(--u))); color: #fff; text-transform: none` | Белый абзац обычным регистром: «Первый выпускной проекта стал одним из самых масштабных событий brow-индустрии.» |
| `.plan__copy--accent` (+ класс `.accent`) | — | `width: min(100%, calc(860 * var(--u))); text-transform: uppercase` | Бирюзовый (#00FFFF) абзац капсом: «В 2027 году мы намерены превзойти самих себя.» |

**Цитата и кнопка**

| Селектор | Было | Стало | Зачем |
|---|---|---|---|
| `.plan__quote-box` | `width: min(100%, calc(1290 * var(--u))); margin: calc(132 * var(--u)) auto 0` | `width: min(100%, calc(1252 * var(--u))); margin: calc(445 * var(--u)) 0 0 calc(552 * var(--u))` | Блок цитаты сдвинут вправо на 552 px и опущен на 445 px по координатам макета |
| `.plan__quote-lead` | «В прошлый раз», кегль `clamp(21px, 3.75vw, 72px)` | «В прошлый раз вы могли наблюдать.», `clamp(19px, 2.083vw, 40px)`, `text-align: left`, `width: fit-content` | Первая строка цитаты — 40 px по левому краю |
| `.plan__quote` | «вы могли наблюдать.<br>В этот раз станьте частью событий.», `clamp(18px, 2.08vw, 40px)` | «В этот раз станьте частью событий.», `clamp(26px, 3.333vw, 64px)`, `text-align: right`, `width: min(100%, calc(1143 * var(--u)))`, `margin-top: calc(12 * var(--u))` | Вторая строка цитаты — 64 px по правому краю |
| `.plan__quote-box .cta` | обычная кнопка (полупрозрачная заливка, светлая подпись) | `color: #2b2b2b; background: var(--teal)` — сплошная заливка #00FFFF, `margin-top: calc(74 * var(--u))` | Кнопка «Хочу к вам» — бирюзовая плашка с тёмной подписью |

**Фотографии**

| Селектор | Было | Стало | Зачем |
|---|---|---|---|
| `.plan__photos` | — | `position: absolute; inset: 0; pointer-events: none` | Слой декора поверх фона секции; координаты отсчитываются от левого края колонки `.plan__inner` |
| `.plan__photo--group` | — | `img/landing/plan-group.webp` (image 30, 383×435), `left: calc(1004 * var(--u)); top: calc(623 * var(--u)); width: calc(383 * var(--u)); height: calc(435 * var(--u)); border: 1px solid #fff; transform: rotate(11.24deg)` | Фото в белой рамке с наклоном 11.24° |
| `.plan__photo--sparkles` | — | `img/landing/plan-sparkles.webp` (Rectangle 157, 499×549), `left: calc(1425 * var(--u)); top: calc(460 * var(--u)); width: calc(499 * var(--u)); height: calc(549 * var(--u)); border: 2px solid #fff; transform: rotate(-4.3deg)` | Фото в белой рамке с наклоном −4.3° |

Обе картинки — новые файлы в `img/landing/`, прописаны в разметке с `loading="lazy"` и с осмысленным `alt`.

**Сетка секции** — `.plan__inner`: `padding-block: calc(82 * var(--u)) calc(128 * var(--u))` →
`calc(263 * var(--u)) calc(216 * var(--u))`; `min-height: calc(1777 * var(--u))` (высота секции по макету) сохранён.

**Мобильный медиазапрос** — блок перестроен в столбец:

```css
.plan__inner { min-height: 0; padding-block: calc(40 * var(--m)) calc(48 * var(--m)); }
.plan__title { font-size: clamp(28px, 7.7vw, 34px); }
.plan__title-line { scale: none; white-space: normal; }
.plan__title-line--top { text-align: right; }
.plan__texts { width: 100%; margin-top: calc(24 * var(--m)); gap: calc(12 * var(--m)); }
.plan__copy { font-size: clamp(15px, 4.36vw, 17px); scale: none; }
.plan__quote-box { width: 100%; margin: calc(28 * var(--m)) 0 0; }
.plan__quote { justify-self: stretch; width: 100%; margin-top: calc(8 * var(--m)); font-size: clamp(22px, 6.67vw, 26px); scale: none; }
.plan__photos { position: static; display: flex; justify-content: space-between; margin-top: calc(30 * var(--m)); }
.plan__photo { position: static; width: 44%; height: auto; }
```

Наклоны фотографий на мобильном уменьшены: `--group` → `rotate(7deg)`, `--sparkles` → `rotate(-3deg)`.
Замер на 390 px: заголовок 30 px, тексты 17 px, цитата 17/26 px, кнопка 240 px, фото — две колонки по 44 % ширины.

---

### 7. Анимации по комментариям дизайнера

Все правки этого блока **уже внесены** в `index.html` (CSS + JS) и проверены в браузере.

#### 7.1. Фотоколлаж в `#scale` — въезд сбоку

| Селектор / атрибут | Было | Стало | Зачем |
|---|---|---|---|
| `.scale__media.is-pinned figure` | `translate: 0 var(--photo-y, 0px)` | `translate: var(--photo-x, 0px) var(--photo-y, 0px)` | Появилась горизонтальная составляющая движения |
| `figure[data-photo-in]` / `[data-photo-out]` | атрибута не было | `data-photo-from="left" | "right"` на всех 7 фото коллажа | Указывает, с какой стороны фото въезжает в кадр |
| JS, блок `scenes.forEach` | задавался только `--photo-y` | `--photo-x = (1 - alpha) * (enters ? 64 : 34) * side`, где `side = -1` для `left`, `1` для `right` | Въезжающее фото смещается на 64 px, выходящее — на 34 px |

Распределение по сторонам: влево — `.scale__earring`, `.scale__chrome`, `.scale__profile`;
вправо — `.scale__blue`, `.scale__mirror`, `.scale__crystal`, `.scale__party`.

#### 7.2. Заголовок «Где встречаемся?» в `#venue` — горизонтальное появление

| Селектор / атрибут | Было | Стало | Зачем |
|---|---|---|---|
| `.venue__title` | `data-reveal` + `data-mobile-reveal="left"` + `data-mobile-distance="68"` — на десктопе элемент появлялся только по вертикали | `data-reveal="left"` + `data-reveal-distance="52"` | На десктопе заголовок выезжает слева; на мобильном поведение прежнее (68 px) |
| JS, сбор `elements` | `direction` / `mobileDistance` без индивидуальной дистанции | добавлено `revealDistance: Number(element.dataset.revealDistance || 0)` | Читает индивидуальную дистанцию из атрибута |
| JS, расчёт позы | `const size = desktop ? 38 : item.mobileDistance;` | `const size = desktop ? (item.revealDistance || 38) : item.mobileDistance;` | Для этого заголовка 52 px, для остальных — прежние 38 px |

#### 7.3. Пункты «Что входит в билет» — поочерёдное появление

| Селектор / атрибут | Было | Стало | Зачем |
|---|---|---|---|
| `.ticket-benefits li` | без атрибутов; весь список целиком проявлялся через собственную анимацию `--benefits-opacity` / `--benefits-y` | у всех 7 `li` — `data-reveal="left"`, `data-lag="0…6"`, `data-stagger="46"` | Каждый пункт въезжает слева по очереди при прокрутке |
| `.ticket-stage.is-animated .ticket-benefits` | `opacity: var(--benefits-opacity, 0); translate: 0 var(--benefits-y, 0px)` | `opacity: 1; translate: none` | Старая отдельная анимация списка отключена — её заменил общий механизм `data-reveal` |
| JS | `benefitsProgress` + `--benefits-opacity` / `--benefits-y` | расчёт и обе переменные удалены | Дубль анимации убран |

#### 7.4. Каскад метрик в «Первый сезон в цифрах»

| Селектор / атрибут | Было | Стало | Зачем |
|---|---|---|---|
| `.metric` | `data-reveal data-lag="0…3"` | `data-reveal data-lag="0…3" data-stagger="60"` | Явный шаг каскада 60 px вместо расчётного `Math.min(21, vh * .025)` (≈21 px на 1920) — из-за этого метрики появлялись почти одновременно |
| JS | `item.lag * Math.min(21, vh * .025)` | `const lagStep = item.stagger || Math.min(21, vh * .025); … item.lag * lagStep` | Новый атрибут задаёт шаг; при его отсутствии поведение прежнее |

#### 7.5. Общий механизм `data-stagger`

| Атрибут | Значение | Зачем |
|---|---|---|
| `data-stagger` | шаг каскада в px: `46` для пунктов билета, `60` для метрик | Шаг раньше был общим для всех элементов с `data-lag`; теперь у каждой группы он свой |

---

## Что проверено

### Правки 1–5 (предыдущая часть сессии)

- **Инструмент:** headless Chrome через `puppeteer-core`, локальная отдача страницы статикой.
- **Ширины:** 390, 768, 1024, 1280, 1440, 1920 px — на каждой ширине сняты замеры (ширина/высота текстовых блоков, горизонтальный ряд программы, кегль CTA).
- **Сравнение с макетом:** сверка с `img/main_1920.png` — ширины и положение дисплейных заголовков, ряд программы, затемнение в `.dress`.
- **Горизонтальный скролл:** проверено отсутствие появления горизонтальной прокрутки страницы на всех перечисленных ширинах (в том числе после возврата всех 7 пунктов программы в ряд).
- **Консоль:** ошибок в консоли браузера при загрузке и прокрутке не зафиксировано.

### Правки 6–7 (эта часть сессии)

- **Инструмент:** headless Chrome через `puppeteer-core` из `node_modules` проекта, страница открыта напрямую из `index.html` по `file://`.
- **Ширины:** 1920×1080 и 390×844 — сняты computed-стили и bounding-ректы блоков `#plan`, `#tickets`, `#numbers`, `#scale`.
- **Скриншоты:** сняты PNG-скриншоты вьюпорта на 1920 и 390 для `#plan` (десктоп и мобильный), `#scale` и `#tickets`; визуально сверены с новым макетом — две строки заголовка с разным выравниванием, белая и бирюзовая пары текста, цитата 40/64 px, кнопка #00FFFF, две фотографии с белыми рамками и наклонами.
- **Замеры `#plan` на 1920 px:** `.plan__inner` — `padding-top: 263px`, `padding-bottom: 216px`, `min-height: 1777px`; заголовок — кегль 110 px, цвет `rgb(242, 242, 242)`, строки 1411 px (правый край 1860 px) и 1737 px (левый край); `.plan__copy` — 36 px, белый `rgb(255, 255, 255)` обычным регистром, бирюзовый `rgb(0, 255, 255)` uppercase; `gap` между текстами 13 px; цитата — 39.99 px по левому краю и 63.99 px по правому; кнопка — `background-color: rgb(0, 255, 255)`, `color: rgb(43, 43, 43)`, ширина 590 px; фото — `plan-group.webp` 383×435, `rotate(11.24deg)`, рамка 1 px и `plan-sparkles.webp` 499×549, `rotate(-4.3deg)`, рамка 2 px; обе картинки реально загрузились (`naturalWidth` 1280).
- **Замеры `#plan` на 390 px:** заголовок 30 px и перенос в три строки, тексты 17 px, цитата 17/26 px, кнопка 240 px, фото — flex-строка по 44 % ширины; горизонтальной прокрутки страницы нет (`scrollWidth` 390 = `innerWidth`).
- **Анимации:** в браузере проверено, что у выходящего фото в `#scale` при прокрутке появляется `--photo-x` (замер −34 px наряду с вертикальным `--photo-y` −20 px); у пунктов билета `--reveal-opacity` идёт каскадом — 0.897 / 0.285 / 0 / 0 / 0 / 0 / 0 на момент входа секции в кадр; после полной прокрутки метрики «Первый сезон в цифрах» — 1 / 1 / 1 / 1.
- **Консоль:** ошибок в консоли при загрузке и прокрутке на обеих ширинах не зафиксировано.

**Не проверялось:** соответствие новой раскладки `#plan` pixel-to-pixel макету Figma (сверка велась по координатам и замерам),
мобильный аудит остальных секций после правок 6–7.

---

## Что осталось на проверку пользователю / известные ограничения

- **Мобильная версия.** Аудит мобильного макета выполняется — правки по его находкам будут следующим шагом. Пока по мобильной версии проверено только то, что касается переделанного `#plan` (нет горизонтальной прокрутки, сохранена иерархия: заголовок → два текста → цитата → кнопка → фото). Остальные секции после правок 6–7 на 390 px заново не просматривались.
- **Обводка вместо веса 500.** Начертание Normalidad UltraExtended в комплекте одно (Thin), поэтому плотность штриха имитируется `-webkit-text-stroke`. Это визуально близко, но не идентично настоящему Medium — речь именно про приближение, а не про точное соответствие начертанию. Если найдётся начертание UltraExtended Medium/Bold — обводку стоит убрать.
- **Значения обводки подобраны на глаз** (`.1em` / `.04em`), а не взяты из Figma. При желании их можно подвинуть вручную.
- **Единый коэффициент `scale: 1.095 1`** заменил индивидуальные значения. Для отдельных заголовков разница может быть в 1–3 px по сравнению с прежней подгонкой под Unbounded — стоит просмотреть ключевые заголовки глазами.
- **`-webkit-text-stroke`** — нестандартное свойство, поддерживается Chromium/Safari, но может вести себя по-разному в Firefox. В Firefox обводка может не отрисоваться — визуально шрифт будет просто тоньше.
- **Программа на десктопе теперь длинная** — 7 карточек в ряд. Проверить, что горизонтальная прокрутка внутри `.scroll-window` (а не страницы) ощущается комфортно, и при необходимости подвинуть `data-pace`.
- **Шрифтовые файлы `fonts/font/` и `fonts/font.zip` не входят в git** (untracked). Если проект клонируется на другую машину, гарнитура Normalidad пропадёт — нужно либо добавить папку в репозиторий, либо развернуть шрифты иначе.
- **`.tickets__title`** использует `background-clip: text` + `color: transparent`; обводка для него отключена, при возврате шрифта Unbounded правило `-webkit-text-stroke: none` можно убрать.
- **Заголовок `#plan` налезает на фото.** На скриншоте 1920 px вторая строка заголовка «МЫ ЗАДАЛИ ПЛАНКУ» заходит на `plan-sparkles.webp` (фото занимает `left: 1425`, `top: 460` от левого края колонки). Нужно сверить с макетом и при необходимости сдвинуть фото вниз или заголовок влево.
- **Заголовок `#plan` на 390 px переносится в три строки** («В ПРОШЛЫЙ РАЗ» / «МЫ ЗАДАЛИ» / «ПЛАНКУ») — на десктопе строки не переносятся (`white-space: nowrap`). Расхождение с мобильным макетом возможно, будет учтено в мобильном аудите.
- **Дистанции анимаций подобраны на глаз:** `--photo-x` 64 px на въезде и 34 px на выезде, `data-stagger` 46 px для пунктов билета и 60 px для метрик, `data-reveal-distance` 52 px для заголовка `#venue`. Точные значения в макете не заданы.
- **Фотографии `#plan` позиционируются абсолютно** от левого края колонки — при другой ширине экрана их положение считается по `--u` (шкала 1920), поэтому на промежуточных ширинах возможны небольшие расхождения с макетом.

---

## Что можно переключить назад (возврат к Unbounded и откат новых правок)

Если нужен прежний шрифт Unbounded, вернуть следующие значения:

**`index.html`:**

1. `:root` → `--display: "Unbounded", Arial, sans-serif;` (вместо `"Normalidad", Arial, sans-serif`).
2. Убрать правило обводки целиком:
   ```css
   .display, .ticker-track span, .nav-links a, .cta, .metric dt, .metric dd,
   .program__card h3 { -webkit-text-stroke: .1em; paint-order: stroke fill; }
   .small-display, .ticket-benefits { -webkit-text-stroke: .04em; paint-order: stroke fill; }
   ```
3. Убрать `-webkit-text-stroke-color: #c9cdd5` из `.silver` и правило `-webkit-text-stroke: none` из `.tickets__title`.
4. Вернуть отрицательный трекинг:
   - `.display` → `letter-spacing: -.048em`
   - `.small-display` → `letter-spacing: -.035em`
   - `.nav-links a` → `letter-spacing: -.035em`
   - `.metric dt` → `letter-spacing: -.06em`
   - `.metric dd` → `letter-spacing: -.04em`
   - `.program__card h3` → `letter-spacing: -.045em`
   - `.ticket-benefits` → `letter-spacing: -.03em`
5. Вернуть индивидуальные `scale` (по одному на селектор, см. таблицу в разделе 1):
   `.hero__title span` 1.24, `.meet__title` 1.18, `.hall__title` 1.15, `.scale__title` 1.15,
   `.numbers__title` 1.25, `.forwhom__title` 1.17, `.plan__title` 1.22, `.plan__lead` 1.21,
   `.plan__lead-big` 1.18, `.plan__year`/`.plan__rest` 1.2, `.tickets__title` 1.22, `.finale__title span` 1.07,
   мобильный `.hero__title span` 1.13.
6. `.program__card h3` — убрать `scale: 1.095 1` и `transform-origin: right center` (у блока появился `scale` как часть подгонки под новый шрифт).

**`fonts/fonts.css`:** блок `/* ===== Normalidad ===== */` можно оставить как есть (неиспользуемое семейство ничего не ломает)
или удалить целиком — включая 7 `@font-face` для `Normalidad` и `Normalidad Compact`.

**Прочие правки (программа, затемнение, адаптив CTA) от шрифта не зависят** — при возврате Unbounded их трогать не нужно.

### Откат правок 6–7 (переделка `#plan` и анимации)

Если новый блок `#plan` или новые анимации не понравятся, откатываются так:

**Файлы:**

1. Удалить `img/landing/plan-group.webp` и `img/landing/plan-sparkles.webp` — они используются только в `#plan`,
   без них разметка `.plan__photos` даст битые картинки, поэтому удалять файлы нужно вместе с блоком разметки.

**`index.html` — разметка `#plan`:**

2. Вернуть в `.plan__inner` прежние элементы вместо `.plan__texts` и `.plan__photos`:
   `<h2 class="plan__title display silver" data-reveal="left">В прошлый раз мы<br>задали планку</h2>`,
   блок `.plan__row` с `.plan__lead` / `.plan__lead-big`, `.plan__year` / `.plan__rest`
   и прежние `.plan__quote-lead` / `.plan__quote` / `.cta` внутри `.plan__quote-box`.

**`index.html` — CSS `#plan`:**

3. Вернуть `.plan__inner { padding-block: calc(82 * var(--u)) calc(128 * var(--u)); }`,
   `.plan__title { text-align: right; … scale: 1.095 1; transform-origin: right center; }`
   и правила `.plan__row`, `.plan__lead`, `.plan__lead-big`, `.plan__year`, `.plan__rest`;
   удалить `.plan__title-line*`, `.plan__texts`, `.plan__copy*`, `.plan__photos`, `.plan__photo*`.
4. Вернуть `.plan__quote-box { width: min(100%, calc(1290 * var(--u))); margin: calc(132 * var(--u)) auto 0; }`,
   старые кегли цитаты (`clamp(21px, 3.75vw, 72px)` и `clamp(18px, 2.08vw, 40px)`)
   и обычный вид кнопки (убрать `color: #2b2b2b; background: var(--teal)` из `.plan__quote-box .cta`).

**`index.html` — CSS/JS анимаций:**

5. `data-photo-from` — убрать атрибут с 7 `figure` в `#scale`; в CSS вернуть
   `.scale__media.is-pinned figure { … translate: 0 var(--photo-y, 0px); }`,
   в JS убрать расчёт `side` и строку установки `--photo-x`.
   Без атрибута сторона трактуется как `right`, поэтому без правки JS движение останется боковым.
6. `data-stagger` — убрать с 7 `li` в `.ticket-benefits` и с 4 `.metric`; в JS вернуть шаг
   `item.lag * Math.min(21, vh * .025)` (без `lagStep`). Без этого метрики и пункты билета снова
   будут появляться почти одновременно.
7. `data-reveal-distance` — убрать с `.venue__title`; в JS вернуть `const size = desktop ? 38 : item.mobileDistance;`
   (и убрать `revealDistance` из сбора `elements`). Без этого заголовок `#venue` вернётся к вертикальному
   появлению и дистанции 38 px.
8. Возврат анимации пунктов билета (если нужна прежняя): восстановить `.ticket-stage.is-animated .ticket-benefits`
   с `opacity: var(--benefits-opacity, 0); translate: 0 var(--benefits-y, 0px);` и в JS — расчёт `benefitsProgress`
   с установкой `--benefits-opacity` и `--benefits-y`.
