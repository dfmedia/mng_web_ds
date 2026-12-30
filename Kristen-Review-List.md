# Design decisions to review with Kristen

> Started 2026-12-21 (Karl), for the review when Kristen is back after Christmas. Each item says what was decided, why, and the question for Kristen. Tick an item once it's settled and record the outcome where it belongs (this repo's CLAUDE.md or status doc, or the BestReviews decisions log).

Figma files: MNG Web Design System (main library) `jFHYqhZbJjvWQmDI4myCsd` · WordPress Elements `b1iZxkFwtAYq9rElmnCAzd` · Custom Checkout Page `2ATKWXpviAmbYUhREEq2Mc` (one-off checkout components on "Checkout Components | 2026.12.21").

## Color and contrast

- [ ] **1. A darker success green.** `color/feedback/low-success` (#2e8000) is the system's only green. It passes on white (5.0:1) but fails as text on `color/gray/600` (4.35:1; AA needs 4.5:1). For now the checkout footer's "Secure checkout" uses gray text with the green lock (Karl, 2026-12-21).
  **Question:** add a darker success green for text on gray (a new token; a value change, so a review branch and pull request), or keep working around it?

## Typography and naming

- [ ] **2. The Eyebrow's four styles** ([main library, 7977:33886](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7977-33886)). Article Section Kicker moved to the main library as the Eyebrow (Karl, 2026-12-21) with Style = Kicker 10 (default; the old kicker), Kicker 12 (her 12px BestReviews size, 12.5px line height), Band (the gray band label on Single Use Landing Pages) and Label (15px, `color/gray/200`; made for the checkout's "Offer Summary"). Karl approved it as final on 2026-12-29.
  **Question:** are these the right four, with the right names and sizes? Is Label an Eyebrow, or something else?
- [ ] **3. Section Title's Case option** ([WordPress Elements, 3333:42278](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=3333-42278)). New variant Case = All Caps (default, what production shows) | Title Case (shown as typed), plus a Title text property (Karl, 2026-12-21).
  **Question:** when should each case be used? Does Title Case keep small words lowercase ("Baby, Kids, and Toys"), or capitalize every word as the BestReviews menus do?

## Custom checkout look

- [ ] **4. Checkout Header** ([main library, 7957:32975](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7957-32975)). Site photo under a `color/theme/primary-darker` overlay at 80% (`opacity/80`) plus a 20% black shade; tagline in the theme's heading family, italic, 24px on mobile and 29px on desktop; the logo is not a link on these pages; the card overlaps the photo by 152px (mobile) / 88px (desktop).
  **Question:** does the overlay strength, tagline size and card overlap work for her?
