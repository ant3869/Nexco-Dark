export type Tone='red'|'orange'|'amber'|'yellow'|'green'|'emerald'|'teal'|'sky'|'blue'|'violet'|'fuchsia'|'rose'|'zinc';
/** @startingPoint section="Core" subtitle="Glowing status, priority and source badges" viewport="700x260" */
export interface BadgeProps {
  tone?: Tone;
  /** soft = -950/50 fill + -900/50 border (Tasks, Content, Memory, Inventory). tint = -500/10 fill + -500/30 border (To-Do severity). strong = -500/15 + -500/40. */
  variant?: 'soft'|'tint'|'strong';
  size?: 'sm'|'md'|'lg';
  shape?: 'rounded'|'pill';
  /** leading status dot (Tasks priority) */
  dot?: boolean;
  icon?: React.ReactNode;
  /** text shade, 300 or 400 (default 400). OpenClaw uses amber 300. */
  shade?: 300|400;
  weight?: 400|500|600;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function Badge(props: BadgeProps): JSX.Element;
