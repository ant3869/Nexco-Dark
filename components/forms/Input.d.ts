export interface InputProps { value?: string; onChange?: (v:string)=>void; placeholder?: string; /** Lucide name or node */ icon?: React.ReactNode|string; size?: 'sm'|'md'|'lg'; style?: React.CSSProperties; inputStyle?: React.CSSProperties; }
export declare function Input(props: InputProps): JSX.Element;
