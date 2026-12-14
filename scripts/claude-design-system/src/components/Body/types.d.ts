export interface BodyProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma Content. Default 'Log In'. */
  content?: 'Log In' | 'Register' | 'Social One Tap' | 'Reset 1 Email · Link' | 'Reset 1 Email · Code' | 'Reset 2 Link sent'
    | 'Reset 3 New password' | 'Reset 4 Password updated' | 'Reset Alt Enter code' | 'Loading';
  /** Replace the heading text (the panel title). The Social One Tap heading is placeholder copy ('Test this language.'). */
  heading?: React.ReactNode;
  /** id of the heading, for the dialog's aria-labelledby. */
  headingId?: string;
  /** Figma "Show error banner" and the Error banner's Message / links. */
  showErrorBanner?: boolean;
  errorMessage?: ErrorBannerMessage;
  errorLinks?: ErrorBannerProps['links'];
  /** Figma "Show scroll indicator" + its Position: force the Figma thumb (documentation). Live, it shows by itself when the content overflows. */
  showScrollIndicator?: boolean;
  scrollPosition?: 'Top' | 'Middle' | 'Bottom';
  /** Figma "Message": the Loading screen's message. Default 'Getting your subscription status'. */
  message?: React.ReactNode;
  /** Social buttons Layout (Log In, Register). Default 'Full width'. */
  socialLayout?: 'Full width' | 'Icons only';
  onSocial?: (provider: 'Apple' | 'Facebook' | 'Google', e: React.MouseEvent) => void;
  /** The main button is waiting: every control in the body is disabled. */
  waiting?: boolean;
  /** The reader's email in the reset steps. Default 'jsmith@example.com'. */
  email?: string;
  /** The site in the help line. Default 'Fakeville Daily News'. */
  siteName?: string;
  /** FormField props for the email field, the Log In password field; Password props (Register, Reset 3); VerificationCode props (Reset Alt). */
  emailField?: object;
  passwordField?: object;
  password?: object;
  code?: object;
  onResetPassword?: (e: React.MouseEvent) => void;
  onChangeEmail?: (e: React.MouseEvent) => void;
  onResend?: (e: React.MouseEvent) => void;
  /** Resend link label: 'Resend Link (0:59)' / 'Resend Code (0:59)' while counting down, then 'Resend Link' / 'Resend Code'. */
  resendLabel?: string;
  onVerify?: (e: React.MouseEvent) => void;
  verifyLabel?: string;
  /** Compact mode: the footer's link row and Terms row, shown at the end of the body. */
  compactExtras?: React.ReactNode;
}
/** Figma "Body": the Embedded Login panel body (the only part that scrolls). */
export declare function Body(props: BodyProps): React.ReactElement;
