A photo's caption. It goes inside a `figure`, right under the photo, and fills its width. For one photo use `PhotoWithCaption`, which includes it.

```js
const { Figcaption } = window.mng_web_design_system;
h('figure', { style: { margin: 0 } }, h('img', { src: photo, alt: 'Volunteers on the beach' }), h(Figcaption, { text: 'Local residents gather for the annual coastal cleanup event' }))
```

| Prop | Values | Default |
|---|---|---|
| `text` / `children` | the caption | a sample |
| `mode` | `'Light'`, `'Dark'` | `'Light'` |

Photo captions are always Noto Serif Italic.
