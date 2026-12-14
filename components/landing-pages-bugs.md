# Single-Use Landing Pages: bug list

> **Started 2026-12-14** (Karl). Things that are broken rather than inconsistent: missing or detached main components, instances that lost overrides, broken prototype connections, wrong or dead links, text that overflows, wrong copy, accessibility failures (contrast, focus order, missing labels). Inconsistencies go in `components/landing-pages-drift.md`. Rules: `components/landing-pages-project-rules.md`.

Each entry: **B-n. Title.** Where (file, page, node id) · What happens · Expected · Severity (blocks a flow / visible / minor) · Status (open / fixed YYYY-MM-DD).

## Open

- **B-1. Email Options for Non-Registered Users may hold broken `InLineMessage` instances.** The file was left out of the `InLineMessage` migration on the understanding that its instances might break or detach (`components/inlinemessage-instance-migration-checklist.md` §5). Expected: every message instance is linked to a current component. Severity: visible. Status: open, to check when the file is open.
- **B-2. Page names misspelled.** "Maintainence Pages" (Single Use Landing Pages) and the main library's "ReaderDash Tempates" component. Expected: "Maintenance", "Templates". Severity: minor. Renaming is safe (`CLAUDE.md`); rename once Karl confirms. Status: open.

## Fixed
