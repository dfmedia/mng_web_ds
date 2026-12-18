export interface AccountMenuUser {
  /** The reader's photo (UserImage), or name / initials for the monogram. */
  src?: string;
  imageSrc?: string;
  name?: string;
  email?: string;
  initials?: string;
  graphic?: 'unknown' | 'monogram' | 'monogramPP' | 'social' | 'socialPhillip';
  /** UserPic dots: 'Active' (top left) and an alert level (bottom right). */
  status?: 'Default' | 'Active';
  alert?: 'none' | 'low' | 'medium' | 'high';
  background?: string;
  color?: string;
}
export interface AccountMenuItem {
  /** The row's text. */
  label: string;
  /** The row is a link (a role="menuitem"); without href it's a button, as Log Out. */
  href?: string;
  /** Runs when the reader chooses the row; the menu then closes as with Esc. */
  onClick?: (e: React.MouseEvent) => void;
}
export interface AccountMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma Status. Default 'loggedIn'. */
  status?: 'loggedOut' | 'loggedIn' | 'alert';
  /** Figma View: forces a documentation state. Leave it out and the menu opens and closes itself. */
  view?: 'Closed' | 'Open';
  /** Figma Device. Logged out: '(up to 1039px)' (user icon and slide-in panel), '(1040px and up)' (Subscribe and Log In, no menu) or '(all widths)' (Figma's proposed dropdown, Karl 2026-12-10; not adopted, the slide-in panel stays, Karl 2026-12-18). Logged in: '(all widths)'. */
  device?: '(up to 1039px)' | '(1040px and up)' | '(all widths)';
  /** Figma UserType for the open, logged-in menu. Default 'subscriber'. */
  userType?: 'subscriber' | 'nonSub';
  user?: AccountMenuUser;
  /** Figma text properties. */
  userName?: string;
  userEmail?: string;
  subscriptionType?: string;
  /** 340px and below: the open menu spans the full width of the screen (Karl, 2026-11-16). */
  fullWidth?: boolean;
  /** Draw the open panel in the page flow (documentation). */
  inline?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** false: hide the search button but keep its space, empty (production's obituaries). Default true. */
  /** The trigger's accessible name. Default: logged in "Account menu" (no reader name; 2026-12-07), logged out "Log in or subscribe". */
  accountLabel?: string;
  /** The open menu's accessible name (the logged-in menu list, the logged-out dialog). Default "Account". */
  panelLabel?: string;
  /** Extra rows at the top of the logged-in menu, before Reader Dashboard (For You prototype, 2026-12-07). Logged-out readers see no rows. */
  items?: AccountMenuItem[];
  showSearch?: boolean;
  onSearchClick?: () => void;
  readerDashboardHref?: string;
  subscriptionHref?: string;
  giftedHref?: string;
  savedHref?: string;
  contactHref?: string;
  logOutHref?: string;
  onLogOut?: () => void;
  subscribeHref?: string;
  onSubscribe?: () => void;
  /** Logged-out button labels. Default 'Subscribe' (the proposed dropdown: 'Subscribe Now') and 'Log In'. */
  subscribeLabel?: string;
  logInLabel?: string;
  logInHref?: string;
  onLogIn?: () => void;
  newsletterHref?: string;
  onNewsletter?: () => void;
  showNewsletter?: boolean;
  /** Marketing slot content (production keeps the slot hidden): at most 268px wide. */
  marketing?: React.ReactNode;
  updatePaymentHref?: string;
  onUpdatePayment?: () => void;
  /** Documentation: force a row state, e.g. { 'Reader Dashboard': 'hover' }. */
  rowState?: Record<string, 'hover' | 'pressed' | 'focus'>;
}
/** The account control at the right of the masthead and the menu it opens. */
export declare function AccountMenu(props: AccountMenuProps): React.ReactElement;
