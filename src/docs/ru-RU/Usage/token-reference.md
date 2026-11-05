---
category: customization
order: 30
title: Справочник по токенам темы
description: Полный список переменных CSS, которые может переопределить тема CubicLauncher, с их назначением и значением по умолчанию, а также доступные имена иконок.
---

# Справочник по токенам темы

Эта страница — технический справочник системы тем. Каждый токен является переменной CSS: он объявляется в `Definition.toml` (в соответствующей секции или в `[tokens]`), и лаунчер применяет его к интерфейсу.

Полный рабочий процесс описан в разделе [Как создать тему](/docs/ru-RU/Usage/creating-theme).

## Порядок разрешения

Значения применяются в этом порядке; побеждает последнее:

1. Значения по умолчанию лаунчера (`:root`).
2. Переменные темы (`Meta.toml` + `Definition.toml`).
3. Фоновое изображение и шрифты темы.
4. `Inject.css`, в слое `cubic.theme` или без слоя в зависимости от `[inject].layer`.
5. `Layout.css`, всегда без слоя и в конце.

Глобальные стили лаунчера живут в слое `cubic`; стили каждого компонента не используют слои. Поэтому `Inject.css` может без проблем переопределять переменные и глобальные стили, но чтобы победить компонент, нужен `layer = "unlayered"`.

## Как объявить токен

```toml
[colors]
accent = "#97C459"          # --accent

[text]
primary = "#E0ECD4"         # --text-primary

[tokens]
"--bg-image-blur" = "12px"  # буквальная переменная
```

Значения копируются в CSS как есть. Числовой токен без единицы измерения (например `"12"`) создаёт недопустимое для браузера значение, и объявление отбрасывается.

## Поверхности и фоны

| Токен | Управляет | По умолчанию |
| --- | --- | --- |
| `--bg-main` | Базовый фон окна | `#0a0a0a` |
| `--bg-sidebar` | Фон боковой панели | `#111113` |
| `--bg-card` | Фон карточек и панелей | `#111113` |
| `--bg-input` | Фон текстовых полей | `#0a0a0a` |
| `--bg-item-active` | Фон выбранного элемента | `#18181a` |
| `--bg-overlay` | Вуаль поверх интерфейса | `rgba(0, 0, 0, 0.7)` |
| `--bg-surface` | Псевдоним `--bg-item-active` | `var(--bg-item-active)` |
| `--bg-sidebar-gradient` | Градиент боковой панели | `linear-gradient(180deg, …)` |
| `--bg-card-gradient` | Градиент карточек | `linear-gradient(135deg, …)` |
| `--surface-rgb` | Базовый триплет полупрозрачных поверхностей | `255, 255, 255` |
| `--surface-hover` | Поверхность при наведении | `rgba(var(--surface-rgb), 0.06)` |
| `--surface-active` | Поверхность при нажатии | `rgba(var(--surface-rgb), 0.08)` |
| `--surface-selected` | Выбранная поверхность | `rgba(var(--surface-rgb), 0.03)` |
| `--surface-card` | Заливка карточек | `rgba(var(--surface-rgb), 0.03)` |
| `--surface-input` | Заливка полей | `rgba(var(--surface-rgb), 0.03)` |
| `--surface-subtle` | Едва заметная поверхность | `rgba(var(--surface-rgb), 0.02)` |
| `--surface-raised` | Приподнятая поверхность | `rgba(var(--surface-rgb), 0.04)` |
| `--surface-dropdown` | Фон выпадающих списков | `var(--bg-card)` |
| `--toast-bg` | Фон уведомлений | `color-mix(…)` |
| `--toast-border` | Граница уведомлений | `rgba(var(--surface-rgb), 0.06)` |

## Текст

| Токен | Управляет | По умолчанию |
| --- | --- | --- |
| `--text-primary` | Основной текст | `#f4f4f5` |
| `--text-secondary` | Вторичный текст | `#a1a1aa` |
| `--text-muted` | Отключённый текст | `#71717a` |
| `--text-tertiary` | Вспомогательный текст | `#71717a` |

## Акцент

