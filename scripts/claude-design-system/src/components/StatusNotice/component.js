/* Status Notice (MNG Web Design System, In-Line Content Containers, 7874:33517; new 2026-12-09, Karl). A one-line
   status at the bottom of the screen after something the reader did (Unsubscribed, Resubscribed, Saved). Not called
   a toast: it shows for max(6 s, 5 s + 50 ms × title characters), pauses while the pointer or focus is on it,
   is announced politely (role="status") and never takes focus. Priority = Neutral, Confirmation, Low, High. */
var SN_ICONS = { Neutral: 'info2', Confirmation: 'checkmark3', Low: 'notification2', High: 'yield-filled' };
function snDuration(title) { var n = typeof title === 'string' ? title.length : 0; return Math.max(6000, 5000 + 50 * n); }
function StatusNotice(props) {
  var priority = SN_ICONS[props.priority] ? props.priority : 'Neutral';
  var title = props.title != null ? props.title : 'Status title';
  var stat = props.static === true;
  var ref = React.useRef(null), prev = React.useRef(null), timer = React.useRef(null), left = React.useRef(0), started = React.useRef(0);
  var st = React.useState(false), leaving = st[0], setLeaving = st[1];
  var close = React.useCallback(function () {
    var el = ref.current;
    if (el && el.contains(document.activeElement) && prev.current && prev.current.focus) prev.current.focus();
    if (props.onClose) props.onClose();
  }, [props.onClose]);
  function run(ms) { clearTimeout(timer.current); started.current = Date.now(); left.current = ms;
    timer.current = setTimeout(function () { setLeaving(true); setTimeout(close, 200); }, ms); }
  function pause() { if (stat || !timer.current) return; clearTimeout(timer.current); timer.current = null; left.current = Math.max(0, left.current - (Date.now() - started.current)); }
  function resume() { var el = ref.current; if (stat || timer.current || leaving) return;
    if (el && (el.matches(':hover') || el.contains(document.activeElement))) return; run(left.current); }
  React.useEffect(function () {
    prev.current = document.activeElement;
    if (!stat) run(props.duration || snDuration(title));
    return function () { clearTimeout(timer.current); };
  }, [title]);
  return h('div', Object.assign(rest(props, ['priority', 'title', 'showIcon', 'onClose', 'showClose', 'closeLabel', 'static', 'duration', 'bottomOffset', 'className', 'style']), {
      ref: ref, role: 'status', 'aria-live': 'polite',
      className: cx('mngds-status-notice', 'mngds-status-notice--' + slug(priority), stat && 'mngds-status-notice--static', leaving && 'mngds-status-notice--leaving', props.className),
      style: Object.assign({}, props.bottomOffset != null ? { '--sn-bottom': props.bottomOffset + 'px' } : null, props.style),
      onMouseEnter: pause, onMouseLeave: resume, onFocus: pause, onBlur: function () { setTimeout(resume, 0); }
    }),
    h('p', { className: 'mngds-status-notice__title' },
      props.showIcon !== false ? h('span', { className: 'mngds-status-notice__icon-box' }, h(Icon, { name: SN_ICONS[priority], size: 16, className: 'mngds-status-notice__icon' })) : null,
      h('span', null, title)),
    props.showClose !== false ? h(ButtonInLineClose, { className: 'mngds-status-notice__close', label: props.closeLabel || 'Close', onClick: close }) : null);
}
StatusNotice.duration = snDuration;
StatusNotice.priorities = ['Neutral', 'Confirmation', 'Low', 'High'];
