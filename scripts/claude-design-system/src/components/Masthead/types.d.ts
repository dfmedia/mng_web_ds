export type MastheadDevice = 'XL-Desktop' | 'LG-TabletH' | 'MD-TabletV' | 'SM-Mobile' | 'XS-Fold';
export interface MastheadLink { label: React.ReactNode; href?: string; onClick?: (e: React.MouseEvent) => void; id?: string; }
export interface MastheadUser { name?: string; initials?: string; imageSrc?: string; /** UserPic dots: 'Active' = the reader is active (top left); alert = an alert or message (bottom right). */ status?: 'Default' | 'Active'; alert?: 'none' | 'low' | 'medium' | 'high'; background?: string; color?: string; }
export interface MastheadProps extends React.HTMLAttributes<HTMLElement> {
  /** Figma Page. Default 'Home'. */
  page?: 'Home' | 'SectionFront' | 'BestReviews' | 'Article' | 'Obituaries' | 'Dashboard';
  /** The search button beside the account menu. Default: shown, except on Obituaries (as production) and BestReviews, where its space stays empty (Karl, 2026-11-25). */
  showSearch?: boolean;
  /** Figma Device. Default: from the rendered width (>=1040 XL-Desktop, 800-1039 LG-TabletH, 640-799 MD-TabletV, 360-639 SM-Mobile, below 360 XS-Fold). */
  device?: MastheadDevice;
  /** Figma State, forced (documentation). Leave unset: adFree and scrolling decide. Dashboard has Default and Scrolled only. */
  state?: 'Default' | 'AdFree' | 'Scrolled' | 'AdFree-Scrolled';
  /** Ad-free: no Sponsorship 1 and no Top Leaderboard. Default false. Passed alone (no `loggedIn`), it also logs the reader in,
   *  as before 2026-12-10. */
  adFree?: boolean;
  /** Logged in (2026-12-10): the avatar and account menu replace Subscribe / Log In. Separate from `adFree`, so a standard
   *  subscriber is `loggedIn: true, adFree: false` (avatar plus Sponsorship 1 at 1040px and up and the Top Leaderboard).
   *  Default: the value of `adFree`. Dashboard is always logged in. */
  loggedIn?: boolean;
  /** Show the Sponsorship 1 and Top Leaderboard placeholders when not adFree. Default true. */
  ads?: boolean;
  /** Replace an ad placeholder: called with the Ad Blocks name ("Top Leaderboard 970x250"). */
  renderAd?: (name: string) => React.ReactNode;
  /** The condensed bar sticks to the top once the reader scrolls. Default true. */
  sticky?: boolean;
  /** Scroll container when it isn't the page (IntersectionObserver root). */
  scrollRoot?: Element | null;
  /** Pixels of scrolling before the condensed masthead appears. Default on Home, Section Front, BestReviews and Article: 55 at 1040px and up (XL-Desktop; production's headroom offset, checked 2026-11-16 on denverpost.com and mcall.com), 1 below. Obituaries and Dashboard: once the whole masthead has scrolled away. */
  scrollThreshold?: number;
  navItems?: Array<string | MastheadLink>;
  navLabel?: string;
  /** Top Nav variant (2026-12-17). Unset or 'Default': today's Top Nav. 'BlocksDS Dropdowns': the DRAFT Top Nav with dropdowns (it carries the DRAFT COMPONENT label). */
  navVariant?: 'Default' | 'BlocksDS Dropdowns';
  /** Extra TopNav props for the draft variant: currentIndex, panelWidth, fullWidth, panelInset, onOpenChange, onNavigate. navItems may then carry rows, cols, footer and bestReviews. */
  navProps?: Record<string, unknown>;
  trending?: Array<string | MastheadLink>;
  trendingLabel?: string;
  date?: string;
  temperature?: string;
  eEditionLabel?: string;
  /** Weather Bug: second link (several markets publish an evening edition). true adds it. */
  eveningEdition?: boolean;
  eveningLabel?: string;
  eveningHref?: string;
  eEditionHref?: string;
  sectionsLabel?: string;
  onMenuClick?: (e: React.MouseEvent) => void;
  menuOpen?: boolean;
  menuId?: string;
  onSearchClick?: (e: React.MouseEvent) => void;
  onSubscribe?: (e: React.MouseEvent) => void;
  onLogIn?: (e: React.MouseEvent) => void;
  subscribeHref?: string;
  logInHref?: string;
  onAccountClick?: (e: React.MouseEvent) => void;
  /** The account button's accessible name (AccountMenu's `accountLabel`). Default: logged in "Account menu", logged out "Log in or subscribe". */
  accountLabel?: string;
  /** The open account menu's accessible name (AccountMenu's `panelLabel`). Default "Account". */
  panelLabel?: string;
  /** Extra rows at the top of the logged-in account menu (AccountMenu's `items`): { label, href, onClick }. */
  accountItems?: AccountMenuItem[];
  user?: MastheadUser;
  /** Replaces the Fakeville Daily News placeholder logo. */
  logo?: React.ReactNode;
  siteName?: string;
  homeHref?: string;
  /** Section Front / Article: the section name. Default 'Section Name'. */
  sectionName?: string;
  /** Article: the headline in the condensed bar at 1040px and up; '' hides it. */
  articleTitle?: string;
  /** Article share bar (SocialButtons): called with the network ('Facebook', 'Reddit', 'X', 'Email', 'Link', 'Gift'). */
  onShare?: (network: string, e: React.MouseEvent) => void;
  /** SocialButtons theme for the article bar. Default 'Bold Coastal' (as in Figma). */
  shareTheme?: 'Bold Coastal' | 'Measured Vibrant' | 'Modern Earthy' | 'Endless Tributes' | 'TwinCities';
  /** SocialButtons networks for the article bar. Default Facebook, Reddit, X, Email, Link, Gift. */
  shareNetworks?: string[];
  onSave?: (e: React.MouseEvent) => void;
  saved?: boolean;
  /** Obituaries: the page title. Default 'Obituaries'. */
  pageTitle?: string;
  obitsSearchPlaceholder?: string;
  /** Obituaries search submit; when given, the form doesn't navigate. */
  onObitsSearch?: (query: string, e: React.FormEvent) => void;
  onObitsFilter?: (e: React.MouseEvent) => void;
  submitObituaryHref?: string;
  onSubmitObituary?: (e: React.MouseEvent) => void;
  /** Dashboard below 800px: the NavMenu label. Default 'Reader Dashboard'. */
  dashboardLabel?: string;
  onDashboardMenuClick?: (e: React.MouseEvent) => void;
  dashboardMenuOpen?: boolean;
  /** "Skip to content" target, the page's main content (WCAG 2.4.1). Default '#content', as production. Following the link moves focus there (tabindex="-1" is added if the target can't take focus). */
  skipTo?: string;
  /** The skip link's text. Default 'Skip to content'. */
  skipLabel?: string;
  /** Called when the skip link is followed; call e.preventDefault() to handle it yourself. */
  onSkip?: (e: React.MouseEvent) => void;
  /** The skip link, the masthead's first focusable element, hidden until focused. Default true. */
  showSkipLink?: boolean;
  /** Documentation: show the skip link as when it has focus (Figma "Skip link focused"). */
  skipLinkFocused?: boolean;
  /** Section Front, BestReviews, Article: makes the section name a link to its section front (production links it on article pages), in the name's color and type, no underline. */
  sectionHref?: string;
  onSectionClick?: (e: React.MouseEvent) => void;
}
export declare function Masthead(props: MastheadProps): React.ReactElement;
