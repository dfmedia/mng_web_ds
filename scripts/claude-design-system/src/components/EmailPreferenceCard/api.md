The email list a reader's message came from: its picture, its name, and a switch with its status under it. The consumer supplies the picture, the name and the status. Put it inside a card; it has no border or padding of its own.

```js
const { EmailPreferenceCard } = window.mng_web_design_system;
h(EmailPreferenceCard, { listName: 'Business Breaking News', image: '/lists/business.jpg', status: status,
  onChange: e => setStatus(e.target.checked ? 'Subscribed' : 'Unsubscribed') })
```

| Prop | Values | Default |
|---|---|---|
| `size` | `'Desktop'`, `'Mobile'` | `'Desktop'` |
| `status` / `onChange` | `'Subscribed'` (on), `'Unsubscribed'`, `'Paused'` (off); controlled when `onChange` is given | `'Subscribed'` |
| `listName`, `image` | the list's name and picture | sample name, placeholder |
| `showPauseButton`, `pauseLabel`, `onPause` | the pause option (future) | `false` |

For the reader's other lists use `ToggleGroup`.
