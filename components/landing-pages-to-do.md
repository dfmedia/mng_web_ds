# Single-Use Landing Pages: to-do

> **Started 2026-12-14** (Karl). Rules: `components/landing-pages-project-rules.md`. Newest items at the bottom of each phase. When an item is done, move it to **Done** with the date and one line.

## Phase 0: set up

- [x] Project rules, inventory, to-do, drift list and bug list in the repo (2026-12-14).
- [x] Page and component inventory of Single Use Landing Pages (2026-12-14).
- [x] Open Email Options for Non-Registered Users in Figma and inventory it (2026-12-14): 7 pages, 6 of them versions of the opt-out page.
- [ ] Karl marks each page in or out of scope (inventory §1).

## Phase 1: decide

- [ ] One template. The Overview brief says the Email Opt-out page is the template for the other single-use pages. Confirm that, and confirm which version of it (S1's "Email OptOut Flow" or E1 / E2 in the Email Options file).
- [ ] `EmailOptions` lives in both files' story. Decide which file owns the opt-out page.
- [ ] Two `DigiSubActivation` sets (S2 and S6). Pick one.
- [ ] Page wrappers. `Page Body Templates` and `ReaderDash Tempates` come from the main library's "Breakpoints and Page Templates | 2026.05.19" page. Confirm they're current, or name the wrapper to use.
- [ ] Each Reader Dashboard component in use: build or refine it in Reader Dashboard v2.0, or bring it into the main library (inventory §2).
- [ ] Email Options file and the `InLineMessage` migration. It was excluded from that migration ("handled separately", `components/inlinemessage-instance-migration-checklist.md` §5). Its old `InLineMessage` instances now move to the new components as part of this project.

## Phase 2: swap in design system components (in-scope pages only)

- [ ] `Form Field OLD` → `Form Field` (40 instances in Single Use Landing Pages).
- [ ] `ModalsCenter (OLD)` → `Modal` (4).
- [ ] Old `InLineMessage` → `Message box` / `InLine Panel` / `Status Notice` (15 in Single Use Landing Pages; 71 in Email Options, only 1 of them on E1).
- [ ] Email Options local copies (`EmailOptions`, `Title-Bar Container`, `info`, `EmailPreferenceItem`, Reader Dashboard atom copies) → library components, or "To create" (drift D-5).
- [ ] `Button Pay` → `Button Pay Vendor`; card marks → payment badges (after confirming).
- [ ] Local `Item Tile` copies → the Reader Dashboard `Item Tile`.
- [ ] Detached groups and raw frames that match a library component → that component.
- [ ] Text, color and spacing checks: Noto fonts, tokens bound, 4 / 8 grid, Title Case buttons, contrast reported.

## Phase 3: flows

- [ ] List every flow with its entry points, steps and end states (start: S6's three flows: email link, paywall, logged-in reader without a subscription).
- [ ] Simplify. Merge duplicate screens, and use the same page template and states across the single-use pages.
- [ ] Write each refined flow in Gherkin.
- [ ] Check the live pages on the 6 review sites where they exist (for example the system-maintenance page).

## Phase 4: new components

- [ ] Review "To create" with Karl.
- [ ] Build approved components in the main library or Reader Dashboard v2.0, export them (`EXPORT-STANDARD.md`), and add them to the Claude design system.
- [ ] Swap the new components into the pages.

## Done
