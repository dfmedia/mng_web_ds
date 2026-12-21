/* Section Title (WordPress Elements, Homepage, 3333:42278; was Section Title / Eyebrow, renamed 2026-12-21, Karl).
   Not an eyebrow (Kristen, 2026-12-18): the Eyebrow is the small label above a headline (Core).
   An h2 title row (the theme's Section Title type, 3.5% tracking + optional 16px arrow-right chevron), the 2px
   theme-primary underline (Style=Underline only), and an optional subhead row with a 12px info button.
   Case (2026-12-21): All Caps (default) shows the title in uppercase; Title Case shows it as typed.
   The look comes from the active theme (2026-12-10, Karl): src/theme-looks.json sets Underline or Bold per theme
   (today Underline on all three, as Figma's per-theme examples). `style` stays as an optional override. */
function SectionTitle(props) {
  /* No `style`: the theme decides (bundle.css --mngds-section-title-look-*). 'Underline' or 'Bold' overrides it. */
  var style = props.style === 'Underline' || props.style === 'Bold' ? props.style : 'Theme';
  var textCase = props['case'] === 'Title Case' ? 'Title Case' : 'All Caps';
  var chevron = props.chevron == null ? true : !!props.chevron;
  var showSubhead = !!props.showSubhead;
  var showInfo = props.showInfo == null ? true : !!props.showInfo;
  var title = props.title != null ? props.title : props.children != null ? props.children : 'Latest Headlines';
  var Level = props.headingLevel || 'h2';
  var content = [
    h('span', { key: 't', className: 'mngds-section-title__title' }, title),
    chevron ? h('span', { key: 'c', className: 'mngds-section-title__chevron' }, h(Icon, { name: 'arrow-right', size: 16 })) : null
  ];
  return h('div', Object.assign(rest(props, ['style', 'case', 'chevron', 'showSubhead', 'subhead', 'showInfo', 'title', 'href', 'headingLevel',
      'onInfoClick', 'infoExpanded', 'infoControls', 'infoLabel', 'infoState', 'className', 'rootStyle']), {
      className: cx('mngds-section-title', 'mngds-section-title--' + slug(style), 'mngds-section-title--' + slug(textCase), props.className),
      style: props.rootStyle
    }),
    h(Level, { className: 'mngds-section-title__title-row' },
      props.href ? h('a', { className: 'mngds-section-title__link', href: props.href }, content) : content),
    style !== 'Bold' ? h('span', { className: 'mngds-section-title__underline', 'aria-hidden': 'true' }) : null,
    showSubhead ? h('p', { className: 'mngds-section-title__subhead-row' },
      h('span', { className: 'mngds-section-title__subhead' }, props.subhead != null ? props.subhead : 'Based on what you read.'),
      showInfo ? h('button', {
        type: 'button', className: cx('mngds-section-title__info', stateClass(props.infoState)),
        'aria-label': props.infoLabel || 'About this feed',
        'aria-expanded': props.infoExpanded != null ? (props.infoExpanded ? 'true' : 'false') : undefined,
        'aria-controls': props.infoControls || undefined,
        onClick: props.onInfoClick
      }, h(Icon, { name: 'info', size: 12 })) : null) : null);
}
