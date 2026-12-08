/* Error banner (MNG Web Design System, Embedded Login page, 7654:792). The Embedded Login panel's single error
   slot: InLineMessage, High priority (Device=Menus, Location=Registration, PanelType=Alert) on a color/gray/600 panel.
   Message = one of the 16 Figma variants; each has a title (Noto Sans Bold 16, color/feedback/high-error, after the
   16px yield-filled icon) and a message (Noto Sans Regular 14, color/gray/min) with inline Hyperlinks. The
   InLineMessage close button is hidden in this slot (0% in Figma). role="alert": announced when it shows. */
var EB_MESSAGES = {
  'Wrong email or password': ['We cannot find that email or password', ['Please try again, use social login above, ', ['resetPassword', 'reset your password'], ', or ', ['createSubscription', 'create a new subscription'], '.']],
  'Account already exists': ["We couldn't create your account", ['If you already have one, ', ['logIn', 'log in'], ' or ', ['resetPassword', 'reset your password'], '.']],
  'Too many attempts': ['Too many attempts', ['For your security, sign-in is paused. Reset your password or try again later.']],
  'Password needs resetting': ['Please reset your password', ['For your security, choose a new password before signing in.']],
  "Can't sign you in": ["We couldn't sign you in", ['Please try again in a moment.']],
  "Can't create account": ['Account not created', ['Please try again in a moment.']],
  "Can't connect": ["Can't connect", ['Check your internet connection and try again.']],
  'Social sign-in failed · Apple': ["Couldn't sign in with Apple", ['Try again, or log in with your email and password.']],
  'Social sign-in failed · Facebook': ["Couldn't sign in with Facebook", ['Try again, or log in with your email and password.']],
  'Social sign-in failed · Google': ["Couldn't sign in with Google", ['Try again, or log in with your email and password.']],
  'Social sign-in failed · One Tap · Apple': ["Couldn't sign in with Apple", ['Please try again or ', ['differentMethod', 'log in with a different method'], '.']],
  'Social sign-in failed · One Tap · Facebook': ["Couldn't sign in with Facebook", ['Please try again or ', ['differentMethod', 'log in with a different method'], '.']],
  'Social sign-in failed · One Tap · Google': ["Couldn't sign in with Google", ['Please try again or ', ['differentMethod', 'log in with a different method'], '.']],
  'Link expired': ['Link expired', ['This reset link has expired or was already used. Enter your email to get a new one.']],
  'Too many code tries': ['Too many tries', ["You've used all 3 tries for this code. You can send a new code in 5 minutes."]],
  'System error': ['Sign-in unavailable', ['We are unable to verify your email or password at this time due to system maintenance. Please try again in a few minutes.']]
};
var EB_NAMES = Object.keys(EB_MESSAGES);
function ErrorBanner(props) {
  var msg = EB_MESSAGES[props.message] ? props.message : 'Wrong email or password';
  var def = EB_MESSAGES[msg], links = props.links || {};
  var title = props.title != null ? props.title : def[0];
  var body = props.children != null ? props.children : props.text != null ? props.text : def[1].map(function (part, i) {
    if (typeof part === 'string') return part;
    var l = links[part[0]] || {};
    return h(Hyperlink, { key: i, label: part[1], href: l.href || '#', onClick: l.onClick, className: 'mngds-error-banner__link' });
  });
  return h('div', Object.assign(rest(props, ['message', 'title', 'text', 'links', 'children', 'className']), {
      className: cx('mngds-error-banner', props.className), role: 'alert'
    }),
    h('div', { className: 'mngds-error-banner__title-row' },
      h('span', { className: 'mngds-error-banner__icon-box' }, h(Icon, { name: 'yield-filled', size: 16, className: 'mngds-error-banner__icon' })),
      h('p', { className: 'mngds-error-banner__title' }, title)),
    h('p', { className: 'mngds-error-banner__message' }, body));
}
ErrorBanner.messages = EB_NAMES;
