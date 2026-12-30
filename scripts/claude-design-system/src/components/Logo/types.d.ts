export interface LogoProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** The newspaper, as in the Figma Logo set (without "Fake › "). Default 'Fakeville Daily News'. A paper that isn't here shows its name in plain type. */
  publication?: 'Fakeville Daily News' | 'Newspaper Town Times' | 'Newspaper Town News' | 'Hill Valley Telegraph' | 'Chicago Tribune' | 'Daily Oakland Press' | 'The Denver Post' | 'Eureka Times-Standard' | 'Hartford Courant' | 'The Mercury News' | 'The Morning Call' | 'Norristown Times Herald' | 'San Diego Union-Tribune' | (string & {});
  /** Figma Layout. Default 'Horizontal'. Masthead and Favicon come in one version. 'Stacked Tall': Fakeville and Hill Valley only. */
  layout?: 'Horizontal' | 'Stacked' | 'Stacked Tall' | 'Lettermark' | 'Masthead' | 'Favicon';
  /** Light = black logo for light backgrounds (default); Dark = white logo for dark backgrounds; Color = brand color. Without a color version, Light shows. */
  color?: 'Light' | 'Dark' | 'Color';
  /** Height (px number or CSS length); the width follows the artwork. Default: the Figma size, 64 (Horizontal, Masthead, Favicon) or 128. */
  height?: number | string;
  /** Accessible name (role img). Default: the publication. null or '' makes it decorative, e.g. inside a link that already has a name. */
  label?: string | null;
}
/** A newspaper logo, always in the artwork's own proportions. Logo.publications, Logo.fakes, Logo.layouts and Logo.versions(name) list what's here. */
export declare function Logo(props: LogoProps): React.ReactElement | null;
