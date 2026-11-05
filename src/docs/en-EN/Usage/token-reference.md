---
category: customization
order: 30
title: Theme token reference
description: Complete list of CSS variables a CubicLauncher theme can override, with their purpose and default value, plus the available icon names.
---

# Theme token reference

This page is the technical reference for the theme system. Each token is a CSS variable: it is declared in `Definition.toml` (in the corresponding section or in `[tokens]`) and the launcher applies it to the interface.

For the complete workflow, see [Creating a theme](/docs/en-EN/Usage/creating-theme).

## Resolution order

Values are applied in this order; the last one wins:

1. Launcher defaults (`:root`).
2. Theme variables (`Meta.toml` + `Definition.toml`).
3. Theme background image and fonts.
4. `Inject.css`, in the `cubic.theme` layer or without a layer depending on `[inject].layer`.
5. `Layout.css`, always without a layer and last.

The launcher's global styles live in the `cubic` layer; each component's styles do not use layers. That is why `Inject.css` can override variables and global styles without problems, but to beat a component it needs `layer = "unlayered"`.

## How to declare a token

```toml
[colors]
accent = "#97C459"          # --accent

[text]
primary = "#E0ECD4"         # --text-primary

[tokens]
"--bg-image-blur" = "12px"  # literal variable
```

Values are copied to CSS as-is. A numeric token without a unit (for example `"12"`) produces an invalid value for the browser and the declaration is discarded.

## Surfaces and backgrounds

| Token | Controls | Default |
| --- | --- | --- |
| `--bg-main` | Base window background | `#0a0a0a` |
| `--bg-sidebar` | Sidebar background | `#111113` |
| `--bg-card` | Card and panel background | `#111113` |
| `--bg-input` | Text field background | `#0a0a0a` |
| `--bg-item-active` | Selected item background | `#18181a` |
| `--bg-overlay` | Veil over the interface | `rgba(0, 0, 0, 0.7)` |
| `--bg-surface` | Alias of `--bg-item-active` | `var(--bg-item-active)` |
| `--bg-sidebar-gradient` | Sidebar gradient | `linear-gradient(180deg, …)` |
| `--bg-card-gradient` | Card gradient | `linear-gradient(135deg, …)` |
| `--surface-rgb` | Base triplet for translucent surfaces | `255, 255, 255` |
| `--surface-hover` | Surface on hover | `rgba(var(--surface-rgb), 0.06)` |
| `--surface-active` | Pressed surface | `rgba(var(--surface-rgb), 0.08)` |
| `--surface-selected` | Selected surface | `rgba(var(--surface-rgb), 0.03)` |
| `--surface-card` | Card fill | `rgba(var(--surface-rgb), 0.03)` |
| `--surface-input` | Field fill | `rgba(var(--surface-rgb), 0.03)` |
| `--surface-subtle` | Barely visible surface | `rgba(var(--surface-rgb), 0.02)` |
| `--surface-raised` | Raised surface | `rgba(var(--surface-rgb), 0.04)` |
| `--surface-dropdown` | Dropdown background | `var(--bg-card)` |
| `--toast-bg` | Notification background | `color-mix(…)` |
| `--toast-border` | Notification border | `rgba(var(--surface-rgb), 0.06)` |

## Text

| Token | Controls | Default |
| --- | --- | --- |
| `--text-primary` | Main text | `#f4f4f5` |
| `--text-secondary` | Secondary text | `#a1a1aa` |
| `--text-muted` | Disabled text | `#71717a` |
| `--text-tertiary` | Auxiliary text | `#71717a` |

## Accent

| Token | Controls | Default |
| --- | --- | --- |
| `--accent` | Brand color | `#ffffff` |
| `--accent-rgb` | The accent as `R, G, B` | `255, 255, 255` |
| `--accent-hover` | Accent on hover | `#f4f4f5` |
| `--accent-text` | Text on the accent | `#0a0a0a` |
| `--accent-primary` | Alias of `--accent` | `var(--accent)` |

:::warning Keep the triplet in sync
`--accent-rgb` is not calculated automatically. If you change `--accent` and forget `--accent-rgb`, glows, borders and backgrounds that use `rgba(var(--accent-rgb), α)` keep the previous color.
:::

## Borders and radii

