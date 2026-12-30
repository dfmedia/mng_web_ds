# Single-Use Landing Pages: one template (proposal)

> **Proposal, 2026-12-23** (Claude, for Karl). Drawn in Single Use Landing Pages, page "Templates | 2026.12.23 (Claude)" (`2902:346134`, frame `2902:346135`). Rules: `components/landing-pages-project-rules.md`.

## What the pages have in common

Every single-use screen sits in the main library's `Page Body Templates` (Masthead, page body, footer) in a **626px (Desktop) / 340px (Fold) content column**. Each page is one local "screen" component set, stacked from the same parts and switched on and off per screen:

| Screen set | Where | 1 Message | 2 Page title | Intro | Account block | 3 Card heading | Form or choices | Main action | Other links | Help (Customer Service) | 4 Bottom |
|---|---|---|---|---|---|---|---|---|---|---|---|
| DigiSubActivation (×2 copies) | Activate Subscription v3, COMPONENTS v2 | yes | yes | yes | yes | yes | yes | yes | yes | yes | yes |
| PaymentMethodUpdates | Update CreditCard v2 | yes | yes | – | yes | yes | yes | yes | yes | yes | – |
| NewsletterManagement | Newsletter Opt-In/Out v2 | yes (header alert) | yes | – | yes | yes | yes | – | yes | – | yes |
| EmailOptions | Email Opt-Out Page v2 (Email Options file) | – | yes | – | yes | yes | yes | yes | – | – | yes |
| PWReset | Maintenance Pages v2 | – | yes | – | – | yes | yes | yes | yes | – | – |
| PageMaintenance | Maintenance Pages v2 | – | yes | yes | – | yes | – | – | yes | yes | – |
| Authentication Modes | Maintenance Pages v2 | – | yes | – | – | yes | – | – | yes | – | – |

They differ only in spacing, card borders and heading sizes, so **one template covers all of them**.

## The template

The parts, in this order; each is optional except the page header.

1. **Message**: a Message box, Placement Page, filling the column. Shown only when there's something to say (status, error, confirmation). Customer Service details go in its Details (Message box details / Customer Service).
2. **Page header**: page title, an optional intro line, an optional account block (user picture, name, email or account number, then the Button Linkstyle "Manage A Different Account").
3. **Card**, one per step: heading, fields or choices, one main action, other actions. Bordered at every size (Karl, 2026-12-28; was Desktop only, carried over from the old Fold screens).
4. **Bottom**: "Or log in to an existing account", legal or help line, return links.

## Spacing and type: today vs proposed

| | Fold today | Desktop today | Fold proposed | Desktop proposed |
|---|---|---|---|---|
| Content column | 340 (Email Opt-Out 344) | 626 | 340 | 626 |
| Side margin, header | 16 | 32 or 40 | 16 (`spacing/200`) | 40 (`spacing/500`); messages and cards span the full 626 |
| Side margin, body | 8 | 0, the card pads 32 or 40 | 16 (`spacing/200`) | the card spans the column and pads 40 (`spacing/500`), so its content lines up with the header |
| Card | none | 1px `color/gray/500`, 5px corners | none | 1px `color/gray/500`, 4px corners (`radius/sm`) |
| Space between parts | none (each part pads 24 above and below) | none (40 / 32 pads) | 24 (`spacing/300`) | 40 (`spacing/500`) |
| Space inside a part | 8 | 8 to 40 | 16 (`spacing/200`) | 24 (`spacing/300`) |
| Above and below the column | 0 or 104 | 0 or 104 | 24 (`spacing/300`) | 40 (`spacing/500`) |
| Page title | Noto Sans Bold 20 (some 24) | Noto Sans Bold 20 | Bold 24 (`font/size/24`) | Bold 24 (`font/size/24`) |
| Card heading | Noto Sans Bold 24 (some 20) | Noto Sans Bold 24 | Bold 20 (`font/size/20`) | Bold 20 (`font/size/20`) |

Findings: the page title is smaller than the card headings today (20 vs 24), so the hierarchy is upside down. On Fold the content sits 8px from the screen edge while the header sits at 16px. The card corners are 5px, off the 4 / 8 grid.

## Decided

- **Pay buttons: colored** (Karl, 2026-12-29): Apple Pay Black, Google Pay Dark, PayPal Blue, Type = Pay, Button Pay Vendor at 40px, Apple Pay first, filling the card.

