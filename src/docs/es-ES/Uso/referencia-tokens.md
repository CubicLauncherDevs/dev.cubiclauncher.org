---
category: customization
order: 30
title: Referencia de tokens de tema
description: Lista completa de variables CSS que puede sobrescribir un tema de CubicLauncher, con su función y su valor por defecto, más los nombres de iconos disponibles.
---

# Referencia de tokens de tema

Esta página es la referencia técnica del sistema de temas. Cada token es una variable CSS: se declara en `Definition.toml` (en la sección correspondiente o en `[tokens]`) y el launcher la aplica sobre la interfaz.

Para el flujo de trabajo completo, mirá [Crear un tema](/docs/es-ES/Uso/crear-tema).

## Orden de resolución

Los valores se aplican en este orden; lo último gana:

1. Valores por defecto del launcher (`:root`).
2. Variables del tema (`Meta.toml` + `Definition.toml`).
3. Imagen de fondo y fuentes del tema.
4. `Inject.css`, en la capa `cubic.theme` o sin capa según `[inject].layer`.
5. `Layout.css`, siempre sin capa y al final.

Los estilos globales del launcher viven en la capa `cubic`; los estilos de cada componente no usan capas. Por eso `Inject.css` puede sobrescribir variables y estilos globales sin problemas, pero para ganarle a un componente hace falta `layer = "unlayered"`.

## Cómo declarar un token

```toml
[colors]
accent = "#97C459"          # --accent

[text]
primary = "#E0ECD4"         # --text-primary

[tokens]
"--bg-image-blur" = "12px"  # variable literal
```

Los valores se copian tal cual al CSS. Un token numérico sin unidad (por ejemplo `"12"`) produce un valor inválido para el navegador y la declaración se descarta.

## Superficies y fondos

| Token | Controla | Por defecto |
| --- | --- | --- |
| `--bg-main` | Fondo base de la ventana | `#0a0a0a` |
| `--bg-sidebar` | Fondo de la barra lateral | `#111113` |
| `--bg-card` | Fondo de tarjetas y paneles | `#111113` |
| `--bg-input` | Fondo de campos de texto | `#0a0a0a` |
| `--bg-item-active` | Fondo del elemento seleccionado | `#18181a` |
| `--bg-overlay` | Velo sobre la interfaz | `rgba(0, 0, 0, 0.7)` |
| `--bg-surface` | Alias de `--bg-item-active` | `var(--bg-item-active)` |
| `--bg-sidebar-gradient` | Degradado de la barra lateral | `linear-gradient(180deg, …)` |
| `--bg-card-gradient` | Degradado de tarjetas | `linear-gradient(135deg, …)` |
| `--surface-rgb` | Triplete base de superficies translúcidas | `255, 255, 255` |
| `--surface-hover` | Superficie en hover | `rgba(var(--surface-rgb), 0.06)` |
| `--surface-active` | Superficie presionada | `rgba(var(--surface-rgb), 0.08)` |
| `--surface-selected` | Superficie seleccionada | `rgba(var(--surface-rgb), 0.03)` |
| `--surface-card` | Relleno de tarjetas | `rgba(var(--surface-rgb), 0.03)` |
| `--surface-input` | Relleno de campos | `rgba(var(--surface-rgb), 0.03)` |
| `--surface-subtle` | Superficie apenas visible | `rgba(var(--surface-rgb), 0.02)` |
| `--surface-raised` | Superficie elevada | `rgba(var(--surface-rgb), 0.04)` |
| `--surface-dropdown` | Fondo de desplegables | `var(--bg-card)` |
| `--toast-bg` | Fondo de notificaciones | `color-mix(…)` |
| `--toast-border` | Borde de notificaciones | `rgba(var(--surface-rgb), 0.06)` |

## Texto

| Token | Controla | Por defecto |
| --- | --- | --- |
| `--text-primary` | Texto principal | `#f4f4f5` |
| `--text-secondary` | Texto secundario | `#a1a1aa` |
| `--text-muted` | Texto deshabilitado | `#71717a` |
| `--text-tertiary` | Texto auxiliar | `#71717a` |

