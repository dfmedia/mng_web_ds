# GuteScootinBoogie: to-do list

> **Started 2026-11-25** (Karl). The to-do list for cleaning up the MNG Web Design System and building the new design system from it.
> Lives in `mng_web_ds/gute-scootin-boogie/` for now; it moves to its own repo when that starts. Written to stand on its own: every item carries what someone needs to pick it up without the old repo.

## How to use this list

- One item per component or piece of work, in the **To do** section, newest at the bottom.
- Each item says what it is, where it lives today, what's decided, and what's left. Links to the old repo are for history only; copy anything the new project needs into the item.
- When an item is done, move it to **Done** with the date and one line on what changed.
- Dates are YYYY-MM-DD. Names follow the source: Figma names in Figma, `CodeName` in code.

## Where things live today (2026-11-25)

| What | Where |
|---|---|
| Figma: main library (MNG Web Design System) | file key `jFHYqhZbJjvWQmDI4myCsd` |
| Figma: WordPress Elements (page templates, Masthead, Blocks) | file key `b1iZxkFwtAYq9rElmnCAzd` |
| Repo (tokens, exports, docs) | https://github.com/dfmedia/mng_web_ds |
| Claude design system (React components built from the exports) | https://claude.ai/artifact/RKJ37zyXP7Wcvm1SDU7nzz, source in `mng_web_ds/scripts/claude-design-system/` |
| Component exports (spec, tokens, previews) | `mng_web_ds/components/<layer>/<slug>/` |
| Figma: Newspaper Logos, Favicons, User Pics (the `Logo` component) | file key `oXaN4tEoa4GsH4x7kWpAFZ` |

## References

