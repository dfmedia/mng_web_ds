The middle of the Embedded Login panel, and the only part that scrolls. Pick the step with `content`; wire the fields and links; turn the error banner on with `showErrorBanner`. The scroll indicator appears by itself when the content is taller than the space and follows the scroll. While the main button waits, pass `waiting` so every control in the body is disabled (the sign-in buttons turn gray).

```js
const { Body } = window.mng_web_design_system;
h(Body, { content: 'Log In', onSocial: signIn, emailField: { value: email, onChange: setEmail }, onResetPassword: goReset })
h(Body, { content: 'Register', showErrorBanner: true, errorMessage: 'Account already exists', errorLinks: { logIn: { onClick: openLogIn } } })
h(Body, { content: 'Reset Alt Enter code', email: 'jsmith@example.com', code: { onComplete: verify }, resendLabel: 'Resend Code (0:42)' })
h(Body, { content: 'Loading', message: 'Finishing your purchase' })
```

| Prop | Values | Default |
|---|---|---|
| `content` | `'Log In'`, `'Register'`, `'Social One Tap'`, `'Reset 1 Email · Link'`, `'Reset 1 Email · Code'`, `'Reset 2 Link sent'`, `'Reset 3 New password'`, `'Reset 4 Password updated'`, `'Reset Alt Enter code'`, `'Loading'` | `'Log In'` |
| `showErrorBanner`, `errorMessage`, `errorLinks` | the one error banner (see ErrorBanner) | off |
| `message` | the Loading message ("Getting your subscription status", "Finishing your purchase", "Loading subscription offers") | the first |
| `socialLayout`, `onSocial` | the sign-in buttons | `'Full width'` |
| `emailField`, `passwordField`, `password`, `code` | props for FormField (email, Log In password), Password (Register, Reset 3), VerificationCode (Reset Alt) | |
| `onResetPassword`, `onChangeEmail`, `onResend`, `resendLabel`, `onVerify`, `verifyLabel` | the links and the Verify Code button | |
| `email`, `siteName` | text in the reset steps | `'jsmith@example.com'`, `'Fakeville Daily News'` |
| `waiting` | disable every control while the main button loads | `false` |
| `heading`, `headingId` | the heading (the panel title) | per content |
| `showScrollIndicator`, `scrollPosition` | force Figma's thumb (documentation) | |
| `compactExtras` | the footer's link and Terms rows in compact mode | |

Inside `OverlayContainers` the body gets the space between the header and the footer; on its own it hugs its content (give it a height to make it scroll).
