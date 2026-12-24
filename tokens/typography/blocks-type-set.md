# Blocks type set

> **Started 2026-12-24** (Karl). **The one home of this work** (Karl, 2026-12-24: "all of this work needs to exist in one place"). The brief, decisions, open questions, the proposal and where the type set is applied all live in this file. The other projects link here and don't keep copies.

## Who works on it, and where

- **Work is done in the MNGWebDesignSystem Claude project**, in this repo and the main library (Figma `jFHYqhZbJjvWQmDI4myCsd`), following `CLAUDE.md`. Only those sessions change the type set: tokens, Figma variables and styles, and this file.
- **The other projects apply it and link here.** The **Single Use Landing Pages** project (single-use pages and templates; `components/landing-pages-*.md`) and **BestReviews UI** (`dfmedia/best_reviews_ui`: landing page lo-fi and hi-fi) use what's decided here. If they find a gap or have a question, they add it under "Open questions" below and leave the change to a WebDS session.
- **Kristen** answers type questions here. She's asked through a prompt in `best_reviews_ui` `docs/prompts/` (the way she gets prompts), which links to this file. Her answers are recorded below, under "Decided", with the date.
- Status lines go in `MNG-Web-Design-System-Status.md` as usual, and type decisions in `tokens/typography/typography-decision-log.md`.

## Status

**2026-12-24:** steps 1 and 5 of the brief are done. No Blocks type set existed; the proposal (38 styles) is below, under "Proposal". **Karl had it applied temporarily**, first to the Blocks components and the BestReviews lo-fi, then to everything that uses the Blocks, the single-use pages and the BestReviews hi-fi ("with the expectation that we would make changes and update those designs after we do the trial"): see "The trial". Nothing is decided yet: no tokens, no Editorial composites and no exports have changed.

**Next:** Karl and Kristen review the proposal together when she's back, about 2026-12-31 (Karl, 2026-12-24). Step 6 of the brief starts after that.

## Decided

