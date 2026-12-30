# Logo

A newspaper logo: the four fake newspapers for mock-ups, and the real papers our designs already use. Always the official artwork, always in its own proportions.

**Part of:** Core · **Figma:** [Logos page](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8126-99808) (Logo set `8126:99808`, Platform=Master) · **Files:** `logos/component/` in the repo.

## Use

```js
const { Logo, Masthead } = window.mng_web_design_system;
h(Logo, {})                                                                    // Fakeville Daily News, Horizontal, Light
h(Logo, { publication: 'Hill Valley Telegraph', layout: 'Stacked', color: 'Dark', height: 48 })
h(Logo, { publication: 'The Denver Post', height: 32 })

// In a component's logo slot. The slot's link already has the site's name, so the logo is decorative
h(Masthead, { siteName: 'Chicago Tribune', logo: h(Logo, { publication: 'Chicago Tribune', color: 'Color', label: null, className: 'mngds-masthead__logo', height: 'auto' }) })
```

| Prop | Values | Default |
|---|---|---|
| `publication` | a paper from the table below | `'Fakeville Daily News'` |
| `layout` | `'Horizontal'`, `'Stacked'`, `'Stacked Tall'`, `'Lettermark'`, `'Masthead'`, `'Favicon'` | `'Horizontal'` |
| `color` | `'Light'` (black, for light backgrounds), `'Dark'` (white, for dark backgrounds), `'Color'` | `'Light'` |
| `height` | px number or CSS length; the width follows the artwork | 64 or 128, the Figma size |
| `label` | accessible name; `null` for decorative | the publication |

`Logo.publications`, `Logo.fakes`, `Logo.layouts` and `Logo.versions(name)` list what's here.

## Papers

| Publication | Light and Dark | Color |
|---|---|---|
| Fakeville Daily News | Horizontal, Stacked, Stacked Tall, Lettermark | Horizontal, Stacked, Stacked Tall, Lettermark |
| Newspaper Town Times | Horizontal, Stacked, Lettermark | Horizontal, Stacked, Lettermark |
| Newspaper Town News | Horizontal, Stacked, Lettermark | Horizontal, Stacked, Lettermark |
| Hill Valley Telegraph | Horizontal, Stacked, Stacked Tall, Lettermark | Horizontal, Stacked, Stacked Tall, Lettermark |
| Chicago Tribune | Horizontal, Stacked, Lettermark | Horizontal, Stacked, Lettermark |
| Daily Oakland Press | Horizontal, Stacked, Lettermark | None |
| The Denver Post | Horizontal, Stacked, Lettermark | None |
| Eureka Times-Standard | Horizontal, Stacked, Lettermark | Horizontal, Stacked |
| Hartford Courant | Horizontal, Stacked, Lettermark | Horizontal |
| The Mercury News | Horizontal, Stacked, Lettermark | None |
| The Morning Call | Horizontal, Stacked, Lettermark | None |
| Norristown Times Herald | Horizontal, Stacked, Lettermark | Horizontal, Stacked, Lettermark |
| San Diego Union-Tribune | Horizontal, Stacked, Lettermark | None |

Each paper also has a Masthead and a Favicon, in one version.

## Rules

- **Use a fake newspaper** in mock-ups unless the work is for a specific paper.
- **Never stretch, recolor or redraw a logo.** Set `height`; the width follows.
- **A paper that isn't here** shows its name in plain type. Every paper's logo is in the Figma Logo set; ask Karl to add one here when a design needs it. Real papers are added only when a design uses them (Karl, 2026-12-30).
- **App, email, paid media and other platform versions** are in Figma and Marketing's Drive, not here. Many need a PNG or JPG.

## Build notes

- The fakes come from the Figma set; the real papers' files from Marketing's Drive ("MNG-TRB Brand Assets", Master Logos SVG). Papers here: the ones in the BestReviews and Newsletter Build designs.
- Fakes' brand colors (Karl, 2026-12-30): Fakeville teal `#007a7a`, Newspaper Town Times blue `#4555a5`, Newspaper Town News orange `#d53f0b`, Hill Valley colonial blue-gray `#4f6d8a`. Logo colors, not tokens. On white they're 4.5:1 or more.
- It replaces the Placeholder Logos assets, which had older versions of the fakes.
- The Chicago Tribune masthead has a picture inside it (Marketing's file), so it blurs when enlarged.
