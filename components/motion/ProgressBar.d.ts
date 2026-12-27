export interface ProgressBarProps { value?: number; max?: number; tone?: 'red'|'orange'|'amber'|'yellow'|'green'|'emerald'|'teal'|'sky'|'blue'|'violet'|'fuchsia'|'rose'|'zinc'; indeterminate?: boolean; label?: React.ReactNode; showValue?: boolean; size?: 'sm'|'md'; style?: React.CSSProperties; }
export declare function ProgressBar(props: ProgressBarProps): JSX.Element;
