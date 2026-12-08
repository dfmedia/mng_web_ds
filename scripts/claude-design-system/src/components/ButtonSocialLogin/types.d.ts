export interface ButtonSocialLoginProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma Brand: 'None' is our gray button; Apple, Google and Facebook are the vendor-required looks (fixed logo, "Continue with ..." label). Default 'None'. */
  brand?: 'None' | 'Apple' | 'Google' | 'Facebook';
  /** Figma Icon position. 'only' is a 40x40 circle without a label. Brands take 'left' or 'only'. Default 'None' ('left' for a brand). */
  iconPosition?: 'None' | 'left' | 'right' | 'only';
  /** Figma Icon (instance swap): an icon name; ignored when a brand is set. Default 'new-tab'. */
  icon?: string;
  /** A CSS color for the icon (Brand None only). */
  iconColor?: string;
  /** Figma Label. Default 'Social Button'; brands 'Continue with <Brand>'. */
  label?: React.ReactNode;
  /** Fill the container (inside the 8px side margin). Default false (hug). */
  fill?: boolean;
  /** Figma State (2026-12-07): forces the look (real hover, press and keyboard focus apply the same). 'Disabled' disables the control (Brand None only: the brand buttons never show disabled). Default 'Default'. */
  state?: 'Default' | 'Hover' | 'Pressed' | 'InFocus' | 'Disabled';
  /** @deprecated Before 2026-12-07 Figma had interaction + inFocus; use `state`. */
  interaction?: 'Default' | 'hover' | 'pressed';
  /** @deprecated Use `state: 'InFocus'`. */
  inFocus?: 'True' | 'False' | boolean;
  href?: string;
  target?: string;
  type?: 'button' | 'submit' | 'reset';
  /** Same as state 'Disabled'; Brand None only. */
  disabled?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  'aria-label'?: string;
}
export declare function ButtonSocialLogin(props: ButtonSocialLoginProps): React.ReactElement;
