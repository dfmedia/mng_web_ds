/* Logo: newspaper logos (Figma: main library, Logo set 8126:99808, Platform=Master), drawn from logos/component/.
   The 4 fake newspapers, and the real papers used in existing designs (Karl, 2026-12-30). Shapes shared by several versions
   are stored once: LOGO_DATA.shapes, with {0}, {1}… where a color goes. */
var LOGO_DATA = /*LOGO_DATA*/{ pubs: {}, shapes: [] };
var LOGO_LAYOUTS = ['Horizontal', 'Stacked', 'Stacked Tall', 'Lettermark', 'Masthead', 'Favicon'];
/* Figma draws one-line layouts 64px tall and the taller ones 128px. */
function logoHeight(layout) { return /^(Horizontal|Masthead|Favicon)$/.test(layout) ? 64 : 128; }
function Logo(props) {
  var name = String(props.publication || 'Fakeville Daily News').replace(/^Fake › /, '');
  var layout = props.layout || 'Horizontal';
  var color = layout === 'Masthead' || layout === 'Favicon' ? 'Color' : (props.color || 'Light');
  var pub = LOGO_DATA.pubs[name];
  var v = pub && pub.logos[layout] && (pub.logos[layout][color]);
  var label = props.label === undefined ? name : props.label;
  var warn = function (t) { if (typeof console !== 'undefined') console.warn('[mng_web_design_system] Logo: ' + t); };
  var own = rest(props, ['publication', 'layout', 'color', 'height', 'label', 'className', 'style']);
  if (!pub) {
    warn('no artwork here for "' + name + '", so its name shows in plain type. Papers: ' + Logo.publications.join(', ') + '.');
    return h('span', Object.assign(own, { className: cx('mngds-logo mngds-logo--name', props.className), style: props.style }), name);
  }
  if (!v && color === 'Color' && pub.logos[layout] && pub.logos[layout].Light) {
    warn('"' + name + '" has no color ' + layout + ' version; showing Light.');
    v = pub.logos[layout].Light;
  }
  if (!v) { warn('"' + name + '" has no ' + layout + ' / ' + color + ' version.'); return null; }
  var ht = props.height || logoHeight(layout);
  var inner = LOGO_DATA.shapes[v[2]].replace(/\{(\d+)\}/g, function (_, i) { return v[3][+i]; });
  return h('span', Object.assign(own, {
    className: cx('mngds-logo', props.className),
    style: Object.assign({ height: typeof ht === 'number' ? ht + 'px' : ht, aspectRatio: v[0] + ' / ' + v[1] }, props.style),
    role: label ? 'img' : undefined, 'aria-label': label || undefined, 'aria-hidden': label ? undefined : 'true',
    dangerouslySetInnerHTML: { __html: '<svg viewBox="0 0 ' + v[0] + ' ' + v[1] + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false"' + (v[4] ? ' fill="' + v[4] + '"' : '') + '>' + inner + '</svg>' }
  }));
}
Logo.publications = Object.keys(LOGO_DATA.pubs);
Logo.fakes = Logo.publications.filter(function (n) { return LOGO_DATA.pubs[n].fake; });
Logo.layouts = LOGO_LAYOUTS;
/* The versions a paper has: [{ layout, color }]. */
Logo.versions = function (name) {
  var p = LOGO_DATA.pubs[String(name).replace(/^Fake › /, '')], out = [];
  if (p) LOGO_LAYOUTS.forEach(function (l) { ['Light', 'Dark', 'Color'].forEach(function (c) { if (p.logos[l] && p.logos[l][c]) out.push({ layout: l, color: c }); }); });
  return out;
};
