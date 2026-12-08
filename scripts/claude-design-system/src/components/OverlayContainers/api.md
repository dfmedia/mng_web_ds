The whole Embedded Login panel on screen: header, body and footer over the dimmed page, placed the way the spec says for the device, and kept above the on-screen keyboard. Give it the body and footer settings; it handles placement, compact mode, focus, Esc and the overlay. The Social One Tap view (`body.content: 'Social One Tap'`) sits near the login button on tablets and desktop and isn't modal.

```js
const { OverlayContainers } = window.mng_web_design_system;
h(OverlayContainers, {
  open, onClose: close, formEmpty: !email,
  body: { content: 'Log In', onSocial: signIn, emailField: { value: email, onChange: setEmail }, onResetPassword: goReset },
  footer: { mainLabel: 'Continue', hasInput: !!email, loading: sending, loadingLabel: 'Logging In…', onMain: submit, onLink: openRegister }
})
h(OverlayContainers, { inline: true, device: 'SM-Mobile', keyboard: 'Open', body: { content: 'Log In' } })   // documentation
```

| Prop | Values | Default |
|---|---|---|
| `body` | Body props (`content`, fields, `showErrorBanner`…) | Log In |
| `footer` | FooterSticky props (`mainLabel`, `hasInput`, `loading`, link, Terms) | Continue |
| `header` | HeaderSticky props (`logo`, `siteName`) | placeholder logo |
| `onClose`, `overlayClose`, `formEmpty` | closing: close button, Esc, and the overlay rule | overlay closes only when the form is empty |
| `open` | show the panel (fixed mode) | `true` |
| `inline`, `device`, `position`, `keyboard`, `showKeyboardGuide` | draw a Figma screen for documentation | |
| `view`, `compact`, `showFooter` | override what the panel works out | |

When `footer.loading` is on, the body's controls and the close button are disabled (the waiting rules).
