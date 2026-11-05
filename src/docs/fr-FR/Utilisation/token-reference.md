---
category: customization
order: 30
title: Référence des tokens de thème
description: Liste complète des variables CSS qu'un thème CubicLauncher peut remplacer, avec leur rôle, leur valeur par défaut et les noms d'icônes disponibles.
---

# Référence des tokens de thème

Cette page est la référence technique du système de thèmes. Chaque token est une variable CSS : il se déclare dans `Definition.toml` (dans la section correspondante ou dans `[tokens]`) et le launcher l'applique à l'interface.

Pour le flux de travail complet, consultez [Créer un thème](/docs/fr-FR/Utilisation/creating-theme).

## Ordre de résolution

Les valeurs sont appliquées dans cet ordre ; la dernière l'emporte :

1. Valeurs par défaut du launcher (`:root`).
2. Variables du thème (`Meta.toml` + `Definition.toml`).
3. Image d'arrière-plan et polices du thème.
4. `Inject.css`, dans la couche `cubic.theme` ou sans couche selon `[inject].layer`.
5. `Layout.css`, toujours sans couche et en dernier.

Les styles globaux du launcher vivent dans la couche `cubic` ; les styles de chaque composant n'utilisent pas de couche. C'est pourquoi `Inject.css` peut remplacer sans problème les variables et les styles globaux, mais pour l'emporter sur un composant, il faut `layer = "unlayered"`.

## Comment déclarer un token

```toml
[colors]
accent = "#97C459"          # --accent

[text]
primary = "#E0ECD4"         # --text-primary

[tokens]
"--bg-image-blur" = "12px"  # variable littérale
```

Les valeurs sont copiées telles quelles dans le CSS. Un token numérique sans unité (par exemple `"12"`) produit une valeur invalide pour le navigateur et la déclaration est ignorée.

## Surfaces et arrière-plans

| Token | Contrôle | Par défaut |
| --- | --- | --- |
| `--bg-main` | Arrière-plan de base de la fenêtre | `#0a0a0a` |
| `--bg-sidebar` | Arrière-plan de la barre latérale | `#111113` |
| `--bg-card` | Arrière-plan des cartes et des panneaux | `#111113` |
| `--bg-input` | Arrière-plan des champs de texte | `#0a0a0a` |
| `--bg-item-active` | Arrière-plan de l'élément sélectionné | `#18181a` |
| `--bg-overlay` | Voile sur l'interface | `rgba(0, 0, 0, 0.7)` |
| `--bg-surface` | Alias de `--bg-item-active` | `var(--bg-item-active)` |
| `--bg-sidebar-gradient` | Dégradé de la barre latérale | `linear-gradient(180deg, …)` |
| `--bg-card-gradient` | Dégradé des cartes | `linear-gradient(135deg, …)` |
| `--surface-rgb` | Triplet de base des surfaces translucides | `255, 255, 255` |
| `--surface-hover` | Surface au survol | `rgba(var(--surface-rgb), 0.06)` |
| `--surface-active` | Surface pressée | `rgba(var(--surface-rgb), 0.08)` |
| `--surface-selected` | Surface sélectionnée | `rgba(var(--surface-rgb), 0.03)` |
| `--surface-card` | Remplissage des cartes | `rgba(var(--surface-rgb), 0.03)` |
| `--surface-input` | Remplissage des champs | `rgba(var(--surface-rgb), 0.03)` |
| `--surface-subtle` | Surface à peine visible | `rgba(var(--surface-rgb), 0.02)` |
| `--surface-raised` | Surface surélevée | `rgba(var(--surface-rgb), 0.04)` |
| `--surface-dropdown` | Arrière-plan des menus déroulants | `var(--bg-card)` |
| `--toast-bg` | Arrière-plan des notifications | `color-mix(…)` |
| `--toast-border` | Bordure des notifications | `rgba(var(--surface-rgb), 0.06)` |

## Texte

| Token | Contrôle | Par défaut |
| --- | --- | --- |
| `--text-primary` | Texte principal | `#f4f4f5` |
| `--text-secondary` | Texte secondaire | `#a1a1aa` |
| `--text-muted` | Texte désactivé | `#71717a` |
| `--text-tertiary` | Texte auxiliaire | `#71717a` |