| Token | Controls | Default |
| --- | --- | --- |
| `--border-color` | Border color | `rgba(var(--surface-rgb), 0.06)` |
| `--border` | Alias of `--border-color` | `var(--border-color)` |
| `--border-width` | Border thickness | `1px` |
| `--border-hover` | Border on hover | `rgba(var(--surface-rgb), 0.1)` |
| `--border-focus` | Focus border | `rgba(var(--surface-rgb), 0.3)` |
| `--border-radius` | Global radius | `4px` |
| `--border-radius-sm` | Small radius | `3px` |
| `--border-radius-lg` | Large radius | `calc(var(--border-radius) * 2)` |
| `--border-radius-pill` | Pill radius | `999px` |

## Shadows

| Token | Controls | Default |
| --- | --- | --- |
| `--shadow-sm` | Subtle shadow | `0 1px 3px rgba(0, 0, 0, 0.5)` |
| `--shadow-md` | Medium shadow | `0 4px 12px rgba(0, 0, 0, 0.5)` |
| `--shadow-lg` | Large shadow | `0 8px 28px rgba(0, 0, 0, 0.6)` |
| `--shadow-inset` | Inner shadow | `inset 0 1px 2px rgba(0, 0, 0, 0.2)` |
| `--shadow-floating` | Floating elements | `var(--shadow-lg)` |
| `--shadow-image` | Images | `var(--shadow-md)` |
| `--shadow-indicator` | Indicators | `var(--shadow-sm)` |
| `--shadow-drawer-left` | Left drawer | `-8px 0 32px rgba(0, 0, 0, 0.6)` |
| `--shadow-drawer-right` | Right drawer | `8px 0 32px rgba(0, 0, 0, 0.6)` |
| `--shadow-drawer-top` | Top drawer | `0 -8px 32px rgba(0, 0, 0, 0.6)` |
| `--shadow-drawer-bottom` | Bottom drawer | `0 8px 32px rgba(0, 0, 0, 0.6)` |

## Typography

| Token | Controls | Default |
| --- | --- | --- |
| `--font-family` | Interface typography | `"Cantarell", system-ui, sans-serif` |
| `--font-family-mono` | Monospaced typography | `ui-monospace, …` |
| `--font-size-base` | Base size | `14px` |
| `--font-size-sm` | Small size | `0.8rem` |
| `--font-size-lg` | Large size | `1.2rem` |
| `--font-size-control` | Control text | `0.85rem` |
| `--font-size-label` | Labels | `0.65rem` |
| `--font-weight-normal` | Normal weight | `400` |
| `--font-weight-medium` | Medium weight | `600` |
| `--font-weight-bold` | Bold weight | `700` |
| `--line-height` | Line height | `1.5` |

## Spacing, controls and motion

| Token | Controls | Default |
| --- | --- | --- |
| `--space-xs` | Extra-small space | `4px` |
| `--space-sm` | Small space | `8px` |
| `--space-md` | Medium space | `12px` |
| `--space-lg` | Large space | `16px` |
| `--space-xl` | Extra-large space | `24px` |
| `--control-padding` | Control padding | `10px 12px` |
| `--button-padding` | Button padding | `8px 16px` |
| `--icon-scale` | Global icon scale | `1` |
| `--transition-fast` | Fast transition | `0.15s` |
| `--transition-normal` | Normal transition | `0.2s` |

## Sidebar and lists

| Token | Controls | Default |
| --- | --- | --- |
| `--sidebar-width` | Sidebar width | `260px` |
| `--sidebar-compact-width` | Width in compact mode | `70px` |
| `--sidebar-row-height` | Row height | `52px` |
| `--sidebar-compact-row-height` | Compact row height | `50px` |
| `--sidebar-row-gap` | Gap between rows | `8px` |
| `--version-row-height` | Version row height | `78px` |
| `--resource-row-height` | Resource row height | `130px` |
| `--resource-row-gap` | Gap between resources | `6px` |
| `--resource-card-padding` | Resource card padding | `14px 16px` |
| `--resource-icon-size` | Resource icon size | `56px` |

## Content marketplace

| Token | Controls | Default |
| --- | --- | --- |
| `--market-row-height` | Row height | `224px` |
| `--market-grid-gap` | Grid gap | `12px` |
| `--market-card-min-width` | Minimum card width | `280px` |
| `--market-grid-padding` | Grid padding | `8px` |
| `--market-card-padding` | Card padding | `14px` |
| `--market-icon-size` | Icon size | `48px` |
| `--market-item-gap` | Gap between items | `10px` |
| `--market-title-size` | Title size | `0.9rem` |
| `--market-description-size` | Description size | `0.75rem` |
| `--market-button-padding` | Button padding | `5px 12px` |
| `--market-installed-row-height` | Installed row height | `84px` |
| `--market-installed-row-gap` | Gap between installed items | `6px` |
| `--market-installed-icon-size` | Installed icon | `40px` |
| `--market-installed-padding` | Installed item padding | `8px 12px` |
| `--market-detail-icon-size` | Detail icon | `80px` |
| `--market-detail-sidebar-width` | Detail sidebar | `270px` |
| `--market-page-padding` | Page padding | `24px` |
| `--market-page-padding-compact` | Padding in a narrow window | `14px` |

