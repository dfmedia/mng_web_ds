export interface ButtonPayVendorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'style'> {
  /** Figma Brand. Default 'Google Pay'. */
  brand?: 'Google Pay' | 'PayPal' | 'Apple Pay';
  /** Figma Style: Google Pay 'Dark' | 'Light'; PayPal 'Blue' | 'White' | 'Black'; Apple Pay 'Black' | 'White' (outlined). Default: the brand's first. A CSS object is passed to the root. */
  style?: 'Dark' | 'Light' | 'Blue' | 'White' | 'Black' | React.CSSProperties;
  /** Figma Type: Google Pay 'Buy' | 'Pay' | 'Subscribe'; PayPal 'Logo' | 'Pay'; Apple Pay 'Pay' | 'Subscribe' | 'Logo'. Default: the brand's first. */
  type?: 'Buy' | 'Pay' | 'Subscribe' | 'Logo';
  /** Fill the payment column (inside the 8px clear space). Default false (240px). */
  fill?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  'aria-label'?: string;
}
/** For mockups only: in production each vendor's own code draws its button. */
export declare function ButtonPayVendor(props: ButtonPayVendorProps): React.ReactElement;
