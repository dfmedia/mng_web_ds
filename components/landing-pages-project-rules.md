# Single-Use Landing Pages, Refinement, and Component Creation: project rules

> **Started 2026-12-14** (Karl). How this project works. The repo-wide rules in `CLAUDE.md` still apply; this file only adds what is specific to this project. Change a project rule here.

## Goal

Review every in-scope page and component in the two Figma files below, bring them into line with each other, swap in existing MNG Web Design System components, and refine the user flows the pages show. **Avoid creating new components.** Anything that needs one is written down in the inventory (`components/landing-pages-component-inventory.md`, "To create") and built later, in the design system, once Karl approves it.

## Files

| Role | File | fileKey | Access in this project |
|---|---|---|---|
| Work file | Single Use Landing Pages | `5slzjnFAnyGRi0UXS8xbIW` | write (in-scope pages only) |
| Work file | Email Options for Non-Registered Users | `CvIMbKFlZ68vEGaBRzQ3g6` | write (in-scope pages only) |
| Library | MNG Web Design System (main library) | `jFHYqhZbJjvWQmDI4myCsd` | read-only until a component is approved for building |
| Library | WordPress Elements | `b1iZxkFwtAYq9rElmnCAzd` | read-only |
| Library | Reader Dashboard v2.0 | `PhXogWaQcnNSnQqxyRu4b2` | read-only until a component is approved for building or refinement |

- **One write file at a time.** Before writing, Claude names the file, pins it (`figma_navigate`, `lock: true`) and checks the pin with `figma_list_open_files` before each batch. Reads from other files use `figma_execute` with `fileKey`, which doesn't move the pin.
- Other projects pin their own files (Account Selector Feat. was pinned on 2026-12-14). Claude doesn't take a pin from another project's file without saying so.
- Never move components between files (`CLAUDE.md`, Figma files). A Reader Dashboard component that belongs in the main library is moved by Karl with cut and paste and "Move to this file".

## Scope

- Karl decides which pages are in scope. The decision is recorded in the inventory, page by page, with the date.
- Out-of-scope pages aren't edited, audited or reported on.
- Older dated versions of a page (for example Activate Subscription 2026.08.12 next to v2 2026.08.18) are out of scope unless Karl says otherwise; the newest version is the one refined.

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
- Swaps keep the page's content (text, states, which variant is shown). If a swap would change what the reader sees, log it in the drift list and ask Karl first.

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
| Project status | One line in `MNG-Web-Design-System-Status.md` when status changes |

## Standing repo rules that matter most here

- Text is Noto Sans or Noto Serif. Button labels are Title Case, except the social sign-in buttons.
- Values sit on the 4 / 8 grid and use tokens. Text passes WCAG AA, and Claude reports contrast whenever it changes text or the color behind it.
- Links use `color/theme/primary`, or `color/theme/primary-dark` on `gray/600` containers.
- Icons beside text sit centered on the first line.
- Screen size, kind of device and input are separate properties.
- Live-site checks cover all 6 review sites. Claude never resizes the window and never enters credentials.
