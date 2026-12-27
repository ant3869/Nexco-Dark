export interface StreamingTextProps { text?: string; /** ms per chunk */ speed?: number; startDelay?: number; caret?: boolean; tone?: 'red'|'orange'|'amber'|'yellow'|'green'|'emerald'|'teal'|'sky'|'blue'|'violet'|'fuchsia'|'rose'|'zinc'; onDone?: ()=>void; style?: React.CSSProperties; }
export declare function StreamingText(props: StreamingTextProps): JSX.Element;
