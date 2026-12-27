export interface FilterTabItem { id: string; label: React.ReactNode; count?: number; icon?: React.ReactNode; }
export interface FilterTabsProps { items: FilterTabItem[]; value?: string; onChange?: (id:string)=>void; variant?: 'text'|'chip'; style?: React.CSSProperties; }
export declare function FilterTabs(props: FilterTabsProps): JSX.Element;
