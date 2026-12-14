export interface ToggletipProps extends React.HTMLAttributes<HTMLElement> {
  /** Figma Content. 'Text' explains something (text + close; focus stays on the trigger). 'Actions' offers a few actions
   *  (buttons or links as children; focus moves into the box). Default 'Text'. */
  content?: 'Text' | 'Actions';
  /** Figma Placement: the side of the trigger the box opens on (Top = above, caret down). Default 'Top'. */
  placement?: 'Top' | 'Bottom' | 'Left' | 'Right';
  /** Figma Caret: Center, or Start / End (16px in on Top and Bottom, 12px on Left and Right). Default 'Center'. */
  caret?: 'Center' | 'Start' | 'End';
  /** Figma Text (Content=Text). Never links or buttons. */
  text?: React.ReactNode;
  /** Content=Text box width (px or CSS length). Default 275px; the For You callout uses 520. */
  width?: number | string;
  /** Figma Show Close (Content=Text). Default true. */
  showClose?: boolean;
  /** Accessible name of the close button ('Dismiss' for the first-time callout). Default 'Close'. */
  closeLabel?: string;
  onClose?: (e: React.MouseEvent) => void;
  /** Content=Actions: the buttons or links (the Figma Actions slot). Content=Text: children work as the text. */
  children?: React.ReactNode;
  /** One trigger element (a real button with its own name). When given, the box is anchored to it and the behavior is wired. */
  trigger?: React.ReactElement;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Flip to the other side when the box doesn't fit in the viewport. Default true. */
  flip?: boolean;
  /** Without trigger: center the box on a position: relative parent, 8px away (the consumer handles focus). */
  anchored?: boolean;
  id?: string;
}
export declare function Toggletip(props: ToggletipProps): React.ReactElement;
