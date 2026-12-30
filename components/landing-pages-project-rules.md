# Single-Use Landing Pages, Refinement, and Component Creation: project rules

> **Started 2026-12-14** (Karl). **Updated 2026-12-14** for Karl's scope decisions: new dated pages above a divider, the opt-out page owned by the Email Options file, no live-site checks for now, no pin on Account Selector Feat., and local components moving to the main library. How this project works. The repo-wide rules in `CLAUDE.md` still apply; this file only adds what is specific to this project. Change a project rule here.

## Goal

Review every in-scope page and component in the two Figma files below, bring them into line with each other, swap in existing MNG Web Design System components, and refine the user flows the pages show. **Avoid creating new components.** Anything that needs one is written down in the inventory (`components/landing-pages-component-inventory.md`, "To create") and built later, in the design system, once Karl approves it.

## Files

| Role | File | fileKey | Access in this project |
|---|---|---|---|
| Work file | Single Use Landing Pages | `5slzjnFAnyGRi0UXS8xbIW` | write (in-scope pages only) |
| Reference file | Email Options for Non-Registered Users | `CvIMbKFlZ68vEGaBRzQ3g6` | read; Email Opt-Out Page v2 stays there as the earlier version (Karl, 2026-12-29) |
| Library | MNG Web Design System (main library) | `jFHYqhZbJjvWQmDI4myCsd` | read-only until a component is approved for building |
| Library | WordPress Elements | `b1iZxkFwtAYq9rElmnCAzd` | read-only |
| Library | Reader Dashboard v2.0 | `PhXogWaQcnNSnQqxyRu4b2` | read-only until a component is approved for building or refinement |

- **Account Selector Feat. is never a write target or a pin in this project** (Karl, 2026-12-14). Don't write to it unless the work is on the Account Selector feature itself.
- **One write file at a time.** Before writing, Claude names the file, pins it (`figma_navigate`, `lock: true`) and checks the pin with `figma_list_open_files` before each batch. Reads from other files use `figma_execute` with `fileKey`, which doesn't move the pin.
- **Update (Karl, 2026-12-30): the Single-Use Page template moves now; the five Activate Subscription parts stay local for the moment and are reviewed one by one as the work gets to them.** The rule below is the goal.
- **Local components move to the main library** (Karl, 2026-12-14): no component stays defined in Single Use Landing Pages or Email Options for Non-Registered Users. This is Karl's go-ahead under `CLAUDE.md` (Figma files, "Any other move needs Karl's go-ahead"). Claude can't move components between files: Karl cuts and pastes each set into the main library and publishes with "Move to this file", so instances stay linked. Before a move, Claude settles duplicates (only one copy moves; the others are swapped to it) and swaps local copies of Reader Dashboard atoms back to the library instead of moving them. The move list is in the inventory, §6.

## Scope (Karl, 2026-12-14)

- **Single Use Landing Pages: every page is in scope.** Activate Subscription (2026.08.12) is mined for useful pieces while v2 is refined into **Activate Subscription v3**.
- **The opt-out page is rebuilt in Single Use Landing Pages** (Karl, 2026-12-29: "instead of doing this work on the email opt-out page, version 2, let's move [it] to the single-use landing page file, or just rebuild it there"): page **Email Opt-Out v3**. Email Options for Non-Registered Users keeps Email Opt-Out Page v2 as the earlier version; since 2026-12-30 every page there is marked OUT OF DATE with a link here, its instances are detached and its library is to be unpublished (Karl). *Before 2026-12-29:* **Email Options for Non-Registered Users: only Email Opt-Out Page | 2026.06.04 (E1) is in scope.** The file owns the opt-out page. Its refined copy is made there, and the "pause your emails" idea from Enhanced Unsubscribe Page | 2026.02.23 can be brought into it. Nothing else in that file is touched. Its other pages' old `InLineMessage` instances are handled by the `InLineMessage` migration, not this project.
- The Single Use Landing Pages Overview links to the opt-out page instead of carrying its own copy of the flow.
- Out-of-scope pages aren't edited, audited or reported on.
- **No live-site checks for now** (Karl, 2026-12-14): these pages aren't in production yet. Specific components can still be checked when it helps.

## Pages and dates (Karl, 2026-12-14)

- Work is never done on the original pages. Each page gets a new copy named with its next version and the date: `<Page name> v2 | YYYY.MM.DD` (v3 for Activate Subscription).
- New pages sit at the top of the page list, above a divider page (`----------`); the originals stay below it, unchanged.
- **Whenever a page is updated, its date in the page name changes to that day's date.**
- Page wrappers on the new pages are updated to the current ones.

## How components are handled

Order of preference for every element on an in-scope page:

1. **An existing MNG Web Design System component** (main library), current version.
2. **An existing WordPress Elements component** (Masthead, Footer, page parts).
3. **An existing Reader Dashboard v2.0 component**: allowed for now, logged in the inventory as "Reader Dashboard", with whether it should be built or refined there or brought into the main library.
4. **Nothing fits**: leave the element as it is, log it under "To create" with what it does, where it's used, and the nearest existing component. Don't build it in this project's files.

