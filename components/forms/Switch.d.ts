export interface SwitchProps { checked?: boolean; onChange?: (v:boolean)=>void; label?: React.ReactNode; description?: React.ReactNode; tone?: 'red'|'orange'|'amber'|'yellow'|'green'|'emerald'|'teal'|'sky'|'blue'|'violet'|'fuchsia'|'rose'|'zinc'; size?: 'sm'|'md'; disabled?: boolean; style?: React.CSSProperties; }
export declare function Switch(props: SwitchProps): JSX.Element;
