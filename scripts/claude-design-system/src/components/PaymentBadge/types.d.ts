export interface PaymentBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Card brand, as the Figma variant names: AmEx, MasterCard, Visa, Discover. Default 'Visa'. */
  brand?: 'AmEx' | 'MasterCard' | 'Visa' | 'Discover';
  /** Default (40px tall badge; Figma Name=Visa…) or Small (24px; Figma Name=VisaSMALL…). Default 'Default'. */
  size?: 'Default' | 'Small';
  /** Accessible name (role img). Default: the brand name ("Visa", "Mastercard", "American Express", "Discover"). null or '' makes it decorative (aria-hidden), for a badge next to text that already names the card. */
  label?: string | null;
}
/** A credit card brand badge with the brand's official artwork, at the Figma variant size (badge plus 2px padding). */
export declare function PaymentBadge(props: PaymentBadgeProps): React.ReactElement | null;