- **Fold card style from the old Newsletter card** (Karl, 2026-12-28, pointing at COMPONENTS v2 `2852:32498`, NewsletterManagement Fold "Body Container: Unknown User", which was in the design before the rebuild): the Fold card sits **8px from the screen edge** (324 wide; the page's sides `spacing/100`, while the header and the bottom keep the title and links at 16 with their own 8px), **24px top and bottom inside, 16px sides** (`spacing/300`, `spacing/200`) and **8px from the card heading to its content** (`spacing/100`). The message box fills the same 324. The card heading stays Bold 20 (Karl kept the 12/23 sizes: page title 24, card heading 20).

- **Card outline on Fold too** (Karl, 2026-12-28, reviewing Newsletter 2: the log-in button "should be inside of the body box with the outline"). Single-Use Page / Card Size=Mobile: 1px `color/gray/500` outline, `radius/utility` corners, `color/gray/max` fill, 16px padding (`spacing/200`), so its content is 274 wide at 340. The "Desktop only" outline came from the old Fold screens, not from a decision of its own.

- **Masthead** (Karl, 2026-12-24): single-use pages use a one-row masthead, the Masthead's **Page = Basic** (2026-12-28) (All Sections, logo, account menu, Search; 64px; no Top Nav, Trending bar, Weather Bug or ads), in both the default and scrolled views. Template header icons scale proportionally only (never `resize` an icon).

- **Buttons** (Karl, 2026-12-24; Button Review page, 7 of 7 decided). Every button fills the row (Width = Fill) and is centered; Mobile versions on Fold / Compact.
  - **A form's submit button starts as Button Tertiary and becomes Button Primary once the form is filled in; never disabled** (pressing it early shows the field errors; social log-in and wallet buttons work without the form): Search, Continue, Send Email, Submit Changes (no icon).
  - **Button Primary** where it's the one action and there's no form: Get Started, Log In.
  - **Button Secondary**: Connect Accounts (in the design system's Message box, Low, title only).

- **Line heights** (Karl, 2026-12-24): 133% on every text, as the design system's UI text; line heights follow web typesetting, not the 4 / 8 grid.
- **Column padding** (Karl, 2026-12-24): Mobile 40 above, 104 below (`spacing/1300`); Desktop 40 / 40. (Karl, 2026-12-23)

1. **One template** for all eight screen sets: yes.
2. **Spacing:** design system components and tokens as much as possible, then look at the differences.
3. **Type:** design system values wherever they exist, then look at what remains.
4. **Main-action buttons** depend on the action: reviewed one at a time (page "Button Review | 2026.12.23 (Claude)" at the top of Single Use Landing Pages).
5. **The template moves to the main library** (Karl, 2026-12-30; not to WordPress Elements). Built as local components in Single Use Landing Pages until then. A **Side column** layout (Desktop: 626 + 48 + 400) is proposed beside the set (`2957:24564`).

## Built (2026-12-23): page "Single-Use Page Components | 2026.12.23" (`2902:346760`)

| Component set | Id | Properties |
|---|---|---|
| Single-Use Page | `2902:347032` | Size (Mobile 340, Desktop 626); Show message; Show bottom; Cards (slot); nested Message, Header and Bottom exposed |
| Single-Use Page / Header | `2902:346817` | Size; Title; Intro, Show intro; Account (slot), Show account |
| Single-Use Page / Card | `2902:346769` | Size; Heading, Show heading; Content (slot) |
| Single-Use Page / Bottom | `2902:346843` | Size; Content (slot) |

Every value is bound to a design system variable: padding and gaps `spacing/100`, `/200`, `/300`, `/500`; card corners `radius/utility` (5px, as today: the design system already has it, so the 4px proposal is dropped); colors `color/gray/min` (text), `/200` (legal line), `/500` (card border), `/max` (fill); type `font/family/noto-sans`, `font/style/bold` / `regular`, `font/size/14`, `/16`, `/20`, `/24`. Card heading Bold 20, line height 133% (as the Modal and InLine Panel titles). Contrast on `color/gray/max`: text 18.42:1, legal line 6.57:1. Slots are made with `createSlot()` (as `Page Body Templates`).

## Still open after using the design system values

- **Page title:** no design system component has a page-level title. The template uses Bold 24, line height 133% (`font/size/24` exists, unused for titles); the pages use Bold 20 today.
- **Line heights:** no line-height tokens; raw 32 / 28 / 24 / 20 (the Modal title also uses a raw 28).
- **Changes the tokens don't decide:** Fold content 8 → 16px from the screen edge (as the headers already are); 24 / 40px above and below the column (today 0 or 104); Email Opt-Out's Fold column is 344 (template 340).
- **Main-action buttons:** 7 to review: Search, Continue, Connect Accounts, Send Email, Submit Changes (the payment form shows both a Secondary and a Primary "Submit Changes"), Get Started, Log In.

## Decisions for Karl (the first proposal, answered above)

1. One template for all eight screen sets: the four parts, in this order (recommended).
2. The spacing values above.
3. Swap the heading sizes: page title Bold 24, card heading Bold 20.
4. One main action per card is a Button Primary. Today most cards use Button Secondary for it (Search, Continue, Send Email, Connect Accounts) and Button Primary only for Log In and Get Started.
5. Where the template lives: a documented pattern each page is built from (no new component), or a new main-library component like `Page Body Templates` with a slot per part (proposal page first).

Once decided: rebuild each screen set on the template (one page at a time), then the local sets can be retired or moved to the main library (inventory §6).
