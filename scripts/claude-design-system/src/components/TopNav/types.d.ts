export interface TopNavItemData {
  label: React.ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  id?: string;
  /** The current page's item: sets aria-current="page" (no visual mark yet; it comes with the Top Nav work). */
  current?: boolean;
}
export interface TopNavProps extends React.HTMLAttributes<HTMLElement> {
  /** The links, in order: strings or objects. Default: the 11 Fakeville sections from Figma. */
  items?: Array<string | TopNavItemData>;
  /** The nav landmark's name (aria-label). Default "Main"; the Masthead passes the section name on Section Front and BestReviews. */
  label?: string;
}
export declare function TopNav(props: TopNavProps): React.ReactElement;
