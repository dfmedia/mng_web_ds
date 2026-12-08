export interface OverlayContainersProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Draw a whole Figma screen (overlay included) in the page flow, for documentation. Default: fixed over the page. */
  inline?: boolean;
  /** Fixed mode: render the panel (false removes it). Default true. */
  open?: boolean;
  /** Figma Device. Inline: the screen drawn; fixed: from the viewport width. */
  device?: 'XS-Fold' | 'SM-Mobile' | 'MD-TabletVertical' | 'LG-TabletHorizontal' | 'XL-Desktop';
  /** Figma Position. Phones are always BottomDocked; NearLogin is the Social One Tap view on tablets and desktop. Default CenterScreen. */
  position?: 'CenterScreen' | 'NearLogin' | 'BottomDocked';
  /** Figma Keyboard (inline): Open draws the keyboard area and applies the keyboard rules. Fixed mode reads it from visualViewport. */
  keyboard?: 'Closed' | 'Open';
  /** Figma "Show keyboard guide" (inline): label the keyboard area. Default true. */
  showKeyboardGuide?: boolean;
  /** 'Social One Tap': near login, not modal, no footer. Also implied by body.content 'Social One Tap'. */
  view?: 'Standard' | 'Social One Tap';
  /** Force compact mode (48px header, footer = main button only). Default: keyboard open with a visible area under 560px. */
  compact?: boolean;
  /** Props for the nested parts: Body (content, fields, banner…), FooterSticky (main button, link, Terms), HeaderSticky (logo). */
  body?: BodyProps;
  footer?: FooterStickyProps;
  header?: HeaderStickyProps;
  /** Show the footer. Default: not on Social One Tap or Loading. */
  showFooter?: boolean;
  /** Close button, Esc and (by the rule below) the overlay. */
  onClose?: (e: React.SyntheticEvent | KeyboardEvent) => void;
  /** Tapping the overlay: 'Never', 'Always' or 'Only when the form is empty' (default, with `formEmpty`). */
  overlayClose?: 'Never' | 'Always' | 'Only when the form is empty';
  /** Every field is empty (including autofill). Default true. */
  formEmpty?: boolean;
}
/** Figma "OverlayContainers": the Embedded Login panel (header, body, footer) on screen, every placement and keyboard state. */
export declare function OverlayContainers(props: OverlayContainersProps): React.ReactElement | null;