## Acento

| Token | Controla | Por defecto |
| --- | --- | --- |
| `--accent` | Color de marca | `#ffffff` |
| `--accent-rgb` | El acento como `R, G, B` | `255, 255, 255` |
| `--accent-hover` | Acento en hover | `#f4f4f5` |
| `--accent-text` | Texto sobre el acento | `#0a0a0a` |
| `--accent-primary` | Alias de `--accent` | `var(--accent)` |

:::warning Mantené el triplete sincronizado
`--accent-rgb` no se calcula solo. Si cambiás `--accent` y olvidás `--accent-rgb`, los brillos, bordes y fondos que usan `rgba(var(--accent-rgb), α)` quedan con el color anterior.
:::

## Bordes y radios

| Token | Controla | Por defecto |
| --- | --- | --- |
| `--border-color` | Color de bordes | `rgba(var(--surface-rgb), 0.06)` |
| `--border` | Alias de `--border-color` | `var(--border-color)` |
| `--border-width` | Grosor de borde | `1px` |
| `--border-hover` | Borde en hover | `rgba(var(--surface-rgb), 0.1)` |
| `--border-focus` | Borde de foco | `rgba(var(--surface-rgb), 0.3)` |
| `--border-radius` | Radio global | `4px` |
| `--border-radius-sm` | Radio pequeño | `3px` |
| `--border-radius-lg` | Radio grande | `calc(var(--border-radius) * 2)` |
| `--border-radius-pill` | Radio de píldora | `999px` |

## Sombras

| Token | Controla | Por defecto |
| --- | --- | --- |
| `--shadow-sm` | Sombra sutil | `0 1px 3px rgba(0, 0, 0, 0.5)` |
| `--shadow-md` | Sombra media | `0 4px 12px rgba(0, 0, 0, 0.5)` |
| `--shadow-lg` | Sombra grande | `0 8px 28px rgba(0, 0, 0, 0.6)` |
| `--shadow-inset` | Sombra interior | `inset 0 1px 2px rgba(0, 0, 0, 0.2)` |
| `--shadow-floating` | Elementos flotantes | `var(--shadow-lg)` |
| `--shadow-image` | Imágenes | `var(--shadow-md)` |
| `--shadow-indicator` | Indicadores | `var(--shadow-sm)` |
| `--shadow-drawer-left` | Cajón izquierdo | `-8px 0 32px rgba(0, 0, 0, 0.6)` |
| `--shadow-drawer-right` | Cajón derecho | `8px 0 32px rgba(0, 0, 0, 0.6)` |
| `--shadow-drawer-top` | Cajón superior | `0 -8px 32px rgba(0, 0, 0, 0.6)` |
| `--shadow-drawer-bottom` | Cajón inferior | `0 8px 32px rgba(0, 0, 0, 0.6)` |

## Tipografía

| Token | Controla | Por defecto |
| --- | --- | --- |
| `--font-family` | Tipografía de la interfaz | `"Cantarell", system-ui, sans-serif` |
| `--font-family-mono` | Tipografía monoespaciada | `ui-monospace, …` |
| `--font-size-base` | Tamaño base | `14px` |
| `--font-size-sm` | Tamaño pequeño | `0.8rem` |
| `--font-size-lg` | Tamaño grande | `1.2rem` |
| `--font-size-control` | Texto de controles | `0.85rem` |
| `--font-size-label` | Etiquetas | `0.65rem` |
| `--font-weight-normal` | Peso normal | `400` |
| `--font-weight-medium` | Peso medio | `600` |
| `--font-weight-bold` | Peso negrita | `700` |
| `--line-height` | Interlineado | `1.5` |

## Espaciado, controles y movimiento

