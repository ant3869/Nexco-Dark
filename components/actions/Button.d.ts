/** @startingPoint section="Actions" subtitle="Neutral, glow-tinted and solid buttons" viewport="700x200" */
export interface ButtonProps {
  /** default = card/border neutral · primary = blue glow (Add item) · ai = violet (Research, Build Ideas) · success = emerald (Add) · danger = red (Delete) · solid = blue-600 fill (modal submit) */
  variant?: 'default'|'ghost'|'primary'|'ai'|'success'|'danger'|'solid';
  size?: 'sm'|'md'|'lg';
  icon?: React.ReactNode;
  trailing?: React.ReactNode;
  disabled?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function Button(props: ButtonProps): JSX.Element;
