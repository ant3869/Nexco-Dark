export interface ToggleGroupProps { options: string[]; value?: string; onChange?: (v:string)=>void; tone?: 'violet'|'blue'|'zinc'; size?: 'sm'|'md'; style?: React.CSSProperties; }
export declare function ToggleGroup(props: ToggleGroupProps): JSX.Element;