The marketplace derives its colors from the theme through aliases. You do not need to redefine them: if you change `--accent` and `--bg-card`, the marketplace follows.

| Alias | Derives from |
| --- | --- |
| `--market-card-bg`, `--market-panel-bg`, `--market-input-bg` | `--bg-card`, `--bg-sidebar`, `--bg-input` |
| `--market-accent`, `--market-accent-hover`, `--market-accent-text` | `--accent`, `--accent-hover`, `--accent-text` |
| `--market-border`, `--market-border-hover`, `--market-card-radius` | `--border`, `--border-radius` |
| `--market-success`, `--market-error`, `--market-warning`, `--market-info` | `--color-success`, `--color-error`, `--color-warning`, `--color-info` |
| `--market-text-secondary` | `--text-secondary` |

## States and semantic colors

| Token | Controls | Default |
| --- | --- | --- |
| `--color-success` | Success | `#22c55e` |
| `--color-success-rgb` | Success as `R, G, B` | `34, 197, 94` |
| `--color-error` | Error | `#ef4444` |
| `--color-error-rgb` | Error as `R, G, B` | `239, 68, 68` |
| `--color-warning` | Warning | `#eab308` |
| `--color-warning-rgb` | Warning as `R, G, B` | `234, 179, 8` |
| `--color-info` | Information | `#60a5fa` |
| `--color-info-rgb` | Information as `R, G, B` | `96, 165, 250` |
| `--color-on-success` | Text on success | `#fff` |
| `--color-on-error` | Text on error | `#fff` |
| `--color-on-warning` | Text on warning | `#fff` |
| `--color-on-info` | Text on information | `#fff` |
| `--color-status-starting` | Instance starting | `var(--color-info)` |
| `--color-status-started` | Instance started | `var(--color-success)` |
| `--error` | Alias of error | `var(--color-error)` |
| `--warning` | Alias of warning | `var(--color-warning)` |
| `--glow-error` | Error glow | `0 0 12px rgba(…)` |
| `--glow-success` | Success glow | `0 0 12px rgba(…)` |

## Downloads

| Token | Controls | Default |
| --- | --- | --- |
| `--download-library` | Libraries | `#4ade80` |
| `--download-asset` | Assets | `#60a5fa` |
| `--download-native` | Native libraries | `#f59e0b` |
| `--download-client` | Client | `#a78bfa` |
| `--download-verifying` | Verification | `#f472b6` |
| `--download-generic` | Generic | `#94a3b8` |
| `--download-processing` | Processing | `#fb923c` |
| `--download-jre` | Java | `#22d3ee` |

## Console and logs

| Token | Controls | Default |
| --- | --- | --- |
| `--log-trace` | Trace level | `var(--text-muted)` |
| `--log-debug` | Debug level | `var(--text-muted)` |
| `--log-info` | Info level | `var(--text-primary)` |
| `--log-message` | Minecraft messages | `var(--text-primary)` |
| `--log-warn` | Warn level | `var(--color-warning)` |
| `--log-error` | Error level | `var(--color-error)` |
| `--log-fatal` | Fatal level | `var(--color-error)` |
| `--log-launcher` | Launcher messages | `var(--text-primary)` |
| `--log-stderr` | Error output | `var(--color-error)` |
| `--log-unknown` | Unknown level | `var(--text-tertiary)` |
| `--log-font-size` | Font size | `0.75rem` |
| `--log-line-height` | Line height | `var(--line-height)` |
| `--log-line-padding` | Line padding | `2px 14px` |
| `--log-line-min-height` | Minimum line height | `22px` |

## Scrollbar

| Token | Controls | Default |
| --- | --- | --- |
| `--scrollbar-thumb` | Thumb | `rgba(var(--surface-rgb), 0.12)` |
| `--scrollbar-thumb-hover` | Thumb on hover | `var(--text-secondary)` |
| `--scrollbar-track` | Track | `var(--bg-main)` |
| `--scrollbar-size` | Thickness | `6px` |
| `--scrollbar-radius` | Radius | `10px` |

## Background image