## Accent

| Token | Contrôle | Par défaut |
| --- | --- | --- |
| `--accent` | Couleur de marque | `#ffffff` |
| `--accent-rgb` | L'accent sous la forme `R, G, B` | `255, 255, 255` |
| `--accent-hover` | Accent au survol | `#f4f4f5` |
| `--accent-text` | Texte sur l'accent | `#0a0a0a` |
| `--accent-primary` | Alias de `--accent` | `var(--accent)` |

:::warning Gardez le triplet synchronisé
`--accent-rgb` n'est pas calculé automatiquement. Si vous modifiez `--accent` et oubliez `--accent-rgb`, les lueurs, bordures et arrière-plans qui utilisent `rgba(var(--accent-rgb), α)` conservent l'ancienne couleur.
:::

## Bordures et rayons

| Token | Contrôle | Par défaut |
| --- | --- | --- |
| `--border-color` | Couleur des bordures | `rgba(var(--surface-rgb), 0.06)` |
| `--border` | Alias de `--border-color` | `var(--border-color)` |
| `--border-width` | Épaisseur de bordure | `1px` |
| `--border-hover` | Bordure au survol | `rgba(var(--surface-rgb), 0.1)` |
| `--border-focus` | Bordure de focus | `rgba(var(--surface-rgb), 0.3)` |
| `--border-radius` | Rayon global | `4px` |
| `--border-radius-sm` | Petit rayon | `3px` |
| `--border-radius-lg` | Grand rayon | `calc(var(--border-radius) * 2)` |
| `--border-radius-pill` | Rayon de pilule | `999px` |

## Ombres

| Token | Contrôle | Par défaut |
| --- | --- | --- |
| `--shadow-sm` | Ombre subtile | `0 1px 3px rgba(0, 0, 0, 0.5)` |
| `--shadow-md` | Ombre moyenne | `0 4px 12px rgba(0, 0, 0, 0.5)` |
| `--shadow-lg` | Grande ombre | `0 8px 28px rgba(0, 0, 0, 0.6)` |
| `--shadow-inset` | Ombre intérieure | `inset 0 1px 2px rgba(0, 0, 0, 0.2)` |
| `--shadow-floating` | Éléments flottants | `var(--shadow-lg)` |
| `--shadow-image` | Images | `var(--shadow-md)` |
| `--shadow-indicator` | Indicateurs | `var(--shadow-sm)` |
| `--shadow-drawer-left` | Tiroir gauche | `-8px 0 32px rgba(0, 0, 0, 0.6)` |
| `--shadow-drawer-right` | Tiroir droit | `8px 0 32px rgba(0, 0, 0, 0.6)` |
| `--shadow-drawer-top` | Tiroir supérieur | `0 -8px 32px rgba(0, 0, 0, 0.6)` |
| `--shadow-drawer-bottom` | Tiroir inférieur | `0 8px 32px rgba(0, 0, 0, 0.6)` |

## Typographie

| Token | Contrôle | Par défaut |
| --- | --- | --- |
| `--font-family` | Typographie de l'interface | `"Cantarell", system-ui, sans-serif` |
| `--font-family-mono` | Typographie monospace | `ui-monospace, …` |
| `--font-size-base` | Taille de base | `14px` |
| `--font-size-sm` | Petite taille | `0.8rem` |
| `--font-size-lg` | Grande taille | `1.2rem` |
| `--font-size-control` | Texte des contrôles | `0.85rem` |
| `--font-size-label` | Étiquettes | `0.65rem` |
| `--font-weight-normal` | Graisse normale | `400` |
| `--font-weight-medium` | Graisse moyenne | `600` |
| `--font-weight-bold` | Graisse en gras | `700` |
| `--line-height` | Interligne | `1.5` |

## Espacement, contrôles et mouvement

