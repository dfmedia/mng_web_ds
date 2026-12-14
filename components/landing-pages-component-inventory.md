# Single-Use Landing Pages: page and component inventory

> **Started 2026-12-14** (Karl). Pages and components in the two work files, where each component comes from, and what still needs a decision. Rules: `components/landing-pages-project-rules.md`.
> Counts are **outermost instances** (nested instances inside another instance aren't counted), scanned 2026-12-14. For nested Reader Dashboard atoms, see `Reader-Dashboard-Library-Impact-Map.md`, Round 3.

## 1. Pages

### Single Use Landing Pages (`5slzjnFAnyGRi0UXS8xbIW`)

| # | Page | Page id | What's on it | Scope (Karl) |
|---|---|---|---|---|
| S1 | Overview | `0:1` | The brief (use the Email Opt-out page as the template for update CC, activate subscription, newsletter opt in/out, maintenance) and "Email OptOut Flow and Components", with the local `EmailOptions` set (`1:34244`) | ? |
| S2 | COMPONENTS \| 2026.09.28 | `2727:30273` | 6 local sets: `NewsletterManagement`, `PaymentMethodUpdates`, `DigiSubActivation`, `PageMaintenance`, `PWReset`, `Authentication Modes`. Note on the page: "These designs use components from the Reader Dashboard" | ? |
| S3 | Newsletter Opt-In/Out \| 2026.06.10 | `1:83985` | Newsletter opt-in/out pages (8 `Page Body Templates`), plus a screenshot dated 2026-12-10 | ? |
| S4 | Update CreditCard \| 2026.06.08 | `1:83986` | Update Payment flow (19 `Page Body Templates`, 5 `ReaderDash Tempates`, 4 old `ModalsCenter`) | ? |
| S5 | Maintainence Pages \| 2026.06.09 | `1:83988` | 6 maintenance page frames (18 `Page Body Templates`) | ? |
| S6 | Activate Subscription v2 \| 2026.08.18 | `2142:20296` | "Old Flow", local `DigiSubActivation` set (`2153:38686`, "Print Subs CTA to Activate Digital Access"), and "Component Comparison — Desktop vs Compact by Flow Step" (3 flows: email link, paywall, logged-in reader without a subscription) | ? |
| — | -------- OLD STUFF BELOW HERE -------- | `2259:114221` | Divider | out (divider) |
| S7 | Activate Subscription \| 2026.08.12 | `1:83987` | Earlier version of S6 | ? (proposed out: replaced by v2) |

### Email Options for Non-Registered Users (`CvIMbKFlZ68vEGaBRzQ3g6`)

Not open in Figma on 2026-12-14. These pages are from the earlier repo scan (Impact Map, Round 3) and get checked again once the file is open.

| # | Page | What's on it (earlier scan) | Scope (Karl) |
|---|---|---|---|
| E1 | Email Opt-Out Page \| 2026.06.04 | Opt-out page; nav + Notifications tiles; 20 old `InLineMessage` (mostly ModalError, Header) | ? |
| E2 | Updated Enhanced Unsubscribe Page \| 2026.04.28 | Same footprint as E1; `OptOutUnsub` / `OptOutReSub` bars | ? |
| E3 | Updated Enhanced Unsubscribe Page \| 2026.03.23 | Markets / Regions block (`MarketsListsItems` ×341), newsletter lists | ? |
| E4 | Updated Enhanced Unsubscribe Page \| 2026.03.04 | Heaviest Reader Dashboard use anywhere (newsletter sublists, toggles); `StandAloneEmailPrefs` messages | ? |
| E5 | Enhanced Unsubscribe Page \| 2026.02.23 | Newsletter sublist family | ? |
| E6 | Generic Unsubscribe Page \| 2026.02.21 | Small; newsletter sublist family | ? |
| E7 | Industry Research | No instances | ? |

## 2. Components found (Single Use Landing Pages)

Source library is matched by component key against each library on 2026-12-14.

### MNG Web Design System (main library)

| Component | Library page | Uses | Note |
|---|---|---|---|
| Button Linkstyle | Buttons | 67 | current |
| Button Primary | Buttons | 17 | current |
| Button Secondary | Buttons | 20 | current |
| Hyperlink | Buttons | 6 | current |
| Apple Pay | Buttons | 2 | current |
| Icons | Icons | 18 | current |
| Form Field | Form Fields | 10 | current |
| Form Field Assembly / Name pair, Zip + Street #, Zip + Phone, CC details, Password, Verification Code | Form Fields | 14 | current |
| UserPic | User Avatars and Status | 8 | current |
| **Form Field OLD** | Form Fields | 40 | **deprecated** → Form Field (S1 ×4, S6 ×36) |
| **ModalsCenter (OLD, don't use)** | Modal Panels | 4 | **deprecated** → Modal (S4) |
| **InLineMessage** | In-Line Content Containers | 15 | **being retired** → Message box / InLine Panel / Status Notice (S1 ×9, S2 ×2, S6 ×4) |
| Page Body Templates | Breakpoints and Page Templates \| 2026.05.19 | 157 | page wrapper used by S3–S7; check it's current |
| ReaderDash Tempates | Breakpoints and Page Templates \| 2026.05.19 | 6 | page wrapper (S1, S4); name typo |

### WordPress Elements

| Component | Uses | Note |
|---|---|---|
| Masthead | 53 | S1 |
| Footer | 1 | S1 |
| Blocks Footer (instances show as `Footer_w_signup`) | 52 | S1 |

### Reader Dashboard v2.0

| Component | Uses | Build or refine in Reader Dashboard, or bring into the main library? |
|---|---|---|
| Item Tile | 4 | ? |
| Content Container | 3 | ? |
| 2ndSection Content | 2 | ? |
| NavMenu | 1 | ? |
| Nested atoms (`NavItem`, `IndicatorLeft` / `Right`, `NewsletterSublist`, `MobAp1`, `CCupdateError`, `AcctSharingALL`, `PaymentPlan`, Notifications tiles) | ~1,094 nested | see Impact Map, Round 3 |

### Local to Single Use Landing Pages

| Component | Id | Uses | Likely outcome |
|---|---|---|---|
| EmailOptions | `1:34244` (S1) | 52 | ? overlaps with the Email Options file |
| Item Tile (local copy) | on S1 | 12 | duplicate of the Reader Dashboard Item Tile → swap |
| DigiSubActivation | `2727:31275` (S2) and `2153:38686` (S6) | 32 | **two copies**; pick one |
| NewsletterManagement | `2727:31210` (S2) | — | ? |
| PaymentMethodUpdates | `2727:31662` (S2) | — | ? |
| PageMaintenance | `2727:31946` (S2) | — | ? |
| PWReset | `2727:31982` (S2) | — | ? |
| Authentication Modes | `2727:32038` (S2) | — | ? |

## 3. From outside the libraries

Components not found in the main library, WordPress Elements or Reader Dashboard v2.0:

| Component | Uses | Where | Likely replacement (to confirm) |
|---|---|---|---|
| Button Pay | 16 | S2 ×10, S6 ×6 | `Button Pay Vendor` (main library, `7589:29129`) |
| Visa, Mastercard, Amex, Discover | 2 each | S2 | the payment badges (62.48 × 40, `CLAUDE.md`, payment marks) |

## 4. To create

Nothing yet. Each entry: what it does, where it's used, nearest existing component, and why that component doesn't fit.

## 5. Email Options for Non-Registered Users

To be scanned once the file is open in Figma with Desktop Bridge running.
