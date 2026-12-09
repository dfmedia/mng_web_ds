export interface PaymentBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Card brand or wallet mark, as the Figma variant names: AmEx, MasterCard, Visa, Discover; ApplePay (on a card), ApplePayMark (Apple's mark), GooglePay (on a card), GooglePayLogo (Figma googlepayIconOnly), PayPal (on a card), PayPalLogo (Figma PayPalIcon). Default 'Visa'. */
  brand?: 'AmEx' | 'MasterCard' | 'Visa' | 'Discover' | 'ApplePay' | 'ApplePayMark' | 'GooglePay' | 'GooglePayLogo' | 'PayPal' | 'PayPalLogo';
  /** Default (40px tall badge; Figma Name=Visa…) or Small (24px; Figma Name=VisaSMALL…; cards only). Default 'Default'. */
  size?: 'Default' | 'Small';
  /** Accessible name (role img). Default: the brand name ("Visa", "Mastercard", "American Express", "Discover"). null or '' makes it decorative (aria-hidden), for a badge next to text that already names the card. */
  label?: string | null;
}
/** A credit card brand badge (the brand's official artwork) or a wallet mark (Apple Pay, Google Pay, PayPal), at the Figma variant size. */
export declare function PaymentBadge(props: PaymentBadgeProps): React.ReactElement | null;
