# MNG Web Design System — Export Standard

> **Updated 2026-12-10** for §3.6 Opacity and motion (new `opacity` and `motion` token files) and `shadow.masthead` exported to `tokens/wordpress/shadow.tokens.json` (§3.5; Karl, For You). **2026-10-27** for Seth's issue #7: §7 token paths written down as they are (unchanged; Karl), §10 checks built (`scripts/validate/`, GitHub workflow, pre-commit hook; Figma snapshot saved only by `save-snapshot.py`), new §12 Consumers (CRUX). **2026-10-26:** §3.5 Shadows (the `shadow/*` effect styles are exported as DTCG `shadow` tokens in `tokens/core/shadow.tokens.json`; `extract.js` now also reads effect styles); §5 and §8 updated to match.
>
> **Updated 2026-10-30** for component breakpoints (§6: production's breakpoints are kept and documented for now, named by range, with the future MNG Device breakpoint recorded; Karl). **Adopted 2026-10-14** (drafted 2026-10-13; updated 2026-10-14: legacy exports are deleted when replaced, no archive; Fold 340 added to the MNG Device breakpoints; PNG previews stay in GitHub, no Git LFS; where pixel values are kept; Reader Dashboard is part of core; two breakpoint sets; Vite/package note). Every token and component export follows this file; the first build is in `tokens/core/`, `tokens/themes/`, `tokens/wordpress/` and `dist/` (pull request #2). The README's filing rules and the status doc's standing rules point here; if this file and another doc disagree, this file wins for anything about export formats.

## 1. What this covers

Every file that carries design values out of Figma and into code: tokens (color, type, spacing, radius, breakpoints and so on), component exports, and the ready-to-use files built from them for WordPress, React, Tailwind and other code bases.

Direction is **Figma → code**. We do not make files meant to be imported back into Figma.

## 2. Sources of truth

| Question | Source of truth |
|---|---|
| What a value *should* be | Figma (design). Tokens always carry design values, never production values. |
| A color's value | Its **hex** string. RGBA and the DTCG color object are calculated from the hex by the build script and must always match it. |
| Where a value comes from in production | `$extensions.com.mng.production` on the token (site, stylesheet, selector or CSS variable, date verified). |
| Where a value goes to in Figma | `$extensions.com.mng.figma` on the token (file, collection, variable, mode, and which components use it). |
| Production gaps | `design-vs-production.md`. Tokens are never changed to match production. |
| Values that don't fit in Figma | Baltimore Sun and Capital Gazette (over Figma's 20-mode limit) live only in the token files. That is the one place the token file, not Figma, holds the design value. |

## 3. File format

- **Standard:** DTCG (Design Tokens Community Group) Format Module **2025.10**, the first stable version. Themes and site overrides follow the DTCG Resolver Module 2025.10.
- **File names:** `<topic>.tokens.json`, lowercase with hyphens (`color.tokens.json`, `typography-editorial.tokens.json`).
- **Every token has** `$type` (on the token or its group), `$value`, and `$description` where the purpose isn't obvious from the name.
- **Names:** nested groups, lowercase, hyphens inside a segment. Figma's `color/theme/primary` becomes the group path `color` › `theme` › `primary`, written `color.theme.primary` in references. Figma collection names (`Colors/`, `Type Primitives/`) are never part of a token name. Decimals use a hyphen: `font.size.16-5`.
- **References** (aliases) use `{group.token}`, e.g. `"$value": "{color.theme.primary}"`. A composite or component token always references the primitive instead of copying its value.
- **Custom data** goes only in `$extensions.com.mng`. Nothing else is added to `$value`.

### 3.1 Colors

Hex is the source of truth. Each color token carries three forms of the same color:

```json
"primary": {
  "$type": "color",
  "$value": {
    "colorSpace": "srgb",
    "components": [0, 0.4588, 0.502],
    "alpha": 1,
    "hex": "#007580"
  },
  "$extensions": {
    "com.mng": {
      "rgba": "rgba(0, 117, 128, 1)"
    }
  }
}
```

- `hex`: 6 digits, lowercase. **Source of truth.**
- `components`: red, green, blue on a 0–1 scale (hex ÷ 255), rounded to 4 decimals. Generated, never typed by hand.
- `alpha`: 0–1. `1` unless the design uses transparency.
- `rgba`: CSS form, generated from hex + alpha.
- When `alpha` is below 1, `$extensions.com.mng` also carries `hex8` (e.g. `#00000099` for black at 60%) for code bases that want 8-digit hex.