| Токен | Управляет | По умолчанию |
| --- | --- | --- |
| `--accent` | Фирменный цвет | `#ffffff` |
| `--accent-rgb` | Акцент как `R, G, B` | `255, 255, 255` |
| `--accent-hover` | Акцент при наведении | `#f4f4f5` |
| `--accent-text` | Текст поверх акцента | `#0a0a0a` |
| `--accent-primary` | Псевдоним `--accent` | `var(--accent)` |

:::warning Держите триплет синхронизированным
`--accent-rgb` не вычисляется сам. Если вы изменили `--accent` и забыли про `--accent-rgb`, свечения, границы и фоны, использующие `rgba(var(--accent-rgb), α)`, останутся с прежним цветом.
:::

## Границы и радиусы

| Токен | Управляет | По умолчанию |
| --- | --- | --- |
| `--border-color` | Цвет границ | `rgba(var(--surface-rgb), 0.06)` |
| `--border` | Псевдоним `--border-color` | `var(--border-color)` |
| `--border-width` | Толщина границы | `1px` |
| `--border-hover` | Граница при наведении | `rgba(var(--surface-rgb), 0.1)` |
| `--border-focus` | Граница фокуса | `rgba(var(--surface-rgb), 0.3)` |
| `--border-radius` | Глобальный радиус | `4px` |
| `--border-radius-sm` | Малый радиус | `3px` |
| `--border-radius-lg` | Большой радиус | `calc(var(--border-radius) * 2)` |
| `--border-radius-pill` | Радиус-таблетка | `999px` |

## Тени

| Токен | Управляет | По умолчанию |
| --- | --- | --- |
| `--shadow-sm` | Тонкая тень | `0 1px 3px rgba(0, 0, 0, 0.5)` |
| `--shadow-md` | Средняя тень | `0 4px 12px rgba(0, 0, 0, 0.5)` |
| `--shadow-lg` | Большая тень | `0 8px 28px rgba(0, 0, 0, 0.6)` |
| `--shadow-inset` | Внутренняя тень | `inset 0 1px 2px rgba(0, 0, 0, 0.2)` |
| `--shadow-floating` | Плавающие элементы | `var(--shadow-lg)` |
| `--shadow-image` | Изображения | `var(--shadow-md)` |
| `--shadow-indicator` | Индикаторы | `var(--shadow-sm)` |
| `--shadow-drawer-left` | Левый ящик | `-8px 0 32px rgba(0, 0, 0, 0.6)` |
| `--shadow-drawer-right` | Правый ящик | `8px 0 32px rgba(0, 0, 0, 0.6)` |
| `--shadow-drawer-top` | Верхний ящик | `0 -8px 32px rgba(0, 0, 0, 0.6)` |
| `--shadow-drawer-bottom` | Нижний ящик | `0 8px 32px rgba(0, 0, 0, 0.6)` |

## Типографика

| Токен | Управляет | По умолчанию |
| --- | --- | --- |
| `--font-family` | Типографика интерфейса | `"Cantarell", system-ui, sans-serif` |
| `--font-family-mono` | Моноширинная типографика | `ui-monospace, …` |
| `--font-size-base` | Базовый размер | `14px` |
| `--font-size-sm` | Малый размер | `0.8rem` |
| `--font-size-lg` | Большой размер | `1.2rem` |
| `--font-size-control` | Текст элементов управления | `0.85rem` |
| `--font-size-label` | Подписи | `0.65rem` |
| `--font-weight-normal` | Нормальная насыщенность | `400` |
| `--font-weight-medium` | Средняя насыщенность | `600` |
| `--font-weight-bold` | Жирная насыщенность | `700` |
| `--line-height` | Межстрочный интервал | `1.5` |

## Отступы, элементы управления и движение

