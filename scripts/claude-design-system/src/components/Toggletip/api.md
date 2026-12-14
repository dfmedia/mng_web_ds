A small box with a caret beside its trigger (replaces Tooltip and Popover, 2026-12-14). **Content=Text** explains something: text and a close button; focus stays on the trigger and the text is announced. **Content=Actions** offers a few actions: buttons or links as children; focus moves to the first item and the arrow keys move between them. Consumer supplies the trigger (a real `button` with its own name) and the `text` or the action buttons.

```js
const { Toggletip, Icon, SocialMediaButton } = window.mng_web_design_system;
const info = h('button', { type: 'button', 'aria-label': 'About this feed' }, h(Icon, { name: 'info' }));

// Content=Text: the trigger gets aria-expanded + aria-controls; click toggles; Esc, the close button
// or a click outside closes it (Esc and the close button return focus to the trigger).
h(Toggletip, { placement: 'Bottom', caret: 'Start', text: 'Stories picked from what you read.', trigger: info })

// Content=Actions (was the Popover): focus moves to the first button; Esc, the trigger or a click outside closes.
h(Toggletip, { content: 'Actions', placement: 'Bottom', trigger: moreButton },
  h(SocialMediaButton, { network: 'Print' }), h(SocialMediaButton, { network: 'Email' }))
```

| Prop | Values | Default |
|---|---|---|
| `content` | `'Text'`, `'Actions'` | `'Text'` |
| `placement` | `'Top'`, `'Bottom'`, `'Left'`, `'Right'` | `'Top'` |
| `caret` | `'Center'`, `'Start'`, `'End'` | `'Center'` |
| `text` | text (Content=Text); never links or buttons | the Figma sample text |
| `width` | Content=Text box width | 275px |
| `showClose`, `closeLabel`, `onClose` | close button (Content=Text) | `true`, `'Close'` |
| `children` | the buttons or links (Content=Actions) | `'Content'` |
| `trigger` | one element; anchors the box and wires the behavior | none (box only) |
| `open` / `defaultOpen` / `onOpenChange` | controlled or initial open state (with `trigger`) | closed |
| `flip` | flip to the other side when it doesn't fit | `true` |
| `anchored` | without `trigger`: centered on a `position: relative` parent | `false` |
| `id` | box id (aria-controls) | generated |
