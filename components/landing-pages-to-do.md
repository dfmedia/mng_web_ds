# Single-Use Landing Pages: to-do

> **Started 2026-12-14** (Karl). **Updated 2026-12-23:** the main library has been published since (2026-12-18 and after), so the Customer Service details and Button Pay Vendor Type=Pay are available to the landing pages; the next steps are at the top. Rules: `components/landing-pages-project-rules.md`. Newest items at the bottom of each phase. When an item is done, move it to **Done** with the date and one line.

## Next (2026-12-23)

1. Karl opens Single Use Landing Pages in Figma with Desktop Bridge running (it wasn't open on 2026-12-23).
2. Delete the hidden panel "Frame 12653" on Update CreditCard v2 (Karl, 2026-12-23: "if there is a hidden panel you can delete it"; working copy only). It holds one of the rebuilt success modals.
3. Swap the 2 PrintSubError2 messages (Activate Subscription v3) to Message box + Customer Service details; switch the 4 pay buttons on COMPONENTS v2 to Type=Pay.
4. Rebuild `PaymentMethodUpdates` (Update CreditCard v2) as inline messages.
5. Copy pass under the UI copy rules (`CLAUDE.md`, "UI copy", 2026-12-16 to 18): field labels in Title Case ("Create A Password", "Re-Enter Password"), curly apostrophes, "Log In", in-sentence links as Hyperlink ("Or log in to an existing account"), times as "6:30 a.m. to 5 p.m.".
6. Templates: compare every screen's content column and propose one template, or as few as possible.
7. Activate Subscription v3: bring in the useful pieces from the 2026.08.12 version and simplify its three flows.
8. Email Opt-Out Page v2 (`995:427242`): compare with S1's opt-out flow, bring in E5's pause idea, swap components.

## Phase 0: set up

- [x] Project rules, inventory, to-do, drift list and bug list in the repo (2026-12-14).
- [x] Inventory of both files (2026-12-14).
- [x] Scope set by Karl (2026-12-14): all of Single Use Landing Pages; only E1 in Email Options.
- [x] Working pages made at the top of Single Use Landing Pages, above a `----------` divider (2026-12-14): Overview v2, COMPONENTS v2, Newsletter Opt-In/Out v2, Update CreditCard v2, Maintenance Pages v2, Activate Subscription v3.
- [x] Email Options working page (Karl, 2026-12-14): Karl made it and renamed the pages. **Email Opt-Out Page v2 | 2026.12.14** is `995:427242` (his duplicate, now first in the file); the original stays as Email Opt-Out Page | 2026.06.04 (`829:28546`). Overview v2 links to `995:427242`.
- [ ] Email Opt-Out Page v2: compare with S1's opt-out flow and bring over anything S1 has that E1 doesn't; bring in the pause idea from E5; swap components. Add a `----------` divider below it. (Keep scripts in that file short; it froze for Karl on 2026-12-14.)
- [x] Working pages re-linked (2026-12-14): copying a page doesn't re-link instances of sets defined on other pages, so 45 instances on Newsletter v2, Update CreditCard v2 and Maintenance v2 still pointed at the old COMPONENTS page. All now use the COMPONENTS v2 copies, so the old pages stay untouched.

## Phase 1: decide

- [ ] Two `DigiSubActivation` sets (now on COMPONENTS v2 and Activate Subscription v3). Pick one before the move to the main library (D-1).
- [x] Page wrappers (2026-12-14): `Page Body Templates` and `ReaderDash Tempates` are the only page wrappers in the main library, so the working pages already use the current ones. The `ReaderDash Tempates` name typo is B-2.
- [ ] Reader Dashboard components, one at a time as the work reaches them (Karl, 2026-12-14).
- [x] Opt-out page owner (Karl, 2026-12-14): Email Options for Non-Registered Users. Overview v2 links to it.
- [x] Email Options' other old `InLineMessage` instances (Karl, 2026-12-14): handled in the `InLineMessage` migration, not here.
- [ ] Check boxes or toggles for email preferences (D-7): decide when the opt-out flow is refined.

## Phase 2: swap in design system components (working pages only)

- [x] `Form Field OLD` → `Form Field` and the Form Field Assemblies (2026-12-14; First + Last Name confirmed as a requirement, Karl): all 36, inside `DigiSubActivation` (Activate Subscription v3), so all 32 of its instances update. Labels kept ("Create a Password", "Re-Enter Password", "House Number", "Print Account Number"); library placeholders used in the assemblies. **For Karl's review:** the name row now shows First Name + Last Name (the old field showed only Last Name); House Number sits before Zip Code (the assembly's order); the password rules sit under the first field.
- [x] `Button Pay` → (2026-12-14) 12 were social sign-up buttons: now `Button Social-Login` (Apple, Facebook, Google; "Sign up with …", sentence case). The 4 "Pay with" buttons are now `Button Pay Vendor` (Google Pay Buy, PayPal Logo for now).
- [x] **Pay buttons are a priority of this project** (Karl, 2026-12-14). Main library, `Button Pay Vendor` (proposal, Buttons page): **Type=Pay** added, 5 new variants (Google Pay Dark / Light "Pay with G Pay"; PayPal Blue / White / Black "Pay with PayPal"). Both vendors offer it: Google Pay's `buttonType` includes `pay`, PayPal's `style.label` includes `pay`. Now 12 variants; header, date and description updated. Contrast: 21:1, 10.5:1 (Google); 5.2:1, 21:1, 13.7:1 (PayPal). The PayPal "Pay with" text is Noto Sans Medium 14 until PayPal's own rendering is checked.
- [ ] After Karl publishes the main library: switch the 4 pay buttons on COMPONENTS v2 to Type=Pay ("Pay with G Pay", "Pay with PayPal").
- [ ] Rest of the pay-button work (Karl, 2026-12-14: "They may not be finished yet"): the proposal still says it waits on a product-owner decision and isn't exported. Next: confirm the variant set with Karl, check PayPal's "Pay with" text against PayPal's own button, then export it and add it to the Claude design system.
- [x] Old `InLineMessage` "subscription not found" (PrintSubError1) → `Message box` (Low, Page) (2026-12-14): 4 swapped (COMPONENTS v2 ×2, Activate Subscription v3 ×2).
- [x] **Message box details / Customer Service** built in the main library (Karl, 2026-12-14; inventory §4).
- [ ] After Karl publishes the main library: the 2 "subscription not found, second try" messages (PrintSubError2, Activate Subscription v3 `2852:38666`, `2852:38873`) become Message boxes (Low, Page) with Show details on and Details = Customer Service.
- [ ] Export Message box details / Customer Service (`scripts/component-export/registry.json`) and add it to the Claude design system's MessageBox (a `details` slot).
- [ ] `PaymentMethodUpdates` (Update CreditCard v2, 19 uses): **becomes inline messaging** (Karl, 2026-12-14). It's a whole-screen set (Fold 340, Desktop 626) holding "Managing payment method for:", a log-in prompt, "We've encountered an error" and Customer Service details, related to Reader Dashboard `2ndSection Content`. Rebuild each state from the Message box / InLine Panel and the contact details component.
- [x] `ModalsCenter (OLD)` → `Modal` (Karl, 2026-12-14): all 4 on Update CreditCard v2 rebuilt as "Modal (with overlay)" frames, the same size and place, with the 33% `color/surface/overlay` rectangle and a centered Modal (Desktop 448; Mobile at its own 312, because a narrower Mobile clips the close button, D-9). Carried over: title, icon, paragraph, "Close this window" as the link below; no button, as before. Two of them sit in a frame that's hidden in the original too ("Frame 12653").
- [x] Card marks (Karl, 2026-12-14): the 8 on COMPONENTS v2 are now the `Icons` SMALL marks (42 × 28; Mastercard 40 × 28, D-10).
- [ ] Local `Item Tile` copies → the Reader Dashboard `Item Tile` (one at a time, with the Reader Dashboard review).
- [ ] Text, color and spacing checks: Noto fonts (the old brief used Inter; Overview v2 is Noto Sans), tokens bound, 4 / 8 grid, Title Case buttons, contrast reported.
- [ ] Typos on in-scope pages.

