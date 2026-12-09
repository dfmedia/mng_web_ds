export type ErrorBannerMessage = 'Wrong email or password' | 'Account already exists' | 'Too many attempts' | 'Password needs resetting'
  | "Can't sign you in" | "Can't create account" | "Can't connect" | 'Social sign-in failed · Apple' | 'Social sign-in failed · Facebook'
  | 'Social sign-in failed · Google' | 'Social sign-in failed · One Tap · Apple' | 'Social sign-in failed · One Tap · Facebook'
  | 'Social sign-in failed · One Tap · Google' | 'Link expired' | 'Too many code tries' | 'System error';
export interface ErrorBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma Message: picks the title and message text. Default 'Wrong email or password'. */
  message?: ErrorBannerMessage;
  /** Replace the title or the message text (children work too). */
  title?: React.ReactNode;
  text?: React.ReactNode;
  /** The inline links: resetPassword, createSubscription, logIn, differentMethod (opens the Log In panel in the Standard view). */
  links?: { [key in 'resetPassword' | 'createSubscription' | 'logIn' | 'differentMethod']?: { href?: string; onClick?: (e: React.MouseEvent) => void } };
}
/** The Embedded Login panel's error slot (MessageBox High, Modal, Mobile). role="alert". */
export declare function ErrorBanner(props: ErrorBannerProps): React.ReactElement;
