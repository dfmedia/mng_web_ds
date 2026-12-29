# Prompt for the MNGWebDesignSystem project: finalize the Eyebrow, fix the House Number + Zip assembly

**Done 2026-12-29** (see the status doc; the set is now Form Field Assembly / House Number + Zip; published, and swapped in the landing page screens). Written 2026-12-29 in the Single Use Landing Pages project (Karl). Paste everything below the line into a new conversation in the MNGWebDesignSystem project.

---

Two main-library changes for the Activate Subscription screens in Single Use Landing Pages. Karl approved both on 2026-12-29. Follow CLAUDE.md and the status doc as usual: Figma first, then the export and the status doc. Changing pages inside the main library is fine; never move components between files.

## 1. Finalize the Eyebrow (approved)

- **Where it is now:** MNG Web Design System (`jFHYqhZbJjvWQmDI4myCsd`), page **"Eyebrow (proposal) | 2026.12.21"** (`7975:33848`).
  - Component set **Eyebrow** `7977:33886` (key `fb3ab227bb1ff5589510dd812812b65061ad2aa5`).
  - Documentation container `7977:33849`.
  - Styles: Kicker 10, Kicker 12, Band, Label.
  - Repo: `components/core/eyebrow/`. It's already in the Claude design system.
- **What "finalize" means:**
  - Take it off its proposal page and onto the page where approved components live. Follow how the library names and orders its other finished component pages.
  - Remove "(proposal)" from the page name and remove any DRAFT COMPONENT label.
  - Check the spec, Dev Mode description and Gherkin against the four styles.
- **Already published** (status doc, 2026-12-21: main library published and accepted; WordPress Elements' 32 eyebrows and the Custom Checkout Page's 110 use the library Eyebrow). So this is the page clean-up above, not a new publish of the component. Karl publishes once more only if the page move or doc changes need it.
- **WordPress Elements** (`b1iZxkFwtAYq9rElmnCAzd`; Karl, 2026-12-29): the Eyebrow lives in the main library, and WordPress Elements' designs use it from there. Check that every eyebrow in WordPress Elements (kickers above headlines, gray bands, card labels) is an instance of the library Eyebrow with the right Style, and swap any hand-drawn or detached copy for it. Section Title stays its own component in WordPress Elements. List what you swapped in the status doc.
- **After the page move:**
  - Re-export Eyebrow (`components/core/eyebrow/`).
  - Update the status doc.
  - Republish the Claude design system only if something in it changed.
- **Why it matters for the landing pages:** Single Use Landing Pages (`5slzjnFAnyGRi0UXS8xbIW`) couldn't import the Eyebrow (`importComponentSetByKeyAsync` timed out). Its Activate Subscription screens use copied gray bands, "SUBSCRIPTION DETAILS" and "DIGITAL LOGIN", until Eyebrow Style = Band can be placed there.
  - Check that the set imports into that file by its key. It's published, so if the import hangs, close and relaunch the Desktop Bridge plugin first (the 2026-10-02 note in the status doc). If it still won't import, find out why (for example, the library isn't enabled in that file) and tell Karl.

## 2. Form Field Assembly / Zip + Street #: house number only

- **Where it is:** main library, **Form Fields** page.
  - Set `7003:28651` (key `b78a5ebf98e6cf2407efa69e070dfe6338390e6c`).
  - Documentation `6965:7217`.
  - Repo: `components/core/zip-street/`.
- **Karl, 2026-12-29:**
  - The first field is the **house number only**, not the street. It must look like a short number field, slightly wider than Zip Code.
  - Placeholder **"#####"**, not "Street #".
  - It belongs in the Form Fields page as an assembly. It's there already, so change it in place; don't make a second one.
- **Changes, in both variants (Size = Desktop, Mobile):**
  - **House Number:** Fixed width, the narrowest that keeps the "House Number" label on one line. In the landing page screens that is **120 Desktop / 104 Mobile**; check it in the library. It no longer fills the row.
  - **Zip Code:** stays 84 Desktop / 80 Mobile.
  - **Row:** the two fields sit left-aligned with the same 16px gap; nothing stretches.
  - **Placeholder:** House Number's placeholder is "#####".
  - **Error message:** the shared error message still spans the assembly's width.
- **Docs:** update the assembly's spec and Dev Mode description: widths, placeholder, and "house number only". The label stays "House Number".
- **Name:** ask Karl whether to rename the set to "Form Field Assembly / House Number + Zip". Renaming is safe for instances. The export is on hold, so no CRUX files change.
- **Export:** the Form Field Assemblies export stays on hold for Kristen (status doc section 6). Record the change in the status doc entry for the assemblies.
- **Then:** Karl publishes. Single Use Landing Pages swaps its local House Number + Zip Code rows (Activate Subscription flow, steps 4, 4b, 5, 6) back to the assembly.

## Context: the approved search fields (for reference, no change needed here)

The print-subscription search requires **Last Name**, plus either **House Number + Zip Code** or **Print Account Number**. This is the August 2026 rule, which Karl confirmed on 2026-12-29.
