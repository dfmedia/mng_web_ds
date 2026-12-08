The registration wall that sits inline in an article: email sign-up, the icon-only Apple / Facebook / Google buttons and Subscribe. It picks its breakpoint from its own width; the share buttons aren't part of it (they belong to the Article Page).

```js
const { Regiwall } = window.mng_web_design_system;
h(Regiwall, { emailField: { value: email, onChange: setEmail }, onSubscribe: subscribe, onSocial: signIn })
h(Regiwall, { breakpoint: 'Desktop', subscribeHref: '/subscribe' })
```

| Prop | Values | Default |
|---|---|---|
| `breakpoint` | `'Narrow Mobile'`, `'Mobile'`, `'Tablet Vertical'`, `'Tablet Horizontal'`, `'Desktop'` | from its width |
| `title`, `subtext` | the card copy | "Thanks for reading!" / "Unlock this story by subscribing to our newsletter." |
| `emailField` | FormField props for the email field | |
| `onSubscribe`, `subscribeLabel`, `subscribeHref` | the Subscribe button (Button Primary) | `'Subscribe'` |
| `onSocial` | the sign-in buttons | |
| `articleText` | documentation: the paragraph above the card | |
