export interface StatusOrbProps { tone?: 'red'|'orange'|'amber'|'yellow'|'green'|'emerald'|'teal'|'sky'|'blue'|'violet'|'fuchsia'|'rose'|'zinc'; /** px */ size?: number; /** breathing + expanding ring */ pulse?: boolean; label?: React.ReactNode; style?: React.CSSProperties; }
export declare function StatusOrb(props: StatusOrbProps): JSX.Element;
