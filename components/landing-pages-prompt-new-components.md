# Prompt for the MNGWebDesignSystem project: new components from the single-use landing pages

**Status:** In progress, 2026-12-30. **Step 0 answered (Karl):** (1) the template moves to the main library, not WordPress Elements; the other local sets are reviewed as we get to them; (2) Photo With Caption goes in the main library, and Figcaption moves to the same page; (3) Email Preference Card and Toggle Row go in the main library, and Reader Dashboard's matching parts are reviewed with them now, brought in and updated there; (4) the order below. **Built:** the Side column proposal (Single-Use Page Components, `2957:24564`); all six components on the main library page "New Components (proposal) | 2026.12.30" (`8111:28126`); section E. **Waiting:** Karl's review; the two moves; Reader Dashboard v2.0 open in Figma. Exports, the Claude design system and section D follow approval. **Karl's first review, 2026-12-30:** C1 Benefit List and C2 Fine Print are not components (body copy) and are deleted; C5 Toggle Group is approved; C6 has the picture lined up with the first line of the name; C3 Photo With Caption goes last, to be finalized with another page; C4 and C6 wait for his OK. **Second review, 2026-12-30:** C4 Toggle Row is approved with a 24 × 24 info button; Reader Dashboard keeps its check boxes (step 0, answer 3, is replaced); C3 has no gap above the caption, as in the Photo Carousel; C3 and C6 wait for his OK. **Third, 2026-12-30:** C6 is approved; C4, C5 and C6 are exported and in the Claude design system. C3 is on the 4 / 8 grid and waits for Figcaption's move. **Fourth, 2026-12-30:** Figcaption moved; C3 is approved, exported and in the Claude design system. Left: A (the template's move) and section D. Written 2026-12-30 in the Single Use Landing Pages project (Karl asked for a plan and a prompt). To use it, paste everything below the line into a new MNGWebDesignSystem session.

---

The Single Use Landing Pages rebuild is done. Karl approved five flows, all on the Single-Use Page template and in the flow format: Activate Subscription, Maintenance, Newsletter (with the individual sign-up samples), Update Payment Method and Email Opt-Out.

Along the way, some parts were built from design system pieces but aren't components yet. Others are components that are still local to Single Use Landing Pages. This session turns the right ones into MNG Web Design System components.

Follow `CLAUDE.md` and the status doc as usual. These rules matter most here:

- **Proposals first.** New components and new variants go in the main library on their own proposal page until Karl approves them ("Product work stays in the product's file"). Draw any choices Karl has to make in Single Use Landing Pages, not in the main library.
- **Moves.**
  - Never move components between files yourself. Karl cuts and pastes, then publishes with "Move to this file" so instances stay linked.
  - Every move needs Karl's go-ahead (the move exceptions in `CLAUDE.md`).
- **Values.**
  - Use tokens, on the 4 / 8 grid.
  - UI text line height is 133%.
  - Text uses Noto, and buttons use Title Case.
  - Report contrast for every text color you set.
  - Never stretch a logo or an image; crop it.
- **Pop-ups and messages.** Pop-ups are the Modal, never a Message box. A Message box is always an in-line message (Karl, 2026-12-30).
- **Specs.**
  - Each component gets a Figma spec, a Dev Mode description and Gherkin in the black box.
  - Then export it (`EXPORT-STANDARD.md`), add it to the Claude design system, and update the status doc.
  - Commit messages for Claude design system changes name the component, for the weekly update to Seth.

Source file: **Single Use Landing Pages** `5slzjnFAnyGRi0UXS8xbIW`.
- The page **Single-Use Page Components** has the local sets and the "To become components (not built yet)" lists (`2952:508190`).
- The flows show every part in use.
- The behavior of each flow is in `components/landing-pages-gherkin.md`, and in Figma beside each flow.

## Step 0: ask Karl first (one AskUserQuestion, before building anything)

1. **Local sets: move or keep?** The project rule (Karl, 2026-12-14) says no component stays local to Single Use Landing Pages. `CLAUDE.md` (2026-12-18) says product work stays in the product's file. Ask which applies:
   - to the Single-Use Page template (A below);
   - to the five Activate Subscription parts (B).

   The recommendation:
   - Move the template, since every single-use page uses it.
   - Keep the Activate Subscription parts local; they are one flow's screens.
   - Keep Verify Email local too. It wraps the library's Form Field Assembly / Verification Code with one flow's text.
2. **Photo With Caption: where does it live?**
   - Option 1: the main library. Single-use pages are outside the WordPress content area, the same reason the account atoms moved there.
   - Option 2: WordPress Elements, next to Figcaption.
3. **Email Preference Card and Toggle Row: main library or Reader Dashboard v2.0?** The Reader Dashboard's Notifications page has the same idea in older parts. The recommendation is the main library, with the Reader Dashboard switching to it later.
4. **Order of work.** The recommendation is the order below.

## A. Single-Use Page template (exists; move to the main library if Karl agrees)

Four sets on Single Use Landing Pages › Single-Use Page Components:

| Set | Node | Key |
|---|---|---|
| Single-Use Page | `2902:347032` | `e8a76b7d6381b21d1bb726a8551f61f4d46f7b2e` |
| Single-Use Page / Header | `2902:346817` | `d5341d75bd82ac29350b2d74ec1dd67f417a0b90` |
| Single-Use Page / Card | `2902:346769` | `c672a660a0b3046fc93955c7d662f6c9c7ec8f2d` |
| Single-Use Page / Bottom | `2902:346843` | `e61b3a75c0645e9e60ff1a10c32552b0efef246e` |

- **What it is:** the content column of a single-use page. It sits in the Page Body Templates slot under the Masthead (Page = Basic): message, header, cards and bottom. The decisions behind it are in `components/landing-pages-templates.md`.
- **Unpublished change:** Header Align = Center has the icon beside the title, on its first line. Karl needs to publish Single Use Landing Pages before the move.
- **After the move:**
  - Give it a documentation container in white format, with a `color/gray/500` stage.
  - Add Gherkin for its slots and sizes.
  - Export it and add `SingleUsePage` to the Claude design system.
- **New variant (proposal): Layout = Side column.** For the Morning Memo sample (Newsletter page, `2941:428507`).
  - The column on the left is 626 wide.
  - A 400-wide column on the right holds the photo and caption and fills the full height of the column.
  - The gap between them is 48.
  - Desktop only; Fold stacks the photo under the card.
  - Today it's drawn by hand, as "Two columns" in the Main4 slot.

## B. Activate Subscription parts (exist; keep local unless Karl says move)

All five are on Single-Use Page Components:

- Account Panel `2941:54025`
- Create Login `2941:54523`
- Verify Email `2941:54644`
- Find Subscription `2941:54729`
- App Onboarding `2941:54835`

If Karl keeps them local, there is no work here. Note the decision in the status doc.

## C. New components (not built yet; proposal page in the main library)

Build each from library components. The examples in Single Use Landing Pages are drawn from frames.

1. **Benefit List.**
   - A list of short benefit lines, each with an icon beside it.
   - The icon sits in a box one line tall, on the line's first row (the icon rule).
   - Default icon: `checkmark3` from Icons. The prototype's trophy isn't in the set.
   - Text is 14 SemiBold at 133%.
   - Items: 1 to 5.
   - Example: Morning Memo card (`2941:428507` Desktop, `2941:428138` Fold), frame "Benefits (icons + lines; no component yet)".
2. **Fine Print.**
   - A 12 / 133% paragraph that can hold inline **Hyperlinks** in sentence case, for example "By signing up, you agree to our Terms of Use and Privacy Policy…".
   - Today the links are styled text: Morning Memo, Activate Subscription's Create Login, and the checkout terms.
   - Check the links' contrast and the 1px bottom border.
3. **Photo With Caption** (home from step 0).
   - One photo with WordPress Elements' **Figcaption** under it (set key `ee4fb85a14745b88a61ede98bc90605158d1c98a`).
   - The photo always fills its frame and is cropped, never stretched.
   - Ratio property: 16:9, 4:3, 1:1, and Fill height for the side column.
   - Example: Morning Memo, frame "Photo with caption".
4. **Toggle Row** (home from step 0).
   - A list name, then an optional info icon, then a **Toggle Switch**.
   - The info icon opens the design system **Toggletip** (key `3b77ac52d1ffcf0788ca373de35ae65bd3c076e9`) with the list's description.
   - Optional description line: 12px, with bold "Important Account Emails:" where needed. This covers "Unsubscribe from all emails" and the pause option.
   - The whole row is the toggle's label: the name is the accessible name, and the description is its description. Write this in the Gherkin.
   - Sizes: Desktop 16px name, Mobile 14px.
   - The Toggle Switch's 64 × 40 target stays.
   - Example: Email Opt-Out v3 › 3 · Manage other lists (Desktop `2948:493136`, Fold `2948:492586`), frames "List row · …".
5. **Toggle Group.**
   - A heading (16 Bold) and its Toggle Rows. The examples are Newsletters, e-Notify and Promotions.
   - Optional divider above, for the "Unsubscribe from all" block. It uses the Card's border variable.
   - Example: same screens, frames "Group · …".
6. **Email Preference Card** (home from step 0).
   - The email's own list: list image (cropped, 4px corners), list name (18 Bold Desktop, 16 Fold), and Toggle Switch with its status under it ("Subscribed", "Unsubscribed" or "Paused", 12px).
   - Optional button row under it for the future pause option, "Take A Break For [Timeframe]": Button Primary, hugging its label, centered.
   - Example: Email Opt-Out v3 › 1 (`2948:492262`), frame "This list"; 12 for the pause button.

**Not a component:** "Log in for more options" is a sentence with a Hyperlink in it. Add one line about it to Hyperlink's guidance; there's nothing to build.

## D. When each one is approved

1. Karl publishes. In Single Use Landing Pages, accept the update.
2. Swap the frames on the flow screens for the new components (Email Opt-Out, Newsletter, and any others that use them). Check the screens by eye after accepting, as the note in `components/landing-pages-to-do.md` says.
3. Take the item off both "To become components" lists: the one on the components page and the row at the bottom of each flow.
4. Update `components/landing-pages-component-inventory.md` and `components/landing-pages-to-do.md`.
5. Mark this prompt **Done** with the date.

## E. Copy rule change (Karl, 2026-12-30)

"Error lines start 'Please try again…'" is not a rule for every error line. Only the two log-in error lines start that way, and other errors are written for their case. `CLAUDE.md` is already updated. Make the same change in the other two places that hold the copy rules:
- the main library's **Voice, Copy, Naming** page, "Words in components" (`8028:25808`);
- the Claude design system's Overview, "Words in components" (`scripts/claude-design-system/src/README.md`). Republish it, following the Updated-date rule.