- [WordPress Gutenberg](https://wordpress.org/gutenberg/): the WordPress block editor.

## To do

### 1. Blocks Footer (`BlocksFooter`)

**What it is:** the future site footer: the production Footer's link groups, legal bar and Subscribe Now button, plus a **Stay Informed** email signup. A new design with no production reference yet, so every value is a token.

**Where it lives today**
- Figma: WordPress Elements ▸ Homepage ▸ Blocks, component set `801:1755` (5 variants, `Device` = XS-Fold 340, SM-Mobile 360, MD-TabletV 768, LG-TabletH 1024, XL-Desktop 1280); documentation container `3682:22095`, with the spec and the Gherkin box. Was named Footer_w_signup until 2026-10-30.
- Export: `mng_web_ds/components/wordpress/blocks-footer/` (spec `.md`, `.tokens.json` with 529 tokens, previews), last exported 2026-11-24.
- Code: `BlocksFooter` in the Claude design system (since 2026-11-24), built on the shared Footer layout (`footerView` in `components/Footer/component.js`).

**Decided**
- Spacing: 8px (`spacing/100`) page gutter below 640px and 16px (`spacing/200`) link spacing (the production Footer has 10px and 15px).
- Layout by width:
  - 1040px and up: [Subscribe, Marketplace] | [Stay Informed, About] | [Advertising] | [Contact, Partners] | [Subscribe Now]
  - 800–1039px: [Subscribe, Marketplace] | [Stay Informed, About, Advertising] | [Contact, Partners, Subscribe Now]
  - 640–799px: [Subscribe, Marketplace, Stay Informed, About] | [Advertising, Contact, Partners, Subscribe Now]
  - Below 640px: Stay Informed first, then the link groups as accordion rows (headings are buttons with `aria-expanded`), then Subscribe Now full width.
- Stay Informed: a 2px rule, the heading, then the Email Address Form Field (mail icon, placeholder `email@address.com`) 4px (`spacing/050`) below the heading.
- Behavior (Gherkin in Figma and in the Claude system's notes): the Terms and Conditions show only once the reader starts the form.

**To do**
- [ ] Design the **Terms and Conditions** for Stay Informed (Figma has none; the code shows a checkbox with sample text, "I agree to the Terms of Use and Privacy Policy.", once the reader starts the form).
- [ ] Design a **sign-up button**, or decide that Enter alone submits (Figma has none; the code submits on Enter and passes the email to `onSignup`).
- [ ] Fix the email field at 1040px and up: the column is 214px, so the placeholder is cut off ("email@address.c…"). Options: a shorter placeholder, a wider column, or the field spanning two columns.
- [ ] Decide where it ships first (no production site uses it yet), then check it against that site.
- [ ] Bring it into the new design system: component, tokens, spec and Gherkin, with the items above settled.
- [ ] Bring in each atomic element below first; Blocks Footer is assembled from them.

### Blocks Footer: atomic elements

Every element Blocks Footer is built from, as found in all 5 Figma variants on 2026-11-25. Library components come from the main library; the rest are drawn inside Blocks Footer itself.

#### 1.1 Form Field (library component)
- **Used as:** the Stay Informed email field. `Size=Desktop` (56px input) at 640px and up, `Size=Mobile` (40px input) below; `State=Blank`. Label "Email Address" (Noto Sans Regular 14, `color/gray/min`), placeholder `email@address.com` (Noto Sans Regular 18 Desktop / 16 Mobile, `color/gray/200`), left icon `email`, reserved error row (Noto Sans Regular 18 / 16, `color/feedback/high-error`).
- **Where:** main library, Form Fields page, set `6963:6863`; code `FormField`.
- [ ] Decide whether the footer keeps the reserved error row (it adds empty space under the field) and what the error says (an invalid email).
- [ ] Placeholder cut off in the 214px column at 1040px and up (see item 1).

#### 1.2 Icons: `email` and `arrow-down` (library component)
- **Used as:** `email` in the Form Field's left icon frame; `arrow-down` as the accordion chevron on each group heading below 640px.
- **Where:** main library, Icons set `4693:5`; icon font names in `tokens/icons/icons.json`; code `Icon`.
- [ ] Below 640px, decide whether the open accordion row turns the chevron (`arrow-up`, or a rotation); Figma draws closed rows only.

#### 1.3 Button Primary (library component)
- **Used as:** Subscribe Now. `Icon=None, State=Default`, label uppercase Noto Sans Bold 16 `color/gray/max` on `color/theme/primary`. Hugs its label at 640px and up; full width below.
- **Where:** main library, Buttons page, set `5328:15928`; code `ButtonPrimary`.
- [ ] Every variant uses `Breakpoint=Desktop`, even below 640px where the button is full width; switch those to `Breakpoint=Mobile` or note why not.

#### 1.4 Logo
- **Used as:** the newspaper logo at the top left (240px wide at 640px and up; centered below).
- **Where:** drawn in Blocks Footer as loose vector artwork ("Logo Artwork", 235 × 48, the placeholder Fakeville logo), not the `Logo` component (Newspaper Logos, Favicons, User Pics, file `oXaN4tEoa4GsH4x7kWpAFZ`). Code: the Footer's logo slot (`logo` prop, placeholder by default).
- [ ] Swap the vectors for an instance of the `Logo` component, so each market's logo drops in.

#### 1.5 Group divider
- **Used as:** the 2px `color/gray/min` rule above every link group and above Stay Informed (38 across the 5 variants).
- **Where:** drawn in Blocks Footer as vectors named "Divider".
- [ ] Make it a shared element (a Divider component or a token-backed border on the group), so it isn't redrawn 38 times.

#### 1.6 Group heading
- **Used as:** each link group's title and "Stay Informed": Noto Sans Bold 16, uppercase, `color/gray/min`. Below 640px it's the accordion button.
- **Where:** text in Blocks Footer.
- [ ] Make it a text style (or token set) shared with Footer.

#### 1.7 Footer link
- **Used as:** every link in the groups: Noto Sans Regular 16, `color/gray/min`, 16px (`spacing/200`) apart.
- **Where:** text in Blocks Footer.
- [ ] Capitalization is mixed: some links are forced to Title Case ("Member Services"), others keep their own ("Place a Real Estate Ad", "About Southern California News Group"). Pick one rule.
- [ ] Hover, focus and visited states aren't drawn.

#### 1.8 Legal bar
- **Used as:** the bottom row ("Footer Bottom"): a 1px `color/gray/min` rule above it, then the legal links (Copyright, Privacy Policy, Terms Of Use, Accessibility, Cookie Policy, Arbitration, Powered By WordPress.com VIP, Do Not Sell My Info) in Noto Sans Regular 16, Title Case, `color/gray/200`; centered and wrapping at 640px and up, stacked below.
- **Where:** frame in Blocks Footer; it also carries a hidden `color/gray/max` fill.
- [ ] Remove the hidden fill or decide the legal bar's background.
- [ ] Title Case mangles names ("WordPress.Com VIP", "Terms Of Use"); decide the case rule with the links (1.7).

#### 1.9 Footer background
- **Used as:** the whole footer's fill, `color/gray/600` (#f1efeb).
- **Where:** the variant frames.
- [ ] Confirm `color/gray/600` against the production Footer before building.

#### 1.10 Stay Informed group (assembly)
- **Used as:** divider (1.5) + heading (1.6) + Form Field (1.1), 4px (`spacing/050`) between them; Terms and Conditions and a sign-up button still to design (item 1).
- **Where:** frame "Group - Stay Informed" in each variant; code: the signup form inside `BlocksFooter`.
- [ ] Build it as its own assembly, so it can be reused outside the footer.

### 2. Gift article modal redesign

**What it is:** the "Gift this article" panel a subscriber opens from the share bar's Gift button: how many gift articles are left this month, the article being shared, Copy Link, and sending the link by email. Added 2026-12-10 (Karl).

**When:** after the Reader Dashboard components are finished (Karl, 2026-12-10). Not before.

**Where it lives today**
- Figma: MNG Web Design System (main library, file key `jFHYqhZbJjvWQmDI4myCsd`) ▸ Modal Panels ▸ **Frame 12995** (`5710:6841`): three rows of layouts (Copy the link, link copied, logged out / non-subscriber), each as an older "Share Dialog" drawing beside ModalsCenter instances at 559 and 340px; two rows are marked NOT COMPLETED, plus an older typography and spacing spec (Droid Serif titles, 36px gray close circle).
- Production: the digisubs plugin's share panel, `#article-share-modal-container` (16px padding, 16px between items) inside the digisubs modal (`.digisubs-modal-skin`: white, 1px black 15% border, 8px corners, `0 8px 16px 0` black 20% shadow), same CSS on all 6 review sites (checked 2026-12-10). Viewing it needs a logged-in subscriber (Karl logs in).
- History: status open item 21 in `mng_web_ds/MNG-Web-Design-System-Status.md`.

**Decided**
- It uses one of the design system's modal variants (Karl, 2026-12-10). Where it sits on screen (centered or elsewhere) isn't decided.
- *2026-12-14 (Karl):* still on the list, after the Reader Dashboard work. Build it on the **Modal** component (main library, Modal Panels, set `7913:16851`: sticky header with optional subtitle, Body = Plain or Panel, optional Message box and Form Field, footer with link above / Button Primary / link below). ModalsCenter, which Frame 12995's layouts use, is OLD and no longer in the repo or the Claude design system.

**Left to do**
- [ ] Pick the Modal variant (Body, scroll states) and its placement.
- [ ] Redesign the content (counter, article, Copy Link, email form, logged-out and non-subscriber states) on current components: Noto Sans only, Title Case button labels, links in `color/theme/primary`.
- [ ] Check it live, logged in, on the 6 review sites; log differences in the drift doc.
- [ ] Spec with Gherkin, export, and build it in the Claude design system.

### 3. Loading timeouts: how long, and a "Still working…" step

**What it is:** how long a loading animation waits before it gives up and shows an error. What happens on a timeout is decided; how long each kind of wait gets isn't. Added 2026-12-23 (Karl), from the 2026-11-25 Password Requirement / Loading Animation session.

**Where it lives today**
- Figma: MNG Web Design System (main library, file key `jFHYqhZbJjvWQmDI4myCsd`) ▸ **Loading Animation | 2026.11.25** ▸ Spinner Container (`7682:25714`) and Newspaper Pulse Container (`7715:26486`): a "Timeout" spec line and a "The wait times out" Gherkin scenario in each.
- Figma: same file ▸ Embedded Login | 2026.11.20 ▸ "Panel loading screen" block (`7686:25926`): the same spec line and scenario for the panel version.
- Repo: `components/core/spinner/` (registry rule "Timeout"); Claude design system `Spinner` notes (the Spinner has no timer of its own; the page that shows it handles the timeout).

**Decided** (Karl, 2026-11-25)
- On a timeout, an error message (InLineMessage, Priority=High) replaces the spinner or the newspaper. The reader can try again or go back to something else (in a panel: close it), and the message suggests reloading the page if it keeps happening.
- The spinner shows as soon as loading starts, with no delay.
- The specs say the timeout length "is set per request" for now.

**Open questions**
- [ ] **How long before a timeout?** Suggested (Claude, 2026-11-25; common practice, not checked against production or with engineering):
  - **15s** for the Spinner: content areas and buttons (articles, saved items, form submits). People's attention holds for about 10 seconds (Nielsen's response-time limits); 15s gives slow mobile connections a chance.
  - **20s** for the panel loading screen: subscription status after log in, checkout offers (outside systems, often slower).
  - **60s** for purchases, new starts and Apple Pay. The charge may still go through after a timeout, so the error should say something like "We're still confirming your payment. Check your email or account before trying again", and engineering must make sure a retry can't charge twice.
- [ ] **Add a "Still working…" step?** After about 8–10 seconds, change the message to "Still working…" (or similar) before the error appears. It reassures people during slow-but-fine waits. Not decided (Karl chose "decide later" on 2026-11-25).
- [ ] **Check with engineering** that the lengths work for the systems behind each wait, especially checkout and payments.

**Left to do** (once the questions are answered)
- [ ] Put the lengths (and the "Still working…" step, if chosen) in the Spinner and Newspaper Pulse spec lines and Gherkin, and in the Embedded Login panel loading screen.
- [ ] Re-export the Spinner, update the Claude design system's `Spinner` notes, and republish.

### 4. Newspaper logos (`Logo`)

**What it is:** every market's newspaper logo as one Figma component, so any design can drop in the right logo for any site. Added 2026-12-23 (Karl), from the logo work of 2026-10-08 to 2026-10-30.

**Where it lives today**
- Figma: Newspaper Logos, Favicons, User Pics (file key `oXaN4tEoa4GsH4x7kWpAFZ`), page `339:2`, section "Logo | 2026.10.08", component set `389:385`. Properties: `Publication` (the 97 color-token markets plus Fakeville Daily News, the mock-up brand) × `Layout` (Horizontal, Stacked, Lettermark; Fakeville also has Stacked Tall) × `Color` (Light = black ink, Dark = white ink, Color = brand color). 885 variants: 538 official logos, 347 placeholders. Default: Fakeville Daily News, Horizontal, Light.
- Source artwork: Marketing's Google Drive folder "Completed Market Logos" (owner Kristen Althoff). The Drive connector can't read it; Karl downloads it as a zip.
- Repo: `mng_web_ds/logos/` holds horizontal black and white SVGs only (124 publications, built by `scripts/logos-export/build-logos.py`), plus `logos/missing-logos.md`, the per-publication list of what's missing and why.
- History: status open item 10 in `mng_web_ds/MNG-Web-Design-System-Status.md`.

**Decided (Karl, 2026-10-30)**
- **Official artwork only.** Every logo is the Drive artboard imported as is: its "Art" layer, the paste-board background removed, cropped to the logo, scaled to 64px tall (Horizontal) or 128px (Stacked, Lettermark). Never redrawn, recolored, or copied from art already in Figma. Nothing is invented.
- **Which file:** Horizontal comes from `<ABBR>_PageSuite.ai` (artboard 2), in whatever ink it's drawn in. Its other ink and its Color version come from `<ABBR>_LogosMaster.ai` (artboards 3 / 6 / 9) only when the LogosMaster Main Logo matches the PageSuite logo (a #000 vs #141414 ink difference counts as the same). Stacked and Lettermark come from LogosMaster: black 4 / 5, white 7 / 8, color 10 / 11 (The Baltimore Sun: 5 / 6 and 8 / 9). Dark is always the official white artboard.
- **No file = magenta box:** an empty rectangle with an 8px inside stroke in `#ff00ff`, the size of that market's logo in the same layout (or the column's typical size); its variant description starts with "PLACEHOLDER". Unusual official art (embedded photos, image traces, alternate lockups) goes to Karl before it's used. Longmont Times-Call, Woodland Daily Democrat and St. Paul Pioneer Press color art: not used for now.
- **Figma only for now:** the stacked, lettermark, white and color logos come to the repo and the Claude design system once more of the missing artwork arrives.
- Each variant's description names its source file and artboard. The component nodes are kept when artwork is swapped, so instances stay linked.

