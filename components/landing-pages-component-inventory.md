# Single-Use Landing Pages: page and component inventory

> **Started 2026-12-14** (Karl). Pages and components in the two work files, where each component comes from, and what still needs a decision. Rules: `components/landing-pages-project-rules.md`.
> Counts are **outermost instances** (nested instances inside another instance aren't counted), scanned 2026-12-14. For nested Reader Dashboard atoms, see `Reader-Dashboard-Library-Impact-Map.md`, Round 3.

## 0. Working pages (made 2026-12-14)

New copies at the top of Single Use Landing Pages, above the divider `----------`. The originals below it are unchanged.

| Page | Page id | Made from |
|---|---|---|
| Overview v2 \| 2026.12.14 | (first page) | New: the brief, links to each working page, and a link to the opt-out page in the Email Options file (owned there; Karl, 2026-12-14) |
| COMPONENTS v2 \| 2026.12.14 | `2852:32470` | COMPONENTS \| 2026.09.28 |
| Newsletter Opt-In/Out v2 \| 2026.12.14 | `2852:33178` | Newsletter Opt-In/Out \| 2026.06.10 |
| Update CreditCard v2 \| 2026.12.14 | `2852:33245` | Update CreditCard \| 2026.06.08 |
| Maintenance Pages v2 \| 2026.12.14 | `2852:28724` | Maintainence Pages \| 2026.06.09 (name typo fixed) |
| Activate Subscription v3 \| 2026.12.14 | `2852:38229` | Activate Subscription v2 \| 2026.08.18; pieces from Activate Subscription \| 2026.08.12 to be brought in |

Copying a page also copies the local component sets on it. The working pages use the copies: `DigiSubActivation` `2852:38661` (Activate Subscription v3) and the six sets on COMPONENTS v2. The originals' sets stay with the old pages.

## 1. Pages

### Single Use Landing Pages (`5slzjnFAnyGRi0UXS8xbIW`)

| # | Page | Page id | What's on it | Scope (Karl) |
|---|---|---|---|---|
| S1 | Overview | `0:1` | The brief (use the Email Opt-out page as the template for update CC, activate subscription, newsletter opt in/out, maintenance) and "Email OptOut Flow and Components", with the local `EmailOptions` set (`1:34244`) | in (Karl, 2026-12-14) |
| S2 | COMPONENTS \| 2026.09.28 | `2727:30273` | 6 local sets: `NewsletterManagement`, `PaymentMethodUpdates`, `DigiSubActivation`, `PageMaintenance`, `PWReset`, `Authentication Modes`. Note on the page: "These designs use components from the Reader Dashboard" | in |
| S3 | Newsletter Opt-In/Out \| 2026.06.10 | `1:83985` | Newsletter opt-in/out pages (8 `Page Body Templates`), plus a screenshot dated 2026-12-10 | in |
| S4 | Update CreditCard \| 2026.06.08 | `1:83986` | Update Payment flow (19 `Page Body Templates`, 5 `ReaderDash Tempates`, 4 old `ModalsCenter`) | in |
| S5 | Maintainence Pages \| 2026.06.09 | `1:83988` | 6 maintenance page frames (18 `Page Body Templates`) | in |
| S6 | Activate Subscription v2 \| 2026.08.18 | `2142:20296` | "Old Flow", local `DigiSubActivation` set (`2153:38686`, "Print Subs CTA to Activate Digital Access"), and "Component Comparison — Desktop vs Compact by Flow Step" (3 flows: email link, paywall, logged-in reader without a subscription) | in: refined into v3 |
| — | -------- OLD STUFF BELOW HERE -------- | `2259:114221` | Divider | out (divider) |
| S7 | Activate Subscription \| 2026.08.12 | `1:83987` | Earlier version of S6 | in: a source for v3 (Karl, 2026-12-14) |

### Email Options for Non-Registered Users (`CvIMbKFlZ68vEGaBRzQ3g6`)

Scanned 2026-12-14. **The pages are successive versions of one page, the Email Opt-out Page**, newest first. Each carries the same flow set ("Email Opt-out Page: User Flows for various scenarios"), at Desktop 1280 × 960 and Mobile 360 × 800.

| # | Page | Page id | What's on it | Scope (Karl) |
|---|---|---|---|---|
| E1 | Email Opt-Out Page \| 2026.06.04 | `829:28546` | **Newest** ("Updated: 2026.05.21"). Adds a "FUTURE FLOW" (unsubscribe link → toggle, with a suggestion to pause emails instead). Flows: unsubscribe from one list; manage more preferences (check boxes in a modal); unsubscribe from everything; manage a different email (enter email → code → preferences); unknown visitor; logged-in reader sees "Manage Your Preferences" | **in** (Karl, 2026-12-14) |
| E2 | Updated Enhanced Unsubscribe Page \| 2026.04.28 | `403:25950` | Same flows as E1 without the future flow ("Updated: 2026.03.23"), plus "MVP for Email Opt-out Page" | out |
| E3 | Updated Enhanced Unsubscribe Page \| 2026.03.23 | `315:22474` | Earlier version: toggles instead of check boxes, "Save Changes" step, Markets / Regions lists | out |
| E4 | Updated Enhanced Unsubscribe Page \| 2026.03.04 | `223:5465` | Earlier version: toggles, 55 old `InLineMessage` | out |
| E5 | Enhanced Unsubscribe Page \| 2026.02.23 | `0:1` | First "enhanced" version: in-line on its own landing page, "Take a Break for [timeframe]", "Update Preferences". Drawn at 5 sizes (1280, 1024 × 768, 768 × 1024, 360, Fold 340) | out; its pause idea can go into the E1 copy |
| E6 | Generic Unsubscribe Page \| 2026.02.21 | `176:5027` | One small frame (14 instances) | out |
| E7 | Industry Research | `89:7631` | Screenshots and arrows from other sites; no components | out |

**Also note:** Single Use Landing Pages S1 ("Email OptOut Flow and Components", `1:83983`, 18,270px wide) is the same layout as E1's flow frame (`829:28547`, 18,270px wide), with its own copy of `EmailOptions`. One of them is a copy of the other (drift D-6).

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
| DigiSubActivation | `2727:31275` (S2) and `2153:38686` (S6) | 32 | **two copies**; pick one. **2026-12-29 (Karl):** the working copies are deleted, `2852:38661` (Activate Subscription v3, with the comparison block that was its only use) and `2852:32732` (COMPONENTS v2, no instances); replaced by the Activate Subscription parts below. The old pages' copies stay. |
| NewsletterManagement | `2727:31210` (S2) | — | ? |
| PaymentMethodUpdates | `2727:31662` (S2) | — | ? |
| PageMaintenance | `2727:31946` (S2) | — | ? |
| PWReset | `2727:31982` (S2) | — | ? |
| Authentication Modes | `2727:32038` (S2) | — | ? |

### Activate Subscription parts (Single-Use Page Components page, 2026-12-29)

Built from the flow screens, design system components inside wherever one exists (Karl: design system first, this file's Single-Use Page components second). Used by the Activate Subscription flow (`2931:56429`).

| Component | Node | Variants | Inside |
|---|---|---|---|
| Activate Subscription / Account Panel | `2941:54025` | Size = Mobile, Desktop × Shows = Subscription Details, Digital Login, Both; Show change links | Eyebrow (Band), UserPic, Button Linkstyle |
| Activate Subscription / Create Login | `2941:54523` | Size | Social Login Buttons (Full width; was three loose Button Social-Login, labels now the system's "Continue with…"), Form Field, Form Field Assembly / Password, Button Tertiary |
| Activate Subscription / Verify Email | `2941:54644` | Size | Form Field Assembly / Verification Code, Button Linkstyle |
| Activate Subscription / Find Subscription | `2941:54729` | Size × Form = Basic, Open | Form Field (Last Name, Print Account Number), Form Field Assembly / House Number + Zip, Button Linkstyle, Button Tertiary (Search; Mobile was Button Secondary) |
| Activate Subscription / App Onboarding | `2941:54835` | Size | Item Tile |

Each goes in the Single-Use Page template's slots (Header › Account, Card › Content). The introduction (text + Button Primary) and the confirm step (Message box) use design system components directly.

## 3. From outside the libraries

Components not found in the main library, WordPress Elements or Reader Dashboard v2.0:

| Component | Uses | Where | Likely replacement (to confirm) |
|---|---|---|---|
| Button Pay | 16 | S2 ×10, S6 ×6 | `Button Pay Vendor` (main library, `7589:29129`) |
| Visa, Mastercard, Amex, Discover | 2 each | S2 | the payment badges (62.48 × 40, `CLAUDE.md`, payment marks) |
| MarketsList/Mobile/Newspapers | 1 | E3 | Karl: it's a Reader Dashboard component (its key doesn't match the current library, so the instance may point to an older published version). E3 is out of scope. |

## 4. To create

Each entry: what it does, where it's used, nearest existing component, and why that component doesn't fit.

- ~~**Customer Service contact details**~~ **Built 2026-12-14** (Karl: part of inline messaging): main library, In-Line Content Containers page, **Message box details / Customer Service** (`7926:47042`), in the Message box Variant Grid after the placeholder, with an example (`7926:47050`). Text properties Intro (with Show intro), Phone, Hours heading and Hours. The market's details are placeholders in [brackets], because the call-center details depend on the market (Karl). The phone is a link in `color/theme/primary-dark`. Contrast on `gray/600`: text 16.04:1; link 4.77:1 or more in all 20 themes (lowest Orlando Sentinel). It's the Message box's suggested Details component, and the Message box's Details now fills the text column in all 42 variants. Gherkin: new rule "Customer Service details are the market's own". Used by: the PrintSubError2 messages; next, `PaymentMethodUpdates`' error state.

## 5. Components found (Email Options for Non-Registered Users)

Scanned 2026-12-14, outermost instances. No missing main components anywhere in the file.

| Component | Source | E1 | E2 | E3 | E4 | E5 | E6 | Note |
|---|---|---|---|---|---|---|---|---|
| Icons | main library | 204 | 204 | 218 | — | — | 1 | |
| Button Primary | main library | 8 | 8 | 8 | 1 | 12 | — | |
| Button Linkstyle | main library | 14 | 16 | 12 | 3 | 16 | — | |
| Hyperlink | main library | 2 | — | — | — | — | — | |
| Button Close (instances show as `Button PanelClose`) | main library | — | — | 2 | — | — | — | |
| Toggle Switch | main library | 7 | 7 | 3 | 7 | 79 | — | |
| CheckBox | main library | 3 | 3 | — | — | — | — | |
| **Form Field OLD** | main library | 4 | 4 | 4 | — | — | 1 | **deprecated** → Form Field |
| **ModalsCenter (OLD, don't use)** | main library | 18 | 2 | — | 8 | — | — | **deprecated** → Modal |
| **InLineMessage** | main library | 1 | 11 | 4 | 55 | — | — | **being retired**; all linked, none detached |
| ReaderDash Tempates | main library | 1 | 1 | 1 | 1 | — | — | page wrapper |
| Masthead | WordPress Elements | 65 | 67 | 51 | 55 | 20 | 1 | |
| Blocks Footer | WordPress Elements | 64 | 66 | 50 | 54 | 1 | 1 | |
| Footer | WordPress Elements | 1 | 1 | 1 | 1 | 20 | — | |
| SectionMenu | WordPress Elements | — | — | — | — | 3 | 3 | |
| AccountMenu | WordPress Elements | — | — | — | — | 3 | 3 | |
| NavMenu | Reader Dashboard v2.0 | 1 | 1 | 1 | 1 | — | — | |
| Content Container | Reader Dashboard v2.0 | 1 | 1 | 1 | 1 | — | — | |
| NewsletterSublist | Reader Dashboard v2.0 | — | — | 38 | 7 | 79 | 4 | |
| SubListItmes (Gifted and Saved) | Reader Dashboard v2.0 | — | — | 39 | — | — | — | name typo |
| Regions List | Reader Dashboard v2.0 | — | — | 2 | — | — | — | |
| MarketsList/Mobile/Newspapers | **outside the libraries** | — | — | 1 | — | — | — | §3 |

### Local to Email Options for Non-Registered Users

Copied page to page: **each version of the page has its own copy** of the same sets (drift D-5).

| Component | E1 | E2 | E3 | Likely outcome |
|---|---|---|---|---|
| EmailOptions (the page-state set) | `829:30745` (64) | `403:28203` (66) | `341:43241` (50) | ? keep one; the S1 copy in Single Use Landing Pages is a fourth |
| Title-Bar Container | `829:29422` (24) | `403:26898` (24) | `337:50978` (24) | ? likely the Reader Dashboard title bar |
| Title-SubLevel | `829:29387` (3) | `403:26863` (3) | `337:50943` (3) | ? |
| info | `829:29456` (3) | `403:26929` (3) | `337:51009` (3) | ? likely Toggletip or InLine Panel |
| EmailPreferenceItem | `829:29486` | `403:26959` | `337:51039` | ? likely a CheckBox / Toggle Switch row |
| Item Tile (local copy) | uses another page's copy (14) | `403:26670` (14) | `331:43418` (10) | duplicate of the Reader Dashboard Item Tile → swap |
| First Row Section, 1stSec Left / Right, LeftSubTitle, 2ndSection Content (local copies) | — | (3) | `331:43431`… | duplicates of Reader Dashboard atoms → swap |

## 6. Moving local components to the main library (Karl, 2026-12-14)

No component stays defined in the two work files. Karl moves each set with cut and paste into the main library and publishes with "Move to this file". Claude prepares each one first.

| Local set (working copy) | Where | Before the move | Proposed main-library page |
|---|---|---|---|
| `DigiSubActivation` | Activate Subscription v3 `2852:38661` (and a copy on COMPONENTS v2) | pick one copy (D-1), swap the other's instances to it | ? new "Single-Use Pages" page |
| `NewsletterManagement`, `PaymentMethodUpdates`, `PageMaintenance`, `PWReset`, `Authentication Modes` | COMPONENTS v2 → Single-Use Page Components ("Older parts") | **retired 2026-12-30 (Karl):** their last uses (the original screens on the Newsletter, Update Payment Method and Maintenance v2 pages, and the Templates page's 104 vs 24 comparison) were detached, so those screens keep their look; the five sets and the "Older parts" frame are deleted | — |
| `EmailOptions` and its parts (`Title-Bar Container`, `Title-SubLevel`, `info`, `EmailPreferenceItem`) | Email Options E1 copy, once made | keep one copy; S1's copy retires with the old Overview | ? same page |
| Local copies of Reader Dashboard atoms (`Item Tile`, `First Row Section`, `1stSec Left` / `Right`, `LeftSubTitle`, `2ndSection Content`) | S1, E1–E3 | **don't move**: swap to the Reader Dashboard v2.0 components | — |

**Karl, 2026-12-14:** COMPONENTS v2 will become irrelevant once each working page is rebuilt from design system components, so most of these sets get replaced rather than moved. Claude names the destination for each component as the work reaches it. These sets are mostly whole screens, one variant per screen. Many may not survive the template work as components. Moving them as they are is fine, but whether each should stay a component is part of the template review.

- 2026-12-24: DigiSubActivation's "Action: Confirm Info" (local gray box) replaced by the main library's Message box (Low, Page, title only, Button Secondary).
