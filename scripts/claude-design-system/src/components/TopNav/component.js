/* Top Nav (WordPress Elements, Menus and Parts, 3949:47041; its own component since 2026-12-03, Karl).
   variant 'Default' (today's look, the default): the Masthead's desktop nav row (1040px and up): a nav landmark holding a
   list of Top Nav Items, 32px apart, in a 48px row. The row keeps its natural width, centered; whatever doesn't fit is
   clipped at both edges, as production (design-vs-production 9.1). Items: strings or { label, href, onClick, id, current }.
   variant 'BlocksDS Dropdowns' (DRAFT, Karl, 2026-12-17): the Blocks Top Nav from Karl's nav explorations (best_reviews_ui
   explorations/nav, the 2026-12-16 version; Figma WordPress Elements › Homepage › Blocks › Blocks Top Nav Container
   3924:45764): click-to-open dropdowns, the BestReviews block, the current-section underline, sideways scrolling with
   the circled arrows at 1280px and up and the 48px fade below, closing on scroll. It carries the DRAFT COMPONENT label.
   Below, the BlocksDS pieces both draft nav variants share (Top Nav 'BlocksDS Dropdowns' and Tab Nav 'BlocksDS With
   Breadcrumbs'): the item, the Nav Scroll Arrow (part of both variants, not a component of its own; Karl, 2026-12-17),
   the overflow edges and the hooks. Their classes are mngds-blocksds-nav__*. */
var TOP_NAV_ITEMS = ['News', 'Fakeville Local', 'Sportsball', 'Stuff Happening', 'Obituaries', 'Sponsored Content',
  'Public Notices', 'Business', 'Politics', 'Entertainment', 'Suburbs'];

/* ---------- BlocksDS nav: shared by both draft variants ---------- */
var BDS_NAV_DESKTOP = 1280;     // circled arrows at 1280px and up; below (touch screens) the 48px fade only
var BDS_NAV_ANCHOR_MIN = 1040;  // dropdowns hang under their item from 1040px ('item' panel width)
var BDS_NAV_LIST_MAX = 768;     // below 768px a dropdown is one full-width list; the Tab Nav stacks its breadcrumbs
var BDS_NAV_COL_W = 220, BDS_NAV_ROWS_PER_COL = 4, BDS_NAV_SLIDE_MS = 250;
/* The dropdown panel's extra side padding (Karl, 2026-12-16): 16px beside the columns, so the panel's sides (16px + the
   rows' own 16px) match the 32px between two columns' rows. Not on the one-column list. */
var BDS_NAV_PANEL_SIDE = 16;

/* Chevrons drawn as SVG (production uses the IcoMoon arrow-down / arrow-right glyphs) for the dropdown arrows and the
   breadcrumb separator, as the exploration. */
