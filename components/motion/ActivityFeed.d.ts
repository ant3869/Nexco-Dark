export interface ActivityItem { id: string|number; time: string; source: string; tone?: 'red'|'orange'|'amber'|'yellow'|'green'|'emerald'|'teal'|'sky'|'blue'|'violet'|'fuchsia'|'rose'|'zinc'; text: string; }
export interface ActivityFeedProps { items?: ActivityItem[]; max?: number; timeWidth?: number; style?: React.CSSProperties; }
export declare function ActivityFeed(props: ActivityFeedProps): JSX.Element;
