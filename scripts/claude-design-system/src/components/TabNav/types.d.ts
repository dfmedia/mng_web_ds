export interface TabNavItem {
  /** Tab text (shown uppercase). */
  label: React.ReactNode;
  /** id of the tab button (the panel's aria-labelledby). */
  id?: string;
  /** id of the panel (role="tabpanel") this tab shows; set as aria-controls. */
  panelId?: string;
}
export interface TabNavCrumb { label: React.ReactNode; href?: string; onClick?: (e: React.MouseEvent) => void; }
export interface TabNavLink { label: React.ReactNode; href?: string; onClick?: (e: React.MouseEvent) => void; id?: string; }
export interface TabNavProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 'Default' (today's look, the default: ARIA tabs) or 'BlocksDS With Breadcrumbs' (DRAFT, Karl 2026-12-17: breadcrumbs, then a nav of links to sibling pages; it shows the DRAFT COMPONENT label). Code only: Figma's Tab Nav has Breakpoint and Overflow, not this. */
  variant?: 'Default' | 'BlocksDS With Breadcrumbs';
  /** BlocksDS With Breadcrumbs: the trail; the last is the current page. Fewer than 2 = a section front: no breadcrumbs, only the tabs. Default BestReviews › Baby, Kids, & Toys. */
  crumbs?: TabNavCrumb[];
  /** BlocksDS With Breadcrumbs: the current tab's index, or null / unset for none (a category's own page). */
  currentIndex?: number | null;
  /** BlocksDS With Breadcrumbs: the tab nav's name (aria-label). Default: the category's name from the crumbs. */
  label?: string;
  /** BlocksDS With Breadcrumbs: called instead of following a tab's link. */
  onNavigate?: (tab: TabNavLink, index: number) => void;
  /** Figma Breakpoint. Desktop (>=640px): nav 1280px max, centered, 8px side padding. Mobile (<=639px): 8px side padding. Tabs 8px apart. Default 'Desktop'. Not used by BlocksDS With Breadcrumbs, which measures its own width. */
  breakpoint?: 'Desktop' | 'Mobile';
  /** The tabs. Default [{ label: "Editor's Picks" }, { label: 'For You' }] (the Figma sample). BlocksDS With Breadcrumbs: links, strings or { label, href, onClick, id } (default: Baby, Kids, & Toys' 15 sample subcategories). */
  tabs?: TabNavItem[] | Array<string | TabNavLink>;
  /** Selected tab index (controlled). */
  selectedIndex?: number;
  /** Initially selected tab index (uncontrolled). Default 0. */
  defaultSelectedIndex?: number;
  /** Called with the clicked tab's index. */
  onChange?: (index: number, e: React.MouseEvent) => void;
  /** Accessible name of the tablist. */
  'aria-label'?: string;
}
export declare function TabNav(props: TabNavProps): React.ReactElement;
