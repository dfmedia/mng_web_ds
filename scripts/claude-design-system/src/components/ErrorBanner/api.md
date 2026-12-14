The Embedded Login panel's one error slot, drawn with `MessageBox` (High, Modal, Mobile). Pick the message; the copy, the red title and the links come with it. It is `role="alert"`, so screen readers announce it when it appears; focus doesn't move. `Body` shows it with `showErrorBanner`.

```js
const { ErrorBanner } = window.mng_web_design_system;
h(ErrorBanner, { message: 'Wrong email or password', links: { resetPassword: { onClick: goReset }, createSubscription: { href: '/subscribe' } } })
h(ErrorBanner, { message: 'Social sign-in failed · One Tap · Google', links: { differentMethod: { onClick: openLogIn } } })
```

| Prop | Values | Default |
|---|---|---|
| `message` | one of the 16 Figma Message values (`ErrorBanner.messages`) | `'Wrong email or password'` |
| `links` | `{ resetPassword, createSubscription, logIn, differentMethod }`, each `{ href, onClick }` | links to `#` |
| `title`, `text` / children | replace the copy | the variant's copy |

Some copy is placeholder until approved (the second line of Social sign-in failed for Log In and Register).
