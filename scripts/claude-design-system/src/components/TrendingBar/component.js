/* Trending Bar (WordPress Elements, Menus and Parts, 3965:51490; its own component since 2026-12-04, Karl).
   The Masthead's Trending row (1040px and up): "Trending:" and a list of trending links, 32px apart, 8px above and below.
   Its sides line up with the page content column (1280px, centered, 8px sides, as the Tab Nav):
   max(spacing/100, (100% - 1280px) / 2 + spacing/100), 100% being its own width; the list is clipped at the column's right edge.
   Items: strings or { label, href, onClick, id }. */
var TRENDING_BAR_ITEMS = ['Dragon sightings near Fakeville shire', 'Pseudonyms up 3-1', 'Fire Storms in the forecast',
  'New Castle Complex Building Stalled'];
function TrendingBar(props) {
  var items = props.items || TRENDING_BAR_ITEMS;
  return h('div', Object.assign(rest(props, ['items', 'label', 'labelId', 'className']), { className: cx('mngds-trending-bar', props.className) }),
    h('span', { className: 'mngds-trending-bar__label', id: props.labelId }, props.label || 'Trending:'),
    h('ul', { className: 'mngds-trending-bar__list', 'aria-label': props.labelId ? undefined : 'Trending', 'aria-labelledby': props.labelId || undefined },
      items.map(function (item, i) {
        var it = typeof item === 'string' ? { label: item } : item;
        return h('li', { key: it.id || i, className: 'mngds-trending-bar__item' },
          h('a', { className: 'mngds-trending-bar__link', href: it.href || '#', onClick: it.onClick }, it.label));
      })));
}
