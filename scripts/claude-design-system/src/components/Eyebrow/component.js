/* Eyebrow (MNG Web Design System main library, 7977:33886; was Article Section Kicker in WordPress Elements,
   moved to the main library and renamed 2026-12-21, Karl). A short uppercase label that names what follows it.
   Style: Kicker 10 (default; the article's section above a headline in For You cards, rows and the featured story),
   Kicker 12 (BestReviews), Band (a block's label on a gray band, fills its container) and Label (a card section).
   Nested by BlocksCard, BlocksArticleRow, BlocksLeadArticleCard (Kicker 10). Not a section title: see SectionTitle. */
function Eyebrow(props) {
  var styles = ['Kicker 10', 'Kicker 12', 'Band', 'Label'];
  var style = styles.indexOf(props.style) >= 0 ? props.style : 'Kicker 10';
  /* `section` was ArticleSectionKicker's prop; still read so older canvases keep working. */
  var text = props.text != null ? props.text : props.section != null ? props.section : props.children != null ? props.children : 'Crime and Public Safety';
  return h('span', Object.assign(rest(props, ['style', 'text', 'section', 'className', 'rootStyle']), {
    className: cx('mngds-eyebrow', 'mngds-eyebrow--' + slug(style), props.className),
    style: props.rootStyle
  }), text);
}
