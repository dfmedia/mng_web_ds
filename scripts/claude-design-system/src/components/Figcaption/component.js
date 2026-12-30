/* Figcaption (MNG Web Design System, 8120:28262). A photo's caption: Noto Serif Italic on a gray box, as wide as its photo.
   Use it inside a <figure>; PhotoWithCaption does that for a single photo. */
function Figcaption(props) {
  var mode = props.mode || 'Light';
  return h('figcaption', Object.assign(rest(props, ['mode', 'text', 'children', 'className']), {
      className: cx('mngds-figcaption', 'mngds-figcaption--' + slug(mode), props.className)
    }), props.children != null ? props.children : props.text != null ? props.text : 'Local residents gather for the annual coastal cleanup event');
}
