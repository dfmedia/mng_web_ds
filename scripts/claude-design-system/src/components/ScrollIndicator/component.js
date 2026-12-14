/* Scroll indicator (MNG Web Design System, Embedded Login page, 7654:809). The Body's scroll indicator: a 4px track
   inset 4px from the top, bottom and right of its scrolling parent, with a color/gray/300 thumb (3.84:1 on white,
   passes the 3:1 non-text check). Position = Top / Middle / Bottom places the 96px Figma thumb; live, the parent
   passes `top` and `size` (px) from its scroll position. Decorative: aria-hidden. */
function ScrollIndicator(props) {
  var pos = props.position || 'Top';
  var live = props.top != null || props.size != null;
  var thumbStyle = live ? { top: (props.top || 0) + 'px', height: (props.size || 0) + 'px' } : null;
  return h('div', Object.assign(rest(props, ['position', 'top', 'size', 'className']), {
      className: cx('mngds-scroll-indicator', !live && 'mngds-scroll-indicator--' + slug(pos), live && 'mngds-scroll-indicator--live', props.className),
      'aria-hidden': 'true'
    }),
    h('span', { className: 'mngds-scroll-indicator__thumb', style: thumbStyle }));
}
