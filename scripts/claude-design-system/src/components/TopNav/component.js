/* Top Nav (WordPress Elements, Menus and Parts, 3949:47041; its own component since 2026-12-03, Karl).
   The Masthead's desktop nav row (1040px and up): a nav landmark holding a list of Top Nav Items, 32px apart, in a 48px row.
   The row keeps its natural width, centered; whatever doesn't fit is clipped at both edges, as production (design-vs-production 9.1).
   Items: strings or { label, href, onClick, id, current }. To be updated: arrows, a current-page underline and dropdowns (open item 24b). */
var TOP_NAV_ITEMS = ['News', 'Fakeville Local', 'Sportsball', 'Stuff Happening', 'Obituaries', 'Sponsored Content',
  'Public Notices', 'Business', 'Politics', 'Entertainment', 'Suburbs'];
function TopNav(props) {
  var items = props.items || TOP_NAV_ITEMS;
  return h('nav', Object.assign(rest(props, ['items', 'label', 'className']), {
      className: cx('mngds-top-nav', props.className), 'aria-label': props.label || 'Main'
    }),
    h('ul', { className: 'mngds-top-nav__list' }, items.map(function (item, i) {
      var it = typeof item === 'string' ? { label: item } : item;
      return h('li', { key: it.id || i, className: 'mngds-top-nav__item' },
        h(TopNavItem, { label: it.label, href: it.href, onClick: it.onClick, 'aria-current': it.current ? 'page' : undefined }));
    })));
}
