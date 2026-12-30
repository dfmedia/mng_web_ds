export interface ToggleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Figma Size: the name is 16px on Desktop, 14px on Mobile. Default 'Desktop'. */
  size?: 'Desktop' | 'Mobile';
  /** Figma Name Weight. Bold for a row that acts on every list. Default 'Regular'. */
  nameWeight?: 'Regular' | 'Bold';
  /** Figma Name text: the setting's name, also the switch's label. */
  nameText?: React.ReactNode;
  /** Figma Show info. Default true. */
  showInfo?: boolean;
  /** What the info button's Toggletip says. */
  infoText?: React.ReactNode;
  /** Accessible name of the info button. Default "About <name>". */
  infoLabel?: string;
  /** Figma Show description. Default false. */
  showDescription?: boolean;
  description?: React.ReactNode;
  /** 'selected' = on. Controlled when `onChange` is given. Default 'unselected'. */
  status?: 'unselected' | 'selected';
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  name?: string;
  value?: string;
  disabled?: boolean;
}
export declare function ToggleRow(props: ToggleRowProps): React.ReactElement;
