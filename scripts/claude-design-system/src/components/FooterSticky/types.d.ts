export interface FooterStickyProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma "Show main button", "Show link", "Show Terms". Default true. */
  showMainButton?: boolean;
  showLink?: boolean;
  showTerms?: boolean;
  /** The main button's label (Title Case). Default 'Continue'. */
  mainLabel?: string;
  /** Force the main button style. Without it: Tertiary while every field is empty, Primary once `hasInput`. */
  mainStyle?: 'Tertiary' | 'Primary';
  /** Any field or code box in the panel has a value (typed or autofilled). */
  hasInput?: boolean;
  /** The main button waits for a response: Spinner and `loadingLabel` (e.g. 'Logging In…'); the link and Terms links are disabled. */
  loading?: boolean;
  loadingLabel?: React.ReactNode;
  onMain?: (e: React.MouseEvent) => void;
  /** Main button type. Default 'submit'. */
  mainType?: 'button' | 'submit';
  /** Figma "Link question" and the Button Linkstyle label / target. Defaults 'Need an account?' / 'Create Account'. */
  linkQuestion?: React.ReactNode;
  linkLabel?: string;
  linkHref?: string;
  onLink?: (e: React.MouseEvent) => void;
  termsHref?: string;
  privacyHref?: string;
  /** Compact mode: the main button only (keyboard open, visible area under 560px). */
  compact?: boolean;
  /** Disable every control in the footer. */
  disabled?: boolean;
}
/** Figma "Footer STICKY": the Embedded Login panel footer. */
export declare function FooterSticky(props: FooterStickyProps): React.ReactElement;
