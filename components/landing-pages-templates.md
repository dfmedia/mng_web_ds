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
3. **Card**, one per step: heading, fields or choices, one main action, other actions. Bordered on Desktop only.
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

## Decisions for Karl

1. One template for all eight screen sets: the four parts, in this order (recommended).
2. The spacing values above.
3. Swap the heading sizes: page title Bold 24, card heading Bold 20.
4. One main action per card is a Button Primary. Today most cards use Button Secondary for it (Search, Continue, Send Email, Connect Accounts) and Button Primary only for Log In and Get Started.
5. Where the template lives: a documented pattern each page is built from (no new component), or a new main-library component like `Page Body Templates` with a slot per part (proposal page first).

Once decided: rebuild each screen set on the template (one page at a time), then the local sets can be retired or moved to the main library (inventory §6).
