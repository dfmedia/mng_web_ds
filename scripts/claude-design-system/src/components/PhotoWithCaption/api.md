One photo with its caption under it, for any place outside the Photo Carousel. The consumer supplies the photo, its alt text and the caption. The photo is cropped to fill, never stretched.

```js
const { PhotoWithCaption } = window.mng_web_design_system;
h(PhotoWithCaption, { ratio: '4:3', src: '/photos/harbor.jpg', alt: 'Boston harbor at noon', caption: 'Every weekday morning, straight from the Herald newsroom.' })
```

| Prop | Values | Default |
|---|---|---|
| `ratio` | `'16:9'`, `'4:3'`, `'1:1'`, `'Fill height'` | `'16:9'` |
| `src`, `alt` | the photo and what it shows | a placeholder |
| `caption`, `showCaption` | the caption, or none | shown |
| `mode` | `'Light'`, `'Dark'` (the caption) | `'Light'` |

Use `'Fill height'` in a side column that is as tall as the content beside it.
