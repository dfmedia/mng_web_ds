/* ToggleRow (MNG Web Design System, 8111:28212). A setting's name, an optional info button (opens a Toggletip) and a
   ToggleSwitch, with an optional description under them. The name is the switch's <label>; the info button sits outside it. */
function ToggleRow(props) {
  var size = props.size || 'Desktop';
  var weight = props.nameWeight || 'Regular';
  var name = props.nameText != null ? props.nameText : 'Business Breaking News';
  var autoId = React.useId();
  var base = props.id || 'mngds-toggle-row-' + autoId.replace(/[^A-Za-z0-9_-]/g, '');
  var showInfo = props.showInfo !== undefined ? props.showInfo : true;
  var showDescription = !!props.showDescription;
  var info = h('button', { type: 'button', className: 'mngds-toggle-row__info', 'aria-label': props.infoLabel || 'About ' + (typeof name === 'string' ? name : 'this setting') },
    h(Icon, { name: 'info', size: 16 }));
  return h('div', Object.assign(rest(props, ['size', 'nameWeight', 'nameText', 'showInfo', 'infoText', 'infoLabel', 'showDescription', 'description',
      'status', 'onChange', 'name', 'value', 'disabled', 'id', 'className']), {
      className: cx('mngds-toggle-row', 'mngds-toggle-row--' + slug(size), 'mngds-toggle-row--' + slug(weight), props.className)
    }),
    h('div', { className: 'mngds-toggle-row__row' },
      h('label', { className: 'mngds-toggle-row__name', htmlFor: base }, name),
      showInfo ? (props.infoText ? h(Toggletip, { trigger: info, text: props.infoText, placement: 'Bottom', caret: 'End' }) : info) : null,
      h(ToggleSwitch, { id: base, status: props.status || 'unselected', icon: true, onChange: props.onChange, name: props.name, value: props.value,
        disabled: props.disabled, 'aria-describedby': showDescription ? base + '-description' : undefined })),
    showDescription ? h('p', { id: base + '-description', className: 'mngds-toggle-row__description' }, props.description) : null);
}