| Токен | Управляет | По умолчанию |
| --- | --- | --- |
| `--space-xs` | Очень малый отступ | `4px` |
| `--space-sm` | Малый отступ | `8px` |
| `--space-md` | Средний отступ | `12px` |
| `--space-lg` | Большой отступ | `16px` |
| `--space-xl` | Очень большой отступ | `24px` |
| `--control-padding` | Внутренний отступ элементов управления | `10px 12px` |
| `--button-padding` | Внутренний отступ кнопок | `8px 16px` |
| `--icon-scale` | Глобальный масштаб иконок | `1` |
| `--transition-fast` | Быстрый переход | `0.15s` |
| `--transition-normal` | Обычный переход | `0.2s` |

## Боковая панель и списки

| Токен | Управляет | По умолчанию |
| --- | --- | --- |
| `--sidebar-width` | Ширина боковой панели | `260px` |
| `--sidebar-compact-width` | Ширина в компактном режиме | `70px` |
| `--sidebar-row-height` | Высота строки | `52px` |
| `--sidebar-compact-row-height` | Высота компактной строки | `50px` |
| `--sidebar-row-gap` | Расстояние между строками | `8px` |
| `--version-row-height` | Высота строки версии | `78px` |
| `--resource-row-height` | Высота строки ресурса | `130px` |
| `--resource-row-gap` | Расстояние между ресурсами | `6px` |
| `--resource-card-padding` | Внутренний отступ карточки ресурса | `14px 16px` |
| `--resource-icon-size` | Размер иконки ресурса | `56px` |

## Магазин контента

| Токен | Управляет | По умолчанию |
| --- | --- | --- |
| `--market-row-height` | Высота строки | `224px` |
| `--market-grid-gap` | Расстояние в сетке | `12px` |
| `--market-card-min-width` | Минимальная ширина карточки | `280px` |
| `--market-grid-padding` | Внутренний отступ сетки | `8px` |
| `--market-card-padding` | Внутренний отступ карточки | `14px` |
| `--market-icon-size` | Размер иконки | `48px` |
| `--market-item-gap` | Расстояние между элементами | `10px` |
| `--market-title-size` | Размер заголовка | `0.9rem` |
| `--market-description-size` | Размер описания | `0.75rem` |
| `--market-button-padding` | Внутренний отступ кнопки | `5px 12px` |
| `--market-installed-row-height` | Высота строки установленного | `84px` |
| `--market-installed-row-gap` | Расстояние между установленными | `6px` |
| `--market-installed-icon-size` | Иконка установленного | `40px` |
| `--market-installed-padding` | Внутренний отступ установленного | `8px 12px` |
| `--market-detail-icon-size` | Иконка в подробностях | `80px` |
| `--market-detail-sidebar-width` | Боковая панель подробностей | `270px` |
| `--market-page-padding` | Внутренний отступ страницы | `24px` |
| `--market-page-padding-compact` | Отступ в узком окне | `14px` |

Магазин выводит свои цвета из темы через псевдонимы. Их не нужно переопределять: если вы измените `--accent` и `--bg-card`, магазин последует за ними.

| Псевдоним | Происходит из |
| --- | --- |
| `--market-card-bg`, `--market-panel-bg`, `--market-input-bg` | `--bg-card`, `--bg-sidebar`, `--bg-input` |
| `--market-accent`, `--market-accent-hover`, `--market-accent-text` | `--accent`, `--accent-hover`, `--accent-text` |
| `--market-border`, `--market-border-hover`, `--market-card-radius` | `--border`, `--border-radius` |
| `--market-success`, `--market-error`, `--market-warning`, `--market-info` | `--color-success`, `--color-error`, `--color-warning`, `--color-info` |
| `--market-text-secondary` | `--text-secondary` |

## Состояния и семантические цвета

