/* Social buttons (MNG Web Design System, Embedded Login page, 7654:783): the Apple, Facebook and Google sign-in
   buttons as a group (Button Social-Login, Brand = Apple, Facebook, Google). Identifier SocialLoginButtons, because
   SocialButtons is the WordPress article share bar. Layout = Full width (stacked, Icon position left, each filling
   the 292px column, 8px apart; Body Log In and Register) or Icons only (one centered row of 40px circles, 16px apart
   through the buttons' 8px margins; the Regiwall). While the panel waits for a response the buttons show
   State=Disabled (Karl, 2026-12-08). */
function SocialLoginButtons(props) {
  var layout = props.layout === 'Icons only' ? 'Icons only' : 'Full width';
  var providers = props.providers || ['Apple', 'Facebook', 'Google'];
  var only = layout === 'Icons only';
  return h('div', Object.assign(rest(props, ['layout', 'providers', 'onSelect', 'state', 'disabled', 'className']), {
      className: cx('mngds-social-login-buttons', 'mngds-social-login-buttons--' + slug(layout), props.className),
      role: 'group', 'aria-label': props['aria-label'] || 'Sign in with'
    }),
    providers.map(function (p) {
      return h(ButtonSocialLogin, { key: p, brand: p, iconPosition: only ? 'only' : 'left', fill: !only,
        state: props.state, disabled: props.disabled,
        'aria-label': only ? 'Continue with ' + p : undefined,
        onClick: props.onSelect ? function (e) { props.onSelect(p, e); } : undefined });
    }));
}
