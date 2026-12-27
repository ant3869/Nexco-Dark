export interface SparklineProps { data?: number[]; tone?: 'red'|'orange'|'amber'|'yellow'|'green'|'emerald'|'teal'|'sky'|'blue'|'violet'|'fuchsia'|'rose'|'zinc'; width?: number; height?: number; /** fill container width */ fluid?: boolean; fill?: boolean; dot?: boolean; strokeWidth?: number; style?: React.CSSProperties; }
export declare function Sparkline(props: SparklineProps): JSX.Element;