| Token | Controls | Default |
| --- | --- | --- |
| `--bg-image-blur` | Blur (with unit) | `8px` |
| `--bg-image-opacity` | Opacity (0–1) | `0.3` |
| `--bg-image-size` | Framing | `cover` |
| `--bg-image-position` | Position | `center` |
| `--bg-image-brightness` | Brightness | `0.4` |

`[background]` writes these variables automatically. `image_blur`, `image_opacity`, `mode`, `position` and `brightness` are numbers or unitless strings; the launcher adds `px` only to the blur. If you prefer full control, declare the variable in `[tokens]` with the unit included.

## Backdrop blurs

They are declared in `[backdrop]` as numbers and the launcher adds `px`.

| Token | Controls | Default |
| --- | --- | --- |
| `--backdrop-blur-overlay` | Overlaid veil | `4px` |
| `--backdrop-blur-modal` | Modals | `4px` |
| `--backdrop-blur-dropdown` | Dropdowns | `4px` |
| `--backdrop-blur-panel` | Panels | `2px` |
| `--backdrop-blur-float` | Floating elements | `4px` |
| `--backdrop-blur-viewer` | Image viewer | `2px` |

## Overlays and viewers

| Token | Controls | Default |
| --- | --- | --- |
| `--media-overlay` | Veil over images | `rgba(0, 0, 0, 0.6)` |
| `--media-overlay-text` | Text over images | `#fff` |
| `--media-overlay-border` | Border over images | `rgba(255, 255, 255, 0.1)` |
| `--viewer-overlay` | Viewer background | `rgba(0, 0, 0, 0.9)` |
| `--tutorial-overlay` | Tutorial veil | `rgba(0, 0, 0, 0.5)` |
| `--tutorial-overlay-soft` | Soft tutorial veil | `rgba(0, 0, 0, 0.15)` |

## Mod loaders

| Token | Controls | Default |
| --- | --- | --- |
| `--clr-loader-vanilla` | Vanilla | `#78909c` |
| `--clr-loader-fabric` | Fabric | `#66bb6a` |
| `--clr-loader-forge` | Forge | `#ffa726` |
| `--clr-loader-quilt` | Quilt | `#ab47bc` |

## Miscellaneous

| Token | Controls | Default |
| --- | --- | --- |
| `--icon-filter` | CSS filter for raster icons in some controls | `invert(1)` |
| `--color-scheme` | Native scheme (`dark`, `light`): system scrollbars and controls | `normal` |

:::info Internal variables
`--bg-image-loaded` and `--font-loaded` are written by the launcher to coordinate entrance animations. Do not declare them in a theme: they are overwritten when the theme is applied and the result is unpredictable.
:::

## Icons

A theme can replace icons by declaring keys in the `group:name` format in `[icons.group]`. These are the names the interface uses:

| Group | Names |
| --- | --- |
| `ui` | `bell`, `interface`, `check`, `check-circle`, `chevron-down`, `chevron-left`, `chevron-right`, `close`, `copy`, `download`, `error`, `flag`, `lock`, `logout`, `performance`, `pin`, `play`, `refresh`, `resources`, `search`, `shaders`, `spinner`, `success`, `trash`, `unlock`, `upload` |
| `nav` | `create`, `edit`, `pencil`, `settings`, `sliders` |
| `instance` | `box`, `check-square`, `clock`, `code`, `database`, `external-link`, `folder`, `grid`, `image`, `market`, `multiplayer`, `puzzle`, `resources`, `screenshots`, `servers`, `shader`, `terminal`, `worlds` |
| `log` | `arrow-down`, `chevron-down`, `chevron-up`, `clear`, `copy`, `logs`, `scroll-down`, `search`, `spinner`, `upload` |
| `brand` | `cubic`, `curseforge`, `discord`, `fabric`, `forge`, `github`, `microsoft`, `modrinth`, `neoforged`, `optifine`, `quilt`, `vanilla` |

`brand:curseforge`, `brand:fabric`, `brand:forge`, `brand:modrinth`, `brand:neoforged`, `brand:optifine` and `brand:vanilla` are raster images in the original launcher; when replacing them, it is best to use PNG with a transparent background.

In addition to the groups, `[icons] preview` defines the theme image in the selector.

## Minimum contrast

For a theme to be readable on any screen:

- Main text on the main background: **4.5:1** minimum.
- Secondary text and labels: **3:1** minimum.
- Borders and separators: **1.5:1** relative to the surface.
- Text on `--accent`: use `--accent-text`, not `--text-primary`.

:::related
- [Creating a theme](/docs/en-EN/Usage/creating-theme)
- [How to install a theme](/docs/en-EN/Usage/install-theme)
:::
