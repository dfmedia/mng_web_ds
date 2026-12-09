/* InLine Panel (MNG Web Design System, In-Line Content Containers, 7870:17486; new 2026-12-09, Karl). A bordered
   white panel inside a page for forms, lists and settings: a title, the content and a close. Size = Desktop /
   Mobile (padding and gaps only); it fills its container. role="region" named by its title. */
var ilpCount = 0;
function InLinePanel(props) {
  var idRef = React.useRef(null); if (!idRef.current) idRef.current = 'mngds-ilp-' + (++ilpCount);
  var titleRef = React.useRef(null);
  var size = props.size === 'Mobile' ? 'Mobile' : 'Desktop';
  var showTitle = props.showTitle !== false && props.title !== false;
  var showClose = !!(props.onClose || props.showClose);
  React.useEffect(function () { if (props.autoFocus && titleRef.current) titleRef.current.focus(); }, []);
  return h('section', Object.assign(rest(props, ['size', 'title', 'titleAs', 'showTitle', 'onClose', 'showClose', 'closeLabel', 'autoFocus', 'children', 'className']), {
      className: cx('mngds-inline-panel', 'mngds-inline-panel--' + slug(size), showClose && 'mngds-inline-panel--close', props.className),
      role: 'region', 'aria-labelledby': showTitle ? idRef.current : undefined
    }),
    h('div', { className: 'mngds-inline-panel__contents' },
      showTitle ? h(props.titleAs || 'h2', { id: idRef.current, ref: titleRef, tabIndex: -1, className: 'mngds-inline-panel__title' }, props.title != null ? props.title : 'Panel Title') : null,
      h('div', { className: 'mngds-inline-panel__content' }, props.children)),
    showClose ? h(ButtonInLineClose, { className: 'mngds-inline-panel__close', label: props.closeLabel || 'Close', onClick: props.onClose }) : null);
}