| Token | Controla | Por defecto |
| --- | --- | --- |
| `--space-xs` | Espacio extra pequeño | `4px` |
| `--space-sm` | Espacio pequeño | `8px` |
| `--space-md` | Espacio medio | `12px` |
| `--space-lg` | Espacio grande | `16px` |
| `--space-xl` | Espacio extra grande | `24px` |
| `--control-padding` | Relleno de controles | `10px 12px` |
| `--button-padding` | Relleno de botones | `8px 16px` |
| `--icon-scale` | Escala global de iconos | `1` |
| `--transition-fast` | Transición rápida | `0.15s` |
| `--transition-normal` | Transición normal | `0.2s` |

## Barra lateral y listas

| Token | Controla | Por defecto |
| --- | --- | --- |
| `--sidebar-width` | Ancho de la barra lateral | `260px` |
| `--sidebar-compact-width` | Ancho en modo compacto | `70px` |
| `--sidebar-row-height` | Alto de fila | `52px` |
| `--sidebar-compact-row-height` | Alto de fila compacta | `50px` |
| `--sidebar-row-gap` | Separación entre filas | `8px` |
| `--version-row-height` | Alto de fila de versión | `78px` |
| `--resource-row-height` | Alto de fila de recurso | `130px` |
| `--resource-row-gap` | Separación entre recursos | `6px` |
| `--resource-card-padding` | Relleno de tarjeta de recurso | `14px 16px` |
| `--resource-icon-size` | Tamaño de icono de recurso | `56px` |

## Mercado de contenido

| Token | Controla | Por defecto |
| --- | --- | --- |
| `--market-row-height` | Alto de fila | `224px` |
| `--market-grid-gap` | Separación de la grilla | `12px` |
| `--market-card-min-width` | Ancho mínimo de tarjeta | `280px` |
| `--market-grid-padding` | Relleno de la grilla | `8px` |
| `--market-card-padding` | Relleno de tarjeta | `14px` |
| `--market-icon-size` | Tamaño de icono | `48px` |
| `--market-item-gap` | Separación entre elementos | `10px` |
| `--market-title-size` | Tamaño de título | `0.9rem` |
| `--market-description-size` | Tamaño de descripción | `0.75rem` |
| `--market-button-padding` | Relleno de botón | `5px 12px` |
| `--market-installed-row-height` | Alto de fila instalada | `84px` |
| `--market-installed-row-gap` | Separación de instalados | `6px` |
| `--market-installed-icon-size` | Icono de instalado | `40px` |
| `--market-installed-padding` | Relleno de instalado | `8px 12px` |
| `--market-detail-icon-size` | Icono en detalle | `80px` |
| `--market-detail-sidebar-width` | Barra lateral del detalle | `270px` |
| `--market-page-padding` | Relleno de página | `24px` |
| `--market-page-padding-compact` | Relleno en ventana angosta | `14px` |

El mercado deriva sus colores del tema mediante alias. No hace falta redefinirlos: si cambiás `--accent` y `--bg-card`, el mercado los sigue.

| Alias | Deriva de |
| --- | --- |
| `--market-card-bg`, `--market-panel-bg`, `--market-input-bg` | `--bg-card`, `--bg-sidebar`, `--bg-input` |
| `--market-accent`, `--market-accent-hover`, `--market-accent-text` | `--accent`, `--accent-hover`, `--accent-text` |
| `--market-border`, `--market-border-hover`, `--market-card-radius` | `--border`, `--border-radius` |
| `--market-success`, `--market-error`, `--market-warning`, `--market-info` | `--color-success`, `--color-error`, `--color-warning`, `--color-info` |
| `--market-text-secondary` | `--text-secondary` |

## Estados y colores semánticos

