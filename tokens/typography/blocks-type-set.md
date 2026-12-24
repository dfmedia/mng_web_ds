# Blocks type set

> **Started 2026-12-24** (Karl). **The one home of this work** (Karl, 2026-12-24: "all of this work needs to exist in one place"). The brief, decisions, open questions, the proposal and where the type set is applied all live in this file. The other projects link here and don't keep copies.

## Who works on it, and where

- **Work is done in the MNGWebDesignSystem Claude project**, in this repo and the main library (Figma `jFHYqhZbJjvWQmDI4myCsd`), following `CLAUDE.md`. Only those sessions change the type set: tokens, Figma variables and styles, and this file.
- **The other projects apply it and link here.** The **Single Use Landing Pages** project (single-use pages and templates; `components/landing-pages-*.md`) and **BestReviews UI** (`dfmedia/best_reviews_ui`: landing page lo-fi and hi-fi) use what's decided here. If they find a gap or have a question, they add it under "Open questions" below and leave the change to a WebDS session.
- **Kristen** answers type questions here. She's asked through a prompt in `best_reviews_ui` `docs/prompts/` (the way she gets prompts), which links to this file. Her answers are recorded below, under "Decided", with the date.
- Status lines go in `MNG-Web-Design-System-Status.md` as usual, and type decisions in `tokens/typography/typography-decision-log.md`.

## Status

**2026-12-24:** brief written; UI line height set to 1.33 to start; no Blocks type set exists yet. **Next:** a WebDS session does step 1 of the brief and shows Karl the proposal.

## Decided

- **Line heights follow web typesetting practice, not the 4 / 8 grid** (Karl, 2026-12-24). A line height is a ratio of the font size (CSS `line-height: 1.33`; 133% in Figma), never px rounded to a multiple of 4 or 8. The grid is for spacing, padding, gaps, boxes and icon sizes only. Rule in `CLAUDE.md` (Design vs. production); replaces "line heights are multiples of 4" in BestReviews' 12/18 grid pass.
- **UI text: 1.33 to start** (Karl, 2026-12-24: "start at 1.33 for now"; Kristen decides, below). Token `font/line-height/133` = 1.33 (`--mng-font-line-height-133`). In Figma, every non-editorial component in the main library is set to 133%. Figma binds line-height variables only as px, so the percent is set on each text layer and the variable (no scopes) feeds the token build. Details: `tokens/typography/typography-tokens.md`, Line height.
- **Editorial styles keep their production line heights** (18.88, 29, 33 and so on) until this type set replaces them.
- Earlier the same day the line heights were px tokens (`font/line-height/16`–`48`, 1.33 rounded up to multiples of 4; pull requests #31, #33). They were replaced by the ratio (#34).

## Open questions

- **Kristen: what line height should UI text use?** (Karl started it at 1.33.) Asked in `best_reviews_ui` `docs/prompts/2026-12-24-kristen-blocks-type-set.md`; also `Kristen-Review-List.md` item 13.

## Applied in

| Where | What | State |
|---|---|---|
| Main library, non-editorial components | UI line height 133% | Done 2026-12-24; Karl to publish |
| Single Use Landing Pages, Single-Use Page parts | UI line height 133% | Done 2026-12-24 |
| Main library and WordPress Elements, Blocks components | The type set | Not started (brief, step 6) |
| BestReviews hi-fi and lo-fi landing pages | The type set and the line-height rule | Not started: a prompt for Kristen once the set is decided (brief, step 6) |
| Claude design system | Tokens, Overview "Type set", components | Line-height rule in the Overview source (Type); the rest after the set is decided |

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

None yet (brief, step 5).