| Token | Contrôle | Par défaut |
| --- | --- | --- |
| `--space-xs` | Espace extra-petit | `4px` |
| `--space-sm` | Petit espace | `8px` |
| `--space-md` | Espace moyen | `12px` |
| `--space-lg` | Grand espace | `16px` |
| `--space-xl` | Espace extra-grand | `24px` |
| `--control-padding` | Remplissage des contrôles | `10px 12px` |
| `--button-padding` | Remplissage des boutons | `8px 16px` |
| `--icon-scale` | Échelle globale des icônes | `1` |
| `--transition-fast` | Transition rapide | `0.15s` |
| `--transition-normal` | Transition normale | `0.2s` |

## Barre latérale et listes

| Token | Contrôle | Par défaut |
| --- | --- | --- |
| `--sidebar-width` | Largeur de la barre latérale | `260px` |
| `--sidebar-compact-width` | Largeur en mode compact | `70px` |
| `--sidebar-row-height` | Hauteur de ligne | `52px` |
| `--sidebar-compact-row-height` | Hauteur de ligne compacte | `50px` |
| `--sidebar-row-gap` | Espacement entre les lignes | `8px` |
| `--version-row-height` | Hauteur de ligne de version | `78px` |
| `--resource-row-height` | Hauteur de ligne de ressource | `130px` |
| `--resource-row-gap` | Espacement entre les ressources | `6px` |
| `--resource-card-padding` | Remplissage de la carte de ressource | `14px 16px` |
| `--resource-icon-size` | Taille de l'icône de ressource | `56px` |

## Marché du contenu

| Token | Contrôle | Par défaut |
| --- | --- | --- |
| `--market-row-height` | Hauteur de ligne | `224px` |
| `--market-grid-gap` | Espacement de la grille | `12px` |
| `--market-card-min-width` | Largeur minimale de carte | `280px` |
| `--market-grid-padding` | Remplissage de la grille | `8px` |
| `--market-card-padding` | Remplissage de carte | `14px` |
| `--market-icon-size` | Taille d'icône | `48px` |
| `--market-item-gap` | Espacement entre les éléments | `10px` |
| `--market-title-size` | Taille du titre | `0.9rem` |
| `--market-description-size` | Taille de la description | `0.75rem` |
| `--market-button-padding` | Remplissage du bouton | `5px 12px` |
| `--market-installed-row-height` | Hauteur de ligne installée | `84px` |
| `--market-installed-row-gap` | Espacement des éléments installés | `6px` |
| `--market-installed-icon-size` | Icône d'élément installé | `40px` |
| `--market-installed-padding` | Remplissage de l'élément installé | `8px 12px` |
| `--market-detail-icon-size` | Icône dans le détail | `80px` |
| `--market-detail-sidebar-width` | Barre latérale du détail | `270px` |
| `--market-page-padding` | Remplissage de la page | `24px` |
| `--market-page-padding-compact` | Remplissage en fenêtre étroite | `14px` |

Le marché dérive ses couleurs du thème au moyen d'alias. Pas besoin de les redéfinir : si vous changez `--accent` et `--bg-card`, le marché les suit.

| Alias | Dérivé de |
| --- | --- |
| `--market-card-bg`, `--market-panel-bg`, `--market-input-bg` | `--bg-card`, `--bg-sidebar`, `--bg-input` |
| `--market-accent`, `--market-accent-hover`, `--market-accent-text` | `--accent`, `--accent-hover`, `--accent-text` |
| `--market-border`, `--market-border-hover`, `--market-card-radius` | `--border`, `--border-radius` |
| `--market-success`, `--market-error`, `--market-warning`, `--market-info` | `--color-success`, `--color-error`, `--color-warning`, `--color-info` |
| `--market-text-secondary` | `--text-secondary` |

## États et couleurs sémantiques

