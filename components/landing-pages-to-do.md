# Single-Use Landing Pages: to-do

> **Started 2026-12-14** (Karl). **Updated 2026-12-24** for button 1 (Search) decided and the new Width property. **Earlier, 2026-12-23:** the main library has been published since (2026-12-18 and after), so the Customer Service details and Button Pay Vendor Type=Pay are available to the landing pages; the next steps are at the top. Rules: `components/landing-pages-project-rules.md`. Newest items at the bottom of each phase. When an item is done, move it to **Done** with the date and one line.

## Next (2026-12-23, after the first round)

1. ~~Publish and accept~~ Done 2026-12-23: Karl published; Claude accepted every update in Single Use Landing Pages (Figma in Chrome, "Show updates for all pages", Update all: Page Body Templates, Modal, ReaderDash Tempates, ModalsCenter (OLD), UserImage, and Reader Dashboard v2.0). The working pages have no old `InLineMessage` left, and the Modal close button follows the right edge.
2. Templates: **decided** (Karl, 2026-12-23: one template; DS tokens and values; local components). Built: "Single-Use Page Components | 2026.12.23" (4 sets, all DS variables; `components/landing-pages-templates.md`). **Button review** in progress, one at a time (page "Button Review | 2026.12.23 (Claude)"): 1 Search and 2 Continue **decided 2026-12-24** (Karl: Button Tertiary until the form is filled in, then Button Primary; never disabled; filling the row, centered); 3 Connect Accounts **decided** (Karl: Button Secondary); 4 Send Email and 5 Submit Changes **decided** (Karl: the form pattern); 6 Get Started and 7 Log In **decided** (Karl: Button Primary). **Button review done** (decisions in `landing-pages-templates.md`, Decided) Connect Accounts, Send Email, Submit Changes, Get Started, Log In. Then: page title size and the other open items, then rebuild each screen set on the template.
3. Activate Subscription v3: Karl reviews the proposal "one flow, three ways in" (`2894:396970`, with its Gherkin `2894:397091`); once approved, rebuild the comparison rows to match (add the not-found rows to the paywall and Reader Dashboard flows, the email check, the auto-checked PIN, "Or log in to an existing account").
4. Email Opt-Out Page v2 (`995:427242`): compare with S1's opt-out flow, bring in E5's pause idea, swap components.
5. Decisions A, B and C: all decided 2026-12-23 (see Done); the Decisions page is deleted. From A: the Update CreditCard v2 phone modal (`2856:222747`) is back to 292px with 24px sides (2026-12-23).

## Done 2026-12-24

- **Maintenance Pages rebuilt on the Single-Use Page template, for review** (Karl: "go"): Maintenance Pages v2, new frame "Rebuilt on the Single-Use Page template | 2026.12.24 (Claude)" (`2913:90730`) under today's screens (unchanged): 8 screens × Fold and Desktop, each a Page Body Templates with its slot padding set to 0 and a Single-Use Page inside (Fold 40 / 104, Desktop 40 / 40). Mapping: page title = the screen's title (+ intro on the two redirect screens); the old card's bold line = the card heading; the rest of the card (text, the email field and Send Email, the Linkstyle actions) in the card's Content slot, actions centered; the maintenance illustration above its card, centered; the redirect screens have no card. Open for Karl: the ochre "!" status titles (Loading Timed Out, Internal Error, Having Trouble?) are plain page titles now; the error actions stay Button Linkstyle; titles are left-aligned (they were centered).

- **Button 7, Log In** (Karl: 1): stays Button Primary, Width = Fill, Mobile on Fold (was Desktop); NewsletterManagement and PaymentMethodUpdates. The button review is done.

- **Button 6, Get Started** (Karl: 1): stays Button Primary, Width = Fill, the Mobile version on Compact / Fold (was Desktop); Activate Subscription v3 and COMPONENTS v2. Button 7 (Log In, NewsletterManagement and PaymentMethodUpdates) set up on the Button Review page.