**Left to do**
- [ ] Ask Marketing (Kristen Althoff) for the missing files, using `logos/missing-logos.md` (343 market slots): everything for 14 publications; a LogosMaster file for Akron News-Reporter, Julesburg Advocate, San Gabriel Valley Tribune and Monterey Herald; color artboards for about 57 LogosMaster files that stop at artboard 8, the empty color artboards (Chico Enterprise-Record, Orlando Sentinel, The Press Democrat, Sentinel & Enterprise) and the missing color layouts (Hartford Courant, New York Daily News, Mount Pleasant Morning Sun, Lowell Sun, Eureka Times-Standard, Delaware County Times); clean vector color logos for Longmont, Woodland and St. Paul.
- [ ] When files arrive: download the Drive folder again, import each new artboard as is into its variant (keep the node), check it against the artboard, and update `logos/missing-logos.md` and the status doc.
- [ ] Make the import repeatable: the Drive-to-Figma import used on 2026-10-30 ran from temporary session files and isn't in the repo. Add it to `scripts/logos-export/` (pdftocairo on the "Art" layer, crop, Figma SVG import, render check) before the next round.
- [ ] Bring the stacked, lettermark, white and color logos into `logos/` and the Claude design system (after more artwork arrives).
- [ ] Confirm the name for mainlinemedianews.com: the color tokens say "Main Line Media News", the artwork reads "Main Line Times & Suburban".
- [ ] Usage rules: clear space, minimum size, and header logo heights per breakpoint (measure on the 6 review sites, then tokens).
- [ ] Favicon and app icon, and the print masthead, from the LogosMaster files.
- [ ] Decide whether the component gets a copy in the main library (components are never moved between files) and add the 41 non-token publications in `logos/` if they're needed.
- [ ] Compare the WordPress Elements Masthead's logo artwork (`456:2572`) with the official files.
- [ ] Blocks Footer uses loose Fakeville vectors instead of this component; see 1.4.

## Done

_Nothing yet._