Example with transparency (the Event Card date bar, black at 60%):

```json
"date-bar-background": {
  "$type": "color",
  "$value": {
    "colorSpace": "srgb",
    "components": [0, 0, 0],
    "alpha": 0.6,
    "hex": "#000000"
  },
  "$extensions": {
    "com.mng": {
      "rgba": "rgba(0, 0, 0, 0.6)",
      "hex8": "#00000099"
    }
  }
}
```

A component token that only changes opacity references the base color and states the alpha in `$extensions.com.mng.alpha`; the build script resolves it to the final RGBA.

### 3.2 Dimensions (sizes, spacing, radius, breakpoints)

DTCG 2025.10 writes dimensions as objects:

```json
"200": { "$type": "dimension", "$value": { "value": 16, "unit": "px" } }
```

Design values are in `px`. The build adds `rem` (16px base) in the generated files.

### 3.3 Typography

Composite type tokens use `$type: typography` and reference primitives:

```json
"zone1-headline-mobile": {
  "$type": "typography",
  "$value": {
    "fontFamily": "{font.theme.heading-family}",
    "fontSize": "{font.size.25}",
    "fontWeight": "{font.weight.bold}",
    "lineHeight": 1.16,
    "letterSpacing": { "value": -0.03, "unit": "em" }
  },
  "$extensions": {
    "com.mng": {
      "lineHeightPx": 29,
      "figmaStyle": "Bold"
    }
  }
}
```

- **Line height:** DTCG stores it as a ratio (line height ÷ font size). Figma and our docs use px, so the px value is kept in `lineHeightPx`. The px value is the design value; the ratio is calculated from it.
- **Letter spacing:** stored in `em` (what production CSS uses). Figma shows it as a percent (−3% = −0.03em), kept in `letterSpacingFigma`.
- **Weight vs. style:** code uses `fontWeight` (number). Figma binds the font *style* (`Bold`, `SemiBold`) to avoid Display fonts, so the style name is kept in `figmaStyle`.

### 3.4 Where pixel values are kept

Pixels are the design unit everywhere (Figma's units are CSS pixels; we don't use points).

| Value | In the token (`$value`) | Also kept |
|---|---|---|
| Font size, spacing, radius, border width, breakpoints, ad sizes, container widths | px (`{ "value": 16, "unit": "px" }`) | `dist/`: px and rem |
| Line height | ratio (1.16) | `lineHeightPx` in `$extensions`; `dist/`: ratio and px |
| Letter spacing | em (−0.03) | `letterSpacingFigma` (−3%) in `$extensions`; `dist/`: em and px at the token's font size |
| Frame widths (340, 360, 768…) | not tokens | the component spec (`<slug>.md`) |

### 3.5 Shadows

Shadows are Figma **effect styles** (not variables) on the main file's Shadows page: `shadow/sm`, `shadow/md` and `shadow/lg`. `scripts/build-tokens/extract.js` reads every local effect style named `shadow/*` along with the variables bound to it, and `make-tokens.py` writes them to `tokens/core/shadow.tokens.json` as DTCG composite tokens:

```json
"lg": {
  "$type": "shadow",
  "$value": {
    "color": { "colorSpace": "srgb", "components": [0, 0, 0], "alpha": 0.2, "hex": "#000000" },
    "offsetX": { "value": 0, "unit": "px" },
    "offsetY": "{spacing.100}",
    "blur": "{spacing.200}",
    "spread": { "value": 0, "unit": "px" },
    "inset": false
  },
  "$description": "Anything floating: modals, bottom panels, dropdowns, menus, tooltips.",
  "$extensions": { "com.mng": { "figma": { "file": "MNG Web Design System", "effectStyle": "shadow/lg" },
                                "rgba": "rgba(0, 0, 0, 0.2)", "hex8": "#00000033" } }
}
```

| Token | Value | Use |
|---|---|---|
| `shadow.sm` | 0 `{spacing.050}` `{spacing.050}` 0 · black 25% | Sticky bars |
| `shadow.md` | 0 `{spacing.050}` `{spacing.100}` 0 · black 20% | Cards |
| `shadow.lg` | 0 `{spacing.100}` `{spacing.200}` 0 · black 20% | Anything floating: modals, bottom panels, dropdowns, menus, tooltips |

