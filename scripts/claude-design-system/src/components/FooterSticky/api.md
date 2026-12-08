The bottom of the Embedded Login panel: the main button, "Need an account?" with its link, and the Terms row. Pass `hasInput` and the main button turns from Tertiary to Primary as soon as any field has a value; pass `loading` while the request runs. `OverlayContainers` switches it to compact mode (main button only) when the keyboard leaves less than 560px.

```js
const { FooterSticky } = window.mng_web_design_system;
h(FooterSticky, { mainLabel: 'Continue', hasInput: !!email, onMain: submit, linkLabel: 'Sign Up Now', onLink: openRegister })
h(FooterSticky, { mainLabel: 'Continue', loading: true, loadingLabel: 'Logging In…' })
h(FooterSticky, { mainLabel: 'Send Link', showLink: false })
```

| Prop | Values | Default |
|---|---|---|
| `mainLabel` | the main button's Title Case label | `'Continue'` |
| `hasInput` / `mainStyle` | Primary once a field has a value, or force `'Tertiary'` / `'Primary'` | Tertiary |
| `loading`, `loadingLabel` | the waiting state (Spinner + label) | |
| `onMain`, `mainType` | the main button | `type="submit"` |
| `showMainButton`, `showLink`, `showTerms` | Figma's show properties | all `true` |
| `linkQuestion`, `linkLabel`, `linkHref`, `onLink` | the link row | `'Need an account?'`, `'Sign Up Now'` |
| `termsHref`, `privacyHref` | the Terms row links | `#` |
| `compact` | main button only | `false` |
