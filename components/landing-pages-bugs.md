# Single-Use Landing Pages: bug list

> **Started 2026-12-14** (Karl). Things that are broken rather than inconsistent: missing or detached main components, instances that lost overrides, broken prototype connections, wrong or dead links, text that overflows, wrong copy, accessibility failures (contrast, focus order, missing labels). Inconsistencies go in `components/landing-pages-drift.md`. Rules: `components/landing-pages-project-rules.md`.

Each entry: **B-n. Title.** Where (file, page, node id) · What happens · Expected · Severity (blocks a flow / visible / minor) · Status (open / fixed YYYY-MM-DD).

## Open

- **B-2. Names misspelled.** The main library's "ReaderDash Tempates" component (should be "Templates"). Severity: minor. Renaming is safe (`CLAUDE.md`), but it's a main-library name CRUX may read, so it's named in the commit when done. Status: open. ("Maintainence Pages" is fixed on the working copy: Maintenance Pages v2, 2026-12-14.)
- **B-3. Typos in the flow annotations.** Email Options file, E2–E4: "Use is then taken to Email Prefernces" (should be "User is then taken to Email Preferences"). Reader Dashboard v2.0 component name "SubListItmes (Gifted and Saved)". Severity: minor. Status: open; fix on in-scope pages only.

## Fixed

- **B-4. Missing space before a Hyperlink.** "Or log in to an existing account" showed as "Orlog in": Figma drops the trailing space at the end of an auto-width text layer, so a text layer that ends in a space before a Hyperlink instance loses it. Fixed 2026-12-23 on the working pages (14 places): the space is a non-breaking space. Use a non-breaking space whenever a text layer ends right before a Hyperlink (or starts right after one) in an auto-layout row.

- **B-1. Email Options for Non-Registered Users might have held broken `InLineMessage` instances** (it was left out of the `InLineMessage` migration). Checked 2026-12-14: all 71 outermost instances are linked, no detached copies, and no instance in the file has a missing main component. Not a bug. The instances still move to the new components in Phase 2.