Also:

- Deprecated components (`Form Field OLD`, `ModalsCenter (OLD, don't use)`, the old `InLineMessage`) are swapped for their replacements (`Form Field`, `Modal`, `Message box` / `InLine Panel` / `Status Notice`).
- Local components in the work files (for example `EmailOptions`, `DigiSubActivation`, `NewsletterManagement`) are listed in the inventory. Each is either replaced by library components, or logged under "To create" if it should become a library component.
- Components from any other library (not the main library, WordPress Elements or Reader Dashboard v2.0) are logged in the inventory under "From outside the libraries".
- Swaps keep the page's content (text, states, which variant is shown). Where the library component can't show the same thing, Claude either swaps and lists the difference for Karl's review, or, if a swap would lose content, leaves the old component and lists it for review (Karl, 2026-12-14: "If any of this stuff looks like it doesn't match, then let's review it each one specifically").
- Reader Dashboard components are reviewed one at a time as the work reaches them.
- Typos are fixed wherever they're found on in-scope pages.
- **Templates:** there's no template yet. One goal of the project is to compare all the pages and arrive at one template, or as few as possible.

## Review frames (Karl, 2026-12-29)

- Labels above the screen mockups (a set's title, each row's label) are **white**, so they read on Figma's dark canvas.
- A screen with a modal, or a short page whose point is at the top (a message above the content), is shown as **one viewport**: Fold 340 × 882, Desktop 1280 × 960, clipped. Long screens show the whole page.

## Stand-alone links (Karl, 2026-12-28)

- A stand-alone Button Linkstyle on a single-use page ("Manage A Different Account", "Return To Homepage", "Resend Email (3:21)") **hugs its text** and is **centered by its container**; never set it to Fill. Button Linkstyle's no-icon label is right-aligned so it stays right-aligned in Reader Dashboard v2.0, where many instances fill their row and sit on the right: the library component doesn't change.
- The container around a centered link has equal left and right padding, so the link sits exactly in the middle (Single-Use Page / Bottom's slot centers its content).

## Flows

- Each flow is listed in the to-do with its steps, entry points and end states.
- Refined flow behavior is written in Gherkin, following `CLAUDE.md` ("Behavior specs: Gherkin").
- Flow changes that change what the reader sees or does need Karl's approval before they're drawn.

## Tracking

| What | Where |
|---|---|
| Page and component inventory, sources, "To create", "From outside the libraries" | `components/landing-pages-component-inventory.md` |
| Work to do and done | `components/landing-pages-to-do.md` |
| Drift: inconsistencies between pages, and between the pages and the design system | `components/landing-pages-drift.md` |
| Bugs: broken, detached or missing instances, wrong links, broken prototype connections | `components/landing-pages-bugs.md` |
| Gaps between design and the live sites | `design-vs-production.md` (repo rule), with a pointer from the drift list |
| Page template proposal | `components/landing-pages-templates.md` |
| Project status | One line in `MNG-Web-Design-System-Status.md` when status changes |

## Standing repo rules that matter most here

- Text is Noto Sans or Noto Serif. Button labels are Title Case, except the social sign-in buttons.
- Values sit on the 4 / 8 grid and use tokens. Text passes WCAG AA, and Claude reports contrast whenever it changes text or the color behind it.
- Links use `color/theme/primary`, or `color/theme/primary-dark` on `gray/600` containers.
- Icons beside text sit centered on the first line.
- Screen size, kind of device and input are separate properties.
- When a live check is needed, it covers all 6 review sites. Claude never resizes the window and never enters credentials.

## Type (2026-12-24)

- Type for these pages comes from the design system. **The Blocks type set** (styles, line heights, and the rule that line heights are ratios, not on the 4 / 8 grid) lives in one place: `tokens/typography/blocks-type-set.md`. This project applies it; questions and gaps go into that file's "Open questions", and only a MNGWebDesignSystem session changes the set.

## Page names (Karl, 2026-12-29)

- When we change a page in Single Use Landing Pages, its date changes to that day (`Name | YYYY.MM.DD`), as we go.

## Pop-ups are Modals; Message boxes are in-line (Karl, 2026-12-30)

- A message that pops up over the page is the design system **Modal** on its own: its title (with an icon where it helps), its body text, Button Close and the footer link. Never a Message box over the overlay, and never a Message box inside the Modal.
- A **Message box is always an in-line message**, in the page (Placement = Page or Header). Every page and screen in Single Use Landing Pages.

## Notes on the left (Karl, 2026-12-30)

- In the flow sections, a row's yellow notes sit in a column on the left (x 100, top-aligned with the row's screens, 24px apart), and the screens start to their right. Notes that explain an arrow stay under that arrow.
