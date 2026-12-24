export interface ButtonSecondaryProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Figma Breakpoint. Desktop (>=640px) hugs its label; Mobile (<=639px) fills the container. Default 'Desktop'. */
  breakpoint?: 'Desktop' | 'Mobile';
  /** Figma Width (2026-12-24). 'Hug' (default on Desktop) fits the label; 'Fill' stretches to the container, inside the 8px margin. Mobile always fills. */
  width?: 'Hug' | 'Fill';
  /** Figma Icon. Default 'None'. */
  icon?: 'None' | 'Left' | 'Right';
  /** Icon font name for Icon=Left/Right. Default 'new-tab' (the Figma default). */
  iconName?: string;
  /** Forced Figma State for documentation; leave unset in real layouts. */
  state?: 'Default' | 'Hover' | 'Pressed' | 'InFocus';
  /** Button text (Figma "Label"). Children work too. Default 'Secondary Button'. */
  label?: React.ReactNode;
  /** Renders an <a> instead of a <button>. */
  href?: string;
  target?: string;
  onClick?: (e: React.MouseEvent) => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}
export declare function ButtonSecondary(props: ButtonSecondaryProps): React.ReactElement;
