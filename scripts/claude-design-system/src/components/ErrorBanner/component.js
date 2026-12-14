/* Error banner (MNG Web Design System, 7654:792; retired in Figma 2026-12-09). The Embedded Login panel's single
   error slot, drawn with MessageBox (High, Modal, Mobile), as the Embedded Login screens now use it directly.
   Message = one of the 16 messages; title in color/feedback/high-error after yield-filled, message Noto Sans
   Regular 14 with inline Hyperlinks (primary-dark on gray). No close. role="alert": announced when it shows. */
var EB_MESSAGES = {
  'Wrong email or password': ['We cannot find that email or password', ['Please try again, use social login above, ', ['resetPassword', 'reset your password'], ', or ', ['createSubscription', 'create a new subscription'], '.']],
  'Account already exists': ["We couldn't create your account", ['If you already have one, ', ['logIn', 'log in'], ' or ', ['resetPassword', 'reset your password'], '.']],
  'Too many attempts': ['Too many attempts', ['For your security, sign-in is paused. Reset your password or try again later.']],
  'Password needs resetting': ['Please reset your password', ['For your security, choose a new password before signing in.']],
  "Can't sign you in": ["We couldn't sign you in", ['Please try again in a moment.']],
  "Can't create account": ['Account not created', ['Please try again in a moment.']],
  "Can't connect": ["Can't connect", ['Check your internet connection and try again.']],
  'Social sign-in failed · Apple': ["Unable to sign in with Apple", ['Try again, or ', ['logIn', 'log in with your email and password'], '.']],
  'Social sign-in failed · Facebook': ["Unable to sign in with Facebook", ['Try again, or ', ['logIn', 'log in with your email and password'], '.']],
  'Social sign-in failed · Google': ["Unable to sign in with Google", ['Try again, or ', ['logIn', 'log in with your email and password'], '.']],
  'Social sign-in failed · One Tap · Apple': ["Unable to sign in with Apple", ['Please try again or ', ['differentMethod', 'log in with a different method'], '.']],
  'Social sign-in failed · One Tap · Facebook': ["Unable to sign in with Facebook", ['Please try again or ', ['differentMethod', 'log in with a different method'], '.']],
  'Social sign-in failed · One Tap · Google': ["Unable to sign in with Google", ['Please try again or ', ['differentMethod', 'log in with a different method'], '.']],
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
  return h(MessageBox, Object.assign(rest(props, ['message', 'title', 'text', 'links', 'children', 'className']), {
    priority: 'High', placement: 'Modal', size: 'Mobile', announce: true,
    title: title, message: body, className: cx('mngds-error-banner', props.className)
  }));
}
ErrorBanner.messages = EB_NAMES;
