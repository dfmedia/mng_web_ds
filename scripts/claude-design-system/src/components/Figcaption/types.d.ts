export interface FigcaptionProps extends React.HTMLAttributes<HTMLElement> {
  /** Figma Mode. Default 'Light'. */
  mode?: 'Light' | 'Dark';
  /** The caption. `children` works too. */
  text?: React.ReactNode;
  children?: React.ReactNode;
}
export declare function Figcaption(props: FigcaptionProps): React.ReactElement;
