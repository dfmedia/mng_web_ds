The close (X) button of modals, in-line panels, alerts and toggletips (Modal; ModalsCenter from 2026-11-10 until it was replaced; InLineMessage, Toggletip Content=Text). Consumer supplies `onClick` and, when "Close" is not specific enough, a `label`. It renders a `<button>` (the 40px hit area); the icon is decorative and the `label` is its accessible name.

```js
const { ButtonInLineClose } = window.mng_web_design_system;
h(ButtonInLineClose, { onClick: dismiss })
h(ButtonInLineClose, { label: 'Dismiss message', onClick: dismiss })
```

| Prop | Values | Default |
|---|---|---|
| `state` | `'Default'`, `'Hover'`, `'Pressed'`, `'InFocus'`, `'Disabled'` (documentation only) | unset |
| `label` | accessible name (`aria-label`) | `'Close'` |
| `disabled` | the Disabled look (`color/gray/400` icon, no box); use while a modal is busy (option C2, Karl, 2026-11-24) | `false` |
| `onClick`, `type`, other button attributes | passed to the `<button>` | `type: 'button'` |

40×40 hit area at every width (no Breakpoint). At rest only the 12px icon shows; Hover/Pressed draw the 28px white box. On modals (Modal) the hit area sits inside the card's top-right corner, flush with its top and right edges; ModalsCenter already includes it.
