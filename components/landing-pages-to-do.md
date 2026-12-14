# Single-Use Landing Pages: to-do

> **Started 2026-12-14** (Karl). Rules: `components/landing-pages-project-rules.md`. Newest items at the bottom of each phase. When an item is done, move it to **Done** with the date and one line.

## Phase 0: set up

- [x] Project rules, inventory, to-do, drift list and bug list in the repo (2026-12-14).
- [x] Inventory of both files (2026-12-14).
- [x] Scope set by Karl (2026-12-14): all of Single Use Landing Pages; only E1 in Email Options.
- [x] Working pages made at the top of Single Use Landing Pages, above a `----------` divider (2026-12-14): Overview v2, COMPONENTS v2, Newsletter Opt-In/Out v2, Update CreditCard v2, Maintenance Pages v2, Activate Subscription v3.
- [ ] Email Options: copy E1 to a new page at the top of that file (`Email Opt-Out Page v2 | <date>`) above a divider. Compare it with S1's opt-out flow and bring over anything S1 has that E1 doesn't. Bring in the pause idea from E5. Then point Overview v2's link at the copy. (Waiting: the file was freezing for Karl on 2026-12-14; keep scripts there short.)

## Phase 1: decide

- [ ] Two `DigiSubActivation` sets (now on COMPONENTS v2 and Activate Subscription v3). Pick one before the move to the main library (D-1).
- [x] Page wrappers (2026-12-14): `Page Body Templates` and `ReaderDash Tempates` are the only page wrappers in the main library, so the working pages already use the current ones. The `ReaderDash Tempates` name typo is B-2.
- [ ] Reader Dashboard components, one at a time as the work reaches them (Karl, 2026-12-14).
- [x] Opt-out page owner (Karl, 2026-12-14): Email Options for Non-Registered Users. Overview v2 links to it.
- [x] Email Options' other old `InLineMessage` instances (Karl, 2026-12-14): handled in the `InLineMessage` migration, not here.
- [ ] Check boxes or toggles for email preferences (D-7): decide when the opt-out flow is refined.

## Phase 2: swap in design system components (working pages only)

- [x] `Form Field OLD` → `Form Field` and the Form Field Assemblies (2026-12-14): all 36, inside `DigiSubActivation` (Activate Subscription v3), so all 32 of its instances update. Labels kept ("Create a Password", "Re-Enter Password", "House Number", "Print Account Number"); library placeholders used in the assemblies. **For Karl's review:** the name row now shows First Name + Last Name (the old field showed only Last Name); House Number sits before Zip Code (the assembly's order); the password rules sit under the first field.
- [x] `Button Pay` → (2026-12-14) 12 were social sign-up buttons: now `Button Social-Login` (Apple, Facebook, Google; "Sign up with …", sentence case). The 4 "Pay with" buttons are now `Button Pay Vendor`. **For Karl's review:** Google Pay reads "Buy with G Pay" (the library has Buy and Subscribe, no "Pay"), and PayPal is the logo-only button ("Pay with" is gone).
- [x] Old `InLineMessage` "subscription not found" (PrintSubError1) → `Message box` (Low, Page) (2026-12-14): 4 swapped (COMPONENTS v2 ×2, Activate Subscription v3 ×2).
- [ ] **For Karl's review:** the 2 "subscription not found, second try" messages (PrintSubError2, Activate Subscription v3 `2852:38666`, `2852:38873`) also show Customer Service phone and hours. The Message box's Details slot needs a component that doesn't exist yet (inventory §4). Left on the old component for now.
- [ ] **For Karl's review:** `ModalsCenter (OLD)` → `Modal` (4, Update CreditCard v2). Each old ModalsCenter is a whole screen (1280 × 896 or 340 × 818) holding a success or error modal with a form field. Rebuild each as a `Modal` the way Account Selector Feat.'s were done.
- [ ] **For Karl's review:** card marks (Visa, Mastercard, Amex, Discover, COMPONENTS v2 "Card type Icons") are drawn at 34 × 24. The library has them in `Icons` at 66 × 44 (badge) and 42 × 28 (SMALL). Which size?
- [ ] Local `Item Tile` copies → the Reader Dashboard `Item Tile` (one at a time, with the Reader Dashboard review).
- [ ] Text, color and spacing checks: Noto fonts (the old brief used Inter; Overview v2 is Noto Sans), tokens bound, 4 / 8 grid, Title Case buttons, contrast reported.
- [ ] Typos on in-scope pages.

## Phase 3: templates and flows

- [ ] **Templates.** First pass (2026-12-14): every working page already uses the same frame, `Page Body Templates` (Masthead with Section Menu and Account Menu, then the footer), in two header states: logged in (user picture) and logged out (search, Weather Bug). Update CreditCard also uses `ReaderDash Tempates` for its Reader Dashboard screens. So the template question is the content column. Next: compare the content column of every screen (title, message, form, actions, links) and propose one template, or as few as possible.
- [ ] Activate Subscription v3: bring in the useful pieces from Activate Subscription (2026.08.12) and simplify the three flows (email link, paywall, logged-in reader without a subscription).
- [ ] List every flow with its entry points, steps and end states; simplify; write each in Gherkin.
- (No live-site checks for now; Karl, 2026-12-14.)

## Phase 4: move components and build new ones

- [ ] Move local components to the main library (Karl, 2026-12-14; inventory §6). Claude settles duplicates and finishes swaps first; Karl cuts, pastes and publishes with "Move to this file".
- [ ] Review "To create" with Karl.
- [ ] Build approved components in the main library or Reader Dashboard v2.0, export them (`EXPORT-STANDARD.md`), and add them to the Claude design system.
- [ ] Swap the new components into the pages.

## Done
