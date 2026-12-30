/* PhotoWithCaption (MNG Web Design System, 8111:28475). A <figure>: one photo, cropped to fill its frame, and a Figcaption
   directly under it. Ratio "Fill height": the photo takes the height its column leaves above the caption. */
function PhotoWithCaption(props) {
  var ratio = props.ratio || '16:9';
  var showCaption = props.showCaption !== undefined ? props.showCaption : true;
  return h('figure', Object.assign(rest(props, ['ratio', 'src', 'alt', 'caption', 'showCaption', 'mode', 'className']), {
      className: cx('mngds-photo-with-caption', 'mngds-photo-with-caption--' + slug(ratio), props.className)
    }),
    h(ArticleImage, { src: props.src, alt: props.alt, className: 'mngds-photo-with-caption__photo' }),
    showCaption ? h(Figcaption, { mode: props.mode, text: props.caption }) : null);
}
