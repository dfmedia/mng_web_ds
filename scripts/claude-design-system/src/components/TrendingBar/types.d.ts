export interface TrendingBarItem {
  label: React.ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  id?: string;
}
export interface TrendingBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The trending links, in order: strings or objects. Default: the four Fakeville samples from Figma. */
  items?: Array<string | TrendingBarItem>;
  /** The label before the list. Default "Trending:" (shown uppercase). */
  label?: React.ReactNode;
  /** An id for the label; the list is then named by it (aria-labelledby). Without it the list is named "Trending". */
  labelId?: string;
}
export declare function TrendingBar(props: TrendingBarProps): React.ReactElement;
