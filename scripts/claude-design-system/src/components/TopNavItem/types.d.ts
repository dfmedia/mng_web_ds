export interface TopNavItemProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Figma Label (text property), shown as typed in title case. Default "News". Children work too. */
  label?: React.ReactNode;
  /** Link target. Default "#". */
  href?: string;
  /** Forced state for documentation ('Hover', 'Focus'); leave unset in real layouts. Not in Figma yet. */
  state?: 'Hover' | 'Focus';
  onClick?: (e: React.MouseEvent) => void;
}
export declare function TopNavItem(props: TopNavItemProps): React.ReactElement;