| Token | Controla | Por defecto |
| --- | --- | --- |
| `--color-success` | Éxito | `#22c55e` |
| `--color-success-rgb` | Éxito como `R, G, B` | `34, 197, 94` |
| `--color-error` | Error | `#ef4444` |
| `--color-error-rgb` | Error como `R, G, B` | `239, 68, 68` |
| `--color-warning` | Advertencia | `#eab308` |
| `--color-warning-rgb` | Advertencia como `R, G, B` | `234, 179, 8` |
| `--color-info` | Información | `#60a5fa` |
| `--color-info-rgb` | Información como `R, G, B` | `96, 165, 250` |
| `--color-on-success` | Texto sobre éxito | `#fff` |
| `--color-on-error` | Texto sobre error | `#fff` |
| `--color-on-warning` | Texto sobre advertencia | `#fff` |
| `--color-on-info` | Texto sobre información | `#fff` |
| `--color-status-starting` | Instancia iniciando | `var(--color-info)` |
| `--color-status-started` | Instancia iniciada | `var(--color-success)` |
| `--error` | Alias de error | `var(--color-error)` |
| `--warning` | Alias de advertencia | `var(--color-warning)` |
| `--glow-error` | Resplandor de error | `0 0 12px rgba(…)` |
| `--glow-success` | Resplandor de éxito | `0 0 12px rgba(…)` |

## Descargas

| Token | Controla | Por defecto |
| --- | --- | --- |
| `--download-library` | Librerías | `#4ade80` |
| `--download-asset` | Assets | `#60a5fa` |
| `--download-native` | Nativos | `#f59e0b` |
| `--download-client` | Cliente | `#a78bfa` |
| `--download-verifying` | Verificación | `#f472b6` |
| `--download-generic` | Genérico | `#94a3b8` |
| `--download-processing` | Procesamiento | `#fb923c` |
| `--download-jre` | Java | `#22d3ee` |

## Consola y logs

| Token | Controla | Por defecto |
| --- | --- | --- |
| `--log-trace` | Nivel trace | `var(--text-muted)` |
| `--log-debug` | Nivel debug | `var(--text-muted)` |
| `--log-info` | Nivel info | `var(--text-primary)` |
| `--log-message` | Mensajes de Minecraft | `var(--text-primary)` |
| `--log-warn` | Nivel warn | `var(--color-warning)` |
| `--log-error` | Nivel error | `var(--color-error)` |
| `--log-fatal` | Nivel fatal | `var(--color-error)` |
| `--log-launcher` | Mensajes del launcher | `var(--text-primary)` |
| `--log-stderr` | Salida de error | `var(--color-error)` |
| `--log-unknown` | Nivel desconocido | `var(--text-tertiary)` |
| `--log-font-size` | Tamaño de fuente | `0.75rem` |
| `--log-line-height` | Interlineado | `var(--line-height)` |
| `--log-line-padding` | Relleno de línea | `2px 14px` |
| `--log-line-min-height` | Alto mínimo de línea | `22px` |

## Barra de desplazamiento

| Token | Controla | Por defecto |
| --- | --- | --- |
| `--scrollbar-thumb` | Pulgar | `rgba(var(--surface-rgb), 0.12)` |
| `--scrollbar-thumb-hover` | Pulgar en hover | `var(--text-secondary)` |
| `--scrollbar-track` | Riel | `var(--bg-main)` |
| `--scrollbar-size` | Grosor | `6px` |
| `--scrollbar-radius` | Radio | `10px` |

## Imagen de fondo

| Token | Controla | Por defecto |
| --- | --- | --- |
| `--bg-image-blur` | Desenfoque (con unidad) | `8px` |
| `--bg-image-opacity` | Opacidad (0–1) | `0.3` |
| `--bg-image-size` | Encuadre | `cover` |
| `--bg-image-position` | Posición | `center` |
| `--bg-image-brightness` | Brillo | `0.4` |

`[background]` escribe estas variables automáticamente. `image_blur`, `image_opacity`, `mode`, `position` y `brightness` son números o cadenas sin unidad; el launcher agrega `px` solo al desenfoque. Si preferís control total, declará la variable en `[tokens]` con la unidad incluida.

## Desenfoques de fondo (backdrop)

Se declaran en `[backdrop]` como números y el launcher agrega `px`.

| Token | Controla | Por defecto |
| --- | --- | --- |
| `--backdrop-blur-overlay` | Velo superpuesto | `4px` |
| `--backdrop-blur-modal` | Modales | `4px` |
| `--backdrop-blur-dropdown` | Desplegables | `4px` |
| `--backdrop-blur-panel` | Paneles | `2px` |
| `--backdrop-blur-float` | Elementos flotantes | `4px` |
| `--backdrop-blur-viewer` | Visor de imágenes | `2px` |

