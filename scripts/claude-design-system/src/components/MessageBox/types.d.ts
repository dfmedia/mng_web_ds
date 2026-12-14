export interface MessageBoxProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma Priority: sets the icon and the title color. Default 'Neutral'. */
  priority?: 'Neutral' | 'Confirmation' | 'Low' | 'High';
  /** Figma Placement. Header adds the white band. Default 'Header'. */
  placement?: 'Header' | 'Menu' | 'Page' | 'Modal';
  /** Figma Size (padding and gaps only; Menu is always Mobile). Default 'Desktop'. */
  size?: 'Desktop' | 'Mobile';
  /** 'Italic' only when the reader can't act and has to wait. Default 'Regular'. */
  messageStyle?: 'Regular' | 'Italic';
  title?: React.ReactNode;
  /** Heading element for the title, e.g. 'h2'. Default 'p'. */
  titleAs?: string;
  /** The message text (children work too). Links in it: Hyperlink, drawn in primary-dark. */
  message?: React.ReactNode;
  /** Show icon (default true) and an icon to use instead of the priority's. */
  showIcon?: boolean;
  icon?: string;
  /** Show message icon: a 32px icon beside the message (empty states). */
  messageIcon?: string;
  /** Show details: extra content under the message (hours, app-store badges, a QR code). */
  details?: React.ReactNode;
  /** Show button: a Button Primary, centered (in a row on Header Desktop). */
  button?: { label: string; href?: string; onClick?: (e: React.MouseEvent) => void; loading?: boolean; disabled?: boolean };
  /** Show link (2026-12-10): a second, lighter action, a Button Linkstyle 8px under the button, both centered (e.g. "Log In" under "Subscribe Now").
   *  Label color/theme/primary-dark on gray/600. Shown only with `button`; hidden when there's no label. */
  link?: { label: string; href?: string; onClick?: (e: React.MouseEvent) => void; target?: string; disabled?: boolean };
  /** Show close: Button In-Line Close at the top-right. */
  onClose?: (e: React.MouseEvent) => void;
  showClose?: boolean;
  closeLabel?: string;
  /** True when it appears after something the reader did: role="alert" (High) or role="status". */
  announce?: boolean;
}
/** A message in a gray panel (replaces InLineMessage for messages). */
export declare function MessageBox(props: MessageBoxProps): React.ReactElement & { priorities: string[]; placements: string[] };
