export interface SocialLoginButtonsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma Layout. Full width: stacked "Continue with …" pills (Body Log In, Register). Icons only: a centered row of circles (Regiwall). Default 'Full width'. */
  layout?: 'Full width' | 'Icons only';
  /** Which providers, in order. Default ['Apple', 'Facebook', 'Google'] (Social One Tap uses ['Apple', 'Google']). */
  providers?: Array<'Apple' | 'Facebook' | 'Google'>;
  /** Called with the provider when a button is selected. */
  onSelect?: (provider: 'Apple' | 'Facebook' | 'Google', e: React.MouseEvent) => void;
  /** Button Social-Login State for every button (documentation), e.g. 'Disabled' while the panel waits. */
  state?: 'Default' | 'Hover' | 'Pressed' | 'InFocus' | 'Disabled';
  /** Disable every button (while the panel waits for a response). */
  disabled?: boolean;
}
/** Figma "Social buttons": the Apple, Facebook and Google sign-in buttons as a group. */
export declare function SocialLoginButtons(props: SocialLoginButtonsProps): React.ReactElement;
