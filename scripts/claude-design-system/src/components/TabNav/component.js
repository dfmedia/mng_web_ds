/* Tab Nav (WordPress Elements, Menus and Parts, 3629:44974).
   variant 'Default' (today's look, the default) is described here; variant 'BlocksDS With Breadcrumbs' (DRAFT, Karl,
   2026-12-17) is at the end of this file.
   Full-width color/gray/max bar with a 1px color/gray/300 bottom rule; Nav (1280 max, centered, 8px sides) holding a
   ul[role=tablist] of TabNavItem (8px apart, sideways scroll with the scrollbar hidden).
   Controlled with `selectedIndex` + `onChange`, or uncontrolled from `defaultSelectedIndex`.
   Keyboard (WAI-ARIA Tabs pattern, manual activation; Karl, 2026-11-04): only the selected tab is in the Tab order
   (tabindex 0, the others -1); Left / Right arrows move focus to the previous / next tab (wrapping), Home / End to the
   first / last; Enter or Space selects the focused tab (it's a button). Activation is manual because choosing For You can
   open the Welcome modal, which shouldn't happen just from arrowing past it.
   Overflow, option C1 (Karl, 2026-11-24; replaces the 2026-11-23 cut-in-half rule): when the tabs don't all fit, the
   bar stays full width, the tabs are 8px apart (spacing/100; Karl, 2026-11-24, was 24px), and the tab at the edge always
   shows part way: if it wouldn't, the gap narrows or widens in 4px steps (12, 4, 16px; Karl, 2026-11-24) until the
   edge tab shows 35-75% (else the step closest to half); the side with more tabs fades over 48px, and a chevron button (16px arrow-left /
   arrow-right, color/gray/300) sits on that side. The fade ends just inside the 36px chevron, so the cut tab still shows. A chevron
   scrolls about 80% of the visible width, sliding in 250ms ease-in-out, the section menu drawer's (Push Nav) speed
   (Karl, 2026-11-24: the browser's smooth scroll was too abrupt); instant with reduced motion. Chevrons are pointer
   aids: keyboard and screen-reader users move with the tablist's arrow keys, so the chevrons are aria-hidden and out
   of the Tab order. Re-measured on resize, on scroll and when fonts load. */
