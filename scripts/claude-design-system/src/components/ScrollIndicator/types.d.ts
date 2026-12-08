export interface ScrollIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma Position: where the 96px thumb sits (documentation). Default 'Top'. */
  position?: 'Top' | 'Middle' | 'Bottom';
  /** Live: the thumb's top and height in px inside the track (the Body passes these from its scroll position). */
  top?: number;
  size?: number;
}
/** The Embedded Login Body's scroll indicator (4px color/gray/300 track thumb). Decorative. */
export declare function ScrollIndicator(props: ScrollIndicatorProps): React.ReactElement;
