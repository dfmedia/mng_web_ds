# Single-use landing pages: copy decisions

> **Decided 2026-12-30 by Karl**, who took these back from Kristen's review list (briefly items 14–19 there, removed the same day: she doesn't need them). Nothing here waits on Kristen. Applied in Single Use Landing Pages (`5slzjnFAnyGRi0UXS8xbIW`) and in `components/landing-pages-gherkin.md`.

| # | Question | Decision | Applied |
|---|---|---|---|
| 1 | A Modal's closing link: "Close This Window" or "Close This Message"? | **"Close This Message"** on every Modal | Update Payment Method's Update Failed Modal (3, Fold and Desktop) changed; Email Opt-Out already said it; Gherkin |
| 2 | Email Opt-Out Modal titles ("Unsubscribed", "Changes Saved", "Unsubscribed From All Emails", "Resubscribed", "Already Unsubscribed") | **Keep as written**, Title Case, with the full sentence in the body | — |
| 3 | The list placeholder: "[email campaign]" or "[campaign name]"? | **"[list name]"** everywhere (Karl chose from the three drawn side by side) | Email Opt-Out 2 and 7, Fold and Desktop; Gherkin |
| 4 | The back-end error, "We’ve encountered an error" / "We are unable to process your request at this time. To continue, please call us, or try again later." Must it start "Please try again…"? | **Keep as is.** "Please try again…" is not a rule for every error line: "if there is [a rule], it shouldn't be a rule" | `CLAUDE.md` UI copy updated; the main library's Voice, Copy, Naming page and the Claude design system's Overview still need the same change (MNGWebDesignSystem project; `components/landing-pages-prompt-new-components.md`, section E) |
| 5 | "Step 1 of 2" / "Step 2 of 2" under the titles on Email Opt-Out 8 and 9 | **Keep** | — |
| 6 | The pause copy ("Just take a break for [timeframe]", its description, "Paused", "Take A Break For [Timeframe]") | **Keep as a placeholder** until product owners set the timeframe | — |
| 7 | Case on Email Opt-Out: stand-alone actions in Title Case, toggle rows in sentence case | **OK as is** | — |
| 8 | Activate Subscription: "Search Another Way" | **Keep** | — |
| 9 | Activate Subscription: social buttons "Continue with Apple / Facebook / Google" (were "Sign up with…") | **Keep "Continue with…"** | — |
| 10 | Activate Subscription 4b: the Print Account Number placeholder "################" | **"########"** (8 characters, as long as an account number) | The Find Subscription part (`2941:54729`, Mobile and Desktop); the flow's 4b screens follow it |
| 11 | Newsletter sign-up button: "Subscribe" (Varsity Extra) or "Sign Me Up" (The Morning Memo)? | **Keep each as its source has it** | — |
