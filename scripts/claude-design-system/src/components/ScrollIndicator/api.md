The Body's scroll indicator. You rarely place it yourself: `Body` shows it whenever its content is taller than the space and moves the thumb as the reader scrolls. Put it inside a `position: relative` scrolling container.

```js
const { ScrollIndicator } = window.mng_web_design_system;
h(ScrollIndicator, { position: 'Middle' })            // documentation: the Figma thumb positions
h(ScrollIndicator, { top: 120, size: 96 })            // live: thumb top and height in px
```

| Prop | Values | Default |
|---|---|---|
| `position` | `'Top'`, `'Middle'`, `'Bottom'` (Figma Position) | `'Top'` |
| `top`, `size` | the thumb's top and height in px, from the scroll position | |