| Токен | Управляет | По умолчанию |
| --- | --- | --- |
| `--color-success` | Успех | `#22c55e` |
| `--color-success-rgb` | Успех как `R, G, B` | `34, 197, 94` |
| `--color-error` | Ошибка | `#ef4444` |
| `--color-error-rgb` | Ошибка как `R, G, B` | `239, 68, 68` |
| `--color-warning` | Предупреждение | `#eab308` |
| `--color-warning-rgb` | Предупреждение как `R, G, B` | `234, 179, 8` |
| `--color-info` | Информация | `#60a5fa` |
| `--color-info-rgb` | Информация как `R, G, B` | `96, 165, 250` |
| `--color-on-success` | Текст поверх успеха | `#fff` |
| `--color-on-error` | Текст поверх ошибки | `#fff` |
| `--color-on-warning` | Текст поверх предупреждения | `#fff` |
| `--color-on-info` | Текст поверх информации | `#fff` |
| `--color-status-starting` | Инстанс запускается | `var(--color-info)` |
| `--color-status-started` | Инстанс запущен | `var(--color-success)` |
| `--error` | Псевдоним ошибки | `var(--color-error)` |
| `--warning` | Псевдоним предупреждения | `var(--color-warning)` |
| `--glow-error` | Свечение ошибки | `0 0 12px rgba(…)` |
| `--glow-success` | Свечение успеха | `0 0 12px rgba(…)` |

## Загрузки

| Токен | Управляет | По умолчанию |
| --- | --- | --- |
| `--download-library` | Библиотеки | `#4ade80` |
| `--download-asset` | Ресурсы | `#60a5fa` |
| `--download-native` | Нативные | `#f59e0b` |
| `--download-client` | Клиент | `#a78bfa` |
| `--download-verifying` | Проверка | `#f472b6` |
| `--download-generic` | Общее | `#94a3b8` |
| `--download-processing` | Обработка | `#fb923c` |
| `--download-jre` | Java | `#22d3ee` |

## Консоль и журналы

| Токен | Управляет | По умолчанию |
| --- | --- | --- |
| `--log-trace` | Уровень trace | `var(--text-muted)` |
| `--log-debug` | Уровень debug | `var(--text-muted)` |
| `--log-info` | Уровень info | `var(--text-primary)` |
| `--log-message` | Сообщения Minecraft | `var(--text-primary)` |
| `--log-warn` | Уровень warn | `var(--color-warning)` |
| `--log-error` | Уровень error | `var(--color-error)` |
| `--log-fatal` | Уровень fatal | `var(--color-error)` |
| `--log-launcher` | Сообщения лаунчера | `var(--text-primary)` |
| `--log-stderr` | Вывод ошибок | `var(--color-error)` |
| `--log-unknown` | Неизвестный уровень | `var(--text-tertiary)` |
| `--log-font-size` | Размер шрифта | `0.75rem` |
| `--log-line-height` | Межстрочный интервал | `var(--line-height)` |
| `--log-line-padding` | Внутренний отступ строки | `2px 14px` |
| `--log-line-min-height` | Минимальная высота строки | `22px` |

## Полоса прокрутки

| Токен | Управляет | По умолчанию |
| --- | --- | --- |
| `--scrollbar-thumb` | Бегунок | `rgba(var(--surface-rgb), 0.12)` |
| `--scrollbar-thumb-hover` | Бегунок при наведении | `var(--text-secondary)` |
| `--scrollbar-track` | Дорожка | `var(--bg-main)` |
| `--scrollbar-size` | Толщина | `6px` |
| `--scrollbar-radius` | Радиус | `10px` |

## Фоновое изображение

| Токен | Управляет | По умолчанию |
| --- | --- | --- |
| `--bg-image-blur` | Размытие (с единицей измерения) | `8px` |
| `--bg-image-opacity` | Непрозрачность (0–1) | `0.3` |
| `--bg-image-size` | Кадрирование | `cover` |
| `--bg-image-position` | Положение | `center` |
| `--bg-image-brightness` | Яркость | `0.4` |

`[background]` записывает эти переменные автоматически. `image_blur`, `image_opacity`, `mode`, `position` и `brightness` — это числа или строки без единицы измерения; лаунчер добавляет `px` только к размытию. Если вы хотите полный контроль, объявите переменную в `[tokens]` с единицей измерения.

## Размытия фона (backdrop)

Объявляются в `[backdrop]` как числа, и лаунчер добавляет `px`.

