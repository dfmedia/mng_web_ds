export interface RegiwallProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma Breakpoint. Default: from the component's own width (340, 360, 768, 1024, 1280). */
  breakpoint?: 'Narrow Mobile' | 'Mobile' | 'Tablet Vertical' | 'Tablet Horizontal' | 'Desktop';
  /** The card heading (an h2) and subtext. Defaults 'Thanks for reading!' / 'Unlock this story by subscribing to our newsletter.' */
  title?: React.ReactNode;
  subtext?: React.ReactNode;
  /** FormField props for the email field (value, onChange, state, errorMessage…). */
  emailField?: object;
  /** The Subscribe button (Button Primary). Default label 'Subscribe'. */
  onSubscribe?: (e: React.MouseEvent) => void;
  subscribeLabel?: string;
  subscribeHref?: string;
  /** The icon-only sign-in buttons. */
  onSocial?: (provider: 'Apple' | 'Facebook' | 'Google', e: React.MouseEvent) => void;
  /** Documentation: the placeholder article paragraph above the card (Figma variants draw one). */
  articleText?: React.ReactNode;
}
/** Figma "Regiwall": the registration wall inline in an article. */
export declare function Regiwall(props: RegiwallProps): React.ReactElement;
