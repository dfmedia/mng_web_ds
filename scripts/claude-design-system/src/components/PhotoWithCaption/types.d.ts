export interface PhotoWithCaptionProps extends React.HTMLAttributes<HTMLElement> {
  /** Figma Ratio. 'Fill height' needs a parent with a height. Default '16:9'. */
  ratio?: '16:9' | '4:3' | '1:1' | 'Fill height';
  /** The photo's URL, cropped to fill. A placeholder shows without it. */
  src?: string;
  /** What the photo shows. Always give it; the caption doesn't replace it. */
  alt?: string;
  caption?: React.ReactNode;
  /** Figma Show caption. Default true. */
  showCaption?: boolean;
  /** The caption's Mode. Default 'Light'. */
  mode?: 'Light' | 'Dark';
}
export declare function PhotoWithCaption(props: PhotoWithCaptionProps): React.ReactElement;
