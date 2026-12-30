export interface EmailPreferenceCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Figma Size. Default 'Desktop'. */
  size?: 'Desktop' | 'Mobile';
  /** Figma Status: Subscribed = switch on; Unsubscribed and Paused = switch off. Controlled when `onChange` is given. Default 'Subscribed'. */
  status?: 'Subscribed' | 'Unsubscribed' | 'Paused';
  /** Figma List name, also the switch's label. */
  listName?: React.ReactNode;
  /** The list's picture (URL), cropped to fill. A placeholder shows without it. */
  image?: string;
  /** Figma Show pause button (future). Default false. */
  showPauseButton?: boolean;
  /** Default 'Take A Break For [Timeframe]' (a placeholder). */
  pauseLabel?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onPause?: React.MouseEventHandler;
  name?: string;
}
export declare function EmailPreferenceCard(props: EmailPreferenceCardProps): React.ReactElement;
