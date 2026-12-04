/* PaymentBadge: the credit card brand badges (Figma: Icons set, payment variants), drawn from
   tokens/icons/payment-badges/badges/ (the brands' official artwork). Not in the icon font. */
var PAYMENT_BADGES = /*PAYMENT_BADGES*/{};
var PAYMENT_BRANDS = { 'AmEx': 'amex', 'MasterCard': 'mastercard', 'Visa': 'visa', 'Discover': 'discover' };
function PaymentBadge(props) {
  var brand = props.brand || 'Visa';
  var small = props.size === 'Small';
  var key = PAYMENT_BRANDS[brand];
  var b = key && PAYMENT_BADGES[key + (small ? '-small' : '')];
  if (!b) {
    if (typeof console !== 'undefined') console.warn('[mng_web_design_system] Unknown payment badge "' + brand + '". Brands: ' + Object.keys(PAYMENT_BRANDS).join(', ') + '.');
    return null;
  }
  var label = props.label === undefined ? b.name : props.label;
  return h('span', Object.assign(rest(props, ['brand', 'size', 'label', 'className']), {
    className: cx('mngds-payment-badge', small && 'mngds-payment-badge--small', props.className),
    role: label ? 'img' : undefined,
    'aria-label': label || undefined,
    'aria-hidden': label ? undefined : 'true',
    'data-brand': key,
    dangerouslySetInnerHTML: { __html: b.svg }
  }));
}
PaymentBadge.brands = Object.keys(PAYMENT_BRANDS);
PaymentBadge.sizes = { Default: {}, Small: {} };
Object.keys(PAYMENT_BRANDS).forEach(function (n) {
  var k = PAYMENT_BRANDS[n];
  if (PAYMENT_BADGES[k]) PaymentBadge.sizes.Default[n] = [PAYMENT_BADGES[k].w, PAYMENT_BADGES[k].h];
  if (PAYMENT_BADGES[k + '-small']) PaymentBadge.sizes.Small[n] = [PAYMENT_BADGES[k + '-small'].w, PAYMENT_BADGES[k + '-small'].h];
});
