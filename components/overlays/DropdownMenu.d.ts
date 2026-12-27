export type MenuItem = '-' | { heading: string } | { label: React.ReactNode; icon?: string|React.ReactNode; shortcut?: string; tone?: 'red'|'orange'|'amber'|'yellow'|'green'|'emerald'|'teal'|'sky'|'blue'|'violet'|'fuchsia'|'rose'|'zinc'; disabled?: boolean; onSelect?: ()=>void };
export interface DropdownMenuProps { trigger: React.ReactNode; items?: MenuItem[]; align?: 'start'|'end'; width?: number; defaultOpen?: boolean; style?: React.CSSProperties; }
export declare function DropdownMenu(props: DropdownMenuProps): JSX.Element;
