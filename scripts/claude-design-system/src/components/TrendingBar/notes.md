- **Its own component since 2026-12-04** (Karl): in Figma it replaces the Trending frame each XL Masthead variant had (Home, Article, Section Front, BestReviews; Default and AdFree), and here `Masthead` renders it. Its text properties are Label and Item 1–4.
- **Alignment** (Karl, 2026-12-04): the sides follow the page content column, 1280px centered with 8px (`spacing/100`) sides, the same column as the Tab Nav and the homepage zones, so "TRENDING:" starts where the content starts. 1280px is `breakpoint/wordpress-grid/xl` (the WordPress grid's 1280 container; there's no layout-width token yet). Production is 5–12.5px off (design-vs-production 9.8).
- **Clipping:** the list is clipped at the column's right edge with a `clip-path`, so the links' focus outline isn't cut at the top, bottom or left. Figma clips at the frame's edge instead, 8px further right.
- **Below 1040px** there's no Trending row (production hides `.trending-bar`); the Masthead only draws it at XL-Desktop.

### Behavior (Gherkin)

The same Gherkin as the Masthead's Figma spec (2026-12-04).

```gherkin
Feature: Trending Bar

  Rule: The Trending row lines up with the page content (1040px and up)

    Scenario Outline: The masthead at <width>
      Given the page content sits in a 1280px column, centered, with 8px sides
      When the masthead shows at <width>
      Then "TRENDING:" starts <inset> from the left edge, where the content starts
      And the list is clipped the same distance from the right edge
      # padding-inline: max(spacing/100, (100% - 1280px) / 2 + spacing/100)

      Examples:
        | width  | inset |
        | 1040px | 8px   |
        | 1280px | 8px   |
        | 1440px | 88px  |
        | 1920px | 328px |
```
