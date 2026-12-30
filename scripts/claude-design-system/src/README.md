> **Compiled by Karl Uschold**, UX/UI Design Lead, MediaNews Group, with Claude (Anthropic). Questions, corrections or requests: kuschold@medianewsgroup.com or Slack @kuschold.
>
> **Updated {{UPDATED}}.**

The MNG Web Design System is the shared set of colors, fonts, spacing and building blocks (buttons, cards, menus and so on) for MediaNews Group's news websites, more than 90 publications. It's based on what our sites show today, corrected in Figma, so what you see here is how the sites should look. Use it to look things up, and to design and prototype in Claude with the real parts instead of copies.

## How to use it

- **Browse.** The sidebar has the basics (Colors, Typography, Spacing, Corner radius, Shadows, Breakpoint, Font size, Font weight), every **Component** as a live sample you can try, and **Assets** (new icon artwork and payment badges).
- **Switch themes.** Our sites share three looks, called themes: Bold Coastal, Measured Vibrant and Modern Earthy. The theme menu at the top of the Components page shows any component in another theme.
- **Read a component's guidance.** On the Components page, the note button at the right of each row opens its guidance: what it's for, its versions, how to keep it accessible, and where the live sites still differ. Each sample's header gives its full name, says whether it's **Core** or **WordPress Elements** (see below), and links to it in Figma.
- **Long names.** The pages cut long names short. Open a row's note to see the full name: it's the first line.
- **Design in Claude.** When you ask Claude for a mock-up, prototype or canvas, ask it to use the **MNG Web Design System**. It then uses these components, colors, fonts and icons, so the result matches our sites.
- **Figma comes first.** If something here looks wrong, check Figma. Changes are made in Figma, then this system is rebuilt from it; nothing here is edited by hand.
- **Where a live site doesn't match the design yet,** the gap is listed for the engineers in the [design-vs-production list](https://github.com/dfmedia/mng_web_ds/blob/main/design-vs-production.md) (the "drift doc"), not here.

## A few words used here

