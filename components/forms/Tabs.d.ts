export interface TabItem { id: string; label: React.ReactNode; icon?: string|React.ReactNode; count?: number; }
export interface TabsProps { tabs?: (string|TabItem)[]; value?: string; onChange?: (id:string)=>void; tone?: 'red'|'orange'|'amber'|'yellow'|'green'|'emerald'|'teal'|'sky'|'blue'|'violet'|'fuchsia'|'rose'|'zinc'; size?: 'sm'|'md'; style?: React.CSSProperties; }
export declare function Tabs(props: TabsProps): JSX.Element;
