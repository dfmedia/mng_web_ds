/* LoadingAnimation (MNG Web Design System, Loading Animation | 2026.11.25 page; new 2026-12-10, Karl, For You).
   One loading component, Type = Newspaper pulse | Spinner, with a message and animated dots under the animation.
   Built from the page's two documented animations (Figma has no Loading Animation component set):
   - Newspaper pulse (Newspaper Pulse Container 7715:26486; drawn in Body Content=Loading): the icon font's newspaper
     glyph, 96px, color/gray/300, fading to about a third and shrinking slightly once every 3s; message Noto Sans
     Regular 18 / 140%, 24px (spacing/300) below.
   - Spinner (Spinner Container 7682:25714): the Spinner, 48px, On light; message Noto Sans Regular 16, 16px
     (spacing/200) below.
   The message is role="status"; the animation and the dots are decorative; the wrapper is aria-busy="true".
   Reduced motion: the newspaper stops, the dots keep fading in turn (Karl, 2026-12-07); the Spinner slows to one
   turn every 2s (its own rule). */
function LoadingAnimation(props) {
  var type = props.type === 'Spinner' ? 'Spinner' : 'Newspaper pulse';
  var message = props.message != null ? props.message : (props.children != null ? props.children : 'Picking your stories');
  var showDots = props.showDots !== false;
  var animation = type === 'Spinner'
    ? h(Spinner, { size: 48, color: 'On light', className: 'mngds-loading-animation__spinner' })
    : h('span', { className: 'mngds-loading-animation__graphic', 'aria-hidden': 'true' },
        h(Icon, { name: 'newspaper', size: 96, className: 'mngds-loading-animation__newspaper' }));
  return h('div', Object.assign(rest(props, ['type', 'message', 'children', 'showDots', 'className']), {
      className: cx('mngds-loading-animation', 'mngds-loading-animation--' + slug(type), props.className),
      'aria-busy': 'true'
    }),
    animation,
    message !== false && message !== '' ? h('p', { className: 'mngds-loading-animation__message', role: 'status', 'aria-live': 'polite' },
      h('span', { className: 'mngds-loading-animation__text' }, message),
      showDots ? h('span', { className: 'mngds-loading-animation__dots', 'aria-hidden': 'true' },
        h('span', null, '.'), h('span', null, '.'), h('span', null, '.')) : null) : null);
}
LoadingAnimation.types = ['Newspaper pulse', 'Spinner'];
