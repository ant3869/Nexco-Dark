export interface CheckboxProps { checked?: boolean; onChange?: (v:boolean)=>void; label?: React.ReactNode; tone?: 'red'|'orange'|'amber'|'yellow'|'green'|'emerald'|'teal'|'sky'|'blue'|'violet'|'fuchsia'|'rose'|'zinc'; indeterminate?: boolean; disabled?: boolean; style?: React.CSSProperties; }
export declare function Checkbox(props: CheckboxProps): JSX.Element;
