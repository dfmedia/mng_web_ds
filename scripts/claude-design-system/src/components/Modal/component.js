/* Modal (MNG Web Design System, Modal Panels page, 7913:16851). The refined modal (Karl approved the design
   2026-12-14; replaces ModalsCenter, removed 2026-12-14): a centered card with a sticky header (icon, title, optional
   subtitle, close), a body that scrolls (text, optional Message box and Form Field) and a sticky footer
   (optional link, Button Primary, link). 448px preferred width (a maximum), the screen less 24px each
   side on phones. Only the body scrolls; shadow/sticky shows on the header once the body has scrolled and on
   the footer while more is below. By default it is fixed over the viewport and rendered as a direct child of
   <body> (everything else is made inert); `inline` renders the card in flow for previews and canvases, and
   `scroll` forces a Figma scroll state there. */
var MODAL_FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
var MODAL_TEXT = [
  'Premium Digital gives you unlimited access on every device, the e-Edition, and members-only newsletters.',
  'Your new rate starts on your next billing date. You can change or cancel your plan any time in the Reader Dashboard.',
  'Taxes may apply. Offer valid for new upgrades only. Some features need the latest version of our app.',
  'By upgrading you agree to the Terms of Service and Privacy Policy.'
];

function Modal(props) {
  var device = props.device || 'Desktop';
  var forced = props.scroll || null; /* 'Fits' | 'More below' | 'Scrolled' | 'At end' (documentation states) */
  var bodyStyle = props.body === 'Panel' ? 'Panel' : 'Plain';
  var inline = !!props.inline;
  var isOpen = props.open !== false;
  var fixed = !inline && isOpen;
  var autoId = React.useId().replace(/[^A-Za-z0-9_-]/g, '');
  var titleId = 'mngds-modal-title-' + autoId, subId = 'mngds-modal-sub-' + autoId;
  var rootRef = React.useRef(null), cardRef = React.useRef(null), titleRef = React.useRef(null), scrollRef = React.useRef(null);
  var onCloseRef = React.useRef(props.onClose); onCloseRef.current = props.onClose;
  var st = React.useState({ overflow: false, top: 0, size: 0, atTop: true, atEnd: true, focusable: false }), sc = st[0], setSc = st[1];

  /* Fixed mode: render outside the page, make everything else inert, lock page scroll, move focus to the
     title, keep Tab inside the card, Esc closes, and give focus back when the modal closes. */
  React.useEffect(function () {
    if (!fixed) return undefined;
    var prev = document.activeElement, root = rootRef.current, card = cardRef.current, made = [];
    Array.prototype.forEach.call(document.body.children, function (el) {
      if (el === root || el.contains(root) || el.inert || el.tagName === 'SCRIPT') return;
      el.inert = true; made.push(el);
    });
    var html = document.documentElement, prevOverflow = html.style.overflow;
    html.style.overflow = 'hidden';
    if (titleRef.current) titleRef.current.focus({ preventScroll: true });
    function onKey(e) {
      if (e.key === 'Escape' && onCloseRef.current) { e.stopPropagation(); onCloseRef.current(e); return; }
      if (e.key !== 'Tab' || !card) return;
      var f = Array.prototype.filter.call(card.querySelectorAll(MODAL_FOCUSABLE), function (el) { return el.offsetParent !== null || el === document.activeElement; });
      if (!f.length) { e.preventDefault(); return; }
      var first = f[0], last = f[f.length - 1], a = document.activeElement;
      if (e.shiftKey && (a === first || a === titleRef.current || !card.contains(a))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (a === last || !card.contains(a))) { e.preventDefault(); first.focus(); }
    }
    document.addEventListener('keydown', onKey);
    return function () {
      document.removeEventListener('keydown', onKey);
      made.forEach(function (el) { el.inert = false; });
      html.style.overflow = prevOverflow;
      if (prev && prev.focus && document.contains(prev)) prev.focus({ preventScroll: true });
    };
  }, [fixed]);

  /* Scroll state: overflow, where the body is, and the indicator (4px inside the body's top, right and bottom). */
  function measure() {
    var el = scrollRef.current; if (!el) return;
    var max = el.scrollHeight - el.clientHeight, over = max > 1;
    var track = el.clientHeight - 8, size = over ? Math.max(24, Math.round(track * el.clientHeight / el.scrollHeight)) : 0;
    var top = over ? Math.round(4 + (track - size) * el.scrollTop / max) : 0;
    var n = { overflow: over, top: top, size: size, atTop: !over || el.scrollTop <= 1, atEnd: !over || el.scrollTop >= max - 1, focusable: !!el.querySelector(MODAL_FOCUSABLE) };
    setSc(function (p) { return p.overflow === n.overflow && p.top === n.top && p.size === n.size && p.atTop === n.atTop && p.atEnd === n.atEnd && p.focusable === n.focusable ? p : n; });
  }
  React.useLayoutEffect(function () {
    var el = scrollRef.current; if (!el) return undefined;
    if (forced && forced !== 'Fits') {
      var max = el.scrollHeight - el.clientHeight;
      el.scrollTop = forced === 'Scrolled' ? Math.round(max / 2) : forced === 'At end' ? max : 0;
    }
    measure();
    var ro = window.ResizeObserver ? new ResizeObserver(measure) : null;
    if (ro) { ro.observe(el); Array.prototype.forEach.call(el.children, function (c) { ro.observe(c); }); }
    return function () { if (ro) ro.disconnect(); };
  }, [forced, device, bodyStyle]);

  if (!isOpen) return null;

  var showIcon = props.showIcon !== false;
  var linkAbove = props.showLinkAbove ? h(ButtonLinkstyle, { key: 'a', label: props.linkAboveLabel || 'Learn More', onClick: props.onLinkAbove, href: props.linkAboveHref }) : null;
  var button = props.showButton !== false ? h(ButtonPrimary, { key: 'p', label: props.buttonLabel || 'Upgrade', onClick: props.onButton, href: props.buttonHref }) : null;
  var linkBelow = props.showLinkBelow !== false ? h(ButtonLinkstyle, { key: 'b', label: props.linkBelowLabel || 'Not Now', onClick: props.onLinkBelow, href: props.linkBelowHref }) : null;
  var footerItems = props.actions !== undefined ? props.actions : [linkAbove, button, linkBelow];
  var hasFooter = Array.isArray(footerItems) ? footerItems.some(Boolean) : footerItems != null;

  var paragraphs = forced === 'Fits' || (!forced && props.children == null && props.text == null) ? MODAL_TEXT.slice(0, 1) : MODAL_TEXT;
  var content = props.children != null ? props.children
    : (props.text != null ? (Array.isArray(props.text) ? props.text : [props.text]) : paragraphs).map(function (t, i) {
        return typeof t === 'string' ? h('p', { key: i, className: 'mngds-modal__paragraph' }, t) : t;
      });
  if (bodyStyle === 'Panel') content = h('div', { className: 'mngds-modal__panel' }, content);
  /* Show message (Message box, High, Modal, matching Size) first in the body; Show form field after the text. */
  var showSub = !!props.showSubtitle && props.subtitle !== '';
  var msg = props.showMessage ? h(MessageBox, Object.assign({ key: 'msg', priority: 'High', placement: 'Modal', size: device, showButton: false,
      title: props.messageTitle || 'Message title', message: props.messageText || 'One or two sentences that say what happened and what the reader can do next.',
      role: 'alert', className: 'mngds-modal__message' }, props.messageProps || {})) : null;
  var field = props.showFormField ? h(FormField, Object.assign({ key: 'ff', size: device, className: 'mngds-modal__field' }, props.formField || {})) : null;
  if (msg || field) content = [msg, h(React.Fragment, { key: 'c' }, content), field];

  var scrolling = forced ? forced !== 'Fits' : sc.overflow;
  var headerShadow = forced ? (forced === 'Scrolled' || forced === 'At end') : (sc.overflow && !sc.atTop);
  var footerShadow = forced ? (forced === 'More below' || forced === 'Scrolled') : (sc.overflow && !sc.atEnd);
  var scrollName = sc.overflow && !sc.focusable;

  var cardStyle = {};
  if (props.width != null) { cardStyle.maxWidth = typeof props.width === 'number' ? props.width + 'px' : props.width; if (inline) cardStyle.width = cardStyle.maxWidth; }
  if (inline && forced && forced !== 'Fits') cardStyle.height = 'var(--md-scroll-h)';

  var card = h('div', {
      ref: cardRef, className: cx('mngds-modal__card', 'mngds-modal__card--' + slug(device)), style: cardStyle,
      role: props.role === 'alertdialog' ? 'alertdialog' : 'dialog', 'aria-modal': 'true', 'aria-labelledby': titleId,
      'aria-describedby': showSub ? subId : undefined
    },
    h('div', { className: cx('mngds-modal__header', headerShadow && 'mngds-modal__header--shadow') },
      showIcon ? h('div', { className: 'mngds-modal__icon-box' }, h(Icon, { name: props.iconName || 'notification', size: 16, className: 'mngds-modal__icon' })) : null,
      h('div', { className: 'mngds-modal__text' },
        h('h2', { id: titleId, ref: titleRef, tabIndex: -1, className: 'mngds-modal__title' }, props.title != null ? props.title : 'Upgrade Your Subscription'),
        showSub ? h('p', { id: subId, className: 'mngds-modal__subtitle' }, props.subtitle != null ? props.subtitle : 'Sub-title text') : null)),
    h('div', { className: 'mngds-modal__body' },
      h('div', {
          ref: scrollRef, className: 'mngds-modal__body-scroll', onScroll: measure,
          tabIndex: scrollName ? 0 : undefined, role: scrollName ? 'region' : undefined, 'aria-labelledby': scrollName ? titleId : undefined
        }, content),
      scrolling && sc.size ? h('span', { className: 'mngds-modal__indicator', 'aria-hidden': 'true', style: { top: sc.top + 'px', height: sc.size + 'px' } }) : null),
    hasFooter ? h('div', { className: cx('mngds-modal__footer', footerShadow && 'mngds-modal__footer--shadow') }, footerItems) : null,
    /* Close: Button In-Line Close in the card's top-right corner, inside the card; last in the Tab order. */
    h(ButtonInLineClose, { className: 'mngds-modal__close', label: props.closeLabel || 'Close', onClick: props.onClose }));

  var used = ['device', 'scroll', 'body', 'inline', 'open', 'offsetTop', 'title', 'showIcon', 'iconName', 'text', 'children', 'actions',
    'showLinkAbove', 'showButton', 'showLinkBelow', 'linkAboveLabel', 'buttonLabel', 'linkBelowLabel', 'onLinkAbove', 'onButton', 'onLinkBelow',
    'linkAboveHref', 'buttonHref', 'linkBelowHref', 'onClose', 'closeLabel', 'role', 'width', 'overlay', 'className', 'style',
    'showSubtitle', 'subtitle', 'showMessage', 'messageTitle', 'messageText', 'messageProps', 'showFormField', 'formField'];
  /* A click on the overlay (outside the card) closes; pointers only, not announced. */
  function onOverlay(e) { if (props.onClose && !(cardRef.current && cardRef.current.contains(e.target))) props.onClose(e); }
  var pos = {};
  if (!inline) pos.top = (props.offsetTop || 0) + (typeof props.offsetTop === 'string' ? '' : 'px');
  var node = h('div', Object.assign(rest(props, used), {
      ref: rootRef,
      className: cx('mngds-modal', 'mngds-modal--' + slug(device), inline && 'mngds-modal--inline', inline && props.overlay && 'mngds-modal--overlay', props.className),
      style: Object.assign(pos, props.style), onClick: onOverlay
    }), card);
  return fixed && typeof ReactDOM !== 'undefined' && ReactDOM.createPortal && typeof document !== 'undefined'
    ? ReactDOM.createPortal(node, document.body) : node;
}
