export interface BarDatum { label: string; value: number; tone?: 'red'|'orange'|'amber'|'yellow'|'green'|'emerald'|'teal'|'sky'|'blue'|'violet'|'fuchsia'|'rose'|'zinc'; }
export interface BarChartProps { data?: BarDatum[]; tone?: 'red'|'orange'|'amber'|'yellow'|'green'|'emerald'|'teal'|'sky'|'blue'|'violet'|'fuchsia'|'rose'|'zinc'; height?: number; format?: (v:number)=>string|number; showValues?: boolean; style?: React.CSSProperties; }
export declare function BarChart(props: BarChartProps): JSX.Element;
