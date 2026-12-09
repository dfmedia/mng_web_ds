export interface StatusNoticeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma Priority: icon and title color. Default 'Neutral'. */
  priority?: 'Neutral' | 'Confirmation' | 'Low' | 'High';
  /** One line, e.g. 'Unsubscribed'. Default 'Status title'. */
  title?: string;
  /** Show icon (default true) and Show close (default true). */
  showIcon?: boolean;
  showClose?: boolean;
  closeLabel?: string;
  /** Called when the timer runs out (after the 200ms fade) or the reader closes it: unmount it then. */
  onClose?: () => void;
  /** Override the timer (ms). Default max(6000, 5000 + 50 × title characters). */
  duration?: number;
  /** Height of the Mobile Adhesion ad when it shows (px): the notice sits 40px above it. Default 0. */
  bottomOffset?: number;
  /** Draw it in place with no timer (documentation). Default false. */
  static?: boolean;
}
/** A one-line status at the bottom of the screen; not a toast. role="status", never takes focus. */
export declare function StatusNotice(props: StatusNoticeProps): React.ReactElement & { duration(title: string): number; priorities: string[] };
