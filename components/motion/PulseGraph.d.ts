export interface GraphNode { id: string; label?: string; /** 0–100 */ x: number; /** 0–100 */ y: number; tone?: 'red'|'orange'|'amber'|'yellow'|'green'|'emerald'|'teal'|'sky'|'blue'|'violet'|'fuchsia'|'rose'|'zinc'; r?: number; active?: boolean; }
export interface PulseGraphProps { nodes?: GraphNode[]; edges?: [string,string][]; height?: number; /** seconds per packet trip */ speed?: number; showLabels?: boolean; style?: React.CSSProperties; }
export declare function PulseGraph(props: PulseGraphProps): JSX.Element;
