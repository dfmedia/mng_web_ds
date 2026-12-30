/* EmailPreferenceCard (MNG Web Design System, 8111:28458). The list an email came from: picture, name, and a ToggleSwitch with
   its status under it. The picture's top lines up with the first line of the name (Karl, 2026-12-30). No border or padding:
   it sits inside a card. Controlled when `onChange` is given. */
function EmailPreferenceCard(props) {
  var size = props.size || 'Desktop';
  var own = React.useState(props.status || 'Subscribed');
  var status = props.onChange ? (props.status || 'Subscribed') : own[0];
  var autoId = React.useId();
  var base = props.id || 'mngds-email-preference-card-' + autoId.replace(/[^A-Za-z0-9_-]/g, '');
  function change(e) { if (props.onChange) props.onChange(e); else own[1](e.target.checked ? 'Subscribed' : 'Unsubscribed'); }
  function pause(e) { if (!props.onChange) own[1]('Paused'); if (props.onPause) props.onPause(e); }
  return h('div', Object.assign(rest(props, ['size', 'status', 'listName', 'image', 'showPauseButton', 'pauseLabel', 'onChange', 'onPause', 'name', 'id', 'className']), {
      className: cx('mngds-email-preference-card', 'mngds-email-preference-card--' + slug(size), props.className)
    }),
    h('div', { className: 'mngds-email-preference-card__list' },
      h(ArticleImage, { src: props.image, className: 'mngds-email-preference-card__image', hideLabel: true, 'aria-hidden': true }),
      h('label', { className: 'mngds-email-preference-card__name', htmlFor: base }, props.listName != null ? props.listName : 'Business and Real Estate and Sports Breaking News'),
      h('div', { className: 'mngds-email-preference-card__toggle' },
        h(ToggleSwitch, { id: base, name: props.name, icon: true, status: status === 'Subscribed' ? 'selected' : 'unselected', onChange: change, 'aria-describedby': base + '-status' }),
        h('span', { id: base + '-status', className: 'mngds-email-preference-card__status' }, status))),
    props.showPauseButton ? h('div', { className: 'mngds-email-preference-card__pause' },
      h(ButtonPrimary, { label: props.pauseLabel || 'Take A Break For [Timeframe]', breakpoint: size, width: 'Hug', onClick: pause })) : null);
}
