export interface HeaderStickyProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The site logo element. Default: the placeholder logo (Fakeville Daily News). */
  logo?: React.ReactNode;
  /** The site's name, for the placeholder logo's accessible name. */
  siteName?: string;
  /** The close button. */
  onClose?: (e: React.MouseEvent) => void;
  /** Disable the close button (while the main button waits for a quick response). */
  closeDisabled?: boolean;
  /** The close button's accessible name. Default 'Close'. */
  closeLabel?: string;
  /** Compact mode: 48px (keyboard open with a visible area under 560px). */
  compact?: boolean;
}
/** Figma "Header STICKY": the Embedded Login panel header (logo + close). */
export declare function HeaderSticky(props: HeaderStickyProps): React.ReactElement;