- **Button 5, Submit Changes** (Karl: "use 1A"; "it's okay to remove the save icon"): PaymentMethodUpdates now has one Submit Changes, Button Tertiary (Mobile on Fold), no icon, the form pattern; the Primary copy is deleted; on Update CreditCard v2 the button shows on all 11 screens that show the card form (2 had only the Primary showing). Button Review page: both states and the Gherkin (wallet buttons work without the form).
- **Phone field hugs its characters** (Karl: "the phone number field hugs the expected number of characters when the form is filled, and should maintain that when … empty"; in the design system): main library **Form Field Assembly / Zip + Phone**: Phone Number was Fill, now 160px Desktop / 148px Mobile (the placeholder "###-###-####", 128 / 114px of text, + 16px padding each side, up to the 4px grid), placeholder "###-###-####" (was "Phone Number"), value "303-555-0123"; new **Form Field Assembly / Phone** (`8070:12929`, documentation `8070:12919`) for a phone field on its own. **Published and applied (2026-12-24):** PaymentMethodUpdates' lone Phone Number field (was a Fill Form Field with "Placeholder text") is now Form Field Assembly / Phone (Mobile 148 on Fold, Desktop 160), on all 17 Update CreditCard v2 screens; the Zip + Phone instances in this file hug at 148 / 160. Still to do: re-export `zip-phone` and export the Phone assembly.

- **Button 4, Send Email on "Reset your password"** (Karl: option 1): the form pattern, Button Tertiary until a valid email address is in, then Button Primary, never disabled; PWReset Fold (now the Mobile version) and Desktop; both email fields' placeholder "Placeholder text" → "email@address.com" (all 4 Maintenance Pages screens follow). Button Review page: both states and the Gherkin. **Button 5, Submit Changes** set up: PaymentMethodUpdates has two Submit Changes buttons (Secondary above Primary, floppy-disk icon); the 17 Update CreditCard v2 screens disagree (7 both, 2 Primary only, 2 Secondary only, 6 neither).

- **"Confirm that the information above is correct" box is now the design system's Message box** (Karl: "should come from the design system"): Priority = Low, Placement = Page, title only, its button swapped to Button Secondary (Width = Fill) "Connect Accounts"; Activate Subscription v3 DigiSubActivation Compact (Mobile) and Desktop, and the Button Review copies. A scan of the working pages found no other local message boxes; COMPONENTS v2's older Confirm Info (no box, no icon) is left as it is (page to be retired). Button 4 (Send Email, PWReset) set up on the Button Review page.

- **Button 1, Search, now matches Continue** (Karl: "the first button decision should match the second"): Tertiary until the form is filled in, then Primary; Button Review page shows both states and the Gherkin. **Button 3, Connect Accounts** (Karl: "use the secondary button for this particular task"): stays Button Secondary; the Compact screens use its Mobile version. **All 12 decided buttons** now use the library's Width = Fill variants (the library update with the Width property is in). **Info icon on the first line** (Karl): the "Confirm that the information above is correct" header is a local frame in DigiSubActivation, not a design system component; its icon box was 24px against the 20px title's 26.6px line (133%), so the icon sat high; the box is now one line tall (26.6) in Activate Subscription v3 (Compact and Desktop) and the review copies. No other icon-and-text row on the working pages was off. **Template:** the Mobile column's 104 below is bound to `spacing/1300`.

- **Button 2, Continue on "Create a digital login"** (Karl): "start as a button tertiary and change to a button primary once the form is filled in"; the reader can use a social log-in right away, and pressing Continue early shows the field errors (never disabled). The 4 Continue buttons (Activate Subscription v3 DigiSubActivation Compact and Desktop, COMPONENTS v2) are now Button Tertiary, the Compact ones the Mobile version (was Desktop). Button Review page: both states drawn (empty form, form filled in) with the Gherkin. The filled-in state is a behavior, not a screen of its own yet.
- **Type set on the working pages** (Karl): UI line height 133% on the 7 local screen sets here and the 3 on Email Opt-Out Page v2; library updates accepted (the main library and WordPress Elements, published by Karl). Page dates and Overview v2 updated. What's not on it yet and why: `tokens/typography/blocks-type-set.md`, "The trial". Email Opt-Out Page v2: the lists on all 64 screens now use v2's own sets (Karl), not the 2026.04.28 page's; that page is unchanged.

- **Template padding** (Karl): Single-Use Page Mobile 40 above (`spacing/500`) and 104 below (raw until `spacing/1300` is published), Desktop 40 / 40; the 104 vs 24 comparison frame on the Templates page marked decided.
- **Line heights** bound in the main library's non-editorial components (1.33 scale); the template's own texts bind after the publish.

