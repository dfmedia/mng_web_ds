/* ToggleGroup (MNG Web Design System, 8111:28313). A <fieldset> with its heading as the <legend> and ToggleRow children;
   the optional divider sets off a group that acts on all the others. `size` reaches the rows that don't set their own. */
function ToggleGroup(props) {
  var size = props.size || 'Desktop';
  var showHeading = props.showHeading !== undefined ? props.showHeading : true;
  var rows = React.Children.map(props.children, function (c) {
    return c && c.type === ToggleRow && c.props.size === undefined ? React.cloneElement(c, { size: size }) : c;
  });
  return h('div', Object.assign(rest(props, ['size', 'heading', 'showHeading', 'showDivider', 'children', 'className', 'aria-label']), {
      className: cx('mngds-toggle-group', props.showDivider && 'mngds-toggle-group--divider', props.className)
    }),
    h('fieldset', { className: 'mngds-toggle-group__group', 'aria-label': showHeading ? undefined : props['aria-label'] },
      showHeading ? h('legend', { className: 'mngds-toggle-group__heading' }, props.heading != null ? props.heading : 'Newsletters') : null,
      rows));
}
