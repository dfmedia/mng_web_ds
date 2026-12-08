The top of the Embedded Login panel: the site logo and the close button. `OverlayContainers` puts it in the panel and switches it to compact mode when the keyboard leaves less than 560px; use it on its own only when you assemble a panel yourself.

```js
const { HeaderSticky } = window.mng_web_design_system;
h(HeaderSticky, { logo: siteLogo, onClose: close })
h(HeaderSticky, { compact: true, closeDisabled: waiting })
```

| Prop | Values | Default |
|---|---|---|
| `logo` | the site logo element | placeholder logo |
| `siteName` | name for the placeholder logo | `'Fakeville Daily News'` |
| `onClose`, `closeDisabled`, `closeLabel` | the close button | label `'Close'` |
| `compact` | 48px header (keyboard open, visible area under 560px) | `false` |
