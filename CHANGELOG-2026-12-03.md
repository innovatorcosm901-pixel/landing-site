# Изменения лендинга за сессию — 3 декабря 2026

Этот файл описывает все правки, сделанные в рабочем дереве проекта `landing` за сессию 2026-12-03.
Изменены ровно два файла: `index.html` и `fonts/fonts.css`. Ничего не закоммичено и не отправлено в репозиторий.

Неотслеживаемые (untracked) файлы `fonts/font/` и `fonts/font.zip` — это скачанные пользователем файлы шрифта,
они не являются правками лендинга; входят в изменения только их подключение в `fonts/fonts.css`.

---

## Итог

1. **Шрифт.** Дисплейный шрифт переключён с Unbounded на дизайн-гарнитуру Normalidad (широкое начертание UltraExtended), отрицательный трекинг сброшен, вес 500 имитирован обводкой, горизонтальная подгонка приведена к единому коэффициенту `scale: 1.095 1`.
2. **Боковой скролл программы.** Пункты 03–07 больше не скрыты на десктопе — все 7 карточек лежат в один горизонтальный ряд с ширинами по экспорту Figma и промежутком 159px; на мобильном ряд превращается в колонку из 7 пунктов.
3. **Затемнение.** В секции `.dress` добавлен второй слой градиента (Rectangle 141 из Figma) поверх прежнего нижнего затемнения.
4. **Средние экраны.** Кнопки CTA перестали переносить подписи, подпись CTA в hero переведена на автоширину с `nowrap`, на мобильном сброшены `scale` у заголовков программы.
5. **Документация.** Создан этот файл с описанием всех правок.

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

---

## Что проверено

- **Инструмент:** headless Chrome через `puppeteer-core`, локальная отдача страницы статикой.
- **Ширины:** 390, 768, 1024, 1280, 1440, 1920 px — на каждой ширине сняты замеры (ширина/высота текстовых блоков, горизонтальный ряд программы, кегль CTA).
- **Сравнение с макетом:** сверка с `img/main_1920.png` — ширины и положение дисплейных заголовков, ряд программы, затемнение в `.dress`.
- **Горизонтальный скролл:** проверено отсутствие появления горизонтальной прокрутки страницы на всех перечисленных ширинах (в том числе после возврата всех 7 пунктов программы в ряд).
- **Консоль:** ошибок в консоли браузера при загрузке и прокрутке не зафиксировано.

---

## Что осталось на проверку пользователю / известные ограничения

- **Обводка вместо веса 500.** Начертание Normalidad UltraExtended в комплекте одно (Thin), поэтому плотность штриха имитируется `-webkit-text-stroke`. Это визуально близко, но не идентично настоящему Medium. Если найдётся начертание UltraExtended Medium/Bold — обводку стоит убрать.
- **Значения обводки подобраны на глаз** (`.1em` / `.04em`), а не взяты из Figma. При желании их можно подвинуть вручную.
- **Единый коэффициент `scale: 1.095 1`** заменил индивидуальные значения. Для отдельных заголовков разница может быть в 1–3 px по сравнению с прежней подгонкой под Unbounded — стоит просмотреть ключевые заголовки глазами.
- **`-webkit-text-stroke`** — нестандартное свойство, поддерживается Chromium/Safari, но может вести себя по-разному в Firefox. В Firefox обводка может не отрисоваться — визуально шрифт будет просто тоньше.
- **Программа на десктопе теперь длинная** — 7 карточек в ряд. Проверить, что горизонтальная прокрутка внутри `.scroll-window` (а не страницы) ощущается комфортно, и при необходимости подвинуть `data-pace`.
- **Шрифтовые файлы `fonts/font/` и `fonts/font.zip` не входят в git** (untracked). Если проект клонируется на другую машину, гарнитура Normalidad пропадёт — нужно либо добавить папку в репозиторий, либо развернуть шрифты иначе.
- **`.tickets__title`** использует `background-clip: text` + `color: transparent`; обводка для него отключена, при возврате шрифта Unbounded правило `-webkit-text-stroke: none` можно убрать.

---

## Что можно переключить назад (возврат к Unbounded)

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