## Superposiciones y visores

| Token | Controla | Por defecto |
| --- | --- | --- |
| `--media-overlay` | Velo sobre imágenes | `rgba(0, 0, 0, 0.6)` |
| `--media-overlay-text` | Texto sobre imágenes | `#fff` |
| `--media-overlay-border` | Borde sobre imágenes | `rgba(255, 255, 255, 0.1)` |
| `--viewer-overlay` | Fondo del visor | `rgba(0, 0, 0, 0.9)` |
| `--tutorial-overlay` | Velo del tutorial | `rgba(0, 0, 0, 0.5)` |
| `--tutorial-overlay-soft` | Velo suave del tutorial | `rgba(0, 0, 0, 0.15)` |

## Cargadores de mods

| Token | Controla | Por defecto |
| --- | --- | --- |
| `--clr-loader-vanilla` | Vanilla | `#78909c` |
| `--clr-loader-fabric` | Fabric | `#66bb6a` |
| `--clr-loader-forge` | Forge | `#ffa726` |
| `--clr-loader-quilt` | Quilt | `#ab47bc` |

## Varios

| Token | Controla | Por defecto |
| --- | --- | --- |
| `--icon-filter` | Filtro CSS para iconos raster en algunos controles | `invert(1)` |
| `--color-scheme` | Esquema nativo (`dark`, `light`): barras y controles del sistema | `normal` |

:::info Variables internas
`--bg-image-loaded` y `--font-loaded` las escribe el launcher para coordinar animaciones de entrada. No las declares en un tema: se sobrescriben al aplicar el tema y el resultado es impredecible.
:::

## Iconos

Un tema puede reemplazar iconos declarando claves con el formato `grupo:nombre` en `[icons.grupo]`. Estos son los nombres que usa la interfaz:

| Grupo | Nombres |
| --- | --- |
| `ui` | `bell`, `interface`, `check`, `check-circle`, `chevron-down`, `chevron-left`, `chevron-right`, `close`, `copy`, `download`, `error`, `flag`, `lock`, `logout`, `performance`, `pin`, `play`, `refresh`, `resources`, `search`, `shaders`, `spinner`, `success`, `trash`, `unlock`, `upload` |
| `nav` | `create`, `edit`, `pencil`, `settings`, `sliders` |
| `instance` | `box`, `check-square`, `clock`, `code`, `database`, `external-link`, `folder`, `grid`, `image`, `market`, `multiplayer`, `puzzle`, `resources`, `screenshots`, `servers`, `shader`, `terminal`, `worlds` |
| `log` | `arrow-down`, `chevron-down`, `chevron-up`, `clear`, `copy`, `logs`, `scroll-down`, `search`, `spinner`, `upload` |
| `brand` | `cubic`, `curseforge`, `discord`, `fabric`, `forge`, `github`, `microsoft`, `modrinth`, `neoforged`, `optifine`, `quilt`, `vanilla` |

`brand:curseforge`, `brand:fabric`, `brand:forge`, `brand:modrinth`, `brand:neoforged`, `brand:optifine` y `brand:vanilla` son imágenes raster en el launcher original; al reemplazarlas conviene usar PNG con fondo transparente.

Además de los grupos, `[icons] preview` define la imagen del tema en el selector.

## Contraste mínimo

Para que un tema sea legible en cualquier pantalla:

- Texto principal sobre fondo principal: **4.5:1** como mínimo.
- Texto secundario y etiquetas: **3:1** como mínimo.
- Bordes y separadores: **1.5:1** respecto de la superficie.
- Texto sobre `--accent`: usá `--accent-text`, no `--text-primary`.

:::related
- [Crear un tema](/docs/es-ES/Uso/crear-tema)
- [Cómo poner un theme](/docs/es-ES/Uso/instalar-tema)
:::
