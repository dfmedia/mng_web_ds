/* Message box (MNG Web Design System, In-Line Content Containers, 7870:17287; new 2026-12-09, Karl). A message in a
   color/gray/600 panel: a priority icon and title, a line or two of text, and maybe a details slot, a button (with an optional
   link-style second action) or a close. Priority × Placement × Size × Message style (42 Figma variants). Replaces the old InLineMessage for
   messages; forms and lists use InLinePanel. Widths aren't variants: it fills its container. */
var MB_PRIORITY = {
  Neutral: { icon: 'info2' }, Confirmation: { icon: 'checkmark3' }, Low: { icon: 'notification2' }, High: { icon: 'yield-filled' }
};
function MessageBox(props) {
  var priority = MB_PRIORITY[props.priority] ? props.priority : 'Neutral';
  var placement = ['Header', 'Menu', 'Page', 'Modal'].indexOf(props.placement) >= 0 ? props.placement : 'Header';
  var size = placement === 'Menu' ? 'Mobile' : (props.size === 'Mobile' ? 'Mobile' : 'Desktop');
  var italic = props.messageStyle === 'Italic';
  var showIcon = props.showIcon !== false;
  var showClose = !!(props.onClose || props.showClose);
  var message = props.children != null ? props.children : props.message;
  var btn = props.button;
  var link = props.link; /* shown only with a button, like Figma's Show link */
  var role = props.announce ? (priority === 'High' ? 'alert' : 'status') : undefined;
  var panel = h('div', { className: cx('mngds-message-box__panel', showClose && 'mngds-message-box__panel--close') },
    props.messageIcon ? h('span', { className: 'mngds-message-box__message-icon' }, h(Icon, { name: props.messageIcon, size: 32 })) : null,
    h('div', { className: 'mngds-message-box__content' },
      h('div', { className: 'mngds-message-box__text' },
        h('div', { className: 'mngds-message-box__title-row' },
          showIcon ? h('span', { className: 'mngds-message-box__icon-box' }, h(Icon, { name: props.icon || MB_PRIORITY[priority].icon, size: 16, className: 'mngds-message-box__icon' })) : null,
          h(props.titleAs || 'p', { className: 'mngds-message-box__title' }, props.title != null ? props.title : 'Message title')),
        message != null && message !== false ? h('p', { className: 'mngds-message-box__message' }, message) : null,
        props.details ? h('div', { className: 'mngds-message-box__details' }, props.details) : null),
      /* Actions: the Button Primary, and (Show link, 2026-12-10) a Button Linkstyle 8px under it, both centered. */
      btn ? h('div', { className: 'mngds-message-box__button' },
        h(ButtonPrimary, { label: btn.label, href: btn.href, onClick: btn.onClick, loading: btn.loading, disabled: btn.disabled }),
        link && link.label ? h(ButtonLinkstyle, { className: 'mngds-message-box__link', label: link.label, href: link.href, onClick: link.onClick,
          target: link.target, disabled: link.disabled }) : null) : null),
    showClose ? h(ButtonInLineClose, { className: 'mngds-message-box__close', label: props.closeLabel || 'Dismiss message', onClick: props.onClose }) : null);
  return h('div', Object.assign(rest(props, ['priority', 'placement', 'size', 'messageStyle', 'showIcon', 'icon', 'showClose', 'onClose', 'closeLabel',
      'title', 'titleAs', 'message', 'children', 'details', 'messageIcon', 'button', 'link', 'announce', 'className']), {
      className: cx('mngds-message-box', 'mngds-message-box--' + slug(priority), 'mngds-message-box--' + slug(placement),
        'mngds-message-box--' + slug(size), italic && 'mngds-message-box--italic', props.className),
      role: role, 'data-priority': priority
    }), panel);
}
MessageBox.priorities = ['Neutral', 'Confirmation', 'Low', 'High'];
MessageBox.placements = ['Header', 'Menu', 'Page', 'Modal'];

/* Former InLineMessageDashSubsNonSub (the non-subscriber CTA panel), retired 2026-12-23 (Karl): it is the Message box,
   Priority=Low, Placement=Page. Exported under its old name only so canvases that use it (the For You prototype) keep
   working; new work uses MessageBox. Maps the old props: device ('Desktop' | 'Mobile' | 'FOLD'), title, description /
   children, buttonLabel, buttonHref, onButtonClick, linkLabel, linkHref, onLinkClick, headingLevel. */
function MessageBoxDashSubsNonSub(props) {
  props = props || {};
  return h(MessageBox, Object.assign(rest(props, ['device', 'title', 'description', 'buttonLabel', 'onButtonClick', 'buttonHref',
      'linkLabel', 'linkHref', 'onLinkClick', 'headingLevel', 'children']), {
    priority: 'Low', placement: 'Page', size: props.device && props.device !== 'Desktop' ? 'Mobile' : 'Desktop',
    title: props.title != null ? props.title : 'Subscribe to the news.',
    titleAs: props.headingLevel ? 'h' + props.headingLevel : 'p',
    message: props.description != null ? props.description : props.children != null ? props.children : 'Get access to the news and other exclusive features.',
    button: { label: props.buttonLabel || 'Subscribe Now', href: props.buttonHref, onClick: props.onButtonClick },
    link: props.linkLabel ? { label: props.linkLabel, href: props.linkHref, onClick: props.onLinkClick } : undefined
  }));
}
