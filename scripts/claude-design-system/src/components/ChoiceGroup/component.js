/* Form Field Assembly / Choice Group (MNG Web Design System, Form Fields page, 8022:25519). A <fieldset> with its question
   as the <legend>, a list of CheckBox or RadioButton rows, and one error row under the whole list, always reserved.
   `value` is an array of values for Checkbox, one value for Radio; controlled when `onChange` is given. */
function ChoiceGroup(props) {
  var type = props.type || 'Checkbox';
  var size = props.size || 'Desktop';
  var radio = type === 'Radio';
  var autoId = React.useId();
  var base = props.id || 'mngds-choice-group-' + autoId.replace(/[^A-Za-z0-9_-]/g, '');
  var msgId = base + '-message';
  var name = props.name || base;
  var choices = (props.choices || ['Choice 1', 'Choice 2', 'Choice 3']).map(function (c) {
    return typeof c === 'string' ? { value: c, label: c } : c;
  });
  var own = React.useState(props.defaultValue != null ? props.defaultValue : radio ? null : []);
  var value = props.value !== undefined ? props.value : own[0];
  function isOn(v) { return radio ? value === v : (value || []).indexOf(v) >= 0; }
  function change(v, on) {
    var next = radio ? v : choices.map(function (c) { return c.value; }).filter(function (x) { return x === v ? on : isOn(x); });
    if (props.value === undefined) own[1](next);
    if (props.onChange) props.onChange(next);
  }
  return h('fieldset', Object.assign(rest(props, ['type', 'size', 'groupLabel', 'choices', 'value', 'defaultValue', 'onChange', 'name', 'required',
      'showError', 'errorMessage', 'id', 'className', 'aria-describedby']), {
      id: base, className: cx('mngds-choice-group', 'mngds-choice-group--' + slug(size), props.className),
      'aria-describedby': cx(props.showError && msgId, props['aria-describedby']) || undefined
    }),
    h('legend', { className: 'mngds-choice-group__label' }, props.groupLabel != null ? props.groupLabel : 'Group Label'),
    choices.map(function (c) {
      var state = { status: isOn(c.value) ? 'selected' : 'unselected', name: name, value: c.value, disabled: c.disabled,
        onChange: function (e) { change(c.value, e.target.checked); } };
      return radio
        ? h(RadioButton, Object.assign({ key: c.value, className: 'mngds-choice-group__choice', label: c.label, required: props.required }, state))
        : h('label', { key: c.value, className: cx('mngds-choice-group__choice', c.disabled && 'mngds-choice-group__choice--disabled') },
            h(CheckBox, Object.assign({ 'aria-invalid': props.showError ? 'true' : undefined }, state)),
            h('span', { className: 'mngds-choice-group__text' }, c.label));
    }),
    h('p', { id: msgId, className: 'mngds-choice-group__error', role: props.showError ? 'alert' : undefined },
      props.showError ? (props.errorMessage != null ? props.errorMessage : 'Please choose an option.') : null));
}
