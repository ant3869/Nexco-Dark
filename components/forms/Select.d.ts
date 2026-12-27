export interface SelectProps { value?: string; options: (string|{value:string;label:string})[]; onChange?: (v:string)=>void; size?: 'sm'|'md'; style?: React.CSSProperties; }
export declare function Select(props: SelectProps): JSX.Element;
