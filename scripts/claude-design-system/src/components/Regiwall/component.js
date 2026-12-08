/* Regiwall (MNG Web Design System, In-Line Content Containers page, 7654:18867). The registration wall inline in an
   article: a card with "Thanks for reading!", the subtext, the email field (Form Field, Mobile, Blank), the
   "Or continue with:" divider, the icon-only social sign-in buttons (SocialLoginButtons, Icons only) and Button
   Primary "Subscribe". Breakpoint = Narrow Mobile (340), Mobile (360), Tablet Vertical (768), Tablet Horizontal
   (1024), Desktop (1280); without `breakpoint` it follows its own width. Values are Figma's raw ones (the card
   border, shadow, paddings, gaps and Noto Serif sizes aren't on tokens yet; export known issue). Not a modal: on a
   phone the page scrolls so the field and the button sit above the keyboard. */
var RW_BPS = [['Desktop', 1280], ['Tablet Horizontal', 1024], ['Tablet Vertical', 768], ['Mobile', 360], ['Narrow Mobile', 0]];
function Regiwall(props) {
  var ref = React.useRef(null);
  var st = React.useState(props.breakpoint || 'Mobile');
  React.useLayoutEffect(function () {
    if (props.breakpoint) return undefined;
    var el = ref.current; if (!el) return undefined;
    function measure() {
      var w = el.getBoundingClientRect().width, b = 'Narrow Mobile';
      for (var i = 0; i < RW_BPS.length; i++) if (w >= RW_BPS[i][1]) { b = RW_BPS[i][0]; break; }
      st[1](function (p) { return p === b ? p : b; });
    }
    measure();
    var ro = window.ResizeObserver ? new ResizeObserver(measure) : null;
    if (ro) ro.observe(el);
    return function () { if (ro) ro.disconnect(); };
  }, [props.breakpoint]);
  var bp = props.breakpoint || st[0];
  var phone = bp === 'Narrow Mobile' || bp === 'Mobile';
  var autoId = React.useId().replace(/[^A-Za-z0-9_-]/g, '');
  var titleId = 'mngds-regiwall-title-' + autoId;
  return h('div', Object.assign(rest(props, ['breakpoint', 'title', 'subtext', 'emailField', 'onSubscribe', 'subscribeLabel', 'subscribeHref', 'onSocial', 'articleText', 'className']), {
      ref: ref, className: cx('mngds-regiwall', 'mngds-regiwall--' + slug(bp), props.className)
    }),
    props.articleText ? h('p', { className: 'mngds-regiwall__article' }, props.articleText) : null,
    h('section', { className: 'mngds-regiwall__card', 'aria-labelledby': titleId },
      h('div', { className: 'mngds-regiwall__text' },
        h('h2', { id: titleId, className: 'mngds-regiwall__title' }, props.title != null ? props.title : 'Thanks for reading!'),
        h('p', { className: 'mngds-regiwall__subtext' }, props.subtext != null ? props.subtext : 'Unlock this story by subscribing to our newsletter.')),
      h(FormField, Object.assign({ size: 'Mobile', label: 'email address', placeholder: 'email@address.com', icon: 'email', type: 'email', autoComplete: 'email',
        inputMode: 'email', enterKeyHint: 'go', state: 'Blank', className: 'mngds-regiwall__field' }, props.emailField)),
      h('div', { className: 'mngds-regiwall__or' },
        h('span', { className: 'mngds-regiwall__line', 'aria-hidden': 'true' }),
        h('p', { className: 'mngds-regiwall__or-text' }, 'Or continue with:'),
        h('span', { className: 'mngds-regiwall__line', 'aria-hidden': 'true' })),
      h(SocialLoginButtons, { layout: 'Icons only', onSelect: props.onSocial, className: 'mngds-regiwall__social' }),
      h('div', { className: 'mngds-regiwall__button-row' },
        h(ButtonPrimary, { breakpoint: phone ? 'Mobile' : 'Desktop', label: props.subscribeLabel || 'Subscribe', onClick: props.onSubscribe, href: props.subscribeHref }))));
}
