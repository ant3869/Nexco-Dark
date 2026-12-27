/** @startingPoint section="Data" subtitle="KPI stat tiles" viewport="700x140" */
export interface StatCardProps { icon?: React.ReactNode; label: string; value: React.ReactNode; tone?: 'green'|'emerald'|'amber'|'red'|'blue'|'violet'|'teal'|null; style?: React.CSSProperties; }
export declare function StatCard(props: StatCardProps): JSX.Element;
