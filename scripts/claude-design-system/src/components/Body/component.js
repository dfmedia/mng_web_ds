/* Body (MNG Web Design System, Embedded Login page, 7654:675). The Embedded Login panel body, the only part of the
   panel that scrolls. Content = Log In, Register, Social One Tap, a password reset step or Loading (the panel loading
   screen). 324px wide, 16px padding and gaps; headings, the OR divider and the help lines are Noto Sans 14
   (no 12px text on mobile, 2026-12-07). The scroll indicator shows whenever the content is taller than the body
   and follows the scroll position; `showScrollIndicator` forces the Figma thumb (`scrollPosition`) for documentation.
   `waiting`: the main button is loading, so every other control in the body is disabled (sign-in buttons show
   Button Social-Login State=Disabled, Karl 2026-12-08). */
var BODY_FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
var BODY_HEADINGS = {
  'Log In': 'To continue, please log in.', 'Register': 'Register With', 'Social One Tap': 'Test this language.',
  'Reset 1 Email · Link': 'Reset your password', 'Reset 1 Email · Code': 'Reset your password',
  'Reset 2 Link sent': 'Check your email', 'Reset Alt Enter code': 'Check your email',
  'Reset 3 New password': 'Create a new password', 'Reset 4 Password updated': 'Password updated'
};
function BodyRule(props) {
  return h('div', { className: cx('mngds-body__rule', props.className) },
    h('span', { className: 'mngds-body__rule-line', 'aria-hidden': 'true' }),
    h(props.as || 'p', { className: 'mngds-body__rule-text', id: props.id }, props.children),
    h('span', { className: 'mngds-body__rule-line', 'aria-hidden': 'true' }));
}
function Body(props) {
  var content = BODY_HEADINGS[props.content] || props.content === 'Loading' ? props.content : 'Log In';
  var autoId = React.useId().replace(/[^A-Za-z0-9_-]/g, '');
  var headingId = props.headingId || 'mngds-body-heading-' + autoId;
  var scrollRef = React.useRef(null);
  var sc = React.useState({ over: false, top: 0, size: 0, focusable: true }), scroll = sc[0], setScroll = sc[1];
  var lastRef = React.useRef(sc[0]);
  var waiting = !!props.waiting;
  var email = props.email || 'jsmith@example.com';
  var site = props.siteName || 'Fakeville Daily News';

  function measure() {
    var el = scrollRef.current; if (!el) return;
    var over = el.scrollHeight - el.clientHeight > 1;
    var track = el.clientHeight - 8, size = over ? Math.max(24, Math.round(track * el.clientHeight / el.scrollHeight)) : 0;
    var top = over ? Math.round((track - size) * el.scrollTop / (el.scrollHeight - el.clientHeight)) : 0;
    var focusable = !!el.querySelector(BODY_FOCUSABLE);
    var p = lastRef.current;
    if (p.over === over && p.top === top && p.size === size && p.focusable === focusable) return;
    lastRef.current = { over: over, top: top, size: size, focusable: focusable };
    setScroll(lastRef.current);
  }
  React.useLayoutEffect(function () { measure(); });
  React.useEffect(function () {
    var el = scrollRef.current; if (!el || !window.ResizeObserver) return undefined;
    var ro = new ResizeObserver(function () { measure(); });
    ro.observe(el); Array.prototype.forEach.call(el.children, function (c) { ro.observe(c); });
    return function () { ro.disconnect(); };
  }, [props.content, props.showErrorBanner]);
  /* Focus rule: the focused field's label sits at least 24px below the top of the body and its hint or error stays
     inside it; only the body scrolls, never the page. */
  function onFocusIn(e) {
    var el = scrollRef.current, t = e.target; if (!el || !t || t === el) return;
    var field = (t.closest && (t.closest('.mngds-form-field') || t.closest('.mngds-verification-code'))) || t;
    var s = el.getBoundingClientRect(), f = field.getBoundingClientRect(), gap = 24;
    if (f.top - s.top < gap) el.scrollTop -= gap - (f.top - s.top);
    else if (f.bottom > s.bottom) el.scrollTop += Math.min(f.bottom - s.bottom, f.top - s.top - gap);
  }

  var heading = props.heading != null ? props.heading : BODY_HEADINGS[content];
  var banner = props.showErrorBanner ? h(ErrorBanner, { key: 'banner', message: props.errorMessage || (content === 'Social One Tap' ? 'Social sign-in failed · One Tap · Google' : content === 'Register' ? 'Account already exists' : content.indexOf('Reset') === 0 ? 'Link expired' : 'Wrong email or password'), links: props.errorLinks }) : null;
  var emailField = function (key) {
    return h(FormField, Object.assign({ key: key, size: 'Mobile', label: 'email address', placeholder: 'email@address.com', icon: 'email', type: 'email',
      autoComplete: 'email', inputMode: 'email', state: 'Blank', disabled: waiting }, props.emailField));
  };
  var social = function (providers) {
    return h(SocialLoginButtons, { key: 'social', layout: props.socialLayout || 'Full width', providers: providers, onSelect: props.onSocial, disabled: waiting });
  };
  var text = function (key, children, cls) { return h('p', { key: key, className: cx('mngds-body__text', cls) }, children); };
  var help = text('help', "Can't find it? Check your spam folder for an email from " + site + '. If you usually log in with Apple, Facebook or Google, use that button instead.');
  var link = function (key, label, onClick) { return h(ButtonLinkstyle, { key: key, label: label, onClick: onClick, disabled: waiting }); };
  var pwFields = { password: Object.assign({ size: 'Mobile', showIcon: true, icon: 'padlock', showRightIcon: true, rightIcon: 'eye-blocked', state: 'Blank', disabled: waiting }, props.password && props.password.fields && props.password.fields.password),
    confirm: Object.assign({ size: 'Mobile', showRightIcon: true, rightIcon: 'eye-blocked', state: 'Blank', disabled: waiting }, props.password && props.password.fields && props.password.fields.confirm) };
  var passwordAssembly = function (key) { return h(Password, Object.assign({ key: key, size: 'Mobile' }, props.password, { fields: pwFields })); };

  var kids;
  if (content === 'Loading') {
    kids = [
      h('div', { key: 'g', className: 'mngds-body__loading-graphic', 'aria-hidden': 'true' }, h(Icon, { name: 'newspaper', size: 96, className: 'mngds-body__newspaper' })),
      h('p', { key: 'm', className: 'mngds-body__loading-row', role: 'status', 'aria-live': 'polite' },
        h('span', { className: 'mngds-body__loading-message' }, props.message != null ? props.message : 'Getting your subscription status'),
        h('span', { className: 'mngds-body__dots', 'aria-hidden': 'true' }, h('span', null, '.'), h('span', null, '.'), h('span', null, '.')))
    ];
  } else {
    var head = h(BodyRule, { key: 'h', id: headingId, as: 'h2', className: content === 'Register' ? 'mngds-body__rule--upper' : null }, heading);
    var or = h(BodyRule, { key: 'or', className: 'mngds-body__or' }, 'OR');
    if (content === 'Log In') kids = [head, social(), or, banner,
      h('div', { key: 'f', className: 'mngds-body__fields' }, emailField('e'),
        h('div', { className: 'mngds-body__password-row' },
          h(FormField, Object.assign({ size: 'Mobile', label: 'Password', placeholder: '••••••••••••', icon: 'padlock', type: 'password',
            autoComplete: 'current-password', showRightIcon: true, rightIcon: 'eye-blocked', state: 'Blank', disabled: waiting }, props.passwordField)),
          link('reset', 'Reset Password', props.onResetPassword)))];
    else if (content === 'Register') kids = [head, social(), or, banner, h('div', { key: 'f', className: 'mngds-body__fields' }, emailField('e'), passwordAssembly('p'))];
    else if (content === 'Social One Tap') kids = [head, banner, social(['Apple', 'Google'])];
    else if (content === 'Reset 1 Email · Link' || content === 'Reset 1 Email · Code') kids = [head,
      text('intro', "Enter the email address you use to log in. If there's an account for it, we'll email you " + (content === 'Reset 1 Email · Code' ? 'a 6-digit code.' : 'a link to reset your password.')), banner, emailField('e')];
    else if (content === 'Reset 2 Link sent' || content === 'Reset Alt Enter code') {
      var code = content === 'Reset Alt Enter code';
      kids = [head,
        h('div', { key: 'sent', className: 'mngds-body__sent' },
          text('t', ["If there's an account for ", h('strong', { key: 'b' }, email), code ? ', we sent it a 6-digit code.' : ', we sent it a link to reset your password.']),
          link('change', 'Change Email', props.onChangeEmail)),
        banner,
        code ? h(VerificationCode, Object.assign({ key: 'code', size: 'Desktop', label: 'Verification Code' }, props.code)) : null,
        code ? h('div', { key: 'cb', className: 'mngds-body__code-buttons' },
            h(ButtonTertiary, { breakpoint: 'Mobile', label: props.verifyLabel || 'Verify Code', onClick: props.onVerify, disabled: waiting }),
            link('resend', props.resendLabel || 'Resend Code (0:59)', props.onResend))
          : h('div', { key: 'r', className: 'mngds-body__resend' }, link('resend', props.resendLabel || 'Resend Link (0:59)', props.onResend)),
        help];
    }
    else if (content === 'Reset 3 New password') kids = [head, text('acct', ['Resetting the password for ', h('strong', { key: 'b' }, email)]), banner, passwordAssembly('p')];
    else kids = [head,
      text('done', 'Your password has been changed. For your security, we logged you out on your other devices and sent a confirmation email.'),
      text('next', 'Log in with your new password to continue.')];
  }
  if (props.compactExtras) kids = kids.concat([h('div', { key: 'extras', className: 'mngds-body__extras' }, props.compactExtras)]);

  var forced = props.showScrollIndicator;
  var indicator = forced ? h(ScrollIndicator, { position: props.scrollPosition || 'Top' })
    : scroll.over ? h(ScrollIndicator, { top: scroll.top, size: scroll.size }) : null;
  return h('div', Object.assign(rest(props, ['content', 'heading', 'headingId', 'showErrorBanner', 'errorMessage', 'errorLinks', 'showScrollIndicator', 'scrollPosition',
      'message', 'socialLayout', 'onSocial', 'waiting', 'email', 'siteName', 'emailField', 'passwordField', 'password', 'code', 'onResetPassword', 'onChangeEmail',
      'onResend', 'resendLabel', 'onVerify', 'verifyLabel', 'compactExtras', 'className']), {
      className: cx('mngds-body', 'mngds-body--' + slug(content), props.className)
    }),
    h('div', { ref: scrollRef, className: 'mngds-body__scroll', onScroll: measure, onFocus: onFocusIn,
        tabIndex: scroll.over && !scroll.focusable ? 0 : undefined, 'aria-labelledby': scroll.over && !scroll.focusable ? headingId : undefined },
      kids),
    indicator);
}
