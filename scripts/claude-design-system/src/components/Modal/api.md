The pop-up modal (built 2026-12-14 from the refined modal; it replaces `ModalsCenter`, removed 2026-12-14). Consumer supplies the `title`, the body (`text` or `children`), the footer labels and handlers, `onClose`, and the `device` for the screen. The card is a `role="dialog"` with `aria-modal="true"`, labelled by its title.

```js
const { Modal } = window.mng_web_design_system;
// Real use: fixed over the viewport on the 33% overlay
open && h(Modal, {
  device: window.innerWidth < 496 ? 'Mobile' : 'Desktop',
  title: 'Upgrade Your Subscription',
  text: ['Premium Digital gives you unlimited access…', 'Your new rate starts…'],
  buttonLabel: 'Upgrade', linkBelowLabel: 'Not Now',
  onButton: upgrade, onLinkBelow: close, onClose: close
})

// Previews and design canvases: the card in flow, in a Figma scroll state
h(Modal, { device: 'Desktop', scroll: 'Scrolled', body: 'Panel', inline: true })
```

| Prop | Values | Default |
|---|---|---|
| `device` | `'Desktop'` (448px maximum), `'Mobile'` (screen less 24px each side) | `'Desktop'` |
| `scroll` | `'Fits'`, `'More below'`, `'Scrolled'`, `'At end'`: forces a Figma scroll state (with `inline`) | follows the reader's scrolling |
| `body` | `'Plain'`, `'Panel'` (InLine Panel look) | `'Plain'` |
| `inline`, `overlay` | render the card in flow; with `overlay`, on the 33% overlay | `false` |
| `open` | `false` renders nothing | `true` |
| `offsetTop` | fixed mode: space above the overlay | `0` |
| `width` | another card width (px or CSS length) | 448px maximum |
| `title` | text | `'Upgrade Your Subscription'` |
| `showSubtitle`, `subtitle` | subtitle under the title (Regular 16); describes the dialog | `false`, `'Sub-title text'` |
| `showMessage`, `messageTitle`, `messageText`, `messageProps` | Message box (High, Modal, matching Size) first in the body, `role="alert"` | `false` |
| `showFormField`, `formField` | FormField (matching Size) after the body text; `formField` takes FormField props | `false` |
| `showIcon`, `iconName` | header icon, one text line tall | `true`, `'notification'` |
| `text`, `children` | body paragraphs, or any body content | the Figma sample text |
| `showLinkAbove`, `showButton`, `showLinkBelow` | footer items, in this order | `false`, `true`, `true` |
| `linkAboveLabel`, `buttonLabel`, `linkBelowLabel` | labels (Title Case, the button rule) | `'Learn More'`, `'Upgrade'`, `'Not Now'` |
| `onLinkAbove`, `onButton`, `onLinkBelow`, `…Href` | handlers or links | |
| `actions` | replaces the footer items | |
| `onClose`, `closeLabel` | close button (inside the card's top-right corner), overlay click, Esc | `'Close'` |
| `role` | `'dialog'`, or `'alertdialog'` for a short message that needs an answer | `'dialog'` |

In fixed mode (no `inline`) the modal is rendered at the end of `body` and everything else is made `inert`; the page can't scroll; focus moves to the title; Tab goes through the body, the footer and then the close button, and wraps; Esc calls `onClose`; focus returns where it was when the modal unmounts. Only the body scrolls: `shadow/sticky` shows on the header once it has scrolled and on the footer while more is below, with the scroll indicator.
