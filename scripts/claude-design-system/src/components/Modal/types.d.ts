export interface ModalProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma Device. Desktop: 448px card (a maximum); Mobile: the screen less 24px each side (312 at 360). Default 'Desktop'. */
  device?: 'Desktop' | 'Mobile';
  /** Figma Scroll, for previews and canvases (with inline): the body's scroll state. In real use it follows the reader's scrolling. */
  scroll?: 'Fits' | 'More below' | 'Scrolled' | 'At end';
  /** Figma Body. 'Panel' puts the content in the InLine Panel look. Default 'Plain'. */
  body?: 'Plain' | 'Panel';
  /** Render the card in flow (previews, canvases) instead of fixed over the viewport. */
  inline?: boolean;
  /** With inline: draw the 33% overlay around the card. */
  overlay?: boolean;
  /** false renders nothing. Default true. */
  open?: boolean;
  /** Fixed mode: px (number) or CSS length left above the overlay (e.g. a masthead). Default 0. */
  offsetTop?: number | string;
  /** Another card width where a design needs one (px or CSS length). Default 448px maximum. */
  width?: number | string;
  /** Title (Noto Sans Bold 20); labels the dialog. Figma text property Title. */
  title?: React.ReactNode;
  /** Figma Show icon / Icon. Default true, 'notification'. */
  showIcon?: boolean;
  iconName?: string;
  /** Figma Show subtitle / Subtitle: Noto Sans Regular 16 under the title; describes the dialog (aria-describedby). Default false. */
  showSubtitle?: boolean;
  subtitle?: React.ReactNode;
  /** Figma Show message: a Message box (Priority High, Placement Modal, matching Size) first in the body, role="alert". Default false. */
  showMessage?: boolean;
  messageTitle?: React.ReactNode;
  messageText?: React.ReactNode;
  /** Extra MessageBox props (e.g. priority, showLink). */
  messageProps?: Record<string, unknown>;
  /** Figma Show form field: a FormField (matching Size) after the body text. Default false. */
  showFormField?: boolean;
  /** FormField props (label, placeholder, type, state...). */
  formField?: Record<string, unknown>;
  /** Body paragraphs (a string or an array of strings / nodes). */
  text?: React.ReactNode | React.ReactNode[];
  /** Body content in place of text (e.g. a FormField). */
  children?: React.ReactNode;
  /** Figma Show link above / Show button / Show link below. Defaults false, true, true. */
  showLinkAbove?: boolean;
  showButton?: boolean;
  showLinkBelow?: boolean;
  linkAboveLabel?: string;
  buttonLabel?: string;
  linkBelowLabel?: string;
  onLinkAbove?: (e: React.MouseEvent) => void;
  onButton?: (e: React.MouseEvent) => void;
  onLinkBelow?: (e: React.MouseEvent) => void;
  linkAboveHref?: string;
  buttonHref?: string;
  linkBelowHref?: string;
  /** Replaces the footer items. */
  actions?: React.ReactNode;
  /** Called by the close button, a click on the overlay, and Esc (fixed mode). */
  onClose?: (e: React.SyntheticEvent | KeyboardEvent) => void;
  /** Accessible name of the close button. Default 'Close'. */
  closeLabel?: string;
  /** 'alertdialog' only for a short message that needs an answer. Default 'dialog'. */
  role?: 'dialog' | 'alertdialog';
}
export declare function Modal(props: ModalProps): React.ReactElement | null;
