/* Toggletip (MNG Web Design System, Tooltips page, 7890:43186; Karl, 2026-12-14). A small box with a caret beside
   its trigger. It replaces the Tooltip and the Popover (both deleted 2026-12-14).
   Content=Text    explains something (an info button, the first-time "New" callout): text + close button.
                   Focus stays on the trigger; the text is announced (role="status").
   Content=Actions offers a few actions (the share bar's More button): buttons or links in a row (children).
                   Focus moves to the first item; Tab and the arrow keys move between items.
   Both: Placement Top / Bottom / Left / Right, Caret Center / Start / End, 8px (spacing/100) from the trigger to the
   caret tip, flip when there isn't room; the trigger has aria-expanded + aria-controls and gets focus back on close.
   Without `trigger` it renders the box alone (documentation, or consumer-positioned; `anchored` centers it on a
   position: relative parent, as SocialButtons does). */
var TOGGLETIP_FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
var TOGGLETIP_FLIP = { Top: 'Bottom', Bottom: 'Top', Left: 'Right', Right: 'Left' };

function Toggletip(props) {
  var content = props.content === 'Actions' ? 'Actions' : 'Text';
  var isActions = content === 'Actions';
  var caretPos = props.caret === 'Start' || props.caret === 'End' ? props.caret : 'Center';
  var autoId = React.useId();
  var id = props.id || 'mngds-toggletip-' + autoId.replace(/[^A-Za-z0-9_-]/g, '');
  var trigger = props.trigger;
  var stateOpen = React.useState(!!props.defaultOpen);
  var open = props.open != null ? props.open : stateOpen[0];
  var flipState = React.useState(null);
  var placement = flipState[0] || props.placement || 'Top';
  var anchorRef = React.useRef(null), popRef = React.useRef(null);

  function focusTrigger() {
    var t = anchorRef.current && anchorRef.current.firstElementChild;
    if (t && t.focus) t.focus();
  }
  function setOpen(v, returnFocus) {
    if (props.open == null) stateOpen[1](v);
    if (!v) flipState[1](null);
    if (props.onOpenChange) props.onOpenChange(v);
    if (!v && returnFocus) focusTrigger();
  }

  /* Flip to the other side when the box doesn't fit in the viewport. */
  React.useLayoutEffect(function () {
    if (!trigger || !open || props.flip === false || flipState[0] || !popRef.current) return;
    var r = popRef.current.getBoundingClientRect(), want = props.placement || 'Top';
    var out = (want === 'Top' && r.top < 0) || (want === 'Bottom' && r.bottom > window.innerHeight) ||
      (want === 'Left' && r.left < 0) || (want === 'Right' && r.right > window.innerWidth);
    if (out) flipState[1](TOGGLETIP_FLIP[want]);
  });

  /* Actions: focus moves to the first item when it opens. */
  React.useEffect(function () {
    if (!trigger || !open || !isActions || !popRef.current) return;
    var first = popRef.current.querySelector(TOGGLETIP_FOCUSABLE);
    if (first) first.focus();
  }, [open, isActions, !!trigger]);

  /* Esc closes (focus back to the trigger); a click outside closes. */
  React.useEffect(function () {
    if (!trigger || !open) return undefined;
    function onKey(e) { if (e.key === 'Escape') { e.stopPropagation(); setOpen(false, true); } }
    function onDown(e) { if (anchorRef.current && !anchorRef.current.contains(e.target)) setOpen(false, false); }
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    return function () { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onDown); };
  });

  /* Actions: the arrow keys move between items (Tab works too). */
  function onBoxKey(e) {
    if (props.onKeyDown) props.onKeyDown(e);
    if (!isActions || e.defaultPrevented || !popRef.current) return;
    var keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (!(e.key in keys)) return;
    var items = Array.prototype.slice.call(popRef.current.querySelectorAll(TOGGLETIP_FOCUSABLE));
    if (!items.length) return;
    var i = items.indexOf(document.activeElement);
    e.preventDefault();
    items[(i + keys[e.key] + items.length) % items.length].focus();
  }

  var caret = h('span', { className: 'mngds-toggletip__caret', 'aria-hidden': 'true' },
    h('span', { className: 'mngds-toggletip__caret-border' }), h('span', { className: 'mngds-toggletip__caret-fill' }));
  var caretWrap = h('span', { className: 'mngds-toggletip__caret-wrap' }, caret);
  var showClose = props.showClose !== false;
  var boxStyle = {};
  if (!isActions && props.width != null) boxStyle.width = typeof props.width === 'number' ? props.width + 'px' : props.width;
  var box = isActions
    ? h('div', { className: 'mngds-toggletip__box' }, h('div', { className: 'mngds-toggletip__actions' }, props.children != null ? props.children : 'Content'))
    : h('div', { className: 'mngds-toggletip__box', style: boxStyle },
        h('div', { className: 'mngds-toggletip__text-container' },
          h('p', { className: 'mngds-toggletip__text' }, props.text != null ? props.text : props.children != null ? props.children : 'For You picks stories from what you’ve read on this site in the last 14 days.')),
        showClose ? h(ButtonInLineClose, { className: 'mngds-toggletip__close', label: props.closeLabel || 'Close',
          onClick: function (e) { if (props.onClose) props.onClose(e); if (trigger) setOpen(false, true); } }) : null);

  var used = ['content', 'placement', 'caret', 'text', 'width', 'showClose', 'closeLabel', 'onClose', 'trigger', 'open', 'defaultOpen', 'onOpenChange', 'flip', 'id', 'anchored', 'className', 'children', 'onKeyDown', 'role'];
  var caretFirst = placement === 'Bottom' || placement === 'Right';
  var popup = h('div', Object.assign(trigger ? {} : rest(props, used), {
      id: id, ref: popRef, onKeyDown: onBoxKey,
      role: props.role || (isActions ? 'group' : 'status'),
      className: cx('mngds-toggletip', 'mngds-toggletip--' + slug(content), 'mngds-toggletip--' + slug(placement), 'mngds-toggletip--caret-' + slug(caretPos),
        (trigger || props.anchored) && 'mngds-toggletip--anchored', trigger ? null : props.className)
    }), caretFirst ? caretWrap : null, box, caretFirst ? null : caretWrap);

  if (!trigger) return popup;

  /* Trigger wiring: click or tap toggles; aria-expanded + aria-controls. */
  var tp = trigger.props || {};
  var extra = { 'aria-expanded': open ? 'true' : 'false', 'aria-controls': id,
    onClick: function (e) { if (tp.onClick) tp.onClick(e); setOpen(!open, false); } };
  return h('span', Object.assign(rest(props, used), { ref: anchorRef, className: cx('mngds-toggletip-anchor', props.className) }),
    React.cloneElement(trigger, extra),
    open ? popup : null);
}
