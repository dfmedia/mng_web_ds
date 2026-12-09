A panel inside a page for forms, lists and settings (edit a display name or a mobile number, update a card, manage account sharing): a title, your content and a close. Messages use `MessageBox`. It fills its container and is a `role="region"` named by its title.

```js
const { InLinePanel, FormField, ButtonPrimary } = window.mng_web_design_system;
h(InLinePanel, { title: 'Edit Display Name', onClose: cancel, autoFocus: true },
  h(FormField, { label: 'Display name' }), h(ButtonPrimary, { label: 'Save' }))
h(InLinePanel, { size: 'Mobile', title: 'Update Card', onClose: cancel }, h(CcDetails))
```

| Prop | Values | Default |
|---|---|---|
| `size` | `'Desktop'`, `'Mobile'`: padding 24 / 16, title to content 16 / 8 (Tablet uses Desktop, Fold uses Mobile) | `'Desktop'` |
| `title`, `titleAs` | the title (`false` hides it) and its heading element | `'Panel Title'`, `'h2'` |
| children | the Content slot | |
| `onClose`, `closeLabel` | shows Button In-Line Close; the panel closes without saving, and focus goes back to the control that opened it | none, `'Close'` |
| `autoFocus` | move focus to the title when the panel opens (do this when the reader opens it) | `false` |
