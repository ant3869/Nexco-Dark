export interface CardProps { children?: React.ReactNode; padding?: number|string; interactive?: boolean; /** tints border with tone-900/40 */ tone?: string|null; /** also tints fill with tone-950 */ toneFill?: boolean; radius?: number; style?: React.CSSProperties; onClick?: ()=>void; }
export declare function Card(props: CardProps): JSX.Element;
