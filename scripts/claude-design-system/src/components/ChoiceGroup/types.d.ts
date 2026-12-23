export interface ChoiceGroupProps extends Omit<React.FieldsetHTMLAttributes<HTMLFieldSetElement>, 'onChange'> {
  /** Figma Type. Checkbox: several can be selected. Radio: only one, ever. Default 'Checkbox'. */
  type?: 'Checkbox' | 'Radio';
  /** Figma Size. Changes only the error text (18px Desktop, 16px Mobile). Default 'Desktop'. */
  size?: 'Desktop' | 'Mobile';
  /** Figma "Group label": the question, shown as the legend. */
  groupLabel?: React.ReactNode;
  /** Figma "Choice 1" to "Choice 5"; any number here. A string is both the value and the label. */
  choices?: Array<string | { value: string; label: string; disabled?: boolean }>;
  /** Checkbox: an array of values. Radio: one value. */
  value?: string[] | string | null;
  defaultValue?: string[] | string | null;
  onChange?: (value: string[] | string) => void;
  name?: string;
  /** Radio only: marks the inputs required. */
  required?: boolean;
  /** Figma "Show error" / "Error message": one message under the whole list. */
  showError?: boolean;
  errorMessage?: React.ReactNode;
}
export declare function ChoiceGroup(props: ChoiceGroupProps): React.ReactElement;
