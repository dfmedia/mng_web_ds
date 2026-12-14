The Apple, Facebook and Google sign-in buttons as one group, stacked (the Embedded Login panel) or as a row of circles (the Regiwall). Icon-only buttons get their names ("Continue with Apple" …) automatically. Disable the whole group while the panel waits for a response.

```js
const { SocialLoginButtons } = window.mng_web_design_system;
h(SocialLoginButtons, { onSelect: provider => signIn(provider) })                   // Full width
h(SocialLoginButtons, { layout: 'Icons only', onSelect: provider => signIn(provider) })
h(SocialLoginButtons, { disabled: waiting })                                          // while the main button loads
```

| Prop | Values | Default |
|---|---|---|
| `layout` | `'Full width'`, `'Icons only'` (Figma Layout) | `'Full width'` |
| `providers` | array of `'Apple'`, `'Facebook'`, `'Google'` | all three |
| `onSelect` | `(provider, event) => …` | |
| `disabled` / `state` | disable all, or force a Button Social-Login state | |

Figma calls it "Social Login Buttons" (Buttons page; "Social buttons" until 2026-12-09); the identifier is `SocialLoginButtons` because `SocialButtons` is the article share bar.
