export interface CheckboxTermsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma Size. Changes only the error text (18px Desktop, 16px Mobile); the 40px touch area and 16px text are the same. Default 'Desktop'. */
  size?: 'Desktop' | 'Mobile';
  /** Figma "Terms text"; may contain links. Children work too. */
  termsText?: React.ReactNode;
  /** CheckBox props (status, onChange, interaction, name…). */
  checkbox?: Partial<CheckBoxProps>;
  /** Figma "Show error" / "Error message". Default false / 'Please accept terms and conditions.' */
  showError?: boolean;
  errorMessage?: React.ReactNode;
  id?: string;
}
export declare function CheckboxTerms(props: CheckboxTermsProps): React.ReactElement;
