export interface ToggleGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma Size; passed to the rows. Default 'Desktop'. */
  size?: 'Desktop' | 'Mobile';
  /** Figma Heading, shown as the legend. */
  heading?: React.ReactNode;
  /** Figma Show heading. Without it, give an `aria-label`. Default true. */
  showHeading?: boolean;
  /** Figma Show divider: a line above the group. Default false. */
  showDivider?: boolean;
  /** The Figma Rows slot: ToggleRow elements. */
  children?: React.ReactNode;
  'aria-label'?: string;
}
export declare function ToggleGroup(props: ToggleGroupProps): React.ReactElement;
