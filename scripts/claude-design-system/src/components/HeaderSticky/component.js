/* Header STICKY (MNG Web Design System, Embedded Login page, 7654:642). The Embedded Login panel header: the
   site logo (32px tall, centered) and Button In-Line Close in the top-right corner. 64px tall, 16px top and bottom;
   compact mode (visible area under 560px, keyboard open) 48px, 8px top and bottom. color/gray/max, 8px top corners,
   no line under it; shadow/sticky only once the body has scrolled (Figma Shadow = Off / On; Karl, 2026-12-14). */
function HeaderSticky(props) {
  var compact = !!props.compact;
  return h('div', Object.assign(rest(props, ['logo', 'siteName', 'onClose', 'closeDisabled', 'closeLabel', 'compact', 'shadow', 'className']), {
      className: cx('mngds-header-sticky', compact && 'mngds-header-sticky--compact', props.shadow && 'mngds-header-sticky--shadow', props.className)
    }),
    h('div', { className: 'mngds-header-sticky__logo' },
      props.logo || h(PlaceholderLogo, { className: 'mngds-header-sticky__logo-art', label: props.siteName || 'Fakeville Daily News' })),
    h(ButtonInLineClose, { className: 'mngds-header-sticky__close', onClick: props.onClose, disabled: props.closeDisabled, label: props.closeLabel || 'Close' }));
}