- **Line heights follow web typesetting practice, not the 4 / 8 grid** (Karl, 2026-12-24). A line height is a ratio of the font size (CSS `line-height: 1.33`; 133% in Figma), never px rounded to a multiple of 4 or 8. The grid is for spacing, padding, gaps, boxes and icon sizes only. Rule in `CLAUDE.md` (Design vs. production); replaces "line heights are multiples of 4" in BestReviews' 12/18 grid pass.
- **UI text: 1.33 to start** (Karl, 2026-12-24: "start at 1.33 for now"; Kristen decides, below). Token `font/line-height/133` = 1.33 (`--mng-font-line-height-133`). In Figma, every non-editorial component in the main library is set to 133%. Figma binds line-height variables only as px, so the percent is set on each text layer and the variable (no scopes) feeds the token build. Details: `tokens/typography/typography-tokens.md`, Line height.
- **Editorial styles keep their production line heights** (18.88, 29, 33 and so on) until this type set replaces them.
- Earlier the same day the line heights were px tokens (`font/line-height/16`–`48`, 1.33 rounded up to multiples of 4; pull requests #31, #33). They were replaced by the ratio (#34).

## Open questions

For **Karl and Kristen together**, about 2026-12-31 (Karl, 2026-12-24: "have her review this proposal along with me"). The trial shows the recommended answers to 1 and 2 and leaves 5, 6 and 8 as they are today; 3, 4 and 7 aren't in it.

1. **UI text: is 1.33 right?** Karl started it there. It also sets captions, bylines, kickers, summaries and the deck. (`Kristen-Review-List.md` item 13.)
2. **Headlines: 1.15, 1.2 and 1.25?** Recommended: 1.15 from 25px up, 1.2 for bold headlines of 16 to 24px, 1.25 for the 15 and 19px list and card headlines. Each is the clean ratio nearest to production. The section front name stays at 1.
3. **Article body: 1.6 or 1.5?** Recommended: 1.6 (26.4px; production is 27). At 1.5 every line loses about 2px. Not in the trial, because no Blocks component has article body text.
4. **Article deck: Regular instead of Medium?** Recommended: Regular. CI-14848 loads no Noto Serif 500, so serif themes would show Regular anyway; on Modern Earthy (Noto Sans) the deck gets lighter. Not in the trial, because no Blocks component has a deck.
5. **Kicker: 10 or 12px?** The Blocks use 10; Kristen's landing page uses 12 (`Kristen-Review-List.md` item 2). Both are in the set for now.
6. **Status badge: keep production's 22.65px line height?** Unchanged for now, on the 13px badge in the Blocks and the 10px "Subscriber Exclusive" badge in the form fields.
7. **Where the styles live: Figma text styles in the main library?** Recommended: yes. A Figma variable binds a line height only in px, but a text style can hold 115% and still bind its family, weight and size to variables. Sizes that step would go in a small new collection with one mode per WordPress breakpoint. The Editorial composites would keep their names and paths and take the new values, which CRUX imports.
8. **Blocks Footer copyright: 16 or 12px?** The Blocks Footer shows it at 16; the Editorial composite says 12. Left at 16.

9. **Single-use pages: sizes with no style.** The account name is Bold 18 and the page title Bold 24 at 133%. Should they get styles, or move to a size the set has?

## Applied in

| Where | What | State |
|---|---|---|
| Main library, non-editorial components | UI line height 133% | Done and published 2026-12-24 (Karl) |
| WordPress Elements, Blocks components (all 9 sets) | The proposal's line heights | **Trial**, published 2026-12-24 (Karl) |
| Single Use Landing Pages, working pages | UI line height 133% | Done 2026-12-24; library updates accepted |
| Email Opt-Out Page v2 | UI line height 133%; Blocks Footer | Done 2026-12-24, email lists included; the lists' section headings are Reader Dashboard parts and stay as they are |
| Claude design system | The proposal's line heights on the Blocks | **Trial** since 2026-12-24; the rest after the set is decided |
| BestReviews landing page, lo-fi and hi-fi | The proposal's line heights | **Trial** in the repo since 2026-12-24; on the canvases once Kristen's session puts it there |
| BestReviews dropdown drawer, hi-fi, and the nav explorations | UI line height 1.33; Blocks | **Trial**, live 2026-12-24 |
| For You Tab MVP, hi-fi v4 | The proposal's line heights on the Blocks | **Trial**, live 2026-12-24 |

## The brief

1. **Check first:** is there already a type or font set for the Blocks components (Blocks Card, Blocks Article Row, Blocks Lead Article Card, Blocks Footer; WordPress Elements › Homepage › Blocks; `components/wordpress/blocks-*`), in Figma, in `tokens/` or in the Claude design system? As of 2026-12-24 there isn't. The Blocks use the Editorial composites in the main library's "Typeography Tokens" collection (for example Editorial/Titles/CardTertiaryCompact, Noto Serif Bold 16 / 18.88), with production-measured line heights. The component token files carry about 40 different raw line heights (12.5, 12.8, 16.94, 17.07, 18.75, 18.88, 21.6, 22.652, 23.6, 29, 30.3, 33 …), plus unitless 1.0, 1.1 and 1.4. If you find one, report what it covers and extend it instead of starting over.

2. **If there isn't one, start the Blocks type set:** named text styles that cover both
   - a. **typesetting in CSS:** headline tiers (lead, card, compact, list, related), deck / subtitle, body, caption, byline and timestamp, kicker / eyebrow, section title, lists and numbers (rank, counts, prices; Noto Sans Mono where it helps);
   - b. **UI text in components:** button labels, field labels, input text, help and error text, menu and tab items, badges, message titles and body, legal lines.

   Each style sets:
   - family, theme-aware through the Typography Theme collection where a theme swaps serif / sans;
   - size (`font/size/*`);
   - weight and its Figma style (`font/weight/*` + `font/style/*`; 600 is SemiBold, 800 ExtraBold);
   - line height;
   - letter spacing (em);
   - case (none / uppercase / Title Case typed);
   - its size at each WordPress grid breakpoint where it steps down (640, 800, 1040, 1280).

3. **Line heights follow web typesetting practice, not the 4 / 8 grid** (see "Decided").
   - In CSS a line height is a unitless ratio of the font size; in Figma it's a percent.
   - UI text is 1.33 (`font/line-height/133`), pending Kristen.
   - Propose ratios for the other kinds of text from typesetting practice: headlines tighter, body copy looser, captions and labels in between. Keep WCAG 1.4.12 text spacing in mind. Each ratio becomes a `font/line-height/<percent>` token, with an empty-scope Figma variable for the token build.
   - Letter spacing gets primitives too; today it's stored only inside the composites.

4. **Faces:** only the Jira CI-14848 faces (`CLAUDE.md`, Figma files).
   - Noto Sans 400, 400 italic, 500, 600, 700, 800.
   - Noto Serif 400, 400 italic, 600, 700, 700 italic, 800.
   - Noto Sans Mono 400, 600, 700, 800.
   - DM Serif Display 400 and 400 italic, for Special Article templates only.

5. **Before editing anything, show Karl a proposal**, and add both tables to this file under "Proposal":
   - a table of the styles: name, use, family, size per breakpoint, weight, line height, letter spacing, case;
   - a table mapping today's values to the new style for every Blocks component and every Editorial composite (old → new, with the px change).

   Value changes wait for Karl's go-ahead.

6. **After the go-ahead:**
   - **Figma (main library):**
     - Add the new variables: Type Primitives for primitives; the styles go in "Typeography Tokens" or a new collection, Karl decides.
     - Don't rename existing variables or token paths; CRUX imports them.
     - Add a "Blocks Type Set (proposal) | <date>" page with a specimen of every style at each breakpoint, on the gray/500 documentation stage.
   - **Apply the styles** to the Blocks components (main library and WordPress Elements) and to any other component the set covers. Check that nothing clips or wraps that didn't before.
   - **Repo:**
     - Run the tokens through the snapshot process (`extract.js` → `save-snapshot.py` → `npm run build` → `npm run validate`) on a `review/...` branch with a pull request; Claude merges when `validate` is green.
     - Update `tokens/typography/typography-tokens.md` and `typography-decision-log.md`.
     - Re-export the changed components.
   - **Drift:** where production differs from the new set, log it in `design-vs-production.md` (one entry per component). Never change a token to match production.
   - **Claude design system:** the styles as CSS variables (and a utility class per style if it helps), an Overview section "Type set", the changed components, and the Updated date (`CLAUDE.md`, Exports).
   - **Fill in "Applied in"** above, and tell the other projects:
     - Kristen: a prompt in `best_reviews_ui` `docs/prompts/` for her canvases;
     - Single Use Landing Pages: a line in `components/landing-pages-to-do.md`.

7. **Report contrast** for every text change (`CLAUDE.md`, Design vs. production).

## Proposal

Made 2026-12-24 by Claude for Karl. **38 styles: 22 for typesetting, 16 for UI text.** No headline or body size changes, and headline, deck and body line heights move by about 1px or less.

**Step 1, what exists:** no Blocks type set in Figma, `tokens/` or the Claude design system. The nearest thing is 15 local text styles in WordPress Elements (Zone1Headline, BreakingNews/Title, Byline/Date and others). They cover some headlines, module headers, breaking news and bylines, and 10 of them have Auto line heights. Besides the four components the brief names, the Blocks also include the Top Nav, Top Nav Item, Nav Dropdown Panel, Tab Nav Item and Tab Nav With Breadcrumbs.

"Theme" families follow the Typography Theme collection. Breakpoints are the WordPress grid; a single size applies at every width.

### Typesetting styles

| Style | Use | Family | Size (px) | Line height | Weight | Letter spacing (em) | Case |
|---|---|---|---|---|---|---|---|
| **Headline/Display** | Article page H1 | Heading (theme) | Below 640: 31 · From 640: 32 · From 1040: 36 | 1.15 | 700 | −0.03 | None |
| **Headline/SectionFront** | Section front page name | Heading (theme) | 40 | 1 | 700 | 0 | None |
| **Headline/Lead** | Lead story: Blocks Lead, Top Zone lead, Photos lead | Heading (theme) | Below 640: 25 · From 640: 29 | 1.15 | 700 | −0.03 | None |
| **Headline/Feature** | Second-tier card | Heading (theme) | 26 | 1.15 | 700 | −0.035 | None |
| **Headline/Card** | Top Zone small card, which changes size with the layout | Heading (theme) | Below 640: 18 · From 640: 16 · From 1040: 18 · From 1280: 20 | 1.2 | 700 | 0; −0.02 from 1280 | None |
| **Headline/Compact** | Blocks Card, Blocks Article Row | Heading (theme) | 16 | 1.2 | 700 | 0 | None |
| **Headline/CardSmall** | Fourth-tier card | Small headline (theme) | 19 | 1.25 | 600 | −0.035 | None |
| **Headline/List** | Headline-only lists | Small headline (theme) | 15 | 1.25 | 600 | −0.01 | None |
| **Headline/Related** | More News on article pages | Heading (theme) | 18 | 1.2 | 600 | 0 | None |
| **Headline/Module** | Homepage module header | Heading (theme) | 20 | 1.33 | 600 | 0 | None |
| **Text/Deck** | Deck under an article headline | Heading (theme) | 23 | 1.33 | 400 | −0.02 | None |
| **Text/Body** | Article body | Body (theme) | 16.5 | 1.6 | 400 | −0.01 | None |
| **Text/Excerpt** | Card summary | Body (theme) | 15 | 1.33 | 400 | 0 | None |
| **Text/Caption** | Photo and slideshow captions | Noto Sans | Below 800: 11 · From 800: 13 | 1.33 | 400 | 0 | None |
| **Meta/Byline** | Author name | Noto Sans | 12 | 1.33 | 500 | 0 | None |
| **Meta/Time** | Timestamp | Noto Sans | 13 | 1.33 | 400 | 0 | None |
| **Label/Kicker** | Eyebrow, Kicker 10 | Noto Sans | 10 | 1.33 | 700 | 0 | Uppercase |
| **Label/KickerLarge** | Eyebrow, Kicker 12 and Band | Noto Sans | 12 | 1.33 | 700 | 0 | Uppercase |
| **Label/SectionTitle** | Section Title | Section title (theme) | 17, 20 or 21 by theme | 1.2 | 400 or 700 by theme | 0.035 | Uppercase or Title Case typed |
| **Number/Rank** | Numbered lists | Small headline (theme) | 21 | 1.33 | 600 | 0 | None |
| **Number/Count** | Slide count | Noto Sans | Below 800: 11 · From 800: 13 | 1.33 | 700 | 0 | None |
| **Number/Price** | Prices on Kristen’s landing page | Noto Sans | 14 | 1.33 | 700 | 0 | None |

### UI styles

| Style | Use | Family | Size (px) | Line height | Weight | Letter spacing (em) | Case |
|---|---|---|---|---|---|---|---|
| **UI/Button** | Primary, Secondary, Tertiary | Noto Sans | 16 | 1.33 | 600 Primary; 700 others | 0 | Title Case typed or CSS |
| **UI/ButtonSmall** | Button Action, Dropdown Menu | Noto Sans | 12 | 1.33 | 700 | 0 | Title Case typed |
| **UI/Link** | Button Linkstyle, footer links | Noto Sans | 16 | 1.33 | 400 | 0 | Title Case typed |
| **UI/NavItem** | Nav items, dropdown rows | Noto Sans | Blocks nav: 14 · Top Nav: 15 | 1.33 | 600 | 0 | Title Case typed |
| **UI/Tab** | Tab nav items | Noto Sans | 14 | 1.33 | 400; 600 active | 0 | Title Case typed |
| **UI/Breadcrumb** | Section and sub-section crumbs | Noto Sans | 14 | 1.33 | 700 | 0 | Uppercase |
| **UI/FieldLabel** | Field and group labels | Noto Sans | Mobile: 14 · Desktop: 16 | 1.33 | 400; 700 group | 0 | Title Case typed |
| **UI/Input** | Value and placeholder | Noto Sans | Mobile: 16 · Desktop: 18 | 1.33 | 400 | 0 | None |
| **UI/Error** | Error line under a field | Noto Sans | Mobile: 16 · Desktop: 18 | 1.33 | 400 | 0 | None |
| **UI/Help** | Password requirements, tooltips | Noto Sans | Mobile: 14 · Desktop: 13 | 1.33 | 400 | 0 | None |
| **UI/Badge** | Subscriber Only, Sponsored | Noto Sans | 13 | 22.65px, unchanged | 400 | 0 | Uppercase |
| **UI/PanelTitle** | Modal and InLine Panel title | Noto Sans | 20 | 1.33 | 700 | 0 | Title Case typed |
| **UI/MessageTitle** | Message box, Status Notice title | Noto Sans | 16 | 1.33 | 700 | 0 | None |
| **UI/Message** | Message and modal text | Noto Sans | Mobile: 14 · Desktop: 16 | 1.33 | 400 | 0 | None |
| **UI/GroupHeading** | Footer column headings | Noto Sans | 16 | 1.33 | 700 | 0 | Uppercase |
| **UI/Legal** | Copyright and legal lines | Noto Sans | 12 | 1.33 | 400 | 0 | None |

No style uses Noto Sans Mono: nothing in these components needs it today.

### Blocks components, today → new

Size / line height in px, read from Figma 2026-12-24 before the trial. "Auto" is about 1.36 × the size.

| Component | Text | Today (px) | New style | New (px) | Line-height change (px) |
|---|---|---|---|---|---|
| Blocks Card, Blocks Article Row | Headline | 16 / 18.88 | Headline/Compact | 16 / 19.2 | +0.3 |
| Blocks Lead Article Card | Headline, below 640 | 25 / 29 | Headline/Lead | 25 / 28.75 | −0.2 |
| Blocks Lead Article Card | Headline, from 640 | 29 / 33 | Headline/Lead | 29 / 33.35 | +0.4 |
| Blocks Lead Article Card | Excerpt | 15 / 19 | Text/Excerpt | 15 / 19.95 | +0.9 |
| All three cards | Kicker | 10 / 12.5 | Label/Kicker | 10 / 13.3 | +0.8 |
| All three cards | Author | 12 / 16 | Meta/Byline | 12 / 15.96 | 0 |
| All three cards | Timestamp | 13 / Auto (≈17.7) | Meta/Time | 13 / 17.29 | −0.4 |
| Blocks Lead Article Card | Slideshow caption, small | 11 / Auto (≈15) | Text/Caption | 11 / 14.63 | −0.4 |
| Blocks Lead Article Card | Slideshow caption, large | 13 / Auto (≈17.7) | Text/Caption | 13 / 17.29 | −0.4 |
| Blocks Lead Article Card | Slide count, small | 11 / Auto (≈15) | Number/Count | 11 / 14.63 | −0.4 |
| Blocks Lead Article Card | Slide count, large | 13 / Auto (≈17.7) | Number/Count | 13 / 17.29 | −0.4 |
| Blocks Footer | Column headings | 16 / Auto (≈21.8) | UI/GroupHeading | 16 / 21.28 | −0.5 |
| Blocks Footer | Links, legal links, copyright | 16 / Auto (≈21.8) | UI/Link | 16 / 21.28 | −0.5 |
| Blocks Footer | Two long links (Digital Subscription FAQ, Get in Touch…) | 16 / 18 | UI/Link | 16 / 21.28 | +3.3 |
| Blocks Footer | Field label, mobile | 14 / Auto (≈19.1) | UI/FieldLabel | 14 / 18.62 | −0.4 |
| Blocks Footer | Field label, desktop | 16 / Auto (≈21.8) | UI/FieldLabel | 16 / 21.28 | −0.5 |
| Blocks Footer | Placeholder and error, mobile | 16 / Auto (≈21.8) | UI/Input, UI/Error | 16 / 21.28 | −0.5 |
| Blocks Footer | Placeholder and error, desktop | 18 / Auto (≈24.5) | UI/Input, UI/Error | 18 / 23.94 | −0.6 |
| Blocks Footer | Button label | 16 / Auto (≈21.8) | UI/Button | 16 / 21.28 | −0.5 |
| Blocks Top Nav, Blocks Top Nav Item | Label | 14 / 26 | UI/NavItem | 14 / 18.62 | −7.4 |
| Blocks Top Nav | Label on two lines | 14 / 16.8 | UI/NavItem | 14 / 18.62 | +1.8 |
| Blocks Nav Dropdown Panel | Row | 14 / Auto (≈19.1) | UI/NavItem | 14 / 18.62 | −0.4 |
| Blocks Tab Nav Item, Blocks Tab Nav With Breadcrumbs | Tab label | 14 / 26 | UI/Tab | 14 / 18.62 | −7.4 |
| Blocks Tab Nav With Breadcrumbs | Crumbs | 14 / 22 | UI/Breadcrumb | 14 / 18.62 | −3.4 |
| All three cards | Status badge (off by default) | 13 / 22.65 | UI/Badge | 13 / 22.65 | 0 |
| Blocks Tab Nav With Breadcrumbs | Type of Work and its bullet (hidden) | 15.2 / 15.2 | UI/Tab | 14 / 18.62 | +3.4; size −1.2 |

### Editorial composites, today → new (not in the trial)

| Editorial composite | Today (px) | New style | New (px) | Line-height change (px) | Letter-spacing change (px) |
|---|---|---|---|---|---|
| Titles/Display | 36 / 41.4 | Headline/Display | 36 / 41.4 | 0 | 0 |
| Titles/Title | 29 / 32.8 | Headline/Lead | 29 / 33.35 | +0.6 | 0 |
| Titles/TitleMedia | 29 / 33 | Headline/Lead | 29 / 33.35 | +0.4 | +0.29 |
| Titles/CardSecondary | 26 / 30.3 | Headline/Feature | 26 / 29.9 | −0.4 | 0 |
| Titles/CardTertiary | 20 / 23.6 | Headline/Card | 20 / 24 | +0.4 | 0 |
| Titles/CardTertiaryRow | 18 / 21.6 | Headline/Card | 18 / 21.6 | 0 | 0 |
| Titles/CardTertiaryCompact | 16 / 18.88 | Headline/Compact | 16 / 19.2 | +0.3 | 0 |
| Titles/CardQuaternary | 19 / 24 | Headline/CardSmall | 19 / 23.75 | −0.2 | 0 |
| Titles/HeadlineList | 15 / 19 | Headline/List | 15 / 18.75 | −0.2 | 0 |
| Titles/RelatedHeadline | 18 / 21 | Headline/Related | 18 / 21.6 | +0.6 | 0 |
| Titles/Subtitle (weight 500 → 400) | 23 / 29.9 | Text/Deck | 23 / 30.59 | +0.7 | +0.07 |
| Titles/SectionHeader | 40 / 40 | Headline/SectionFront | 40 / 40 | 0 | 0 |
| ModuleHeader | 20 / not set (Auto ≈27.2) | Headline/Module | 20 / 26.6 | −0.6 | 0 |
| Body/Default | 16.5 / 27 | Text/Body | 16.5 / 26.4 | −0.6 | 0 |
| Body/Excerpt | 15 / 21 | Text/Excerpt | 15 / 19.95 | −1.1 | 0 |
| Body/ExcerptCompact | 15 / 19 | Text/Excerpt | 15 / 19.95 | +0.9 | 0 |
| Navigation/PrimaryLabel | 15 / 26 | UI/NavItem | 15 / 19.95 | −6.1 | 0 |
| Footer/Copyright | 12 / 18 | UI/Legal | 12 / 15.96 | −2 | 0 |

Two pairs become one style each: Title and TitleMedia, and Excerpt and ExcerptCompact.

### BestReviews hi-fi landing page, today → new (in the trial)

| Text | Today | New style | New |
|---|---|---|---|
| Kicker (Eyebrow) | 12 / 12.5px | Label/KickerLarge | 12 / 15.96 (+3.5) |
| Sub-section H1 (26, 30, 36) | 1.1 | Headline ratio from 25px up | 1.15 |
| Disclosure | 14 / 20px | UI/Message, small | 14 / 18.62 (−1.4) |

The H1 value is from the source, `hifi/landing-page/Main.dc.html`; 1.05 was the lo-fi's.

### New tokens it needs (step 6, not made yet)

- `font/line-height/100`, `/115`, `/120`, `/125` and `/160`, beside today's `/133`.
- `font/size/17` and `font/size/32`.
- Letter spacing: −0.035, −0.03, −0.02, −0.01, 0 and 0.035em. Figma binds letter spacing only in px, so the px equivalents stay in Figma and the em values in code.

### Contrast

No text color changes. Every pair passes AA (4.5:1). Theme colors show the lowest result across the 96 site token files that carry them.

| Text | On | Ratio |
|---|---|---|
| Headlines, author, nav and tab labels (`gray/min`) | White | 18.42:1 |
| Excerpt (`gray/100`) | White | 11.56:1 |
| Timestamp, caption, placeholder (`gray/200`) | White | 6.57:1 |
| Slide count (`gray/black`) | White | 21:1 |
| Kicker, hovered headline, active tab (`theme/primary`) | White | 4.75:1 or more |
| Badge (white) | `theme/primary-dark` | 5.47:1 or more |
| Footer button label (white) | `theme/primary` | 4.75:1 or more |
| Dropdown rows (`theme/nav-text`) | `surface/nav-panel` | 16.1:1 or more (3 themes) |
| Footer headings and links (`gray/min`) | `gray/600` | 16.04:1 |
| Footer legal links, copyright (`gray/200`) | `gray/600` | 5.72:1 |
| Footer field error (`feedback/high-error`) | `gray/600` | 4.64:1 |

**WCAG 1.4.12** (readers can raise line height to 1.5): by calculation, the fixed-height nav items (48px) and dropdown rows (36px) still fit 14px text at 1.5, two-line nav labels included. Not tested in a browser.

### Not covered

- Left as they are, already exceptions: Blueconic, the Weather Bug, the vendor sign-in and pay buttons.
- A second round: other WordPress components with their own line heights, such as the Breaking News Banner, Latest Headlines, Related Articles and Newsletter Signup.

## The trial (temporary, since 2026-12-24)

**Don't re-export the Blocks components or log drift from these values until the review.** Karl published WordPress Elements with the trial on 2026-12-24, on purpose, so any file that accepts its update shows it.

**Figma, WordPress Elements › Homepage › Blocks.** The percents are set on the text layers of the 9 Blocks sets. On shared parts inside them (Eyebrow, Article Author, Article Timestamp, Zone 1 Slideshow, Form Field, Button Primary, breadcrumbs, dropdown rows) they're overrides, so the shared components and the homepage Zone cards didn't change. Also changed: the Blocks Footer's button is in Title Case (was uppercase), the dropdown rows' capitals are as typed (was a Figma setting; "Place an obituary" keeps the setting), and the hidden Type of Work text is 14px (was 15.2).

| Component | Height before (px) | Height in the trial (px) |
|---|---|---|
| Blocks Card | 331.5 | 330.5 |
| Blocks Article Row, Mobile | 162 | 161 |
| Blocks Article Row, Tablet and Desktop | 134 | 134 |
| Blocks Lead Article Card with image: Mobile, Tablet, Desktop | 499, 259, 289 | 501, 259, 291 |
| Blocks Lead Article Card with slideshow: Mobile, Tablet, Desktop | 581, 335, 375 | 583, 335, 369 |
| Blocks Footer: 340, 360, 768, 1024, 1280 | 1197, 1197, 1225, 957, 743 | 1174, 1174, 1202, 948, 731 |
| Top nav, tab nav, dropdown panel | 48; 48 and 88; 163 and 343 | The same |

**Claude design system.** One file, `scripts/claude-design-system/src/blocks-type-set-trial.css`, added to the bundle by one line in `build.py`. It covers Blocks Card, Article Row, Lead Article Card and Footer, and the draft BlocksDS variants of TopNav and TabNav. Other components don't change. Live since version `1798131284-1bbb`, which holds only the trial and the new date: `main` also has design system changes from earlier today that aren't in the live version yet, and the next full republish brings both.

**BestReviews lo-fi landing page.** `best_reviews_ui` `lofi/landing-page/Main.dc.html`, line heights only: headlines 1.15 from 25px, 1.2 at 16 to 24px, 1.25 at 15px and under; all other page text 1.33. Text sizes, the prototype controls, review tags, Karl's hi-fi menus, Masthead and Footer are as they were. All 15 artboards rendered without errors and are 0.2 to 1.2% shorter.

**BestReviews hi-fi landing page.** `hifi/landing-page/Main.dc.html`, the same ratios, line heights only. It also repeats the Blocks rules, so they hold with the canvas's older design system copy. The 10 page artboards rendered without errors, clipped buttons or sideways scroll; heights moved by 0.4% or less.

**Nav explorations.** Source `explorations/nav/nav-explorations.css` and its 3 copies: nav items (were 26px), stacked labels (1.2), panel rows (19px) and breadcrumbs (22px) are 1.33.

**Karl's canvases.** Dropdown Drawer hi-fi (version `1798133576-8cf4`, was `1798046541-a4ff`): the nav file, and the Blocks rules added to its design system copy. For You Tab MVP hi-fi v4 (`1798133577-5e10`, was `1797976868-0564`): the Blocks rules, written for its older names (Article Section Kicker). For You v3 is unchanged.

**Single Use Landing Pages (Figma).** Own text at 133% in the 7 local sets: NewsletterManagement, PaymentMethodUpdates, DigiSubActivation, PageMaintenance, PWReset, Authentication Modes and DigiSubActivation v3; screens are 3 to 32px shorter. Before, everything was Auto except: 24 / 33px (2 texts) and 16 / 24px (2) in PaymentMethodUpdates, and 12 / 18px (2) in each DigiSubActivation. Library updates were accepted on all pages. Not on the type set, because the parts come from elsewhere: the Reader Dashboard v2.0 panels (the newsletter list, the app download panel), the site Masthead and its Footer, and the vendor buttons.

**Email Opt-Out Page v2 (Figma, Email Options file).** Own text at 133% (125% for the 14px serif headlines) in Title-SubLevel, EmailOptions and EmailPreferenceItem; all were Auto. Library updates were accepted on this page only; every Blocks Footer has the trial. **Later on 2026-12-24** (Karl: "keep the older version as it is, only update version 2"): the email lists on all 64 v2 screens, and in v2's EmailOptions set, now use v2's own EmailPreferenceItem, Title-Bar Container, Title-SubLevel and info sets (`995:…`) instead of the 2026.04.28 page's (`403:…`), so edits to v2's sets reach every screen. Checked against the 2026.06.04 page: same titles, checkboxes and toggles on all 64. The 12 / 18px small print is 133% in the EmailOptions set; not confirmed on every screen (the last check of that could not finish). Not changed: the 2026.04.28 page, and the Reader Dashboard parts (Item Tile, First Row Section, 1stSec Left with the section headings, still Auto). Version history has a save from just before, "Before: Email Opt-Out Page v2 lists linked to v2 components".

**To undo:**
1. Figma: on the shared parts, reset the line-height override. On the Blocks' own text, set "Today" from the mapping table; bind the Card and Article Row headline to `Editorial/Titles/CardTertiaryCompact/LineHeight`, and the Lead excerpt to `Editorial/Body/ExcerptCompact/LineHeight`.
2. Claude design system: delete the trial file, its line in `build.py` and the trial line in the Overview; republish.
   After either Figma change, WordPress Elements needs publishing again and the files that use it need to accept the update.
3. BestReviews: in `best_reviews_ui`, revert the two trial commits ("Trial: Blocks type set line heights on the lo-fi landing page…" and "Trial: Blocks type set line heights on the hi-fi, the nav explorations…").
4. Karl's canvases: restore the versions named above, if nothing else has changed since; otherwise take out the trial rules.
5. Single-use pages and Email Opt-Out Page v2: 133% is the library's UI rule, so they follow question 1.

## Prompt for Kristen

Final, 2026-12-24 (updated the same day for the wider trial). Karl takes it to the BestReviews UI project, where it replaces `docs/prompts/2026-12-24-kristen-blocks-type-set.md` (same file). Once it's there, that file is the current copy and this section can go.

> # Kristen: review the Blocks type set with Karl (written December 24, 2026)
>
> **Status:** To do
>
> Karl would like to go through the proposed Blocks type set with you the week you're back (about December 31). It's one consistent set of text styles for the Blocks components and UI text. While you were away he had it put on everything that uses the Blocks, both of your landing page canvases' files included, so you can judge it in place. It's a trial: nothing is final, and the designs will change again after the two of you decide.
>
> ## Where everything is
>
> - **The proposal, the questions and the trial notes:** [`tokens/typography/blocks-type-set.md`](https://github.com/dfmedia/mng_web_ds/blob/main/tokens/typography/blocks-type-set.md) in `dfmedia/mng_web_ds`. It's the only copy; Claude can attach that repo and open it for you.
> - **In Figma:** [WordPress Elements › Homepage › Blocks](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=3663-31072), and the [Single Use Landing Pages](https://www.figma.com/design/5slzjnFAnyGRi0UXS8xbIW/) working pages.
> - **In the Claude design system:** [Blocks Card, Blocks Article Row, Blocks Lead Article Card, Blocks Footer](https://claude.ai/artifact/RKJ37zyXP7Wcvm1SDU7nzz).
> - **On Karl's canvases:** [BestReviews Dropdown Drawer, hi-fi](https://claude.ai/artifact/5G3rUmVgj2Dntb5nn9VqMb) and [For You Tab MVP, hi-fi v4](https://claude.ai/artifact/8C2rMAtGVyfqhtByzStWrr).
> - **On your landing page, lo-fi and hi-fi:** in this repo only, until step 1.
>
> ## What changed on your pages
>
> Line heights only. No text sizes, spacing, copy or layout.
>
> - **Headlines:** 1.15 from 25px up, 1.2 from 16 to 24px, 1.25 at 15px and under.
> - **All other page text, and the new Top Nav and breadcrumbs:** 1.33.
> - **Where you'll notice it most, on the hi-fi:** the 12px kickers get more room (12.5px lines are now 16px), the sub-section H1 goes from 1.1 to 1.15, and summaries that were 1.55 or 1.6 get tighter.
>
> ## Steps
>
> 1. **Put the trial on both canvases, if you're happy to.** Only you can publish them. For each, Claude compares the canvas with this repo first. If you've edited a canvas since, keep your edits and add the trial on top.
>    - **Lo-fi** (`lofi/landing-page/`): `Main.dc.html` and `explorations/nav/nav-explorations.css`. On 12/24 the canvas (version `1798040653-fe6b`) matched the repo apart from the trial.
>    - **Hi-fi** (`hifi/landing-page/`): the same two files. Karl's session couldn't open this canvas, so the comparison matters more here.
>    - Note each canvas's version number before you publish: it's your "before", and what to go back to.
> 2. **Look at both at 1280 and 360**, the landing page and a sub-section: headlines, summaries, kickers, the disclosure line and the nav. Note anything that feels too tight or too loose.
> 3. **Go through the questions with Karl.** They're under "Open questions" in the file, each with a recommendation. These need you most:
>    - Is **1.33** the right line height for UI text, and for the summaries?
>    - Are **1.15, 1.2 and 1.25** right for headlines?
>    - Is the kicker **10 or 12px**? Your hi-fi uses 12, the Blocks use 10.
>    - Does the status badge keep production's **22.65px** line height?
>
> ## When you've decided
>
> Claude records each answer under "Decided" in `blocks-type-set.md`, with your names and the date, and ticks `Kristen-Review-List.md` item 13 (both in `mng_web_ds`). Then it marks this prompt Done. A MNGWebDesignSystem session updates the type set and the design system, or takes the trial out; your two canvases are then updated to match.