| Token | Contrôle | Par défaut |
| --- | --- | --- |
| `--color-success` | Succès | `#22c55e` |
| `--color-success-rgb` | Succès sous la forme `R, G, B` | `34, 197, 94` |
| `--color-error` | Erreur | `#ef4444` |
| `--color-error-rgb` | Erreur sous la forme `R, G, B` | `239, 68, 68` |
| `--color-warning` | Avertissement | `#eab308` |
| `--color-warning-rgb` | Avertissement sous la forme `R, G, B` | `234, 179, 8` |
| `--color-info` | Information | `#60a5fa` |
| `--color-info-rgb` | Information sous la forme `R, G, B` | `96, 165, 250` |
| `--color-on-success` | Texte sur succès | `#fff` |
| `--color-on-error` | Texte sur erreur | `#fff` |
| `--color-on-warning` | Texte sur avertissement | `#fff` |
| `--color-on-info` | Texte sur information | `#fff` |
| `--color-status-starting` | Instance en cours de démarrage | `var(--color-info)` |
| `--color-status-started` | Instance démarrée | `var(--color-success)` |
| `--error` | Alias d'erreur | `var(--color-error)` |
| `--warning` | Alias d'avertissement | `var(--color-warning)` |
| `--glow-error` | Lueur d'erreur | `0 0 12px rgba(…)` |
| `--glow-success` | Lueur de succès | `0 0 12px rgba(…)` |

## Téléchargements

| Token | Contrôle | Par défaut |
| --- | --- | --- |
| `--download-library` | Bibliothèques | `#4ade80` |
| `--download-asset` | Assets | `#60a5fa` |
| `--download-native` | Natifs | `#f59e0b` |
| `--download-client` | Client | `#a78bfa` |
| `--download-verifying` | Vérification | `#f472b6` |
| `--download-generic` | Générique | `#94a3b8` |
| `--download-processing` | Traitement | `#fb923c` |
| `--download-jre` | Java | `#22d3ee` |

## Console et logs

| Token | Contrôle | Par défaut |
| --- | --- | --- |
| `--log-trace` | Niveau trace | `var(--text-muted)` |
| `--log-debug` | Niveau debug | `var(--text-muted)` |
| `--log-info` | Niveau info | `var(--text-primary)` |
| `--log-message` | Messages de Minecraft | `var(--text-primary)` |
| `--log-warn` | Niveau warn | `var(--color-warning)` |
| `--log-error` | Niveau error | `var(--color-error)` |
| `--log-fatal` | Niveau fatal | `var(--color-error)` |
| `--log-launcher` | Messages du launcher | `var(--text-primary)` |
| `--log-stderr` | Sortie d'erreur | `var(--color-error)` |
| `--log-unknown` | Niveau inconnu | `var(--text-tertiary)` |
| `--log-font-size` | Taille de police | `0.75rem` |
| `--log-line-height` | Interligne | `var(--line-height)` |
| `--log-line-padding` | Remplissage de ligne | `2px 14px` |
| `--log-line-min-height` | Hauteur minimale de ligne | `22px` |

## Barre de défilement

| Token | Contrôle | Par défaut |
| --- | --- | --- |
| `--scrollbar-thumb` | Pouce | `rgba(var(--surface-rgb), 0.12)` |
| `--scrollbar-thumb-hover` | Pouce au survol | `var(--text-secondary)` |
| `--scrollbar-track` | Rail | `var(--bg-main)` |
| `--scrollbar-size` | Épaisseur | `6px` |
| `--scrollbar-radius` | Rayon | `10px` |

## Image d'arrière-plan

| Token | Contrôle | Par défaut |
| --- | --- | --- |
| `--bg-image-blur` | Flou (avec unité) | `8px` |
| `--bg-image-opacity` | Opacité (0–1) | `0.3` |
| `--bg-image-size` | Cadrage | `cover` |
| `--bg-image-position` | Position | `center` |
| `--bg-image-brightness` | Luminosité | `0.4` |

`[background]` écrit automatiquement ces variables. `image_blur`, `image_opacity`, `mode`, `position` et `brightness` sont des nombres ou des chaînes sans unité ; le launcher n'ajoute `px` qu'au flou. Si vous préférez un contrôle total, déclarez la variable dans `[tokens]` avec l'unité incluse.

## Flous d'arrière-plan (backdrop)

Ils se déclarent dans `[backdrop]` sous forme de nombres et le launcher ajoute `px`.

| Token | Contrôle | Par défaut |
| --- | --- | --- |
| `--backdrop-blur-overlay` | Voile superposé | `4px` |
| `--backdrop-blur-modal` | Fenêtres modales | `4px` |
| `--backdrop-blur-dropdown` | Menus déroulants | `4px` |
| `--backdrop-blur-panel` | Panneaux | `2px` |
| `--backdrop-blur-float` | Éléments flottants | `4px` |
| `--backdrop-blur-viewer` | Visionneuse d'images | `2px` |

