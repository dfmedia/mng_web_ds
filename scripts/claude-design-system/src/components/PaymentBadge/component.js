/* PaymentBadge: the credit card brand badges and the wallet marks (Figma: Icons set, payment variants), drawn from
   tokens/icons/payment-badges/badges/ (card badges: the brands' official artwork; wallet marks: the Figma artwork).
   Not in the icon font. */
var PAYMENT_BADGES = /*PAYMENT_BADGES*/{};
var PAYMENT_BRANDS = { 'AmEx': 'amex', 'MasterCard': 'mastercard', 'Visa': 'visa', 'Discover': 'discover',
  /* Wallet marks (Karl, 2026-12-09): Default size only. */
  'ApplePay': 'applepay', 'ApplePayMark': 'applepay-mark', 'GooglePay': 'googlepay', 'GooglePayLogo': 'googlepay-logo',
  'PayPal': 'paypal', 'PayPalLogo': 'paypal-logo', 'Venmo': 'venmo', 'AmazonPay': 'amazonpay', 'Square': 'square', 'Stripe': 'stripe' };
function PaymentBadge(props) {
  var brand = props.brand || 'Visa';
  var small = props.size === 'Small';
  var logo = /Logo$/.test(brand);
  var key = PAYMENT_BRANDS[brand];
  var b = key && PAYMENT_BADGES[key + (small ? '-small' : '')];
  if (!b) {
    if (typeof console !== 'undefined') console.warn('[mng_web_design_system] Unknown payment badge "' + brand + '". Brands: ' + Object.keys(PAYMENT_BRANDS).join(', ') + '.');
    return null;
  }
  var label = props.label === undefined ? b.name : props.label;
  return h('span', Object.assign(rest(props, ['brand', 'size', 'label', 'className']), {
    className: cx('mngds-payment-badge', small && 'mngds-payment-badge--small', logo && 'mngds-payment-badge--logo', props.className),
    role: label ? 'img' : undefined,
    'aria-label': label || undefined,
    'aria-hidden': label ? undefined : 'true',
    'data-brand': key,
    dangerouslySetInnerHTML: { __html: b.svg }
  }));
}
PaymentBadge.brands = Object.keys(PAYMENT_BRANDS);
PaymentBadge.cards = ['AmEx', 'MasterCard', 'Visa', 'Discover'];
PaymentBadge.wallets = ['ApplePay', 'ApplePayMark', 'GooglePay', 'GooglePayLogo', 'PayPal', 'PayPalLogo', 'Venmo', 'AmazonPay', 'Square', 'Stripe'];
PaymentBadge.sizes = { Default: {}, Small: {} };
Object.keys(PAYMENT_BRANDS).forEach(function (n) {
  var k = PAYMENT_BRANDS[n];
  if (PAYMENT_BADGES[k]) PaymentBadge.sizes.Default[n] = [PAYMENT_BADGES[k].w, PAYMENT_BADGES[k].h];
  if (PAYMENT_BADGES[k + '-small']) PaymentBadge.sizes.Small[n] = [PAYMENT_BADGES[k + '-small'].w, PAYMENT_BADGES[k + '-small'].h];
});