var TAB_NAV_CHEVRON = 36, TAB_NAV_FADE = 48, TAB_NAV_SLIDE_MS = 250;
/* Gap steps tried when the tabs overflow, nearest the 8px default first: 8, 12, 4, 16 (spacing/100, 150, 050, 200). */
var TAB_NAV_GAP_STEPS = [0, 4, -4, 8];
/* CSS ease-in-out, cubic-bezier(0.42, 0, 0.58, 1): solve x(t) = p by Newton steps, return y(t). */
function tabNavEase(p) {
  var t = p;
  for (var i = 0; i < 6; i++) {
    var x = 3 * 0.42 * t * (1 - t) * (1 - t) + 3 * 0.58 * t * t * (1 - t) + t * t * t - p;
    var dx = 3 * 0.42 * (1 - t) * (1 - 3 * t) + 3 * 0.58 * t * (2 - 3 * t) + 3 * t * t;
    if (Math.abs(x) < 1e-5 || !dx) break; t -= x / dx;
  }
  t = Math.min(1, Math.max(0, t));
  return 3 * t * t * (1 - t) + t * t * t;
}
/* variant 'Default' (today's look): the tablist above. */
function TabNavTabs(props) {
  var bp = props.breakpoint || 'Desktop';
  var tabs = props.tabs || [{ label: "Editor's Picks" }, { label: 'For You' }];
  var inner = React.useState(props.defaultSelectedIndex || 0);
  var selected = props.selectedIndex != null ? props.selectedIndex : inner[0];
  var listRef = React.useRef(null);
  var sc = React.useState({ sl: 0, max: 0 }), scroll = sc[0], setScroll = sc[1];
  var labels = tabs.map(function (t) { return t.label; }).join('\u0001');
  function measure() {
    var list = listRef.current; if (!list) return;
    var max = Math.max(0, list.scrollWidth - list.clientWidth);
    setScroll(function (o) { return (o.sl === list.scrollLeft && o.max === max) ? o : { sl: list.scrollLeft, max: max }; });
  }
  React.useLayoutEffect(function () {
    var list = listRef.current;
    if (!list) return undefined;
    function fit() {
      list.style.gap = '';
      var base = parseFloat(window.getComputedStyle(list).columnGap) || 8;
      var items = list.children, n = items.length;
      if (!n || list.scrollWidth <= list.clientWidth + 1) { measure(); return; }
      var w = [], i; for (i = 0; i < n; i++) w.push(items[i].offsetWidth);
      var edge = list.clientWidth - TAB_NAV_CHEVRON, best = base, bestScore = Infinity;
      for (var k = 0; k < TAB_NAV_GAP_STEPS.length; k++) {
        var g = base + TAB_NAV_GAP_STEPS[k], left = 0, f = -1;
        for (i = 0; i < n; i++) {
          if (left + w[i] > edge) { f = left >= edge ? -1 : (edge - left) / w[i]; break; }
          left += w[i] + g;
        }
        if (f >= 0.35 && f <= 0.75) { best = g; break; }
        if (f > 0 && Math.abs(f - 0.55) < bestScore) { bestScore = Math.abs(f - 0.55); best = g; }
      }
      if (best !== base) list.style.gap = best + 'px';
      measure();
    }
    fit();
    var ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(fit) : null;
    if (ro) ro.observe(list.parentNode); else window.addEventListener('resize', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    return function () { if (ro) ro.disconnect(); else window.removeEventListener('resize', fit); };
  }, [labels, bp]);
  function pick(i, e) {
    if (props.selectedIndex == null) inner[1](i);
    if (props.onChange) props.onChange(i, e);
  }
  function onKey(e) {
    var list = e.currentTarget, btns = list.querySelectorAll('[role="tab"]'), n = btns.length;
    var at = Array.prototype.indexOf.call(btns, e.target);
    if (at < 0 || !n) return;
    var to = e.key === 'ArrowRight' ? (at + 1) % n : e.key === 'ArrowLeft' ? (at - 1 + n) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1;
    if (to < 0) return;
    e.preventDefault();
    for (var k = 0; k < n; k++) btns[k].setAttribute('tabindex', k === to ? '0' : '-1');
    btns[to].focus();
    btns[to].scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  var slideRef = React.useRef(0);
  React.useEffect(function () { return function () { cancelAnimationFrame(slideRef.current); }; }, []);
  function page(dir) {
    var list = listRef.current; if (!list) return;
    var max = list.scrollWidth - list.clientWidth, from = list.scrollLeft;
    var to = Math.max(0, Math.min(max, from + dir * list.clientWidth * 0.8));
    cancelAnimationFrame(slideRef.current);
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || to === from) { list.scrollLeft = to; measure(); return; }
    var start = null;
    function step(now) {
      if (start === null) start = now;
      var p = Math.min(1, (now - start) / TAB_NAV_SLIDE_MS);
      list.scrollLeft = from + (to - from) * tabNavEase(p);
      if (p < 1) slideRef.current = requestAnimationFrame(step); else measure();
    }
    slideRef.current = requestAnimationFrame(step);
  }
  var moreL = scroll.max > 1 && scroll.sl > 1, moreR = scroll.max > 1 && scroll.sl < scroll.max - 1;
  var C = TAB_NAV_CHEVRON + 'px', F = (TAB_NAV_CHEVRON + TAB_NAV_FADE) + 'px';
  var stops = moreL && moreR ? 'transparent ' + C + ', #000 ' + F + ', #000 calc(100% - ' + F + '), transparent calc(100% - ' + C + ')'
    : moreR ? '#000 calc(100% - ' + F + '), transparent calc(100% - ' + C + ')'
    : moreL ? 'transparent ' + C + ', #000 ' + F : null;
  var mask = stops ? { WebkitMaskImage: 'linear-gradient(90deg, ' + stops + ')', maskImage: 'linear-gradient(90deg, ' + stops + ')' } : null;
  function chevron(dir) {
    return h('button', { type: 'button', tabIndex: -1, 'aria-hidden': 'true',
        className: cx('mngds-tab-nav__chevron', 'mngds-tab-nav__chevron--' + (dir < 0 ? 'left' : 'right')),
        onClick: function () { page(dir); } },
      h(Icon, { name: dir < 0 ? 'arrow-left' : 'arrow-right', size: 16 }));
  }
  return h('div', Object.assign(rest(props, ['variant', 'breakpoint', 'tabs', 'selectedIndex', 'defaultSelectedIndex', 'onChange', 'aria-label', 'className']), {
      className: cx('mngds-tab-nav', 'mngds-tab-nav--' + slug(bp), props.className)
    }),
    h('div', { className: 'mngds-tab-nav__nav' },
      h('ul', { ref: listRef, className: 'mngds-tab-nav__tab-list', role: 'tablist', 'aria-label': props['aria-label'] || undefined,
          onKeyDown: onKey, onScroll: measure, style: mask || undefined },
        tabs.map(function (t, i) {
          var on = i === selected;
          return h('li', { key: t.id || i, role: 'presentation', className: 'mngds-tab-nav__item' },
            h(TabNavItem, {
              id: t.id, label: t.label, controls: t.panelId, selected: on, tabIndex: on ? 0 : -1,
              onClick: function (e) { pick(i, e); }
            }));
        })),
      moreL ? chevron(-1) : null,
      moreR ? chevron(1) : null),
    h('span', { className: 'mngds-tab-nav__bottom-border', 'aria-hidden': 'true' }));
}

/* ---------- variant 'BlocksDS With Breadcrumbs' (DRAFT, Karl, 2026-12-17) ----------
   Tab Nav With Breadcrumbs from Karl's nav explorations (best_reviews_ui explorations/nav, the 2026-12-16 version; Figma
   WordPress Elements › Homepage › Blocks › Blocks Tab Nav With Breadcrumbs Container 3924:46401). A nav of links with
   aria-current="page" on the current one, not ARIA tabs. crumbs: [{ label, href }] (the last is the current page; fewer
   than 2 = a section front: no breadcrumbs, only the tabs, 8px in from each edge); tabs: [{ label, href, onClick, id }];
   currentIndex: the current tab, or null for none (a category's own page). 768px and up: one row (breadcrumbs, divider,
   tabs; only the tabs scroll). Below 768px: Stacked, the breadcrumbs on their own 40px row, dropping their highest levels
   when they don't fit. Circled arrows at 1280px and up, the 48px fade below. Uses the BlocksDS nav pieces in TopNav. It
   carries the DRAFT COMPONENT label. */
var BDS_BKT_SUBCATEGORIES = ['Baby Carriers', 'Baby Monitors', 'Bath & Potty', 'Car Seats', 'Cribs & Bassinets', 'Diapering', 'Feeding',
  'High Chairs', "Kids' Furniture", 'Learning Toys', 'Nursery Decor', 'Outdoor Play', 'Strollers', 'Swings & Bouncers', 'Toys & Games'];
var BDS_TAB_NAV_CRUMBS = [{ label: 'BestReviews', href: '#' }, { label: 'Baby, Kids, & Toys' }];
/* Phones (Stacked): when the trail is wider than its row, the highest levels drop one at a time until the rest fit; the
   current page always stays (Karl, 2026-12-03). It never wraps or scrolls. */
function TabNavBdsCrumbs(p) {
  var c = p.crumbs || [], olRef = React.useRef(null), st = React.useState(0), drop = st[0], setDrop = st[1];
  React.useLayoutEffect(function () { setDrop(0); }, [p.fit, p.width, c.length]);
  React.useLayoutEffect(function () {
    var el = olRef.current;
    if (p.fit && el && el.scrollWidth > el.clientWidth + 1 && drop < c.length - 1) setDrop(drop + 1);
  });
  var shown = p.fit ? c.slice(drop) : c;
  return h('nav', { 'aria-label': 'Breadcrumb', className: 'mngds-tab-nav__crumbs-nav' },
    h('ol', { className: cx('mngds-tab-nav__crumbs-list', p.fit && 'mngds-tab-nav__crumbs-list--fit'), ref: olRef }, shown.map(function (k, i) {
      var last = i === shown.length - 1;
      return h('li', { key: i + drop },
        last ? h('span', { className: 'mngds-tab-nav__crumb', 'aria-current': 'page' }, k.label)
          : h('a', { className: 'mngds-tab-nav__crumb', href: k.href || '#', onClick: k.onClick }, k.label),
        last ? null : h('span', { className: 'mngds-tab-nav__crumb-sep', 'aria-hidden': 'true' }, bdsNavChevron({ dir: 'right', size: 14, stroke: 2 })));
    })));
}
function TabNavBlocksDs(props) {
  var crumbs = props.crumbs || BDS_TAB_NAV_CRUMBS;
  var tabs = (props.tabs || bdsNavRows(BDS_BKT_SUBCATEGORIES)).map(function (t) { return typeof t === 'string' ? { label: t } : t; });
  var current = props.currentIndex != null ? props.currentIndex : -1;
  var rootRef = React.useRef(null), scRef = React.useRef(null), tabRefs = React.useRef([]);
  var noCrumbs = crumbs.length < 2; // a section front: no child level, so no breadcrumbs, only the tabs (Karl, 2026-12-02)
  var w = useBdsNavWidth(rootRef), desktop = w >= BDS_NAV_DESKTOP, stacked = !noCrumbs && w > 0 && w < BDS_NAV_LIST_MAX;
  var sc = useBdsNavScroller(scRef, [tabs.length, stacked, noCrumbs]);
  React.useLayoutEffect(function () { if (current >= 0) bdsNavReveal(scRef.current, tabRefs.current[current], true); sc.measure(); }, [w > 0, stacked]);
  var parent = props.label || (crumbs.length > 1 ? crumbs[crumbs.length > 2 ? crumbs.length - 2 : 1].label : (crumbs[0] ? crumbs[0].label : 'Pages'));
  var tabsEl = h('div', { className: 'mngds-tab-nav__bds-tabs' },
    h('nav', { 'aria-label': typeof parent === 'string' ? parent : 'Pages' },
      h('div', { className: 'mngds-blocksds-nav__scroller', ref: scRef },
        h('ul', { className: 'mngds-blocksds-nav__list' }, tabs.map(function (t, i) {
          return h('li', { key: t.id || i }, bdsNavItem({ type: 'tab', label: t.label, href: t.href, id: t.id, current: i === current,
            innerRef: function (el) { tabRefs.current[i] = el; },
            onFocus: function (e) { bdsNavReveal(scRef.current, e.currentTarget); },
            onClick: function (e) { if (t.onClick) t.onClick(e); if (props.onNavigate) { e.preventDefault(); props.onNavigate(t, i); } } }));
        })))),
    bdsNavEdge({ side: 'left', show: sc.left, desktop: desktop, onArrow: function () { sc.slide(-1); } }),
    bdsNavEdge({ side: 'right', show: sc.right, desktop: desktop, onArrow: function () { sc.slide(1); } }));
  return h('div', Object.assign(rest(props, ['variant', 'crumbs', 'tabs', 'currentIndex', 'label', 'onNavigate', 'className', 'breakpoint']), {
      ref: rootRef,
      className: cx('mngds-tab-nav--blocksds-with-breadcrumbs', 'mngds-blocksds-nav', stacked && 'mngds-tab-nav--stacked', noCrumbs && 'mngds-tab-nav--no-crumbs', props.className)
    }),
    noCrumbs ? h('div', { className: 'mngds-tab-nav__bds-row' }, tabsEl)
    : stacked
      ? [h('div', { key: 'c', className: 'mngds-tab-nav__crumbs' }, h(TabNavBdsCrumbs, { crumbs: crumbs, fit: true, width: w })),
         h('div', { key: 't', className: 'mngds-tab-nav__bds-row' }, tabsEl)]
      : h('div', { className: 'mngds-tab-nav__bds-row' },
          h('div', { className: 'mngds-tab-nav__crumbs' }, h(TabNavBdsCrumbs, { crumbs: crumbs })),
          h('span', { className: 'mngds-tab-nav__divider', 'aria-hidden': 'true' }), tabsEl),
    h(DraftLabel, null));
}

function TabNav(props) {
  return props.variant === 'BlocksDS With Breadcrumbs' ? h(TabNavBlocksDs, props) : h(TabNavTabs, props);
}
