/* Button Secondary (MNG Web Design System, Buttons page, 5333:16013).
   Root = the variant frame (8px side margin, Desktop hugs unless width='Fill' / Mobile fills); Button = the 40px control
   with a 1px brand-primary inside stroke (drawn as an inset shadow so it adds no width, as in Figma). */
function ButtonSecondary(props) {
  var bp = props.breakpoint || 'Desktop';
  /* Figma Width (Karl, 2026-12-24): Hug (Desktop default) or Fill (stretches to its container). Mobile always fills. */
  var fill = bp === 'Mobile' || props.width === 'Fill';
  var icon = props.icon || 'None';
  var iconName = props.iconName || 'new-tab';
  var Tag = props.href ? 'a' : 'button';
  var ctl = {
    className: cx('mngds-button-secondary__button', stateClass(props.state)),
    onClick: props.onClick,
    disabled: Tag === 'button' ? props.disabled : undefined
  };
  if (Tag === 'a') { ctl.href = props.href; if (props.target) { ctl.target = props.target; ctl.rel = 'noopener'; } }
  else ctl.type = props.type || 'button';
  if (props['aria-label']) ctl['aria-label'] = props['aria-label'];
  return h('div', Object.assign(rest(props, ['breakpoint', 'width', 'icon', 'iconName', 'state', 'label', 'href', 'target', 'onClick', 'disabled', 'type', 'aria-label', 'className']), {
      className: cx('mngds-button-secondary', 'mngds-button-secondary--' + slug(bp), fill && 'mngds-button-secondary--fill', props.className)
    }),
    h(Tag, ctl,
      h('span', { className: 'mngds-button-secondary__content' },
        icon === 'Left' ? h(Icon, { name: iconName, size: 16, className: 'mngds-button-secondary__icon mngds-button-secondary__icon--left' }) : null,
        h('span', { className: 'mngds-button-secondary__label' }, props.label != null ? props.label : props.children != null ? props.children : 'Secondary Button'),
        icon === 'Right' ? h(Icon, { name: iconName, size: 16, className: 'mngds-button-secondary__icon mngds-button-secondary__icon--right' }) : null)));
}
