A message in a `color/gray/600` panel: a priority icon and title, a line or two of text, and maybe details, a button or a close. Use it for messages only; forms, lists and settings go in `InLinePanel`, and a one-line result at the bottom of the screen is a `StatusNotice`. It fills its container.

```js
const { MessageBox, Hyperlink } = window.mng_web_design_system;
h(MessageBox, { priority: 'High', placement: 'Page', title: 'Your card has expired', message: 'Update it to keep your subscription.', button: { label: 'Update Card', onClick: edit } })
h(MessageBox, { priority: 'Low', placement: 'Page', messageStyle: 'Italic', title: 'No shares remain', message: 'Your gift article allowance will replenish on January 1st.' })
h(MessageBox, { priority: 'Low', placement: 'Page', title: 'Your personalized feed is waiting', message: 'Subscribe to get stories picked for you.',
  button: { label: 'Subscribe Now', href: subscribeUrl }, link: { label: 'Log In', onClick: openLogin } })
h(MessageBox, { priority: 'Neutral', placement: 'Page', size: 'Mobile', messageIcon: 'bookmark3', title: 'Save your first article', message: 'Select the bookmark on any article.' })
h(MessageBox, { priority: 'High', placement: 'Modal', size: 'Mobile', announce: true, title: 'We cannot find that email or password',
  message: ['Please try again or ', h(Hyperlink, { label: 'reset your password', href: '#', key: 1 }), '.'] })
```

| Prop | Values | Default |
|---|---|---|
| `priority` | `'Neutral'` (info2), `'Confirmation'` (checkmark3, green icon), `'Low'` (notification2, feedback/medium), `'High'` (yield-filled, feedback/high-error) | `'Neutral'` |
| `placement` | `'Header'` (white band around it), `'Menu'`, `'Page'`, `'Modal'` | `'Header'` |
| `size` | `'Desktop'`, `'Mobile'`: padding and gaps only (Tablet uses Desktop, Fold uses Mobile) | `'Desktop'` |
| `messageStyle` | `'Regular'`; `'Italic'` only for wait states ("No shares remain") | `'Regular'` |
| `title`, `titleAs` | the title, and its element (`'h2'` …) | `'Message title'`, `'p'` |
| `message` / children | the text; links are `Hyperlink`, drawn in `color/theme/primary-dark` | |
| `showIcon`, `icon` | hide the icon, or use another allowed icon | `true`, the priority's |
| `messageIcon` | a 32px icon beside the message (empty states) | none |
| `details` | extra content under the message | none |
| `button` | `{ label, href, onClick, loading, disabled }`: a Button Primary | none |
| `link` | `{ label, href, onClick, target, disabled }`: a Button Linkstyle 8px under the button, both centered, label `color/theme/primary-dark` (Figma Show link). Needs `button`; hidden without a label | none |
| `onClose`, `closeLabel` | shows Button In-Line Close at the top-right | none, `'Dismiss message'` |
| `announce` | it appeared after something the reader did: `role="alert"` (High) or `role="status"` | `false` |
