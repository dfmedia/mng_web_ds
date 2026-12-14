# Single-Use Landing Pages: drift list

> **Started 2026-12-14** (Karl). Inconsistencies **inside the design**: between the single-use pages, and between those pages and the MNG Web Design System (raw values instead of tokens, detached or restyled instances, local copies of library components, off-grid spacing, non-Noto text). Rules: `components/landing-pages-project-rules.md`.
> Gaps between the design and the **live sites** go in the repo's drift doc, `design-vs-production.md` (one entry per component; `CLAUDE.md`), with a one-line pointer here.

Each entry: **D-n. Title.** Where (file, page, node id) · What's different · Proposed fix · Status (open / asked Karl / fixed YYYY-MM-DD).

## Open

- **D-1. Two copies of `DigiSubActivation`.** Single Use Landing Pages: COMPONENTS (`2727:31275`) and Activate Subscription v2 (`2153:38686`). The same component set is defined twice. Fix: keep one (Phase 1). Status: open.
- **D-2. Local copy of `Item Tile`.** Single Use Landing Pages, Overview (12 instances of a local `Item Tile`, while S2 and S6 use the Reader Dashboard v2.0 `Item Tile`). Fix: swap to the library component. Status: open.
- **D-3. Deprecated components still in use.** `Form Field OLD` (40), `ModalsCenter (OLD, don't use)` (4), old `InLineMessage` (15). Fix: Phase 2 swaps. Status: open.
- **D-4. Payment button and card marks from outside the libraries.** `Button Pay` (16) and Visa / Mastercard / Amex / Discover. Fix: `Button Pay Vendor` and the payment badges, after confirming. Status: open.

## Fixed
