/* ButtonSocialLogin (MNG Web Design System, Buttons page, 6516:5394). The pill button used for social sign-in and the
   Embedded Login footer CTAs (rebuilt 2026-11-11). Root = the variant frame with its 8px side margin (Karl,
   2026-11-11); Button = the 40px control with fully round ends (radius = half the height, Karl 2026-11-11) and a 1px
   inside stroke (an inset shadow, so it adds no width). iconPosition 'only' is a 40x40 circle.
   brand (Karl, 2026-11-17): 'None' is our gray button; 'Apple', 'Google' and 'Facebook' are drawn the way each vendor
   requires, with their own logo and label ("Continue with ..."), and take iconPosition 'left' or 'only'.
   `state` (Figma State, 2026-12-07: Default, Hover, Pressed, InFocus, Disabled) forces documentation states; real :hover,
   :active and :focus-visible apply the same. Disabled (or `disabled`; Brand None only): Button Tertiary's Disabled look; the
   older `interaction` / `inFocus` props still work. */
var SL_BRANDS = { Apple: 'appleinc', Google: 'google-color', Facebook: 'facebook' };
function ButtonSocialLogin(props) {
  var brand = SL_BRANDS[props.brand] ? props.brand : 'None';
  var pos = props.iconPosition || (brand === 'None' ? 'None' : 'left');
  if (brand !== 'None' && pos !== 'only') pos = 'left';
  var st = props.state || (props.inFocus === true || props.inFocus === 'True' ? 'InFocus' : props.interaction ? props.interaction.charAt(0).toUpperCase() + props.interaction.slice(1) : 'Default');
  /* Disabled: Brand None only (Karl, 2026-12-08: the Apple, Google and Facebook buttons never show disabled, so a brand
     ignores state 'Disabled' and `disabled` and draws Default). */
  var off = brand === 'None' && (!!props.disabled || st === 'Disabled');
  if (st === 'Disabled' && !off) st = 'Default';
  var iconName = brand !== 'None' ? SL_BRANDS[brand] : (props.icon || 'new-tab');
  var label = props.label != null ? props.label : props.children != null ? props.children : brand !== 'None' ? 'Continue with ' + brand : 'Social Button';
  var Tag = props.href ? 'a' : 'button';
  var ctl = {
    className: cx('mngds-button-social-login__button', (st === 'Hover' || st === 'Pressed') && 'is-' + slug(st), st === 'InFocus' && 'is-infocus', off && 'is-disabled'),
    onClick: off ? undefined : props.onClick,
    disabled: Tag === 'button' ? off : undefined,
    'aria-label': props['aria-label'] || (pos === 'only' ? (typeof label === 'string' ? label : undefined) : undefined)
  };
  if (Tag === 'a') { if (off) ctl['aria-disabled'] = 'true'; else ctl.href = props.href; if (props.target) { ctl.target = props.target; ctl.rel = 'noopener'; } }
  else ctl.type = props.type || 'button';
  var iconSize = brand === 'Google' ? 18 : 16;
  var iconColor = brand === 'None' ? props.iconColor : undefined;
  var icon = pos !== 'None' ? h(Icon, { name: iconName, size: iconSize, className: 'mngds-button-social-login__icon', style: iconColor ? { color: iconColor } : undefined }) : null;
  return h('div', Object.assign(rest(props, ['brand', 'iconPosition', 'icon', 'iconColor', 'state', 'interaction', 'inFocus', 'label', 'href', 'target', 'onClick', 'disabled', 'type', 'aria-label', 'fill', 'className']), {
      className: cx('mngds-button-social-login', 'mngds-button-social-login--brand-' + slug(brand), 'mngds-button-social-login--' + slug(pos), props.fill && 'mngds-button-social-login--fill', props.className)
    }),
    h(Tag, ctl,
      h('span', { className: 'mngds-button-social-login__content' },
        pos === 'left' || pos === 'only' ? icon : null,
        pos === 'only' ? null : h('span', { className: 'mngds-button-social-login__label' }, label),
        pos === 'right' ? icon : null)));
}
