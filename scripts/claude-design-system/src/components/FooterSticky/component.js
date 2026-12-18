/* Footer STICKY (MNG Web Design System, Embedded Login page, 7654:664). The Embedded Login panel footer: the main
   button (Button Tertiary while every field is empty, Button Primary once any field has a value; Mobile), the
   "Need an account?" question and its Button Linkstyle link, and the Terms row. Fixed while the body scrolls.
   Compact mode (keyboard open, visible area under 560px): the main button only; the link row and the Terms row
   move to the end of the body. While the main button waits (loading), the link and Terms links are disabled. */
function FooterSticky(props) {
  var compact = !!props.compact;
  var showMain = props.showMainButton !== false;
  var showLink = props.showLink !== false && !compact;
  var showTerms = props.showTerms !== false && !compact;
  var primary = props.mainStyle ? props.mainStyle === 'Primary' : !!props.hasInput;
  var loading = !!props.loading;
  var Main = primary ? ButtonPrimary : ButtonTertiary;
  var waitOff = loading || !!props.disabled;
  return h('div', Object.assign(rest(props, ['compact', 'showMainButton', 'showLink', 'showTerms', 'mainStyle', 'hasInput', 'mainLabel', 'loading', 'loadingLabel', 'onMain', 'mainType', 'linkQuestion', 'linkLabel', 'linkHref', 'onLink', 'termsHref', 'privacyHref', 'disabled', 'shadow', 'className']), {
      className: cx('mngds-footer-sticky', compact && 'mngds-footer-sticky--compact', props.shadow && 'mngds-footer-sticky--shadow', props.className)
    }),
    showMain || showLink ? h('div', { className: 'mngds-footer-sticky__buttons' },
      showMain ? h(Main, { breakpoint: 'Mobile', label: props.mainLabel || 'Continue', loading: loading, loadingLabel: props.loadingLabel,
        onClick: props.onMain, type: props.mainType || 'submit', disabled: props.disabled && !loading }) : null,
      showLink ? h('div', { className: 'mngds-footer-sticky__link-row' },
        h('span', { className: 'mngds-footer-sticky__question' }, props.linkQuestion != null ? props.linkQuestion : 'Need an account?'),
        h(ButtonLinkstyle, { label: props.linkLabel || 'Create Account', href: props.linkHref, onClick: props.onLink, disabled: waitOff })) : null) : null,
    showTerms ? h('div', { className: 'mngds-footer-sticky__terms' },
      h(Hyperlink, { label: 'Terms of Service', href: props.termsHref || '#', 'aria-disabled': waitOff ? 'true' : undefined, tabIndex: waitOff ? -1 : undefined }),
      h('span', { className: 'mngds-footer-sticky__dot', 'aria-hidden': 'true' }, '•'),
      h(Hyperlink, { label: 'Privacy Policy', href: props.privacyHref || '#', 'aria-disabled': waitOff ? 'true' : undefined, tabIndex: waitOff ? -1 : undefined })) : null);
}