- **References, not numbers.** Offsets and blur are bound to spacing variables in Figma, so the tokens reference the spacing tokens. The build stops if a bound variable's value doesn't match the style, or if a non-zero value isn't bound to a spacing variable (no off-token values).
- **Black only.** The color is a literal black with the style's opacity (DTCG can't add alpha to a color reference). The build stops on any other color.
- **One drop shadow per style.** Inner shadows and stacked shadows aren't supported yet; the build stops if it finds one.
- **`shadow/masthead`** (0 3px 3px 0 · black 25%; the Masthead's condensed bar and the masthead search bar; 2026-12-10) is a WordPress Elements effect style, so it's in `tokens/wordpress/shadow.tokens.json` as `shadow.masthead`. Run `extract.js` in WordPress Elements too (it returns only that file's `shadow/*` styles) and pass the result to `save-snapshot.py --wordpress`; it's saved as `wordpressEffectStyles`. It keeps production's values on purpose (Karl, 2026-10-23), so its offsets and blur are literal px, not spacing references: the one exception to the rule above. Tailwind: `shadow-mng-masthead`.
- **In `dist/`:** a complete `box-shadow` value. CSS keeps the spacing references (`--mng-shadow-lg: 0px var(--mng-spacing-100) var(--mng-spacing-200) 0px rgba(0, 0, 0, 0.2)`); Sass, JS and JSON have resolved px. Tailwind: `shadow-mng-sm` / `-md` / `-lg` (prefixed, so Tailwind's own `shadow-sm` etc. keep working). `theme.json`: `settings.shadow.presets` (`sm`, `md`, `lg`) with WordPress's default presets turned off.

### 3.6 Opacity and motion (2026-12-10)

Two collections in the main file: **Opacity** (FLOAT, percent, scope Opacity) and **Motion** (durations as FLOAT ms, easing curves as STRING `"x1, y1, x2, y2"`). `make-tokens.py` writes:

| File | Tokens | DTCG `$type` | `dist/` CSS |
|---|---|---|---|
| `tokens/core/opacity.tokens.json` | `opacity.33` (named by value; Figma 33 -> 0.33; `opacity.50` removed 2026-12-14, Karl: nothing used it) | `number` | `--mng-opacity-33: 0.33` |
| `tokens/core/motion.tokens.json` | `motion.duration.150`, `.250`, `.560`, `.800`, `.2000`, `.3000` (ms) | `duration` (`{ "value": 150, "unit": "ms" }`) | `--mng-motion-duration-150: 150ms` |
| | `motion.easing.ease`, `.ease-in-out`, `.linear`, `.panel` | `cubicBezier` (`[0.2, 0.7, 0.2, 1]`) | `--mng-motion-easing-panel: cubic-bezier(0.2, 0.7, 0.2, 1)` |

Tailwind v3: `opacity`, `transitionDuration` and `transitionTimingFunction` (`mng-` prefixed); v4: `--ease-mng-*`. Overlays use `color/surface/overlay` (black 33%). With `prefers-reduced-motion`, each component says what stops or slows; the tokens don't change.

## 4. Metadata every token carries

`$extensions.com.mng` holds, where known:

```json
"com.mng": {
  "production": {
    "source": "boldcoastal.css",
    "selector": "body",
    "property": "--primary",
    "sites": ["ocregister.com", "denverpost.com"],
    "verified": "2026-08-03",
    "matches": true,
    "differencesEntry": 1
  },
  "figma": {
    "file": "MNG Web Design System",
    "collection": "Colors",
    "variable": "color/theme/primary",
    "mode": "BoldCoastal",
    "usedBy": ["Button Primary", "Button Linkstyle", "Event Card"]
  }
}
```

- `production`: where the value comes from in production. `matches: false` means production differs; the fix is in `design-vs-production.md` (`differencesEntry`).
- `figma`: where the value goes to in Figma: the variable it lives in and the components that use it. The Figma file a value was first designed in isn't recorded.
- Tokens that exist in production but not in Figma yet get `"figma": null` and a note.

## 5. Layers and folders

Tokens and components are split into layers. **A layer may only reference layers above it in this list**; core never references WordPress.

| Layer | Folder | What's in it |
|---|---|---|
| Core (the main MNG Web Design System) | `tokens/core/` | Color primitives (gray, feedback, neutral, surface, tributes), type primitives (`font.family`, `font.size`, `font.weight`), spacing, radius, shadows (§3.5), official breakpoints. Shared by every platform. **Reader Dashboard is part of core**: when it's ready, its tokens (Dashboard Typography, its breakpoints and so on) are added here under a `dashboard` group, not as a separate layer. |
| Themes | `tokens/themes/` | One file per theme (Bold Coastal, Measured Vibrant, Modern Earthy), sub-theme (Denver Post, NEPA-PMP, 21C Michigan…) and the site overrides, plus `mng.resolver.json` that says how they stack: theme → sub-theme → site. |
| Sites | `tokens/sites/` | One file per publication (every site in the cluster audit), each color value resolved for that site (site override → sub-theme → theme), with the site's cluster, theme, sub-theme and production fixes in `$extensions.com.mng`. `index.json` lists them theme → cluster → sub-theme → site. Generated; the theme files and resolver stay the source. |
| WordPress | `tokens/wordpress/` | The WordPress Elements sub-system: editorial type styles (`Editorial/...`), theme type tokens (`font.theme.*`, Section Title), layout and container widths, ad slot sizes, homepage block tokens, WordPress-specific breakpoints. |

Components follow the same split:

```
components/
  core/<slug>/          ← buttons, form fields, modals, icons, InLineMessage; Reader Dashboard components later
  wordpress/<slug>/     ← masthead, cards, homepage blocks, ad blocks, footer, breaking news
```

Non-token assets go in `assets/` (`assets/icons/`, `assets/logos/`). Generated files go in `dist/` (§8).

Placement follows **where the value is used in production**, not which Figma file it sits in. Example: the `Editorial/...` type styles live in the main Figma file but are WordPress-only, so they go in `tokens/wordpress/`.

## 6. Breakpoints

Two different things are both called breakpoints. They are kept apart:

- **Frame widths** (340, 360, 768, 1024, 1100, 1280): the widths Figma mock-ups are drawn at. They're documentation, recorded in component specs, **not tokens**.
- **Breakpoints:** the widths where a layout actually changes (CSS `min-width` boundaries). These are tokens (`$type: dimension`).

Breakpoints come in three tiers:

1. **Official.** Design values; like colors, an official breakpoint never changes to match production. There are two sets for now:

   | Set | Tokens | Values (min-width) | Used by | Future |
   |---|---|---|---|---|
   | **MNG Device breakpoints** (`tokens/core/`) | `breakpoint.fold`, `breakpoint.mobile`, `breakpoint.tablet`, `breakpoint.tablet-landscape`, `breakpoint.desktop` | 340, 360, 768, 1024, 1280. Fold (340) is the smallest supported width (Karl, 2026-10-14). | Reader Dashboard today; every product eventually | The one system-wide set |
   | **WordPress grid breakpoints** (`tokens/wordpress/`) | `breakpoint.wordpress-grid.xs`, `.s`, `.m`, `.l`, `.xl` | 320, 640, 800, 1040, 1280. The masthead switches to desktop at `l`. | WordPress themes, including Obituaries (from `_grid-variables.scss`) | Legacy; retired when WordPress moves to the Device set |

   The Device set matches the Figma screen widths one to one (Fold 340, Mobile 360, Tablet 768, Tablet horizontal 1024, Desktop 1280). Its token names deliberately differ from the WordPress grid names and from the Masthead's `Device` labels (`MD-TabletV (640–799px)` and so on), because those carry WordPress ranges. Each Device token records its Figma frame width in `$extensions.com.mng.figma.frameWidth`.
2. **Component breakpoints** (Karl, 2026-10-30): production components switch at many different widths. Until the system is standardized, each component documents its real production breakpoints as they are, checked on all 6 review sites; they are not snapped to an official set and not logged as drift. The component's `Device` variant values are named by the range they cover: the WordPress grid letter when the range is exactly a grid tier (`M (800–1039px)`), otherwise the range alone (`(625–799px)`). The width a variant is drawn at is a frame width (documentation), recorded in the spec. A production range with no Figma variant is a known issue. Component breakpoints that aren't official values go in that component's `<slug>.tokens.json`.
3. **Future: the MNG Device set.** The goal is one system-wide set, the MNG Device breakpoints. Every component's breakpoint table records, next to each production range, the Device breakpoint it will move to, marked "not adopted yet". Snapping a component to the Device set is a separate, later change (Karl starts it); until then the production ranges stay. Reader Dashboard already matches the Device set (open questions: entry 34.1). Every production breakpoint is listed in one place, `components/breakpoint-audit.md` ("All production breakpoints in one place"); the drift doc's earlier breakpoint entries (8, 27 and 34) moved there on 2026-10-30 (Karl).

The full list of production breakpoints and how each is classified lives in `tokens/breakpoint-inventory.json` (built from the website repo and a CSS scan of the 6 review sites).

## 7. Component exports

Each component or assembly gets one folder: `components/<layer>/<slug>/`

| File | What it is |
|---|---|
| `<slug>.md` | The spec: purpose, anatomy, variants, states, sizes, behavior per breakpoint, accessibility, production references, known issues. |
| `<slug>.tokens.json` | DTCG component tokens that reference system tokens, e.g. `button.primary.background.hover` → `{color.theme.primary-light}`. Includes component-only breakpoints. |
| `<slug>.html` | HTML/CSS skeleton using the `dist/` CSS variables. |
| `previews/` | PNG previews, committed to GitHub as normal files (no Git LFS). Re-render and commit only the previews that changed. |

Each component folder's `.tokens.json` records the Figma component set it maps to (`$extensions.com.mng.figma.node`) and the production selector it matches (`$extensions.com.mng.production.selector`).

**Token paths** (written down 2026-10-27 as `export.py` already writes them; they stay as they are, Karl): `<component>.<variant group>.<layer path>.<property>`.

- `<component>`: the component's slug (`button-primary`).
- `<variant group>`: `base` for values shared by every variant; otherwise one segment per variant property that changes the value, `<property>-<value>` slugged (`state-hover`; two properties give two segments in the set's property order, e.g. `size-small.state-hover`). The exporter picks the fewest properties that explain the value.
- `<layer path>`: the Figma layer names from the variant's root, slugged (`button.content.icon-left`). A layer named like a variant value repeats it (`icon-left.icon-left.height`); that's expected.
- `<property>`: the CSS property the value maps to (`background`, `border-width`, `padding-top`, `font-size`).

Example: `button-primary.state-hover.button.background` → `{color.theme.primary-light}`. Consumers map by this rule rather than token by token.

**Not allowed going forward:** Figma layer trees, raw Figma fills and strokes, Figma variable collection paths as keys (`Colors/color/gray/min`), or custom `schema` formats (`mng/tokens@1`, `mng-design-system/tokens@1`). Figma node IDs appear only inside `$extensions.com.mng.figma`.

## 8. Ready-to-use files (`dist/`)

Built from the DTCG files by `scripts/build-tokens/`. **Never edited by hand.** Rebuilt and committed with every token change.

| Folder | For | Contents |
|---|---|---|
| `dist/css/` | WordPress (classic), any web code | `core.css` (`:root`), one file per theme and sub-theme, `sites/<domain>.css`, one per publication with every color resolved (`:root` and `#page`). |
| `dist/scss/` | WordPress themes using Sass | The same values as Sass variables and maps. |
| `dist/js/` | React and other JS | ES module + TypeScript types (`tokens.js`, `tokens.d.ts`). |
| `dist/tailwind/` | Tailwind | v4 `@theme` CSS file and a v3 preset (`tailwind.preset.js`). |
| `dist/wordpress/` | WordPress block themes | `theme.json` fragments: color palette, font sizes, font families, spacing sizes, shadow presets and custom values, one per theme. |
| `dist/json/` | Anything else | Flat `name → value` JSON (hex, rgba, px). |

- `dist/` is also a package: a `package.json` at the repo top level with `exports`, so Vite, webpack or any Node build can install it straight from GitHub (`npm install github:dfmedia/mng_web_ds`) and import `mng_web_design_system/css/core.css`, `.../js/tokens.js` or `.../tailwind/theme.css`. The Tailwind v4 file works with Tailwind's Vite plugin as is.
- CSS variable names: `--mng-` + the token path with hyphens (`--mng-color-theme-primary`, `--mng-font-size-16-5`, `--mng-spacing-200`).
- Colors are written as hex when alpha is 1, and as `rgba()` when it's below 1.
- Sizes are written in `px`, with `rem` versions where the format supports them.
- Shadows are complete `box-shadow` values (§3.5).

## 9. Legacy exports

`figma-exports/` (the 2026-09 to 2026-10-09 exports) is legacy: not updated, and **deleted folder by folder** as each component gets a new export under `components/`. Old versions aren't kept, not even in an archive folder, while the formats are being settled; git history keeps them (Karl, 2026-10-14). The buttons export was deleted on 2026-10-14.

## 10. Checks before committing

Built 2026-10-27 (Seth's issue #7). `scripts/validate/validate.py` (`npm run validate`, standard library only) runs before every commit (the pre-commit hook `scripts/validate/pre-commit`, copied into `.git/hooks/`) and in GitHub on every push to `main` and every pull request (`.github/workflows/validate.yml`). The GitHub job first rebuilds `tokens/` and `dist/` from the Figma snapshot (`make-tokens.py`, `build.py`) and fails if the commit doesn't match the rebuild, then runs the validator. It fails when:

- a `.tokens.json` file doesn't parse, or a token has no `$value` or no `$type` (on the token or a parent group);
- a reference doesn't resolve within the file's layer and the layers above it (§5; themes follow `mng.resolver.json`; component files are checked against every base theme), or reaches into a layer below (e.g. core → WordPress);
- a color's `components`, `alpha`, `rgba` or `hex8` don't match its hex;
- a dimension isn't `{value, unit}` in px or rem (em only for `letterSpacing`, §3.3) or a reference;
- `tokens/` or `dist/` don't match the build (GitHub job and pre-commit hook);
- a `.DS_Store`, `__pycache__`, `.pyc`, zip or copy-suffixed file (`file (1).md`) is tracked;
- the Figma snapshot (`scripts/build-tokens/figma-variables.json`) isn't one full read of the main file: wrong file key, no read date, a collection or the `shadow/*` styles missing, or data that doesn't match the counts and fingerprints of the read (edited by hand or merged from older reads).

Raw (non-reference) values in component token files are reported, not failures (Karl, 2026-10-27). The legacy `tokens/colors/mng-colors.tokens.json` was retired 2026-11-03; its data is in `scripts/build-tokens/publications.json` (not a token file, so not validated as one).

**The Figma snapshot** is written only by `scripts/build-tokens/save-snapshot.py`. `extract.js` always reads the whole main file and returns a summary (each collection's variable count and fingerprint); `save-snapshot.py` takes that summary plus the data for any collection that changed, and refuses to save unless every collection matches the summary. It also stops if the Colors collection changed (colors stay as of 2026-10-19 unless Karl approves a change).

## 11. Changing values

Token value changes, new official breakpoints and changes to this standard go on a `review/...` branch with a pull request for Karl. Adding metadata, rebuilding `dist/` from unchanged values, or new legacy notes can go straight to `main`.

## 12. Consumers

**CRUX** (the CRUX design system, tribpubdev) imports from this repo every day: it resolves `main` to a commit, maps the DTCG files into CRUX tokens and opens a review pull request in its own repo when values change (Seth's issue #7, 2026-10-27). Our names don't change to suit CRUX (Karl, 2026-10-27); CRUX maps to them. Files CRUX reads:

| File | What CRUX takes |
|---|---|
| `tokens/core/{color,typography,spacing,breakpoint}.tokens.json` | Gray and feedback colors, font sizes, weights and families, spacing, radius, breakpoints |
| `tokens/core/{opacity,motion}.tokens.json`, `tokens/wordpress/shadow.tokens.json` (new 2026-12-10; not mapped by CRUX yet) | Opacity, durations and easing curves; `shadow.masthead` |
| `tokens/themes/<theme>.tokens.json` | `color.theme.*` for Bold Coastal, Modern Earthy and Measured Vibrant |
| `tokens/sites/<domain>.tokens.json` | Resolved site colors and `$extensions["com.mng"].theme` |
| `tokens/wordpress/typography-editorial.tokens.json` | Editorial type styles |
| `tokens/wordpress/type-theme/<theme>.tokens.json` | `font.theme.*` per theme |
| `components/core/<slug>/<slug>.tokens.json` | Button tokens (paths: §7) |

- Renaming, moving or deleting one of these files, or changing a token's `$type` (for example a font weight going from a number to a reference to a string token, or a line height gaining a unit), stops the CRUX import until CRUX updates its maps. Say so in the commit or pull request title.
- CRUX doesn't read `dist/`, `figma-exports/`, `tokens/colors/` or `mng.resolver.json`.
- **Weekly change list** (Karl, 2026-12-29): every Monday morning Seth (CRUX) gets a Slack summary of the week's changes and adds in the Claude design system, with the renames of files and token paths above. Rules: `CLAUDE.md`, Exports, "Weekly update to Seth".