function bdsNavChevron(p) {
  var s = p.size || 12, d = { down: 'M3 6 L8 11 L13 6', up: 'M3 10 L8 5 L13 10', left: 'M10 3 L5 8 L10 13', right: 'M6 3 L11 8 L6 13' }[p.dir || 'down'];
  return h('svg', { width: s, height: s, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: p.stroke || 2.4,
    strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', focusable: 'false' }, h('path', { d: d }));
}
/* The component's own width (a ResizeObserver), not the window's, so it behaves inside fixed-width artboards. */
function useBdsNavWidth(ref) {
  var st = React.useState(0), w = st[0], setW = st[1];
  React.useLayoutEffect(function () {
    var el = ref.current; if (!el) return undefined;
    function m() { var x = el.getBoundingClientRect().width; setW(function (o) { return o === x ? o : x; }); }
    m();
    var ro = window.ResizeObserver ? new ResizeObserver(m) : null;
    if (ro) ro.observe(el); else window.addEventListener('resize', m);
    return function () { if (ro) ro.disconnect(); else window.removeEventListener('resize', m); };
  }, []);
  return w;
}
/* Scroll state of a sideways scroller, plus the 250ms ease-in-out slide (instant with reduced motion). */
function useBdsNavScroller(ref, deps) {
  var st = React.useState({ sl: 0, max: 0 }), s = st[0], set = st[1];
  function measure() {
    var el = ref.current; if (!el) return;
    var n = { sl: el.scrollLeft, max: Math.max(0, el.scrollWidth - el.clientWidth) };
    set(function (o) { return o.sl === n.sl && o.max === n.max ? o : n; });
  }
  React.useLayoutEffect(function () {
    var el = ref.current; if (!el) return undefined;
    measure(); el.addEventListener('scroll', measure, { passive: true });
    var ro = window.ResizeObserver ? new ResizeObserver(measure) : null; if (ro) { ro.observe(el); if (el.firstChild) ro.observe(el.firstChild); }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    return function () { el.removeEventListener('scroll', measure); if (ro) ro.disconnect(); };
  }, deps || []);
  function slide(dir) {
    var el = ref.current; if (!el) return;
    var to = Math.max(0, Math.min(el.scrollWidth - el.clientWidth, el.scrollLeft + dir * el.clientWidth * 0.8));
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { el.scrollLeft = to; return; }
    var from = el.scrollLeft, t0 = null;
    function ease(p) { return p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; }
    function step(t) { if (t0 == null) t0 = t; var p = Math.min(1, (t - t0) / BDS_NAV_SLIDE_MS); el.scrollLeft = from + (to - from) * ease(p); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  return { left: s.sl > 1, right: s.sl < s.max - 1, overflow: s.max > 1, slide: slide, measure: measure };
}
/* Keep an element fully in view inside its scroller (keyboard focus), or centered (the current item on first show). */
function bdsNavReveal(scroller, el, center) {
  if (!scroller || !el) return;
  var a = scroller.getBoundingClientRect(), b = el.getBoundingClientRect(), pad = 56;
  if (center) { scroller.scrollLeft += (b.left + b.width / 2) - (a.left + a.width / 2); return; }
  if (b.left < a.left + pad) scroller.scrollLeft -= (a.left + pad) - b.left;
  else if (b.right > a.right - pad) scroller.scrollLeft += b.right - (a.right - pad);
}
/* Nav Scroll Arrow: the icon font's circle-left2 / circle-right2 at 20px in a 24px target, over a white disc. A pointer aid
   only: aria-hidden, out of the Tab order. */
function bdsNavArrow(p) {
  return h('button', { type: 'button', className: 'mngds-blocksds-nav__arrow', 'aria-hidden': 'true', tabIndex: -1, onClick: p.onClick },
    h(Icon, { name: p.direction === 'left' ? 'circle-left2' : 'circle-right2', size: 20 }));
}
/* The overflow pieces on one side: the 48px fade, plus (1280px and up) the 8px strip and the 36px slot with the arrow. */
function bdsNavEdge(p) {
  if (!p.show) return null;
  return h('div', { className: 'mngds-blocksds-nav__edge mngds-blocksds-nav__edge--' + p.side },
    p.desktop ? h('div', { className: 'mngds-blocksds-nav__edge-strip' }) : null,
    p.desktop ? h('div', { className: 'mngds-blocksds-nav__edge-slot' }, bdsNavArrow({ direction: p.side, onClick: p.onArrow })) : null,
    h('div', { className: 'mngds-blocksds-nav__edge-fade' }));
}
/* One item: type 'link' (an <a>), 'dropdown' (a button with aria-expanded / aria-controls) or 'tab' (an <a>, Regular,
   SemiBold when current). current: the 3px primary underline. open: the 3px gray/400 underline and the arrow turned up.
   bestReviews: the one exception (Karl, 2026-12-02), the item in a rounded tertiary block. */
function bdsNavItem(p) {
  var tab = p.type === 'tab';
  var cls = cx('mngds-blocksds-nav__item', tab && 'mngds-blocksds-nav__item--tab', p.current && 'is-current', p.open && 'is-open',
    p.bestReviews && 'is-bestreviews', stateClass(p.state));
  var kids = [
    p.bestReviews ? h('span', { key: 'f', className: 'mngds-blocksds-nav__br-fill', 'aria-hidden': 'true' }) : null,
    h('span', { key: 'l', className: 'mngds-blocksds-nav__label' }, p.label),
    p.type === 'dropdown' ? h('span', { key: 'c', className: 'mngds-blocksds-nav__chev' }, bdsNavChevron({ dir: 'down', size: 12 })) : null,
    h('span', { key: 'u', className: 'mngds-blocksds-nav__underline', 'aria-hidden': 'true' })];
  if (p.type === 'dropdown') return h('button', { type: 'button', className: cls, id: p.id, 'aria-expanded': String(!!p.open), 'aria-controls': p.controls,
    'aria-current': p.current ? 'true' : undefined, onClick: p.onClick, onFocus: p.onFocus, ref: p.innerRef }, kids);
  return h('a', { className: cls, id: p.id, href: p.href || '#', 'aria-current': p.current ? 'page' : undefined, onClick: p.onClick, onFocus: p.onFocus, ref: p.innerRef }, kids);
}

/* Nav Dropdown Panel. layout 'anchored' (under the item), 'band' (full width, columns centered) or 'list' (below 768px,
   one full-width column). rows: [{ label, href, onClick, emphasis?, children? }]; perCol: rows per column; footer:
   { label, href } (a link row under the columns, as BestReviews' "See all reviews"); emphasis: a row in the site's
   primary, Bold 700 (BestReviews' Deals); children: the row is a category header that opens in place to them (the third
   level, 2026-12-16): one open at a time, all closed whenever the panel opens. */
function BdsNavPanel(p) {
  var rows = p.rows || [], cols = [], per = p.perCol || BDS_NAV_ROWS_PER_COL;
  if (p.layout === 'list') cols = [rows];
  else for (var i = 0; i < rows.length; i += per) cols.push(rows.slice(i, i + per));
  var inset = p.inset || 0;
  var style = p.layout === 'anchored' ? { left: p.left, width: cols.length * BDS_NAV_COL_W + 2 * BDS_NAV_PANEL_SIDE + 2 } : { left: inset, right: inset };
  var os = React.useState(-1), openRow = os[0], setOpenRow = os[1];
  var pid = p.id || 'mngds-top-nav-panel';
  function row(r, key, sub) {
    return h('a', { key: key, className: cx('mngds-top-nav__row', r.emphasis && 'mngds-top-nav__row--emphasis', sub && 'mngds-top-nav__row--sub'),
      href: r.href || '#', title: typeof r.label === 'string' ? r.label : undefined, style: r.style,
      onClick: function (e) { if (r.onClick) r.onClick(e); if (p.onPick) p.onPick(e, r); } }, r.label);
  }
  function item(r, idx) {
    if (!r.children || !r.children.length) return row(r);
    var open = openRow === idx, listId = pid + '-sub' + idx;
    return [
      h('button', { key: 't', type: 'button', className: cx('mngds-top-nav__row', 'mngds-top-nav__row--toggle'), 'aria-expanded': String(open), 'aria-controls': listId,
          title: typeof r.label === 'string' ? r.label : undefined, onClick: function () { setOpenRow(open ? -1 : idx); } },
        h('span', { className: 'mngds-top-nav__row-label' }, r.label),
        h('span', { className: 'mngds-top-nav__row-chev', 'aria-hidden': 'true' }, bdsNavChevron({ dir: 'down', size: 12 }))),
      h('div', { key: 's', className: 'mngds-top-nav__sub', 'data-open': String(open) },
        h('div', { className: 'mngds-top-nav__sub-in' },
          h('ul', { id: listId, className: 'mngds-top-nav__sub-list' }, r.children.map(function (c, ci) { return h('li', { key: ci }, row(c, ci, true)); }))))];
  }
  var start = 0;
  return h('div', { id: p.id, className: cx('mngds-top-nav__panel', 'mngds-top-nav__panel--' + p.layout, p.footer && 'mngds-top-nav__panel--has-foot'), style: style },
    h('div', { className: 'mngds-top-nav__cols' }, cols.map(function (c, ci) {
      var base = start; start += c.length;
      return h('ul', { key: ci, className: 'mngds-top-nav__col' }, c.map(function (r, ri) { return h('li', { key: ri }, item(r, base + ri)); }));
    })),
    p.footer ? h('div', { className: 'mngds-top-nav__foot' }, row({ label: h('span', { className: 'mngds-top-nav__more' }, p.footer.label,
      typeof p.footer.label === 'string' ? h(Icon, { name: 'arrow-right8', size: 12, className: 'mngds-top-nav__more-arrow' }) : null),
      href: p.footer.href, onClick: p.footer.onClick, style: p.layout === 'band' ? { width: cols.length * BDS_NAV_COL_W } : undefined }, 'f')) : null);
}

/* Sample content for the draft variant (Fakeville, as the rest of the system; the BestReviews categories and Deals as the
   BestReviews landing page). The first row of a dropdown is the section front. */
function bdsNavRows(list) { return list.map(function (l) { return { label: l, href: '#' }; }); }
var BDS_BR_CATEGORIES = ['Baby, Kids, & Toys', 'Beauty & Personal Care', 'Capes & Cauldrons', 'Electronics', 'Fashion & Apparel',
  'Gnomes & Goblins', 'Health & Wellness', 'Home & Office', 'Kitchen & Dining', 'Llamas & Alpacas', 'Patio, Lawn, & Garden', 'Pets',
  'Sports, Outdoors, & Travel', 'Miscellaneous'];
var BDS_TOP_NAV_ITEMS = [
  { label: 'News', rows: bdsNavRows(['News', 'Fakeville Local', 'Weather', 'Traffic', 'Crime and Public Safety']) },
  { label: 'Sportsball', current: true, rows: bdsNavRows(['Sportsball', 'Fakeville Fliers', 'High School', 'College', 'Soccer', 'Golf', 'Outdoors']) },
  { label: 'Stuff Happening', rows: bdsNavRows(['Stuff Happening', 'Food & Drink', 'Movies', 'Music', 'Theater & Arts', 'Travel', 'Books', 'Casinos', 'Things To Do']) },
  { label: 'Business', rows: bdsNavRows(['Business', 'Real Estate', 'Technology', 'Careers']) },
  { label: 'Politics', rows: bdsNavRows(['Politics', 'Elections']) },
  { label: 'Opinion' },
  { label: 'Obituaries', rows: bdsNavRows(['Obituaries', 'News Obituaries', 'Place an Obituary']) },
  { label: 'Sponsored Content' },
  { label: 'BestReviews', bestReviews: true, cols: 4, rows: bdsNavRows(BDS_BR_CATEGORIES).concat([{ label: 'Deals', href: '#', emphasis: true }]),
    footer: { label: 'See all reviews', href: '#' } }
];

/* variant 'BlocksDS Dropdowns'. items: [{ label, href, onClick, id, current?, rows?, cols?, footer?, bestReviews? }];
   currentIndex (or an item's current); panelWidth 'item' (default) | 'full' | 'mixed'; fullWidth (= 'full'); panelInset;
   onOpenChange(index, item); onNavigate(item, row?); defaultOpenIndex (a dropdown open on first render, for previews). Click opens a dropdown (hover never does); Esc, a click outside, focus
   leaving, following a link or scrolling away (the page, or the bar itself) closes it. */
function TopNavBlocksDs(props) {
  var items = (props.items || BDS_TOP_NAV_ITEMS).map(function (it) { return typeof it === 'string' ? { label: it } : it; });
  var current = props.currentIndex != null ? props.currentIndex : items.findIndex(function (it) { return it.current; });
  var rootRef = React.useRef(null), scRef = React.useRef(null), itemRefs = React.useRef([]);
  var w = useBdsNavWidth(rootRef), desktop = w >= BDS_NAV_DESKTOP, sc = useBdsNavScroller(scRef, [items.length]);
  var os = React.useState(props.defaultOpenIndex != null ? props.defaultOpenIndex : -1), open = os[0], setOpen = os[1];
  var ps = React.useState(null), pos = ps[0], setPos = ps[1];
  var uid = React.useRef(props.id || 'mngds-tn' + Math.random().toString(36).slice(2, 7)).current;
  React.useLayoutEffect(function () { if (current >= 0) bdsNavReveal(scRef.current, itemRefs.current[current], true); sc.measure(); }, [w > 0]);
  React.useEffect(function () {
    if (open < 0) return undefined;
    function onDoc(e) { if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(-1); }
    function onKey(e) { if (e.key === 'Escape') { var b = itemRefs.current[open]; setOpen(-1); if (b) b.focus(); } }
    document.addEventListener('mousedown', onDoc); document.addEventListener('keydown', onKey);
    return function () { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [open]);
  /* Scrolling away closes the open dropdown (Karl, 2026-12-03): the page (or any scroller holding the Top Nav) moving more
     than 8px, or the bar scrolling sideways. Scrolling inside the dropdown doesn't count, nor the scrolls the browser makes to
     show a focused item or row (for half a second after focus moves in the Top Nav). Focus in the dropdown goes back to its item. */
  React.useEffect(function () {
    if (open < 0) return undefined;
    var root = rootRef.current, bar = scRef.current, focusAt = Date.now(), start = new Map();
    function close() {
      var pe = document.getElementById(uid + '-p' + open), b = itemRefs.current[open];
      var back = pe && pe.contains(document.activeElement);
      setOpen(-1); if (back && b) b.focus({ preventScroll: true });
    }
    function at(t) { return t === document.scrollingElement ? [window.scrollX, window.scrollY] : [t.scrollLeft, t.scrollTop]; }
    function onFocusIn(e) { if (root && root.contains(e.target)) focusAt = Date.now(); }
    function onScroll(e) {
      var t = e.target === document ? document.scrollingElement : e.target;
      if (!t || !root) return;
      var settling = Date.now() - focusAt < 500;
      if (t === bar) { if (!settling) close(); return; }
      if (root.contains(t) || !t.contains(root)) return;
      if (!start.has(t) || settling) { start.set(t, at(t)); return; }
      var a = start.get(t), b = at(t);
      if (Math.abs(b[0] - a[0]) > 8 || Math.abs(b[1] - a[1]) > 8) close();
    }
    var n = root && root.parentElement, list = [document.scrollingElement];
    while (n) { list.push(n); n = n.parentElement; }
    list.forEach(function (t) { if (t) start.set(t, at(t)); });
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    document.addEventListener('focusin', onFocusIn);
    return function () { document.removeEventListener('scroll', onScroll, { capture: true }); document.removeEventListener('focusin', onFocusIn); };
  }, [open]);
  /* Place the open panel: left edges meet; near the right edge, right edges meet. Re-placed while the bar scrolls. */
  function place() {
    if (open < 0) { setPos(null); return; }
    var b = itemRefs.current[open], r = rootRef.current; if (!b || !r) return;
    var a = r.getBoundingClientRect(), c = b.getBoundingClientRect();
    setPos({ left: Math.round(c.left - a.left), right: Math.round(c.right - a.left) });
  }
  React.useLayoutEffect(place, [open, w]);
  React.useEffect(function () { var el = scRef.current; if (!el) return undefined; el.addEventListener('scroll', place, { passive: true }); return function () { el.removeEventListener('scroll', place); }; }, [open]);
  /* onOpenChange(index, item) (Karl, 2026-12-16): a dropdown opened (its index) or closed (-1), so a page can show a scrim. */
  var first = React.useRef(true);
  React.useEffect(function () { if (first.current) { first.current = false; return; } if (props.onOpenChange) props.onOpenChange(open, open >= 0 ? items[open] : null); }, [open]);
  var panel = null;
  if (open >= 0 && pos) {
    var it = items[open], rows = it.rows || [], ncol = it.cols || Math.ceil(rows.length / BDS_NAV_ROWS_PER_COL), perCol = Math.ceil(rows.length / ncol);
    /* panelWidth (Karl, 2026-12-16): 'item' (the default: anchored under the item from 1040px, at any column count; the band
       from 768 to 1039px), 'full' (every dropdown the full-width band from 768px; fullWidth: true says the same; panelInset
       in from each side) or 'mixed' (from 768px, 1 or 2 columns hug under the item, 3 or 4 are the band). Below 768px: the list. */
    var mode = props.panelWidth || (props.fullWidth ? 'full' : 'item');
    var layout = w < BDS_NAV_LIST_MAX ? 'list'
      : mode === 'full' ? 'band'
      : mode === 'mixed' ? (ncol > 2 ? 'band' : 'anchored')
      : (w < BDS_NAV_ANCHOR_MIN ? 'band' : 'anchored');
    var pw = ncol * BDS_NAV_COL_W + 2 * BDS_NAV_PANEL_SIDE + 2, left = pos.left + pw <= w ? pos.left : pos.right - pw;
    left = Math.max(0, Math.min(left, w - pw));
    panel = h(BdsNavPanel, { key: 'p' + open, id: uid + '-p' + open, rows: rows, perCol: perCol, footer: it.footer, layout: layout, left: left,
      inset: mode === 'mixed' ? 0 : props.panelInset,
      onPick: function (e, r) { setOpen(-1); if (props.onNavigate) { e.preventDefault(); props.onNavigate(it, r); } } });
  }
  return h('div', Object.assign(rest(props, ['variant', 'items', 'label', 'className', 'currentIndex', 'panelWidth', 'fullWidth', 'panelInset', 'onOpenChange', 'onNavigate', 'id', 'defaultOpenIndex']), {
      ref: rootRef, id: props.id, className: cx('mngds-top-nav', 'mngds-top-nav--blocksds-dropdowns', 'mngds-blocksds-nav', props.className),
      onBlur: function (e) { if (open >= 0 && rootRef.current && e.relatedTarget && !rootRef.current.contains(e.relatedTarget)) setOpen(-1); }
    }),
    h('nav', { className: 'mngds-blocksds-nav__bar', 'aria-label': props.label || 'Main' },
      h('div', { className: 'mngds-blocksds-nav__scroller', ref: scRef },
        h('ul', { className: cx('mngds-blocksds-nav__list', !sc.overflow && 'mngds-blocksds-nav__list--center') }, items.map(function (it, i) {
          var dd = it.rows && it.rows.length;
          return h('li', { key: it.id || i }, bdsNavItem({
            label: it.label, href: it.href, type: dd ? 'dropdown' : 'link', bestReviews: it.bestReviews,
            current: i === current, open: i === open, controls: dd ? uid + '-p' + i : undefined, id: it.id,
            innerRef: function (el) { itemRefs.current[i] = el; },
            onFocus: function (e) { bdsNavReveal(scRef.current, e.currentTarget); },
            onClick: dd ? function () { setOpen(open === i ? -1 : i); }
              : function (e) { if (it.onClick) it.onClick(e); if (props.onNavigate) { e.preventDefault(); props.onNavigate(it); } }
          }));
        }))),
      bdsNavEdge({ side: 'left', show: sc.left, desktop: desktop, onArrow: function () { setOpen(-1); sc.slide(-1); } }),
      bdsNavEdge({ side: 'right', show: sc.right, desktop: desktop, onArrow: function () { setOpen(-1); sc.slide(1); } })),
    panel,
    h(DraftLabel, null));
}

function TopNav(props) {
  if (props.variant === 'BlocksDS Dropdowns') return h(TopNavBlocksDs, props);
  var items = props.items || TOP_NAV_ITEMS;
  return h('nav', Object.assign(rest(props, ['variant', 'items', 'label', 'className']), {
      className: cx('mngds-top-nav', props.className), 'aria-label': props.label || 'Main'
    }),
    h('ul', { className: 'mngds-top-nav__list' }, items.map(function (item, i) {
      var it = typeof item === 'string' ? { label: item } : item;
      return h('li', { key: it.id || i, className: 'mngds-top-nav__item' },
        h(TopNavItem, { label: it.label, href: it.href, onClick: it.onClick, 'aria-current': it.current ? 'page' : undefined }));
    })));
}