| Токен | Управляет | По умолчанию |
| --- | --- | --- |
| `--backdrop-blur-overlay` | Наложенная вуаль | `4px` |
| `--backdrop-blur-modal` | Модальные окна | `4px` |
| `--backdrop-blur-dropdown` | Выпадающие списки | `4px` |
| `--backdrop-blur-panel` | Панели | `2px` |
| `--backdrop-blur-float` | Плавающие элементы | `4px` |
| `--backdrop-blur-viewer` | Просмотрщик изображений | `2px` |

## Наложения и просмотрщики

| Токен | Управляет | По умолчанию |
| --- | --- | --- |
| `--media-overlay` | Вуаль поверх изображений | `rgba(0, 0, 0, 0.6)` |
| `--media-overlay-text` | Текст поверх изображений | `#fff` |
| `--media-overlay-border` | Граница поверх изображений | `rgba(255, 255, 255, 0.1)` |
| `--viewer-overlay` | Фон просмотрщика | `rgba(0, 0, 0, 0.9)` |
| `--tutorial-overlay` | Вуаль обучения | `rgba(0, 0, 0, 0.5)` |
| `--tutorial-overlay-soft` | Мягкая вуаль обучения | `rgba(0, 0, 0, 0.15)` |

## Загрузчики модов

| Токен | Управляет | По умолчанию |
| --- | --- | --- |
| `--clr-loader-vanilla` | Vanilla | `#78909c` |
| `--clr-loader-fabric` | Fabric | `#66bb6a` |
| `--clr-loader-forge` | Forge | `#ffa726` |
| `--clr-loader-quilt` | Quilt | `#ab47bc` |

## Разное

| Токен | Управляет | По умолчанию |
| --- | --- | --- |
| `--icon-filter` | CSS-фильтр для растровых иконок в некоторых элементах управления | `invert(1)` |
| `--color-scheme` | Нативная схема (`dark`, `light`): полосы и системные элементы управления | `normal` |

:::info Внутренние переменные
`--bg-image-loaded` и `--font-loaded` записывает лаунчер для согласования анимаций появления. Не объявляйте их в теме: они перезаписываются при применении темы, и результат становится непредсказуемым.
:::

## Иконки

Тема может заменять иконки, объявляя ключи в формате `группа:имя` в `[icons.группа]`. Вот имена, которые использует интерфейс:

| Группа | Имена |
| --- | --- |
| `ui` | `bell`, `interface`, `check`, `check-circle`, `chevron-down`, `chevron-left`, `chevron-right`, `close`, `copy`, `download`, `error`, `flag`, `lock`, `logout`, `performance`, `pin`, `play`, `refresh`, `resources`, `search`, `shaders`, `spinner`, `success`, `trash`, `unlock`, `upload` |
| `nav` | `create`, `edit`, `pencil`, `settings`, `sliders` |
| `instance` | `box`, `check-square`, `clock`, `code`, `database`, `external-link`, `folder`, `grid`, `image`, `market`, `multiplayer`, `puzzle`, `resources`, `screenshots`, `servers`, `shader`, `terminal`, `worlds` |
| `log` | `arrow-down`, `chevron-down`, `chevron-up`, `clear`, `copy`, `logs`, `scroll-down`, `search`, `spinner`, `upload` |
| `brand` | `cubic`, `curseforge`, `discord`, `fabric`, `forge`, `github`, `microsoft`, `modrinth`, `neoforged`, `optifine`, `quilt`, `vanilla` |

`brand:curseforge`, `brand:fabric`, `brand:forge`, `brand:modrinth`, `brand:neoforged`, `brand:optifine` и `brand:vanilla` — это растровые изображения в оригинальном лаунчере; при их замене лучше использовать PNG с прозрачным фоном.

Помимо групп, `[icons] preview` задаёт изображение темы в списке.

## Минимальный контраст

Чтобы тема была читаемой на любом экране:

- Основной текст на основном фоне: минимум **4.5:1**.
- Вторичный текст и подписи: минимум **3:1**.
- Границы и разделители: **1.5:1** относительно поверхности.
- Текст поверх `--accent`: используйте `--accent-text`, а не `--text-primary`.

:::related
- [Как создать тему](/docs/ru-RU/Usage/creating-theme)
- [Как установить тему](/docs/ru-RU/Usage/install-theme)
:::