- [ ] **5. Offer Card details** ([Custom Checkout, 11528:10243](https://www.figma.com/design/2ATKWXpviAmbYUhREEq2Mc/?node-id=11528-10243)). Desktop side padding 96px (raw, to match the original design); the price "99¢" 22px ExtraBold (raw) in a fully round pill; offer name on the Title tokens (29/32); "What's Included" pulled 8px left so it lines up with the text above (its hover box and focus ring reach into the card's padding); "[eNewspaper]" in brackets and magenta, marking the market's own name for it.
  **Question:** OK as a one-off, or should any of these be tokens or changed?
- [ ] **6. Order Summary changes** ([Custom Checkout, 11528:25632](https://www.figma.com/design/2ATKWXpviAmbYUhREEq2Mc/?node-id=11528-25632)). Mobile padding is 16px everywhere (the Success screen A9 was 24px; it is now 30px shorter); the "Offer Summary" eyebrow is darker (`color/gray/200`, 6.57:1; it was #838280 at 3.84:1, which fails); the unused "Payment Type" row was removed; Success has a Payment Reminder box that can be turned off.
  **Question:** agree with the padding and the darker label?

## Components

- [ ] **7. Secure checkout badge** ([Custom Checkout, 11532:49844](https://www.figma.com/design/2ATKWXpviAmbYUhREEq2Mc/?node-id=11532-49844)). Two sizes: Small (11px green text on white, under "Select your payment method") and Large (13px gray text in the footer, green lock). The lock is 14px everywhere (8 screens had 16px).
  **Question:** two sizes, or one? Gray text in the footer, or a darker green (item 1)?
- [ ] **8. Larger checkbox** ([main library, CheckBox 4693:690](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=4693-690)). CheckBox has a new size property: 16 (default; 14 until 2026-12-22) and 24 (24px box, 2px border, 16px check), for the checkout's terms checkboxes (Karl, 2026-12-16/17).
  **Question:** is 24 the right second size, and where else should it be used?

## Copy (Kristen owns copy)

- [ ] **9. "Offer Summary" and "Your Total" in all caps.** The Offer Card and Order Summary show "OFFER SUMMARY" (the Eyebrow's uppercase) and "YOUR TOTAL" (typed in caps).
  **Question:** keep them in caps, or follow the Title Case rule for labels ("Your Total")?

## Added 2026-12-21, later

- [ ] **10. Button Primary's Mobile version on mobile screens**. 32 Button Primary buttons on 29 mobile screens used the Desktop version (Breakpoint = Desktop), stretched to the 308px column with their own label styling. Karl, 2026-12-21: switched to Breakpoint = Mobile (fills the column, 40px tall, standard label); 6 Button Secondary on mobile screens too. All 32 were hidden on the screens; Karl then had every hidden Button Primary deleted from the POC page (66, mobile and desktop: "Continue" and "Start subscription").
  **Question:** agree that mobile screens always use the Mobile version (full width)? Should the Desktop version ever stretch to full width?

## Added 2026-12-22

- [ ] **11. Case of the choices in a check box or radio button list** ([main library, Choice Group 8022:25519](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8022-25519)). The question is in Title Case ("Alerts to Get"), the choices in sentence case ("Breaking news"). (Error wording isn't a question here: it depends on each use; Karl, 2026-12-23.)
  **Question:** should the choices stay in sentence case?

## Added 2026-12-23

- [ ] **12. The UI copy rules** ([main library, Voice, Copy, Naming: "Words in components", 8028:25808](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8028-25808); the same rules in the Claude design system's Overview, "Words in components", and in this repo's `CLAUDE.md`, "UI copy"). Karl set them on Dec. 16–18 while correcting copy on the open Figma pages, and they're applied in every design file: buttons in Title Case; links inside a sentence as Hyperlinks in sentence case; Title Case field labels with example placeholders; "Log In" / "Log Out" as verbs and "login" only as a noun (vendor wording keeps "sign in"); "Create Account" (was "Sign Up Now") and the heading "Create A Login"; "Reset Password" (never "Forgot password?"); error lines that start "Please try again…"; "Resend Code (0:59)"; curly apostrophes except for measurements; AP dates and times ("Dec. 31, 2025", "6:30 a.m. to 5 p.m."); "Customer Service", with "Contact Us" in the Account Menu; menu and footer links in Title Case with small words lowercase; each market's own e-Edition name; and the Subscribe wording kept as production has it.
  **Question:** do these match the 2025 Copy Style Guide, and should any of them (curly apostrophes and AP dates especially, which the guide doesn't cover; the apostrophe one is already a comment on her comparison doc) go into the guide itself? Also still open: the Social One Tap heading (placeholder "Test this language.") and what the subscriber levels are called.

## Added 2026-12-24

- [ ] **13. The line height for UI text** ([main library](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/); token `font/line-height/133`). Line heights existed only inside the editorial styles, so the components used Auto or raw values. Karl, 2026-12-24: "let's ask Kristen what this should be, but start at 1.33 for now." Every non-editorial component in the main library (buttons, fields, check boxes, radio buttons, menus, tooltips, messages, modals, Embedded Login) is now 133%. Line heights are ratios, as web typesetting does it, not values on the 4 / 8 grid (Karl, 2026-12-24).
  **Question:** what line height should UI text use? Karl and Kristen review this together with the whole Blocks type set proposal, about 2026-12-31 (Karl, 2026-12-24); it's question 1 of 8 there. (The work's home: `tokens/typography/blocks-type-set.md`; her prompt: `best_reviews_ui` `docs/prompts/2026-12-24-kristen-blocks-type-set.md`.)
  **Waiting on this answer:** exporting the Form Field Assemblies, the other component re-exports and the Claude design system's line heights (status doc, open items). When it's settled, tell Karl and start them.

## Added 2026-12-30: Single-Use Landing Pages copy

Copy questions from rebuilding the single-use pages in Single Use Landing Pages (`5slzjnFAnyGRi0UXS8xbIW`) as flows (Activate Subscription, Maintenance, Newsletter, Update Payment Method, Email Opt-Out; all approved by Karl, 2026-12-29 / 30). The wording below is what the screens say now. Placeholders in [brackets] wait on product owners, not copy.

- [ ] **14. Pop-up wording: "Close This Window" or "Close This Message"?** Update Payment Method's Update Failed Modal ([3](https://www.figma.com/design/5slzjnFAnyGRi0UXS8xbIW/?node-id=2941-432676)) ends with "Close This Window"; Email Opt-Out's five confirmation Modals ([2](https://www.figma.com/design/5slzjnFAnyGRi0UXS8xbIW/?node-id=2948-493664) and others) end with "Close This Message" (kept from the May opt-out page). Both are the design system Modal's footer link.
  **Question:** one wording for both, and which?
- [ ] **15. Email Opt-Out Modal titles** ([Email Opt-Out v3](https://www.figma.com/design/5slzjnFAnyGRi0UXS8xbIW/?node-id=2948-491915)). New with the Modals (Karl, 2026-12-30: pop-ups are Modals, not Message boxes): "Unsubscribed", "Changes Saved", "Unsubscribed From All Emails", "Resubscribed", "Already Unsubscribed". The body keeps the old message: "You are now unsubscribed from [email campaign]. This may take up to 48 hours." and so on. Also the placeholders differ: "[email campaign]" (2) vs "[campaign name]" ([7](https://www.figma.com/design/5slzjnFAnyGRi0UXS8xbIW/?node-id=2948-498553)).
  **Question:** are these titles right, in Title Case? One placeholder name for the list?
- [ ] **16. Error lines that don't start "Please try again…"** (rule from item 12). Update Payment Method [4](https://www.figma.com/design/5slzjnFAnyGRi0UXS8xbIW/?node-id=2941-433314) and Email Opt-Out [14](https://www.figma.com/design/5slzjnFAnyGRi0UXS8xbIW/?node-id=2948-504238): "We’ve encountered an error" / "We are unable to process your request at this time. To continue, please call us, or try again later." (with the Customer Service details below). Update Failed ([3](https://www.figma.com/design/5slzjnFAnyGRi0UXS8xbIW/?node-id=2941-432676)) already follows it: "Please try again after checking your information for errors. / If this error persists, please call Customer Service."
  **Question:** rewrite the back-end error to start "Please try again…", or is it an exception?
- [ ] **17. Email Opt-Out: the rest** ([Email Opt-Out v3](https://www.figma.com/design/5slzjnFAnyGRi0UXS8xbIW/?node-id=2948-491915)).
  - "Step 1 of 2" / "Step 2 of 2" as the line under the title on the enter-email and code screens ([8](https://www.figma.com/design/5slzjnFAnyGRi0UXS8xbIW/?node-id=2948-499224), [9](https://www.figma.com/design/5slzjnFAnyGRi0UXS8xbIW/?node-id=2948-499895)).
  - The pause line, a placeholder: "Pause every email list above for [timeframe]; they start again on their own. Important Account Emails are still sent." and the button "Take A Break For [Timeframe]" ([12, 13](https://www.figma.com/design/5slzjnFAnyGRi0UXS8xbIW/?node-id=2948-503037)). The status under a list's toggle: "Subscribed" / "Unsubscribed" / "Paused".
  - Stand-alone actions in Title Case: "Unsubscribe From Additional Emails", "Use A Different Email", "Manage Your Preferences"; list rows in sentence case: "Unsubscribe from all emails", "Just take a break for [timeframe]".
  **Question:** OK as written? What should the pause line say?
- [ ] **18. Activate Subscription** ([flow](https://www.figma.com/design/5slzjnFAnyGRi0UXS8xbIW/?node-id=2931-56429)). "Search Another Way" (link that opens the other search fields, [4](https://www.figma.com/design/5slzjnFAnyGRi0UXS8xbIW/?node-id=2931-59671)); the social buttons now say "Continue with Apple / Facebook / Google" (the design system's Social Login Buttons; were "Sign up with…", [2](https://www.figma.com/design/5slzjnFAnyGRi0UXS8xbIW/?node-id=2931-57768)); the Print Account Number placeholder "################" ([4b](https://www.figma.com/design/5slzjnFAnyGRi0UXS8xbIW/?node-id=2934-16098)).
  **Question:** OK as written? Is a row of #s the right hint for the account number?
- [ ] **19. Individual newsletter sign-up samples** ([Newsletter](https://www.figma.com/design/5slzjnFAnyGRi0UXS8xbIW/?node-id=2941-426527), row "Individual newsletter sign up · variants"). Copy taken from the sources: Varsity Extra from The Morning Call's page (button "Subscribe"); The Morning Memo from Dustin's Boston Herald prototype: "Sign Up for Daily News Updates", the three benefit lines ("Read local headlines in two minutes", "Over 150 Years of Award-Winning, Trusted, Local News", "Red Sox, Pats, Celtics and Bruins in one scroll"), button "Sign Me Up", the caption "Every weekday morning, straight from the Herald newsroom." and the fine print "By signing up, you agree to our Terms of Use and Privacy Policy, and to receive email from Boston Herald." ([B](https://www.figma.com/design/5slzjnFAnyGRi0UXS8xbIW/?node-id=2941-428138)).
  **Question:** one button wording for newsletter sign-up ("Subscribe" or "Sign Me Up")? Anything in the prototype copy to change?