- **Button 1, Search** (Karl): Button Tertiary, Width = Fill, centered (8px margin each side, label centered), in Activate Subscription v3 (3) and COMPONENTS v2 (1); Button Review page option 3 marked decided. Instances use the fill override until the library's Width property is published and accepted, then switch to Width = Fill.
- **Main library: Width property** on Button Primary, Secondary and Tertiary (Karl: "they should be able to fill space when we want them to"): Width = Hug (Desktop, as before) / Fill (Desktop Fill rows added, inner Button set to Fill; Mobile variants are Fill). Primary 54 variants, Secondary 36, Tertiary 54; row labels, spec line and dates updated. Claude design system source: `width: 'Hug' | 'Fill'` prop on all three. Needs a publish.

## Done 2026-12-23

- **Decisions (Karl, one at a time on a Decisions page, now deleted):** **A** the Modal close button is pinned to the right side of the card (main library, all 16 variants). **B** "To change your email address, please log in." keeps its words, with only "log in" as the Hyperlink (NewsletterManagement, both sizes). **C** "Don’t have this information?" is followed by a Button Linkstyle, "Use A Different Method" (DigiSubActivation, 6 places), as the copy rules say for a question followed by a stand-alone action.

- Main library, `Page Body Templates` (`6150:13203`), XS-Fold: the old `InLineMessage` header alert (Payment Issue) is now a Message box (High, Header, Mobile, `8028:46751`) with the same title, message and "Update Payment Info" button, filling the Alert Container (hidden by default, as before), as in the `ReaderDash Tempates` pilot. Needs a publish.
- Activate Subscription v3: proposal "one flow, three ways in": a step-by-way-in matrix (9 rows; shown / only in some cases / skipped, with the reason) and a Gherkin box; pieces from the 2026.08.12 page marked "from August" (email-address check, search rule, auto-checked PIN, not-found on every search path, "Or log in to an existing account").

- The 2 "second try" subscription-not-found messages (Activate Subscription v3, `DigiSubActivation`): Message box (Low, Page) with Details = Message box details / Customer Service (Karl placed one instance so it could be used; removed afterwards).
- `PaymentMethodUpdates` **Body: Error** (both variants): Message box (High, Page) "We’ve encountered an error" + Customer Service details with Show intro off (the message already says "please call us"); the old border around the Desktop section removed, so the message spans the 626px column like the payment card below; Fold keeps 8px sides. No old hours ("6:30am") left on the working pages; no Form Field OLD or ModalsCenter left.

- Hidden panels deleted (Karl: "if there is a hidden panel you can delete it"), working copies only: Update CreditCard v2 "Frame 12653" (held the two rebuilt "Information updated successfully." modals) and "Error MODAL - depreciated"; Activate Subscription v3 "Old Flow" and two hidden "Row" frames in the Email Message w/ Link comparison. The originals keep them.
- Activate Subscription v3: 56 screens (inside the hidden "Old Flow") had pointed at the old v2 page's `DigiSubActivation`; re-linked to the working copy before the panel was deleted. No working page points at an old page's components now.
- Pay buttons: the 4 on COMPONENTS v2 are now Type=Pay ("Pay with G Pay", "Pay with PayPal").
- `PaymentMethodUpdates` **Header: Success Message** (both variants): now a Message box (Confirmation, Page) "Your payment method has been updated." / "This may take up to 72 hours to be reflected on your account." and a Button Linkstyle "Return To Homepage" (copy rule), 8px sides on Fold and 40px on Desktop, like the form above it. All 17 uses update.
- Copy pass on the 6 working pages (UI copy rules): Title Case buttons ("Manage A Different Account", "Submit Changes", "Send Email", "Reset Cookies And Reload Page"), "Return To Homepage" / "Return To Article" / "Return To Reader Dashboard", "Create A Password", "Email Address:", "Privacy Policy", "Or pay by credit card", "Redirecting…", "Email preferences", one double space; typos "Newsletter Management", "lets users know". No straight apostrophes left.
- Page names dated 2026.12.23 for every working page changed today; Overview v2 updated to match.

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
