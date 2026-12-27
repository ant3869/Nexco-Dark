export interface ChartSeries { name: string; tone?: 'red'|'orange'|'amber'|'yellow'|'green'|'emerald'|'teal'|'sky'|'blue'|'violet'|'fuchsia'|'rose'|'zinc'; data: number[]; }
export interface AreaChartProps { series?: ChartSeries[]; labels?: string[]; height?: number; fill?: boolean; yTicks?: number; format?: (v:number)=>string|number; style?: React.CSSProperties; }
export declare function AreaChart(props: AreaChartProps): JSX.Element;
