# Single-Use Landing Pages: drift list

> **Started 2026-12-14** (Karl). Inconsistencies **inside the design**: between the single-use pages, and between those pages and the MNG Web Design System (raw values instead of tokens, detached or restyled instances, local copies of library components, off-grid spacing, non-Noto text). Rules: `components/landing-pages-project-rules.md`.
> Gaps between the design and the **live sites** go in the repo's drift doc, `design-vs-production.md` (one entry per component; `CLAUDE.md`), with a one-line pointer here.

Each entry: **D-n. Title.** Where (file, page, node id) · What's different · Proposed fix · Status (open / asked Karl / fixed YYYY-MM-DD).

## Open

- **D-1. Two copies of `DigiSubActivation`.** Single Use Landing Pages: COMPONENTS (`2727:31275`) and Activate Subscription v2 (`2153:38686`); on the working pages, COMPONENTS v2 and Activate Subscription v3 (`2852:38661`). The same set is defined twice. The COMPONENTS copy already used the current Form Field. Fix: keep one before the move to the main library (Phase 1). Status: open.
- **D-2. Local copy of `Item Tile`.** Single Use Landing Pages, Overview (12 instances of a local `Item Tile`, while S2 and S6 use the Reader Dashboard v2.0 `Item Tile`). Fix: swap to the library component. Status: open.
- **D-3. Deprecated components still in use.** `Form Field OLD` (40), `ModalsCenter (OLD, don't use)` (4), old `InLineMessage` (15). Fix: Phase 2 swaps. Status: on the working pages, Form Field OLD done (36) and 4 of 6 messages done (2026-12-14); ModalsCenter and 2 messages wait for Karl's review.
- **D-4. Payment button and card marks from outside the libraries.** `Button Pay` (16) and Visa / Mastercard / Amex / Discover. Status: `Button Pay` done on the working pages (2026-12-14): 12 → `Button Social-Login`, 4 → `Button Pay Vendor`. Card marks wait for Karl's size decision.

- **D-5. Each version of the opt-out page has its own copy of the same local components.** Email Options file, E1, E2 and E3: separate `EmailOptions`, `Title-Bar Container`, `Title-SubLevel`, `info`, `EmailPreferenceItem` and `Item Tile` sets, plus local copies of Reader Dashboard atoms (`First Row Section`, `1stSec Left` / `Right`, `LeftSubTitle`, `2ndSection Content`). Fix: once the scope is set, keep only the in-scope page's sets, and swap the Reader Dashboard copies for the library components. Status: open.
- **D-6. The opt-out flow exists in both files.** Single Use Landing Pages S1 (`1:83983`) and Email Options E1 (`829:28547`) have the same 18,270px flow layout, each with its own `EmailOptions` set (52 and 64 instances). Fix: one file owns the opt-out page, and the other points to it (Phase 1). Status: asked Karl.
- **D-7. The opt-out preferences use two different controls.** E1 and E2 use check boxes in a modal. E3 and E4 use toggles with a "Save Changes" step. E5 uses toggles with "Update Preferences". Fix: pick one pattern for the refined flow (Phase 3). Status: **decided 2026-12-29 (Karl): toggles everywhere**; drawn in Email Opt-Out v3.

- **D-8. Main library: `Button Social-Login`'s Apple, Facebook and Google variants ignore its Label property.** Setting Label to "Sign up with Apple" left "Continue with Apple" showing. The labels on the working pages were set on the text layer directly (2026-12-14). Fix (main library, Karl's review): connect the brand variants' label text to the Label property. Status: open.

- **D-9. Main library: the `Modal`'s close button didn't follow the right edge.** Status: **fixed 2026-12-23** (Karl, decision A: "the close button should be pinned to the RIGHT side of the card"): `Button In-Line Close` has a right constraint in all 16 Modal variants; a Mobile modal narrowed to 292 keeps it in the corner (checked). Spec line added in the Modal container (Updated 2026.12.23). Published and accepted 2026-12-23; the phone modal on Update CreditCard v2 is back to 292px (24px sides).
- **D-10. Main library `Icons`: the small Mastercard is 40 × 28; the other small marks are 42 × 28.** Status: fixed 2026-12-21 in the custom checkout work (every small frame 42 × 28, the marks exact 0.6 scale-downs of the standard badges).
- **D-11. Update CreditCard: "Update Failed." uses two different icons.** Desktop uses `notification-filled`, Fold uses `notification2`. Carried over as they were onto the new Modals. Fix: one icon (a High message uses `yield-filled`). Status: open, with the inline-messaging review.

- **D-12. Side margins differ section to section.** `PaymentMethodUpdates`: 16 / 8 / 8 / 16 / 8px on Fold and 32 / 40 / 0 / 32 / 40px on Desktop, depending on the section. Fix: one content column per template (Phase 3). Status: open.

## Fixed
