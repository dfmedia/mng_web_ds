/* Top Nav Item (WordPress Elements, Menus and Parts, 3949:47039; its own component since 2026-12-03, Karl).
   One link in the Masthead's Top Nav: Noto Sans SemiBold 15 / 26px, color/gray/min, title case as typed.
   States (hover, current page, dropdown) come with the Top Nav work (status open item 24b). */
function TopNavItem(props) {
  var label = props.label != null ? props.label : props.children != null ? props.children : 'News';
  return h('a', Object.assign(rest(props, ['label', 'state', 'className', 'href']), {
    href: props.href || '#',
    className: cx('mngds-top-nav-item', stateClass(props.state), props.className)
  }), label);
}
