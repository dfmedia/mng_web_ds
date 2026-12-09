export interface InLinePanelProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma Size: padding and gaps only. Default 'Desktop'. */
  size?: 'Desktop' | 'Mobile';
  /** The title (Show title); false hides it. Default 'Panel Title'. */
  title?: React.ReactNode | false;
  /** Heading element for the title. Default 'h2'. */
  titleAs?: string;
  showTitle?: boolean;
  /** Show close: Button In-Line Close at the top-right; closes without saving. */
  onClose?: (e: React.MouseEvent) => void;
  showClose?: boolean;
  closeLabel?: string;
  /** Move focus to the title when the panel opens. Default false. */
  autoFocus?: boolean;
  /** The Content slot: the form, list or settings. */
  children?: React.ReactNode;
}
/** A bordered white panel for forms, lists and settings inside a page. role="region". */
export declare function InLinePanel(props: InLinePanelProps): React.ReactElement;