## Superpositions et visionneuses

| Token | Contrôle | Par défaut |
| --- | --- | --- |
| `--media-overlay` | Voile sur les images | `rgba(0, 0, 0, 0.6)` |
| `--media-overlay-text` | Texte sur les images | `#fff` |
| `--media-overlay-border` | Bordure sur les images | `rgba(255, 255, 255, 0.1)` |
| `--viewer-overlay` | Arrière-plan de la visionneuse | `rgba(0, 0, 0, 0.9)` |
| `--tutorial-overlay` | Voile du tutoriel | `rgba(0, 0, 0, 0.5)` |
| `--tutorial-overlay-soft` | Voile doux du tutoriel | `rgba(0, 0, 0, 0.15)` |

## Chargeurs de mods

| Token | Contrôle | Par défaut |
| --- | --- | --- |
| `--clr-loader-vanilla` | Vanilla | `#78909c` |
| `--clr-loader-fabric` | Fabric | `#66bb6a` |
| `--clr-loader-forge` | Forge | `#ffa726` |
| `--clr-loader-quilt` | Quilt | `#ab47bc` |

## Divers

| Token | Contrôle | Par défaut |
| --- | --- | --- |
| `--icon-filter` | Filtre CSS pour les icônes raster dans certains contrôles | `invert(1)` |
| `--color-scheme` | Schéma natif (`dark`, `light`) : barres et contrôles du système | `normal` |

:::info Variables internes
`--bg-image-loaded` et `--font-loaded` sont écrites par le launcher pour coordonner les animations d'entrée. Ne les déclarez pas dans un thème : elles sont écrasées lors de l'application du thème et le résultat est imprévisible.
:::

## Icônes

Un thème peut remplacer des icônes en déclarant des clés au format `groupe:nom` dans `[icons.groupe]`. Voici les noms utilisés par l'interface :

| Groupe | Noms |
| --- | --- |
| `ui` | `bell`, `interface`, `check`, `check-circle`, `chevron-down`, `chevron-left`, `chevron-right`, `close`, `copy`, `download`, `error`, `flag`, `lock`, `logout`, `performance`, `pin`, `play`, `refresh`, `resources`, `search`, `shaders`, `spinner`, `success`, `trash`, `unlock`, `upload` |
| `nav` | `create`, `edit`, `pencil`, `settings`, `sliders` |
| `instance` | `box`, `check-square`, `clock`, `code`, `database`, `external-link`, `folder`, `grid`, `image`, `market`, `multiplayer`, `puzzle`, `resources`, `screenshots`, `servers`, `shader`, `terminal`, `worlds` |
| `log` | `arrow-down`, `chevron-down`, `chevron-up`, `clear`, `copy`, `logs`, `scroll-down`, `search`, `spinner`, `upload` |
| `brand` | `cubic`, `curseforge`, `discord`, `fabric`, `forge`, `github`, `microsoft`, `modrinth`, `neoforged`, `optifine`, `quilt`, `vanilla` |

`brand:curseforge`, `brand:fabric`, `brand:forge`, `brand:modrinth`, `brand:neoforged`, `brand:optifine` et `brand:vanilla` sont des images raster dans le launcher d'origine ; lors de leur remplacement, il est conseillé d'utiliser des PNG avec un fond transparent.

En plus des groupes, `[icons] preview` définit l'image du thème dans le sélecteur.

## Contraste minimal

Pour qu'un thème reste lisible sur n'importe quel écran :

- Texte principal sur arrière-plan principal : **4.5:1** au minimum.
- Texte secondaire et étiquettes : **3:1** au minimum.
- Bordures et séparateurs : **1.5:1** par rapport à la surface.
- Texte sur `--accent` : utilisez `--accent-text`, pas `--text-primary`.

:::related
- [Créer un thème](/docs/fr-FR/Utilisation/creating-theme)
- [Comment installer un thème](/docs/fr-FR/Utilisation/installer-theme)
:::
