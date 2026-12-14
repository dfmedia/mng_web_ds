A one-line status at the bottom of the screen after something the reader did (Unsubscribed, Resubscribed, Saved). Not called a toast: its timer follows the title's length and pauses while the pointer or focus is on it, it has a close, it's announced politely (`role="status"`) and it never takes focus. Anything longer, or anything that needs a button, is a `MessageBox`. Mount it when the action finishes and unmount it in `onClose`.

```js
const { StatusNotice } = window.mng_web_design_system;
shown && h(StatusNotice, { priority: 'Low', title: 'Unsubscribed', onClose: () => setShown(false) })
shown && h(StatusNotice, { priority: 'Confirmation', title: 'Resubscribed', bottomOffset: adhesionHeight, onClose: hide })
StatusNotice.duration('Resubscribed')   // 6000
```

| Prop | Values | Default |
|---|---|---|
| `priority` | `'Neutral'` (info2), `'Confirmation'` (checkmark3, green icon), `'Low'` (notification2, feedback/medium), `'High'` (yield-filled, feedback/high-error) | `'Neutral'` |
| `title` | one line | `'Status title'` |
| `showIcon`, `showClose` | hide the icon or the close | `true` |
| `onClose` | timer ran out (after the 200ms fade) or the reader closed it | |
| `duration` | override the timer (ms) | max(6000, 5000 + 50 × characters) |
| `bottomOffset` | the Mobile Adhesion ad's height when it shows; the notice sits 40px above it | `0` |
| `static` | draw it in place, no timer (documentation) | `false` |