- **Component:** a reusable building block, such as a button, a card or the masthead. **Variant:** one version of a component (a size, a state, a page type).
- **Draft variant:** a version of a component that's still being designed, here so it can be tried in context (since 2026-12-17: Top Nav `'BlocksDS Dropdowns'` and Tab Nav `'BlocksDS With Breadcrumbs'`, Karl's new navigation). It shows a magenta **DRAFT COMPONENT** label over its center wherever it appears, and it's never the default: a component looks as it does today until a page picks the draft.
- **Token:** a named value you pick from a list instead of typing a number or color yourself, such as `mng-color-theme-primary` (the site's brand color) or `mng-spacing-200` (16px). The names you see on the Colors, Typography and Spacing pages are token names.
- **Theme:** one of the three shared looks. A theme changes the fonts and colors; sizes and spacing stay the same.
- **Breakpoint:** the screen width at which a layout changes, for example from the phone layout to the tablet one.
- **Production:** the live websites, as readers see them today.
- **Contrast:** how easy text is to read against what's behind it. Every color pairing that ships passes WCAG AA, the accessibility standard we follow.

## Words in components

Kristen owns our copy: her **2025 Copy Style Guide** sets the voice and the wording. The rules below are the part of it that lives in components (buttons, links, labels, messages), with the decisions made while building them (Karl, December 2026). The components here already follow them.

**Buttons and links**
- **Buttons are Title Case on every word:** "Send Link", "Back To Log In", "Create Account". The sites' CSS can't keep small words lowercase, so they're typed this way. The Apple, Google and Facebook buttons keep their own wording ("Continue with Apple").
- **A link inside a sentence is a Hyperlink and keeps sentence case:** "Log in for more options", "Or log in to an existing account". A stand-alone action is a Button Linkstyle in Title Case: "Reset Password", "Return To Homepage". A question followed by an action stays that way: "Need an account? Create Account".
- **Menu and footer links** are Title Case with small words lowercase: "Terms of Use", "Sign Up for Newsletters". Type them that way; CSS can't do it.

**Logging in**
- **"Log In" and "Log Out"**, two words, on every button, link, heading and message: "Unable to log in with Google", "We couldn’t log you in", "Logging In…". One word, "login", only as a noun: "Login unavailable", "Create A Login". "Sign in" only where a vendor requires it ("Sign in with Apple").
- **Creating an account:** "Create Account" on buttons and links, "create an account" in sentences; the Register heading is "Create A Login". "Create A Digital Account" names its own task and stays.
- **"Reset Password"**, never "Forgot password?".

**Messages and fields**
- **The two log-in error lines start "Please try again…":** "Please try again or log in with a different method." "Please try again, use a login button above, reset your password, or create an account." This isn’t a rule for every error line; other errors are written for their case.
- **Field labels are Title Case:** "Email Address", "Password", "Confirm Password", "Phone Number". Placeholders are optional hint text: an example ("email@address.com", "###-###-####") or a plain hint ("Display name"); there's no rule about what they say.
- **Timers:** "Resend Code (0:59)".

**Style**
- **Curly apostrophes** (’) everywhere; straight marks only for measurements (5' 10"). Code and URLs keep straight quotes.
- **Dates and times in AP style:** "Dec. 31, 2025", "July 3, 2025" (March through July are never shortened); "6:30 a.m. to 5 p.m.".
- **Names:** "Customer Service" for support in general; the Account Menu row is "Contact Us". "e-Edition" and "Ad-Free" as the copy guide writes them. Each market's e-Edition name stays its own ("eNewspaper", "Digital Edition", "Digital Replica Edition").
- **Subscribe:** "Subscribe" in the masthead and the logged-out account panel, "Subscribe Now" in the section menu and the footer, "Subscribe for access" on the Account Menu's locked rows, "Start Subscription" at checkout.

The same rules are on the main library’s Voice, Copy, Naming page in Figma. Questions about wording go to Kristen; a new rule that touches components is added in both places.

## Where things are in Figma

| What | Figma |
|---|---|
| **MNG Web Design System** (the main library: the basics and the Core components) | [Open the file](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/) · [Introduction / About](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=74-67) |
| **WordPress Elements** (site parts, cards and page templates) | [Open the file](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/) · [Homepage](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=0-1) · [Menus and Parts](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=14-499) · [Article Page](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=14-1697) |
| **Reader Dashboard v2.0** (part of the system; not in Claude yet) | [Open the file](https://www.figma.com/design/PhXogWaQcnNSnQqxyRu4b2/) · [Reader Dashboard v2 templates in WordPress Elements](https://www.figma.com/design/b1iZxkFwtAYq9rElmnCAzd/?node-id=1053-26960) |
| **Themes** (the color guides for every theme and site) | [Color Pallets](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=2321-5) · [Style Guide: Themes](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=1079-955) (planned) |
| Colors | [Color Pallets](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=2321-5) |
| Typography | [Fonts](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=1079-4658) (the two font families, backup fonts and font changes). Sizes, weights and text styles are saved in the [main file](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/) as variables (Figma's name for tokens). |
| Spacing and corner radius | Saved as variables in the [main file](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/) (Spacing & Radius) |
| Shadows | [Shadows](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7376-25745) |
| Breakpoints | [Breakpoints and Page Templates](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=1782-1151) |
| Icons | [Icons](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=1082-55553) |
| Component pages (main file) | [Buttons](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=1079-34282) · [Tooltips](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7372-25702) · [Modal Panels](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=1079-12064) · [In-Line Content Containers](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=1079-15767) |
| Newspaper logos | [Logos](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8126-99808) |

## Core and WordPress Elements

The components come in two groups, one for each Figma library:

- **Core** (the main MNG Web Design System file): the building blocks used everywhere, on the news sites, the Reader Dashboard and anything new: buttons, links, icons, tooltips, pop-up panels (modals), messages and form fields.
- **WordPress Elements:** the parts of our WordPress news sites, built from Core: the masthead and its menus, the footer, section titles, article cards and their pieces (section label, author, time), homepage blocks, slideshows and ads.

The "Name in Claude" column is the name to use when you ask Claude for a component (or in code).

### Core

{{CORE_TABLE}}

### WordPress Elements

{{WORDPRESS_TABLE}}

## Themes

Every site uses one of three shared themes, and many sites have their own colors on top. This system has the three themes; each site's own colors come later. The color guides are on the [Color Pallets page in Figma](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=2321-5).

| Theme | Example sites | Headlines / body text | Section Title |
|---|---|---|---|
| Bold Coastal (the default) | ocregister.com, denverpost.com (its own colors) | Noto Serif / Noto Sans | Noto Sans 20, Regular |
| Measured Vibrant | chicagotribune.com (its own colors), orlandosentinel.com (its own colors) | Noto Serif / Noto Sans | Noto Sans 17, Bold |
| Modern Earthy | canoncitydailyrecord.com, mcall.com (its own colors) | Noto Sans / Noto Serif | Noto Serif 21, Regular |

- Sizes, weights and spacing are the same in every theme; only the fonts and the Section Title type change.
- Sites with their own colors (Denver Post, Chicago Tribune, The Baltimore Sun and others) look like their theme here until their colors are added. Their color guides are already in Figma, for example the [Chicago Tribune style guide](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7632-22566).
- Obituaries (Endless Tributes) look the same on every site: use the obituaries colors (`mng-color-obits-*`, for example `mng-color-obits-primary-obit`), whatever the theme.

## Color

The full palette is on the [Color Pallets page in Figma](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=2321-5).

- **Text** is Gray-Min (`mng-color-gray-min`), our near-black, unless a component's guidance says otherwise. True black (`mng-color-gray-black`) is only for focus outlines and where a guidance names it.
- **Secondary text** is Gray-100; **small details** such as times and captions are Gray-200, the lightest gray that's still easy to read in small sizes. Gray-300 and lighter are never used for small text.
- **Borders and dividers:** Gray-500 for cards, Gray-300 for the edges of tooltips and pop-up panels, Gray-400 for the lines in the masthead.
- **The brand color** (`mng-color-theme-primary`) is used for the main button, links, section labels, the active tab and card hovers. It's readable on white in every theme. Text on the brand color is white (`mng-color-gray-max`).
- **Links on gray panels** (`mng-color-gray-600`, such as messages and error banners) use the darker brand color, `mng-color-theme-primary-dark`, so they stay readable in every theme. Links are underlined with a 1px line in the link's color.
- **Secondary and tertiary brand colors** are for fills only, never for text on white.
- On the Colors page, a warning such as "hard to read on mng-color-gray-max" means that color is too light to read as text on that background. Use those colors for borders, fills and focus outlines, not text.
- **Everything that ships must be easy to read:** normal text needs a contrast of at least 4.5:1; large text (24px and up, or 18.66px bold), icons, borders and focus outlines need 3:1.

## Type

The fonts are on the [Fonts page in Figma](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=1079-4658).

- **Two font families:** Noto Sans and Noto Serif (free from Google Fonts). Each theme decides which one is used for headlines, body text, small headlines and the section label (see Themes).
- **News text uses the text styles** on the Typography page. The main ones: article headline (`mng-editorial-titles-display`, 36px), large card headlines (`…-title`, 29; `…-card-secondary`, 26), smaller card headlines (`…-card-tertiary`, 20; `…-card-tertiary-row`, 18; `…-card-tertiary-compact`, 16; `…-card-quaternary`, 19), headline lists (`…-headline-list`, 15), the deck under a headline (`…-subtitle`, 23), section names (`…-section-header`, 40), article body text (`mng-editorial-body-default`, 16.5px on 27px lines) and story summaries (`…-body-excerpt`, 15 on 21; `…-excerpt-compact`, 15 on 19).
- **Sizes and weights** come only from the Font size and Font weight lists. The weights are Regular (400), Medium (500), SemiBold (600) and Bold (700). No decorative fonts and no italics.
- **Story summaries (excerpts)** are always 15px Regular; the card sets the line spacing (21px, or 19px when compact).
- **Trial until about December 31st, 2026: new line spacing on the Blocks components** (Blocks Card, Article Row, Lead Article Card, Blocks Footer, and the draft nav variants of Top Nav and Tab Nav). Headlines use 1.15 or 1.2 and everything else 1.33. Karl and Kristen review it together, so it may change; don't copy these values into finished work yet.
- **Line spacing (line height) follows web typesetting, not the spacing grid** (Karl, 2026-12-24). It's a ratio of the font size (`line-height: 1.33`), never a px value rounded to 4 or 8; the 4 / 8 steps below are for spacing, padding and boxes only. Text in components (buttons, fields, menus, messages, pop-ups) uses `mng-font-line-height-133` (1.33) to start; Kristen decides the final value. News text keeps the line spacing of its text style.

## Spacing, corners and shadows

Spacing and corner sizes are saved in the [main Figma file](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/); shadows are on the [Shadows page](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=7376-25745).

- **Spacing** comes in steps of 4 and 8: `mng-spacing-050` is 4px, `100` 8px, `150` 12px, `200` 16px, `250` 20px, `300` 24px, `400` 32px, `500` 40px. The 10px and 14px gaps on some live pages are mistakes, not part of the system.
- **Rounded corners:** 4px (`mng-radius-sm`) on every button and control; 3px (`mng-radius-field`) on form fields; 5px (`mng-radius-utility`) on containers such as messages and badges; 8px (`mng-radius-lg`) on cards and pop-up panels.
- **Shadows** are always black: small (`mng-shadow-sm`) for bars that stay at the top of the screen, medium (`mng-shadow-md`) for cards, large (`mng-shadow-lg`) for anything that floats over the page (pop-up panels, menus, tooltips). The masthead keeps the live sites' own shadow, only once the reader scrolls.
- **Focus outline** (what keyboard users see on the control they're on): a 2px true-black line just outside the control. It never changes the control's size.

## Screen widths (breakpoints)

The breakpoints are on the [Breakpoints and Page Templates page in Figma](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=1782-1151). There are two official sets for now; the goal is to use only the first one.

- **MNG Device widths** (the screen sizes we design at in Figma, also used by the Reader Dashboard): Fold 340, Mobile 360, Tablet 768, Tablet landscape 1024, Desktop 1280.
- **WordPress widths** (the older set our WordPress sites use, Obituaries too): 320, 640, 800, 1040 (where the masthead changes to its desktop layout) and 1280 (the widest the page content gets).
- Components with a phone and a desktop version change at 640px unless their guidance says otherwise.
- **For now, components change at the same widths as the live sites** (Karl, 2026-10-30). Many live components change at their own widths, so each component's guidance lists them, and its versions are named after the widths they cover, for example `XS (≤639px)`, `M (800–1039px)`, `L (1040–1279px)`, `XL (≥1280px)`. Pick the version for the width you're designing at.
- **Later,** every component moves to the MNG Device widths above. Each component's guidance already shows which width it will move to.

## Icons

The icons are on the [Icons page in Figma](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=1082-55553).

The icons are the set the live sites use plus the next update of the icon font: 196 icons in 6 groups, all shown on the Components page under Icons. The next update's 25 new icons (the new arrows, circle arrows, sorts, filters, yield signs and others) and the new artwork for `notification` and `notification2` are treated as in production (Karl, 2026-12-09): use them like any other icon, by name. Until the new font file is in the system they're drawn from their SVG files, which are also in **Assets › Icons Next Build**. Icons keep the names the sites use; only brand-new icons get new names. Payment marks aren't part of the icon set: the credit card badges (American Express, Mastercard, Visa, Discover, drawn with each brand's official artwork) and the wallet marks (Apple Pay, Google Pay, PayPal) are the **PaymentBadge** component, and their SVG files are in **Assets › Payment Badges**.

## Logos

- **Newspaper logos** are the **Logo** component. It has the fake newspapers for mock-ups (Fakeville Daily News, Newspaper Town Times, Newspaper Town News, Hill Valley Telegraph) and the real papers our designs already use (Chicago Tribune, Daily Oakland Press, The Denver Post, Eureka Times-Standard, Hartford Courant, The Mercury News, The Morning Call, Norristown Times Herald, San Diego Union-Tribune).
- **Use a fake newspaper** in prototypes unless the work is for a specific paper.
- **Every other paper's logo** is in the [Figma Logo set](https://www.figma.com/design/jFHYqhZbJjvWQmDI4myCsd/?node-id=8126-99808). Ask Karl to add one here when a design needs it.
- Never draw, stretch or imitate a logo: a publication without artwork gets its name in plain type.

## Sample content

- Use real-looking headlines and bylines, the way the sites print them: "Norte fire that destroyed homes in South Orange County is at 80% containment", "Ruby Gonzales". Never "lorem ipsum".
- Section labels (kickers) are the section name as written ("Crime and Public Safety"); the component sets them in capitals.
- Times are relative, as on the sites: "56 mins ago", "2 hours ago", "3 days ago", "1 week ago".

## Rules

- **Figma is the design.** When a live site differs, the difference goes in the [design-vs-production list](https://github.com/dfmedia/mng_web_ds/blob/main/design-vs-production.md); the system doesn't change to match the site.
- **Use only the system's values in new work.** If a live site uses something in between (a 10px gap, say), use the nearest value in the system and note the difference in that list. Screen widths are the one exception for now (see Screen widths).
- **Keep it accessible:** buttons and links that work as buttons and links, labels on icon-only buttons, visible focus outlines, and text that's easy to read.
- **Read a component's guidance before using it in a layout:** it lists its known issues and where the live sites differ.

{{INVENTORY}}

## For developers

You can skip this section unless you write code with the system.

Everything here is generated from the exports in [dfmedia/mng_web_ds](https://github.com/dfmedia/mng_web_ds) (`{{REF}}`) by `scripts/claude-design-system/build.py`. Never type a value in by hand: change Figma, re-export, rebuild.

- **Namespace:** every component is on the global `window.{{NAMESPACE}}` (the bundle `components/bundle.js`, a classic script that needs React 18 and ReactDOM 18 on the page first). Example: `const { ButtonPrimary, BlocksCard, Icon } = window.{{NAMESPACE}};`
- **Load order on a canvas or page:** `tokens.css`, then `components/bundle.css`, then React 18, ReactDOM 18, then `components/bundle.js`.
- **Theme:** set `data-theme` on `<html>` (or any wrapper): `bold-coastal` (default), `measured-vibrant` or `modern-earthy`. Colors, the font roles and the Section Title type all switch from that one attribute.
- **CSS variables** keep the repo's `dist/` names: `--mng-` + the token path (`--mng-color-theme-primary`, `--mng-spacing-200`, `--mng-radius-lg`, `--mng-shadow-lg`, `--mng-font-size-16`, `--mng-editorial-titles-title-font-size`). Component tokens follow the same rule (`--mng-blocks-card-state-hover-root-border-color`). Code written against `dist/css/` works here unchanged. Editorial styles are also CSS classes of the same name.
- **Per-site colors:** `color/theme/subsite-custom` isn't in the themes yet (only Bold Coastal has a value, `#0097a7`); the sub-theme values (Denver Post `#000000`, The Press Democrat `#eeeeee`, St. Paul Pioneer Press `#ffffff`, The Baltimore Sun `#1c2551`, South Florida Sun Sentinel `#000000`) and Chicago Tribune's own ramp (primary `#1063a5`, 2026-11-18) come with the per-site themes.
- **Props mirror Figma.** Each Figma variant property is a prop with the Figma values, camel-cased: `breakpoint: 'Desktop' | 'Mobile'`, `icon: 'None' | 'Left' | 'Right'`, `state: 'Default' | 'Hover' | …`. `state` forces a state for documentation and mock-ups; leave it unset in real layouts so hover, pressed and keyboard focus happen on their own.
- **Images:** card components take `image` (a URL) and `imageAlt`. Without `image` they draw WordPress Elements' Article Image Placeholder.
- **Icons:** `h(Icon, { name: 'access-time', size: 13 })`. Names are the production class names (without `icon-`) in `tokens/icons/icons.json`.
- **Payment badges:** `h(PaymentBadge, { brand: 'Visa' })` (`'AmEx'`, `'MasterCard'`, `'Visa'`, `'Discover'`; `size: 'Small'` for 24px). Official brand artwork from `tokens/icons/payment-badges/`.
- **Stacking order** (Karl, 2026-11-18): five layers in `bundle.css`, code only (not design tokens): `--mngds-layer-page` 1 (page content; keep its own z-index between 0 and 10), `--mngds-layer-ad` 90 (the Mobile Adhesion bar), `--mngds-layer-masthead` 100 (the sticky condensed masthead), `--mngds-layer-menu` 200 (open menus and drawers: AccountMenu lifts itself here when open; a canvas that builds its own push menu, dropdown panel or their dark overlays puts them here too), `--mngds-layer-modal` 1000 (Modal). Same order as production, where the ad sits under the login modal (2026-11-17). Use `z-index: var(--mngds-layer-menu)` rather than a number.
- **Focus rings in code:** `outline: 2px solid var(--mng-color-gray-black); outline-offset: 1px`.
