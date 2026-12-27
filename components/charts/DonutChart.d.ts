export interface DonutDatum { label: string; value: number; tone?: 'red'|'orange'|'amber'|'yellow'|'green'|'emerald'|'teal'|'sky'|'blue'|'violet'|'fuchsia'|'rose'|'zinc'; }
export interface DonutChartProps { data?: DonutDatum[]; size?: number; thickness?: number; label?: string; value?: React.ReactNode; legend?: boolean; format?: (v:number)=>string|number; style?: React.CSSProperties; }
export declare function DonutChart(props: DonutChartProps): JSX.Element;
