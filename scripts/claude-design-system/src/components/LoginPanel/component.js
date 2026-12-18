/* LoginPanel (MNG Web Design System, Embedded Login page, 7654:903). The Embedded Login panel on screen:
   HeaderSticky, Body and FooterSticky in a 324px panel (Modal Frame: white, 8px corners, top corners only when
   bottom-docked, drop shadow 16 / 6,8 at 25%) over a 25% black overlay. Placement (keyboard closed): phones
   (XS-Fold, SM-Mobile) bottom-docked; tablets and desktop centered (Standard view) or, for the Social One Tap view,
   80px from the top and 40px from the right (NearLogin). The panel hugs its content and is never taller than the
   visible area (16px top and bottom margins; keyboard open: 8px), then only the body scrolls. Keyboard (approved
   2026-11-04): the visible area comes from window.visualViewport; centered panels stay centered in it, near-login
   keeps its top anchor, bottom-docked rides the top of the keyboard; compact mode under 560px (48px header,
   footer = main button only, the link and Terms rows at the end of the body).
   `inline` draws a whole Figma screen (Device × Position × Keyboard) for documentation; otherwise the panel is
   fixed over the page, rendered as a direct child of <body>: Standard is a modal dialog (focus into it, Tab wraps,
   Esc closes, the rest of the page inert and scroll-locked); Social One Tap isn't modal and never takes focus. */
