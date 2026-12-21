export interface EyebrowProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'style'> {
  /** Figma Style. Kicker 10 (default): Noto Sans Bold 10/12.5, color/theme/primary. Kicker 12: the same at 12px (BestReviews).
   *  Band: 12/16 color/gray/min on a color/gray/600 band, 4px padding, fills its container. Label: 15/24 color/gray/200.
   *  (This is the Figma variant, not the CSS style attribute: use `rootStyle` for inline styles.) */
  style?: 'Kicker 10' | 'Kicker 12' | 'Band' | 'Label';
  /** Figma Text: the label as written; shown uppercase by style. Children work too. Default 'Crime and Public Safety'. */
  text?: React.ReactNode;
  /** Former ArticleSectionKicker prop, still read. Use `text`. */
  section?: React.ReactNode;
  /** Inline style for the root element. */
  rootStyle?: React.CSSProperties;
}
/** A short uppercase label that names what follows it. One line (ellipsis if it doesn't fit); no outer spacing. Was ArticleSectionKicker. */
export declare function Eyebrow(props: EyebrowProps): React.ReactElement;