## Phase 3: templates and flows

- [ ] **Templates.** First pass (2026-12-14): every working page already uses the same frame, `Page Body Templates` (Masthead with Section Menu and Account Menu, then the footer), in two header states: logged in (user picture) and logged out (search, Weather Bug). Update CreditCard also uses `ReaderDash Tempates` for its Reader Dashboard screens. So the template question is the content column. Next: compare the content column of every screen (title, message, form, actions, links) and propose one template, or as few as possible.
- [ ] Activate Subscription v3: bring in the useful pieces from Activate Subscription (2026.08.12) and simplify the three flows (email link, paywall, logged-in reader without a subscription).
- [ ] List every flow with its entry points, steps and end states; simplify; write each in Gherkin.
- (No live-site checks for now; Karl, 2026-12-14.)

## Phase 4: move components and build new ones

- [ ] Move local components to the main library (Karl, 2026-12-14; inventory §6). Claude says where each one goes when the work reaches it; Karl does the move. COMPONENTS v2 is expected to go away once each working page is rebuilt from design system components (Karl, 2026-12-14), so most of its sets will be replaced, not moved.
- [ ] Review "To create" with Karl.
- [ ] Build approved components in the main library or Reader Dashboard v2.0, export them (`EXPORT-STANDARD.md`), and add them to the Claude design system.
- [ ] Swap the new components into the pages.

## Done