var OC_SCREENS = { 'XS-Fold': [340, 882], 'SM-Mobile': [360, 800], 'MD-TabletVertical': [768, 1024], 'LG-TabletHorizontal': [1024, 768], 'XL-Desktop': [1280, 960] };
var OC_KEYBOARD = { 'XS-Fold': 343, 'SM-Mobile': 386, 'MD-TabletVertical': 380, 'LG-TabletHorizontal': 400 }; /* Figma keyboard mock-up heights */
var OC_COMPACT_BELOW = 560;
var OC_FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
function ocDeviceFor(w) { return w >= 1280 ? 'XL-Desktop' : w >= 1024 ? 'LG-TabletHorizontal' : w >= 768 ? 'MD-TabletVertical' : w >= 360 ? 'SM-Mobile' : 'XS-Fold'; }
function useOverlayViewport(active) {
  var st = React.useState(null);
  React.useEffect(function () {
    if (!active) return undefined;
    var vv = window.visualViewport;
    function measure() {
      var hgt = vv ? vv.height : window.innerHeight, top = vv ? vv.offsetTop : 0, w = vv ? vv.width : window.innerWidth;
      var kb = !!vv && (window.innerHeight - vv.height) >= 100;
      st[1](function (p) { return p && p.height === hgt && p.top === top && p.width === w && p.keyboard === kb ? p : { height: hgt, top: top, width: w, keyboard: kb }; });
    }
    measure();
    var t = vv || window;
    t.addEventListener('resize', measure); if (vv) vv.addEventListener('scroll', measure);
    return function () { t.removeEventListener('resize', measure); if (vv) vv.removeEventListener('scroll', measure); };
  }, [active]);
  return st[0];
}
function LoginPanel(props) {
  var inline = !!props.inline;
  var isOpen = props.open !== false;
  var fixed = !inline && isOpen;
  var vp = useOverlayViewport(fixed);
  var bodyProps = props.body || {};
  var oneTap = props.view === 'Social One Tap' || bodyProps.content === 'Social One Tap' || props.position === 'NearLogin';
  var device = props.device || (inline ? 'MD-TabletVertical' : ocDeviceFor(vp ? vp.width : 1280));
  var phone = device === 'XS-Fold' || device === 'SM-Mobile';
  var position = phone ? 'BottomDocked' : oneTap ? 'NearLogin' : (props.position === 'BottomDocked' ? 'BottomDocked' : 'CenterScreen');
  var keyboard = inline ? (props.keyboard === 'Open' && !oneTap && device !== 'XL-Desktop') : !!(vp && vp.keyboard);
  var screen = OC_SCREENS[device];
  var visible = inline ? (keyboard ? screen[1] - (OC_KEYBOARD[device] || 0) : screen[1]) : (vp ? vp.height : null);
  var compact = props.compact != null ? !!props.compact : (keyboard && visible != null && visible < OC_COMPACT_BELOW);
  var loading = bodyProps.content === 'Loading';
  var showFooter = props.showFooter != null ? !!props.showFooter : !(oneTap || loading);
  var footerProps = props.footer || {};
  var waiting = !!footerProps.loading;
  var autoId = React.useId().replace(/[^A-Za-z0-9_-]/g, '');
  var headingId = bodyProps.headingId || 'mngds-oc-title-' + autoId;
  var rootRef = React.useRef(null), panelRef = React.useRef(null);
  /* Sticky shadows only when the body is cut off (Karl, 2026-12-14): header once scrolled, footer while more is below. */
  var cutState = React.useState({ above: false, below: false }), cut = cutState[0], setCut = cutState[1];
  React.useEffect(function () {
    var panel = panelRef.current; if (!panel) return;
    var sc = panel.querySelector('.mngds-body__scroll'); if (!sc) return;
    function check() {
      var above = sc.scrollTop > 0, below = sc.scrollTop + sc.clientHeight < sc.scrollHeight - 1;
      setCut(function (c) { return c.above === above && c.below === below ? c : { above: above, below: below }; });
    }
    check(); sc.addEventListener('scroll', check, { passive: true });
    var ro = window.ResizeObserver ? new ResizeObserver(check) : null; if (ro) { ro.observe(sc); if (sc.firstElementChild) ro.observe(sc.firstElementChild); }
    return function () { sc.removeEventListener('scroll', check); if (ro) ro.disconnect(); };
  });
  var onCloseRef = React.useRef(props.onClose); onCloseRef.current = props.onClose;
  var modal = fixed && !oneTap;

  /* Standard view: a modal dialog. Render outside the page, make everything else inert, lock page scroll, move
     focus to the title, Tab wraps inside the panel, Esc closes, and focus goes back when it closes. */
  React.useEffect(function () {
    if (!modal) return undefined;
    var prev = document.activeElement, root = rootRef.current, panel = panelRef.current, made = [];
    Array.prototype.forEach.call(document.body.children, function (el) {
      if (el === root || el.contains(root) || el.inert || el.tagName === 'SCRIPT') return;
      el.inert = true; made.push(el);
    });
    var html = document.documentElement, prevOverflow = html.style.overflow;
    html.style.overflow = 'hidden';
    var title = document.getElementById(headingId);
    if (title) { title.setAttribute('tabindex', '-1'); title.focus({ preventScroll: true }); }
    function onKey(e) {
      if (e.key === 'Escape' && onCloseRef.current) { e.stopPropagation(); onCloseRef.current(e); return; }
      if (e.key !== 'Tab' || !panel) return;
      var f = Array.prototype.filter.call(panel.querySelectorAll(OC_FOCUSABLE), function (el) { return el.offsetParent !== null || el === document.activeElement; });
      if (!f.length) { e.preventDefault(); return; }
      var first = f[0], last = f[f.length - 1], a = document.activeElement;
      if (e.shiftKey && (a === first || a === title || !panel.contains(a))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (a === last || !panel.contains(a))) { e.preventDefault(); first.focus(); }
    }
    document.addEventListener('keydown', onKey);
    return function () {
      document.removeEventListener('keydown', onKey);
      made.forEach(function (el) { el.inert = false; });
      html.style.overflow = prevOverflow;
      if (prev && prev.focus && document.contains(prev)) prev.focus({ preventScroll: true });
    };
  }, [modal, headingId]);

  if (!isOpen) return null;

  /* Tap the overlay (pointer only): Never / Always / 'Only when the form is empty' (default; `formEmpty`). */
  function onOverlay(e) {
    if (e.target !== e.currentTarget || !props.onClose) return;
    var rule = props.overlayClose || 'Only when the form is empty';
    if (rule === 'Never') return;
    if (rule === 'Always' || props.formEmpty !== false) {
      if (document.activeElement && panelRef.current && panelRef.current.contains(document.activeElement) && document.activeElement.matches('input,textarea')) { document.activeElement.blur(); return; }
      props.onClose(e);
    }
  }

  var extras = compact && showFooter && (footerProps.showLink !== false || footerProps.showTerms !== false) ? h('div', { className: 'mngds-login-panel__extras' },
    footerProps.showLink !== false ? h('div', { className: 'mngds-footer-sticky__link-row' },
      h('span', { className: 'mngds-footer-sticky__question' }, footerProps.linkQuestion != null ? footerProps.linkQuestion : 'Need an account?'),
      h(ButtonLinkstyle, { label: footerProps.linkLabel || 'Create Account', href: footerProps.linkHref, onClick: footerProps.onLink, disabled: waiting })) : null,
    footerProps.showTerms !== false ? h('div', { className: 'mngds-footer-sticky__terms' },
      h(Hyperlink, { label: 'Terms of Service', href: footerProps.termsHref || '#' }), h('span', { className: 'mngds-footer-sticky__dot', 'aria-hidden': 'true' }, '•'),
      h(Hyperlink, { label: 'Privacy Policy', href: footerProps.privacyHref || '#' })) : null) : null;

  var panel = h('div', { ref: panelRef, className: cx('mngds-login-panel__panel', 'mngds-login-panel__panel--' + slug(position)),
      role: inline ? undefined : oneTap ? 'region' : 'dialog', 'aria-modal': modal ? 'true' : undefined, 'aria-labelledby': inline ? undefined : headingId },
    h(HeaderSticky, Object.assign({ compact: compact, onClose: props.onClose, closeDisabled: waiting, shadow: cut.above }, props.header)),
    h(Body, Object.assign({ waiting: waiting, compactExtras: extras }, bodyProps, { headingId: headingId, className: cx('mngds-login-panel__body', bodyProps.className) })),
    showFooter ? h(FooterSticky, Object.assign({ shadow: cut.below }, footerProps, { compact: compact })) : null);

  var cls = cx('mngds-login-panel', 'mngds-login-panel--' + slug(position), keyboard && 'mngds-login-panel--keyboard',
    inline ? 'mngds-login-panel--inline' : 'mngds-login-panel--fixed', oneTap && 'mngds-login-panel--one-tap', props.className);
  var style = inline ? { width: screen[0] + 'px', height: screen[1] + 'px' } : (vp ? { top: vp.top + 'px', height: vp.height + 'px' } : null);
  if (inline && keyboard) style.paddingBottom = (OC_KEYBOARD[device] + 8) + 'px';
  var kids = [panel];
  if (inline && keyboard && props.showKeyboardGuide !== false) kids.push(h('div', { key: 'kb', className: 'mngds-login-panel__keyboard', style: { height: OC_KEYBOARD[device] + 'px' }, 'aria-hidden': 'true' },
    h('span', { className: 'mngds-login-panel__keyboard-label' }, 'On-screen keyboard (' + OC_KEYBOARD[device] + 'px) · visible area ' + visible + 'px' + (compact ? ' · compact mode' : ''))));
  var root = h('div', Object.assign(rest(props, ['inline', 'open', 'device', 'position', 'keyboard', 'view', 'showKeyboardGuide', 'compact', 'body', 'footer', 'header', 'showFooter',
      'onClose', 'overlayClose', 'formEmpty', 'className', 'style']), { ref: rootRef, className: cls, style: Object.assign({}, style, props.style), onClick: onOverlay }), kids);
  return inline || typeof ReactDOM === 'undefined' || !ReactDOM.createPortal ? root : ReactDOM.createPortal(root, document.body);
}
