export interface TopNavRow {
  /** Row text, Title Case as typed (an ellipsis and a tooltip when it doesn't fit). */
  label: React.ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  /** A row in the site's primary color, Bold 700 (BestReviews' Deals). */
  emphasis?: boolean;
  /** The third level: the row becomes a category header that opens in place to these rows (the category's own page first). */
  children?: Array<{ label: React.ReactNode; href?: string; onClick?: (e: React.MouseEvent) => void }>;
}
export interface TopNavItemData {
  label: React.ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  id?: string;
  /** The current page's item: sets aria-current. Default variant: aria-current="page" only, no visual mark. BlocksDS Dropdowns: the 3px primary underline too ("page" on a link, "true" on a dropdown button). */
  current?: boolean;
  /** BlocksDS Dropdowns only: the dropdown's rows (sub-sections; the first is the section front). An item with rows is a button that opens its dropdown; without, a link. */
  rows?: TopNavRow[];
  /** BlocksDS Dropdowns only: the dropdown's column count (rows split evenly). Default: columns of 4. */
  cols?: number;
  /** BlocksDS Dropdowns only: a link row under the columns, with the 12px arrow-right8 (BestReviews' "See all reviews"). */
  footer?: { label: React.ReactNode; href?: string; onClick?: (e: React.MouseEvent) => void };
  /** BlocksDS Dropdowns only: the BestReviews item, in its rounded tertiary block (the one exception; no other item). */
  bestReviews?: boolean;
}
export interface TopNavProps extends React.HTMLAttributes<HTMLElement> {
  /** 'Default' (today's look, the default) or 'BlocksDS Dropdowns' (DRAFT, Karl 2026-12-17: dropdowns, the current-section underline, scrolling with arrows; it shows the DRAFT COMPONENT label). Code only: Figma's Top Nav has no variant property; the draft comes from the Blocks Top Nav exploration. */
  variant?: 'Default' | 'BlocksDS Dropdowns';
  /** The links, in order: strings or objects. Default: the 11 Fakeville sections from Figma (BlocksDS Dropdowns: 9 Fakeville sections with sample dropdowns, BestReviews last). */
  items?: Array<string | TopNavItemData>;
  /** The nav landmark's name (aria-label). Default "Main"; the Masthead passes the section name on Section Front and BestReviews. */
  label?: string;
  /** BlocksDS Dropdowns: the current section's index (or set an item's current). */
  currentIndex?: number;
  /** BlocksDS Dropdowns: 'item' (default: under the item from 1040px, the full-width band 768–1039px), 'full' (the band from 768px) or 'mixed' (from 768px, 1–2 columns under the item, 3–4 the band). Below 768px always one full-width list. */
  panelWidth?: 'item' | 'full' | 'mixed';
  /** BlocksDS Dropdowns: the same as panelWidth 'full'. */
  fullWidth?: boolean;
  /** BlocksDS Dropdowns: a CSS length the 'full' band sits in from each side. Default 0. */
  panelInset?: string | number;
  /** BlocksDS Dropdowns: called when a dropdown opens (its index and item) or closes (-1, null), e.g. to show a scrim. */
  onOpenChange?: (index: number, item: TopNavItemData | null) => void;
  /** BlocksDS Dropdowns: called instead of following a link (item, and the row when a dropdown row was chosen). */
  onNavigate?: (item: TopNavItemData, row?: TopNavRow) => void;
  /** BlocksDS Dropdowns: a dropdown open on first render (documentation and previews). */
  defaultOpenIndex?: number;
}
export declare function TopNav(props: TopNavProps): React.ReactElement;
